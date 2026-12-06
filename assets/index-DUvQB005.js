(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
* @vue/shared v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Hc(n){const e=Object.create(null);for(const t of n.split(","))e[t]=1;return t=>t in e}const pt={},ur=[],$n=()=>{},_d=()=>!1,Sa=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),Ma=n=>n.startsWith("onUpdate:"),Rt=Object.assign,Vc=(n,e)=>{const t=n.indexOf(e);t>-1&&n.splice(t,1)},bp=Object.prototype.hasOwnProperty,st=(n,e)=>bp.call(n,e),Ve=Array.isArray,Oi=n=>as(n)==="[object Map]",Qo=n=>as(n)==="[object Set]",Su=n=>as(n)==="[object Date]",Ye=n=>typeof n=="function",Mt=n=>typeof n=="string",Fn=n=>typeof n=="symbol",ct=n=>n!==null&&typeof n=="object",xd=n=>(ct(n)||Ye(n))&&Ye(n.then)&&Ye(n.catch),Sd=Object.prototype.toString,as=n=>Sd.call(n),Tp=n=>as(n).slice(8,-1),Md=n=>as(n)==="[object Object]",Gc=n=>Mt(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,Ds=Hc(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),wp=1e4,ya=n=>{let e=Object.create(null),t=0;return i=>{const r=e[i];return r!==void 0?r:(++t>wp&&(e=Object.create(null),t=1),e[i]=n(i))}},Ap=/-\w/g,Dn=ya(n=>n.replace(Ap,e=>e.slice(1).toUpperCase())),Rp=/\B([A-Z])/g,Gi=ya(n=>n.replace(Rp,"-$1").toLowerCase()),yd=ya(n=>n.charAt(0).toUpperCase()+n.slice(1)),Ha=ya(n=>n?`on${yd(n)}`:""),Xn=(n,e)=>!Object.is(n,e),Go=(n,...e)=>{for(let t=0;t<n.length;t++)n[t](...e)},Ed=(n,e,t,i=!1)=>{Object.defineProperty(n,e,{configurable:!0,enumerable:!1,writable:i,value:t})},Wc=n=>{const e=parseFloat(n);return isNaN(e)?n:e},Cp=n=>{const e=Mt(n)?Number(n):NaN;return isNaN(e)?n:e};let Mu;const Ea=()=>Mu||(Mu=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Cn(n){if(Ve(n)){const e={};for(let t=0;t<n.length;t++){const i=n[t],r=Mt(i)?Ip(i):Cn(i);if(r)for(const s in r)e[s]=r[s]}return e}else if(Mt(n)||ct(n))return n}const Pp=/;(?![^(]*\))/g,Lp=/:([^]+)/,Dp=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function Ip(n){const e={};return n.replace(Dp,t=>t.startsWith("/*")?"":t).split(Pp).forEach(t=>{if(t){const i=t.split(Lp);i.length>1&&(e[i[0].trim()]=i[1].trim())}}),e}function ba(n){let e="";if(Mt(n))e=n;else if(Ve(n))for(let t=0;t<n.length;t++){const i=ba(n[t]);i&&(e+=i+" ")}else if(ct(n))for(const t in n)n[t]&&(e+=t+" ");return e.trim()}const Up="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",Np=Hc(Up);function bd(n){return!!n||n===""}function Fp(n,e,t){if(n.length!==e.length)return!1;let i=!0;for(let r=0;i&&r<n.length;r++)i=Ta(n[r],e[r],t);return i}function yu(n,e,t){if(n.size!==e.size)return!1;const i=Array.from(e),r=new Uint8Array(i.length);for(const s of n){let o=-1;for(let a=0;a<i.length;a++)if(!r[a]&&Ta(s,i[a],t)){o=a;break}if(o<0)return!1;r[o]=1}return!0}function Op(n,e,t){let i=Oi(n),r=Oi(e);if(i||r||(i=Qo(n),r=Qo(e),i||r))return i&&r?yu(n,e,t):!1;const s=Object.keys(n).length,o=Object.keys(e).length;if(s!==o)return!1;for(const a in n){const l=st(n,a),c=st(e,a);if(l&&!c||!l&&c||!Ta(n[a],e[a],t))return!1}return bu(n)===bu(e)}function Eu(n,e,t,i){t||(t=[new Map,new Map]);const[r,s]=t;if(r.has(n)||s.has(e))return r.get(n)===e&&s.get(e)===n;r.set(n,e),s.set(e,n);const o=i(n,e,t);return r.delete(n),s.delete(e),o}function Ta(n,e,t){if(n===e)return!0;let i=Su(n),r=Su(e);return i||r?i&&r?n.getTime()===e.getTime():!1:(i=Fn(n),r=Fn(e),i||r?n===e:(i=Ve(n),r=Ve(e),i||r?i&&r?Eu(n,e,t,Fp):!1:(i=ct(n),r=ct(e),i||r?!i||!r?!1:Eu(n,e,t,Op):String(n)===String(e))))}function bu(n){return Object.getPrototypeOf(n)===null&&n[Symbol.toPrimitive]==null&&typeof n.toString!="function"&&typeof n.valueOf!="function"?as(n):String(n)}const Td=n=>!!(n&&n.__v_isRef===!0),Ut=n=>Mt(n)?n:n==null?"":Ve(n)||ct(n)&&(n.toString===Sd||!Ye(n.toString))?Td(n)?Ut(n.value):JSON.stringify(n,wd,2):String(n),wd=(n,e)=>Td(e)?wd(n,e.value):Oi(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((t,[i,r],s)=>(t[Va(i,s)+" =>"]=r,t),{})}:Qo(e)?{[`Set(${e.size})`]:[...e.values()].map(t=>Va(t))}:Fn(e)?Va(e):ct(e)&&!Ve(e)&&!Md(e)?String(e):e,Va=(n,e="")=>{var t;return Fn(n)?`Symbol(${(t=n.description)!=null?t:e})`:n};/**
* @vue/reactivity v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Pt;class Xc{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&Pt&&(Pt.active?(this.parent=Pt,this.index=(Pt.scopes||(Pt.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes){const i=this.scopes.slice();for(e=0,t=i.length;e<t;e++)i[e].pause()}for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes){const r=this.scopes.slice();for(e=0,t=r.length;e<t;e++)r[e].resume()}const i=this.effects.slice();for(e=0,t=i.length;e<t;e++)i[e].resume()}}run(e){if(this._active){const t=Pt;try{return Pt=this,e()}finally{Pt=t}}}on(){++this._on===1&&(this.prevScope=Pt,Pt=this)}off(){if(this._on>0&&--this._on===0){if(Pt===this)Pt=this.prevScope;else{let e=Pt;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let t,i;for(t=0,i=this.effects.length;t<i;t++)this.effects[t].stop();for(this.effects.length=0,t=0,i=this.cleanups.length;t<i;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){const r=this.scopes.slice();for(t=0,i=r.length;t<i;t++)r[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const r=this.parent.scopes.pop();r&&r!==this&&(this.parent.scopes[this.index]=r,r.index=this.index)}this.parent=void 0}}}function Ad(n){return new Xc(n)}function Rd(){return Pt}function Bp(n,e=!1){Pt&&(Pt.active?Pt.cleanups.push(n):n())}let mt;const Ga=new WeakSet;class Cd{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Pt&&(Pt.active?Pt.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Ga.has(this)&&(Ga.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Ld(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Tu(this),Dd(this);const e=mt,t=In;mt=this,In=!0;try{return this.fn()}finally{Id(this),mt=e,In=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)$c(e);this.deps=this.depsTail=void 0,Tu(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Ga.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Fl(this)&&this.run()}get dirty(){return Fl(this)}}let Pd=0,Is,Us;function Ld(n,e=!1){if(n.flags|=8,e){n.next=Us,Us=n;return}n.next=Is,Is=n}function qc(){Pd++}function Yc(){if(--Pd>0)return;if(Us){let e=Us;for(Us=void 0;e;){const t=e.next;e.next=void 0,e.flags&=-9,e=t}}let n;for(;Is;){let e=Is;for(Is=void 0;e;){const t=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(i){n||(n=i)}e=t}}if(n)throw n}function Dd(n){for(let e=n.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function Id(n){let e,t=n.depsTail,i=t;for(;i;){const r=i.prevDep;i.version===-1?(i===t&&(t=r),$c(i),zp(i)):e=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=r}n.deps=e,n.depsTail=t}function Fl(n){for(let e=n.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(Ud(e.dep.computed)||e.dep.version!==e.version))return!0;return!!n._dirty}function Ud(n){if(n.flags&4&&!(n.flags&16)||(n.flags&=-17,n.globalVersion===ks)||(n.globalVersion=ks,!n.isSSR&&n.flags&128&&(!n.deps&&!n._dirty||!Fl(n))))return;n.flags|=2;const e=n.dep,t=mt,i=In;mt=n,In=!0;try{Dd(n);const r=n.fn(n._value);(e.version===0||Xn(r,n._value))&&(n.flags|=128,n._value=r,e.version++)}catch(r){throw e.version++,r}finally{mt=t,In=i,Id(n),n.flags&=-3}}function $c(n,e=!1){const{dep:t,prevSub:i,nextSub:r}=n;if(i&&(i.nextSub=r,n.prevSub=void 0),r&&(r.prevSub=i,n.nextSub=void 0),t.subs===n&&(t.subs=i,!i&&t.computed)){t.computed.flags&=-5;for(let s=t.computed.deps;s;s=s.nextDep)$c(s,!0)}!e&&!--t.sc&&t.map&&t.map.delete(t.key)}function zp(n){const{prevDep:e,nextDep:t}=n;e&&(e.nextDep=t,n.prevDep=void 0),t&&(t.prevDep=e,n.nextDep=void 0)}let In=!0;const Nd=[];function jn(){Nd.push(In),In=!1}function Zn(){const n=Nd.pop();In=n===void 0?!0:n}function Tu(n){const{cleanup:e}=n;if(n.cleanup=void 0,e){const t=mt;mt=void 0;try{e()}finally{mt=t}}}let ks=0;class kp{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Kc{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!mt||!In||mt===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==mt)t=this.activeLink=new kp(mt,this),mt.deps?(t.prevDep=mt.depsTail,mt.depsTail.nextDep=t,mt.depsTail=t):mt.deps=mt.depsTail=t,Fd(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const i=t.nextDep;i.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=i),t.prevDep=mt.depsTail,t.nextDep=void 0,mt.depsTail.nextDep=t,mt.depsTail=t,mt.deps===t&&(mt.deps=i)}return t}trigger(e){this.version++,ks++,this.notify(e)}notify(e){qc();try{for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{Yc()}}}function Fd(n){if(n.dep.sc++,n.sub.flags&4){const e=n.dep.computed;if(e&&!n.dep.subs){e.flags|=20;for(let i=e.deps;i;i=i.nextDep)Fd(i)}const t=n.dep.subs;t!==n&&(n.prevSub=t,t&&(t.nextSub=n)),n.dep.subs=n}}const Ol=new WeakMap,dr=Symbol(""),Bl=Symbol(""),Jr=Symbol("");function kt(n,e,t){if(In&&mt){let i=Ol.get(n);i||Ol.set(n,i=new Map);let r=i.get(t);r||(i.set(t,r=new Kc),r.map=i,r.key=t),r.track()}}function hi(n,e,t,i,r,s){const o=Ol.get(n);if(!o){ks++;return}const a=l=>{l&&l.trigger()};if(qc(),e==="clear")o.forEach(a);else{const l=Ve(n),c=l&&Gc(t);if(l&&t==="length"){const u=Number(i);o.forEach((f,d)=>{(d==="length"||d===Jr||!Fn(d)&&d>=u)&&a(f)})}else switch((t!==void 0||o.has(void 0))&&a(o.get(t)),c&&a(o.get(Jr)),e){case"add":l?c&&a(o.get("length")):(a(o.get(dr)),Oi(n)&&a(o.get(Bl)));break;case"delete":l||(a(o.get(dr)),Oi(n)&&a(o.get(Bl)));break;case"set":Oi(n)&&a(o.get(dr));break}}Yc()}function Tr(n){const e=rt(n);return e===n||(kt(e,"iterate",Jr),dn(n))?e:On(n)?gi(n)?e.map(t=>Hi(mn(t))):e.map(Hi):e.map(mn)}function wa(n){return kt(n=rt(n),"iterate",Jr),n}const Hp=n=>Hi(mn(n));function fi(n){return On(n)?gi(n)?Hp:Hi:mn}const Vp={__proto__:null,[Symbol.iterator](){return Wa(this,Symbol.iterator,fi(this))},concat(...n){return Tr(this).concat(...n.map(e=>Ve(e)?Tr(e):e))},entries(){const n=fi(this);return Wa(this,"entries",e=>(e[1]=n(e[1]),e))},every(n,e){return ti(this,"every",n,e,void 0,arguments)},filter(n,e){return ti(this,"filter",n,e,t=>t.map(fi(this)),arguments)},find(n,e){return ti(this,"find",n,e,t=>fi(this)(t),arguments)},findIndex(n,e){return ti(this,"findIndex",n,e,void 0,arguments)},findLast(n,e){return ti(this,"findLast",n,e,t=>fi(this)(t),arguments)},findLastIndex(n,e){return ti(this,"findLastIndex",n,e,void 0,arguments)},forEach(n,e){return ti(this,"forEach",n,e,void 0,arguments)},includes(...n){return Xa(this,"includes",n)},indexOf(...n){return Xa(this,"indexOf",n)},join(n){return Tr(this).join(n)},lastIndexOf(...n){return Xa(this,"lastIndexOf",n)},map(n,e){return ti(this,"map",n,e,void 0,arguments)},pop(){return ms(this,"pop")},push(...n){return ms(this,"push",n)},reduce(n,...e){return Au(this,"reduce",n,e)},reduceRight(n,...e){return Au(this,"reduceRight",n,e)},shift(){return ms(this,"shift")},some(n,e){return ti(this,"some",n,e,void 0,arguments)},splice(...n){return ms(this,"splice",n)},toReversed(){return Tr(this).toReversed()},toSorted(n){return Tr(this).toSorted(n)},toSpliced(...n){return Tr(this).toSpliced(...n)},unshift(...n){return ms(this,"unshift",n)},values(){return Wa(this,"values",fi(this))}};function Wa(n,e,t){const i=wa(n),r=i[e],s=r.call(i);if(i!==n&&!dn(n)){if(s[Symbol.toStringTag]==="Array Iterator"){const o=Object.create(Object.getPrototypeOf(s));return o.next=()=>wu(s.next(),t),r!==Od[e]&&Object.defineProperties(o,{return:{get(){const a=s.return;return typeof a=="function"?a.bind(s):a}},throw:{get(){const a=s.throw;return typeof a=="function"?a.bind(s):a}}}),o}s._next=s.next,s.next=()=>wu(s._next(),t)}return s}function wu(n,e){return n.done||(n.value=e(n.value)),n}const Od=Array.prototype;function ti(n,e,t,i,r,s){const o=wa(n),a=o!==n&&!dn(n),l=o[e];if(l!==Od[e]){const f=l.apply(n,s);return a?mn(f):f}let c=t;if(o!==n)if(a){const f=fi(n);c=function(d,p){return t.call(this,f(d),p,n)}}else t.length>2&&(c=function(f,d){return t.call(this,f,d,n)});const u=l.call(o,c,i);return a&&r?r(u):u}function Au(n,e,t,i){const r=wa(n),s=r!==n&&!dn(n);let o=t,a=!1;if(r!==n)if(s){const c=fi(n);a=i.length===0,o=function(u,f,d){return a&&(a=!1,u=c(u)),t.call(this,u,c(f),d,n)}}else t.length>3&&(o=function(c,u,f){return t.call(this,c,u,f,n)});const l=r[e](o,...i);return a?fi(n)(l):l}function Xa(n,e,t){const i=rt(n);kt(i,"iterate",Jr);const r=i[e](...t);return(r===-1||r===!1)&&Jc(t[0])?(t[0]=rt(t[0]),i[e](...t)):r}function ms(n,e,t=[]){jn(),qc();const i=rt(n)[e].apply(n,t);return Yc(),Zn(),i}const Gp=Hc("__proto__,__v_isRef,__isVue"),Bd=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(Fn));function Wp(n){Fn(n)||(n=String(n));const e=rt(this);return kt(e,"has",n),e.hasOwnProperty(n)}class zd{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,i){if(t==="__v_skip")return e.__v_skip;const r=this._isReadonly,s=this._isShallow;if(t==="__v_isReactive")return!r;if(t==="__v_isReadonly")return r;if(t==="__v_isShallow")return s;if(t==="__v_raw")return i===(r?s?em:Gd:s?Vd:Hd).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(i)?e:void 0;const o=Ve(e);if(!r){let l;if(o&&(l=Vp[t]))return l;if(t==="hasOwnProperty")return Wp}const a=Reflect.get(e,t,Vt(e)?e:i);if((Fn(t)?Bd.has(t):Gp(t))||(r||kt(e,"get",t),s))return a;if(Vt(a)){const l=o&&Gc(t)?a:a.value;return r&&ct(l)?kl(l):l}return ct(a)?r?kl(a):qr(a):a}}class kd extends zd{constructor(e=!1){super(!1,e)}set(e,t,i,r){let s=e[t];const o=Ve(e)&&Gc(t);if(!this._isShallow){const c=On(s);if(!dn(i)&&!On(i)&&(s=rt(s),i=rt(i)),!o&&Vt(s)&&!Vt(i))return c||(s.value=i),!0}const a=o?Number(t)<e.length:st(e,t),l=Reflect.set(e,t,i,Vt(e)?e:r);return e===rt(r)&&l&&(a?Xn(i,s)&&hi(e,"set",t,i):hi(e,"add",t,i)),l}deleteProperty(e,t){const i=st(e,t);e[t];const r=Reflect.deleteProperty(e,t);return r&&i&&hi(e,"delete",t,void 0),r}has(e,t){const i=Reflect.has(e,t);return(!Fn(t)||!Bd.has(t))&&kt(e,"has",t),i}ownKeys(e){return kt(e,"iterate",Ve(e)?"length":dr),Reflect.ownKeys(e)}}class Xp extends zd{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}}const qp=new kd,Yp=new Xp,$p=new kd(!0);const zl=n=>n,uo=n=>Reflect.getPrototypeOf(n);function Kp(n,e,t){return function(...i){const r=this.__v_raw,s=rt(r),o=Oi(s),a=n==="entries"||n===Symbol.iterator&&o,l=n==="keys"&&o,c=r[n](...i),u=t?zl:e?Hi:mn;return!e&&kt(s,"iterate",l?Bl:dr),Rt(Object.create(c),{next(){const{value:f,done:d}=c.next();return d?{value:f,done:d}:{value:a?[u(f[0]),u(f[1])]:u(f),done:d}}})}}function fo(n){return function(...e){return n==="delete"?!1:n==="clear"?void 0:this}}function jp(n,e){const t={get(r){const s=this.__v_raw,o=rt(s),a=rt(r);n||(Xn(r,a)&&kt(o,"get",r),kt(o,"get",a));const{has:l}=uo(o),c=e?zl:n?Hi:mn;if(l.call(o,r))return c(s.get(r));if(l.call(o,a))return c(s.get(a));s!==o&&s.get(r)},get size(){const r=this.__v_raw;return!n&&kt(rt(r),"iterate",dr),r.size},has(r){const s=this.__v_raw,o=rt(s),a=rt(r);return n||(Xn(r,a)&&kt(o,"has",r),kt(o,"has",a)),r===a?s.has(r):s.has(r)||s.has(a)},forEach(r,s){const o=this,a=o.__v_raw,l=rt(a),c=e?zl:n?Hi:mn;return!n&&kt(l,"iterate",dr),a.forEach((u,f)=>r.call(s,c(u),c(f),o))}};return Rt(t,n?{add:fo("add"),set:fo("set"),delete:fo("delete"),clear:fo("clear")}:{add(r){const s=rt(this),o=uo(s),a=rt(r),l=!e&&!dn(r)&&!On(r)?a:r;return o.has.call(s,l)||Xn(r,l)&&o.has.call(s,r)||Xn(a,l)&&o.has.call(s,a)||(s.add(l),hi(s,"add",l,l)),this},set(r,s){!e&&!dn(s)&&!On(s)&&(s=rt(s));const o=rt(this),{has:a,get:l}=uo(o);let c=a.call(o,r);c||(r=rt(r),c=a.call(o,r));const u=l.call(o,r);return o.set(r,s),c?Xn(s,u)&&hi(o,"set",r,s):hi(o,"add",r,s),this},delete(r){const s=rt(this),{has:o,get:a}=uo(s);let l=o.call(s,r);l||(r=rt(r),l=o.call(s,r)),a&&a.call(s,r);const c=s.delete(r);return l&&hi(s,"delete",r,void 0),c},clear(){const r=rt(this),s=r.size!==0,o=r.clear();return s&&hi(r,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(r=>{t[r]=Kp(r,n,e)}),t}function jc(n,e){const t=jp(n,e);return(i,r,s)=>r==="__v_isReactive"?!n:r==="__v_isReadonly"?n:r==="__v_isShallow"?e:r==="__v_raw"?i:Reflect.get(st(t,r)&&r in i?t:i,r,s)}const Zp={get:jc(!1,!1)},Jp={get:jc(!1,!0)},Qp={get:jc(!0,!1)};const Hd=new WeakMap,Vd=new WeakMap,Gd=new WeakMap,em=new WeakMap;function tm(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function qr(n){return On(n)?n:Zc(n,!1,qp,Zp,Hd)}function nm(n){return Zc(n,!1,$p,Jp,Vd)}function kl(n){return Zc(n,!0,Yp,Qp,Gd)}function Zc(n,e,t,i,r){if(!ct(n)||n.__v_raw&&!(e&&n.__v_isReactive)||n.__v_skip||!Object.isExtensible(n))return n;const s=r.get(n);if(s)return s;const o=tm(Tp(n));if(o===0)return n;const a=new Proxy(n,o===2?i:t);return r.set(n,a),a}function gi(n){return On(n)?gi(n.__v_raw):!!(n&&n.__v_isReactive)}function On(n){return!!(n&&n.__v_isReadonly)}function dn(n){return!!(n&&n.__v_isShallow)}function Jc(n){return n?!!n.__v_raw:!1}function rt(n){const e=n&&n.__v_raw;return e?rt(e):n}function im(n){return!st(n,"__v_skip")&&Object.isExtensible(n)&&Ed(n,"__v_skip",!0),n}const mn=n=>ct(n)?qr(n):n,Hi=n=>ct(n)?kl(n):n;function Vt(n){return n?n.__v_isRef===!0:!1}function ze(n){return rm(n,!1)}function rm(n,e){return Vt(n)?n:new sm(n,e)}class sm{constructor(e,t){this.dep=new Kc,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:rt(e),this._value=t?e:mn(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){const t=this._rawValue,i=this.__v_isShallow||dn(e)||On(e);e=i?e:rt(e),Xn(e,t)&&(this._rawValue=e,this._value=i?e:mn(e),this.dep.trigger())}}function He(n){return Vt(n)?n.value:n}const om={get:(n,e,t)=>e==="__v_raw"?n:He(Reflect.get(n,e,t)),set:(n,e,t,i)=>{const r=n[e];return Vt(r)&&!Vt(t)?(r.value=t,!0):Reflect.set(n,e,t,i)}};function Wd(n){return gi(n)?n:new Proxy(n,om)}class am{constructor(e,t,i){this.fn=e,this.setter=t,this._value=void 0,this.dep=new Kc(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=ks-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&mt!==this)return Ld(this,!0),!0}get value(){const e=this.dep.track();return Ud(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function lm(n,e,t=!1){let i,r;return Ye(n)?i=n:(i=n.get,r=n.set),new am(i,r,t)}const ho={},ea=new WeakMap;let ir;function cm(n,e=!1,t=ir){if(t){let i=ea.get(t);i||ea.set(t,i=[]),i.push(n)}}function um(n,e,t=pt){const{immediate:i,deep:r,once:s,scheduler:o,augmentJob:a,call:l,onStop:c}=t,u=L=>r?L:dn(L)||r===!1||r===0?Hn(L,1):Hn(L);let f,d,p,g,_=!1,m=!1;if(Vt(n)?(d=()=>n.value,_=dn(n)):gi(n)?(d=()=>u(n),_=!0):Ve(n)?(m=!0,_=n.some(L=>gi(L)||dn(L)),d=()=>n.map(L=>{if(Vt(L))return L.value;if(gi(L))return u(L);if(Ye(L))return l?l(L,2):L()})):Ye(n)?e?d=l?()=>l(n,2):n:d=()=>{if(p){jn();try{p()}finally{Zn()}}const L=ir;ir=f;try{return l?l(n,3,[g]):n(g)}finally{ir=L}}:d=$n,e&&r){const L=d,A=r===!0?1/0:r;d=()=>Hn(L(),m?A+1:A)}const h=Rd(),C=()=>{f.stop(),h&&h.active&&Vc(h.effects,f)};let b=!1;if(s&&e){const L=e;e=(...A)=>{b=!0;try{return L(...A)}finally{C()}}}let M=m?new Array(n.length).fill(ho):ho;const O=L=>{if(!(b||!(f.flags&1)||!f.dirty&&!L))if(e){const A=f.run();if(L||r||_||(m?A.some((U,S)=>Xn(U,M[S])):Xn(A,M))){const U=ir;jn();try{p&&p(),ir=f;const S=[A,M===ho?void 0:m&&M[0]===ho?[]:M,g];M=A,l?l(e,3,S):e(...S)}finally{ir=U,Zn()}}}else f.run()};return a&&a(O),f=new Cd(d),f.scheduler=o?()=>o(O,!1):O,g=L=>cm(L,!1,f),p=f.onStop=()=>{const L=ea.get(f);if(L){if(l)l(L,4);else for(const A of L)A();ea.delete(f)}},c&&(f.onStop=()=>{p(),c()}),e?i?O(!0):M=f.run():o?o(O.bind(null,!0),!0):f.run(),C.pause=f.pause.bind(f),C.resume=f.resume.bind(f),C.stop=C,C}function Hn(n,e=1/0,t){if(e<=0||!ct(n)||n.__v_skip||(t=t||new Map,(t.get(n)||0)>=e))return n;if(t.set(n,e),e--,Vt(n))Hn(n.value,e,t);else if(Ve(n))if(gi(n)&&!On(n)&&!dn(n)){const i=rt(n);kt(i,"iterate",Jr);for(let r=0;r<i.length;r++){const s=i[r];Hn(Vt(s)?s:mn(s),e,t)}}else for(let i=0;i<n.length;i++)Hn(n[i],e,t);else if(Qo(n)||Oi(n))n.forEach(i=>{Hn(i,e,t)});else if(Md(n)){for(const r in n)Hn(n[r],e,t);const i=rt(n);for(const r of Object.getOwnPropertySymbols(i))Object.prototype.propertyIsEnumerable.call(i,r)&&Hn(n[r],e,t)}return n}/**
* @vue/runtime-core v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Zs(n,e,t,i){try{return i?n(...i):n()}catch(r){Aa(r,e,t)}}function Sn(n,e,t,i){if(Ye(n)){const r=Zs(n,e,t,i);return r&&xd(r)&&r.catch(s=>{Aa(s,e,t,void 0,!0)}),r}if(Ve(n)){const r=[];for(let s=0;s<n.length;s++)r.push(Sn(n[s],e,t,i));return r}}function Aa(n,e,t,i=!0,r=!1){const s=e?e.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:a}=e&&e.appContext.config||pt;if(e){let l=e.parent;const c=e.proxy,u=`https://vuejs.org/error-reference/#runtime-${t}`;for(;l;){const f=l.ec;if(f&&!l.isUnmounted&&(!r||l.scope.active)){for(let d=0;d<f.length;d++)if(f[d](n,c,u)===!1)return}l=l.parent}if(o){jn(),Zs(o,null,10,[n,c,u]),Zn();return}}fm(n,t,s,i,a)}function fm(n,e,t,i=!0,r=!1){if(r)throw n;console.error(n)}const Jt=[];let wn=-1;const Vn=[];let Ii=null,Vr=0;const Xd=Promise.resolve();let ta=null;function hn(n){const e=ta||Xd;return n?e.then(this?n.bind(this):n):e}function dm(n){let e=wn+1,t=Jt.length;for(;e<t;){const i=e+t>>>1,r=Jt[i],s=Hs(r);s<n||s===n&&r.flags&2?e=i+1:t=i}return e}function Ra(n){if(!(n.flags&1)){const e=Hs(n),t=Jt[Jt.length-1];!t||!(n.flags&2)&&e>=Hs(t)?Jt.push(n):Jt.splice(dm(e),0,n),n.flags|=1,qd()}}function qd(){ta||(ta=Xd.then(Kd))}function hm(n){if(!Ve(n))Ii&&n.id===-1?Ii.splice(Vr+1,0,n):n.flags&1||(Vn.push(n),n.flags|=1);else for(let e=0;e<n.length;e++)Vn.push(n[e]);qd()}function Yd(n,e,t,i=wn+1){for(;i<Jt.length;i++){const r=Jt[i];if(r&&r.flags&2){if(n&&r.id!==n.uid||e!==void 0&&!(r.id>=e))continue;Jt.splice(i,1),i=n?i-1:wn,r.flags&4&&(r.flags&=-2),r(),r.flags&4||(r.flags&=-2)}}}function $d(n,e,t=0){if(Vn.length){let i=Vn,r=0;if(e){i=[];for(let o=0;o<Vn.length;o++){const a=Vn[o];(a.i!==void 0?!a.i||a.i.uid<t:e.has(a))?Vn[r++]=a:i.push(a)}}const s=[...new Set(i)].sort((o,a)=>Hs(o)-Hs(a));if(Vn.length=r,Ii){for(let o=0;o<s.length;o++)Ii.push(s[o]);return}for(Ii=s,Vr=0;Vr<Ii.length;Vr++){const o=Ii[Vr];o.flags&4&&(o.flags&=-2),o.flags&8||o(),o.flags&=-2}Ii=null,Vr=0}}let qa=!1;function pm(n,e){if(qa){n();return}const t=e===void 0?void 0:new Set(Vn);n(),qa=!0;try{Yd(void 0,e),$d(void 0,t,e)}finally{qa=!1}}const Hs=n=>n.id==null?n.flags&2?-1:1/0:n.id;function Kd(n){try{for(wn=0;wn<Jt.length;wn++){const e=Jt[wn];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),Zs(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;wn<Jt.length;wn++){const e=Jt[wn];e&&(e.flags&=-2)}wn=-1,Jt.length=0,$d(),ta=null,(Jt.length||Vn.length)&&Kd()}}let Yt=null,jd=null;function na(n){const e=Yt;return Yt=n,jd=n&&n.type.__scopeId||null,e}function Ns(n,e=Yt,t){if(!e||n._n)return n;const i=(...r)=>{i._d&&oa(-1);const s=na(e),o=vi.length;let a;try{a=n(...r)}finally{for(let l=vi.length;l>o;l--)tu();na(s),i._d&&oa(1)}return a};return i._n=!0,i._c=!0,i._d=!0,i}function Zd(n,e){if(Yt===null)return n;const t=Ia(Yt),i=n.dirs||(n.dirs=[]);for(let r=0;r<e.length;r++){let[s,o,a,l=pt]=e[r];s&&(Ye(s)&&(s={mounted:s,updated:s}),s.deep&&Hn(o),i.push({dir:s,instance:t,value:o,oldValue:void 0,arg:a,modifiers:l}))}return n}function Xi(n,e,t,i){let r=n;if(i==="beforeMount")n._mount=n;else if(i==="beforeUpdate"){const a=e&&e._mount;a&&(a._latest=n,n._mount=a)}else if(i==="mounted"){const a=n._latest;n._mount=n._latest=void 0,a&&(r=a,a._mount=void 0)}const s=r.dirs,o=e&&e.dirs;for(let a=0;a<s.length;a++){let l=s[a];o?l.oldValue=o[a].value:i==="mounted"&&l.oldValue!==void 0&&(l=Rt({},l,{oldValue:void 0}));let c=l.dir[i];c&&(jn(),Sn(c,t,8,[n.el,l,r,e]),Zn())}}function Hl(n,e){if(Qt){let t=Qt.provides;const i=Qt.parent&&Qt.parent.provides;i===t&&(t=Qt.provides=Object.create(i)),t[n]=e}}function Bi(n,e,t=!1){const i=Lh();if(i||$r){let r=$r?$r._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(r&&n in r)return r[n];if(arguments.length>1)return t&&Ye(e)?e.call(i&&i.proxy):e}}const mm=Symbol.for("v-scx"),gm=()=>Bi(mm);function Qe(n,e,t){return Jd(n,e,t)}function Jd(n,e,t=pt){const{immediate:i,deep:r,flush:s,once:o}=t,a=Rt({},t),l=e&&i||!e&&s!=="post";let c;if(Ys){if(s==="sync"){const g=gm();c=g.__watcherHandles||(g.__watcherHandles=[])}else if(!l){const g=()=>{};return g.stop=$n,g.resume=$n,g.pause=$n,g}}let u=Qt,f;if(u&&Rd()!==u.scope)if(u.scope.active){const g=u.scope.run(()=>new Xc);g.run(()=>Bp(()=>Promise.resolve().then(()=>{u=null,f&&(f.i=null)}))),a.onStop=()=>g.stop()}else u=null;a.call=(g,_,m)=>Sn(g,u,_,m);let d=!1;s==="post"?a.scheduler=g=>{g.i=u,Kt(g,u&&u.suspense)}:s!=="sync"&&(d=!0,a.scheduler=(g,_)=>{_?g():Ra(g)}),a.augmentJob=g=>{f=g,e&&(g.flags|=4),d&&(g.flags|=2,u&&(g.id=u.uid,g.i=u))};const p=um(n,e,a);return Ys&&(c?c.push(p):l&&p()),p}function vm(n,e,t){const i=this.proxy,r=Mt(n)?n.includes(".")?Qd(i,n):()=>i[n]:n.bind(i,i);let s;Ye(e)?s=e:(s=e.handler,t=e);const o=Js(this),a=Jd(r,s.bind(i),t);return o(),a}function Qd(n,e){const t=e.split(".");return()=>{let i=n;for(let r=0;r<t.length&&i;r++)i=i[t[r]];return i}}const _m=Symbol("_vte"),Ca=n=>n.__isTeleport,un=Symbol("_leaveCb"),gs=Symbol("_enterCb");function xm(){const n={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return Jn(()=>{n.isMounted=!0}),ah(()=>{n.isUnmounting=!0}),n}const vn=[Function,Array],eh={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:vn,onEnter:vn,onAfterEnter:vn,onEnterCancelled:vn,onBeforeLeave:vn,onLeave:vn,onAfterLeave:vn,onLeaveCancelled:vn,onBeforeAppear:vn,onAppear:vn,onAfterAppear:vn,onAppearCancelled:vn},Sm={name:"BaseTransition",props:eh,setup(n,{slots:e}){const t=Lh(),i=xm();return()=>{const r=e.default&&ih(e.default(),!0),s=r&&r.length?th(r):t.subTree?Un():void 0;if(!s)return;const o=rt(n),{mode:a}=o;if(i.isLeaving)return Ya(s);const l=ia(s);if(!l)return Ya(s);const c=Vl(l,o,i,t);l.type!==Ht&&hr(l,c);let u=t.subTree&&ia(t.subTree);if(u&&u.type!==Ht&&!ar(u,l)&&Vs(t.subTree)){let f=Vl(u,o,i,t);if(hr(u,f),a==="out-in"&&l.type!==Ht)return i.isLeaving=!0,f.afterLeave=()=>{if(i.isLeaving=!1,!(t.job.flags&8))if(t.effect.flags&2){const d=()=>{t.job.flags&8||t.update()};d.i=t,Ra(d)}else t.update();delete f.afterLeave,u=void 0},Ya(s);a==="in-out"&&l.type!==Ht?f.delayLeave=(d,p,g)=>{const _=nh(i,u);_[String(u.key)]=u,d[un]=()=>{p(),d[un]=void 0,delete c.delayedLeave,delete f.delayLeave,u=void 0},c.delayedLeave=()=>{g(),delete c.delayedLeave,delete f.delayLeave,u=void 0}}:u=void 0}else u&&(u=void 0);return s}}};function th(n){let e=n[0];if(n.length>1){for(const t of n)if(t.type!==Ht){e=t;break}}return e}const Mm=Sm;function nh(n,e){const{leavingVNodes:t}=n;let i=t.get(e.type);return i||(i=Object.create(null),t.set(e.type,i)),i}function Vl(n,e,t,i){const{appear:r,mode:s,persisted:o=!1,onBeforeEnter:a,onEnter:l,onAfterEnter:c,onEnterCancelled:u,onBeforeLeave:f,onLeave:d,onAfterLeave:p,onLeaveCancelled:g,onBeforeAppear:_,onAppear:m,onAfterAppear:h,onAppearCancelled:C}=e,b=String(n.key),M=nh(t,n),O=(U,S)=>{U&&Sn(U,i,9,S)},L=(U,S)=>{const x=S[1];O(U,S),Ve(U)?U.every(I=>I.length<=1)&&x():U.length<=1&&x()},A={mode:s,persisted:o,beforeEnter(U){let S=a;if(!t.isMounted)if(r)S=_||a;else return;U[un]&&U[un](!0);const x=M[b];if(x&&ar(n,x)){let I=x.el[un];if(!I){const N=Vs(x);I=N&&N.el[un]}I&&I()}O(S,[U])},enter(U){if(U[un]){A.delayedLeave&&A.delayedLeave();return}let S=l,x=c,I=u;if(!t.isMounted)if(r)S=m||l,x=h||c,I=C||u;else return;let N=!1;U[gs]=Z=>{N||(N=!0,Z?O(I,[U]):O(x,[U]),A.delayedLeave&&A.delayedLeave(),U[gs]=void 0)};const B=U[gs].bind(null,!1);S?L(S,[U,B]):B()},leave(U,S){const x=String(n.key);if(U[gs]&&U[gs](!0),t.isUnmounting)return S();O(f,[U]);let I=!1;U[un]=B=>{I||(I=!0,S(),B?O(g,[U]):O(p,[U]),U[un]=void 0,M[x]===n&&delete M[x])};const N=U[un].bind(null,!1);M[x]=n,d?L(d,[U,N]):N()},clone(U){const S=Vl(U,e,t,i);return S.afterLeave=()=>{A.afterLeave&&A.afterLeave()},S.delayLeave=(x,I,N)=>{A.delayLeave?A.delayLeave(x,I,N):N()},S.delayedLeave=()=>{A.delayedLeave&&A.delayedLeave()},S}};return A}function Ya(n){if(Pa(n))return n=Vi(n),n.children=null,n}function ia(n){if(!Pa(n))return Ca(n.type)&&n.children?th(n.children):n;if(n.component)return n.component.subTree;const{shapeFlag:e,children:t}=n;if(t){if(e&16)return t[0];if(e&32&&Ye(t.default))return t.default()}}function hr(n,e){if(n.shapeFlag&6&&n.component){n.transition=e;const t=n.component.subTree;hr(Ca(t.type)&&ia(t)||t,e)}else if(n.shapeFlag&128){const t=n.suspense;if(t){const i=t.isHydrating?t.pendingBranch:t.activeBranch;i&&hr(i,e.clone(i))}else n.ssContent.transition=e.clone(n.ssContent),n.ssFallback.transition=e.clone(n.ssFallback)}else if(n.transition=e,n.type===Nt&&Ve(n.children)){const t=ph(n.children,!1);t&&hr(t,e)}}function ih(n,e=!1,t){let i=[],r=0;for(let s=0;s<n.length;s++){let o=n[s];const a=t==null?o.key:String(t)+String(o.key!=null?o.key:s);o.type===Nt?(o.patchFlag&128&&r++,i=i.concat(ih(o.children,e,a))):(e||o.type!==Ht)&&i.push(a!=null?Vi(o,{key:a}):o)}if(r>1)for(let s=0;s<i.length;s++)i[s].patchFlag=-2;return i}function Vs(n){if(n.component)return Vs(n.component.subTree);if(n.type===Nt){const e=Ve(n.children)&&ph(n.children,!1);return e?Vs(e):void 0}if(n.type!==Ht)return n}function Qn(n,e){return Ye(n)?Rt({name:n.name},e,{setup:n}):n}function rh(n){n.ids=[n.ids[0]+n.ids[2]+++"-",0,0]}function Ru(n,e){let t;return!!((t=Object.getOwnPropertyDescriptor(n,e))&&!t.configurable)}const ra=new WeakMap;function Fs(n,e,t,i,r=!1){if(Ve(n)){n.forEach((_,m)=>Fs(_,e&&(Ve(e)?e[m]:e),t,i,r));return}if(Yr(i)&&!r){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&Fs(n,e,t,i.component.subTree);return}const s=i.shapeFlag&4?Ia(i.component):i.el,o=r?null:s,{i:a,r:l}=n,c=e&&e.r,u=a.refs===pt?a.refs={}:a.refs,f=a.setupState,d=rt(f),p=f===pt?_d:_=>Ru(u,_)?!1:st(d,_),g=(_,m)=>!(m&&Ru(u,m));if(c!=null&&c!==l){if(Cu(e),Mt(c))u[c]=null,p(c)&&(f[c]=null);else if(Vt(c)){const _=e;g(c,_.k)&&(c.value=null),_.k&&(u[_.k]=null)}}if(Ye(l))Zs(l,a,12,[o,u]);else{const _=Mt(l),m=Vt(l);if(_||m){const h=()=>{if(n.f){const C=_?p(l)?f[l]:u[l]:g()||!n.k?l.value:u[n.k];if(r)Ve(C)&&Vc(C,s);else if(Ve(C))C.includes(s)||C.push(s);else if(_)u[l]=[s],p(l)&&(f[l]=u[l]);else{const b=[s];g(l,n.k)&&(l.value=b),n.k&&(u[n.k]=b)}}else _?(u[l]=o,p(l)&&(f[l]=o)):m&&(g(l,n.k)&&(l.value=o),n.k&&(u[n.k]=o))};if(o){const C=()=>{h(),ra.delete(n)};C.id=-1,ra.set(n,C),Kt(C,t)}else Cu(n),h()}}}function Cu(n){const e=ra.get(n);e&&(e.flags|=8,ra.delete(n))}Ea().requestIdleCallback;Ea().cancelIdleCallback;const Yr=n=>!!n.type.__asyncLoader,Pa=n=>n.type.__isKeepAlive;function ym(n,e){sh(n,"a",e)}function Em(n,e){sh(n,"da",e)}function sh(n,e,t=Qt){const i=n.__wdc||(n.__wdc=()=>{let r=t;for(;r;){if(r.isDeactivated)return;r=r.parent}return n()});if(Gs(e,i,t),t){let r=t.parent;for(;r&&r.parent;)Pa(r.parent.vnode)&&bm(i,e,t,r),r=r.parent}}function bm(n,e,t,i){const r=Gs(e,n,i,!0),s=Gs("um",()=>Vc(i[e],r),t);s.flags=16}function Gs(n,e,t=Qt,i=!1){if(t){const r=t[n]||(t[n]=[]),s=e.__weh||(e.__weh=(...o)=>{jn();const a=Js(t),l=Sn(e,t,n,o);return a(),Zn(),l});return i?r.unshift(s):r.push(s),s}}const Ei=n=>(e,t=Qt)=>{(!Ys||n==="sp")&&Gs(n,(...i)=>e(...i),t)},oh=Ei("bm"),Jn=Ei("m"),Tm=Ei("bu"),wm=Ei("u"),ah=Ei("bum"),_r=Ei("um"),Am=Ei("sp"),Rm=Ei("rtg"),Cm=Ei("rtc");function Pm(n,e=Qt){Gs("ec",n,e)}const Lm=Symbol.for("v-ndc");function lh(n,e,t,i){let r;const s=t,o=Ve(n);if(o||Mt(n)){const a=o&&gi(n);let l=!1,c=!1;a&&(l=!dn(n),c=On(n),n=wa(n)),r=new Array(n.length);for(let u=0,f=n.length;u<f;u++)r[u]=e(l?c?Hi(mn(n[u])):mn(n[u]):n[u],u,void 0,s)}else if(typeof n=="number")if(!Number.isInteger(n)||n<0)r=[];else{r=new Array(n);for(let a=0;a<n;a++)r[a]=e(a+1,a,void 0,s)}else if(ct(n))if(n[Symbol.iterator])r=Array.from(n,(a,l)=>e(a,l,void 0,s));else{const a=Object.keys(n);r=new Array(a.length);for(let l=0,c=a.length;l<c;l++){const u=a[l];r[l]=e(n[u],u,l,s)}}else r=[];return r}function Gl(n,e,t,i,r,s){if(t==null&&(t={}),Yt.ce||Yt.parent&&Yr(Yt.parent)&&Yt.parent.ce){const c=t,u=Object.keys(c).length>0;return e!=="default"&&(c.name=e),vt(),Xs(Nt,null,[At("slot",c,i)],u?-2:64)}let o=n[e];o&&o._c&&(o._d=!1);const a=vi.length;vt();let l;try{const c=o&&ch(o(t)),u=t.key||s||c&&c.key;l=Xs(Nt,{key:(u&&!Fn(u)?u:`_${e}`)+(!c&&i?"_fb":"")},c||(i?i():[]),c&&n._===1?64:-2)}catch(c){for(let u=vi.length;u>a;u--)tu();throw c}finally{o&&o._c&&(o._d=!0)}return l}function ch(n){return n.some(e=>Qr(e)?!(e.type===Ht||e.type===Nt&&!ch(e.children)):!0)?n:null}const Wl=n=>n?Dh(n)?Ia(n):Wl(n.parent):null,Os=Rt(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>Wl(n.parent),$root:n=>Wl(n.root),$host:n=>n.ce,$emit:n=>n.emit,$options:n=>fh(n),$forceUpdate:n=>n.f||(n.f=()=>{Ra(n.update)}),$nextTick:n=>n.n||(n.n=hn.bind(n.proxy)),$watch:n=>vm.bind(n)}),$a=(n,e)=>n!==pt&&!n.__isScriptSetup&&st(n,e),Dm={get({_:n},e){if(e==="__v_skip")return!0;const{ctx:t,setupState:i,data:r,props:s,accessCache:o,type:a,appContext:l}=n;if(e[0]!=="$"){const d=o[e];if(d!==void 0)switch(d){case 1:return i[e];case 2:return r[e];case 4:return t[e];case 3:return s[e]}else{if($a(i,e))return o[e]=1,i[e];if(r!==pt&&st(r,e))return o[e]=2,r[e];if(st(s,e))return o[e]=3,s[e];if(t!==pt&&st(t,e))return o[e]=4,t[e];Xl&&(o[e]=0)}}const c=Os[e];let u,f;if(c)return e==="$attrs"&&kt(n.attrs,"get",""),c(n);if((u=a.__cssModules)&&(u=u[e]))return u;if(t!==pt&&st(t,e))return o[e]=4,t[e];if(f=l.config.globalProperties,st(f,e))return f[e]},set({_:n},e,t){const{data:i,setupState:r,ctx:s}=n;return $a(r,e)?(r[e]=t,!0):i!==pt&&st(i,e)?(i[e]=t,!0):st(n.props,e)||e[0]==="$"&&e.slice(1)in n?!1:(s[e]=t,!0)},has({_:{data:n,setupState:e,accessCache:t,ctx:i,appContext:r,props:s,type:o}},a){let l;return!!(t[a]||n!==pt&&a[0]!=="$"&&st(n,a)||$a(e,a)||st(s,a)||st(i,a)||st(Os,a)||st(r.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(n,e,t){return t.get!=null?n._.accessCache[e]=0:st(t,"value")&&this.set(n,e,t.value,null),Reflect.defineProperty(n,e,t)}};function Pu(n){return Ve(n)?n.reduce((e,t)=>(e[t]=null,e),{}):n}let Xl=!0;function Im(n){const e=fh(n),t=n.proxy,i=n.ctx;Xl=!1,e.beforeCreate&&Lu(e.beforeCreate,n,"bc");const{data:r,computed:s,methods:o,watch:a,provide:l,inject:c,created:u,beforeMount:f,mounted:d,beforeUpdate:p,updated:g,activated:_,deactivated:m,beforeDestroy:h,beforeUnmount:C,destroyed:b,unmounted:M,render:O,renderTracked:L,renderTriggered:A,errorCaptured:U,serverPrefetch:S,expose:x,inheritAttrs:I,components:N,directives:B,filters:Z}=e;if(c&&Um(c,i,null),o)for(const te in o){const W=o[te];Ye(W)&&(i[te]=W.bind(t))}if(r){const te=r.call(t,t);ct(te)&&(n.data=qr(te))}if(Xl=!0,s)for(const te in s){const W=s[te],ye=Ye(W)?W.bind(t,t):Ye(W.get)?W.get.bind(t,t):$n,$=!Ye(W)&&Ye(W.set)?W.set.bind(t):$n,ce=it({get:ye,set:$});Object.defineProperty(i,te,{enumerable:!0,configurable:!0,get:()=>ce.value,set:Q=>ce.value=Q})}if(a)for(const te in a)uh(a[te],i,t,te);if(l){const te=Ye(l)?l.call(t):l;Reflect.ownKeys(te).forEach(W=>{Hl(W,te[W])})}u&&Lu(u,n,"c");function G(te,W){Ve(W)?W.forEach(ye=>te(ye.bind(t))):W&&te(W.bind(t))}if(G(oh,f),G(Jn,d),G(Tm,p),G(wm,g),G(ym,_),G(Em,m),G(Pm,U),G(Cm,L),G(Rm,A),G(ah,C),G(_r,M),G(Am,S),Ve(x))if(x.length){const te=n.exposed||(n.exposed={});x.forEach(W=>{Object.defineProperty(te,W,{get:()=>t[W],set:ye=>t[W]=ye,enumerable:!0})})}else n.exposed||(n.exposed={});O&&n.render===$n&&(n.render=O),I!=null&&(n.inheritAttrs=I),N&&(n.components=N),B&&(n.directives=B),S&&rh(n)}function Um(n,e,t=$n){Ve(n)&&(n=ql(n));for(const i in n){const r=n[i];let s;ct(r)?"default"in r?s=Bi(r.from||i,r.default,!0):s=Bi(r.from||i):s=Bi(r),Vt(s)?Object.defineProperty(e,i,{enumerable:!0,configurable:!0,get:()=>s.value,set:o=>s.value=o}):e[i]=s}}function Lu(n,e,t){Sn(Ve(n)?n.map(i=>i.bind(e.proxy)):n.bind(e.proxy),e,t)}function uh(n,e,t,i){let r=i.includes(".")?Qd(t,i):()=>t[i];if(Mt(n)){const s=e[n];Ye(s)&&Qe(r,s)}else if(Ye(n))Qe(r,n.bind(t));else if(ct(n))if(Ve(n))n.forEach(s=>uh(s,e,t,i));else{const s=Ye(n.handler)?n.handler.bind(t):e[n.handler];Ye(s)&&Qe(r,s,n)}}function fh(n){const e=n.type,{mixins:t,extends:i}=e,{mixins:r,optionsCache:s,config:{optionMergeStrategies:o}}=n.appContext,a=s.get(e);let l;return a?l=a:!r.length&&!t&&!i?l=e:(l={},r.length&&r.forEach(c=>sa(l,c,o,!0)),sa(l,e,o)),ct(e)&&s.set(e,l),l}function sa(n,e,t,i=!1){const{mixins:r,extends:s}=e;s&&sa(n,s,t,!0),r&&r.forEach(o=>sa(n,o,t,!0));for(const o in e)if(!(i&&o==="expose")){const a=Nm[o]||t&&t[o];n[o]=a?a(n[o],e[o]):e[o]}return n}const Nm={data:Du,props:Iu,emits:Iu,methods:Rs,computed:Rs,beforeCreate:$t,created:$t,beforeMount:$t,mounted:$t,beforeUpdate:$t,updated:$t,beforeDestroy:$t,beforeUnmount:$t,destroyed:$t,unmounted:$t,activated:$t,deactivated:$t,errorCaptured:$t,serverPrefetch:$t,components:Rs,directives:Rs,watch:Om,provide:Du,inject:Fm};function Du(n,e){return e?n?function(){return Rt(Ye(n)?n.call(this,this):n,Ye(e)?e.call(this,this):e)}:e:n}function Fm(n,e){return Rs(ql(n),ql(e))}function ql(n){if(Ve(n)){const e={};for(let t=0;t<n.length;t++)e[n[t]]=n[t];return e}return n}function $t(n,e){return n?[...new Set([].concat(n,e))]:e}function Rs(n,e){return n?Rt(Object.create(null),n,e):e}function Iu(n,e){return n?Ve(n)&&Ve(e)?[...new Set([...n,...e])]:Rt(Object.create(null),Pu(n),Pu(e??{})):e}function Om(n,e){if(!n)return e;if(!e)return n;const t=Rt(Object.create(null),n);for(const i in e)t[i]=$t(n[i],e[i]);return t}function dh(){return{app:null,config:{isNativeTag:_d,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Bm=0;function zm(n,e){return function(i,r=null){Ye(i)||(i=Rt({},i)),r!=null&&!ct(r)&&(r=null);const s=dh(),o=new WeakSet,a=[];let l=!1;const c=s.app={_uid:Bm++,_component:i,_props:r,_container:null,_context:s,_instance:null,version:vg,get config(){return s.config},set config(u){},use(u,...f){return o.has(u)||(u&&Ye(u.install)?(o.add(u),u.install(c,...f)):Ye(u)&&(o.add(u),u(c,...f))),c},mixin(u){return s.mixins.includes(u)||s.mixins.push(u),c},component(u,f){return f?(s.components[u]=f,c):s.components[u]},directive(u,f){return f?(s.directives[u]=f,c):s.directives[u]},mount(u,f,d){if(!l){const p=c._ceVNode||At(i,r);return p.appContext=s,d===!0?d="svg":d===!1&&(d=void 0),n(p,u,d),l=!0,c._container=u,u.__vue_app__=c,Ia(p.component)}},onUnmount(u){a.push(u)},unmount(){l&&(Sn(a,c._instance,16),n(null,c._container),delete c._container.__vue_app__)},provide(u,f){return s.provides[u]=f,c},runWithContext(u){const f=$r;$r=c;try{return u()}finally{$r=f}}};return c}}let $r=null;const km=(n,e)=>e==="modelValue"||e==="model-value"?n.modelModifiers:n[`${e}Modifiers`]||n[`${Dn(e)}Modifiers`]||n[`${Gi(e)}Modifiers`];function Hm(n,e,...t){if(n.isUnmounted)return;const i=n.vnode.props||pt;let r=t;const s=e.startsWith("update:"),o=s&&km(i,e.slice(7));o&&(o.trim&&(r=t.map(u=>Mt(u)?u.trim():u)),o.number&&(r=r.map(Wc)));let a,l=i[a=Ha(e)]||i[a=Ha(Dn(e))];!l&&s&&(l=i[a=Ha(Gi(e))]),l&&Sn(l,n,6,r);const c=i[a+"Once"];if(c){if(!n.emitted)n.emitted={};else if(n.emitted[a])return;n.emitted[a]=!0,Sn(c,n,6,r)}}const Vm=new WeakMap;function hh(n,e,t=!1){const i=t?Vm:e.emitsCache,r=i.get(n);if(r!==void 0)return r;const s=n.emits;let o={},a=!1;if(!Ye(n)){const l=c=>{const u=hh(c,e,!0);u&&(a=!0,Rt(o,u))};!t&&e.mixins.length&&e.mixins.forEach(l),n.extends&&l(n.extends),n.mixins&&n.mixins.forEach(l)}return!s&&!a?(ct(n)&&i.set(n,null),null):(Ve(s)?s.forEach(l=>o[l]=null):Rt(o,s),ct(n)&&i.set(n,o),o)}function La(n,e){return!n||!Sa(e)?!1:(e=e.slice(2),e=e==="Once"?e:e.replace(/Once$/,""),st(n,e[0].toLowerCase()+e.slice(1))||st(n,Gi(e))||st(n,e))}function Uu(n){const{type:e,vnode:t,proxy:i,withProxy:r,propsOptions:[s],slots:o,attrs:a,emit:l,render:c,renderCache:u,props:f,data:d,setupState:p,ctx:g,inheritAttrs:_}=n,m=na(n);let h,C;try{if(t.shapeFlag&4){const M=r||i,O=M;h=Gn(c.call(O,M,u,f,p,d,g)),C=a}else{const M=e;h=Gn(M.length>1?M(f,{attrs:a,slots:o,emit:l}):M(f,null)),C=e.props?a:Gm(a)}}catch(M){vi.length=0,Aa(M,n,1),h=At(Ht)}let b=h;if(C&&_!==!1){const M=Object.keys(C),{shapeFlag:O}=b;M.length&&O&7&&(s&&M.some(Ma)&&(C=Wm(C,s)),b=Vi(b,C,!1,!0))}if(t.dirs&&(b=Vi(b,null,!1,!0),b.dirs=b.dirs?b.dirs.concat(t.dirs):t.dirs),t.transition){const M=Ca(b.type)&&ia(b)||b;hr(M,t.transition)}return h=b,na(m),h}function ph(n,e=!0){let t;for(let i=0;i<n.length;i++){const r=n[i];if(Qr(r)){if(r.type!==Ht||r.children==="v-if"){if(t)return;t=r}}else return}return t}const Gm=n=>{let e;for(const t in n)(t==="class"||t==="style"||Sa(t))&&((e||(e={}))[t]=n[t]);return e},Wm=(n,e)=>{const t={};for(const i in n)(!Ma(i)||!(i.slice(9)in e))&&(t[i]=n[i]);return t};function Xm(n,e,t){const{props:i,children:r,component:s}=n,{props:o,children:a,patchFlag:l}=e,c=s.emitsOptions;if(e.dirs||e.transition)return!0;if(t&&l>=0){if(l&1024)return!0;if(l&16)return i?Nu(i,o,c):!!o;if(l&8){const u=e.dynamicProps;for(let f=0;f<u.length;f++){const d=u[f];if(mh(o,i,d)&&!La(c,d))return!0}}}else return(r||a)&&(!a||!a.$stable)?!0:i===o?!1:i?o?Nu(i,o,c):!0:!!o;return!1}function Nu(n,e,t){const i=Object.keys(e);if(i.length!==Object.keys(n).length)return!0;for(let r=0;r<i.length;r++){const s=i[r];if(!st(n,s)||mh(e,n,s)&&!La(t,s))return!0}return!1}function mh(n,e,t){const i=n[t],r=e[t];return t==="style"&&ct(i)&&ct(r)?!Ta(i,r):i!==r}function qm({vnode:n,parent:e,suspense:t},i){for(;e;){const r=e.subTree;if(r.suspense&&r.suspense.activeBranch===n&&(r.suspense.vnode.el=r.el=i,n=r),r===n)(n=e.vnode).el=i,e=e.parent;else break}t&&t.activeBranch===n&&(t.vnode.el=i)}const gh={},vh=()=>Object.create(gh),_h=n=>Object.getPrototypeOf(n)===gh;function Ym(n,e,t,i=!1){const r={},s=vh();n.propsDefaults=Object.create(null),xh(n,e,r,s);for(const o in n.propsOptions[0])o in r||(r[o]=void 0);t?n.props=i?r:nm(r):n.type.props?n.props=r:n.props=s,n.attrs=s}function $m(n,e,t,i){const{props:r,attrs:s,vnode:{patchFlag:o}}=n,a=rt(r),[l]=n.propsOptions;let c=!1;if((i||o>0)&&!(o&16)){if(o&8){const u=n.vnode.dynamicProps;for(let f=0;f<u.length;f++){let d=u[f];if(La(n.emitsOptions,d))continue;const p=e[d];if(l)if(st(s,d))p!==s[d]&&(s[d]=p,c=!0);else{const g=Dn(d);r[g]=Yl(l,a,g,p,n,!1)}else p!==s[d]&&(s[d]=p,c=!0)}}}else{xh(n,e,r,s)&&(c=!0);let u;for(const f in a)(!e||!st(e,f)&&((u=Gi(f))===f||!st(e,u)))&&(l?t&&(t[f]!==void 0||t[u]!==void 0)&&(r[f]=Yl(l,a,f,void 0,n,!0)):delete r[f]);if(s!==a)for(const f in s)(!e||!st(e,f))&&(delete s[f],c=!0)}c&&hi(n.attrs,"set","")}function xh(n,e,t,i){const[r,s]=n.propsOptions;let o=!1,a;if(e)for(let l in e){if(Ds(l))continue;const c=e[l];let u;r&&st(r,u=Dn(l))?!s||!s.includes(u)?t[u]=c:(a||(a={}))[u]=c:La(n.emitsOptions,l)||(!(l in i)||c!==i[l])&&(i[l]=c,o=!0)}if(s){const l=rt(t),c=a||pt;for(let u=0;u<s.length;u++){const f=s[u];t[f]=Yl(r,l,f,c[f],n,!st(c,f))}}return o}function Yl(n,e,t,i,r,s){const o=n[t];if(o!=null){const a=st(o,"default");if(a&&i===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&Ye(l)){const{propsDefaults:c}=r;if(t in c)i=c[t];else{const u=Js(r);i=c[t]=l.call(null,e),u()}}else i=l;r.ce&&r.ce._setProp(t,i)}o[0]&&(s&&!a?i=!1:o[1]&&(i===""||i===Gi(t))&&(i=!0))}return i}const Km=new WeakMap;function Sh(n,e,t=!1){const i=t?Km:e.propsCache,r=i.get(n);if(r)return r;const s=n.props,o={},a=[];let l=!1;if(!Ye(n)){const u=f=>{l=!0;const[d,p]=Sh(f,e,!0);Rt(o,d),p&&a.push(...p)};!t&&e.mixins.length&&e.mixins.forEach(u),n.extends&&u(n.extends),n.mixins&&n.mixins.forEach(u)}if(!s&&!l)return ct(n)&&i.set(n,ur),ur;if(Ve(s))for(let u=0;u<s.length;u++){const f=Dn(s[u]);Fu(f)&&(o[f]=pt)}else if(s)for(const u in s){const f=Dn(u);if(Fu(f)){const d=s[u],p=o[f]=Ve(d)||Ye(d)?{type:d}:Rt({},d),g=p.type;let _=!1,m=!0;if(Ve(g))for(let h=0;h<g.length;++h){const C=g[h],b=Ye(C)&&C.name;if(b==="Boolean"){_=!0;break}else b==="String"&&(m=!1)}else _=Ye(g)&&g.name==="Boolean";p[0]=_,p[1]=m,(_||st(p,"default"))&&a.push(f)}}const c=[o,a];return ct(n)&&i.set(n,c),c}function Fu(n){return n[0]!=="$"&&!Ds(n)}const Qc=n=>n==="_"||n==="_ctx"||n==="$stable",eu=n=>Ve(n)?n.map(Gn):[Gn(n)],jm=(n,e,t)=>{if(e._n)return e;const i=Ns((...r)=>eu(e(...r)),t);return i._c=!1,i},Mh=(n,e,t)=>{const i=n._ctx;for(const r in n){if(Qc(r))continue;const s=n[r];if(Ye(s))e[r]=jm(r,s,i);else if(s!=null){const o=eu(s);e[r]=()=>o}}},yh=(n,e)=>{const t=eu(e);n.slots.default=()=>t},Eh=(n,e,t)=>{for(const i in e)(t||!Qc(i))&&(n[i]=e[i])},Zm=(n,e,t)=>{const i=n.slots=vh();if(n.vnode.shapeFlag&32){const r=e._;r?(Eh(i,e,t),t&&Ed(i,"_",r,!0)):Mh(e,i)}else e&&yh(n,e)},Jm=(n,e,t)=>{const{vnode:i,slots:r}=n;let s=!0,o=pt;if(i.shapeFlag&32){const a=e._;a?t&&a===1?s=!1:Eh(r,e,t):(s=!e.$stable,Mh(e,r)),o=e}else e&&(yh(n,e),o={default:1});if(s)for(const a in r)!Qc(a)&&o[a]==null&&delete r[a]},Kt=rg;function Qm(n){return eg(n)}function eg(n,e){const t=Ea();t.__VUE__=!0;const{insert:i,remove:r,patchProp:s,createElement:o,createText:a,createComment:l,setText:c,setElementText:u,parentNode:f,nextSibling:d,setScopeId:p=$n,insertStaticContent:g}=n,_=(E,D,z,R=null,oe=null,j=null,de=void 0,ae=null,me=!!D.dynamicChildren)=>{if(E===D)return;E&&!ar(E,D)&&(R=_e(E),Q(E,oe,j,!0),E=null),D.patchFlag===-2&&(me=!1,D.dynamicChildren=null),D.dynamicChildren&&E&&E.dynamicChildren&&E.dynamicChildren.hasOnce&&(D.dynamicChildren===ur&&(D.dynamicChildren=[]),D.dynamicChildren.hasOnce=!0);const{type:J,ref:T,shapeFlag:v}=D;switch(J){case Da:m(E,D,z,R);break;case Ht:h(E,D,z,R);break;case ja:E==null&&C(D,z,R,de);break;case Nt:N(E,D,z,R,oe,j,de,ae,me);break;default:v&1?O(E,D,z,R,oe,j,de,ae,me):v&6?B(E,D,z,R,oe,j,de,ae,me):(v&64||v&128)&&J.process(E,D,z,R,oe,j,de,ae,me,we)}T!=null&&oe?Fs(T,E&&E.ref,j,D||E,!D):T==null&&E&&E.ref!=null&&Fs(E.ref,null,j,E,!0)},m=(E,D,z,R)=>{if(E==null)i(D.el=a(D.children),z,R);else{const oe=D.el=E.el;D.children!==E.children&&c(oe,D.children)}},h=(E,D,z,R)=>{E==null?i(D.el=l(D.children||""),z,R):D.el=E.el},C=(E,D,z,R)=>{[E.el,E.anchor]=g(E.children,D,z,R,E.el,E.anchor)},b=({el:E,anchor:D},z,R)=>{let oe;for(;E&&E!==D;)oe=d(E),i(E,z,R),E=oe;i(D,z,R)},M=({el:E,anchor:D})=>{let z;for(;E&&E!==D;)z=d(E),r(E),E=z;r(D)},O=(E,D,z,R,oe,j,de,ae,me)=>{if(D.type==="svg"?de="svg":D.type==="math"&&(de="mathml"),E==null)L(D,z,R,oe,j,de,ae,me);else{const J=E.el&&E.el._isVueCE?E.el:null;try{J&&J._beginPatch(),S(E,D,oe,j,de,ae,me)}finally{J&&J._endPatch()}}},L=(E,D,z,R,oe,j,de,ae)=>{let me,J;const{props:T,shapeFlag:v,transition:P,dirs:k}=E;if(me=E.el=o(E.type,j,T&&T.is,T),v&8?u(me,E.children):v&16&&U(E.children,me,null,R,oe,Ka(E,j),de,ae),k&&Xi(E,null,R,"created"),A(me,E,E.scopeId,de,R),T){for(const re in T)re!=="value"&&!Ds(re)&&s(me,re,null,T[re],j,R);"value"in T&&s(me,"value",null,T.value,j),(J=T.onVnodeBeforeMount)&&zn(J,R,E)}k&&Xi(E,null,R,"beforeMount");const ee=tg(oe,P);ee?P.beforeEnter(me):P&&!P.persisted&&(me[ig]=!0),i(me,D,z),((J=T&&T.onVnodeMounted)||ee||k)&&Kt(()=>{try{J&&zn(J,R,E),ee&&P.enter(me),k&&Xi(E,null,R,"mounted")}finally{}},oe)},A=(E,D,z,R,oe)=>{if(z&&p(E,z),R)for(let j=0;j<R.length;j++)p(E,R[j]);if(oe){let j=oe.subTree;if(D===j||wh(j.type)&&(j.ssContent===D||j.ssFallback===D)){const de=oe.vnode;A(E,de,de.scopeId,de.slotScopeIds,oe.parent)}}},U=(E,D,z,R,oe,j,de,ae,me=0)=>{for(let J=me;J<E.length;J++){const T=E[J]=ae?di(E[J]):Gn(E[J]);_(null,T,D,z,R,oe,j,de,ae)}},S=(E,D,z,R,oe,j,de)=>{const ae=D.el=E.el;let{patchFlag:me,dynamicChildren:J,dirs:T}=D;me|=E.patchFlag&16;const v=E.props||pt,P=D.props||pt;let k;if(z&&qi(z,!1),(k=P.onVnodeBeforeUpdate)&&zn(k,z,D,E),T&&Xi(D,E,z,"beforeUpdate"),z&&qi(z,!0),J&&(!E.dynamicChildren||E.dynamicChildren.length!==J.length)&&(me=0,de=!1,J=null),(v.innerHTML&&P.innerHTML==null||v.textContent&&P.textContent==null)&&u(ae,""),J?x(E.dynamicChildren,J,ae,z,R,Ka(D,oe),j):de||W(E,D,ae,null,z,R,Ka(D,oe),j,!1),me>0){if(me&16)I(ae,v,P,z,oe);else if(me&2&&v.class!==P.class&&s(ae,"class",null,P.class,oe),me&4&&s(ae,"style",v.style,P.style,oe),me&8){const ee=D.dynamicProps;for(let re=0;re<ee.length;re++){const be=ee[re],Me=v[be],Te=P[be];(Te!==Me||be==="value")&&s(ae,be,Me,Te,oe,z)}}me&1&&E.children!==D.children&&u(ae,D.children)}else!de&&J==null&&I(ae,v,P,z,oe);((k=P.onVnodeUpdated)||T)&&Kt(()=>{k&&zn(k,z,D,E),T&&Xi(D,E,z,"updated")},R)},x=(E,D,z,R,oe,j,de)=>{for(let ae=0;ae<D.length;ae++){const me=E[ae],J=D[ae],T=me.el||Bs(me),v=T&&(me.type===Nt||!ar(me,J)||me.shapeFlag&198)?f(T):z;_(me,J,v,null,R,oe,j,de,!0)}},I=(E,D,z,R,oe)=>{if(D!==z){if(D!==pt)for(const j in D)!Ds(j)&&!(j in z)&&s(E,j,D[j],null,oe,R);for(const j in z){if(Ds(j))continue;const de=z[j],ae=D[j];de!==ae&&j!=="value"&&s(E,j,ae,de,oe,R)}"value"in z&&s(E,"value",D.value,z.value,oe)}},N=(E,D,z,R,oe,j,de,ae,me)=>{const J=D.el=E?E.el:a(""),T=D.anchor=E?E.anchor:a("");let{patchFlag:v,dynamicChildren:P,slotScopeIds:k}=D;k&&(ae=ae?ae.concat(k):k),E==null?(i(J,z,R),i(T,z,R),U(D.children||[],z,T,oe,j,de,ae,me)):v>0&&v&64&&P&&E.dynamicChildren&&E.dynamicChildren.length===P.length?(x(E.dynamicChildren,P,z,oe,j,de,ae),(D.key!=null||oe&&D===oe.subTree)&&bh(E,D,!0)):W(E,D,z,T,oe,j,de,ae,me)},B=(E,D,z,R,oe,j,de,ae,me)=>{D.slotScopeIds=ae,E==null?D.shapeFlag&512?oe.ctx.activate(D,z,R,de,me):Z(D,z,R,oe,j,de,me):ne(E,D,me)},Z=(E,D,z,R,oe,j,de)=>{const ae=E.component=ug(E,R,oe);if(Pa(E)&&(ae.ctx.renderer=we),fg(ae,!1,de),ae.asyncDep){if(oe&&oe.registerDep(ae,G,de,j),!E.el){const me=ae.subTree=At(Ht);h(null,me,D,z),E.placeholder=me.el}}else G(ae,E,D,z,oe,j,de)},ne=(E,D,z)=>{const R=D.component=E.component;if(Xm(E,D,z))if(R.asyncDep&&!R.asyncResolved){D.el=E.el,D.placeholder=E.placeholder,te(R,D,z);return}else R.next=D,R.update();else D.el=E.el,D.placeholder=E.placeholder,R.vnode=D},G=(E,D,z,R,oe,j,de)=>{const ae=()=>{if(E.isMounted){let{next:v,bu:P,u:k,parent:ee,vnode:re}=E;{const Ee=Th(E);if(Ee){v&&(v.el=re.el,te(E,v,de)),Ee.asyncDep.then(()=>{const Ae=()=>{E.job.flags&8||(oe&&oe.pendingBranch?Kt(Ae,oe):J())};Ae.flags=48,Kt(Ae,oe)});return}}let be=v,Me;qi(E,!1),v?(v.el=re.el,te(E,v,de)):v=re,P&&Go(P),(Me=v.props&&v.props.onVnodeBeforeUpdate)&&zn(Me,ee,v,re),qi(E,!0);const Te=Uu(E),Ge=E.subTree;E.subTree=Te,_(Ge,Te,f(Ge.el||Bs(Ge)),_e(Ge),E,oe,j),v.el=Te.el,be===null&&qm(E,Te.el),k&&Kt(k,oe),(Me=v.props&&v.props.onVnodeUpdated)&&Kt(()=>zn(Me,ee,v,re),oe)}else{let v;const{el:P,props:k}=D,{bm:ee,m:re,parent:be,root:Me,type:Te}=E,Ge=Yr(D);qi(E,!1),ee&&Go(ee),!Ge&&(v=k&&k.onVnodeBeforeMount)&&zn(v,be,D),qi(E,!0);{Me.ce&&Me.ce._hasShadowRoot()&&Me.ce._injectChildStyle(Te,E.parent?E.parent.type:void 0);const Ee=E.subTree=Uu(E);_(null,Ee,z,R,E,oe,j),D.el=Ee.el}if(re&&Kt(re,oe),!Ge&&(v=k&&k.onVnodeMounted)){const Ee=D;Kt(()=>zn(v,be,Ee),oe)}(D.shapeFlag&256||be&&Yr(be.vnode)&&be.vnode.shapeFlag&256)&&E.a&&Kt(E.a,oe),E.isMounted=!0,D=z=R=null}};E.scope.on();const me=E.effect=new Cd(ae);E.scope.off();const J=E.update=me.run.bind(me),T=E.job=me.runIfDirty.bind(me);T.i=E,T.id=E.uid,me.scheduler=()=>Ra(T),qi(E,!0),J()},te=(E,D,z)=>{D.component=E;const R=E.vnode.props;E.vnode=D,E.next=null,$m(E,D.props,R,z),Jm(E,D.children,z),jn(),Yd(E),Zn()},W=(E,D,z,R,oe,j,de,ae,me=!1)=>{const J=E&&E.children,T=E?E.shapeFlag:0,v=D.children,{patchFlag:P,shapeFlag:k}=D;if(P>0){if(P&128){$(J,v,z,R,oe,j,de,ae,me);return}else if(P&256){ye(J,v,z,R,oe,j,de,ae,me);return}}k&8?(T&16&&xe(J,oe,j),v!==J&&u(z,v)):T&16?k&16?$(J,v,z,R,oe,j,de,ae,me):xe(J,oe,j,!0):(T&8&&u(z,""),k&16&&U(v,z,R,oe,j,de,ae,me))},ye=(E,D,z,R,oe,j,de,ae,me)=>{E=E||ur,D=D||ur;const J=E.length,T=D.length,v=Math.min(J,T);let P;for(P=0;P<v;P++){const k=D[P]=me?di(D[P]):Gn(D[P]);_(E[P],k,z,null,oe,j,de,ae,me)}J>T?xe(E,oe,j,!0,!1,v):U(D,z,R,oe,j,de,ae,me,v)},$=(E,D,z,R,oe,j,de,ae,me)=>{let J=0;const T=D.length;let v=E.length-1,P=T-1;for(;J<=v&&J<=P;){const k=E[J],ee=D[J]=me?di(D[J]):Gn(D[J]);if(ar(k,ee))_(k,ee,z,null,oe,j,de,ae,me);else break;J++}for(;J<=v&&J<=P;){const k=E[v],ee=D[P]=me?di(D[P]):Gn(D[P]);if(ar(k,ee))_(k,ee,z,null,oe,j,de,ae,me);else break;v--,P--}if(J>v){if(J<=P){const k=P+1,ee=k<T?D[k].el:R;for(;J<=P;)_(null,D[J]=me?di(D[J]):Gn(D[J]),z,ee,oe,j,de,ae,me),J++}}else if(J>P)for(;J<=v;)Q(E[J],oe,j,!0),J++;else{const k=J,ee=J,re=new Map;for(J=ee;J<=P;J++){const Oe=D[J]=me?di(D[J]):Gn(D[J]);Oe.key!=null&&re.set(Oe.key,J)}let be,Me=0;const Te=P-ee+1;let Ge=!1,Ee=0;const Ae=new Array(Te);for(J=0;J<Te;J++)Ae[J]=0;for(J=k;J<=v;J++){const Oe=E[J];if(Me>=Te){Q(Oe,oe,j,!0);continue}let Re;if(Oe.key!=null)Re=re.get(Oe.key);else for(be=ee;be<=P;be++)if(Ae[be-ee]===0&&ar(Oe,D[be])){Re=be;break}Re===void 0?Q(Oe,oe,j,!0):(Ae[Re-ee]=J+1,Re>=Ee?Ee=Re:Ge=!0,_(Oe,D[Re],z,null,oe,j,de,ae,me),Me++)}const Be=Ge?ng(Ae):ur;for(be=Be.length-1,J=Te-1;J>=0;J--){const Oe=ee+J,Re=D[Oe],je=D[Oe+1],We=Oe+1<T?je.el||Bs(je):R;Ae[J]===0?_(null,Re,z,We,oe,j,de,ae,me):Ge&&(be<0||J!==Be[be]?ce(Re,z,We,2):be--)}}},ce=(E,D,z,R,oe=null)=>{const{el:j,type:de,transition:ae,children:me,shapeFlag:J}=E;if(J&6){ce(E.component.subTree,D,z,R);return}if(J&128){E.suspense.move(D,z,R);return}if(J&64){de.move(E,D,z,we);return}if(de===Nt){i(j,D,z);for(let v=0;v<me.length;v++)ce(me[v],D,z,R);i(E.anchor,D,z);return}if(de===ja){b(E,D,z);return}if(R!==2&&J&1&&ae)if(R===0)ae.persisted&&!j[un]?i(j,D,z):(ae.beforeEnter(j),i(j,D,z),Kt(()=>ae.enter(j),oe));else{const{leave:v,delayLeave:P,afterLeave:k}=ae,ee=()=>{E.ctx.isUnmounted?r(j):i(j,D,z)},re=()=>{const be=j._isLeaving||!!j[un];j._isLeaving&&j[un](!0),ae.persisted&&!be?ee():v(j,()=>{ee(),k&&k()})};P?P(j,ee,re):re()}else i(j,D,z)},Q=(E,D,z,R=!1,oe=!1)=>{const{type:j,props:de,ref:ae,children:me,dynamicChildren:J,shapeFlag:T,patchFlag:v,dirs:P,cacheIndex:k,memo:ee}=E;if((v===-2||J&&J.hasOnce)&&(oe=!1),ae!=null&&(jn(),Fs(ae,null,z,E,!0),Zn()),k!=null&&(!E.ctx||E.ctx===D)&&(D.renderCache[k]=void 0),T&256&&D.ctx.deactivate(E))return;const re=T&1&&P,be=!Yr(E);let Me;if(be&&(Me=de&&de.onVnodeBeforeUnmount)&&zn(Me,D,E),T&6)ue(E.component,z,R);else{if(T&128){E.suspense.unmount(z,R);return}re&&Xi(E,null,D,"beforeUnmount"),T&64?E.type.remove(E,D,z,we,R):J&&!J.hasOnce&&(j!==Nt||v>0&&v&64)?xe(J,D,z,!1,!0):(j===Nt&&v&384||!oe&&T&16)&&xe(me,D,z),R&&ie(E)}const Te=ee!=null&&k==null;(be&&(Me=de&&de.onVnodeUnmounted)||re||Te)&&Kt(()=>{Me&&zn(Me,D,E),re&&Xi(E,null,D,"unmounted"),Te&&(E.el=null)},z)},ie=E=>{const{type:D,el:z,anchor:R,transition:oe}=E,j=D===Nt;if(j&&!oe){K(z,R);return}if(D===ja){M(E),oe&&!oe.persisted&&oe.afterLeave&&oe.afterLeave();return}const de=j?Vs(E):E,ae=()=>{j?f(z)&&K(z,R):r(z),oe&&!oe.persisted&&oe.afterLeave&&oe.afterLeave()};if(de&&de.shapeFlag&1&&oe&&!oe.persisted){const{leave:me,delayLeave:J}=oe,T=de.el,v=()=>me(T,ae);J?J(T,ae,v):v()}else ae()},K=(E,D)=>{let z;for(;E!==D;)z=d(E),r(E),E=z;r(D)},ue=(E,D,z)=>{const{bum:R,scope:oe,job:j,subTree:de,um:ae,m:me,a:J}=E;Ou(me),Ou(J),R&&Go(R),oe.stop(),j?(j.flags|=8,Q(de,E,D,z)):de&&(de.transition=E.vnode.transition,Q(de,E,D,z)),ae&&Kt(ae,D);const T=()=>{E.isUnmounted=!0};T.flags=16,Kt(T,D)},xe=(E,D,z,R=!1,oe=!1,j=0)=>{for(let de=j;de<E.length;de++)Q(E[de],D,z,R,oe)},_e=E=>{if(E.shapeFlag&6)return _e(E.component.subTree);if(E.shapeFlag&128)return E.suspense.next();const D=d(E.anchor||E.el),z=D&&D[_m];return z?d(z):D},Fe=(E,D,z)=>{const R=E&&D._vnode?void 0:E&&E.component?E.component.uid:cg();pm(()=>{E==null?D._vnode&&Q(D._vnode,null,null,!0):_(D._vnode||null,E,D,null,null,null,z),D._vnode=E},R)},we={p:_,um:Q,m:ce,r:ie,mt:Z,mc:U,pc:W,pbc:x,n:_e,o:n};return{render:Fe,hydrate:void 0,createApp:zm(Fe)}}function Ka({type:n,props:e},t){return t==="svg"&&n==="foreignObject"||t==="mathml"&&n==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:t}function qi({effect:n,job:e},t){t?(n.flags|=32,e.flags|=4):(n.flags&=-33,e.flags&=-5)}function tg(n,e){return(!n||n&&!n.pendingBranch)&&e&&!e.persisted}function bh(n,e,t=!1){const i=n.children,r=e.children;if(Ve(i)&&Ve(r))for(let s=0;s<i.length;s++){const o=i[s];let a=r[s];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=r[s]=di(r[s]),a.el=o.el),!t&&a.patchFlag!==-2&&bh(o,a)),a.type===Da&&(a.patchFlag===-1&&(a=r[s]=di(a)),a.el=o.el),a.type===Ht&&!a.el&&(a.el=o.el)}}function ng(n){const e=n.slice(),t=[0];let i,r,s,o,a;const l=n.length;for(i=0;i<l;i++){const c=n[i];if(c!==0){if(r=t[t.length-1],n[r]<c){e[i]=r,t.push(i);continue}for(s=0,o=t.length-1;s<o;)a=s+o>>1,n[t[a]]<c?s=a+1:o=a;c<n[t[s]]&&(s>0&&(e[i]=t[s-1]),t[s]=i)}}for(s=t.length,o=t[s-1];s-- >0;)t[s]=o,o=e[o];return t}function Th(n){const e=n.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:Th(e)}function Ou(n){if(n)for(let e=0;e<n.length;e++)n[e].flags|=8}function Bs(n){if(n.placeholder)return n.placeholder;const e=n.component;if(e)return Bs(e.subTree);const t=n.suspense;return t&&t.activeBranch?Bs(t.activeBranch):null}const wh=n=>n.__isSuspense,ig=Symbol("_deferredEnter");function rg(n,e){e&&e.pendingBranch?Ve(n)?e.effects.push(...n):e.effects.push(n):hm(n)}const Nt=Symbol.for("v-fgt"),Da=Symbol.for("v-txt"),Ht=Symbol.for("v-cmt"),ja=Symbol.for("v-stc"),vi=[];let fn=null;function vt(n=!1){vi.push(fn=n?null:[])}function tu(){vi.pop(),fn=vi[vi.length-1]||null}let Ws=1;function oa(n,e=!1){Ws+=n,n<0&&fn&&e&&(fn.hasOnce=!0)}function Ah(n){return n.dynamicChildren=Ws>0?fn||ur:null,tu(),Ws>0&&fn&&fn.push(n),n}function Tt(n,e,t,i,r,s){return Ah(Je(n,e,t,i,r,s,!0))}function Xs(n,e,t,i,r){return Ah(At(n,e,t,i,r,!0))}function Qr(n){return n?n.__v_isVNode===!0:!1}function ar(n,e){return n.type===e.type&&n.key===e.key}const Rh=({key:n})=>n??null,Wo=({ref:n,ref_key:e,ref_for:t})=>(typeof n=="number"&&(n=""+n),n!=null?Mt(n)||Vt(n)||Ye(n)?{i:Yt,r:n,k:e,f:!!t}:n:null);function Je(n,e=null,t=null,i=0,r=null,s=n===Nt?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:n,props:e,key:e&&Rh(e),ref:e&&Wo(e),scopeId:jd,slotScopeIds:null,children:t,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:s,patchFlag:i,dynamicProps:r,dynamicChildren:null,appContext:null,ctx:Yt};return a?(aa(l,t),s&128&&n.normalize(l)):t&&(l.shapeFlag|=Mt(t)?8:16),Ws>0&&!o&&fn&&(l.patchFlag>0||s&6)&&l.patchFlag!==32&&fn.push(l),l}const At=sg;function sg(n,e=null,t=null,i=0,r=null,s=!1){if((!n||n===Lm)&&(n=Ht),Qr(n)){const a=Vi(n,e,!0);return t&&aa(a,t),Ws>0&&!s&&fn&&(a.shapeFlag&6?fn[fn.indexOf(n)]=a:fn.push(a)),a.patchFlag=-2,a}if(mg(n)&&(n=n.__vccOpts),e){e=og(e);let{class:a,style:l}=e;a&&!Mt(a)&&(e.class=ba(a)),ct(l)&&(Jc(l)&&!Ve(l)&&(l=Rt({},l)),e.style=Cn(l))}const o=Mt(n)?1:wh(n)?128:Ca(n)?64:ct(n)?4:Ye(n)?2:0;return Je(n,e,t,i,r,o,s,!0)}function og(n){return n?Jc(n)?Rt({},n):_h(n)?Rt({},n[Uh]||n):n:null}function Vi(n,e,t=!1,i=!1){const{props:r,ref:s,patchFlag:o,children:a,transition:l}=n,c=e?ag(r||{},e):r,u={__v_isVNode:!0,__v_skip:!0,type:n.type,props:c,key:c&&Rh(c),ref:e&&e.ref?t&&s?Ve(s)?s.concat(Wo(e)):[s,Wo(e)]:Wo(e):s,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:a,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:e&&n.type!==Nt?o===-1?16:o|16:o,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:l,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&Vi(n.ssContent),ssFallback:n.ssFallback&&Vi(n.ssFallback),placeholder:n.placeholder,el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce,cacheIndex:n.cacheIndex};return l&&i&&hr(u,l.clone(u)),u}function Ch(n=" ",e=0){return At(Da,null,n,e)}function Un(n="",e=!1){return e?(vt(),Xs(Ht,null,n)):At(Ht,null,n)}function Gn(n){return n==null||typeof n=="boolean"?At(Ht):Ve(n)?At(Nt,null,n.slice()):Qr(n)?di(n):At(Da,null,String(n))}function di(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:Vi(n)}function aa(n,e){let t=0;const{shapeFlag:i}=n;if(e==null)e=null;else if(Ve(e))t=16;else if(typeof e=="object")if(i&65){const r=e.default;r&&(r._c&&(r._d=!1),aa(n,r()),r._c&&(r._d=!0));return}else{t=32;const r=e._;!r&&!_h(e)?e._ctx=Yt:r===3&&Yt&&(Yt.slots._===1?e._=1:(e._=2,n.patchFlag|=1024))}else if(Ye(e)){if(i&65){aa(n,{default:e});return}e={default:e,_ctx:Yt},t=32}else e=String(e),i&64?(t=16,e=[Ch(e)]):t=8;n.children=e,n.shapeFlag|=t}function ag(...n){const e={};for(let t=0;t<n.length;t++){const i=n[t];for(const r in i)if(r==="class")e.class!==i.class&&(e.class=ba([e.class,i.class]));else if(r==="style")e.style=Cn([e.style,i.style]);else if(Sa(r)){const s=e[r],o=i[r];o&&s!==o&&!(Ve(s)&&s.includes(o))?e[r]=s?[].concat(s,o):o:o==null&&s==null&&!Ma(r)&&(e[r]=o)}else r!==""&&(e[r]=i[r])}return e}function zn(n,e,t,i=null){Sn(n,e,7,[t,i])}const lg=dh();let Ph=0;function cg(){return Ph}function ug(n,e,t){const i=n.type,r=(e?e.appContext:n.appContext)||lg,s={uid:Ph++,vnode:n,type:i,parent:e,appContext:r,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Xc(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(r.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Sh(i,r),emitsOptions:hh(i,r),emit:null,emitted:null,propsDefaults:pt,inheritAttrs:i.inheritAttrs,ctx:pt,data:pt,props:pt,attrs:pt,slots:pt,refs:pt,setupState:pt,setupContext:null,suspense:t,suspenseId:t?t.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return s.ctx={_:s},s.root=e?e.root:s,s.emit=Hm.bind(null,s),n.ce&&n.ce(s),s}let Qt=null;const Lh=()=>Qt||Yt;let la,qs;{const n=Ea(),e=(t,i)=>{let r;return(r=n[t])||(r=n[t]=[]),r.push(i),s=>{r.length>1?r.forEach(o=>o(s)):r[0](s)}};la=e("__VUE_INSTANCE_SETTERS__",t=>Qt=t),qs=e("__VUE_SSR_SETTERS__",t=>Ys=t)}const Js=n=>{const e=Qt;return la(n),n.scope.on(),()=>{n.scope.off(),la(e)}},Bu=()=>{Qt&&Qt.scope.off(),la(null)};function Dh(n){return n.vnode.shapeFlag&4}let Ys=!1;function fg(n,e=!1,t=!1){e&&qs(e);const{props:i,children:r}=n.vnode,s=Dh(n);Ym(n,i,s,e),Zm(n,r,t||e);const o=s?dg(n,e):void 0;return e&&qs(!1),o}function dg(n,e){const t=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,Dm);const{setup:i}=t;if(i){jn();const r=n.setupContext=i.length>1?pg(n):null,s=Js(n),o=Zs(i,n,0,[n.props,r]),a=xd(o);if(Zn(),s(),(a||n.sp)&&!Yr(n)&&rh(n),a){if(o.then(Bu,Bu),e)return o.then(l=>{qs(!0);try{zu(n,l,e)}finally{qs(!1)}}).catch(l=>{Aa(l,n,0,void 0,!0),n.ssrRender=(c,u)=>u("<!---->")});n.asyncDep=o}else zu(n,o)}else Ih(n)}function zu(n,e,t){Ye(e)?n.type.__ssrInlineRender?n.ssrRender=e:n.render=e:ct(e)&&(n.setupState=Wd(e)),Ih(n)}function Ih(n,e,t){const i=n.type;n.render||(n.render=i.render||$n);{const r=Js(n);jn();try{Im(n)}finally{Zn(),r()}}}const Uh=Symbol(),hg={get(n,e){return kt(n,"get",""),e===Uh?n:n[e]}};function pg(n){const e=t=>{n.exposed=t||{}};return{attrs:new Proxy(n.attrs,hg),slots:n.slots,emit:n.emit,expose:e}}function Ia(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy(Wd(im(n.exposed)),{get(e,t){if(t in e)return e[t];if(t in Os)return Os[t](n)},has(e,t){return t in e||t in Os}})):n.proxy}function mg(n){return Ye(n)&&"__vccOpts"in n}const it=(n,e)=>lm(n,e,Ys);function gg(n,e,t){try{oa(-1);const i=arguments.length;return i===2?ct(e)&&!Ve(e)?Qr(e)?At(n,null,[e]):At(n,e):At(n,null,e):(i>3?t=Array.prototype.slice.call(arguments,2):i===3&&Qr(t)&&(t=[t]),At(n,e,t))}finally{oa(1)}}const vg="3.5.47";/**
* @vue/runtime-dom v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let $l;const ku=typeof window<"u"&&window.trustedTypes;if(ku)try{$l=ku.createPolicy("vue",{createHTML:n=>n})}catch{}const Nh=$l?n=>$l.createHTML(n):n=>n,_g="http://www.w3.org/2000/svg",xg="http://www.w3.org/1998/Math/MathML",ci=typeof document<"u"?document:null,Hu=ci&&ci.createElement("template"),Sg={insert:(n,e,t)=>{e.insertBefore(n,t||null)},remove:n=>{const e=n.parentNode;e&&e.removeChild(n)},createElement:(n,e,t,i)=>{const r=e==="svg"?ci.createElementNS(_g,n):e==="mathml"?ci.createElementNS(xg,n):t?ci.createElement(n,{is:t}):ci.createElement(n);return n==="select"&&i&&i.multiple!=null&&r.setAttribute("multiple",i.multiple),r},createText:n=>ci.createTextNode(n),createComment:n=>ci.createComment(n),setText:(n,e)=>{n.nodeValue=e},setElementText:(n,e)=>{n.textContent=e},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>ci.querySelector(n),setScopeId(n,e){n.setAttribute(e,"")},insertStaticContent(n,e,t,i,r,s){const o=t?t.previousSibling:e.lastChild;if(r&&(r===s||r.nextSibling))for(;e.insertBefore(r.cloneNode(!0),t),!(r===s||!(r=r.nextSibling)););else{Hu.innerHTML=Nh(i==="svg"?`<svg>${n}</svg>`:i==="mathml"?`<math>${n}</math>`:n);const a=Hu.content;if(i==="svg"||i==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}e.insertBefore(a,t)}return[o?o.nextSibling:e.firstChild,t?t.previousSibling:e.lastChild]}},wi="transition",vs="animation",$s=Symbol("_vtc"),Fh={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},Mg=Rt({},eh,Fh),yg=n=>(n.displayName="Transition",n.props=Mg,n),Eg=yg((n,{slots:e})=>gg(Mm,bg(n),e)),Yi=(n,e=[])=>{Ve(n)?n.forEach(t=>t(...e)):n&&n(...e)},Vu=n=>n?Ve(n)?n.some(e=>e.length>1):n.length>1:!1;function bg(n){const e={};for(const N in n)N in Fh||(e[N]=n[N]);if(n.css===!1)return e;const{name:t="v",type:i,duration:r,enterFromClass:s=`${t}-enter-from`,enterActiveClass:o=`${t}-enter-active`,enterToClass:a=`${t}-enter-to`,appearFromClass:l=s,appearActiveClass:c=o,appearToClass:u=a,leaveFromClass:f=`${t}-leave-from`,leaveActiveClass:d=`${t}-leave-active`,leaveToClass:p=`${t}-leave-to`}=n,g=Tg(r),_=g&&g[0],m=g&&g[1],{onBeforeEnter:h,onEnter:C,onEnterCancelled:b,onLeave:M,onLeaveCancelled:O,onBeforeAppear:L=h,onAppear:A=C,onAppearCancelled:U=b}=e,S=(N,B,Z,ne)=>{N._enterResolve=void 0,N._enterCancelled=ne,$i(N,B?u:a),$i(N,B?c:o),Z&&Z()},x=(N,B)=>{N._leaveResolve=void 0,N._isLeaving=!1,$i(N,f),$i(N,p),$i(N,d),B&&B()},I=N=>(B,Z)=>{const ne=N?A:C,G=()=>{B._enterResolve===G&&S(B,N,Z)};B._enterResolve=G,Yi(ne,[B,G]),Gu(()=>{$i(B,N?l:s),B._enterResolve===G&&(ni(B,N?u:a),Vu(ne)||Wu(B,i,_,G))})};return Rt(e,{onBeforeEnter(N){Yi(h,[N]),ni(N,s),ni(N,o)},onBeforeAppear(N){Yi(L,[N]),ni(N,l),ni(N,c)},onEnter:I(!1),onAppear:I(!0),onLeave(N,B){N._isLeaving=!0;const Z=()=>{N._leaveResolve===Z&&x(N,B)};N._leaveResolve=Z,ni(N,f),N._enterCancelled?(ni(N,d),Yu(N)):(Yu(N),ni(N,d)),Gu(()=>{N._leaveResolve===Z&&($i(N,f),ni(N,p),Vu(M)||Wu(N,i,m,Z))}),Yi(M,[N,Z])},onEnterCancelled(N){S(N,!1,void 0,!0),Yi(b,[N])},onAppearCancelled(N){S(N,!0,void 0,!0),Yi(U,[N])},onLeaveCancelled(N){x(N),Yi(O,[N])}})}function Tg(n){if(n==null)return null;if(ct(n))return[Za(n.enter),Za(n.leave)];{const e=Za(n);return[e,e]}}function Za(n){return Cp(n)}function ni(n,e){e.split(/\s+/).forEach(t=>t&&n.classList.add(t)),(n[$s]||(n[$s]=new Set)).add(e)}function $i(n,e){e.split(/\s+/).forEach(i=>i&&n.classList.remove(i));const t=n[$s];t&&(t.delete(e),t.size||(n[$s]=void 0))}function Gu(n){requestAnimationFrame(()=>{requestAnimationFrame(n)})}let wg=0;function Wu(n,e,t,i){const r=n._endId=++wg,s=()=>{r===n._endId&&i()};if(t!=null)return setTimeout(s,t);const{type:o,timeout:a,propCount:l}=Ag(n,e);if(!o)return i();const c=o+"end";let u=0;const f=()=>{n.removeEventListener(c,d),s()},d=p=>{p.target===n&&++u>=l&&f()};setTimeout(()=>{u<l&&f()},a+1),n.addEventListener(c,d)}function Ag(n,e){const t=window.getComputedStyle(n),i=g=>(t[g]||"").split(", "),r=i(`${wi}Delay`),s=i(`${wi}Duration`),o=Xu(r,s),a=i(`${vs}Delay`),l=i(`${vs}Duration`),c=Xu(a,l);let u=null,f=0,d=0;e===wi?o>0&&(u=wi,f=o,d=s.length):e===vs?c>0&&(u=vs,f=c,d=l.length):(f=Math.max(o,c),u=f>0?o>c?wi:vs:null,d=u?u===wi?s.length:l.length:0);const p=u===wi&&/\b(?:transform|all)(?:,|$)/.test(i(`${wi}Property`).toString());return{type:u,timeout:f,propCount:d,hasTransform:p}}function Xu(n,e){for(;n.length<e.length;)n=n.concat(n);return Math.max(...e.map((t,i)=>qu(t)+qu(n[i])))}function qu(n){return n==="auto"?0:Number(n.slice(0,-1).replace(",","."))*1e3}function Yu(n){return(n?n.ownerDocument:document).body.offsetHeight}function Rg(n,e,t){const i=n[$s];i&&(e=(e?[e,...i]:[...i]).join(" ")),e==null?n.removeAttribute("class"):t?n.setAttribute("class",e):n.className=e}const ca=Symbol("_vod"),Oh=Symbol("_vsh"),Cg={name:"show",beforeMount(n,{value:e},{transition:t}){n[ca]=n.style.display==="none"?"":n.style.display,t&&e?t.beforeEnter(n):_s(n,e)},mounted(n,{value:e},{transition:t}){t&&e&&t.enter(n)},updated(n,{value:e,oldValue:t},{transition:i}){!e!=!t&&(i?e?(i.beforeEnter(n),_s(n,!0),i.enter(n)):i.leave(n,()=>{_s(n,!1)}):_s(n,e))},beforeUnmount(n,{value:e}){_s(n,e)}};function _s(n,e){n.style.display=e?n[ca]:"none",n[Oh]=!e}const Pg=Symbol(""),Lg=/(?:^|;)\s*display\s*:/;function Dg(n,e,t){const i=n.style,r=Mt(t);let s=!1;if(t&&!r){if(e)if(Mt(e))for(const o of e.split(";")){const a=o.slice(0,o.indexOf(":")).trim();t[a]==null&&Cs(i,a,"")}else for(const o in e)t[o]==null&&Cs(i,o,"");for(const o in t){o==="display"&&(s=!0);const a=t[o];a!=null?Ug(n,o,!Mt(e)&&e?e[o]:void 0,a)||Cs(i,o,a):Cs(i,o,"")}}else if(r){if(e!==t){const o=i[Pg];o&&(t+=";"+o),i.cssText=t,s=Lg.test(t)}}else e&&n.removeAttribute("style");ca in n&&((!r||e!==t)&&(n[ca]=s?i.display:""),n[Oh]&&(i.display="none"))}const po=/\s*!important$/;function Cs(n,e,t){if(Ve(t))t.forEach(i=>Cs(n,e,i));else if(t==null&&(t=""),e.startsWith("--"))po.test(t)?n.setProperty(e,t.replace(po,""),"important"):n.setProperty(e,t);else{const i=Ig(n,e);po.test(t)?n.setProperty(Gi(i),t.replace(po,""),"important"):n[i]=t}}const $u=["Webkit","Moz","ms"],Ja={};function Ig(n,e){const t=Ja[e];if(t)return t;let i=Dn(e);if(i!=="filter"&&i in n)return Ja[e]=i;i=yd(i);for(let r=0;r<$u.length;r++){const s=$u[r]+i;if(s in n)return Ja[e]=s}return e}function Ug(n,e,t,i){return n.tagName==="TEXTAREA"&&(e==="width"||e==="height")&&Mt(i)&&t===i}const Ku="http://www.w3.org/1999/xlink";function ju(n,e,t,i,r,s=Np(e)){i&&e.startsWith("xlink:")?t==null?n.removeAttributeNS(Ku,e.slice(6,e.length)):n.setAttributeNS(Ku,e,t):t==null||s&&!bd(t)?n.removeAttribute(e):n.setAttribute(e,s?"":Fn(t)?String(t):t)}function Zu(n,e,t,i,r){if(e==="innerHTML"||e==="textContent"){t!=null&&(n[e]=e==="innerHTML"?Nh(t):t);return}const s=n.tagName;if(e==="value"&&s!=="PROGRESS"&&!s.includes("-")){const a=s==="OPTION"?n.getAttribute("value")||"":n.value,l=t==null?n.type==="checkbox"?"on":"":String(t);(a!==l||!("_value"in n))&&(n.value=l),t==null&&n.removeAttribute(e),n._value=t;return}let o=!1;if(t===""||t==null){const a=typeof n[e];a==="boolean"?t=bd(t):t==null&&a==="string"?(t="",o=!0):a==="number"&&(t=0,o=!0)}try{n[e]=t}catch{}o&&n.removeAttribute(r||e)}function Gr(n,e,t,i){n.addEventListener(e,t,i)}function Ng(n,e,t,i){n.removeEventListener(e,t,i)}const Ju=Symbol("_vei");function Fg(n,e,t,i,r=null){const s=n[Ju]||(n[Ju]={}),o=s[e];if(i&&o)o.value=i;else{const[a,l]=zg(e);if(i){const c=s[e]=Vg(i,r);Gr(n,a,c,l)}else o&&(Ng(n,a,o,l),s[e]=void 0)}}const Og=/(Once|Passive|Capture)$/,Bg=/^on:?(?:Once|Passive|Capture)$/;function zg(n){let e,t;for(;(t=n.match(Og))&&!Bg.test(n);)e||(e={}),n=n.slice(0,n.length-t[1].length),e[t[1].toLowerCase()]=!0;return[n[2]===":"?n.slice(3):Gi(n.slice(2)),e]}let Qa=0;const kg=Promise.resolve(),Hg=()=>Qa||(kg.then(()=>Qa=0),Qa=Date.now());function Vg(n,e){const t=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=t.attached)return;const r=t.value;if(Ve(r)){const s=i.stopImmediatePropagation;i.stopImmediatePropagation=()=>{s.call(i),i._stopped=!0};const o=r.slice(),a=[i];for(let l=0;l<o.length&&!i._stopped;l++){const c=o[l];c&&Sn(c,e,5,a)}}else Sn(r,e,5,[i])};return t.value=n,t.attached=Hg(),t}const Qu=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,Gg=(n,e,t,i,r,s)=>{const o=r==="svg";e==="class"?Rg(n,i,o):e==="style"?Dg(n,t,i):Sa(e)?Ma(e)||Fg(n,e,t,i,s):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):Wg(n,e,i,o))?(Zu(n,e,i),!n.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&ju(n,e,i,o,s,e!=="value")):n._isVueCE&&(Xg(n,e)||n._def.__asyncLoader&&(/[A-Z]/.test(e)||!Mt(i)))?Zu(n,Dn(e),i,s,e):(e==="true-value"?n._trueValue=i:e==="false-value"&&(n._falseValue=i),ju(n,e,i,o))};function Wg(n,e,t,i){if(i)return!!(e==="innerHTML"||e==="textContent"||e in n&&Qu(e)&&Ye(t));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&n.tagName==="IFRAME"||e==="form"||e==="list"&&n.tagName==="INPUT"||e==="type"&&n.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const r=n.tagName;if(r==="IMG"||r==="VIDEO"||r==="CANVAS"||r==="SOURCE")return!1}return Qu(e)&&Mt(t)?!1:e in n}function Xg(n,e){const t=n._def.props;if(!t)return!1;const i=Dn(e);return Array.isArray(t)?t.some(r=>Dn(r)===i):Object.keys(t).some(r=>Dn(r)===i)}const ef=n=>{const e=n.props["onUpdate:modelValue"]||!1;return Ve(e)?t=>Go(e,t):e};function qg(n){n.target.composing=!0}function tf(n){const e=n.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}const mo=Symbol("_assign"),go=Symbol("_initialValue");function el(n,e,t){return e&&(n=n.trim()),t&&(n=Wc(n)),n}const Yg={created(n,{modifiers:{lazy:e,trim:t,number:i}},r){n.parentNode&&(n.type==="text"?n[go]=n.defaultValue.replace(/[\r\n]/g,""):n.type==="textarea"&&(n[go]=n.defaultValue.replace(/\r\n?/g,`
`))),n[mo]=ef(r);const s=i||r.props&&r.props.type==="number";Gr(n,e?"change":"input",o=>{o.target.composing||n[mo](el(n.value,t,s))}),(t||s)&&Gr(n,"change",()=>{n.value=el(n.value,t,s)}),e||(Gr(n,"compositionstart",qg),Gr(n,"compositionend",tf),Gr(n,"change",tf))},mounted(n,{value:e,modifiers:{trim:t,number:i}}){const r=e??"",s=n[go];delete n[go],s!==void 0&&(n.type==="text"||n.type==="textarea")&&n.value!==s?n[mo](el(n.value,t,i)):n.value=r},beforeUpdate(n,{value:e,oldValue:t,modifiers:{lazy:i,trim:r,number:s}},o){if(n[mo]=ef(o),n.composing)return;const a=(s||n.type==="number")&&!/^0\d/.test(n.value)?Wc(n.value):n.value,l=e??"";if(a===l)return;const c=n.getRootNode();(c instanceof Document||c instanceof ShadowRoot)&&c.activeElement===n&&n.type!=="range"&&(i&&e===t||r&&n.value.trim()===l)||(n.value=l)}},$g=["ctrl","shift","alt","meta"],Kg={stop:n=>n.stopPropagation(),prevent:n=>n.preventDefault(),self:n=>n.target!==n.currentTarget,ctrl:n=>!n.ctrlKey,shift:n=>!n.shiftKey,alt:n=>!n.altKey,meta:n=>!n.metaKey,left:n=>"button"in n&&n.button!==0,middle:n=>"button"in n&&n.button!==1,right:n=>"button"in n&&n.button!==2,exact:(n,e)=>$g.some(t=>n[`${t}Key`]&&!e.includes(t))},Wr=(n,e)=>{if(!n)return n;const t=n._withMods||(n._withMods={}),i=e.join(".");return t[i]||(t[i]=(r,...s)=>{for(let o=0;o<e.length;o++){const a=Kg[e[o]];if(a&&a(r,e))return}return n(r,...s)})},jg={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},nf=(n,e)=>{const t=n._withKeys||(n._withKeys={}),i=e.join("."),r=t[i];if(r)return r;const s=e.some(o=>o==="left"||o==="right");return t[i]=o=>{if(!("key"in o))return s?n(o):void 0;const a=Gi(o.key);if(e.some(l=>l===a||jg[l]===a))return n(o)}},Zg=Rt({patchProp:Gg},Sg);let rf;function Jg(){return rf||(rf=Qm(Zg))}const Qg=(...n)=>{const e=Jg().createApp(...n),{mount:t}=e;return e.mount=i=>{const r=tv(i);if(!r)return;const s=e._component;!Ye(s)&&!s.render&&!s.template&&(s.template=r.innerHTML),r.nodeType===1&&(r.textContent="");const o=t(r,!1,ev(r));return r instanceof Element&&(r.removeAttribute("v-cloak"),r.setAttribute("data-v-app","")),o},e};function ev(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function tv(n){return Mt(n)?document.querySelector(n):n}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const nu="170",nv=0,sf=1,iv=2,Bh=1,rv=2,li=3,xi=0,sn=1,qn=2,zi=0,Kr=1,of=2,af=3,lf=4,sv=5,lr=100,ov=101,av=102,lv=103,cv=104,uv=200,fv=201,dv=202,hv=203,Kl=204,jl=205,pv=206,mv=207,gv=208,vv=209,_v=210,xv=211,Sv=212,Mv=213,yv=214,Zl=0,Jl=1,Ql=2,es=3,ec=4,tc=5,nc=6,ic=7,zh=0,Ev=1,bv=2,ki=0,Tv=1,wv=2,Av=3,Rv=4,Cv=5,Pv=6,Lv=7,kh=300,ts=301,ns=302,rc=303,sc=304,Ua=306,oc=1e3,fr=1001,ac=1002,Nn=1003,Dv=1004,vo=1005,xn=1006,tl=1007,Ni=1008,Si=1009,Hh=1010,Vh=1011,Ks=1012,iu=1013,gr=1014,pi=1015,Qs=1016,ru=1017,su=1018,is=1020,Gh=35902,Wh=1021,Xh=1022,Pn=1023,qh=1024,Yh=1025,jr=1026,rs=1027,$h=1028,ou=1029,Kh=1030,au=1031,lu=1033,Xo=33776,qo=33777,Yo=33778,$o=33779,lc=35840,cc=35841,uc=35842,fc=35843,dc=36196,hc=37492,pc=37496,mc=37808,gc=37809,vc=37810,_c=37811,xc=37812,Sc=37813,Mc=37814,yc=37815,Ec=37816,bc=37817,Tc=37818,wc=37819,Ac=37820,Rc=37821,Ko=36492,Cc=36494,Pc=36495,jh=36283,Lc=36284,Dc=36285,Ic=36286,Iv=3200,Uv=3201,Nv=0,Fv=1,Ui="",Zt="srgb",ls="srgb-linear",Na="linear",dt="srgb",wr=7680,cf=519,Ov=512,Bv=513,zv=514,Zh=515,kv=516,Hv=517,Vv=518,Gv=519,uf=35044,ff="300 es",mi=2e3,ua=2001;class cs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nl=Math.PI/180,Uc=180/Math.PI;function eo(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]).toLowerCase()}function nn(n,e,t){return Math.max(e,Math.min(t,n))}function Wv(n,e){return(n%e+e)%e}function il(n,e,t){return(1-t)*n+t*e}function xs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function tn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class ht{constructor(e=0,t=0){ht.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(nn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ke{constructor(e,t,i,r,s,o,a,l,c){Ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],d=i[2],p=i[5],g=i[8],_=r[0],m=r[3],h=r[6],C=r[1],b=r[4],M=r[7],O=r[2],L=r[5],A=r[8];return s[0]=o*_+a*C+l*O,s[3]=o*m+a*b+l*L,s[6]=o*h+a*M+l*A,s[1]=c*_+u*C+f*O,s[4]=c*m+u*b+f*L,s[7]=c*h+u*M+f*A,s[2]=d*_+p*C+g*O,s[5]=d*m+p*b+g*L,s[8]=d*h+p*M+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,d=a*l-u*s,p=c*s-o*l,g=t*f+i*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=f*_,e[1]=(r*c-u*i)*_,e[2]=(a*i-r*o)*_,e[3]=d*_,e[4]=(u*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(rl.makeScale(e,t)),this}rotate(e){return this.premultiply(rl.makeRotation(-e)),this}translate(e,t){return this.premultiply(rl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const rl=new Ke;function Jh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function fa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xv(){const n=fa("canvas");return n.style.display="block",n}const df={};function Ps(n){n in df||(df[n]=!0,console.warn(n))}function qv(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Yv(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function $v(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ot={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===dt&&(n.r=_i(n.r),n.g=_i(n.g),n.b=_i(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===dt&&(n.r=Zr(n.r),n.g=Zr(n.g),n.b=Zr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ui?Na:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function _i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const hf=[.64,.33,.3,.6,.15,.06],pf=[.2126,.7152,.0722],mf=[.3127,.329],gf=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vf=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ot.define({[ls]:{primaries:hf,whitePoint:mf,transfer:Na,toXYZ:gf,fromXYZ:vf,luminanceCoefficients:pf,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:hf,whitePoint:mf,transfer:dt,toXYZ:gf,fromXYZ:vf,luminanceCoefficients:pf,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}});let Ar;class Kv{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ar===void 0&&(Ar=fa("canvas")),Ar.width=e.width,Ar.height=e.height;const i=Ar.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ar}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=fa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=_i(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(_i(t[i]/255)*255):t[i]=_i(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let jv=0;class Qh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jv++}),this.uuid=eo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(sl(r[o].image)):s.push(sl(r[o]))}else s=sl(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function sl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Kv.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Zv=0;class en extends cs{constructor(e=en.DEFAULT_IMAGE,t=en.DEFAULT_MAPPING,i=fr,r=fr,s=xn,o=Ni,a=Pn,l=Si,c=en.DEFAULT_ANISOTROPY,u=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zv++}),this.uuid=eo(),this.name="",this.source=new Qh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oc:e.x=e.x-Math.floor(e.x);break;case fr:e.x=e.x<0?0:1;break;case ac:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case oc:e.y=e.y-Math.floor(e.y);break;case fr:e.y=e.y<0?0:1;break;case ac:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=kh;en.DEFAULT_ANISOTROPY=1;class wt{constructor(e=0,t=0,i=0,r=1){wt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],h=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,M=(p+1)/2,O=(h+1)/2,L=(u+d)/4,A=(f+_)/4,U=(g+m)/4;return b>M&&b>O?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=L/i,s=A/i):M>O?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=L/r,s=U/r):O<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(O),i=A/s,r=U/s),this.set(i,r,s,t),this}let C=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(d-u)*(d-u));return Math.abs(C)<.001&&(C=1),this.x=(m-g)/C,this.y=(f-_)/C,this.z=(d-u)/C,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Jv extends cs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new en(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Qh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vr extends Jv{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ep extends en{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=fr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qv extends en{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=fr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class to{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3];const d=s[o+0],p=s[o+1],g=s[o+2],_=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(f!==_||l!==d||c!==p||u!==g){let m=1-a;const h=l*d+c*p+u*g+f*_,C=h>=0?1:-1,b=1-h*h;if(b>Number.EPSILON){const O=Math.sqrt(b),L=Math.atan2(O,h*C);m=Math.sin(m*L)/O,a=Math.sin(a*L)/O}const M=a*C;if(l=l*m+d*M,c=c*m+p*M,u=u*m+g*M,f=f*m+_*M,m===1-a){const O=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=O,c*=O,u*=O,f*=O}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],d=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+u*f+l*p-c*d,e[t+1]=l*g+u*d+c*f-a*p,e[t+2]=c*g+u*p+a*d-l*f,e[t+3]=u*g-a*f-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),d=l(i/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*u*f+c*p*g,this._y=c*p*f-d*u*g,this._z=c*u*g+d*p*f,this._w=c*u*f-d*p*g;break;case"YXZ":this._x=d*u*f+c*p*g,this._y=c*p*f-d*u*g,this._z=c*u*g-d*p*f,this._w=c*u*f+d*p*g;break;case"ZXY":this._x=d*u*f-c*p*g,this._y=c*p*f+d*u*g,this._z=c*u*g+d*p*f,this._w=c*u*f-d*p*g;break;case"ZYX":this._x=d*u*f-c*p*g,this._y=c*p*f+d*u*g,this._z=c*u*g-d*p*f,this._w=c*u*f+d*p*g;break;case"YZX":this._x=d*u*f+c*p*g,this._y=c*p*f+d*u*g,this._z=c*u*g-d*p*f,this._w=c*u*f-d*p*g;break;case"XZY":this._x=d*u*f-c*p*g,this._y=c*p*f-d*u*g,this._z=c*u*g+d*p*f,this._w=c*u*f+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=i+a+f;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>f){const p=2*Math.sqrt(1+i-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>f){const p=2*Math.sqrt(1+a-i-f);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nn(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class fe{constructor(e=0,t=0,i=0){fe.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_f.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_f.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ol.copy(this).projectOnVector(e),this.sub(ol)}reflect(e){return this.sub(ol.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(nn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ol=new fe,_f=new to;class no{constructor(e=new fe(1/0,1/0,1/0),t=new fe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,En):En.fromBufferAttribute(s,o),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_o.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_o.copy(i.boundingBox)),_o.applyMatrix4(e.matrixWorld),this.union(_o)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ss),xo.subVectors(this.max,Ss),Rr.subVectors(e.a,Ss),Cr.subVectors(e.b,Ss),Pr.subVectors(e.c,Ss),Ai.subVectors(Cr,Rr),Ri.subVectors(Pr,Cr),Ki.subVectors(Rr,Pr);let t=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-Ki.z,Ki.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,Ki.z,0,-Ki.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-Ki.y,Ki.x,0];return!al(t,Rr,Cr,Pr,xo)||(t=[1,0,0,0,1,0,0,0,1],!al(t,Rr,Cr,Pr,xo))?!1:(So.crossVectors(Ai,Ri),t=[So.x,So.y,So.z],al(t,Rr,Cr,Pr,xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ii=[new fe,new fe,new fe,new fe,new fe,new fe,new fe,new fe],En=new fe,_o=new no,Rr=new fe,Cr=new fe,Pr=new fe,Ai=new fe,Ri=new fe,Ki=new fe,Ss=new fe,xo=new fe,So=new fe,ji=new fe;function al(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ji.fromArray(n,s);const a=r.x*Math.abs(ji.x)+r.y*Math.abs(ji.y)+r.z*Math.abs(ji.z),l=e.dot(ji),c=t.dot(ji),u=i.dot(ji);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const e_=new no,Ms=new fe,ll=new fe;class cu{constructor(e=new fe,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):e_.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ms.subVectors(e,this.center);const t=Ms.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ms,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ll.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ms.copy(e.center).add(ll)),this.expandByPoint(Ms.copy(e.center).sub(ll))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ri=new fe,cl=new fe,Mo=new fe,Ci=new fe,ul=new fe,yo=new fe,fl=new fe;class t_{constructor(e=new fe,t=new fe(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){cl.copy(e).add(t).multiplyScalar(.5),Mo.copy(t).sub(e).normalize(),Ci.copy(this.origin).sub(cl);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Mo),a=Ci.dot(this.direction),l=-Ci.dot(Mo),c=Ci.lengthSq(),u=Math.abs(1-o*o);let f,d,p,g;if(u>0)if(f=o*l-a,d=o*a-l,g=s*u,f>=0)if(d>=-g)if(d<=g){const _=1/u;f*=_,d*=_,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(cl).addScaledVector(Mo,d),p}intersectSphere(e,t){ri.subVectors(e.center,this.origin);const i=ri.dot(this.direction),r=ri.dot(ri)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,i,r,s){ul.subVectors(t,e),yo.subVectors(i,e),fl.crossVectors(ul,yo);let o=this.direction.dot(fl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ci.subVectors(this.origin,e);const l=a*this.direction.dot(yo.crossVectors(Ci,yo));if(l<0)return null;const c=a*this.direction.dot(ul.cross(Ci));if(c<0||l+c>o)return null;const u=-a*Ci.dot(fl);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Lt{constructor(e,t,i,r,s,o,a,l,c,u,f,d,p,g,_,m){Lt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,f,d,p,g,_,m)}set(e,t,i,r,s,o,a,l,c,u,f,d,p,g,_,m){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=d,h[3]=p,h[7]=g,h[11]=_,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Lt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Lr.setFromMatrixColumn(e,0).length(),s=1/Lr.setFromMatrixColumn(e,1).length(),o=1/Lr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=o*u,p=o*f,g=a*u,_=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+g*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,p=l*f,g=c*u,_=c*f;t[0]=d+_*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,p=l*f,g=c*u,_=c*f;t[0]=d-_*a,t[4]=-o*f,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,p=o*f,g=a*u,_=a*f;t[0]=l*u,t[4]=g*c-p,t[8]=d*c+_,t[1]=l*f,t[5]=_*c+d,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,p=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=_-d*f,t[8]=g*f+p,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*f+g,t[10]=d-_*f}else if(e.order==="XZY"){const d=o*l,p=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+_,t[5]=o*u,t[9]=p*f-g,t[2]=g*f-p,t[6]=a*u,t[10]=_*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(n_,e,i_)}lookAt(e,t,i){const r=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),Pi.crossVectors(i,ln),Pi.lengthSq()===0&&(Math.abs(i.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),Pi.crossVectors(i,ln)),Pi.normalize(),Eo.crossVectors(ln,Pi),r[0]=Pi.x,r[4]=Eo.x,r[8]=ln.x,r[1]=Pi.y,r[5]=Eo.y,r[9]=ln.y,r[2]=Pi.z,r[6]=Eo.z,r[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],d=i[9],p=i[13],g=i[2],_=i[6],m=i[10],h=i[14],C=i[3],b=i[7],M=i[11],O=i[15],L=r[0],A=r[4],U=r[8],S=r[12],x=r[1],I=r[5],N=r[9],B=r[13],Z=r[2],ne=r[6],G=r[10],te=r[14],W=r[3],ye=r[7],$=r[11],ce=r[15];return s[0]=o*L+a*x+l*Z+c*W,s[4]=o*A+a*I+l*ne+c*ye,s[8]=o*U+a*N+l*G+c*$,s[12]=o*S+a*B+l*te+c*ce,s[1]=u*L+f*x+d*Z+p*W,s[5]=u*A+f*I+d*ne+p*ye,s[9]=u*U+f*N+d*G+p*$,s[13]=u*S+f*B+d*te+p*ce,s[2]=g*L+_*x+m*Z+h*W,s[6]=g*A+_*I+m*ne+h*ye,s[10]=g*U+_*N+m*G+h*$,s[14]=g*S+_*B+m*te+h*ce,s[3]=C*L+b*x+M*Z+O*W,s[7]=C*A+b*I+M*ne+O*ye,s[11]=C*U+b*N+M*G+O*$,s[15]=C*S+b*B+M*te+O*ce,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],p=e[14],g=e[3],_=e[7],m=e[11],h=e[15];return g*(+s*l*f-r*c*f-s*a*d+i*c*d+r*a*p-i*l*p)+_*(+t*l*p-t*c*d+s*o*d-r*o*p+r*c*u-s*l*u)+m*(+t*c*f-t*a*p-s*o*f+i*o*p+s*a*u-i*c*u)+h*(-r*a*u-t*l*f+t*a*d+r*o*f-i*o*d+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],p=e[11],g=e[12],_=e[13],m=e[14],h=e[15],C=f*m*c-_*d*c+_*l*p-a*m*p-f*l*h+a*d*h,b=g*d*c-u*m*c-g*l*p+o*m*p+u*l*h-o*d*h,M=u*_*c-g*f*c+g*a*p-o*_*p-u*a*h+o*f*h,O=g*f*l-u*_*l-g*a*d+o*_*d+u*a*m-o*f*m,L=t*C+i*b+r*M+s*O;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/L;return e[0]=C*A,e[1]=(_*d*s-f*m*s-_*r*p+i*m*p+f*r*h-i*d*h)*A,e[2]=(a*m*s-_*l*s+_*r*c-i*m*c-a*r*h+i*l*h)*A,e[3]=(f*l*s-a*d*s-f*r*c+i*d*c+a*r*p-i*l*p)*A,e[4]=b*A,e[5]=(u*m*s-g*d*s+g*r*p-t*m*p-u*r*h+t*d*h)*A,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*h-t*l*h)*A,e[7]=(o*d*s-u*l*s+u*r*c-t*d*c-o*r*p+t*l*p)*A,e[8]=M*A,e[9]=(g*f*s-u*_*s-g*i*p+t*_*p+u*i*h-t*f*h)*A,e[10]=(o*_*s-g*a*s+g*i*c-t*_*c-o*i*h+t*a*h)*A,e[11]=(u*a*s-o*f*s-u*i*c+t*f*c+o*i*p-t*a*p)*A,e[12]=O*A,e[13]=(u*_*r-g*f*r+g*i*d-t*_*d-u*i*m+t*f*m)*A,e[14]=(g*a*r-o*_*r-g*i*l+t*_*l+o*i*m-t*a*m)*A,e[15]=(o*f*r-u*a*r+u*i*l-t*f*l-o*i*d+t*a*d)*A,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,d=s*c,p=s*u,g=s*f,_=o*u,m=o*f,h=a*f,C=l*c,b=l*u,M=l*f,O=i.x,L=i.y,A=i.z;return r[0]=(1-(_+h))*O,r[1]=(p+M)*O,r[2]=(g-b)*O,r[3]=0,r[4]=(p-M)*L,r[5]=(1-(d+h))*L,r[6]=(m+C)*L,r[7]=0,r[8]=(g+b)*A,r[9]=(m-C)*A,r[10]=(1-(d+_))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Lr.set(r[0],r[1],r[2]).length();const o=Lr.set(r[4],r[5],r[6]).length(),a=Lr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],bn.copy(this);const c=1/s,u=1/o,f=1/a;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=u,bn.elements[5]*=u,bn.elements[6]*=u,bn.elements[8]*=f,bn.elements[9]*=f,bn.elements[10]*=f,t.setFromRotationMatrix(bn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=mi){const l=this.elements,c=2*s/(t-e),u=2*s/(i-r),f=(t+e)/(t-e),d=(i+r)/(i-r);let p,g;if(a===mi)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===ua)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=mi){const l=this.elements,c=1/(t-e),u=1/(i-r),f=1/(o-s),d=(t+e)*c,p=(i+r)*u;let g,_;if(a===mi)g=(o+s)*f,_=-2*f;else if(a===ua)g=s*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Lr=new fe,bn=new Lt,n_=new fe(0,0,0),i_=new fe(1,1,1),Pi=new fe,Eo=new fe,ln=new fe,xf=new Lt,Sf=new to;class Mi{constructor(e=0,t=0,i=0,r=Mi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(nn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-nn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return xf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sf.setFromEuler(this),this.setFromQuaternion(Sf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mi.DEFAULT_ORDER="XYZ";class tp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let r_=0;const Mf=new fe,Dr=new to,si=new Lt,bo=new fe,ys=new fe,s_=new fe,o_=new to,yf=new fe(1,0,0),Ef=new fe(0,1,0),bf=new fe(0,0,1),Tf={type:"added"},a_={type:"removed"},Ir={type:"childadded",child:null},dl={type:"childremoved",child:null};class pn extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:r_++}),this.uuid=eo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pn.DEFAULT_UP.clone();const e=new fe,t=new Mi,i=new to,r=new fe(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Lt},normalMatrix:{value:new Ke}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=pn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Dr.setFromAxisAngle(e,t),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(e,t){return Dr.setFromAxisAngle(e,t),this.quaternion.premultiply(Dr),this}rotateX(e){return this.rotateOnAxis(yf,e)}rotateY(e){return this.rotateOnAxis(Ef,e)}rotateZ(e){return this.rotateOnAxis(bf,e)}translateOnAxis(e,t){return Mf.copy(e).applyQuaternion(this.quaternion),this.position.add(Mf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yf,e)}translateY(e){return this.translateOnAxis(Ef,e)}translateZ(e){return this.translateOnAxis(bf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?bo.copy(e):bo.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(ys,bo,this.up):si.lookAt(bo,ys,this.up),this.quaternion.setFromRotationMatrix(si),r&&(si.extractRotation(r.matrixWorld),Dr.setFromRotationMatrix(si),this.quaternion.premultiply(Dr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tf),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(a_),dl.child=e,this.dispatchEvent(dl),dl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),si.multiply(e.parent.matrixWorld)),e.applyMatrix4(si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tf),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,e,s_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,o_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}pn.DEFAULT_UP=new fe(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Tn=new fe,oi=new fe,hl=new fe,ai=new fe,Ur=new fe,Nr=new fe,wf=new fe,pl=new fe,ml=new fe,gl=new fe,vl=new wt,_l=new wt,xl=new wt;class Rn{constructor(e=new fe,t=new fe,i=new fe){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Tn.subVectors(e,t),r.cross(Tn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Tn.subVectors(r,t),oi.subVectors(i,t),hl.subVectors(e,t);const o=Tn.dot(Tn),a=Tn.dot(oi),l=Tn.dot(hl),c=oi.dot(oi),u=oi.dot(hl),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const d=1/f,p=(c*l-a*u)*d,g=(o*u-a*l)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ai.x),l.addScaledVector(o,ai.y),l.addScaledVector(a,ai.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return vl.setScalar(0),_l.setScalar(0),xl.setScalar(0),vl.fromBufferAttribute(e,t),_l.fromBufferAttribute(e,i),xl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(vl,s.x),o.addScaledVector(_l,s.y),o.addScaledVector(xl,s.z),o}static isFrontFacing(e,t,i,r){return Tn.subVectors(i,t),oi.subVectors(e,t),Tn.cross(oi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Tn.cross(oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Rn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Rn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Rn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Rn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Rn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Ur.subVectors(r,i),Nr.subVectors(s,i),pl.subVectors(e,i);const l=Ur.dot(pl),c=Nr.dot(pl);if(l<=0&&c<=0)return t.copy(i);ml.subVectors(e,r);const u=Ur.dot(ml),f=Nr.dot(ml);if(u>=0&&f<=u)return t.copy(r);const d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Ur,o);gl.subVectors(e,s);const p=Ur.dot(gl),g=Nr.dot(gl);if(g>=0&&p<=g)return t.copy(s);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Nr,a);const m=u*g-p*f;if(m<=0&&f-u>=0&&p-g>=0)return wf.subVectors(s,r),a=(f-u)/(f-u+(p-g)),t.copy(r).addScaledVector(wf,a);const h=1/(m+_+d);return o=_*h,a=d*h,t.copy(i).addScaledVector(Ur,o).addScaledVector(Nr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},To={h:0,s:0,l:0};function Sl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ft{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=ot.workingColorSpace){if(e=Wv(e,1),t=nn(t,0,1),i=nn(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Sl(o,s,e+1/3),this.g=Sl(o,s,e),this.b=Sl(o,s,e-1/3)}return ot.toWorkingColorSpace(this,r),this}setStyle(e,t=Zt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){const i=np[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=Zr(e.r),this.g=Zr(e.g),this.b=Zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return ot.fromWorkingColorSpace(Xt.copy(this),e),Math.round(nn(Xt.r*255,0,255))*65536+Math.round(nn(Xt.g*255,0,255))*256+Math.round(nn(Xt.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.fromWorkingColorSpace(Xt.copy(this),t);const i=Xt.r,r=Xt.g,s=Xt.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.fromWorkingColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=Zt){ot.fromWorkingColorSpace(Xt.copy(this),e);const t=Xt.r,i=Xt.g,r=Xt.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(To);const i=il(Li.h,To.h,t),r=il(Li.s,To.s,t),s=il(Li.l,To.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xt=new ft;ft.NAMES=np;let l_=0;class Fa extends cs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:l_++}),this.uuid=eo(),this.name="",this.blending=Kr,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kl,this.blendDst=jl,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wr,this.stencilZFail=wr,this.stencilZPass=wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Kr&&(i.blending=this.blending),this.side!==xi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Kl&&(i.blendSrc=this.blendSrc),this.blendDst!==jl&&(i.blendDst=this.blendDst),this.blendEquation!==lr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==es&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==wr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==wr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class da extends Fa{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ct=new fe,wo=new ht;class Kn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=uf,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wo.fromBufferAttribute(this,t),wo.applyMatrix3(e),this.setXY(t,wo.x,wo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=xs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=tn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xs(t,this.array)),t}setX(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xs(t,this.array)),t}setY(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xs(t,this.array)),t}setW(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array),r=tn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array),r=tn(r,this.array),s=tn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==uf&&(e.usage=this.usage),e}}class ip extends Kn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class rp extends Kn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class pr extends Kn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let c_=0;const _n=new Lt,Ml=new pn,Fr=new fe,cn=new no,Es=new no,Bt=new fe;class xr extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c_++}),this.uuid=eo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jh(e)?rp:ip)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ke().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,i){return _n.makeTranslation(e,t,i),this.applyMatrix4(_n),this}scale(e,t,i){return _n.makeScale(e,t,i),this.applyMatrix4(_n),this}lookAt(e){return Ml.lookAt(e),Ml.updateMatrix(),this.applyMatrix4(Ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pr(i,3))}else{for(let i=0,r=t.count;i<r;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new no);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new fe(-1/0,-1/0,-1/0),new fe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];cn.setFromBufferAttribute(s),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cu);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new fe,1/0);return}if(e){const i=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Es.setFromBufferAttribute(a),this.morphTargetsRelative?(Bt.addVectors(cn.min,Es.min),cn.expandByPoint(Bt),Bt.addVectors(cn.max,Es.max),cn.expandByPoint(Bt)):(cn.expandByPoint(Es.min),cn.expandByPoint(Es.max))}cn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Bt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Bt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Bt.fromBufferAttribute(a,c),l&&(Fr.fromBufferAttribute(e,c),Bt.add(Fr)),r=Math.max(r,i.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let U=0;U<i.count;U++)a[U]=new fe,l[U]=new fe;const c=new fe,u=new fe,f=new fe,d=new ht,p=new ht,g=new ht,_=new fe,m=new fe;function h(U,S,x){c.fromBufferAttribute(i,U),u.fromBufferAttribute(i,S),f.fromBufferAttribute(i,x),d.fromBufferAttribute(s,U),p.fromBufferAttribute(s,S),g.fromBufferAttribute(s,x),u.sub(c),f.sub(c),p.sub(d),g.sub(d);const I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(I),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(I),a[U].add(_),a[S].add(_),a[x].add(_),l[U].add(m),l[S].add(m),l[x].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let U=0,S=C.length;U<S;++U){const x=C[U],I=x.start,N=x.count;for(let B=I,Z=I+N;B<Z;B+=3)h(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const b=new fe,M=new fe,O=new fe,L=new fe;function A(U){O.fromBufferAttribute(r,U),L.copy(O);const S=a[U];b.copy(S),b.sub(O.multiplyScalar(O.dot(S))).normalize(),M.crossVectors(L,S);const I=M.dot(l[U])<0?-1:1;o.setXYZW(U,b.x,b.y,b.z,I)}for(let U=0,S=C.length;U<S;++U){const x=C[U],I=x.start,N=x.count;for(let B=I,Z=I+N;B<Z;B+=3)A(e.getX(B+0)),A(e.getX(B+1)),A(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Kn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new fe,s=new fe,o=new fe,a=new fe,l=new fe,c=new fe,u=new fe,f=new fe;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*u;for(let h=0;h<u;h++)d[g++]=c[p++]}return new Kn(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new xr,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){const d=c[u],p=e(d,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){const p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Af=new Lt,Zi=new t_,Ao=new cu,Rf=new fe,Ro=new fe,Co=new fe,Po=new fe,yl=new fe,Lo=new fe,Cf=new fe,Do=new fe;class rn extends pn{constructor(e=new xr,t=new da){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Lo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],f=s[l];u!==0&&(yl.fromBufferAttribute(f,e),o?Lo.addScaledVector(yl,u):Lo.addScaledVector(yl.sub(t),u))}t.add(Lo)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ao.copy(i.boundingSphere),Ao.applyMatrix4(s),Zi.copy(e.ray).recast(e.near),!(Ao.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(Ao,Rf)===null||Zi.origin.distanceToSquared(Rf)>(e.far-e.near)**2))&&(Af.copy(s).invert(),Zi.copy(e.ray).applyMatrix4(Af),!(i.boundingBox!==null&&Zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Zi)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],h=o[m.materialIndex],C=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=C,O=b;M<O;M+=3){const L=a.getX(M),A=a.getX(M+1),U=a.getX(M+2);r=Io(this,h,e,i,c,u,f,L,A,U),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,h=_;m<h;m+=3){const C=a.getX(m),b=a.getX(m+1),M=a.getX(m+2);r=Io(this,o,e,i,c,u,f,C,b,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],h=o[m.materialIndex],C=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=C,O=b;M<O;M+=3){const L=M,A=M+1,U=M+2;r=Io(this,h,e,i,c,u,f,L,A,U),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,h=_;m<h;m+=3){const C=m,b=m+1,M=m+2;r=Io(this,o,e,i,c,u,f,C,b,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function u_(n,e,t,i,r,s,o,a){let l;if(e.side===sn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===xi,a),l===null)return null;Do.copy(a),Do.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Do);return c<t.near||c>t.far?null:{distance:c,point:Do.clone(),object:n}}function Io(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Ro),n.getVertexPosition(l,Co),n.getVertexPosition(c,Po);const u=u_(n,e,t,i,Ro,Co,Po,Cf);if(u){const f=new fe;Rn.getBarycoord(Cf,Ro,Co,Po,f),r&&(u.uv=Rn.getInterpolatedAttribute(r,a,l,c,f,new ht)),s&&(u.uv1=Rn.getInterpolatedAttribute(s,a,l,c,f,new ht)),o&&(u.normal=Rn.getInterpolatedAttribute(o,a,l,c,f,new fe),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new fe,materialIndex:0};Rn.getNormal(Ro,Co,Po,d.normal),u.face=d,u.barycoord=f}return u}class io extends xr{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],f=[];let d=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new pr(c,3)),this.setAttribute("normal",new pr(u,3)),this.setAttribute("uv",new pr(f,2));function g(_,m,h,C,b,M,O,L,A,U,S){const x=M/A,I=O/U,N=M/2,B=O/2,Z=L/2,ne=A+1,G=U+1;let te=0,W=0;const ye=new fe;for(let $=0;$<G;$++){const ce=$*I-B;for(let Q=0;Q<ne;Q++){const ie=Q*x-N;ye[_]=ie*C,ye[m]=ce*b,ye[h]=Z,c.push(ye.x,ye.y,ye.z),ye[_]=0,ye[m]=0,ye[h]=L>0?1:-1,u.push(ye.x,ye.y,ye.z),f.push(Q/A),f.push(1-$/U),te+=1}}for(let $=0;$<U;$++)for(let ce=0;ce<A;ce++){const Q=d+ce+ne*$,ie=d+ce+ne*($+1),K=d+(ce+1)+ne*($+1),ue=d+(ce+1)+ne*$;l.push(Q,ie,ue),l.push(ie,K,ue),W+=6}a.addGroup(p,W,S),p+=W,d+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new io(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ss(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function jt(n){const e={};for(let t=0;t<n.length;t++){const i=ss(n[t]);for(const r in i)e[r]=i[r]}return e}function f_(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function sp(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}const d_={clone:ss,merge:jt};var h_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,p_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yi extends Fa{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h_,this.fragmentShader=p_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ss(e.uniforms),this.uniformsGroups=f_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class op extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=mi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Di=new fe,Pf=new ht,Lf=new ht;class An extends op{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Uc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(nl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Uc*2*Math.atan(Math.tan(nl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,Pf,Lf),t.subVectors(Lf,Pf)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(nl*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Or=-90,Br=1;class m_ extends pn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new An(Or,Br,e,t);r.layers=this.layers,this.add(r);const s=new An(Or,Br,e,t);s.layers=this.layers,this.add(s);const o=new An(Or,Br,e,t);o.layers=this.layers,this.add(o);const a=new An(Or,Br,e,t);a.layers=this.layers,this.add(a);const l=new An(Or,Br,e,t);l.layers=this.layers,this.add(l);const c=new An(Or,Br,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===mi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ua)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class ap extends en{constructor(e,t,i,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:ts,super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class g_ extends vr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ap(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:xn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new io(5,5,5),s=new yi({name:"CubemapFromEquirect",uniforms:ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:sn,blending:zi});s.uniforms.tEquirect.value=t;const o=new rn(r,s),a=t.minFilter;return t.minFilter===Ni&&(t.minFilter=xn),new m_(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const El=new fe,v_=new fe,__=new Ke;class rr{constructor(e=new fe(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=El.subVectors(i,t).cross(v_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(El),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||__.getNormalMatrix(e),r=this.coplanarPoint(El).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ji=new cu,Uo=new fe;class lp{constructor(e=new rr,t=new rr,i=new rr,r=new rr,s=new rr,o=new rr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=mi){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],f=r[6],d=r[7],p=r[8],g=r[9],_=r[10],m=r[11],h=r[12],C=r[13],b=r[14],M=r[15];if(i[0].setComponents(l-s,d-c,m-p,M-h).normalize(),i[1].setComponents(l+s,d+c,m+p,M+h).normalize(),i[2].setComponents(l+o,d+u,m+g,M+C).normalize(),i[3].setComponents(l-o,d-u,m-g,M-C).normalize(),i[4].setComponents(l-a,d-f,m-_,M-b).normalize(),t===mi)i[5].setComponents(l+a,d+f,m+_,M+b).normalize();else if(t===ua)i[5].setComponents(a,f,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){return Ji.center.set(0,0,0),Ji.radius=.7071067811865476,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Uo.x=r.normal.x>0?e.max.x:e.min.x,Uo.y=r.normal.y>0?e.max.y:e.min.y,Uo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function cp(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function x_(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<f.length;p++){const g=f[d],_=f[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,f[d]=_)}f.length=d+1;for(let p=0,g=f.length;p<g;p++){const _=f[p];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}class Ln extends xr{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=e/a,d=t/l,p=[],g=[],_=[],m=[];for(let h=0;h<u;h++){const C=h*d-o;for(let b=0;b<c;b++){const M=b*f-s;g.push(M,-C,0),_.push(0,0,1),m.push(b/a),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let C=0;C<a;C++){const b=C+c*h,M=C+c*(h+1),O=C+1+c*(h+1),L=C+1+c*h;p.push(b,M,L),p.push(M,O,L)}this.setIndex(p),this.setAttribute("position",new pr(g,3)),this.setAttribute("normal",new pr(_,3)),this.setAttribute("uv",new pr(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ln(e.width,e.height,e.widthSegments,e.heightSegments)}}var S_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M_=`#ifdef USE_ALPHAHASH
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
#endif`,y_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,E_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,T_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,w_=`#ifdef USE_AOMAP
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
#endif`,A_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,R_=`#ifdef USE_BATCHING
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
#endif`,C_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,P_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,L_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,I_=`#ifdef USE_IRIDESCENCE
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
#endif`,U_=`#ifdef USE_BUMPMAP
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
#endif`,N_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,F_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,B_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,k_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,H_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,V_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,G_=`#define PI 3.141592653589793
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
} // validated`,W_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,X_=`vec3 transformedNormal = objectNormal;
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
#endif`,q_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,j_="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J_=`#ifdef USE_ENVMAP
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
#endif`,Q_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,e0=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a0=`#ifdef USE_GRADIENTMAP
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
}`,l0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f0=`uniform bool receiveShadow;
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
#endif`,d0=`#ifdef USE_ENVMAP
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
#endif`,h0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v0=`PhysicalMaterial material;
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
#endif`,_0=`struct PhysicalMaterial {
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
}`,x0=`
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
#endif`,S0=`#if defined( RE_IndirectDiffuse )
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
#endif`,M0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,C0=`#if defined( USE_POINTS_UV )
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
#endif`,P0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,D0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,U0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`#ifdef USE_MORPHTARGETS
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
#endif`,F0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,V0=`#ifdef USE_NORMALMAP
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
#endif`,G0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ex=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ix=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rx=`float getShadowMask() {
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
}`,sx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ox=`#ifdef USE_SKINNING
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
#endif`,ax=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lx=`#ifdef USE_SKINNING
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
#endif`,cx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ux=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hx=`#ifdef USE_TRANSMISSION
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
#endif`,px=`#ifdef USE_TRANSMISSION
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
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_x=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sx=`uniform sampler2D t2D;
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`#include <common>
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
}`,wx=`#if DEPTH_PACKING == 3200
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
}`,Ax=`#define DISTANCE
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
}`,Rx=`#define DISTANCE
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
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Px=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lx=`uniform float scale;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Ix=`#include <common>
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
}`,Ux=`uniform vec3 diffuse;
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
}`,Nx=`#define LAMBERT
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
}`,Fx=`#define LAMBERT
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
}`,Ox=`#define MATCAP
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
}`,Bx=`#define MATCAP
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
}`,zx=`#define NORMAL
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
}`,kx=`#define NORMAL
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
}`,Hx=`#define PHONG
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
}`,Vx=`#define PHONG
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
}`,Gx=`#define STANDARD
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
}`,Wx=`#define STANDARD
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
}`,Xx=`#define TOON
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
}`,qx=`#define TOON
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
}`,Yx=`uniform float size;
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
}`,$x=`uniform vec3 diffuse;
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
}`,Kx=`#include <common>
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
}`,jx=`uniform vec3 color;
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
}`,Zx=`uniform float rotation;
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
}`,Jx=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:S_,alphahash_pars_fragment:M_,alphamap_fragment:y_,alphamap_pars_fragment:E_,alphatest_fragment:b_,alphatest_pars_fragment:T_,aomap_fragment:w_,aomap_pars_fragment:A_,batching_pars_vertex:R_,batching_vertex:C_,begin_vertex:P_,beginnormal_vertex:L_,bsdfs:D_,iridescence_fragment:I_,bumpmap_pars_fragment:U_,clipping_planes_fragment:N_,clipping_planes_pars_fragment:F_,clipping_planes_pars_vertex:O_,clipping_planes_vertex:B_,color_fragment:z_,color_pars_fragment:k_,color_pars_vertex:H_,color_vertex:V_,common:G_,cube_uv_reflection_fragment:W_,defaultnormal_vertex:X_,displacementmap_pars_vertex:q_,displacementmap_vertex:Y_,emissivemap_fragment:$_,emissivemap_pars_fragment:K_,colorspace_fragment:j_,colorspace_pars_fragment:Z_,envmap_fragment:J_,envmap_common_pars_fragment:Q_,envmap_pars_fragment:e0,envmap_pars_vertex:t0,envmap_physical_pars_fragment:d0,envmap_vertex:n0,fog_vertex:i0,fog_pars_vertex:r0,fog_fragment:s0,fog_pars_fragment:o0,gradientmap_pars_fragment:a0,lightmap_pars_fragment:l0,lights_lambert_fragment:c0,lights_lambert_pars_fragment:u0,lights_pars_begin:f0,lights_toon_fragment:h0,lights_toon_pars_fragment:p0,lights_phong_fragment:m0,lights_phong_pars_fragment:g0,lights_physical_fragment:v0,lights_physical_pars_fragment:_0,lights_fragment_begin:x0,lights_fragment_maps:S0,lights_fragment_end:M0,logdepthbuf_fragment:y0,logdepthbuf_pars_fragment:E0,logdepthbuf_pars_vertex:b0,logdepthbuf_vertex:T0,map_fragment:w0,map_pars_fragment:A0,map_particle_fragment:R0,map_particle_pars_fragment:C0,metalnessmap_fragment:P0,metalnessmap_pars_fragment:L0,morphinstance_vertex:D0,morphcolor_vertex:I0,morphnormal_vertex:U0,morphtarget_pars_vertex:N0,morphtarget_vertex:F0,normal_fragment_begin:O0,normal_fragment_maps:B0,normal_pars_fragment:z0,normal_pars_vertex:k0,normal_vertex:H0,normalmap_pars_fragment:V0,clearcoat_normal_fragment_begin:G0,clearcoat_normal_fragment_maps:W0,clearcoat_pars_fragment:X0,iridescence_pars_fragment:q0,opaque_fragment:Y0,packing:$0,premultiplied_alpha_fragment:K0,project_vertex:j0,dithering_fragment:Z0,dithering_pars_fragment:J0,roughnessmap_fragment:Q0,roughnessmap_pars_fragment:ex,shadowmap_pars_fragment:tx,shadowmap_pars_vertex:nx,shadowmap_vertex:ix,shadowmask_pars_fragment:rx,skinbase_vertex:sx,skinning_pars_vertex:ox,skinning_vertex:ax,skinnormal_vertex:lx,specularmap_fragment:cx,specularmap_pars_fragment:ux,tonemapping_fragment:fx,tonemapping_pars_fragment:dx,transmission_fragment:hx,transmission_pars_fragment:px,uv_pars_fragment:mx,uv_pars_vertex:gx,uv_vertex:vx,worldpos_vertex:_x,background_vert:xx,background_frag:Sx,backgroundCube_vert:Mx,backgroundCube_frag:yx,cube_vert:Ex,cube_frag:bx,depth_vert:Tx,depth_frag:wx,distanceRGBA_vert:Ax,distanceRGBA_frag:Rx,equirect_vert:Cx,equirect_frag:Px,linedashed_vert:Lx,linedashed_frag:Dx,meshbasic_vert:Ix,meshbasic_frag:Ux,meshlambert_vert:Nx,meshlambert_frag:Fx,meshmatcap_vert:Ox,meshmatcap_frag:Bx,meshnormal_vert:zx,meshnormal_frag:kx,meshphong_vert:Hx,meshphong_frag:Vx,meshphysical_vert:Gx,meshphysical_frag:Wx,meshtoon_vert:Xx,meshtoon_frag:qx,points_vert:Yx,points_frag:$x,shadow_vert:Kx,shadow_frag:jx,sprite_vert:Zx,sprite_frag:Jx},Le={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Wn={basic:{uniforms:jt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:jt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new ft(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:jt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:jt([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:jt([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new ft(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:jt([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:jt([Le.points,Le.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:jt([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:jt([Le.common,Le.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:jt([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:jt([Le.sprite,Le.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:jt([Le.common,Le.displacementmap,{referencePosition:{value:new fe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:jt([Le.lights,Le.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Wn.physical={uniforms:jt([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const No={r:0,b:0,g:0},Qi=new Mi,Qx=new Lt;function eS(n,e,t,i,r,s,o){const a=new ft(0);let l=s===!0?0:1,c,u,f=null,d=0,p=null;function g(C){let b=C.isScene===!0?C.background:null;return b&&b.isTexture&&(b=(C.backgroundBlurriness>0?t:e).get(b)),b}function _(C){let b=!1;const M=g(C);M===null?h(a,l):M&&M.isColor&&(h(M,1),b=!0);const O=n.xr.getEnvironmentBlendMode();O==="additive"?i.buffers.color.setClear(0,0,0,1,o):O==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(C,b){const M=g(b);M&&(M.isCubeTexture||M.mapping===Ua)?(u===void 0&&(u=new rn(new io(1,1,1),new yi({name:"BackgroundCubeMaterial",uniforms:ss(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(O,L,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Qi.copy(b.backgroundRotation),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Qx.makeRotationFromEuler(Qi)),u.material.toneMapped=ot.getTransfer(M.colorSpace)!==dt,(f!==M||d!==M.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,f=M,d=M.version,p=n.toneMapping),u.layers.enableAll(),C.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new rn(new Ln(2,2),new yi({name:"BackgroundMaterial",uniforms:ss(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ot.getTransfer(M.colorSpace)!==dt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||d!==M.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=M,d=M.version,p=n.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null))}function h(C,b){C.getRGB(No,sp(n)),i.buffers.color.setClear(No.r,No.g,No.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(C,b=1){a.set(C),l=b,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(C){l=C,h(a,l)},render:_,addToRenderList:m}}function tS(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(x,I,N,B,Z){let ne=!1;const G=f(B,N,I);s!==G&&(s=G,c(s.object)),ne=p(x,B,N,Z),ne&&g(x,B,N,Z),Z!==null&&e.update(Z,n.ELEMENT_ARRAY_BUFFER),(ne||o)&&(o=!1,M(x,I,N,B),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function u(x){return n.deleteVertexArray(x)}function f(x,I,N){const B=N.wireframe===!0;let Z=i[x.id];Z===void 0&&(Z={},i[x.id]=Z);let ne=Z[I.id];ne===void 0&&(ne={},Z[I.id]=ne);let G=ne[B];return G===void 0&&(G=d(l()),ne[B]=G),G}function d(x){const I=[],N=[],B=[];for(let Z=0;Z<t;Z++)I[Z]=0,N[Z]=0,B[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:B,object:x,attributes:{},index:null}}function p(x,I,N,B){const Z=s.attributes,ne=I.attributes;let G=0;const te=N.getAttributes();for(const W in te)if(te[W].location>=0){const $=Z[W];let ce=ne[W];if(ce===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(ce=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(ce=x.instanceColor)),$===void 0||$.attribute!==ce||ce&&$.data!==ce.data)return!0;G++}return s.attributesNum!==G||s.index!==B}function g(x,I,N,B){const Z={},ne=I.attributes;let G=0;const te=N.getAttributes();for(const W in te)if(te[W].location>=0){let $=ne[W];$===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&($=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&($=x.instanceColor));const ce={};ce.attribute=$,$&&$.data&&(ce.data=$.data),Z[W]=ce,G++}s.attributes=Z,s.attributesNum=G,s.index=B}function _(){const x=s.newAttributes;for(let I=0,N=x.length;I<N;I++)x[I]=0}function m(x){h(x,0)}function h(x,I){const N=s.newAttributes,B=s.enabledAttributes,Z=s.attributeDivisors;N[x]=1,B[x]===0&&(n.enableVertexAttribArray(x),B[x]=1),Z[x]!==I&&(n.vertexAttribDivisor(x,I),Z[x]=I)}function C(){const x=s.newAttributes,I=s.enabledAttributes;for(let N=0,B=I.length;N<B;N++)I[N]!==x[N]&&(n.disableVertexAttribArray(N),I[N]=0)}function b(x,I,N,B,Z,ne,G){G===!0?n.vertexAttribIPointer(x,I,N,Z,ne):n.vertexAttribPointer(x,I,N,B,Z,ne)}function M(x,I,N,B){_();const Z=B.attributes,ne=N.getAttributes(),G=I.defaultAttributeValues;for(const te in ne){const W=ne[te];if(W.location>=0){let ye=Z[te];if(ye===void 0&&(te==="instanceMatrix"&&x.instanceMatrix&&(ye=x.instanceMatrix),te==="instanceColor"&&x.instanceColor&&(ye=x.instanceColor)),ye!==void 0){const $=ye.normalized,ce=ye.itemSize,Q=e.get(ye);if(Q===void 0)continue;const ie=Q.buffer,K=Q.type,ue=Q.bytesPerElement,xe=K===n.INT||K===n.UNSIGNED_INT||ye.gpuType===iu;if(ye.isInterleavedBufferAttribute){const _e=ye.data,Fe=_e.stride,we=ye.offset;if(_e.isInstancedInterleavedBuffer){for(let ke=0;ke<W.locationSize;ke++)h(W.location+ke,_e.meshPerAttribute);x.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let ke=0;ke<W.locationSize;ke++)m(W.location+ke);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let ke=0;ke<W.locationSize;ke++)b(W.location+ke,ce/W.locationSize,K,$,Fe*ue,(we+ce/W.locationSize*ke)*ue,xe)}else{if(ye.isInstancedBufferAttribute){for(let _e=0;_e<W.locationSize;_e++)h(W.location+_e,ye.meshPerAttribute);x.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let _e=0;_e<W.locationSize;_e++)m(W.location+_e);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let _e=0;_e<W.locationSize;_e++)b(W.location+_e,ce/W.locationSize,K,$,ce*ue,ce/W.locationSize*_e*ue,xe)}}else if(G!==void 0){const $=G[te];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(W.location,$);break;case 3:n.vertexAttrib3fv(W.location,$);break;case 4:n.vertexAttrib4fv(W.location,$);break;default:n.vertexAttrib1fv(W.location,$)}}}}C()}function O(){U();for(const x in i){const I=i[x];for(const N in I){const B=I[N];for(const Z in B)u(B[Z].object),delete B[Z];delete I[N]}delete i[x]}}function L(x){if(i[x.id]===void 0)return;const I=i[x.id];for(const N in I){const B=I[N];for(const Z in B)u(B[Z].object),delete B[Z];delete I[N]}delete i[x.id]}function A(x){for(const I in i){const N=i[I];if(N[x.id]===void 0)continue;const B=N[x.id];for(const Z in B)u(B[Z].object),delete B[Z];delete N[x.id]}}function U(){S(),o=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:U,resetDefaultState:S,dispose:O,releaseStatesOfGeometry:L,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:C}}function nS(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let p=0;for(let g=0;g<f;g++)p+=u[g];t.update(p,i,1)}function l(c,u,f,d){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_]*d[_];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function iS(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==Pn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const U=A===Qs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Si&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==pi&&!U)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),C=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),O=g>0,L=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:C,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:O,maxSamples:L}}function rS(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new rr,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const p=f.length!==0||d||i!==0||r;return r=d,i=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,p){const g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,h=n.get(f);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{const C=s?0:i,b=C*4;let M=h.clippingState||null;l.value=M,M=u(g,d,b,p);for(let O=0;O!==b;++O)M[O]=t[O];h.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=C}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,p,g){const _=f!==null?f.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const h=p+_*4,C=d.matrixWorldInverse;a.getNormalMatrix(C),(m===null||m.length<h)&&(m=new Float32Array(h));for(let b=0,M=p;b!==_;++b,M+=4)o.copy(f[b]).applyMatrix4(C,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function sS(n){let e=new WeakMap;function t(o,a){return a===rc?o.mapping=ts:a===sc&&(o.mapping=ns),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===rc||a===sc)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new g_(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class Oa extends op{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Xr=4,Df=[.125,.215,.35,.446,.526,.582],cr=20,bl=new Oa,If=new ft;let Tl=null,wl=0,Al=0,Rl=!1;const sr=(1+Math.sqrt(5))/2,zr=1/sr,Uf=[new fe(-sr,zr,0),new fe(sr,zr,0),new fe(-zr,0,sr),new fe(zr,0,sr),new fe(0,sr,-zr),new fe(0,sr,zr),new fe(-1,1,-1),new fe(1,1,-1),new fe(-1,1,1),new fe(1,1,1)];class Nf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Tl=this._renderer.getRenderTarget(),wl=this._renderer.getActiveCubeFace(),Al=this._renderer.getActiveMipmapLevel(),Rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Of(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Tl,wl,Al),this._renderer.xr.enabled=Rl,e.scissorTest=!1,Fo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ts||e.mapping===ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Tl=this._renderer.getRenderTarget(),wl=this._renderer.getActiveCubeFace(),Al=this._renderer.getActiveMipmapLevel(),Rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:Qs,format:Pn,colorSpace:ls,depthBuffer:!1},r=Ff(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ff(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=oS(s)),this._blurMaterial=aS(s,e,t)}return r}_compileMaterial(e){const t=new rn(this._lodPlanes[0],e);this._renderer.compile(t,bl)}_sceneToCubeUV(e,t,i,r){const a=new An(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(If),u.toneMapping=ki,u.autoClear=!1;const p=new da({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),g=new rn(new io,p);let _=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,_=!0):(p.color.copy(If),_=!0);for(let h=0;h<6;h++){const C=h%3;C===0?(a.up.set(0,l[h],0),a.lookAt(c[h],0,0)):C===1?(a.up.set(0,0,l[h]),a.lookAt(0,c[h],0)):(a.up.set(0,l[h],0),a.lookAt(0,0,c[h]));const b=this._cubeSize;Fo(r,C*b,h>2?b:0,b,b),u.setRenderTarget(r),_&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===ts||e.mapping===ns;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Of());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new rn(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;Fo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,bl)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Uf[(r-s-1)%Uf.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new rn(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*cr-1),_=s/g,m=isFinite(s)?1+Math.floor(u*_):cr;m>cr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${cr}`);const h=[];let C=0;for(let A=0;A<cr;++A){const U=A/_,S=Math.exp(-U*U/2);h.push(S),A===0?C+=S:A<m&&(C+=2*S)}for(let A=0;A<h.length;A++)h[A]=h[A]/C;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=h,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-i;const M=this._sizeLods[r],O=3*M*(r>b-Xr?r-b+Xr:0),L=4*(this._cubeSize-M);Fo(t,O,L,3*M,2*M),l.setRenderTarget(t),l.render(f,bl)}}function oS(n){const e=[],t=[],i=[];let r=n;const s=n-Xr+1+Df.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-Xr?l=Df[o-n+Xr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,g=6,_=3,m=2,h=1,C=new Float32Array(_*g*p),b=new Float32Array(m*g*p),M=new Float32Array(h*g*p);for(let L=0;L<p;L++){const A=L%3*2/3-1,U=L>2?0:-1,S=[A,U,0,A+2/3,U,0,A+2/3,U+1,0,A,U,0,A+2/3,U+1,0,A,U+1,0];C.set(S,_*g*L),b.set(d,m*g*L);const x=[L,L,L,L,L,L];M.set(x,h*g*L)}const O=new xr;O.setAttribute("position",new Kn(C,_)),O.setAttribute("uv",new Kn(b,m)),O.setAttribute("faceIndex",new Kn(M,h)),e.push(O),r>Xr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ff(n,e,t){const i=new vr(n,e,t);return i.texture.mapping=Ua,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Fo(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function aS(n,e,t){const i=new Float32Array(cr),r=new fe(0,1,0);return new yi({name:"SphericalGaussianBlur",defines:{n:cr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:uu(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Of(){return new yi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uu(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Bf(){return new yi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function uu(){return`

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
	`}function lS(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===rc||l===sc,u=l===ts||l===ns;if(c||u){let f=e.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Nf(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new Nf(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function cS(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Ps("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function uS(n,e,t,i){const r={},s=new WeakMap;function o(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let m=0,h=_.length;m<h;m++)e.remove(_[m])}d.removeEventListener("dispose",o),delete r[d.id];const p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(f){const d=f.attributes;for(const g in d)e.update(d[g],n.ARRAY_BUFFER);const p=f.morphAttributes;for(const g in p){const _=p[g];for(let m=0,h=_.length;m<h;m++)e.update(_[m],n.ARRAY_BUFFER)}}function c(f){const d=[],p=f.index,g=f.attributes.position;let _=0;if(p!==null){const C=p.array;_=p.version;for(let b=0,M=C.length;b<M;b+=3){const O=C[b+0],L=C[b+1],A=C[b+2];d.push(O,L,L,A,A,O)}}else if(g!==void 0){const C=g.array;_=g.version;for(let b=0,M=C.length/3-1;b<M;b+=3){const O=b+0,L=b+1,A=b+2;d.push(O,L,L,A,A,O)}}else return;const m=new(Jh(d)?rp:ip)(d,1);m.version=_;const h=s.get(f);h&&e.remove(h),s.set(f,m)}function u(f){const d=s.get(f);if(d){const p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function fS(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,p){n.drawElements(i,p,s,d*o),t.update(p,i,1)}function c(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,d*o,g),t.update(p,i,g))}function u(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];t.update(m,i,1)}function f(d,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<d.length;h++)c(d[h]/o,p[h],_[h]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,_,0,g);let h=0;for(let C=0;C<g;C++)h+=p[C]*_[C];t.update(h,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function dS(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function hS(n,e,t){const i=new WeakMap,r=new wt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let x=function(){U.dispose(),i.delete(a),a.removeEventListener("dispose",x)};var p=x;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],C=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),m===!0&&(M=3);let O=a.attributes.position.count*M,L=1;O>e.maxTextureSize&&(L=Math.ceil(O/e.maxTextureSize),O=e.maxTextureSize);const A=new Float32Array(O*L*4*f),U=new ep(A,O,L,f);U.type=pi,U.needsUpdate=!0;const S=M*4;for(let I=0;I<f;I++){const N=h[I],B=C[I],Z=b[I],ne=O*L*4*I;for(let G=0;G<N.count;G++){const te=G*S;g===!0&&(r.fromBufferAttribute(N,G),A[ne+te+0]=r.x,A[ne+te+1]=r.y,A[ne+te+2]=r.z,A[ne+te+3]=0),_===!0&&(r.fromBufferAttribute(B,G),A[ne+te+4]=r.x,A[ne+te+5]=r.y,A[ne+te+6]=r.z,A[ne+te+7]=0),m===!0&&(r.fromBufferAttribute(Z,G),A[ne+te+8]=r.x,A[ne+te+9]=r.y,A[ne+te+10]=r.z,A[ne+te+11]=Z.itemSize===4?r.w:1)}}d={count:f,texture:U,size:new ht(O,L)},i.set(a,d),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function pS(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}class up extends en{constructor(e,t,i,r,s,o,a,l,c,u=jr){if(u!==jr&&u!==rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===jr&&(i=gr),i===void 0&&u===rs&&(i=is),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Nn,this.minFilter=l!==void 0?l:Nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const fp=new en,zf=new up(1,1),dp=new ep,hp=new Qv,pp=new ap,kf=[],Hf=[],Vf=new Float32Array(16),Gf=new Float32Array(9),Wf=new Float32Array(4);function us(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=kf[r];if(s===void 0&&(s=new Float32Array(r),kf[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Ft(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ot(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ba(n,e){let t=Hf[e];t===void 0&&(t=new Int32Array(e),Hf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function mS(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function gS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2fv(this.addr,e),Ot(t,e)}}function vS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;n.uniform3fv(this.addr,e),Ot(t,e)}}function _S(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4fv(this.addr,e),Ot(t,e)}}function xS(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,i))return;Wf.set(i),n.uniformMatrix2fv(this.addr,!1,Wf),Ot(t,i)}}function SS(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,i))return;Gf.set(i),n.uniformMatrix3fv(this.addr,!1,Gf),Ot(t,i)}}function MS(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,i))return;Vf.set(i),n.uniformMatrix4fv(this.addr,!1,Vf),Ot(t,i)}}function yS(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ES(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2iv(this.addr,e),Ot(t,e)}}function bS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3iv(this.addr,e),Ot(t,e)}}function TS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4iv(this.addr,e),Ot(t,e)}}function wS(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function AS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2uiv(this.addr,e),Ot(t,e)}}function RS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3uiv(this.addr,e),Ot(t,e)}}function CS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4uiv(this.addr,e),Ot(t,e)}}function PS(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(zf.compareFunction=Zh,s=zf):s=fp,t.setTexture2D(e||s,r)}function LS(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||hp,r)}function DS(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||pp,r)}function IS(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||dp,r)}function US(n){switch(n){case 5126:return mS;case 35664:return gS;case 35665:return vS;case 35666:return _S;case 35674:return xS;case 35675:return SS;case 35676:return MS;case 5124:case 35670:return yS;case 35667:case 35671:return ES;case 35668:case 35672:return bS;case 35669:case 35673:return TS;case 5125:return wS;case 36294:return AS;case 36295:return RS;case 36296:return CS;case 35678:case 36198:case 36298:case 36306:case 35682:return PS;case 35679:case 36299:case 36307:return LS;case 35680:case 36300:case 36308:case 36293:return DS;case 36289:case 36303:case 36311:case 36292:return IS}}function NS(n,e){n.uniform1fv(this.addr,e)}function FS(n,e){const t=us(e,this.size,2);n.uniform2fv(this.addr,t)}function OS(n,e){const t=us(e,this.size,3);n.uniform3fv(this.addr,t)}function BS(n,e){const t=us(e,this.size,4);n.uniform4fv(this.addr,t)}function zS(n,e){const t=us(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function kS(n,e){const t=us(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function HS(n,e){const t=us(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function VS(n,e){n.uniform1iv(this.addr,e)}function GS(n,e){n.uniform2iv(this.addr,e)}function WS(n,e){n.uniform3iv(this.addr,e)}function XS(n,e){n.uniform4iv(this.addr,e)}function qS(n,e){n.uniform1uiv(this.addr,e)}function YS(n,e){n.uniform2uiv(this.addr,e)}function $S(n,e){n.uniform3uiv(this.addr,e)}function KS(n,e){n.uniform4uiv(this.addr,e)}function jS(n,e,t){const i=this.cache,r=e.length,s=Ba(t,r);Ft(i,s)||(n.uniform1iv(this.addr,s),Ot(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||fp,s[o])}function ZS(n,e,t){const i=this.cache,r=e.length,s=Ba(t,r);Ft(i,s)||(n.uniform1iv(this.addr,s),Ot(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||hp,s[o])}function JS(n,e,t){const i=this.cache,r=e.length,s=Ba(t,r);Ft(i,s)||(n.uniform1iv(this.addr,s),Ot(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||pp,s[o])}function QS(n,e,t){const i=this.cache,r=e.length,s=Ba(t,r);Ft(i,s)||(n.uniform1iv(this.addr,s),Ot(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||dp,s[o])}function eM(n){switch(n){case 5126:return NS;case 35664:return FS;case 35665:return OS;case 35666:return BS;case 35674:return zS;case 35675:return kS;case 35676:return HS;case 5124:case 35670:return VS;case 35667:case 35671:return GS;case 35668:case 35672:return WS;case 35669:case 35673:return XS;case 5125:return qS;case 36294:return YS;case 36295:return $S;case 36296:return KS;case 35678:case 36198:case 36298:case 36306:case 35682:return jS;case 35679:case 36299:case 36307:return ZS;case 35680:case 36300:case 36308:case 36293:return JS;case 36289:case 36303:case 36311:case 36292:return QS}}class tM{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=US(t.type)}}class nM{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=eM(t.type)}}class iM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Cl=/(\w+)(\])?(\[|\.)?/g;function Xf(n,e){n.seq.push(e),n.map[e.id]=e}function rM(n,e,t){const i=n.name,r=i.length;for(Cl.lastIndex=0;;){const s=Cl.exec(i),o=Cl.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Xf(t,c===void 0?new tM(a,n,e):new nM(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new iM(a),Xf(t,f)),t=f}}}class jo{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);rM(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function qf(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const sM=37297;let oM=0;function aM(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Yf=new Ke;function lM(n){ot._getMatrix(Yf,ot.workingColorSpace,n);const e=`mat3( ${Yf.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case Na:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function $f(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+aM(n.getShaderSource(e),o)}else return r}function cM(n,e){const t=lM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function uM(n,e){let t;switch(e){case Tv:t="Linear";break;case wv:t="Reinhard";break;case Av:t="Cineon";break;case Rv:t="ACESFilmic";break;case Pv:t="AgX";break;case Lv:t="Neutral";break;case Cv:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Oo=new fe;function fM(){ot.getLuminanceCoefficients(Oo);const n=Oo.x.toFixed(4),e=Oo.y.toFixed(4),t=Oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ls).join(`
`)}function hM(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function pM(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ls(n){return n!==""}function Kf(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const mM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nc(n){return n.replace(mM,vM)}const gM=new Map;function vM(n,e){let t=Ze[e];if(t===void 0){const i=gM.get(e);if(i!==void 0)t=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Nc(t)}const _M=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zf(n){return n.replace(_M,xM)}function xM(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Jf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function SM(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Bh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===rv?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===li&&(e="SHADOWMAP_TYPE_VSM"),e}function MM(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ts:case ns:e="ENVMAP_TYPE_CUBE";break;case Ua:e="ENVMAP_TYPE_CUBE_UV";break}return e}function yM(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ns:e="ENVMAP_MODE_REFRACTION";break}return e}function EM(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case zh:e="ENVMAP_BLENDING_MULTIPLY";break;case Ev:e="ENVMAP_BLENDING_MIX";break;case bv:e="ENVMAP_BLENDING_ADD";break}return e}function bM(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function TM(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=SM(t),c=MM(t),u=yM(t),f=EM(t),d=bM(t),p=dM(t),g=hM(s),_=r.createProgram();let m,h,C=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ls).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ls).join(`
`),h.length>0&&(h+=`
`)):(m=[Jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),h=[Jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?Ze.tonemapping_pars_fragment:"",t.toneMapping!==ki?uM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,cM("linearToOutputTexel",t.outputColorSpace),fM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ls).join(`
`)),o=Nc(o),o=Kf(o,t),o=jf(o,t),a=Nc(a),a=Kf(a,t),a=jf(a,t),o=Zf(o),a=Zf(a),t.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===ff?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ff?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const b=C+m+o,M=C+h+a,O=qf(r,r.VERTEX_SHADER,b),L=qf(r,r.FRAGMENT_SHADER,M);r.attachShader(_,O),r.attachShader(_,L),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function A(I){if(n.debug.checkShaderErrors){const N=r.getProgramInfoLog(_).trim(),B=r.getShaderInfoLog(O).trim(),Z=r.getShaderInfoLog(L).trim();let ne=!0,G=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(ne=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,O,L);else{const te=$f(r,O,"vertex"),W=$f(r,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+N+`
`+te+`
`+W)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(B===""||Z==="")&&(G=!1);G&&(I.diagnostics={runnable:ne,programLog:N,vertexShader:{log:B,prefix:m},fragmentShader:{log:Z,prefix:h}})}r.deleteShader(O),r.deleteShader(L),U=new jo(r,_),S=pM(r,_)}let U;this.getUniforms=function(){return U===void 0&&A(this),U};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(_,sM)),x},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=oM++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=O,this.fragmentShader=L,this}let wM=0;class AM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new RM(e),t.set(e,i)),i}}class RM{constructor(e){this.id=wM++,this.code=e,this.usedTimes=0}}function CM(n,e,t,i,r,s,o){const a=new tp,l=new AM,c=new Set,u=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,x,I,N,B){const Z=N.fog,ne=B.geometry,G=S.isMeshStandardMaterial?N.environment:null,te=(S.isMeshStandardMaterial?t:e).get(S.envMap||G),W=te&&te.mapping===Ua?te.image.height:null,ye=g[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const $=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,ce=$!==void 0?$.length:0;let Q=0;ne.morphAttributes.position!==void 0&&(Q=1),ne.morphAttributes.normal!==void 0&&(Q=2),ne.morphAttributes.color!==void 0&&(Q=3);let ie,K,ue,xe;if(ye){const at=Wn[ye];ie=at.vertexShader,K=at.fragmentShader}else ie=S.vertexShader,K=S.fragmentShader,l.update(S),ue=l.getVertexShaderID(S),xe=l.getFragmentShaderID(S);const _e=n.getRenderTarget(),Fe=n.state.buffers.depth.getReversed(),we=B.isInstancedMesh===!0,ke=B.isBatchedMesh===!0,E=!!S.map,D=!!S.matcap,z=!!te,R=!!S.aoMap,oe=!!S.lightMap,j=!!S.bumpMap,de=!!S.normalMap,ae=!!S.displacementMap,me=!!S.emissiveMap,J=!!S.metalnessMap,T=!!S.roughnessMap,v=S.anisotropy>0,P=S.clearcoat>0,k=S.dispersion>0,ee=S.iridescence>0,re=S.sheen>0,be=S.transmission>0,Me=v&&!!S.anisotropyMap,Te=P&&!!S.clearcoatMap,Ge=P&&!!S.clearcoatNormalMap,Ee=P&&!!S.clearcoatRoughnessMap,Ae=ee&&!!S.iridescenceMap,Be=ee&&!!S.iridescenceThicknessMap,Oe=re&&!!S.sheenColorMap,Re=re&&!!S.sheenRoughnessMap,je=!!S.specularMap,We=!!S.specularColorMap,et=!!S.specularIntensityMap,V=be&&!!S.transmissionMap,Pe=be&&!!S.thicknessMap,pe=!!S.gradientMap,Se=!!S.alphaMap,Ue=S.alphaTest>0,De=!!S.alphaHash,qe=!!S.extensions;let _t=ki;S.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(_t=n.toneMapping);const Dt={shaderID:ye,shaderType:S.type,shaderName:S.name,vertexShader:ie,fragmentShader:K,defines:S.defines,customVertexShaderID:ue,customFragmentShaderID:xe,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:ke,batchingColor:ke&&B._colorsTexture!==null,instancing:we,instancingColor:we&&B.instanceColor!==null,instancingMorph:we&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:_e===null?n.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:ls,alphaToCoverage:!!S.alphaToCoverage,map:E,matcap:D,envMap:z,envMapMode:z&&te.mapping,envMapCubeUVHeight:W,aoMap:R,lightMap:oe,bumpMap:j,normalMap:de,displacementMap:d&&ae,emissiveMap:me,normalMapObjectSpace:de&&S.normalMapType===Fv,normalMapTangentSpace:de&&S.normalMapType===Nv,metalnessMap:J,roughnessMap:T,anisotropy:v,anisotropyMap:Me,clearcoat:P,clearcoatMap:Te,clearcoatNormalMap:Ge,clearcoatRoughnessMap:Ee,dispersion:k,iridescence:ee,iridescenceMap:Ae,iridescenceThicknessMap:Be,sheen:re,sheenColorMap:Oe,sheenRoughnessMap:Re,specularMap:je,specularColorMap:We,specularIntensityMap:et,transmission:be,transmissionMap:V,thicknessMap:Pe,gradientMap:pe,opaque:S.transparent===!1&&S.blending===Kr&&S.alphaToCoverage===!1,alphaMap:Se,alphaTest:Ue,alphaHash:De,combine:S.combine,mapUv:E&&_(S.map.channel),aoMapUv:R&&_(S.aoMap.channel),lightMapUv:oe&&_(S.lightMap.channel),bumpMapUv:j&&_(S.bumpMap.channel),normalMapUv:de&&_(S.normalMap.channel),displacementMapUv:ae&&_(S.displacementMap.channel),emissiveMapUv:me&&_(S.emissiveMap.channel),metalnessMapUv:J&&_(S.metalnessMap.channel),roughnessMapUv:T&&_(S.roughnessMap.channel),anisotropyMapUv:Me&&_(S.anisotropyMap.channel),clearcoatMapUv:Te&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Ge&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Re&&_(S.sheenRoughnessMap.channel),specularMapUv:je&&_(S.specularMap.channel),specularColorMapUv:We&&_(S.specularColorMap.channel),specularIntensityMapUv:et&&_(S.specularIntensityMap.channel),transmissionMapUv:V&&_(S.transmissionMap.channel),thicknessMapUv:Pe&&_(S.thicknessMap.channel),alphaMapUv:Se&&_(S.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(de||v),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!ne.attributes.uv&&(E||Se),fog:!!Z,useFog:S.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Fe,skinning:B.isSkinnedMesh===!0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Q,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:_t,decodeVideoTexture:E&&S.map.isVideoTexture===!0&&ot.getTransfer(S.map.colorSpace)===dt,decodeVideoTextureEmissive:me&&S.emissiveMap.isVideoTexture===!0&&ot.getTransfer(S.emissiveMap.colorSpace)===dt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===qn,flipSided:S.side===sn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:qe&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&S.extensions.multiDraw===!0||ke)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Dt.vertexUv1s=c.has(1),Dt.vertexUv2s=c.has(2),Dt.vertexUv3s=c.has(3),c.clear(),Dt}function h(S){const x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(const I in S.defines)x.push(I),x.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(C(x,S),b(x,S),x.push(n.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function C(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function b(S,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),S.push(a.mask)}function M(S){const x=g[S.type];let I;if(x){const N=Wn[x];I=d_.clone(N.uniforms)}else I=S.uniforms;return I}function O(S,x){let I;for(let N=0,B=u.length;N<B;N++){const Z=u[N];if(Z.cacheKey===x){I=Z,++I.usedTimes;break}}return I===void 0&&(I=new TM(n,x,S,s),u.push(I)),I}function L(S){if(--S.usedTimes===0){const x=u.indexOf(S);u[x]=u[u.length-1],u.pop(),S.destroy()}}function A(S){l.remove(S)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:M,acquireProgram:O,releaseProgram:L,releaseShaderCache:A,programs:u,dispose:U}}function PM(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function LM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Qf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ed(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,d,p,g,_,m){let h=n[e];return h===void 0?(h={id:f.id,object:f,geometry:d,material:p,groupOrder:g,renderOrder:f.renderOrder,z:_,group:m},n[e]=h):(h.id=f.id,h.object=f,h.geometry=d,h.material=p,h.groupOrder=g,h.renderOrder=f.renderOrder,h.z=_,h.group=m),e++,h}function a(f,d,p,g,_,m){const h=o(f,d,p,g,_,m);p.transmission>0?i.push(h):p.transparent===!0?r.push(h):t.push(h)}function l(f,d,p,g,_,m){const h=o(f,d,p,g,_,m);p.transmission>0?i.unshift(h):p.transparent===!0?r.unshift(h):t.unshift(h)}function c(f,d){t.length>1&&t.sort(f||LM),i.length>1&&i.sort(d||Qf),r.length>1&&r.sort(d||Qf)}function u(){for(let f=e,d=n.length;f<d;f++){const p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function DM(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new ed,n.set(i,[o])):r>=s.length?(o=new ed,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function IM(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new fe,color:new ft};break;case"SpotLight":t={position:new fe,direction:new fe,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new fe,color:new ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new fe,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":t={color:new ft,position:new fe,halfWidth:new fe,halfHeight:new fe};break}return n[e.id]=t,t}}}function UM(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let NM=0;function FM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function OM(n){const e=new IM,t=UM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new fe);const r=new fe,s=new Lt,o=new Lt;function a(c){let u=0,f=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,g=0,_=0,m=0,h=0,C=0,b=0,M=0,O=0,L=0,A=0;c.sort(FM);for(let S=0,x=c.length;S<x;S++){const I=c[S],N=I.color,B=I.intensity,Z=I.distance,ne=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=N.r*B,f+=N.g*B,d+=N.b*B;else if(I.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(I.sh.coefficients[G],B);A++}else if(I.isDirectionalLight){const G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const te=I.shadow,W=t.get(I);W.shadowIntensity=te.intensity,W.shadowBias=te.bias,W.shadowNormalBias=te.normalBias,W.shadowRadius=te.radius,W.shadowMapSize=te.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=ne,i.directionalShadowMatrix[p]=I.shadow.matrix,C++}i.directional[p]=G,p++}else if(I.isSpotLight){const G=e.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(N).multiplyScalar(B),G.distance=Z,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,i.spot[_]=G;const te=I.shadow;if(I.map&&(i.spotLightMap[O]=I.map,O++,te.updateMatrices(I),I.castShadow&&L++),i.spotLightMatrix[_]=te.matrix,I.castShadow){const W=t.get(I);W.shadowIntensity=te.intensity,W.shadowBias=te.bias,W.shadowNormalBias=te.normalBias,W.shadowRadius=te.radius,W.shadowMapSize=te.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=ne,M++}_++}else if(I.isRectAreaLight){const G=e.get(I);G.color.copy(N).multiplyScalar(B),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=G,m++}else if(I.isPointLight){const G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){const te=I.shadow,W=t.get(I);W.shadowIntensity=te.intensity,W.shadowBias=te.bias,W.shadowNormalBias=te.normalBias,W.shadowRadius=te.radius,W.shadowMapSize=te.mapSize,W.shadowCameraNear=te.camera.near,W.shadowCameraFar=te.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=ne,i.pointShadowMatrix[g]=I.shadow.matrix,b++}i.point[g]=G,g++}else if(I.isHemisphereLight){const G=e.get(I);G.skyColor.copy(I.color).multiplyScalar(B),G.groundColor.copy(I.groundColor).multiplyScalar(B),i.hemi[h]=G,h++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;const U=i.hash;(U.directionalLength!==p||U.pointLength!==g||U.spotLength!==_||U.rectAreaLength!==m||U.hemiLength!==h||U.numDirectionalShadows!==C||U.numPointShadows!==b||U.numSpotShadows!==M||U.numSpotMaps!==O||U.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=C,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=M+O-L,i.spotLightMap.length=O,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=A,U.directionalLength=p,U.pointLength=g,U.spotLength=_,U.rectAreaLength=m,U.hemiLength=h,U.numDirectionalShadows=C,U.numPointShadows=b,U.numSpotShadows=M,U.numSpotMaps=O,U.numLightProbes=A,i.version=NM++)}function l(c,u){let f=0,d=0,p=0,g=0,_=0;const m=u.matrixWorldInverse;for(let h=0,C=c.length;h<C;h++){const b=c[h];if(b.isDirectionalLight){const M=i.directional[f];M.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),f++}else if(b.isSpotLight){const M=i.spot[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const M=i.rectArea[g];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),o.identity(),s.copy(b.matrixWorld),s.premultiply(m),o.extractRotation(s),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){const M=i.point[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){const M=i.hemi[_];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function td(n){const e=new OM(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function BM(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new td(n),e.set(r,[a])):s>=o.length?(a=new td(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}class zM extends Fa{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Iv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class kM extends Fa{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const HM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,VM=`uniform sampler2D shadow_pass;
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
}`;function GM(n,e,t){let i=new lp;const r=new ht,s=new ht,o=new wt,a=new zM({depthPacking:Uv}),l=new kM,c={},u=t.maxTextureSize,f={[xi]:sn,[sn]:xi,[qn]:qn},d=new yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:HM,fragmentShader:VM}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new xr;g.setAttribute("position",new Kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new rn(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bh;let h=this.type;this.render=function(L,A,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||L.length===0)return;const S=n.getRenderTarget(),x=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),N=n.state;N.setBlending(zi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const B=h!==li&&this.type===li,Z=h===li&&this.type!==li;for(let ne=0,G=L.length;ne<G;ne++){const te=L[ne],W=te.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);const ye=W.getFrameExtents();if(r.multiply(ye),s.copy(W.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ye.x),r.x=s.x*ye.x,W.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ye.y),r.y=s.y*ye.y,W.mapSize.y=s.y)),W.map===null||B===!0||Z===!0){const ce=this.type!==li?{minFilter:Nn,magFilter:Nn}:{};W.map!==null&&W.map.dispose(),W.map=new vr(r.x,r.y,ce),W.map.texture.name=te.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const $=W.getViewportCount();for(let ce=0;ce<$;ce++){const Q=W.getViewport(ce);o.set(s.x*Q.x,s.y*Q.y,s.x*Q.z,s.y*Q.w),N.viewport(o),W.updateMatrices(te,ce),i=W.getFrustum(),M(A,U,W.camera,te,this.type)}W.isPointLightShadow!==!0&&this.type===li&&C(W,U),W.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(S,x,I)};function C(L,A){const U=e.update(_);d.defines.VSM_SAMPLES!==L.blurSamples&&(d.defines.VSM_SAMPLES=L.blurSamples,p.defines.VSM_SAMPLES=L.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new vr(r.x,r.y)),d.uniforms.shadow_pass.value=L.map.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,n.setRenderTarget(L.mapPass),n.clear(),n.renderBufferDirect(A,null,U,d,_,null),p.uniforms.shadow_pass.value=L.mapPass.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,n.setRenderTarget(L.map),n.clear(),n.renderBufferDirect(A,null,U,p,_,null)}function b(L,A,U,S){let x=null;const I=U.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(I!==void 0)x=I;else if(x=U.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const N=x.uuid,B=A.uuid;let Z=c[N];Z===void 0&&(Z={},c[N]=Z);let ne=Z[B];ne===void 0&&(ne=x.clone(),Z[B]=ne,A.addEventListener("dispose",O)),x=ne}if(x.visible=A.visible,x.wireframe=A.wireframe,S===li?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:f[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,U.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const N=n.properties.get(x);N.light=U}return x}function M(L,A,U,S,x){if(L.visible===!1)return;if(L.layers.test(A.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&x===li)&&(!L.frustumCulled||i.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,L.matrixWorld);const B=e.update(L),Z=L.material;if(Array.isArray(Z)){const ne=B.groups;for(let G=0,te=ne.length;G<te;G++){const W=ne[G],ye=Z[W.materialIndex];if(ye&&ye.visible){const $=b(L,ye,S,x);L.onBeforeShadow(n,L,A,U,B,$,W),n.renderBufferDirect(U,null,B,$,L,W),L.onAfterShadow(n,L,A,U,B,$,W)}}}else if(Z.visible){const ne=b(L,Z,S,x);L.onBeforeShadow(n,L,A,U,B,ne,null),n.renderBufferDirect(U,null,B,ne,L,null),L.onAfterShadow(n,L,A,U,B,ne,null)}}const N=L.children;for(let B=0,Z=N.length;B<Z;B++)M(N[B],A,U,S,x)}function O(L){L.target.removeEventListener("dispose",O);for(const U in c){const S=c[U],x=L.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}const WM={[Zl]:Jl,[Ql]:nc,[ec]:ic,[es]:tc,[Jl]:Zl,[nc]:Ql,[ic]:ec,[tc]:es};function XM(n,e){function t(){let V=!1;const Pe=new wt;let pe=null;const Se=new wt(0,0,0,0);return{setMask:function(Ue){pe!==Ue&&!V&&(n.colorMask(Ue,Ue,Ue,Ue),pe=Ue)},setLocked:function(Ue){V=Ue},setClear:function(Ue,De,qe,_t,Dt){Dt===!0&&(Ue*=_t,De*=_t,qe*=_t),Pe.set(Ue,De,qe,_t),Se.equals(Pe)===!1&&(n.clearColor(Ue,De,qe,_t),Se.copy(Pe))},reset:function(){V=!1,pe=null,Se.set(-1,0,0,0)}}}function i(){let V=!1,Pe=!1,pe=null,Se=null,Ue=null;return{setReversed:function(De){if(Pe!==De){const qe=e.get("EXT_clip_control");Pe?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT);const _t=Ue;Ue=null,this.setClear(_t)}Pe=De},getReversed:function(){return Pe},setTest:function(De){De?_e(n.DEPTH_TEST):Fe(n.DEPTH_TEST)},setMask:function(De){pe!==De&&!V&&(n.depthMask(De),pe=De)},setFunc:function(De){if(Pe&&(De=WM[De]),Se!==De){switch(De){case Zl:n.depthFunc(n.NEVER);break;case Jl:n.depthFunc(n.ALWAYS);break;case Ql:n.depthFunc(n.LESS);break;case es:n.depthFunc(n.LEQUAL);break;case ec:n.depthFunc(n.EQUAL);break;case tc:n.depthFunc(n.GEQUAL);break;case nc:n.depthFunc(n.GREATER);break;case ic:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Se=De}},setLocked:function(De){V=De},setClear:function(De){Ue!==De&&(Pe&&(De=1-De),n.clearDepth(De),Ue=De)},reset:function(){V=!1,pe=null,Se=null,Ue=null,Pe=!1}}}function r(){let V=!1,Pe=null,pe=null,Se=null,Ue=null,De=null,qe=null,_t=null,Dt=null;return{setTest:function(at){V||(at?_e(n.STENCIL_TEST):Fe(n.STENCIL_TEST))},setMask:function(at){Pe!==at&&!V&&(n.stencilMask(at),Pe=at)},setFunc:function(at,on,Mn){(pe!==at||Se!==on||Ue!==Mn)&&(n.stencilFunc(at,on,Mn),pe=at,Se=on,Ue=Mn)},setOp:function(at,on,Mn){(De!==at||qe!==on||_t!==Mn)&&(n.stencilOp(at,on,Mn),De=at,qe=on,_t=Mn)},setLocked:function(at){V=at},setClear:function(at){Dt!==at&&(n.clearStencil(at),Dt=at)},reset:function(){V=!1,Pe=null,pe=null,Se=null,Ue=null,De=null,qe=null,_t=null,Dt=null}}}const s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let u={},f={},d=new WeakMap,p=[],g=null,_=!1,m=null,h=null,C=null,b=null,M=null,O=null,L=null,A=new ft(0,0,0),U=0,S=!1,x=null,I=null,N=null,B=null,Z=null;const ne=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,te=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=te>=1):W.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=te>=2);let ye=null,$={};const ce=n.getParameter(n.SCISSOR_BOX),Q=n.getParameter(n.VIEWPORT),ie=new wt().fromArray(ce),K=new wt().fromArray(Q);function ue(V,Pe,pe,Se){const Ue=new Uint8Array(4),De=n.createTexture();n.bindTexture(V,De),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qe=0;qe<pe;qe++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(Pe,0,n.RGBA,1,1,Se,0,n.RGBA,n.UNSIGNED_BYTE,Ue):n.texImage2D(Pe+qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ue);return De}const xe={};xe[n.TEXTURE_2D]=ue(n.TEXTURE_2D,n.TEXTURE_2D,1),xe[n.TEXTURE_CUBE_MAP]=ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[n.TEXTURE_2D_ARRAY]=ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),xe[n.TEXTURE_3D]=ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_e(n.DEPTH_TEST),o.setFunc(es),j(!1),de(sf),_e(n.CULL_FACE),R(zi);function _e(V){u[V]!==!0&&(n.enable(V),u[V]=!0)}function Fe(V){u[V]!==!1&&(n.disable(V),u[V]=!1)}function we(V,Pe){return f[V]!==Pe?(n.bindFramebuffer(V,Pe),f[V]=Pe,V===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Pe),V===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Pe),!0):!1}function ke(V,Pe){let pe=p,Se=!1;if(V){pe=d.get(Pe),pe===void 0&&(pe=[],d.set(Pe,pe));const Ue=V.textures;if(pe.length!==Ue.length||pe[0]!==n.COLOR_ATTACHMENT0){for(let De=0,qe=Ue.length;De<qe;De++)pe[De]=n.COLOR_ATTACHMENT0+De;pe.length=Ue.length,Se=!0}}else pe[0]!==n.BACK&&(pe[0]=n.BACK,Se=!0);Se&&n.drawBuffers(pe)}function E(V){return g!==V?(n.useProgram(V),g=V,!0):!1}const D={[lr]:n.FUNC_ADD,[ov]:n.FUNC_SUBTRACT,[av]:n.FUNC_REVERSE_SUBTRACT};D[lv]=n.MIN,D[cv]=n.MAX;const z={[uv]:n.ZERO,[fv]:n.ONE,[dv]:n.SRC_COLOR,[Kl]:n.SRC_ALPHA,[_v]:n.SRC_ALPHA_SATURATE,[gv]:n.DST_COLOR,[pv]:n.DST_ALPHA,[hv]:n.ONE_MINUS_SRC_COLOR,[jl]:n.ONE_MINUS_SRC_ALPHA,[vv]:n.ONE_MINUS_DST_COLOR,[mv]:n.ONE_MINUS_DST_ALPHA,[xv]:n.CONSTANT_COLOR,[Sv]:n.ONE_MINUS_CONSTANT_COLOR,[Mv]:n.CONSTANT_ALPHA,[yv]:n.ONE_MINUS_CONSTANT_ALPHA};function R(V,Pe,pe,Se,Ue,De,qe,_t,Dt,at){if(V===zi){_===!0&&(Fe(n.BLEND),_=!1);return}if(_===!1&&(_e(n.BLEND),_=!0),V!==sv){if(V!==m||at!==S){if((h!==lr||M!==lr)&&(n.blendEquation(n.FUNC_ADD),h=lr,M=lr),at)switch(V){case Kr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case of:n.blendFunc(n.ONE,n.ONE);break;case af:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Kr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case of:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case af:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}C=null,b=null,O=null,L=null,A.set(0,0,0),U=0,m=V,S=at}return}Ue=Ue||Pe,De=De||pe,qe=qe||Se,(Pe!==h||Ue!==M)&&(n.blendEquationSeparate(D[Pe],D[Ue]),h=Pe,M=Ue),(pe!==C||Se!==b||De!==O||qe!==L)&&(n.blendFuncSeparate(z[pe],z[Se],z[De],z[qe]),C=pe,b=Se,O=De,L=qe),(_t.equals(A)===!1||Dt!==U)&&(n.blendColor(_t.r,_t.g,_t.b,Dt),A.copy(_t),U=Dt),m=V,S=!1}function oe(V,Pe){V.side===qn?Fe(n.CULL_FACE):_e(n.CULL_FACE);let pe=V.side===sn;Pe&&(pe=!pe),j(pe),V.blending===Kr&&V.transparent===!1?R(zi):R(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),s.setMask(V.colorWrite);const Se=V.stencilWrite;a.setTest(Se),Se&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),me(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?_e(n.SAMPLE_ALPHA_TO_COVERAGE):Fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function j(V){x!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),x=V)}function de(V){V!==nv?(_e(n.CULL_FACE),V!==I&&(V===sf?n.cullFace(n.BACK):V===iv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Fe(n.CULL_FACE),I=V}function ae(V){V!==N&&(G&&n.lineWidth(V),N=V)}function me(V,Pe,pe){V?(_e(n.POLYGON_OFFSET_FILL),(B!==Pe||Z!==pe)&&(n.polygonOffset(Pe,pe),B=Pe,Z=pe)):Fe(n.POLYGON_OFFSET_FILL)}function J(V){V?_e(n.SCISSOR_TEST):Fe(n.SCISSOR_TEST)}function T(V){V===void 0&&(V=n.TEXTURE0+ne-1),ye!==V&&(n.activeTexture(V),ye=V)}function v(V,Pe,pe){pe===void 0&&(ye===null?pe=n.TEXTURE0+ne-1:pe=ye);let Se=$[pe];Se===void 0&&(Se={type:void 0,texture:void 0},$[pe]=Se),(Se.type!==V||Se.texture!==Pe)&&(ye!==pe&&(n.activeTexture(pe),ye=pe),n.bindTexture(V,Pe||xe[V]),Se.type=V,Se.texture=Pe)}function P(){const V=$[ye];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function k(){try{n.compressedTexImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ee(){try{n.compressedTexImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function re(){try{n.texSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function be(){try{n.texSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Me(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Te(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ge(){try{n.texStorage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ee(){try{n.texStorage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ae(){try{n.texImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Be(){try{n.texImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Oe(V){ie.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),ie.copy(V))}function Re(V){K.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),K.copy(V))}function je(V,Pe){let pe=c.get(Pe);pe===void 0&&(pe=new WeakMap,c.set(Pe,pe));let Se=pe.get(V);Se===void 0&&(Se=n.getUniformBlockIndex(Pe,V.name),pe.set(V,Se))}function We(V,Pe){const Se=c.get(Pe).get(V);l.get(Pe)!==Se&&(n.uniformBlockBinding(Pe,Se,V.__bindingPointIndex),l.set(Pe,Se))}function et(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ye=null,$={},f={},d=new WeakMap,p=[],g=null,_=!1,m=null,h=null,C=null,b=null,M=null,O=null,L=null,A=new ft(0,0,0),U=0,S=!1,x=null,I=null,N=null,B=null,Z=null,ie.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:_e,disable:Fe,bindFramebuffer:we,drawBuffers:ke,useProgram:E,setBlending:R,setMaterial:oe,setFlipSided:j,setCullFace:de,setLineWidth:ae,setPolygonOffset:me,setScissorTest:J,activeTexture:T,bindTexture:v,unbindTexture:P,compressedTexImage2D:k,compressedTexImage3D:ee,texImage2D:Ae,texImage3D:Be,updateUBOMapping:je,uniformBlockBinding:We,texStorage2D:Ge,texStorage3D:Ee,texSubImage2D:re,texSubImage3D:be,compressedTexSubImage2D:Me,compressedTexSubImage3D:Te,scissor:Oe,viewport:Re,reset:et}}function nd(n,e,t,i){const r=qM(i);switch(t){case Wh:return n*e;case qh:return n*e;case Yh:return n*e*2;case $h:return n*e/r.components*r.byteLength;case ou:return n*e/r.components*r.byteLength;case Kh:return n*e*2/r.components*r.byteLength;case au:return n*e*2/r.components*r.byteLength;case Xh:return n*e*3/r.components*r.byteLength;case Pn:return n*e*4/r.components*r.byteLength;case lu:return n*e*4/r.components*r.byteLength;case Xo:case qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Yo:case $o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cc:case fc:return Math.max(n,16)*Math.max(e,8)/4;case lc:case uc:return Math.max(n,8)*Math.max(e,8)/2;case dc:case hc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case vc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case _c:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case xc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case yc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case bc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case wc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Rc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ko:case Cc:case Pc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case jh:case Lc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Dc:case Ic:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qM(n){switch(n){case Si:case Hh:return{byteLength:1,components:1};case Ks:case Vh:case Qs:return{byteLength:2,components:1};case ru:case su:return{byteLength:2,components:4};case gr:case iu:case pi:return{byteLength:4,components:1};case Gh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function YM(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,u=new WeakMap;let f;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,v){return p?new OffscreenCanvas(T,v):fa("canvas")}function _(T,v,P){let k=1;const ee=J(T);if((ee.width>P||ee.height>P)&&(k=P/Math.max(ee.width,ee.height)),k<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const re=Math.floor(k*ee.width),be=Math.floor(k*ee.height);f===void 0&&(f=g(re,be));const Me=v?g(re,be):f;return Me.width=re,Me.height=be,Me.getContext("2d").drawImage(T,0,0,re,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+re+"x"+be+")."),Me}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),T;return T}function m(T){return T.generateMipmaps}function h(T){n.generateMipmap(T)}function C(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(T,v,P,k,ee=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let re=v;if(v===n.RED&&(P===n.FLOAT&&(re=n.R32F),P===n.HALF_FLOAT&&(re=n.R16F),P===n.UNSIGNED_BYTE&&(re=n.R8)),v===n.RED_INTEGER&&(P===n.UNSIGNED_BYTE&&(re=n.R8UI),P===n.UNSIGNED_SHORT&&(re=n.R16UI),P===n.UNSIGNED_INT&&(re=n.R32UI),P===n.BYTE&&(re=n.R8I),P===n.SHORT&&(re=n.R16I),P===n.INT&&(re=n.R32I)),v===n.RG&&(P===n.FLOAT&&(re=n.RG32F),P===n.HALF_FLOAT&&(re=n.RG16F),P===n.UNSIGNED_BYTE&&(re=n.RG8)),v===n.RG_INTEGER&&(P===n.UNSIGNED_BYTE&&(re=n.RG8UI),P===n.UNSIGNED_SHORT&&(re=n.RG16UI),P===n.UNSIGNED_INT&&(re=n.RG32UI),P===n.BYTE&&(re=n.RG8I),P===n.SHORT&&(re=n.RG16I),P===n.INT&&(re=n.RG32I)),v===n.RGB_INTEGER&&(P===n.UNSIGNED_BYTE&&(re=n.RGB8UI),P===n.UNSIGNED_SHORT&&(re=n.RGB16UI),P===n.UNSIGNED_INT&&(re=n.RGB32UI),P===n.BYTE&&(re=n.RGB8I),P===n.SHORT&&(re=n.RGB16I),P===n.INT&&(re=n.RGB32I)),v===n.RGBA_INTEGER&&(P===n.UNSIGNED_BYTE&&(re=n.RGBA8UI),P===n.UNSIGNED_SHORT&&(re=n.RGBA16UI),P===n.UNSIGNED_INT&&(re=n.RGBA32UI),P===n.BYTE&&(re=n.RGBA8I),P===n.SHORT&&(re=n.RGBA16I),P===n.INT&&(re=n.RGBA32I)),v===n.RGB&&P===n.UNSIGNED_INT_5_9_9_9_REV&&(re=n.RGB9_E5),v===n.RGBA){const be=ee?Na:ot.getTransfer(k);P===n.FLOAT&&(re=n.RGBA32F),P===n.HALF_FLOAT&&(re=n.RGBA16F),P===n.UNSIGNED_BYTE&&(re=be===dt?n.SRGB8_ALPHA8:n.RGBA8),P===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),P===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function M(T,v){let P;return T?v===null||v===gr||v===is?P=n.DEPTH24_STENCIL8:v===pi?P=n.DEPTH32F_STENCIL8:v===Ks&&(P=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===gr||v===is?P=n.DEPTH_COMPONENT24:v===pi?P=n.DEPTH_COMPONENT32F:v===Ks&&(P=n.DEPTH_COMPONENT16),P}function O(T,v){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Nn&&T.minFilter!==xn?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function L(T){const v=T.target;v.removeEventListener("dispose",L),U(v),v.isVideoTexture&&u.delete(v)}function A(T){const v=T.target;v.removeEventListener("dispose",A),x(v)}function U(T){const v=i.get(T);if(v.__webglInit===void 0)return;const P=T.source,k=d.get(P);if(k){const ee=k[v.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&S(T),Object.keys(k).length===0&&d.delete(P)}i.remove(T)}function S(T){const v=i.get(T);n.deleteTexture(v.__webglTexture);const P=T.source,k=d.get(P);delete k[v.__cacheKey],o.memory.textures--}function x(T){const v=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(v.__webglFramebuffer[k]))for(let ee=0;ee<v.__webglFramebuffer[k].length;ee++)n.deleteFramebuffer(v.__webglFramebuffer[k][ee]);else n.deleteFramebuffer(v.__webglFramebuffer[k]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[k])}else{if(Array.isArray(v.__webglFramebuffer))for(let k=0;k<v.__webglFramebuffer.length;k++)n.deleteFramebuffer(v.__webglFramebuffer[k]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let k=0;k<v.__webglColorRenderbuffer.length;k++)v.__webglColorRenderbuffer[k]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[k]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const P=T.textures;for(let k=0,ee=P.length;k<ee;k++){const re=i.get(P[k]);re.__webglTexture&&(n.deleteTexture(re.__webglTexture),o.memory.textures--),i.remove(P[k])}i.remove(T)}let I=0;function N(){I=0}function B(){const T=I;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),I+=1,T}function Z(T){const v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function ne(T,v){const P=i.get(T);if(T.isVideoTexture&&ae(T),T.isRenderTargetTexture===!1&&T.version>0&&P.__version!==T.version){const k=T.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(P,T,v);return}}t.bindTexture(n.TEXTURE_2D,P.__webglTexture,n.TEXTURE0+v)}function G(T,v){const P=i.get(T);if(T.version>0&&P.__version!==T.version){K(P,T,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,P.__webglTexture,n.TEXTURE0+v)}function te(T,v){const P=i.get(T);if(T.version>0&&P.__version!==T.version){K(P,T,v);return}t.bindTexture(n.TEXTURE_3D,P.__webglTexture,n.TEXTURE0+v)}function W(T,v){const P=i.get(T);if(T.version>0&&P.__version!==T.version){ue(P,T,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+v)}const ye={[oc]:n.REPEAT,[fr]:n.CLAMP_TO_EDGE,[ac]:n.MIRRORED_REPEAT},$={[Nn]:n.NEAREST,[Dv]:n.NEAREST_MIPMAP_NEAREST,[vo]:n.NEAREST_MIPMAP_LINEAR,[xn]:n.LINEAR,[tl]:n.LINEAR_MIPMAP_NEAREST,[Ni]:n.LINEAR_MIPMAP_LINEAR},ce={[Ov]:n.NEVER,[Gv]:n.ALWAYS,[Bv]:n.LESS,[Zh]:n.LEQUAL,[zv]:n.EQUAL,[Vv]:n.GEQUAL,[kv]:n.GREATER,[Hv]:n.NOTEQUAL};function Q(T,v){if(v.type===pi&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===xn||v.magFilter===tl||v.magFilter===vo||v.magFilter===Ni||v.minFilter===xn||v.minFilter===tl||v.minFilter===vo||v.minFilter===Ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,ye[v.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,ye[v.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,ye[v.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,$[v.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,$[v.minFilter]),v.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,ce[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Nn||v.minFilter!==vo&&v.minFilter!==Ni||v.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const P=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function ie(T,v){let P=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",L));const k=v.source;let ee=d.get(k);ee===void 0&&(ee={},d.set(k,ee));const re=Z(v);if(re!==T.__cacheKey){ee[re]===void 0&&(ee[re]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,P=!0),ee[re].usedTimes++;const be=ee[T.__cacheKey];be!==void 0&&(ee[T.__cacheKey].usedTimes--,be.usedTimes===0&&S(v)),T.__cacheKey=re,T.__webglTexture=ee[re].texture}return P}function K(T,v,P){let k=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(k=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(k=n.TEXTURE_3D);const ee=ie(T,v),re=v.source;t.bindTexture(k,T.__webglTexture,n.TEXTURE0+P);const be=i.get(re);if(re.version!==be.__version||ee===!0){t.activeTexture(n.TEXTURE0+P);const Me=ot.getPrimaries(ot.workingColorSpace),Te=v.colorSpace===Ui?null:ot.getPrimaries(v.colorSpace),Ge=v.colorSpace===Ui||Me===Te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let Ee=_(v.image,!1,r.maxTextureSize);Ee=me(v,Ee);const Ae=s.convert(v.format,v.colorSpace),Be=s.convert(v.type);let Oe=b(v.internalFormat,Ae,Be,v.colorSpace,v.isVideoTexture);Q(k,v);let Re;const je=v.mipmaps,We=v.isVideoTexture!==!0,et=be.__version===void 0||ee===!0,V=re.dataReady,Pe=O(v,Ee);if(v.isDepthTexture)Oe=M(v.format===rs,v.type),et&&(We?t.texStorage2D(n.TEXTURE_2D,1,Oe,Ee.width,Ee.height):t.texImage2D(n.TEXTURE_2D,0,Oe,Ee.width,Ee.height,0,Ae,Be,null));else if(v.isDataTexture)if(je.length>0){We&&et&&t.texStorage2D(n.TEXTURE_2D,Pe,Oe,je[0].width,je[0].height);for(let pe=0,Se=je.length;pe<Se;pe++)Re=je[pe],We?V&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Re.width,Re.height,Ae,Be,Re.data):t.texImage2D(n.TEXTURE_2D,pe,Oe,Re.width,Re.height,0,Ae,Be,Re.data);v.generateMipmaps=!1}else We?(et&&t.texStorage2D(n.TEXTURE_2D,Pe,Oe,Ee.width,Ee.height),V&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee.width,Ee.height,Ae,Be,Ee.data)):t.texImage2D(n.TEXTURE_2D,0,Oe,Ee.width,Ee.height,0,Ae,Be,Ee.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){We&&et&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,Oe,je[0].width,je[0].height,Ee.depth);for(let pe=0,Se=je.length;pe<Se;pe++)if(Re=je[pe],v.format!==Pn)if(Ae!==null)if(We){if(V)if(v.layerUpdates.size>0){const Ue=nd(Re.width,Re.height,v.format,v.type);for(const De of v.layerUpdates){const qe=Re.data.subarray(De*Ue/Re.data.BYTES_PER_ELEMENT,(De+1)*Ue/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,De,Re.width,Re.height,1,Ae,qe)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,Re.width,Re.height,Ee.depth,Ae,Re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pe,Oe,Re.width,Re.height,Ee.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?V&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,Re.width,Re.height,Ee.depth,Ae,Be,Re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,pe,Oe,Re.width,Re.height,Ee.depth,0,Ae,Be,Re.data)}else{We&&et&&t.texStorage2D(n.TEXTURE_2D,Pe,Oe,je[0].width,je[0].height);for(let pe=0,Se=je.length;pe<Se;pe++)Re=je[pe],v.format!==Pn?Ae!==null?We?V&&t.compressedTexSubImage2D(n.TEXTURE_2D,pe,0,0,Re.width,Re.height,Ae,Re.data):t.compressedTexImage2D(n.TEXTURE_2D,pe,Oe,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?V&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Re.width,Re.height,Ae,Be,Re.data):t.texImage2D(n.TEXTURE_2D,pe,Oe,Re.width,Re.height,0,Ae,Be,Re.data)}else if(v.isDataArrayTexture)if(We){if(et&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,Oe,Ee.width,Ee.height,Ee.depth),V)if(v.layerUpdates.size>0){const pe=nd(Ee.width,Ee.height,v.format,v.type);for(const Se of v.layerUpdates){const Ue=Ee.data.subarray(Se*pe/Ee.data.BYTES_PER_ELEMENT,(Se+1)*pe/Ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Se,Ee.width,Ee.height,1,Ae,Be,Ue)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,Ae,Be,Ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Oe,Ee.width,Ee.height,Ee.depth,0,Ae,Be,Ee.data);else if(v.isData3DTexture)We?(et&&t.texStorage3D(n.TEXTURE_3D,Pe,Oe,Ee.width,Ee.height,Ee.depth),V&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,Ae,Be,Ee.data)):t.texImage3D(n.TEXTURE_3D,0,Oe,Ee.width,Ee.height,Ee.depth,0,Ae,Be,Ee.data);else if(v.isFramebufferTexture){if(et)if(We)t.texStorage2D(n.TEXTURE_2D,Pe,Oe,Ee.width,Ee.height);else{let pe=Ee.width,Se=Ee.height;for(let Ue=0;Ue<Pe;Ue++)t.texImage2D(n.TEXTURE_2D,Ue,Oe,pe,Se,0,Ae,Be,null),pe>>=1,Se>>=1}}else if(je.length>0){if(We&&et){const pe=J(je[0]);t.texStorage2D(n.TEXTURE_2D,Pe,Oe,pe.width,pe.height)}for(let pe=0,Se=je.length;pe<Se;pe++)Re=je[pe],We?V&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Ae,Be,Re):t.texImage2D(n.TEXTURE_2D,pe,Oe,Ae,Be,Re);v.generateMipmaps=!1}else if(We){if(et){const pe=J(Ee);t.texStorage2D(n.TEXTURE_2D,Pe,Oe,pe.width,pe.height)}V&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ae,Be,Ee)}else t.texImage2D(n.TEXTURE_2D,0,Oe,Ae,Be,Ee);m(v)&&h(k),be.__version=re.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function ue(T,v,P){if(v.image.length!==6)return;const k=ie(T,v),ee=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+P);const re=i.get(ee);if(ee.version!==re.__version||k===!0){t.activeTexture(n.TEXTURE0+P);const be=ot.getPrimaries(ot.workingColorSpace),Me=v.colorSpace===Ui?null:ot.getPrimaries(v.colorSpace),Te=v.colorSpace===Ui||be===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);const Ge=v.isCompressedTexture||v.image[0].isCompressedTexture,Ee=v.image[0]&&v.image[0].isDataTexture,Ae=[];for(let Se=0;Se<6;Se++)!Ge&&!Ee?Ae[Se]=_(v.image[Se],!0,r.maxCubemapSize):Ae[Se]=Ee?v.image[Se].image:v.image[Se],Ae[Se]=me(v,Ae[Se]);const Be=Ae[0],Oe=s.convert(v.format,v.colorSpace),Re=s.convert(v.type),je=b(v.internalFormat,Oe,Re,v.colorSpace),We=v.isVideoTexture!==!0,et=re.__version===void 0||k===!0,V=ee.dataReady;let Pe=O(v,Be);Q(n.TEXTURE_CUBE_MAP,v);let pe;if(Ge){We&&et&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,je,Be.width,Be.height);for(let Se=0;Se<6;Se++){pe=Ae[Se].mipmaps;for(let Ue=0;Ue<pe.length;Ue++){const De=pe[Ue];v.format!==Pn?Oe!==null?We?V&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ue,0,0,De.width,De.height,Oe,De.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ue,je,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ue,0,0,De.width,De.height,Oe,Re,De.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ue,je,De.width,De.height,0,Oe,Re,De.data)}}}else{if(pe=v.mipmaps,We&&et){pe.length>0&&Pe++;const Se=J(Ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,je,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(Ee){We?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,Ae[Se].width,Ae[Se].height,Oe,Re,Ae[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,je,Ae[Se].width,Ae[Se].height,0,Oe,Re,Ae[Se].data);for(let Ue=0;Ue<pe.length;Ue++){const qe=pe[Ue].image[Se].image;We?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ue+1,0,0,qe.width,qe.height,Oe,Re,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ue+1,je,qe.width,qe.height,0,Oe,Re,qe.data)}}else{We?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,Oe,Re,Ae[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,je,Oe,Re,Ae[Se]);for(let Ue=0;Ue<pe.length;Ue++){const De=pe[Ue];We?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ue+1,0,0,Oe,Re,De.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ue+1,je,Oe,Re,De.image[Se])}}}m(v)&&h(n.TEXTURE_CUBE_MAP),re.__version=ee.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function xe(T,v,P,k,ee,re){const be=s.convert(P.format,P.colorSpace),Me=s.convert(P.type),Te=b(P.internalFormat,be,Me,P.colorSpace),Ge=i.get(v),Ee=i.get(P);if(Ee.__renderTarget=v,!Ge.__hasExternalTextures){const Ae=Math.max(1,v.width>>re),Be=Math.max(1,v.height>>re);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,re,Te,Ae,Be,v.depth,0,be,Me,null):t.texImage2D(ee,re,Te,Ae,Be,0,be,Me,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),de(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,k,ee,Ee.__webglTexture,0,j(v)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,k,ee,Ee.__webglTexture,re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function _e(T,v,P){if(n.bindRenderbuffer(n.RENDERBUFFER,T),v.depthBuffer){const k=v.depthTexture,ee=k&&k.isDepthTexture?k.type:null,re=M(v.stencilBuffer,ee),be=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=j(v);de(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me,re,v.width,v.height):P?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,re,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,re,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,be,n.RENDERBUFFER,T)}else{const k=v.textures;for(let ee=0;ee<k.length;ee++){const re=k[ee],be=s.convert(re.format,re.colorSpace),Me=s.convert(re.type),Te=b(re.internalFormat,be,Me,re.colorSpace),Ge=j(v);P&&de(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge,Te,v.width,v.height):de(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ge,Te,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Te,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Fe(T,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const k=i.get(v.depthTexture);k.__renderTarget=v,(!k.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),ne(v.depthTexture,0);const ee=k.__webglTexture,re=j(v);if(v.depthTexture.format===jr)de(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0);else if(v.depthTexture.format===rs)de(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function we(T){const v=i.get(T),P=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){const k=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),k){const ee=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,k.removeEventListener("dispose",ee)};k.addEventListener("dispose",ee),v.__depthDisposeCallback=ee}v.__boundDepthTexture=k}if(T.depthTexture&&!v.__autoAllocateDepthBuffer){if(P)throw new Error("target.depthTexture not supported in Cube render targets");Fe(v.__webglFramebuffer,T)}else if(P){v.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[k]),v.__webglDepthbuffer[k]===void 0)v.__webglDepthbuffer[k]=n.createRenderbuffer(),_e(v.__webglDepthbuffer[k],T,!1);else{const ee=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=v.__webglDepthbuffer[k];n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,re)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),_e(v.__webglDepthbuffer,T,!1);else{const k=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,k,n.RENDERBUFFER,ee)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(T,v,P){const k=i.get(T);v!==void 0&&xe(k.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),P!==void 0&&we(T)}function E(T){const v=T.texture,P=i.get(T),k=i.get(v);T.addEventListener("dispose",A);const ee=T.textures,re=T.isWebGLCubeRenderTarget===!0,be=ee.length>1;if(be||(k.__webglTexture===void 0&&(k.__webglTexture=n.createTexture()),k.__version=v.version,o.memory.textures++),re){P.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(v.mipmaps&&v.mipmaps.length>0){P.__webglFramebuffer[Me]=[];for(let Te=0;Te<v.mipmaps.length;Te++)P.__webglFramebuffer[Me][Te]=n.createFramebuffer()}else P.__webglFramebuffer[Me]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){P.__webglFramebuffer=[];for(let Me=0;Me<v.mipmaps.length;Me++)P.__webglFramebuffer[Me]=n.createFramebuffer()}else P.__webglFramebuffer=n.createFramebuffer();if(be)for(let Me=0,Te=ee.length;Me<Te;Me++){const Ge=i.get(ee[Me]);Ge.__webglTexture===void 0&&(Ge.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&de(T)===!1){P.__webglMultisampledFramebuffer=n.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let Me=0;Me<ee.length;Me++){const Te=ee[Me];P.__webglColorRenderbuffer[Me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,P.__webglColorRenderbuffer[Me]);const Ge=s.convert(Te.format,Te.colorSpace),Ee=s.convert(Te.type),Ae=b(Te.internalFormat,Ge,Ee,Te.colorSpace,T.isXRRenderTarget===!0),Be=j(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,Ae,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,P.__webglColorRenderbuffer[Me])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(P.__webglDepthRenderbuffer=n.createRenderbuffer(),_e(P.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(re){t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture),Q(n.TEXTURE_CUBE_MAP,v);for(let Me=0;Me<6;Me++)if(v.mipmaps&&v.mipmaps.length>0)for(let Te=0;Te<v.mipmaps.length;Te++)xe(P.__webglFramebuffer[Me][Te],T,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Te);else xe(P.__webglFramebuffer[Me],T,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);m(v)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let Me=0,Te=ee.length;Me<Te;Me++){const Ge=ee[Me],Ee=i.get(Ge);t.bindTexture(n.TEXTURE_2D,Ee.__webglTexture),Q(n.TEXTURE_2D,Ge),xe(P.__webglFramebuffer,T,Ge,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,0),m(Ge)&&h(n.TEXTURE_2D)}t.unbindTexture()}else{let Me=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Me=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,k.__webglTexture),Q(Me,v),v.mipmaps&&v.mipmaps.length>0)for(let Te=0;Te<v.mipmaps.length;Te++)xe(P.__webglFramebuffer[Te],T,v,n.COLOR_ATTACHMENT0,Me,Te);else xe(P.__webglFramebuffer,T,v,n.COLOR_ATTACHMENT0,Me,0);m(v)&&h(Me),t.unbindTexture()}T.depthBuffer&&we(T)}function D(T){const v=T.textures;for(let P=0,k=v.length;P<k;P++){const ee=v[P];if(m(ee)){const re=C(T),be=i.get(ee).__webglTexture;t.bindTexture(re,be),h(re),t.unbindTexture()}}}const z=[],R=[];function oe(T){if(T.samples>0){if(de(T)===!1){const v=T.textures,P=T.width,k=T.height;let ee=n.COLOR_BUFFER_BIT;const re=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=i.get(T),Me=v.length>1;if(Me)for(let Te=0;Te<v.length;Te++)t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Te=0;Te<v.length;Te++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),Me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,be.__webglColorRenderbuffer[Te]);const Ge=i.get(v[Te]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ge,0)}n.blitFramebuffer(0,0,P,k,0,0,P,k,ee,n.NEAREST),l===!0&&(z.length=0,R.length=0,z.push(n.COLOR_ATTACHMENT0+Te),T.depthBuffer&&T.resolveDepthBuffer===!1&&(z.push(re),R.push(re),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,R)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,z))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Me)for(let Te=0;Te<v.length;Te++){t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,be.__webglColorRenderbuffer[Te]);const Ge=i.get(v[Te]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,Ge,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const v=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function j(T){return Math.min(r.maxSamples,T.samples)}function de(T){const v=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ae(T){const v=o.render.frame;u.get(T)!==v&&(u.set(T,v),T.update())}function me(T,v){const P=T.colorSpace,k=T.format,ee=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||P!==ls&&P!==Ui&&(ot.getTransfer(P)===dt?(k!==Pn||ee!==Si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",P)),v}function J(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.setTexture2D=ne,this.setTexture2DArray=G,this.setTexture3D=te,this.setTextureCube=W,this.rebindTextures=ke,this.setupRenderTarget=E,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=de}function $M(n,e){function t(i,r=Ui){let s;const o=ot.getTransfer(r);if(i===Si)return n.UNSIGNED_BYTE;if(i===ru)return n.UNSIGNED_SHORT_4_4_4_4;if(i===su)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hh)return n.BYTE;if(i===Vh)return n.SHORT;if(i===Ks)return n.UNSIGNED_SHORT;if(i===iu)return n.INT;if(i===gr)return n.UNSIGNED_INT;if(i===pi)return n.FLOAT;if(i===Qs)return n.HALF_FLOAT;if(i===Wh)return n.ALPHA;if(i===Xh)return n.RGB;if(i===Pn)return n.RGBA;if(i===qh)return n.LUMINANCE;if(i===Yh)return n.LUMINANCE_ALPHA;if(i===jr)return n.DEPTH_COMPONENT;if(i===rs)return n.DEPTH_STENCIL;if(i===$h)return n.RED;if(i===ou)return n.RED_INTEGER;if(i===Kh)return n.RG;if(i===au)return n.RG_INTEGER;if(i===lu)return n.RGBA_INTEGER;if(i===Xo||i===qo||i===Yo||i===$o)if(o===dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Xo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Yo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$o)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Xo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Yo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$o)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lc||i===cc||i===uc||i===fc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===lc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===cc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===uc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===dc||i===hc||i===pc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===dc||i===hc)return o===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===pc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===mc||i===gc||i===vc||i===_c||i===xc||i===Sc||i===Mc||i===yc||i===Ec||i===bc||i===Tc||i===wc||i===Ac||i===Rc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===mc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_c)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ec)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Tc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ac)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ko||i===Cc||i===Pc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ko)return o===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Pc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jh||i===Lc||i===Dc||i===Ic)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ko)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Lc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Dc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ic)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===is?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class KM extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Bo extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const jM={type:"move"};class Pl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new fe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new fe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new fe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new fe),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),h=this._getHandJoint(c,_);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jM)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Bo;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const ZM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,JM=`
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

}`;class QM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new en,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new yi({vertexShader:ZM,fragmentShader:JM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rn(new Ln(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ey extends cs{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,p=null,g=null;const _=new QM,m=t.getContextAttributes();let h=null,C=null;const b=[],M=[],O=new ht;let L=null;const A=new An;A.viewport=new wt;const U=new An;U.viewport=new wt;const S=[A,U],x=new KM;let I=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ue=b[K];return ue===void 0&&(ue=new Pl,b[K]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(K){let ue=b[K];return ue===void 0&&(ue=new Pl,b[K]=ue),ue.getGripSpace()},this.getHand=function(K){let ue=b[K];return ue===void 0&&(ue=new Pl,b[K]=ue),ue.getHandSpace()};function B(K){const ue=M.indexOf(K.inputSource);if(ue===-1)return;const xe=b[ue];xe!==void 0&&(xe.update(K.inputSource,K.frame,c||o),xe.dispatchEvent({type:K.type,data:K.inputSource}))}function Z(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",Z),r.removeEventListener("inputsourceschange",ne);for(let K=0;K<b.length;K++){const ue=M[K];ue!==null&&(M[K]=null,b[K].disconnect(ue))}I=null,N=null,_.reset(),e.setRenderTarget(h),p=null,d=null,f=null,r=null,C=null,ie.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(O.width,O.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(h=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",Z),r.addEventListener("inputsourceschange",ne),m.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(O),r.renderState.layers===void 0){const ue={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ue),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),C=new vr(p.framebufferWidth,p.framebufferHeight,{format:Pn,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ue=null,xe=null,_e=null;m.depth&&(_e=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=m.stencil?rs:jr,xe=m.stencil?is:gr);const Fe={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:s};f=new XRWebGLBinding(r,t),d=f.createProjectionLayer(Fe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),C=new vr(d.textureWidth,d.textureHeight,{format:Pn,type:Si,depthTexture:new up(d.textureWidth,d.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ie.setContext(r),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ne(K){for(let ue=0;ue<K.removed.length;ue++){const xe=K.removed[ue],_e=M.indexOf(xe);_e>=0&&(M[_e]=null,b[_e].disconnect(xe))}for(let ue=0;ue<K.added.length;ue++){const xe=K.added[ue];let _e=M.indexOf(xe);if(_e===-1){for(let we=0;we<b.length;we++)if(we>=M.length){M.push(xe),_e=we;break}else if(M[we]===null){M[we]=xe,_e=we;break}if(_e===-1)break}const Fe=b[_e];Fe&&Fe.connect(xe)}}const G=new fe,te=new fe;function W(K,ue,xe){G.setFromMatrixPosition(ue.matrixWorld),te.setFromMatrixPosition(xe.matrixWorld);const _e=G.distanceTo(te),Fe=ue.projectionMatrix.elements,we=xe.projectionMatrix.elements,ke=Fe[14]/(Fe[10]-1),E=Fe[14]/(Fe[10]+1),D=(Fe[9]+1)/Fe[5],z=(Fe[9]-1)/Fe[5],R=(Fe[8]-1)/Fe[0],oe=(we[8]+1)/we[0],j=ke*R,de=ke*oe,ae=_e/(-R+oe),me=ae*-R;if(ue.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(me),K.translateZ(ae),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Fe[10]===-1)K.projectionMatrix.copy(ue.projectionMatrix),K.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{const J=ke+ae,T=E+ae,v=j-me,P=de+(_e-me),k=D*E/T*J,ee=z*E/T*J;K.projectionMatrix.makePerspective(v,P,k,ee,J,T),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ye(K,ue){ue===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ue.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let ue=K.near,xe=K.far;_.texture!==null&&(_.depthNear>0&&(ue=_.depthNear),_.depthFar>0&&(xe=_.depthFar)),x.near=U.near=A.near=ue,x.far=U.far=A.far=xe,(I!==x.near||N!==x.far)&&(r.updateRenderState({depthNear:x.near,depthFar:x.far}),I=x.near,N=x.far),A.layers.mask=K.layers.mask|2,U.layers.mask=K.layers.mask|4,x.layers.mask=A.layers.mask|U.layers.mask;const _e=K.parent,Fe=x.cameras;ye(x,_e);for(let we=0;we<Fe.length;we++)ye(Fe[we],_e);Fe.length===2?W(x,A,U):x.projectionMatrix.copy(A.projectionMatrix),$(K,x,_e)};function $(K,ue,xe){xe===null?K.matrix.copy(ue.matrixWorld):(K.matrix.copy(xe.matrixWorld),K.matrix.invert(),K.matrix.multiply(ue.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ue.projectionMatrix),K.projectionMatrixInverse.copy(ue.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Uc*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let ce=null;function Q(K,ue){if(u=ue.getViewerPose(c||o),g=ue,u!==null){const xe=u.views;p!==null&&(e.setRenderTargetFramebuffer(C,p.framebuffer),e.setRenderTarget(C));let _e=!1;xe.length!==x.cameras.length&&(x.cameras.length=0,_e=!0);for(let we=0;we<xe.length;we++){const ke=xe[we];let E=null;if(p!==null)E=p.getViewport(ke);else{const z=f.getViewSubImage(d,ke);E=z.viewport,we===0&&(e.setRenderTargetTextures(C,z.colorTexture,d.ignoreDepthValues?void 0:z.depthStencilTexture),e.setRenderTarget(C))}let D=S[we];D===void 0&&(D=new An,D.layers.enable(we),D.viewport=new wt,S[we]=D),D.matrix.fromArray(ke.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(ke.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(E.x,E.y,E.width,E.height),we===0&&(x.matrix.copy(D.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),_e===!0&&x.cameras.push(D)}const Fe=r.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")){const we=f.getDepthInformation(xe[0]);we&&we.isValid&&we.texture&&_.init(e,we,r.renderState)}}for(let xe=0;xe<b.length;xe++){const _e=M[xe],Fe=b[xe];_e!==null&&Fe!==void 0&&Fe.update(_e,ue,c||o)}ce&&ce(K,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),g=null}const ie=new cp;ie.setAnimationLoop(Q),this.setAnimationLoop=function(K){ce=K},this.dispose=function(){}}}const er=new Mi,ty=new Lt;function ny(n,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,sp(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,C,b,M){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),f(m,h)):h.isMeshPhongMaterial?(s(m,h),u(m,h)):h.isMeshStandardMaterial?(s(m,h),d(m,h),h.isMeshPhysicalMaterial&&p(m,h,M)):h.isMeshMatcapMaterial?(s(m,h),g(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),_(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?l(m,h,C,b):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===sn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===sn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const C=e.get(h),b=C.envMap,M=C.envMapRotation;b&&(m.envMap.value=b,er.copy(M),er.x*=-1,er.y*=-1,er.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),m.envMapRotation.value.setFromMatrix4(ty.makeRotationFromEuler(er)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,C,b){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*C,m.scale.value=b*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function f(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function d(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,C){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===sn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=C.texture,m.transmissionSamplerSize.value.set(C.width,C.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function _(m,h){const C=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(C.matrixWorld),m.nearDistance.value=C.shadow.camera.near,m.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function iy(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(C,b){const M=b.program;i.uniformBlockBinding(C,M)}function c(C,b){let M=r[C.id];M===void 0&&(g(C),M=u(C),r[C.id]=M,C.addEventListener("dispose",m));const O=b.program;i.updateUBOMapping(C,O);const L=e.render.frame;s[C.id]!==L&&(d(C),s[C.id]=L)}function u(C){const b=f();C.__bindingPointIndex=b;const M=n.createBuffer(),O=C.__size,L=C.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,O,L),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,M),M}function f(){for(let C=0;C<a;C++)if(o.indexOf(C)===-1)return o.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(C){const b=r[C.id],M=C.uniforms,O=C.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let L=0,A=M.length;L<A;L++){const U=Array.isArray(M[L])?M[L]:[M[L]];for(let S=0,x=U.length;S<x;S++){const I=U[S];if(p(I,L,S,O)===!0){const N=I.__offset,B=Array.isArray(I.value)?I.value:[I.value];let Z=0;for(let ne=0;ne<B.length;ne++){const G=B[ne],te=_(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,N+Z,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,Z),Z+=te.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(C,b,M,O){const L=C.value,A=b+"_"+M;if(O[A]===void 0)return typeof L=="number"||typeof L=="boolean"?O[A]=L:O[A]=L.clone(),!0;{const U=O[A];if(typeof L=="number"||typeof L=="boolean"){if(U!==L)return O[A]=L,!0}else if(U.equals(L)===!1)return U.copy(L),!0}return!1}function g(C){const b=C.uniforms;let M=0;const O=16;for(let A=0,U=b.length;A<U;A++){const S=Array.isArray(b[A])?b[A]:[b[A]];for(let x=0,I=S.length;x<I;x++){const N=S[x],B=Array.isArray(N.value)?N.value:[N.value];for(let Z=0,ne=B.length;Z<ne;Z++){const G=B[Z],te=_(G),W=M%O,ye=W%te.boundary,$=W+ye;M+=ye,$!==0&&O-$<te.storage&&(M+=O-$),N.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=M,M+=te.storage}}}const L=M%O;return L>0&&(M+=O-L),C.__size=M,C.__cache={},this}function _(C){const b={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(b.boundary=4,b.storage=4):C.isVector2?(b.boundary=8,b.storage=8):C.isVector3||C.isColor?(b.boundary=16,b.storage=12):C.isVector4?(b.boundary=16,b.storage=16):C.isMatrix3?(b.boundary=48,b.storage=48):C.isMatrix4?(b.boundary=64,b.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),b}function m(C){const b=C.target;b.removeEventListener("dispose",m);const M=o.indexOf(b.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function h(){for(const C in r)n.deleteBuffer(r[C]);o=[],r={},s={}}return{bind:l,update:c,dispose:h}}class fu{constructor(e={}){const{canvas:t=Xv(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,h=null;const C=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Zt,this.toneMapping=ki,this.toneMappingExposure=1;const M=this;let O=!1,L=0,A=0,U=null,S=-1,x=null;const I=new wt,N=new wt;let B=null;const Z=new ft(0);let ne=0,G=t.width,te=t.height,W=1,ye=null,$=null;const ce=new wt(0,0,G,te),Q=new wt(0,0,G,te);let ie=!1;const K=new lp;let ue=!1,xe=!1;const _e=new Lt,Fe=new Lt,we=new fe,ke=new wt,E={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let D=!1;function z(){return U===null?W:1}let R=i;function oe(w,q){return t.getContext(w,q)}try{const w={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${nu}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",De,!1),R===null){const q="webgl2";if(R=oe(q,w),R===null)throw oe(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let j,de,ae,me,J,T,v,P,k,ee,re,be,Me,Te,Ge,Ee,Ae,Be,Oe,Re,je,We,et,V;function Pe(){j=new cS(R),j.init(),We=new $M(R,j),de=new iS(R,j,e,We),ae=new XM(R,j),de.reverseDepthBuffer&&d&&ae.buffers.depth.setReversed(!0),me=new dS(R),J=new PM,T=new YM(R,j,ae,J,de,We,me),v=new sS(M),P=new lS(M),k=new x_(R),et=new tS(R,k),ee=new uS(R,k,me,et),re=new pS(R,ee,k,me),Oe=new hS(R,de,T),Ee=new rS(J),be=new CM(M,v,P,j,de,et,Ee),Me=new ny(M,J),Te=new DM,Ge=new BM(j),Be=new eS(M,v,P,ae,re,p,l),Ae=new GM(M,re,de),V=new iy(R,me,de,ae),Re=new nS(R,j,me),je=new fS(R,j,me),me.programs=be.programs,M.capabilities=de,M.extensions=j,M.properties=J,M.renderLists=Te,M.shadowMap=Ae,M.state=ae,M.info=me}Pe();const pe=new ey(M,R);this.xr=pe,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const w=j.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=j.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(G,te,!1))},this.getSize=function(w){return w.set(G,te)},this.setSize=function(w,q,se=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=w,te=q,t.width=Math.floor(w*W),t.height=Math.floor(q*W),se===!0&&(t.style.width=w+"px",t.style.height=q+"px"),this.setViewport(0,0,w,q)},this.getDrawingBufferSize=function(w){return w.set(G*W,te*W).floor()},this.setDrawingBufferSize=function(w,q,se){G=w,te=q,W=se,t.width=Math.floor(w*se),t.height=Math.floor(q*se),this.setViewport(0,0,w,q)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(ce)},this.setViewport=function(w,q,se,le){w.isVector4?ce.set(w.x,w.y,w.z,w.w):ce.set(w,q,se,le),ae.viewport(I.copy(ce).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(Q)},this.setScissor=function(w,q,se,le){w.isVector4?Q.set(w.x,w.y,w.z,w.w):Q.set(w,q,se,le),ae.scissor(N.copy(Q).multiplyScalar(W).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(w){ae.setScissorTest(ie=w)},this.setOpaqueSort=function(w){ye=w},this.setTransparentSort=function(w){$=w},this.getClearColor=function(w){return w.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(w=!0,q=!0,se=!0){let le=0;if(w){let Y=!1;if(U!==null){const y=U.texture.format;Y=y===lu||y===au||y===ou}if(Y){const y=U.texture.type,F=y===Si||y===gr||y===Ks||y===is||y===ru||y===su,X=Be.getClearColor(),H=Be.getClearAlpha(),he=X.r,ge=X.g,ve=X.b;F?(g[0]=he,g[1]=ge,g[2]=ve,g[3]=H,R.clearBufferuiv(R.COLOR,0,g)):(_[0]=he,_[1]=ge,_[2]=ve,_[3]=H,R.clearBufferiv(R.COLOR,0,_))}else le|=R.COLOR_BUFFER_BIT}q&&(le|=R.DEPTH_BUFFER_BIT),se&&(le|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",De,!1),Te.dispose(),Ge.dispose(),J.dispose(),v.dispose(),P.dispose(),re.dispose(),et.dispose(),V.dispose(),be.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Wi),pe.removeEventListener("sessionend",Mr),ei.stop()};function Se(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;const w=me.autoReset,q=Ae.enabled,se=Ae.autoUpdate,le=Ae.needsUpdate,Y=Ae.type;Pe(),me.autoReset=w,Ae.enabled=q,Ae.autoUpdate=se,Ae.needsUpdate=le,Ae.type=Y}function De(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function qe(w){const q=w.target;q.removeEventListener("dispose",qe),_t(q)}function _t(w){Dt(w),J.remove(w)}function Dt(w){const q=J.get(w).programs;q!==void 0&&(q.forEach(function(se){be.releaseProgram(se)}),w.isShaderMaterial&&be.releaseShaderCache(w))}this.renderBufferDirect=function(w,q,se,le,Y,y){q===null&&(q=E);const F=Y.isMesh&&Y.matrixWorld.determinant()<0,X=co(w,q,se,le,Y);ae.setMaterial(le,F);let H=se.index,he=1;if(le.wireframe===!0){if(H=ee.getWireframeAttribute(se),H===void 0)return;he=2}const ge=se.drawRange,ve=se.attributes.position;let Ce=ge.start*he,Ne=(ge.start+ge.count)*he;y!==null&&(Ce=Math.max(Ce,y.start*he),Ne=Math.min(Ne,(y.start+y.count)*he)),H!==null?(Ce=Math.max(Ce,0),Ne=Math.min(Ne,H.count)):ve!=null&&(Ce=Math.max(Ce,0),Ne=Math.min(Ne,ve.count));const Xe=Ne-Ce;if(Xe<0||Xe===1/0)return;et.setup(Y,le,X,se,H);let ut,$e=Re;if(H!==null&&(ut=k.get(H),$e=je,$e.setIndex(ut)),Y.isMesh)le.wireframe===!0?(ae.setLineWidth(le.wireframeLinewidth*z()),$e.setMode(R.LINES)):$e.setMode(R.TRIANGLES);else if(Y.isLine){let Ie=le.linewidth;Ie===void 0&&(Ie=1),ae.setLineWidth(Ie*z()),Y.isLineSegments?$e.setMode(R.LINES):Y.isLineLoop?$e.setMode(R.LINE_LOOP):$e.setMode(R.LINE_STRIP)}else Y.isPoints?$e.setMode(R.POINTS):Y.isSprite&&$e.setMode(R.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)$e.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))$e.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Ie=Y._multiDrawStarts,xt=Y._multiDrawCounts,nt=Y._multiDrawCount,yn=H?k.get(H).bytesPerElement:1,br=J.get(le).currentProgram.getUniforms();for(let an=0;an<nt;an++)br.setValue(R,"_gl_DrawID",an),$e.render(Ie[an]/yn,xt[an])}else if(Y.isInstancedMesh)$e.renderInstances(Ce,Xe,Y.count);else if(se.isInstancedBufferGeometry){const Ie=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,xt=Math.min(se.instanceCount,Ie);$e.renderInstances(Ce,Xe,xt)}else $e.render(Ce,Xe)};function at(w,q,se){w.transparent===!0&&w.side===qn&&w.forceSinglePass===!1?(w.side=sn,w.needsUpdate=!0,Er(w,q,se),w.side=xi,w.needsUpdate=!0,Er(w,q,se),w.side=qn):Er(w,q,se)}this.compile=function(w,q,se=null){se===null&&(se=w),h=Ge.get(se),h.init(q),b.push(h),se.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(h.pushLight(Y),Y.castShadow&&h.pushShadow(Y))}),w!==se&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(h.pushLight(Y),Y.castShadow&&h.pushShadow(Y))}),h.setupLights();const le=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const y=Y.material;if(y)if(Array.isArray(y))for(let F=0;F<y.length;F++){const X=y[F];at(X,se,Y),le.add(X)}else at(y,se,Y),le.add(y)}),b.pop(),h=null,le},this.compileAsync=function(w,q,se=null){const le=this.compile(w,q,se);return new Promise(Y=>{function y(){if(le.forEach(function(F){J.get(F).currentProgram.isReady()&&le.delete(F)}),le.size===0){Y(w);return}setTimeout(y,10)}j.get("KHR_parallel_shader_compile")!==null?y():setTimeout(y,10)})};let on=null;function Mn(w){on&&on(w)}function Wi(){ei.stop()}function Mr(){ei.start()}const ei=new cp;ei.setAnimationLoop(Mn),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(w){on=w,pe.setAnimationLoop(w),w===null?ei.stop():ei.start()},pe.addEventListener("sessionstart",Wi),pe.addEventListener("sessionend",Mr),this.render=function(w,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(q),q=pe.getCamera()),w.isScene===!0&&w.onBeforeRender(M,w,q,U),h=Ge.get(w,b.length),h.init(q),b.push(h),Fe.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),K.setFromProjectionMatrix(Fe),xe=this.localClippingEnabled,ue=Ee.init(this.clippingPlanes,xe),m=Te.get(w,C.length),m.init(),C.push(m),pe.enabled===!0&&pe.isPresenting===!0){const y=M.xr.getDepthSensingMesh();y!==null&&ds(y,q,-1/0,M.sortObjects)}ds(w,q,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ye,$),D=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,D&&Be.addToRenderList(m,w),this.info.render.frame++,ue===!0&&Ee.beginShadows();const se=h.state.shadowsArray;Ae.render(se,w,q),ue===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const le=m.opaque,Y=m.transmissive;if(h.setupLights(),q.isArrayCamera){const y=q.cameras;if(Y.length>0)for(let F=0,X=y.length;F<X;F++){const H=y[F];so(le,Y,w,H)}D&&Be.render(w);for(let F=0,X=y.length;F<X;F++){const H=y[F];ro(m,w,H,H.viewport)}}else Y.length>0&&so(le,Y,w,q),D&&Be.render(w),ro(m,w,q);U!==null&&(T.updateMultisampleRenderTarget(U),T.updateRenderTargetMipmap(U)),w.isScene===!0&&w.onAfterRender(M,w,q),et.resetDefaultState(),S=-1,x=null,b.pop(),b.length>0?(h=b[b.length-1],ue===!0&&Ee.setGlobalState(M.clippingPlanes,h.state.camera)):h=null,C.pop(),C.length>0?m=C[C.length-1]:m=null};function ds(w,q,se,le){if(w.visible===!1)return;if(w.layers.test(q.layers)){if(w.isGroup)se=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(q);else if(w.isLight)h.pushLight(w),w.castShadow&&h.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||K.intersectsSprite(w)){le&&ke.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Fe);const F=re.update(w),X=w.material;X.visible&&m.push(w,F,X,se,ke.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||K.intersectsObject(w))){const F=re.update(w),X=w.material;if(le&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ke.copy(w.boundingSphere.center)):(F.boundingSphere===null&&F.computeBoundingSphere(),ke.copy(F.boundingSphere.center)),ke.applyMatrix4(w.matrixWorld).applyMatrix4(Fe)),Array.isArray(X)){const H=F.groups;for(let he=0,ge=H.length;he<ge;he++){const ve=H[he],Ce=X[ve.materialIndex];Ce&&Ce.visible&&m.push(w,F,Ce,se,ke.z,ve)}}else X.visible&&m.push(w,F,X,se,ke.z,null)}}const y=w.children;for(let F=0,X=y.length;F<X;F++)ds(y[F],q,se,le)}function ro(w,q,se,le){const Y=w.opaque,y=w.transmissive,F=w.transparent;h.setupLightsView(se),ue===!0&&Ee.setGlobalState(M.clippingPlanes,se),le&&ae.viewport(I.copy(le)),Y.length>0&&yr(Y,q,se),y.length>0&&yr(y,q,se),F.length>0&&yr(F,q,se),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function so(w,q,se,le){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[le.id]===void 0&&(h.state.transmissionRenderTarget[le.id]=new vr(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?Qs:Si,minFilter:Ni,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));const y=h.state.transmissionRenderTarget[le.id],F=le.viewport||I;y.setSize(F.z,F.w);const X=M.getRenderTarget();M.setRenderTarget(y),M.getClearColor(Z),ne=M.getClearAlpha(),ne<1&&M.setClearColor(16777215,.5),M.clear(),D&&Be.render(se);const H=M.toneMapping;M.toneMapping=ki;const he=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),h.setupLightsView(le),ue===!0&&Ee.setGlobalState(M.clippingPlanes,le),yr(w,se,le),T.updateMultisampleRenderTarget(y),T.updateRenderTargetMipmap(y),j.has("WEBGL_multisampled_render_to_texture")===!1){let ge=!1;for(let ve=0,Ce=q.length;ve<Ce;ve++){const Ne=q[ve],Xe=Ne.object,ut=Ne.geometry,$e=Ne.material,Ie=Ne.group;if($e.side===qn&&Xe.layers.test(le.layers)){const xt=$e.side;$e.side=sn,$e.needsUpdate=!0,oo(Xe,se,le,ut,$e,Ie),$e.side=xt,$e.needsUpdate=!0,ge=!0}}ge===!0&&(T.updateMultisampleRenderTarget(y),T.updateRenderTargetMipmap(y))}M.setRenderTarget(X),M.setClearColor(Z,ne),he!==void 0&&(le.viewport=he),M.toneMapping=H}function yr(w,q,se){const le=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,y=w.length;Y<y;Y++){const F=w[Y],X=F.object,H=F.geometry,he=le===null?F.material:le,ge=F.group;X.layers.test(se.layers)&&oo(X,q,se,H,he,ge)}}function oo(w,q,se,le,Y,y){w.onBeforeRender(M,q,se,le,Y,y),w.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(M,q,se,le,w,y),Y.transparent===!0&&Y.side===qn&&Y.forceSinglePass===!1?(Y.side=sn,Y.needsUpdate=!0,M.renderBufferDirect(se,q,le,Y,w,y),Y.side=xi,Y.needsUpdate=!0,M.renderBufferDirect(se,q,le,Y,w,y),Y.side=qn):M.renderBufferDirect(se,q,le,Y,w,y),w.onAfterRender(M,q,se,le,Y,y)}function Er(w,q,se){q.isScene!==!0&&(q=E);const le=J.get(w),Y=h.state.lights,y=h.state.shadowsArray,F=Y.state.version,X=be.getParameters(w,Y.state,y,q,se),H=be.getProgramCacheKey(X);let he=le.programs;le.environment=w.isMeshStandardMaterial?q.environment:null,le.fog=q.fog,le.envMap=(w.isMeshStandardMaterial?P:v).get(w.envMap||le.environment),le.envMapRotation=le.environment!==null&&w.envMap===null?q.environmentRotation:w.envMapRotation,he===void 0&&(w.addEventListener("dispose",qe),he=new Map,le.programs=he);let ge=he.get(H);if(ge!==void 0){if(le.currentProgram===ge&&le.lightsStateVersion===F)return lo(w,X),ge}else X.uniforms=be.getUniforms(w),w.onBeforeCompile(X,M),ge=be.acquireProgram(X,H),he.set(H,ge),le.uniforms=X.uniforms;const ve=le.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ve.clippingPlanes=Ee.uniform),lo(w,X),le.needsLights=ka(w),le.lightsStateVersion=F,le.needsLights&&(ve.ambientLightColor.value=Y.state.ambient,ve.lightProbe.value=Y.state.probe,ve.directionalLights.value=Y.state.directional,ve.directionalLightShadows.value=Y.state.directionalShadow,ve.spotLights.value=Y.state.spot,ve.spotLightShadows.value=Y.state.spotShadow,ve.rectAreaLights.value=Y.state.rectArea,ve.ltc_1.value=Y.state.rectAreaLTC1,ve.ltc_2.value=Y.state.rectAreaLTC2,ve.pointLights.value=Y.state.point,ve.pointLightShadows.value=Y.state.pointShadow,ve.hemisphereLights.value=Y.state.hemi,ve.directionalShadowMap.value=Y.state.directionalShadowMap,ve.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ve.spotShadowMap.value=Y.state.spotShadowMap,ve.spotLightMatrix.value=Y.state.spotLightMatrix,ve.spotLightMap.value=Y.state.spotLightMap,ve.pointShadowMap.value=Y.state.pointShadowMap,ve.pointShadowMatrix.value=Y.state.pointShadowMatrix),le.currentProgram=ge,le.uniformsList=null,ge}function ao(w){if(w.uniformsList===null){const q=w.currentProgram.getUniforms();w.uniformsList=jo.seqWithValue(q.seq,w.uniforms)}return w.uniformsList}function lo(w,q){const se=J.get(w);se.outputColorSpace=q.outputColorSpace,se.batching=q.batching,se.batchingColor=q.batchingColor,se.instancing=q.instancing,se.instancingColor=q.instancingColor,se.instancingMorph=q.instancingMorph,se.skinning=q.skinning,se.morphTargets=q.morphTargets,se.morphNormals=q.morphNormals,se.morphColors=q.morphColors,se.morphTargetsCount=q.morphTargetsCount,se.numClippingPlanes=q.numClippingPlanes,se.numIntersection=q.numClipIntersection,se.vertexAlphas=q.vertexAlphas,se.vertexTangents=q.vertexTangents,se.toneMapping=q.toneMapping}function co(w,q,se,le,Y){q.isScene!==!0&&(q=E),T.resetTextureUnits();const y=q.fog,F=le.isMeshStandardMaterial?q.environment:null,X=U===null?M.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ls,H=(le.isMeshStandardMaterial?P:v).get(le.envMap||F),he=le.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,ge=!!se.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),ve=!!se.morphAttributes.position,Ce=!!se.morphAttributes.normal,Ne=!!se.morphAttributes.color;let Xe=ki;le.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Xe=M.toneMapping);const ut=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,$e=ut!==void 0?ut.length:0,Ie=J.get(le),xt=h.state.lights;if(ue===!0&&(xe===!0||w!==x)){const gn=w===x&&le.id===S;Ee.setState(le,w,gn)}let nt=!1;le.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==xt.state.version||Ie.outputColorSpace!==X||Y.isBatchedMesh&&Ie.batching===!1||!Y.isBatchedMesh&&Ie.batching===!0||Y.isBatchedMesh&&Ie.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Ie.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Ie.instancing===!1||!Y.isInstancedMesh&&Ie.instancing===!0||Y.isSkinnedMesh&&Ie.skinning===!1||!Y.isSkinnedMesh&&Ie.skinning===!0||Y.isInstancedMesh&&Ie.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ie.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ie.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ie.instancingMorph===!1&&Y.morphTexture!==null||Ie.envMap!==H||le.fog===!0&&Ie.fog!==y||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==Ee.numPlanes||Ie.numIntersection!==Ee.numIntersection)||Ie.vertexAlphas!==he||Ie.vertexTangents!==ge||Ie.morphTargets!==ve||Ie.morphNormals!==Ce||Ie.morphColors!==Ne||Ie.toneMapping!==Xe||Ie.morphTargetsCount!==$e)&&(nt=!0):(nt=!0,Ie.__version=le.version);let yn=Ie.currentProgram;nt===!0&&(yn=Er(le,q,Y));let br=!1,an=!1,hs=!1;const St=yn.getUniforms(),Bn=Ie.uniforms;if(ae.useProgram(yn.program)&&(br=!0,an=!0,hs=!0),le.id!==S&&(S=le.id,an=!0),br||x!==w){ae.buffers.depth.getReversed()?(_e.copy(w.projectionMatrix),Yv(_e),$v(_e),St.setValue(R,"projectionMatrix",_e)):St.setValue(R,"projectionMatrix",w.projectionMatrix),St.setValue(R,"viewMatrix",w.matrixWorldInverse);const bi=St.map.cameraPosition;bi!==void 0&&bi.setValue(R,we.setFromMatrixPosition(w.matrixWorld)),de.logarithmicDepthBuffer&&St.setValue(R,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&St.setValue(R,"isOrthographic",w.isOrthographicCamera===!0),x!==w&&(x=w,an=!0,hs=!0)}if(Y.isSkinnedMesh){St.setOptional(R,Y,"bindMatrix"),St.setOptional(R,Y,"bindMatrixInverse");const gn=Y.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),St.setValue(R,"boneTexture",gn.boneTexture,T))}Y.isBatchedMesh&&(St.setOptional(R,Y,"batchingTexture"),St.setValue(R,"batchingTexture",Y._matricesTexture,T),St.setOptional(R,Y,"batchingIdTexture"),St.setValue(R,"batchingIdTexture",Y._indirectTexture,T),St.setOptional(R,Y,"batchingColorTexture"),Y._colorsTexture!==null&&St.setValue(R,"batchingColorTexture",Y._colorsTexture,T));const ps=se.morphAttributes;if((ps.position!==void 0||ps.normal!==void 0||ps.color!==void 0)&&Oe.update(Y,se,yn),(an||Ie.receiveShadow!==Y.receiveShadow)&&(Ie.receiveShadow=Y.receiveShadow,St.setValue(R,"receiveShadow",Y.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(Bn.envMap.value=H,Bn.flipEnvMap.value=H.isCubeTexture&&H.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&q.environment!==null&&(Bn.envMapIntensity.value=q.environmentIntensity),an&&(St.setValue(R,"toneMappingExposure",M.toneMappingExposure),Ie.needsLights&&za(Bn,hs),y&&le.fog===!0&&Me.refreshFogUniforms(Bn,y),Me.refreshMaterialUniforms(Bn,le,W,te,h.state.transmissionRenderTarget[w.id]),jo.upload(R,ao(Ie),Bn,T)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(jo.upload(R,ao(Ie),Bn,T),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&St.setValue(R,"center",Y.center),St.setValue(R,"modelViewMatrix",Y.modelViewMatrix),St.setValue(R,"normalMatrix",Y.normalMatrix),St.setValue(R,"modelMatrix",Y.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){const gn=le.uniformsGroups;for(let bi=0,Ti=gn.length;bi<Ti;bi++){const xu=gn[bi];V.update(xu,yn),V.bind(xu,yn)}}return yn}function za(w,q){w.ambientLightColor.needsUpdate=q,w.lightProbe.needsUpdate=q,w.directionalLights.needsUpdate=q,w.directionalLightShadows.needsUpdate=q,w.pointLights.needsUpdate=q,w.pointLightShadows.needsUpdate=q,w.spotLights.needsUpdate=q,w.spotLightShadows.needsUpdate=q,w.rectAreaLights.needsUpdate=q,w.hemisphereLights.needsUpdate=q}function ka(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(w,q,se){J.get(w.texture).__webglTexture=q,J.get(w.depthTexture).__webglTexture=se;const le=J.get(w);le.__hasExternalTextures=!0,le.__autoAllocateDepthBuffer=se===void 0,le.__autoAllocateDepthBuffer||j.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,q){const se=J.get(w);se.__webglFramebuffer=q,se.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(w,q=0,se=0){U=w,L=q,A=se;let le=!0,Y=null,y=!1,F=!1;if(w){const H=J.get(w);if(H.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(R.FRAMEBUFFER,null),le=!1;else if(H.__webglFramebuffer===void 0)T.setupRenderTarget(w);else if(H.__hasExternalTextures)T.rebindTextures(w,J.get(w.texture).__webglTexture,J.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const ve=w.depthTexture;if(H.__boundDepthTexture!==ve){if(ve!==null&&J.has(ve)&&(w.width!==ve.image.width||w.height!==ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(w)}}const he=w.texture;(he.isData3DTexture||he.isDataArrayTexture||he.isCompressedArrayTexture)&&(F=!0);const ge=J.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ge[q])?Y=ge[q][se]:Y=ge[q],y=!0):w.samples>0&&T.useMultisampledRTT(w)===!1?Y=J.get(w).__webglMultisampledFramebuffer:Array.isArray(ge)?Y=ge[se]:Y=ge,I.copy(w.viewport),N.copy(w.scissor),B=w.scissorTest}else I.copy(ce).multiplyScalar(W).floor(),N.copy(Q).multiplyScalar(W).floor(),B=ie;if(ae.bindFramebuffer(R.FRAMEBUFFER,Y)&&le&&ae.drawBuffers(w,Y),ae.viewport(I),ae.scissor(N),ae.setScissorTest(B),y){const H=J.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+q,H.__webglTexture,se)}else if(F){const H=J.get(w.texture),he=q||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,H.__webglTexture,se||0,he)}S=-1},this.readRenderTargetPixels=function(w,q,se,le,Y,y,F){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let X=J.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&F!==void 0&&(X=X[F]),X){ae.bindFramebuffer(R.FRAMEBUFFER,X);try{const H=w.texture,he=H.format,ge=H.type;if(!de.textureFormatReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!de.textureTypeReadable(ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=w.width-le&&se>=0&&se<=w.height-Y&&R.readPixels(q,se,le,Y,We.convert(he),We.convert(ge),y)}finally{const H=U!==null?J.get(U).__webglFramebuffer:null;ae.bindFramebuffer(R.FRAMEBUFFER,H)}}},this.readRenderTargetPixelsAsync=async function(w,q,se,le,Y,y,F){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let X=J.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&F!==void 0&&(X=X[F]),X){const H=w.texture,he=H.format,ge=H.type;if(!de.textureFormatReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!de.textureTypeReadable(ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=w.width-le&&se>=0&&se<=w.height-Y){ae.bindFramebuffer(R.FRAMEBUFFER,X);const ve=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ve),R.bufferData(R.PIXEL_PACK_BUFFER,y.byteLength,R.STREAM_READ),R.readPixels(q,se,le,Y,We.convert(he),We.convert(ge),0);const Ce=U!==null?J.get(U).__webglFramebuffer:null;ae.bindFramebuffer(R.FRAMEBUFFER,Ce);const Ne=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await qv(R,Ne,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ve),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,y),R.deleteBuffer(ve),R.deleteSync(Ne),y}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,q=null,se=0){w.isTexture!==!0&&(Ps("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,w=arguments[1]);const le=Math.pow(2,-se),Y=Math.floor(w.image.width*le),y=Math.floor(w.image.height*le),F=q!==null?q.x:0,X=q!==null?q.y:0;T.setTexture2D(w,0),R.copyTexSubImage2D(R.TEXTURE_2D,se,0,0,F,X,Y,y),ae.unbindTexture()},this.copyTextureToTexture=function(w,q,se=null,le=null,Y=0){w.isTexture!==!0&&(Ps("WebGLRenderer: copyTextureToTexture function signature has changed."),le=arguments[0]||null,w=arguments[1],q=arguments[2],Y=arguments[3]||0,se=null);let y,F,X,H,he,ge,ve,Ce,Ne;const Xe=w.isCompressedTexture?w.mipmaps[Y]:w.image;se!==null?(y=se.max.x-se.min.x,F=se.max.y-se.min.y,X=se.isBox3?se.max.z-se.min.z:1,H=se.min.x,he=se.min.y,ge=se.isBox3?se.min.z:0):(y=Xe.width,F=Xe.height,X=Xe.depth||1,H=0,he=0,ge=0),le!==null?(ve=le.x,Ce=le.y,Ne=le.z):(ve=0,Ce=0,Ne=0);const ut=We.convert(q.format),$e=We.convert(q.type);let Ie;q.isData3DTexture?(T.setTexture3D(q,0),Ie=R.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(T.setTexture2DArray(q,0),Ie=R.TEXTURE_2D_ARRAY):(T.setTexture2D(q,0),Ie=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,q.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,q.unpackAlignment);const xt=R.getParameter(R.UNPACK_ROW_LENGTH),nt=R.getParameter(R.UNPACK_IMAGE_HEIGHT),yn=R.getParameter(R.UNPACK_SKIP_PIXELS),br=R.getParameter(R.UNPACK_SKIP_ROWS),an=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Xe.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Xe.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,H),R.pixelStorei(R.UNPACK_SKIP_ROWS,he),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ge);const hs=w.isDataArrayTexture||w.isData3DTexture,St=q.isDataArrayTexture||q.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const Bn=J.get(w),ps=J.get(q),gn=J.get(Bn.__renderTarget),bi=J.get(ps.__renderTarget);ae.bindFramebuffer(R.READ_FRAMEBUFFER,gn.__webglFramebuffer),ae.bindFramebuffer(R.DRAW_FRAMEBUFFER,bi.__webglFramebuffer);for(let Ti=0;Ti<X;Ti++)hs&&R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,J.get(w).__webglTexture,Y,ge+Ti),w.isDepthTexture?(St&&R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,J.get(q).__webglTexture,Y,Ne+Ti),R.blitFramebuffer(H,he,y,F,ve,Ce,y,F,R.DEPTH_BUFFER_BIT,R.NEAREST)):St?R.copyTexSubImage3D(Ie,Y,ve,Ce,Ne+Ti,H,he,y,F):R.copyTexSubImage2D(Ie,Y,ve,Ce,Ne+Ti,H,he,y,F);ae.bindFramebuffer(R.READ_FRAMEBUFFER,null),ae.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else St?w.isDataTexture||w.isData3DTexture?R.texSubImage3D(Ie,Y,ve,Ce,Ne,y,F,X,ut,$e,Xe.data):q.isCompressedArrayTexture?R.compressedTexSubImage3D(Ie,Y,ve,Ce,Ne,y,F,X,ut,Xe.data):R.texSubImage3D(Ie,Y,ve,Ce,Ne,y,F,X,ut,$e,Xe):w.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Y,ve,Ce,y,F,ut,$e,Xe.data):w.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Y,ve,Ce,Xe.width,Xe.height,ut,Xe.data):R.texSubImage2D(R.TEXTURE_2D,Y,ve,Ce,y,F,ut,$e,Xe);R.pixelStorei(R.UNPACK_ROW_LENGTH,xt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,nt),R.pixelStorei(R.UNPACK_SKIP_PIXELS,yn),R.pixelStorei(R.UNPACK_SKIP_ROWS,br),R.pixelStorei(R.UNPACK_SKIP_IMAGES,an),Y===0&&q.generateMipmaps&&R.generateMipmap(Ie),ae.unbindTexture()},this.copyTextureToTexture3D=function(w,q,se=null,le=null,Y=0){return w.isTexture!==!0&&(Ps("WebGLRenderer: copyTextureToTexture3D function signature has changed."),se=arguments[0]||null,le=arguments[1]||null,w=arguments[2],q=arguments[3],Y=arguments[4]||0),Ps('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,q,se,le,Y)},this.initRenderTarget=function(w){J.get(w).__webglFramebuffer===void 0&&T.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?T.setTextureCube(w,0):w.isData3DTexture?T.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?T.setTexture2DArray(w,0):T.setTexture2D(w,0),ae.unbindTexture()},this.resetState=function(){L=0,A=0,U=null,ae.reset(),et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}class du extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Zo extends en{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nu);var ry=Object.defineProperty,sy=(n,e,t)=>e in n?ry(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t,lt=(n,e,t)=>sy(n,typeof e!="symbol"?e+"":e,t);const Fi={none:{bg:"rgba(0,0,0,0)",headerBg:"rgba(18,18,42,0.65)",text:"#e8f2ff",textHeader:"#6a90b8",border:"#2a3a50",accent:"#40a0f0",rowAlt:"rgba(255,255,255,0.018)"},phosphor:{bg:"#060d06",headerBg:"#030703",text:"#33ff33",textHeader:"#00cc00",border:"#0a250a",accent:"#80ff80",rowAlt:"rgba(51,255,51,0.025)"},amber:{bg:"#0a0700",headerBg:"#060400",text:"#ffb000",textHeader:"#ffd000",border:"#2a1500",accent:"#ffd060",rowAlt:"rgba(255,176,0,0.025)"},paper:{bg:"rgba(0,0,0,0)",headerBg:"rgba(255,255,255,0.65)",text:"#222222",textHeader:"#158cba",border:"#bfc8d4",accent:"#158cba",rowAlt:"rgba(21,140,186,0.04)"}},gt=30,Fc=12,mp=10,Jo=14,gp=5;function ha(){return`${Fc}px system-ui, -apple-system, sans-serif`}function vp(n,e,t){const i=String(e??"");if(!i)return[""];const r=i.split(/\s+/).filter(Boolean);if(r.length===0)return[""];const s=[];let o="";for(const a of r){const l=o?o+" "+a:a;!o||n.measureText(l).width<=t?o=l:(s.push(o),o=a)}return o&&s.push(o),s.length?s:[""]}function oy(n,e){return Math.max(e,n*Jo+gp*2)}function hu(n,e){const t=new Array(e+1);t[0]=0;for(let i=0;i<e;i++)t[i+1]=t[i]+(n[i]??0);return t}function pa(n,e){if(e<=0)return 0;let t=0,i=n.length-1;for(;t<i;){const r=t+i+1>>1;n[r]<=e?t=r:i=r-1}return t}const _p=28;function ay(n,e){if(typeof e=="function")return e(n);const t=n.filter(r=>r!=null&&r!=="");if(e==="count")return t.length;const i=t.map(r=>Number(r)).filter(r=>!Number.isNaN(r));if(i.length===0)return null;switch(e){case"sum":return i.reduce((r,s)=>r+s,0);case"avg":return i.reduce((r,s)=>r+s,0)/i.length;case"min":return Math.min(...i);case"max":return Math.max(...i)}}function ly(n,e){const t=n.getContext("2d");if(!t)return;const i=e.dpr&&e.dpr>0?e.dpr:1;t.setTransform(i,0,0,i,0,0);const r=n.width/i,s=n.height/i,o=Fi[e.theme]??Fi.none,{cols:a,rows:l,pinnedRows:c,rowHeight:u,scrollY:f,scrollX:d,glow:p}=e;t.clearRect(0,0,r,s),t.fillStyle=o.bg,t.fillRect(0,0,r,s),t.save(),t.beginPath(),t.rect(0,0,r,s),t.clip();const g=c.length*u,_=e.aggregateRow?_p:0,m=s-gt-g-_;t.fillStyle=o.headerBg,t.fillRect(0,0,r,gt),t.textBaseline="middle",t.textAlign="left";let h=-d;for(let $=0;$<a.length;$++){const ce=a[$];if(h+ce.width<=0){h+=ce.width;continue}if(h>=r)break;const Q=!!e.colFilters[ce.colId],ie=e.sorts.findIndex(xe=>xe.colId===ce.colId),K=ie>=0,ue=(ce.colDef.headerName??ce.colId).toUpperCase();if(t.save(),t.beginPath(),t.rect(h,0,ce.width,gt),t.clip(),t.font=`bold ${mp}px system-ui, -apple-system, sans-serif`,t.fillStyle=Q?o.accent:o.textHeader,p?(t.shadowColor=o.textHeader,t.shadowBlur=10,t.fillText(ue,h+8,gt/2),t.shadowBlur=4,t.fillText(ue,h+8,gt/2),t.shadowBlur=0):t.fillText(ue,h+8,gt/2),K){const xe=t.measureText(ue).width;t.font="8px system-ui, -apple-system, sans-serif",t.fillStyle=o.accent;const _e=e.sorts[ie].dir==="asc"?"▲":"▼";t.fillText(e.sorts.length>1?`${_e}${ie+1}`:_e,h+8+xe+4,gt/2)}if(ce.colDef.filter&&(t.font="13px system-ui, -apple-system, sans-serif",t.fillStyle=Q?o.accent:o.textHeader,t.globalAlpha=Q?1:.38,t.fillText("⌕",h+ce.width-20-(e.columnMenu?os:0),gt/2),t.globalAlpha=1),e.columnMenu&&ce.width>os*2){t.fillStyle=o.textHeader,t.globalAlpha=.55;const xe=h+ce.width-13;for(const _e of[-4.5,0,4.5])t.beginPath(),t.arc(xe,gt/2+_e,1.5,0,Math.PI*2),t.fill();t.globalAlpha=1}t.restore(),t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(h+ce.width-.5,0),t.lineTo(h+ce.width-.5,gt),t.stroke(),h+=ce.width}t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(0,gt-.5),t.lineTo(r,gt-.5),t.stroke(),t.save(),t.beginPath(),t.rect(0,gt,r,m),t.clip();const C=e.rowHeights&&e.rowHeights.length===l.length?e.rowHeights:null,b=C?hu(C,l.length):null,M=$=>b?b[$]:$*u,O=$=>C?C[$]:u,L=b?pa(b,f):Math.max(0,Math.floor(f/u));let A;if(b)for(A=L;A<l.length&&M(A)<f+m;)A++;else A=Math.min(l.length,Math.ceil((f+m)/u));const U=e.selectionAnchorRow??e.selectedRow,S=e.selectionAnchorCol??e.selectedCol,x=e.selectedRow>=0&&U>=0?Math.min(e.selectedRow,U):-1,I=e.selectedRow>=0&&U>=0?Math.max(e.selectedRow,U):-1,N=e.selectedCol>=0&&S>=0?Math.min(e.selectedCol,S):-1,B=e.selectedCol>=0&&S>=0?Math.max(e.selectedCol,S):-1,Z=I>x||B>N;let ne=Number.POSITIVE_INFINITY,G=Number.NEGATIVE_INFINITY,te=Number.POSITIVE_INFINITY,W=Number.NEGATIVE_INFINITY;const ye=($,ce,Q,ie)=>{p?(t.shadowColor=ie,t.shadowBlur=12,t.fillText($,ce,Q),t.shadowBlur=6,t.fillText($,ce,Q),t.shadowBlur=2,t.fillText($,ce,Q),t.shadowBlur=0):t.fillText($,ce,Q)};for(let $=L;$<A;$++){const ce=l[$],Q=O($),ie=gt+M($)-f;$%2===1&&(t.fillStyle=o.rowAlt,t.fillRect(0,ie,r,Q));const K=$>=x&&$<=I;$===e.hoveredRow&&!K&&(t.fillStyle="rgba(255,255,255,0.045)",t.fillRect(0,ie,r,Q)),K&&!Z&&(t.fillStyle=Ll(o.accent,.1),t.fillRect(0,ie,r,Q)),t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(0,ie+Q-.5),t.lineTo(r,ie+Q-.5),t.stroke();let ue=-d;for(let xe=0;xe<a.length;xe++){const _e=a[xe];if(ue+_e.width<=0){ue+=_e.width;continue}if(ue>=r)break;const Fe=K&&xe>=N&&xe<=B;Fe&&Z&&(t.fillStyle=Ll(o.accent,.14),t.fillRect(ue,ie,_e.width,Q)),Fe&&(ue<ne&&(ne=ue),ue+_e.width>G&&(G=ue+_e.width),ie<te&&(te=ie),ie+Q>W&&(W=ie+Q));const we=e.getCellStyle(_e,ce),ke=we.color??o.text,E=we.textAlign??"left",D=e.formatCell(_e,ce);if(t.save(),t.beginPath(),t.rect(ue+1,ie,_e.width-2,Q),t.clip(),t.font=ha(),t.fillStyle=ke,t.textBaseline="middle",_e.colDef.wrap){t.textAlign="left";const z=vp(t,D,Math.max(20,_e.width-16));let R=ie+gp+Jo/2;for(const oe of z){if(R-Jo/2>=ie+Q)break;ye(oe,ue+8,R,ke),R+=Jo}}else{const z=E==="right"?ue+_e.width-8:ue+8;t.textAlign=E==="right"?"right":"left",ye(D,z,ie+Q/2,ke)}t.restore(),$===e.selectedRow&&xe===e.selectedCol&&(t.strokeStyle=o.accent,t.lineWidth=2,t.strokeRect(ue+1.5,ie+1.5,_e.width-3,Q-3)),t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(ue+_e.width-.5,ie),t.lineTo(ue+_e.width-.5,ie+Q),t.stroke(),ue+=_e.width}}if(Z&&ne<G&&te<W&&(t.strokeStyle=o.accent,t.lineWidth=2,t.strokeRect(ne+.5,te+.5,G-ne-1,W-te-1)),t.restore(),c.length>0){const $=s-g-_;t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(0,$-.5),t.lineTo(r,$-.5),t.stroke();for(let ce=0;ce<c.length;ce++){const Q=c[ce],ie=$+ce*u;t.fillStyle="rgba(0,0,0,0.35)",t.fillRect(0,ie,r,u);let K=-d;for(let ue=0;ue<a.length;ue++){const xe=a[ue];if(K+xe.width<=0){K+=xe.width;continue}if(K>=r)break;const _e=e.getCellStyle(xe,Q),Fe=_e.color??o.text,we=_e.textAlign??"left",ke=e.formatCell(xe,Q);t.save(),t.beginPath(),t.rect(K+1,ie,xe.width-2,u),t.clip(),t.font=`bold ${Fc}px system-ui, -apple-system, sans-serif`,t.fillStyle=Fe,t.textBaseline="middle",we==="right"?(t.textAlign="right",t.fillText(ke,K+xe.width-8,ie+u/2)):(t.textAlign="left",t.fillText(ke,K+8,ie+u/2)),t.restore(),t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(K+xe.width-.5,ie),t.lineTo(K+xe.width-.5,ie+u),t.stroke(),K+=xe.width}t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(0,ie+u-.5),t.lineTo(r,ie+u-.5),t.stroke()}}if(e.aggregateRow){const $=s-_;t.fillStyle=Ll(o.accent,.1),t.fillRect(0,$,r,_),t.strokeStyle=o.accent,t.lineWidth=1.5,t.beginPath(),t.moveTo(0,$-.5),t.lineTo(r,$-.5),t.stroke();let ce=-d;for(let Q=0;Q<a.length;Q++){const ie=a[Q];if(ce+ie.width<=0){ce+=ie.width;continue}if(ce>=r)break;const K=e.getCellStyle(ie,e.aggregateRow).textAlign??"left",ue=e.aggregateRow[ie.colId]??"";t.save(),t.beginPath(),t.rect(ce+1,$,ie.width-2,_),t.clip(),t.font=`bold ${Fc}px system-ui, -apple-system, sans-serif`,t.fillStyle=o.accent,t.textBaseline="middle",p&&(t.shadowColor=o.accent,t.shadowBlur=8),K==="right"?(t.textAlign="right",t.fillText(ue,ce+ie.width-8,$+_/2)):(t.textAlign="left",t.fillText(ue,ce+8,$+_/2)),t.shadowBlur=0,t.restore(),t.strokeStyle=o.border,t.lineWidth=1,t.beginPath(),t.moveTo(ce+ie.width-.5,$),t.lineTo(ce+ie.width-.5,$+_),t.stroke(),ce+=ie.width}}t.restore()}function Ll(n,e){if(n.startsWith("rgba")||n.startsWith("rgb"))return n.replace(/[\d.]+\)$/,`${e})`);const t=parseInt(n.slice(1,3),16),i=parseInt(n.slice(3,5),16),r=parseInt(n.slice(5,7),16);return`rgba(${t},${i},${r},${e})`}const zo=190,Dl=34;function cy(n,e,t){const i=Math.max(4,Math.min(e,n-zo-4)),r=gt+6,s=t?26:0;return{box:{x:i,y:r,w:zo,h:Dl},input:{x:i+9,y:r+5,w:zo-18-s,h:Dl-10},clear:t?{x:i+zo-28,y:r,w:28,h:Dl}:null}}const Il=(n,e,t,i=0)=>n>=t.x-i&&n<=t.x+t.w+i&&e>=t.y&&e<=t.y+t.h;function ko(n,e,t,i=1){return t.clear&&Il(n,e,t.clear,4*(i-1))?"clear":Il(n,e,t.input)?"input":Il(n,e,t.box)?"inside":"outside"}function uy(n,e,t,i,r){const{box:s,input:o,clear:a}=e;n.save(),n.fillStyle="rgba(8,12,22,0.94)",n.strokeStyle=r.accent,n.lineWidth=1,n.beginPath(),n.roundRect(s.x+.5,s.y+.5,s.w-1,s.h-1,4),n.fill(),n.stroke(),n.fillStyle="rgba(255,255,255,0.05)",n.beginPath(),n.roundRect(o.x,o.y,o.w,o.h,3),n.fill(),n.beginPath(),n.rect(o.x,o.y,o.w,o.h),n.clip(),n.font=ha(),n.textBaseline="middle";const l=o.y+o.h/2+1,c=5;if(t){n.fillStyle=r.text;const u=n.measureText(t).width,f=u>o.w-2*c-2?o.x+o.w-c-2-u:o.x+c;n.fillText(t,f,l),i&&(n.fillStyle=r.accent,n.fillRect(Math.min(f+u+1,o.x+o.w-c),o.y+4,1.5,o.h-8))}else n.fillStyle=r.textHeader,n.fillText("Filter…",o.x+c,l),i&&(n.fillStyle=r.accent,n.fillRect(o.x+c,o.y+4,1.5,o.h-8));n.restore(),a&&(n.save(),n.font=ha(),n.textBaseline="middle",n.textAlign="center",n.fillStyle=r.textHeader,n.fillText("✕",a.x+a.w/2,a.y+a.h/2+1),n.restore())}function fy(n,e,t){const i=n-.5,r=e-.5,s=Math.abs(t),o=(i*i+r*r)*s;if(t<0){const c=.5*s,u=1/(1-2*(.5*(1+c)*c)),f=(i+i*(1+o)*o*-1)*u,d=(r+r*(1+o)*o*-1)*u;return[.5+f,.5+d]}const a=i*(1+o)*o,l=r*(1+o)*o;return[n+a,e+l]}function dy(n,e,t,i,r,s=t,o=i){const a=n/t,l=1-e/i,[c,u]=fy(a,l,r);return c<0||c>1||u<0||u>1?[-1,-1]:[c*s,(1-u)*o]}function or(n,e){let t=0;for(let i=0;i<n;i++)t+=e[i].width;return t}const os=18;function id(n,e,t,i=1,r=0){const s=e+t-r*i;return n>=s-24*i&&n<s}function rd(n,e,t,i=1){const r=e+t;return t>os*2&&n>=r-os*i&&n<r-6*i}function hy(n,e,t,i,r,s){const o=t.findIndex(g=>g.colId===r.colId);if(o<0)return;const a=t[o],l=or(o,t)-i;n.save(),n.beginPath(),n.rect(0,0,e,gt+40),n.clip(),n.globalAlpha=.45,n.fillStyle="#000",n.fillRect(l,0,a.width,gt),n.globalAlpha=1;const c=Math.min(Math.max(a.width,90),180),u=Math.max(0,Math.min(e-c,r.x-i-c/2)),f=r.hide?2:4,d=r.hide?"#e5484d":s.accent;n.globalAlpha=.92,n.fillStyle=s.headerBg,n.fillRect(u,f,c,gt-6),n.globalAlpha=1,n.strokeStyle=d,n.lineWidth=1.5,n.strokeRect(u+.5,f+.5,c-1,gt-7),n.font=`bold ${mp}px system-ui, -apple-system, sans-serif`,n.textBaseline="middle",n.textAlign="left",n.fillStyle=d;const p=r.hide?"✕ HIDE":(a.colDef.headerName??a.colId).toUpperCase();if(n.fillText(p,u+8,f+(gt-6)/2),!r.hide&&r.dropX!==null){const g=Math.max(1,Math.min(e-1,r.dropX-i));n.strokeStyle=s.accent,n.lineWidth=2.5,n.beginPath(),n.moveTo(g,1),n.lineTo(g,gt+30),n.stroke()}n.restore()}function sd(n,e,t,i=1){const r=e+t;return n>=r-6*i&&n<=r+1*i}function py(n,e,t,i,r,s,o,a,l,c=!1,u){const f=n+l;let d=-1,p=0;for(let C=0;C<t.length;C++){if(f>=p&&f<p+t[C].width){d=C;break}p+=t[C].width}if(e<gt)return{area:"header",colIdx:d,rowIdx:-1};const g=c?_p:0;if(g>0&&e>=o-g)return{area:"agg",colIdx:d,rowIdx:-1};const _=a*r;if(_>0&&e>=o-_-g){const C=Math.floor((e-(o-_-g))/r);return{area:"pinned",colIdx:d,rowIdx:C}}const m=e-gt+s,h=u&&u.length===i?pa(hu(u,i),m):Math.floor(m/r);return h>=0&&h<i?{area:"body",colIdx:d,rowIdx:h}:{area:"none",colIdx:-1,rowIdx:-1}}function ma(n){return n/45*.55}function my(n){const e=Math.abs(ma(n));if(e===0)return 1;if(n<0){const i=.5*e;return 1/(1-2*(.5*(1+i)*i))}const t=.25*e;return 1+2*(.5*(1+t)*t)}const gy=500,xp=gy/2,Oc=1.6,vy=`
  uniform vec2  uMouseUV;    // mouse position in UV space; (-999,-999) = lens off
  uniform float uLensR;      // lens radius in aspect-corrected units (0 = disabled)
  uniform float uLensZoom;   // lens magnification factor (~1.6)
  uniform vec3  uLensTint;   // ring tint (phosphor accent)
  uniform float uAspect;     // canvas W / H — needed to draw a circular lens
`,_y=`
  // Pull sample position toward mouse when within lens radius — compresses
  // the sampled region so it displays magnified. Distance is computed in
  // aspect-corrected space (x scaled by W/H) so the lens is circular in
  // pixels regardless of canvas proportions; the inverse aspect scale is
  // applied when reconstructing the sample UV.
  //
  // Magnification is FLAT across the inner ~88% of the lens, then tapers
  // through the outer rim — just enough taper to read as a real glass curl
  // at the edge without becoming a fish-eye orb. The inner-flat percentage
  // (smoothstep first arg) controls how much "magnifier" vs "convex" the
  // lens reads as: smaller number = more orb-like.
  vec2 applyLens(vec2 uv) {
    if (uLensR <= 0.0) return uv;
    vec2  d    = (uv - uMouseUV) * vec2(uAspect, 1.0);
    float dist = length(d);
    if (dist >= uLensR) return uv;
    float t    = dist / uLensR;
    float zoom = mix(uLensZoom, 1.0, smoothstep(0.88, 1.0, t));
    vec2  newD = (d / zoom) * vec2(1.0 / uAspect, 1.0);
    return uMouseUV + newD;
  }
`,xy=`
    // Lens ring — visually masks the magnification seam at the rim.
    if (uLensR > 0.0) {
      vec2  rd       = (vUv - uMouseUV) * vec2(uAspect, 1.0);
      float ringDist = abs(length(rd) - uLensR);
      float ring     = 1.0 - smoothstep(0.002, 0.012, ringDist);
      color.rgb     += uLensTint * ring * 0.32;
    }
`;function Sy(){return{uMouseUV:{value:new ht(-999,-999)},uLensR:{value:0},uLensZoom:{value:Oc},uLensTint:{value:new ft(7268263)},uAspect:{value:1}}}const Yn={x:-999,y:-999};function My(n,e,t,i,r){const s=e&&t.x!==-999;n.uniforms.uMouseUV.value.set(t.x,t.y),n.uniforms.uLensR.value=s&&r>0?xp/r:0,n.uniforms.uAspect.value=r>0?i/r:1}function pu(n,e){const t=e.getBoundingClientRect();return{x:(n.clientX-t.left)/t.width,y:1-(n.clientY-t.top)/t.height}}const yy=`
  varying vec2 vUv;
  void main() {
    vUv         = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,Ey=`
  varying vec2 vUv;
  void main() {
    vUv         = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,by=`
  uniform sampler2D uTex;
  uniform float     uStrength;
  uniform float     uScanlines;
  uniform float     uVignette;
  ${vy}

  varying vec2 vUv;

  vec2 barrel(vec2 uv) {
    vec2  cc   = uv - 0.5;
    float as   = abs(uStrength);
    float dist = dot(cc, cc) * as;
    vec2  m    = cc + cc * (1.0 + dist) * dist * sign(uStrength);
    if (uStrength < 0.0) {
      float cd = 0.5 * as;
      float cp = 0.5 * (1.0 + cd) * cd;
      m /= (1.0 - 2.0 * cp);
    }
    return vec2(0.5) + m;
  }

  ${_y}

  void main() {
    vec2 lensUV = applyLens(vUv);
    vec2 uv     = barrel(lensUV);
    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
      gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
      return;
    }
    vec4 color = texture2D(uTex, uv);
    if (uScanlines > 0.5 && mod(gl_FragCoord.y, 2.0) < 1.0) color.rgb *= 0.87;
    if (uVignette > 0.5) {
      vec2  vc   = uv - 0.5;
      float vign = 1.0 - dot(vc, vc) * 0.6;
      color.rgb  *= clamp(vign, 0.0, 1.0);
    }
    ${xy}
    gl_FragColor = color;
  }
`;function Ty(n,e,t){const i=n-.5,r=e-.5,s=Math.abs(t),o=(i*i+r*r)*s,a=(1+o)*o*Math.sign(t);let l=i+i*a,c=r+r*a;if(t<0){const u=.5*s,f=.5*(1+u)*u;l/=1-2*f,c/=1-2*f}return{x:.5+l,y:.5+c}}function wy(n,e,t,i,r,s){if(!i||t.x===Yn.x||s<=0)return{x:n,y:e};const o=r/s,a=xp/s,l=(n-t.x)*o,c=e-t.y,u=Math.hypot(l,c);if(u>=a)return{x:n,y:e};const f=u/a,d=Math.min(Math.max((f-.88)/(1-.88),0),1),p=d*d*(3-2*d),g=Oc+(1-Oc)*p;return{x:t.x+l/g/o,y:t.y+c/g}}class mu{constructor(e){lt(this,"canvas"),lt(this,"material"),lt(this,"mode"),lt(this,"dpr",1),lt(this,"logicalW",0),lt(this,"logicalH",0),lt(this,"screenW",0),lt(this,"screenH",0),lt(this,"texture"),lt(this,"painter"),lt(this,"maxDpr"),lt(this,"look",{curvature:0,scanlines:!0,vignette:!0,magnify:!1}),lt(this,"mouse",{x:Yn.x,y:Yn.y}),lt(this,"anisotropy",1),this.painter=e.paint,this.mode=e.mode??"screen",this.maxDpr=e.maxDpr??2,this.canvas=document.createElement("canvas"),this.texture=this.makeTexture(),this.material=new yi({uniforms:{uTex:{value:this.texture},uStrength:{value:0},uScanlines:{value:1},uVignette:{value:1},...Sy()},vertexShader:this.mode==="world"?Ey:yy,fragmentShader:by,transparent:!0,side:this.mode==="world"?qn:xi})}setAnisotropy(e){this.anisotropy=Math.max(1,e),this.texture.anisotropy=this.anisotropy,this.texture.needsUpdate=!0}makeTexture(){const e=new Zo(this.canvas);return e.magFilter=xn,this.mode==="world"?(e.generateMipmaps=!0,e.minFilter=Ni,e.anisotropy=this.anisotropy):e.minFilter=xn,e}resize(e,t,i=window.devicePixelRatio||1){if(!e||!t)return!1;const r=Math.min(i,this.maxDpr),s=Math.round(e*r),o=Math.round(t*r);return this.canvas.width===s&&this.canvas.height===o&&this.dpr===r?!1:(this.dpr=r,this.logicalW=e,this.logicalH=t,this.canvas.width=s,this.canvas.height=o,this.texture.dispose(),this.texture=this.makeTexture(),this.material.uniforms.uTex.value=this.texture,!0)}setLook(e){this.look={...this.look,...e}}setScreenSize(e,t){this.screenW=e,this.screenH=t}setLens(e){this.mouse.x=e?e.x:Yn.x,this.mouse.y=e?e.y:Yn.y}syncUniforms(){const e=this.material.uniforms;e.uStrength.value=ma(this.look.curvature),e.uScanlines.value=this.look.scanlines?1:0,e.uVignette.value=this.look.vignette?1:0,My(this.material,this.look.magnify,this.mouse,this.screenW||this.logicalW||this.canvas.width,this.screenH||this.logicalH||this.canvas.height)}paint(e){this.canvas.width&&(this.painter(this.canvas,{dpr:this.dpr,glow:e}),this.texture.needsUpdate=!0)}paintOnly(e){this.canvas.width&&this.painter(this.canvas,{dpr:this.dpr,glow:e})}contentPoint(e,t){const i=wy(e,t,this.mouse,this.look.magnify,this.screenW||this.logicalW,this.screenH||this.logicalH),r=Ty(i.x,i.y,ma(this.look.curvature));return r.x<0||r.x>1||r.y<0||r.y>1?null:{x:r.x*this.logicalW,y:(1-r.y)*this.logicalH}}dispose(){this.texture.dispose(),this.material.dispose()}}const Ay=600;function Ry(n){const e=Ad(!0);return e.run(()=>Cy(n,e))}function Cy(n,e){var t,i;const{emit:r,host:s}=n,o=ze(((t=n.rowData)==null?void 0:t.call(n))??[]),a=ze(((i=n.pinnedBottomRowData)==null?void 0:i.call(n))??[]),l=ze(""),c=ze([]),u=qr({}),f=qr({}),d=qr(new Set),p=ze([]),g=ze(0),_=ze(0),m=ze(0),h=ze(0),C=ze(0),b=ze(0),M=ze(0),O=ze(-1),L=ze(null),A=ze(null),U=ze(null),S=ze(""),x=ze(0);let I=null;const N=ze(!0);let B=null;Qe(U,y=>{var F;B&&(clearInterval(B),B=null),y?(N.value=!0,B=setInterval(()=>{N.value=!N.value,s.redraw()},530),hn(()=>{var X;return(X=s.focusFilterInput)==null?void 0:X.call(s)})):(I=null,(F=s.blurFilterInput)==null||F.call(s)),s.redraw()});function Z(y){return y.colId??y.field??(y.headerName?y.headerName.toLowerCase().replace(/\s+/g,"_"):void 0)??`col_${Math.random().toString(36).slice(2,7)}`}function ne(){const y=n.columnDefs().map(Z),F=p.value.filter(X=>y.includes(X));return[...F,...y.filter(X=>!F.includes(X))]}const G=it(()=>{var y;const F=((y=n.defaultColDef)==null?void 0:y.call(n))??{},X=new Map(n.columnDefs().map(H=>[Z(H),H]));return ne().filter(H=>!d.has(H)).map(H=>{const he={...F,...X.get(H)};return{colId:H,colDef:he,width:f[H]??he.width??100}})}),te=it(()=>{var y;const F=((y=n.defaultColDef)==null?void 0:y.call(n))??{},X=new Map(n.columnDefs().map(H=>[Z(H),H]));return ne().filter(H=>d.has(H)).map(H=>({colId:H,label:{...F,...X.get(H)}.headerName??H}))});function W(){M.value=Math.max(0,Math.min(K.value,M.value));const y=ie.value.length;L.value&&L.value.col>=y&&(L.value={row:L.value.row,col:Math.max(0,y-1)}),A.value&&A.value.col>=y&&(A.value={row:A.value.row,col:Math.max(0,y-1)}),s.redraw()}function ye(y,F){const X=ne();if(!X.includes(y)||y===F)return!1;const H=X.filter(ge=>ge!==y);let he=F?H.indexOf(F):-1;if(he<0){let ge=-1;H.forEach((ve,Ce)=>{d.has(ve)||(ge=Ce)}),he=ge+1}return H.splice(he,0,y),H.join("\0")===X.join("\0")?!1:(p.value=H,r("column-moved"),W(),!0)}function $(y){return d.has(y)||G.value.length<=1||!G.value.some(F=>F.colId===y)?!1:(d.add(y),U.value===y&&(U.value=null),r("column-visible-changed"),W(),!0)}function ce(y){return d.has(y)?(d.delete(y),r("column-visible-changed"),W(),!0):!1}function Q(){return d.size?(d.clear(),r("column-visible-changed"),W(),!0):!1}const ie=it(()=>{const y=_.value;if(!y)return G.value;const F=G.value.reduce((he,ge)=>he+ge.width,0);if(!F||F>=y)return G.value;const X=y/F;let H=0;return G.value.map((he,ge)=>{const ve=ge===G.value.length-1?y-H:Math.max(8,Math.round(he.width*X));return H+=ve,{...he,width:ve}})}),K=it(()=>{const y=ie.value.reduce((F,X)=>F+X.width,0);return Math.max(0,y-_.value)});function ue(y,F){if(F.colDef.valueGetter)return F.colDef.valueGetter({data:y,colDef:F.colDef});if(F.colDef.field)return y[F.colDef.field]}function xe(y,F){const X=ue(F,y);return y.colDef.valueFormatter?y.colDef.valueFormatter({value:X,data:F,colDef:y.colDef})??"":y.colDef.cellRenderer?(y.colDef.cellRenderer({value:X,data:F,colDef:y.colDef})??"").replace(/<[^>]+>/g,""):X==null?"":String(X)}function _e(y,F){return y.colDef.cellStyle?typeof y.colDef.cellStyle=="function"?y.colDef.cellStyle({value:ue(F,y),data:F,colDef:y.colDef})??{}:y.colDef.cellStyle:{}}function Fe(){return n.columnDefs().map((y,F)=>({d:y,i:F})).filter(({d:y})=>y.sort).sort((y,F)=>(y.d.sortIndex??y.i)-(F.d.sortIndex??F.i)).map(({d:y})=>({colId:Z(y),dir:y.sort}))}const we=it(()=>{g.value;let y=o.value;const F=l.value.trim().toLowerCase();F&&(y=y.filter(H=>G.value.some(he=>String(ue(H,he)??"").toLowerCase().includes(F))));for(const[H,he]of Object.entries(u)){if(!he)continue;const ge=G.value.find(ve=>ve.colId===H);if(ge)if(he.startsWith("__eq__")){const ve=he.slice(6).toLowerCase();y=y.filter(Ce=>String(ue(Ce,ge)??"").toLowerCase()===ve)}else{const ve=he.toLowerCase();y=y.filter(Ce=>String(ue(Ce,ge)??"").toLowerCase().includes(ve))}}const X=c.value.map(({colId:H,dir:he})=>({col:G.value.find(ge=>ge.colId===H),dir:he})).filter(H=>!!H.col);return X.length&&(y=[...y].sort((H,he)=>{for(const{col:ge,dir:ve}of X){const Ce=ue(H,ge),Ne=ue(he,ge);let Xe=0;if(ge.colDef.comparator?Xe=ge.colDef.comparator(Ce,Ne):typeof Ce=="number"&&typeof Ne=="number"?Xe=Ce-Ne:Xe=String(Ce??"").localeCompare(String(Ne??""),void 0,{numeric:!0}),Xe)return ve==="asc"?Xe:-Xe}return 0})),y});let ke=null;function E(){if(typeof document>"u")return null;ke||(ke=document.createElement("canvas"));const y=ke.getContext("2d");return y&&(y.font=ha()),y}const D=it(()=>ie.value.some(y=>y.colDef.wrap)),z=it(()=>{if(!D.value)return null;const y=E();if(!y)return null;const F=ie.value.filter(H=>H.colDef.wrap),X=n.rowHeight();return we.value.map(H=>{let he=1;for(const ge of F){const ve=vp(y,xe(ge,H),Math.max(20,ge.width-16));ve.length>he&&(he=ve.length)}return oy(he,X)})}),R=it(()=>z.value?hu(z.value,we.value.length):null),oe=it(()=>R.value?R.value[we.value.length]:we.value.length*n.rowHeight()),j=it(()=>{const y=a.value.length*n.rowHeight();return Math.max(0,m.value-gt-y)}),de=it(()=>Math.max(0,oe.value-j.value)),ae=it(()=>Math.max(1,Math.floor(j.value/n.rowHeight()))),me=it(()=>{const y=we.value.length;if(y===0)return 0;const F=R.value?pa(R.value,b.value):Math.floor(b.value/n.rowHeight());return Math.min(y-1,F)}),J=it(()=>{const y=we.value.length;return y===0?0:R.value?Math.min(y-1,pa(R.value,b.value+j.value-1)):Math.min(y-1,me.value+ae.value-1)}),T=it(()=>{const y=G.value.filter(he=>he.colDef.aggFunc!=null);if(y.length===0)return null;const F=we.value,X={};for(const he of y){const ge=F.map(Ce=>ue(Ce,he)),ve=ay(ge,he.colDef.aggFunc);if(ve==null){X[he.colId]="";continue}X[he.colId]=he.colDef.aggValueFormatter?he.colDef.aggValueFormatter(ve):String(ve)}const H=y[0].colId;return X[H]===""&&(X[H]="Σ"),X});Qe(we,()=>{b.value=0,L.value=null}),Qe(K,()=>{M.value=Math.min(M.value,K.value)}),Qe(de,()=>{b.value=Math.min(b.value,de.value)}),Qe([we,()=>a.value,ie,b,O,L],()=>hn(()=>s.redraw())),Qe(L,y=>{if(!y)return;const F=we.value[y.row],X=ie.value[y.col];F&&X&&r("cell-selected",{data:F,row:y.row,col:y.col,colId:X.colId})});function v(y,F,X,H){h.value=X,C.value=H,_.value=y,m.value=F,M.value=Math.max(0,Math.min(K.value,M.value)),b.value=Math.max(0,Math.min(de.value,b.value))}function P(y){const F=R.value,X=F?F[y]:y*n.rowHeight(),H=F?F[y+1]:X+n.rowHeight();X<b.value?b.value=X:H>b.value+j.value&&(b.value=Math.min(de.value,H-j.value))}function k(y){var F;if(!_.value)return;let X=0;for(let ge=0;ge<y;ge++)X+=ie.value[ge].width;const H=((F=ie.value[y])==null?void 0:F.width)??0,he=X-M.value;he<0?M.value=Math.max(0,X):he+H>_.value&&(M.value=Math.min(K.value,X+H-_.value))}function ee(){b.value=Math.max(0,b.value-j.value),s.redraw()}function re(){b.value=Math.min(de.value,b.value+j.value),s.redraw()}const be=5;let Me=null;const Te=()=>{var y;return((y=n.columnMenu)==null?void 0:y.call(n))===!0},Ge=()=>Te()?os:0;function Ee(y,F){const X=Me,H=(y-X.sx)*X.scale,he=(F-X.sy)*X.scale;if(!X.active){if(Math.hypot(H,he)<be)return;X.active=!0,U.value=null}const ge=X.startCx+H,ve=X.startCy+he,Ce=ie.value,Ne=Ce.filter(Ie=>Ie.colId!==X.colId);let Xe=0;for(const Ie of Ne){const xt=Ce.indexOf(Ie);ge>or(xt,Ce)+Ie.width/2&&Xe++}const ut=Ne[Xe]??null;X.before=ut?ut.colId:null;const $e=ut?or(Ce.indexOf(ut),Ce):Ce.reduce((Ie,xt)=>Ie+xt.width,0);X.view={colId:X.colId,x:ge,hide:ve<-12,dropX:$e},s.redraw()}function Ae(){var y;const F=Me;Me=null,F&&(F.active&&(et=!0,setTimeout(()=>{et=!1},0),(y=F.view)!=null&&y.hide?$(F.colId):ye(F.colId,F.before)),s.redraw())}let Be=!1,Oe="",Re=0,je=0,We=1,et=!1,V=!1,Pe=0,pe=0,Se=0,Ue=0,De=!1;function qe(y,F,X=1){var H;Be=!0,Oe=y,Re=F,We=X,je=((H=ie.value.find(he=>he.colId===y))==null?void 0:H.width)??100,et=!1}function _t(y,F){V=!0,De=!1,Pe=y,pe=F,Se=M.value,Ue=b.value}function Dt(y,F){const X=Pe-y,H=pe-F;(Math.abs(X)>4||Math.abs(H)>4)&&(De=!0),M.value=Math.max(0,Math.min(K.value,Se+X)),b.value=Math.max(0,Math.min(de.value,Ue+H)),s.redraw()}function at(){V&&(De&&(et=!0),V=!1)}function on(y,F){if(Me){Ee(y,F);return}if(V){Dt(y,F);return}if(!Be)return;const X=_.value,H=Math.max(30,je+(y-Re)*We),he=G.value.filter(ve=>ve.colId!==Oe).reduce((ve,Ce)=>ve+Ce.width,0),ge=X-H;ge>10&&(f[Oe]=Math.max(10,Math.round(H*he/ge))),s.redraw()}function Mn(){Ae(),at(),Be&&(Be=!1,et=!0,r("column-resized"))}function Wi(y,F){return py(y,F,ie.value,we.value.length,n.rowHeight(),b.value,m.value,a.value.length,M.value,T.value!==null,z.value??void 0)}let Mr=0;function ei(y,F,X){U.value=null;const H=Date.now();if(y!==0){Mr=H,M.value=Math.max(0,Math.min(K.value,M.value+y)),s.redraw();return}if(X&&F!==0){Mr=H,M.value=Math.max(0,Math.min(K.value,M.value+F)),s.redraw();return}H-Mr<Ay||(b.value=Math.max(0,Math.min(de.value,b.value+F)),s.redraw())}function ds(y){if(y.cx<0)return O.value=-1,s.redraw(),null;if(U.value&&I){const H=ko(y.cx,y.cy,I,y.hitScale);if(H!=="outside")return O.value=-1,s.redraw(),H==="clear"?"pointer":"text"}const F=Wi(y.cx,y.cy);O.value=F.area==="body"?F.rowIdx:-1;let X;if(F.area==="header"&&F.colIdx>=0){const H=ie.value[F.colIdx],he=or(F.colIdx,ie.value),ge=y.cx+M.value;X=H&&sd(ge,he,H.width,y.hitScale)?"col-resize":"pointer"}else F.area==="body"?X="pointer":X="default";return s.redraw(),X}function ro(){O.value=-1,s.redraw()}function so(y,F,X){if(y.cx<0||U.value&&I&&ko(y.cx,y.cy,I,y.hitScale)!=="outside")return;if(y.cy>=gt){_t(F,X);return}const H=y.cx+M.value;for(let ge=0;ge<ie.value.length;ge++){const ve=ie.value[ge],Ce=or(ge,ie.value);if(ve.colDef.resizable!==!1&&sd(H,Ce,ve.width,y.hitScale)){qe(ve.colId,F,y.hitScale);return}}const he=Wi(y.cx,y.cy);if(he.area==="header"&&he.colIdx>=0){const ge=ie.value[he.colIdx],ve=or(he.colIdx,ie.value);!(ge.colDef.filter&&id(H,ve,ge.width,y.hitScale,Ge())||Te()&&rd(H,ve,ge.width,y.hitScale))&&ge.colDef.suppressMovable!==!0&&(Me={colId:ge.colId,startCx:H,startCy:y.cy,sx:F,sy:X,scale:y.hitScale,active:!1,view:null,before:null})}}function yr(y,F){var X,H,he,ge;const ve={stopPropagation:!1};if(et)return et=!1,ve;if(Be)return ve;if(y.cx<0)return U.value=null,ve;if(U.value&&I){const Ne=ko(y.cx,y.cy,I,y.hitScale);if(Ne==="clear")return co(),ve;if(Ne!=="outside")return(X=s.focusFilterInput)==null||X.call(s),ve;U.value=null}const Ce=Wi(y.cx,y.cy);if(Ce.area==="header"&&Ce.colIdx>=0){const Ne=ie.value[Ce.colIdx],Xe=or(Ce.colIdx,ie.value),ut=y.cx+M.value;if(Te()&&rd(ut,Xe,Ne.width,y.hitScale)){ve.stopPropagation=!0,U.value=null;const $e=Math.max(0,Xe-M.value+Ne.width-os),Ie=gt;r("column-menu",{colId:Ne.colId,x:$e,y:Ie}),(H=s.openColumnMenu)==null||H.call(s,$e,Ie)}else if(Ne.colDef.filter&&id(ut,Xe,Ne.width,y.hitScale,Ge()))ve.stopPropagation=!0,U.value===Ne.colId?U.value=null:(U.value=Ne.colId,S.value=(he=u[Ne.colId])!=null&&he.startsWith("__eq__")?u[Ne.colId].slice(6):u[Ne.colId]??"",x.value=Math.max(0,Xe-M.value));else if(Ne.colDef.sortable!==!1){U.value=null;const $e=c.value.find(xt=>xt.colId===Ne.colId),Ie=$e?$e.dir==="asc"?"desc":null:"asc";F.shiftKey?c.value=$e?Ie?c.value.map(xt=>xt.colId===Ne.colId?{colId:xt.colId,dir:Ie}:xt):c.value.filter(xt=>xt.colId!==Ne.colId):[...c.value,{colId:Ne.colId,dir:"asc"}]:c.value=Ie?[{colId:Ne.colId,dir:Ie}]:[],r("sort-changed")}return ve}if(U.value=null,Ce.area==="body"&&Ce.rowIdx>=0&&Ce.colIdx>=0){const Ne=Ce.rowIdx;F.shiftKey&&L.value?(A.value||(A.value={...L.value}),L.value={row:Ne,col:Ce.colIdx}):(L.value={row:Ne,col:Ce.colIdx},A.value={row:Ne,col:Ce.colIdx}),(ge=s.focusCanvas)==null||ge.call(s);const Xe=we.value[Ne],ut=ie.value[Ce.colIdx];Xe&&ut&&(r("row-clicked",{data:Xe,event:F}),r("cell-selected",{data:Xe,row:Ne,col:Ce.colIdx,colId:ut.colId}))}return ve}function oo(y){U.value&&(y&&I&&y.cx>=0&&ko(y.cx,y.cy,I,y.hitScale)!=="outside"||(U.value=null))}function Er(y){const F=ie.value.length-1,X=we.value.length-1;if(!L.value){["ArrowDown","ArrowUp","ArrowLeft","ArrowRight","Tab","Enter"].includes(y.key)&&(y.preventDefault(),L.value={row:me.value,col:0},A.value={row:me.value,col:0});return}let{row:H,col:he}=L.value;const ge=(ve,Ce,Ne=!1)=>{H=Math.max(0,Math.min(X,ve)),he=Math.max(0,Math.min(F,Ce)),L.value={row:H,col:he},Ne||(A.value={row:H,col:he}),P(H),k(he)};switch(y.key){case"ArrowDown":y.preventDefault(),ge(H+1,he,y.shiftKey);break;case"ArrowUp":y.preventDefault(),ge(H-1,he,y.shiftKey);break;case"ArrowRight":y.preventDefault(),y.shiftKey?ge(H,he+1,!0):he<F?ge(H,he+1):ge(H+1,0);break;case"ArrowLeft":y.preventDefault(),y.shiftKey?ge(H,he-1,!0):he>0?ge(H,he-1):ge(H-1,F);break;case"Tab":y.preventDefault(),y.shiftKey?he>0?ge(H,he-1):ge(H-1,F):he<F?ge(H,he+1):ge(H+1,0);break;case"Enter":y.preventDefault(),y.shiftKey?ge(H-1,he):ge(H+1,he);break;case"Home":y.preventDefault(),y.ctrlKey||y.metaKey?ge(0,0,y.shiftKey):ge(H,0,y.shiftKey);break;case"End":y.preventDefault(),y.ctrlKey||y.metaKey?ge(X,F,y.shiftKey):ge(H,F,y.shiftKey);break;case"PageDown":y.preventDefault(),ge(Math.min(X,H+ae.value),he,y.shiftKey);break;case"PageUp":y.preventDefault(),ge(Math.max(0,H-ae.value),he,y.shiftKey);break;case"Escape":L.value=null,A.value=null;break;case"c":case"C":(y.ctrlKey||y.metaKey)&&(y.preventDefault(),ao());break}}function ao(){var y;if(!L.value)return;const F=ie.value,X=we.value,H=A.value??L.value,he=Math.min(H.row,L.value.row),ge=Math.max(H.row,L.value.row),ve=Math.min(H.col,L.value.col),Ce=Math.max(H.col,L.value.col),Ne=[];for(let ut=he;ut<=ge;ut++){const $e=X[ut];if(!$e)continue;const Ie=[];for(let xt=ve;xt<=Ce;xt++){const nt=F[xt];nt&&Ie.push(xe(nt,$e).replace(/[\t\r\n]+/g," "))}Ne.push(Ie.join("	"))}const Xe=Ne.join(`
`);(y=navigator.clipboard)==null||y.writeText(Xe).catch(()=>{})}function lo(y){S.value=y,y?u[U.value]=y:delete u[U.value],r("filter-changed")}function co(){U.value&&delete u[U.value],S.value="",U.value=null,r("filter-changed")}function za(){U.value=null}function ka(y,F){if(!U.value||!y.width)return;const X=y.getContext("2d");if(!X)return;X.setTransform(F,0,0,F,0,0),I=cy(y.width/F,x.value,!!S.value);const H=Fi[n.theme()]??Fi.none;uy(X,I,S.value,N.value,H)}function w(y,F){if(!(Me!=null&&Me.active)||!Me.view||!y.width)return;const X=y.getContext("2d");X&&(X.setTransform(F,0,0,F,0,0),hy(X,y.width/F,ie.value,M.value,Me.view,Fi[n.theme()]??Fi.none))}function q(y,{dpr:F,glow:X}){var H,he,ge,ve;ly(y,{cols:ie.value,rows:we.value,pinnedRows:a.value,rowHeight:n.rowHeight(),rowHeights:z.value??void 0,scrollY:b.value,scrollX:M.value,theme:n.theme(),glow:X,sorts:c.value,colFilters:u,hoveredRow:O.value,selectedRow:((H=L.value)==null?void 0:H.row)??-1,selectedCol:((he=L.value)==null?void 0:he.col)??-1,selectionAnchorRow:((ge=A.value)==null?void 0:ge.row)??-1,selectionAnchorCol:((ve=A.value)==null?void 0:ve.col)??-1,formatCell:xe,getCellStyle:_e,aggregateRow:T.value,columnMenu:Te(),dpr:F}),w(y,F),ka(y,F)}const se={setGridOption(y,F){y==="rowData"?o.value=F:y==="pinnedBottomRowData"?a.value=F:y==="quickFilterText"&&(l.value=F)},getColumnState(){const y=new Map(n.columnDefs().map(F=>[Z(F),F]));return ne().map(F=>{var X;const H=y.get(F);return{colId:F,hide:d.has(F),sort:((X=c.value.find(he=>he.colId===F))==null?void 0:X.dir)??null,sortIndex:c.value.some(he=>he.colId===F)?c.value.findIndex(he=>he.colId===F):null,width:f[F]??H.width}})},applyColumnState({state:y,applyOrder:F}){F&&(p.value=y.map(H=>H.colId));const X=y.filter(H=>H.sort).sort((H,he)=>(H.sortIndex??0)-(he.sortIndex??0));X.length&&(c.value=X.map(H=>({colId:H.colId,dir:H.sort})));for(const H of y)H.hide===!0&&d.add(H.colId),H.hide===!1&&d.delete(H.colId),H.width&&(f[H.colId]=H.width)},setFilterModel(y){for(const F of Object.keys(u))delete u[F];if(y)for(const[F,X]of Object.entries(y))(X==null?void 0:X.type)==="equals"?u[F]=`__eq__${X.filter}`:X!=null&&X.filter&&(u[F]=X.filter)},getFilterModel(){const y={};for(const[F,X]of Object.entries(u))X&&(y[F]=X.startsWith("__eq__")?{type:"equals",filter:X.slice(6)}:{type:"contains",filter:X});return y},async setColumnFilterModel(y,F){F?F.type==="equals"?u[y]=`__eq__${F.filter}`:u[y]=F.filter??"":delete u[y]},onFilterChanged(){},refreshCells(){g.value++},exportDataAsCsv({fileName:y="export.csv"}={}){const F=G.value,X=F.map(ve=>ve.colDef.headerName??ve.colId).join(","),H=we.value.map(ve=>F.map(Ce=>`"${String(xe(Ce,ve)).replace(/"/g,'""')}"`).join(",")),he=new Blob([[X,...H].join(`
`)],{type:"text/csv"}),ge=URL.createObjectURL(he);Object.assign(document.createElement("a"),{href:ge,download:y}).click(),URL.revokeObjectURL(ge)},resize(){var y;(y=s.resize)==null||y.call(s)},getSortModel(){return c.value.map(y=>({colId:y.colId,sort:y.dir}))},setSortModel(y){c.value=y.map(F=>({colId:F.colId,dir:F.sort}))},getScrollY(){return b.value},setScrollY(y){hn(()=>{b.value=Math.max(0,Math.min(de.value,y))})},resetColumnState(){d.clear();for(const y of n.columnDefs())y.hide&&d.add(Z(y));c.value=Fe();for(const y of Object.keys(f))delete f[y];for(const y of Object.keys(u))delete u[y];l.value="",b.value=0,L.value=null,U.value=null}};function le(){var y,F;for(const X of n.columnDefs())X.hide&&d.add(Z(X));c.value.length||(c.value=Fe()),o.value=((y=n.rowData)==null?void 0:y.call(n))??[],a.value=((F=n.pinnedBottomRowData)==null?void 0:F.call(n))??[]}function Y(){B&&(clearInterval(B),B=null),e.stop()}return{scrollX:M,scrollY:b,maxScrollX:K,maxScrollY:de,filteredRows:we,displayCols:ie,resolvedCols:G,aggregateRow:T,rowHeights:z,hiddenColumns:te,moveColumn:ye,hideColumn:$,showColumn:ce,showAllColumns:Q,firstVisibleRow:me,lastVisibleRow:J,visibleRowCount:ae,selectedCell:L,selectionAnchor:A,hoveredRow:O,activeFilter:U,filterPopupValue:S,caretOn:N,canvasW:_,canvasH:m,screenW:h,screenH:C,sortState:c,colFilters:u,formatCell:xe,getCellValue:ue,hit:Wi,get resizing(){return Be},get columnDragging(){return!!(Me!=null&&Me.active)},get panning(){return V},setViewport:v,pageUp:ee,pageDown:re,ensureRowVisible:P,ensureColVisible:k,wheel:ei,hover:ds,leave:ro,pointerDown:so,click:yr,docClick:oo,keyDown:Er,panStart:_t,panMove:Dt,panEnd:at,globalMove:on,globalUp:Mn,setFilterText:lo,clearFilter:co,closeFilter:za,paint:q,api:se,init:le,dispose:Y}}const Py=["value"],Ly=["disabled"],Dy=["disabled"],Iy=28,Uy=Qn({__name:"CathodeGrid",props:{columnDefs:{},rowData:{default:()=>[]},rowHeight:{default:28},defaultColDef:{},getRowStyle:{},pinnedBottomRowData:{},pagination:{type:Boolean,default:!0},paginationPageSize:{default:200},theme:{default:"none"},curvature:{default:25},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},magnify:{type:Boolean,default:!1},bendField:{type:Boolean,default:!0},columnMenu:{type:Boolean,default:!1}},emits:["grid-ready","row-clicked","cell-selected","column-resized","sort-changed","filter-changed","column-moved","column-visible-changed","column-menu"],setup(n,{emit:e}){const t=n,i=e,r=ze(null),s=Ry({columnDefs:()=>t.columnDefs,defaultColDef:()=>t.defaultColDef,rowData:()=>t.rowData,pinnedBottomRowData:()=>t.pinnedBottomRowData,rowHeight:()=>t.rowHeight,theme:()=>t.theme,columnMenu:()=>t.columnMenu,emit:i,host:{redraw:()=>ne(),resize:()=>Z(),focusCanvas:()=>{var P;return(P=M.value)==null?void 0:P.focus()},focusFilterInput:()=>{var P;return(P=r.value)==null?void 0:P.focus()},blurFilterInput:()=>{var P;return(P=r.value)==null?void 0:P.blur()}}}),{scrollY:o,maxScrollY:a,filteredRows:l,displayCols:c,selectedCell:u,firstVisibleRow:f,lastVisibleRow:d,activeFilter:p,filterPopupValue:g,formatCell:_,pageUp:m,pageDown:h,clearFilter:C}=s,b=ze(null),M=ze(null),O=Bi("cathodeResetTick",ze(0));Qe(O,()=>j());let L=Math.min(typeof window<"u"&&window.devicePixelRatio||1,2),A=null,U=!1;function S(){if(A){try{A.forceContextLoss()}catch{}try{A.dispose()}catch{}A=null}}let x,I;const N=new mu({paint:(P,{dpr:k,glow:ee})=>s.paint(P,{dpr:k,glow:ee})});function B(){if(!(!M.value||!b.value)){try{A=new fu({canvas:M.value,antialias:!1,alpha:!0})}catch{U=!0}if(!U&&!A.getContext()&&(A.dispose(),A=null,U=!0),U){Z();return}A.setPixelRatio(1),A.setClearColor(0,0),x=new du,I=new Oa(-1,1,1,-1,0,1),x.add(new rn(new Ln(2,2),N.material)),Z()}}function Z(){if(!b.value||!A&&!U)return;const P=b.value.clientWidth,k=b.value.clientHeight-(t.pagination?Iy:0);if(!P||!k)return;const ee=t.bendField?Math.round(P*my(t.curvature)):P;N.resize(ee,k),N.setScreenSize(P,k),L=N.dpr,s.setViewport(ee,k,P,k),A?(A.setPixelRatio(L),A.setSize(P,k)):M.value&&(M.value.width=Math.round(P*L),M.value.height=Math.round(k*L),M.value.style.width=P+"px",M.value.style.height=k+"px"),ne()}function ne(){if(!N.canvas.width)return;if(U){if(!M.value)return;N.paintOnly(!1);const k=N.canvas,ee=M.value.getContext("2d");ee&&ee.drawImage(k,0,0,k.width,k.height,0,0,M.value.width,M.value.height);return}if(!A)return;const P=t.theme==="paper";N.setLook({curvature:t.curvature,scanlines:t.scanlines&&!P,vignette:!P,magnify:t.magnify}),N.syncUniforms(),N.paint(t.glow),A.render(x,I)}function G(P,k){if(!M.value)return[-1,-1];const ee=M.value.getBoundingClientRect(),re=P-ee.left,be=k-ee.top,Me=ee.width,Te=ee.height,Ge=ma(t.curvature),[Ee,Ae]=dy(re,be,Me,Te,Ge,N.canvas.width/L||Me,N.canvas.height/L||Te);return Ee<0?[-1,-1]:[Ee,Ae]}function te(P){return G(P.clientX,P.clientY)}function W(P){if(!M.value)return 1;const[k]=G(P.clientX-4,P.clientY),[ee]=G(P.clientX+4,P.clientY);return k<0||ee<0?1:Math.max(1,Math.abs(ee-k)/8)}function ye(P){const[k,ee]=te(P);return{cx:k,cy:ee,hitScale:W(P)}}function $(P){s.wheel(P.deltaX,P.deltaY,P.shiftKey)}function ce(P){if(s.resizing)return;t.magnify&&M.value&&N.setLens(pu(P,M.value));const k=s.hover(ye(P));k&&M.value&&(M.value.style.cursor=k)}function Q(){N.setLens(null),s.leave()}function ie(P){s.pointerDown(ye(P),P.clientX,P.clientY)}function K(P){s.click(ye(P),P).stopPropagation&&P.stopPropagation()}function ue(P){p.value&&s.docClick(P.target===M.value?ye(P):null)}function xe(P){s.globalMove(P.clientX,P.clientY)}function _e(){s.globalUp()}function Fe(P){P.touches.length===1&&s.panStart(P.touches[0].clientX,P.touches[0].clientY)}function we(P){!s.panning||P.touches.length!==1||(P.preventDefault(),s.panMove(P.touches[0].clientX,P.touches[0].clientY))}function ke(){s.panEnd()}function E(P){s.keyDown(P)}function D(P){s.setFilterText(P.target.value)}Qe(()=>t.theme,()=>ne()),Qe(()=>[t.curvature,t.bendField],()=>hn(Z)),Qe(()=>t.scanlines,()=>ne()),Qe(()=>t.glow,()=>ne()),Qe(()=>t.magnify,P=>{P||N.setLens(null),ne()});let z=null,R=null,oe=0;function j(){cancelAnimationFrame(oe),oe=requestAnimationFrame(Z)}function de(P){P.preventDefault()}function ae(){A==null||A.dispose(),A=null,U=!1,B()}Jn(()=>{s.init(),document.addEventListener("click",ue),document.addEventListener("mousemove",xe),document.addEventListener("mouseup",_e),hn(()=>{var P;B(),M.value&&(M.value.addEventListener("webglcontextlost",de),M.value.addEventListener("webglcontextrestored",ae)),b.value&&(z=new ResizeObserver(()=>Z()),z.observe(b.value),R=new IntersectionObserver(k=>{k.some(ee=>ee.isIntersecting)&&j()}),R.observe(b.value)),window.addEventListener("resize",j),(P=window.visualViewport)==null||P.addEventListener("resize",j),i("grid-ready",{api:s.api})})}),_r(()=>{var P,k,ee;document.removeEventListener("click",ue),document.removeEventListener("mousemove",xe),document.removeEventListener("mouseup",_e),(P=M.value)==null||P.removeEventListener("webglcontextlost",de),(k=M.value)==null||k.removeEventListener("webglcontextrestored",ae),z==null||z.disconnect(),R==null||R.disconnect(),window.removeEventListener("resize",j),(ee=window.visualViewport)==null||ee.removeEventListener("resize",j),cancelAnimationFrame(oe),S(),N.dispose(),s.dispose()});const me=it(()=>Fi[t.theme]??Fi.none),J=it(()=>({background:me.value.headerBg,borderTop:`1px solid ${me.value.border}`,color:me.value.text})),T=it(()=>({background:me.value.bg})),v=it(()=>me.value.accent);return(P,k)=>{var ee,re;return vt(),Tt("div",{ref_key:"wrapEl",ref:b,class:"cathode-wrap",style:Cn(T.value)},[Je("canvas",{ref_key:"canvasEl",ref:M,class:"cathode-canvas",tabindex:"0",onWheel:Wr($,["prevent"]),onMousemove:ce,onMouseleave:Q,onMousedown:ie,onClick:K,onKeydown:E,onTouchstartPassive:Fe,onTouchmove:we,onTouchend:ke,onTouchcancel:ke},null,544),He(p)?(vt(),Tt("input",{key:0,ref_key:"filterGhostEl",ref:r,class:"cathode-filter-ghost","aria-label":"Filter column",value:He(g),autofocus:"",onInput:D,onKeydown:[k[0]||(k[0]=nf((...be)=>He(C)&&He(C)(...be),["escape"])),k[1]||(k[1]=nf(be=>He(s).closeFilter(),["enter"]))]},null,40,Py)):Un("",!0),n.pagination?(vt(),Tt("div",{key:1,class:"cathode-pagination",style:Cn(J.value)},[Je("button",{disabled:He(o)<=0,onClick:k[2]||(k[2]=be=>He(m)())},"◀",8,Ly),Je("span",null,Ut((He(f)+1).toLocaleString())+"–"+Ut(Math.min(He(l).length,He(d)+1).toLocaleString())+" / "+Ut(He(l).length.toLocaleString()),1),Je("button",{disabled:He(o)>=He(a),onClick:k[3]||(k[3]=be=>He(h)())},"▶",8,Dy),Je("span",{class:"cathode-page-info",style:Cn({color:v.value})},Ut(He(l).length.toLocaleString())+" rows ",5),He(u)?(vt(),Tt("span",{key:0,class:"cathode-sel-readout",style:Cn({color:v.value})},Ut(((ee=He(c)[He(u).col])==null?void 0:ee.colDef.headerName)??((re=He(c)[He(u).col])==null?void 0:re.colId))+" : "+Ut(He(_)(He(c)[He(u).col],He(l)[He(u).row])),5)):Un("",!0)],4)):Un("",!0)],4)}}}),fs=(n,e)=>{const t=n.__vccOpts||n;for(const[i,r]of e)t[i]=r;return t},Ny=fs(Uy,[["__scopeId","data-v-d3837c13"]]),ga={none:{bg:"rgba(0,0,0,0)",text:"#f0f8ff",border:"#2a3a50",accent:"#60c0ff",rowAlt:"rgba(255,255,255,0.018)",levelInfo:"#e0eaf4",levelWarn:"#ffd890",levelError:"#ff9a9a",levelDebug:"#a0b8d0",levelSuccess:"#a0e8c0",timestamp:"#90b8d8"},paper:{bg:"rgba(0,0,0,0)",text:"#222222",border:"#dee2e6",accent:"#158cba",rowAlt:"rgba(0,0,0,0.020)",levelInfo:"#444444",levelWarn:"#a06000",levelError:"#c0392b",levelDebug:"#888888",levelSuccess:"#1a8038",timestamp:"#888888"},phosphor:{bg:"#060d06",text:"#80ff80",border:"#0a250a",accent:"#a0ffa0",rowAlt:"rgba(51,255,51,0.025)",levelInfo:"#80ff80",levelWarn:"#d0ff60",levelError:"#ff8080",levelDebug:"#5fcc5f",levelSuccess:"#80ffa0",timestamp:"#60dd60"},amber:{bg:"#0a0700",text:"#ffd060",border:"#2a1500",accent:"#ffe080",rowAlt:"rgba(255,176,0,0.025)",levelInfo:"#ffd060",levelWarn:"#ffe040",levelError:"#ff7030",levelDebug:"#cc9030",levelSuccess:"#ffe890",timestamp:"#ffe080"}};function Fy(n,e){switch(e){case"warn":return n.levelWarn;case"error":return n.levelError;case"debug":return n.levelDebug;case"success":return n.levelSuccess;case"info":default:return n.levelInfo}}const Oy=12,zt=18,zs=10,mr=6,gu=`${Oy}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;function By(n,e,t){if(t<=0||!e)return[e];const i=[];for(const r of e.split(`
`)){if(!r){i.push("");continue}if(n.measureText(r).width<=t){i.push(r);continue}const s=r.split(/(\s+)/);let o="";for(const a of s){const l=o+a;if(n.measureText(l).width<=t)o=l;else if(o&&(i.push(o.replace(/\s+$/,"")),o=""),n.measureText(a).width>t){let c="";for(const u of a)n.measureText(c+u).width>t?(c&&i.push(c),c=u):c+=u;o=c}else o=a.replace(/^\s+/,"")}o&&i.push(o.replace(/\s+$/,""))}return i.length?i:[""]}function Sp(n){if(typeof n=="number"){const e=new Date(n),t=String(e.getHours()).padStart(2,"0"),i=String(e.getMinutes()).padStart(2,"0"),r=String(e.getSeconds()).padStart(2,"0");return`${t}:${i}:${r}`}return n}function zy(n,e){return Math.ceil(n.measureText(e).width)+12}function ky(n){const{entries:e,ctx:t,textMaxWidth:i,showTimestamps:r,wordWrap:s}=n,o=n.formatTs??Sp;t.font=gu;const a=[];for(let l=0;l<e.length;l++){const c=e[l],u=c.level??"info",f=r&&c.ts!=null?o(c.ts):"",d=s?By(t,c.text,i):c.text.split(`
`);for(let p=0;p<d.length;p++)a.push({entryIdx:l,text:d[p],level:u,timestamp:p===0?f:"",isFirstFrag:p===0,widthPx:t.measureText(d[p]).width})}return a}function Hy(n,e){const t=n.getContext("2d");if(!t)return;const i=e.dpr??1,r=n.width/i,s=n.height/i,o=ga[e.theme]??ga.none;t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,n.width,n.height),t.setTransform(i,0,0,i,0,0),t.fillStyle=o.bg,t.fillRect(0,0,r,s),t.save(),t.beginPath(),t.rect(0,0,r,s),t.clip(),t.font=gu,t.textBaseline="middle";const a=e.visualLines,l=zs-e.scrollX,c=(e.showTimestamps?zs+e.timestampWidth:zs)-e.scrollX,u=Math.max(0,Math.floor((e.scrollY-mr)/zt)),f=Math.min(a.length,Math.ceil((e.scrollY+s-mr)/zt)+1);for(let d=u;d<f;d++){const p=a[d],g=mr+d*zt-e.scrollY+zt/2;if(p.entryIdx%2===1&&p.isFirstFrag){t.fillStyle=o.rowAlt;let m=1;for(;d+m<f&&a[d+m].entryIdx===p.entryIdx;)m++;t.fillRect(0,g-zt/2,r,zt*m)}e.selectionStart>=0&&d>=e.selectionStart&&d<=e.selectionEnd&&(t.fillStyle=o.selection??"rgba(110, 231, 167, 0.16)",t.fillRect(0,g-zt/2,r,zt)),d===e.hoveredLine&&(t.fillStyle="rgba(255,255,255,0.045)",t.fillRect(0,g-zt/2,r,zt)),e.showTimestamps&&p.timestamp&&(t.fillStyle=o.timestamp,t.textAlign="left",e.glow&&(t.shadowBlur=6,t.shadowColor=o.timestamp),t.fillText(p.timestamp,l,g),t.shadowBlur=0);const _=Fy(o,p.level);t.fillStyle=_,t.textAlign="left",e.glow?(t.shadowColor=_,t.shadowBlur=14,t.fillText(p.text,c,g),t.shadowBlur=7,t.fillText(p.text,c,g),t.shadowBlur=3,t.fillText(p.text,c,g),t.shadowBlur=0):t.fillText(p.text,c,g)}t.restore()}function od(n,e,t){if(n<0)return-1;const i=Math.floor((n+e-mr)/zt);return i<0||i>=t?-1:i}function Vy(n){return mr*2+n*zt}function Gy(n){const e=Ad();return e.run(()=>{const t=()=>{var E;return((E=n.showTimestamps)==null?void 0:E.call(n))??!0},i=()=>{var E;return((E=n.wordWrap)==null?void 0:E.call(n))??!0},r=ze(0),s=ze(0),o=ze(0),a=ze(0),l=ze(-1),c=ze(!0),u=ze(-1),f=ze(-1),d=document.createElement("canvas"),p=it(()=>{var E;const D=n.entries()??[],z=((E=n.maxLines)==null?void 0:E.call(n))??0;return z>0&&D.length>z?D.slice(D.length-z):D}),g=it(()=>{var E;if(!t())return"";const D=((E=n.formatTs)==null?void 0:E.call(n))??Sp;let z="00:00:00";for(const R of p.value){if(R.ts==null)continue;const oe=D(R.ts);oe.length>z.length&&(z=oe)}return z}),_=ze(0),m=ze([]);function h(){var E;const D=d.getContext("2d");if(!D)return;D.font=gu;const z=t()?zy(D,g.value):0;_.value=z,m.value=ky({entries:p.value,ctx:D,textMaxWidth:Math.max(1,r.value-zs*2-z),showTimestamps:t(),formatTs:(E=n.formatTs)==null?void 0:E.call(n),wordWrap:i()})}const C=it(()=>Vy(m.value.length)),b=it(()=>Math.max(0,C.value-s.value)),M=it(()=>{let E=0;for(const D of m.value)D.widthPx>E&&(E=D.widthPx);return zs*2+_.value+E}),O=it(()=>Math.max(0,M.value-r.value));Qe(b,()=>{c.value?o.value=b.value:o.value=Math.min(o.value,b.value)}),Qe(O,()=>{a.value=Math.min(a.value,O.value)}),Qe([p,r,t,i,g],()=>{h(),hn(()=>n.host.redraw())},{deep:!1}),Qe(o,()=>n.host.redraw()),Qe(a,()=>n.host.redraw()),Qe(l,()=>n.host.redraw()),Qe([u,f],()=>n.host.redraw());function L(E,D){r.value=E,s.value=D,h(),c.value&&(o.value=Math.max(0,C.value-s.value))}function A(E){o.value=Math.max(0,Math.min(b.value,E)),c.value=o.value>=b.value-4}function U(E){a.value=Math.max(0,Math.min(O.value,E))}function S(E,D,z){z?U(a.value+D):Math.abs(E)>Math.abs(D)?U(a.value+E):A(o.value+D)}function x(){c.value=!0,o.value=b.value}function I(E){A(mr+E*zt)}let N=!1,B=!1,Z=0,ne=0,G=0,te=0;function W(E,D){N=!0,B=!1,Z=E,ne=D,G=a.value,te=o.value}function ye(E,D){if(!N)return!1;const z=Z-E,R=ne-D;return(Math.abs(z)>4||Math.abs(R)>4)&&(B=!0),U(G+z),A(te+R),!0}function $(){N&&(N=!1,B&&(B=!1))}const ce=()=>N;function Q(E){l.value=E<0?-1:od(E,o.value,m.value.length)}function ie(){l.value=-1}function K(E,D){if(B){B=!1;return}const z=E<0?-1:od(E,o.value,m.value.length);if(z<0){u.value=-1,f.value=-1;return}D&&u.value>=0||(u.value=z),f.value=z}function ue(E,D){const z=m.value.length;if(z===0)return;const R=f.value<0?0:f.value,oe=Math.max(0,Math.min(z-1,R+E));f.value=oe,(!D||u.value<0)&&(u.value=oe),l.value=oe;const j=mr+oe*zt,de=j+zt;j<o.value?A(j):de>o.value+s.value&&A(de-s.value)}function xe(){const E=Math.min(u.value,f.value),D=Math.max(u.value,f.value);if(E<0)return"";const z=m.value,R=new Set,oe=[];for(let j=E;j<=D&&j<z.length;j++){const de=z[j];if(R.has(de.entryIdx))continue;R.add(de.entryIdx);let ae="";for(let me=0;me<z.length;me++)z[me].entryIdx===de.entryIdx&&(ae+=(ae&&!z[me].isFirstFrag?" ":"")+z[me].text);oe.push(de.timestamp?`${de.timestamp}  ${ae}`:ae)}return oe.join(`
`)}async function _e(){const E=xe();if(E)try{await navigator.clipboard.writeText(E)}catch{const D=document.createElement("textarea");D.value=E,D.style.position="fixed",D.style.opacity="0",document.body.appendChild(D),D.select();try{document.execCommand("copy")}catch{}document.body.removeChild(D)}}function Fe(E){if((E.metaKey||E.ctrlKey)&&(E.key==="c"||E.key==="C")){u.value>=0&&(E.preventDefault(),_e());return}if((E.metaKey||E.ctrlKey)&&(E.key==="a"||E.key==="A")){E.preventDefault(),u.value=0,f.value=m.value.length-1;return}switch(E.key){case"ArrowDown":E.preventDefault(),ue(1,E.shiftKey);break;case"ArrowUp":E.preventDefault(),ue(-1,E.shiftKey);break;case"ArrowRight":E.preventDefault(),U(a.value+zt*2);break;case"ArrowLeft":E.preventDefault(),U(a.value-zt*2);break;case"PageDown":E.preventDefault(),A(o.value+s.value);break;case"PageUp":E.preventDefault(),A(o.value-s.value);break;case"Home":E.preventDefault(),A(0),U(0);break;case"End":E.preventDefault(),A(b.value);break;case"Escape":u.value=-1,f.value=-1;break}}function we(E,{dpr:D,glow:z}){Hy(E,{visualLines:m.value,scrollY:o.value,scrollX:a.value,theme:n.theme(),glow:z,showTimestamps:t(),timestampWidth:_.value,hoveredLine:l.value,selectionStart:Math.min(u.value,f.value),selectionEnd:Math.max(u.value,f.value),dpr:D})}function ke(){e.stop()}return{canvasW:r,canvasH:s,scrollY:o,scrollX:a,hoveredLine:l,stuckToBottom:c,selectionAnchor:u,selectionActive:f,visualLines:m,tsWidth:_,contentH:C,maxScrollY:b,maxScrollX:O,setViewport:L,setScroll:A,setScrollX:U,wheel:S,scrollToBottom:x,scrollToLine:I,panStart:W,panMove:ye,panEnd:$,panning:ce,hover:Q,leave:ie,click:K,keyDown:Fe,moveSelection:ue,selectionAsText:xe,copySelection:_e,paint:we,dispose:ke}})}const Wy=Qn({__name:"CathodeLog",props:{entries:{},theme:{default:"none"},curvature:{default:25},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},showTimestamps:{type:Boolean,default:!0},formatTs:{},wordWrap:{type:Boolean,default:!0},autoscroll:{type:Boolean,default:!0},maxLines:{default:0},magnify:{type:Boolean,default:!1}},setup(n,{expose:e}){const t=n,i=ze(null),r=ze(null),s={...Yn},o=Gy({entries:()=>t.entries,theme:()=>t.theme,showTimestamps:()=>t.showTimestamps,formatTs:()=>t.formatTs,wordWrap:()=>t.wordWrap,maxLines:()=>t.maxLines,host:{redraw:()=>m()}});let a=null,l=!1;function c(){if(a){try{a.forceContextLoss()}catch{}try{a.dispose()}catch{}a=null}}let u,f,d=1;const p=new mu({paint:(Q,{dpr:ie,glow:K})=>o.paint(Q,{dpr:ie,glow:K})});function g(){if(!(!r.value||!i.value)){try{a=new fu({canvas:r.value,antialias:!1,alpha:!0})}catch{l=!0}if(!l&&!a.getContext()&&(a.dispose(),a=null,l=!0),l){_();return}a.setPixelRatio(1),a.setClearColor(0,0),u=new du,f=new Oa(-1,1,1,-1,0,1),u.add(new rn(new Ln(2,2),p.material)),_()}}function _(){if(!i.value||!a&&!l)return;const Q=i.value.clientWidth,ie=i.value.clientHeight;!Q||!ie||p.resize(Q,ie)&&(p.setScreenSize(Q,ie),d=p.dpr,o.setViewport(Q,ie),a?(a.setPixelRatio(d),a.setSize(Q,ie)):r.value&&(r.value.width=Math.round(Q*d),r.value.height=Math.round(ie*d),r.value.style.width=Q+"px",r.value.style.height=ie+"px"),m())}function m(){if(!p.canvas.width)return;if(l){if(!r.value)return;p.paintOnly(!1);const ie=r.value.getContext("2d");ie&&ie.drawImage(p.canvas,0,0,p.canvas.width,p.canvas.height,0,0,r.value.width,r.value.height);return}if(!a)return;const Q=t.theme==="paper";p.setLook({curvature:t.curvature,scanlines:t.scanlines&&!Q,vignette:!Q,magnify:t.magnify}),p.setLens(t.magnify?s:null),p.syncUniforms(),p.paint(t.glow),a.render(u,f)}Qe(()=>t.theme,()=>m()),Qe(()=>t.curvature,()=>m()),Qe(()=>t.scanlines,()=>m()),Qe(()=>t.glow,()=>m()),Qe(()=>t.magnify,Q=>{Q||(s.x=Yn.x,s.y=Yn.y),m()});function h(Q){if(!r.value)return[-1,-1];const ie=r.value.getBoundingClientRect();return[Q.clientX-ie.left,Q.clientY-ie.top]}function C(Q){o.wheel(Q.deltaX,Q.deltaY,Q.shiftKey)}function b(Q){o.panStart(Q.clientX,Q.clientY),i.value&&i.value.focus()}function M(Q){o.panMove(Q.clientX,Q.clientY)}function O(){o.panEnd()}function L(Q){if(Q.touches.length!==1)return;const ie=Q.touches[0];o.panStart(ie.clientX,ie.clientY),i.value&&i.value.focus()}function A(Q){if(!o.panning()||Q.touches.length!==1)return;Q.preventDefault();const ie=Q.touches[0];o.panMove(ie.clientX,ie.clientY)}function U(){o.panEnd()}function S(Q){const[,ie]=h(Q);o.click(ie,Q.shiftKey)}function x(Q){o.keyDown(Q)}function I(Q){if(t.magnify&&r.value){const K=pu(Q,r.value);s.x=K.x,s.y=K.y,m()}const[,ie]=h(Q);o.hover(ie)}function N(){o.leave(),s.x=Yn.x,s.y=Yn.y,m()}e({scrollToBottom(){o.scrollToBottom()},scrollToLine(Q){o.scrollToLine(Q)}});let B=null,Z=null,ne=0;const G=Bi("cathodeResetTick",ze(0));Qe(G,()=>te());function te(){cancelAnimationFrame(ne),ne=requestAnimationFrame(_)}function W(Q){Q.preventDefault()}function ye(){a==null||a.dispose(),a=null,l=!1,g()}Jn(()=>{document.addEventListener("mousemove",M),document.addEventListener("mouseup",O),hn(()=>{var Q;g(),r.value&&(r.value.addEventListener("webglcontextlost",W),r.value.addEventListener("webglcontextrestored",ye)),i.value&&(B=new ResizeObserver(()=>_()),B.observe(i.value),Z=new IntersectionObserver(ie=>{ie.some(K=>K.isIntersecting)&&te()}),Z.observe(i.value)),window.addEventListener("resize",te),(Q=window.visualViewport)==null||Q.addEventListener("resize",te),o.scrollY.value=o.maxScrollY.value})}),_r(()=>{var Q,ie,K;document.removeEventListener("mousemove",M),document.removeEventListener("mouseup",O),(Q=r.value)==null||Q.removeEventListener("webglcontextlost",W),(ie=r.value)==null||ie.removeEventListener("webglcontextrestored",ye),B==null||B.disconnect(),Z==null||Z.disconnect(),window.removeEventListener("resize",te),(K=window.visualViewport)==null||K.removeEventListener("resize",te),cancelAnimationFrame(ne),c(),o.dispose(),p.dispose()});const $=it(()=>ga[t.theme]??ga.none),ce=it(()=>({background:$.value.bg}));return(Q,ie)=>(vt(),Tt("div",{ref_key:"wrapEl",ref:i,class:"cathode-log-wrap",style:Cn(ce.value),tabindex:"0",onKeydown:x},[Je("canvas",{ref_key:"canvasEl",ref:r,class:"cathode-log-canvas",onWheel:Wr(C,["prevent"]),onMousemove:I,onMouseleave:N,onMousedown:b,onClick:S,onTouchstartPassive:L,onTouchmove:A,onTouchend:U,onTouchcancel:U},null,544)],36))}}),Xy=fs(Wy,[["__scopeId","data-v-328a73e4"]]),qy=["disabled"],Yy=Qn({__name:"CathodeTerminal",props:{entries:{},theme:{default:"none"},curvature:{default:25},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},showTimestamps:{type:Boolean,default:!0},formatTs:{},wordWrap:{type:Boolean,default:!0},autoscroll:{type:Boolean,default:!0},maxLines:{default:0},prompt:{default:"→ "},disabled:{type:Boolean,default:!1},busy:{type:Boolean,default:!1},historyLimit:{default:100},magnify:{type:Boolean,default:!1}},emits:["submit"],setup(n,{expose:e,emit:t}){const i=n,r=t,s=ze(null),o=ze(null),a=ze(""),l=ze([]),c=ze(-1);let u="";function f(O){O.trim()&&(l.value.length&&l.value[l.value.length-1]===O||(l.value.push(O),l.value.length>i.historyLimit&&l.value.splice(0,l.value.length-i.historyLimit)))}function d(O){if(!i.disabled){if(O.key==="Enter"){O.preventDefault();const L=a.value;L.trim()&&f(L),c.value=-1,a.value="",r("submit",L);return}if(O.key==="ArrowUp"){if(!l.value.length)return;O.preventDefault(),c.value===-1?(u=a.value,c.value=l.value.length-1):c.value>0&&c.value--,a.value=l.value[c.value];return}if(O.key==="ArrowDown"){if(c.value===-1)return;O.preventDefault(),c.value<l.value.length-1?(c.value++,a.value=l.value[c.value]):(c.value=-1,a.value=u,u="");return}}}const p=ze(!0);let g=null;function _(){g||(g=setInterval(()=>{p.value=!p.value},530))}function m(){g&&(clearInterval(g),g=null),p.value=!0}const h=it(()=>{let O;return i.disabled?O=" ":i.busy?O="█":O=p.value?"█":" ",{level:"info",text:`${i.prompt}${a.value}${O}`}}),C=it(()=>[...i.entries,h.value]);function b(){var O;i.disabled||(O=o.value)==null||O.focus()}Qe(()=>i.busy,(O,L)=>{L&&!O&&!i.disabled&&hn(()=>{var A;return(A=o.value)==null?void 0:A.focus()})});function M(){var O;(O=o.value)==null||O.focus()}return e({focus:M}),Jn(()=>{_(),i.disabled||requestAnimationFrame(()=>{var O;return(O=o.value)==null?void 0:O.focus()})}),_r(()=>{m()}),(O,L)=>(vt(),Tt("div",{ref_key:"wrapEl",ref:s,class:"cathode-terminal-wrap",onClick:b},[At(Xy,{entries:C.value,theme:n.theme,curvature:n.curvature,scanlines:n.scanlines,glow:n.glow,magnify:n.magnify,"show-timestamps":n.showTimestamps,"format-ts":n.formatTs,"word-wrap":n.wordWrap,autoscroll:n.autoscroll,"max-lines":n.maxLines},null,8,["entries","theme","curvature","scanlines","glow","magnify","show-timestamps","format-ts","word-wrap","autoscroll","max-lines"]),Zd(Je("input",{ref_key:"inputEl",ref:o,"onUpdate:modelValue":L[0]||(L[0]=A=>a.value=A),disabled:n.disabled||n.busy,class:"cathode-terminal-input-hidden",spellcheck:"false",autocomplete:"off",autocorrect:"off",autocapitalize:"off",type:"text","data-testid":"ct-input",onKeydown:d},null,40,qy),[[Yg,a.value]])],512))}}),$y=fs(Yy,[["__scopeId","data-v-a2b39934"]]),vu=ze(0),Bc=28;let zc=10,va="cathode.layout",_a=!1;const Gt=ze({});function Ky(n,e="cathode.layout"){if(!_a){_a=!0,va=e;try{const t=localStorage.getItem(va);if(t){Gt.value=JSON.parse(t),ad();return}}catch{}Gt.value={...n},ad()}}function ad(){let n=10;for(const e of Object.values(Gt.value))typeof(e==null?void 0:e.zIndex)=="number"&&e.zIndex>n&&(n=e.zIndex);zc=n}function Sr(){localStorage.setItem(va,JSON.stringify(Gt.value))}function jy(n){_a=!1,localStorage.removeItem(va),Gt.value={...n},Sr(),_a=!0,vu.value++}function Mp(n){zc++,Gt.value[n]&&(Gt.value[n].zIndex=zc)}function Zy(n,e){Gt.value[n].visible=e,Sr()}function Jy(n,e){Gt.value[n].minimized=e,e&&(Gt.value[n].maximized=!1),Sr()}function Qy(n,e){Gt.value[n].maximized=e,e&&(Gt.value[n].minimized=!1,Mp(n)),Sr()}function eE(n,e,t){Gt.value[n].x=Math.round(e),Gt.value[n].y=Math.round(t),Sr()}function tE(n,e,t){Gt.value[n].w=Math.round(e),Gt.value[n].h=Math.round(t),Sr()}function yp(){return{containers:Gt,TITLEBAR_H:Bc,load:Ky,save:Sr,reset:jy,bringToFront:Mp,setVisible:Zy,setMinimized:Jy,setMaximized:Qy,updatePos:eE,updateSize:tE}}const nE={class:"ws-toolbar"},iE={key:0,class:"ws-restore-menu"},rE={key:0,class:"ws-restore-empty"},sE=["onClick"],oE=Qn({__name:"CathodeWorkspace",props:{storageKey:{},initialLayout:{},containerTitles:{}},setup(n){const e=n,{containers:t,load:i,reset:r,setVisible:s}=yp(),o=ze(null);Hl("cathodeWorkspace",o),Hl("cathodeResetTick",vu),Jn(()=>{if(!o.value)return;const{clientWidth:m,clientHeight:h}=o.value,C=e.initialLayout??{};i(C,e.storageKey??"cathode.layout");const b=Object.keys(t.value)[0];b&&a(b)});function a(m){var h;document.querySelectorAll(".cc").forEach(b=>b.classList.remove("cc-focused"));const C=(h=o.value)==null?void 0:h.querySelector(`#cc-${m}`);C&&C.classList.add("cc-focused")}function l(){!o.value||!e.initialLayout||r(e.initialLayout)}function c(m){const h=m.target.closest(".cc");h&&(document.querySelectorAll(".cc").forEach(C=>C.classList.remove("cc-focused")),h.classList.add("cc-focused"))}const u=ze(!1),f=()=>Object.entries(t.value).filter(([,m])=>!m.visible).map(([m])=>m);function d(m){s(m,!0),u.value=!1}function p(m){if(!u.value)return;const h=m.target;!h.closest(".ws-restore-menu")&&!h.closest(".ws-btn-restore")&&(u.value=!1)}function g(m){m.key==="Escape"&&(u.value=!1)}Jn(()=>{document.addEventListener("click",p),document.addEventListener("keydown",g)}),_r(()=>{document.removeEventListener("click",p),document.removeEventListener("keydown",g)});function _(m){var h;return((h=e.containerTitles)==null?void 0:h[m])??m}return(m,h)=>(vt(),Tt("div",{ref_key:"workspaceEl",ref:o,class:"cathode-workspace",onMousedown:c},[Gl(m.$slots,"default",{},void 0),Gl(m.$slots,"overlay",{},void 0),Je("div",nE,[n.initialLayout?(vt(),Tt("button",{key:0,class:"ws-btn",title:"Reset all panels to default layout",onClick:l}," ↺ Reset Layout ")):Un("",!0),h[1]||(h[1]=Je("div",{class:"ws-sep"},null,-1)),Je("button",{class:"ws-btn ws-btn-restore",title:"Restore a closed panel",onClick:h[0]||(h[0]=C=>u.value=!u.value)}," ⊞ Restore Panel ")]),At(Eg,{name:"menu"},{default:Ns(()=>[u.value?(vt(),Tt("div",iE,[h[3]||(h[3]=Je("div",{class:"ws-restore-title"},"Closed Panels",-1)),f().length?Un("",!0):(vt(),Tt("div",rE," No closed panels ")),(vt(!0),Tt(Nt,null,lh(f(),C=>(vt(),Tt("div",{key:C,class:"ws-restore-item",onClick:b=>d(C)},[h[2]||(h[2]=Je("span",{class:"ws-restore-icon"},"⊞",-1)),Ch(" "+Ut(_(C)),1)],8,sE))),128))])):Un("",!0)]),_:1})],544))}}),aE=fs(oE,[["__scopeId","data-v-5838d04b"]]),lE=["id"],cE={class:"cc-title"},uE={key:0,class:"cc-size-badge"},fE={class:"cc-controls"},dE=["title"],hE={class:"cc-body"},pE=200,mE=80,ld=60,gE=Qn({__name:"CathodeContainer",props:{id:{},title:{},curvature:{},canvas:{type:Boolean}},setup(n){const e=n,{containers:t,bringToFront:i,setVisible:r,setMinimized:s,setMaximized:o,updatePos:a,updateSize:l}=yp(),c=Bi("cathodeWorkspace",ze(null)),u=it(()=>t.value[e.id]),f=it(()=>{const $=u.value,ce=e.curvature??0;if(!$)return{};const Q={"--curvature":Math.abs(ce)};return $.maximized?{...Q,left:"0px",top:"0px",width:"100%",height:"100%",zIndex:$.zIndex}:{...Q,left:$.x+"px",top:$.y+"px",width:$.w+"px",height:$.minimized?Bc+"px":$.h+"px",zIndex:$.zIndex,display:$.visible?"flex":"none"}});let d=!1,p=0,g=0;function _($){var ce;if($.target.closest(".cc-btn")||u.value.maximized)return;i(e.id),d=!0;const Q=(ce=c.value)==null?void 0:ce.querySelector(`#cc-${e.id}`);if(!Q)return;const ie=Q.getBoundingClientRect();p=$.clientX-ie.left,g=$.clientY-ie.top,document.addEventListener("mousemove",m),document.addEventListener("mouseup",h),$.preventDefault()}function m($){var ce;if(!d||!c.value)return;const Q=c.value.getBoundingClientRect(),ie=((ce=u.value)==null?void 0:ce.w)??300;let K=$.clientX-Q.left-p,ue=$.clientY-Q.top-g;K=Math.max(ld-ie,Math.min(Q.width-ld,K)),ue=Math.max(0,Math.min(Q.height-Bc,ue)),a(e.id,K,ue)}function h(){d=!1,document.removeEventListener("mousemove",m),document.removeEventListener("mouseup",h)}let C=!1,b=0,M=0,O=0,L=0;const A=ze("");function U($){u.value.maximized||(i(e.id),C=!0,b=$.clientX,M=$.clientY,O=u.value.w,L=u.value.h,document.addEventListener("mousemove",S),document.addEventListener("mouseup",x),$.preventDefault(),$.stopPropagation())}function S($){if(!C)return;const ce=Math.max(pE,O+($.clientX-b)),Q=Math.max(mE,L+($.clientY-M));l(e.id,ce,Q),A.value=`${Math.round(ce)}×${Math.round(Q)}`}function x(){C=!1,A.value="",document.removeEventListener("mousemove",S),document.removeEventListener("mouseup",x),I.value++}const I=ze(0);Qe(vu,()=>{I.value++}),_r(()=>{var $;document.removeEventListener("mousemove",m),document.removeEventListener("mouseup",h),document.removeEventListener("mousemove",S),document.removeEventListener("mouseup",x),($=N.value)==null||$.removeEventListener("scroll",Z),ne()});const N=ze(null);function B($){if(e.canvas)return[];const ce=$.children[0];return ce?Array.from(ce.children):[]}function Z(){const $=N.value,ce=e.curvature??0;if(!$)return;const Q=B($);if(!Q.length)return;const ie=$.clientHeight,K=ie/2,ue=ce*.0038;Q.forEach(xe=>{if(!xe.dataset.origFs){const oe=getComputedStyle(xe);xe.dataset.origFs=oe.fontSize,xe.dataset.origLh=oe.lineHeight}if(ce===0){xe.style.fontSize="",xe.style.lineHeight="";return}const _e=xe.getBoundingClientRect(),Fe=$.getBoundingClientRect(),we=_e.top-Fe.top+_e.height/2,ke=Math.min(1,Math.abs(we-K)/(ie/2)),E=1+ue*Math.cos(ke*Math.PI/2),D=parseFloat(xe.dataset.origFs),z=xe.dataset.origLh,R=z==="normal"?D*1.4:parseFloat(z);isNaN(D)||(xe.style.fontSize=`${(D*E).toFixed(2)}px`),isNaN(R)||(xe.style.lineHeight=`${(R*E).toFixed(2)}px`)})}function ne(){const $=N.value;$&&B($).forEach(ce=>{ce.style.fontSize="",ce.style.lineHeight="",delete ce.dataset.origFs,delete ce.dataset.origLh})}Qe(()=>e.curvature,$=>{($??0)===0?ne():Z()}),Jn(()=>{var $;($=N.value)==null||$.addEventListener("scroll",Z,{passive:!0}),hn(Z)});function G(){s(e.id,!u.value.minimized),hn(()=>{I.value++})}function te(){o(e.id,!u.value.maximized),hn(()=>{I.value++})}function W(){r(e.id,!1)}function ye(){i(e.id)}return($,ce)=>u.value&&u.value.visible?(vt(),Tt("div",{key:0,id:`cc-${n.id}`,class:ba(["cc",{"cc-minimized":u.value.minimized,"cc-maximized":u.value.maximized,"cc-has-canvas":n.canvas}]),style:Cn(f.value),onMousedown:ye},[Je("div",{class:"cc-titlebar",onMousedown:_},[ce[0]||(ce[0]=Je("span",{class:"cc-status-dot"},null,-1)),Je("span",cE,Ut(n.title),1),A.value?(vt(),Tt("span",uE,Ut(A.value),1)):Un("",!0),Je("div",fE,[Je("button",{class:"cc-btn",title:"Minimize",onClick:Wr(G,["stop"])},"─"),Je("button",{class:"cc-btn cc-btn-max",title:u.value.maximized?"Restore":"Maximize",onClick:Wr(te,["stop"])},Ut(u.value.maximized?"⤡":"⤢"),9,dE),Je("button",{class:"cc-btn cc-btn-close",title:"Close",onClick:Wr(W,["stop"])},"✕")])],32),Zd(Je("div",hE,[Je("div",{ref_key:"bodyEl",ref:N,class:"cc-screen",onScroll:Z},[Gl($.$slots,"default",{resizeKey:I.value},void 0),ce[1]||(ce[1]=Je("div",{class:"cc-shine"},null,-1))],544)],512),[[Cg,!u.value.minimized]]),!u.value.minimized&&!u.value.maximized?(vt(),Tt("div",{key:0,class:"cc-resize",onMousedown:Wr(U,["stop"])},null,32)):Un("",!0)],46,lE)):Un("",!0)}}),cd=fs(gE,[["__scopeId","data-v-ca0af4ca"]]),xa={none:{bg:"rgba(0,0,0,0)",text:"#f0f8ff",dim:"#a0b8d0",left:"#ff9a9a",right:"#a0e8c0",neutral:"#a0b8d0",warn:"#ffd890",surface:"rgba(255,255,255,0.05)",border:"#2a3a50"},paper:{bg:"rgba(0,0,0,0)",text:"#222222",dim:"#888888",left:"#c0392b",right:"#1a8038",neutral:"#888888",warn:"#a06000",surface:"rgba(0,0,0,0.035)",border:"#dee2e6"},phosphor:{bg:"#060d06",text:"#80ff80",dim:"#3fbf3f",left:"#ff8080",right:"#a0ffa0",neutral:"#3fbf3f",warn:"#ffe66d",surface:"rgba(51,255,51,0.05)",border:"#0a250a"},amber:{bg:"#0a0700",text:"#ffd060",dim:"#b08020",left:"#ff8a5a",right:"#ffe6a0",neutral:"#b08020",warn:"#ff9f40",surface:"rgba(255,176,0,0.06)",border:"#3a2a00"}},ud=(n,e)=>e==="left"?n.left:e==="right"?n.right:!e||e==="neutral"?n.dim:e,It="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",yt=12;function Ul(n,e,t){const i=[];for(const r of e.split(`
`)){let s="";for(const o of r.split(" ")){const a=s?`${s} ${o}`:o;s&&n.measureText(a).width>t?(i.push(s),s=o):s=a}i.push(s)}return i}function bs(n,e,t,i,r,s){const o=Math.min(s,i/2,r/2);n.beginPath(),n.moveTo(e+o,t),n.lineTo(e+i-o,t),n.quadraticCurveTo(e+i,t,e+i,t+o),n.lineTo(e+i,t+r-o),n.quadraticCurveTo(e+i,t+r,e+i-o,t+r),n.lineTo(e+o,t+r),n.quadraticCurveTo(e,t+r,e,t+r-o),n.lineTo(e,t+o),n.quadraticCurveTo(e,t,e+o,t),n.closePath()}function vE(n,e){var t,i;const r=n.getContext("2d");if(!r)return 0;const s=e.dpr||1,o=n.width/s,a=n.height/s,l={...xa[e.theme]??xa.none,...e.colors??{}};r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,n.width,n.height),r.setTransform(s,0,0,s,0,0),r.fillStyle=l.bg,r.fillRect(0,0,o,a);const c=S=>S>0?l.right:S<0?l.left:l.neutral,u=c(e.value),f=(S,x=10)=>{e.glow&&(r.shadowColor=S,r.shadowBlur=x)},d=()=>{r.shadowBlur=0,r.shadowColor="transparent"},p=Math.max(40,o-yt*2);let g=yt;r.textBaseline="alphabetic",r.textAlign="left";const _=e.readout??`${e.value>0?"+":""}${e.value}`;r.font=`800 34px ${It}`;const m=r.measureText(_).width;r.fillStyle=u,f(u,14),r.fillText(_,yt,g+30),d();const h=yt+m+14;e.stance&&(r.font=`700 14px ${It}`,r.fillStyle=u,f(u,8),r.fillText(e.stance.toUpperCase(),h,g+15),d()),e.sub&&(r.font=`11px ${It}`,r.fillStyle=l.dim,r.fillText(e.sub,h,g+31)),g+=48,r.font=`700 9px ${It}`;const C=e.leftLabel.toUpperCase(),b=e.rightLabel.toUpperCase(),M=r.measureText(C).width,O=r.measureText(b).width,L=yt+M+8,A=o-yt-O-8,U=g+10;if(r.fillStyle=l.left,r.fillText(C,yt,U+3),r.fillStyle=l.right,r.textAlign="right",r.fillText(b,o-yt,U+3),r.textAlign="left",A-L>24){const S=r.createLinearGradient(L,0,A,0);S.addColorStop(0,l.left),S.addColorStop(.45,l.surface),S.addColorStop(.55,l.surface),S.addColorStop(1,l.right),bs(r,L,U-4,A-L,8,4),r.save(),r.globalAlpha=.5,r.fillStyle=S,r.fill(),r.restore(),r.strokeStyle=l.border,r.lineWidth=1,r.stroke();const x=(L+A)/2;r.strokeStyle=l.border,r.beginPath(),r.moveTo(x,U-8),r.lineTo(x,U+8),r.stroke();for(const ne of[.25,.75]){const G=L+ne*(A-L);r.beginPath(),r.moveTo(G,U-5),r.lineTo(G,U+5),r.stroke()}const I=e.max-e.min||1,N=Math.max(0,Math.min(1,(e.shown-e.min)/I)),B=L+N*(A-L),Z=c(e.shown);r.beginPath(),r.moveTo(B,U-10),r.lineTo(B-4.5,U-17),r.lineTo(B+4.5,U-17),r.closePath(),r.fillStyle=Z,r.fill(),r.beginPath(),r.arc(B,U,6.5,0,Math.PI*2),r.fillStyle=Z,f(Z,12),r.fill(),d(),r.strokeStyle=l.bg==="rgba(0,0,0,0)"?l.border:l.bg,r.lineWidth=2,r.stroke();for(const ne of e.marks??[]){const G=(ne.value-e.min)/I;if(G<0||G>1)continue;const te=L+G*(A-L),W=ud(l,ne.color);if(r.save(),r.setLineDash([2,2]),r.strokeStyle=W,r.lineWidth=1,r.beginPath(),r.moveTo(te,U-9),r.lineTo(te,U+9),r.stroke(),r.restore(),ne.label){r.font=`700 8px ${It}`,r.fillStyle=W;const ye=r.measureText(ne.label).width;r.fillText(ne.label,Math.max(L,Math.min(A-ye,te-ye/2)),U+20)}}}if(g+=(t=e.marks)!=null&&t.some(S=>S.label)?42:30,e.meter){const S=e.meter,x=S.min??0,I=S.max??1,N=I-x||1,B=S.tone==="up"?l.right:S.tone==="down"?l.left:S.tone==="warn"?l.warn:l.neutral;S.label&&(r.font=`700 9px ${It}`,r.fillStyle=l.dim,r.fillText(S.label.toUpperCase(),yt,g+9)),S.hint&&(r.font=`9px ${It}`,r.fillStyle=l.dim,r.textAlign="right",r.fillText(S.hint,o-yt,g+9),r.textAlign="left"),(S.label||S.hint)&&(g+=15),r.font=`700 12px ${It}`;const Z=S.valueText??(S.value==null?"—":String(S.value)),ne=r.measureText(Z).width,G=yt,te=o-yt-ne-10,W=g+6,ye=!!((i=S.thresholds)!=null&&i.some($=>$.label));if(te-G>24){if(bs(r,G,W-5,te-G,10,5),r.fillStyle=l.surface,r.fill(),r.strokeStyle=l.border,r.lineWidth=1,r.stroke(),S.value!=null){const $=Math.max(0,Math.min(1,(S.value-x)/N));$>0&&(r.save(),bs(r,G,W-5,te-G,10,5),r.clip(),r.globalAlpha=.7,r.fillStyle=B,f(B,8),r.fillRect(G,W-5,(te-G)*$,10),r.restore())}for(const $ of S.thresholds??[]){const ce=($.value-x)/N;if(ce<0||ce>1)continue;const Q=G+ce*(te-G),ie=ud(l,$.color);if(r.strokeStyle=ie,r.lineWidth=1,r.beginPath(),r.moveTo(Q,W-7),r.lineTo(Q,W+7),r.stroke(),$.label){r.font=`700 7.5px ${It}`,r.fillStyle=ie;const K=r.measureText($.label).width;r.fillText($.label,Math.max(G,Math.min(te-K,Q-K/2)),W+17)}}}r.font=`700 12px ${It}`,r.fillStyle=B,r.textAlign="right",f(B,8),r.fillText(Z,o-yt,W+4),d(),r.textAlign="left",g+=ye?32:22}if(e.caption){r.font=`600 11.5px ${It}`;const S=Ul(r,e.caption,p-18),x=S.length*15+12;bs(r,yt,g,p,x,4),r.fillStyle=l.surface,r.fill(),r.strokeStyle=e.value<0?l.left:l.border,r.lineWidth=1,r.stroke(),r.fillStyle=e.value<0?l.left:e.value>0?l.text:l.dim,S.forEach((I,N)=>r.fillText(I,yt+9,g+17+N*15)),g+=x+10}if(e.note){r.font=`10px ${It}`,r.fillStyle=l.dim;const S=Ul(r,e.note,p);S.forEach((x,I)=>r.fillText(x,yt,g+10+I*14)),g+=S.length*14+10}if(e.items.length){let S=yt;for(const x of e.items){const I=x.side==="left"?l.left:x.side==="right"?l.right:l.neutral,N=x.side==="left"?e.sideLetters[0]:x.side==="right"?e.sideLetters[1]:"";r.font=`700 10px ${It}`;const B=r.measureText(x.label).width;r.font=`700 8px ${It}`;const Z=N?r.measureText(N).width+6:0;r.font=`10px ${It}`;const ne=x.value?r.measureText(x.value).width:0,G=7+B+(N?4+Z:0)+(x.value?4+ne:0)+7;S+G>o-yt&&S>yt&&(S=yt,g+=23),bs(r,S,g,G,18,4),r.fillStyle=l.surface,r.fill(),r.strokeStyle=l.border,r.lineWidth=1,r.stroke(),r.fillStyle=I,r.fillRect(S,g+1,2,16);let te=S+7;r.font=`700 10px ${It}`,r.fillStyle=l.text,r.fillText(x.label,te,g+12.5),te+=B+4,N&&(r.font=`700 8px ${It}`,r.fillStyle=I,r.fillText(N,te+3,g+12),te+=Z+4),x.value&&(r.font=`10px ${It}`,r.fillStyle=x.tone==="up"?l.right:x.tone==="down"?l.left:l.dim,r.fillText(x.value,te,g+12.5)),S+=G+5}g+=18}else if(e.emptyText){r.font=`10px ${It}`,r.fillStyle=l.dim;const S=Ul(r,e.emptyText,p);S.forEach((x,I)=>r.fillText(x,yt,g+10+I*14)),g+=S.length*14}return g+yt}const _E=Qn({__name:"CathodeGauge",props:{theme:{default:"none"},curvature:{default:10},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},magnify:{type:Boolean,default:!1},value:{},min:{default:-1},max:{default:1},readout:{},stance:{},sub:{},leftLabel:{default:"−"},rightLabel:{default:"+"},sideLetters:{default:()=>["−","+"]},marks:{default:()=>[]},meter:{default:null},caption:{},note:{},items:{default:()=>[]},emptyText:{},colors:{},animate:{type:Boolean,default:!0}},setup(n){const e=n,t=ze(null),i=ze(null),r=()=>(e.min+e.max)/2,s=ze(e.animate?r():e.value);let o=0;function a(){if(cancelAnimationFrame(o),!e.animate){s.value=e.value,m();return}const I=()=>{const N=e.value-s.value;if(Math.abs(N)<.004){s.value=e.value,m();return}s.value+=N*.18,m(),o=requestAnimationFrame(I)};o=requestAnimationFrame(I)}Qe(()=>e.value,a);let l=null,c=!1;function u(){if(l){try{l.forceContextLoss()}catch{}try{l.dispose()}catch{}l=null}}let f,d;const p=new mu({paint:(I,{dpr:N,glow:B})=>vE(I,{dpr:N,theme:e.theme,colors:e.colors,glow:B,shown:s.value,value:e.value,min:e.min,max:e.max,readout:e.readout,stance:e.stance,sub:e.sub,leftLabel:e.leftLabel,rightLabel:e.rightLabel,sideLetters:e.sideLetters,marks:e.marks,meter:e.meter,caption:e.caption,note:e.note,items:e.items,emptyText:e.emptyText})});function g(){if(!(!i.value||!t.value)){try{l=new fu({canvas:i.value,antialias:!1,alpha:!0})}catch{c=!0}if(!c&&!l.getContext()&&(l.dispose(),l=null,c=!0),c){_();return}l.setPixelRatio(1),l.setClearColor(0,0),f=new du,d=new Oa(-1,1,1,-1,0,1),f.add(new rn(new Ln(2,2),p.material)),_()}}function _(){if(!t.value||!l&&!c)return;const I=t.value.clientWidth,N=t.value.clientHeight;p.resize(I,N)&&(l?(l.setPixelRatio(p.dpr),l.setSize(I,N)):i.value&&(i.value.width=p.canvas.width,i.value.height=p.canvas.height,i.value.style.width=I+"px",i.value.style.height=N+"px"),m())}function m(){if(!p.canvas.width)return;if(c){if(!i.value)return;p.paintOnly(!1);const N=i.value.getContext("2d");N&&(N.setTransform(1,0,0,1,0,0),N.clearRect(0,0,i.value.width,i.value.height),N.drawImage(p.canvas,0,0));return}if(!l)return;const I=e.theme==="paper";p.setLook({curvature:e.curvature,scanlines:e.scanlines&&!I,vignette:!I,magnify:e.magnify}),p.syncUniforms(),p.paint(e.glow),l.render(f,d)}Qe(()=>[e.theme,e.curvature,e.scanlines,e.glow,e.readout,e.stance,e.sub,e.leftLabel,e.rightLabel,e.sideLetters,e.marks,e.meter,e.caption,e.note,e.items,e.emptyText,e.colors,e.min,e.max],()=>m(),{deep:!0}),Qe(()=>e.magnify,I=>{I||p.setLens(null),m()});function h(I){!e.magnify||!i.value||(p.setLens(pu(I,i.value)),m())}function C(){p.setLens(null),m()}let b=null,M=null,O=0;const L=Bi("cathodeResetTick",ze(0));Qe(L,()=>A());function A(){cancelAnimationFrame(O),O=requestAnimationFrame(_)}function U(I){I.preventDefault()}function S(){l==null||l.dispose(),l=null,c=!1,g(),m()}Jn(()=>{hn(()=>{var I;g(),i.value&&(i.value.addEventListener("webglcontextlost",U),i.value.addEventListener("webglcontextrestored",S)),t.value&&(b=new ResizeObserver(()=>_()),b.observe(t.value),M=new IntersectionObserver(N=>{N.some(B=>B.isIntersecting)&&A()}),M.observe(t.value)),window.addEventListener("resize",A),(I=window.visualViewport)==null||I.addEventListener("resize",A),a()})}),_r(()=>{var I,N,B;cancelAnimationFrame(o),cancelAnimationFrame(O),(I=i.value)==null||I.removeEventListener("webglcontextlost",U),(N=i.value)==null||N.removeEventListener("webglcontextrestored",S),b==null||b.disconnect(),M==null||M.disconnect(),window.removeEventListener("resize",A),(B=window.visualViewport)==null||B.removeEventListener("resize",A),u(),p.dispose()});const x=it(()=>({background:(xa[e.theme]??xa.none).bg}));return(I,N)=>(vt(),Tt("div",{ref_key:"wrapEl",ref:t,class:"cathode-gauge-wrap",style:Cn(x.value)},[Je("canvas",{ref_key:"canvasEl",ref:i,class:"cathode-gauge-canvas",onMousemove:h,onMouseleave:C},null,544)],4))}}),fd=fs(_E,[["__scopeId","data-v-6c2fc3b2"]]),xE={bg:"#0d1520",border:"#2a3a50",text:"#c0d0e0",muted:"#6a7f96",accent:"#40a0f0",hover:"rgba(255,255,255,0.07)",divider:"#1e2a3a"},tt=188,qt=26,Et=24,ui=30,Ep=24,tr=qt+Et*3+ui+Ep,nr=22,Ts=6,_u="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",Ho=`11px ${_u}`,Nl=`9px ${_u}`,dd=`bold 9px ${_u}`,kn=14,bt=22,kr=10,hd=class kc{constructor(e,t={}){lt(this,"mesh"),lt(this,"shadow"),lt(this,"panel",null),lt(this,"canvas",document.createElement("canvas")),lt(this,"texture"),lt(this,"colors"),lt(this,"display",{curvature:0,scanlines:!1,glow:!1,magnify:!1}),lt(this,"hover",null),lt(this,"h",tr),lt(this,"cols",null),lt(this,"anchor",{x:0,y:0}),lt(this,"dpr",Math.min(window.devicePixelRatio||1,2)),lt(this,"scene",null),lt(this,"redraw",null),this.ppu=e,this.colors={...xE,...t},this.texture=new Zo(this.canvas),this.texture.colorSpace=Zt,this.mesh=new rn(new Ln(tt/e,tr/e),new da({map:this.texture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.mesh.renderOrder=1e6,this.mesh.visible=!1,this.shadow=new rn(new Ln((tt+kn*2)/e,(tr+kn*2)/e),new da({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.shadow.renderOrder=999999,this.shadow.position.z=-.04,this.mesh.add(this.shadow),this.layout(tr)}layout(e){var t;this.h=e;const i=this.dpr,r=this.ppu;this.canvas.width=Math.round(tt*i),this.canvas.height=Math.round(e*i),this.texture.dispose(),this.texture=new Zo(this.canvas),this.texture.colorSpace=Zt;const s=this.mesh.material;s.map=this.texture,s.needsUpdate=!0,this.mesh.geometry.dispose(),this.mesh.geometry=new Ln(tt/r,e/r);const o=document.createElement("canvas");o.width=Math.round((tt+kn*2)*i),o.height=Math.round((e+kn*2)*i);const a=o.getContext("2d");a.scale(i,i),a.shadowColor="rgba(0,0,0,0.55)",a.shadowBlur=kn*.8,a.shadowOffsetY=kn*.3,a.fillStyle="#000",a.fillRect(kn,kn,tt,e);const l=this.shadow.material;(t=l.map)==null||t.dispose(),l.map=new Zo(o),l.map.colorSpace=Zt,l.needsUpdate=!0,this.shadow.geometry.dispose(),this.shadow.geometry=new Ln((tt+kn*2)/r,(e+kn*2)/r)}colRows(){const e=this.cols??[];if(!e.length)return[{row:null,label:"NONE HIDDEN",muted:!0}];const t=e.slice(0,Ts).map(i=>({row:`col:${i.id}`,label:`↺ ${i.label.toUpperCase()}`}));return e.length>Ts&&t.push({row:null,label:`+${e.length-Ts} MORE`,muted:!0}),e.length>=2&&t.push({row:"cols-all",label:"↺ RESTORE ALL"}),t}heightFor(e){return tr+(e?nr+(e.length?Math.min(e.length,Ts)+(e.length>Ts?1:0)+(e.length>=2?1:0):1)*Et:0)}get all(){return!!this.scene}get isOpen(){return!!this.panel||!!this.scene}get height(){return this.h}setColors(e){this.colors={...this.colors,...e},this.panel&&this.draw()}open(e,t,i,r){this.close(),this.panel=e,this.display={...r},this.hover=null,this.anchor={x:t,y:i},this.cols=e.content.columns?e.content.columns.hidden().map(s=>({id:s.id,label:s.label})):null,this.layout(this.heightFor(this.cols)),this.place(),e.group.add(this.mesh),this.mesh.visible=!0,this.draw()}place(){const e=this.panel;if(!e)return;const t=e.content.width,i=e.content.height,r=Math.max(4,Math.min(this.anchor.x,t-tt-4)),s=Math.max(4,Math.min(this.anchor.y,i-this.h-4));this.mesh.position.set((r+tt/2-t/2)/this.ppu,(i/2-(s+this.h/2))/this.ppu,.06)}refreshColumns(){const e=this.panel;if(!(e!=null&&e.content.columns))return;this.cols=e.content.columns.hidden().map(i=>({id:i.id,label:i.label}));const t=this.heightFor(this.cols);t!==this.h&&(this.layout(t),this.place()),this.hover=null,this.draw()}openAll(e,t,i,r){this.close(),this.scene=e,this.redraw=r,this.display={...i},this.hover=null,this.cols=null,this.layout(tr),this.mesh.position.set(t.x+tt/2/this.ppu,t.y-tr/2/this.ppu,t.z+.06),e.add(this.mesh),this.mesh.visible=!0,this.draw()}close(){this.panel&&this.panel.group.remove(this.mesh),this.scene&&this.scene.remove(this.mesh),this.mesh.visible=!1,this.panel=null,this.scene=null,this.redraw=null,this.hover=null}update(e){this.display={...e},this.draw()}setHover(e){e!==this.hover&&(this.hover=e,this.draw())}rowAtUV(e,t){const i=e*tt,r=(1-t)*this.h,s=r-qt;if(s<0)return null;if(s<Et*3)return["scanlines","glow","magnify"][Math.floor(s/Et)];if(s-Et*3<ui){if(i>=tt-kr-bt)return"curve+";if(i>=tt-kr-bt-54-bt&&i<tt-kr-bt-54)return"curve-"}if(this.cols){const o=r-kc.COLS_Y-nr,a=this.colRows();if(o>=0&&o<a.length*Et)return a[Math.floor(o/Et)].row}return null}rowCentre(e){if(e==="cols-all"||e.startsWith("col:")){const t=this.colRows().findIndex(i=>i.row===e);return{x:90,y:kc.COLS_Y+nr+Et*(Math.max(0,t)+.5)}}switch(e){case"scanlines":return{x:90,y:qt+Et*.5};case"glow":return{x:90,y:qt+Et*1.5};case"magnify":return{x:90,y:qt+Et*2.5};case"curve-":return{x:tt-kr-bt-54-bt/2,y:qt+Et*3+ui/2};case"curve+":return{x:tt-kr-bt/2,y:qt+Et*3+ui/2}}return{x:90,y:qt}}draw(){var e,t;const i=Math.min(window.devicePixelRatio||1,2),r=this.colors,s=this.canvas.getContext("2d");s.setTransform(i,0,0,i,0,0);const o=this.h;s.clearRect(0,0,tt,o),s.fillStyle=r.bg,s.fillRect(0,0,tt,o),s.textBaseline="middle",s.fillStyle=r.accent,s.globalAlpha=.12,s.fillRect(1,1,tt-2,qt-2),s.globalAlpha=1,s.fillStyle=r.accent,s.font=dd,s.letterSpacing="2px",s.textAlign="left",s.fillText(this.scene?"● ALL PANELS":"● DISPLAY",10,qt/2),s.letterSpacing="0px",s.fillStyle=r.muted,s.font=Nl,s.textAlign="right",s.fillText(`CURVE ${this.display.curvature}`,tt-10,qt/2),s.strokeStyle=r.divider,s.beginPath(),s.moveTo(0,qt-.5),s.lineTo(tt,qt-.5),s.stroke(),[["scanlines","SCAN LINES",this.display.scanlines],["glow","GLOW",this.display.glow],["magnify","MAGNIFY (LENS)",this.display.magnify]].forEach(([d,p,g],_)=>{const m=qt+_*Et;this.hover===d&&(s.fillStyle=r.hover,s.fillRect(1,m,tt-2,Et));const h=10,C=m+(Et-12)/2;s.strokeStyle=g?r.accent:r.muted,s.lineWidth=1,s.strokeRect(h+.5,C+.5,11,11),g&&(s.fillStyle=r.accent,s.fillRect(h+2.5,C+2.5,7,7)),s.fillStyle=r.text,s.font=Ho,s.textAlign="left",s.fillText(p,30,m+Et/2)});const a=qt+Et*3;s.strokeStyle=r.divider,s.lineWidth=1,s.beginPath(),s.moveTo(0,a+.5),s.lineTo(tt,a+.5),s.stroke(),s.fillStyle=r.text,s.font=Ho,s.textAlign="left",s.fillText("BEND",10,a+ui/2);const l=(d,p,g)=>{const _=a+(ui-bt)/2;this.hover===d&&(s.fillStyle=r.hover,s.fillRect(p,_,bt,bt)),s.strokeStyle=this.hover===d?r.accent:r.border,s.lineWidth=1,s.strokeRect(p+.5,_+.5,bt-1,bt-1),s.strokeStyle=r.text,s.lineWidth=1.6,s.lineCap="round",s.beginPath(),s.moveTo(p+6,_+bt/2),s.lineTo(p+bt-6,_+bt/2),g&&(s.moveTo(p+bt/2,_+6),s.lineTo(p+bt/2,_+bt-6)),s.stroke()},c=tt-kr-bt,u=c-54-bt;l("curve-",u,!1),l("curve+",c,!0),s.fillStyle=r.text,s.font=Ho,s.textAlign="center",s.fillText(String(this.display.curvature),u+bt+27,a+ui/2);let f=a+ui;if(this.cols){s.strokeStyle=r.divider,s.lineWidth=1,s.beginPath(),s.moveTo(0,f+.5),s.lineTo(tt,f+.5),s.stroke(),s.fillStyle=r.accent,s.globalAlpha=.12,s.fillRect(1,f+1,tt-2,nr-2),s.globalAlpha=1,s.fillStyle=r.accent,s.font=dd,s.textAlign="left",s.letterSpacing="2px",s.fillText("● COLUMNS",10,f+nr/2),s.letterSpacing="0px",s.fillStyle=r.muted,s.font=Nl,s.textAlign="right",s.fillText(`HIDDEN ${this.cols.length}`,tt-10,f+nr/2),f+=nr;for(const d of this.colRows()){d.row&&this.hover===d.row&&(s.fillStyle=r.hover,s.fillRect(1,f,tt-2,Et)),s.fillStyle=d.muted?r.muted:d.row==="cols-all"?r.accent:r.text,s.font=Ho,s.textAlign="left";let p=d.label;for(;s.measureText(p).width>tt-20&&p.length>4;)p=p.slice(0,-2)+"…";s.fillText(p,10,f+Et/2),f+=Et}}s.strokeStyle=r.divider,s.lineWidth=1,s.beginPath(),s.moveTo(0,f+.5),s.lineTo(tt,f+.5),s.stroke(),s.fillStyle=r.muted,s.font=Nl,s.textAlign="left",s.fillText(this.cols?"DRAG A HEADER UP TO HIDE IT":"CMD+SHIFT +/−  BENDS THE PANEL",10,f+Ep/2),s.fillStyle="#000",s.globalAlpha=.09;for(let d=1;d<o;d+=3)s.fillRect(0,d,tt,1);s.globalAlpha=1,s.strokeStyle=r.border,s.lineWidth=1,s.strokeRect(.5,.5,tt-1,o-1),s.strokeStyle=r.accent,s.globalAlpha=.35,s.strokeRect(2.5,2.5,tt-5,o-5),s.globalAlpha=1,this.texture.needsUpdate=!0,(e=this.panel)==null||e.invalidate(),(t=this.redraw)==null||t.call(this)}dispose(){var e;this.close(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.texture.dispose(),this.shadow.geometry.dispose();const t=this.shadow.material;(e=t.map)==null||e.dispose(),t.dispose()}};lt(hd,"COLS_Y",qt+Et*3+ui),lt(hd,"width",tt);const ws=n=>`https://www.npmjs.com/package/${n}`,js=[{name:"cathode",scope:"@hetalhouse",tech:"Vue 3 · TypeScript · npm",flagship:!0,blurb:"A retro CRT curved-screen datagrid for the web. Barrel-distorted columns and phosphor theming fit more data per viewport — grids, logs, terminals, candles and gauges, all through one curved-glass pipeline.",url:"/cathode/",primaryLabel:"live demo →",links:[{label:"npm",url:ws("@hetalhouse/cathode"),external:!0},{label:"source",url:"https://github.com/hetalhouse/cathode",external:!0}]},{name:"indicators",scope:"@stratchai",tech:"TypeScript · npm",blurb:"Technical-indicators library for systematic trading — 37 scalar functions + 12 series variants (RSI, MACD, Supertrend, Bollinger…).",url:ws("@stratchai/indicators"),primaryLabel:"npm →",links:[{label:"source",url:"https://github.com/stratchai/indicators",external:!0}]},{name:"strategy-spec",scope:"@stratchai",tech:"TypeScript · npm",blurb:"A declarative strategy-spec language + code generator — compose trading strategies from indicators and rules, emit runnable code.",url:ws("@stratchai/strategy-spec"),primaryLabel:"npm →",links:[{label:"source",url:"https://github.com/stratchai/strategy-spec",external:!0}]},{name:"backtest",scope:"@stratchai",tech:"TypeScript · npm",blurb:"Walk-forward backtesting primitives — cohort loading and out-of-sample validation. Composes with the rest of the @stratchai suite.",url:ws("@stratchai/backtest"),primaryLabel:"npm →",links:[{label:"source",url:"https://github.com/stratchai/backtest",external:!0}]},{name:"fiddle",scope:"@hetalhouse",tech:"TypeScript · CLI · npm",blurb:"A CLI that turns framework experiments into a portfolio: scaffold a sandbox in one command, and <code>publish</code> assembles every fiddle — READMEs parsed into searchable info cards — into the interactive gallery.",url:"/fiddles/",primaryLabel:"the gallery it built →",links:[{label:"npm",url:ws("@hetalhouse/fiddle"),external:!0},{label:"source",url:"https://github.com/hetalhouse/fiddle",external:!0}]}],Hr={name:"strategy-referee",tech:"Vue · Vercel · MCP · hackathon",blurb:"An anti-hype crypto strategy evaluator: it <em>rejects</em> setups that don't match a narrow, walk-forward-validated edge family, then emits a backtestable spec. Also an agent-invokable MCP skill — built on the @stratchai suite for BNB Hack.",shot:"/resources/images/strategy-referee.png",live:"https://strategy-referee.vercel.app/",source:"https://github.com/bradyhouse/strategy-referee"};var SE={total:542};const ME=Qn({__name:"HeroTerminal",setup(n){Jn(()=>{var r;return(r=document.querySelector("#term input"))==null?void 0:r.setAttribute("aria-label","Terminal command")});const e=ze([{text:"cathode terminal — try `help`",level:"success"}]),t=["ls            list the libraries","open <name>   open one (cathode, fiddle, …)",`fiddles       the ${SE.total}-fiddle gallery`,"clear"];function i(r){const s=r.trim();if(e.value.push({text:`→ ${s}`}),!s)return;const[o,a]=s.split(/\s+/,2);if(o==="help")t.forEach(l=>e.value.push({text:l}));else if(o==="ls")js.forEach(l=>e.value.push({text:`${l.scope}/${l.name}`}));else if(o==="clear")e.value=[];else if(o==="fiddles")location.href="/fiddles/";else if(o==="open"){const l=js.find(c=>c.name===a);l?/^https?:/.test(l.url)?window.open(l.url,"_blank","noopener"):location.href=l.url:e.value.push({text:`no such library: ${a??""}`,level:"error"})}else e.value.push({text:`command not found: ${o}`,level:"error"})}return(r,s)=>(vt(),Xs(He($y),{entries:e.value,theme:"phosphor",curvature:14,"show-timestamps":!1,onSubmit:i},null,8,["entries"]))}}),yE={class:"island-grid"},EE={class:"sr-only"},bE=["href"],TE=Qn({__name:"LibGrid",setup(n){const e=[{field:"name",headerName:"Package",width:140,sortable:!0},{field:"scope",headerName:"Scope",width:130,sortable:!0,filter:!0},{field:"tech",headerName:"Stack",width:190,sortable:!0,filter:!0},{field:"blurb",headerName:"What it is",width:520,sortable:!1,wrap:!0}],t=js.map(r=>({...r,blurb:r.blurb.replace(/<[^>]+>/g,"")}));function i(r){/^https?:/.test(r.data.url)?window.open(r.data.url,"_blank","noopener"):location.href=r.data.url}return(r,s)=>(vt(),Tt(Nt,null,[Je("div",yE,[At(He(Ny),{"column-defs":e,"row-data":He(t),theme:"phosphor",curvature:10,pagination:!1,onRowClicked:i},null,8,["row-data"])]),Je("ul",EE,[(vt(!0),Tt(Nt,null,lh(He(js),o=>(vt(),Tt("li",{key:o.name},[Je("a",{href:o.url},Ut(o.scope)+"/"+Ut(o.name)+" — "+Ut(o.blurb.replace(/<[^>]+>/g,"")),9,bE)]))),128))])],64))}});var wE={total:542,live:248,frameworks:27,libs:5};const AE={class:"gauge-row"},RE={class:"gauge"},CE={class:"gauge"},PE={class:"sr-only"},LE=Qn({__name:"StatsGauges",setup(n){const e=wE,t=!matchMedia("(prefers-reduced-motion: reduce)").matches,i=[...new Set(js.map(r=>r.scope))].join(" · ");return(r,s)=>(vt(),Tt(Nt,null,[Je("div",AE,[Je("div",RE,[At(He(fd),{theme:"phosphor",curvature:8,animate:t,value:He(e).live,min:0,max:He(e).total,readout:String(He(e).live),stance:"run live in the browser",sub:`of ${He(e).total} fiddles · ${He(e).frameworks} frameworks`,"left-label":"0","right-label":String(He(e).total)},null,8,["value","max","readout","sub","right-label"])]),Je("div",CE,[At(He(fd),{theme:"phosphor",curvature:8,animate:t,value:He(e).libs,min:0,max:He(e).libs,readout:String(He(e).libs),stance:"libraries on npm",sub:He(i),"left-label":"0","right-label":String(He(e).libs)},null,8,["value","max","readout","sub","right-label"])])]),Je("p",PE,Ut(He(e).live)+" of "+Ut(He(e).total)+" fiddles run live across "+Ut(He(e).frameworks)+" frameworks and languages; "+Ut(He(e).libs)+" libraries published on npm.",1)],64))}}),DE={class:"win-body"},IE=["href"],UE={class:"tech"},NE=["innerHTML"],FE={class:"go"},OE=["href"],BE=["href"],pd=560,zE=Qn({__name:"ProjectsWorkspace",setup(n){const e=ze(null),t=ze(null);oh(()=>{var l;const r=((l=document.getElementById("projects"))==null?void 0:l.clientWidth)||1e3,s=Math.min(520,Math.round(r*.5)),o=Math.min(480,Math.round(r*.46)),a={visible:!0,minimized:!1,maximized:!1};t.value={referee:{...a,x:12,y:12,w:s,h:pd-96,zIndex:1},cathode:{...a,x:r-o-12,y:34,w:o,h:pd-96,zIndex:2}}});const i={referee:"strategy-referee",cathode:"cathode — live demo"};return(r,s)=>(vt(),Tt("div",{ref_key:"host",ref:e,class:"island-ws"},[t.value?(vt(),Xs(He(aE),{key:0,"storage-key":"bradyhouse.site.layout.v1","initial-layout":t.value,"container-titles":i},{default:Ns(()=>[At(He(cd),{id:"referee",title:"strategy-referee"},{default:Ns(()=>[Je("div",DE,[Je("a",{href:He(Hr).live,target:"_blank",rel:"noopener",class:"win-shot",style:Cn({backgroundImage:`url(${He(Hr).shot})`}),"aria-label":"strategy-referee screenshot"},null,12,IE),Je("span",UE,Ut(He(Hr).tech),1),Je("p",{innerHTML:He(Hr).blurb},null,8,NE),Je("div",FE,[Je("a",{href:He(Hr).live,target:"_blank",rel:"noopener"},"live →",8,OE),Je("a",{class:"src",href:He(Hr).source,target:"_blank",rel:"noopener"},"source",8,BE)])])]),_:1}),At(He(cd),{id:"cathode",title:"cathode — live demo"},{default:Ns(()=>[...s[0]||(s[0]=[Je("iframe",{class:"win-frame",src:"/cathode/",title:"cathode live demo",loading:"lazy"},null,-1)])]),_:1})]),_:1},8,["initial-layout"])):Un("",!0)],512))}});function kE(){try{const n=document.createElement("canvas");return!!(n.getContext("webgl2")||n.getContext("webgl"))}catch{return!1}}function Vo(n,e,t="all"){if(!n)return;const i=n.innerHTML,r=matchMedia(t);let s=null;const o=()=>{r.matches&&!s?(n.replaceChildren(),s=Qg(e),s.mount(n)):!r.matches&&s&&(s.unmount(),s=null,n.innerHTML=i)};r.addEventListener("change",o),o()}const As=n=>document.getElementById(n),md="(min-width: 701px)",gd=()=>document.documentElement.classList.add("no-islands");var vd;if(!kE())(vd=As("term"))==null||vd.remove(),gd();else try{Vo(As("term"),ME),Vo(As("libs"),TE,md),Vo(As("stats"),LE),Vo(As("projects"),zE,md)}catch(n){console.error(n),gd()}
