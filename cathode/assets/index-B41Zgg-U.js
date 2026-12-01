var Fm=Object.defineProperty;var Nm=(n,e,t)=>e in n?Fm(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Fe=(n,e,t)=>Nm(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
* @vue/shared v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Eu(n){const e=Object.create(null);for(const t of n.split(","))e[t]=1;return t=>t in e}const St={},wr=[],Mi=()=>{},gd=()=>!1,el=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),tl=n=>n.startsWith("onUpdate:"),Wt=Object.assign,Tu=(n,e)=>{const t=n.indexOf(e);t>-1&&n.splice(t,1)},Om=Object.prototype.hasOwnProperty,vt=(n,e)=>Om.call(n,e),Je=Array.isArray,Er=n=>Uo(n)==="[object Map]",Wr=n=>Uo(n)==="[object Set]",af=n=>Uo(n)==="[object Date]",it=n=>typeof n=="function",Ft=n=>typeof n=="string",ri=n=>typeof n=="symbol",_t=n=>n!==null&&typeof n=="object",vd=n=>(_t(n)||it(n))&&it(n.then)&&it(n.catch),_d=Object.prototype.toString,Uo=n=>_d.call(n),Bm=n=>Uo(n).slice(8,-1),xd=n=>Uo(n)==="[object Object]",Au=n=>Ft(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,ho=Eu(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),nl=n=>{const e=Object.create(null);return t=>e[t]||(e[t]=n(t))},km=/-\w/g,ni=nl(n=>n.replace(km,e=>e.slice(1).toUpperCase())),zm=/\B([A-Z])/g,ws=nl(n=>n.replace(zm,"-$1").toLowerCase()),yd=nl(n=>n.charAt(0).toUpperCase()+n.slice(1)),xl=nl(n=>n?`on${yd(n)}`:""),yi=(n,e)=>!Object.is(n,e),Ea=(n,...e)=>{for(let t=0;t<n.length;t++)n[t](...e)},Md=(n,e,t,i=!1)=>{Object.defineProperty(n,e,{configurable:!0,enumerable:!1,writable:i,value:t})},il=n=>{const e=parseFloat(n);return isNaN(e)?n:e},Hm=n=>{const e=Ft(n)?Number(n):NaN;return isNaN(e)?n:e};let lf;const sl=()=>lf||(lf=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function On(n){if(Je(n)){const e={};for(let t=0;t<n.length;t++){const i=n[t],s=Ft(i)?Xm(i):On(i);if(s)for(const r in s)e[r]=s[r]}return e}else if(Ft(n)||_t(n))return n}const Vm=/;(?![^(]*\))/g,Gm=/:([^]+)/,Wm=/\/\*[^]*?\*\//g;function Xm(n){const e={};return n.replace(Wm,"").split(Vm).forEach(t=>{if(t){const i=t.split(Gm);i.length>1&&(e[i[0].trim()]=i[1].trim())}}),e}function Vt(n){let e="";if(Ft(n))e=n;else if(Je(n))for(let t=0;t<n.length;t++){const i=Vt(n[t]);i&&(e+=i+" ")}else if(_t(n))for(const t in n)n[t]&&(e+=t+" ");return e.trim()}const Ym="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",$m=Eu(Ym);function Sd(n){return!!n||n===""}function qm(n,e){if(n.length!==e.length)return!1;let t=!0;for(let i=0;t&&i<n.length;i++)t=Xr(n[i],e[i]);return t}function Xr(n,e){if(n===e)return!0;let t=af(n),i=af(e);if(t||i)return t&&i?n.getTime()===e.getTime():!1;if(t=ri(n),i=ri(e),t||i)return n===e;if(t=Je(n),i=Je(e),t||i)return t&&i?qm(n,e):!1;if(t=_t(n),i=_t(e),t||i){if(!t||!i)return!1;const s=Object.keys(n).length,r=Object.keys(e).length;if(s!==r)return!1;for(const o in n){const a=n.hasOwnProperty(o),l=e.hasOwnProperty(o);if(a&&!l||!a&&l||!Xr(n[o],e[o]))return!1}}return String(n)===String(e)}function Cu(n,e){return n.findIndex(t=>Xr(t,e))}const bd=n=>!!(n&&n.__v_isRef===!0),ln=n=>Ft(n)?n:n==null?"":Je(n)||_t(n)&&(n.toString===_d||!it(n.toString))?bd(n)?ln(n.value):JSON.stringify(n,wd,2):String(n),wd=(n,e)=>bd(e)?wd(n,e.value):Er(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((t,[i,s],r)=>(t[yl(i,r)+" =>"]=s,t),{})}:Wr(e)?{[`Set(${e.size})`]:[...e.values()].map(t=>yl(t))}:ri(e)?yl(e):_t(e)&&!Je(e)&&!xd(e)?String(e):e,yl=(n,e="")=>{var t;return ri(n)?`Symbol(${(t=n.description)!=null?t:e})`:n};/**
* @vue/reactivity v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let An;class Ed{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.__v_skip=!0,this.parent=An,!e&&An&&(this.index=(An.scopes||(An.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes)for(e=0,t=this.scopes.length;e<t;e++)this.scopes[e].pause();for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes)for(e=0,t=this.scopes.length;e<t;e++)this.scopes[e].resume();for(e=0,t=this.effects.length;e<t;e++)this.effects[e].resume()}}run(e){if(this._active){const t=An;try{return An=this,e()}finally{An=t}}}on(){++this._on===1&&(this.prevScope=An,An=this)}off(){this._on>0&&--this._on===0&&(An=this.prevScope,this.prevScope=void 0)}stop(e){if(this._active){this._active=!1;let t,i;for(t=0,i=this.effects.length;t<i;t++)this.effects[t].stop();for(this.effects.length=0,t=0,i=this.cleanups.length;t<i;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){for(t=0,i=this.scopes.length;t<i;t++)this.scopes[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function rl(n){return new Ed(n)}function Km(){return An}let wt;const Ml=new WeakSet;class Td{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,An&&An.active&&An.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Ml.has(this)&&(Ml.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Cd(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,cf(this),Rd(this);const e=wt,t=ii;wt=this,ii=!0;try{return this.fn()}finally{Pd(this),wt=e,ii=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Du(e);this.deps=this.depsTail=void 0,cf(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Ml.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){vc(this)&&this.run()}get dirty(){return vc(this)}}let Ad=0,po,mo;function Cd(n,e=!1){if(n.flags|=8,e){n.next=mo,mo=n;return}n.next=po,po=n}function Ru(){Ad++}function Pu(){if(--Ad>0)return;if(mo){let e=mo;for(mo=void 0;e;){const t=e.next;e.next=void 0,e.flags&=-9,e=t}}let n;for(;po;){let e=po;for(po=void 0;e;){const t=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(i){n||(n=i)}e=t}}if(n)throw n}function Rd(n){for(let e=n.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function Pd(n){let e,t=n.depsTail,i=t;for(;i;){const s=i.prevDep;i.version===-1?(i===t&&(t=s),Du(i),jm(i)):e=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=s}n.deps=e,n.depsTail=t}function vc(n){for(let e=n.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(Dd(e.dep.computed)||e.dep.version!==e.version))return!0;return!!n._dirty}function Dd(n){if(n.flags&4&&!(n.flags&16)||(n.flags&=-17,n.globalVersion===So)||(n.globalVersion=So,!n.isSSR&&n.flags&128&&(!n.deps&&!n._dirty||!vc(n))))return;n.flags|=2;const e=n.dep,t=wt,i=ii;wt=n,ii=!0;try{Rd(n);const s=n.fn(n._value);(e.version===0||yi(s,n._value))&&(n.flags|=128,n._value=s,e.version++)}catch(s){throw e.version++,s}finally{wt=t,ii=i,Pd(n),n.flags&=-3}}function Du(n,e=!1){const{dep:t,prevSub:i,nextSub:s}=n;if(i&&(i.nextSub=s,n.prevSub=void 0),s&&(s.prevSub=i,n.nextSub=void 0),t.subs===n&&(t.subs=i,!i&&t.computed)){t.computed.flags&=-5;for(let r=t.computed.deps;r;r=r.nextDep)Du(r,!0)}!e&&!--t.sc&&t.map&&t.map.delete(t.key)}function jm(n){const{prevDep:e,nextDep:t}=n;e&&(e.nextDep=t,n.prevDep=void 0),t&&(t.prevDep=e,n.nextDep=void 0)}let ii=!0;const Ld=[];function Xi(){Ld.push(ii),ii=!1}function Yi(){const n=Ld.pop();ii=n===void 0?!0:n}function cf(n){const{cleanup:e}=n;if(n.cleanup=void 0,e){const t=wt;wt=void 0;try{e()}finally{wt=t}}}let So=0;class Zm{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Lu{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!wt||!ii||wt===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==wt)t=this.activeLink=new Zm(wt,this),wt.deps?(t.prevDep=wt.depsTail,wt.depsTail.nextDep=t,wt.depsTail=t):wt.deps=wt.depsTail=t,Id(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const i=t.nextDep;i.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=i),t.prevDep=wt.depsTail,t.nextDep=void 0,wt.depsTail.nextDep=t,wt.depsTail=t,wt.deps===t&&(wt.deps=i)}return t}trigger(e){this.version++,So++,this.notify(e)}notify(e){Ru();try{for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{Pu()}}}function Id(n){if(n.dep.sc++,n.sub.flags&4){const e=n.dep.computed;if(e&&!n.dep.subs){e.flags|=20;for(let i=e.deps;i;i=i.nextDep)Id(i)}const t=n.dep.subs;t!==n&&(n.prevSub=t,t&&(t.nextSub=n)),n.dep.subs=n}}const _c=new WeakMap,Xs=Symbol(""),xc=Symbol(""),bo=Symbol("");function cn(n,e,t){if(ii&&wt){let i=_c.get(n);i||_c.set(n,i=new Map);let s=i.get(t);s||(i.set(t,s=new Lu),s.map=i,s.key=t),s.track()}}function Oi(n,e,t,i,s,r){const o=_c.get(n);if(!o){So++;return}const a=l=>{l&&l.trigger()};if(Ru(),e==="clear")o.forEach(a);else{const l=Je(n),c=l&&Au(t);if(l&&t==="length"){const u=Number(i);o.forEach((f,h)=>{(h==="length"||h===bo||!ri(h)&&h>=u)&&a(f)})}else switch((t!==void 0||o.has(void 0))&&a(o.get(t)),c&&a(o.get(bo)),e){case"add":l?c&&a(o.get("length")):(a(o.get(Xs)),Er(n)&&a(o.get(xc)));break;case"delete":l||(a(o.get(Xs)),Er(n)&&a(o.get(xc)));break;case"set":Er(n)&&a(o.get(Xs));break}}Pu()}function ir(n){const e=dt(n);return e===n?e:(cn(e,"iterate",bo),Xn(n)?e:e.map(oi))}function ol(n){return cn(n=dt(n),"iterate",bo),n}function gi(n,e){return $i(n)?Ur(Ys(n)?oi(e):e):oi(e)}const Jm={__proto__:null,[Symbol.iterator](){return Sl(this,Symbol.iterator,n=>gi(this,n))},concat(...n){return ir(this).concat(...n.map(e=>Je(e)?ir(e):e))},entries(){return Sl(this,"entries",n=>(n[1]=gi(this,n[1]),n))},every(n,e){return Ei(this,"every",n,e,void 0,arguments)},filter(n,e){return Ei(this,"filter",n,e,t=>t.map(i=>gi(this,i)),arguments)},find(n,e){return Ei(this,"find",n,e,t=>gi(this,t),arguments)},findIndex(n,e){return Ei(this,"findIndex",n,e,void 0,arguments)},findLast(n,e){return Ei(this,"findLast",n,e,t=>gi(this,t),arguments)},findLastIndex(n,e){return Ei(this,"findLastIndex",n,e,void 0,arguments)},forEach(n,e){return Ei(this,"forEach",n,e,void 0,arguments)},includes(...n){return bl(this,"includes",n)},indexOf(...n){return bl(this,"indexOf",n)},join(n){return ir(this).join(n)},lastIndexOf(...n){return bl(this,"lastIndexOf",n)},map(n,e){return Ei(this,"map",n,e,void 0,arguments)},pop(){return Zr(this,"pop")},push(...n){return Zr(this,"push",n)},reduce(n,...e){return uf(this,"reduce",n,e)},reduceRight(n,...e){return uf(this,"reduceRight",n,e)},shift(){return Zr(this,"shift")},some(n,e){return Ei(this,"some",n,e,void 0,arguments)},splice(...n){return Zr(this,"splice",n)},toReversed(){return ir(this).toReversed()},toSorted(n){return ir(this).toSorted(n)},toSpliced(...n){return ir(this).toSpliced(...n)},unshift(...n){return Zr(this,"unshift",n)},values(){return Sl(this,"values",n=>gi(this,n))}};function Sl(n,e,t){const i=ol(n),s=i[e]();return i!==n&&!Xn(n)&&(s._next=s.next,s.next=()=>{const r=s._next();return r.done||(r.value=t(r.value)),r}),s}const Qm=Array.prototype;function Ei(n,e,t,i,s,r){const o=ol(n),a=o!==n&&!Xn(n),l=o[e];if(l!==Qm[e]){const f=l.apply(n,r);return a?oi(f):f}let c=t;o!==n&&(a?c=function(f,h){return t.call(this,gi(n,f),h,n)}:t.length>2&&(c=function(f,h){return t.call(this,f,h,n)}));const u=l.call(o,c,i);return a&&s?s(u):u}function uf(n,e,t,i){const s=ol(n),r=s!==n&&!Xn(n);let o=t,a=!1;s!==n&&(r?(a=i.length===0,o=function(c,u,f){return a&&(a=!1,c=gi(n,c)),t.call(this,c,gi(n,u),f,n)}):t.length>3&&(o=function(c,u,f){return t.call(this,c,u,f,n)}));const l=s[e](o,...i);return a?gi(n,l):l}function bl(n,e,t){const i=dt(n);cn(i,"iterate",bo);const s=i[e](...t);return(s===-1||s===!1)&&Fu(t[0])?(t[0]=dt(t[0]),i[e](...t)):s}function Zr(n,e,t=[]){Xi(),Ru();const i=dt(n)[e].apply(n,t);return Pu(),Yi(),i}const eg=Eu("__proto__,__v_isRef,__isVue"),Ud=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(ri));function tg(n){ri(n)||(n=String(n));const e=dt(this);return cn(e,"has",n),e.hasOwnProperty(n)}class Fd{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,i){if(t==="__v_skip")return e.__v_skip;const s=this._isReadonly,r=this._isShallow;if(t==="__v_isReactive")return!s;if(t==="__v_isReadonly")return s;if(t==="__v_isShallow")return r;if(t==="__v_raw")return i===(s?r?fg:kd:r?Bd:Od).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(i)?e:void 0;const o=Je(e);if(!s){let l;if(o&&(l=Jm[t]))return l;if(t==="hasOwnProperty")return tg}const a=Reflect.get(e,t,pn(e)?e:i);if((ri(t)?Ud.has(t):eg(t))||(s||cn(e,"get",t),r))return a;if(pn(a)){const l=o&&Au(t)?a:a.value;return s&&_t(l)?Mc(l):l}return _t(a)?s?Mc(a):Tr(a):a}}class Nd extends Fd{constructor(e=!1){super(!1,e)}set(e,t,i,s){let r=e[t];const o=Je(e)&&Au(t);if(!this._isShallow){const c=$i(r);if(!Xn(i)&&!$i(i)&&(r=dt(r),i=dt(i)),!o&&pn(r)&&!pn(i))return c||(r.value=i),!0}const a=o?Number(t)<e.length:vt(e,t),l=Reflect.set(e,t,i,pn(e)?e:s);return e===dt(s)&&(a?yi(i,r)&&Oi(e,"set",t,i):Oi(e,"add",t,i)),l}deleteProperty(e,t){const i=vt(e,t);e[t];const s=Reflect.deleteProperty(e,t);return s&&i&&Oi(e,"delete",t,void 0),s}has(e,t){const i=Reflect.has(e,t);return(!ri(t)||!Ud.has(t))&&cn(e,"has",t),i}ownKeys(e){return cn(e,"iterate",Je(e)?"length":Xs),Reflect.ownKeys(e)}}class ng extends Fd{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}}const ig=new Nd,sg=new ng,rg=new Nd(!0);const yc=n=>n,Vo=n=>Reflect.getPrototypeOf(n);function og(n,e,t){return function(...i){const s=this.__v_raw,r=dt(s),o=Er(r),a=n==="entries"||n===Symbol.iterator&&o,l=n==="keys"&&o,c=s[n](...i),u=t?yc:e?Ur:oi;return!e&&cn(r,"iterate",l?xc:Xs),Wt(Object.create(c),{next(){const{value:f,done:h}=c.next();return h?{value:f,done:h}:{value:a?[u(f[0]),u(f[1])]:u(f),done:h}}})}}function Go(n){return function(...e){return n==="delete"?!1:n==="clear"?void 0:this}}function ag(n,e){const t={get(s){const r=this.__v_raw,o=dt(r),a=dt(s);n||(yi(s,a)&&cn(o,"get",s),cn(o,"get",a));const{has:l}=Vo(o),c=e?yc:n?Ur:oi;if(l.call(o,s))return c(r.get(s));if(l.call(o,a))return c(r.get(a));r!==o&&r.get(s)},get size(){const s=this.__v_raw;return!n&&cn(dt(s),"iterate",Xs),s.size},has(s){const r=this.__v_raw,o=dt(r),a=dt(s);return n||(yi(s,a)&&cn(o,"has",s),cn(o,"has",a)),s===a?r.has(s):r.has(s)||r.has(a)},forEach(s,r){const o=this,a=o.__v_raw,l=dt(a),c=e?yc:n?Ur:oi;return!n&&cn(l,"iterate",Xs),a.forEach((u,f)=>s.call(r,c(u),c(f),o))}};return Wt(t,n?{add:Go("add"),set:Go("set"),delete:Go("delete"),clear:Go("clear")}:{add(s){const r=dt(this),o=Vo(r),a=dt(s),l=!e&&!Xn(s)&&!$i(s)?a:s;return o.has.call(r,l)||yi(s,l)&&o.has.call(r,s)||yi(a,l)&&o.has.call(r,a)||(r.add(l),Oi(r,"add",l,l)),this},set(s,r){!e&&!Xn(r)&&!$i(r)&&(r=dt(r));const o=dt(this),{has:a,get:l}=Vo(o);let c=a.call(o,s);c||(s=dt(s),c=a.call(o,s));const u=l.call(o,s);return o.set(s,r),c?yi(r,u)&&Oi(o,"set",s,r):Oi(o,"add",s,r),this},delete(s){const r=dt(this),{has:o,get:a}=Vo(r);let l=o.call(r,s);l||(s=dt(s),l=o.call(r,s)),a&&a.call(r,s);const c=r.delete(s);return l&&Oi(r,"delete",s,void 0),c},clear(){const s=dt(this),r=s.size!==0,o=s.clear();return r&&Oi(s,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(s=>{t[s]=og(s,n,e)}),t}function Iu(n,e){const t=ag(n,e);return(i,s,r)=>s==="__v_isReactive"?!n:s==="__v_isReadonly"?n:s==="__v_raw"?i:Reflect.get(vt(t,s)&&s in i?t:i,s,r)}const lg={get:Iu(!1,!1)},cg={get:Iu(!1,!0)},ug={get:Iu(!0,!1)};const Od=new WeakMap,Bd=new WeakMap,kd=new WeakMap,fg=new WeakMap;function hg(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function dg(n){return n.__v_skip||!Object.isExtensible(n)?0:hg(Bm(n))}function Tr(n){return $i(n)?n:Uu(n,!1,ig,lg,Od)}function al(n){return Uu(n,!1,rg,cg,Bd)}function Mc(n){return Uu(n,!0,sg,ug,kd)}function Uu(n,e,t,i,s){if(!_t(n)||n.__v_raw&&!(e&&n.__v_isReactive))return n;const r=dg(n);if(r===0)return n;const o=s.get(n);if(o)return o;const a=new Proxy(n,r===2?i:t);return s.set(n,a),a}function Ys(n){return $i(n)?Ys(n.__v_raw):!!(n&&n.__v_isReactive)}function $i(n){return!!(n&&n.__v_isReadonly)}function Xn(n){return!!(n&&n.__v_isShallow)}function Fu(n){return n?!!n.__v_raw:!1}function dt(n){const e=n&&n.__v_raw;return e?dt(e):n}function pg(n){return!vt(n,"__v_skip")&&Object.isExtensible(n)&&Md(n,"__v_skip",!0),n}const oi=n=>_t(n)?Tr(n):n,Ur=n=>_t(n)?Mc(n):n;function pn(n){return n?n.__v_isRef===!0:!1}function Te(n){return mg(n,!1)}function mg(n,e){return pn(n)?n:new gg(n,e)}class gg{constructor(e,t){this.dep=new Lu,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:dt(e),this._value=t?e:oi(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){const t=this._rawValue,i=this.__v_isShallow||Xn(e)||$i(e);e=i?e:dt(e),yi(e,t)&&(this._rawValue=e,this._value=i?e:oi(e),this.dep.trigger())}}function xt(n){return pn(n)?n.value:n}const vg={get:(n,e,t)=>e==="__v_raw"?n:xt(Reflect.get(n,e,t)),set:(n,e,t,i)=>{const s=n[e];return pn(s)&&!pn(t)?(s.value=t,!0):Reflect.set(n,e,t,i)}};function zd(n){return Ys(n)?n:new Proxy(n,vg)}class _g{constructor(e,t,i){this.fn=e,this.setter=t,this._value=void 0,this.dep=new Lu(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=So-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&wt!==this)return Cd(this,!0),!0}get value(){const e=this.dep.track();return Dd(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function xg(n,e,t=!1){let i,s;return it(n)?i=n:(i=n.get,s=n.set),new _g(i,s,t)}const Wo={},Na=new WeakMap;let Ns;function yg(n,e=!1,t=Ns){if(t){let i=Na.get(t);i||Na.set(t,i=[]),i.push(n)}}function Mg(n,e,t=St){const{immediate:i,deep:s,once:r,scheduler:o,augmentJob:a,call:l}=t,c=g=>s?g:Xn(g)||s===!1||s===0?Bi(g,1):Bi(g);let u,f,h,m,_=!1,v=!1;if(pn(n)?(f=()=>n.value,_=Xn(n)):Ys(n)?(f=()=>c(n),_=!0):Je(n)?(v=!0,_=n.some(g=>Ys(g)||Xn(g)),f=()=>n.map(g=>{if(pn(g))return g.value;if(Ys(g))return c(g);if(it(g))return l?l(g,2):g()})):it(n)?e?f=l?()=>l(n,2):n:f=()=>{if(h){Xi();try{h()}finally{Yi()}}const g=Ns;Ns=u;try{return l?l(n,3,[m]):n(m)}finally{Ns=g}}:f=Mi,e&&s){const g=f,D=s===!0?1/0:s;f=()=>Bi(g(),D)}const p=Km(),d=()=>{u.stop(),p&&p.active&&Tu(p.effects,u)};if(r&&e){const g=e;e=(...D)=>{g(...D),d()}}let x=v?new Array(n.length).fill(Wo):Wo;const b=g=>{if(!(!(u.flags&1)||!u.dirty&&!g))if(e){const D=u.run();if(s||_||(v?D.some((T,E)=>yi(T,x[E])):yi(D,x))){h&&h();const T=Ns;Ns=u;try{const E=[D,x===Wo?void 0:v&&x[0]===Wo?[]:x,m];x=D,l?l(e,3,E):e(...E)}finally{Ns=T}}}else u.run()};return a&&a(b),u=new Td(f),u.scheduler=o?()=>o(b,!1):b,m=g=>yg(g,!1,u),h=u.onStop=()=>{const g=Na.get(u);if(g){if(l)l(g,4);else for(const D of g)D();Na.delete(u)}},e?i?b(!0):x=u.run():o?o(b.bind(null,!0),!0):u.run(),d.pause=u.pause.bind(u),d.resume=u.resume.bind(u),d.stop=d,d}function Bi(n,e=1/0,t){if(e<=0||!_t(n)||n.__v_skip||(t=t||new Map,(t.get(n)||0)>=e))return n;if(t.set(n,e),e--,pn(n))Bi(n.value,e,t);else if(Je(n))for(let i=0;i<n.length;i++)Bi(n[i],e,t);else if(Wr(n)||Er(n))n.forEach(i=>{Bi(i,e,t)});else if(xd(n)){for(const i in n)Bi(n[i],e,t);for(const i of Object.getOwnPropertySymbols(n))Object.prototype.propertyIsEnumerable.call(n,i)&&Bi(n[i],e,t)}return n}/**
* @vue/runtime-core v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Fo(n,e,t,i){try{return i?n(...i):n()}catch(s){ll(s,e,t)}}function ai(n,e,t,i){if(it(n)){const s=Fo(n,e,t,i);return s&&vd(s)&&s.catch(r=>{ll(r,e,t)}),s}if(Je(n)){const s=[];for(let r=0;r<n.length;r++)s.push(ai(n[r],e,t,i));return s}}function ll(n,e,t,i=!0){const s=e?e.vnode:null,{errorHandler:r,throwUnhandledErrorInProduction:o}=e&&e.appContext.config||St;if(e){let a=e.parent;const l=e.proxy,c=`https://vuejs.org/error-reference/#runtime-${t}`;for(;a;){const u=a.ec;if(u){for(let f=0;f<u.length;f++)if(u[f](n,l,c)===!1)return}a=a.parent}if(r){Xi(),Fo(r,null,10,[n,l,c]),Yi();return}}Sg(n,t,s,i,o)}function Sg(n,e,t,i=!0,s=!1){if(s)throw n;console.error(n)}const xn=[];let pi=-1;const Ar=[];let hs=null,xr=0;const Hd=Promise.resolve();let Oa=null;function mn(n){const e=Oa||Hd;return n?e.then(this?n.bind(this):n):e}function bg(n){let e=pi+1,t=xn.length;for(;e<t;){const i=e+t>>>1,s=xn[i],r=wo(s);r<n||r===n&&s.flags&2?e=i+1:t=i}return e}function Nu(n){if(!(n.flags&1)){const e=wo(n),t=xn[xn.length-1];!t||!(n.flags&2)&&e>=wo(t)?xn.push(n):xn.splice(bg(e),0,n),n.flags|=1,Vd()}}function Vd(){Oa||(Oa=Hd.then(Wd))}function wg(n){Je(n)?Ar.push(...n):hs&&n.id===-1?hs.splice(xr+1,0,n):n.flags&1||(Ar.push(n),n.flags|=1),Vd()}function ff(n,e,t=pi+1){for(;t<xn.length;t++){const i=xn[t];if(i&&i.flags&2){if(n&&i.id!==n.uid)continue;xn.splice(t,1),t--,i.flags&4&&(i.flags&=-2),i(),i.flags&4||(i.flags&=-2)}}}function Gd(n){if(Ar.length){const e=[...new Set(Ar)].sort((t,i)=>wo(t)-wo(i));if(Ar.length=0,hs){hs.push(...e);return}for(hs=e,xr=0;xr<hs.length;xr++){const t=hs[xr];t.flags&4&&(t.flags&=-2),t.flags&8||t(),t.flags&=-2}hs=null,xr=0}}const wo=n=>n.id==null?n.flags&2?-1:1/0:n.id;function Wd(n){try{for(pi=0;pi<xn.length;pi++){const e=xn[pi];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),Fo(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;pi<xn.length;pi++){const e=xn[pi];e&&(e.flags&=-2)}pi=-1,xn.length=0,Gd(),Oa=null,(xn.length||Ar.length)&&Wd()}}let dn=null,Xd=null;function Ba(n){const e=dn;return dn=n,Xd=n&&n.type.__scopeId||null,e}function Bs(n,e=dn,t){if(!e||n._n)return n;const i=(...s)=>{i._d&&Ha(-1);const r=Ba(e);let o;try{o=n(...s)}finally{Ba(r),i._d&&Ha(1)}return o};return i._n=!0,i._c=!0,i._d=!0,i}function Ht(n,e){if(dn===null)return n;const t=dl(dn),i=n.dirs||(n.dirs=[]);for(let s=0;s<e.length;s++){let[r,o,a,l=St]=e[s];r&&(it(r)&&(r={mounted:r,updated:r}),r.deep&&Bi(o),i.push({dir:r,instance:t,value:o,oldValue:void 0,arg:a,modifiers:l}))}return n}function Ts(n,e,t,i){const s=n.dirs,r=e&&e.dirs;for(let o=0;o<s.length;o++){const a=s[o];r&&(a.oldValue=r[o].value);let l=a.dir[i];l&&(Xi(),ai(l,t,8,[n.el,a,n,e]),Yi())}}function Sc(n,e){if(yn){let t=yn.provides;const i=yn.parent&&yn.parent.provides;i===t&&(t=yn.provides=Object.create(i)),t[n]=e}}function Hi(n,e,t=!1){const i=Sp();if(i||Rr){let s=Rr?Rr._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(s&&n in s)return s[n];if(arguments.length>1)return t&&it(e)?e.call(i&&i.proxy):e}}const Eg=Symbol.for("v-scx"),Tg=()=>Hi(Eg);function je(n,e,t){return Yd(n,e,t)}function Yd(n,e,t=St){const{immediate:i,deep:s,flush:r,once:o}=t,a=Wt({},t),l=e&&i||!e&&r!=="post";let c;if(Co){if(r==="sync"){const m=Tg();c=m.__watcherHandles||(m.__watcherHandles=[])}else if(!l){const m=()=>{};return m.stop=Mi,m.resume=Mi,m.pause=Mi,m}}const u=yn;a.call=(m,_,v)=>ai(m,u,_,v);let f=!1;r==="post"?a.scheduler=m=>{Tn(m,u&&u.suspense)}:r!=="sync"&&(f=!0,a.scheduler=(m,_)=>{_?m():Nu(m)}),a.augmentJob=m=>{e&&(m.flags|=4),f&&(m.flags|=2,u&&(m.id=u.uid,m.i=u))};const h=Mg(n,e,a);return Co&&(c?c.push(h):l&&h()),h}function Ag(n,e,t){const i=this.proxy,s=Ft(n)?n.includes(".")?$d(i,n):()=>i[n]:n.bind(i,i);let r;it(e)?r=e:(r=e.handler,t=e);const o=No(this),a=Yd(s,r.bind(i),t);return o(),a}function $d(n,e){const t=e.split(".");return()=>{let i=n;for(let s=0;s<t.length&&i;s++)i=i[t[s]];return i}}const Cg=Symbol("_vte"),qd=n=>n.__isTeleport,mi=Symbol("_leaveCb"),Jr=Symbol("_enterCb");function Rg(){const n={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return Sn(()=>{n.isMounted=!0}),Ou(()=>{n.isUnmounting=!0}),n}const Vn=[Function,Array],Kd={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:Vn,onEnter:Vn,onAfterEnter:Vn,onEnterCancelled:Vn,onBeforeLeave:Vn,onLeave:Vn,onAfterLeave:Vn,onLeaveCancelled:Vn,onBeforeAppear:Vn,onAppear:Vn,onAfterAppear:Vn,onAppearCancelled:Vn},jd=n=>{const e=n.subTree;return e.component?jd(e.component):e},Pg={name:"BaseTransition",props:Kd,setup(n,{slots:e}){const t=Sp(),i=Rg();return()=>{const s=e.default&&Qd(e.default(),!0);if(!s||!s.length)return;const r=Zd(s),o=dt(n),{mode:a}=o;if(i.isLeaving)return wl(r);const l=hf(r);if(!l)return wl(r);let c=bc(l,o,i,t,f=>c=f);l.type!==hn&&Eo(l,c);let u=t.subTree&&hf(t.subTree);if(u&&u.type!==hn&&!ks(u,l)&&jd(t).type!==hn){let f=bc(u,o,i,t);if(Eo(u,f),a==="out-in"&&l.type!==hn)return i.isLeaving=!0,f.afterLeave=()=>{i.isLeaving=!1,t.job.flags&8||t.update(),delete f.afterLeave,u=void 0},wl(r);a==="in-out"&&l.type!==hn?f.delayLeave=(h,m,_)=>{const v=Jd(i,u);v[String(u.key)]=u,h[mi]=()=>{m(),h[mi]=void 0,delete c.delayedLeave,u=void 0},c.delayedLeave=()=>{_(),delete c.delayedLeave,u=void 0}}:u=void 0}else u&&(u=void 0);return r}}};function Zd(n){let e=n[0];if(n.length>1){for(const t of n)if(t.type!==hn){e=t;break}}return e}const Dg=Pg;function Jd(n,e){const{leavingVNodes:t}=n;let i=t.get(e.type);return i||(i=Object.create(null),t.set(e.type,i)),i}function bc(n,e,t,i,s){const{appear:r,mode:o,persisted:a=!1,onBeforeEnter:l,onEnter:c,onAfterEnter:u,onEnterCancelled:f,onBeforeLeave:h,onLeave:m,onAfterLeave:_,onLeaveCancelled:v,onBeforeAppear:p,onAppear:d,onAfterAppear:x,onAppearCancelled:b}=e,g=String(n.key),D=Jd(t,n),T=(y,M)=>{y&&ai(y,i,9,M)},E=(y,M)=>{const R=M[1];T(y,M),Je(y)?y.every(F=>F.length<=1)&&R():y.length<=1&&R()},I={mode:o,persisted:a,beforeEnter(y){let M=l;if(!t.isMounted)if(r)M=p||l;else return;y[mi]&&y[mi](!0);const R=D[g];R&&ks(n,R)&&R.el[mi]&&R.el[mi](),T(M,[y])},enter(y){if(D[g]===n)return;let M=c,R=u,F=f;if(!t.isMounted)if(r)M=d||c,R=x||u,F=b||f;else return;let O=!1;y[Jr]=Z=>{O||(O=!0,Z?T(F,[y]):T(R,[y]),I.delayedLeave&&I.delayedLeave(),y[Jr]=void 0)};const $=y[Jr].bind(null,!1);M?E(M,[y,$]):$()},leave(y,M){const R=String(n.key);if(y[Jr]&&y[Jr](!0),t.isUnmounting)return M();T(h,[y]);let F=!1;y[mi]=$=>{F||(F=!0,M(),$?T(v,[y]):T(_,[y]),y[mi]=void 0,D[R]===n&&delete D[R])};const O=y[mi].bind(null,!1);D[R]=n,m?E(m,[y,O]):O()},clone(y){const M=bc(y,e,t,i,s);return s&&s(M),M}};return I}function wl(n){if(cl(n))return n=Ss(n),n.children=null,n}function hf(n){if(!cl(n))return qd(n.type)&&n.children?Zd(n.children):n;if(n.component)return n.component.subTree;const{shapeFlag:e,children:t}=n;if(t){if(e&16)return t[0];if(e&32&&it(t.default))return t.default()}}function Eo(n,e){n.shapeFlag&6&&n.component?(n.transition=e,Eo(n.component.subTree,e)):n.shapeFlag&128?(n.ssContent.transition=e.clone(n.ssContent),n.ssFallback.transition=e.clone(n.ssFallback)):n.transition=e}function Qd(n,e=!1,t){let i=[],s=0;for(let r=0;r<n.length;r++){let o=n[r];const a=t==null?o.key:String(t)+String(o.key!=null?o.key:r);o.type===un?(o.patchFlag&128&&s++,i=i.concat(Qd(o.children,e,a))):(e||o.type!==hn)&&i.push(a!=null?Ss(o,{key:a}):o)}if(s>1)for(let r=0;r<i.length;r++)i[r].patchFlag=-2;return i}function ci(n,e){return it(n)?Wt({name:n.name},e,{setup:n}):n}function ep(n){n.ids=[n.ids[0]+n.ids[2]+++"-",0,0]}function df(n,e){let t;return!!((t=Object.getOwnPropertyDescriptor(n,e))&&!t.configurable)}const ka=new WeakMap;function go(n,e,t,i,s=!1){if(Je(n)){n.forEach((v,p)=>go(v,e&&(Je(e)?e[p]:e),t,i,s));return}if(Cr(i)&&!s){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&go(n,e,t,i.component.subTree);return}const r=i.shapeFlag&4?dl(i.component):i.el,o=s?null:r,{i:a,r:l}=n,c=e&&e.r,u=a.refs===St?a.refs={}:a.refs,f=a.setupState,h=dt(f),m=f===St?gd:v=>df(u,v)?!1:vt(h,v),_=(v,p)=>!(p&&df(u,p));if(c!=null&&c!==l){if(pf(e),Ft(c))u[c]=null,m(c)&&(f[c]=null);else if(pn(c)){const v=e;_(c,v.k)&&(c.value=null),v.k&&(u[v.k]=null)}}if(it(l))Fo(l,a,12,[o,u]);else{const v=Ft(l),p=pn(l);if(v||p){const d=()=>{if(n.f){const x=v?m(l)?f[l]:u[l]:_()||!n.k?l.value:u[n.k];if(s)Je(x)&&Tu(x,r);else if(Je(x))x.includes(r)||x.push(r);else if(v)u[l]=[r],m(l)&&(f[l]=u[l]);else{const b=[r];_(l,n.k)&&(l.value=b),n.k&&(u[n.k]=b)}}else v?(u[l]=o,m(l)&&(f[l]=o)):p&&(_(l,n.k)&&(l.value=o),n.k&&(u[n.k]=o))};if(o){const x=()=>{d(),ka.delete(n)};x.id=-1,ka.set(n,x),Tn(x,t)}else pf(n),d()}}}function pf(n){const e=ka.get(n);e&&(e.flags|=8,ka.delete(n))}sl().requestIdleCallback;sl().cancelIdleCallback;const Cr=n=>!!n.type.__asyncLoader,cl=n=>n.type.__isKeepAlive;function Lg(n,e){tp(n,"a",e)}function Ig(n,e){tp(n,"da",e)}function tp(n,e,t=yn){const i=n.__wdc||(n.__wdc=()=>{let s=t;for(;s;){if(s.isDeactivated)return;s=s.parent}return n()});if(ul(e,i,t),t){let s=t.parent;for(;s&&s.parent;)cl(s.parent.vnode)&&Ug(i,e,t,s),s=s.parent}}function Ug(n,e,t,i){const s=ul(e,n,i,!0);kn(()=>{Tu(i[e],s)},t)}function ul(n,e,t=yn,i=!1){if(t){const s=t[n]||(t[n]=[]),r=e.__weh||(e.__weh=(...o)=>{Xi();const a=No(t),l=ai(e,t,n,o);return a(),Yi(),l});return i?s.unshift(r):s.push(r),r}}const Ji=n=>(e,t=yn)=>{(!Co||n==="sp")&&ul(n,(...i)=>e(...i),t)},Fg=Ji("bm"),Sn=Ji("m"),Ng=Ji("bu"),Og=Ji("u"),Ou=Ji("bum"),kn=Ji("um"),Bg=Ji("sp"),kg=Ji("rtg"),zg=Ji("rtc");function Hg(n,e=yn){ul("ec",n,e)}const Vg=Symbol.for("v-ndc");function Gg(n,e,t,i){let s;const r=t,o=Je(n);if(o||Ft(n)){const a=o&&Ys(n);let l=!1,c=!1;a&&(l=!Xn(n),c=$i(n),n=ol(n)),s=new Array(n.length);for(let u=0,f=n.length;u<f;u++)s[u]=e(l?c?Ur(oi(n[u])):oi(n[u]):n[u],u,void 0,r)}else if(typeof n=="number"){s=new Array(n);for(let a=0;a<n;a++)s[a]=e(a+1,a,void 0,r)}else if(_t(n))if(n[Symbol.iterator])s=Array.from(n,(a,l)=>e(a,l,void 0,r));else{const a=Object.keys(n);s=new Array(a.length);for(let l=0,c=a.length;l<c;l++){const u=a[l];s[l]=e(n[u],u,l,r)}}else s=[];return s}function wc(n,e,t={},i,s){if(dn.ce||dn.parent&&Cr(dn.parent)&&dn.parent.ce){const c=Object.keys(t).length>0;return e!=="default"&&(t.name=e),Ze(),It(un,null,[Ct("slot",t,i)],c?-2:64)}let r=n[e];r&&r._c&&(r._d=!1),Ze();const o=r&&np(r(t)),a=t.key||o&&o.key,l=It(un,{key:(a&&!ri(a)?a:`_${e}`)+(!o&&i?"_fb":"")},o||[],o&&n._===1?64:-2);return r&&r._c&&(r._d=!0),l}function np(n){return n.some(e=>Ao(e)?!(e.type===hn||e.type===un&&!np(e.children)):!0)?n:null}const Ec=n=>n?bp(n)?dl(n):Ec(n.parent):null,vo=Wt(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>Ec(n.parent),$root:n=>Ec(n.root),$host:n=>n.ce,$emit:n=>n.emit,$options:n=>sp(n),$forceUpdate:n=>n.f||(n.f=()=>{Nu(n.update)}),$nextTick:n=>n.n||(n.n=mn.bind(n.proxy)),$watch:n=>Ag.bind(n)}),El=(n,e)=>n!==St&&!n.__isScriptSetup&&vt(n,e),Wg={get({_:n},e){if(e==="__v_skip")return!0;const{ctx:t,setupState:i,data:s,props:r,accessCache:o,type:a,appContext:l}=n;if(e[0]!=="$"){const h=o[e];if(h!==void 0)switch(h){case 1:return i[e];case 2:return s[e];case 4:return t[e];case 3:return r[e]}else{if(El(i,e))return o[e]=1,i[e];if(s!==St&&vt(s,e))return o[e]=2,s[e];if(vt(r,e))return o[e]=3,r[e];if(t!==St&&vt(t,e))return o[e]=4,t[e];Tc&&(o[e]=0)}}const c=vo[e];let u,f;if(c)return e==="$attrs"&&cn(n.attrs,"get",""),c(n);if((u=a.__cssModules)&&(u=u[e]))return u;if(t!==St&&vt(t,e))return o[e]=4,t[e];if(f=l.config.globalProperties,vt(f,e))return f[e]},set({_:n},e,t){const{data:i,setupState:s,ctx:r}=n;return El(s,e)?(s[e]=t,!0):i!==St&&vt(i,e)?(i[e]=t,!0):vt(n.props,e)||e[0]==="$"&&e.slice(1)in n?!1:(r[e]=t,!0)},has({_:{data:n,setupState:e,accessCache:t,ctx:i,appContext:s,props:r,type:o}},a){let l;return!!(t[a]||n!==St&&a[0]!=="$"&&vt(n,a)||El(e,a)||vt(r,a)||vt(i,a)||vt(vo,a)||vt(s.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(n,e,t){return t.get!=null?n._.accessCache[e]=0:vt(t,"value")&&this.set(n,e,t.value,null),Reflect.defineProperty(n,e,t)}};function mf(n){return Je(n)?n.reduce((e,t)=>(e[t]=null,e),{}):n}let Tc=!0;function Xg(n){const e=sp(n),t=n.proxy,i=n.ctx;Tc=!1,e.beforeCreate&&gf(e.beforeCreate,n,"bc");const{data:s,computed:r,methods:o,watch:a,provide:l,inject:c,created:u,beforeMount:f,mounted:h,beforeUpdate:m,updated:_,activated:v,deactivated:p,beforeDestroy:d,beforeUnmount:x,destroyed:b,unmounted:g,render:D,renderTracked:T,renderTriggered:E,errorCaptured:I,serverPrefetch:y,expose:M,inheritAttrs:R,components:F,directives:O,filters:$}=e;if(c&&Yg(c,i,null),o)for(const Q in o){const H=o[Q];it(H)&&(i[Q]=H.bind(t))}if(s){const Q=s.call(t,t);_t(Q)&&(n.data=Tr(Q))}if(Tc=!0,r)for(const Q in r){const H=r[Q],ie=it(H)?H.bind(t,t):it(H.get)?H.get.bind(t,t):Mi,B=!it(H)&&it(H.set)?H.set.bind(t):Mi,J=nt({get:ie,set:B});Object.defineProperty(i,Q,{enumerable:!0,configurable:!0,get:()=>J.value,set:Y=>J.value=Y})}if(a)for(const Q in a)ip(a[Q],i,t,Q);if(l){const Q=it(l)?l.call(t):l;Reflect.ownKeys(Q).forEach(H=>{Sc(H,Q[H])})}u&&gf(u,n,"c");function q(Q,H){Je(H)?H.forEach(ie=>Q(ie.bind(t))):H&&Q(H.bind(t))}if(q(Fg,f),q(Sn,h),q(Ng,m),q(Og,_),q(Lg,v),q(Ig,p),q(Hg,I),q(zg,T),q(kg,E),q(Ou,x),q(kn,g),q(Bg,y),Je(M))if(M.length){const Q=n.exposed||(n.exposed={});M.forEach(H=>{Object.defineProperty(Q,H,{get:()=>t[H],set:ie=>t[H]=ie,enumerable:!0})})}else n.exposed||(n.exposed={});D&&n.render===Mi&&(n.render=D),R!=null&&(n.inheritAttrs=R),F&&(n.components=F),O&&(n.directives=O),y&&ep(n)}function Yg(n,e,t=Mi){Je(n)&&(n=Ac(n));for(const i in n){const s=n[i];let r;_t(s)?"default"in s?r=Hi(s.from||i,s.default,!0):r=Hi(s.from||i):r=Hi(s),pn(r)?Object.defineProperty(e,i,{enumerable:!0,configurable:!0,get:()=>r.value,set:o=>r.value=o}):e[i]=r}}function gf(n,e,t){ai(Je(n)?n.map(i=>i.bind(e.proxy)):n.bind(e.proxy),e,t)}function ip(n,e,t,i){let s=i.includes(".")?$d(t,i):()=>t[i];if(Ft(n)){const r=e[n];it(r)&&je(s,r)}else if(it(n))je(s,n.bind(t));else if(_t(n))if(Je(n))n.forEach(r=>ip(r,e,t,i));else{const r=it(n.handler)?n.handler.bind(t):e[n.handler];it(r)&&je(s,r,n)}}function sp(n){const e=n.type,{mixins:t,extends:i}=e,{mixins:s,optionsCache:r,config:{optionMergeStrategies:o}}=n.appContext,a=r.get(e);let l;return a?l=a:!s.length&&!t&&!i?l=e:(l={},s.length&&s.forEach(c=>za(l,c,o,!0)),za(l,e,o)),_t(e)&&r.set(e,l),l}function za(n,e,t,i=!1){const{mixins:s,extends:r}=e;r&&za(n,r,t,!0),s&&s.forEach(o=>za(n,o,t,!0));for(const o in e)if(!(i&&o==="expose")){const a=$g[o]||t&&t[o];n[o]=a?a(n[o],e[o]):e[o]}return n}const $g={data:vf,props:_f,emits:_f,methods:lo,computed:lo,beforeCreate:gn,created:gn,beforeMount:gn,mounted:gn,beforeUpdate:gn,updated:gn,beforeDestroy:gn,beforeUnmount:gn,destroyed:gn,unmounted:gn,activated:gn,deactivated:gn,errorCaptured:gn,serverPrefetch:gn,components:lo,directives:lo,watch:Kg,provide:vf,inject:qg};function vf(n,e){return e?n?function(){return Wt(it(n)?n.call(this,this):n,it(e)?e.call(this,this):e)}:e:n}function qg(n,e){return lo(Ac(n),Ac(e))}function Ac(n){if(Je(n)){const e={};for(let t=0;t<n.length;t++)e[n[t]]=n[t];return e}return n}function gn(n,e){return n?[...new Set([].concat(n,e))]:e}function lo(n,e){return n?Wt(Object.create(null),n,e):e}function _f(n,e){return n?Je(n)&&Je(e)?[...new Set([...n,...e])]:Wt(Object.create(null),mf(n),mf(e??{})):e}function Kg(n,e){if(!n)return e;if(!e)return n;const t=Wt(Object.create(null),n);for(const i in e)t[i]=gn(n[i],e[i]);return t}function rp(){return{app:null,config:{isNativeTag:gd,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let jg=0;function Zg(n,e){return function(i,s=null){it(i)||(i=Wt({},i)),s!=null&&!_t(s)&&(s=null);const r=rp(),o=new WeakSet,a=[];let l=!1;const c=r.app={_uid:jg++,_component:i,_props:s,_container:null,_context:r,_instance:null,version:Rv,get config(){return r.config},set config(u){},use(u,...f){return o.has(u)||(u&&it(u.install)?(o.add(u),u.install(c,...f)):it(u)&&(o.add(u),u(c,...f))),c},mixin(u){return r.mixins.includes(u)||r.mixins.push(u),c},component(u,f){return f?(r.components[u]=f,c):r.components[u]},directive(u,f){return f?(r.directives[u]=f,c):r.directives[u]},mount(u,f,h){if(!l){const m=c._ceVNode||Ct(i,s);return m.appContext=r,h===!0?h="svg":h===!1&&(h=void 0),n(m,u,h),l=!0,c._container=u,u.__vue_app__=c,dl(m.component)}},onUnmount(u){a.push(u)},unmount(){l&&(ai(a,c._instance,16),n(null,c._container),delete c._container.__vue_app__)},provide(u,f){return r.provides[u]=f,c},runWithContext(u){const f=Rr;Rr=c;try{return u()}finally{Rr=f}}};return c}}let Rr=null;const Jg=(n,e)=>e==="modelValue"||e==="model-value"?n.modelModifiers:n[`${e}Modifiers`]||n[`${ni(e)}Modifiers`]||n[`${ws(e)}Modifiers`];function Qg(n,e,...t){if(n.isUnmounted)return;const i=n.vnode.props||St;let s=t;const r=e.startsWith("update:"),o=r&&Jg(i,e.slice(7));o&&(o.trim&&(s=t.map(u=>Ft(u)?u.trim():u)),o.number&&(s=t.map(il)));let a,l=i[a=xl(e)]||i[a=xl(ni(e))];!l&&r&&(l=i[a=xl(ws(e))]),l&&ai(l,n,6,s);const c=i[a+"Once"];if(c){if(!n.emitted)n.emitted={};else if(n.emitted[a])return;n.emitted[a]=!0,ai(c,n,6,s)}}const ev=new WeakMap;function op(n,e,t=!1){const i=t?ev:e.emitsCache,s=i.get(n);if(s!==void 0)return s;const r=n.emits;let o={},a=!1;if(!it(n)){const l=c=>{const u=op(c,e,!0);u&&(a=!0,Wt(o,u))};!t&&e.mixins.length&&e.mixins.forEach(l),n.extends&&l(n.extends),n.mixins&&n.mixins.forEach(l)}return!r&&!a?(_t(n)&&i.set(n,null),null):(Je(r)?r.forEach(l=>o[l]=null):Wt(o,r),_t(n)&&i.set(n,o),o)}function fl(n,e){return!n||!el(e)?!1:(e=e.slice(2).replace(/Once$/,""),vt(n,e[0].toLowerCase()+e.slice(1))||vt(n,ws(e))||vt(n,e))}function xf(n){const{type:e,vnode:t,proxy:i,withProxy:s,propsOptions:[r],slots:o,attrs:a,emit:l,render:c,renderCache:u,props:f,data:h,setupState:m,ctx:_,inheritAttrs:v}=n,p=Ba(n);let d,x;try{if(t.shapeFlag&4){const g=s||i,D=g;d=vi(c.call(D,g,u,f,m,h,_)),x=a}else{const g=e;d=vi(g.length>1?g(f,{attrs:a,slots:o,emit:l}):g(f,null)),x=e.props?a:tv(a)}}catch(g){_o.length=0,ll(g,n,1),d=Ct(hn)}let b=d;if(x&&v!==!1){const g=Object.keys(x),{shapeFlag:D}=b;g.length&&D&7&&(r&&g.some(tl)&&(x=nv(x,r)),b=Ss(b,x,!1,!0))}return t.dirs&&(b=Ss(b,null,!1,!0),b.dirs=b.dirs?b.dirs.concat(t.dirs):t.dirs),t.transition&&Eo(b,t.transition),d=b,Ba(p),d}const tv=n=>{let e;for(const t in n)(t==="class"||t==="style"||el(t))&&((e||(e={}))[t]=n[t]);return e},nv=(n,e)=>{const t={};for(const i in n)(!tl(i)||!(i.slice(9)in e))&&(t[i]=n[i]);return t};function iv(n,e,t){const{props:i,children:s,component:r}=n,{props:o,children:a,patchFlag:l}=e,c=r.emitsOptions;if(e.dirs||e.transition)return!0;if(t&&l>=0){if(l&1024)return!0;if(l&16)return i?yf(i,o,c):!!o;if(l&8){const u=e.dynamicProps;for(let f=0;f<u.length;f++){const h=u[f];if(ap(o,i,h)&&!fl(c,h))return!0}}}else return(s||a)&&(!a||!a.$stable)?!0:i===o?!1:i?o?yf(i,o,c):!0:!!o;return!1}function yf(n,e,t){const i=Object.keys(e);if(i.length!==Object.keys(n).length)return!0;for(let s=0;s<i.length;s++){const r=i[s];if(ap(e,n,r)&&!fl(t,r))return!0}return!1}function ap(n,e,t){const i=n[t],s=e[t];return t==="style"&&_t(i)&&_t(s)?!Xr(i,s):i!==s}function sv({vnode:n,parent:e,suspense:t},i){for(;e;){const s=e.subTree;if(s.suspense&&s.suspense.activeBranch===n&&(s.suspense.vnode.el=s.el=i,n=s),s===n)(n=e.vnode).el=i,e=e.parent;else break}t&&t.activeBranch===n&&(t.vnode.el=i)}const lp={},cp=()=>Object.create(lp),up=n=>Object.getPrototypeOf(n)===lp;function rv(n,e,t,i=!1){const s={},r=cp();n.propsDefaults=Object.create(null),fp(n,e,s,r);for(const o in n.propsOptions[0])o in s||(s[o]=void 0);t?n.props=i?s:al(s):n.type.props?n.props=s:n.props=r,n.attrs=r}function ov(n,e,t,i){const{props:s,attrs:r,vnode:{patchFlag:o}}=n,a=dt(s),[l]=n.propsOptions;let c=!1;if((i||o>0)&&!(o&16)){if(o&8){const u=n.vnode.dynamicProps;for(let f=0;f<u.length;f++){let h=u[f];if(fl(n.emitsOptions,h))continue;const m=e[h];if(l)if(vt(r,h))m!==r[h]&&(r[h]=m,c=!0);else{const _=ni(h);s[_]=Cc(l,a,_,m,n,!1)}else m!==r[h]&&(r[h]=m,c=!0)}}}else{fp(n,e,s,r)&&(c=!0);let u;for(const f in a)(!e||!vt(e,f)&&((u=ws(f))===f||!vt(e,u)))&&(l?t&&(t[f]!==void 0||t[u]!==void 0)&&(s[f]=Cc(l,a,f,void 0,n,!0)):delete s[f]);if(r!==a)for(const f in r)(!e||!vt(e,f))&&(delete r[f],c=!0)}c&&Oi(n.attrs,"set","")}function fp(n,e,t,i){const[s,r]=n.propsOptions;let o=!1,a;if(e)for(let l in e){if(ho(l))continue;const c=e[l];let u;s&&vt(s,u=ni(l))?!r||!r.includes(u)?t[u]=c:(a||(a={}))[u]=c:fl(n.emitsOptions,l)||(!(l in i)||c!==i[l])&&(i[l]=c,o=!0)}if(r){const l=dt(t),c=a||St;for(let u=0;u<r.length;u++){const f=r[u];t[f]=Cc(s,l,f,c[f],n,!vt(c,f))}}return o}function Cc(n,e,t,i,s,r){const o=n[t];if(o!=null){const a=vt(o,"default");if(a&&i===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&it(l)){const{propsDefaults:c}=s;if(t in c)i=c[t];else{const u=No(s);i=c[t]=l.call(null,e),u()}}else i=l;s.ce&&s.ce._setProp(t,i)}o[0]&&(r&&!a?i=!1:o[1]&&(i===""||i===ws(t))&&(i=!0))}return i}const av=new WeakMap;function hp(n,e,t=!1){const i=t?av:e.propsCache,s=i.get(n);if(s)return s;const r=n.props,o={},a=[];let l=!1;if(!it(n)){const u=f=>{l=!0;const[h,m]=hp(f,e,!0);Wt(o,h),m&&a.push(...m)};!t&&e.mixins.length&&e.mixins.forEach(u),n.extends&&u(n.extends),n.mixins&&n.mixins.forEach(u)}if(!r&&!l)return _t(n)&&i.set(n,wr),wr;if(Je(r))for(let u=0;u<r.length;u++){const f=ni(r[u]);Mf(f)&&(o[f]=St)}else if(r)for(const u in r){const f=ni(u);if(Mf(f)){const h=r[u],m=o[f]=Je(h)||it(h)?{type:h}:Wt({},h),_=m.type;let v=!1,p=!0;if(Je(_))for(let d=0;d<_.length;++d){const x=_[d],b=it(x)&&x.name;if(b==="Boolean"){v=!0;break}else b==="String"&&(p=!1)}else v=it(_)&&_.name==="Boolean";m[0]=v,m[1]=p,(v||vt(m,"default"))&&a.push(f)}}const c=[o,a];return _t(n)&&i.set(n,c),c}function Mf(n){return n[0]!=="$"&&!ho(n)}const Bu=n=>n==="_"||n==="_ctx"||n==="$stable",ku=n=>Je(n)?n.map(vi):[vi(n)],lv=(n,e,t)=>{if(e._n)return e;const i=Bs((...s)=>ku(e(...s)),t);return i._c=!1,i},dp=(n,e,t)=>{const i=n._ctx;for(const s in n){if(Bu(s))continue;const r=n[s];if(it(r))e[s]=lv(s,r,i);else if(r!=null){const o=ku(r);e[s]=()=>o}}},pp=(n,e)=>{const t=ku(e);n.slots.default=()=>t},mp=(n,e,t)=>{for(const i in e)(t||!Bu(i))&&(n[i]=e[i])},cv=(n,e,t)=>{const i=n.slots=cp();if(n.vnode.shapeFlag&32){const s=e._;s?(mp(i,e,t),t&&Md(i,"_",s,!0)):dp(e,i)}else e&&pp(n,e)},uv=(n,e,t)=>{const{vnode:i,slots:s}=n;let r=!0,o=St;if(i.shapeFlag&32){const a=e._;a?t&&a===1?r=!1:mp(s,e,t):(r=!e.$stable,dp(e,s)),o=e}else e&&(pp(n,e),o={default:1});if(r)for(const a in s)!Bu(a)&&o[a]==null&&delete s[a]},Tn=mv;function fv(n){return hv(n)}function hv(n,e){const t=sl();t.__VUE__=!0;const{insert:i,remove:s,patchProp:r,createElement:o,createText:a,createComment:l,setText:c,setElementText:u,parentNode:f,nextSibling:h,setScopeId:m=Mi,insertStaticContent:_}=n,v=(P,N,A,he=null,se=null,re=null,ce=void 0,ge=null,le=!!N.dynamicChildren)=>{if(P===N)return;P&&!ks(P,N)&&(he=_e(P),Y(P,se,re,!0),P=null),N.patchFlag===-2&&(le=!1,N.dynamicChildren=null);const{type:w,ref:S,shapeFlag:L}=N;switch(w){case hl:p(P,N,A,he);break;case hn:d(P,N,A,he);break;case Al:P==null&&x(N,A,he,ce);break;case un:F(P,N,A,he,se,re,ce,ge,le);break;default:L&1?D(P,N,A,he,se,re,ce,ge,le):L&6?O(P,N,A,he,se,re,ce,ge,le):(L&64||L&128)&&w.process(P,N,A,he,se,re,ce,ge,le,We)}S!=null&&se?go(S,P&&P.ref,re,N||P,!N):S==null&&P&&P.ref!=null&&go(P.ref,null,re,P,!0)},p=(P,N,A,he)=>{if(P==null)i(N.el=a(N.children),A,he);else{const se=N.el=P.el;N.children!==P.children&&c(se,N.children)}},d=(P,N,A,he)=>{P==null?i(N.el=l(N.children||""),A,he):N.el=P.el},x=(P,N,A,he)=>{[P.el,P.anchor]=_(P.children,N,A,he,P.el,P.anchor)},b=({el:P,anchor:N},A,he)=>{let se;for(;P&&P!==N;)se=h(P),i(P,A,he),P=se;i(N,A,he)},g=({el:P,anchor:N})=>{let A;for(;P&&P!==N;)A=h(P),s(P),P=A;s(N)},D=(P,N,A,he,se,re,ce,ge,le)=>{if(N.type==="svg"?ce="svg":N.type==="math"&&(ce="mathml"),P==null)T(N,A,he,se,re,ce,ge,le);else{const w=P.el&&P.el._isVueCE?P.el:null;try{w&&w._beginPatch(),y(P,N,se,re,ce,ge,le)}finally{w&&w._endPatch()}}},T=(P,N,A,he,se,re,ce,ge)=>{let le,w;const{props:S,shapeFlag:L,transition:U,dirs:k}=P;if(le=P.el=o(P.type,re,S&&S.is,S),L&8?u(le,P.children):L&16&&I(P.children,le,null,he,se,Tl(P,re),ce,ge),k&&Ts(P,null,he,"created"),E(le,P,P.scopeId,ce,he),S){for(const ye in S)ye!=="value"&&!ho(ye)&&r(le,ye,null,S[ye],re,he);"value"in S&&r(le,"value",null,S.value,re),(w=S.onVnodeBeforeMount)&&hi(w,he,P)}k&&Ts(P,null,he,"beforeMount");const X=dv(se,U);X&&U.beforeEnter(le),i(le,N,A),((w=S&&S.onVnodeMounted)||X||k)&&Tn(()=>{try{w&&hi(w,he,P),X&&U.enter(le),k&&Ts(P,null,he,"mounted")}finally{}},se)},E=(P,N,A,he,se)=>{if(A&&m(P,A),he)for(let re=0;re<he.length;re++)m(P,he[re]);if(se){let re=se.subTree;if(N===re||xp(re.type)&&(re.ssContent===N||re.ssFallback===N)){const ce=se.vnode;E(P,ce,ce.scopeId,ce.slotScopeIds,se.parent)}}},I=(P,N,A,he,se,re,ce,ge,le=0)=>{for(let w=le;w<P.length;w++){const S=P[w]=ge?Ni(P[w]):vi(P[w]);v(null,S,N,A,he,se,re,ce,ge)}},y=(P,N,A,he,se,re,ce)=>{const ge=N.el=P.el;let{patchFlag:le,dynamicChildren:w,dirs:S}=N;le|=P.patchFlag&16;const L=P.props||St,U=N.props||St;let k;if(A&&As(A,!1),(k=U.onVnodeBeforeUpdate)&&hi(k,A,N,P),S&&Ts(N,P,A,"beforeUpdate"),A&&As(A,!0),(L.innerHTML&&U.innerHTML==null||L.textContent&&U.textContent==null)&&u(ge,""),w?M(P.dynamicChildren,w,ge,A,he,Tl(N,se),re):ce||H(P,N,ge,null,A,he,Tl(N,se),re,!1),le>0){if(le&16)R(ge,L,U,A,se);else if(le&2&&L.class!==U.class&&r(ge,"class",null,U.class,se),le&4&&r(ge,"style",L.style,U.style,se),le&8){const X=N.dynamicProps;for(let ye=0;ye<X.length;ye++){const ve=X[ye],Ee=L[ve],He=U[ve];(He!==Ee||ve==="value")&&r(ge,ve,Ee,He,se,A)}}le&1&&P.children!==N.children&&u(ge,N.children)}else!ce&&w==null&&R(ge,L,U,A,se);((k=U.onVnodeUpdated)||S)&&Tn(()=>{k&&hi(k,A,N,P),S&&Ts(N,P,A,"updated")},he)},M=(P,N,A,he,se,re,ce)=>{for(let ge=0;ge<N.length;ge++){const le=P[ge],w=N[ge],S=le.el&&(le.type===un||!ks(le,w)||le.shapeFlag&198)?f(le.el):A;v(le,w,S,null,he,se,re,ce,!0)}},R=(P,N,A,he,se)=>{if(N!==A){if(N!==St)for(const re in N)!ho(re)&&!(re in A)&&r(P,re,N[re],null,se,he);for(const re in A){if(ho(re))continue;const ce=A[re],ge=N[re];ce!==ge&&re!=="value"&&r(P,re,ge,ce,se,he)}"value"in A&&r(P,"value",N.value,A.value,se)}},F=(P,N,A,he,se,re,ce,ge,le)=>{const w=N.el=P?P.el:a(""),S=N.anchor=P?P.anchor:a("");let{patchFlag:L,dynamicChildren:U,slotScopeIds:k}=N;k&&(ge=ge?ge.concat(k):k),P==null?(i(w,A,he),i(S,A,he),I(N.children||[],A,S,se,re,ce,ge,le)):L>0&&L&64&&U&&P.dynamicChildren&&P.dynamicChildren.length===U.length?(M(P.dynamicChildren,U,A,se,re,ce,ge),(N.key!=null||se&&N===se.subTree)&&gp(P,N,!0)):H(P,N,A,S,se,re,ce,ge,le)},O=(P,N,A,he,se,re,ce,ge,le)=>{N.slotScopeIds=ge,P==null?N.shapeFlag&512?se.ctx.activate(N,A,he,ce,le):$(N,A,he,se,re,ce,le):Z(P,N,le)},$=(P,N,A,he,se,re,ce)=>{const ge=P.component=Sv(P,he,se);if(cl(P)&&(ge.ctx.renderer=We),bv(ge,!1,ce),ge.asyncDep){if(se&&se.registerDep(ge,q,ce),!P.el){const le=ge.subTree=Ct(hn);d(null,le,N,A),P.placeholder=le.el}}else q(ge,P,N,A,se,re,ce)},Z=(P,N,A)=>{const he=N.component=P.component;if(iv(P,N,A))if(he.asyncDep&&!he.asyncResolved){Q(he,N,A);return}else he.next=N,he.update();else N.el=P.el,he.vnode=N},q=(P,N,A,he,se,re,ce)=>{const ge=()=>{if(P.isMounted){let{next:L,bu:U,u:k,parent:X,vnode:ye}=P;{const De=vp(P);if(De){L&&(L.el=ye.el,Q(P,L,ce)),De.asyncDep.then(()=>{Tn(()=>{P.isUnmounted||w()},se)});return}}let ve=L,Ee;As(P,!1),L?(L.el=ye.el,Q(P,L,ce)):L=ye,U&&Ea(U),(Ee=L.props&&L.props.onVnodeBeforeUpdate)&&hi(Ee,X,L,ye),As(P,!0);const He=xf(P),be=P.subTree;P.subTree=He,v(be,He,f(be.el),_e(be),P,se,re),L.el=He.el,ve===null&&sv(P,He.el),k&&Tn(k,se),(Ee=L.props&&L.props.onVnodeUpdated)&&Tn(()=>hi(Ee,X,L,ye),se)}else{let L;const{el:U,props:k}=N,{bm:X,m:ye,parent:ve,root:Ee,type:He}=P,be=Cr(N);As(P,!1),X&&Ea(X),!be&&(L=k&&k.onVnodeBeforeMount)&&hi(L,ve,N),As(P,!0);{Ee.ce&&Ee.ce._hasShadowRoot()&&Ee.ce._injectChildStyle(He,P.parent?P.parent.type:void 0);const De=P.subTree=xf(P);v(null,De,A,he,P,se,re),N.el=De.el}if(ye&&Tn(ye,se),!be&&(L=k&&k.onVnodeMounted)){const De=N;Tn(()=>hi(L,ve,De),se)}(N.shapeFlag&256||ve&&Cr(ve.vnode)&&ve.vnode.shapeFlag&256)&&P.a&&Tn(P.a,se),P.isMounted=!0,N=A=he=null}};P.scope.on();const le=P.effect=new Td(ge);P.scope.off();const w=P.update=le.run.bind(le),S=P.job=le.runIfDirty.bind(le);S.i=P,S.id=P.uid,le.scheduler=()=>Nu(S),As(P,!0),w()},Q=(P,N,A)=>{N.component=P;const he=P.vnode.props;P.vnode=N,P.next=null,ov(P,N.props,he,A),uv(P,N.children,A),Xi(),ff(P),Yi()},H=(P,N,A,he,se,re,ce,ge,le=!1)=>{const w=P&&P.children,S=P?P.shapeFlag:0,L=N.children,{patchFlag:U,shapeFlag:k}=N;if(U>0){if(U&128){B(w,L,A,he,se,re,ce,ge,le);return}else if(U&256){ie(w,L,A,he,se,re,ce,ge,le);return}}k&8?(S&16&&Me(w,se,re),L!==w&&u(A,L)):S&16?k&16?B(w,L,A,he,se,re,ce,ge,le):Me(w,se,re,!0):(S&8&&u(A,""),k&16&&I(L,A,he,se,re,ce,ge,le))},ie=(P,N,A,he,se,re,ce,ge,le)=>{P=P||wr,N=N||wr;const w=P.length,S=N.length,L=Math.min(w,S);let U;for(U=0;U<L;U++){const k=N[U]=le?Ni(N[U]):vi(N[U]);v(P[U],k,A,null,se,re,ce,ge,le)}w>S?Me(P,se,re,!0,!1,L):I(N,A,he,se,re,ce,ge,le,L)},B=(P,N,A,he,se,re,ce,ge,le)=>{let w=0;const S=N.length;let L=P.length-1,U=S-1;for(;w<=L&&w<=U;){const k=P[w],X=N[w]=le?Ni(N[w]):vi(N[w]);if(ks(k,X))v(k,X,A,null,se,re,ce,ge,le);else break;w++}for(;w<=L&&w<=U;){const k=P[L],X=N[U]=le?Ni(N[U]):vi(N[U]);if(ks(k,X))v(k,X,A,null,se,re,ce,ge,le);else break;L--,U--}if(w>L){if(w<=U){const k=U+1,X=k<S?N[k].el:he;for(;w<=U;)v(null,N[w]=le?Ni(N[w]):vi(N[w]),A,X,se,re,ce,ge,le),w++}}else if(w>U)for(;w<=L;)Y(P[w],se,re,!0),w++;else{const k=w,X=w,ye=new Map;for(w=X;w<=U;w++){const K=N[w]=le?Ni(N[w]):vi(N[w]);K.key!=null&&ye.set(K.key,w)}let ve,Ee=0;const He=U-X+1;let be=!1,De=0;const V=new Array(He);for(w=0;w<He;w++)V[w]=0;for(w=k;w<=L;w++){const K=P[w];if(Ee>=He){Y(K,se,re,!0);continue}let xe;if(K.key!=null)xe=ye.get(K.key);else for(ve=X;ve<=U;ve++)if(V[ve-X]===0&&ks(K,N[ve])){xe=ve;break}xe===void 0?Y(K,se,re,!0):(V[xe-X]=w+1,xe>=De?De=xe:be=!0,v(K,N[xe],A,null,se,re,ce,ge,le),Ee++)}const W=be?pv(V):wr;for(ve=W.length-1,w=He-1;w>=0;w--){const K=X+w,xe=N[K],Ce=N[K+1],ke=K+1<S?Ce.el||_p(Ce):he;V[w]===0?v(null,xe,A,ke,se,re,ce,ge,le):be&&(ve<0||w!==W[ve]?J(xe,A,ke,2):ve--)}}},J=(P,N,A,he,se=null)=>{const{el:re,type:ce,transition:ge,children:le,shapeFlag:w}=P;if(w&6){J(P.component.subTree,N,A,he);return}if(w&128){P.suspense.move(N,A,he);return}if(w&64){ce.move(P,N,A,We);return}if(ce===un){i(re,N,A);for(let L=0;L<le.length;L++)J(le[L],N,A,he);i(P.anchor,N,A);return}if(ce===Al){b(P,N,A);return}if(he!==2&&w&1&&ge)if(he===0)ge.beforeEnter(re),i(re,N,A),Tn(()=>ge.enter(re),se);else{const{leave:L,delayLeave:U,afterLeave:k}=ge,X=()=>{P.ctx.isUnmounted?s(re):i(re,N,A)},ye=()=>{re._isLeaving&&re[mi](!0),L(re,()=>{X(),k&&k()})};U?U(re,X,ye):ye()}else i(re,N,A)},Y=(P,N,A,he=!1,se=!1)=>{const{type:re,props:ce,ref:ge,children:le,dynamicChildren:w,shapeFlag:S,patchFlag:L,dirs:U,cacheIndex:k,memo:X}=P;if(L===-2&&(se=!1),ge!=null&&(Xi(),go(ge,null,A,P,!0),Yi()),k!=null&&(N.renderCache[k]=void 0),S&256){N.ctx.deactivate(P);return}const ye=S&1&&U,ve=!Cr(P);let Ee;if(ve&&(Ee=ce&&ce.onVnodeBeforeUnmount)&&hi(Ee,N,P),S&6)de(P.component,A,he);else{if(S&128){P.suspense.unmount(A,he);return}ye&&Ts(P,null,N,"beforeUnmount"),S&64?P.type.remove(P,N,A,We,he):w&&!w.hasOnce&&(re!==un||L>0&&L&64)?Me(w,N,A,!1,!0):(re===un&&L&384||!se&&S&16)&&Me(le,N,A),he&&fe(P)}const He=X!=null&&k==null;(ve&&(Ee=ce&&ce.onVnodeUnmounted)||ye||He)&&Tn(()=>{Ee&&hi(Ee,N,P),ye&&Ts(P,null,N,"unmounted"),He&&(P.el=null)},A)},fe=P=>{const{type:N,el:A,anchor:he,transition:se}=P;if(N===un){te(A,he);return}if(N===Al){g(P);return}const re=()=>{s(A),se&&!se.persisted&&se.afterLeave&&se.afterLeave()};if(P.shapeFlag&1&&se&&!se.persisted){const{leave:ce,delayLeave:ge}=se,le=()=>ce(A,re);ge?ge(P.el,re,le):le()}else re()},te=(P,N)=>{let A;for(;P!==N;)A=h(P),s(P),P=A;s(N)},de=(P,N,A)=>{const{bum:he,scope:se,job:re,subTree:ce,um:ge,m:le,a:w}=P;Sf(le),Sf(w),he&&Ea(he),se.stop(),re&&(re.flags|=8,Y(ce,P,N,A)),ge&&Tn(ge,N),Tn(()=>{P.isUnmounted=!0},N)},Me=(P,N,A,he=!1,se=!1,re=0)=>{for(let ce=re;ce<P.length;ce++)Y(P[ce],N,A,he,se)},_e=P=>{if(P.shapeFlag&6)return _e(P.component.subTree);if(P.shapeFlag&128)return P.suspense.next();const N=h(P.anchor||P.el),A=N&&N[Cg];return A?h(A):N};let Be=!1;const Ge=(P,N,A)=>{let he;P==null?N._vnode&&(Y(N._vnode,null,null,!0),he=N._vnode.component):v(N._vnode||null,P,N,null,null,null,A),N._vnode=P,Be||(Be=!0,ff(he),Gd(),Be=!1)},We={p:v,um:Y,m:J,r:fe,mt:$,mc:I,pc:H,pbc:M,n:_e,o:n};return{render:Ge,hydrate:void 0,createApp:Zg(Ge)}}function Tl({type:n,props:e},t){return t==="svg"&&n==="foreignObject"||t==="mathml"&&n==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:t}function As({effect:n,job:e},t){t?(n.flags|=32,e.flags|=4):(n.flags&=-33,e.flags&=-5)}function dv(n,e){return(!n||n&&!n.pendingBranch)&&e&&!e.persisted}function gp(n,e,t=!1){const i=n.children,s=e.children;if(Je(i)&&Je(s))for(let r=0;r<i.length;r++){const o=i[r];let a=s[r];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=s[r]=Ni(s[r]),a.el=o.el),!t&&a.patchFlag!==-2&&gp(o,a)),a.type===hl&&(a.patchFlag===-1&&(a=s[r]=Ni(a)),a.el=o.el),a.type===hn&&!a.el&&(a.el=o.el)}}function pv(n){const e=n.slice(),t=[0];let i,s,r,o,a;const l=n.length;for(i=0;i<l;i++){const c=n[i];if(c!==0){if(s=t[t.length-1],n[s]<c){e[i]=s,t.push(i);continue}for(r=0,o=t.length-1;r<o;)a=r+o>>1,n[t[a]]<c?r=a+1:o=a;c<n[t[r]]&&(r>0&&(e[i]=t[r-1]),t[r]=i)}}for(r=t.length,o=t[r-1];r-- >0;)t[r]=o,o=e[o];return t}function vp(n){const e=n.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:vp(e)}function Sf(n){if(n)for(let e=0;e<n.length;e++)n[e].flags|=8}function _p(n){if(n.placeholder)return n.placeholder;const e=n.component;return e?_p(e.subTree):null}const xp=n=>n.__isSuspense;function mv(n,e){e&&e.pendingBranch?Je(n)?e.effects.push(...n):e.effects.push(n):wg(n)}const un=Symbol.for("v-fgt"),hl=Symbol.for("v-txt"),hn=Symbol.for("v-cmt"),Al=Symbol.for("v-stc"),_o=[];let Bn=null;function Ze(n=!1){_o.push(Bn=n?null:[])}function gv(){_o.pop(),Bn=_o[_o.length-1]||null}let To=1;function Ha(n,e=!1){To+=n,n<0&&Bn&&e&&(Bn.hasOnce=!0)}function yp(n){return n.dynamicChildren=To>0?Bn||wr:null,gv(),To>0&&Bn&&Bn.push(n),n}function pt(n,e,t,i,s,r){return yp(Pe(n,e,t,i,s,r,!0))}function It(n,e,t,i,s){return yp(Ct(n,e,t,i,s,!0))}function Ao(n){return n?n.__v_isVNode===!0:!1}function ks(n,e){return n.type===e.type&&n.key===e.key}const Mp=({key:n})=>n??null,Ta=({ref:n,ref_key:e,ref_for:t})=>(typeof n=="number"&&(n=""+n),n!=null?Ft(n)||pn(n)||it(n)?{i:dn,r:n,k:e,f:!!t}:n:null);function Pe(n,e=null,t=null,i=0,s=null,r=n===un?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:n,props:e,key:e&&Mp(e),ref:e&&Ta(e),scopeId:Xd,slotScopeIds:null,children:t,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:i,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:dn};return a?(zu(l,t),r&128&&n.normalize(l)):t&&(l.shapeFlag|=Ft(t)?8:16),To>0&&!o&&Bn&&(l.patchFlag>0||r&6)&&l.patchFlag!==32&&Bn.push(l),l}const Ct=vv;function vv(n,e=null,t=null,i=0,s=null,r=!1){if((!n||n===Vg)&&(n=hn),Ao(n)){const a=Ss(n,e,!0);return t&&zu(a,t),To>0&&!r&&Bn&&(a.shapeFlag&6?Bn[Bn.indexOf(n)]=a:Bn.push(a)),a.patchFlag=-2,a}if(Av(n)&&(n=n.__vccOpts),e){e=_v(e);let{class:a,style:l}=e;a&&!Ft(a)&&(e.class=Vt(a)),_t(l)&&(Fu(l)&&!Je(l)&&(l=Wt({},l)),e.style=On(l))}const o=Ft(n)?1:xp(n)?128:qd(n)?64:_t(n)?4:it(n)?2:0;return Pe(n,e,t,i,s,o,r,!0)}function _v(n){return n?Fu(n)||up(n)?Wt({},n):n:null}function Ss(n,e,t=!1,i=!1){const{props:s,ref:r,patchFlag:o,children:a,transition:l}=n,c=e?xv(s||{},e):s,u={__v_isVNode:!0,__v_skip:!0,type:n.type,props:c,key:c&&Mp(c),ref:e&&e.ref?t&&r?Je(r)?r.concat(Ta(e)):[r,Ta(e)]:Ta(e):r,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:a,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:e&&n.type!==un?o===-1?16:o|16:o,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:l,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&Ss(n.ssContent),ssFallback:n.ssFallback&&Ss(n.ssFallback),placeholder:n.placeholder,el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce};return l&&i&&Eo(u,l.clone(u)),u}function Pt(n=" ",e=0){return Ct(hl,null,n,e)}function Gt(n="",e=!1){return e?(Ze(),It(hn,null,n)):Ct(hn,null,n)}function vi(n){return n==null||typeof n=="boolean"?Ct(hn):Je(n)?Ct(un,null,n.slice()):Ao(n)?Ni(n):Ct(hl,null,String(n))}function Ni(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:Ss(n)}function zu(n,e){let t=0;const{shapeFlag:i}=n;if(e==null)e=null;else if(Je(e))t=16;else if(typeof e=="object")if(i&65){const s=e.default;s&&(s._c&&(s._d=!1),zu(n,s()),s._c&&(s._d=!0));return}else{t=32;const s=e._;!s&&!up(e)?e._ctx=dn:s===3&&dn&&(dn.slots._===1?e._=1:(e._=2,n.patchFlag|=1024))}else it(e)?(e={default:e,_ctx:dn},t=32):(e=String(e),i&64?(t=16,e=[Pt(e)]):t=8);n.children=e,n.shapeFlag|=t}function xv(...n){const e={};for(let t=0;t<n.length;t++){const i=n[t];for(const s in i)if(s==="class")e.class!==i.class&&(e.class=Vt([e.class,i.class]));else if(s==="style")e.style=On([e.style,i.style]);else if(el(s)){const r=e[s],o=i[s];o&&r!==o&&!(Je(r)&&r.includes(o))?e[s]=r?[].concat(r,o):o:o==null&&r==null&&!tl(s)&&(e[s]=o)}else s!==""&&(e[s]=i[s])}return e}function hi(n,e,t,i=null){ai(n,e,7,[t,i])}const yv=rp();let Mv=0;function Sv(n,e,t){const i=n.type,s=(e?e.appContext:n.appContext)||yv,r={uid:Mv++,vnode:n,type:i,parent:e,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Ed(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(s.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:hp(i,s),emitsOptions:op(i,s),emit:null,emitted:null,propsDefaults:St,inheritAttrs:i.inheritAttrs,ctx:St,data:St,props:St,attrs:St,slots:St,refs:St,setupState:St,setupContext:null,suspense:t,suspenseId:t?t.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=e?e.root:r,r.emit=Qg.bind(null,r),n.ce&&n.ce(r),r}let yn=null;const Sp=()=>yn||dn;let Va,Rc;{const n=sl(),e=(t,i)=>{let s;return(s=n[t])||(s=n[t]=[]),s.push(i),r=>{s.length>1?s.forEach(o=>o(r)):s[0](r)}};Va=e("__VUE_INSTANCE_SETTERS__",t=>yn=t),Rc=e("__VUE_SSR_SETTERS__",t=>Co=t)}const No=n=>{const e=yn;return Va(n),n.scope.on(),()=>{n.scope.off(),Va(e)}},bf=()=>{yn&&yn.scope.off(),Va(null)};function bp(n){return n.vnode.shapeFlag&4}let Co=!1;function bv(n,e=!1,t=!1){e&&Rc(e);const{props:i,children:s}=n.vnode,r=bp(n);rv(n,i,r,e),cv(n,s,t||e);const o=r?wv(n,e):void 0;return e&&Rc(!1),o}function wv(n,e){const t=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,Wg);const{setup:i}=t;if(i){Xi();const s=n.setupContext=i.length>1?Tv(n):null,r=No(n),o=Fo(i,n,0,[n.props,s]),a=vd(o);if(Yi(),r(),(a||n.sp)&&!Cr(n)&&ep(n),a){if(o.then(bf,bf),e)return o.then(l=>{wf(n,l)}).catch(l=>{ll(l,n,0)});n.asyncDep=o}else wf(n,o)}else wp(n)}function wf(n,e,t){it(e)?n.type.__ssrInlineRender?n.ssrRender=e:n.render=e:_t(e)&&(n.setupState=zd(e)),wp(n)}function wp(n,e,t){const i=n.type;n.render||(n.render=i.render||Mi);{const s=No(n);Xi();try{Xg(n)}finally{Yi(),s()}}}const Ev={get(n,e){return cn(n,"get",""),n[e]}};function Tv(n){const e=t=>{n.exposed=t||{}};return{attrs:new Proxy(n.attrs,Ev),slots:n.slots,emit:n.emit,expose:e}}function dl(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy(zd(pg(n.exposed)),{get(e,t){if(t in e)return e[t];if(t in vo)return vo[t](n)},has(e,t){return t in e||t in vo}})):n.proxy}function Av(n){return it(n)&&"__vccOpts"in n}const nt=(n,e)=>xg(n,e,Co);function Cv(n,e,t){try{Ha(-1);const i=arguments.length;return i===2?_t(e)&&!Je(e)?Ao(e)?Ct(n,null,[e]):Ct(n,e):Ct(n,null,e):(i>3?t=Array.prototype.slice.call(arguments,2):i===3&&Ao(t)&&(t=[t]),Ct(n,e,t))}finally{Ha(1)}}const Rv="3.5.32";/**
* @vue/runtime-dom v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Pc;const Ef=typeof window<"u"&&window.trustedTypes;if(Ef)try{Pc=Ef.createPolicy("vue",{createHTML:n=>n})}catch{}const Ep=Pc?n=>Pc.createHTML(n):n=>n,Pv="http://www.w3.org/2000/svg",Dv="http://www.w3.org/1998/Math/MathML",Fi=typeof document<"u"?document:null,Tf=Fi&&Fi.createElement("template"),Lv={insert:(n,e,t)=>{e.insertBefore(n,t||null)},remove:n=>{const e=n.parentNode;e&&e.removeChild(n)},createElement:(n,e,t,i)=>{const s=e==="svg"?Fi.createElementNS(Pv,n):e==="mathml"?Fi.createElementNS(Dv,n):t?Fi.createElement(n,{is:t}):Fi.createElement(n);return n==="select"&&i&&i.multiple!=null&&s.setAttribute("multiple",i.multiple),s},createText:n=>Fi.createTextNode(n),createComment:n=>Fi.createComment(n),setText:(n,e)=>{n.nodeValue=e},setElementText:(n,e)=>{n.textContent=e},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>Fi.querySelector(n),setScopeId(n,e){n.setAttribute(e,"")},insertStaticContent(n,e,t,i,s,r){const o=t?t.previousSibling:e.lastChild;if(s&&(s===r||s.nextSibling))for(;e.insertBefore(s.cloneNode(!0),t),!(s===r||!(s=s.nextSibling)););else{Tf.innerHTML=Ep(i==="svg"?`<svg>${n}</svg>`:i==="mathml"?`<math>${n}</math>`:n);const a=Tf.content;if(i==="svg"||i==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}e.insertBefore(a,t)}return[o?o.nextSibling:e.firstChild,t?t.previousSibling:e.lastChild]}},is="transition",Qr="animation",Ro=Symbol("_vtc"),Tp={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},Iv=Wt({},Kd,Tp),Uv=n=>(n.displayName="Transition",n.props=Iv,n),Fv=Uv((n,{slots:e})=>Cv(Dg,Nv(n),e)),Cs=(n,e=[])=>{Je(n)?n.forEach(t=>t(...e)):n&&n(...e)},Af=n=>n?Je(n)?n.some(e=>e.length>1):n.length>1:!1;function Nv(n){const e={};for(const F in n)F in Tp||(e[F]=n[F]);if(n.css===!1)return e;const{name:t="v",type:i,duration:s,enterFromClass:r=`${t}-enter-from`,enterActiveClass:o=`${t}-enter-active`,enterToClass:a=`${t}-enter-to`,appearFromClass:l=r,appearActiveClass:c=o,appearToClass:u=a,leaveFromClass:f=`${t}-leave-from`,leaveActiveClass:h=`${t}-leave-active`,leaveToClass:m=`${t}-leave-to`}=n,_=Ov(s),v=_&&_[0],p=_&&_[1],{onBeforeEnter:d,onEnter:x,onEnterCancelled:b,onLeave:g,onLeaveCancelled:D,onBeforeAppear:T=d,onAppear:E=x,onAppearCancelled:I=b}=e,y=(F,O,$,Z)=>{F._enterCancelled=Z,Rs(F,O?u:a),Rs(F,O?c:o),$&&$()},M=(F,O)=>{F._isLeaving=!1,Rs(F,f),Rs(F,m),Rs(F,h),O&&O()},R=F=>(O,$)=>{const Z=F?E:x,q=()=>y(O,F,$);Cs(Z,[O,q]),Cf(()=>{Rs(O,F?l:r),Ti(O,F?u:a),Af(Z)||Rf(O,i,v,q)})};return Wt(e,{onBeforeEnter(F){Cs(d,[F]),Ti(F,r),Ti(F,o)},onBeforeAppear(F){Cs(T,[F]),Ti(F,l),Ti(F,c)},onEnter:R(!1),onAppear:R(!0),onLeave(F,O){F._isLeaving=!0;const $=()=>M(F,O);Ti(F,f),F._enterCancelled?(Ti(F,h),Lf(F)):(Lf(F),Ti(F,h)),Cf(()=>{F._isLeaving&&(Rs(F,f),Ti(F,m),Af(g)||Rf(F,i,p,$))}),Cs(g,[F,$])},onEnterCancelled(F){y(F,!1,void 0,!0),Cs(b,[F])},onAppearCancelled(F){y(F,!0,void 0,!0),Cs(I,[F])},onLeaveCancelled(F){M(F),Cs(D,[F])}})}function Ov(n){if(n==null)return null;if(_t(n))return[Cl(n.enter),Cl(n.leave)];{const e=Cl(n);return[e,e]}}function Cl(n){return Hm(n)}function Ti(n,e){e.split(/\s+/).forEach(t=>t&&n.classList.add(t)),(n[Ro]||(n[Ro]=new Set)).add(e)}function Rs(n,e){e.split(/\s+/).forEach(i=>i&&n.classList.remove(i));const t=n[Ro];t&&(t.delete(e),t.size||(n[Ro]=void 0))}function Cf(n){requestAnimationFrame(()=>{requestAnimationFrame(n)})}let Bv=0;function Rf(n,e,t,i){const s=n._endId=++Bv,r=()=>{s===n._endId&&i()};if(t!=null)return setTimeout(r,t);const{type:o,timeout:a,propCount:l}=kv(n,e);if(!o)return i();const c=o+"end";let u=0;const f=()=>{n.removeEventListener(c,h),r()},h=m=>{m.target===n&&++u>=l&&f()};setTimeout(()=>{u<l&&f()},a+1),n.addEventListener(c,h)}function kv(n,e){const t=window.getComputedStyle(n),i=_=>(t[_]||"").split(", "),s=i(`${is}Delay`),r=i(`${is}Duration`),o=Pf(s,r),a=i(`${Qr}Delay`),l=i(`${Qr}Duration`),c=Pf(a,l);let u=null,f=0,h=0;e===is?o>0&&(u=is,f=o,h=r.length):e===Qr?c>0&&(u=Qr,f=c,h=l.length):(f=Math.max(o,c),u=f>0?o>c?is:Qr:null,h=u?u===is?r.length:l.length:0);const m=u===is&&/\b(?:transform|all)(?:,|$)/.test(i(`${is}Property`).toString());return{type:u,timeout:f,propCount:h,hasTransform:m}}function Pf(n,e){for(;n.length<e.length;)n=n.concat(n);return Math.max(...e.map((t,i)=>Df(t)+Df(n[i])))}function Df(n){return n==="auto"?0:Number(n.slice(0,-1).replace(",","."))*1e3}function Lf(n){return(n?n.ownerDocument:document).body.offsetHeight}function zv(n,e,t){const i=n[Ro];i&&(e=(e?[e,...i]:[...i]).join(" ")),e==null?n.removeAttribute("class"):t?n.setAttribute("class",e):n.className=e}const Ga=Symbol("_vod"),Ap=Symbol("_vsh"),fs={name:"show",beforeMount(n,{value:e},{transition:t}){n[Ga]=n.style.display==="none"?"":n.style.display,t&&e?t.beforeEnter(n):eo(n,e)},mounted(n,{value:e},{transition:t}){t&&e&&t.enter(n)},updated(n,{value:e,oldValue:t},{transition:i}){!e!=!t&&(i?e?(i.beforeEnter(n),eo(n,!0),i.enter(n)):i.leave(n,()=>{eo(n,!1)}):eo(n,e))},beforeUnmount(n,{value:e}){eo(n,e)}};function eo(n,e){n.style.display=e?n[Ga]:"none",n[Ap]=!e}const Hv=Symbol(""),Vv=/(?:^|;)\s*display\s*:/;function Gv(n,e,t){const i=n.style,s=Ft(t);let r=!1;if(t&&!s){if(e)if(Ft(e))for(const o of e.split(";")){const a=o.slice(0,o.indexOf(":")).trim();t[a]==null&&Aa(i,a,"")}else for(const o in e)t[o]==null&&Aa(i,o,"");for(const o in t)o==="display"&&(r=!0),Aa(i,o,t[o])}else if(s){if(e!==t){const o=i[Hv];o&&(t+=";"+o),i.cssText=t,r=Vv.test(t)}}else e&&n.removeAttribute("style");Ga in n&&(n[Ga]=r?i.display:"",n[Ap]&&(i.display="none"))}const If=/\s*!important$/;function Aa(n,e,t){if(Je(t))t.forEach(i=>Aa(n,e,i));else if(t==null&&(t=""),e.startsWith("--"))n.setProperty(e,t);else{const i=Wv(n,e);If.test(t)?n.setProperty(ws(i),t.replace(If,""),"important"):n[i]=t}}const Uf=["Webkit","Moz","ms"],Rl={};function Wv(n,e){const t=Rl[e];if(t)return t;let i=ni(e);if(i!=="filter"&&i in n)return Rl[e]=i;i=yd(i);for(let s=0;s<Uf.length;s++){const r=Uf[s]+i;if(r in n)return Rl[e]=r}return e}const Ff="http://www.w3.org/1999/xlink";function Nf(n,e,t,i,s,r=$m(e)){i&&e.startsWith("xlink:")?t==null?n.removeAttributeNS(Ff,e.slice(6,e.length)):n.setAttributeNS(Ff,e,t):t==null||r&&!Sd(t)?n.removeAttribute(e):n.setAttribute(e,r?"":ri(t)?String(t):t)}function Of(n,e,t,i,s){if(e==="innerHTML"||e==="textContent"){t!=null&&(n[e]=e==="innerHTML"?Ep(t):t);return}const r=n.tagName;if(e==="value"&&r!=="PROGRESS"&&!r.includes("-")){const a=r==="OPTION"?n.getAttribute("value")||"":n.value,l=t==null?n.type==="checkbox"?"on":"":String(t);(a!==l||!("_value"in n))&&(n.value=l),t==null&&n.removeAttribute(e),n._value=t;return}let o=!1;if(t===""||t==null){const a=typeof n[e];a==="boolean"?t=Sd(t):t==null&&a==="string"?(t="",o=!0):a==="number"&&(t=0,o=!0)}try{n[e]=t}catch{}o&&n.removeAttribute(s||e)}function ps(n,e,t,i){n.addEventListener(e,t,i)}function Xv(n,e,t,i){n.removeEventListener(e,t,i)}const Bf=Symbol("_vei");function Yv(n,e,t,i,s=null){const r=n[Bf]||(n[Bf]={}),o=r[e];if(i&&o)o.value=i;else{const[a,l]=$v(e);if(i){const c=r[e]=jv(i,s);ps(n,a,c,l)}else o&&(Xv(n,a,o,l),r[e]=void 0)}}const kf=/(?:Once|Passive|Capture)$/;function $v(n){let e;if(kf.test(n)){e={};let i;for(;i=n.match(kf);)n=n.slice(0,n.length-i[0].length),e[i[0].toLowerCase()]=!0}return[n[2]===":"?n.slice(3):ws(n.slice(2)),e]}let Pl=0;const qv=Promise.resolve(),Kv=()=>Pl||(qv.then(()=>Pl=0),Pl=Date.now());function jv(n,e){const t=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=t.attached)return;ai(Zv(i,t.value),e,5,[i])};return t.value=n,t.attached=Kv(),t}function Zv(n,e){if(Je(e)){const t=n.stopImmediatePropagation;return n.stopImmediatePropagation=()=>{t.call(n),n._stopped=!0},e.map(i=>s=>!s._stopped&&i&&i(s))}else return e}const zf=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,Jv=(n,e,t,i,s,r)=>{const o=s==="svg";e==="class"?zv(n,i,o):e==="style"?Gv(n,t,i):el(e)?tl(e)||Yv(n,e,t,i,r):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):Qv(n,e,i,o))?(Of(n,e,i),!n.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&Nf(n,e,i,o,r,e!=="value")):n._isVueCE&&(e0(n,e)||n._def.__asyncLoader&&(/[A-Z]/.test(e)||!Ft(i)))?Of(n,ni(e),i,r,e):(e==="true-value"?n._trueValue=i:e==="false-value"&&(n._falseValue=i),Nf(n,e,i,o))};function Qv(n,e,t,i){if(i)return!!(e==="innerHTML"||e==="textContent"||e in n&&zf(e)&&it(t));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&n.tagName==="IFRAME"||e==="form"||e==="list"&&n.tagName==="INPUT"||e==="type"&&n.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const s=n.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return zf(e)&&Ft(t)?!1:e in n}function e0(n,e){const t=n._def.props;if(!t)return!1;const i=ni(e);return Array.isArray(t)?t.some(s=>ni(s)===i):Object.keys(t).some(s=>ni(s)===i)}const Fr=n=>{const e=n.props["onUpdate:modelValue"]||!1;return Je(e)?t=>Ea(e,t):e};function t0(n){n.target.composing=!0}function Hf(n){const e=n.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}const Vi=Symbol("_assign");function Vf(n,e,t){return e&&(n=n.trim()),t&&(n=il(n)),n}const Cp={created(n,{modifiers:{lazy:e,trim:t,number:i}},s){n[Vi]=Fr(s);const r=i||s.props&&s.props.type==="number";ps(n,e?"change":"input",o=>{o.target.composing||n[Vi](Vf(n.value,t,r))}),(t||r)&&ps(n,"change",()=>{n.value=Vf(n.value,t,r)}),e||(ps(n,"compositionstart",t0),ps(n,"compositionend",Hf),ps(n,"change",Hf))},mounted(n,{value:e}){n.value=e??""},beforeUpdate(n,{value:e,oldValue:t,modifiers:{lazy:i,trim:s,number:r}},o){if(n[Vi]=Fr(o),n.composing)return;const a=(r||n.type==="number")&&!/^0\d/.test(n.value)?il(n.value):n.value,l=e??"";if(a===l)return;const c=n.getRootNode();(c instanceof Document||c instanceof ShadowRoot)&&c.activeElement===n&&n.type!=="range"&&(i&&e===t||s&&n.value.trim()===l)||(n.value=l)}},ss={deep:!0,created(n,e,t){n[Vi]=Fr(t),ps(n,"change",()=>{const i=n._modelValue,s=Po(n),r=n.checked,o=n[Vi];if(Je(i)){const a=Cu(i,s),l=a!==-1;if(r&&!l)o(i.concat(s));else if(!r&&l){const c=[...i];c.splice(a,1),o(c)}}else if(Wr(i)){const a=new Set(i);r?a.add(s):a.delete(s),o(a)}else o(Rp(n,r))})},mounted:Gf,beforeUpdate(n,e,t){n[Vi]=Fr(t),Gf(n,e,t)}};function Gf(n,{value:e,oldValue:t},i){n._modelValue=e;let s;if(Je(e))s=Cu(e,i.props.value)>-1;else if(Wr(e))s=e.has(i.props.value);else{if(e===t)return;s=Xr(e,Rp(n,!0))}n.checked!==s&&(n.checked=s)}const n0={deep:!0,created(n,{value:e,modifiers:{number:t}},i){const s=Wr(e);ps(n,"change",()=>{const r=Array.prototype.filter.call(n.options,o=>o.selected).map(o=>t?il(Po(o)):Po(o));n[Vi](n.multiple?s?new Set(r):r:r[0]),n._assigning=!0,mn(()=>{n._assigning=!1})}),n[Vi]=Fr(i)},mounted(n,{value:e}){Wf(n,e)},beforeUpdate(n,e,t){n[Vi]=Fr(t)},updated(n,{value:e}){n._assigning||Wf(n,e)}};function Wf(n,e){const t=n.multiple,i=Je(e);if(!(t&&!i&&!Wr(e))){for(let s=0,r=n.options.length;s<r;s++){const o=n.options[s],a=Po(o);if(t)if(i){const l=typeof a;l==="string"||l==="number"?o.selected=e.some(c=>String(c)===String(a)):o.selected=Cu(e,a)>-1}else o.selected=e.has(a);else if(Xr(Po(o),e)){n.selectedIndex!==s&&(n.selectedIndex=s);return}}!t&&n.selectedIndex!==-1&&(n.selectedIndex=-1)}}function Po(n){return"_value"in n?n._value:n.value}function Rp(n,e){const t=e?"_trueValue":"_falseValue";return t in n?n[t]:e}const i0=["ctrl","shift","alt","meta"],s0={stop:n=>n.stopPropagation(),prevent:n=>n.preventDefault(),self:n=>n.target!==n.currentTarget,ctrl:n=>!n.ctrlKey,shift:n=>!n.shiftKey,alt:n=>!n.altKey,meta:n=>!n.metaKey,left:n=>"button"in n&&n.button!==0,middle:n=>"button"in n&&n.button!==1,right:n=>"button"in n&&n.button!==2,exact:(n,e)=>i0.some(t=>n[`${t}Key`]&&!e.includes(t))},Vs=(n,e)=>{if(!n)return n;const t=n._withMods||(n._withMods={}),i=e.join(".");return t[i]||(t[i]=(s,...r)=>{for(let o=0;o<e.length;o++){const a=s0[e[o]];if(a&&a(s,e))return}return n(s,...r)})},r0={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},Xf=(n,e)=>{const t=n._withKeys||(n._withKeys={}),i=e.join(".");return t[i]||(t[i]=s=>{if(!("key"in s))return;const r=ws(s.key);if(e.some(o=>o===r||r0[o]===r))return n(s)})},o0=Wt({patchProp:Jv},Lv);let Yf;function a0(){return Yf||(Yf=fv(o0))}const l0=(...n)=>{const e=a0().createApp(...n),{mount:t}=e;return e.mount=i=>{const s=u0(i);if(!s)return;const r=e._component;!it(r)&&!r.render&&!r.template&&(r.template=s.innerHTML),s.nodeType===1&&(s.textContent="");const o=t(s,!1,c0(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),o},e};function c0(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function u0(n){return Ft(n)?document.querySelector(n):n}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Hu="170",Pr={ROTATE:0,DOLLY:1,PAN:2},Mr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},f0=0,$f=1,h0=2,Pp=1,d0=2,Ui=3,qi=0,Pn=1,Jn=2,_s=0,Dr=1,qf=2,Kf=3,jf=4,p0=5,zs=100,m0=101,g0=102,v0=103,_0=104,x0=200,y0=201,M0=202,S0=203,Dc=204,Lc=205,b0=206,w0=207,E0=208,T0=209,A0=210,C0=211,R0=212,P0=213,D0=214,Ic=0,Uc=1,Fc=2,Nr=3,Nc=4,Oc=5,Bc=6,kc=7,Dp=0,L0=1,I0=2,xs=0,U0=1,F0=2,N0=3,O0=4,B0=5,k0=6,z0=7,Lp=300,Or=301,Br=302,zc=303,Hc=304,pl=306,Vc=1e3,Gs=1001,Gc=1002,si=1003,H0=1004,Xo=1005,Zt=1006,Dl=1007,gs=1008,Ki=1009,Ip=1010,Up=1011,Do=1012,Vu=1013,qs=1014,ki=1015,Oo=1016,Gu=1017,Wu=1018,kr=1020,Fp=35902,Np=1021,Op=1022,ei=1023,Bp=1024,kp=1025,Lr=1026,zr=1027,zp=1028,Xu=1029,Hp=1030,Yu=1031,$u=1033,Ca=33776,Ra=33777,Pa=33778,Da=33779,Wc=35840,Xc=35841,Yc=35842,$c=35843,qc=36196,Kc=37492,jc=37496,Zc=37808,Jc=37809,Qc=37810,eu=37811,tu=37812,nu=37813,iu=37814,su=37815,ru=37816,ou=37817,au=37818,lu=37819,cu=37820,uu=37821,La=36492,fu=36494,hu=36495,Vp=36283,du=36284,pu=36285,mu=36286,V0=3200,G0=3201,W0=0,X0=1,ms="",an="srgb",Yr="srgb-linear",ml="linear",yt="srgb",sr=7680,Zf=519,Y0=512,$0=513,q0=514,Gp=515,K0=516,j0=517,Z0=518,J0=519,Jf=35044,Qf="300 es",zi=2e3,Wa=2001;class Zs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let eh=1234567;const xo=Math.PI/180,Lo=180/Math.PI;function $r(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function fn(n,e,t){return Math.max(e,Math.min(t,n))}function qu(n,e){return(n%e+e)%e}function Q0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function e_(n,e,t){return n!==e?(t-n)/(e-n):0}function yo(n,e,t){return(1-t)*n+t*e}function t_(n,e,t,i){return yo(n,e,1-Math.exp(-t*i))}function n_(n,e=1){return e-Math.abs(qu(n,e*2)-e)}function i_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function s_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function r_(n,e){return n+Math.floor(Math.random()*(e-n+1))}function o_(n,e){return n+Math.random()*(e-n)}function a_(n){return n*(.5-Math.random())}function l_(n){n!==void 0&&(eh=n);let e=eh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function c_(n){return n*xo}function u_(n){return n*Lo}function f_(n){return(n&n-1)===0&&n!==0}function h_(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function d_(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function p_(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),f=r((e-i)/2),h=o((e-i)/2),m=r((i-e)/2),_=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*f,l*h,a*c);break;case"YZY":n.set(l*h,a*u,l*f,a*c);break;case"ZXZ":n.set(l*f,l*h,a*u,a*c);break;case"XZX":n.set(a*u,l*_,l*m,a*c);break;case"YXY":n.set(l*m,a*u,l*_,a*c);break;case"ZYZ":n.set(l*_,l*m,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function vn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const gu={DEG2RAD:xo,RAD2DEG:Lo,generateUUID:$r,clamp:fn,euclideanModulo:qu,mapLinear:Q0,inverseLerp:e_,lerp:yo,damp:t_,pingpong:n_,smoothstep:i_,smootherstep:s_,randInt:r_,randFloat:o_,randFloatSpread:a_,seededRandom:l_,degToRad:c_,radToDeg:u_,isPowerOfTwo:f_,ceilPowerOfTwo:h_,floorPowerOfTwo:d_,setQuaternionFromProperEuler:p_,normalize:vn,denormalize:yr};class at{constructor(e=0,t=0){at.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(fn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class rt{constructor(e,t,i,s,r,o,a,l,c){rt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],m=i[5],_=i[8],v=s[0],p=s[3],d=s[6],x=s[1],b=s[4],g=s[7],D=s[2],T=s[5],E=s[8];return r[0]=o*v+a*x+l*D,r[3]=o*p+a*b+l*T,r[6]=o*d+a*g+l*E,r[1]=c*v+u*x+f*D,r[4]=c*p+u*b+f*T,r[7]=c*d+u*g+f*E,r[2]=h*v+m*x+_*D,r[5]=h*p+m*b+_*T,r[8]=h*d+m*g+_*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*r,m=c*r-o*l,_=t*f+i*h+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return e[0]=f*v,e[1]=(s*c-u*i)*v,e[2]=(a*i-s*o)*v,e[3]=h*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=m*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ll.makeScale(e,t)),this}rotate(e){return this.premultiply(Ll.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ll.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ll=new rt;function Wp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Xa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function m_(){const n=Xa("canvas");return n.style.display="block",n}const th={};function co(n){n in th||(th[n]=!0,console.warn(n))}function g_(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function v_(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function __(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ct={enabled:!0,workingColorSpace:Yr,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===yt&&(n.r=Gi(n.r),n.g=Gi(n.g),n.b=Gi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===yt&&(n.r=Ir(n.r),n.g=Ir(n.g),n.b=Ir(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ms?ml:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const nh=[.64,.33,.3,.6,.15,.06],ih=[.2126,.7152,.0722],sh=[.3127,.329],rh=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oh=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ct.define({[Yr]:{primaries:nh,whitePoint:sh,transfer:ml,toXYZ:rh,fromXYZ:oh,luminanceCoefficients:ih,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:nh,whitePoint:sh,transfer:yt,toXYZ:rh,fromXYZ:oh,luminanceCoefficients:ih,outputColorSpaceConfig:{drawingBufferColorSpace:an}}});let rr;class x_{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{rr===void 0&&(rr=Xa("canvas")),rr.width=e.width,rr.height=e.height;const i=rr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=rr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Xa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Gi(t[i]/255)*255):t[i]=Gi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let y_=0;class Xp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:y_++}),this.uuid=$r(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Il(s[o].image)):r.push(Il(s[o]))}else r=Il(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Il(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?x_.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let M_=0;class Mn extends Zs{constructor(e=Mn.DEFAULT_IMAGE,t=Mn.DEFAULT_MAPPING,i=Gs,s=Gs,r=Zt,o=gs,a=ei,l=Ki,c=Mn.DEFAULT_ANISOTROPY,u=ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:M_++}),this.uuid=$r(),this.name="",this.source=new Xp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vc:e.x=e.x-Math.floor(e.x);break;case Gs:e.x=e.x<0?0:1;break;case Gc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vc:e.y=e.y-Math.floor(e.y);break;case Gs:e.y=e.y<0?0:1;break;case Gc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Lp;Mn.DEFAULT_ANISOTROPY=1;class Ut{constructor(e=0,t=0,i=0,s=1){Ut.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],m=l[5],_=l[9],v=l[2],p=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(_+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,g=(m+1)/2,D=(d+1)/2,T=(u+h)/4,E=(f+v)/4,I=(_+p)/4;return b>g&&b>D?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=T/i,r=E/i):g>D?g<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),i=T/s,r=I/s):D<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),i=E/r,s=I/r),this.set(i,s,r,t),this}let x=Math.sqrt((p-_)*(p-_)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(p-_)/x,this.y=(f-v)/x,this.z=(h-u)/x,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class S_ extends Zs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Mn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Xp(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ks extends S_{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Yp extends Mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=Gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class b_ extends Mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=Gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Si{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3];const h=r[o+0],m=r[o+1],_=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=m,e[t+2]=_,e[t+3]=v;return}if(f!==v||l!==h||c!==m||u!==_){let p=1-a;const d=l*h+c*m+u*_+f*v,x=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){const D=Math.sqrt(b),T=Math.atan2(D,d*x);p=Math.sin(p*T)/D,a=Math.sin(a*T)/D}const g=a*x;if(l=l*p+h*g,c=c*p+m*g,u=u*p+_*g,f=f*p+v*g,p===1-a){const D=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=D,c*=D,u*=D,f*=D}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[o],h=r[o+1],m=r[o+2],_=r[o+3];return e[t]=a*_+u*f+l*m-c*h,e[t+1]=l*_+u*h+c*f-a*m,e[t+2]=c*_+u*m+a*h-l*f,e[t+3]=u*_-a*f-l*h-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),f=a(r/2),h=l(i/2),m=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*m*_,this._y=c*m*f-h*u*_,this._z=c*u*_+h*m*f,this._w=c*u*f-h*m*_;break;case"YXZ":this._x=h*u*f+c*m*_,this._y=c*m*f-h*u*_,this._z=c*u*_-h*m*f,this._w=c*u*f+h*m*_;break;case"ZXY":this._x=h*u*f-c*m*_,this._y=c*m*f+h*u*_,this._z=c*u*_+h*m*f,this._w=c*u*f-h*m*_;break;case"ZYX":this._x=h*u*f-c*m*_,this._y=c*m*f+h*u*_,this._z=c*u*_-h*m*f,this._w=c*u*f+h*m*_;break;case"YZX":this._x=h*u*f+c*m*_,this._y=c*m*f+h*u*_,this._z=c*u*_-h*m*f,this._w=c*u*f-h*m*_;break;case"XZY":this._x=h*u*f-c*m*_,this._y=c*m*f-h*u*_,this._z=c*u*_+h*m*f,this._w=c*u*f+h*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+a+f;if(h>0){const m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(i>a&&i>f){const m=2*Math.sqrt(1+i-a-f);this._w=(u-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>f){const m=2*Math.sqrt(1+a-i-f);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+f-i-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(fn(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*f+this._w*h,this._x=i*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ne{constructor(e=0,t=0,i=0){ne.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ah.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ah.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ul.copy(this).projectOnVector(e),this.sub(Ul)}reflect(e){return this.sub(Ul.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(fn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ul=new ne,ah=new Si;class Bo{constructor(e=new ne(1/0,1/0,1/0),t=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Yo.copy(i.boundingBox)),Yo.applyMatrix4(e.matrixWorld),this.union(Yo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(to),$o.subVectors(this.max,to),or.subVectors(e.a,to),ar.subVectors(e.b,to),lr.subVectors(e.c,to),rs.subVectors(ar,or),os.subVectors(lr,ar),Ps.subVectors(or,lr);let t=[0,-rs.z,rs.y,0,-os.z,os.y,0,-Ps.z,Ps.y,rs.z,0,-rs.x,os.z,0,-os.x,Ps.z,0,-Ps.x,-rs.y,rs.x,0,-os.y,os.x,0,-Ps.y,Ps.x,0];return!Fl(t,or,ar,lr,$o)||(t=[1,0,0,0,1,0,0,0,1],!Fl(t,or,ar,lr,$o))?!1:(qo.crossVectors(rs,os),t=[qo.x,qo.y,qo.z],Fl(t,or,ar,lr,$o))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ai=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],Kn=new ne,Yo=new Bo,or=new ne,ar=new ne,lr=new ne,rs=new ne,os=new ne,Ps=new ne,to=new ne,$o=new ne,qo=new ne,Ds=new ne;function Fl(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ds.fromArray(n,r);const a=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),l=e.dot(Ds),c=t.dot(Ds),u=i.dot(Ds);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const w_=new Bo,no=new ne,Nl=new ne;class gl{constructor(e=new ne,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):w_.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);const t=no.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(no,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(Nl)),this.expandByPoint(no.copy(e.center).sub(Nl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ci=new ne,Ol=new ne,Ko=new ne,as=new ne,Bl=new ne,jo=new ne,kl=new ne;class vl{constructor(e=new ne,t=new ne(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ol.copy(e).add(t).multiplyScalar(.5),Ko.copy(t).sub(e).normalize(),as.copy(this.origin).sub(Ol);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Ko),a=as.dot(this.direction),l=-as.dot(Ko),c=as.lengthSq(),u=Math.abs(1-o*o);let f,h,m,_;if(u>0)if(f=o*l-a,h=o*a-l,_=r*u,f>=0)if(h>=-_)if(h<=_){const v=1/u;f*=v,h*=v,m=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*l)+c;else h<=-_?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+h*(h+2*l)+c):h<=_?(f=0,h=Math.min(Math.max(-r,-l),r),m=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ol).addScaledVector(Ko,h),m}intersectSphere(e,t){Ci.subVectors(e.center,this.origin);const i=Ci.dot(this.direction),s=Ci.dot(Ci)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,i,s,r){Bl.subVectors(t,e),jo.subVectors(i,e),kl.crossVectors(Bl,jo);let o=this.direction.dot(kl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;as.subVectors(this.origin,e);const l=a*this.direction.dot(jo.crossVectors(as,jo));if(l<0)return null;const c=a*this.direction.dot(Bl.cross(as));if(c<0||l+c>o)return null;const u=-a*as.dot(kl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Dt{constructor(e,t,i,s,r,o,a,l,c,u,f,h,m,_,v,p){Dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,f,h,m,_,v,p)}set(e,t,i,s,r,o,a,l,c,u,f,h,m,_,v,p){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=h,d[3]=m,d[7]=_,d[11]=v,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/cr.setFromMatrixColumn(e,0).length(),r=1/cr.setFromMatrixColumn(e,1).length(),o=1/cr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const h=o*u,m=o*f,_=a*u,v=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=m+_*c,t[5]=h-v*c,t[9]=-a*l,t[2]=v-h*c,t[6]=_+m*c,t[10]=o*l}else if(e.order==="YXZ"){const h=l*u,m=l*f,_=c*u,v=c*f;t[0]=h+v*a,t[4]=_*a-m,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=m*a-_,t[6]=v+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*u,m=l*f,_=c*u,v=c*f;t[0]=h-v*a,t[4]=-o*f,t[8]=_+m*a,t[1]=m+_*a,t[5]=o*u,t[9]=v-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*u,m=o*f,_=a*u,v=a*f;t[0]=l*u,t[4]=_*c-m,t[8]=h*c+v,t[1]=l*f,t[5]=v*c+h,t[9]=m*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,m=o*c,_=a*l,v=a*c;t[0]=l*u,t[4]=v-h*f,t[8]=_*f+m,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=m*f+_,t[10]=h-v*f}else if(e.order==="XZY"){const h=o*l,m=o*c,_=a*l,v=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+v,t[5]=o*u,t[9]=m*f-_,t[2]=_*f-m,t[6]=a*u,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(E_,e,T_)}lookAt(e,t,i){const s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),ls.crossVectors(i,Un),ls.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),ls.crossVectors(i,Un)),ls.normalize(),Zo.crossVectors(Un,ls),s[0]=ls.x,s[4]=Zo.x,s[8]=Un.x,s[1]=ls.y,s[5]=Zo.y,s[9]=Un.y,s[2]=ls.z,s[6]=Zo.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],m=i[13],_=i[2],v=i[6],p=i[10],d=i[14],x=i[3],b=i[7],g=i[11],D=i[15],T=s[0],E=s[4],I=s[8],y=s[12],M=s[1],R=s[5],F=s[9],O=s[13],$=s[2],Z=s[6],q=s[10],Q=s[14],H=s[3],ie=s[7],B=s[11],J=s[15];return r[0]=o*T+a*M+l*$+c*H,r[4]=o*E+a*R+l*Z+c*ie,r[8]=o*I+a*F+l*q+c*B,r[12]=o*y+a*O+l*Q+c*J,r[1]=u*T+f*M+h*$+m*H,r[5]=u*E+f*R+h*Z+m*ie,r[9]=u*I+f*F+h*q+m*B,r[13]=u*y+f*O+h*Q+m*J,r[2]=_*T+v*M+p*$+d*H,r[6]=_*E+v*R+p*Z+d*ie,r[10]=_*I+v*F+p*q+d*B,r[14]=_*y+v*O+p*Q+d*J,r[3]=x*T+b*M+g*$+D*H,r[7]=x*E+b*R+g*Z+D*ie,r[11]=x*I+b*F+g*q+D*B,r[15]=x*y+b*O+g*Q+D*J,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],m=e[14],_=e[3],v=e[7],p=e[11],d=e[15];return _*(+r*l*f-s*c*f-r*a*h+i*c*h+s*a*m-i*l*m)+v*(+t*l*m-t*c*h+r*o*h-s*o*m+s*c*u-r*l*u)+p*(+t*c*f-t*a*m-r*o*f+i*o*m+r*a*u-i*c*u)+d*(-s*a*u-t*l*f+t*a*h+s*o*f-i*o*h+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],m=e[11],_=e[12],v=e[13],p=e[14],d=e[15],x=f*p*c-v*h*c+v*l*m-a*p*m-f*l*d+a*h*d,b=_*h*c-u*p*c-_*l*m+o*p*m+u*l*d-o*h*d,g=u*v*c-_*f*c+_*a*m-o*v*m-u*a*d+o*f*d,D=_*f*l-u*v*l-_*a*h+o*v*h+u*a*p-o*f*p,T=t*x+i*b+s*g+r*D;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/T;return e[0]=x*E,e[1]=(v*h*r-f*p*r-v*s*m+i*p*m+f*s*d-i*h*d)*E,e[2]=(a*p*r-v*l*r+v*s*c-i*p*c-a*s*d+i*l*d)*E,e[3]=(f*l*r-a*h*r-f*s*c+i*h*c+a*s*m-i*l*m)*E,e[4]=b*E,e[5]=(u*p*r-_*h*r+_*s*m-t*p*m-u*s*d+t*h*d)*E,e[6]=(_*l*r-o*p*r-_*s*c+t*p*c+o*s*d-t*l*d)*E,e[7]=(o*h*r-u*l*r+u*s*c-t*h*c-o*s*m+t*l*m)*E,e[8]=g*E,e[9]=(_*f*r-u*v*r-_*i*m+t*v*m+u*i*d-t*f*d)*E,e[10]=(o*v*r-_*a*r+_*i*c-t*v*c-o*i*d+t*a*d)*E,e[11]=(u*a*r-o*f*r-u*i*c+t*f*c+o*i*m-t*a*m)*E,e[12]=D*E,e[13]=(u*v*s-_*f*s+_*i*h-t*v*h-u*i*p+t*f*p)*E,e[14]=(_*a*s-o*v*s-_*i*l+t*v*l+o*i*p-t*a*p)*E,e[15]=(o*f*s-u*a*s+u*i*l-t*f*l-o*i*h+t*a*h)*E,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,h=r*c,m=r*u,_=r*f,v=o*u,p=o*f,d=a*f,x=l*c,b=l*u,g=l*f,D=i.x,T=i.y,E=i.z;return s[0]=(1-(v+d))*D,s[1]=(m+g)*D,s[2]=(_-b)*D,s[3]=0,s[4]=(m-g)*T,s[5]=(1-(h+d))*T,s[6]=(p+x)*T,s[7]=0,s[8]=(_+b)*E,s[9]=(p-x)*E,s[10]=(1-(h+v))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=cr.set(s[0],s[1],s[2]).length();const o=cr.set(s[4],s[5],s[6]).length(),a=cr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],jn.copy(this);const c=1/r,u=1/o,f=1/a;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=u,jn.elements[5]*=u,jn.elements[6]*=u,jn.elements[8]*=f,jn.elements[9]*=f,jn.elements[10]*=f,t.setFromRotationMatrix(jn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=zi){const l=this.elements,c=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),h=(i+s)/(i-s);let m,_;if(a===zi)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Wa)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=zi){const l=this.elements,c=1/(t-e),u=1/(i-s),f=1/(o-r),h=(t+e)*c,m=(i+s)*u;let _,v;if(a===zi)_=(o+r)*f,v=-2*f;else if(a===Wa)_=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const cr=new ne,jn=new Dt,E_=new ne(0,0,0),T_=new ne(1,1,1),ls=new ne,Zo=new ne,Un=new ne,lh=new Dt,ch=new Si;class ji{constructor(e=0,t=0,i=0,s=ji.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(fn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(fn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(fn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-fn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return lh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ch.setFromEuler(this),this.setFromQuaternion(ch,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ji.DEFAULT_ORDER="XYZ";class Ku{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let A_=0;const uh=new ne,ur=new Si,Ri=new Dt,Jo=new ne,io=new ne,C_=new ne,R_=new Si,fh=new ne(1,0,0),hh=new ne(0,1,0),dh=new ne(0,0,1),ph={type:"added"},P_={type:"removed"},fr={type:"childadded",child:null},zl={type:"childremoved",child:null};class Dn extends Zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:A_++}),this.uuid=$r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Dn.DEFAULT_UP.clone();const e=new ne,t=new ji,i=new Si,s=new ne(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Dt},normalMatrix:{value:new rt}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=Dn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ku,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.multiply(ur),this}rotateOnWorldAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.premultiply(ur),this}rotateX(e){return this.rotateOnAxis(fh,e)}rotateY(e){return this.rotateOnAxis(hh,e)}rotateZ(e){return this.rotateOnAxis(dh,e)}translateOnAxis(e,t){return uh.copy(e).applyQuaternion(this.quaternion),this.position.add(uh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fh,e)}translateY(e){return this.translateOnAxis(hh,e)}translateZ(e){return this.translateOnAxis(dh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Jo.copy(e):Jo.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(io,Jo,this.up):Ri.lookAt(Jo,io,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),ur.setFromRotationMatrix(Ri),this.quaternion.premultiply(ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ph),fr.child=e,this.dispatchEvent(fr),fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(P_),zl.child=e,this.dispatchEvent(zl),zl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ph),fr.child=e,this.dispatchEvent(fr),fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,e,C_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,R_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),m=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Dn.DEFAULT_UP=new ne(0,1,0);Dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Zn=new ne,Pi=new ne,Hl=new ne,Di=new ne,hr=new ne,dr=new ne,mh=new ne,Vl=new ne,Gl=new ne,Wl=new ne,Xl=new Ut,Yl=new Ut,$l=new Ut;class Qn{constructor(e=new ne,t=new ne,i=new ne){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Zn.subVectors(e,t),s.cross(Zn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Zn.subVectors(s,t),Pi.subVectors(i,t),Hl.subVectors(e,t);const o=Zn.dot(Zn),a=Zn.dot(Pi),l=Zn.dot(Hl),c=Pi.dot(Pi),u=Pi.dot(Hl),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const h=1/f,m=(c*l-a*u)*h,_=(o*u-a*l)*h;return r.set(1-m-_,_,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(o,Di.y),l.addScaledVector(a,Di.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Xl.setScalar(0),Yl.setScalar(0),$l.setScalar(0),Xl.fromBufferAttribute(e,t),Yl.fromBufferAttribute(e,i),$l.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Xl,r.x),o.addScaledVector(Yl,r.y),o.addScaledVector($l,r.z),o}static isFrontFacing(e,t,i,s){return Zn.subVectors(i,t),Pi.subVectors(e,t),Zn.cross(Pi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),Zn.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Qn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Qn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Qn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Qn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Qn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;hr.subVectors(s,i),dr.subVectors(r,i),Vl.subVectors(e,i);const l=hr.dot(Vl),c=dr.dot(Vl);if(l<=0&&c<=0)return t.copy(i);Gl.subVectors(e,s);const u=hr.dot(Gl),f=dr.dot(Gl);if(u>=0&&f<=u)return t.copy(s);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(hr,o);Wl.subVectors(e,r);const m=hr.dot(Wl),_=dr.dot(Wl);if(_>=0&&m<=_)return t.copy(r);const v=m*c-l*_;if(v<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(i).addScaledVector(dr,a);const p=u*_-m*f;if(p<=0&&f-u>=0&&m-_>=0)return mh.subVectors(r,s),a=(f-u)/(f-u+(m-_)),t.copy(s).addScaledVector(mh,a);const d=1/(p+v+h);return o=v*d,a=h*d,t.copy(i).addScaledVector(hr,o).addScaledVector(dr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const $p={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},Qo={h:0,s:0,l:0};function ql(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ht{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=ct.workingColorSpace){if(e=qu(e,1),t=fn(t,0,1),i=fn(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ql(o,r,e+1/3),this.g=ql(o,r,e),this.b=ql(o,r,e-1/3)}return ct.toWorkingColorSpace(this,s),this}setStyle(e,t=an){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){const i=$p[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return ct.fromWorkingColorSpace(on.copy(this),e),Math.round(fn(on.r*255,0,255))*65536+Math.round(fn(on.g*255,0,255))*256+Math.round(fn(on.b*255,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace(on.copy(this),t);const i=on.r,s=on.g,r=on.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=an){ct.fromWorkingColorSpace(on.copy(this),e);const t=on.r,i=on.g,s=on.b;return e!==an?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(cs),this.setHSL(cs.h+e,cs.s+t,cs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(cs),e.getHSL(Qo);const i=yo(cs.h,Qo.h,t),s=yo(cs.s,Qo.s,t),r=yo(cs.l,Qo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new ht;ht.NAMES=$p;let D_=0;class ko extends Zs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:D_++}),this.uuid=$r(),this.name="",this.blending=Dr,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dc,this.blendDst=Lc,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sr,this.stencilZFail=sr,this.stencilZPass=sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Dr&&(i.blending=this.blending),this.side!==qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Dc&&(i.blendSrc=this.blendSrc),this.blendDst!==Lc&&(i.blendDst=this.blendDst),this.blendEquation!==zs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Nr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==sr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==sr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==sr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Io extends ko{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.combine=Dp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nt=new ne,ea=new at;class bi{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Jf,this.updateRanges=[],this.gpuType=ki,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ea.fromBufferAttribute(this,t),ea.applyMatrix3(e),this.setXY(t,ea.x,ea.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=yr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=vn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yr(t,this.array)),t}setX(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yr(t,this.array)),t}setY(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yr(t,this.array)),t}setW(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),i=vn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),i=vn(i,this.array),s=vn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),i=vn(i,this.array),s=vn(s,this.array),r=vn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Jf&&(e.usage=this.usage),e}}class qp extends bi{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Kp extends bi{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Wi extends bi{constructor(e,t,i){super(new Float32Array(e),t,i)}}let L_=0;const Gn=new Dt,Kl=new Dn,pr=new ne,Fn=new Bo,so=new Bo,qt=new ne;class Qi extends Zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L_++}),this.uuid=$r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wp(e)?Kp:qp)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new rt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,i){return Gn.makeTranslation(e,t,i),this.applyMatrix4(Gn),this}scale(e,t,i){return Gn.makeScale(e,t,i),this.applyMatrix4(Gn),this}lookAt(e){return Kl.lookAt(e),Kl.updateMatrix(),this.applyMatrix4(Kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wi(i,3))}else{for(let i=0,s=t.count;i<s;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){const i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];so.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(Fn.min,so.min),Fn.expandByPoint(qt),qt.addVectors(Fn.max,so.max),Fn.expandByPoint(qt)):(Fn.expandByPoint(so.min),Fn.expandByPoint(so.max))}Fn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)qt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(qt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)qt.fromBufferAttribute(a,c),l&&(pr.fromBufferAttribute(e,c),qt.add(pr)),s=Math.max(s,i.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bi(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new ne,l[I]=new ne;const c=new ne,u=new ne,f=new ne,h=new at,m=new at,_=new at,v=new ne,p=new ne;function d(I,y,M){c.fromBufferAttribute(i,I),u.fromBufferAttribute(i,y),f.fromBufferAttribute(i,M),h.fromBufferAttribute(r,I),m.fromBufferAttribute(r,y),_.fromBufferAttribute(r,M),u.sub(c),f.sub(c),m.sub(h),_.sub(h);const R=1/(m.x*_.y-_.x*m.y);isFinite(R)&&(v.copy(u).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(R),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(R),a[I].add(v),a[y].add(v),a[M].add(v),l[I].add(p),l[y].add(p),l[M].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let I=0,y=x.length;I<y;++I){const M=x[I],R=M.start,F=M.count;for(let O=R,$=R+F;O<$;O+=3)d(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const b=new ne,g=new ne,D=new ne,T=new ne;function E(I){D.fromBufferAttribute(s,I),T.copy(D);const y=a[I];b.copy(y),b.sub(D.multiplyScalar(D.dot(y))).normalize(),g.crossVectors(T,y);const R=g.dot(l[I])<0?-1:1;o.setXYZW(I,b.x,b.y,b.z,R)}for(let I=0,y=x.length;I<y;++I){const M=x[I],R=M.start,F=M.count;for(let O=R,$=R+F;O<$;O+=3)E(e.getX(O+0)),E(e.getX(O+1)),E(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new bi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,m=i.count;h<m;h++)i.setXYZ(h,0,0,0);const s=new ne,r=new ne,o=new ne,a=new ne,l=new ne,c=new ne,u=new ne,f=new ne;if(e)for(let h=0,m=e.count;h<m;h+=3){const _=e.getX(h+0),v=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,m=t.count;h<m;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u);let m=0,_=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?m=l[v]*a.data.stride+a.offset:m=l[v]*u;for(let d=0;d<u;d++)h[_++]=c[m++]}return new bi(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Qi,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,i);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){const h=c[u],m=e(h,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const m=c[f];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],f=r[c];for(let h=0,m=f.length;h<m;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gh=new Dt,Ls=new vl,ta=new gl,vh=new ne,na=new ne,ia=new ne,sa=new ne,jl=new ne,ra=new ne,_h=new ne,oa=new ne;class Bt extends Dn{constructor(e=new Qi,t=new Io){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){ra.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],f=r[l];u!==0&&(jl.fromBufferAttribute(f,e),o?ra.addScaledVector(jl,u):ra.addScaledVector(jl.sub(t),u))}t.add(ra)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ta.copy(i.boundingSphere),ta.applyMatrix4(r),Ls.copy(e.ray).recast(e.near),!(ta.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(ta,vh)===null||Ls.origin.distanceToSquared(vh)>(e.far-e.near)**2))&&(gh.copy(r).invert(),Ls.copy(e.ray).applyMatrix4(gh),!(i.boundingBox!==null&&Ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ls)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,v=h.length;_<v;_++){const p=h[_],d=o[p.materialIndex],x=Math.max(p.start,m.start),b=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let g=x,D=b;g<D;g+=3){const T=a.getX(g),E=a.getX(g+1),I=a.getX(g+2);s=aa(this,d,e,i,c,u,f,T,E,I),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const _=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let p=_,d=v;p<d;p+=3){const x=a.getX(p),b=a.getX(p+1),g=a.getX(p+2);s=aa(this,o,e,i,c,u,f,x,b,g),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,v=h.length;_<v;_++){const p=h[_],d=o[p.materialIndex],x=Math.max(p.start,m.start),b=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let g=x,D=b;g<D;g+=3){const T=g,E=g+1,I=g+2;s=aa(this,d,e,i,c,u,f,T,E,I),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const _=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=_,d=v;p<d;p+=3){const x=p,b=p+1,g=p+2;s=aa(this,o,e,i,c,u,f,x,b,g),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function I_(n,e,t,i,s,r,o,a){let l;if(e.side===Pn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===qi,a),l===null)return null;oa.copy(a),oa.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(oa);return c<t.near||c>t.far?null:{distance:c,point:oa.clone(),object:n}}function aa(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,na),n.getVertexPosition(l,ia),n.getVertexPosition(c,sa);const u=I_(n,e,t,i,na,ia,sa,_h);if(u){const f=new ne;Qn.getBarycoord(_h,na,ia,sa,f),s&&(u.uv=Qn.getInterpolatedAttribute(s,a,l,c,f,new at)),r&&(u.uv1=Qn.getInterpolatedAttribute(r,a,l,c,f,new at)),o&&(u.normal=Qn.getInterpolatedAttribute(o,a,l,c,f,new ne),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new ne,materialIndex:0};Qn.getNormal(na,ia,sa,h.normal),u.face=h,u.barycoord=f}return u}class zo extends Qi{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],f=[];let h=0,m=0;_("z","y","x",-1,-1,i,t,e,o,r,0),_("z","y","x",1,-1,i,t,-e,o,r,1),_("x","z","y",1,1,e,i,t,s,o,2),_("x","z","y",1,-1,e,i,-t,s,o,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Wi(c,3)),this.setAttribute("normal",new Wi(u,3)),this.setAttribute("uv",new Wi(f,2));function _(v,p,d,x,b,g,D,T,E,I,y){const M=g/E,R=D/I,F=g/2,O=D/2,$=T/2,Z=E+1,q=I+1;let Q=0,H=0;const ie=new ne;for(let B=0;B<q;B++){const J=B*R-O;for(let Y=0;Y<Z;Y++){const fe=Y*M-F;ie[v]=fe*x,ie[p]=J*b,ie[d]=$,c.push(ie.x,ie.y,ie.z),ie[v]=0,ie[p]=0,ie[d]=T>0?1:-1,u.push(ie.x,ie.y,ie.z),f.push(Y/E),f.push(1-B/I),Q+=1}}for(let B=0;B<I;B++)for(let J=0;J<E;J++){const Y=h+J+Z*B,fe=h+J+Z*(B+1),te=h+(J+1)+Z*(B+1),de=h+(J+1)+Z*B;l.push(Y,fe,de),l.push(fe,te,de),H+=6}a.addGroup(m,H,y),m+=H,h+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Hr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function _n(n){const e={};for(let t=0;t<n.length;t++){const i=Hr(n[t]);for(const s in i)e[s]=i[s]}return e}function U_(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function jp(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}const F_={clone:Hr,merge:_n};var N_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,O_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yn extends ko{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N_,this.fragmentShader=O_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hr(e.uniforms),this.uniformsGroups=U_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Zp extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=zi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const us=new ne,xh=new at,yh=new at;class Wn extends Zp{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Lo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lo*2*Math.atan(Math.tan(xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,t){return this.getViewBounds(e,xh,yh),t.subVectors(yh,xh)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(xo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const mr=-90,gr=1;class B_ extends Dn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Wn(mr,gr,e,t);s.layers=this.layers,this.add(s);const r=new Wn(mr,gr,e,t);r.layers=this.layers,this.add(r);const o=new Wn(mr,gr,e,t);o.layers=this.layers,this.add(o);const a=new Wn(mr,gr,e,t);a.layers=this.layers,this.add(a);const l=new Wn(mr,gr,e,t);l.layers=this.layers,this.add(l);const c=new Wn(mr,gr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===zi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Wa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(f,h,m),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Jp extends Mn{constructor(e,t,i,s,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Or,super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class k_ extends Ks{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Jp(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Zt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zo(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:Hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:_s});r.uniforms.tEquirect.value=t;const o=new Bt(s,r),a=t.minFilter;return t.minFilter===gs&&(t.minFilter=Zt),new B_(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}const Zl=new ne,z_=new ne,H_=new rt;class _i{constructor(e=new ne(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Zl.subVectors(i,t).cross(z_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Zl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||H_.getNormalMatrix(e),s=this.coplanarPoint(Zl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Is=new gl,la=new ne;class Qp{constructor(e=new _i,t=new _i,i=new _i,s=new _i,r=new _i,o=new _i){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=zi){const i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],f=s[6],h=s[7],m=s[8],_=s[9],v=s[10],p=s[11],d=s[12],x=s[13],b=s[14],g=s[15];if(i[0].setComponents(l-r,h-c,p-m,g-d).normalize(),i[1].setComponents(l+r,h+c,p+m,g+d).normalize(),i[2].setComponents(l+o,h+u,p+_,g+x).normalize(),i[3].setComponents(l-o,h-u,p-_,g-x).normalize(),i[4].setComponents(l-a,h-f,p-v,g-b).normalize(),t===zi)i[5].setComponents(l+a,h+f,p+v,g+b).normalize();else if(t===Wa)i[5].setComponents(a,f,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(e){return Is.center.set(0,0,0),Is.radius=.7071067811865476,Is.applyMatrix4(e.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(la.x=s.normal.x>0?e.max.x:e.min.x,la.y=s.normal.y>0?e.max.y:e.min.y,la.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(la)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function em(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function V_(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((m,_)=>m.start-_.start);let h=0;for(let m=1;m<f.length;m++){const _=f[h],v=f[m];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++h,f[h]=v)}f.length=h+1;for(let m=0,_=f.length;m<_;m++){const v=f[m];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class en extends Qi{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,f=e/a,h=t/l,m=[],_=[],v=[],p=[];for(let d=0;d<u;d++){const x=d*h-o;for(let b=0;b<c;b++){const g=b*f-r;_.push(g,-x,0),v.push(0,0,1),p.push(b/a),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<a;x++){const b=x+c*d,g=x+c*(d+1),D=x+1+c*(d+1),T=x+1+c*d;m.push(b,g,T),m.push(g,D,T)}this.setIndex(m),this.setAttribute("position",new Wi(_,3)),this.setAttribute("normal",new Wi(v,3)),this.setAttribute("uv",new Wi(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new en(e.width,e.height,e.widthSegments,e.heightSegments)}}var G_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,W_=`#ifdef USE_ALPHAHASH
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
#endif`,X_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Y_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,q_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,K_=`#ifdef USE_AOMAP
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
#endif`,j_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z_=`#ifdef USE_BATCHING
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
#endif`,J_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Q_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ex=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nx=`#ifdef USE_IRIDESCENCE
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
#endif`,ix=`#ifdef USE_BUMPMAP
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
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ux=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hx=`#define PI 3.141592653589793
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
} // validated`,dx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,px=`vec3 transformedNormal = objectNormal;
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
#endif`,mx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_x=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xx="gl_FragColor = linearToOutputTexel( gl_FragColor );",yx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bx=`#ifdef USE_ENVMAP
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
#endif`,wx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ex=`#ifdef USE_ENVMAP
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
#endif`,Tx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ax=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Px=`#ifdef USE_GRADIENTMAP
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
}`,Dx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ux=`uniform bool receiveShadow;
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
#endif`,Fx=`#ifdef USE_ENVMAP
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
#endif`,Nx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zx=`PhysicalMaterial material;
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
#endif`,Hx=`struct PhysicalMaterial {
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
}`,Vx=`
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
#endif`,Gx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$x=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jx=`#if defined( USE_POINTS_UV )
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
#endif`,Qx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ey=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ty=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ny=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,iy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sy=`#ifdef USE_MORPHTARGETS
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
#endif`,ry=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ay=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ly=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fy=`#ifdef USE_NORMALMAP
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
#endif`,hy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,py=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,my=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_y=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,My=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,by=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ey=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ty=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ay=`float getShadowMask() {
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
}`,Cy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ry=`#ifdef USE_SKINNING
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
#endif`,Py=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dy=`#ifdef USE_SKINNING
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
#endif`,Ly=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Iy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Uy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ny=`#ifdef USE_TRANSMISSION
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
#endif`,Oy=`#ifdef USE_TRANSMISSION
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
#endif`,By=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Vy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gy=`uniform sampler2D t2D;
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
}`,Wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$y=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qy=`#include <common>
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
}`,Ky=`#if DEPTH_PACKING == 3200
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
}`,jy=`#define DISTANCE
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
}`,Zy=`#define DISTANCE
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
}`,Jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eM=`uniform float scale;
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
}`,tM=`uniform vec3 diffuse;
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
}`,nM=`#include <common>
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
}`,iM=`uniform vec3 diffuse;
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
}`,sM=`#define LAMBERT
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
}`,rM=`#define LAMBERT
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
}`,oM=`#define MATCAP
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
}`,aM=`#define MATCAP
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
}`,lM=`#define NORMAL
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
}`,cM=`#define NORMAL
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
}`,uM=`#define PHONG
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
}`,fM=`#define PHONG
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
}`,hM=`#define STANDARD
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
}`,dM=`#define STANDARD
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
}`,pM=`#define TOON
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
}`,mM=`#define TOON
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
}`,gM=`uniform float size;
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
}`,vM=`uniform vec3 diffuse;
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
}`,_M=`#include <common>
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
}`,xM=`uniform vec3 color;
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
}`,yM=`uniform float rotation;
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
}`,MM=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:G_,alphahash_pars_fragment:W_,alphamap_fragment:X_,alphamap_pars_fragment:Y_,alphatest_fragment:$_,alphatest_pars_fragment:q_,aomap_fragment:K_,aomap_pars_fragment:j_,batching_pars_vertex:Z_,batching_vertex:J_,begin_vertex:Q_,beginnormal_vertex:ex,bsdfs:tx,iridescence_fragment:nx,bumpmap_pars_fragment:ix,clipping_planes_fragment:sx,clipping_planes_pars_fragment:rx,clipping_planes_pars_vertex:ox,clipping_planes_vertex:ax,color_fragment:lx,color_pars_fragment:cx,color_pars_vertex:ux,color_vertex:fx,common:hx,cube_uv_reflection_fragment:dx,defaultnormal_vertex:px,displacementmap_pars_vertex:mx,displacementmap_vertex:gx,emissivemap_fragment:vx,emissivemap_pars_fragment:_x,colorspace_fragment:xx,colorspace_pars_fragment:yx,envmap_fragment:Mx,envmap_common_pars_fragment:Sx,envmap_pars_fragment:bx,envmap_pars_vertex:wx,envmap_physical_pars_fragment:Fx,envmap_vertex:Ex,fog_vertex:Tx,fog_pars_vertex:Ax,fog_fragment:Cx,fog_pars_fragment:Rx,gradientmap_pars_fragment:Px,lightmap_pars_fragment:Dx,lights_lambert_fragment:Lx,lights_lambert_pars_fragment:Ix,lights_pars_begin:Ux,lights_toon_fragment:Nx,lights_toon_pars_fragment:Ox,lights_phong_fragment:Bx,lights_phong_pars_fragment:kx,lights_physical_fragment:zx,lights_physical_pars_fragment:Hx,lights_fragment_begin:Vx,lights_fragment_maps:Gx,lights_fragment_end:Wx,logdepthbuf_fragment:Xx,logdepthbuf_pars_fragment:Yx,logdepthbuf_pars_vertex:$x,logdepthbuf_vertex:qx,map_fragment:Kx,map_pars_fragment:jx,map_particle_fragment:Zx,map_particle_pars_fragment:Jx,metalnessmap_fragment:Qx,metalnessmap_pars_fragment:ey,morphinstance_vertex:ty,morphcolor_vertex:ny,morphnormal_vertex:iy,morphtarget_pars_vertex:sy,morphtarget_vertex:ry,normal_fragment_begin:oy,normal_fragment_maps:ay,normal_pars_fragment:ly,normal_pars_vertex:cy,normal_vertex:uy,normalmap_pars_fragment:fy,clearcoat_normal_fragment_begin:hy,clearcoat_normal_fragment_maps:dy,clearcoat_pars_fragment:py,iridescence_pars_fragment:my,opaque_fragment:gy,packing:vy,premultiplied_alpha_fragment:_y,project_vertex:xy,dithering_fragment:yy,dithering_pars_fragment:My,roughnessmap_fragment:Sy,roughnessmap_pars_fragment:by,shadowmap_pars_fragment:wy,shadowmap_pars_vertex:Ey,shadowmap_vertex:Ty,shadowmask_pars_fragment:Ay,skinbase_vertex:Cy,skinning_pars_vertex:Ry,skinning_vertex:Py,skinnormal_vertex:Dy,specularmap_fragment:Ly,specularmap_pars_fragment:Iy,tonemapping_fragment:Uy,tonemapping_pars_fragment:Fy,transmission_fragment:Ny,transmission_pars_fragment:Oy,uv_pars_fragment:By,uv_pars_vertex:ky,uv_vertex:zy,worldpos_vertex:Hy,background_vert:Vy,background_frag:Gy,backgroundCube_vert:Wy,backgroundCube_frag:Xy,cube_vert:Yy,cube_frag:$y,depth_vert:qy,depth_frag:Ky,distanceRGBA_vert:jy,distanceRGBA_frag:Zy,equirect_vert:Jy,equirect_frag:Qy,linedashed_vert:eM,linedashed_frag:tM,meshbasic_vert:nM,meshbasic_frag:iM,meshlambert_vert:sM,meshlambert_frag:rM,meshmatcap_vert:oM,meshmatcap_frag:aM,meshnormal_vert:lM,meshnormal_frag:cM,meshphong_vert:uM,meshphong_frag:fM,meshphysical_vert:hM,meshphysical_frag:dM,meshtoon_vert:pM,meshtoon_frag:mM,points_vert:gM,points_frag:vM,shadow_vert:_M,shadow_frag:xM,sprite_vert:yM,sprite_frag:MM},Oe={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},xi={basic:{uniforms:_n([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:_n([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new ht(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:_n([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:_n([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:_n([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new ht(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:_n([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:_n([Oe.points,Oe.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:_n([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:_n([Oe.common,Oe.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:_n([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:_n([Oe.sprite,Oe.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:_n([Oe.common,Oe.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:_n([Oe.lights,Oe.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};xi.physical={uniforms:_n([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};const ca={r:0,b:0,g:0},Us=new ji,SM=new Dt;function bM(n,e,t,i,s,r,o){const a=new ht(0);let l=r===!0?0:1,c,u,f=null,h=0,m=null;function _(x){let b=x.isScene===!0?x.background:null;return b&&b.isTexture&&(b=(x.backgroundBlurriness>0?t:e).get(b)),b}function v(x){let b=!1;const g=_(x);g===null?d(a,l):g&&g.isColor&&(d(g,1),b=!0);const D=n.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(x,b){const g=_(b);g&&(g.isCubeTexture||g.mapping===pl)?(u===void 0&&(u=new Bt(new zo(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:Hr(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(D,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Us.copy(b.backgroundRotation),Us.x*=-1,Us.y*=-1,Us.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),u.material.uniforms.envMap.value=g,u.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(SM.makeRotationFromEuler(Us)),u.material.toneMapped=ct.getTransfer(g.colorSpace)!==yt,(f!==g||h!==g.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,f=g,h=g.version,m=n.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new Bt(new en(2,2),new Yn({name:"BackgroundMaterial",uniforms:Hr(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ct.getTransfer(g.colorSpace)!==yt,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(f!==g||h!==g.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,f=g,h=g.version,m=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function d(x,b){x.getRGB(ca,jp(n)),i.buffers.color.setClear(ca.r,ca.g,ca.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(x,b=1){a.set(x),l=b,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,d(a,l)},render:v,addToRenderList:p}}function wM(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,o=!1;function a(M,R,F,O,$){let Z=!1;const q=f(O,F,R);r!==q&&(r=q,c(r.object)),Z=m(M,O,F,$),Z&&_(M,O,F,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,g(M,R,F,O),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function f(M,R,F){const O=F.wireframe===!0;let $=i[M.id];$===void 0&&($={},i[M.id]=$);let Z=$[R.id];Z===void 0&&(Z={},$[R.id]=Z);let q=Z[O];return q===void 0&&(q=h(l()),Z[O]=q),q}function h(M){const R=[],F=[],O=[];for(let $=0;$<t;$++)R[$]=0,F[$]=0,O[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:F,attributeDivisors:O,object:M,attributes:{},index:null}}function m(M,R,F,O){const $=r.attributes,Z=R.attributes;let q=0;const Q=F.getAttributes();for(const H in Q)if(Q[H].location>=0){const B=$[H];let J=Z[H];if(J===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),B===void 0||B.attribute!==J||J&&B.data!==J.data)return!0;q++}return r.attributesNum!==q||r.index!==O}function _(M,R,F,O){const $={},Z=R.attributes;let q=0;const Q=F.getAttributes();for(const H in Q)if(Q[H].location>=0){let B=Z[H];B===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(B=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(B=M.instanceColor));const J={};J.attribute=B,B&&B.data&&(J.data=B.data),$[H]=J,q++}r.attributes=$,r.attributesNum=q,r.index=O}function v(){const M=r.newAttributes;for(let R=0,F=M.length;R<F;R++)M[R]=0}function p(M){d(M,0)}function d(M,R){const F=r.newAttributes,O=r.enabledAttributes,$=r.attributeDivisors;F[M]=1,O[M]===0&&(n.enableVertexAttribArray(M),O[M]=1),$[M]!==R&&(n.vertexAttribDivisor(M,R),$[M]=R)}function x(){const M=r.newAttributes,R=r.enabledAttributes;for(let F=0,O=R.length;F<O;F++)R[F]!==M[F]&&(n.disableVertexAttribArray(F),R[F]=0)}function b(M,R,F,O,$,Z,q){q===!0?n.vertexAttribIPointer(M,R,F,$,Z):n.vertexAttribPointer(M,R,F,O,$,Z)}function g(M,R,F,O){v();const $=O.attributes,Z=F.getAttributes(),q=R.defaultAttributeValues;for(const Q in Z){const H=Z[Q];if(H.location>=0){let ie=$[Q];if(ie===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(ie=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(ie=M.instanceColor)),ie!==void 0){const B=ie.normalized,J=ie.itemSize,Y=e.get(ie);if(Y===void 0)continue;const fe=Y.buffer,te=Y.type,de=Y.bytesPerElement,Me=te===n.INT||te===n.UNSIGNED_INT||ie.gpuType===Vu;if(ie.isInterleavedBufferAttribute){const _e=ie.data,Be=_e.stride,Ge=ie.offset;if(_e.isInstancedInterleavedBuffer){for(let We=0;We<H.locationSize;We++)d(H.location+We,_e.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let We=0;We<H.locationSize;We++)p(H.location+We);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let We=0;We<H.locationSize;We++)b(H.location+We,J/H.locationSize,te,B,Be*de,(Ge+J/H.locationSize*We)*de,Me)}else{if(ie.isInstancedBufferAttribute){for(let _e=0;_e<H.locationSize;_e++)d(H.location+_e,ie.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let _e=0;_e<H.locationSize;_e++)p(H.location+_e);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let _e=0;_e<H.locationSize;_e++)b(H.location+_e,J/H.locationSize,te,B,J*de,J/H.locationSize*_e*de,Me)}}else if(q!==void 0){const B=q[Q];if(B!==void 0)switch(B.length){case 2:n.vertexAttrib2fv(H.location,B);break;case 3:n.vertexAttrib3fv(H.location,B);break;case 4:n.vertexAttrib4fv(H.location,B);break;default:n.vertexAttrib1fv(H.location,B)}}}}x()}function D(){I();for(const M in i){const R=i[M];for(const F in R){const O=R[F];for(const $ in O)u(O[$].object),delete O[$];delete R[F]}delete i[M]}}function T(M){if(i[M.id]===void 0)return;const R=i[M.id];for(const F in R){const O=R[F];for(const $ in O)u(O[$].object),delete O[$];delete R[F]}delete i[M.id]}function E(M){for(const R in i){const F=i[R];if(F[M.id]===void 0)continue;const O=F[M.id];for(const $ in O)u(O[$].object),delete O[$];delete F[M.id]}}function I(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:y,dispose:D,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function EM(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let m=0;for(let _=0;_<f;_++)m+=u[_];t.update(m,i,1)}function l(c,u,f,h){if(f===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)o(c[_],u[_],h[_]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,f);let _=0;for(let v=0;v<f;v++)_+=u[v]*h[v];t.update(_,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function TM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==ei&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const I=E===Oo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Ki&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ki&&!I)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),g=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=_>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:m,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:g,vertexTextures:D,maxSamples:T}}function AM(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new _i,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const m=f.length!==0||h||i!==0||s;return s=h,i=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,m){const _=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,d=n.get(f);if(!s||_===null||_.length===0||r&&!p)r?u(null):c();else{const x=r?0:i,b=x*4;let g=d.clippingState||null;l.value=g,g=u(_,h,b,m);for(let D=0;D!==b;++D)g[D]=t[D];d.clippingState=g,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,m,_){const v=f!==null?f.length:0;let p=null;if(v!==0){if(p=l.value,_!==!0||p===null){const d=m+v*4,x=h.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<d)&&(p=new Float32Array(d));for(let b=0,g=m;b!==v;++b,g+=4)o.copy(f[b]).applyMatrix4(x,a),o.normal.toArray(p,g),p[g+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function CM(n){let e=new WeakMap;function t(o,a){return a===zc?o.mapping=Or:a===Hc&&(o.mapping=Br),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===zc||a===Hc)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new k_(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}class Js extends Zp{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Sr=4,Mh=[.125,.215,.35,.446,.526,.582],Hs=20,Jl=new Js,Sh=new ht;let Ql=null,ec=0,tc=0,nc=!1;const Os=(1+Math.sqrt(5))/2,vr=1/Os,bh=[new ne(-Os,vr,0),new ne(Os,vr,0),new ne(-vr,0,Os),new ne(vr,0,Os),new ne(0,Os,-vr),new ne(0,Os,vr),new ne(-1,1,-1),new ne(1,1,-1),new ne(-1,1,1),new ne(1,1,1)];class wh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Ql=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),tc=this._renderer.getActiveMipmapLevel(),nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ah(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Th(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ql,ec,tc),this._renderer.xr.enabled=nc,e.scissorTest=!1,ua(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Or||e.mapping===Br?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ql=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),tc=this._renderer.getActiveMipmapLevel(),nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Zt,minFilter:Zt,generateMipmaps:!1,type:Oo,format:ei,colorSpace:Yr,depthBuffer:!1},s=Eh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Eh(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=RM(r)),this._blurMaterial=PM(r,e,t)}return s}_compileMaterial(e){const t=new Bt(this._lodPlanes[0],e);this._renderer.compile(t,Jl)}_sceneToCubeUV(e,t,i,s){const a=new Wn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(Sh),u.toneMapping=xs,u.autoClear=!1;const m=new Io({name:"PMREM.Background",side:Pn,depthWrite:!1,depthTest:!1}),_=new Bt(new zo,m);let v=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,v=!0):(m.color.copy(Sh),v=!0);for(let d=0;d<6;d++){const x=d%3;x===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):x===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));const b=this._cubeSize;ua(s,x*b,d>2?b:0,b,b),u.setRenderTarget(s),v&&u.render(_,a),u.render(e,a)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=h,u.autoClear=f,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Or||e.mapping===Br;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ah()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Th());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Bt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;ua(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Jl)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=bh[(s-r-1)%bh.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new Bt(this._lodPlanes[s],c),h=c.uniforms,m=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Hs-1),v=r/_,p=isFinite(r)?1+Math.floor(u*v):Hs;p>Hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Hs}`);const d=[];let x=0;for(let E=0;E<Hs;++E){const I=E/v,y=Math.exp(-I*I/2);d.push(y),E===0?x+=y:E<p&&(x+=2*y)}for(let E=0;E<d.length;E++)d[E]=d[E]/x;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=d,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:b}=this;h.dTheta.value=_,h.mipInt.value=b-i;const g=this._sizeLods[s],D=3*g*(s>b-Sr?s-b+Sr:0),T=4*(this._cubeSize-g);ua(t,D,T,3*g,2*g),l.setRenderTarget(t),l.render(f,Jl)}}function RM(n){const e=[],t=[],i=[];let s=n;const r=n-Sr+1+Mh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Sr?l=Mh[o-n+Sr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,_=6,v=3,p=2,d=1,x=new Float32Array(v*_*m),b=new Float32Array(p*_*m),g=new Float32Array(d*_*m);for(let T=0;T<m;T++){const E=T%3*2/3-1,I=T>2?0:-1,y=[E,I,0,E+2/3,I,0,E+2/3,I+1,0,E,I,0,E+2/3,I+1,0,E,I+1,0];x.set(y,v*_*T),b.set(h,p*_*T);const M=[T,T,T,T,T,T];g.set(M,d*_*T)}const D=new Qi;D.setAttribute("position",new bi(x,v)),D.setAttribute("uv",new bi(b,p)),D.setAttribute("faceIndex",new bi(g,d)),e.push(D),s>Sr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Eh(n,e,t){const i=new Ks(n,e,t);return i.texture.mapping=pl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ua(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function PM(n,e,t){const i=new Float32Array(Hs),s=new ne(0,1,0);return new Yn({name:"SphericalGaussianBlur",defines:{n:Hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ju(),fragmentShader:`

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
		`,blending:_s,depthTest:!1,depthWrite:!1})}function Th(){return new Yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ju(),fragmentShader:`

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
		`,blending:_s,depthTest:!1,depthWrite:!1})}function Ah(){return new Yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ju(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_s,depthTest:!1,depthWrite:!1})}function ju(){return`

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
	`}function DM(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===zc||l===Hc,u=l===Or||l===Br;if(c||u){let f=e.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new wh(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const m=a.image;return c&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new wh(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function LM(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&co("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function IM(n,e,t,i){const s={},r=new WeakMap;function o(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const _ in h.attributes)e.remove(h.attributes[_]);for(const _ in h.morphAttributes){const v=h.morphAttributes[_];for(let p=0,d=v.length;p<d;p++)e.remove(v[p])}h.removeEventListener("dispose",o),delete s[h.id];const m=r.get(h);m&&(e.remove(m),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function l(f){const h=f.attributes;for(const _ in h)e.update(h[_],n.ARRAY_BUFFER);const m=f.morphAttributes;for(const _ in m){const v=m[_];for(let p=0,d=v.length;p<d;p++)e.update(v[p],n.ARRAY_BUFFER)}}function c(f){const h=[],m=f.index,_=f.attributes.position;let v=0;if(m!==null){const x=m.array;v=m.version;for(let b=0,g=x.length;b<g;b+=3){const D=x[b+0],T=x[b+1],E=x[b+2];h.push(D,T,T,E,E,D)}}else if(_!==void 0){const x=_.array;v=_.version;for(let b=0,g=x.length/3-1;b<g;b+=3){const D=b+0,T=b+1,E=b+2;h.push(D,T,T,E,E,D)}}else return;const p=new(Wp(h)?Kp:qp)(h,1);p.version=v;const d=r.get(f);d&&e.remove(d),r.set(f,p)}function u(f){const h=r.get(f);if(h){const m=f.index;m!==null&&h.version<m.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function UM(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,m){n.drawElements(i,m,r,h*o),t.update(m,i,1)}function c(h,m,_){_!==0&&(n.drawElementsInstanced(i,m,r,h*o,_),t.update(m,i,_))}function u(h,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,h,0,_);let p=0;for(let d=0;d<_;d++)p+=m[d];t.update(p,i,1)}function f(h,m,_,v){if(_===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<h.length;d++)c(h[d]/o,m[d],v[d]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,r,h,0,v,0,_);let d=0;for(let x=0;x<_;x++)d+=m[x]*v[x];t.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function FM(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function NM(n,e,t){const i=new WeakMap,s=new Ut;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(a);if(h===void 0||h.count!==f){let M=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",M)};var m=M;h!==void 0&&h.texture.dispose();const _=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let g=0;_===!0&&(g=1),v===!0&&(g=2),p===!0&&(g=3);let D=a.attributes.position.count*g,T=1;D>e.maxTextureSize&&(T=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);const E=new Float32Array(D*T*4*f),I=new Yp(E,D,T,f);I.type=ki,I.needsUpdate=!0;const y=g*4;for(let R=0;R<f;R++){const F=d[R],O=x[R],$=b[R],Z=D*T*4*R;for(let q=0;q<F.count;q++){const Q=q*y;_===!0&&(s.fromBufferAttribute(F,q),E[Z+Q+0]=s.x,E[Z+Q+1]=s.y,E[Z+Q+2]=s.z,E[Z+Q+3]=0),v===!0&&(s.fromBufferAttribute(O,q),E[Z+Q+4]=s.x,E[Z+Q+5]=s.y,E[Z+Q+6]=s.z,E[Z+Q+7]=0),p===!0&&(s.fromBufferAttribute($,q),E[Z+Q+8]=s.x,E[Z+Q+9]=s.y,E[Z+Q+10]=s.z,E[Z+Q+11]=$.itemSize===4?s.w:1)}}h={count:f,texture:I,size:new at(D,T)},i.set(a,h),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let _=0;for(let p=0;p<c.length;p++)_+=c[p];const v=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function OM(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,f=e.get(l,u);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return f}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}class tm extends Mn{constructor(e,t,i,s,r,o,a,l,c,u=Lr){if(u!==Lr&&u!==zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Lr&&(i=qs),i===void 0&&u===zr&&(i=kr),super(null,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:si,this.minFilter=l!==void 0?l:si,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const nm=new Mn,Ch=new tm(1,1),im=new Yp,sm=new b_,rm=new Jp,Rh=[],Ph=[],Dh=new Float32Array(16),Lh=new Float32Array(9),Ih=new Float32Array(4);function qr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Rh[s];if(r===void 0&&(r=new Float32Array(s),Rh[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Xt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function _l(n,e){let t=Ph[e];t===void 0&&(t=new Int32Array(e),Ph[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function BM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function kM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2fv(this.addr,e),Yt(t,e)}}function zM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;n.uniform3fv(this.addr,e),Yt(t,e)}}function HM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4fv(this.addr,e),Yt(t,e)}}function VM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,i))return;Ih.set(i),n.uniformMatrix2fv(this.addr,!1,Ih),Yt(t,i)}}function GM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,i))return;Lh.set(i),n.uniformMatrix3fv(this.addr,!1,Lh),Yt(t,i)}}function WM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,i))return;Dh.set(i),n.uniformMatrix4fv(this.addr,!1,Dh),Yt(t,i)}}function XM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function YM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2iv(this.addr,e),Yt(t,e)}}function $M(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3iv(this.addr,e),Yt(t,e)}}function qM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4iv(this.addr,e),Yt(t,e)}}function KM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function jM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2uiv(this.addr,e),Yt(t,e)}}function ZM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3uiv(this.addr,e),Yt(t,e)}}function JM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4uiv(this.addr,e),Yt(t,e)}}function QM(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Ch.compareFunction=Gp,r=Ch):r=nm,t.setTexture2D(e||r,s)}function eS(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||sm,s)}function tS(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||rm,s)}function nS(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||im,s)}function iS(n){switch(n){case 5126:return BM;case 35664:return kM;case 35665:return zM;case 35666:return HM;case 35674:return VM;case 35675:return GM;case 35676:return WM;case 5124:case 35670:return XM;case 35667:case 35671:return YM;case 35668:case 35672:return $M;case 35669:case 35673:return qM;case 5125:return KM;case 36294:return jM;case 36295:return ZM;case 36296:return JM;case 35678:case 36198:case 36298:case 36306:case 35682:return QM;case 35679:case 36299:case 36307:return eS;case 35680:case 36300:case 36308:case 36293:return tS;case 36289:case 36303:case 36311:case 36292:return nS}}function sS(n,e){n.uniform1fv(this.addr,e)}function rS(n,e){const t=qr(e,this.size,2);n.uniform2fv(this.addr,t)}function oS(n,e){const t=qr(e,this.size,3);n.uniform3fv(this.addr,t)}function aS(n,e){const t=qr(e,this.size,4);n.uniform4fv(this.addr,t)}function lS(n,e){const t=qr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function cS(n,e){const t=qr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function uS(n,e){const t=qr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function fS(n,e){n.uniform1iv(this.addr,e)}function hS(n,e){n.uniform2iv(this.addr,e)}function dS(n,e){n.uniform3iv(this.addr,e)}function pS(n,e){n.uniform4iv(this.addr,e)}function mS(n,e){n.uniform1uiv(this.addr,e)}function gS(n,e){n.uniform2uiv(this.addr,e)}function vS(n,e){n.uniform3uiv(this.addr,e)}function _S(n,e){n.uniform4uiv(this.addr,e)}function xS(n,e,t){const i=this.cache,s=e.length,r=_l(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||nm,r[o])}function yS(n,e,t){const i=this.cache,s=e.length,r=_l(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||sm,r[o])}function MS(n,e,t){const i=this.cache,s=e.length,r=_l(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||rm,r[o])}function SS(n,e,t){const i=this.cache,s=e.length,r=_l(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||im,r[o])}function bS(n){switch(n){case 5126:return sS;case 35664:return rS;case 35665:return oS;case 35666:return aS;case 35674:return lS;case 35675:return cS;case 35676:return uS;case 5124:case 35670:return fS;case 35667:case 35671:return hS;case 35668:case 35672:return dS;case 35669:case 35673:return pS;case 5125:return mS;case 36294:return gS;case 36295:return vS;case 36296:return _S;case 35678:case 36198:case 36298:case 36306:case 35682:return xS;case 35679:case 36299:case 36307:return yS;case 35680:case 36300:case 36308:case 36293:return MS;case 36289:case 36303:case 36311:case 36292:return SS}}class wS{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=iS(t.type)}}class ES{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bS(t.type)}}class TS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const ic=/(\w+)(\])?(\[|\.)?/g;function Uh(n,e){n.seq.push(e),n.map[e.id]=e}function AS(n,e,t){const i=n.name,s=i.length;for(ic.lastIndex=0;;){const r=ic.exec(i),o=ic.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Uh(t,c===void 0?new wS(a,n,e):new ES(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new TS(a),Uh(t,f)),t=f}}}class Ia{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);AS(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function Fh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const CS=37297;let RS=0;function PS(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Nh=new rt;function DS(n){ct._getMatrix(Nh,ct.workingColorSpace,n);const e=`mat3( ${Nh.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case ml:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Oh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+PS(n.getShaderSource(e),o)}else return s}function LS(n,e){const t=DS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function IS(n,e){let t;switch(e){case U0:t="Linear";break;case F0:t="Reinhard";break;case N0:t="Cineon";break;case O0:t="ACESFilmic";break;case k0:t="AgX";break;case z0:t="Neutral";break;case B0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const fa=new ne;function US(){ct.getLuminanceCoefficients(fa);const n=fa.x.toFixed(4),e=fa.y.toFixed(4),t=fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function FS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function NS(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function OS(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function uo(n){return n!==""}function Bh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const BS=/^[ \t]*#include +<([\w\d./]+)>/gm;function vu(n){return n.replace(BS,zS)}const kS=new Map;function zS(n,e){let t=ot[e];if(t===void 0){const i=kS.get(e);if(i!==void 0)t=ot[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return vu(t)}const HS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zh(n){return n.replace(HS,VS)}function VS(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function GS(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Pp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===d0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ui&&(e="SHADOWMAP_TYPE_VSM"),e}function WS(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Or:case Br:e="ENVMAP_TYPE_CUBE";break;case pl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function XS(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Br:e="ENVMAP_MODE_REFRACTION";break}return e}function YS(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Dp:e="ENVMAP_BLENDING_MULTIPLY";break;case L0:e="ENVMAP_BLENDING_MIX";break;case I0:e="ENVMAP_BLENDING_ADD";break}return e}function $S(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function qS(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=GS(t),c=WS(t),u=XS(t),f=YS(t),h=$S(t),m=FS(t),_=NS(r),v=s.createProgram();let p,d,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(uo).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(uo).join(`
`),d.length>0&&(d+=`
`)):(p=[Hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),d=[Hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xs?"#define TONE_MAPPING":"",t.toneMapping!==xs?ot.tonemapping_pars_fragment:"",t.toneMapping!==xs?IS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,LS("linearToOutputTexel",t.outputColorSpace),US(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(uo).join(`
`)),o=vu(o),o=Bh(o,t),o=kh(o,t),a=vu(a),a=Bh(a,t),a=kh(a,t),o=zh(o),a=zh(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===Qf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const b=x+p+o,g=x+d+a,D=Fh(s,s.VERTEX_SHADER,b),T=Fh(s,s.FRAGMENT_SHADER,g);s.attachShader(v,D),s.attachShader(v,T),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(R){if(n.debug.checkShaderErrors){const F=s.getProgramInfoLog(v).trim(),O=s.getShaderInfoLog(D).trim(),$=s.getShaderInfoLog(T).trim();let Z=!0,q=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,D,T);else{const Q=Oh(s,D,"vertex"),H=Oh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+Q+`
`+H)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||$==="")&&(q=!1);q&&(R.diagnostics={runnable:Z,programLog:F,vertexShader:{log:O,prefix:p},fragmentShader:{log:$,prefix:d}})}s.deleteShader(D),s.deleteShader(T),I=new Ia(s,v),y=OS(s,v)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,CS)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=RS++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=T,this}let KS=0;class jS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new ZS(e),t.set(e,i)),i}}class ZS{constructor(e){this.id=KS++,this.code=e,this.usedTimes=0}}function JS(n,e,t,i,s,r,o){const a=new Ku,l=new jS,c=new Set,u=[],f=s.logarithmicDepthBuffer,h=s.vertexTextures;let m=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,M,R,F,O){const $=F.fog,Z=O.geometry,q=y.isMeshStandardMaterial?F.environment:null,Q=(y.isMeshStandardMaterial?t:e).get(y.envMap||q),H=Q&&Q.mapping===pl?Q.image.height:null,ie=_[y.type];y.precision!==null&&(m=s.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const B=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,J=B!==void 0?B.length:0;let Y=0;Z.morphAttributes.position!==void 0&&(Y=1),Z.morphAttributes.normal!==void 0&&(Y=2),Z.morphAttributes.color!==void 0&&(Y=3);let fe,te,de,Me;if(ie){const lt=xi[ie];fe=lt.vertexShader,te=lt.fragmentShader}else fe=y.vertexShader,te=y.fragmentShader,l.update(y),de=l.getVertexShaderID(y),Me=l.getFragmentShaderID(y);const _e=n.getRenderTarget(),Be=n.state.buffers.depth.getReversed(),Ge=O.isInstancedMesh===!0,We=O.isBatchedMesh===!0,Se=!!y.map,P=!!y.matcap,N=!!Q,A=!!y.aoMap,he=!!y.lightMap,se=!!y.bumpMap,re=!!y.normalMap,ce=!!y.displacementMap,ge=!!y.emissiveMap,le=!!y.metalnessMap,w=!!y.roughnessMap,S=y.anisotropy>0,L=y.clearcoat>0,U=y.dispersion>0,k=y.iridescence>0,X=y.sheen>0,ye=y.transmission>0,ve=S&&!!y.anisotropyMap,Ee=L&&!!y.clearcoatMap,He=L&&!!y.clearcoatNormalMap,be=L&&!!y.clearcoatRoughnessMap,De=k&&!!y.iridescenceMap,V=k&&!!y.iridescenceThicknessMap,W=X&&!!y.sheenColorMap,K=X&&!!y.sheenRoughnessMap,xe=!!y.specularMap,Ce=!!y.specularColorMap,ke=!!y.specularIntensityMap,G=ye&&!!y.transmissionMap,Ae=ye&&!!y.thicknessMap,ue=!!y.gradientMap,we=!!y.alphaMap,Ue=y.alphaTest>0,Ne=!!y.alphaHash,Qe=!!y.extensions;let ut=xs;y.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(ut=n.toneMapping);const At={shaderID:ie,shaderType:y.type,shaderName:y.name,vertexShader:fe,fragmentShader:te,defines:y.defines,customVertexShaderID:de,customFragmentShaderID:Me,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:We,batchingColor:We&&O._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&O.instanceColor!==null,instancingMorph:Ge&&O.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:_e===null?n.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Yr,alphaToCoverage:!!y.alphaToCoverage,map:Se,matcap:P,envMap:N,envMapMode:N&&Q.mapping,envMapCubeUVHeight:H,aoMap:A,lightMap:he,bumpMap:se,normalMap:re,displacementMap:h&&ce,emissiveMap:ge,normalMapObjectSpace:re&&y.normalMapType===X0,normalMapTangentSpace:re&&y.normalMapType===W0,metalnessMap:le,roughnessMap:w,anisotropy:S,anisotropyMap:ve,clearcoat:L,clearcoatMap:Ee,clearcoatNormalMap:He,clearcoatRoughnessMap:be,dispersion:U,iridescence:k,iridescenceMap:De,iridescenceThicknessMap:V,sheen:X,sheenColorMap:W,sheenRoughnessMap:K,specularMap:xe,specularColorMap:Ce,specularIntensityMap:ke,transmission:ye,transmissionMap:G,thicknessMap:Ae,gradientMap:ue,opaque:y.transparent===!1&&y.blending===Dr&&y.alphaToCoverage===!1,alphaMap:we,alphaTest:Ue,alphaHash:Ne,combine:y.combine,mapUv:Se&&v(y.map.channel),aoMapUv:A&&v(y.aoMap.channel),lightMapUv:he&&v(y.lightMap.channel),bumpMapUv:se&&v(y.bumpMap.channel),normalMapUv:re&&v(y.normalMap.channel),displacementMapUv:ce&&v(y.displacementMap.channel),emissiveMapUv:ge&&v(y.emissiveMap.channel),metalnessMapUv:le&&v(y.metalnessMap.channel),roughnessMapUv:w&&v(y.roughnessMap.channel),anisotropyMapUv:ve&&v(y.anisotropyMap.channel),clearcoatMapUv:Ee&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:He&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:V&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:W&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:K&&v(y.sheenRoughnessMap.channel),specularMapUv:xe&&v(y.specularMap.channel),specularColorMapUv:Ce&&v(y.specularColorMap.channel),specularIntensityMapUv:ke&&v(y.specularIntensityMap.channel),transmissionMapUv:G&&v(y.transmissionMap.channel),thicknessMapUv:Ae&&v(y.thicknessMap.channel),alphaMapUv:we&&v(y.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(re||S),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Z.attributes.uv&&(Se||we),fog:!!$,useFog:y.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Be,skinning:O.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:Y,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ut,decodeVideoTexture:Se&&y.map.isVideoTexture===!0&&ct.getTransfer(y.map.colorSpace)===yt,decodeVideoTextureEmissive:ge&&y.emissiveMap.isVideoTexture===!0&&ct.getTransfer(y.emissiveMap.colorSpace)===yt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Jn,flipSided:y.side===Pn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Qe&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&y.extensions.multiDraw===!0||We)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return At.vertexUv1s=c.has(1),At.vertexUv2s=c.has(2),At.vertexUv3s=c.has(3),c.clear(),At}function d(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const R in y.defines)M.push(R),M.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(x(M,y),b(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function x(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function b(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function g(y){const M=_[y.type];let R;if(M){const F=xi[M];R=F_.clone(F.uniforms)}else R=y.uniforms;return R}function D(y,M){let R;for(let F=0,O=u.length;F<O;F++){const $=u[F];if($.cacheKey===M){R=$,++R.usedTimes;break}}return R===void 0&&(R=new qS(n,M,y,r),u.push(R)),R}function T(y){if(--y.usedTimes===0){const M=u.indexOf(y);u[M]=u[u.length-1],u.pop(),y.destroy()}}function E(y){l.remove(y)}function I(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:g,acquireProgram:D,releaseProgram:T,releaseShaderCache:E,programs:u,dispose:I}}function QS(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function eb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Vh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Gh(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f,h,m,_,v,p){let d=n[e];return d===void 0?(d={id:f.id,object:f,geometry:h,material:m,groupOrder:_,renderOrder:f.renderOrder,z:v,group:p},n[e]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=m,d.groupOrder=_,d.renderOrder=f.renderOrder,d.z=v,d.group=p),e++,d}function a(f,h,m,_,v,p){const d=o(f,h,m,_,v,p);m.transmission>0?i.push(d):m.transparent===!0?s.push(d):t.push(d)}function l(f,h,m,_,v,p){const d=o(f,h,m,_,v,p);m.transmission>0?i.unshift(d):m.transparent===!0?s.unshift(d):t.unshift(d)}function c(f,h){t.length>1&&t.sort(f||eb),i.length>1&&i.sort(h||Vh),s.length>1&&s.sort(h||Vh)}function u(){for(let f=e,h=n.length;f<h;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function tb(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new Gh,n.set(i,[o])):s>=r.length?(o=new Gh,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function nb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ne,color:new ht};break;case"SpotLight":t={position:new ne,direction:new ne,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ne,color:new ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ne,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":t={color:new ht,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return n[e.id]=t,t}}}function ib(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let sb=0;function rb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ob(n){const e=new nb,t=ib(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new ne);const s=new ne,r=new Dt,o=new Dt;function a(c){let u=0,f=0,h=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let m=0,_=0,v=0,p=0,d=0,x=0,b=0,g=0,D=0,T=0,E=0;c.sort(rb);for(let y=0,M=c.length;y<M;y++){const R=c[y],F=R.color,O=R.intensity,$=R.distance,Z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=F.r*O,f+=F.g*O,h+=F.b*O;else if(R.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(R.sh.coefficients[q],O);E++}else if(R.isDirectionalLight){const q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Q=R.shadow,H=t.get(R);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,i.directionalShadow[m]=H,i.directionalShadowMap[m]=Z,i.directionalShadowMatrix[m]=R.shadow.matrix,x++}i.directional[m]=q,m++}else if(R.isSpotLight){const q=e.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(F).multiplyScalar(O),q.distance=$,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,i.spot[v]=q;const Q=R.shadow;if(R.map&&(i.spotLightMap[D]=R.map,D++,Q.updateMatrices(R),R.castShadow&&T++),i.spotLightMatrix[v]=Q.matrix,R.castShadow){const H=t.get(R);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=Z,g++}v++}else if(R.isRectAreaLight){const q=e.get(R);q.color.copy(F).multiplyScalar(O),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),i.rectArea[p]=q,p++}else if(R.isPointLight){const q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){const Q=R.shadow,H=t.get(R);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,H.shadowCameraNear=Q.camera.near,H.shadowCameraFar=Q.camera.far,i.pointShadow[_]=H,i.pointShadowMap[_]=Z,i.pointShadowMatrix[_]=R.shadow.matrix,b++}i.point[_]=q,_++}else if(R.isHemisphereLight){const q=e.get(R);q.skyColor.copy(R.color).multiplyScalar(O),q.groundColor.copy(R.groundColor).multiplyScalar(O),i.hemi[d]=q,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Oe.LTC_FLOAT_1,i.rectAreaLTC2=Oe.LTC_FLOAT_2):(i.rectAreaLTC1=Oe.LTC_HALF_1,i.rectAreaLTC2=Oe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const I=i.hash;(I.directionalLength!==m||I.pointLength!==_||I.spotLength!==v||I.rectAreaLength!==p||I.hemiLength!==d||I.numDirectionalShadows!==x||I.numPointShadows!==b||I.numSpotShadows!==g||I.numSpotMaps!==D||I.numLightProbes!==E)&&(i.directional.length=m,i.spot.length=v,i.rectArea.length=p,i.point.length=_,i.hemi.length=d,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=g,i.spotShadowMap.length=g,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=g+D-T,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=E,I.directionalLength=m,I.pointLength=_,I.spotLength=v,I.rectAreaLength=p,I.hemiLength=d,I.numDirectionalShadows=x,I.numPointShadows=b,I.numSpotShadows=g,I.numSpotMaps=D,I.numLightProbes=E,i.version=sb++)}function l(c,u){let f=0,h=0,m=0,_=0,v=0;const p=u.matrixWorldInverse;for(let d=0,x=c.length;d<x;d++){const b=c[d];if(b.isDirectionalLight){const g=i.directional[f];g.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(p),f++}else if(b.isSpotLight){const g=i.spot[m];g.position.setFromMatrixPosition(b.matrixWorld),g.position.applyMatrix4(p),g.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(p),m++}else if(b.isRectAreaLight){const g=i.rectArea[_];g.position.setFromMatrixPosition(b.matrixWorld),g.position.applyMatrix4(p),o.identity(),r.copy(b.matrixWorld),r.premultiply(p),o.extractRotation(r),g.halfWidth.set(b.width*.5,0,0),g.halfHeight.set(0,b.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){const g=i.point[h];g.position.setFromMatrixPosition(b.matrixWorld),g.position.applyMatrix4(p),h++}else if(b.isHemisphereLight){const g=i.hemi[v];g.direction.setFromMatrixPosition(b.matrixWorld),g.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:i}}function Wh(n){const e=new ob(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ab(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Wh(n),e.set(s,[a])):r>=o.length?(a=new Wh(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}class lb extends ko{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=V0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class cb extends ko{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ub=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fb=`uniform sampler2D shadow_pass;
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
}`;function hb(n,e,t){let i=new Qp;const s=new at,r=new at,o=new Ut,a=new lb({depthPacking:G0}),l=new cb,c={},u=t.maxTextureSize,f={[qi]:Pn,[Pn]:qi,[Jn]:Jn},h=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:ub,fragmentShader:fb}),m=h.clone();m.defines.HORIZONTAL_PASS=1;const _=new Qi;_.setAttribute("position",new bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Bt(_,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pp;let d=this.type;this.render=function(T,E,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const y=n.getRenderTarget(),M=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),F=n.state;F.setBlending(_s),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const O=d!==Ui&&this.type===Ui,$=d===Ui&&this.type!==Ui;for(let Z=0,q=T.length;Z<q;Z++){const Q=T[Z],H=Q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const ie=H.getFrameExtents();if(s.multiply(ie),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ie.x),s.x=r.x*ie.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ie.y),s.y=r.y*ie.y,H.mapSize.y=r.y)),H.map===null||O===!0||$===!0){const J=this.type!==Ui?{minFilter:si,magFilter:si}:{};H.map!==null&&H.map.dispose(),H.map=new Ks(s.x,s.y,J),H.map.texture.name=Q.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();const B=H.getViewportCount();for(let J=0;J<B;J++){const Y=H.getViewport(J);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),F.viewport(o),H.updateMatrices(Q,J),i=H.getFrustum(),g(E,I,H.camera,Q,this.type)}H.isPointLightShadow!==!0&&this.type===Ui&&x(H,I),H.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(y,M,R)};function x(T,E){const I=e.update(v);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ks(s.x,s.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(E,null,I,h,v,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(E,null,I,m,v,null)}function b(T,E,I,y){let M=null;const R=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)M=R;else if(M=I.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const F=M.uuid,O=E.uuid;let $=c[F];$===void 0&&($={},c[F]=$);let Z=$[O];Z===void 0&&(Z=M.clone(),$[O]=Z,E.addEventListener("dispose",D)),M=Z}if(M.visible=E.visible,M.wireframe=E.wireframe,y===Ui?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:f[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const F=n.properties.get(M);F.light=I}return M}function g(T,E,I,y,M){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Ui)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);const O=e.update(T),$=T.material;if(Array.isArray($)){const Z=O.groups;for(let q=0,Q=Z.length;q<Q;q++){const H=Z[q],ie=$[H.materialIndex];if(ie&&ie.visible){const B=b(T,ie,y,M);T.onBeforeShadow(n,T,E,I,O,B,H),n.renderBufferDirect(I,null,O,B,T,H),T.onAfterShadow(n,T,E,I,O,B,H)}}}else if($.visible){const Z=b(T,$,y,M);T.onBeforeShadow(n,T,E,I,O,Z,null),n.renderBufferDirect(I,null,O,Z,T,null),T.onAfterShadow(n,T,E,I,O,Z,null)}}const F=T.children;for(let O=0,$=F.length;O<$;O++)g(F[O],E,I,y,M)}function D(T){T.target.removeEventListener("dispose",D);for(const I in c){const y=c[I],M=T.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}const db={[Ic]:Uc,[Fc]:Bc,[Nc]:kc,[Nr]:Oc,[Uc]:Ic,[Bc]:Fc,[kc]:Nc,[Oc]:Nr};function pb(n,e){function t(){let G=!1;const Ae=new Ut;let ue=null;const we=new Ut(0,0,0,0);return{setMask:function(Ue){ue!==Ue&&!G&&(n.colorMask(Ue,Ue,Ue,Ue),ue=Ue)},setLocked:function(Ue){G=Ue},setClear:function(Ue,Ne,Qe,ut,At){At===!0&&(Ue*=ut,Ne*=ut,Qe*=ut),Ae.set(Ue,Ne,Qe,ut),we.equals(Ae)===!1&&(n.clearColor(Ue,Ne,Qe,ut),we.copy(Ae))},reset:function(){G=!1,ue=null,we.set(-1,0,0,0)}}}function i(){let G=!1,Ae=!1,ue=null,we=null,Ue=null;return{setReversed:function(Ne){if(Ae!==Ne){const Qe=e.get("EXT_clip_control");Ae?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT);const ut=Ue;Ue=null,this.setClear(ut)}Ae=Ne},getReversed:function(){return Ae},setTest:function(Ne){Ne?_e(n.DEPTH_TEST):Be(n.DEPTH_TEST)},setMask:function(Ne){ue!==Ne&&!G&&(n.depthMask(Ne),ue=Ne)},setFunc:function(Ne){if(Ae&&(Ne=db[Ne]),we!==Ne){switch(Ne){case Ic:n.depthFunc(n.NEVER);break;case Uc:n.depthFunc(n.ALWAYS);break;case Fc:n.depthFunc(n.LESS);break;case Nr:n.depthFunc(n.LEQUAL);break;case Nc:n.depthFunc(n.EQUAL);break;case Oc:n.depthFunc(n.GEQUAL);break;case Bc:n.depthFunc(n.GREATER);break;case kc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}we=Ne}},setLocked:function(Ne){G=Ne},setClear:function(Ne){Ue!==Ne&&(Ae&&(Ne=1-Ne),n.clearDepth(Ne),Ue=Ne)},reset:function(){G=!1,ue=null,we=null,Ue=null,Ae=!1}}}function s(){let G=!1,Ae=null,ue=null,we=null,Ue=null,Ne=null,Qe=null,ut=null,At=null;return{setTest:function(lt){G||(lt?_e(n.STENCIL_TEST):Be(n.STENCIL_TEST))},setMask:function(lt){Ae!==lt&&!G&&(n.stencilMask(lt),Ae=lt)},setFunc:function(lt,nn,Ln){(ue!==lt||we!==nn||Ue!==Ln)&&(n.stencilFunc(lt,nn,Ln),ue=lt,we=nn,Ue=Ln)},setOp:function(lt,nn,Ln){(Ne!==lt||Qe!==nn||ut!==Ln)&&(n.stencilOp(lt,nn,Ln),Ne=lt,Qe=nn,ut=Ln)},setLocked:function(lt){G=lt},setClear:function(lt){At!==lt&&(n.clearStencil(lt),At=lt)},reset:function(){G=!1,Ae=null,ue=null,we=null,Ue=null,Ne=null,Qe=null,ut=null,At=null}}}const r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let u={},f={},h=new WeakMap,m=[],_=null,v=!1,p=null,d=null,x=null,b=null,g=null,D=null,T=null,E=new ht(0,0,0),I=0,y=!1,M=null,R=null,F=null,O=null,$=null;const Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,Q=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(H)[1]),q=Q>=1):H.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),q=Q>=2);let ie=null,B={};const J=n.getParameter(n.SCISSOR_BOX),Y=n.getParameter(n.VIEWPORT),fe=new Ut().fromArray(J),te=new Ut().fromArray(Y);function de(G,Ae,ue,we){const Ue=new Uint8Array(4),Ne=n.createTexture();n.bindTexture(G,Ne),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qe=0;Qe<ue;Qe++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(Ae,0,n.RGBA,1,1,we,0,n.RGBA,n.UNSIGNED_BYTE,Ue):n.texImage2D(Ae+Qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ue);return Ne}const Me={};Me[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),Me[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Me[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_e(n.DEPTH_TEST),o.setFunc(Nr),se(!1),re($f),_e(n.CULL_FACE),A(_s);function _e(G){u[G]!==!0&&(n.enable(G),u[G]=!0)}function Be(G){u[G]!==!1&&(n.disable(G),u[G]=!1)}function Ge(G,Ae){return f[G]!==Ae?(n.bindFramebuffer(G,Ae),f[G]=Ae,G===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Ae),G===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Ae),!0):!1}function We(G,Ae){let ue=m,we=!1;if(G){ue=h.get(Ae),ue===void 0&&(ue=[],h.set(Ae,ue));const Ue=G.textures;if(ue.length!==Ue.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let Ne=0,Qe=Ue.length;Ne<Qe;Ne++)ue[Ne]=n.COLOR_ATTACHMENT0+Ne;ue.length=Ue.length,we=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,we=!0);we&&n.drawBuffers(ue)}function Se(G){return _!==G?(n.useProgram(G),_=G,!0):!1}const P={[zs]:n.FUNC_ADD,[m0]:n.FUNC_SUBTRACT,[g0]:n.FUNC_REVERSE_SUBTRACT};P[v0]=n.MIN,P[_0]=n.MAX;const N={[x0]:n.ZERO,[y0]:n.ONE,[M0]:n.SRC_COLOR,[Dc]:n.SRC_ALPHA,[A0]:n.SRC_ALPHA_SATURATE,[E0]:n.DST_COLOR,[b0]:n.DST_ALPHA,[S0]:n.ONE_MINUS_SRC_COLOR,[Lc]:n.ONE_MINUS_SRC_ALPHA,[T0]:n.ONE_MINUS_DST_COLOR,[w0]:n.ONE_MINUS_DST_ALPHA,[C0]:n.CONSTANT_COLOR,[R0]:n.ONE_MINUS_CONSTANT_COLOR,[P0]:n.CONSTANT_ALPHA,[D0]:n.ONE_MINUS_CONSTANT_ALPHA};function A(G,Ae,ue,we,Ue,Ne,Qe,ut,At,lt){if(G===_s){v===!0&&(Be(n.BLEND),v=!1);return}if(v===!1&&(_e(n.BLEND),v=!0),G!==p0){if(G!==p||lt!==y){if((d!==zs||g!==zs)&&(n.blendEquation(n.FUNC_ADD),d=zs,g=zs),lt)switch(G){case Dr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qf:n.blendFunc(n.ONE,n.ONE);break;case Kf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Dr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qf:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Kf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}x=null,b=null,D=null,T=null,E.set(0,0,0),I=0,p=G,y=lt}return}Ue=Ue||Ae,Ne=Ne||ue,Qe=Qe||we,(Ae!==d||Ue!==g)&&(n.blendEquationSeparate(P[Ae],P[Ue]),d=Ae,g=Ue),(ue!==x||we!==b||Ne!==D||Qe!==T)&&(n.blendFuncSeparate(N[ue],N[we],N[Ne],N[Qe]),x=ue,b=we,D=Ne,T=Qe),(ut.equals(E)===!1||At!==I)&&(n.blendColor(ut.r,ut.g,ut.b,At),E.copy(ut),I=At),p=G,y=!1}function he(G,Ae){G.side===Jn?Be(n.CULL_FACE):_e(n.CULL_FACE);let ue=G.side===Pn;Ae&&(ue=!ue),se(ue),G.blending===Dr&&G.transparent===!1?A(_s):A(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);const we=G.stencilWrite;a.setTest(we),we&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ge(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?_e(n.SAMPLE_ALPHA_TO_COVERAGE):Be(n.SAMPLE_ALPHA_TO_COVERAGE)}function se(G){M!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),M=G)}function re(G){G!==f0?(_e(n.CULL_FACE),G!==R&&(G===$f?n.cullFace(n.BACK):G===h0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Be(n.CULL_FACE),R=G}function ce(G){G!==F&&(q&&n.lineWidth(G),F=G)}function ge(G,Ae,ue){G?(_e(n.POLYGON_OFFSET_FILL),(O!==Ae||$!==ue)&&(n.polygonOffset(Ae,ue),O=Ae,$=ue)):Be(n.POLYGON_OFFSET_FILL)}function le(G){G?_e(n.SCISSOR_TEST):Be(n.SCISSOR_TEST)}function w(G){G===void 0&&(G=n.TEXTURE0+Z-1),ie!==G&&(n.activeTexture(G),ie=G)}function S(G,Ae,ue){ue===void 0&&(ie===null?ue=n.TEXTURE0+Z-1:ue=ie);let we=B[ue];we===void 0&&(we={type:void 0,texture:void 0},B[ue]=we),(we.type!==G||we.texture!==Ae)&&(ie!==ue&&(n.activeTexture(ue),ie=ue),n.bindTexture(G,Ae||Me[G]),we.type=G,we.texture=Ae)}function L(){const G=B[ie];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function U(){try{n.compressedTexImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function k(){try{n.compressedTexImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function X(){try{n.texSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ye(){try{n.texSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ve(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ee(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function He(){try{n.texStorage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function be(){try{n.texStorage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function De(){try{n.texImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function V(){try{n.texImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function W(G){fe.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),fe.copy(G))}function K(G){te.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),te.copy(G))}function xe(G,Ae){let ue=c.get(Ae);ue===void 0&&(ue=new WeakMap,c.set(Ae,ue));let we=ue.get(G);we===void 0&&(we=n.getUniformBlockIndex(Ae,G.name),ue.set(G,we))}function Ce(G,Ae){const we=c.get(Ae).get(G);l.get(Ae)!==we&&(n.uniformBlockBinding(Ae,we,G.__bindingPointIndex),l.set(Ae,we))}function ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ie=null,B={},f={},h=new WeakMap,m=[],_=null,v=!1,p=null,d=null,x=null,b=null,g=null,D=null,T=null,E=new ht(0,0,0),I=0,y=!1,M=null,R=null,F=null,O=null,$=null,fe.set(0,0,n.canvas.width,n.canvas.height),te.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_e,disable:Be,bindFramebuffer:Ge,drawBuffers:We,useProgram:Se,setBlending:A,setMaterial:he,setFlipSided:se,setCullFace:re,setLineWidth:ce,setPolygonOffset:ge,setScissorTest:le,activeTexture:w,bindTexture:S,unbindTexture:L,compressedTexImage2D:U,compressedTexImage3D:k,texImage2D:De,texImage3D:V,updateUBOMapping:xe,uniformBlockBinding:Ce,texStorage2D:He,texStorage3D:be,texSubImage2D:X,texSubImage3D:ye,compressedTexSubImage2D:ve,compressedTexSubImage3D:Ee,scissor:W,viewport:K,reset:ke}}function Xh(n,e,t,i){const s=mb(i);switch(t){case Np:return n*e;case Bp:return n*e;case kp:return n*e*2;case zp:return n*e/s.components*s.byteLength;case Xu:return n*e/s.components*s.byteLength;case Hp:return n*e*2/s.components*s.byteLength;case Yu:return n*e*2/s.components*s.byteLength;case Op:return n*e*3/s.components*s.byteLength;case ei:return n*e*4/s.components*s.byteLength;case $u:return n*e*4/s.components*s.byteLength;case Ca:case Ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Pa:case Da:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xc:case $c:return Math.max(n,16)*Math.max(e,8)/4;case Wc:case Yc:return Math.max(n,8)*Math.max(e,8)/2;case qc:case Kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Qc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case eu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case tu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case nu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case iu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case su:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ru:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ou:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case au:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case lu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case cu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case uu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case La:case fu:case hu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Vp:case du:return Math.ceil(n/4)*Math.ceil(e/4)*8;case pu:case mu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mb(n){switch(n){case Ki:case Ip:return{byteLength:1,components:1};case Do:case Up:case Oo:return{byteLength:2,components:1};case Gu:case Wu:return{byteLength:2,components:4};case qs:case Vu:case ki:return{byteLength:4,components:1};case Fp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function gb(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,u=new WeakMap;let f;const h=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(w,S){return m?new OffscreenCanvas(w,S):Xa("canvas")}function v(w,S,L){let U=1;const k=le(w);if((k.width>L||k.height>L)&&(U=L/Math.max(k.width,k.height)),U<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const X=Math.floor(U*k.width),ye=Math.floor(U*k.height);f===void 0&&(f=_(X,ye));const ve=S?_(X,ye):f;return ve.width=X,ve.height=ye,ve.getContext("2d").drawImage(w,0,0,X,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+X+"x"+ye+")."),ve}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),w;return w}function p(w){return w.generateMipmaps}function d(w){n.generateMipmap(w)}function x(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(w,S,L,U,k=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let X=S;if(S===n.RED&&(L===n.FLOAT&&(X=n.R32F),L===n.HALF_FLOAT&&(X=n.R16F),L===n.UNSIGNED_BYTE&&(X=n.R8)),S===n.RED_INTEGER&&(L===n.UNSIGNED_BYTE&&(X=n.R8UI),L===n.UNSIGNED_SHORT&&(X=n.R16UI),L===n.UNSIGNED_INT&&(X=n.R32UI),L===n.BYTE&&(X=n.R8I),L===n.SHORT&&(X=n.R16I),L===n.INT&&(X=n.R32I)),S===n.RG&&(L===n.FLOAT&&(X=n.RG32F),L===n.HALF_FLOAT&&(X=n.RG16F),L===n.UNSIGNED_BYTE&&(X=n.RG8)),S===n.RG_INTEGER&&(L===n.UNSIGNED_BYTE&&(X=n.RG8UI),L===n.UNSIGNED_SHORT&&(X=n.RG16UI),L===n.UNSIGNED_INT&&(X=n.RG32UI),L===n.BYTE&&(X=n.RG8I),L===n.SHORT&&(X=n.RG16I),L===n.INT&&(X=n.RG32I)),S===n.RGB_INTEGER&&(L===n.UNSIGNED_BYTE&&(X=n.RGB8UI),L===n.UNSIGNED_SHORT&&(X=n.RGB16UI),L===n.UNSIGNED_INT&&(X=n.RGB32UI),L===n.BYTE&&(X=n.RGB8I),L===n.SHORT&&(X=n.RGB16I),L===n.INT&&(X=n.RGB32I)),S===n.RGBA_INTEGER&&(L===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),L===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),L===n.UNSIGNED_INT&&(X=n.RGBA32UI),L===n.BYTE&&(X=n.RGBA8I),L===n.SHORT&&(X=n.RGBA16I),L===n.INT&&(X=n.RGBA32I)),S===n.RGB&&L===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),S===n.RGBA){const ye=k?ml:ct.getTransfer(U);L===n.FLOAT&&(X=n.RGBA32F),L===n.HALF_FLOAT&&(X=n.RGBA16F),L===n.UNSIGNED_BYTE&&(X=ye===yt?n.SRGB8_ALPHA8:n.RGBA8),L===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),L===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function g(w,S){let L;return w?S===null||S===qs||S===kr?L=n.DEPTH24_STENCIL8:S===ki?L=n.DEPTH32F_STENCIL8:S===Do&&(L=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===qs||S===kr?L=n.DEPTH_COMPONENT24:S===ki?L=n.DEPTH_COMPONENT32F:S===Do&&(L=n.DEPTH_COMPONENT16),L}function D(w,S){return p(w)===!0||w.isFramebufferTexture&&w.minFilter!==si&&w.minFilter!==Zt?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function T(w){const S=w.target;S.removeEventListener("dispose",T),I(S),S.isVideoTexture&&u.delete(S)}function E(w){const S=w.target;S.removeEventListener("dispose",E),M(S)}function I(w){const S=i.get(w);if(S.__webglInit===void 0)return;const L=w.source,U=h.get(L);if(U){const k=U[S.__cacheKey];k.usedTimes--,k.usedTimes===0&&y(w),Object.keys(U).length===0&&h.delete(L)}i.remove(w)}function y(w){const S=i.get(w);n.deleteTexture(S.__webglTexture);const L=w.source,U=h.get(L);delete U[S.__cacheKey],o.memory.textures--}function M(w){const S=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(S.__webglFramebuffer[U]))for(let k=0;k<S.__webglFramebuffer[U].length;k++)n.deleteFramebuffer(S.__webglFramebuffer[U][k]);else n.deleteFramebuffer(S.__webglFramebuffer[U]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[U])}else{if(Array.isArray(S.__webglFramebuffer))for(let U=0;U<S.__webglFramebuffer.length;U++)n.deleteFramebuffer(S.__webglFramebuffer[U]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let U=0;U<S.__webglColorRenderbuffer.length;U++)S.__webglColorRenderbuffer[U]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[U]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const L=w.textures;for(let U=0,k=L.length;U<k;U++){const X=i.get(L[U]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),o.memory.textures--),i.remove(L[U])}i.remove(w)}let R=0;function F(){R=0}function O(){const w=R;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),R+=1,w}function $(w){const S=[];return S.push(w.wrapS),S.push(w.wrapT),S.push(w.wrapR||0),S.push(w.magFilter),S.push(w.minFilter),S.push(w.anisotropy),S.push(w.internalFormat),S.push(w.format),S.push(w.type),S.push(w.generateMipmaps),S.push(w.premultiplyAlpha),S.push(w.flipY),S.push(w.unpackAlignment),S.push(w.colorSpace),S.join()}function Z(w,S){const L=i.get(w);if(w.isVideoTexture&&ce(w),w.isRenderTargetTexture===!1&&w.version>0&&L.__version!==w.version){const U=w.image;if(U===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(U.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(L,w,S);return}}t.bindTexture(n.TEXTURE_2D,L.__webglTexture,n.TEXTURE0+S)}function q(w,S){const L=i.get(w);if(w.version>0&&L.__version!==w.version){te(L,w,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,L.__webglTexture,n.TEXTURE0+S)}function Q(w,S){const L=i.get(w);if(w.version>0&&L.__version!==w.version){te(L,w,S);return}t.bindTexture(n.TEXTURE_3D,L.__webglTexture,n.TEXTURE0+S)}function H(w,S){const L=i.get(w);if(w.version>0&&L.__version!==w.version){de(L,w,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+S)}const ie={[Vc]:n.REPEAT,[Gs]:n.CLAMP_TO_EDGE,[Gc]:n.MIRRORED_REPEAT},B={[si]:n.NEAREST,[H0]:n.NEAREST_MIPMAP_NEAREST,[Xo]:n.NEAREST_MIPMAP_LINEAR,[Zt]:n.LINEAR,[Dl]:n.LINEAR_MIPMAP_NEAREST,[gs]:n.LINEAR_MIPMAP_LINEAR},J={[Y0]:n.NEVER,[J0]:n.ALWAYS,[$0]:n.LESS,[Gp]:n.LEQUAL,[q0]:n.EQUAL,[Z0]:n.GEQUAL,[K0]:n.GREATER,[j0]:n.NOTEQUAL};function Y(w,S){if(S.type===ki&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Zt||S.magFilter===Dl||S.magFilter===Xo||S.magFilter===gs||S.minFilter===Zt||S.minFilter===Dl||S.minFilter===Xo||S.minFilter===gs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,ie[S.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,ie[S.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,ie[S.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,B[S.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,B[S.minFilter]),S.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,J[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===si||S.minFilter!==Xo&&S.minFilter!==gs||S.type===ki&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const L=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function fe(w,S){let L=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",T));const U=S.source;let k=h.get(U);k===void 0&&(k={},h.set(U,k));const X=$(S);if(X!==w.__cacheKey){k[X]===void 0&&(k[X]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,L=!0),k[X].usedTimes++;const ye=k[w.__cacheKey];ye!==void 0&&(k[w.__cacheKey].usedTimes--,ye.usedTimes===0&&y(S)),w.__cacheKey=X,w.__webglTexture=k[X].texture}return L}function te(w,S,L){let U=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(U=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(U=n.TEXTURE_3D);const k=fe(w,S),X=S.source;t.bindTexture(U,w.__webglTexture,n.TEXTURE0+L);const ye=i.get(X);if(X.version!==ye.__version||k===!0){t.activeTexture(n.TEXTURE0+L);const ve=ct.getPrimaries(ct.workingColorSpace),Ee=S.colorSpace===ms?null:ct.getPrimaries(S.colorSpace),He=S.colorSpace===ms||ve===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let be=v(S.image,!1,s.maxTextureSize);be=ge(S,be);const De=r.convert(S.format,S.colorSpace),V=r.convert(S.type);let W=b(S.internalFormat,De,V,S.colorSpace,S.isVideoTexture);Y(U,S);let K;const xe=S.mipmaps,Ce=S.isVideoTexture!==!0,ke=ye.__version===void 0||k===!0,G=X.dataReady,Ae=D(S,be);if(S.isDepthTexture)W=g(S.format===zr,S.type),ke&&(Ce?t.texStorage2D(n.TEXTURE_2D,1,W,be.width,be.height):t.texImage2D(n.TEXTURE_2D,0,W,be.width,be.height,0,De,V,null));else if(S.isDataTexture)if(xe.length>0){Ce&&ke&&t.texStorage2D(n.TEXTURE_2D,Ae,W,xe[0].width,xe[0].height);for(let ue=0,we=xe.length;ue<we;ue++)K=xe[ue],Ce?G&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,K.width,K.height,De,V,K.data):t.texImage2D(n.TEXTURE_2D,ue,W,K.width,K.height,0,De,V,K.data);S.generateMipmaps=!1}else Ce?(ke&&t.texStorage2D(n.TEXTURE_2D,Ae,W,be.width,be.height),G&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be.width,be.height,De,V,be.data)):t.texImage2D(n.TEXTURE_2D,0,W,be.width,be.height,0,De,V,be.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ce&&ke&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,W,xe[0].width,xe[0].height,be.depth);for(let ue=0,we=xe.length;ue<we;ue++)if(K=xe[ue],S.format!==ei)if(De!==null)if(Ce){if(G)if(S.layerUpdates.size>0){const Ue=Xh(K.width,K.height,S.format,S.type);for(const Ne of S.layerUpdates){const Qe=K.data.subarray(Ne*Ue/K.data.BYTES_PER_ELEMENT,(Ne+1)*Ue/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,Ne,K.width,K.height,1,De,Qe)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,K.width,K.height,be.depth,De,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,W,K.width,K.height,be.depth,0,K.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?G&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,K.width,K.height,be.depth,De,V,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,W,K.width,K.height,be.depth,0,De,V,K.data)}else{Ce&&ke&&t.texStorage2D(n.TEXTURE_2D,Ae,W,xe[0].width,xe[0].height);for(let ue=0,we=xe.length;ue<we;ue++)K=xe[ue],S.format!==ei?De!==null?Ce?G&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,K.width,K.height,De,K.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,W,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?G&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,K.width,K.height,De,V,K.data):t.texImage2D(n.TEXTURE_2D,ue,W,K.width,K.height,0,De,V,K.data)}else if(S.isDataArrayTexture)if(Ce){if(ke&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,W,be.width,be.height,be.depth),G)if(S.layerUpdates.size>0){const ue=Xh(be.width,be.height,S.format,S.type);for(const we of S.layerUpdates){const Ue=be.data.subarray(we*ue/be.data.BYTES_PER_ELEMENT,(we+1)*ue/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,we,be.width,be.height,1,De,V,Ue)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,De,V,be.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,W,be.width,be.height,be.depth,0,De,V,be.data);else if(S.isData3DTexture)Ce?(ke&&t.texStorage3D(n.TEXTURE_3D,Ae,W,be.width,be.height,be.depth),G&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,De,V,be.data)):t.texImage3D(n.TEXTURE_3D,0,W,be.width,be.height,be.depth,0,De,V,be.data);else if(S.isFramebufferTexture){if(ke)if(Ce)t.texStorage2D(n.TEXTURE_2D,Ae,W,be.width,be.height);else{let ue=be.width,we=be.height;for(let Ue=0;Ue<Ae;Ue++)t.texImage2D(n.TEXTURE_2D,Ue,W,ue,we,0,De,V,null),ue>>=1,we>>=1}}else if(xe.length>0){if(Ce&&ke){const ue=le(xe[0]);t.texStorage2D(n.TEXTURE_2D,Ae,W,ue.width,ue.height)}for(let ue=0,we=xe.length;ue<we;ue++)K=xe[ue],Ce?G&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,De,V,K):t.texImage2D(n.TEXTURE_2D,ue,W,De,V,K);S.generateMipmaps=!1}else if(Ce){if(ke){const ue=le(be);t.texStorage2D(n.TEXTURE_2D,Ae,W,ue.width,ue.height)}G&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,De,V,be)}else t.texImage2D(n.TEXTURE_2D,0,W,De,V,be);p(S)&&d(U),ye.__version=X.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function de(w,S,L){if(S.image.length!==6)return;const U=fe(w,S),k=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+L);const X=i.get(k);if(k.version!==X.__version||U===!0){t.activeTexture(n.TEXTURE0+L);const ye=ct.getPrimaries(ct.workingColorSpace),ve=S.colorSpace===ms?null:ct.getPrimaries(S.colorSpace),Ee=S.colorSpace===ms||ye===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);const He=S.isCompressedTexture||S.image[0].isCompressedTexture,be=S.image[0]&&S.image[0].isDataTexture,De=[];for(let we=0;we<6;we++)!He&&!be?De[we]=v(S.image[we],!0,s.maxCubemapSize):De[we]=be?S.image[we].image:S.image[we],De[we]=ge(S,De[we]);const V=De[0],W=r.convert(S.format,S.colorSpace),K=r.convert(S.type),xe=b(S.internalFormat,W,K,S.colorSpace),Ce=S.isVideoTexture!==!0,ke=X.__version===void 0||U===!0,G=k.dataReady;let Ae=D(S,V);Y(n.TEXTURE_CUBE_MAP,S);let ue;if(He){Ce&&ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,xe,V.width,V.height);for(let we=0;we<6;we++){ue=De[we].mipmaps;for(let Ue=0;Ue<ue.length;Ue++){const Ne=ue[Ue];S.format!==ei?W!==null?Ce?G&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ue,0,0,Ne.width,Ne.height,W,Ne.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ue,xe,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ue,0,0,Ne.width,Ne.height,W,K,Ne.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ue,xe,Ne.width,Ne.height,0,W,K,Ne.data)}}}else{if(ue=S.mipmaps,Ce&&ke){ue.length>0&&Ae++;const we=le(De[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,xe,we.width,we.height)}for(let we=0;we<6;we++)if(be){Ce?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,De[we].width,De[we].height,W,K,De[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,xe,De[we].width,De[we].height,0,W,K,De[we].data);for(let Ue=0;Ue<ue.length;Ue++){const Qe=ue[Ue].image[we].image;Ce?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ue+1,0,0,Qe.width,Qe.height,W,K,Qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ue+1,xe,Qe.width,Qe.height,0,W,K,Qe.data)}}else{Ce?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,W,K,De[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,xe,W,K,De[we]);for(let Ue=0;Ue<ue.length;Ue++){const Ne=ue[Ue];Ce?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ue+1,0,0,W,K,Ne.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ue+1,xe,W,K,Ne.image[we])}}}p(S)&&d(n.TEXTURE_CUBE_MAP),X.__version=k.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function Me(w,S,L,U,k,X){const ye=r.convert(L.format,L.colorSpace),ve=r.convert(L.type),Ee=b(L.internalFormat,ye,ve,L.colorSpace),He=i.get(S),be=i.get(L);if(be.__renderTarget=S,!He.__hasExternalTextures){const De=Math.max(1,S.width>>X),V=Math.max(1,S.height>>X);k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?t.texImage3D(k,X,Ee,De,V,S.depth,0,ye,ve,null):t.texImage2D(k,X,Ee,De,V,0,ye,ve,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),re(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,U,k,be.__webglTexture,0,se(S)):(k===n.TEXTURE_2D||k>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,U,k,be.__webglTexture,X),t.bindFramebuffer(n.FRAMEBUFFER,null)}function _e(w,S,L){if(n.bindRenderbuffer(n.RENDERBUFFER,w),S.depthBuffer){const U=S.depthTexture,k=U&&U.isDepthTexture?U.type:null,X=g(S.stencilBuffer,k),ye=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=se(S);re(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve,X,S.width,S.height):L?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,X,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,X,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,w)}else{const U=S.textures;for(let k=0;k<U.length;k++){const X=U[k],ye=r.convert(X.format,X.colorSpace),ve=r.convert(X.type),Ee=b(X.internalFormat,ye,ve,X.colorSpace),He=se(S);L&&re(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,He,Ee,S.width,S.height):re(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,He,Ee,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Ee,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Be(w,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const U=i.get(S.depthTexture);U.__renderTarget=S,(!U.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Z(S.depthTexture,0);const k=U.__webglTexture,X=se(S);if(S.depthTexture.format===Lr)re(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,k,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,k,0);else if(S.depthTexture.format===zr)re(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,k,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,k,0);else throw new Error("Unknown depthTexture format")}function Ge(w){const S=i.get(w),L=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){const U=w.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),U){const k=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,U.removeEventListener("dispose",k)};U.addEventListener("dispose",k),S.__depthDisposeCallback=k}S.__boundDepthTexture=U}if(w.depthTexture&&!S.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");Be(S.__webglFramebuffer,w)}else if(L){S.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[U]),S.__webglDepthbuffer[U]===void 0)S.__webglDepthbuffer[U]=n.createRenderbuffer(),_e(S.__webglDepthbuffer[U],w,!1);else{const k=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=S.__webglDepthbuffer[U];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,k,n.RENDERBUFFER,X)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),_e(S.__webglDepthbuffer,w,!1);else{const U=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,k=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,k),n.framebufferRenderbuffer(n.FRAMEBUFFER,U,n.RENDERBUFFER,k)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function We(w,S,L){const U=i.get(w);S!==void 0&&Me(U.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),L!==void 0&&Ge(w)}function Se(w){const S=w.texture,L=i.get(w),U=i.get(S);w.addEventListener("dispose",E);const k=w.textures,X=w.isWebGLCubeRenderTarget===!0,ye=k.length>1;if(ye||(U.__webglTexture===void 0&&(U.__webglTexture=n.createTexture()),U.__version=S.version,o.memory.textures++),X){L.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(S.mipmaps&&S.mipmaps.length>0){L.__webglFramebuffer[ve]=[];for(let Ee=0;Ee<S.mipmaps.length;Ee++)L.__webglFramebuffer[ve][Ee]=n.createFramebuffer()}else L.__webglFramebuffer[ve]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){L.__webglFramebuffer=[];for(let ve=0;ve<S.mipmaps.length;ve++)L.__webglFramebuffer[ve]=n.createFramebuffer()}else L.__webglFramebuffer=n.createFramebuffer();if(ye)for(let ve=0,Ee=k.length;ve<Ee;ve++){const He=i.get(k[ve]);He.__webglTexture===void 0&&(He.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&re(w)===!1){L.__webglMultisampledFramebuffer=n.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let ve=0;ve<k.length;ve++){const Ee=k[ve];L.__webglColorRenderbuffer[ve]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,L.__webglColorRenderbuffer[ve]);const He=r.convert(Ee.format,Ee.colorSpace),be=r.convert(Ee.type),De=b(Ee.internalFormat,He,be,Ee.colorSpace,w.isXRRenderTarget===!0),V=se(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,V,De,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,L.__webglColorRenderbuffer[ve])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(L.__webglDepthRenderbuffer=n.createRenderbuffer(),_e(L.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture),Y(n.TEXTURE_CUBE_MAP,S);for(let ve=0;ve<6;ve++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ee=0;Ee<S.mipmaps.length;Ee++)Me(L.__webglFramebuffer[ve][Ee],w,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ee);else Me(L.__webglFramebuffer[ve],w,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);p(S)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let ve=0,Ee=k.length;ve<Ee;ve++){const He=k[ve],be=i.get(He);t.bindTexture(n.TEXTURE_2D,be.__webglTexture),Y(n.TEXTURE_2D,He),Me(L.__webglFramebuffer,w,He,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,0),p(He)&&d(n.TEXTURE_2D)}t.unbindTexture()}else{let ve=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ve=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,U.__webglTexture),Y(ve,S),S.mipmaps&&S.mipmaps.length>0)for(let Ee=0;Ee<S.mipmaps.length;Ee++)Me(L.__webglFramebuffer[Ee],w,S,n.COLOR_ATTACHMENT0,ve,Ee);else Me(L.__webglFramebuffer,w,S,n.COLOR_ATTACHMENT0,ve,0);p(S)&&d(ve),t.unbindTexture()}w.depthBuffer&&Ge(w)}function P(w){const S=w.textures;for(let L=0,U=S.length;L<U;L++){const k=S[L];if(p(k)){const X=x(w),ye=i.get(k).__webglTexture;t.bindTexture(X,ye),d(X),t.unbindTexture()}}}const N=[],A=[];function he(w){if(w.samples>0){if(re(w)===!1){const S=w.textures,L=w.width,U=w.height;let k=n.COLOR_BUFFER_BIT;const X=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(w),ve=S.length>1;if(ve)for(let Ee=0;Ee<S.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Ee=0;Ee<S.length;Ee++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(k|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(k|=n.STENCIL_BUFFER_BIT)),ve){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[Ee]);const He=i.get(S[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,He,0)}n.blitFramebuffer(0,0,L,U,0,0,L,U,k,n.NEAREST),l===!0&&(N.length=0,A.length=0,N.push(n.COLOR_ATTACHMENT0+Ee),w.depthBuffer&&w.resolveDepthBuffer===!1&&(N.push(X),A.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,A)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,N))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ve)for(let Ee=0;Ee<S.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,ye.__webglColorRenderbuffer[Ee]);const He=i.get(S[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,He,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const S=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function se(w){return Math.min(s.maxSamples,w.samples)}function re(w){const S=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ce(w){const S=o.render.frame;u.get(w)!==S&&(u.set(w,S),w.update())}function ge(w,S){const L=w.colorSpace,U=w.format,k=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||L!==Yr&&L!==ms&&(ct.getTransfer(L)===yt?(U!==ei||k!==Ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),S}function le(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=F,this.setTexture2D=Z,this.setTexture2DArray=q,this.setTexture3D=Q,this.setTextureCube=H,this.rebindTextures=We,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=re}function vb(n,e){function t(i,s=ms){let r;const o=ct.getTransfer(s);if(i===Ki)return n.UNSIGNED_BYTE;if(i===Gu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Wu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Fp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ip)return n.BYTE;if(i===Up)return n.SHORT;if(i===Do)return n.UNSIGNED_SHORT;if(i===Vu)return n.INT;if(i===qs)return n.UNSIGNED_INT;if(i===ki)return n.FLOAT;if(i===Oo)return n.HALF_FLOAT;if(i===Np)return n.ALPHA;if(i===Op)return n.RGB;if(i===ei)return n.RGBA;if(i===Bp)return n.LUMINANCE;if(i===kp)return n.LUMINANCE_ALPHA;if(i===Lr)return n.DEPTH_COMPONENT;if(i===zr)return n.DEPTH_STENCIL;if(i===zp)return n.RED;if(i===Xu)return n.RED_INTEGER;if(i===Hp)return n.RG;if(i===Yu)return n.RG_INTEGER;if(i===$u)return n.RGBA_INTEGER;if(i===Ca||i===Ra||i===Pa||i===Da)if(o===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wc||i===Xc||i===Yc||i===$c)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qc||i===Kc||i===jc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===qc||i===Kc)return o===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===jc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Zc||i===Jc||i===Qc||i===eu||i===tu||i===nu||i===iu||i===su||i===ru||i===ou||i===au||i===lu||i===cu||i===uu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Zc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===eu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===iu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===su)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ru)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ou)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===au)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===uu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===La||i===fu||i===hu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===La)return o===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vp||i===du||i===pu||i===mu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===La)return r.COMPRESSED_RED_RGTC1_EXT;if(i===du)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===kr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class _b extends Wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class fo extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xb={type:"move"};class sc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,i),d=this._getHandJoint(c,v);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),m=.02,_=.005;c.inputState.pinching&&h>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xb)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new fo;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const yb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mb=`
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

}`;class Sb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new Mn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Yn({vertexShader:yb,fragmentShader:Mb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bt(new en(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class bb extends Zs{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,m=null,_=null;const v=new Sb,p=t.getContextAttributes();let d=null,x=null;const b=[],g=[],D=new at;let T=null;const E=new Wn;E.viewport=new Ut;const I=new Wn;I.viewport=new Ut;const y=[E,I],M=new _b;let R=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let de=b[te];return de===void 0&&(de=new sc,b[te]=de),de.getTargetRaySpace()},this.getControllerGrip=function(te){let de=b[te];return de===void 0&&(de=new sc,b[te]=de),de.getGripSpace()},this.getHand=function(te){let de=b[te];return de===void 0&&(de=new sc,b[te]=de),de.getHandSpace()};function O(te){const de=g.indexOf(te.inputSource);if(de===-1)return;const Me=b[de];Me!==void 0&&(Me.update(te.inputSource,te.frame,c||o),Me.dispatchEvent({type:te.type,data:te.inputSource}))}function $(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",Z);for(let te=0;te<b.length;te++){const de=g[te];de!==null&&(g[te]=null,b[te].disconnect(de))}R=null,F=null,v.reset(),e.setRenderTarget(d),m=null,h=null,f=null,s=null,x=null,fe.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",$),s.addEventListener("inputsourceschange",Z),p.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(D),s.renderState.layers===void 0){const de={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new Ks(m.framebufferWidth,m.framebufferHeight,{format:ei,type:Ki,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let de=null,Me=null,_e=null;p.depth&&(_e=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=p.stencil?zr:Lr,Me=p.stencil?kr:qs);const Be={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};f=new XRWebGLBinding(s,t),h=f.createProjectionLayer(Be),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new Ks(h.textureWidth,h.textureHeight,{format:ei,type:Ki,depthTexture:new tm(h.textureWidth,h.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),fe.setContext(s),fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z(te){for(let de=0;de<te.removed.length;de++){const Me=te.removed[de],_e=g.indexOf(Me);_e>=0&&(g[_e]=null,b[_e].disconnect(Me))}for(let de=0;de<te.added.length;de++){const Me=te.added[de];let _e=g.indexOf(Me);if(_e===-1){for(let Ge=0;Ge<b.length;Ge++)if(Ge>=g.length){g.push(Me),_e=Ge;break}else if(g[Ge]===null){g[Ge]=Me,_e=Ge;break}if(_e===-1)break}const Be=b[_e];Be&&Be.connect(Me)}}const q=new ne,Q=new ne;function H(te,de,Me){q.setFromMatrixPosition(de.matrixWorld),Q.setFromMatrixPosition(Me.matrixWorld);const _e=q.distanceTo(Q),Be=de.projectionMatrix.elements,Ge=Me.projectionMatrix.elements,We=Be[14]/(Be[10]-1),Se=Be[14]/(Be[10]+1),P=(Be[9]+1)/Be[5],N=(Be[9]-1)/Be[5],A=(Be[8]-1)/Be[0],he=(Ge[8]+1)/Ge[0],se=We*A,re=We*he,ce=_e/(-A+he),ge=ce*-A;if(de.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(ge),te.translateZ(ce),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),Be[10]===-1)te.projectionMatrix.copy(de.projectionMatrix),te.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{const le=We+ce,w=Se+ce,S=se-ge,L=re+(_e-ge),U=P*Se/w*le,k=N*Se/w*le;te.projectionMatrix.makePerspective(S,L,U,k,le,w),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function ie(te,de){de===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(de.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let de=te.near,Me=te.far;v.texture!==null&&(v.depthNear>0&&(de=v.depthNear),v.depthFar>0&&(Me=v.depthFar)),M.near=I.near=E.near=de,M.far=I.far=E.far=Me,(R!==M.near||F!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,F=M.far),E.layers.mask=te.layers.mask|2,I.layers.mask=te.layers.mask|4,M.layers.mask=E.layers.mask|I.layers.mask;const _e=te.parent,Be=M.cameras;ie(M,_e);for(let Ge=0;Ge<Be.length;Ge++)ie(Be[Ge],_e);Be.length===2?H(M,E,I):M.projectionMatrix.copy(E.projectionMatrix),B(te,M,_e)};function B(te,de,Me){Me===null?te.matrix.copy(de.matrixWorld):(te.matrix.copy(Me.matrixWorld),te.matrix.invert(),te.matrix.multiply(de.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(de.projectionMatrix),te.projectionMatrixInverse.copy(de.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Lo*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(te){l=te,h!==null&&(h.fixedFoveation=te),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=te)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let J=null;function Y(te,de){if(u=de.getViewerPose(c||o),_=de,u!==null){const Me=u.views;m!==null&&(e.setRenderTargetFramebuffer(x,m.framebuffer),e.setRenderTarget(x));let _e=!1;Me.length!==M.cameras.length&&(M.cameras.length=0,_e=!0);for(let Ge=0;Ge<Me.length;Ge++){const We=Me[Ge];let Se=null;if(m!==null)Se=m.getViewport(We);else{const N=f.getViewSubImage(h,We);Se=N.viewport,Ge===0&&(e.setRenderTargetTextures(x,N.colorTexture,h.ignoreDepthValues?void 0:N.depthStencilTexture),e.setRenderTarget(x))}let P=y[Ge];P===void 0&&(P=new Wn,P.layers.enable(Ge),P.viewport=new Ut,y[Ge]=P),P.matrix.fromArray(We.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(We.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(Se.x,Se.y,Se.width,Se.height),Ge===0&&(M.matrix.copy(P.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),_e===!0&&M.cameras.push(P)}const Be=s.enabledFeatures;if(Be&&Be.includes("depth-sensing")){const Ge=f.getDepthInformation(Me[0]);Ge&&Ge.isValid&&Ge.texture&&v.init(e,Ge,s.renderState)}}for(let Me=0;Me<b.length;Me++){const _e=g[Me],Be=b[Me];_e!==null&&Be!==void 0&&Be.update(_e,de,c||o)}J&&J(te,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),_=null}const fe=new em;fe.setAnimationLoop(Y),this.setAnimationLoop=function(te){J=te},this.dispose=function(){}}}const Fs=new ji,wb=new Dt;function Eb(n,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,jp(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,x,b,g){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),f(p,d)):d.isMeshPhongMaterial?(r(p,d),u(p,d)):d.isMeshStandardMaterial?(r(p,d),h(p,d),d.isMeshPhysicalMaterial&&m(p,d,g)):d.isMeshMatcapMaterial?(r(p,d),_(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),v(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?l(p,d,x,b):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Pn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Pn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const x=e.get(d),b=x.envMap,g=x.envMapRotation;b&&(p.envMap.value=b,Fs.copy(g),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Fs.y*=-1,Fs.z*=-1),p.envMapRotation.value.setFromMatrix4(wb.makeRotationFromEuler(Fs)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,x,b){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*x,p.scale.value=b*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function h(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,x){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Pn&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,d){d.matcap&&(p.matcap.value=d.matcap)}function v(p,d){const x=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Tb(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,b){const g=b.program;i.uniformBlockBinding(x,g)}function c(x,b){let g=s[x.id];g===void 0&&(_(x),g=u(x),s[x.id]=g,x.addEventListener("dispose",p));const D=b.program;i.updateUBOMapping(x,D);const T=e.render.frame;r[x.id]!==T&&(h(x),r[x.id]=T)}function u(x){const b=f();x.__bindingPointIndex=b;const g=n.createBuffer(),D=x.__size,T=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,g),n.bufferData(n.UNIFORM_BUFFER,D,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,g),g}function f(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(x){const b=s[x.id],g=x.uniforms,D=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let T=0,E=g.length;T<E;T++){const I=Array.isArray(g[T])?g[T]:[g[T]];for(let y=0,M=I.length;y<M;y++){const R=I[y];if(m(R,T,y,D)===!0){const F=R.__offset,O=Array.isArray(R.value)?R.value:[R.value];let $=0;for(let Z=0;Z<O.length;Z++){const q=O[Z],Q=v(q);typeof q=="number"||typeof q=="boolean"?(R.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,F+$,R.__data)):q.isMatrix3?(R.__data[0]=q.elements[0],R.__data[1]=q.elements[1],R.__data[2]=q.elements[2],R.__data[3]=0,R.__data[4]=q.elements[3],R.__data[5]=q.elements[4],R.__data[6]=q.elements[5],R.__data[7]=0,R.__data[8]=q.elements[6],R.__data[9]=q.elements[7],R.__data[10]=q.elements[8],R.__data[11]=0):(q.toArray(R.__data,$),$+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(x,b,g,D){const T=x.value,E=b+"_"+g;if(D[E]===void 0)return typeof T=="number"||typeof T=="boolean"?D[E]=T:D[E]=T.clone(),!0;{const I=D[E];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return D[E]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function _(x){const b=x.uniforms;let g=0;const D=16;for(let E=0,I=b.length;E<I;E++){const y=Array.isArray(b[E])?b[E]:[b[E]];for(let M=0,R=y.length;M<R;M++){const F=y[M],O=Array.isArray(F.value)?F.value:[F.value];for(let $=0,Z=O.length;$<Z;$++){const q=O[$],Q=v(q),H=g%D,ie=H%Q.boundary,B=H+ie;g+=ie,B!==0&&D-B<Q.storage&&(g+=D-B),F.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=g,g+=Q.storage}}}const T=g%D;return T>0&&(g+=D-T),x.__size=g,x.__cache={},this}function v(x){const b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),b}function p(x){const b=x.target;b.removeEventListener("dispose",p);const g=o.indexOf(b.__bindingPointIndex);o.splice(g,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(const x in s)n.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}class Qs{constructor(e={}){const{canvas:t=m_(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const _=new Uint32Array(4),v=new Int32Array(4);let p=null,d=null;const x=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=an,this.toneMapping=xs,this.toneMappingExposure=1;const g=this;let D=!1,T=0,E=0,I=null,y=-1,M=null;const R=new Ut,F=new Ut;let O=null;const $=new ht(0);let Z=0,q=t.width,Q=t.height,H=1,ie=null,B=null;const J=new Ut(0,0,q,Q),Y=new Ut(0,0,q,Q);let fe=!1;const te=new Qp;let de=!1,Me=!1;const _e=new Dt,Be=new Dt,Ge=new ne,We=new Ut,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let P=!1;function N(){return I===null?H:1}let A=i;function he(C,j){return t.getContext(C,j)}try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Hu}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),A===null){const j="webgl2";if(A=he(j,C),A===null)throw he(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let se,re,ce,ge,le,w,S,L,U,k,X,ye,ve,Ee,He,be,De,V,W,K,xe,Ce,ke,G;function Ae(){se=new LM(A),se.init(),Ce=new vb(A,se),re=new TM(A,se,e,Ce),ce=new pb(A,se),re.reverseDepthBuffer&&h&&ce.buffers.depth.setReversed(!0),ge=new FM(A),le=new QS,w=new gb(A,se,ce,le,re,Ce,ge),S=new CM(g),L=new DM(g),U=new V_(A),ke=new wM(A,U),k=new IM(A,U,ge,ke),X=new OM(A,k,U,ge),W=new NM(A,re,w),be=new AM(le),ye=new JS(g,S,L,se,re,ke,be),ve=new Eb(g,le),Ee=new tb,He=new ab(se),V=new bM(g,S,L,ce,X,m,l),De=new hb(g,X,re),G=new Tb(A,ge,re,ce),K=new EM(A,se,ge),xe=new UM(A,se,ge),ge.programs=ye.programs,g.capabilities=re,g.extensions=se,g.properties=le,g.renderLists=Ee,g.shadowMap=De,g.state=ce,g.info=ge}Ae();const ue=new bb(g,A);this.xr=ue,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const C=se.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=se.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(C){C!==void 0&&(H=C,this.setSize(q,Q,!1))},this.getSize=function(C){return C.set(q,Q)},this.setSize=function(C,j,oe=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=C,Q=j,t.width=Math.floor(C*H),t.height=Math.floor(j*H),oe===!0&&(t.style.width=C+"px",t.style.height=j+"px"),this.setViewport(0,0,C,j)},this.getDrawingBufferSize=function(C){return C.set(q*H,Q*H).floor()},this.setDrawingBufferSize=function(C,j,oe){q=C,Q=j,H=oe,t.width=Math.floor(C*oe),t.height=Math.floor(j*oe),this.setViewport(0,0,C,j)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(J)},this.setViewport=function(C,j,oe,ae){C.isVector4?J.set(C.x,C.y,C.z,C.w):J.set(C,j,oe,ae),ce.viewport(R.copy(J).multiplyScalar(H).round())},this.getScissor=function(C){return C.copy(Y)},this.setScissor=function(C,j,oe,ae){C.isVector4?Y.set(C.x,C.y,C.z,C.w):Y.set(C,j,oe,ae),ce.scissor(F.copy(Y).multiplyScalar(H).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(C){ce.setScissorTest(fe=C)},this.setOpaqueSort=function(C){ie=C},this.setTransparentSort=function(C){B=C},this.getClearColor=function(C){return C.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor.apply(V,arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha.apply(V,arguments)},this.clear=function(C=!0,j=!0,oe=!0){let ae=0;if(C){let ee=!1;if(I!==null){const Le=I.texture.format;ee=Le===$u||Le===Yu||Le===Xu}if(ee){const Le=I.texture.type,ze=Le===Ki||Le===qs||Le===Do||Le===kr||Le===Gu||Le===Wu,Ye=V.getClearColor(),$e=V.getClearAlpha(),tt=Ye.r,st=Ye.g,qe=Ye.b;ze?(_[0]=tt,_[1]=st,_[2]=qe,_[3]=$e,A.clearBufferuiv(A.COLOR,0,_)):(v[0]=tt,v[1]=st,v[2]=qe,v[3]=$e,A.clearBufferiv(A.COLOR,0,v))}else ae|=A.COLOR_BUFFER_BIT}j&&(ae|=A.DEPTH_BUFFER_BIT),oe&&(ae|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),Ee.dispose(),He.dispose(),le.dispose(),S.dispose(),L.dispose(),X.dispose(),ke.dispose(),G.dispose(),ye.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Es),ue.removeEventListener("sessionend",sn),zn.stop()};function we(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const C=ge.autoReset,j=De.enabled,oe=De.autoUpdate,ae=De.needsUpdate,ee=De.type;Ae(),ge.autoReset=C,De.enabled=j,De.autoUpdate=oe,De.needsUpdate=ae,De.type=ee}function Ne(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Qe(C){const j=C.target;j.removeEventListener("dispose",Qe),ut(j)}function ut(C){At(C),le.remove(C)}function At(C){const j=le.get(C).programs;j!==void 0&&(j.forEach(function(oe){ye.releaseProgram(oe)}),C.isShaderMaterial&&ye.releaseShaderCache(C))}this.renderBufferDirect=function(C,j,oe,ae,ee,Le){j===null&&(j=Se);const ze=ee.isMesh&&ee.matrixWorld.determinant()<0,Ye=et(C,j,oe,ae,ee);ce.setMaterial(ae,ze);let $e=oe.index,tt=1;if(ae.wireframe===!0){if($e=k.getWireframeAttribute(oe),$e===void 0)return;tt=2}const st=oe.drawRange,qe=oe.attributes.position;let ft=st.start*tt,bt=(st.start+st.count)*tt;Le!==null&&(ft=Math.max(ft,Le.start*tt),bt=Math.min(bt,(Le.start+Le.count)*tt)),$e!==null?(ft=Math.max(ft,0),bt=Math.min(bt,$e.count)):qe!=null&&(ft=Math.max(ft,0),bt=Math.min(bt,qe.count));const Et=bt-ft;if(Et<0||Et===1/0)return;ke.setup(ee,ae,Ye,oe,$e);let bn,mt=K;if($e!==null&&(bn=U.get($e),mt=xe,mt.setIndex(bn)),ee.isMesh)ae.wireframe===!0?(ce.setLineWidth(ae.wireframeLinewidth*N()),mt.setMode(A.LINES)):mt.setMode(A.TRIANGLES);else if(ee.isLine){let Ke=ae.linewidth;Ke===void 0&&(Ke=1),ce.setLineWidth(Ke*N()),ee.isLineSegments?mt.setMode(A.LINES):ee.isLineLoop?mt.setMode(A.LINE_LOOP):mt.setMode(A.LINE_STRIP)}else ee.isPoints?mt.setMode(A.POINTS):ee.isSprite&&mt.setMode(A.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)mt.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))mt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const Ke=ee._multiDrawStarts,wi=ee._multiDrawCounts,gt=ee._multiDrawCount,qn=$e?U.get($e).bytesPerElement:1,nr=le.get(ae).currentProgram.getUniforms();for(let In=0;In<gt;In++)nr.setValue(A,"_gl_DrawID",In),mt.render(Ke[In]/qn,wi[In])}else if(ee.isInstancedMesh)mt.renderInstances(ft,Et,ee.count);else if(oe.isInstancedBufferGeometry){const Ke=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,wi=Math.min(oe.instanceCount,Ke);mt.renderInstances(ft,Et,wi)}else mt.render(ft,Et)};function lt(C,j,oe){C.transparent===!0&&C.side===Jn&&C.forceSinglePass===!1?(C.side=Pn,C.needsUpdate=!0,Ie(C,j,oe),C.side=qi,C.needsUpdate=!0,Ie(C,j,oe),C.side=Jn):Ie(C,j,oe)}this.compile=function(C,j,oe=null){oe===null&&(oe=C),d=He.get(oe),d.init(j),b.push(d),oe.traverseVisible(function(ee){ee.isLight&&ee.layers.test(j.layers)&&(d.pushLight(ee),ee.castShadow&&d.pushShadow(ee))}),C!==oe&&C.traverseVisible(function(ee){ee.isLight&&ee.layers.test(j.layers)&&(d.pushLight(ee),ee.castShadow&&d.pushShadow(ee))}),d.setupLights();const ae=new Set;return C.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const Le=ee.material;if(Le)if(Array.isArray(Le))for(let ze=0;ze<Le.length;ze++){const Ye=Le[ze];lt(Ye,oe,ee),ae.add(Ye)}else lt(Le,oe,ee),ae.add(Le)}),b.pop(),d=null,ae},this.compileAsync=function(C,j,oe=null){const ae=this.compile(C,j,oe);return new Promise(ee=>{function Le(){if(ae.forEach(function(ze){le.get(ze).currentProgram.isReady()&&ae.delete(ze)}),ae.size===0){ee(C);return}setTimeout(Le,10)}se.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let nn=null;function Ln(C){nn&&nn(C)}function Es(){zn.stop()}function sn(){zn.start()}const zn=new em;zn.setAnimationLoop(Ln),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(C){nn=C,ue.setAnimationLoop(C),C===null?zn.stop():zn.start()},ue.addEventListener("sessionstart",Es),ue.addEventListener("sessionend",sn),this.render=function(C,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(j),j=ue.getCamera()),C.isScene===!0&&C.onBeforeRender(g,C,j,I),d=He.get(C,b.length),d.init(j),b.push(d),Be.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),te.setFromProjectionMatrix(Be),Me=this.localClippingEnabled,de=be.init(this.clippingPlanes,Me),p=Ee.get(C,x.length),p.init(),x.push(p),ue.enabled===!0&&ue.isPresenting===!0){const Le=g.xr.getDepthSensingMesh();Le!==null&&$n(Le,j,-1/0,g.sortObjects)}$n(C,j,0,g.sortObjects),p.finish(),g.sortObjects===!0&&p.sort(ie,B),P=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,P&&V.addToRenderList(p,C),this.info.render.frame++,de===!0&&be.beginShadows();const oe=d.state.shadowsArray;De.render(oe,C,j),de===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();const ae=p.opaque,ee=p.transmissive;if(d.setupLights(),j.isArrayCamera){const Le=j.cameras;if(ee.length>0)for(let ze=0,Ye=Le.length;ze<Ye;ze++){const $e=Le[ze];pe(ae,ee,C,$e)}P&&V.render(C);for(let ze=0,Ye=Le.length;ze<Ye;ze++){const $e=Le[ze];z(p,C,$e,$e.viewport)}}else ee.length>0&&pe(ae,ee,C,j),P&&V.render(C),z(p,C,j);I!==null&&(w.updateMultisampleRenderTarget(I),w.updateRenderTargetMipmap(I)),C.isScene===!0&&C.onAfterRender(g,C,j),ke.resetDefaultState(),y=-1,M=null,b.pop(),b.length>0?(d=b[b.length-1],de===!0&&be.setGlobalState(g.clippingPlanes,d.state.camera)):d=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function $n(C,j,oe,ae){if(C.visible===!1)return;if(C.layers.test(j.layers)){if(C.isGroup)oe=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(j);else if(C.isLight)d.pushLight(C),C.castShadow&&d.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||te.intersectsSprite(C)){ae&&We.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Be);const ze=X.update(C),Ye=C.material;Ye.visible&&p.push(C,ze,Ye,oe,We.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||te.intersectsObject(C))){const ze=X.update(C),Ye=C.material;if(ae&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),We.copy(C.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),We.copy(ze.boundingSphere.center)),We.applyMatrix4(C.matrixWorld).applyMatrix4(Be)),Array.isArray(Ye)){const $e=ze.groups;for(let tt=0,st=$e.length;tt<st;tt++){const qe=$e[tt],ft=Ye[qe.materialIndex];ft&&ft.visible&&p.push(C,ze,ft,oe,We.z,qe)}}else Ye.visible&&p.push(C,ze,Ye,oe,We.z,null)}}const Le=C.children;for(let ze=0,Ye=Le.length;ze<Ye;ze++)$n(Le[ze],j,oe,ae)}function z(C,j,oe,ae){const ee=C.opaque,Le=C.transmissive,ze=C.transparent;d.setupLightsView(oe),de===!0&&be.setGlobalState(g.clippingPlanes,oe),ae&&ce.viewport(R.copy(ae)),ee.length>0&&me(ee,j,oe),Le.length>0&&me(Le,j,oe),ze.length>0&&me(ze,j,oe),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function pe(C,j,oe,ae){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ae.id]===void 0&&(d.state.transmissionRenderTarget[ae.id]=new Ks(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?Oo:Ki,minFilter:gs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));const Le=d.state.transmissionRenderTarget[ae.id],ze=ae.viewport||R;Le.setSize(ze.z,ze.w);const Ye=g.getRenderTarget();g.setRenderTarget(Le),g.getClearColor($),Z=g.getClearAlpha(),Z<1&&g.setClearColor(16777215,.5),g.clear(),P&&V.render(oe);const $e=g.toneMapping;g.toneMapping=xs;const tt=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),d.setupLightsView(ae),de===!0&&be.setGlobalState(g.clippingPlanes,ae),me(C,oe,ae),w.updateMultisampleRenderTarget(Le),w.updateRenderTargetMipmap(Le),se.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let qe=0,ft=j.length;qe<ft;qe++){const bt=j[qe],Et=bt.object,bn=bt.geometry,mt=bt.material,Ke=bt.group;if(mt.side===Jn&&Et.layers.test(ae.layers)){const wi=mt.side;mt.side=Pn,mt.needsUpdate=!0,Re(Et,oe,ae,bn,mt,Ke),mt.side=wi,mt.needsUpdate=!0,st=!0}}st===!0&&(w.updateMultisampleRenderTarget(Le),w.updateRenderTargetMipmap(Le))}g.setRenderTarget(Ye),g.setClearColor($,Z),tt!==void 0&&(ae.viewport=tt),g.toneMapping=$e}function me(C,j,oe){const ae=j.isScene===!0?j.overrideMaterial:null;for(let ee=0,Le=C.length;ee<Le;ee++){const ze=C[ee],Ye=ze.object,$e=ze.geometry,tt=ae===null?ze.material:ae,st=ze.group;Ye.layers.test(oe.layers)&&Re(Ye,j,oe,$e,tt,st)}}function Re(C,j,oe,ae,ee,Le){C.onBeforeRender(g,j,oe,ae,ee,Le),C.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ee.onBeforeRender(g,j,oe,ae,C,Le),ee.transparent===!0&&ee.side===Jn&&ee.forceSinglePass===!1?(ee.side=Pn,ee.needsUpdate=!0,g.renderBufferDirect(oe,j,ae,ee,C,Le),ee.side=qi,ee.needsUpdate=!0,g.renderBufferDirect(oe,j,ae,ee,C,Le),ee.side=Jn):g.renderBufferDirect(oe,j,ae,ee,C,Le),C.onAfterRender(g,j,oe,ae,ee,Le)}function Ie(C,j,oe){j.isScene!==!0&&(j=Se);const ae=le.get(C),ee=d.state.lights,Le=d.state.shadowsArray,ze=ee.state.version,Ye=ye.getParameters(C,ee.state,Le,j,oe),$e=ye.getProgramCacheKey(Ye);let tt=ae.programs;ae.environment=C.isMeshStandardMaterial?j.environment:null,ae.fog=j.fog,ae.envMap=(C.isMeshStandardMaterial?L:S).get(C.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&C.envMap===null?j.environmentRotation:C.envMapRotation,tt===void 0&&(C.addEventListener("dispose",Qe),tt=new Map,ae.programs=tt);let st=tt.get($e);if(st!==void 0){if(ae.currentProgram===st&&ae.lightsStateVersion===ze)return Xe(C,Ye),st}else Ye.uniforms=ye.getUniforms(C),C.onBeforeCompile(Ye,g),st=ye.acquireProgram(Ye,$e),tt.set($e,st),ae.uniforms=Ye.uniforms;const qe=ae.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(qe.clippingPlanes=be.uniform),Xe(C,Ye),ae.needsLights=$t(C),ae.lightsStateVersion=ze,ae.needsLights&&(qe.ambientLightColor.value=ee.state.ambient,qe.lightProbe.value=ee.state.probe,qe.directionalLights.value=ee.state.directional,qe.directionalLightShadows.value=ee.state.directionalShadow,qe.spotLights.value=ee.state.spot,qe.spotLightShadows.value=ee.state.spotShadow,qe.rectAreaLights.value=ee.state.rectArea,qe.ltc_1.value=ee.state.rectAreaLTC1,qe.ltc_2.value=ee.state.rectAreaLTC2,qe.pointLights.value=ee.state.point,qe.pointLightShadows.value=ee.state.pointShadow,qe.hemisphereLights.value=ee.state.hemi,qe.directionalShadowMap.value=ee.state.directionalShadowMap,qe.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,qe.spotShadowMap.value=ee.state.spotShadowMap,qe.spotLightMatrix.value=ee.state.spotLightMatrix,qe.spotLightMap.value=ee.state.spotLightMap,qe.pointShadowMap.value=ee.state.pointShadowMap,qe.pointShadowMatrix.value=ee.state.pointShadowMatrix),ae.currentProgram=st,ae.uniformsList=null,st}function Ve(C){if(C.uniformsList===null){const j=C.currentProgram.getUniforms();C.uniformsList=Ia.seqWithValue(j.seq,C.uniforms)}return C.uniformsList}function Xe(C,j){const oe=le.get(C);oe.outputColorSpace=j.outputColorSpace,oe.batching=j.batching,oe.batchingColor=j.batchingColor,oe.instancing=j.instancing,oe.instancingColor=j.instancingColor,oe.instancingMorph=j.instancingMorph,oe.skinning=j.skinning,oe.morphTargets=j.morphTargets,oe.morphNormals=j.morphNormals,oe.morphColors=j.morphColors,oe.morphTargetsCount=j.morphTargetsCount,oe.numClippingPlanes=j.numClippingPlanes,oe.numIntersection=j.numClipIntersection,oe.vertexAlphas=j.vertexAlphas,oe.vertexTangents=j.vertexTangents,oe.toneMapping=j.toneMapping}function et(C,j,oe,ae,ee){j.isScene!==!0&&(j=Se),w.resetTextureUnits();const Le=j.fog,ze=ae.isMeshStandardMaterial?j.environment:null,Ye=I===null?g.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Yr,$e=(ae.isMeshStandardMaterial?L:S).get(ae.envMap||ze),tt=ae.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,st=!!oe.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),qe=!!oe.morphAttributes.position,ft=!!oe.morphAttributes.normal,bt=!!oe.morphAttributes.color;let Et=xs;ae.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Et=g.toneMapping);const bn=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,mt=bn!==void 0?bn.length:0,Ke=le.get(ae),wi=d.state.lights;if(de===!0&&(Me===!0||C!==M)){const Hn=C===M&&ae.id===y;be.setState(ae,C,Hn)}let gt=!1;ae.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==wi.state.version||Ke.outputColorSpace!==Ye||ee.isBatchedMesh&&Ke.batching===!1||!ee.isBatchedMesh&&Ke.batching===!0||ee.isBatchedMesh&&Ke.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&Ke.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&Ke.instancing===!1||!ee.isInstancedMesh&&Ke.instancing===!0||ee.isSkinnedMesh&&Ke.skinning===!1||!ee.isSkinnedMesh&&Ke.skinning===!0||ee.isInstancedMesh&&Ke.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Ke.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Ke.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Ke.instancingMorph===!1&&ee.morphTexture!==null||Ke.envMap!==$e||ae.fog===!0&&Ke.fog!==Le||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==be.numPlanes||Ke.numIntersection!==be.numIntersection)||Ke.vertexAlphas!==tt||Ke.vertexTangents!==st||Ke.morphTargets!==qe||Ke.morphNormals!==ft||Ke.morphColors!==bt||Ke.toneMapping!==Et||Ke.morphTargetsCount!==mt)&&(gt=!0):(gt=!0,Ke.__version=ae.version);let qn=Ke.currentProgram;gt===!0&&(qn=Ie(ae,j,ee));let nr=!1,In=!1,Kr=!1;const Tt=qn.getUniforms(),fi=Ke.uniforms;if(ce.useProgram(qn.program)&&(nr=!0,In=!0,Kr=!0),ae.id!==y&&(y=ae.id,In=!0),nr||M!==C){ce.buffers.depth.getReversed()?(_e.copy(C.projectionMatrix),v_(_e),__(_e),Tt.setValue(A,"projectionMatrix",_e)):Tt.setValue(A,"projectionMatrix",C.projectionMatrix),Tt.setValue(A,"viewMatrix",C.matrixWorldInverse);const ts=Tt.map.cameraPosition;ts!==void 0&&ts.setValue(A,Ge.setFromMatrixPosition(C.matrixWorld)),re.logarithmicDepthBuffer&&Tt.setValue(A,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Tt.setValue(A,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,In=!0,Kr=!0)}if(ee.isSkinnedMesh){Tt.setOptional(A,ee,"bindMatrix"),Tt.setOptional(A,ee,"bindMatrixInverse");const Hn=ee.skeleton;Hn&&(Hn.boneTexture===null&&Hn.computeBoneTexture(),Tt.setValue(A,"boneTexture",Hn.boneTexture,w))}ee.isBatchedMesh&&(Tt.setOptional(A,ee,"batchingTexture"),Tt.setValue(A,"batchingTexture",ee._matricesTexture,w),Tt.setOptional(A,ee,"batchingIdTexture"),Tt.setValue(A,"batchingIdTexture",ee._indirectTexture,w),Tt.setOptional(A,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Tt.setValue(A,"batchingColorTexture",ee._colorsTexture,w));const jr=oe.morphAttributes;if((jr.position!==void 0||jr.normal!==void 0||jr.color!==void 0)&&W.update(ee,oe,qn),(In||Ke.receiveShadow!==ee.receiveShadow)&&(Ke.receiveShadow=ee.receiveShadow,Tt.setValue(A,"receiveShadow",ee.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(fi.envMap.value=$e,fi.flipEnvMap.value=$e.isCubeTexture&&$e.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&j.environment!==null&&(fi.envMapIntensity.value=j.environmentIntensity),In&&(Tt.setValue(A,"toneMappingExposure",g.toneMappingExposure),Ke.needsLights&&Jt(fi,Kr),Le&&ae.fog===!0&&ve.refreshFogUniforms(fi,Le),ve.refreshMaterialUniforms(fi,ae,H,Q,d.state.transmissionRenderTarget[C.id]),Ia.upload(A,Ve(Ke),fi,w)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Ia.upload(A,Ve(Ke),fi,w),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Tt.setValue(A,"center",ee.center),Tt.setValue(A,"modelViewMatrix",ee.modelViewMatrix),Tt.setValue(A,"normalMatrix",ee.normalMatrix),Tt.setValue(A,"modelMatrix",ee.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){const Hn=ae.uniformsGroups;for(let ts=0,ns=Hn.length;ts<ns;ts++){const of=Hn[ts];G.update(of,qn),G.bind(of,qn)}}return qn}function Jt(C,j){C.ambientLightColor.needsUpdate=j,C.lightProbe.needsUpdate=j,C.directionalLights.needsUpdate=j,C.directionalLightShadows.needsUpdate=j,C.pointLights.needsUpdate=j,C.pointLightShadows.needsUpdate=j,C.spotLights.needsUpdate=j,C.spotLightShadows.needsUpdate=j,C.rectAreaLights.needsUpdate=j,C.hemisphereLights.needsUpdate=j}function $t(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(C,j,oe){le.get(C.texture).__webglTexture=j,le.get(C.depthTexture).__webglTexture=oe;const ae=le.get(C);ae.__hasExternalTextures=!0,ae.__autoAllocateDepthBuffer=oe===void 0,ae.__autoAllocateDepthBuffer||se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,j){const oe=le.get(C);oe.__webglFramebuffer=j,oe.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(C,j=0,oe=0){I=C,T=j,E=oe;let ae=!0,ee=null,Le=!1,ze=!1;if(C){const $e=le.get(C);if($e.__useDefaultFramebuffer!==void 0)ce.bindFramebuffer(A.FRAMEBUFFER,null),ae=!1;else if($e.__webglFramebuffer===void 0)w.setupRenderTarget(C);else if($e.__hasExternalTextures)w.rebindTextures(C,le.get(C.texture).__webglTexture,le.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const qe=C.depthTexture;if($e.__boundDepthTexture!==qe){if(qe!==null&&le.has(qe)&&(C.width!==qe.image.width||C.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(C)}}const tt=C.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(ze=!0);const st=le.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(st[j])?ee=st[j][oe]:ee=st[j],Le=!0):C.samples>0&&w.useMultisampledRTT(C)===!1?ee=le.get(C).__webglMultisampledFramebuffer:Array.isArray(st)?ee=st[oe]:ee=st,R.copy(C.viewport),F.copy(C.scissor),O=C.scissorTest}else R.copy(J).multiplyScalar(H).floor(),F.copy(Y).multiplyScalar(H).floor(),O=fe;if(ce.bindFramebuffer(A.FRAMEBUFFER,ee)&&ae&&ce.drawBuffers(C,ee),ce.viewport(R),ce.scissor(F),ce.setScissorTest(O),Le){const $e=le.get(C.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+j,$e.__webglTexture,oe)}else if(ze){const $e=le.get(C.texture),tt=j||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,$e.__webglTexture,oe||0,tt)}y=-1},this.readRenderTargetPixels=function(C,j,oe,ae,ee,Le,ze){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=le.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ze!==void 0&&(Ye=Ye[ze]),Ye){ce.bindFramebuffer(A.FRAMEBUFFER,Ye);try{const $e=C.texture,tt=$e.format,st=$e.type;if(!re.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=C.width-ae&&oe>=0&&oe<=C.height-ee&&A.readPixels(j,oe,ae,ee,Ce.convert(tt),Ce.convert(st),Le)}finally{const $e=I!==null?le.get(I).__webglFramebuffer:null;ce.bindFramebuffer(A.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(C,j,oe,ae,ee,Le,ze){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=le.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ze!==void 0&&(Ye=Ye[ze]),Ye){const $e=C.texture,tt=$e.format,st=$e.type;if(!re.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=C.width-ae&&oe>=0&&oe<=C.height-ee){ce.bindFramebuffer(A.FRAMEBUFFER,Ye);const qe=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,qe),A.bufferData(A.PIXEL_PACK_BUFFER,Le.byteLength,A.STREAM_READ),A.readPixels(j,oe,ae,ee,Ce.convert(tt),Ce.convert(st),0);const ft=I!==null?le.get(I).__webglFramebuffer:null;ce.bindFramebuffer(A.FRAMEBUFFER,ft);const bt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await g_(A,bt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,qe),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,Le),A.deleteBuffer(qe),A.deleteSync(bt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,j=null,oe=0){C.isTexture!==!0&&(co("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,C=arguments[1]);const ae=Math.pow(2,-oe),ee=Math.floor(C.image.width*ae),Le=Math.floor(C.image.height*ae),ze=j!==null?j.x:0,Ye=j!==null?j.y:0;w.setTexture2D(C,0),A.copyTexSubImage2D(A.TEXTURE_2D,oe,0,0,ze,Ye,ee,Le),ce.unbindTexture()},this.copyTextureToTexture=function(C,j,oe=null,ae=null,ee=0){C.isTexture!==!0&&(co("WebGLRenderer: copyTextureToTexture function signature has changed."),ae=arguments[0]||null,C=arguments[1],j=arguments[2],ee=arguments[3]||0,oe=null);let Le,ze,Ye,$e,tt,st,qe,ft,bt;const Et=C.isCompressedTexture?C.mipmaps[ee]:C.image;oe!==null?(Le=oe.max.x-oe.min.x,ze=oe.max.y-oe.min.y,Ye=oe.isBox3?oe.max.z-oe.min.z:1,$e=oe.min.x,tt=oe.min.y,st=oe.isBox3?oe.min.z:0):(Le=Et.width,ze=Et.height,Ye=Et.depth||1,$e=0,tt=0,st=0),ae!==null?(qe=ae.x,ft=ae.y,bt=ae.z):(qe=0,ft=0,bt=0);const bn=Ce.convert(j.format),mt=Ce.convert(j.type);let Ke;j.isData3DTexture?(w.setTexture3D(j,0),Ke=A.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(w.setTexture2DArray(j,0),Ke=A.TEXTURE_2D_ARRAY):(w.setTexture2D(j,0),Ke=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,j.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,j.unpackAlignment);const wi=A.getParameter(A.UNPACK_ROW_LENGTH),gt=A.getParameter(A.UNPACK_IMAGE_HEIGHT),qn=A.getParameter(A.UNPACK_SKIP_PIXELS),nr=A.getParameter(A.UNPACK_SKIP_ROWS),In=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Et.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Et.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,$e),A.pixelStorei(A.UNPACK_SKIP_ROWS,tt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,st);const Kr=C.isDataArrayTexture||C.isData3DTexture,Tt=j.isDataArrayTexture||j.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const fi=le.get(C),jr=le.get(j),Hn=le.get(fi.__renderTarget),ts=le.get(jr.__renderTarget);ce.bindFramebuffer(A.READ_FRAMEBUFFER,Hn.__webglFramebuffer),ce.bindFramebuffer(A.DRAW_FRAMEBUFFER,ts.__webglFramebuffer);for(let ns=0;ns<Ye;ns++)Kr&&A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,le.get(C).__webglTexture,ee,st+ns),C.isDepthTexture?(Tt&&A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,le.get(j).__webglTexture,ee,bt+ns),A.blitFramebuffer($e,tt,Le,ze,qe,ft,Le,ze,A.DEPTH_BUFFER_BIT,A.NEAREST)):Tt?A.copyTexSubImage3D(Ke,ee,qe,ft,bt+ns,$e,tt,Le,ze):A.copyTexSubImage2D(Ke,ee,qe,ft,bt+ns,$e,tt,Le,ze);ce.bindFramebuffer(A.READ_FRAMEBUFFER,null),ce.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Tt?C.isDataTexture||C.isData3DTexture?A.texSubImage3D(Ke,ee,qe,ft,bt,Le,ze,Ye,bn,mt,Et.data):j.isCompressedArrayTexture?A.compressedTexSubImage3D(Ke,ee,qe,ft,bt,Le,ze,Ye,bn,Et.data):A.texSubImage3D(Ke,ee,qe,ft,bt,Le,ze,Ye,bn,mt,Et):C.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,ee,qe,ft,Le,ze,bn,mt,Et.data):C.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,ee,qe,ft,Et.width,Et.height,bn,Et.data):A.texSubImage2D(A.TEXTURE_2D,ee,qe,ft,Le,ze,bn,mt,Et);A.pixelStorei(A.UNPACK_ROW_LENGTH,wi),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,gt),A.pixelStorei(A.UNPACK_SKIP_PIXELS,qn),A.pixelStorei(A.UNPACK_SKIP_ROWS,nr),A.pixelStorei(A.UNPACK_SKIP_IMAGES,In),ee===0&&j.generateMipmaps&&A.generateMipmap(Ke),ce.unbindTexture()},this.copyTextureToTexture3D=function(C,j,oe=null,ae=null,ee=0){return C.isTexture!==!0&&(co("WebGLRenderer: copyTextureToTexture3D function signature has changed."),oe=arguments[0]||null,ae=arguments[1]||null,C=arguments[2],j=arguments[3],ee=arguments[4]||0),co('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,j,oe,ae,ee)},this.initRenderTarget=function(C){le.get(C).__webglFramebuffer===void 0&&w.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?w.setTextureCube(C,0):C.isData3DTexture?w.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?w.setTexture2DArray(C,0):w.setTexture2D(C,0),ce.unbindTexture()},this.resetState=function(){T=0,E=0,I=null,ce.reset(),ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}}class er extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ji,this.environmentIntensity=1,this.environmentRotation=new ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class om extends ko{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ya=new ne,$a=new ne,Yh=new Dt,ro=new vl,ha=new gl,rc=new ne,$h=new ne;class Ab extends Dn{constructor(e=new Qi,t=new om){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Ya.fromBufferAttribute(t,s-1),$a.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ya.distanceTo($a);e.setAttribute("lineDistance",new Wi(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ha.copy(i.boundingSphere),ha.applyMatrix4(s),ha.radius+=r,e.ray.intersectsSphere(ha)===!1)return;Yh.copy(s).invert(),ro.copy(e.ray).applyMatrix4(Yh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const m=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let v=m,p=_-1;v<p;v+=c){const d=u.getX(v),x=u.getX(v+1),b=da(this,e,ro,l,d,x);b&&t.push(b)}if(this.isLineLoop){const v=u.getX(_-1),p=u.getX(m),d=da(this,e,ro,l,v,p);d&&t.push(d)}}else{const m=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let v=m,p=_-1;v<p;v+=c){const d=da(this,e,ro,l,v,v+1);d&&t.push(d)}if(this.isLineLoop){const v=da(this,e,ro,l,_-1,m);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function da(n,e,t,i,s,r){const o=n.geometry.attributes.position;if(Ya.fromBufferAttribute(o,s),$a.fromBufferAttribute(o,r),t.distanceSqToSegment(Ya,$a,rc,$h)>i)return;rc.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(rc);if(!(l<e.near||l>e.far))return{distance:l,point:$h.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}class Cb extends Ab{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class ys extends Mn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}const qh=new Dt;class Rb{constructor(e,t,i=0,s=1/0){this.ray=new vl(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Ku,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return qh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qh),this}intersectObject(e,t=!0,i=[]){return _u(e,this,i,t),i.sort(Kh),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)_u(e[s],this,i,t);return i.sort(Kh),i}}function Kh(n,e){return n.distance-e.distance}function _u(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)_u(r[o],e,t,!0)}}class jh{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(fn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Pb extends Zs{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hu);const Vr={none:{bg:"rgba(0,0,0,0)",headerBg:"rgba(18,18,42,0.65)",text:"#e8f2ff",textHeader:"#6a90b8",border:"#2a3a50",accent:"#40a0f0",rowAlt:"rgba(255,255,255,0.018)"},phosphor:{bg:"#060d06",headerBg:"#030703",text:"#33ff33",textHeader:"#00cc00",border:"#0a250a",accent:"#80ff80",rowAlt:"rgba(51,255,51,0.025)"},amber:{bg:"#0a0700",headerBg:"#060400",text:"#ffb000",textHeader:"#ffd000",border:"#2a1500",accent:"#ffd060",rowAlt:"rgba(255,176,0,0.025)"},paper:{bg:"rgba(0,0,0,0)",headerBg:"rgba(255,255,255,0.65)",text:"#222222",textHeader:"#158cba",border:"#bfc8d4",accent:"#158cba",rowAlt:"rgba(21,140,186,0.04)"}},Kt=30,xu=12,Db=10,Ua=14,am=5;function qa(){return`${xu}px system-ui, -apple-system, sans-serif`}function lm(n,e,t){const i=String(e??"");if(!i)return[""];const s=i.split(/\s+/).filter(Boolean);if(s.length===0)return[""];const r=[];let o="";for(const a of s){const l=o?o+" "+a:a;!o||n.measureText(l).width<=t?o=l:(r.push(o),o=a)}return o&&r.push(o),r.length?r:[""]}function Lb(n,e){return Math.max(e,n*Ua+am*2)}function Zu(n,e){const t=new Array(e+1);t[0]=0;for(let i=0;i<e;i++)t[i+1]=t[i]+(n[i]??0);return t}function Ka(n,e){if(e<=0)return 0;let t=0,i=n.length-1;for(;t<i;){const s=t+i+1>>1;n[s]<=e?t=s:i=s-1}return t}const cm=28;function Ib(n,e){if(typeof e=="function")return e(n);const t=n.filter(s=>s!=null&&s!=="");if(e==="count")return t.length;const i=t.map(s=>Number(s)).filter(s=>!Number.isNaN(s));if(i.length===0)return null;switch(e){case"sum":return i.reduce((s,r)=>s+r,0);case"avg":return i.reduce((s,r)=>s+r,0)/i.length;case"min":return Math.min(...i);case"max":return Math.max(...i)}}function Ub(n,e){const t=n.getContext("2d");if(!t)return;const i=e.dpr&&e.dpr>0?e.dpr:1;t.setTransform(i,0,0,i,0,0);const s=n.width/i,r=n.height/i,o=Vr[e.theme]??Vr.none,{cols:a,rows:l,pinnedRows:c,rowHeight:u,scrollY:f,scrollX:h,glow:m}=e;t.clearRect(0,0,s,r),t.fillStyle=o.bg,t.fillRect(0,0,s,r),t.save(),t.beginPath(),t.rect(0,0,s,r),t.clip();const _=c.length*u,v=e.aggregateRow?cm:0,p=r-Kt-_-v;t.fillStyle=o.headerBg,t.fillRect(0,0,s,Kt),t.textBaseline="middle",t.textAlign="left";let d=-h;for(let B=0;B<a.length;B++){const J=a[B];if(d+J.width<=0){d+=J.width;continue}if(d>=s)break;const Y=!!e.colFilters[J.colId],fe=e.sorts.findIndex(Me=>Me.colId===J.colId),te=fe>=0,de=(J.colDef.headerName??J.colId).toUpperCase();if(t.save(),t.beginPath(),t.rect(d,0,J.width,Kt),t.clip(),t.font=`bold ${Db}px system-ui, -apple-system, sans-serif`,t.fillStyle=Y?o.accent:o.textHeader,m?(t.shadowColor=o.textHeader,t.shadowBlur=10,t.fillText(de,d+8,Kt/2),t.shadowBlur=4,t.fillText(de,d+8,Kt/2),t.shadowBlur=0):t.fillText(de,d+8,Kt/2),te){const Me=t.measureText(de).width;t.font="8px system-ui, -apple-system, sans-serif",t.fillStyle=o.accent;const _e=e.sorts[fe].dir==="asc"?"▲":"▼";t.fillText(e.sorts.length>1?`${_e}${fe+1}`:_e,d+8+Me+4,Kt/2)}J.colDef.filter&&(t.font="13px system-ui, -apple-system, sans-serif",t.fillStyle=Y?o.accent:o.textHeader,t.globalAlpha=Y?1:.38,t.fillText("⌕",d+J.width-20,Kt/2),t.globalAlpha=1),t.restore(),t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(d+J.width-.5,0),t.lineTo(d+J.width-.5,Kt),t.stroke(),d+=J.width}t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(0,Kt-.5),t.lineTo(s,Kt-.5),t.stroke(),t.save(),t.beginPath(),t.rect(0,Kt,s,p),t.clip();const x=e.rowHeights&&e.rowHeights.length===l.length?e.rowHeights:null,b=x?Zu(x,l.length):null,g=B=>b?b[B]:B*u,D=B=>x?x[B]:u,T=b?Ka(b,f):Math.max(0,Math.floor(f/u));let E;if(b)for(E=T;E<l.length&&g(E)<f+p;)E++;else E=Math.min(l.length,Math.ceil((f+p)/u));const I=e.selectionAnchorRow??e.selectedRow,y=e.selectionAnchorCol??e.selectedCol,M=e.selectedRow>=0&&I>=0?Math.min(e.selectedRow,I):-1,R=e.selectedRow>=0&&I>=0?Math.max(e.selectedRow,I):-1,F=e.selectedCol>=0&&y>=0?Math.min(e.selectedCol,y):-1,O=e.selectedCol>=0&&y>=0?Math.max(e.selectedCol,y):-1,$=R>M||O>F;let Z=Number.POSITIVE_INFINITY,q=Number.NEGATIVE_INFINITY,Q=Number.POSITIVE_INFINITY,H=Number.NEGATIVE_INFINITY;const ie=(B,J,Y,fe)=>{m?(t.shadowColor=fe,t.shadowBlur=12,t.fillText(B,J,Y),t.shadowBlur=6,t.fillText(B,J,Y),t.shadowBlur=2,t.fillText(B,J,Y),t.shadowBlur=0):t.fillText(B,J,Y)};for(let B=T;B<E;B++){const J=l[B],Y=D(B),fe=Kt+g(B)-f;B%2===1&&(t.fillStyle=o.rowAlt,t.fillRect(0,fe,s,Y));const te=B>=M&&B<=R;B===e.hoveredRow&&!te&&(t.fillStyle="rgba(255,255,255,0.045)",t.fillRect(0,fe,s,Y)),te&&!$&&(t.fillStyle=oc(o.accent,.1),t.fillRect(0,fe,s,Y)),t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(0,fe+Y-.5),t.lineTo(s,fe+Y-.5),t.stroke();let de=-h;for(let Me=0;Me<a.length;Me++){const _e=a[Me];if(de+_e.width<=0){de+=_e.width;continue}if(de>=s)break;const Be=te&&Me>=F&&Me<=O;Be&&$&&(t.fillStyle=oc(o.accent,.14),t.fillRect(de,fe,_e.width,Y)),Be&&(de<Z&&(Z=de),de+_e.width>q&&(q=de+_e.width),fe<Q&&(Q=fe),fe+Y>H&&(H=fe+Y));const Ge=e.getCellStyle(_e,J),We=Ge.color??o.text,Se=Ge.textAlign??"left",P=e.formatCell(_e,J);if(t.save(),t.beginPath(),t.rect(de+1,fe,_e.width-2,Y),t.clip(),t.font=qa(),t.fillStyle=We,t.textBaseline="middle",_e.colDef.wrap){t.textAlign="left";const N=lm(t,P,Math.max(20,_e.width-16));let A=fe+am+Ua/2;for(const he of N){if(A-Ua/2>=fe+Y)break;ie(he,de+8,A,We),A+=Ua}}else{const N=Se==="right"?de+_e.width-8:de+8;t.textAlign=Se==="right"?"right":"left",ie(P,N,fe+Y/2,We)}t.restore(),B===e.selectedRow&&Me===e.selectedCol&&(t.strokeStyle=o.accent,t.lineWidth=2,t.strokeRect(de+1.5,fe+1.5,_e.width-3,Y-3)),t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(de+_e.width-.5,fe),t.lineTo(de+_e.width-.5,fe+Y),t.stroke(),de+=_e.width}}if($&&Z<q&&Q<H&&(t.strokeStyle=o.accent,t.lineWidth=2,t.strokeRect(Z+.5,Q+.5,q-Z-1,H-Q-1)),t.restore(),c.length>0){const B=r-_-v;t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(0,B-.5),t.lineTo(s,B-.5),t.stroke();for(let J=0;J<c.length;J++){const Y=c[J],fe=B+J*u;t.fillStyle="rgba(0,0,0,0.35)",t.fillRect(0,fe,s,u);let te=-h;for(let de=0;de<a.length;de++){const Me=a[de];if(te+Me.width<=0){te+=Me.width;continue}if(te>=s)break;const _e=e.getCellStyle(Me,Y),Be=_e.color??o.text,Ge=_e.textAlign??"left",We=e.formatCell(Me,Y);t.save(),t.beginPath(),t.rect(te+1,fe,Me.width-2,u),t.clip(),t.font=`bold ${xu}px system-ui, -apple-system, sans-serif`,t.fillStyle=Be,t.textBaseline="middle",Ge==="right"?(t.textAlign="right",t.fillText(We,te+Me.width-8,fe+u/2)):(t.textAlign="left",t.fillText(We,te+8,fe+u/2)),t.restore(),t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(te+Me.width-.5,fe),t.lineTo(te+Me.width-.5,fe+u),t.stroke(),te+=Me.width}t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(0,fe+u-.5),t.lineTo(s,fe+u-.5),t.stroke()}}if(e.aggregateRow){const B=r-v;t.fillStyle=oc(o.accent,.1),t.fillRect(0,B,s,v),t.strokeStyle=o.accent,t.lineWidth=1.5,t.beginPath(),t.moveTo(0,B-.5),t.lineTo(s,B-.5),t.stroke();let J=-h;for(let Y=0;Y<a.length;Y++){const fe=a[Y];if(J+fe.width<=0){J+=fe.width;continue}if(J>=s)break;const de=e.getCellStyle(fe,e.aggregateRow).textAlign??"left",Me=e.aggregateRow[fe.colId]??"";t.save(),t.beginPath(),t.rect(J+1,B,fe.width-2,v),t.clip(),t.font=`bold ${xu}px system-ui, -apple-system, sans-serif`,t.fillStyle=o.accent,t.textBaseline="middle",m&&(t.shadowColor=o.accent,t.shadowBlur=8),de==="right"?(t.textAlign="right",t.fillText(Me,J+fe.width-8,B+v/2)):(t.textAlign="left",t.fillText(Me,J+8,B+v/2)),t.shadowBlur=0,t.restore(),t.strokeStyle=o.border,t.lineWidth=1,t.beginPath(),t.moveTo(J+fe.width-.5,B),t.lineTo(J+fe.width-.5,B+v),t.stroke(),J+=fe.width}}t.restore()}function oc(n,e){if(n.startsWith("rgba")||n.startsWith("rgb"))return n.replace(/[\d.]+\)$/,`${e})`);const t=parseInt(n.slice(1,3),16),i=parseInt(n.slice(3,5),16),s=parseInt(n.slice(5,7),16);return`rgba(${t},${i},${s},${e})`}const pa=190,ac=34;function Fb(n,e,t){const i=Math.max(4,Math.min(e,n-pa-4)),s=Kt+6,r=t?26:0;return{box:{x:i,y:s,w:pa,h:ac},input:{x:i+9,y:s+5,w:pa-18-r,h:ac-10},clear:t?{x:i+pa-28,y:s,w:28,h:ac}:null}}const lc=(n,e,t,i=0)=>n>=t.x-i&&n<=t.x+t.w+i&&e>=t.y&&e<=t.y+t.h;function ma(n,e,t,i=1){return t.clear&&lc(n,e,t.clear,4*(i-1))?"clear":lc(n,e,t.input)?"input":lc(n,e,t.box)?"inside":"outside"}function Nb(n,e,t,i,s){const{box:r,input:o,clear:a}=e;n.save(),n.fillStyle="rgba(8,12,22,0.94)",n.strokeStyle=s.accent,n.lineWidth=1,n.beginPath(),n.roundRect(r.x+.5,r.y+.5,r.w-1,r.h-1,4),n.fill(),n.stroke(),n.fillStyle="rgba(255,255,255,0.05)",n.beginPath(),n.roundRect(o.x,o.y,o.w,o.h,3),n.fill(),n.beginPath(),n.rect(o.x,o.y,o.w,o.h),n.clip(),n.font=qa(),n.textBaseline="middle";const l=o.y+o.h/2+1,c=5;if(t){n.fillStyle=s.text;const u=n.measureText(t).width,f=u>o.w-2*c-2?o.x+o.w-c-2-u:o.x+c;n.fillText(t,f,l),i&&(n.fillStyle=s.accent,n.fillRect(Math.min(f+u+1,o.x+o.w-c),o.y+4,1.5,o.h-8))}else n.fillStyle=s.textHeader,n.fillText("Filter…",o.x+c,l),i&&(n.fillStyle=s.accent,n.fillRect(o.x+c,o.y+4,1.5,o.h-8));n.restore(),a&&(n.save(),n.font=qa(),n.textBaseline="middle",n.textAlign="center",n.fillStyle=s.textHeader,n.fillText("✕",a.x+a.w/2,a.y+a.h/2+1),n.restore())}function Ob(n,e,t){const i=n-.5,s=e-.5,r=Math.abs(t),o=(i*i+s*s)*r;if(t<0){const c=.5*r,f=1/(1-2*(.5*(1+c)*c)),h=(i+i*(1+o)*o*-1)*f,m=(s+s*(1+o)*o*-1)*f;return[.5+h,.5+m]}const a=i*(1+o)*o,l=s*(1+o)*o;return[n+a,e+l]}function um(n,e,t,i,s,r=t,o=i){const a=n/t,l=1-e/i,[c,u]=Ob(a,l,s);return c<0||c>1||u<0||u>1?[-1,-1]:[c*r,(1-u)*o]}function cc(n,e){let t=0;for(let i=0;i<n;i++)t+=e[i].width;return t}function Bb(n,e,t,i=1){return n>=e+t-24*i&&n<e+t}function Zh(n,e,t,i=1){const s=e+t;return n>=s-6*i&&n<=s+1*i}function kb(n,e,t,i,s,r,o,a,l,c=!1,u){const f=n+l;let h=-1,m=0;for(let x=0;x<t.length;x++){if(f>=m&&f<m+t[x].width){h=x;break}m+=t[x].width}if(e<Kt)return{area:"header",colIdx:h,rowIdx:-1};const _=c?cm:0;if(_>0&&e>=o-_)return{area:"agg",colIdx:h,rowIdx:-1};const v=a*s;if(v>0&&e>=o-v-_){const x=Math.floor((e-(o-v-_))/s);return{area:"pinned",colIdx:h,rowIdx:x}}const p=e-Kt+r,d=u&&u.length===i?Ka(Zu(u,i),p):Math.floor(p/s);return d>=0&&d<i?{area:"body",colIdx:h,rowIdx:d}:{area:"none",colIdx:-1,rowIdx:-1}}function js(n){return n/45*.55}function fm(n){const e=Math.abs(js(n));if(e===0)return 1;if(n<0){const i=.5*e;return 1/(1-2*(.5*(1+i)*i))}const t=.25*e;return 1+2*(.5*(1+t)*t)}const zb=500,hm=zb/2,yu=1.6,dm=`
  uniform vec2  uMouseUV;    // mouse position in UV space; (-999,-999) = lens off
  uniform float uLensR;      // lens radius in aspect-corrected units (0 = disabled)
  uniform float uLensZoom;   // lens magnification factor (~1.6)
  uniform vec3  uLensTint;   // ring tint (phosphor accent)
  uniform float uAspect;     // canvas W / H — needed to draw a circular lens
`,pm=`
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
`,mm=`
    // Lens ring — visually masks the magnification seam at the rim.
    if (uLensR > 0.0) {
      vec2  rd       = (vUv - uMouseUV) * vec2(uAspect, 1.0);
      float ringDist = abs(length(rd) - uLensR);
      float ring     = 1.0 - smoothstep(0.002, 0.012, ringDist);
      color.rgb     += uLensTint * ring * 0.32;
    }
`;function gm(){return{uMouseUV:{value:new at(-999,-999)},uLensR:{value:0},uLensZoom:{value:yu},uLensTint:{value:new ht(7268263)},uAspect:{value:1}}}const jt={x:-999,y:-999};function vm(n,e,t,i,s){const r=e&&t.x!==-999;n.uniforms.uMouseUV.value.set(t.x,t.y),n.uniforms.uLensR.value=r&&s>0?hm/s:0,n.uniforms.uAspect.value=s>0?i/s:1}function Ho(n,e){const t=e.getBoundingClientRect();return{x:(n.clientX-t.left)/t.width,y:1-(n.clientY-t.top)/t.height}}const Hb=`
  varying vec2 vUv;
  void main() {
    vUv         = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,Vb=`
  varying vec2 vUv;
  void main() {
    vUv         = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Gb=`
  uniform sampler2D uTex;
  uniform float     uStrength;
  uniform float     uScanlines;
  uniform float     uVignette;
  ${dm}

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

  ${pm}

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
    ${mm}
    gl_FragColor = color;
  }
`;function Wb(n,e,t){const i=n-.5,s=e-.5,r=Math.abs(t),o=(i*i+s*s)*r,a=(1+o)*o*Math.sign(t);let l=i+i*a,c=s+s*a;if(t<0){const u=.5*r,f=.5*(1+u)*u;l/=1-2*f,c/=1-2*f}return{x:.5+l,y:.5+c}}function Xb(n,e,t,i,s,r){if(!i||t.x===jt.x||r<=0)return{x:n,y:e};const o=s/r,a=hm/r,l=(n-t.x)*o,c=e-t.y,u=Math.hypot(l,c);if(u>=a)return{x:n,y:e};const f=u/a,h=Math.min(Math.max((f-.88)/(1-.88),0),1),m=h*h*(3-2*h),_=yu+(1-yu)*m;return{x:t.x+l/_/o,y:t.y+c/_}}class es{constructor(e){Fe(this,"canvas");Fe(this,"material");Fe(this,"mode");Fe(this,"dpr",1);Fe(this,"logicalW",0);Fe(this,"logicalH",0);Fe(this,"screenW",0);Fe(this,"screenH",0);Fe(this,"texture");Fe(this,"painter");Fe(this,"maxDpr");Fe(this,"look",{curvature:0,scanlines:!0,vignette:!0,magnify:!1});Fe(this,"mouse",{x:jt.x,y:jt.y});Fe(this,"anisotropy",1);this.painter=e.paint,this.mode=e.mode??"screen",this.maxDpr=e.maxDpr??2,this.canvas=document.createElement("canvas"),this.texture=this.makeTexture(),this.material=new Yn({uniforms:{uTex:{value:this.texture},uStrength:{value:0},uScanlines:{value:1},uVignette:{value:1},...gm()},vertexShader:this.mode==="world"?Vb:Hb,fragmentShader:Gb,transparent:!0,side:this.mode==="world"?Jn:qi})}setAnisotropy(e){this.anisotropy=Math.max(1,e),this.texture.anisotropy=this.anisotropy,this.texture.needsUpdate=!0}makeTexture(){const e=new ys(this.canvas);return e.magFilter=Zt,this.mode==="world"?(e.generateMipmaps=!0,e.minFilter=gs,e.anisotropy=this.anisotropy):e.minFilter=Zt,e}resize(e,t,i=window.devicePixelRatio||1){if(!e||!t)return!1;const s=Math.min(i,this.maxDpr),r=Math.round(e*s),o=Math.round(t*s);return this.canvas.width===r&&this.canvas.height===o&&this.dpr===s?!1:(this.dpr=s,this.logicalW=e,this.logicalH=t,this.canvas.width=r,this.canvas.height=o,this.texture.dispose(),this.texture=this.makeTexture(),this.material.uniforms.uTex.value=this.texture,!0)}setLook(e){this.look={...this.look,...e}}setScreenSize(e,t){this.screenW=e,this.screenH=t}setLens(e){this.mouse.x=e?e.x:jt.x,this.mouse.y=e?e.y:jt.y}syncUniforms(){const e=this.material.uniforms;e.uStrength.value=js(this.look.curvature),e.uScanlines.value=this.look.scanlines?1:0,e.uVignette.value=this.look.vignette?1:0,vm(this.material,this.look.magnify,this.mouse,this.screenW||this.logicalW||this.canvas.width,this.screenH||this.logicalH||this.canvas.height)}paint(e){this.canvas.width&&(this.painter(this.canvas,{dpr:this.dpr,glow:e}),this.texture.needsUpdate=!0)}paintOnly(e){this.canvas.width&&this.painter(this.canvas,{dpr:this.dpr,glow:e})}contentPoint(e,t){const i=Xb(e,t,this.mouse,this.look.magnify,this.screenW||this.logicalW,this.screenH||this.logicalH),s=Wb(i.x,i.y,js(this.look.curvature));return s.x<0||s.x>1||s.y<0||s.y>1?null:{x:s.x*this.logicalW,y:(1-s.y)*this.logicalH}}dispose(){this.texture.dispose(),this.material.dispose()}}const Yb=600;function _m(n){const e=rl(!0);return e.run(()=>$b(n,e))}function $b(n,e){var zn,$n;const{emit:t,host:i}=n,s=Te(((zn=n.rowData)==null?void 0:zn.call(n))??[]),r=Te((($n=n.pinnedBottomRowData)==null?void 0:$n.call(n))??[]),o=Te(""),a=Te([]),l=Tr({}),c=Tr({}),u=Tr(new Set),f=Te(0),h=Te(0),m=Te(0),_=Te(0),v=Te(0),p=Te(0),d=Te(0),x=Te(-1),b=Te(null),g=Te(null),D=Te(null),T=Te(""),E=Te(0);let I=null;const y=Te(!0);let M=null;je(D,z=>{var pe;M&&(clearInterval(M),M=null),z?(y.value=!0,M=setInterval(()=>{y.value=!y.value,i.redraw()},530),mn(()=>{var me;return(me=i.focusFilterInput)==null?void 0:me.call(i)})):(I=null,(pe=i.blurFilterInput)==null||pe.call(i)),i.redraw()});function R(z){return z.colId??z.field??(z.headerName?z.headerName.toLowerCase().replace(/\s+/g,"_"):void 0)??`col_${Math.random().toString(36).slice(2,7)}`}const F=nt(()=>{var pe;const z=((pe=n.defaultColDef)==null?void 0:pe.call(n))??{};return n.columnDefs().filter(me=>!u.has(R(me))).map(me=>{const Re=R(me),Ie={...z,...me};return{colId:Re,colDef:Ie,width:c[Re]??Ie.width??100}})}),O=nt(()=>{const z=h.value;if(!z)return F.value;const pe=F.value.reduce((Ie,Ve)=>Ie+Ve.width,0);if(!pe||pe>=z)return F.value;const me=z/pe;let Re=0;return F.value.map((Ie,Ve)=>{const et=Ve===F.value.length-1?z-Re:Math.max(8,Math.round(Ie.width*me));return Re+=et,{...Ie,width:et}})}),$=nt(()=>{const z=O.value.reduce((pe,me)=>pe+me.width,0);return Math.max(0,z-h.value)});function Z(z,pe){if(pe.colDef.valueGetter)return pe.colDef.valueGetter({data:z,colDef:pe.colDef});if(pe.colDef.field)return z[pe.colDef.field]}function q(z,pe){const me=Z(pe,z);return z.colDef.valueFormatter?z.colDef.valueFormatter({value:me,data:pe,colDef:z.colDef})??"":z.colDef.cellRenderer?(z.colDef.cellRenderer({value:me,data:pe,colDef:z.colDef})??"").replace(/<[^>]+>/g,""):me==null?"":String(me)}function Q(z,pe){return z.colDef.cellStyle?typeof z.colDef.cellStyle=="function"?z.colDef.cellStyle({value:Z(pe,z),data:pe,colDef:z.colDef})??{}:z.colDef.cellStyle:{}}function H(){return n.columnDefs().map((z,pe)=>({d:z,i:pe})).filter(({d:z})=>z.sort).sort((z,pe)=>(z.d.sortIndex??z.i)-(pe.d.sortIndex??pe.i)).map(({d:z})=>({colId:R(z),dir:z.sort}))}const ie=nt(()=>{f.value;let z=s.value;const pe=o.value.trim().toLowerCase();pe&&(z=z.filter(Re=>F.value.some(Ie=>String(Z(Re,Ie)??"").toLowerCase().includes(pe))));for(const[Re,Ie]of Object.entries(l)){if(!Ie)continue;const Ve=F.value.find(Xe=>Xe.colId===Re);if(Ve)if(Ie.startsWith("__eq__")){const Xe=Ie.slice(6).toLowerCase();z=z.filter(et=>String(Z(et,Ve)??"").toLowerCase()===Xe)}else{const Xe=Ie.toLowerCase();z=z.filter(et=>String(Z(et,Ve)??"").toLowerCase().includes(Xe))}}const me=a.value.map(({colId:Re,dir:Ie})=>({col:F.value.find(Ve=>Ve.colId===Re),dir:Ie})).filter(Re=>!!Re.col);return me.length&&(z=[...z].sort((Re,Ie)=>{for(const{col:Ve,dir:Xe}of me){const et=Z(Re,Ve),Jt=Z(Ie,Ve);let $t=0;if(Ve.colDef.comparator?$t=Ve.colDef.comparator(et,Jt):typeof et=="number"&&typeof Jt=="number"?$t=et-Jt:$t=String(et??"").localeCompare(String(Jt??""),void 0,{numeric:!0}),$t)return Xe==="asc"?$t:-$t}return 0})),z});let B=null;function J(){if(typeof document>"u")return null;B||(B=document.createElement("canvas"));const z=B.getContext("2d");return z&&(z.font=qa()),z}const Y=nt(()=>O.value.some(z=>z.colDef.wrap)),fe=nt(()=>{if(!Y.value)return null;const z=J();if(!z)return null;const pe=O.value.filter(Re=>Re.colDef.wrap),me=n.rowHeight();return ie.value.map(Re=>{let Ie=1;for(const Ve of pe){const Xe=lm(z,q(Ve,Re),Math.max(20,Ve.width-16));Xe.length>Ie&&(Ie=Xe.length)}return Lb(Ie,me)})}),te=nt(()=>fe.value?Zu(fe.value,ie.value.length):null),de=nt(()=>te.value?te.value[ie.value.length]:ie.value.length*n.rowHeight()),Me=nt(()=>{const z=r.value.length*n.rowHeight();return Math.max(0,m.value-Kt-z)}),_e=nt(()=>Math.max(0,de.value-Me.value)),Be=nt(()=>Math.max(1,Math.floor(Me.value/n.rowHeight()))),Ge=nt(()=>{const z=ie.value.length;if(z===0)return 0;const pe=te.value?Ka(te.value,p.value):Math.floor(p.value/n.rowHeight());return Math.min(z-1,pe)}),We=nt(()=>{const z=ie.value.length;return z===0?0:te.value?Math.min(z-1,Ka(te.value,p.value+Me.value-1)):Math.min(z-1,Ge.value+Be.value-1)}),Se=nt(()=>{const z=F.value.filter(Ie=>Ie.colDef.aggFunc!=null);if(z.length===0)return null;const pe=ie.value,me={};for(const Ie of z){const Ve=pe.map(et=>Z(et,Ie)),Xe=Ib(Ve,Ie.colDef.aggFunc);if(Xe==null){me[Ie.colId]="";continue}me[Ie.colId]=Ie.colDef.aggValueFormatter?Ie.colDef.aggValueFormatter(Xe):String(Xe)}const Re=z[0].colId;return me[Re]===""&&(me[Re]="Σ"),me});je(ie,()=>{p.value=0,b.value=null}),je($,()=>{d.value=Math.min(d.value,$.value)}),je(_e,()=>{p.value=Math.min(p.value,_e.value)}),je([ie,()=>r.value,O,p,x,b],()=>mn(()=>i.redraw())),je(b,z=>{if(!z)return;const pe=ie.value[z.row],me=O.value[z.col];pe&&me&&t("cell-selected",{data:pe,row:z.row,col:z.col,colId:me.colId})});function P(z,pe,me,Re){_.value=me,v.value=Re,h.value=z,m.value=pe,d.value=Math.max(0,Math.min($.value,d.value)),p.value=Math.max(0,Math.min(_e.value,p.value))}function N(z){const pe=te.value,me=pe?pe[z]:z*n.rowHeight(),Re=pe?pe[z+1]:me+n.rowHeight();me<p.value?p.value=me:Re>p.value+Me.value&&(p.value=Math.min(_e.value,Re-Me.value))}function A(z){var Ie;if(!h.value)return;let pe=0;for(let Ve=0;Ve<z;Ve++)pe+=O.value[Ve].width;const me=((Ie=O.value[z])==null?void 0:Ie.width)??0,Re=pe-d.value;Re<0?d.value=Math.max(0,pe):Re+me>h.value&&(d.value=Math.min($.value,pe+me-h.value))}function he(){p.value=Math.max(0,p.value-Me.value),i.redraw()}function se(){p.value=Math.min(_e.value,p.value+Me.value),i.redraw()}let re=!1,ce="",ge=0,le=0,w=1,S=!1,L=!1,U=0,k=0,X=0,ye=0,ve=!1;function Ee(z,pe,me=1){var Re;re=!0,ce=z,ge=pe,w=me,le=((Re=O.value.find(Ie=>Ie.colId===z))==null?void 0:Re.width)??100,S=!1}function He(z,pe){L=!0,ve=!1,U=z,k=pe,X=d.value,ye=p.value}function be(z,pe){const me=U-z,Re=k-pe;(Math.abs(me)>4||Math.abs(Re)>4)&&(ve=!0),d.value=Math.max(0,Math.min($.value,X+me)),p.value=Math.max(0,Math.min(_e.value,ye+Re)),i.redraw()}function De(){L&&(ve&&(S=!0),L=!1)}function V(z,pe){if(L){be(z,pe);return}if(!re)return;const me=h.value,Re=Math.max(30,le+(z-ge)*w),Ie=F.value.filter(Xe=>Xe.colId!==ce).reduce((Xe,et)=>Xe+et.width,0),Ve=me-Re;Ve>10&&(c[ce]=Math.max(10,Math.round(Re*Ie/Ve))),i.redraw()}function W(){De(),re&&(re=!1,S=!0,t("column-resized"))}function K(z,pe){return kb(z,pe,O.value,ie.value.length,n.rowHeight(),p.value,m.value,r.value.length,d.value,Se.value!==null,fe.value??void 0)}let xe=0;function Ce(z,pe,me){D.value=null;const Re=Date.now();if(z!==0){xe=Re,d.value=Math.max(0,Math.min($.value,d.value+z)),i.redraw();return}if(me&&pe!==0){xe=Re,d.value=Math.max(0,Math.min($.value,d.value+pe)),i.redraw();return}Re-xe<Yb||(p.value=Math.max(0,Math.min(_e.value,p.value+pe)),i.redraw())}function ke(z){if(z.cx<0)return x.value=-1,i.redraw(),null;if(D.value&&I){const Re=ma(z.cx,z.cy,I,z.hitScale);if(Re!=="outside")return x.value=-1,i.redraw(),Re==="clear"?"pointer":"text"}const pe=K(z.cx,z.cy);x.value=pe.area==="body"?pe.rowIdx:-1;let me;if(pe.area==="header"&&pe.colIdx>=0){const Re=O.value[pe.colIdx],Ie=cc(pe.colIdx,O.value),Ve=z.cx+d.value;me=Re&&Zh(Ve,Ie,Re.width,z.hitScale)?"col-resize":"pointer"}else pe.area==="body"?me="pointer":me="default";return i.redraw(),me}function G(){x.value=-1,i.redraw()}function Ae(z,pe,me){if(z.cx<0||D.value&&I&&ma(z.cx,z.cy,I,z.hitScale)!=="outside")return;if(z.cy>=Kt){He(pe,me);return}const Re=z.cx+d.value;for(let Ie=0;Ie<O.value.length;Ie++){const Ve=O.value[Ie],Xe=cc(Ie,O.value);if(Ve.colDef.resizable!==!1&&Zh(Re,Xe,Ve.width,z.hitScale)){Ee(Ve.colId,pe,z.hitScale);return}}}function ue(z,pe){var Ie,Ve,Xe;const me={stopPropagation:!1};if(S)return S=!1,me;if(re)return me;if(z.cx<0)return D.value=null,me;if(D.value&&I){const et=ma(z.cx,z.cy,I,z.hitScale);if(et==="clear")return ut(),me;if(et!=="outside")return(Ie=i.focusFilterInput)==null||Ie.call(i),me;D.value=null}const Re=K(z.cx,z.cy);if(Re.area==="header"&&Re.colIdx>=0){const et=O.value[Re.colIdx],Jt=cc(Re.colIdx,O.value),$t=z.cx+d.value;if(et.colDef.filter&&Bb($t,Jt,et.width,z.hitScale))me.stopPropagation=!0,D.value===et.colId?D.value=null:(D.value=et.colId,T.value=(Ve=l[et.colId])!=null&&Ve.startsWith("__eq__")?l[et.colId].slice(6):l[et.colId]??"",E.value=Math.max(0,Jt-d.value));else if(et.colDef.sortable!==!1){D.value=null;const C=a.value.find(oe=>oe.colId===et.colId),j=C?C.dir==="asc"?"desc":null:"asc";pe.shiftKey?a.value=C?j?a.value.map(oe=>oe.colId===et.colId?{colId:oe.colId,dir:j}:oe):a.value.filter(oe=>oe.colId!==et.colId):[...a.value,{colId:et.colId,dir:"asc"}]:a.value=j?[{colId:et.colId,dir:j}]:[],t("sort-changed")}return me}if(D.value=null,Re.area==="body"&&Re.rowIdx>=0&&Re.colIdx>=0){const et=Re.rowIdx;pe.shiftKey&&b.value?(g.value||(g.value={...b.value}),b.value={row:et,col:Re.colIdx}):(b.value={row:et,col:Re.colIdx},g.value={row:et,col:Re.colIdx}),(Xe=i.focusCanvas)==null||Xe.call(i);const Jt=ie.value[et],$t=O.value[Re.colIdx];Jt&&$t&&(t("row-clicked",{data:Jt,event:pe}),t("cell-selected",{data:Jt,row:et,col:Re.colIdx,colId:$t.colId}))}return me}function we(z){D.value&&(z&&I&&z.cx>=0&&ma(z.cx,z.cy,I,z.hitScale)!=="outside"||(D.value=null))}function Ue(z){const me=O.value.length-1,Re=ie.value.length-1;if(!b.value){["ArrowDown","ArrowUp","ArrowLeft","ArrowRight","Tab","Enter"].includes(z.key)&&(z.preventDefault(),b.value={row:Ge.value,col:0},g.value={row:Ge.value,col:0});return}let{row:Ie,col:Ve}=b.value;const Xe=(et,Jt,$t=!1)=>{Ie=Math.max(0,Math.min(Re,et)),Ve=Math.max(0,Math.min(me,Jt)),b.value={row:Ie,col:Ve},$t||(g.value={row:Ie,col:Ve}),N(Ie),A(Ve)};switch(z.key){case"ArrowDown":z.preventDefault(),Xe(Ie+1,Ve,z.shiftKey);break;case"ArrowUp":z.preventDefault(),Xe(Ie-1,Ve,z.shiftKey);break;case"ArrowRight":z.preventDefault(),z.shiftKey?Xe(Ie,Ve+1,!0):Ve<me?Xe(Ie,Ve+1):Xe(Ie+1,0);break;case"ArrowLeft":z.preventDefault(),z.shiftKey?Xe(Ie,Ve-1,!0):Ve>0?Xe(Ie,Ve-1):Xe(Ie-1,me);break;case"Tab":z.preventDefault(),z.shiftKey?Ve>0?Xe(Ie,Ve-1):Xe(Ie-1,me):Ve<me?Xe(Ie,Ve+1):Xe(Ie+1,0);break;case"Enter":z.preventDefault(),z.shiftKey?Xe(Ie-1,Ve):Xe(Ie+1,Ve);break;case"Home":z.preventDefault(),z.ctrlKey||z.metaKey?Xe(0,0,z.shiftKey):Xe(Ie,0,z.shiftKey);break;case"End":z.preventDefault(),z.ctrlKey||z.metaKey?Xe(Re,me,z.shiftKey):Xe(Ie,me,z.shiftKey);break;case"PageDown":z.preventDefault(),Xe(Math.min(Re,Ie+Be.value),Ve,z.shiftKey);break;case"PageUp":z.preventDefault(),Xe(Math.max(0,Ie-Be.value),Ve,z.shiftKey);break;case"Escape":b.value=null,g.value=null;break;case"c":case"C":(z.ctrlKey||z.metaKey)&&(z.preventDefault(),Ne());break}}function Ne(){var $t;if(!b.value)return;const z=O.value,pe=ie.value,me=g.value??b.value,Re=Math.min(me.row,b.value.row),Ie=Math.max(me.row,b.value.row),Ve=Math.min(me.col,b.value.col),Xe=Math.max(me.col,b.value.col),et=[];for(let C=Re;C<=Ie;C++){const j=pe[C];if(!j)continue;const oe=[];for(let ae=Ve;ae<=Xe;ae++){const ee=z[ae];ee&&oe.push(q(ee,j).replace(/[\t\r\n]+/g," "))}et.push(oe.join("	"))}const Jt=et.join(`
`);($t=navigator.clipboard)==null||$t.writeText(Jt).catch(()=>{})}function Qe(z){T.value=z,z?l[D.value]=z:delete l[D.value],t("filter-changed")}function ut(){D.value&&delete l[D.value],T.value="",D.value=null,t("filter-changed")}function At(){D.value=null}function lt(z,pe){if(!D.value||!z.width)return;const me=z.getContext("2d");if(!me)return;me.setTransform(pe,0,0,pe,0,0),I=Fb(z.width/pe,E.value,!!T.value);const Re=Vr[n.theme()]??Vr.none;Nb(me,I,T.value,y.value,Re)}function nn(z,{dpr:pe,glow:me}){var Re,Ie,Ve,Xe;Ub(z,{cols:O.value,rows:ie.value,pinnedRows:r.value,rowHeight:n.rowHeight(),rowHeights:fe.value??void 0,scrollY:p.value,scrollX:d.value,theme:n.theme(),glow:me,sorts:a.value,colFilters:l,hoveredRow:x.value,selectedRow:((Re=b.value)==null?void 0:Re.row)??-1,selectedCol:((Ie=b.value)==null?void 0:Ie.col)??-1,selectionAnchorRow:((Ve=g.value)==null?void 0:Ve.row)??-1,selectionAnchorCol:((Xe=g.value)==null?void 0:Xe.col)??-1,formatCell:q,getCellStyle:Q,aggregateRow:Se.value,dpr:pe}),lt(z,pe)}const Ln={setGridOption(z,pe){z==="rowData"?s.value=pe:z==="pinnedBottomRowData"?r.value=pe:z==="quickFilterText"&&(o.value=pe)},getColumnState(){return n.columnDefs().map(z=>{var me;const pe=R(z);return{colId:pe,hide:u.has(pe),sort:((me=a.value.find(Re=>Re.colId===pe))==null?void 0:me.dir)??null,sortIndex:a.value.some(Re=>Re.colId===pe)?a.value.findIndex(Re=>Re.colId===pe):null,width:c[pe]??z.width}})},applyColumnState({state:z}){const pe=z.filter(me=>me.sort).sort((me,Re)=>(me.sortIndex??0)-(Re.sortIndex??0));pe.length&&(a.value=pe.map(me=>({colId:me.colId,dir:me.sort})));for(const me of z)me.hide===!0&&u.add(me.colId),me.hide===!1&&u.delete(me.colId),me.width&&(c[me.colId]=me.width)},setFilterModel(z){for(const pe of Object.keys(l))delete l[pe];if(z)for(const[pe,me]of Object.entries(z))(me==null?void 0:me.type)==="equals"?l[pe]=`__eq__${me.filter}`:me!=null&&me.filter&&(l[pe]=me.filter)},getFilterModel(){const z={};for(const[pe,me]of Object.entries(l))me&&(z[pe]=me.startsWith("__eq__")?{type:"equals",filter:me.slice(6)}:{type:"contains",filter:me});return z},async setColumnFilterModel(z,pe){pe?pe.type==="equals"?l[z]=`__eq__${pe.filter}`:l[z]=pe.filter??"":delete l[z]},onFilterChanged(){},refreshCells(){f.value++},exportDataAsCsv({fileName:z="export.csv"}={}){const pe=F.value,me=pe.map(Xe=>Xe.colDef.headerName??Xe.colId).join(","),Re=ie.value.map(Xe=>pe.map(et=>`"${String(q(et,Xe)).replace(/"/g,'""')}"`).join(",")),Ie=new Blob([[me,...Re].join(`
`)],{type:"text/csv"}),Ve=URL.createObjectURL(Ie);Object.assign(document.createElement("a"),{href:Ve,download:z}).click(),URL.revokeObjectURL(Ve)},resize(){var z;(z=i.resize)==null||z.call(i)},getSortModel(){return a.value.map(z=>({colId:z.colId,sort:z.dir}))},setSortModel(z){a.value=z.map(pe=>({colId:pe.colId,dir:pe.sort}))},getScrollY(){return p.value},setScrollY(z){mn(()=>{p.value=Math.max(0,Math.min(_e.value,z))})},resetColumnState(){u.clear();for(const z of n.columnDefs())z.hide&&u.add(R(z));a.value=H();for(const z of Object.keys(c))delete c[z];for(const z of Object.keys(l))delete l[z];o.value="",p.value=0,b.value=null,D.value=null}};function Es(){var z,pe;for(const me of n.columnDefs())me.hide&&u.add(R(me));a.value.length||(a.value=H()),s.value=((z=n.rowData)==null?void 0:z.call(n))??[],r.value=((pe=n.pinnedBottomRowData)==null?void 0:pe.call(n))??[]}function sn(){M&&(clearInterval(M),M=null),e.stop()}return{scrollX:d,scrollY:p,maxScrollX:$,maxScrollY:_e,filteredRows:ie,displayCols:O,resolvedCols:F,aggregateRow:Se,rowHeights:fe,firstVisibleRow:Ge,lastVisibleRow:We,visibleRowCount:Be,selectedCell:b,selectionAnchor:g,hoveredRow:x,activeFilter:D,filterPopupValue:T,caretOn:y,canvasW:h,canvasH:m,screenW:_,screenH:v,sortState:a,colFilters:l,formatCell:q,getCellValue:Z,hit:K,get resizing(){return re},get panning(){return L},setViewport:P,pageUp:he,pageDown:se,ensureRowVisible:N,ensureColVisible:A,wheel:Ce,hover:ke,leave:G,pointerDown:Ae,click:ue,docClick:we,keyDown:Ue,panStart:He,panMove:be,panEnd:De,globalMove:V,globalUp:W,setFilterText:Qe,clearFilter:ut,closeFilter:At,paint:nn,api:Ln,init:Es,dispose:sn}}const qb=["value"],Kb=["disabled"],jb=["disabled"],Zb=28,Jb=ci({__name:"CathodeGrid",props:{columnDefs:{},rowData:{default:()=>[]},rowHeight:{default:28},defaultColDef:{},getRowStyle:{},pinnedBottomRowData:{},pagination:{type:Boolean,default:!0},paginationPageSize:{default:200},theme:{default:"none"},curvature:{default:25},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},magnify:{type:Boolean,default:!1},bendField:{type:Boolean,default:!0}},emits:["grid-ready","row-clicked","cell-selected","column-resized","sort-changed","filter-changed"],setup(n,{emit:e}){const t=n,i=e,s=Te(null),r=_m({columnDefs:()=>t.columnDefs,defaultColDef:()=>t.defaultColDef,rowData:()=>t.rowData,pinnedBottomRowData:()=>t.pinnedBottomRowData,rowHeight:()=>t.rowHeight,theme:()=>t.theme,emit:i,host:{redraw:()=>Z(),resize:()=>$(),focusCanvas:()=>{var L;return(L=g.value)==null?void 0:L.focus()},focusFilterInput:()=>{var L;return(L=s.value)==null?void 0:L.focus()},blurFilterInput:()=>{var L;return(L=s.value)==null?void 0:L.blur()}}}),{scrollY:o,maxScrollY:a,filteredRows:l,displayCols:c,selectedCell:u,firstVisibleRow:f,lastVisibleRow:h,activeFilter:m,filterPopupValue:_,formatCell:v,pageUp:p,pageDown:d,clearFilter:x}=r,b=Te(null),g=Te(null),D=Hi("cathodeResetTick",Te(0));je(D,()=>se());let T=Math.min(typeof window<"u"&&window.devicePixelRatio||1,2),E=null,I=!1;function y(){if(E){try{E.forceContextLoss()}catch{}try{E.dispose()}catch{}E=null}}let M,R;const F=new es({paint:(L,{dpr:U,glow:k})=>r.paint(L,{dpr:U,glow:k})});function O(){if(!(!g.value||!b.value)){try{E=new Qs({canvas:g.value,antialias:!1,alpha:!0})}catch{I=!0}if(!I&&!E.getContext()&&(E.dispose(),E=null,I=!0),I){$();return}E.setPixelRatio(1),E.setClearColor(0,0),M=new er,R=new Js(-1,1,1,-1,0,1),M.add(new Bt(new en(2,2),F.material)),$()}}function $(){if(!b.value||!E&&!I)return;const L=b.value.clientWidth,U=b.value.clientHeight-(t.pagination?Zb:0);if(!L||!U)return;const k=t.bendField?Math.round(L*fm(t.curvature)):L;F.resize(k,U),F.setScreenSize(L,U),T=F.dpr,r.setViewport(k,U,L,U),E?(E.setPixelRatio(T),E.setSize(L,U)):g.value&&(g.value.width=Math.round(L*T),g.value.height=Math.round(U*T),g.value.style.width=L+"px",g.value.style.height=U+"px"),Z()}function Z(){if(!F.canvas.width)return;if(I){if(!g.value)return;F.paintOnly(!1);const U=F.canvas,k=g.value.getContext("2d");k&&k.drawImage(U,0,0,U.width,U.height,0,0,g.value.width,g.value.height);return}if(!E)return;const L=t.theme==="paper";F.setLook({curvature:t.curvature,scanlines:t.scanlines&&!L,vignette:!L,magnify:t.magnify}),F.syncUniforms(),F.paint(t.glow),E.render(M,R)}function q(L,U){if(!g.value)return[-1,-1];const k=g.value.getBoundingClientRect(),X=L-k.left,ye=U-k.top,ve=k.width,Ee=k.height,He=js(t.curvature),[be,De]=um(X,ye,ve,Ee,He,F.canvas.width/T||ve,F.canvas.height/T||Ee);return be<0?[-1,-1]:[be,De]}function Q(L){return q(L.clientX,L.clientY)}function H(L){if(!g.value)return 1;const[U]=q(L.clientX-4,L.clientY),[k]=q(L.clientX+4,L.clientY);return U<0||k<0?1:Math.max(1,Math.abs(k-U)/8)}function ie(L){const[U,k]=Q(L);return{cx:U,cy:k,hitScale:H(L)}}function B(L){r.wheel(L.deltaX,L.deltaY,L.shiftKey)}function J(L){if(r.resizing)return;t.magnify&&g.value&&F.setLens(Ho(L,g.value));const U=r.hover(ie(L));U&&g.value&&(g.value.style.cursor=U)}function Y(){F.setLens(null),r.leave()}function fe(L){r.pointerDown(ie(L),L.clientX,L.clientY)}function te(L){r.click(ie(L),L).stopPropagation&&L.stopPropagation()}function de(L){m.value&&r.docClick(L.target===g.value?ie(L):null)}function Me(L){r.globalMove(L.clientX,L.clientY)}function _e(){r.globalUp()}function Be(L){L.touches.length===1&&r.panStart(L.touches[0].clientX,L.touches[0].clientY)}function Ge(L){!r.panning||L.touches.length!==1||(L.preventDefault(),r.panMove(L.touches[0].clientX,L.touches[0].clientY))}function We(){r.panEnd()}function Se(L){r.keyDown(L)}function P(L){r.setFilterText(L.target.value)}je(()=>t.theme,()=>Z()),je(()=>[t.curvature,t.bendField],()=>mn($)),je(()=>t.scanlines,()=>Z()),je(()=>t.glow,()=>Z()),je(()=>t.magnify,L=>{L||F.setLens(null),Z()});let N=null,A=null,he=0;function se(){cancelAnimationFrame(he),he=requestAnimationFrame($)}function re(L){L.preventDefault()}function ce(){E==null||E.dispose(),E=null,I=!1,O()}Sn(()=>{r.init(),document.addEventListener("click",de),document.addEventListener("mousemove",Me),document.addEventListener("mouseup",_e),mn(()=>{var L;O(),g.value&&(g.value.addEventListener("webglcontextlost",re),g.value.addEventListener("webglcontextrestored",ce)),b.value&&(N=new ResizeObserver(()=>$()),N.observe(b.value),A=new IntersectionObserver(U=>{U.some(k=>k.isIntersecting)&&se()}),A.observe(b.value)),window.addEventListener("resize",se),(L=window.visualViewport)==null||L.addEventListener("resize",se),i("grid-ready",{api:r.api})})}),kn(()=>{var L,U,k;document.removeEventListener("click",de),document.removeEventListener("mousemove",Me),document.removeEventListener("mouseup",_e),(L=g.value)==null||L.removeEventListener("webglcontextlost",re),(U=g.value)==null||U.removeEventListener("webglcontextrestored",ce),N==null||N.disconnect(),A==null||A.disconnect(),window.removeEventListener("resize",se),(k=window.visualViewport)==null||k.removeEventListener("resize",se),cancelAnimationFrame(he),y(),F.dispose(),r.dispose()});const ge=nt(()=>Vr[t.theme]??Vr.none),le=nt(()=>({background:ge.value.headerBg,borderTop:`1px solid ${ge.value.border}`,color:ge.value.text})),w=nt(()=>({background:ge.value.bg})),S=nt(()=>ge.value.accent);return(L,U)=>{var k,X;return Ze(),pt("div",{ref_key:"wrapEl",ref:b,class:"cathode-wrap",style:On(w.value)},[Pe("canvas",{ref_key:"canvasEl",ref:g,class:"cathode-canvas",tabindex:"0",onWheel:Vs(B,["prevent"]),onMousemove:J,onMouseleave:Y,onMousedown:fe,onClick:te,onKeydown:Se,onTouchstartPassive:Be,onTouchmove:Ge,onTouchend:We,onTouchcancel:We},null,544),xt(m)?(Ze(),pt("input",{key:0,ref_key:"filterGhostEl",ref:s,class:"cathode-filter-ghost","aria-label":"Filter column",value:xt(_),autofocus:"",onInput:P,onKeydown:[U[0]||(U[0]=Xf((...ye)=>xt(x)&&xt(x)(...ye),["escape"])),U[1]||(U[1]=Xf(ye=>xt(r).closeFilter(),["enter"]))]},null,40,qb)):Gt("",!0),n.pagination?(Ze(),pt("div",{key:1,class:"cathode-pagination",style:On(le.value)},[Pe("button",{disabled:xt(o)<=0,onClick:U[2]||(U[2]=ye=>xt(p)())},"◀",8,Kb),Pe("span",null,ln((xt(f)+1).toLocaleString())+"–"+ln(Math.min(xt(l).length,xt(h)+1).toLocaleString())+" / "+ln(xt(l).length.toLocaleString()),1),Pe("button",{disabled:xt(o)>=xt(a),onClick:U[3]||(U[3]=ye=>xt(d)())},"▶",8,jb),Pe("span",{class:"cathode-page-info",style:On({color:S.value})},ln(xt(l).length.toLocaleString())+" rows ",5),xt(u)?(Ze(),pt("span",{key:0,class:"cathode-sel-readout",style:On({color:S.value})},ln(((k=xt(c)[xt(u).col])==null?void 0:k.colDef.headerName)??((X=xt(c)[xt(u).col])==null?void 0:X.colId))+" : "+ln(xt(v)(xt(c)[xt(u).col],xt(l)[xt(u).row])),5)):Gt("",!0)],4)):Gt("",!0)],4)}}}),ui=(n,e)=>{const t=n.__vccOpts||n;for(const[i,s]of e)t[i]=s;return t},Jh=ui(Jb,[["__scopeId","data-v-3f5baab2"]]),ja={none:{bg:"rgba(0,0,0,0)",text:"#f0f8ff",border:"#2a3a50",accent:"#60c0ff",rowAlt:"rgba(255,255,255,0.018)",levelInfo:"#e0eaf4",levelWarn:"#ffd890",levelError:"#ff9a9a",levelDebug:"#a0b8d0",levelSuccess:"#a0e8c0",timestamp:"#90b8d8"},paper:{bg:"rgba(0,0,0,0)",text:"#222222",border:"#dee2e6",accent:"#158cba",rowAlt:"rgba(0,0,0,0.020)",levelInfo:"#444444",levelWarn:"#a06000",levelError:"#c0392b",levelDebug:"#888888",levelSuccess:"#1a8038",timestamp:"#888888"},phosphor:{bg:"#060d06",text:"#80ff80",border:"#0a250a",accent:"#a0ffa0",rowAlt:"rgba(51,255,51,0.025)",levelInfo:"#80ff80",levelWarn:"#d0ff60",levelError:"#ff8080",levelDebug:"#5fcc5f",levelSuccess:"#80ffa0",timestamp:"#60dd60"},amber:{bg:"#0a0700",text:"#ffd060",border:"#2a1500",accent:"#ffe080",rowAlt:"rgba(255,176,0,0.025)",levelInfo:"#ffd060",levelWarn:"#ffe040",levelError:"#ff7030",levelDebug:"#cc9030",levelSuccess:"#ffe890",timestamp:"#ffe080"}};function Qb(n,e){switch(e){case"warn":return n.levelWarn;case"error":return n.levelError;case"debug":return n.levelDebug;case"success":return n.levelSuccess;case"info":default:return n.levelInfo}}const ew=12,Qt=18,Mo=10,$s=6,Ju=`${ew}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;function tw(n,e,t){if(t<=0||!e)return[e];const i=[];for(const s of e.split(`
`)){if(!s){i.push("");continue}if(n.measureText(s).width<=t){i.push(s);continue}const r=s.split(/(\s+)/);let o="";for(const a of r){const l=o+a;if(n.measureText(l).width<=t)o=l;else if(o&&(i.push(o.replace(/\s+$/,"")),o=""),n.measureText(a).width>t){let c="";for(const u of a)n.measureText(c+u).width>t?(c&&i.push(c),c=u):c+=u;o=c}else o=a.replace(/^\s+/,"")}o&&i.push(o.replace(/\s+$/,""))}return i.length?i:[""]}function xm(n){if(typeof n=="number"){const e=new Date(n),t=String(e.getHours()).padStart(2,"0"),i=String(e.getMinutes()).padStart(2,"0"),s=String(e.getSeconds()).padStart(2,"0");return`${t}:${i}:${s}`}return n}function nw(n,e){return Math.ceil(n.measureText(e).width)+12}function iw(n){const{entries:e,ctx:t,textMaxWidth:i,showTimestamps:s,wordWrap:r}=n,o=n.formatTs??xm;t.font=Ju;const a=[];for(let l=0;l<e.length;l++){const c=e[l],u=c.level??"info",f=s&&c.ts!=null?o(c.ts):"",h=r?tw(t,c.text,i):c.text.split(`
`);for(let m=0;m<h.length;m++)a.push({entryIdx:l,text:h[m],level:u,timestamp:m===0?f:"",isFirstFrag:m===0,widthPx:t.measureText(h[m]).width})}return a}function sw(n,e){const t=n.getContext("2d");if(!t)return;const i=e.dpr??1,s=n.width/i,r=n.height/i,o=ja[e.theme]??ja.none;t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,n.width,n.height),t.setTransform(i,0,0,i,0,0),t.fillStyle=o.bg,t.fillRect(0,0,s,r),t.save(),t.beginPath(),t.rect(0,0,s,r),t.clip(),t.font=Ju,t.textBaseline="middle";const a=e.visualLines,l=Mo-e.scrollX,c=(e.showTimestamps?Mo+e.timestampWidth:Mo)-e.scrollX,u=Math.max(0,Math.floor((e.scrollY-$s)/Qt)),f=Math.min(a.length,Math.ceil((e.scrollY+r-$s)/Qt)+1);for(let h=u;h<f;h++){const m=a[h],_=$s+h*Qt-e.scrollY+Qt/2;if(m.entryIdx%2===1&&m.isFirstFrag){t.fillStyle=o.rowAlt;let p=1;for(;h+p<f&&a[h+p].entryIdx===m.entryIdx;)p++;t.fillRect(0,_-Qt/2,s,Qt*p)}e.selectionStart>=0&&h>=e.selectionStart&&h<=e.selectionEnd&&(t.fillStyle=o.selection??"rgba(110, 231, 167, 0.16)",t.fillRect(0,_-Qt/2,s,Qt)),h===e.hoveredLine&&(t.fillStyle="rgba(255,255,255,0.045)",t.fillRect(0,_-Qt/2,s,Qt)),e.showTimestamps&&m.timestamp&&(t.fillStyle=o.timestamp,t.textAlign="left",e.glow&&(t.shadowBlur=6,t.shadowColor=o.timestamp),t.fillText(m.timestamp,l,_),t.shadowBlur=0);const v=Qb(o,m.level);t.fillStyle=v,t.textAlign="left",e.glow?(t.shadowColor=v,t.shadowBlur=14,t.fillText(m.text,c,_),t.shadowBlur=7,t.fillText(m.text,c,_),t.shadowBlur=3,t.fillText(m.text,c,_),t.shadowBlur=0):t.fillText(m.text,c,_)}t.restore()}function Qh(n,e,t){if(n<0)return-1;const i=Math.floor((n+e-$s)/Qt);return i<0||i>=t?-1:i}function rw(n){return $s*2+n*Qt}function ym(n){const e=rl();return e.run(()=>{const t=()=>{var Se;return((Se=n.showTimestamps)==null?void 0:Se.call(n))??!0},i=()=>{var Se;return((Se=n.wordWrap)==null?void 0:Se.call(n))??!0},s=Te(0),r=Te(0),o=Te(0),a=Te(0),l=Te(-1),c=Te(!0),u=Te(-1),f=Te(-1),h=document.createElement("canvas"),m=nt(()=>{var N;const Se=n.entries()??[],P=((N=n.maxLines)==null?void 0:N.call(n))??0;return P>0&&Se.length>P?Se.slice(Se.length-P):Se}),_=nt(()=>{var N;if(!t())return"";const Se=((N=n.formatTs)==null?void 0:N.call(n))??xm;let P="00:00:00";for(const A of m.value){if(A.ts==null)continue;const he=Se(A.ts);he.length>P.length&&(P=he)}return P}),v=Te(0),p=Te([]);function d(){var N;const Se=h.getContext("2d");if(!Se)return;Se.font=Ju;const P=t()?nw(Se,_.value):0;v.value=P,p.value=iw({entries:m.value,ctx:Se,textMaxWidth:Math.max(1,s.value-Mo*2-P),showTimestamps:t(),formatTs:(N=n.formatTs)==null?void 0:N.call(n),wordWrap:i()})}const x=nt(()=>rw(p.value.length)),b=nt(()=>Math.max(0,x.value-r.value)),g=nt(()=>{let Se=0;for(const P of p.value)P.widthPx>Se&&(Se=P.widthPx);return Mo*2+v.value+Se}),D=nt(()=>Math.max(0,g.value-s.value));je(b,()=>{c.value?o.value=b.value:o.value=Math.min(o.value,b.value)}),je(D,()=>{a.value=Math.min(a.value,D.value)}),je([m,s,t,i,_],()=>{d(),mn(()=>n.host.redraw())},{deep:!1}),je(o,()=>n.host.redraw()),je(a,()=>n.host.redraw()),je(l,()=>n.host.redraw()),je([u,f],()=>n.host.redraw());function T(Se,P){s.value=Se,r.value=P,d(),c.value&&(o.value=Math.max(0,x.value-r.value))}function E(Se){o.value=Math.max(0,Math.min(b.value,Se)),c.value=o.value>=b.value-4}function I(Se){a.value=Math.max(0,Math.min(D.value,Se))}function y(Se,P,N){N?I(a.value+P):Math.abs(Se)>Math.abs(P)?I(a.value+Se):E(o.value+P)}function M(){c.value=!0,o.value=b.value}function R(Se){E($s+Se*Qt)}let F=!1,O=!1,$=0,Z=0,q=0,Q=0;function H(Se,P){F=!0,O=!1,$=Se,Z=P,q=a.value,Q=o.value}function ie(Se,P){if(!F)return!1;const N=$-Se,A=Z-P;return(Math.abs(N)>4||Math.abs(A)>4)&&(O=!0),I(q+N),E(Q+A),!0}function B(){F&&(F=!1,O&&(O=!1))}const J=()=>F;function Y(Se){l.value=Se<0?-1:Qh(Se,o.value,p.value.length)}function fe(){l.value=-1}function te(Se,P){if(O){O=!1;return}const N=Se<0?-1:Qh(Se,o.value,p.value.length);if(N<0){u.value=-1,f.value=-1;return}P&&u.value>=0||(u.value=N),f.value=N}function de(Se,P){const N=p.value.length;if(N===0)return;const A=f.value<0?0:f.value,he=Math.max(0,Math.min(N-1,A+Se));f.value=he,(!P||u.value<0)&&(u.value=he),l.value=he;const se=$s+he*Qt,re=se+Qt;se<o.value?E(se):re>o.value+r.value&&E(re-r.value)}function Me(){const Se=Math.min(u.value,f.value),P=Math.max(u.value,f.value);if(Se<0)return"";const N=p.value,A=new Set,he=[];for(let se=Se;se<=P&&se<N.length;se++){const re=N[se];if(A.has(re.entryIdx))continue;A.add(re.entryIdx);let ce="";for(let ge=0;ge<N.length;ge++)N[ge].entryIdx===re.entryIdx&&(ce+=(ce&&!N[ge].isFirstFrag?" ":"")+N[ge].text);he.push(re.timestamp?`${re.timestamp}  ${ce}`:ce)}return he.join(`
`)}async function _e(){const Se=Me();if(Se)try{await navigator.clipboard.writeText(Se)}catch{const P=document.createElement("textarea");P.value=Se,P.style.position="fixed",P.style.opacity="0",document.body.appendChild(P),P.select();try{document.execCommand("copy")}catch{}document.body.removeChild(P)}}function Be(Se){if((Se.metaKey||Se.ctrlKey)&&(Se.key==="c"||Se.key==="C")){u.value>=0&&(Se.preventDefault(),_e());return}if((Se.metaKey||Se.ctrlKey)&&(Se.key==="a"||Se.key==="A")){Se.preventDefault(),u.value=0,f.value=p.value.length-1;return}switch(Se.key){case"ArrowDown":Se.preventDefault(),de(1,Se.shiftKey);break;case"ArrowUp":Se.preventDefault(),de(-1,Se.shiftKey);break;case"ArrowRight":Se.preventDefault(),I(a.value+Qt*2);break;case"ArrowLeft":Se.preventDefault(),I(a.value-Qt*2);break;case"PageDown":Se.preventDefault(),E(o.value+r.value);break;case"PageUp":Se.preventDefault(),E(o.value-r.value);break;case"Home":Se.preventDefault(),E(0),I(0);break;case"End":Se.preventDefault(),E(b.value);break;case"Escape":u.value=-1,f.value=-1;break}}function Ge(Se,{dpr:P,glow:N}){sw(Se,{visualLines:p.value,scrollY:o.value,scrollX:a.value,theme:n.theme(),glow:N,showTimestamps:t(),timestampWidth:v.value,hoveredLine:l.value,selectionStart:Math.min(u.value,f.value),selectionEnd:Math.max(u.value,f.value),dpr:P})}function We(){e.stop()}return{canvasW:s,canvasH:r,scrollY:o,scrollX:a,hoveredLine:l,stuckToBottom:c,selectionAnchor:u,selectionActive:f,visualLines:p,tsWidth:v,contentH:x,maxScrollY:b,maxScrollX:D,setViewport:T,setScroll:E,setScrollX:I,wheel:y,scrollToBottom:M,scrollToLine:R,panStart:H,panMove:ie,panEnd:B,panning:J,hover:Y,leave:fe,click:te,keyDown:Be,moveSelection:de,selectionAsText:Me,copySelection:_e,paint:Ge,dispose:We}})}const ow=ci({__name:"CathodeLog",props:{entries:{},theme:{default:"none"},curvature:{default:25},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},showTimestamps:{type:Boolean,default:!0},formatTs:{},wordWrap:{type:Boolean,default:!0},autoscroll:{type:Boolean,default:!0},maxLines:{default:0},magnify:{type:Boolean,default:!1}},setup(n,{expose:e}){const t=n,i=Te(null),s=Te(null),r={...jt},o=ym({entries:()=>t.entries,theme:()=>t.theme,showTimestamps:()=>t.showTimestamps,formatTs:()=>t.formatTs,wordWrap:()=>t.wordWrap,maxLines:()=>t.maxLines,host:{redraw:()=>p()}});let a=null,l=!1;function c(){if(a){try{a.forceContextLoss()}catch{}try{a.dispose()}catch{}a=null}}let u,f,h=1;const m=new es({paint:(Y,{dpr:fe,glow:te})=>o.paint(Y,{dpr:fe,glow:te})});function _(){if(!(!s.value||!i.value)){try{a=new Qs({canvas:s.value,antialias:!1,alpha:!0})}catch{l=!0}if(!l&&!a.getContext()&&(a.dispose(),a=null,l=!0),l){v();return}a.setPixelRatio(1),a.setClearColor(0,0),u=new er,f=new Js(-1,1,1,-1,0,1),u.add(new Bt(new en(2,2),m.material)),v()}}function v(){if(!i.value||!a&&!l)return;const Y=i.value.clientWidth,fe=i.value.clientHeight;!Y||!fe||m.resize(Y,fe)&&(m.setScreenSize(Y,fe),h=m.dpr,o.setViewport(Y,fe),a?(a.setPixelRatio(h),a.setSize(Y,fe)):s.value&&(s.value.width=Math.round(Y*h),s.value.height=Math.round(fe*h),s.value.style.width=Y+"px",s.value.style.height=fe+"px"),p())}function p(){if(!m.canvas.width)return;if(l){if(!s.value)return;m.paintOnly(!1);const fe=s.value.getContext("2d");fe&&fe.drawImage(m.canvas,0,0,m.canvas.width,m.canvas.height,0,0,s.value.width,s.value.height);return}if(!a)return;const Y=t.theme==="paper";m.setLook({curvature:t.curvature,scanlines:t.scanlines&&!Y,vignette:!Y,magnify:t.magnify}),m.setLens(t.magnify?r:null),m.syncUniforms(),m.paint(t.glow),a.render(u,f)}je(()=>t.theme,()=>p()),je(()=>t.curvature,()=>p()),je(()=>t.scanlines,()=>p()),je(()=>t.glow,()=>p()),je(()=>t.magnify,Y=>{Y||(r.x=jt.x,r.y=jt.y),p()});function d(Y){if(!s.value)return[-1,-1];const fe=s.value.getBoundingClientRect();return[Y.clientX-fe.left,Y.clientY-fe.top]}function x(Y){o.wheel(Y.deltaX,Y.deltaY,Y.shiftKey)}function b(Y){o.panStart(Y.clientX,Y.clientY),i.value&&i.value.focus()}function g(Y){o.panMove(Y.clientX,Y.clientY)}function D(){o.panEnd()}function T(Y){if(Y.touches.length!==1)return;const fe=Y.touches[0];o.panStart(fe.clientX,fe.clientY),i.value&&i.value.focus()}function E(Y){if(!o.panning()||Y.touches.length!==1)return;Y.preventDefault();const fe=Y.touches[0];o.panMove(fe.clientX,fe.clientY)}function I(){o.panEnd()}function y(Y){const[,fe]=d(Y);o.click(fe,Y.shiftKey)}function M(Y){o.keyDown(Y)}function R(Y){if(t.magnify&&s.value){const te=Ho(Y,s.value);r.x=te.x,r.y=te.y,p()}const[,fe]=d(Y);o.hover(fe)}function F(){o.leave(),r.x=jt.x,r.y=jt.y,p()}e({scrollToBottom(){o.scrollToBottom()},scrollToLine(Y){o.scrollToLine(Y)}});let O=null,$=null,Z=0;const q=Hi("cathodeResetTick",Te(0));je(q,()=>Q());function Q(){cancelAnimationFrame(Z),Z=requestAnimationFrame(v)}function H(Y){Y.preventDefault()}function ie(){a==null||a.dispose(),a=null,l=!1,_()}Sn(()=>{document.addEventListener("mousemove",g),document.addEventListener("mouseup",D),mn(()=>{var Y;_(),s.value&&(s.value.addEventListener("webglcontextlost",H),s.value.addEventListener("webglcontextrestored",ie)),i.value&&(O=new ResizeObserver(()=>v()),O.observe(i.value),$=new IntersectionObserver(fe=>{fe.some(te=>te.isIntersecting)&&Q()}),$.observe(i.value)),window.addEventListener("resize",Q),(Y=window.visualViewport)==null||Y.addEventListener("resize",Q),o.scrollY.value=o.maxScrollY.value})}),kn(()=>{var Y,fe,te;document.removeEventListener("mousemove",g),document.removeEventListener("mouseup",D),(Y=s.value)==null||Y.removeEventListener("webglcontextlost",H),(fe=s.value)==null||fe.removeEventListener("webglcontextrestored",ie),O==null||O.disconnect(),$==null||$.disconnect(),window.removeEventListener("resize",Q),(te=window.visualViewport)==null||te.removeEventListener("resize",Q),cancelAnimationFrame(Z),c(),o.dispose(),m.dispose()});const B=nt(()=>ja[t.theme]??ja.none),J=nt(()=>({background:B.value.bg}));return(Y,fe)=>(Ze(),pt("div",{ref_key:"wrapEl",ref:i,class:"cathode-log-wrap",style:On(J.value),tabindex:"0",onKeydown:M},[Pe("canvas",{ref_key:"canvasEl",ref:s,class:"cathode-log-canvas",onWheel:Vs(x,["prevent"]),onMousemove:R,onMouseleave:F,onMousedown:b,onClick:y,onTouchstartPassive:T,onTouchmove:E,onTouchend:I,onTouchcancel:I},null,544)],36))}}),Mu=ui(ow,[["__scopeId","data-v-328a73e4"]]),Gr={none:{bg:"rgba(0,0,0,0)",candleBull:"#26a69a",candleBear:"#ef5350",wickBull:"#26a69a",wickBear:"#ef5350",volumeBull:"rgba(38,166,154,0.45)",volumeBear:"rgba(239,83,80,0.45)",gridline:"rgba(255,255,255,0.06)",text:"#c0d0e0",accent:"#40a0f0",markerEntry:"#00cc55",markerExit:"#e74c3c",panelBg:"rgba(13,21,32,0.55)",panelBgSolid:"rgba(13,21,32,0.92)"},paper:{bg:"rgba(0,0,0,0)",candleBull:"#1a8038",candleBear:"#c0392b",wickBull:"#1a8038",wickBear:"#c0392b",volumeBull:"rgba(26,128,56,0.30)",volumeBear:"rgba(192,57,43,0.30)",gridline:"rgba(0,0,0,0.06)",text:"#222222",accent:"#158cba",markerEntry:"#1a9e3f",markerExit:"#d93025",panelBg:"rgba(255,255,255,0.78)",panelBgSolid:"rgba(255,255,255,0.96)"},phosphor:{bg:"#060d06",candleBull:"#33ff33",candleBear:"#ff5050",wickBull:"#33ff33",wickBear:"#ff5050",volumeBull:"rgba(51,255,51,0.35)",volumeBear:"rgba(255,80,80,0.35)",gridline:"rgba(51,255,51,0.10)",text:"#33ff33",accent:"#80ff80",markerEntry:"#80ff80",markerExit:"#ff8080",panelBg:"rgba(6,13,6,0.85)",panelBgSolid:"rgba(6,13,6,0.96)"},amber:{bg:"#0a0700",candleBull:"#ffd060",candleBear:"#ff5000",wickBull:"#ffd060",wickBear:"#ff5000",volumeBull:"rgba(255,208,96,0.35)",volumeBear:"rgba(255,80,0,0.35)",gridline:"rgba(255,176,0,0.10)",text:"#ffb000",accent:"#ffd060",markerEntry:"#ffe080",markerExit:"#ff7030",panelBg:"rgba(10,7,0,0.85)",panelBgSolid:"rgba(10,7,0,0.96)"}},Mm=.18,oo=8,Qu=22,aw=4,li=8,Ms=56,ef=42,Zi="10px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",lw="9px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",uc=4,cw=1,uw=1;function fw(n,e,t,i=0,s=!1){const r=s?ef:Ms,o=Math.max(0,e-li-r),a=Math.max(1,Math.floor(o/t)),l=Math.min(a,n);return{firstIdx:Math.max(0,n-l-Math.floor(i/t)),count:l,slotW:t}}function hw(n,e,t){if(!n.length||t<=0)return{min:0,max:1,maxVol:1};let i=1/0,s=-1/0,r=0;const o=Math.min(n.length,e+t);for(let l=e;l<o;l++){const c=n[l];c&&(c.low<i&&(i=c.low),c.high>s&&(s=c.high),c.volume>r&&(r=c.volume))}if(!isFinite(i)||!isFinite(s)||i===s){const l=isFinite(i)?i:0;return{min:l-1,max:l+1,maxVol:Math.max(1,r)}}const a=(s-i)*.04;return{min:i-a,max:s+a,maxVol:Math.max(1,r)}}function dw(n,e,t=!1){const i=t?aw:Qu,s=Math.max(1,n-oo-i-uc),r=Math.max(0,Math.round(s*e)),o=s-r;return{priceY0:oo,priceY1:oo+o,volumeY0:oo+o+uc,volumeY1:oo+o+uc+r}}function ti(n,e,t,i){const s=e.max-e.min;return s<=0?(t+i)/2:t+(1-(n-e.min)/s)*(i-t)}function bs(n,e,t){return li+(n-e+.5)*t}function vs(n){const e=Math.abs(n),t=e>=1e4?{minimumFractionDigits:0,maximumFractionDigits:0}:e>=100?{minimumFractionDigits:1,maximumFractionDigits:1}:e>=1?{minimumFractionDigits:2,maximumFractionDigits:2}:e>=.01?{minimumFractionDigits:4,maximumFractionDigits:4}:{minimumFractionDigits:6,maximumFractionDigits:6};return n.toLocaleString("en-US",t)}function tf(n){const e=new Date(n),t=String(e.getMonth()+1).padStart(2,"0"),i=String(e.getDate()).padStart(2,"0"),s=String(e.getHours()).padStart(2,"0"),r=String(e.getMinutes()).padStart(2,"0");return`${t}-${i} ${s}:${r}`}function pw(n,e){if(n<=0||!isFinite(n))return 1;const t=n/Math.max(1,e),i=Math.pow(10,Math.floor(Math.log10(t))),s=t/i;let r;return s<1.5?r=1:s<3?r=2:s<7?r=5:r=10,r*i}function Sm(n,e){var _,v,p,d,x;const t=n.getContext("2d");if(!t)return;const i=e.dpr&&e.dpr>0?e.dpr:1;t.setTransform(i,0,0,i,0,0);const s=n.width/i,r=n.height/i,o=Gr[e.theme]??Gr.none,a=e.colors?{...o,...e.colors}:o,l=!!e.compact;if(t.clearRect(0,0,s,r),t.fillStyle=a.bg,t.fillRect(0,0,s,r),!e.candles.length)return;t.save(),t.beginPath(),t.rect(0,0,s,r),t.clip();const c=fw(e.candles.length,s,e.slotW,e.scrollX,l),u=hw(e.candles,c.firstIdx,c.count),f=dw(r,e.showVolume?e.volumeFraction:0,l),h=Math.max(cw,Math.floor(e.slotW*.7)),m=Math.min(e.candles.length,c.firstIdx+c.count);for(let b=c.firstIdx;b<m;b++){const g=e.candles[b];if(!g)continue;const D=bs(b,c.firstIdx,e.slotW),T=ti(g.open,u,f.priceY0,f.priceY1),E=ti(g.close,u,f.priceY0,f.priceY1),I=ti(g.high,u,f.priceY0,f.priceY1),y=ti(g.low,u,f.priceY0,f.priceY1),M=g.close>=g.open,R=M?a.wickBull:a.wickBear,F=M?a.candleBull:a.candleBear;e.glow&&(t.shadowBlur=10,t.shadowColor=F),t.strokeStyle=R,t.lineWidth=uw,t.beginPath(),t.moveTo(Math.round(D)+.5,I),t.lineTo(Math.round(D)+.5,y),t.stroke(),t.fillStyle=F;const O=Math.min(T,E),$=Math.max(1,Math.abs(E-T)),Z=Math.round(D-h/2),q=Math.round(O),Q=Math.round($);if(t.fillRect(Z,q,h,Q),e.glow&&(t.shadowBlur=4,t.fillRect(Z,q,h,Q)),t.shadowBlur=0,e.showVolume&&u.maxVol>0){const H=Math.round(g.volume/u.maxVol*(f.volumeY1-f.volumeY0));H>0&&(t.fillStyle=M?a.volumeBull:a.volumeBear,t.fillRect(Math.round(D-h/2),f.volumeY1-H,h,H))}}if((_=e.overlays)!=null&&_.length){const b={above:0,below:0},g=e.overlays.filter(T=>T.kind!=="hline"&&!!T.label).length,D=g?14+14*g+12:8;for(const T of e.overlays)T.kind==="hline"?gw(t,T,s,u,f,a,l,b,D):mw(t,T,c,u,f,e.slotW)}(v=e.markers)!=null&&v.length&&ww(t,a,e.markers,e.candles,c,u,f,e.slotW),Ew(t,a,u,f,s,l),l||(Tw(t,a,e.candles,c,e.slotW,r),Sw(t,a,e.candles,s,r)),(p=e.overlays)!=null&&p.length&&_w(t,a,e.overlays,f),e.hover&&(Aw(t,a,e.candles,c,u,f,e.slotW,e.hover,s),xw(t,a,e.candles,c,e.slotW,e.hover,f,((d=e.overlays)==null?void 0:d.length)??0),(x=e.markers)!=null&&x.length&&Mw(t,a,e.markers,e.candles,c,u,f,e.slotW,e.hover,s)),t.restore()}function mw(n,e,t,i,s,r){var a;const o=t.firstIdx+t.count;if(n.save(),n.beginPath(),n.rect(li,s.priceY0,999999,s.priceY1-s.priceY0),n.clip(),e.kind==="line")ga(n,e.data,t.firstIdx,o,r,i,s,e.color,e.lineWidth??1,e.dashed===!0);else if(e.kind==="band"){const l=bm(e.color,e.fillAlpha??.08);vw(n,e.upper,e.lower,t.firstIdx,o,r,i,s,l),ga(n,e.upper,t.firstIdx,o,r,i,s,e.color,1,!1),ga(n,e.lower,t.firstIdx,o,r,i,s,e.color,1,!1),(a=e.middle)!=null&&a.length&&ga(n,e.middle,t.firstIdx,o,r,i,s,e.color,1,e.middleDashed!==!1)}n.restore()}function gw(n,e,t,i,s,r,o,a={above:0,below:0},l=8){const c=ti(e.price,i,s.priceY0,s.priceY1),u=c<s.priceY0-.5,f=c>s.priceY1+.5,h=u||f,m=h?u?a.above++:a.below++:0,_=h?u?s.priceY0+l+m*20:s.priceY1-8-m*20:c,v=o?ef:Ms,p=Math.round(_)+.5;n.save(),h||(n.strokeStyle=e.color,n.lineWidth=e.lineWidth??1,n.setLineDash(e.dashed===!1?[]:[4,3]),n.beginPath(),n.moveTo(li,p),n.lineTo(t-v,p),n.stroke(),n.setLineDash([]));let d=e.label??vs(e.price);if(h&&d!==""&&(d=(u?"↑ ":"↓ ")+d),d!==""){n.font=Zi,n.textBaseline="middle",n.textAlign="left";const x=n.measureText(d).width,b=4,g=2,D=li+2;n.fillStyle=e.color,h&&(n.globalAlpha=.85),n.fillRect(D,_-7-g,x+b*2,14+g*2),n.globalAlpha=1,n.fillStyle=r.bg&&!r.bg.startsWith("rgba(0,0,0,0)")?r.bg:"#0d1520",n.fillText(d,D+b,_)}n.restore()}function ga(n,e,t,i,s,r,o,a,l,c){if(!e||!e.length)return;n.strokeStyle=a,n.lineWidth=l,n.setLineDash(c?[4,3]:[]),n.beginPath();let u=!1;for(let f=t;f<i;f++){const h=e[f];if(typeof h!="number"||!isFinite(h)){u&&(n.stroke(),n.beginPath(),u=!1);continue}const m=bs(f,t,s),_=ti(h,r,o.priceY0,o.priceY1);u?n.lineTo(m,_):(n.moveTo(m,_),u=!0)}u&&n.stroke(),n.setLineDash([])}function vw(n,e,t,i,s,r,o,a,l){if(!(e!=null&&e.length)||!(t!=null&&t.length))return;n.fillStyle=l;let c=!1,u=-1;for(let f=i;f<=s;f++){const h=e[f],m=t[f],_=f<s&&typeof h=="number"&&typeof m=="number"&&isFinite(h)&&isFinite(m);if(_&&!c&&(u=f,c=!0),!_&&c||f===s&&c){const v=_?f+1:f;n.beginPath();for(let p=u;p<v;p++){const d=bs(p,i,r),x=ti(e[p],o,a.priceY0,a.priceY1);p===u?n.moveTo(d,x):n.lineTo(d,x)}for(let p=v-1;p>=u;p--){const d=bs(p,i,r),x=ti(t[p],o,a.priceY0,a.priceY1);n.lineTo(d,x)}n.closePath(),n.fill(),c=!1}}}function bm(n,e){const t=Math.max(0,Math.min(1,e));if(n.startsWith("#")&&n.length===7){const i=parseInt(n.slice(1,3),16),s=parseInt(n.slice(3,5),16),r=parseInt(n.slice(5,7),16);return`rgba(${i},${s},${r},${t})`}return n.startsWith("rgba")?n.replace(/[\d.]+\)$/,`${t})`):n.startsWith("rgb(")?n.replace(/^rgb\(/,"rgba(").replace(/\)$/,`,${t})`):n}function _w(n,e,t,i){const s=t.filter(v=>v.kind!=="hline"&&!!v.label);if(!s.length)return;n.save(),n.font=Zi;const r=8,o=5,a=12,l=6,c=14;let u=0;for(const v of s){const p=n.measureText(v.label).width;p>u&&(u=p)}const f=r*2+a+l+u,h=o*2+c*s.length,m=li+4,_=i.priceY0+4;n.fillStyle=e.panelBg,n.fillRect(m,_,f,h),n.textBaseline="middle",n.textAlign="left";for(let v=0;v<s.length;v++){const p=s[v],d=_+o+c*(v+.5),x=m+r;p.kind==="line"?(n.strokeStyle=p.color,n.lineWidth=p.lineWidth??1,n.setLineDash(p.dashed?[3,3]:[]),n.beginPath(),n.moveTo(x,d),n.lineTo(x+a,d),n.stroke(),n.setLineDash([])):p.kind==="band"&&(n.fillStyle=bm(p.color,p.fillAlpha??.2),n.fillRect(x,d-4,a,8),n.strokeStyle=p.color,n.lineWidth=1,n.strokeRect(x+.5,d-4+.5,a-1,7)),n.fillStyle=e.text,n.fillText(p.label,x+a+l,d)}n.restore()}function xw(n,e,t,i,s,r,o,a){const l=Math.floor((r.x-li)/s),c=i.firstIdx+l;if(c<0||c>=t.length)return;const u=t[c];if(!u)return;const f=u.close-u.open,h=u.open!==0?f/u.open*100:0,m=f>=0?"+":"",_=[["O",vs(u.open),void 0],["H",vs(u.high),void 0],["L",vs(u.low),void 0],["C",vs(u.close),void 0],["V",yw(u.volume),void 0],["",`${m}${h.toFixed(2)}%`,f>=0?e.candleBull:e.candleBear]];n.save(),n.font=Zi,n.textBaseline="middle",n.textAlign="left";const v=8,p=4,d=14;let x=v;for(const[T,E]of _){const I=T?`${T} ${E}`:E,y=n.measureText(I).width+12;x+=y}x+=v-12;const b=o.priceY0+4+(a>0?p*2+14*a+4:0),g=li+4;n.fillStyle=e.panelBg,n.fillRect(g,b,x,d+p*2);let D=g+v;for(let T=0;T<_.length;T++){const[E,I,y]=_[T];n.fillStyle=e.text,E&&(n.globalAlpha=.6,n.fillText(E+" ",D,b+p+d/2),n.globalAlpha=1,D+=n.measureText(E+" ").width),y&&(n.fillStyle=y),n.fillText(I,D,b+p+d/2),D+=n.measureText(I).width+12}n.restore()}function yw(n){return!isFinite(n)||n<=0?"0":n>=1e9?(n/1e9).toFixed(2)+"B":n>=1e6?(n/1e6).toFixed(2)+"M":n>=1e3?(n/1e3).toFixed(1)+"K":Math.round(n).toString()}function Mw(n,e,t,i,s,r,o,a,l,c){if(!i.length)return;const u=i.length>1?i[1].start-i[0].start:6e4,f=Math.max(1,u*.5),h=Math.min(i.length,s.firstIdx+s.count),m=9;let _=null;for(const I of t){let y=0,M=i.length-1,R=-1;for(;y<=M;){const $=y+M>>1,Z=i[$].start-I.timestamp;if(Math.abs(Z)<=f){R=$;break}Z<0?y=$+1:M=$-1}if(R<0||R<s.firstIdx||R>=h)continue;const F=bs(R,s.firstIdx,a),O=ti(I.price,r,o.priceY0,o.priceY1);if(Math.abs(l.x-F)<=m&&Math.abs(l.y-O)<=m){_={m:I,x:F,y:O};break}}if(!_)return;const v=tf(_.m.timestamp),p=[`${_.m.kind==="entry"?"▲ ENTRY":"▼ EXIT"}`,`${v}`,`@ ${vs(_.m.price)}`];_.m.label&&p.push(_.m.label),n.save(),n.font=Zi,n.textBaseline="top",n.textAlign="left";const d=6,x=14;let b=0;for(const I of p){const y=n.measureText(I).width;y>b&&(b=y)}const g=b+d*2,D=p.length*x+d*2;let T=_.x+12;T+g>c-Ms&&(T=_.x-12-g);let E=_.y-D/2;E<o.priceY0&&(E=o.priceY0),E+D>o.priceY1&&(E=o.priceY1-D),n.fillStyle=e.panelBgSolid,n.strokeStyle=_.m.kind==="entry"?e.markerEntry:e.markerExit,n.lineWidth=1,n.fillRect(T,E,g,D),n.strokeRect(T+.5,E+.5,g-1,D-1);for(let I=0;I<p.length;I++){const y=p[I];n.fillStyle=I===0?_.m.kind==="entry"?e.markerEntry:e.markerExit:e.text,n.fillText(y,T+d,E+d+I*x)}n.restore()}function Sw(n,e,t,i,s){if(t.length<2)return;const r=t[1].start-t[0].start,o=bw(r);if(!o)return;n.save(),n.font=Zi,n.textBaseline="top",n.textAlign="right";const a=6,l=3,c=n.measureText(o).width,u=i-Ms-a,f=s-Qu+4;n.fillStyle=e.accent,n.fillRect(u-c-a,f-l,c+a*2,14+l*2),n.fillStyle=e.bg.startsWith("rgba(0,0,0,0)")?"#0d1520":e.bg,n.fillText(o,u,f),n.restore()}function bw(n){if(n<=0||!isFinite(n))return"";const e=1e3,t=60*e,i=60*t,s=24*i,r=7*s;return n>=r&&n%r===0?n/r+"W":n>=s&&n%s===0?n/s+"D":n>=i&&n%i===0?n/i+"h":n>=t&&n%t===0?n/t+"m":n>=e&&n%e===0?n/e+"s":Math.round(n/t)+"m"}function ww(n,e,t,i,s,r,o,a){if(!i.length)return;const l=i.length>1?i[1].start-i[0].start:6e4,c=Math.max(1,l*.5),u=Math.min(i.length,s.firstIdx+s.count),f=m=>{let _=0,v=i.length-1;for(;_<=v;){const p=_+v>>1,d=i[p].start-m;if(Math.abs(d)<=c)return p;d<0?_=p+1:v=p-1}return-1},h=7;for(const m of t){const _=f(m.timestamp);if(_<0||_<s.firstIdx||_>=u)continue;const v=bs(_,s.firstIdx,a),p=ti(m.price,r,o.priceY0,o.priceY1);if(p<o.priceY0||p>o.priceY1)continue;const d=m.color??(m.kind==="entry"?e.markerEntry:e.markerExit);n.fillStyle=d,n.strokeStyle=e.panelBgSolid,n.lineWidth=1,n.beginPath(),m.kind==="entry"?(n.moveTo(v,p-h),n.lineTo(v-h,p+h-1),n.lineTo(v+h,p+h-1)):(n.moveTo(v,p+h),n.lineTo(v-h,p-h+1),n.lineTo(v+h,p-h+1)),n.closePath(),n.fill(),n.stroke()}}function Ew(n,e,t,i,s,r=!1){const o=t.max-t.min;if(o<=0)return;const a=i.priceY1-i.priceY0,l=r?Math.max(2,Math.min(4,Math.round(a/36))):6,c=pw(o,l),u=Math.ceil(t.min/c)*c,f=r?ef:Ms;n.font=r?lw:Zi,n.fillStyle=e.text,n.strokeStyle=e.gridline,n.textBaseline="middle",n.textAlign="left",n.lineWidth=1,n.globalAlpha=.7;for(let h=u;h<=t.max;h+=c){const m=ti(h,t,i.priceY0,i.priceY1);m<i.priceY0||m>i.priceY1||(n.beginPath(),n.moveTo(li,Math.round(m)+.5),n.lineTo(s-f,Math.round(m)+.5),n.stroke(),n.fillText(vs(h),s-f+3,m))}n.globalAlpha=1}function Tw(n,e,t,i,s,r){if(i.count<=0||!t.length)return;const a=Math.max(1,Math.floor(i.count/6));n.font=Zi,n.fillStyle=e.text,n.textBaseline="top",n.textAlign="center",n.globalAlpha=.7;const l=Math.min(t.length,i.firstIdx+i.count);for(let c=i.firstIdx;c<l;c+=a){const u=t[c];if(!u)continue;const f=bs(c,i.firstIdx,s);n.fillText(tf(u.start),f,r-Qu+4)}n.globalAlpha=1}function Aw(n,e,t,i,s,r,o,a,l){const c=Math.floor((a.x-li)/o),u=Math.max(0,Math.min(t.length-1,i.firstIdx+c)),f=t[u];if(!f)return;const h=bs(u,i.firstIdx,o);n.save(),n.strokeStyle=e.accent,n.lineWidth=1,n.setLineDash([3,3]),n.globalAlpha=.6,n.beginPath(),n.moveTo(Math.round(h)+.5,r.priceY0),n.lineTo(Math.round(h)+.5,r.volumeY1||r.priceY1),n.stroke();const m=Math.max(r.priceY0,Math.min(r.priceY1,a.y));n.beginPath(),n.moveTo(li,Math.round(m)+.5),n.lineTo(l-Ms,Math.round(m)+.5),n.stroke(),n.setLineDash([]),n.globalAlpha=1;const _=s.max-s.min;if(_>0){const d=s.max-(m-r.priceY0)/(r.priceY1-r.priceY0)*_,x=vs(d);n.font=Zi,n.textBaseline="middle",n.textAlign="left";const b=n.measureText(x).width,g=4,D=2;n.fillStyle=e.accent,n.fillRect(l-Ms+2,m-7-D,b+g*2,14+D*2),n.fillStyle=e.bg.startsWith("rgba(0,0,0,0)")?"#0d1520":e.bg,n.fillText(x,l-Ms+2+g,m)}n.font=Zi,n.textBaseline="top",n.textAlign="center";const v=tf(f.start),p=n.measureText(v).width;n.fillStyle=e.accent,n.fillRect(h-p/2-4,r.volumeY1+2,p+8,14),n.fillStyle=e.bg.startsWith("rgba(0,0,0,0)")?"#0d1520":e.bg,n.fillText(v,h,r.volumeY1+4),n.restore()}const fc=.25,hc=6,ed=8;function wm(n){const e=rl();return e.run(()=>{const t=Te(0),i=Te(0),s=Te(0),r=Te(1),o=Te(null),a=nt(()=>Math.max(1,n.slotW()*r.value));je([n.theme,n.slotW,n.showVolume,n.volumeFraction,()=>{var I;return(I=n.compact)==null?void 0:I.call(n)},()=>n.candles(),()=>{var I;return(I=n.overlays)==null?void 0:I.call(n)},()=>{var I;return(I=n.markers)==null?void 0:I.call(n)}],()=>n.host.redraw(),{deep:!1}),je(()=>{var I;return(I=n.colors)==null?void 0:I.call(n)},()=>n.host.redraw(),{deep:!0}),je(s,()=>n.host.redraw()),je(r,()=>n.host.redraw()),je(o,()=>n.host.redraw()),je(a,()=>n.host.redraw());function l(I,y){t.value=I,i.value=y}function c(I){var O;const y=a.value;if(y<=0)return 0;const M=((O=n.candles())==null?void 0:O.length)??0,R=Math.max(1,Math.floor((t.value||1)/y)),F=Math.max(0,M-R);return Math.max(0,Math.min(I,F*y))}function u(I,y,M,R){if(I!==0||M&&y!==0){const Z=I!==0?I:y;s.value=c(s.value+Z);return}if(y===0)return;const F=n.candles(),O=a.value,$=Math.exp(-y*.0015);if(R>=0&&O>0&&(F!=null&&F.length)){const Z=Math.max(1,Math.floor((t.value||1)/O)),Q=Math.max(0,F.length-Z-Math.floor(s.value/O))+(R-ed)/O,H=Math.max(fc,Math.min(hc,r.value*$));r.value=H;const ie=n.slotW()*H,B=Math.max(1,Math.floor((t.value||1)/ie)),J=Q-(R-ed)/ie,Y=Math.max(0,F.length-B-J);s.value=c(Y*ie)}else r.value=Math.max(fc,Math.min(hc,r.value*$))}let f=!1,h=0,m=0;function _(I){f=!0,h=I,m=s.value,o.value=null}function v(I){return f?(s.value=c(m+(I-h)),!0):!1}function p(){f=!1}const d=()=>f;function x(I,y){f||(o.value=I<0||y<0?null:{x:I,y})}function b(){o.value=null}function g(I){r.value=Math.max(fc,Math.min(hc,r.value*Math.exp(I*.18))),s.value=c(s.value)}function D(I){const y=a.value,M=I.shiftKey?20:3;switch(I.key){case"ArrowLeft":I.preventDefault(),s.value=c(s.value+y*M);break;case"ArrowRight":I.preventDefault(),s.value=c(s.value-y*M);break;case"ArrowUp":I.preventDefault(),g(1);break;case"ArrowDown":I.preventDefault(),g(-1);break;case"Home":I.preventDefault(),s.value=c(Number.MAX_SAFE_INTEGER);break;case"End":I.preventDefault(),s.value=0;break}}function T(I,{dpr:y,glow:M}){var R,F,O,$;Sm(I,{candles:n.candles(),slotW:a.value,scrollX:s.value,theme:n.theme(),glow:M,showVolume:n.showVolume(),volumeFraction:n.volumeFraction(),hover:o.value,overlays:(R=n.overlays)==null?void 0:R.call(n),markers:(F=n.markers)==null?void 0:F.call(n),compact:(O=n.compact)==null?void 0:O.call(n),colors:($=n.colors)==null?void 0:$.call(n),dpr:y})}function E(){e.stop()}return{canvasW:t,canvasH:i,scrollX:s,zoomLevel:r,hover:o,effectiveSlotW:a,setViewport:l,clampScroll:c,wheel:u,panStart:_,panMove:v,panEnd:p,panning:d,hoverAt:x,leave:b,keyDown:D,applyZoom:g,paint:T,dispose:E}})}const Cw=ci({__name:"CathodeCandle",props:{candles:{},theme:{default:"none"},curvature:{default:25},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},showVolume:{type:Boolean,default:!0},volumeFraction:{default:Mm},slotW:{default:8},overlays:{},markers:{},flat:{type:Boolean,default:!1},compact:{type:Boolean,default:!1},colors:{},magnify:{type:Boolean,default:!1}},setup(n){const e=n,t=Te(null),i=Te(null),s={...jt},r=wm({candles:()=>e.candles,theme:()=>e.theme,slotW:()=>e.slotW,showVolume:()=>e.showVolume,volumeFraction:()=>e.volumeFraction,overlays:()=>e.overlays,markers:()=>e.markers,compact:()=>e.compact,colors:()=>e.colors,host:{redraw:()=>v()}});let o=null,a=!1;function l(){if(o){try{o.forceContextLoss()}catch{}try{o.dispose()}catch{}o=null}}let c,u,f=1;const h=new es({paint:(B,{dpr:J,glow:Y})=>r.paint(B,{dpr:J,glow:Y})});function m(){if(!(!i.value||!t.value)){if(e.flat){a=!0,_();return}try{o=new Qs({canvas:i.value,antialias:!1,alpha:!0,preserveDrawingBuffer:!0})}catch{a=!0}if(!a&&!o.getContext()&&(o.dispose(),o=null,a=!0),a){_();return}o.setPixelRatio(1),o.setClearColor(0,0),c=new er,u=new Js(-1,1,1,-1,0,1),c.add(new Bt(new en(2,2),h.material)),_()}}function _(){if(!t.value||!o&&!a)return;const B=t.value.clientWidth,J=t.value.clientHeight;!B||!J||h.resize(B,J)&&(h.setScreenSize(B,J),f=h.dpr,r.setViewport(B,J),o?(o.setPixelRatio(f),o.setSize(B,J)):i.value&&(i.value.width=Math.round(B*f),i.value.height=Math.round(J*f),i.value.style.width=B+"px",i.value.style.height=J+"px"),v())}function v(){if(!h.canvas.width)return;if(a){if(!i.value)return;h.paintOnly(!1);const J=i.value.getContext("2d");J&&(J.clearRect(0,0,i.value.width,i.value.height),J.drawImage(h.canvas,0,0));return}if(!o)return;const B=e.theme==="paper";h.setLook({curvature:e.curvature,scanlines:e.scanlines&&!B,vignette:!B,magnify:e.magnify}),h.setLens(e.magnify?s:null),h.syncUniforms(),h.paint(e.glow),o.render(c,u)}je(()=>e.curvature,()=>v()),je(()=>e.scanlines,()=>v()),je(()=>e.glow,()=>v()),je(()=>e.magnify,B=>{B||(s.x=jt.x,s.y=jt.y),v()}),je(()=>e.flat,()=>{console.warn("[CathodeCandle] `flat` is mount-time only; remount the component (e.g. with :key) to switch pipelines.")});let p=null,d=null,x=0;const b=Hi("cathodeResetTick",Te(0));je(b,()=>g());function g(){cancelAnimationFrame(x),x=requestAnimationFrame(_)}function D(B){B.preventDefault()}function T(){o==null||o.dispose(),o=null,a=!1,m()}function E(B){if(!i.value)return[-1,-1];const J=i.value.getBoundingClientRect();return[B.clientX-J.left,B.clientY-J.top]}function I(B){const[J]=E(B);r.wheel(B.deltaX,B.deltaY,B.shiftKey,J)}function y(B){B.button===0&&(r.panStart(B.clientX),t.value&&t.value.focus())}function M(B){r.keyDown(B)}function R(B){r.panMove(B.clientX)}function F(){r.panEnd()}function O(B){B.touches.length===1&&r.panStart(B.touches[0].clientX)}function $(B){!r.panning()||B.touches.length!==1||(B.preventDefault(),r.panMove(B.touches[0].clientX))}function Z(){r.panEnd()}function q(B){if(e.magnify&&i.value){const fe=Ho(B,i.value);s.x=fe.x,s.y=fe.y,v()}const[J,Y]=E(B);r.hoverAt(J,Y)}function Q(){r.leave(),s.x=jt.x,s.y=jt.y,v()}Sn(()=>{document.addEventListener("mousemove",R),document.addEventListener("mouseup",F),mn(()=>{var B;m(),i.value&&(i.value.addEventListener("webglcontextlost",D),i.value.addEventListener("webglcontextrestored",T)),t.value&&(p=new ResizeObserver(()=>_()),p.observe(t.value),d=new IntersectionObserver(J=>{J.some(Y=>Y.isIntersecting)&&g()}),d.observe(t.value)),window.addEventListener("resize",g),(B=window.visualViewport)==null||B.addEventListener("resize",g)})}),kn(()=>{var B,J,Y;document.removeEventListener("mousemove",R),document.removeEventListener("mouseup",F),(B=i.value)==null||B.removeEventListener("webglcontextlost",D),(J=i.value)==null||J.removeEventListener("webglcontextrestored",T),p==null||p.disconnect(),d==null||d.disconnect(),window.removeEventListener("resize",g),(Y=window.visualViewport)==null||Y.removeEventListener("resize",g),cancelAnimationFrame(x),l(),r.dispose(),h.dispose()});const H=nt(()=>Gr[e.theme]??Gr.none),ie=nt(()=>({background:H.value.bg}));return(B,J)=>(Ze(),pt("div",{ref_key:"wrapEl",ref:t,class:"cathode-candle-wrap",style:On(ie.value),tabindex:"0",onKeydown:M},[Pe("canvas",{ref_key:"canvasEl",ref:i,class:"cathode-candle-canvas",onWheel:Vs(I,["prevent"]),onMousedown:y,onMousemove:q,onMouseleave:Q,onTouchstartPassive:O,onTouchmove:$,onTouchend:Z,onTouchcancel:Z},null,544)],36))}}),td=ui(Cw,[["__scopeId","data-v-f2099684"]]),Rw=["disabled"],Pw=ci({__name:"CathodeTerminal",props:{entries:{},theme:{default:"none"},curvature:{default:25},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},showTimestamps:{type:Boolean,default:!0},formatTs:{},wordWrap:{type:Boolean,default:!0},autoscroll:{type:Boolean,default:!0},maxLines:{default:0},prompt:{default:"→ "},disabled:{type:Boolean,default:!1},busy:{type:Boolean,default:!1},historyLimit:{default:100},magnify:{type:Boolean,default:!1}},emits:["submit"],setup(n,{expose:e,emit:t}){const i=n,s=t,r=Te(null),o=Te(null),a=Te(""),l=Te([]),c=Te(-1);let u="";function f(D){D.trim()&&(l.value.length&&l.value[l.value.length-1]===D||(l.value.push(D),l.value.length>i.historyLimit&&l.value.splice(0,l.value.length-i.historyLimit)))}function h(D){if(!i.disabled){if(D.key==="Enter"){D.preventDefault();const T=a.value;T.trim()&&f(T),c.value=-1,a.value="",s("submit",T);return}if(D.key==="ArrowUp"){if(!l.value.length)return;D.preventDefault(),c.value===-1?(u=a.value,c.value=l.value.length-1):c.value>0&&c.value--,a.value=l.value[c.value];return}if(D.key==="ArrowDown"){if(c.value===-1)return;D.preventDefault(),c.value<l.value.length-1?(c.value++,a.value=l.value[c.value]):(c.value=-1,a.value=u,u="");return}}}const m=Te(!0);let _=null;function v(){_||(_=setInterval(()=>{m.value=!m.value},530))}function p(){_&&(clearInterval(_),_=null),m.value=!0}const d=nt(()=>{let D;return i.disabled?D=" ":i.busy?D="█":D=m.value?"█":" ",{level:"info",text:`${i.prompt}${a.value}${D}`}}),x=nt(()=>[...i.entries,d.value]);function b(){var D;i.disabled||(D=o.value)==null||D.focus()}je(()=>i.busy,(D,T)=>{T&&!D&&!i.disabled&&mn(()=>{var E;return(E=o.value)==null?void 0:E.focus()})});function g(){var D;(D=o.value)==null||D.focus()}return e({focus:g}),Sn(()=>{v(),i.disabled||requestAnimationFrame(()=>{var D;return(D=o.value)==null?void 0:D.focus()})}),kn(()=>{p()}),(D,T)=>(Ze(),pt("div",{ref_key:"wrapEl",ref:r,class:"cathode-terminal-wrap",onClick:b},[Ct(Mu,{entries:x.value,theme:n.theme,curvature:n.curvature,scanlines:n.scanlines,glow:n.glow,magnify:n.magnify,"show-timestamps":n.showTimestamps,"format-ts":n.formatTs,"word-wrap":n.wordWrap,autoscroll:n.autoscroll,"max-lines":n.maxLines},null,8,["entries","theme","curvature","scanlines","glow","magnify","show-timestamps","format-ts","word-wrap","autoscroll","max-lines"]),Ht(Pe("input",{ref_key:"inputEl",ref:o,"onUpdate:modelValue":T[0]||(T[0]=E=>a.value=E),disabled:n.disabled||n.busy,class:"cathode-terminal-input-hidden",spellcheck:"false",autocomplete:"off",autocorrect:"off",autocapitalize:"off",type:"text","data-testid":"ct-input",onKeydown:h},null,40,Rw),[[Cp,a.value]])],512))}}),nd=ui(Pw,[["__scopeId","data-v-a2b39934"]]),nf=Te(0),Su=28;let bu=10,Za="cathode.layout",Ja=!1;const tn=Te({});function Dw(n,e="cathode.layout"){if(!Ja){Ja=!0,Za=e;try{const t=localStorage.getItem(Za);if(t){tn.value=JSON.parse(t),id();return}}catch{}tn.value={...n},id()}}function id(){let n=10;for(const e of Object.values(tn.value))typeof(e==null?void 0:e.zIndex)=="number"&&e.zIndex>n&&(n=e.zIndex);bu=n}function tr(){localStorage.setItem(Za,JSON.stringify(tn.value))}function Lw(n){Ja=!1,localStorage.removeItem(Za),tn.value={...n},tr(),Ja=!0,nf.value++}function Em(n){bu++,tn.value[n]&&(tn.value[n].zIndex=bu)}function Iw(n,e){tn.value[n].visible=e,tr()}function Uw(n,e){tn.value[n].minimized=e,e&&(tn.value[n].maximized=!1),tr()}function Fw(n,e){tn.value[n].maximized=e,e&&(tn.value[n].minimized=!1,Em(n)),tr()}function Nw(n,e,t){tn.value[n].x=Math.round(e),tn.value[n].y=Math.round(t),tr()}function Ow(n,e,t){tn.value[n].w=Math.round(e),tn.value[n].h=Math.round(t),tr()}function Tm(){return{containers:tn,TITLEBAR_H:Su,load:Dw,save:tr,reset:Lw,bringToFront:Em,setVisible:Iw,setMinimized:Uw,setMaximized:Fw,updatePos:Nw,updateSize:Ow}}const Bw={class:"ws-toolbar"},kw={key:0,class:"ws-restore-menu"},zw={key:0,class:"ws-restore-empty"},Hw=["onClick"],Vw=ci({__name:"CathodeWorkspace",props:{storageKey:{},initialLayout:{},containerTitles:{}},setup(n){const e=n,{containers:t,load:i,reset:s,setVisible:r}=Tm(),o=Te(null);Sc("cathodeWorkspace",o),Sc("cathodeResetTick",nf),Sn(()=>{if(!o.value)return;const{clientWidth:p,clientHeight:d}=o.value,x=e.initialLayout??{};i(x,e.storageKey??"cathode.layout");const b=Object.keys(t.value)[0];b&&a(b)});function a(p){var x;document.querySelectorAll(".cc").forEach(b=>b.classList.remove("cc-focused"));const d=(x=o.value)==null?void 0:x.querySelector(`#cc-${p}`);d&&d.classList.add("cc-focused")}function l(){!o.value||!e.initialLayout||s(e.initialLayout)}function c(p){const d=p.target.closest(".cc");d&&(document.querySelectorAll(".cc").forEach(x=>x.classList.remove("cc-focused")),d.classList.add("cc-focused"))}const u=Te(!1),f=()=>Object.entries(t.value).filter(([,p])=>!p.visible).map(([p])=>p);function h(p){r(p,!0),u.value=!1}function m(p){if(!u.value)return;const d=p.target;!d.closest(".ws-restore-menu")&&!d.closest(".ws-btn-restore")&&(u.value=!1)}function _(p){p.key==="Escape"&&(u.value=!1)}Sn(()=>{document.addEventListener("click",m),document.addEventListener("keydown",_)}),kn(()=>{document.removeEventListener("click",m),document.removeEventListener("keydown",_)});function v(p){var d;return((d=e.containerTitles)==null?void 0:d[p])??p}return(p,d)=>(Ze(),pt("div",{ref_key:"workspaceEl",ref:o,class:"cathode-workspace",onMousedown:c},[wc(p.$slots,"default",{},void 0),wc(p.$slots,"overlay",{},void 0),Pe("div",Bw,[n.initialLayout?(Ze(),pt("button",{key:0,class:"ws-btn",title:"Reset all panels to default layout",onClick:l}," ↺ Reset Layout ")):Gt("",!0),d[1]||(d[1]=Pe("div",{class:"ws-sep"},null,-1)),Pe("button",{class:"ws-btn ws-btn-restore",title:"Restore a closed panel",onClick:d[0]||(d[0]=x=>u.value=!u.value)}," ⊞ Restore Panel ")]),Ct(Fv,{name:"menu"},{default:Bs(()=>[u.value?(Ze(),pt("div",kw,[d[3]||(d[3]=Pe("div",{class:"ws-restore-title"},"Closed Panels",-1)),f().length?Gt("",!0):(Ze(),pt("div",zw," No closed panels ")),(Ze(!0),pt(un,null,Gg(f(),x=>(Ze(),pt("div",{key:x,class:"ws-restore-item",onClick:b=>h(x)},[d[2]||(d[2]=Pe("span",{class:"ws-restore-icon"},"⊞",-1)),Pt(" "+ln(v(x)),1)],8,Hw))),128))])):Gt("",!0)]),_:1})],544))}}),Gw=ui(Vw,[["__scopeId","data-v-5838d04b"]]),Ww=["id"],Xw={class:"cc-title"},Yw={key:0,class:"cc-size-badge"},$w={class:"cc-controls"},qw=["title"],Kw={class:"cc-body"},jw=200,Zw=80,sd=60,Jw=ci({__name:"CathodeContainer",props:{id:{},title:{},curvature:{},canvas:{type:Boolean}},setup(n){const e=n,{containers:t,bringToFront:i,setVisible:s,setMinimized:r,setMaximized:o,updatePos:a,updateSize:l}=Tm(),c=Hi("cathodeWorkspace",Te(null)),u=nt(()=>t.value[e.id]),f=nt(()=>{const B=u.value,J=e.curvature??0;if(!B)return{};const Y={"--curvature":Math.abs(J)};return B.maximized?{...Y,left:"0px",top:"0px",width:"100%",height:"100%",zIndex:B.zIndex}:{...Y,left:B.x+"px",top:B.y+"px",width:B.w+"px",height:B.minimized?Su+"px":B.h+"px",zIndex:B.zIndex,display:B.visible?"flex":"none"}});let h=!1,m=0,_=0;function v(B){var fe;if(B.target.closest(".cc-btn")||u.value.maximized)return;i(e.id),h=!0;const J=(fe=c.value)==null?void 0:fe.querySelector(`#cc-${e.id}`);if(!J)return;const Y=J.getBoundingClientRect();m=B.clientX-Y.left,_=B.clientY-Y.top,document.addEventListener("mousemove",p),document.addEventListener("mouseup",d),B.preventDefault()}function p(B){var de;if(!h||!c.value)return;const J=c.value.getBoundingClientRect(),Y=((de=u.value)==null?void 0:de.w)??300;let fe=B.clientX-J.left-m,te=B.clientY-J.top-_;fe=Math.max(sd-Y,Math.min(J.width-sd,fe)),te=Math.max(0,Math.min(J.height-Su,te)),a(e.id,fe,te)}function d(){h=!1,document.removeEventListener("mousemove",p),document.removeEventListener("mouseup",d)}let x=!1,b=0,g=0,D=0,T=0;const E=Te("");function I(B){u.value.maximized||(i(e.id),x=!0,b=B.clientX,g=B.clientY,D=u.value.w,T=u.value.h,document.addEventListener("mousemove",y),document.addEventListener("mouseup",M),B.preventDefault(),B.stopPropagation())}function y(B){if(!x)return;const J=Math.max(jw,D+(B.clientX-b)),Y=Math.max(Zw,T+(B.clientY-g));l(e.id,J,Y),E.value=`${Math.round(J)}×${Math.round(Y)}`}function M(){x=!1,E.value="",document.removeEventListener("mousemove",y),document.removeEventListener("mouseup",M),R.value++}const R=Te(0);je(nf,()=>{R.value++}),kn(()=>{var B;document.removeEventListener("mousemove",p),document.removeEventListener("mouseup",d),document.removeEventListener("mousemove",y),document.removeEventListener("mouseup",M),(B=F.value)==null||B.removeEventListener("scroll",$),Z()});const F=Te(null);function O(B){if(e.canvas)return[];const J=B.children[0];return J?Array.from(J.children):[]}function $(){const B=F.value,J=e.curvature??0;if(!B)return;const Y=O(B);if(!Y.length)return;const fe=B.clientHeight,te=fe/2,de=J*.0038;Y.forEach(Me=>{if(!Me.dataset.origFs){const he=getComputedStyle(Me);Me.dataset.origFs=he.fontSize,Me.dataset.origLh=he.lineHeight}if(J===0){Me.style.fontSize="",Me.style.lineHeight="";return}const _e=Me.getBoundingClientRect(),Be=B.getBoundingClientRect(),Ge=_e.top-Be.top+_e.height/2,We=Math.min(1,Math.abs(Ge-te)/(fe/2)),Se=1+de*Math.cos(We*Math.PI/2),P=parseFloat(Me.dataset.origFs),N=Me.dataset.origLh,A=N==="normal"?P*1.4:parseFloat(N);isNaN(P)||(Me.style.fontSize=`${(P*Se).toFixed(2)}px`),isNaN(A)||(Me.style.lineHeight=`${(A*Se).toFixed(2)}px`)})}function Z(){const B=F.value;B&&O(B).forEach(J=>{J.style.fontSize="",J.style.lineHeight="",delete J.dataset.origFs,delete J.dataset.origLh})}je(()=>e.curvature,B=>{(B??0)===0?Z():$()}),Sn(()=>{var B;(B=F.value)==null||B.addEventListener("scroll",$,{passive:!0}),mn($)});function q(){r(e.id,!u.value.minimized),mn(()=>{R.value++})}function Q(){o(e.id,!u.value.maximized),mn(()=>{R.value++})}function H(){s(e.id,!1)}function ie(){i(e.id)}return(B,J)=>u.value&&u.value.visible?(Ze(),pt("div",{key:0,id:`cc-${n.id}`,class:Vt(["cc",{"cc-minimized":u.value.minimized,"cc-maximized":u.value.maximized,"cc-has-canvas":n.canvas}]),style:On(f.value),onMousedown:ie},[Pe("div",{class:"cc-titlebar",onMousedown:v},[J[0]||(J[0]=Pe("span",{class:"cc-status-dot"},null,-1)),Pe("span",Xw,ln(n.title),1),E.value?(Ze(),pt("span",Yw,ln(E.value),1)):Gt("",!0),Pe("div",$w,[Pe("button",{class:"cc-btn",title:"Minimize",onClick:Vs(q,["stop"])},"─"),Pe("button",{class:"cc-btn cc-btn-max",title:u.value.maximized?"Restore":"Maximize",onClick:Vs(Q,["stop"])},ln(u.value.maximized?"⤡":"⤢"),9,qw),Pe("button",{class:"cc-btn cc-btn-close",title:"Close",onClick:Vs(H,["stop"])},"✕")])],32),Ht(Pe("div",Kw,[Pe("div",{ref_key:"bodyEl",ref:F,class:"cc-screen",onScroll:$},[wc(B.$slots,"default",{resizeKey:R.value},void 0),J[1]||(J[1]=Pe("div",{class:"cc-shine"},null,-1))],544)],512),[[fs,!u.value.minimized]]),!u.value.minimized&&!u.value.maximized?(Ze(),pt("div",{key:0,class:"cc-resize",onMousedown:Vs(I,["stop"])},null,32)):Gt("",!0)],46,Ww)):Gt("",!0)}}),va=ui(Jw,[["__scopeId","data-v-ca0af4ca"]]),Qw=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,eE=`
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
`,tE=100,nE=ci({__name:"CathodeLoader",props:{theme:{default:"none"},curvature:{default:25},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},label:{default:"BOOTING"}},setup(n){const e=n,t={none:{bg:"rgba(0,0,0,0)",text:"#33ff77",cursor:"#33ff77"},phosphor:{bg:"#060d06",text:"#33ff33",cursor:"#80ff80"},amber:{bg:"#0a0700",text:"#ffb000",cursor:"#ffd060"},paper:{bg:"rgba(0,0,0,0)",text:"#222222",cursor:"#158cba"}},i=Te(null),s=Te(null);let r=null,o=!1;function a(){if(r){try{r.forceContextLoss()}catch{}try{r.dispose()}catch{}r=null}}let l,c,u,f,h,m=null,_=0;function v(T){T-_>=tE&&(x(),_=T),m=requestAnimationFrame(v)}function p(){if(!i.value||!h)return;const T=i.value.clientWidth,E=i.value.clientHeight;T<=0||E<=0||h.width===T&&h.height===E||(h.width=T,h.height=E,r&&r.setSize(T,E,!1),s.value&&(s.value.width=T,s.value.height=E,s.value.style.width=T+"px",s.value.style.height=E+"px"))}function d(){if(!(h!=null&&h.width))return;const T=h.getContext("2d");if(!T)return;const E=h.width,I=h.height,y=t[e.theme]??t.none;T.clearRect(0,0,E,I),T.fillStyle=y.bg,T.fillRect(0,0,E,I);const M=Date.now(),R=(M/500|0)%2===0,F=(M/400|0)%4;T.font=`bold ${Math.max(14,Math.min(E,I)*.06)}px monospace`,T.textAlign="center",T.textBaseline="middle",T.fillStyle=y.text,e.glow&&(T.shadowColor=y.text,T.shadowBlur=14);const O=".".repeat(F).padEnd(3," "),$=`${e.label}${O}`;if(T.fillText($,E/2,I/2),T.shadowBlur=0,R){const Z=T.measureText($),q=T.measureText("M").width,Q=parseFloat(T.font),H=E/2+Z.width/2+4,ie=I/2-Q/2+2;T.fillStyle=y.cursor,e.glow&&(T.shadowColor=y.cursor,T.shadowBlur=12),T.fillRect(H,ie,q*.7,Q*.95),T.shadowBlur=0}}function x(){if(!h)return;if(d(),o){if(!s.value)return;const E=s.value.getContext("2d");E&&E.drawImage(h,0,0);return}if(!r||!u||!f)return;const T=e.theme==="paper";u.uniforms.uStrength.value=js(e.curvature),u.uniforms.uScanlines.value=e.scanlines&&!T?1:0,u.uniforms.uVignette.value=T?0:1,f.needsUpdate=!0,r.render(l,c)}function b(){if(!(!s.value||!i.value)){h=document.createElement("canvas");try{r=new Qs({canvas:s.value,antialias:!1,alpha:!0})}catch{o=!0}if(!o&&!r.getContext()&&(r.dispose(),r=null,o=!0),o){p();return}r.setPixelRatio(1),r.setClearColor(0,0),l=new er,c=new Js(-1,1,1,-1,0,1),f=new ys(h),f.minFilter=Zt,f.magFilter=Zt,u=new Yn({uniforms:{uTex:{value:f},uStrength:{value:0},uScanlines:{value:1},uVignette:{value:1}},vertexShader:Qw,fragmentShader:eE,transparent:!0}),l.add(new Bt(new en(2,2),u)),p()}}let g=null;Sn(()=>{b(),x(),m=requestAnimationFrame(v),i.value&&(g=new ResizeObserver(()=>p()),g.observe(i.value))}),kn(()=>{m!==null&&cancelAnimationFrame(m),g==null||g.disconnect(),a(),f==null||f.dispose(),u==null||u.dispose()}),je(()=>[e.theme,e.curvature,e.scanlines,e.glow,e.label],()=>x());const D=nt(()=>({background:(t[e.theme]??t.none).bg}));return(T,E)=>(Ze(),pt("div",{ref_key:"wrapEl",ref:i,class:"cathode-loader-wrap",style:On(D.value)},[Pe("canvas",{ref_key:"canvasEl",ref:s,class:"cathode-loader-canvas"},null,512)],4))}}),Li=ui(nE,[["__scopeId","data-v-d00e5f47"]]),Am=22,Cm=6;function sf(n){const e=Math.max(1,Math.floor(n.width/n.minCellW)),t=Math.floor(n.width/e),i=Math.round(t*n.cellAspect),s=Am+i+Cm;return{rects:Array.from({length:n.count},(o,a)=>({x:a%e*t,y:Math.floor(a/e)*s-n.scrollY,w:t,h:s})),rowH:s,totalH:Math.ceil(n.count/e)*s,cols:e}}function wu(n,e,t){return e<0?-1:n.findIndex(i=>e>=i.x&&e<i.x+i.w&&t>=i.y&&t<i.y+i.h)}const Rm=(n,e)=>Math.max(0,n-e);function iE(n,e,t,i,s){const r=t.candles[t.candles.length-1],o=`${i}x${s}@${e.dpr}|${t.candles.length}|${r?r.start+":"+r.close:0}|${e.theme}|${e.glow}|${e.showVolume}|${e.slotW}`,a=n.get(t.id);if(a&&a.key===o)return a.canvas;const l=(a==null?void 0:a.canvas)??document.createElement("canvas");l.width=Math.round(i*e.dpr),l.height=Math.round(s*e.dpr);const c=Math.max(1.5,Math.min(e.slotW,i/Math.max(1,t.candles.length))),u=i<260&&t.overlays?t.overlays.map(f=>({...f,label:""})):t.overlays;return Sm(l,{candles:t.candles,slotW:c,scrollX:Math.max(0,t.candles.length*c-i),theme:e.theme,glow:e.glow,showVolume:e.showVolume,volumeFraction:e.volumeFraction,hover:null,overlays:u,compact:!0,colors:e.colors,dpr:e.dpr}),n.set(t.id,{canvas:l,key:o}),l}function Pm(n,e,t){if(!n.width)return;const i=n.getContext("2d");if(!i)return;const s=e.dpr,r={...Gr[e.theme]??Gr.none,...e.colors??{}};i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,n.width,n.height),r.bg&&r.bg!=="rgba(0,0,0,0)"&&(i.fillStyle=r.bg,i.fillRect(0,0,n.width,n.height)),i.setTransform(s,0,0,s,0,0);const{rects:o}=sf({count:e.cells.length,width:n.width/s,minCellW:e.minCellW,cellAspect:e.cellAspect,scrollY:e.scrollY}),a=Am,l=Cm;i.font="600 11px ui-monospace, SFMono-Regular, monospace",i.textBaseline="middle";for(let c=0;c<e.cells.length;c++){const u=e.cells[c],f=o[c];if(f.y+f.h<0||f.y>n.height/s)continue;const h=f.x+l/2,m=f.w-l;i.strokeStyle=u.open?r.candleBull:r.gridline,i.lineWidth=c===e.hoveredCell?2:1,i.strokeRect(h+.5,f.y+.5,m-1,f.h-l-1),i.save(),i.beginPath(),i.rect(h,f.y,m,a),i.clip();const _=f.y+a/2+1,v=u.note?i.measureText(u.note).width+(u.open?22:12):u.open?16:0,p=u.badge?i.measureText(u.badge).width+6:0,d=m-14-p-v;let x=u.title;if(i.measureText(x).width>d){for(;x.length>1&&i.measureText(x+"…").width>d;)x=x.slice(0,-1);x+="…"}let b=h+7;i.fillStyle=r.text,i.textAlign="left",i.fillText(x,b,_),b+=i.measureText(x).width+6,u.badge&&(i.fillStyle=r.accent,i.fillText(u.badge,b,_)),u.note&&(i.textAlign="right",i.fillStyle=u.noteColor||r.accent,i.fillText(u.note,h+m-(u.open?16:7),_),i.textAlign="left"),i.restore(),u.open&&(i.fillStyle=r.candleBull,i.beginPath(),i.arc(h+m-9,f.y+a/2+1,3,0,Math.PI*2),i.fill());const g=f.y+a,D=f.h-a-l;u.candles.length?i.drawImage(iE(t,e,u,m-2,D-1),h+1,g,m-2,D-1):(i.fillStyle=r.accent,i.textAlign="center",i.fillText("· · ·",h+m/2,g+D/2),i.textAlign="left")}}const sE=`
  varying vec2 vUv;
  void main() {
    vUv         = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,rE=ci({__name:"CathodeCandleGrid",props:{cells:{},theme:{default:"none"},curvature:{default:0},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},magnify:{type:Boolean,default:!1},showVolume:{type:Boolean,default:!0},volumeFraction:{default:.22},slotW:{default:3},colors:{},bendField:{type:Boolean,default:!0},minCellW:{default:210},cellAspect:{default:.6}},emits:["cell-click"],setup(n,{emit:e}){const t=n,i=e,s=Te(null),r=Te(null),o=Te(-1),a=Te(0),l={...jt};let c=Math.min(typeof window<"u"&&window.devicePixelRatio||1,2),u=null,f=!1;function h(){if(u){try{u.forceContextLoss()}catch{}try{u.dispose()}catch{}u=null}}let m,_,v,p,d;const x=Te(0),b=Te(0),g=`
  uniform sampler2D uTex;
  uniform float     uStrength;
  uniform float     uScanlines;
  uniform float     uVignette;
  ${dm}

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

  ${pm}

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

    ${mm}

    gl_FragColor = color;
  }
`;function D(){if(!(!r.value||!s.value)){d=document.createElement("canvas");try{u=new Qs({canvas:r.value,antialias:!1,alpha:!0,preserveDrawingBuffer:!0})}catch{f=!0}if(!f&&!u.getContext()&&(u.dispose(),u=null,f=!0),f){T();return}u.setPixelRatio(c),u.setClearColor(0,0),m=new er,_=new Js(-1,1,1,-1,0,1),p=new ys(d),p.minFilter=Zt,p.magFilter=Zt,v=new Yn({uniforms:{uTex:{value:p},uStrength:{value:0},uScanlines:{value:1},uVignette:{value:1},...gm()},vertexShader:sE,fragmentShader:g,transparent:!0}),m.add(new Bt(new en(2,2),v)),T()}}function T(){if(!s.value||!u&&!f)return;const H=s.value.clientWidth,ie=s.value.clientHeight;if(!H||!ie)return;x.value=H,b.value=ie,c=Math.min(window.devicePixelRatio||1,2);const B=t.bendField?Math.round(H*fm(t.curvature)):H,J=Math.round(B*c),Y=Math.round(ie*c),fe=d.width!==J||d.height!==Y;d.width=J,d.height=Y,u?(fe&&p&&(p.dispose(),p=new ys(d),p.minFilter=Zt,p.magFilter=Zt,v.uniforms.uTex.value=p),u.setPixelRatio(c),u.setSize(H,ie)):r.value&&(r.value.width=Math.round(H*c),r.value.height=Math.round(ie*c),r.value.style.width=H+"px",r.value.style.height=ie+"px"),M()}function E(){return sf({count:t.cells.length,width:((d==null?void 0:d.width)||0)/c,minCellW:t.minCellW,cellAspect:t.cellAspect,scrollY:a.value})}const I=()=>Rm(E().totalH,((d==null?void 0:d.height)||0)/c),y=new Map;function M(){var H;if(d!=null&&d.width){if(Pm(d,{cells:t.cells,theme:t.theme,glow:t.glow,showVolume:t.showVolume,volumeFraction:t.volumeFraction,slotW:t.slotW,colors:t.colors,hoveredCell:o.value,scrollY:a.value,minCellW:t.minCellW,cellAspect:t.cellAspect,dpr:c},y),f){const ie=(H=r.value)==null?void 0:H.getContext("2d");ie&&r.value&&ie.drawImage(d,0,0,d.width,d.height,0,0,r.value.width,r.value.height);return}!u||!v||!p||(v.uniforms.uStrength.value=js(t.curvature),v.uniforms.uScanlines.value=t.scanlines&&t.theme!=="paper"?1:0,v.uniforms.uVignette.value=t.theme==="paper"?0:1,vm(v,t.magnify,l,x.value||d.width,b.value||d.height),p.needsUpdate=!0,u.render(m,_))}}function R(H){if(!r.value)return[-1,-1];const ie=r.value.getBoundingClientRect();return um(H.clientX-ie.left,H.clientY-ie.top,ie.width,ie.height,js(t.curvature),((d==null?void 0:d.width)||ie.width)/c,((d==null?void 0:d.height)||ie.height)/c)}function F(H,ie){return wu(E().rects,H,ie)}function O(H){const[ie,B]=R(H),J=F(ie,B);J>=0&&i("cell-click",t.cells[J].id)}function $(H){if(t.magnify&&r.value){const Y=Ho(H,r.value);l.x=Y.x,l.y=Y.y}const[ie,B]=R(H),J=F(ie,B);J!==o.value?(o.value=J,M()):t.magnify&&M(),r.value&&(r.value.style.cursor=J>=0?"pointer":"default")}function Z(){o.value=-1,l.x=jt.x,l.y=jt.y,M()}function q(H){const ie=I();ie<=0||(H.preventDefault(),a.value=Math.max(0,Math.min(ie,a.value+H.deltaY)),M())}let Q=null;return Sn(()=>{D(),Q=new ResizeObserver(()=>T()),s.value&&Q.observe(s.value)}),kn(()=>{Q==null||Q.disconnect(),h(),y.clear()}),je(()=>[t.curvature,t.bendField],()=>mn(T)),je(()=>[t.cells,t.theme,t.glow,t.scanlines,t.showVolume,t.magnify],()=>{a.value=Math.min(a.value,I()),M()},{deep:!1}),(H,ie)=>(Ze(),pt("div",{ref_key:"wrapEl",ref:s,class:"cathode-candle-grid-wrap"},[Pe("canvas",{ref_key:"canvasEl",ref:r,onClick:O,onMousemove:$,onMouseleave:Z,onWheel:q},null,544)],512))}}),oE=ui(rE,[["__scopeId","data-v-f4e5e064"]]),Qa={none:{bg:"rgba(0,0,0,0)",text:"#f0f8ff",dim:"#a0b8d0",left:"#ff9a9a",right:"#a0e8c0",neutral:"#a0b8d0",warn:"#ffd890",surface:"rgba(255,255,255,0.05)",border:"#2a3a50"},paper:{bg:"rgba(0,0,0,0)",text:"#222222",dim:"#888888",left:"#c0392b",right:"#1a8038",neutral:"#888888",warn:"#a06000",surface:"rgba(0,0,0,0.035)",border:"#dee2e6"},phosphor:{bg:"#060d06",text:"#80ff80",dim:"#3fbf3f",left:"#ff8080",right:"#a0ffa0",neutral:"#3fbf3f",warn:"#ffe66d",surface:"rgba(51,255,51,0.05)",border:"#0a250a"},amber:{bg:"#0a0700",text:"#ffd060",dim:"#b08020",left:"#ff8a5a",right:"#ffe6a0",neutral:"#b08020",warn:"#ff9f40",surface:"rgba(255,176,0,0.06)",border:"#3a2a00"}},rd=(n,e)=>e==="left"?n.left:e==="right"?n.right:!e||e==="neutral"?n.dim:e,kt="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",Rt=12;function dc(n,e,t){const i=[];for(const s of e.split(`
`)){let r="";for(const o of s.split(" ")){const a=r?`${r} ${o}`:o;r&&n.measureText(a).width>t?(i.push(r),r=o):r=a}i.push(r)}return i}function ao(n,e,t,i,s,r){const o=Math.min(r,i/2,s/2);n.beginPath(),n.moveTo(e+o,t),n.lineTo(e+i-o,t),n.quadraticCurveTo(e+i,t,e+i,t+o),n.lineTo(e+i,t+s-o),n.quadraticCurveTo(e+i,t+s,e+i-o,t+s),n.lineTo(e+o,t+s),n.quadraticCurveTo(e,t+s,e,t+s-o),n.lineTo(e,t+o),n.quadraticCurveTo(e,t,e+o,t),n.closePath()}function Dm(n,e){var E,I;const t=n.getContext("2d");if(!t)return 0;const i=e.dpr||1,s=n.width/i,r=n.height/i,o={...Qa[e.theme]??Qa.none,...e.colors??{}};t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,n.width,n.height),t.setTransform(i,0,0,i,0,0),t.fillStyle=o.bg,t.fillRect(0,0,s,r);const a=y=>y>0?o.right:y<0?o.left:o.neutral,l=a(e.value),c=(y,M=10)=>{e.glow&&(t.shadowColor=y,t.shadowBlur=M)},u=()=>{t.shadowBlur=0,t.shadowColor="transparent"},f=Math.max(40,s-Rt*2);let h=Rt;t.textBaseline="alphabetic",t.textAlign="left";const m=e.readout??`${e.value>0?"+":""}${e.value}`;t.font=`800 34px ${kt}`;const _=t.measureText(m).width;t.fillStyle=l,c(l,14),t.fillText(m,Rt,h+30),u();const v=Rt+_+14;e.stance&&(t.font=`700 14px ${kt}`,t.fillStyle=l,c(l,8),t.fillText(e.stance.toUpperCase(),v,h+15),u()),e.sub&&(t.font=`11px ${kt}`,t.fillStyle=o.dim,t.fillText(e.sub,v,h+31)),h+=48,t.font=`700 9px ${kt}`;const p=e.leftLabel.toUpperCase(),d=e.rightLabel.toUpperCase(),x=t.measureText(p).width,b=t.measureText(d).width,g=Rt+x+8,D=s-Rt-b-8,T=h+10;if(t.fillStyle=o.left,t.fillText(p,Rt,T+3),t.fillStyle=o.right,t.textAlign="right",t.fillText(d,s-Rt,T+3),t.textAlign="left",D-g>24){const y=t.createLinearGradient(g,0,D,0);y.addColorStop(0,o.left),y.addColorStop(.45,o.surface),y.addColorStop(.55,o.surface),y.addColorStop(1,o.right),ao(t,g,T-4,D-g,8,4),t.save(),t.globalAlpha=.5,t.fillStyle=y,t.fill(),t.restore(),t.strokeStyle=o.border,t.lineWidth=1,t.stroke();const M=(g+D)/2;t.strokeStyle=o.border,t.beginPath(),t.moveTo(M,T-8),t.lineTo(M,T+8),t.stroke();for(const Z of[.25,.75]){const q=g+Z*(D-g);t.beginPath(),t.moveTo(q,T-5),t.lineTo(q,T+5),t.stroke()}const R=e.max-e.min||1,F=Math.max(0,Math.min(1,(e.shown-e.min)/R)),O=g+F*(D-g),$=a(e.shown);t.beginPath(),t.moveTo(O,T-10),t.lineTo(O-4.5,T-17),t.lineTo(O+4.5,T-17),t.closePath(),t.fillStyle=$,t.fill(),t.beginPath(),t.arc(O,T,6.5,0,Math.PI*2),t.fillStyle=$,c($,12),t.fill(),u(),t.strokeStyle=o.bg==="rgba(0,0,0,0)"?o.border:o.bg,t.lineWidth=2,t.stroke();for(const Z of e.marks??[]){const q=(Z.value-e.min)/R;if(q<0||q>1)continue;const Q=g+q*(D-g),H=rd(o,Z.color);if(t.save(),t.setLineDash([2,2]),t.strokeStyle=H,t.lineWidth=1,t.beginPath(),t.moveTo(Q,T-9),t.lineTo(Q,T+9),t.stroke(),t.restore(),Z.label){t.font=`700 8px ${kt}`,t.fillStyle=H;const ie=t.measureText(Z.label).width;t.fillText(Z.label,Math.max(g,Math.min(D-ie,Q-ie/2)),T+20)}}}if(h+=(E=e.marks)!=null&&E.some(y=>y.label)?42:30,e.meter){const y=e.meter,M=y.min??0,R=y.max??1,F=R-M||1,O=y.tone==="up"?o.right:y.tone==="down"?o.left:y.tone==="warn"?o.warn:o.neutral;y.label&&(t.font=`700 9px ${kt}`,t.fillStyle=o.dim,t.fillText(y.label.toUpperCase(),Rt,h+9)),y.hint&&(t.font=`9px ${kt}`,t.fillStyle=o.dim,t.textAlign="right",t.fillText(y.hint,s-Rt,h+9),t.textAlign="left"),(y.label||y.hint)&&(h+=15),t.font=`700 12px ${kt}`;const $=y.valueText??(y.value==null?"—":String(y.value)),Z=t.measureText($).width,q=Rt,Q=s-Rt-Z-10,H=h+6,ie=!!((I=y.thresholds)!=null&&I.some(B=>B.label));if(Q-q>24){if(ao(t,q,H-5,Q-q,10,5),t.fillStyle=o.surface,t.fill(),t.strokeStyle=o.border,t.lineWidth=1,t.stroke(),y.value!=null){const B=Math.max(0,Math.min(1,(y.value-M)/F));B>0&&(t.save(),ao(t,q,H-5,Q-q,10,5),t.clip(),t.globalAlpha=.7,t.fillStyle=O,c(O,8),t.fillRect(q,H-5,(Q-q)*B,10),t.restore())}for(const B of y.thresholds??[]){const J=(B.value-M)/F;if(J<0||J>1)continue;const Y=q+J*(Q-q),fe=rd(o,B.color);if(t.strokeStyle=fe,t.lineWidth=1,t.beginPath(),t.moveTo(Y,H-7),t.lineTo(Y,H+7),t.stroke(),B.label){t.font=`700 7.5px ${kt}`,t.fillStyle=fe;const te=t.measureText(B.label).width;t.fillText(B.label,Math.max(q,Math.min(Q-te,Y-te/2)),H+17)}}}t.font=`700 12px ${kt}`,t.fillStyle=O,t.textAlign="right",c(O,8),t.fillText($,s-Rt,H+4),u(),t.textAlign="left",h+=ie?32:22}if(e.caption){t.font=`600 11.5px ${kt}`;const y=dc(t,e.caption,f-18),M=y.length*15+12;ao(t,Rt,h,f,M,4),t.fillStyle=o.surface,t.fill(),t.strokeStyle=e.value<0?o.left:o.border,t.lineWidth=1,t.stroke(),t.fillStyle=e.value<0?o.left:e.value>0?o.text:o.dim,y.forEach((R,F)=>t.fillText(R,Rt+9,h+17+F*15)),h+=M+10}if(e.note){t.font=`10px ${kt}`,t.fillStyle=o.dim;const y=dc(t,e.note,f);y.forEach((M,R)=>t.fillText(M,Rt,h+10+R*14)),h+=y.length*14+10}if(e.items.length){let R=Rt;for(const F of e.items){const O=F.side==="left"?o.left:F.side==="right"?o.right:o.neutral,$=F.side==="left"?e.sideLetters[0]:F.side==="right"?e.sideLetters[1]:"";t.font=`700 10px ${kt}`;const Z=t.measureText(F.label).width;t.font=`700 8px ${kt}`;const q=$?t.measureText($).width+6:0;t.font=`10px ${kt}`;const Q=F.value?t.measureText(F.value).width:0,H=7+Z+($?4+q:0)+(F.value?4+Q:0)+7;R+H>s-Rt&&R>Rt&&(R=Rt,h+=23),ao(t,R,h,H,18,4),t.fillStyle=o.surface,t.fill(),t.strokeStyle=o.border,t.lineWidth=1,t.stroke(),t.fillStyle=O,t.fillRect(R,h+1,2,16);let ie=R+7;t.font=`700 10px ${kt}`,t.fillStyle=o.text,t.fillText(F.label,ie,h+12.5),ie+=Z+4,$&&(t.font=`700 8px ${kt}`,t.fillStyle=O,t.fillText($,ie+3,h+12),ie+=q+4),F.value&&(t.font=`10px ${kt}`,t.fillStyle=F.tone==="up"?o.right:F.tone==="down"?o.left:o.dim,t.fillText(F.value,ie,h+12.5)),R+=H+5}h+=18}else if(e.emptyText){t.font=`10px ${kt}`,t.fillStyle=o.dim;const y=dc(t,e.emptyText,f);y.forEach((M,R)=>t.fillText(M,Rt,h+10+R*14)),h+=y.length*14}return h+Rt}const aE=ci({__name:"CathodeGauge",props:{theme:{default:"none"},curvature:{default:10},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},magnify:{type:Boolean,default:!1},value:{},min:{default:-1},max:{default:1},readout:{},stance:{},sub:{},leftLabel:{default:"−"},rightLabel:{default:"+"},sideLetters:{default:()=>["−","+"]},marks:{default:()=>[]},meter:{default:null},caption:{},note:{},items:{default:()=>[]},emptyText:{},colors:{},animate:{type:Boolean,default:!0}},setup(n){const e=n,t=Te(null),i=Te(null),s=()=>(e.min+e.max)/2,r=Te(e.animate?s():e.value);let o=0;function a(){if(cancelAnimationFrame(o),!e.animate){r.value=e.value,p();return}const R=()=>{const F=e.value-r.value;if(Math.abs(F)<.004){r.value=e.value,p();return}r.value+=F*.18,p(),o=requestAnimationFrame(R)};o=requestAnimationFrame(R)}je(()=>e.value,a);let l=null,c=!1;function u(){if(l){try{l.forceContextLoss()}catch{}try{l.dispose()}catch{}l=null}}let f,h;const m=new es({paint:(R,{dpr:F,glow:O})=>Dm(R,{dpr:F,theme:e.theme,colors:e.colors,glow:O,shown:r.value,value:e.value,min:e.min,max:e.max,readout:e.readout,stance:e.stance,sub:e.sub,leftLabel:e.leftLabel,rightLabel:e.rightLabel,sideLetters:e.sideLetters,marks:e.marks,meter:e.meter,caption:e.caption,note:e.note,items:e.items,emptyText:e.emptyText})});function _(){if(!(!i.value||!t.value)){try{l=new Qs({canvas:i.value,antialias:!1,alpha:!0})}catch{c=!0}if(!c&&!l.getContext()&&(l.dispose(),l=null,c=!0),c){v();return}l.setPixelRatio(1),l.setClearColor(0,0),f=new er,h=new Js(-1,1,1,-1,0,1),f.add(new Bt(new en(2,2),m.material)),v()}}function v(){if(!t.value||!l&&!c)return;const R=t.value.clientWidth,F=t.value.clientHeight;m.resize(R,F)&&(l?(l.setPixelRatio(m.dpr),l.setSize(R,F)):i.value&&(i.value.width=m.canvas.width,i.value.height=m.canvas.height,i.value.style.width=R+"px",i.value.style.height=F+"px"),p())}function p(){if(!m.canvas.width)return;if(c){if(!i.value)return;m.paintOnly(!1);const F=i.value.getContext("2d");F&&(F.setTransform(1,0,0,1,0,0),F.clearRect(0,0,i.value.width,i.value.height),F.drawImage(m.canvas,0,0));return}if(!l)return;const R=e.theme==="paper";m.setLook({curvature:e.curvature,scanlines:e.scanlines&&!R,vignette:!R,magnify:e.magnify}),m.syncUniforms(),m.paint(e.glow),l.render(f,h)}je(()=>[e.theme,e.curvature,e.scanlines,e.glow,e.readout,e.stance,e.sub,e.leftLabel,e.rightLabel,e.sideLetters,e.marks,e.meter,e.caption,e.note,e.items,e.emptyText,e.colors,e.min,e.max],()=>p(),{deep:!0}),je(()=>e.magnify,R=>{R||m.setLens(null),p()});function d(R){!e.magnify||!i.value||(m.setLens(Ho(R,i.value)),p())}function x(){m.setLens(null),p()}let b=null,g=null,D=0;const T=Hi("cathodeResetTick",Te(0));je(T,()=>E());function E(){cancelAnimationFrame(D),D=requestAnimationFrame(v)}function I(R){R.preventDefault()}function y(){l==null||l.dispose(),l=null,c=!1,_(),p()}Sn(()=>{mn(()=>{var R;_(),i.value&&(i.value.addEventListener("webglcontextlost",I),i.value.addEventListener("webglcontextrestored",y)),t.value&&(b=new ResizeObserver(()=>v()),b.observe(t.value),g=new IntersectionObserver(F=>{F.some(O=>O.isIntersecting)&&E()}),g.observe(t.value)),window.addEventListener("resize",E),(R=window.visualViewport)==null||R.addEventListener("resize",E),a()})}),kn(()=>{var R,F,O;cancelAnimationFrame(o),cancelAnimationFrame(D),(R=i.value)==null||R.removeEventListener("webglcontextlost",I),(F=i.value)==null||F.removeEventListener("webglcontextrestored",y),b==null||b.disconnect(),g==null||g.disconnect(),window.removeEventListener("resize",E),(O=window.visualViewport)==null||O.removeEventListener("resize",E),u(),m.dispose()});const M=nt(()=>({background:(Qa[e.theme]??Qa.none).bg}));return(R,F)=>(Ze(),pt("div",{ref_key:"wrapEl",ref:t,class:"cathode-gauge-wrap",style:On(M.value)},[Pe("canvas",{ref_key:"canvasEl",ref:i,class:"cathode-gauge-canvas",onMousemove:d,onMouseleave:x},null,544)],4))}}),lE=ui(aE,[["__scopeId","data-v-6c2fc3b2"]]),od={type:"change"},rf={type:"start"},Lm={type:"end"},_a=new vl,ad=new _i,cE=Math.cos(70*gu.DEG2RAD),zt=new ne,wn=2*Math.PI,Mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},pc=1e-6;class uE extends Pb{constructor(e,t=null){super(e,t),this.state=Mt.NONE,this.enabled=!0,this.target=new ne,this.cursor=new ne,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Pr.ROTATE,MIDDLE:Pr.DOLLY,RIGHT:Pr.PAN},this.touches={ONE:Mr.ROTATE,TWO:Mr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new ne,this._lastQuaternion=new Si,this._lastTargetPosition=new ne,this._quat=new Si().setFromUnitVectors(e.up,new ne(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new jh,this._sphericalDelta=new jh,this._scale=1,this._panOffset=new ne,this._rotateStart=new at,this._rotateEnd=new at,this._rotateDelta=new at,this._panStart=new at,this._panEnd=new at,this._panDelta=new at,this._dollyStart=new at,this._dollyEnd=new at,this._dollyDelta=new at,this._dollyDirection=new ne,this._mouse=new at,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=hE.bind(this),this._onPointerDown=fE.bind(this),this._onPointerUp=dE.bind(this),this._onContextMenu=yE.bind(this),this._onMouseWheel=gE.bind(this),this._onKeyDown=vE.bind(this),this._onTouchStart=_E.bind(this),this._onTouchMove=xE.bind(this),this._onMouseDown=pE.bind(this),this._onMouseMove=mE.bind(this),this._interceptControlDown=ME.bind(this),this._interceptControlUp=SE.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(od),this.update(),this.state=Mt.NONE}update(e=null){const t=this.object.position;zt.copy(t).sub(this.target),zt.applyQuaternion(this._quat),this._spherical.setFromVector3(zt),this.autoRotate&&this.state===Mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=wn:i>Math.PI&&(i-=wn),s<-Math.PI?s+=wn:s>Math.PI&&(s-=wn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(zt.setFromSpherical(this._spherical),zt.applyQuaternion(this._quatInverse),t.copy(this.target).add(zt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=zt.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new ne(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new ne(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=zt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(_a.origin.copy(this.object.position),_a.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(_a.direction))<cE?this.object.lookAt(this.target):(ad.setFromNormalAndCoplanarPoint(this.object.up,this.target),_a.intersectPlane(ad,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>pc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>pc||this._lastTargetPosition.distanceToSquared(this.target)>pc?(this.dispatchEvent(od),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?wn/60*this.autoRotateSpeed*e:wn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){zt.setFromMatrixColumn(t,0),zt.multiplyScalar(-e),this._panOffset.add(zt)}_panUp(e,t){this.screenSpacePanning===!0?zt.setFromMatrixColumn(t,1):(zt.setFromMatrixColumn(t,0),zt.crossVectors(this.object.up,zt)),zt.multiplyScalar(e),this._panOffset.add(zt)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;zt.copy(s).sub(this.target);let r=zt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/t.clientHeight),this._rotateUp(wn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(wn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-wn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(wn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-wn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/t.clientHeight),this._rotateUp(wn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new at,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function fE(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function hE(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function dE(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Lm),this.state=Mt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function pE(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Pr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Mt.DOLLY;break;case Pr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Mt.ROTATE}break;case Pr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Mt.PAN}break;default:this.state=Mt.NONE}this.state!==Mt.NONE&&this.dispatchEvent(rf)}function mE(n){switch(this.state){case Mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function gE(n){this.enabled===!1||this.enableZoom===!1||this.state!==Mt.NONE||(n.preventDefault(),this.dispatchEvent(rf),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Lm))}function vE(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function _E(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Mr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Mt.TOUCH_ROTATE;break;case Mr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Mt.TOUCH_PAN;break;default:this.state=Mt.NONE}break;case 2:switch(this.touches.TWO){case Mr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Mt.TOUCH_DOLLY_PAN;break;case Mr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Mt.TOUCH_DOLLY_ROTATE;break;default:this.state=Mt.NONE}break;default:this.state=Mt.NONE}this.state!==Mt.NONE&&this.dispatchEvent(rf)}function xE(n){switch(this._trackPointer(n),this.state){case Mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Mt.NONE}}function yE(n){this.enabled!==!1&&n.preventDefault()}function ME(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function SE(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const bE={bg:"#0d1520",border:"#2a3a50",text:"#c0d0e0",muted:"#6a7f96",accent:"#40a0f0",hover:"rgba(255,255,255,0.07)",divider:"#1e2a3a"},wE=-40,EE=40,xa=2,Ot=188,Nn=26,En=24,di=30,Im=24,Ii=Nn+En*3+di+Im,mc="11px system-ui, -apple-system, sans-serif",Lt=22,_r=10;class br{constructor(e,t={}){Fe(this,"mesh");Fe(this,"panel",null);Fe(this,"canvas",document.createElement("canvas"));Fe(this,"texture");Fe(this,"colors");Fe(this,"display",{curvature:0,scanlines:!1,glow:!1,magnify:!1});Fe(this,"hover",null);this.ppu=e,this.colors={...bE,...t};const i=Math.min(window.devicePixelRatio||1,2);this.canvas.width=Math.round(Ot*i),this.canvas.height=Math.round(Ii*i),this.texture=new ys(this.canvas),this.texture.colorSpace=an,this.mesh=new Bt(new en(Ot/e,Ii/e),new Io({map:this.texture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.mesh.renderOrder=1e6,this.mesh.visible=!1}get isOpen(){return!!this.panel}setColors(e){this.colors={...this.colors,...e},this.panel&&this.draw()}open(e,t,i,s){this.close(),this.panel=e,this.display={...s},this.hover=null;const r=e.content.width,o=e.content.height,a=Math.max(4,Math.min(t,r-Ot-4)),l=Math.max(4,Math.min(i,o-Ii-4));this.mesh.position.set((a+Ot/2-r/2)/this.ppu,(o/2-(l+Ii/2))/this.ppu,.02),e.group.add(this.mesh),this.mesh.visible=!0,this.draw()}close(){this.panel&&(this.panel.group.remove(this.mesh),this.mesh.visible=!1,this.panel=null,this.hover=null)}update(e){this.display={...e},this.draw()}setHover(e){e!==this.hover&&(this.hover=e,this.draw())}rowAtUV(e,t){const i=e*Ot,r=(1-t)*Ii-Nn;if(r<0)return null;if(r<En*3)return["scanlines","glow","magnify"][Math.floor(r/En)];if(r-En*3<di){if(i>=Ot-_r-Lt)return"curve+";if(i>=Ot-_r-Lt-54-Lt&&i<Ot-_r-Lt-54)return"curve-"}return null}static rowCentre(e){switch(e){case"scanlines":return{x:90,y:Nn+En*.5};case"glow":return{x:90,y:Nn+En*1.5};case"magnify":return{x:90,y:Nn+En*2.5};case"curve-":return{x:Ot-_r-Lt-54-Lt/2,y:Nn+En*3+di/2};case"curve+":return{x:Ot-_r-Lt/2,y:Nn+En*3+di/2}}}draw(){var c;const e=Math.min(window.devicePixelRatio||1,2),t=this.colors,i=this.canvas.getContext("2d");i.setTransform(e,0,0,e,0,0),i.clearRect(0,0,Ot,Ii),i.fillStyle=t.bg,i.fillRect(0,0,Ot,Ii),i.strokeStyle=t.border,i.lineWidth=1,i.strokeRect(.5,.5,Ot-1,Ii-1),i.textBaseline="middle",i.fillStyle=t.muted,i.font="bold 9px system-ui, -apple-system, sans-serif",i.letterSpacing="1px",i.textAlign="left",i.fillText("DISPLAY",10,Nn/2),i.letterSpacing="0px",i.font="9px system-ui, -apple-system, sans-serif",i.textAlign="right",i.fillText(`curve: ${this.display.curvature}`,Ot-10,Nn/2),i.strokeStyle=t.divider,i.beginPath(),i.moveTo(0,Nn-.5),i.lineTo(Ot,Nn-.5),i.stroke(),[["scanlines","Scan lines",this.display.scanlines],["glow","Glow",this.display.glow],["magnify","Magnify (hover lens)",this.display.magnify]].forEach(([u,f,h],m)=>{const _=Nn+m*En;this.hover===u&&(i.fillStyle=t.hover,i.fillRect(1,_,Ot-2,En));const v=10,p=_+(En-12)/2;i.strokeStyle=h?t.accent:t.muted,i.lineWidth=1.2,i.strokeRect(v+.5,p+.5,11,11),h&&(i.lineWidth=1.8,i.lineCap="round",i.beginPath(),i.moveTo(v+3,p+6.5),i.lineTo(v+5.5,p+9),i.lineTo(v+9.5,p+3.5),i.stroke()),i.fillStyle=t.text,i.font=mc,i.textAlign="left",i.fillText(f,30,_+En/2)});const r=Nn+En*3;i.strokeStyle=t.divider,i.lineWidth=1,i.beginPath(),i.moveTo(0,r+.5),i.lineTo(Ot,r+.5),i.stroke(),i.fillStyle=t.text,i.font=mc,i.textAlign="left",i.fillText("Bend",10,r+di/2);const o=(u,f,h)=>{const m=r+(di-Lt)/2;this.hover===u&&(i.fillStyle=t.hover,i.fillRect(f,m,Lt,Lt)),i.strokeStyle=this.hover===u?t.accent:t.border,i.lineWidth=1,i.strokeRect(f+.5,m+.5,Lt-1,Lt-1),i.strokeStyle=t.text,i.lineWidth=1.6,i.lineCap="round",i.beginPath(),i.moveTo(f+6,m+Lt/2),i.lineTo(f+Lt-6,m+Lt/2),h&&(i.moveTo(f+Lt/2,m+6),i.lineTo(f+Lt/2,m+Lt-6)),i.stroke()},a=Ot-_r-Lt,l=a-54-Lt;o("curve-",l,!1),o("curve+",a,!0),i.fillStyle=t.text,i.font=mc,i.textAlign="center",i.fillText(String(this.display.curvature),l+Lt+27,r+di/2),i.strokeStyle=t.divider,i.beginPath(),i.moveTo(0,r+di+.5),i.lineTo(Ot,r+di+.5),i.stroke(),i.fillStyle=t.muted,i.font="9px system-ui, -apple-system, sans-serif",i.textAlign="left",i.fillText("Cmd+Shift +/−  bends the hovered panel",10,r+di+Im/2),this.texture.needsUpdate=!0,(c=this.panel)==null||c.invalidate()}dispose(){this.close(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.texture.dispose()}}Fe(br,"width",Ot),Fe(br,"height",Ii);const ld={bg:"#08130e",bgFocused:"#0f2a1d",line:"#2f6b4c",lineFocused:"#6ee7a7",text:"#6fae8f",textFocused:"#b6f5d2",box:"#2f6b4c",boxFocused:"#3f8f6b",accent:"#6ee7a7",accentText:"#d5fbe6"},Cn=26,ya=20,Ma=18,Sa=4,ba=8,Ws=16,cd="11px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",ud=4,TE={w:240,h:160},AE={w:1600,h:1e3};class CE{constructor(e,t){Fe(this,"id");Fe(this,"content");Fe(this,"group",new fo);Fe(this,"body");Fe(this,"bar");Fe(this,"glow");Fe(this,"_display",{curvature:0,scanlines:!0,glow:!0,magnify:!1});Fe(this,"dirty",!0);Fe(this,"barDirty",!0);Fe(this,"_title");Fe(this,"controls");Fe(this,"resizable");Fe(this,"minSize");Fe(this,"maxSize");Fe(this,"_grip",null);Fe(this,"_minimized",!1);Fe(this,"_maximized",!1);Fe(this,"hoverControl",null);Fe(this,"hoverAction",null);Fe(this,"_actions",[]);Fe(this,"barCanvas",document.createElement("canvas"));Fe(this,"barTexture");var l,c,u,f,h;this.stage=e,this.id=t.id,this._title=t.title??t.id,this.controls=t.controls??[],this._actions=(t.actions??[]).map(m=>({...m})),this.content=t.content,this.resizable=!!t.resizable&&typeof t.content.resize=="function",this.minSize=t.minSize??TE,this.maxSize=t.maxSize??AE,this.glow=t.glow??!0;const i=t.content.surface;if(i.mode!=="world")throw new Error("CathodeStage3D panels need a CathodeSurface created with mode: 'world'");const s=e.pxPerUnit,r=t.content.width/s,o=t.content.height/s,a=Cn/s;if(this.body=new Bt(new en(r,o),i.material),this.barTexture=new ys(this.barCanvas),this.barTexture.colorSpace=an,this.bar=new Bt(new en(r,a),new Io({map:this.barTexture,toneMapped:!1})),this.bar.position.y=o/2+a/2,this.group.add(this.body,this.bar),this.body.userData.panel=this,this.bar.userData.panel=this,this.resizable){const m=Ws/s,_=document.createElement("canvas");_.width=_.height=32;const v=_.getContext("2d");v.strokeStyle="#6ee7a7",v.lineWidth=3,v.lineCap="round",v.beginPath();for(const d of[10,18,26])v.moveTo(30,d),v.lineTo(d,30);v.stroke();const p=new ys(_);p.colorSpace=an,this._grip=new Bt(new en(m,m),new Io({map:p,transparent:!0,opacity:.55,depthWrite:!1,toneMapped:!1})),this.group.add(this._grip),this.placeGrip()}t.visible===!1&&(this.group.visible=!1),t.minimized&&(this._minimized=!0,this.body.visible=!1),t.position&&this.group.position.set(...t.position),this.group.rotation.y=t.rotationY??0,t.look&&i.setLook(t.look),this._display={curvature:((l=t.look)==null?void 0:l.curvature)??0,scanlines:((c=t.look)==null?void 0:c.scanlines)??!0,glow:this.glow,magnify:((u=t.look)==null?void 0:u.magnify)??!1},i.resize(t.content.width,t.content.height,window.devicePixelRatio||1),(h=(f=t.content).attach)==null||h.call(f,()=>this.invalidate())}get grip(){return this._grip}get title(){return this._title}setTitle(e){e!==this._title&&(this._title=e,this.invalidateBar())}placeGrip(){if(!this.grip)return;const e=this.stage.pxPerUnit;this.grip.position.set((this.content.width-Ws)/2/e,-(this.content.height-Ws)/2/e,.003),this.grip.visible=!this._minimized}setHoverGrip(e){this.grip&&(this.grip.material.opacity=e?1:.55,this.stage.invalidate())}resize(e,t){if(!this.resizable||(e=Math.round(Math.min(this.maxSize.w,Math.max(this.minSize.w,e))),t=Math.round(Math.min(this.maxSize.h,Math.max(this.minSize.h,t))),e===this.content.width&&t===this.content.height))return!1;this.content.resize(e,t),this.content.surface.resize(e,t,window.devicePixelRatio||1);const i=this.stage.pxPerUnit,s=Cn/i;return this.body.geometry.dispose(),this.body.geometry=new en(e/i,t/i),this.bar.geometry.dispose(),this.bar.geometry=new en(e/i,s),this.bar.position.y=t/i/2+s/2,this.placeGrip(),this.dirty=!0,this.barDirty=!0,this.stage.invalidate(),!0}get minimized(){return this._minimized}get maximized(){return this._maximized}setMinimized(e){this._minimized!==e&&(this._minimized=e,this.body.visible=!e,this.grip&&(this.grip.visible=!e),this.invalidateBar(),e||this.invalidate())}setMaximized(e){this._maximized!==e&&(this._maximized=e,this.invalidateBar())}setHoverControl(e,t=null){this.hoverControl===e&&this.hoverAction===t||(this.hoverControl=e,this.hoverAction=t,this.invalidateBar())}get actions(){return this._actions.map(e=>({...e}))}setActions(e){e.length===this._actions.length&&e.every((i,s)=>i.id===this._actions[s].id&&i.label===this._actions[s].label&&!!i.active==!!this._actions[s].active)||(this._actions=e.map(i=>({...i})),this.invalidateBar())}controlsLeft(){return this.controls.length?this.content.width-ba-this.controls.length*(ya+Sa)+Sa:this.content.width-ba}actionRects(){if(!this._actions.length)return[];const e=this.barCanvas.getContext("2d");e.font=cd;const t=this._actions.map(r=>Math.ceil(e.measureText(r.label).width)+14),i=t.reduce((r,o)=>r+o,0)+(t.length-1)*ud;let s=this.controlsLeft()-10-i;return this._actions.map((r,o)=>{const a={id:r.id,x:s,y:(Cn-Ma)/2-1,w:t[o],h:Ma};return s+=t[o]+ud,a})}controlRect(e){const t=this.controls.indexOf(e);if(t<0)return null;const i=this.controls.length;return{x:this.content.width-ba-(i-t)*ya-(i-1-t)*Sa,y:(Cn-Ma)/2-1,w:ya,h:Ma}}controlAt(e,t){for(const i of this.controls){const s=this.controlRect(i);if(e>=s.x&&e<=s.x+s.w&&t>=s.y&&t<=s.y+s.h)return i}return null}actionAt(e,t){for(const i of this.actionRects())if(e>=i.x&&e<=i.x+i.w&&t>=i.y&&t<=i.y+i.h)return i.id;return null}get visible(){return this.group.visible}setVisible(e){this.group.visible!==e&&(this.group.visible=e,e?this.invalidate():this.stage.invalidate())}invalidate(){this.dirty=!0,this.stage.invalidate()}invalidateBar(){this.barDirty=!0,this.stage.invalidate()}setLook(e){this.content.surface.setLook(e);const t=this._display;e.curvature!==void 0&&(t.curvature=e.curvature),e.scanlines!==void 0&&(t.scanlines=e.scanlines),e.magnify!==void 0&&(t.magnify=e.magnify),this.invalidate()}get display(){return{...this._display}}setDisplay(e){this._display={...this._display,...e};const t=this._display;this.content.surface.setLook({curvature:t.curvature,scanlines:t.scanlines,magnify:t.magnify}),this.glow=t.glow,t.magnify||this.content.surface.setLens(null),this.invalidate()}setPosition(e,t,i){this.group.position.set(e,t,i),this.stage.invalidate()}setRotationY(e){this.group.rotation.y=e,this.stage.invalidate()}paintIfDirty(){if(!this.group.visible)return;const e=this.content.surface;this.dirty&&(e.syncUniforms(),e.paint(this.glow),this.dirty=!1),this.barDirty&&(this.drawBar(),this.barDirty=!1)}drawBar(){const e=Math.min(window.devicePixelRatio||1,2),t=this.content.width,i=Cn,s=this.barCanvas;(s.width!==Math.round(t*e)||s.height!==Math.round(i*e))&&(s.width=Math.round(t*e),s.height=Math.round(i*e),this.barTexture.dispose(),this.barTexture=new ys(s),this.barTexture.colorSpace=an,this.bar.material.map=this.barTexture,this.bar.material.needsUpdate=!0);const r=s.getContext("2d");r.setTransform(e,0,0,e,0,0);const o=this.stage.focusedId===this.id,a=this.stage.barColors,l=this.stage.barStyle==="cockpit";r.fillStyle=o?a.bgFocused:a.bg,r.fillRect(0,0,t,i),r.fillStyle=o?a.lineFocused:a.line,r.fillRect(0,i-2,t,2),r.textBaseline="middle",r.font="12px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";const c=this.actionRects(),u=l?23:10,f=c.length?c[0].x-8-u:this.controls.length?t-10-(ba+this.controls.length*(ya+Sa))-(u-10):t-10-u;l?(r.save(),r.fillStyle=a.accent,r.shadowColor=a.accent,r.shadowBlur=4,r.beginPath(),r.arc(12.5,i/2-1,2.5,0,Math.PI*2),r.fill(),r.restore(),r.font="bold 9px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",r.letterSpacing="1.26px",r.fillStyle=(o?a.titleFocused:a.title)??(o?a.textFocused:a.text),r.fillText(this._title.toUpperCase(),u,i/2-1,Math.max(20,f)),r.letterSpacing="0px"):(r.fillStyle=o?a.textFocused:a.text,r.fillText(this._title,u,i/2-1,Math.max(20,f))),this.drawActions(r,o,c),this.drawControls(r,o),this.barTexture.needsUpdate=!0}drawActions(e,t,i){const s=this.stage.barColors;e.font=cd,e.textAlign="center",e.textBaseline="middle",this._actions.forEach((r,o)=>{const a=i[o];r.active?this.fillAlpha(e,s.accent,.28,a):this.hoverAction===r.id&&this.fillAlpha(e,s.accent,.14,a),e.strokeStyle=r.active?s.accent:t?s.boxFocused:s.box,e.lineWidth=1,e.strokeRect(a.x+.5,a.y+.5,a.w-1,a.h-1),e.fillStyle=r.active?s.accentText:t?s.textFocused:s.text,e.fillText(r.label,a.x+a.w/2,a.y+a.h/2+.5)}),e.textAlign="left"}fillAlpha(e,t,i,s){const r=/^#([0-9a-f]{6})$/i.exec(t);if(r){const o=parseInt(r[1],16);e.fillStyle=`rgba(${o>>16&255},${o>>8&255},${o&255},${i})`,e.fillRect(s.x,s.y,s.w,s.h);return}e.save(),e.globalAlpha=i,e.fillStyle=t,e.fillRect(s.x,s.y,s.w,s.h),e.restore()}drawControls(e,t){const i=this.stage.barColors;for(const s of this.controls){const r=this.controlRect(s);this.hoverControl===s&&this.fillAlpha(e,i.accent,.2,r),e.strokeStyle=t?i.textFocused:i.text,e.lineWidth=1.4;const o=r.x+r.w/2,a=r.y+r.h/2;e.beginPath(),s==="info"?(e.arc(o,a,6,0,Math.PI*2),e.moveTo(o,a-.5),e.lineTo(o,a+3),e.moveTo(o,a-3.2),e.lineTo(o,a-2.6)):s==="close"?(e.moveTo(o-4,a-4),e.lineTo(o+4,a+4),e.moveTo(o+4,a-4),e.lineTo(o-4,a+4)):s==="minimize"?this._minimized?(e.moveTo(o-5,a),e.lineTo(o+5,a),e.moveTo(o,a-5),e.lineTo(o,a+5)):(e.moveTo(o-5,a+3),e.lineTo(o+5,a+3)):this._maximized?(e.rect(o-5,a-2,7,6),e.moveTo(o-2,a-2),e.lineTo(o-2,a-5),e.lineTo(o+5,a-5),e.lineTo(o+5,a+1),e.lineTo(o+2,a+1)):e.rect(o-5,a-4,10,8),e.stroke()}}dispose(){var e,t,i;if(this.body.geometry.dispose(),this.bar.geometry.dispose(),this.bar.material.dispose(),this.barTexture.dispose(),this.grip){this.grip.geometry.dispose();const s=this.grip.material;(e=s.map)==null||e.dispose(),s.dispose()}(i=(t=this.content).dispose)==null||i.call(t)}}class RE{constructor(e){Fe(this,"renderer");Fe(this,"scene",new er);Fe(this,"camera");Fe(this,"canvas");Fe(this,"panels",new Map);Fe(this,"pxPerUnit");Fe(this,"focusedId",null);Fe(this,"barColors",{...ld});Fe(this,"barStyle","plain");Fe(this,"controls",null);Fe(this,"ray",new Rb);Fe(this,"ndc",new at);Fe(this,"raf",0);Fe(this,"rendering",!1);Fe(this,"raiseCounter",0);Fe(this,"hovered",null);Fe(this,"pressed",null);Fe(this,"dragging",null);Fe(this,"suppressClick",!1);Fe(this,"menu",null);Fe(this,"lensPanel",null);Fe(this,"resizeObserver");Fe(this,"disposers",[]);Fe(this,"lastCursor","");Fe(this,"passThrough");Fe(this,"swallowClick",!1);Fe(this,"pressedControl",null);Fe(this,"resizing",null);Fe(this,"hoverGrip",null);Fe(this,"hoverBar",null);Fe(this,"cancelFly",null);Fe(this,"expandedState",null);this.o=e,this.pxPerUnit=e.pxPerUnit??360,this.passThrough=!!e.passThrough,this.renderer=new Qs({antialias:!0,alpha:!!e.transparent}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setClearColor(e.background??329738,e.transparent?0:1),this.canvas=this.renderer.domElement,this.passThrough||(this.canvas.tabIndex=0),this.canvas.style.cssText="display:block;width:100%;height:100%;outline:none;touch-action:none"+(this.passThrough?";pointer-events:none":""),e.container.appendChild(this.canvas),this.camera=new Wn(e.fov??45,1,e.near??.05,e.far??100);const t=e.cameraPosition??[0,.1,3.4];this.camera.position.set(...t),this.camera.lookAt(0,0,0),e.controls&&(this.controls=e.controls(this.camera,this.canvas),this.controls.addEventListener("change",()=>this.invalidate()));const i=this.passThrough?e.inputTarget??document:this.canvas;this.on(i,"pointerdown",s=>this.onPointerDown(s),{capture:!0}),this.on(i,"pointermove",s=>this.onPointerMove(s)),this.passThrough||this.on(this.canvas,"pointerleave",()=>this.setHover(null)),this.on(window,"pointerup",s=>this.onPointerUp(s)),this.on(window,"pointercancel",s=>this.onPointerUp(s)),this.on(i,"click",s=>this.onClick(s),{capture:this.passThrough}),this.on(i,"wheel",s=>this.onWheel(s),{capture:!0,passive:!1}),this.on(this.passThrough?window:this.canvas,"keydown",s=>this.onKey(s)),e.barColors&&(this.barColors={...ld,...e.barColors}),e.barStyle&&(this.barStyle=e.barStyle),e.displayMenu&&(this.menu=new br(this.pxPerUnit,typeof e.displayMenu=="object"?e.displayMenu.colors:{}),this.on(i,"contextmenu",s=>this.onContextMenu(s),{capture:!0})),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e.container),this.resize()}on(e,t,i,s){e.addEventListener(t,i,s),this.disposers.push(()=>e.removeEventListener(t,i,s))}setCameraPose(e){var t,i;this.camera.position.set(...e.position),this.camera.lookAt(...e.target),this.camera.updateMatrixWorld(!0),(i=(t=this.controls)==null?void 0:t.target)==null||i.set(...e.target),this.invalidate()}facingPose(e,t={}){const i=this.panels.get(e);if(!i)return null;i.group.updateWorldMatrix(!0,!0);const s=this.pxPerUnit,r=i.content.height/s,o=Cn/s,a=i.content.width/s,l=r/2+o,c=i.minimized?r/2:-r/2,u=l-c,f=i.body.localToWorld(new ne(0,(l+c)/2,0)),h=new ne(0,0,1).applyQuaternion(i.group.getWorldQuaternion(new Si)),m=Math.tan(gu.degToRad(this.camera.fov/2)),_=Math.max(u/2/m,a/2/(m*this.camera.aspect))*(1+(t.margin??.12)),v=f.clone().addScaledVector(h,_);return{position:[v.x,v.y,v.z],target:[f.x,f.y,f.z]}}framePose(e,t={}){const i=(e??[...this.panels.keys()]).map(T=>this.panels.get(T)).filter(T=>!!T);if(!i.length)return null;const s=this.pxPerUnit,r=Cn/s,o=new ne;for(const T of i)T.group.updateWorldMatrix(!0,!0),o.add(new ne(0,0,1).applyQuaternion(T.group.getWorldQuaternion(new Si)));o.normalize(),isFinite(o.x)||o.set(0,0,1);const a=new ne().crossVectors(new ne(0,1,0),o);a.lengthSq()<1e-6&&a.set(1,0,0),a.normalize();const l=new ne().crossVectors(o,a).normalize();let c=1/0,u=-1/0,f=1/0,h=-1/0,m=0,_=0;for(const T of i){const E=T.content.width/s,I=T.content.height/s,y=I/2+r,M=T.minimized?I/2:-I/2;for(const[R,F]of[[-E/2,M],[E/2,M],[-E/2,y],[E/2,y]]){const O=T.body.localToWorld(new ne(R,F,0)),$=O.dot(a),Z=O.dot(l);c=Math.min(c,$),u=Math.max(u,$),f=Math.min(f,Z),h=Math.max(h,Z),m+=O.dot(o),_++}}const v=1+(t.margin??.08),p=(u-c)*v,d=(h-f)*v,x=Math.tan(gu.degToRad(this.camera.fov/2)),b=Math.max(d/2/x,p/2/(x*this.camera.aspect),t.minDistance??0),g=a.clone().multiplyScalar((c+u)/2).addScaledVector(l,(f+h)/2).addScaledVector(o,m/_),D=g.clone().addScaledVector(o,b);return{position:[D.x,D.y,D.z],target:[g.x,g.y,g.z]}}flyTo(e,t=550){var s;if((s=this.cancelFly)==null||s.call(this),t<=0)return this.setCameraPose(e),Promise.resolve();const i=this.getCameraPose();return new Promise(r=>{const o=performance.now();let a=0;this.cancelFly=()=>{cancelAnimationFrame(a),this.cancelFly=null,r()};const l=c=>{const u=Math.min(1,(c-o)/t),f=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2,h=(m,_)=>[m[0]+(_[0]-m[0])*f,m[1]+(_[1]-m[1])*f,m[2]+(_[2]-m[2])*f];this.setCameraPose({position:h(i.position,e.position),target:h(i.target,e.target)}),u<1?a=requestAnimationFrame(l):(this.cancelFly=null,r())};a=requestAnimationFrame(l)})}getCameraPose(){const e=this.camera.position,t=this.camera.getWorldDirection(new ne).add(e);return{position:[e.x,e.y,e.z],target:[t.x,t.y,t.z]}}footprint(e){const t=this.pxPerUnit,i=e.content.width/t,s=e.content.height/t,r=Cn/t,o=s/2+r,a=e.minimized?s/2:-s/2;return{x0:e.group.position.x-i/2,x1:e.group.position.x+i/2,y0:e.group.position.y+a,y1:e.group.position.y+o}}freeSpot(e,t={}){const i=this.pxPerUnit,s=(t.gap??24)/i,r=e.w/i,o=(e.h+Cn)/i,a=[...this.panels.values()].filter(g=>g.group.visible).map(g=>this.footprint(g)),l=[...this.panels.values()].map(g=>g.group.position.z),c=l.length?l.reduce((g,D)=>g+D,0)/l.length:0,u=(g,D)=>[g+r/2,D-Cn/i-e.h/i/2,c];if(!a.length)return{position:[0,0,0]};const f=a.reduce((g,D)=>({x0:Math.min(g.x0,D.x0),x1:Math.max(g.x1,D.x1),y0:Math.min(g.y0,D.y0),y1:Math.max(g.y1,D.y1)}),{x0:1/0,x1:-1/0,y0:1/0,y1:-1/0}),h=t.near?this.panels.get(t.near):void 0,m=h?(()=>{const g=this.footprint(h);return{x:(g.x0+g.x1)/2,y:(g.y0+g.y1)/2}})():{x:(f.x0+f.x1)/2,y:(f.y0+f.y1)/2},_=[],v=["right","below","left","above"],p=g=>v.indexOf(t.prefer??"right")===v.indexOf(g)?0:1+(v.indexOf(g)-v.indexOf(t.prefer??"right")+4)%4*.01;for(const g of[...a,f]){const D=[g.x0,(g.x0+g.x1)/2-r/2,g.x1-r],T=[g.y1,(g.y0+g.y1)/2+o/2,g.y0+o];for(const E of T)_.push({x0:g.x1+s,y1:E,rank:p("right")}),_.push({x0:g.x0-s-r,y1:E,rank:p("left")});for(const E of D)_.push({x0:E,y1:g.y0-s,rank:p("below")}),_.push({x0:E,y1:g.y1+s+o,rank:p("above")})}const d=g=>a.every(D=>g.x0+r+s*.999<=D.x0||g.x0>=D.x1+s*.999||g.y1-o-s*.999>=D.y1||g.y1<=D.y0-s*.999);let x=null,b=1/0;for(const g of _){if(!d(g))continue;const D=Math.hypot(g.x0+r/2-m.x,g.y1-o/2-m.y)+g.rank*.01;D<b-1e-9&&(b=D,x=g)}return{position:u(x.x0,x.y1)}}get expandedId(){var e;return((e=this.expandedState)==null?void 0:e.id)??null}expand(e,t={}){var r;const i=this.panels.get(e);if(!i)return Promise.resolve();this.expandedState?(this.expandedState.id!==e&&((r=this.panels.get(this.expandedState.id))==null||r.setMaximized(!1)),this.expandedState.id=e):this.expandedState={id:e,pose:this.getCameraPose()},i.minimized&&this.setPanelMinimized(e,!1),i.setMaximized(!0);const s=this.facingPose(e,{margin:t.margin??.03});return s?this.flyTo(s,t.ms??650):Promise.resolve()}unexpand(e,t={}){var s;const i=this.expandedState;return!i||e!==void 0&&i.id!==e?Promise.resolve():((s=this.panels.get(i.id))==null||s.setMaximized(!1),this.expandedState=null,this.flyTo(i.pose,t.ms??650))}toggleExpand(e,t={}){var i;return((i=this.expandedState)==null?void 0:i.id)===e?this.unexpand(e,t):this.expand(e,t)}addPopup(e,t={}){const i=this.freeSpot({w:e.content.width,h:e.content.height},{near:t.near,gap:t.gap,prefer:t.prefer}),s=this.addPanel({...e,position:i.position,rotationY:0,controls:e.controls??["minimize","maximize","close"]});return this.setFocus(e.id),t.zoom!==!1&&this.expand(e.id,{margin:t.margin,ms:t.ms}),s}closePanel(e,t={}){const i=this.unexpand(e,t);return this.removePanel(e),i}addPanel(e){if(this.panels.has(e.id))throw new Error(`CathodeStage3D: duplicate panel id "${e.id}"`);const t=new CE(this,e);return t.content.surface.setAnisotropy(this.renderer.capabilities.getMaxAnisotropy()),this.panels.set(e.id,t),this.scene.add(t.group),this.raise(t),this.invalidate(),t}removePanel(e){var i,s;const t=this.panels.get(e);t&&(((i=this.expandedState)==null?void 0:i.id)===e&&(this.expandedState=null),this.focusedId===e&&this.setFocus(null),this.hovered===t&&(this.hovered=null),this.pressed===t&&(this.pressed=null),this.lensPanel===t&&(this.lensPanel=null),((s=this.menu)==null?void 0:s.panel)===t&&this.menu.close(),this.scene.remove(t.group),t.dispose(),this.panels.delete(e),this.invalidate())}setPanelVisible(e,t){var s;const i=this.panels.get(e);i&&(i.setVisible(t),t||(this.focusedId===e&&this.setFocus(null),this.hovered===i&&(this.hovered=null),this.pressed===i&&(this.pressed=null),((s=this.dragging)==null?void 0:s.panel)===i&&(this.dragging=null)),this.invalidate())}setPanelMinimized(e,t){const i=this.panels.get(e);i&&(i.setMinimized(t),t&&(this.hovered===i&&(this.hovered=null),this.pressed===i&&(this.pressed=null)),this.invalidate())}setFocus(e){var s,r;if(this.focusedId===e){e&&this.raise(this.panels.get(e));return}const t=this.focusedId&&this.panels.get(this.focusedId);this.focusedId=e,t&&t.invalidateBar();const i=e?this.panels.get(e):null;i&&(this.raise(i),i.invalidateBar()),(r=(s=this.o).onFocus)==null||r.call(s,e),this.invalidate()}raise(e){e.body.renderOrder=e.bar.renderOrder=++this.raiseCounter,e.grip&&(e.grip.renderOrder=e.body.renderOrder+.5)}getLayout(){const e={};for(const[t,i]of this.panels)e[t]={x:i.group.position.x,y:i.group.position.y,z:i.group.position.z,rotY:i.group.rotation.y,visible:i.visible,minimized:i.minimized,...i.resizable?{size:{w:i.content.width,h:i.content.height}}:{}};return e}applyLayout(e){for(const[t,i]of Object.entries(e)){const s=this.panels.get(t);s&&(s.group.position.set(i.x??s.group.position.x,i.y??s.group.position.y,i.z??s.group.position.z),i.rotY!==void 0&&(s.group.rotation.y=i.rotY),i.visible!==void 0&&this.setPanelVisible(t,i.visible),i.minimized!==void 0&&this.setPanelMinimized(t,i.minimized),i.size&&s.resize(i.size.w,i.size.h))}this.invalidate()}invalidate(){this.raf||this.rendering||(this.raf=requestAnimationFrame(()=>{this.raf=0,this.frame()}))}frame(){var e;this.rendering=!0;for(const t of this.panels.values())t.paintIfDirty();(e=this.controls)==null||e.update(),this.renderer.render(this.scene,this.camera),this.rendering=!1}resize(){const e=this.o.container.clientWidth,t=this.o.container.clientHeight;!e||!t||(this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.invalidate())}setRay(e,t){const i=this.canvas.getBoundingClientRect();this.ndc.set((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1),this.ray.setFromCamera(this.ndc,this.camera)}contentAt(e,t,i){this.setRay(t,i);const s=this.ray.intersectObject(e.body)[0];return s!=null&&s.uv?e.content.surface.contentPoint(s.uv.x,s.uv.y):null}hitScaleAt(e,t,i){const s=this.contentAt(e,t-4,i),r=this.contentAt(e,t+4,i);return!s||!r?1:Math.max(1,Math.abs(r.x-s.x)/8)}pick(e,t){this.setRay(e,t);const i=[];for(const m of this.panels.values())m.visible&&(m.minimized||i.push(m.body),i.push(m.bar));const s=this.ray.intersectObjects(i,!1);if(!s.length)return null;const r=s[0].distance;let o=s[0];for(const m of s)m.distance-r<.001&&m.object.renderOrder>o.object.renderOrder&&(o=m);const a=o.object.userData.panel,l=o.object===a.bar?"bar":"body",c=l==="body"&&o.uv?a.content.surface.contentPoint(o.uv.x,o.uv.y):null,u=l==="bar"&&o.uv?a.controlAt(o.uv.x*a.content.width,(1-o.uv.y)*Cn):null,f=l==="bar"&&o.uv&&!u?a.actionAt(o.uv.x*a.content.width,(1-o.uv.y)*Cn):null,h=l==="body"&&a.resizable&&!a.minimized&&!!o.uv&&o.uv.x*a.content.width>a.content.width-Ws&&(1-o.uv.y)*a.content.height>a.content.height-Ws;return{panel:a,part:l,content:c,control:u,action:f,handle:h,uv:o.uv?{x:o.uv.x,y:o.uv.y}:null}}clientPointForContent(e,t,i){const s=this.panels.get(e);if(!s)return null;const r=s.content.surface,o=s.content.width,a=s.content.height;let l=t/o,c=1-i/a;const u=(_,v)=>r.contentPoint(_,v);for(let _=0;_<12;_++){const v=u(l,c);if(!v){l=.5+(l-.5)*.8,c=.5+(c-.5)*.8;continue}const p=v.x-t,d=v.y-i;if(Math.hypot(p,d)<.05)break;const x=1e-4,b=u(l+x,c),g=u(l,c+x);if(!b||!g)break;const D=(b.x-v.x)/x,T=(g.x-v.x)/x,E=(b.y-v.y)/x,I=(g.y-v.y)/x,y=D*I-T*E;if(Math.abs(y)<1e-9)break;l-=(I*p-T*d)/y,c-=(-E*p+D*d)/y}const f=u(l,c);if(!f||Math.hypot(f.x-t,f.y-i)>1.5)return null;s.group.updateWorldMatrix(!0,!0);const h=s.body.localToWorld(new ne((l-.5)*(o/this.pxPerUnit),(c-.5)*(a/this.pxPerUnit),0));h.project(this.camera);const m=this.canvas.getBoundingClientRect();return{x:m.left+(h.x+1)/2*m.width,y:m.top+(1-h.y)/2*m.height}}clientPointForHandle(e){const t=this.panels.get(e);if(!t||!t.resizable)return null;t.group.updateWorldMatrix(!0,!0);const i=this.pxPerUnit,s=t.body.localToWorld(new ne((t.content.width/2-Ws/2)/i,-(t.content.height/2-Ws/2)/i,0)).project(this.camera),r=this.canvas.getBoundingClientRect();return{x:r.left+(s.x+1)/2*r.width,y:r.top+(1-s.y)/2*r.height}}clientPointForAction(e,t){const i=this.panels.get(e),s=i==null?void 0:i.actionRects().find(l=>l.id===t);if(!i||!s)return null;i.group.updateWorldMatrix(!0,!0);const r=this.pxPerUnit,o=i.bar.localToWorld(new ne((s.x+s.w/2-i.content.width/2)/r,-(s.y+s.h/2-Cn/2)/r,0)).project(this.camera),a=this.canvas.getBoundingClientRect();return{x:a.left+(o.x+1)/2*a.width,y:a.top+(1-o.y)/2*a.height}}clientPointForControl(e,t){const i=this.panels.get(e),s=i==null?void 0:i.controlRect(t);if(!i||!s)return null;i.group.updateWorldMatrix(!0,!0);const r=this.pxPerUnit,o=new ne((s.x+s.w/2-i.content.width/2)/r,0,0);o.y=(Cn/2-(s.y+s.h/2))/r;const a=i.bar.localToWorld(o).project(this.camera),l=this.canvas.getBoundingClientRect();return{x:l.left+(a.x+1)/2*l.width,y:l.top+(1-a.y)/2*l.height}}clientPointForBar(e){const t=this.panels.get(e);if(!t)return null;t.group.updateWorldMatrix(!0,!0);const i=t.bar.getWorldPosition(new ne).project(this.camera),s=this.canvas.getBoundingClientRect();return{x:s.left+(i.x+1)/2*s.width,y:s.top+(1-i.y)/2*s.height}}send(e,t,i,s={}){var a,l;const r=this.contentAt(e,i.clientX,i.clientY),o={kind:t,x:r?r.x:-1,y:r?r.y:-1,hitScale:r?this.hitScaleAt(e,i.clientX,i.clientY):1,clientX:i.clientX,clientY:i.clientY,deltaX:s.deltaX??0,deltaY:s.deltaY??0,detail:t==="click"?i.detail??0:0,shiftKey:!!i.shiftKey};return((l=(a=e.content).pointer)==null?void 0:l.call(a,o))??null}setCursor(e){e!==this.lastCursor&&(this.lastCursor=e,this.o.onCursor?this.o.onCursor(e):this.canvas.style.cursor=e)}setHover(e,t){this.hovered&&this.hovered!==e&&this.send(this.hovered,"leave",t??{clientX:-1,clientY:-1}),this.hovered=e,e||(this.setCursor(""),this.setLens(null))}accepts(e){return!this.passThrough||!this.o.shouldHandle||this.o.shouldHandle(e.target)}onPointerDown(e){var i;if(e.button!==0||!this.accepts(e))return;if((i=this.menu)!=null&&i.isOpen){const s=this.pickMenu(e.clientX,e.clientY);if(s){e.preventDefault(),e.stopPropagation(),this.suppressClick=!0,this.menuAct(s);return}this.menu.close(),this.invalidate()}this.passThrough||this.canvas.focus({preventScroll:!0});const t=this.pick(e.clientX,e.clientY);if(!t){this.passThrough&&this.setFocus(null);return}this.passThrough&&(e.stopPropagation(),this.swallowClick=!0),this.controls&&(this.controls.enabled=!1),this.setFocus(t.panel.id),this.suppressClick=!1,t.part==="bar"&&(t.control||t.action)?(this.pressedControl={panel:t.panel,control:t.control,action:t.action},this.setCursor("pointer")):t.part==="bar"?(this.startDrag(t.panel),this.setCursor("grabbing")):t.handle?(this.startResize(t.panel),this.setCursor("nwse-resize")):(this.pressed=t.panel,this.send(t.panel,"down",e))}onPointerMove(e){var s;if(this.resizing){this.resizeTo(e);return}if(this.dragging){this.dragTo(e);return}if(this.pressed){this.send(this.pressed,"drag",e);return}if(this.pressedControl)return;if(!this.accepts(e)){this.setHover(null,e),this.setHoverBar(null,null),this.setHoverGrip(null);return}if((s=this.menu)!=null&&s.isOpen){const r=this.pickMenu(e.clientX,e.clientY);if(this.menu.setHover(r),r){this.setHover(null,e),this.setHoverBar(null,null),this.setHoverGrip(null),this.setLens(null),this.setCursor("pointer");return}}const t=this.pick(e.clientX,e.clientY);if(this.setLens(t&&t.part==="body"&&!t.handle?t:null),this.setHoverGrip(t!=null&&t.handle?t.panel:null),this.setHover(t&&t.part==="body"&&!t.handle?t.panel:null,e),this.setHoverBar(t&&t.part==="bar"?t.panel:null,(t==null?void 0:t.control)??null,(t==null?void 0:t.action)??null),!t){this.setCursor("");return}if(t.part==="bar"){this.setCursor(t.control||t.action?"pointer":"grab");return}if(t.handle){this.setCursor("nwse-resize");return}const i=this.send(t.panel,"move",e);i&&this.setCursor(i)}setHoverBar(e,t,i=null){this.hoverBar&&this.hoverBar!==e&&this.hoverBar.setHoverControl(null,null),this.hoverBar=e,e==null||e.setHoverControl(t,i)}setHoverGrip(e){this.hoverGrip&&this.hoverGrip!==e&&this.hoverGrip.setHoverGrip(!1),this.hoverGrip=e,e==null||e.setHoverGrip(!0)}onPointerUp(e){var t,i,s,r;if(this.pressedControl=null,this.resizing){const o=this.resizing;if(this.resizing=null,o.moved){this.suppressClick=!0;const a=o.panel.group.position;(i=(t=this.o).onPanelResized)==null||i.call(t,o.panel.id,{w:o.panel.content.width,h:o.panel.content.height},{x:a.x,y:a.y,z:a.z})}this.setCursor("")}if(this.dragging){this.dragging.moved&&(this.suppressClick=!0);const o=this.dragging.panel;this.dragging=null,this.setCursor(""),(r=(s=this.o).onPanelMoved)==null||r.call(s,o.id,{x:o.group.position.x,y:o.group.position.y,z:o.group.position.z})}this.pressed&&(this.send(this.pressed,"up",e),this.pressed=null),this.controls&&(this.controls.enabled=!0)}onClick(e){var i,s,r,o,a,l;if(!this.accepts(e))return;if(this.passThrough&&this.swallowClick&&(this.swallowClick=!1,e.stopPropagation()),this.suppressClick){this.suppressClick=!1;return}const t=this.pick(e.clientX,e.clientY);t&&this.passThrough&&e.stopPropagation(),t&&t.part==="body"&&this.send(t.panel,"click",e),t&&t.part==="bar"&&(t.control?(s=(i=this.o).onPanelControl)==null||s.call(i,t.panel.id,t.control):t.action?(o=(r=this.o).onPanelAction)==null||o.call(r,t.panel.id,t.action):e.detail>=2&&((l=(a=this.o).onPanelActivate)==null||l.call(a,t.panel.id)))}onWheel(e){if(!this.accepts(e))return;const t=this.pick(e.clientX,e.clientY);!t||t.part!=="body"||(e.preventDefault(),e.stopImmediatePropagation(),this.send(t.panel,"wheel",e,{deltaX:e.deltaX,deltaY:e.deltaY}))}onKey(e){if(this.passThrough){const i=e.target;if(i&&(i.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(i.tagName)))return}if(this.menu){if(e.key==="Escape"&&this.menu.isOpen){this.menu.close(),this.invalidate();return}if(e.metaKey&&e.shiftKey&&/^[=+\-_]$/.test(e.key)){const i=this.menu.panel??this.hovered;if(i){e.preventDefault(),this.stepBend(i,e.key==="="||e.key==="+"?xa:-xa);return}}}const t=this.focusedId?this.panels.get(this.focusedId):null;t!=null&&t.content.key&&(t.content.key(e),t.invalidate())}onContextMenu(e){if(!this.menu)return;if(!this.accepts(e)){this.menu.close(),this.invalidate();return}if(this.dragging||this.resizing)return;const t=this.pick(e.clientX,e.clientY);if(!t){this.menu.isOpen&&(this.menu.close(),this.invalidate());return}e.preventDefault(),e.stopPropagation(),this.setFocus(t.panel.id);const i=t.panel.content.width,s=t.panel.content.height,r=t.part==="body"&&t.uv||t.uv?t.uv.x*i:0,o=t.part==="body"&&t.uv?(1-t.uv.y)*s:0;this.menu.open(t.panel,r,o,t.panel.display),this.invalidate()}openDisplayMenu(e,t=8,i=8){const s=this.panels.get(e);!this.menu||!s||(this.menu.open(s,t,i,s.display),this.invalidate())}setMenuColors(e){var t;(t=this.menu)==null||t.setColors(e),this.invalidate()}setBarColors(e){this.barColors={...this.barColors,...e};for(const t of this.panels.values())t.invalidateBar();this.invalidate()}setBarStyle(e){if(this.barStyle!==e){this.barStyle=e;for(const t of this.panels.values())t.invalidateBar();this.invalidate()}}closeDisplayMenu(){var e;(e=this.menu)!=null&&e.isOpen&&(this.menu.close(),this.invalidate())}get displayMenuPanel(){var e;return((e=this.menu)==null?void 0:e.panel)??null}pickMenu(e,t){var s;if(!((s=this.menu)!=null&&s.isOpen))return null;this.setRay(e,t);const i=this.ray.intersectObject(this.menu.mesh,!1)[0];return i!=null&&i.uv?this.menu.rowAtUV(i.uv.x,i.uv.y):null}clientPointForMenuRow(e){var o;if(!((o=this.menu)!=null&&o.isOpen))return null;const{x:t,y:i}=br.rowCentre(e);this.menu.mesh.updateWorldMatrix(!0,!1);const s=this.menu.mesh.localToWorld(new ne((t-br.width/2)/this.pxPerUnit,(br.height/2-i)/this.pxPerUnit,0)).project(this.camera),r=this.canvas.getBoundingClientRect();return{x:r.left+(s.x+1)/2*r.width,y:r.top+(1-s.y)/2*r.height}}menuAct(e){var s;const t=(s=this.menu)==null?void 0:s.panel;if(!t)return;const i=t.display;if(e==="curve-"||e==="curve+"){this.stepBend(t,e==="curve+"?xa:-xa);return}this.applyDisplay(t,{[e]:!i[e]})}stepBend(e,t){this.applyDisplay(e,{curvature:Math.max(wE,Math.min(EE,e.display.curvature+t))})}applyDisplay(e,t){var i,s,r;e.setDisplay(t),((i=this.menu)==null?void 0:i.panel)===e&&this.menu.update(e.display),(r=(s=this.o).onPanelDisplay)==null||r.call(s,e.id,e.display),this.invalidate()}setLens(e){const t=e&&e.uv&&e.panel.display.magnify?e.panel:null;this.lensPanel&&this.lensPanel!==t&&(this.lensPanel.content.surface.setLens(null),this.lensPanel.invalidate()),this.lensPanel=t,t&&e.uv&&(t.content.surface.setLens({x:e.uv.x,y:e.uv.y}),t.invalidate())}startResize(e){var c;(c=this.menu)==null||c.close(),e.group.updateWorldMatrix(!0,!0);const t=e.group.getWorldQuaternion(new Si),i=new ne(1,0,0).applyQuaternion(t),s=new ne(0,1,0).applyQuaternion(t),r=new ne(0,0,1).applyQuaternion(t),o=this.pxPerUnit,a=e.body.localToWorld(new ne(-e.content.width/o/2,e.content.height/o/2,0)),l=new _i().setFromNormalAndCoplanarPoint(r,a);this.resizing={panel:e,tl:a,right:i,up:s,plane:l,moved:!1}}resizeTo(e){const t=this.resizing;this.setRay(e.clientX,e.clientY);const i=new ne;if(!this.ray.ray.intersectPlane(t.plane,i))return;const s=this.pxPerUnit,r=i.sub(t.tl),o=Math.round(r.dot(t.right)*s),a=Math.round(-r.dot(t.up)*s),l=t.panel,c=Math.round(Math.min(l.maxSize.w,Math.max(l.minSize.w,o))),u=Math.round(Math.min(l.maxSize.h,Math.max(l.minSize.h,a)));c===l.content.width&&u===l.content.height||(l.group.position.copy(t.tl).addScaledVector(t.right,c/s/2).addScaledVector(t.up,-u/s/2),l.resize(c,u),t.moved=!0)}startDrag(e){var o;(o=this.menu)==null||o.close(),e.group.updateWorldMatrix(!0,!0);const t=new ne(0,0,1).applyQuaternion(e.group.quaternion),i=new _i().setFromNormalAndCoplanarPoint(t,e.group.position),s=new ne,r=new ne;this.ray.ray.intersectPlane(i,s)&&r.copy(e.group.position).sub(s),this.dragging={panel:e,plane:i,offset:r,moved:!1}}dragTo(e){const t=this.dragging;this.setRay(e.clientX,e.clientY);const i=new ne;this.ray.ray.intersectPlane(t.plane,i)&&(t.panel.group.position.copy(i.add(t.offset)),t.moved=!0,this.invalidate())}dispose(){var e,t,i;(e=this.cancelFly)==null||e.call(this),cancelAnimationFrame(this.raf),this.resizeObserver.disconnect();for(const s of this.disposers)s();for(const s of[...this.panels.values()])this.removePanel(s.id);(t=this.menu)==null||t.dispose(),(i=this.controls)==null||i.dispose();try{this.renderer.forceContextLoss()}catch{}this.renderer.dispose(),this.canvas.remove()}}function PE(n){const e=rl();return e.run(()=>{const t=Te(0),i=Te(0),s=Te(0),r=Te(-1),o=new Map,a=()=>{var x;return((x=n.minCellW)==null?void 0:x.call(n))??210},l=()=>{var x;return((x=n.cellAspect)==null?void 0:x.call(n))??.6},c=()=>sf({count:n.cells().length,width:t.value,minCellW:a(),cellAspect:l(),scrollY:s.value}),u=()=>Rm(c().totalH,i.value);je([n.cells,n.theme,()=>{var x;return(x=n.showVolume)==null?void 0:x.call(n)},()=>{var x;return(x=n.volumeFraction)==null?void 0:x.call(n)},()=>{var x;return(x=n.slotW)==null?void 0:x.call(n)},()=>{var x;return(x=n.colors)==null?void 0:x.call(n)},a,l],()=>{s.value=Math.min(s.value,u()),n.host.redraw()}),je([s,r],()=>n.host.redraw());function f(x,b){t.value=x,i.value=b,s.value=Math.min(s.value,u()),n.host.redraw()}function h(x){const b=u();return b<=0?!1:(s.value=Math.max(0,Math.min(b,s.value+x)),!0)}function m(x,b){const g=wu(c().rects,x,b);return g>=0?n.cells()[g].id:null}function _(x,b){const g=wu(c().rects,x,b);return r.value=g,g}function v(){r.value=-1}function p(x,{dpr:b,glow:g}){var D,T,E,I;Pm(x,{cells:n.cells(),theme:n.theme(),glow:g,showVolume:((D=n.showVolume)==null?void 0:D.call(n))??!0,volumeFraction:((T=n.volumeFraction)==null?void 0:T.call(n))??.22,slotW:((E=n.slotW)==null?void 0:E.call(n))??3,colors:(I=n.colors)==null?void 0:I.call(n),hoveredCell:r.value,scrollY:s.value,minCellW:a(),cellAspect:l(),dpr:b},o)}function d(){o.clear(),e.stop()}return{viewW:t,viewH:i,scrollY:s,hoveredCell:r,layout:c,maxScroll:u,setViewport:f,wheel:h,cellIdAt:m,hover:_,leave:v,paint:p,dispose:d}})}function DE(n){let e=()=>{};const t=n.theme??"phosphor",i=_m({columnDefs:()=>n.columnDefs,defaultColDef:()=>n.defaultColDef,rowData:()=>n.rowData,pinnedBottomRowData:()=>n.pinnedBottomRowData,rowHeight:()=>n.rowHeight??28,theme:()=>t,emit:n.emit??(()=>{}),host:{redraw:()=>e()}});i.init(),i.setViewport(n.width,n.height,n.width,n.height);const s=new es({mode:"world",paint:(l,c)=>i.paint(l,c)}),r=l=>{const c={cx:l.x,cy:l.y,hitScale:l.hitScale};switch(l.kind){case"move":return i.resizing?null:i.hover(c);case"leave":return i.leave(),null;case"down":return i.pointerDown(c,l.clientX,l.clientY),null;case"drag":return i.globalMove(l.clientX,l.clientY),null;case"up":return i.globalUp(),null;case"click":return i.click(c,{shiftKey:l.shiftKey,detail:l.detail}),null;case"wheel":return i.wheel(l.deltaX,l.deltaY,l.shiftKey),null}},o=l=>{if(i.activeFilter.value){if(l.key==="Escape"){l.preventDefault(),i.clearFilter();return}if(l.key==="Enter"){l.preventDefault(),i.closeFilter();return}if(l.key==="Backspace"){l.preventDefault(),i.setFilterText(i.filterPopupValue.value.slice(0,-1)),e();return}if(l.key.length===1&&!l.ctrlKey&&!l.metaKey){l.preventDefault(),i.setFilterText(i.filterPopupValue.value+l.key),e();return}}i.keyDown(l)},a={model:i,surface:s,width:n.width,height:n.height,attach:l=>{e=l},pointer:r,key:o,resize(l,c){a.width=l,a.height=c,i.setViewport(l,c,l,c),e()},dispose:()=>{i.dispose(),s.dispose()}};return a}function fd(n){let e=()=>{};const t=al({entries:n.entries,theme:n.theme??"phosphor",showTimestamps:n.showTimestamps,formatTs:n.formatTs,wordWrap:n.wordWrap,maxLines:n.maxLines}),i=ym({entries:()=>t.entries,theme:()=>t.theme??"phosphor",showTimestamps:()=>t.showTimestamps??!0,formatTs:()=>t.formatTs,wordWrap:()=>t.wordWrap??!0,maxLines:()=>t.maxLines??0,host:{redraw:()=>e()}});i.setViewport(n.width,n.height),i.scrollToBottom();const s=new es({mode:"world",paint:(c,u)=>i.paint(c,u)});let r={x:0,y:0},o=!1;const a=c=>{switch(c.kind){case"move":return i.hover(c.x<0?-1:c.y),null;case"leave":return i.leave(),null;case"down":return r={x:c.clientX,y:c.clientY},o=!1,i.panStart(c.clientX*c.hitScale,c.clientY*c.hitScale),null;case"drag":return Math.hypot(c.clientX-r.x,c.clientY-r.y)>4&&(o=!0),i.panMove(c.clientX*c.hitScale,c.clientY*c.hitScale),null;case"up":return i.panEnd(),null;case"click":return o||i.click(c.x<0?-1:c.y,c.shiftKey),o=!1,null;case"wheel":return i.wheel(c.deltaX,c.deltaY,c.shiftKey),null}},l={model:i,surface:s,width:n.width,height:n.height,attach:c=>{e=c},pointer:a,key:c=>i.keyDown(c),update(c){Object.assign(t,c),e()},resize(c,u){l.width=c,l.height=u,i.setViewport(c,u),e()},dispose:()=>{i.dispose(),s.dispose()}};return l}function hd(n){let e=()=>{};const t=al({candles:n.candles,theme:n.theme,slotW:n.slotW,showVolume:n.showVolume,volumeFraction:n.volumeFraction,overlays:n.overlays,markers:n.markers,compact:n.compact,colors:n.colors}),i=wm({candles:()=>t.candles,theme:()=>t.theme??"phosphor",slotW:()=>t.slotW??8,showVolume:()=>t.showVolume??!0,volumeFraction:()=>t.volumeFraction??Mm,overlays:()=>t.overlays,markers:()=>t.markers,compact:()=>t.compact??!1,colors:()=>t.colors,host:{redraw:()=>e()}});i.setViewport(n.width,n.height);const s=new es({mode:"world",paint:(a,l)=>i.paint(a,l)}),r=a=>{switch(a.kind){case"move":return i.hoverAt(a.x,a.y),null;case"leave":return i.leave(),null;case"down":return i.panStart(a.clientX*a.hitScale),null;case"drag":return i.panMove(a.clientX*a.hitScale),null;case"up":return i.panEnd(),null;case"wheel":return i.wheel(a.deltaX,a.deltaY,a.shiftKey,a.x),null}},o={model:i,surface:s,width:n.width,height:n.height,attach:a=>{e=a},pointer:r,key:a=>i.keyDown(a),update(a){Object.assign(t,a),e()},resize(a,l){o.width=a,o.height=l,i.setViewport(a,l),e()},dispose:()=>{i.dispose(),s.dispose()}};return o}function LE(n){let e=()=>{};const t=al({cells:n.cells,theme:n.theme,showVolume:n.showVolume,volumeFraction:n.volumeFraction,slotW:n.slotW,minCellW:n.minCellW,cellAspect:n.cellAspect,colors:n.colors}),i=PE({cells:()=>t.cells,theme:()=>t.theme??"phosphor",showVolume:()=>t.showVolume??!0,volumeFraction:()=>t.volumeFraction??.22,slotW:()=>t.slotW??3,colors:()=>t.colors,minCellW:()=>t.minCellW??210,cellAspect:()=>t.cellAspect??.6,host:{redraw:()=>e()}});i.setViewport(n.width,n.height);const s=new es({mode:"world",paint:(a,l)=>i.paint(a,l)}),r=a=>{var l;switch(a.kind){case"move":return i.hover(a.x,a.y)>=0?"pointer":null;case"leave":return i.leave(),null;case"click":{const c=i.cellIdAt(a.x,a.y);return c&&((l=n.onCellClick)==null||l.call(n,c)),null}case"wheel":return i.wheel(a.deltaY),null;default:return null}},o={model:i,surface:s,width:n.width,height:n.height,attach:a=>{e=a},pointer:r,update(a){Object.assign(t,a),e()},resize(a,l){o.width=a,o.height=l,i.setViewport(a,l),e()},dispose:()=>{i.dispose(),s.dispose()}};return o}function IE(n){let e=()=>{},t={...n};const i=()=>((t.min??-1)+(t.max??1))/2;let s=t.animate===!1?t.value:i(),r=0;const o=new es({mode:"world",paint:(c,{dpr:u,glow:f})=>{Dm(c,{dpr:u,theme:t.theme??"none",colors:t.colors,glow:f,shown:s,value:t.value,min:t.min??-1,max:t.max??1,readout:t.readout,stance:t.stance,sub:t.sub,leftLabel:t.leftLabel??"−",rightLabel:t.rightLabel??"+",sideLetters:t.sideLetters??["−","+"],marks:t.marks??[],meter:t.meter??null,caption:t.caption,note:t.note,items:t.items??[],emptyText:t.emptyText})}}),a=()=>{if(cancelAnimationFrame(r),t.animate===!1){s=t.value,e();return}const c=()=>{const u=t.value-s;if(Math.abs(u)<.004){s=t.value,e();return}s+=u*.18,e(),r=requestAnimationFrame(c)};r=requestAnimationFrame(c)},l={surface:o,width:n.width,height:n.height,attach:c=>{e=c,a()},resize(c,u){l.width=c,l.height=u,e()},update(c){const u=c.value!==void 0&&c.value!==t.value;t={...t,...c},u||c.animate!==void 0?a():e()},get shown(){return s},dispose:()=>{cancelAnimationFrame(r),e=()=>{},o.dispose()}};return l}const ds=300,UE=36e5,FE=Date.UTC(2026,9,1,0,0,0);let gc=20261122;const wa=()=>(gc=gc*1664525+1013904223>>>0,gc/4294967296),Rn=[];let dd=100;for(let n=0;n<ds;n++){const e=dd,t=e*(1+(wa()-.48)*.02+Math.sin(n/17)*.002),i=Math.max(e,t)*(1+wa()*.006),s=Math.min(e,t)*(1-wa()*.006);Rn.push({start:FE+n*UE,open:e,high:i,low:s,close:t,volume:800+Math.round(wa()*2200)}),dd=t}const Um=n=>Rn.map((e,t)=>t<n-1?NaN:Rn.slice(t-n+1,t+1).reduce((i,s)=>i+s.close,0)/n),Fa=Um(20),pd=Rn.map((n,e)=>e<19?NaN:Math.sqrt(Rn.slice(e-19,e+1).reduce((t,i)=>t+(i.close-Fa[e])**2,0)/20)),NE=[{kind:"band",upper:Fa.map((n,e)=>n+2*pd[e]),lower:Fa.map((n,e)=>n-2*pd[e]),middle:Fa,color:"#6ee7a7"},{kind:"line",data:Um(50),color:"#fbbf24",label:"SMA50"},{kind:"hline",price:Rn[ds-1].close,color:"#60a5fa",label:"last"}],OE=[{timestamp:Rn[ds-40].start,price:Rn[ds-40].low,kind:"entry"},{timestamp:Rn[ds-12].start,price:Rn[ds-12].high,kind:"exit"},{timestamp:Rn[ds-90].start,price:Rn[ds-90].low,kind:"entry",label:"E"}];function BE(n){return Array.from({length:n},(e,t)=>{const i=Rn.slice(t*7,t*7+70),s=t%3===0;return{id:`P${t}`,title:t%5===4?`Will the long question number ${t} resolve before the end of the quarter?`:`AAPL${t}`,badge:t%2?"EQ":"₿",note:`${t%2?"-":"+"}${(t*.37+.2).toFixed(2)}%`,noteColor:t%2?"#e74c3c":"#00bc8c",open:s,candles:i,overlays:s?[{kind:"hline",price:i[20].close,color:"#5b8ff9",dashed:!1,label:"entry"}]:[]}})}const kE={class:"ws3d-bar"},zE=["aria-pressed"],HE={key:0,class:"ws3d-caption",role:"status"},VE={key:1,class:"ws3d-hint ws3d-hint-touch"},md=26,GE=9e3,WE=ci({__name:"Workspace3D",props:{theme:{}},setup(n){const e=n,t=Te(null),i=Te(""),s=Te(!1),r=Te(!1),o={paper:{bars:{bg:"#e6edf6",bgFocused:"#f3f7fc",line:"#b9c7da",lineFocused:"#2f6fd0",text:"#5a6b80",textFocused:"#1d2b3d",title:"#2f6fd0",titleFocused:"#1f56ad",box:"#b9c7da",boxFocused:"#8aa0bd",accent:"#1f9d66",accentText:"#0b2a1a"},menu:{bg:"#f8fafd",border:"#b9c7da",text:"#1d2b3d",muted:"#6b7c92",accent:"#2f6fd0",divider:"#d6dfeb",hover:"rgba(47,111,208,0.10)"},bg:"radial-gradient(ellipse at 50% 30%, #fbfdff 0%, #eaf1fa 55%, #d3e0f1 100%)",dot:"rgba(47,111,208,0.16)",floor:"#2f6fd0",floorAlpha:.55,panel:{curvature:5,scanlines:!1,glow:!1},up:"#16794f",down:"#c0392b",ui:{ink:"#2f6fd0",btnBg:"rgba(255,255,255,0.75)",btnBorder:"#b9c7da",btnInk:"#33465e",btnHoverInk:"#fff",capBg:"rgba(31,86,173,0.92)",capInk:"#fff",hint:"#5a6b80"}},none:{bars:{bg:"#12122a",bgFocused:"#181840",line:"#26324a",lineFocused:"#40a0f0",text:"#6a85a8",textFocused:"#b8d0ea",title:"#40a0f0",titleFocused:"#7cc4ff",box:"#26324a",boxFocused:"#3a5a80",accent:"#00bc8c",accentText:"#e8fff6"},menu:{bg:"#10182a",border:"#2a3a55",text:"#c0d0e0",muted:"#6a7f96",accent:"#40a0f0",divider:"#1e2a3a",hover:"rgba(255,255,255,0.07)"},bg:"radial-gradient(ellipse at 50% 30%, #131c33 0%, #0a1020 60%, #060a14 100%)",dot:"rgba(64,160,240,0.14)",floor:"#40a0f0",floorAlpha:.5,panel:{curvature:8,scanlines:!0,glow:!1},up:"#00bc8c",down:"#e74c3c",ui:{ink:"#40a0f0",btnBg:"rgba(16,24,42,0.78)",btnBorder:"#2a3a55",btnInk:"#a8c4e4",btnHoverInk:"#06101e",capBg:"rgba(64,160,240,0.95)",capInk:"#06101e",hint:"#6a85a8"}},phosphor:{bars:{},menu:{},bg:"radial-gradient(ellipse at 50% 30%, #0e1a22 0%, #070d12 60%, #04080b 100%)",dot:"rgba(110,231,167,0.14)",floor:"#6ee7a7",floorAlpha:.5,panel:{curvature:10,scanlines:!0,glow:!0},up:"#6ee7a7",down:"#f87171",ui:{ink:"#6ee7a7",btnBg:"rgba(8,19,14,0.7)",btnBorder:"#2f6b4c",btnInk:"#9fd9bd",btnHoverInk:"#06150e",capBg:"rgba(110,231,167,0.95)",capInk:"#06150e",hint:"#6fae8f"}},amber:{bars:{bg:"#1a1205",bgFocused:"#271a07",line:"#5e4310",lineFocused:"#ffcc33",text:"#b8883a",textFocused:"#ffd983",title:"#ffcc33",titleFocused:"#ffe08a",box:"#5e4310",boxFocused:"#8a6418",accent:"#ffcc33",accentText:"#2a1c04"},menu:{bg:"#1a1205",border:"#5e4310",text:"#ffd983",muted:"#b8883a",accent:"#ffcc33",divider:"#3a2a0a",hover:"rgba(255,204,51,0.10)"},bg:"radial-gradient(ellipse at 50% 30%, #20160a 0%, #120c04 60%, #0a0702 100%)",dot:"rgba(255,204,51,0.13)",floor:"#ffb62e",floorAlpha:.5,panel:{curvature:10,scanlines:!0,glow:!0},up:"#ffcc33",down:"#d9531e",ui:{ink:"#ffcc33",btnBg:"rgba(26,18,5,0.78)",btnBorder:"#5e4310",btnInk:"#e0b560",btnHoverInk:"#1a1205",capBg:"rgba(255,204,51,0.95)",capInk:"#1a1205",hint:"#b8883a"}}},a=()=>o[e.theme],l=()=>{const U=a();return{"--bg":U.bg,"--dot":U.dot,"--ink":U.ui.ink,"--btn-bg":U.ui.btnBg,"--btn-border":U.ui.btnBorder,"--btn-ink":U.ui.btnInk,"--btn-hover-ink":U.ui.btnHoverInk,"--cap-bg":U.ui.capBg,"--cap-ink":U.ui.capInk,"--hint":U.ui.hint}},c=["BTC-USD","ETH-USD","SOL-USD","AVAX-USD","LINK-USD","DOGE-USD","ADA-USD","XRP-USD"],u=Array.from({length:80},(U,k)=>({id:k+1,product:c[k%c.length],side:k%3===0?"short":"long",pnl:Math.round(Math.sin(k*1.7)*480)/10,size:100+k*37%900})),f=Date.UTC(2026,10,22,14,0,0),h=["info","info","success","warn","debug","info"],m=Array.from({length:60},(U,k)=>({ts:f+k*7e3,level:h[k%h.length],text:`scanner cycle ${k*3} complete — ${k%5} candidates passed the filter`})),_=U=>{const k=new Date(U);return`${String(k.getUTCHours()).padStart(2,"0")}:${String(k.getUTCMinutes()).padStart(2,"0")}:${String(k.getUTCSeconds()).padStart(2,"0")}`},v={trades:{x:0,y:0,w:560,h:320,title:"Open positions"},candle:{x:580,y:0,w:600,h:320,title:"BTC-USD · 1h"},tilt:{x:1200,y:0,w:340,h:320,title:"Net tilt"},wall:{x:0,y:370,w:740,h:320,title:"Charts"},log:{x:760,y:370,w:780,h:320,title:"Monitor log"}},p=1540,d=690+md;let x=null,b=null,g=null,D=0,T=null,E=null;function I(U,k,X){const ye=new Yn({transparent:!0,depthWrite:!1,side:Jn,uniforms:{uColor:{value:new ht(U)},uAlpha:{value:k},uCell:{value:.3},uFar:{value:20},uBack:{value:0}},vertexShader:"varying vec3 vP; void main() { vP = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",fragmentShader:`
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
      }`}),ve=new Bt(new en(80,80),ye);return ve.rotation.x=-Math.PI/2,ve.position.set(0,X,-10),ve.renderOrder=-10,ve.name="floor",ve}function y(U){if(!x||!U||H)return;const k=`wallchart-${U.id}`;if(x.panels.has(k)){x.expand(k);return}const X=a(),ye=hd({width:560,height:320,candles:U.candles,overlays:U.overlays,theme:e.theme});x.addPopup({id:k,title:`${U.title} · 1h`,content:ye,look:{curvature:X.panel.curvature,scanlines:X.panel.scanlines,vignette:!1},glow:X.panel.glow,resizable:!0},{})}let M=0,R=null;function F(U,k){const X=Math.cos(k),ye=Math.sin(k),ve=Ee=>[Ee[0]*X+Ee[2]*ye,Ee[1],-Ee[0]*ye+Ee[2]*X];return{position:ve(U.position),target:ve(U.target)}}const O=(U,k,X)=>{const ye=Math.min(1,Math.max(0,(X-U)/(k-U)));return ye*ye*(3-2*ye)};function $(){!E||!T||(T.material.uniforms.uBack.value=O(.35,.9,Math.abs(E.getAzimuthalAngle())))}const Z=()=>te(!1);function q(U){U.addEventListener("change",$)}let Q=null,H=!1;const ie=U=>{Q={x:U.clientX,y:U.clientY},H=!1},B=U=>{Q&&Math.hypot(U.clientX-Q.x,U.clientY-Q.y)>5&&(H=!0)};function J(U){U.addEventListener("pointerdown",Z,!0),U.addEventListener("wheel",Z,{capture:!0,passive:!0}),U.addEventListener("pointerdown",ie,!0),U.addEventListener("pointermove",B,!0)}function Y(U){U==null||U.removeEventListener("pointerdown",Z,!0),U==null||U.removeEventListener("wheel",Z,!0),U==null||U.removeEventListener("pointerdown",ie,!0),U==null||U.removeEventListener("pointermove",B,!0)}async function fe(U=!1){if(!x||r.value)return;U||L(),x.expandedId&&await x.unexpand(void 0,{ms:500});const k=R=x.getCameraPose(),X=++M;r.value=!0;const ye=performance.now();await new Promise(ve=>{const Ee=He=>{if(M!==X||!x){ve();return}const be=Math.min(1,(He-ye)/GE),De=be<.5?2*be*be:1-Math.pow(-2*be+2,2)/2;x.setCameraPose(F(k,De*Math.PI*2)),be<1?requestAnimationFrame(Ee):ve()};requestAnimationFrame(Ee)}),M===X&&x&&(x.setCameraPose(k),r.value=!1,$())}function te(U){r.value&&(M++,r.value=!1,U&&R&&x&&x.flyTo(R,700))}function de(){r.value?te(!0):fe()}function Me(U){const k=t.value,X=a(),ye=e.theme;x=new RE({container:k,transparent:!0,controls:(xe,Ce)=>{const ke=new uE(xe,Ce);return ke.enableDamping=!0,ke.minDistance=.4,ke.maxDistance=16,ke.zoomSpeed=.9,E=ke,q(ke),ke},cameraPosition:[0,0,6],displayMenu:{colors:X.menu},onFocus:xe=>We(xe),barStyle:"cockpit",barColors:X.bars,onPanelActivate:xe=>{const Ce=x.facingPose(xe,{margin:.04});Ce&&x.flyTo(Ce,650)},onPanelControl:(xe,Ce)=>{const ke=x.panels.get(xe);if(Ce==="info"){N(xe);return}if(Ce==="minimize"){x.setPanelMinimized(xe,!ke.minimized);return}if(Ce==="close"){x.closePanel(xe);return}x.toggleExpand(xe)}});const ve=x.addPanel.bind(x);x.addPanel=xe=>Ge(ve(xe));const Ee={curvature:X.panel.curvature,scanlines:X.panel.scanlines,vignette:!1},He=X.panel.glow,be=x.pxPerUnit,De=xe=>{const Ce=v[xe];return[(Ce.x+Ce.w/2-p/2)/be,-(Ce.y+md+Ce.h/2-d/2)/be,0]},V=(xe,Ce,ke={})=>x.addPanel({id:xe,title:v[xe].title,content:Ce,position:De(xe),look:Ee,glow:He,controls:["info","minimize","maximize"],resizable:!0,...ke});V("trades",DE({width:v.trades.w,height:v.trades.h,theme:ye,rowData:u,columnDefs:[{field:"id",headerName:"ID",width:60,sortable:!0},{field:"product",headerName:"Product",width:130,sortable:!0,filter:!0},{field:"side",headerName:"Side",width:90,sortable:!0},{field:"pnl",headerName:"P&L %",width:110,sortable:!0,cellStyle:xe=>({color:xe.value>=0?X.up:X.down})},{field:"size",headerName:"Size",width:100,sortable:!0}],rowHeight:24})),V("candle",hd({width:v.candle.w,height:v.candle.h,candles:Rn,overlays:NE,markers:OE,theme:ye})),g=IE({width:v.tilt.w,height:v.tilt.h,theme:ye,value:.62,min:-1,max:1,stance:"net long",sub:"5 long · 3 short · 9 flat",leftLabel:"SHORT",rightLabel:"LONG",sideLetters:["S","L"],caption:"tilt of the book",note:"a gauge, in the same scene",items:[{label:"BTC",side:"right",value:"+2.1%",tone:"up"},{label:"ETH",side:"right",value:"+0.8%",tone:"up"},{label:"XRP",side:"left",value:"−1.4%",tone:"down"}]}),V("tilt",g);const W=BE(9);V("wall",LE({width:v.wall.w,height:v.wall.h,cells:W,theme:ye,onCellClick:xe=>y(W.find(Ce=>Ce.id===xe))})),V("log",fd({width:v.log.w,height:v.log.h,entries:m,theme:ye,formatTs:_})),T=I(X.floor,X.floorAlpha,-358/be-.12),x.scene.add(T),J(k);const K=U??re();K&&x.setCameraPose(K),b=setInterval(()=>{const xe=Math.round(Math.sin(Date.now()/4e3)*90)/100;g==null||g.update({value:xe,stance:xe>=0?"net long":"net short"})},2500),window.__ws3d={stage:x,overview:ce,recenter:ge,tour:S,stopTour:L,openAbout:N,toggleRotate:de,spin:fe,poseAt:F,rotating:()=>r.value,get orbit(){return E},get floor(){return T},theme:()=>e.theme,layout:v,setCaption:xe=>{i.value=xe},setTilt:xe=>{b&&clearInterval(b),b=null,g==null||g.update({value:xe,stance:xe>=0?"net long":"net short"})}}}const _e=new Map,Be=U=>{const k=a();return new ht(U?k.bars.lineFocused??k.ui.ink:k.bars.line??k.ui.btnBorder)};function Ge(U){const k=new Qi;k.setAttribute("position",new Wi([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3));const X=new Cb(k,new om({color:Be((x==null?void 0:x.focusedId)===U.id),depthWrite:!1,toneMapped:!1})),ye=()=>{const ve=U.content.width/x.pxPerUnit,Ee=U.content.height/x.pxPerUnit,He=U.bar.geometry.parameters.height,be=U.minimized?He:Ee+He,De=U.minimized?Ee/2+He/2:He/2;(X.scale.x!==ve||X.scale.y!==be||X.position.y!==De)&&(X.scale.set(ve,be,1),X.position.y=De,X.updateMatrixWorld(!0))};return ye(),X.onBeforeRender=ye,X.frustumCulled=!1,X.position.z=.002,U.group.add(X),_e.set(U.id,X),U}function We(U){for(const[k,X]of _e){if(!(x!=null&&x.panels.has(k))){X.geometry.dispose(),_e.delete(k);continue}X.material.color.copy(Be(k===U))}x==null||x.invalidate()}function Se(){_e.clear(),b&&clearInterval(b),b=null,T&&(T.geometry.dispose(),T.material.dispose()),T=null,M++,r.value=!1,E=null,Y(t.value),x==null||x.dispose(),x=null,g=null}const P={trades:["A sortable, filterable canvas grid.","Click a header to sort; the funnel opens a filter you type into — there is no DOM input in 3D.","Rows are real data: select, copy as TSV, double-click to open."],candle:["A three.js candlestick chart.","Wheel zooms the series, drag pans, hover shows the crosshair and the OHLCV strip.","Overlays (Bollinger band, SMA50), a live price line and trade markers."],tilt:["A bipolar gauge.","The needle eases to each new reading; the figure and stance follow it."],wall:["A wall of mini charts drawn into ONE surface.","Hover rings a card, a click reports it, the wheel scrolls the wall.","Open positions are framed, with their P&L and entry line."],log:["A scrolling console.","Follows the tail until you scroll up; select and copy lines."]};function N(U){if(!x)return;const k=`about-${U}`;if(x.panels.has(k)){x.expand(k);return}const X=a(),ye=P[U].map(Ee=>({text:Ee,level:"info"})),ve=fd({width:520,height:220,entries:ye,theme:e.theme,showTimestamps:!1});ve.model.setScroll(0),x.addPopup({id:k,title:`About — ${v[U].title}`,content:ve,look:{curvature:X.panel.curvature,scanlines:X.panel.scanlines,vignette:!1},glow:X.panel.glow,resizable:!0},{near:U})}const A=typeof matchMedia<"u"?matchMedia("(max-width: 640px)"):null,he=()=>!!(A!=null&&A.matches);function se(){const U=x==null?void 0:x.framePose(void 0,{margin:.12});if(!U)return null;const k=.17;return{position:[U.position[0],U.position[1]-k,U.position[2]],target:[U.target[0],U.target[1]-k,U.target[2]]}}function re(){return he()?(x==null?void 0:x.facingPose("candle",{margin:.04}))??null:se()}function ce(){te(!1);const U=se();U&&x.flyTo(U,800)}function ge(){if(te(!1),x!=null&&x.expandedId)x.unexpand();else{const U=re();U&&x.flyTo(U,800)}}const le=U=>new Promise(k=>setTimeout(k,U));let w=null;async function S(){if(s.value){L();return}te(!1),s.value=!0;const U=++D,k=()=>D===U&&!!x,X=[{text:"Zoom out — the whole workspace in one view",run:()=>ce(),hold:1500},{text:"Fly in — □ expands a panel until it fills the view",run:()=>x.expand("trades",{ms:900}),hold:1500},{text:"Fly out — □ again restores the view you had",run:()=>x.unexpand(void 0,{ms:900}),hold:1300},{text:"Fly in on the chart …",run:()=>x.expand("candle",{ms:900}),hold:1400},{text:"… and out again",run:()=>x.unexpand(void 0,{ms:900}),hold:1100},{text:"ⓘ opens a pop-up in the wall — the camera flies to it",run:()=>{w="about-wall",N("wall")},hold:2300},{text:"Close it — and the camera flies back",run:async()=>{await x.closePanel("about-wall",{ms:900}),w=null},hold:1200},{text:"Rotate — a full 360° spin round the wall",run:()=>fe(!0),hold:400},{text:"Back out to the overview",run:()=>ce(),hold:1500}];for(const ye of X){if(!k())break;i.value=ye.text,await ye.run(),await le(ye.hold)}D===U&&(i.value="",s.value=!1)}function L(){D++,s.value=!1,i.value="",te(!1),w&&(x!=null&&x.panels.has(w))&&x.closePanel(w,{ms:0}),w=null,x==null||x.flyTo(x.getCameraPose(),0),x!=null&&x.expandedId&&x.unexpand(void 0,{ms:600})}return je(()=>e.theme,()=>{if(!x)return;const U=x.getCameraPose();L(),Se(),Me(U)}),Sn(()=>{Me(null)}),Ou(()=>{D++,Se(),delete window.__ws3d}),(U,k)=>(Ze(),pt("div",{class:Vt(["ws3d",`t-${n.theme}`]),style:On(l()),"data-testid":"ws3d"},[Pe("div",{ref_key:"host",ref:t,class:"ws3d-stage"},null,512),Pe("div",kE,[k[0]||(k[0]=Pe("span",{class:"ws3d-title"},"3D workspace",-1)),Pe("button",{class:"ws3d-btn",title:"Zoom the whole workspace out until every panel is in frame",onClick:ce},"Overview"),Pe("button",{class:"ws3d-btn",title:"Fly back to the start",onClick:ge},"Recenter"),Pe("button",{class:Vt(["ws3d-btn",{on:r.value}]),"aria-pressed":r.value,title:"Spin the camera a full 360° around the wall (a drag or the wheel takes the camera back; click again to stop)",onClick:de},ln(r.value?"■ Spin":"⟳ Rotate"),11,zE),Pe("button",{class:Vt(["ws3d-btn",{on:s.value}]),title:"Play a tour: zoom out, fly in on a panel and out again, a pop-up joining the wall, a sweep around it",onClick:S},ln(s.value?"■ Stop":"▶ Tour"),3)]),i.value?(Ze(),pt("div",HE,ln(i.value),1)):Gt("",!0),i.value?Gt("",!0):(Ze(),pt("div",VE,[...k[1]||(k[1]=[Pt("drag to ",-1),Pe("b",null,"orbit",-1),Pt(" · pinch to ",-1),Pe("b",null,"zoom",-1),Pt(" · two fingers to ",-1),Pe("b",null,"pan",-1),Pt(" · ",-1),Pe("b",null,"□",-1),Pt(" expands a panel · ",-1),Pe("b",null,"ⓘ",-1),Pt(" help",-1)])])),k[2]||(k[2]=Pe("div",{class:"ws3d-hint ws3d-hint-desk"},[Pt("scroll to "),Pe("b",null,"zoom"),Pt(" · drag to "),Pe("b",null,"orbit"),Pt(" · "),Pe("b",null,"⟳"),Pt(" spins 360° round the wall · "),Pe("b",null,"□"),Pt(" expands a panel (and flies back) · "),Pe("b",null,"ⓘ"),Pt(" opens a pop-up beside it · double-click a title bar to face it · right-click a panel for its display menu · the look follows the Theme menu")],-1))],6))}}),XE=ui(WE,[["__scopeId","data-v-662c0d9b"]]),YE={class:"demo-bar"},$E={class:"demo-tabs"},qE={key:1,class:"demo-btns"},KE={key:2},jE={key:3},ZE={key:4},JE={class:"demo-btns"},QE=["value"],eT={class:"tab-content"},tT={class:"tab-content"},nT={class:"tab-content"},iT={class:"tab-content"},sT={class:"tab-content"},rT={class:"tab-content"},oT={key:0,class:"stage-tab"},aT=720,lT=ci({__name:"App",setup(n){const e=Te((()=>{const V=new URLSearchParams(location.search).get("tab");return["grid","workspace","stage3d","log","candle","wall","terminal","gauge"].includes(V??"")?V:"stage3d"})()),t=Te(e.value==="stage3d"?"paper":"none"),i=nt(()=>t.value!=="paper"),s=Te(null),r=()=>{s.value&&s.value.value!==t.value&&(s.value.value=t.value)};Sn(()=>{r(),window.addEventListener("pageshow",r)}),kn(()=>window.removeEventListener("pageshow",r));const o=["momentum_breakout_daily","ema_adx_daily","hh_hl_trend_follow_daily","keltner_breakout_daily","donchian_breakout_daily","hma_trend_daily","adx_psar_daily","bull_flag_breakout_long_stock_daily"],a=["BTC-USD","ETH-USD","SOL-USD","AAPL","NVDA","MSFT","TSLA","AMZN","META","GOOGL"],l=["coinbase","coinbase","coinbase","alpaca","alpaca","alpaca","alpaca","alpaca","alpaca","alpaca"];function c(V,W){return+(Math.random()*(W-V)+V).toFixed(4)}function u(V){return V[Math.floor(Math.random()*V.length)]}function f(V){return V.toISOString().replace("T"," ").slice(0,19)}const h=Date.now(),m=["trending","ranging","volatile"],_=["NY","London","Tokyo","AH"],v=Array.from({length:240},(V,W)=>{const K=W%a.length,xe=a[K],Ce=l[K],ke=u(o),G=h-Math.floor(Math.random()*30*24*36e5),Ae=Math.random()<.15,ue=c(10,3e3),we=c(-8,22),Ue=+(we-.12).toFixed(4),Ne=+(ue*c(.2,2)).toFixed(2),Qe=Ae?null:G+Math.floor(Math.random()*15*24*36e5);return{timestamp:f(new Date(G)),entry_timestamp:f(new Date(G)),exit_timestamp:Qe?f(new Date(Qe)):"",product:xe,strategy:ke,exchange:Ce,status:Ae?"open":"closed",entry_price:ue.toFixed(4),exit_price:Ae?"":c(ue*.92,ue*1.25).toFixed(4),pnl_pct:we.toFixed(4),net_pnl_pct:Ue.toFixed(4),size_base:c(.001,2).toFixed(6),notional:Ne.toFixed(2),reason:Ae?"":u(["tp_hit","sl_hit","timeout","manual"]),take_profit_pct:c(10,25).toFixed(2),rsi_at_entry:c(20,80).toFixed(1),slippage_pct:(Math.random()*.08).toFixed(3),drawdown_pct:(-Math.random()*5).toFixed(2),mae_pct:(-Math.random()*3).toFixed(2),mfe_pct:(Math.random()*8).toFixed(2),hold_days:Math.floor(Math.random()*14+1),vol_score:(Math.random()*10).toFixed(1),regime:u(m),session:u(_)}}),p=V=>W=>W.value!==""&&W.value!=null&&!isNaN(Number(W.value))?Number(W.value).toFixed(V):"",d=V=>V.value!==""&&V.value!=null&&!isNaN(Number(V.value))?Number(V.value).toFixed(2)+"%":"—",x={textAlign:"right"};function b(V){var G,Ae;const W=(G=V.data)==null?void 0:G.entry_timestamp,K=(Ae=V.data)==null?void 0:Ae.exit_timestamp;if(!W||!K)return"—";const xe=new Date(K).getTime()-new Date(W).getTime();if(xe<0)return"—";const Ce=Math.floor(xe/36e5),ke=Math.floor(xe%36e5/6e4);return Ce>0?`${Ce}h ${ke}m`:`${ke}m`}const g=[{headerName:"Entry Time",width:148,sort:"desc",valueGetter:V=>V.data.entry_timestamp||V.data.timestamp||""},{headerName:"Exit Time",width:148,valueGetter:V=>V.data.exit_timestamp||""},{headerName:"Duration",width:80,valueFormatter:b,cellStyle:{...x,color:"#7a90a8"}},{headerName:"Status",width:72,filter:!0,valueGetter:V=>V.data.status??"closed",cellStyle:V=>({color:V.value==="open"?"#00bc8c":"#e74c3c"}),aggFunc:"count",aggValueFormatter:V=>`${V} rows`},{field:"product",width:105,filter:!0},{field:"exchange",width:82,filter:!0},{field:"strategy",width:220,filter:!0},{field:"entry_price",width:100,headerName:"Entry",valueFormatter:p(4),cellStyle:x},{field:"exit_price",width:100,headerName:"Exit",valueFormatter:p(4),cellStyle:x},{field:"size_base",width:88,headerName:"Size",valueFormatter:p(4),cellStyle:x},{field:"notional",width:88,headerName:"Notional",valueFormatter:p(2),cellStyle:x,aggFunc:"sum",aggValueFormatter:V=>Number(V).toFixed(2)},{field:"pnl_pct",width:80,headerName:"PnL %",valueFormatter:d,cellStyle:V=>({...x,color:Number(V.value)>=0?"#00bc8c":"#e74c3c"}),aggFunc:"avg",aggValueFormatter:V=>`${Number(V).toFixed(2)}%`},{field:"net_pnl_pct",width:88,headerName:"Net PnL %",valueFormatter:d,cellStyle:V=>({...x,color:Number(V.value)>=0?"#00bc8c":"#e74c3c"}),aggFunc:"avg",aggValueFormatter:V=>`${Number(V).toFixed(2)}%`},{field:"take_profit_pct",width:72,headerName:"TP %",valueFormatter:d,cellStyle:x},{field:"rsi_at_entry",width:68,headerName:"RSI",valueFormatter:p(1),cellStyle:V=>({...x,color:Number(V.value)>65?"#e74c3c":Number(V.value)<35?"#00bc8c":"#7a90a8"}),aggFunc:"avg",aggValueFormatter:V=>Number(V).toFixed(1)},{field:"reason",width:88,filter:!0},{headerName:"Slippage %",width:72,field:"slippage_pct",cellStyle:x},{headerName:"Commission",width:88,valueGetter:V=>(Number(V.data.notional)*5e-4).toFixed(4),cellStyle:x,aggFunc:"sum",aggValueFormatter:V=>Number(V).toFixed(4)},{headerName:"Drawdown %",width:84,field:"drawdown_pct",cellStyle:{...x,color:"#e74c3c"},aggFunc:"min",aggValueFormatter:V=>`${Number(V).toFixed(2)}%`},{headerName:"MAE %",width:72,field:"mae_pct",cellStyle:{...x,color:"#e74c3c"},aggFunc:"min",aggValueFormatter:V=>`${Number(V).toFixed(2)}%`},{headerName:"MFE %",width:72,field:"mfe_pct",cellStyle:{...x,color:"#00bc8c"},aggFunc:"max",aggValueFormatter:V=>`${Number(V).toFixed(2)}%`},{headerName:"Hold Days",width:76,field:"hold_days",cellStyle:x,aggFunc:"avg",aggValueFormatter:V=>Number(V).toFixed(1)},{headerName:"Vol Score",width:76,field:"vol_score",cellStyle:x},{headerName:"Regime",width:82,field:"regime",filter:!0},{headerName:"Session",width:76,field:"session",filter:!0}],D={resizable:!0,sortable:!0},T=Te(null),E=Te(25),I=Te(!0),y=Te(!0),M=Te(!1),R=Te(!1),F=Te(-1),O=Te([{label:"QQQ",side:"left",value:"+1.4%",tone:"up"},{label:"IWM",side:"left",value:"−0.3%",tone:"down"},{label:"TLT",side:"right",value:"+0.8%",tone:"up"}]),$=nt(()=>F.value>0?"net long":F.value<0?"net short":"flat"),Z=nt(()=>F.value<=-2?"CRASH-POSITIONED — the short tilt is the insurance paying out.":F.value<0?"tilting short — a downtrend is developing.":F.value===0?"balanced — no clear trend.":"calm tape — riding the up-trends; would flip short as a selloff develops."),q=Te(.31),Q=nt(()=>{const V=q.value;return{label:"margin guard",hint:"liquidation headroom · reserve +$200.00",value:V,min:0,max:.6,valueText:V.toFixed(2),tone:V<.15?"down":V<.25?"warn":"up",thresholds:[{value:.25,label:"top-up",color:"neutral"},{value:.15,label:"de-risk",color:"left"},{value:.05,label:"halt",color:"left"}]}});function H(){let V=F.value;for(;V===F.value;)V=Math.floor(Math.random()*9)-4;F.value=V,q.value=+(.03+Math.random()*.5).toFixed(2)}const ie=Te(typeof window<"u"?window.innerWidth:1200),B=nt(()=>ie.value<aT);function J(){ie.value=window.innerWidth}Sn(()=>window.addEventListener("resize",J)),kn(()=>window.removeEventListener("resize",J)),je(B,V=>{V&&e.value==="workspace"&&(e.value="grid")},{immediate:!0});const Y=Te(!1),fe=Te(""),te=Te("all"),de=Te(0),Me=Te(!0),_e=Te(!1),Be=Te(!1);je(e,V=>{V==="grid"&&de.value++});function Ge(V){T.value=V.api,window.__cathodeGridApi=V.api,V.api.setGridOption("rowData",v),te.value!=="all"&&Se(te.value)}function We(V){var K;const W=V.target.value;fe.value=W,(K=T.value)==null||K.setGridOption("quickFilterText",W)}function Se(V){var W,K,xe;te.value=V,V==="all"?(W=T.value)==null||W.setFilterModel(null):(K=T.value)==null||K.setFilterModel({status:{type:"equals",filter:V}}),(xe=T.value)==null||xe.onFilterChanged()}const P={trades:"Trades",chart:"Chart",log:"Log",terminal:"Terminal"};function N(V,W){const xe=Math.round(V*.62)-12,Ce=xe+12*2,ke=V-Ce-12,G=Math.round(W*.62),Ae=G+12*2,ue=W-Ae-12;return{trades:{x:12,y:12,w:xe,h:G,visible:!0,minimized:!1,maximized:!1,zIndex:1},chart:{x:Ce,y:12,w:ke,h:G,visible:!0,minimized:!1,maximized:!1,zIndex:2},log:{x:12,y:Ae,w:xe,h:ue,visible:!0,minimized:!1,maximized:!1,zIndex:3},terminal:{x:Ce,y:Ae,w:ke,h:ue,visible:!0,minimized:!1,maximized:!1,zIndex:4}}}const A=N(window.innerWidth,window.innerHeight-88),he=[{level:"info",text:"▲  XLM     momentum breakout     ENTRY  size 2,134.55  notional $3,140"},{level:"success",text:"✓  HIGH    ema adx               EXIT   +2.76%   pnl +$86.75"},{level:"error",text:"✕  ZEC     hh hl trend follow    EXIT   -4.00%   pnl -$120.00"},{level:"info",text:"▲  SOL     keltner breakout      ENTRY  size 1,090     notional $4,580"},{level:"success",text:"✓  AVAX    donchian breakout     EXIT   +1.12%   pnl +$23.40"},{level:"debug",text:"··  scanner pass — 142 products evaluated, 3 entries fired, 11 in cooldown"},{level:"warn",text:"⚠  rate-limit cooldown 8s on coinbase market_trades — backing off, retry in 8s"},{level:"info",text:"▲  ADA     atr trend             ENTRY  size 4,209.18  notional $2,740"},{level:"success",text:"✓  ETH     macd cross daily      EXIT   +0.83%   pnl +$41.90"},{level:"debug",text:"··  heartbeat: 23 agents alive, 4 with open positions, 0 stalled"},{level:"info",text:"▲  HBAR    rsi oversold bounce   ENTRY  size 18,420   notional $1,985"},{level:"warn",text:"⚠  spread guard: skipping FOO-USD — bid/ask 0.81% > 0.50% threshold"},{level:"success",text:"✓  PENGU   profit floor flat     EXIT   +2.53%   pnl +$248.90"},{level:"debug",text:"··  regime classified FLAT (btc 0.6%, hysteresis sticky 6/8 windows)"},{level:"info",text:"▲  LINK    bb squeeze            ENTRY  size 287       notional $4,210"},{level:"error",text:"✕  L3      macd cross daily      EXIT   -13.44%  pnl -$1,830  flagged for watchlist"},{level:"success",text:"✓  KO      bull flag breakout    EXIT   +1.94%   pnl +$189.55"},{level:"info",text:"▲  TROLL   trend tf basic        ENTRY  size 16,750   notional $750"},{level:"debug",text:'··  spec reload: macd_cross_daily — scan_whitelist now ["ETH-USD","SOL-USD"] (was wide)'},{level:"success",text:"✓  TROLL   trend tf basic        EXIT   +3.15%   pnl +$23.70   PROFIT_FLOOR_FLAT"}];(()=>{const V=[],W=Date.now()-45e5;for(let K=0;K<140;K++){const xe=he[K%he.length];V.push({ts:W+K*32e3,text:xe.text,level:xe.level})}return V})();const se=[{level:"info",text:"Scanner cycle complete — 0 candidates passed filter"},{level:"info",text:"Heartbeat OK · agents 35/35 healthy · uptime 4h 12m"},{level:"success",text:"BB_BREAKOUT entry filled · KO-USDC @ 79.68 · size 122.63 · notional $9,771.15"},{level:"warn",text:"API rate limit warning — 87/100 calls in last 60s window, backing off"},{level:"error",text:"Loop error: code: 429, message: too many requests"},{level:"debug",text:"macd.bullish=true adx.trending=true adx.bullish=true trend.up=true → MACD_TREND eligible"},{level:"info",text:"Regime classified FLAT (btc 0.6%, hysteresis sticky)"},{level:"success",text:"PROFIT_FLOOR_FLAT exit · PENGU-USDC · entry 0.009869 → 0.010183 · +2.53%"},{level:"warn",text:"Position drift: ZEC-USDC underwater 12h · holding for signal exit"},{level:"info",text:'Spec reload: macd_cross_daily — scan_whitelist now ["ETH-USD","SOL-USD"] (was wide)'},{level:"error",text:"L3-USDC × macd_cross_daily SL hit at -13.44% in 4h — flagging for watchlist"},{level:"debug",text:"Wrapping a deliberately long single-line entry to exercise word-wrap behaviour. The component should split this across multiple visual lines without breaking the surrounding theme, and continuation lines should align under the text column rather than the timestamp prefix. This is also a soft-test of monospace measurement under different canvas widths."}],re=Te([]),ce=[{level:"info",text:"commands:"},{level:"success",text:"  help                 — this list"},{level:"success",text:"  echo <text>          — print text back"},{level:"success",text:"  time                 — ISO-8601 timestamp"},{level:"success",text:"  date                 — human-readable date"},{level:"success",text:"  whoami               — current user (faked)"},{level:"success",text:"  pwd                  — current directory (faked)"},{level:"success",text:"  uname                — fake system info"},{level:"success",text:"  ls                   — fake file listing"},{level:"success",text:"  cat <name>           — fake file contents"},{level:"success",text:"  ping <host>          — simulated latency"},{level:"success",text:"  colors               — show every log-level colour"},{level:"success",text:"  cowsay <text>        — ASCII cow"},{level:"success",text:"  joke                 — deterministic groaner"},{level:"success",text:"  motd                 — message of the day"},{level:"success",text:"  fail                 — emit a fake error"},{level:"success",text:"  clear                — wipe scrollback"}],ge=Te([{level:"info",text:"CathodeTerminal demo"},...ce]),le=Te(!1),w={help:()=>ce,echo:V=>({level:"info",text:V||""}),time:()=>({level:"success",text:new Date().toISOString()}),date:()=>({level:"success",text:new Date().toString().replace(/\(.*\)$/,"").trim()}),whoami:()=>({level:"success",text:"cathode-operator"}),pwd:()=>({level:"success",text:"/home/cathode/projects/demo"}),uname:()=>[{level:"success",text:"Cathode 1.0.0 (canvas-1280x720)"},{level:"debug",text:"kernel: vue3-three.js / shader: barrel-r2 / tube: phosphor-emerald"}],ls:()=>[{level:"info",text:"README.md      ROADMAP.md      package.json"},{level:"info",text:"src/           demo/           tests/"},{level:"info",text:"dist/          node_modules/   playwright.config.ts"}],cat:V=>{const W=V.trim();return W?W==="README.md"?[{level:"info",text:"# @stratchai/cathode"},{level:"info",text:""},{level:"info",text:"CRT-styled Vue 3 component library for financial UIs."},{level:"info",text:"Barrel-distorted canvas controls — terminals from a trading floor."}]:W==="package.json"?[{level:"info",text:"{"},{level:"info",text:'  "name": "@stratchai/cathode",'},{level:"info",text:'  "version": "0.1.0",'},{level:"info",text:'  "type": "module"'},{level:"info",text:"}"}]:{level:"error",text:`cat: ${W}: no such file (try README.md or package.json)`}:{level:"error",text:"usage: cat <file>"}},ping:V=>{const W=V.trim()||"localhost",K=[{level:"info",text:`PING ${W}: 56 data bytes`}];for(let xe=0;xe<4;xe++){const Ce=(12+Math.random()*18).toFixed(1);K.push({level:"success",text:`64 bytes from ${W}: icmp_seq=${xe} ttl=64 time=${Ce} ms`})}return K},colors:()=>[{level:"info",text:"level: info    — neutral output"},{level:"success",text:"level: success — happy path"},{level:"warn",text:"level: warn    — heads-up"},{level:"error",text:"level: error   — something broke"},{level:"debug",text:"level: debug   — diagnostic chatter"}],cowsay:V=>{const W=V.trim()||"moo",K="─".repeat(Math.max(2,W.length+2));return[{level:"info",text:` ╭${K}╮`},{level:"info",text:` │ ${W} │`},{level:"info",text:` ╰${K}╯`},{level:"info",text:"         \\   ^__^"},{level:"info",text:"          \\  (oo)\\_______"},{level:"info",text:"             (__)\\       )\\/\\"},{level:"info",text:"                 ||----w |"},{level:"info",text:"                 ||     ||"}]},joke:()=>{const V=["There are 10 kinds of people: those who get binary and those who don't.","Why did the programmer quit his job? Because he didn't get arrays.",'A SQL query walks into a bar, walks up to two tables and asks: "may I JOIN you?"',"I would tell you a UDP joke, but you might not get it.","Why do Java developers wear glasses? Because they don't C#."];return{level:"info",text:V[Math.floor(Math.random()*V.length)]}},motd:()=>[{level:"success",text:"═══ Cathode CRT — message of the day ═══"},{level:"info",text:"Phosphor temperature nominal. Scanlines steady. Glow within tolerance."},{level:"debug",text:"last boot: just now · uptime: a few moments · load: 0.42"}],fail:()=>({level:"error",text:"simulated failure: nothing actually went wrong"})};function S(V){ge.value=[...ge.value,{level:"info",text:`→ ${V}`}];const W=V.trim();if(!W)return;if(W==="clear"){ge.value=[];return}const K=W.indexOf(" "),xe=K===-1?W:W.slice(0,K),Ce=K===-1?"":W.slice(K+1),ke=w[xe];let G;ke?G=ke(Ce):G={level:"warn",text:`unknown command: ${xe} — type 'help' for the demo vocabulary`},le.value=!0,setTimeout(()=>{if(G!==null){const Ae=Array.isArray(G)?G:[G];ge.value=[...ge.value,...Ae]}le.value=!1},180)}const U=["BTC","ETH","SOL","ARB","UNI","DASH","ZEC","AVAX","DOGE","LINK","TAO","NEAR","SPY","QQQ","NVDA","TSLA"].map((V,W)=>{const K=k(90+W*7%60),xe=(K[K.length-1].close/K[0].close-1)*100;return{id:V,title:V,badge:W>=12?"EQ":"₿",note:`${xe>=0?"+":""}${xe.toFixed(1)}%`,noteColor:xe>=0?"#00bc8c":"#e74c3c",open:W%5===0,candles:K}});function k(V){const W=[];let K=6e4;const xe=Date.now()-V*36e5;for(let Ce=0;Ce<V;Ce++){const ke=(Math.random()-.495)*K*.012,G=K,Ae=Math.max(1,K+ke),ue=Math.max(G,Ae)*(1+Math.random()*.005),we=Math.min(G,Ae)*(1-Math.random()*.005),Ue=Math.round(20+Math.random()*80);W.push({start:xe+Ce*36e5,open:G,close:Ae,high:ue,low:we,volume:Ue}),K=Ae}return W}const X=Te(k(300));function ye(V,W){const K=new Array(V.length).fill(NaN);let xe=0;for(let Ce=0;Ce<V.length;Ce++)xe+=V[Ce],Ce>=W&&(xe-=V[Ce-W]),Ce+1>=W&&(K[Ce]=xe/W);return K}function ve(V,W){const K=new Array(V.length).fill(NaN);if(!V.length)return K;const xe=2/(W+1);let Ce=V[0];K[0]=Ce;for(let ke=1;ke<V.length;ke++)Ce=V[ke]*xe+Ce*(1-xe),K[ke]=Ce;for(let ke=0;ke<Math.min(W-1,V.length);ke++)K[ke]=NaN;return K}function Ee(V,W=20,K=2){const xe=ye(V,W),Ce=new Array(V.length).fill(NaN),ke=new Array(V.length).fill(NaN);for(let G=W-1;G<V.length;G++){let Ae=0;for(let we=G-W+1;we<=G;we++){const Ue=V[we]-xe[G];Ae+=Ue*Ue}const ue=Math.sqrt(Ae/W);Ce[G]=xe[G]+K*ue,ke[G]=xe[G]-K*ue}return{upper:Ce,middle:xe,lower:ke}}const He=nt(()=>{const V=X.value.map(K=>K.close),W=Ee(V,20,2);return[{kind:"band",upper:W.upper,middle:W.middle,lower:W.lower,color:"#40a0f0",fillAlpha:.06,middleDashed:!0,label:"BB(20,2)"},{kind:"line",data:ve(V,10),color:"#26a69a",lineWidth:1,label:"EMA(10)"},{kind:"line",data:ve(V,50),color:"#ffd060",lineWidth:1,label:"EMA(50)"}]}),be=nt(()=>{const V=X.value;if(V.length<130)return[];const W=K=>V[K];return[{timestamp:W(V.length-120).start,price:W(V.length-120).low,kind:"entry",label:"BB_BREAKOUT_ENTRY"},{timestamp:W(V.length-100).start,price:W(V.length-100).high,kind:"exit",label:"PROFIT_FLOOR"},{timestamp:W(V.length-80).start,price:W(V.length-80).low,kind:"entry",label:"EMA_CROSS_ENTRY"},{timestamp:W(V.length-60).start,price:W(V.length-60).high,kind:"exit",label:"EMA_CROSS_EXIT"},{timestamp:W(V.length-40).start,price:W(V.length-40).low,kind:"entry",label:"ADX_PSAR_ENTRY"},{timestamp:W(V.length-20).start,price:W(V.length-20).high,kind:"exit",label:"PROFIT_FLOOR_FLAT"}]});typeof window<"u"&&(window.__cathodeDebug={getDemoMarkerCanvasCoords(){const V=X.value,W=be.value;if(!V.length||!W.length)return[];const K=document.querySelector('.tab-content:not([style*="display: none"]) canvas');if(!K)return[];const xe=K.width/(window.devicePixelRatio||1),Ce=K.height/(window.devicePixelRatio||1),ke=8,G=56,Ae=8,ue=22,we=8,Ue=xe-ke-G,Ne=Math.max(1,Math.floor(Ue/we)),Qe=Math.max(0,V.length-Ne);let ut=1/0,At=-1/0;for(let sn=Qe;sn<V.length;sn++)V[sn].low<ut&&(ut=V[sn].low),V[sn].high>At&&(At=V[sn].high);const lt=(At-ut)*.04;ut-=lt,At+=lt;const nn=Ae,Ln=Ae+(Ce-Ae-ue-4)*(1-.18),Es=[];for(const sn of W){const zn=V[1].start-V[0].start;let $n=-1;for(let me=0;me<V.length;me++)if(Math.abs(V[me].start-sn.timestamp)<=zn*.5){$n=me;break}if($n<Qe||$n>=V.length)continue;const z=ke+($n-Qe+.5)*we,pe=nn+(1-(sn.price-ut)/(At-ut))*(Ln-nn);Es.push({x:z,y:pe,kind:sn.kind,label:sn.label||""})}return Es}});function De(){const V=[],W=Date.now()-54e5;for(let K=0;K<320;K++){const xe=se[K%se.length];V.push({ts:W+K*16e3,text:xe.text,level:xe.level})}re.value=V}return De(),(V,W)=>(Ze(),pt("div",{class:Vt(["demo-shell",{"cathode-light":!i.value,mobile:B.value}])},[Pe("div",YE,[W[31]||(W[31]=Pe("span",{class:"demo-title"},"⬛ CATHODE",-1)),Pe("div",$E,[Pe("button",{class:Vt(["tab-btn",{active:e.value==="stage3d"}]),onClick:W[0]||(W[0]=K=>e.value="stage3d")}," 3D Workspace ",2),B.value?Gt("",!0):(Ze(),pt("button",{key:0,class:Vt(["tab-btn",{active:e.value==="workspace"}]),onClick:W[1]||(W[1]=K=>e.value="workspace")}," Workspace ",2)),Pe("button",{class:Vt(["tab-btn",{active:e.value==="grid"}]),onClick:W[2]||(W[2]=K=>e.value="grid")}," Grid ",2),Pe("button",{class:Vt(["tab-btn",{active:e.value==="log"}]),onClick:W[3]||(W[3]=K=>e.value="log")}," Log ",2),Pe("button",{class:Vt(["tab-btn",{active:e.value==="wall"}]),onClick:W[4]||(W[4]=K=>e.value="wall")}," WALL ",2),Pe("button",{class:Vt(["tab-btn",{active:e.value==="candle"}]),onClick:W[5]||(W[5]=K=>e.value="candle")}," Candle ",2),Pe("button",{class:Vt(["tab-btn",{active:e.value==="terminal"}]),onClick:W[6]||(W[6]=K=>e.value="terminal")}," Terminal ",2),Pe("button",{class:Vt(["tab-btn",{active:e.value==="gauge"}]),onClick:W[7]||(W[7]=K=>e.value="gauge")}," Gauge ",2)]),W[32]||(W[32]=Pe("label",null,"Theme",-1)),Ht(Pe("select",{ref_key:"themeSelect",ref:s,"onUpdate:modelValue":W[8]||(W[8]=K=>t.value=K),autocomplete:"off"},[...W[22]||(W[22]=[Pe("option",{value:"none"},"Default (dark)",-1),Pe("option",{value:"phosphor"},"Phosphor Green",-1),Pe("option",{value:"amber"},"Amber",-1),Pe("option",{value:"paper"},"Paper (light)",-1)])],512),[[n0,t.value]]),e.value!=="stage3d"?(Ze(),pt(un,{key:0},[Pe("label",null,"Curve "+ln(E.value)+" · "+ln(E.value<0?"concave":E.value>0?"convex":"flat"),1),Ht(Pe("input",{type:"range",min:"-45",max:"45",step:"1","onUpdate:modelValue":W[9]||(W[9]=K=>E.value=K),style:{width:"110px"}},null,512),[[Cp,E.value,void 0,{number:!0}]]),Pe("label",null,[Ht(Pe("input",{type:"checkbox","onUpdate:modelValue":W[10]||(W[10]=K=>I.value=K),"data-testid":"cf-bendfield"},null,512),[[ss,I.value]]),W[23]||(W[23]=Pt(" Field",-1))]),Pe("label",null,[Ht(Pe("input",{type:"checkbox","onUpdate:modelValue":W[11]||(W[11]=K=>y.value=K)},null,512),[[ss,y.value]]),W[24]||(W[24]=Pt(" Scanlines",-1))]),Pe("label",null,[Ht(Pe("input",{type:"checkbox","onUpdate:modelValue":W[12]||(W[12]=K=>Y.value=K)},null,512),[[ss,Y.value]]),W[25]||(W[25]=Pt(" Glow",-1))]),Pe("label",null,[Ht(Pe("input",{type:"checkbox","onUpdate:modelValue":W[13]||(W[13]=K=>M.value=K),"data-testid":"cf-magnify"},null,512),[[ss,M.value]]),W[26]||(W[26]=Pt(" Magnify ",-1))]),Pe("label",null,[Ht(Pe("input",{type:"checkbox","onUpdate:modelValue":W[14]||(W[14]=K=>R.value=K),"data-testid":"cf-show-loaders"},null,512),[[ss,R.value]]),W[27]||(W[27]=Pt(" Show loaders ",-1))])],64)):Gt("",!0),e.value==="gauge"?(Ze(),pt("div",qE,[Pe("button",{"data-testid":"cf-tilt",onClick:H},"Tilt")])):Gt("",!0),e.value==="candle"?(Ze(),pt("label",KE,[Ht(Pe("input",{type:"checkbox","onUpdate:modelValue":W[15]||(W[15]=K=>Me.value=K),"data-testid":"cf-show-indicators"},null,512),[[ss,Me.value]]),W[28]||(W[28]=Pt(" Indicators ",-1))])):Gt("",!0),e.value==="candle"?(Ze(),pt("label",jE,[Ht(Pe("input",{type:"checkbox","onUpdate:modelValue":W[16]||(W[16]=K=>_e.value=K),"data-testid":"cf-flat"},null,512),[[ss,_e.value]]),W[29]||(W[29]=Pt(" Flat (no GL) ",-1))])):Gt("",!0),e.value==="candle"?(Ze(),pt("label",ZE,[Ht(Pe("input",{type:"checkbox","onUpdate:modelValue":W[17]||(W[17]=K=>Be.value=K),"data-testid":"cf-compact"},null,512),[[ss,Be.value]]),W[30]||(W[30]=Pt(" Compact ",-1))])):Gt("",!0),W[33]||(W[33]=Pe("div",{class:"demo-spacer"},null,-1)),e.value==="grid"?(Ze(),pt(un,{key:5},[Pe("div",JE,[Pe("button",{class:Vt({active:te.value==="all"}),onClick:W[18]||(W[18]=K=>Se("all"))},"All",2),Pe("button",{class:Vt({active:te.value==="open"}),onClick:W[19]||(W[19]=K=>Se("open"))},"Open",2),Pe("button",{class:Vt({active:te.value==="closed"}),onClick:W[20]||(W[20]=K=>Se("closed"))},"Closed",2)]),Pe("input",{class:"demo-filter",placeholder:"Quick filter…",value:fe.value,onInput:We},null,40,QE)],64)):Gt("",!0)]),Ht(Pe("div",eT,[R.value?(Ze(),It(Li,{key:0,theme:t.value,curvature:E.value,scanlines:y.value,glow:Y.value,"bend-field":I.value,label:"LOADING TRADES"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(Ze(),It(Jh,{key:de.value,"column-defs":g,"default-col-def":D,"row-height":28,theme:t.value,curvature:E.value,scanlines:y.value,glow:Y.value,magnify:M.value,pagination:!0,"pagination-page-size":50,onGridReady:Ge},null,8,["theme","curvature","scanlines","glow","magnify"]))],512),[[fs,e.value==="grid"]]),Ht(Pe("div",tT,[R.value?(Ze(),It(Li,{key:0,theme:t.value,curvature:E.value,scanlines:y.value,glow:Y.value,"bend-field":I.value,label:"OPENING LOG"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(Ze(),It(Mu,{key:1,entries:re.value,theme:t.value,curvature:E.value,scanlines:y.value,glow:Y.value,magnify:M.value,"word-wrap":!1},null,8,["entries","theme","curvature","scanlines","glow","magnify"]))],512),[[fs,e.value==="log"]]),Ht(Pe("div",nT,[R.value?(Ze(),It(Li,{key:0,theme:t.value,curvature:E.value,scanlines:y.value,glow:Y.value,"bend-field":I.value,label:"STREAMING CANDLES"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(Ze(),It(td,{key:`cf-${_e.value}`,candles:X.value,overlays:Me.value?He.value:[],markers:Me.value?be.value:[],theme:t.value,curvature:E.value,scanlines:y.value,glow:Y.value,flat:_e.value,compact:Be.value,magnify:M.value},null,8,["candles","overlays","markers","theme","curvature","scanlines","glow","flat","compact","magnify"]))],512),[[fs,e.value==="candle"]]),Ht(Pe("div",iT,[Ct(oE,{cells:xt(U),theme:t.value,curvature:E.value,scanlines:y.value,glow:Y.value,magnify:M.value,"bend-field":I.value,onCellClick:W[21]||(W[21]=K=>console.log("wall cell:",K))},null,8,["cells","theme","curvature","scanlines","glow","magnify","bend-field"])],512),[[fs,e.value==="wall"]]),Ht(Pe("div",sT,[R.value?(Ze(),It(Li,{key:0,theme:t.value,curvature:E.value,scanlines:y.value,glow:Y.value,"bend-field":I.value,label:"READING THE BOOK"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(Ze(),It(lE,{key:1,theme:t.value,curvature:E.value,scanlines:y.value,glow:Y.value,magnify:M.value,value:F.value,min:-6,max:6,stance:$.value,sub:"1 long · 2 short · 3 flat","left-label":"short","right-label":"long","side-letters":["S","L"],marks:[{value:-2,label:"crash-positioned",color:"left"},{value:3,label:"calm tape",color:"neutral"}],meter:Q.value,caption:Z.value,note:"Insurance, not alpha — judge it by crash-protection, not a calm-month P&L. It bleeds a small premium in quiet tape and pays off when the long books crash.",items:O.value,"empty-text":"Flat — no positions."},null,8,["theme","curvature","scanlines","glow","magnify","value","stance","meter","caption","items"]))],512),[[fs,e.value==="gauge"]]),Ht(Pe("div",rT,[R.value?(Ze(),It(Li,{key:0,theme:t.value,curvature:E.value,scanlines:y.value,glow:Y.value,"bend-field":I.value,label:"ATTACHING TTY"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(Ze(),It(nd,{key:1,entries:ge.value,theme:t.value,curvature:E.value,scanlines:y.value,glow:Y.value,magnify:M.value,busy:le.value,prompt:"→ ",placeholder:"type a command (try: help, echo …, time)",onSubmit:S},null,8,["entries","theme","curvature","scanlines","glow","magnify","busy"]))],512),[[fs,e.value==="terminal"]]),e.value==="stage3d"?(Ze(),pt("div",oT,[Ct(XE,{theme:t.value},null,8,["theme"])])):Gt("",!0),Ht(Ct(Gw,{"storage-key":"cathode.demo.layout","initial-layout":xt(A),"container-titles":P},{default:Bs(()=>[Ct(va,{id:"trades",title:"Trades",curvature:E.value,canvas:""},{default:Bs(({resizeKey:K})=>[R.value?(Ze(),It(Li,{key:0,theme:t.value,curvature:E.value,scanlines:y.value,glow:Y.value,"bend-field":I.value,label:"LOADING TRADES"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(Ze(),It(Jh,{key:K,"column-defs":g,"default-col-def":D,"row-height":26,theme:t.value,curvature:E.value,scanlines:y.value,glow:Y.value,magnify:M.value,pagination:!0,"pagination-page-size":50,onGridReady:Ge},null,8,["theme","curvature","scanlines","glow","magnify"]))]),_:1},8,["curvature"]),Ct(va,{id:"chart",title:"Chart",curvature:E.value,canvas:""},{default:Bs(({resizeKey:K})=>[R.value?(Ze(),It(Li,{key:0,theme:t.value,curvature:E.value,scanlines:y.value,glow:Y.value,"bend-field":I.value,label:"STREAMING CANDLES"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(Ze(),It(td,{key:K,candles:X.value,overlays:He.value,markers:be.value,theme:t.value,curvature:E.value,scanlines:y.value,glow:Y.value,magnify:M.value},null,8,["candles","overlays","markers","theme","curvature","scanlines","glow","magnify"]))]),_:1},8,["curvature"]),Ct(va,{id:"log",title:"Log",curvature:E.value,canvas:""},{default:Bs(()=>[R.value?(Ze(),It(Li,{key:0,theme:t.value,curvature:E.value,scanlines:y.value,glow:Y.value,"bend-field":I.value,label:"OPENING LOG"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(Ze(),It(Mu,{key:1,entries:re.value,theme:t.value,curvature:E.value,scanlines:y.value,glow:Y.value,magnify:M.value,"word-wrap":!1},null,8,["entries","theme","curvature","scanlines","glow","magnify"]))]),_:1},8,["curvature"]),Ct(va,{id:"terminal",title:"Terminal",curvature:E.value,canvas:""},{default:Bs(()=>[R.value?(Ze(),It(Li,{key:0,theme:t.value,curvature:E.value,scanlines:y.value,glow:Y.value,"bend-field":I.value,label:"ATTACHING TTY"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(Ze(),It(nd,{key:1,entries:ge.value,theme:t.value,curvature:E.value,scanlines:y.value,glow:Y.value,magnify:M.value,busy:le.value,prompt:"→ ",onSubmit:S},null,8,["entries","theme","curvature","scanlines","glow","magnify","busy"]))]),_:1},8,["curvature"])]),_:1},8,["initial-layout"]),[[fs,e.value==="workspace"]])],2))}}),cT=ui(lT,[["__scopeId","data-v-8fed09fe"]]);l0(cT).mount("#app");
