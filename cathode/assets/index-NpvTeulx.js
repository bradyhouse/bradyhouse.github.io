var zm=Object.defineProperty;var Hm=(n,e,t)=>e in n?zm(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Oe=(n,e,t)=>Hm(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
* @vue/shared v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Tu(n){const e=Object.create(null);for(const t of n.split(","))e[t]=1;return t=>t in e}const bt={},Ar=[],Si=()=>{},Md=()=>!1,tl=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),nl=n=>n.startsWith("onUpdate:"),Xt=Object.assign,Au=(n,e)=>{const t=n.indexOf(e);t>-1&&n.splice(t,1)},Vm=Object.prototype.hasOwnProperty,vt=(n,e)=>Vm.call(n,e),Je=Array.isArray,Cr=n=>No(n)==="[object Map]",$r=n=>No(n)==="[object Set]",lh=n=>No(n)==="[object Date]",it=n=>typeof n=="function",Ot=n=>typeof n=="string",ai=n=>typeof n=="symbol",_t=n=>n!==null&&typeof n=="object",Sd=n=>(_t(n)||it(n))&&it(n.then)&&it(n.catch),bd=Object.prototype.toString,No=n=>bd.call(n),Gm=n=>No(n).slice(8,-1),wd=n=>No(n)==="[object Object]",Cu=n=>Ot(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,go=Tu(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),il=n=>{const e=Object.create(null);return t=>e[t]||(e[t]=n(t))},Wm=/-\w/g,si=il(n=>n.replace(Wm,e=>e.slice(1).toUpperCase())),Xm=/\B([A-Z])/g,Es=il(n=>n.replace(Xm,"-$1").toLowerCase()),Ed=il(n=>n.charAt(0).toUpperCase()+n.slice(1)),yl=il(n=>n?`on${Ed(n)}`:""),Mi=(n,e)=>!Object.is(n,e),Ta=(n,...e)=>{for(let t=0;t<n.length;t++)n[t](...e)},Td=(n,e,t,i=!1)=>{Object.defineProperty(n,e,{configurable:!0,enumerable:!1,writable:i,value:t})},sl=n=>{const e=parseFloat(n);return isNaN(e)?n:e},Ym=n=>{const e=Ot(n)?Number(n):NaN;return isNaN(e)?n:e};let ch;const rl=()=>ch||(ch=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Bn(n){if(Je(n)){const e={};for(let t=0;t<n.length;t++){const i=n[t],s=Ot(i)?jm(i):Bn(i);if(s)for(const r in s)e[r]=s[r]}return e}else if(Ot(n)||_t(n))return n}const $m=/;(?![^(]*\))/g,qm=/:([^]+)/,Km=/\/\*[^]*?\*\//g;function jm(n){const e={};return n.replace(Km,"").split($m).forEach(t=>{if(t){const i=t.split(qm);i.length>1&&(e[i[0].trim()]=i[1].trim())}}),e}function Vt(n){let e="";if(Ot(n))e=n;else if(Je(n))for(let t=0;t<n.length;t++){const i=Vt(n[t]);i&&(e+=i+" ")}else if(_t(n))for(const t in n)n[t]&&(e+=t+" ");return e.trim()}const Zm="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",Jm=Tu(Zm);function Ad(n){return!!n||n===""}function Qm(n,e){if(n.length!==e.length)return!1;let t=!0;for(let i=0;t&&i<n.length;i++)t=qr(n[i],e[i]);return t}function qr(n,e){if(n===e)return!0;let t=lh(n),i=lh(e);if(t||i)return t&&i?n.getTime()===e.getTime():!1;if(t=ai(n),i=ai(e),t||i)return n===e;if(t=Je(n),i=Je(e),t||i)return t&&i?Qm(n,e):!1;if(t=_t(n),i=_t(e),t||i){if(!t||!i)return!1;const s=Object.keys(n).length,r=Object.keys(e).length;if(s!==r)return!1;for(const o in n){const a=n.hasOwnProperty(o),l=e.hasOwnProperty(o);if(a&&!l||!a&&l||!qr(n[o],e[o]))return!1}}return String(n)===String(e)}function Ru(n,e){return n.findIndex(t=>qr(t,e))}const Cd=n=>!!(n&&n.__v_isRef===!0),cn=n=>Ot(n)?n:n==null?"":Je(n)||_t(n)&&(n.toString===bd||!it(n.toString))?Cd(n)?cn(n.value):JSON.stringify(n,Rd,2):String(n),Rd=(n,e)=>Cd(e)?Rd(n,e.value):Cr(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((t,[i,s],r)=>(t[Ml(i,r)+" =>"]=s,t),{})}:$r(e)?{[`Set(${e.size})`]:[...e.values()].map(t=>Ml(t))}:ai(e)?Ml(e):_t(e)&&!Je(e)&&!wd(e)?String(e):e,Ml=(n,e="")=>{var t;return ai(n)?`Symbol(${(t=n.description)!=null?t:e})`:n};/**
* @vue/reactivity v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Pn;class Pd{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.__v_skip=!0,this.parent=Pn,!e&&Pn&&(this.index=(Pn.scopes||(Pn.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes)for(e=0,t=this.scopes.length;e<t;e++)this.scopes[e].pause();for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes)for(e=0,t=this.scopes.length;e<t;e++)this.scopes[e].resume();for(e=0,t=this.effects.length;e<t;e++)this.effects[e].resume()}}run(e){if(this._active){const t=Pn;try{return Pn=this,e()}finally{Pn=t}}}on(){++this._on===1&&(this.prevScope=Pn,Pn=this)}off(){this._on>0&&--this._on===0&&(Pn=this.prevScope,this.prevScope=void 0)}stop(e){if(this._active){this._active=!1;let t,i;for(t=0,i=this.effects.length;t<i;t++)this.effects[t].stop();for(this.effects.length=0,t=0,i=this.cleanups.length;t<i;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){for(t=0,i=this.scopes.length;t<i;t++)this.scopes[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function ol(n){return new Pd(n)}function eg(){return Pn}let Et;const Sl=new WeakSet;class Dd{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Pn&&Pn.active&&Pn.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Sl.has(this)&&(Sl.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Id(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,uh(this),Ud(this);const e=Et,t=ri;Et=this,ri=!0;try{return this.fn()}finally{Fd(this),Et=e,ri=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Lu(e);this.deps=this.depsTail=void 0,uh(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Sl.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){_c(this)&&this.run()}get dirty(){return _c(this)}}let Ld=0,vo,_o;function Id(n,e=!1){if(n.flags|=8,e){n.next=_o,_o=n;return}n.next=vo,vo=n}function Pu(){Ld++}function Du(){if(--Ld>0)return;if(_o){let e=_o;for(_o=void 0;e;){const t=e.next;e.next=void 0,e.flags&=-9,e=t}}let n;for(;vo;){let e=vo;for(vo=void 0;e;){const t=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(i){n||(n=i)}e=t}}if(n)throw n}function Ud(n){for(let e=n.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function Fd(n){let e,t=n.depsTail,i=t;for(;i;){const s=i.prevDep;i.version===-1?(i===t&&(t=s),Lu(i),tg(i)):e=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=s}n.deps=e,n.depsTail=t}function _c(n){for(let e=n.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(Nd(e.dep.computed)||e.dep.version!==e.version))return!0;return!!n._dirty}function Nd(n){if(n.flags&4&&!(n.flags&16)||(n.flags&=-17,n.globalVersion===Eo)||(n.globalVersion=Eo,!n.isSSR&&n.flags&128&&(!n.deps&&!n._dirty||!_c(n))))return;n.flags|=2;const e=n.dep,t=Et,i=ri;Et=n,ri=!0;try{Ud(n);const s=n.fn(n._value);(e.version===0||Mi(s,n._value))&&(n.flags|=128,n._value=s,e.version++)}catch(s){throw e.version++,s}finally{Et=t,ri=i,Fd(n),n.flags&=-3}}function Lu(n,e=!1){const{dep:t,prevSub:i,nextSub:s}=n;if(i&&(i.nextSub=s,n.prevSub=void 0),s&&(s.prevSub=i,n.nextSub=void 0),t.subs===n&&(t.subs=i,!i&&t.computed)){t.computed.flags&=-5;for(let r=t.computed.deps;r;r=r.nextDep)Lu(r,!0)}!e&&!--t.sc&&t.map&&t.map.delete(t.key)}function tg(n){const{prevDep:e,nextDep:t}=n;e&&(e.nextDep=t,n.prevDep=void 0),t&&(t.prevDep=e,n.nextDep=void 0)}let ri=!0;const Od=[];function Yi(){Od.push(ri),ri=!1}function $i(){const n=Od.pop();ri=n===void 0?!0:n}function uh(n){const{cleanup:e}=n;if(n.cleanup=void 0,e){const t=Et;Et=void 0;try{e()}finally{Et=t}}}let Eo=0;class ng{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Iu{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!Et||!ri||Et===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==Et)t=this.activeLink=new ng(Et,this),Et.deps?(t.prevDep=Et.depsTail,Et.depsTail.nextDep=t,Et.depsTail=t):Et.deps=Et.depsTail=t,Bd(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const i=t.nextDep;i.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=i),t.prevDep=Et.depsTail,t.nextDep=void 0,Et.depsTail.nextDep=t,Et.depsTail=t,Et.deps===t&&(Et.deps=i)}return t}trigger(e){this.version++,Eo++,this.notify(e)}notify(e){Pu();try{for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{Du()}}}function Bd(n){if(n.dep.sc++,n.sub.flags&4){const e=n.dep.computed;if(e&&!n.dep.subs){e.flags|=20;for(let i=e.deps;i;i=i.nextDep)Bd(i)}const t=n.dep.subs;t!==n&&(n.prevSub=t,t&&(t.nextSub=n)),n.dep.subs=n}}const xc=new WeakMap,Ys=Symbol(""),yc=Symbol(""),To=Symbol("");function un(n,e,t){if(ri&&Et){let i=xc.get(n);i||xc.set(n,i=new Map);let s=i.get(t);s||(i.set(t,s=new Iu),s.map=i,s.key=t),s.track()}}function Oi(n,e,t,i,s,r){const o=xc.get(n);if(!o){Eo++;return}const a=l=>{l&&l.trigger()};if(Pu(),e==="clear")o.forEach(a);else{const l=Je(n),c=l&&Cu(t);if(l&&t==="length"){const u=Number(i);o.forEach((h,f)=>{(f==="length"||f===To||!ai(f)&&f>=u)&&a(h)})}else switch((t!==void 0||o.has(void 0))&&a(o.get(t)),c&&a(o.get(To)),e){case"add":l?c&&a(o.get("length")):(a(o.get(Ys)),Cr(n)&&a(o.get(yc)));break;case"delete":l||(a(o.get(Ys)),Cr(n)&&a(o.get(yc)));break;case"set":Cr(n)&&a(o.get(Ys));break}}Du()}function rr(n){const e=dt(n);return e===n?e:(un(e,"iterate",To),Yn(n)?e:e.map(li))}function al(n){return un(n=dt(n),"iterate",To),n}function _i(n,e){return qi(n)?Or($s(n)?li(e):e):li(e)}const ig={__proto__:null,[Symbol.iterator](){return bl(this,Symbol.iterator,n=>_i(this,n))},concat(...n){return rr(this).concat(...n.map(e=>Je(e)?rr(e):e))},entries(){return bl(this,"entries",n=>(n[1]=_i(this,n[1]),n))},every(n,e){return Ti(this,"every",n,e,void 0,arguments)},filter(n,e){return Ti(this,"filter",n,e,t=>t.map(i=>_i(this,i)),arguments)},find(n,e){return Ti(this,"find",n,e,t=>_i(this,t),arguments)},findIndex(n,e){return Ti(this,"findIndex",n,e,void 0,arguments)},findLast(n,e){return Ti(this,"findLast",n,e,t=>_i(this,t),arguments)},findLastIndex(n,e){return Ti(this,"findLastIndex",n,e,void 0,arguments)},forEach(n,e){return Ti(this,"forEach",n,e,void 0,arguments)},includes(...n){return wl(this,"includes",n)},indexOf(...n){return wl(this,"indexOf",n)},join(n){return rr(this).join(n)},lastIndexOf(...n){return wl(this,"lastIndexOf",n)},map(n,e){return Ti(this,"map",n,e,void 0,arguments)},pop(){return eo(this,"pop")},push(...n){return eo(this,"push",n)},reduce(n,...e){return hh(this,"reduce",n,e)},reduceRight(n,...e){return hh(this,"reduceRight",n,e)},shift(){return eo(this,"shift")},some(n,e){return Ti(this,"some",n,e,void 0,arguments)},splice(...n){return eo(this,"splice",n)},toReversed(){return rr(this).toReversed()},toSorted(n){return rr(this).toSorted(n)},toSpliced(...n){return rr(this).toSpliced(...n)},unshift(...n){return eo(this,"unshift",n)},values(){return bl(this,"values",n=>_i(this,n))}};function bl(n,e,t){const i=al(n),s=i[e]();return i!==n&&!Yn(n)&&(s._next=s.next,s.next=()=>{const r=s._next();return r.done||(r.value=t(r.value)),r}),s}const sg=Array.prototype;function Ti(n,e,t,i,s,r){const o=al(n),a=o!==n&&!Yn(n),l=o[e];if(l!==sg[e]){const h=l.apply(n,r);return a?li(h):h}let c=t;o!==n&&(a?c=function(h,f){return t.call(this,_i(n,h),f,n)}:t.length>2&&(c=function(h,f){return t.call(this,h,f,n)}));const u=l.call(o,c,i);return a&&s?s(u):u}function hh(n,e,t,i){const s=al(n),r=s!==n&&!Yn(n);let o=t,a=!1;s!==n&&(r?(a=i.length===0,o=function(c,u,h){return a&&(a=!1,c=_i(n,c)),t.call(this,c,_i(n,u),h,n)}):t.length>3&&(o=function(c,u,h){return t.call(this,c,u,h,n)}));const l=s[e](o,...i);return a?_i(n,l):l}function wl(n,e,t){const i=dt(n);un(i,"iterate",To);const s=i[e](...t);return(s===-1||s===!1)&&Nu(t[0])?(t[0]=dt(t[0]),i[e](...t)):s}function eo(n,e,t=[]){Yi(),Pu();const i=dt(n)[e].apply(n,t);return Du(),$i(),i}const rg=Tu("__proto__,__v_isRef,__isVue"),kd=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(ai));function og(n){ai(n)||(n=String(n));const e=dt(this);return un(e,"has",n),e.hasOwnProperty(n)}class zd{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,i){if(t==="__v_skip")return e.__v_skip;const s=this._isReadonly,r=this._isShallow;if(t==="__v_isReactive")return!s;if(t==="__v_isReadonly")return s;if(t==="__v_isShallow")return r;if(t==="__v_raw")return i===(s?r?gg:Wd:r?Gd:Vd).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(i)?e:void 0;const o=Je(e);if(!s){let l;if(o&&(l=ig[t]))return l;if(t==="hasOwnProperty")return og}const a=Reflect.get(e,t,mn(e)?e:i);if((ai(t)?kd.has(t):rg(t))||(s||un(e,"get",t),r))return a;if(mn(a)){const l=o&&Cu(t)?a:a.value;return s&&_t(l)?Sc(l):l}return _t(a)?s?Sc(a):Rr(a):a}}class Hd extends zd{constructor(e=!1){super(!1,e)}set(e,t,i,s){let r=e[t];const o=Je(e)&&Cu(t);if(!this._isShallow){const c=qi(r);if(!Yn(i)&&!qi(i)&&(r=dt(r),i=dt(i)),!o&&mn(r)&&!mn(i))return c||(r.value=i),!0}const a=o?Number(t)<e.length:vt(e,t),l=Reflect.set(e,t,i,mn(e)?e:s);return e===dt(s)&&(a?Mi(i,r)&&Oi(e,"set",t,i):Oi(e,"add",t,i)),l}deleteProperty(e,t){const i=vt(e,t);e[t];const s=Reflect.deleteProperty(e,t);return s&&i&&Oi(e,"delete",t,void 0),s}has(e,t){const i=Reflect.has(e,t);return(!ai(t)||!kd.has(t))&&un(e,"has",t),i}ownKeys(e){return un(e,"iterate",Je(e)?"length":Ys),Reflect.ownKeys(e)}}class ag extends zd{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}}const lg=new Hd,cg=new ag,ug=new Hd(!0);const Mc=n=>n,Wo=n=>Reflect.getPrototypeOf(n);function hg(n,e,t){return function(...i){const s=this.__v_raw,r=dt(s),o=Cr(r),a=n==="entries"||n===Symbol.iterator&&o,l=n==="keys"&&o,c=s[n](...i),u=t?Mc:e?Or:li;return!e&&un(r,"iterate",l?yc:Ys),Xt(Object.create(c),{next(){const{value:h,done:f}=c.next();return f?{value:h,done:f}:{value:a?[u(h[0]),u(h[1])]:u(h),done:f}}})}}function Xo(n){return function(...e){return n==="delete"?!1:n==="clear"?void 0:this}}function fg(n,e){const t={get(s){const r=this.__v_raw,o=dt(r),a=dt(s);n||(Mi(s,a)&&un(o,"get",s),un(o,"get",a));const{has:l}=Wo(o),c=e?Mc:n?Or:li;if(l.call(o,s))return c(r.get(s));if(l.call(o,a))return c(r.get(a));r!==o&&r.get(s)},get size(){const s=this.__v_raw;return!n&&un(dt(s),"iterate",Ys),s.size},has(s){const r=this.__v_raw,o=dt(r),a=dt(s);return n||(Mi(s,a)&&un(o,"has",s),un(o,"has",a)),s===a?r.has(s):r.has(s)||r.has(a)},forEach(s,r){const o=this,a=o.__v_raw,l=dt(a),c=e?Mc:n?Or:li;return!n&&un(l,"iterate",Ys),a.forEach((u,h)=>s.call(r,c(u),c(h),o))}};return Xt(t,n?{add:Xo("add"),set:Xo("set"),delete:Xo("delete"),clear:Xo("clear")}:{add(s){const r=dt(this),o=Wo(r),a=dt(s),l=!e&&!Yn(s)&&!qi(s)?a:s;return o.has.call(r,l)||Mi(s,l)&&o.has.call(r,s)||Mi(a,l)&&o.has.call(r,a)||(r.add(l),Oi(r,"add",l,l)),this},set(s,r){!e&&!Yn(r)&&!qi(r)&&(r=dt(r));const o=dt(this),{has:a,get:l}=Wo(o);let c=a.call(o,s);c||(s=dt(s),c=a.call(o,s));const u=l.call(o,s);return o.set(s,r),c?Mi(r,u)&&Oi(o,"set",s,r):Oi(o,"add",s,r),this},delete(s){const r=dt(this),{has:o,get:a}=Wo(r);let l=o.call(r,s);l||(s=dt(s),l=o.call(r,s)),a&&a.call(r,s);const c=r.delete(s);return l&&Oi(r,"delete",s,void 0),c},clear(){const s=dt(this),r=s.size!==0,o=s.clear();return r&&Oi(s,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(s=>{t[s]=hg(s,n,e)}),t}function Uu(n,e){const t=fg(n,e);return(i,s,r)=>s==="__v_isReactive"?!n:s==="__v_isReadonly"?n:s==="__v_raw"?i:Reflect.get(vt(t,s)&&s in i?t:i,s,r)}const dg={get:Uu(!1,!1)},pg={get:Uu(!1,!0)},mg={get:Uu(!0,!1)};const Vd=new WeakMap,Gd=new WeakMap,Wd=new WeakMap,gg=new WeakMap;function vg(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function _g(n){return n.__v_skip||!Object.isExtensible(n)?0:vg(Gm(n))}function Rr(n){return qi(n)?n:Fu(n,!1,lg,dg,Vd)}function ll(n){return Fu(n,!1,ug,pg,Gd)}function Sc(n){return Fu(n,!0,cg,mg,Wd)}function Fu(n,e,t,i,s){if(!_t(n)||n.__v_raw&&!(e&&n.__v_isReactive))return n;const r=_g(n);if(r===0)return n;const o=s.get(n);if(o)return o;const a=new Proxy(n,r===2?i:t);return s.set(n,a),a}function $s(n){return qi(n)?$s(n.__v_raw):!!(n&&n.__v_isReactive)}function qi(n){return!!(n&&n.__v_isReadonly)}function Yn(n){return!!(n&&n.__v_isShallow)}function Nu(n){return n?!!n.__v_raw:!1}function dt(n){const e=n&&n.__v_raw;return e?dt(e):n}function xg(n){return!vt(n,"__v_skip")&&Object.isExtensible(n)&&Td(n,"__v_skip",!0),n}const li=n=>_t(n)?Rr(n):n,Or=n=>_t(n)?Sc(n):n;function mn(n){return n?n.__v_isRef===!0:!1}function Ce(n){return yg(n,!1)}function yg(n,e){return mn(n)?n:new Mg(n,e)}class Mg{constructor(e,t){this.dep=new Iu,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:dt(e),this._value=t?e:li(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){const t=this._rawValue,i=this.__v_isShallow||Yn(e)||qi(e);e=i?e:dt(e),Mi(e,t)&&(this._rawValue=e,this._value=i?e:li(e),this.dep.trigger())}}function xt(n){return mn(n)?n.value:n}const Sg={get:(n,e,t)=>e==="__v_raw"?n:xt(Reflect.get(n,e,t)),set:(n,e,t,i)=>{const s=n[e];return mn(s)&&!mn(t)?(s.value=t,!0):Reflect.set(n,e,t,i)}};function Xd(n){return $s(n)?n:new Proxy(n,Sg)}class bg{constructor(e,t,i){this.fn=e,this.setter=t,this._value=void 0,this.dep=new Iu(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Eo-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&Et!==this)return Id(this,!0),!0}get value(){const e=this.dep.track();return Nd(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function wg(n,e,t=!1){let i,s;return it(n)?i=n:(i=n.get,s=n.set),new bg(i,s,t)}const Yo={},Oa=new WeakMap;let Os;function Eg(n,e=!1,t=Os){if(t){let i=Oa.get(t);i||Oa.set(t,i=[]),i.push(n)}}function Tg(n,e,t=bt){const{immediate:i,deep:s,once:r,scheduler:o,augmentJob:a,call:l}=t,c=_=>s?_:Yn(_)||s===!1||s===0?Bi(_,1):Bi(_);let u,h,f,m,g=!1,v=!1;if(mn(n)?(h=()=>n.value,g=Yn(n)):$s(n)?(h=()=>c(n),g=!0):Je(n)?(v=!0,g=n.some(_=>$s(_)||Yn(_)),h=()=>n.map(_=>{if(mn(_))return _.value;if($s(_))return c(_);if(it(_))return l?l(_,2):_()})):it(n)?e?h=l?()=>l(n,2):n:h=()=>{if(f){Yi();try{f()}finally{$i()}}const _=Os;Os=u;try{return l?l(n,3,[m]):n(m)}finally{Os=_}}:h=Si,e&&s){const _=h,D=s===!0?1/0:s;h=()=>Bi(_(),D)}const p=eg(),d=()=>{u.stop(),p&&p.active&&Au(p.effects,u)};if(r&&e){const _=e;e=(...D)=>{_(...D),d()}}let x=v?new Array(n.length).fill(Yo):Yo;const b=_=>{if(!(!(u.flags&1)||!u.dirty&&!_))if(e){const D=u.run();if(s||g||(v?D.some((T,E)=>Mi(T,x[E])):Mi(D,x))){f&&f();const T=Os;Os=u;try{const E=[D,x===Yo?void 0:v&&x[0]===Yo?[]:x,m];x=D,l?l(e,3,E):e(...E)}finally{Os=T}}}else u.run()};return a&&a(b),u=new Dd(h),u.scheduler=o?()=>o(b,!1):b,m=_=>Eg(_,!1,u),f=u.onStop=()=>{const _=Oa.get(u);if(_){if(l)l(_,4);else for(const D of _)D();Oa.delete(u)}},e?i?b(!0):x=u.run():o?o(b.bind(null,!0),!0):u.run(),d.pause=u.pause.bind(u),d.resume=u.resume.bind(u),d.stop=d,d}function Bi(n,e=1/0,t){if(e<=0||!_t(n)||n.__v_skip||(t=t||new Map,(t.get(n)||0)>=e))return n;if(t.set(n,e),e--,mn(n))Bi(n.value,e,t);else if(Je(n))for(let i=0;i<n.length;i++)Bi(n[i],e,t);else if($r(n)||Cr(n))n.forEach(i=>{Bi(i,e,t)});else if(wd(n)){for(const i in n)Bi(n[i],e,t);for(const i of Object.getOwnPropertySymbols(n))Object.prototype.propertyIsEnumerable.call(n,i)&&Bi(n[i],e,t)}return n}/**
* @vue/runtime-core v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Oo(n,e,t,i){try{return i?n(...i):n()}catch(s){cl(s,e,t)}}function ci(n,e,t,i){if(it(n)){const s=Oo(n,e,t,i);return s&&Sd(s)&&s.catch(r=>{cl(r,e,t)}),s}if(Je(n)){const s=[];for(let r=0;r<n.length;r++)s.push(ci(n[r],e,t,i));return s}}function cl(n,e,t,i=!0){const s=e?e.vnode:null,{errorHandler:r,throwUnhandledErrorInProduction:o}=e&&e.appContext.config||bt;if(e){let a=e.parent;const l=e.proxy,c=`https://vuejs.org/error-reference/#runtime-${t}`;for(;a;){const u=a.ec;if(u){for(let h=0;h<u.length;h++)if(u[h](n,l,c)===!1)return}a=a.parent}if(r){Yi(),Oo(r,null,10,[n,l,c]),$i();return}}Ag(n,t,s,i,o)}function Ag(n,e,t,i=!0,s=!1){if(s)throw n;console.error(n)}const Mn=[];let gi=-1;const Pr=[];let ps=null,Sr=0;const Yd=Promise.resolve();let Ba=null;function gn(n){const e=Ba||Yd;return n?e.then(this?n.bind(this):n):e}function Cg(n){let e=gi+1,t=Mn.length;for(;e<t;){const i=e+t>>>1,s=Mn[i],r=Ao(s);r<n||r===n&&s.flags&2?e=i+1:t=i}return e}function Ou(n){if(!(n.flags&1)){const e=Ao(n),t=Mn[Mn.length-1];!t||!(n.flags&2)&&e>=Ao(t)?Mn.push(n):Mn.splice(Cg(e),0,n),n.flags|=1,$d()}}function $d(){Ba||(Ba=Yd.then(Kd))}function Rg(n){Je(n)?Pr.push(...n):ps&&n.id===-1?ps.splice(Sr+1,0,n):n.flags&1||(Pr.push(n),n.flags|=1),$d()}function fh(n,e,t=gi+1){for(;t<Mn.length;t++){const i=Mn[t];if(i&&i.flags&2){if(n&&i.id!==n.uid)continue;Mn.splice(t,1),t--,i.flags&4&&(i.flags&=-2),i(),i.flags&4||(i.flags&=-2)}}}function qd(n){if(Pr.length){const e=[...new Set(Pr)].sort((t,i)=>Ao(t)-Ao(i));if(Pr.length=0,ps){ps.push(...e);return}for(ps=e,Sr=0;Sr<ps.length;Sr++){const t=ps[Sr];t.flags&4&&(t.flags&=-2),t.flags&8||t(),t.flags&=-2}ps=null,Sr=0}}const Ao=n=>n.id==null?n.flags&2?-1:1/0:n.id;function Kd(n){try{for(gi=0;gi<Mn.length;gi++){const e=Mn[gi];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),Oo(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;gi<Mn.length;gi++){const e=Mn[gi];e&&(e.flags&=-2)}gi=-1,Mn.length=0,qd(),Ba=null,(Mn.length||Pr.length)&&Kd()}}let pn=null,jd=null;function ka(n){const e=pn;return pn=n,jd=n&&n.type.__scopeId||null,e}function ks(n,e=pn,t){if(!e||n._n)return n;const i=(...s)=>{i._d&&Va(-1);const r=ka(e);let o;try{o=n(...s)}finally{ka(r),i._d&&Va(1)}return o};return i._n=!0,i._c=!0,i._d=!0,i}function Ht(n,e){if(pn===null)return n;const t=pl(pn),i=n.dirs||(n.dirs=[]);for(let s=0;s<e.length;s++){let[r,o,a,l=bt]=e[s];r&&(it(r)&&(r={mounted:r,updated:r}),r.deep&&Bi(o),i.push({dir:r,instance:t,value:o,oldValue:void 0,arg:a,modifiers:l}))}return n}function As(n,e,t,i){const s=n.dirs,r=e&&e.dirs;for(let o=0;o<s.length;o++){const a=s[o];r&&(a.oldValue=r[o].value);let l=a.dir[i];l&&(Yi(),ci(l,t,8,[n.el,a,n,e]),$i())}}function bc(n,e){if(Sn){let t=Sn.provides;const i=Sn.parent&&Sn.parent.provides;i===t&&(t=Sn.provides=Object.create(i)),t[n]=e}}function Hi(n,e,t=!1){const i=Ap();if(i||Lr){let s=Lr?Lr._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(s&&n in s)return s[n];if(arguments.length>1)return t&&it(e)?e.call(i&&i.proxy):e}}const Pg=Symbol.for("v-scx"),Dg=()=>Hi(Pg);function je(n,e,t){return Zd(n,e,t)}function Zd(n,e,t=bt){const{immediate:i,deep:s,flush:r,once:o}=t,a=Xt({},t),l=e&&i||!e&&r!=="post";let c;if(Do){if(r==="sync"){const m=Dg();c=m.__watcherHandles||(m.__watcherHandles=[])}else if(!l){const m=()=>{};return m.stop=Si,m.resume=Si,m.pause=Si,m}}const u=Sn;a.call=(m,g,v)=>ci(m,u,g,v);let h=!1;r==="post"?a.scheduler=m=>{Rn(m,u&&u.suspense)}:r!=="sync"&&(h=!0,a.scheduler=(m,g)=>{g?m():Ou(m)}),a.augmentJob=m=>{e&&(m.flags|=4),h&&(m.flags|=2,u&&(m.id=u.uid,m.i=u))};const f=Tg(n,e,a);return Do&&(c?c.push(f):l&&f()),f}function Lg(n,e,t){const i=this.proxy,s=Ot(n)?n.includes(".")?Jd(i,n):()=>i[n]:n.bind(i,i);let r;it(e)?r=e:(r=e.handler,t=e);const o=Bo(this),a=Zd(s,r.bind(i),t);return o(),a}function Jd(n,e){const t=e.split(".");return()=>{let i=n;for(let s=0;s<t.length&&i;s++)i=i[t[s]];return i}}const Ig=Symbol("_vte"),Qd=n=>n.__isTeleport,vi=Symbol("_leaveCb"),to=Symbol("_enterCb");function Ug(){const n={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return wn(()=>{n.isMounted=!0}),Bu(()=>{n.isUnmounting=!0}),n}const Gn=[Function,Array],ep={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:Gn,onEnter:Gn,onAfterEnter:Gn,onEnterCancelled:Gn,onBeforeLeave:Gn,onLeave:Gn,onAfterLeave:Gn,onLeaveCancelled:Gn,onBeforeAppear:Gn,onAppear:Gn,onAfterAppear:Gn,onAppearCancelled:Gn},tp=n=>{const e=n.subTree;return e.component?tp(e.component):e},Fg={name:"BaseTransition",props:ep,setup(n,{slots:e}){const t=Ap(),i=Ug();return()=>{const s=e.default&&sp(e.default(),!0);if(!s||!s.length)return;const r=np(s),o=dt(n),{mode:a}=o;if(i.isLeaving)return El(r);const l=dh(r);if(!l)return El(r);let c=wc(l,o,i,t,h=>c=h);l.type!==dn&&Co(l,c);let u=t.subTree&&dh(t.subTree);if(u&&u.type!==dn&&!zs(u,l)&&tp(t).type!==dn){let h=wc(u,o,i,t);if(Co(u,h),a==="out-in"&&l.type!==dn)return i.isLeaving=!0,h.afterLeave=()=>{i.isLeaving=!1,t.job.flags&8||t.update(),delete h.afterLeave,u=void 0},El(r);a==="in-out"&&l.type!==dn?h.delayLeave=(f,m,g)=>{const v=ip(i,u);v[String(u.key)]=u,f[vi]=()=>{m(),f[vi]=void 0,delete c.delayedLeave,u=void 0},c.delayedLeave=()=>{g(),delete c.delayedLeave,u=void 0}}:u=void 0}else u&&(u=void 0);return r}}};function np(n){let e=n[0];if(n.length>1){for(const t of n)if(t.type!==dn){e=t;break}}return e}const Ng=Fg;function ip(n,e){const{leavingVNodes:t}=n;let i=t.get(e.type);return i||(i=Object.create(null),t.set(e.type,i)),i}function wc(n,e,t,i,s){const{appear:r,mode:o,persisted:a=!1,onBeforeEnter:l,onEnter:c,onAfterEnter:u,onEnterCancelled:h,onBeforeLeave:f,onLeave:m,onAfterLeave:g,onLeaveCancelled:v,onBeforeAppear:p,onAppear:d,onAfterAppear:x,onAppearCancelled:b}=e,_=String(n.key),D=ip(t,n),T=(y,M)=>{y&&ci(y,i,9,M)},E=(y,M)=>{const R=M[1];T(y,M),Je(y)?y.every(U=>U.length<=1)&&R():y.length<=1&&R()},I={mode:o,persisted:a,beforeEnter(y){let M=l;if(!t.isMounted)if(r)M=p||l;else return;y[vi]&&y[vi](!0);const R=D[_];R&&zs(n,R)&&R.el[vi]&&R.el[vi](),T(M,[y])},enter(y){if(D[_]===n)return;let M=c,R=u,U=h;if(!t.isMounted)if(r)M=d||c,R=x||u,U=b||h;else return;let O=!1;y[to]=K=>{O||(O=!0,K?T(U,[y]):T(R,[y]),I.delayedLeave&&I.delayedLeave(),y[to]=void 0)};const Y=y[to].bind(null,!1);M?E(M,[y,Y]):Y()},leave(y,M){const R=String(n.key);if(y[to]&&y[to](!0),t.isUnmounting)return M();T(f,[y]);let U=!1;y[vi]=Y=>{U||(U=!0,M(),Y?T(v,[y]):T(g,[y]),y[vi]=void 0,D[R]===n&&delete D[R])};const O=y[vi].bind(null,!1);D[R]=n,m?E(m,[y,O]):O()},clone(y){const M=wc(y,e,t,i,s);return s&&s(M),M}};return I}function El(n){if(ul(n))return n=bs(n),n.children=null,n}function dh(n){if(!ul(n))return Qd(n.type)&&n.children?np(n.children):n;if(n.component)return n.component.subTree;const{shapeFlag:e,children:t}=n;if(t){if(e&16)return t[0];if(e&32&&it(t.default))return t.default()}}function Co(n,e){n.shapeFlag&6&&n.component?(n.transition=e,Co(n.component.subTree,e)):n.shapeFlag&128?(n.ssContent.transition=e.clone(n.ssContent),n.ssFallback.transition=e.clone(n.ssFallback)):n.transition=e}function sp(n,e=!1,t){let i=[],s=0;for(let r=0;r<n.length;r++){let o=n[r];const a=t==null?o.key:String(t)+String(o.key!=null?o.key:r);o.type===hn?(o.patchFlag&128&&s++,i=i.concat(sp(o.children,e,a))):(e||o.type!==dn)&&i.push(a!=null?bs(o,{key:a}):o)}if(s>1)for(let r=0;r<i.length;r++)i[r].patchFlag=-2;return i}function hi(n,e){return it(n)?Xt({name:n.name},e,{setup:n}):n}function rp(n){n.ids=[n.ids[0]+n.ids[2]+++"-",0,0]}function ph(n,e){let t;return!!((t=Object.getOwnPropertyDescriptor(n,e))&&!t.configurable)}const za=new WeakMap;function xo(n,e,t,i,s=!1){if(Je(n)){n.forEach((v,p)=>xo(v,e&&(Je(e)?e[p]:e),t,i,s));return}if(Dr(i)&&!s){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&xo(n,e,t,i.component.subTree);return}const r=i.shapeFlag&4?pl(i.component):i.el,o=s?null:r,{i:a,r:l}=n,c=e&&e.r,u=a.refs===bt?a.refs={}:a.refs,h=a.setupState,f=dt(h),m=h===bt?Md:v=>ph(u,v)?!1:vt(f,v),g=(v,p)=>!(p&&ph(u,p));if(c!=null&&c!==l){if(mh(e),Ot(c))u[c]=null,m(c)&&(h[c]=null);else if(mn(c)){const v=e;g(c,v.k)&&(c.value=null),v.k&&(u[v.k]=null)}}if(it(l))Oo(l,a,12,[o,u]);else{const v=Ot(l),p=mn(l);if(v||p){const d=()=>{if(n.f){const x=v?m(l)?h[l]:u[l]:g()||!n.k?l.value:u[n.k];if(s)Je(x)&&Au(x,r);else if(Je(x))x.includes(r)||x.push(r);else if(v)u[l]=[r],m(l)&&(h[l]=u[l]);else{const b=[r];g(l,n.k)&&(l.value=b),n.k&&(u[n.k]=b)}}else v?(u[l]=o,m(l)&&(h[l]=o)):p&&(g(l,n.k)&&(l.value=o),n.k&&(u[n.k]=o))};if(o){const x=()=>{d(),za.delete(n)};x.id=-1,za.set(n,x),Rn(x,t)}else mh(n),d()}}}function mh(n){const e=za.get(n);e&&(e.flags|=8,za.delete(n))}rl().requestIdleCallback;rl().cancelIdleCallback;const Dr=n=>!!n.type.__asyncLoader,ul=n=>n.type.__isKeepAlive;function Og(n,e){op(n,"a",e)}function Bg(n,e){op(n,"da",e)}function op(n,e,t=Sn){const i=n.__wdc||(n.__wdc=()=>{let s=t;for(;s;){if(s.isDeactivated)return;s=s.parent}return n()});if(hl(e,i,t),t){let s=t.parent;for(;s&&s.parent;)ul(s.parent.vnode)&&kg(i,e,t,s),s=s.parent}}function kg(n,e,t,i){const s=hl(e,n,i,!0);zn(()=>{Au(i[e],s)},t)}function hl(n,e,t=Sn,i=!1){if(t){const s=t[n]||(t[n]=[]),r=e.__weh||(e.__weh=(...o)=>{Yi();const a=Bo(t),l=ci(e,t,n,o);return a(),$i(),l});return i?s.unshift(r):s.push(r),r}}const Qi=n=>(e,t=Sn)=>{(!Do||n==="sp")&&hl(n,(...i)=>e(...i),t)},zg=Qi("bm"),wn=Qi("m"),Hg=Qi("bu"),Vg=Qi("u"),Bu=Qi("bum"),zn=Qi("um"),Gg=Qi("sp"),Wg=Qi("rtg"),Xg=Qi("rtc");function Yg(n,e=Sn){hl("ec",n,e)}const $g=Symbol.for("v-ndc");function qg(n,e,t,i){let s;const r=t,o=Je(n);if(o||Ot(n)){const a=o&&$s(n);let l=!1,c=!1;a&&(l=!Yn(n),c=qi(n),n=al(n)),s=new Array(n.length);for(let u=0,h=n.length;u<h;u++)s[u]=e(l?c?Or(li(n[u])):li(n[u]):n[u],u,void 0,r)}else if(typeof n=="number"){s=new Array(n);for(let a=0;a<n;a++)s[a]=e(a+1,a,void 0,r)}else if(_t(n))if(n[Symbol.iterator])s=Array.from(n,(a,l)=>e(a,l,void 0,r));else{const a=Object.keys(n);s=new Array(a.length);for(let l=0,c=a.length;l<c;l++){const u=a[l];s[l]=e(n[u],u,l,r)}}else s=[];return s}function Ec(n,e,t={},i,s){if(pn.ce||pn.parent&&Dr(pn.parent)&&pn.parent.ce){const c=Object.keys(t).length>0;return e!=="default"&&(t.name=e),Ze(),Ft(hn,null,[Rt("slot",t,i)],c?-2:64)}let r=n[e];r&&r._c&&(r._d=!1),Ze();const o=r&&ap(r(t)),a=t.key||o&&o.key,l=Ft(hn,{key:(a&&!ai(a)?a:`_${e}`)+(!o&&i?"_fb":"")},o||[],o&&n._===1?64:-2);return r&&r._c&&(r._d=!0),l}function ap(n){return n.some(e=>Po(e)?!(e.type===dn||e.type===hn&&!ap(e.children)):!0)?n:null}const Tc=n=>n?Cp(n)?pl(n):Tc(n.parent):null,yo=Xt(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>Tc(n.parent),$root:n=>Tc(n.root),$host:n=>n.ce,$emit:n=>n.emit,$options:n=>cp(n),$forceUpdate:n=>n.f||(n.f=()=>{Ou(n.update)}),$nextTick:n=>n.n||(n.n=gn.bind(n.proxy)),$watch:n=>Lg.bind(n)}),Tl=(n,e)=>n!==bt&&!n.__isScriptSetup&&vt(n,e),Kg={get({_:n},e){if(e==="__v_skip")return!0;const{ctx:t,setupState:i,data:s,props:r,accessCache:o,type:a,appContext:l}=n;if(e[0]!=="$"){const f=o[e];if(f!==void 0)switch(f){case 1:return i[e];case 2:return s[e];case 4:return t[e];case 3:return r[e]}else{if(Tl(i,e))return o[e]=1,i[e];if(s!==bt&&vt(s,e))return o[e]=2,s[e];if(vt(r,e))return o[e]=3,r[e];if(t!==bt&&vt(t,e))return o[e]=4,t[e];Ac&&(o[e]=0)}}const c=yo[e];let u,h;if(c)return e==="$attrs"&&un(n.attrs,"get",""),c(n);if((u=a.__cssModules)&&(u=u[e]))return u;if(t!==bt&&vt(t,e))return o[e]=4,t[e];if(h=l.config.globalProperties,vt(h,e))return h[e]},set({_:n},e,t){const{data:i,setupState:s,ctx:r}=n;return Tl(s,e)?(s[e]=t,!0):i!==bt&&vt(i,e)?(i[e]=t,!0):vt(n.props,e)||e[0]==="$"&&e.slice(1)in n?!1:(r[e]=t,!0)},has({_:{data:n,setupState:e,accessCache:t,ctx:i,appContext:s,props:r,type:o}},a){let l;return!!(t[a]||n!==bt&&a[0]!=="$"&&vt(n,a)||Tl(e,a)||vt(r,a)||vt(i,a)||vt(yo,a)||vt(s.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(n,e,t){return t.get!=null?n._.accessCache[e]=0:vt(t,"value")&&this.set(n,e,t.value,null),Reflect.defineProperty(n,e,t)}};function gh(n){return Je(n)?n.reduce((e,t)=>(e[t]=null,e),{}):n}let Ac=!0;function jg(n){const e=cp(n),t=n.proxy,i=n.ctx;Ac=!1,e.beforeCreate&&vh(e.beforeCreate,n,"bc");const{data:s,computed:r,methods:o,watch:a,provide:l,inject:c,created:u,beforeMount:h,mounted:f,beforeUpdate:m,updated:g,activated:v,deactivated:p,beforeDestroy:d,beforeUnmount:x,destroyed:b,unmounted:_,render:D,renderTracked:T,renderTriggered:E,errorCaptured:I,serverPrefetch:y,expose:M,inheritAttrs:R,components:U,directives:O,filters:Y}=e;if(c&&Zg(c,i,null),o)for(const Z in o){const V=o[Z];it(V)&&(i[Z]=V.bind(t))}if(s){const Z=s.call(t,t);_t(Z)&&(n.data=Rr(Z))}if(Ac=!0,r)for(const Z in r){const V=r[Z],se=it(V)?V.bind(t,t):it(V.get)?V.get.bind(t,t):Si,B=!it(V)&&it(V.set)?V.set.bind(t):Si,j=nt({get:se,set:B});Object.defineProperty(i,Z,{enumerable:!0,configurable:!0,get:()=>j.value,set:W=>j.value=W})}if(a)for(const Z in a)lp(a[Z],i,t,Z);if(l){const Z=it(l)?l.call(t):l;Reflect.ownKeys(Z).forEach(V=>{bc(V,Z[V])})}u&&vh(u,n,"c");function $(Z,V){Je(V)?V.forEach(se=>Z(se.bind(t))):V&&Z(V.bind(t))}if($(zg,h),$(wn,f),$(Hg,m),$(Vg,g),$(Og,v),$(Bg,p),$(Yg,I),$(Xg,T),$(Wg,E),$(Bu,x),$(zn,_),$(Gg,y),Je(M))if(M.length){const Z=n.exposed||(n.exposed={});M.forEach(V=>{Object.defineProperty(Z,V,{get:()=>t[V],set:se=>t[V]=se,enumerable:!0})})}else n.exposed||(n.exposed={});D&&n.render===Si&&(n.render=D),R!=null&&(n.inheritAttrs=R),U&&(n.components=U),O&&(n.directives=O),y&&rp(n)}function Zg(n,e,t=Si){Je(n)&&(n=Cc(n));for(const i in n){const s=n[i];let r;_t(s)?"default"in s?r=Hi(s.from||i,s.default,!0):r=Hi(s.from||i):r=Hi(s),mn(r)?Object.defineProperty(e,i,{enumerable:!0,configurable:!0,get:()=>r.value,set:o=>r.value=o}):e[i]=r}}function vh(n,e,t){ci(Je(n)?n.map(i=>i.bind(e.proxy)):n.bind(e.proxy),e,t)}function lp(n,e,t,i){let s=i.includes(".")?Jd(t,i):()=>t[i];if(Ot(n)){const r=e[n];it(r)&&je(s,r)}else if(it(n))je(s,n.bind(t));else if(_t(n))if(Je(n))n.forEach(r=>lp(r,e,t,i));else{const r=it(n.handler)?n.handler.bind(t):e[n.handler];it(r)&&je(s,r,n)}}function cp(n){const e=n.type,{mixins:t,extends:i}=e,{mixins:s,optionsCache:r,config:{optionMergeStrategies:o}}=n.appContext,a=r.get(e);let l;return a?l=a:!s.length&&!t&&!i?l=e:(l={},s.length&&s.forEach(c=>Ha(l,c,o,!0)),Ha(l,e,o)),_t(e)&&r.set(e,l),l}function Ha(n,e,t,i=!1){const{mixins:s,extends:r}=e;r&&Ha(n,r,t,!0),s&&s.forEach(o=>Ha(n,o,t,!0));for(const o in e)if(!(i&&o==="expose")){const a=Jg[o]||t&&t[o];n[o]=a?a(n[o],e[o]):e[o]}return n}const Jg={data:_h,props:xh,emits:xh,methods:ho,computed:ho,beforeCreate:_n,created:_n,beforeMount:_n,mounted:_n,beforeUpdate:_n,updated:_n,beforeDestroy:_n,beforeUnmount:_n,destroyed:_n,unmounted:_n,activated:_n,deactivated:_n,errorCaptured:_n,serverPrefetch:_n,components:ho,directives:ho,watch:ev,provide:_h,inject:Qg};function _h(n,e){return e?n?function(){return Xt(it(n)?n.call(this,this):n,it(e)?e.call(this,this):e)}:e:n}function Qg(n,e){return ho(Cc(n),Cc(e))}function Cc(n){if(Je(n)){const e={};for(let t=0;t<n.length;t++)e[n[t]]=n[t];return e}return n}function _n(n,e){return n?[...new Set([].concat(n,e))]:e}function ho(n,e){return n?Xt(Object.create(null),n,e):e}function xh(n,e){return n?Je(n)&&Je(e)?[...new Set([...n,...e])]:Xt(Object.create(null),gh(n),gh(e??{})):e}function ev(n,e){if(!n)return e;if(!e)return n;const t=Xt(Object.create(null),n);for(const i in e)t[i]=_n(n[i],e[i]);return t}function up(){return{app:null,config:{isNativeTag:Md,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let tv=0;function nv(n,e){return function(i,s=null){it(i)||(i=Xt({},i)),s!=null&&!_t(s)&&(s=null);const r=up(),o=new WeakSet,a=[];let l=!1;const c=r.app={_uid:tv++,_component:i,_props:s,_container:null,_context:r,_instance:null,version:Uv,get config(){return r.config},set config(u){},use(u,...h){return o.has(u)||(u&&it(u.install)?(o.add(u),u.install(c,...h)):it(u)&&(o.add(u),u(c,...h))),c},mixin(u){return r.mixins.includes(u)||r.mixins.push(u),c},component(u,h){return h?(r.components[u]=h,c):r.components[u]},directive(u,h){return h?(r.directives[u]=h,c):r.directives[u]},mount(u,h,f){if(!l){const m=c._ceVNode||Rt(i,s);return m.appContext=r,f===!0?f="svg":f===!1&&(f=void 0),n(m,u,f),l=!0,c._container=u,u.__vue_app__=c,pl(m.component)}},onUnmount(u){a.push(u)},unmount(){l&&(ci(a,c._instance,16),n(null,c._container),delete c._container.__vue_app__)},provide(u,h){return r.provides[u]=h,c},runWithContext(u){const h=Lr;Lr=c;try{return u()}finally{Lr=h}}};return c}}let Lr=null;const iv=(n,e)=>e==="modelValue"||e==="model-value"?n.modelModifiers:n[`${e}Modifiers`]||n[`${si(e)}Modifiers`]||n[`${Es(e)}Modifiers`];function sv(n,e,...t){if(n.isUnmounted)return;const i=n.vnode.props||bt;let s=t;const r=e.startsWith("update:"),o=r&&iv(i,e.slice(7));o&&(o.trim&&(s=t.map(u=>Ot(u)?u.trim():u)),o.number&&(s=t.map(sl)));let a,l=i[a=yl(e)]||i[a=yl(si(e))];!l&&r&&(l=i[a=yl(Es(e))]),l&&ci(l,n,6,s);const c=i[a+"Once"];if(c){if(!n.emitted)n.emitted={};else if(n.emitted[a])return;n.emitted[a]=!0,ci(c,n,6,s)}}const rv=new WeakMap;function hp(n,e,t=!1){const i=t?rv:e.emitsCache,s=i.get(n);if(s!==void 0)return s;const r=n.emits;let o={},a=!1;if(!it(n)){const l=c=>{const u=hp(c,e,!0);u&&(a=!0,Xt(o,u))};!t&&e.mixins.length&&e.mixins.forEach(l),n.extends&&l(n.extends),n.mixins&&n.mixins.forEach(l)}return!r&&!a?(_t(n)&&i.set(n,null),null):(Je(r)?r.forEach(l=>o[l]=null):Xt(o,r),_t(n)&&i.set(n,o),o)}function fl(n,e){return!n||!tl(e)?!1:(e=e.slice(2).replace(/Once$/,""),vt(n,e[0].toLowerCase()+e.slice(1))||vt(n,Es(e))||vt(n,e))}function yh(n){const{type:e,vnode:t,proxy:i,withProxy:s,propsOptions:[r],slots:o,attrs:a,emit:l,render:c,renderCache:u,props:h,data:f,setupState:m,ctx:g,inheritAttrs:v}=n,p=ka(n);let d,x;try{if(t.shapeFlag&4){const _=s||i,D=_;d=xi(c.call(D,_,u,h,m,f,g)),x=a}else{const _=e;d=xi(_.length>1?_(h,{attrs:a,slots:o,emit:l}):_(h,null)),x=e.props?a:ov(a)}}catch(_){Mo.length=0,cl(_,n,1),d=Rt(dn)}let b=d;if(x&&v!==!1){const _=Object.keys(x),{shapeFlag:D}=b;_.length&&D&7&&(r&&_.some(nl)&&(x=av(x,r)),b=bs(b,x,!1,!0))}return t.dirs&&(b=bs(b,null,!1,!0),b.dirs=b.dirs?b.dirs.concat(t.dirs):t.dirs),t.transition&&Co(b,t.transition),d=b,ka(p),d}const ov=n=>{let e;for(const t in n)(t==="class"||t==="style"||tl(t))&&((e||(e={}))[t]=n[t]);return e},av=(n,e)=>{const t={};for(const i in n)(!nl(i)||!(i.slice(9)in e))&&(t[i]=n[i]);return t};function lv(n,e,t){const{props:i,children:s,component:r}=n,{props:o,children:a,patchFlag:l}=e,c=r.emitsOptions;if(e.dirs||e.transition)return!0;if(t&&l>=0){if(l&1024)return!0;if(l&16)return i?Mh(i,o,c):!!o;if(l&8){const u=e.dynamicProps;for(let h=0;h<u.length;h++){const f=u[h];if(fp(o,i,f)&&!fl(c,f))return!0}}}else return(s||a)&&(!a||!a.$stable)?!0:i===o?!1:i?o?Mh(i,o,c):!0:!!o;return!1}function Mh(n,e,t){const i=Object.keys(e);if(i.length!==Object.keys(n).length)return!0;for(let s=0;s<i.length;s++){const r=i[s];if(fp(e,n,r)&&!fl(t,r))return!0}return!1}function fp(n,e,t){const i=n[t],s=e[t];return t==="style"&&_t(i)&&_t(s)?!qr(i,s):i!==s}function cv({vnode:n,parent:e,suspense:t},i){for(;e;){const s=e.subTree;if(s.suspense&&s.suspense.activeBranch===n&&(s.suspense.vnode.el=s.el=i,n=s),s===n)(n=e.vnode).el=i,e=e.parent;else break}t&&t.activeBranch===n&&(t.vnode.el=i)}const dp={},pp=()=>Object.create(dp),mp=n=>Object.getPrototypeOf(n)===dp;function uv(n,e,t,i=!1){const s={},r=pp();n.propsDefaults=Object.create(null),gp(n,e,s,r);for(const o in n.propsOptions[0])o in s||(s[o]=void 0);t?n.props=i?s:ll(s):n.type.props?n.props=s:n.props=r,n.attrs=r}function hv(n,e,t,i){const{props:s,attrs:r,vnode:{patchFlag:o}}=n,a=dt(s),[l]=n.propsOptions;let c=!1;if((i||o>0)&&!(o&16)){if(o&8){const u=n.vnode.dynamicProps;for(let h=0;h<u.length;h++){let f=u[h];if(fl(n.emitsOptions,f))continue;const m=e[f];if(l)if(vt(r,f))m!==r[f]&&(r[f]=m,c=!0);else{const g=si(f);s[g]=Rc(l,a,g,m,n,!1)}else m!==r[f]&&(r[f]=m,c=!0)}}}else{gp(n,e,s,r)&&(c=!0);let u;for(const h in a)(!e||!vt(e,h)&&((u=Es(h))===h||!vt(e,u)))&&(l?t&&(t[h]!==void 0||t[u]!==void 0)&&(s[h]=Rc(l,a,h,void 0,n,!0)):delete s[h]);if(r!==a)for(const h in r)(!e||!vt(e,h))&&(delete r[h],c=!0)}c&&Oi(n.attrs,"set","")}function gp(n,e,t,i){const[s,r]=n.propsOptions;let o=!1,a;if(e)for(let l in e){if(go(l))continue;const c=e[l];let u;s&&vt(s,u=si(l))?!r||!r.includes(u)?t[u]=c:(a||(a={}))[u]=c:fl(n.emitsOptions,l)||(!(l in i)||c!==i[l])&&(i[l]=c,o=!0)}if(r){const l=dt(t),c=a||bt;for(let u=0;u<r.length;u++){const h=r[u];t[h]=Rc(s,l,h,c[h],n,!vt(c,h))}}return o}function Rc(n,e,t,i,s,r){const o=n[t];if(o!=null){const a=vt(o,"default");if(a&&i===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&it(l)){const{propsDefaults:c}=s;if(t in c)i=c[t];else{const u=Bo(s);i=c[t]=l.call(null,e),u()}}else i=l;s.ce&&s.ce._setProp(t,i)}o[0]&&(r&&!a?i=!1:o[1]&&(i===""||i===Es(t))&&(i=!0))}return i}const fv=new WeakMap;function vp(n,e,t=!1){const i=t?fv:e.propsCache,s=i.get(n);if(s)return s;const r=n.props,o={},a=[];let l=!1;if(!it(n)){const u=h=>{l=!0;const[f,m]=vp(h,e,!0);Xt(o,f),m&&a.push(...m)};!t&&e.mixins.length&&e.mixins.forEach(u),n.extends&&u(n.extends),n.mixins&&n.mixins.forEach(u)}if(!r&&!l)return _t(n)&&i.set(n,Ar),Ar;if(Je(r))for(let u=0;u<r.length;u++){const h=si(r[u]);Sh(h)&&(o[h]=bt)}else if(r)for(const u in r){const h=si(u);if(Sh(h)){const f=r[u],m=o[h]=Je(f)||it(f)?{type:f}:Xt({},f),g=m.type;let v=!1,p=!0;if(Je(g))for(let d=0;d<g.length;++d){const x=g[d],b=it(x)&&x.name;if(b==="Boolean"){v=!0;break}else b==="String"&&(p=!1)}else v=it(g)&&g.name==="Boolean";m[0]=v,m[1]=p,(v||vt(m,"default"))&&a.push(h)}}const c=[o,a];return _t(n)&&i.set(n,c),c}function Sh(n){return n[0]!=="$"&&!go(n)}const ku=n=>n==="_"||n==="_ctx"||n==="$stable",zu=n=>Je(n)?n.map(xi):[xi(n)],dv=(n,e,t)=>{if(e._n)return e;const i=ks((...s)=>zu(e(...s)),t);return i._c=!1,i},_p=(n,e,t)=>{const i=n._ctx;for(const s in n){if(ku(s))continue;const r=n[s];if(it(r))e[s]=dv(s,r,i);else if(r!=null){const o=zu(r);e[s]=()=>o}}},xp=(n,e)=>{const t=zu(e);n.slots.default=()=>t},yp=(n,e,t)=>{for(const i in e)(t||!ku(i))&&(n[i]=e[i])},pv=(n,e,t)=>{const i=n.slots=pp();if(n.vnode.shapeFlag&32){const s=e._;s?(yp(i,e,t),t&&Td(i,"_",s,!0)):_p(e,i)}else e&&xp(n,e)},mv=(n,e,t)=>{const{vnode:i,slots:s}=n;let r=!0,o=bt;if(i.shapeFlag&32){const a=e._;a?t&&a===1?r=!1:yp(s,e,t):(r=!e.$stable,_p(e,s)),o=e}else e&&(xp(n,e),o={default:1});if(r)for(const a in s)!ku(a)&&o[a]==null&&delete s[a]},Rn=yv;function gv(n){return vv(n)}function vv(n,e){const t=rl();t.__VUE__=!0;const{insert:i,remove:s,patchProp:r,createElement:o,createText:a,createComment:l,setText:c,setElementText:u,parentNode:h,nextSibling:f,setScopeId:m=Si,insertStaticContent:g}=n,v=(P,N,A,ge=null,ae=null,oe=null,pe=void 0,xe=null,ue=!!N.dynamicChildren)=>{if(P===N)return;P&&!zs(P,N)&&(ge=Me(P),W(P,ae,oe,!0),P=null),N.patchFlag===-2&&(ue=!1,N.dynamicChildren=null);const{type:w,ref:S,shapeFlag:L}=N;switch(w){case dl:p(P,N,A,ge);break;case dn:d(P,N,A,ge);break;case Cl:P==null&&x(N,A,ge,pe);break;case hn:U(P,N,A,ge,ae,oe,pe,xe,ue);break;default:L&1?D(P,N,A,ge,ae,oe,pe,xe,ue):L&6?O(P,N,A,ge,ae,oe,pe,xe,ue):(L&64||L&128)&&w.process(P,N,A,ge,ae,oe,pe,xe,ue,We)}S!=null&&ae?xo(S,P&&P.ref,oe,N||P,!N):S==null&&P&&P.ref!=null&&xo(P.ref,null,oe,P,!0)},p=(P,N,A,ge)=>{if(P==null)i(N.el=a(N.children),A,ge);else{const ae=N.el=P.el;N.children!==P.children&&c(ae,N.children)}},d=(P,N,A,ge)=>{P==null?i(N.el=l(N.children||""),A,ge):N.el=P.el},x=(P,N,A,ge)=>{[P.el,P.anchor]=g(P.children,N,A,ge,P.el,P.anchor)},b=({el:P,anchor:N},A,ge)=>{let ae;for(;P&&P!==N;)ae=f(P),i(P,A,ge),P=ae;i(N,A,ge)},_=({el:P,anchor:N})=>{let A;for(;P&&P!==N;)A=f(P),s(P),P=A;s(N)},D=(P,N,A,ge,ae,oe,pe,xe,ue)=>{if(N.type==="svg"?pe="svg":N.type==="math"&&(pe="mathml"),P==null)T(N,A,ge,ae,oe,pe,xe,ue);else{const w=P.el&&P.el._isVueCE?P.el:null;try{w&&w._beginPatch(),y(P,N,ae,oe,pe,xe,ue)}finally{w&&w._endPatch()}}},T=(P,N,A,ge,ae,oe,pe,xe)=>{let ue,w;const{props:S,shapeFlag:L,transition:G,dirs:J}=P;if(ue=P.el=o(P.type,oe,S&&S.is,S),L&8?u(ue,P.children):L&16&&I(P.children,ue,null,ge,ae,Al(P,oe),pe,xe),J&&As(P,null,ge,"created"),E(ue,P,P.scopeId,pe,ge),S){for(const Ae in S)Ae!=="value"&&!go(Ae)&&r(ue,Ae,null,S[Ae],oe,ge);"value"in S&&r(ue,"value",null,S.value,oe),(w=S.onVnodeBeforeMount)&&pi(w,ge,P)}J&&As(P,null,ge,"beforeMount");const re=_v(ae,G);re&&G.beforeEnter(ue),i(ue,N,A),((w=S&&S.onVnodeMounted)||re||J)&&Rn(()=>{try{w&&pi(w,ge,P),re&&G.enter(ue),J&&As(P,null,ge,"mounted")}finally{}},ae)},E=(P,N,A,ge,ae)=>{if(A&&m(P,A),ge)for(let oe=0;oe<ge.length;oe++)m(P,ge[oe]);if(ae){let oe=ae.subTree;if(N===oe||wp(oe.type)&&(oe.ssContent===N||oe.ssFallback===N)){const pe=ae.vnode;E(P,pe,pe.scopeId,pe.slotScopeIds,ae.parent)}}},I=(P,N,A,ge,ae,oe,pe,xe,ue=0)=>{for(let w=ue;w<P.length;w++){const S=P[w]=xe?Ni(P[w]):xi(P[w]);v(null,S,N,A,ge,ae,oe,pe,xe)}},y=(P,N,A,ge,ae,oe,pe)=>{const xe=N.el=P.el;let{patchFlag:ue,dynamicChildren:w,dirs:S}=N;ue|=P.patchFlag&16;const L=P.props||bt,G=N.props||bt;let J;if(A&&Cs(A,!1),(J=G.onVnodeBeforeUpdate)&&pi(J,A,N,P),S&&As(N,P,A,"beforeUpdate"),A&&Cs(A,!0),(L.innerHTML&&G.innerHTML==null||L.textContent&&G.textContent==null)&&u(xe,""),w?M(P.dynamicChildren,w,xe,A,ge,Al(N,ae),oe):pe||V(P,N,xe,null,A,ge,Al(N,ae),oe,!1),ue>0){if(ue&16)R(xe,L,G,A,ae);else if(ue&2&&L.class!==G.class&&r(xe,"class",null,G.class,ae),ue&4&&r(xe,"style",L.style,G.style,ae),ue&8){const re=N.dynamicProps;for(let Ae=0;Ae<re.length;Ae++){const we=re[Ae],Re=L[we],ie=G[we];(ie!==Re||we==="value")&&r(xe,we,Re,ie,ae,A)}}ue&1&&P.children!==N.children&&u(xe,N.children)}else!pe&&w==null&&R(xe,L,G,A,ae);((J=G.onVnodeUpdated)||S)&&Rn(()=>{J&&pi(J,A,N,P),S&&As(N,P,A,"updated")},ge)},M=(P,N,A,ge,ae,oe,pe)=>{for(let xe=0;xe<N.length;xe++){const ue=P[xe],w=N[xe],S=ue.el&&(ue.type===hn||!zs(ue,w)||ue.shapeFlag&198)?h(ue.el):A;v(ue,w,S,null,ge,ae,oe,pe,!0)}},R=(P,N,A,ge,ae)=>{if(N!==A){if(N!==bt)for(const oe in N)!go(oe)&&!(oe in A)&&r(P,oe,N[oe],null,ae,ge);for(const oe in A){if(go(oe))continue;const pe=A[oe],xe=N[oe];pe!==xe&&oe!=="value"&&r(P,oe,xe,pe,ae,ge)}"value"in A&&r(P,"value",N.value,A.value,ae)}},U=(P,N,A,ge,ae,oe,pe,xe,ue)=>{const w=N.el=P?P.el:a(""),S=N.anchor=P?P.anchor:a("");let{patchFlag:L,dynamicChildren:G,slotScopeIds:J}=N;J&&(xe=xe?xe.concat(J):J),P==null?(i(w,A,ge),i(S,A,ge),I(N.children||[],A,S,ae,oe,pe,xe,ue)):L>0&&L&64&&G&&P.dynamicChildren&&P.dynamicChildren.length===G.length?(M(P.dynamicChildren,G,A,ae,oe,pe,xe),(N.key!=null||ae&&N===ae.subTree)&&Mp(P,N,!0)):V(P,N,A,S,ae,oe,pe,xe,ue)},O=(P,N,A,ge,ae,oe,pe,xe,ue)=>{N.slotScopeIds=xe,P==null?N.shapeFlag&512?ae.ctx.activate(N,A,ge,pe,ue):Y(N,A,ge,ae,oe,pe,ue):K(P,N,ue)},Y=(P,N,A,ge,ae,oe,pe)=>{const xe=P.component=Av(P,ge,ae);if(ul(P)&&(xe.ctx.renderer=We),Cv(xe,!1,pe),xe.asyncDep){if(ae&&ae.registerDep(xe,$,pe),!P.el){const ue=xe.subTree=Rt(dn);d(null,ue,N,A),P.placeholder=ue.el}}else $(xe,P,N,A,ae,oe,pe)},K=(P,N,A)=>{const ge=N.component=P.component;if(lv(P,N,A))if(ge.asyncDep&&!ge.asyncResolved){Z(ge,N,A);return}else ge.next=N,ge.update();else N.el=P.el,ge.vnode=N},$=(P,N,A,ge,ae,oe,pe)=>{const xe=()=>{if(P.isMounted){let{next:L,bu:G,u:J,parent:re,vnode:Ae}=P;{const me=Sp(P);if(me){L&&(L.el=Ae.el,Z(P,L,pe)),me.asyncDep.then(()=>{Rn(()=>{P.isUnmounted||w()},ae)});return}}let we=L,Re;Cs(P,!1),L?(L.el=Ae.el,Z(P,L,pe)):L=Ae,G&&Ta(G),(Re=L.props&&L.props.onVnodeBeforeUpdate)&&pi(Re,re,L,Ae),Cs(P,!0);const ie=yh(P),te=P.subTree;P.subTree=ie,v(te,ie,h(te.el),Me(te),P,ae,oe),L.el=ie.el,we===null&&cv(P,ie.el),J&&Rn(J,ae),(Re=L.props&&L.props.onVnodeUpdated)&&Rn(()=>pi(Re,re,L,Ae),ae)}else{let L;const{el:G,props:J}=N,{bm:re,m:Ae,parent:we,root:Re,type:ie}=P,te=Dr(N);Cs(P,!1),re&&Ta(re),!te&&(L=J&&J.onVnodeBeforeMount)&&pi(L,we,N),Cs(P,!0);{Re.ce&&Re.ce._hasShadowRoot()&&Re.ce._injectChildStyle(ie,P.parent?P.parent.type:void 0);const me=P.subTree=yh(P);v(null,me,A,ge,P,ae,oe),N.el=me.el}if(Ae&&Rn(Ae,ae),!te&&(L=J&&J.onVnodeMounted)){const me=N;Rn(()=>pi(L,we,me),ae)}(N.shapeFlag&256||we&&Dr(we.vnode)&&we.vnode.shapeFlag&256)&&P.a&&Rn(P.a,ae),P.isMounted=!0,N=A=ge=null}};P.scope.on();const ue=P.effect=new Dd(xe);P.scope.off();const w=P.update=ue.run.bind(ue),S=P.job=ue.runIfDirty.bind(ue);S.i=P,S.id=P.uid,ue.scheduler=()=>Ou(S),Cs(P,!0),w()},Z=(P,N,A)=>{N.component=P;const ge=P.vnode.props;P.vnode=N,P.next=null,hv(P,N.props,ge,A),mv(P,N.children,A),Yi(),fh(P),$i()},V=(P,N,A,ge,ae,oe,pe,xe,ue=!1)=>{const w=P&&P.children,S=P?P.shapeFlag:0,L=N.children,{patchFlag:G,shapeFlag:J}=N;if(G>0){if(G&128){B(w,L,A,ge,ae,oe,pe,xe,ue);return}else if(G&256){se(w,L,A,ge,ae,oe,pe,xe,ue);return}}J&8?(S&16&&Se(w,ae,oe),L!==w&&u(A,L)):S&16?J&16?B(w,L,A,ge,ae,oe,pe,xe,ue):Se(w,ae,oe,!0):(S&8&&u(A,""),J&16&&I(L,A,ge,ae,oe,pe,xe,ue))},se=(P,N,A,ge,ae,oe,pe,xe,ue)=>{P=P||Ar,N=N||Ar;const w=P.length,S=N.length,L=Math.min(w,S);let G;for(G=0;G<L;G++){const J=N[G]=ue?Ni(N[G]):xi(N[G]);v(P[G],J,A,null,ae,oe,pe,xe,ue)}w>S?Se(P,ae,oe,!0,!1,L):I(N,A,ge,ae,oe,pe,xe,ue,L)},B=(P,N,A,ge,ae,oe,pe,xe,ue)=>{let w=0;const S=N.length;let L=P.length-1,G=S-1;for(;w<=L&&w<=G;){const J=P[w],re=N[w]=ue?Ni(N[w]):xi(N[w]);if(zs(J,re))v(J,re,A,null,ae,oe,pe,xe,ue);else break;w++}for(;w<=L&&w<=G;){const J=P[L],re=N[G]=ue?Ni(N[G]):xi(N[G]);if(zs(J,re))v(J,re,A,null,ae,oe,pe,xe,ue);else break;L--,G--}if(w>L){if(w<=G){const J=G+1,re=J<S?N[J].el:ge;for(;w<=G;)v(null,N[w]=ue?Ni(N[w]):xi(N[w]),A,re,ae,oe,pe,xe,ue),w++}}else if(w>G)for(;w<=L;)W(P[w],ae,oe,!0),w++;else{const J=w,re=w,Ae=new Map;for(w=re;w<=G;w++){const X=N[w]=ue?Ni(N[w]):xi(N[w]);X.key!=null&&Ae.set(X.key,w)}let we,Re=0;const ie=G-re+1;let te=!1,me=0;const F=new Array(ie);for(w=0;w<ie;w++)F[w]=0;for(w=J;w<=L;w++){const X=P[w];if(Re>=ie){W(X,ae,oe,!0);continue}let Te;if(X.key!=null)Te=Ae.get(X.key);else for(we=re;we<=G;we++)if(F[we-re]===0&&zs(X,N[we])){Te=we;break}Te===void 0?W(X,ae,oe,!0):(F[Te-re]=w+1,Te>=me?me=Te:te=!0,v(X,N[Te],A,null,ae,oe,pe,xe,ue),Re++)}const z=te?xv(F):Ar;for(we=z.length-1,w=ie-1;w>=0;w--){const X=re+w,Te=N[X],De=N[X+1],Ve=X+1<S?De.el||bp(De):ge;F[w]===0?v(null,Te,A,Ve,ae,oe,pe,xe,ue):te&&(we<0||w!==z[we]?j(Te,A,Ve,2):we--)}}},j=(P,N,A,ge,ae=null)=>{const{el:oe,type:pe,transition:xe,children:ue,shapeFlag:w}=P;if(w&6){j(P.component.subTree,N,A,ge);return}if(w&128){P.suspense.move(N,A,ge);return}if(w&64){pe.move(P,N,A,We);return}if(pe===hn){i(oe,N,A);for(let L=0;L<ue.length;L++)j(ue[L],N,A,ge);i(P.anchor,N,A);return}if(pe===Cl){b(P,N,A);return}if(ge!==2&&w&1&&xe)if(ge===0)xe.beforeEnter(oe),i(oe,N,A),Rn(()=>xe.enter(oe),ae);else{const{leave:L,delayLeave:G,afterLeave:J}=xe,re=()=>{P.ctx.isUnmounted?s(oe):i(oe,N,A)},Ae=()=>{oe._isLeaving&&oe[vi](!0),L(oe,()=>{re(),J&&J()})};G?G(oe,re,Ae):Ae()}else i(oe,N,A)},W=(P,N,A,ge=!1,ae=!1)=>{const{type:oe,props:pe,ref:xe,children:ue,dynamicChildren:w,shapeFlag:S,patchFlag:L,dirs:G,cacheIndex:J,memo:re}=P;if(L===-2&&(ae=!1),xe!=null&&(Yi(),xo(xe,null,A,P,!0),$i()),J!=null&&(N.renderCache[J]=void 0),S&256){N.ctx.deactivate(P);return}const Ae=S&1&&G,we=!Dr(P);let Re;if(we&&(Re=pe&&pe.onVnodeBeforeUnmount)&&pi(Re,N,P),S&6)ve(P.component,A,ge);else{if(S&128){P.suspense.unmount(A,ge);return}Ae&&As(P,null,N,"beforeUnmount"),S&64?P.type.remove(P,N,A,We,ge):w&&!w.hasOnce&&(oe!==hn||L>0&&L&64)?Se(w,N,A,!1,!0):(oe===hn&&L&384||!ae&&S&16)&&Se(ue,N,A),ge&&de(P)}const ie=re!=null&&J==null;(we&&(Re=pe&&pe.onVnodeUnmounted)||Ae||ie)&&Rn(()=>{Re&&pi(Re,N,P),Ae&&As(P,null,N,"unmounted"),ie&&(P.el=null)},A)},de=P=>{const{type:N,el:A,anchor:ge,transition:ae}=P;if(N===hn){ne(A,ge);return}if(N===Cl){_(P);return}const oe=()=>{s(A),ae&&!ae.persisted&&ae.afterLeave&&ae.afterLeave()};if(P.shapeFlag&1&&ae&&!ae.persisted){const{leave:pe,delayLeave:xe}=ae,ue=()=>pe(A,oe);xe?xe(P.el,oe,ue):ue()}else oe()},ne=(P,N)=>{let A;for(;P!==N;)A=f(P),s(P),P=A;s(N)},ve=(P,N,A)=>{const{bum:ge,scope:ae,job:oe,subTree:pe,um:xe,m:ue,a:w}=P;bh(ue),bh(w),ge&&Ta(ge),ae.stop(),oe&&(oe.flags|=8,W(pe,P,N,A)),xe&&Rn(xe,N),Rn(()=>{P.isUnmounted=!0},N)},Se=(P,N,A,ge=!1,ae=!1,oe=0)=>{for(let pe=oe;pe<P.length;pe++)W(P[pe],N,A,ge,ae)},Me=P=>{if(P.shapeFlag&6)return Me(P.component.subTree);if(P.shapeFlag&128)return P.suspense.next();const N=f(P.anchor||P.el),A=N&&N[Ig];return A?f(A):N};let Be=!1;const ze=(P,N,A)=>{let ge;P==null?N._vnode&&(W(N._vnode,null,null,!0),ge=N._vnode.component):v(N._vnode||null,P,N,null,null,null,A),N._vnode=P,Be||(Be=!0,fh(ge),qd(),Be=!1)},We={p:v,um:W,m:j,r:de,mt:Y,mc:I,pc:V,pbc:M,n:Me,o:n};return{render:ze,hydrate:void 0,createApp:nv(ze)}}function Al({type:n,props:e},t){return t==="svg"&&n==="foreignObject"||t==="mathml"&&n==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:t}function Cs({effect:n,job:e},t){t?(n.flags|=32,e.flags|=4):(n.flags&=-33,e.flags&=-5)}function _v(n,e){return(!n||n&&!n.pendingBranch)&&e&&!e.persisted}function Mp(n,e,t=!1){const i=n.children,s=e.children;if(Je(i)&&Je(s))for(let r=0;r<i.length;r++){const o=i[r];let a=s[r];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=s[r]=Ni(s[r]),a.el=o.el),!t&&a.patchFlag!==-2&&Mp(o,a)),a.type===dl&&(a.patchFlag===-1&&(a=s[r]=Ni(a)),a.el=o.el),a.type===dn&&!a.el&&(a.el=o.el)}}function xv(n){const e=n.slice(),t=[0];let i,s,r,o,a;const l=n.length;for(i=0;i<l;i++){const c=n[i];if(c!==0){if(s=t[t.length-1],n[s]<c){e[i]=s,t.push(i);continue}for(r=0,o=t.length-1;r<o;)a=r+o>>1,n[t[a]]<c?r=a+1:o=a;c<n[t[r]]&&(r>0&&(e[i]=t[r-1]),t[r]=i)}}for(r=t.length,o=t[r-1];r-- >0;)t[r]=o,o=e[o];return t}function Sp(n){const e=n.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:Sp(e)}function bh(n){if(n)for(let e=0;e<n.length;e++)n[e].flags|=8}function bp(n){if(n.placeholder)return n.placeholder;const e=n.component;return e?bp(e.subTree):null}const wp=n=>n.__isSuspense;function yv(n,e){e&&e.pendingBranch?Je(n)?e.effects.push(...n):e.effects.push(n):Rg(n)}const hn=Symbol.for("v-fgt"),dl=Symbol.for("v-txt"),dn=Symbol.for("v-cmt"),Cl=Symbol.for("v-stc"),Mo=[];let kn=null;function Ze(n=!1){Mo.push(kn=n?null:[])}function Mv(){Mo.pop(),kn=Mo[Mo.length-1]||null}let Ro=1;function Va(n,e=!1){Ro+=n,n<0&&kn&&e&&(kn.hasOnce=!0)}function Ep(n){return n.dynamicChildren=Ro>0?kn||Ar:null,Mv(),Ro>0&&kn&&kn.push(n),n}function pt(n,e,t,i,s,r){return Ep(Ie(n,e,t,i,s,r,!0))}function Ft(n,e,t,i,s){return Ep(Rt(n,e,t,i,s,!0))}function Po(n){return n?n.__v_isVNode===!0:!1}function zs(n,e){return n.type===e.type&&n.key===e.key}const Tp=({key:n})=>n??null,Aa=({ref:n,ref_key:e,ref_for:t})=>(typeof n=="number"&&(n=""+n),n!=null?Ot(n)||mn(n)||it(n)?{i:pn,r:n,k:e,f:!!t}:n:null);function Ie(n,e=null,t=null,i=0,s=null,r=n===hn?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:n,props:e,key:e&&Tp(e),ref:e&&Aa(e),scopeId:jd,slotScopeIds:null,children:t,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:i,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:pn};return a?(Hu(l,t),r&128&&n.normalize(l)):t&&(l.shapeFlag|=Ot(t)?8:16),Ro>0&&!o&&kn&&(l.patchFlag>0||r&6)&&l.patchFlag!==32&&kn.push(l),l}const Rt=Sv;function Sv(n,e=null,t=null,i=0,s=null,r=!1){if((!n||n===$g)&&(n=dn),Po(n)){const a=bs(n,e,!0);return t&&Hu(a,t),Ro>0&&!r&&kn&&(a.shapeFlag&6?kn[kn.indexOf(n)]=a:kn.push(a)),a.patchFlag=-2,a}if(Lv(n)&&(n=n.__vccOpts),e){e=bv(e);let{class:a,style:l}=e;a&&!Ot(a)&&(e.class=Vt(a)),_t(l)&&(Nu(l)&&!Je(l)&&(l=Xt({},l)),e.style=Bn(l))}const o=Ot(n)?1:wp(n)?128:Qd(n)?64:_t(n)?4:it(n)?2:0;return Ie(n,e,t,i,s,o,r,!0)}function bv(n){return n?Nu(n)||mp(n)?Xt({},n):n:null}function bs(n,e,t=!1,i=!1){const{props:s,ref:r,patchFlag:o,children:a,transition:l}=n,c=e?wv(s||{},e):s,u={__v_isVNode:!0,__v_skip:!0,type:n.type,props:c,key:c&&Tp(c),ref:e&&e.ref?t&&r?Je(r)?r.concat(Aa(e)):[r,Aa(e)]:Aa(e):r,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:a,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:e&&n.type!==hn?o===-1?16:o|16:o,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:l,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&bs(n.ssContent),ssFallback:n.ssFallback&&bs(n.ssFallback),placeholder:n.placeholder,el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce};return l&&i&&Co(u,l.clone(u)),u}function Dt(n=" ",e=0){return Rt(dl,null,n,e)}function Gt(n="",e=!1){return e?(Ze(),Ft(dn,null,n)):Rt(dn,null,n)}function xi(n){return n==null||typeof n=="boolean"?Rt(dn):Je(n)?Rt(hn,null,n.slice()):Po(n)?Ni(n):Rt(dl,null,String(n))}function Ni(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:bs(n)}function Hu(n,e){let t=0;const{shapeFlag:i}=n;if(e==null)e=null;else if(Je(e))t=16;else if(typeof e=="object")if(i&65){const s=e.default;s&&(s._c&&(s._d=!1),Hu(n,s()),s._c&&(s._d=!0));return}else{t=32;const s=e._;!s&&!mp(e)?e._ctx=pn:s===3&&pn&&(pn.slots._===1?e._=1:(e._=2,n.patchFlag|=1024))}else it(e)?(e={default:e,_ctx:pn},t=32):(e=String(e),i&64?(t=16,e=[Dt(e)]):t=8);n.children=e,n.shapeFlag|=t}function wv(...n){const e={};for(let t=0;t<n.length;t++){const i=n[t];for(const s in i)if(s==="class")e.class!==i.class&&(e.class=Vt([e.class,i.class]));else if(s==="style")e.style=Bn([e.style,i.style]);else if(tl(s)){const r=e[s],o=i[s];o&&r!==o&&!(Je(r)&&r.includes(o))?e[s]=r?[].concat(r,o):o:o==null&&r==null&&!nl(s)&&(e[s]=o)}else s!==""&&(e[s]=i[s])}return e}function pi(n,e,t,i=null){ci(n,e,7,[t,i])}const Ev=up();let Tv=0;function Av(n,e,t){const i=n.type,s=(e?e.appContext:n.appContext)||Ev,r={uid:Tv++,vnode:n,type:i,parent:e,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Pd(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(s.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:vp(i,s),emitsOptions:hp(i,s),emit:null,emitted:null,propsDefaults:bt,inheritAttrs:i.inheritAttrs,ctx:bt,data:bt,props:bt,attrs:bt,slots:bt,refs:bt,setupState:bt,setupContext:null,suspense:t,suspenseId:t?t.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=e?e.root:r,r.emit=sv.bind(null,r),n.ce&&n.ce(r),r}let Sn=null;const Ap=()=>Sn||pn;let Ga,Pc;{const n=rl(),e=(t,i)=>{let s;return(s=n[t])||(s=n[t]=[]),s.push(i),r=>{s.length>1?s.forEach(o=>o(r)):s[0](r)}};Ga=e("__VUE_INSTANCE_SETTERS__",t=>Sn=t),Pc=e("__VUE_SSR_SETTERS__",t=>Do=t)}const Bo=n=>{const e=Sn;return Ga(n),n.scope.on(),()=>{n.scope.off(),Ga(e)}},wh=()=>{Sn&&Sn.scope.off(),Ga(null)};function Cp(n){return n.vnode.shapeFlag&4}let Do=!1;function Cv(n,e=!1,t=!1){e&&Pc(e);const{props:i,children:s}=n.vnode,r=Cp(n);uv(n,i,r,e),pv(n,s,t||e);const o=r?Rv(n,e):void 0;return e&&Pc(!1),o}function Rv(n,e){const t=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,Kg);const{setup:i}=t;if(i){Yi();const s=n.setupContext=i.length>1?Dv(n):null,r=Bo(n),o=Oo(i,n,0,[n.props,s]),a=Sd(o);if($i(),r(),(a||n.sp)&&!Dr(n)&&rp(n),a){if(o.then(wh,wh),e)return o.then(l=>{Eh(n,l)}).catch(l=>{cl(l,n,0)});n.asyncDep=o}else Eh(n,o)}else Rp(n)}function Eh(n,e,t){it(e)?n.type.__ssrInlineRender?n.ssrRender=e:n.render=e:_t(e)&&(n.setupState=Xd(e)),Rp(n)}function Rp(n,e,t){const i=n.type;n.render||(n.render=i.render||Si);{const s=Bo(n);Yi();try{jg(n)}finally{$i(),s()}}}const Pv={get(n,e){return un(n,"get",""),n[e]}};function Dv(n){const e=t=>{n.exposed=t||{}};return{attrs:new Proxy(n.attrs,Pv),slots:n.slots,emit:n.emit,expose:e}}function pl(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy(Xd(xg(n.exposed)),{get(e,t){if(t in e)return e[t];if(t in yo)return yo[t](n)},has(e,t){return t in e||t in yo}})):n.proxy}function Lv(n){return it(n)&&"__vccOpts"in n}const nt=(n,e)=>wg(n,e,Do);function Iv(n,e,t){try{Va(-1);const i=arguments.length;return i===2?_t(e)&&!Je(e)?Po(e)?Rt(n,null,[e]):Rt(n,e):Rt(n,null,e):(i>3?t=Array.prototype.slice.call(arguments,2):i===3&&Po(t)&&(t=[t]),Rt(n,e,t))}finally{Va(1)}}const Uv="3.5.32";/**
* @vue/runtime-dom v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Dc;const Th=typeof window<"u"&&window.trustedTypes;if(Th)try{Dc=Th.createPolicy("vue",{createHTML:n=>n})}catch{}const Pp=Dc?n=>Dc.createHTML(n):n=>n,Fv="http://www.w3.org/2000/svg",Nv="http://www.w3.org/1998/Math/MathML",Fi=typeof document<"u"?document:null,Ah=Fi&&Fi.createElement("template"),Ov={insert:(n,e,t)=>{e.insertBefore(n,t||null)},remove:n=>{const e=n.parentNode;e&&e.removeChild(n)},createElement:(n,e,t,i)=>{const s=e==="svg"?Fi.createElementNS(Fv,n):e==="mathml"?Fi.createElementNS(Nv,n):t?Fi.createElement(n,{is:t}):Fi.createElement(n);return n==="select"&&i&&i.multiple!=null&&s.setAttribute("multiple",i.multiple),s},createText:n=>Fi.createTextNode(n),createComment:n=>Fi.createComment(n),setText:(n,e)=>{n.nodeValue=e},setElementText:(n,e)=>{n.textContent=e},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>Fi.querySelector(n),setScopeId(n,e){n.setAttribute(e,"")},insertStaticContent(n,e,t,i,s,r){const o=t?t.previousSibling:e.lastChild;if(s&&(s===r||s.nextSibling))for(;e.insertBefore(s.cloneNode(!0),t),!(s===r||!(s=s.nextSibling)););else{Ah.innerHTML=Pp(i==="svg"?`<svg>${n}</svg>`:i==="mathml"?`<math>${n}</math>`:n);const a=Ah.content;if(i==="svg"||i==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}e.insertBefore(a,t)}return[o?o.nextSibling:e.firstChild,t?t.previousSibling:e.lastChild]}},ss="transition",no="animation",Lo=Symbol("_vtc"),Dp={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},Bv=Xt({},ep,Dp),kv=n=>(n.displayName="Transition",n.props=Bv,n),zv=kv((n,{slots:e})=>Iv(Ng,Hv(n),e)),Rs=(n,e=[])=>{Je(n)?n.forEach(t=>t(...e)):n&&n(...e)},Ch=n=>n?Je(n)?n.some(e=>e.length>1):n.length>1:!1;function Hv(n){const e={};for(const U in n)U in Dp||(e[U]=n[U]);if(n.css===!1)return e;const{name:t="v",type:i,duration:s,enterFromClass:r=`${t}-enter-from`,enterActiveClass:o=`${t}-enter-active`,enterToClass:a=`${t}-enter-to`,appearFromClass:l=r,appearActiveClass:c=o,appearToClass:u=a,leaveFromClass:h=`${t}-leave-from`,leaveActiveClass:f=`${t}-leave-active`,leaveToClass:m=`${t}-leave-to`}=n,g=Vv(s),v=g&&g[0],p=g&&g[1],{onBeforeEnter:d,onEnter:x,onEnterCancelled:b,onLeave:_,onLeaveCancelled:D,onBeforeAppear:T=d,onAppear:E=x,onAppearCancelled:I=b}=e,y=(U,O,Y,K)=>{U._enterCancelled=K,Ps(U,O?u:a),Ps(U,O?c:o),Y&&Y()},M=(U,O)=>{U._isLeaving=!1,Ps(U,h),Ps(U,m),Ps(U,f),O&&O()},R=U=>(O,Y)=>{const K=U?E:x,$=()=>y(O,U,Y);Rs(K,[O,$]),Rh(()=>{Ps(O,U?l:r),Ai(O,U?u:a),Ch(K)||Ph(O,i,v,$)})};return Xt(e,{onBeforeEnter(U){Rs(d,[U]),Ai(U,r),Ai(U,o)},onBeforeAppear(U){Rs(T,[U]),Ai(U,l),Ai(U,c)},onEnter:R(!1),onAppear:R(!0),onLeave(U,O){U._isLeaving=!0;const Y=()=>M(U,O);Ai(U,h),U._enterCancelled?(Ai(U,f),Ih(U)):(Ih(U),Ai(U,f)),Rh(()=>{U._isLeaving&&(Ps(U,h),Ai(U,m),Ch(_)||Ph(U,i,p,Y))}),Rs(_,[U,Y])},onEnterCancelled(U){y(U,!1,void 0,!0),Rs(b,[U])},onAppearCancelled(U){y(U,!0,void 0,!0),Rs(I,[U])},onLeaveCancelled(U){M(U),Rs(D,[U])}})}function Vv(n){if(n==null)return null;if(_t(n))return[Rl(n.enter),Rl(n.leave)];{const e=Rl(n);return[e,e]}}function Rl(n){return Ym(n)}function Ai(n,e){e.split(/\s+/).forEach(t=>t&&n.classList.add(t)),(n[Lo]||(n[Lo]=new Set)).add(e)}function Ps(n,e){e.split(/\s+/).forEach(i=>i&&n.classList.remove(i));const t=n[Lo];t&&(t.delete(e),t.size||(n[Lo]=void 0))}function Rh(n){requestAnimationFrame(()=>{requestAnimationFrame(n)})}let Gv=0;function Ph(n,e,t,i){const s=n._endId=++Gv,r=()=>{s===n._endId&&i()};if(t!=null)return setTimeout(r,t);const{type:o,timeout:a,propCount:l}=Wv(n,e);if(!o)return i();const c=o+"end";let u=0;const h=()=>{n.removeEventListener(c,f),r()},f=m=>{m.target===n&&++u>=l&&h()};setTimeout(()=>{u<l&&h()},a+1),n.addEventListener(c,f)}function Wv(n,e){const t=window.getComputedStyle(n),i=g=>(t[g]||"").split(", "),s=i(`${ss}Delay`),r=i(`${ss}Duration`),o=Dh(s,r),a=i(`${no}Delay`),l=i(`${no}Duration`),c=Dh(a,l);let u=null,h=0,f=0;e===ss?o>0&&(u=ss,h=o,f=r.length):e===no?c>0&&(u=no,h=c,f=l.length):(h=Math.max(o,c),u=h>0?o>c?ss:no:null,f=u?u===ss?r.length:l.length:0);const m=u===ss&&/\b(?:transform|all)(?:,|$)/.test(i(`${ss}Property`).toString());return{type:u,timeout:h,propCount:f,hasTransform:m}}function Dh(n,e){for(;n.length<e.length;)n=n.concat(n);return Math.max(...e.map((t,i)=>Lh(t)+Lh(n[i])))}function Lh(n){return n==="auto"?0:Number(n.slice(0,-1).replace(",","."))*1e3}function Ih(n){return(n?n.ownerDocument:document).body.offsetHeight}function Xv(n,e,t){const i=n[Lo];i&&(e=(e?[e,...i]:[...i]).join(" ")),e==null?n.removeAttribute("class"):t?n.setAttribute("class",e):n.className=e}const Wa=Symbol("_vod"),Lp=Symbol("_vsh"),ds={name:"show",beforeMount(n,{value:e},{transition:t}){n[Wa]=n.style.display==="none"?"":n.style.display,t&&e?t.beforeEnter(n):io(n,e)},mounted(n,{value:e},{transition:t}){t&&e&&t.enter(n)},updated(n,{value:e,oldValue:t},{transition:i}){!e!=!t&&(i?e?(i.beforeEnter(n),io(n,!0),i.enter(n)):i.leave(n,()=>{io(n,!1)}):io(n,e))},beforeUnmount(n,{value:e}){io(n,e)}};function io(n,e){n.style.display=e?n[Wa]:"none",n[Lp]=!e}const Yv=Symbol(""),$v=/(?:^|;)\s*display\s*:/;function qv(n,e,t){const i=n.style,s=Ot(t);let r=!1;if(t&&!s){if(e)if(Ot(e))for(const o of e.split(";")){const a=o.slice(0,o.indexOf(":")).trim();t[a]==null&&Ca(i,a,"")}else for(const o in e)t[o]==null&&Ca(i,o,"");for(const o in t)o==="display"&&(r=!0),Ca(i,o,t[o])}else if(s){if(e!==t){const o=i[Yv];o&&(t+=";"+o),i.cssText=t,r=$v.test(t)}}else e&&n.removeAttribute("style");Wa in n&&(n[Wa]=r?i.display:"",n[Lp]&&(i.display="none"))}const Uh=/\s*!important$/;function Ca(n,e,t){if(Je(t))t.forEach(i=>Ca(n,e,i));else if(t==null&&(t=""),e.startsWith("--"))n.setProperty(e,t);else{const i=Kv(n,e);Uh.test(t)?n.setProperty(Es(i),t.replace(Uh,""),"important"):n[i]=t}}const Fh=["Webkit","Moz","ms"],Pl={};function Kv(n,e){const t=Pl[e];if(t)return t;let i=si(e);if(i!=="filter"&&i in n)return Pl[e]=i;i=Ed(i);for(let s=0;s<Fh.length;s++){const r=Fh[s]+i;if(r in n)return Pl[e]=r}return e}const Nh="http://www.w3.org/1999/xlink";function Oh(n,e,t,i,s,r=Jm(e)){i&&e.startsWith("xlink:")?t==null?n.removeAttributeNS(Nh,e.slice(6,e.length)):n.setAttributeNS(Nh,e,t):t==null||r&&!Ad(t)?n.removeAttribute(e):n.setAttribute(e,r?"":ai(t)?String(t):t)}function Bh(n,e,t,i,s){if(e==="innerHTML"||e==="textContent"){t!=null&&(n[e]=e==="innerHTML"?Pp(t):t);return}const r=n.tagName;if(e==="value"&&r!=="PROGRESS"&&!r.includes("-")){const a=r==="OPTION"?n.getAttribute("value")||"":n.value,l=t==null?n.type==="checkbox"?"on":"":String(t);(a!==l||!("_value"in n))&&(n.value=l),t==null&&n.removeAttribute(e),n._value=t;return}let o=!1;if(t===""||t==null){const a=typeof n[e];a==="boolean"?t=Ad(t):t==null&&a==="string"?(t="",o=!0):a==="number"&&(t=0,o=!0)}try{n[e]=t}catch{}o&&n.removeAttribute(s||e)}function gs(n,e,t,i){n.addEventListener(e,t,i)}function jv(n,e,t,i){n.removeEventListener(e,t,i)}const kh=Symbol("_vei");function Zv(n,e,t,i,s=null){const r=n[kh]||(n[kh]={}),o=r[e];if(i&&o)o.value=i;else{const[a,l]=Jv(e);if(i){const c=r[e]=t0(i,s);gs(n,a,c,l)}else o&&(jv(n,a,o,l),r[e]=void 0)}}const zh=/(?:Once|Passive|Capture)$/;function Jv(n){let e;if(zh.test(n)){e={};let i;for(;i=n.match(zh);)n=n.slice(0,n.length-i[0].length),e[i[0].toLowerCase()]=!0}return[n[2]===":"?n.slice(3):Es(n.slice(2)),e]}let Dl=0;const Qv=Promise.resolve(),e0=()=>Dl||(Qv.then(()=>Dl=0),Dl=Date.now());function t0(n,e){const t=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=t.attached)return;ci(n0(i,t.value),e,5,[i])};return t.value=n,t.attached=e0(),t}function n0(n,e){if(Je(e)){const t=n.stopImmediatePropagation;return n.stopImmediatePropagation=()=>{t.call(n),n._stopped=!0},e.map(i=>s=>!s._stopped&&i&&i(s))}else return e}const Hh=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,i0=(n,e,t,i,s,r)=>{const o=s==="svg";e==="class"?Xv(n,i,o):e==="style"?qv(n,t,i):tl(e)?nl(e)||Zv(n,e,t,i,r):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):s0(n,e,i,o))?(Bh(n,e,i),!n.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&Oh(n,e,i,o,r,e!=="value")):n._isVueCE&&(r0(n,e)||n._def.__asyncLoader&&(/[A-Z]/.test(e)||!Ot(i)))?Bh(n,si(e),i,r,e):(e==="true-value"?n._trueValue=i:e==="false-value"&&(n._falseValue=i),Oh(n,e,i,o))};function s0(n,e,t,i){if(i)return!!(e==="innerHTML"||e==="textContent"||e in n&&Hh(e)&&it(t));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&n.tagName==="IFRAME"||e==="form"||e==="list"&&n.tagName==="INPUT"||e==="type"&&n.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const s=n.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return Hh(e)&&Ot(t)?!1:e in n}function r0(n,e){const t=n._def.props;if(!t)return!1;const i=si(e);return Array.isArray(t)?t.some(s=>si(s)===i):Object.keys(t).some(s=>si(s)===i)}const Br=n=>{const e=n.props["onUpdate:modelValue"]||!1;return Je(e)?t=>Ta(e,t):e};function o0(n){n.target.composing=!0}function Vh(n){const e=n.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}const Vi=Symbol("_assign");function Gh(n,e,t){return e&&(n=n.trim()),t&&(n=sl(n)),n}const Ip={created(n,{modifiers:{lazy:e,trim:t,number:i}},s){n[Vi]=Br(s);const r=i||s.props&&s.props.type==="number";gs(n,e?"change":"input",o=>{o.target.composing||n[Vi](Gh(n.value,t,r))}),(t||r)&&gs(n,"change",()=>{n.value=Gh(n.value,t,r)}),e||(gs(n,"compositionstart",o0),gs(n,"compositionend",Vh),gs(n,"change",Vh))},mounted(n,{value:e}){n.value=e??""},beforeUpdate(n,{value:e,oldValue:t,modifiers:{lazy:i,trim:s,number:r}},o){if(n[Vi]=Br(o),n.composing)return;const a=(r||n.type==="number")&&!/^0\d/.test(n.value)?sl(n.value):n.value,l=e??"";if(a===l)return;const c=n.getRootNode();(c instanceof Document||c instanceof ShadowRoot)&&c.activeElement===n&&n.type!=="range"&&(i&&e===t||s&&n.value.trim()===l)||(n.value=l)}},rs={deep:!0,created(n,e,t){n[Vi]=Br(t),gs(n,"change",()=>{const i=n._modelValue,s=Io(n),r=n.checked,o=n[Vi];if(Je(i)){const a=Ru(i,s),l=a!==-1;if(r&&!l)o(i.concat(s));else if(!r&&l){const c=[...i];c.splice(a,1),o(c)}}else if($r(i)){const a=new Set(i);r?a.add(s):a.delete(s),o(a)}else o(Up(n,r))})},mounted:Wh,beforeUpdate(n,e,t){n[Vi]=Br(t),Wh(n,e,t)}};function Wh(n,{value:e,oldValue:t},i){n._modelValue=e;let s;if(Je(e))s=Ru(e,i.props.value)>-1;else if($r(e))s=e.has(i.props.value);else{if(e===t)return;s=qr(e,Up(n,!0))}n.checked!==s&&(n.checked=s)}const a0={deep:!0,created(n,{value:e,modifiers:{number:t}},i){const s=$r(e);gs(n,"change",()=>{const r=Array.prototype.filter.call(n.options,o=>o.selected).map(o=>t?sl(Io(o)):Io(o));n[Vi](n.multiple?s?new Set(r):r:r[0]),n._assigning=!0,gn(()=>{n._assigning=!1})}),n[Vi]=Br(i)},mounted(n,{value:e}){Xh(n,e)},beforeUpdate(n,e,t){n[Vi]=Br(t)},updated(n,{value:e}){n._assigning||Xh(n,e)}};function Xh(n,e){const t=n.multiple,i=Je(e);if(!(t&&!i&&!$r(e))){for(let s=0,r=n.options.length;s<r;s++){const o=n.options[s],a=Io(o);if(t)if(i){const l=typeof a;l==="string"||l==="number"?o.selected=e.some(c=>String(c)===String(a)):o.selected=Ru(e,a)>-1}else o.selected=e.has(a);else if(qr(Io(o),e)){n.selectedIndex!==s&&(n.selectedIndex=s);return}}!t&&n.selectedIndex!==-1&&(n.selectedIndex=-1)}}function Io(n){return"_value"in n?n._value:n.value}function Up(n,e){const t=e?"_trueValue":"_falseValue";return t in n?n[t]:e}const l0=["ctrl","shift","alt","meta"],c0={stop:n=>n.stopPropagation(),prevent:n=>n.preventDefault(),self:n=>n.target!==n.currentTarget,ctrl:n=>!n.ctrlKey,shift:n=>!n.shiftKey,alt:n=>!n.altKey,meta:n=>!n.metaKey,left:n=>"button"in n&&n.button!==0,middle:n=>"button"in n&&n.button!==1,right:n=>"button"in n&&n.button!==2,exact:(n,e)=>l0.some(t=>n[`${t}Key`]&&!e.includes(t))},Gs=(n,e)=>{if(!n)return n;const t=n._withMods||(n._withMods={}),i=e.join(".");return t[i]||(t[i]=(s,...r)=>{for(let o=0;o<e.length;o++){const a=c0[e[o]];if(a&&a(s,e))return}return n(s,...r)})},u0={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},Yh=(n,e)=>{const t=n._withKeys||(n._withKeys={}),i=e.join(".");return t[i]||(t[i]=s=>{if(!("key"in s))return;const r=Es(s.key);if(e.some(o=>o===r||u0[o]===r))return n(s)})},h0=Xt({patchProp:i0},Ov);let $h;function f0(){return $h||($h=gv(h0))}const d0=(...n)=>{const e=f0().createApp(...n),{mount:t}=e;return e.mount=i=>{const s=m0(i);if(!s)return;const r=e._component;!it(r)&&!r.render&&!r.template&&(r.template=s.innerHTML),s.nodeType===1&&(s.textContent="");const o=t(s,!1,p0(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),o},e};function p0(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function m0(n){return Ot(n)?document.querySelector(n):n}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Vu="170",Ir={ROTATE:0,DOLLY:1,PAN:2},wr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},g0=0,qh=1,v0=2,Fp=1,_0=2,Ui=3,Ki=0,Ln=1,ei=2,ys=0,Ur=1,Kh=2,jh=3,Zh=4,x0=5,Hs=100,y0=101,M0=102,S0=103,b0=104,w0=200,E0=201,T0=202,A0=203,Lc=204,Ic=205,C0=206,R0=207,P0=208,D0=209,L0=210,I0=211,U0=212,F0=213,N0=214,Uc=0,Fc=1,Nc=2,kr=3,Oc=4,Bc=5,kc=6,zc=7,Np=0,O0=1,B0=2,Ms=0,k0=1,z0=2,H0=3,V0=4,G0=5,W0=6,X0=7,Op=300,zr=301,Hr=302,Hc=303,Vc=304,ml=306,Gc=1e3,Ws=1001,Wc=1002,oi=1003,Y0=1004,$o=1005,Jt=1006,Ll=1007,_s=1008,ji=1009,Bp=1010,kp=1011,Uo=1012,Gu=1013,Ks=1014,ki=1015,ko=1016,Wu=1017,Xu=1018,Vr=1020,zp=35902,Hp=1021,Vp=1022,ni=1023,Gp=1024,Wp=1025,Fr=1026,Gr=1027,Xp=1028,Yu=1029,Yp=1030,$u=1031,qu=1033,Ra=33776,Pa=33777,Da=33778,La=33779,Xc=35840,Yc=35841,$c=35842,qc=35843,Kc=36196,jc=37492,Zc=37496,Jc=37808,Qc=37809,eu=37810,tu=37811,nu=37812,iu=37813,su=37814,ru=37815,ou=37816,au=37817,lu=37818,cu=37819,uu=37820,hu=37821,Ia=36492,fu=36494,du=36495,$p=36283,pu=36284,mu=36285,gu=36286,$0=3200,q0=3201,K0=0,j0=1,vs="",nn="srgb",Kr="srgb-linear",gl="linear",yt="srgb",or=7680,Jh=519,Z0=512,J0=513,Q0=514,qp=515,e_=516,t_=517,n_=518,i_=519,Qh=35044,ef="300 es",zi=2e3,Xa=2001;class Qs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let tf=1234567;const So=Math.PI/180,Fo=180/Math.PI;function jr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function fn(n,e,t){return Math.max(e,Math.min(t,n))}function Ku(n,e){return(n%e+e)%e}function s_(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function r_(n,e,t){return n!==e?(t-n)/(e-n):0}function bo(n,e,t){return(1-t)*n+t*e}function o_(n,e,t,i){return bo(n,e,1-Math.exp(-t*i))}function a_(n,e=1){return e-Math.abs(Ku(n,e*2)-e)}function l_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function c_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function u_(n,e){return n+Math.floor(Math.random()*(e-n+1))}function h_(n,e){return n+Math.random()*(e-n)}function f_(n){return n*(.5-Math.random())}function d_(n){n!==void 0&&(tf=n);let e=tf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function p_(n){return n*So}function m_(n){return n*Fo}function g_(n){return(n&n-1)===0&&n!==0}function v_(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function __(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function x_(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),f=o((e-i)/2),m=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*h,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*m,a*c);break;case"YXY":n.set(l*m,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*m,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function br(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function xn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const vu={DEG2RAD:So,RAD2DEG:Fo,generateUUID:jr,clamp:fn,euclideanModulo:Ku,mapLinear:s_,inverseLerp:r_,lerp:bo,damp:o_,pingpong:a_,smoothstep:l_,smootherstep:c_,randInt:u_,randFloat:h_,randFloatSpread:f_,seededRandom:d_,degToRad:p_,radToDeg:m_,isPowerOfTwo:g_,ceilPowerOfTwo:v_,floorPowerOfTwo:__,setQuaternionFromProperEuler:x_,normalize:xn,denormalize:br};class at{constructor(e=0,t=0){at.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(fn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class rt{constructor(e,t,i,s,r,o,a,l,c){rt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],m=i[5],g=i[8],v=s[0],p=s[3],d=s[6],x=s[1],b=s[4],_=s[7],D=s[2],T=s[5],E=s[8];return r[0]=o*v+a*x+l*D,r[3]=o*p+a*b+l*T,r[6]=o*d+a*_+l*E,r[1]=c*v+u*x+h*D,r[4]=c*p+u*b+h*T,r[7]=c*d+u*_+h*E,r[2]=f*v+m*x+g*D,r[5]=f*p+m*b+g*T,r[8]=f*d+m*_+g*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,m=c*r-o*l,g=t*h+i*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=h*v,e[1]=(s*c-u*i)*v,e[2]=(a*i-s*o)*v,e[3]=f*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=m*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Il.makeScale(e,t)),this}rotate(e){return this.premultiply(Il.makeRotation(-e)),this}translate(e,t){return this.premultiply(Il.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Il=new rt;function Kp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ya(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function y_(){const n=Ya("canvas");return n.style.display="block",n}const nf={};function fo(n){n in nf||(nf[n]=!0,console.warn(n))}function M_(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function S_(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function b_(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ct={enabled:!0,workingColorSpace:Kr,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===yt&&(n.r=Gi(n.r),n.g=Gi(n.g),n.b=Gi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===yt&&(n.r=Nr(n.r),n.g=Nr(n.g),n.b=Nr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===vs?gl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Nr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const sf=[.64,.33,.3,.6,.15,.06],rf=[.2126,.7152,.0722],of=[.3127,.329],af=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lf=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ct.define({[Kr]:{primaries:sf,whitePoint:of,transfer:gl,toXYZ:af,fromXYZ:lf,luminanceCoefficients:rf,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:sf,whitePoint:of,transfer:yt,toXYZ:af,fromXYZ:lf,luminanceCoefficients:rf,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}});let ar;class w_{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ar===void 0&&(ar=Ya("canvas")),ar.width=e.width,ar.height=e.height;const i=ar.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ar}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ya("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Gi(t[i]/255)*255):t[i]=Gi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let E_=0;class jp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:E_++}),this.uuid=jr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ul(s[o].image)):r.push(Ul(s[o]))}else r=Ul(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Ul(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?w_.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let T_=0;class bn extends Qs{constructor(e=bn.DEFAULT_IMAGE,t=bn.DEFAULT_MAPPING,i=Ws,s=Ws,r=Jt,o=_s,a=ni,l=ji,c=bn.DEFAULT_ANISOTROPY,u=vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:T_++}),this.uuid=jr(),this.name="",this.source=new jp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Op)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gc:e.x=e.x-Math.floor(e.x);break;case Ws:e.x=e.x<0?0:1;break;case Wc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gc:e.y=e.y-Math.floor(e.y);break;case Ws:e.y=e.y<0?0:1;break;case Wc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Op;bn.DEFAULT_ANISOTROPY=1;class Nt{constructor(e=0,t=0,i=0,s=1){Nt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],m=l[5],g=l[9],v=l[2],p=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,_=(m+1)/2,D=(d+1)/2,T=(u+f)/4,E=(h+v)/4,I=(g+p)/4;return b>_&&b>D?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=T/i,r=E/i):_>D?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=T/s,r=I/s):D<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),i=E/r,s=I/r),this.set(i,s,r,t),this}let x=Math.sqrt((p-g)*(p-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(h-v)/x,this.z=(f-u)/x,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class A_ extends Qs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new bn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new jp(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class js extends A_{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Zp extends bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=oi,this.minFilter=oi,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class C_ extends bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=oi,this.minFilter=oi,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bi{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3];const f=r[o+0],m=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=v;return}if(h!==v||l!==f||c!==m||u!==g){let p=1-a;const d=l*f+c*m+u*g+h*v,x=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){const D=Math.sqrt(b),T=Math.atan2(D,d*x);p=Math.sin(p*T)/D,a=Math.sin(a*T)/D}const _=a*x;if(l=l*p+f*_,c=c*p+m*_,u=u*p+g*_,h=h*p+v*_,p===1-a){const D=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=D,c*=D,u*=D,h*=D}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],m=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*m-c*f,e[t+1]=l*g+u*f+c*h-a*m,e[t+2]=c*g+u*m+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*m*g,this._y=c*m*h-f*u*g,this._z=c*u*g+f*m*h,this._w=c*u*h-f*m*g;break;case"YXZ":this._x=f*u*h+c*m*g,this._y=c*m*h-f*u*g,this._z=c*u*g-f*m*h,this._w=c*u*h+f*m*g;break;case"ZXY":this._x=f*u*h-c*m*g,this._y=c*m*h+f*u*g,this._z=c*u*g+f*m*h,this._w=c*u*h-f*m*g;break;case"ZYX":this._x=f*u*h-c*m*g,this._y=c*m*h+f*u*g,this._z=c*u*g-f*m*h,this._w=c*u*h+f*m*g;break;case"YZX":this._x=f*u*h+c*m*g,this._y=c*m*h+f*u*g,this._z=c*u*g-f*m*h,this._w=c*u*h-f*m*g;break;case"XZY":this._x=f*u*h-c*m*g,this._y=c*m*h-f*u*g,this._z=c*u*g+f*m*h,this._w=c*u*h+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(i>a&&i>h){const m=2*Math.sqrt(1+i-a-h);this._w=(u-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>h){const m=2*Math.sqrt(1+a-i-h);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+h-i-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(fn(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ee{constructor(e=0,t=0,i=0){ee.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Fl.copy(this).projectOnVector(e),this.sub(Fl)}reflect(e){return this.sub(Fl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(fn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fl=new ee,cf=new bi;class zo{constructor(e=new ee(1/0,1/0,1/0),t=new ee(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qo.copy(i.boundingBox)),qo.applyMatrix4(e.matrixWorld),this.union(qo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(so),Ko.subVectors(this.max,so),lr.subVectors(e.a,so),cr.subVectors(e.b,so),ur.subVectors(e.c,so),os.subVectors(cr,lr),as.subVectors(ur,cr),Ds.subVectors(lr,ur);let t=[0,-os.z,os.y,0,-as.z,as.y,0,-Ds.z,Ds.y,os.z,0,-os.x,as.z,0,-as.x,Ds.z,0,-Ds.x,-os.y,os.x,0,-as.y,as.x,0,-Ds.y,Ds.x,0];return!Nl(t,lr,cr,ur,Ko)||(t=[1,0,0,0,1,0,0,0,1],!Nl(t,lr,cr,ur,Ko))?!1:(jo.crossVectors(os,as),t=[jo.x,jo.y,jo.z],Nl(t,lr,cr,ur,Ko))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ci=[new ee,new ee,new ee,new ee,new ee,new ee,new ee,new ee],jn=new ee,qo=new zo,lr=new ee,cr=new ee,ur=new ee,os=new ee,as=new ee,Ds=new ee,so=new ee,Ko=new ee,jo=new ee,Ls=new ee;function Nl(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ls.fromArray(n,r);const a=s.x*Math.abs(Ls.x)+s.y*Math.abs(Ls.y)+s.z*Math.abs(Ls.z),l=e.dot(Ls),c=t.dot(Ls),u=i.dot(Ls);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const R_=new zo,ro=new ee,Ol=new ee;class vl{constructor(e=new ee,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):R_.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ro.subVectors(e,this.center);const t=ro.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ro,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ol.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ro.copy(e.center).add(Ol)),this.expandByPoint(ro.copy(e.center).sub(Ol))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ri=new ee,Bl=new ee,Zo=new ee,ls=new ee,kl=new ee,Jo=new ee,zl=new ee;class _l{constructor(e=new ee,t=new ee(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Bl.copy(e).add(t).multiplyScalar(.5),Zo.copy(t).sub(e).normalize(),ls.copy(this.origin).sub(Bl);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Zo),a=ls.dot(this.direction),l=-ls.dot(Zo),c=ls.lengthSq(),u=Math.abs(1-o*o);let h,f,m,g;if(u>0)if(h=o*l-a,f=o*a-l,g=r*u,h>=0)if(f>=-g)if(f<=g){const v=1/u;h*=v,f*=v,m=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),m=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),m=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Bl).addScaledVector(Zo,f),m}intersectSphere(e,t){Ri.subVectors(e.center,this.origin);const i=Ri.dot(this.direction),s=Ri.dot(Ri)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,i,s,r){kl.subVectors(t,e),Jo.subVectors(i,e),zl.crossVectors(kl,Jo);let o=this.direction.dot(zl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ls.subVectors(this.origin,e);const l=a*this.direction.dot(Jo.crossVectors(ls,Jo));if(l<0)return null;const c=a*this.direction.dot(kl.cross(ls));if(c<0||l+c>o)return null;const u=-a*ls.dot(zl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class It{constructor(e,t,i,s,r,o,a,l,c,u,h,f,m,g,v,p){It.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,f,m,g,v,p)}set(e,t,i,s,r,o,a,l,c,u,h,f,m,g,v,p){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=m,d[7]=g,d[11]=v,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new It().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/hr.setFromMatrixColumn(e,0).length(),r=1/hr.setFromMatrixColumn(e,1).length(),o=1/hr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=o*u,m=o*h,g=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=m+g*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=g+m*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,m=l*h,g=c*u,v=c*h;t[0]=f+v*a,t[4]=g*a-m,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=m*a-g,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,m=l*h,g=c*u,v=c*h;t[0]=f-v*a,t[4]=-o*h,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,m=o*h,g=a*u,v=a*h;t[0]=l*u,t[4]=g*c-m,t[8]=f*c+v,t[1]=l*h,t[5]=v*c+f,t[9]=m*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,m=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=v-f*h,t[8]=g*h+m,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=m*h+g,t[10]=f-v*h}else if(e.order==="XZY"){const f=o*l,m=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+v,t[5]=o*u,t[9]=m*h-g,t[2]=g*h-m,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(P_,e,D_)}lookAt(e,t,i){const s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),cs.crossVectors(i,Nn),cs.lengthSq()===0&&(Math.abs(i.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),cs.crossVectors(i,Nn)),cs.normalize(),Qo.crossVectors(Nn,cs),s[0]=cs.x,s[4]=Qo.x,s[8]=Nn.x,s[1]=cs.y,s[5]=Qo.y,s[9]=Nn.y,s[2]=cs.z,s[6]=Qo.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],m=i[13],g=i[2],v=i[6],p=i[10],d=i[14],x=i[3],b=i[7],_=i[11],D=i[15],T=s[0],E=s[4],I=s[8],y=s[12],M=s[1],R=s[5],U=s[9],O=s[13],Y=s[2],K=s[6],$=s[10],Z=s[14],V=s[3],se=s[7],B=s[11],j=s[15];return r[0]=o*T+a*M+l*Y+c*V,r[4]=o*E+a*R+l*K+c*se,r[8]=o*I+a*U+l*$+c*B,r[12]=o*y+a*O+l*Z+c*j,r[1]=u*T+h*M+f*Y+m*V,r[5]=u*E+h*R+f*K+m*se,r[9]=u*I+h*U+f*$+m*B,r[13]=u*y+h*O+f*Z+m*j,r[2]=g*T+v*M+p*Y+d*V,r[6]=g*E+v*R+p*K+d*se,r[10]=g*I+v*U+p*$+d*B,r[14]=g*y+v*O+p*Z+d*j,r[3]=x*T+b*M+_*Y+D*V,r[7]=x*E+b*R+_*K+D*se,r[11]=x*I+b*U+_*$+D*B,r[15]=x*y+b*O+_*Z+D*j,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],m=e[14],g=e[3],v=e[7],p=e[11],d=e[15];return g*(+r*l*h-s*c*h-r*a*f+i*c*f+s*a*m-i*l*m)+v*(+t*l*m-t*c*f+r*o*f-s*o*m+s*c*u-r*l*u)+p*(+t*c*h-t*a*m-r*o*h+i*o*m+r*a*u-i*c*u)+d*(-s*a*u-t*l*h+t*a*f+s*o*h-i*o*f+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],m=e[11],g=e[12],v=e[13],p=e[14],d=e[15],x=h*p*c-v*f*c+v*l*m-a*p*m-h*l*d+a*f*d,b=g*f*c-u*p*c-g*l*m+o*p*m+u*l*d-o*f*d,_=u*v*c-g*h*c+g*a*m-o*v*m-u*a*d+o*h*d,D=g*h*l-u*v*l-g*a*f+o*v*f+u*a*p-o*h*p,T=t*x+i*b+s*_+r*D;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/T;return e[0]=x*E,e[1]=(v*f*r-h*p*r-v*s*m+i*p*m+h*s*d-i*f*d)*E,e[2]=(a*p*r-v*l*r+v*s*c-i*p*c-a*s*d+i*l*d)*E,e[3]=(h*l*r-a*f*r-h*s*c+i*f*c+a*s*m-i*l*m)*E,e[4]=b*E,e[5]=(u*p*r-g*f*r+g*s*m-t*p*m-u*s*d+t*f*d)*E,e[6]=(g*l*r-o*p*r-g*s*c+t*p*c+o*s*d-t*l*d)*E,e[7]=(o*f*r-u*l*r+u*s*c-t*f*c-o*s*m+t*l*m)*E,e[8]=_*E,e[9]=(g*h*r-u*v*r-g*i*m+t*v*m+u*i*d-t*h*d)*E,e[10]=(o*v*r-g*a*r+g*i*c-t*v*c-o*i*d+t*a*d)*E,e[11]=(u*a*r-o*h*r-u*i*c+t*h*c+o*i*m-t*a*m)*E,e[12]=D*E,e[13]=(u*v*s-g*h*s+g*i*f-t*v*f-u*i*p+t*h*p)*E,e[14]=(g*a*s-o*v*s-g*i*l+t*v*l+o*i*p-t*a*p)*E,e[15]=(o*h*s-u*a*s+u*i*l-t*h*l-o*i*f+t*a*f)*E,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,m=r*u,g=r*h,v=o*u,p=o*h,d=a*h,x=l*c,b=l*u,_=l*h,D=i.x,T=i.y,E=i.z;return s[0]=(1-(v+d))*D,s[1]=(m+_)*D,s[2]=(g-b)*D,s[3]=0,s[4]=(m-_)*T,s[5]=(1-(f+d))*T,s[6]=(p+x)*T,s[7]=0,s[8]=(g+b)*E,s[9]=(p-x)*E,s[10]=(1-(f+v))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=hr.set(s[0],s[1],s[2]).length();const o=hr.set(s[4],s[5],s[6]).length(),a=hr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Zn.copy(this);const c=1/r,u=1/o,h=1/a;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=u,Zn.elements[5]*=u,Zn.elements[6]*=u,Zn.elements[8]*=h,Zn.elements[9]*=h,Zn.elements[10]*=h,t.setFromRotationMatrix(Zn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=zi){const l=this.elements,c=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s);let m,g;if(a===zi)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Xa)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=zi){const l=this.elements,c=1/(t-e),u=1/(i-s),h=1/(o-r),f=(t+e)*c,m=(i+s)*u;let g,v;if(a===zi)g=(o+r)*h,v=-2*h;else if(a===Xa)g=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const hr=new ee,Zn=new It,P_=new ee(0,0,0),D_=new ee(1,1,1),cs=new ee,Qo=new ee,Nn=new ee,uf=new It,hf=new bi;class Zi{constructor(e=0,t=0,i=0,s=Zi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(fn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(fn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(fn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-fn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return uf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hf.setFromEuler(this),this.setFromQuaternion(hf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zi.DEFAULT_ORDER="XYZ";class ju{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let L_=0;const ff=new ee,fr=new bi,Pi=new It,ea=new ee,oo=new ee,I_=new ee,U_=new bi,df=new ee(1,0,0),pf=new ee(0,1,0),mf=new ee(0,0,1),gf={type:"added"},F_={type:"removed"},dr={type:"childadded",child:null},Hl={type:"childremoved",child:null};class In extends Qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:L_++}),this.uuid=jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=In.DEFAULT_UP.clone();const e=new ee,t=new Zi,i=new bi,s=new ee(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new rt}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=In.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ju,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.multiply(fr),this}rotateOnWorldAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.premultiply(fr),this}rotateX(e){return this.rotateOnAxis(df,e)}rotateY(e){return this.rotateOnAxis(pf,e)}rotateZ(e){return this.rotateOnAxis(mf,e)}translateOnAxis(e,t){return ff.copy(e).applyQuaternion(this.quaternion),this.position.add(ff.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(df,e)}translateY(e){return this.translateOnAxis(pf,e)}translateZ(e){return this.translateOnAxis(mf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ea.copy(e):ea.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(oo,ea,this.up):Pi.lookAt(ea,oo,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),fr.setFromRotationMatrix(Pi),this.quaternion.premultiply(fr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gf),dr.child=e,this.dispatchEvent(dr),dr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(F_),Hl.child=e,this.dispatchEvent(Hl),Hl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gf),dr.child=e,this.dispatchEvent(dr),dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,e,I_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,U_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}In.DEFAULT_UP=new ee(0,1,0);In.DEFAULT_MATRIX_AUTO_UPDATE=!0;In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Jn=new ee,Di=new ee,Vl=new ee,Li=new ee,pr=new ee,mr=new ee,vf=new ee,Gl=new ee,Wl=new ee,Xl=new ee,Yl=new Nt,$l=new Nt,ql=new Nt;class ti{constructor(e=new ee,t=new ee,i=new ee){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Jn.subVectors(e,t),s.cross(Jn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Jn.subVectors(s,t),Di.subVectors(i,t),Vl.subVectors(e,t);const o=Jn.dot(Jn),a=Jn.dot(Di),l=Jn.dot(Vl),c=Di.dot(Di),u=Di.dot(Vl),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,m=(c*l-a*u)*f,g=(o*u-a*l)*f;return r.set(1-m-g,g,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Li.x),l.addScaledVector(o,Li.y),l.addScaledVector(a,Li.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Yl.setScalar(0),$l.setScalar(0),ql.setScalar(0),Yl.fromBufferAttribute(e,t),$l.fromBufferAttribute(e,i),ql.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Yl,r.x),o.addScaledVector($l,r.y),o.addScaledVector(ql,r.z),o}static isFrontFacing(e,t,i,s){return Jn.subVectors(i,t),Di.subVectors(e,t),Jn.cross(Di).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),Jn.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ti.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ti.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return ti.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return ti.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ti.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;pr.subVectors(s,i),mr.subVectors(r,i),Gl.subVectors(e,i);const l=pr.dot(Gl),c=mr.dot(Gl);if(l<=0&&c<=0)return t.copy(i);Wl.subVectors(e,s);const u=pr.dot(Wl),h=mr.dot(Wl);if(u>=0&&h<=u)return t.copy(s);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(pr,o);Xl.subVectors(e,r);const m=pr.dot(Xl),g=mr.dot(Xl);if(g>=0&&m<=g)return t.copy(r);const v=m*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(mr,a);const p=u*g-m*h;if(p<=0&&h-u>=0&&m-g>=0)return vf.subVectors(r,s),a=(h-u)/(h-u+(m-g)),t.copy(s).addScaledVector(vf,a);const d=1/(p+v+f);return o=v*d,a=f*d,t.copy(i).addScaledVector(pr,o).addScaledVector(mr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Jp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},ta={h:0,s:0,l:0};function Kl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ft{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=ct.workingColorSpace){if(e=Ku(e,1),t=fn(t,0,1),i=fn(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Kl(o,r,e+1/3),this.g=Kl(o,r,e),this.b=Kl(o,r,e-1/3)}return ct.toWorkingColorSpace(this,s),this}setStyle(e,t=nn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){const i=Jp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=Nr(e.r),this.g=Nr(e.g),this.b=Nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return ct.fromWorkingColorSpace(ln.copy(this),e),Math.round(fn(ln.r*255,0,255))*65536+Math.round(fn(ln.g*255,0,255))*256+Math.round(fn(ln.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace(ln.copy(this),t);const i=ln.r,s=ln.g,r=ln.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=nn){ct.fromWorkingColorSpace(ln.copy(this),e);const t=ln.r,i=ln.g,s=ln.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(us),this.setHSL(us.h+e,us.s+t,us.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(us),e.getHSL(ta);const i=bo(us.h,ta.h,t),s=bo(us.s,ta.s,t),r=bo(us.l,ta.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ln=new ft;ft.NAMES=Jp;let N_=0;class Ho extends Qs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:N_++}),this.uuid=jr(),this.name="",this.blending=Ur,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lc,this.blendDst=Ic,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=or,this.stencilZFail=or,this.stencilZPass=or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ur&&(i.blending=this.blending),this.side!==Ki&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Lc&&(i.blendSrc=this.blendSrc),this.blendDst!==Ic&&(i.blendDst=this.blendDst),this.blendEquation!==Hs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==kr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==or&&(i.stencilFail=this.stencilFail),this.stencilZFail!==or&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==or&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Zs extends Ho{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=Np,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Bt=new ee,na=new at;class wi{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Qh,this.updateRanges=[],this.gpuType=ki,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)na.fromBufferAttribute(this,t),na.applyMatrix3(e),this.setXY(t,na.x,na.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=br(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=xn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=br(t,this.array)),t}setX(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=br(t,this.array)),t}setY(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=br(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=br(t,this.array)),t}setW(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),i=xn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),i=xn(i,this.array),s=xn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),i=xn(i,this.array),s=xn(s,this.array),r=xn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Qh&&(e.usage=this.usage),e}}class Qp extends wi{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class em extends wi{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Wi extends wi{constructor(e,t,i){super(new Float32Array(e),t,i)}}let O_=0;const Wn=new It,jl=new In,gr=new ee,On=new zo,ao=new zo,Kt=new ee;class es extends Qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:O_++}),this.uuid=jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kp(e)?em:Qp)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new rt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,i){return Wn.makeTranslation(e,t,i),this.applyMatrix4(Wn),this}scale(e,t,i){return Wn.makeScale(e,t,i),this.applyMatrix4(Wn),this}lookAt(e){return jl.lookAt(e),jl.updateMatrix(),this.applyMatrix4(jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gr).negate(),this.translate(gr.x,gr.y,gr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wi(i,3))}else{for(let i=0,s=t.count;i<s;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ee(-1/0,-1/0,-1/0),new ee(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];On.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ee,1/0);return}if(e){const i=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];ao.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(On.min,ao.min),On.expandByPoint(Kt),Kt.addVectors(On.max,ao.max),On.expandByPoint(Kt)):(On.expandByPoint(ao.min),On.expandByPoint(ao.max))}On.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Kt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Kt.fromBufferAttribute(a,c),l&&(gr.fromBufferAttribute(e,c),Kt.add(gr)),s=Math.max(s,i.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wi(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new ee,l[I]=new ee;const c=new ee,u=new ee,h=new ee,f=new at,m=new at,g=new at,v=new ee,p=new ee;function d(I,y,M){c.fromBufferAttribute(i,I),u.fromBufferAttribute(i,y),h.fromBufferAttribute(i,M),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,y),g.fromBufferAttribute(r,M),u.sub(c),h.sub(c),m.sub(f),g.sub(f);const R=1/(m.x*g.y-g.x*m.y);isFinite(R)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-m.y).multiplyScalar(R),p.copy(h).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(R),a[I].add(v),a[y].add(v),a[M].add(v),l[I].add(p),l[y].add(p),l[M].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let I=0,y=x.length;I<y;++I){const M=x[I],R=M.start,U=M.count;for(let O=R,Y=R+U;O<Y;O+=3)d(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const b=new ee,_=new ee,D=new ee,T=new ee;function E(I){D.fromBufferAttribute(s,I),T.copy(D);const y=a[I];b.copy(y),b.sub(D.multiplyScalar(D.dot(y))).normalize(),_.crossVectors(T,y);const R=_.dot(l[I])<0?-1:1;o.setXYZW(I,b.x,b.y,b.z,R)}for(let I=0,y=x.length;I<y;++I){const M=x[I],R=M.start,U=M.count;for(let O=R,Y=R+U;O<Y;O+=3)E(e.getX(O+0)),E(e.getX(O+1)),E(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new wi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const s=new ee,r=new ee,o=new ee,a=new ee,l=new ee,c=new ee,u=new ee,h=new ee;if(e)for(let f=0,m=e.count;f<m;f+=3){const g=e.getX(f+0),v=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let m=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?m=l[v]*a.data.stride+a.offset:m=l[v]*u;for(let d=0;d<u;d++)f[g++]=c[m++]}return new wi(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new es,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,i);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],m=e(f,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const m=c[h];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _f=new It,Is=new _l,ia=new vl,xf=new ee,sa=new ee,ra=new ee,oa=new ee,Zl=new ee,aa=new ee,yf=new ee,la=new ee;class Lt extends In{constructor(e=new es,t=new Zs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){aa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(Zl.fromBufferAttribute(h,e),o?aa.addScaledVector(Zl,u):aa.addScaledVector(Zl.sub(t),u))}t.add(aa)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ia.copy(i.boundingSphere),ia.applyMatrix4(r),Is.copy(e.ray).recast(e.near),!(ia.containsPoint(Is.origin)===!1&&(Is.intersectSphere(ia,xf)===null||Is.origin.distanceToSquared(xf)>(e.far-e.near)**2))&&(_f.copy(r).invert(),Is.copy(e.ray).applyMatrix4(_f),!(i.boundingBox!==null&&Is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const p=f[g],d=o[p.materialIndex],x=Math.max(p.start,m.start),b=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let _=x,D=b;_<D;_+=3){const T=a.getX(_),E=a.getX(_+1),I=a.getX(_+2);s=ca(this,d,e,i,c,u,h,T,E,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let p=g,d=v;p<d;p+=3){const x=a.getX(p),b=a.getX(p+1),_=a.getX(p+2);s=ca(this,o,e,i,c,u,h,x,b,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const p=f[g],d=o[p.materialIndex],x=Math.max(p.start,m.start),b=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let _=x,D=b;_<D;_+=3){const T=_,E=_+1,I=_+2;s=ca(this,d,e,i,c,u,h,T,E,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=g,d=v;p<d;p+=3){const x=p,b=p+1,_=p+2;s=ca(this,o,e,i,c,u,h,x,b,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function B_(n,e,t,i,s,r,o,a){let l;if(e.side===Ln?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Ki,a),l===null)return null;la.copy(a),la.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(la);return c<t.near||c>t.far?null:{distance:c,point:la.clone(),object:n}}function ca(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,sa),n.getVertexPosition(l,ra),n.getVertexPosition(c,oa);const u=B_(n,e,t,i,sa,ra,oa,yf);if(u){const h=new ee;ti.getBarycoord(yf,sa,ra,oa,h),s&&(u.uv=ti.getInterpolatedAttribute(s,a,l,c,h,new at)),r&&(u.uv1=ti.getInterpolatedAttribute(r,a,l,c,h,new at)),o&&(u.normal=ti.getInterpolatedAttribute(o,a,l,c,h,new ee),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new ee,materialIndex:0};ti.getNormal(sa,ra,oa,f.normal),u.face=f,u.barycoord=h}return u}class Vo extends es{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,m=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Wi(c,3)),this.setAttribute("normal",new Wi(u,3)),this.setAttribute("uv",new Wi(h,2));function g(v,p,d,x,b,_,D,T,E,I,y){const M=_/E,R=D/I,U=_/2,O=D/2,Y=T/2,K=E+1,$=I+1;let Z=0,V=0;const se=new ee;for(let B=0;B<$;B++){const j=B*R-O;for(let W=0;W<K;W++){const de=W*M-U;se[v]=de*x,se[p]=j*b,se[d]=Y,c.push(se.x,se.y,se.z),se[v]=0,se[p]=0,se[d]=T>0?1:-1,u.push(se.x,se.y,se.z),h.push(W/E),h.push(1-B/I),Z+=1}}for(let B=0;B<I;B++)for(let j=0;j<E;j++){const W=f+j+K*B,de=f+j+K*(B+1),ne=f+(j+1)+K*(B+1),ve=f+(j+1)+K*B;l.push(W,de,ve),l.push(de,ne,ve),V+=6}a.addGroup(m,V,y),m+=V,f+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Wr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function yn(n){const e={};for(let t=0;t<n.length;t++){const i=Wr(n[t]);for(const s in i)e[s]=i[s]}return e}function k_(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function tm(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}const z_={clone:Wr,merge:yn};var H_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,V_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $n extends Ho{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=H_,this.fragmentShader=V_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wr(e.uniforms),this.uniformsGroups=k_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class nm extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=zi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const hs=new ee,Mf=new at,Sf=new at;class Xn extends nm{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Fo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fo*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,Mf,Sf),t.subVectors(Sf,Mf)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(So*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const vr=-90,_r=1;class G_ extends In{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Xn(vr,_r,e,t);s.layers=this.layers,this.add(s);const r=new Xn(vr,_r,e,t);r.layers=this.layers,this.add(r);const o=new Xn(vr,_r,e,t);o.layers=this.layers,this.add(o);const a=new Xn(vr,_r,e,t);a.layers=this.layers,this.add(a);const l=new Xn(vr,_r,e,t);l.layers=this.layers,this.add(l);const c=new Xn(vr,_r,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===zi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class im extends bn{constructor(e,t,i,s,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:zr,super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class W_ extends js{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new im(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Jt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vo(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:Wr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:ys});r.uniforms.tEquirect.value=t;const o=new Lt(s,r),a=t.minFilter;return t.minFilter===_s&&(t.minFilter=Jt),new G_(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}const Jl=new ee,X_=new ee,Y_=new rt;class Qn{constructor(e=new ee(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Jl.subVectors(i,t).cross(X_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Jl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Y_.getNormalMatrix(e),s=this.coplanarPoint(Jl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Us=new vl,ua=new ee;class sm{constructor(e=new Qn,t=new Qn,i=new Qn,s=new Qn,r=new Qn,o=new Qn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=zi){const i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],f=s[7],m=s[8],g=s[9],v=s[10],p=s[11],d=s[12],x=s[13],b=s[14],_=s[15];if(i[0].setComponents(l-r,f-c,p-m,_-d).normalize(),i[1].setComponents(l+r,f+c,p+m,_+d).normalize(),i[2].setComponents(l+o,f+u,p+g,_+x).normalize(),i[3].setComponents(l-o,f-u,p-g,_-x).normalize(),i[4].setComponents(l-a,f-h,p-v,_-b).normalize(),t===zi)i[5].setComponents(l+a,f+h,p+v,_+b).normalize();else if(t===Xa)i[5].setComponents(a,h,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(e){return Us.center.set(0,0,0),Us.radius=.7071067811865476,Us.applyMatrix4(e.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(ua.x=s.normal.x>0?e.max.x:e.min.x,ua.y=s.normal.y>0?e.max.y:e.min.y,ua.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ua)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function rm(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function $_(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<h.length;m++){const g=h[f],v=h[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let m=0,g=h.length;m<g;m++){const v=h[m];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class Wt extends es{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,m=[],g=[],v=[],p=[];for(let d=0;d<u;d++){const x=d*f-o;for(let b=0;b<c;b++){const _=b*h-r;g.push(_,-x,0),v.push(0,0,1),p.push(b/a),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<a;x++){const b=x+c*d,_=x+c*(d+1),D=x+1+c*(d+1),T=x+1+c*d;m.push(b,_,T),m.push(_,D,T)}this.setIndex(m),this.setAttribute("position",new Wi(g,3)),this.setAttribute("normal",new Wi(v,3)),this.setAttribute("uv",new Wi(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wt(e.width,e.height,e.widthSegments,e.heightSegments)}}var q_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,K_=`#ifdef USE_ALPHAHASH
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
#endif`,j_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Z_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Q_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ex=`#ifdef USE_AOMAP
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
#endif`,tx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nx=`#ifdef USE_BATCHING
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
#endif`,ix=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ox=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ax=`#ifdef USE_IRIDESCENCE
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
#endif`,lx=`#ifdef USE_BUMPMAP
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
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,px=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vx=`#define PI 3.141592653589793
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
} // validated`,_x=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xx=`vec3 transformedNormal = objectNormal;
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
#endif`,yx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ex=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cx=`#ifdef USE_ENVMAP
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
#endif`,Rx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Px=`#ifdef USE_ENVMAP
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
#endif`,Dx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ix=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ux=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fx=`#ifdef USE_GRADIENTMAP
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
}`,Nx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ox=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kx=`uniform bool receiveShadow;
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
#endif`,zx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xx=`PhysicalMaterial material;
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
#endif`,Yx=`struct PhysicalMaterial {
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
}`,$x=`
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
#endif`,qx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ey=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ty=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ny=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,iy=`#if defined( USE_POINTS_UV )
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
#endif`,sy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ry=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,oy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ay=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ly=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cy=`#ifdef USE_MORPHTARGETS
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
#endif`,uy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,py=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,my=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gy=`#ifdef USE_NORMALMAP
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
#endif`,vy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_y=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,My=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,by=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ey=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ty=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ay=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ry=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Py=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ly=`float getShadowMask() {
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
}`,Iy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Uy=`#ifdef USE_SKINNING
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
#endif`,Fy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ny=`#ifdef USE_SKINNING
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
#endif`,Oy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,By=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ky=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hy=`#ifdef USE_TRANSMISSION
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
#endif`,Vy=`#ifdef USE_TRANSMISSION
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
#endif`,Gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $y=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qy=`uniform sampler2D t2D;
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
}`,Ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qy=`#include <common>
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
}`,eM=`#if DEPTH_PACKING == 3200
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
}`,tM=`#define DISTANCE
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
}`,nM=`#define DISTANCE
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
}`,iM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rM=`uniform float scale;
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
}`,oM=`uniform vec3 diffuse;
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
}`,aM=`#include <common>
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
}`,lM=`uniform vec3 diffuse;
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
}`,cM=`#define LAMBERT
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
}`,uM=`#define LAMBERT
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
}`,hM=`#define MATCAP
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
}`,fM=`#define MATCAP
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
}`,dM=`#define NORMAL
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
}`,pM=`#define NORMAL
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
}`,mM=`#define PHONG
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
}`,gM=`#define PHONG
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
}`,vM=`#define STANDARD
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
}`,_M=`#define STANDARD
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
}`,xM=`#define TOON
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
}`,yM=`#define TOON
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
}`,MM=`uniform float size;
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
}`,SM=`uniform vec3 diffuse;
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
}`,bM=`#include <common>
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
}`,wM=`uniform vec3 color;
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
}`,EM=`uniform float rotation;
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
}`,TM=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:q_,alphahash_pars_fragment:K_,alphamap_fragment:j_,alphamap_pars_fragment:Z_,alphatest_fragment:J_,alphatest_pars_fragment:Q_,aomap_fragment:ex,aomap_pars_fragment:tx,batching_pars_vertex:nx,batching_vertex:ix,begin_vertex:sx,beginnormal_vertex:rx,bsdfs:ox,iridescence_fragment:ax,bumpmap_pars_fragment:lx,clipping_planes_fragment:cx,clipping_planes_pars_fragment:ux,clipping_planes_pars_vertex:hx,clipping_planes_vertex:fx,color_fragment:dx,color_pars_fragment:px,color_pars_vertex:mx,color_vertex:gx,common:vx,cube_uv_reflection_fragment:_x,defaultnormal_vertex:xx,displacementmap_pars_vertex:yx,displacementmap_vertex:Mx,emissivemap_fragment:Sx,emissivemap_pars_fragment:bx,colorspace_fragment:wx,colorspace_pars_fragment:Ex,envmap_fragment:Tx,envmap_common_pars_fragment:Ax,envmap_pars_fragment:Cx,envmap_pars_vertex:Rx,envmap_physical_pars_fragment:zx,envmap_vertex:Px,fog_vertex:Dx,fog_pars_vertex:Lx,fog_fragment:Ix,fog_pars_fragment:Ux,gradientmap_pars_fragment:Fx,lightmap_pars_fragment:Nx,lights_lambert_fragment:Ox,lights_lambert_pars_fragment:Bx,lights_pars_begin:kx,lights_toon_fragment:Hx,lights_toon_pars_fragment:Vx,lights_phong_fragment:Gx,lights_phong_pars_fragment:Wx,lights_physical_fragment:Xx,lights_physical_pars_fragment:Yx,lights_fragment_begin:$x,lights_fragment_maps:qx,lights_fragment_end:Kx,logdepthbuf_fragment:jx,logdepthbuf_pars_fragment:Zx,logdepthbuf_pars_vertex:Jx,logdepthbuf_vertex:Qx,map_fragment:ey,map_pars_fragment:ty,map_particle_fragment:ny,map_particle_pars_fragment:iy,metalnessmap_fragment:sy,metalnessmap_pars_fragment:ry,morphinstance_vertex:oy,morphcolor_vertex:ay,morphnormal_vertex:ly,morphtarget_pars_vertex:cy,morphtarget_vertex:uy,normal_fragment_begin:hy,normal_fragment_maps:fy,normal_pars_fragment:dy,normal_pars_vertex:py,normal_vertex:my,normalmap_pars_fragment:gy,clearcoat_normal_fragment_begin:vy,clearcoat_normal_fragment_maps:_y,clearcoat_pars_fragment:xy,iridescence_pars_fragment:yy,opaque_fragment:My,packing:Sy,premultiplied_alpha_fragment:by,project_vertex:wy,dithering_fragment:Ey,dithering_pars_fragment:Ty,roughnessmap_fragment:Ay,roughnessmap_pars_fragment:Cy,shadowmap_pars_fragment:Ry,shadowmap_pars_vertex:Py,shadowmap_vertex:Dy,shadowmask_pars_fragment:Ly,skinbase_vertex:Iy,skinning_pars_vertex:Uy,skinning_vertex:Fy,skinnormal_vertex:Ny,specularmap_fragment:Oy,specularmap_pars_fragment:By,tonemapping_fragment:ky,tonemapping_pars_fragment:zy,transmission_fragment:Hy,transmission_pars_fragment:Vy,uv_pars_fragment:Gy,uv_pars_vertex:Wy,uv_vertex:Xy,worldpos_vertex:Yy,background_vert:$y,background_frag:qy,backgroundCube_vert:Ky,backgroundCube_frag:jy,cube_vert:Zy,cube_frag:Jy,depth_vert:Qy,depth_frag:eM,distanceRGBA_vert:tM,distanceRGBA_frag:nM,equirect_vert:iM,equirect_frag:sM,linedashed_vert:rM,linedashed_frag:oM,meshbasic_vert:aM,meshbasic_frag:lM,meshlambert_vert:cM,meshlambert_frag:uM,meshmatcap_vert:hM,meshmatcap_frag:fM,meshnormal_vert:dM,meshnormal_frag:pM,meshphong_vert:mM,meshphong_frag:gM,meshphysical_vert:vM,meshphysical_frag:_M,meshtoon_vert:xM,meshtoon_frag:yM,points_vert:MM,points_frag:SM,shadow_vert:bM,shadow_frag:wM,sprite_vert:EM,sprite_frag:TM},ke={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},yi={basic:{uniforms:yn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:yn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new ft(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:yn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:yn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:yn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new ft(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:yn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:yn([ke.points,ke.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:yn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:yn([ke.common,ke.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:yn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:yn([ke.sprite,ke.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:yn([ke.common,ke.displacementmap,{referencePosition:{value:new ee},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:yn([ke.lights,ke.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};yi.physical={uniforms:yn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};const ha={r:0,b:0,g:0},Fs=new Zi,AM=new It;function CM(n,e,t,i,s,r,o){const a=new ft(0);let l=r===!0?0:1,c,u,h=null,f=0,m=null;function g(x){let b=x.isScene===!0?x.background:null;return b&&b.isTexture&&(b=(x.backgroundBlurriness>0?t:e).get(b)),b}function v(x){let b=!1;const _=g(x);_===null?d(a,l):_&&_.isColor&&(d(_,1),b=!0);const D=n.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(x,b){const _=g(b);_&&(_.isCubeTexture||_.mapping===ml)?(u===void 0&&(u=new Lt(new Vo(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:Wr(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(D,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Fs.copy(b.backgroundRotation),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Fs.y*=-1,Fs.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(AM.makeRotationFromEuler(Fs)),u.material.toneMapped=ct.getTransfer(_.colorSpace)!==yt,(h!==_||f!==_.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,h=_,f=_.version,m=n.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Lt(new Wt(2,2),new $n({name:"BackgroundMaterial",uniforms:Wr(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ct.getTransfer(_.colorSpace)!==yt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,m=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function d(x,b){x.getRGB(ha,tm(n)),i.buffers.color.setClear(ha.r,ha.g,ha.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(x,b=1){a.set(x),l=b,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,d(a,l)},render:v,addToRenderList:p}}function RM(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(M,R,U,O,Y){let K=!1;const $=h(O,U,R);r!==$&&(r=$,c(r.object)),K=m(M,O,U,Y),K&&g(M,O,U,Y),Y!==null&&e.update(Y,n.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,_(M,R,U,O),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function h(M,R,U){const O=U.wireframe===!0;let Y=i[M.id];Y===void 0&&(Y={},i[M.id]=Y);let K=Y[R.id];K===void 0&&(K={},Y[R.id]=K);let $=K[O];return $===void 0&&($=f(l()),K[O]=$),$}function f(M){const R=[],U=[],O=[];for(let Y=0;Y<t;Y++)R[Y]=0,U[Y]=0,O[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:O,object:M,attributes:{},index:null}}function m(M,R,U,O){const Y=r.attributes,K=R.attributes;let $=0;const Z=U.getAttributes();for(const V in Z)if(Z[V].location>=0){const B=Y[V];let j=K[V];if(j===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(j=M.instanceColor)),B===void 0||B.attribute!==j||j&&B.data!==j.data)return!0;$++}return r.attributesNum!==$||r.index!==O}function g(M,R,U,O){const Y={},K=R.attributes;let $=0;const Z=U.getAttributes();for(const V in Z)if(Z[V].location>=0){let B=K[V];B===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(B=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(B=M.instanceColor));const j={};j.attribute=B,B&&B.data&&(j.data=B.data),Y[V]=j,$++}r.attributes=Y,r.attributesNum=$,r.index=O}function v(){const M=r.newAttributes;for(let R=0,U=M.length;R<U;R++)M[R]=0}function p(M){d(M,0)}function d(M,R){const U=r.newAttributes,O=r.enabledAttributes,Y=r.attributeDivisors;U[M]=1,O[M]===0&&(n.enableVertexAttribArray(M),O[M]=1),Y[M]!==R&&(n.vertexAttribDivisor(M,R),Y[M]=R)}function x(){const M=r.newAttributes,R=r.enabledAttributes;for(let U=0,O=R.length;U<O;U++)R[U]!==M[U]&&(n.disableVertexAttribArray(U),R[U]=0)}function b(M,R,U,O,Y,K,$){$===!0?n.vertexAttribIPointer(M,R,U,Y,K):n.vertexAttribPointer(M,R,U,O,Y,K)}function _(M,R,U,O){v();const Y=O.attributes,K=U.getAttributes(),$=R.defaultAttributeValues;for(const Z in K){const V=K[Z];if(V.location>=0){let se=Y[Z];if(se===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(se=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(se=M.instanceColor)),se!==void 0){const B=se.normalized,j=se.itemSize,W=e.get(se);if(W===void 0)continue;const de=W.buffer,ne=W.type,ve=W.bytesPerElement,Se=ne===n.INT||ne===n.UNSIGNED_INT||se.gpuType===Gu;if(se.isInterleavedBufferAttribute){const Me=se.data,Be=Me.stride,ze=se.offset;if(Me.isInstancedInterleavedBuffer){for(let We=0;We<V.locationSize;We++)d(V.location+We,Me.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let We=0;We<V.locationSize;We++)p(V.location+We);n.bindBuffer(n.ARRAY_BUFFER,de);for(let We=0;We<V.locationSize;We++)b(V.location+We,j/V.locationSize,ne,B,Be*ve,(ze+j/V.locationSize*We)*ve,Se)}else{if(se.isInstancedBufferAttribute){for(let Me=0;Me<V.locationSize;Me++)d(V.location+Me,se.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Me=0;Me<V.locationSize;Me++)p(V.location+Me);n.bindBuffer(n.ARRAY_BUFFER,de);for(let Me=0;Me<V.locationSize;Me++)b(V.location+Me,j/V.locationSize,ne,B,j*ve,j/V.locationSize*Me*ve,Se)}}else if($!==void 0){const B=$[Z];if(B!==void 0)switch(B.length){case 2:n.vertexAttrib2fv(V.location,B);break;case 3:n.vertexAttrib3fv(V.location,B);break;case 4:n.vertexAttrib4fv(V.location,B);break;default:n.vertexAttrib1fv(V.location,B)}}}}x()}function D(){I();for(const M in i){const R=i[M];for(const U in R){const O=R[U];for(const Y in O)u(O[Y].object),delete O[Y];delete R[U]}delete i[M]}}function T(M){if(i[M.id]===void 0)return;const R=i[M.id];for(const U in R){const O=R[U];for(const Y in O)u(O[Y].object),delete O[Y];delete R[U]}delete i[M.id]}function E(M){for(const R in i){const U=i[R];if(U[M.id]===void 0)continue;const O=U[M.id];for(const Y in O)u(O[Y].object),delete O[Y];delete U[M.id]}}function I(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:y,dispose:D,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function PM(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let m=0;for(let g=0;g<h;g++)m+=u[g];t.update(m,i,1)}function l(c,u,h,f){if(h===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*f[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function DM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==ni&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const I=E===ko&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==ji&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ki&&!I)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:D,maxSamples:T}}function LM(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new Qn,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const m=h.length!==0||f||i!==0||s;return s=f,i=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,m){const g=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,d=n.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{const x=r?0:i,b=x*4;let _=d.clippingState||null;l.value=_,_=u(g,f,b,m);for(let D=0;D!==b;++D)_[D]=t[D];d.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,m,g){const v=h!==null?h.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const d=m+v*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<d)&&(p=new Float32Array(d));for(let b=0,_=m;b!==v;++b,_+=4)o.copy(h[b]).applyMatrix4(x,a),o.normal.toArray(p,_),p[_+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function IM(n){let e=new WeakMap;function t(o,a){return a===Hc?o.mapping=zr:a===Vc&&(o.mapping=Hr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Hc||a===Vc)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new W_(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}class er extends nm{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Er=4,bf=[.125,.215,.35,.446,.526,.582],Vs=20,Ql=new er,wf=new ft;let ec=null,tc=0,nc=0,ic=!1;const Bs=(1+Math.sqrt(5))/2,xr=1/Bs,Ef=[new ee(-Bs,xr,0),new ee(Bs,xr,0),new ee(-xr,0,Bs),new ee(xr,0,Bs),new ee(0,Bs,-xr),new ee(0,Bs,xr),new ee(-1,1,-1),new ee(1,1,-1),new ee(-1,1,1),new ee(1,1,1)];class Tf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){ec=this._renderer.getRenderTarget(),tc=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ec,tc,nc),this._renderer.xr.enabled=ic,e.scissorTest=!1,fa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zr||e.mapping===Hr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ec=this._renderer.getRenderTarget(),tc=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Jt,minFilter:Jt,generateMipmaps:!1,type:ko,format:ni,colorSpace:Kr,depthBuffer:!1},s=Af(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Af(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=UM(r)),this._blurMaterial=FM(r,e,t)}return s}_compileMaterial(e){const t=new Lt(this._lodPlanes[0],e);this._renderer.compile(t,Ql)}_sceneToCubeUV(e,t,i,s){const a=new Xn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(wf),u.toneMapping=Ms,u.autoClear=!1;const m=new Zs({name:"PMREM.Background",side:Ln,depthWrite:!1,depthTest:!1}),g=new Lt(new Vo,m);let v=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,v=!0):(m.color.copy(wf),v=!0);for(let d=0;d<6;d++){const x=d%3;x===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):x===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));const b=this._cubeSize;fa(s,x*b,d>2?b:0,b,b),u.setRenderTarget(s),v&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===zr||e.mapping===Hr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;fa(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Ql)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ef[(s-r-1)%Ef.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Lt(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Vs-1),v=r/g,p=isFinite(r)?1+Math.floor(u*v):Vs;p>Vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Vs}`);const d=[];let x=0;for(let E=0;E<Vs;++E){const I=E/v,y=Math.exp(-I*I/2);d.push(y),E===0?x+=y:E<p&&(x+=2*y)}for(let E=0;E<d.length;E++)d[E]=d[E]/x;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-i;const _=this._sizeLods[s],D=3*_*(s>b-Er?s-b+Er:0),T=4*(this._cubeSize-_);fa(t,D,T,3*_,2*_),l.setRenderTarget(t),l.render(h,Ql)}}function UM(n){const e=[],t=[],i=[];let s=n;const r=n-Er+1+bf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Er?l=bf[o-n+Er-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,g=6,v=3,p=2,d=1,x=new Float32Array(v*g*m),b=new Float32Array(p*g*m),_=new Float32Array(d*g*m);for(let T=0;T<m;T++){const E=T%3*2/3-1,I=T>2?0:-1,y=[E,I,0,E+2/3,I,0,E+2/3,I+1,0,E,I,0,E+2/3,I+1,0,E,I+1,0];x.set(y,v*g*T),b.set(f,p*g*T);const M=[T,T,T,T,T,T];_.set(M,d*g*T)}const D=new es;D.setAttribute("position",new wi(x,v)),D.setAttribute("uv",new wi(b,p)),D.setAttribute("faceIndex",new wi(_,d)),e.push(D),s>Er&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Af(n,e,t){const i=new js(n,e,t);return i.texture.mapping=ml,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fa(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function FM(n,e,t){const i=new Float32Array(Vs),s=new ee(0,1,0);return new $n({name:"SphericalGaussianBlur",defines:{n:Vs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zu(),fragmentShader:`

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
		`,blending:ys,depthTest:!1,depthWrite:!1})}function Cf(){return new $n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zu(),fragmentShader:`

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
		`,blending:ys,depthTest:!1,depthWrite:!1})}function Rf(){return new $n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ys,depthTest:!1,depthWrite:!1})}function Zu(){return`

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
	`}function NM(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Hc||l===Vc,u=l===zr||l===Hr;if(c||u){let h=e.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Tf(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const m=a.image;return c&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new Tf(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function OM(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&fo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function BM(n,e,t,i){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const v=f.morphAttributes[g];for(let p=0,d=v.length;p<d;p++)e.remove(v[p])}f.removeEventListener("dispose",o),delete s[f.id];const m=r.get(f);m&&(e.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(h){const f=h.attributes;for(const g in f)e.update(f[g],n.ARRAY_BUFFER);const m=h.morphAttributes;for(const g in m){const v=m[g];for(let p=0,d=v.length;p<d;p++)e.update(v[p],n.ARRAY_BUFFER)}}function c(h){const f=[],m=h.index,g=h.attributes.position;let v=0;if(m!==null){const x=m.array;v=m.version;for(let b=0,_=x.length;b<_;b+=3){const D=x[b+0],T=x[b+1],E=x[b+2];f.push(D,T,T,E,E,D)}}else if(g!==void 0){const x=g.array;v=g.version;for(let b=0,_=x.length/3-1;b<_;b+=3){const D=b+0,T=b+1,E=b+2;f.push(D,T,T,E,E,D)}}else return;const p=new(Kp(f)?em:Qp)(f,1);p.version=v;const d=r.get(h);d&&e.remove(d),r.set(h,p)}function u(h){const f=r.get(h);if(f){const m=h.index;m!==null&&f.version<m.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function kM(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,m){n.drawElements(i,m,r,f*o),t.update(m,i,1)}function c(f,m,g){g!==0&&(n.drawElementsInstanced(i,m,r,f*o,g),t.update(m,i,g))}function u(f,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,f,0,g);let p=0;for(let d=0;d<g;d++)p+=m[d];t.update(p,i,1)}function h(f,m,g,v){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)c(f[d]/o,m[d],v[d]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,r,f,0,v,0,g);let d=0;for(let x=0;x<g;x++)d+=m[x]*v[x];t.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function zM(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function HM(n,e,t){const i=new WeakMap,s=new Nt;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let M=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",M)};var m=M;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),p===!0&&(_=3);let D=a.attributes.position.count*_,T=1;D>e.maxTextureSize&&(T=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);const E=new Float32Array(D*T*4*h),I=new Zp(E,D,T,h);I.type=ki,I.needsUpdate=!0;const y=_*4;for(let R=0;R<h;R++){const U=d[R],O=x[R],Y=b[R],K=D*T*4*R;for(let $=0;$<U.count;$++){const Z=$*y;g===!0&&(s.fromBufferAttribute(U,$),E[K+Z+0]=s.x,E[K+Z+1]=s.y,E[K+Z+2]=s.z,E[K+Z+3]=0),v===!0&&(s.fromBufferAttribute(O,$),E[K+Z+4]=s.x,E[K+Z+5]=s.y,E[K+Z+6]=s.z,E[K+Z+7]=0),p===!0&&(s.fromBufferAttribute(Y,$),E[K+Z+8]=s.x,E[K+Z+9]=s.y,E[K+Z+10]=s.z,E[K+Z+11]=Y.itemSize===4?s.w:1)}}f={count:h,texture:I,size:new at(D,T)},i.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function VM(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}class om extends bn{constructor(e,t,i,s,r,o,a,l,c,u=Fr){if(u!==Fr&&u!==Gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Fr&&(i=Ks),i===void 0&&u===Gr&&(i=Vr),super(null,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:oi,this.minFilter=l!==void 0?l:oi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const am=new bn,Pf=new om(1,1),lm=new Zp,cm=new C_,um=new im,Df=[],Lf=[],If=new Float32Array(16),Uf=new Float32Array(9),Ff=new Float32Array(4);function Zr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Df[s];if(r===void 0&&(r=new Float32Array(s),Df[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Yt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function $t(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function xl(n,e){let t=Lf[e];t===void 0&&(t=new Int32Array(e),Lf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function GM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function WM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2fv(this.addr,e),$t(t,e)}}function XM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;n.uniform3fv(this.addr,e),$t(t,e)}}function YM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4fv(this.addr,e),$t(t,e)}}function $M(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Yt(t,i))return;Ff.set(i),n.uniformMatrix2fv(this.addr,!1,Ff),$t(t,i)}}function qM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Yt(t,i))return;Uf.set(i),n.uniformMatrix3fv(this.addr,!1,Uf),$t(t,i)}}function KM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Yt(t,i))return;If.set(i),n.uniformMatrix4fv(this.addr,!1,If),$t(t,i)}}function jM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ZM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2iv(this.addr,e),$t(t,e)}}function JM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3iv(this.addr,e),$t(t,e)}}function QM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4iv(this.addr,e),$t(t,e)}}function eS(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function tS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2uiv(this.addr,e),$t(t,e)}}function nS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3uiv(this.addr,e),$t(t,e)}}function iS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4uiv(this.addr,e),$t(t,e)}}function sS(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Pf.compareFunction=qp,r=Pf):r=am,t.setTexture2D(e||r,s)}function rS(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||cm,s)}function oS(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||um,s)}function aS(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||lm,s)}function lS(n){switch(n){case 5126:return GM;case 35664:return WM;case 35665:return XM;case 35666:return YM;case 35674:return $M;case 35675:return qM;case 35676:return KM;case 5124:case 35670:return jM;case 35667:case 35671:return ZM;case 35668:case 35672:return JM;case 35669:case 35673:return QM;case 5125:return eS;case 36294:return tS;case 36295:return nS;case 36296:return iS;case 35678:case 36198:case 36298:case 36306:case 35682:return sS;case 35679:case 36299:case 36307:return rS;case 35680:case 36300:case 36308:case 36293:return oS;case 36289:case 36303:case 36311:case 36292:return aS}}function cS(n,e){n.uniform1fv(this.addr,e)}function uS(n,e){const t=Zr(e,this.size,2);n.uniform2fv(this.addr,t)}function hS(n,e){const t=Zr(e,this.size,3);n.uniform3fv(this.addr,t)}function fS(n,e){const t=Zr(e,this.size,4);n.uniform4fv(this.addr,t)}function dS(n,e){const t=Zr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function pS(n,e){const t=Zr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function mS(n,e){const t=Zr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function gS(n,e){n.uniform1iv(this.addr,e)}function vS(n,e){n.uniform2iv(this.addr,e)}function _S(n,e){n.uniform3iv(this.addr,e)}function xS(n,e){n.uniform4iv(this.addr,e)}function yS(n,e){n.uniform1uiv(this.addr,e)}function MS(n,e){n.uniform2uiv(this.addr,e)}function SS(n,e){n.uniform3uiv(this.addr,e)}function bS(n,e){n.uniform4uiv(this.addr,e)}function wS(n,e,t){const i=this.cache,s=e.length,r=xl(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||am,r[o])}function ES(n,e,t){const i=this.cache,s=e.length,r=xl(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||cm,r[o])}function TS(n,e,t){const i=this.cache,s=e.length,r=xl(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||um,r[o])}function AS(n,e,t){const i=this.cache,s=e.length,r=xl(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||lm,r[o])}function CS(n){switch(n){case 5126:return cS;case 35664:return uS;case 35665:return hS;case 35666:return fS;case 35674:return dS;case 35675:return pS;case 35676:return mS;case 5124:case 35670:return gS;case 35667:case 35671:return vS;case 35668:case 35672:return _S;case 35669:case 35673:return xS;case 5125:return yS;case 36294:return MS;case 36295:return SS;case 36296:return bS;case 35678:case 36198:case 36298:case 36306:case 35682:return wS;case 35679:case 36299:case 36307:return ES;case 35680:case 36300:case 36308:case 36293:return TS;case 36289:case 36303:case 36311:case 36292:return AS}}class RS{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=lS(t.type)}}class PS{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=CS(t.type)}}class DS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const sc=/(\w+)(\])?(\[|\.)?/g;function Nf(n,e){n.seq.push(e),n.map[e.id]=e}function LS(n,e,t){const i=n.name,s=i.length;for(sc.lastIndex=0;;){const r=sc.exec(i),o=sc.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Nf(t,c===void 0?new RS(a,n,e):new PS(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new DS(a),Nf(t,h)),t=h}}}class Ua{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);LS(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function Of(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const IS=37297;let US=0;function FS(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Bf=new rt;function NS(n){ct._getMatrix(Bf,ct.workingColorSpace,n);const e=`mat3( ${Bf.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case gl:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function kf(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+FS(n.getShaderSource(e),o)}else return s}function OS(n,e){const t=NS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function BS(n,e){let t;switch(e){case k0:t="Linear";break;case z0:t="Reinhard";break;case H0:t="Cineon";break;case V0:t="ACESFilmic";break;case W0:t="AgX";break;case X0:t="Neutral";break;case G0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const da=new ee;function kS(){ct.getLuminanceCoefficients(da);const n=da.x.toFixed(4),e=da.y.toFixed(4),t=da.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function HS(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function VS(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function po(n){return n!==""}function zf(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const GS=/^[ \t]*#include +<([\w\d./]+)>/gm;function _u(n){return n.replace(GS,XS)}const WS=new Map;function XS(n,e){let t=ot[e];if(t===void 0){const i=WS.get(e);if(i!==void 0)t=ot[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return _u(t)}const YS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vf(n){return n.replace(YS,$S)}function $S(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function qS(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Fp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===_0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ui&&(e="SHADOWMAP_TYPE_VSM"),e}function KS(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case zr:case Hr:e="ENVMAP_TYPE_CUBE";break;case ml:e="ENVMAP_TYPE_CUBE_UV";break}return e}function jS(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Hr:e="ENVMAP_MODE_REFRACTION";break}return e}function ZS(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Np:e="ENVMAP_BLENDING_MULTIPLY";break;case O0:e="ENVMAP_BLENDING_MIX";break;case B0:e="ENVMAP_BLENDING_ADD";break}return e}function JS(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function QS(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=qS(t),c=KS(t),u=jS(t),h=ZS(t),f=JS(t),m=zS(t),g=HS(r),v=s.createProgram();let p,d,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(po).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(po).join(`
`),d.length>0&&(d+=`
`)):(p=[Gf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),d=[Gf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ms?"#define TONE_MAPPING":"",t.toneMapping!==Ms?ot.tonemapping_pars_fragment:"",t.toneMapping!==Ms?BS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,OS("linearToOutputTexel",t.outputColorSpace),kS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(po).join(`
`)),o=_u(o),o=zf(o,t),o=Hf(o,t),a=_u(a),a=zf(a,t),a=Hf(a,t),o=Vf(o),a=Vf(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===ef?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ef?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const b=x+p+o,_=x+d+a,D=Of(s,s.VERTEX_SHADER,b),T=Of(s,s.FRAGMENT_SHADER,_);s.attachShader(v,D),s.attachShader(v,T),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(R){if(n.debug.checkShaderErrors){const U=s.getProgramInfoLog(v).trim(),O=s.getShaderInfoLog(D).trim(),Y=s.getShaderInfoLog(T).trim();let K=!0,$=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,D,T);else{const Z=kf(s,D,"vertex"),V=kf(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+Z+`
`+V)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(O===""||Y==="")&&($=!1);$&&(R.diagnostics={runnable:K,programLog:U,vertexShader:{log:O,prefix:p},fragmentShader:{log:Y,prefix:d}})}s.deleteShader(D),s.deleteShader(T),I=new Ua(s,v),y=VS(s,v)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,IS)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=US++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=T,this}let eb=0;class tb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new nb(e),t.set(e,i)),i}}class nb{constructor(e){this.id=eb++,this.code=e,this.usedTimes=0}}function ib(n,e,t,i,s,r,o){const a=new ju,l=new tb,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,M,R,U,O){const Y=U.fog,K=O.geometry,$=y.isMeshStandardMaterial?U.environment:null,Z=(y.isMeshStandardMaterial?t:e).get(y.envMap||$),V=Z&&Z.mapping===ml?Z.image.height:null,se=g[y.type];y.precision!==null&&(m=s.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const B=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,j=B!==void 0?B.length:0;let W=0;K.morphAttributes.position!==void 0&&(W=1),K.morphAttributes.normal!==void 0&&(W=2),K.morphAttributes.color!==void 0&&(W=3);let de,ne,ve,Se;if(se){const lt=yi[se];de=lt.vertexShader,ne=lt.fragmentShader}else de=y.vertexShader,ne=y.fragmentShader,l.update(y),ve=l.getVertexShaderID(y),Se=l.getFragmentShaderID(y);const Me=n.getRenderTarget(),Be=n.state.buffers.depth.getReversed(),ze=O.isInstancedMesh===!0,We=O.isBatchedMesh===!0,be=!!y.map,P=!!y.matcap,N=!!Z,A=!!y.aoMap,ge=!!y.lightMap,ae=!!y.bumpMap,oe=!!y.normalMap,pe=!!y.displacementMap,xe=!!y.emissiveMap,ue=!!y.metalnessMap,w=!!y.roughnessMap,S=y.anisotropy>0,L=y.clearcoat>0,G=y.dispersion>0,J=y.iridescence>0,re=y.sheen>0,Ae=y.transmission>0,we=S&&!!y.anisotropyMap,Re=L&&!!y.clearcoatMap,ie=L&&!!y.clearcoatNormalMap,te=L&&!!y.clearcoatRoughnessMap,me=J&&!!y.iridescenceMap,F=J&&!!y.iridescenceThicknessMap,z=re&&!!y.sheenColorMap,X=re&&!!y.sheenRoughnessMap,Te=!!y.specularMap,De=!!y.specularColorMap,Ve=!!y.specularIntensityMap,H=Ae&&!!y.transmissionMap,Ee=Ae&&!!y.thicknessMap,he=!!y.gradientMap,ce=!!y.alphaMap,Pe=y.alphaTest>0,Ue=!!y.alphaHash,Qe=!!y.extensions;let ut=Ms;y.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(ut=n.toneMapping);const Ct={shaderID:se,shaderType:y.type,shaderName:y.name,vertexShader:de,fragmentShader:ne,defines:y.defines,customVertexShaderID:ve,customFragmentShaderID:Se,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:We,batchingColor:We&&O._colorsTexture!==null,instancing:ze,instancingColor:ze&&O.instanceColor!==null,instancingMorph:ze&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Me===null?n.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:Kr,alphaToCoverage:!!y.alphaToCoverage,map:be,matcap:P,envMap:N,envMapMode:N&&Z.mapping,envMapCubeUVHeight:V,aoMap:A,lightMap:ge,bumpMap:ae,normalMap:oe,displacementMap:f&&pe,emissiveMap:xe,normalMapObjectSpace:oe&&y.normalMapType===j0,normalMapTangentSpace:oe&&y.normalMapType===K0,metalnessMap:ue,roughnessMap:w,anisotropy:S,anisotropyMap:we,clearcoat:L,clearcoatMap:Re,clearcoatNormalMap:ie,clearcoatRoughnessMap:te,dispersion:G,iridescence:J,iridescenceMap:me,iridescenceThicknessMap:F,sheen:re,sheenColorMap:z,sheenRoughnessMap:X,specularMap:Te,specularColorMap:De,specularIntensityMap:Ve,transmission:Ae,transmissionMap:H,thicknessMap:Ee,gradientMap:he,opaque:y.transparent===!1&&y.blending===Ur&&y.alphaToCoverage===!1,alphaMap:ce,alphaTest:Pe,alphaHash:Ue,combine:y.combine,mapUv:be&&v(y.map.channel),aoMapUv:A&&v(y.aoMap.channel),lightMapUv:ge&&v(y.lightMap.channel),bumpMapUv:ae&&v(y.bumpMap.channel),normalMapUv:oe&&v(y.normalMap.channel),displacementMapUv:pe&&v(y.displacementMap.channel),emissiveMapUv:xe&&v(y.emissiveMap.channel),metalnessMapUv:ue&&v(y.metalnessMap.channel),roughnessMapUv:w&&v(y.roughnessMap.channel),anisotropyMapUv:we&&v(y.anisotropyMap.channel),clearcoatMapUv:Re&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:ie&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:F&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:z&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:X&&v(y.sheenRoughnessMap.channel),specularMapUv:Te&&v(y.specularMap.channel),specularColorMapUv:De&&v(y.specularColorMap.channel),specularIntensityMapUv:Ve&&v(y.specularIntensityMap.channel),transmissionMapUv:H&&v(y.transmissionMap.channel),thicknessMapUv:Ee&&v(y.thicknessMap.channel),alphaMapUv:ce&&v(y.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(oe||S),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!K.attributes.uv&&(be||ce),fog:!!Y,useFog:y.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Be,skinning:O.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:W,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ut,decodeVideoTexture:be&&y.map.isVideoTexture===!0&&ct.getTransfer(y.map.colorSpace)===yt,decodeVideoTextureEmissive:xe&&y.emissiveMap.isVideoTexture===!0&&ct.getTransfer(y.emissiveMap.colorSpace)===yt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ei,flipSided:y.side===Ln,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Qe&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&y.extensions.multiDraw===!0||We)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ct.vertexUv1s=c.has(1),Ct.vertexUv2s=c.has(2),Ct.vertexUv3s=c.has(3),c.clear(),Ct}function d(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const R in y.defines)M.push(R),M.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(x(M,y),b(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function x(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function b(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){const M=g[y.type];let R;if(M){const U=yi[M];R=z_.clone(U.uniforms)}else R=y.uniforms;return R}function D(y,M){let R;for(let U=0,O=u.length;U<O;U++){const Y=u[U];if(Y.cacheKey===M){R=Y,++R.usedTimes;break}}return R===void 0&&(R=new QS(n,M,y,r),u.push(R)),R}function T(y){if(--y.usedTimes===0){const M=u.indexOf(y);u[M]=u[u.length-1],u.pop(),y.destroy()}}function E(y){l.remove(y)}function I(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:_,acquireProgram:D,releaseProgram:T,releaseShaderCache:E,programs:u,dispose:I}}function sb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function rb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Wf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Xf(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,f,m,g,v,p){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:m,groupOrder:g,renderOrder:h.renderOrder,z:v,group:p},n[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=m,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=v,d.group=p),e++,d}function a(h,f,m,g,v,p){const d=o(h,f,m,g,v,p);m.transmission>0?i.push(d):m.transparent===!0?s.push(d):t.push(d)}function l(h,f,m,g,v,p){const d=o(h,f,m,g,v,p);m.transmission>0?i.unshift(d):m.transparent===!0?s.unshift(d):t.unshift(d)}function c(h,f){t.length>1&&t.sort(h||rb),i.length>1&&i.sort(f||Wf),s.length>1&&s.sort(f||Wf)}function u(){for(let h=e,f=n.length;h<f;h++){const m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function ob(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new Xf,n.set(i,[o])):s>=r.length?(o=new Xf,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function ab(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ee,color:new ft};break;case"SpotLight":t={position:new ee,direction:new ee,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ee,color:new ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ee,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":t={color:new ft,position:new ee,halfWidth:new ee,halfHeight:new ee};break}return n[e.id]=t,t}}}function lb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let cb=0;function ub(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function hb(n){const e=new ab,t=lb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new ee);const s=new ee,r=new It,o=new It;function a(c){let u=0,h=0,f=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let m=0,g=0,v=0,p=0,d=0,x=0,b=0,_=0,D=0,T=0,E=0;c.sort(ub);for(let y=0,M=c.length;y<M;y++){const R=c[y],U=R.color,O=R.intensity,Y=R.distance,K=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=U.r*O,h+=U.g*O,f+=U.b*O;else if(R.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(R.sh.coefficients[$],O);E++}else if(R.isDirectionalLight){const $=e.get(R);if($.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Z=R.shadow,V=t.get(R);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,i.directionalShadow[m]=V,i.directionalShadowMap[m]=K,i.directionalShadowMatrix[m]=R.shadow.matrix,x++}i.directional[m]=$,m++}else if(R.isSpotLight){const $=e.get(R);$.position.setFromMatrixPosition(R.matrixWorld),$.color.copy(U).multiplyScalar(O),$.distance=Y,$.coneCos=Math.cos(R.angle),$.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),$.decay=R.decay,i.spot[v]=$;const Z=R.shadow;if(R.map&&(i.spotLightMap[D]=R.map,D++,Z.updateMatrices(R),R.castShadow&&T++),i.spotLightMatrix[v]=Z.matrix,R.castShadow){const V=t.get(R);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,i.spotShadow[v]=V,i.spotShadowMap[v]=K,_++}v++}else if(R.isRectAreaLight){const $=e.get(R);$.color.copy(U).multiplyScalar(O),$.halfWidth.set(R.width*.5,0,0),$.halfHeight.set(0,R.height*.5,0),i.rectArea[p]=$,p++}else if(R.isPointLight){const $=e.get(R);if($.color.copy(R.color).multiplyScalar(R.intensity),$.distance=R.distance,$.decay=R.decay,R.castShadow){const Z=R.shadow,V=t.get(R);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,V.shadowCameraNear=Z.camera.near,V.shadowCameraFar=Z.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=K,i.pointShadowMatrix[g]=R.shadow.matrix,b++}i.point[g]=$,g++}else if(R.isHemisphereLight){const $=e.get(R);$.skyColor.copy(R.color).multiplyScalar(O),$.groundColor.copy(R.groundColor).multiplyScalar(O),i.hemi[d]=$,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ke.LTC_FLOAT_1,i.rectAreaLTC2=ke.LTC_FLOAT_2):(i.rectAreaLTC1=ke.LTC_HALF_1,i.rectAreaLTC2=ke.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const I=i.hash;(I.directionalLength!==m||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==p||I.hemiLength!==d||I.numDirectionalShadows!==x||I.numPointShadows!==b||I.numSpotShadows!==_||I.numSpotMaps!==D||I.numLightProbes!==E)&&(i.directional.length=m,i.spot.length=v,i.rectArea.length=p,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=_+D-T,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=E,I.directionalLength=m,I.pointLength=g,I.spotLength=v,I.rectAreaLength=p,I.hemiLength=d,I.numDirectionalShadows=x,I.numPointShadows=b,I.numSpotShadows=_,I.numSpotMaps=D,I.numLightProbes=E,i.version=cb++)}function l(c,u){let h=0,f=0,m=0,g=0,v=0;const p=u.matrixWorldInverse;for(let d=0,x=c.length;d<x;d++){const b=c[d];if(b.isDirectionalLight){const _=i.directional[h];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),h++}else if(b.isSpotLight){const _=i.spot[m];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),m++}else if(b.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(p),o.identity(),r.copy(b.matrixWorld),r.premultiply(p),o.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){const _=i.point[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){const _=i.hemi[v];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:i}}function Yf(n){const e=new hb(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function fb(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Yf(n),e.set(s,[a])):r>=o.length?(a=new Yf(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}class db extends Ho{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=$0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class pb extends Ho{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const mb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gb=`uniform sampler2D shadow_pass;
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
}`;function vb(n,e,t){let i=new sm;const s=new at,r=new at,o=new Nt,a=new db({depthPacking:q0}),l=new pb,c={},u=t.maxTextureSize,h={[Ki]:Ln,[Ln]:Ki,[ei]:ei},f=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:mb,fragmentShader:gb}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const g=new es;g.setAttribute("position",new wi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Lt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fp;let d=this.type;this.render=function(T,E,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const y=n.getRenderTarget(),M=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),U=n.state;U.setBlending(ys),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const O=d!==Ui&&this.type===Ui,Y=d===Ui&&this.type!==Ui;for(let K=0,$=T.length;K<$;K++){const Z=T[K],V=Z.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const se=V.getFrameExtents();if(s.multiply(se),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/se.x),s.x=r.x*se.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/se.y),s.y=r.y*se.y,V.mapSize.y=r.y)),V.map===null||O===!0||Y===!0){const j=this.type!==Ui?{minFilter:oi,magFilter:oi}:{};V.map!==null&&V.map.dispose(),V.map=new js(s.x,s.y,j),V.map.texture.name=Z.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();const B=V.getViewportCount();for(let j=0;j<B;j++){const W=V.getViewport(j);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),U.viewport(o),V.updateMatrices(Z,j),i=V.getFrustum(),_(E,I,V.camera,Z,this.type)}V.isPointLightShadow!==!0&&this.type===Ui&&x(V,I),V.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(y,M,R)};function x(T,E){const I=e.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new js(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(E,null,I,f,v,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(E,null,I,m,v,null)}function b(T,E,I,y){let M=null;const R=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)M=R;else if(M=I.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const U=M.uuid,O=E.uuid;let Y=c[U];Y===void 0&&(Y={},c[U]=Y);let K=Y[O];K===void 0&&(K=M.clone(),Y[O]=K,E.addEventListener("dispose",D)),M=K}if(M.visible=E.visible,M.wireframe=E.wireframe,y===Ui?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:h[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const U=n.properties.get(M);U.light=I}return M}function _(T,E,I,y,M){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Ui)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);const O=e.update(T),Y=T.material;if(Array.isArray(Y)){const K=O.groups;for(let $=0,Z=K.length;$<Z;$++){const V=K[$],se=Y[V.materialIndex];if(se&&se.visible){const B=b(T,se,y,M);T.onBeforeShadow(n,T,E,I,O,B,V),n.renderBufferDirect(I,null,O,B,T,V),T.onAfterShadow(n,T,E,I,O,B,V)}}}else if(Y.visible){const K=b(T,Y,y,M);T.onBeforeShadow(n,T,E,I,O,K,null),n.renderBufferDirect(I,null,O,K,T,null),T.onAfterShadow(n,T,E,I,O,K,null)}}const U=T.children;for(let O=0,Y=U.length;O<Y;O++)_(U[O],E,I,y,M)}function D(T){T.target.removeEventListener("dispose",D);for(const I in c){const y=c[I],M=T.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}const _b={[Uc]:Fc,[Nc]:kc,[Oc]:zc,[kr]:Bc,[Fc]:Uc,[kc]:Nc,[zc]:Oc,[Bc]:kr};function xb(n,e){function t(){let H=!1;const Ee=new Nt;let he=null;const ce=new Nt(0,0,0,0);return{setMask:function(Pe){he!==Pe&&!H&&(n.colorMask(Pe,Pe,Pe,Pe),he=Pe)},setLocked:function(Pe){H=Pe},setClear:function(Pe,Ue,Qe,ut,Ct){Ct===!0&&(Pe*=ut,Ue*=ut,Qe*=ut),Ee.set(Pe,Ue,Qe,ut),ce.equals(Ee)===!1&&(n.clearColor(Pe,Ue,Qe,ut),ce.copy(Ee))},reset:function(){H=!1,he=null,ce.set(-1,0,0,0)}}}function i(){let H=!1,Ee=!1,he=null,ce=null,Pe=null;return{setReversed:function(Ue){if(Ee!==Ue){const Qe=e.get("EXT_clip_control");Ee?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT);const ut=Pe;Pe=null,this.setClear(ut)}Ee=Ue},getReversed:function(){return Ee},setTest:function(Ue){Ue?Me(n.DEPTH_TEST):Be(n.DEPTH_TEST)},setMask:function(Ue){he!==Ue&&!H&&(n.depthMask(Ue),he=Ue)},setFunc:function(Ue){if(Ee&&(Ue=_b[Ue]),ce!==Ue){switch(Ue){case Uc:n.depthFunc(n.NEVER);break;case Fc:n.depthFunc(n.ALWAYS);break;case Nc:n.depthFunc(n.LESS);break;case kr:n.depthFunc(n.LEQUAL);break;case Oc:n.depthFunc(n.EQUAL);break;case Bc:n.depthFunc(n.GEQUAL);break;case kc:n.depthFunc(n.GREATER);break;case zc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ce=Ue}},setLocked:function(Ue){H=Ue},setClear:function(Ue){Pe!==Ue&&(Ee&&(Ue=1-Ue),n.clearDepth(Ue),Pe=Ue)},reset:function(){H=!1,he=null,ce=null,Pe=null,Ee=!1}}}function s(){let H=!1,Ee=null,he=null,ce=null,Pe=null,Ue=null,Qe=null,ut=null,Ct=null;return{setTest:function(lt){H||(lt?Me(n.STENCIL_TEST):Be(n.STENCIL_TEST))},setMask:function(lt){Ee!==lt&&!H&&(n.stencilMask(lt),Ee=lt)},setFunc:function(lt,rn,Un){(he!==lt||ce!==rn||Pe!==Un)&&(n.stencilFunc(lt,rn,Un),he=lt,ce=rn,Pe=Un)},setOp:function(lt,rn,Un){(Ue!==lt||Qe!==rn||ut!==Un)&&(n.stencilOp(lt,rn,Un),Ue=lt,Qe=rn,ut=Un)},setLocked:function(lt){H=lt},setClear:function(lt){Ct!==lt&&(n.clearStencil(lt),Ct=lt)},reset:function(){H=!1,Ee=null,he=null,ce=null,Pe=null,Ue=null,Qe=null,ut=null,Ct=null}}}const r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,m=[],g=null,v=!1,p=null,d=null,x=null,b=null,_=null,D=null,T=null,E=new ft(0,0,0),I=0,y=!1,M=null,R=null,U=null,O=null,Y=null;const K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,Z=0;const V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(V)[1]),$=Z>=1):V.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),$=Z>=2);let se=null,B={};const j=n.getParameter(n.SCISSOR_BOX),W=n.getParameter(n.VIEWPORT),de=new Nt().fromArray(j),ne=new Nt().fromArray(W);function ve(H,Ee,he,ce){const Pe=new Uint8Array(4),Ue=n.createTexture();n.bindTexture(H,Ue),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qe=0;Qe<he;Qe++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(Ee,0,n.RGBA,1,1,ce,0,n.RGBA,n.UNSIGNED_BYTE,Pe):n.texImage2D(Ee+Qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Pe);return Ue}const Se={};Se[n.TEXTURE_2D]=ve(n.TEXTURE_2D,n.TEXTURE_2D,1),Se[n.TEXTURE_CUBE_MAP]=ve(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[n.TEXTURE_2D_ARRAY]=ve(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Se[n.TEXTURE_3D]=ve(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Me(n.DEPTH_TEST),o.setFunc(kr),ae(!1),oe(qh),Me(n.CULL_FACE),A(ys);function Me(H){u[H]!==!0&&(n.enable(H),u[H]=!0)}function Be(H){u[H]!==!1&&(n.disable(H),u[H]=!1)}function ze(H,Ee){return h[H]!==Ee?(n.bindFramebuffer(H,Ee),h[H]=Ee,H===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Ee),H===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Ee),!0):!1}function We(H,Ee){let he=m,ce=!1;if(H){he=f.get(Ee),he===void 0&&(he=[],f.set(Ee,he));const Pe=H.textures;if(he.length!==Pe.length||he[0]!==n.COLOR_ATTACHMENT0){for(let Ue=0,Qe=Pe.length;Ue<Qe;Ue++)he[Ue]=n.COLOR_ATTACHMENT0+Ue;he.length=Pe.length,ce=!0}}else he[0]!==n.BACK&&(he[0]=n.BACK,ce=!0);ce&&n.drawBuffers(he)}function be(H){return g!==H?(n.useProgram(H),g=H,!0):!1}const P={[Hs]:n.FUNC_ADD,[y0]:n.FUNC_SUBTRACT,[M0]:n.FUNC_REVERSE_SUBTRACT};P[S0]=n.MIN,P[b0]=n.MAX;const N={[w0]:n.ZERO,[E0]:n.ONE,[T0]:n.SRC_COLOR,[Lc]:n.SRC_ALPHA,[L0]:n.SRC_ALPHA_SATURATE,[P0]:n.DST_COLOR,[C0]:n.DST_ALPHA,[A0]:n.ONE_MINUS_SRC_COLOR,[Ic]:n.ONE_MINUS_SRC_ALPHA,[D0]:n.ONE_MINUS_DST_COLOR,[R0]:n.ONE_MINUS_DST_ALPHA,[I0]:n.CONSTANT_COLOR,[U0]:n.ONE_MINUS_CONSTANT_COLOR,[F0]:n.CONSTANT_ALPHA,[N0]:n.ONE_MINUS_CONSTANT_ALPHA};function A(H,Ee,he,ce,Pe,Ue,Qe,ut,Ct,lt){if(H===ys){v===!0&&(Be(n.BLEND),v=!1);return}if(v===!1&&(Me(n.BLEND),v=!0),H!==x0){if(H!==p||lt!==y){if((d!==Hs||_!==Hs)&&(n.blendEquation(n.FUNC_ADD),d=Hs,_=Hs),lt)switch(H){case Ur:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kh:n.blendFunc(n.ONE,n.ONE);break;case jh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Ur:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case jh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}x=null,b=null,D=null,T=null,E.set(0,0,0),I=0,p=H,y=lt}return}Pe=Pe||Ee,Ue=Ue||he,Qe=Qe||ce,(Ee!==d||Pe!==_)&&(n.blendEquationSeparate(P[Ee],P[Pe]),d=Ee,_=Pe),(he!==x||ce!==b||Ue!==D||Qe!==T)&&(n.blendFuncSeparate(N[he],N[ce],N[Ue],N[Qe]),x=he,b=ce,D=Ue,T=Qe),(ut.equals(E)===!1||Ct!==I)&&(n.blendColor(ut.r,ut.g,ut.b,Ct),E.copy(ut),I=Ct),p=H,y=!1}function ge(H,Ee){H.side===ei?Be(n.CULL_FACE):Me(n.CULL_FACE);let he=H.side===Ln;Ee&&(he=!he),ae(he),H.blending===Ur&&H.transparent===!1?A(ys):A(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);const ce=H.stencilWrite;a.setTest(ce),ce&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),xe(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Me(n.SAMPLE_ALPHA_TO_COVERAGE):Be(n.SAMPLE_ALPHA_TO_COVERAGE)}function ae(H){M!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),M=H)}function oe(H){H!==g0?(Me(n.CULL_FACE),H!==R&&(H===qh?n.cullFace(n.BACK):H===v0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Be(n.CULL_FACE),R=H}function pe(H){H!==U&&($&&n.lineWidth(H),U=H)}function xe(H,Ee,he){H?(Me(n.POLYGON_OFFSET_FILL),(O!==Ee||Y!==he)&&(n.polygonOffset(Ee,he),O=Ee,Y=he)):Be(n.POLYGON_OFFSET_FILL)}function ue(H){H?Me(n.SCISSOR_TEST):Be(n.SCISSOR_TEST)}function w(H){H===void 0&&(H=n.TEXTURE0+K-1),se!==H&&(n.activeTexture(H),se=H)}function S(H,Ee,he){he===void 0&&(se===null?he=n.TEXTURE0+K-1:he=se);let ce=B[he];ce===void 0&&(ce={type:void 0,texture:void 0},B[he]=ce),(ce.type!==H||ce.texture!==Ee)&&(se!==he&&(n.activeTexture(he),se=he),n.bindTexture(H,Ee||Se[H]),ce.type=H,ce.texture=Ee)}function L(){const H=B[se];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function G(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function J(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function re(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ae(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function we(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Re(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ie(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function te(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function me(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function F(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function z(H){de.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),de.copy(H))}function X(H){ne.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),ne.copy(H))}function Te(H,Ee){let he=c.get(Ee);he===void 0&&(he=new WeakMap,c.set(Ee,he));let ce=he.get(H);ce===void 0&&(ce=n.getUniformBlockIndex(Ee,H.name),he.set(H,ce))}function De(H,Ee){const ce=c.get(Ee).get(H);l.get(Ee)!==ce&&(n.uniformBlockBinding(Ee,ce,H.__bindingPointIndex),l.set(Ee,ce))}function Ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},se=null,B={},h={},f=new WeakMap,m=[],g=null,v=!1,p=null,d=null,x=null,b=null,_=null,D=null,T=null,E=new ft(0,0,0),I=0,y=!1,M=null,R=null,U=null,O=null,Y=null,de.set(0,0,n.canvas.width,n.canvas.height),ne.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Me,disable:Be,bindFramebuffer:ze,drawBuffers:We,useProgram:be,setBlending:A,setMaterial:ge,setFlipSided:ae,setCullFace:oe,setLineWidth:pe,setPolygonOffset:xe,setScissorTest:ue,activeTexture:w,bindTexture:S,unbindTexture:L,compressedTexImage2D:G,compressedTexImage3D:J,texImage2D:me,texImage3D:F,updateUBOMapping:Te,uniformBlockBinding:De,texStorage2D:ie,texStorage3D:te,texSubImage2D:re,texSubImage3D:Ae,compressedTexSubImage2D:we,compressedTexSubImage3D:Re,scissor:z,viewport:X,reset:Ve}}function $f(n,e,t,i){const s=yb(i);switch(t){case Hp:return n*e;case Gp:return n*e;case Wp:return n*e*2;case Xp:return n*e/s.components*s.byteLength;case Yu:return n*e/s.components*s.byteLength;case Yp:return n*e*2/s.components*s.byteLength;case $u:return n*e*2/s.components*s.byteLength;case Vp:return n*e*3/s.components*s.byteLength;case ni:return n*e*4/s.components*s.byteLength;case qu:return n*e*4/s.components*s.byteLength;case Ra:case Pa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Da:case La:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yc:case qc:return Math.max(n,16)*Math.max(e,8)/4;case Xc:case $c:return Math.max(n,8)*Math.max(e,8)/2;case Kc:case jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case eu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case tu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case nu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case iu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case su:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ru:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ou:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case au:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case lu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case cu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case uu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case hu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ia:case fu:case du:return Math.ceil(n/4)*Math.ceil(e/4)*16;case $p:case pu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case mu:case gu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yb(n){switch(n){case ji:case Bp:return{byteLength:1,components:1};case Uo:case kp:case ko:return{byteLength:2,components:1};case Wu:case Xu:return{byteLength:2,components:4};case Ks:case Gu:case ki:return{byteLength:4,components:1};case zp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Mb(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,u=new WeakMap;let h;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,S){return m?new OffscreenCanvas(w,S):Ya("canvas")}function v(w,S,L){let G=1;const J=ue(w);if((J.width>L||J.height>L)&&(G=L/Math.max(J.width,J.height)),G<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const re=Math.floor(G*J.width),Ae=Math.floor(G*J.height);h===void 0&&(h=g(re,Ae));const we=S?g(re,Ae):h;return we.width=re,we.height=Ae,we.getContext("2d").drawImage(w,0,0,re,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+re+"x"+Ae+")."),we}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),w;return w}function p(w){return w.generateMipmaps}function d(w){n.generateMipmap(w)}function x(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(w,S,L,G,J=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let re=S;if(S===n.RED&&(L===n.FLOAT&&(re=n.R32F),L===n.HALF_FLOAT&&(re=n.R16F),L===n.UNSIGNED_BYTE&&(re=n.R8)),S===n.RED_INTEGER&&(L===n.UNSIGNED_BYTE&&(re=n.R8UI),L===n.UNSIGNED_SHORT&&(re=n.R16UI),L===n.UNSIGNED_INT&&(re=n.R32UI),L===n.BYTE&&(re=n.R8I),L===n.SHORT&&(re=n.R16I),L===n.INT&&(re=n.R32I)),S===n.RG&&(L===n.FLOAT&&(re=n.RG32F),L===n.HALF_FLOAT&&(re=n.RG16F),L===n.UNSIGNED_BYTE&&(re=n.RG8)),S===n.RG_INTEGER&&(L===n.UNSIGNED_BYTE&&(re=n.RG8UI),L===n.UNSIGNED_SHORT&&(re=n.RG16UI),L===n.UNSIGNED_INT&&(re=n.RG32UI),L===n.BYTE&&(re=n.RG8I),L===n.SHORT&&(re=n.RG16I),L===n.INT&&(re=n.RG32I)),S===n.RGB_INTEGER&&(L===n.UNSIGNED_BYTE&&(re=n.RGB8UI),L===n.UNSIGNED_SHORT&&(re=n.RGB16UI),L===n.UNSIGNED_INT&&(re=n.RGB32UI),L===n.BYTE&&(re=n.RGB8I),L===n.SHORT&&(re=n.RGB16I),L===n.INT&&(re=n.RGB32I)),S===n.RGBA_INTEGER&&(L===n.UNSIGNED_BYTE&&(re=n.RGBA8UI),L===n.UNSIGNED_SHORT&&(re=n.RGBA16UI),L===n.UNSIGNED_INT&&(re=n.RGBA32UI),L===n.BYTE&&(re=n.RGBA8I),L===n.SHORT&&(re=n.RGBA16I),L===n.INT&&(re=n.RGBA32I)),S===n.RGB&&L===n.UNSIGNED_INT_5_9_9_9_REV&&(re=n.RGB9_E5),S===n.RGBA){const Ae=J?gl:ct.getTransfer(G);L===n.FLOAT&&(re=n.RGBA32F),L===n.HALF_FLOAT&&(re=n.RGBA16F),L===n.UNSIGNED_BYTE&&(re=Ae===yt?n.SRGB8_ALPHA8:n.RGBA8),L===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),L===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function _(w,S){let L;return w?S===null||S===Ks||S===Vr?L=n.DEPTH24_STENCIL8:S===ki?L=n.DEPTH32F_STENCIL8:S===Uo&&(L=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ks||S===Vr?L=n.DEPTH_COMPONENT24:S===ki?L=n.DEPTH_COMPONENT32F:S===Uo&&(L=n.DEPTH_COMPONENT16),L}function D(w,S){return p(w)===!0||w.isFramebufferTexture&&w.minFilter!==oi&&w.minFilter!==Jt?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function T(w){const S=w.target;S.removeEventListener("dispose",T),I(S),S.isVideoTexture&&u.delete(S)}function E(w){const S=w.target;S.removeEventListener("dispose",E),M(S)}function I(w){const S=i.get(w);if(S.__webglInit===void 0)return;const L=w.source,G=f.get(L);if(G){const J=G[S.__cacheKey];J.usedTimes--,J.usedTimes===0&&y(w),Object.keys(G).length===0&&f.delete(L)}i.remove(w)}function y(w){const S=i.get(w);n.deleteTexture(S.__webglTexture);const L=w.source,G=f.get(L);delete G[S.__cacheKey],o.memory.textures--}function M(w){const S=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(S.__webglFramebuffer[G]))for(let J=0;J<S.__webglFramebuffer[G].length;J++)n.deleteFramebuffer(S.__webglFramebuffer[G][J]);else n.deleteFramebuffer(S.__webglFramebuffer[G]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[G])}else{if(Array.isArray(S.__webglFramebuffer))for(let G=0;G<S.__webglFramebuffer.length;G++)n.deleteFramebuffer(S.__webglFramebuffer[G]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let G=0;G<S.__webglColorRenderbuffer.length;G++)S.__webglColorRenderbuffer[G]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[G]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const L=w.textures;for(let G=0,J=L.length;G<J;G++){const re=i.get(L[G]);re.__webglTexture&&(n.deleteTexture(re.__webglTexture),o.memory.textures--),i.remove(L[G])}i.remove(w)}let R=0;function U(){R=0}function O(){const w=R;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),R+=1,w}function Y(w){const S=[];return S.push(w.wrapS),S.push(w.wrapT),S.push(w.wrapR||0),S.push(w.magFilter),S.push(w.minFilter),S.push(w.anisotropy),S.push(w.internalFormat),S.push(w.format),S.push(w.type),S.push(w.generateMipmaps),S.push(w.premultiplyAlpha),S.push(w.flipY),S.push(w.unpackAlignment),S.push(w.colorSpace),S.join()}function K(w,S){const L=i.get(w);if(w.isVideoTexture&&pe(w),w.isRenderTargetTexture===!1&&w.version>0&&L.__version!==w.version){const G=w.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(L,w,S);return}}t.bindTexture(n.TEXTURE_2D,L.__webglTexture,n.TEXTURE0+S)}function $(w,S){const L=i.get(w);if(w.version>0&&L.__version!==w.version){ne(L,w,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,L.__webglTexture,n.TEXTURE0+S)}function Z(w,S){const L=i.get(w);if(w.version>0&&L.__version!==w.version){ne(L,w,S);return}t.bindTexture(n.TEXTURE_3D,L.__webglTexture,n.TEXTURE0+S)}function V(w,S){const L=i.get(w);if(w.version>0&&L.__version!==w.version){ve(L,w,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+S)}const se={[Gc]:n.REPEAT,[Ws]:n.CLAMP_TO_EDGE,[Wc]:n.MIRRORED_REPEAT},B={[oi]:n.NEAREST,[Y0]:n.NEAREST_MIPMAP_NEAREST,[$o]:n.NEAREST_MIPMAP_LINEAR,[Jt]:n.LINEAR,[Ll]:n.LINEAR_MIPMAP_NEAREST,[_s]:n.LINEAR_MIPMAP_LINEAR},j={[Z0]:n.NEVER,[i_]:n.ALWAYS,[J0]:n.LESS,[qp]:n.LEQUAL,[Q0]:n.EQUAL,[n_]:n.GEQUAL,[e_]:n.GREATER,[t_]:n.NOTEQUAL};function W(w,S){if(S.type===ki&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Jt||S.magFilter===Ll||S.magFilter===$o||S.magFilter===_s||S.minFilter===Jt||S.minFilter===Ll||S.minFilter===$o||S.minFilter===_s)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,se[S.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,se[S.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,se[S.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,B[S.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,B[S.minFilter]),S.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,j[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===oi||S.minFilter!==$o&&S.minFilter!==_s||S.type===ki&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const L=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function de(w,S){let L=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",T));const G=S.source;let J=f.get(G);J===void 0&&(J={},f.set(G,J));const re=Y(S);if(re!==w.__cacheKey){J[re]===void 0&&(J[re]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,L=!0),J[re].usedTimes++;const Ae=J[w.__cacheKey];Ae!==void 0&&(J[w.__cacheKey].usedTimes--,Ae.usedTimes===0&&y(S)),w.__cacheKey=re,w.__webglTexture=J[re].texture}return L}function ne(w,S,L){let G=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(G=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(G=n.TEXTURE_3D);const J=de(w,S),re=S.source;t.bindTexture(G,w.__webglTexture,n.TEXTURE0+L);const Ae=i.get(re);if(re.version!==Ae.__version||J===!0){t.activeTexture(n.TEXTURE0+L);const we=ct.getPrimaries(ct.workingColorSpace),Re=S.colorSpace===vs?null:ct.getPrimaries(S.colorSpace),ie=S.colorSpace===vs||we===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let te=v(S.image,!1,s.maxTextureSize);te=xe(S,te);const me=r.convert(S.format,S.colorSpace),F=r.convert(S.type);let z=b(S.internalFormat,me,F,S.colorSpace,S.isVideoTexture);W(G,S);let X;const Te=S.mipmaps,De=S.isVideoTexture!==!0,Ve=Ae.__version===void 0||J===!0,H=re.dataReady,Ee=D(S,te);if(S.isDepthTexture)z=_(S.format===Gr,S.type),Ve&&(De?t.texStorage2D(n.TEXTURE_2D,1,z,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,z,te.width,te.height,0,me,F,null));else if(S.isDataTexture)if(Te.length>0){De&&Ve&&t.texStorage2D(n.TEXTURE_2D,Ee,z,Te[0].width,Te[0].height);for(let he=0,ce=Te.length;he<ce;he++)X=Te[he],De?H&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,X.width,X.height,me,F,X.data):t.texImage2D(n.TEXTURE_2D,he,z,X.width,X.height,0,me,F,X.data);S.generateMipmaps=!1}else De?(Ve&&t.texStorage2D(n.TEXTURE_2D,Ee,z,te.width,te.height),H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,te.width,te.height,me,F,te.data)):t.texImage2D(n.TEXTURE_2D,0,z,te.width,te.height,0,me,F,te.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){De&&Ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,z,Te[0].width,Te[0].height,te.depth);for(let he=0,ce=Te.length;he<ce;he++)if(X=Te[he],S.format!==ni)if(me!==null)if(De){if(H)if(S.layerUpdates.size>0){const Pe=$f(X.width,X.height,S.format,S.type);for(const Ue of S.layerUpdates){const Qe=X.data.subarray(Ue*Pe/X.data.BYTES_PER_ELEMENT,(Ue+1)*Pe/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,Ue,X.width,X.height,1,me,Qe)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,X.width,X.height,te.depth,me,X.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,z,X.width,X.height,te.depth,0,X.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else De?H&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,X.width,X.height,te.depth,me,F,X.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,z,X.width,X.height,te.depth,0,me,F,X.data)}else{De&&Ve&&t.texStorage2D(n.TEXTURE_2D,Ee,z,Te[0].width,Te[0].height);for(let he=0,ce=Te.length;he<ce;he++)X=Te[he],S.format!==ni?me!==null?De?H&&t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,X.width,X.height,me,X.data):t.compressedTexImage2D(n.TEXTURE_2D,he,z,X.width,X.height,0,X.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?H&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,X.width,X.height,me,F,X.data):t.texImage2D(n.TEXTURE_2D,he,z,X.width,X.height,0,me,F,X.data)}else if(S.isDataArrayTexture)if(De){if(Ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,z,te.width,te.height,te.depth),H)if(S.layerUpdates.size>0){const he=$f(te.width,te.height,S.format,S.type);for(const ce of S.layerUpdates){const Pe=te.data.subarray(ce*he/te.data.BYTES_PER_ELEMENT,(ce+1)*he/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ce,te.width,te.height,1,me,F,Pe)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,me,F,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,z,te.width,te.height,te.depth,0,me,F,te.data);else if(S.isData3DTexture)De?(Ve&&t.texStorage3D(n.TEXTURE_3D,Ee,z,te.width,te.height,te.depth),H&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,me,F,te.data)):t.texImage3D(n.TEXTURE_3D,0,z,te.width,te.height,te.depth,0,me,F,te.data);else if(S.isFramebufferTexture){if(Ve)if(De)t.texStorage2D(n.TEXTURE_2D,Ee,z,te.width,te.height);else{let he=te.width,ce=te.height;for(let Pe=0;Pe<Ee;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,z,he,ce,0,me,F,null),he>>=1,ce>>=1}}else if(Te.length>0){if(De&&Ve){const he=ue(Te[0]);t.texStorage2D(n.TEXTURE_2D,Ee,z,he.width,he.height)}for(let he=0,ce=Te.length;he<ce;he++)X=Te[he],De?H&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,me,F,X):t.texImage2D(n.TEXTURE_2D,he,z,me,F,X);S.generateMipmaps=!1}else if(De){if(Ve){const he=ue(te);t.texStorage2D(n.TEXTURE_2D,Ee,z,he.width,he.height)}H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,F,te)}else t.texImage2D(n.TEXTURE_2D,0,z,me,F,te);p(S)&&d(G),Ae.__version=re.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function ve(w,S,L){if(S.image.length!==6)return;const G=de(w,S),J=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+L);const re=i.get(J);if(J.version!==re.__version||G===!0){t.activeTexture(n.TEXTURE0+L);const Ae=ct.getPrimaries(ct.workingColorSpace),we=S.colorSpace===vs?null:ct.getPrimaries(S.colorSpace),Re=S.colorSpace===vs||Ae===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const ie=S.isCompressedTexture||S.image[0].isCompressedTexture,te=S.image[0]&&S.image[0].isDataTexture,me=[];for(let ce=0;ce<6;ce++)!ie&&!te?me[ce]=v(S.image[ce],!0,s.maxCubemapSize):me[ce]=te?S.image[ce].image:S.image[ce],me[ce]=xe(S,me[ce]);const F=me[0],z=r.convert(S.format,S.colorSpace),X=r.convert(S.type),Te=b(S.internalFormat,z,X,S.colorSpace),De=S.isVideoTexture!==!0,Ve=re.__version===void 0||G===!0,H=J.dataReady;let Ee=D(S,F);W(n.TEXTURE_CUBE_MAP,S);let he;if(ie){De&&Ve&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,Te,F.width,F.height);for(let ce=0;ce<6;ce++){he=me[ce].mipmaps;for(let Pe=0;Pe<he.length;Pe++){const Ue=he[Pe];S.format!==ni?z!==null?De?H&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Pe,0,0,Ue.width,Ue.height,z,Ue.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Pe,Te,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Pe,0,0,Ue.width,Ue.height,z,X,Ue.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Pe,Te,Ue.width,Ue.height,0,z,X,Ue.data)}}}else{if(he=S.mipmaps,De&&Ve){he.length>0&&Ee++;const ce=ue(me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,Te,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(te){De?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,me[ce].width,me[ce].height,z,X,me[ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Te,me[ce].width,me[ce].height,0,z,X,me[ce].data);for(let Pe=0;Pe<he.length;Pe++){const Qe=he[Pe].image[ce].image;De?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Pe+1,0,0,Qe.width,Qe.height,z,X,Qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Pe+1,Te,Qe.width,Qe.height,0,z,X,Qe.data)}}else{De?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,z,X,me[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Te,z,X,me[ce]);for(let Pe=0;Pe<he.length;Pe++){const Ue=he[Pe];De?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Pe+1,0,0,z,X,Ue.image[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Pe+1,Te,z,X,Ue.image[ce])}}}p(S)&&d(n.TEXTURE_CUBE_MAP),re.__version=J.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function Se(w,S,L,G,J,re){const Ae=r.convert(L.format,L.colorSpace),we=r.convert(L.type),Re=b(L.internalFormat,Ae,we,L.colorSpace),ie=i.get(S),te=i.get(L);if(te.__renderTarget=S,!ie.__hasExternalTextures){const me=Math.max(1,S.width>>re),F=Math.max(1,S.height>>re);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,re,Re,me,F,S.depth,0,Ae,we,null):t.texImage2D(J,re,Re,me,F,0,Ae,we,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),oe(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,J,te.__webglTexture,0,ae(S)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,G,J,te.__webglTexture,re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Me(w,S,L){if(n.bindRenderbuffer(n.RENDERBUFFER,w),S.depthBuffer){const G=S.depthTexture,J=G&&G.isDepthTexture?G.type:null,re=_(S.stencilBuffer,J),Ae=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=ae(S);oe(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we,re,S.width,S.height):L?n.renderbufferStorageMultisample(n.RENDERBUFFER,we,re,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,re,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ae,n.RENDERBUFFER,w)}else{const G=S.textures;for(let J=0;J<G.length;J++){const re=G[J],Ae=r.convert(re.format,re.colorSpace),we=r.convert(re.type),Re=b(re.internalFormat,Ae,we,re.colorSpace),ie=ae(S);L&&oe(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,Re,S.width,S.height):oe(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie,Re,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Re,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Be(w,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const G=i.get(S.depthTexture);G.__renderTarget=S,(!G.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),K(S.depthTexture,0);const J=G.__webglTexture,re=ae(S);if(S.depthTexture.format===Fr)oe(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0);else if(S.depthTexture.format===Gr)oe(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function ze(w){const S=i.get(w),L=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){const G=w.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),G){const J=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,G.removeEventListener("dispose",J)};G.addEventListener("dispose",J),S.__depthDisposeCallback=J}S.__boundDepthTexture=G}if(w.depthTexture&&!S.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");Be(S.__webglFramebuffer,w)}else if(L){S.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[G]),S.__webglDepthbuffer[G]===void 0)S.__webglDepthbuffer[G]=n.createRenderbuffer(),Me(S.__webglDepthbuffer[G],w,!1);else{const J=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=S.__webglDepthbuffer[G];n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,re)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Me(S.__webglDepthbuffer,w,!1);else{const G=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,G,n.RENDERBUFFER,J)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function We(w,S,L){const G=i.get(w);S!==void 0&&Se(G.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),L!==void 0&&ze(w)}function be(w){const S=w.texture,L=i.get(w),G=i.get(S);w.addEventListener("dispose",E);const J=w.textures,re=w.isWebGLCubeRenderTarget===!0,Ae=J.length>1;if(Ae||(G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture()),G.__version=S.version,o.memory.textures++),re){L.__webglFramebuffer=[];for(let we=0;we<6;we++)if(S.mipmaps&&S.mipmaps.length>0){L.__webglFramebuffer[we]=[];for(let Re=0;Re<S.mipmaps.length;Re++)L.__webglFramebuffer[we][Re]=n.createFramebuffer()}else L.__webglFramebuffer[we]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){L.__webglFramebuffer=[];for(let we=0;we<S.mipmaps.length;we++)L.__webglFramebuffer[we]=n.createFramebuffer()}else L.__webglFramebuffer=n.createFramebuffer();if(Ae)for(let we=0,Re=J.length;we<Re;we++){const ie=i.get(J[we]);ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&oe(w)===!1){L.__webglMultisampledFramebuffer=n.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let we=0;we<J.length;we++){const Re=J[we];L.__webglColorRenderbuffer[we]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,L.__webglColorRenderbuffer[we]);const ie=r.convert(Re.format,Re.colorSpace),te=r.convert(Re.type),me=b(Re.internalFormat,ie,te,Re.colorSpace,w.isXRRenderTarget===!0),F=ae(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,F,me,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,L.__webglColorRenderbuffer[we])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(L.__webglDepthRenderbuffer=n.createRenderbuffer(),Me(L.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(re){t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture),W(n.TEXTURE_CUBE_MAP,S);for(let we=0;we<6;we++)if(S.mipmaps&&S.mipmaps.length>0)for(let Re=0;Re<S.mipmaps.length;Re++)Se(L.__webglFramebuffer[we][Re],w,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Re);else Se(L.__webglFramebuffer[we],w,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);p(S)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let we=0,Re=J.length;we<Re;we++){const ie=J[we],te=i.get(ie);t.bindTexture(n.TEXTURE_2D,te.__webglTexture),W(n.TEXTURE_2D,ie),Se(L.__webglFramebuffer,w,ie,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,0),p(ie)&&d(n.TEXTURE_2D)}t.unbindTexture()}else{let we=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(we=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(we,G.__webglTexture),W(we,S),S.mipmaps&&S.mipmaps.length>0)for(let Re=0;Re<S.mipmaps.length;Re++)Se(L.__webglFramebuffer[Re],w,S,n.COLOR_ATTACHMENT0,we,Re);else Se(L.__webglFramebuffer,w,S,n.COLOR_ATTACHMENT0,we,0);p(S)&&d(we),t.unbindTexture()}w.depthBuffer&&ze(w)}function P(w){const S=w.textures;for(let L=0,G=S.length;L<G;L++){const J=S[L];if(p(J)){const re=x(w),Ae=i.get(J).__webglTexture;t.bindTexture(re,Ae),d(re),t.unbindTexture()}}}const N=[],A=[];function ge(w){if(w.samples>0){if(oe(w)===!1){const S=w.textures,L=w.width,G=w.height;let J=n.COLOR_BUFFER_BIT;const re=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=i.get(w),we=S.length>1;if(we)for(let Re=0;Re<S.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Re=0;Re<S.length;Re++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),we){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[Re]);const ie=i.get(S[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ie,0)}n.blitFramebuffer(0,0,L,G,0,0,L,G,J,n.NEAREST),l===!0&&(N.length=0,A.length=0,N.push(n.COLOR_ATTACHMENT0+Re),w.depthBuffer&&w.resolveDepthBuffer===!1&&(N.push(re),A.push(re),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,A)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,N))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),we)for(let Re=0;Re<S.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[Re]);const ie=i.get(S[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,ie,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const S=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function ae(w){return Math.min(s.maxSamples,w.samples)}function oe(w){const S=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function pe(w){const S=o.render.frame;u.get(w)!==S&&(u.set(w,S),w.update())}function xe(w,S){const L=w.colorSpace,G=w.format,J=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||L!==Kr&&L!==vs&&(ct.getTransfer(L)===yt?(G!==ni||J!==ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),S}function ue(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=U,this.setTexture2D=K,this.setTexture2DArray=$,this.setTexture3D=Z,this.setTextureCube=V,this.rebindTextures=We,this.setupRenderTarget=be,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=oe}function Sb(n,e){function t(i,s=vs){let r;const o=ct.getTransfer(s);if(i===ji)return n.UNSIGNED_BYTE;if(i===Wu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Bp)return n.BYTE;if(i===kp)return n.SHORT;if(i===Uo)return n.UNSIGNED_SHORT;if(i===Gu)return n.INT;if(i===Ks)return n.UNSIGNED_INT;if(i===ki)return n.FLOAT;if(i===ko)return n.HALF_FLOAT;if(i===Hp)return n.ALPHA;if(i===Vp)return n.RGB;if(i===ni)return n.RGBA;if(i===Gp)return n.LUMINANCE;if(i===Wp)return n.LUMINANCE_ALPHA;if(i===Fr)return n.DEPTH_COMPONENT;if(i===Gr)return n.DEPTH_STENCIL;if(i===Xp)return n.RED;if(i===Yu)return n.RED_INTEGER;if(i===Yp)return n.RG;if(i===$u)return n.RG_INTEGER;if(i===qu)return n.RGBA_INTEGER;if(i===Ra||i===Pa||i===Da||i===La)if(o===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xc||i===Yc||i===$c||i===qc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$c)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kc||i===jc||i===Zc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Kc||i===jc)return o===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Zc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Jc||i===Qc||i===eu||i===tu||i===nu||i===iu||i===su||i===ru||i===ou||i===au||i===lu||i===cu||i===uu||i===hu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Jc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===eu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===iu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===su)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ru)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ou)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===au)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===lu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===cu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===uu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ia||i===fu||i===du)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ia)return o===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===du)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$p||i===pu||i===mu||i===gu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ia)return r.COMPRESSED_RED_RGTC1_EXT;if(i===pu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class bb extends Xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class mo extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}}const wb={type:"move"};class rc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ee,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ee),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ee,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ee),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,i),d=this._getHandJoint(c,v);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wb)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new mo;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Eb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tb=`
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

}`;class Ab{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new bn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new $n({vertexShader:Eb,fragmentShader:Tb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new Wt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Cb extends Qs{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,m=null,g=null;const v=new Ab,p=t.getContextAttributes();let d=null,x=null;const b=[],_=[],D=new at;let T=null;const E=new Xn;E.viewport=new Nt;const I=new Xn;I.viewport=new Nt;const y=[E,I],M=new bb;let R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let ve=b[ne];return ve===void 0&&(ve=new rc,b[ne]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(ne){let ve=b[ne];return ve===void 0&&(ve=new rc,b[ne]=ve),ve.getGripSpace()},this.getHand=function(ne){let ve=b[ne];return ve===void 0&&(ve=new rc,b[ne]=ve),ve.getHandSpace()};function O(ne){const ve=_.indexOf(ne.inputSource);if(ve===-1)return;const Se=b[ve];Se!==void 0&&(Se.update(ne.inputSource,ne.frame,c||o),Se.dispatchEvent({type:ne.type,data:ne.inputSource}))}function Y(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",K);for(let ne=0;ne<b.length;ne++){const ve=_[ne];ve!==null&&(_[ne]=null,b[ne].disconnect(ve))}R=null,U=null,v.reset(),e.setRenderTarget(d),m=null,f=null,h=null,s=null,x=null,de.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){a=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",K),p.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(D),s.renderState.layers===void 0){const ve={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new js(m.framebufferWidth,m.framebufferHeight,{format:ni,type:ji,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let ve=null,Se=null,Me=null;p.depth&&(Me=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=p.stencil?Gr:Fr,Se=p.stencil?Vr:Ks);const Be={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(Be),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new js(f.textureWidth,f.textureHeight,{format:ni,type:ji,depthTexture:new om(f.textureWidth,f.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),de.setContext(s),de.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function K(ne){for(let ve=0;ve<ne.removed.length;ve++){const Se=ne.removed[ve],Me=_.indexOf(Se);Me>=0&&(_[Me]=null,b[Me].disconnect(Se))}for(let ve=0;ve<ne.added.length;ve++){const Se=ne.added[ve];let Me=_.indexOf(Se);if(Me===-1){for(let ze=0;ze<b.length;ze++)if(ze>=_.length){_.push(Se),Me=ze;break}else if(_[ze]===null){_[ze]=Se,Me=ze;break}if(Me===-1)break}const Be=b[Me];Be&&Be.connect(Se)}}const $=new ee,Z=new ee;function V(ne,ve,Se){$.setFromMatrixPosition(ve.matrixWorld),Z.setFromMatrixPosition(Se.matrixWorld);const Me=$.distanceTo(Z),Be=ve.projectionMatrix.elements,ze=Se.projectionMatrix.elements,We=Be[14]/(Be[10]-1),be=Be[14]/(Be[10]+1),P=(Be[9]+1)/Be[5],N=(Be[9]-1)/Be[5],A=(Be[8]-1)/Be[0],ge=(ze[8]+1)/ze[0],ae=We*A,oe=We*ge,pe=Me/(-A+ge),xe=pe*-A;if(ve.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(xe),ne.translateZ(pe),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),Be[10]===-1)ne.projectionMatrix.copy(ve.projectionMatrix),ne.projectionMatrixInverse.copy(ve.projectionMatrixInverse);else{const ue=We+pe,w=be+pe,S=ae-xe,L=oe+(Me-xe),G=P*be/w*ue,J=N*be/w*ue;ne.projectionMatrix.makePerspective(S,L,G,J,ue,w),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function se(ne,ve){ve===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(ve.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let ve=ne.near,Se=ne.far;v.texture!==null&&(v.depthNear>0&&(ve=v.depthNear),v.depthFar>0&&(Se=v.depthFar)),M.near=I.near=E.near=ve,M.far=I.far=E.far=Se,(R!==M.near||U!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,U=M.far),E.layers.mask=ne.layers.mask|2,I.layers.mask=ne.layers.mask|4,M.layers.mask=E.layers.mask|I.layers.mask;const Me=ne.parent,Be=M.cameras;se(M,Me);for(let ze=0;ze<Be.length;ze++)se(Be[ze],Me);Be.length===2?V(M,E,I):M.projectionMatrix.copy(E.projectionMatrix),B(ne,M,Me)};function B(ne,ve,Se){Se===null?ne.matrix.copy(ve.matrixWorld):(ne.matrix.copy(Se.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(ve.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(ve.projectionMatrix),ne.projectionMatrixInverse.copy(ve.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=Fo*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(ne){l=ne,f!==null&&(f.fixedFoveation=ne),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ne)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let j=null;function W(ne,ve){if(u=ve.getViewerPose(c||o),g=ve,u!==null){const Se=u.views;m!==null&&(e.setRenderTargetFramebuffer(x,m.framebuffer),e.setRenderTarget(x));let Me=!1;Se.length!==M.cameras.length&&(M.cameras.length=0,Me=!0);for(let ze=0;ze<Se.length;ze++){const We=Se[ze];let be=null;if(m!==null)be=m.getViewport(We);else{const N=h.getViewSubImage(f,We);be=N.viewport,ze===0&&(e.setRenderTargetTextures(x,N.colorTexture,f.ignoreDepthValues?void 0:N.depthStencilTexture),e.setRenderTarget(x))}let P=y[ze];P===void 0&&(P=new Xn,P.layers.enable(ze),P.viewport=new Nt,y[ze]=P),P.matrix.fromArray(We.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(We.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(be.x,be.y,be.width,be.height),ze===0&&(M.matrix.copy(P.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Me===!0&&M.cameras.push(P)}const Be=s.enabledFeatures;if(Be&&Be.includes("depth-sensing")){const ze=h.getDepthInformation(Se[0]);ze&&ze.isValid&&ze.texture&&v.init(e,ze,s.renderState)}}for(let Se=0;Se<b.length;Se++){const Me=_[Se],Be=b[Se];Me!==null&&Be!==void 0&&Be.update(Me,ve,c||o)}j&&j(ne,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),g=null}const de=new rm;de.setAnimationLoop(W),this.setAnimationLoop=function(ne){j=ne},this.dispose=function(){}}}const Ns=new Zi,Rb=new It;function Pb(n,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,tm(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,x,b,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),h(p,d)):d.isMeshPhongMaterial?(r(p,d),u(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,_)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),v(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?l(p,d,x,b):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Ln&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Ln&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const x=e.get(d),b=x.envMap,_=x.envMapRotation;b&&(p.envMap.value=b,Ns.copy(_),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),p.envMapRotation.value.setFromMatrix4(Rb.makeRotationFromEuler(Ns)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,x,b){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*x,p.scale.value=b*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function h(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,x){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ln&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function v(p,d){const x=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Db(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,b){const _=b.program;i.uniformBlockBinding(x,_)}function c(x,b){let _=s[x.id];_===void 0&&(g(x),_=u(x),s[x.id]=_,x.addEventListener("dispose",p));const D=b.program;i.updateUBOMapping(x,D);const T=e.render.frame;r[x.id]!==T&&(f(x),r[x.id]=T)}function u(x){const b=h();x.__bindingPointIndex=b;const _=n.createBuffer(),D=x.__size,T=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,D,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,_),_}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const b=s[x.id],_=x.uniforms,D=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let T=0,E=_.length;T<E;T++){const I=Array.isArray(_[T])?_[T]:[_[T]];for(let y=0,M=I.length;y<M;y++){const R=I[y];if(m(R,T,y,D)===!0){const U=R.__offset,O=Array.isArray(R.value)?R.value:[R.value];let Y=0;for(let K=0;K<O.length;K++){const $=O[K],Z=v($);typeof $=="number"||typeof $=="boolean"?(R.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,U+Y,R.__data)):$.isMatrix3?(R.__data[0]=$.elements[0],R.__data[1]=$.elements[1],R.__data[2]=$.elements[2],R.__data[3]=0,R.__data[4]=$.elements[3],R.__data[5]=$.elements[4],R.__data[6]=$.elements[5],R.__data[7]=0,R.__data[8]=$.elements[6],R.__data[9]=$.elements[7],R.__data[10]=$.elements[8],R.__data[11]=0):($.toArray(R.__data,Y),Y+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(x,b,_,D){const T=x.value,E=b+"_"+_;if(D[E]===void 0)return typeof T=="number"||typeof T=="boolean"?D[E]=T:D[E]=T.clone(),!0;{const I=D[E];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return D[E]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(x){const b=x.uniforms;let _=0;const D=16;for(let E=0,I=b.length;E<I;E++){const y=Array.isArray(b[E])?b[E]:[b[E]];for(let M=0,R=y.length;M<R;M++){const U=y[M],O=Array.isArray(U.value)?U.value:[U.value];for(let Y=0,K=O.length;Y<K;Y++){const $=O[Y],Z=v($),V=_%D,se=V%Z.boundary,B=V+se;_+=se,B!==0&&D-B<Z.storage&&(_+=D-B),U.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=Z.storage}}}const T=_%D;return T>0&&(_+=D-T),x.__size=_,x.__cache={},this}function v(x){const b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),b}function p(x){const b=x.target;b.removeEventListener("dispose",p);const _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(const x in s)n.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}class tr{constructor(e={}){const{canvas:t=y_(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,d=null;const x=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nn,this.toneMapping=Ms,this.toneMappingExposure=1;const _=this;let D=!1,T=0,E=0,I=null,y=-1,M=null;const R=new Nt,U=new Nt;let O=null;const Y=new ft(0);let K=0,$=t.width,Z=t.height,V=1,se=null,B=null;const j=new Nt(0,0,$,Z),W=new Nt(0,0,$,Z);let de=!1;const ne=new sm;let ve=!1,Se=!1;const Me=new It,Be=new It,ze=new ee,We=new Nt,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let P=!1;function N(){return I===null?V:1}let A=i;function ge(C,q){return t.getContext(C,q)}try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Vu}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),A===null){const q="webgl2";if(A=ge(q,C),A===null)throw ge(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ae,oe,pe,xe,ue,w,S,L,G,J,re,Ae,we,Re,ie,te,me,F,z,X,Te,De,Ve,H;function Ee(){ae=new OM(A),ae.init(),De=new Sb(A,ae),oe=new DM(A,ae,e,De),pe=new xb(A,ae),oe.reverseDepthBuffer&&f&&pe.buffers.depth.setReversed(!0),xe=new zM(A),ue=new sb,w=new Mb(A,ae,pe,ue,oe,De,xe),S=new IM(_),L=new NM(_),G=new $_(A),Ve=new RM(A,G),J=new BM(A,G,xe,Ve),re=new VM(A,J,G,xe),z=new HM(A,oe,w),te=new LM(ue),Ae=new ib(_,S,L,ae,oe,Ve,te),we=new Pb(_,ue),Re=new ob,ie=new fb(ae),F=new CM(_,S,L,pe,re,m,l),me=new vb(_,re,oe),H=new Db(A,xe,oe,pe),X=new PM(A,ae,xe),Te=new kM(A,ae,xe),xe.programs=Ae.programs,_.capabilities=oe,_.extensions=ae,_.properties=ue,_.renderLists=Re,_.shadowMap=me,_.state=pe,_.info=xe}Ee();const he=new Cb(_,A);this.xr=he,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const C=ae.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=ae.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(C){C!==void 0&&(V=C,this.setSize($,Z,!1))},this.getSize=function(C){return C.set($,Z)},this.setSize=function(C,q,le=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=C,Z=q,t.width=Math.floor(C*V),t.height=Math.floor(q*V),le===!0&&(t.style.width=C+"px",t.style.height=q+"px"),this.setViewport(0,0,C,q)},this.getDrawingBufferSize=function(C){return C.set($*V,Z*V).floor()},this.setDrawingBufferSize=function(C,q,le){$=C,Z=q,V=le,t.width=Math.floor(C*le),t.height=Math.floor(q*le),this.setViewport(0,0,C,q)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(j)},this.setViewport=function(C,q,le,fe){C.isVector4?j.set(C.x,C.y,C.z,C.w):j.set(C,q,le,fe),pe.viewport(R.copy(j).multiplyScalar(V).round())},this.getScissor=function(C){return C.copy(W)},this.setScissor=function(C,q,le,fe){C.isVector4?W.set(C.x,C.y,C.z,C.w):W.set(C,q,le,fe),pe.scissor(U.copy(W).multiplyScalar(V).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(C){pe.setScissorTest(de=C)},this.setOpaqueSort=function(C){se=C},this.setTransparentSort=function(C){B=C},this.getClearColor=function(C){return C.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor.apply(F,arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha.apply(F,arguments)},this.clear=function(C=!0,q=!0,le=!0){let fe=0;if(C){let Q=!1;if(I!==null){const Fe=I.texture.format;Q=Fe===qu||Fe===$u||Fe===Yu}if(Q){const Fe=I.texture.type,He=Fe===ji||Fe===Ks||Fe===Uo||Fe===Vr||Fe===Wu||Fe===Xu,Ye=F.getClearColor(),$e=F.getClearAlpha(),tt=Ye.r,st=Ye.g,qe=Ye.b;He?(g[0]=tt,g[1]=st,g[2]=qe,g[3]=$e,A.clearBufferuiv(A.COLOR,0,g)):(v[0]=tt,v[1]=st,v[2]=qe,v[3]=$e,A.clearBufferiv(A.COLOR,0,v))}else fe|=A.COLOR_BUFFER_BIT}q&&(fe|=A.DEPTH_BUFFER_BIT),le&&(fe|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),Re.dispose(),ie.dispose(),ue.dispose(),S.dispose(),L.dispose(),re.dispose(),Ve.dispose(),H.dispose(),Ae.dispose(),he.dispose(),he.removeEventListener("sessionstart",Ts),he.removeEventListener("sessionend",on),Hn.stop()};function ce(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const C=xe.autoReset,q=me.enabled,le=me.autoUpdate,fe=me.needsUpdate,Q=me.type;Ee(),xe.autoReset=C,me.enabled=q,me.autoUpdate=le,me.needsUpdate=fe,me.type=Q}function Ue(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Qe(C){const q=C.target;q.removeEventListener("dispose",Qe),ut(q)}function ut(C){Ct(C),ue.remove(C)}function Ct(C){const q=ue.get(C).programs;q!==void 0&&(q.forEach(function(le){Ae.releaseProgram(le)}),C.isShaderMaterial&&Ae.releaseShaderCache(C))}this.renderBufferDirect=function(C,q,le,fe,Q,Fe){q===null&&(q=be);const He=Q.isMesh&&Q.matrixWorld.determinant()<0,Ye=et(C,q,le,fe,Q);pe.setMaterial(fe,He);let $e=le.index,tt=1;if(fe.wireframe===!0){if($e=J.getWireframeAttribute(le),$e===void 0)return;tt=2}const st=le.drawRange,qe=le.attributes.position;let ht=st.start*tt,wt=(st.start+st.count)*tt;Fe!==null&&(ht=Math.max(ht,Fe.start*tt),wt=Math.min(wt,(Fe.start+Fe.count)*tt)),$e!==null?(ht=Math.max(ht,0),wt=Math.min(wt,$e.count)):qe!=null&&(ht=Math.max(ht,0),wt=Math.min(wt,qe.count));const Tt=wt-ht;if(Tt<0||Tt===1/0)return;Ve.setup(Q,fe,Ye,le,$e);let En,mt=X;if($e!==null&&(En=G.get($e),mt=Te,mt.setIndex(En)),Q.isMesh)fe.wireframe===!0?(pe.setLineWidth(fe.wireframeLinewidth*N()),mt.setMode(A.LINES)):mt.setMode(A.TRIANGLES);else if(Q.isLine){let Ke=fe.linewidth;Ke===void 0&&(Ke=1),pe.setLineWidth(Ke*N()),Q.isLineSegments?mt.setMode(A.LINES):Q.isLineLoop?mt.setMode(A.LINE_LOOP):mt.setMode(A.LINE_STRIP)}else Q.isPoints?mt.setMode(A.POINTS):Q.isSprite&&mt.setMode(A.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)mt.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))mt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Ke=Q._multiDrawStarts,Ei=Q._multiDrawCounts,gt=Q._multiDrawCount,Kn=$e?G.get($e).bytesPerElement:1,sr=ue.get(fe).currentProgram.getUniforms();for(let Fn=0;Fn<gt;Fn++)sr.setValue(A,"_gl_DrawID",Fn),mt.render(Ke[Fn]/Kn,Ei[Fn])}else if(Q.isInstancedMesh)mt.renderInstances(ht,Tt,Q.count);else if(le.isInstancedBufferGeometry){const Ke=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Ei=Math.min(le.instanceCount,Ke);mt.renderInstances(ht,Tt,Ei)}else mt.render(ht,Tt)};function lt(C,q,le){C.transparent===!0&&C.side===ei&&C.forceSinglePass===!1?(C.side=Ln,C.needsUpdate=!0,Ne(C,q,le),C.side=Ki,C.needsUpdate=!0,Ne(C,q,le),C.side=ei):Ne(C,q,le)}this.compile=function(C,q,le=null){le===null&&(le=C),d=ie.get(le),d.init(q),b.push(d),le.traverseVisible(function(Q){Q.isLight&&Q.layers.test(q.layers)&&(d.pushLight(Q),Q.castShadow&&d.pushShadow(Q))}),C!==le&&C.traverseVisible(function(Q){Q.isLight&&Q.layers.test(q.layers)&&(d.pushLight(Q),Q.castShadow&&d.pushShadow(Q))}),d.setupLights();const fe=new Set;return C.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Fe=Q.material;if(Fe)if(Array.isArray(Fe))for(let He=0;He<Fe.length;He++){const Ye=Fe[He];lt(Ye,le,Q),fe.add(Ye)}else lt(Fe,le,Q),fe.add(Fe)}),b.pop(),d=null,fe},this.compileAsync=function(C,q,le=null){const fe=this.compile(C,q,le);return new Promise(Q=>{function Fe(){if(fe.forEach(function(He){ue.get(He).currentProgram.isReady()&&fe.delete(He)}),fe.size===0){Q(C);return}setTimeout(Fe,10)}ae.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let rn=null;function Un(C){rn&&rn(C)}function Ts(){Hn.stop()}function on(){Hn.start()}const Hn=new rm;Hn.setAnimationLoop(Un),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(C){rn=C,he.setAnimationLoop(C),C===null?Hn.stop():Hn.start()},he.addEventListener("sessionstart",Ts),he.addEventListener("sessionend",on),this.render=function(C,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(q),q=he.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,q,I),d=ie.get(C,b.length),d.init(q),b.push(d),Be.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),ne.setFromProjectionMatrix(Be),Se=this.localClippingEnabled,ve=te.init(this.clippingPlanes,Se),p=Re.get(C,x.length),p.init(),x.push(p),he.enabled===!0&&he.isPresenting===!0){const Fe=_.xr.getDepthSensingMesh();Fe!==null&&qn(Fe,q,-1/0,_.sortObjects)}qn(C,q,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(se,B),P=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,P&&F.addToRenderList(p,C),this.info.render.frame++,ve===!0&&te.beginShadows();const le=d.state.shadowsArray;me.render(le,C,q),ve===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();const fe=p.opaque,Q=p.transmissive;if(d.setupLights(),q.isArrayCamera){const Fe=q.cameras;if(Q.length>0)for(let He=0,Ye=Fe.length;He<Ye;He++){const $e=Fe[He];_e(fe,Q,C,$e)}P&&F.render(C);for(let He=0,Ye=Fe.length;He<Ye;He++){const $e=Fe[He];k(p,C,$e,$e.viewport)}}else Q.length>0&&_e(fe,Q,C,q),P&&F.render(C),k(p,C,q);I!==null&&(w.updateMultisampleRenderTarget(I),w.updateRenderTargetMipmap(I)),C.isScene===!0&&C.onAfterRender(_,C,q),Ve.resetDefaultState(),y=-1,M=null,b.pop(),b.length>0?(d=b[b.length-1],ve===!0&&te.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function qn(C,q,le,fe){if(C.visible===!1)return;if(C.layers.test(q.layers)){if(C.isGroup)le=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(q);else if(C.isLight)d.pushLight(C),C.castShadow&&d.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||ne.intersectsSprite(C)){fe&&We.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Be);const He=re.update(C),Ye=C.material;Ye.visible&&p.push(C,He,Ye,le,We.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||ne.intersectsObject(C))){const He=re.update(C),Ye=C.material;if(fe&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),We.copy(C.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),We.copy(He.boundingSphere.center)),We.applyMatrix4(C.matrixWorld).applyMatrix4(Be)),Array.isArray(Ye)){const $e=He.groups;for(let tt=0,st=$e.length;tt<st;tt++){const qe=$e[tt],ht=Ye[qe.materialIndex];ht&&ht.visible&&p.push(C,He,ht,le,We.z,qe)}}else Ye.visible&&p.push(C,He,Ye,le,We.z,null)}}const Fe=C.children;for(let He=0,Ye=Fe.length;He<Ye;He++)qn(Fe[He],q,le,fe)}function k(C,q,le,fe){const Q=C.opaque,Fe=C.transmissive,He=C.transparent;d.setupLightsView(le),ve===!0&&te.setGlobalState(_.clippingPlanes,le),fe&&pe.viewport(R.copy(fe)),Q.length>0&&ye(Q,q,le),Fe.length>0&&ye(Fe,q,le),He.length>0&&ye(He,q,le),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function _e(C,q,le,fe){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[fe.id]===void 0&&(d.state.transmissionRenderTarget[fe.id]=new js(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?ko:ji,minFilter:_s,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));const Fe=d.state.transmissionRenderTarget[fe.id],He=fe.viewport||R;Fe.setSize(He.z,He.w);const Ye=_.getRenderTarget();_.setRenderTarget(Fe),_.getClearColor(Y),K=_.getClearAlpha(),K<1&&_.setClearColor(16777215,.5),_.clear(),P&&F.render(le);const $e=_.toneMapping;_.toneMapping=Ms;const tt=fe.viewport;if(fe.viewport!==void 0&&(fe.viewport=void 0),d.setupLightsView(fe),ve===!0&&te.setGlobalState(_.clippingPlanes,fe),ye(C,le,fe),w.updateMultisampleRenderTarget(Fe),w.updateRenderTargetMipmap(Fe),ae.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let qe=0,ht=q.length;qe<ht;qe++){const wt=q[qe],Tt=wt.object,En=wt.geometry,mt=wt.material,Ke=wt.group;if(mt.side===ei&&Tt.layers.test(fe.layers)){const Ei=mt.side;mt.side=Ln,mt.needsUpdate=!0,Le(Tt,le,fe,En,mt,Ke),mt.side=Ei,mt.needsUpdate=!0,st=!0}}st===!0&&(w.updateMultisampleRenderTarget(Fe),w.updateRenderTargetMipmap(Fe))}_.setRenderTarget(Ye),_.setClearColor(Y,K),tt!==void 0&&(fe.viewport=tt),_.toneMapping=$e}function ye(C,q,le){const fe=q.isScene===!0?q.overrideMaterial:null;for(let Q=0,Fe=C.length;Q<Fe;Q++){const He=C[Q],Ye=He.object,$e=He.geometry,tt=fe===null?He.material:fe,st=He.group;Ye.layers.test(le.layers)&&Le(Ye,q,le,$e,tt,st)}}function Le(C,q,le,fe,Q,Fe){C.onBeforeRender(_,q,le,fe,Q,Fe),C.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Q.onBeforeRender(_,q,le,fe,C,Fe),Q.transparent===!0&&Q.side===ei&&Q.forceSinglePass===!1?(Q.side=Ln,Q.needsUpdate=!0,_.renderBufferDirect(le,q,fe,Q,C,Fe),Q.side=Ki,Q.needsUpdate=!0,_.renderBufferDirect(le,q,fe,Q,C,Fe),Q.side=ei):_.renderBufferDirect(le,q,fe,Q,C,Fe),C.onAfterRender(_,q,le,fe,Q,Fe)}function Ne(C,q,le){q.isScene!==!0&&(q=be);const fe=ue.get(C),Q=d.state.lights,Fe=d.state.shadowsArray,He=Q.state.version,Ye=Ae.getParameters(C,Q.state,Fe,q,le),$e=Ae.getProgramCacheKey(Ye);let tt=fe.programs;fe.environment=C.isMeshStandardMaterial?q.environment:null,fe.fog=q.fog,fe.envMap=(C.isMeshStandardMaterial?L:S).get(C.envMap||fe.environment),fe.envMapRotation=fe.environment!==null&&C.envMap===null?q.environmentRotation:C.envMapRotation,tt===void 0&&(C.addEventListener("dispose",Qe),tt=new Map,fe.programs=tt);let st=tt.get($e);if(st!==void 0){if(fe.currentProgram===st&&fe.lightsStateVersion===He)return Xe(C,Ye),st}else Ye.uniforms=Ae.getUniforms(C),C.onBeforeCompile(Ye,_),st=Ae.acquireProgram(Ye,$e),tt.set($e,st),fe.uniforms=Ye.uniforms;const qe=fe.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(qe.clippingPlanes=te.uniform),Xe(C,Ye),fe.needsLights=qt(C),fe.lightsStateVersion=He,fe.needsLights&&(qe.ambientLightColor.value=Q.state.ambient,qe.lightProbe.value=Q.state.probe,qe.directionalLights.value=Q.state.directional,qe.directionalLightShadows.value=Q.state.directionalShadow,qe.spotLights.value=Q.state.spot,qe.spotLightShadows.value=Q.state.spotShadow,qe.rectAreaLights.value=Q.state.rectArea,qe.ltc_1.value=Q.state.rectAreaLTC1,qe.ltc_2.value=Q.state.rectAreaLTC2,qe.pointLights.value=Q.state.point,qe.pointLightShadows.value=Q.state.pointShadow,qe.hemisphereLights.value=Q.state.hemi,qe.directionalShadowMap.value=Q.state.directionalShadowMap,qe.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,qe.spotShadowMap.value=Q.state.spotShadowMap,qe.spotLightMatrix.value=Q.state.spotLightMatrix,qe.spotLightMap.value=Q.state.spotLightMap,qe.pointShadowMap.value=Q.state.pointShadowMap,qe.pointShadowMatrix.value=Q.state.pointShadowMatrix),fe.currentProgram=st,fe.uniformsList=null,st}function Ge(C){if(C.uniformsList===null){const q=C.currentProgram.getUniforms();C.uniformsList=Ua.seqWithValue(q.seq,C.uniforms)}return C.uniformsList}function Xe(C,q){const le=ue.get(C);le.outputColorSpace=q.outputColorSpace,le.batching=q.batching,le.batchingColor=q.batchingColor,le.instancing=q.instancing,le.instancingColor=q.instancingColor,le.instancingMorph=q.instancingMorph,le.skinning=q.skinning,le.morphTargets=q.morphTargets,le.morphNormals=q.morphNormals,le.morphColors=q.morphColors,le.morphTargetsCount=q.morphTargetsCount,le.numClippingPlanes=q.numClippingPlanes,le.numIntersection=q.numClipIntersection,le.vertexAlphas=q.vertexAlphas,le.vertexTangents=q.vertexTangents,le.toneMapping=q.toneMapping}function et(C,q,le,fe,Q){q.isScene!==!0&&(q=be),w.resetTextureUnits();const Fe=q.fog,He=fe.isMeshStandardMaterial?q.environment:null,Ye=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Kr,$e=(fe.isMeshStandardMaterial?L:S).get(fe.envMap||He),tt=fe.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,st=!!le.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),qe=!!le.morphAttributes.position,ht=!!le.morphAttributes.normal,wt=!!le.morphAttributes.color;let Tt=Ms;fe.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Tt=_.toneMapping);const En=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,mt=En!==void 0?En.length:0,Ke=ue.get(fe),Ei=d.state.lights;if(ve===!0&&(Se===!0||C!==M)){const Vn=C===M&&fe.id===y;te.setState(fe,C,Vn)}let gt=!1;fe.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==Ei.state.version||Ke.outputColorSpace!==Ye||Q.isBatchedMesh&&Ke.batching===!1||!Q.isBatchedMesh&&Ke.batching===!0||Q.isBatchedMesh&&Ke.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Ke.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Ke.instancing===!1||!Q.isInstancedMesh&&Ke.instancing===!0||Q.isSkinnedMesh&&Ke.skinning===!1||!Q.isSkinnedMesh&&Ke.skinning===!0||Q.isInstancedMesh&&Ke.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ke.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ke.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ke.instancingMorph===!1&&Q.morphTexture!==null||Ke.envMap!==$e||fe.fog===!0&&Ke.fog!==Fe||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==te.numPlanes||Ke.numIntersection!==te.numIntersection)||Ke.vertexAlphas!==tt||Ke.vertexTangents!==st||Ke.morphTargets!==qe||Ke.morphNormals!==ht||Ke.morphColors!==wt||Ke.toneMapping!==Tt||Ke.morphTargetsCount!==mt)&&(gt=!0):(gt=!0,Ke.__version=fe.version);let Kn=Ke.currentProgram;gt===!0&&(Kn=Ne(fe,q,Q));let sr=!1,Fn=!1,Jr=!1;const At=Kn.getUniforms(),di=Ke.uniforms;if(pe.useProgram(Kn.program)&&(sr=!0,Fn=!0,Jr=!0),fe.id!==y&&(y=fe.id,Fn=!0),sr||M!==C){pe.buffers.depth.getReversed()?(Me.copy(C.projectionMatrix),S_(Me),b_(Me),At.setValue(A,"projectionMatrix",Me)):At.setValue(A,"projectionMatrix",C.projectionMatrix),At.setValue(A,"viewMatrix",C.matrixWorldInverse);const ns=At.map.cameraPosition;ns!==void 0&&ns.setValue(A,ze.setFromMatrixPosition(C.matrixWorld)),oe.logarithmicDepthBuffer&&At.setValue(A,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&At.setValue(A,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,Fn=!0,Jr=!0)}if(Q.isSkinnedMesh){At.setOptional(A,Q,"bindMatrix"),At.setOptional(A,Q,"bindMatrixInverse");const Vn=Q.skeleton;Vn&&(Vn.boneTexture===null&&Vn.computeBoneTexture(),At.setValue(A,"boneTexture",Vn.boneTexture,w))}Q.isBatchedMesh&&(At.setOptional(A,Q,"batchingTexture"),At.setValue(A,"batchingTexture",Q._matricesTexture,w),At.setOptional(A,Q,"batchingIdTexture"),At.setValue(A,"batchingIdTexture",Q._indirectTexture,w),At.setOptional(A,Q,"batchingColorTexture"),Q._colorsTexture!==null&&At.setValue(A,"batchingColorTexture",Q._colorsTexture,w));const Qr=le.morphAttributes;if((Qr.position!==void 0||Qr.normal!==void 0||Qr.color!==void 0)&&z.update(Q,le,Kn),(Fn||Ke.receiveShadow!==Q.receiveShadow)&&(Ke.receiveShadow=Q.receiveShadow,At.setValue(A,"receiveShadow",Q.receiveShadow)),fe.isMeshGouraudMaterial&&fe.envMap!==null&&(di.envMap.value=$e,di.flipEnvMap.value=$e.isCubeTexture&&$e.isRenderTargetTexture===!1?-1:1),fe.isMeshStandardMaterial&&fe.envMap===null&&q.environment!==null&&(di.envMapIntensity.value=q.environmentIntensity),Fn&&(At.setValue(A,"toneMappingExposure",_.toneMappingExposure),Ke.needsLights&&Qt(di,Jr),Fe&&fe.fog===!0&&we.refreshFogUniforms(di,Fe),we.refreshMaterialUniforms(di,fe,V,Z,d.state.transmissionRenderTarget[C.id]),Ua.upload(A,Ge(Ke),di,w)),fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(Ua.upload(A,Ge(Ke),di,w),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&At.setValue(A,"center",Q.center),At.setValue(A,"modelViewMatrix",Q.modelViewMatrix),At.setValue(A,"normalMatrix",Q.normalMatrix),At.setValue(A,"modelMatrix",Q.matrixWorld),fe.isShaderMaterial||fe.isRawShaderMaterial){const Vn=fe.uniformsGroups;for(let ns=0,is=Vn.length;ns<is;ns++){const ah=Vn[ns];H.update(ah,Kn),H.bind(ah,Kn)}}return Kn}function Qt(C,q){C.ambientLightColor.needsUpdate=q,C.lightProbe.needsUpdate=q,C.directionalLights.needsUpdate=q,C.directionalLightShadows.needsUpdate=q,C.pointLights.needsUpdate=q,C.pointLightShadows.needsUpdate=q,C.spotLights.needsUpdate=q,C.spotLightShadows.needsUpdate=q,C.rectAreaLights.needsUpdate=q,C.hemisphereLights.needsUpdate=q}function qt(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(C,q,le){ue.get(C.texture).__webglTexture=q,ue.get(C.depthTexture).__webglTexture=le;const fe=ue.get(C);fe.__hasExternalTextures=!0,fe.__autoAllocateDepthBuffer=le===void 0,fe.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),fe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,q){const le=ue.get(C);le.__webglFramebuffer=q,le.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(C,q=0,le=0){I=C,T=q,E=le;let fe=!0,Q=null,Fe=!1,He=!1;if(C){const $e=ue.get(C);if($e.__useDefaultFramebuffer!==void 0)pe.bindFramebuffer(A.FRAMEBUFFER,null),fe=!1;else if($e.__webglFramebuffer===void 0)w.setupRenderTarget(C);else if($e.__hasExternalTextures)w.rebindTextures(C,ue.get(C.texture).__webglTexture,ue.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const qe=C.depthTexture;if($e.__boundDepthTexture!==qe){if(qe!==null&&ue.has(qe)&&(C.width!==qe.image.width||C.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(C)}}const tt=C.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(He=!0);const st=ue.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(st[q])?Q=st[q][le]:Q=st[q],Fe=!0):C.samples>0&&w.useMultisampledRTT(C)===!1?Q=ue.get(C).__webglMultisampledFramebuffer:Array.isArray(st)?Q=st[le]:Q=st,R.copy(C.viewport),U.copy(C.scissor),O=C.scissorTest}else R.copy(j).multiplyScalar(V).floor(),U.copy(W).multiplyScalar(V).floor(),O=de;if(pe.bindFramebuffer(A.FRAMEBUFFER,Q)&&fe&&pe.drawBuffers(C,Q),pe.viewport(R),pe.scissor(U),pe.setScissorTest(O),Fe){const $e=ue.get(C.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+q,$e.__webglTexture,le)}else if(He){const $e=ue.get(C.texture),tt=q||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,$e.__webglTexture,le||0,tt)}y=-1},this.readRenderTargetPixels=function(C,q,le,fe,Q,Fe,He){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=ue.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&He!==void 0&&(Ye=Ye[He]),Ye){pe.bindFramebuffer(A.FRAMEBUFFER,Ye);try{const $e=C.texture,tt=$e.format,st=$e.type;if(!oe.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!oe.textureTypeReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=C.width-fe&&le>=0&&le<=C.height-Q&&A.readPixels(q,le,fe,Q,De.convert(tt),De.convert(st),Fe)}finally{const $e=I!==null?ue.get(I).__webglFramebuffer:null;pe.bindFramebuffer(A.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(C,q,le,fe,Q,Fe,He){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=ue.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&He!==void 0&&(Ye=Ye[He]),Ye){const $e=C.texture,tt=$e.format,st=$e.type;if(!oe.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=C.width-fe&&le>=0&&le<=C.height-Q){pe.bindFramebuffer(A.FRAMEBUFFER,Ye);const qe=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,qe),A.bufferData(A.PIXEL_PACK_BUFFER,Fe.byteLength,A.STREAM_READ),A.readPixels(q,le,fe,Q,De.convert(tt),De.convert(st),0);const ht=I!==null?ue.get(I).__webglFramebuffer:null;pe.bindFramebuffer(A.FRAMEBUFFER,ht);const wt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await M_(A,wt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,qe),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,Fe),A.deleteBuffer(qe),A.deleteSync(wt),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,q=null,le=0){C.isTexture!==!0&&(fo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,C=arguments[1]);const fe=Math.pow(2,-le),Q=Math.floor(C.image.width*fe),Fe=Math.floor(C.image.height*fe),He=q!==null?q.x:0,Ye=q!==null?q.y:0;w.setTexture2D(C,0),A.copyTexSubImage2D(A.TEXTURE_2D,le,0,0,He,Ye,Q,Fe),pe.unbindTexture()},this.copyTextureToTexture=function(C,q,le=null,fe=null,Q=0){C.isTexture!==!0&&(fo("WebGLRenderer: copyTextureToTexture function signature has changed."),fe=arguments[0]||null,C=arguments[1],q=arguments[2],Q=arguments[3]||0,le=null);let Fe,He,Ye,$e,tt,st,qe,ht,wt;const Tt=C.isCompressedTexture?C.mipmaps[Q]:C.image;le!==null?(Fe=le.max.x-le.min.x,He=le.max.y-le.min.y,Ye=le.isBox3?le.max.z-le.min.z:1,$e=le.min.x,tt=le.min.y,st=le.isBox3?le.min.z:0):(Fe=Tt.width,He=Tt.height,Ye=Tt.depth||1,$e=0,tt=0,st=0),fe!==null?(qe=fe.x,ht=fe.y,wt=fe.z):(qe=0,ht=0,wt=0);const En=De.convert(q.format),mt=De.convert(q.type);let Ke;q.isData3DTexture?(w.setTexture3D(q,0),Ke=A.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(w.setTexture2DArray(q,0),Ke=A.TEXTURE_2D_ARRAY):(w.setTexture2D(q,0),Ke=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,q.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,q.unpackAlignment);const Ei=A.getParameter(A.UNPACK_ROW_LENGTH),gt=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Kn=A.getParameter(A.UNPACK_SKIP_PIXELS),sr=A.getParameter(A.UNPACK_SKIP_ROWS),Fn=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Tt.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Tt.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,$e),A.pixelStorei(A.UNPACK_SKIP_ROWS,tt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,st);const Jr=C.isDataArrayTexture||C.isData3DTexture,At=q.isDataArrayTexture||q.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const di=ue.get(C),Qr=ue.get(q),Vn=ue.get(di.__renderTarget),ns=ue.get(Qr.__renderTarget);pe.bindFramebuffer(A.READ_FRAMEBUFFER,Vn.__webglFramebuffer),pe.bindFramebuffer(A.DRAW_FRAMEBUFFER,ns.__webglFramebuffer);for(let is=0;is<Ye;is++)Jr&&A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ue.get(C).__webglTexture,Q,st+is),C.isDepthTexture?(At&&A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ue.get(q).__webglTexture,Q,wt+is),A.blitFramebuffer($e,tt,Fe,He,qe,ht,Fe,He,A.DEPTH_BUFFER_BIT,A.NEAREST)):At?A.copyTexSubImage3D(Ke,Q,qe,ht,wt+is,$e,tt,Fe,He):A.copyTexSubImage2D(Ke,Q,qe,ht,wt+is,$e,tt,Fe,He);pe.bindFramebuffer(A.READ_FRAMEBUFFER,null),pe.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else At?C.isDataTexture||C.isData3DTexture?A.texSubImage3D(Ke,Q,qe,ht,wt,Fe,He,Ye,En,mt,Tt.data):q.isCompressedArrayTexture?A.compressedTexSubImage3D(Ke,Q,qe,ht,wt,Fe,He,Ye,En,Tt.data):A.texSubImage3D(Ke,Q,qe,ht,wt,Fe,He,Ye,En,mt,Tt):C.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,Q,qe,ht,Fe,He,En,mt,Tt.data):C.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,Q,qe,ht,Tt.width,Tt.height,En,Tt.data):A.texSubImage2D(A.TEXTURE_2D,Q,qe,ht,Fe,He,En,mt,Tt);A.pixelStorei(A.UNPACK_ROW_LENGTH,Ei),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,gt),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Kn),A.pixelStorei(A.UNPACK_SKIP_ROWS,sr),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Fn),Q===0&&q.generateMipmaps&&A.generateMipmap(Ke),pe.unbindTexture()},this.copyTextureToTexture3D=function(C,q,le=null,fe=null,Q=0){return C.isTexture!==!0&&(fo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),le=arguments[0]||null,fe=arguments[1]||null,C=arguments[2],q=arguments[3],Q=arguments[4]||0),fo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,q,le,fe,Q)},this.initRenderTarget=function(C){ue.get(C).__webglFramebuffer===void 0&&w.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?w.setTextureCube(C,0):C.isData3DTexture?w.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?w.setTexture2DArray(C,0):w.setTexture2D(C,0),pe.unbindTexture()},this.resetState=function(){T=0,E=0,I=null,pe.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}}class nr extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zi,this.environmentIntensity=1,this.environmentRotation=new Zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class hm extends Ho{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const $a=new ee,qa=new ee,qf=new It,lo=new _l,pa=new vl,oc=new ee,Kf=new ee;class Lb extends In{constructor(e=new es,t=new hm){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)$a.fromBufferAttribute(t,s-1),qa.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=$a.distanceTo(qa);e.setAttribute("lineDistance",new Wi(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pa.copy(i.boundingSphere),pa.applyMatrix4(s),pa.radius+=r,e.ray.intersectsSphere(pa)===!1)return;qf.copy(s).invert(),lo.copy(e.ray).applyMatrix4(qf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const m=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=m,p=g-1;v<p;v+=c){const d=u.getX(v),x=u.getX(v+1),b=ma(this,e,lo,l,d,x);b&&t.push(b)}if(this.isLineLoop){const v=u.getX(g-1),p=u.getX(m),d=ma(this,e,lo,l,v,p);d&&t.push(d)}}else{const m=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=m,p=g-1;v<p;v+=c){const d=ma(this,e,lo,l,v,v+1);d&&t.push(d)}if(this.isLineLoop){const v=ma(this,e,lo,l,g-1,m);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ma(n,e,t,i,s,r){const o=n.geometry.attributes.position;if($a.fromBufferAttribute(o,s),qa.fromBufferAttribute(o,r),t.distanceSqToSegment($a,qa,oc,Kf)>i)return;oc.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(oc);if(!(l<e.near||l>e.far))return{distance:l,point:Kf.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}class Ib extends Lb{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Xi extends bn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}const jf=new It;class Ub{constructor(e,t,i=0,s=1/0){this.ray=new _l(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ju,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jf),this}intersectObject(e,t=!0,i=[]){return xu(e,this,i,t),i.sort(Zf),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)xu(e[s],this,i,t);return i.sort(Zf),i}}function Zf(n,e){return n.distance-e.distance}function xu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)xu(r[o],e,t,!0)}}class Jf{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(fn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Fb extends Qs{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vu);const Xr={none:{bg:"rgba(0,0,0,0)",headerBg:"rgba(18,18,42,0.65)",text:"#e8f2ff",textHeader:"#6a90b8",border:"#2a3a50",accent:"#40a0f0",rowAlt:"rgba(255,255,255,0.018)"},phosphor:{bg:"#060d06",headerBg:"#030703",text:"#33ff33",textHeader:"#00cc00",border:"#0a250a",accent:"#80ff80",rowAlt:"rgba(51,255,51,0.025)"},amber:{bg:"#0a0700",headerBg:"#060400",text:"#ffb000",textHeader:"#ffd000",border:"#2a1500",accent:"#ffd060",rowAlt:"rgba(255,176,0,0.025)"},paper:{bg:"rgba(0,0,0,0)",headerBg:"rgba(255,255,255,0.65)",text:"#222222",textHeader:"#158cba",border:"#bfc8d4",accent:"#158cba",rowAlt:"rgba(21,140,186,0.04)"}},jt=30,yu=12,Nb=10,Fa=14,fm=5;function Ka(){return`${yu}px system-ui, -apple-system, sans-serif`}function dm(n,e,t){const i=String(e??"");if(!i)return[""];const s=i.split(/\s+/).filter(Boolean);if(s.length===0)return[""];const r=[];let o="";for(const a of s){const l=o?o+" "+a:a;!o||n.measureText(l).width<=t?o=l:(r.push(o),o=a)}return o&&r.push(o),r.length?r:[""]}function Ob(n,e){return Math.max(e,n*Fa+fm*2)}function Ju(n,e){const t=new Array(e+1);t[0]=0;for(let i=0;i<e;i++)t[i+1]=t[i]+(n[i]??0);return t}function ja(n,e){if(e<=0)return 0;let t=0,i=n.length-1;for(;t<i;){const s=t+i+1>>1;n[s]<=e?t=s:i=s-1}return t}const pm=28;function Bb(n,e){if(typeof e=="function")return e(n);const t=n.filter(s=>s!=null&&s!=="");if(e==="count")return t.length;const i=t.map(s=>Number(s)).filter(s=>!Number.isNaN(s));if(i.length===0)return null;switch(e){case"sum":return i.reduce((s,r)=>s+r,0);case"avg":return i.reduce((s,r)=>s+r,0)/i.length;case"min":return Math.min(...i);case"max":return Math.max(...i)}}function kb(n,e){const t=n.getContext("2d");if(!t)return;const i=e.dpr&&e.dpr>0?e.dpr:1;t.setTransform(i,0,0,i,0,0);const s=n.width/i,r=n.height/i,o=Xr[e.theme]??Xr.none,{cols:a,rows:l,pinnedRows:c,rowHeight:u,scrollY:h,scrollX:f,glow:m}=e;t.clearRect(0,0,s,r),t.fillStyle=o.bg,t.fillRect(0,0,s,r),t.save(),t.beginPath(),t.rect(0,0,s,r),t.clip();const g=c.length*u,v=e.aggregateRow?pm:0,p=r-jt-g-v;t.fillStyle=o.headerBg,t.fillRect(0,0,s,jt),t.textBaseline="middle",t.textAlign="left";let d=-f;for(let B=0;B<a.length;B++){const j=a[B];if(d+j.width<=0){d+=j.width;continue}if(d>=s)break;const W=!!e.colFilters[j.colId],de=e.sorts.findIndex(Se=>Se.colId===j.colId),ne=de>=0,ve=(j.colDef.headerName??j.colId).toUpperCase();if(t.save(),t.beginPath(),t.rect(d,0,j.width,jt),t.clip(),t.font=`bold ${Nb}px system-ui, -apple-system, sans-serif`,t.fillStyle=W?o.accent:o.textHeader,m?(t.shadowColor=o.textHeader,t.shadowBlur=10,t.fillText(ve,d+8,jt/2),t.shadowBlur=4,t.fillText(ve,d+8,jt/2),t.shadowBlur=0):t.fillText(ve,d+8,jt/2),ne){const Se=t.measureText(ve).width;t.font="8px system-ui, -apple-system, sans-serif",t.fillStyle=o.accent;const Me=e.sorts[de].dir==="asc"?"▲":"▼";t.fillText(e.sorts.length>1?`${Me}${de+1}`:Me,d+8+Se+4,jt/2)}j.colDef.filter&&(t.font="13px system-ui, -apple-system, sans-serif",t.fillStyle=W?o.accent:o.textHeader,t.globalAlpha=W?1:.38,t.fillText("⌕",d+j.width-20,jt/2),t.globalAlpha=1),t.restore(),t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(d+j.width-.5,0),t.lineTo(d+j.width-.5,jt),t.stroke(),d+=j.width}t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(0,jt-.5),t.lineTo(s,jt-.5),t.stroke(),t.save(),t.beginPath(),t.rect(0,jt,s,p),t.clip();const x=e.rowHeights&&e.rowHeights.length===l.length?e.rowHeights:null,b=x?Ju(x,l.length):null,_=B=>b?b[B]:B*u,D=B=>x?x[B]:u,T=b?ja(b,h):Math.max(0,Math.floor(h/u));let E;if(b)for(E=T;E<l.length&&_(E)<h+p;)E++;else E=Math.min(l.length,Math.ceil((h+p)/u));const I=e.selectionAnchorRow??e.selectedRow,y=e.selectionAnchorCol??e.selectedCol,M=e.selectedRow>=0&&I>=0?Math.min(e.selectedRow,I):-1,R=e.selectedRow>=0&&I>=0?Math.max(e.selectedRow,I):-1,U=e.selectedCol>=0&&y>=0?Math.min(e.selectedCol,y):-1,O=e.selectedCol>=0&&y>=0?Math.max(e.selectedCol,y):-1,Y=R>M||O>U;let K=Number.POSITIVE_INFINITY,$=Number.NEGATIVE_INFINITY,Z=Number.POSITIVE_INFINITY,V=Number.NEGATIVE_INFINITY;const se=(B,j,W,de)=>{m?(t.shadowColor=de,t.shadowBlur=12,t.fillText(B,j,W),t.shadowBlur=6,t.fillText(B,j,W),t.shadowBlur=2,t.fillText(B,j,W),t.shadowBlur=0):t.fillText(B,j,W)};for(let B=T;B<E;B++){const j=l[B],W=D(B),de=jt+_(B)-h;B%2===1&&(t.fillStyle=o.rowAlt,t.fillRect(0,de,s,W));const ne=B>=M&&B<=R;B===e.hoveredRow&&!ne&&(t.fillStyle="rgba(255,255,255,0.045)",t.fillRect(0,de,s,W)),ne&&!Y&&(t.fillStyle=ac(o.accent,.1),t.fillRect(0,de,s,W)),t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(0,de+W-.5),t.lineTo(s,de+W-.5),t.stroke();let ve=-f;for(let Se=0;Se<a.length;Se++){const Me=a[Se];if(ve+Me.width<=0){ve+=Me.width;continue}if(ve>=s)break;const Be=ne&&Se>=U&&Se<=O;Be&&Y&&(t.fillStyle=ac(o.accent,.14),t.fillRect(ve,de,Me.width,W)),Be&&(ve<K&&(K=ve),ve+Me.width>$&&($=ve+Me.width),de<Z&&(Z=de),de+W>V&&(V=de+W));const ze=e.getCellStyle(Me,j),We=ze.color??o.text,be=ze.textAlign??"left",P=e.formatCell(Me,j);if(t.save(),t.beginPath(),t.rect(ve+1,de,Me.width-2,W),t.clip(),t.font=Ka(),t.fillStyle=We,t.textBaseline="middle",Me.colDef.wrap){t.textAlign="left";const N=dm(t,P,Math.max(20,Me.width-16));let A=de+fm+Fa/2;for(const ge of N){if(A-Fa/2>=de+W)break;se(ge,ve+8,A,We),A+=Fa}}else{const N=be==="right"?ve+Me.width-8:ve+8;t.textAlign=be==="right"?"right":"left",se(P,N,de+W/2,We)}t.restore(),B===e.selectedRow&&Se===e.selectedCol&&(t.strokeStyle=o.accent,t.lineWidth=2,t.strokeRect(ve+1.5,de+1.5,Me.width-3,W-3)),t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(ve+Me.width-.5,de),t.lineTo(ve+Me.width-.5,de+W),t.stroke(),ve+=Me.width}}if(Y&&K<$&&Z<V&&(t.strokeStyle=o.accent,t.lineWidth=2,t.strokeRect(K+.5,Z+.5,$-K-1,V-Z-1)),t.restore(),c.length>0){const B=r-g-v;t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(0,B-.5),t.lineTo(s,B-.5),t.stroke();for(let j=0;j<c.length;j++){const W=c[j],de=B+j*u;t.fillStyle="rgba(0,0,0,0.35)",t.fillRect(0,de,s,u);let ne=-f;for(let ve=0;ve<a.length;ve++){const Se=a[ve];if(ne+Se.width<=0){ne+=Se.width;continue}if(ne>=s)break;const Me=e.getCellStyle(Se,W),Be=Me.color??o.text,ze=Me.textAlign??"left",We=e.formatCell(Se,W);t.save(),t.beginPath(),t.rect(ne+1,de,Se.width-2,u),t.clip(),t.font=`bold ${yu}px system-ui, -apple-system, sans-serif`,t.fillStyle=Be,t.textBaseline="middle",ze==="right"?(t.textAlign="right",t.fillText(We,ne+Se.width-8,de+u/2)):(t.textAlign="left",t.fillText(We,ne+8,de+u/2)),t.restore(),t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(ne+Se.width-.5,de),t.lineTo(ne+Se.width-.5,de+u),t.stroke(),ne+=Se.width}t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(0,de+u-.5),t.lineTo(s,de+u-.5),t.stroke()}}if(e.aggregateRow){const B=r-v;t.fillStyle=ac(o.accent,.1),t.fillRect(0,B,s,v),t.strokeStyle=o.accent,t.lineWidth=1.5,t.beginPath(),t.moveTo(0,B-.5),t.lineTo(s,B-.5),t.stroke();let j=-f;for(let W=0;W<a.length;W++){const de=a[W];if(j+de.width<=0){j+=de.width;continue}if(j>=s)break;const ve=e.getCellStyle(de,e.aggregateRow).textAlign??"left",Se=e.aggregateRow[de.colId]??"";t.save(),t.beginPath(),t.rect(j+1,B,de.width-2,v),t.clip(),t.font=`bold ${yu}px system-ui, -apple-system, sans-serif`,t.fillStyle=o.accent,t.textBaseline="middle",m&&(t.shadowColor=o.accent,t.shadowBlur=8),ve==="right"?(t.textAlign="right",t.fillText(Se,j+de.width-8,B+v/2)):(t.textAlign="left",t.fillText(Se,j+8,B+v/2)),t.shadowBlur=0,t.restore(),t.strokeStyle=o.border,t.lineWidth=1,t.beginPath(),t.moveTo(j+de.width-.5,B),t.lineTo(j+de.width-.5,B+v),t.stroke(),j+=de.width}}t.restore()}function ac(n,e){if(n.startsWith("rgba")||n.startsWith("rgb"))return n.replace(/[\d.]+\)$/,`${e})`);const t=parseInt(n.slice(1,3),16),i=parseInt(n.slice(3,5),16),s=parseInt(n.slice(5,7),16);return`rgba(${t},${i},${s},${e})`}const ga=190,lc=34;function zb(n,e,t){const i=Math.max(4,Math.min(e,n-ga-4)),s=jt+6,r=t?26:0;return{box:{x:i,y:s,w:ga,h:lc},input:{x:i+9,y:s+5,w:ga-18-r,h:lc-10},clear:t?{x:i+ga-28,y:s,w:28,h:lc}:null}}const cc=(n,e,t,i=0)=>n>=t.x-i&&n<=t.x+t.w+i&&e>=t.y&&e<=t.y+t.h;function va(n,e,t,i=1){return t.clear&&cc(n,e,t.clear,4*(i-1))?"clear":cc(n,e,t.input)?"input":cc(n,e,t.box)?"inside":"outside"}function Hb(n,e,t,i,s){const{box:r,input:o,clear:a}=e;n.save(),n.fillStyle="rgba(8,12,22,0.94)",n.strokeStyle=s.accent,n.lineWidth=1,n.beginPath(),n.roundRect(r.x+.5,r.y+.5,r.w-1,r.h-1,4),n.fill(),n.stroke(),n.fillStyle="rgba(255,255,255,0.05)",n.beginPath(),n.roundRect(o.x,o.y,o.w,o.h,3),n.fill(),n.beginPath(),n.rect(o.x,o.y,o.w,o.h),n.clip(),n.font=Ka(),n.textBaseline="middle";const l=o.y+o.h/2+1,c=5;if(t){n.fillStyle=s.text;const u=n.measureText(t).width,h=u>o.w-2*c-2?o.x+o.w-c-2-u:o.x+c;n.fillText(t,h,l),i&&(n.fillStyle=s.accent,n.fillRect(Math.min(h+u+1,o.x+o.w-c),o.y+4,1.5,o.h-8))}else n.fillStyle=s.textHeader,n.fillText("Filter…",o.x+c,l),i&&(n.fillStyle=s.accent,n.fillRect(o.x+c,o.y+4,1.5,o.h-8));n.restore(),a&&(n.save(),n.font=Ka(),n.textBaseline="middle",n.textAlign="center",n.fillStyle=s.textHeader,n.fillText("✕",a.x+a.w/2,a.y+a.h/2+1),n.restore())}function Vb(n,e,t){const i=n-.5,s=e-.5,r=Math.abs(t),o=(i*i+s*s)*r;if(t<0){const c=.5*r,h=1/(1-2*(.5*(1+c)*c)),f=(i+i*(1+o)*o*-1)*h,m=(s+s*(1+o)*o*-1)*h;return[.5+f,.5+m]}const a=i*(1+o)*o,l=s*(1+o)*o;return[n+a,e+l]}function mm(n,e,t,i,s,r=t,o=i){const a=n/t,l=1-e/i,[c,u]=Vb(a,l,s);return c<0||c>1||u<0||u>1?[-1,-1]:[c*r,(1-u)*o]}function uc(n,e){let t=0;for(let i=0;i<n;i++)t+=e[i].width;return t}function Gb(n,e,t,i=1){return n>=e+t-24*i&&n<e+t}function Qf(n,e,t,i=1){const s=e+t;return n>=s-6*i&&n<=s+1*i}function Wb(n,e,t,i,s,r,o,a,l,c=!1,u){const h=n+l;let f=-1,m=0;for(let x=0;x<t.length;x++){if(h>=m&&h<m+t[x].width){f=x;break}m+=t[x].width}if(e<jt)return{area:"header",colIdx:f,rowIdx:-1};const g=c?pm:0;if(g>0&&e>=o-g)return{area:"agg",colIdx:f,rowIdx:-1};const v=a*s;if(v>0&&e>=o-v-g){const x=Math.floor((e-(o-v-g))/s);return{area:"pinned",colIdx:f,rowIdx:x}}const p=e-jt+r,d=u&&u.length===i?ja(Ju(u,i),p):Math.floor(p/s);return d>=0&&d<i?{area:"body",colIdx:f,rowIdx:d}:{area:"none",colIdx:-1,rowIdx:-1}}function Js(n){return n/45*.55}function gm(n){const e=Math.abs(Js(n));if(e===0)return 1;if(n<0){const i=.5*e;return 1/(1-2*(.5*(1+i)*i))}const t=.25*e;return 1+2*(.5*(1+t)*t)}const Xb=500,vm=Xb/2,Mu=1.6,_m=`
  uniform vec2  uMouseUV;    // mouse position in UV space; (-999,-999) = lens off
  uniform float uLensR;      // lens radius in aspect-corrected units (0 = disabled)
  uniform float uLensZoom;   // lens magnification factor (~1.6)
  uniform vec3  uLensTint;   // ring tint (phosphor accent)
  uniform float uAspect;     // canvas W / H — needed to draw a circular lens
`,xm=`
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
`,ym=`
    // Lens ring — visually masks the magnification seam at the rim.
    if (uLensR > 0.0) {
      vec2  rd       = (vUv - uMouseUV) * vec2(uAspect, 1.0);
      float ringDist = abs(length(rd) - uLensR);
      float ring     = 1.0 - smoothstep(0.002, 0.012, ringDist);
      color.rgb     += uLensTint * ring * 0.32;
    }
`;function Mm(){return{uMouseUV:{value:new at(-999,-999)},uLensR:{value:0},uLensZoom:{value:Mu},uLensTint:{value:new ft(7268263)},uAspect:{value:1}}}const Zt={x:-999,y:-999};function Sm(n,e,t,i,s){const r=e&&t.x!==-999;n.uniforms.uMouseUV.value.set(t.x,t.y),n.uniforms.uLensR.value=r&&s>0?vm/s:0,n.uniforms.uAspect.value=s>0?i/s:1}function Go(n,e){const t=e.getBoundingClientRect();return{x:(n.clientX-t.left)/t.width,y:1-(n.clientY-t.top)/t.height}}const Yb=`
  varying vec2 vUv;
  void main() {
    vUv         = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,$b=`
  varying vec2 vUv;
  void main() {
    vUv         = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,qb=`
  uniform sampler2D uTex;
  uniform float     uStrength;
  uniform float     uScanlines;
  uniform float     uVignette;
  ${_m}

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

  ${xm}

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
    ${ym}
    gl_FragColor = color;
  }
`;function Kb(n,e,t){const i=n-.5,s=e-.5,r=Math.abs(t),o=(i*i+s*s)*r,a=(1+o)*o*Math.sign(t);let l=i+i*a,c=s+s*a;if(t<0){const u=.5*r,h=.5*(1+u)*u;l/=1-2*h,c/=1-2*h}return{x:.5+l,y:.5+c}}function jb(n,e,t,i,s,r){if(!i||t.x===Zt.x||r<=0)return{x:n,y:e};const o=s/r,a=vm/r,l=(n-t.x)*o,c=e-t.y,u=Math.hypot(l,c);if(u>=a)return{x:n,y:e};const h=u/a,f=Math.min(Math.max((h-.88)/(1-.88),0),1),m=f*f*(3-2*f),g=Mu+(1-Mu)*m;return{x:t.x+l/g/o,y:t.y+c/g}}class ts{constructor(e){Oe(this,"canvas");Oe(this,"material");Oe(this,"mode");Oe(this,"dpr",1);Oe(this,"logicalW",0);Oe(this,"logicalH",0);Oe(this,"screenW",0);Oe(this,"screenH",0);Oe(this,"texture");Oe(this,"painter");Oe(this,"maxDpr");Oe(this,"look",{curvature:0,scanlines:!0,vignette:!0,magnify:!1});Oe(this,"mouse",{x:Zt.x,y:Zt.y});Oe(this,"anisotropy",1);this.painter=e.paint,this.mode=e.mode??"screen",this.maxDpr=e.maxDpr??2,this.canvas=document.createElement("canvas"),this.texture=this.makeTexture(),this.material=new $n({uniforms:{uTex:{value:this.texture},uStrength:{value:0},uScanlines:{value:1},uVignette:{value:1},...Mm()},vertexShader:this.mode==="world"?$b:Yb,fragmentShader:qb,transparent:!0,side:this.mode==="world"?ei:Ki})}setAnisotropy(e){this.anisotropy=Math.max(1,e),this.texture.anisotropy=this.anisotropy,this.texture.needsUpdate=!0}makeTexture(){const e=new Xi(this.canvas);return e.magFilter=Jt,this.mode==="world"?(e.generateMipmaps=!0,e.minFilter=_s,e.anisotropy=this.anisotropy):e.minFilter=Jt,e}resize(e,t,i=window.devicePixelRatio||1){if(!e||!t)return!1;const s=Math.min(i,this.maxDpr),r=Math.round(e*s),o=Math.round(t*s);return this.canvas.width===r&&this.canvas.height===o&&this.dpr===s?!1:(this.dpr=s,this.logicalW=e,this.logicalH=t,this.canvas.width=r,this.canvas.height=o,this.texture.dispose(),this.texture=this.makeTexture(),this.material.uniforms.uTex.value=this.texture,!0)}setLook(e){this.look={...this.look,...e}}setScreenSize(e,t){this.screenW=e,this.screenH=t}setLens(e){this.mouse.x=e?e.x:Zt.x,this.mouse.y=e?e.y:Zt.y}syncUniforms(){const e=this.material.uniforms;e.uStrength.value=Js(this.look.curvature),e.uScanlines.value=this.look.scanlines?1:0,e.uVignette.value=this.look.vignette?1:0,Sm(this.material,this.look.magnify,this.mouse,this.screenW||this.logicalW||this.canvas.width,this.screenH||this.logicalH||this.canvas.height)}paint(e){this.canvas.width&&(this.painter(this.canvas,{dpr:this.dpr,glow:e}),this.texture.needsUpdate=!0)}paintOnly(e){this.canvas.width&&this.painter(this.canvas,{dpr:this.dpr,glow:e})}contentPoint(e,t){const i=jb(e,t,this.mouse,this.look.magnify,this.screenW||this.logicalW,this.screenH||this.logicalH),s=Kb(i.x,i.y,Js(this.look.curvature));return s.x<0||s.x>1||s.y<0||s.y>1?null:{x:s.x*this.logicalW,y:(1-s.y)*this.logicalH}}dispose(){this.texture.dispose(),this.material.dispose()}}const Zb=600;function bm(n){const e=ol(!0);return e.run(()=>Jb(n,e))}function Jb(n,e){var Hn,qn;const{emit:t,host:i}=n,s=Ce(((Hn=n.rowData)==null?void 0:Hn.call(n))??[]),r=Ce(((qn=n.pinnedBottomRowData)==null?void 0:qn.call(n))??[]),o=Ce(""),a=Ce([]),l=Rr({}),c=Rr({}),u=Rr(new Set),h=Ce(0),f=Ce(0),m=Ce(0),g=Ce(0),v=Ce(0),p=Ce(0),d=Ce(0),x=Ce(-1),b=Ce(null),_=Ce(null),D=Ce(null),T=Ce(""),E=Ce(0);let I=null;const y=Ce(!0);let M=null;je(D,k=>{var _e;M&&(clearInterval(M),M=null),k?(y.value=!0,M=setInterval(()=>{y.value=!y.value,i.redraw()},530),gn(()=>{var ye;return(ye=i.focusFilterInput)==null?void 0:ye.call(i)})):(I=null,(_e=i.blurFilterInput)==null||_e.call(i)),i.redraw()});function R(k){return k.colId??k.field??(k.headerName?k.headerName.toLowerCase().replace(/\s+/g,"_"):void 0)??`col_${Math.random().toString(36).slice(2,7)}`}const U=nt(()=>{var _e;const k=((_e=n.defaultColDef)==null?void 0:_e.call(n))??{};return n.columnDefs().filter(ye=>!u.has(R(ye))).map(ye=>{const Le=R(ye),Ne={...k,...ye};return{colId:Le,colDef:Ne,width:c[Le]??Ne.width??100}})}),O=nt(()=>{const k=f.value;if(!k)return U.value;const _e=U.value.reduce((Ne,Ge)=>Ne+Ge.width,0);if(!_e||_e>=k)return U.value;const ye=k/_e;let Le=0;return U.value.map((Ne,Ge)=>{const et=Ge===U.value.length-1?k-Le:Math.max(8,Math.round(Ne.width*ye));return Le+=et,{...Ne,width:et}})}),Y=nt(()=>{const k=O.value.reduce((_e,ye)=>_e+ye.width,0);return Math.max(0,k-f.value)});function K(k,_e){if(_e.colDef.valueGetter)return _e.colDef.valueGetter({data:k,colDef:_e.colDef});if(_e.colDef.field)return k[_e.colDef.field]}function $(k,_e){const ye=K(_e,k);return k.colDef.valueFormatter?k.colDef.valueFormatter({value:ye,data:_e,colDef:k.colDef})??"":k.colDef.cellRenderer?(k.colDef.cellRenderer({value:ye,data:_e,colDef:k.colDef})??"").replace(/<[^>]+>/g,""):ye==null?"":String(ye)}function Z(k,_e){return k.colDef.cellStyle?typeof k.colDef.cellStyle=="function"?k.colDef.cellStyle({value:K(_e,k),data:_e,colDef:k.colDef})??{}:k.colDef.cellStyle:{}}function V(){return n.columnDefs().map((k,_e)=>({d:k,i:_e})).filter(({d:k})=>k.sort).sort((k,_e)=>(k.d.sortIndex??k.i)-(_e.d.sortIndex??_e.i)).map(({d:k})=>({colId:R(k),dir:k.sort}))}const se=nt(()=>{h.value;let k=s.value;const _e=o.value.trim().toLowerCase();_e&&(k=k.filter(Le=>U.value.some(Ne=>String(K(Le,Ne)??"").toLowerCase().includes(_e))));for(const[Le,Ne]of Object.entries(l)){if(!Ne)continue;const Ge=U.value.find(Xe=>Xe.colId===Le);if(Ge)if(Ne.startsWith("__eq__")){const Xe=Ne.slice(6).toLowerCase();k=k.filter(et=>String(K(et,Ge)??"").toLowerCase()===Xe)}else{const Xe=Ne.toLowerCase();k=k.filter(et=>String(K(et,Ge)??"").toLowerCase().includes(Xe))}}const ye=a.value.map(({colId:Le,dir:Ne})=>({col:U.value.find(Ge=>Ge.colId===Le),dir:Ne})).filter(Le=>!!Le.col);return ye.length&&(k=[...k].sort((Le,Ne)=>{for(const{col:Ge,dir:Xe}of ye){const et=K(Le,Ge),Qt=K(Ne,Ge);let qt=0;if(Ge.colDef.comparator?qt=Ge.colDef.comparator(et,Qt):typeof et=="number"&&typeof Qt=="number"?qt=et-Qt:qt=String(et??"").localeCompare(String(Qt??""),void 0,{numeric:!0}),qt)return Xe==="asc"?qt:-qt}return 0})),k});let B=null;function j(){if(typeof document>"u")return null;B||(B=document.createElement("canvas"));const k=B.getContext("2d");return k&&(k.font=Ka()),k}const W=nt(()=>O.value.some(k=>k.colDef.wrap)),de=nt(()=>{if(!W.value)return null;const k=j();if(!k)return null;const _e=O.value.filter(Le=>Le.colDef.wrap),ye=n.rowHeight();return se.value.map(Le=>{let Ne=1;for(const Ge of _e){const Xe=dm(k,$(Ge,Le),Math.max(20,Ge.width-16));Xe.length>Ne&&(Ne=Xe.length)}return Ob(Ne,ye)})}),ne=nt(()=>de.value?Ju(de.value,se.value.length):null),ve=nt(()=>ne.value?ne.value[se.value.length]:se.value.length*n.rowHeight()),Se=nt(()=>{const k=r.value.length*n.rowHeight();return Math.max(0,m.value-jt-k)}),Me=nt(()=>Math.max(0,ve.value-Se.value)),Be=nt(()=>Math.max(1,Math.floor(Se.value/n.rowHeight()))),ze=nt(()=>{const k=se.value.length;if(k===0)return 0;const _e=ne.value?ja(ne.value,p.value):Math.floor(p.value/n.rowHeight());return Math.min(k-1,_e)}),We=nt(()=>{const k=se.value.length;return k===0?0:ne.value?Math.min(k-1,ja(ne.value,p.value+Se.value-1)):Math.min(k-1,ze.value+Be.value-1)}),be=nt(()=>{const k=U.value.filter(Ne=>Ne.colDef.aggFunc!=null);if(k.length===0)return null;const _e=se.value,ye={};for(const Ne of k){const Ge=_e.map(et=>K(et,Ne)),Xe=Bb(Ge,Ne.colDef.aggFunc);if(Xe==null){ye[Ne.colId]="";continue}ye[Ne.colId]=Ne.colDef.aggValueFormatter?Ne.colDef.aggValueFormatter(Xe):String(Xe)}const Le=k[0].colId;return ye[Le]===""&&(ye[Le]="Σ"),ye});je(se,()=>{p.value=0,b.value=null}),je(Y,()=>{d.value=Math.min(d.value,Y.value)}),je(Me,()=>{p.value=Math.min(p.value,Me.value)}),je([se,()=>r.value,O,p,x,b],()=>gn(()=>i.redraw())),je(b,k=>{if(!k)return;const _e=se.value[k.row],ye=O.value[k.col];_e&&ye&&t("cell-selected",{data:_e,row:k.row,col:k.col,colId:ye.colId})});function P(k,_e,ye,Le){g.value=ye,v.value=Le,f.value=k,m.value=_e,d.value=Math.max(0,Math.min(Y.value,d.value)),p.value=Math.max(0,Math.min(Me.value,p.value))}function N(k){const _e=ne.value,ye=_e?_e[k]:k*n.rowHeight(),Le=_e?_e[k+1]:ye+n.rowHeight();ye<p.value?p.value=ye:Le>p.value+Se.value&&(p.value=Math.min(Me.value,Le-Se.value))}function A(k){var Ne;if(!f.value)return;let _e=0;for(let Ge=0;Ge<k;Ge++)_e+=O.value[Ge].width;const ye=((Ne=O.value[k])==null?void 0:Ne.width)??0,Le=_e-d.value;Le<0?d.value=Math.max(0,_e):Le+ye>f.value&&(d.value=Math.min(Y.value,_e+ye-f.value))}function ge(){p.value=Math.max(0,p.value-Se.value),i.redraw()}function ae(){p.value=Math.min(Me.value,p.value+Se.value),i.redraw()}let oe=!1,pe="",xe=0,ue=0,w=1,S=!1,L=!1,G=0,J=0,re=0,Ae=0,we=!1;function Re(k,_e,ye=1){var Le;oe=!0,pe=k,xe=_e,w=ye,ue=((Le=O.value.find(Ne=>Ne.colId===k))==null?void 0:Le.width)??100,S=!1}function ie(k,_e){L=!0,we=!1,G=k,J=_e,re=d.value,Ae=p.value}function te(k,_e){const ye=G-k,Le=J-_e;(Math.abs(ye)>4||Math.abs(Le)>4)&&(we=!0),d.value=Math.max(0,Math.min(Y.value,re+ye)),p.value=Math.max(0,Math.min(Me.value,Ae+Le)),i.redraw()}function me(){L&&(we&&(S=!0),L=!1)}function F(k,_e){if(L){te(k,_e);return}if(!oe)return;const ye=f.value,Le=Math.max(30,ue+(k-xe)*w),Ne=U.value.filter(Xe=>Xe.colId!==pe).reduce((Xe,et)=>Xe+et.width,0),Ge=ye-Le;Ge>10&&(c[pe]=Math.max(10,Math.round(Le*Ne/Ge))),i.redraw()}function z(){me(),oe&&(oe=!1,S=!0,t("column-resized"))}function X(k,_e){return Wb(k,_e,O.value,se.value.length,n.rowHeight(),p.value,m.value,r.value.length,d.value,be.value!==null,de.value??void 0)}let Te=0;function De(k,_e,ye){D.value=null;const Le=Date.now();if(k!==0){Te=Le,d.value=Math.max(0,Math.min(Y.value,d.value+k)),i.redraw();return}if(ye&&_e!==0){Te=Le,d.value=Math.max(0,Math.min(Y.value,d.value+_e)),i.redraw();return}Le-Te<Zb||(p.value=Math.max(0,Math.min(Me.value,p.value+_e)),i.redraw())}function Ve(k){if(k.cx<0)return x.value=-1,i.redraw(),null;if(D.value&&I){const Le=va(k.cx,k.cy,I,k.hitScale);if(Le!=="outside")return x.value=-1,i.redraw(),Le==="clear"?"pointer":"text"}const _e=X(k.cx,k.cy);x.value=_e.area==="body"?_e.rowIdx:-1;let ye;if(_e.area==="header"&&_e.colIdx>=0){const Le=O.value[_e.colIdx],Ne=uc(_e.colIdx,O.value),Ge=k.cx+d.value;ye=Le&&Qf(Ge,Ne,Le.width,k.hitScale)?"col-resize":"pointer"}else _e.area==="body"?ye="pointer":ye="default";return i.redraw(),ye}function H(){x.value=-1,i.redraw()}function Ee(k,_e,ye){if(k.cx<0||D.value&&I&&va(k.cx,k.cy,I,k.hitScale)!=="outside")return;if(k.cy>=jt){ie(_e,ye);return}const Le=k.cx+d.value;for(let Ne=0;Ne<O.value.length;Ne++){const Ge=O.value[Ne],Xe=uc(Ne,O.value);if(Ge.colDef.resizable!==!1&&Qf(Le,Xe,Ge.width,k.hitScale)){Re(Ge.colId,_e,k.hitScale);return}}}function he(k,_e){var Ne,Ge,Xe;const ye={stopPropagation:!1};if(S)return S=!1,ye;if(oe)return ye;if(k.cx<0)return D.value=null,ye;if(D.value&&I){const et=va(k.cx,k.cy,I,k.hitScale);if(et==="clear")return ut(),ye;if(et!=="outside")return(Ne=i.focusFilterInput)==null||Ne.call(i),ye;D.value=null}const Le=X(k.cx,k.cy);if(Le.area==="header"&&Le.colIdx>=0){const et=O.value[Le.colIdx],Qt=uc(Le.colIdx,O.value),qt=k.cx+d.value;if(et.colDef.filter&&Gb(qt,Qt,et.width,k.hitScale))ye.stopPropagation=!0,D.value===et.colId?D.value=null:(D.value=et.colId,T.value=(Ge=l[et.colId])!=null&&Ge.startsWith("__eq__")?l[et.colId].slice(6):l[et.colId]??"",E.value=Math.max(0,Qt-d.value));else if(et.colDef.sortable!==!1){D.value=null;const C=a.value.find(le=>le.colId===et.colId),q=C?C.dir==="asc"?"desc":null:"asc";_e.shiftKey?a.value=C?q?a.value.map(le=>le.colId===et.colId?{colId:le.colId,dir:q}:le):a.value.filter(le=>le.colId!==et.colId):[...a.value,{colId:et.colId,dir:"asc"}]:a.value=q?[{colId:et.colId,dir:q}]:[],t("sort-changed")}return ye}if(D.value=null,Le.area==="body"&&Le.rowIdx>=0&&Le.colIdx>=0){const et=Le.rowIdx;_e.shiftKey&&b.value?(_.value||(_.value={...b.value}),b.value={row:et,col:Le.colIdx}):(b.value={row:et,col:Le.colIdx},_.value={row:et,col:Le.colIdx}),(Xe=i.focusCanvas)==null||Xe.call(i);const Qt=se.value[et],qt=O.value[Le.colIdx];Qt&&qt&&(t("row-clicked",{data:Qt,event:_e}),t("cell-selected",{data:Qt,row:et,col:Le.colIdx,colId:qt.colId}))}return ye}function ce(k){D.value&&(k&&I&&k.cx>=0&&va(k.cx,k.cy,I,k.hitScale)!=="outside"||(D.value=null))}function Pe(k){const ye=O.value.length-1,Le=se.value.length-1;if(!b.value){["ArrowDown","ArrowUp","ArrowLeft","ArrowRight","Tab","Enter"].includes(k.key)&&(k.preventDefault(),b.value={row:ze.value,col:0},_.value={row:ze.value,col:0});return}let{row:Ne,col:Ge}=b.value;const Xe=(et,Qt,qt=!1)=>{Ne=Math.max(0,Math.min(Le,et)),Ge=Math.max(0,Math.min(ye,Qt)),b.value={row:Ne,col:Ge},qt||(_.value={row:Ne,col:Ge}),N(Ne),A(Ge)};switch(k.key){case"ArrowDown":k.preventDefault(),Xe(Ne+1,Ge,k.shiftKey);break;case"ArrowUp":k.preventDefault(),Xe(Ne-1,Ge,k.shiftKey);break;case"ArrowRight":k.preventDefault(),k.shiftKey?Xe(Ne,Ge+1,!0):Ge<ye?Xe(Ne,Ge+1):Xe(Ne+1,0);break;case"ArrowLeft":k.preventDefault(),k.shiftKey?Xe(Ne,Ge-1,!0):Ge>0?Xe(Ne,Ge-1):Xe(Ne-1,ye);break;case"Tab":k.preventDefault(),k.shiftKey?Ge>0?Xe(Ne,Ge-1):Xe(Ne-1,ye):Ge<ye?Xe(Ne,Ge+1):Xe(Ne+1,0);break;case"Enter":k.preventDefault(),k.shiftKey?Xe(Ne-1,Ge):Xe(Ne+1,Ge);break;case"Home":k.preventDefault(),k.ctrlKey||k.metaKey?Xe(0,0,k.shiftKey):Xe(Ne,0,k.shiftKey);break;case"End":k.preventDefault(),k.ctrlKey||k.metaKey?Xe(Le,ye,k.shiftKey):Xe(Ne,ye,k.shiftKey);break;case"PageDown":k.preventDefault(),Xe(Math.min(Le,Ne+Be.value),Ge,k.shiftKey);break;case"PageUp":k.preventDefault(),Xe(Math.max(0,Ne-Be.value),Ge,k.shiftKey);break;case"Escape":b.value=null,_.value=null;break;case"c":case"C":(k.ctrlKey||k.metaKey)&&(k.preventDefault(),Ue());break}}function Ue(){var qt;if(!b.value)return;const k=O.value,_e=se.value,ye=_.value??b.value,Le=Math.min(ye.row,b.value.row),Ne=Math.max(ye.row,b.value.row),Ge=Math.min(ye.col,b.value.col),Xe=Math.max(ye.col,b.value.col),et=[];for(let C=Le;C<=Ne;C++){const q=_e[C];if(!q)continue;const le=[];for(let fe=Ge;fe<=Xe;fe++){const Q=k[fe];Q&&le.push($(Q,q).replace(/[\t\r\n]+/g," "))}et.push(le.join("	"))}const Qt=et.join(`
`);(qt=navigator.clipboard)==null||qt.writeText(Qt).catch(()=>{})}function Qe(k){T.value=k,k?l[D.value]=k:delete l[D.value],t("filter-changed")}function ut(){D.value&&delete l[D.value],T.value="",D.value=null,t("filter-changed")}function Ct(){D.value=null}function lt(k,_e){if(!D.value||!k.width)return;const ye=k.getContext("2d");if(!ye)return;ye.setTransform(_e,0,0,_e,0,0),I=zb(k.width/_e,E.value,!!T.value);const Le=Xr[n.theme()]??Xr.none;Hb(ye,I,T.value,y.value,Le)}function rn(k,{dpr:_e,glow:ye}){var Le,Ne,Ge,Xe;kb(k,{cols:O.value,rows:se.value,pinnedRows:r.value,rowHeight:n.rowHeight(),rowHeights:de.value??void 0,scrollY:p.value,scrollX:d.value,theme:n.theme(),glow:ye,sorts:a.value,colFilters:l,hoveredRow:x.value,selectedRow:((Le=b.value)==null?void 0:Le.row)??-1,selectedCol:((Ne=b.value)==null?void 0:Ne.col)??-1,selectionAnchorRow:((Ge=_.value)==null?void 0:Ge.row)??-1,selectionAnchorCol:((Xe=_.value)==null?void 0:Xe.col)??-1,formatCell:$,getCellStyle:Z,aggregateRow:be.value,dpr:_e}),lt(k,_e)}const Un={setGridOption(k,_e){k==="rowData"?s.value=_e:k==="pinnedBottomRowData"?r.value=_e:k==="quickFilterText"&&(o.value=_e)},getColumnState(){return n.columnDefs().map(k=>{var ye;const _e=R(k);return{colId:_e,hide:u.has(_e),sort:((ye=a.value.find(Le=>Le.colId===_e))==null?void 0:ye.dir)??null,sortIndex:a.value.some(Le=>Le.colId===_e)?a.value.findIndex(Le=>Le.colId===_e):null,width:c[_e]??k.width}})},applyColumnState({state:k}){const _e=k.filter(ye=>ye.sort).sort((ye,Le)=>(ye.sortIndex??0)-(Le.sortIndex??0));_e.length&&(a.value=_e.map(ye=>({colId:ye.colId,dir:ye.sort})));for(const ye of k)ye.hide===!0&&u.add(ye.colId),ye.hide===!1&&u.delete(ye.colId),ye.width&&(c[ye.colId]=ye.width)},setFilterModel(k){for(const _e of Object.keys(l))delete l[_e];if(k)for(const[_e,ye]of Object.entries(k))(ye==null?void 0:ye.type)==="equals"?l[_e]=`__eq__${ye.filter}`:ye!=null&&ye.filter&&(l[_e]=ye.filter)},getFilterModel(){const k={};for(const[_e,ye]of Object.entries(l))ye&&(k[_e]=ye.startsWith("__eq__")?{type:"equals",filter:ye.slice(6)}:{type:"contains",filter:ye});return k},async setColumnFilterModel(k,_e){_e?_e.type==="equals"?l[k]=`__eq__${_e.filter}`:l[k]=_e.filter??"":delete l[k]},onFilterChanged(){},refreshCells(){h.value++},exportDataAsCsv({fileName:k="export.csv"}={}){const _e=U.value,ye=_e.map(Xe=>Xe.colDef.headerName??Xe.colId).join(","),Le=se.value.map(Xe=>_e.map(et=>`"${String($(et,Xe)).replace(/"/g,'""')}"`).join(",")),Ne=new Blob([[ye,...Le].join(`
`)],{type:"text/csv"}),Ge=URL.createObjectURL(Ne);Object.assign(document.createElement("a"),{href:Ge,download:k}).click(),URL.revokeObjectURL(Ge)},resize(){var k;(k=i.resize)==null||k.call(i)},getSortModel(){return a.value.map(k=>({colId:k.colId,sort:k.dir}))},setSortModel(k){a.value=k.map(_e=>({colId:_e.colId,dir:_e.sort}))},getScrollY(){return p.value},setScrollY(k){gn(()=>{p.value=Math.max(0,Math.min(Me.value,k))})},resetColumnState(){u.clear();for(const k of n.columnDefs())k.hide&&u.add(R(k));a.value=V();for(const k of Object.keys(c))delete c[k];for(const k of Object.keys(l))delete l[k];o.value="",p.value=0,b.value=null,D.value=null}};function Ts(){var k,_e;for(const ye of n.columnDefs())ye.hide&&u.add(R(ye));a.value.length||(a.value=V()),s.value=((k=n.rowData)==null?void 0:k.call(n))??[],r.value=((_e=n.pinnedBottomRowData)==null?void 0:_e.call(n))??[]}function on(){M&&(clearInterval(M),M=null),e.stop()}return{scrollX:d,scrollY:p,maxScrollX:Y,maxScrollY:Me,filteredRows:se,displayCols:O,resolvedCols:U,aggregateRow:be,rowHeights:de,firstVisibleRow:ze,lastVisibleRow:We,visibleRowCount:Be,selectedCell:b,selectionAnchor:_,hoveredRow:x,activeFilter:D,filterPopupValue:T,caretOn:y,canvasW:f,canvasH:m,screenW:g,screenH:v,sortState:a,colFilters:l,formatCell:$,getCellValue:K,hit:X,get resizing(){return oe},get panning(){return L},setViewport:P,pageUp:ge,pageDown:ae,ensureRowVisible:N,ensureColVisible:A,wheel:De,hover:Ve,leave:H,pointerDown:Ee,click:he,docClick:ce,keyDown:Pe,panStart:ie,panMove:te,panEnd:me,globalMove:F,globalUp:z,setFilterText:Qe,clearFilter:ut,closeFilter:Ct,paint:rn,api:Un,init:Ts,dispose:on}}const Qb=["value"],ew=["disabled"],tw=["disabled"],nw=28,iw=hi({__name:"CathodeGrid",props:{columnDefs:{},rowData:{default:()=>[]},rowHeight:{default:28},defaultColDef:{},getRowStyle:{},pinnedBottomRowData:{},pagination:{type:Boolean,default:!0},paginationPageSize:{default:200},theme:{default:"none"},curvature:{default:25},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},magnify:{type:Boolean,default:!1},bendField:{type:Boolean,default:!0}},emits:["grid-ready","row-clicked","cell-selected","column-resized","sort-changed","filter-changed"],setup(n,{emit:e}){const t=n,i=e,s=Ce(null),r=bm({columnDefs:()=>t.columnDefs,defaultColDef:()=>t.defaultColDef,rowData:()=>t.rowData,pinnedBottomRowData:()=>t.pinnedBottomRowData,rowHeight:()=>t.rowHeight,theme:()=>t.theme,emit:i,host:{redraw:()=>K(),resize:()=>Y(),focusCanvas:()=>{var L;return(L=_.value)==null?void 0:L.focus()},focusFilterInput:()=>{var L;return(L=s.value)==null?void 0:L.focus()},blurFilterInput:()=>{var L;return(L=s.value)==null?void 0:L.blur()}}}),{scrollY:o,maxScrollY:a,filteredRows:l,displayCols:c,selectedCell:u,firstVisibleRow:h,lastVisibleRow:f,activeFilter:m,filterPopupValue:g,formatCell:v,pageUp:p,pageDown:d,clearFilter:x}=r,b=Ce(null),_=Ce(null),D=Hi("cathodeResetTick",Ce(0));je(D,()=>ae());let T=Math.min(typeof window<"u"&&window.devicePixelRatio||1,2),E=null,I=!1;function y(){if(E){try{E.forceContextLoss()}catch{}try{E.dispose()}catch{}E=null}}let M,R;const U=new ts({paint:(L,{dpr:G,glow:J})=>r.paint(L,{dpr:G,glow:J})});function O(){if(!(!_.value||!b.value)){try{E=new tr({canvas:_.value,antialias:!1,alpha:!0})}catch{I=!0}if(!I&&!E.getContext()&&(E.dispose(),E=null,I=!0),I){Y();return}E.setPixelRatio(1),E.setClearColor(0,0),M=new nr,R=new er(-1,1,1,-1,0,1),M.add(new Lt(new Wt(2,2),U.material)),Y()}}function Y(){if(!b.value||!E&&!I)return;const L=b.value.clientWidth,G=b.value.clientHeight-(t.pagination?nw:0);if(!L||!G)return;const J=t.bendField?Math.round(L*gm(t.curvature)):L;U.resize(J,G),U.setScreenSize(L,G),T=U.dpr,r.setViewport(J,G,L,G),E?(E.setPixelRatio(T),E.setSize(L,G)):_.value&&(_.value.width=Math.round(L*T),_.value.height=Math.round(G*T),_.value.style.width=L+"px",_.value.style.height=G+"px"),K()}function K(){if(!U.canvas.width)return;if(I){if(!_.value)return;U.paintOnly(!1);const G=U.canvas,J=_.value.getContext("2d");J&&J.drawImage(G,0,0,G.width,G.height,0,0,_.value.width,_.value.height);return}if(!E)return;const L=t.theme==="paper";U.setLook({curvature:t.curvature,scanlines:t.scanlines&&!L,vignette:!L,magnify:t.magnify}),U.syncUniforms(),U.paint(t.glow),E.render(M,R)}function $(L,G){if(!_.value)return[-1,-1];const J=_.value.getBoundingClientRect(),re=L-J.left,Ae=G-J.top,we=J.width,Re=J.height,ie=Js(t.curvature),[te,me]=mm(re,Ae,we,Re,ie,U.canvas.width/T||we,U.canvas.height/T||Re);return te<0?[-1,-1]:[te,me]}function Z(L){return $(L.clientX,L.clientY)}function V(L){if(!_.value)return 1;const[G]=$(L.clientX-4,L.clientY),[J]=$(L.clientX+4,L.clientY);return G<0||J<0?1:Math.max(1,Math.abs(J-G)/8)}function se(L){const[G,J]=Z(L);return{cx:G,cy:J,hitScale:V(L)}}function B(L){r.wheel(L.deltaX,L.deltaY,L.shiftKey)}function j(L){if(r.resizing)return;t.magnify&&_.value&&U.setLens(Go(L,_.value));const G=r.hover(se(L));G&&_.value&&(_.value.style.cursor=G)}function W(){U.setLens(null),r.leave()}function de(L){r.pointerDown(se(L),L.clientX,L.clientY)}function ne(L){r.click(se(L),L).stopPropagation&&L.stopPropagation()}function ve(L){m.value&&r.docClick(L.target===_.value?se(L):null)}function Se(L){r.globalMove(L.clientX,L.clientY)}function Me(){r.globalUp()}function Be(L){L.touches.length===1&&r.panStart(L.touches[0].clientX,L.touches[0].clientY)}function ze(L){!r.panning||L.touches.length!==1||(L.preventDefault(),r.panMove(L.touches[0].clientX,L.touches[0].clientY))}function We(){r.panEnd()}function be(L){r.keyDown(L)}function P(L){r.setFilterText(L.target.value)}je(()=>t.theme,()=>K()),je(()=>[t.curvature,t.bendField],()=>gn(Y)),je(()=>t.scanlines,()=>K()),je(()=>t.glow,()=>K()),je(()=>t.magnify,L=>{L||U.setLens(null),K()});let N=null,A=null,ge=0;function ae(){cancelAnimationFrame(ge),ge=requestAnimationFrame(Y)}function oe(L){L.preventDefault()}function pe(){E==null||E.dispose(),E=null,I=!1,O()}wn(()=>{r.init(),document.addEventListener("click",ve),document.addEventListener("mousemove",Se),document.addEventListener("mouseup",Me),gn(()=>{var L;O(),_.value&&(_.value.addEventListener("webglcontextlost",oe),_.value.addEventListener("webglcontextrestored",pe)),b.value&&(N=new ResizeObserver(()=>Y()),N.observe(b.value),A=new IntersectionObserver(G=>{G.some(J=>J.isIntersecting)&&ae()}),A.observe(b.value)),window.addEventListener("resize",ae),(L=window.visualViewport)==null||L.addEventListener("resize",ae),i("grid-ready",{api:r.api})})}),zn(()=>{var L,G,J;document.removeEventListener("click",ve),document.removeEventListener("mousemove",Se),document.removeEventListener("mouseup",Me),(L=_.value)==null||L.removeEventListener("webglcontextlost",oe),(G=_.value)==null||G.removeEventListener("webglcontextrestored",pe),N==null||N.disconnect(),A==null||A.disconnect(),window.removeEventListener("resize",ae),(J=window.visualViewport)==null||J.removeEventListener("resize",ae),cancelAnimationFrame(ge),y(),U.dispose(),r.dispose()});const xe=nt(()=>Xr[t.theme]??Xr.none),ue=nt(()=>({background:xe.value.headerBg,borderTop:`1px solid ${xe.value.border}`,color:xe.value.text})),w=nt(()=>({background:xe.value.bg})),S=nt(()=>xe.value.accent);return(L,G)=>{var J,re;return Ze(),pt("div",{ref_key:"wrapEl",ref:b,class:"cathode-wrap",style:Bn(w.value)},[Ie("canvas",{ref_key:"canvasEl",ref:_,class:"cathode-canvas",tabindex:"0",onWheel:Gs(B,["prevent"]),onMousemove:j,onMouseleave:W,onMousedown:de,onClick:ne,onKeydown:be,onTouchstartPassive:Be,onTouchmove:ze,onTouchend:We,onTouchcancel:We},null,544),xt(m)?(Ze(),pt("input",{key:0,ref_key:"filterGhostEl",ref:s,class:"cathode-filter-ghost","aria-label":"Filter column",value:xt(g),autofocus:"",onInput:P,onKeydown:[G[0]||(G[0]=Yh((...Ae)=>xt(x)&&xt(x)(...Ae),["escape"])),G[1]||(G[1]=Yh(Ae=>xt(r).closeFilter(),["enter"]))]},null,40,Qb)):Gt("",!0),n.pagination?(Ze(),pt("div",{key:1,class:"cathode-pagination",style:Bn(ue.value)},[Ie("button",{disabled:xt(o)<=0,onClick:G[2]||(G[2]=Ae=>xt(p)())},"◀",8,ew),Ie("span",null,cn((xt(h)+1).toLocaleString())+"–"+cn(Math.min(xt(l).length,xt(f)+1).toLocaleString())+" / "+cn(xt(l).length.toLocaleString()),1),Ie("button",{disabled:xt(o)>=xt(a),onClick:G[3]||(G[3]=Ae=>xt(d)())},"▶",8,tw),Ie("span",{class:"cathode-page-info",style:Bn({color:S.value})},cn(xt(l).length.toLocaleString())+" rows ",5),xt(u)?(Ze(),pt("span",{key:0,class:"cathode-sel-readout",style:Bn({color:S.value})},cn(((J=xt(c)[xt(u).col])==null?void 0:J.colDef.headerName)??((re=xt(c)[xt(u).col])==null?void 0:re.colId))+" : "+cn(xt(v)(xt(c)[xt(u).col],xt(l)[xt(u).row])),5)):Gt("",!0)],4)):Gt("",!0)],4)}}}),fi=(n,e)=>{const t=n.__vccOpts||n;for(const[i,s]of e)t[i]=s;return t},ed=fi(iw,[["__scopeId","data-v-3f5baab2"]]),Za={none:{bg:"rgba(0,0,0,0)",text:"#f0f8ff",border:"#2a3a50",accent:"#60c0ff",rowAlt:"rgba(255,255,255,0.018)",levelInfo:"#e0eaf4",levelWarn:"#ffd890",levelError:"#ff9a9a",levelDebug:"#a0b8d0",levelSuccess:"#a0e8c0",timestamp:"#90b8d8"},paper:{bg:"rgba(0,0,0,0)",text:"#222222",border:"#dee2e6",accent:"#158cba",rowAlt:"rgba(0,0,0,0.020)",levelInfo:"#444444",levelWarn:"#a06000",levelError:"#c0392b",levelDebug:"#888888",levelSuccess:"#1a8038",timestamp:"#888888"},phosphor:{bg:"#060d06",text:"#80ff80",border:"#0a250a",accent:"#a0ffa0",rowAlt:"rgba(51,255,51,0.025)",levelInfo:"#80ff80",levelWarn:"#d0ff60",levelError:"#ff8080",levelDebug:"#5fcc5f",levelSuccess:"#80ffa0",timestamp:"#60dd60"},amber:{bg:"#0a0700",text:"#ffd060",border:"#2a1500",accent:"#ffe080",rowAlt:"rgba(255,176,0,0.025)",levelInfo:"#ffd060",levelWarn:"#ffe040",levelError:"#ff7030",levelDebug:"#cc9030",levelSuccess:"#ffe890",timestamp:"#ffe080"}};function sw(n,e){switch(e){case"warn":return n.levelWarn;case"error":return n.levelError;case"debug":return n.levelDebug;case"success":return n.levelSuccess;case"info":default:return n.levelInfo}}const rw=12,tn=18,wo=10,qs=6,Qu=`${rw}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;function ow(n,e,t){if(t<=0||!e)return[e];const i=[];for(const s of e.split(`
`)){if(!s){i.push("");continue}if(n.measureText(s).width<=t){i.push(s);continue}const r=s.split(/(\s+)/);let o="";for(const a of r){const l=o+a;if(n.measureText(l).width<=t)o=l;else if(o&&(i.push(o.replace(/\s+$/,"")),o=""),n.measureText(a).width>t){let c="";for(const u of a)n.measureText(c+u).width>t?(c&&i.push(c),c=u):c+=u;o=c}else o=a.replace(/^\s+/,"")}o&&i.push(o.replace(/\s+$/,""))}return i.length?i:[""]}function wm(n){if(typeof n=="number"){const e=new Date(n),t=String(e.getHours()).padStart(2,"0"),i=String(e.getMinutes()).padStart(2,"0"),s=String(e.getSeconds()).padStart(2,"0");return`${t}:${i}:${s}`}return n}function aw(n,e){return Math.ceil(n.measureText(e).width)+12}function lw(n){const{entries:e,ctx:t,textMaxWidth:i,showTimestamps:s,wordWrap:r}=n,o=n.formatTs??wm;t.font=Qu;const a=[];for(let l=0;l<e.length;l++){const c=e[l],u=c.level??"info",h=s&&c.ts!=null?o(c.ts):"",f=r?ow(t,c.text,i):c.text.split(`
`);for(let m=0;m<f.length;m++)a.push({entryIdx:l,text:f[m],level:u,timestamp:m===0?h:"",isFirstFrag:m===0,widthPx:t.measureText(f[m]).width})}return a}function cw(n,e){const t=n.getContext("2d");if(!t)return;const i=e.dpr??1,s=n.width/i,r=n.height/i,o=Za[e.theme]??Za.none;t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,n.width,n.height),t.setTransform(i,0,0,i,0,0),t.fillStyle=o.bg,t.fillRect(0,0,s,r),t.save(),t.beginPath(),t.rect(0,0,s,r),t.clip(),t.font=Qu,t.textBaseline="middle";const a=e.visualLines,l=wo-e.scrollX,c=(e.showTimestamps?wo+e.timestampWidth:wo)-e.scrollX,u=Math.max(0,Math.floor((e.scrollY-qs)/tn)),h=Math.min(a.length,Math.ceil((e.scrollY+r-qs)/tn)+1);for(let f=u;f<h;f++){const m=a[f],g=qs+f*tn-e.scrollY+tn/2;if(m.entryIdx%2===1&&m.isFirstFrag){t.fillStyle=o.rowAlt;let p=1;for(;f+p<h&&a[f+p].entryIdx===m.entryIdx;)p++;t.fillRect(0,g-tn/2,s,tn*p)}e.selectionStart>=0&&f>=e.selectionStart&&f<=e.selectionEnd&&(t.fillStyle=o.selection??"rgba(110, 231, 167, 0.16)",t.fillRect(0,g-tn/2,s,tn)),f===e.hoveredLine&&(t.fillStyle="rgba(255,255,255,0.045)",t.fillRect(0,g-tn/2,s,tn)),e.showTimestamps&&m.timestamp&&(t.fillStyle=o.timestamp,t.textAlign="left",e.glow&&(t.shadowBlur=6,t.shadowColor=o.timestamp),t.fillText(m.timestamp,l,g),t.shadowBlur=0);const v=sw(o,m.level);t.fillStyle=v,t.textAlign="left",e.glow?(t.shadowColor=v,t.shadowBlur=14,t.fillText(m.text,c,g),t.shadowBlur=7,t.fillText(m.text,c,g),t.shadowBlur=3,t.fillText(m.text,c,g),t.shadowBlur=0):t.fillText(m.text,c,g)}t.restore()}function td(n,e,t){if(n<0)return-1;const i=Math.floor((n+e-qs)/tn);return i<0||i>=t?-1:i}function uw(n){return qs*2+n*tn}function Em(n){const e=ol();return e.run(()=>{const t=()=>{var be;return((be=n.showTimestamps)==null?void 0:be.call(n))??!0},i=()=>{var be;return((be=n.wordWrap)==null?void 0:be.call(n))??!0},s=Ce(0),r=Ce(0),o=Ce(0),a=Ce(0),l=Ce(-1),c=Ce(!0),u=Ce(-1),h=Ce(-1),f=document.createElement("canvas"),m=nt(()=>{var N;const be=n.entries()??[],P=((N=n.maxLines)==null?void 0:N.call(n))??0;return P>0&&be.length>P?be.slice(be.length-P):be}),g=nt(()=>{var N;if(!t())return"";const be=((N=n.formatTs)==null?void 0:N.call(n))??wm;let P="00:00:00";for(const A of m.value){if(A.ts==null)continue;const ge=be(A.ts);ge.length>P.length&&(P=ge)}return P}),v=Ce(0),p=Ce([]);function d(){var N;const be=f.getContext("2d");if(!be)return;be.font=Qu;const P=t()?aw(be,g.value):0;v.value=P,p.value=lw({entries:m.value,ctx:be,textMaxWidth:Math.max(1,s.value-wo*2-P),showTimestamps:t(),formatTs:(N=n.formatTs)==null?void 0:N.call(n),wordWrap:i()})}const x=nt(()=>uw(p.value.length)),b=nt(()=>Math.max(0,x.value-r.value)),_=nt(()=>{let be=0;for(const P of p.value)P.widthPx>be&&(be=P.widthPx);return wo*2+v.value+be}),D=nt(()=>Math.max(0,_.value-s.value));je(b,()=>{c.value?o.value=b.value:o.value=Math.min(o.value,b.value)}),je(D,()=>{a.value=Math.min(a.value,D.value)}),je([m,s,t,i,g],()=>{d(),gn(()=>n.host.redraw())},{deep:!1}),je(o,()=>n.host.redraw()),je(a,()=>n.host.redraw()),je(l,()=>n.host.redraw()),je([u,h],()=>n.host.redraw());function T(be,P){s.value=be,r.value=P,d(),c.value&&(o.value=Math.max(0,x.value-r.value))}function E(be){o.value=Math.max(0,Math.min(b.value,be)),c.value=o.value>=b.value-4}function I(be){a.value=Math.max(0,Math.min(D.value,be))}function y(be,P,N){N?I(a.value+P):Math.abs(be)>Math.abs(P)?I(a.value+be):E(o.value+P)}function M(){c.value=!0,o.value=b.value}function R(be){E(qs+be*tn)}let U=!1,O=!1,Y=0,K=0,$=0,Z=0;function V(be,P){U=!0,O=!1,Y=be,K=P,$=a.value,Z=o.value}function se(be,P){if(!U)return!1;const N=Y-be,A=K-P;return(Math.abs(N)>4||Math.abs(A)>4)&&(O=!0),I($+N),E(Z+A),!0}function B(){U&&(U=!1,O&&(O=!1))}const j=()=>U;function W(be){l.value=be<0?-1:td(be,o.value,p.value.length)}function de(){l.value=-1}function ne(be,P){if(O){O=!1;return}const N=be<0?-1:td(be,o.value,p.value.length);if(N<0){u.value=-1,h.value=-1;return}P&&u.value>=0||(u.value=N),h.value=N}function ve(be,P){const N=p.value.length;if(N===0)return;const A=h.value<0?0:h.value,ge=Math.max(0,Math.min(N-1,A+be));h.value=ge,(!P||u.value<0)&&(u.value=ge),l.value=ge;const ae=qs+ge*tn,oe=ae+tn;ae<o.value?E(ae):oe>o.value+r.value&&E(oe-r.value)}function Se(){const be=Math.min(u.value,h.value),P=Math.max(u.value,h.value);if(be<0)return"";const N=p.value,A=new Set,ge=[];for(let ae=be;ae<=P&&ae<N.length;ae++){const oe=N[ae];if(A.has(oe.entryIdx))continue;A.add(oe.entryIdx);let pe="";for(let xe=0;xe<N.length;xe++)N[xe].entryIdx===oe.entryIdx&&(pe+=(pe&&!N[xe].isFirstFrag?" ":"")+N[xe].text);ge.push(oe.timestamp?`${oe.timestamp}  ${pe}`:pe)}return ge.join(`
`)}async function Me(){const be=Se();if(be)try{await navigator.clipboard.writeText(be)}catch{const P=document.createElement("textarea");P.value=be,P.style.position="fixed",P.style.opacity="0",document.body.appendChild(P),P.select();try{document.execCommand("copy")}catch{}document.body.removeChild(P)}}function Be(be){if((be.metaKey||be.ctrlKey)&&(be.key==="c"||be.key==="C")){u.value>=0&&(be.preventDefault(),Me());return}if((be.metaKey||be.ctrlKey)&&(be.key==="a"||be.key==="A")){be.preventDefault(),u.value=0,h.value=p.value.length-1;return}switch(be.key){case"ArrowDown":be.preventDefault(),ve(1,be.shiftKey);break;case"ArrowUp":be.preventDefault(),ve(-1,be.shiftKey);break;case"ArrowRight":be.preventDefault(),I(a.value+tn*2);break;case"ArrowLeft":be.preventDefault(),I(a.value-tn*2);break;case"PageDown":be.preventDefault(),E(o.value+r.value);break;case"PageUp":be.preventDefault(),E(o.value-r.value);break;case"Home":be.preventDefault(),E(0),I(0);break;case"End":be.preventDefault(),E(b.value);break;case"Escape":u.value=-1,h.value=-1;break}}function ze(be,{dpr:P,glow:N}){cw(be,{visualLines:p.value,scrollY:o.value,scrollX:a.value,theme:n.theme(),glow:N,showTimestamps:t(),timestampWidth:v.value,hoveredLine:l.value,selectionStart:Math.min(u.value,h.value),selectionEnd:Math.max(u.value,h.value),dpr:P})}function We(){e.stop()}return{canvasW:s,canvasH:r,scrollY:o,scrollX:a,hoveredLine:l,stuckToBottom:c,selectionAnchor:u,selectionActive:h,visualLines:p,tsWidth:v,contentH:x,maxScrollY:b,maxScrollX:D,setViewport:T,setScroll:E,setScrollX:I,wheel:y,scrollToBottom:M,scrollToLine:R,panStart:V,panMove:se,panEnd:B,panning:j,hover:W,leave:de,click:ne,keyDown:Be,moveSelection:ve,selectionAsText:Se,copySelection:Me,paint:ze,dispose:We}})}const hw=hi({__name:"CathodeLog",props:{entries:{},theme:{default:"none"},curvature:{default:25},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},showTimestamps:{type:Boolean,default:!0},formatTs:{},wordWrap:{type:Boolean,default:!0},autoscroll:{type:Boolean,default:!0},maxLines:{default:0},magnify:{type:Boolean,default:!1}},setup(n,{expose:e}){const t=n,i=Ce(null),s=Ce(null),r={...Zt},o=Em({entries:()=>t.entries,theme:()=>t.theme,showTimestamps:()=>t.showTimestamps,formatTs:()=>t.formatTs,wordWrap:()=>t.wordWrap,maxLines:()=>t.maxLines,host:{redraw:()=>p()}});let a=null,l=!1;function c(){if(a){try{a.forceContextLoss()}catch{}try{a.dispose()}catch{}a=null}}let u,h,f=1;const m=new ts({paint:(W,{dpr:de,glow:ne})=>o.paint(W,{dpr:de,glow:ne})});function g(){if(!(!s.value||!i.value)){try{a=new tr({canvas:s.value,antialias:!1,alpha:!0})}catch{l=!0}if(!l&&!a.getContext()&&(a.dispose(),a=null,l=!0),l){v();return}a.setPixelRatio(1),a.setClearColor(0,0),u=new nr,h=new er(-1,1,1,-1,0,1),u.add(new Lt(new Wt(2,2),m.material)),v()}}function v(){if(!i.value||!a&&!l)return;const W=i.value.clientWidth,de=i.value.clientHeight;!W||!de||m.resize(W,de)&&(m.setScreenSize(W,de),f=m.dpr,o.setViewport(W,de),a?(a.setPixelRatio(f),a.setSize(W,de)):s.value&&(s.value.width=Math.round(W*f),s.value.height=Math.round(de*f),s.value.style.width=W+"px",s.value.style.height=de+"px"),p())}function p(){if(!m.canvas.width)return;if(l){if(!s.value)return;m.paintOnly(!1);const de=s.value.getContext("2d");de&&de.drawImage(m.canvas,0,0,m.canvas.width,m.canvas.height,0,0,s.value.width,s.value.height);return}if(!a)return;const W=t.theme==="paper";m.setLook({curvature:t.curvature,scanlines:t.scanlines&&!W,vignette:!W,magnify:t.magnify}),m.setLens(t.magnify?r:null),m.syncUniforms(),m.paint(t.glow),a.render(u,h)}je(()=>t.theme,()=>p()),je(()=>t.curvature,()=>p()),je(()=>t.scanlines,()=>p()),je(()=>t.glow,()=>p()),je(()=>t.magnify,W=>{W||(r.x=Zt.x,r.y=Zt.y),p()});function d(W){if(!s.value)return[-1,-1];const de=s.value.getBoundingClientRect();return[W.clientX-de.left,W.clientY-de.top]}function x(W){o.wheel(W.deltaX,W.deltaY,W.shiftKey)}function b(W){o.panStart(W.clientX,W.clientY),i.value&&i.value.focus()}function _(W){o.panMove(W.clientX,W.clientY)}function D(){o.panEnd()}function T(W){if(W.touches.length!==1)return;const de=W.touches[0];o.panStart(de.clientX,de.clientY),i.value&&i.value.focus()}function E(W){if(!o.panning()||W.touches.length!==1)return;W.preventDefault();const de=W.touches[0];o.panMove(de.clientX,de.clientY)}function I(){o.panEnd()}function y(W){const[,de]=d(W);o.click(de,W.shiftKey)}function M(W){o.keyDown(W)}function R(W){if(t.magnify&&s.value){const ne=Go(W,s.value);r.x=ne.x,r.y=ne.y,p()}const[,de]=d(W);o.hover(de)}function U(){o.leave(),r.x=Zt.x,r.y=Zt.y,p()}e({scrollToBottom(){o.scrollToBottom()},scrollToLine(W){o.scrollToLine(W)}});let O=null,Y=null,K=0;const $=Hi("cathodeResetTick",Ce(0));je($,()=>Z());function Z(){cancelAnimationFrame(K),K=requestAnimationFrame(v)}function V(W){W.preventDefault()}function se(){a==null||a.dispose(),a=null,l=!1,g()}wn(()=>{document.addEventListener("mousemove",_),document.addEventListener("mouseup",D),gn(()=>{var W;g(),s.value&&(s.value.addEventListener("webglcontextlost",V),s.value.addEventListener("webglcontextrestored",se)),i.value&&(O=new ResizeObserver(()=>v()),O.observe(i.value),Y=new IntersectionObserver(de=>{de.some(ne=>ne.isIntersecting)&&Z()}),Y.observe(i.value)),window.addEventListener("resize",Z),(W=window.visualViewport)==null||W.addEventListener("resize",Z),o.scrollY.value=o.maxScrollY.value})}),zn(()=>{var W,de,ne;document.removeEventListener("mousemove",_),document.removeEventListener("mouseup",D),(W=s.value)==null||W.removeEventListener("webglcontextlost",V),(de=s.value)==null||de.removeEventListener("webglcontextrestored",se),O==null||O.disconnect(),Y==null||Y.disconnect(),window.removeEventListener("resize",Z),(ne=window.visualViewport)==null||ne.removeEventListener("resize",Z),cancelAnimationFrame(K),c(),o.dispose(),m.dispose()});const B=nt(()=>Za[t.theme]??Za.none),j=nt(()=>({background:B.value.bg}));return(W,de)=>(Ze(),pt("div",{ref_key:"wrapEl",ref:i,class:"cathode-log-wrap",style:Bn(j.value),tabindex:"0",onKeydown:M},[Ie("canvas",{ref_key:"canvasEl",ref:s,class:"cathode-log-canvas",onWheel:Gs(x,["prevent"]),onMousemove:R,onMouseleave:U,onMousedown:b,onClick:y,onTouchstartPassive:T,onTouchmove:E,onTouchend:I,onTouchcancel:I},null,544)],36))}}),Su=fi(hw,[["__scopeId","data-v-328a73e4"]]),Yr={none:{bg:"rgba(0,0,0,0)",candleBull:"#26a69a",candleBear:"#ef5350",wickBull:"#26a69a",wickBear:"#ef5350",volumeBull:"rgba(38,166,154,0.45)",volumeBear:"rgba(239,83,80,0.45)",gridline:"rgba(255,255,255,0.06)",text:"#c0d0e0",accent:"#40a0f0",markerEntry:"#00cc55",markerExit:"#e74c3c",panelBg:"rgba(13,21,32,0.55)",panelBgSolid:"rgba(13,21,32,0.92)"},paper:{bg:"rgba(0,0,0,0)",candleBull:"#1a8038",candleBear:"#c0392b",wickBull:"#1a8038",wickBear:"#c0392b",volumeBull:"rgba(26,128,56,0.30)",volumeBear:"rgba(192,57,43,0.30)",gridline:"rgba(0,0,0,0.06)",text:"#222222",accent:"#158cba",markerEntry:"#1a9e3f",markerExit:"#d93025",panelBg:"rgba(255,255,255,0.78)",panelBgSolid:"rgba(255,255,255,0.96)"},phosphor:{bg:"#060d06",candleBull:"#33ff33",candleBear:"#ff5050",wickBull:"#33ff33",wickBear:"#ff5050",volumeBull:"rgba(51,255,51,0.35)",volumeBear:"rgba(255,80,80,0.35)",gridline:"rgba(51,255,51,0.10)",text:"#33ff33",accent:"#80ff80",markerEntry:"#80ff80",markerExit:"#ff8080",panelBg:"rgba(6,13,6,0.85)",panelBgSolid:"rgba(6,13,6,0.96)"},amber:{bg:"#0a0700",candleBull:"#ffd060",candleBear:"#ff5000",wickBull:"#ffd060",wickBear:"#ff5000",volumeBull:"rgba(255,208,96,0.35)",volumeBear:"rgba(255,80,0,0.35)",gridline:"rgba(255,176,0,0.10)",text:"#ffb000",accent:"#ffd060",markerEntry:"#ffe080",markerExit:"#ff7030",panelBg:"rgba(10,7,0,0.85)",panelBgSolid:"rgba(10,7,0,0.96)"}},Tm=.18,co=8,eh=22,fw=4,ui=8,Ss=56,th=42,Ji="10px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",dw="9px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",hc=4,pw=1,mw=1;function gw(n,e,t,i=0,s=!1){const r=s?th:Ss,o=Math.max(0,e-ui-r),a=Math.max(1,Math.floor(o/t)),l=Math.min(a,n);return{firstIdx:Math.max(0,n-l-Math.floor(i/t)),count:l,slotW:t}}function vw(n,e,t){if(!n.length||t<=0)return{min:0,max:1,maxVol:1};let i=1/0,s=-1/0,r=0;const o=Math.min(n.length,e+t);for(let l=e;l<o;l++){const c=n[l];c&&(c.low<i&&(i=c.low),c.high>s&&(s=c.high),c.volume>r&&(r=c.volume))}if(!isFinite(i)||!isFinite(s)||i===s){const l=isFinite(i)?i:0;return{min:l-1,max:l+1,maxVol:Math.max(1,r)}}const a=(s-i)*.04;return{min:i-a,max:s+a,maxVol:Math.max(1,r)}}function _w(n,e,t=!1){const i=t?fw:eh,s=Math.max(1,n-co-i-hc),r=Math.max(0,Math.round(s*e)),o=s-r;return{priceY0:co,priceY1:co+o,volumeY0:co+o+hc,volumeY1:co+o+hc+r}}function ii(n,e,t,i){const s=e.max-e.min;return s<=0?(t+i)/2:t+(1-(n-e.min)/s)*(i-t)}function ws(n,e,t){return ui+(n-e+.5)*t}function xs(n){const e=Math.abs(n),t=e>=1e4?{minimumFractionDigits:0,maximumFractionDigits:0}:e>=100?{minimumFractionDigits:1,maximumFractionDigits:1}:e>=1?{minimumFractionDigits:2,maximumFractionDigits:2}:e>=.01?{minimumFractionDigits:4,maximumFractionDigits:4}:{minimumFractionDigits:6,maximumFractionDigits:6};return n.toLocaleString("en-US",t)}function nh(n){const e=new Date(n),t=String(e.getMonth()+1).padStart(2,"0"),i=String(e.getDate()).padStart(2,"0"),s=String(e.getHours()).padStart(2,"0"),r=String(e.getMinutes()).padStart(2,"0");return`${t}-${i} ${s}:${r}`}function xw(n,e){if(n<=0||!isFinite(n))return 1;const t=n/Math.max(1,e),i=Math.pow(10,Math.floor(Math.log10(t))),s=t/i;let r;return s<1.5?r=1:s<3?r=2:s<7?r=5:r=10,r*i}function Am(n,e){var g,v,p,d,x;const t=n.getContext("2d");if(!t)return;const i=e.dpr&&e.dpr>0?e.dpr:1;t.setTransform(i,0,0,i,0,0);const s=n.width/i,r=n.height/i,o=Yr[e.theme]??Yr.none,a=e.colors?{...o,...e.colors}:o,l=!!e.compact;if(t.clearRect(0,0,s,r),t.fillStyle=a.bg,t.fillRect(0,0,s,r),!e.candles.length)return;t.save(),t.beginPath(),t.rect(0,0,s,r),t.clip();const c=gw(e.candles.length,s,e.slotW,e.scrollX,l),u=vw(e.candles,c.firstIdx,c.count),h=_w(r,e.showVolume?e.volumeFraction:0,l),f=Math.max(pw,Math.floor(e.slotW*.7)),m=Math.min(e.candles.length,c.firstIdx+c.count);for(let b=c.firstIdx;b<m;b++){const _=e.candles[b];if(!_)continue;const D=ws(b,c.firstIdx,e.slotW),T=ii(_.open,u,h.priceY0,h.priceY1),E=ii(_.close,u,h.priceY0,h.priceY1),I=ii(_.high,u,h.priceY0,h.priceY1),y=ii(_.low,u,h.priceY0,h.priceY1),M=_.close>=_.open,R=M?a.wickBull:a.wickBear,U=M?a.candleBull:a.candleBear;e.glow&&(t.shadowBlur=10,t.shadowColor=U),t.strokeStyle=R,t.lineWidth=mw,t.beginPath(),t.moveTo(Math.round(D)+.5,I),t.lineTo(Math.round(D)+.5,y),t.stroke(),t.fillStyle=U;const O=Math.min(T,E),Y=Math.max(1,Math.abs(E-T)),K=Math.round(D-f/2),$=Math.round(O),Z=Math.round(Y);if(t.fillRect(K,$,f,Z),e.glow&&(t.shadowBlur=4,t.fillRect(K,$,f,Z)),t.shadowBlur=0,e.showVolume&&u.maxVol>0){const V=Math.round(_.volume/u.maxVol*(h.volumeY1-h.volumeY0));V>0&&(t.fillStyle=M?a.volumeBull:a.volumeBear,t.fillRect(Math.round(D-f/2),h.volumeY1-V,f,V))}}if((g=e.overlays)!=null&&g.length){const b={above:0,below:0},_=e.overlays.filter(T=>T.kind!=="hline"&&!!T.label).length,D=_?14+14*_+12:8;for(const T of e.overlays)T.kind==="hline"?Mw(t,T,s,u,h,a,l,b,D):yw(t,T,c,u,h,e.slotW)}(v=e.markers)!=null&&v.length&&Rw(t,a,e.markers,e.candles,c,u,h,e.slotW),Pw(t,a,u,h,s,l),l||(Dw(t,a,e.candles,c,e.slotW,r),Aw(t,a,e.candles,s,r)),(p=e.overlays)!=null&&p.length&&bw(t,a,e.overlays,h),e.hover&&(Lw(t,a,e.candles,c,u,h,e.slotW,e.hover,s),ww(t,a,e.candles,c,e.slotW,e.hover,h,((d=e.overlays)==null?void 0:d.length)??0),(x=e.markers)!=null&&x.length&&Tw(t,a,e.markers,e.candles,c,u,h,e.slotW,e.hover,s)),t.restore()}function yw(n,e,t,i,s,r){var a;const o=t.firstIdx+t.count;if(n.save(),n.beginPath(),n.rect(ui,s.priceY0,999999,s.priceY1-s.priceY0),n.clip(),e.kind==="line")_a(n,e.data,t.firstIdx,o,r,i,s,e.color,e.lineWidth??1,e.dashed===!0);else if(e.kind==="band"){const l=Cm(e.color,e.fillAlpha??.08);Sw(n,e.upper,e.lower,t.firstIdx,o,r,i,s,l),_a(n,e.upper,t.firstIdx,o,r,i,s,e.color,1,!1),_a(n,e.lower,t.firstIdx,o,r,i,s,e.color,1,!1),(a=e.middle)!=null&&a.length&&_a(n,e.middle,t.firstIdx,o,r,i,s,e.color,1,e.middleDashed!==!1)}n.restore()}function Mw(n,e,t,i,s,r,o,a={above:0,below:0},l=8){const c=ii(e.price,i,s.priceY0,s.priceY1),u=c<s.priceY0-.5,h=c>s.priceY1+.5,f=u||h,m=f?u?a.above++:a.below++:0,g=f?u?s.priceY0+l+m*20:s.priceY1-8-m*20:c,v=o?th:Ss,p=Math.round(g)+.5;n.save(),f||(n.strokeStyle=e.color,n.lineWidth=e.lineWidth??1,n.setLineDash(e.dashed===!1?[]:[4,3]),n.beginPath(),n.moveTo(ui,p),n.lineTo(t-v,p),n.stroke(),n.setLineDash([]));let d=e.label??xs(e.price);if(f&&d!==""&&(d=(u?"↑ ":"↓ ")+d),d!==""){n.font=Ji,n.textBaseline="middle",n.textAlign="left";const x=n.measureText(d).width,b=4,_=2,D=ui+2;n.fillStyle=e.color,f&&(n.globalAlpha=.85),n.fillRect(D,g-7-_,x+b*2,14+_*2),n.globalAlpha=1,n.fillStyle=r.bg&&!r.bg.startsWith("rgba(0,0,0,0)")?r.bg:"#0d1520",n.fillText(d,D+b,g)}n.restore()}function _a(n,e,t,i,s,r,o,a,l,c){if(!e||!e.length)return;n.strokeStyle=a,n.lineWidth=l,n.setLineDash(c?[4,3]:[]),n.beginPath();let u=!1;for(let h=t;h<i;h++){const f=e[h];if(typeof f!="number"||!isFinite(f)){u&&(n.stroke(),n.beginPath(),u=!1);continue}const m=ws(h,t,s),g=ii(f,r,o.priceY0,o.priceY1);u?n.lineTo(m,g):(n.moveTo(m,g),u=!0)}u&&n.stroke(),n.setLineDash([])}function Sw(n,e,t,i,s,r,o,a,l){if(!(e!=null&&e.length)||!(t!=null&&t.length))return;n.fillStyle=l;let c=!1,u=-1;for(let h=i;h<=s;h++){const f=e[h],m=t[h],g=h<s&&typeof f=="number"&&typeof m=="number"&&isFinite(f)&&isFinite(m);if(g&&!c&&(u=h,c=!0),!g&&c||h===s&&c){const v=g?h+1:h;n.beginPath();for(let p=u;p<v;p++){const d=ws(p,i,r),x=ii(e[p],o,a.priceY0,a.priceY1);p===u?n.moveTo(d,x):n.lineTo(d,x)}for(let p=v-1;p>=u;p--){const d=ws(p,i,r),x=ii(t[p],o,a.priceY0,a.priceY1);n.lineTo(d,x)}n.closePath(),n.fill(),c=!1}}}function Cm(n,e){const t=Math.max(0,Math.min(1,e));if(n.startsWith("#")&&n.length===7){const i=parseInt(n.slice(1,3),16),s=parseInt(n.slice(3,5),16),r=parseInt(n.slice(5,7),16);return`rgba(${i},${s},${r},${t})`}return n.startsWith("rgba")?n.replace(/[\d.]+\)$/,`${t})`):n.startsWith("rgb(")?n.replace(/^rgb\(/,"rgba(").replace(/\)$/,`,${t})`):n}function bw(n,e,t,i){const s=t.filter(v=>v.kind!=="hline"&&!!v.label);if(!s.length)return;n.save(),n.font=Ji;const r=8,o=5,a=12,l=6,c=14;let u=0;for(const v of s){const p=n.measureText(v.label).width;p>u&&(u=p)}const h=r*2+a+l+u,f=o*2+c*s.length,m=ui+4,g=i.priceY0+4;n.fillStyle=e.panelBg,n.fillRect(m,g,h,f),n.textBaseline="middle",n.textAlign="left";for(let v=0;v<s.length;v++){const p=s[v],d=g+o+c*(v+.5),x=m+r;p.kind==="line"?(n.strokeStyle=p.color,n.lineWidth=p.lineWidth??1,n.setLineDash(p.dashed?[3,3]:[]),n.beginPath(),n.moveTo(x,d),n.lineTo(x+a,d),n.stroke(),n.setLineDash([])):p.kind==="band"&&(n.fillStyle=Cm(p.color,p.fillAlpha??.2),n.fillRect(x,d-4,a,8),n.strokeStyle=p.color,n.lineWidth=1,n.strokeRect(x+.5,d-4+.5,a-1,7)),n.fillStyle=e.text,n.fillText(p.label,x+a+l,d)}n.restore()}function ww(n,e,t,i,s,r,o,a){const l=Math.floor((r.x-ui)/s),c=i.firstIdx+l;if(c<0||c>=t.length)return;const u=t[c];if(!u)return;const h=u.close-u.open,f=u.open!==0?h/u.open*100:0,m=h>=0?"+":"",g=[["O",xs(u.open),void 0],["H",xs(u.high),void 0],["L",xs(u.low),void 0],["C",xs(u.close),void 0],["V",Ew(u.volume),void 0],["",`${m}${f.toFixed(2)}%`,h>=0?e.candleBull:e.candleBear]];n.save(),n.font=Ji,n.textBaseline="middle",n.textAlign="left";const v=8,p=4,d=14;let x=v;for(const[T,E]of g){const I=T?`${T} ${E}`:E,y=n.measureText(I).width+12;x+=y}x+=v-12;const b=o.priceY0+4+(a>0?p*2+14*a+4:0),_=ui+4;n.fillStyle=e.panelBg,n.fillRect(_,b,x,d+p*2);let D=_+v;for(let T=0;T<g.length;T++){const[E,I,y]=g[T];n.fillStyle=e.text,E&&(n.globalAlpha=.6,n.fillText(E+" ",D,b+p+d/2),n.globalAlpha=1,D+=n.measureText(E+" ").width),y&&(n.fillStyle=y),n.fillText(I,D,b+p+d/2),D+=n.measureText(I).width+12}n.restore()}function Ew(n){return!isFinite(n)||n<=0?"0":n>=1e9?(n/1e9).toFixed(2)+"B":n>=1e6?(n/1e6).toFixed(2)+"M":n>=1e3?(n/1e3).toFixed(1)+"K":Math.round(n).toString()}function Tw(n,e,t,i,s,r,o,a,l,c){if(!i.length)return;const u=i.length>1?i[1].start-i[0].start:6e4,h=Math.max(1,u*.5),f=Math.min(i.length,s.firstIdx+s.count),m=9;let g=null;for(const I of t){let y=0,M=i.length-1,R=-1;for(;y<=M;){const Y=y+M>>1,K=i[Y].start-I.timestamp;if(Math.abs(K)<=h){R=Y;break}K<0?y=Y+1:M=Y-1}if(R<0||R<s.firstIdx||R>=f)continue;const U=ws(R,s.firstIdx,a),O=ii(I.price,r,o.priceY0,o.priceY1);if(Math.abs(l.x-U)<=m&&Math.abs(l.y-O)<=m){g={m:I,x:U,y:O};break}}if(!g)return;const v=nh(g.m.timestamp),p=[`${g.m.kind==="entry"?"▲ ENTRY":"▼ EXIT"}`,`${v}`,`@ ${xs(g.m.price)}`];g.m.label&&p.push(g.m.label),n.save(),n.font=Ji,n.textBaseline="top",n.textAlign="left";const d=6,x=14;let b=0;for(const I of p){const y=n.measureText(I).width;y>b&&(b=y)}const _=b+d*2,D=p.length*x+d*2;let T=g.x+12;T+_>c-Ss&&(T=g.x-12-_);let E=g.y-D/2;E<o.priceY0&&(E=o.priceY0),E+D>o.priceY1&&(E=o.priceY1-D),n.fillStyle=e.panelBgSolid,n.strokeStyle=g.m.kind==="entry"?e.markerEntry:e.markerExit,n.lineWidth=1,n.fillRect(T,E,_,D),n.strokeRect(T+.5,E+.5,_-1,D-1);for(let I=0;I<p.length;I++){const y=p[I];n.fillStyle=I===0?g.m.kind==="entry"?e.markerEntry:e.markerExit:e.text,n.fillText(y,T+d,E+d+I*x)}n.restore()}function Aw(n,e,t,i,s){if(t.length<2)return;const r=t[1].start-t[0].start,o=Cw(r);if(!o)return;n.save(),n.font=Ji,n.textBaseline="top",n.textAlign="right";const a=6,l=3,c=n.measureText(o).width,u=i-Ss-a,h=s-eh+4;n.fillStyle=e.accent,n.fillRect(u-c-a,h-l,c+a*2,14+l*2),n.fillStyle=e.bg.startsWith("rgba(0,0,0,0)")?"#0d1520":e.bg,n.fillText(o,u,h),n.restore()}function Cw(n){if(n<=0||!isFinite(n))return"";const e=1e3,t=60*e,i=60*t,s=24*i,r=7*s;return n>=r&&n%r===0?n/r+"W":n>=s&&n%s===0?n/s+"D":n>=i&&n%i===0?n/i+"h":n>=t&&n%t===0?n/t+"m":n>=e&&n%e===0?n/e+"s":Math.round(n/t)+"m"}function Rw(n,e,t,i,s,r,o,a){if(!i.length)return;const l=i.length>1?i[1].start-i[0].start:6e4,c=Math.max(1,l*.5),u=Math.min(i.length,s.firstIdx+s.count),h=m=>{let g=0,v=i.length-1;for(;g<=v;){const p=g+v>>1,d=i[p].start-m;if(Math.abs(d)<=c)return p;d<0?g=p+1:v=p-1}return-1},f=7;for(const m of t){const g=h(m.timestamp);if(g<0||g<s.firstIdx||g>=u)continue;const v=ws(g,s.firstIdx,a),p=ii(m.price,r,o.priceY0,o.priceY1);if(p<o.priceY0||p>o.priceY1)continue;const d=m.color??(m.kind==="entry"?e.markerEntry:e.markerExit);n.fillStyle=d,n.strokeStyle=e.panelBgSolid,n.lineWidth=1,n.beginPath(),m.kind==="entry"?(n.moveTo(v,p-f),n.lineTo(v-f,p+f-1),n.lineTo(v+f,p+f-1)):(n.moveTo(v,p+f),n.lineTo(v-f,p-f+1),n.lineTo(v+f,p-f+1)),n.closePath(),n.fill(),n.stroke()}}function Pw(n,e,t,i,s,r=!1){const o=t.max-t.min;if(o<=0)return;const a=i.priceY1-i.priceY0,l=r?Math.max(2,Math.min(4,Math.round(a/36))):6,c=xw(o,l),u=Math.ceil(t.min/c)*c,h=r?th:Ss;n.font=r?dw:Ji,n.fillStyle=e.text,n.strokeStyle=e.gridline,n.textBaseline="middle",n.textAlign="left",n.lineWidth=1,n.globalAlpha=.7;for(let f=u;f<=t.max;f+=c){const m=ii(f,t,i.priceY0,i.priceY1);m<i.priceY0||m>i.priceY1||(n.beginPath(),n.moveTo(ui,Math.round(m)+.5),n.lineTo(s-h,Math.round(m)+.5),n.stroke(),n.fillText(xs(f),s-h+3,m))}n.globalAlpha=1}function Dw(n,e,t,i,s,r){if(i.count<=0||!t.length)return;const a=Math.max(1,Math.floor(i.count/6));n.font=Ji,n.fillStyle=e.text,n.textBaseline="top",n.textAlign="center",n.globalAlpha=.7;const l=Math.min(t.length,i.firstIdx+i.count);for(let c=i.firstIdx;c<l;c+=a){const u=t[c];if(!u)continue;const h=ws(c,i.firstIdx,s);n.fillText(nh(u.start),h,r-eh+4)}n.globalAlpha=1}function Lw(n,e,t,i,s,r,o,a,l){const c=Math.floor((a.x-ui)/o),u=Math.max(0,Math.min(t.length-1,i.firstIdx+c)),h=t[u];if(!h)return;const f=ws(u,i.firstIdx,o);n.save(),n.strokeStyle=e.accent,n.lineWidth=1,n.setLineDash([3,3]),n.globalAlpha=.6,n.beginPath(),n.moveTo(Math.round(f)+.5,r.priceY0),n.lineTo(Math.round(f)+.5,r.volumeY1||r.priceY1),n.stroke();const m=Math.max(r.priceY0,Math.min(r.priceY1,a.y));n.beginPath(),n.moveTo(ui,Math.round(m)+.5),n.lineTo(l-Ss,Math.round(m)+.5),n.stroke(),n.setLineDash([]),n.globalAlpha=1;const g=s.max-s.min;if(g>0){const d=s.max-(m-r.priceY0)/(r.priceY1-r.priceY0)*g,x=xs(d);n.font=Ji,n.textBaseline="middle",n.textAlign="left";const b=n.measureText(x).width,_=4,D=2;n.fillStyle=e.accent,n.fillRect(l-Ss+2,m-7-D,b+_*2,14+D*2),n.fillStyle=e.bg.startsWith("rgba(0,0,0,0)")?"#0d1520":e.bg,n.fillText(x,l-Ss+2+_,m)}n.font=Ji,n.textBaseline="top",n.textAlign="center";const v=nh(h.start),p=n.measureText(v).width;n.fillStyle=e.accent,n.fillRect(f-p/2-4,r.volumeY1+2,p+8,14),n.fillStyle=e.bg.startsWith("rgba(0,0,0,0)")?"#0d1520":e.bg,n.fillText(v,f,r.volumeY1+4),n.restore()}const fc=.25,dc=6,nd=8;function Rm(n){const e=ol();return e.run(()=>{const t=Ce(0),i=Ce(0),s=Ce(0),r=Ce(1),o=Ce(null),a=nt(()=>Math.max(1,n.slotW()*r.value));je([n.theme,n.slotW,n.showVolume,n.volumeFraction,()=>{var I;return(I=n.compact)==null?void 0:I.call(n)},()=>n.candles(),()=>{var I;return(I=n.overlays)==null?void 0:I.call(n)},()=>{var I;return(I=n.markers)==null?void 0:I.call(n)}],()=>n.host.redraw(),{deep:!1}),je(()=>{var I;return(I=n.colors)==null?void 0:I.call(n)},()=>n.host.redraw(),{deep:!0}),je(s,()=>n.host.redraw()),je(r,()=>n.host.redraw()),je(o,()=>n.host.redraw()),je(a,()=>n.host.redraw());function l(I,y){t.value=I,i.value=y}function c(I){var O;const y=a.value;if(y<=0)return 0;const M=((O=n.candles())==null?void 0:O.length)??0,R=Math.max(1,Math.floor((t.value||1)/y)),U=Math.max(0,M-R);return Math.max(0,Math.min(I,U*y))}function u(I,y,M,R){if(I!==0||M&&y!==0){const K=I!==0?I:y;s.value=c(s.value+K);return}if(y===0)return;const U=n.candles(),O=a.value,Y=Math.exp(-y*.0015);if(R>=0&&O>0&&(U!=null&&U.length)){const K=Math.max(1,Math.floor((t.value||1)/O)),Z=Math.max(0,U.length-K-Math.floor(s.value/O))+(R-nd)/O,V=Math.max(fc,Math.min(dc,r.value*Y));r.value=V;const se=n.slotW()*V,B=Math.max(1,Math.floor((t.value||1)/se)),j=Z-(R-nd)/se,W=Math.max(0,U.length-B-j);s.value=c(W*se)}else r.value=Math.max(fc,Math.min(dc,r.value*Y))}let h=!1,f=0,m=0;function g(I){h=!0,f=I,m=s.value,o.value=null}function v(I){return h?(s.value=c(m+(I-f)),!0):!1}function p(){h=!1}const d=()=>h;function x(I,y){h||(o.value=I<0||y<0?null:{x:I,y})}function b(){o.value=null}function _(I){r.value=Math.max(fc,Math.min(dc,r.value*Math.exp(I*.18))),s.value=c(s.value)}function D(I){const y=a.value,M=I.shiftKey?20:3;switch(I.key){case"ArrowLeft":I.preventDefault(),s.value=c(s.value+y*M);break;case"ArrowRight":I.preventDefault(),s.value=c(s.value-y*M);break;case"ArrowUp":I.preventDefault(),_(1);break;case"ArrowDown":I.preventDefault(),_(-1);break;case"Home":I.preventDefault(),s.value=c(Number.MAX_SAFE_INTEGER);break;case"End":I.preventDefault(),s.value=0;break}}function T(I,{dpr:y,glow:M}){var R,U,O,Y;Am(I,{candles:n.candles(),slotW:a.value,scrollX:s.value,theme:n.theme(),glow:M,showVolume:n.showVolume(),volumeFraction:n.volumeFraction(),hover:o.value,overlays:(R=n.overlays)==null?void 0:R.call(n),markers:(U=n.markers)==null?void 0:U.call(n),compact:(O=n.compact)==null?void 0:O.call(n),colors:(Y=n.colors)==null?void 0:Y.call(n),dpr:y})}function E(){e.stop()}return{canvasW:t,canvasH:i,scrollX:s,zoomLevel:r,hover:o,effectiveSlotW:a,setViewport:l,clampScroll:c,wheel:u,panStart:g,panMove:v,panEnd:p,panning:d,hoverAt:x,leave:b,keyDown:D,applyZoom:_,paint:T,dispose:E}})}const Iw=hi({__name:"CathodeCandle",props:{candles:{},theme:{default:"none"},curvature:{default:25},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},showVolume:{type:Boolean,default:!0},volumeFraction:{default:Tm},slotW:{default:8},overlays:{},markers:{},flat:{type:Boolean,default:!1},compact:{type:Boolean,default:!1},colors:{},magnify:{type:Boolean,default:!1}},setup(n){const e=n,t=Ce(null),i=Ce(null),s={...Zt},r=Rm({candles:()=>e.candles,theme:()=>e.theme,slotW:()=>e.slotW,showVolume:()=>e.showVolume,volumeFraction:()=>e.volumeFraction,overlays:()=>e.overlays,markers:()=>e.markers,compact:()=>e.compact,colors:()=>e.colors,host:{redraw:()=>v()}});let o=null,a=!1;function l(){if(o){try{o.forceContextLoss()}catch{}try{o.dispose()}catch{}o=null}}let c,u,h=1;const f=new ts({paint:(B,{dpr:j,glow:W})=>r.paint(B,{dpr:j,glow:W})});function m(){if(!(!i.value||!t.value)){if(e.flat){a=!0,g();return}try{o=new tr({canvas:i.value,antialias:!1,alpha:!0,preserveDrawingBuffer:!0})}catch{a=!0}if(!a&&!o.getContext()&&(o.dispose(),o=null,a=!0),a){g();return}o.setPixelRatio(1),o.setClearColor(0,0),c=new nr,u=new er(-1,1,1,-1,0,1),c.add(new Lt(new Wt(2,2),f.material)),g()}}function g(){if(!t.value||!o&&!a)return;const B=t.value.clientWidth,j=t.value.clientHeight;!B||!j||f.resize(B,j)&&(f.setScreenSize(B,j),h=f.dpr,r.setViewport(B,j),o?(o.setPixelRatio(h),o.setSize(B,j)):i.value&&(i.value.width=Math.round(B*h),i.value.height=Math.round(j*h),i.value.style.width=B+"px",i.value.style.height=j+"px"),v())}function v(){if(!f.canvas.width)return;if(a){if(!i.value)return;f.paintOnly(!1);const j=i.value.getContext("2d");j&&(j.clearRect(0,0,i.value.width,i.value.height),j.drawImage(f.canvas,0,0));return}if(!o)return;const B=e.theme==="paper";f.setLook({curvature:e.curvature,scanlines:e.scanlines&&!B,vignette:!B,magnify:e.magnify}),f.setLens(e.magnify?s:null),f.syncUniforms(),f.paint(e.glow),o.render(c,u)}je(()=>e.curvature,()=>v()),je(()=>e.scanlines,()=>v()),je(()=>e.glow,()=>v()),je(()=>e.magnify,B=>{B||(s.x=Zt.x,s.y=Zt.y),v()}),je(()=>e.flat,()=>{console.warn("[CathodeCandle] `flat` is mount-time only; remount the component (e.g. with :key) to switch pipelines.")});let p=null,d=null,x=0;const b=Hi("cathodeResetTick",Ce(0));je(b,()=>_());function _(){cancelAnimationFrame(x),x=requestAnimationFrame(g)}function D(B){B.preventDefault()}function T(){o==null||o.dispose(),o=null,a=!1,m()}function E(B){if(!i.value)return[-1,-1];const j=i.value.getBoundingClientRect();return[B.clientX-j.left,B.clientY-j.top]}function I(B){const[j]=E(B);r.wheel(B.deltaX,B.deltaY,B.shiftKey,j)}function y(B){B.button===0&&(r.panStart(B.clientX),t.value&&t.value.focus())}function M(B){r.keyDown(B)}function R(B){r.panMove(B.clientX)}function U(){r.panEnd()}function O(B){B.touches.length===1&&r.panStart(B.touches[0].clientX)}function Y(B){!r.panning()||B.touches.length!==1||(B.preventDefault(),r.panMove(B.touches[0].clientX))}function K(){r.panEnd()}function $(B){if(e.magnify&&i.value){const de=Go(B,i.value);s.x=de.x,s.y=de.y,v()}const[j,W]=E(B);r.hoverAt(j,W)}function Z(){r.leave(),s.x=Zt.x,s.y=Zt.y,v()}wn(()=>{document.addEventListener("mousemove",R),document.addEventListener("mouseup",U),gn(()=>{var B;m(),i.value&&(i.value.addEventListener("webglcontextlost",D),i.value.addEventListener("webglcontextrestored",T)),t.value&&(p=new ResizeObserver(()=>g()),p.observe(t.value),d=new IntersectionObserver(j=>{j.some(W=>W.isIntersecting)&&_()}),d.observe(t.value)),window.addEventListener("resize",_),(B=window.visualViewport)==null||B.addEventListener("resize",_)})}),zn(()=>{var B,j,W;document.removeEventListener("mousemove",R),document.removeEventListener("mouseup",U),(B=i.value)==null||B.removeEventListener("webglcontextlost",D),(j=i.value)==null||j.removeEventListener("webglcontextrestored",T),p==null||p.disconnect(),d==null||d.disconnect(),window.removeEventListener("resize",_),(W=window.visualViewport)==null||W.removeEventListener("resize",_),cancelAnimationFrame(x),l(),r.dispose(),f.dispose()});const V=nt(()=>Yr[e.theme]??Yr.none),se=nt(()=>({background:V.value.bg}));return(B,j)=>(Ze(),pt("div",{ref_key:"wrapEl",ref:t,class:"cathode-candle-wrap",style:Bn(se.value),tabindex:"0",onKeydown:M},[Ie("canvas",{ref_key:"canvasEl",ref:i,class:"cathode-candle-canvas",onWheel:Gs(I,["prevent"]),onMousedown:y,onMousemove:$,onMouseleave:Z,onTouchstartPassive:O,onTouchmove:Y,onTouchend:K,onTouchcancel:K},null,544)],36))}}),id=fi(Iw,[["__scopeId","data-v-f2099684"]]),Uw=["disabled"],Fw=hi({__name:"CathodeTerminal",props:{entries:{},theme:{default:"none"},curvature:{default:25},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},showTimestamps:{type:Boolean,default:!0},formatTs:{},wordWrap:{type:Boolean,default:!0},autoscroll:{type:Boolean,default:!0},maxLines:{default:0},prompt:{default:"→ "},disabled:{type:Boolean,default:!1},busy:{type:Boolean,default:!1},historyLimit:{default:100},magnify:{type:Boolean,default:!1}},emits:["submit"],setup(n,{expose:e,emit:t}){const i=n,s=t,r=Ce(null),o=Ce(null),a=Ce(""),l=Ce([]),c=Ce(-1);let u="";function h(D){D.trim()&&(l.value.length&&l.value[l.value.length-1]===D||(l.value.push(D),l.value.length>i.historyLimit&&l.value.splice(0,l.value.length-i.historyLimit)))}function f(D){if(!i.disabled){if(D.key==="Enter"){D.preventDefault();const T=a.value;T.trim()&&h(T),c.value=-1,a.value="",s("submit",T);return}if(D.key==="ArrowUp"){if(!l.value.length)return;D.preventDefault(),c.value===-1?(u=a.value,c.value=l.value.length-1):c.value>0&&c.value--,a.value=l.value[c.value];return}if(D.key==="ArrowDown"){if(c.value===-1)return;D.preventDefault(),c.value<l.value.length-1?(c.value++,a.value=l.value[c.value]):(c.value=-1,a.value=u,u="");return}}}const m=Ce(!0);let g=null;function v(){g||(g=setInterval(()=>{m.value=!m.value},530))}function p(){g&&(clearInterval(g),g=null),m.value=!0}const d=nt(()=>{let D;return i.disabled?D=" ":i.busy?D="█":D=m.value?"█":" ",{level:"info",text:`${i.prompt}${a.value}${D}`}}),x=nt(()=>[...i.entries,d.value]);function b(){var D;i.disabled||(D=o.value)==null||D.focus()}je(()=>i.busy,(D,T)=>{T&&!D&&!i.disabled&&gn(()=>{var E;return(E=o.value)==null?void 0:E.focus()})});function _(){var D;(D=o.value)==null||D.focus()}return e({focus:_}),wn(()=>{v(),i.disabled||requestAnimationFrame(()=>{var D;return(D=o.value)==null?void 0:D.focus()})}),zn(()=>{p()}),(D,T)=>(Ze(),pt("div",{ref_key:"wrapEl",ref:r,class:"cathode-terminal-wrap",onClick:b},[Rt(Su,{entries:x.value,theme:n.theme,curvature:n.curvature,scanlines:n.scanlines,glow:n.glow,magnify:n.magnify,"show-timestamps":n.showTimestamps,"format-ts":n.formatTs,"word-wrap":n.wordWrap,autoscroll:n.autoscroll,"max-lines":n.maxLines},null,8,["entries","theme","curvature","scanlines","glow","magnify","show-timestamps","format-ts","word-wrap","autoscroll","max-lines"]),Ht(Ie("input",{ref_key:"inputEl",ref:o,"onUpdate:modelValue":T[0]||(T[0]=E=>a.value=E),disabled:n.disabled||n.busy,class:"cathode-terminal-input-hidden",spellcheck:"false",autocomplete:"off",autocorrect:"off",autocapitalize:"off",type:"text","data-testid":"ct-input",onKeydown:f},null,40,Uw),[[Ip,a.value]])],512))}}),sd=fi(Fw,[["__scopeId","data-v-a2b39934"]]),ih=Ce(0),bu=28;let wu=10,Ja="cathode.layout",Qa=!1;const sn=Ce({});function Nw(n,e="cathode.layout"){if(!Qa){Qa=!0,Ja=e;try{const t=localStorage.getItem(Ja);if(t){sn.value=JSON.parse(t),rd();return}}catch{}sn.value={...n},rd()}}function rd(){let n=10;for(const e of Object.values(sn.value))typeof(e==null?void 0:e.zIndex)=="number"&&e.zIndex>n&&(n=e.zIndex);wu=n}function ir(){localStorage.setItem(Ja,JSON.stringify(sn.value))}function Ow(n){Qa=!1,localStorage.removeItem(Ja),sn.value={...n},ir(),Qa=!0,ih.value++}function Pm(n){wu++,sn.value[n]&&(sn.value[n].zIndex=wu)}function Bw(n,e){sn.value[n].visible=e,ir()}function kw(n,e){sn.value[n].minimized=e,e&&(sn.value[n].maximized=!1),ir()}function zw(n,e){sn.value[n].maximized=e,e&&(sn.value[n].minimized=!1,Pm(n)),ir()}function Hw(n,e,t){sn.value[n].x=Math.round(e),sn.value[n].y=Math.round(t),ir()}function Vw(n,e,t){sn.value[n].w=Math.round(e),sn.value[n].h=Math.round(t),ir()}function Dm(){return{containers:sn,TITLEBAR_H:bu,load:Nw,save:ir,reset:Ow,bringToFront:Pm,setVisible:Bw,setMinimized:kw,setMaximized:zw,updatePos:Hw,updateSize:Vw}}const Gw={class:"ws-toolbar"},Ww={key:0,class:"ws-restore-menu"},Xw={key:0,class:"ws-restore-empty"},Yw=["onClick"],$w=hi({__name:"CathodeWorkspace",props:{storageKey:{},initialLayout:{},containerTitles:{}},setup(n){const e=n,{containers:t,load:i,reset:s,setVisible:r}=Dm(),o=Ce(null);bc("cathodeWorkspace",o),bc("cathodeResetTick",ih),wn(()=>{if(!o.value)return;const{clientWidth:p,clientHeight:d}=o.value,x=e.initialLayout??{};i(x,e.storageKey??"cathode.layout");const b=Object.keys(t.value)[0];b&&a(b)});function a(p){var x;document.querySelectorAll(".cc").forEach(b=>b.classList.remove("cc-focused"));const d=(x=o.value)==null?void 0:x.querySelector(`#cc-${p}`);d&&d.classList.add("cc-focused")}function l(){!o.value||!e.initialLayout||s(e.initialLayout)}function c(p){const d=p.target.closest(".cc");d&&(document.querySelectorAll(".cc").forEach(x=>x.classList.remove("cc-focused")),d.classList.add("cc-focused"))}const u=Ce(!1),h=()=>Object.entries(t.value).filter(([,p])=>!p.visible).map(([p])=>p);function f(p){r(p,!0),u.value=!1}function m(p){if(!u.value)return;const d=p.target;!d.closest(".ws-restore-menu")&&!d.closest(".ws-btn-restore")&&(u.value=!1)}function g(p){p.key==="Escape"&&(u.value=!1)}wn(()=>{document.addEventListener("click",m),document.addEventListener("keydown",g)}),zn(()=>{document.removeEventListener("click",m),document.removeEventListener("keydown",g)});function v(p){var d;return((d=e.containerTitles)==null?void 0:d[p])??p}return(p,d)=>(Ze(),pt("div",{ref_key:"workspaceEl",ref:o,class:"cathode-workspace",onMousedown:c},[Ec(p.$slots,"default",{},void 0),Ec(p.$slots,"overlay",{},void 0),Ie("div",Gw,[n.initialLayout?(Ze(),pt("button",{key:0,class:"ws-btn",title:"Reset all panels to default layout",onClick:l}," ↺ Reset Layout ")):Gt("",!0),d[1]||(d[1]=Ie("div",{class:"ws-sep"},null,-1)),Ie("button",{class:"ws-btn ws-btn-restore",title:"Restore a closed panel",onClick:d[0]||(d[0]=x=>u.value=!u.value)}," ⊞ Restore Panel ")]),Rt(zv,{name:"menu"},{default:ks(()=>[u.value?(Ze(),pt("div",Ww,[d[3]||(d[3]=Ie("div",{class:"ws-restore-title"},"Closed Panels",-1)),h().length?Gt("",!0):(Ze(),pt("div",Xw," No closed panels ")),(Ze(!0),pt(hn,null,qg(h(),x=>(Ze(),pt("div",{key:x,class:"ws-restore-item",onClick:b=>f(x)},[d[2]||(d[2]=Ie("span",{class:"ws-restore-icon"},"⊞",-1)),Dt(" "+cn(v(x)),1)],8,Yw))),128))])):Gt("",!0)]),_:1})],544))}}),qw=fi($w,[["__scopeId","data-v-5838d04b"]]),Kw=["id"],jw={class:"cc-title"},Zw={key:0,class:"cc-size-badge"},Jw={class:"cc-controls"},Qw=["title"],eE={class:"cc-body"},tE=200,nE=80,od=60,iE=hi({__name:"CathodeContainer",props:{id:{},title:{},curvature:{},canvas:{type:Boolean}},setup(n){const e=n,{containers:t,bringToFront:i,setVisible:s,setMinimized:r,setMaximized:o,updatePos:a,updateSize:l}=Dm(),c=Hi("cathodeWorkspace",Ce(null)),u=nt(()=>t.value[e.id]),h=nt(()=>{const B=u.value,j=e.curvature??0;if(!B)return{};const W={"--curvature":Math.abs(j)};return B.maximized?{...W,left:"0px",top:"0px",width:"100%",height:"100%",zIndex:B.zIndex}:{...W,left:B.x+"px",top:B.y+"px",width:B.w+"px",height:B.minimized?bu+"px":B.h+"px",zIndex:B.zIndex,display:B.visible?"flex":"none"}});let f=!1,m=0,g=0;function v(B){var de;if(B.target.closest(".cc-btn")||u.value.maximized)return;i(e.id),f=!0;const j=(de=c.value)==null?void 0:de.querySelector(`#cc-${e.id}`);if(!j)return;const W=j.getBoundingClientRect();m=B.clientX-W.left,g=B.clientY-W.top,document.addEventListener("mousemove",p),document.addEventListener("mouseup",d),B.preventDefault()}function p(B){var ve;if(!f||!c.value)return;const j=c.value.getBoundingClientRect(),W=((ve=u.value)==null?void 0:ve.w)??300;let de=B.clientX-j.left-m,ne=B.clientY-j.top-g;de=Math.max(od-W,Math.min(j.width-od,de)),ne=Math.max(0,Math.min(j.height-bu,ne)),a(e.id,de,ne)}function d(){f=!1,document.removeEventListener("mousemove",p),document.removeEventListener("mouseup",d)}let x=!1,b=0,_=0,D=0,T=0;const E=Ce("");function I(B){u.value.maximized||(i(e.id),x=!0,b=B.clientX,_=B.clientY,D=u.value.w,T=u.value.h,document.addEventListener("mousemove",y),document.addEventListener("mouseup",M),B.preventDefault(),B.stopPropagation())}function y(B){if(!x)return;const j=Math.max(tE,D+(B.clientX-b)),W=Math.max(nE,T+(B.clientY-_));l(e.id,j,W),E.value=`${Math.round(j)}×${Math.round(W)}`}function M(){x=!1,E.value="",document.removeEventListener("mousemove",y),document.removeEventListener("mouseup",M),R.value++}const R=Ce(0);je(ih,()=>{R.value++}),zn(()=>{var B;document.removeEventListener("mousemove",p),document.removeEventListener("mouseup",d),document.removeEventListener("mousemove",y),document.removeEventListener("mouseup",M),(B=U.value)==null||B.removeEventListener("scroll",Y),K()});const U=Ce(null);function O(B){if(e.canvas)return[];const j=B.children[0];return j?Array.from(j.children):[]}function Y(){const B=U.value,j=e.curvature??0;if(!B)return;const W=O(B);if(!W.length)return;const de=B.clientHeight,ne=de/2,ve=j*.0038;W.forEach(Se=>{if(!Se.dataset.origFs){const ge=getComputedStyle(Se);Se.dataset.origFs=ge.fontSize,Se.dataset.origLh=ge.lineHeight}if(j===0){Se.style.fontSize="",Se.style.lineHeight="";return}const Me=Se.getBoundingClientRect(),Be=B.getBoundingClientRect(),ze=Me.top-Be.top+Me.height/2,We=Math.min(1,Math.abs(ze-ne)/(de/2)),be=1+ve*Math.cos(We*Math.PI/2),P=parseFloat(Se.dataset.origFs),N=Se.dataset.origLh,A=N==="normal"?P*1.4:parseFloat(N);isNaN(P)||(Se.style.fontSize=`${(P*be).toFixed(2)}px`),isNaN(A)||(Se.style.lineHeight=`${(A*be).toFixed(2)}px`)})}function K(){const B=U.value;B&&O(B).forEach(j=>{j.style.fontSize="",j.style.lineHeight="",delete j.dataset.origFs,delete j.dataset.origLh})}je(()=>e.curvature,B=>{(B??0)===0?K():Y()}),wn(()=>{var B;(B=U.value)==null||B.addEventListener("scroll",Y,{passive:!0}),gn(Y)});function $(){r(e.id,!u.value.minimized),gn(()=>{R.value++})}function Z(){o(e.id,!u.value.maximized),gn(()=>{R.value++})}function V(){s(e.id,!1)}function se(){i(e.id)}return(B,j)=>u.value&&u.value.visible?(Ze(),pt("div",{key:0,id:`cc-${n.id}`,class:Vt(["cc",{"cc-minimized":u.value.minimized,"cc-maximized":u.value.maximized,"cc-has-canvas":n.canvas}]),style:Bn(h.value),onMousedown:se},[Ie("div",{class:"cc-titlebar",onMousedown:v},[j[0]||(j[0]=Ie("span",{class:"cc-status-dot"},null,-1)),Ie("span",jw,cn(n.title),1),E.value?(Ze(),pt("span",Zw,cn(E.value),1)):Gt("",!0),Ie("div",Jw,[Ie("button",{class:"cc-btn",title:"Minimize",onClick:Gs($,["stop"])},"─"),Ie("button",{class:"cc-btn cc-btn-max",title:u.value.maximized?"Restore":"Maximize",onClick:Gs(Z,["stop"])},cn(u.value.maximized?"⤡":"⤢"),9,Qw),Ie("button",{class:"cc-btn cc-btn-close",title:"Close",onClick:Gs(V,["stop"])},"✕")])],32),Ht(Ie("div",eE,[Ie("div",{ref_key:"bodyEl",ref:U,class:"cc-screen",onScroll:Y},[Ec(B.$slots,"default",{resizeKey:R.value},void 0),j[1]||(j[1]=Ie("div",{class:"cc-shine"},null,-1))],544)],512),[[ds,!u.value.minimized]]),!u.value.minimized&&!u.value.maximized?(Ze(),pt("div",{key:0,class:"cc-resize",onMousedown:Gs(I,["stop"])},null,32)):Gt("",!0)],46,Kw)):Gt("",!0)}}),xa=fi(iE,[["__scopeId","data-v-ca0af4ca"]]),sE=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,rE=`
  uniform sampler2D uTex;
  uniform float     uStrength;
  uniform float     uScanlines;
  uniform float     uVignette;

  varying vec2 vUv;

  vec2 barrel(vec2 uv) {
    // Signed bend: magnitude from |strength|, direction applied after.
    // CONVEX (+): classic barrel — corners sample past the texture → bezel.
    // CONCAVE (−): the full 0.5.0 dish, plus a fit-to-content rescale. The
    // raw inward map samples a shrunken region, so the texture's outer
    // margin (headers, edge columns) was never displayed at high strength.
    // Scaling the sampled field so the screen CORNERS land exactly on the
    // texture corners guarantees every content pixel is drawn; the sampled
    // range then overshoots [0,1] at the edge MIDPOINTS, which renders as
    // the classic pincushion silhouette — content pinching inward on each
    // side, corners touching, the header riding the bowed top edge.
    vec2  cc   = uv - 0.5;
    float as   = abs(uStrength);
    float dist = dot(cc, cc) * as;
    vec2  m    = cc + cc * (1.0 + dist) * dist * sign(uStrength);
    if (uStrength < 0.0) {
      float cd = 0.5 * as;                        // corner dist = |cc|²·as at (.5,.5)
      float cp = 0.5 * (1.0 + cd) * cd;           // corner inward pull
      m /= (1.0 - 2.0 * cp);                      // corners → exactly ±0.5
    }
    return vec2(0.5) + m;
  }

  void main() {
    vec2 uv = barrel(vUv);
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
    gl_FragColor = color;
  }
`,oE=100,aE=hi({__name:"CathodeLoader",props:{theme:{default:"none"},curvature:{default:25},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},label:{default:"BOOTING"}},setup(n){const e=n,t={none:{bg:"rgba(0,0,0,0)",text:"#33ff77",cursor:"#33ff77"},phosphor:{bg:"#060d06",text:"#33ff33",cursor:"#80ff80"},amber:{bg:"#0a0700",text:"#ffb000",cursor:"#ffd060"},paper:{bg:"rgba(0,0,0,0)",text:"#222222",cursor:"#158cba"}},i=Ce(null),s=Ce(null);let r=null,o=!1;function a(){if(r){try{r.forceContextLoss()}catch{}try{r.dispose()}catch{}r=null}}let l,c,u,h,f,m=null,g=0;function v(T){T-g>=oE&&(x(),g=T),m=requestAnimationFrame(v)}function p(){if(!i.value||!f)return;const T=i.value.clientWidth,E=i.value.clientHeight;T<=0||E<=0||f.width===T&&f.height===E||(f.width=T,f.height=E,r&&r.setSize(T,E,!1),s.value&&(s.value.width=T,s.value.height=E,s.value.style.width=T+"px",s.value.style.height=E+"px"))}function d(){if(!(f!=null&&f.width))return;const T=f.getContext("2d");if(!T)return;const E=f.width,I=f.height,y=t[e.theme]??t.none;T.clearRect(0,0,E,I),T.fillStyle=y.bg,T.fillRect(0,0,E,I);const M=Date.now(),R=(M/500|0)%2===0,U=(M/400|0)%4;T.font=`bold ${Math.max(14,Math.min(E,I)*.06)}px monospace`,T.textAlign="center",T.textBaseline="middle",T.fillStyle=y.text,e.glow&&(T.shadowColor=y.text,T.shadowBlur=14);const O=".".repeat(U).padEnd(3," "),Y=`${e.label}${O}`;if(T.fillText(Y,E/2,I/2),T.shadowBlur=0,R){const K=T.measureText(Y),$=T.measureText("M").width,Z=parseFloat(T.font),V=E/2+K.width/2+4,se=I/2-Z/2+2;T.fillStyle=y.cursor,e.glow&&(T.shadowColor=y.cursor,T.shadowBlur=12),T.fillRect(V,se,$*.7,Z*.95),T.shadowBlur=0}}function x(){if(!f)return;if(d(),o){if(!s.value)return;const E=s.value.getContext("2d");E&&E.drawImage(f,0,0);return}if(!r||!u||!h)return;const T=e.theme==="paper";u.uniforms.uStrength.value=Js(e.curvature),u.uniforms.uScanlines.value=e.scanlines&&!T?1:0,u.uniforms.uVignette.value=T?0:1,h.needsUpdate=!0,r.render(l,c)}function b(){if(!(!s.value||!i.value)){f=document.createElement("canvas");try{r=new tr({canvas:s.value,antialias:!1,alpha:!0})}catch{o=!0}if(!o&&!r.getContext()&&(r.dispose(),r=null,o=!0),o){p();return}r.setPixelRatio(1),r.setClearColor(0,0),l=new nr,c=new er(-1,1,1,-1,0,1),h=new Xi(f),h.minFilter=Jt,h.magFilter=Jt,u=new $n({uniforms:{uTex:{value:h},uStrength:{value:0},uScanlines:{value:1},uVignette:{value:1}},vertexShader:sE,fragmentShader:rE,transparent:!0}),l.add(new Lt(new Wt(2,2),u)),p()}}let _=null;wn(()=>{b(),x(),m=requestAnimationFrame(v),i.value&&(_=new ResizeObserver(()=>p()),_.observe(i.value))}),zn(()=>{m!==null&&cancelAnimationFrame(m),_==null||_.disconnect(),a(),h==null||h.dispose(),u==null||u.dispose()}),je(()=>[e.theme,e.curvature,e.scanlines,e.glow,e.label],()=>x());const D=nt(()=>({background:(t[e.theme]??t.none).bg}));return(T,E)=>(Ze(),pt("div",{ref_key:"wrapEl",ref:i,class:"cathode-loader-wrap",style:Bn(D.value)},[Ie("canvas",{ref_key:"canvasEl",ref:s,class:"cathode-loader-canvas"},null,512)],4))}}),Ii=fi(aE,[["__scopeId","data-v-d00e5f47"]]),Lm=22,Im=6;function sh(n){const e=Math.max(1,Math.floor(n.width/n.minCellW)),t=Math.floor(n.width/e),i=Math.round(t*n.cellAspect),s=Lm+i+Im;return{rects:Array.from({length:n.count},(o,a)=>({x:a%e*t,y:Math.floor(a/e)*s-n.scrollY,w:t,h:s})),rowH:s,totalH:Math.ceil(n.count/e)*s,cols:e}}function Eu(n,e,t){return e<0?-1:n.findIndex(i=>e>=i.x&&e<i.x+i.w&&t>=i.y&&t<i.y+i.h)}const Um=(n,e)=>Math.max(0,n-e);function lE(n,e,t,i,s){const r=t.candles[t.candles.length-1],o=`${i}x${s}@${e.dpr}|${t.candles.length}|${r?r.start+":"+r.close:0}|${e.theme}|${e.glow}|${e.showVolume}|${e.slotW}`,a=n.get(t.id);if(a&&a.key===o)return a.canvas;const l=(a==null?void 0:a.canvas)??document.createElement("canvas");l.width=Math.round(i*e.dpr),l.height=Math.round(s*e.dpr);const c=Math.max(1.5,Math.min(e.slotW,i/Math.max(1,t.candles.length))),u=i<260&&t.overlays?t.overlays.map(h=>({...h,label:""})):t.overlays;return Am(l,{candles:t.candles,slotW:c,scrollX:Math.max(0,t.candles.length*c-i),theme:e.theme,glow:e.glow,showVolume:e.showVolume,volumeFraction:e.volumeFraction,hover:null,overlays:u,compact:!0,colors:e.colors,dpr:e.dpr}),n.set(t.id,{canvas:l,key:o}),l}function Fm(n,e,t){if(!n.width)return;const i=n.getContext("2d");if(!i)return;const s=e.dpr,r={...Yr[e.theme]??Yr.none,...e.colors??{}};i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,n.width,n.height),r.bg&&r.bg!=="rgba(0,0,0,0)"&&(i.fillStyle=r.bg,i.fillRect(0,0,n.width,n.height)),i.setTransform(s,0,0,s,0,0);const{rects:o}=sh({count:e.cells.length,width:n.width/s,minCellW:e.minCellW,cellAspect:e.cellAspect,scrollY:e.scrollY}),a=Lm,l=Im;i.font="600 11px ui-monospace, SFMono-Regular, monospace",i.textBaseline="middle";for(let c=0;c<e.cells.length;c++){const u=e.cells[c],h=o[c];if(h.y+h.h<0||h.y>n.height/s)continue;const f=h.x+l/2,m=h.w-l;i.strokeStyle=u.open?r.candleBull:r.gridline,i.lineWidth=c===e.hoveredCell?2:1,i.strokeRect(f+.5,h.y+.5,m-1,h.h-l-1),i.save(),i.beginPath(),i.rect(f,h.y,m,a),i.clip();const g=h.y+a/2+1,v=u.note?i.measureText(u.note).width+(u.open?22:12):u.open?16:0,p=u.badge?i.measureText(u.badge).width+6:0,d=m-14-p-v;let x=u.title;if(i.measureText(x).width>d){for(;x.length>1&&i.measureText(x+"…").width>d;)x=x.slice(0,-1);x+="…"}let b=f+7;i.fillStyle=r.text,i.textAlign="left",i.fillText(x,b,g),b+=i.measureText(x).width+6,u.badge&&(i.fillStyle=r.accent,i.fillText(u.badge,b,g)),u.note&&(i.textAlign="right",i.fillStyle=u.noteColor||r.accent,i.fillText(u.note,f+m-(u.open?16:7),g),i.textAlign="left"),i.restore(),u.open&&(i.fillStyle=r.candleBull,i.beginPath(),i.arc(f+m-9,h.y+a/2+1,3,0,Math.PI*2),i.fill());const _=h.y+a,D=h.h-a-l;u.candles.length?i.drawImage(lE(t,e,u,m-2,D-1),f+1,_,m-2,D-1):(i.fillStyle=r.accent,i.textAlign="center",i.fillText("· · ·",f+m/2,_+D/2),i.textAlign="left")}}const cE=`
  varying vec2 vUv;
  void main() {
    vUv         = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,uE=hi({__name:"CathodeCandleGrid",props:{cells:{},theme:{default:"none"},curvature:{default:0},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},magnify:{type:Boolean,default:!1},showVolume:{type:Boolean,default:!0},volumeFraction:{default:.22},slotW:{default:3},colors:{},bendField:{type:Boolean,default:!0},minCellW:{default:210},cellAspect:{default:.6}},emits:["cell-click"],setup(n,{emit:e}){const t=n,i=e,s=Ce(null),r=Ce(null),o=Ce(-1),a=Ce(0),l={...Zt};let c=Math.min(typeof window<"u"&&window.devicePixelRatio||1,2),u=null,h=!1;function f(){if(u){try{u.forceContextLoss()}catch{}try{u.dispose()}catch{}u=null}}let m,g,v,p,d;const x=Ce(0),b=Ce(0),_=`
  uniform sampler2D uTex;
  uniform float     uStrength;
  uniform float     uScanlines;
  uniform float     uVignette;
  ${_m}

  varying vec2 vUv;

  vec2 barrel(vec2 uv) {
    // Signed bend + concave fit-to-content rescale — see CathodeGrid for the
    // full derivation (corners land exactly on texture corners; nothing crops).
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

  ${xm}

  void main() {
    vec2 lensUV = applyLens(vUv);
    vec2 uv     = barrel(lensUV);

    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
      gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
      return;
    }

    vec4 color = texture2D(uTex, uv);

    if (uScanlines > 0.5) {
      if (mod(gl_FragCoord.y, 2.0) < 1.0) color.rgb *= 0.87;
    }

    if (uVignette > 0.5) {
      vec2  vc   = uv - 0.5;
      float vign = 1.0 - dot(vc, vc) * 0.6;
      color.rgb  *= clamp(vign, 0.0, 1.0);
    }

    ${ym}

    gl_FragColor = color;
  }
`;function D(){if(!(!r.value||!s.value)){d=document.createElement("canvas");try{u=new tr({canvas:r.value,antialias:!1,alpha:!0,preserveDrawingBuffer:!0})}catch{h=!0}if(!h&&!u.getContext()&&(u.dispose(),u=null,h=!0),h){T();return}u.setPixelRatio(c),u.setClearColor(0,0),m=new nr,g=new er(-1,1,1,-1,0,1),p=new Xi(d),p.minFilter=Jt,p.magFilter=Jt,v=new $n({uniforms:{uTex:{value:p},uStrength:{value:0},uScanlines:{value:1},uVignette:{value:1},...Mm()},vertexShader:cE,fragmentShader:_,transparent:!0}),m.add(new Lt(new Wt(2,2),v)),T()}}function T(){if(!s.value||!u&&!h)return;const V=s.value.clientWidth,se=s.value.clientHeight;if(!V||!se)return;x.value=V,b.value=se,c=Math.min(window.devicePixelRatio||1,2);const B=t.bendField?Math.round(V*gm(t.curvature)):V,j=Math.round(B*c),W=Math.round(se*c),de=d.width!==j||d.height!==W;d.width=j,d.height=W,u?(de&&p&&(p.dispose(),p=new Xi(d),p.minFilter=Jt,p.magFilter=Jt,v.uniforms.uTex.value=p),u.setPixelRatio(c),u.setSize(V,se)):r.value&&(r.value.width=Math.round(V*c),r.value.height=Math.round(se*c),r.value.style.width=V+"px",r.value.style.height=se+"px"),M()}function E(){return sh({count:t.cells.length,width:((d==null?void 0:d.width)||0)/c,minCellW:t.minCellW,cellAspect:t.cellAspect,scrollY:a.value})}const I=()=>Um(E().totalH,((d==null?void 0:d.height)||0)/c),y=new Map;function M(){var V;if(d!=null&&d.width){if(Fm(d,{cells:t.cells,theme:t.theme,glow:t.glow,showVolume:t.showVolume,volumeFraction:t.volumeFraction,slotW:t.slotW,colors:t.colors,hoveredCell:o.value,scrollY:a.value,minCellW:t.minCellW,cellAspect:t.cellAspect,dpr:c},y),h){const se=(V=r.value)==null?void 0:V.getContext("2d");se&&r.value&&se.drawImage(d,0,0,d.width,d.height,0,0,r.value.width,r.value.height);return}!u||!v||!p||(v.uniforms.uStrength.value=Js(t.curvature),v.uniforms.uScanlines.value=t.scanlines&&t.theme!=="paper"?1:0,v.uniforms.uVignette.value=t.theme==="paper"?0:1,Sm(v,t.magnify,l,x.value||d.width,b.value||d.height),p.needsUpdate=!0,u.render(m,g))}}function R(V){if(!r.value)return[-1,-1];const se=r.value.getBoundingClientRect();return mm(V.clientX-se.left,V.clientY-se.top,se.width,se.height,Js(t.curvature),((d==null?void 0:d.width)||se.width)/c,((d==null?void 0:d.height)||se.height)/c)}function U(V,se){return Eu(E().rects,V,se)}function O(V){const[se,B]=R(V),j=U(se,B);j>=0&&i("cell-click",t.cells[j].id)}function Y(V){if(t.magnify&&r.value){const W=Go(V,r.value);l.x=W.x,l.y=W.y}const[se,B]=R(V),j=U(se,B);j!==o.value?(o.value=j,M()):t.magnify&&M(),r.value&&(r.value.style.cursor=j>=0?"pointer":"default")}function K(){o.value=-1,l.x=Zt.x,l.y=Zt.y,M()}function $(V){const se=I();se<=0||(V.preventDefault(),a.value=Math.max(0,Math.min(se,a.value+V.deltaY)),M())}let Z=null;return wn(()=>{D(),Z=new ResizeObserver(()=>T()),s.value&&Z.observe(s.value)}),zn(()=>{Z==null||Z.disconnect(),f(),y.clear()}),je(()=>[t.curvature,t.bendField],()=>gn(T)),je(()=>[t.cells,t.theme,t.glow,t.scanlines,t.showVolume,t.magnify],()=>{a.value=Math.min(a.value,I()),M()},{deep:!1}),(V,se)=>(Ze(),pt("div",{ref_key:"wrapEl",ref:s,class:"cathode-candle-grid-wrap"},[Ie("canvas",{ref_key:"canvasEl",ref:r,onClick:O,onMousemove:Y,onMouseleave:K,onWheel:$},null,544)],512))}}),hE=fi(uE,[["__scopeId","data-v-f4e5e064"]]),el={none:{bg:"rgba(0,0,0,0)",text:"#f0f8ff",dim:"#a0b8d0",left:"#ff9a9a",right:"#a0e8c0",neutral:"#a0b8d0",warn:"#ffd890",surface:"rgba(255,255,255,0.05)",border:"#2a3a50"},paper:{bg:"rgba(0,0,0,0)",text:"#222222",dim:"#888888",left:"#c0392b",right:"#1a8038",neutral:"#888888",warn:"#a06000",surface:"rgba(0,0,0,0.035)",border:"#dee2e6"},phosphor:{bg:"#060d06",text:"#80ff80",dim:"#3fbf3f",left:"#ff8080",right:"#a0ffa0",neutral:"#3fbf3f",warn:"#ffe66d",surface:"rgba(51,255,51,0.05)",border:"#0a250a"},amber:{bg:"#0a0700",text:"#ffd060",dim:"#b08020",left:"#ff8a5a",right:"#ffe6a0",neutral:"#b08020",warn:"#ff9f40",surface:"rgba(255,176,0,0.06)",border:"#3a2a00"}},ad=(n,e)=>e==="left"?n.left:e==="right"?n.right:!e||e==="neutral"?n.dim:e,kt="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",Pt=12;function pc(n,e,t){const i=[];for(const s of e.split(`
`)){let r="";for(const o of s.split(" ")){const a=r?`${r} ${o}`:o;r&&n.measureText(a).width>t?(i.push(r),r=o):r=a}i.push(r)}return i}function uo(n,e,t,i,s,r){const o=Math.min(r,i/2,s/2);n.beginPath(),n.moveTo(e+o,t),n.lineTo(e+i-o,t),n.quadraticCurveTo(e+i,t,e+i,t+o),n.lineTo(e+i,t+s-o),n.quadraticCurveTo(e+i,t+s,e+i-o,t+s),n.lineTo(e+o,t+s),n.quadraticCurveTo(e,t+s,e,t+s-o),n.lineTo(e,t+o),n.quadraticCurveTo(e,t,e+o,t),n.closePath()}function Nm(n,e){var E,I;const t=n.getContext("2d");if(!t)return 0;const i=e.dpr||1,s=n.width/i,r=n.height/i,o={...el[e.theme]??el.none,...e.colors??{}};t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,n.width,n.height),t.setTransform(i,0,0,i,0,0),t.fillStyle=o.bg,t.fillRect(0,0,s,r);const a=y=>y>0?o.right:y<0?o.left:o.neutral,l=a(e.value),c=(y,M=10)=>{e.glow&&(t.shadowColor=y,t.shadowBlur=M)},u=()=>{t.shadowBlur=0,t.shadowColor="transparent"},h=Math.max(40,s-Pt*2);let f=Pt;t.textBaseline="alphabetic",t.textAlign="left";const m=e.readout??`${e.value>0?"+":""}${e.value}`;t.font=`800 34px ${kt}`;const g=t.measureText(m).width;t.fillStyle=l,c(l,14),t.fillText(m,Pt,f+30),u();const v=Pt+g+14;e.stance&&(t.font=`700 14px ${kt}`,t.fillStyle=l,c(l,8),t.fillText(e.stance.toUpperCase(),v,f+15),u()),e.sub&&(t.font=`11px ${kt}`,t.fillStyle=o.dim,t.fillText(e.sub,v,f+31)),f+=48,t.font=`700 9px ${kt}`;const p=e.leftLabel.toUpperCase(),d=e.rightLabel.toUpperCase(),x=t.measureText(p).width,b=t.measureText(d).width,_=Pt+x+8,D=s-Pt-b-8,T=f+10;if(t.fillStyle=o.left,t.fillText(p,Pt,T+3),t.fillStyle=o.right,t.textAlign="right",t.fillText(d,s-Pt,T+3),t.textAlign="left",D-_>24){const y=t.createLinearGradient(_,0,D,0);y.addColorStop(0,o.left),y.addColorStop(.45,o.surface),y.addColorStop(.55,o.surface),y.addColorStop(1,o.right),uo(t,_,T-4,D-_,8,4),t.save(),t.globalAlpha=.5,t.fillStyle=y,t.fill(),t.restore(),t.strokeStyle=o.border,t.lineWidth=1,t.stroke();const M=(_+D)/2;t.strokeStyle=o.border,t.beginPath(),t.moveTo(M,T-8),t.lineTo(M,T+8),t.stroke();for(const K of[.25,.75]){const $=_+K*(D-_);t.beginPath(),t.moveTo($,T-5),t.lineTo($,T+5),t.stroke()}const R=e.max-e.min||1,U=Math.max(0,Math.min(1,(e.shown-e.min)/R)),O=_+U*(D-_),Y=a(e.shown);t.beginPath(),t.moveTo(O,T-10),t.lineTo(O-4.5,T-17),t.lineTo(O+4.5,T-17),t.closePath(),t.fillStyle=Y,t.fill(),t.beginPath(),t.arc(O,T,6.5,0,Math.PI*2),t.fillStyle=Y,c(Y,12),t.fill(),u(),t.strokeStyle=o.bg==="rgba(0,0,0,0)"?o.border:o.bg,t.lineWidth=2,t.stroke();for(const K of e.marks??[]){const $=(K.value-e.min)/R;if($<0||$>1)continue;const Z=_+$*(D-_),V=ad(o,K.color);if(t.save(),t.setLineDash([2,2]),t.strokeStyle=V,t.lineWidth=1,t.beginPath(),t.moveTo(Z,T-9),t.lineTo(Z,T+9),t.stroke(),t.restore(),K.label){t.font=`700 8px ${kt}`,t.fillStyle=V;const se=t.measureText(K.label).width;t.fillText(K.label,Math.max(_,Math.min(D-se,Z-se/2)),T+20)}}}if(f+=(E=e.marks)!=null&&E.some(y=>y.label)?42:30,e.meter){const y=e.meter,M=y.min??0,R=y.max??1,U=R-M||1,O=y.tone==="up"?o.right:y.tone==="down"?o.left:y.tone==="warn"?o.warn:o.neutral;y.label&&(t.font=`700 9px ${kt}`,t.fillStyle=o.dim,t.fillText(y.label.toUpperCase(),Pt,f+9)),y.hint&&(t.font=`9px ${kt}`,t.fillStyle=o.dim,t.textAlign="right",t.fillText(y.hint,s-Pt,f+9),t.textAlign="left"),(y.label||y.hint)&&(f+=15),t.font=`700 12px ${kt}`;const Y=y.valueText??(y.value==null?"—":String(y.value)),K=t.measureText(Y).width,$=Pt,Z=s-Pt-K-10,V=f+6,se=!!((I=y.thresholds)!=null&&I.some(B=>B.label));if(Z-$>24){if(uo(t,$,V-5,Z-$,10,5),t.fillStyle=o.surface,t.fill(),t.strokeStyle=o.border,t.lineWidth=1,t.stroke(),y.value!=null){const B=Math.max(0,Math.min(1,(y.value-M)/U));B>0&&(t.save(),uo(t,$,V-5,Z-$,10,5),t.clip(),t.globalAlpha=.7,t.fillStyle=O,c(O,8),t.fillRect($,V-5,(Z-$)*B,10),t.restore())}for(const B of y.thresholds??[]){const j=(B.value-M)/U;if(j<0||j>1)continue;const W=$+j*(Z-$),de=ad(o,B.color);if(t.strokeStyle=de,t.lineWidth=1,t.beginPath(),t.moveTo(W,V-7),t.lineTo(W,V+7),t.stroke(),B.label){t.font=`700 7.5px ${kt}`,t.fillStyle=de;const ne=t.measureText(B.label).width;t.fillText(B.label,Math.max($,Math.min(Z-ne,W-ne/2)),V+17)}}}t.font=`700 12px ${kt}`,t.fillStyle=O,t.textAlign="right",c(O,8),t.fillText(Y,s-Pt,V+4),u(),t.textAlign="left",f+=se?32:22}if(e.caption){t.font=`600 11.5px ${kt}`;const y=pc(t,e.caption,h-18),M=y.length*15+12;uo(t,Pt,f,h,M,4),t.fillStyle=o.surface,t.fill(),t.strokeStyle=e.value<0?o.left:o.border,t.lineWidth=1,t.stroke(),t.fillStyle=e.value<0?o.left:e.value>0?o.text:o.dim,y.forEach((R,U)=>t.fillText(R,Pt+9,f+17+U*15)),f+=M+10}if(e.note){t.font=`10px ${kt}`,t.fillStyle=o.dim;const y=pc(t,e.note,h);y.forEach((M,R)=>t.fillText(M,Pt,f+10+R*14)),f+=y.length*14+10}if(e.items.length){let R=Pt;for(const U of e.items){const O=U.side==="left"?o.left:U.side==="right"?o.right:o.neutral,Y=U.side==="left"?e.sideLetters[0]:U.side==="right"?e.sideLetters[1]:"";t.font=`700 10px ${kt}`;const K=t.measureText(U.label).width;t.font=`700 8px ${kt}`;const $=Y?t.measureText(Y).width+6:0;t.font=`10px ${kt}`;const Z=U.value?t.measureText(U.value).width:0,V=7+K+(Y?4+$:0)+(U.value?4+Z:0)+7;R+V>s-Pt&&R>Pt&&(R=Pt,f+=23),uo(t,R,f,V,18,4),t.fillStyle=o.surface,t.fill(),t.strokeStyle=o.border,t.lineWidth=1,t.stroke(),t.fillStyle=O,t.fillRect(R,f+1,2,16);let se=R+7;t.font=`700 10px ${kt}`,t.fillStyle=o.text,t.fillText(U.label,se,f+12.5),se+=K+4,Y&&(t.font=`700 8px ${kt}`,t.fillStyle=O,t.fillText(Y,se+3,f+12),se+=$+4),U.value&&(t.font=`10px ${kt}`,t.fillStyle=U.tone==="up"?o.right:U.tone==="down"?o.left:o.dim,t.fillText(U.value,se,f+12.5)),R+=V+5}f+=18}else if(e.emptyText){t.font=`10px ${kt}`,t.fillStyle=o.dim;const y=pc(t,e.emptyText,h);y.forEach((M,R)=>t.fillText(M,Pt,f+10+R*14)),f+=y.length*14}return f+Pt}const fE=hi({__name:"CathodeGauge",props:{theme:{default:"none"},curvature:{default:10},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},magnify:{type:Boolean,default:!1},value:{},min:{default:-1},max:{default:1},readout:{},stance:{},sub:{},leftLabel:{default:"−"},rightLabel:{default:"+"},sideLetters:{default:()=>["−","+"]},marks:{default:()=>[]},meter:{default:null},caption:{},note:{},items:{default:()=>[]},emptyText:{},colors:{},animate:{type:Boolean,default:!0}},setup(n){const e=n,t=Ce(null),i=Ce(null),s=()=>(e.min+e.max)/2,r=Ce(e.animate?s():e.value);let o=0;function a(){if(cancelAnimationFrame(o),!e.animate){r.value=e.value,p();return}const R=()=>{const U=e.value-r.value;if(Math.abs(U)<.004){r.value=e.value,p();return}r.value+=U*.18,p(),o=requestAnimationFrame(R)};o=requestAnimationFrame(R)}je(()=>e.value,a);let l=null,c=!1;function u(){if(l){try{l.forceContextLoss()}catch{}try{l.dispose()}catch{}l=null}}let h,f;const m=new ts({paint:(R,{dpr:U,glow:O})=>Nm(R,{dpr:U,theme:e.theme,colors:e.colors,glow:O,shown:r.value,value:e.value,min:e.min,max:e.max,readout:e.readout,stance:e.stance,sub:e.sub,leftLabel:e.leftLabel,rightLabel:e.rightLabel,sideLetters:e.sideLetters,marks:e.marks,meter:e.meter,caption:e.caption,note:e.note,items:e.items,emptyText:e.emptyText})});function g(){if(!(!i.value||!t.value)){try{l=new tr({canvas:i.value,antialias:!1,alpha:!0})}catch{c=!0}if(!c&&!l.getContext()&&(l.dispose(),l=null,c=!0),c){v();return}l.setPixelRatio(1),l.setClearColor(0,0),h=new nr,f=new er(-1,1,1,-1,0,1),h.add(new Lt(new Wt(2,2),m.material)),v()}}function v(){if(!t.value||!l&&!c)return;const R=t.value.clientWidth,U=t.value.clientHeight;m.resize(R,U)&&(l?(l.setPixelRatio(m.dpr),l.setSize(R,U)):i.value&&(i.value.width=m.canvas.width,i.value.height=m.canvas.height,i.value.style.width=R+"px",i.value.style.height=U+"px"),p())}function p(){if(!m.canvas.width)return;if(c){if(!i.value)return;m.paintOnly(!1);const U=i.value.getContext("2d");U&&(U.setTransform(1,0,0,1,0,0),U.clearRect(0,0,i.value.width,i.value.height),U.drawImage(m.canvas,0,0));return}if(!l)return;const R=e.theme==="paper";m.setLook({curvature:e.curvature,scanlines:e.scanlines&&!R,vignette:!R,magnify:e.magnify}),m.syncUniforms(),m.paint(e.glow),l.render(h,f)}je(()=>[e.theme,e.curvature,e.scanlines,e.glow,e.readout,e.stance,e.sub,e.leftLabel,e.rightLabel,e.sideLetters,e.marks,e.meter,e.caption,e.note,e.items,e.emptyText,e.colors,e.min,e.max],()=>p(),{deep:!0}),je(()=>e.magnify,R=>{R||m.setLens(null),p()});function d(R){!e.magnify||!i.value||(m.setLens(Go(R,i.value)),p())}function x(){m.setLens(null),p()}let b=null,_=null,D=0;const T=Hi("cathodeResetTick",Ce(0));je(T,()=>E());function E(){cancelAnimationFrame(D),D=requestAnimationFrame(v)}function I(R){R.preventDefault()}function y(){l==null||l.dispose(),l=null,c=!1,g(),p()}wn(()=>{gn(()=>{var R;g(),i.value&&(i.value.addEventListener("webglcontextlost",I),i.value.addEventListener("webglcontextrestored",y)),t.value&&(b=new ResizeObserver(()=>v()),b.observe(t.value),_=new IntersectionObserver(U=>{U.some(O=>O.isIntersecting)&&E()}),_.observe(t.value)),window.addEventListener("resize",E),(R=window.visualViewport)==null||R.addEventListener("resize",E),a()})}),zn(()=>{var R,U,O;cancelAnimationFrame(o),cancelAnimationFrame(D),(R=i.value)==null||R.removeEventListener("webglcontextlost",I),(U=i.value)==null||U.removeEventListener("webglcontextrestored",y),b==null||b.disconnect(),_==null||_.disconnect(),window.removeEventListener("resize",E),(O=window.visualViewport)==null||O.removeEventListener("resize",E),u(),m.dispose()});const M=nt(()=>({background:(el[e.theme]??el.none).bg}));return(R,U)=>(Ze(),pt("div",{ref_key:"wrapEl",ref:t,class:"cathode-gauge-wrap",style:Bn(M.value)},[Ie("canvas",{ref_key:"canvasEl",ref:i,class:"cathode-gauge-canvas",onMousemove:d,onMouseleave:x},null,544)],4))}}),dE=fi(fE,[["__scopeId","data-v-6c2fc3b2"]]),ld={type:"change"},rh={type:"start"},Om={type:"end"},ya=new _l,cd=new Qn,pE=Math.cos(70*vu.DEG2RAD),zt=new ee,Tn=2*Math.PI,Mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},mc=1e-6;class mE extends Fb{constructor(e,t=null){super(e,t),this.state=Mt.NONE,this.enabled=!0,this.target=new ee,this.cursor=new ee,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ir.ROTATE,MIDDLE:Ir.DOLLY,RIGHT:Ir.PAN},this.touches={ONE:wr.ROTATE,TWO:wr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new ee,this._lastQuaternion=new bi,this._lastTargetPosition=new ee,this._quat=new bi().setFromUnitVectors(e.up,new ee(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Jf,this._sphericalDelta=new Jf,this._scale=1,this._panOffset=new ee,this._rotateStart=new at,this._rotateEnd=new at,this._rotateDelta=new at,this._panStart=new at,this._panEnd=new at,this._panDelta=new at,this._dollyStart=new at,this._dollyEnd=new at,this._dollyDelta=new at,this._dollyDirection=new ee,this._mouse=new at,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=vE.bind(this),this._onPointerDown=gE.bind(this),this._onPointerUp=_E.bind(this),this._onContextMenu=EE.bind(this),this._onMouseWheel=ME.bind(this),this._onKeyDown=SE.bind(this),this._onTouchStart=bE.bind(this),this._onTouchMove=wE.bind(this),this._onMouseDown=xE.bind(this),this._onMouseMove=yE.bind(this),this._interceptControlDown=TE.bind(this),this._interceptControlUp=AE.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ld),this.update(),this.state=Mt.NONE}update(e=null){const t=this.object.position;zt.copy(t).sub(this.target),zt.applyQuaternion(this._quat),this._spherical.setFromVector3(zt),this.autoRotate&&this.state===Mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Tn:i>Math.PI&&(i-=Tn),s<-Math.PI?s+=Tn:s>Math.PI&&(s-=Tn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(zt.setFromSpherical(this._spherical),zt.applyQuaternion(this._quatInverse),t.copy(this.target).add(zt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=zt.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new ee(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new ee(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=zt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ya.origin.copy(this.object.position),ya.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ya.direction))<pE?this.object.lookAt(this.target):(cd.setFromNormalAndCoplanarPoint(this.object.up,this.target),ya.intersectPlane(cd,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>mc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>mc||this._lastTargetPosition.distanceToSquared(this.target)>mc?(this.dispatchEvent(ld),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Tn/60*this.autoRotateSpeed*e:Tn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){zt.setFromMatrixColumn(t,0),zt.multiplyScalar(-e),this._panOffset.add(zt)}_panUp(e,t){this.screenSpacePanning===!0?zt.setFromMatrixColumn(t,1):(zt.setFromMatrixColumn(t,0),zt.crossVectors(this.object.up,zt)),zt.multiplyScalar(e),this._panOffset.add(zt)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;zt.copy(s).sub(this.target);let r=zt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Tn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Tn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Tn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Tn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new at,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function gE(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function vE(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function _E(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Om),this.state=Mt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function xE(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ir.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Mt.DOLLY;break;case Ir.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Mt.ROTATE}break;case Ir.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Mt.PAN}break;default:this.state=Mt.NONE}this.state!==Mt.NONE&&this.dispatchEvent(rh)}function yE(n){switch(this.state){case Mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function ME(n){this.enabled===!1||this.enableZoom===!1||this.state!==Mt.NONE||(n.preventDefault(),this.dispatchEvent(rh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Om))}function SE(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function bE(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case wr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Mt.TOUCH_ROTATE;break;case wr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Mt.TOUCH_PAN;break;default:this.state=Mt.NONE}break;case 2:switch(this.touches.TWO){case wr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Mt.TOUCH_DOLLY_PAN;break;case wr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Mt.TOUCH_DOLLY_ROTATE;break;default:this.state=Mt.NONE}break;default:this.state=Mt.NONE}this.state!==Mt.NONE&&this.dispatchEvent(rh)}function wE(n){switch(this._trackPointer(n),this.state){case Mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Mt.NONE}}function EE(n){this.enabled!==!1&&n.preventDefault()}function TE(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function AE(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const CE={bg:"#0d1520",border:"#2a3a50",text:"#c0d0e0",muted:"#6a7f96",accent:"#40a0f0",hover:"rgba(255,255,255,0.07)",divider:"#1e2a3a"},RE=-40,PE=40,yr=2,St=188,An=26,Cn=24,mi=30,Bm=24,vn=An+Cn*3+mi+Bm,oh="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",gc=`11px ${oh}`,ud=`9px ${oh}`,DE=`bold 9px ${oh}`,fs=14,Ut=22,Mr=10;class Tr{constructor(e,t={}){Oe(this,"mesh");Oe(this,"shadow");Oe(this,"panel",null);Oe(this,"canvas",document.createElement("canvas"));Oe(this,"texture");Oe(this,"colors");Oe(this,"display",{curvature:0,scanlines:!1,glow:!1,magnify:!1});Oe(this,"hover",null);Oe(this,"scene",null);Oe(this,"redraw",null);this.ppu=e,this.colors={...CE,...t};const i=Math.min(window.devicePixelRatio||1,2);this.canvas.width=Math.round(St*i),this.canvas.height=Math.round(vn*i),this.texture=new Xi(this.canvas),this.texture.colorSpace=nn,this.mesh=new Lt(new Wt(St/e,vn/e),new Zs({map:this.texture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.mesh.renderOrder=1e6,this.mesh.visible=!1;const s=document.createElement("canvas");s.width=Math.round((St+fs*2)*i),s.height=Math.round((vn+fs*2)*i);const r=s.getContext("2d");r.scale(i,i),r.shadowColor="rgba(0,0,0,0.55)",r.shadowBlur=fs*.8,r.shadowOffsetY=fs*.3,r.fillStyle="#000",r.fillRect(fs,fs,St,vn);const o=new Xi(s);o.colorSpace=nn,this.shadow=new Lt(new Wt((St+fs*2)/e,(vn+fs*2)/e),new Zs({map:o,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.shadow.renderOrder=999999,this.shadow.position.z=-.04,this.mesh.add(this.shadow)}get all(){return!!this.scene}get isOpen(){return!!this.panel||!!this.scene}setColors(e){this.colors={...this.colors,...e},this.panel&&this.draw()}open(e,t,i,s){this.close(),this.panel=e,this.display={...s},this.hover=null;const r=e.content.width,o=e.content.height,a=Math.max(4,Math.min(t,r-St-4)),l=Math.max(4,Math.min(i,o-vn-4));this.mesh.position.set((a+St/2-r/2)/this.ppu,(o/2-(l+vn/2))/this.ppu,.06),e.group.add(this.mesh),this.mesh.visible=!0,this.draw()}openAll(e,t,i,s){this.close(),this.scene=e,this.redraw=s,this.display={...i},this.hover=null,this.mesh.position.set(t.x+St/2/this.ppu,t.y-vn/2/this.ppu,t.z+.06),e.add(this.mesh),this.mesh.visible=!0,this.draw()}close(){this.panel&&this.panel.group.remove(this.mesh),this.scene&&this.scene.remove(this.mesh),this.mesh.visible=!1,this.panel=null,this.scene=null,this.redraw=null,this.hover=null}update(e){this.display={...e},this.draw()}setHover(e){e!==this.hover&&(this.hover=e,this.draw())}rowAtUV(e,t){const i=e*St,r=(1-t)*vn-An;if(r<0)return null;if(r<Cn*3)return["scanlines","glow","magnify"][Math.floor(r/Cn)];if(r-Cn*3<mi){if(i>=St-Mr-Ut)return"curve+";if(i>=St-Mr-Ut-54-Ut&&i<St-Mr-Ut-54)return"curve-"}return null}static rowCentre(e){switch(e){case"scanlines":return{x:90,y:An+Cn*.5};case"glow":return{x:90,y:An+Cn*1.5};case"magnify":return{x:90,y:An+Cn*2.5};case"curve-":return{x:St-Mr-Ut-54-Ut/2,y:An+Cn*3+mi/2};case"curve+":return{x:St-Mr-Ut/2,y:An+Cn*3+mi/2}}}draw(){var c,u;const e=Math.min(window.devicePixelRatio||1,2),t=this.colors,i=this.canvas.getContext("2d");i.setTransform(e,0,0,e,0,0),i.clearRect(0,0,St,vn),i.fillStyle=t.bg,i.fillRect(0,0,St,vn),i.textBaseline="middle",i.fillStyle=t.accent,i.globalAlpha=.12,i.fillRect(1,1,St-2,An-2),i.globalAlpha=1,i.fillStyle=t.accent,i.font=DE,i.letterSpacing="2px",i.textAlign="left",i.fillText(this.scene?"● ALL PANELS":"● DISPLAY",10,An/2),i.letterSpacing="0px",i.fillStyle=t.muted,i.font=ud,i.textAlign="right",i.fillText(`CURVE ${this.display.curvature}`,St-10,An/2),i.strokeStyle=t.divider,i.beginPath(),i.moveTo(0,An-.5),i.lineTo(St,An-.5),i.stroke(),[["scanlines","SCAN LINES",this.display.scanlines],["glow","GLOW",this.display.glow],["magnify","MAGNIFY (LENS)",this.display.magnify]].forEach(([h,f,m],g)=>{const v=An+g*Cn;this.hover===h&&(i.fillStyle=t.hover,i.fillRect(1,v,St-2,Cn));const p=10,d=v+(Cn-12)/2;i.strokeStyle=m?t.accent:t.muted,i.lineWidth=1,i.strokeRect(p+.5,d+.5,11,11),m&&(i.fillStyle=t.accent,i.fillRect(p+2.5,d+2.5,7,7)),i.fillStyle=t.text,i.font=gc,i.textAlign="left",i.fillText(f,30,v+Cn/2)});const r=An+Cn*3;i.strokeStyle=t.divider,i.lineWidth=1,i.beginPath(),i.moveTo(0,r+.5),i.lineTo(St,r+.5),i.stroke(),i.fillStyle=t.text,i.font=gc,i.textAlign="left",i.fillText("BEND",10,r+mi/2);const o=(h,f,m)=>{const g=r+(mi-Ut)/2;this.hover===h&&(i.fillStyle=t.hover,i.fillRect(f,g,Ut,Ut)),i.strokeStyle=this.hover===h?t.accent:t.border,i.lineWidth=1,i.strokeRect(f+.5,g+.5,Ut-1,Ut-1),i.strokeStyle=t.text,i.lineWidth=1.6,i.lineCap="round",i.beginPath(),i.moveTo(f+6,g+Ut/2),i.lineTo(f+Ut-6,g+Ut/2),m&&(i.moveTo(f+Ut/2,g+6),i.lineTo(f+Ut/2,g+Ut-6)),i.stroke()},a=St-Mr-Ut,l=a-54-Ut;o("curve-",l,!1),o("curve+",a,!0),i.fillStyle=t.text,i.font=gc,i.textAlign="center",i.fillText(String(this.display.curvature),l+Ut+27,r+mi/2),i.strokeStyle=t.divider,i.beginPath(),i.moveTo(0,r+mi+.5),i.lineTo(St,r+mi+.5),i.stroke(),i.fillStyle=t.muted,i.font=ud,i.textAlign="left",i.fillText("CMD+SHIFT +/−  BENDS THE PANEL",10,r+mi+Bm/2),i.fillStyle="#000",i.globalAlpha=.09;for(let h=1;h<vn;h+=3)i.fillRect(0,h,St,1);i.globalAlpha=1,i.strokeStyle=t.border,i.lineWidth=1,i.strokeRect(.5,.5,St-1,vn-1),i.strokeStyle=t.accent,i.globalAlpha=.35,i.strokeRect(2.5,2.5,St-5,vn-5),i.globalAlpha=1,this.texture.needsUpdate=!0,(c=this.panel)==null||c.invalidate(),(u=this.redraw)==null||u.call(this)}dispose(){var t;this.close(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.texture.dispose(),this.shadow.geometry.dispose();const e=this.shadow.material;(t=e.map)==null||t.dispose(),e.dispose()}}Oe(Tr,"width",St),Oe(Tr,"height",vn);const hd={bg:"#08130e",bgFocused:"#0f2a1d",line:"#2f6b4c",lineFocused:"#6ee7a7",text:"#6fae8f",textFocused:"#b6f5d2",box:"#2f6b4c",boxFocused:"#3f8f6b",accent:"#6ee7a7",accentText:"#d5fbe6"},en=26,LE=5,IE=14,UE=14,FE=24,fd={n:"ns-resize",s:"ns-resize",e:"ew-resize",w:"ew-resize",nw:"nwse-resize",se:"nwse-resize",ne:"nesw-resize",sw:"nesw-resize"},Ma=20,Sa=18,ba=4,wa=8,Xs=16,dd="11px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",pd=4,NE={w:240,h:160},OE={w:4e3,h:2600},BE=4096,md=(n,e)=>Math.min(window.devicePixelRatio||1,BE/Math.max(n,e));class kE{constructor(e,t){Oe(this,"id");Oe(this,"content");Oe(this,"group",new mo);Oe(this,"body");Oe(this,"bar");Oe(this,"glow");Oe(this,"_display",{curvature:0,scanlines:!0,glow:!0,magnify:!1});Oe(this,"dirty",!0);Oe(this,"barDirty",!0);Oe(this,"_title");Oe(this,"controls");Oe(this,"resizable");Oe(this,"minSize");Oe(this,"maxSize");Oe(this,"_grip",null);Oe(this,"_minimized",!1);Oe(this,"_maximized",!1);Oe(this,"hoverControl",null);Oe(this,"hoverAction",null);Oe(this,"_actions",[]);Oe(this,"barCanvas",document.createElement("canvas"));Oe(this,"barTexture");var l,c,u,h,f;this.stage=e,this.id=t.id,this._title=t.title??t.id,this.controls=t.controls??[],this._actions=(t.actions??[]).map(m=>({...m})),this.content=t.content,this.resizable=!!t.resizable&&typeof t.content.resize=="function",this.minSize=t.minSize??NE,this.maxSize=t.maxSize??OE,this.glow=t.glow??!0;const i=t.content.surface;if(i.mode!=="world")throw new Error("CathodeStage3D panels need a CathodeSurface created with mode: 'world'");const s=e.pxPerUnit,r=t.content.width/s,o=t.content.height/s,a=en/s;if(this.body=new Lt(new Wt(r,o),i.material),this.barTexture=new Xi(this.barCanvas),this.barTexture.colorSpace=nn,this.bar=new Lt(new Wt(r,a),new Zs({map:this.barTexture,toneMapped:!1})),this.bar.position.y=o/2+a/2,this.group.add(this.body,this.bar),this.body.userData.panel=this,this.bar.userData.panel=this,this.resizable){const m=Xs/s,g=document.createElement("canvas");g.width=g.height=32;const v=g.getContext("2d");v.strokeStyle="#6ee7a7",v.lineWidth=3,v.lineCap="round",v.beginPath();for(const d of[10,18,26])v.moveTo(30,d),v.lineTo(d,30);v.stroke();const p=new Xi(g);p.colorSpace=nn,this._grip=new Lt(new Wt(m,m),new Zs({map:p,transparent:!0,opacity:.55,depthWrite:!1,toneMapped:!1})),this.group.add(this._grip),this.placeGrip()}t.visible===!1&&(this.group.visible=!1),t.minimized&&(this._minimized=!0,this.body.visible=!1),t.position&&this.group.position.set(...t.position),this.group.rotation.y=t.rotationY??0,t.look&&i.setLook(t.look),this._display={curvature:((l=t.look)==null?void 0:l.curvature)??0,scanlines:((c=t.look)==null?void 0:c.scanlines)??!0,glow:this.glow,magnify:((u=t.look)==null?void 0:u.magnify)??!1},i.resize(t.content.width,t.content.height,md(t.content.width,t.content.height)),(f=(h=t.content).attach)==null||f.call(h,()=>this.invalidate())}get grip(){return this._grip}get title(){return this._title}setTitle(e){e!==this._title&&(this._title=e,this.invalidateBar())}placeGrip(){if(!this.grip)return;const e=this.stage.pxPerUnit;this.grip.position.set((this.content.width-Xs)/2/e,-(this.content.height-Xs)/2/e,.003),this.grip.visible=!this._minimized}setHoverGrip(e){this.grip&&(this.grip.material.opacity=e?1:.55,this.stage.invalidate())}resize(e,t){if(!this.resizable||(e=Math.round(Math.min(this.maxSize.w,Math.max(this.minSize.w,e))),t=Math.round(Math.min(this.maxSize.h,Math.max(this.minSize.h,t))),e===this.content.width&&t===this.content.height))return!1;this.content.resize(e,t),this.content.surface.resize(e,t,md(e,t));const i=this.stage.pxPerUnit,s=en/i;return this.body.geometry.dispose(),this.body.geometry=new Wt(e/i,t/i),this.bar.geometry.dispose(),this.bar.geometry=new Wt(e/i,s),this.bar.position.y=t/i/2+s/2,this.placeGrip(),this.dirty=!0,this.barDirty=!0,this.stage.invalidate(),!0}get minimized(){return this._minimized}get maximized(){return this._maximized}setMinimized(e){this._minimized!==e&&(this._minimized=e,this.body.visible=!e,this.grip&&(this.grip.visible=!e),this.invalidateBar(),e||this.invalidate())}setMaximized(e){this._maximized!==e&&(this._maximized=e,this.invalidateBar())}setHoverControl(e,t=null){this.hoverControl===e&&this.hoverAction===t||(this.hoverControl=e,this.hoverAction=t,this.invalidateBar())}get actions(){return this._actions.map(e=>({...e}))}setActions(e){e.length===this._actions.length&&e.every((i,s)=>i.id===this._actions[s].id&&i.label===this._actions[s].label&&!!i.active==!!this._actions[s].active)||(this._actions=e.map(i=>({...i})),this.invalidateBar())}controlsLeft(){return this.controls.length?this.content.width-wa-this.controls.length*(Ma+ba)+ba:this.content.width-wa}actionRects(){if(!this._actions.length)return[];const e=this.barCanvas.getContext("2d");e.font=dd;const t=this._actions.map(r=>Math.ceil(e.measureText(r.label).width)+14),i=t.reduce((r,o)=>r+o,0)+(t.length-1)*pd;let s=this.controlsLeft()-10-i;return this._actions.map((r,o)=>{const a={id:r.id,x:s,y:(en-Sa)/2-1,w:t[o],h:Sa};return s+=t[o]+pd,a})}controlRect(e){const t=this.controls.indexOf(e);if(t<0)return null;const i=this.controls.length;return{x:this.content.width-wa-(i-t)*Ma-(i-1-t)*ba,y:(en-Sa)/2-1,w:Ma,h:Sa}}controlAt(e,t){for(const i of this.controls){const s=this.controlRect(i);if(e>=s.x&&e<=s.x+s.w&&t>=s.y&&t<=s.y+s.h)return i}return null}actionAt(e,t){for(const i of this.actionRects())if(e>=i.x&&e<=i.x+i.w&&t>=i.y&&t<=i.y+i.h)return i.id;return null}get visible(){return this.group.visible}setVisible(e){this.group.visible!==e&&(this.group.visible=e,e?this.invalidate():this.stage.invalidate())}invalidate(){this.dirty=!0,this.stage.invalidate()}invalidateBar(){this.barDirty=!0,this.stage.invalidate()}setLook(e){this.content.surface.setLook(e);const t=this._display;e.curvature!==void 0&&(t.curvature=e.curvature),e.scanlines!==void 0&&(t.scanlines=e.scanlines),e.magnify!==void 0&&(t.magnify=e.magnify),this.invalidate()}get display(){return{...this._display}}setDisplay(e){this._display={...this._display,...e};const t=this._display;this.content.surface.setLook({curvature:t.curvature,scanlines:t.scanlines,magnify:t.magnify}),this.glow=t.glow,t.magnify||this.content.surface.setLens(null),this.invalidate()}setPosition(e,t,i){this.group.position.set(e,t,i),this.stage.invalidate()}setRotationY(e){this.group.rotation.y=e,this.stage.invalidate()}paintIfDirty(){if(!this.group.visible)return;const e=this.content.surface;this.dirty&&(e.syncUniforms(),e.paint(this.glow),this.dirty=!1),this.barDirty&&(this.drawBar(),this.barDirty=!1)}drawBar(){const e=Math.min(window.devicePixelRatio||1,2),t=this.content.width,i=en,s=this.barCanvas;(s.width!==Math.round(t*e)||s.height!==Math.round(i*e))&&(s.width=Math.round(t*e),s.height=Math.round(i*e),this.barTexture.dispose(),this.barTexture=new Xi(s),this.barTexture.colorSpace=nn,this.bar.material.map=this.barTexture,this.bar.material.needsUpdate=!0);const r=s.getContext("2d");r.setTransform(e,0,0,e,0,0);const o=this.stage.focusedId===this.id,a=this.stage.barColors,l=this.stage.barStyle==="cockpit";r.fillStyle=o?a.bgFocused:a.bg,r.fillRect(0,0,t,i),r.fillStyle=o?a.lineFocused:a.line,r.fillRect(0,i-2,t,2),r.textBaseline="middle",r.font="12px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";const c=this.actionRects(),u=l?23:10,h=c.length?c[0].x-8-u:this.controls.length?t-10-(wa+this.controls.length*(Ma+ba))-(u-10):t-10-u;l?(r.save(),r.fillStyle=a.accent,r.shadowColor=a.accent,r.shadowBlur=4,r.beginPath(),r.arc(12.5,i/2-1,2.5,0,Math.PI*2),r.fill(),r.restore(),r.font="bold 9px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",r.letterSpacing="1.26px",r.fillStyle=(o?a.titleFocused:a.title)??(o?a.textFocused:a.text),r.fillText(this._title.toUpperCase(),u,i/2-1,Math.max(20,h)),r.letterSpacing="0px"):(r.fillStyle=o?a.textFocused:a.text,r.fillText(this._title,u,i/2-1,Math.max(20,h))),this.drawActions(r,o,c),this.drawControls(r,o),this.barTexture.needsUpdate=!0}drawActions(e,t,i){const s=this.stage.barColors;e.font=dd,e.textAlign="center",e.textBaseline="middle",this._actions.forEach((r,o)=>{const a=i[o];r.active?this.fillAlpha(e,s.accent,.28,a):this.hoverAction===r.id&&this.fillAlpha(e,s.accent,.14,a),e.strokeStyle=r.active?s.accent:t?s.boxFocused:s.box,e.lineWidth=1,e.strokeRect(a.x+.5,a.y+.5,a.w-1,a.h-1),e.fillStyle=r.active?s.accentText:t?s.textFocused:s.text,e.fillText(r.label,a.x+a.w/2,a.y+a.h/2+.5)}),e.textAlign="left"}fillAlpha(e,t,i,s){const r=/^#([0-9a-f]{6})$/i.exec(t);if(r){const o=parseInt(r[1],16);e.fillStyle=`rgba(${o>>16&255},${o>>8&255},${o&255},${i})`,e.fillRect(s.x,s.y,s.w,s.h);return}e.save(),e.globalAlpha=i,e.fillStyle=t,e.fillRect(s.x,s.y,s.w,s.h),e.restore()}drawControls(e,t){const i=this.stage.barColors;for(const s of this.controls){const r=this.controlRect(s);this.hoverControl===s&&this.fillAlpha(e,i.accent,.2,r),e.strokeStyle=t?i.textFocused:i.text,e.lineWidth=1.4;const o=r.x+r.w/2,a=r.y+r.h/2;e.beginPath(),s==="info"?(e.arc(o,a,6,0,Math.PI*2),e.moveTo(o,a-.5),e.lineTo(o,a+3),e.moveTo(o,a-3.2),e.lineTo(o,a-2.6)):s==="close"?(e.moveTo(o-4,a-4),e.lineTo(o+4,a+4),e.moveTo(o+4,a-4),e.lineTo(o-4,a+4)):s==="minimize"?this._minimized?(e.moveTo(o-5,a),e.lineTo(o+5,a),e.moveTo(o,a-5),e.lineTo(o,a+5)):(e.moveTo(o-5,a+3),e.lineTo(o+5,a+3)):this._maximized?(e.rect(o-5,a-2,7,6),e.moveTo(o-2,a-2),e.lineTo(o-2,a-5),e.lineTo(o+5,a-5),e.lineTo(o+5,a+1),e.lineTo(o+2,a+1)):e.rect(o-5,a-4,10,8),e.stroke()}}dispose(){var e,t,i;if(this.body.geometry.dispose(),this.bar.geometry.dispose(),this.bar.material.dispose(),this.barTexture.dispose(),this.grip){this.grip.geometry.dispose();const s=this.grip.material;(e=s.map)==null||e.dispose(),s.dispose()}(i=(t=this.content).dispose)==null||i.call(t)}}class zE{constructor(e){Oe(this,"renderer");Oe(this,"scene",new nr);Oe(this,"camera");Oe(this,"canvas");Oe(this,"panels",new Map);Oe(this,"pxPerUnit");Oe(this,"focusedId",null);Oe(this,"barColors",{...hd});Oe(this,"barStyle","plain");Oe(this,"controls",null);Oe(this,"ray",new Ub);Oe(this,"ndc",new at);Oe(this,"raf",0);Oe(this,"rendering",!1);Oe(this,"raiseCounter",0);Oe(this,"hovered",null);Oe(this,"pressed",null);Oe(this,"dragging",null);Oe(this,"suppressClick",!1);Oe(this,"menu",null);Oe(this,"lensPanel",null);Oe(this,"resizeObserver");Oe(this,"disposers",[]);Oe(this,"lastCursor","");Oe(this,"passThrough");Oe(this,"swallowClick",!1);Oe(this,"pressedControl",null);Oe(this,"resizing",null);Oe(this,"hoverGrip",null);Oe(this,"hoverBar",null);Oe(this,"cancelFly",null);Oe(this,"expandedState",null);Oe(this,"touchPointer",!1);this.o=e,this.pxPerUnit=e.pxPerUnit??360,this.passThrough=!!e.passThrough,this.renderer=new tr({antialias:!0,alpha:!!e.transparent}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setClearColor(e.background??329738,e.transparent?0:1),this.canvas=this.renderer.domElement,this.passThrough||(this.canvas.tabIndex=0),this.canvas.style.cssText="display:block;width:100%;height:100%;outline:none;touch-action:none"+(this.passThrough?";pointer-events:none":""),e.container.appendChild(this.canvas),this.camera=new Xn(e.fov??45,1,e.near??.05,e.far??100);const t=e.cameraPosition??[0,.1,3.4];this.camera.position.set(...t),this.camera.lookAt(0,0,0),e.controls&&(this.controls=e.controls(this.camera,this.canvas),this.controls.addEventListener("change",()=>this.invalidate()));const i=this.passThrough?e.inputTarget??document:this.canvas;this.on(i,"pointerdown",s=>this.onPointerDown(s),{capture:!0}),this.on(i,"pointermove",s=>this.onPointerMove(s)),this.passThrough||this.on(this.canvas,"pointerleave",()=>this.setHover(null)),this.on(window,"pointerup",s=>this.onPointerUp(s)),this.on(window,"pointercancel",s=>this.onPointerUp(s)),this.on(i,"click",s=>this.onClick(s),{capture:this.passThrough}),this.on(i,"wheel",s=>this.onWheel(s),{capture:!0,passive:!1}),this.on(this.passThrough?window:this.canvas,"keydown",s=>this.onKey(s)),e.barColors&&(this.barColors={...hd,...e.barColors}),e.barStyle&&(this.barStyle=e.barStyle),e.displayMenu&&(this.menu=new Tr(this.pxPerUnit,typeof e.displayMenu=="object"?e.displayMenu.colors:{}),this.on(i,"contextmenu",s=>this.onContextMenu(s),{capture:!0})),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e.container),this.resize()}on(e,t,i,s){e.addEventListener(t,i,s),this.disposers.push(()=>e.removeEventListener(t,i,s))}setCameraPose(e){var t,i;this.camera.position.set(...e.position),this.camera.lookAt(...e.target),this.camera.updateMatrixWorld(!0),(i=(t=this.controls)==null?void 0:t.target)==null||i.set(...e.target),this.invalidate()}facingPose(e,t={}){const i=this.panels.get(e);if(!i)return null;i.group.updateWorldMatrix(!0,!0);const s=this.pxPerUnit,r=i.content.height/s,o=en/s,a=i.content.width/s,l=r/2+o,c=i.minimized?r/2:-r/2,u=l-c,h=i.body.localToWorld(new ee(0,(l+c)/2,0)),f=new ee(0,0,1).applyQuaternion(i.group.getWorldQuaternion(new bi)),m=Math.tan(vu.degToRad(this.camera.fov/2)),g=Math.max(u/2/m,a/2/(m*this.camera.aspect))*(1+(t.margin??.12)),v=h.clone().addScaledVector(f,g);return{position:[v.x,v.y,v.z],target:[h.x,h.y,h.z]}}framePose(e,t={}){const i=(e??[...this.panels.keys()]).map(T=>this.panels.get(T)).filter(T=>!!T);if(!i.length)return null;const s=this.pxPerUnit,r=en/s,o=new ee;for(const T of i)T.group.updateWorldMatrix(!0,!0),o.add(new ee(0,0,1).applyQuaternion(T.group.getWorldQuaternion(new bi)));o.normalize(),isFinite(o.x)||o.set(0,0,1);const a=new ee().crossVectors(new ee(0,1,0),o);a.lengthSq()<1e-6&&a.set(1,0,0),a.normalize();const l=new ee().crossVectors(o,a).normalize();let c=1/0,u=-1/0,h=1/0,f=-1/0,m=0,g=0;for(const T of i){const E=T.content.width/s,I=T.content.height/s,y=I/2+r,M=T.minimized?I/2:-I/2;for(const[R,U]of[[-E/2,M],[E/2,M],[-E/2,y],[E/2,y]]){const O=T.body.localToWorld(new ee(R,U,0)),Y=O.dot(a),K=O.dot(l);c=Math.min(c,Y),u=Math.max(u,Y),h=Math.min(h,K),f=Math.max(f,K),m+=O.dot(o),g++}}const v=1+(t.margin??.08),p=(u-c)*v,d=(f-h)*v,x=Math.tan(vu.degToRad(this.camera.fov/2)),b=Math.max(d/2/x,p/2/(x*this.camera.aspect),t.minDistance??0),_=a.clone().multiplyScalar((c+u)/2).addScaledVector(l,(h+f)/2).addScaledVector(o,m/g),D=_.clone().addScaledVector(o,b);return{position:[D.x,D.y,D.z],target:[_.x,_.y,_.z]}}flyTo(e,t=550){var s;if((s=this.cancelFly)==null||s.call(this),t<=0)return this.setCameraPose(e),Promise.resolve();const i=this.getCameraPose();return new Promise(r=>{const o=performance.now();let a=0;this.cancelFly=()=>{cancelAnimationFrame(a),this.cancelFly=null,r()};const l=c=>{const u=Math.min(1,(c-o)/t),h=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2,f=(m,g)=>[m[0]+(g[0]-m[0])*h,m[1]+(g[1]-m[1])*h,m[2]+(g[2]-m[2])*h];this.setCameraPose({position:f(i.position,e.position),target:f(i.target,e.target)}),u<1?a=requestAnimationFrame(l):(this.cancelFly=null,r())};a=requestAnimationFrame(l)})}getCameraPose(){const e=this.camera.position,t=this.camera.getWorldDirection(new ee).add(e);return{position:[e.x,e.y,e.z],target:[t.x,t.y,t.z]}}footprint(e){const t=this.pxPerUnit,i=e.content.width/t,s=e.content.height/t,r=en/t,o=s/2+r,a=e.minimized?s/2:-s/2;return{x0:e.group.position.x-i/2,x1:e.group.position.x+i/2,y0:e.group.position.y+a,y1:e.group.position.y+o}}freeSpot(e,t={}){const i=this.pxPerUnit,s=(t.gap??24)/i,r=e.w/i,o=(e.h+en)/i,a=[...this.panels.values()].filter(_=>_.group.visible).map(_=>this.footprint(_)),l=[...this.panels.values()].map(_=>_.group.position.z),c=l.length?l.reduce((_,D)=>_+D,0)/l.length:0,u=(_,D)=>[_+r/2,D-en/i-e.h/i/2,c];if(!a.length)return{position:[0,0,0]};const h=a.reduce((_,D)=>({x0:Math.min(_.x0,D.x0),x1:Math.max(_.x1,D.x1),y0:Math.min(_.y0,D.y0),y1:Math.max(_.y1,D.y1)}),{x0:1/0,x1:-1/0,y0:1/0,y1:-1/0}),f=t.near?this.panels.get(t.near):void 0,m=f?(()=>{const _=this.footprint(f);return{x:(_.x0+_.x1)/2,y:(_.y0+_.y1)/2}})():{x:(h.x0+h.x1)/2,y:(h.y0+h.y1)/2},g=[],v=["right","below","left","above"],p=_=>v.indexOf(t.prefer??"right")===v.indexOf(_)?0:1+(v.indexOf(_)-v.indexOf(t.prefer??"right")+4)%4*.01;for(const _ of[...a,h]){const D=[_.x0,(_.x0+_.x1)/2-r/2,_.x1-r],T=[_.y1,(_.y0+_.y1)/2+o/2,_.y0+o];for(const E of T)g.push({x0:_.x1+s,y1:E,rank:p("right")}),g.push({x0:_.x0-s-r,y1:E,rank:p("left")});for(const E of D)g.push({x0:E,y1:_.y0-s,rank:p("below")}),g.push({x0:E,y1:_.y1+s+o,rank:p("above")})}const d=_=>a.every(D=>_.x0+r+s*.999<=D.x0||_.x0>=D.x1+s*.999||_.y1-o-s*.999>=D.y1||_.y1<=D.y0-s*.999);let x=null,b=1/0;for(const _ of g){if(!d(_))continue;const D=Math.hypot(_.x0+r/2-m.x,_.y1-o/2-m.y)+_.rank*.01;D<b-1e-9&&(b=D,x=_)}return{position:u(x.x0,x.y1)}}get expandedId(){var e;return((e=this.expandedState)==null?void 0:e.id)??null}get expansion(){return this.expandedState?{id:this.expandedState.id,pose:{position:[...this.expandedState.pose.position],target:[...this.expandedState.pose.target]}}:null}restoreExpansion(e,t){const i=this.panels.get(e);i&&(this.expandedState={id:e,pose:t},i.setMaximized(!0),this.invalidate())}expand(e,t={}){var r;const i=this.panels.get(e);if(!i)return Promise.resolve();this.expandedState?(this.expandedState.id!==e&&((r=this.panels.get(this.expandedState.id))==null||r.setMaximized(!1)),this.expandedState.id=e):this.expandedState={id:e,pose:this.getCameraPose()},i.minimized&&this.setPanelMinimized(e,!1),i.setMaximized(!0);const s=this.facingPose(e,{margin:t.margin??.03});return s?this.flyTo(s,t.ms??650):Promise.resolve()}unexpand(e,t={}){var s;const i=this.expandedState;return!i||e!==void 0&&i.id!==e?Promise.resolve():((s=this.panels.get(i.id))==null||s.setMaximized(!1),this.expandedState=null,this.flyTo(i.pose,t.ms??650))}toggleExpand(e,t={}){var i;return((i=this.expandedState)==null?void 0:i.id)===e?this.unexpand(e,t):this.expand(e,t)}addPopup(e,t={}){const i=this.freeSpot({w:e.content.width,h:e.content.height},{near:t.near,gap:t.gap,prefer:t.prefer}),s=this.addPanel({...e,position:i.position,rotationY:0,controls:e.controls??["minimize","maximize","close"]});return this.setFocus(e.id),t.zoom!==!1&&this.expand(e.id,{margin:t.margin,ms:t.ms}),s}closePanel(e,t={}){const i=this.unexpand(e,t);return this.removePanel(e),i}addPanel(e){if(this.panels.has(e.id))throw new Error(`CathodeStage3D: duplicate panel id "${e.id}"`);const t=new kE(this,e);return t.content.surface.setAnisotropy(this.renderer.capabilities.getMaxAnisotropy()),this.panels.set(e.id,t),this.scene.add(t.group),this.raise(t),this.invalidate(),t}removePanel(e){var i,s;const t=this.panels.get(e);t&&(((i=this.expandedState)==null?void 0:i.id)===e&&(this.expandedState=null),this.focusedId===e&&this.setFocus(null),this.hovered===t&&(this.hovered=null),this.pressed===t&&(this.pressed=null),this.lensPanel===t&&(this.lensPanel=null),((s=this.menu)==null?void 0:s.panel)===t&&this.menu.close(),this.scene.remove(t.group),t.dispose(),this.panels.delete(e),this.invalidate())}setPanelVisible(e,t){var s;const i=this.panels.get(e);i&&(i.setVisible(t),t||(this.focusedId===e&&this.setFocus(null),this.hovered===i&&(this.hovered=null),this.pressed===i&&(this.pressed=null),((s=this.dragging)==null?void 0:s.panel)===i&&(this.dragging=null)),this.invalidate())}setPanelMinimized(e,t){const i=this.panels.get(e);i&&(i.setMinimized(t),t&&(this.hovered===i&&(this.hovered=null),this.pressed===i&&(this.pressed=null)),this.invalidate())}setFocus(e){var s,r;if(this.focusedId===e){e&&this.raise(this.panels.get(e));return}const t=this.focusedId&&this.panels.get(this.focusedId);this.focusedId=e,t&&t.invalidateBar();const i=e?this.panels.get(e):null;i&&(this.raise(i),i.invalidateBar()),(r=(s=this.o).onFocus)==null||r.call(s,e),this.invalidate()}raise(e){e.body.renderOrder=e.bar.renderOrder=++this.raiseCounter,e.grip&&(e.grip.renderOrder=e.body.renderOrder+.5)}getLayout(){const e={};for(const[t,i]of this.panels)e[t]={x:i.group.position.x,y:i.group.position.y,z:i.group.position.z,rotY:i.group.rotation.y,visible:i.visible,minimized:i.minimized,...i.resizable?{size:{w:i.content.width,h:i.content.height}}:{}};return e}applyLayout(e){for(const[t,i]of Object.entries(e)){const s=this.panels.get(t);s&&(s.group.position.set(i.x??s.group.position.x,i.y??s.group.position.y,i.z??s.group.position.z),i.rotY!==void 0&&(s.group.rotation.y=i.rotY),i.visible!==void 0&&this.setPanelVisible(t,i.visible),i.minimized!==void 0&&this.setPanelMinimized(t,i.minimized),i.size&&s.resize(i.size.w,i.size.h))}this.invalidate()}invalidate(){this.raf||this.rendering||(this.raf=requestAnimationFrame(()=>{this.raf=0,this.frame()}))}frame(){var e;this.rendering=!0;for(const t of this.panels.values())t.paintIfDirty();(e=this.controls)==null||e.update(),this.renderer.render(this.scene,this.camera),this.rendering=!1}resize(){const e=this.o.container.clientWidth,t=this.o.container.clientHeight;!e||!t||(this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.invalidate())}setRay(e,t){const i=this.canvas.getBoundingClientRect();this.ndc.set((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1),this.ray.setFromCamera(this.ndc,this.camera)}contentAt(e,t,i){this.setRay(t,i);const s=this.ray.intersectObject(e.body)[0];return s!=null&&s.uv?e.content.surface.contentPoint(s.uv.x,s.uv.y):null}hitScaleAt(e,t,i){const s=this.contentAt(e,t-4,i),r=this.contentAt(e,t+4,i);return!s||!r?1:Math.max(1,Math.abs(r.x-s.x)/8)}edgeAt(e,t,i,s){if(!e.resizable||e.minimized)return null;const r=this.touchPointer,o=r?IE:LE,a=r?FE:UE,l=e.content.width,c=e.content.height,u=-en,h=i<a,f=i>l-a,m=s<u+a,g=s>c-a,v=i<o,p=i>l-o,d=s<u+o,x=s>c-o;return m&&h?"nw":m&&f?"ne":g&&h?"sw":g&&f?"se":d?"n":x?"s":v?"w":p?"e":null}pick(e,t){this.setRay(e,t);const i=[];for(const g of this.panels.values())g.visible&&(g.minimized||i.push(g.body),i.push(g.bar));const s=this.ray.intersectObjects(i,!1);if(!s.length)return null;const r=s[0].distance;let o=s[0];for(const g of s)g.distance-r<.001&&g.object.renderOrder>o.object.renderOrder&&(o=g);const a=o.object.userData.panel,l=o.object===a.bar?"bar":"body",c=l==="body"&&o.uv?a.content.surface.contentPoint(o.uv.x,o.uv.y):null,u=l==="bar"&&o.uv?a.controlAt(o.uv.x*a.content.width,(1-o.uv.y)*en):null,h=l==="bar"&&o.uv&&!u?a.actionAt(o.uv.x*a.content.width,(1-o.uv.y)*en):null,f=l==="body"&&a.resizable&&!a.minimized&&!!o.uv&&o.uv.x*a.content.width>a.content.width-Xs&&(1-o.uv.y)*a.content.height>a.content.height-Xs,m=o.uv?this.edgeAt(a,l,o.uv.x*a.content.width,l==="bar"?(1-o.uv.y)*en-en:(1-o.uv.y)*a.content.height):null;return{panel:a,part:l,content:c,control:m?null:u,action:m?null:h,handle:f,edge:m,uv:o.uv?{x:o.uv.x,y:o.uv.y}:null}}clientPointForContent(e,t,i){const s=this.panels.get(e);if(!s)return null;const r=s.content.surface,o=s.content.width,a=s.content.height;let l=t/o,c=1-i/a;const u=(g,v)=>r.contentPoint(g,v);for(let g=0;g<12;g++){const v=u(l,c);if(!v){l=.5+(l-.5)*.8,c=.5+(c-.5)*.8;continue}const p=v.x-t,d=v.y-i;if(Math.hypot(p,d)<.05)break;const x=1e-4,b=u(l+x,c),_=u(l,c+x);if(!b||!_)break;const D=(b.x-v.x)/x,T=(_.x-v.x)/x,E=(b.y-v.y)/x,I=(_.y-v.y)/x,y=D*I-T*E;if(Math.abs(y)<1e-9)break;l-=(I*p-T*d)/y,c-=(-E*p+D*d)/y}const h=u(l,c);if(!h||Math.hypot(h.x-t,h.y-i)>1.5)return null;s.group.updateWorldMatrix(!0,!0);const f=s.body.localToWorld(new ee((l-.5)*(o/this.pxPerUnit),(c-.5)*(a/this.pxPerUnit),0));f.project(this.camera);const m=this.canvas.getBoundingClientRect();return{x:m.left+(f.x+1)/2*m.width,y:m.top+(1-f.y)/2*m.height}}clientPointForHandle(e){const t=this.panels.get(e);if(!t||!t.resizable)return null;t.group.updateWorldMatrix(!0,!0);const i=this.pxPerUnit,s=t.body.localToWorld(new ee((t.content.width/2-Xs/2)/i,-(t.content.height/2-Xs/2)/i,0)).project(this.camera),r=this.canvas.getBoundingClientRect();return{x:r.left+(s.x+1)/2*r.width,y:r.top+(1-s.y)/2*r.height}}clientPointForAction(e,t){const i=this.panels.get(e),s=i==null?void 0:i.actionRects().find(l=>l.id===t);if(!i||!s)return null;i.group.updateWorldMatrix(!0,!0);const r=this.pxPerUnit,o=i.bar.localToWorld(new ee((s.x+s.w/2-i.content.width/2)/r,-(s.y+s.h/2-en/2)/r,0)).project(this.camera),a=this.canvas.getBoundingClientRect();return{x:a.left+(o.x+1)/2*a.width,y:a.top+(1-o.y)/2*a.height}}clientPointForControl(e,t){const i=this.panels.get(e),s=i==null?void 0:i.controlRect(t);if(!i||!s)return null;i.group.updateWorldMatrix(!0,!0);const r=this.pxPerUnit,o=new ee((s.x+s.w/2-i.content.width/2)/r,0,0);o.y=(en/2-(s.y+s.h/2))/r;const a=i.bar.localToWorld(o).project(this.camera),l=this.canvas.getBoundingClientRect();return{x:l.left+(a.x+1)/2*l.width,y:l.top+(1-a.y)/2*l.height}}clientPointForBar(e){const t=this.panels.get(e);if(!t)return null;t.group.updateWorldMatrix(!0,!0);const i=t.bar.getWorldPosition(new ee).project(this.camera),s=this.canvas.getBoundingClientRect();return{x:s.left+(i.x+1)/2*s.width,y:s.top+(1-i.y)/2*s.height}}send(e,t,i,s={}){var a,l;const r=this.contentAt(e,i.clientX,i.clientY),o={kind:t,x:r?r.x:-1,y:r?r.y:-1,hitScale:r?this.hitScaleAt(e,i.clientX,i.clientY):1,clientX:i.clientX,clientY:i.clientY,deltaX:s.deltaX??0,deltaY:s.deltaY??0,detail:t==="click"?i.detail??0:0,shiftKey:!!i.shiftKey};return((l=(a=e.content).pointer)==null?void 0:l.call(a,o))??null}setCursor(e){e!==this.lastCursor&&(this.lastCursor=e,this.o.onCursor?this.o.onCursor(e):this.canvas.style.cursor=e)}setHover(e,t){this.hovered&&this.hovered!==e&&this.send(this.hovered,"leave",t??{clientX:-1,clientY:-1}),this.hovered=e,e||(this.setCursor(""),this.setLens(null))}accepts(e){return!this.passThrough||!this.o.shouldHandle||this.o.shouldHandle(e.target)}onPointerDown(e){var i;if(e.button!==0||!this.accepts(e))return;if(this.touchPointer=e.pointerType==="touch",(i=this.menu)!=null&&i.isOpen){const s=this.pickMenu(e.clientX,e.clientY);if(s){e.preventDefault(),e.stopPropagation(),this.suppressClick=!0,this.menuAct(s);return}this.menu.close(),this.invalidate()}this.passThrough||this.canvas.focus({preventScroll:!0});const t=this.pick(e.clientX,e.clientY);if(!t){this.passThrough&&this.setFocus(null);return}this.passThrough&&(e.stopPropagation(),this.swallowClick=!0),this.controls&&(this.controls.enabled=!1),this.setFocus(t.panel.id),this.suppressClick=!1,t.edge?(this.startResize(t.panel,t.edge),this.setCursor(fd[t.edge])):t.part==="bar"&&(t.control||t.action)?(this.pressedControl={panel:t.panel,control:t.control,action:t.action},this.setCursor("pointer")):t.part==="bar"?(this.startDrag(t.panel),this.setCursor("grabbing")):(this.pressed=t.panel,this.send(t.panel,"down",e))}onPointerMove(e){var s;if(this.resizing){this.resizeTo(e);return}if(this.dragging){this.dragTo(e);return}if(this.pressed){this.send(this.pressed,"drag",e);return}if(this.pressedControl)return;if(!this.accepts(e)){this.setHover(null,e),this.setHoverBar(null,null),this.setHoverGrip(null);return}if((s=this.menu)!=null&&s.isOpen){const r=this.pickMenu(e.clientX,e.clientY);if(this.menu.setHover(r),r){this.setHover(null,e),this.setHoverBar(null,null),this.setHoverGrip(null),this.setLens(null),this.setCursor("pointer");return}}this.touchPointer=e.pointerType==="touch";const t=this.pick(e.clientX,e.clientY);if(this.setLens(t&&t.part==="body"&&!t.edge?t:null),this.setHoverGrip(t!=null&&t.handle?t.panel:null),this.setHover(t&&t.part==="body"&&!t.edge?t.panel:null,e),this.setHoverBar(t&&t.part==="bar"?t.panel:null,(t==null?void 0:t.control)??null,(t==null?void 0:t.action)??null),!t){this.setCursor("");return}if(t.edge){this.setCursor(fd[t.edge]);return}if(t.part==="bar"){this.setCursor(t.control||t.action?"pointer":"grab");return}const i=this.send(t.panel,"move",e);i&&this.setCursor(i)}setHoverBar(e,t,i=null){this.hoverBar&&this.hoverBar!==e&&this.hoverBar.setHoverControl(null,null),this.hoverBar=e,e==null||e.setHoverControl(t,i)}setHoverGrip(e){this.hoverGrip&&this.hoverGrip!==e&&this.hoverGrip.setHoverGrip(!1),this.hoverGrip=e,e==null||e.setHoverGrip(!0)}onPointerUp(e){var t,i,s,r;if(this.pressedControl=null,this.resizing){const o=this.resizing;if(this.resizing=null,o.moved){this.suppressClick=!0;const a=o.panel.group.position;(i=(t=this.o).onPanelResized)==null||i.call(t,o.panel.id,{w:o.panel.content.width,h:o.panel.content.height},{x:a.x,y:a.y,z:a.z})}this.setCursor("")}if(this.dragging){this.dragging.moved&&(this.suppressClick=!0);const o=this.dragging.panel;this.dragging=null,this.setCursor(""),(r=(s=this.o).onPanelMoved)==null||r.call(s,o.id,{x:o.group.position.x,y:o.group.position.y,z:o.group.position.z})}this.pressed&&(this.send(this.pressed,"up",e),this.pressed=null),this.controls&&(this.controls.enabled=!0)}onClick(e){var i,s,r,o,a,l;if(!this.accepts(e))return;if(this.passThrough&&this.swallowClick&&(this.swallowClick=!1,e.stopPropagation()),this.suppressClick){this.suppressClick=!1;return}const t=this.pick(e.clientX,e.clientY);t&&this.passThrough&&e.stopPropagation(),t&&t.part==="body"&&this.send(t.panel,"click",e),t&&t.part==="bar"&&(t.control?(s=(i=this.o).onPanelControl)==null||s.call(i,t.panel.id,t.control):t.action?(o=(r=this.o).onPanelAction)==null||o.call(r,t.panel.id,t.action):e.detail>=2&&((l=(a=this.o).onPanelActivate)==null||l.call(a,t.panel.id)))}onWheel(e){if(!this.accepts(e))return;const t=this.pick(e.clientX,e.clientY);!t||t.part!=="body"||(e.preventDefault(),e.stopImmediatePropagation(),this.send(t.panel,"wheel",e,{deltaX:e.deltaX,deltaY:e.deltaY}))}onKey(e){if(this.passThrough){const i=e.target;if(i&&(i.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(i.tagName)))return}if(this.menu){if(e.key==="Escape"&&this.menu.isOpen){this.menu.close(),this.invalidate();return}if(e.metaKey&&e.shiftKey&&/^[=+\-_]$/.test(e.key)){const i=this.menu.panel??this.hovered;if(i){e.preventDefault(),this.stepBend(i,e.key==="="||e.key==="+"?yr:-yr);return}}}const t=this.focusedId?this.panels.get(this.focusedId):null;t!=null&&t.content.key&&(t.content.key(e),t.invalidate())}onContextMenu(e){if(!this.menu)return;if(!this.accepts(e)){this.menu.close(),this.invalidate();return}if(this.dragging||this.resizing)return;const t=this.pick(e.clientX,e.clientY);if(!t){this.openSceneMenu(e);return}e.preventDefault(),e.stopPropagation(),this.setFocus(t.panel.id);const i=t.panel.content.width,s=t.panel.content.height,r=t.part==="body"&&t.uv||t.uv?t.uv.x*i:0,o=t.part==="body"&&t.uv?(1-t.uv.y)*s:0;this.menu.open(t.panel,r,o,t.panel.display),this.invalidate()}openDisplayMenu(e,t=8,i=8){const s=this.panels.get(e);!this.menu||!s||(this.menu.open(s,t,i,s.display),this.invalidate())}setMenuColors(e){var t;(t=this.menu)==null||t.setColors(e),this.invalidate()}setBarColors(e){this.barColors={...this.barColors,...e};for(const t of this.panels.values())t.invalidateBar();this.invalidate()}setBarStyle(e){if(this.barStyle!==e){this.barStyle=e;for(const t of this.panels.values())t.invalidateBar();this.invalidate()}}closeDisplayMenu(){var e;(e=this.menu)!=null&&e.isOpen&&(this.menu.close(),this.invalidate())}get displayMenuPanel(){var e;return((e=this.menu)==null?void 0:e.panel)??null}pickMenu(e,t){var s;if(!((s=this.menu)!=null&&s.isOpen))return null;this.setRay(e,t);const i=this.ray.intersectObject(this.menu.mesh,!1)[0];return i!=null&&i.uv?this.menu.rowAtUV(i.uv.x,i.uv.y):null}clientPointForMenuRow(e){var o;if(!((o=this.menu)!=null&&o.isOpen))return null;const{x:t,y:i}=Tr.rowCentre(e);this.menu.mesh.updateWorldMatrix(!0,!1);const s=this.menu.mesh.localToWorld(new ee((t-Tr.width/2)/this.pxPerUnit,(Tr.height/2-i)/this.pxPerUnit,0)).project(this.camera),r=this.canvas.getBoundingClientRect();return{x:r.left+(s.x+1)/2*r.width,y:r.top+(1-s.y)/2*r.height}}openSceneMenu(e){const t=this.menu;if(typeof this.o.displayMenu=="object"&&this.o.displayMenu.scene===!1){t.isOpen&&(t.close(),this.invalidate());return}const i=[...this.panels.values()].filter(o=>o.visible);if(!i.length){t.isOpen&&(t.close(),this.invalidate());return}this.setRay(e.clientX,e.clientY);const s=i.reduce((o,a)=>o+a.group.position.z,0)/i.length,r=new ee;if(!this.ray.ray.intersectPlane(new Qn(new ee(0,0,1),-s),r)){t.isOpen&&(t.close(),this.invalidate());return}e.preventDefault(),e.stopPropagation(),this.setFocus(null),t.openAll(this.scene,r,this.allDisplay(),()=>this.invalidate()),this.invalidate()}allDisplay(){const e=[...this.panels.values()].filter(t=>t.visible);return{scanlines:e.every(t=>t.display.scanlines),glow:e.every(t=>t.display.glow),magnify:e.every(t=>t.display.magnify),curvature:Math.round(e.reduce((t,i)=>t+i.display.curvature,0)/Math.max(1,e.length))}}menuAct(e){var s,r;if((s=this.menu)!=null&&s.all){const o=[...this.panels.values()].filter(l=>l.visible),a=this.allDisplay();for(const l of o)e==="curve-"||e==="curve+"?this.stepBend(l,e==="curve+"?yr:-yr):this.applyDisplay(l,{[e]:!a[e]});this.menu.update(this.allDisplay());return}const t=(r=this.menu)==null?void 0:r.panel;if(!t)return;const i=t.display;if(e==="curve-"||e==="curve+"){this.stepBend(t,e==="curve+"?yr:-yr);return}this.applyDisplay(t,{[e]:!i[e]})}stepBend(e,t){this.applyDisplay(e,{curvature:Math.max(RE,Math.min(PE,e.display.curvature+t))})}applyDisplay(e,t){var i,s,r;e.setDisplay(t),((i=this.menu)==null?void 0:i.panel)===e&&this.menu.update(e.display),(r=(s=this.o).onPanelDisplay)==null||r.call(s,e.id,e.display),this.invalidate()}setLens(e){const t=e&&e.uv&&e.panel.display.magnify?e.panel:null;this.lensPanel&&this.lensPanel!==t&&(this.lensPanel.content.surface.setLens(null),this.lensPanel.invalidate()),this.lensPanel=t,t&&e.uv&&(t.content.surface.setLens({x:e.uv.x,y:e.uv.y}),t.invalidate())}startResize(e,t){var m;(m=this.menu)==null||m.close(),e.group.updateWorldMatrix(!0,!0);const i=e.group.getWorldQuaternion(new bi),s=new ee(1,0,0).applyQuaternion(i),r=new ee(0,1,0).applyQuaternion(i),o=new ee(0,0,1).applyQuaternion(i),a=this.pxPerUnit,l=e.body.localToWorld(new ee(-e.content.width/a/2,e.content.height/a/2,0)),c=new Qn().setFromNormalAndCoplanarPoint(o,l),u=new ee;let h=0,f=0;if(this.ray.ray.intersectPlane(c,u)){const g=u.sub(l);h=g.dot(s)*a,f=-g.dot(r)*a}this.resizing={panel:e,edge:t,tl:l,right:s,up:r,plane:c,w0:e.content.width,h0:e.content.height,u0:h,v0:f,moved:!1}}resizeTo(e){const t=this.resizing;this.setRay(e.clientX,e.clientY);const i=new ee;if(!this.ray.ray.intersectPlane(t.plane,i))return;const s=this.pxPerUnit,r=i.sub(t.tl),o=r.dot(t.right)*s-t.u0,a=-r.dot(t.up)*s-t.v0,l=t.panel,c=_=>Math.round(Math.min(l.maxSize.w,Math.max(l.minSize.w,_))),u=_=>Math.round(Math.min(l.maxSize.h,Math.max(l.minSize.h,_))),h=t.edge.includes("w"),f=t.edge.includes("e"),m=t.edge.includes("n"),g=t.edge.includes("s"),v=h?c(t.w0-o):f?c(t.w0+o):t.w0,p=m?u(t.h0-a):g?u(t.h0+a):t.h0;if(v===l.content.width&&p===l.content.height)return;const d=h?t.w0-v:0,x=m?t.h0-p:0,b=t.tl.clone().addScaledVector(t.right,d/s).addScaledVector(t.up,-x/s);l.group.position.copy(b).addScaledVector(t.right,v/s/2).addScaledVector(t.up,-p/s/2),l.resize(v,p),t.moved=!0}startDrag(e){var o;(o=this.menu)==null||o.close(),e.group.updateWorldMatrix(!0,!0);const t=new ee(0,0,1).applyQuaternion(e.group.quaternion),i=new Qn().setFromNormalAndCoplanarPoint(t,e.group.position),s=new ee,r=new ee;this.ray.ray.intersectPlane(i,s)&&r.copy(e.group.position).sub(s),this.dragging={panel:e,plane:i,offset:r,moved:!1}}dragTo(e){const t=this.dragging;this.setRay(e.clientX,e.clientY);const i=new ee;this.ray.ray.intersectPlane(t.plane,i)&&(t.panel.group.position.copy(i.add(t.offset)),t.moved=!0,this.invalidate())}dispose(){var e,t,i;(e=this.cancelFly)==null||e.call(this),cancelAnimationFrame(this.raf),this.resizeObserver.disconnect();for(const s of this.disposers)s();for(const s of[...this.panels.values()])this.removePanel(s.id);(t=this.menu)==null||t.dispose(),(i=this.controls)==null||i.dispose();try{this.renderer.forceContextLoss()}catch{}this.renderer.dispose(),this.canvas.remove()}}function HE(n){const e=ol();return e.run(()=>{const t=Ce(0),i=Ce(0),s=Ce(0),r=Ce(-1),o=new Map,a=()=>{var x;return((x=n.minCellW)==null?void 0:x.call(n))??210},l=()=>{var x;return((x=n.cellAspect)==null?void 0:x.call(n))??.6},c=()=>sh({count:n.cells().length,width:t.value,minCellW:a(),cellAspect:l(),scrollY:s.value}),u=()=>Um(c().totalH,i.value);je([n.cells,n.theme,()=>{var x;return(x=n.showVolume)==null?void 0:x.call(n)},()=>{var x;return(x=n.volumeFraction)==null?void 0:x.call(n)},()=>{var x;return(x=n.slotW)==null?void 0:x.call(n)},()=>{var x;return(x=n.colors)==null?void 0:x.call(n)},a,l],()=>{s.value=Math.min(s.value,u()),n.host.redraw()}),je([s,r],()=>n.host.redraw());function h(x,b){t.value=x,i.value=b,s.value=Math.min(s.value,u()),n.host.redraw()}function f(x){const b=u();return b<=0?!1:(s.value=Math.max(0,Math.min(b,s.value+x)),!0)}function m(x,b){const _=Eu(c().rects,x,b);return _>=0?n.cells()[_].id:null}function g(x,b){const _=Eu(c().rects,x,b);return r.value=_,_}function v(){r.value=-1}function p(x,{dpr:b,glow:_}){var D,T,E,I;Fm(x,{cells:n.cells(),theme:n.theme(),glow:_,showVolume:((D=n.showVolume)==null?void 0:D.call(n))??!0,volumeFraction:((T=n.volumeFraction)==null?void 0:T.call(n))??.22,slotW:((E=n.slotW)==null?void 0:E.call(n))??3,colors:(I=n.colors)==null?void 0:I.call(n),hoveredCell:r.value,scrollY:s.value,minCellW:a(),cellAspect:l(),dpr:b},o)}function d(){o.clear(),e.stop()}return{viewW:t,viewH:i,scrollY:s,hoveredCell:r,layout:c,maxScroll:u,setViewport:h,wheel:f,cellIdAt:m,hover:g,leave:v,paint:p,dispose:d}})}function VE(n){let e=()=>{};const t=n.theme??"phosphor",i=bm({columnDefs:()=>n.columnDefs,defaultColDef:()=>n.defaultColDef,rowData:()=>n.rowData,pinnedBottomRowData:()=>n.pinnedBottomRowData,rowHeight:()=>n.rowHeight??28,theme:()=>t,emit:n.emit??(()=>{}),host:{redraw:()=>e()}});i.init(),i.setViewport(n.width,n.height,n.width,n.height);const s=new ts({mode:"world",paint:(l,c)=>i.paint(l,c)}),r=l=>{const c={cx:l.x,cy:l.y,hitScale:l.hitScale};switch(l.kind){case"move":return i.resizing?null:i.hover(c);case"leave":return i.leave(),null;case"down":return i.pointerDown(c,l.clientX,l.clientY),null;case"drag":return i.globalMove(l.clientX,l.clientY),null;case"up":return i.globalUp(),null;case"click":return i.click(c,{shiftKey:l.shiftKey,detail:l.detail}),null;case"wheel":return i.wheel(l.deltaX,l.deltaY,l.shiftKey),null}},o=l=>{if(i.activeFilter.value){if(l.key==="Escape"){l.preventDefault(),i.clearFilter();return}if(l.key==="Enter"){l.preventDefault(),i.closeFilter();return}if(l.key==="Backspace"){l.preventDefault(),i.setFilterText(i.filterPopupValue.value.slice(0,-1)),e();return}if(l.key.length===1&&!l.ctrlKey&&!l.metaKey){l.preventDefault(),i.setFilterText(i.filterPopupValue.value+l.key),e();return}}i.keyDown(l)},a={model:i,surface:s,width:n.width,height:n.height,attach:l=>{e=l},pointer:r,key:o,resize(l,c){a.width=l,a.height=c,i.setViewport(l,c,l,c),e()},dispose:()=>{i.dispose(),s.dispose()}};return a}function gd(n){let e=()=>{};const t=ll({entries:n.entries,theme:n.theme??"phosphor",showTimestamps:n.showTimestamps,formatTs:n.formatTs,wordWrap:n.wordWrap,maxLines:n.maxLines}),i=Em({entries:()=>t.entries,theme:()=>t.theme??"phosphor",showTimestamps:()=>t.showTimestamps??!0,formatTs:()=>t.formatTs,wordWrap:()=>t.wordWrap??!0,maxLines:()=>t.maxLines??0,host:{redraw:()=>e()}});i.setViewport(n.width,n.height),i.scrollToBottom();const s=new ts({mode:"world",paint:(c,u)=>i.paint(c,u)});let r={x:0,y:0},o=!1;const a=c=>{switch(c.kind){case"move":return i.hover(c.x<0?-1:c.y),null;case"leave":return i.leave(),null;case"down":return r={x:c.clientX,y:c.clientY},o=!1,i.panStart(c.clientX*c.hitScale,c.clientY*c.hitScale),null;case"drag":return Math.hypot(c.clientX-r.x,c.clientY-r.y)>4&&(o=!0),i.panMove(c.clientX*c.hitScale,c.clientY*c.hitScale),null;case"up":return i.panEnd(),null;case"click":return o||i.click(c.x<0?-1:c.y,c.shiftKey),o=!1,null;case"wheel":return i.wheel(c.deltaX,c.deltaY,c.shiftKey),null}},l={model:i,surface:s,width:n.width,height:n.height,attach:c=>{e=c},pointer:a,key:c=>i.keyDown(c),update(c){Object.assign(t,c),e()},resize(c,u){l.width=c,l.height=u,i.setViewport(c,u),e()},dispose:()=>{i.dispose(),s.dispose()}};return l}function vd(n){let e=()=>{};const t=ll({candles:n.candles,theme:n.theme,slotW:n.slotW,showVolume:n.showVolume,volumeFraction:n.volumeFraction,overlays:n.overlays,markers:n.markers,compact:n.compact,colors:n.colors}),i=Rm({candles:()=>t.candles,theme:()=>t.theme??"phosphor",slotW:()=>t.slotW??8,showVolume:()=>t.showVolume??!0,volumeFraction:()=>t.volumeFraction??Tm,overlays:()=>t.overlays,markers:()=>t.markers,compact:()=>t.compact??!1,colors:()=>t.colors,host:{redraw:()=>e()}});i.setViewport(n.width,n.height);const s=new ts({mode:"world",paint:(a,l)=>i.paint(a,l)}),r=a=>{switch(a.kind){case"move":return i.hoverAt(a.x,a.y),null;case"leave":return i.leave(),null;case"down":return i.panStart(a.clientX*a.hitScale),null;case"drag":return i.panMove(a.clientX*a.hitScale),null;case"up":return i.panEnd(),null;case"wheel":return i.wheel(a.deltaX,a.deltaY,a.shiftKey,a.x),null}},o={model:i,surface:s,width:n.width,height:n.height,attach:a=>{e=a},pointer:r,key:a=>i.keyDown(a),update(a){Object.assign(t,a),e()},resize(a,l){o.width=a,o.height=l,i.setViewport(a,l),e()},dispose:()=>{i.dispose(),s.dispose()}};return o}function GE(n){let e=()=>{};const t=ll({cells:n.cells,theme:n.theme,showVolume:n.showVolume,volumeFraction:n.volumeFraction,slotW:n.slotW,minCellW:n.minCellW,cellAspect:n.cellAspect,colors:n.colors}),i=HE({cells:()=>t.cells,theme:()=>t.theme??"phosphor",showVolume:()=>t.showVolume??!0,volumeFraction:()=>t.volumeFraction??.22,slotW:()=>t.slotW??3,colors:()=>t.colors,minCellW:()=>t.minCellW??210,cellAspect:()=>t.cellAspect??.6,host:{redraw:()=>e()}});i.setViewport(n.width,n.height);const s=new ts({mode:"world",paint:(a,l)=>i.paint(a,l)}),r=a=>{var l;switch(a.kind){case"move":return i.hover(a.x,a.y)>=0?"pointer":null;case"leave":return i.leave(),null;case"click":{const c=i.cellIdAt(a.x,a.y);return c&&((l=n.onCellClick)==null||l.call(n,c)),null}case"wheel":return i.wheel(a.deltaY),null;default:return null}},o={model:i,surface:s,width:n.width,height:n.height,attach:a=>{e=a},pointer:r,update(a){Object.assign(t,a),e()},resize(a,l){o.width=a,o.height=l,i.setViewport(a,l),e()},dispose:()=>{i.dispose(),s.dispose()}};return o}function WE(n){let e=()=>{},t={...n};const i=()=>((t.min??-1)+(t.max??1))/2;let s=t.animate===!1?t.value:i(),r=0;const o=new ts({mode:"world",paint:(c,{dpr:u,glow:h})=>{Nm(c,{dpr:u,theme:t.theme??"none",colors:t.colors,glow:h,shown:s,value:t.value,min:t.min??-1,max:t.max??1,readout:t.readout,stance:t.stance,sub:t.sub,leftLabel:t.leftLabel??"−",rightLabel:t.rightLabel??"+",sideLetters:t.sideLetters??["−","+"],marks:t.marks??[],meter:t.meter??null,caption:t.caption,note:t.note,items:t.items??[],emptyText:t.emptyText})}}),a=()=>{if(cancelAnimationFrame(r),t.animate===!1){s=t.value,e();return}const c=()=>{const u=t.value-s;if(Math.abs(u)<.004){s=t.value,e();return}s+=u*.18,e(),r=requestAnimationFrame(c)};r=requestAnimationFrame(c)},l={surface:o,width:n.width,height:n.height,attach:c=>{e=c,a()},resize(c,u){l.width=c,l.height=u,e()},update(c){const u=c.value!==void 0&&c.value!==t.value;t={...t,...c},u||c.animate!==void 0?a():e()},get shown(){return s},dispose:()=>{cancelAnimationFrame(r),e=()=>{},o.dispose()}};return l}const ms=300,XE=36e5,YE=Date.UTC(2026,9,1,0,0,0);let vc=20261122;const Ea=()=>(vc=vc*1664525+1013904223>>>0,vc/4294967296),Dn=[];let _d=100;for(let n=0;n<ms;n++){const e=_d,t=e*(1+(Ea()-.48)*.02+Math.sin(n/17)*.002),i=Math.max(e,t)*(1+Ea()*.006),s=Math.min(e,t)*(1-Ea()*.006);Dn.push({start:YE+n*XE,open:e,high:i,low:s,close:t,volume:800+Math.round(Ea()*2200)}),_d=t}const km=n=>Dn.map((e,t)=>t<n-1?NaN:Dn.slice(t-n+1,t+1).reduce((i,s)=>i+s.close,0)/n),Na=km(20),xd=Dn.map((n,e)=>e<19?NaN:Math.sqrt(Dn.slice(e-19,e+1).reduce((t,i)=>t+(i.close-Na[e])**2,0)/20)),$E=[{kind:"band",upper:Na.map((n,e)=>n+2*xd[e]),lower:Na.map((n,e)=>n-2*xd[e]),middle:Na,color:"#6ee7a7"},{kind:"line",data:km(50),color:"#fbbf24",label:"SMA50"},{kind:"hline",price:Dn[ms-1].close,color:"#60a5fa",label:"last"}],qE=[{timestamp:Dn[ms-40].start,price:Dn[ms-40].low,kind:"entry"},{timestamp:Dn[ms-12].start,price:Dn[ms-12].high,kind:"exit"},{timestamp:Dn[ms-90].start,price:Dn[ms-90].low,kind:"entry",label:"E"}];function KE(n){return Array.from({length:n},(e,t)=>{const i=Dn.slice(t*7,t*7+70),s=t%3===0;return{id:`P${t}`,title:t%5===4?`Will the long question number ${t} resolve before the end of the quarter?`:`AAPL${t}`,badge:t%2?"EQ":"₿",note:`${t%2?"-":"+"}${(t*.37+.2).toFixed(2)}%`,noteColor:t%2?"#e74c3c":"#00bc8c",open:s,candles:i,overlays:s?[{kind:"hline",price:i[20].close,color:"#5b8ff9",dashed:!1,label:"entry"}]:[]}})}const jE={class:"ws3d-bar"},ZE=["aria-pressed"],JE={key:0,class:"ws3d-caption",role:"status"},QE={key:1,class:"ws3d-hint ws3d-hint-touch"},yd=26,eT=9e3,tT=hi({__name:"Workspace3D",props:{theme:{}},setup(n){const e=n,t=Ce(null),i=Ce(""),s=Ce(!1),r=Ce(!1),o={paper:{bars:{bg:"#e6edf6",bgFocused:"#f3f7fc",line:"#b9c7da",lineFocused:"#2f6fd0",text:"#5a6b80",textFocused:"#1d2b3d",title:"#2f6fd0",titleFocused:"#1f56ad",box:"#b9c7da",boxFocused:"#8aa0bd",accent:"#1f9d66",accentText:"#0b2a1a"},menu:{bg:"#f8fafd",border:"#b9c7da",text:"#1d2b3d",muted:"#6b7c92",accent:"#2f6fd0",divider:"#d6dfeb",hover:"rgba(47,111,208,0.10)"},bg:"radial-gradient(ellipse at 50% 30%, #fbfdff 0%, #eaf1fa 55%, #d3e0f1 100%)",dot:"rgba(47,111,208,0.16)",floor:"#2f6fd0",floorAlpha:.55,panel:{curvature:5,scanlines:!1,glow:!1},up:"#16794f",down:"#c0392b",surface:"#f7fafe",ui:{ink:"#2f6fd0",btnBg:"rgba(255,255,255,0.75)",btnBorder:"#b9c7da",btnInk:"#33465e",btnHoverInk:"#fff",capBg:"rgba(31,86,173,0.92)",capInk:"#fff",hint:"#5a6b80"}},none:{bars:{bg:"#12122a",bgFocused:"#181840",line:"#26324a",lineFocused:"#40a0f0",text:"#6a85a8",textFocused:"#b8d0ea",title:"#40a0f0",titleFocused:"#7cc4ff",box:"#26324a",boxFocused:"#3a5a80",accent:"#00bc8c",accentText:"#e8fff6"},menu:{bg:"#10182a",border:"#2a3a55",text:"#c0d0e0",muted:"#6a7f96",accent:"#40a0f0",divider:"#1e2a3a",hover:"rgba(255,255,255,0.07)"},bg:"radial-gradient(ellipse at 50% 30%, #131c33 0%, #0a1020 60%, #060a14 100%)",dot:"rgba(64,160,240,0.14)",floor:"#40a0f0",floorAlpha:.5,panel:{curvature:8,scanlines:!0,glow:!1},up:"#00bc8c",down:"#e74c3c",surface:"#0b1322",ui:{ink:"#40a0f0",btnBg:"rgba(16,24,42,0.78)",btnBorder:"#2a3a55",btnInk:"#a8c4e4",btnHoverInk:"#06101e",capBg:"rgba(64,160,240,0.95)",capInk:"#06101e",hint:"#6a85a8"}},phosphor:{bars:{},menu:{},bg:"radial-gradient(ellipse at 50% 30%, #0e1a22 0%, #070d12 60%, #04080b 100%)",dot:"rgba(110,231,167,0.14)",floor:"#6ee7a7",floorAlpha:.5,panel:{curvature:10,scanlines:!0,glow:!0},up:"#6ee7a7",down:"#f87171",surface:"#050c09",ui:{ink:"#6ee7a7",btnBg:"rgba(8,19,14,0.7)",btnBorder:"#2f6b4c",btnInk:"#9fd9bd",btnHoverInk:"#06150e",capBg:"rgba(110,231,167,0.95)",capInk:"#06150e",hint:"#6fae8f"}},amber:{bars:{bg:"#1a1205",bgFocused:"#271a07",line:"#5e4310",lineFocused:"#ffcc33",text:"#b8883a",textFocused:"#ffd983",title:"#ffcc33",titleFocused:"#ffe08a",box:"#5e4310",boxFocused:"#8a6418",accent:"#ffcc33",accentText:"#2a1c04"},menu:{bg:"#1a1205",border:"#5e4310",text:"#ffd983",muted:"#b8883a",accent:"#ffcc33",divider:"#3a2a0a",hover:"rgba(255,204,51,0.10)"},bg:"radial-gradient(ellipse at 50% 30%, #20160a 0%, #120c04 60%, #0a0702 100%)",dot:"rgba(255,204,51,0.13)",floor:"#ffb62e",floorAlpha:.5,panel:{curvature:10,scanlines:!0,glow:!0},up:"#ffcc33",down:"#d9531e",surface:"#130d04",ui:{ink:"#ffcc33",btnBg:"rgba(26,18,5,0.78)",btnBorder:"#5e4310",btnInk:"#e0b560",btnHoverInk:"#1a1205",capBg:"rgba(255,204,51,0.95)",capInk:"#1a1205",hint:"#b8883a"}}},a=()=>o[e.theme],l=()=>{const ie=a();return{"--bg":ie.bg,"--dot":ie.dot,"--ink":ie.ui.ink,"--btn-bg":ie.ui.btnBg,"--btn-border":ie.ui.btnBorder,"--btn-ink":ie.ui.btnInk,"--btn-hover-ink":ie.ui.btnHoverInk,"--cap-bg":ie.ui.capBg,"--cap-ink":ie.ui.capInk,"--hint":ie.ui.hint}},c=["BTC-USD","ETH-USD","SOL-USD","AVAX-USD","LINK-USD","DOGE-USD","ADA-USD","XRP-USD"],u=Array.from({length:80},(ie,te)=>({id:te+1,product:c[te%c.length],side:te%3===0?"short":"long",pnl:Math.round(Math.sin(te*1.7)*480)/10,size:100+te*37%900})),h=Date.UTC(2026,10,22,14,0,0),f=["info","info","success","warn","debug","info"],m=Array.from({length:60},(ie,te)=>({ts:h+te*7e3,level:f[te%f.length],text:`scanner cycle ${te*3} complete — ${te%5} candidates passed the filter`})),g=ie=>{const te=new Date(ie);return`${String(te.getUTCHours()).padStart(2,"0")}:${String(te.getUTCMinutes()).padStart(2,"0")}:${String(te.getUTCSeconds()).padStart(2,"0")}`},v={trades:{x:0,y:0,w:560,h:320,title:"Open positions"},candle:{x:580,y:0,w:600,h:320,title:"BTC-USD · 1h"},tilt:{x:1200,y:0,w:340,h:320,title:"Net tilt"},wall:{x:0,y:370,w:740,h:320,title:"Charts"},log:{x:760,y:370,w:780,h:320,title:"Monitor log"}},p=1540,d=690+yd;let x=null,b=null,_=null,D=0,T=null,E=null;function I(ie,te,me){const F=new $n({transparent:!0,depthWrite:!1,side:ei,uniforms:{uColor:{value:new ft(ie)},uAlpha:{value:te},uCell:{value:.3},uFar:{value:20},uBack:{value:0}},vertexShader:"varying vec3 vP; void main() { vP = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",fragmentShader:`
      varying vec3 vP; uniform vec3 uColor; uniform float uAlpha; uniform float uCell; uniform float uFar; uniform float uBack;
      float lines(vec2 p, float cell) { vec2 c = p / cell; vec2 g = abs(fract(c - 0.5) - 0.5) / max(fwidth(c), vec2(1e-4)); return 1.0 - min(min(g.x, g.y), 1.0); }
      void main() {
        float minor = lines(vP.xz, uCell), major = lines(vP.xz, uCell * 5.0);
        float fade = smoothstep(uFar, 1.5, length(vP.xz));
        // seen from the front, only IN FRONT of the panels (a ledge they hover over) — never behind their glass, where it would cross their text; as the camera swings round to the side / back (uBack → 1) the whole floor appears
        float front = max(smoothstep(0.0, 0.4, vP.z), max(uBack, 0.5));   // (behind the wall it is always there, fainter; it comes up to full as the camera swings round)
        float a = max(minor * 0.55, major) * fade * front * uAlpha;
        if (a < 0.004) discard;
        gl_FragColor = vec4(uColor, a);
      }`}),z=new Lt(new Wt(80,80),F);return z.rotation.x=-Math.PI/2,z.position.set(0,me,-10),z.renderOrder=-10,z.name="floor",z}function y(ie){if(!x||!ie||de)return;const te=`wallchart-${ie.id}`;if(x.panels.has(te)){x.expand(te);return}const me=a(),F=vd({width:560,height:320,candles:ie.candles,overlays:ie.overlays,theme:e.theme});x.addPopup({id:te,title:`${ie.title} · 1h`,content:F,look:{curvature:me.panel.curvature,scanlines:me.panel.scanlines,vignette:!1},glow:me.panel.glow,resizable:!0},{})}let M=0,R=null;function U(ie,te){const me=Math.cos(te),F=Math.sin(te),z=X=>[X[0]*me+X[2]*F,X[1],-X[0]*F+X[2]*me];return{position:z(ie.position),target:z(ie.target)}}const O=(ie,te,me)=>{const F=Math.min(1,Math.max(0,(me-ie)/(te-ie)));return F*F*(3-2*F)};function Y(){!E||!T||(T.material.uniforms.uBack.value=O(.35,.9,Math.abs(E.getAzimuthalAngle())))}const K=()=>ze(!1);function $(ie){ie.addEventListener("change",Y)}let Z=null,V=null,se=!1;function B(){Z==null||Z.disconnect(),Z=null,V&&clearTimeout(V),V=null}function j(ie){B(),se=!1;const te=()=>{if(se||!x||r.value)return;const me=L();me&&x.setCameraPose(me)};requestAnimationFrame(()=>requestAnimationFrame(te)),typeof ResizeObserver<"u"&&(Z=new ResizeObserver(()=>te()),Z.observe(ie)),V=setTimeout(B,1500)}let W=null,de=!1;const ne=ie=>{W={x:ie.clientX,y:ie.clientY},de=!1,se=!0},ve=ie=>{W&&Math.hypot(ie.clientX-W.x,ie.clientY-W.y)>5&&(de=!0)};function Se(ie){ie.addEventListener("pointerdown",K,!0),ie.addEventListener("wheel",K,{capture:!0,passive:!0}),ie.addEventListener("wheel",()=>{se=!0},{capture:!0,passive:!0}),ie.addEventListener("pointerdown",ne,!0),ie.addEventListener("pointermove",ve,!0)}function Me(ie){ie==null||ie.removeEventListener("pointerdown",K,!0),ie==null||ie.removeEventListener("wheel",K,!0),ie==null||ie.removeEventListener("pointerdown",ne,!0),ie==null||ie.removeEventListener("pointermove",ve,!0)}async function Be(ie=!1){if(!x||r.value)return;ie||Re(),x.expandedId&&await x.unexpand(void 0,{ms:500});const te=R=x.getCameraPose(),me=++M;r.value=!0;const F=performance.now();await new Promise(z=>{const X=Te=>{if(M!==me||!x){z();return}const De=Math.min(1,(Te-F)/eT),Ve=De<.5?2*De*De:1-Math.pow(-2*De+2,2)/2;x.setCameraPose(U(te,Ve*Math.PI*2)),De<1?requestAnimationFrame(X):z()};requestAnimationFrame(X)}),M===me&&x&&(x.setCameraPose(te),r.value=!1,Y())}function ze(ie){r.value&&(M++,r.value=!1,ie&&R&&x&&x.flyTo(R,700))}function We(){r.value?ze(!0):Be()}function be(ie){const te=t.value,me=a(),F=e.theme;x=new zE({container:te,transparent:!0,controls:(ce,Pe)=>{const Ue=new mE(ce,Pe);return Ue.enableDamping=!0,Ue.minDistance=.4,Ue.maxDistance=16,Ue.zoomSpeed=.9,E=Ue,$(Ue),Ue},cameraPosition:[0,0,6],displayMenu:{colors:me.menu},onFocus:ce=>ae(ce),barStyle:"cockpit",barColors:me.bars,onPanelActivate:ce=>{x.toggleExpand(ce)},onPanelControl:(ce,Pe)=>{const Ue=x.panels.get(ce);if(Pe==="info"){xe(ce);return}if(Pe==="minimize"){x.setPanelMinimized(ce,!Ue.minimized);return}if(Pe==="close"){x.closePanel(ce);return}x.toggleExpand(ce)}});const z=x.addPanel.bind(x);x.addPanel=ce=>ge(z(ce));const X={curvature:me.panel.curvature,scanlines:me.panel.scanlines,vignette:!1},Te=me.panel.glow,De=x.pxPerUnit,Ve=ce=>{const Pe=v[ce];return[(Pe.x+Pe.w/2-p/2)/De,-(Pe.y+yd+Pe.h/2-d/2)/De,0]},H=(ce,Pe,Ue={})=>x.addPanel({id:ce,title:v[ce].title,content:Pe,position:Ve(ce),look:X,glow:Te,controls:["info","minimize","maximize"],resizable:!0,...Ue});H("trades",VE({width:v.trades.w,height:v.trades.h,theme:F,rowData:u,columnDefs:[{field:"id",headerName:"ID",width:60,sortable:!0},{field:"product",headerName:"Product",width:130,sortable:!0,filter:!0},{field:"side",headerName:"Side",width:90,sortable:!0},{field:"pnl",headerName:"P&L %",width:110,sortable:!0,cellStyle:ce=>({color:ce.value>=0?me.up:me.down})},{field:"size",headerName:"Size",width:100,sortable:!0}],rowHeight:24})),H("candle",vd({width:v.candle.w,height:v.candle.h,candles:Dn,overlays:$E,markers:qE,theme:F})),_=WE({width:v.tilt.w,height:v.tilt.h,theme:F,value:.62,min:-1,max:1,stance:"net long",sub:"5 long · 3 short · 9 flat",leftLabel:"SHORT",rightLabel:"LONG",sideLetters:["S","L"],caption:"tilt of the book",note:"a gauge, in the same scene",items:[{label:"BTC",side:"right",value:"+2.1%",tone:"up"},{label:"ETH",side:"right",value:"+0.8%",tone:"up"},{label:"XRP",side:"left",value:"−1.4%",tone:"down"}]}),H("tilt",_);const Ee=KE(9);H("wall",GE({width:v.wall.w,height:v.wall.h,cells:Ee,theme:F,onCellClick:ce=>y(Ee.find(Pe=>Pe.id===ce))})),H("log",gd({width:v.log.w,height:v.log.h,entries:m,theme:F,formatTs:g})),T=I(me.floor,me.floorAlpha,-358/De-.12),x.scene.add(T),Se(te);const he=ie??L();he&&x.setCameraPose(he),ie||j(te),b=setInterval(()=>{const ce=Math.round(Math.sin(Date.now()/4e3)*90)/100;_==null||_.update({value:ce,stance:ce>=0?"net long":"net short"})},2500),window.__ws3d={stage:x,overview:G,recenter:J,tour:we,stopTour:Re,openAbout:xe,toggleRotate:We,spin:Be,poseAt:U,rotating:()=>r.value,get orbit(){return E},get floor(){return T},theme:()=>e.theme,layout:v,setCaption:ce=>{i.value=ce},setTilt:ce=>{b&&clearInterval(b),b=null,_==null||_.update({value:ce,stance:ce>=0?"net long":"net short"})}}}const P=new Map,N=new Map,A=ie=>{const te=a();return new ft(ie?te.bars.lineFocused??te.ui.ink:te.bars.line??te.ui.btnBorder)};function ge(ie){const te=new es;te.setAttribute("position",new Wi([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3));const me=new Ib(te,new hm({color:A((x==null?void 0:x.focusedId)===ie.id),depthWrite:!1,toneMapped:!1})),F=new Lt(new Wt(1,1),new Zs({color:a().surface,toneMapped:!1}));F.position.z=-.004;const z=()=>{const X=ie.content.width/x.pxPerUnit,Te=ie.content.height/x.pxPerUnit,De=ie;(F.scale.x!==X||F.scale.y!==Te)&&(F.scale.set(X,Te,1),F.updateMatrixWorld(!0)),F.visible=!ie.minimized,F.renderOrder=De.body.renderOrder-.5;const Ve=ie.bar.geometry.parameters.height,H=ie.minimized?Ve:Te+Ve,Ee=ie.minimized?Te/2+Ve/2:Ve/2;(me.scale.x!==X||me.scale.y!==H||me.position.y!==Ee)&&(me.scale.set(X,H,1),me.position.y=Ee,me.updateMatrixWorld(!0))};return z(),me.onBeforeRender=z,me.frustumCulled=!1,me.position.z=.002,F.frustumCulled=!1,F.onBeforeRender=z,ie.group.add(F,me),P.set(ie.id,me),N.set(ie.id,F),ie}function ae(ie){var te;for(const[me,F]of P){if(!(x!=null&&x.panels.has(me))){F.geometry.dispose(),P.delete(me),(te=N.get(me))==null||te.geometry.dispose(),N.delete(me);continue}F.material.color.copy(A(me===ie))}x==null||x.invalidate()}function oe(){B(),P.clear(),N.clear(),b&&clearInterval(b),b=null,T&&(T.geometry.dispose(),T.material.dispose()),T=null,M++,r.value=!1,E=null,Me(t.value),x==null||x.dispose(),x=null,_=null}const pe={trades:["A sortable, filterable canvas grid.","Click a header to sort; the funnel opens a filter you type into — there is no DOM input in 3D.","Rows are real data: select, copy as TSV, double-click to open."],candle:["A three.js candlestick chart.","Wheel zooms the series, drag pans, hover shows the crosshair and the OHLCV strip.","Overlays (Bollinger band, SMA50), a live price line and trade markers."],tilt:["A bipolar gauge.","The needle eases to each new reading; the figure and stance follow it."],wall:["A wall of mini charts drawn into ONE surface.","Hover rings a card, a click reports it, the wheel scrolls the wall.","Open positions are framed, with their P&L and entry line."],log:["A scrolling console.","Follows the tail until you scroll up; select and copy lines."]};function xe(ie){if(!x)return;const te=`about-${ie}`;if(x.panels.has(te)){x.expand(te);return}const me=a(),F=pe[ie].map(X=>({text:X,level:"info"})),z=gd({width:520,height:220,entries:F,theme:e.theme,showTimestamps:!1});z.model.setScroll(0),x.addPopup({id:te,title:`About — ${v[ie].title}`,content:z,look:{curvature:me.panel.curvature,scanlines:me.panel.scanlines,vignette:!1},glow:me.panel.glow,resizable:!0},{near:ie})}const ue=typeof matchMedia<"u"?matchMedia("(max-width: 640px)"):null,w=()=>!!(ue!=null&&ue.matches);function S(){const ie=x==null?void 0:x.framePose(void 0,{margin:.12});if(!ie)return null;const te=.17;return{position:[ie.position[0],ie.position[1]-te,ie.position[2]],target:[ie.target[0],ie.target[1]-te,ie.target[2]]}}function L(){return w()?(x==null?void 0:x.facingPose("candle",{margin:.04}))??null:S()}function G(){ze(!1);const ie=S();ie&&x.flyTo(ie,800)}function J(){if(ze(!1),x!=null&&x.expandedId)x.unexpand();else{const ie=L();ie&&x.flyTo(ie,800)}}const re=ie=>new Promise(te=>setTimeout(te,ie));let Ae=null;async function we(){if(s.value){Re();return}ze(!1),s.value=!0;const ie=++D,te=()=>D===ie&&!!x,me=[{text:"Zoom out — the whole workspace in one view",run:()=>G(),hold:1500},{text:"Fly in — □ expands a panel until it fills the view",run:()=>x.expand("trades",{ms:900}),hold:1500},{text:"Fly out — □ again restores the view you had",run:()=>x.unexpand(void 0,{ms:900}),hold:1300},{text:"Fly in on the chart …",run:()=>x.expand("candle",{ms:900}),hold:1400},{text:"… and out again",run:()=>x.unexpand(void 0,{ms:900}),hold:1100},{text:"ⓘ opens a pop-up in the wall — the camera flies to it",run:()=>{Ae="about-wall",xe("wall")},hold:2300},{text:"Close it — and the camera flies back",run:async()=>{await x.closePanel("about-wall",{ms:900}),Ae=null},hold:1200},{text:"Rotate — a full 360° spin round the wall",run:()=>Be(!0),hold:400},{text:"Back out to the overview",run:()=>G(),hold:1500}];for(const F of me){if(!te())break;i.value=F.text,await F.run(),await re(F.hold)}D===ie&&(i.value="",s.value=!1)}function Re(){D++,s.value=!1,i.value="",ze(!1),Ae&&(x!=null&&x.panels.has(Ae))&&x.closePanel(Ae,{ms:0}),Ae=null,x==null||x.flyTo(x.getCameraPose(),0),x!=null&&x.expandedId&&x.unexpand(void 0,{ms:600})}return je(()=>e.theme,()=>{if(!x)return;const ie=x.getCameraPose(),te=x.getLayout(),me=x.expansion;if(Re(),oe(),be(ie),!x)return;const F=z=>x.panels.has(z);x.applyLayout(Object.fromEntries(Object.entries(te).filter(([z])=>F(z)))),me&&F(me.id)?x.restoreExpansion(me.id,me.pose):me&&x.setCameraPose(me.pose)}),wn(()=>{be(null)}),Bu(()=>{D++,oe(),delete window.__ws3d}),(ie,te)=>(Ze(),pt("div",{class:Vt(["ws3d",`t-${n.theme}`]),style:Bn(l()),"data-testid":"ws3d"},[Ie("div",{ref_key:"host",ref:t,class:"ws3d-stage"},null,512),Ie("div",jE,[te[0]||(te[0]=Ie("span",{class:"ws3d-title"},"3D workspace",-1)),Ie("button",{class:"ws3d-btn",title:"Zoom the whole workspace out until every panel is in frame",onClick:G},"Overview"),Ie("button",{class:"ws3d-btn",title:"Fly back to the start",onClick:J},"Recenter"),Ie("button",{class:Vt(["ws3d-btn",{on:r.value}]),"aria-pressed":r.value,title:"Spin the camera a full 360° around the wall (a drag or the wheel takes the camera back; click again to stop)",onClick:We},cn(r.value?"■ Spin":"⟳ Rotate"),11,ZE),Ie("button",{class:Vt(["ws3d-btn",{on:s.value}]),title:"Play a tour: zoom out, fly in on a panel and out again, a pop-up joining the wall, a sweep around it",onClick:we},cn(s.value?"■ Stop":"▶ Tour"),3)]),i.value?(Ze(),pt("div",JE,cn(i.value),1)):Gt("",!0),i.value?Gt("",!0):(Ze(),pt("div",QE,[...te[1]||(te[1]=[Dt("drag to ",-1),Ie("b",null,"orbit",-1),Dt(" · pinch to ",-1),Ie("b",null,"zoom",-1),Dt(" · two fingers to ",-1),Ie("b",null,"pan",-1),Dt(" · ",-1),Ie("b",null,"□",-1),Dt(" expands a panel · ",-1),Ie("b",null,"ⓘ",-1),Dt(" help",-1)])])),te[2]||(te[2]=Ie("div",{class:"ws3d-hint ws3d-hint-desk"},[Dt("scroll to "),Ie("b",null,"zoom"),Dt(" · drag to "),Ie("b",null,"orbit"),Dt(" · "),Ie("b",null,"⟳"),Dt(" spins 360° round the wall · "),Ie("b",null,"□"),Dt(" expands a panel (and flies back) · "),Ie("b",null,"ⓘ"),Dt(" opens a pop-up beside it · double-click a title bar to expand it · right-click a panel (or empty space, for all of them) for the display menu · the look follows the Theme menu")],-1))],6))}}),nT=fi(tT,[["__scopeId","data-v-8c787697"]]),iT={class:"demo-bar"},sT={class:"demo-tabs"},rT={key:1,class:"demo-btns"},oT={key:2},aT={key:3},lT={key:4},cT={class:"demo-btns"},uT=["value"],hT={class:"tab-content"},fT={class:"tab-content"},dT={class:"tab-content"},pT={class:"tab-content"},mT={class:"tab-content"},gT={class:"tab-content"},vT={key:0,class:"stage-tab"},_T=720,xT=hi({__name:"App",setup(n){const e=Ce((()=>{const F=new URLSearchParams(location.search).get("tab");return["grid","workspace","stage3d","log","candle","wall","terminal","gauge"].includes(F??"")?F:"stage3d"})()),t=Ce("none"),i=nt(()=>t.value!=="paper"),s=Ce(null),r=()=>{s.value&&s.value.value!==t.value&&(s.value.value=t.value)};wn(()=>{r(),window.addEventListener("pageshow",r)}),zn(()=>window.removeEventListener("pageshow",r));const o=["momentum_breakout_daily","ema_adx_daily","hh_hl_trend_follow_daily","keltner_breakout_daily","donchian_breakout_daily","hma_trend_daily","adx_psar_daily","bull_flag_breakout_long_stock_daily"],a=["BTC-USD","ETH-USD","SOL-USD","AAPL","NVDA","MSFT","TSLA","AMZN","META","GOOGL"],l=["coinbase","coinbase","coinbase","alpaca","alpaca","alpaca","alpaca","alpaca","alpaca","alpaca"];function c(F,z){return+(Math.random()*(z-F)+F).toFixed(4)}function u(F){return F[Math.floor(Math.random()*F.length)]}function h(F){return F.toISOString().replace("T"," ").slice(0,19)}const f=Date.now(),m=["trending","ranging","volatile"],g=["NY","London","Tokyo","AH"],v=Array.from({length:240},(F,z)=>{const X=z%a.length,Te=a[X],De=l[X],Ve=u(o),H=f-Math.floor(Math.random()*30*24*36e5),Ee=Math.random()<.15,he=c(10,3e3),ce=c(-8,22),Pe=+(ce-.12).toFixed(4),Ue=+(he*c(.2,2)).toFixed(2),Qe=Ee?null:H+Math.floor(Math.random()*15*24*36e5);return{timestamp:h(new Date(H)),entry_timestamp:h(new Date(H)),exit_timestamp:Qe?h(new Date(Qe)):"",product:Te,strategy:Ve,exchange:De,status:Ee?"open":"closed",entry_price:he.toFixed(4),exit_price:Ee?"":c(he*.92,he*1.25).toFixed(4),pnl_pct:ce.toFixed(4),net_pnl_pct:Pe.toFixed(4),size_base:c(.001,2).toFixed(6),notional:Ue.toFixed(2),reason:Ee?"":u(["tp_hit","sl_hit","timeout","manual"]),take_profit_pct:c(10,25).toFixed(2),rsi_at_entry:c(20,80).toFixed(1),slippage_pct:(Math.random()*.08).toFixed(3),drawdown_pct:(-Math.random()*5).toFixed(2),mae_pct:(-Math.random()*3).toFixed(2),mfe_pct:(Math.random()*8).toFixed(2),hold_days:Math.floor(Math.random()*14+1),vol_score:(Math.random()*10).toFixed(1),regime:u(m),session:u(g)}}),p=F=>z=>z.value!==""&&z.value!=null&&!isNaN(Number(z.value))?Number(z.value).toFixed(F):"",d=F=>F.value!==""&&F.value!=null&&!isNaN(Number(F.value))?Number(F.value).toFixed(2)+"%":"—",x={textAlign:"right"};function b(F){var H,Ee;const z=(H=F.data)==null?void 0:H.entry_timestamp,X=(Ee=F.data)==null?void 0:Ee.exit_timestamp;if(!z||!X)return"—";const Te=new Date(X).getTime()-new Date(z).getTime();if(Te<0)return"—";const De=Math.floor(Te/36e5),Ve=Math.floor(Te%36e5/6e4);return De>0?`${De}h ${Ve}m`:`${Ve}m`}const _=[{headerName:"Entry Time",width:148,sort:"desc",valueGetter:F=>F.data.entry_timestamp||F.data.timestamp||""},{headerName:"Exit Time",width:148,valueGetter:F=>F.data.exit_timestamp||""},{headerName:"Duration",width:80,valueFormatter:b,cellStyle:{...x,color:"#7a90a8"}},{headerName:"Status",width:72,filter:!0,valueGetter:F=>F.data.status??"closed",cellStyle:F=>({color:F.value==="open"?"#00bc8c":"#e74c3c"}),aggFunc:"count",aggValueFormatter:F=>`${F} rows`},{field:"product",width:105,filter:!0},{field:"exchange",width:82,filter:!0},{field:"strategy",width:220,filter:!0},{field:"entry_price",width:100,headerName:"Entry",valueFormatter:p(4),cellStyle:x},{field:"exit_price",width:100,headerName:"Exit",valueFormatter:p(4),cellStyle:x},{field:"size_base",width:88,headerName:"Size",valueFormatter:p(4),cellStyle:x},{field:"notional",width:88,headerName:"Notional",valueFormatter:p(2),cellStyle:x,aggFunc:"sum",aggValueFormatter:F=>Number(F).toFixed(2)},{field:"pnl_pct",width:80,headerName:"PnL %",valueFormatter:d,cellStyle:F=>({...x,color:Number(F.value)>=0?"#00bc8c":"#e74c3c"}),aggFunc:"avg",aggValueFormatter:F=>`${Number(F).toFixed(2)}%`},{field:"net_pnl_pct",width:88,headerName:"Net PnL %",valueFormatter:d,cellStyle:F=>({...x,color:Number(F.value)>=0?"#00bc8c":"#e74c3c"}),aggFunc:"avg",aggValueFormatter:F=>`${Number(F).toFixed(2)}%`},{field:"take_profit_pct",width:72,headerName:"TP %",valueFormatter:d,cellStyle:x},{field:"rsi_at_entry",width:68,headerName:"RSI",valueFormatter:p(1),cellStyle:F=>({...x,color:Number(F.value)>65?"#e74c3c":Number(F.value)<35?"#00bc8c":"#7a90a8"}),aggFunc:"avg",aggValueFormatter:F=>Number(F).toFixed(1)},{field:"reason",width:88,filter:!0},{headerName:"Slippage %",width:72,field:"slippage_pct",cellStyle:x},{headerName:"Commission",width:88,valueGetter:F=>(Number(F.data.notional)*5e-4).toFixed(4),cellStyle:x,aggFunc:"sum",aggValueFormatter:F=>Number(F).toFixed(4)},{headerName:"Drawdown %",width:84,field:"drawdown_pct",cellStyle:{...x,color:"#e74c3c"},aggFunc:"min",aggValueFormatter:F=>`${Number(F).toFixed(2)}%`},{headerName:"MAE %",width:72,field:"mae_pct",cellStyle:{...x,color:"#e74c3c"},aggFunc:"min",aggValueFormatter:F=>`${Number(F).toFixed(2)}%`},{headerName:"MFE %",width:72,field:"mfe_pct",cellStyle:{...x,color:"#00bc8c"},aggFunc:"max",aggValueFormatter:F=>`${Number(F).toFixed(2)}%`},{headerName:"Hold Days",width:76,field:"hold_days",cellStyle:x,aggFunc:"avg",aggValueFormatter:F=>Number(F).toFixed(1)},{headerName:"Vol Score",width:76,field:"vol_score",cellStyle:x},{headerName:"Regime",width:82,field:"regime",filter:!0},{headerName:"Session",width:76,field:"session",filter:!0}],D={resizable:!0,sortable:!0},T=Ce(null),E=Ce(25),I=Ce(!0),y=Ce(!0),M=Ce(!1),R=Ce(!1),U=Ce(-1),O=Ce([{label:"QQQ",side:"left",value:"+1.4%",tone:"up"},{label:"IWM",side:"left",value:"−0.3%",tone:"down"},{label:"TLT",side:"right",value:"+0.8%",tone:"up"}]),Y=nt(()=>U.value>0?"net long":U.value<0?"net short":"flat"),K=nt(()=>U.value<=-2?"CRASH-POSITIONED — the short tilt is the insurance paying out.":U.value<0?"tilting short — a downtrend is developing.":U.value===0?"balanced — no clear trend.":"calm tape — riding the up-trends; would flip short as a selloff develops."),$=Ce(.31),Z=nt(()=>{const F=$.value;return{label:"margin guard",hint:"liquidation headroom · reserve +$200.00",value:F,min:0,max:.6,valueText:F.toFixed(2),tone:F<.15?"down":F<.25?"warn":"up",thresholds:[{value:.25,label:"top-up",color:"neutral"},{value:.15,label:"de-risk",color:"left"},{value:.05,label:"halt",color:"left"}]}});function V(){let F=U.value;for(;F===U.value;)F=Math.floor(Math.random()*9)-4;U.value=F,$.value=+(.03+Math.random()*.5).toFixed(2)}const se=Ce(typeof window<"u"?window.innerWidth:1200),B=nt(()=>se.value<_T);function j(){se.value=window.innerWidth}wn(()=>window.addEventListener("resize",j)),zn(()=>window.removeEventListener("resize",j)),je(B,F=>{F&&e.value==="workspace"&&(e.value="grid")},{immediate:!0});const W=Ce(!1),de=Ce(""),ne=Ce("all"),ve=Ce(0),Se=Ce(!0),Me=Ce(!1),Be=Ce(!1);je(e,F=>{F==="grid"&&ve.value++});function ze(F){T.value=F.api,window.__cathodeGridApi=F.api,F.api.setGridOption("rowData",v),ne.value!=="all"&&be(ne.value)}function We(F){var X;const z=F.target.value;de.value=z,(X=T.value)==null||X.setGridOption("quickFilterText",z)}function be(F){var z,X,Te;ne.value=F,F==="all"?(z=T.value)==null||z.setFilterModel(null):(X=T.value)==null||X.setFilterModel({status:{type:"equals",filter:F}}),(Te=T.value)==null||Te.onFilterChanged()}const P={trades:"Trades",chart:"Chart",log:"Log",terminal:"Terminal"};function N(F,z){const Te=Math.round(F*.62)-12,De=Te+12*2,Ve=F-De-12,H=Math.round(z*.62),Ee=H+12*2,he=z-Ee-12;return{trades:{x:12,y:12,w:Te,h:H,visible:!0,minimized:!1,maximized:!1,zIndex:1},chart:{x:De,y:12,w:Ve,h:H,visible:!0,minimized:!1,maximized:!1,zIndex:2},log:{x:12,y:Ee,w:Te,h:he,visible:!0,minimized:!1,maximized:!1,zIndex:3},terminal:{x:De,y:Ee,w:Ve,h:he,visible:!0,minimized:!1,maximized:!1,zIndex:4}}}const A=N(window.innerWidth,window.innerHeight-88),ge=[{level:"info",text:"▲  XLM     momentum breakout     ENTRY  size 2,134.55  notional $3,140"},{level:"success",text:"✓  HIGH    ema adx               EXIT   +2.76%   pnl +$86.75"},{level:"error",text:"✕  ZEC     hh hl trend follow    EXIT   -4.00%   pnl -$120.00"},{level:"info",text:"▲  SOL     keltner breakout      ENTRY  size 1,090     notional $4,580"},{level:"success",text:"✓  AVAX    donchian breakout     EXIT   +1.12%   pnl +$23.40"},{level:"debug",text:"··  scanner pass — 142 products evaluated, 3 entries fired, 11 in cooldown"},{level:"warn",text:"⚠  rate-limit cooldown 8s on coinbase market_trades — backing off, retry in 8s"},{level:"info",text:"▲  ADA     atr trend             ENTRY  size 4,209.18  notional $2,740"},{level:"success",text:"✓  ETH     macd cross daily      EXIT   +0.83%   pnl +$41.90"},{level:"debug",text:"··  heartbeat: 23 agents alive, 4 with open positions, 0 stalled"},{level:"info",text:"▲  HBAR    rsi oversold bounce   ENTRY  size 18,420   notional $1,985"},{level:"warn",text:"⚠  spread guard: skipping FOO-USD — bid/ask 0.81% > 0.50% threshold"},{level:"success",text:"✓  PENGU   profit floor flat     EXIT   +2.53%   pnl +$248.90"},{level:"debug",text:"··  regime classified FLAT (btc 0.6%, hysteresis sticky 6/8 windows)"},{level:"info",text:"▲  LINK    bb squeeze            ENTRY  size 287       notional $4,210"},{level:"error",text:"✕  L3      macd cross daily      EXIT   -13.44%  pnl -$1,830  flagged for watchlist"},{level:"success",text:"✓  KO      bull flag breakout    EXIT   +1.94%   pnl +$189.55"},{level:"info",text:"▲  TROLL   trend tf basic        ENTRY  size 16,750   notional $750"},{level:"debug",text:'··  spec reload: macd_cross_daily — scan_whitelist now ["ETH-USD","SOL-USD"] (was wide)'},{level:"success",text:"✓  TROLL   trend tf basic        EXIT   +3.15%   pnl +$23.70   PROFIT_FLOOR_FLAT"}];(()=>{const F=[],z=Date.now()-45e5;for(let X=0;X<140;X++){const Te=ge[X%ge.length];F.push({ts:z+X*32e3,text:Te.text,level:Te.level})}return F})();const ae=[{level:"info",text:"Scanner cycle complete — 0 candidates passed filter"},{level:"info",text:"Heartbeat OK · agents 35/35 healthy · uptime 4h 12m"},{level:"success",text:"BB_BREAKOUT entry filled · KO-USDC @ 79.68 · size 122.63 · notional $9,771.15"},{level:"warn",text:"API rate limit warning — 87/100 calls in last 60s window, backing off"},{level:"error",text:"Loop error: code: 429, message: too many requests"},{level:"debug",text:"macd.bullish=true adx.trending=true adx.bullish=true trend.up=true → MACD_TREND eligible"},{level:"info",text:"Regime classified FLAT (btc 0.6%, hysteresis sticky)"},{level:"success",text:"PROFIT_FLOOR_FLAT exit · PENGU-USDC · entry 0.009869 → 0.010183 · +2.53%"},{level:"warn",text:"Position drift: ZEC-USDC underwater 12h · holding for signal exit"},{level:"info",text:'Spec reload: macd_cross_daily — scan_whitelist now ["ETH-USD","SOL-USD"] (was wide)'},{level:"error",text:"L3-USDC × macd_cross_daily SL hit at -13.44% in 4h — flagging for watchlist"},{level:"debug",text:"Wrapping a deliberately long single-line entry to exercise word-wrap behaviour. The component should split this across multiple visual lines without breaking the surrounding theme, and continuation lines should align under the text column rather than the timestamp prefix. This is also a soft-test of monospace measurement under different canvas widths."}],oe=Ce([]),pe=[{level:"info",text:"commands:"},{level:"success",text:"  help                 — this list"},{level:"success",text:"  echo <text>          — print text back"},{level:"success",text:"  time                 — ISO-8601 timestamp"},{level:"success",text:"  date                 — human-readable date"},{level:"success",text:"  whoami               — current user (faked)"},{level:"success",text:"  pwd                  — current directory (faked)"},{level:"success",text:"  uname                — fake system info"},{level:"success",text:"  ls                   — fake file listing"},{level:"success",text:"  cat <name>           — fake file contents"},{level:"success",text:"  ping <host>          — simulated latency"},{level:"success",text:"  colors               — show every log-level colour"},{level:"success",text:"  cowsay <text>        — ASCII cow"},{level:"success",text:"  joke                 — deterministic groaner"},{level:"success",text:"  motd                 — message of the day"},{level:"success",text:"  fail                 — emit a fake error"},{level:"success",text:"  clear                — wipe scrollback"}],xe=Ce([{level:"info",text:"CathodeTerminal demo"},...pe]),ue=Ce(!1),w={help:()=>pe,echo:F=>({level:"info",text:F||""}),time:()=>({level:"success",text:new Date().toISOString()}),date:()=>({level:"success",text:new Date().toString().replace(/\(.*\)$/,"").trim()}),whoami:()=>({level:"success",text:"cathode-operator"}),pwd:()=>({level:"success",text:"/home/cathode/projects/demo"}),uname:()=>[{level:"success",text:"Cathode 1.0.0 (canvas-1280x720)"},{level:"debug",text:"kernel: vue3-three.js / shader: barrel-r2 / tube: phosphor-emerald"}],ls:()=>[{level:"info",text:"README.md      ROADMAP.md      package.json"},{level:"info",text:"src/           demo/           tests/"},{level:"info",text:"dist/          node_modules/   playwright.config.ts"}],cat:F=>{const z=F.trim();return z?z==="README.md"?[{level:"info",text:"# @stratchai/cathode"},{level:"info",text:""},{level:"info",text:"CRT-styled Vue 3 component library for financial UIs."},{level:"info",text:"Barrel-distorted canvas controls — terminals from a trading floor."}]:z==="package.json"?[{level:"info",text:"{"},{level:"info",text:'  "name": "@stratchai/cathode",'},{level:"info",text:'  "version": "0.1.0",'},{level:"info",text:'  "type": "module"'},{level:"info",text:"}"}]:{level:"error",text:`cat: ${z}: no such file (try README.md or package.json)`}:{level:"error",text:"usage: cat <file>"}},ping:F=>{const z=F.trim()||"localhost",X=[{level:"info",text:`PING ${z}: 56 data bytes`}];for(let Te=0;Te<4;Te++){const De=(12+Math.random()*18).toFixed(1);X.push({level:"success",text:`64 bytes from ${z}: icmp_seq=${Te} ttl=64 time=${De} ms`})}return X},colors:()=>[{level:"info",text:"level: info    — neutral output"},{level:"success",text:"level: success — happy path"},{level:"warn",text:"level: warn    — heads-up"},{level:"error",text:"level: error   — something broke"},{level:"debug",text:"level: debug   — diagnostic chatter"}],cowsay:F=>{const z=F.trim()||"moo",X="─".repeat(Math.max(2,z.length+2));return[{level:"info",text:` ╭${X}╮`},{level:"info",text:` │ ${z} │`},{level:"info",text:` ╰${X}╯`},{level:"info",text:"         \\   ^__^"},{level:"info",text:"          \\  (oo)\\_______"},{level:"info",text:"             (__)\\       )\\/\\"},{level:"info",text:"                 ||----w |"},{level:"info",text:"                 ||     ||"}]},joke:()=>{const F=["There are 10 kinds of people: those who get binary and those who don't.","Why did the programmer quit his job? Because he didn't get arrays.",'A SQL query walks into a bar, walks up to two tables and asks: "may I JOIN you?"',"I would tell you a UDP joke, but you might not get it.","Why do Java developers wear glasses? Because they don't C#."];return{level:"info",text:F[Math.floor(Math.random()*F.length)]}},motd:()=>[{level:"success",text:"═══ Cathode CRT — message of the day ═══"},{level:"info",text:"Phosphor temperature nominal. Scanlines steady. Glow within tolerance."},{level:"debug",text:"last boot: just now · uptime: a few moments · load: 0.42"}],fail:()=>({level:"error",text:"simulated failure: nothing actually went wrong"})};function S(F){xe.value=[...xe.value,{level:"info",text:`→ ${F}`}];const z=F.trim();if(!z)return;if(z==="clear"){xe.value=[];return}const X=z.indexOf(" "),Te=X===-1?z:z.slice(0,X),De=X===-1?"":z.slice(X+1),Ve=w[Te];let H;Ve?H=Ve(De):H={level:"warn",text:`unknown command: ${Te} — type 'help' for the demo vocabulary`},ue.value=!0,setTimeout(()=>{if(H!==null){const Ee=Array.isArray(H)?H:[H];xe.value=[...xe.value,...Ee]}ue.value=!1},180)}const G=["BTC","ETH","SOL","ARB","UNI","DASH","ZEC","AVAX","DOGE","LINK","TAO","NEAR","SPY","QQQ","NVDA","TSLA"].map((F,z)=>{const X=J(90+z*7%60),Te=(X[X.length-1].close/X[0].close-1)*100;return{id:F,title:F,badge:z>=12?"EQ":"₿",note:`${Te>=0?"+":""}${Te.toFixed(1)}%`,noteColor:Te>=0?"#00bc8c":"#e74c3c",open:z%5===0,candles:X}});function J(F){const z=[];let X=6e4;const Te=Date.now()-F*36e5;for(let De=0;De<F;De++){const Ve=(Math.random()-.495)*X*.012,H=X,Ee=Math.max(1,X+Ve),he=Math.max(H,Ee)*(1+Math.random()*.005),ce=Math.min(H,Ee)*(1-Math.random()*.005),Pe=Math.round(20+Math.random()*80);z.push({start:Te+De*36e5,open:H,close:Ee,high:he,low:ce,volume:Pe}),X=Ee}return z}const re=Ce(J(300));function Ae(F,z){const X=new Array(F.length).fill(NaN);let Te=0;for(let De=0;De<F.length;De++)Te+=F[De],De>=z&&(Te-=F[De-z]),De+1>=z&&(X[De]=Te/z);return X}function we(F,z){const X=new Array(F.length).fill(NaN);if(!F.length)return X;const Te=2/(z+1);let De=F[0];X[0]=De;for(let Ve=1;Ve<F.length;Ve++)De=F[Ve]*Te+De*(1-Te),X[Ve]=De;for(let Ve=0;Ve<Math.min(z-1,F.length);Ve++)X[Ve]=NaN;return X}function Re(F,z=20,X=2){const Te=Ae(F,z),De=new Array(F.length).fill(NaN),Ve=new Array(F.length).fill(NaN);for(let H=z-1;H<F.length;H++){let Ee=0;for(let ce=H-z+1;ce<=H;ce++){const Pe=F[ce]-Te[H];Ee+=Pe*Pe}const he=Math.sqrt(Ee/z);De[H]=Te[H]+X*he,Ve[H]=Te[H]-X*he}return{upper:De,middle:Te,lower:Ve}}const ie=nt(()=>{const F=re.value.map(X=>X.close),z=Re(F,20,2);return[{kind:"band",upper:z.upper,middle:z.middle,lower:z.lower,color:"#40a0f0",fillAlpha:.06,middleDashed:!0,label:"BB(20,2)"},{kind:"line",data:we(F,10),color:"#26a69a",lineWidth:1,label:"EMA(10)"},{kind:"line",data:we(F,50),color:"#ffd060",lineWidth:1,label:"EMA(50)"}]}),te=nt(()=>{const F=re.value;if(F.length<130)return[];const z=X=>F[X];return[{timestamp:z(F.length-120).start,price:z(F.length-120).low,kind:"entry",label:"BB_BREAKOUT_ENTRY"},{timestamp:z(F.length-100).start,price:z(F.length-100).high,kind:"exit",label:"PROFIT_FLOOR"},{timestamp:z(F.length-80).start,price:z(F.length-80).low,kind:"entry",label:"EMA_CROSS_ENTRY"},{timestamp:z(F.length-60).start,price:z(F.length-60).high,kind:"exit",label:"EMA_CROSS_EXIT"},{timestamp:z(F.length-40).start,price:z(F.length-40).low,kind:"entry",label:"ADX_PSAR_ENTRY"},{timestamp:z(F.length-20).start,price:z(F.length-20).high,kind:"exit",label:"PROFIT_FLOOR_FLAT"}]});typeof window<"u"&&(window.__cathodeDebug={getDemoMarkerCanvasCoords(){const F=re.value,z=te.value;if(!F.length||!z.length)return[];const X=document.querySelector('.tab-content:not([style*="display: none"]) canvas');if(!X)return[];const Te=X.width/(window.devicePixelRatio||1),De=X.height/(window.devicePixelRatio||1),Ve=8,H=56,Ee=8,he=22,ce=8,Pe=Te-Ve-H,Ue=Math.max(1,Math.floor(Pe/ce)),Qe=Math.max(0,F.length-Ue);let ut=1/0,Ct=-1/0;for(let on=Qe;on<F.length;on++)F[on].low<ut&&(ut=F[on].low),F[on].high>Ct&&(Ct=F[on].high);const lt=(Ct-ut)*.04;ut-=lt,Ct+=lt;const rn=Ee,Un=Ee+(De-Ee-he-4)*(1-.18),Ts=[];for(const on of z){const Hn=F[1].start-F[0].start;let qn=-1;for(let ye=0;ye<F.length;ye++)if(Math.abs(F[ye].start-on.timestamp)<=Hn*.5){qn=ye;break}if(qn<Qe||qn>=F.length)continue;const k=Ve+(qn-Qe+.5)*ce,_e=rn+(1-(on.price-ut)/(Ct-ut))*(Un-rn);Ts.push({x:k,y:_e,kind:on.kind,label:on.label||""})}return Ts}});function me(){const F=[],z=Date.now()-54e5;for(let X=0;X<320;X++){const Te=ae[X%ae.length];F.push({ts:z+X*16e3,text:Te.text,level:Te.level})}oe.value=F}return me(),(F,z)=>(Ze(),pt("div",{class:Vt(["demo-shell",{"cathode-light":!i.value,mobile:B.value}])},[Ie("div",iT,[z[31]||(z[31]=Ie("span",{class:"demo-title"},"⬛ CATHODE",-1)),Ie("div",sT,[Ie("button",{class:Vt(["tab-btn",{active:e.value==="stage3d"}]),onClick:z[0]||(z[0]=X=>e.value="stage3d")}," 3D Workspace ",2),B.value?Gt("",!0):(Ze(),pt("button",{key:0,class:Vt(["tab-btn",{active:e.value==="workspace"}]),onClick:z[1]||(z[1]=X=>e.value="workspace")}," Workspace ",2)),Ie("button",{class:Vt(["tab-btn",{active:e.value==="grid"}]),onClick:z[2]||(z[2]=X=>e.value="grid")}," Grid ",2),Ie("button",{class:Vt(["tab-btn",{active:e.value==="log"}]),onClick:z[3]||(z[3]=X=>e.value="log")}," Log ",2),Ie("button",{class:Vt(["tab-btn",{active:e.value==="wall"}]),onClick:z[4]||(z[4]=X=>e.value="wall")}," WALL ",2),Ie("button",{class:Vt(["tab-btn",{active:e.value==="candle"}]),onClick:z[5]||(z[5]=X=>e.value="candle")}," Candle ",2),Ie("button",{class:Vt(["tab-btn",{active:e.value==="terminal"}]),onClick:z[6]||(z[6]=X=>e.value="terminal")}," Terminal ",2),Ie("button",{class:Vt(["tab-btn",{active:e.value==="gauge"}]),onClick:z[7]||(z[7]=X=>e.value="gauge")}," Gauge ",2)]),z[32]||(z[32]=Ie("label",null,"Theme",-1)),Ht(Ie("select",{ref_key:"themeSelect",ref:s,"onUpdate:modelValue":z[8]||(z[8]=X=>t.value=X),autocomplete:"off"},[...z[22]||(z[22]=[Ie("option",{value:"none"},"Default (dark)",-1),Ie("option",{value:"phosphor"},"Phosphor Green",-1),Ie("option",{value:"amber"},"Amber",-1),Ie("option",{value:"paper"},"Paper (light)",-1)])],512),[[a0,t.value]]),e.value!=="stage3d"?(Ze(),pt(hn,{key:0},[Ie("label",null,"Curve "+cn(E.value)+" · "+cn(E.value<0?"concave":E.value>0?"convex":"flat"),1),Ht(Ie("input",{type:"range",min:"-45",max:"45",step:"1","onUpdate:modelValue":z[9]||(z[9]=X=>E.value=X),style:{width:"110px"}},null,512),[[Ip,E.value,void 0,{number:!0}]]),Ie("label",null,[Ht(Ie("input",{type:"checkbox","onUpdate:modelValue":z[10]||(z[10]=X=>I.value=X),"data-testid":"cf-bendfield"},null,512),[[rs,I.value]]),z[23]||(z[23]=Dt(" Field",-1))]),Ie("label",null,[Ht(Ie("input",{type:"checkbox","onUpdate:modelValue":z[11]||(z[11]=X=>y.value=X)},null,512),[[rs,y.value]]),z[24]||(z[24]=Dt(" Scanlines",-1))]),Ie("label",null,[Ht(Ie("input",{type:"checkbox","onUpdate:modelValue":z[12]||(z[12]=X=>W.value=X)},null,512),[[rs,W.value]]),z[25]||(z[25]=Dt(" Glow",-1))]),Ie("label",null,[Ht(Ie("input",{type:"checkbox","onUpdate:modelValue":z[13]||(z[13]=X=>M.value=X),"data-testid":"cf-magnify"},null,512),[[rs,M.value]]),z[26]||(z[26]=Dt(" Magnify ",-1))]),Ie("label",null,[Ht(Ie("input",{type:"checkbox","onUpdate:modelValue":z[14]||(z[14]=X=>R.value=X),"data-testid":"cf-show-loaders"},null,512),[[rs,R.value]]),z[27]||(z[27]=Dt(" Show loaders ",-1))])],64)):Gt("",!0),e.value==="gauge"?(Ze(),pt("div",rT,[Ie("button",{"data-testid":"cf-tilt",onClick:V},"Tilt")])):Gt("",!0),e.value==="candle"?(Ze(),pt("label",oT,[Ht(Ie("input",{type:"checkbox","onUpdate:modelValue":z[15]||(z[15]=X=>Se.value=X),"data-testid":"cf-show-indicators"},null,512),[[rs,Se.value]]),z[28]||(z[28]=Dt(" Indicators ",-1))])):Gt("",!0),e.value==="candle"?(Ze(),pt("label",aT,[Ht(Ie("input",{type:"checkbox","onUpdate:modelValue":z[16]||(z[16]=X=>Me.value=X),"data-testid":"cf-flat"},null,512),[[rs,Me.value]]),z[29]||(z[29]=Dt(" Flat (no GL) ",-1))])):Gt("",!0),e.value==="candle"?(Ze(),pt("label",lT,[Ht(Ie("input",{type:"checkbox","onUpdate:modelValue":z[17]||(z[17]=X=>Be.value=X),"data-testid":"cf-compact"},null,512),[[rs,Be.value]]),z[30]||(z[30]=Dt(" Compact ",-1))])):Gt("",!0),z[33]||(z[33]=Ie("div",{class:"demo-spacer"},null,-1)),e.value==="grid"?(Ze(),pt(hn,{key:5},[Ie("div",cT,[Ie("button",{class:Vt({active:ne.value==="all"}),onClick:z[18]||(z[18]=X=>be("all"))},"All",2),Ie("button",{class:Vt({active:ne.value==="open"}),onClick:z[19]||(z[19]=X=>be("open"))},"Open",2),Ie("button",{class:Vt({active:ne.value==="closed"}),onClick:z[20]||(z[20]=X=>be("closed"))},"Closed",2)]),Ie("input",{class:"demo-filter",placeholder:"Quick filter…",value:de.value,onInput:We},null,40,uT)],64)):Gt("",!0)]),Ht(Ie("div",hT,[R.value?(Ze(),Ft(Ii,{key:0,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,"bend-field":I.value,label:"LOADING TRADES"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(Ze(),Ft(ed,{key:ve.value,"column-defs":_,"default-col-def":D,"row-height":28,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,magnify:M.value,pagination:!0,"pagination-page-size":50,onGridReady:ze},null,8,["theme","curvature","scanlines","glow","magnify"]))],512),[[ds,e.value==="grid"]]),Ht(Ie("div",fT,[R.value?(Ze(),Ft(Ii,{key:0,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,"bend-field":I.value,label:"OPENING LOG"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(Ze(),Ft(Su,{key:1,entries:oe.value,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,magnify:M.value,"word-wrap":!1},null,8,["entries","theme","curvature","scanlines","glow","magnify"]))],512),[[ds,e.value==="log"]]),Ht(Ie("div",dT,[R.value?(Ze(),Ft(Ii,{key:0,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,"bend-field":I.value,label:"STREAMING CANDLES"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(Ze(),Ft(id,{key:`cf-${Me.value}`,candles:re.value,overlays:Se.value?ie.value:[],markers:Se.value?te.value:[],theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,flat:Me.value,compact:Be.value,magnify:M.value},null,8,["candles","overlays","markers","theme","curvature","scanlines","glow","flat","compact","magnify"]))],512),[[ds,e.value==="candle"]]),Ht(Ie("div",pT,[Rt(hE,{cells:xt(G),theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,magnify:M.value,"bend-field":I.value,onCellClick:z[21]||(z[21]=X=>console.log("wall cell:",X))},null,8,["cells","theme","curvature","scanlines","glow","magnify","bend-field"])],512),[[ds,e.value==="wall"]]),Ht(Ie("div",mT,[R.value?(Ze(),Ft(Ii,{key:0,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,"bend-field":I.value,label:"READING THE BOOK"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(Ze(),Ft(dE,{key:1,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,magnify:M.value,value:U.value,min:-6,max:6,stance:Y.value,sub:"1 long · 2 short · 3 flat","left-label":"short","right-label":"long","side-letters":["S","L"],marks:[{value:-2,label:"crash-positioned",color:"left"},{value:3,label:"calm tape",color:"neutral"}],meter:Z.value,caption:K.value,note:"Insurance, not alpha — judge it by crash-protection, not a calm-month P&L. It bleeds a small premium in quiet tape and pays off when the long books crash.",items:O.value,"empty-text":"Flat — no positions."},null,8,["theme","curvature","scanlines","glow","magnify","value","stance","meter","caption","items"]))],512),[[ds,e.value==="gauge"]]),Ht(Ie("div",gT,[R.value?(Ze(),Ft(Ii,{key:0,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,"bend-field":I.value,label:"ATTACHING TTY"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(Ze(),Ft(sd,{key:1,entries:xe.value,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,magnify:M.value,busy:ue.value,prompt:"→ ",placeholder:"type a command (try: help, echo …, time)",onSubmit:S},null,8,["entries","theme","curvature","scanlines","glow","magnify","busy"]))],512),[[ds,e.value==="terminal"]]),e.value==="stage3d"?(Ze(),pt("div",vT,[Rt(nT,{theme:t.value},null,8,["theme"])])):Gt("",!0),Ht(Rt(qw,{"storage-key":"cathode.demo.layout","initial-layout":xt(A),"container-titles":P},{default:ks(()=>[Rt(xa,{id:"trades",title:"Trades",curvature:E.value,canvas:""},{default:ks(({resizeKey:X})=>[R.value?(Ze(),Ft(Ii,{key:0,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,"bend-field":I.value,label:"LOADING TRADES"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(Ze(),Ft(ed,{key:X,"column-defs":_,"default-col-def":D,"row-height":26,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,magnify:M.value,pagination:!0,"pagination-page-size":50,onGridReady:ze},null,8,["theme","curvature","scanlines","glow","magnify"]))]),_:1},8,["curvature"]),Rt(xa,{id:"chart",title:"Chart",curvature:E.value,canvas:""},{default:ks(({resizeKey:X})=>[R.value?(Ze(),Ft(Ii,{key:0,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,"bend-field":I.value,label:"STREAMING CANDLES"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(Ze(),Ft(id,{key:X,candles:re.value,overlays:ie.value,markers:te.value,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,magnify:M.value},null,8,["candles","overlays","markers","theme","curvature","scanlines","glow","magnify"]))]),_:1},8,["curvature"]),Rt(xa,{id:"log",title:"Log",curvature:E.value,canvas:""},{default:ks(()=>[R.value?(Ze(),Ft(Ii,{key:0,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,"bend-field":I.value,label:"OPENING LOG"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(Ze(),Ft(Su,{key:1,entries:oe.value,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,magnify:M.value,"word-wrap":!1},null,8,["entries","theme","curvature","scanlines","glow","magnify"]))]),_:1},8,["curvature"]),Rt(xa,{id:"terminal",title:"Terminal",curvature:E.value,canvas:""},{default:ks(()=>[R.value?(Ze(),Ft(Ii,{key:0,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,"bend-field":I.value,label:"ATTACHING TTY"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(Ze(),Ft(sd,{key:1,entries:xe.value,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,magnify:M.value,busy:ue.value,prompt:"→ ",onSubmit:S},null,8,["entries","theme","curvature","scanlines","glow","magnify","busy"]))]),_:1},8,["curvature"])]),_:1},8,["initial-layout"]),[[ds,e.value==="workspace"]])],2))}}),yT=fi(xT,[["__scopeId","data-v-e93eee0b"]]);d0(yT).mount("#app");
