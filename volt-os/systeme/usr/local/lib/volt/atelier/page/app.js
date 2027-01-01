var ne=(n,t=document)=>t.querySelector(n);function v(n,t={},...e){let[,i,s,r]=/^(\w*)(?:#([\w-]+))?(.*)$/.exec(n),a=r.split(".").filter(Boolean),o=document.createElement(i||"div");s&&(o.id=s),a.length&&(o.className=a.join(" "));for(let[l,c]of Object.entries(t||{}))c==null||c===!1||(l.startsWith("on")?o.addEventListener(l.slice(2),c):l=="html"?o.innerHTML=c:l=="val"?o.value=c:l in o&&/^(disabled|checked|selected|readOnly|type|spellcheck|title|placeholder|tabIndex)$/.test(l)?o[l]=c:o.setAttribute(l,c===!0?"":c));return o.append(...e.flat(9).filter(l=>l!=null&&l!==!1)),o}var jd="http://www.w3.org/2000/svg";function nt(n,t={},...e){let i=document.createElementNS(jd,n);for(let[s,r]of Object.entries(t))r==null||r===!1||(s.startsWith("on")?i.addEventListener(s.slice(2),r):i.setAttribute(s,r));return i.append(...e.flat(9).filter(s=>s!=null&&s!==!1)),i}var Zd={lecture:'<path d="M7 5l12 7-12 7z" fill="currentColor"/>',stop:'<rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor"/>',plus:'<path d="M12 5v14M5 12h14"/>',moins:'<path d="M5 12h14"/>',croix:'<path d="M6 6l12 12M18 6L6 18"/>',corbeille:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',haut:'<path d="M6 14l6-6 6 6"/>',bas:'<path d="M6 10l6 6 6-6"/>',annuler:'<path d="M4 9h10a5 5 0 010 10H9M4 9l4-4M4 9l4 4"/>',refaire:'<path d="M20 9H10a5 5 0 000 10h5M20 9l-4-4M20 9l-4 4"/>',disque:'<path d="M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6"/>',dossier:'<path d="M3 6h6l2 2h10v11H3z"/>',feuille:'<path d="M6 3h8l4 4v14H6zM14 3v4h4"/>',copie:'<path d="M8 8h11v12H8zM5 16V4h11"/>',agrandir:'<path d="M4 10V4h6M20 14v6h-6M4 4l6 6M20 20l-6-6"/>',son:'<path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11"/>',muet:'<path d="M4 9v6h4l5 4V5L8 9zM16 9l5 6M21 9l-5 6"/>',oeil:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',cle:'<path d="M14 6a5 5 0 016 6l-9 9-4-4 9-9M14 6l3-3M7 17l-3 3"/>',etiq:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',ampoule:'<path d="M9 18h6M10 21h4M7 11a5 5 0 1110 0c0 3-2 3.5-2 7H9c0-3.500-2-4-2-7z"/>',ok:'<path d="M5 13l4 4L19 7"/>',points:'<circle cx="5" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="19" cy="12" r="1.6" fill="currentColor"/>',refresh:'<path d="M20 11a8 8 0 10-2 6M20 5v6h-6"/>',avis:'<path d="M12 3l10 18H2zM12 10v5M12 18v.5"/>',importer:'<path d="M12 4v11M7 10l5 5 5-5M4 20h16"/>',exporter:'<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>'},Xe=(n,t=18)=>{let e=document.createElement("span");return e.className="ic",e.innerHTML=`<svg viewBox="0 0 24 24" width="${t}" height="${t}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Zd[n]||""}</svg>`,e},jt=(n,t,e,i={})=>v("button."+(i.cl||"b"),{type:"button",title:i.aide||(typeof t=="string"?t:""),"aria-label":i.aide||t,onclick:e,disabled:i.off},n&&Xe(n,i.t),t&&!i.seul&&v("span",{},t)),Hn=null;function le(){if(Hn){let n=Hn;Hn=null,n.remove(),n._fin?.()}}function tn(n,t,e,i){le();let s=Hn=v("div.bulle",{role:"dialog"},e);s._fin=i,document.body.append(s);let r=()=>{let a=window.visualViewport,o=a?.width||innerWidth,l=a?.height||innerHeight,c=a?.offsetLeft||0,h=a?.offsetTop||0,u=s.getBoundingClientRect();s.style.left=Math.max(c+8,Math.min(n-u.width/2,c+o-u.width-8))+"px",s.style.top=(t+u.height+12<h+l?t+8:Math.max(h+8,Math.min(t-u.height-46,h+l-u.height-8)))+"px"};return r(),s._place=r,s}window.visualViewport?.addEventListener("resize",()=>Hn?._place?.());document.addEventListener("pointerdown",n=>{Hn&&!Hn.contains(n.target)&&!n.target.closest(".sugg")&&le()},!0);document.addEventListener("keydown",n=>{n.key=="Escape"&&le()});function Jd(n,t,e){tn(n,t,v("div.menu",{},e.filter(Boolean).map(([i,s,r,a])=>v("button",{type:"button",disabled:a,onclick:()=>{le(),r()}},Xe(i),v("span",{},s)))))}var Wn=(n,t)=>{let e=n.currentTarget.getBoundingClientRect();Jd(e.left+e.width/2,e.bottom-4,t)};function li({val:n="",liste:t,mot:e,place:i,change:s,valide:r,large:a,zone:o,cl:l}){let c=v((o?"textarea":"input")+".ch"+(l?"."+l:""),{placeholder:i,spellcheck:!1,autocomplete:"off",autocapitalize:"off",rows:o});c.value=n,a&&(c.style.width=a);let h=null,u=0,d=[],m=()=>{h?.remove(),h=null},f=()=>{let g=c.selectionStart??c.value.length,y=c.value.slice(0,g),w=e?/[%\wÀ-ÿ.:]*$/.exec(y)[0]:y;return[w,g-w.length,e?g:c.value.length]},_=g=>{let[,y,w]=f();c.value=c.value.slice(0,y)+g+c.value.slice(w),c.selectionStart=c.selectionEnd=y+g.length,m(),s?.(c.value),c.focus()},p=g=>{let[y]=f();if(d=e&&y.length<(g?0:1)?[]:t(y).slice(0,40),!d.length||d.length==1&&d[0][0].toLowerCase()==y.toLowerCase())return m();h??=document.body.appendChild(v("div.sugg")),u=Math.min(u,d.length-1),h.replaceChildren(...d.map(([x,b],L)=>v("div"+(L==u?".on":""),{onpointerdown:R=>{R.preventDefault(),_(x),e||r?.(c.value)}},v("b",{},x),v("span",{},b||""))));let w=c.getBoundingClientRect(),E=window.visualViewport,C=E?E.height+E.offsetTop:innerHeight,T=C-w.bottom>150;h.style.cssText=`left:${Math.min(w.left,innerWidth-268)}px;width:${Math.max(260,Math.min(w.width,380))}px;`+(T?`top:${w.bottom+2}px;max-height:${Math.min(260,C-w.bottom-10)}px`:`bottom:${innerHeight-w.top+2}px;max-height:${Math.min(260,w.top-10)}px`),h.children[u]?.scrollIntoView({block:"nearest"})};return c.addEventListener("input",()=>{u=0,s?.(c.value),t&&p()}),c.addEventListener("focus",()=>{t&&!e&&p(!0)}),c.addEventListener("blur",()=>{m(),c._quitte?.()}),c.addEventListener("keydown",g=>{if(h&&d.length){if(g.key=="ArrowDown"||g.key=="ArrowUp"){u=(u+(g.key=="ArrowDown"?1:d.length-1))%d.length,p(!0),g.preventDefault();return}if(g.key=="Tab"||g.key=="Enter"&&(!e||u>0)){let y=d.some(w=>w[0].toLowerCase()==c.value.trim().toLowerCase());if(g.key=="Tab"||u>0||!y&&!c.value.trim().startsWith("%")){if(_(d[u][0]),g.preventDefault(),e)return}else m()}else if(g.key=="Escape"){m(),g.stopPropagation();return}}g.key=="Enter"&&(!o||g.ctrlKey)&&(g.preventDefault(),m(),r?.(c.value)),g.key==" "&&g.ctrlKey&&t&&(p(!0),g.preventDefault())}),c}var qe=(n,t,e,i={})=>{let s=v("select.ch",{...i,onchange:()=>e(s.value)},n.map(r=>{let[a,o]=Array.isArray(r)?r:[r,r];return v("option",{value:a,selected:String(a)==String(t)},o)}));return s},vh=0;function ae(n,t=""){let e=ne("#avis");e||document.body.append(e=v("div",{id:"avis",role:"status"})),e.textContent=n,e.className="on "+t,clearTimeout(vh),vh=setTimeout(()=>e.className="",4200)}var ls=(n,t="Oui",e="Annuler")=>new Promise(i=>{let s=v("dialog.dia",{},v("p",{},n),v("div.dr",{},v("button.b",{onclick:()=>s.close("")},e),v("button.b.fort",{onclick:()=>s.close("1")},t)));s.addEventListener("close",()=>{s.remove(),i(!!s.returnValue)}),document.body.append(s),s.showModal()});var xn={"1 ms":1,"10 ms":10,"100 ms":100,"1 s":1e3,"1 min":6e4},_n=n=>(n=Math.trunc(n),n>32767||n<-32768?n<<16>>16:n),se=class extends Error{constructor(t,e){super(t),this.pos=e}},tr={I:14,Q:10,M:256,S:128,X:64,MW:256,KW:256,SW:64,TM:32,C:32};function ei(n){let t;if(n=n.toUpperCase(),n[0]!="%"){if(!/^X\d+$/.test(n))return null;n="%"+n}return(t=/^%([IQ])0\.(\d+)$/.exec(n))?+t[2]<tr[t[1]]?{z:t[1],i:+t[2],bit:!0,t:n}:null:(t=/^%(M|S|X)(\d+)$/.exec(n))?+t[2]<tr[t[1]]?{z:t[1],i:+t[2],bit:!0,t:n}:null:(t=/^%(MW|KW|SW)(\d+)(?::X(\d+))?$/.exec(n))?+t[2]<tr[t[1]]&&(t[3]==null||+t[3]<16)?{z:t[1],i:+t[2],k:t[3]==null?null:+t[3],bit:t[3]!=null,t:n}:null:(t=/^%TM(\d+)(?:\.([QVP]))?$/.exec(n))?+t[1]<tr.TM?{z:"TM",i:+t[1],ch:t[2]||"Q",nu:!t[2],bit:(t[2]||"Q")=="Q",t:`%TM${t[1]}.${t[2]||"Q"}`}:null:(t=/^%C(\d+)(?:\.([DEFVP]))?$/.exec(n))&&+t[1]<tr.C?{z:"C",i:+t[1],ch:t[2]||"D",nu:!t[2],bit:!/[VP]/.test(t[2]||"D"),t:`%C${t[1]}.${t[2]||"D"}`}:null}var en=n=>/^(Q|M|MW)$/.test(n.z)||n.z=="S"&&n.i>=64||n.z=="S"&&n.i<2||(n.z=="TM"||n.z=="C")&&/[VP]/.test(n.ch),Sl=class{constructor(t){this.p=t,this.force={I:{},Q:{}},this.I=new Uint8Array(14),this.Q=new Uint8Array(10),this.QF=new Uint8Array(10),this.froid(!0)}froid(t){this.M=new Uint8Array(256),this.S=new Uint8Array(128),this.X=new Uint8Array(64),this.XT=new Float64Array(64),(t||!this.MW)&&(this.MW=new Int16Array(256)),this.KW=new Int16Array(256),this.SW=new Int16Array(64),this.Q.fill(0);for(let e in this.p.kw||{})this.KW[e]=this.p.kw[e];this.TM=Array.from({length:32},(e,i)=>new bl(this.p.tm?.[i])),this.C=Array.from({length:32},(e,i)=>new Tl(this.p.c?.[i])),this.fronts=[]}lire(t){switch(t.z){case"TM":{let e=this.TM[t.i];return t.ch=="Q"?e.Q:t.ch=="V"?e.V:e.P}case"C":return+this.C[t.i][t.ch];default:{let e=this[t.z][t.i];return t.k==null?e:e>>t.k&1}}}ecrire(t,e){switch(t.z){case"TM":t.ch=="P"&&(this.TM[t.i].P=_n(e));break;case"C":t.ch=="P"?this.C[t.i].P=_n(e):this.C[t.i].V=_n(e);break;default:if(t.k!=null){let i=1<<t.k;this[t.z][t.i]=e?this[t.z][t.i]|i:this[t.z][t.i]&~i}else this[t.z][t.i]=t.bit?e?1:0:_n(e)}}},bl=class{constructor(t={}){this.type=t.type||"TON",this.base=xn[t.base]||100,this.P=t.p??0,this.Q=0,this.ms=0,this.e=0,this.pulse=!1,this.IN=0}get V(){return Math.min(this.P,Math.floor(this.ms/this.base+1e-6))}agir(t,e){let i=this.P*this.base;t=t?1:0;let s=t&&!this.e;return this.IN=t,this.type=="TON"?t?(s||(this.ms=Math.min(i,this.ms+e)),this.Q=this.ms>=i-1e-6?1:0):(this.ms=0,this.Q=0):this.type=="TOF"?t?(this.ms=0,this.Q=1):this.Q&&(this.ms=this.e?0:this.ms+e,this.ms>=i-1e-6&&(this.Q=0,this.ms=i)):(s&&!this.pulse?(this.pulse=!0,this.ms=0,this.Q=1):this.pulse&&(this.ms+=e,this.ms>=i-1e-6&&(this.pulse=!1,this.Q=0,this.ms=i)),!this.pulse&&!t&&(this.ms=0)),this.e=t,this.Q}},Tl=class{constructor(t={}){this.P=t.p??0,this.V=0,this.E=this.F=0,this.cu=this.cd=0,this.ent=[0,0,0,0]}get D(){return this.V==this.P&&this.P>0?1:0}agir(t,e,i,s){this.ent=[t,e,i,s].map(r=>r?1:0),t?(this.V=0,this.E=this.F=0):e?(this.V=this.P,this.E=this.F=0):(i&&!this.cu&&(this.V>=9999?(this.V=0,this.F=1):(this.V++,this.E=0)),s&&!this.cd&&(this.V<=0?(this.V=9999,this.E=1):(this.V--,this.F=0))),this.cu=i?1:0,this.cd=s?1:0}},yh={ET:"AND",OU:"OR",NON:"NOT",OUX:"XOR",VRAI:"TRUE",FAUX:"FALSE",SI:"IF",ALORS:"THEN",SINON:"ELSE",SINON_SI:"ELSIF",FIN_SI:"END_IF"};function Kd(n){let t=[],e=/\s+|\/\/[^\n]*|\(\*[\s\S]*?\*\)|(T#)?(\d+(?:[.,]\d+)?)(ms|s|min)(?![\wÀ-ÿ])|(16#[0-9A-Fa-f]+|2#[01]+|\d+(?:\.\d+)?)|(%[A-Za-z]+\d+(?:\.(?:\d+|[A-Za-z]))?(?::X\d+)?)|([A-Za-zÀ-ÿ_][\wÀ-ÿ]*)|(:=|<>|<=|>=|[-+*/()=<>;:,&.↑↓])/gy,i=0,s=1;for(;i<n.length;){e.lastIndex=i;let r=e.exec(n);if(!r)throw new se(`Caract\xE8re inattendu : \xAB ${n[i]} \xBB`,i);let a=i;if(i=e.lastIndex,s+=r[0].split(`
`).length-1,r[3])t.push({k:"duree",v:parseFloat(r[2].replace(",","."))*{ms:1,s:1e3,min:6e4}[r[3]],p:a,t:r[0]});else if(r[4])t.push({k:"nb",v:r[4].includes("#")?parseInt(r[4].split("#")[1],+r[4].split("#")[0]):Math.trunc(+r[4]),p:a,t:r[4]});else if(r[5])t.push({k:"adr",v:r[5],p:a,t:r[5]});else if(r[6]){let o=r[6].toUpperCase();t.push({k:"id",v:r[6],u:yh[o]||o,p:a,t:r[6]})}else r[7]&&t.push({k:"op",u:r[7],p:a,t:r[7]})}return t.push({k:"fin",p:n.length,t:"la fin"}),t}var Mh=new Set("AND OR NOT XOR TRUE FALSE IF THEN ELSE ELSIF END_IF MOD RISING FALLING ABS MIN MAX SET RESET CASE OF END_CASE FOR TO BY DO END_FOR WHILE END_WHILE".split(" ")),Sh=n=>Mh.has(yh[n.toUpperCase()]||n.toUpperCase())||/^X\d+$/i.test(n),cs=class{constructor(t,e){this.j=Kd(t),this.i=0,this.c=e}get x(){return this.j[this.i]}est(t){let e=this.x;return(e.k=="op"||e.k=="id")&&e.u==t}pris(...t){for(let e of t)if(this.est(e))return this.i++,e;return null}veut(t,e){if(!this.pris(t))throw new se(`Il manque \xAB ${e||t} \xBB avant ${this.x.k=="fin"?"la fin":`\xAB ${this.x.t} \xBB`}.`,this.x.p)}adr(t="L"){let e=this.x,i=null;if(e.k=="adr"){if(i=ei(e.v),!i)throw new se(`${e.v} n'existe pas sur cet automate.`,e.p)}else if(e.k=="id"&&!Mh.has(e.u)){let s=this.c.sym.get(e.v.toLowerCase());if(i=ei(s||e.v),!i)throw new se(`\xAB ${e.v} \xBB n'est pas un symbole connu.`,e.p)}else throw new se(`J'attendais une variable, pas ${e.k=="fin"?"la fin":`\xAB ${e.t} \xBB`}.`,e.p);if(this.i++,i.nu&&this.est(".")){let s=this.j[this.i+1];if(s.k=="id"){let r=ei(i.t.replace(/\..*$/,"")+"."+s.u);if(!r)throw new se(`\xAB .${s.t} \xBB n'existe pas ici.`,s.p);this.i+=2,i=r}}return t&&this.c.use?.(i,t),i}expr(){let t=this.oux();for(;this.pris("OR");){let e=t,i=this.oux();this.bits(e,i),t=ze(s=>e.f(s)|i.f(s),!0,"OR",e,i)}return t}oux(){let t=this.et();for(;this.pris("XOR");){let e=t,i=this.et();this.bits(e,i),t=ze(s=>e.f(s)^i.f(s),!0,"XOR",e,i)}return t}et(){let t=this.cmp();for(;this.pris("AND","&",".");){let e=t,i=this.cmp();this.bits(e,i),t=ze(s=>{let r=e.f(s),a=i.f(s);return r&a},!0,"AND",e,i)}return t}bits(...t){for(let e of t)if(!e.bit)throw new se("Ici il faut des bits (vrai ou faux), pas un nombre.",e.p??this.x.p)}cmp(){let t=this.som(),e=this.pris("=","<>","<=",">=","<",">");if(!e)return t;let i=this.som(),s={"=":(r,a)=>r==a,"<>":(r,a)=>r!=a,"<":(r,a)=>r<a,">":(r,a)=>r>a,"<=":(r,a)=>r<=a,">=":(r,a)=>r>=a}[e];return ze(r=>s(t.f(r),i.f(r))?1:0,!0,"CMP")}som(){let t=this.prod(),e;for(;e=this.pris("+","-");){let i=t,s=this.prod();if(e=="+"&&i.bit&&s.bit){t=ze(r=>i.f(r)|s.f(r),!0,"OR",i,s);continue}this.nombres(i,s),t=ze(e=="+"?r=>_n(i.f(r)+s.f(r)):r=>_n(i.f(r)-s.f(r)),!1)}return t}prod(){let t=this.un(),e;for(;e=this.pris("*","/","MOD");){let i=t,s=this.un();if(e=="*"&&i.bit&&s.bit){t=ze(r=>i.f(r)&s.f(r),!0,"AND",i,s);continue}this.nombres(i,s),t=ze(e=="*"?r=>_n(i.f(r)*s.f(r)):r=>{let a=s.f(r);return a?_n(e=="/"?i.f(r)/a:i.f(r)%a):(r.S[18]=1,0)},!1)}return t}nombres(...t){for(let e of t)if(e.bit)throw new se("Ici il faut des nombres, pas des bits.",e.p??this.x.p)}un(){let t=this.x;if(this.pris("NOT")||this.pris("/")){let a=this.un();return this.bits(a),ze(o=>a.f(o)?0:1,!0,"NOT",a)}if(this.pris("-")){let a=this.un();return this.nombres(a),ze(o=>-a.f(o),!1)}if(this.pris("(")){let a=this.expr();return this.veut(")"),a}if(t.k=="nb"){if(this.i++,t.v>32767)throw new se(`${t.t} est trop grand (32767 au maximum).`,t.p);return{...ze(()=>t.v,!1),p:t.p,cst:t.v,bitOK:t.v<2}}if(t.k=="duree"){if(this.i++,!this.pris("/"))throw new se(`Apr\xE8s \xAB ${t.t} \xBB, \xE9cris l'\xE9tape : \xAB ${t.t}/X2 \xBB veut dire \xAB ${t.t} apr\xE8s l'activation de l'\xE9tape 2 \xBB.`,t.p);let a=this.adr();if(a.z!="X")throw new se("La dur\xE9e se compte depuis une \xE9tape, par exemple X2.",t.p);return ze(o=>o.X[a.i]&&o.XT[a.i]>=t.v-1e-6?1:0,!0,"DUREE")}let e=this.pris("TRUE","FALSE");if(e)return ze(()=>e=="TRUE"?1:0,!0,"CST");let i=this.pris("RISING","FALLING","\u2191","\u2193");if(i){let a=this.pris("(");i.length>1&&!a&&this.veut("(");let o=a?this.expr():this.un();a&&this.veut(")"),this.bits(o);let l=this.c.front(),c=i=="RISING"||i=="\u2191";return ze(h=>{let u=o.f(h)?1:0,d=h.fronts[l];return h.fronts[l]=u,d===void 0?0:c?u&(d^1):d&(u^1)},!0,c?"FM":"FD",o)}let s=this.pris("ABS","MIN","MAX");if(s){this.veut("(");let a=this.expr();if(this.nombres(a),s=="ABS")return this.veut(")"),ze(l=>Math.abs(a.f(l)),!1);this.veut(",");let o=this.expr();return this.veut(")"),ze(l=>Math[s.toLowerCase()](a.f(l),o.f(l)),!1)}let r=this.adr();return{...ze(a=>a.lire(r),r.bit,"VAR"),adr:r,p:t.p}}bloc(...t){let e=[];for(;;){for(;this.pris(";"););if(this.x.k=="fin"||t.some(i=>this.est(i)))break;e.push(this.ordre())}return i=>{for(let s of e)s(i)}}cond(){let t=this.expr();return this.bits(t),t.f}ordre(){let t=this.x;if(this.pris("IF")){let r=[],a=null,o=this.cond();for(this.veut("THEN"),r.push([o,this.bloc("ELSIF","ELSE","END_IF")]);this.pris("ELSIF");)o=this.cond(),this.veut("THEN"),r.push([o,this.bloc("ELSIF","ELSE","END_IF")]);return this.pris("ELSE")&&(a=this.bloc("END_IF")),this.veut("END_IF"),this.pris(";"),l=>{for(let[c,h]of r)if(c(l))return h(l);a?.(l)}}if(this.pris("CASE")){let r=this.expr();this.nombres(r),this.veut("OF");let a=[],o=null;for(;!this.est("END_CASE")&&!this.est("ELSE");){let l=[];do{let h=this.x;if(h.k!="nb")throw new se("Dans un CASE, chaque cas commence par un nombre.",h.p);this.i++,l.push(h.v)}while(this.pris(","));this.veut(":");let c=[];for(;;){for(;this.pris(";"););if(this.est("END_CASE")||this.est("ELSE")||this.x.k=="fin"||this.x.k=="nb"&&/^[:,]$/.test(this.j[this.i+1].u||""))break;c.push(this.ordre())}a.push([l,c])}return this.pris("ELSE")&&(o=this.bloc("END_CASE")),this.veut("END_CASE"),this.pris(";"),l=>{let c=r.f(l);for(let[h,u]of a)if(h.includes(c)){for(let d of u)d(l);return}o?.(l)}}if(this.pris("FOR")){let r=this.adr("E");this.veut(":=");let a=this.expr();this.veut("TO");let o=this.expr(),l={f:()=>1};this.pris("BY")&&(l=this.expr()),this.veut("DO");let c=this.bloc("END_FOR");return this.veut("END_FOR"),this.pris(";"),h=>{let u=l.f(h)||1,d=o.f(h),m=0;for(let f=a.f(h);u>0?f<=d:f>=d;f+=u)if(h.ecrire(r,f),c(h),++m>5e3){h.garde=!0;break}}}if(this.pris("WHILE")){let r=this.cond();this.veut("DO");let a=this.bloc("END_WHILE");return this.veut("END_WHILE"),this.pris(";"),o=>{let l=0;for(;r(o);)if(a(o),++l>5e3){o.garde=!0;break}}}let e=this.pris("SET","RESET");if(e){this.veut("(");let r=this.adr("E");if(!r.bit||!en(r))throw new se(`On ne peut pas \xE9crire dans ${r.t}.`,t.p);this.veut(")"),this.fin();let a=e=="SET"?1:0;return o=>o.ecrire(r,a)}let i=this.adr(null);if(this.est("(")&&(i.z=="TM"||i.z=="C")){this.c.use?.(i,"E"),this.i++;let r={},a=i.z=="TM"?["IN"]:["R","S","CU","CD"];do{let l=this.x;if(this.i++,!a.includes(l.u))throw new se(`Entr\xE9e inconnue. Sur ${i.z=="TM"?"%TM":"%C"} il y a : ${a.join(", ")}.`,l.p);this.veut(":="),r[l.u]=this.cond()}while(this.pris(","));this.veut(")"),this.fin();let o=()=>0;return i.z=="TM"?l=>l.TM[i.i].agir((r.IN||o)(l),l.dt):l=>l.C[i.i].agir((r.R||o)(l),(r.S||o)(l),(r.CU||o)(l),(r.CD||o)(l))}if(!en(i))throw new se(i.z=="I"?`${i.t} est une entr\xE9e : le programme peut la lire, pas l'\xE9crire.`:`On ne peut pas \xE9crire dans ${i.t}.`,t.p);this.c.use?.(i,"E"),this.veut(":=",":=");let s=this.expr();if(i.bit!=s.bit&&!(i.bit&&s.bitOK))throw new se(i.bit?`${i.t} est un bit : il lui faut vrai ou faux.`:`${i.t} est un nombre : il lui faut un calcul, pas un bit.`,t.p);return this.fin(),r=>r.ecrire(i,s.f(r))}fin(){this.x.k=="fin"||/^(END_|ELSE|ELSIF)/.test(this.x.u||"")||this.veut(";",";")}};function ze(n,t,e,...i){return{f:n,bit:!!t,op:e,l:i}}function yl(n,t){if(!n.trim())throw new se("La condition est vide.",0);let e=new cs(n,t),i=e.expr();if(e.x.k!="fin")throw new se(`Je ne comprends pas \xAB ${e.x.t} \xBB \xE0 cet endroit.`,e.x.p);if(!i.bit&&!i.bitOK)throw new se("Le r\xE9sultat doit \xEAtre vrai ou faux.",0);return i}function Ml(n,t){if(!n.trim())throw new se("L'op\xE9ration est vide.",0);let e=new cs(n,t),i=e.bloc();if(e.x.k!="fin")throw new se(`Je ne comprends pas \xAB ${e.x.t} \xBB \xE0 cet endroit.`,e.x.p);return i}var Qd={CMP:2,TM:2,C:2,OP:2},tf={TM:2,C:4},ni=n=>Qd[n.t]||1,Xn=n=>tf[n.t]||1,ci=["()","(/)","(S)","(R)"],vn=["NO","NF","FM","FD"],sa=class{constructor(t){this.charger(t)}charger(t){this.p=t,this.m=new Sl(t),this.run=!1,this.erreurs=[],this.defaut="",this.cycles=0,this.ms=0,this.charge=0,this.trace=new Map,this.compiler()}compiler(t=this.p){this.p=t;let e=[],i=new Map;this.refs=[];let s=0;for(let[l,c]of Object.entries(t.symboles||{}))c.s&&i.set(c.s.toLowerCase(),l);this.sym=i;let r=new Map,a=[],o=new Map;for(let[l,c]of(t.pou||[]).entries())if(c.lang=="SFC")for(let h of c.etapes)o.has(h.n)&&e.push({grave:1,pou:l,etape:h.n,t:`L'\xE9tape ${h.n} existe deux fois.`}),o.set(h.n,l);for(let[l,c]of(t.pou||[]).entries()){let h=m=>({sym:i,front:()=>s++,use:(f,_)=>{this.refs.push({a:f.t,mode:_,pou:l,...m}),f.z=="X"&&!o.has(f.i)&&e.push({grave:0,pou:l,...m,t:`L'\xE9tape X${f.i} n'existe pas dans le GRAFCET.`}),_=="L"&&f.z=="TM"&&!t.tm?.[f.i]&&e.push({grave:0,pou:l,...m,t:`%TM${f.i} n'est pas r\xE9gl\xE9 (type et dur\xE9e).`})}}),u=(m,f)=>{try{return f(h(m))}catch(_){if(!(_ instanceof se))throw _;return e.push({grave:1,pou:l,...m,pos:_.pos,t:_.message}),null}},d=(m,f,_)=>{let p=m.t;(r.get(p)||r.set(p,[]).get(p)).push({ou:{pou:l,...f},type:_})};if(c.lang=="ST"){let m=u({},f=>Ml(c.texte||";",f));a.push({ip:l,k:"ST",f:m});for(let f of this.refs)f.pou==l&&f.mode=="E"&&!f.vu&&(f.vu=1)}else c.lang=="SFC"?a.push(this._sfc(c,l,u,d,e)):a.push({ip:l,k:"LD",l:c.reseaux.map((m,f)=>this._reseau(m,l,f,u,d,e))})}for(let[l,c]of r){let h=c.filter(d=>d.type=="="&&d.ou.pou!=null);new Set(h.map(d=>d.ou.etape!=null?"sfc"+d.ou.pou:d.ou.pou+","+d.ou.res)).size>1&&e.push({grave:0,...h[h.length-1].ou,t:`${sf(t,l)} est command\xE9 par ${h.length} bobines : seule la derni\xE8re compte. Mets les conditions en parall\xE8le sur une seule bobine.`})}this.prog=a,this.messages=e,this.m.p=t;for(let l=0;l<32;l++){let c=t.tm?.[l]||{},h=this.m.TM[l];h.type=c.type||"TON",h.base=xn[c.base]||100,h.P=c.p??0,this.m.C[l].P=t.c?.[l]?.p??0}for(let l in t.kw||{})this.m.KW[l]=t.kw[l];for(let l of a)if(l.k=="SFC")for(let c of l.init)l.pou.etapes.some(h=>this.m.X[h.n])||(this.m.X[c]=1);for(let l=0;l<64;l++)o.has(l)||(this.m.X[l]=0);return e}_reseau(t,e,i,s,r,a){let o=[],l=(f,_)=>({res:i,l:f,c:_}),c=Object.keys(t.c).length,h={},u=(f,_,p)=>s(_,g=>{if(!f.a)throw new se("Il manque l'adresse ou le symbole.",0);let y=new cs(f.a,g),w=y.adr(p);if(y.x.k!="fin")throw new se(`\xAB ${f.a} \xBB n'est pas une adresse.`,0);if(!w.bit)throw new se(`${w.t} est un nombre. Un contact ou une bobine a besoin d'un bit.`,0);return w});for(let[f,_]of Object.entries(t.c)){let[p,g]=f.split(",").map(Number),y=l(p,g),w={l:p,c:g,t:_.t,w:ni(_),h:Xn(_)};if(_.t=="-")w.f=null;else if(vn.includes(_.t)){let E=u(_,y,"L");w.a=E,E&&/F[MD]/.test(_.t)&&(w.k=`${e}/${i}/${f}`)}else if(ci.includes(_.t)){let E=u(_,y,"E");E&&!en(E)?a.push({grave:1,pou:e,...y,t:E.z=="I"?`${E.t} est une entr\xE9e : on ne peut pas la mettre sur une bobine.`:`On ne peut pas \xE9crire dans ${E.t}.`}):(w.a=E,E&&r(E,y,/[SR]/.test(_.t)?_.t[1]:"="))}else _.t=="CMP"?w.f=s(y,E=>yl(_.e||"",E))?.f:_.t=="OP"?w.f=s(y,E=>{let C=this.refs.length,T=Ml(_.e||"",E);for(let x of this.refs.slice(C))x.mode=="E"&&r(ei(x.a),y,"op");return T}):(_.t=="TM"||_.t=="C")&&(w.n=_.n??0,this.refs.push({a:`%${_.t}${w.n}`,mode:"E",pou:e,...y}),_.t=="TM"&&!this.p.tm?.[w.n]?.p&&a.push({grave:0,pou:e,...y,t:`%TM${w.n} : la dur\xE9e (pr\xE9s\xE9lection) est \xE0 0.`}),_.t=="C"&&!this.p.c?.[w.n]?.p&&a.push({grave:0,pou:e,...y,t:`%C${w.n} : la pr\xE9s\xE9lection est \xE0 0.`}));o.push(w)}o.sort((f,_)=>f.c-_.c||f.l-_.l);let d=Object.keys(t.v||{}).map(f=>f.split(",").map(Number)),m=o.some(f=>ci.includes(f.t)||/^(OP|TM|C)$/.test(f.t));return c&&o.some(f=>f.t!="-")&&!m&&a.push({grave:1,pou:e,res:i,t:"Ce r\xE9seau n'a pas de bobine : il ne commande rien."}),{r:t,g:o,v:d,h:t.h||1,N:Array.from({length:(t.h||1)+4},()=>new Uint8Array(12)),cle:`${e}/${i}`}}_executer(t){let e=this.m,i=t.N,s=i.length;for(let a of i)a.fill(0);for(let a=0;a<s;a++)i[a][0]=1;let r=0;for(let a=0;a<=11;a++){if(a){let o=t.v.filter(l=>l[1]==a);if(o.length)for(let l=0;l<2;l++){o.sort((c,h)=>l?h[0]-c[0]:c[0]-h[0]);for(let[c]of o)i[c][a]|i[c+1][a]&&(i[c][a]=i[c+1][a]=1)}}for(;r<t.g.length&&t.g[r].c==a;r++){let o=t.g[r],l=i[o.l][a],c=0;switch(o.t){case"-":c=l;break;case"NO":c=o.a?l&e.lire(o.a):0;break;case"NF":c=o.a?l&(e.lire(o.a)?0:1):0;break;case"FM":case"FD":if(o.a){let h=e.fronts2[o.k],u=e.lire(o.a);e.fronts2[o.k]=u,c=h===void 0?0:l&(o.t=="FM"?u&(h^1):h&(u^1))}break;case"CMP":c=o.f?l&o.f(e):0;break;case"()":o.a&&e.ecrire(o.a,l),c=l;break;case"(/)":o.a&&e.ecrire(o.a,l?0:1),c=l^1;break;case"(S)":o.a&&l&&e.ecrire(o.a,1),c=l;break;case"(R)":o.a&&l&&e.ecrire(o.a,0),c=l;break;case"OP":o.f&&l&&o.f(e),c=l;break;case"TM":c=e.TM[o.n].agir(l,e.dt);break;case"C":{let h=e.C[o.n],u=d=>o.l+d<s?i[o.l+d][a]:0;h.agir(na(t,o.l,a)?u(0):0,na(t,o.l+1,a)?u(1):0,na(t,o.l+2,a)?u(2):0,na(t,o.l+3,a)?u(3):0),i[o.l][a+2]=h.E,i[o.l+1][a+2]=h.D,i[o.l+2][a+2]=h.F,o.s=h.D;continue}}o.s=c,a+o.w<=11&&(i[o.l][a+o.w]=c)}}}_sfc(t,e,i,s,r){let a=new Set(t.etapes.map(c=>c.n)),o=[],l=[];t.etapes.length&&!t.etapes.some(c=>c.init)&&r.push({grave:1,pou:e,t:"Il manque une \xE9tape initiale : au d\xE9marrage, rien ne serait actif."});for(let c of t.trans){let h={trans:c.id};(!c.de.length||!c.vers.length)&&r.push({grave:1,pou:e,...h,t:`La transition ${c.id} doit relier deux \xE9tapes.`}),o.push({...c,de:c.de.filter(u=>a.has(u)),vers:c.vers.filter(u=>a.has(u)),f:i(h,u=>yl(c.cond||"",u))?.f,s:0})}for(let c of t.etapes)for(let[h,u]of(c.act||[]).entries()){let d={etape:c.n,act:h};if(!u.a?.trim()){r.push({grave:0,pou:e,...d,t:`\xC9tape ${c.n} : une action est vide.`});continue}if(u.q=="OP"){let f=i(d,_=>Ml(u.a,_));l.push({n:c.n,q:"OP",f});continue}let m=i(d,f=>{let _=new cs(u.a,f),p=_.adr(null);if(_.x.k!="fin")throw new se(`\xAB ${u.a} \xBB n'est pas une adresse.`,0);if(p.z=="TM")return f.use(p,"E"),p;if(!p.bit||!en(p))throw new se(p.z=="I"?`${p.t} est une entr\xE9e : une \xE9tape ne peut pas la commander.`:`Une \xE9tape ne peut pas commander ${p.t}.`,0);return f.use(p,"E"),p});if(m){let f=null;u.si?.trim()&&(f=i(d,_=>yl(u.si,_))?.f),l.push({n:c.n,q:u.q||"N",a:m,c:f}),m.z!="TM"&&s(m,d,(u.q||"N")=="N"?"=":u.q)}}return{ip:e,k:"SFC",pou:t,tr:o,act:l,init:t.etapes.filter(c=>c.init).map(c=>c.n)}}_grafcet(t){let e=this.m,i=[],s=[],r=e.dt;if(!t.pou.etapes.some(o=>e.X[o.n]))for(let o of t.init)e.X[o]=1,e.XT[o]=0,e.XN[o]=1;for(let o of t.tr){let l=o.f?o.f(e):0;o.r=l,o.s=o.de.length&&o.de.every(c=>e.X[c])?1:0,o.s&&l&&(i.push(...o.de),s.push(...o.vers))}for(let o of t.pou.etapes){let l=o.n;s.includes(l)?((!e.X[l]||i.includes(l))&&(e.XT[l]=0,e.XN[l]=1),e.X[l]=1):i.includes(l)?(e.X[l]=0,e.XT[l]=0):e.X[l]&&(e.XT[l]+=r)}let a=new Map;for(let o of t.act){let l=e.X[o.n]&&(!o.c||o.c(e))?1:0;o.q=="OP"?e.X[o.n]&&e.XN[o.n]&&o.f&&o.f(e):o.q=="N"?a.set(o.a.t,[o.a,(a.get(o.a.t)?.[1]||0)|l]):l&&e.ecrire(o.a,o.q=="S"?1:0)}for(let[o,l]of a.values())o.z=="TM"?e.TM[o.i].agir(l,r):e.ecrire(o,l);for(let o of t.pou.etapes)e.XN[o.n]=0}demarrer(t=!0){return this.messages.some(e=>e.grave)?!1:(t&&(this.m.froid(!1),this.compiler()),this.m.fronts=[],this.m.fronts2={},this.m.XN=new Uint8Array(64),this.m.S[0]=t?1:0,this.premier=!0,this.run=!0,this.defaut="",this.ms=0,this.cycles=0,!0)}arreter(){this.run=!1,this.m.Q.fill(0),this._sorties()}_sorties(){let t=this.m;for(let e=0;e<10;e++)t.QF[e]=t.force.Q[e]??t.Q[e]}cycle(t,e=10){let i=this.m,s=performance.now();for(let a=0;a<14;a++)i.I[a]=i.force.I[a]??(t[a]?1:0);if(i.dt=e,!this.run)return this._sorties(),i.QF;this.ms+=e;let r=this.ms;i.fronts2??={},i.XN??=new Uint8Array(64),i.S[13]=this.premier?1:0,i.S[4]=r%10<5?1:0,i.S[5]=r%100<50?1:0,i.S[6]=r%1e3<500?1:0,i.S[7]=r%6e4<3e4?1:0,i.garde=!1;for(let a of this.prog)if(a.k=="LD")for(let o of a.l)this._executer(o);else a.k=="SFC"?this._grafcet(a):a.f?.(i);if(i.garde)return this.defaut="Chien de garde : une boucle du programme ne s'arr\xEAte pas.",this.arreter(),i.QF;for(let a=0;a<10;a++)i.force.Q[a]!=null&&(i.Q[a]=i.force.Q[a]);return this._sorties(),i.S[0]=i.S[1]=0,this.premier=!1,this.cycles++,this.charge+=(performance.now()-s-this.charge)*.05,i.QF}},ef=(n,t,e)=>n.v.some(([i,s])=>s==e&&(i==t||i+1==t)),na=(n,t,e)=>e==0?!1:!!nf(n,t,e)||ef(n,t,e),nf=(n,t,e)=>n.g.find(i=>i.l==t&&i.c+i.w==e)||n.g.find(i=>i.t=="C"&&i.c+2==e&&t>i.l&&t<i.l+3),sf=(n,t)=>{let e=n.symboles?.[t]?.s;return e?`${e} (${t})`:t};function bh(n,t=e=>e){let e=(u,d)=>u===null||d===null?null:u===1?d:d===1?u:{o:"ET",l:[...u.o=="ET"?u.l:[u],...d.o=="ET"?d.l:[d]]},i=u=>JSON.stringify(u),s=u=>{let d=[],m=new Set;for(let f of u.flatMap(_=>_&&_.o=="OU"?_.l:[_]))f!==null&&!m.has(i(f))&&(m.add(i(f)),d.push(f));return d.length?d.includes(1)?1:d.length==1?d[0]:{o:"OU",l:d}:null},r=(n.h||1)+4,a=Array.from({length:r},()=>Array(12).fill(null)),o=[];for(let u of a)u[0]=1;let l=Object.entries(n.c).map(([u,d])=>{let[m,f]=u.split(",").map(Number);return{l:m,c:f,e:d}}).sort((u,d)=>u.c-d.c||u.l-d.l),c=Object.keys(n.v||{}).map(u=>u.split(",").map(Number)),h=(u,d)=>l.some(m=>m.l==u&&m.c+ni(m.e)==d)||c.some(([m,f])=>f==d&&(m==u||m+1==u));for(let u=0;u<=11;u++){if(u){let d=c.filter(f=>f[1]==u).sort((f,_)=>f[0]-_[0]),m=[];for(let[f]of d)if(m.length&&m[m.length-1]==f)m.push(f+1);else{if(m.length){let _=s(m.map(p=>a[p][u]));m.forEach(p=>a[p][u]=_)}m=[f,f+1]}if(m.length){let f=s(m.map(_=>a[_][u]));m.forEach(_=>a[_][u]=f)}}for(let{l:d,c:m,e:f}of l)if(m==u){let _=a[d][u],p=null,g=f.a?t(f.a):"?";if(f.t=="-")p=_;else if(vn.includes(f.t))p=e(_,{v:g,t:f.t});else if(f.t=="CMP")p=e(_,{v:f.e||"?",t:"CMP"});else if(ci.includes(f.t))o.push({e:f,x:_}),p=_;else if(f.t=="OP")o.push({e:f,x:_}),p=_;else if(f.t=="TM")o.push({e:f,x:_}),p={v:`%TM${f.n}.Q`,t:"NO"};else if(f.t=="C"){o.push({e:f,x:_,k:[0,1,2,3].map(y=>h(d+y,u)?a[d+y][u]:null)}),a[d][u+2]={v:`%C${f.n}.E`,t:"NO"},a[d+1][u+2]={v:`%C${f.n}.D`,t:"NO"},a[d+2][u+2]={v:`%C${f.n}.F`,t:"NO"};continue}u+ni(f)<=11&&(a[d][u+ni(f)]=p)}}return o}var rf=n=>n.t=="NO"?n.v:n.t=="NF"?"NOT "+n.v:n.t=="FM"?`RISING(${n.v})`:n.t=="FD"?`FALLING(${n.v})`:`(${n.v})`,gn=n=>n===null?"FALSE":n===1?"TRUE":n.o?n.l.map(t=>t.o&&t.o!=n.o?`(${gn(t)})`:gn(t)).join(n.o=="ET"?" AND ":" OR "):rf(n);function Th(n){return n.map(({e:t,x:e,k:i})=>t.t=="()"?`${t.a} := ${gn(e)};`:t.t=="(/)"?`${t.a} := NOT (${gn(e)});`:t.t=="OP"?e===1?`${t.e};`:`IF ${gn(e)} THEN ${t.e}; END_IF`:t.t=="TM"?`%TM${t.n}(IN := ${gn(e)});`:t.t=="C"?`%C${t.n}(${["R","S","CU","CD"].map((s,r)=>i[r]===null?"":`${s} := ${gn(i[r])}`).filter(Boolean).join(", ")});`:e===1?`${t.t=="(S)"?"SET":"RESET"}(${t.a});`:`IF ${gn(e)} THEN ${t.t=="(S)"?"SET":"RESET"}(${t.a}); END_IF`).join(`
`)}function Eh(n){let t=[],e={NO:"",NF:"N",FM:"R",FD:"F"},i=(a,o="")=>t.push(a.padEnd(7)+o),s=(a,o)=>{o.t=="CMP"?i(a+" [",o.v+" ]"):i(a+e[o.t],o.v)},r=(a,o)=>{if(a===1)return i(o||"LD","1");if(a===null)return i(o||"LD","0");if(!a.o)return s(o||"LD",a);let l=a.o=="ET"?"AND":"OR",[c,...h]=a.l;o?c.o?(i(o+"("),r(c)):i(o+"("+e[c.t],c.v):r(c);for(let u of h)u.o?r(u,l):s(l,u);o&&i(")")};for(let{e:a,x:o,k:l}of n){if(a.t=="TM"){i("BLK",`%TM${a.n}`),r(o),i("IN"),i("END_BLK");continue}if(a.t=="C"){i("BLK",`%C${a.n}`),["R","S","CU","CD"].forEach((c,h)=>{l[h]!==null&&(r(l[h]),i(c))}),i("END_BLK");continue}r(o),a.t=="OP"?i("[",a.e+" ]"):i({"()":"ST","(/)":"STN","(S)":"S","(R)":"R"}[a.t],a.a)}return t.join(`
`)}var aa=[["VerinRentre","1S1","v\xE9rin rentr\xE9"],["VerinSorti","1S2","v\xE9rin sorti"],["BpDepart","S1","bouton d\xE9part cycle"],["BpRearmement","S2","bouton r\xE9armement"],["ArretOK","AU","arr\xEAt d'urgence, contact NF : 1 = tout va bien"],["PiecePresente","B1","pi\xE8ce devant le v\xE9rin"],["PieceMauvaise","B2","pi\xE8ce mauvaise au contr\xF4le"],["ModeAuto","S3","commutateur : 0 = MANU, 1 = AUTO"],["FinTapis","B3","pi\xE8ce en bout de tapis"],["PressionOK","B4","pression d'air suffisante"]],oa=[["SortirVerin","1Y1","distributeur 5/2 monostable : 1 = sortir, 0 = rentrer"],["Soufflette","2Y1","jet d'air qui \xE9jecte la pi\xE8ce"],["VoyantVert","H1","voyant vert"],["VoyantRouge","H2","voyant rouge"],["VoyantOrange","H3","voyant orange"],["MoteurTapis","KM1","contacteur du moteur de tapis"]],wh=()=>{let n={};return aa.forEach(([t,e,i],s)=>n["%I0."+s]={s:t,c:`${e} \u2013 ${i}`}),oa.forEach(([t,e,i],s)=>n["%Q0."+s]={s:t,c:`${e} \u2013 ${i}`}),n};var af={r:[.123,-.195,.912],v:[.7,0,.912]},ra=class{constructor(t=Math.random){this.hasard=t,this.taux=.17,this.raz(!0)}raz(t){t&&(this.t=0,this.pos=0,this.tapis=[],this.defile=0,this.sol=[],this.vols=[],this.auto=this.s1=this.s2=this.au=!1,this.sans_air=this.capteur_coupe=!1,this.appro=!0,this.forceTapis=!0,this.bar=6,this.evts=[],this.no=0,this.butee="rentre",this.vanne=!1,this.tv=0,this.sorties={},this.chute=0,this.pile=Array.from({length:8},()=>this._piece()),this.debut=null),this.bons=this.rebut=this.erreurs=0,this.bac={r:[],v:[]},this.cycles=[]}_piece(){return{ko:this.hasard()<this.taux,rz:(this.hasard()-.5)*.03,y:(this.hasard()-.5)*.0016}}noter(t){this.evts.push([++this.no,this.t,t]),this.evts.length>300&&this.evts.splice(0,100)}remplir(){for(;this.pile.length<8;)this.pile.push(this._piece());this.appro=!0}vider(){this.pile=this.pos<=.05?[]:this.pile.slice(0,1),this.appro=!1}get presente(){return this.pile.length>0&&this.chute<=0&&this.pos<=.05&&!this.enAttente}capteurs(){return{VerinRentre:this.pos<=.02,VerinSorti:this.pos>=.98&&!this.capteur_coupe,BpDepart:this.s1,BpRearmement:this.s2,ArretOK:!this.au,PiecePresente:this.presente,PieceMauvaise:this.tapis.some(t=>t.ko&&Math.abs(t.x- -.003)<.0315),ModeAuto:this.auto,FinTapis:this.tapis.some(t=>Math.abs(t.x-.535)<.024),PressionOK:this.bar>4}}entrees(){let t=this.capteurs();return[...aa.map(([e])=>t[e]?1:0),0,0,0,0]}avancer(t,e){this.t+=t;let i=this.sorties={};oa.forEach(([d],m)=>i[d]=e[m]?1:0),this.bar+=((this.sans_air?0:6-(i.Soufflette?.5:0))-this.bar)*Math.min(1,t*(this.sans_air?3:5));let s=!this.sans_air,r=this.pos;!!i.SortirVerin!=this.vanne?(this.tv+=t)>=.035&&(this.vanne=!this.vanne,this.tv=0):this.tv=0,s&&(this.pos=this.vanne?Math.min(1,r+t/.6):Math.max(0,r-t/.5));let a=this.pile[0],o=-.24+.11*this.pos;if(r<=.02&&this.pos>.02&&(this.debut=this.t,this.butee="",this.noter("part")),a&&this.chute<=0&&!a.pris&&this.pos>.02&&(a.pris=!0),a?.pris){let d=o;for(let m of[...this.tapis].sort((f,_)=>f.x-_.x))if(m.x<d+.0446)m.x=d+.0446,d=m.x;else break}if(r<.98&&this.pos>=.98&&(this.butee="sorti",this.noter("sorti"),a?.pris&&(this.pile.shift(),a.x=o,this.tapis.push(a),this.enAttente=!0)),r>.02&&this.pos<=.02&&(this.noter(this.butee=="sorti"?"rentre":"demi-tour"),this.debut!=null&&this.butee=="sorti"&&(this.cycles.push([this.t,this.t-this.debut]),this.cycles.length>60&&this.cycles.shift()),this.butee="rentre",this.pile[0]&&(this.pile[0].pris=!1),this.enAttente&&(this.enAttente=!1,this.chute=.22)),this.chute=Math.max(0,this.chute-t),this.appro&&this.pile.length<3&&this.pos<=.02){let d=this.pile.length;for(;this.pile.length<8;)this.pile.push(this._piece());d||(this.chute=.22)}let l=this.forceTapis||i.MoteurTapis;this.vt=(this.vt||0)+((l?.175:0)-(this.vt||0))*Math.min(1,t*14);let c=this.vt*t;this.defile+=c;let h=this.tapis.sort((d,m)=>m.x-d.x),u=1/0;for(let d of[...h])d.x=Math.min(d.x+c,u-.0446),u=d.x,i.Soufflette&&s&&this.bar>3&&Math.abs(d.x-.123)<.042?(h.splice(h.indexOf(d),1),this._vol(d,"r"),this.rebut++,d.ko||this.erreurs++,this.noter(d.ko?"soufflee-mauvaise":"soufflee-bonne")):d.x>=.566&&(h.splice(h.indexOf(d),1),this._vol(d,"v"),this.bons++,d.ko&&this.erreurs++,this.noter(d.ko?"bac-mauvaise":"bac-bonne"));for(let d of this.vols)d.k+=t/d.d,d.k>=1&&this.bac[d.b].push({...d.a,ko:d.p.ko});this.vols=this.vols.filter(d=>d.k<1)}_vol(t,e){let i=this.bac[e].length+this.vols.filter(h=>h.b==e).length;i>=6&&(this.bac[e]=[],this.vols=this.vols.filter(h=>h.b!=e));let s=i%6,[r,a,o]=af[e],l=()=>this.hasard()-.5,c=s<4?{x:r+(s&1?1:-1)*(e=="r"?.0265:.0242)+l()*.002,y:a+(s&2?1:-1)*(e=="r"?.026:.042)+l()*.003,z:o,rx:0,ry:0,rz:l()*.16}:{x:r+(s==4?-.014:.018),y:a+(s==4?.012:-.014),z:o+.047,rx:l()*.25,ry:l()*.3,rz:.5+l()};this.vols.push({p:t,b:e,k:0,d:e=="r"?.52:.42,de:{x:t.x,y:t.y||0,z:.975,rz:t.rz||0},a:c})}pieces(){let t=[],e=this.chute>0?Math.max(0,.0462-4.9*(.22-this.chute)**2):0,i=this.enAttente&&this.pos>.02?.0462:0;this.pile.forEach((s,r)=>{let a=r==0&&s.pris;t.push({x:-.24+(a?.11*this.pos:0),y:s.y,z:.975+r*.0462+(a?0:i+e),rz:s.rz,ko:s.ko})});for(let s of this.tapis)t.push({x:s.x,y:s.y,z:.975,rz:s.rz,ko:s.ko});for(let s of this.vols){let r=s.k,a=r*r*(3-2*r),{de:o,a:l}=s,c=(u,d)=>u+(d-u)*a,h=s.b=="r"?r<.35?o.z+.006*Math.sin(r/.35*Math.PI):o.z+(l.z-o.z)*((r-.35)/.65)**1.35:o.z+(l.z-o.z)*r**1.7;t.push({x:c(o.x,l.x),y:c(o.y,l.y),z:Math.max(l.z,h),rx:(s.b=="r"?1:0)*Math.sin(r*Math.PI)*.75+(l.rx||0)*r,ry:(s.b=="v"?1:0)*Math.sin(r*Math.PI)*.8+(l.ry||0)*r,rz:c(o.rz,l.rz||0),ko:s.p.ko})}for(let s of"rv")t.push(...this.bac[s]);return t}cadence(){let t=this.cycles.filter(([e])=>this.t-e<120).slice(-11);return t.length<2?0:Math.round(3600*(t.length-1)/(t.at(-1)[0]-t[0][0]))}tempsCycle(){let t=this.cycles.slice(-10);return t.length?t.reduce((e,i)=>e+i[1],0)/t.length:0}};var yi=class{taux=.17;tapisForce=!0;recommencer(){this.fait=this.criteres.map(()=>!1),this.erreur="",this.vu=null,this.avant=null,this.debut()}debut(){}get reussi(){return!!this.fait&&this.fait.every(Boolean)}rate(t){this.erreur=t,this.fait=this.criteres.map(()=>!1),this.debut()}regarder(t,e,i,s,r){if(this.reussi)return;let a=this.vu==null?[]:t.evts.filter(c=>c[0]>this.vu).map(c=>c[2]);this.vu=t.no;let o={...e,...i},l=this.avant;if(this.monte=new Set,this.tombe=new Set,l)for(let c in o)o[c]&&!l[c]&&this.monte.add(c),!o[c]&&l[c]&&this.tombe.add(c);this.avant=o,this.suivre(t,t.t,e,i,a,s,r)}},El=class extends yi{nom="Aller-retour";but="Un appui sur S1 : le v\xE9rin sort jusqu'au bout, puis il rentre.";regles=["S1 est un bouton \xE0 impulsion : un appui bref doit suffire.","1Y1 commande un distributeur monostable : il faut le garder \xE0 1 pendant toute la sortie.","Si on garde le doigt sur S1, le v\xE9rin ne fait qu'un seul cycle."];criteres=["3 cycles complets, un par appui","S1 gard\xE9 enfonc\xE9 : un seul cycle"];indices=["Le bouton est rel\xE2ch\xE9 avant la fin de la course. Qu'est-ce qui doit se souvenir de la demande ?","Cherche deux choses : ce qui fait d\xE9marrer la sortie, et le capteur qui doit l'arr\xEAter.","Pour le doigt qui reste sur S1, regarde le contact \xAB front montant \xBB dans la barre d'outils."];debut(){this.demande=null,this.pris=!0,this.n=0,this.tenu=!1,this.fin=null}suivre(t,e,i,s,r){this.monte.has("BpDepart")&&(this.demande=e,this.pris=!1,this.tenu=!0,this.fin=null),i.BpDepart||(this.tenu=!1);for(let a of r)if(a=="part"){if(this.demande==null||this.pris||e-this.demande>1)return this.rate("Le v\xE9rin est parti sans nouvel appui sur S1.");this.pris=!0}else{if(a=="demi-tour")return this.rate("Le v\xE9rin est rentr\xE9 avant d'atteindre 1S2.");a=="rentre"&&this.pris&&(this.n++,this.fin=this.tenu?e:null)}this.fait[0]||=this.n>=3,this.fin!=null&&this.tenu&&e-this.fin>1&&(this.fait[1]=!0)}},wl=class extends yi{nom="Pas de pi\xE8ce, pas de cycle";but="Le cycle ne part que s'il y a une pi\xE8ce devant le v\xE9rin. Le voyant vert dit \xAB pr\xEAt \xBB.";regles=["S1 lance un cycle seulement si B1 voit une pi\xE8ce et si le v\xE9rin est rentr\xE9.","H1 (vert) est allum\xE9 quand la machine est pr\xEAte : v\xE9rin rentr\xE9 et pi\xE8ce pr\xE9sente. Sinon il est \xE9teint.","Pour l'essai sans pi\xE8ce, clique sur \xAB Vider le magasin \xBB."];criteres=["2 cycles avec une pi\xE8ce","Magasin vide : S1 ne fait rien","H1 dit toujours la v\xE9rit\xE9"];indices=["Garde ton programme de l'exercice 1. Il ne manque que des conditions au d\xE9part.","H1 ne d\xE9pend que de deux capteurs, et il n'a pas besoin de m\xE9moire."];debut(){this.n=0,this.vide=null,this.on=this.off=this.faux=0,this.avec=!1,this.etait=[!0,!0]}suivre(t,e,i,s,r,a){let o=i.VerinRentre&&i.PiecePresente;if(this.monte.has("BpDepart")){let[l,c]=this.etait;this.avec=l&&c,this.vide=l&&!c?e:null}for(let l of r)if(l=="part"){if(this.vide!=null)return this.rate("Le v\xE9rin est parti alors qu'il n'y avait pas de pi\xE8ce.")}else l=="rentre"&&this.avec&&this.n++;this.etait=[i.VerinRentre,i.PiecePresente],this.vide!=null&&e-this.vide>1&&(this.fait[1]=!0,this.vide=null),this.fait[0]||=this.n>=2,!!s.VoyantVert==!!o?(this.faux=0,o?this.on+=a:this.off+=a):(this.faux+=a)>.4&&(this.on=this.off=0,this.fait[2]=!1,this.erreur=s.VoyantVert?"H1 est allum\xE9 alors que la machine n'est pas pr\xEAte.":"La machine est pr\xEAte, mais H1 est \xE9teint."),this.fait[2]||=this.on>1&&this.off>1}},Al=class extends yi{nom="Marche automatique";but="Commutateur sur AUTO : un appui sur S1 lance la production, et les cycles s'encha\xEEnent tout seuls.";regles=["S3 = 1 : AUTO. Apr\xE8s un appui sur S1, le v\xE9rin recommence tant qu'il y a des pi\xE8ces.","S3 = 0 : MANU. Un appui, un cycle, comme avant.","Si on repasse en MANU pendant un cycle, le cycle se termine, puis la machine s'arr\xEAte.","Magasin vide : le v\xE9rin attend. Il repart tout seul quand on remplit."];criteres=["5 cycles \xE0 la suite en AUTO, un seul appui","Retour en MANU : le cycle finit, puis arr\xEAt","Magasin vide puis rempli : \xE7a repart tout seul"];indices=["Il y a deux m\xE9moires : \xAB la production est en marche \xBB et \xAB le v\xE9rin doit sortir \xBB.","La premi\xE8re se met \xE0 1 avec S1 en AUTO. Qu'est-ce qui la remet \xE0 0 ?","La deuxi\xE8me peut d\xE9marrer de deux fa\xE7ons : un appui, ou la production en marche avec une pi\xE8ce."];debut(){this.n=0,this.manu=null,this.vide=0}suivre(t,e,i,s,r,a){this.monte.has("BpDepart")&&this.debut(),this.tombe.has("ModeAuto")&&(this.manu=this.n&&t.pos>.02?[null]:null);for(let o of r)if(o=="part"){if(this.manu&&this.manu[0]!=null)return this.rate("La machine est repartie alors que le commutateur est sur MANU.");this.vide>1.2&&i.ModeAuto&&(this.fait[2]=!0),this.vide=0}else{if(o=="demi-tour")return this.rate("Le v\xE9rin est rentr\xE9 avant d'atteindre 1S2.");o=="rentre"&&(i.ModeAuto&&this.n++,this.manu&&(this.manu[0]=e))}this.manu&&this.manu[0]!=null&&e-this.manu[0]>1.5&&(this.fait[1]=!0,this.manu=null),i.ModeAuto&&this.n&&!t.pile.length&&(this.vide+=a),this.fait[0]||=this.n>=5}},Cl=class extends yi{nom="Arr\xEAt d'urgence";but="AU coupe tout. Apr\xE8s, rien ne repart sans r\xE9armement.";regles=["AU est un contact NF : il vaut 1 quand tout va bien, 0 quand on a frapp\xE9 dessus.","D\xE8s que AU tombe \xE0 0 : plus de sortie du v\xE9rin, et H2 (rouge) s'allume.","Quand on d\xE9verrouille AU, rien ne bouge, m\xEAme si on appuie sur S1.","Il faut r\xE9armer avec S2. Ensuite S1 marche \xE0 nouveau et H2 est \xE9teint.","Sur une vraie machine, l'arr\xEAt d'urgence coupe aussi l'\xE9nergie par un relais de s\xE9curit\xE9 c\xE2bl\xE9. Le programme seul ne suffit jamais."];criteres=["AU pendant la sortie : 1Y1 retombe aussit\xF4t","H2 allum\xE9 pendant l'arr\xEAt","AU d\xE9verrouill\xE9 sans r\xE9armer : S1 ne fait rien","S2 puis S1 : la machine repart"];indices=["Il te faut une m\xE9moire \xAB machine en d\xE9faut \xBB.","Elle se met \xE0 1 quand ArretOK passe \xE0 0. Quand a-t-elle le droit de revenir \xE0 0 ?","Toutes les conditions de sortie du v\xE9rin doivent regarder cette m\xE9moire."];debut(){this.phase="marche",this.tc=this.essai=null,this.rouge=0,this.sortait=!1}suivre(t,e,i,s,r,a){if(this.tombe.has("ArretOK")&&(this.phase="arret",this.tc=t.pos>.02&&this.sortait?e:null,this.rouge=0,this.essai=null),this.sortait=!!s.SortirVerin,this.phase!="marche"){if(this.tc!=null&&e-this.tc>.3){if(this.tc=null,s.SortirVerin)return this.rate("AU est enclench\xE9, mais 1Y1 est rest\xE9 \xE0 1.");this.fait[0]=!0}if(i.ArretOK?this.phase=="arret"&&(this.phase="deverrouille"):(this.rouge=s.VoyantRouge?this.rouge+a:0,this.fait[1]||=this.rouge>.5,this.phase="arret"),this.phase=="deverrouille"){if(r.includes("part"))return this.rate("Le v\xE9rin est parti avant le r\xE9armement.");this.monte.has("BpDepart")&&(this.essai=e),this.essai&&e-this.essai>.8&&(this.fait[2]=!0,this.essai=null),this.monte.has("BpRearmement")&&(this.phase="rearme")}else this.phase=="rearme"&&r.includes("rentre")&&(this.fait[3]||=!s.VoyantRouge,this.phase="marche")}}},Rl=class extends yi{nom="Capteur en panne";but="Le v\xE9rin sort, mais 1S2 ne r\xE9pond pas. La machine doit s'en rendre compte toute seule.";regles=["Si 1S2 n'arrive pas 2 secondes apr\xE8s le d\xE9but de la sortie, c'est un d\xE9faut : 1Y1 retombe.","H2 clignote tant que le d\xE9faut n'est pas r\xE9arm\xE9.","Une fois la panne r\xE9par\xE9e, S2 efface le d\xE9faut. S1 relance un cycle normal.","Cr\xE9e la panne avec \xAB D\xE9brancher 1S2 \xBB ou \xAB Couper l'air \xBB."];criteres=["1Y1 retombe environ 2 s apr\xE8s","H2 clignote","R\xE9par\xE9, S2, S1 : un cycle complet"];indices=["Une temporisation TON compte le temps pendant qu'une condition reste vraie. Laquelle ?","Le d\xE9faut est une m\xE9moire, comme \xE0 l'exercice 4. Tu peux utiliser la m\xEAme, ou une deuxi\xE8me.","Pour clignoter, regarde dans Outils \u2192 Objets syst\xE8me : un bit change d'\xE9tat tout seul."];debut(){this.t1=null,this.defaut=!1,this.ch=[],this.repare=0}suivre(t,e,i,s,r){let a=t.sans_air||t.capteur_coupe;if(this.monte.has("SortirVerin")&&(this.t1=e),a&&this.t1!=null){let o=e-this.t1;if(s.SortirVerin){if(o>3.5)return this.rate("1S2 ne r\xE9pond pas depuis plus de 3 secondes, et 1Y1 est toujours \xE0 1.")}else if(this.t1=null,o>=1.5&&o<=3)this.fait[0]=this.defaut=!0,this.ch=[];else if(o>.3)return this.rate(`1Y1 est retomb\xE9 au bout de ${o.toFixed(1).replace(".",",")} s. Il faut environ 2 s.`)}if(this.defaut){(this.monte.has("VoyantRouge")||this.tombe.has("VoyantRouge"))&&(this.ch=[...this.ch.filter(l=>e-l<4),e]);let o=this.ch.slice(1).map((l,c)=>l-this.ch[c]).slice(-3);o.length>=3&&o.every(l=>l>=.1&&l<=1.5)&&(this.fait[1]=!0),!a&&this.monte.has("BpRearmement")&&(this.repare=1),this.repare&&r.includes("rentre")&&!a&&(this.fait[2]=!0)}}},Pl=class extends yi{nom="Trier les pi\xE8ces";but="B2 rep\xE8re les pi\xE8ces mauvaises. La soufflette doit les envoyer au rebut, et elles seules.";taux=.35;regles=["Pi\xE8ce bonne : bouton vert. Pi\xE8ce mauvaise : bouton rouge, un contact NC s'est gliss\xE9 dans la s\xE9rie.","B2 passe \xE0 1 quand une pi\xE8ce mauvaise passe devant le contr\xF4le.","La soufflette 2Y1 est plus loin sur le tapis : la pi\xE8ce y arrive environ 0,7 s apr\xE8s B2.","Un jet court suffit. S'il dure trop longtemps, il emporte aussi la pi\xE8ce suivante."];criteres=["3 pi\xE8ces mauvaises au rebut","5 pi\xE8ces bonnes dans le bac, sans aucune erreur"];indices=["Une temporisation retarde un signal, une autre fabrique une impulsion de dur\xE9e fixe.","Regarde ce que fait un %TM r\xE9gl\xE9 en TON, puis en TP. L'un peut lancer l'autre.","B2 est court : il retombe avant la fin du d\xE9lai. Il faut garder l'information."];debut(){this.m=this.b=0}suivre(t,e,i,s,r){for(let a of r){if(a=="soufflee-bonne")return this.rate("Une pi\xE8ce bonne est partie au rebut.");if(a=="bac-mauvaise")return this.rate("Une pi\xE8ce mauvaise est arriv\xE9e dans le bac des bonnes.");this.m+=a=="soufflee-mauvaise",this.b+=a=="bac-bonne"}this.fait=[this.m>=3,this.b>=5]}},Il=class extends yi{nom="Commander le tapis";but="Le tapis ne doit tourner que quand il sert. Il tourne quand une pi\xE8ce arrive, et il s'arr\xEAte quand la pi\xE8ce est tomb\xE9e dans le bac.";tapisForce=!1;regles=["KM1 est le contacteur du moteur de tapis. Dans cet exercice, c'est ton programme qui le commande.","D\xE8s que le v\xE9rin a pouss\xE9 une pi\xE8ce sur le tapis, KM1 passe \xE0 1.","B3 voit la pi\xE8ce en bout de tapis. Une fois la pi\xE8ce tomb\xE9e, KM1 revient \xE0 0 en moins de 3 secondes.","Tapis arr\xEAt\xE9 au d\xE9marrage."];criteres=["3 pi\xE8ces amen\xE9es jusqu'au bac","Le tapis s'arr\xEAte apr\xE8s la derni\xE8re pi\xE8ce","Jamais plus de 3 s \xE0 vide"];indices=["Il faut une m\xE9moire \xAB tapis en marche \xBB. Quel capteur dit qu'une pi\xE8ce vient d'\xEAtre pos\xE9e ?","B3 passe \xE0 1 quand la pi\xE8ce arrive, puis \xE0 0 quand elle tombe. Quel front t'int\xE9resse ?","Si tu poses plusieurs pi\xE8ces de suite, demande-toi comment savoir s'il en reste sur le tapis. Un compteur sait monter et descendre."];debut(){this.n=0,this.vide=0,this.bloq=0,this.ok=0}suivre(t,e,i,s,r,a){for(let l of r)(l=="bac-bonne"||l=="bac-mauvaise")&&this.n++;let o=t.tapis.length>0;if(o&&!s.MoteurTapis&&t.pos<=.02){if((this.bloq+=a)>2.5)return this.rate("Une pi\xE8ce attend sur le tapis, mais KM1 est \xE0 0.")}else this.bloq=0;if(!o&&s.MoteurTapis){if(this.ok=0,(this.vide+=a)>3)return this.rate("Le tapis tourne \xE0 vide depuis plus de 3 secondes.")}else this.vide=0;this.fait[0]=this.n>=3,!o&&!s.MoteurTapis&&this.n>=1&&(this.ok+=a),this.ok>1&&(this.fait[1]=!0,this.n>=3&&(this.fait[2]=!0))}},Ll=class extends yi{nom="Faire un lot de 5";but="En AUTO, la machine pousse 5 pi\xE8ces, puis elle s'arr\xEAte et allume H3. S2 autorise le lot suivant.";regles=["S1 lance le lot, commutateur sur AUTO.","Apr\xE8s 5 pi\xE8ces pouss\xE9es, le v\xE9rin s'arr\xEAte tout seul et H3 (orange) s'allume.","Lot fini : S1 ne fait rien tant qu'on n'a pas appuy\xE9 sur S2.","S2 \xE9teint H3 et remet le compte \xE0 z\xE9ro. S1 lance alors un nouveau lot de 5."];criteres=["Un lot de 5 pi\xE8ces, pas une de plus","H3 allum\xE9 quand le lot est fini","S1 sans S2 : rien ne bouge","S2 puis S1 : un deuxi\xE8me lot de 5"];indices=["Il existe un bloc qui compte : %C. Regarde ses entr\xE9es dans Configuration \u2192 Compteurs.","Quel \xE9v\xE9nement compte une pi\xE8ce, une seule fois ? La sortie .D du compteur dit que le compte est bon.","Le bit \xAB lot fini \xBB bloque le d\xE9part et allume H3. S2 remet le compteur \xE0 z\xE9ro."];debut(){this.n=0,this.lot=0,this.repos=0,this.essai=null,this.phase=0}suivre(t,e,i,s,r,a){for(let o of r){if(o=="part"){if(this.phase==1)return this.rate("Le v\xE9rin est reparti alors que le lot est fini.");this.repos=0}o=="rentre"&&this.n++}if(this.n>5)return this.rate("Le lot d\xE9passe 5 pi\xE8ces.");this.repos=t.pos<=.02?this.repos+a:0,this.phase==0&&this.n==5&&this.repos>1.5&&(this.phase=1,this.lot?this.fait[3]=!0:this.fait[0]=!0,this.lot++,this.orange=0),this.phase==1&&(this.orange=s.VoyantOrange?(this.orange||0)+a:0,this.orange>.5&&(this.fait[1]=!0),this.monte.has("BpDepart")&&(this.essai=e),this.essai&&e-this.essai>.8&&(this.fait[2]=!0,this.essai=null),this.monte.has("BpRearmement")&&(this.phase=0,this.n=0,this.essai=null))}},Dl=class extends yi{nom="Le cycle en GRAFCET";but="Le m\xEAme cycle que l'exercice 2, mais \xE9crit en GRAFCET : attendre, sortir, rentrer.";regles=["Ajoute un programme de type GRAFCET, avec une \xE9tape initiale et au moins trois \xE9tapes.","S1, une pi\xE8ce pr\xE9sente et le v\xE9rin rentr\xE9 : on quitte l'\xE9tape initiale.","Chaque \xE9tape commande ce qu'elle doit, et la transition attend le bon capteur.","V\xE9rin sorti : attendre 0,5 s avant de rentrer. Une dur\xE9e s'\xE9crit 0,5s/X1 (0,5 s apr\xE8s l'activation de l'\xE9tape 1)."];criteres=["Le GRAFCET a au moins 3 \xE9tapes","3 cycles complets","0,5 s d'attente v\xE9rin sorti"];indices=["Dessine d'abord les \xE9tapes sur papier : une \xE9tape par chose que fait la machine.","L'attente peut \xEAtre une \xE9tape \xE0 part, qui garde le v\xE9rin sorti.","Une \xE9tape qui commande 1Y1 en N rel\xE2che 1Y1 d\xE8s qu'elle est quitt\xE9e."];debut(){this.n=0,this.att=0,this.bon=!0}suivre(t,e,i,s,r,a,o){let l=(o?.p.pou||[]).filter(h=>h.lang=="SFC"),c=o?o.refs.filter(h=>h.mode=="E"&&h.a=="%Q0.0"):[];this.fait[0]=l.some(h=>h.etapes.length>=3)&&c.length>0&&c.every(h=>o.p.pou[h.pou].lang=="SFC"),i.VerinSorti&&(this.att+=a);for(let h of r)if(h=="sorti")this.att=0;else{if(h=="demi-tour")return this.rate("Le v\xE9rin est rentr\xE9 avant d'atteindre 1S2.");h=="rentre"&&(this.n++,this.bon=this.att>.4&&this.att<1,this.bon?this.fait[2]=!0:(this.erreur=`Le v\xE9rin est rest\xE9 sorti ${this.att.toFixed(1).replace(".",",")} s. Il faut 0,5 s.`,this.fait[2]=!1),this.att=0)}this.fait[1]=this.n>=3}},Nl=class extends yi{nom="L'\xE9cran de l'op\xE9rateur";but="L'\xE9cran du pupitre affiche le nombre de pi\xE8ces pouss\xE9es, et un bouton \xE0 l'\xE9cran remet le compte \xE0 z\xE9ro.";regles=["Dans Visualisation, ajoute une \xAB Valeur \xBB reli\xE9e \xE0 un mot, par exemple %MW0.","Le programme compte les pi\xE8ces pouss\xE9es dans ce mot.","Ajoute un \xAB Bouton \xBB reli\xE9 \xE0 un bit, par exemple %M10. Quand on le touche, le compte revient \xE0 0."];criteres=["L'\xE9cran affiche le bon compte sur 3 pi\xE8ces","Le bouton de l'\xE9cran remet \xE0 0"];indices=["Pour ajouter 1 \xE0 un mot, il y a le bloc \xAB Op\xE9ration \xBB.","Attention : tant que le contact est ferm\xE9, l'op\xE9ration recommence \xE0 chaque cycle. Comment ne la faire qu'une fois ?"];debut(){this.n=null,this.haut=0}suivre(t,e,i,s,r,a,o){let l=(o?.p.ecran||[]).filter(u=>u.t=="valeur"),c=(o?.p.ecran||[]).filter(u=>u.t=="bouton");this.n??={k:0};for(let u of r)u=="rentre"&&this.n.k++;let h=l.map(u=>o.valeur(u.a));this.n.b??=h.slice(),this.n.b.length!=h.length&&(this.n={k:0,b:h.slice()}),t.pos<=.02&&this.n.k>=3&&h.some((u,d)=>u-this.n.b[d]==this.n.k)&&(this.fait[0]=!0,this.haut=1),this.haut&&c.length&&o.toucheEcran&&e-o.toucheEcran<1&&h.some(u=>u===0)&&(this.fait[1]=!0),this.n.k>=4&&!this.fait[0]&&(this.erreur=l.length?"Le nombre affich\xE9 n'est pas le nombre de pi\xE8ces pouss\xE9es.":"Il n'y a pas encore de \xAB Valeur \xBB sur l'\xE9cran.")}},la=[El,wl,Al,Cl,Rl,Pl,Il,Ll,Dl,Nl];var we=88,Ae=66,Xt=42,yn=12,hs={NO:"Contact \xE0 fermeture (NO)",NF:"Contact \xE0 ouverture (NF)",FM:"Contact front montant",FD:"Contact front descendant",CMP:"Comparaison","()":"Bobine","(/)":"Bobine inverse","(S)":"Mise \xE0 1 (S)","(R)":"Mise \xE0 0 (R)",TM:"Temporisation %TM",C:"Compteur %C",OP:"Op\xE9ration","-":"Trait : relier",BR:"Branche en parall\xE8le",GOM:"Effacer"},Ah=[["NO","NF","FM","FD","CMP"],["()","(/)","(S)","(R)","OP"],["TM","C"],["BR","-","GOM"]];function Ul(n,t=30){let e=nt("svg",{viewBox:"0 0 36 24",width:t,height:t*2/3,class:"do"}),i=(r,a={})=>e.append(nt("path",{d:r,fill:"none",stroke:"currentColor","stroke-width":1.9,"stroke-linecap":"round",...a})),s=(r,a=18,o=16,l=10)=>e.append(nt("text",{x:a,y:o,"text-anchor":"middle","font-size":l,"font-weight":700,fill:"currentColor"},r));return vn.includes(n)?(i("M2 12H13M23 12H34M13 4V20M23 4V20"),n=="NF"&&i("M11 20L25 4"),n=="FM"&&s("P"),n=="FD"&&s("N")):ci.includes(n)?(i("M2 12H9M27 12H34M12.500 4A11 11 0 0012.500 20M23.500 4A11 11 0 0123.500 20"),n!="()"&&s(n[1])):n=="TM"||n=="C"?(i("M9 3H27V21H9Z"),i("M2 8H9M27 8H34"),s(n,18,15.5,9)):n=="CMP"?(i("M8 4H28V20H8ZM2 12H8M28 12H34"),s("<>",18,15.5,10)):n=="OP"?(i("M8 4H28V20H8ZM2 12H8M28 12H34"),s(":=",18,15.5,11)):n=="-"?i("M4 12H32"):n=="BR"?i("M3 6H33M9 6V18H27V6M15 14V22M21 14V22"):n=="GOM"&&i("M8 16L18 5L28 13L22 20H12ZM13 10L23 18"),e}var Ol=()=>({nom:"",com:"",h:1,c:Object.fromEntries(Array.from({length:10},(n,t)=>["0,"+t,{t:"-"}])),v:{}}),ca=class{constructor(t,e){this.app=t,this.ip=e,this.hote=v("div.ld"),this.sel=null,this.vues=new Map,this.rendre()}get pou(){return this.app.projet.pou[this.ip]}barre(){return v("div.palette",{role:"toolbar","aria-label":"\xC9l\xE9ments"},Ah.map(t=>v("div.grp",{},t.map(e=>v("button.ot"+(this.app.outil==e?".on":""),{type:"button",title:hs[e],"aria-label":hs[e],"aria-pressed":this.app.outil==e?"true":"false",onclick:()=>{this.app.outil=this.app.outil==e?null:e,this.app.barreOutils()}},Ul(e))))))}rendre(){let t=this.hote.parentNode?.clientWidth;t&&(we=Math.max(68,Math.min(100,Math.floor((t-30-2*yn-4)/11)))),this._L=t;let e=this.pou;this.vues.clear(),this.hote.replaceChildren(...e.reseaux.map((i,s)=>this._reseau(i,s)),v("button.b.ajout",{type:"button",onclick:()=>this.ajouter(e.reseaux.length)},Xe("plus"),v("span",{},"Ajouter un r\xE9seau"))),this.animer()}ajouter(t){this.app.modifier(()=>this.pou.reseaux.splice(t,0,Ol())),this.hote.children[t]?.scrollIntoView({block:"nearest",behavior:"smooth"})}_reseau(t,e){let i=this.app,s=this.pou,r=t.vue||"LD",a=i.auto.messages.filter(u=>u.pou==this.ip&&u.res==e),o=this._haut(t),l=v("div.rt",{},v("span.rn",{},"R\xE9seau "+e),v("input.rnom",{val:t.nom,placeholder:"Nom du r\xE9seau","aria-label":"Nom du r\xE9seau",spellcheck:!1,onchange:u=>i.modifier(()=>t.nom=u.target.value,1)}),v("div.seg",{},["LD","IL","ST"].map(u=>v("button"+(u==r?".on":""),{type:"button",title:u=="LD"?"Sch\xE9ma \xE0 contacts":u=="IL"?"Liste d'instructions (lecture)":"\xC9quation (lecture)",onclick:()=>{t.vue=u,this.rendre()}},u))),v("button.b.ico",{type:"button","aria-label":"Actions sur ce r\xE9seau",onclick:u=>Wn(u,[["plus","Ins\xE9rer un r\xE9seau avant",()=>this.ajouter(e)],["copie","Dupliquer",()=>i.modifier(()=>s.reseaux.splice(e+1,0,structuredClone(t)))],["haut","Monter",()=>i.modifier(()=>s.reseaux.splice(e-1,0,...s.reseaux.splice(e,1))),!e],["bas","Descendre",()=>i.modifier(()=>s.reseaux.splice(e+1,0,...s.reseaux.splice(e,1))),e==s.reseaux.length-1],["corbeille","Supprimer",()=>i.modifier(()=>s.reseaux.splice(e,1))]])},Xe("points"))),c=v("input.rcom",{val:t.com,placeholder:"Commentaire","aria-label":"Commentaire du r\xE9seau",onchange:u=>i.modifier(()=>t.com=u.target.value,1)}),h;if(r=="LD"){let u=nt("svg",{class:"grille",width:11*we+2*yn,height:o*Ae+8,viewBox:`0 0 ${11*we+2*yn} ${o*Ae+8}`});this._grille(u,t,e,o,a),h=v("div.def",{},u)}else{let u=bh(t,d=>i.nom(d));h=v("pre.il",{},(r=="IL"?Eh(u.map(d=>({...d,e:{...d.e,a:i.nom(d.e.a)}}))):Th(u.map(d=>({...d,e:{...d.e,a:i.nom(d.e.a)}}))))||"R\xE9seau vide.")}return v("section.res"+(a.some(u=>u.grave)?".faux":""),{"data-i":e},l,c,h,a.length>0&&v("ul.errs",{},a.map(u=>v("li"+(u.grave?"":".avis"),{},u.t))))}_haut(t){let e=1;for(let[i,s]of Object.entries(t.c))e=Math.max(e,+i.split(",")[0]+Xn(s));return e}_grille(t,e,i,s,r){let a=nt("g",{transform:`translate(${yn},0)`}),o=[],l=this.app;t.append(a),a.append(nt("path",{d:`M0 4V${s*Ae}`,class:"rail on"}),nt("path",{d:`M${11*we} 4V${s*Ae}`,class:"rail"}));let c=new Set(r.filter(f=>f.l!=null&&f.grave).map(f=>f.l+","+f.c));for(let[f,_]of Object.entries(e.c)){let[p,g]=f.split(",").map(Number),y=this._element(_,p,g);y.g.setAttribute("transform",`translate(${g*we},${p*Ae})`),c.has(f)&&y.g.classList.add("faux"),this.sel?.i==i&&this.sel.l==p&&this.sel.c==g&&y.g.classList.add("sel"),a.append(y.g),o.push({...y,l:p,c:g,e:_})}let h=[];for(let f of Object.keys(e.v||{})){let[_,p]=f.split(",").map(Number),g=nt("path",{d:`M${p*we} ${_*Ae+Xt}V${(_+1)*Ae+Xt}`,class:"fil"});a.append(g,nt("circle",{cx:p*we,cy:_*Ae+Xt,r:2.6,class:"nd"})),h.push({p:g,l:_,c:p})}let u=nt("rect",{class:"fant",rx:6,width:we-4,height:Ae-4,visibility:"hidden"});a.append(u),this.vues.set(i,{els:o,liens:h,r:e});let d=null,m=f=>{let _=t.getBoundingClientRect(),p=(11*we+2*yn)/_.width,g=(f.clientX-_.left)*p-yn,y=(f.clientY-_.top)*p;return{l:Math.max(0,Math.min(s-1,Math.floor(y/Ae))),c:Math.max(0,Math.min(10,Math.floor(g/we))),bord:Math.abs(g/we-Math.round(g/we))<.17?Math.round(g/we):null,bas:y/Ae-Math.floor(y/Ae)}};t.addEventListener("pointermove",f=>{if(f.pointerType=="touch"&&!d)return;let _=m(f),p=l.outil;if(d){(_.c>d.c2||_.c<d.c2)&&(d.c2=Math.max(d.c,_.c)),u.setAttribute("x",d.c*we+2),u.setAttribute("y",(d.l+1)*Ae+4),u.setAttribute("width",(d.c2-d.c+1)*we-4);return}u.setAttribute("visibility","visible"),u.setAttribute("width",(p=="TM"||p=="C"||p=="CMP"||p=="OP"?2:1)*we-4);let g=ci.includes(p)?10:p=="OP"?9:_.c;u.setAttribute("x",g*we+2),u.setAttribute("y",_.l*Ae+4)}),t.addEventListener("pointerleave",()=>{d||u.setAttribute("visibility","hidden")}),t.addEventListener("pointerdown",f=>{if(l.outil=="BR"&&f.button==0){let _=m(f);d={..._,c2:_.c},f.pointerType!="touch"&&t.setPointerCapture(f.pointerId)}}),t.addEventListener("pointercancel",()=>d=null),t.addEventListener("click",f=>{let _=m(f);if(d){let p=d;d=null,this.branche(i,p.l,p.c,p.c2,f);return}this.clic(i,_,f)})}_element(t,e,i){let s=ni(t)*we,r=Xn(t)*Ae,a=this.app,o=nt("g",{class:"el"}),l=nt("path",{class:"fil"}),c=nt("path",{class:"fil"}),h=nt("g",{class:"co"}),u=s/2;o.append(nt("rect",{class:"zone",width:s,height:r}));let d=(f,_,p,g,y)=>{let w=nt("text",{x:_,y:p,class:g,"text-anchor":"middle"},f);return y&&f.length*7.9>y&&(w.setAttribute("textLength",Math.min(y,f.length*7.4)),w.setAttribute("lengthAdjust","spacingAndGlyphs")),w};if(t.t=="-")return l.setAttribute("d",`M0 ${Xt}H${s}`),o.append(l),{g:o,L:l};let m=()=>{let[f,_]=a.nom2(t.a);f&&o.append(d(f.length*5.6>s?f.slice(0,Math.floor(s/5.6)-1)+"\u2026":f,u,13,"sy",s-6)),o.append(d(_||"?",u,25,"ad"+(f?"":" seul")))};if(vn.includes(t.t))m(),l.setAttribute("d",`M0 ${Xt}H${u-8}`),c.setAttribute("d",`M${u+8} ${Xt}H${s}`),h.append(nt("rect",{x:u-7,y:Xt-12,width:14,height:24,class:"pl"}),nt("path",{d:`M${u-8} ${Xt-13}V${Xt+13}M${u+8} ${Xt-13}V${Xt+13}`,class:"tr"})),t.t=="NF"&&h.append(nt("path",{d:`M${u-12} ${Xt+13}L${u+12} ${Xt-13}`,class:"tr"})),t.t[0]=="F"&&h.append(nt("text",{x:u,y:Xt+5,class:"let","text-anchor":"middle"},t.t=="FM"?"P":"N"));else if(ci.includes(t.t))m(),l.setAttribute("d",`M0 ${Xt}H${u-13}`),c.setAttribute("d",`M${u+13} ${Xt}H${s}`),h.append(nt("circle",{cx:u,cy:Xt,r:11,class:"pl"}),nt("path",{d:`M${u-8} ${Xt-13}A17 17 0 00${u-8} ${Xt+13}M${u+8} ${Xt-13}A17 17 0 01${u+8} ${Xt+13}`,class:"tr"})),t.t!="()"&&h.append(nt("text",{x:u,y:Xt+5,class:"let","text-anchor":"middle"},t.t[1]));else if(t.t=="CMP"||t.t=="OP"){l.setAttribute("d",`M0 ${Xt}H6`),c.setAttribute("d",`M${s-6} ${Xt}H${s}`);let f=t.e||"\xE0 remplir";h.append(nt("rect",{x:6,y:Xt-17,width:s-12,height:34,rx:3,class:"bx"}),d(f.length>30?f.slice(0,29)+"\u2026":f,u,Xt+4,"ex",s-22)),o.append(d(t.t=="CMP"?"Comparaison":"Op\xE9ration",u,17,"ti"))}else if(t.t=="TM"){let f=a.projet.tm[t.n]||{};l.setAttribute("d",`M0 ${Xt}H16`),c.setAttribute("d",`M${s-16} ${Xt}H${s}`);let _=d("",u,Xt+50,"va");return h.append(nt("rect",{x:16,y:20,width:s-32,height:r-32,rx:3,class:"bx"}),d(`%TM${t.n}`,u,14,"ad seul"),d(f.type||"TON",u,Xt-4,"ti"),nt("text",{x:22,y:Xt+4,class:"br"},"IN"),nt("text",{x:s-22,y:Xt+4,class:"br","text-anchor":"end"},"Q"),d("Base : "+(f.base||"100 ms"),u,Xt+20,"br"),d("Pr\xE9s\xE9l. : "+(f.p??0),u,Xt+35,"br"),_),o.append(l,c,h),{g:o,L:l,D:c,corps:h,val:_}}else if(t.t=="C"){let f=a.projet.c[t.n]||{},_=["R","S","CU","CD"],p=["E","D","F"];h.append(nt("rect",{x:16,y:20,width:s-32,height:r-32,rx:3,class:"bx"}),d(`%C${t.n}`,u,14,"ad seul"));let g=[];_.forEach((E,C)=>{let T=nt("path",{d:`M0 ${Xt+C*Ae}H16`,class:"fil"});g.push(T),h.append(nt("text",{x:22,y:Xt+4+C*Ae,class:"br"},E))});let y=p.map((E,C)=>{let T=nt("path",{d:`M${s-16} ${Xt+C*Ae}H${s}`,class:"fil"});return h.append(nt("text",{x:s-22,y:Xt+4+C*Ae,class:"br","text-anchor":"end"},E)),T}),w=d("",u,r/2+24,"va");return h.append(d("Pr\xE9s\xE9l.",u,r/2-8,"br"),d(String(f.p??0),u,r/2+7,"ex"),w),o.append(h,...g,...y),{g:o,br:g,so:y,corps:h,val:w}}return o.append(l,c,h),{g:o,L:l,D:c,corps:h}}res(t){return this.pou.reseaux[t]}trouver(t,e,i){for(let[s,r]of Object.entries(t.c)){let[a,o]=s.split(",").map(Number);if(e>=a&&e<a+Xn(r)&&i>=o&&i<o+ni(r))return[s,r,a,o]}return null}libre(t,e,i,s,r){for(let a=e;a<e+r;a++)for(let o=i;o<i+s;o++){let l=this.trouver(t,a,o);if(l&&l[1].t!="-")return!1}return i+s<=11}clic(t,{l:e,c:i,bord:s,bas:r},a){let o=this.res(t),l=this.app.outil,c=this.trouver(o,e,i);if(this.sel={i:t,l:c?c[2]:e,c:c?c[3]:i},l=="GOM"){if(s!=null&&s>0&&s<11){let h=`${r>.6?e:e-1},${s}`;if(o.v?.[h]&&(r>.68||r<.5))return this.app.modifier(()=>{delete o.v[h]})}return c?this.effacer(t,c):null}if(l=="-"){if(s!=null&&s>0&&s<11){let h=`${r>.6||e==0?e:e-1},${s}`;return this.app.modifier(()=>{o.v??={},o.v[h]?delete o.v[h]:o.v[h]=1})}return c?void 0:this.app.modifier(()=>o.c[`${e},${i}`]={t:"-"})}if(l)return c&&c[1].t!="-"?this.editer(t,c[0],a):this.poser(t,e,i,l,a);if(c&&c[1].t!="-")return this.editer(t,c[0],a);this.rendre(),this._choisir(t,e,i,a)}_choisir(t,e,i,s){tn(s.clientX,s.clientY,v("div.choisir",{},Ah.slice(0,3).flat().concat("BR").map(r=>v("button.ot",{type:"button",title:hs[r],"aria-label":hs[r],onclick:()=>{le(),r=="BR"?this.branche(t,e,i,i,s):this.poser(t,e,i,r,s)}},Ul(r,34),v("small",{},{NO:"NO",NF:"NF",FM:"Front \u2191",FD:"Front \u2193",CMP:"Comparer","()":"Bobine","(/)":"Inverse","(S)":"Mettre \xE0 1","(R)":"Mettre \xE0 0",OP:"Op\xE9ration",TM:"Tempo",C:"Compteur",BR:"Parall\xE8le"}[r])))))}poser(t,e,i,s,r){let a=this.res(t),o={t:s},l=ni(o),c=Xn(o);if(ci.includes(s)?i=10:s=="OP"?i=9:i=Math.min(i,10-l),ci.includes(s)||s=="OP")for(;!this.libre(a,e,i,l,1);)e++;if(!this.libre(a,e,i,l,c))return ae("Il n'y a pas assez de place ici. Choisis une case plus \xE0 gauche, ou un autre r\xE9seau.","non");if(s=="TM"||s=="C"){let h=new Set(this.app.projet.pou.flatMap(u=>(u.reseaux||[]).flatMap(d=>Object.values(d.c).filter(m=>m.t==s).map(m=>m.n))));for(o.n=0;h.has(o.n);)o.n++}(vn.includes(s)||ci.includes(s))&&(o.a=""),(s=="CMP"||s=="OP")&&(o.e=""),this.app.modifier(()=>{for(let h=e;h<e+c;h++)for(let u=i;u<i+l;u++)delete a.c[`${h},${u}`];if(a.c[`${e},${i}`]=o,a.h=this._haut(a),s=="TM"&&(this.app.projet.tm[o.n]??={type:"TON",base:"100 ms",p:10}),s=="C"){this.app.projet.c[o.n]??={p:5};let h=i-1;for(;h>=0&&a.c[`${e},${h}`]?.t=="-";)delete a.c[`${e},${h--}`];for(h=i+2;h<11&&a.c[`${e},${h}`]?.t=="-";)delete a.c[`${e},${h++}`]}if(e>0&&i+l==11&&!a.c[`${e},${i-1}`]){a.v??={};let h=e-1;for(;h>=0&&(a.v[`${h},${i}`]=1,!a.c[`${h},${i-1}`]);h--);}e>0&&i+l<11&&!a.c[`${e},${i+l}`]&&!a.v?.[`${e-1},${i+l}`]&&a.c[`${e-1},${i}`]&&(a.v??={},a.v[`${e-1},${i+l}`]=1,i&&(a.v[`${e-1},${i}`]=1))}),this.editer(t,`${e},${i}`,r)}branche(t,e,i,s,r){let a=this.res(t);if(s=Math.min(s,9),i>=10)return this.poser(t,e+1,i,"()",r);let o=this.trouver(a,e,i);o&&(i=o[3]),o&&s==i&&(s=i+ni(o[1])-1);let l=e+1,c=h=>{for(let u=i;u<=s;u++)if(this.trouver(a,h,u))return!0;return!1};for(;c(l);)l++;this.app.modifier(()=>{a.v??={},a.c[`${l},${i}`]={t:"NO",a:""};for(let h=i+1;h<=s;h++)a.c[`${l},${h}`]={t:"-"};for(let h=e;h<l;h++)i&&(a.v[`${h},${i}`]=1),a.v[`${h},${s+1}`]=1;a.h=this._haut(a)}),this.editer(t,`${l},${i}`,r)}effacer(t,[e,i,s,r]){let a=this.res(t);this.app.modifier(()=>{if(delete a.c[e],i.t!="-"&&i.t!="C"&&!(s&&r+ni(i)==11)&&(r+ni(i)<11||i.t=="OP"))for(let o=r;o<Math.min(r+ni(i),10);o++)a.c[`${s},${o}`]={t:"-"};i.t=="-";for(let o=0;o<12;o++){let l=0;for(let c of Object.keys(a.v||{})){let[h,u]=c.split(",").map(Number),d=m=>this.trouver(a,m,u)||u&&this.trouver(a,m,u-1);!a.v[`${h+1},${u}`]&&!d(h+1)&&(delete a.v[c],l=1)}if(!l)break}a.h=this._haut(a)})}editer(t,e,i){let s=this.res(t),r=s.c[e],a=this.app;if(!r)return;let[o,l]=e.split(",").map(Number);this.sel={i:t,l:o,c:l};let c=this.hote.children[t]?.querySelector("svg.grille")?.getBoundingClientRect(),h=c?c.width/(11*we+2*yn):1,u=c?c.left+(yn+(l+ni(r)/2)*we)*h:i.clientX,d=c?c.top+(o+Xn(r))*Ae*h:i.clientY,m=jt("corbeille","Effacer",()=>{le(),this.effacer(t,[e,r,o,l])},{cl:"b danger"}),f=v("button.b.fort",{type:"button",onclick:()=>_()},"Valider"),_=()=>le(),p,g,y=(w,E)=>v("div.types",{},w.map(C=>v("button.ot"+(r.t==C?".on":""),{type:"button",title:hs[C],"aria-label":hs[C],onclick:T=>{a.modifier(()=>r.t=C),T.currentTarget.parentNode.querySelectorAll(".ot").forEach((x,b)=>x.classList.toggle("on",w[b]==C)),p?.focus()}},Ul(C,32))));if(vn.includes(r.t)||ci.includes(r.t)){let w=ci.includes(r.t);_=()=>{let E=a.canon(p.value);le(),E!=r.a&&a.modifier(()=>r.a=E)},p=li({val:a.nom(r.a),place:"Symbole ou adresse",liste:E=>a.propose(E,w?"bobine":"bit"),valide:()=>_()}),g=[y(w?ci:vn),v("label.lig",{},v("span",{},"Variable"),p)]}else if(r.t=="CMP"||r.t=="OP")_=()=>{let w=p.value.trim();le(),w!=r.e&&a.modifier(()=>r.e=w)},p=li({val:r.e,mot:!0,place:r.t=="CMP"?"%MW0 >= 10":"%MW0 := %MW0 + 1",liste:w=>a.propose(w,"tout"),valide:()=>_(),large:"100%"}),g=[v("b",{},r.t=="CMP"?"Comparaison":"Op\xE9ration"),p,v("small.aide",{},r.t=="CMP"?"Signes : =  <>  <  >  <=  >=":"\xC9cris \xAB := \xBB pour donner une valeur. Calculs : +  -  *  /  MOD")];else if(r.t=="TM"){let w=a.projet.tm[r.n]??={type:"TON",base:"100 ms",p:10},E=v("input.ch",{type:"number",min:0,max:9999,val:w.p,inputmode:"numeric"}),C=v("small.aide"),T=()=>{let x=E.value*(xn[w.base]||100);C.textContent="Dur\xE9e : "+(x>=6e4?(x/6e4).toLocaleString("fr",{maximumFractionDigits:2})+" min":(x/1e3).toLocaleString("fr")+" s")};T(),E.oninput=T,p=E,_=()=>{le(),a.modifier(()=>w.p=Math.max(0,Math.min(9999,+E.value|0)))},g=[v("label.lig",{},v("span",{},"Num\xE9ro"),qe(Array.from({length:32},(x,b)=>[b,"%TM"+b]),r.n,x=>{le(),a.modifier(()=>{r.n=+x,a.projet.tm[x]??={type:"TON",base:"100 ms",p:10}}),this.editer(t,e,i)})),v("label.lig",{},v("span",{},"Type"),qe([["TON","TON \u2013 retard au travail"],["TOF","TOF \u2013 retard au repos"],["TP","TP \u2013 impulsion"]],w.type,x=>a.modifier(()=>w.type=x))),v("label.lig",{},v("span",{},"Base de temps"),qe(Object.keys(xn),w.base,x=>{a.modifier(()=>w.base=x),T()})),v("label.lig",{},v("span",{},"Pr\xE9s\xE9lection"),E),C,a.chrono(w.type)],E.onkeydown=x=>{x.key=="Enter"&&_()}}else if(r.t=="C"){let w=a.projet.c[r.n]??={p:5};p=v("input.ch",{type:"number",min:0,max:9999,val:w.p,inputmode:"numeric"}),_=()=>{le(),a.modifier(()=>w.p=Math.max(0,Math.min(9999,+p.value|0)))},p.onkeydown=E=>{E.key=="Enter"&&_()},g=[v("label.lig",{},v("span",{},"Num\xE9ro"),qe(Array.from({length:32},(E,C)=>[C,"%C"+C]),r.n,E=>{le(),a.modifier(()=>{r.n=+E,a.projet.c[E]??={p:5}}),this.editer(t,e,i)})),v("label.lig",{},v("span",{},"Pr\xE9s\xE9lection"),p),v("small.aide",{},"R : remet \xE0 0.  S : met \xE0 la pr\xE9s\xE9lection.  CU : compte.  CD : d\xE9compte.  D = 1 quand le compte est atteint.")]}tn(u,d-2,v("div.edit",{},g,v("div.dr",{},m,f))),this.rendre(),p?.focus(),p?.select?.()}touche(t){let e=this.sel;if(!e||!this.res(e.i))return!1;let i=this.res(e.i),s={ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[-1,0],ArrowDown:[1,0]}[t.key];if(s){e.l+=s[0],e.c=Math.max(0,Math.min(10,e.c+s[1])),e.l<0&&(e.i?(e.i--,e.l=this._haut(this.res(e.i))-1):e.l=0),e.l>=this._haut(i)&&(e.i<this.pou.reseaux.length-1?(e.i++,e.l=0):e.l--);let a=this.trouver(this.res(e.i),e.l,e.c);return a&&s[1]<0?e.c=a[3]:a&&s[1]>0&&e.c>a[3]&&(e.c=Math.min(10,a[3]+ni(a[1]))),this.rendre(),!0}let r=this.trouver(i,e.l,e.c);return(t.key=="Delete"||t.key=="Backspace")&&r?(this.effacer(e.i,r),!0):t.key=="Enter"&&r&&r[1].t!="-"?(this.editer(e.i,r[0],t),!0):!1}animer(){let t=this.app,e=t.auto.prog?.find(s=>s.ip==this.ip),i=t.enMarche;this.hote.classList.toggle("vif",i);for(let[s,r]of this.vues){let a=e?.l?.[s];if(!a)continue;let o=(l,c)=>l?.classList.toggle("on",!!c&&i);for(let l of r.els){let c=a.N,h=a.g.find(u=>u.l==l.l&&u.c==l.c);if(l.br){let u=t.auto.m.C[l.e.n];l.br.forEach((d,m)=>o(d,u.ent[m])),l.so.forEach((d,m)=>o(d,u["EDF"[m]])),l.val.textContent=i?"Valeur : "+u.V:"";continue}if(o(l.L,c[l.l]?.[l.c]),o(l.D,h?.s),l.corps){let u=l.e.t,d=h?.a?t.auto.m.lire(h.a):h?.s;if(l.corps.classList.toggle("on",i&&!!(u=="NF"?!d:(u=="FM"||u=="FD",d))),l.val){let m=t.auto.m.TM[l.e.n];l.val.textContent=i?"Valeur : "+m.V:"",l.corps.classList.toggle("on",i&&!!m.Q)}}}for(let l of r.liens)o(l.p,a.N[l.l]?.[l.c])}}};var zi=54,si=46,er=300,Ch=132,of=70,lf=46,ha=class{constructor(t,e){this.app=t,this.ip=e,this.hote=v("div.sfc"),this.rendre()}get pou(){return this.app.projet.pou[this.ip]}barre(){return v("div.palette",{},v("span.aide",{},"Touche une \xE9tape ou une transition pour la modifier."))}plan(){this._b=this._boucles();let t=this.pou,e=new Map(t.etapes.map(h=>[h.n,h])),i=new Map,s=new Map,r=new Set,a=0,o=h=>t.trans.filter(u=>u.de.includes(h)),l=(h,u,d)=>{i.set(h,{c:u,l:d});let m=u,f=!0;for(let _ of o(h)){for(let p of _.vers)i.has(p)||!e.has(p)||(f||(m=Math.max(m,a)+1),f=!1,a=Math.max(a,m),l(p,m,d+1));r.has(_.id)||(r.add(_.id),_.vers.some(p=>i.get(p)?.par==_.id))}},c=t.etapes.filter(h=>h.init).concat(t.etapes.filter(h=>!h.init&&!t.trans.some(u=>u.vers.includes(h.n)&&!u.de.includes(h.n))));for(let h of c)i.has(h.n)||l(h.n,i.size?++a:0,0);for(let h of t.etapes)i.has(h.n)||l(h.n,++a,0);for(let h=0,u=!0;u&&h<40;h++){u=!1;for(let d of t.trans){let m=Math.max(...d.de.map(f=>i.get(f)?.l??0));for(let f of d.vers){let _=i.get(f);_&&!this._remonte(d,f,i)&&_.l<m+1&&(_.l=m+1,u=!0)}}}return{pos:i,col:a}}_boucles(){let t=this.pou,e=new Set,i=new Map,s=r=>{i.set(r,1);for(let a of t.trans)if(a.de.includes(r))for(let o of a.vers){let l=i.get(o);l==1?e.add(a.id+">"+o):!l&&t.etapes.some(c=>c.n==o)&&s(o)}i.set(r,2)};for(let r of[...t.etapes].sort((a,o)=>!!o.init-!!a.init))i.get(r.n)||s(r.n);return e}_remonte(t,e){return this._b.has(t.id+">"+e)}rendre(){let t=this.pou,e=this.app,{pos:i,col:s}=this.plan(),r=e.auto.messages.filter(_=>_.pou==this.ip),a=_=>of+_*er,o=_=>lf+_*Ch,l=Math.max(0,...[...i.values()].map(_=>_.l));if(this.vE=new Map,this.vT=new Map,!t.etapes.length){this.hote.replaceChildren(v("div.vide",{},v("p",{},"Ce GRAFCET est vide."),v("button.b.fort",{type:"button",onclick:()=>e.modifier(()=>t.etapes.push({n:this.neuf(),init:!0,act:[]}))},"Ajouter l'\xE9tape initiale")));return}let c=nt("g"),h=nt("g"),u=a(s)+er,d=o(l)+Ch+10,m=(_,p="fil")=>{let g=nt("path",{d:_,class:p});return h.append(g),g},f=new Map;for(let _ of t.trans){let p=_.de[0];(f.get(p)||f.set(p,[]).get(p)).push(_)}for(let _ of t.trans){let p=_.de.map(N=>i.get(N)).filter(Boolean),g=_.vers.filter(N=>i.has(N));if(!p.length)continue;let y=g.filter(N=>!this._remonte(_,N)),w=f.get(_.de[0]),E=w.indexOf(_),C=o(Math.max(...p.map(N=>N.l)))+si/2,T=y.length?a(i.get(y[0]).c):a(p[0].c)+(E&&!y.length,0);if(w.length>1&&!y.length){let N=w.slice(0,E).map(I=>I._x);for(T=a(p[0].c);N.includes(T);)T+=er*.5}w.length>1&&w.slice(0,E).some(N=>N._x==T)&&(T+=er*.5),p.length>1&&(T=a(p[0].c)),Object.defineProperty(_,"_x",{value:T,writable:!0,configurable:!0,enumerable:!1});let x=C+18,b=C+40,L=C+62;for(let N of _.de){let I=i.get(N);I&&m(`M${a(I.c)} ${o(I.l)+si/2}V${x}`+(p.length<2&&a(I.c)!=T?`H${T}`:""))}if(p.length>1){let N=p.map(V=>a(V.c)),I=Math.min(...N)-16,O=Math.max(...N)+16;m(`M${I} ${x}H${O}M${I} ${x+5}H${O}`,"dbl"),m(`M${T} ${x+5}V${b}`)}else m(`M${T} ${x}V${b}`);let R=nt("g",{class:"trans"+(r.some(N=>N.trans==_.id&&N.grave)?" faux":""),tabindex:0,role:"button","aria-label":"Transition "+_.id,onclick:N=>this.editerT(_,N),onkeydown:N=>{N.key=="Enter"&&this.editerT(_,N)}},nt("rect",{x:T-24,y:b-15,width:er-60,height:30,class:"zone"}),nt("path",{d:`M${T-15} ${b}H${T+15}`,class:"barre"}),nt("text",{x:T-21,y:b+4,class:"num","text-anchor":"end"},_.id),nt("text",{x:T+24,y:b+4.5,class:"rec"+(_.cond?"":" vide")},Rh(_.cond||"condition \xE0 \xE9crire",30)));c.append(R),this.vT.set(_.id,R);let F=g.filter(N=>this._remonte(_,N));if(y.length>1){let N=y.map(V=>a(i.get(V).c)),I=Math.min(...N,T)-16,O=Math.max(...N,T)+16;m(`M${T} ${b}V${L}`),m(`M${I} ${L}H${O}M${I} ${L+5}H${O}`,"dbl");for(let V of y){let X=i.get(V);m(`M${a(X.c)} ${L+5}V${o(X.l)-si/2}`)}}else if(y.length){let N=i.get(y[0]),I=o(N.l)-si/2;m(a(N.c)==T?`M${T} ${b}V${I}`:`M${T} ${b}V${I-14}H${a(N.c)}V${I}`)}for(let[N,I]of F.entries())m(`M${T} ${b}V${L+2}`),c.append(nt("g",{class:"renvoi"},nt("path",{d:`M${T-6} ${L-4}L${T} ${L+5}L${T+6} ${L-4}`,class:"fil"}),nt("text",{x:T+11+N*26,y:L+7},"X"+I)))}for(let _ of t.etapes){let p=i.get(_.n),g=a(p.c),y=o(p.l),w=nt("g",{class:"etape"+(r.some(b=>b.etape==_.n&&b.grave)?" faux":""),tabindex:0,role:"button","aria-label":"\xC9tape "+_.n,onclick:b=>this.editerE(_,b),onkeydown:b=>{b.key=="Enter"&&this.editerE(_,b)}},nt("rect",{x:g-zi/2,y:y-si/2,width:zi,height:si,class:"ca"}),_.init&&nt("rect",{x:g-zi/2+4,y:y-si/2+4,width:zi-8,height:si-8,class:"ca in"}),nt("text",{x:g,y:y+6,class:"ne","text-anchor":"middle"},_.n),nt("circle",{cx:g,cy:y+15,r:3.4,class:"jeton"})),E=_.act||[];t.trans.filter(b=>b.vers.includes(_.n)&&this._remonte(b,_.n)).length&&(h.append(nt("path",{d:`M${g-30} ${y-si/2-12}H${g}M${g-9} ${y-si/2-16.5}L${g-1} ${y-si/2-12}L${g-9} ${y-si/2-7.5}`,class:"fil"})),m(`M${g} ${y-si/2-12}V${y-si/2}`));let T=23,x=y-E.length*T/2;E.length&&h.append(nt("path",{d:`M${g+zi/2} ${y}H${g+zi/2+18}`,class:"fil"})),E.forEach((b,L)=>w.append(nt("rect",{x:g+zi/2+18,y:x+L*T,width:24,height:T,class:"qa"}),nt("text",{x:g+zi/2+30,y:x+L*T+16,class:"qt","text-anchor":"middle"},b.q=="OP"?":=":b.q||"N"),nt("rect",{x:g+zi/2+42,y:x+L*T,width:142,height:T,class:"qa"}),nt("text",{x:g+zi/2+49,y:x+L*T+16,class:"ac"},Rh(b.q=="OP"?b.a:e.nom(b.a)||"\xE0 remplir",20)+(b.si?" si\u2026":"")))),c.append(w),this.vE.set(_.n,w)}this.hote.replaceChildren(v("div.def",{},nt("svg",{class:"gr",width:u,height:d,viewBox:`0 0 ${u} ${d}`},h,c)),r.length?v("ul.errs",{},r.map(_=>v("li"+(_.grave?"":".avis"),{},(_.trans!=null?`Transition ${_.trans} : `:_.etape!=null?`\xC9tape ${_.etape} : `:"")+_.t))):""),this.animer()}neuf(){let t=new Set(this.app.projet.pou.flatMap(i=>(i.etapes||[]).map(s=>s.n))),e=0;for(;t.has(e);)e++;return e}neufT(){let t=0;for(;this.pou.trans.some(e=>e.id==t);)t++;return t}editerE(t,e){let i=this.app,s=this.pou,r=()=>{this.editerE(t,e)},a=(t.act||=[]).map((u,d)=>v("div.act",{},qe([["N","N"],["S","S"],["R","R"],["OP",":="]],u.q||"N",m=>{i.modifier(()=>u.q=m),r()},{title:"N : tant que l'\xE9tape est active. S : mettre \xE0 1. R : mettre \xE0 0. := : un calcul, une fois."}),li({val:u.q=="OP"?u.a:i.nom(u.a),mot:u.q=="OP",place:u.q=="OP"?"%MW0 := %MW0 + 1":"Sortie, bit ou %TM",liste:m=>i.propose(m,u.q=="OP"?"tout":"action"),change:()=>{},valide:m=>{i.modifier(()=>u.a=u.q=="OP"?m.trim():i.canon(m)),le()}}),jt("croix","Supprimer l'action",()=>{i.modifier(()=>t.act.splice(d,1)),r()},{cl:"b ico",seul:1,t:15}))),o=()=>{let u=[...c.querySelectorAll(".act input")];u.some((m,f)=>{let _=t.act[f];return _&&(_.q=="OP"?m.value.trim():i.canon(m.value))!=_.a})&&i.modifier(()=>u.forEach((m,f)=>{let _=t.act[f];_&&(_.a=_.q=="OP"?m.value.trim():i.canon(m.value))}))},l=e.currentTarget?.getBoundingClientRect?.()||this.vE.get(t.n).getBoundingClientRect();this._r=l;let c=tn(this._r.left+27,this._r.bottom,v("div.edit.large",{},v("b",{},"\xC9tape "+t.n+(t.init?" (initiale)":"")),a,jt("plus","Ajouter une action",()=>{o(),i.modifier(()=>t.act.push({q:"N",a:""})),r()}),v("hr"),v("div.cols",{},jt("bas",s.trans.some(u=>u.de.includes(t.n))?"Autre suite (OU)":"\xC9tape suivante",()=>{o(),le(),i.modifier(()=>{let u=this.neuf();s.etapes.push({n:u,act:[]}),s.trans.push({id:this.neufT(),de:[t.n],vers:[u],cond:""})})}),qe([["","Aller \xE0 l'\xE9tape\u2026"],...s.etapes.filter(u=>u!=t).map(u=>[u.n,"Aller \xE0 l'\xE9tape "+u.n])],"",u=>{o(),le(),i.modifier(()=>s.trans.push({id:this.neufT(),de:[t.n],vers:[+u],cond:""}))})),v("div.dr",{},v("button.b",{type:"button",onclick:()=>{o(),le(),i.modifier(()=>t.init=!t.init)}},t.init?"Pas initiale":"Initiale"),jt("corbeille","Supprimer",()=>{le(),i.modifier(()=>{s.etapes.splice(s.etapes.indexOf(t),1);for(let u of s.trans)u.de=u.de.filter(d=>d!=t.n),u.vers=u.vers.filter(d=>d!=t.n);s.trans=s.trans.filter(u=>u.de.length)})},{cl:"b danger"}),v("button.b.fort",{type:"button",onclick:()=>{o(),le()}},"Valider")))),h=c.querySelectorAll(".act input");h[h.length-1]?.focus()}editerT(t,e){let i=this.app,s=this.pou,r=e.currentTarget.getBoundingClientRect(),a=li({val:t.cond,mot:!0,place:"BpDepart . VerinRentre",liste:l=>i.propose(l,"tout"),valide:()=>o(),large:"100%"}),o=()=>{let l=a.value.trim();le(),l!=t.cond&&i.modifier(()=>t.cond=l)};tn(r.left+80,r.bottom,v("div.edit.large",{},v("b",{},"Transition "+t.id),a,v("small.aide",{},"ET : \xAB . \xBB ou ET.  OU : OU.  Inverse : NON.  Dur\xE9e : 2s/X1 (2 s apr\xE8s l'\xE9tape 1)."),v("hr"),v("div.cols",{},jt("plus","\xC9tape en m\xEAme temps (ET)",()=>{o(),i.modifier(()=>{let l=this.neuf();s.etapes.push({n:l,act:[]}),t.vers.push(l)})}),qe([["","Attendre aussi l'\xE9tape\u2026"],...s.etapes.filter(l=>!t.de.includes(l.n)).map(l=>[l.n,"Attendre aussi l'\xE9tape "+l.n])],"",l=>{o(),i.modifier(()=>t.de.push(+l))})),v("label.lig",{},v("span",{},"Va vers"),qe([...t.vers.length?[]:[["","\xE0 choisir"]],...s.etapes.map(l=>[l.n,"\xC9tape "+l.n])],t.vers[0]??"",l=>{o(),i.modifier(()=>t.vers[0]=+l)})),v("div.dr",{},jt("corbeille","Supprimer",()=>{le(),i.modifier(()=>s.trans.splice(s.trans.indexOf(t),1))},{cl:"b danger"}),v("button.b.fort",{type:"button",onclick:o},"Valider")))),a.focus()}touche(){return!1}animer(){let t=this.app,e=t.enMarche,i=t.auto.prog?.find(s=>s.ip==this.ip);this.hote.classList.toggle("vif",e);for(let[s,r]of this.vE||[])r.classList.toggle("on",e&&!!t.auto.m.X[s]);for(let s of i?.tr||[])this.vT?.get(s.id)?.classList.toggle("on",e&&!!s.s)}},Rh=(n,t)=>n.length>t?n.slice(0,t-1)+"\u2026":n;var Ph=/\b(IF|THEN|ELSE|ELSIF|END_IF|CASE|OF|END_CASE|FOR|TO|BY|DO|END_FOR|WHILE|END_WHILE|AND|OR|NOT|XOR|MOD|TRUE|FALSE|RISING|FALLING|SET|RESET|ABS|MIN|MAX|SI|ALORS|SINON|FIN_SI|ET|OU|NON|VRAI|FAUX)\b/i,Fl=n=>n.replace(/[&<>]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[t]),cf=n=>{let t="",e=0,i=/(\/\/[^\n]*|\(\*[\s\S]*?\*\))|(%[A-Za-z]+\d+(?:\.\w+)?)|(\d+(?:[.,]\d+)?(?:ms|s|min)?)|([A-Za-zÀ-ÿ_][\wÀ-ÿ]*)/g;for(let s of n.matchAll(i)){t+=Fl(n.slice(e,s.index));let r=s[1]?"c":s[2]?"a":s[3]?"n":Ph.test(s[4])&&s[4].match(Ph)[0].length==s[4].length?"k":"v";t+=`<i class="${r}">${Fl(s[0])}</i>`,e=s.index+s[0].length}return t+Fl(n.slice(e))+`
`},ua=class{constructor(t,e){this.app=t,this.ip=e,this.hote=v("div.st"),this.rendre()}get pou(){return this.app.projet.pou[this.ip]}barre(){return v("div.palette",{},["IF \u2026 THEN \u2026 END_IF;","CASE \u2026 OF \u2026 END_CASE;","RISING( )","%TM0(IN := );","%C0(CU := , R := );"].map(t=>v("button.b.code",{type:"button",onclick:()=>this.inserer(t)},t)))}inserer(t){let e=this.t,i=e.selectionStart,s=t.replace("IF \u2026 THEN \u2026 END_IF;",`IF  THEN

END_IF;`).replace("CASE \u2026 OF \u2026 END_CASE;",`CASE  OF
	1: ;
END_CASE;`);e.setRangeText(s,i,e.selectionEnd,"end");let r=/^(IF |CASE |RISING\( ?|%TM0\(IN := |%C0\(CU := )/.exec(s);r&&(e.selectionStart=e.selectionEnd=i+r[0].trimEnd().length+(/[=FE]$/.test(r[0].trim())?1:0)),e.focus(),this._maj(!0)}rendre(){if(this.t&&document.activeElement==this.t){this._erreurs();return}let t=this.app;this.t=li({val:this.pou.texte||"",mot:!0,zone:12,liste:e=>t.propose(e,"tout"),cl:"src",change:()=>{this._recule(),this._maj(!0)}}),this.t.setAttribute("aria-label","Programme en texte structur\xE9"),this.p=v("pre.co",{"aria-hidden":"true"}),this.n=v("pre.num",{"aria-hidden":"true"}),this.e=v("ul.errs"),this.v=v("div.vals"),this.t.addEventListener("keydown",e=>{if(e.key=="Tab"&&!e.defaultPrevented&&!document.querySelector(".sugg")&&(e.preventDefault(),this.t.setRangeText("	",this.t.selectionStart,this.t.selectionEnd,"end"),this._maj(!0)),e.key=="Enter"&&!e.defaultPrevented){let i=this.t.value.slice(0,this.t.selectionStart).split(`
`).pop(),s=/^\s*/.exec(i)[0]+(/\b(THEN|DO|OF|ELSE|ALORS|SINON)\s*$/i.test(i)?"	":"");s&&(e.preventDefault(),this.t.setRangeText(`
`+s,this.t.selectionStart,this.t.selectionEnd,"end"),this._maj(!0))}}),this.hote.replaceChildren(v("div.zst",{},this.n,v("div.pil",{},this.p,this.t)),this.e,this.v),this._maj(),requestAnimationFrame(()=>this._maj())}_recule(){let t=this.t,e=t.selectionStart,i=t.value.slice(0,e).split(`
`),s=i.at(-1),r=i.at(-2);if(r!=null&&/^\t+(END_(IF|CASE|FOR|WHILE)|ELSE|ELSIF|FIN_SI|SINON)$/i.test(s)&&/^\t*/.exec(r)[0].length>=/^\t*/.exec(s)[0].length&&!/\b(THEN|DO|OF|ELSE)\s*$/i.test(r)){let a=e-s.length;t.setRangeText("",a,a+1,"preserve")}}_maj(t){let e=this.t.value;this.p.innerHTML=cf(e);let i=Math.max(12,e.split(`
`).length+1);this.t.rows=i,this.n.textContent=Array.from({length:i},(s,r)=>r+1).join(`
`),t&&this.app.modifier(()=>this.pou.texte=e,2),this._erreurs()}_erreurs(){let t=this.app,e=t.auto.messages.filter(a=>a.pou==this.ip),i=this.t.value;this.e.replaceChildren(...e.map(a=>{let o=a.pos!=null?i.slice(0,a.pos).split(`
`).length:0;return v("li"+(a.grave?"":".avis"),{onclick:()=>{a.pos!=null&&(this.t.focus(),this.t.selectionStart=this.t.selectionEnd=a.pos)}},(o?`Ligne ${o} : `:"")+a.t)}));let s=e.find(a=>a.grave&&a.pos!=null),r=s?i.slice(0,s.pos).split(`
`).length:0;this.hote.style.setProperty("--err",r),this.hote.classList.toggle("faux",!!s)}touche(){return!1}animer(){let t=this.app;if(!t.enMarche)return this.v.replaceChildren();let e=[...new Set(t.auto.refs.filter(i=>i.pou==this.ip).map(i=>i.a))];this.v.childElementCount!=e.length&&this.v.replaceChildren(...e.map(i=>v("span.val",{"data-a":i},v("b",{},t.nom(i)),v("i"))));for(let i of this.v.children){let s=t.valeur(i.dataset.a),r=s==null?"\u2013":String(s);i.lastChild.textContent!=r&&(i.lastChild.textContent=r),i.classList.toggle("on",s===1)}}};var kl={titre:"Texte",valeur:"Valeur",voyant:"Voyant",bouton:"Bouton",barre:"Barre"},hf='"Liberation Sans","Noto Sans",Arial,sans-serif',Bl={vert:"#35d07f",rouge:"#ff5a52",orange:"#ffab2e",bleu:"#4db1ff"},da=class{constructor(t){this.app=t,this.c=document.createElement("canvas"),this.c.width=704,this.c.height=422,this.zones=[],this.appui=null,this._s=""}etat(){let t=this.app;return JSON.stringify([t.projet.nom,t.auto.run,t.projet.ecran,(t.projet.ecran||[]).map(e=>e.a?t.valeur(e.a):0),this.appui,t.horloge()])}dessiner(t){let e=this.etat();if(e==this._s&&!t)return!1;this._s=e;let i=this.app,s=this.c.getContext("2d"),r=704,a=422,o=i.projet.ecran||[],l=(f,_,p,g,y)=>{s.beginPath(),s.roundRect(f,_,p,g,y)},c=(f,_,p,g,y,w="left",E=600)=>{s.font=`${E} ${g}px ${hf}`,s.fillStyle=y,s.textAlign=w,s.textBaseline="middle",s.fillText(f,_,p)};if(s.fillStyle="#0c1a28",s.fillRect(0,0,r,a),s.fillStyle="#14293c",s.fillRect(0,0,r,52),c(i.projet.nom||"Poste 01",20,27,25,"#eef5fa"),c(i.horloge(),r-20,27,22,"#9fb9cb","right",500),s.fillStyle=i.auto.run?Bl.vert:"#8796a3",s.beginPath(),s.arc(r-104,27,7,0,7),s.fill(),c(i.auto.run?"RUN":"STOP",r-120,27,18,"#9fb9cb","right"),this.zones=[],!o.length)return c("Aucun objet sur l'\xE9cran",r/2,220,27,"#7f99ac","center",500),c("\xC0 ajouter dans Visualisation",r/2,256,20,"#5d7689","center",500),!0;let h=o.length>1?2:1,u=Math.ceil(o.length/h),d=(r-20*(h+1))/h,m=(a-52-16*(u+1))/u;return o.forEach((f,_)=>{let p=20+_%h*(d+20),g=68+Math.floor(_/h)*(m+16),y=f.a?i.valeur(f.a):null,w=Bl[f.c]||Bl.bleu;s.fillStyle="#14293c",f.t!="titre"&&(l(p,g,d,m,10),s.fill());let E=Math.min(24,m*.24);if(f.t=="titre")s.save(),s.beginPath(),s.rect(p,g,d,m),s.clip(),c(f.n||"Texte",p+6,g+m/2,Math.min(38,m*.4,d/(f.n||"Texte").length*1.8),"#eef5fa"),s.restore();else if(f.t=="valeur")c(f.n||f.a||"Valeur",p+16,g+m*.22+2,E,"#9fb9cb"),c(y==null?"---":String(y)+(f.u?" "+f.u:""),p+d-16,g+m*.64,Math.min(74,m*.52),"#fff","right",700);else if(f.t=="voyant"){let C=Math.min(m*.26,34);s.beginPath(),s.arc(p+24+C,g+m/2,C,0,7),s.fillStyle=y?w:"#22384b",y&&(s.shadowColor=w,s.shadowBlur=26),s.fill(),s.shadowBlur=0,s.lineWidth=3,s.strokeStyle="#3a566d",s.stroke(),c(f.n||f.a||"Voyant",p+46+2*C,g+m/2,Math.min(46,m*.32,(d-70-2*C)/(f.n||f.a||"Voyant").length*1.75),y?"#fff":"#9fb9cb")}else if(f.t=="bouton"){let C=this.appui==_;l(p+8,g+8+(C?3:0),d-16,m-16,10),s.fillStyle=C||y?w:"#27455e",s.fill(),c(f.n||"Bouton",p+d/2,g+m/2+(C?3:0),Math.min(64,m*.36,(d-40)/(f.n||"Bouton").length*1.7),C||y?"#08131c":"#fff","center",700),this.zones.push([p,g,d,m,_])}else{let C=+f.m||100,T=Math.max(0,Math.min(1,(y||0)/C));c(f.n||f.a||"Barre",p+16,g+m*.25,E,"#9fb9cb"),c(y??"---",p+d-16,g+m*.25,E,"#fff","right",700),l(p+16,g+m*.52,d-32,m*.28,6),s.fillStyle="#0c1a28",s.fill(),T>0&&(l(p+16,g+m*.52,Math.max(12,(d-32)*T),m*.28,6),s.fillStyle=w,s.fill())}}),!0}toucher(t,e,i){let s=this.app,r=i?this.zones.find(([a,o,l,c])=>t*704>=a&&t*704<=a+l&&e*422>=o&&e*422<=o+c):null;if(!i){if(this.appui!=null){let a=s.projet.ecran?.[this.appui];a&&s.ecrire(a.a,0),this.appui=null}return}if(r)return this.appui=r[4],s.auto.toucheEcran=s.poste.t,s.ecrire(s.projet.ecran[r[4]].a,1),!0}};var Ri=(n,t,e,i="",s="middle")=>nt("text",{x:n,y:t,class:i,"text-anchor":s},e),Ve=(n,t="")=>nt("path",{d:n,class:t}),uf=["ils","ils","bpno","bpno","au","pnp","pnp","com","pnp","press"],df=["1S1","1S2","S1","S2","AU","B1","B2","S3","B3","B4"],Ih=[["1Y1","ev"],["2Y1","ev"],["H1","voy"],["H2","voy"],["H3","voy"],["KM1","km"]];function Lh(n){let s=nt("svg",{class:"cab",viewBox:"0 0 1100 330",width:1100,height:330});s.append(Ve("M20 30H1080","p24"),Ri(16,22,"24 V","pot","start"),Ve("M20 300H1080","p0"),Ri(16,318,"0 V","pot","start"));for(let r=0;r<10;r++){let a=60+r*104,o=uf[r];s.append(Ve(`M${a} 30V90M${a} 130V205`),nt("circle",{cx:a,cy:30,r:3,class:"nd"})),o=="pnp"?s.append(nt("rect",{x:a-24,y:86,width:48,height:48,class:"bo"}),Ve(`M${a-10} 110L${a} 100L${a+10} 110L${a} 120Z`),Ve(`M${a-24} 122H${a-36}V300`,"p0"),nt("circle",{cx:a-36,cy:300,r:3,class:"nd"})):o=="au"?s.append(Ve(`M${a} 90V96H${a+11}M${a} 130V122L${a+9} 92`),Ve(`M${a+5} 108H${a+22}M${a+22} 101V115A7 7 0 0022 0`.replace("A7 7 0 0022 0","")),Ve(`M${a+22} 100Q${a+31} 108 ${a+22} 116`)):(s.append(Ve(`M${a} 90V96M${a} 130V124L${a-11} 98`)),o=="bpno"&&s.append(Ve(`M${a-6} 110H${a-24}M${a-24} 104V116M${a-24} 104H${a-20}M${a-24} 116H${a-20}`)),o=="com"&&s.append(Ve(`M${a-6} 110H${a-24}M${a-24} 103V117M${a-28} 103H${a-24}M${a-24} 117H${a-20}`)),o=="ils"&&s.append(nt("rect",{x:a-26,y:102,width:9,height:15,class:"bo"}),Ve(`M${a-6} 110H${a-17}`)),o=="press"&&s.append(nt("circle",{cx:a-24,cy:110,r:7,class:"bo"}),Ve(`M${a-6} 110H${a-17}`))),s.append(Ri(a+(o=="pnp"?29:o=="au"?34:9),114,df[r],"rep","start"),nt("circle",{cx:a,cy:165,r:4,class:"bo"}),Ri(a+9,169,"X1:"+(r+1),"bor","start"),nt("rect",{x:a-104/2+3,y:205,width:98,height:62,class:"api"}),nt("circle",{cx:a,cy:205,r:4,class:"bo"}),Ri(a,228,"%I0."+r,"ad"),Ri(a,246,n("%I0."+r),"nm"))}return s}function Dh(n){let e=Ih.length,i=132*e+60,s=nt("svg",{class:"cab",viewBox:`0 0 ${i} 300`,width:i,height:300});return s.append(Ve(`M20 270H${i-20}`,"p0"),Ri(16,288,"0 V","pot","start")),Ih.forEach(([r,a],o)=>{let l=74+o*132;s.append(nt("rect",{x:l-132/2+4,y:20,width:124,height:62,class:"api"}),Ri(l,42,"%Q0."+o,"ad"),Ri(l,62,n("%Q0."+o),"nm"),nt("circle",{cx:l,cy:82,r:4,class:"bo"}),Ve(`M${l} 86V165M${l} 205V270`),nt("circle",{cx:l,cy:270,r:3,class:"nd"}),nt("circle",{cx:l,cy:122,r:4,class:"bo"}),Ri(l+9,126,"X2:"+(o+1),"bor","start")),a=="voy"?s.append(nt("circle",{cx:l,cy:185,r:16,class:"bo"}),Ve(`M${l-11} 174L${l+11} 196M${l+11} 174L${l-11} 196`)):(s.append(nt("rect",{x:l-20,y:168,width:40,height:34,class:"bo"})),a=="ev"&&s.append(Ve(`M${l-20} 202L${l+20} 168`))),s.append(Ri(l+27,190,r,"rep","start"))}),s}var fa=class{constructor(){this.on=!1}basculer(t=!this.on){if(this.on=t,t&&!this.x){let e=this.x=new AudioContext,i=e.sampleRate*2,s=this.b=e.createBuffer(1,i,e.sampleRate),r=s.getChannelData(0);for(let c=0;c<i;c++)r[c]=Math.random()*2-1;this.g=e.createGain(),this.g.connect(e.destination);let a=e.createOscillator(),o=e.createOscillator(),l=e.createBiquadFilter();this.mot=e.createGain(),this.mot.gain.value=0,a.type="sawtooth",a.frequency.value=98,o.type="sine",o.frequency.value=196.7,l.type="lowpass",l.frequency.value=420,a.connect(l),o.connect(l),l.connect(this.mot),this.mot.connect(this.g),a.start(),o.start()}return this.x&&(this.x.resume(),this.g.gain.setTargetAtTime(t?.5:0,this.x.currentTime,.03)),t}souffle(t,e,i,s=.8){if(!this.on)return;let r=this.x,a=r.createBufferSource(),o=r.createBiquadFilter(),l=r.createGain(),c=r.currentTime;a.buffer=this.b,o.type="bandpass",o.frequency.value=e,o.Q.value=s,l.gain.setValueAtTime(0,c),l.gain.linearRampToValueAtTime(i,c+.008),l.gain.exponentialRampToValueAtTime(8e-4,c+t),a.connect(o),o.connect(l),l.connect(this.g),a.start(c,Math.random()),a.stop(c+t+.05)}choc(t,e,i=.07){if(!this.on)return;let s=this.x,r=s.createOscillator(),a=s.createGain(),o=s.currentTime;r.frequency.setValueAtTime(t,o),r.frequency.exponentialRampToValueAtTime(t*.5,o+i),a.gain.setValueAtTime(e,o),a.gain.exponentialRampToValueAtTime(.001,o+i),r.connect(a),a.connect(this.g),r.start(),r.stop(o+i+.02),this.souffle(i*.6,t*9,e*.5)}suivre(t,e){if(!this.on)return;this.mot.gain.setTargetAtTime(Math.abs(t.vt||0)>.02?.045:0,this.x.currentTime,.08);let i=t.sorties;!!i.SortirVerin!=!!e.v&&(this.choc(1400,.1,.02),this.souffle(.22,3800,.22)),i.Soufflette&&!e.f&&this.souffle(.35,5200,.5,.5),!!i.MoteurTapis!=!!e.m&&this.choc(260,.35,.05);for(let s of t.evts)s[0]>e.n&&(s[2]=="sorti"&&this.choc(210,.4),s[2]=="rentre"&&this.choc(170,.4),/^(bac|souf)/.test(s[2])&&setTimeout(()=>this.choc(420,.25,.05),420));e.v=i.SortirVerin,e.f=i.Soufflette,e.m=i.MoteurTapis,e.n=t.no}};var Dn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Nn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},du=0,xc=1,fu=2;var is=1,pu=2,Gs=3,Un=0,Ge=1,Yi=2,dn=0,Hs=1,Nr=2,vc=3,yc=4,mu=5;var ns=100,gu=101,_u=102,xu=103,vu=104,yu=200,Mu=201,Su=202,bu=203,Mc=204,Sc=205,Tu=206,Eu=207,wu=208,Au=209,Cu=210,Ru=211,Pu=212,Iu=213,Lu=214,Ga=0,Ha=1,Wa=2,Cs=3,Xa=4,qa=5,$a=6,Ya=7,bc=0,Du=1,Nu=2,ji=0,Ur=1,Or=2,Fr=3,Br=4,kr=5,ss=6,zr=7;var Tc=300,fn=301,On=302,rs=303,Vr=304,Jn=1e3,Si=1001,ja=1002,xe=1003,go=1004;var Ec=1005;var _e=1006,Uu=1007;var Fn=1008;var ri=1009,wc=1010,Ac=1011,Ws=1012,_o=1013,Oi=1014,Ke=1015,ve=1016,xo=1017,vo=1018,as=1020,Cc=35902,Rc=35899,Pc=1021,Ic=1022,Fi=1023,Xi=1026,Zi=1027,yo=1028,Mo=1029,Bn=1030,So=1031;var bo=1033,Gr=33776,Hr=33777,Wr=33778,Xr=33779,To=35840,Eo=35841,wo=35842,Ao=35843,Co=36196,Ro=37492,Po=37496,Io=37488,Lo=37489,qr=37490,Do=37491,No=37808,Uo=37809,Oo=37810,Fo=37811,Bo=37812,ko=37813,zo=37814,Vo=37815,Go=37816,Ho=37817,Wo=37818,Xo=37819,qo=37820,$o=37821,Yo=36492,jo=36494,Zo=36495,Jo=36283,Ko=36284,$r=36285,Qo=36286;var hr=2300,Za=2301,za=2302,lc=2303,cc=2400,hc=2401,uc=2402;var Ou=3200;var tl=0,Fu=1,Bi="",je="srgb",Kn="srgb-linear",ur="linear",Jt="srgb";var Va=7680;var Bu=519,ku=512,zu=513,Vu=514,Lc=515,Gu=516,Hu=517,Dc=518,Nc=519,Wu=35044;var Uc="300 es",bi=2e3,Rs=2001;function ff(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var pf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(pf.Float16Array=Float16Array);function mf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ps(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xu(){let n=Ps("canvas");return n.style.display="block",n}var Nh={},Is=null;function Oc(...n){let t="THREE."+n.shift();Is?Is("log",t,...n):console.log(t,...n)}function qu(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Pt(...n){n=qu(n);let t="THREE."+n.shift();if(Is)Is("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Rt(...n){n=qu(n);let t="THREE."+n.shift();if(Is)Is("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Hi(...n){let t=n.join(" ");t in Nh||(Nh[t]=!0,Pt(...n))}function $u(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Yu={[Ga]:Ga,[Wa]:$a,[Xa]:Xa,[Cs]:qa,[Ha]:Ha,[$a]:Wa,[Ya]:Ya,[qa]:Cs},Ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uh=1234567,lr=Math.PI/180,Ls=180/Math.PI;function Xs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]).toLowerCase()}function Ht(n,t,e){return Math.max(t,Math.min(e,n))}function Fc(n,t){return(n%t+t)%t}function gf(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function _f(n,t,e){return n!==t?(e-n)/(t-n):0}function cr(n,t,e){return(1-e)*n+e*t}function xf(n,t,e,i){return cr(n,t,1-Math.exp(-e*i))}function vf(n,t=1){return t-Math.abs(Fc(n,t*2)-t)}function yf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Mf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Sf(n,t){return n+Math.floor(Math.random()*(t-n+1))}function bf(n,t){return n+Math.random()*(t-n)}function Tf(n){return n*(.5-Math.random())}function Ef(n){n!==void 0&&(Uh=n);let t=Uh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wf(n){return n*lr}function Af(n){return n*Ls}function Cf(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Rf(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Yr(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Pf(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),m=r((i-t)/2),f=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*f,l*m,o*c);break;case"YXY":n.set(l*m,o*h,l*f,o*c);break;case"ZYZ":n.set(l*f,l*m,o*h,o*c);break;default:Pt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ju(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Zu(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var kc={DEG2RAD:lr,RAD2DEG:Ls,generateUUID:Xs,clamp:Ht,euclideanModulo:Fc,mapLinear:gf,inverseLerp:_f,lerp:cr,damp:xf,pingpong:vf,smoothstep:yf,smootherstep:Mf,randInt:Sf,randFloat:bf,randFloatSpread:Tf,seededRandom:Ef,degToRad:wf,radToDeg:Af,isPowerOfTwo:Cf,ceilPowerOfTwo:Rf,floorPowerOfTwo:Yr,setQuaternionFromProperEuler:Pf,normalize:Zu,denormalize:ju},yt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ht(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ht(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],m=r[a+1],f=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==m||h!==f){let p=l*d+c*m+h*f+u*_;p<0&&(d=-d,m=-m,f=-f,_=-_,p=-p);let g=1-o;if(p<.9995){let y=Math.acos(p),w=Math.sin(y);g=Math.sin(g*y)/w,o=Math.sin(o*y)/w,l=l*g+d*o,c=c*g+m*o,h=h*g+f*o,u=u*g+_*o}else{l=l*g+d*o,c=c*g+m*o,h=h*g+f*o,u=u*g+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],m=r[a+2],f=r[a+3];return t[e]=o*f+h*u+l*m-c*d,t[e+1]=l*f+h*d+c*u-o*m,t[e+2]=c*f+h*m+o*d-l*u,t[e+3]=h*f-o*u-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),m=l(s/2),f=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*m*f,this._y=c*m*u-d*h*f,this._z=c*h*f+d*m*u,this._w=c*h*u-d*m*f;break;case"YXZ":this._x=d*h*u+c*m*f,this._y=c*m*u-d*h*f,this._z=c*h*f-d*m*u,this._w=c*h*u+d*m*f;break;case"ZXY":this._x=d*h*u-c*m*f,this._y=c*m*u+d*h*f,this._z=c*h*f+d*m*u,this._w=c*h*u-d*m*f;break;case"ZYX":this._x=d*h*u-c*m*f,this._y=c*m*u+d*h*f,this._z=c*h*f-d*m*u,this._w=c*h*u+d*m*f;break;case"YZX":this._x=d*h*u+c*m*f,this._y=c*m*u+d*h*f,this._z=c*h*f-d*m*u,this._w=c*h*u-d*m*f;break;case"XZY":this._x=d*h*u-c*m*f,this._y=c*m*u-d*h*f,this._z=c*h*f+d*m*u,this._w=c*h*u+d*m*f;break;default:Pt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>u){let m=2*Math.sqrt(1+i-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>u){let m=2*Math.sqrt(1+o-i-u);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ht(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Oh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ht(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return zl.copy(this).projectOnVector(t),this.sub(zl)}reflect(t){return this.sub(zl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ht(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zl=new B,Oh=new Je,Ft=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],m=i[5],f=i[8],_=s[0],p=s[3],g=s[6],y=s[1],w=s[4],E=s[7],C=s[2],T=s[5],x=s[8];return r[0]=a*_+o*y+l*C,r[3]=a*p+o*w+l*T,r[6]=a*g+o*E+l*x,r[1]=c*_+h*y+u*C,r[4]=c*p+h*w+u*T,r[7]=c*g+h*E+u*x,r[2]=d*_+m*y+f*C,r[5]=d*p+m*w+f*T,r[8]=d*g+m*E+f*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,m=c*r-a*l,f=e*u+i*d+s*m;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/f;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=m*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vl.makeScale(t,e)),this}rotate(t){return Hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vl.makeRotation(-t)),this}translate(t,e){return Hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Vl=new Ft,Fh=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bh=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function If(){let n={enabled:!0,workingColorSpace:Kn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Jt&&(s.r=hn(s.r),s.g=hn(s.g),s.b=hn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Jt&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Kn]:{primaries:t,whitePoint:i,transfer:ur,toXYZ:Fh,fromXYZ:Bh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:i,transfer:Jt,toXYZ:Fh,fromXYZ:Bh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),n}var qt=If();function hn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ws(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var us,Ja=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{us===void 0&&(us=Ps("canvas")),us.width=t.width,us.height=t.height;let s=us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=us}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ps("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(hn(e[i]/255)*255):e[i]=hn(e[i]);return{data:e,width:t.width,height:t.height}}else return Pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lf=0,Ds=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Xs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Gl(s[a].image)):r.push(Gl(s[a]))}else r=Gl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Gl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ja.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Pt("Texture: Unable to serialize Texture."),{})}var Df=0,Hl=new B,Oe=class n extends Ni{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Si,s=Si,r=_e,a=Fn,o=Fi,l=ri,c=n.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Xs(),this.name="",this.source=new Ds(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hl).x}get height(){return this.source.getSize(Hl).y}get depth(){return this.source.getSize(Hl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Pt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Pt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Jn:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Jn:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=Tc;Oe.DEFAULT_ANISOTROPY=1;var ce=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ht(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],m=l[5],f=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(f-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(f+p)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,E=(m+1)/2,C=(g+1)/2,T=(h+d)/4,x=(u+_)/4,b=(f+p)/4;return w>E&&w>C?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=T/i,r=x/i):E>C?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=T/s,r=b/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=x/r,s=b/r),this.set(i,s,r,e),this}let y=Math.sqrt((p-f)*(p-f)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-f)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this.w=Ht(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this.w=Ht(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ht(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ka=class extends Ni{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_e,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Oe({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:_e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ds(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Se=class extends Ka{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},dr=class extends Oe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=xe,this.minFilter=xe,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qa=class extends Oe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=xe,this.minFilter=xe,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Qt=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,u,d,m,f,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,m,f,_,p)}set(t,e,i,s,r,a,o,l,c,h,u,d,m,f,_,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=m,g[7]=f,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ds.setFromMatrixColumn(t,0).length(),r=1/ds.setFromMatrixColumn(t,1).length(),a=1/ds.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,m=a*u,f=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+f*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=f+m*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,m=l*u,f=c*h,_=c*u;e[0]=d+_*o,e[4]=f*o-m,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=m*o-f,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,m=l*u,f=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=f+m*o,e[1]=m+f*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,m=a*u,f=o*h,_=o*u;e[0]=l*h,e[4]=f*c-m,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=m*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,m=a*c,f=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=f*u+m,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*u+f,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*l,m=a*c,f=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=m*u-f,e[2]=f*u-m,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nf,t,Uf)}lookAt(t,e,i){let s=this.elements;return hi.subVectors(t,e),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Mn.crossVectors(i,hi),Mn.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Mn.crossVectors(i,hi)),Mn.normalize(),pa.crossVectors(hi,Mn),s[0]=Mn.x,s[4]=pa.x,s[8]=hi.x,s[1]=Mn.y,s[5]=pa.y,s[9]=hi.y,s[2]=Mn.z,s[6]=pa.z,s[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],m=i[13],f=i[2],_=i[6],p=i[10],g=i[14],y=i[3],w=i[7],E=i[11],C=i[15],T=s[0],x=s[4],b=s[8],L=s[12],R=s[1],F=s[5],N=s[9],I=s[13],O=s[2],V=s[6],X=s[10],H=s[14],Q=s[3],q=s[7],K=s[11],mt=s[15];return r[0]=a*T+o*R+l*O+c*Q,r[4]=a*x+o*F+l*V+c*q,r[8]=a*b+o*N+l*X+c*K,r[12]=a*L+o*I+l*H+c*mt,r[1]=h*T+u*R+d*O+m*Q,r[5]=h*x+u*F+d*V+m*q,r[9]=h*b+u*N+d*X+m*K,r[13]=h*L+u*I+d*H+m*mt,r[2]=f*T+_*R+p*O+g*Q,r[6]=f*x+_*F+p*V+g*q,r[10]=f*b+_*N+p*X+g*K,r[14]=f*L+_*I+p*H+g*mt,r[3]=y*T+w*R+E*O+C*Q,r[7]=y*x+w*F+E*V+C*q,r[11]=y*b+w*N+E*X+C*K,r[15]=y*L+w*I+E*H+C*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],m=t[14],f=t[3],_=t[7],p=t[11],g=t[15],y=l*m-c*d,w=o*m-c*u,E=o*d-l*u,C=a*m-c*h,T=a*d-l*h,x=a*u-o*h;return e*(_*y-p*w+g*E)-i*(f*y-p*C+g*T)+s*(f*w-_*C+g*x)-r*(f*E-_*T+p*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],m=t[11],f=t[12],_=t[13],p=t[14],g=t[15],y=e*o-i*a,w=e*l-s*a,E=e*c-r*a,C=i*l-s*o,T=i*c-r*o,x=s*c-r*l,b=h*_-u*f,L=h*p-d*f,R=h*g-m*f,F=u*p-d*_,N=u*g-m*_,I=d*g-m*p,O=y*I-w*N+E*F+C*R-T*L+x*b;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/O;return t[0]=(o*I-l*N+c*F)*V,t[1]=(s*N-i*I-r*F)*V,t[2]=(_*x-p*T+g*C)*V,t[3]=(d*T-u*x-m*C)*V,t[4]=(l*R-a*I-c*L)*V,t[5]=(e*I-s*R+r*L)*V,t[6]=(p*E-f*x-g*w)*V,t[7]=(h*x-d*E+m*w)*V,t[8]=(a*N-o*R+c*b)*V,t[9]=(i*R-e*N-r*b)*V,t[10]=(f*T-_*E+g*y)*V,t[11]=(u*E-h*T-m*y)*V,t[12]=(o*L-a*F-l*b)*V,t[13]=(e*F-i*L+s*b)*V,t[14]=(_*w-f*C-p*y)*V,t[15]=(h*C-u*w+d*y)*V,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,m=r*h,f=r*u,_=a*h,p=a*u,g=o*u,y=l*c,w=l*h,E=l*u,C=i.x,T=i.y,x=i.z;return s[0]=(1-(_+g))*C,s[1]=(m+E)*C,s[2]=(f-w)*C,s[3]=0,s[4]=(m-E)*T,s[5]=(1-(d+g))*T,s[6]=(p+y)*T,s[7]=0,s[8]=(f+w)*x,s[9]=(p-y)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ds.set(s[0],s[1],s[2]).length(),o=ds.set(s[4],s[5],s[6]).length(),l=ds.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Pi.copy(this);let c=1/a,h=1/o,u=1/l;return Pi.elements[0]*=c,Pi.elements[1]*=c,Pi.elements[2]*=c,Pi.elements[4]*=h,Pi.elements[5]*=h,Pi.elements[6]*=h,Pi.elements[8]*=u,Pi.elements[9]*=u,Pi.elements[10]*=u,e.setFromRotationMatrix(Pi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=bi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),m=(i+s)/(i-s),f,_;if(l)f=r/(a-r),_=a*r/(a-r);else if(o===bi)f=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Rs)f=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=bi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),m=-(i+s)/(i-s),f,_;if(l)f=1/(a-r),_=a/(a-r);else if(o===bi)f=-2/(a-r),_=-(a+r)/(a-r);else if(o===Rs)f=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ds=new B,Pi=new Qt,Nf=new B(0,0,0),Uf=new B(1,1,1),Mn=new B,pa=new B,hi=new B,kh=new Qt,zh=new Je,Ui=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return kh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zh.setFromEuler(this),this.setFromQuaternion(zh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ui.DEFAULT_ORDER="XYZ";var Ns=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Of=0,Vh=new B,fs=new Je,nn=new Qt,ma=new B,ir=new B,Ff=new B,Bf=new Je,Gh=new B(1,0,0),Hh=new B(0,1,0),Wh=new B(0,0,1),Xh={type:"added"},kf={type:"removed"},ps={type:"childadded",child:null},Wl={type:"childremoved",child:null},Xl=!0,ql=!0,fi=class n extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new Ui,i=new Je,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Ft}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=Xl,this.matrixWorldAutoUpdate=ql,this.matrixWorldNeedsUpdate=!1,this.layers=new Ns,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(Gh,t)}rotateY(t){return this.rotateOnAxis(Hh,t)}rotateZ(t){return this.rotateOnAxis(Wh,t)}translateOnAxis(t,e){return Vh.copy(t).applyQuaternion(this.quaternion),this.position.add(Vh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gh,t)}translateY(t){return this.translateOnAxis(Hh,t)}translateZ(t){return this.translateOnAxis(Wh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(nn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ma.copy(t):ma.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nn.lookAt(ir,ma,this.up):nn.lookAt(ma,ir,this.up),this.quaternion.setFromRotationMatrix(nn),s&&(nn.extractRotation(s.matrixWorld),fs.setFromRotationMatrix(nn),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Rt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xh),ps.child=t,this.dispatchEvent(ps),ps.child=null):Rt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kf),Wl.child=t,this.dispatchEvent(Wl),Wl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xh),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,t,Ff),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,Bf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),m=a(t.animations),f=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),f.length>0&&(i.nodes=f)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ql}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ql=t}};fi.DEFAULT_UP=new B(0,1,0);var Wi=class extends fi{constructor(){super(),this.isGroup=!0,this.type="Group"}},zf={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,f=.005;c.inputState.pinching&&d>m+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Wi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},qn={h:0,s:0,l:0};function $l(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ot=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=qt.workingColorSpace){return this.r=t,this.g=e,this.b=i,qt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=qt.workingColorSpace){if(t=Fc(t,1),e=Ht(e,0,1),i=Ht(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=$l(a,r,t+1/3),this.g=$l(a,r,t),this.b=$l(a,r,t-1/3)}return qt.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function i(r){r!==void 0&&parseFloat(r)<1&&Pt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Pt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Pt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let i=Ju[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Pt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hn(t.r),this.g=hn(t.g),this.b=hn(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return qt.workingToColorSpace(Ye.copy(this),t),Math.round(Ht(Ye.r*255,0,255))*65536+Math.round(Ht(Ye.g*255,0,255))*256+Math.round(Ht(Ye.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.workingToColorSpace(Ye.copy(this),e);let i=Ye.r,s=Ye.g,r=Ye.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=qt.workingColorSpace){return qt.workingToColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=je){qt.workingToColorSpace(Ye.copy(this),t);let e=Ye.r,i=Ye.g,s=Ye.b;return t!==je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ii),this.setHSL(Ii.h+t,Ii.s+e,Ii.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ii),t.getHSL(qn),Ii.s===0&&(Ii.h=qn.h),qn.s===0&&(qn.h=Ii.h);let i=cr(Ii.h,qn.h,e),s=cr(Ii.s,qn.s,e),r=cr(Ii.l,qn.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ye=new Ot;Ot.NAMES=Ju;var fr=class extends fi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Li=new B,sn=new B,Yl=new B,rn=new B,ms=new B,gs=new B,qh=new B,jl=new B,Zl=new B,Jl=new B,Kl=new ce,Ql=new ce,tc=new ce,pr=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Li.subVectors(t,e),s.cross(Li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Li.subVectors(s,e),sn.subVectors(i,e),Yl.subVectors(t,e);let a=Li.dot(Li),o=Li.dot(sn),l=Li.dot(Yl),c=sn.dot(sn),h=sn.dot(Yl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(c*l-o*h)*d,f=(a*h-o*l)*d;return r.set(1-m-f,f,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,rn)===null?!1:rn.x>=0&&rn.y>=0&&rn.x+rn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,rn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,rn.x),l.addScaledVector(a,rn.y),l.addScaledVector(o,rn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Kl.setScalar(0),Ql.setScalar(0),tc.setScalar(0),Kl.fromBufferAttribute(t,e),Ql.fromBufferAttribute(t,i),tc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Kl,r.x),a.addScaledVector(Ql,r.y),a.addScaledVector(tc,r.z),a}static isFrontFacing(t,e,i,s){return Li.subVectors(i,e),sn.subVectors(t,e),Li.cross(sn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Li.subVectors(this.c,this.b),sn.subVectors(this.a,this.b),Li.cross(sn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;ms.subVectors(s,i),gs.subVectors(r,i),jl.subVectors(t,i);let l=ms.dot(jl),c=gs.dot(jl);if(l<=0&&c<=0)return e.copy(i);Zl.subVectors(t,s);let h=ms.dot(Zl),u=gs.dot(Zl);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(ms,a);Jl.subVectors(t,r);let m=ms.dot(Jl),f=gs.dot(Jl);if(f>=0&&m<=f)return e.copy(r);let _=m*c-l*f;if(_<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(i).addScaledVector(gs,o);let p=h*f-m*u;if(p<=0&&u-h>=0&&m-f>=0)return qh.subVectors(r,s),o=(u-h)/(u-h+(m-f)),e.copy(s).addScaledVector(qh,o);let g=1/(p+_+d);return a=_*g,o=d*g,e.copy(i).addScaledVector(ms,a).addScaledVector(gs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qi=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Di):Di.fromBufferAttribute(r,a),Di.applyMatrix4(t.matrixWorld),this.expandByPoint(Di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ga.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ga.copy(i.boundingBox)),ga.applyMatrix4(t.matrixWorld),this.union(ga)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Di),Di.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(nr),_a.subVectors(this.max,nr),_s.subVectors(t.a,nr),xs.subVectors(t.b,nr),vs.subVectors(t.c,nr),!ec(Vf,_s,xs,vs,_a)))return!1;Sn.subVectors(xs,_s),bn.subVectors(vs,xs),$n.subVectors(_s,vs);let e=[0,-Sn.z,Sn.y,0,-bn.z,bn.y,0,-$n.z,$n.y,Sn.z,0,-Sn.x,bn.z,0,-bn.x,$n.z,0,-$n.x,-Sn.y,Sn.x,0,-bn.y,bn.x,0,-$n.y,$n.x,0];return ec(e,_s,xs,vs,_a)?(xa.crossVectors(Sn,bn),e=[xa.x,xa.y,xa.z],ec(e,_s,xs,vs,_a)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(an[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),an[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),an[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),an[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),an[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),an[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),an[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),an[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(an),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},an=[new B,new B,new B,new B,new B,new B,new B,new B],Di=new B,ga=new qi,_s=new B,xs=new B,vs=new B,Sn=new B,bn=new B,$n=new B,nr=new B,_a=new B,xa=new B,Yn=new B,Vf=[1,0,0,0,1,0,0,0,1];function ec(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Yn.fromArray(n,r);let o=s.x*Math.abs(Yn.x)+s.y*Math.abs(Yn.y)+s.z*Math.abs(Yn.z),l=t.dot(Yn),c=e.dot(Yn),h=i.dot(Yn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ce=new B,va=new yt,Gf=0,Ue=class extends Ni{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Wu,this.updateRanges=[],this.gpuType=Ke,this.version=0,this._normalizationScale=t!==void 0?Bc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)va.fromBufferAttribute(this,e),va.applyMatrix3(t),this.setXY(e,va.x,va.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ju(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zu(t,this.array)}};var mr=class extends Ue{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var gr=class extends Ue{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ii=class extends Ue{constructor(t,e,i){super(new Float32Array(t),e,i)}},Hf=new qi,sr=new B,ic=new B,En=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Hf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sr.subVectors(t,this.center);let e=sr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(sr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ic.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sr.copy(t.center).add(ic)),this.expandByPoint(sr.copy(t.center).sub(ic))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wf=0,Mi=new Qt,nc=new fi,ys=new B,ui=new qi,rr=new qi,Vi=new B,ya=new B,Ma=new B,Ti=class n extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=Xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ff(t)?gr:mr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ft().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Mi.makeRotationFromQuaternion(t),this.applyMatrix4(Mi),this}rotateX(t){return Mi.makeRotationX(t),this.applyMatrix4(Mi),this}rotateY(t){return Mi.makeRotationY(t),this.applyMatrix4(Mi),this}rotateZ(t){return Mi.makeRotationZ(t),this.applyMatrix4(Mi),this}translate(t,e,i){return Mi.makeTranslation(t,e,i),this.applyMatrix4(Mi),this}scale(t,e,i){return Mi.makeScale(t,e,i),this.applyMatrix4(Mi),this}lookAt(t){return nc.lookAt(t),nc.updateMatrix(),this.applyMatrix4(nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ii(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(ya.addVectors(this.boundingBox.min,ui.min),Ma.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(ya),this.boundingBox.expandByPoint(Ma)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(ui.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];rr.setFromBufferAttribute(o),this.morphTargetsRelative?(ya.addVectors(ui.min,rr.min),Ma.addVectors(ui.max,rr.max),ui.expandByPoint(ya),ui.expandByPoint(Ma)):(ui.expandByPoint(rr.min),ui.expandByPoint(rr.max))}ui.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Vi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Vi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Vi.fromBufferAttribute(o,c),l&&(ys.fromBufferAttribute(t,c),Vi.add(ys)),s=Math.max(s,i.distanceToSquared(Vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ue(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new B,l[L]=new B;let h=new B,u=new B,d=new B,m=new yt,f=new yt,_=new yt,p=new B,g=new B;function y(L,R,F){c[L]=c[R]=c[F]=1,h.fromBufferAttribute(i,L),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,F),m.fromBufferAttribute(r,L),f.fromBufferAttribute(r,R),_.fromBufferAttribute(r,F),u.sub(h),d.sub(h),f.sub(m),_.sub(m);let N=1/(f.x*_.y-_.x*f.y);isFinite(N)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(d,-f.y).multiplyScalar(N),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-_.x).multiplyScalar(N),o[L].add(p),o[R].add(p),o[F].add(p),l[L].add(g),l[R].add(g),l[F].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,R=w.length;L<R;++L){let F=w[L],N=F.start,I=F.count;for(let O=N,V=Math.min(t.count,N+I);O<V;O+=3)y(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let E=new B,C=new B,T=new B,x=new B;function b(L){T.fromBufferAttribute(s,L),x.copy(T);let R=o[L];E.copy(R),E.sub(T.multiplyScalar(T.dot(R))).normalize(),E.lengthSq()===0&&(Math.abs(x.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(x,E).normalize()),C.crossVectors(x,R);let N=C.dot(l[L])<0?-1:1;a.setXYZW(L,E.x,E.y,E.z,N)}for(let L=0,R=i.count;L<R;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let d=0,m=t.count;d<m;d+=3){let f=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Vi.fromBufferAttribute(t,e),Vi.normalize(),t.setXYZ(e,Vi.x,Vi.y,Vi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),m=0,f=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*h;for(let g=0;g<h;g++)d[f++]=c[m++]}return new Ue(d,h,u)}if(this.index===null)return Pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],m=t(d,i);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var sc=new B,Xf=new B,qf=new Ft,di=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=sc.subVectors(i,e).cross(Xf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(sc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||qf.getNormalMatrix(t),s=this.coplanarPoint(sc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},$f=0,wn=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Xs(),this.name="",this.type="Material",this.blending=Hs,this.side=Un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mc,this.blendDst=Sc,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Va,this.stencilZFail=Va,this.stencilZPass=Va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Pt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Pt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new di().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new yt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var on=new B,rc=new B,Sa=new B,ba=new B,Qn=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,on)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=on.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(on.copy(this.origin).addScaledVector(this.direction,e),on.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){rc.copy(t).add(e).multiplyScalar(.5),Sa.copy(e).sub(t).normalize(),ba.copy(this.origin).sub(rc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Sa),o=ba.dot(this.direction),l=-ba.dot(Sa),c=ba.lengthSq(),h=Math.abs(1-a*a),u,d,m,f;if(h>0)if(u=a*l-o,d=a*o-l,f=r*h,u>=0)if(d>=-f)if(d<=f){let _=1/h;u*=_,d*=_,m=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(rc).addScaledVector(Sa,d),m}intersectSphere(t,e){if(t.radius<0)return null;on.subVectors(t.center,this.origin);let i=on.dot(this.direction),s=on.dot(on)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,on)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,m=t.z-a.z,f=e.x-a.x,_=e.y-a.y,p=e.z-a.z,g=i.x-a.x,y=i.y-a.y,w=i.z-a.z,E=Math.abs(l),C=Math.abs(c),T=Math.abs(h),x,b,L,R,F,N,I,O,V,X,H,Q;if(E>=C&&E>=T?(L=l,N=u,V=f,Q=g,l>=0?(x=c,b=h,R=d,F=m,I=_,O=p,X=y,H=w):(x=h,b=c,R=m,F=d,I=p,O=_,X=w,H=y)):C>=T?(L=c,N=d,V=_,Q=y,c>=0?(x=h,b=l,R=m,F=u,I=p,O=f,X=w,H=g):(x=l,b=h,R=u,F=m,I=f,O=p,X=g,H=w)):(L=h,N=m,V=p,Q=w,h>=0?(x=l,b=c,R=u,F=d,I=f,O=_,X=g,H=y):(x=c,b=l,R=d,F=u,I=_,O=f,X=y,H=g)),L===0)return null;let q=x/L,K=b/L,mt=1/L,gt=R-q*N,Ut=F-K*N,Z=I-q*V,_t=O-K*V,St=X-q*Q,Ct=H-K*Q,xt=St*_t-Ct*Z,kt=gt*Ct-Ut*St,Te=Z*Ut-_t*gt;if(s){if(xt<0||kt<0||Te<0)return null}else if((xt<0||kt<0||Te<0)&&(xt>0||kt>0||Te>0))return null;let It=xt+kt+Te;if(It===0)return null;let ie=mt*(xt*N+kt*V+Te*Q);return(It>0?ie<0:ie>0)?null:this.at(ie/It,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Os=class extends wn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$h=new Qt,jn=new Qn,Ta=new En,Yh=new B,Ea=new B,wa=new B,Aa=new B,jh=new B,Zh=new B,Jh=new B,Ca=new yt,Ra=new yt,Pa=new yt,ac=new ce,Ia=new ce,Kh=new B,La=new B,Fe=class extends fi{constructor(t=new Ti,e=new Os){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ia.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(ac.fromBufferAttribute(a[c],e),o?Ia.addScaledVector(ac,u):Ia.addScaledVector(ac.sub(i),u))}i.add(Ia)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(r),jn.copy(t.ray).recast(t.near),!(Ta.containsPoint(jn.origin)===!1&&(jn.intersectSphere(Ta,Yh)===null||jn.origin.distanceToSquared(Yh)>(t.far-t.near)**2))&&($h.copy(r).invert(),jn.copy(t.ray).applyMatrix4($h),!(i.boundingBox!==null&&jn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,jn)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,_=d.length;f<_;f++){let p=d[f],g=a[p.materialIndex],y=Math.max(p.start,m.start),w=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let E=y,C=w;E<C;E+=3){let T=o.getX(E),x=o.getX(E+1),b=o.getX(E+2);s=Da(this,g,t,i,c,h,u,T,x,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let f=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let p=f,g=_;p<g;p+=3){let y=o.getX(p),w=o.getX(p+1),E=o.getX(p+2);s=Da(this,a,t,i,c,h,u,y,w,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,_=d.length;f<_;f++){let p=d[f],g=a[p.materialIndex],y=Math.max(p.start,m.start),w=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let E=y,C=w;E<C;E+=3){let T=E,x=E+1,b=E+2;s=Da(this,g,t,i,c,h,u,T,x,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let f=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=f,g=_;p<g;p+=3){let y=p,w=p+1,E=p+2;s=Da(this,a,t,i,c,h,u,y,w,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Yf(n,t,e,i,s,r,a,o){let l;if(t.side===Ge?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Un,o),l===null)return null;La.copy(o),La.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(La);return c<e.near||c>e.far?null:{distance:c,point:La.clone(),object:n}}function Da(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Ea),n.getVertexAttribute("position",l,wa),n.getVertexAttribute("position",c,Aa);let h=Yf(n,t,e,i,Ea,wa,Aa,Kh);if(h){let u=new B;pr.getBarycoord(Kh,Ea,wa,Aa,u),s&&(n.getVertexAttribute("uv",o,Ca),n.getVertexAttribute("uv",l,Ra),n.getVertexAttribute("uv",c,Pa),h.uv=new yt().addScaledVector(Ca,u.x).addScaledVector(Ra,u.y).addScaledVector(Pa,u.z)),r&&(n.getVertexAttribute("uv1",o,Ca),n.getVertexAttribute("uv1",l,Ra),n.getVertexAttribute("uv1",c,Pa),h.uv1=new yt().addScaledVector(Ca,u.x).addScaledVector(Ra,u.y).addScaledVector(Pa,u.z)),a&&(n.getVertexAttribute("normal",o,jh),n.getVertexAttribute("normal",l,Zh),n.getVertexAttribute("normal",c,Jh),h.normal=new B().addScaledVector(jh,u.x).addScaledVector(Zh,u.y).addScaledVector(Jh,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new B,materialIndex:0};pr.getNormal(Ea,wa,Aa,d.normal),h.face=d,h.barycoord=u}return h}var ts=class extends Oe{constructor(t=null,e=1,i=1,s,r,a,o,l,c=xe,h=xe,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _r=class extends Ue{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ms=new Qt,Qh=new Qt,Na=[],tu=new qi,jf=new Qt,ar=new Fe,or=new En,xr=class extends Fe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _r(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,jf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ms),tu.copy(t.boundingBox).applyMatrix4(Ms),this.boundingBox.union(tu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new En),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ms),or.copy(t.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ar.geometry=this.geometry,ar.material=this.material,ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),or.copy(this.boundingSphere),or.applyMatrix4(i),t.ray.intersectsSphere(or)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ms),Qh.multiplyMatrices(i,Ms),ar.matrixWorld=Qh,ar.raycast(t,Na);for(let a=0,o=Na.length;a<o;a++){let l=Na[a];l.instanceId=r,l.object=this,e.push(l)}Na.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new _r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ts(new Float32Array(s*this.count),s,this.count,yo,Ke));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Zn=new En,Zf=new yt(.5,.5),Ua=new B,An=class{constructor(t=new di,e=new di,i=new di,s=new di,r=new di,a=new di){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=bi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],m=r[7],f=r[8],_=r[9],p=r[10],g=r[11],y=r[12],w=r[13],E=r[14],C=r[15];if(s[0].setComponents(c-a,m-h,g-f,C-y).normalize(),s[1].setComponents(c+a,m+h,g+f,C+y).normalize(),s[2].setComponents(c+o,m+u,g+_,C+w).normalize(),s[3].setComponents(c-o,m-u,g-_,C-w).normalize(),i)s[4].setComponents(l,d,p,E).normalize(),s[5].setComponents(c-l,m-d,g-p,C-E).normalize();else if(s[4].setComponents(c-l,m-d,g-p,C-E).normalize(),e===bi)s[5].setComponents(c+l,m+d,g+p,C+E).normalize();else if(e===Rs)s[5].setComponents(l,d,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zn)}intersectsSprite(t){Zn.center.set(0,0,0);let e=Zf.distanceTo(t.center);return Zn.radius=.7071067811865476+e,Zn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zn)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ua.x=s.normal.x>0?t.max.x:t.min.x,Ua.y=s.normal.y>0?t.max.y:t.min.y,Ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},eu=new Qt,to=class n{constructor(){this.coordinateSystem=bi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];eu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new An),i[s].setFromProjectionMatrix(eu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new An),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var vr=class extends Oe{constructor(t=[],e=fn,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fs=class extends Oe{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var un=class extends Oe{constructor(t,e,i=Oi,s,r,a,o=xe,l=xe,c,h=Xi,u=1){if(h!==Xi&&h!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ds(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},yr=class extends un{constructor(t,e=Oi,i=fn,s,r,a=xe,o=xe,l,c=Xi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Mr=class extends Oe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Cn=class n extends Ti{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,m=0;f("z","y","x",-1,-1,i,e,t,a,r,0),f("z","y","x",1,-1,i,e,-t,a,r,1),f("x","z","y",1,1,t,i,e,s,a,2),f("x","z","y",1,-1,t,i,-e,s,a,3),f("x","y","z",1,-1,t,e,i,s,r,4),f("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ii(c,3)),this.setAttribute("normal",new ii(h,3)),this.setAttribute("uv",new ii(u,2));function f(_,p,g,y,w,E,C,T,x,b,L){let R=E/x,F=C/b,N=E/2,I=C/2,O=T/2,V=x+1,X=b+1,H=0,Q=0,q=new B;for(let K=0;K<X;K++){let mt=K*F-I;for(let gt=0;gt<V;gt++){let Ut=gt*R-N;q[_]=Ut*y,q[p]=mt*w,q[g]=O,c.push(q.x,q.y,q.z),q[_]=0,q[p]=0,q[g]=T>0?1:-1,h.push(q.x,q.y,q.z),u.push(gt/x),u.push(1-K/b),H+=1}}for(let K=0;K<b;K++)for(let mt=0;mt<x;mt++){let gt=d+mt+V*K,Ut=d+mt+V*(K+1),Z=d+(mt+1)+V*(K+1),_t=d+(mt+1)+V*K;l.push(gt,Ut,_t),l.push(Ut,Z,_t),Q+=6}o.addGroup(m,Q,L),m+=Q,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Sr=class n extends Ti{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,m=[],f=[],_=[],p=[];for(let g=0;g<h;g++){let y=g*d-a;for(let w=0;w<c;w++){let E=w*u-r;f.push(E,-y,0),_.push(0,0,1),p.push(w/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let w=y+c*g,E=y+c*(g+1),C=y+1+c*(g+1),T=y+1+c*g;m.push(w,E,T),m.push(E,C,T)}this.setIndex(m),this.setAttribute("position",new ii(f,3)),this.setAttribute("normal",new ii(_,3)),this.setAttribute("uv",new ii(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function os(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(iu(s))s.isRenderTargetTexture?(Pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(iu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Qe(n){let t={};for(let e=0;e<n.length;e++){let i=os(n[e]);for(let s in i)t[s]=i[s]}return t}function iu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Jf(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function zc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}var pn={clone:os,merge:Qe},Kf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,be=class extends wn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kf,this.fragmentShader=Qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=os(t.uniforms),this.uniformsGroups=Jf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ot().setHex(s.value);break;case"v2":this.uniforms[i].value=new yt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ce().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ft().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Qt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Bs=class extends be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ks=class extends wn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tl,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var eo=class extends wn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ou,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},io=class extends wn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ss(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Oa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Rn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},no=class extends Rn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cc,endingEnd:cc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case hc:r=t,o=2*e-i;break;case uc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case hc:a=t,l=2*i-e;break;case uc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,f=(i-e)/(s-e),_=f*f,p=_*f,g=-d*p+2*d*_-d*f,y=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*f+1,w=(-1-m)*p+(1.5+m)*_+.5*f,E=m*p-m*_;for(let C=0;C!==o;++C)r[C]=g*a[h+C]+y*a[c+C]+w*a[l+C]+E*a[u+C];return r}},so=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},ro=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ao=class extends Rn{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let f=(i-e)/(s-e),_=1-f;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*f;return r}let d=o*2,m=t-1;for(let f=0;f!==o;++f){let _=a[c+f],p=a[l+f],g=m*d+f*2,y=u[g],w=u[g+1],E=t*d+f*2,C=h[E],T=h[E+1],x=ep(i,e,y,C,s);r[f]=Ku(x,_,w,T,p)}return r}};function Ku(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function tp(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function ep(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Ku(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=tp(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var pi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ss(e,this.TimeBufferType),this.values=Ss(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ss(t.times,Array),values:Ss(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Oa(t.settings)&&(i.settings={inTangents:Ss(t.settings.inTangents,Array),outTangents:Ss(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new so(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new no(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ao(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case hr:e=this.InterpolantFactoryMethodDiscrete;break;case Za:e=this.InterpolantFactoryMethodLinear;break;case za:e=this.InterpolantFactoryMethodSmooth;break;case lc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Pt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hr;case this.InterpolantFactoryMethodLinear:return Za;case this.InterpolantFactoryMethodSmooth:return za;case this.InterpolantFactoryMethodBezier:return lc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Oa(this.settings)&&(nu(this.settings.inTangents,t),nu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Oa(this.settings)&&(su(this.settings.inTangents,t),su(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Rt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Rt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Rt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Rt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&mf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Rt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===za,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,m=u+i;for(let f=0;f!==i;++f){let _=e[u+f];if(_!==e[d+f]||_!==e[m+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let m=0;m!==i;++m)e[d+m]=e[u+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Oa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function nu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function su(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=Za;var Pn=class extends pi{constructor(t,e,i){super(t,e,i)}};Pn.prototype.ValueTypeName="bool";Pn.prototype.ValueBufferType=Array;Pn.prototype.DefaultInterpolation=hr;Pn.prototype.InterpolantFactoryMethodLinear=void 0;Pn.prototype.InterpolantFactoryMethodSmooth=void 0;var oo=class extends pi{constructor(t,e,i,s){super(t,e,i,s)}};oo.prototype.ValueTypeName="color";var lo=class extends pi{constructor(t,e,i,s){super(t,e,i,s)}};lo.prototype.ValueTypeName="number";var co=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Je.slerpFlat(r,0,a,c-o,a,c,l);return r}},br=class extends pi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new co(this.times,this.values,this.getValueSize(),t)}};br.prototype.ValueTypeName="quaternion";br.prototype.InterpolantFactoryMethodSmooth=void 0;var In=class extends pi{constructor(t,e,i){super(t,e,i)}};In.prototype.ValueTypeName="string";In.prototype.ValueBufferType=Array;In.prototype.DefaultInterpolation=hr;In.prototype.InterpolantFactoryMethodLinear=void 0;In.prototype.InterpolantFactoryMethodSmooth=void 0;var ho=class extends pi{constructor(t,e,i,s){super(t,e,i,s)}};ho.prototype.ValueTypeName="vector";var As={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(ru(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!ru(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function ru(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var uo=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let m=c[u],f=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qu=new uo,Ln=class{constructor(t){this.manager=t!==void 0?t:Qu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ln.DEFAULT_MATERIAL_NAME="__DEFAULT";var ln={},dc=class extends Error{constructor(t,e){super(t),this.response=e}},fo=class extends Ln{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=As.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(ln[t]!==void 0){ln[t].push({onLoad:e,onProgress:i,onError:s});return}ln[t]=[],ln[t].push({onLoad:e,onProgress:i,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Pt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ln[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),m=d?parseInt(d):0,f=m!==0,_=0,p=new ReadableStream({start(g){y();function y(){u.read().then(({done:w,value:E})=>{if(w)g.close();else{_+=E.byteLength;let C=new ProgressEvent("progress",{lengthComputable:f,loaded:_,total:m});for(let T=0,x=h.length;T<x;T++){let b=h[T];b.onProgress&&b.onProgress(C)}g.enqueue(E),y()}},w=>{g.error(w)})}}});return new Response(p)}else throw new dc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,m=new TextDecoder(d);return c.arrayBuffer().then(f=>m.decode(f))}}}).then(c=>{As.add(`file:${t}`,c);let h=ln[t];delete ln[t];for(let u=0,d=h.length;u<d;u++){let m=h[u];m.onLoad&&m.onLoad(c)}}).catch(c=>{let h=ln[t];if(h===void 0)throw this.manager.itemError(t),c;delete ln[t];for(let u=0,d=h.length;u<d;u++){let m=h[u];m.onError&&m.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var bs=new WeakMap,po=class extends Ln{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=As.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=bs.get(a);u===void 0&&(u=[],bs.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=Ps("img");function l(){h(),e&&e(this);let u=bs.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onLoad&&m.onLoad(this)}bs.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),As.remove(`image:${t}`);let d=bs.get(this)||[];for(let m=0;m<d.length;m++){let f=d[m];f.onError&&f.onError(u)}bs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),As.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Tr=class extends Ln{constructor(t){super(t)}load(t,e,i,s){let r=this,a=new ts,o=new fo(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(l){let c;try{c=r.parse(l)}catch(h){s!==void 0?s(h):Rt(h);return}r._applyTexData(a,c),e&&e(a,c)},i,s),a}createDataTexture(t){let e=new ts;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:Si,t.wrapT=e.wrapT!==void 0?e.wrapT:Si,t.magFilter=e.magFilter!==void 0?e.magFilter:_e,t.minFilter=e.minFilter!==void 0?e.minFilter:_e,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=Fn),e.mipmapCount===1&&(t.minFilter=_e),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},Er=class extends Ln{constructor(t){super(t)}load(t,e,i,s){let r=new Oe,a=new po(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},wr=class extends fi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var oc=new Qt,au=new B,ou=new B,Ar=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new An,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;au.setFromMatrixPosition(t.matrixWorld),e.position.copy(au),ou.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ou),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){oc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(oc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Rs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(oc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Fa=new B,Ba=new Je,Gi=new B,Cr=class extends fi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fa,Ba,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Ba,Gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Fa,Ba,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Ba,Gi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Tn=new B,lu=new yt,cu=new yt,Ze=class extends Cr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ls*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(lr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ls*2*Math.atan(Math.tan(lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Tn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Tn.x,Tn.y).multiplyScalar(-t/Tn.z),Tn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Tn.x,Tn.y).multiplyScalar(-t/Tn.z)}getViewSize(t,e){return this.getViewBounds(t,lu,cu),e.subVectors(cu,lu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(lr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var fc=class extends Ar{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0}},Rr=class extends wr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new fc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},es=class extends Cr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},pc=class extends Ar{constructor(){super(new es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pr=class extends wr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.target=new fi,this.shadow=new pc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ts=-90,Es=1,zs=class extends fi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(Ts,Es,t,e);s.layers=this.layers,this.add(s);let r=new Ze(Ts,Es,t,e);r.layers=this.layers,this.add(r);let a=new Ze(Ts,Es,t,e);a.layers=this.layers,this.add(a);let o=new Ze(Ts,Es,t,e);o.layers=this.layers,this.add(o);let l=new Ze(Ts,Es,t,e);l.layers=this.layers,this.add(l);let c=new Ze(Ts,Es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===bi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Rs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,m),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},mo=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ir=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=ip.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function ip(){this._document.hidden===!1&&this.reset()}var Vc="\\[\\]\\.:\\/",np=new RegExp("["+Vc+"]","g"),Gc="[^"+Vc+"]",sp="[^"+Vc.replace("\\.","")+"]",rp=/((?:WC+[\/:])*)/.source.replace("WC",Gc),ap=/(WCOD+)?/.source.replace("WCOD",sp),op=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gc),lp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gc),cp=new RegExp("^"+rp+ap+op+lp+"$"),hp=["material","materials","bones","map"],ka=["__proto__","constructor","prototype"],mc=class{constructor(t,e,i){let s=i||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},de=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(np,"")}static parseTrackName(t){let e=cp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);hp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ka.includes(i)||ka.includes(e.objectIndex)||ka.includes(s)||ka.includes(r)){Rt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Rt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Rt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};de.Composite=mc;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gx=new Float32Array(1);var hu=new Qt,Lr=class{constructor(t,e,i=0,s=1/0){this.ray=new Qn(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ns,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Rt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return hu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hu),this}intersectObject(t,e=!0,i=[]){return gc(t,this,i,e),i.sort(uu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)gc(t[s],this,i,e);return i.sort(uu),i}};function uu(n,t){return n.distance-t.distance}function gc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)gc(r[a],t,e,!0)}}var Vs=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ht(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Ht(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var _c=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var Dr=class extends Ni{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}},cn=up();function up(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function dp(n){Math.abs(n)>65504&&Pt("DataUtils.toHalfFloat(): Value out of range."),n=Ht(n,-65504,65504),cn.floatView[0]=n;let t=cn.uint32View[0],e=t>>23&511;return cn.baseTable[e]+((t&8388607)>>cn.shiftTable[e])}function fp(n){let t=n>>10;return cn.uint32View[0]=cn.mantissaTable[cn.offsetTable[t]+(n&1023)]+cn.exponentTable[t],cn.floatView[0]}var $i=class{static toHalfFloat(t){return dp(t)}static fromHalfFloat(t){return fp(t)}};function Hc(n,t,e,i){let s=pp(i);switch(e){case Pc:return n*t;case yo:return n*t/s.components*s.byteLength;case Mo:return n*t/s.components*s.byteLength;case Bn:return n*t*2/s.components*s.byteLength;case So:return n*t*2/s.components*s.byteLength;case Ic:return n*t*3/s.components*s.byteLength;case Fi:return n*t*4/s.components*s.byteLength;case bo:return n*t*4/s.components*s.byteLength;case Gr:case Hr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wr:case Xr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Eo:case Ao:return Math.max(n,16)*Math.max(t,8)/4;case To:case wo:return Math.max(n,8)*Math.max(t,8)/2;case Co:case Ro:case Io:case Lo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Po:case qr:case Do:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case No:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ko:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case zo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Vo:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Go:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Xo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case qo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case $o:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Yo:case jo:case Zo:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Jo:case Ko:return Math.ceil(n/4)*Math.ceil(t/4)*8;case $r:case Qo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pp(n){switch(n){case ri:case wc:return{byteLength:1,components:1};case Ws:case Ac:case ve:return{byteLength:2,components:1};case xo:case vo:return{byteLength:2,components:4};case Oi:case _o:case Ke:return{byteLength:4,components:1};case Cc:case Rc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Md(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function gp(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,h,u),l.onUploadCallback();let f;if(h instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=n.HALF_FLOAT;else if(h instanceof Uint16Array)f=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=n.SHORT;else if(h instanceof Uint32Array)f=n.UNSIGNED_INT;else if(h instanceof Int32Array)f=n.INT;else if(h instanceof Int8Array)f=n.BYTE;else if(h instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let m=0;for(let f=1;f<d.length;f++){let _=d[m],p=d[f];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++m,d[m]=p)}d.length=m+1;for(let f=0,_=d.length;f<_;f++){let p=d[f];n.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var _p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xp=`#ifdef USE_ALPHAHASH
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
#endif`,vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bp=`#ifdef USE_AOMAP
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
#endif`,Tp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ep=`#ifdef USE_BATCHING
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
#endif`,wp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ap=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ip=`#ifdef USE_BUMPMAP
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zp=`#define PI 3.141592653589793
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
} // validated`,Vp=`vec3 transformedNormal = objectNormal;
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
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",$p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,em=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nm=`#ifdef USE_GRADIENTMAP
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
}`,sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,om=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lm=`#ifdef USE_ANISOTROPY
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
#endif`,cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fm=`PhysicalMaterial material;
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
#endif`,pm=`uniform sampler2D dfgLUT;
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
}`,mm=`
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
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
#endif`,_m=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Em=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wm=`#if defined( USE_POINTS_UV )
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
#endif`,Am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`#ifdef USE_MORPHTARGETS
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
#endif`,Dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Um=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,km=`#ifdef USE_NORMALMAP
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
#endif`,zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,eg=`float getShadowMask() {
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
}`,ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rg=`#ifdef USE_SKINNING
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
#endif`,ag=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#ifdef USE_TRANSMISSION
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_g=`uniform sampler2D t2D;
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`uniform float backgroundBlurriness;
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`#include <common>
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
}`,bg=`#if DEPTH_PACKING == 3200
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
}`,Tg=`#define DISTANCE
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
}`,Eg=`#define DISTANCE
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ag=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`uniform float scale;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Pg=`#include <common>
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Lg=`#define LAMBERT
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
}`,Dg=`#define LAMBERT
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
}`,Ng=`#define MATCAP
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
}`,Ug=`#define MATCAP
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
}`,Og=`#define NORMAL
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
}`,Fg=`#define NORMAL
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
}`,Bg=`#define PHONG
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
}`,kg=`#define PHONG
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
}`,zg=`#define STANDARD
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
}`,Vg=`#define STANDARD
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
}`,Gg=`#define TOON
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
}`,Hg=`#define TOON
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
}`,Wg=`uniform float size;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,$g=`uniform vec3 color;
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
}`,Yg=`uniform float rotation;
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
}`,jg=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:_p,alphahash_pars_fragment:xp,alphamap_fragment:vp,alphamap_pars_fragment:yp,alphatest_fragment:Mp,alphatest_pars_fragment:Sp,aomap_fragment:bp,aomap_pars_fragment:Tp,batching_pars_vertex:Ep,batching_vertex:wp,begin_vertex:Ap,beginnormal_vertex:Cp,bsdfs:Rp,iridescence_fragment:Pp,bumpmap_pars_fragment:Ip,clipping_planes_fragment:Lp,clipping_planes_pars_fragment:Dp,clipping_planes_pars_vertex:Np,clipping_planes_vertex:Up,color_fragment:Op,color_pars_fragment:Fp,color_pars_vertex:Bp,color_vertex:kp,common:zp,defaultnormal_vertex:Vp,displacementmap_pars_vertex:Gp,displacementmap_vertex:Hp,emissivemap_fragment:Wp,emissivemap_pars_fragment:Xp,colorspace_fragment:qp,colorspace_pars_fragment:$p,envmap_fragment:Yp,envmap_common_pars_fragment:jp,envmap_pars_fragment:Zp,envmap_pars_vertex:Jp,envmap_physical_pars_fragment:lm,envmap_vertex:Kp,fog_vertex:Qp,fog_pars_vertex:tm,fog_fragment:em,fog_pars_fragment:im,gradientmap_pars_fragment:nm,lightmap_pars_fragment:sm,lights_lambert_fragment:rm,lights_lambert_pars_fragment:am,lights_pars_begin:om,lights_toon_fragment:cm,lights_toon_pars_fragment:hm,lights_phong_fragment:um,lights_phong_pars_fragment:dm,lights_physical_fragment:fm,lights_physical_pars_fragment:pm,lights_fragment_begin:mm,lights_fragment_maps:gm,lights_fragment_end:_m,lightprobes_pars_fragment:xm,logdepthbuf_fragment:vm,logdepthbuf_pars_fragment:ym,logdepthbuf_pars_vertex:Mm,logdepthbuf_vertex:Sm,map_fragment:bm,map_pars_fragment:Tm,map_particle_fragment:Em,map_particle_pars_fragment:wm,metalnessmap_fragment:Am,metalnessmap_pars_fragment:Cm,morphinstance_vertex:Rm,morphcolor_vertex:Pm,morphnormal_vertex:Im,morphtarget_pars_vertex:Lm,morphtarget_vertex:Dm,normal_fragment_begin:Nm,normal_fragment_maps:Um,normal_pars_fragment:Om,normal_pars_vertex:Fm,normal_vertex:Bm,normalmap_pars_fragment:km,clearcoat_normal_fragment_begin:zm,clearcoat_normal_fragment_maps:Vm,clearcoat_pars_fragment:Gm,iridescence_pars_fragment:Hm,opaque_fragment:Wm,packing:Xm,premultiplied_alpha_fragment:qm,project_vertex:$m,dithering_fragment:Ym,dithering_pars_fragment:jm,roughnessmap_fragment:Zm,roughnessmap_pars_fragment:Jm,shadowmap_pars_fragment:Km,shadowmap_pars_vertex:Qm,shadowmap_vertex:tg,shadowmask_pars_fragment:eg,skinbase_vertex:ig,skinning_pars_vertex:ng,skinning_vertex:sg,skinnormal_vertex:rg,specularmap_fragment:ag,specularmap_pars_fragment:og,tonemapping_fragment:lg,tonemapping_pars_fragment:cg,transmission_fragment:hg,transmission_pars_fragment:ug,uv_pars_fragment:dg,uv_pars_vertex:fg,uv_vertex:pg,worldpos_vertex:mg,background_vert:gg,background_frag:_g,backgroundCube_vert:xg,backgroundCube_frag:vg,cube_vert:yg,cube_frag:Mg,depth_vert:Sg,depth_frag:bg,distance_vert:Tg,distance_frag:Eg,equirect_vert:wg,equirect_frag:Ag,linedashed_vert:Cg,linedashed_frag:Rg,meshbasic_vert:Pg,meshbasic_frag:Ig,meshlambert_vert:Lg,meshlambert_frag:Dg,meshmatcap_vert:Ng,meshmatcap_frag:Ug,meshnormal_vert:Og,meshnormal_frag:Fg,meshphong_vert:Bg,meshphong_frag:kg,meshphysical_vert:zg,meshphysical_frag:Vg,meshtoon_vert:Gg,meshtoon_frag:Hg,points_vert:Wg,points_frag:Xg,shadow_vert:qg,shadow_frag:$g,sprite_vert:Yg,sprite_frag:jg},Jr=class extends Se{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new vr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cn(5,5,5),r=new be({name:"CubemapFromEquirect",uniforms:os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ge,blending:dn});r.uniforms.tEquirect.value=e;let a=new Fe(s,r),o=e.minFilter;return e.minFilter===Fn&&(e.minFilter=_e),new zs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},nl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new zs(1,10,null),this._boxMesh=new Fe(new Cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===fn||t.mapping===On?(this._cubemapMaterial===null&&(this._cubemapMaterial=ed(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=td(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ed(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=td(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sl(n,t,e){return new Jr(n,{minFilter:Fn,generateMipmaps:t,type:ve,colorSpace:Kn,depthBuffer:e})}function Ys(n,t,e){return new be({name:n,uniforms:t,vertexShader:zt.cube_vert,fragmentShader:e,side:Ge,blending:dn,depthTest:!1,depthWrite:!1})}function td(n){return Ys(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ed(n){return Ys(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Zg=256,id=256,Jg=512,qc=class{constructor(t){this._cubeMapGenerator=new nl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Yr(6/r),16),Zg),o=Math.min(2*a,id),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=sl(a,!1,!1),i.texture.minFilter=_e);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Kg());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===fn||t.mapping===On?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Yr(s),id),Jg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Kg(){return Ys("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var pt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},Ki={basic:{uniforms:Qe([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Qe([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Qe([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Qe([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Qe([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Qe([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Qe([pt.points,pt.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Qe([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Qe([pt.common,pt.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Qe([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Qe([pt.sprite,pt.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distance:{uniforms:Qe([pt.common,pt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distance_vert,fragmentShader:zt.distance_frag},shadow:{uniforms:Qe([pt.lights,pt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};Ki.physical={uniforms:Qe([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};var el={r:0,b:0,g:0},Qg=new Qt,Sd=new Ft;Sd.set(-1,0,0,0,1,0,0,0,1);function t0(n,t,e,i,s,r){let a=new Ot(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,m=new WeakMap,f=null;function _(C){let T=C.isScene===!0?C.background:null;if(T&&T.isTexture){let x=T.mapping;(x===fn||x===On||x===rs||x===Vr)&&C.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=p(C):T=t.get(T)}return T}function p(C){let T=C.background,x=m.get(C);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},m.set(C,x));let b=C.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==b){let L=T.image;if(!(L&&(T.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;f===null&&(f=new qc(n)),x.renderTarget=f.fromTexture(T,b,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function g(C){let T=!1,x=_(C);x===null?w(a,o):x&&x.isColor&&(w(x,1),T=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(C,T){let x=_(T);x&&x.isCubeTexture?(c===void 0&&(c=new Fe(new Cn(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:os(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Sd),c.material.toneMapped=qt.getTransfer(x.colorSpace)!==Jt,(h!==x||u!==x.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=n.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Fe(new Sr(2,2),new be({name:"BackgroundMaterial",uniforms:os(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=qt.getTransfer(x.colorSpace)!==Jt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=n.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function w(C,T){C.getRGB(el,zc(n)),e.buffers.color.setClear(el.r,el.g,el.b,T,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(C,T=1){a.set(C),o=T,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,w(a,o)},render:g,addToRenderList:y,dispose:E}}function e0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(F,N,I,O,V){let X=!1,H=u(F,O,I,N);r!==H&&(r=H,c(r.object)),X=m(F,O,I,V),X&&f(F,O,I,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,E(F,N,I,O),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function h(F){return n.deleteVertexArray(F)}function u(F,N,I,O){let V=O.wireframe===!0,X=i[N.id];X===void 0&&(X={},i[N.id]=X);let H=F.isInstancedMesh===!0?F.id:0,Q=X[H];Q===void 0&&(Q={},X[H]=Q);let q=Q[I.id];q===void 0&&(q={},Q[I.id]=q);let K=q[V];return K===void 0&&(K=d(l()),q[V]=K),K}function d(F){let N=[],I=[],O=[];for(let V=0;V<e;V++)N[V]=0,I[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:I,attributeDivisors:O,object:F,attributes:{},index:null}}function m(F,N,I,O){let V=r.attributes,X=N.attributes,H=0,Q=I.getAttributes();for(let q in Q)if(Q[q].location>=0){let mt=V[q],gt=X[q];if(gt===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(gt=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(gt=F.instanceColor)),mt===void 0||mt.attribute!==gt||gt&&mt.data!==gt.data)return!0;H++}return r.attributesNum!==H||r.index!==O}function f(F,N,I,O){let V={},X=N.attributes,H=0,Q=I.getAttributes();for(let q in Q)if(Q[q].location>=0){let mt=X[q];mt===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(mt=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(mt=F.instanceColor));let gt={};gt.attribute=mt,mt&&mt.data&&(gt.data=mt.data),V[q]=gt,H++}r.attributes=V,r.attributesNum=H,r.index=O}function _(){let F=r.newAttributes;for(let N=0,I=F.length;N<I;N++)F[N]=0}function p(F){g(F,0)}function g(F,N){let I=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;I[F]=1,O[F]===0&&(n.enableVertexAttribArray(F),O[F]=1),V[F]!==N&&(n.vertexAttribDivisor(F,N),V[F]=N)}function y(){let F=r.newAttributes,N=r.enabledAttributes;for(let I=0,O=N.length;I<O;I++)N[I]!==F[I]&&(n.disableVertexAttribArray(I),N[I]=0)}function w(F,N,I,O,V,X,H){H===!0?n.vertexAttribIPointer(F,N,I,V,X):n.vertexAttribPointer(F,N,I,O,V,X)}function E(F,N,I,O){_();let V=O.attributes,X=I.getAttributes(),H=N.defaultAttributeValues;for(let Q in X){let q=X[Q];if(q.location>=0){let K=V[Q];if(K===void 0&&(Q==="instanceMatrix"&&F.instanceMatrix&&(K=F.instanceMatrix),Q==="instanceColor"&&F.instanceColor&&(K=F.instanceColor)),K!==void 0){let mt=K.normalized,gt=K.itemSize,Ut=t.get(K);if(Ut===void 0)continue;let Z=Ut.buffer,_t=Ut.type,St=Ut.bytesPerElement,Ct=_t===n.INT||_t===n.UNSIGNED_INT||K.gpuType===_o;if(K.isInterleavedBufferAttribute){let xt=K.data,kt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Te=K.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let It=0;It<q.locationSize;It++)g(q.location+It,xt.meshPerAttribute);F.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let It=0;It<q.locationSize;It++)p(q.location+It);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let It=0;It<q.locationSize;It++)w(q.location+It,gt/q.locationSize,_t,mt,kt*St,(Te+gt/q.locationSize*It)*St,Ct)}else{if(K.isInstancedBufferAttribute){for(let xt=0;xt<q.locationSize;xt++)g(q.location+xt,K.meshPerAttribute);F.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let xt=0;xt<q.locationSize;xt++)p(q.location+xt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let xt=0;xt<q.locationSize;xt++)w(q.location+xt,gt/q.locationSize,_t,mt,gt*St,gt/q.locationSize*xt*St,Ct)}}else if(H!==void 0){let mt=H[Q];if(mt!==void 0)switch(mt.length){case 2:n.vertexAttrib2fv(q.location,mt);break;case 3:n.vertexAttrib3fv(q.location,mt);break;case 4:n.vertexAttrib4fv(q.location,mt);break;default:n.vertexAttrib1fv(q.location,mt)}}}}y()}function C(){L();for(let F in i){let N=i[F];for(let I in N){let O=N[I];for(let V in O){let X=O[V];for(let H in X)h(X[H].object),delete X[H];delete O[V]}}delete i[F]}}function T(F){if(i[F.id]===void 0)return;let N=i[F.id];for(let I in N){let O=N[I];for(let V in O){let X=O[V];for(let H in X)h(X[H].object),delete X[H];delete O[V]}}delete i[F.id]}function x(F){for(let N in i){let I=i[N];for(let O in I){let V=I[O];if(V[F.id]===void 0)continue;let X=V[F.id];for(let H in X)h(X[H].object),delete X[H];delete V[F.id]}}}function b(F){for(let N in i){let I=i[N],O=F.isInstancedMesh===!0?F.id:0,V=I[O];if(V!==void 0){for(let X in V){let H=V[X];for(let Q in H)h(H[Q].object),delete H[Q];delete V[X]}delete I[O],Object.keys(I).length===0&&delete i[N]}}}function L(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function i0(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let m=0;m<h;m++)d+=c[m];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function n0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Fi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===ve&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ri&&x!==Ke&&!b&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Pt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Pt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:f,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:E,maxSamples:C,samples:T}}function s0(n){let t=this,e=null,i=0,s=!1,r=!1,a=new di,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||i!==0||s;return s=d,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,m){let f=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,g=n.get(u);if(!s||f===null||f.length===0||r&&!p)r?h(null):c();else{let y=r?0:i,w=y*4,E=g.clippingState||null;l.value=E,E=h(f,d,w,m);for(let C=0;C!==w;++C)E[C]=e[C];g.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,m,f){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,f!==!0||p===null){let g=m+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let w=0,E=m;w!==_;++w,E+=4)a.copy(u[w]).applyMatrix4(y,o),a.normal.toArray(p,E),p[E+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var nd=256,r0=3,a0=20,bd=256,Td=16,o0=3,l0=new B,c0=new Ot,$s=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=l0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,f=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(c0));let p=new zs(i,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=f,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(nd,Yr(t))}_fromTexture(t,e){t.mapping===fn||t.mapping===On?this._setSize(t.image.length===0?nd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=sl(t,!1,!1),i=Math.log2(t)-r0;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=sl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=h0(),this._integrationMaterial=u0());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Td);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-o0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(bd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=d0());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function h0(){return Ys("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bd}u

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
	`)}function u0(){return Ys("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Td}},`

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
	`)}function d0(){return Ys("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${a0}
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
	`)}function f0(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,m=!1){return d==null?null:m?a(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===rs||m===Vr)if(t.has(d)){let f=t.get(d).texture;return o(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let _=new Jr(f.height);return _.fromEquirectangularTexture(n,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,f=m===rs||m===Vr,_=m===fn||m===On;if(f||_){let p=e.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new $s(n)),p=f?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let y=d.image;return f&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new $s(n)),p=f?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,m){return m===rs?d.mapping=fn:m===Vr&&(d.mapping=On),d}function l(d){let m=0,f=6;for(let _=0;_<f;_++)d[_]!==void 0&&m++;return m===f}function c(d){let m=d.target;m.removeEventListener("dispose",c);let f=t.get(m);f!==void 0&&(t.delete(m),f.dispose())}function h(d){let m=d.target;m.removeEventListener("dispose",h);let f=e.get(m);f!==void 0&&(e.delete(m),f.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function p0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Hi("WebGLRenderer: "+i+" extension not supported."),s}}}function m0(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function o(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id],a.unregister(f);let _=r.get(f);_&&(t.remove(_),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(f){let _=f.attributes;for(let p in _)t.update(_[p],n.ARRAY_BUFFER)}function u(f){let _=f.index,p=f.attributes.position,g=0;if(p===void 0)return;let y=_!==null?_.count:p.count-1,w=p.count>=65535?gr:mr,E=new w(Math.ceil(y/3)*6,1),C=E.array;if(_!==null){let x=_.array;g=_.version;for(let b=0,L=0;b<y;b+=3){let R=x[b+0],F=x[b+1],N=x[b+2];C[L++]=R,C[L++]=F,C[L++]=F,C[L++]=N,C[L++]=N,C[L++]=R}}else{g=p.version;for(let x=0,b=0;x<y;x+=3){let L=x+0,R=x+1,F=x+2;C[b++]=L,C[b++]=R,C[b++]=R,C[b++]=F,C[b++]=F,C[b++]=L}}E.version=g;let T=r.get(f);T&&t.remove(T),r.set(f,E)}function d(f){let _=r.get(f);if(_){let p=f.index;p!==null&&_.version<p.version&&u(f)}else u(f);return r.get(f)}function m(){for(let f in s){let _=s[f].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:m}}function g0(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,u*a,m),e.update(d,i,m))}function h(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,m);let _=0;for(let p=0;p<m;p++)_+=d[p];e.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function _0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function x0(n,t,e){let i=new WeakMap,s=new ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let L=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],w=0;m===!0&&(w=1),f===!0&&(w=2),_===!0&&(w=3);let E=o.attributes.position.count*w,C=1;E>t.maxTextureSize&&(C=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let T=new Float32Array(E*C*4*u),x=new dr(T,E,C,u);x.type=Ke,x.needsUpdate=!0;let b=w*4;for(let R=0;R<u;R++){let F=p[R],N=g[R],I=y[R],O=E*C*4*R;for(let V=0;V<F.count;V++){let X=V*b;m===!0&&(s.fromBufferAttribute(F,V),T[O+X+0]=s.x,T[O+X+1]=s.y,T[O+X+2]=s.z,T[O+X+3]=0),f===!0&&(s.fromBufferAttribute(N,V),T[O+X+4]=s.x,T[O+X+5]=s.y,T[O+X+6]=s.z,T[O+X+7]=0),_===!0&&(s.fromBufferAttribute(I,V),T[O+X+8]=s.x,T[O+X+9]=s.y,T[O+X+10]=s.z,T[O+X+11]=I.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new yt(E,C)},i.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let f=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",f),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function v0(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var y0={[Ur]:"LINEAR_TONE_MAPPING",[Or]:"REINHARD_TONE_MAPPING",[Fr]:"CINEON_TONE_MAPPING",[Br]:"ACES_FILMIC_TONE_MAPPING",[ss]:"AGX_TONE_MAPPING",[zr]:"NEUTRAL_TONE_MAPPING",[kr]:"CUSTOM_TONE_MAPPING"};function M0(n,t,e,i,s,r){let a=new Se(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ti;h.setAttribute("position",new ii([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ii([0,2,0,0,2,0],2));let u=new Bs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Fe(h,u),m=new es(-1,1,1,-1,0,1),f=null,_=null,p=!1,g,y=null,w=[],E=!1,C=performance.now();this.setSize=function(T,x){a.setSize(T,x),o!==null&&o.setSize(T,x),l!==null&&l.setSize(T,x);for(let b=0;b<w.length;b++){let L=w[b];L.setSize&&L.setSize(T,x)}},this.setEffects=function(T){w=T,E=w.length>0&&w[0].isRenderPass===!0;let x=a.width,b=a.height;w.length>0&&o===null&&(o=new Se(x,b,{type:ve,depthBuffer:!1,stencilBuffer:!1}),l=new Se(x,b,{type:ve,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&w.some(R=>R.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new un(x,b),r===!0&&(c.format=Zi,c.type=as)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let R=0;R<w.length;R++){let F=w[R];F.setSize&&F.setSize(x,b),L&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(T,x){if(p||T.toneMapping===ji&&w.length===0)return!1;if(y=x,x!==null){let b=x.width,L=x.height;(a.width!==b||a.height!==L)&&this.setSize(b,L)}return E===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=ji,!0},this.hasRenderPass=function(){return E},this.end=function(T){T.toneMapping=g,p=!0;let x=performance.now(),b=(x-C)/1e3;C=x;let L=a,R=o;for(let F=0;F<w.length;F++){let N=w[F];N.enabled!==!1&&(N.render(T,R,L,b),N.needsSwap!==!1&&(L=R,R=R===o?l:o))}if(f!==T.outputColorSpace||_!==T.toneMapping){f=T.outputColorSpace,_=T.toneMapping,u.defines={},qt.getTransfer(f)===Jt&&(u.defines.SRGB_TRANSFER="");let F=y0[_];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,T.setRenderTarget(y),T.render(d,m),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Ed=new Oe,wd=new un(1,1),Ad=new yr(1),Cd=new dr,Rd=new Qa,Pd=new vr,sd=[],rd=[],ad=new Float32Array(16),od=new Float32Array(9),ld=new Float32Array(4);function js(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=sd[s];if(r===void 0&&(r=new Float32Array(s),sd[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ie(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Le(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function al(n,t){let e=rd[t];e===void 0&&(e=new Int32Array(t),rd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function S0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function b0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2fv(this.addr,t),Le(e,t)}}function T0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;n.uniform3fv(this.addr,t),Le(e,t)}}function E0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4fv(this.addr,t),Le(e,t)}}function w0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,i))return;ld.set(i),n.uniformMatrix2fv(this.addr,!1,ld),Le(e,i)}}function A0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,i))return;od.set(i),n.uniformMatrix3fv(this.addr,!1,od),Le(e,i)}}function C0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,i))return;ad.set(i),n.uniformMatrix4fv(this.addr,!1,ad),Le(e,i)}}function R0(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function P0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2iv(this.addr,t),Le(e,t)}}function I0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3iv(this.addr,t),Le(e,t)}}function L0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4iv(this.addr,t),Le(e,t)}}function D0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function N0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2uiv(this.addr,t),Le(e,t)}}function U0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3uiv(this.addr,t),Le(e,t)}}function O0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4uiv(this.addr,t),Le(e,t)}}function ol(n){return n.version===0&&(n.compareFunction=Nc,n.needsUpdate=!0),n}function F0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ol(wd):r=Ed,e.setTexture2D(t||r,s)}function B0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Rd,s)}function k0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ol(Ad):r=Pd,e.setTextureCube(t||r,s)}function z0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Cd,s)}function V0(n){switch(n){case 5126:return S0;case 35664:return b0;case 35665:return T0;case 35666:return E0;case 35674:return w0;case 35675:return A0;case 35676:return C0;case 5124:case 35670:return R0;case 35667:case 35671:return P0;case 35668:case 35672:return I0;case 35669:case 35673:return L0;case 5125:return D0;case 36294:return N0;case 36295:return U0;case 36296:return O0;case 35678:case 36198:case 36298:case 36306:case 35682:return F0;case 35679:case 36299:case 36307:return B0;case 35680:case 36300:case 36308:case 36293:return k0;case 36289:case 36303:case 36311:case 36292:return z0}}function G0(n,t){n.uniform1fv(this.addr,t)}function H0(n,t){let e=js(t,this.size,2);n.uniform2fv(this.addr,e)}function W0(n,t){let e=js(t,this.size,3);n.uniform3fv(this.addr,e)}function X0(n,t){let e=js(t,this.size,4);n.uniform4fv(this.addr,e)}function q0(n,t){let e=js(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function $0(n,t){let e=js(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Y0(n,t){let e=js(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function j0(n,t){n.uniform1iv(this.addr,t)}function Z0(n,t){n.uniform2iv(this.addr,t)}function J0(n,t){n.uniform3iv(this.addr,t)}function K0(n,t){n.uniform4iv(this.addr,t)}function Q0(n,t){n.uniform1uiv(this.addr,t)}function t_(n,t){n.uniform2uiv(this.addr,t)}function e_(n,t){n.uniform3uiv(this.addr,t)}function i_(n,t){n.uniform4uiv(this.addr,t)}function n_(n,t,e){let i=this.cache,s=t.length,r=al(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ol(wd):a=Ed;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function s_(n,t,e){let i=this.cache,s=t.length,r=al(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Rd,r[a])}function r_(n,t,e){let i=this.cache,s=t.length,r=al(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ol(Ad):a=Pd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function a_(n,t,e){let i=this.cache,s=t.length,r=al(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Cd,r[a])}function o_(n){switch(n){case 5126:return G0;case 35664:return H0;case 35665:return W0;case 35666:return X0;case 35674:return q0;case 35675:return $0;case 35676:return Y0;case 5124:case 35670:return j0;case 35667:case 35671:return Z0;case 35668:case 35672:return J0;case 35669:case 35673:return K0;case 5125:return Q0;case 36294:return t_;case 36295:return e_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return a_}}var $c=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=V0(e.type)}},Yc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=o_(e.type)}},jc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Wc=/(\w+)(\])?(\[|\.)?/g;function cd(n,t){n.seq.push(t),n.map[t.id]=t}function l_(n,t,e){let i=n.name,s=i.length;for(Wc.lastIndex=0;;){let r=Wc.exec(i),a=Wc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){cd(e,c===void 0?new $c(o,n,t):new Yc(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new jc(o),cd(e,u)),e=u}}}var qs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);l_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function hd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var c_=37297,h_=0;function u_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var ud=new Ft;function d_(n){qt._getMatrix(ud,qt.workingColorSpace,n);let t=`mat3( ${ud.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(n)){case ur:return[t,"LinearTransferOETF"];case Jt:return[t,"sRGBTransferOETF"];default:return Pt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function dd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+u_(n.getShaderSource(t),o)}else return r}function f_(n,t){let e=d_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var p_={[Ur]:"Linear",[Or]:"Reinhard",[Fr]:"Cineon",[Br]:"ACESFilmic",[ss]:"AgX",[zr]:"Neutral",[kr]:"Custom"};function m_(n,t){let e=p_[t];return e===void 0?(Pt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var il=new B;function g_(){qt.getLuminanceCoefficients(il);let n=il.x.toFixed(4),t=il.y.toFixed(4),e=il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function __(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zr).join(`
`)}function x_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function v_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Zr(n){return n!==""}function fd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var y_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zc(n){return n.replace(y_,M_)}function M_(n,t){let e=zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zc(e)}var S_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function md(n){return n.replace(S_,b_)}function b_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gd(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var T_={[is]:"SHADOWMAP_TYPE_PCF",[Gs]:"SHADOWMAP_TYPE_VSM"};function E_(n){return T_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var w_={[On]:"ENVMAP_MODE_REFRACTION"};function A_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":w_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var C_={[bc]:"ENVMAP_BLENDING_MULTIPLY",[Du]:"ENVMAP_BLENDING_MIX",[Nu]:"ENVMAP_BLENDING_ADD"};function R_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":C_[n.combine]||"ENVMAP_BLENDING_NONE"}function P_(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=E_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=A_(e),u=R_(e),d=__(e),m=x_(r),f=s.createProgram(),_,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Zr).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Zr).join(`
`),p.length>0&&(p+=`
`)):(_=[gd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zr).join(`
`),p=[gd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ji?"#define TONE_MAPPING":"",e.toneMapping!==ji?zt.tonemapping_pars_fragment:"",e.toneMapping!==ji?m_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,f_("linearToOutputTexel",e.outputColorSpace),g_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zr).join(`
`)),a=Zc(a),a=fd(a,e),a=pd(a,e),o=Zc(o),o=fd(o,e),o=pd(o,e),a=md(a),o=md(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===Uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+_+a,w=g+p+o,E=hd(s,s.VERTEX_SHADER,y),C=hd(s,s.FRAGMENT_SHADER,w);s.attachShader(f,E),s.attachShader(f,C),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function T(R){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(f)||"",N=s.getShaderInfoLog(E)||"",I=s.getShaderInfoLog(C)||"",O=F.trim(),V=N.trim(),X=I.trim(),H=!0,Q=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,f,E,C);else{let q=dd(s,E,"vertex"),K=dd(s,C,"fragment");Rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+q+`
`+K)}else O!==""?Pt("WebGLProgram: Program Info Log:",O):(V===""||X==="")&&(Q=!1);Q&&(R.diagnostics={runnable:H,programLog:O,vertexShader:{log:V,prefix:_},fragmentShader:{log:X,prefix:p}})}s.deleteShader(E),s.deleteShader(C),x=new qs(s,f),b=v_(s,f)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(f,c_)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=h_++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=E,this.fragmentShader=C,this}var I_=0,Jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Kc(t),e.set(t,i)),i}},Kc=class{constructor(t){this.id=I_++,this.code=t,this.usedTimes=0}};function L_(n){return n===Bn||n===qr||n===$r}function D_(n,t,e,i,s,r){let a=new Ns,o=new Jc,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return l.add(x),x===0?"uv":`uv${x}`}function f(x,b,L,R,F,N){let I=R.fog,O=F.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=t.get(x.envMap||V,X),Q=d[x.type],q=i.precision;x.precision!==null&&(q=i.getMaxPrecision(x.precision),q!==x.precision&&Pt("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let K=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,mt=K!==void 0?K.length:0,gt=0;O.morphAttributes.position!==void 0&&(gt=1),O.morphAttributes.normal!==void 0&&(gt=2),O.morphAttributes.color!==void 0&&(gt=3);let Ut,Z,_t,St;if(Q){let ft=Ki[Q];Ut=ft.vertexShader,Z=ft.fragmentShader}else{Ut=x.vertexShader,Z=x.fragmentShader;let ft=o.getVertexShaderStage(x),Gt=o.getFragmentShaderStage(x);o.update(x,ft,Gt),_t=ft.id,St=Gt.id}let Ct=n.getRenderTarget(),xt=n.state.buffers.depth.getReversed(),kt=F.isInstancedMesh===!0,Te=F.isBatchedMesh===!0,It=!!x.map,ie=!!x.matcap,fe=!!H,$t=fe&&H.isPMREMTexture===!0,Be=!!x.aoMap,ye=!!x.lightMap,gi=!!x.bumpMap&&x.wireframe===!1,pe=!!x.normalMap,wi=!!x.displacementMap,ke=!!x.emissiveMap,oi=!!x.metalnessMap,_i=!!x.roughnessMap,xi=x.anisotropy>0,U=x.clearcoat>0,vi=x.diffuseRoughness>0,me=x.dispersion>0,ge=x.retroreflectivity>0,ot=x.iridescence>0,Re=x.sheen>0,Lt=x.transmission>0,Bt=xi&&!!x.anisotropyMap,A=U&&!!x.clearcoatMap,M=U&&!!x.clearcoatNormalMap,k=U&&!!x.clearcoatRoughnessMap,tt=vi&&!!x.diffuseRoughnessMap,J=ot&&!!x.iridescenceMap,rt=ot&&!!x.iridescenceThicknessMap,lt=Re&&!!x.sheenColorMap,Y=Re&&!!x.sheenRoughnessMap,j=!!x.specularMap,at=!!x.specularColorMap,Mt=!!x.specularIntensityMap,P=Lt&&!!x.transmissionMap,$=Lt&&!!x.thicknessMap,et=!!x.gradientMap,st=!!x.alphaMap,ut=x.alphaTest>0,dt=!!x.alphaHash,Dt=!!x.extensions,it=ji;x.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(it=n.toneMapping);let Vt=$t?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,wt={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:Ut,fragmentShader:Z,defines:x.defines,customVertexShaderID:_t,customFragmentShaderID:St,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:Te,batchingColor:Te&&F._colorsTexture!==null,instancing:kt,instancingColor:kt&&F.instanceColor!==null,instancingMorph:kt&&F.morphTexture!==null,outputColorSpace:Ct===null?n.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:qt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:It,matcap:ie,envMap:fe,envMapMode:fe&&H.mapping,envMapPMREM:$t,envMapMaxLod:$t?Vt.length-1:null,envMapSize:$t?Vt[0].width:null,aoMap:Be,lightMap:ye,bumpMap:gi,normalMap:pe,displacementMap:wi,emissiveMap:ke,normalMapObjectSpace:pe&&x.normalMapType===Fu,normalMapTangentSpace:pe&&x.normalMapType===tl,packedNormalMap:pe&&x.normalMapType===tl&&L_(x.normalMap.format),metalnessMap:oi,roughnessMap:_i,anisotropy:xi,anisotropyMap:Bt,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:vi,diffuseRoughnessMap:tt,dispersion:me,retroreflection:ge,iridescence:ot,iridescenceMap:J,iridescenceThicknessMap:rt,sheen:Re,sheenColorMap:lt,sheenRoughnessMap:Y,specularMap:j,specularColorMap:at,specularIntensityMap:Mt,transmission:Lt,transmissionMap:P,thicknessMap:$,gradientMap:et,opaque:x.transparent===!1&&x.blending===Hs&&x.alphaToCoverage===!1,alphaMap:st,alphaTest:ut,alphaHash:dt,combine:x.combine,mapUv:It&&m(x.map.channel),aoMapUv:Be&&m(x.aoMap.channel),lightMapUv:ye&&m(x.lightMap.channel),bumpMapUv:gi&&m(x.bumpMap.channel),normalMapUv:pe&&m(x.normalMap.channel),displacementMapUv:wi&&m(x.displacementMap.channel),emissiveMapUv:ke&&m(x.emissiveMap.channel),metalnessMapUv:oi&&m(x.metalnessMap.channel),roughnessMapUv:_i&&m(x.roughnessMap.channel),anisotropyMapUv:Bt&&m(x.anisotropyMap.channel),clearcoatMapUv:A&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&m(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&m(x.diffuseRoughnessMap.channel),iridescenceMapUv:J&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:Y&&m(x.sheenRoughnessMap.channel),specularMapUv:j&&m(x.specularMap.channel),specularColorMapUv:at&&m(x.specularColorMap.channel),specularIntensityMapUv:Mt&&m(x.specularIntensityMap.channel),transmissionMapUv:P&&m(x.transmissionMap.channel),thicknessMapUv:$&&m(x.thicknessMap.channel),alphaMapUv:st&&m(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(pe||xi),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!O.attributes.uv&&(It||st),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&pe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:gt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(ft=>ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:it,decodeVideoTexture:It&&x.map.isVideoTexture===!0&&qt.getTransfer(x.map.colorSpace)===Jt,decodeVideoTextureEmissive:ke&&x.emissiveMap.isVideoTexture===!0&&qt.getTransfer(x.emissiveMap.colorSpace)===Jt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Yi,flipSided:x.side===Ge,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Dt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&x.extensions.multiDraw===!0||Te)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return wt.vertexUv1s=l.has(1),wt.vertexUv2s=l.has(2),wt.vertexUv3s=l.has(3),l.clear(),wt}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)b.push(L),b.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(p(b,x),g(b,x)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let b=d[x.type],L;if(b){let R=Ki[b];L=pn.clone(R.uniforms)}else L=x.uniforms;return L}function w(x,b){let L=h.get(b);return L!==void 0?++L.usedTimes:(L=new P_(n,b,x,s),c.push(L),h.set(b,L)),L}function E(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function C(x){o.remove(x)}function T(){o.dispose()}return{getParameters:f,getProgramCacheKey:_,getUniforms:y,acquireProgram:w,releaseProgram:E,releaseShaderCache:C,programs:c,dispose:T}}function N_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function U_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function _d(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function xd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function o(d,m,f,_,p,g){let y=n[t];return y===void 0?(y={id:d.id,object:d,geometry:m,material:f,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:g},n[t]=y):(y.id=d.id,y.object=d,y.geometry=m,y.material=f,y.materialVariant=a(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=p,y.group=g),t++,y}function l(d,m,f,_,p,g,y){y.reversedDepth===!0&&(p=-p);let w=o(d,m,f,_,p,g);f.transmission>0?i.push(w):f.transparent===!0?s.push(w):e.push(w)}function c(d,m,f,_,p,g){let y=o(d,m,f,_,p,g);f.transmission>0?i.unshift(y):f.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,m){e.length>1&&e.sort(d||U_),i.length>1&&i.sort(m||_d),s.length>1&&s.sort(m||_d)}function u(){for(let d=t,m=n.length;d<m;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function O_(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new xd,n.set(i,[a])):s>=r.length?(a=new xd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function F_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Ot};break;case"SpotLight":e={position:new B,direction:new B,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function B_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var k_=0;function z_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function V_(n){let t=new F_,e=B_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Qt,a=new Qt;function o(c){let h=0,u=0,d=0,m=0,f=0,_=0,p=0,g=0,y=0,w=0,E=0,C=0,T=0,x=0,b=0,L=0;c.sort(z_);for(let F=0,N=c.length;F<N;F++){let I=c[F],O=I.color,V=I.intensity,X=I.distance,H=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Bn?H=I.shadow.map.texture:H=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=O.r*V,u+=O.g*V,d+=O.b*V;else if(I.isSunLight){let Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,K=e.get(I);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[f]=K,i.sunShadowMap[f]=H;let mt=q.getViewportCount();for(let gt=0;gt<mt;gt++)i.sunShadowMatrix[_+gt]=q.getMatrix(gt),i.sunShadowCascade[_+gt]=q._cascadeData[gt];_+=mt,f++}i.sun[m]=Q,m++}else if(I.isDirectionalLight){let Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,K=e.get(I);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,i.directionalShadow[p]=K,i.directionalShadowMap[p]=H,i.directionalShadowMatrix[p]=I.shadow.matrix,C++}i.directional[p]=Q,p++}else if(I.isSpotLight){let Q=t.get(I);Q.position.setFromMatrixPosition(I.matrixWorld),Q.color.copy(O).multiplyScalar(V),Q.distance=X,Q.coneCos=Math.cos(I.angle),Q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Q.decay=I.decay,i.spot[y]=Q;let q=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,q.updateMatrices(I),I.castShadow&&L++),i.spotLightMatrix[y]=q.matrix,I.castShadow){let K=e.get(I);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,i.spotShadow[y]=K,i.spotShadowMap[y]=H,x++}y++}else if(I.isRectAreaLight){let Q=t.get(I);Q.color.copy(O).multiplyScalar(V),Q.halfWidth.set(I.width*.5,0,0),Q.halfHeight.set(0,I.height*.5,0),i.rectArea[w]=Q,w++}else if(I.isPointLight){let Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),Q.distance=I.distance,Q.decay=I.decay,I.castShadow){let q=I.shadow,K=e.get(I);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,K.shadowCameraNear=q.camera.near,K.shadowCameraFar=q.camera.far,i.pointShadow[g]=K,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=I.shadow.matrix,T++}i.point[g]=Q,g++}else if(I.isHemisphereLight){let Q=t.get(I);Q.skyColor.copy(I.color).multiplyScalar(V),Q.groundColor.copy(I.groundColor).multiplyScalar(V),i.hemi[E]=Q,E++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pt.LTC_FLOAT_1,i.rectAreaLTC2=pt.LTC_FLOAT_2):(i.rectAreaLTC1=pt.LTC_HALF_1,i.rectAreaLTC2=pt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.sunLength!==m||R.directionalLength!==p||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==w||R.hemiLength!==E||R.numSunShadows!==f||R.numDirectionalShadows!==C||R.numPointShadows!==T||R.numSpotShadows!==x||R.numSpotMaps!==b)&&(i.sun.length=m,i.directional.length=p,i.spot.length=y,i.rectArea.length=w,i.point.length=g,i.hemi.length=E,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-L,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=L,R.sunLength=m,R.directionalLength=p,R.pointLength=g,R.spotLength=y,R.rectAreaLength=w,R.hemiLength=E,R.numSunShadows=f,R.numDirectionalShadows=C,R.numPointShadows=T,R.numSpotShadows=x,R.numSpotMaps=b,i.version=k_++)}function l(c,h){let u=0,d=0,m=0,f=0,_=0,p=0,g=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let E=c[y];if(E.isSunLight){let C=i.sun[u];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(g),u++}else if(E.isDirectionalLight){let C=i.directional[d];C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),d++}else if(E.isSpotLight){let C=i.spot[f];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),f++}else if(E.isRectAreaLight){let C=i.rectArea[_];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(E.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(E.width*.5,0,0),C.halfHeight.set(0,E.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){let C=i.point[m];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(g),m++}else if(E.isHemisphereLight){let C=i.hemi[p];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function vd(n){let t=new V_(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function G_(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new vd(n),t.set(s,[o])):r>=a.length?(o=new vd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var H_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W_=`uniform sampler2D shadow_pass;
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
}`,X_=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],q_=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],yd=new Qt,jr=new B,Xc=new B;function $_(n,t,e){let i=new An,s=new yt,r=new yt,a=new ce,o=new eo,l=new io,c={},h=e.maxTextureSize,u={[Un]:Ge,[Ge]:Un,[Yi]:Yi},d=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:H_,fragmentShader:W_}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let f=new Ti;f.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Fe(f,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=is;let g=this.type;this.render=function(T,x,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===pu&&(Pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=is);let L=n.getRenderTarget(),R=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),N=n.state;N.setBlending(dn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let I=g!==this.type;I&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(V=>V.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,V=T.length;O<V;O++){let X=T[O],H=X.shadow;if(H===void 0){Pt("WebGLShadowMap:",X,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let Q=H.getFrameExtents();s.multiply(Q),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,H.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=q,H.map===null||I===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Gs){if(X.isPointLight){Pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Se(s.x,s.y,{format:Bn,type:ve,minFilter:_e,magFilter:_e,generateMipmaps:!1}),H.map.texture.name=X.name+".shadowMap",H.map.depthTexture=new un(s.x,s.y,Ke),H.map.depthTexture.name=X.name+".shadowMapDepth",H.map.depthTexture.format=Xi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=xe,H.map.depthTexture.magFilter=xe}else X.isPointLight?(H.map=new Jr(s.x),H.map.depthTexture=new yr(s.x,Oi)):(H.map=new Se(s.x,s.y),H.map.depthTexture=new un(s.x,s.y,Oi)),H.map.depthTexture.name=X.name+".shadowMap",H.map.depthTexture.format=Xi,this.type===is?(H.map.depthTexture.compareFunction=q?Dc:Lc,H.map.depthTexture.minFilter=_e,H.map.depthTexture.magFilter=_e):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=xe,H.map.depthTexture.magFilter=xe);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let K=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();X.isPointLight!==!0&&H.updateMatrices(X,b);let mt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let gt=0;gt<K;gt++){let Ut=H.getCamera(gt);if(X.isPointLight){let Z=H.camera,_t=H.matrix,St=X.distance||Z.far;St!==Z.far&&(Z.far=St,Z.updateProjectionMatrix()),jr.setFromMatrixPosition(X.matrixWorld),Z.position.copy(jr),Xc.copy(Z.position),Xc.add(X_[gt]),Z.up.copy(q_[gt]),Z.lookAt(Xc),Z.updateMatrixWorld(),_t.makeTranslation(-jr.x,-jr.y,-jr.z),yd.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),H._frustum.setFromProjectionMatrix(yd,Z.coordinateSystem,Z.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,gt),n.clear();else{gt===0&&(n.setRenderTarget(H.map),n.clear());let Z=H.getViewport(gt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),N.viewport(a)}i=H.getFrustum(gt),E(x,b,Ut,X,mt,this.type)}H.isPointLightShadow!==!0&&this.type===Gs&&y(H,b),H.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(L,R,F)};function y(T,x){let b=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null?T.mapPass=new Se(s.x,s.y,{format:Bn,type:ve}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,b,d,_,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,b,m,_,null)}function w(T,x,b,L){let R=null,F=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)R=F;else if(R=b.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=R.uuid,I=x.uuid,O=c[N];O===void 0&&(O={},c[N]=O);let V=O[I];V===void 0&&(V=R.clone(),O[I]=V,x.addEventListener("dispose",C)),R=V}if(R.visible=x.visible,R.wireframe=x.wireframe,L===Gs?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=n.properties.get(R);N.light=b}return R}function E(T,x,b,L,R,F){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&F===Gs)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let O=t.update(T),V=T.material;if(Array.isArray(V)){let X=O.groups;for(let H=0,Q=X.length;H<Q;H++){let q=X[H],K=V[q.materialIndex];if(K&&K.visible){let mt=w(T,K,L,F);T.onBeforeShadow(n,T,x,b,O,mt,q),n.renderBufferDirect(b,null,O,mt,T,q),T.onAfterShadow(n,T,x,b,O,mt,q)}}}else if(V.visible){let X=w(T,V,L,F);T.onBeforeShadow(n,T,x,b,O,X,null),n.renderBufferDirect(b,null,O,X,T,null),T.onAfterShadow(n,T,x,b,O,X,null)}}let I=T.children;for(let O=0,V=I.length;O<V;O++)E(I[O],x,b,L,R,F)}function C(T){T.target.removeEventListener("dispose",C);for(let b in c){let L=c[b],R=T.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function Y_(n,t){function e(){let P=!1,$=new ce,et=null,st=new ce(0,0,0,0);return{setMask:function(ut){et!==ut&&!P&&(n.colorMask(ut,ut,ut,ut),et=ut)},setLocked:function(ut){P=ut},setClear:function(ut,dt,Dt,it,Vt){Vt===!0&&(ut*=it,dt*=it,Dt*=it),$.set(ut,dt,Dt,it),st.equals($)===!1&&(n.clearColor(ut,dt,Dt,it),st.copy($))},reset:function(){P=!1,et=null,st.set(-1,0,0,0)}}}function i(){let P=!1,$=!1,et=null,st=null,ut=null;return{setReversed:function(dt){if($!==dt){let Dt=t.get("EXT_clip_control");dt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),$=dt;let it=ut;ut=null,this.setClear(it)}},getReversed:function(){return $},setTest:function(dt){dt?xt(n.DEPTH_TEST):kt(n.DEPTH_TEST)},setMask:function(dt){et!==dt&&!P&&(n.depthMask(dt),et=dt)},setFunc:function(dt){if($&&(dt=Yu[dt]),st!==dt){switch(dt){case Ga:n.depthFunc(n.NEVER);break;case Ha:n.depthFunc(n.ALWAYS);break;case Wa:n.depthFunc(n.LESS);break;case Cs:n.depthFunc(n.LEQUAL);break;case Xa:n.depthFunc(n.EQUAL);break;case qa:n.depthFunc(n.GEQUAL);break;case $a:n.depthFunc(n.GREATER);break;case Ya:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}st=dt}},setLocked:function(dt){P=dt},setClear:function(dt){ut!==dt&&(ut=dt,$&&(dt=1-dt),n.clearDepth(dt))},reset:function(){P=!1,et=null,st=null,ut=null,$=!1}}}function s(){let P=!1,$=null,et=null,st=null,ut=null,dt=null,Dt=null,it=null,Vt=null;return{setTest:function(wt){P||(wt?xt(n.STENCIL_TEST):kt(n.STENCIL_TEST))},setMask:function(wt){$!==wt&&!P&&(n.stencilMask(wt),$=wt)},setFunc:function(wt,ft,Gt){(et!==wt||st!==ft||ut!==Gt)&&(n.stencilFunc(wt,ft,Gt),et=wt,st=ft,ut=Gt)},setOp:function(wt,ft,Gt){(dt!==wt||Dt!==ft||it!==Gt)&&(n.stencilOp(wt,ft,Gt),dt=wt,Dt=ft,it=Gt)},setLocked:function(wt){P=wt},setClear:function(wt){Vt!==wt&&(n.clearStencil(wt),Vt=wt)},reset:function(){P=!1,$=null,et=null,st=null,ut=null,dt=null,Dt=null,it=null,Vt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},m=new WeakMap,f=[],_=null,p=!1,g=null,y=null,w=null,E=null,C=null,T=null,x=null,b=new Ot(0,0,0),L=0,R=!1,F=null,N=null,I=null,O=null,V=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Q=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=Q>=1):q.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=Q>=2);let K=null,mt={},gt=n.getParameter(n.SCISSOR_BOX),Ut=n.getParameter(n.VIEWPORT),Z=new ce().fromArray(gt),_t=new ce().fromArray(Ut);function St(P,$,et,st){let ut=new Uint8Array(4),dt=n.createTexture();n.bindTexture(P,dt),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Dt=0;Dt<et;Dt++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,st,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D($+Dt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return dt}let Ct={};Ct[n.TEXTURE_2D]=St(n.TEXTURE_2D,n.TEXTURE_2D,1),Ct[n.TEXTURE_CUBE_MAP]=St(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[n.TEXTURE_2D_ARRAY]=St(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ct[n.TEXTURE_3D]=St(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(n.DEPTH_TEST),a.setFunc(Cs),pe(!1),wi(xc),xt(n.CULL_FACE),ye(dn);function xt(P){h[P]!==!0&&(n.enable(P),h[P]=!0)}function kt(P){h[P]!==!1&&(n.disable(P),h[P]=!1)}function Te(P,$){return P===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===$&&d[n.READ_FRAMEBUFFER]===$?!1:(n.bindFramebuffer(n.FRAMEBUFFER,$),d[n.DRAW_FRAMEBUFFER]=$,d[n.READ_FRAMEBUFFER]=$,!0):d[P]===$?!1:(n.bindFramebuffer(P,$),d[P]=$,!0)}function It(P){return P===n.FRAMEBUFFER&&(P=n.DRAW_FRAMEBUFFER),d[P]||null}function ie(P,$){let et=f,st=!1;if(P){et=m.get($),et===void 0&&(et=[],m.set($,et));let ut=P.textures;if(et.length!==ut.length||et[0]!==n.COLOR_ATTACHMENT0){for(let dt=0,Dt=ut.length;dt<Dt;dt++)et[dt]=n.COLOR_ATTACHMENT0+dt;et.length=ut.length,st=!0}}else et[0]!==n.BACK&&(et[0]=n.BACK,st=!0);st&&n.drawBuffers(et)}function fe(P){return _!==P?(n.useProgram(P),_=P,!0):!1}let $t={[ns]:n.FUNC_ADD,[gu]:n.FUNC_SUBTRACT,[_u]:n.FUNC_REVERSE_SUBTRACT};$t[xu]=n.MIN,$t[vu]=n.MAX;let Be={[yu]:n.ZERO,[Mu]:n.ONE,[Su]:n.SRC_COLOR,[Mc]:n.SRC_ALPHA,[Cu]:n.SRC_ALPHA_SATURATE,[wu]:n.DST_COLOR,[Tu]:n.DST_ALPHA,[bu]:n.ONE_MINUS_SRC_COLOR,[Sc]:n.ONE_MINUS_SRC_ALPHA,[Au]:n.ONE_MINUS_DST_COLOR,[Eu]:n.ONE_MINUS_DST_ALPHA,[Ru]:n.CONSTANT_COLOR,[Pu]:n.ONE_MINUS_CONSTANT_COLOR,[Iu]:n.CONSTANT_ALPHA,[Lu]:n.ONE_MINUS_CONSTANT_ALPHA};function ye(P,$,et,st,ut,dt,Dt,it,Vt,wt){if(P===dn){p===!0&&(kt(n.BLEND),p=!1);return}if(p===!1&&(xt(n.BLEND),p=!0),P!==mu){if(P!==g||wt!==R){if((y!==ns||C!==ns)&&(n.blendEquation(n.FUNC_ADD),y=ns,C=ns),wt)switch(P){case Hs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nr:n.blendFunc(n.ONE,n.ONE);break;case vc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Rt("WebGLState: Invalid blending: ",P);break}else switch(P){case Hs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case vc:Rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yc:Rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Rt("WebGLState: Invalid blending: ",P);break}w=null,E=null,T=null,x=null,b.set(0,0,0),L=0,g=P,R=wt}return}ut=ut||$,dt=dt||et,Dt=Dt||st,($!==y||ut!==C)&&(n.blendEquationSeparate($t[$],$t[ut]),y=$,C=ut),(et!==w||st!==E||dt!==T||Dt!==x)&&(n.blendFuncSeparate(Be[et],Be[st],Be[dt],Be[Dt]),w=et,E=st,T=dt,x=Dt),(it.equals(b)===!1||Vt!==L)&&(n.blendColor(it.r,it.g,it.b,Vt),b.copy(it),L=Vt),g=P,R=!1}function gi(P,$){P.side===Yi?kt(n.CULL_FACE):xt(n.CULL_FACE);let et=P.side===Ge;$&&(et=!et),pe(et),P.blending===Hs&&P.transparent===!1?ye(dn):ye(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let st=P.stencilWrite;o.setTest(st),st&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),oi(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?xt(n.SAMPLE_ALPHA_TO_COVERAGE):kt(n.SAMPLE_ALPHA_TO_COVERAGE)}function pe(P){F!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),F=P)}function wi(P){P!==du?(xt(n.CULL_FACE),P!==N&&(P===xc?n.cullFace(n.BACK):P===fu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):kt(n.CULL_FACE),N=P}function ke(P){P!==I&&(H&&n.lineWidth(P),I=P)}function oi(P,$,et){P?(xt(n.POLYGON_OFFSET_FILL),(O!==$||V!==et)&&(O=$,V=et,a.getReversed()&&($=-$,et=-et),n.polygonOffset($,et))):kt(n.POLYGON_OFFSET_FILL)}function _i(P){P?xt(n.SCISSOR_TEST):kt(n.SCISSOR_TEST)}function xi(P){P===void 0&&(P=n.TEXTURE0+X-1),K!==P&&(n.activeTexture(P),K=P)}function U(P,$,et){et===void 0&&(K===null?et=n.TEXTURE0+X-1:et=K);let st=mt[et];st===void 0&&(st={type:void 0,texture:void 0},mt[et]=st),(st.type!==P||st.texture!==$)&&(K!==et&&(n.activeTexture(et),K=et),n.bindTexture(P,$||Ct[P]),st.type=P,st.texture=$)}function vi(){let P=mt[K];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function me(){try{n.compressedTexImage2D(...arguments)}catch(P){Rt("WebGLState:",P)}}function ge(){try{n.compressedTexImage3D(...arguments)}catch(P){Rt("WebGLState:",P)}}function ot(){try{n.texSubImage2D(...arguments)}catch(P){Rt("WebGLState:",P)}}function Re(){try{n.texSubImage3D(...arguments)}catch(P){Rt("WebGLState:",P)}}function Lt(){try{n.compressedTexSubImage2D(...arguments)}catch(P){Rt("WebGLState:",P)}}function Bt(){try{n.compressedTexSubImage3D(...arguments)}catch(P){Rt("WebGLState:",P)}}function A(){try{n.texStorage2D(...arguments)}catch(P){Rt("WebGLState:",P)}}function M(){try{n.texStorage3D(...arguments)}catch(P){Rt("WebGLState:",P)}}function k(){try{n.texImage2D(...arguments)}catch(P){Rt("WebGLState:",P)}}function tt(){try{n.texImage3D(...arguments)}catch(P){Rt("WebGLState:",P)}}function J(P){return u[P]!==void 0?u[P]:n.getParameter(P)}function rt(P,$){u[P]!==$&&(n.pixelStorei(P,$),u[P]=$)}function lt(P){Z.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),Z.copy(P))}function Y(P){_t.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),_t.copy(P))}function j(P,$){let et=c.get($);et===void 0&&(et=new WeakMap,c.set($,et));let st=et.get(P);st===void 0&&(st=n.getUniformBlockIndex($,P.name),n.uniformBlockBinding($,st,st),et.set(P,st))}function at(P,$,et){let ut=c.get($).get(P);l[ut]!==et&&(n.bindBufferBase(n.UNIFORM_BUFFER,ut,et),l[ut]=et)}function Mt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,mt={},d={},l={},m=new WeakMap,f=[],_=null,p=!1,g=null,y=null,w=null,E=null,C=null,T=null,x=null,b=new Ot(0,0,0),L=0,R=!1,F=null,N=null,I=null,O=null,V=null,Z.set(0,0,n.canvas.width,n.canvas.height),_t.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:kt,bindFramebuffer:Te,getBoundFramebuffer:It,drawBuffers:ie,useProgram:fe,setBlending:ye,setMaterial:gi,setFlipSided:pe,setCullFace:wi,setLineWidth:ke,setPolygonOffset:oi,setScissorTest:_i,activeTexture:xi,bindTexture:U,unbindTexture:vi,compressedTexImage2D:me,compressedTexImage3D:ge,texImage2D:k,texImage3D:tt,pixelStorei:rt,getParameter:J,updateUBOMapping:j,uniformBlockBinding:at,texStorage2D:A,texStorage3D:M,texSubImage2D:ot,texSubImage3D:Re,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Bt,scissor:lt,viewport:Y,reset:Mt}}function j_(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,h=new WeakMap,u=new Set,d,m=new WeakMap,f=new Set,_=new FinalizationRegistry(A=>f.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return p?new OffscreenCanvas(A,M):Ps("canvas")}function y(A,M,k){let tt=1,J=Bt(A);if((J.width>k||J.height>k)&&(tt=k/Math.max(J.width,J.height)),tt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let rt=Math.floor(tt*J.width),lt=Math.floor(tt*J.height);d===void 0&&(d=g(rt,lt));let Y=M?g(rt,lt):d;return Y.width=rt,Y.height=lt,Y.getContext("2d").drawImage(A,0,0,rt,lt),Pt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+rt+"x"+lt+")."),Y}else return"data"in A&&Pt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),A;return A}function w(A){return A.type===Ke&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function E(A){n.generateMipmap(A)}function C(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(A,M,k,tt,J,rt=!1){if(A!==null){if(n[A]!==void 0)return n[A];Pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let lt;tt&&(lt=t.get("EXT_texture_norm16"),lt||Pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=M;if(M===n.RED&&(k===n.FLOAT&&(Y=n.R32F),k===n.HALF_FLOAT&&(Y=n.R16F),k===n.UNSIGNED_BYTE&&(Y=n.R8),k===n.UNSIGNED_SHORT&&lt&&(Y=lt.R16_EXT),k===n.SHORT&&lt&&(Y=lt.R16_SNORM_EXT)),M===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.R8UI),k===n.UNSIGNED_SHORT&&(Y=n.R16UI),k===n.UNSIGNED_INT&&(Y=n.R32UI),k===n.BYTE&&(Y=n.R8I),k===n.SHORT&&(Y=n.R16I),k===n.INT&&(Y=n.R32I)),M===n.RG&&(k===n.FLOAT&&(Y=n.RG32F),k===n.HALF_FLOAT&&(Y=n.RG16F),k===n.UNSIGNED_BYTE&&(Y=n.RG8),k===n.UNSIGNED_SHORT&&lt&&(Y=lt.RG16_EXT),k===n.SHORT&&lt&&(Y=lt.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RG8UI),k===n.UNSIGNED_SHORT&&(Y=n.RG16UI),k===n.UNSIGNED_INT&&(Y=n.RG32UI),k===n.BYTE&&(Y=n.RG8I),k===n.SHORT&&(Y=n.RG16I),k===n.INT&&(Y=n.RG32I)),M===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),k===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),k===n.UNSIGNED_INT&&(Y=n.RGB32UI),k===n.BYTE&&(Y=n.RGB8I),k===n.SHORT&&(Y=n.RGB16I),k===n.INT&&(Y=n.RGB32I)),M===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),k===n.UNSIGNED_INT&&(Y=n.RGBA32UI),k===n.BYTE&&(Y=n.RGBA8I),k===n.SHORT&&(Y=n.RGBA16I),k===n.INT&&(Y=n.RGBA32I)),M===n.RGB&&(k===n.UNSIGNED_SHORT&&lt&&(Y=lt.RGB16_EXT),k===n.SHORT&&lt&&(Y=lt.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),M===n.RGBA){let j=rt?ur:qt.getTransfer(J);k===n.FLOAT&&(Y=n.RGBA32F),k===n.HALF_FLOAT&&(Y=n.RGBA16F),k===n.UNSIGNED_BYTE&&(Y=j===Jt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&lt&&(Y=lt.RGBA16_EXT),k===n.SHORT&&lt&&(Y=lt.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function x(A,M){let k;return A?M===null||M===Oi||M===as?k=n.DEPTH24_STENCIL8:M===Ke?k=n.DEPTH32F_STENCIL8:M===Ws&&(k=n.DEPTH24_STENCIL8,Pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Oi||M===as?k=n.DEPTH_COMPONENT24:M===Ke?k=n.DEPTH_COMPONENT32F:M===Ws&&(k=n.DEPTH_COMPONENT16),k}function b(A,M){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==xe&&A.minFilter!==_e?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function L(A){let M=new WeakRef(A);i.get(A).__ref=M,f.add(M),_.register(A,M,M)}function R(A){let M=i.get(A).__ref;M!==void 0&&(f.delete(M),_.unregister(M))}function F(A){I(A.target)}function N(A){O(A.target)}function I(A){A.removeEventListener("dispose",F),R(A),X(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function O(A){A.removeEventListener("dispose",N),R(A),Q(A)}function V(){for(let A of f){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?O(M):I(M))}f.clear(),u.clear()}function X(A){let M=i.get(A);if(M.__webglInit===void 0)return;let k=A.source,tt=m.get(k);if(tt){let J=tt[M.__cacheKey];J.usedTimes--,J.usedTimes===0&&H(A),Object.keys(tt).length===0&&m.delete(k)}i.remove(A)}function H(A){let M=i.get(A);n.deleteTexture(M.__webglTexture);let k=A.source,tt=m.get(k);delete tt[M.__cacheKey],a.memory.textures--}function Q(A){let M=i.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let k=A.depthTexture;if(k&&k.renderTarget===A&&I(k),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let rt=0;rt<M.__webglFramebuffer[J].length;rt++)n.deleteFramebuffer(M.__webglFramebuffer[J][rt]);else n.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)n.deleteFramebuffer(M.__webglFramebuffer[J]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let tt=A.textures;for(let J=0,rt=tt.length;J<rt;J++){let lt=i.get(tt[J]);lt.__webglTexture&&(n.deleteTexture(lt.__webglTexture),a.memory.textures--),i.remove(tt[J])}i.remove(A)}let q=0;function K(){q=0}function mt(){return q}function gt(A){q=A}function Ut(){let A=q;return A>=s.maxTextures&&Pt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,A}function Z(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function _t(A,M){let k=i.get(A);if(A.isVideoTexture&&Re(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let tt=A.image;if(tt===null)Pt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Pt("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(k,A,M);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+M)}function St(A,M){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){ye(k,A,M);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+M)}function Ct(A,M){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){ye(k,A,M);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+M)}function xt(A,M){let k=i.get(A);if(A.version>0&&k.__version!==A.version){gi(k,A,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+M)}let kt={[Jn]:n.REPEAT,[Si]:n.CLAMP_TO_EDGE,[ja]:n.MIRRORED_REPEAT},Te={[xe]:n.NEAREST,[go]:n.NEAREST_MIPMAP_NEAREST,[Ec]:n.NEAREST_MIPMAP_LINEAR,[_e]:n.LINEAR,[Uu]:n.LINEAR_MIPMAP_NEAREST,[Fn]:n.LINEAR_MIPMAP_LINEAR},It={[ku]:n.NEVER,[Nc]:n.ALWAYS,[zu]:n.LESS,[Lc]:n.LEQUAL,[Vu]:n.EQUAL,[Dc]:n.GEQUAL,[Gu]:n.GREATER,[Hu]:n.NOTEQUAL};function ie(A,M){let k=M.magFilter,tt=M.minFilter;if(M.type===Ke&&M.format!==Xi&&M.format!==Zi&&t.has("OES_texture_float_linear")===!1&&((k!==xe||tt!==xe&&tt!==go)&&Hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=xe,tt=tt!==xe&&tt!==_e&&M.mipmaps.length>0?go:xe),n.texParameteri(A,n.TEXTURE_WRAP_S,kt[M.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,kt[M.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,kt[M.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Te[k]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Te[tt]),M.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,It[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===xe||M.minFilter!==Ec&&M.minFilter!==Fn||M.type===Ke&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function fe(A,M){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",F),L(M));let tt=M.source,J=m.get(tt);J===void 0&&(J={},m.set(tt,J));let rt=Z(M);if(rt!==A.__cacheKey){J[rt]===void 0&&(J[rt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),J[rt].usedTimes++;let lt=J[A.__cacheKey];lt!==void 0&&(J[A.__cacheKey].usedTimes--,lt.usedTimes===0&&H(M)),A.__cacheKey=rt,A.__webglTexture=J[rt].texture}return k}function $t(A,M,k){return Math.floor(Math.floor(A/k)/M)}function Be(A,M,k,tt){let rt=A.updateRanges;if(rt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,k,tt,M.data);else{rt.sort((Mt,P)=>Mt.start-P.start);let lt=0;for(let Mt=1;Mt<rt.length;Mt++){let P=rt[lt],$=rt[Mt],et=P.start+P.count,st=$t($.start,M.width,4),ut=$t(P.start,M.width,4);$.start<=et+1&&st===ut&&$t($.start+$.count-1,M.width,4)===st?P.count=Math.max(P.count,$.start+$.count-P.start):(++lt,rt[lt]=$)}rt.length=lt+1;let Y=e.getParameter(n.UNPACK_ROW_LENGTH),j=e.getParameter(n.UNPACK_SKIP_PIXELS),at=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let Mt=0,P=rt.length;Mt<P;Mt++){let $=rt[Mt],et=Math.floor($.start/4),st=Math.ceil($.count/4),ut=et%M.width,dt=Math.floor(et/M.width),Dt=st,it=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(n.UNPACK_SKIP_ROWS,dt),e.texSubImage2D(n.TEXTURE_2D,0,ut,dt,Dt,it,k,tt,M.data)}A.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Y),e.pixelStorei(n.UNPACK_SKIP_PIXELS,j),e.pixelStorei(n.UNPACK_SKIP_ROWS,at)}}function ye(A,M,k){let tt=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(tt=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(tt=n.TEXTURE_3D);let J=fe(A,M),rt=M.source;e.bindTexture(tt,A.__webglTexture,n.TEXTURE0+k);let lt=i.get(rt);if(rt.version!==lt.__version||J===!0){if(e.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let it=qt.getPrimaries(qt.workingColorSpace),Vt=M.colorSpace===Bi?null:qt.getPrimaries(M.colorSpace),wt=M.colorSpace===Bi||it===Vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt)}e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let j=y(M.image,!1,s.maxTextureSize);j=Lt(M,j);let at=r.convert(M.format,M.colorSpace),Mt=r.convert(M.type),P=T(M.internalFormat,at,Mt,M.normalized,M.colorSpace,M.isVideoTexture);ie(tt,M);let $,et=M.mipmaps,st=M.isVideoTexture!==!0,ut=lt.__version===void 0||J===!0,dt=rt.dataReady,Dt=b(M,j);if(M.isDepthTexture)P=x(M.format===Zi,M.type),ut&&(st?e.texStorage2D(n.TEXTURE_2D,1,P,j.width,j.height):e.texImage2D(n.TEXTURE_2D,0,P,j.width,j.height,0,at,Mt,null));else if(M.isDataTexture)if(et.length>0){st&&ut&&e.texStorage2D(n.TEXTURE_2D,Dt,P,et[0].width,et[0].height);for(let it=0,Vt=et.length;it<Vt;it++)$=et[it],st?dt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,$.width,$.height,at,Mt,$.data):e.texImage2D(n.TEXTURE_2D,it,P,$.width,$.height,0,at,Mt,$.data);M.generateMipmaps=!1}else st?(ut&&e.texStorage2D(n.TEXTURE_2D,Dt,P,j.width,j.height),dt&&Be(M,j,at,Mt)):e.texImage2D(n.TEXTURE_2D,0,P,j.width,j.height,0,at,Mt,j.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){st&&ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,P,et[0].width,et[0].height,j.depth);for(let it=0,Vt=et.length;it<Vt;it++)if($=et[it],M.format!==Fi)if(at!==null)if(st){if(dt)if(M.layerUpdates.size>0){let wt=Hc($.width,$.height,M.format,M.type);for(let ft of M.layerUpdates){let Gt=$.data.subarray(ft*wt/$.data.BYTES_PER_ELEMENT,(ft+1)*wt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,ft,$.width,$.height,1,at,Gt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,$.width,$.height,j.depth,at,$.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,it,P,$.width,$.height,j.depth,0,$.data,0,0);else Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?dt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,$.width,$.height,j.depth,at,Mt,$.data):e.texImage3D(n.TEXTURE_2D_ARRAY,it,P,$.width,$.height,j.depth,0,at,Mt,$.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{st&&ut&&e.texStorage2D(n.TEXTURE_2D,Dt,P,et[0].width,et[0].height);for(let it=0,Vt=et.length;it<Vt;it++)$=et[it],M.format!==Fi?at!==null?st?dt&&e.compressedTexSubImage2D(n.TEXTURE_2D,it,0,0,$.width,$.height,at,$.data):e.compressedTexImage2D(n.TEXTURE_2D,it,P,$.width,$.height,0,$.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?dt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,$.width,$.height,at,Mt,$.data):e.texImage2D(n.TEXTURE_2D,it,P,$.width,$.height,0,at,Mt,$.data)}else if(M.isDataArrayTexture)if(st){if(ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,P,j.width,j.height,j.depth),dt)if(M.layerUpdates.size>0){let it=Hc(j.width,j.height,M.format,M.type);for(let Vt of M.layerUpdates){let wt=j.data.subarray(Vt*it/j.data.BYTES_PER_ELEMENT,(Vt+1)*it/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Vt,j.width,j.height,1,at,Mt,wt)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,at,Mt,j.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,P,j.width,j.height,j.depth,0,at,Mt,j.data);else if(M.isData3DTexture)st?(ut&&e.texStorage3D(n.TEXTURE_3D,Dt,P,j.width,j.height,j.depth),dt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,at,Mt,j.data)):e.texImage3D(n.TEXTURE_3D,0,P,j.width,j.height,j.depth,0,at,Mt,j.data);else if(M.isFramebufferTexture){if(ut)if(st)e.texStorage2D(n.TEXTURE_2D,Dt,P,j.width,j.height);else{let it=j.width,Vt=j.height;for(let wt=0;wt<Dt;wt++)e.texImage2D(n.TEXTURE_2D,wt,P,it,Vt,0,at,Mt,null),it>>=1,Vt>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let it=n.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==it){it.appendChild(j),u.add(M),it.onpaint=Gt=>{let Ee=Gt.changedElements;for(let Ai of u)Ee.includes(Ai.image)&&(Ai.needsUpdate=!0)},it.requestPaint();return}let Vt;try{Vt=it.getElementImageDefaultSize(j)}catch(Gt){if(Gt.name!=="InvalidStateError")throw Gt;it.requestPaint();return}let wt=Math.ceil(Vt.width),ft=Math.ceil(Vt.height);if(wt===0||ft===0)return;(ut||A.__width!==wt||A.__height!==ft)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,wt,ft,0,n.RGBA,n.UNSIGNED_BYTE,null),A.__width=wt,A.__height=ft),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,j,{width:wt,height:ft}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(et.length>0){if(st&&ut){let it=Bt(et[0]);e.texStorage2D(n.TEXTURE_2D,Dt,P,it.width,it.height)}for(let it=0,Vt=et.length;it<Vt;it++)$=et[it],st?dt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,at,Mt,$):e.texImage2D(n.TEXTURE_2D,it,P,at,Mt,$);M.generateMipmaps=!1}else if(st){if(ut){let it=Bt(j);e.texStorage2D(n.TEXTURE_2D,Dt,P,it.width,it.height)}dt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,at,Mt,j)}else e.texImage2D(n.TEXTURE_2D,0,P,at,Mt,j);w(M)&&M.mipmapsAutoUpdate===!0&&E(tt),lt.__version=rt.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function gi(A,M,k){if(M.image.length!==6)return;let tt=fe(A,M),J=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+k);let rt=i.get(J);if(J.version!==rt.__version||tt===!0){e.activeTexture(n.TEXTURE0+k);let lt=qt.getPrimaries(qt.workingColorSpace),Y=M.colorSpace===Bi?null:qt.getPrimaries(M.colorSpace),j=M.colorSpace===Bi||lt===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let at=M.isCompressedTexture||M.image[0].isCompressedTexture,Mt=M.image[0]&&M.image[0].isDataTexture,P=[];for(let ft=0;ft<6;ft++)!at&&!Mt?P[ft]=y(M.image[ft],!0,s.maxCubemapSize):P[ft]=Mt?M.image[ft].image:M.image[ft],P[ft]=Lt(M,P[ft]);let $=P[0],et=r.convert(M.format,M.colorSpace),st=r.convert(M.type),ut=T(M.internalFormat,et,st,M.normalized,M.colorSpace),dt=M.isVideoTexture!==!0,Dt=rt.__version===void 0||tt===!0,it=J.dataReady,Vt=b(M,$);ie(n.TEXTURE_CUBE_MAP,M);let wt;if(M.isDepthTexture){if(ut=x(M.format===Zi,M.type),Dt)if(dt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ut,$.width,$.height);else for(let ft=0;ft<6;ft++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ut,$.width,$.height,0,et,st,null)}else if(at){dt&&Dt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Vt,ut,$.width,$.height);for(let ft=0;ft<6;ft++){wt=P[ft].mipmaps;for(let Gt=0;Gt<wt.length;Gt++){let Ee=wt[Gt];M.format!==Fi?et!==null?dt?it&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt,0,0,Ee.width,Ee.height,et,Ee.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt,ut,Ee.width,Ee.height,0,Ee.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt,0,0,Ee.width,Ee.height,et,st,Ee.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt,ut,Ee.width,Ee.height,0,et,st,Ee.data)}}}else{if(wt=M.mipmaps,dt&&Dt){wt.length>0&&Vt++;let ft=Bt(P[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Vt,ut,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(Mt){dt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,P[ft].width,P[ft].height,et,st,P[ft].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ut,P[ft].width,P[ft].height,0,et,st,P[ft].data);for(let Gt=0;Gt<wt.length;Gt++){let Ai=wt[Gt].image[ft].image;dt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt+1,0,0,Ai.width,Ai.height,et,st,Ai.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt+1,ut,Ai.width,Ai.height,0,et,st,Ai.data)}}else{dt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,et,st,P[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ut,et,st,P[ft]);for(let Gt=0;Gt<wt.length;Gt++){let Ee=wt[Gt];dt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt+1,0,0,et,st,Ee.image[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt+1,ut,et,st,Ee.image[ft])}}}w(M)&&M.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),rt.__version=J.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function pe(A,M,k,tt,J,rt){let lt=r.convert(k.format,k.colorSpace),Y=r.convert(k.type),j=T(k.internalFormat,lt,Y,k.normalized,k.colorSpace),at=i.get(M),Mt=i.get(k);if(Mt.__renderTarget=M,!at.__hasExternalTextures){let P=Math.max(1,M.width>>rt),$=Math.max(1,M.height>>rt);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?e.texImage3D(J,rt,j,P,$,M.depth,0,lt,Y,null):e.texImage2D(J,rt,j,P,$,0,lt,Y,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),ot(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,tt,J,Mt.__webglTexture,0,ge(M)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,tt,J,Mt.__webglTexture,rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function wi(A,M,k){if(n.bindRenderbuffer(n.RENDERBUFFER,A),M.depthBuffer){let tt=M.depthTexture,J=tt&&tt.isDepthTexture?tt.type:null,rt=x(M.stencilBuffer,J),lt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ot(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge(M),rt,M.width,M.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge(M),rt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,rt,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,A)}else{let tt=M.textures;for(let J=0;J<tt.length;J++){let rt=tt[J],lt=r.convert(rt.format,rt.colorSpace),Y=r.convert(rt.type),j=T(rt.internalFormat,lt,Y,rt.normalized,rt.colorSpace);ot(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge(M),j,M.width,M.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge(M),j,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,j,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ke(A,M,k){let tt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(M.depthTexture);J.__renderTarget=M;let rt=tt?M.depthTexture.image[0]:M.depthTexture.image;(!J.__webglTexture||rt.width!==M.width||rt.height!==M.height)&&(rt.width=M.width,rt.height=M.height,M.depthTexture.needsUpdate=!0),tt?xt(M.depthTexture,0):_t(M.depthTexture,0);let lt=J.__webglTexture,Y=ge(M),j=tt?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,at=M.depthTexture.format===Zi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===Xi)ot(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,j,lt,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,at,j,lt,0);else if(M.depthTexture.format===Zi)ot(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,j,lt,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,at,j,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oi(A){let M=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let tt=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),tt){let J=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,tt.removeEventListener("dispose",J)};tt.addEventListener("dispose",J),M.__depthDisposeCallback=J}M.__boundDepthTexture=tt}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let tt=0;tt<6;tt++)ke(M.__webglFramebuffer[tt],A,tt);else A.texture.mipmaps.length>0?ke(M.__webglFramebuffer[0],A,0):ke(M.__webglFramebuffer,A,0);else if(k){M.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[tt]),M.__webglDepthbuffer[tt]===void 0)M.__webglDepthbuffer[tt]=n.createRenderbuffer(),wi(M.__webglDepthbuffer[tt],A,!1);else{let J=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=M.__webglDepthbuffer[tt];n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,rt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),wi(M.__webglDepthbuffer,A,!1);else{let J=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function _i(A,M,k){let tt=i.get(A);M!==void 0&&pe(tt.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&oi(A)}function xi(A){let M=A.texture,k=i.get(A),tt=i.get(M);A.addEventListener("dispose",N),L(A);let J=A.textures,rt=A.isWebGLCubeRenderTarget===!0,lt=J.length>1;if(lt||(tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture()),tt.__version=M.version,a.memory.textures++),rt){k.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0){k.__webglFramebuffer[Y]=[];for(let j=0;j<M.mipmaps.length;j++)k.__webglFramebuffer[Y][j]=n.createFramebuffer()}else k.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let Y=0;Y<M.mipmaps.length;Y++)k.__webglFramebuffer[Y]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(lt)for(let Y=0,j=J.length;Y<j;Y++){let at=i.get(J[Y]);at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&ot(A)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Y=0;Y<J.length;Y++){let j=J[Y];k.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[Y]);let at=r.convert(j.format,j.colorSpace),Mt=r.convert(j.type),P=T(j.internalFormat,at,Mt,j.normalized,j.colorSpace,A.isXRRenderTarget===!0),$=ge(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,P,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,k.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),wi(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(rt){e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture),ie(n.TEXTURE_CUBE_MAP,M);for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)pe(k.__webglFramebuffer[Y][j],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,j);else pe(k.__webglFramebuffer[Y],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);w(M)?E(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let Y=0,j=J.length;Y<j;Y++){let at=J[Y],Mt=i.get(at),P=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(P=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(P,Mt.__webglTexture),ie(P,at),pe(k.__webglFramebuffer,A,at,n.COLOR_ATTACHMENT0+Y,P,0),w(at)&&E(P)}e.unbindTexture()}else{let Y=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Y=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Y,tt.__webglTexture),ie(Y,M),M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)pe(k.__webglFramebuffer[j],A,M,n.COLOR_ATTACHMENT0,Y,j);else pe(k.__webglFramebuffer,A,M,n.COLOR_ATTACHMENT0,Y,0);w(M)?E(Y):M.mipmaps.length>0&&n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&oi(A)}function U(A){let M=A.textures;for(let k=0,tt=M.length;k<tt;k++){let J=M[k];if(w(J)&&J.mipmapsAutoUpdate===!0){let rt=C(A),lt=i.get(J).__webglTexture;e.bindTexture(rt,lt),E(rt),e.unbindTexture()}}}let vi=[];function me(A){if(A.samples>0){if(ot(A)===!1){let M=A.textures,k=A.width,tt=A.height,J=n.COLOR_BUFFER_BIT,rt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=i.get(A),Y=M.length>1;if(Y)for(let at=0;at<M.length;at++)e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let at=0;at<M.length;at++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let Mt=i.get(M[at]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Mt,0)}n.blitFramebuffer(0,0,k,tt,0,0,k,tt,J,n.NEAREST),l===!0&&(vi.length=0,vi.push(n.COLOR_ATTACHMENT0+at),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&vi.push(rt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,vi))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let at=0;at<M.length;at++){e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let Mt=i.get(M[at]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.TEXTURE_2D,Mt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let M=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ge(A){return Math.min(s.maxSamples,A.samples)}function ot(A){let M=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Re(A){let M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function Lt(A,M){let k=A.colorSpace,tt=A.format,J=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Kn&&k!==Bi&&(qt.getTransfer(k)===Jt?(tt!==Fi||J!==ri)&&Pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Rt("WebGLTextures: Unsupported texture color space:",k)),M}function Bt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Ut,this.resetTextureUnits=K,this.getTextureUnits=mt,this.setTextureUnits=gt,this.setTexture2D=_t,this.setTexture2DArray=St,this.setTexture3D=Ct,this.setTextureCube=xt,this.rebindTextures=_i,this.setupRenderTarget=xi,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=oi,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ot,this.dispose=V}function Z_(n,t){function e(i,s=Bi){let r,a=qt.getTransfer(s);if(i===ri)return n.UNSIGNED_BYTE;if(i===xo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Cc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Rc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===wc)return n.BYTE;if(i===Ac)return n.SHORT;if(i===Ws)return n.UNSIGNED_SHORT;if(i===_o)return n.INT;if(i===Oi)return n.UNSIGNED_INT;if(i===Ke)return n.FLOAT;if(i===ve)return n.HALF_FLOAT;if(i===Pc)return n.ALPHA;if(i===Ic)return n.RGB;if(i===Fi)return n.RGBA;if(i===Xi)return n.DEPTH_COMPONENT;if(i===Zi)return n.DEPTH_STENCIL;if(i===yo)return n.RED;if(i===Mo)return n.RED_INTEGER;if(i===Bn)return n.RG;if(i===So)return n.RG_INTEGER;if(i===bo)return n.RGBA_INTEGER;if(i===Gr||i===Hr||i===Wr||i===Xr)if(a===Jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===To||i===Eo||i===wo||i===Ao)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===To)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Co||i===Ro||i===Po||i===Io||i===Lo||i===qr||i===Do)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Co||i===Ro)return a===Jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Po)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Io)return r.COMPRESSED_R11_EAC;if(i===Lo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===qr)return r.COMPRESSED_RG11_EAC;if(i===Do)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===No||i===Uo||i===Oo||i===Fo||i===Bo||i===ko||i===zo||i===Vo||i===Go||i===Ho||i===Wo||i===Xo||i===qo||i===$o)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===No)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Uo)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Oo)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fo)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bo)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ko)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zo)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vo)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Go)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ho)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wo)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xo)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===qo)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$o)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yo||i===jo||i===Zo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Yo)return a===Jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Zo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jo||i===Ko||i===$r||i===Qo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Jo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$r)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===as?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var J_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K_=`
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

}`,Qc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Mr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new be({vertexShader:J_,fragmentShader:K_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Fe(new Sr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},th=class extends Ni{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,m=null,f=null,_=typeof XRWebGLBinding<"u",p=new Qc,g={},y=e.getContextAttributes(),w=null,E=null,C=[],T=[],x=new yt,b=null,L=null,R=new Ze;R.viewport=new ce;let F=new Ze;F.viewport=new ce;let N=[R,F],I=new mo,O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let _t=C[Z];return _t===void 0&&(_t=new Us,C[Z]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(Z){let _t=C[Z];return _t===void 0&&(_t=new Us,C[Z]=_t),_t.getGripSpace()},this.getHand=function(Z){let _t=C[Z];return _t===void 0&&(_t=new Us,C[Z]=_t),_t.getHandSpace()};function X(Z){let _t=T.indexOf(Z.inputSource);if(_t===-1)return;let St=C[_t];St!==void 0&&(St.update(Z.inputSource,Z.frame,c||a),St.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Q);for(let Z=0;Z<C.length;Z++){let _t=T[Z];_t!==null&&(T[Z]=null,C[Z].disconnect(_t))}O=null,V=null,p.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(w),m=null,d=null,u=null,s=null,E=null,Ut.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),L!==null){let Z=L.camera;Z.fov=L.fov,Z.zoom=L.zoom,Z.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Ct=null,xt=null;y.depth&&(xt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=y.stencil?Zi:Xi,Ct=y.stencil?as:Oi);let kt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(kt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new Se(d.textureWidth,d.textureHeight,{format:Fi,type:ri,depthTexture:new un(d.textureWidth,d.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let St={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new Se(m.framebufferWidth,m.framebufferHeight,{format:Fi,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ut.setContext(s),Ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(Z){for(let _t=0;_t<Z.removed.length;_t++){let St=Z.removed[_t],Ct=T.indexOf(St);Ct>=0&&(T[Ct]=null,C[Ct].disconnect(St))}for(let _t=0;_t<Z.added.length;_t++){let St=Z.added[_t],Ct=T.indexOf(St);if(Ct===-1){for(let kt=0;kt<C.length;kt++)if(kt>=T.length){T.push(St),Ct=kt;break}else if(T[kt]===null){T[kt]=St,Ct=kt;break}if(Ct===-1)break}let xt=C[Ct];xt&&xt.connect(St)}}function q(Z,_t){_t===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(_t.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let _t=Z.near,St=Z.far;p.texture!==null&&(p.depthNear>0&&(_t=p.depthNear),p.depthFar>0&&(St=p.depthFar)),I.near=F.near=R.near=_t,I.far=F.far=R.far=St,(O!==I.near||V!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,V=I.far),I.layers.mask=Z.layers.mask|6,R.layers.mask=I.layers.mask&-5,F.layers.mask=I.layers.mask&-3;let Ct=Z.parent,xt=I.cameras;q(I,Ct);for(let kt=0;kt<xt.length;kt++)q(xt[kt],Ct);I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&Z.isPerspectiveCamera&&(L={camera:Z,fov:Z.fov,zoom:Z.zoom}),K(Z,I,Ct)};function K(Z,_t,St){St===null?Z.matrix.copy(_t.matrixWorld):(Z.matrix.copy(St.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(_t.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(_t.projectionMatrix),Z.projectionMatrixInverse.copy(_t.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ls*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(Z){return g[Z]};let mt=null;function gt(Z,_t){if(h=_t.getViewerPose(c||a),f=_t,h!==null){let St=h.views;m!==null&&(t.setRenderTargetFramebuffer(E,m.framebuffer),t.setRenderTarget(E));let Ct=!1;St.length!==I.cameras.length&&(I.cameras.length=0,Ct=!0);for(let It=0;It<St.length;It++){let ie=St[It],fe=null;if(m!==null)fe=m.getViewport(ie);else{let Be=u.getViewSubImage(d,ie);fe=Be.viewport,It===0&&(t.setRenderTargetTextures(E,Be.colorTexture,Be.depthStencilTexture),t.setRenderTarget(E))}let $t=N[It];$t===void 0&&($t=new Ze,$t.layers.enable(It),$t.viewport=new ce,N[It]=$t),$t.matrix.fromArray(ie.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(ie.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(fe.x,fe.y,fe.width,fe.height),It===0&&(I.matrix.copy($t.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ct===!0&&I.cameras.push($t)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let It=u.getDepthInformation(St[0]);It&&It.isValid&&It.texture&&p.init(It,s.renderState)}if(xt&&xt.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let It=0;It<St.length;It++){let ie=St[It].camera;if(ie){let fe=g[ie];fe||(fe=new Mr,g[ie]=fe);let $t=u.getCameraImage(ie);fe.sourceTexture=$t}}}}for(let St=0;St<C.length;St++){let Ct=T[St],xt=C[St];Ct!==null&&xt!==void 0&&xt.update(Ct,_t,c||a)}mt&&mt(Z,_t),_t.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_t}),f=null}let Ut=new Md;Ut.setAnimationLoop(gt),this.setAnimationLoop=function(Z){mt=Z},this.dispose=function(){}}},Q_=new Qt,Id=new Ft;Id.set(-1,0,0,0,1,0,0,0,1);function tx(n,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,zc(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,y,w,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&m(p,g,E)):g.isMeshMatcapMaterial?(r(p,g),f(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,y,w):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Ge&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Ge&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=t.get(g),w=y.envMap,E=y.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(Q_.makeRotationFromEuler(E)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Id),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,w){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=w*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function m(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ge&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function f(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let y=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ex(n,t,e,i){let s={},r={};function a(y,w){let E=w.program;i.uniformBlockBinding(y,E,s[y.id])}function o(y,w){let E=s[y.id];E===void 0&&(f(y),E=l(y),s[y.id]=E,y.addEventListener("dispose",p));let C=w.program;i.updateUBOMapping(y,C);let T=t.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let w=n.createBuffer(),E=y.__size,C=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,E,C),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],E=y.uniforms,C=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let T=0,x=E.length;T<x;T++){let b=E[T];if(Array.isArray(b))for(let L=0,R=b.length;L<R;L++)h(b[L],T,L,C);else h(b,T,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,w,E,C){if(d(y,w,E,C)===!0){let T=y.__offset,x=y.value;if(Array.isArray(x)){let b=0;for(let L=0;L<x.length;L++){let R=x[L],F=_(R,!0);u(R,y.__data,b),b+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,y.__data)}}function u(y,w,E){typeof y=="number"||typeof y=="boolean"?w[E]=y:y.isMatrix3?(w[E]=y.elements[0],w[E+1]=y.elements[1],w[E+2]=y.elements[2],w[E+3]=0,w[E+4]=y.elements[3],w[E+5]=y.elements[4],w[E+6]=y.elements[5],w[E+7]=0,w[E+8]=y.elements[6],w[E+9]=y.elements[7],w[E+10]=y.elements[8],w[E+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-E),E):y.toArray(w,E)}function d(y,w,E,C){let T=y.value,x=w+"_"+E;if(Array.isArray(T)){C[x]===void 0&&(C[x]=[]);let b=C[x],L=!1;for(let R=0;R<T.length;R++)m(T[R],b,R)===!0&&(L=!0);return L}return m(T,C,x)}function m(y,w,E){if(w[E]===void 0)return typeof y=="number"||typeof y=="boolean"?w[E]=y:ArrayBuffer.isView(y)?w[E]=y.slice():w[E]=y.clone(),!0;{let C=w[E];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return w[E]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function f(y){let w=y.uniforms,E=0,C=16;for(let x=0,b=w.length;x<b;x++){let L=Array.isArray(w[x])?w[x]:[w[x]];for(let R=0,F=L.length;R<F;R++){let N=L[R],I=Array.isArray(N.value)?N.value:[N.value],O=Array.isArray(w[x])||Array.isArray(N.value),V=E;for(let H=0,Q=I.length;H<Q;H++){let q=I[H],K=_(q,O),mt=E%C,gt=mt%K.boundary,Ut=mt+gt;E+=gt,Ut!==0&&C-Ut<K.storage&&(E+=C-Ut),H===0&&(V=E),E+=K.storage}let X=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new X((E-V)/Float32Array.BYTES_PER_ELEMENT),N.__offset=V}}let T=E%C;return T>0&&(E+=C-T),y.__size=E,y.__cache={},this}function _(y,w){let E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=16,E.storage=48):y.isMatrix4?(E.boundary=16,E.storage=64):y.isTexture?Pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(E.boundary=16,E.storage=y.byteLength):Pt("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function p(y){let w=y.target;w.removeEventListener("dispose",p),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var ix=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ji=null;function nx(){return Ji===null&&(Ji=new ts(ix,16,16,Bn,ve),Ji.name="DFG_LUT",Ji.minFilter=_e,Ji.magFilter=_e,Ji.wrapS=Si,Ji.wrapT=Si,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}var rl=class{constructor(t={}){let{canvas:e=Xu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:m=ri}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let _=m,p=new Set([bo,So,Mo]),g=new Set([ri,Oi,Ws,as,xo,vo]),y=new Uint32Array(4),w=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,T=null,x=[],b=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,N=null,I=null,O=null,V=null;this._outputColorSpace=je;let X=0,H=0,Q=null,q=-1,K=null,mt=new ce,gt=new ce,Ut=null,Z=new Ot(0),_t=0,St=e.width,Ct=e.height,xt=1,kt=null,Te=null,It=new ce(0,0,St,Ct),ie=new ce(0,0,St,Ct),fe=!1,$t=new An,Be=new to,ye=!1,gi=!1,pe=new Qt,wi=new B,ke=new ce,oi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_i=!1;function xi(){return Q===null?xt:1}let U=i;function vi(S,D){return e.getContext(S,D)}let me,ge,ot,Re,Lt,Bt,A,M,k,tt,J,rt,lt,Y,j,at,Mt,P,$,et,st,ut,dt;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),U===null){let D="webgl2";if(U=vi(D,S),U===null)throw vi(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(S){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Rt("WebGLRenderer: "+S.message),S}function Dt(){me=new p0(U),me.init(),st=new Z_(U,me),ge=new n0(U,me,t,st),ot=new Y_(U,me),ge.reversedDepthBuffer&&d&&ot.buffers.depth.setReversed(!0),I=U.createFramebuffer(),O=U.createFramebuffer(),V=U.createFramebuffer(),Re=new _0(U),Lt=new N_,Bt=new j_(U,me,ot,Lt,ge,st,Re),A=new f0(R),M=new gp(U),ut=new e0(U,M),k=new m0(U,M,Re,ut),tt=new v0(U,k,M,ut,Re),P=new x0(U,ge,Bt),j=new s0(Lt),J=new D_(R,A,me,ge,ut,j),rt=new tx(R,Lt),lt=new O_,Y=new G_(me),Mt=new t0(R,A,ot,tt,f,l),at=new $_(R,tt,ge),dt=new ex(U,Re,ge,ot),$=new i0(U,me,Re),et=new g0(U,me,Re),Re.programs=J.programs,R.capabilities=ge,R.extensions=me,R.properties=Lt,R.renderLists=lt,R.shadowMap=at,R.state=ot,R.info=Re}_!==ri&&(L=new M0(_,e.width,e.height,o,s,r));let it=new th(R,U);this.xr=it,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let S=me.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=me.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(S){S===void 0||S===xt||(xt=S,this.setSize(St,Ct,!1))},this.getSize=function(S){return S.set(St,Ct)},this.setSize=function(S,D,W=!0){if(it.isPresenting){Pt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=S,Ct=D,e.width=Math.floor(S*xt),e.height=Math.floor(D*xt),W===!0&&(e.style.width=S+"px",e.style.height=D+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,S,D)},this.getDrawingBufferSize=function(S){return S.set(St*xt,Ct*xt).floor()},this.setDrawingBufferSize=function(S,D,W){St=S,Ct=D,xt=W,e.width=Math.floor(S*W),e.height=Math.floor(D*W),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,S,D)},this.setEffects=function(S){if(_===ri){Rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let D=0;D<S.length;D++)if(S[D].isOutputPass===!0){Pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(mt)},this.getViewport=function(S){return S.copy(It)},this.setViewport=function(S,D,W,z){S.isVector4?It.set(S.x,S.y,S.z,S.w):It.set(S,D,W,z),ot.viewport(mt.copy(It).multiplyScalar(xi()).round())},this.getScissor=function(S){return S.copy(ie)},this.setScissor=function(S,D,W,z){S.isVector4?ie.set(S.x,S.y,S.z,S.w):ie.set(S,D,W,z),ot.scissor(gt.copy(ie).multiplyScalar(xi()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(S){ot.setScissorTest(fe=S)},this.setOpaqueSort=function(S){kt=S},this.setTransparentSort=function(S){Te=S},this.getClearColor=function(S){return S.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(S=!0,D=!0,W=!0){let z=0;if(S){let G=!1;if(Q!==null){let ct=Q.texture.format;G=p.has(ct)}if(G){let ct=Q.texture.type,bt=g.has(ct),ht=Mt.getClearColor(),vt=Mt.getClearAlpha(),At=ht.r,Nt=ht.g,Yt=ht.b;bt?(y[0]=At,y[1]=Nt,y[2]=Yt,y[3]=vt,U.clearBufferuiv(U.COLOR,0,y)):(w[0]=At,w[1]=Nt,w[2]=Yt,w[3]=vt,U.clearBufferiv(U.COLOR,0,w))}else z|=U.COLOR_BUFFER_BIT}D&&(z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),N=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),L!==null&&L.dispose(),Mt.dispose(),lt.dispose(),Y.dispose(),Bt.dispose(),Lt.dispose(),A.dispose(),tt.dispose(),k.dispose(),ut.dispose(),dt.dispose(),J.dispose(),it.dispose(),it.removeEventListener("sessionstart",ch),it.removeEventListener("sessionend",hh),zn.stop()};function Vt(S){S.preventDefault(),Oc("WebGLRenderer: Context Lost."),F=!0}function wt(){Oc("WebGLRenderer: Context Restored."),F=!1;let S=Re.autoReset,D=at.enabled,W=at.autoUpdate,z=at.needsUpdate,G=at.type;Dt(),Re.autoReset=S,at.enabled=D,at.autoUpdate=W,at.needsUpdate=z,at.type=G}function ft(S){Rt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Gt(S){let D=S.target;D.removeEventListener("dispose",Gt),Ee(D)}function Ee(S){Ai(S),Lt.remove(S)}function Ai(S){let D=Lt.get(S).programs;D!==void 0&&(D.forEach(function(W){J.releaseProgram(W)}),(S.isShaderMaterial||S.isNodeMaterial)&&J.releaseShaderCache(S))}this.renderBufferDirect=function(S,D,W,z,G,ct){D===null&&(D=oi);let bt=G.isMesh&&G.matrixWorld.determinantAffine()<0,ht=qd(S,D,W,z,G);ot.setMaterial(z,bt);let vt=W.index,At=1;if(z.wireframe===!0){if(vt=k.getWireframeAttribute(W),vt===void 0)return;At=2}let Nt=W.drawRange,Yt=W.attributes.position,Et=Nt.start*At,Wt=(Nt.start+Nt.count)*At;ct!==null&&(Et=Math.max(Et,ct.start*At),Wt=Math.min(Wt,(ct.start+ct.count)*At)),vt!==null?(Et=Math.max(Et,0),Wt=Math.min(Wt,vt.count)):Yt!=null&&(Et=Math.max(Et,0),Wt=Math.min(Wt,Yt.count));let Me=Wt-Et;if(Me<0||Me===1/0)return;ut.setup(G,z,ht,W,vt);let oe,re=$;if(vt!==null&&(oe=M.get(vt),re=et,re.setIndex(oe)),G.isMesh)z.wireframe===!0?(ot.setLineWidth(z.wireframeLinewidth*xi()),re.setMode(U.LINES)):re.setMode(U.TRIANGLES);else if(G.isLine){let He=z.linewidth;He===void 0&&(He=1),ot.setLineWidth(He*xi()),G.isLineSegments?re.setMode(U.LINES):G.isLineLoop?re.setMode(U.LINE_LOOP):re.setMode(U.LINE_STRIP)}else G.isPoints?re.setMode(U.POINTS):G.isSprite&&re.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(me.get("WEBGL_multi_draw"))re.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let He=G._multiDrawStarts,Tt=G._multiDrawCounts,ti=G._multiDrawCount,Kt=vt?M.get(vt).bytesPerElement:1,Vn=Lt.get(z).currentProgram.getUniforms();for(let We=0;We<ti;We++)Vn.setValue(U,"_gl_DrawID",We),re.render(He[We]/Kt,Tt[We])}else if(G.isInstancedMesh)re.renderInstances(Et,Me,G.count);else if(W.isInstancedBufferGeometry){let He=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Tt=Math.min(W.instanceCount,He);re.renderInstances(Et,Me,Tt)}else re.render(Et,Me)};function lh(S,D,W,z){N!==null&&S.isNodeMaterial&&N.setObject(z,S),ye===!0&&j.setState(S,W,!1),S.transparent===!0&&S.side===Yi&&S.forceSinglePass===!1?(S.side=Ge,S.needsUpdate=!0,Qs(S,D,z),S.side=Un,S.needsUpdate=!0,Qs(S,D,z),S.side=Yi):Qs(S,D,z)}this.compile=function(S,D,W=null){W===null&&(W=S),N!==null&&N.renderStart(S,D,W),T=Y.get(W),T.init(D),b.push(T),W.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),S!==W&&S.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),T.setupLights(),N!==null&&N.updateLights(T.state.lightsArray),gi=this.localClippingEnabled,ye=j.init(this.clippingPlanes,gi),ye===!0&&j.setGlobalState(this.clippingPlanes,D),N!==null&&at.render(T.state.shadowsArray,W,D);let z=new Set;return S.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ct=G.material;if(ct)if(Array.isArray(ct))for(let bt=0;bt<ct.length;bt++){let ht=ct[bt];lh(ht,W,D,G),z.add(ht)}else lh(ct,W,D,G),z.add(ct)}),T=b.pop(),N!==null&&N.renderEnd(),z},this.compileAsync=function(S,D,W=null){let z=this.compile(S,D,W);return new Promise(G=>{function ct(){if(z.forEach(function(bt){let vt=Lt.get(bt).currentProgram;(vt===void 0||vt.isReady())&&z.delete(bt)}),z.size===0){G(S);return}setTimeout(ct,10)}me.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let xl=null;function Wd(S){xl&&xl(S)}function ch(){zn.stop()}function hh(){zn.start()}let zn=new Md;zn.setAnimationLoop(Wd),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(S){xl=S,it.setAnimationLoop(S),S===null?zn.stop():zn.start()},it.addEventListener("sessionstart",ch),it.addEventListener("sessionend",hh),this.render=function(S,D){if(D!==void 0&&D.isCamera!==!0){Rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;N!==null&&N.renderStart(S,D);let W=it.enabled===!0&&it.isPresenting===!0,z=L!==null&&(Q===null||W)&&L.begin(R,Q);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(D),D=it.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,D,Q),T=Y.get(S,b.length),T.init(D),T.state.textureUnits=Bt.getTextureUnits(),b.push(T),pe.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Be.setFromArrayCamera(D):$t.setFromProjectionMatrix(pe,bi,D.reversedDepth),gi=this.localClippingEnabled,ye=j.init(this.clippingPlanes,gi),C=lt.get(S,x.length),C.init(),x.push(C),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let bt=R.xr.getDepthSensingMesh();bt!==null&&vl(bt,D,-1/0,R.sortObjects)}vl(S,D,0,R.sortObjects),C.finish(),N!==null&&N.updateLights(T.state.lightsArray),R.sortObjects===!0&&C.sort(kt,Te),_i=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,_i&&Mt.addToRenderList(C,S),this.info.autoReset===!0&&this.info.reset(),ye===!0&&j.beginShadows();let G=T.state.shadowsArray;if(at.render(G,S,D),ye===!0&&j.endShadows(),(z&&L.hasRenderPass())===!1){let bt=C.opaque,ht=C.transmissive;if(T.setupLights(),D.isArrayCamera){let vt=D.cameras;if(ht.length>0)for(let At=0,Nt=vt.length;At<Nt;At++){let Yt=vt[At];dh(bt,ht,S,Yt)}_i&&Mt.render(S);for(let At=0,Nt=vt.length;At<Nt;At++){let Yt=vt[At];uh(C,S,Yt,Yt.viewport)}}else ht.length>0&&dh(bt,ht,S,D),_i&&Mt.render(S),uh(C,S,D)}Q!==null&&H===0&&(Bt.updateMultisampleRenderTarget(Q),Bt.updateRenderTargetMipmap(Q)),z&&L.end(R),S.isScene===!0&&S.onAfterRender(R,S,D),ut.resetDefaultState(),q=-1,K=null,b.pop(),b.length>0?(T=b[b.length-1],Bt.setTextureUnits(T.state.textureUnits),ye===!0&&j.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,N!==null&&N.renderEnd()};function vl(S,D,W,z){if(S.visible===!1)return;if(S.layers.test(D.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(D);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let bt=D.isArrayCamera?Be:$t;if(!S.frustumCulled||S.intersectsFrustum(bt)){z&&ke.setFromMatrixPosition(S.matrixWorld).applyMatrix4(pe);let ht=tt.update(S),vt=S.material;vt.visible&&C.push(S,ht,vt,W,ke.z,null,D)}}else if(S.isMesh||S.isLine||S.isPoints){let bt=D.isArrayCamera?Be:$t;if(!S.frustumCulled||S.intersectsFrustum(bt)){let ht=tt.update(S),vt=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ke.copy(S.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),ke.copy(ht.boundingSphere.center)),ke.applyMatrix4(S.matrixWorld).applyMatrix4(pe)),Array.isArray(vt)){let At=ht.groups;for(let Nt=0,Yt=At.length;Nt<Yt;Nt++){let Et=At[Nt],Wt=vt[Et.materialIndex];Wt&&Wt.visible&&C.push(S,ht,Wt,W,ke.z,Et,D)}}else vt.visible&&C.push(S,ht,vt,W,ke.z,null,D)}}}let ct=S.children;for(let bt=0,ht=ct.length;bt<ht;bt++)vl(ct[bt],D,W,z)}function uh(S,D,W,z){let{opaque:G,transmissive:ct,transparent:bt}=S;T.setupLightsView(W),ye===!0&&j.setGlobalState(R.clippingPlanes,W),z&&ot.viewport(mt.copy(z)),G.length>0&&ea(G,D,W),ct.length>0&&ea(ct,D,W),bt.length>0&&ea(bt,D,W),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function dh(S,D,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[z.id]===void 0){let Et=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[z.id]=new Se(1,1,{generateMipmaps:!0,type:Et?ve:ri,minFilter:Fn,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qt.workingColorSpace})}let ct=T.state.transmissionRenderTarget[z.id],bt=z.viewport||mt;ct.setSize(bt.z*R.transmissionResolutionScale,bt.w*R.transmissionResolutionScale);let ht=R.getRenderTarget(),vt=R.getActiveCubeFace(),At=R.getActiveMipmapLevel();R.setRenderTarget(ct),R.getClearColor(Z),_t=R.getClearAlpha(),_t<1&&R.setClearColor(16777215,.5),R.clear(),_i&&Mt.render(W);let Nt=R.toneMapping;R.toneMapping=ji;let Yt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),T.setupLightsView(z),ye===!0&&j.setGlobalState(R.clippingPlanes,z),ea(S,W,z),Bt.updateMultisampleRenderTarget(ct),Bt.updateRenderTargetMipmap(ct),me.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let Wt=0,Me=D.length;Wt<Me;Wt++){let oe=D[Wt],{object:re,geometry:He,material:Tt,group:ti}=oe;if(Tt.side===Yi&&re.layers.test(z.layers)){let Kt=Tt.side;Tt.side=Ge,Tt.needsUpdate=!0,fh(re,W,z,He,Tt,ti),Tt.side=Kt,Tt.needsUpdate=!0,Et=!0}}Et===!0&&(Bt.updateMultisampleRenderTarget(ct),Bt.updateRenderTargetMipmap(ct))}R.setRenderTarget(ht,vt,At),R.setClearColor(Z,_t),Yt!==void 0&&(z.viewport=Yt),R.toneMapping=Nt}function ea(S,D,W){let z=D.isScene===!0?D.overrideMaterial:null;for(let G=0,ct=S.length;G<ct;G++){let bt=S[G],{object:ht,geometry:vt,group:At}=bt,Nt=bt.material;Nt.allowOverride===!0&&z!==null&&(Nt=z),ht.layers.test(W.layers)&&fh(ht,D,W,vt,Nt,At)}}function fh(S,D,W,z,G,ct){N!==null&&G.isNodeMaterial&&N.setObject(S,G),S.onBeforeRender(R,D,W,z,G,ct),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),G.onBeforeRender(R,D,W,z,S,ct),G.transparent===!0&&G.side===Yi&&G.forceSinglePass===!1?(G.side=Ge,G.needsUpdate=!0,R.renderBufferDirect(W,D,z,G,S,ct),G.side=Un,G.needsUpdate=!0,R.renderBufferDirect(W,D,z,G,S,ct),G.side=Yi):R.renderBufferDirect(W,D,z,G,S,ct),S.onAfterRender(R,D,W,z,G,ct)}function ph(S){let D=0;for(let W of S)W.texture!==null&&D++;return D}function Qs(S,D,W){D.isScene!==!0&&(D=oi);let z=Lt.get(S),G=T.state.lights,ct=T.state.shadowsArray,bt=G.state.version,ht=J.getParameters(S,G.state,ct,D,W,T.state.lightProbeGridArray),vt=J.getProgramCacheKey(ht),At=z.programs;z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?D.environment:null,z.fog=D.fog;let Nt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;z.envMap=A.get(S.envMap||z.environment,Nt),z.envMapRotation=z.environment!==null&&S.envMap===null?D.environmentRotation:S.envMapRotation,At===void 0&&(S.addEventListener("dispose",Gt),At=new Map,z.programs=At,z.programVariants=new Map);let Yt=At.get(vt);if(Yt!==void 0){if(z.currentProgram===Yt&&z.lightsStateVersion===bt)return gh(S,ht),Yt}else ht.uniforms=J.getUniforms(S),N!==null&&S.isNodeMaterial&&N.build(S,W,ht),S.onBeforeCompile(ht,R),Yt=J.acquireProgram(ht,vt),At.set(vt,Yt),z.uniforms=ht.uniforms;let Et=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Et.clippingPlanes=j.uniform),gh(S,ht),z.needsLights=Yd(S),z.lightsStateVersion=bt,z.needsLights&&(Et.ambientLightColor.value=G.state.ambient,Et.sunLights.value=G.state.sun,Et.sunLightShadows.value=G.state.sunShadow,Et.directionalLights.value=G.state.directional,Et.directionalLightShadows.value=G.state.directionalShadow,Et.spotLights.value=G.state.spot,Et.spotLightShadows.value=G.state.spotShadow,Et.rectAreaLights.value=G.state.rectArea,Et.ltc_1.value=G.state.rectAreaLTC1,Et.ltc_2.value=G.state.rectAreaLTC2,Et.pointLights.value=G.state.point,Et.pointLightShadows.value=G.state.pointShadow,Et.hemisphereLights.value=G.state.hemi,Et.sunShadowMatrix.value=G.state.sunShadowMatrix,Et.sunShadowCascade.value=G.state.sunShadowCascade,Et.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Et.spotLightMatrix.value=G.state.spotLightMatrix,Et.spotLightMap.value=G.state.spotLightMap,Et.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=ph(T.state.lightProbeGridArray),z.currentProgram=Yt,z.uniformsList=null,Yt}function Xd(S,D,W,z,G){let ct=Lt.get(S),bt=ct.currentProgram.id+","+z+","+G,ht=ct.programVariants.get(bt);return ht===void 0?(ht=Qs(S,D,W),ct.programVariants.set(bt,ht)):(ct.currentProgram=ht,ct.uniformsList=null,ct.outputColorSpace=z,ct.toneMapping=G),ht}function mh(S){if(S.uniformsList===null){let D=S.currentProgram.getUniforms();S.uniformsList=qs.seqWithValue(D.seq,S.uniforms)}return S.uniformsList}function gh(S,D){let W=Lt.get(S);W.outputColorSpace=D.outputColorSpace,W.batching=D.batching,W.batchingColor=D.batchingColor,W.instancing=D.instancing,W.instancingColor=D.instancingColor,W.instancingMorph=D.instancingMorph,W.skinning=D.skinning,W.morphTargets=D.morphTargets,W.morphNormals=D.morphNormals,W.morphColors=D.morphColors,W.morphTargetsCount=D.morphTargetsCount,W.numClippingPlanes=D.numClippingPlanes,W.numIntersection=D.numClipIntersection,W.vertexAlphas=D.vertexAlphas,W.vertexTangents=D.vertexTangents,W.toneMapping=D.toneMapping}function qd(S,D,W,z,G){D.isScene!==!0&&(D=oi),Bt.resetTextureUnits();let ct=D.fog,bt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?D.environment:null,ht=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:qt.workingColorSpace,vt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,At=A.get(z.envMap||bt,vt),Nt=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Yt=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Et=!!W.morphAttributes.position,Wt=!!W.morphAttributes.normal,Me=!!W.morphAttributes.color,oe=ji;z.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(oe=R.toneMapping);let re=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,He=re!==void 0?re.length:0,Tt=Lt.get(z),ti=T.state.lights;if(ye===!0&&(gi===!0||S!==K)){let he=S===K&&z.id===q;j.setState(z,S,he)}let Kt=!1,Vn=!1;z.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==ti.state.version||G.isBatchedMesh&&Tt.batching===!1||!G.isBatchedMesh&&Tt.batching===!0||G.isBatchedMesh&&Tt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Tt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Tt.instancing===!1||!G.isInstancedMesh&&Tt.instancing===!0||G.isSkinnedMesh&&Tt.skinning===!1||!G.isSkinnedMesh&&Tt.skinning===!0||G.isInstancedMesh&&Tt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Tt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Tt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Tt.instancingMorph===!1&&G.morphTexture!==null||Tt.envMap!==At||z.fog===!0&&Tt.fog!==ct||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==j.numPlanes||Tt.numIntersection!==j.numIntersection)||Tt.vertexAlphas!==Nt||Tt.vertexTangents!==Yt||Tt.morphTargets!==Et||Tt.morphNormals!==Wt||Tt.morphColors!==Me||Tt.morphTargetsCount!==He||Tt.numLightProbeGrids!==ph(T.state.lightProbeGridArray)?Kt=!0:(Tt.outputColorSpace!==ht||Tt.toneMapping!==oe)&&(Vn=!0):(Kt=!0,Tt.__version=z.version);let We=Tt.currentProgram;(Kt===!0||Vn===!0)&&(We=Vn===!0?Xd(z,D,G,ht,oe):Qs(z,D,G),N&&z.isNodeMaterial&&N.onUpdateProgram(z,We,Tt));let ia=!1,mn=!1,Gn=!1,Zt=We.getUniforms(),Ne=Tt.uniforms;if(ot.useProgram(We.program)&&(ia=!0,mn=!0,Gn=!0),z.id!==q&&(q=z.id,mn=!0),ia||K!==S){ot.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Zt.setValue(U,"projectionMatrix",S.projectionMatrix),Zt.setValue(U,"viewMatrix",S.matrixWorldInverse);let Pe=Zt.map.cameraPosition;Pe!==void 0&&Pe.setValue(U,wi.setFromMatrixPosition(S.matrixWorld)),ge.logarithmicDepthBuffer&&Zt.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Zt.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),K!==S&&(K=S,mn=!0,Gn=!0)}if(Tt.needsLights&&(ti.state.sunShadowMap.length>0&&Zt.setValue(U,"sunShadowMap",ti.state.sunShadowMap,Bt),ti.state.directionalShadowMap.length>0&&Zt.setValue(U,"directionalShadowMap",ti.state.directionalShadowMap,Bt),ti.state.spotShadowMap.length>0&&Zt.setValue(U,"spotShadowMap",ti.state.spotShadowMap,Bt),ti.state.pointShadowMap.length>0&&Zt.setValue(U,"pointShadowMap",ti.state.pointShadowMap,Bt)),G.isSkinnedMesh){Zt.setOptional(U,G,"bindMatrix"),Zt.setOptional(U,G,"bindMatrixInverse");let he=G.skeleton;he&&(he.boneTexture===null&&he.computeBoneTexture(),Zt.setValue(U,"boneTexture",he.boneTexture,Bt))}G.isBatchedMesh&&(Zt.setOptional(U,G,"batchingTexture"),Zt.setValue(U,"batchingTexture",G._matricesTexture,Bt),Zt.setOptional(U,G,"batchingIdTexture"),Zt.setValue(U,"batchingIdTexture",G._indirectTexture,Bt),Zt.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&Zt.setValue(U,"batchingColorTexture",G._colorsTexture,Bt));let Ci=W.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&P.update(G,W,We),(mn||Tt.receiveShadow!==G.receiveShadow)&&(Tt.receiveShadow=G.receiveShadow,Zt.setValue(U,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&D.environment!==null&&(Ne.envMapIntensity.value=D.environmentIntensity),Ne.dfgLUT!==void 0&&(Ne.dfgLUT.value=nx()),mn){if(Zt.setValue(U,"toneMappingExposure",R.toneMappingExposure),Tt.needsLights&&$d(Ne,Gn),ct&&z.fog===!0&&rt.refreshFogUniforms(Ne,ct),rt.refreshMaterialUniforms(Ne,z,xt,Ct,T.state.transmissionRenderTarget[S.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let he=E,Pe=0;for(let ki of T.state.lightProbeGridArray)ki.texture!==null&&(he.textures[Pe]=ki.texture,he.min[Pe]=ki.boundingBox.min,he.max[Pe]=ki.boundingBox.max,he.resolution[Pe]=ki.resolution,he.intensity[Pe]=ki.intensity,Pe++);for(let ki in he)he[ki].length=Pe;Ne.probesSH.value=he.textures,Ne.probesMin.value=he.min,Ne.probesMax.value=he.max,Ne.probesResolution.value=he.resolution,Ne.probesIntensity.value=he.intensity}qs.upload(U,mh(Tt),Ne,Bt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(qs.upload(U,mh(Tt),Ne,Bt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Zt.setValue(U,"center",G.center),Zt.setValue(U,"modelViewMatrix",G.modelViewMatrix),Zt.setValue(U,"normalMatrix",G.normalMatrix),Zt.setValue(U,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let he=z.uniformsGroups;for(let Pe=0,ki=he.length;Pe<ki;Pe++){let xh=he[Pe];dt.update(xh,We),dt.bind(xh,We)}}return We}function $d(S,D){S.ambientLightColor.needsUpdate=D,S.sunLights.needsUpdate=D,S.sunLightShadows.needsUpdate=D,S.directionalLights.needsUpdate=D,S.directionalLightShadows.needsUpdate=D,S.pointLights.needsUpdate=D,S.pointLightShadows.needsUpdate=D,S.spotLights.needsUpdate=D,S.spotLightShadows.needsUpdate=D,S.rectAreaLights.needsUpdate=D,S.hemisphereLights.needsUpdate=D}function Yd(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(S,D,W){let z=Lt.get(S);z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Lt.get(S.texture).__webglTexture=D,Lt.get(S.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,D){let W=Lt.get(S);W.__webglFramebuffer=D,W.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(S,D=0,W=0){Q=S,X=D,H=W;let z=null,G=!1,ct=!1;if(S){let ht=Lt.get(S);if(ht.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(U.FRAMEBUFFER,ht.__webglFramebuffer),mt.copy(S.viewport),gt.copy(S.scissor),Ut=S.scissorTest,ot.viewport(mt),ot.scissor(gt),ot.setScissorTest(Ut),q=-1;return}else if(ht.__webglFramebuffer===void 0)Bt.setupRenderTarget(S);else if(ht.__hasExternalTextures)Bt.rebindTextures(S,Lt.get(S.texture).__webglTexture,Lt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Nt=S.depthTexture;if(ht.__boundDepthTexture!==Nt){if(Nt!==null&&Lt.has(Nt)&&(S.width!==Nt.image.width||S.height!==Nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(S)}}let vt=S.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(ct=!0);let At=Lt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(At[D])?z=At[D][W]:z=At[D],G=!0):S.samples>0&&Bt.useMultisampledRTT(S)===!1?z=Lt.get(S).__webglMultisampledFramebuffer:Array.isArray(At)?z=At[W]:z=At,mt.copy(S.viewport),gt.copy(S.scissor),Ut=S.scissorTest}else mt.copy(It).multiplyScalar(xt).round(),gt.copy(ie).multiplyScalar(xt).round(),Ut=fe;if(W!==0&&(z=I),ot.bindFramebuffer(U.FRAMEBUFFER,z)&&ot.drawBuffers(S,z),ot.viewport(mt),ot.scissor(gt),ot.setScissorTest(Ut),G){let ht=Lt.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,ht.__webglTexture,W)}else if(ct){let ht=D;for(let vt=0;vt<S.textures.length;vt++){let At=Lt.get(S.textures[vt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+vt,At.__webglTexture,W,ht)}}else if(S!==null&&W!==0){let ht=Lt.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ht.__webglTexture,W)}q=-1};function _h(S){let D=Lt.get(S);return(D.__readFormat!==S.format||D.__readType!==S.type)&&(D.__readFormat=S.format,D.__readType=S.type,D.__formatReadable=ge.textureFormatReadable(S.format),D.__typeReadable=ge.textureTypeReadable(S.type)),D}this.readRenderTargetPixels=function(S,D,W,z,G,ct,bt,ht=0){if(!(S&&S.isWebGLRenderTarget)){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&bt!==void 0&&(vt=vt[bt]),Array.isArray(vt)&&(vt=vt[0]),vt){let At=ot.getBoundFramebuffer(U.READ_FRAMEBUFFER);ot.bindFramebuffer(U.READ_FRAMEBUFFER,vt);try{let Nt=S.textures[ht],Yt=Nt.format,Et=Nt.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ht);let Wt=_h(Nt);if(Wt.__formatReadable===!1){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=S.width-z&&W>=0&&W<=S.height-G&&U.readPixels(D,W,z,G,st.convert(Yt),st.convert(Et),ct)}finally{ot.bindFramebuffer(U.READ_FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(S,D,W,z,G,ct,bt,ht=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&bt!==void 0&&(vt=vt[bt]),Array.isArray(vt)&&(vt=vt[0]),vt)if(D>=0&&D<=S.width-z&&W>=0&&W<=S.height-G){let At=ot.getBoundFramebuffer(U.READ_FRAMEBUFFER);ot.bindFramebuffer(U.READ_FRAMEBUFFER,vt);let Nt=S.textures[ht],Yt=Nt.format,Et=Nt.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ht);let Wt=_h(Nt);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Me),U.bufferData(U.PIXEL_PACK_BUFFER,ct.byteLength,U.STREAM_READ),U.readPixels(D,W,z,G,st.convert(Yt),st.convert(Et),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(U.READ_FRAMEBUFFER,At);let oe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await $u(U,oe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Me),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ct),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Me),U.deleteSync(oe),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,D=null,W=0){let z=Math.pow(2,-W),G=Math.floor(S.image.width*z),ct=Math.floor(S.image.height*z),bt=D!==null?D.x:0,ht=D!==null?D.y:0;Bt.setTexture2D(S,0),ot.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,bt,ht,G,ct),ot.unbindTexture()},this.copyTextureToTexture=function(S,D,W=null,z=null,G=0,ct=0){let bt,ht,vt,At,Nt,Yt,Et,Wt,Me,oe=S.isCompressedTexture?S.mipmaps[ct]:S.image;if(W!==null)bt=W.max.x-W.min.x,ht=W.max.y-W.min.y,vt=W.isBox3?W.max.z-W.min.z:1,At=W.min.x,Nt=W.min.y,Yt=W.isBox3?W.min.z:0;else{let Zt=Math.pow(2,-G);bt=Math.floor(S.width*Zt),ht=Math.floor(S.height*Zt),S.isDataArrayTexture?vt=oe.depth:S.isData3DTexture?vt=Math.floor(oe.depth*Zt):vt=1,At=0,Nt=0,Yt=0}z!==null?(Et=z.x,Wt=z.y,Me=z.z):(Et=0,Wt=0,Me=0);let re=st.convert(D.format),He=st.convert(D.type),Tt;D.isData3DTexture?(Bt.setTexture3D(D,0),Tt=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Bt.setTexture2DArray(D,0),Tt=U.TEXTURE_2D_ARRAY):(Bt.setTexture2D(D,0),Tt=U.TEXTURE_2D),ot.activeTexture(U.TEXTURE0),ot.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),ot.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ot.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let ti=ot.getParameter(U.UNPACK_ROW_LENGTH),Kt=ot.getParameter(U.UNPACK_IMAGE_HEIGHT),Vn=ot.getParameter(U.UNPACK_SKIP_PIXELS),We=ot.getParameter(U.UNPACK_SKIP_ROWS),ia=ot.getParameter(U.UNPACK_SKIP_IMAGES);ot.pixelStorei(U.UNPACK_ROW_LENGTH,oe.width),ot.pixelStorei(U.UNPACK_IMAGE_HEIGHT,oe.height),ot.pixelStorei(U.UNPACK_SKIP_PIXELS,At),ot.pixelStorei(U.UNPACK_SKIP_ROWS,Nt),ot.pixelStorei(U.UNPACK_SKIP_IMAGES,Yt);let mn=S.isDataArrayTexture||S.isData3DTexture,Gn=D.isDataArrayTexture||D.isData3DTexture;if(S.isDepthTexture){let Zt=Lt.get(S),Ne=Lt.get(D),Ci=Lt.get(Zt.__renderTarget),he=Lt.get(Ne.__renderTarget);ot.bindFramebuffer(U.READ_FRAMEBUFFER,Ci.__webglFramebuffer),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let Pe=0;Pe<vt;Pe++)mn&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.get(S).__webglTexture,G,Yt+Pe),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.get(D).__webglTexture,ct,Me+Pe)),U.blitFramebuffer(At,Nt,At+bt,Nt+ht,Et,Wt,Et+bt,Wt+ht,U.DEPTH_BUFFER_BIT,U.NEAREST);ot.bindFramebuffer(U.READ_FRAMEBUFFER,null),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||S.isRenderTargetTexture||Lt.has(S)){let Zt=Lt.get(S),Ne=Lt.get(D);ot.bindFramebuffer(U.READ_FRAMEBUFFER,O),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,V);for(let Ci=0;Ci<vt;Ci++)mn?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Zt.__webglTexture,G,Yt+Ci):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Zt.__webglTexture,G),Gn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ne.__webglTexture,ct,Me+Ci):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ne.__webglTexture,ct),G!==0?U.blitFramebuffer(At,Nt,At+bt,Nt+ht,Et,Wt,Et+bt,Wt+ht,U.COLOR_BUFFER_BIT,U.NEAREST):Gn?U.copyTexSubImage3D(Tt,ct,Et,Wt,Me+Ci,At,Nt,bt,ht):U.copyTexSubImage2D(Tt,ct,Et,Wt,At,Nt,bt,ht);ot.bindFramebuffer(U.READ_FRAMEBUFFER,null),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Gn?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(Tt,ct,Et,Wt,Me,bt,ht,vt,re,He,oe.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Tt,ct,Et,Wt,Me,oe.width,oe.height,vt,re,oe.data):U.texSubImage3D(Tt,ct,Et,Wt,Me,bt,ht,vt,re,He,oe):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ct,Et,Wt,bt,ht,re,He,oe.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ct,Et,Wt,oe.width,oe.height,re,oe.data):U.texSubImage2D(U.TEXTURE_2D,ct,Et,Wt,bt,ht,re,He,oe);ot.pixelStorei(U.UNPACK_ROW_LENGTH,ti),ot.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Kt),ot.pixelStorei(U.UNPACK_SKIP_PIXELS,Vn),ot.pixelStorei(U.UNPACK_SKIP_ROWS,We),ot.pixelStorei(U.UNPACK_SKIP_IMAGES,ia),ct===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(Tt),ot.unbindTexture()},this.initRenderTarget=function(S){Lt.get(S).__webglFramebuffer===void 0&&Bt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Bt.setTextureCube(S,0):S.isData3DTexture?Bt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Bt.setTexture2DArray(S,0):Bt.setTexture2D(S,0),ot.unbindTexture()},this.resetState=function(){X=0,H=0,Q=null,ot.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}};var ll=class extends Tr{constructor(t){super(t),this.type=ve}parse(t){let a=function(b,L){switch(b){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(L||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(L||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(L||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(L||""))}},u=function(b,L,R){L=L||1024;let N=b.pos,I=-1,O=0,V="",X=String.fromCharCode.apply(null,new Uint16Array(b.subarray(N,N+128)));for(;0>(I=X.indexOf(`
`))&&O<L&&N<b.byteLength;)V+=X,O+=X.length,N+=128,X=String.fromCharCode.apply(null,new Uint16Array(b.subarray(N,N+128)));return-1<I?(R!==!1&&(b.pos+=O+I+1),V+X.slice(0,I)):!1},d=function(b){let L=/^#\?(\S+)/,R=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,F=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,N=/^\s*FORMAT=(\S+)\s*$/,I=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,O={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},V,X;for((b.pos>=b.byteLength||!(V=u(b)))&&a(1,"no header found"),(X=V.match(L))||a(3,"bad initial token"),O.valid|=1,O.programtype=X[1],O.string+=V+`
`;V=u(b),V!==!1;){if(O.string+=V+`
`,V.charAt(0)==="#"){O.comments+=V+`
`;continue}if((X=V.match(R))&&(O.gamma=parseFloat(X[1])),(X=V.match(F))&&(O.exposure=parseFloat(X[1])),(X=V.match(N))&&(O.valid|=2,O.format=X[1]),(X=V.match(I))&&(O.valid|=4,O.height=parseInt(X[1],10),O.width=parseInt(X[2],10)),O.valid&2&&O.valid&4)break}return O.valid&2||a(3,"missing format specifier"),O.valid&4||a(3,"missing image size specifier"),O},m=function(b,L,R){let F=L;if(F<8||F>32767||b[0]!==2||b[1]!==2||b[2]&128)return new Uint8Array(b);F!==(b[2]<<8|b[3])&&a(3,"wrong scanline width");let N=new Uint8Array(4*L*R);N.length||a(4,"unable to allocate buffer space");let I=0,O=0,V=4*F,X=new Uint8Array(4),H=new Uint8Array(V),Q=R;for(;Q>0&&O<b.byteLength;){O+4>b.byteLength&&a(1),X[0]=b[O++],X[1]=b[O++],X[2]=b[O++],X[3]=b[O++],(X[0]!=2||X[1]!=2||(X[2]<<8|X[3])!=F)&&a(3,"bad rgbe scanline format");let q=0,K;for(;q<V&&O<b.byteLength;){K=b[O++];let gt=K>128;if(gt&&(K-=128),(K===0||q+K>V)&&a(3,"bad scanline data"),gt){let Ut=b[O++];for(let Z=0;Z<K;Z++)H[q++]=Ut}else H.set(b.subarray(O,O+K),q),q+=K,O+=K}let mt=F;for(let gt=0;gt<mt;gt++){let Ut=0;N[I]=H[gt+Ut],Ut+=F,N[I+1]=H[gt+Ut],Ut+=F,N[I+2]=H[gt+Ut],Ut+=F,N[I+3]=H[gt+Ut],I+=4}Q--}return N},f=function(b,L,R,F){let N=b[L+3],I=Math.pow(2,N-128)/255;R[F+0]=b[L+0]*I,R[F+1]=b[L+1]*I,R[F+2]=b[L+2]*I,R[F+3]=1},_=function(b,L,R,F){let N=b[L+3],I=Math.pow(2,N-128)/255;R[F+0]=$i.toHalfFloat(Math.min(b[L+0]*I,65504)),R[F+1]=$i.toHalfFloat(Math.min(b[L+1]*I,65504)),R[F+2]=$i.toHalfFloat(Math.min(b[L+2]*I,65504)),R[F+3]=$i.toHalfFloat(1)},p=new Uint8Array(t);p.pos=0;let g=d(p),y=g.width,w=g.height,E=m(p.subarray(p.pos),y,w),C,T,x;switch(this.type){case Ke:x=E.length/4;let b=new Float32Array(x*4);for(let R=0;R<x;R++)f(E,R*4,b,R*4);C=b,T=Ke;break;case ve:x=E.length/4;let L=new Uint16Array(x*4);for(let R=0;R<x;R++)_(E,R*4,L,R*4);C=L,T=ve;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:y,height:w,data:C,header:g.string,gamma:g.gamma,exposure:g.exposure,type:T,colorSpace:Kn,minFilter:_e,magFilter:_e,generateMipmaps:!1,flipY:!0}}setDataType(t){return this.type=t,this}};var Ld={type:"change"},ih={type:"start"},Nd={type:"end"},cl=new Qn,Dd=new di,rx=Math.cos(70*kc.DEG2RAD),De=new B,ai=2*Math.PI,te={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},eh=1e-6,hl=class extends Dr{constructor(t,e=null){super(t,e),this.state=te.NONE,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Dn.ROTATE,MIDDLE:Dn.DOLLY,RIGHT:Dn.PAN},this.touches={ONE:Nn.ROTATE,TWO:Nn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new Je,this._lastTargetPosition=new B,this._quat=new Je().setFromUnitVectors(t.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Vs,this._sphericalDelta=new Vs,this._scale=1,this._panOffset=new B,this._rotateStart=new yt,this._rotateEnd=new yt,this._rotateDelta=new yt,this._panStart=new yt,this._panEnd=new yt,this._panDelta=new yt,this._dollyStart=new yt,this._dollyEnd=new yt,this._dollyDelta=new yt,this._dollyDirection=new B,this._mouse=new yt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ox.bind(this),this._onPointerDown=ax.bind(this),this._onPointerUp=lx.bind(this),this._onContextMenu=mx.bind(this),this._onMouseWheel=ux.bind(this),this._onKeyDown=dx.bind(this),this._onTouchStart=fx.bind(this),this._onTouchMove=px.bind(this),this._onMouseDown=cx.bind(this),this._onMouseMove=hx.bind(this),this._interceptControlDown=gx.bind(this),this._interceptControlUp=_x.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=te.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Ld),this.update(),this.state=te.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;De.copy(e).sub(this.target),De.applyQuaternion(this._quat),this._spherical.setFromVector3(De),this.autoRotate&&this.state===te.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=ai:i>Math.PI&&(i-=ai),s<-Math.PI?s+=ai:s>Math.PI&&(s-=ai),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(De.setFromSpherical(this._spherical),De.applyQuaternion(this._quatInverse),e.copy(this.target).add(De),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=De.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new B(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new B(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=De.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(cl.origin.copy(this.object.position),cl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(cl.direction))<rx?this.object.lookAt(this.target):(Dd.setFromNormalAndCoplanarPoint(this.object.up,this.target),cl.intersectPlane(Dd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>eh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>eh||this._lastTargetPosition.distanceToSquared(this.target)>eh?(this.dispatchEvent(Ld),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ai/60*this.autoRotateSpeed*t:ai/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){De.setFromMatrixColumn(e,0),De.multiplyScalar(-t),this._panOffset.add(De)}_panUp(t,e){this.screenSpacePanning===!0?De.setFromMatrixColumn(e,1):(De.setFromMatrixColumn(e,0),De.crossVectors(this.object.up,De)),De.multiplyScalar(t),this._panOffset.add(De)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;De.copy(s).sub(this.target);let r=De.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ai*this._rotateDelta.x/e.clientHeight),this._rotateUp(ai*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ai*this._rotateDelta.x/e.clientHeight),this._rotateUp(ai*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new yt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function ax(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function ox(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function lx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Nd),this.state=te.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function cx(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Dn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=te.DOLLY;break;case Dn.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=te.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=te.ROTATE}break;case Dn.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=te.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=te.PAN}break;default:this.state=te.NONE}this.state!==te.NONE&&this.dispatchEvent(ih)}function hx(n){switch(this.state){case te.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case te.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case te.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function ux(n){this.enabled===!1||this.enableZoom===!1||this.state!==te.NONE||(n.preventDefault(),this.dispatchEvent(ih),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Nd))}function dx(n){this.enabled!==!1&&this._handleKeyDown(n)}function fx(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Nn.ROTATE:if(this.enableRotate===!1){this.state=te.NONE;break}this._handleTouchStartRotate(n),this.state=te.TOUCH_ROTATE;break;case Nn.PAN:if(this.enablePan===!1){this.state=te.NONE;break}this._handleTouchStartPan(n),this.state=te.TOUCH_PAN;break;default:this.state=te.NONE}break;case 2:switch(this.touches.TWO){case Nn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=te.TOUCH_DOLLY_PAN;break;case Nn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=te.TOUCH_DOLLY_ROTATE;break;default:this.state=te.NONE}break;default:this.state=te.NONE}this.state!==te.NONE&&this.dispatchEvent(ih)}function px(n){switch(this._trackPointer(n),this.state){case te.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case te.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case te.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case te.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=te.NONE}}function mx(n){this.enabled!==!1&&n.preventDefault()}function gx(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function _x(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Zs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var mi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},xx=new es(-1,1,1,-1,0,1),nh=class extends Ti{constructor(){super(),this.setAttribute("position",new ii([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ii([0,2,0,0,2,0],2))}},vx=new nh,kn=class{constructor(t){this._mesh=new Fe(vx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,xx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var ul=class extends mi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof be?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=pn.clone(t.uniforms),this.material=new be({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new kn(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Kr=class extends mi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},dl=class extends mi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var fl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new yt);this._width=i.width,this._height=i.height,e=new Se(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ve}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ul(Zs),this.copyPass.material.blending=dn,this.timer=new Ir}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Kr!==void 0&&(a instanceof Kr?i=!0:a instanceof dl&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new yt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var pl=class extends mi{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ot}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Ud={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ot(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Js=class n extends mi{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new yt(t.x,t.y):new yt(256,256),this.clearColor=new Ot(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Se(r,a,{type:ve,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Se(r,a,{type:ve,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Se(r,a,{type:ve,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Ud;this.highPassUniforms=pn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new be({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new yt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=pn.clone(Zs.uniforms),this.blendMaterial=new be({uniforms:this.copyUniforms,vertexShader:Zs.vertexShader,fragmentShader:Zs.fragmentShader,premultipliedAlpha:!0,blending:Nr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ot,this._oldClearAlpha=1,this._basic=new Os,this._fsQuad=new kn(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new yt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new be({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new yt(.5,.5)},direction:{value:new yt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new be({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Js.BlurDirectionX=new yt(1,0);Js.BlurDirectionY=new yt(0,1);var Qr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var ml=class extends mi{constructor(){super(),this.isOutputPass=!0,this.uniforms=pn.clone(Qr.uniforms),this.material=new Bs({name:Qr.name,uniforms:this.uniforms,vertexShader:Qr.vertexShader,fragmentShader:Qr.fragmentShader}),this._fsQuad=new kn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},qt.getTransfer(this._outputColorSpace)===Jt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ur?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Or?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Fr?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Br?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ss?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===zr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===kr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Bd='"Liberation Sans","Noto Sans",Arial,sans-serif',ee=(n,t,e,i,s,r="#16181a",a=700,o="center")=>{n.fillStyle=r,n.font=`${a} ${s}px ${Bd}`,n.textAlign=o,n.textBaseline="middle",n.fillText(t,e,i)},Qi=n=>(t,e,i)=>{t.fillStyle="#f4f4ee",t.fillRect(0,0,e,i),t.strokeStyle="#1a1c1e",t.lineWidth=i*.05,t.strokeRect(i*.07,i*.07,e-i*.14,i-i*.14),ee(t,n,e/2,i*.53,Math.min(i*.66,e/n.length*1.25))},Ks=(n,t,e)=>(i,s,r)=>{i.fillStyle="#d9dbdc",i.fillRect(0,0,s,r),ee(i,n,s/2,r*.095,r*.125),Array.isArray(t)?(ee(i,t[0],s*.24,r*.245,r*.085),ee(i,t[1],s*.77,r*.245,r*.085)):ee(i,t,s/2,r*.245,Math.min(r*.1,s/t.length*1.3),"#23272a",700),e&&(i.fillStyle=e,i.fillRect(s*.08,r*.925,s*.84,r*.03))},sh=(n,t)=>(e,i,s)=>{e.fillStyle="#e9eae6",e.fillRect(0,0,i,s),ee(e,n,i/2,s*.3,s*.36),ee(e,t,i/2,s*.74,s*.22,"#3a3f44",500)},kd={E_1S1:Qi("1S1"),E_1S2:Qi("1S2"),E_1A:Qi("1A"),E_B1:Qi("B1"),E_B2:Qi("B2"),E_2Y1:Qi("2Y1"),E_M1:Qi("M1"),E_ev0:Qi("1Y1"),E_ev1:Qi("2Y1"),E_ev2:Qi("\u2013"),E_s1:Ks("S1","D\xC9PART","#1e9a4a"),E_s2:Ks("S2","R\xC9ARM.","#1c56b0"),E_h1:Ks("H1","PR\xCAT","#1e9a4a"),E_h2:Ks("H2","D\xC9FAUT","#c22"),E_h3:Ks("H3","INFO","#e08a10"),E_s3:Ks("S3",["MANU","AUTO"],"#555b60"),E_au:(n,t,e)=>{let i=t/2;n.fillStyle="#f2c10a",n.fillRect(0,0,t,e),n.save(),n.translate(i,i),n.fillStyle="#15171a",n.font=`700 ${t*.098}px ${Bd}`,n.textAlign="center",n.textBaseline="middle";let s="ARR\xCAT D'URGENCE";for(let r=0;r<s.length;r++)n.save(),n.rotate((r-(s.length-1)/2)*.215),n.fillText(s[r],0,-i*.84),n.restore();n.restore()},E_api:(n,t,e)=>{n.fillStyle="#35393d",n.fillRect(0,0,t,e);let i=t/.064;for(let s=0;s<14;s++)ee(n,s,(.00245+s*.0045)*i,e*.1,e*.125,"#dfe5e8",500);for(let s=0;s<10;s++)ee(n,s,(.00245+s*.0045)*i,e*.66,e*.125,"#dfe5e8",500);ee(n,"%I0",t*.965,e*.1,e*.1,"#7fd0a4",700,"right"),ee(n,"%Q0",t*.8,e*.88,e*.12,"#7fd0a4",700),n.fillStyle="#6a7278",n.fillRect(t*.02,e*.48,t*.96,e*.012)},E_api_nom:(n,t,e)=>{n.fillStyle="#35393d",n.fillRect(0,0,t,e),ee(n,"VOLT C24R",t*.03,e*.55,e*.62,"#eef2f4",700,"left"),ee(n,"24 E/S",t*.97,e*.55,e*.48,"#9fb0b8",500,"right")},E_alim:(n,t,e)=>{n.fillStyle="#e6e7e3",n.fillRect(0,0,t,e),ee(n,"24 V \u2393",t/2,e*.26,e*.22),ee(n,"5 A",t/2,e*.52,e*.18),ee(n,"DC OK",t/2,e*.82,e*.11,"#3a3f44",600)},E_dj0:sh("Q1","C6"),E_dj1:sh("Q2","C2"),E_km1:sh("KM1","24 V"),E_secu:(n,t,e)=>{n.fillStyle="#f0c419",n.fillRect(0,0,t,e),ee(n,"KS1",t/2,e*.2,e*.16),ee(n,"S\xC9CURIT\xC9",t/2,e*.42,Math.min(e*.1,t*.17)),ee(n,"S11 S12",t/2,e*.66,e*.085,"#333",500),ee(n,"S21 S22",t/2,e*.8,e*.085,"#333",500)},E_mano:(n,t,e)=>{n.fillStyle="#f6f6f1",n.fillRect(0,0,t,e),n.save(),n.translate(t/2,e/2);let i=t/2;for(let s=0;s<=50;s++){let r=(-225+s*5.4)*Math.PI/180,a=s%5==0;n.strokeStyle="#15171a",n.lineWidth=i*(a?.035:.016),n.beginPath(),n.moveTo(Math.cos(r)*i*.9,Math.sin(r)*i*.9),n.lineTo(Math.cos(r)*i*(a?.74:.81),Math.sin(r)*i*(a?.74:.81)),n.stroke(),s%10==0&&ee(n,s/5,Math.cos(r)*i*.55,Math.sin(r)*i*.55,i*.24)}n.strokeStyle="#1e9a4a",n.lineWidth=i*.07,n.beginPath(),n.arc(0,0,i*.95,-90*Math.PI/180,-36*Math.PI/180),n.stroke(),ee(n,"bar",0,i*.62,i*.18,"#15171a",500),n.restore()},E_marque:(n,t,e)=>{n.fillStyle="#0d0e10",n.fillRect(0,0,t,e),ee(n,'VOLT HMI 7"',t/2,e*.55,e*.72,"#c9d2d8",700)},E_plaque:(n,t,e)=>{n.fillStyle="#c9cccd",n.fillRect(0,0,t,e),n.strokeStyle="#33383c",n.lineWidth=3,n.strokeRect(6,6,t-12,e-12),ee(n,"VOLT ATELIER",t*.05,e*.17,e*.15,"#16181a",700,"left"),[["Poste","P01 \u2013 Insertion"],["Air","6 bar"],["Commande","24 V \u2393"],["Ann\xE9e","2027"]].forEach(([i,s],r)=>{let a=e*(.38+r*.165);ee(n,i,t*.05,a,e*.105,"#3a4045",500,"left"),ee(n,s,t*.4,a,e*.115,"#16181a",700,"left")})},E_attention:(n,t,e)=>Fd(n,t,e,"!"),E_danger:(n,t,e)=>Fd(n,t,e,"\u26A1"),E_titre:(n,t,e)=>{n.fillStyle="#1f2a36",n.fillRect(0,0,t,e),ee(n,"POSTE 01",t*.04,e*.53,e*.5,"#f2f5f7",700,"left"),ee(n,"Insertion des contacts",t*.96,e*.54,e*.3,"#a9c0cf",500,"right")},E_bacR:(n,t,e)=>Od(n,t,e,"REBUT","#b3171a"),E_bacV:(n,t,e)=>Od(n,t,e,"BONNES","#13803a"),E_coffret:()=>{}};function Od(n,t,e,i,s){n.fillStyle="#f5f5f0",n.fillRect(0,0,t,e),n.fillStyle=s,n.fillRect(0,0,t,e*.16),ee(n,i,t/2,e*.6,Math.min(e*.5,t/i.length*1.3))}function Fd(n,t,e,i){n.fillStyle="#f5c211",n.fillRect(0,0,t,e);let s=Math.min(t/1.06,e)*.47;n.save(),n.translate(t/2,e*.5+s*.22),n.lineJoin="round",n.beginPath();for(let r=0;r<3;r++){let a=-Math.PI/2+r*2*Math.PI/3;n[r?"lineTo":"moveTo"](Math.cos(a)*s,Math.sin(a)*s)}n.closePath(),n.lineWidth=s*.17,n.strokeStyle="#111",n.stroke(),i=="!"?ee(n,"!",0,s*.06,s*.95,"#111",800):(n.fillStyle="#111",n.beginPath(),[[.12,-.62],[-.26,.06],[-.02,.04],[-.14,.4],[-.24,.34],[-.12,.56],[.08,.36],[-.03,.38],[.22,-.1],[-.02,-.08],[.24,-.62]].forEach(([r,a],o)=>n[o?"lineTo":"moveTo"](r*s,a*s)),n.fill()),n.restore()}var yx={alu:[.78,.79,.8,.34,1,"alu",7,.16,.7],alu_fonte:[.6,.61,.63,.52,1,"fonte",34,.9,.9],chrome:[.86,.87,.88,.08,1],inox:[.64,.64,.645,.27,1,"alu",30,.14,.6],acier_noir:[.05,.05,.055,.42,.6,"peint",20,.5,.6],laiton:[.83,.62,.28,.24,1,"alu",40,.14,.5],peint_gris:[.56,.58,.58,.44,0,"peint",15,.55,.7],peint_sombre:[.055,.075,.1,.42,0,"peint",15,.55,.7],peint_bleu:[.02,.11,.28,.38,0,"peint",15,.5,.6],stratifie:[.5,.515,.525,.36,0,"plast",9,.22,.55],plaque:[.66,.67,.66,.5,0,"peint",18,.5,.6],pl_noir:[.022,.022,.024,.46,0,"plast",22,.5,.7],pl_gris:[.38,.4,.41,.5,0,"plast",22,.45,.6],pl_clair:[.62,.63,.62,.47,0,"plast",26,.4,.6],pl_blanc:[.8,.8,.78,.42,0,"plast",26,.3,.5],pl_vert:[.03,.34,.13,.42,0,"plast",24,.4,.6],pl_rouge:[.55,.02,.02,.36,0,"plast",24,.3,.5],pl_bleu:[.02,.13,.45,.36,0,"plast",24,.4,.5],pl_jaune:[.88,.58,.02,.42,0,"plast",24,.4,.5],pl_orange:[.8,.25,.02,.42,0,"plast",24,.4,.5],caoutchouc:[.02,.02,.02,.78,0,"plast",20,.8,.4],tuyau_bleu:[.02,.19,.62,.24,0],tuyau_noir:[.015,.015,.017,.3,0],cable_gris:[.2,.21,.22,.55,0],cable_noir:[.018,.018,.02,.5,0],cable_orange:[.75,.22,.02,.5,0],fil_bleu:[.02,.07,.35,.45,0],fil_rouge:[.5,.02,.02,.45,0],bac_rouge:[.5,.03,.025,.42,0,"plast",14,.8,.8],bac_vert:[.02,.3,.12,.42,0,"plast",14,.8,.8],verre:[.9,.95,1,.04,0],ecran:[.01,.012,.016,.1,0],trou:[.01,.01,.01,.6,0],etiquette:[.8,.8,.8,.42,0],led:[.1,.1,.1,.3,0],tapis:[.03,.115,.078,.62,0,"tapis",26,.8,.6]},zd={v:[.12,1,.28],r:[1,.07,.04],o:[1,.42,.03],b:[.25,.55,1],w:[1,.97,.92]};zt.tonemapping_pars_fragment=zt.tonemapping_pars_fragment.replace("color = agxDefaultContrastApprox( color );","color = agxDefaultContrastApprox( color ); { float gris = dot( color, vec3( .2126, .7152, .0722 ) ); color = max( vec3( 0. ), pow( max( color, 0. ), vec3( 1.32 ) ) * 1.08 ); gris = dot( color, vec3( .2126, .7152, .0722 ) ); color = mix( vec3( gris ), color, 1.20 ); }");var Vd=new Qt().makeRotationX(-Math.PI/2),Mx={ensemble:[[1.02,-2.02,1.86],[-.02,-.02,1.03]],verin:[[.1,-.92,1.38],[-.27,.01,.985]],tapis:[[.62,-.88,1.5],[.24,-.02,.97]],armoire:[[-.06,-.8,1.43],[-.06,.17,1.38]],pupitre:[[-.17,-1.1,1.44],[-.15,-.42,.83]],controle:[[.33,-.5,1.24],[0,0,1.03]]},ta=n=>new B(n[0],n[2],-n[1]),Sx=`
float lumi = -1.;
#if defined( RE_IndirectDiffuse )
  #ifdef USE_LIGHTMAP
    vec3 cuit = texture2D( lightMap, vLightMapUv ).rgb; cuit *= cuit * uLmax; irradiance += cuit * PI * uAmb; lumi = dot( cuit, vec3( .33 ) );
  #elif defined( LUM_SOMMET )
    vec3 cuit = vLum * vLum * 8.; irradiance += cuit * PI * uAmb; lumi = dot( cuit, vec3( .33 ) );
  #elif defined( USE_ENVMAP )
    irradiance += getIBLIrradiance( geometryNormal ) * uOcc;
  #endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
  float cache = lumi < 0. ? uOcc : smoothstep( -.05, .42, lumi ) * .93 + .07;
  cache = mix( cache, sqrt( cache ), material.roughness );
  radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness ) * cache;
  #ifdef USE_CLEARCOAT
    clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness ) * cache;
  #endif
#endif`,gl=class{constructor(t,e={}){this.q=e.qualite??2,this.toile=t,this.sur=e.surClic||(()=>{}),this.surE=e.surEcran||(()=>{});let i=this.r=new rl({canvas:t,antialias:this.q<2,powerPreference:"high-performance",preserveDrawingBuffer:!!e.photo});i.toneMapping=ss,i.toneMappingExposure=1.18,i.shadowMap.enabled=!0,i.shadowMap.type=is,i.shadowMap.autoUpdate=!1,i.info.autoReset=!0,this.sc=new fr,this.cam=new Ze(30,1,.02,60),this.monde=new Wi,this.monde.matrixAutoUpdate=!1,this.monde.matrix.copy(Vd),this.sc.add(this.monde),this.sc.matrixWorldAutoUpdate=!0;let s=this.ctl=new hl(this.cam,t);s.enableDamping=!0,s.dampingFactor=.09,s.minDistance=.25,s.maxDistance=3.4,s.maxPolarAngle=1.62,s.minPolarAngle=.25,s.panSpeed=.6,s.rotateSpeed=.6,s.zoomSpeed=.7,this.uni={uAmb:{value:.86},uLmax:{value:2},uTemps:{value:0}},this.noeuds={},this.leds={},this.cibles=[],this.sale=!0,this.anim=null,this._clics(),this.cadrer("ensemble",!0)}async charger(t=""){let e=new Er,i=(_,p=!0)=>e.loadAsync(t+_).catch(async()=>{let g=await fetch(t+_);if(!g.ok)throw new Error(_);return new Oe(await createImageBitmap(await g.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}))}).then(g=>(g.needsUpdate=!0,g.flipY=!1,g.colorSpace=Bi,p&&(g.wrapS=g.wrapT=Jn),g.anisotropy=8,g)),s=["alu","peint","plast","fonte","tapis","beton"],[r,a,o,l,c,...h]=await Promise.all([fetch(t+"poste.bin").then(_=>_.arrayBuffer()),new ll().loadAsync(t+"sonde.hdr"),i("fond.webp",!1),i("lumiere.webp",!1),i("lumiere_sol.webp",!1),...s.map(_=>i(_+".webp"))]);this.tex=Object.fromEntries(s.map((_,p)=>[_,h[p]])),l.channel=c.channel=1,l.anisotropy=4,this.lm=l,a.mapping=rs;let u=new $s(this.r);this.env=u.fromEquirectangular(a).texture,a.dispose(),u.dispose(),this.sc.environment=this.env;let d=new DataView(r).getUint32(4,!0),m=JSON.parse(new TextDecoder().decode(new Uint8Array(r,8,d))),f=8+d;this.sol=m.sol,this.reperes=m.reperes;for(let _ of m.mailles)this._maille(_,r,f,c);this._fond(o),this._lampes(),this._pieces(),this.q>=2&&this._effets(),this.taille()}_geo(t,e,i){let s=new Ti,r=new Float32Array(t.nv*3),a=new Uint16Array(e,i+t.p,t.nv*4);for(let o=0;o<t.nv;o++)for(let l=0;l<3;l++)r[o*3+l]=a[o*4+l]/65535*t.hi[l]+t.lo[l];return s.setAttribute("position",new Ue(r,3)),s.setAttribute("normal",new Ue(new Int8Array(e,i+t.no,t.nv*4),4,!0)),s.setAttribute("uv",new Ue(Float32Array.from(new Uint16Array(e,i+t.uv,t.nv*2),$i.fromHalfFloat),2)),s.setIndex(new Ue(t.w==4?new Uint32Array(e,i+t.ix,t.ni):new Uint16Array(e,i+t.ix,t.ni),1)),t.lm!=null&&s.setAttribute("uv1",new Ue(new Uint16Array(e,i+t.lm,t.nv*2),2,!0)),t.l!=null&&s.setAttribute("lum",new Ue(new Uint8Array(e,i+t.l,t.nv*4),4,!0)),s}matiere(t,{lm:e,lum:i,occ:s=.8,clone:r}={}){let a=t+(e?"+":"")+(i?"*":"")+s;if(this._m??={},!r&&this._m[a])return this._m[a];let[o,l,c,h,u,d,m,f=0,_=0]=yx[t],p=new ks({color:new Ot(o,l,c),roughness:h,metalness:u,envMapIntensity:1});if(p.userData.occ={value:s},d){let y=this.tex[d].clone();y.repeat.set(m,m),y.needsUpdate=!0,p.normalMap=y,p.normalScale.set(f,f)}e&&(p.lightMap=this.lm),i&&(p.defines={...p.defines,LUM_SOMMET:""}),t=="verre"&&(p.transparent=!0,p.opacity=.16,p.depthWrite=!1);let g=this.uni;return p.onBeforeCompile=y=>{y.uniforms.uAmb=g.uAmb,y.uniforms.uLmax=g.uLmax,y.uniforms.uOcc=p.userData.occ,i&&(y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 lum; varying vec3 vLum;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLum = lum.rgb;`)),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
uniform float uAmb, uLmax, uOcc;${i?"varying vec3 vLum;":""}`).replace("#include <roughnessmap_fragment>",d?`vec3 grain = texture2D( normalMap, vNormalMapUv ).xyz; float roughnessFactor = clamp( roughness * ( 1. + ( grain.z - .5 ) * ${_.toFixed(2)} * 2. ), .04, 1. );`:"float roughnessFactor = roughness;").replace("#include <normal_fragment_maps>",d?"vec3 mapN; mapN.xy = ( grain.xy * 2. - 1. ) * normalScale; mapN.z = sqrt( max( 0., 1. - dot( mapN.xy, mapN.xy ) ) ); normal = normalize( tbn * mapN );":"").replace("#include <lights_fragment_maps>",Sx).replace("#include <opaque_fragment>",`outgoingLight = clamp( outgoingLight, vec3( 0. ), vec3( 7. ) );
#include <opaque_fragment>`)},p.customProgramCacheKey=()=>"p"+!!d+_+!!e+!!i,r||(this._m[a]=p),p}_maille(t,e,i,s){let r=t.n,a=this._geo(t,e,i),o,l=r.startsWith("D_");if(r=="SOL"){o=this._matSol(s);let u=new Fe(a,o);u.receiveShadow=!1,u.renderOrder=-1,this.monde.add(u);return}if(r.startsWith("E_")?o=this._plaque(r,a):r=="D_ecran"?(o=new ks({color:329223,roughness:.12,metalness:0,emissive:16777215,emissiveIntensity:.9}),this.ecran=o):t.m=="led"?(o=this.matiere("led",{clone:!0,occ:.8}),this._led(r,o)):o=this.matiere(t.m,{lm:r=="G",lum:r=="P",occ:l?.82:1,clone:r=="D_tapis"}),r.startsWith("D_piece")){(this._pc??=[]).push([r,a,o]);return}let c=new Fe(a,o);if(c.castShadow=t.m!="verre"&&!r.startsWith("E_")&&t.m!="led",c.receiveShadow=!0,c.name=r,!l){c.matrixAutoUpdate=!1,this.monde.add(c);return}let h=this.noeuds[r];h||(h=this.noeuds[r]=new Wi,this.reperes[r]&&(h.matrix.fromArray(this.reperes[r]),h.matrix.decompose(h.position,h.quaternion,h.scale)),h.userData.q0=h.quaternion.clone(),h.userData.p0=h.position.clone(),this.monde.add(h)),h.add(c),r=="D_tapis"&&(this.tapis=o)}_led(t,e){let i=/h1|col_v|li|lq|l_run|l_stat|l_pwr|l_24v|l_ihm/.test(t)?"v":/h2|col_r|l_err/.test(t)?"r":/h3|col_o/.test(t)?"o":t=="D_anneau"?"w":/1S|l_rel|ev|B\d/.test(t)?"o":"v",s=zd[i],r=/h\d$|col_/.test(t);e.color.setRGB(...s.map(a=>r?.05+a*.42:.03+a*.13)),e.roughness=r?.18:.3,e.emissive=new Ot(...s),e.emissiveIntensity=0,this.leds[t.slice(2)]={m:e,v:0,but:0,f:r?2.6:t=="D_anneau"?1.7:5.5}}_plaque(t,e){let i=e.attributes.position,s=e.attributes.uv,r=new B,a=new B,o=.02,l=.02;for(let m=0;m<i.count;m++)for(let f=0;f<m;f++){r.fromBufferAttribute(i,m),a.fromBufferAttribute(i,f);let _=r.distanceTo(a),p=Math.abs(s.getX(m)-s.getX(f)),g=Math.abs(s.getY(m)-s.getY(f));p>.9&&g<.1&&(o=_),g>.9&&p<.1&&(l=_)}let c=Math.min(14e3,1024/o,1024/l),h=document.createElement("canvas");h.width=Math.max(16,o*c),h.height=Math.max(16,l*c),kd[t]?.(h.getContext("2d"),h.width,h.height);let u=new Fs(h);u.colorSpace=je,u.anisotropy=8;let d=this.matiere("etiquette",{clone:!0,occ:.75});if(d.color.set(16777215),d.map=u,/_au$|mano/.test(t)){d.alphaTest=.5;let m=h.getContext("2d");m.globalCompositeOperation="destination-in",m.beginPath(),m.arc(h.width/2,h.height/2,h.width/2-1,0,7),m.fill()}return d.polygonOffset=!0,d.polygonOffsetFactor=-1,d}_matSol(t){return new be({uniforms:this.uSol={ls:{value:t},fond:{value:null},beton:{value:this.tex.beton},lmax:this.uni.uLmax,ref:{value:.86}},transparent:!0,depthWrite:!0,vertexShader:"attribute vec2 uv1; varying vec2 vU; varying vec3 vP; void main(){ vU=uv1; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`uniform sampler2D ls,fond,beton; uniform float lmax,ref; varying vec2 vU; varying vec3 vP;
        void main(){ vec3 d=normalize(vP-vec3(0.,1.25,.25)); vec2 u=vec2(atan(d.z,d.x)/6.2831853+.5,.5-asin(d.y)/3.14159265); vec3 f=textureLod(fond,u,0.).rgb; f*=f*8.;
        vec3 l=texture2D(ls,vU).rgb; l*=l*lmax; float r=length(vP.xz-vec2(.1,-.1)); float k=mix(clamp(dot(l,vec3(.333))/ref,0.,1.1),1.,smoothstep(1.7,2.45,r));
        float b=texture2D(beton,vP.xz*.55).g*.6+texture2D(beton,vP.zx*1.9).g*.4; gl_FragColor=vec4(f*k*mix(.62+.76*b,1.,smoothstep(1.2,3.,r)),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }`})}_fond(t){t.wrapS=Jn,t.generateMipmaps=!1,t.minFilter=_e,this.uSol&&(this.uSol.fond.value=t);let e=new Cn(30,7.5,26);e.translate(0,3.75-.002,0);let i=new be({side:Ge,depthWrite:!1,uniforms:{fond:{value:t}},vertexShader:"varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D fond; varying vec3 vP; void main(){ vec3 d=normalize(vP-vec3(0.,1.25,.25)); vec3 f=textureLod(fond,vec2(atan(d.z,d.x)/6.2831853+.5,.5-asin(d.y)/3.14159265),0.).rgb; gl_FragColor=vec4(f*f*8.,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}),s=new Fe(e,i);s.renderOrder=-2,s.frustumCulled=!1,this.sc.add(s)}_lampes(){let t=this.cle=new Pr(16773600,2.9);t.position.copy(ta([-1.15,-1.55,3.2])),t.target.position.set(0,1.05,0),this.sc.add(t,t.target),t.castShadow=!0;let e=t.shadow;e.mapSize.setScalar([1024,2048,4096][this.q]),e.radius=2.4,e.bias=-2e-4,e.normalBias=.0012;let i=e.camera;i.left=-.82,i.right=.82,i.top=.82,i.bottom=-.78,i.near=1.2,i.far=4.2,this.spot=[];for(let[s,r]of[["col_v","v"],["col_o","o"],["col_r","r"]]){let a=new Rr(new Ot(...zd[r]),0,.9,2);a.position.copy(ta([.565,.2,1.79])),this.sc.add(a),this.spot.push([s,a])}}_pieces(){this.inst=[];let t=40;for(let[e,i,s]of this._pc){let r=new xr(i,s,t);r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,r.count=0,this.monde.add(r),this.inst.push([e=="D_piece"?0:e=="D_piece_ok"?1:2,r])}}_effets(){let t=new Se(4,4,{type:ve,samples:4}),e=this.comp=new fl(this.r,t);e.addPass(new pl(this.sc,this.cam)),this.bloom=new Js(new yt(256,256),.2,.55,1.6),e.addPass(this.bloom),e.addPass(new ml)}taille(){let t=this.toile,e=t.clientWidth||800,i=t.clientHeight||500,s=Math.min(window.devicePixelRatio||1,this.q>=2?2:1.25)*(this.echelle||1);this.r.setPixelRatio(s),this.r.setSize(e,i,!1),this.comp?.setPixelRatio(s),this.comp?.setSize(e,i),this.cam.aspect=e/i,this.cam.fov=e/i<1.45?2*Math.atan(Math.tan(15.5*Math.PI/180)*1.45/(e/i))*180/Math.PI:31,this.cam.updateProjectionMatrix()}cadrer(t,e){let[i,s]=Array.isArray(t)?t:Mx[t],r=ta(i),a=ta(s);if(e){this.cam.position.copy(r),this.ctl.target.copy(a),this.ctl.update();return}this.anim={t:0,p0:this.cam.position.clone(),v0:this.ctl.target.clone(),a:r,b:a}}etat(t){let e=this.noeuds,i=(f,_)=>Math.abs(f-_)>1e-5;if((!this._e||i(this._e.pos,t.pos))&&(e.D_tige.position.x=t.pos*.11,this.sale=!0),!this._e||i(this._e.tapis,t.tapis)){let f=this.tapis.normalMap;f.offset.x=-(t.tapis*f.repeat.x%1),e.D_gal1&&(e.D_gal1.rotation.y=0)}let s=(f,_,p)=>{let g=e[f];if(!g)return;let y=g.userData.v??=0,w=y+(_-y)*.5;if(i(y,w)){g.userData.v=w;let E=new B(0,0,1).applyQuaternion(g.userData.q0);g.position.copy(g.userData.p0).addScaledVector(E,-w*p),this.sale=!0}};s("D_s1",t.s1?1:0,.0032),s("D_s2",t.s2?1:0,.0032),s("D_au",t.au?1:0,.005);let r=(f,_,p)=>{let g=e[f];if(!g)return;let y=g.userData.a??=0,w=y+(_-y)*p;i(y,w)&&(g.userData.a=w,g.quaternion.copy(g.userData.q0).multiply(new Je().setFromAxisAngle(f=="D_aiguille"?new B(0,1,0):new B(0,0,1),w)),this.sale=!0)};r("D_s3",t.s3?-.79:.79,.35),r("D_aiguille",(-135+t.bar*27)*Math.PI/180,.08);let a=[0,0,0],o=new Qt,l=new Je,c=new Ui,h=new B(1,1,1),u=t.pieces.map(f=>[o.compose(new B(f.x,f.y,f.z),l.setFromEuler(c.set(f.rx||0,f.ry||0,f.rz||0)),h).clone(),f.ko]),d="";for(let[f,_]of this.inst){let p=0;for(let[g,y]of u)(f==0||f==2==!!y)&&_.setMatrixAt(p++,g);_.count!=p&&(this.sale=!0),_.count=p,_.instanceMatrix.needsUpdate=!0}let m=t.pieces.reduce((f,_)=>f+_.x*3.1+_.y*7.7+_.z*13.3+(_.rx||0),0);i(m,this._sg||0)&&(this.sale=!0),this._sg=m;for(let f in this.leds){let _=this.leds[f],p=+(t.led[f]||0);_.v+=(p-_.v)*(p>_.v?.75:.45),_.m.emissiveIntensity=_.v*_.f}for(let[f,_]of this.spot)_.intensity=(this.leds[f]?.v||0)*.05;this._e={pos:t.pos,tapis:t.tapis}}ecranSur(t){if(this.ecran){if(!this.ecran.emissiveMap){let e=new Fs(t);e.colorSpace=je,e.anisotropy=8,this.ecran.emissiveMap=e,this.ecran.needsUpdate=!0}this.ecran.emissiveMap.needsUpdate=!0}}_clics(){let t=this.toile,e=new Lr,i=new yt,s=l=>{if(!this.noeuds.D_s1)return;let c=t.getBoundingClientRect();i.set((l.clientX-c.left)/c.width*2-1,1-(l.clientY-c.top)/c.height*2),e.setFromCamera(i,this.cam);let h=null,u=1e9;for(let[d,m]of[["s1",.0185],["s2",.0185],["s3",.0195],["au",.027]]){let f=this.noeuds["D_"+d],_=f.userData.p0.clone().applyMatrix4(Vd),p=e.ray.distanceToPoint(_),g=_.distanceTo(this.cam.position);p<m+g*.004&&p<u&&(u=p,h=d)}return h},r=()=>{let l=this.noeuds.D_ecran?.children[0];if(!l)return null;let c=e.intersectObject(l)[0];return c?.uv?[c.uv.x,1-c.uv.y]:null},a=null;t.addEventListener("pointerdown",l=>{let c=l.button==0&&s(l);if(!c){let h=l.button==0&&r();h&&this.surE(...h,!0)&&(a="ecran",this.ctl.enabled=!1,t.setPointerCapture(l.pointerId),l.stopImmediatePropagation());return}a=c,this.ctl.enabled=!1,t.setPointerCapture(l.pointerId),this.sur(c,!0),l.stopImmediatePropagation()},{capture:!0});let o=l=>{a&&(a=="ecran"?this.surE(0,0,!1):this.sur(a,!1),a=null,this.ctl.enabled=!0,l.stopImmediatePropagation())};t.addEventListener("pointerup",o,{capture:!0}),t.addEventListener("pointercancel",o,{capture:!0}),t.addEventListener("pointermove",l=>{!a&&!l.buttons&&(t.style.cursor=s(l)?"pointer":"grab")})}baisser(){if(this._n=(this._n||0)+1,this._n==1)this.echelle=.8;else if(this._n==2)this.echelle=.66,this.bloom&&(this.bloom.enabled=!1);else if(this._n==3)this.cle.shadow.mapSize.setScalar(1024),this.cle.shadow.map?.dispose(),this.cle.shadow.map=null,this.sale=!0;else if(this._n==4)this.echelle=.5;else return;this.taille()}ecranDe(t){let e=ta(t).project(this.cam);return[(e.x+1)/2*this.toile.clientWidth,(1-e.y)/2*this.toile.clientHeight,e.z]}rendre(t=.016){if(this.anim){let i=this.anim;i.t=Math.min(1,i.t+t/.9);let s=i.t*i.t*(3-2*i.t);this.cam.position.lerpVectors(i.p0,i.a,s),this.ctl.target.lerpVectors(i.v0,i.b,s),i.t>=1&&(this.anim=null)}let e=this.ctl.target;e.x=Math.max(-.8,Math.min(.9,e.x)),e.y=Math.max(.6,Math.min(1.7,e.y)),e.z=Math.max(-.4,Math.min(.5,e.z)),this.ctl.update(),this.sale&&(this.r.shadowMap.needsUpdate=!0,this.sale=!1),this.comp?this.comp.render(t):this.r.render(this.sc,this.cam)}};var Gd=new URLSearchParams(location.search),Hd={LD:"Ladder",SFC:"GRAFCET",ST:"Texte structur\xE9"},bx=["Propri\xE9t\xE9s","Configuration","Programmation","Visualisation","Mise en service"],rh={0:["D\xE9marrage \xE0 froid","1 pendant le premier cycle apr\xE8s RUN"],1:["D\xE9marrage \xE0 chaud",""],4:["Horloge 10 ms","change d'\xE9tat tout seul"],5:["Horloge 100 ms","0,05 s \xE0 1, 0,05 s \xE0 0"],6:["Horloge 1 s","0,5 s \xE0 1, 0,5 s \xE0 0"],7:["Horloge 1 min","30 s \xE0 1, 30 s \xE0 0"],13:["Premier cycle","1 pendant le premier cycle apr\xE8s RUN"],18:["Erreur de calcul","division par z\xE9ro"]},ah=(n,t)=>({nom:t,lang:n,...n=="LD"?{reseaux:[Ol()]}:n=="ST"?{texte:""}:{etapes:[],trans:[]}}),_l=(n="Mon poste")=>({v:1,nom:n,auteur:"",desc:"",symboles:wh(),tm:{},c:{},kw:{},ecran:[],anim:["%I0.2","%I0.0","%I0.1","%Q0.0"],trace:["%I0.2","%I0.0","%I0.1","%I0.5","%Q0.0"],pou:[ah("LD","Programme principal")]}),Ei={get:n=>{try{return JSON.parse(localStorage.getItem("atelier:"+n))}catch{return null}},set:(n,t)=>{try{return localStorage.setItem("atelier:"+n,JSON.stringify(t)),!0}catch{return!1}},sup:n=>{try{localStorage.removeItem("atelier:"+n)}catch{}}},oh=class{constructor(){let t=new URLSearchParams(location.search),e=t.get("jeton");try{e?(sessionStorage.setItem("jeton",e),this.essai=t.get("carte")=="essai",history.replaceState(null,"",location.pathname)):e=sessionStorage.getItem("jeton")}catch{}this.j=e,this.ok=!1}async essayer(){if(this.j)try{this.info=await this.req("etat"),this.ok=!0}catch{}}async req(t,e){let i=await fetch("/api/"+t,{method:e===void 0?"GET":"POST",headers:{"X-Jeton":this.j,"Content-Type":"application/json"},body:e===void 0?void 0:JSON.stringify(e)});if(!i.ok)throw new Error(await i.text()||i.status);return i.json()}async liste(){return this.ok?this.req("projets"):Object.keys(Ei.get("projets")||{}).sort()}async lire(t){return this.ok?this.req("lire",{nom:t}):(Ei.get("projets")||{})[t]}async ecrire(t,e){if(this.ok)return this.req("ecrire",{nom:t,projet:e});let i=Ei.get("projets")||{};if(i[t]=e,!Ei.set("projets",i))throw new Error("plus de place")}async supprimer(t){if(this.ok)return this.req("supprimer",{nom:t});let e=Ei.get("projets")||{};delete e[t],Ei.set("projets",e)}},Tx=window.app=new class{constructor(){this.pont=new oh,this.poste=new ra,this.mod=2,this.pouSel=0,this.outil=null,this.dock=null,this.son=new fa,this.avSon={n:0},this.passe=[],this.futur=[],this.journal=[],this.tr=[],this.mode="sim",this.ilot={q:Array(10).fill(0),relie:!1},this.prefs={ex:0,reussis:[],...Ei.get("prefs")||{}},this.vusIndices={}}get enMarche(){return this.mode=="sim"&&this.auto.run}async lancer(){await this.pont.essayer(),this.pont.ok&&(this.prefs={...this.prefs,...await this.pont.req("prefs").catch(()=>({}))});let n=this.prefs.projet?await this.pont.lire(this.prefs.projet).catch(()=>null):null;this.poserProjet(n||Ei.get("encours")||_l(),!0),this.ecran=new da(this),this.construire(),this.choisirEx(this.prefs.ex??0,!0),this.boucle(),this.charger3D(),this.pont.ok&&this.prefs.mode=="api"&&this.pont.info.openplc?(this.basculerMode("api"),this.module(2)):this.projet.run1&&this.marche(),this.pont.essai&&ls("Essai avec la carte NVIDIA. Est-ce que la machine en 3D s'affiche bien ? Sans r\xE9ponse, l'affichage normal revient dans 45 secondes.","Oui, garder","Non").then(t=>this.pont.req("carte",{v:t?"oui":""}))}poserProjet(n,t){n={..._l(n.nom),...structuredClone(n)},n.pou=n.pou?.length?n.pou:_l().pou;let e=this.auto?.run;this.projet=n,this.auto=new sa(n),this.pouSel=Math.min(this.pouSel,n.pou.length-1),this.passe=[],this.futur=[],this.fige=this.photoP(),this.change=!1,t||(this.toutRefaire(),this.noter("Projet ouvert : "+n.nom))}photoP(){return JSON.stringify(this.projet)}modifier(n,t=0){let e=Date.now();(t!=2||e-(this._tape||0)>1200)&&(this.passe.push(this.fige),this.passe.length>120&&this.passe.shift()),t==2&&(this._tape=e),this.futur=[],n(),this.fige=this.photoP(),this.change=!0,this.recompiler(),t==0?this.editeur?.rendre():this.editeur?.animer?.(),this.apres()}recompiler(){let n=this.auto,t=n.prog,e=n.run;n.compiler(this.projet),this.ancien=e&&n.messages.some(i=>i.grave),this.ancien?n.prog=this._bon||t:this._bon=n.prog}apres(){clearTimeout(this._sauve),this._sauve=setTimeout(()=>{Ei.set("encours",this.projet),this.pont.ok&&this.prefs.projet&&this.enregistrer(!0)},1500),this.majGauche(),this.majDock(),this.majEtat()}retour(n){let[t,e]=n<0?[this.passe,this.futur]:[this.futur,this.passe];t.length&&(e.push(this.fige),this.projet=JSON.parse(this.fige=t.pop()),this.pouSel=Math.min(this.pouSel,this.projet.pou.length-1),this.recompiler(),this.change=!0,this.module(this.mod),this.apres())}async enregistrer(n){let t=this.prefs.projet;if(!t){t=this.projet.nom.replace(/[^\wÀ-ÿ .-]/g," ").trim()||"Mon poste";let e=await this.pont.liste().catch(()=>[]),i=2,s=t;for(;e.includes(s);)s=`${t} ${i++}`;t=s}try{await this.pont.ecrire(t,this.projet),this.prefs.projet=t,this.garderPrefs(),this.change=!1,this.majEtat(),n||ae(this.pont.ok?`Enregistr\xE9 dans Projets/Automates : ${t}.volt`:`Enregistr\xE9 dans ce navigateur : ${t}`)}catch(e){ae("Le projet n'a pas pu \xEAtre enregistr\xE9 : "+e.message,"non")}}garderPrefs(){let{projet:n,ex:t,reussis:e,qual:i,mode:s}=this.prefs;Ei.set("prefs",this.prefs),this.pont.ok&&this.pont.req("prefs",{projet:n,ex:t,reussis:e,qual:i,mode:s}).catch(()=>{})}async nouveau(){this.change&&!await ls("Commencer un nouveau projet ? Le projet actuel n'est pas enregistr\xE9.","Nouveau projet")||(this.prefs.projet=null,this.garderPrefs(),this.auto.arreter(),this.poserProjet(_l()),ae("Nouveau projet : les entr\xE9es et sorties sont c\xE2bl\xE9es, le programme est vide."))}get cadre(){return window.top!==window}exporter(){if(this.cadre){navigator.clipboard.writeText(JSON.stringify(this.projet)).then(()=>ae("Projet copi\xE9. Tu peux le coller dans l'Atelier d'un autre appareil : Projet, puis Coller un projet.")).catch(()=>ae("La copie n'est pas permise ici.","non"));return}let n=v("a",{href:URL.createObjectURL(new Blob([JSON.stringify(this.projet,null,1)],{type:"application/json"})),download:(this.projet.nom||"projet")+".volt"});n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),5e3)}coller(){let n=v("textarea.ch",{rows:5,placeholder:"Colle ici le projet copi\xE9","aria-label":"Projet \xE0 coller"}),t=tn(innerWidth/2,110,v("div.edit",{},v("b",{},"Coller un projet"),n,v("div.dr",{},v("button.b.fort",{type:"button",onclick:()=>{try{let e=JSON.parse(n.value);if(!Array.isArray(e.pou))throw 0;le(),this.prefs.projet=null,this.poserProjet(e),ae("Projet ouvert : "+this.projet.nom)}catch{ae("Ce texte n'est pas un projet de l'Atelier.","non")}}},"Ouvrir"))));n.focus()}importer(){let n=v("input",{type:"file",accept:".volt,.json"});n.onchange=async()=>{try{let t=JSON.parse(await n.files[0].text());if(!Array.isArray(t.pou))throw 0;this.prefs.projet=null,this.poserProjet(t),ae("Projet ouvert : "+this.projet.nom)}catch{ae("Ce fichier n'est pas un projet de l'Atelier.","non")}},n.click()}noter(n,t){this.journal.push({d:new Date,t:n,grave:t}),this.journal.length>200&&this.journal.shift(),this.mod==4&&this._jour?.()}nom2(n){return[this.projet.symboles[n]?.s||"",n||""]}nom(n){return this.projet.symboles[n]?.s||n||""}canon(n){n=n.trim();let t=this.auto.sym.get(n.toLowerCase());if(t)return t;let e=ei(n);return e?e.t:n}propose(n,t){let e=n.toLowerCase(),i=[];for(let[a,o]of Object.entries(this.projet.symboles))if(o.s){let l=ei(a);if(!l||t!="tout"&&!l.bit||(t=="bobine"||t=="action")&&!en(l))continue;(!e||o.s.toLowerCase().includes(e)||a.toLowerCase().startsWith(e))&&i.push([o.s,a+(o.c?" \u2013 "+o.c:""),o.s.toLowerCase().startsWith(e)?0:1])}i.sort((a,o)=>a[2]-o[2]);let s=(a,o,l)=>{for(let c=0;c<o;c++){let h=a.replace("#",c);!this.projet.symboles[h]?.s&&h.toLowerCase().startsWith(e)&&i.push([h,l])}};if(e.startsWith("%")||!e){if(t!="bobine"&&t!="action"&&e&&s("%I0.#",14,"entr\xE9e"),e&&s("%Q0.#",10,"sortie"),s("%M#",e.length>2?64:8,"bit m\xE9moire"),t!="bobine")for(let a in this.projet.tm){let o=`%TM${a}`+(t=="action"?"":".Q");o.toLowerCase().startsWith(e)&&i.push([o,"temporisation"])}if(t!="bobine"&&t!="action"){for(let a in this.projet.c)for(let o of t=="tout"?["D","V"]:["D","E","F"]){let l=`%C${a}.${o}`;l.toLowerCase().startsWith(e)&&i.push([l,o=="D"?"compte atteint":o=="V"?"valeur":"compteur"])}for(let a in rh){let o="%S"+a;o.toLowerCase().startsWith(e)&&i.push([o,rh[a][0]])}}t=="tout"&&e&&s("%MW#",16,"mot")}let r=this.projet.pou.flatMap(a=>(a.etapes||[]).map(o=>o.n));if(t!="bobine"&&t!="action")for(let a of r)(("%x"+a).startsWith(e)||("x"+a).startsWith(e))&&i.push(["%X"+a,"\xE9tape "+a]);return i}valeur(n){let t=ei(n||"")||ei(this.auto.sym.get((n||"").toLowerCase())||"");return t?this.mode!="sim"?t.z=="I"?this.poste.entrees()[t.i]:t.z=="Q"?this.ilot.q[t.i]?1:0:null:this.auto.m.lire(t):null}ecrire(n,t){let e=ei(this.canon(n||""));e&&en(e)&&this.mode=="sim"&&this.auto.m.ecrire(e,t)}horloge(){return new Date().toLocaleTimeString("fr",{hour:"2-digit",minute:"2-digit"})}chrono(n){let t=n=="TON"?"M4 14H14V4H70V14H96":n=="TOF"?"M4 14H14V4H44V14H96":"M4 14H14V4H30V14H96",e=n=="TON"?"M4 34H40V24H70V34H96":n=="TOF"?"M4 34H14V24H70V34H96":"M4 34H14V24H40V34H96";return nt("svg",{viewBox:"-22 0 122 38",class:"chr",width:244,height:76},nt("text",{x:-4,y:13,"text-anchor":"end"},"IN"),nt("text",{x:-4,y:33,"text-anchor":"end"},"Q"),nt("path",{d:t}),nt("path",{d:e,class:"q"}))}async marche(){if(this.mode!="sim")return ae("En mode OpenPLC, la marche se commande depuis l'\xE9diteur OpenPLC.");if(this.auto.run){this.auto.arreter(),this.noter("Automate en STOP"),this.majEtat(),this.editeur?.animer();return}let n=this.auto.messages.find(t=>t.grave);if(n){ae("Le programme a une erreur : "+n.t,"non"),this.ouvrirDock("Messages");return}this.auto.demarrer(),this._bon=this.auto.prog,this.ancien=!1,this.ex?.recommencer(),this.noter("Automate en RUN"),this.majEtat(),this.majExo()}boucle(){let n=performance.now(),t=0,e=()=>{let r=performance.now();for(t=Math.min(.25,t+(r-n)/1e3*(this.vitesse||1)),n=r;t>=.01;)t-=.01,this.pasDe10ms();this.pont.ok&&this.echanger()};this.pas=e;let i=new Worker(URL.createObjectURL(new Blob(["setInterval(()=>postMessage(0),16)"])));i.onmessage=()=>{document.hidden&&e()};let s=r=>{requestAnimationFrame(s),e(),this.image(r)};requestAnimationFrame(s),setInterval(()=>this.lent(),100)}pasDe10ms(){let n=this.poste,t=this.auto,e=n.entrees(),i=t.run,s;if(this.mode=="sim"?(s=t.cycle(e,10),i&&!t.run&&t.defaut&&(this.noter(t.defaut,1),ae(t.defaut,"non"),this.majEtat())):(t.m.I.set(e),s=this.ilot.relie?this.ilot.q:Array(10).fill(0)),n.avancer(.01,s),this.ex&&(this.mode=="sim"?t.run:this.ilot.relie)){let r=this.ex.erreur,a=this.ex.reussi,o=this.ex.fait.join();this.ex.regarder(n,n.capteurs(),n.sorties,.01,t),(this.ex.erreur!=r||this.ex.fait.join()!=o)&&(this._exo=!0),!a&&this.ex.reussi&&this.gagne()}if((this._k=(this._k||0)+1)%2==0){let r=this.projet.trace;this.tr.push([n.t,r.map(a=>this.valeur(a)?1:0)]),this.tr.length>1500&&this.tr.splice(0,500)}}echanger(){let n=performance.now();if(this._ech||n-(this._te||0)<(this.mode=="sim"?120:14))return;this._ech=1,this._te=n;let t=this.poste;this.pont.req("echange",{mode:this.mode,i:t.entrees().slice(0,10),etat:this.resume(),parti:this._parti}).then(e=>{e.relie!=this.ilot.relie&&this.mode!="sim"&&(this.noter(e.relie?"Automate OpenPLC reli\xE9":"Automate OpenPLC perdu : sorties \xE0 0"),this._etatSale=!0),this.ilot={q:e.q,relie:e.relie,etat:e.api};for(let i of e.ordres||[])i=="depart"?(t.s1=!0,setTimeout(()=>t.s1=!1,300)):i=="arret"&&(t.au=!0)}).catch(()=>{this.ilot.relie=!1}).finally(()=>this._ech=0)}resume(){let n=this.poste;return{relie:this.mode=="sim"?this.auto.run:this.ilot.relie,au:n.au,auto:n.auto,bonnes:n.bons,melangees:n.erreurs,rebut:n.rebut,cadence:n.cadence(),magasin:n.pile.length,panne:n.sans_air||n.capteur_coupe,cycles:n.cycles.length,exercice:this.ex?.nom||"",sorties:n.sorties,capteurs:n.capteurs(),part:n.evts.filter(t=>t[2]=="part").at(-1)?.[0]||0}}image(n){let t=this.vue;if(!t?.pret||document.hidden||this._cache)return;let e=Math.min(.1,(n-(this._ti||n))/1e3);this._ti=n,this._im=(this._im||0)*.95+e*.05;let i=this.poste,s=this.auto,r=i.entrees(),a=this.mode=="sim"?s.m.QF:this.ilot.q,o={l_pwr:1,l_24v:1,l_ihm:1,l_run:this.mode=="sim"?s.run?1:Math.floor(n/500)%2:this.ilot.relie?1:0,l_err:s.messages.some(l=>l.grave)||s.defaut?1:0,l_stat:1,l_secu:i.au?0:1,"1S1":r[0],"1S2":r[1],B1:r[5],B2:r[6],B3:r[8],anneau:1,ev0:a[0],ev1:a[1],l_rel0:a[0],l_rel1:a[1],l_rel2:a[5],h1:a[2],h2:a[3],h3:a[4],col_v:a[2],col_r:a[3],col_o:a[4]};for(let l=0;l<14;l++)o["li"+l]=r[l];for(let l=0;l<10;l++)o["lq"+l]=a[l];this.ecran.dessiner()&&t.ecranSur(this.ecran.c),t.etat({pos:i.pos,tapis:i.defile,pieces:i.pieces(),led:o,s1:i.s1,s2:i.s2,s3:i.auto,au:i.au,bar:i.bar}),t.rendre(e),this.reperes?.(),this.son.suivre(i,this.avSon),!this._test&&this._im>.034&&(this._lent=(this._lent||0)+e)>3&&(this._lent=0,t.baisser?.())}lent(){(this._etatSale||this._run!=this.auto.run)&&(this._run=this.auto.run,this._etatSale=!1,this.majEtat()),this._exo&&(this._exo=!1,this.majExo()),this.editeur?.animer?.(),this._dockVif?.(),this._modVif?.(),this.majPupitre(),this.ecran&&this._cv2&&this._cv2.isConnected&&(this.ecran.dessiner(),this._cv2.getContext("2d").drawImage(this.ecran.c,0,0));let n=ne("#cyc");n&&(n.textContent=this.mode=="sim"?this.auto.run?`Cycle 10 ms, calcul ${(this.auto.charge*1e3).toFixed(0)} \xB5s`:"Automate \xE0 l'arr\xEAt":this.ilot.relie?"OpenPLC reli\xE9":"OpenPLC non reli\xE9")}async charger3D(){let n=Gd.get("q"),t=ne("#toile"),e=ne("#att");this._test=Gd.has("test");try{let i=this.vue=new gl(t,{qualite:n!=null?+n:this.prefs.qual??(Math.min(innerWidth,innerHeight)<600?1:2),photo:this._test,surClic:(s,r)=>this.pupitre(s,r),surEcran:(s,r,a)=>this.ecran.toucher(s,r,a)});await i.charger(""),i.pret=!0,this.ecran.dessiner(!0),i.ecranSur(this.ecran.c),e.remove(),new ResizeObserver(()=>i.taille()).observe(t.parentNode),this.faireReperes()}catch(i){console.warn(i),e.replaceChildren(v("p",{},"La 3D ne peut pas s'afficher sur cet appareil. Le programme et le pupitre marchent quand m\xEAme."))}}pupitre(n,t){let e=this.poste;n=="s1"||n=="s2"?e[n]=t:t&&(n=="s3"&&(e.auto=!e.auto),n=="au"&&(e.au=!e.au,this.noter(e.au?"Arr\xEAt d'urgence enclench\xE9":"Arr\xEAt d'urgence d\xE9verrouill\xE9"))),t&&this.son.choc?.(900,.15,.02)}faireReperes(){let n=[["1A",-.53,0,1.06],["1S1",-.64,-.03,1.03],["1S2",-.545,-.03,1.03],["B1",-.17,.05,1.02],["B2",0,0,1.15],["2Y1",.125,.07,1.05],["B3",.535,.05,1.02],["M1",.6,.05,1.02],["Magasin",-.24,0,1.4],["Automate",.06,.14,1.52],["1Y1",-.635,.13,.99],["KM1",.2,.14,1.52],["Air, B4",-.58,.17,1.44]],t=ne("#rep"),e=n.map(([i,...s])=>{let r=v("span",{},i);return t.append(r),[r,s]});t.hidden=!this.prefs.rep,this.reperes=()=>{if(!t.hidden)for(let[i,s]of e){let[r,a,o]=this.vue.ecranDe(s);i.style.transform=`translate(${r}px,${a}px) translate(-50%,-100%)`,i.style.visibility=o<1?"visible":"hidden"}}}choisirEx(n,t){this.prefs.ex=n;let e=la[n];this.ex=e?new e:null,this.ex?.recommencer();let i=this.poste;i.taux=this.ex?.taux??.17,i.forceTapis=this.ex?this.ex.tapisForce:this.prefs.libreTapis??!0,i.raz(),t||(i.pile=i.pile.map(s=>s.pris?s:i._piece()),i.tapis=[]),this.garderPrefs(),this.majExo()}gagne(){let n=this.prefs.ex;this.prefs.reussis.includes(n)||this.prefs.reussis.push(n),this.garderPrefs(),this.noter(`Exercice ${n+1} r\xE9ussi`),ae(`Exercice ${n+1} r\xE9ussi !`,"oui"),this._exo=!0}majExo(){let n=ne("#exo");if(!n)return;let t=this.prefs.ex,e=this.ex,i=this.prefs.reussis,s=this.vusIndices[t]||0,r=[...la.map((l,c)=>[c,`${c+1}. ${new l().nom}${i.includes(c)?" \u2713":""}`]),[-1,"Mode libre"]],a=qe(r,t,l=>this.choisirEx(+l),{"aria-label":"Choisir l'exercice"});if(!e){n.replaceChildren(v("div.exh",{},a),v("p.but",{},"Le poste est \xE0 toi : fais le programme que tu veux."),v("label.chk",{},v("input",{type:"checkbox",checked:this.poste.forceTapis,onchange:l=>{this.prefs.libreTapis=this.poste.forceTapis=l.target.checked,this.garderPrefs()}}),"Tapis en marche forc\xE9e (sinon c'est KM1 qui commande)"));return}n.replaceChildren(v("div.exh",{},a,jt("refresh","Recommencer l'essai",()=>{e.recommencer(),this.poste.raz(),this.majExo()},{cl:"b ico",seul:1})),v("p.but",{},e.but),e.reussi?v("div.gagne",{},v("b",{},"R\xE9ussi !"),t<la.length-1&&v("button.b.fort",{type:"button",onclick:()=>this.choisirEx(t+1)},"Exercice suivant")):e.erreur&&v("p.rate",{role:"alert"},e.erreur),v("ul.crit",{},e.criteres.map((l,c)=>v("li"+(e.fait[c]?".ok":""),{},v("span.cs",{},e.fait[c]?Xe("ok",13):""),l))),v("details.reg",{open:this._reg??innerWidth>900,ontoggle:l=>this._reg=l.target.open},v("summary",{},"Ce que la machine doit faire"),v("ul",{},e.regles.map(l=>v("li",{},l)))),v("div.ind",{},e.indices.slice(0,s).map((l,c)=>v("p",{},v("b",{},`Indice ${c+1} : `),l)),s<e.indices.length&&jt("ampoule",`Voir un indice (${s+1} sur ${e.indices.length})`,()=>{this.vusIndices[t]=s+1,this.majExo()})));let o=ne("#exoc");o&&(o.textContent=`${t+1}. ${e.but}`)}construire(){let n=(e,i,s)=>{let r=v("button.pu."+s,{type:"button","data-n":e,title:i},v("i"),v("span",{},i)),a=o=>l=>{l.preventDefault(),o&&r.setPointerCapture?.(l.pointerId),this.pupitre(e,o)};return r.addEventListener("pointerdown",a(!0)),r.addEventListener("pointerup",a(!1)),r.addEventListener("pointercancel",a(!1)),r.addEventListener("keydown",o=>{(o.key==" "||o.key=="Enter")&&!o.repeat&&(o.preventDefault(),this.pupitre(e,!0))}),r.addEventListener("keyup",o=>{(o.key==" "||o.key=="Enter")&&this.pupitre(e,!1)}),r},t=(e,i,s)=>v("span.voy."+s,{"data-v":e,title:i},v("i"),v("span",{},i));document.body.replaceChildren(v("header",{},v("div.marque",{},v("span.logo",{html:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 5v14M21 5v14M3 9h5M16 9h5M8 6v6M12 6v6M12 9h0M3 16h8"/><circle cx="16" cy="16" r="3"/></svg>'}),v("b",{},"Atelier")),v("nav",{role:"tablist"},bx.map((e,i)=>v("button",{type:"button",role:"tab","data-m":i,onclick:()=>this.module(i)},e))),v("div.actions",{},jt("annuler","Annuler",()=>this.retour(-1),{cl:"b ico",seul:1,aide:"Annuler (Ctrl+Z)"}),jt("refaire","Refaire",()=>this.retour(1),{cl:"b ico",seul:1,aide:"Refaire (Ctrl+Y)"}),v("button.b.ico",{type:"button","aria-label":"Projet",title:"Projet",onclick:e=>Wn(e,[["feuille","Nouveau projet",()=>this.nouveau()],["dossier","Ouvrir\u2026",()=>this.module(0)],["disque","Enregistrer",()=>this.enregistrer()],["importer","Importer un fichier",()=>this.importer()],["exporter",this.cadre?"Copier le projet":"Exporter un fichier",()=>this.exporter()],["copie","Coller un projet",()=>this.coller()]])},Xe("dossier")),v("button#run.run",{type:"button",onclick:()=>this.marche()}))),v("main",{},v("aside#gauche"),v("section#centre",{},v("div#exoc",{onclick:()=>ne("#exo").scrollIntoView({behavior:"smooth",block:"start"})}),v("div#mod"),v("div#dock",{hidden:!0})),v("section#droite",{},v("div#scene",{},v("canvas#toile"),v("div#rep"),v("div#att",{},v("span.tour"),v("p",{},"Chargement de la machine")),v("div.vues",{},[["ensemble","Ensemble"],["verin","V\xE9rin"],["controle","Contr\xF4le"],["tapis","Tapis"],["armoire","Armoire"],["pupitre","Pupitre"]].map(([e,i])=>v("button",{type:"button",onclick:()=>this.vue?.cadrer(e)},i))),v("div.outv",{},jt("etiq","Rep\xE8res",()=>{this.prefs.rep=!this.prefs.rep,ne("#rep").hidden=!this.prefs.rep,Ei.set("prefs",this.prefs)},{cl:"b ico",seul:1,aide:"Montrer les rep\xE8res"}),v("button.b.ico",{type:"button","aria-label":"Son",title:"Son",onclick:e=>e.currentTarget.replaceChildren(Xe(this.son.basculer()?"son":"muet"))},Xe("muet")),jt("agrandir","Agrandir",()=>{document.body.classList.toggle("grand3d"),this.vue?.taille()},{cl:"b ico",seul:1,aide:"Agrandir la machine"}))),v("div#pupitre",{},n("s1","S1 D\xE9part","v"),n("s2","S2 R\xE9arm.","b"),n("s3","S3 MANU","sel"),n("au","AU","au"),v("span.sep"),t(2,"H1","v"),t(3,"H2","r"),t(4,"H3","o"),v("span.pousse"),v("button.b",{type:"button",onclick:e=>{let i=this.poste;Wn(e,[["importer","Remplir le magasin",()=>{i.remplir(),this.noter("Magasin rempli")}],["exporter","Vider le magasin",()=>{i.vider(),this.noter("Magasin vid\xE9")}],["cle",i.capteur_coupe?"Rebrancher 1S2":"D\xE9brancher 1S2",()=>{i.capteur_coupe=!i.capteur_coupe,this.noter(i.capteur_coupe?"Panne : 1S2 d\xE9branch\xE9":"1S2 rebranch\xE9")}],["cle",i.sans_air?"Remettre l'air":"Couper l'air",()=>{i.sans_air=!i.sans_air,this.noter(i.sans_air?"Panne : air coup\xE9":"Air remis")}],["corbeille","Vider les bacs",()=>i.raz()]])}},Xe("cle"),v("span",{},"Machine et pannes"))),v("div#compte"),v("div#exo"))),v("footer",{},v("span#sta"),v("button#msg",{type:"button",onclick:()=>this.ouvrirDock("Messages")}),v("span#cyc"),v("span#prj"))),document.addEventListener("keydown",e=>{let i=/INPUT|TEXTAREA|SELECT/.test(e.target.tagName);if((e.ctrlKey||e.metaKey)&&!e.altKey){let s=e.key.toLowerCase();s=="s"?(e.preventDefault(),this.enregistrer()):s=="z"&&!i?(e.preventDefault(),this.retour(e.shiftKey?1:-1)):s=="y"&&!i&&(e.preventDefault(),this.retour(1));return}e.key=="F5"&&(e.preventDefault(),this.marche()),e.key=="Escape"&&this.outil&&(this.outil=null,this.barreOutils()),!i&&this.mod==2&&!ne(".bulle")&&this.editeur?.touche(e)&&e.preventDefault()}),addEventListener("resize",()=>{let e=this.editeur;e?._L&&e.hote.parentNode&&e.hote.parentNode.clientWidth!=e._L&&!ne(".bulle")&&e.rendre()}),addEventListener("beforeunload",()=>Ei.set("encours",this.projet)),this.module(2),this.majEtat()}majPupitre(){let n=this.poste,t=this.mode=="sim"?this.auto.m.QF:this.ilot.q;for(let r of document.querySelectorAll(".voy"))r.classList.toggle("on",!!t[+r.dataset.v]);let e=ne("[data-n=s3]");e&&(e.classList.toggle("on",n.auto),e.lastChild.textContent=n.auto?"S3 AUTO":"S3 MANU",ne("[data-n=au]").classList.toggle("on",n.au),ne("[data-n=s1]").classList.toggle("on",n.s1),ne("[data-n=s2]").classList.toggle("on",n.s2));let i=ne("#compte"),s=`Bonnes ${n.bons}   Rebut ${n.rebut}   Erreurs ${n.erreurs}   Cadence ${n.cadence()||"\u2013"} /h   Cycle ${n.tempsCycle()?n.tempsCycle().toFixed(2).replace(".",",")+" s":"\u2013"}`;i&&i._t!=s?(i._t=s,i.replaceChildren(...s.split(/ {3}/).map(r=>{let a=/^(\S+) (.*)$/.exec(r);return v("span",{},a[1]+" ",v("b",{},a[2]))})),(n.capteur_coupe||n.sans_air)&&i.append(v("span.pan",{},n.sans_air?"Air coup\xE9":"1S2 d\xE9branch\xE9"))):i&&!!i.querySelector(".pan")!=(n.capteur_coupe||n.sans_air)&&(i._t="")}majEtat(){let n=ne("#run");if(!n)return;let t=this.mode=="sim"?this.auto.run:this.ilot.relie,e=this.auto.messages,i=e.filter(a=>a.grave).length,s=e.length-i;document.body.classList.toggle("enrun",t),n.className="run"+(this.mode!="sim"?" api":t?" on":""),n.replaceChildren(Xe(t&&this.mode=="sim"?"stop":"lecture"),v("span",{},this.mode!="sim"?"OpenPLC":t?"Arr\xEAter":"D\xE9marrer")),n.title=t?"Mettre l'automate en STOP (F5)":"Charger le programme et mettre en RUN (F5)",ne("#sta").textContent=this.auto.defaut?"D\xC9FAUT":t?"RUN":"STOP",ne("#sta").className=this.auto.defaut?"def":t?"run":"",document.title="Atelier"+(this.projet.nom?" \u2013 "+this.projet.nom:"");let r=ne("#msg");r.className=i?"grave":"",r.textContent=(i?`${i} erreur${i>1?"s":""}`:"Aucune erreur")+(s?`, ${s} avis`:"")+(this.ancien?" : l'ancien programme tourne encore":""),ne("#prj").textContent=this.projet.nom+(this.change?" (modifi\xE9)":"")}barreOutils(){let n=ne("#barre");n&&n.replaceChildren(this.editeur.barre()),this.editeur.hote.classList.toggle("pose",!!this.outil)}module(n){le(),this.mod=n,document.querySelectorAll("header nav button").forEach((e,i)=>{e.classList.toggle("on",i==n),e.setAttribute("aria-selected",i==n)}),this._modVif=this._jour=null,this.editeur=null,document.body.dataset.mod=n;let t=ne("#mod");t.replaceChildren(),ne("#dock").hidden=n!=2||!this.dock,[this.mProp,this.mConf,this.mProg,this.mVisu,this.mServ][n].call(this,t),this.majGauche()}toutRefaire(){this.module(this.mod),this.majEtat(),this.majDock()}mProg(n){let t=this.projet.pou[this.pouSel]||this.projet.pou[this.pouSel=0];this.editeur=new{LD:ca,SFC:ha,ST:ua}[t.lang](this,this.pouSel),n.append(v("div.pt",{},v("input.pnom",{val:t.nom,"aria-label":"Nom du programme",onchange:e=>this.modifier(()=>t.nom=e.target.value,1)}),v("span.lang",{},Hd[t.lang])),this.mode!="sim"&&v("div.bande",{},v("span",{},"La machine est reli\xE9e \xE0 OpenPLC : c'est le programme de l'\xE9diteur OpenPLC qui la commande, pas celui-ci."),v("button.b",{type:"button",onclick:()=>{this.basculerMode("sim"),this.module(2)}},"Revenir au simulateur"))||"",v("div#barre"),v("div#edi",{},this.editeur.hote)),this.barreOutils(),t.lang=="LD"&&this.editeur.rendre()}majGauche(){let n=ne("#gauche");if(!n)return;let t=this.projet.pou,e=s=>this.auto.messages.some(r=>r.pou==s&&r.grave);if(this.mod!=2){n.hidden=!0;return}n.hidden=!1;let i=[["Messages",this.auto.messages.length||""],["Table d'animation",""],["Entr\xE9es et sorties",""],["M\xE9moire",""],["Temporisations",""],["Compteurs",""],["Objets syst\xE8me",""],["Symboles",""],["R\xE9f\xE9rences crois\xE9es",""]];n.replaceChildren(v("h3",{},"T\xE2che ma\xEEtre"),v("ul.pous",{},t.map((s,r)=>v("li"+(r==this.pouSel?".on":"")+(e(r)?".faux":""),{},v("button.po",{type:"button",onclick:()=>{this.pouSel=r,this.module(2)}},v("span.pl",{},{LD:"LD",SFC:"GR",ST:"ST"}[s.lang]),v("span.pn",{},`${r+1}. ${s.nom}`)),v("button.b.ico.pm",{type:"button","aria-label":"Actions sur "+s.nom,onclick:a=>Wn(a,[["haut","Ex\xE9cuter plus t\xF4t",()=>this.bougePou(r,-1),!r],["bas","Ex\xE9cuter plus tard",()=>this.bougePou(r,1),r==t.length-1],["copie","Dupliquer",()=>this.modPou(()=>{t.splice(r+1,0,{...structuredClone(s),nom:s.nom+" (copie)"}),this.pouSel=r+1})],["corbeille","Supprimer",async()=>{await ls(`Supprimer \xAB ${s.nom} \xBB ?`,"Supprimer")&&this.modPou(()=>{t.splice(r,1),t.length||t.push(ah("LD","Programme principal")),this.pouSel=Math.max(0,Math.min(this.pouSel,t.length-1))})}]])},Xe("points",15))))),v("button.b.ajout",{type:"button",onclick:s=>Wn(s,Object.entries(Hd).map(([r,a])=>["feuille","En "+a,()=>this.modPou(()=>{t.push(ah(r,r=="SFC"?"Cycle":"Programme "+(t.length+1))),this.pouSel=t.length-1})]))},Xe("plus"),v("span",{},"Ajouter un programme")),v("h3",{},"Outils"),v("ul.outils",{},i.map(([s,r])=>v("li",{},v("button"+(this.dock==s?".on":""),{type:"button",onclick:()=>this.dock==s?this.fermerDock():this.ouvrirDock(s)},v("span",{},s),r&&v("i"+(this.auto.messages.some(a=>a.grave)?".g":""),{},r))))))}modPou(n){this.modifier(n,1),this.module(2)}bougePou(n,t){let e=this.projet.pou;this.modPou(()=>{e.splice(n+t,0,...e.splice(n,1)),this.pouSel=n+t})}ouvrirDock(n){this.dock=n,this.mod!=2&&this.module(2),ne("#dock").hidden=!1,this.majDock(),this.majGauche()}fermerDock(){this.dock=null,this._dockVif=null,ne("#dock").hidden=!0,this.majGauche()}majDock(){let n=ne("#dock");if(!n||!this.dock||this.mod!=2)return;if(n.contains(document.activeElement)&&/INPUT|SELECT/.test(document.activeElement.tagName)){this._dockSale=!0;return}this._dockVif=null;let t=v("div.dc");n.replaceChildren(v("div.dt",{},v("b",{},this.dock),jt("croix","Fermer",()=>this.fermerDock(),{cl:"b ico",seul:1,t:16})),t);let e=this.projet;if(this.dock=="Messages"){let i=this.auto.messages;t.append(i.length?v("ul.msgs",{},i.map(s=>v("li"+(s.grave?".g":""),{tabindex:0,onclick:()=>this.allerA(s)},v("b",{},`${e.pou[s.pou]?.nom||""}${s.res!=null?", r\xE9seau "+s.res:s.etape!=null?", \xE9tape "+s.etape:s.trans!=null?", transition "+s.trans:""}`)," "+s.t))):v("p.rien",{},"Aucune erreur. Le programme peut d\xE9marrer."))}else if(this.dock=="Table d'animation")t.append(this.tableAnim());else if(this.dock=="Entr\xE9es et sorties")t.append(this.tableObj([...Array(14).keys()].map(i=>"%I0."+i).concat([...Array(10).keys()].map(i=>"%Q0."+i)),!0));else if(this.dock=="M\xE9moire"){let i=new Set(this.auto.refs.map(a=>a.a)),s=a=>{let o=0;for(;i.has(a+o)||e.symboles[a+o]?.s;)o++;return o},r=a=>[...Array(256).keys()].map(o=>a+o).filter(o=>i.has(o)||e.symboles[o]?.s);t.append(this.tableObj([...r("%M"),"%M"+s("%M"),...r("%MW"),"%MW"+s("%MW")]))}else this.dock=="Temporisations"?t.append(this.tableTM()):this.dock=="Compteurs"?t.append(this.tableC()):this.dock=="Objets syst\xE8me"?(t.append(v("table",{},v("tr",{},["Adresse","R\xF4le","D\xE9tail","Valeur"].map(i=>v("th",{},i))),Object.entries(rh).map(([i,[s,r]])=>v("tr",{},v("td.ad",{},"%S"+i),v("td",{},s),v("td",{},r),this.cv("%S"+i))))),this.vif(t)):this.dock=="Symboles"?t.append(this.tableSym()):this.dock=="R\xE9f\xE9rences crois\xE9es"&&t.append(this.tableRef())}allerA(n){n.pou!=null&&n.pou!=this.pouSel&&(this.pouSel=n.pou),(this.mod!=2||this.editeur?.ip!=this.pouSel)&&this.module(2);let t=this.editeur;n.res!=null?(t.hote.children[n.res]?.scrollIntoView({block:"center",behavior:"smooth"}),n.l!=null&&(t.sel={i:n.res,l:n.l,c:n.c},t.rendre())):n.pos!=null&&t.t&&(t.t.focus(),t.t.selectionStart=t.t.selectionEnd=n.pos)}cv(n){return v("td.cv",{"data-a":n},"")}vif(n){(this._dockVif=()=>{for(let e of n.querySelectorAll("[data-a]")){let i=this.valeur(e.dataset.a),s=i==null?"\u2013":String(i);e.textContent!=s&&(e.textContent=s),e.classList.toggle("un",i===1)}})()}renommer(n,t){t=t.trim();let e=this.projet,i=e.symboles[n]?.s;if(t&&(!/^[A-Za-zÀ-ÿ_][\wÀ-ÿ]*$/.test(t)||Sh(t)))return ae("Un symbole commence par une lettre, sans espace, et n'est pas un mot du langage.","non"),!1;let s=t&&this.auto.sym.get(t.toLowerCase());return s&&s!=n?(ae(`\xAB ${t} \xBB est d\xE9j\xE0 le symbole de ${s}.`,"non"),!1):(this.modifier(()=>{if(e.symboles[n]={...e.symboles[n]||{},s:t},i&&t!=i){let r=new RegExp(`(?<![\\w\xC0-\xFF%.])${i}(?![\\w\xC0-\xFF])`,"gi"),a=t||n,o=l=>l?.replace(r,a);for(let l of e.pou){l.texte&&(l.texte=o(l.texte));for(let c of l.reseaux||[])for(let h of Object.values(c.c))h.e&&(h.e=o(h.e));for(let c of l.trans||[])c.cond=o(c.cond);for(let c of l.etapes||[])for(let h of c.act||[])h.q=="OP"&&(h.a=o(h.a))}}}),!0)}tableObj(n,t){let e=this.projet,i=new Set(this.auto.refs.map(r=>r.a)),s=v("table",{},v("tr",{},["Utilis\xE9","Adresse","Symbole","Commentaire","Valeur",t&&"For\xE7age"].filter(Boolean).map(r=>v("th",{},r))),n.map(r=>{let a=e.symboles[r]||{},o=this.auto.m.force[r[1]],l=+r.split(".")[1];return v("tr",{},v("td",{},i.has(r)?Xe("ok",15):""),v("td.ad",{},r),v("td",{},v("input.ch",{val:a.s||"",placeholder:"symbole","aria-label":"Symbole de "+r,onchange:c=>{this.renommer(r,c.target.value)||(c.target.value=a.s||"")}})),v("td",{},v("input.ch",{val:a.c||"",placeholder:"commentaire","aria-label":"Commentaire de "+r,onchange:c=>this.modifier(()=>e.symboles[r]={...e.symboles[r]||{},c:c.target.value})})),this.cv(r),t&&v("td",{},v("div.seg",{},[["\u2013",null],["F0",0],["F1",1]].map(([c,h])=>v("button"+((o[l]??null)===h?".on"+(h!=null?".fo":""):""),{type:"button",title:h==null?"Ne pas forcer":"Forcer \xE0 "+h,onclick:u=>{h==null?delete o[l]:(o[l]=h,this.noter(`${r} forc\xE9 \xE0 ${h}`,1)),this.majDock()}},c)))))}));return this.vif(s),s}tableAnim(){let n=this.projet,t=li({place:"Ajouter une adresse ou un symbole",liste:i=>this.propose(i,"tout"),valide:i=>{let s=this.canon(i);if(!ei(s))return ae(`\xAB ${i} \xBB n'existe pas.`,"non");t.blur(),this.modifier(()=>{n.anim.includes(s)||n.anim.push(s)},1),this.majDock()}}),e=v("table",{},v("tr",{},["Adresse","Symbole","Valeur","\xC9crire","Courbe",""].map(i=>v("th",{},i))),n.anim.map((i,s)=>{let r=ei(i),a=r&&en(r);return v("tr",{},v("td.ad",{},i),v("td",{},n.symboles[i]?.s||""),this.cv(i),v("td",{},a&&(r.bit?v("div.seg",{},[0,1].map(o=>v("button",{type:"button",onclick:()=>this.ecrire(i,o)},o))):v("input.ch.ct",{type:"number","aria-label":"Nouvelle valeur",onchange:o=>{this.ecrire(i,+o.target.value|0),o.target.value=""}}))),v("td",{},r?.bit&&v("input",{type:"checkbox","aria-label":"Tracer "+i,checked:n.trace.includes(i),onchange:o=>this.modifier(()=>{n.trace=o.target.checked?[...n.trace,i]:n.trace.filter(l=>l!=i),this.tr=[]},1)})),v("td",{},jt("croix","Retirer",()=>{this.modifier(()=>n.anim.splice(s,1),1),this.majDock()},{cl:"b ico",seul:1,t:14})))}));return this.vif(e),v("div",{},e,v("div.ligadd",{},t))}tableTM(){let n=this.projet.tm,t=()=>this.modifier(()=>{}),e=()=>{let s=0;for(;n[s];)s++;return s},i=v("table",{},v("tr",{},["Adresse","Type","Base","Pr\xE9s\xE9lection","Dur\xE9e","Valeur","Sortie",""].map(s=>v("th",{},s))),Object.entries(n).map(([s,r])=>v("tr",{},v("td.ad",{},"%TM"+s),v("td",{},qe(["TON","TOF","TP"],r.type,a=>this.modifier(()=>r.type=a))),v("td",{},qe(Object.keys(xn),r.base,a=>this.modifier(()=>r.base=a))),v("td",{},v("input.ch.ct",{type:"number",min:0,max:9999,val:r.p,onchange:a=>this.modifier(()=>r.p=Math.max(0,Math.min(9999,+a.target.value|0)))})),v("td",{},(r.p*(xn[r.base]||100)/1e3).toLocaleString("fr")+" s"),this.cv(`%TM${s}.V`),this.cv(`%TM${s}.Q`),v("td",{},jt("croix","Supprimer",()=>{if(this.auto.refs.some(a=>a.a.startsWith(`%TM${s}`)&&!/\d/.test(a.a[3+s.length]||"")))return ae(`%TM${s} est utilis\xE9 dans le programme.`,"non");this.modifier(()=>delete n[s])},{cl:"b ico",seul:1,t:14})))));return this.vif(i),v("div",{},i,jt("plus","Ajouter une temporisation",()=>this.modifier(()=>n[e()]={type:"TON",base:"100 ms",p:10}),{cl:"b ajout"}))}tableC(){let n=this.projet.c,t=()=>{let i=0;for(;n[i];)i++;return i},e=v("table",{},v("tr",{},["Adresse","Pr\xE9s\xE9lection","Valeur","Atteint (D)",""].map(i=>v("th",{},i))),Object.entries(n).map(([i,s])=>v("tr",{},v("td.ad",{},"%C"+i),v("td",{},v("input.ch.ct",{type:"number",min:0,max:9999,val:s.p,onchange:r=>this.modifier(()=>s.p=Math.max(0,Math.min(9999,+r.target.value|0)))})),this.cv(`%C${i}.V`),this.cv(`%C${i}.D`),v("td",{},jt("croix","Supprimer",()=>{if(this.auto.refs.some(r=>r.a=="%C"+i||r.a.startsWith(`%C${i}.`)))return ae(`%C${i} est utilis\xE9 dans le programme.`,"non");this.modifier(()=>delete n[i])},{cl:"b ico",seul:1,t:14})))));return this.vif(e),v("div",{},e,jt("plus","Ajouter un compteur",()=>this.modifier(()=>n[t()]={p:5}),{cl:"b ajout"}),v("p.aide",{},"R remet \xE0 0, S met \xE0 la pr\xE9s\xE9lection, CU compte, CD d\xE9compte. D vaut 1 quand la valeur est \xE9gale \xE0 la pr\xE9s\xE9lection."))}tableSym(){let n=this.projet,t=Object.entries(n.symboles).filter(([,a])=>a.s),e="",i=li({place:"Adresse, par exemple %M0",liste:a=>{let o=a.toLowerCase(),l=[];for(let[c,h,u]of[["%M",32,"bit m\xE9moire"],["%MW",32,"mot"]])for(let d=0;d<h;d++)!n.symboles[c+d]?.s&&(c+d).toLowerCase().startsWith(o)&&l.push([c+d,u]);return l}}),s=li({place:"Symbole",valide:()=>r()}),r=()=>{let a=ei(i.value.trim());if(!a)return ae("\xC9cris d'abord une adresse, par exemple %M0.","non");let o=s.value;i.blur(),s.blur(),o.trim()&&this.renommer(a.t,o)&&this.majDock()};return v("div",{},v("div.ligadd",{},i,s,v("button.b",{type:"button",onclick:r},"Ajouter")),v("table",{},v("tr",{},["Symbole","Adresse","Commentaire"].map(a=>v("th",{},a))),t.map(([a,o])=>v("tr",{},v("td",{},v("input.ch",{val:o.s,"aria-label":"Symbole de "+a,onchange:l=>{this.renommer(a,l.target.value)||(l.target.value=o.s)}})),v("td.ad",{},a),v("td",{},o.c||"")))))}tableRef(){let n=new Map;for(let t of this.auto.refs)(n.get(t.a)||n.set(t.a,[]).get(t.a)).push(t);return n.size?v("table",{},v("tr",{},["Objet","Symbole","Utilis\xE9 dans"].map(t=>v("th",{},t))),[...n].sort((t,e)=>t[0].localeCompare(e[0],"fr",{numeric:!0})).map(([t,e])=>v("tr",{},v("td.ad",{},t),v("td",{},this.projet.symboles[t]?.s||""),v("td",{},v("div.refs",{},e.map(i=>v("button.ref"+(i.mode=="E"?".e":""),{type:"button",title:i.mode=="E"?"\xE9crit":"lu",onclick:()=>this.allerA(i)},`${i.pou+1}${i.res!=null?" / r\xE9seau "+i.res:i.etape!=null?" / \xE9tape "+i.etape:i.trans!=null?" / transition "+i.trans:""}${i.mode=="E"?" (\xE9crit)":""}`))))))):v("p.rien",{},"Aucune variable n'est encore utilis\xE9e.")}mProp(n){let t=this.projet,e=(r,a,o)=>v("label.lig",{},v("span",{},r),o?v("textarea.ch",{rows:o,val:t[a]||"",onchange:l=>this.modifier(()=>t[a]=l.target.value,1)}):v("input.ch",{val:t[a]||"",onchange:l=>this.modifier(()=>t[a]=l.target.value,1)})),i=v("ul.projets",{},v("li.rien",{},"Lecture\u2026")),s=async()=>{let r=await this.pont.liste().catch(()=>[]);i.replaceChildren(...r.length?r.map(a=>v("li"+(a==this.prefs.projet?".on":""),{},v("button.po",{type:"button",onclick:async()=>{if(this.change&&this.prefs.projet!=a&&!this.prefs.projet&&!await ls("Le projet actuel n'est pas enregistr\xE9. Ouvrir quand m\xEAme ?","Ouvrir"))return;let o=await this.pont.lire(a).catch(()=>null);if(!o)return ae("Ce projet ne s'ouvre pas.","non");this.prefs.projet=a,this.garderPrefs(),this.auto.arreter(),this.pouSel=0,this.poserProjet(o),this.module(2)}},Xe("feuille"),v("span",{},a)),jt("corbeille","Supprimer "+a,async()=>{await ls(`Supprimer le projet \xAB ${a} \xBB ? On ne peut pas revenir en arri\xE8re.`,"Supprimer")&&(await this.pont.supprimer(a),this.prefs.projet==a&&(this.prefs.projet=null),s())},{cl:"b ico",seul:1,t:15}))):[v("li.rien",{},"Aucun projet enregistr\xE9.")])};n.append(v("div.page",{},v("section.carte",{},v("h2",{},"Projet"),e("Nom","nom"),e("Auteur","auteur"),e("Description","desc",4),v("div.cols",{},jt("disque","Enregistrer",async()=>{await this.enregistrer(),s()},{cl:"b fort"}),jt("feuille","Nouveau",()=>this.nouveau()),jt("importer","Importer",()=>this.importer()),jt("exporter",this.cadre?"Copier":"Exporter",()=>this.exporter()))),v("section.carte",{},v("h2",{},"Mes projets"),i,v("p.aide",{},this.pont.ok?"Ils sont dans ton dossier Projets/Automates, et copi\xE9s par \xAB Sauvegarder mes projets \xBB.":"Ils sont gard\xE9s dans ce navigateur, sur cet appareil.")),v("section.carte",{},v("h2",{},"Affichage de la machine"),v("label.lig",{},v("span",{},"Qualit\xE9 3D"),qe([["","Automatique"],[2,"Belle"],[1,"Moyenne"],[0,"L\xE9g\xE8re"]],this.prefs.qual??"",r=>{this.prefs.qual=r===""?null:+r,this.garderPrefs(),ae("Ce sera appliqu\xE9 \xE0 la prochaine ouverture de l'Atelier.")})),this.pont.info?.nvidia&&v("label.chk",{},v("input",{type:"checkbox",checked:this.pont.info.carte=="oui",onchange:async r=>{let a=r.target.checked;await this.enregistrer(!0),this.pont.req("carte",{v:a?"essai":""}).catch(()=>{})}}),"Utiliser la carte NVIDIA (l'Atelier se rouvre)")))),s()}mConf(n){let t=["Entr\xE9es","Sorties","Temporisations","Compteurs","Constantes","C\xE2blage"],e=v("div.cc"),i=this._conf||0,s=v("div.onglets",{},t.map((a,o)=>v("button"+(o==i?".on":""),{type:"button",onclick:()=>{this._conf=o,this.module(1)}},a))),r=this.projet;if(n.append(v("div.page.plein",{},v("section.carte.api",{},this.facade(),v("div",{},v("h2",{},"Automate compact 24 E/S"),v("p",{},"14 entr\xE9es 24 V, 10 sorties. Alimentation 24 V. Cycle de 10 ms."),v("p.aide",{},"C'est l'automate que tu vois dans l'armoire du poste. Les adresses s'\xE9crivent comme sur un petit automate industriel : %I0.0, %Q0.0, %M0, %TM0, %C0."))),v("section.carte",{},s,e))),i<2){let a=i?oa:aa,o=v("table",{},v("tr",{},["Adresse","Symbole","Rep\xE8re","R\xF4le","Valeur"].map(l=>v("th",{},l))),[...Array(i?10:14).keys()].map(l=>{let c=(i?"%Q0.":"%I0.")+l,h=a[l];return v("tr",{},v("td.ad",{},c),v("td",{},v("input.ch",{val:r.symboles[c]?.s||"",placeholder:h?"":"libre","aria-label":"Symbole de "+c,onchange:u=>{this.renommer(c,u.target.value)||(u.target.value=r.symboles[c]?.s||"")}})),v("td",{},v("b",{},h?.[1]||"")),v("td",{},h?.[2]||"non c\xE2bl\xE9e"),this.cv(c))}));e.append(o),this.vif(o),this._modVif=this._dockVif,this._dockVif=null}else if(i==2||i==3){e.append(i==2?this.tableTM():this.tableC()),this._modVif=this._dockVif,this._dockVif=null;let a=this.modifier;e.addEventListener("change",()=>setTimeout(()=>this.mod==1&&this.module(1))),e.addEventListener("click",o=>{o.target.closest(".ajout,.ico")&&setTimeout(()=>this.mod==1&&this.module(1))})}else i==4?e.append(v("table",{},v("tr",{},["Adresse","Valeur"].map(a=>v("th",{},a))),[...Array(8).keys()].map(a=>v("tr",{},v("td.ad",{},"%KW"+a),v("td",{},v("input.ch.ct",{type:"number",val:r.kw[a]??0,onchange:o=>this.modifier(()=>r.kw[a]=+o.target.value|0,1)}))))),v("p.aide",{},"Une constante ne change jamais pendant que le programme tourne.")):e.append(v("h3",{},"Entr\xE9es"),v("div.def",{},Lh(a=>this.nom(a))),v("h3",{},"Sorties"),v("div.def",{},Dh(a=>this.nom(a))),v("p.aide",{},"AU est un contact NF : si le fil se coupe, l'automate voit 0 et la machine s'arr\xEAte. C'est voulu."))}facade(){let n=nt("svg",{viewBox:"0 0 230 150",class:"fac",width:230,height:150},nt("rect",{x:1,y:1,width:228,height:148,rx:8,class:"f0"}),nt("rect",{x:8,y:8,width:214,height:20,rx:2,class:"f1"}),nt("rect",{x:8,y:122,width:214,height:20,rx:2,class:"f1"}),nt("rect",{x:14,y:40,width:130,height:70,rx:4,class:"f2"}),nt("rect",{x:158,y:42,width:34,height:26,rx:2,class:"f3"}),nt("text",{x:158,y:86,class:"ft"},"VOLT C24R"));for(let e=0;e<14;e++)n.append(nt("circle",{cx:20+e*15.2,cy:18,r:4,class:"f4"}),nt("circle",{cx:22+e*8.8,cy:58,r:2.6,class:"fl","data-l":"I"+e}));for(let e=0;e<10;e++)n.append(nt("circle",{cx:20+e*21,cy:132,r:4,class:"f4"}),nt("circle",{cx:22+e*8.8,cy:82,r:2.6,class:"fl","data-l":"Q"+e}));n.append(nt("text",{x:20,y:51,class:"fs"},"%I0"),nt("text",{x:20,y:75,class:"fs"},"%Q0"),nt("circle",{cx:22,cy:100,r:2.6,class:"fl","data-l":"R0"}),nt("text",{x:29,y:103,class:"fs"},"RUN"));let t=this._modVif;return setTimeout(()=>{let e=this._modVif;this._modVif=()=>{e?.();let i=this.poste.entrees(),s=this.mode=="sim"?this.auto.m.QF:this.ilot.q;for(let r of n.querySelectorAll("[data-l]")){let a=r.dataset.l;r.classList.toggle("on",!!(a[0]=="I"?this.auto.m.force.I[+a.slice(1)]??i[+a.slice(1)]:a[0]=="Q"?s[+a.slice(1)]:this.auto.run))}}}),n}mVisu(n){let t=this.projet,e=t.ecran,i=this._cv2=v("canvas.ihm",{width:704,height:422}),s=o=>l=>{let c=i.getBoundingClientRect();this.ecran.toucher((l.clientX-c.left)/c.width,(l.clientY-c.top)/c.height,o)};i.addEventListener("pointerdown",s(!0)),i.addEventListener("pointerup",s(!1)),i.addEventListener("pointerleave",s(!1));let r=o=>{this.modifier(o,1),this.module(3)},a=(o,l)=>v("div.obj",{},v("div.ot1",{},v("b",{},kl[o.t]),v("span.pousse"),jt("haut","Avancer",()=>r(()=>e.splice(l-1,0,...e.splice(l,1))),{cl:"b ico",seul:1,t:15,off:!l}),jt("bas","Reculer",()=>r(()=>e.splice(l+1,0,...e.splice(l,1))),{cl:"b ico",seul:1,t:15,off:l==e.length-1}),jt("corbeille","Supprimer",()=>r(()=>e.splice(l,1)),{cl:"b ico",seul:1,t:15})),v("div.grille2",{},v("label.lig",{},v("span",{},"Texte"),v("input.ch",{val:o.n||"",onchange:c=>this.modifier(()=>o.n=c.target.value,1)})),o.t!="titre"&&v("label.lig",{},v("span",{},"Variable"),(()=>{let c=li({val:this.nom(o.a),place:o.t=="bouton"?"%M10":o.t=="voyant"?"VoyantVert":"%MW0",liste:u=>this.propose(u,o.t=="bouton"?"bobine":o.t=="voyant"?"bit":"tout"),valide:u=>h(u)}),h=u=>{let d=this.canon(u),m=ei(d);if(d!=o.a){if(u.trim()&&(!m||o.t=="bouton"&&(!m.bit||!en(m))||o.t=="voyant"&&!m.bit))return ae(o.t=="bouton"?"Un bouton se relie \xE0 un bit, par exemple %M10.":"Cette variable ne convient pas.","non");this.modifier(()=>o.a=d,1)}};return c._quitte=()=>h(c.value),c})()),o.t=="valeur"&&v("label.lig",{},v("span",{},"Unit\xE9"),v("input.ch",{val:o.u||"",onchange:c=>this.modifier(()=>o.u=c.target.value,1)})),o.t=="barre"&&v("label.lig",{},v("span",{},"Maximum"),v("input.ch",{type:"number",val:o.m||100,onchange:c=>this.modifier(()=>o.m=+c.target.value,1)})),/voyant|bouton|barre/.test(o.t)&&v("label.lig",{},v("span",{},"Couleur"),qe([["vert","Vert"],["rouge","Rouge"],["orange","Orange"],["bleu","Bleu"]],o.c||"bleu",c=>this.modifier(()=>o.c=c,1)))));n.append(v("div.page",{},v("section.carte",{},v("h2",{},"\xC9cran du pupitre"),v("div.cadre",{},i),v("p.aide",{},"C'est l'\xE9cran que tu vois sur la machine. Les boutons marchent ici et dans la 3D.")),v("section.carte",{},v("h2",{},"Objets"),e.map(a),e.length<8?v("div.cols",{},Object.entries(kl).map(([o,l])=>jt("plus",l,()=>r(()=>e.push({t:o,n:"",a:"",c:o=="voyant"?"vert":"bleu"}))))):v("p.aide",{},"L'\xE9cran est plein : 8 objets au maximum.")))),this.ecran.dessiner(!0),i.getContext("2d").drawImage(this.ecran.c,0,0)}mServ(n){let t=this.mode,e=v("canvas.trace",{height:40+this.projet.trace.length*34}),i=v("ul.jour"),s=this.auto.m.force,r=Object.keys(s.I).length+Object.keys(s.Q).length,a=v("dl.infos"),o=this.pont.info?.openplc;n.append(v("div.page.plein",{},v("section.carte",{},v("h2",{},"Connexion"),v("div.conn",{},[["sim","Simulateur int\xE9gr\xE9","L'automate de l'Atelier. Ton programme d\xE9marre tout de suite."],["api","Automate OpenPLC",this.pont.ok?o?"Un vrai automate logiciel, reli\xE9 \xE0 la machine par Modbus TCP.":"OpenPLC n'est pas install\xE9. Il s'installe depuis le Centre.":"Disponible dans l'Atelier install\xE9 sur ton PC."]].map(([l,c,h])=>v("button.ch2"+(t==l?".on":""),{type:"button",disabled:l=="api"&&!this.pont.ok,onclick:()=>this.basculerMode(l)},v("b",{},c),v("span",{},h)))),t=="api"&&v("div.cols",{},jt("lecture","Ouvrir l'\xE9diteur OpenPLC",()=>this.pont.req("editeur",{}).then(l=>ae(l.ok?"L'\xE9diteur OpenPLC s'ouvre.":l.detail||"OpenPLC n'est pas install\xE9.",l.ok?"":"non")).catch(l=>ae(l.message,"non")))),a,v("div.cols",{},t=="sim"&&jt(this.auto.run?"stop":"lecture",this.auto.run?"Mettre en STOP":"Mettre en RUN",()=>this.marche().then(()=>this.module(4)),{cl:"b fort"}),t=="sim"&&jt("refresh","D\xE9marrage \xE0 froid",()=>{this.auto.arreter(),this.auto.m.froid(!0),this.marche().then(()=>this.module(4))}),r>0&&jt("croix",`Annuler les ${r} for\xE7ages`,()=>{s.I={},s.Q={},this.noter("For\xE7ages annul\xE9s"),this.module(4)},{cl:"b danger"})),t=="sim"&&v("label.chk",{},v("input",{type:"checkbox",checked:!!this.projet.run1,onchange:l=>this.modifier(()=>this.projet.run1=l.target.checked,1)}),"Mettre en RUN \xE0 l'ouverture du projet")),v("section.carte",{},v("h2",{},"Courbes"),e,v("p.aide",{},"Les 12 derni\xE8res secondes. Choisis les variables dans Programmation, Table d'animation, colonne Courbe.")),v("section.carte",{},v("h2",{},"Journal"),i))),this._jour=()=>i.replaceChildren(...this.journal.length?this.journal.slice(-60).reverse().map(l=>v("li"+(l.grave?".g":""),{},v("time",{},l.d.toLocaleTimeString("fr")),l.t)):[v("li.rien",{},"Rien pour l'instant.")]),this._jour(),this._modVif=()=>{let l=this.auto,c=[["\xC9tat",this.mode=="sim"?l.defaut||(l.run?"RUN":"STOP"):this.ilot.relie?"reli\xE9":this.ilot.etat||"non reli\xE9"],["Temps de cycle","10 ms"],["Cycles faits",this.mode=="sim"?l.cycles.toLocaleString("fr"):"\u2013"],["Calcul par cycle",this.mode=="sim"?(l.charge*1e3).toFixed(0)+" \xB5s":"\u2013"]];a.replaceChildren(...c.flatMap(([h,u])=>[v("dt",{},h),v("dd",{},u)])),this.courbes(e)},this._modVif()}basculerMode(n){n!=this.mode&&(this.auto.arreter(),this.mode=this.prefs.mode=n,this.garderPrefs(),this.tr=[],this.ex?.recommencer(),this.noter(n=="sim"?"Connexion au simulateur int\xE9gr\xE9":"Connexion \xE0 l'automate OpenPLC"),n=="api"&&this.pont.req("openplc",{}).catch(()=>{}),this.majEtat(),this.module(4))}courbes(n){let t=n.clientWidth||600,e=window.devicePixelRatio||1,i=this.projet.trace,s=30+i.length*34;(n.width!=Math.round(t*e)||n.height!=s*e)&&(n.width=Math.round(t*e),n.height=s*e,n.style.height=s+"px");let r=n.getContext("2d"),a=getComputedStyle(document.body),o=h=>a.getPropertyValue(h).trim(),l=this.poste.t,c=h=>130+(h-l+12)/12*(t-140);r.setTransform(e,0,0,e,0,0),r.clearRect(0,0,t,s),r.font='600 12px "Noto Sans",sans-serif',r.textBaseline="middle",r.strokeStyle=o("--trait"),r.fillStyle=o("--doux"),r.lineWidth=1;for(let h=Math.ceil(l-12);h<=l;h++){let u=c(h);r.globalAlpha=.6,r.beginPath(),r.moveTo(u,0),r.lineTo(u,s-20),r.stroke(),r.globalAlpha=1}r.textAlign="center";for(let h of[-10,-5,0])r.fillText(h?h+" s":"maintenant",Math.min(c(l+h),t-36),s-9);i.forEach((h,u)=>{let d=8+u*34;r.fillStyle=o("--encre"),r.textAlign="left";let m=this.nom(h);r.fillText(m.length>16?m.slice(0,15)+"\u2026":m,4,d+12),r.strokeStyle=h.startsWith("%Q")?o("--vif"):o("--acc"),r.lineWidth=2,r.beginPath();let f=null;for(let[_,p]of this.tr){if(_<l-12){f=p[u];continue}let g=c(_),y=d+(p[u]?2:22);f===null?r.moveTo(g,y):(r._d||(r.moveTo(c(l-12),d+(f?2:22)),r._d=1),p[u]!=f&&r.lineTo(g,d+(f?2:22)),r.lineTo(g,y)),f=p[u],r._d=1}r._d=0,r.stroke()})}};Tx.lancer();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
