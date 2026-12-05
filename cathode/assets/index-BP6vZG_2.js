var qm=Object.defineProperty;var Km=(n,e,t)=>e in n?qm(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Be=(n,e,t)=>Km(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
* @vue/shared v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Du(n){const e=Object.create(null);for(const t of n.split(","))e[t]=1;return t=>t in e}const _t={},wr=[],di=()=>{},Cd=()=>!1,sl=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),rl=n=>n.startsWith("onUpdate:"),Vt=Object.assign,Lu=(n,e)=>{const t=n.indexOf(e);t>-1&&n.splice(t,1)},jm=Object.prototype.hasOwnProperty,ft=(n,e)=>jm.call(n,e),Ke=Array.isArray,Er=n=>Fo(n)==="[object Map]",Wr=n=>Fo(n)==="[object Set]",dh=n=>Fo(n)==="[object Date]",Qe=n=>typeof n=="function",Ut=n=>typeof n=="string",Zn=n=>typeof n=="symbol",dt=n=>n!==null&&typeof n=="object",Rd=n=>(dt(n)||Qe(n))&&Qe(n.then)&&Qe(n.catch),Pd=Object.prototype.toString,Fo=n=>Pd.call(n),Zm=n=>Fo(n).slice(8,-1),Dd=n=>Fo(n)==="[object Object]",Iu=n=>Ut(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,mo=Du(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),ol=n=>{const e=Object.create(null);return t=>e[t]||(e[t]=n(t))},Jm=/-\w/g,qn=ol(n=>n.replace(Jm,e=>e.slice(1).toUpperCase())),Qm=/\B([A-Z])/g,gs=ol(n=>n.replace(Qm,"-$1").toLowerCase()),Ld=ol(n=>n.charAt(0).toUpperCase()+n.slice(1)),Tl=ol(n=>n?`on${Ld(n)}`:""),fi=(n,e)=>!Object.is(n,e),Ca=(n,...e)=>{for(let t=0;t<n.length;t++)n[t](...e)},Id=(n,e,t,i=!1)=>{Object.defineProperty(n,e,{configurable:!0,enumerable:!1,writable:i,value:t})},al=n=>{const e=parseFloat(n);return isNaN(e)?n:e},eg=n=>{const e=Ut(n)?Number(n):NaN;return isNaN(e)?n:e};let ph;const ll=()=>ph||(ph=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Cn(n){if(Ke(n)){const e={};for(let t=0;t<n.length;t++){const i=n[t],s=Ut(i)?sg(i):Cn(i);if(s)for(const r in s)e[r]=s[r]}return e}else if(Ut(n)||dt(n))return n}const tg=/;(?![^(]*\))/g,ng=/:([^]+)/,ig=/\/\*[^]*?\*\//g;function sg(n){const e={};return n.replace(ig,"").split(tg).forEach(t=>{if(t){const i=t.split(ng);i.length>1&&(e[i[0].trim()]=i[1].trim())}}),e}function zt(n){let e="";if(Ut(n))e=n;else if(Ke(n))for(let t=0;t<n.length;t++){const i=zt(n[t]);i&&(e+=i+" ")}else if(dt(n))for(const t in n)n[t]&&(e+=t+" ");return e.trim()}const rg="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",og=Du(rg);function Ud(n){return!!n||n===""}function ag(n,e){if(n.length!==e.length)return!1;let t=!0;for(let i=0;t&&i<n.length;i++)t=Xr(n[i],e[i]);return t}function Xr(n,e){if(n===e)return!0;let t=dh(n),i=dh(e);if(t||i)return t&&i?n.getTime()===e.getTime():!1;if(t=Zn(n),i=Zn(e),t||i)return n===e;if(t=Ke(n),i=Ke(e),t||i)return t&&i?ag(n,e):!1;if(t=dt(n),i=dt(e),t||i){if(!t||!i)return!1;const s=Object.keys(n).length,r=Object.keys(e).length;if(s!==r)return!1;for(const o in n){const a=n.hasOwnProperty(o),l=e.hasOwnProperty(o);if(a&&!l||!a&&l||!Xr(n[o],e[o]))return!1}}return String(n)===String(e)}function Uu(n,e){return n.findIndex(t=>Xr(t,e))}const Fd=n=>!!(n&&n.__v_isRef===!0),nn=n=>Ut(n)?n:n==null?"":Ke(n)||dt(n)&&(n.toString===Pd||!Qe(n.toString))?Fd(n)?nn(n.value):JSON.stringify(n,Nd,2):String(n),Nd=(n,e)=>Fd(e)?Nd(n,e.value):Er(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((t,[i,s],r)=>(t[Al(i,r)+" =>"]=s,t),{})}:Wr(e)?{[`Set(${e.size})`]:[...e.values()].map(t=>Al(t))}:Zn(e)?Al(e):dt(e)&&!Ke(e)&&!Dd(e)?String(e):e,Al=(n,e="")=>{var t;return Zn(n)?`Symbol(${(t=n.description)!=null?t:e})`:n};/**
* @vue/reactivity v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Mn;class Od{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.__v_skip=!0,this.parent=Mn,!e&&Mn&&(this.index=(Mn.scopes||(Mn.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes)for(e=0,t=this.scopes.length;e<t;e++)this.scopes[e].pause();for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes)for(e=0,t=this.scopes.length;e<t;e++)this.scopes[e].resume();for(e=0,t=this.effects.length;e<t;e++)this.effects[e].resume()}}run(e){if(this._active){const t=Mn;try{return Mn=this,e()}finally{Mn=t}}}on(){++this._on===1&&(this.prevScope=Mn,Mn=this)}off(){this._on>0&&--this._on===0&&(Mn=this.prevScope,this.prevScope=void 0)}stop(e){if(this._active){this._active=!1;let t,i;for(t=0,i=this.effects.length;t<i;t++)this.effects[t].stop();for(this.effects.length=0,t=0,i=this.cleanups.length;t<i;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){for(t=0,i=this.scopes.length;t<i;t++)this.scopes[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function cl(n){return new Od(n)}function lg(){return Mn}let xt;const Cl=new WeakSet;class Bd{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Mn&&Mn.active&&Mn.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Cl.has(this)&&(Cl.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||zd(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,mh(this),Hd(this);const e=xt,t=Kn;xt=this,Kn=!0;try{return this.fn()}finally{Vd(this),xt=e,Kn=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Ou(e);this.deps=this.depsTail=void 0,mh(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Cl.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){bc(this)&&this.run()}get dirty(){return bc(this)}}let kd=0,go,vo;function zd(n,e=!1){if(n.flags|=8,e){n.next=vo,vo=n;return}n.next=go,go=n}function Fu(){kd++}function Nu(){if(--kd>0)return;if(vo){let e=vo;for(vo=void 0;e;){const t=e.next;e.next=void 0,e.flags&=-9,e=t}}let n;for(;go;){let e=go;for(go=void 0;e;){const t=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(i){n||(n=i)}e=t}}if(n)throw n}function Hd(n){for(let e=n.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function Vd(n){let e,t=n.depsTail,i=t;for(;i;){const s=i.prevDep;i.version===-1?(i===t&&(t=s),Ou(i),cg(i)):e=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=s}n.deps=e,n.depsTail=t}function bc(n){for(let e=n.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(Gd(e.dep.computed)||e.dep.version!==e.version))return!0;return!!n._dirty}function Gd(n){if(n.flags&4&&!(n.flags&16)||(n.flags&=-17,n.globalVersion===wo)||(n.globalVersion=wo,!n.isSSR&&n.flags&128&&(!n.deps&&!n._dirty||!bc(n))))return;n.flags|=2;const e=n.dep,t=xt,i=Kn;xt=n,Kn=!0;try{Hd(n);const s=n.fn(n._value);(e.version===0||fi(s,n._value))&&(n.flags|=128,n._value=s,e.version++)}catch(s){throw e.version++,s}finally{xt=t,Kn=i,Vd(n),n.flags&=-3}}function Ou(n,e=!1){const{dep:t,prevSub:i,nextSub:s}=n;if(i&&(i.nextSub=s,n.prevSub=void 0),s&&(s.prevSub=i,n.nextSub=void 0),t.subs===n&&(t.subs=i,!i&&t.computed)){t.computed.flags&=-5;for(let r=t.computed.deps;r;r=r.nextDep)Ou(r,!0)}!e&&!--t.sc&&t.map&&t.map.delete(t.key)}function cg(n){const{prevDep:e,nextDep:t}=n;e&&(e.nextDep=t,n.prevDep=void 0),t&&(t.prevDep=e,n.nextDep=void 0)}let Kn=!0;const Wd=[];function Oi(){Wd.push(Kn),Kn=!1}function Bi(){const n=Wd.pop();Kn=n===void 0?!0:n}function mh(n){const{cleanup:e}=n;if(n.cleanup=void 0,e){const t=xt;xt=void 0;try{e()}finally{xt=t}}}let wo=0;class ug{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Bu{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!xt||!Kn||xt===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==xt)t=this.activeLink=new ug(xt,this),xt.deps?(t.prevDep=xt.depsTail,xt.depsTail.nextDep=t,xt.depsTail=t):xt.deps=xt.depsTail=t,Xd(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const i=t.nextDep;i.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=i),t.prevDep=xt.depsTail,t.nextDep=void 0,xt.depsTail.nextDep=t,xt.depsTail=t,xt.deps===t&&(xt.deps=i)}return t}trigger(e){this.version++,wo++,this.notify(e)}notify(e){Fu();try{for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{Nu()}}}function Xd(n){if(n.dep.sc++,n.sub.flags&4){const e=n.dep.computed;if(e&&!n.dep.subs){e.flags|=20;for(let i=e.deps;i;i=i.nextDep)Xd(i)}const t=n.dep.subs;t!==n&&(n.prevSub=t,t&&(t.nextSub=n)),n.dep.subs=n}}const wc=new WeakMap,zs=Symbol(""),Ec=Symbol(""),Eo=Symbol("");function sn(n,e,t){if(Kn&&xt){let i=wc.get(n);i||wc.set(n,i=new Map);let s=i.get(t);s||(i.set(t,s=new Bu),s.map=i,s.key=t),s.track()}}function Ri(n,e,t,i,s,r){const o=wc.get(n);if(!o){wo++;return}const a=l=>{l&&l.trigger()};if(Fu(),e==="clear")o.forEach(a);else{const l=Ke(n),c=l&&Iu(t);if(l&&t==="length"){const u=Number(i);o.forEach((h,f)=>{(f==="length"||f===Eo||!Zn(f)&&f>=u)&&a(h)})}else switch((t!==void 0||o.has(void 0))&&a(o.get(t)),c&&a(o.get(Eo)),e){case"add":l?c&&a(o.get("length")):(a(o.get(zs)),Er(n)&&a(o.get(Ec)));break;case"delete":l||(a(o.get(zs)),Er(n)&&a(o.get(Ec)));break;case"set":Er(n)&&a(o.get(zs));break}}Nu()}function nr(n){const e=ut(n);return e===n?e:(sn(e,"iterate",Eo),Fn(n)?e:e.map(Jn))}function ul(n){return sn(n=ut(n),"iterate",Eo),n}function ci(n,e){return ki(n)?Ur(Hs(n)?Jn(e):e):Jn(e)}const hg={__proto__:null,[Symbol.iterator](){return Rl(this,Symbol.iterator,n=>ci(this,n))},concat(...n){return nr(this).concat(...n.map(e=>Ke(e)?nr(e):e))},entries(){return Rl(this,"entries",n=>(n[1]=ci(this,n[1]),n))},every(n,e){return vi(this,"every",n,e,void 0,arguments)},filter(n,e){return vi(this,"filter",n,e,t=>t.map(i=>ci(this,i)),arguments)},find(n,e){return vi(this,"find",n,e,t=>ci(this,t),arguments)},findIndex(n,e){return vi(this,"findIndex",n,e,void 0,arguments)},findLast(n,e){return vi(this,"findLast",n,e,t=>ci(this,t),arguments)},findLastIndex(n,e){return vi(this,"findLastIndex",n,e,void 0,arguments)},forEach(n,e){return vi(this,"forEach",n,e,void 0,arguments)},includes(...n){return Pl(this,"includes",n)},indexOf(...n){return Pl(this,"indexOf",n)},join(n){return nr(this).join(n)},lastIndexOf(...n){return Pl(this,"lastIndexOf",n)},map(n,e){return vi(this,"map",n,e,void 0,arguments)},pop(){return Jr(this,"pop")},push(...n){return Jr(this,"push",n)},reduce(n,...e){return gh(this,"reduce",n,e)},reduceRight(n,...e){return gh(this,"reduceRight",n,e)},shift(){return Jr(this,"shift")},some(n,e){return vi(this,"some",n,e,void 0,arguments)},splice(...n){return Jr(this,"splice",n)},toReversed(){return nr(this).toReversed()},toSorted(n){return nr(this).toSorted(n)},toSpliced(...n){return nr(this).toSpliced(...n)},unshift(...n){return Jr(this,"unshift",n)},values(){return Rl(this,"values",n=>ci(this,n))}};function Rl(n,e,t){const i=ul(n),s=i[e]();return i!==n&&!Fn(n)&&(s._next=s.next,s.next=()=>{const r=s._next();return r.done||(r.value=t(r.value)),r}),s}const fg=Array.prototype;function vi(n,e,t,i,s,r){const o=ul(n),a=o!==n&&!Fn(n),l=o[e];if(l!==fg[e]){const h=l.apply(n,r);return a?Jn(h):h}let c=t;o!==n&&(a?c=function(h,f){return t.call(this,ci(n,h),f,n)}:t.length>2&&(c=function(h,f){return t.call(this,h,f,n)}));const u=l.call(o,c,i);return a&&s?s(u):u}function gh(n,e,t,i){const s=ul(n),r=s!==n&&!Fn(n);let o=t,a=!1;s!==n&&(r?(a=i.length===0,o=function(c,u,h){return a&&(a=!1,c=ci(n,c)),t.call(this,c,ci(n,u),h,n)}):t.length>3&&(o=function(c,u,h){return t.call(this,c,u,h,n)}));const l=s[e](o,...i);return a?ci(n,l):l}function Pl(n,e,t){const i=ut(n);sn(i,"iterate",Eo);const s=i[e](...t);return(s===-1||s===!1)&&Hu(t[0])?(t[0]=ut(t[0]),i[e](...t)):s}function Jr(n,e,t=[]){Oi(),Fu();const i=ut(n)[e].apply(n,t);return Nu(),Bi(),i}const dg=Du("__proto__,__v_isRef,__isVue"),Yd=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(Zn));function pg(n){Zn(n)||(n=String(n));const e=ut(this);return sn(e,"has",n),e.hasOwnProperty(n)}class $d{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,i){if(t==="__v_skip")return e.__v_skip;const s=this._isReadonly,r=this._isShallow;if(t==="__v_isReactive")return!s;if(t==="__v_isReadonly")return s;if(t==="__v_isShallow")return r;if(t==="__v_raw")return i===(s?r?wg:Zd:r?jd:Kd).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(i)?e:void 0;const o=Ke(e);if(!s){let l;if(o&&(l=hg[t]))return l;if(t==="hasOwnProperty")return pg}const a=Reflect.get(e,t,cn(e)?e:i);if((Zn(t)?Yd.has(t):dg(t))||(s||sn(e,"get",t),r))return a;if(cn(a)){const l=o&&Iu(t)?a:a.value;return s&&dt(l)?Ac(l):l}return dt(a)?s?Ac(a):Tr(a):a}}class qd extends $d{constructor(e=!1){super(!1,e)}set(e,t,i,s){let r=e[t];const o=Ke(e)&&Iu(t);if(!this._isShallow){const c=ki(r);if(!Fn(i)&&!ki(i)&&(r=ut(r),i=ut(i)),!o&&cn(r)&&!cn(i))return c||(r.value=i),!0}const a=o?Number(t)<e.length:ft(e,t),l=Reflect.set(e,t,i,cn(e)?e:s);return e===ut(s)&&(a?fi(i,r)&&Ri(e,"set",t,i):Ri(e,"add",t,i)),l}deleteProperty(e,t){const i=ft(e,t);e[t];const s=Reflect.deleteProperty(e,t);return s&&i&&Ri(e,"delete",t,void 0),s}has(e,t){const i=Reflect.has(e,t);return(!Zn(t)||!Yd.has(t))&&sn(e,"has",t),i}ownKeys(e){return sn(e,"iterate",Ke(e)?"length":zs),Reflect.ownKeys(e)}}class mg extends $d{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}}const gg=new qd,vg=new mg,_g=new qd(!0);const Tc=n=>n,Xo=n=>Reflect.getPrototypeOf(n);function xg(n,e,t){return function(...i){const s=this.__v_raw,r=ut(s),o=Er(r),a=n==="entries"||n===Symbol.iterator&&o,l=n==="keys"&&o,c=s[n](...i),u=t?Tc:e?Ur:Jn;return!e&&sn(r,"iterate",l?Ec:zs),Vt(Object.create(c),{next(){const{value:h,done:f}=c.next();return f?{value:h,done:f}:{value:a?[u(h[0]),u(h[1])]:u(h),done:f}}})}}function Yo(n){return function(...e){return n==="delete"?!1:n==="clear"?void 0:this}}function yg(n,e){const t={get(s){const r=this.__v_raw,o=ut(r),a=ut(s);n||(fi(s,a)&&sn(o,"get",s),sn(o,"get",a));const{has:l}=Xo(o),c=e?Tc:n?Ur:Jn;if(l.call(o,s))return c(r.get(s));if(l.call(o,a))return c(r.get(a));r!==o&&r.get(s)},get size(){const s=this.__v_raw;return!n&&sn(ut(s),"iterate",zs),s.size},has(s){const r=this.__v_raw,o=ut(r),a=ut(s);return n||(fi(s,a)&&sn(o,"has",s),sn(o,"has",a)),s===a?r.has(s):r.has(s)||r.has(a)},forEach(s,r){const o=this,a=o.__v_raw,l=ut(a),c=e?Tc:n?Ur:Jn;return!n&&sn(l,"iterate",zs),a.forEach((u,h)=>s.call(r,c(u),c(h),o))}};return Vt(t,n?{add:Yo("add"),set:Yo("set"),delete:Yo("delete"),clear:Yo("clear")}:{add(s){const r=ut(this),o=Xo(r),a=ut(s),l=!e&&!Fn(s)&&!ki(s)?a:s;return o.has.call(r,l)||fi(s,l)&&o.has.call(r,s)||fi(a,l)&&o.has.call(r,a)||(r.add(l),Ri(r,"add",l,l)),this},set(s,r){!e&&!Fn(r)&&!ki(r)&&(r=ut(r));const o=ut(this),{has:a,get:l}=Xo(o);let c=a.call(o,s);c||(s=ut(s),c=a.call(o,s));const u=l.call(o,s);return o.set(s,r),c?fi(r,u)&&Ri(o,"set",s,r):Ri(o,"add",s,r),this},delete(s){const r=ut(this),{has:o,get:a}=Xo(r);let l=o.call(r,s);l||(s=ut(s),l=o.call(r,s)),a&&a.call(r,s);const c=r.delete(s);return l&&Ri(r,"delete",s,void 0),c},clear(){const s=ut(this),r=s.size!==0,o=s.clear();return r&&Ri(s,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(s=>{t[s]=xg(s,n,e)}),t}function ku(n,e){const t=yg(n,e);return(i,s,r)=>s==="__v_isReactive"?!n:s==="__v_isReadonly"?n:s==="__v_raw"?i:Reflect.get(ft(t,s)&&s in i?t:i,s,r)}const Mg={get:ku(!1,!1)},Sg={get:ku(!1,!0)},bg={get:ku(!0,!1)};const Kd=new WeakMap,jd=new WeakMap,Zd=new WeakMap,wg=new WeakMap;function Eg(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Tg(n){return n.__v_skip||!Object.isExtensible(n)?0:Eg(Zm(n))}function Tr(n){return ki(n)?n:zu(n,!1,gg,Mg,Kd)}function hl(n){return zu(n,!1,_g,Sg,jd)}function Ac(n){return zu(n,!0,vg,bg,Zd)}function zu(n,e,t,i,s){if(!dt(n)||n.__v_raw&&!(e&&n.__v_isReactive))return n;const r=Tg(n);if(r===0)return n;const o=s.get(n);if(o)return o;const a=new Proxy(n,r===2?i:t);return s.set(n,a),a}function Hs(n){return ki(n)?Hs(n.__v_raw):!!(n&&n.__v_isReactive)}function ki(n){return!!(n&&n.__v_isReadonly)}function Fn(n){return!!(n&&n.__v_isShallow)}function Hu(n){return n?!!n.__v_raw:!1}function ut(n){const e=n&&n.__v_raw;return e?ut(e):n}function Ag(n){return!ft(n,"__v_skip")&&Object.isExtensible(n)&&Id(n,"__v_skip",!0),n}const Jn=n=>dt(n)?Tr(n):n,Ur=n=>dt(n)?Ac(n):n;function cn(n){return n?n.__v_isRef===!0:!1}function Le(n){return Cg(n,!1)}function Cg(n,e){return cn(n)?n:new Rg(n,e)}class Rg{constructor(e,t){this.dep=new Bu,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:ut(e),this._value=t?e:Jn(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){const t=this._rawValue,i=this.__v_isShallow||Fn(e)||ki(e);e=i?e:ut(e),fi(e,t)&&(this._rawValue=e,this._value=i?e:Jn(e),this.dep.trigger())}}function mt(n){return cn(n)?n.value:n}const Pg={get:(n,e,t)=>e==="__v_raw"?n:mt(Reflect.get(n,e,t)),set:(n,e,t,i)=>{const s=n[e];return cn(s)&&!cn(t)?(s.value=t,!0):Reflect.set(n,e,t,i)}};function Jd(n){return Hs(n)?n:new Proxy(n,Pg)}class Dg{constructor(e,t,i){this.fn=e,this.setter=t,this._value=void 0,this.dep=new Bu(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=wo-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&xt!==this)return zd(this,!0),!0}get value(){const e=this.dep.track();return Gd(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function Lg(n,e,t=!1){let i,s;return Qe(n)?i=n:(i=n.get,s=n.set),new Dg(i,s,t)}const $o={},ka=new WeakMap;let Ps;function Ig(n,e=!1,t=Ps){if(t){let i=ka.get(t);i||ka.set(t,i=[]),i.push(n)}}function Ug(n,e,t=_t){const{immediate:i,deep:s,once:r,scheduler:o,augmentJob:a,call:l}=t,c=v=>s?v:Fn(v)||s===!1||s===0?Pi(v,1):Pi(v);let u,h,f,p,g=!1,x=!1;if(cn(n)?(h=()=>n.value,g=Fn(n)):Hs(n)?(h=()=>c(n),g=!0):Ke(n)?(x=!0,g=n.some(v=>Hs(v)||Fn(v)),h=()=>n.map(v=>{if(cn(v))return v.value;if(Hs(v))return c(v);if(Qe(v))return l?l(v,2):v()})):Qe(n)?e?h=l?()=>l(n,2):n:h=()=>{if(f){Oi();try{f()}finally{Bi()}}const v=Ps;Ps=u;try{return l?l(n,3,[p]):n(p)}finally{Ps=v}}:h=di,e&&s){const v=h,I=s===!0?1/0:s;h=()=>Pi(v(),I)}const m=lg(),d=()=>{u.stop(),m&&m.active&&Lu(m.effects,u)};if(r&&e){const v=e;e=(...I)=>{v(...I),d()}}let _=x?new Array(n.length).fill($o):$o;const b=v=>{if(!(!(u.flags&1)||!u.dirty&&!v))if(e){const I=u.run();if(s||g||(x?I.some((T,w)=>fi(T,_[w])):fi(I,_))){f&&f();const T=Ps;Ps=u;try{const w=[I,_===$o?void 0:x&&_[0]===$o?[]:_,p];_=I,l?l(e,3,w):e(...w)}finally{Ps=T}}}else u.run()};return a&&a(b),u=new Bd(h),u.scheduler=o?()=>o(b,!1):b,p=v=>Ig(v,!1,u),f=u.onStop=()=>{const v=ka.get(u);if(v){if(l)l(v,4);else for(const I of v)I();ka.delete(u)}},e?i?b(!0):_=u.run():o?o(b.bind(null,!0),!0):u.run(),d.pause=u.pause.bind(u),d.resume=u.resume.bind(u),d.stop=d,d}function Pi(n,e=1/0,t){if(e<=0||!dt(n)||n.__v_skip||(t=t||new Map,(t.get(n)||0)>=e))return n;if(t.set(n,e),e--,cn(n))Pi(n.value,e,t);else if(Ke(n))for(let i=0;i<n.length;i++)Pi(n[i],e,t);else if(Wr(n)||Er(n))n.forEach(i=>{Pi(i,e,t)});else if(Dd(n)){for(const i in n)Pi(n[i],e,t);for(const i of Object.getOwnPropertySymbols(n))Object.prototype.propertyIsEnumerable.call(n,i)&&Pi(n[i],e,t)}return n}/**
* @vue/runtime-core v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function No(n,e,t,i){try{return i?n(...i):n()}catch(s){fl(s,e,t)}}function Qn(n,e,t,i){if(Qe(n)){const s=No(n,e,t,i);return s&&Rd(s)&&s.catch(r=>{fl(r,e,t)}),s}if(Ke(n)){const s=[];for(let r=0;r<n.length;r++)s.push(Qn(n[r],e,t,i));return s}}function fl(n,e,t,i=!0){const s=e?e.vnode:null,{errorHandler:r,throwUnhandledErrorInProduction:o}=e&&e.appContext.config||_t;if(e){let a=e.parent;const l=e.proxy,c=`https://vuejs.org/error-reference/#runtime-${t}`;for(;a;){const u=a.ec;if(u){for(let h=0;h<u.length;h++)if(u[h](n,l,c)===!1)return}a=a.parent}if(r){Oi(),No(r,null,10,[n,l,c]),Bi();return}}Fg(n,t,s,i,o)}function Fg(n,e,t,i=!0,s=!1){if(s)throw n;console.error(n)}const mn=[];let ai=-1;const Ar=[];let ss=null,xr=0;const Qd=Promise.resolve();let za=null;function un(n){const e=za||Qd;return n?e.then(this?n.bind(this):n):e}function Ng(n){let e=ai+1,t=mn.length;for(;e<t;){const i=e+t>>>1,s=mn[i],r=To(s);r<n||r===n&&s.flags&2?e=i+1:t=i}return e}function Vu(n){if(!(n.flags&1)){const e=To(n),t=mn[mn.length-1];!t||!(n.flags&2)&&e>=To(t)?mn.push(n):mn.splice(Ng(e),0,n),n.flags|=1,ep()}}function ep(){za||(za=Qd.then(np))}function Og(n){Ke(n)?Ar.push(...n):ss&&n.id===-1?ss.splice(xr+1,0,n):n.flags&1||(Ar.push(n),n.flags|=1),ep()}function vh(n,e,t=ai+1){for(;t<mn.length;t++){const i=mn[t];if(i&&i.flags&2){if(n&&i.id!==n.uid)continue;mn.splice(t,1),t--,i.flags&4&&(i.flags&=-2),i(),i.flags&4||(i.flags&=-2)}}}function tp(n){if(Ar.length){const e=[...new Set(Ar)].sort((t,i)=>To(t)-To(i));if(Ar.length=0,ss){ss.push(...e);return}for(ss=e,xr=0;xr<ss.length;xr++){const t=ss[xr];t.flags&4&&(t.flags&=-2),t.flags&8||t(),t.flags&=-2}ss=null,xr=0}}const To=n=>n.id==null?n.flags&2?-1:1/0:n.id;function np(n){try{for(ai=0;ai<mn.length;ai++){const e=mn[ai];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),No(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;ai<mn.length;ai++){const e=mn[ai];e&&(e.flags&=-2)}ai=-1,mn.length=0,tp(),za=null,(mn.length||Ar.length)&&np()}}let ln=null,ip=null;function Ha(n){const e=ln;return ln=n,ip=n&&n.type.__scopeId||null,e}function Is(n,e=ln,t){if(!e||n._n)return n;const i=(...s)=>{i._d&&Wa(-1);const r=Ha(e);let o;try{o=n(...s)}finally{Ha(r),i._d&&Wa(1)}return o};return i._n=!0,i._c=!0,i._d=!0,i}function kt(n,e){if(ln===null)return n;const t=vl(ln),i=n.dirs||(n.dirs=[]);for(let s=0;s<e.length;s++){let[r,o,a,l=_t]=e[s];r&&(Qe(r)&&(r={mounted:r,updated:r}),r.deep&&Pi(o),i.push({dir:r,instance:t,value:o,oldValue:void 0,arg:a,modifiers:l}))}return n}function _s(n,e,t,i){const s=n.dirs,r=e&&e.dirs;for(let o=0;o<s.length;o++){const a=s[o];r&&(a.oldValue=r[o].value);let l=a.dir[i];l&&(Oi(),Qn(l,t,8,[n.el,a,n,e]),Bi())}}function Cc(n,e){if(gn){let t=gn.provides;const i=gn.parent&&gn.parent.provides;i===t&&(t=gn.provides=Object.create(i)),t[n]=e}}function Ii(n,e,t=!1){const i=Up();if(i||Rr){let s=Rr?Rr._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(s&&n in s)return s[n];if(arguments.length>1)return t&&Qe(e)?e.call(i&&i.proxy):e}}const Bg=Symbol.for("v-scx"),kg=()=>Ii(Bg);function $e(n,e,t){return sp(n,e,t)}function sp(n,e,t=_t){const{immediate:i,deep:s,flush:r,once:o}=t,a=Vt({},t),l=e&&i||!e&&r!=="post";let c;if(Po){if(r==="sync"){const p=kg();c=p.__watcherHandles||(p.__watcherHandles=[])}else if(!l){const p=()=>{};return p.stop=di,p.resume=di,p.pause=di,p}}const u=gn;a.call=(p,g,x)=>Qn(p,u,g,x);let h=!1;r==="post"?a.scheduler=p=>{yn(p,u&&u.suspense)}:r!=="sync"&&(h=!0,a.scheduler=(p,g)=>{g?p():Vu(p)}),a.augmentJob=p=>{e&&(p.flags|=4),h&&(p.flags|=2,u&&(p.id=u.uid,p.i=u))};const f=Ug(n,e,a);return Po&&(c?c.push(f):l&&f()),f}function zg(n,e,t){const i=this.proxy,s=Ut(n)?n.includes(".")?rp(i,n):()=>i[n]:n.bind(i,i);let r;Qe(e)?r=e:(r=e.handler,t=e);const o=Oo(this),a=sp(s,r.bind(i),t);return o(),a}function rp(n,e){const t=e.split(".");return()=>{let i=n;for(let s=0;s<t.length&&i;s++)i=i[t[s]];return i}}const Hg=Symbol("_vte"),op=n=>n.__isTeleport,li=Symbol("_leaveCb"),Qr=Symbol("_enterCb");function Vg(){const n={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return _n(()=>{n.isMounted=!0}),Gu(()=>{n.isUnmounting=!0}),n}const Ln=[Function,Array],ap={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:Ln,onEnter:Ln,onAfterEnter:Ln,onEnterCancelled:Ln,onBeforeLeave:Ln,onLeave:Ln,onAfterLeave:Ln,onLeaveCancelled:Ln,onBeforeAppear:Ln,onAppear:Ln,onAfterAppear:Ln,onAppearCancelled:Ln},lp=n=>{const e=n.subTree;return e.component?lp(e.component):e},Gg={name:"BaseTransition",props:ap,setup(n,{slots:e}){const t=Up(),i=Vg();return()=>{const s=e.default&&hp(e.default(),!0);if(!s||!s.length)return;const r=cp(s),o=ut(n),{mode:a}=o;if(i.isLeaving)return Dl(r);const l=_h(r);if(!l)return Dl(r);let c=Rc(l,o,i,t,h=>c=h);l.type!==an&&Ao(l,c);let u=t.subTree&&_h(t.subTree);if(u&&u.type!==an&&!Us(u,l)&&lp(t).type!==an){let h=Rc(u,o,i,t);if(Ao(u,h),a==="out-in"&&l.type!==an)return i.isLeaving=!0,h.afterLeave=()=>{i.isLeaving=!1,t.job.flags&8||t.update(),delete h.afterLeave,u=void 0},Dl(r);a==="in-out"&&l.type!==an?h.delayLeave=(f,p,g)=>{const x=up(i,u);x[String(u.key)]=u,f[li]=()=>{p(),f[li]=void 0,delete c.delayedLeave,u=void 0},c.delayedLeave=()=>{g(),delete c.delayedLeave,u=void 0}}:u=void 0}else u&&(u=void 0);return r}}};function cp(n){let e=n[0];if(n.length>1){for(const t of n)if(t.type!==an){e=t;break}}return e}const Wg=Gg;function up(n,e){const{leavingVNodes:t}=n;let i=t.get(e.type);return i||(i=Object.create(null),t.set(e.type,i)),i}function Rc(n,e,t,i,s){const{appear:r,mode:o,persisted:a=!1,onBeforeEnter:l,onEnter:c,onAfterEnter:u,onEnterCancelled:h,onBeforeLeave:f,onLeave:p,onAfterLeave:g,onLeaveCancelled:x,onBeforeAppear:m,onAppear:d,onAfterAppear:_,onAppearCancelled:b}=e,v=String(n.key),I=up(t,n),T=(y,M)=>{y&&Qn(y,i,9,M)},w=(y,M)=>{const P=M[1];T(y,M),Ke(y)?y.every(F=>F.length<=1)&&P():y.length<=1&&P()},U={mode:o,persisted:a,beforeEnter(y){let M=l;if(!t.isMounted)if(r)M=m||l;else return;y[li]&&y[li](!0);const P=I[v];P&&Us(n,P)&&P.el[li]&&P.el[li](),T(M,[y])},enter(y){if(I[v]===n)return;let M=c,P=u,F=h;if(!t.isMounted)if(r)M=d||c,P=_||u,F=b||h;else return;let k=!1;y[Qr]=se=>{k||(k=!0,se?T(F,[y]):T(P,[y]),U.delayedLeave&&U.delayedLeave(),y[Qr]=void 0)};const $=y[Qr].bind(null,!1);M?w(M,[y,$]):$()},leave(y,M){const P=String(n.key);if(y[Qr]&&y[Qr](!0),t.isUnmounting)return M();T(f,[y]);let F=!1;y[li]=$=>{F||(F=!0,M(),$?T(x,[y]):T(g,[y]),y[li]=void 0,I[P]===n&&delete I[P])};const k=y[li].bind(null,!1);I[P]=n,p?w(p,[y,k]):k()},clone(y){const M=Rc(y,e,t,i,s);return s&&s(M),M}};return U}function Dl(n){if(dl(n))return n=ps(n),n.children=null,n}function _h(n){if(!dl(n))return op(n.type)&&n.children?cp(n.children):n;if(n.component)return n.component.subTree;const{shapeFlag:e,children:t}=n;if(t){if(e&16)return t[0];if(e&32&&Qe(t.default))return t.default()}}function Ao(n,e){n.shapeFlag&6&&n.component?(n.transition=e,Ao(n.component.subTree,e)):n.shapeFlag&128?(n.ssContent.transition=e.clone(n.ssContent),n.ssFallback.transition=e.clone(n.ssFallback)):n.transition=e}function hp(n,e=!1,t){let i=[],s=0;for(let r=0;r<n.length;r++){let o=n[r];const a=t==null?o.key:String(t)+String(o.key!=null?o.key:r);o.type===rn?(o.patchFlag&128&&s++,i=i.concat(hp(o.children,e,a))):(e||o.type!==an)&&i.push(a!=null?ps(o,{key:a}):o)}if(s>1)for(let r=0;r<i.length;r++)i[r].patchFlag=-2;return i}function ti(n,e){return Qe(n)?Vt({name:n.name},e,{setup:n}):n}function fp(n){n.ids=[n.ids[0]+n.ids[2]+++"-",0,0]}function xh(n,e){let t;return!!((t=Object.getOwnPropertyDescriptor(n,e))&&!t.configurable)}const Va=new WeakMap;function _o(n,e,t,i,s=!1){if(Ke(n)){n.forEach((x,m)=>_o(x,e&&(Ke(e)?e[m]:e),t,i,s));return}if(Cr(i)&&!s){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&_o(n,e,t,i.component.subTree);return}const r=i.shapeFlag&4?vl(i.component):i.el,o=s?null:r,{i:a,r:l}=n,c=e&&e.r,u=a.refs===_t?a.refs={}:a.refs,h=a.setupState,f=ut(h),p=h===_t?Cd:x=>xh(u,x)?!1:ft(f,x),g=(x,m)=>!(m&&xh(u,m));if(c!=null&&c!==l){if(yh(e),Ut(c))u[c]=null,p(c)&&(h[c]=null);else if(cn(c)){const x=e;g(c,x.k)&&(c.value=null),x.k&&(u[x.k]=null)}}if(Qe(l))No(l,a,12,[o,u]);else{const x=Ut(l),m=cn(l);if(x||m){const d=()=>{if(n.f){const _=x?p(l)?h[l]:u[l]:g()||!n.k?l.value:u[n.k];if(s)Ke(_)&&Lu(_,r);else if(Ke(_))_.includes(r)||_.push(r);else if(x)u[l]=[r],p(l)&&(h[l]=u[l]);else{const b=[r];g(l,n.k)&&(l.value=b),n.k&&(u[n.k]=b)}}else x?(u[l]=o,p(l)&&(h[l]=o)):m&&(g(l,n.k)&&(l.value=o),n.k&&(u[n.k]=o))};if(o){const _=()=>{d(),Va.delete(n)};_.id=-1,Va.set(n,_),yn(_,t)}else yh(n),d()}}}function yh(n){const e=Va.get(n);e&&(e.flags|=8,Va.delete(n))}ll().requestIdleCallback;ll().cancelIdleCallback;const Cr=n=>!!n.type.__asyncLoader,dl=n=>n.type.__isKeepAlive;function Xg(n,e){dp(n,"a",e)}function Yg(n,e){dp(n,"da",e)}function dp(n,e,t=gn){const i=n.__wdc||(n.__wdc=()=>{let s=t;for(;s;){if(s.isDeactivated)return;s=s.parent}return n()});if(pl(e,i,t),t){let s=t.parent;for(;s&&s.parent;)dl(s.parent.vnode)&&$g(i,e,t,s),s=s.parent}}function $g(n,e,t,i){const s=pl(e,n,i,!0);Pn(()=>{Lu(i[e],s)},t)}function pl(n,e,t=gn,i=!1){if(t){const s=t[n]||(t[n]=[]),r=e.__weh||(e.__weh=(...o)=>{Oi();const a=Oo(t),l=Qn(e,t,n,o);return a(),Bi(),l});return i?s.unshift(r):s.push(r),r}}const Wi=n=>(e,t=gn)=>{(!Po||n==="sp")&&pl(n,(...i)=>e(...i),t)},qg=Wi("bm"),_n=Wi("m"),Kg=Wi("bu"),jg=Wi("u"),Gu=Wi("bum"),Pn=Wi("um"),Zg=Wi("sp"),Jg=Wi("rtg"),Qg=Wi("rtc");function ev(n,e=gn){pl("ec",n,e)}const tv=Symbol.for("v-ndc");function nv(n,e,t,i){let s;const r=t,o=Ke(n);if(o||Ut(n)){const a=o&&Hs(n);let l=!1,c=!1;a&&(l=!Fn(n),c=ki(n),n=ul(n)),s=new Array(n.length);for(let u=0,h=n.length;u<h;u++)s[u]=e(l?c?Ur(Jn(n[u])):Jn(n[u]):n[u],u,void 0,r)}else if(typeof n=="number"){s=new Array(n);for(let a=0;a<n;a++)s[a]=e(a+1,a,void 0,r)}else if(dt(n))if(n[Symbol.iterator])s=Array.from(n,(a,l)=>e(a,l,void 0,r));else{const a=Object.keys(n);s=new Array(a.length);for(let l=0,c=a.length;l<c;l++){const u=a[l];s[l]=e(n[u],u,l,r)}}else s=[];return s}function Pc(n,e,t={},i,s){if(ln.ce||ln.parent&&Cr(ln.parent)&&ln.parent.ce){const c=Object.keys(t).length>0;return e!=="default"&&(t.name=e),qe(),Dt(rn,null,[wt("slot",t,i)],c?-2:64)}let r=n[e];r&&r._c&&(r._d=!1),qe();const o=r&&pp(r(t)),a=t.key||o&&o.key,l=Dt(rn,{key:(a&&!Zn(a)?a:`_${e}`)+(!o&&i?"_fb":"")},o||[],o&&n._===1?64:-2);return r&&r._c&&(r._d=!0),l}function pp(n){return n.some(e=>Ro(e)?!(e.type===an||e.type===rn&&!pp(e.children)):!0)?n:null}const Dc=n=>n?Fp(n)?vl(n):Dc(n.parent):null,xo=Vt(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>Dc(n.parent),$root:n=>Dc(n.root),$host:n=>n.ce,$emit:n=>n.emit,$options:n=>gp(n),$forceUpdate:n=>n.f||(n.f=()=>{Vu(n.update)}),$nextTick:n=>n.n||(n.n=un.bind(n.proxy)),$watch:n=>zg.bind(n)}),Ll=(n,e)=>n!==_t&&!n.__isScriptSetup&&ft(n,e),iv={get({_:n},e){if(e==="__v_skip")return!0;const{ctx:t,setupState:i,data:s,props:r,accessCache:o,type:a,appContext:l}=n;if(e[0]!=="$"){const f=o[e];if(f!==void 0)switch(f){case 1:return i[e];case 2:return s[e];case 4:return t[e];case 3:return r[e]}else{if(Ll(i,e))return o[e]=1,i[e];if(s!==_t&&ft(s,e))return o[e]=2,s[e];if(ft(r,e))return o[e]=3,r[e];if(t!==_t&&ft(t,e))return o[e]=4,t[e];Lc&&(o[e]=0)}}const c=xo[e];let u,h;if(c)return e==="$attrs"&&sn(n.attrs,"get",""),c(n);if((u=a.__cssModules)&&(u=u[e]))return u;if(t!==_t&&ft(t,e))return o[e]=4,t[e];if(h=l.config.globalProperties,ft(h,e))return h[e]},set({_:n},e,t){const{data:i,setupState:s,ctx:r}=n;return Ll(s,e)?(s[e]=t,!0):i!==_t&&ft(i,e)?(i[e]=t,!0):ft(n.props,e)||e[0]==="$"&&e.slice(1)in n?!1:(r[e]=t,!0)},has({_:{data:n,setupState:e,accessCache:t,ctx:i,appContext:s,props:r,type:o}},a){let l;return!!(t[a]||n!==_t&&a[0]!=="$"&&ft(n,a)||Ll(e,a)||ft(r,a)||ft(i,a)||ft(xo,a)||ft(s.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(n,e,t){return t.get!=null?n._.accessCache[e]=0:ft(t,"value")&&this.set(n,e,t.value,null),Reflect.defineProperty(n,e,t)}};function Mh(n){return Ke(n)?n.reduce((e,t)=>(e[t]=null,e),{}):n}let Lc=!0;function sv(n){const e=gp(n),t=n.proxy,i=n.ctx;Lc=!1,e.beforeCreate&&Sh(e.beforeCreate,n,"bc");const{data:s,computed:r,methods:o,watch:a,provide:l,inject:c,created:u,beforeMount:h,mounted:f,beforeUpdate:p,updated:g,activated:x,deactivated:m,beforeDestroy:d,beforeUnmount:_,destroyed:b,unmounted:v,render:I,renderTracked:T,renderTriggered:w,errorCaptured:U,serverPrefetch:y,expose:M,inheritAttrs:P,components:F,directives:k,filters:$}=e;if(c&&rv(c,i,null),o)for(const J in o){const V=o[J];Qe(V)&&(i[J]=V.bind(t))}if(s){const J=s.call(t,t);dt(J)&&(n.data=Tr(J))}if(Lc=!0,r)for(const J in r){const V=r[J],he=Qe(V)?V.bind(t,t):Qe(V.get)?V.get.bind(t,t):di,B=!Qe(V)&&Qe(V.set)?V.set.bind(t):di,W=Je({get:he,set:B});Object.defineProperty(i,J,{enumerable:!0,configurable:!0,get:()=>W.value,set:X=>W.value=X})}if(a)for(const J in a)mp(a[J],i,t,J);if(l){const J=Qe(l)?l.call(t):l;Reflect.ownKeys(J).forEach(V=>{Cc(V,J[V])})}u&&Sh(u,n,"c");function Z(J,V){Ke(V)?V.forEach(he=>J(he.bind(t))):V&&J(V.bind(t))}if(Z(qg,h),Z(_n,f),Z(Kg,p),Z(jg,g),Z(Xg,x),Z(Yg,m),Z(ev,U),Z(Qg,T),Z(Jg,w),Z(Gu,_),Z(Pn,v),Z(Zg,y),Ke(M))if(M.length){const J=n.exposed||(n.exposed={});M.forEach(V=>{Object.defineProperty(J,V,{get:()=>t[V],set:he=>t[V]=he,enumerable:!0})})}else n.exposed||(n.exposed={});I&&n.render===di&&(n.render=I),P!=null&&(n.inheritAttrs=P),F&&(n.components=F),k&&(n.directives=k),y&&fp(n)}function rv(n,e,t=di){Ke(n)&&(n=Ic(n));for(const i in n){const s=n[i];let r;dt(s)?"default"in s?r=Ii(s.from||i,s.default,!0):r=Ii(s.from||i):r=Ii(s),cn(r)?Object.defineProperty(e,i,{enumerable:!0,configurable:!0,get:()=>r.value,set:o=>r.value=o}):e[i]=r}}function Sh(n,e,t){Qn(Ke(n)?n.map(i=>i.bind(e.proxy)):n.bind(e.proxy),e,t)}function mp(n,e,t,i){let s=i.includes(".")?rp(t,i):()=>t[i];if(Ut(n)){const r=e[n];Qe(r)&&$e(s,r)}else if(Qe(n))$e(s,n.bind(t));else if(dt(n))if(Ke(n))n.forEach(r=>mp(r,e,t,i));else{const r=Qe(n.handler)?n.handler.bind(t):e[n.handler];Qe(r)&&$e(s,r,n)}}function gp(n){const e=n.type,{mixins:t,extends:i}=e,{mixins:s,optionsCache:r,config:{optionMergeStrategies:o}}=n.appContext,a=r.get(e);let l;return a?l=a:!s.length&&!t&&!i?l=e:(l={},s.length&&s.forEach(c=>Ga(l,c,o,!0)),Ga(l,e,o)),dt(e)&&r.set(e,l),l}function Ga(n,e,t,i=!1){const{mixins:s,extends:r}=e;r&&Ga(n,r,t,!0),s&&s.forEach(o=>Ga(n,o,t,!0));for(const o in e)if(!(i&&o==="expose")){const a=ov[o]||t&&t[o];n[o]=a?a(n[o],e[o]):e[o]}return n}const ov={data:bh,props:wh,emits:wh,methods:uo,computed:uo,beforeCreate:fn,created:fn,beforeMount:fn,mounted:fn,beforeUpdate:fn,updated:fn,beforeDestroy:fn,beforeUnmount:fn,destroyed:fn,unmounted:fn,activated:fn,deactivated:fn,errorCaptured:fn,serverPrefetch:fn,components:uo,directives:uo,watch:lv,provide:bh,inject:av};function bh(n,e){return e?n?function(){return Vt(Qe(n)?n.call(this,this):n,Qe(e)?e.call(this,this):e)}:e:n}function av(n,e){return uo(Ic(n),Ic(e))}function Ic(n){if(Ke(n)){const e={};for(let t=0;t<n.length;t++)e[n[t]]=n[t];return e}return n}function fn(n,e){return n?[...new Set([].concat(n,e))]:e}function uo(n,e){return n?Vt(Object.create(null),n,e):e}function wh(n,e){return n?Ke(n)&&Ke(e)?[...new Set([...n,...e])]:Vt(Object.create(null),Mh(n),Mh(e??{})):e}function lv(n,e){if(!n)return e;if(!e)return n;const t=Vt(Object.create(null),n);for(const i in e)t[i]=fn(n[i],e[i]);return t}function vp(){return{app:null,config:{isNativeTag:Cd,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let cv=0;function uv(n,e){return function(i,s=null){Qe(i)||(i=Vt({},i)),s!=null&&!dt(s)&&(s=null);const r=vp(),o=new WeakSet,a=[];let l=!1;const c=r.app={_uid:cv++,_component:i,_props:s,_container:null,_context:r,_instance:null,version:Vv,get config(){return r.config},set config(u){},use(u,...h){return o.has(u)||(u&&Qe(u.install)?(o.add(u),u.install(c,...h)):Qe(u)&&(o.add(u),u(c,...h))),c},mixin(u){return r.mixins.includes(u)||r.mixins.push(u),c},component(u,h){return h?(r.components[u]=h,c):r.components[u]},directive(u,h){return h?(r.directives[u]=h,c):r.directives[u]},mount(u,h,f){if(!l){const p=c._ceVNode||wt(i,s);return p.appContext=r,f===!0?f="svg":f===!1&&(f=void 0),n(p,u,f),l=!0,c._container=u,u.__vue_app__=c,vl(p.component)}},onUnmount(u){a.push(u)},unmount(){l&&(Qn(a,c._instance,16),n(null,c._container),delete c._container.__vue_app__)},provide(u,h){return r.provides[u]=h,c},runWithContext(u){const h=Rr;Rr=c;try{return u()}finally{Rr=h}}};return c}}let Rr=null;const hv=(n,e)=>e==="modelValue"||e==="model-value"?n.modelModifiers:n[`${e}Modifiers`]||n[`${qn(e)}Modifiers`]||n[`${gs(e)}Modifiers`];function fv(n,e,...t){if(n.isUnmounted)return;const i=n.vnode.props||_t;let s=t;const r=e.startsWith("update:"),o=r&&hv(i,e.slice(7));o&&(o.trim&&(s=t.map(u=>Ut(u)?u.trim():u)),o.number&&(s=t.map(al)));let a,l=i[a=Tl(e)]||i[a=Tl(qn(e))];!l&&r&&(l=i[a=Tl(gs(e))]),l&&Qn(l,n,6,s);const c=i[a+"Once"];if(c){if(!n.emitted)n.emitted={};else if(n.emitted[a])return;n.emitted[a]=!0,Qn(c,n,6,s)}}const dv=new WeakMap;function _p(n,e,t=!1){const i=t?dv:e.emitsCache,s=i.get(n);if(s!==void 0)return s;const r=n.emits;let o={},a=!1;if(!Qe(n)){const l=c=>{const u=_p(c,e,!0);u&&(a=!0,Vt(o,u))};!t&&e.mixins.length&&e.mixins.forEach(l),n.extends&&l(n.extends),n.mixins&&n.mixins.forEach(l)}return!r&&!a?(dt(n)&&i.set(n,null),null):(Ke(r)?r.forEach(l=>o[l]=null):Vt(o,r),dt(n)&&i.set(n,o),o)}function ml(n,e){return!n||!sl(e)?!1:(e=e.slice(2).replace(/Once$/,""),ft(n,e[0].toLowerCase()+e.slice(1))||ft(n,gs(e))||ft(n,e))}function Eh(n){const{type:e,vnode:t,proxy:i,withProxy:s,propsOptions:[r],slots:o,attrs:a,emit:l,render:c,renderCache:u,props:h,data:f,setupState:p,ctx:g,inheritAttrs:x}=n,m=Ha(n);let d,_;try{if(t.shapeFlag&4){const v=s||i,I=v;d=ui(c.call(I,v,u,h,p,f,g)),_=a}else{const v=e;d=ui(v.length>1?v(h,{attrs:a,slots:o,emit:l}):v(h,null)),_=e.props?a:pv(a)}}catch(v){yo.length=0,fl(v,n,1),d=wt(an)}let b=d;if(_&&x!==!1){const v=Object.keys(_),{shapeFlag:I}=b;v.length&&I&7&&(r&&v.some(rl)&&(_=mv(_,r)),b=ps(b,_,!1,!0))}return t.dirs&&(b=ps(b,null,!1,!0),b.dirs=b.dirs?b.dirs.concat(t.dirs):t.dirs),t.transition&&Ao(b,t.transition),d=b,Ha(m),d}const pv=n=>{let e;for(const t in n)(t==="class"||t==="style"||sl(t))&&((e||(e={}))[t]=n[t]);return e},mv=(n,e)=>{const t={};for(const i in n)(!rl(i)||!(i.slice(9)in e))&&(t[i]=n[i]);return t};function gv(n,e,t){const{props:i,children:s,component:r}=n,{props:o,children:a,patchFlag:l}=e,c=r.emitsOptions;if(e.dirs||e.transition)return!0;if(t&&l>=0){if(l&1024)return!0;if(l&16)return i?Th(i,o,c):!!o;if(l&8){const u=e.dynamicProps;for(let h=0;h<u.length;h++){const f=u[h];if(xp(o,i,f)&&!ml(c,f))return!0}}}else return(s||a)&&(!a||!a.$stable)?!0:i===o?!1:i?o?Th(i,o,c):!0:!!o;return!1}function Th(n,e,t){const i=Object.keys(e);if(i.length!==Object.keys(n).length)return!0;for(let s=0;s<i.length;s++){const r=i[s];if(xp(e,n,r)&&!ml(t,r))return!0}return!1}function xp(n,e,t){const i=n[t],s=e[t];return t==="style"&&dt(i)&&dt(s)?!Xr(i,s):i!==s}function vv({vnode:n,parent:e,suspense:t},i){for(;e;){const s=e.subTree;if(s.suspense&&s.suspense.activeBranch===n&&(s.suspense.vnode.el=s.el=i,n=s),s===n)(n=e.vnode).el=i,e=e.parent;else break}t&&t.activeBranch===n&&(t.vnode.el=i)}const yp={},Mp=()=>Object.create(yp),Sp=n=>Object.getPrototypeOf(n)===yp;function _v(n,e,t,i=!1){const s={},r=Mp();n.propsDefaults=Object.create(null),bp(n,e,s,r);for(const o in n.propsOptions[0])o in s||(s[o]=void 0);t?n.props=i?s:hl(s):n.type.props?n.props=s:n.props=r,n.attrs=r}function xv(n,e,t,i){const{props:s,attrs:r,vnode:{patchFlag:o}}=n,a=ut(s),[l]=n.propsOptions;let c=!1;if((i||o>0)&&!(o&16)){if(o&8){const u=n.vnode.dynamicProps;for(let h=0;h<u.length;h++){let f=u[h];if(ml(n.emitsOptions,f))continue;const p=e[f];if(l)if(ft(r,f))p!==r[f]&&(r[f]=p,c=!0);else{const g=qn(f);s[g]=Uc(l,a,g,p,n,!1)}else p!==r[f]&&(r[f]=p,c=!0)}}}else{bp(n,e,s,r)&&(c=!0);let u;for(const h in a)(!e||!ft(e,h)&&((u=gs(h))===h||!ft(e,u)))&&(l?t&&(t[h]!==void 0||t[u]!==void 0)&&(s[h]=Uc(l,a,h,void 0,n,!0)):delete s[h]);if(r!==a)for(const h in r)(!e||!ft(e,h))&&(delete r[h],c=!0)}c&&Ri(n.attrs,"set","")}function bp(n,e,t,i){const[s,r]=n.propsOptions;let o=!1,a;if(e)for(let l in e){if(mo(l))continue;const c=e[l];let u;s&&ft(s,u=qn(l))?!r||!r.includes(u)?t[u]=c:(a||(a={}))[u]=c:ml(n.emitsOptions,l)||(!(l in i)||c!==i[l])&&(i[l]=c,o=!0)}if(r){const l=ut(t),c=a||_t;for(let u=0;u<r.length;u++){const h=r[u];t[h]=Uc(s,l,h,c[h],n,!ft(c,h))}}return o}function Uc(n,e,t,i,s,r){const o=n[t];if(o!=null){const a=ft(o,"default");if(a&&i===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&Qe(l)){const{propsDefaults:c}=s;if(t in c)i=c[t];else{const u=Oo(s);i=c[t]=l.call(null,e),u()}}else i=l;s.ce&&s.ce._setProp(t,i)}o[0]&&(r&&!a?i=!1:o[1]&&(i===""||i===gs(t))&&(i=!0))}return i}const yv=new WeakMap;function wp(n,e,t=!1){const i=t?yv:e.propsCache,s=i.get(n);if(s)return s;const r=n.props,o={},a=[];let l=!1;if(!Qe(n)){const u=h=>{l=!0;const[f,p]=wp(h,e,!0);Vt(o,f),p&&a.push(...p)};!t&&e.mixins.length&&e.mixins.forEach(u),n.extends&&u(n.extends),n.mixins&&n.mixins.forEach(u)}if(!r&&!l)return dt(n)&&i.set(n,wr),wr;if(Ke(r))for(let u=0;u<r.length;u++){const h=qn(r[u]);Ah(h)&&(o[h]=_t)}else if(r)for(const u in r){const h=qn(u);if(Ah(h)){const f=r[u],p=o[h]=Ke(f)||Qe(f)?{type:f}:Vt({},f),g=p.type;let x=!1,m=!0;if(Ke(g))for(let d=0;d<g.length;++d){const _=g[d],b=Qe(_)&&_.name;if(b==="Boolean"){x=!0;break}else b==="String"&&(m=!1)}else x=Qe(g)&&g.name==="Boolean";p[0]=x,p[1]=m,(x||ft(p,"default"))&&a.push(h)}}const c=[o,a];return dt(n)&&i.set(n,c),c}function Ah(n){return n[0]!=="$"&&!mo(n)}const Wu=n=>n==="_"||n==="_ctx"||n==="$stable",Xu=n=>Ke(n)?n.map(ui):[ui(n)],Mv=(n,e,t)=>{if(e._n)return e;const i=Is((...s)=>Xu(e(...s)),t);return i._c=!1,i},Ep=(n,e,t)=>{const i=n._ctx;for(const s in n){if(Wu(s))continue;const r=n[s];if(Qe(r))e[s]=Mv(s,r,i);else if(r!=null){const o=Xu(r);e[s]=()=>o}}},Tp=(n,e)=>{const t=Xu(e);n.slots.default=()=>t},Ap=(n,e,t)=>{for(const i in e)(t||!Wu(i))&&(n[i]=e[i])},Sv=(n,e,t)=>{const i=n.slots=Mp();if(n.vnode.shapeFlag&32){const s=e._;s?(Ap(i,e,t),t&&Id(i,"_",s,!0)):Ep(e,i)}else e&&Tp(n,e)},bv=(n,e,t)=>{const{vnode:i,slots:s}=n;let r=!0,o=_t;if(i.shapeFlag&32){const a=e._;a?t&&a===1?r=!1:Ap(s,e,t):(r=!e.$stable,Ep(e,s)),o=e}else e&&(Tp(n,e),o={default:1});if(r)for(const a in s)!Wu(a)&&o[a]==null&&delete s[a]},yn=Cv;function wv(n){return Ev(n)}function Ev(n,e){const t=ll();t.__VUE__=!0;const{insert:i,remove:s,patchProp:r,createElement:o,createText:a,createComment:l,setText:c,setElementText:u,parentNode:h,nextSibling:f,setScopeId:p=di,insertStaticContent:g}=n,x=(R,O,C,ve=null,le=null,ce=null,xe=void 0,be=null,de=!!O.dynamicChildren)=>{if(R===O)return;R&&!Us(R,O)&&(ve=Me(R),X(R,le,ce,!0),R=null),O.patchFlag===-2&&(de=!1,O.dynamicChildren=null);const{type:E,ref:S,shapeFlag:L}=O;switch(E){case gl:m(R,O,C,ve);break;case an:d(R,O,C,ve);break;case Ul:R==null&&_(O,C,ve,xe);break;case rn:F(R,O,C,ve,le,ce,xe,be,de);break;default:L&1?I(R,O,C,ve,le,ce,xe,be,de):L&6?k(R,O,C,ve,le,ce,xe,be,de):(L&64||L&128)&&E.process(R,O,C,ve,le,ce,xe,be,de,Xe)}S!=null&&le?_o(S,R&&R.ref,ce,O||R,!O):S==null&&R&&R.ref!=null&&_o(R.ref,null,ce,R,!0)},m=(R,O,C,ve)=>{if(R==null)i(O.el=a(O.children),C,ve);else{const le=O.el=R.el;O.children!==R.children&&c(le,O.children)}},d=(R,O,C,ve)=>{R==null?i(O.el=l(O.children||""),C,ve):O.el=R.el},_=(R,O,C,ve)=>{[R.el,R.anchor]=g(R.children,O,C,ve,R.el,R.anchor)},b=({el:R,anchor:O},C,ve)=>{let le;for(;R&&R!==O;)le=f(R),i(R,C,ve),R=le;i(O,C,ve)},v=({el:R,anchor:O})=>{let C;for(;R&&R!==O;)C=f(R),s(R),R=C;s(O)},I=(R,O,C,ve,le,ce,xe,be,de)=>{if(O.type==="svg"?xe="svg":O.type==="math"&&(xe="mathml"),R==null)T(O,C,ve,le,ce,xe,be,de);else{const E=R.el&&R.el._isVueCE?R.el:null;try{E&&E._beginPatch(),y(R,O,le,ce,xe,be,de)}finally{E&&E._endPatch()}}},T=(R,O,C,ve,le,ce,xe,be)=>{let de,E;const{props:S,shapeFlag:L,transition:Y,dirs:Q}=R;if(de=R.el=o(R.type,ce,S&&S.is,S),L&8?u(de,R.children):L&16&&U(R.children,de,null,ve,le,Il(R,ce),xe,be),Q&&_s(R,null,ve,"created"),w(de,R,R.scopeId,xe,ve),S){for(const De in S)De!=="value"&&!mo(De)&&r(de,De,null,S[De],ce,ve);"value"in S&&r(de,"value",null,S.value,ce),(E=S.onVnodeBeforeMount)&&ri(E,ve,R)}Q&&_s(R,null,ve,"beforeMount");const re=Tv(le,Y);re&&Y.beforeEnter(de),i(de,O,C),((E=S&&S.onVnodeMounted)||re||Q)&&yn(()=>{try{E&&ri(E,ve,R),re&&Y.enter(de),Q&&_s(R,null,ve,"mounted")}finally{}},le)},w=(R,O,C,ve,le)=>{if(C&&p(R,C),ve)for(let ce=0;ce<ve.length;ce++)p(R,ve[ce]);if(le){let ce=le.subTree;if(O===ce||Dp(ce.type)&&(ce.ssContent===O||ce.ssFallback===O)){const xe=le.vnode;w(R,xe,xe.scopeId,xe.slotScopeIds,le.parent)}}},U=(R,O,C,ve,le,ce,xe,be,de=0)=>{for(let E=de;E<R.length;E++){const S=R[E]=be?Ci(R[E]):ui(R[E]);x(null,S,O,C,ve,le,ce,xe,be)}},y=(R,O,C,ve,le,ce,xe)=>{const be=O.el=R.el;let{patchFlag:de,dynamicChildren:E,dirs:S}=O;de|=R.patchFlag&16;const L=R.props||_t,Y=O.props||_t;let Q;if(C&&xs(C,!1),(Q=Y.onVnodeBeforeUpdate)&&ri(Q,C,O,R),S&&_s(O,R,C,"beforeUpdate"),C&&xs(C,!0),(L.innerHTML&&Y.innerHTML==null||L.textContent&&Y.textContent==null)&&u(be,""),E?M(R.dynamicChildren,E,be,C,ve,Il(O,le),ce):xe||V(R,O,be,null,C,ve,Il(O,le),ce,!1),de>0){if(de&16)P(be,L,Y,C,le);else if(de&2&&L.class!==Y.class&&r(be,"class",null,Y.class,le),de&4&&r(be,"style",L.style,Y.style,le),de&8){const re=O.dynamicProps;for(let De=0;De<re.length;De++){const Ce=re[De],Ie=L[Ce],ae=Y[Ce];(ae!==Ie||Ce==="value")&&r(be,Ce,Ie,ae,le,C)}}de&1&&R.children!==O.children&&u(be,O.children)}else!xe&&E==null&&P(be,L,Y,C,le);((Q=Y.onVnodeUpdated)||S)&&yn(()=>{Q&&ri(Q,C,O,R),S&&_s(O,R,C,"updated")},ve)},M=(R,O,C,ve,le,ce,xe)=>{for(let be=0;be<O.length;be++){const de=R[be],E=O[be],S=de.el&&(de.type===rn||!Us(de,E)||de.shapeFlag&198)?h(de.el):C;x(de,E,S,null,ve,le,ce,xe,!0)}},P=(R,O,C,ve,le)=>{if(O!==C){if(O!==_t)for(const ce in O)!mo(ce)&&!(ce in C)&&r(R,ce,O[ce],null,le,ve);for(const ce in C){if(mo(ce))continue;const xe=C[ce],be=O[ce];xe!==be&&ce!=="value"&&r(R,ce,be,xe,le,ve)}"value"in C&&r(R,"value",O.value,C.value,le)}},F=(R,O,C,ve,le,ce,xe,be,de)=>{const E=O.el=R?R.el:a(""),S=O.anchor=R?R.anchor:a("");let{patchFlag:L,dynamicChildren:Y,slotScopeIds:Q}=O;Q&&(be=be?be.concat(Q):Q),R==null?(i(E,C,ve),i(S,C,ve),U(O.children||[],C,S,le,ce,xe,be,de)):L>0&&L&64&&Y&&R.dynamicChildren&&R.dynamicChildren.length===Y.length?(M(R.dynamicChildren,Y,C,le,ce,xe,be),(O.key!=null||le&&O===le.subTree)&&Cp(R,O,!0)):V(R,O,C,S,le,ce,xe,be,de)},k=(R,O,C,ve,le,ce,xe,be,de)=>{O.slotScopeIds=be,R==null?O.shapeFlag&512?le.ctx.activate(O,C,ve,xe,de):$(O,C,ve,le,ce,xe,de):se(R,O,de)},$=(R,O,C,ve,le,ce,xe)=>{const be=R.component=Fv(R,ve,le);if(dl(R)&&(be.ctx.renderer=Xe),Nv(be,!1,xe),be.asyncDep){if(le&&le.registerDep(be,Z,xe),!R.el){const de=be.subTree=wt(an);d(null,de,O,C),R.placeholder=de.el}}else Z(be,R,O,C,le,ce,xe)},se=(R,O,C)=>{const ve=O.component=R.component;if(gv(R,O,C))if(ve.asyncDep&&!ve.asyncResolved){J(ve,O,C);return}else ve.next=O,ve.update();else O.el=R.el,ve.vnode=O},Z=(R,O,C,ve,le,ce,xe)=>{const be=()=>{if(R.isMounted){let{next:L,bu:Y,u:Q,parent:re,vnode:De}=R;{const _e=Rp(R);if(_e){L&&(L.el=De.el,J(R,L,xe)),_e.asyncDep.then(()=>{yn(()=>{R.isUnmounted||E()},le)});return}}let Ce=L,Ie;xs(R,!1),L?(L.el=De.el,J(R,L,xe)):L=De,Y&&Ca(Y),(Ie=L.props&&L.props.onVnodeBeforeUpdate)&&ri(Ie,re,L,De),xs(R,!0);const ae=Eh(R),ee=R.subTree;R.subTree=ae,x(ee,ae,h(ee.el),Me(ee),R,le,ce),L.el=ae.el,Ce===null&&vv(R,ae.el),Q&&yn(Q,le),(Ie=L.props&&L.props.onVnodeUpdated)&&yn(()=>ri(Ie,re,L,De),le)}else{let L;const{el:Y,props:Q}=O,{bm:re,m:De,parent:Ce,root:Ie,type:ae}=R,ee=Cr(O);xs(R,!1),re&&Ca(re),!ee&&(L=Q&&Q.onVnodeBeforeMount)&&ri(L,Ce,O),xs(R,!0);{Ie.ce&&Ie.ce._hasShadowRoot()&&Ie.ce._injectChildStyle(ae,R.parent?R.parent.type:void 0);const _e=R.subTree=Eh(R);x(null,_e,C,ve,R,le,ce),O.el=_e.el}if(De&&yn(De,le),!ee&&(L=Q&&Q.onVnodeMounted)){const _e=O;yn(()=>ri(L,Ce,_e),le)}(O.shapeFlag&256||Ce&&Cr(Ce.vnode)&&Ce.vnode.shapeFlag&256)&&R.a&&yn(R.a,le),R.isMounted=!0,O=C=ve=null}};R.scope.on();const de=R.effect=new Bd(be);R.scope.off();const E=R.update=de.run.bind(de),S=R.job=de.runIfDirty.bind(de);S.i=R,S.id=R.uid,de.scheduler=()=>Vu(S),xs(R,!0),E()},J=(R,O,C)=>{O.component=R;const ve=R.vnode.props;R.vnode=O,R.next=null,xv(R,O.props,ve,C),bv(R,O.children,C),Oi(),vh(R),Bi()},V=(R,O,C,ve,le,ce,xe,be,de=!1)=>{const E=R&&R.children,S=R?R.shapeFlag:0,L=O.children,{patchFlag:Y,shapeFlag:Q}=O;if(Y>0){if(Y&128){B(E,L,C,ve,le,ce,xe,be,de);return}else if(Y&256){he(E,L,C,ve,le,ce,xe,be,de);return}}Q&8?(S&16&&Ae(E,le,ce),L!==E&&u(C,L)):S&16?Q&16?B(E,L,C,ve,le,ce,xe,be,de):Ae(E,le,ce,!0):(S&8&&u(C,""),Q&16&&U(L,C,ve,le,ce,xe,be,de))},he=(R,O,C,ve,le,ce,xe,be,de)=>{R=R||wr,O=O||wr;const E=R.length,S=O.length,L=Math.min(E,S);let Y;for(Y=0;Y<L;Y++){const Q=O[Y]=de?Ci(O[Y]):ui(O[Y]);x(R[Y],Q,C,null,le,ce,xe,be,de)}E>S?Ae(R,le,ce,!0,!1,L):U(O,C,ve,le,ce,xe,be,de,L)},B=(R,O,C,ve,le,ce,xe,be,de)=>{let E=0;const S=O.length;let L=R.length-1,Y=S-1;for(;E<=L&&E<=Y;){const Q=R[E],re=O[E]=de?Ci(O[E]):ui(O[E]);if(Us(Q,re))x(Q,re,C,null,le,ce,xe,be,de);else break;E++}for(;E<=L&&E<=Y;){const Q=R[L],re=O[Y]=de?Ci(O[Y]):ui(O[Y]);if(Us(Q,re))x(Q,re,C,null,le,ce,xe,be,de);else break;L--,Y--}if(E>L){if(E<=Y){const Q=Y+1,re=Q<S?O[Q].el:ve;for(;E<=Y;)x(null,O[E]=de?Ci(O[E]):ui(O[E]),C,re,le,ce,xe,be,de),E++}}else if(E>Y)for(;E<=L;)X(R[E],le,ce,!0),E++;else{const Q=E,re=E,De=new Map;for(E=re;E<=Y;E++){const q=O[E]=de?Ci(O[E]):ui(O[E]);q.key!=null&&De.set(q.key,E)}let Ce,Ie=0;const ae=Y-re+1;let ee=!1,_e=0;const N=new Array(ae);for(E=0;E<ae;E++)N[E]=0;for(E=Q;E<=L;E++){const q=R[E];if(Ie>=ae){X(q,le,ce,!0);continue}let Re;if(q.key!=null)Re=De.get(q.key);else for(Ce=re;Ce<=Y;Ce++)if(N[Ce-re]===0&&Us(q,O[Ce])){Re=Ce;break}Re===void 0?X(q,le,ce,!0):(N[Re-re]=E+1,Re>=_e?_e=Re:ee=!0,x(q,O[Re],C,null,le,ce,xe,be,de),Ie++)}const z=ee?Av(N):wr;for(Ce=z.length-1,E=ae-1;E>=0;E--){const q=re+E,Re=O[q],Ue=O[q+1],Ge=q+1<S?Ue.el||Pp(Ue):ve;N[E]===0?x(null,Re,C,Ge,le,ce,xe,be,de):ee&&(Ce<0||E!==z[Ce]?W(Re,C,Ge,2):Ce--)}}},W=(R,O,C,ve,le=null)=>{const{el:ce,type:xe,transition:be,children:de,shapeFlag:E}=R;if(E&6){W(R.component.subTree,O,C,ve);return}if(E&128){R.suspense.move(O,C,ve);return}if(E&64){xe.move(R,O,C,Xe);return}if(xe===rn){i(ce,O,C);for(let L=0;L<de.length;L++)W(de[L],O,C,ve);i(R.anchor,O,C);return}if(xe===Ul){b(R,O,C);return}if(ve!==2&&E&1&&be)if(ve===0)be.beforeEnter(ce),i(ce,O,C),yn(()=>be.enter(ce),le);else{const{leave:L,delayLeave:Y,afterLeave:Q}=be,re=()=>{R.ctx.isUnmounted?s(ce):i(ce,O,C)},De=()=>{ce._isLeaving&&ce[li](!0),L(ce,()=>{re(),Q&&Q()})};Y?Y(ce,re,De):De()}else i(ce,O,C)},X=(R,O,C,ve=!1,le=!1)=>{const{type:ce,props:xe,ref:be,children:de,dynamicChildren:E,shapeFlag:S,patchFlag:L,dirs:Y,cacheIndex:Q,memo:re}=R;if(L===-2&&(le=!1),be!=null&&(Oi(),_o(be,null,C,R,!0),Bi()),Q!=null&&(O.renderCache[Q]=void 0),S&256){O.ctx.deactivate(R);return}const De=S&1&&Y,Ce=!Cr(R);let Ie;if(Ce&&(Ie=xe&&xe.onVnodeBeforeUnmount)&&ri(Ie,O,R),S&6)Se(R.component,C,ve);else{if(S&128){R.suspense.unmount(C,ve);return}De&&_s(R,null,O,"beforeUnmount"),S&64?R.type.remove(R,O,C,Xe,ve):E&&!E.hasOnce&&(ce!==rn||L>0&&L&64)?Ae(E,O,C,!1,!0):(ce===rn&&L&384||!le&&S&16)&&Ae(de,O,C),ve&&pe(R)}const ae=re!=null&&Q==null;(Ce&&(Ie=xe&&xe.onVnodeUnmounted)||De||ae)&&yn(()=>{Ie&&ri(Ie,O,R),De&&_s(R,null,O,"unmounted"),ae&&(R.el=null)},C)},pe=R=>{const{type:O,el:C,anchor:ve,transition:le}=R;if(O===rn){oe(C,ve);return}if(O===Ul){v(R);return}const ce=()=>{s(C),le&&!le.persisted&&le.afterLeave&&le.afterLeave()};if(R.shapeFlag&1&&le&&!le.persisted){const{leave:xe,delayLeave:be}=le,de=()=>xe(C,ce);be?be(R.el,ce,de):de()}else ce()},oe=(R,O)=>{let C;for(;R!==O;)C=f(R),s(R),R=C;s(O)},Se=(R,O,C)=>{const{bum:ve,scope:le,job:ce,subTree:xe,um:be,m:de,a:E}=R;Ch(de),Ch(E),ve&&Ca(ve),le.stop(),ce&&(ce.flags|=8,X(xe,R,O,C)),be&&yn(be,O),yn(()=>{R.isUnmounted=!0},O)},Ae=(R,O,C,ve=!1,le=!1,ce=0)=>{for(let xe=ce;xe<R.length;xe++)X(R[xe],O,C,ve,le)},Me=R=>{if(R.shapeFlag&6)return Me(R.component.subTree);if(R.shapeFlag&128)return R.suspense.next();const O=f(R.anchor||R.el),C=O&&O[Hg];return C?f(C):O};let ze=!1;const We=(R,O,C)=>{let ve;R==null?O._vnode&&(X(O._vnode,null,null,!0),ve=O._vnode.component):x(O._vnode||null,R,O,null,null,null,C),O._vnode=R,ze||(ze=!0,vh(ve),tp(),ze=!1)},Xe={p:x,um:X,m:W,r:pe,mt:$,mc:U,pc:V,pbc:M,n:Me,o:n};return{render:We,hydrate:void 0,createApp:uv(We)}}function Il({type:n,props:e},t){return t==="svg"&&n==="foreignObject"||t==="mathml"&&n==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:t}function xs({effect:n,job:e},t){t?(n.flags|=32,e.flags|=4):(n.flags&=-33,e.flags&=-5)}function Tv(n,e){return(!n||n&&!n.pendingBranch)&&e&&!e.persisted}function Cp(n,e,t=!1){const i=n.children,s=e.children;if(Ke(i)&&Ke(s))for(let r=0;r<i.length;r++){const o=i[r];let a=s[r];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=s[r]=Ci(s[r]),a.el=o.el),!t&&a.patchFlag!==-2&&Cp(o,a)),a.type===gl&&(a.patchFlag===-1&&(a=s[r]=Ci(a)),a.el=o.el),a.type===an&&!a.el&&(a.el=o.el)}}function Av(n){const e=n.slice(),t=[0];let i,s,r,o,a;const l=n.length;for(i=0;i<l;i++){const c=n[i];if(c!==0){if(s=t[t.length-1],n[s]<c){e[i]=s,t.push(i);continue}for(r=0,o=t.length-1;r<o;)a=r+o>>1,n[t[a]]<c?r=a+1:o=a;c<n[t[r]]&&(r>0&&(e[i]=t[r-1]),t[r]=i)}}for(r=t.length,o=t[r-1];r-- >0;)t[r]=o,o=e[o];return t}function Rp(n){const e=n.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:Rp(e)}function Ch(n){if(n)for(let e=0;e<n.length;e++)n[e].flags|=8}function Pp(n){if(n.placeholder)return n.placeholder;const e=n.component;return e?Pp(e.subTree):null}const Dp=n=>n.__isSuspense;function Cv(n,e){e&&e.pendingBranch?Ke(n)?e.effects.push(...n):e.effects.push(n):Og(n)}const rn=Symbol.for("v-fgt"),gl=Symbol.for("v-txt"),an=Symbol.for("v-cmt"),Ul=Symbol.for("v-stc"),yo=[];let Rn=null;function qe(n=!1){yo.push(Rn=n?null:[])}function Rv(){yo.pop(),Rn=yo[yo.length-1]||null}let Co=1;function Wa(n,e=!1){Co+=n,n<0&&Rn&&e&&(Rn.hasOnce=!0)}function Lp(n){return n.dynamicChildren=Co>0?Rn||wr:null,Rv(),Co>0&&Rn&&Rn.push(n),n}function ht(n,e,t,i,s,r){return Lp(Ne(n,e,t,i,s,r,!0))}function Dt(n,e,t,i,s){return Lp(wt(n,e,t,i,s,!0))}function Ro(n){return n?n.__v_isVNode===!0:!1}function Us(n,e){return n.type===e.type&&n.key===e.key}const Ip=({key:n})=>n??null,Ra=({ref:n,ref_key:e,ref_for:t})=>(typeof n=="number"&&(n=""+n),n!=null?Ut(n)||cn(n)||Qe(n)?{i:ln,r:n,k:e,f:!!t}:n:null);function Ne(n,e=null,t=null,i=0,s=null,r=n===rn?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:n,props:e,key:e&&Ip(e),ref:e&&Ra(e),scopeId:ip,slotScopeIds:null,children:t,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:i,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:ln};return a?(Yu(l,t),r&128&&n.normalize(l)):t&&(l.shapeFlag|=Ut(t)?8:16),Co>0&&!o&&Rn&&(l.patchFlag>0||r&6)&&l.patchFlag!==32&&Rn.push(l),l}const wt=Pv;function Pv(n,e=null,t=null,i=0,s=null,r=!1){if((!n||n===tv)&&(n=an),Ro(n)){const a=ps(n,e,!0);return t&&Yu(a,t),Co>0&&!r&&Rn&&(a.shapeFlag&6?Rn[Rn.indexOf(n)]=a:Rn.push(a)),a.patchFlag=-2,a}if(zv(n)&&(n=n.__vccOpts),e){e=Dv(e);let{class:a,style:l}=e;a&&!Ut(a)&&(e.class=zt(a)),dt(l)&&(Hu(l)&&!Ke(l)&&(l=Vt({},l)),e.style=Cn(l))}const o=Ut(n)?1:Dp(n)?128:op(n)?64:dt(n)?4:Qe(n)?2:0;return Ne(n,e,t,i,s,o,r,!0)}function Dv(n){return n?Hu(n)||Sp(n)?Vt({},n):n:null}function ps(n,e,t=!1,i=!1){const{props:s,ref:r,patchFlag:o,children:a,transition:l}=n,c=e?Lv(s||{},e):s,u={__v_isVNode:!0,__v_skip:!0,type:n.type,props:c,key:c&&Ip(c),ref:e&&e.ref?t&&r?Ke(r)?r.concat(Ra(e)):[r,Ra(e)]:Ra(e):r,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:a,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:e&&n.type!==rn?o===-1?16:o|16:o,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:l,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&ps(n.ssContent),ssFallback:n.ssFallback&&ps(n.ssFallback),placeholder:n.placeholder,el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce};return l&&i&&Ao(u,l.clone(u)),u}function At(n=" ",e=0){return wt(gl,null,n,e)}function Ht(n="",e=!1){return e?(qe(),Dt(an,null,n)):wt(an,null,n)}function ui(n){return n==null||typeof n=="boolean"?wt(an):Ke(n)?wt(rn,null,n.slice()):Ro(n)?Ci(n):wt(gl,null,String(n))}function Ci(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:ps(n)}function Yu(n,e){let t=0;const{shapeFlag:i}=n;if(e==null)e=null;else if(Ke(e))t=16;else if(typeof e=="object")if(i&65){const s=e.default;s&&(s._c&&(s._d=!1),Yu(n,s()),s._c&&(s._d=!0));return}else{t=32;const s=e._;!s&&!Sp(e)?e._ctx=ln:s===3&&ln&&(ln.slots._===1?e._=1:(e._=2,n.patchFlag|=1024))}else Qe(e)?(e={default:e,_ctx:ln},t=32):(e=String(e),i&64?(t=16,e=[At(e)]):t=8);n.children=e,n.shapeFlag|=t}function Lv(...n){const e={};for(let t=0;t<n.length;t++){const i=n[t];for(const s in i)if(s==="class")e.class!==i.class&&(e.class=zt([e.class,i.class]));else if(s==="style")e.style=Cn([e.style,i.style]);else if(sl(s)){const r=e[s],o=i[s];o&&r!==o&&!(Ke(r)&&r.includes(o))?e[s]=r?[].concat(r,o):o:o==null&&r==null&&!rl(s)&&(e[s]=o)}else s!==""&&(e[s]=i[s])}return e}function ri(n,e,t,i=null){Qn(n,e,7,[t,i])}const Iv=vp();let Uv=0;function Fv(n,e,t){const i=n.type,s=(e?e.appContext:n.appContext)||Iv,r={uid:Uv++,vnode:n,type:i,parent:e,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Od(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(s.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:wp(i,s),emitsOptions:_p(i,s),emit:null,emitted:null,propsDefaults:_t,inheritAttrs:i.inheritAttrs,ctx:_t,data:_t,props:_t,attrs:_t,slots:_t,refs:_t,setupState:_t,setupContext:null,suspense:t,suspenseId:t?t.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=e?e.root:r,r.emit=fv.bind(null,r),n.ce&&n.ce(r),r}let gn=null;const Up=()=>gn||ln;let Xa,Fc;{const n=ll(),e=(t,i)=>{let s;return(s=n[t])||(s=n[t]=[]),s.push(i),r=>{s.length>1?s.forEach(o=>o(r)):s[0](r)}};Xa=e("__VUE_INSTANCE_SETTERS__",t=>gn=t),Fc=e("__VUE_SSR_SETTERS__",t=>Po=t)}const Oo=n=>{const e=gn;return Xa(n),n.scope.on(),()=>{n.scope.off(),Xa(e)}},Rh=()=>{gn&&gn.scope.off(),Xa(null)};function Fp(n){return n.vnode.shapeFlag&4}let Po=!1;function Nv(n,e=!1,t=!1){e&&Fc(e);const{props:i,children:s}=n.vnode,r=Fp(n);_v(n,i,r,e),Sv(n,s,t||e);const o=r?Ov(n,e):void 0;return e&&Fc(!1),o}function Ov(n,e){const t=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,iv);const{setup:i}=t;if(i){Oi();const s=n.setupContext=i.length>1?kv(n):null,r=Oo(n),o=No(i,n,0,[n.props,s]),a=Rd(o);if(Bi(),r(),(a||n.sp)&&!Cr(n)&&fp(n),a){if(o.then(Rh,Rh),e)return o.then(l=>{Ph(n,l)}).catch(l=>{fl(l,n,0)});n.asyncDep=o}else Ph(n,o)}else Np(n)}function Ph(n,e,t){Qe(e)?n.type.__ssrInlineRender?n.ssrRender=e:n.render=e:dt(e)&&(n.setupState=Jd(e)),Np(n)}function Np(n,e,t){const i=n.type;n.render||(n.render=i.render||di);{const s=Oo(n);Oi();try{sv(n)}finally{Bi(),s()}}}const Bv={get(n,e){return sn(n,"get",""),n[e]}};function kv(n){const e=t=>{n.exposed=t||{}};return{attrs:new Proxy(n.attrs,Bv),slots:n.slots,emit:n.emit,expose:e}}function vl(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy(Jd(Ag(n.exposed)),{get(e,t){if(t in e)return e[t];if(t in xo)return xo[t](n)},has(e,t){return t in e||t in xo}})):n.proxy}function zv(n){return Qe(n)&&"__vccOpts"in n}const Je=(n,e)=>Lg(n,e,Po);function Hv(n,e,t){try{Wa(-1);const i=arguments.length;return i===2?dt(e)&&!Ke(e)?Ro(e)?wt(n,null,[e]):wt(n,e):wt(n,null,e):(i>3?t=Array.prototype.slice.call(arguments,2):i===3&&Ro(t)&&(t=[t]),wt(n,e,t))}finally{Wa(1)}}const Vv="3.5.32";/**
* @vue/runtime-dom v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Nc;const Dh=typeof window<"u"&&window.trustedTypes;if(Dh)try{Nc=Dh.createPolicy("vue",{createHTML:n=>n})}catch{}const Op=Nc?n=>Nc.createHTML(n):n=>n,Gv="http://www.w3.org/2000/svg",Wv="http://www.w3.org/1998/Math/MathML",Ai=typeof document<"u"?document:null,Lh=Ai&&Ai.createElement("template"),Xv={insert:(n,e,t)=>{e.insertBefore(n,t||null)},remove:n=>{const e=n.parentNode;e&&e.removeChild(n)},createElement:(n,e,t,i)=>{const s=e==="svg"?Ai.createElementNS(Gv,n):e==="mathml"?Ai.createElementNS(Wv,n):t?Ai.createElement(n,{is:t}):Ai.createElement(n);return n==="select"&&i&&i.multiple!=null&&s.setAttribute("multiple",i.multiple),s},createText:n=>Ai.createTextNode(n),createComment:n=>Ai.createComment(n),setText:(n,e)=>{n.nodeValue=e},setElementText:(n,e)=>{n.textContent=e},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>Ai.querySelector(n),setScopeId(n,e){n.setAttribute(e,"")},insertStaticContent(n,e,t,i,s,r){const o=t?t.previousSibling:e.lastChild;if(s&&(s===r||s.nextSibling))for(;e.insertBefore(s.cloneNode(!0),t),!(s===r||!(s=s.nextSibling)););else{Lh.innerHTML=Op(i==="svg"?`<svg>${n}</svg>`:i==="mathml"?`<math>${n}</math>`:n);const a=Lh.content;if(i==="svg"||i==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}e.insertBefore(a,t)}return[o?o.nextSibling:e.firstChild,t?t.previousSibling:e.lastChild]}},Ki="transition",eo="animation",Do=Symbol("_vtc"),Bp={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},Yv=Vt({},ap,Bp),$v=n=>(n.displayName="Transition",n.props=Yv,n),qv=$v((n,{slots:e})=>Hv(Wg,Kv(n),e)),ys=(n,e=[])=>{Ke(n)?n.forEach(t=>t(...e)):n&&n(...e)},Ih=n=>n?Ke(n)?n.some(e=>e.length>1):n.length>1:!1;function Kv(n){const e={};for(const F in n)F in Bp||(e[F]=n[F]);if(n.css===!1)return e;const{name:t="v",type:i,duration:s,enterFromClass:r=`${t}-enter-from`,enterActiveClass:o=`${t}-enter-active`,enterToClass:a=`${t}-enter-to`,appearFromClass:l=r,appearActiveClass:c=o,appearToClass:u=a,leaveFromClass:h=`${t}-leave-from`,leaveActiveClass:f=`${t}-leave-active`,leaveToClass:p=`${t}-leave-to`}=n,g=jv(s),x=g&&g[0],m=g&&g[1],{onBeforeEnter:d,onEnter:_,onEnterCancelled:b,onLeave:v,onLeaveCancelled:I,onBeforeAppear:T=d,onAppear:w=_,onAppearCancelled:U=b}=e,y=(F,k,$,se)=>{F._enterCancelled=se,Ms(F,k?u:a),Ms(F,k?c:o),$&&$()},M=(F,k)=>{F._isLeaving=!1,Ms(F,h),Ms(F,p),Ms(F,f),k&&k()},P=F=>(k,$)=>{const se=F?w:_,Z=()=>y(k,F,$);ys(se,[k,Z]),Uh(()=>{Ms(k,F?l:r),_i(k,F?u:a),Ih(se)||Fh(k,i,x,Z)})};return Vt(e,{onBeforeEnter(F){ys(d,[F]),_i(F,r),_i(F,o)},onBeforeAppear(F){ys(T,[F]),_i(F,l),_i(F,c)},onEnter:P(!1),onAppear:P(!0),onLeave(F,k){F._isLeaving=!0;const $=()=>M(F,k);_i(F,h),F._enterCancelled?(_i(F,f),Bh(F)):(Bh(F),_i(F,f)),Uh(()=>{F._isLeaving&&(Ms(F,h),_i(F,p),Ih(v)||Fh(F,i,m,$))}),ys(v,[F,$])},onEnterCancelled(F){y(F,!1,void 0,!0),ys(b,[F])},onAppearCancelled(F){y(F,!0,void 0,!0),ys(U,[F])},onLeaveCancelled(F){M(F),ys(I,[F])}})}function jv(n){if(n==null)return null;if(dt(n))return[Fl(n.enter),Fl(n.leave)];{const e=Fl(n);return[e,e]}}function Fl(n){return eg(n)}function _i(n,e){e.split(/\s+/).forEach(t=>t&&n.classList.add(t)),(n[Do]||(n[Do]=new Set)).add(e)}function Ms(n,e){e.split(/\s+/).forEach(i=>i&&n.classList.remove(i));const t=n[Do];t&&(t.delete(e),t.size||(n[Do]=void 0))}function Uh(n){requestAnimationFrame(()=>{requestAnimationFrame(n)})}let Zv=0;function Fh(n,e,t,i){const s=n._endId=++Zv,r=()=>{s===n._endId&&i()};if(t!=null)return setTimeout(r,t);const{type:o,timeout:a,propCount:l}=Jv(n,e);if(!o)return i();const c=o+"end";let u=0;const h=()=>{n.removeEventListener(c,f),r()},f=p=>{p.target===n&&++u>=l&&h()};setTimeout(()=>{u<l&&h()},a+1),n.addEventListener(c,f)}function Jv(n,e){const t=window.getComputedStyle(n),i=g=>(t[g]||"").split(", "),s=i(`${Ki}Delay`),r=i(`${Ki}Duration`),o=Nh(s,r),a=i(`${eo}Delay`),l=i(`${eo}Duration`),c=Nh(a,l);let u=null,h=0,f=0;e===Ki?o>0&&(u=Ki,h=o,f=r.length):e===eo?c>0&&(u=eo,h=c,f=l.length):(h=Math.max(o,c),u=h>0?o>c?Ki:eo:null,f=u?u===Ki?r.length:l.length:0);const p=u===Ki&&/\b(?:transform|all)(?:,|$)/.test(i(`${Ki}Property`).toString());return{type:u,timeout:h,propCount:f,hasTransform:p}}function Nh(n,e){for(;n.length<e.length;)n=n.concat(n);return Math.max(...e.map((t,i)=>Oh(t)+Oh(n[i])))}function Oh(n){return n==="auto"?0:Number(n.slice(0,-1).replace(",","."))*1e3}function Bh(n){return(n?n.ownerDocument:document).body.offsetHeight}function Qv(n,e,t){const i=n[Do];i&&(e=(e?[e,...i]:[...i]).join(" ")),e==null?n.removeAttribute("class"):t?n.setAttribute("class",e):n.className=e}const Ya=Symbol("_vod"),kp=Symbol("_vsh"),is={name:"show",beforeMount(n,{value:e},{transition:t}){n[Ya]=n.style.display==="none"?"":n.style.display,t&&e?t.beforeEnter(n):to(n,e)},mounted(n,{value:e},{transition:t}){t&&e&&t.enter(n)},updated(n,{value:e,oldValue:t},{transition:i}){!e!=!t&&(i?e?(i.beforeEnter(n),to(n,!0),i.enter(n)):i.leave(n,()=>{to(n,!1)}):to(n,e))},beforeUnmount(n,{value:e}){to(n,e)}};function to(n,e){n.style.display=e?n[Ya]:"none",n[kp]=!e}const e0=Symbol(""),t0=/(?:^|;)\s*display\s*:/;function n0(n,e,t){const i=n.style,s=Ut(t);let r=!1;if(t&&!s){if(e)if(Ut(e))for(const o of e.split(";")){const a=o.slice(0,o.indexOf(":")).trim();t[a]==null&&Pa(i,a,"")}else for(const o in e)t[o]==null&&Pa(i,o,"");for(const o in t)o==="display"&&(r=!0),Pa(i,o,t[o])}else if(s){if(e!==t){const o=i[e0];o&&(t+=";"+o),i.cssText=t,r=t0.test(t)}}else e&&n.removeAttribute("style");Ya in n&&(n[Ya]=r?i.display:"",n[kp]&&(i.display="none"))}const kh=/\s*!important$/;function Pa(n,e,t){if(Ke(t))t.forEach(i=>Pa(n,e,i));else if(t==null&&(t=""),e.startsWith("--"))n.setProperty(e,t);else{const i=i0(n,e);kh.test(t)?n.setProperty(gs(i),t.replace(kh,""),"important"):n[i]=t}}const zh=["Webkit","Moz","ms"],Nl={};function i0(n,e){const t=Nl[e];if(t)return t;let i=qn(e);if(i!=="filter"&&i in n)return Nl[e]=i;i=Ld(i);for(let s=0;s<zh.length;s++){const r=zh[s]+i;if(r in n)return Nl[e]=r}return e}const Hh="http://www.w3.org/1999/xlink";function Vh(n,e,t,i,s,r=og(e)){i&&e.startsWith("xlink:")?t==null?n.removeAttributeNS(Hh,e.slice(6,e.length)):n.setAttributeNS(Hh,e,t):t==null||r&&!Ud(t)?n.removeAttribute(e):n.setAttribute(e,r?"":Zn(t)?String(t):t)}function Gh(n,e,t,i,s){if(e==="innerHTML"||e==="textContent"){t!=null&&(n[e]=e==="innerHTML"?Op(t):t);return}const r=n.tagName;if(e==="value"&&r!=="PROGRESS"&&!r.includes("-")){const a=r==="OPTION"?n.getAttribute("value")||"":n.value,l=t==null?n.type==="checkbox"?"on":"":String(t);(a!==l||!("_value"in n))&&(n.value=l),t==null&&n.removeAttribute(e),n._value=t;return}let o=!1;if(t===""||t==null){const a=typeof n[e];a==="boolean"?t=Ud(t):t==null&&a==="string"?(t="",o=!0):a==="number"&&(t=0,o=!0)}try{n[e]=t}catch{}o&&n.removeAttribute(s||e)}function os(n,e,t,i){n.addEventListener(e,t,i)}function s0(n,e,t,i){n.removeEventListener(e,t,i)}const Wh=Symbol("_vei");function r0(n,e,t,i,s=null){const r=n[Wh]||(n[Wh]={}),o=r[e];if(i&&o)o.value=i;else{const[a,l]=o0(e);if(i){const c=r[e]=c0(i,s);os(n,a,c,l)}else o&&(s0(n,a,o,l),r[e]=void 0)}}const Xh=/(?:Once|Passive|Capture)$/;function o0(n){let e;if(Xh.test(n)){e={};let i;for(;i=n.match(Xh);)n=n.slice(0,n.length-i[0].length),e[i[0].toLowerCase()]=!0}return[n[2]===":"?n.slice(3):gs(n.slice(2)),e]}let Ol=0;const a0=Promise.resolve(),l0=()=>Ol||(a0.then(()=>Ol=0),Ol=Date.now());function c0(n,e){const t=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=t.attached)return;Qn(u0(i,t.value),e,5,[i])};return t.value=n,t.attached=l0(),t}function u0(n,e){if(Ke(e)){const t=n.stopImmediatePropagation;return n.stopImmediatePropagation=()=>{t.call(n),n._stopped=!0},e.map(i=>s=>!s._stopped&&i&&i(s))}else return e}const Yh=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,h0=(n,e,t,i,s,r)=>{const o=s==="svg";e==="class"?Qv(n,i,o):e==="style"?n0(n,t,i):sl(e)?rl(e)||r0(n,e,t,i,r):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):f0(n,e,i,o))?(Gh(n,e,i),!n.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&Vh(n,e,i,o,r,e!=="value")):n._isVueCE&&(d0(n,e)||n._def.__asyncLoader&&(/[A-Z]/.test(e)||!Ut(i)))?Gh(n,qn(e),i,r,e):(e==="true-value"?n._trueValue=i:e==="false-value"&&(n._falseValue=i),Vh(n,e,i,o))};function f0(n,e,t,i){if(i)return!!(e==="innerHTML"||e==="textContent"||e in n&&Yh(e)&&Qe(t));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&n.tagName==="IFRAME"||e==="form"||e==="list"&&n.tagName==="INPUT"||e==="type"&&n.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const s=n.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return Yh(e)&&Ut(t)?!1:e in n}function d0(n,e){const t=n._def.props;if(!t)return!1;const i=qn(e);return Array.isArray(t)?t.some(s=>qn(s)===i):Object.keys(t).some(s=>qn(s)===i)}const Fr=n=>{const e=n.props["onUpdate:modelValue"]||!1;return Ke(e)?t=>Ca(e,t):e};function p0(n){n.target.composing=!0}function $h(n){const e=n.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}const Ui=Symbol("_assign");function qh(n,e,t){return e&&(n=n.trim()),t&&(n=al(n)),n}const zp={created(n,{modifiers:{lazy:e,trim:t,number:i}},s){n[Ui]=Fr(s);const r=i||s.props&&s.props.type==="number";os(n,e?"change":"input",o=>{o.target.composing||n[Ui](qh(n.value,t,r))}),(t||r)&&os(n,"change",()=>{n.value=qh(n.value,t,r)}),e||(os(n,"compositionstart",p0),os(n,"compositionend",$h),os(n,"change",$h))},mounted(n,{value:e}){n.value=e??""},beforeUpdate(n,{value:e,oldValue:t,modifiers:{lazy:i,trim:s,number:r}},o){if(n[Ui]=Fr(o),n.composing)return;const a=(r||n.type==="number")&&!/^0\d/.test(n.value)?al(n.value):n.value,l=e??"";if(a===l)return;const c=n.getRootNode();(c instanceof Document||c instanceof ShadowRoot)&&c.activeElement===n&&n.type!=="range"&&(i&&e===t||s&&n.value.trim()===l)||(n.value=l)}},ji={deep:!0,created(n,e,t){n[Ui]=Fr(t),os(n,"change",()=>{const i=n._modelValue,s=Lo(n),r=n.checked,o=n[Ui];if(Ke(i)){const a=Uu(i,s),l=a!==-1;if(r&&!l)o(i.concat(s));else if(!r&&l){const c=[...i];c.splice(a,1),o(c)}}else if(Wr(i)){const a=new Set(i);r?a.add(s):a.delete(s),o(a)}else o(Hp(n,r))})},mounted:Kh,beforeUpdate(n,e,t){n[Ui]=Fr(t),Kh(n,e,t)}};function Kh(n,{value:e,oldValue:t},i){n._modelValue=e;let s;if(Ke(e))s=Uu(e,i.props.value)>-1;else if(Wr(e))s=e.has(i.props.value);else{if(e===t)return;s=Xr(e,Hp(n,!0))}n.checked!==s&&(n.checked=s)}const m0={deep:!0,created(n,{value:e,modifiers:{number:t}},i){const s=Wr(e);os(n,"change",()=>{const r=Array.prototype.filter.call(n.options,o=>o.selected).map(o=>t?al(Lo(o)):Lo(o));n[Ui](n.multiple?s?new Set(r):r:r[0]),n._assigning=!0,un(()=>{n._assigning=!1})}),n[Ui]=Fr(i)},mounted(n,{value:e}){jh(n,e)},beforeUpdate(n,e,t){n[Ui]=Fr(t)},updated(n,{value:e}){n._assigning||jh(n,e)}};function jh(n,e){const t=n.multiple,i=Ke(e);if(!(t&&!i&&!Wr(e))){for(let s=0,r=n.options.length;s<r;s++){const o=n.options[s],a=Lo(o);if(t)if(i){const l=typeof a;l==="string"||l==="number"?o.selected=e.some(c=>String(c)===String(a)):o.selected=Uu(e,a)>-1}else o.selected=e.has(a);else if(Xr(Lo(o),e)){n.selectedIndex!==s&&(n.selectedIndex=s);return}}!t&&n.selectedIndex!==-1&&(n.selectedIndex=-1)}}function Lo(n){return"_value"in n?n._value:n.value}function Hp(n,e){const t=e?"_trueValue":"_falseValue";return t in n?n[t]:e}const g0=["ctrl","shift","alt","meta"],v0={stop:n=>n.stopPropagation(),prevent:n=>n.preventDefault(),self:n=>n.target!==n.currentTarget,ctrl:n=>!n.ctrlKey,shift:n=>!n.shiftKey,alt:n=>!n.altKey,meta:n=>!n.metaKey,left:n=>"button"in n&&n.button!==0,middle:n=>"button"in n&&n.button!==1,right:n=>"button"in n&&n.button!==2,exact:(n,e)=>g0.some(t=>n[`${t}Key`]&&!e.includes(t))},Os=(n,e)=>{if(!n)return n;const t=n._withMods||(n._withMods={}),i=e.join(".");return t[i]||(t[i]=(s,...r)=>{for(let o=0;o<e.length;o++){const a=v0[e[o]];if(a&&a(s,e))return}return n(s,...r)})},_0={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},Zh=(n,e)=>{const t=n._withKeys||(n._withKeys={}),i=e.join(".");return t[i]||(t[i]=s=>{if(!("key"in s))return;const r=gs(s.key);if(e.some(o=>o===r||_0[o]===r))return n(s)})},x0=Vt({patchProp:h0},Xv);let Jh;function y0(){return Jh||(Jh=wv(x0))}const M0=(...n)=>{const e=y0().createApp(...n),{mount:t}=e;return e.mount=i=>{const s=b0(i);if(!s)return;const r=e._component;!Qe(r)&&!r.render&&!r.template&&(r.template=s.innerHTML),s.nodeType===1&&(s.textContent="");const o=t(s,!1,S0(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),o},e};function S0(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function b0(n){return Ut(n)?document.querySelector(n):n}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $u="170",Pr={ROTATE:0,DOLLY:1,PAN:2},Mr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},w0=0,Qh=1,E0=2,Vp=1,T0=2,Ei=3,zi=0,bn=1,Wn=2,hs=0,Dr=1,ef=2,tf=3,nf=4,A0=5,Fs=100,C0=101,R0=102,P0=103,D0=104,L0=200,I0=201,U0=202,F0=203,Oc=204,Bc=205,N0=206,O0=207,B0=208,k0=209,z0=210,H0=211,V0=212,G0=213,W0=214,kc=0,zc=1,Hc=2,Nr=3,Vc=4,Gc=5,Wc=6,Xc=7,Gp=0,X0=1,Y0=2,fs=0,$0=1,q0=2,K0=3,j0=4,Z0=5,J0=6,Q0=7,Wp=300,Or=301,Br=302,Yc=303,$c=304,_l=306,qc=1e3,Bs=1001,Kc=1002,jn=1003,e_=1004,qo=1005,qt=1006,Bl=1007,ls=1008,Hi=1009,Xp=1010,Yp=1011,Io=1012,qu=1013,Gs=1014,Di=1015,Bo=1016,Ku=1017,ju=1018,kr=1020,$p=35902,qp=1021,Kp=1022,Yn=1023,jp=1024,Zp=1025,Lr=1026,zr=1027,Jp=1028,Zu=1029,Qp=1030,Ju=1031,Qu=1033,Da=33776,La=33777,Ia=33778,Ua=33779,jc=35840,Zc=35841,Jc=35842,Qc=35843,eu=36196,tu=37492,nu=37496,iu=37808,su=37809,ru=37810,ou=37811,au=37812,lu=37813,cu=37814,uu=37815,hu=37816,fu=37817,du=37818,pu=37819,mu=37820,gu=37821,Fa=36492,vu=36494,_u=36495,em=36283,xu=36284,yu=36285,Mu=36286,t_=3200,n_=3201,i_=0,s_=1,as="",Yt="srgb",Yr="srgb-linear",xl="linear",gt="srgb",ir=7680,sf=519,r_=512,o_=513,a_=514,tm=515,l_=516,c_=517,u_=518,h_=519,rf=35044,of="300 es",Li=2e3,$a=2001;class $s{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let af=1234567;const Mo=Math.PI/180,Uo=180/Math.PI;function $r(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]).toLowerCase()}function on(n,e,t){return Math.max(e,Math.min(t,n))}function eh(n,e){return(n%e+e)%e}function f_(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function d_(n,e,t){return n!==e?(t-n)/(e-n):0}function So(n,e,t){return(1-t)*n+t*e}function p_(n,e,t,i){return So(n,e,1-Math.exp(-t*i))}function m_(n,e=1){return e-Math.abs(eh(n,e*2)-e)}function g_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function v_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function __(n,e){return n+Math.floor(Math.random()*(e-n+1))}function x_(n,e){return n+Math.random()*(e-n)}function y_(n){return n*(.5-Math.random())}function M_(n){n!==void 0&&(af=n);let e=af+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function S_(n){return n*Mo}function b_(n){return n*Uo}function w_(n){return(n&n-1)===0&&n!==0}function E_(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function T_(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function A_(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),f=o((e-i)/2),p=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*h,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function dn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Su={DEG2RAD:Mo,RAD2DEG:Uo,generateUUID:$r,clamp:on,euclideanModulo:eh,mapLinear:f_,inverseLerp:d_,lerp:So,damp:p_,pingpong:m_,smoothstep:g_,smootherstep:v_,randInt:__,randFloat:x_,randFloatSpread:y_,seededRandom:M_,degToRad:S_,radToDeg:b_,isPowerOfTwo:w_,ceilPowerOfTwo:E_,floorPowerOfTwo:T_,setQuaternionFromProperEuler:A_,normalize:dn,denormalize:yr};class it{constructor(e=0,t=0){it.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(on(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class tt{constructor(e,t,i,s,r,o,a,l,c){tt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],p=i[5],g=i[8],x=s[0],m=s[3],d=s[6],_=s[1],b=s[4],v=s[7],I=s[2],T=s[5],w=s[8];return r[0]=o*x+a*_+l*I,r[3]=o*m+a*b+l*T,r[6]=o*d+a*v+l*w,r[1]=c*x+u*_+h*I,r[4]=c*m+u*b+h*T,r[7]=c*d+u*v+h*w,r[2]=f*x+p*_+g*I,r[5]=f*m+p*b+g*T,r[8]=f*d+p*v+g*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,p=c*r-o*l,g=t*h+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=h*x,e[1]=(s*c-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(kl.makeScale(e,t)),this}rotate(e){return this.premultiply(kl.makeRotation(-e)),this}translate(e,t){return this.premultiply(kl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const kl=new tt;function nm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function qa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function C_(){const n=qa("canvas");return n.style.display="block",n}const lf={};function ho(n){n in lf||(lf[n]=!0,console.warn(n))}function R_(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function P_(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function D_(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const at={enabled:!0,workingColorSpace:Yr,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===gt&&(n.r=Fi(n.r),n.g=Fi(n.g),n.b=Fi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===gt&&(n.r=Ir(n.r),n.g=Ir(n.g),n.b=Ir(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===as?xl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const cf=[.64,.33,.3,.6,.15,.06],uf=[.2126,.7152,.0722],hf=[.3127,.329],ff=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),df=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);at.define({[Yr]:{primaries:cf,whitePoint:hf,transfer:xl,toXYZ:ff,fromXYZ:df,luminanceCoefficients:uf,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:cf,whitePoint:hf,transfer:gt,toXYZ:ff,fromXYZ:df,luminanceCoefficients:uf,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}});let sr;class L_{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{sr===void 0&&(sr=qa("canvas")),sr.width=e.width,sr.height=e.height;const i=sr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=sr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=qa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Fi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Fi(t[i]/255)*255):t[i]=Fi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let I_=0;class im{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:I_++}),this.uuid=$r(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zl(s[o].image)):r.push(zl(s[o]))}else r=zl(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function zl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?L_.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let U_=0;class vn extends $s{constructor(e=vn.DEFAULT_IMAGE,t=vn.DEFAULT_MAPPING,i=Bs,s=Bs,r=qt,o=ls,a=Yn,l=Hi,c=vn.DEFAULT_ANISOTROPY,u=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:U_++}),this.uuid=$r(),this.name="",this.source=new im(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qc:e.x=e.x-Math.floor(e.x);break;case Bs:e.x=e.x<0?0:1;break;case Kc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qc:e.y=e.y-Math.floor(e.y);break;case Bs:e.y=e.y<0?0:1;break;case Kc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Wp;vn.DEFAULT_ANISOTROPY=1;class Lt{constructor(e=0,t=0,i=0,s=1){Lt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,v=(p+1)/2,I=(d+1)/2,T=(u+f)/4,w=(h+x)/4,U=(g+m)/4;return b>v&&b>I?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=T/i,r=w/i):v>I?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=T/s,r=U/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=w/r,s=U/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(h-x)/_,this.z=(f-u)/_,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class F_ extends $s{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new vn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new im(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ws extends F_{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class sm extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=jn,this.minFilter=jn,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class N_ extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=jn,this.minFilter=jn,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pi{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3];const f=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==f||c!==p||u!==g){let m=1-a;const d=l*f+c*p+u*g+h*x,_=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){const I=Math.sqrt(b),T=Math.atan2(I,d*_);m=Math.sin(m*T)/I,a=Math.sin(a*T)/I}const v=a*_;if(l=l*m+f*v,c=c*m+p*v,u=u*m+g*v,h=h*m+x*v,m===1-a){const I=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=I,c*=I,u*=I,h*=I}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*p-c*f,e[t+1]=l*g+u*f+c*h-a*p,e[t+2]=c*g+u*p+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"YZX":this._x=f*u*h+c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h-f*p*g;break;case"XZY":this._x=f*u*h-c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(on(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ie{constructor(e=0,t=0,i=0){ie.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Hl.copy(this).projectOnVector(e),this.sub(Hl)}reflect(e){return this.sub(Hl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(on(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Hl=new ie,pf=new pi;class ko{constructor(e=new ie(1/0,1/0,1/0),t=new ie(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zn):zn.fromBufferAttribute(r,o),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ko.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ko.copy(i.boundingBox)),Ko.applyMatrix4(e.matrixWorld),this.union(Ko)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(no),jo.subVectors(this.max,no),rr.subVectors(e.a,no),or.subVectors(e.b,no),ar.subVectors(e.c,no),Zi.subVectors(or,rr),Ji.subVectors(ar,or),Ss.subVectors(rr,ar);let t=[0,-Zi.z,Zi.y,0,-Ji.z,Ji.y,0,-Ss.z,Ss.y,Zi.z,0,-Zi.x,Ji.z,0,-Ji.x,Ss.z,0,-Ss.x,-Zi.y,Zi.x,0,-Ji.y,Ji.x,0,-Ss.y,Ss.x,0];return!Vl(t,rr,or,ar,jo)||(t=[1,0,0,0,1,0,0,0,1],!Vl(t,rr,or,ar,jo))?!1:(Zo.crossVectors(Zi,Ji),t=[Zo.x,Zo.y,Zo.z],Vl(t,rr,or,ar,jo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const xi=[new ie,new ie,new ie,new ie,new ie,new ie,new ie,new ie],zn=new ie,Ko=new ko,rr=new ie,or=new ie,ar=new ie,Zi=new ie,Ji=new ie,Ss=new ie,no=new ie,jo=new ie,Zo=new ie,bs=new ie;function Vl(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){bs.fromArray(n,r);const a=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),l=e.dot(bs),c=t.dot(bs),u=i.dot(bs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const O_=new ko,io=new ie,Gl=new ie;class yl{constructor(e=new ie,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):O_.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;io.subVectors(e,this.center);const t=io.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(io,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(io.copy(e.center).add(Gl)),this.expandByPoint(io.copy(e.center).sub(Gl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const yi=new ie,Wl=new ie,Jo=new ie,Qi=new ie,Xl=new ie,Qo=new ie,Yl=new ie;class Ml{constructor(e=new ie,t=new ie(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Wl.copy(e).add(t).multiplyScalar(.5),Jo.copy(t).sub(e).normalize(),Qi.copy(this.origin).sub(Wl);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Jo),a=Qi.dot(this.direction),l=-Qi.dot(Jo),c=Qi.lengthSq(),u=Math.abs(1-o*o);let h,f,p,g;if(u>0)if(h=o*l-a,f=o*a-l,g=r*u,h>=0)if(f>=-g)if(f<=g){const x=1/u;h*=x,f*=x,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Wl).addScaledVector(Jo,f),p}intersectSphere(e,t){yi.subVectors(e.center,this.origin);const i=yi.dot(this.direction),s=yi.dot(yi)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,i,s,r){Xl.subVectors(t,e),Qo.subVectors(i,e),Yl.crossVectors(Xl,Qo);let o=this.direction.dot(Yl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qi.subVectors(this.origin,e);const l=a*this.direction.dot(Qo.crossVectors(Qi,Qo));if(l<0)return null;const c=a*this.direction.dot(Xl.cross(Qi));if(c<0||l+c>o)return null;const u=-a*Qi.dot(Yl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Rt{constructor(e,t,i,s,r,o,a,l,c,u,h,f,p,g,x,m){Rt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,f,p,g,x,m)}set(e,t,i,s,r,o,a,l,c,u,h,f,p,g,x,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Rt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/lr.setFromMatrixColumn(e,0).length(),r=1/lr.setFromMatrixColumn(e,1).length(),o=1/lr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=o*u,p=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,p=l*h,g=c*u,x=c*h;t[0]=f+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,p=l*h,g=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,p=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-p,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=g*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*h+g,t[10]=f-x*h}else if(e.order==="XZY"){const f=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(B_,e,k_)}lookAt(e,t,i){const s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),es.crossVectors(i,Tn),es.lengthSq()===0&&(Math.abs(i.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),es.crossVectors(i,Tn)),es.normalize(),ea.crossVectors(Tn,es),s[0]=es.x,s[4]=ea.x,s[8]=Tn.x,s[1]=es.y,s[5]=ea.y,s[9]=Tn.y,s[2]=es.z,s[6]=ea.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],p=i[13],g=i[2],x=i[6],m=i[10],d=i[14],_=i[3],b=i[7],v=i[11],I=i[15],T=s[0],w=s[4],U=s[8],y=s[12],M=s[1],P=s[5],F=s[9],k=s[13],$=s[2],se=s[6],Z=s[10],J=s[14],V=s[3],he=s[7],B=s[11],W=s[15];return r[0]=o*T+a*M+l*$+c*V,r[4]=o*w+a*P+l*se+c*he,r[8]=o*U+a*F+l*Z+c*B,r[12]=o*y+a*k+l*J+c*W,r[1]=u*T+h*M+f*$+p*V,r[5]=u*w+h*P+f*se+p*he,r[9]=u*U+h*F+f*Z+p*B,r[13]=u*y+h*k+f*J+p*W,r[2]=g*T+x*M+m*$+d*V,r[6]=g*w+x*P+m*se+d*he,r[10]=g*U+x*F+m*Z+d*B,r[14]=g*y+x*k+m*J+d*W,r[3]=_*T+b*M+v*$+I*V,r[7]=_*w+b*P+v*se+I*he,r[11]=_*U+b*F+v*Z+I*B,r[15]=_*y+b*k+v*J+I*W,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+r*l*h-s*c*h-r*a*f+i*c*f+s*a*p-i*l*p)+x*(+t*l*p-t*c*f+r*o*f-s*o*p+s*c*u-r*l*u)+m*(+t*c*h-t*a*p-r*o*h+i*o*p+r*a*u-i*c*u)+d*(-s*a*u-t*l*h+t*a*f+s*o*h-i*o*f+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],_=h*m*c-x*f*c+x*l*p-a*m*p-h*l*d+a*f*d,b=g*f*c-u*m*c-g*l*p+o*m*p+u*l*d-o*f*d,v=u*x*c-g*h*c+g*a*p-o*x*p-u*a*d+o*h*d,I=g*h*l-u*x*l-g*a*f+o*x*f+u*a*m-o*h*m,T=t*_+i*b+s*v+r*I;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/T;return e[0]=_*w,e[1]=(x*f*r-h*m*r-x*s*p+i*m*p+h*s*d-i*f*d)*w,e[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*d+i*l*d)*w,e[3]=(h*l*r-a*f*r-h*s*c+i*f*c+a*s*p-i*l*p)*w,e[4]=b*w,e[5]=(u*m*r-g*f*r+g*s*p-t*m*p-u*s*d+t*f*d)*w,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*d-t*l*d)*w,e[7]=(o*f*r-u*l*r+u*s*c-t*f*c-o*s*p+t*l*p)*w,e[8]=v*w,e[9]=(g*h*r-u*x*r-g*i*p+t*x*p+u*i*d-t*h*d)*w,e[10]=(o*x*r-g*a*r+g*i*c-t*x*c-o*i*d+t*a*d)*w,e[11]=(u*a*r-o*h*r-u*i*c+t*h*c+o*i*p-t*a*p)*w,e[12]=I*w,e[13]=(u*x*s-g*h*s+g*i*f-t*x*f-u*i*m+t*h*m)*w,e[14]=(g*a*s-o*x*s-g*i*l+t*x*l+o*i*m-t*a*m)*w,e[15]=(o*h*s-u*a*s+u*i*l-t*h*l-o*i*f+t*a*f)*w,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,p=r*u,g=r*h,x=o*u,m=o*h,d=a*h,_=l*c,b=l*u,v=l*h,I=i.x,T=i.y,w=i.z;return s[0]=(1-(x+d))*I,s[1]=(p+v)*I,s[2]=(g-b)*I,s[3]=0,s[4]=(p-v)*T,s[5]=(1-(f+d))*T,s[6]=(m+_)*T,s[7]=0,s[8]=(g+b)*w,s[9]=(m-_)*w,s[10]=(1-(f+x))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=lr.set(s[0],s[1],s[2]).length();const o=lr.set(s[4],s[5],s[6]).length(),a=lr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Hn.copy(this);const c=1/r,u=1/o,h=1/a;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=u,Hn.elements[5]*=u,Hn.elements[6]*=u,Hn.elements[8]*=h,Hn.elements[9]*=h,Hn.elements[10]*=h,t.setFromRotationMatrix(Hn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Li){const l=this.elements,c=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s);let p,g;if(a===Li)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===$a)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Li){const l=this.elements,c=1/(t-e),u=1/(i-s),h=1/(o-r),f=(t+e)*c,p=(i+s)*u;let g,x;if(a===Li)g=(o+r)*h,x=-2*h;else if(a===$a)g=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const lr=new ie,Hn=new Rt,B_=new ie(0,0,0),k_=new ie(1,1,1),es=new ie,ea=new ie,Tn=new ie,mf=new Rt,gf=new pi;class Vi{constructor(e=0,t=0,i=0,s=Vi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(on(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-on(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(on(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-on(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(on(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-on(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return mf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gf.setFromEuler(this),this.setFromQuaternion(gf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vi.DEFAULT_ORDER="XYZ";class th{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let z_=0;const vf=new ie,cr=new pi,Mi=new Rt,ta=new ie,so=new ie,H_=new ie,V_=new pi,_f=new ie(1,0,0),xf=new ie(0,1,0),yf=new ie(0,0,1),Mf={type:"added"},G_={type:"removed"},ur={type:"childadded",child:null},$l={type:"childremoved",child:null};class wn extends $s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:z_++}),this.uuid=$r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wn.DEFAULT_UP.clone();const e=new ie,t=new Vi,i=new pi,s=new ie(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Rt},normalMatrix:{value:new tt}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=wn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new th,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cr.setFromAxisAngle(e,t),this.quaternion.multiply(cr),this}rotateOnWorldAxis(e,t){return cr.setFromAxisAngle(e,t),this.quaternion.premultiply(cr),this}rotateX(e){return this.rotateOnAxis(_f,e)}rotateY(e){return this.rotateOnAxis(xf,e)}rotateZ(e){return this.rotateOnAxis(yf,e)}translateOnAxis(e,t){return vf.copy(e).applyQuaternion(this.quaternion),this.position.add(vf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_f,e)}translateY(e){return this.translateOnAxis(xf,e)}translateZ(e){return this.translateOnAxis(yf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ta.copy(e):ta.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(so,ta,this.up):Mi.lookAt(ta,so,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),cr.setFromRotationMatrix(Mi),this.quaternion.premultiply(cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mf),ur.child=e,this.dispatchEvent(ur),ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(G_),$l.child=e,this.dispatchEvent($l),$l.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mf),ur.child=e,this.dispatchEvent(ur),ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,e,H_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,V_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}wn.DEFAULT_UP=new ie(0,1,0);wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Vn=new ie,Si=new ie,ql=new ie,bi=new ie,hr=new ie,fr=new ie,Sf=new ie,Kl=new ie,jl=new ie,Zl=new ie,Jl=new Lt,Ql=new Lt,ec=new Lt;class Xn{constructor(e=new ie,t=new ie,i=new ie){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Vn.subVectors(e,t),s.cross(Vn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Vn.subVectors(s,t),Si.subVectors(i,t),ql.subVectors(e,t);const o=Vn.dot(Vn),a=Vn.dot(Si),l=Vn.dot(ql),c=Si.dot(Si),u=Si.dot(ql),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,p=(c*l-a*u)*f,g=(o*u-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(o,bi.y),l.addScaledVector(a,bi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Jl.setScalar(0),Ql.setScalar(0),ec.setScalar(0),Jl.fromBufferAttribute(e,t),Ql.fromBufferAttribute(e,i),ec.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Jl,r.x),o.addScaledVector(Ql,r.y),o.addScaledVector(ec,r.z),o}static isFrontFacing(e,t,i,s){return Vn.subVectors(i,t),Si.subVectors(e,t),Vn.cross(Si).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Vn.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Xn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Xn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Xn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Xn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Xn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;hr.subVectors(s,i),fr.subVectors(r,i),Kl.subVectors(e,i);const l=hr.dot(Kl),c=fr.dot(Kl);if(l<=0&&c<=0)return t.copy(i);jl.subVectors(e,s);const u=hr.dot(jl),h=fr.dot(jl);if(u>=0&&h<=u)return t.copy(s);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(hr,o);Zl.subVectors(e,r);const p=hr.dot(Zl),g=fr.dot(Zl);if(g>=0&&p<=g)return t.copy(r);const x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(fr,a);const m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return Sf.subVectors(r,s),a=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(Sf,a);const d=1/(m+x+f);return o=x*d,a=f*d,t.copy(i).addScaledVector(hr,o).addScaledVector(fr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const rm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},na={h:0,s:0,l:0};function tc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ct{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=at.workingColorSpace){if(e=eh(e,1),t=on(t,0,1),i=on(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=tc(o,r,e+1/3),this.g=tc(o,r,e),this.b=tc(o,r,e-1/3)}return at.toWorkingColorSpace(this,s),this}setStyle(e,t=Yt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){const i=rm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return at.fromWorkingColorSpace(en.copy(this),e),Math.round(on(en.r*255,0,255))*65536+Math.round(on(en.g*255,0,255))*256+Math.round(on(en.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.fromWorkingColorSpace(en.copy(this),t);const i=en.r,s=en.g,r=en.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.fromWorkingColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=Yt){at.fromWorkingColorSpace(en.copy(this),e);const t=en.r,i=en.g,s=en.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ts),this.setHSL(ts.h+e,ts.s+t,ts.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ts),e.getHSL(na);const i=So(ts.h,na.h,t),s=So(ts.s,na.s,t),r=So(ts.l,na.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new ct;ct.NAMES=rm;let W_=0;class zo extends $s{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:W_++}),this.uuid=$r(),this.name="",this.blending=Dr,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oc,this.blendDst=Bc,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ir,this.stencilZFail=ir,this.stencilZPass=ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Dr&&(i.blending=this.blending),this.side!==zi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Oc&&(i.blendSrc=this.blendSrc),this.blendDst!==Bc&&(i.blendDst=this.blendDst),this.blendEquation!==Fs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Nr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ir&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ir&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ir&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Xs extends zo{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=Gp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ft=new ie,ia=new it;class mi{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=rf,this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ia.fromBufferAttribute(this,t),ia.applyMatrix3(e),this.setXY(t,ia.x,ia.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=yr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=dn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yr(t,this.array)),t}setX(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yr(t,this.array)),t}setY(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yr(t,this.array)),t}setW(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array),s=dn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array),s=dn(s,this.array),r=dn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rf&&(e.usage=this.usage),e}}class om extends mi{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class am extends mi{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ni extends mi{constructor(e,t,i){super(new Float32Array(e),t,i)}}let X_=0;const In=new Rt,nc=new wn,dr=new ie,An=new ko,ro=new ko,Xt=new ie;class Xi extends $s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:X_++}),this.uuid=$r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nm(e)?am:om)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new tt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,i){return In.makeTranslation(e,t,i),this.applyMatrix4(In),this}scale(e,t,i){return In.makeScale(e,t,i),this.applyMatrix4(In),this}lookAt(e){return nc.lookAt(e),nc.updateMatrix(),this.applyMatrix4(nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ni(i,3))}else{for(let i=0,s=t.count;i<s;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ko);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ie(-1/0,-1/0,-1/0),new ie(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ie,1/0);return}if(e){const i=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];ro.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(An.min,ro.min),An.expandByPoint(Xt),Xt.addVectors(An.max,ro.max),An.expandByPoint(Xt)):(An.expandByPoint(ro.min),An.expandByPoint(ro.max))}An.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Xt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Xt.fromBufferAttribute(a,c),l&&(dr.fromBufferAttribute(e,c),Xt.add(dr)),s=Math.max(s,i.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mi(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let U=0;U<i.count;U++)a[U]=new ie,l[U]=new ie;const c=new ie,u=new ie,h=new ie,f=new it,p=new it,g=new it,x=new ie,m=new ie;function d(U,y,M){c.fromBufferAttribute(i,U),u.fromBufferAttribute(i,y),h.fromBufferAttribute(i,M),f.fromBufferAttribute(r,U),p.fromBufferAttribute(r,y),g.fromBufferAttribute(r,M),u.sub(c),h.sub(c),p.sub(f),g.sub(f);const P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(P),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(P),a[U].add(x),a[y].add(x),a[M].add(x),l[U].add(m),l[y].add(m),l[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let U=0,y=_.length;U<y;++U){const M=_[U],P=M.start,F=M.count;for(let k=P,$=P+F;k<$;k+=3)d(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const b=new ie,v=new ie,I=new ie,T=new ie;function w(U){I.fromBufferAttribute(s,U),T.copy(I);const y=a[U];b.copy(y),b.sub(I.multiplyScalar(I.dot(y))).normalize(),v.crossVectors(T,y);const P=v.dot(l[U])<0?-1:1;o.setXYZW(U,b.x,b.y,b.z,P)}for(let U=0,y=_.length;U<y;++U){const M=_[U],P=M.start,F=M.count;for(let k=P,$=P+F;k<$;k+=3)w(e.getX(k+0)),w(e.getX(k+1)),w(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new mi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const s=new ie,r=new ie,o=new ie,a=new ie,l=new ie,c=new ie,u=new ie,h=new ie;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*u;for(let d=0;d<u;d++)f[g++]=c[p++]}return new mi(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Xi,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,i);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],p=e(f,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bf=new Rt,ws=new Ml,sa=new yl,wf=new ie,ra=new ie,oa=new ie,aa=new ie,ic=new ie,la=new ie,Ef=new ie,ca=new ie;class Ct extends wn{constructor(e=new Xi,t=new Xs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){la.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(ic.fromBufferAttribute(h,e),o?la.addScaledVector(ic,u):la.addScaledVector(ic.sub(t),u))}t.add(la)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sa.copy(i.boundingSphere),sa.applyMatrix4(r),ws.copy(e.ray).recast(e.near),!(sa.containsPoint(ws.origin)===!1&&(ws.intersectSphere(sa,wf)===null||ws.origin.distanceToSquared(wf)>(e.far-e.near)**2))&&(bf.copy(r).invert(),ws.copy(e.ray).applyMatrix4(bf),!(i.boundingBox!==null&&ws.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],d=o[m.materialIndex],_=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,I=b;v<I;v+=3){const T=a.getX(v),w=a.getX(v+1),U=a.getX(v+2);s=ua(this,d,e,i,c,u,h,T,w,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){const _=a.getX(m),b=a.getX(m+1),v=a.getX(m+2);s=ua(this,o,e,i,c,u,h,_,b,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],d=o[m.materialIndex],_=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,I=b;v<I;v+=3){const T=v,w=v+1,U=v+2;s=ua(this,d,e,i,c,u,h,T,w,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){const _=m,b=m+1,v=m+2;s=ua(this,o,e,i,c,u,h,_,b,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Y_(n,e,t,i,s,r,o,a){let l;if(e.side===bn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===zi,a),l===null)return null;ca.copy(a),ca.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ca);return c<t.near||c>t.far?null:{distance:c,point:ca.clone(),object:n}}function ua(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,ra),n.getVertexPosition(l,oa),n.getVertexPosition(c,aa);const u=Y_(n,e,t,i,ra,oa,aa,Ef);if(u){const h=new ie;Xn.getBarycoord(Ef,ra,oa,aa,h),s&&(u.uv=Xn.getInterpolatedAttribute(s,a,l,c,h,new it)),r&&(u.uv1=Xn.getInterpolatedAttribute(r,a,l,c,h,new it)),o&&(u.normal=Xn.getInterpolatedAttribute(o,a,l,c,h,new ie),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new ie,materialIndex:0};Xn.getNormal(ra,oa,aa,f.normal),u.face=f,u.barycoord=h}return u}class Ho extends Xi{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,p=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ni(c,3)),this.setAttribute("normal",new Ni(u,3)),this.setAttribute("uv",new Ni(h,2));function g(x,m,d,_,b,v,I,T,w,U,y){const M=v/w,P=I/U,F=v/2,k=I/2,$=T/2,se=w+1,Z=U+1;let J=0,V=0;const he=new ie;for(let B=0;B<Z;B++){const W=B*P-k;for(let X=0;X<se;X++){const pe=X*M-F;he[x]=pe*_,he[m]=W*b,he[d]=$,c.push(he.x,he.y,he.z),he[x]=0,he[m]=0,he[d]=T>0?1:-1,u.push(he.x,he.y,he.z),h.push(X/w),h.push(1-B/U),J+=1}}for(let B=0;B<U;B++)for(let W=0;W<w;W++){const X=f+W+se*B,pe=f+W+se*(B+1),oe=f+(W+1)+se*(B+1),Se=f+(W+1)+se*B;l.push(X,pe,Se),l.push(pe,oe,Se),V+=6}a.addGroup(p,V,y),p+=V,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ho(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Hr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function pn(n){const e={};for(let t=0;t<n.length;t++){const i=Hr(n[t]);for(const s in i)e[s]=i[s]}return e}function $_(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function lm(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const q_={clone:Hr,merge:pn};var K_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,j_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Nn extends zo{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=K_,this.fragmentShader=j_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hr(e.uniforms),this.uniformsGroups=$_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class cm extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=Li}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ns=new ie,Tf=new it,Af=new it;class Un extends cm{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Uo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Mo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Uo*2*Math.atan(Math.tan(Mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,Tf,Af),t.subVectors(Af,Tf)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Mo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const pr=-90,mr=1;class Z_ extends wn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Un(pr,mr,e,t);s.layers=this.layers,this.add(s);const r=new Un(pr,mr,e,t);r.layers=this.layers,this.add(r);const o=new Un(pr,mr,e,t);o.layers=this.layers,this.add(o);const a=new Un(pr,mr,e,t);a.layers=this.layers,this.add(a);const l=new Un(pr,mr,e,t);l.layers=this.layers,this.add(l);const c=new Un(pr,mr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Li)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$a)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class um extends vn{constructor(e,t,i,s,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Or,super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class J_ extends Ws{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new um(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:qt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ho(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:Hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:hs});r.uniforms.tEquirect.value=t;const o=new Ct(s,r),a=t.minFilter;return t.minFilter===ls&&(t.minFilter=qt),new Z_(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}const sc=new ie,Q_=new ie,ex=new tt;class Gn{constructor(e=new ie(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=sc.subVectors(i,t).cross(Q_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(sc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||ex.getNormalMatrix(e),s=this.coplanarPoint(sc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Es=new yl,ha=new ie;class hm{constructor(e=new Gn,t=new Gn,i=new Gn,s=new Gn,r=new Gn,o=new Gn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Li){const i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],f=s[7],p=s[8],g=s[9],x=s[10],m=s[11],d=s[12],_=s[13],b=s[14],v=s[15];if(i[0].setComponents(l-r,f-c,m-p,v-d).normalize(),i[1].setComponents(l+r,f+c,m+p,v+d).normalize(),i[2].setComponents(l+o,f+u,m+g,v+_).normalize(),i[3].setComponents(l-o,f-u,m-g,v-_).normalize(),i[4].setComponents(l-a,f-h,m-x,v-b).normalize(),t===Li)i[5].setComponents(l+a,f+h,m+x,v+b).normalize();else if(t===$a)i[5].setComponents(a,h,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(e){return Es.center.set(0,0,0),Es.radius=.7071067811865476,Es.applyMatrix4(e.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(ha.x=s.normal.x>0?e.max.x:e.min.x,ha.y=s.normal.y>0?e.max.y:e.min.y,ha.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ha)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function fm(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function tx(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){const g=h[f],x=h[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){const x=h[p];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class It extends Xi{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,p=[],g=[],x=[],m=[];for(let d=0;d<u;d++){const _=d*f-o;for(let b=0;b<c;b++){const v=b*h-r;g.push(v,-_,0),x.push(0,0,1),m.push(b/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<a;_++){const b=_+c*d,v=_+c*(d+1),I=_+1+c*(d+1),T=_+1+c*d;p.push(b,v,T),p.push(v,I,T)}this.setIndex(p),this.setAttribute("position",new Ni(g,3)),this.setAttribute("normal",new Ni(x,3)),this.setAttribute("uv",new Ni(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new It(e.width,e.height,e.widthSegments,e.heightSegments)}}var nx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ix=`#ifdef USE_ALPHAHASH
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
#endif`,sx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ox=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ax=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lx=`#ifdef USE_AOMAP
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
#endif`,cx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ux=`#ifdef USE_BATCHING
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
#endif`,hx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,px=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mx=`#ifdef USE_IRIDESCENCE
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
#endif`,gx=`#ifdef USE_BUMPMAP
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
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ex=`#define PI 3.141592653589793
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
} // validated`,Tx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ax=`vec3 transformedNormal = objectNormal;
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
#endif`,Cx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Px=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ix=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nx=`#ifdef USE_ENVMAP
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
#endif`,Ox=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bx=`#ifdef USE_ENVMAP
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
#endif`,kx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gx=`#ifdef USE_GRADIENTMAP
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
}`,Wx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$x=`uniform bool receiveShadow;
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
#endif`,qx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qx=`PhysicalMaterial material;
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
#endif`,ey=`struct PhysicalMaterial {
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
}`,ty=`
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
#endif`,ny=`#if defined( RE_IndirectDiffuse )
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
#endif`,iy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ry=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ay=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ly=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hy=`#if defined( USE_POINTS_UV )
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
#endif`,fy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,py=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,my=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vy=`#ifdef USE_MORPHTARGETS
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
#endif`,_y=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,My=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,by=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wy=`#ifdef USE_NORMALMAP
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
#endif`,Ey=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ty=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ay=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ry=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Py=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ly=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Iy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ny=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Oy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,By=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ky=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zy=`float getShadowMask() {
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
}`,Hy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vy=`#ifdef USE_SKINNING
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
#endif`,Gy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wy=`#ifdef USE_SKINNING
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
#endif`,Xy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$y=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ky=`#ifdef USE_TRANSMISSION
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
#endif`,jy=`#ifdef USE_TRANSMISSION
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
#endif`,Zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nM=`uniform sampler2D t2D;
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
}`,iM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aM=`#include <common>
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
}`,lM=`#if DEPTH_PACKING == 3200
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
}`,cM=`#define DISTANCE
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
}`,uM=`#define DISTANCE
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
}`,hM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dM=`uniform float scale;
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
}`,pM=`uniform vec3 diffuse;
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
}`,mM=`#include <common>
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
}`,gM=`uniform vec3 diffuse;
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
}`,vM=`#define LAMBERT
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
}`,_M=`#define LAMBERT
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
}`,xM=`#define MATCAP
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
}`,yM=`#define MATCAP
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
}`,MM=`#define NORMAL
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
}`,SM=`#define NORMAL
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
}`,bM=`#define PHONG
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
}`,wM=`#define PHONG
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
}`,EM=`#define STANDARD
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
}`,TM=`#define STANDARD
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
}`,AM=`#define TOON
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
}`,CM=`#define TOON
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
}`,RM=`uniform float size;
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
}`,PM=`uniform vec3 diffuse;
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
}`,DM=`#include <common>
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
}`,LM=`uniform vec3 color;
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
}`,IM=`uniform float rotation;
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
}`,UM=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:nx,alphahash_pars_fragment:ix,alphamap_fragment:sx,alphamap_pars_fragment:rx,alphatest_fragment:ox,alphatest_pars_fragment:ax,aomap_fragment:lx,aomap_pars_fragment:cx,batching_pars_vertex:ux,batching_vertex:hx,begin_vertex:fx,beginnormal_vertex:dx,bsdfs:px,iridescence_fragment:mx,bumpmap_pars_fragment:gx,clipping_planes_fragment:vx,clipping_planes_pars_fragment:_x,clipping_planes_pars_vertex:xx,clipping_planes_vertex:yx,color_fragment:Mx,color_pars_fragment:Sx,color_pars_vertex:bx,color_vertex:wx,common:Ex,cube_uv_reflection_fragment:Tx,defaultnormal_vertex:Ax,displacementmap_pars_vertex:Cx,displacementmap_vertex:Rx,emissivemap_fragment:Px,emissivemap_pars_fragment:Dx,colorspace_fragment:Lx,colorspace_pars_fragment:Ix,envmap_fragment:Ux,envmap_common_pars_fragment:Fx,envmap_pars_fragment:Nx,envmap_pars_vertex:Ox,envmap_physical_pars_fragment:qx,envmap_vertex:Bx,fog_vertex:kx,fog_pars_vertex:zx,fog_fragment:Hx,fog_pars_fragment:Vx,gradientmap_pars_fragment:Gx,lightmap_pars_fragment:Wx,lights_lambert_fragment:Xx,lights_lambert_pars_fragment:Yx,lights_pars_begin:$x,lights_toon_fragment:Kx,lights_toon_pars_fragment:jx,lights_phong_fragment:Zx,lights_phong_pars_fragment:Jx,lights_physical_fragment:Qx,lights_physical_pars_fragment:ey,lights_fragment_begin:ty,lights_fragment_maps:ny,lights_fragment_end:iy,logdepthbuf_fragment:sy,logdepthbuf_pars_fragment:ry,logdepthbuf_pars_vertex:oy,logdepthbuf_vertex:ay,map_fragment:ly,map_pars_fragment:cy,map_particle_fragment:uy,map_particle_pars_fragment:hy,metalnessmap_fragment:fy,metalnessmap_pars_fragment:dy,morphinstance_vertex:py,morphcolor_vertex:my,morphnormal_vertex:gy,morphtarget_pars_vertex:vy,morphtarget_vertex:_y,normal_fragment_begin:xy,normal_fragment_maps:yy,normal_pars_fragment:My,normal_pars_vertex:Sy,normal_vertex:by,normalmap_pars_fragment:wy,clearcoat_normal_fragment_begin:Ey,clearcoat_normal_fragment_maps:Ty,clearcoat_pars_fragment:Ay,iridescence_pars_fragment:Cy,opaque_fragment:Ry,packing:Py,premultiplied_alpha_fragment:Dy,project_vertex:Ly,dithering_fragment:Iy,dithering_pars_fragment:Uy,roughnessmap_fragment:Fy,roughnessmap_pars_fragment:Ny,shadowmap_pars_fragment:Oy,shadowmap_pars_vertex:By,shadowmap_vertex:ky,shadowmask_pars_fragment:zy,skinbase_vertex:Hy,skinning_pars_vertex:Vy,skinning_vertex:Gy,skinnormal_vertex:Wy,specularmap_fragment:Xy,specularmap_pars_fragment:Yy,tonemapping_fragment:$y,tonemapping_pars_fragment:qy,transmission_fragment:Ky,transmission_pars_fragment:jy,uv_pars_fragment:Zy,uv_pars_vertex:Jy,uv_vertex:Qy,worldpos_vertex:eM,background_vert:tM,background_frag:nM,backgroundCube_vert:iM,backgroundCube_frag:sM,cube_vert:rM,cube_frag:oM,depth_vert:aM,depth_frag:lM,distanceRGBA_vert:cM,distanceRGBA_frag:uM,equirect_vert:hM,equirect_frag:fM,linedashed_vert:dM,linedashed_frag:pM,meshbasic_vert:mM,meshbasic_frag:gM,meshlambert_vert:vM,meshlambert_frag:_M,meshmatcap_vert:xM,meshmatcap_frag:yM,meshnormal_vert:MM,meshnormal_frag:SM,meshphong_vert:bM,meshphong_frag:wM,meshphysical_vert:EM,meshphysical_frag:TM,meshtoon_vert:AM,meshtoon_frag:CM,points_vert:RM,points_frag:PM,shadow_vert:DM,shadow_frag:LM,sprite_vert:IM,sprite_frag:UM},ke={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},hi={basic:{uniforms:pn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:pn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new ct(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:pn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:pn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:pn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new ct(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:pn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:pn([ke.points,ke.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:pn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:pn([ke.common,ke.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:pn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:pn([ke.sprite,ke.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:pn([ke.common,ke.displacementmap,{referencePosition:{value:new ie},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:pn([ke.lights,ke.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};hi.physical={uniforms:pn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const fa={r:0,b:0,g:0},Ts=new Vi,FM=new Rt;function NM(n,e,t,i,s,r,o){const a=new ct(0);let l=r===!0?0:1,c,u,h=null,f=0,p=null;function g(_){let b=_.isScene===!0?_.background:null;return b&&b.isTexture&&(b=(_.backgroundBlurriness>0?t:e).get(b)),b}function x(_){let b=!1;const v=g(_);v===null?d(a,l):v&&v.isColor&&(d(v,1),b=!0);const I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,b){const v=g(b);v&&(v.isCubeTexture||v.mapping===_l)?(u===void 0&&(u=new Ct(new Ho(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Hr(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ts.copy(b.backgroundRotation),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(FM.makeRotationFromEuler(Ts)),u.material.toneMapped=at.getTransfer(v.colorSpace)!==gt,(h!==v||f!==v.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=v,f=v.version,p=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ct(new It(2,2),new Nn({name:"BackgroundMaterial",uniforms:Hr(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=at.getTransfer(v.colorSpace)!==gt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,p=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function d(_,b){_.getRGB(fa,lm(n)),i.buffers.color.setClear(fa.r,fa.g,fa.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(_,b=1){a.set(_),l=b,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,d(a,l)},render:x,addToRenderList:m}}function OM(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(M,P,F,k,$){let se=!1;const Z=h(k,F,P);r!==Z&&(r=Z,c(r.object)),se=p(M,k,F,$),se&&g(M,k,F,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(se||o)&&(o=!1,v(M,P,F,k),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function h(M,P,F){const k=F.wireframe===!0;let $=i[M.id];$===void 0&&($={},i[M.id]=$);let se=$[P.id];se===void 0&&(se={},$[P.id]=se);let Z=se[k];return Z===void 0&&(Z=f(l()),se[k]=Z),Z}function f(M){const P=[],F=[],k=[];for(let $=0;$<t;$++)P[$]=0,F[$]=0,k[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:k,object:M,attributes:{},index:null}}function p(M,P,F,k){const $=r.attributes,se=P.attributes;let Z=0;const J=F.getAttributes();for(const V in J)if(J[V].location>=0){const B=$[V];let W=se[V];if(W===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(W=M.instanceColor)),B===void 0||B.attribute!==W||W&&B.data!==W.data)return!0;Z++}return r.attributesNum!==Z||r.index!==k}function g(M,P,F,k){const $={},se=P.attributes;let Z=0;const J=F.getAttributes();for(const V in J)if(J[V].location>=0){let B=se[V];B===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(B=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(B=M.instanceColor));const W={};W.attribute=B,B&&B.data&&(W.data=B.data),$[V]=W,Z++}r.attributes=$,r.attributesNum=Z,r.index=k}function x(){const M=r.newAttributes;for(let P=0,F=M.length;P<F;P++)M[P]=0}function m(M){d(M,0)}function d(M,P){const F=r.newAttributes,k=r.enabledAttributes,$=r.attributeDivisors;F[M]=1,k[M]===0&&(n.enableVertexAttribArray(M),k[M]=1),$[M]!==P&&(n.vertexAttribDivisor(M,P),$[M]=P)}function _(){const M=r.newAttributes,P=r.enabledAttributes;for(let F=0,k=P.length;F<k;F++)P[F]!==M[F]&&(n.disableVertexAttribArray(F),P[F]=0)}function b(M,P,F,k,$,se,Z){Z===!0?n.vertexAttribIPointer(M,P,F,$,se):n.vertexAttribPointer(M,P,F,k,$,se)}function v(M,P,F,k){x();const $=k.attributes,se=F.getAttributes(),Z=P.defaultAttributeValues;for(const J in se){const V=se[J];if(V.location>=0){let he=$[J];if(he===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(he=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(he=M.instanceColor)),he!==void 0){const B=he.normalized,W=he.itemSize,X=e.get(he);if(X===void 0)continue;const pe=X.buffer,oe=X.type,Se=X.bytesPerElement,Ae=oe===n.INT||oe===n.UNSIGNED_INT||he.gpuType===qu;if(he.isInterleavedBufferAttribute){const Me=he.data,ze=Me.stride,We=he.offset;if(Me.isInstancedInterleavedBuffer){for(let Xe=0;Xe<V.locationSize;Xe++)d(V.location+Xe,Me.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Xe=0;Xe<V.locationSize;Xe++)m(V.location+Xe);n.bindBuffer(n.ARRAY_BUFFER,pe);for(let Xe=0;Xe<V.locationSize;Xe++)b(V.location+Xe,W/V.locationSize,oe,B,ze*Se,(We+W/V.locationSize*Xe)*Se,Ae)}else{if(he.isInstancedBufferAttribute){for(let Me=0;Me<V.locationSize;Me++)d(V.location+Me,he.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Me=0;Me<V.locationSize;Me++)m(V.location+Me);n.bindBuffer(n.ARRAY_BUFFER,pe);for(let Me=0;Me<V.locationSize;Me++)b(V.location+Me,W/V.locationSize,oe,B,W*Se,W/V.locationSize*Me*Se,Ae)}}else if(Z!==void 0){const B=Z[J];if(B!==void 0)switch(B.length){case 2:n.vertexAttrib2fv(V.location,B);break;case 3:n.vertexAttrib3fv(V.location,B);break;case 4:n.vertexAttrib4fv(V.location,B);break;default:n.vertexAttrib1fv(V.location,B)}}}}_()}function I(){U();for(const M in i){const P=i[M];for(const F in P){const k=P[F];for(const $ in k)u(k[$].object),delete k[$];delete P[F]}delete i[M]}}function T(M){if(i[M.id]===void 0)return;const P=i[M.id];for(const F in P){const k=P[F];for(const $ in k)u(k[$].object),delete k[$];delete P[F]}delete i[M.id]}function w(M){for(const P in i){const F=i[P];if(F[M.id]===void 0)continue;const k=F[M.id];for(const $ in k)u(k[$].object),delete k[$];delete F[M.id]}}function U(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:y,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function BM(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,i,1)}function l(c,u,h,f){if(h===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function kM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Yn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const U=w===Bo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Hi&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Di&&!U)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:I,maxSamples:T}}function zM(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new Gn,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||i!==0||s;return s=f,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){const g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,d=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{const _=r?0:i,b=_*4;let v=d.clippingState||null;l.value=v,v=u(g,f,b,p);for(let I=0;I!==b;++I)v[I]=t[I];d.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,p,g){const x=h!==null?h.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const d=p+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,v=p;b!==x;++b,v+=4)o.copy(h[b]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function HM(n){let e=new WeakMap;function t(o,a){return a===Yc?o.mapping=Or:a===$c&&(o.mapping=Br),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Yc||a===$c)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new J_(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}class qs extends cm{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Sr=4,Cf=[.125,.215,.35,.446,.526,.582],Ns=20,rc=new qs,Rf=new ct;let oc=null,ac=0,lc=0,cc=!1;const Ds=(1+Math.sqrt(5))/2,gr=1/Ds,Pf=[new ie(-Ds,gr,0),new ie(Ds,gr,0),new ie(-gr,0,Ds),new ie(gr,0,Ds),new ie(0,Ds,-gr),new ie(0,Ds,gr),new ie(-1,1,-1),new ie(1,1,-1),new ie(-1,1,1),new ie(1,1,1)];class Df{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){oc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),lc=this._renderer.getActiveMipmapLevel(),cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=If(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(oc,ac,lc),this._renderer.xr.enabled=cc,e.scissorTest=!1,da(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Or||e.mapping===Br?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),oc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),lc=this._renderer.getActiveMipmapLevel(),cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:qt,minFilter:qt,generateMipmaps:!1,type:Bo,format:Yn,colorSpace:Yr,depthBuffer:!1},s=Lf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lf(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=VM(r)),this._blurMaterial=GM(r,e,t)}return s}_compileMaterial(e){const t=new Ct(this._lodPlanes[0],e);this._renderer.compile(t,rc)}_sceneToCubeUV(e,t,i,s){const a=new Un(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Rf),u.toneMapping=fs,u.autoClear=!1;const p=new Xs({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),g=new Ct(new Ho,p);let x=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(Rf),x=!0);for(let d=0;d<6;d++){const _=d%3;_===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):_===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));const b=this._cubeSize;da(s,_*b,d>2?b:0,b,b),u.setRenderTarget(s),x&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Or||e.mapping===Br;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=If());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ct(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;da(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,rc)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Pf[(s-r-1)%Pf.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Ct(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ns-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):Ns;m>Ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ns}`);const d=[];let _=0;for(let w=0;w<Ns;++w){const U=w/x,y=Math.exp(-U*U/2);d.push(y),w===0?_+=y:w<m&&(_+=2*y)}for(let w=0;w<d.length;w++)d[w]=d[w]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-i;const v=this._sizeLods[s],I=3*v*(s>b-Sr?s-b+Sr:0),T=4*(this._cubeSize-v);da(t,I,T,3*v,2*v),l.setRenderTarget(t),l.render(h,rc)}}function VM(n){const e=[],t=[],i=[];let s=n;const r=n-Sr+1+Cf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Sr?l=Cf[o-n+Sr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,x=3,m=2,d=1,_=new Float32Array(x*g*p),b=new Float32Array(m*g*p),v=new Float32Array(d*g*p);for(let T=0;T<p;T++){const w=T%3*2/3-1,U=T>2?0:-1,y=[w,U,0,w+2/3,U,0,w+2/3,U+1,0,w,U,0,w+2/3,U+1,0,w,U+1,0];_.set(y,x*g*T),b.set(f,m*g*T);const M=[T,T,T,T,T,T];v.set(M,d*g*T)}const I=new Xi;I.setAttribute("position",new mi(_,x)),I.setAttribute("uv",new mi(b,m)),I.setAttribute("faceIndex",new mi(v,d)),e.push(I),s>Sr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Lf(n,e,t){const i=new Ws(n,e,t);return i.texture.mapping=_l,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function da(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function GM(n,e,t){const i=new Float32Array(Ns),s=new ie(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:Ns,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nh(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function If(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nh(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Uf(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function nh(){return`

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
	`}function WM(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Yc||l===$c,u=l===Or||l===Br;if(c||u){let h=e.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Df(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const p=a.image;return c&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new Df(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function XM(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&ho("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function YM(n,e,t,i){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const x=f.morphAttributes[g];for(let m=0,d=x.length;m<d;m++)e.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];const p=r.get(f);p&&(e.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(h){const f=h.attributes;for(const g in f)e.update(f[g],n.ARRAY_BUFFER);const p=h.morphAttributes;for(const g in p){const x=p[g];for(let m=0,d=x.length;m<d;m++)e.update(x[m],n.ARRAY_BUFFER)}}function c(h){const f=[],p=h.index,g=h.attributes.position;let x=0;if(p!==null){const _=p.array;x=p.version;for(let b=0,v=_.length;b<v;b+=3){const I=_[b+0],T=_[b+1],w=_[b+2];f.push(I,T,T,w,w,I)}}else if(g!==void 0){const _=g.array;x=g.version;for(let b=0,v=_.length/3-1;b<v;b+=3){const I=b+0,T=b+1,w=b+2;f.push(I,T,T,w,w,I)}}else return;const m=new(nm(f)?am:om)(f,1);m.version=x;const d=r.get(h);d&&e.remove(d),r.set(h,m)}function u(h){const f=r.get(h);if(f){const p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function $M(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*o),t.update(p,i,1)}function c(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,f*o,g),t.update(p,i,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,i,1)}function h(f,p,g,x){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,x,0,g);let d=0;for(let _=0;_<g;_++)d+=p[_]*x[_];t.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function qM(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function KM(n,e,t){const i=new WeakMap,s=new Lt;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let M=function(){U.dispose(),i.delete(a),a.removeEventListener("dispose",M)};var p=M;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),x===!0&&(v=2),m===!0&&(v=3);let I=a.attributes.position.count*v,T=1;I>e.maxTextureSize&&(T=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const w=new Float32Array(I*T*4*h),U=new sm(w,I,T,h);U.type=Di,U.needsUpdate=!0;const y=v*4;for(let P=0;P<h;P++){const F=d[P],k=_[P],$=b[P],se=I*T*4*P;for(let Z=0;Z<F.count;Z++){const J=Z*y;g===!0&&(s.fromBufferAttribute(F,Z),w[se+J+0]=s.x,w[se+J+1]=s.y,w[se+J+2]=s.z,w[se+J+3]=0),x===!0&&(s.fromBufferAttribute(k,Z),w[se+J+4]=s.x,w[se+J+5]=s.y,w[se+J+6]=s.z,w[se+J+7]=0),m===!0&&(s.fromBufferAttribute($,Z),w[se+J+8]=s.x,w[se+J+9]=s.y,w[se+J+10]=s.z,w[se+J+11]=$.itemSize===4?s.w:1)}}f={count:h,texture:U,size:new it(I,T)},i.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function jM(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}class dm extends vn{constructor(e,t,i,s,r,o,a,l,c,u=Lr){if(u!==Lr&&u!==zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Lr&&(i=Gs),i===void 0&&u===zr&&(i=kr),super(null,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:jn,this.minFilter=l!==void 0?l:jn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const pm=new vn,Ff=new dm(1,1),mm=new sm,gm=new N_,vm=new um,Nf=[],Of=[],Bf=new Float32Array(16),kf=new Float32Array(9),zf=new Float32Array(4);function qr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Nf[s];if(r===void 0&&(r=new Float32Array(s),Nf[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Gt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Sl(n,e){let t=Of[e];t===void 0&&(t=new Int32Array(e),Of[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ZM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function JM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2fv(this.addr,e),Wt(t,e)}}function QM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;n.uniform3fv(this.addr,e),Wt(t,e)}}function eS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4fv(this.addr,e),Wt(t,e)}}function tS(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;zf.set(i),n.uniformMatrix2fv(this.addr,!1,zf),Wt(t,i)}}function nS(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;kf.set(i),n.uniformMatrix3fv(this.addr,!1,kf),Wt(t,i)}}function iS(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;Bf.set(i),n.uniformMatrix4fv(this.addr,!1,Bf),Wt(t,i)}}function sS(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function rS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2iv(this.addr,e),Wt(t,e)}}function oS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3iv(this.addr,e),Wt(t,e)}}function aS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4iv(this.addr,e),Wt(t,e)}}function lS(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function cS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2uiv(this.addr,e),Wt(t,e)}}function uS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3uiv(this.addr,e),Wt(t,e)}}function hS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4uiv(this.addr,e),Wt(t,e)}}function fS(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Ff.compareFunction=tm,r=Ff):r=pm,t.setTexture2D(e||r,s)}function dS(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||gm,s)}function pS(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||vm,s)}function mS(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||mm,s)}function gS(n){switch(n){case 5126:return ZM;case 35664:return JM;case 35665:return QM;case 35666:return eS;case 35674:return tS;case 35675:return nS;case 35676:return iS;case 5124:case 35670:return sS;case 35667:case 35671:return rS;case 35668:case 35672:return oS;case 35669:case 35673:return aS;case 5125:return lS;case 36294:return cS;case 36295:return uS;case 36296:return hS;case 35678:case 36198:case 36298:case 36306:case 35682:return fS;case 35679:case 36299:case 36307:return dS;case 35680:case 36300:case 36308:case 36293:return pS;case 36289:case 36303:case 36311:case 36292:return mS}}function vS(n,e){n.uniform1fv(this.addr,e)}function _S(n,e){const t=qr(e,this.size,2);n.uniform2fv(this.addr,t)}function xS(n,e){const t=qr(e,this.size,3);n.uniform3fv(this.addr,t)}function yS(n,e){const t=qr(e,this.size,4);n.uniform4fv(this.addr,t)}function MS(n,e){const t=qr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function SS(n,e){const t=qr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function bS(n,e){const t=qr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function wS(n,e){n.uniform1iv(this.addr,e)}function ES(n,e){n.uniform2iv(this.addr,e)}function TS(n,e){n.uniform3iv(this.addr,e)}function AS(n,e){n.uniform4iv(this.addr,e)}function CS(n,e){n.uniform1uiv(this.addr,e)}function RS(n,e){n.uniform2uiv(this.addr,e)}function PS(n,e){n.uniform3uiv(this.addr,e)}function DS(n,e){n.uniform4uiv(this.addr,e)}function LS(n,e,t){const i=this.cache,s=e.length,r=Sl(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||pm,r[o])}function IS(n,e,t){const i=this.cache,s=e.length,r=Sl(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||gm,r[o])}function US(n,e,t){const i=this.cache,s=e.length,r=Sl(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||vm,r[o])}function FS(n,e,t){const i=this.cache,s=e.length,r=Sl(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||mm,r[o])}function NS(n){switch(n){case 5126:return vS;case 35664:return _S;case 35665:return xS;case 35666:return yS;case 35674:return MS;case 35675:return SS;case 35676:return bS;case 5124:case 35670:return wS;case 35667:case 35671:return ES;case 35668:case 35672:return TS;case 35669:case 35673:return AS;case 5125:return CS;case 36294:return RS;case 36295:return PS;case 36296:return DS;case 35678:case 36198:case 36298:case 36306:case 35682:return LS;case 35679:case 36299:case 36307:return IS;case 35680:case 36300:case 36308:case 36293:return US;case 36289:case 36303:case 36311:case 36292:return FS}}class OS{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=gS(t.type)}}class BS{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=NS(t.type)}}class kS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const uc=/(\w+)(\])?(\[|\.)?/g;function Hf(n,e){n.seq.push(e),n.map[e.id]=e}function zS(n,e,t){const i=n.name,s=i.length;for(uc.lastIndex=0;;){const r=uc.exec(i),o=uc.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Hf(t,c===void 0?new OS(a,n,e):new BS(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new kS(a),Hf(t,h)),t=h}}}class Na{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);zS(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function Vf(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const HS=37297;let VS=0;function GS(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Gf=new tt;function WS(n){at._getMatrix(Gf,at.workingColorSpace,n);const e=`mat3( ${Gf.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(n)){case xl:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Wf(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+GS(n.getShaderSource(e),o)}else return s}function XS(n,e){const t=WS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function YS(n,e){let t;switch(e){case $0:t="Linear";break;case q0:t="Reinhard";break;case K0:t="Cineon";break;case j0:t="ACESFilmic";break;case J0:t="AgX";break;case Q0:t="Neutral";break;case Z0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const pa=new ie;function $S(){at.getLuminanceCoefficients(pa);const n=pa.x.toFixed(4),e=pa.y.toFixed(4),t=pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}function KS(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function jS(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function fo(n){return n!==""}function Xf(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ZS=/^[ \t]*#include +<([\w\d./]+)>/gm;function bu(n){return n.replace(ZS,QS)}const JS=new Map;function QS(n,e){let t=nt[e];if(t===void 0){const i=JS.get(e);if(i!==void 0)t=nt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return bu(t)}const eb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $f(n){return n.replace(eb,tb)}function tb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function nb(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Vp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===T0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ei&&(e="SHADOWMAP_TYPE_VSM"),e}function ib(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Or:case Br:e="ENVMAP_TYPE_CUBE";break;case _l:e="ENVMAP_TYPE_CUBE_UV";break}return e}function sb(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Br:e="ENVMAP_MODE_REFRACTION";break}return e}function rb(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Gp:e="ENVMAP_BLENDING_MULTIPLY";break;case X0:e="ENVMAP_BLENDING_MIX";break;case Y0:e="ENVMAP_BLENDING_ADD";break}return e}function ob(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function ab(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=nb(t),c=ib(t),u=sb(t),h=rb(t),f=ob(t),p=qS(t),g=KS(r),x=s.createProgram();let m,d,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fo).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fo).join(`
`),d.length>0&&(d+=`
`)):(m=[qf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),d=[qf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fs?"#define TONE_MAPPING":"",t.toneMapping!==fs?nt.tonemapping_pars_fragment:"",t.toneMapping!==fs?YS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,XS("linearToOutputTexel",t.outputColorSpace),$S(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fo).join(`
`)),o=bu(o),o=Xf(o,t),o=Yf(o,t),a=bu(a),a=Xf(a,t),a=Yf(a,t),o=$f(o),a=$f(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===of?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===of?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const b=_+m+o,v=_+d+a,I=Vf(s,s.VERTEX_SHADER,b),T=Vf(s,s.FRAGMENT_SHADER,v);s.attachShader(x,I),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(P){if(n.debug.checkShaderErrors){const F=s.getProgramInfoLog(x).trim(),k=s.getShaderInfoLog(I).trim(),$=s.getShaderInfoLog(T).trim();let se=!0,Z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(se=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,I,T);else{const J=Wf(s,I,"vertex"),V=Wf(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+J+`
`+V)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(k===""||$==="")&&(Z=!1);Z&&(P.diagnostics={runnable:se,programLog:F,vertexShader:{log:k,prefix:m},fragmentShader:{log:$,prefix:d}})}s.deleteShader(I),s.deleteShader(T),U=new Na(s,x),y=jS(s,x)}let U;this.getUniforms=function(){return U===void 0&&w(this),U};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,HS)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=VS++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=T,this}let lb=0;class cb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new ub(e),t.set(e,i)),i}}class ub{constructor(e){this.id=lb++,this.code=e,this.usedTimes=0}}function hb(n,e,t,i,s,r,o){const a=new th,l=new cb,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,M,P,F,k){const $=F.fog,se=k.geometry,Z=y.isMeshStandardMaterial?F.environment:null,J=(y.isMeshStandardMaterial?t:e).get(y.envMap||Z),V=J&&J.mapping===_l?J.image.height:null,he=g[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const B=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,W=B!==void 0?B.length:0;let X=0;se.morphAttributes.position!==void 0&&(X=1),se.morphAttributes.normal!==void 0&&(X=2),se.morphAttributes.color!==void 0&&(X=3);let pe,oe,Se,Ae;if(he){const st=hi[he];pe=st.vertexShader,oe=st.fragmentShader}else pe=y.vertexShader,oe=y.fragmentShader,l.update(y),Se=l.getVertexShaderID(y),Ae=l.getFragmentShaderID(y);const Me=n.getRenderTarget(),ze=n.state.buffers.depth.getReversed(),We=k.isInstancedMesh===!0,Xe=k.isBatchedMesh===!0,Ee=!!y.map,R=!!y.matcap,O=!!J,C=!!y.aoMap,ve=!!y.lightMap,le=!!y.bumpMap,ce=!!y.normalMap,xe=!!y.displacementMap,be=!!y.emissiveMap,de=!!y.metalnessMap,E=!!y.roughnessMap,S=y.anisotropy>0,L=y.clearcoat>0,Y=y.dispersion>0,Q=y.iridescence>0,re=y.sheen>0,De=y.transmission>0,Ce=S&&!!y.anisotropyMap,Ie=L&&!!y.clearcoatMap,ae=L&&!!y.clearcoatNormalMap,ee=L&&!!y.clearcoatRoughnessMap,_e=Q&&!!y.iridescenceMap,N=Q&&!!y.iridescenceThicknessMap,z=re&&!!y.sheenColorMap,q=re&&!!y.sheenRoughnessMap,Re=!!y.specularMap,Ue=!!y.specularColorMap,Ge=!!y.specularIntensityMap,H=De&&!!y.transmissionMap,Pe=De&&!!y.thicknessMap,fe=!!y.gradientMap,ue=!!y.alphaMap,Fe=y.alphaTest>0,Oe=!!y.alphaHash,je=!!y.extensions;let lt=fs;y.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(lt=n.toneMapping);const bt={shaderID:he,shaderType:y.type,shaderName:y.name,vertexShader:pe,fragmentShader:oe,defines:y.defines,customVertexShaderID:Se,customFragmentShaderID:Ae,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:Xe,batchingColor:Xe&&k._colorsTexture!==null,instancing:We,instancingColor:We&&k.instanceColor!==null,instancingMorph:We&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Me===null?n.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:Yr,alphaToCoverage:!!y.alphaToCoverage,map:Ee,matcap:R,envMap:O,envMapMode:O&&J.mapping,envMapCubeUVHeight:V,aoMap:C,lightMap:ve,bumpMap:le,normalMap:ce,displacementMap:f&&xe,emissiveMap:be,normalMapObjectSpace:ce&&y.normalMapType===s_,normalMapTangentSpace:ce&&y.normalMapType===i_,metalnessMap:de,roughnessMap:E,anisotropy:S,anisotropyMap:Ce,clearcoat:L,clearcoatMap:Ie,clearcoatNormalMap:ae,clearcoatRoughnessMap:ee,dispersion:Y,iridescence:Q,iridescenceMap:_e,iridescenceThicknessMap:N,sheen:re,sheenColorMap:z,sheenRoughnessMap:q,specularMap:Re,specularColorMap:Ue,specularIntensityMap:Ge,transmission:De,transmissionMap:H,thicknessMap:Pe,gradientMap:fe,opaque:y.transparent===!1&&y.blending===Dr&&y.alphaToCoverage===!1,alphaMap:ue,alphaTest:Fe,alphaHash:Oe,combine:y.combine,mapUv:Ee&&x(y.map.channel),aoMapUv:C&&x(y.aoMap.channel),lightMapUv:ve&&x(y.lightMap.channel),bumpMapUv:le&&x(y.bumpMap.channel),normalMapUv:ce&&x(y.normalMap.channel),displacementMapUv:xe&&x(y.displacementMap.channel),emissiveMapUv:be&&x(y.emissiveMap.channel),metalnessMapUv:de&&x(y.metalnessMap.channel),roughnessMapUv:E&&x(y.roughnessMap.channel),anisotropyMapUv:Ce&&x(y.anisotropyMap.channel),clearcoatMapUv:Ie&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:ae&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:N&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:z&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:q&&x(y.sheenRoughnessMap.channel),specularMapUv:Re&&x(y.specularMap.channel),specularColorMapUv:Ue&&x(y.specularColorMap.channel),specularIntensityMapUv:Ge&&x(y.specularIntensityMap.channel),transmissionMapUv:H&&x(y.transmissionMap.channel),thicknessMapUv:Pe&&x(y.thicknessMap.channel),alphaMapUv:ue&&x(y.alphaMap.channel),vertexTangents:!!se.attributes.tangent&&(ce||S),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!se.attributes.uv&&(Ee||ue),fog:!!$,useFog:y.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ze,skinning:k.isSkinnedMesh===!0,morphTargets:se.morphAttributes.position!==void 0,morphNormals:se.morphAttributes.normal!==void 0,morphColors:se.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:X,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:lt,decodeVideoTexture:Ee&&y.map.isVideoTexture===!0&&at.getTransfer(y.map.colorSpace)===gt,decodeVideoTextureEmissive:be&&y.emissiveMap.isVideoTexture===!0&&at.getTransfer(y.emissiveMap.colorSpace)===gt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Wn,flipSided:y.side===bn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:je&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&y.extensions.multiDraw===!0||Xe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return bt.vertexUv1s=c.has(1),bt.vertexUv2s=c.has(2),bt.vertexUv3s=c.has(3),c.clear(),bt}function d(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const P in y.defines)M.push(P),M.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(_(M,y),b(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function _(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function b(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){const M=g[y.type];let P;if(M){const F=hi[M];P=q_.clone(F.uniforms)}else P=y.uniforms;return P}function I(y,M){let P;for(let F=0,k=u.length;F<k;F++){const $=u[F];if($.cacheKey===M){P=$,++P.usedTimes;break}}return P===void 0&&(P=new ab(n,M,y,r),u.push(P)),P}function T(y){if(--y.usedTimes===0){const M=u.indexOf(y);u[M]=u[u.length-1],u.pop(),y.destroy()}}function w(y){l.remove(y)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:I,releaseProgram:T,releaseShaderCache:w,programs:u,dispose:U}}function fb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function db(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Kf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function jf(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,f,p,g,x,m){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},n[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=x,d.group=m),e++,d}function a(h,f,p,g,x,m){const d=o(h,f,p,g,x,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):t.push(d)}function l(h,f,p,g,x,m){const d=o(h,f,p,g,x,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function c(h,f){t.length>1&&t.sort(h||db),i.length>1&&i.sort(f||Kf),s.length>1&&s.sort(f||Kf)}function u(){for(let h=e,f=n.length;h<f;h++){const p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function pb(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new jf,n.set(i,[o])):s>=r.length?(o=new jf,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function mb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ie,color:new ct};break;case"SpotLight":t={position:new ie,direction:new ie,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ie,color:new ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ie,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":t={color:new ct,position:new ie,halfWidth:new ie,halfHeight:new ie};break}return n[e.id]=t,t}}}function gb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let vb=0;function _b(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function xb(n){const e=new mb,t=gb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new ie);const s=new ie,r=new Rt,o=new Rt;function a(c){let u=0,h=0,f=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,_=0,b=0,v=0,I=0,T=0,w=0;c.sort(_b);for(let y=0,M=c.length;y<M;y++){const P=c[y],F=P.color,k=P.intensity,$=P.distance,se=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=F.r*k,h+=F.g*k,f+=F.b*k;else if(P.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(P.sh.coefficients[Z],k);w++}else if(P.isDirectionalLight){const Z=e.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const J=P.shadow,V=t.get(P);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,i.directionalShadow[p]=V,i.directionalShadowMap[p]=se,i.directionalShadowMatrix[p]=P.shadow.matrix,_++}i.directional[p]=Z,p++}else if(P.isSpotLight){const Z=e.get(P);Z.position.setFromMatrixPosition(P.matrixWorld),Z.color.copy(F).multiplyScalar(k),Z.distance=$,Z.coneCos=Math.cos(P.angle),Z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Z.decay=P.decay,i.spot[x]=Z;const J=P.shadow;if(P.map&&(i.spotLightMap[I]=P.map,I++,J.updateMatrices(P),P.castShadow&&T++),i.spotLightMatrix[x]=J.matrix,P.castShadow){const V=t.get(P);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,i.spotShadow[x]=V,i.spotShadowMap[x]=se,v++}x++}else if(P.isRectAreaLight){const Z=e.get(P);Z.color.copy(F).multiplyScalar(k),Z.halfWidth.set(P.width*.5,0,0),Z.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=Z,m++}else if(P.isPointLight){const Z=e.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),Z.distance=P.distance,Z.decay=P.decay,P.castShadow){const J=P.shadow,V=t.get(P);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,V.shadowCameraNear=J.camera.near,V.shadowCameraFar=J.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=se,i.pointShadowMatrix[g]=P.shadow.matrix,b++}i.point[g]=Z,g++}else if(P.isHemisphereLight){const Z=e.get(P);Z.skyColor.copy(P.color).multiplyScalar(k),Z.groundColor.copy(P.groundColor).multiplyScalar(k),i.hemi[d]=Z,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ke.LTC_FLOAT_1,i.rectAreaLTC2=ke.LTC_FLOAT_2):(i.rectAreaLTC1=ke.LTC_HALF_1,i.rectAreaLTC2=ke.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const U=i.hash;(U.directionalLength!==p||U.pointLength!==g||U.spotLength!==x||U.rectAreaLength!==m||U.hemiLength!==d||U.numDirectionalShadows!==_||U.numPointShadows!==b||U.numSpotShadows!==v||U.numSpotMaps!==I||U.numLightProbes!==w)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=v+I-T,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=w,U.directionalLength=p,U.pointLength=g,U.spotLength=x,U.rectAreaLength=m,U.hemiLength=d,U.numDirectionalShadows=_,U.numPointShadows=b,U.numSpotShadows=v,U.numSpotMaps=I,U.numLightProbes=w,i.version=vb++)}function l(c,u){let h=0,f=0,p=0,g=0,x=0;const m=u.matrixWorldInverse;for(let d=0,_=c.length;d<_;d++){const b=c[d];if(b.isDirectionalLight){const v=i.directional[h];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),h++}else if(b.isSpotLight){const v=i.spot[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){const v=i.hemi[x];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function Zf(n){const e=new xb(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function yb(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Zf(n),e.set(s,[a])):r>=o.length?(a=new Zf(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}class Mb extends zo{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=t_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Sb extends zo{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const bb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wb=`uniform sampler2D shadow_pass;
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
}`;function Eb(n,e,t){let i=new hm;const s=new it,r=new it,o=new Lt,a=new Mb({depthPacking:n_}),l=new Sb,c={},u=t.maxTextureSize,h={[zi]:bn,[bn]:zi,[Wn]:Wn},f=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:bb,fragmentShader:wb}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Xi;g.setAttribute("position",new mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ct(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vp;let d=this.type;this.render=function(T,w,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const y=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),F=n.state;F.setBlending(hs),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const k=d!==Ei&&this.type===Ei,$=d===Ei&&this.type!==Ei;for(let se=0,Z=T.length;se<Z;se++){const J=T[se],V=J.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const he=V.getFrameExtents();if(s.multiply(he),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/he.x),s.x=r.x*he.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/he.y),s.y=r.y*he.y,V.mapSize.y=r.y)),V.map===null||k===!0||$===!0){const W=this.type!==Ei?{minFilter:jn,magFilter:jn}:{};V.map!==null&&V.map.dispose(),V.map=new Ws(s.x,s.y,W),V.map.texture.name=J.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();const B=V.getViewportCount();for(let W=0;W<B;W++){const X=V.getViewport(W);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),F.viewport(o),V.updateMatrices(J,W),i=V.getFrustum(),v(w,U,V.camera,J,this.type)}V.isPointLightShadow!==!0&&this.type===Ei&&_(V,U),V.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(y,M,P)};function _(T,w){const U=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ws(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(w,null,U,f,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(w,null,U,p,x,null)}function b(T,w,U,y){let M=null;const P=U.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)M=P;else if(M=U.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const F=M.uuid,k=w.uuid;let $=c[F];$===void 0&&($={},c[F]=$);let se=$[k];se===void 0&&(se=M.clone(),$[k]=se,w.addEventListener("dispose",I)),M=se}if(M.visible=w.visible,M.wireframe=w.wireframe,y===Ei?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:h[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,U.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const F=n.properties.get(M);F.light=U}return M}function v(T,w,U,y,M){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Ei)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,T.matrixWorld);const k=e.update(T),$=T.material;if(Array.isArray($)){const se=k.groups;for(let Z=0,J=se.length;Z<J;Z++){const V=se[Z],he=$[V.materialIndex];if(he&&he.visible){const B=b(T,he,y,M);T.onBeforeShadow(n,T,w,U,k,B,V),n.renderBufferDirect(U,null,k,B,T,V),T.onAfterShadow(n,T,w,U,k,B,V)}}}else if($.visible){const se=b(T,$,y,M);T.onBeforeShadow(n,T,w,U,k,se,null),n.renderBufferDirect(U,null,k,se,T,null),T.onAfterShadow(n,T,w,U,k,se,null)}}const F=T.children;for(let k=0,$=F.length;k<$;k++)v(F[k],w,U,y,M)}function I(T){T.target.removeEventListener("dispose",I);for(const U in c){const y=c[U],M=T.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}const Tb={[kc]:zc,[Hc]:Wc,[Vc]:Xc,[Nr]:Gc,[zc]:kc,[Wc]:Hc,[Xc]:Vc,[Gc]:Nr};function Ab(n,e){function t(){let H=!1;const Pe=new Lt;let fe=null;const ue=new Lt(0,0,0,0);return{setMask:function(Fe){fe!==Fe&&!H&&(n.colorMask(Fe,Fe,Fe,Fe),fe=Fe)},setLocked:function(Fe){H=Fe},setClear:function(Fe,Oe,je,lt,bt){bt===!0&&(Fe*=lt,Oe*=lt,je*=lt),Pe.set(Fe,Oe,je,lt),ue.equals(Pe)===!1&&(n.clearColor(Fe,Oe,je,lt),ue.copy(Pe))},reset:function(){H=!1,fe=null,ue.set(-1,0,0,0)}}}function i(){let H=!1,Pe=!1,fe=null,ue=null,Fe=null;return{setReversed:function(Oe){if(Pe!==Oe){const je=e.get("EXT_clip_control");Pe?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT);const lt=Fe;Fe=null,this.setClear(lt)}Pe=Oe},getReversed:function(){return Pe},setTest:function(Oe){Oe?Me(n.DEPTH_TEST):ze(n.DEPTH_TEST)},setMask:function(Oe){fe!==Oe&&!H&&(n.depthMask(Oe),fe=Oe)},setFunc:function(Oe){if(Pe&&(Oe=Tb[Oe]),ue!==Oe){switch(Oe){case kc:n.depthFunc(n.NEVER);break;case zc:n.depthFunc(n.ALWAYS);break;case Hc:n.depthFunc(n.LESS);break;case Nr:n.depthFunc(n.LEQUAL);break;case Vc:n.depthFunc(n.EQUAL);break;case Gc:n.depthFunc(n.GEQUAL);break;case Wc:n.depthFunc(n.GREATER);break;case Xc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=Oe}},setLocked:function(Oe){H=Oe},setClear:function(Oe){Fe!==Oe&&(Pe&&(Oe=1-Oe),n.clearDepth(Oe),Fe=Oe)},reset:function(){H=!1,fe=null,ue=null,Fe=null,Pe=!1}}}function s(){let H=!1,Pe=null,fe=null,ue=null,Fe=null,Oe=null,je=null,lt=null,bt=null;return{setTest:function(st){H||(st?Me(n.STENCIL_TEST):ze(n.STENCIL_TEST))},setMask:function(st){Pe!==st&&!H&&(n.stencilMask(st),Pe=st)},setFunc:function(st,Nt,hn){(fe!==st||ue!==Nt||Fe!==hn)&&(n.stencilFunc(st,Nt,hn),fe=st,ue=Nt,Fe=hn)},setOp:function(st,Nt,hn){(Oe!==st||je!==Nt||lt!==hn)&&(n.stencilOp(st,Nt,hn),Oe=st,je=Nt,lt=hn)},setLocked:function(st){H=st},setClear:function(st){bt!==st&&(n.clearStencil(st),bt=st)},reset:function(){H=!1,Pe=null,fe=null,ue=null,Fe=null,Oe=null,je=null,lt=null,bt=null}}}const r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,_=null,b=null,v=null,I=null,T=null,w=new ct(0,0,0),U=0,y=!1,M=null,P=null,F=null,k=null,$=null;const se=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,J=0;const V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),Z=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),Z=J>=2);let he=null,B={};const W=n.getParameter(n.SCISSOR_BOX),X=n.getParameter(n.VIEWPORT),pe=new Lt().fromArray(W),oe=new Lt().fromArray(X);function Se(H,Pe,fe,ue){const Fe=new Uint8Array(4),Oe=n.createTexture();n.bindTexture(H,Oe),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let je=0;je<fe;je++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(Pe,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,Fe):n.texImage2D(Pe+je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Fe);return Oe}const Ae={};Ae[n.TEXTURE_2D]=Se(n.TEXTURE_2D,n.TEXTURE_2D,1),Ae[n.TEXTURE_CUBE_MAP]=Se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[n.TEXTURE_2D_ARRAY]=Se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ae[n.TEXTURE_3D]=Se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Me(n.DEPTH_TEST),o.setFunc(Nr),le(!1),ce(Qh),Me(n.CULL_FACE),C(hs);function Me(H){u[H]!==!0&&(n.enable(H),u[H]=!0)}function ze(H){u[H]!==!1&&(n.disable(H),u[H]=!1)}function We(H,Pe){return h[H]!==Pe?(n.bindFramebuffer(H,Pe),h[H]=Pe,H===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Pe),H===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Pe),!0):!1}function Xe(H,Pe){let fe=p,ue=!1;if(H){fe=f.get(Pe),fe===void 0&&(fe=[],f.set(Pe,fe));const Fe=H.textures;if(fe.length!==Fe.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let Oe=0,je=Fe.length;Oe<je;Oe++)fe[Oe]=n.COLOR_ATTACHMENT0+Oe;fe.length=Fe.length,ue=!0}}else fe[0]!==n.BACK&&(fe[0]=n.BACK,ue=!0);ue&&n.drawBuffers(fe)}function Ee(H){return g!==H?(n.useProgram(H),g=H,!0):!1}const R={[Fs]:n.FUNC_ADD,[C0]:n.FUNC_SUBTRACT,[R0]:n.FUNC_REVERSE_SUBTRACT};R[P0]=n.MIN,R[D0]=n.MAX;const O={[L0]:n.ZERO,[I0]:n.ONE,[U0]:n.SRC_COLOR,[Oc]:n.SRC_ALPHA,[z0]:n.SRC_ALPHA_SATURATE,[B0]:n.DST_COLOR,[N0]:n.DST_ALPHA,[F0]:n.ONE_MINUS_SRC_COLOR,[Bc]:n.ONE_MINUS_SRC_ALPHA,[k0]:n.ONE_MINUS_DST_COLOR,[O0]:n.ONE_MINUS_DST_ALPHA,[H0]:n.CONSTANT_COLOR,[V0]:n.ONE_MINUS_CONSTANT_COLOR,[G0]:n.CONSTANT_ALPHA,[W0]:n.ONE_MINUS_CONSTANT_ALPHA};function C(H,Pe,fe,ue,Fe,Oe,je,lt,bt,st){if(H===hs){x===!0&&(ze(n.BLEND),x=!1);return}if(x===!1&&(Me(n.BLEND),x=!0),H!==A0){if(H!==m||st!==y){if((d!==Fs||v!==Fs)&&(n.blendEquation(n.FUNC_ADD),d=Fs,v=Fs),st)switch(H){case Dr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ef:n.blendFunc(n.ONE,n.ONE);break;case tf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case nf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Dr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ef:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case tf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case nf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}_=null,b=null,I=null,T=null,w.set(0,0,0),U=0,m=H,y=st}return}Fe=Fe||Pe,Oe=Oe||fe,je=je||ue,(Pe!==d||Fe!==v)&&(n.blendEquationSeparate(R[Pe],R[Fe]),d=Pe,v=Fe),(fe!==_||ue!==b||Oe!==I||je!==T)&&(n.blendFuncSeparate(O[fe],O[ue],O[Oe],O[je]),_=fe,b=ue,I=Oe,T=je),(lt.equals(w)===!1||bt!==U)&&(n.blendColor(lt.r,lt.g,lt.b,bt),w.copy(lt),U=bt),m=H,y=!1}function ve(H,Pe){H.side===Wn?ze(n.CULL_FACE):Me(n.CULL_FACE);let fe=H.side===bn;Pe&&(fe=!fe),le(fe),H.blending===Dr&&H.transparent===!1?C(hs):C(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);const ue=H.stencilWrite;a.setTest(ue),ue&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),be(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Me(n.SAMPLE_ALPHA_TO_COVERAGE):ze(n.SAMPLE_ALPHA_TO_COVERAGE)}function le(H){M!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),M=H)}function ce(H){H!==w0?(Me(n.CULL_FACE),H!==P&&(H===Qh?n.cullFace(n.BACK):H===E0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ze(n.CULL_FACE),P=H}function xe(H){H!==F&&(Z&&n.lineWidth(H),F=H)}function be(H,Pe,fe){H?(Me(n.POLYGON_OFFSET_FILL),(k!==Pe||$!==fe)&&(n.polygonOffset(Pe,fe),k=Pe,$=fe)):ze(n.POLYGON_OFFSET_FILL)}function de(H){H?Me(n.SCISSOR_TEST):ze(n.SCISSOR_TEST)}function E(H){H===void 0&&(H=n.TEXTURE0+se-1),he!==H&&(n.activeTexture(H),he=H)}function S(H,Pe,fe){fe===void 0&&(he===null?fe=n.TEXTURE0+se-1:fe=he);let ue=B[fe];ue===void 0&&(ue={type:void 0,texture:void 0},B[fe]=ue),(ue.type!==H||ue.texture!==Pe)&&(he!==fe&&(n.activeTexture(fe),he=fe),n.bindTexture(H,Pe||Ae[H]),ue.type=H,ue.texture=Pe)}function L(){const H=B[he];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Y(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Q(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function re(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function De(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ce(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ie(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ae(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ee(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function _e(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function N(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function z(H){pe.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),pe.copy(H))}function q(H){oe.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),oe.copy(H))}function Re(H,Pe){let fe=c.get(Pe);fe===void 0&&(fe=new WeakMap,c.set(Pe,fe));let ue=fe.get(H);ue===void 0&&(ue=n.getUniformBlockIndex(Pe,H.name),fe.set(H,ue))}function Ue(H,Pe){const ue=c.get(Pe).get(H);l.get(Pe)!==ue&&(n.uniformBlockBinding(Pe,ue,H.__bindingPointIndex),l.set(Pe,ue))}function Ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},he=null,B={},h={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,_=null,b=null,v=null,I=null,T=null,w=new ct(0,0,0),U=0,y=!1,M=null,P=null,F=null,k=null,$=null,pe.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Me,disable:ze,bindFramebuffer:We,drawBuffers:Xe,useProgram:Ee,setBlending:C,setMaterial:ve,setFlipSided:le,setCullFace:ce,setLineWidth:xe,setPolygonOffset:be,setScissorTest:de,activeTexture:E,bindTexture:S,unbindTexture:L,compressedTexImage2D:Y,compressedTexImage3D:Q,texImage2D:_e,texImage3D:N,updateUBOMapping:Re,uniformBlockBinding:Ue,texStorage2D:ae,texStorage3D:ee,texSubImage2D:re,texSubImage3D:De,compressedTexSubImage2D:Ce,compressedTexSubImage3D:Ie,scissor:z,viewport:q,reset:Ge}}function Jf(n,e,t,i){const s=Cb(i);switch(t){case qp:return n*e;case jp:return n*e;case Zp:return n*e*2;case Jp:return n*e/s.components*s.byteLength;case Zu:return n*e/s.components*s.byteLength;case Qp:return n*e*2/s.components*s.byteLength;case Ju:return n*e*2/s.components*s.byteLength;case Kp:return n*e*3/s.components*s.byteLength;case Yn:return n*e*4/s.components*s.byteLength;case Qu:return n*e*4/s.components*s.byteLength;case Da:case La:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ia:case Ua:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zc:case Qc:return Math.max(n,16)*Math.max(e,8)/4;case jc:case Jc:return Math.max(n,8)*Math.max(e,8)/2;case eu:case tu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case nu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case iu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case su:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ru:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ou:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case au:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case lu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case cu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case uu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case hu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case fu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case du:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case pu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case mu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case gu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Fa:case vu:case _u:return Math.ceil(n/4)*Math.ceil(e/4)*16;case em:case xu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case yu:case Mu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cb(n){switch(n){case Hi:case Xp:return{byteLength:1,components:1};case Io:case Yp:case Bo:return{byteLength:2,components:1};case Ku:case ju:return{byteLength:2,components:4};case Gs:case qu:case Di:return{byteLength:4,components:1};case $p:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Rb(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,u=new WeakMap;let h;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,S){return p?new OffscreenCanvas(E,S):qa("canvas")}function x(E,S,L){let Y=1;const Q=de(E);if((Q.width>L||Q.height>L)&&(Y=L/Math.max(Q.width,Q.height)),Y<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const re=Math.floor(Y*Q.width),De=Math.floor(Y*Q.height);h===void 0&&(h=g(re,De));const Ce=S?g(re,De):h;return Ce.width=re,Ce.height=De,Ce.getContext("2d").drawImage(E,0,0,re,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+re+"x"+De+")."),Ce}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function m(E){return E.generateMipmaps}function d(E){n.generateMipmap(E)}function _(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(E,S,L,Y,Q=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let re=S;if(S===n.RED&&(L===n.FLOAT&&(re=n.R32F),L===n.HALF_FLOAT&&(re=n.R16F),L===n.UNSIGNED_BYTE&&(re=n.R8)),S===n.RED_INTEGER&&(L===n.UNSIGNED_BYTE&&(re=n.R8UI),L===n.UNSIGNED_SHORT&&(re=n.R16UI),L===n.UNSIGNED_INT&&(re=n.R32UI),L===n.BYTE&&(re=n.R8I),L===n.SHORT&&(re=n.R16I),L===n.INT&&(re=n.R32I)),S===n.RG&&(L===n.FLOAT&&(re=n.RG32F),L===n.HALF_FLOAT&&(re=n.RG16F),L===n.UNSIGNED_BYTE&&(re=n.RG8)),S===n.RG_INTEGER&&(L===n.UNSIGNED_BYTE&&(re=n.RG8UI),L===n.UNSIGNED_SHORT&&(re=n.RG16UI),L===n.UNSIGNED_INT&&(re=n.RG32UI),L===n.BYTE&&(re=n.RG8I),L===n.SHORT&&(re=n.RG16I),L===n.INT&&(re=n.RG32I)),S===n.RGB_INTEGER&&(L===n.UNSIGNED_BYTE&&(re=n.RGB8UI),L===n.UNSIGNED_SHORT&&(re=n.RGB16UI),L===n.UNSIGNED_INT&&(re=n.RGB32UI),L===n.BYTE&&(re=n.RGB8I),L===n.SHORT&&(re=n.RGB16I),L===n.INT&&(re=n.RGB32I)),S===n.RGBA_INTEGER&&(L===n.UNSIGNED_BYTE&&(re=n.RGBA8UI),L===n.UNSIGNED_SHORT&&(re=n.RGBA16UI),L===n.UNSIGNED_INT&&(re=n.RGBA32UI),L===n.BYTE&&(re=n.RGBA8I),L===n.SHORT&&(re=n.RGBA16I),L===n.INT&&(re=n.RGBA32I)),S===n.RGB&&L===n.UNSIGNED_INT_5_9_9_9_REV&&(re=n.RGB9_E5),S===n.RGBA){const De=Q?xl:at.getTransfer(Y);L===n.FLOAT&&(re=n.RGBA32F),L===n.HALF_FLOAT&&(re=n.RGBA16F),L===n.UNSIGNED_BYTE&&(re=De===gt?n.SRGB8_ALPHA8:n.RGBA8),L===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),L===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function v(E,S){let L;return E?S===null||S===Gs||S===kr?L=n.DEPTH24_STENCIL8:S===Di?L=n.DEPTH32F_STENCIL8:S===Io&&(L=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Gs||S===kr?L=n.DEPTH_COMPONENT24:S===Di?L=n.DEPTH_COMPONENT32F:S===Io&&(L=n.DEPTH_COMPONENT16),L}function I(E,S){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==jn&&E.minFilter!==qt?Math.log2(Math.max(S.width,S.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?S.mipmaps.length:1}function T(E){const S=E.target;S.removeEventListener("dispose",T),U(S),S.isVideoTexture&&u.delete(S)}function w(E){const S=E.target;S.removeEventListener("dispose",w),M(S)}function U(E){const S=i.get(E);if(S.__webglInit===void 0)return;const L=E.source,Y=f.get(L);if(Y){const Q=Y[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&y(E),Object.keys(Y).length===0&&f.delete(L)}i.remove(E)}function y(E){const S=i.get(E);n.deleteTexture(S.__webglTexture);const L=E.source,Y=f.get(L);delete Y[S.__cacheKey],o.memory.textures--}function M(E){const S=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(S.__webglFramebuffer[Y]))for(let Q=0;Q<S.__webglFramebuffer[Y].length;Q++)n.deleteFramebuffer(S.__webglFramebuffer[Y][Q]);else n.deleteFramebuffer(S.__webglFramebuffer[Y]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[Y])}else{if(Array.isArray(S.__webglFramebuffer))for(let Y=0;Y<S.__webglFramebuffer.length;Y++)n.deleteFramebuffer(S.__webglFramebuffer[Y]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Y=0;Y<S.__webglColorRenderbuffer.length;Y++)S.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[Y]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const L=E.textures;for(let Y=0,Q=L.length;Y<Q;Y++){const re=i.get(L[Y]);re.__webglTexture&&(n.deleteTexture(re.__webglTexture),o.memory.textures--),i.remove(L[Y])}i.remove(E)}let P=0;function F(){P=0}function k(){const E=P;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),P+=1,E}function $(E){const S=[];return S.push(E.wrapS),S.push(E.wrapT),S.push(E.wrapR||0),S.push(E.magFilter),S.push(E.minFilter),S.push(E.anisotropy),S.push(E.internalFormat),S.push(E.format),S.push(E.type),S.push(E.generateMipmaps),S.push(E.premultiplyAlpha),S.push(E.flipY),S.push(E.unpackAlignment),S.push(E.colorSpace),S.join()}function se(E,S){const L=i.get(E);if(E.isVideoTexture&&xe(E),E.isRenderTargetTexture===!1&&E.version>0&&L.__version!==E.version){const Y=E.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{oe(L,E,S);return}}t.bindTexture(n.TEXTURE_2D,L.__webglTexture,n.TEXTURE0+S)}function Z(E,S){const L=i.get(E);if(E.version>0&&L.__version!==E.version){oe(L,E,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,L.__webglTexture,n.TEXTURE0+S)}function J(E,S){const L=i.get(E);if(E.version>0&&L.__version!==E.version){oe(L,E,S);return}t.bindTexture(n.TEXTURE_3D,L.__webglTexture,n.TEXTURE0+S)}function V(E,S){const L=i.get(E);if(E.version>0&&L.__version!==E.version){Se(L,E,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+S)}const he={[qc]:n.REPEAT,[Bs]:n.CLAMP_TO_EDGE,[Kc]:n.MIRRORED_REPEAT},B={[jn]:n.NEAREST,[e_]:n.NEAREST_MIPMAP_NEAREST,[qo]:n.NEAREST_MIPMAP_LINEAR,[qt]:n.LINEAR,[Bl]:n.LINEAR_MIPMAP_NEAREST,[ls]:n.LINEAR_MIPMAP_LINEAR},W={[r_]:n.NEVER,[h_]:n.ALWAYS,[o_]:n.LESS,[tm]:n.LEQUAL,[a_]:n.EQUAL,[u_]:n.GEQUAL,[l_]:n.GREATER,[c_]:n.NOTEQUAL};function X(E,S){if(S.type===Di&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===qt||S.magFilter===Bl||S.magFilter===qo||S.magFilter===ls||S.minFilter===qt||S.minFilter===Bl||S.minFilter===qo||S.minFilter===ls)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,he[S.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,he[S.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,he[S.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,B[S.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,B[S.minFilter]),S.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,W[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===jn||S.minFilter!==qo&&S.minFilter!==ls||S.type===Di&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const L=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function pe(E,S){let L=!1;E.__webglInit===void 0&&(E.__webglInit=!0,S.addEventListener("dispose",T));const Y=S.source;let Q=f.get(Y);Q===void 0&&(Q={},f.set(Y,Q));const re=$(S);if(re!==E.__cacheKey){Q[re]===void 0&&(Q[re]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,L=!0),Q[re].usedTimes++;const De=Q[E.__cacheKey];De!==void 0&&(Q[E.__cacheKey].usedTimes--,De.usedTimes===0&&y(S)),E.__cacheKey=re,E.__webglTexture=Q[re].texture}return L}function oe(E,S,L){let Y=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Y=n.TEXTURE_3D);const Q=pe(E,S),re=S.source;t.bindTexture(Y,E.__webglTexture,n.TEXTURE0+L);const De=i.get(re);if(re.version!==De.__version||Q===!0){t.activeTexture(n.TEXTURE0+L);const Ce=at.getPrimaries(at.workingColorSpace),Ie=S.colorSpace===as?null:at.getPrimaries(S.colorSpace),ae=S.colorSpace===as||Ce===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let ee=x(S.image,!1,s.maxTextureSize);ee=be(S,ee);const _e=r.convert(S.format,S.colorSpace),N=r.convert(S.type);let z=b(S.internalFormat,_e,N,S.colorSpace,S.isVideoTexture);X(Y,S);let q;const Re=S.mipmaps,Ue=S.isVideoTexture!==!0,Ge=De.__version===void 0||Q===!0,H=re.dataReady,Pe=I(S,ee);if(S.isDepthTexture)z=v(S.format===zr,S.type),Ge&&(Ue?t.texStorage2D(n.TEXTURE_2D,1,z,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,z,ee.width,ee.height,0,_e,N,null));else if(S.isDataTexture)if(Re.length>0){Ue&&Ge&&t.texStorage2D(n.TEXTURE_2D,Pe,z,Re[0].width,Re[0].height);for(let fe=0,ue=Re.length;fe<ue;fe++)q=Re[fe],Ue?H&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,q.width,q.height,_e,N,q.data):t.texImage2D(n.TEXTURE_2D,fe,z,q.width,q.height,0,_e,N,q.data);S.generateMipmaps=!1}else Ue?(Ge&&t.texStorage2D(n.TEXTURE_2D,Pe,z,ee.width,ee.height),H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ee.width,ee.height,_e,N,ee.data)):t.texImage2D(n.TEXTURE_2D,0,z,ee.width,ee.height,0,_e,N,ee.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ue&&Ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,z,Re[0].width,Re[0].height,ee.depth);for(let fe=0,ue=Re.length;fe<ue;fe++)if(q=Re[fe],S.format!==Yn)if(_e!==null)if(Ue){if(H)if(S.layerUpdates.size>0){const Fe=Jf(q.width,q.height,S.format,S.type);for(const Oe of S.layerUpdates){const je=q.data.subarray(Oe*Fe/q.data.BYTES_PER_ELEMENT,(Oe+1)*Fe/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,Oe,q.width,q.height,1,_e,je)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,q.width,q.height,ee.depth,_e,q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,z,q.width,q.height,ee.depth,0,q.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?H&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,q.width,q.height,ee.depth,_e,N,q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,z,q.width,q.height,ee.depth,0,_e,N,q.data)}else{Ue&&Ge&&t.texStorage2D(n.TEXTURE_2D,Pe,z,Re[0].width,Re[0].height);for(let fe=0,ue=Re.length;fe<ue;fe++)q=Re[fe],S.format!==Yn?_e!==null?Ue?H&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,q.width,q.height,_e,q.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,z,q.width,q.height,0,q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?H&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,q.width,q.height,_e,N,q.data):t.texImage2D(n.TEXTURE_2D,fe,z,q.width,q.height,0,_e,N,q.data)}else if(S.isDataArrayTexture)if(Ue){if(Ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,z,ee.width,ee.height,ee.depth),H)if(S.layerUpdates.size>0){const fe=Jf(ee.width,ee.height,S.format,S.type);for(const ue of S.layerUpdates){const Fe=ee.data.subarray(ue*fe/ee.data.BYTES_PER_ELEMENT,(ue+1)*fe/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ue,ee.width,ee.height,1,_e,N,Fe)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,_e,N,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,z,ee.width,ee.height,ee.depth,0,_e,N,ee.data);else if(S.isData3DTexture)Ue?(Ge&&t.texStorage3D(n.TEXTURE_3D,Pe,z,ee.width,ee.height,ee.depth),H&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,_e,N,ee.data)):t.texImage3D(n.TEXTURE_3D,0,z,ee.width,ee.height,ee.depth,0,_e,N,ee.data);else if(S.isFramebufferTexture){if(Ge)if(Ue)t.texStorage2D(n.TEXTURE_2D,Pe,z,ee.width,ee.height);else{let fe=ee.width,ue=ee.height;for(let Fe=0;Fe<Pe;Fe++)t.texImage2D(n.TEXTURE_2D,Fe,z,fe,ue,0,_e,N,null),fe>>=1,ue>>=1}}else if(Re.length>0){if(Ue&&Ge){const fe=de(Re[0]);t.texStorage2D(n.TEXTURE_2D,Pe,z,fe.width,fe.height)}for(let fe=0,ue=Re.length;fe<ue;fe++)q=Re[fe],Ue?H&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,_e,N,q):t.texImage2D(n.TEXTURE_2D,fe,z,_e,N,q);S.generateMipmaps=!1}else if(Ue){if(Ge){const fe=de(ee);t.texStorage2D(n.TEXTURE_2D,Pe,z,fe.width,fe.height)}H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,N,ee)}else t.texImage2D(n.TEXTURE_2D,0,z,_e,N,ee);m(S)&&d(Y),De.__version=re.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function Se(E,S,L){if(S.image.length!==6)return;const Y=pe(E,S),Q=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+L);const re=i.get(Q);if(Q.version!==re.__version||Y===!0){t.activeTexture(n.TEXTURE0+L);const De=at.getPrimaries(at.workingColorSpace),Ce=S.colorSpace===as?null:at.getPrimaries(S.colorSpace),Ie=S.colorSpace===as||De===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const ae=S.isCompressedTexture||S.image[0].isCompressedTexture,ee=S.image[0]&&S.image[0].isDataTexture,_e=[];for(let ue=0;ue<6;ue++)!ae&&!ee?_e[ue]=x(S.image[ue],!0,s.maxCubemapSize):_e[ue]=ee?S.image[ue].image:S.image[ue],_e[ue]=be(S,_e[ue]);const N=_e[0],z=r.convert(S.format,S.colorSpace),q=r.convert(S.type),Re=b(S.internalFormat,z,q,S.colorSpace),Ue=S.isVideoTexture!==!0,Ge=re.__version===void 0||Y===!0,H=Q.dataReady;let Pe=I(S,N);X(n.TEXTURE_CUBE_MAP,S);let fe;if(ae){Ue&&Ge&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,Re,N.width,N.height);for(let ue=0;ue<6;ue++){fe=_e[ue].mipmaps;for(let Fe=0;Fe<fe.length;Fe++){const Oe=fe[Fe];S.format!==Yn?z!==null?Ue?H&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Fe,0,0,Oe.width,Oe.height,z,Oe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Fe,Re,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Fe,0,0,Oe.width,Oe.height,z,q,Oe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Fe,Re,Oe.width,Oe.height,0,z,q,Oe.data)}}}else{if(fe=S.mipmaps,Ue&&Ge){fe.length>0&&Pe++;const ue=de(_e[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,Re,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(ee){Ue?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,_e[ue].width,_e[ue].height,z,q,_e[ue].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Re,_e[ue].width,_e[ue].height,0,z,q,_e[ue].data);for(let Fe=0;Fe<fe.length;Fe++){const je=fe[Fe].image[ue].image;Ue?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Fe+1,0,0,je.width,je.height,z,q,je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Fe+1,Re,je.width,je.height,0,z,q,je.data)}}else{Ue?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,z,q,_e[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Re,z,q,_e[ue]);for(let Fe=0;Fe<fe.length;Fe++){const Oe=fe[Fe];Ue?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Fe+1,0,0,z,q,Oe.image[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Fe+1,Re,z,q,Oe.image[ue])}}}m(S)&&d(n.TEXTURE_CUBE_MAP),re.__version=Q.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function Ae(E,S,L,Y,Q,re){const De=r.convert(L.format,L.colorSpace),Ce=r.convert(L.type),Ie=b(L.internalFormat,De,Ce,L.colorSpace),ae=i.get(S),ee=i.get(L);if(ee.__renderTarget=S,!ae.__hasExternalTextures){const _e=Math.max(1,S.width>>re),N=Math.max(1,S.height>>re);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,re,Ie,_e,N,S.depth,0,De,Ce,null):t.texImage2D(Q,re,Ie,_e,N,0,De,Ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),ce(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,Q,ee.__webglTexture,0,le(S)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,Q,ee.__webglTexture,re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Me(E,S,L){if(n.bindRenderbuffer(n.RENDERBUFFER,E),S.depthBuffer){const Y=S.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,re=v(S.stencilBuffer,Q),De=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=le(S);ce(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce,re,S.width,S.height):L?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce,re,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,re,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,De,n.RENDERBUFFER,E)}else{const Y=S.textures;for(let Q=0;Q<Y.length;Q++){const re=Y[Q],De=r.convert(re.format,re.colorSpace),Ce=r.convert(re.type),Ie=b(re.internalFormat,De,Ce,re.colorSpace),ae=le(S);L&&ce(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,Ie,S.width,S.height):ce(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae,Ie,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Ie,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ze(E,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=i.get(S.depthTexture);Y.__renderTarget=S,(!Y.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),se(S.depthTexture,0);const Q=Y.__webglTexture,re=le(S);if(S.depthTexture.format===Lr)ce(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(S.depthTexture.format===zr)ce(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function We(E){const S=i.get(E),L=E.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==E.depthTexture){const Y=E.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Y){const Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=Y}if(E.depthTexture&&!S.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");ze(S.__webglFramebuffer,E)}else if(L){S.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[Y]),S.__webglDepthbuffer[Y]===void 0)S.__webglDepthbuffer[Y]=n.createRenderbuffer(),Me(S.__webglDepthbuffer[Y],E,!1);else{const Q=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=S.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,re)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Me(S.__webglDepthbuffer,E,!1);else{const Y=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,Q)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Xe(E,S,L){const Y=i.get(E);S!==void 0&&Ae(Y.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),L!==void 0&&We(E)}function Ee(E){const S=E.texture,L=i.get(E),Y=i.get(S);E.addEventListener("dispose",w);const Q=E.textures,re=E.isWebGLCubeRenderTarget===!0,De=Q.length>1;if(De||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=S.version,o.memory.textures++),re){L.__webglFramebuffer=[];for(let Ce=0;Ce<6;Ce++)if(S.mipmaps&&S.mipmaps.length>0){L.__webglFramebuffer[Ce]=[];for(let Ie=0;Ie<S.mipmaps.length;Ie++)L.__webglFramebuffer[Ce][Ie]=n.createFramebuffer()}else L.__webglFramebuffer[Ce]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){L.__webglFramebuffer=[];for(let Ce=0;Ce<S.mipmaps.length;Ce++)L.__webglFramebuffer[Ce]=n.createFramebuffer()}else L.__webglFramebuffer=n.createFramebuffer();if(De)for(let Ce=0,Ie=Q.length;Ce<Ie;Ce++){const ae=i.get(Q[Ce]);ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&ce(E)===!1){L.__webglMultisampledFramebuffer=n.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let Ce=0;Ce<Q.length;Ce++){const Ie=Q[Ce];L.__webglColorRenderbuffer[Ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,L.__webglColorRenderbuffer[Ce]);const ae=r.convert(Ie.format,Ie.colorSpace),ee=r.convert(Ie.type),_e=b(Ie.internalFormat,ae,ee,Ie.colorSpace,E.isXRRenderTarget===!0),N=le(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,N,_e,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,L.__webglColorRenderbuffer[Ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(L.__webglDepthRenderbuffer=n.createRenderbuffer(),Me(L.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(re){t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),X(n.TEXTURE_CUBE_MAP,S);for(let Ce=0;Ce<6;Ce++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ie=0;Ie<S.mipmaps.length;Ie++)Ae(L.__webglFramebuffer[Ce][Ie],E,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ie);else Ae(L.__webglFramebuffer[Ce],E,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0);m(S)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let Ce=0,Ie=Q.length;Ce<Ie;Ce++){const ae=Q[Ce],ee=i.get(ae);t.bindTexture(n.TEXTURE_2D,ee.__webglTexture),X(n.TEXTURE_2D,ae),Ae(L.__webglFramebuffer,E,ae,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,0),m(ae)&&d(n.TEXTURE_2D)}t.unbindTexture()}else{let Ce=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Ce=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ce,Y.__webglTexture),X(Ce,S),S.mipmaps&&S.mipmaps.length>0)for(let Ie=0;Ie<S.mipmaps.length;Ie++)Ae(L.__webglFramebuffer[Ie],E,S,n.COLOR_ATTACHMENT0,Ce,Ie);else Ae(L.__webglFramebuffer,E,S,n.COLOR_ATTACHMENT0,Ce,0);m(S)&&d(Ce),t.unbindTexture()}E.depthBuffer&&We(E)}function R(E){const S=E.textures;for(let L=0,Y=S.length;L<Y;L++){const Q=S[L];if(m(Q)){const re=_(E),De=i.get(Q).__webglTexture;t.bindTexture(re,De),d(re),t.unbindTexture()}}}const O=[],C=[];function ve(E){if(E.samples>0){if(ce(E)===!1){const S=E.textures,L=E.width,Y=E.height;let Q=n.COLOR_BUFFER_BIT;const re=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(E),Ce=S.length>1;if(Ce)for(let Ie=0;Ie<S.length;Ie++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ie=0;Ie<S.length;Ie++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),Ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[Ie]);const ae=i.get(S[Ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ae,0)}n.blitFramebuffer(0,0,L,Y,0,0,L,Y,Q,n.NEAREST),l===!0&&(O.length=0,C.length=0,O.push(n.COLOR_ATTACHMENT0+Ie),E.depthBuffer&&E.resolveDepthBuffer===!1&&(O.push(re),C.push(re),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,C)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,O))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ce)for(let Ie=0;Ie<S.length;Ie++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,De.__webglColorRenderbuffer[Ie]);const ae=i.get(S[Ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const S=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function le(E){return Math.min(s.maxSamples,E.samples)}function ce(E){const S=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function xe(E){const S=o.render.frame;u.get(E)!==S&&(u.set(E,S),E.update())}function be(E,S){const L=E.colorSpace,Y=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||L!==Yr&&L!==as&&(at.getTransfer(L)===gt?(Y!==Yn||Q!==Hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),S}function de(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=F,this.setTexture2D=se,this.setTexture2DArray=Z,this.setTexture3D=J,this.setTextureCube=V,this.rebindTextures=Xe,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=ce}function Pb(n,e){function t(i,s=as){let r;const o=at.getTransfer(s);if(i===Hi)return n.UNSIGNED_BYTE;if(i===Ku)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ju)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$p)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xp)return n.BYTE;if(i===Yp)return n.SHORT;if(i===Io)return n.UNSIGNED_SHORT;if(i===qu)return n.INT;if(i===Gs)return n.UNSIGNED_INT;if(i===Di)return n.FLOAT;if(i===Bo)return n.HALF_FLOAT;if(i===qp)return n.ALPHA;if(i===Kp)return n.RGB;if(i===Yn)return n.RGBA;if(i===jp)return n.LUMINANCE;if(i===Zp)return n.LUMINANCE_ALPHA;if(i===Lr)return n.DEPTH_COMPONENT;if(i===zr)return n.DEPTH_STENCIL;if(i===Jp)return n.RED;if(i===Zu)return n.RED_INTEGER;if(i===Qp)return n.RG;if(i===Ju)return n.RG_INTEGER;if(i===Qu)return n.RGBA_INTEGER;if(i===Da||i===La||i===Ia||i===Ua)if(o===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jc||i===Zc||i===Jc||i===Qc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===eu||i===tu||i===nu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===eu||i===tu)return o===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===nu)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===iu||i===su||i===ru||i===ou||i===au||i===lu||i===cu||i===uu||i===hu||i===fu||i===du||i===pu||i===mu||i===gu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===iu)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===su)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ru)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ou)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===au)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===lu)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===cu)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===uu)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hu)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fu)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===du)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===pu)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mu)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gu)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fa||i===vu||i===_u)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Fa)return o===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_u)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===em||i===xu||i===yu||i===Mu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Fa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Mu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===kr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class Db extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class po extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Lb={type:"move"};class hc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new po,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new po,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ie,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ie),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new po,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ie,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ie),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,i),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lb)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new po;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Ib=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ub=`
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

}`;class Fb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new vn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Nn({vertexShader:Ib,fragmentShader:Ub,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new It(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Nb extends $s{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,g=null;const x=new Fb,m=t.getContextAttributes();let d=null,_=null;const b=[],v=[],I=new it;let T=null;const w=new Un;w.viewport=new Lt;const U=new Un;U.viewport=new Lt;const y=[w,U],M=new Db;let P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let Se=b[oe];return Se===void 0&&(Se=new hc,b[oe]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(oe){let Se=b[oe];return Se===void 0&&(Se=new hc,b[oe]=Se),Se.getGripSpace()},this.getHand=function(oe){let Se=b[oe];return Se===void 0&&(Se=new hc,b[oe]=Se),Se.getHandSpace()};function k(oe){const Se=v.indexOf(oe.inputSource);if(Se===-1)return;const Ae=b[Se];Ae!==void 0&&(Ae.update(oe.inputSource,oe.frame,c||o),Ae.dispatchEvent({type:oe.type,data:oe.inputSource}))}function $(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",se);for(let oe=0;oe<b.length;oe++){const Se=v[oe];Se!==null&&(v[oe]=null,b[oe].disconnect(Se))}P=null,F=null,x.reset(),e.setRenderTarget(d),p=null,f=null,h=null,s=null,_=null,pe.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){r=oe,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){a=oe,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(oe){c=oe},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(oe){if(s=oe,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",$),s.addEventListener("inputsourceschange",se),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(I),s.renderState.layers===void 0){const Se={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Ws(p.framebufferWidth,p.framebufferHeight,{format:Yn,type:Hi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let Se=null,Ae=null,Me=null;m.depth&&(Me=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=m.stencil?zr:Lr,Ae=m.stencil?kr:Gs);const ze={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(ze),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Ws(f.textureWidth,f.textureHeight,{format:Yn,type:Hi,depthTexture:new dm(f.textureWidth,f.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),pe.setContext(s),pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function se(oe){for(let Se=0;Se<oe.removed.length;Se++){const Ae=oe.removed[Se],Me=v.indexOf(Ae);Me>=0&&(v[Me]=null,b[Me].disconnect(Ae))}for(let Se=0;Se<oe.added.length;Se++){const Ae=oe.added[Se];let Me=v.indexOf(Ae);if(Me===-1){for(let We=0;We<b.length;We++)if(We>=v.length){v.push(Ae),Me=We;break}else if(v[We]===null){v[We]=Ae,Me=We;break}if(Me===-1)break}const ze=b[Me];ze&&ze.connect(Ae)}}const Z=new ie,J=new ie;function V(oe,Se,Ae){Z.setFromMatrixPosition(Se.matrixWorld),J.setFromMatrixPosition(Ae.matrixWorld);const Me=Z.distanceTo(J),ze=Se.projectionMatrix.elements,We=Ae.projectionMatrix.elements,Xe=ze[14]/(ze[10]-1),Ee=ze[14]/(ze[10]+1),R=(ze[9]+1)/ze[5],O=(ze[9]-1)/ze[5],C=(ze[8]-1)/ze[0],ve=(We[8]+1)/We[0],le=Xe*C,ce=Xe*ve,xe=Me/(-C+ve),be=xe*-C;if(Se.matrixWorld.decompose(oe.position,oe.quaternion,oe.scale),oe.translateX(be),oe.translateZ(xe),oe.matrixWorld.compose(oe.position,oe.quaternion,oe.scale),oe.matrixWorldInverse.copy(oe.matrixWorld).invert(),ze[10]===-1)oe.projectionMatrix.copy(Se.projectionMatrix),oe.projectionMatrixInverse.copy(Se.projectionMatrixInverse);else{const de=Xe+xe,E=Ee+xe,S=le-be,L=ce+(Me-be),Y=R*Ee/E*de,Q=O*Ee/E*de;oe.projectionMatrix.makePerspective(S,L,Y,Q,de,E),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert()}}function he(oe,Se){Se===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(Se.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(s===null)return;let Se=oe.near,Ae=oe.far;x.texture!==null&&(x.depthNear>0&&(Se=x.depthNear),x.depthFar>0&&(Ae=x.depthFar)),M.near=U.near=w.near=Se,M.far=U.far=w.far=Ae,(P!==M.near||F!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,F=M.far),w.layers.mask=oe.layers.mask|2,U.layers.mask=oe.layers.mask|4,M.layers.mask=w.layers.mask|U.layers.mask;const Me=oe.parent,ze=M.cameras;he(M,Me);for(let We=0;We<ze.length;We++)he(ze[We],Me);ze.length===2?V(M,w,U):M.projectionMatrix.copy(w.projectionMatrix),B(oe,M,Me)};function B(oe,Se,Ae){Ae===null?oe.matrix.copy(Se.matrixWorld):(oe.matrix.copy(Ae.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(Se.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(Se.projectionMatrix),oe.projectionMatrixInverse.copy(Se.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=Uo*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(oe){l=oe,f!==null&&(f.fixedFoveation=oe),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=oe)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let W=null;function X(oe,Se){if(u=Se.getViewerPose(c||o),g=Se,u!==null){const Ae=u.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Me=!1;Ae.length!==M.cameras.length&&(M.cameras.length=0,Me=!0);for(let We=0;We<Ae.length;We++){const Xe=Ae[We];let Ee=null;if(p!==null)Ee=p.getViewport(Xe);else{const O=h.getViewSubImage(f,Xe);Ee=O.viewport,We===0&&(e.setRenderTargetTextures(_,O.colorTexture,f.ignoreDepthValues?void 0:O.depthStencilTexture),e.setRenderTarget(_))}let R=y[We];R===void 0&&(R=new Un,R.layers.enable(We),R.viewport=new Lt,y[We]=R),R.matrix.fromArray(Xe.transform.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale),R.projectionMatrix.fromArray(Xe.projectionMatrix),R.projectionMatrixInverse.copy(R.projectionMatrix).invert(),R.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),We===0&&(M.matrix.copy(R.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Me===!0&&M.cameras.push(R)}const ze=s.enabledFeatures;if(ze&&ze.includes("depth-sensing")){const We=h.getDepthInformation(Ae[0]);We&&We.isValid&&We.texture&&x.init(e,We,s.renderState)}}for(let Ae=0;Ae<b.length;Ae++){const Me=v[Ae],ze=b[Ae];Me!==null&&ze!==void 0&&ze.update(Me,Se,c||o)}W&&W(oe,Se),Se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Se}),g=null}const pe=new fm;pe.setAnimationLoop(X),this.setAnimationLoop=function(oe){W=oe},this.dispose=function(){}}}const As=new Vi,Ob=new Rt;function Bb(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,lm(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,_,b,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),h(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,_,b):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===bn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===bn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const _=e.get(d),b=_.envMap,v=_.envMapRotation;b&&(m.envMap.value=b,As.copy(v),As.x*=-1,As.y*=-1,As.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),m.envMapRotation.value.setFromMatrix4(Ob.makeRotationFromEuler(As)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,_,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=b*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===bn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){const _=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function kb(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,b){const v=b.program;i.uniformBlockBinding(_,v)}function c(_,b){let v=s[_.id];v===void 0&&(g(_),v=u(_),s[_.id]=v,_.addEventListener("dispose",m));const I=b.program;i.updateUBOMapping(_,I);const T=e.render.frame;r[_.id]!==T&&(f(_),r[_.id]=T)}function u(_){const b=h();_.__bindingPointIndex=b;const v=n.createBuffer(),I=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,I,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,v),v}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const b=s[_.id],v=_.uniforms,I=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let T=0,w=v.length;T<w;T++){const U=Array.isArray(v[T])?v[T]:[v[T]];for(let y=0,M=U.length;y<M;y++){const P=U[y];if(p(P,T,y,I)===!0){const F=P.__offset,k=Array.isArray(P.value)?P.value:[P.value];let $=0;for(let se=0;se<k.length;se++){const Z=k[se],J=x(Z);typeof Z=="number"||typeof Z=="boolean"?(P.__data[0]=Z,n.bufferSubData(n.UNIFORM_BUFFER,F+$,P.__data)):Z.isMatrix3?(P.__data[0]=Z.elements[0],P.__data[1]=Z.elements[1],P.__data[2]=Z.elements[2],P.__data[3]=0,P.__data[4]=Z.elements[3],P.__data[5]=Z.elements[4],P.__data[6]=Z.elements[5],P.__data[7]=0,P.__data[8]=Z.elements[6],P.__data[9]=Z.elements[7],P.__data[10]=Z.elements[8],P.__data[11]=0):(Z.toArray(P.__data,$),$+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(_,b,v,I){const T=_.value,w=b+"_"+v;if(I[w]===void 0)return typeof T=="number"||typeof T=="boolean"?I[w]=T:I[w]=T.clone(),!0;{const U=I[w];if(typeof T=="number"||typeof T=="boolean"){if(U!==T)return I[w]=T,!0}else if(U.equals(T)===!1)return U.copy(T),!0}return!1}function g(_){const b=_.uniforms;let v=0;const I=16;for(let w=0,U=b.length;w<U;w++){const y=Array.isArray(b[w])?b[w]:[b[w]];for(let M=0,P=y.length;M<P;M++){const F=y[M],k=Array.isArray(F.value)?F.value:[F.value];for(let $=0,se=k.length;$<se;$++){const Z=k[$],J=x(Z),V=v%I,he=V%J.boundary,B=V+he;v+=he,B!==0&&I-B<J.storage&&(v+=I-B),F.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=J.storage}}}const T=v%I;return T>0&&(v+=I-T),_.__size=v,_.__cache={},this}function x(_){const b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),b}function m(_){const b=_.target;b.removeEventListener("dispose",m);const v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(const _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}class Ks{constructor(e={}){const{canvas:t=C_(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,d=null;const _=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Yt,this.toneMapping=fs,this.toneMappingExposure=1;const v=this;let I=!1,T=0,w=0,U=null,y=-1,M=null;const P=new Lt,F=new Lt;let k=null;const $=new ct(0);let se=0,Z=t.width,J=t.height,V=1,he=null,B=null;const W=new Lt(0,0,Z,J),X=new Lt(0,0,Z,J);let pe=!1;const oe=new hm;let Se=!1,Ae=!1;const Me=new Rt,ze=new Rt,We=new ie,Xe=new Lt,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let R=!1;function O(){return U===null?V:1}let C=i;function ve(D,te){return t.getContext(D,te)}try{const D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${$u}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),C===null){const te="webgl2";if(C=ve(te,D),C===null)throw ve(te)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let le,ce,xe,be,de,E,S,L,Y,Q,re,De,Ce,Ie,ae,ee,_e,N,z,q,Re,Ue,Ge,H;function Pe(){le=new XM(C),le.init(),Ue=new Pb(C,le),ce=new kM(C,le,e,Ue),xe=new Ab(C,le),ce.reverseDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),be=new qM(C),de=new fb,E=new Rb(C,le,xe,de,ce,Ue,be),S=new HM(v),L=new WM(v),Y=new tx(C),Ge=new OM(C,Y),Q=new YM(C,Y,be,Ge),re=new jM(C,Q,Y,be),z=new KM(C,ce,E),ee=new zM(de),De=new hb(v,S,L,le,ce,Ge,ee),Ce=new Bb(v,de),Ie=new pb,ae=new yb(le),N=new NM(v,S,L,xe,re,p,l),_e=new Eb(v,re,ce),H=new kb(C,be,ce,xe),q=new BM(C,le,be),Re=new $M(C,le,be),be.programs=De.programs,v.capabilities=ce,v.extensions=le,v.properties=de,v.renderLists=Ie,v.shadowMap=_e,v.state=xe,v.info=be}Pe();const fe=new Nb(v,C);this.xr=fe,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const D=le.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=le.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(D){D!==void 0&&(V=D,this.setSize(Z,J,!1))},this.getSize=function(D){return D.set(Z,J)},this.setSize=function(D,te,me=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=D,J=te,t.width=Math.floor(D*V),t.height=Math.floor(te*V),me===!0&&(t.style.width=D+"px",t.style.height=te+"px"),this.setViewport(0,0,D,te)},this.getDrawingBufferSize=function(D){return D.set(Z*V,J*V).floor()},this.setDrawingBufferSize=function(D,te,me){Z=D,J=te,V=me,t.width=Math.floor(D*me),t.height=Math.floor(te*me),this.setViewport(0,0,D,te)},this.getCurrentViewport=function(D){return D.copy(P)},this.getViewport=function(D){return D.copy(W)},this.setViewport=function(D,te,me,ge){D.isVector4?W.set(D.x,D.y,D.z,D.w):W.set(D,te,me,ge),xe.viewport(P.copy(W).multiplyScalar(V).round())},this.getScissor=function(D){return D.copy(X)},this.setScissor=function(D,te,me,ge){D.isVector4?X.set(D.x,D.y,D.z,D.w):X.set(D,te,me,ge),xe.scissor(F.copy(X).multiplyScalar(V).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(D){xe.setScissorTest(pe=D)},this.setOpaqueSort=function(D){he=D},this.setTransparentSort=function(D){B=D},this.getClearColor=function(D){return D.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor.apply(N,arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha.apply(N,arguments)},this.clear=function(D=!0,te=!0,me=!0){let ge=0;if(D){let ne=!1;if(U!==null){const A=U.texture.format;ne=A===Qu||A===Ju||A===Zu}if(ne){const A=U.texture.type,G=A===Hi||A===Gs||A===Io||A===kr||A===Ku||A===ju,K=N.getClearColor(),j=N.getClearAlpha(),ye=K.r,Te=K.g,we=K.b;G?(g[0]=ye,g[1]=Te,g[2]=we,g[3]=j,C.clearBufferuiv(C.COLOR,0,g)):(x[0]=ye,x[1]=Te,x[2]=we,x[3]=j,C.clearBufferiv(C.COLOR,0,x))}else ge|=C.COLOR_BUFFER_BIT}te&&(ge|=C.DEPTH_BUFFER_BIT),me&&(ge|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(ge)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),Ie.dispose(),ae.dispose(),de.dispose(),S.dispose(),L.dispose(),re.dispose(),Ge.dispose(),H.dispose(),De.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",vs),fe.removeEventListener("sessionend",Jt),On.stop()};function ue(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const D=be.autoReset,te=_e.enabled,me=_e.autoUpdate,ge=_e.needsUpdate,ne=_e.type;Pe(),be.autoReset=D,_e.enabled=te,_e.autoUpdate=me,_e.needsUpdate=ge,_e.type=ne}function Oe(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function je(D){const te=D.target;te.removeEventListener("dispose",je),lt(te)}function lt(D){bt(D),de.remove(D)}function bt(D){const te=de.get(D).programs;te!==void 0&&(te.forEach(function(me){De.releaseProgram(me)}),D.isShaderMaterial&&De.releaseShaderCache(D))}this.renderBufferDirect=function(D,te,me,ge,ne,A){te===null&&(te=Ee);const G=ne.isMesh&&ne.matrixWorld.determinant()<0,K=bl(D,te,me,ge,ne);xe.setMaterial(ge,G);let j=me.index,ye=1;if(ge.wireframe===!0){if(j=Q.getWireframeAttribute(me),j===void 0)return;ye=2}const Te=me.drawRange,we=me.attributes.position;let Ve=Te.start*ye,Ye=(Te.start+Te.count)*ye;A!==null&&(Ve=Math.max(Ve,A.start*ye),Ye=Math.min(Ye,(A.start+A.count)*ye)),j!==null?(Ve=Math.max(Ve,0),Ye=Math.min(Ye,j.count)):we!=null&&(Ve=Math.max(Ve,0),Ye=Math.min(Ye,we.count));const Ze=Ye-Ve;if(Ze<0||Ze===1/0)return;Ge.setup(ne,ge,K,me,j);let pt,et=q;if(j!==null&&(pt=Y.get(j),et=Re,et.setIndex(pt)),ne.isMesh)ge.wireframe===!0?(xe.setLineWidth(ge.wireframeLinewidth*O()),et.setMode(C.LINES)):et.setMode(C.TRIANGLES);else if(ne.isLine){let He=ge.linewidth;He===void 0&&(He=1),xe.setLineWidth(He*O()),ne.isLineSegments?et.setMode(C.LINES):ne.isLineLoop?et.setMode(C.LINE_LOOP):et.setMode(C.LINE_STRIP)}else ne.isPoints?et.setMode(C.POINTS):ne.isSprite&&et.setMode(C.TRIANGLES);if(ne.isBatchedMesh)if(ne._multiDrawInstances!==null)et.renderMultiDrawInstances(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount,ne._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))et.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{const He=ne._multiDrawStarts,Mt=ne._multiDrawCounts,ot=ne._multiDrawCount,kn=j?Y.get(j).bytesPerElement:1,tr=de.get(ge).currentProgram.getUniforms();for(let En=0;En<ot;En++)tr.setValue(C,"_gl_DrawID",En),et.render(He[En]/kn,Mt[En])}else if(ne.isInstancedMesh)et.renderInstances(Ve,Ze,ne.count);else if(me.isInstancedBufferGeometry){const He=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,Mt=Math.min(me.instanceCount,He);et.renderInstances(Ve,Ze,Mt)}else et.render(Ve,Ze)};function st(D,te,me){D.transparent===!0&&D.side===Wn&&D.forceSinglePass===!1?(D.side=bn,D.needsUpdate=!0,er(D,te,me),D.side=zi,D.needsUpdate=!0,er(D,te,me),D.side=Wn):er(D,te,me)}this.compile=function(D,te,me=null){me===null&&(me=D),d=ae.get(me),d.init(te),b.push(d),me.traverseVisible(function(ne){ne.isLight&&ne.layers.test(te.layers)&&(d.pushLight(ne),ne.castShadow&&d.pushShadow(ne))}),D!==me&&D.traverseVisible(function(ne){ne.isLight&&ne.layers.test(te.layers)&&(d.pushLight(ne),ne.castShadow&&d.pushShadow(ne))}),d.setupLights();const ge=new Set;return D.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;const A=ne.material;if(A)if(Array.isArray(A))for(let G=0;G<A.length;G++){const K=A[G];st(K,me,ne),ge.add(K)}else st(A,me,ne),ge.add(A)}),b.pop(),d=null,ge},this.compileAsync=function(D,te,me=null){const ge=this.compile(D,te,me);return new Promise(ne=>{function A(){if(ge.forEach(function(G){de.get(G).currentProgram.isReady()&&ge.delete(G)}),ge.size===0){ne(D);return}setTimeout(A,10)}le.get("KHR_parallel_shader_compile")!==null?A():setTimeout(A,10)})};let Nt=null;function hn(D){Nt&&Nt(D)}function vs(){On.stop()}function Jt(){On.start()}const On=new fm;On.setAnimationLoop(hn),typeof self<"u"&&On.setContext(self),this.setAnimationLoop=function(D){Nt=D,fe.setAnimationLoop(D),D===null?On.stop():On.start()},fe.addEventListener("sessionstart",vs),fe.addEventListener("sessionend",Jt),this.render=function(D,te){if(te!==void 0&&te.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(te),te=fe.getCamera()),D.isScene===!0&&D.onBeforeRender(v,D,te,U),d=ae.get(D,b.length),d.init(te),b.push(d),ze.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),oe.setFromProjectionMatrix(ze),Ae=this.localClippingEnabled,Se=ee.init(this.clippingPlanes,Ae),m=Ie.get(D,_.length),m.init(),_.push(m),fe.enabled===!0&&fe.isPresenting===!0){const A=v.xr.getDepthSensingMesh();A!==null&&ii(A,te,-1/0,v.sortObjects)}ii(D,te,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(he,B),R=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,R&&N.addToRenderList(m,D),this.info.render.frame++,Se===!0&&ee.beginShadows();const me=d.state.shadowsArray;_e.render(me,D,te),Se===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const ge=m.opaque,ne=m.transmissive;if(d.setupLights(),te.isArrayCamera){const A=te.cameras;if(ne.length>0)for(let G=0,K=A.length;G<K;G++){const j=A[G];Qs(ge,ne,D,j)}R&&N.render(D);for(let G=0,K=A.length;G<K;G++){const j=A[G];Js(m,D,j,j.viewport)}}else ne.length>0&&Qs(ge,ne,D,te),R&&N.render(D),Js(m,D,te);U!==null&&(E.updateMultisampleRenderTarget(U),E.updateRenderTargetMipmap(U)),D.isScene===!0&&D.onAfterRender(v,D,te),Ge.resetDefaultState(),y=-1,M=null,b.pop(),b.length>0?(d=b[b.length-1],Se===!0&&ee.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function ii(D,te,me,ge){if(D.visible===!1)return;if(D.layers.test(te.layers)){if(D.isGroup)me=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(te);else if(D.isLight)d.pushLight(D),D.castShadow&&d.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||oe.intersectsSprite(D)){ge&&Xe.setFromMatrixPosition(D.matrixWorld).applyMatrix4(ze);const G=re.update(D),K=D.material;K.visible&&m.push(D,G,K,me,Xe.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||oe.intersectsObject(D))){const G=re.update(D),K=D.material;if(ge&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Xe.copy(D.boundingSphere.center)):(G.boundingSphere===null&&G.computeBoundingSphere(),Xe.copy(G.boundingSphere.center)),Xe.applyMatrix4(D.matrixWorld).applyMatrix4(ze)),Array.isArray(K)){const j=G.groups;for(let ye=0,Te=j.length;ye<Te;ye++){const we=j[ye],Ve=K[we.materialIndex];Ve&&Ve.visible&&m.push(D,G,Ve,me,Xe.z,we)}}else K.visible&&m.push(D,G,K,me,Xe.z,null)}}const A=D.children;for(let G=0,K=A.length;G<K;G++)ii(A[G],te,me,ge)}function Js(D,te,me,ge){const ne=D.opaque,A=D.transmissive,G=D.transparent;d.setupLightsView(me),Se===!0&&ee.setGlobalState(v.clippingPlanes,me),ge&&xe.viewport(P.copy(ge)),ne.length>0&&Bn(ne,te,me),A.length>0&&Bn(A,te,me),G.length>0&&Bn(G,te,me),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Qs(D,te,me,ge){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ge.id]===void 0&&(d.state.transmissionRenderTarget[ge.id]=new Ws(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?Bo:Hi,minFilter:ls,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));const A=d.state.transmissionRenderTarget[ge.id],G=ge.viewport||P;A.setSize(G.z,G.w);const K=v.getRenderTarget();v.setRenderTarget(A),v.getClearColor($),se=v.getClearAlpha(),se<1&&v.setClearColor(16777215,.5),v.clear(),R&&N.render(me);const j=v.toneMapping;v.toneMapping=fs;const ye=ge.viewport;if(ge.viewport!==void 0&&(ge.viewport=void 0),d.setupLightsView(ge),Se===!0&&ee.setGlobalState(v.clippingPlanes,ge),Bn(D,me,ge),E.updateMultisampleRenderTarget(A),E.updateRenderTargetMipmap(A),le.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let we=0,Ve=te.length;we<Ve;we++){const Ye=te[we],Ze=Ye.object,pt=Ye.geometry,et=Ye.material,He=Ye.group;if(et.side===Wn&&Ze.layers.test(ge.layers)){const Mt=et.side;et.side=bn,et.needsUpdate=!0,Go(Ze,me,ge,pt,et,He),et.side=Mt,et.needsUpdate=!0,Te=!0}}Te===!0&&(E.updateMultisampleRenderTarget(A),E.updateRenderTargetMipmap(A))}v.setRenderTarget(K),v.setClearColor($,se),ye!==void 0&&(ge.viewport=ye),v.toneMapping=j}function Bn(D,te,me){const ge=te.isScene===!0?te.overrideMaterial:null;for(let ne=0,A=D.length;ne<A;ne++){const G=D[ne],K=G.object,j=G.geometry,ye=ge===null?G.material:ge,Te=G.group;K.layers.test(me.layers)&&Go(K,te,me,j,ye,Te)}}function Go(D,te,me,ge,ne,A){D.onBeforeRender(v,te,me,ge,ne,A),D.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),ne.onBeforeRender(v,te,me,ge,D,A),ne.transparent===!0&&ne.side===Wn&&ne.forceSinglePass===!1?(ne.side=bn,ne.needsUpdate=!0,v.renderBufferDirect(me,te,ge,ne,D,A),ne.side=zi,ne.needsUpdate=!0,v.renderBufferDirect(me,te,ge,ne,D,A),ne.side=Wn):v.renderBufferDirect(me,te,ge,ne,D,A),D.onAfterRender(v,te,me,ge,ne,A)}function er(D,te,me){te.isScene!==!0&&(te=Ee);const ge=de.get(D),ne=d.state.lights,A=d.state.shadowsArray,G=ne.state.version,K=De.getParameters(D,ne.state,A,te,me),j=De.getProgramCacheKey(K);let ye=ge.programs;ge.environment=D.isMeshStandardMaterial?te.environment:null,ge.fog=te.fog,ge.envMap=(D.isMeshStandardMaterial?L:S).get(D.envMap||ge.environment),ge.envMapRotation=ge.environment!==null&&D.envMap===null?te.environmentRotation:D.envMapRotation,ye===void 0&&(D.addEventListener("dispose",je),ye=new Map,ge.programs=ye);let Te=ye.get(j);if(Te!==void 0){if(ge.currentProgram===Te&&ge.lightsStateVersion===G)return Wo(D,K),Te}else K.uniforms=De.getUniforms(D),D.onBeforeCompile(K,v),Te=De.acquireProgram(K,j),ye.set(j,Te),ge.uniforms=K.uniforms;const we=ge.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(we.clippingPlanes=ee.uniform),Wo(D,K),ge.needsLights=El(D),ge.lightsStateVersion=G,ge.needsLights&&(we.ambientLightColor.value=ne.state.ambient,we.lightProbe.value=ne.state.probe,we.directionalLights.value=ne.state.directional,we.directionalLightShadows.value=ne.state.directionalShadow,we.spotLights.value=ne.state.spot,we.spotLightShadows.value=ne.state.spotShadow,we.rectAreaLights.value=ne.state.rectArea,we.ltc_1.value=ne.state.rectAreaLTC1,we.ltc_2.value=ne.state.rectAreaLTC2,we.pointLights.value=ne.state.point,we.pointLightShadows.value=ne.state.pointShadow,we.hemisphereLights.value=ne.state.hemi,we.directionalShadowMap.value=ne.state.directionalShadowMap,we.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,we.spotShadowMap.value=ne.state.spotShadowMap,we.spotLightMatrix.value=ne.state.spotLightMatrix,we.spotLightMap.value=ne.state.spotLightMap,we.pointShadowMap.value=ne.state.pointShadowMap,we.pointShadowMatrix.value=ne.state.pointShadowMatrix),ge.currentProgram=Te,ge.uniformsList=null,Te}function Kr(D){if(D.uniformsList===null){const te=D.currentProgram.getUniforms();D.uniformsList=Na.seqWithValue(te.seq,D.uniforms)}return D.uniformsList}function Wo(D,te){const me=de.get(D);me.outputColorSpace=te.outputColorSpace,me.batching=te.batching,me.batchingColor=te.batchingColor,me.instancing=te.instancing,me.instancingColor=te.instancingColor,me.instancingMorph=te.instancingMorph,me.skinning=te.skinning,me.morphTargets=te.morphTargets,me.morphNormals=te.morphNormals,me.morphColors=te.morphColors,me.morphTargetsCount=te.morphTargetsCount,me.numClippingPlanes=te.numClippingPlanes,me.numIntersection=te.numClipIntersection,me.vertexAlphas=te.vertexAlphas,me.vertexTangents=te.vertexTangents,me.toneMapping=te.toneMapping}function bl(D,te,me,ge,ne){te.isScene!==!0&&(te=Ee),E.resetTextureUnits();const A=te.fog,G=ge.isMeshStandardMaterial?te.environment:null,K=U===null?v.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Yr,j=(ge.isMeshStandardMaterial?L:S).get(ge.envMap||G),ye=ge.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,Te=!!me.attributes.tangent&&(!!ge.normalMap||ge.anisotropy>0),we=!!me.morphAttributes.position,Ve=!!me.morphAttributes.normal,Ye=!!me.morphAttributes.color;let Ze=fs;ge.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ze=v.toneMapping);const pt=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,et=pt!==void 0?pt.length:0,He=de.get(ge),Mt=d.state.lights;if(Se===!0&&(Ae===!0||D!==M)){const Dn=D===M&&ge.id===y;ee.setState(ge,D,Dn)}let ot=!1;ge.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Mt.state.version||He.outputColorSpace!==K||ne.isBatchedMesh&&He.batching===!1||!ne.isBatchedMesh&&He.batching===!0||ne.isBatchedMesh&&He.batchingColor===!0&&ne.colorTexture===null||ne.isBatchedMesh&&He.batchingColor===!1&&ne.colorTexture!==null||ne.isInstancedMesh&&He.instancing===!1||!ne.isInstancedMesh&&He.instancing===!0||ne.isSkinnedMesh&&He.skinning===!1||!ne.isSkinnedMesh&&He.skinning===!0||ne.isInstancedMesh&&He.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&He.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&He.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&He.instancingMorph===!1&&ne.morphTexture!==null||He.envMap!==j||ge.fog===!0&&He.fog!==A||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ee.numPlanes||He.numIntersection!==ee.numIntersection)||He.vertexAlphas!==ye||He.vertexTangents!==Te||He.morphTargets!==we||He.morphNormals!==Ve||He.morphColors!==Ye||He.toneMapping!==Ze||He.morphTargetsCount!==et)&&(ot=!0):(ot=!0,He.__version=ge.version);let kn=He.currentProgram;ot===!0&&(kn=er(ge,te,ne));let tr=!1,En=!1,jr=!1;const St=kn.getUniforms(),si=He.uniforms;if(xe.useProgram(kn.program)&&(tr=!0,En=!0,jr=!0),ge.id!==y&&(y=ge.id,En=!0),tr||M!==D){xe.buffers.depth.getReversed()?(Me.copy(D.projectionMatrix),P_(Me),D_(Me),St.setValue(C,"projectionMatrix",Me)):St.setValue(C,"projectionMatrix",D.projectionMatrix),St.setValue(C,"viewMatrix",D.matrixWorldInverse);const $i=St.map.cameraPosition;$i!==void 0&&$i.setValue(C,We.setFromMatrixPosition(D.matrixWorld)),ce.logarithmicDepthBuffer&&St.setValue(C,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ge.isMeshPhongMaterial||ge.isMeshToonMaterial||ge.isMeshLambertMaterial||ge.isMeshBasicMaterial||ge.isMeshStandardMaterial||ge.isShaderMaterial)&&St.setValue(C,"isOrthographic",D.isOrthographicCamera===!0),M!==D&&(M=D,En=!0,jr=!0)}if(ne.isSkinnedMesh){St.setOptional(C,ne,"bindMatrix"),St.setOptional(C,ne,"bindMatrixInverse");const Dn=ne.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),St.setValue(C,"boneTexture",Dn.boneTexture,E))}ne.isBatchedMesh&&(St.setOptional(C,ne,"batchingTexture"),St.setValue(C,"batchingTexture",ne._matricesTexture,E),St.setOptional(C,ne,"batchingIdTexture"),St.setValue(C,"batchingIdTexture",ne._indirectTexture,E),St.setOptional(C,ne,"batchingColorTexture"),ne._colorsTexture!==null&&St.setValue(C,"batchingColorTexture",ne._colorsTexture,E));const Zr=me.morphAttributes;if((Zr.position!==void 0||Zr.normal!==void 0||Zr.color!==void 0)&&z.update(ne,me,kn),(En||He.receiveShadow!==ne.receiveShadow)&&(He.receiveShadow=ne.receiveShadow,St.setValue(C,"receiveShadow",ne.receiveShadow)),ge.isMeshGouraudMaterial&&ge.envMap!==null&&(si.envMap.value=j,si.flipEnvMap.value=j.isCubeTexture&&j.isRenderTargetTexture===!1?-1:1),ge.isMeshStandardMaterial&&ge.envMap===null&&te.environment!==null&&(si.envMapIntensity.value=te.environmentIntensity),En&&(St.setValue(C,"toneMappingExposure",v.toneMappingExposure),He.needsLights&&wl(si,jr),A&&ge.fog===!0&&Ce.refreshFogUniforms(si,A),Ce.refreshMaterialUniforms(si,ge,V,J,d.state.transmissionRenderTarget[D.id]),Na.upload(C,Kr(He),si,E)),ge.isShaderMaterial&&ge.uniformsNeedUpdate===!0&&(Na.upload(C,Kr(He),si,E),ge.uniformsNeedUpdate=!1),ge.isSpriteMaterial&&St.setValue(C,"center",ne.center),St.setValue(C,"modelViewMatrix",ne.modelViewMatrix),St.setValue(C,"normalMatrix",ne.normalMatrix),St.setValue(C,"modelMatrix",ne.matrixWorld),ge.isShaderMaterial||ge.isRawShaderMaterial){const Dn=ge.uniformsGroups;for(let $i=0,qi=Dn.length;$i<qi;$i++){const fh=Dn[$i];H.update(fh,kn),H.bind(fh,kn)}}return kn}function wl(D,te){D.ambientLightColor.needsUpdate=te,D.lightProbe.needsUpdate=te,D.directionalLights.needsUpdate=te,D.directionalLightShadows.needsUpdate=te,D.pointLights.needsUpdate=te,D.pointLightShadows.needsUpdate=te,D.spotLights.needsUpdate=te,D.spotLightShadows.needsUpdate=te,D.rectAreaLights.needsUpdate=te,D.hemisphereLights.needsUpdate=te}function El(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(D,te,me){de.get(D.texture).__webglTexture=te,de.get(D.depthTexture).__webglTexture=me;const ge=de.get(D);ge.__hasExternalTextures=!0,ge.__autoAllocateDepthBuffer=me===void 0,ge.__autoAllocateDepthBuffer||le.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ge.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,te){const me=de.get(D);me.__webglFramebuffer=te,me.__useDefaultFramebuffer=te===void 0},this.setRenderTarget=function(D,te=0,me=0){U=D,T=te,w=me;let ge=!0,ne=null,A=!1,G=!1;if(D){const j=de.get(D);if(j.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(C.FRAMEBUFFER,null),ge=!1;else if(j.__webglFramebuffer===void 0)E.setupRenderTarget(D);else if(j.__hasExternalTextures)E.rebindTextures(D,de.get(D.texture).__webglTexture,de.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const we=D.depthTexture;if(j.__boundDepthTexture!==we){if(we!==null&&de.has(we)&&(D.width!==we.image.width||D.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(D)}}const ye=D.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(G=!0);const Te=de.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Te[te])?ne=Te[te][me]:ne=Te[te],A=!0):D.samples>0&&E.useMultisampledRTT(D)===!1?ne=de.get(D).__webglMultisampledFramebuffer:Array.isArray(Te)?ne=Te[me]:ne=Te,P.copy(D.viewport),F.copy(D.scissor),k=D.scissorTest}else P.copy(W).multiplyScalar(V).floor(),F.copy(X).multiplyScalar(V).floor(),k=pe;if(xe.bindFramebuffer(C.FRAMEBUFFER,ne)&&ge&&xe.drawBuffers(D,ne),xe.viewport(P),xe.scissor(F),xe.setScissorTest(k),A){const j=de.get(D.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+te,j.__webglTexture,me)}else if(G){const j=de.get(D.texture),ye=te||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,j.__webglTexture,me||0,ye)}y=-1},this.readRenderTargetPixels=function(D,te,me,ge,ne,A,G){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let K=de.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&G!==void 0&&(K=K[G]),K){xe.bindFramebuffer(C.FRAMEBUFFER,K);try{const j=D.texture,ye=j.format,Te=j.type;if(!ce.textureFormatReadable(ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ce.textureTypeReadable(Te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=D.width-ge&&me>=0&&me<=D.height-ne&&C.readPixels(te,me,ge,ne,Ue.convert(ye),Ue.convert(Te),A)}finally{const j=U!==null?de.get(U).__webglFramebuffer:null;xe.bindFramebuffer(C.FRAMEBUFFER,j)}}},this.readRenderTargetPixelsAsync=async function(D,te,me,ge,ne,A,G){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let K=de.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&G!==void 0&&(K=K[G]),K){const j=D.texture,ye=j.format,Te=j.type;if(!ce.textureFormatReadable(ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ce.textureTypeReadable(Te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(te>=0&&te<=D.width-ge&&me>=0&&me<=D.height-ne){xe.bindFramebuffer(C.FRAMEBUFFER,K);const we=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,we),C.bufferData(C.PIXEL_PACK_BUFFER,A.byteLength,C.STREAM_READ),C.readPixels(te,me,ge,ne,Ue.convert(ye),Ue.convert(Te),0);const Ve=U!==null?de.get(U).__webglFramebuffer:null;xe.bindFramebuffer(C.FRAMEBUFFER,Ve);const Ye=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await R_(C,Ye,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,we),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,A),C.deleteBuffer(we),C.deleteSync(Ye),A}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,te=null,me=0){D.isTexture!==!0&&(ho("WebGLRenderer: copyFramebufferToTexture function signature has changed."),te=arguments[0]||null,D=arguments[1]);const ge=Math.pow(2,-me),ne=Math.floor(D.image.width*ge),A=Math.floor(D.image.height*ge),G=te!==null?te.x:0,K=te!==null?te.y:0;E.setTexture2D(D,0),C.copyTexSubImage2D(C.TEXTURE_2D,me,0,0,G,K,ne,A),xe.unbindTexture()},this.copyTextureToTexture=function(D,te,me=null,ge=null,ne=0){D.isTexture!==!0&&(ho("WebGLRenderer: copyTextureToTexture function signature has changed."),ge=arguments[0]||null,D=arguments[1],te=arguments[2],ne=arguments[3]||0,me=null);let A,G,K,j,ye,Te,we,Ve,Ye;const Ze=D.isCompressedTexture?D.mipmaps[ne]:D.image;me!==null?(A=me.max.x-me.min.x,G=me.max.y-me.min.y,K=me.isBox3?me.max.z-me.min.z:1,j=me.min.x,ye=me.min.y,Te=me.isBox3?me.min.z:0):(A=Ze.width,G=Ze.height,K=Ze.depth||1,j=0,ye=0,Te=0),ge!==null?(we=ge.x,Ve=ge.y,Ye=ge.z):(we=0,Ve=0,Ye=0);const pt=Ue.convert(te.format),et=Ue.convert(te.type);let He;te.isData3DTexture?(E.setTexture3D(te,0),He=C.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?(E.setTexture2DArray(te,0),He=C.TEXTURE_2D_ARRAY):(E.setTexture2D(te,0),He=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,te.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,te.unpackAlignment);const Mt=C.getParameter(C.UNPACK_ROW_LENGTH),ot=C.getParameter(C.UNPACK_IMAGE_HEIGHT),kn=C.getParameter(C.UNPACK_SKIP_PIXELS),tr=C.getParameter(C.UNPACK_SKIP_ROWS),En=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Ze.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ze.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,j),C.pixelStorei(C.UNPACK_SKIP_ROWS,ye),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Te);const jr=D.isDataArrayTexture||D.isData3DTexture,St=te.isDataArrayTexture||te.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){const si=de.get(D),Zr=de.get(te),Dn=de.get(si.__renderTarget),$i=de.get(Zr.__renderTarget);xe.bindFramebuffer(C.READ_FRAMEBUFFER,Dn.__webglFramebuffer),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,$i.__webglFramebuffer);for(let qi=0;qi<K;qi++)jr&&C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,de.get(D).__webglTexture,ne,Te+qi),D.isDepthTexture?(St&&C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,de.get(te).__webglTexture,ne,Ye+qi),C.blitFramebuffer(j,ye,A,G,we,Ve,A,G,C.DEPTH_BUFFER_BIT,C.NEAREST)):St?C.copyTexSubImage3D(He,ne,we,Ve,Ye+qi,j,ye,A,G):C.copyTexSubImage2D(He,ne,we,Ve,Ye+qi,j,ye,A,G);xe.bindFramebuffer(C.READ_FRAMEBUFFER,null),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else St?D.isDataTexture||D.isData3DTexture?C.texSubImage3D(He,ne,we,Ve,Ye,A,G,K,pt,et,Ze.data):te.isCompressedArrayTexture?C.compressedTexSubImage3D(He,ne,we,Ve,Ye,A,G,K,pt,Ze.data):C.texSubImage3D(He,ne,we,Ve,Ye,A,G,K,pt,et,Ze):D.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ne,we,Ve,A,G,pt,et,Ze.data):D.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ne,we,Ve,Ze.width,Ze.height,pt,Ze.data):C.texSubImage2D(C.TEXTURE_2D,ne,we,Ve,A,G,pt,et,Ze);C.pixelStorei(C.UNPACK_ROW_LENGTH,Mt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ot),C.pixelStorei(C.UNPACK_SKIP_PIXELS,kn),C.pixelStorei(C.UNPACK_SKIP_ROWS,tr),C.pixelStorei(C.UNPACK_SKIP_IMAGES,En),ne===0&&te.generateMipmaps&&C.generateMipmap(He),xe.unbindTexture()},this.copyTextureToTexture3D=function(D,te,me=null,ge=null,ne=0){return D.isTexture!==!0&&(ho("WebGLRenderer: copyTextureToTexture3D function signature has changed."),me=arguments[0]||null,ge=arguments[1]||null,D=arguments[2],te=arguments[3],ne=arguments[4]||0),ho('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,te,me,ge,ne)},this.initRenderTarget=function(D){de.get(D).__webglFramebuffer===void 0&&E.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?E.setTextureCube(D,0):D.isData3DTexture?E.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?E.setTexture2DArray(D,0):E.setTexture2D(D,0),xe.unbindTexture()},this.resetState=function(){T=0,w=0,U=null,xe.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}class js extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class _m extends zo{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ka=new ie,ja=new ie,Qf=new Rt,oo=new Ml,ma=new yl,fc=new ie,ed=new ie;class zb extends wn{constructor(e=new Xi,t=new _m){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Ka.fromBufferAttribute(t,s-1),ja.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ka.distanceTo(ja);e.setAttribute("lineDistance",new Ni(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ma.copy(i.boundingSphere),ma.applyMatrix4(s),ma.radius+=r,e.ray.intersectsSphere(ma)===!1)return;Qf.copy(s).invert(),oo.copy(e.ray).applyMatrix4(Qf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){const d=u.getX(x),_=u.getX(x+1),b=ga(this,e,oo,l,d,_);b&&t.push(b)}if(this.isLineLoop){const x=u.getX(g-1),m=u.getX(p),d=ga(this,e,oo,l,x,m);d&&t.push(d)}}else{const p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){const d=ga(this,e,oo,l,x,x+1);d&&t.push(d)}if(this.isLineLoop){const x=ga(this,e,oo,l,g-1,p);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ga(n,e,t,i,s,r){const o=n.geometry.attributes.position;if(Ka.fromBufferAttribute(o,s),ja.fromBufferAttribute(o,r),t.distanceSqToSegment(Ka,ja,fc,ed)>i)return;fc.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(fc);if(!(l<e.near||l>e.far))return{distance:l,point:ed.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}class Hb extends zb{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class gi extends vn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}const td=new Rt;class Vb{constructor(e,t,i=0,s=1/0){this.ray=new Ml(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new th,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return td.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(td),this}intersectObject(e,t=!0,i=[]){return wu(e,this,i,t),i.sort(nd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)wu(e[s],this,i,t);return i.sort(nd),i}}function nd(n,e){return n.distance-e.distance}function wu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)wu(r[o],e,t,!0)}}class id{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(on(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Gb extends $s{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$u}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$u);const cs={none:{bg:"rgba(0,0,0,0)",headerBg:"rgba(18,18,42,0.65)",text:"#e8f2ff",textHeader:"#6a90b8",border:"#2a3a50",accent:"#40a0f0",rowAlt:"rgba(255,255,255,0.018)"},phosphor:{bg:"#060d06",headerBg:"#030703",text:"#33ff33",textHeader:"#00cc00",border:"#0a250a",accent:"#80ff80",rowAlt:"rgba(51,255,51,0.025)"},amber:{bg:"#0a0700",headerBg:"#060400",text:"#ffb000",textHeader:"#ffd000",border:"#2a1500",accent:"#ffd060",rowAlt:"rgba(255,176,0,0.025)"},paper:{bg:"rgba(0,0,0,0)",headerBg:"rgba(255,255,255,0.65)",text:"#222222",textHeader:"#158cba",border:"#bfc8d4",accent:"#158cba",rowAlt:"rgba(21,140,186,0.04)"}},yt=30,Eu=12,xm=10,Oa=14,ym=5;function Za(){return`${Eu}px system-ui, -apple-system, sans-serif`}function Mm(n,e,t){const i=String(e??"");if(!i)return[""];const s=i.split(/\s+/).filter(Boolean);if(s.length===0)return[""];const r=[];let o="";for(const a of s){const l=o?o+" "+a:a;!o||n.measureText(l).width<=t?o=l:(r.push(o),o=a)}return o&&r.push(o),r.length?r:[""]}function Wb(n,e){return Math.max(e,n*Oa+ym*2)}function ih(n,e){const t=new Array(e+1);t[0]=0;for(let i=0;i<e;i++)t[i+1]=t[i]+(n[i]??0);return t}function Ja(n,e){if(e<=0)return 0;let t=0,i=n.length-1;for(;t<i;){const s=t+i+1>>1;n[s]<=e?t=s:i=s-1}return t}const Sm=28;function Xb(n,e){if(typeof e=="function")return e(n);const t=n.filter(s=>s!=null&&s!=="");if(e==="count")return t.length;const i=t.map(s=>Number(s)).filter(s=>!Number.isNaN(s));if(i.length===0)return null;switch(e){case"sum":return i.reduce((s,r)=>s+r,0);case"avg":return i.reduce((s,r)=>s+r,0)/i.length;case"min":return Math.min(...i);case"max":return Math.max(...i)}}function Yb(n,e){const t=n.getContext("2d");if(!t)return;const i=e.dpr&&e.dpr>0?e.dpr:1;t.setTransform(i,0,0,i,0,0);const s=n.width/i,r=n.height/i,o=cs[e.theme]??cs.none,{cols:a,rows:l,pinnedRows:c,rowHeight:u,scrollY:h,scrollX:f,glow:p}=e;t.clearRect(0,0,s,r),t.fillStyle=o.bg,t.fillRect(0,0,s,r),t.save(),t.beginPath(),t.rect(0,0,s,r),t.clip();const g=c.length*u,x=e.aggregateRow?Sm:0,m=r-yt-g-x;t.fillStyle=o.headerBg,t.fillRect(0,0,s,yt),t.textBaseline="middle",t.textAlign="left";let d=-f;for(let B=0;B<a.length;B++){const W=a[B];if(d+W.width<=0){d+=W.width;continue}if(d>=s)break;const X=!!e.colFilters[W.colId],pe=e.sorts.findIndex(Ae=>Ae.colId===W.colId),oe=pe>=0,Se=(W.colDef.headerName??W.colId).toUpperCase();if(t.save(),t.beginPath(),t.rect(d,0,W.width,yt),t.clip(),t.font=`bold ${xm}px system-ui, -apple-system, sans-serif`,t.fillStyle=X?o.accent:o.textHeader,p?(t.shadowColor=o.textHeader,t.shadowBlur=10,t.fillText(Se,d+8,yt/2),t.shadowBlur=4,t.fillText(Se,d+8,yt/2),t.shadowBlur=0):t.fillText(Se,d+8,yt/2),oe){const Ae=t.measureText(Se).width;t.font="8px system-ui, -apple-system, sans-serif",t.fillStyle=o.accent;const Me=e.sorts[pe].dir==="asc"?"▲":"▼";t.fillText(e.sorts.length>1?`${Me}${pe+1}`:Me,d+8+Ae+4,yt/2)}if(W.colDef.filter&&(t.font="13px system-ui, -apple-system, sans-serif",t.fillStyle=X?o.accent:o.textHeader,t.globalAlpha=X?1:.38,t.fillText("⌕",d+W.width-20-(e.columnMenu?Vr:0),yt/2),t.globalAlpha=1),e.columnMenu&&W.width>Vr*2){t.fillStyle=o.textHeader,t.globalAlpha=.55;const Ae=d+W.width-13;for(const Me of[-4.5,0,4.5])t.beginPath(),t.arc(Ae,yt/2+Me,1.5,0,Math.PI*2),t.fill();t.globalAlpha=1}t.restore(),t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(d+W.width-.5,0),t.lineTo(d+W.width-.5,yt),t.stroke(),d+=W.width}t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(0,yt-.5),t.lineTo(s,yt-.5),t.stroke(),t.save(),t.beginPath(),t.rect(0,yt,s,m),t.clip();const _=e.rowHeights&&e.rowHeights.length===l.length?e.rowHeights:null,b=_?ih(_,l.length):null,v=B=>b?b[B]:B*u,I=B=>_?_[B]:u,T=b?Ja(b,h):Math.max(0,Math.floor(h/u));let w;if(b)for(w=T;w<l.length&&v(w)<h+m;)w++;else w=Math.min(l.length,Math.ceil((h+m)/u));const U=e.selectionAnchorRow??e.selectedRow,y=e.selectionAnchorCol??e.selectedCol,M=e.selectedRow>=0&&U>=0?Math.min(e.selectedRow,U):-1,P=e.selectedRow>=0&&U>=0?Math.max(e.selectedRow,U):-1,F=e.selectedCol>=0&&y>=0?Math.min(e.selectedCol,y):-1,k=e.selectedCol>=0&&y>=0?Math.max(e.selectedCol,y):-1,$=P>M||k>F;let se=Number.POSITIVE_INFINITY,Z=Number.NEGATIVE_INFINITY,J=Number.POSITIVE_INFINITY,V=Number.NEGATIVE_INFINITY;const he=(B,W,X,pe)=>{p?(t.shadowColor=pe,t.shadowBlur=12,t.fillText(B,W,X),t.shadowBlur=6,t.fillText(B,W,X),t.shadowBlur=2,t.fillText(B,W,X),t.shadowBlur=0):t.fillText(B,W,X)};for(let B=T;B<w;B++){const W=l[B],X=I(B),pe=yt+v(B)-h;B%2===1&&(t.fillStyle=o.rowAlt,t.fillRect(0,pe,s,X));const oe=B>=M&&B<=P;B===e.hoveredRow&&!oe&&(t.fillStyle="rgba(255,255,255,0.045)",t.fillRect(0,pe,s,X)),oe&&!$&&(t.fillStyle=dc(o.accent,.1),t.fillRect(0,pe,s,X)),t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(0,pe+X-.5),t.lineTo(s,pe+X-.5),t.stroke();let Se=-f;for(let Ae=0;Ae<a.length;Ae++){const Me=a[Ae];if(Se+Me.width<=0){Se+=Me.width;continue}if(Se>=s)break;const ze=oe&&Ae>=F&&Ae<=k;ze&&$&&(t.fillStyle=dc(o.accent,.14),t.fillRect(Se,pe,Me.width,X)),ze&&(Se<se&&(se=Se),Se+Me.width>Z&&(Z=Se+Me.width),pe<J&&(J=pe),pe+X>V&&(V=pe+X));const We=e.getCellStyle(Me,W),Xe=We.color??o.text,Ee=We.textAlign??"left",R=e.formatCell(Me,W);if(t.save(),t.beginPath(),t.rect(Se+1,pe,Me.width-2,X),t.clip(),t.font=Za(),t.fillStyle=Xe,t.textBaseline="middle",Me.colDef.wrap){t.textAlign="left";const O=Mm(t,R,Math.max(20,Me.width-16));let C=pe+ym+Oa/2;for(const ve of O){if(C-Oa/2>=pe+X)break;he(ve,Se+8,C,Xe),C+=Oa}}else{const O=Ee==="right"?Se+Me.width-8:Se+8;t.textAlign=Ee==="right"?"right":"left",he(R,O,pe+X/2,Xe)}t.restore(),B===e.selectedRow&&Ae===e.selectedCol&&(t.strokeStyle=o.accent,t.lineWidth=2,t.strokeRect(Se+1.5,pe+1.5,Me.width-3,X-3)),t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(Se+Me.width-.5,pe),t.lineTo(Se+Me.width-.5,pe+X),t.stroke(),Se+=Me.width}}if($&&se<Z&&J<V&&(t.strokeStyle=o.accent,t.lineWidth=2,t.strokeRect(se+.5,J+.5,Z-se-1,V-J-1)),t.restore(),c.length>0){const B=r-g-x;t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(0,B-.5),t.lineTo(s,B-.5),t.stroke();for(let W=0;W<c.length;W++){const X=c[W],pe=B+W*u;t.fillStyle="rgba(0,0,0,0.35)",t.fillRect(0,pe,s,u);let oe=-f;for(let Se=0;Se<a.length;Se++){const Ae=a[Se];if(oe+Ae.width<=0){oe+=Ae.width;continue}if(oe>=s)break;const Me=e.getCellStyle(Ae,X),ze=Me.color??o.text,We=Me.textAlign??"left",Xe=e.formatCell(Ae,X);t.save(),t.beginPath(),t.rect(oe+1,pe,Ae.width-2,u),t.clip(),t.font=`bold ${Eu}px system-ui, -apple-system, sans-serif`,t.fillStyle=ze,t.textBaseline="middle",We==="right"?(t.textAlign="right",t.fillText(Xe,oe+Ae.width-8,pe+u/2)):(t.textAlign="left",t.fillText(Xe,oe+8,pe+u/2)),t.restore(),t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(oe+Ae.width-.5,pe),t.lineTo(oe+Ae.width-.5,pe+u),t.stroke(),oe+=Ae.width}t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(0,pe+u-.5),t.lineTo(s,pe+u-.5),t.stroke()}}if(e.aggregateRow){const B=r-x;t.fillStyle=dc(o.accent,.1),t.fillRect(0,B,s,x),t.strokeStyle=o.accent,t.lineWidth=1.5,t.beginPath(),t.moveTo(0,B-.5),t.lineTo(s,B-.5),t.stroke();let W=-f;for(let X=0;X<a.length;X++){const pe=a[X];if(W+pe.width<=0){W+=pe.width;continue}if(W>=s)break;const Se=e.getCellStyle(pe,e.aggregateRow).textAlign??"left",Ae=e.aggregateRow[pe.colId]??"";t.save(),t.beginPath(),t.rect(W+1,B,pe.width-2,x),t.clip(),t.font=`bold ${Eu}px system-ui, -apple-system, sans-serif`,t.fillStyle=o.accent,t.textBaseline="middle",p&&(t.shadowColor=o.accent,t.shadowBlur=8),Se==="right"?(t.textAlign="right",t.fillText(Ae,W+pe.width-8,B+x/2)):(t.textAlign="left",t.fillText(Ae,W+8,B+x/2)),t.shadowBlur=0,t.restore(),t.strokeStyle=o.border,t.lineWidth=1,t.beginPath(),t.moveTo(W+pe.width-.5,B),t.lineTo(W+pe.width-.5,B+x),t.stroke(),W+=pe.width}}t.restore()}function dc(n,e){if(n.startsWith("rgba")||n.startsWith("rgb"))return n.replace(/[\d.]+\)$/,`${e})`);const t=parseInt(n.slice(1,3),16),i=parseInt(n.slice(3,5),16),s=parseInt(n.slice(5,7),16);return`rgba(${t},${i},${s},${e})`}const va=190,pc=34;function $b(n,e,t){const i=Math.max(4,Math.min(e,n-va-4)),s=yt+6,r=t?26:0;return{box:{x:i,y:s,w:va,h:pc},input:{x:i+9,y:s+5,w:va-18-r,h:pc-10},clear:t?{x:i+va-28,y:s,w:28,h:pc}:null}}const mc=(n,e,t,i=0)=>n>=t.x-i&&n<=t.x+t.w+i&&e>=t.y&&e<=t.y+t.h;function _a(n,e,t,i=1){return t.clear&&mc(n,e,t.clear,4*(i-1))?"clear":mc(n,e,t.input)?"input":mc(n,e,t.box)?"inside":"outside"}function qb(n,e,t,i,s){const{box:r,input:o,clear:a}=e;n.save(),n.fillStyle="rgba(8,12,22,0.94)",n.strokeStyle=s.accent,n.lineWidth=1,n.beginPath(),n.roundRect(r.x+.5,r.y+.5,r.w-1,r.h-1,4),n.fill(),n.stroke(),n.fillStyle="rgba(255,255,255,0.05)",n.beginPath(),n.roundRect(o.x,o.y,o.w,o.h,3),n.fill(),n.beginPath(),n.rect(o.x,o.y,o.w,o.h),n.clip(),n.font=Za(),n.textBaseline="middle";const l=o.y+o.h/2+1,c=5;if(t){n.fillStyle=s.text;const u=n.measureText(t).width,h=u>o.w-2*c-2?o.x+o.w-c-2-u:o.x+c;n.fillText(t,h,l),i&&(n.fillStyle=s.accent,n.fillRect(Math.min(h+u+1,o.x+o.w-c),o.y+4,1.5,o.h-8))}else n.fillStyle=s.textHeader,n.fillText("Filter…",o.x+c,l),i&&(n.fillStyle=s.accent,n.fillRect(o.x+c,o.y+4,1.5,o.h-8));n.restore(),a&&(n.save(),n.font=Za(),n.textBaseline="middle",n.textAlign="center",n.fillStyle=s.textHeader,n.fillText("✕",a.x+a.w/2,a.y+a.h/2+1),n.restore())}function Kb(n,e,t){const i=n-.5,s=e-.5,r=Math.abs(t),o=(i*i+s*s)*r;if(t<0){const c=.5*r,h=1/(1-2*(.5*(1+c)*c)),f=(i+i*(1+o)*o*-1)*h,p=(s+s*(1+o)*o*-1)*h;return[.5+f,.5+p]}const a=i*(1+o)*o,l=s*(1+o)*o;return[n+a,e+l]}function bm(n,e,t,i,s,r=t,o=i){const a=n/t,l=1-e/i,[c,u]=Kb(a,l,s);return c<0||c>1||u<0||u>1?[-1,-1]:[c*r,(1-u)*o]}function Ls(n,e){let t=0;for(let i=0;i<n;i++)t+=e[i].width;return t}const Vr=18;function sd(n,e,t,i=1,s=0){const r=e+t-s*i;return n>=r-24*i&&n<r}function rd(n,e,t,i=1){const s=e+t;return t>Vr*2&&n>=s-Vr*i&&n<s-6*i}function jb(n,e,t,i,s,r){const o=t.findIndex(g=>g.colId===s.colId);if(o<0)return;const a=t[o],l=Ls(o,t)-i;n.save(),n.beginPath(),n.rect(0,0,e,yt+40),n.clip(),n.globalAlpha=.45,n.fillStyle="#000",n.fillRect(l,0,a.width,yt),n.globalAlpha=1;const c=Math.min(Math.max(a.width,90),180),u=Math.max(0,Math.min(e-c,s.x-i-c/2)),h=s.hide?2:4,f=s.hide?"#e5484d":r.accent;n.globalAlpha=.92,n.fillStyle=r.headerBg,n.fillRect(u,h,c,yt-6),n.globalAlpha=1,n.strokeStyle=f,n.lineWidth=1.5,n.strokeRect(u+.5,h+.5,c-1,yt-7),n.font=`bold ${xm}px system-ui, -apple-system, sans-serif`,n.textBaseline="middle",n.textAlign="left",n.fillStyle=f;const p=s.hide?"✕ HIDE":(a.colDef.headerName??a.colId).toUpperCase();if(n.fillText(p,u+8,h+(yt-6)/2),!s.hide&&s.dropX!==null){const g=Math.max(1,Math.min(e-1,s.dropX-i));n.strokeStyle=r.accent,n.lineWidth=2.5,n.beginPath(),n.moveTo(g,1),n.lineTo(g,yt+30),n.stroke()}n.restore()}function od(n,e,t,i=1){const s=e+t;return n>=s-6*i&&n<=s+1*i}function Zb(n,e,t,i,s,r,o,a,l,c=!1,u){const h=n+l;let f=-1,p=0;for(let _=0;_<t.length;_++){if(h>=p&&h<p+t[_].width){f=_;break}p+=t[_].width}if(e<yt)return{area:"header",colIdx:f,rowIdx:-1};const g=c?Sm:0;if(g>0&&e>=o-g)return{area:"agg",colIdx:f,rowIdx:-1};const x=a*s;if(x>0&&e>=o-x-g){const _=Math.floor((e-(o-x-g))/s);return{area:"pinned",colIdx:f,rowIdx:_}}const m=e-yt+r,d=u&&u.length===i?Ja(ih(u,i),m):Math.floor(m/s);return d>=0&&d<i?{area:"body",colIdx:f,rowIdx:d}:{area:"none",colIdx:-1,rowIdx:-1}}function Ys(n){return n/45*.55}function wm(n){const e=Math.abs(Ys(n));if(e===0)return 1;if(n<0){const i=.5*e;return 1/(1-2*(.5*(1+i)*i))}const t=.25*e;return 1+2*(.5*(1+t)*t)}const Jb=500,Em=Jb/2,Tu=1.6,Tm=`
  uniform vec2  uMouseUV;    // mouse position in UV space; (-999,-999) = lens off
  uniform float uLensR;      // lens radius in aspect-corrected units (0 = disabled)
  uniform float uLensZoom;   // lens magnification factor (~1.6)
  uniform vec3  uLensTint;   // ring tint (phosphor accent)
  uniform float uAspect;     // canvas W / H — needed to draw a circular lens
`,Am=`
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
`,Cm=`
    // Lens ring — visually masks the magnification seam at the rim.
    if (uLensR > 0.0) {
      vec2  rd       = (vUv - uMouseUV) * vec2(uAspect, 1.0);
      float ringDist = abs(length(rd) - uLensR);
      float ring     = 1.0 - smoothstep(0.002, 0.012, ringDist);
      color.rgb     += uLensTint * ring * 0.32;
    }
`;function Rm(){return{uMouseUV:{value:new it(-999,-999)},uLensR:{value:0},uLensZoom:{value:Tu},uLensTint:{value:new ct(7268263)},uAspect:{value:1}}}const $t={x:-999,y:-999};function Pm(n,e,t,i,s){const r=e&&t.x!==-999;n.uniforms.uMouseUV.value.set(t.x,t.y),n.uniforms.uLensR.value=r&&s>0?Em/s:0,n.uniforms.uAspect.value=s>0?i/s:1}function Vo(n,e){const t=e.getBoundingClientRect();return{x:(n.clientX-t.left)/t.width,y:1-(n.clientY-t.top)/t.height}}const Qb=`
  varying vec2 vUv;
  void main() {
    vUv         = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,ew=`
  varying vec2 vUv;
  void main() {
    vUv         = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,tw=`
  uniform sampler2D uTex;
  uniform float     uStrength;
  uniform float     uScanlines;
  uniform float     uVignette;
  ${Tm}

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

  ${Am}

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
    ${Cm}
    gl_FragColor = color;
  }
`;function nw(n,e,t){const i=n-.5,s=e-.5,r=Math.abs(t),o=(i*i+s*s)*r,a=(1+o)*o*Math.sign(t);let l=i+i*a,c=s+s*a;if(t<0){const u=.5*r,h=.5*(1+u)*u;l/=1-2*h,c/=1-2*h}return{x:.5+l,y:.5+c}}function iw(n,e,t,i,s,r){if(!i||t.x===$t.x||r<=0)return{x:n,y:e};const o=s/r,a=Em/r,l=(n-t.x)*o,c=e-t.y,u=Math.hypot(l,c);if(u>=a)return{x:n,y:e};const h=u/a,f=Math.min(Math.max((h-.88)/(1-.88),0),1),p=f*f*(3-2*f),g=Tu+(1-Tu)*p;return{x:t.x+l/g/o,y:t.y+c/g}}class Yi{constructor(e){Be(this,"canvas");Be(this,"material");Be(this,"mode");Be(this,"dpr",1);Be(this,"logicalW",0);Be(this,"logicalH",0);Be(this,"screenW",0);Be(this,"screenH",0);Be(this,"texture");Be(this,"painter");Be(this,"maxDpr");Be(this,"look",{curvature:0,scanlines:!0,vignette:!0,magnify:!1});Be(this,"mouse",{x:$t.x,y:$t.y});Be(this,"anisotropy",1);this.painter=e.paint,this.mode=e.mode??"screen",this.maxDpr=e.maxDpr??2,this.canvas=document.createElement("canvas"),this.texture=this.makeTexture(),this.material=new Nn({uniforms:{uTex:{value:this.texture},uStrength:{value:0},uScanlines:{value:1},uVignette:{value:1},...Rm()},vertexShader:this.mode==="world"?ew:Qb,fragmentShader:tw,transparent:!0,side:this.mode==="world"?Wn:zi})}setAnisotropy(e){this.anisotropy=Math.max(1,e),this.texture.anisotropy=this.anisotropy,this.texture.needsUpdate=!0}makeTexture(){const e=new gi(this.canvas);return e.magFilter=qt,this.mode==="world"?(e.generateMipmaps=!0,e.minFilter=ls,e.anisotropy=this.anisotropy):e.minFilter=qt,e}resize(e,t,i=window.devicePixelRatio||1){if(!e||!t)return!1;const s=Math.min(i,this.maxDpr),r=Math.round(e*s),o=Math.round(t*s);return this.canvas.width===r&&this.canvas.height===o&&this.dpr===s?!1:(this.dpr=s,this.logicalW=e,this.logicalH=t,this.canvas.width=r,this.canvas.height=o,this.texture.dispose(),this.texture=this.makeTexture(),this.material.uniforms.uTex.value=this.texture,!0)}setLook(e){this.look={...this.look,...e}}setScreenSize(e,t){this.screenW=e,this.screenH=t}setLens(e){this.mouse.x=e?e.x:$t.x,this.mouse.y=e?e.y:$t.y}syncUniforms(){const e=this.material.uniforms;e.uStrength.value=Ys(this.look.curvature),e.uScanlines.value=this.look.scanlines?1:0,e.uVignette.value=this.look.vignette?1:0,Pm(this.material,this.look.magnify,this.mouse,this.screenW||this.logicalW||this.canvas.width,this.screenH||this.logicalH||this.canvas.height)}paint(e){this.canvas.width&&(this.painter(this.canvas,{dpr:this.dpr,glow:e}),this.texture.needsUpdate=!0)}paintOnly(e){this.canvas.width&&this.painter(this.canvas,{dpr:this.dpr,glow:e})}contentPoint(e,t){const i=iw(e,t,this.mouse,this.look.magnify,this.screenW||this.logicalW,this.screenH||this.logicalH),s=nw(i.x,i.y,Ys(this.look.curvature));return s.x<0||s.x>1||s.y<0||s.y>1?null:{x:s.x*this.logicalW,y:(1-s.y)*this.logicalH}}dispose(){this.texture.dispose(),this.material.dispose()}}const sw=600;function Dm(n){const e=cl(!0);return e.run(()=>rw(n,e))}function rw(n,e){var ge,ne;const{emit:t,host:i}=n,s=Le(((ge=n.rowData)==null?void 0:ge.call(n))??[]),r=Le(((ne=n.pinnedBottomRowData)==null?void 0:ne.call(n))??[]),o=Le(""),a=Le([]),l=Tr({}),c=Tr({}),u=Tr(new Set),h=Le([]),f=Le(0),p=Le(0),g=Le(0),x=Le(0),m=Le(0),d=Le(0),_=Le(0),b=Le(-1),v=Le(null),I=Le(null),T=Le(null),w=Le(""),U=Le(0);let y=null;const M=Le(!0);let P=null;$e(T,A=>{var G;P&&(clearInterval(P),P=null),A?(M.value=!0,P=setInterval(()=>{M.value=!M.value,i.redraw()},530),un(()=>{var K;return(K=i.focusFilterInput)==null?void 0:K.call(i)})):(y=null,(G=i.blurFilterInput)==null||G.call(i)),i.redraw()});function F(A){return A.colId??A.field??(A.headerName?A.headerName.toLowerCase().replace(/\s+/g,"_"):void 0)??`col_${Math.random().toString(36).slice(2,7)}`}function k(){const A=n.columnDefs().map(F),G=h.value.filter(K=>A.includes(K));return[...G,...A.filter(K=>!G.includes(K))]}const $=Je(()=>{var K;const A=((K=n.defaultColDef)==null?void 0:K.call(n))??{},G=new Map(n.columnDefs().map(j=>[F(j),j]));return k().filter(j=>!u.has(j)).map(j=>{const ye={...A,...G.get(j)};return{colId:j,colDef:ye,width:c[j]??ye.width??100}})}),se=Je(()=>{var K;const A=((K=n.defaultColDef)==null?void 0:K.call(n))??{},G=new Map(n.columnDefs().map(j=>[F(j),j]));return k().filter(j=>u.has(j)).map(j=>({colId:j,label:{...A,...G.get(j)}.headerName??j}))});function Z(){_.value=Math.max(0,Math.min(X.value,_.value));const A=W.value.length;v.value&&v.value.col>=A&&(v.value={row:v.value.row,col:Math.max(0,A-1)}),I.value&&I.value.col>=A&&(I.value={row:I.value.row,col:Math.max(0,A-1)}),i.redraw()}function J(A,G){const K=k();if(!K.includes(A)||A===G)return!1;const j=K.filter(Te=>Te!==A);let ye=G?j.indexOf(G):-1;if(ye<0){let Te=-1;j.forEach((we,Ve)=>{u.has(we)||(Te=Ve)}),ye=Te+1}return j.splice(ye,0,A),j.join("\0")===K.join("\0")?!1:(h.value=j,t("column-moved"),Z(),!0)}function V(A){return u.has(A)||$.value.length<=1||!$.value.some(G=>G.colId===A)?!1:(u.add(A),T.value===A&&(T.value=null),t("column-visible-changed"),Z(),!0)}function he(A){return u.has(A)?(u.delete(A),t("column-visible-changed"),Z(),!0):!1}function B(){return u.size?(u.clear(),t("column-visible-changed"),Z(),!0):!1}const W=Je(()=>{const A=p.value;if(!A)return $.value;const G=$.value.reduce((ye,Te)=>ye+Te.width,0);if(!G||G>=A)return $.value;const K=A/G;let j=0;return $.value.map((ye,Te)=>{const Ve=Te===$.value.length-1?A-j:Math.max(8,Math.round(ye.width*K));return j+=Ve,{...ye,width:Ve}})}),X=Je(()=>{const A=W.value.reduce((G,K)=>G+K.width,0);return Math.max(0,A-p.value)});function pe(A,G){if(G.colDef.valueGetter)return G.colDef.valueGetter({data:A,colDef:G.colDef});if(G.colDef.field)return A[G.colDef.field]}function oe(A,G){const K=pe(G,A);return A.colDef.valueFormatter?A.colDef.valueFormatter({value:K,data:G,colDef:A.colDef})??"":A.colDef.cellRenderer?(A.colDef.cellRenderer({value:K,data:G,colDef:A.colDef})??"").replace(/<[^>]+>/g,""):K==null?"":String(K)}function Se(A,G){return A.colDef.cellStyle?typeof A.colDef.cellStyle=="function"?A.colDef.cellStyle({value:pe(G,A),data:G,colDef:A.colDef})??{}:A.colDef.cellStyle:{}}function Ae(){return n.columnDefs().map((A,G)=>({d:A,i:G})).filter(({d:A})=>A.sort).sort((A,G)=>(A.d.sortIndex??A.i)-(G.d.sortIndex??G.i)).map(({d:A})=>({colId:F(A),dir:A.sort}))}const Me=Je(()=>{f.value;let A=s.value;const G=o.value.trim().toLowerCase();G&&(A=A.filter(j=>$.value.some(ye=>String(pe(j,ye)??"").toLowerCase().includes(G))));for(const[j,ye]of Object.entries(l)){if(!ye)continue;const Te=$.value.find(we=>we.colId===j);if(Te)if(ye.startsWith("__eq__")){const we=ye.slice(6).toLowerCase();A=A.filter(Ve=>String(pe(Ve,Te)??"").toLowerCase()===we)}else{const we=ye.toLowerCase();A=A.filter(Ve=>String(pe(Ve,Te)??"").toLowerCase().includes(we))}}const K=a.value.map(({colId:j,dir:ye})=>({col:$.value.find(Te=>Te.colId===j),dir:ye})).filter(j=>!!j.col);return K.length&&(A=[...A].sort((j,ye)=>{for(const{col:Te,dir:we}of K){const Ve=pe(j,Te),Ye=pe(ye,Te);let Ze=0;if(Te.colDef.comparator?Ze=Te.colDef.comparator(Ve,Ye):typeof Ve=="number"&&typeof Ye=="number"?Ze=Ve-Ye:Ze=String(Ve??"").localeCompare(String(Ye??""),void 0,{numeric:!0}),Ze)return we==="asc"?Ze:-Ze}return 0})),A});let ze=null;function We(){if(typeof document>"u")return null;ze||(ze=document.createElement("canvas"));const A=ze.getContext("2d");return A&&(A.font=Za()),A}const Xe=Je(()=>W.value.some(A=>A.colDef.wrap)),Ee=Je(()=>{if(!Xe.value)return null;const A=We();if(!A)return null;const G=W.value.filter(j=>j.colDef.wrap),K=n.rowHeight();return Me.value.map(j=>{let ye=1;for(const Te of G){const we=Mm(A,oe(Te,j),Math.max(20,Te.width-16));we.length>ye&&(ye=we.length)}return Wb(ye,K)})}),R=Je(()=>Ee.value?ih(Ee.value,Me.value.length):null),O=Je(()=>R.value?R.value[Me.value.length]:Me.value.length*n.rowHeight()),C=Je(()=>{const A=r.value.length*n.rowHeight();return Math.max(0,g.value-yt-A)}),ve=Je(()=>Math.max(0,O.value-C.value)),le=Je(()=>Math.max(1,Math.floor(C.value/n.rowHeight()))),ce=Je(()=>{const A=Me.value.length;if(A===0)return 0;const G=R.value?Ja(R.value,d.value):Math.floor(d.value/n.rowHeight());return Math.min(A-1,G)}),xe=Je(()=>{const A=Me.value.length;return A===0?0:R.value?Math.min(A-1,Ja(R.value,d.value+C.value-1)):Math.min(A-1,ce.value+le.value-1)}),be=Je(()=>{const A=$.value.filter(ye=>ye.colDef.aggFunc!=null);if(A.length===0)return null;const G=Me.value,K={};for(const ye of A){const Te=G.map(Ve=>pe(Ve,ye)),we=Xb(Te,ye.colDef.aggFunc);if(we==null){K[ye.colId]="";continue}K[ye.colId]=ye.colDef.aggValueFormatter?ye.colDef.aggValueFormatter(we):String(we)}const j=A[0].colId;return K[j]===""&&(K[j]="Σ"),K});$e(Me,()=>{d.value=0,v.value=null}),$e(X,()=>{_.value=Math.min(_.value,X.value)}),$e(ve,()=>{d.value=Math.min(d.value,ve.value)}),$e([Me,()=>r.value,W,d,b,v],()=>un(()=>i.redraw())),$e(v,A=>{if(!A)return;const G=Me.value[A.row],K=W.value[A.col];G&&K&&t("cell-selected",{data:G,row:A.row,col:A.col,colId:K.colId})});function de(A,G,K,j){x.value=K,m.value=j,p.value=A,g.value=G,_.value=Math.max(0,Math.min(X.value,_.value)),d.value=Math.max(0,Math.min(ve.value,d.value))}function E(A){const G=R.value,K=G?G[A]:A*n.rowHeight(),j=G?G[A+1]:K+n.rowHeight();K<d.value?d.value=K:j>d.value+C.value&&(d.value=Math.min(ve.value,j-C.value))}function S(A){var ye;if(!p.value)return;let G=0;for(let Te=0;Te<A;Te++)G+=W.value[Te].width;const K=((ye=W.value[A])==null?void 0:ye.width)??0,j=G-_.value;j<0?_.value=Math.max(0,G):j+K>p.value&&(_.value=Math.min(X.value,G+K-p.value))}function L(){d.value=Math.max(0,d.value-C.value),i.redraw()}function Y(){d.value=Math.min(ve.value,d.value+C.value),i.redraw()}const Q=5;let re=null;const De=()=>{var A;return((A=n.columnMenu)==null?void 0:A.call(n))===!0},Ce=()=>De()?Vr:0;function Ie(A,G){const K=re,j=(A-K.sx)*K.scale,ye=(G-K.sy)*K.scale;if(!K.active){if(Math.hypot(j,ye)<Q)return;K.active=!0,T.value=null}const Te=K.startCx+j,we=K.startCy+ye,Ve=W.value,Ye=Ve.filter(He=>He.colId!==K.colId);let Ze=0;for(const He of Ye){const Mt=Ve.indexOf(He);Te>Ls(Mt,Ve)+He.width/2&&Ze++}const pt=Ye[Ze]??null;K.before=pt?pt.colId:null;const et=pt?Ls(Ve.indexOf(pt),Ve):Ve.reduce((He,Mt)=>He+Mt.width,0);K.view={colId:K.colId,x:Te,hide:we<-12,dropX:et},i.redraw()}function ae(){var G;const A=re;re=null,A&&(A.active&&(Re=!0,setTimeout(()=>{Re=!1},0),(G=A.view)!=null&&G.hide?V(A.colId):J(A.colId,A.before)),i.redraw())}let ee=!1,_e="",N=0,z=0,q=1,Re=!1,Ue=!1,Ge=0,H=0,Pe=0,fe=0,ue=!1;function Fe(A,G,K=1){var j;ee=!0,_e=A,N=G,q=K,z=((j=W.value.find(ye=>ye.colId===A))==null?void 0:j.width)??100,Re=!1}function Oe(A,G){Ue=!0,ue=!1,Ge=A,H=G,Pe=_.value,fe=d.value}function je(A,G){const K=Ge-A,j=H-G;(Math.abs(K)>4||Math.abs(j)>4)&&(ue=!0),_.value=Math.max(0,Math.min(X.value,Pe+K)),d.value=Math.max(0,Math.min(ve.value,fe+j)),i.redraw()}function lt(){Ue&&(ue&&(Re=!0),Ue=!1)}function bt(A,G){if(re){Ie(A,G);return}if(Ue){je(A,G);return}if(!ee)return;const K=p.value,j=Math.max(30,z+(A-N)*q),ye=$.value.filter(we=>we.colId!==_e).reduce((we,Ve)=>we+Ve.width,0),Te=K-j;Te>10&&(c[_e]=Math.max(10,Math.round(j*ye/Te))),i.redraw()}function st(){ae(),lt(),ee&&(ee=!1,Re=!0,t("column-resized"))}function Nt(A,G){return Zb(A,G,W.value,Me.value.length,n.rowHeight(),d.value,g.value,r.value.length,_.value,be.value!==null,Ee.value??void 0)}let hn=0;function vs(A,G,K){T.value=null;const j=Date.now();if(A!==0){hn=j,_.value=Math.max(0,Math.min(X.value,_.value+A)),i.redraw();return}if(K&&G!==0){hn=j,_.value=Math.max(0,Math.min(X.value,_.value+G)),i.redraw();return}j-hn<sw||(d.value=Math.max(0,Math.min(ve.value,d.value+G)),i.redraw())}function Jt(A){if(A.cx<0)return b.value=-1,i.redraw(),null;if(T.value&&y){const j=_a(A.cx,A.cy,y,A.hitScale);if(j!=="outside")return b.value=-1,i.redraw(),j==="clear"?"pointer":"text"}const G=Nt(A.cx,A.cy);b.value=G.area==="body"?G.rowIdx:-1;let K;if(G.area==="header"&&G.colIdx>=0){const j=W.value[G.colIdx],ye=Ls(G.colIdx,W.value),Te=A.cx+_.value;K=j&&od(Te,ye,j.width,A.hitScale)?"col-resize":"pointer"}else G.area==="body"?K="pointer":K="default";return i.redraw(),K}function On(){b.value=-1,i.redraw()}function ii(A,G,K){if(A.cx<0||T.value&&y&&_a(A.cx,A.cy,y,A.hitScale)!=="outside")return;if(A.cy>=yt){Oe(G,K);return}const j=A.cx+_.value;for(let Te=0;Te<W.value.length;Te++){const we=W.value[Te],Ve=Ls(Te,W.value);if(we.colDef.resizable!==!1&&od(j,Ve,we.width,A.hitScale)){Fe(we.colId,G,A.hitScale);return}}const ye=Nt(A.cx,A.cy);if(ye.area==="header"&&ye.colIdx>=0){const Te=W.value[ye.colIdx],we=Ls(ye.colIdx,W.value);!(!!Te.colDef.filter&&sd(j,we,Te.width,A.hitScale,Ce())||De()&&rd(j,we,Te.width,A.hitScale))&&Te.colDef.suppressMovable!==!0&&(re={colId:Te.colId,startCx:j,startCy:A.cy,sx:G,sy:K,scale:A.hitScale,active:!1,view:null,before:null})}}function Js(A,G){var ye,Te,we,Ve;const K={stopPropagation:!1};if(Re)return Re=!1,K;if(ee)return K;if(A.cx<0)return T.value=null,K;if(T.value&&y){const Ye=_a(A.cx,A.cy,y,A.hitScale);if(Ye==="clear")return Kr(),K;if(Ye!=="outside")return(ye=i.focusFilterInput)==null||ye.call(i),K;T.value=null}const j=Nt(A.cx,A.cy);if(j.area==="header"&&j.colIdx>=0){const Ye=W.value[j.colIdx],Ze=Ls(j.colIdx,W.value),pt=A.cx+_.value;if(De()&&rd(pt,Ze,Ye.width,A.hitScale)){K.stopPropagation=!0,T.value=null;const et=Math.max(0,Ze-_.value+Ye.width-Vr),He=yt;t("column-menu",{colId:Ye.colId,x:et,y:He}),(Te=i.openColumnMenu)==null||Te.call(i,et,He)}else if(Ye.colDef.filter&&sd(pt,Ze,Ye.width,A.hitScale,Ce()))K.stopPropagation=!0,T.value===Ye.colId?T.value=null:(T.value=Ye.colId,w.value=(we=l[Ye.colId])!=null&&we.startsWith("__eq__")?l[Ye.colId].slice(6):l[Ye.colId]??"",U.value=Math.max(0,Ze-_.value));else if(Ye.colDef.sortable!==!1){T.value=null;const et=a.value.find(Mt=>Mt.colId===Ye.colId),He=et?et.dir==="asc"?"desc":null:"asc";G.shiftKey?a.value=et?He?a.value.map(Mt=>Mt.colId===Ye.colId?{colId:Mt.colId,dir:He}:Mt):a.value.filter(Mt=>Mt.colId!==Ye.colId):[...a.value,{colId:Ye.colId,dir:"asc"}]:a.value=He?[{colId:Ye.colId,dir:He}]:[],t("sort-changed")}return K}if(T.value=null,j.area==="body"&&j.rowIdx>=0&&j.colIdx>=0){const Ye=j.rowIdx;G.shiftKey&&v.value?(I.value||(I.value={...v.value}),v.value={row:Ye,col:j.colIdx}):(v.value={row:Ye,col:j.colIdx},I.value={row:Ye,col:j.colIdx}),(Ve=i.focusCanvas)==null||Ve.call(i);const Ze=Me.value[Ye],pt=W.value[j.colIdx];Ze&&pt&&(t("row-clicked",{data:Ze,event:G}),t("cell-selected",{data:Ze,row:Ye,col:j.colIdx,colId:pt.colId}))}return K}function Qs(A){T.value&&(A&&y&&A.cx>=0&&_a(A.cx,A.cy,y,A.hitScale)!=="outside"||(T.value=null))}function Bn(A){const K=W.value.length-1,j=Me.value.length-1;if(!v.value){["ArrowDown","ArrowUp","ArrowLeft","ArrowRight","Tab","Enter"].includes(A.key)&&(A.preventDefault(),v.value={row:ce.value,col:0},I.value={row:ce.value,col:0});return}let{row:ye,col:Te}=v.value;const we=(Ve,Ye,Ze=!1)=>{ye=Math.max(0,Math.min(j,Ve)),Te=Math.max(0,Math.min(K,Ye)),v.value={row:ye,col:Te},Ze||(I.value={row:ye,col:Te}),E(ye),S(Te)};switch(A.key){case"ArrowDown":A.preventDefault(),we(ye+1,Te,A.shiftKey);break;case"ArrowUp":A.preventDefault(),we(ye-1,Te,A.shiftKey);break;case"ArrowRight":A.preventDefault(),A.shiftKey?we(ye,Te+1,!0):Te<K?we(ye,Te+1):we(ye+1,0);break;case"ArrowLeft":A.preventDefault(),A.shiftKey?we(ye,Te-1,!0):Te>0?we(ye,Te-1):we(ye-1,K);break;case"Tab":A.preventDefault(),A.shiftKey?Te>0?we(ye,Te-1):we(ye-1,K):Te<K?we(ye,Te+1):we(ye+1,0);break;case"Enter":A.preventDefault(),A.shiftKey?we(ye-1,Te):we(ye+1,Te);break;case"Home":A.preventDefault(),A.ctrlKey||A.metaKey?we(0,0,A.shiftKey):we(ye,0,A.shiftKey);break;case"End":A.preventDefault(),A.ctrlKey||A.metaKey?we(j,K,A.shiftKey):we(ye,K,A.shiftKey);break;case"PageDown":A.preventDefault(),we(Math.min(j,ye+le.value),Te,A.shiftKey);break;case"PageUp":A.preventDefault(),we(Math.max(0,ye-le.value),Te,A.shiftKey);break;case"Escape":v.value=null,I.value=null;break;case"c":case"C":(A.ctrlKey||A.metaKey)&&(A.preventDefault(),Go());break}}function Go(){var Ze;if(!v.value)return;const A=W.value,G=Me.value,K=I.value??v.value,j=Math.min(K.row,v.value.row),ye=Math.max(K.row,v.value.row),Te=Math.min(K.col,v.value.col),we=Math.max(K.col,v.value.col),Ve=[];for(let pt=j;pt<=ye;pt++){const et=G[pt];if(!et)continue;const He=[];for(let Mt=Te;Mt<=we;Mt++){const ot=A[Mt];ot&&He.push(oe(ot,et).replace(/[\t\r\n]+/g," "))}Ve.push(He.join("	"))}const Ye=Ve.join(`
`);(Ze=navigator.clipboard)==null||Ze.writeText(Ye).catch(()=>{})}function er(A){w.value=A,A?l[T.value]=A:delete l[T.value],t("filter-changed")}function Kr(){T.value&&delete l[T.value],w.value="",T.value=null,t("filter-changed")}function Wo(){T.value=null}function bl(A,G){if(!T.value||!A.width)return;const K=A.getContext("2d");if(!K)return;K.setTransform(G,0,0,G,0,0),y=$b(A.width/G,U.value,!!w.value);const j=cs[n.theme()]??cs.none;qb(K,y,w.value,M.value,j)}function wl(A,G){if(!(re!=null&&re.active)||!re.view||!A.width)return;const K=A.getContext("2d");K&&(K.setTransform(G,0,0,G,0,0),jb(K,A.width/G,W.value,_.value,re.view,cs[n.theme()]??cs.none))}function El(A,{dpr:G,glow:K}){var j,ye,Te,we;Yb(A,{cols:W.value,rows:Me.value,pinnedRows:r.value,rowHeight:n.rowHeight(),rowHeights:Ee.value??void 0,scrollY:d.value,scrollX:_.value,theme:n.theme(),glow:K,sorts:a.value,colFilters:l,hoveredRow:b.value,selectedRow:((j=v.value)==null?void 0:j.row)??-1,selectedCol:((ye=v.value)==null?void 0:ye.col)??-1,selectionAnchorRow:((Te=I.value)==null?void 0:Te.row)??-1,selectionAnchorCol:((we=I.value)==null?void 0:we.col)??-1,formatCell:oe,getCellStyle:Se,aggregateRow:be.value,columnMenu:De(),dpr:G}),wl(A,G),bl(A,G)}const D={setGridOption(A,G){A==="rowData"?s.value=G:A==="pinnedBottomRowData"?r.value=G:A==="quickFilterText"&&(o.value=G)},getColumnState(){const A=new Map(n.columnDefs().map(G=>[F(G),G]));return k().map(G=>{var j;const K=A.get(G);return{colId:G,hide:u.has(G),sort:((j=a.value.find(ye=>ye.colId===G))==null?void 0:j.dir)??null,sortIndex:a.value.some(ye=>ye.colId===G)?a.value.findIndex(ye=>ye.colId===G):null,width:c[G]??K.width}})},applyColumnState({state:A,applyOrder:G}){G&&(h.value=A.map(j=>j.colId));const K=A.filter(j=>j.sort).sort((j,ye)=>(j.sortIndex??0)-(ye.sortIndex??0));K.length&&(a.value=K.map(j=>({colId:j.colId,dir:j.sort})));for(const j of A)j.hide===!0&&u.add(j.colId),j.hide===!1&&u.delete(j.colId),j.width&&(c[j.colId]=j.width)},setFilterModel(A){for(const G of Object.keys(l))delete l[G];if(A)for(const[G,K]of Object.entries(A))(K==null?void 0:K.type)==="equals"?l[G]=`__eq__${K.filter}`:K!=null&&K.filter&&(l[G]=K.filter)},getFilterModel(){const A={};for(const[G,K]of Object.entries(l))K&&(A[G]=K.startsWith("__eq__")?{type:"equals",filter:K.slice(6)}:{type:"contains",filter:K});return A},async setColumnFilterModel(A,G){G?G.type==="equals"?l[A]=`__eq__${G.filter}`:l[A]=G.filter??"":delete l[A]},onFilterChanged(){},refreshCells(){f.value++},exportDataAsCsv({fileName:A="export.csv"}={}){const G=$.value,K=G.map(we=>we.colDef.headerName??we.colId).join(","),j=Me.value.map(we=>G.map(Ve=>`"${String(oe(Ve,we)).replace(/"/g,'""')}"`).join(",")),ye=new Blob([[K,...j].join(`
`)],{type:"text/csv"}),Te=URL.createObjectURL(ye);Object.assign(document.createElement("a"),{href:Te,download:A}).click(),URL.revokeObjectURL(Te)},resize(){var A;(A=i.resize)==null||A.call(i)},getSortModel(){return a.value.map(A=>({colId:A.colId,sort:A.dir}))},setSortModel(A){a.value=A.map(G=>({colId:G.colId,dir:G.sort}))},getScrollY(){return d.value},setScrollY(A){un(()=>{d.value=Math.max(0,Math.min(ve.value,A))})},resetColumnState(){u.clear();for(const A of n.columnDefs())A.hide&&u.add(F(A));a.value=Ae();for(const A of Object.keys(c))delete c[A];for(const A of Object.keys(l))delete l[A];o.value="",d.value=0,v.value=null,T.value=null}};function te(){var A,G;for(const K of n.columnDefs())K.hide&&u.add(F(K));a.value.length||(a.value=Ae()),s.value=((A=n.rowData)==null?void 0:A.call(n))??[],r.value=((G=n.pinnedBottomRowData)==null?void 0:G.call(n))??[]}function me(){P&&(clearInterval(P),P=null),e.stop()}return{scrollX:_,scrollY:d,maxScrollX:X,maxScrollY:ve,filteredRows:Me,displayCols:W,resolvedCols:$,aggregateRow:be,rowHeights:Ee,hiddenColumns:se,moveColumn:J,hideColumn:V,showColumn:he,showAllColumns:B,firstVisibleRow:ce,lastVisibleRow:xe,visibleRowCount:le,selectedCell:v,selectionAnchor:I,hoveredRow:b,activeFilter:T,filterPopupValue:w,caretOn:M,canvasW:p,canvasH:g,screenW:x,screenH:m,sortState:a,colFilters:l,formatCell:oe,getCellValue:pe,hit:Nt,get resizing(){return ee},get columnDragging(){return!!(re!=null&&re.active)},get panning(){return Ue},setViewport:de,pageUp:L,pageDown:Y,ensureRowVisible:E,ensureColVisible:S,wheel:vs,hover:Jt,leave:On,pointerDown:ii,click:Js,docClick:Qs,keyDown:Bn,panStart:Oe,panMove:je,panEnd:lt,globalMove:bt,globalUp:st,setFilterText:er,clearFilter:Kr,closeFilter:Wo,paint:El,api:D,init:te,dispose:me}}const ow=["value"],aw=["disabled"],lw=["disabled"],cw=28,uw=ti({__name:"CathodeGrid",props:{columnDefs:{},rowData:{default:()=>[]},rowHeight:{default:28},defaultColDef:{},getRowStyle:{},pinnedBottomRowData:{},pagination:{type:Boolean,default:!0},paginationPageSize:{default:200},theme:{default:"none"},curvature:{default:25},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},magnify:{type:Boolean,default:!1},bendField:{type:Boolean,default:!0},columnMenu:{type:Boolean,default:!1}},emits:["grid-ready","row-clicked","cell-selected","column-resized","sort-changed","filter-changed","column-moved","column-visible-changed","column-menu"],setup(n,{emit:e}){const t=n,i=e,s=Le(null),r=Dm({columnDefs:()=>t.columnDefs,defaultColDef:()=>t.defaultColDef,rowData:()=>t.rowData,pinnedBottomRowData:()=>t.pinnedBottomRowData,rowHeight:()=>t.rowHeight,theme:()=>t.theme,columnMenu:()=>t.columnMenu,emit:i,host:{redraw:()=>se(),resize:()=>$(),focusCanvas:()=>{var L;return(L=v.value)==null?void 0:L.focus()},focusFilterInput:()=>{var L;return(L=s.value)==null?void 0:L.focus()},blurFilterInput:()=>{var L;return(L=s.value)==null?void 0:L.blur()}}}),{scrollY:o,maxScrollY:a,filteredRows:l,displayCols:c,selectedCell:u,firstVisibleRow:h,lastVisibleRow:f,activeFilter:p,filterPopupValue:g,formatCell:x,pageUp:m,pageDown:d,clearFilter:_}=r,b=Le(null),v=Le(null),I=Ii("cathodeResetTick",Le(0));$e(I,()=>le());let T=Math.min(typeof window<"u"&&window.devicePixelRatio||1,2),w=null,U=!1;function y(){if(w){try{w.forceContextLoss()}catch{}try{w.dispose()}catch{}w=null}}let M,P;const F=new Yi({paint:(L,{dpr:Y,glow:Q})=>r.paint(L,{dpr:Y,glow:Q})});function k(){if(!(!v.value||!b.value)){try{w=new Ks({canvas:v.value,antialias:!1,alpha:!0})}catch{U=!0}if(!U&&!w.getContext()&&(w.dispose(),w=null,U=!0),U){$();return}w.setPixelRatio(1),w.setClearColor(0,0),M=new js,P=new qs(-1,1,1,-1,0,1),M.add(new Ct(new It(2,2),F.material)),$()}}function $(){if(!b.value||!w&&!U)return;const L=b.value.clientWidth,Y=b.value.clientHeight-(t.pagination?cw:0);if(!L||!Y)return;const Q=t.bendField?Math.round(L*wm(t.curvature)):L;F.resize(Q,Y),F.setScreenSize(L,Y),T=F.dpr,r.setViewport(Q,Y,L,Y),w?(w.setPixelRatio(T),w.setSize(L,Y)):v.value&&(v.value.width=Math.round(L*T),v.value.height=Math.round(Y*T),v.value.style.width=L+"px",v.value.style.height=Y+"px"),se()}function se(){if(!F.canvas.width)return;if(U){if(!v.value)return;F.paintOnly(!1);const Y=F.canvas,Q=v.value.getContext("2d");Q&&Q.drawImage(Y,0,0,Y.width,Y.height,0,0,v.value.width,v.value.height);return}if(!w)return;const L=t.theme==="paper";F.setLook({curvature:t.curvature,scanlines:t.scanlines&&!L,vignette:!L,magnify:t.magnify}),F.syncUniforms(),F.paint(t.glow),w.render(M,P)}function Z(L,Y){if(!v.value)return[-1,-1];const Q=v.value.getBoundingClientRect(),re=L-Q.left,De=Y-Q.top,Ce=Q.width,Ie=Q.height,ae=Ys(t.curvature),[ee,_e]=bm(re,De,Ce,Ie,ae,F.canvas.width/T||Ce,F.canvas.height/T||Ie);return ee<0?[-1,-1]:[ee,_e]}function J(L){return Z(L.clientX,L.clientY)}function V(L){if(!v.value)return 1;const[Y]=Z(L.clientX-4,L.clientY),[Q]=Z(L.clientX+4,L.clientY);return Y<0||Q<0?1:Math.max(1,Math.abs(Q-Y)/8)}function he(L){const[Y,Q]=J(L);return{cx:Y,cy:Q,hitScale:V(L)}}function B(L){r.wheel(L.deltaX,L.deltaY,L.shiftKey)}function W(L){if(r.resizing)return;t.magnify&&v.value&&F.setLens(Vo(L,v.value));const Y=r.hover(he(L));Y&&v.value&&(v.value.style.cursor=Y)}function X(){F.setLens(null),r.leave()}function pe(L){r.pointerDown(he(L),L.clientX,L.clientY)}function oe(L){r.click(he(L),L).stopPropagation&&L.stopPropagation()}function Se(L){p.value&&r.docClick(L.target===v.value?he(L):null)}function Ae(L){r.globalMove(L.clientX,L.clientY)}function Me(){r.globalUp()}function ze(L){L.touches.length===1&&r.panStart(L.touches[0].clientX,L.touches[0].clientY)}function We(L){!r.panning||L.touches.length!==1||(L.preventDefault(),r.panMove(L.touches[0].clientX,L.touches[0].clientY))}function Xe(){r.panEnd()}function Ee(L){r.keyDown(L)}function R(L){r.setFilterText(L.target.value)}$e(()=>t.theme,()=>se()),$e(()=>[t.curvature,t.bendField],()=>un($)),$e(()=>t.scanlines,()=>se()),$e(()=>t.glow,()=>se()),$e(()=>t.magnify,L=>{L||F.setLens(null),se()});let O=null,C=null,ve=0;function le(){cancelAnimationFrame(ve),ve=requestAnimationFrame($)}function ce(L){L.preventDefault()}function xe(){w==null||w.dispose(),w=null,U=!1,k()}_n(()=>{r.init(),document.addEventListener("click",Se),document.addEventListener("mousemove",Ae),document.addEventListener("mouseup",Me),un(()=>{var L;k(),v.value&&(v.value.addEventListener("webglcontextlost",ce),v.value.addEventListener("webglcontextrestored",xe)),b.value&&(O=new ResizeObserver(()=>$()),O.observe(b.value),C=new IntersectionObserver(Y=>{Y.some(Q=>Q.isIntersecting)&&le()}),C.observe(b.value)),window.addEventListener("resize",le),(L=window.visualViewport)==null||L.addEventListener("resize",le),i("grid-ready",{api:r.api})})}),Pn(()=>{var L,Y,Q;document.removeEventListener("click",Se),document.removeEventListener("mousemove",Ae),document.removeEventListener("mouseup",Me),(L=v.value)==null||L.removeEventListener("webglcontextlost",ce),(Y=v.value)==null||Y.removeEventListener("webglcontextrestored",xe),O==null||O.disconnect(),C==null||C.disconnect(),window.removeEventListener("resize",le),(Q=window.visualViewport)==null||Q.removeEventListener("resize",le),cancelAnimationFrame(ve),y(),F.dispose(),r.dispose()});const be=Je(()=>cs[t.theme]??cs.none),de=Je(()=>({background:be.value.headerBg,borderTop:`1px solid ${be.value.border}`,color:be.value.text})),E=Je(()=>({background:be.value.bg})),S=Je(()=>be.value.accent);return(L,Y)=>{var Q,re;return qe(),ht("div",{ref_key:"wrapEl",ref:b,class:"cathode-wrap",style:Cn(E.value)},[Ne("canvas",{ref_key:"canvasEl",ref:v,class:"cathode-canvas",tabindex:"0",onWheel:Os(B,["prevent"]),onMousemove:W,onMouseleave:X,onMousedown:pe,onClick:oe,onKeydown:Ee,onTouchstartPassive:ze,onTouchmove:We,onTouchend:Xe,onTouchcancel:Xe},null,544),mt(p)?(qe(),ht("input",{key:0,ref_key:"filterGhostEl",ref:s,class:"cathode-filter-ghost","aria-label":"Filter column",value:mt(g),autofocus:"",onInput:R,onKeydown:[Y[0]||(Y[0]=Zh((...De)=>mt(_)&&mt(_)(...De),["escape"])),Y[1]||(Y[1]=Zh(De=>mt(r).closeFilter(),["enter"]))]},null,40,ow)):Ht("",!0),n.pagination?(qe(),ht("div",{key:1,class:"cathode-pagination",style:Cn(de.value)},[Ne("button",{disabled:mt(o)<=0,onClick:Y[2]||(Y[2]=De=>mt(m)())},"◀",8,aw),Ne("span",null,nn((mt(h)+1).toLocaleString())+"–"+nn(Math.min(mt(l).length,mt(f)+1).toLocaleString())+" / "+nn(mt(l).length.toLocaleString()),1),Ne("button",{disabled:mt(o)>=mt(a),onClick:Y[3]||(Y[3]=De=>mt(d)())},"▶",8,lw),Ne("span",{class:"cathode-page-info",style:Cn({color:S.value})},nn(mt(l).length.toLocaleString())+" rows ",5),mt(u)?(qe(),ht("span",{key:0,class:"cathode-sel-readout",style:Cn({color:S.value})},nn(((Q=mt(c)[mt(u).col])==null?void 0:Q.colDef.headerName)??((re=mt(c)[mt(u).col])==null?void 0:re.colId))+" : "+nn(mt(x)(mt(c)[mt(u).col],mt(l)[mt(u).row])),5)):Ht("",!0)],4)):Ht("",!0)],4)}}}),ni=(n,e)=>{const t=n.__vccOpts||n;for(const[i,s]of e)t[i]=s;return t},ad=ni(uw,[["__scopeId","data-v-d3837c13"]]),Qa={none:{bg:"rgba(0,0,0,0)",text:"#f0f8ff",border:"#2a3a50",accent:"#60c0ff",rowAlt:"rgba(255,255,255,0.018)",levelInfo:"#e0eaf4",levelWarn:"#ffd890",levelError:"#ff9a9a",levelDebug:"#a0b8d0",levelSuccess:"#a0e8c0",timestamp:"#90b8d8"},paper:{bg:"rgba(0,0,0,0)",text:"#222222",border:"#dee2e6",accent:"#158cba",rowAlt:"rgba(0,0,0,0.020)",levelInfo:"#444444",levelWarn:"#a06000",levelError:"#c0392b",levelDebug:"#888888",levelSuccess:"#1a8038",timestamp:"#888888"},phosphor:{bg:"#060d06",text:"#80ff80",border:"#0a250a",accent:"#a0ffa0",rowAlt:"rgba(51,255,51,0.025)",levelInfo:"#80ff80",levelWarn:"#d0ff60",levelError:"#ff8080",levelDebug:"#5fcc5f",levelSuccess:"#80ffa0",timestamp:"#60dd60"},amber:{bg:"#0a0700",text:"#ffd060",border:"#2a1500",accent:"#ffe080",rowAlt:"rgba(255,176,0,0.025)",levelInfo:"#ffd060",levelWarn:"#ffe040",levelError:"#ff7030",levelDebug:"#cc9030",levelSuccess:"#ffe890",timestamp:"#ffe080"}};function hw(n,e){switch(e){case"warn":return n.levelWarn;case"error":return n.levelError;case"debug":return n.levelDebug;case"success":return n.levelSuccess;case"info":default:return n.levelInfo}}const fw=12,jt=18,bo=10,Vs=6,sh=`${fw}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;function dw(n,e,t){if(t<=0||!e)return[e];const i=[];for(const s of e.split(`
`)){if(!s){i.push("");continue}if(n.measureText(s).width<=t){i.push(s);continue}const r=s.split(/(\s+)/);let o="";for(const a of r){const l=o+a;if(n.measureText(l).width<=t)o=l;else if(o&&(i.push(o.replace(/\s+$/,"")),o=""),n.measureText(a).width>t){let c="";for(const u of a)n.measureText(c+u).width>t?(c&&i.push(c),c=u):c+=u;o=c}else o=a.replace(/^\s+/,"")}o&&i.push(o.replace(/\s+$/,""))}return i.length?i:[""]}function Lm(n){if(typeof n=="number"){const e=new Date(n),t=String(e.getHours()).padStart(2,"0"),i=String(e.getMinutes()).padStart(2,"0"),s=String(e.getSeconds()).padStart(2,"0");return`${t}:${i}:${s}`}return n}function pw(n,e){return Math.ceil(n.measureText(e).width)+12}function mw(n){const{entries:e,ctx:t,textMaxWidth:i,showTimestamps:s,wordWrap:r}=n,o=n.formatTs??Lm;t.font=sh;const a=[];for(let l=0;l<e.length;l++){const c=e[l],u=c.level??"info",h=s&&c.ts!=null?o(c.ts):"",f=r?dw(t,c.text,i):c.text.split(`
`);for(let p=0;p<f.length;p++)a.push({entryIdx:l,text:f[p],level:u,timestamp:p===0?h:"",isFirstFrag:p===0,widthPx:t.measureText(f[p]).width})}return a}function gw(n,e){const t=n.getContext("2d");if(!t)return;const i=e.dpr??1,s=n.width/i,r=n.height/i,o=Qa[e.theme]??Qa.none;t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,n.width,n.height),t.setTransform(i,0,0,i,0,0),t.fillStyle=o.bg,t.fillRect(0,0,s,r),t.save(),t.beginPath(),t.rect(0,0,s,r),t.clip(),t.font=sh,t.textBaseline="middle";const a=e.visualLines,l=bo-e.scrollX,c=(e.showTimestamps?bo+e.timestampWidth:bo)-e.scrollX,u=Math.max(0,Math.floor((e.scrollY-Vs)/jt)),h=Math.min(a.length,Math.ceil((e.scrollY+r-Vs)/jt)+1);for(let f=u;f<h;f++){const p=a[f],g=Vs+f*jt-e.scrollY+jt/2;if(p.entryIdx%2===1&&p.isFirstFrag){t.fillStyle=o.rowAlt;let m=1;for(;f+m<h&&a[f+m].entryIdx===p.entryIdx;)m++;t.fillRect(0,g-jt/2,s,jt*m)}e.selectionStart>=0&&f>=e.selectionStart&&f<=e.selectionEnd&&(t.fillStyle=o.selection??"rgba(110, 231, 167, 0.16)",t.fillRect(0,g-jt/2,s,jt)),f===e.hoveredLine&&(t.fillStyle="rgba(255,255,255,0.045)",t.fillRect(0,g-jt/2,s,jt)),e.showTimestamps&&p.timestamp&&(t.fillStyle=o.timestamp,t.textAlign="left",e.glow&&(t.shadowBlur=6,t.shadowColor=o.timestamp),t.fillText(p.timestamp,l,g),t.shadowBlur=0);const x=hw(o,p.level);t.fillStyle=x,t.textAlign="left",e.glow?(t.shadowColor=x,t.shadowBlur=14,t.fillText(p.text,c,g),t.shadowBlur=7,t.fillText(p.text,c,g),t.shadowBlur=3,t.fillText(p.text,c,g),t.shadowBlur=0):t.fillText(p.text,c,g)}t.restore()}function ld(n,e,t){if(n<0)return-1;const i=Math.floor((n+e-Vs)/jt);return i<0||i>=t?-1:i}function vw(n){return Vs*2+n*jt}function Im(n){const e=cl();return e.run(()=>{const t=()=>{var Ee;return((Ee=n.showTimestamps)==null?void 0:Ee.call(n))??!0},i=()=>{var Ee;return((Ee=n.wordWrap)==null?void 0:Ee.call(n))??!0},s=Le(0),r=Le(0),o=Le(0),a=Le(0),l=Le(-1),c=Le(!0),u=Le(-1),h=Le(-1),f=document.createElement("canvas"),p=Je(()=>{var O;const Ee=n.entries()??[],R=((O=n.maxLines)==null?void 0:O.call(n))??0;return R>0&&Ee.length>R?Ee.slice(Ee.length-R):Ee}),g=Je(()=>{var O;if(!t())return"";const Ee=((O=n.formatTs)==null?void 0:O.call(n))??Lm;let R="00:00:00";for(const C of p.value){if(C.ts==null)continue;const ve=Ee(C.ts);ve.length>R.length&&(R=ve)}return R}),x=Le(0),m=Le([]);function d(){var O;const Ee=f.getContext("2d");if(!Ee)return;Ee.font=sh;const R=t()?pw(Ee,g.value):0;x.value=R,m.value=mw({entries:p.value,ctx:Ee,textMaxWidth:Math.max(1,s.value-bo*2-R),showTimestamps:t(),formatTs:(O=n.formatTs)==null?void 0:O.call(n),wordWrap:i()})}const _=Je(()=>vw(m.value.length)),b=Je(()=>Math.max(0,_.value-r.value)),v=Je(()=>{let Ee=0;for(const R of m.value)R.widthPx>Ee&&(Ee=R.widthPx);return bo*2+x.value+Ee}),I=Je(()=>Math.max(0,v.value-s.value));$e(b,()=>{c.value?o.value=b.value:o.value=Math.min(o.value,b.value)}),$e(I,()=>{a.value=Math.min(a.value,I.value)}),$e([p,s,t,i,g],()=>{d(),un(()=>n.host.redraw())},{deep:!1}),$e(o,()=>n.host.redraw()),$e(a,()=>n.host.redraw()),$e(l,()=>n.host.redraw()),$e([u,h],()=>n.host.redraw());function T(Ee,R){s.value=Ee,r.value=R,d(),c.value&&(o.value=Math.max(0,_.value-r.value))}function w(Ee){o.value=Math.max(0,Math.min(b.value,Ee)),c.value=o.value>=b.value-4}function U(Ee){a.value=Math.max(0,Math.min(I.value,Ee))}function y(Ee,R,O){O?U(a.value+R):Math.abs(Ee)>Math.abs(R)?U(a.value+Ee):w(o.value+R)}function M(){c.value=!0,o.value=b.value}function P(Ee){w(Vs+Ee*jt)}let F=!1,k=!1,$=0,se=0,Z=0,J=0;function V(Ee,R){F=!0,k=!1,$=Ee,se=R,Z=a.value,J=o.value}function he(Ee,R){if(!F)return!1;const O=$-Ee,C=se-R;return(Math.abs(O)>4||Math.abs(C)>4)&&(k=!0),U(Z+O),w(J+C),!0}function B(){F&&(F=!1,k&&(k=!1))}const W=()=>F;function X(Ee){l.value=Ee<0?-1:ld(Ee,o.value,m.value.length)}function pe(){l.value=-1}function oe(Ee,R){if(k){k=!1;return}const O=Ee<0?-1:ld(Ee,o.value,m.value.length);if(O<0){u.value=-1,h.value=-1;return}R&&u.value>=0||(u.value=O),h.value=O}function Se(Ee,R){const O=m.value.length;if(O===0)return;const C=h.value<0?0:h.value,ve=Math.max(0,Math.min(O-1,C+Ee));h.value=ve,(!R||u.value<0)&&(u.value=ve),l.value=ve;const le=Vs+ve*jt,ce=le+jt;le<o.value?w(le):ce>o.value+r.value&&w(ce-r.value)}function Ae(){const Ee=Math.min(u.value,h.value),R=Math.max(u.value,h.value);if(Ee<0)return"";const O=m.value,C=new Set,ve=[];for(let le=Ee;le<=R&&le<O.length;le++){const ce=O[le];if(C.has(ce.entryIdx))continue;C.add(ce.entryIdx);let xe="";for(let be=0;be<O.length;be++)O[be].entryIdx===ce.entryIdx&&(xe+=(xe&&!O[be].isFirstFrag?" ":"")+O[be].text);ve.push(ce.timestamp?`${ce.timestamp}  ${xe}`:xe)}return ve.join(`
`)}async function Me(){const Ee=Ae();if(Ee)try{await navigator.clipboard.writeText(Ee)}catch{const R=document.createElement("textarea");R.value=Ee,R.style.position="fixed",R.style.opacity="0",document.body.appendChild(R),R.select();try{document.execCommand("copy")}catch{}document.body.removeChild(R)}}function ze(Ee){if((Ee.metaKey||Ee.ctrlKey)&&(Ee.key==="c"||Ee.key==="C")){u.value>=0&&(Ee.preventDefault(),Me());return}if((Ee.metaKey||Ee.ctrlKey)&&(Ee.key==="a"||Ee.key==="A")){Ee.preventDefault(),u.value=0,h.value=m.value.length-1;return}switch(Ee.key){case"ArrowDown":Ee.preventDefault(),Se(1,Ee.shiftKey);break;case"ArrowUp":Ee.preventDefault(),Se(-1,Ee.shiftKey);break;case"ArrowRight":Ee.preventDefault(),U(a.value+jt*2);break;case"ArrowLeft":Ee.preventDefault(),U(a.value-jt*2);break;case"PageDown":Ee.preventDefault(),w(o.value+r.value);break;case"PageUp":Ee.preventDefault(),w(o.value-r.value);break;case"Home":Ee.preventDefault(),w(0),U(0);break;case"End":Ee.preventDefault(),w(b.value);break;case"Escape":u.value=-1,h.value=-1;break}}function We(Ee,{dpr:R,glow:O}){gw(Ee,{visualLines:m.value,scrollY:o.value,scrollX:a.value,theme:n.theme(),glow:O,showTimestamps:t(),timestampWidth:x.value,hoveredLine:l.value,selectionStart:Math.min(u.value,h.value),selectionEnd:Math.max(u.value,h.value),dpr:R})}function Xe(){e.stop()}return{canvasW:s,canvasH:r,scrollY:o,scrollX:a,hoveredLine:l,stuckToBottom:c,selectionAnchor:u,selectionActive:h,visualLines:m,tsWidth:x,contentH:_,maxScrollY:b,maxScrollX:I,setViewport:T,setScroll:w,setScrollX:U,wheel:y,scrollToBottom:M,scrollToLine:P,panStart:V,panMove:he,panEnd:B,panning:W,hover:X,leave:pe,click:oe,keyDown:ze,moveSelection:Se,selectionAsText:Ae,copySelection:Me,paint:We,dispose:Xe}})}const _w=ti({__name:"CathodeLog",props:{entries:{},theme:{default:"none"},curvature:{default:25},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},showTimestamps:{type:Boolean,default:!0},formatTs:{},wordWrap:{type:Boolean,default:!0},autoscroll:{type:Boolean,default:!0},maxLines:{default:0},magnify:{type:Boolean,default:!1}},setup(n,{expose:e}){const t=n,i=Le(null),s=Le(null),r={...$t},o=Im({entries:()=>t.entries,theme:()=>t.theme,showTimestamps:()=>t.showTimestamps,formatTs:()=>t.formatTs,wordWrap:()=>t.wordWrap,maxLines:()=>t.maxLines,host:{redraw:()=>m()}});let a=null,l=!1;function c(){if(a){try{a.forceContextLoss()}catch{}try{a.dispose()}catch{}a=null}}let u,h,f=1;const p=new Yi({paint:(X,{dpr:pe,glow:oe})=>o.paint(X,{dpr:pe,glow:oe})});function g(){if(!(!s.value||!i.value)){try{a=new Ks({canvas:s.value,antialias:!1,alpha:!0})}catch{l=!0}if(!l&&!a.getContext()&&(a.dispose(),a=null,l=!0),l){x();return}a.setPixelRatio(1),a.setClearColor(0,0),u=new js,h=new qs(-1,1,1,-1,0,1),u.add(new Ct(new It(2,2),p.material)),x()}}function x(){if(!i.value||!a&&!l)return;const X=i.value.clientWidth,pe=i.value.clientHeight;!X||!pe||p.resize(X,pe)&&(p.setScreenSize(X,pe),f=p.dpr,o.setViewport(X,pe),a?(a.setPixelRatio(f),a.setSize(X,pe)):s.value&&(s.value.width=Math.round(X*f),s.value.height=Math.round(pe*f),s.value.style.width=X+"px",s.value.style.height=pe+"px"),m())}function m(){if(!p.canvas.width)return;if(l){if(!s.value)return;p.paintOnly(!1);const pe=s.value.getContext("2d");pe&&pe.drawImage(p.canvas,0,0,p.canvas.width,p.canvas.height,0,0,s.value.width,s.value.height);return}if(!a)return;const X=t.theme==="paper";p.setLook({curvature:t.curvature,scanlines:t.scanlines&&!X,vignette:!X,magnify:t.magnify}),p.setLens(t.magnify?r:null),p.syncUniforms(),p.paint(t.glow),a.render(u,h)}$e(()=>t.theme,()=>m()),$e(()=>t.curvature,()=>m()),$e(()=>t.scanlines,()=>m()),$e(()=>t.glow,()=>m()),$e(()=>t.magnify,X=>{X||(r.x=$t.x,r.y=$t.y),m()});function d(X){if(!s.value)return[-1,-1];const pe=s.value.getBoundingClientRect();return[X.clientX-pe.left,X.clientY-pe.top]}function _(X){o.wheel(X.deltaX,X.deltaY,X.shiftKey)}function b(X){o.panStart(X.clientX,X.clientY),i.value&&i.value.focus()}function v(X){o.panMove(X.clientX,X.clientY)}function I(){o.panEnd()}function T(X){if(X.touches.length!==1)return;const pe=X.touches[0];o.panStart(pe.clientX,pe.clientY),i.value&&i.value.focus()}function w(X){if(!o.panning()||X.touches.length!==1)return;X.preventDefault();const pe=X.touches[0];o.panMove(pe.clientX,pe.clientY)}function U(){o.panEnd()}function y(X){const[,pe]=d(X);o.click(pe,X.shiftKey)}function M(X){o.keyDown(X)}function P(X){if(t.magnify&&s.value){const oe=Vo(X,s.value);r.x=oe.x,r.y=oe.y,m()}const[,pe]=d(X);o.hover(pe)}function F(){o.leave(),r.x=$t.x,r.y=$t.y,m()}e({scrollToBottom(){o.scrollToBottom()},scrollToLine(X){o.scrollToLine(X)}});let k=null,$=null,se=0;const Z=Ii("cathodeResetTick",Le(0));$e(Z,()=>J());function J(){cancelAnimationFrame(se),se=requestAnimationFrame(x)}function V(X){X.preventDefault()}function he(){a==null||a.dispose(),a=null,l=!1,g()}_n(()=>{document.addEventListener("mousemove",v),document.addEventListener("mouseup",I),un(()=>{var X;g(),s.value&&(s.value.addEventListener("webglcontextlost",V),s.value.addEventListener("webglcontextrestored",he)),i.value&&(k=new ResizeObserver(()=>x()),k.observe(i.value),$=new IntersectionObserver(pe=>{pe.some(oe=>oe.isIntersecting)&&J()}),$.observe(i.value)),window.addEventListener("resize",J),(X=window.visualViewport)==null||X.addEventListener("resize",J),o.scrollY.value=o.maxScrollY.value})}),Pn(()=>{var X,pe,oe;document.removeEventListener("mousemove",v),document.removeEventListener("mouseup",I),(X=s.value)==null||X.removeEventListener("webglcontextlost",V),(pe=s.value)==null||pe.removeEventListener("webglcontextrestored",he),k==null||k.disconnect(),$==null||$.disconnect(),window.removeEventListener("resize",J),(oe=window.visualViewport)==null||oe.removeEventListener("resize",J),cancelAnimationFrame(se),c(),o.dispose(),p.dispose()});const B=Je(()=>Qa[t.theme]??Qa.none),W=Je(()=>({background:B.value.bg}));return(X,pe)=>(qe(),ht("div",{ref_key:"wrapEl",ref:i,class:"cathode-log-wrap",style:Cn(W.value),tabindex:"0",onKeydown:M},[Ne("canvas",{ref_key:"canvasEl",ref:s,class:"cathode-log-canvas",onWheel:Os(_,["prevent"]),onMousemove:P,onMouseleave:F,onMousedown:b,onClick:y,onTouchstartPassive:T,onTouchmove:w,onTouchend:U,onTouchcancel:U},null,544)],36))}}),Au=ni(_w,[["__scopeId","data-v-328a73e4"]]),Gr={none:{bg:"rgba(0,0,0,0)",candleBull:"#26a69a",candleBear:"#ef5350",wickBull:"#26a69a",wickBear:"#ef5350",volumeBull:"rgba(38,166,154,0.45)",volumeBear:"rgba(239,83,80,0.45)",gridline:"rgba(255,255,255,0.06)",text:"#c0d0e0",accent:"#40a0f0",markerEntry:"#00cc55",markerExit:"#e74c3c",panelBg:"rgba(13,21,32,0.55)",panelBgSolid:"rgba(13,21,32,0.92)"},paper:{bg:"rgba(0,0,0,0)",candleBull:"#1a8038",candleBear:"#c0392b",wickBull:"#1a8038",wickBear:"#c0392b",volumeBull:"rgba(26,128,56,0.30)",volumeBear:"rgba(192,57,43,0.30)",gridline:"rgba(0,0,0,0.06)",text:"#222222",accent:"#158cba",markerEntry:"#1a9e3f",markerExit:"#d93025",panelBg:"rgba(255,255,255,0.78)",panelBgSolid:"rgba(255,255,255,0.96)"},phosphor:{bg:"#060d06",candleBull:"#33ff33",candleBear:"#ff5050",wickBull:"#33ff33",wickBear:"#ff5050",volumeBull:"rgba(51,255,51,0.35)",volumeBear:"rgba(255,80,80,0.35)",gridline:"rgba(51,255,51,0.10)",text:"#33ff33",accent:"#80ff80",markerEntry:"#80ff80",markerExit:"#ff8080",panelBg:"rgba(6,13,6,0.85)",panelBgSolid:"rgba(6,13,6,0.96)"},amber:{bg:"#0a0700",candleBull:"#ffd060",candleBear:"#ff5000",wickBull:"#ffd060",wickBear:"#ff5000",volumeBull:"rgba(255,208,96,0.35)",volumeBear:"rgba(255,80,0,0.35)",gridline:"rgba(255,176,0,0.10)",text:"#ffb000",accent:"#ffd060",markerEntry:"#ffe080",markerExit:"#ff7030",panelBg:"rgba(10,7,0,0.85)",panelBgSolid:"rgba(10,7,0,0.96)"}},Um=.18,ao=8,rh=22,xw=4,ei=8,ds=56,oh=42,Gi="10px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",yw="9px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",gc=4,Mw=1,Sw=1;function bw(n,e,t,i=0,s=!1){const r=s?oh:ds,o=Math.max(0,e-ei-r),a=Math.max(1,Math.floor(o/t)),l=Math.min(a,n);return{firstIdx:Math.max(0,n-l-Math.floor(i/t)),count:l,slotW:t}}function ww(n,e,t){if(!n.length||t<=0)return{min:0,max:1,maxVol:1};let i=1/0,s=-1/0,r=0;const o=Math.min(n.length,e+t);for(let l=e;l<o;l++){const c=n[l];c&&(c.low<i&&(i=c.low),c.high>s&&(s=c.high),c.volume>r&&(r=c.volume))}if(!isFinite(i)||!isFinite(s)||i===s){const l=isFinite(i)?i:0;return{min:l-1,max:l+1,maxVol:Math.max(1,r)}}const a=(s-i)*.04;return{min:i-a,max:s+a,maxVol:Math.max(1,r)}}function Ew(n,e,t=!1){const i=t?xw:rh,s=Math.max(1,n-ao-i-gc),r=Math.max(0,Math.round(s*e)),o=s-r;return{priceY0:ao,priceY1:ao+o,volumeY0:ao+o+gc,volumeY1:ao+o+gc+r}}function $n(n,e,t,i){const s=e.max-e.min;return s<=0?(t+i)/2:t+(1-(n-e.min)/s)*(i-t)}function ms(n,e,t){return ei+(n-e+.5)*t}function us(n){const e=Math.abs(n),t=e>=1e4?{minimumFractionDigits:0,maximumFractionDigits:0}:e>=100?{minimumFractionDigits:1,maximumFractionDigits:1}:e>=1?{minimumFractionDigits:2,maximumFractionDigits:2}:e>=.01?{minimumFractionDigits:4,maximumFractionDigits:4}:{minimumFractionDigits:6,maximumFractionDigits:6};return n.toLocaleString("en-US",t)}function ah(n){const e=new Date(n),t=String(e.getMonth()+1).padStart(2,"0"),i=String(e.getDate()).padStart(2,"0"),s=String(e.getHours()).padStart(2,"0"),r=String(e.getMinutes()).padStart(2,"0");return`${t}-${i} ${s}:${r}`}function Tw(n,e){if(n<=0||!isFinite(n))return 1;const t=n/Math.max(1,e),i=Math.pow(10,Math.floor(Math.log10(t))),s=t/i;let r;return s<1.5?r=1:s<3?r=2:s<7?r=5:r=10,r*i}function Fm(n,e){var g,x,m,d,_;const t=n.getContext("2d");if(!t)return;const i=e.dpr&&e.dpr>0?e.dpr:1;t.setTransform(i,0,0,i,0,0);const s=n.width/i,r=n.height/i,o=Gr[e.theme]??Gr.none,a=e.colors?{...o,...e.colors}:o,l=!!e.compact;if(t.clearRect(0,0,s,r),t.fillStyle=a.bg,t.fillRect(0,0,s,r),!e.candles.length)return;t.save(),t.beginPath(),t.rect(0,0,s,r),t.clip();const c=bw(e.candles.length,s,e.slotW,e.scrollX,l),u=ww(e.candles,c.firstIdx,c.count),h=Ew(r,e.showVolume?e.volumeFraction:0,l),f=Math.max(Mw,Math.floor(e.slotW*.7)),p=Math.min(e.candles.length,c.firstIdx+c.count);for(let b=c.firstIdx;b<p;b++){const v=e.candles[b];if(!v)continue;const I=ms(b,c.firstIdx,e.slotW),T=$n(v.open,u,h.priceY0,h.priceY1),w=$n(v.close,u,h.priceY0,h.priceY1),U=$n(v.high,u,h.priceY0,h.priceY1),y=$n(v.low,u,h.priceY0,h.priceY1),M=v.close>=v.open,P=M?a.wickBull:a.wickBear,F=M?a.candleBull:a.candleBear;e.glow&&(t.shadowBlur=10,t.shadowColor=F),t.strokeStyle=P,t.lineWidth=Sw,t.beginPath(),t.moveTo(Math.round(I)+.5,U),t.lineTo(Math.round(I)+.5,y),t.stroke(),t.fillStyle=F;const k=Math.min(T,w),$=Math.max(1,Math.abs(w-T)),se=Math.round(I-f/2),Z=Math.round(k),J=Math.round($);if(t.fillRect(se,Z,f,J),e.glow&&(t.shadowBlur=4,t.fillRect(se,Z,f,J)),t.shadowBlur=0,e.showVolume&&u.maxVol>0){const V=Math.round(v.volume/u.maxVol*(h.volumeY1-h.volumeY0));V>0&&(t.fillStyle=M?a.volumeBull:a.volumeBear,t.fillRect(Math.round(I-f/2),h.volumeY1-V,f,V))}}if((g=e.overlays)!=null&&g.length){const b={above:0,below:0},v=e.overlays.filter(T=>T.kind!=="hline"&&!!T.label).length,I=v?14+14*v+12:8;for(const T of e.overlays)T.kind==="hline"?Cw(t,T,s,u,h,a,l,b,I):Aw(t,T,c,u,h,e.slotW)}(x=e.markers)!=null&&x.length&&Nw(t,a,e.markers,e.candles,c,u,h,e.slotW),Ow(t,a,u,h,s,l),l||(Bw(t,a,e.candles,c,e.slotW,r),Uw(t,a,e.candles,s,r)),(m=e.overlays)!=null&&m.length&&Pw(t,a,e.overlays,h),e.hover&&(kw(t,a,e.candles,c,u,h,e.slotW,e.hover,s),Dw(t,a,e.candles,c,e.slotW,e.hover,h,((d=e.overlays)==null?void 0:d.length)??0),(_=e.markers)!=null&&_.length&&Iw(t,a,e.markers,e.candles,c,u,h,e.slotW,e.hover,s)),t.restore()}function Aw(n,e,t,i,s,r){var a;const o=t.firstIdx+t.count;if(n.save(),n.beginPath(),n.rect(ei,s.priceY0,999999,s.priceY1-s.priceY0),n.clip(),e.kind==="line")xa(n,e.data,t.firstIdx,o,r,i,s,e.color,e.lineWidth??1,e.dashed===!0);else if(e.kind==="band"){const l=Nm(e.color,e.fillAlpha??.08);Rw(n,e.upper,e.lower,t.firstIdx,o,r,i,s,l),xa(n,e.upper,t.firstIdx,o,r,i,s,e.color,1,!1),xa(n,e.lower,t.firstIdx,o,r,i,s,e.color,1,!1),(a=e.middle)!=null&&a.length&&xa(n,e.middle,t.firstIdx,o,r,i,s,e.color,1,e.middleDashed!==!1)}n.restore()}function Cw(n,e,t,i,s,r,o,a={above:0,below:0},l=8){const c=$n(e.price,i,s.priceY0,s.priceY1),u=c<s.priceY0-.5,h=c>s.priceY1+.5,f=u||h,p=f?u?a.above++:a.below++:0,g=f?u?s.priceY0+l+p*20:s.priceY1-8-p*20:c,x=o?oh:ds,m=Math.round(g)+.5;n.save(),f||(n.strokeStyle=e.color,n.lineWidth=e.lineWidth??1,n.setLineDash(e.dashed===!1?[]:[4,3]),n.beginPath(),n.moveTo(ei,m),n.lineTo(t-x,m),n.stroke(),n.setLineDash([]));let d=e.label??us(e.price);if(f&&d!==""&&(d=(u?"↑ ":"↓ ")+d),d!==""){n.font=Gi,n.textBaseline="middle",n.textAlign="left";const _=n.measureText(d).width,b=4,v=2,I=ei+2;n.fillStyle=e.color,f&&(n.globalAlpha=.85),n.fillRect(I,g-7-v,_+b*2,14+v*2),n.globalAlpha=1,n.fillStyle=r.bg&&!r.bg.startsWith("rgba(0,0,0,0)")?r.bg:"#0d1520",n.fillText(d,I+b,g)}n.restore()}function xa(n,e,t,i,s,r,o,a,l,c){if(!e||!e.length)return;n.strokeStyle=a,n.lineWidth=l,n.setLineDash(c?[4,3]:[]),n.beginPath();let u=!1;for(let h=t;h<i;h++){const f=e[h];if(typeof f!="number"||!isFinite(f)){u&&(n.stroke(),n.beginPath(),u=!1);continue}const p=ms(h,t,s),g=$n(f,r,o.priceY0,o.priceY1);u?n.lineTo(p,g):(n.moveTo(p,g),u=!0)}u&&n.stroke(),n.setLineDash([])}function Rw(n,e,t,i,s,r,o,a,l){if(!(e!=null&&e.length)||!(t!=null&&t.length))return;n.fillStyle=l;let c=!1,u=-1;for(let h=i;h<=s;h++){const f=e[h],p=t[h],g=h<s&&typeof f=="number"&&typeof p=="number"&&isFinite(f)&&isFinite(p);if(g&&!c&&(u=h,c=!0),!g&&c||h===s&&c){const x=g?h+1:h;n.beginPath();for(let m=u;m<x;m++){const d=ms(m,i,r),_=$n(e[m],o,a.priceY0,a.priceY1);m===u?n.moveTo(d,_):n.lineTo(d,_)}for(let m=x-1;m>=u;m--){const d=ms(m,i,r),_=$n(t[m],o,a.priceY0,a.priceY1);n.lineTo(d,_)}n.closePath(),n.fill(),c=!1}}}function Nm(n,e){const t=Math.max(0,Math.min(1,e));if(n.startsWith("#")&&n.length===7){const i=parseInt(n.slice(1,3),16),s=parseInt(n.slice(3,5),16),r=parseInt(n.slice(5,7),16);return`rgba(${i},${s},${r},${t})`}return n.startsWith("rgba")?n.replace(/[\d.]+\)$/,`${t})`):n.startsWith("rgb(")?n.replace(/^rgb\(/,"rgba(").replace(/\)$/,`,${t})`):n}function Pw(n,e,t,i){const s=t.filter(x=>x.kind!=="hline"&&!!x.label);if(!s.length)return;n.save(),n.font=Gi;const r=8,o=5,a=12,l=6,c=14;let u=0;for(const x of s){const m=n.measureText(x.label).width;m>u&&(u=m)}const h=r*2+a+l+u,f=o*2+c*s.length,p=ei+4,g=i.priceY0+4;n.fillStyle=e.panelBg,n.fillRect(p,g,h,f),n.textBaseline="middle",n.textAlign="left";for(let x=0;x<s.length;x++){const m=s[x],d=g+o+c*(x+.5),_=p+r;m.kind==="line"?(n.strokeStyle=m.color,n.lineWidth=m.lineWidth??1,n.setLineDash(m.dashed?[3,3]:[]),n.beginPath(),n.moveTo(_,d),n.lineTo(_+a,d),n.stroke(),n.setLineDash([])):m.kind==="band"&&(n.fillStyle=Nm(m.color,m.fillAlpha??.2),n.fillRect(_,d-4,a,8),n.strokeStyle=m.color,n.lineWidth=1,n.strokeRect(_+.5,d-4+.5,a-1,7)),n.fillStyle=e.text,n.fillText(m.label,_+a+l,d)}n.restore()}function Dw(n,e,t,i,s,r,o,a){const l=Math.floor((r.x-ei)/s),c=i.firstIdx+l;if(c<0||c>=t.length)return;const u=t[c];if(!u)return;const h=u.close-u.open,f=u.open!==0?h/u.open*100:0,p=h>=0?"+":"",g=[["O",us(u.open),void 0],["H",us(u.high),void 0],["L",us(u.low),void 0],["C",us(u.close),void 0],["V",Lw(u.volume),void 0],["",`${p}${f.toFixed(2)}%`,h>=0?e.candleBull:e.candleBear]];n.save(),n.font=Gi,n.textBaseline="middle",n.textAlign="left";const x=8,m=4,d=14;let _=x;for(const[T,w]of g){const U=T?`${T} ${w}`:w,y=n.measureText(U).width+12;_+=y}_+=x-12;const b=o.priceY0+4+(a>0?m*2+14*a+4:0),v=ei+4;n.fillStyle=e.panelBg,n.fillRect(v,b,_,d+m*2);let I=v+x;for(let T=0;T<g.length;T++){const[w,U,y]=g[T];n.fillStyle=e.text,w&&(n.globalAlpha=.6,n.fillText(w+" ",I,b+m+d/2),n.globalAlpha=1,I+=n.measureText(w+" ").width),y&&(n.fillStyle=y),n.fillText(U,I,b+m+d/2),I+=n.measureText(U).width+12}n.restore()}function Lw(n){return!isFinite(n)||n<=0?"0":n>=1e9?(n/1e9).toFixed(2)+"B":n>=1e6?(n/1e6).toFixed(2)+"M":n>=1e3?(n/1e3).toFixed(1)+"K":Math.round(n).toString()}function Iw(n,e,t,i,s,r,o,a,l,c){if(!i.length)return;const u=i.length>1?i[1].start-i[0].start:6e4,h=Math.max(1,u*.5),f=Math.min(i.length,s.firstIdx+s.count),p=9;let g=null;for(const U of t){let y=0,M=i.length-1,P=-1;for(;y<=M;){const $=y+M>>1,se=i[$].start-U.timestamp;if(Math.abs(se)<=h){P=$;break}se<0?y=$+1:M=$-1}if(P<0||P<s.firstIdx||P>=f)continue;const F=ms(P,s.firstIdx,a),k=$n(U.price,r,o.priceY0,o.priceY1);if(Math.abs(l.x-F)<=p&&Math.abs(l.y-k)<=p){g={m:U,x:F,y:k};break}}if(!g)return;const x=ah(g.m.timestamp),m=[`${g.m.kind==="entry"?"▲ ENTRY":"▼ EXIT"}`,`${x}`,`@ ${us(g.m.price)}`];g.m.label&&m.push(g.m.label),n.save(),n.font=Gi,n.textBaseline="top",n.textAlign="left";const d=6,_=14;let b=0;for(const U of m){const y=n.measureText(U).width;y>b&&(b=y)}const v=b+d*2,I=m.length*_+d*2;let T=g.x+12;T+v>c-ds&&(T=g.x-12-v);let w=g.y-I/2;w<o.priceY0&&(w=o.priceY0),w+I>o.priceY1&&(w=o.priceY1-I),n.fillStyle=e.panelBgSolid,n.strokeStyle=g.m.kind==="entry"?e.markerEntry:e.markerExit,n.lineWidth=1,n.fillRect(T,w,v,I),n.strokeRect(T+.5,w+.5,v-1,I-1);for(let U=0;U<m.length;U++){const y=m[U];n.fillStyle=U===0?g.m.kind==="entry"?e.markerEntry:e.markerExit:e.text,n.fillText(y,T+d,w+d+U*_)}n.restore()}function Uw(n,e,t,i,s){if(t.length<2)return;const r=t[1].start-t[0].start,o=Fw(r);if(!o)return;n.save(),n.font=Gi,n.textBaseline="top",n.textAlign="right";const a=6,l=3,c=n.measureText(o).width,u=i-ds-a,h=s-rh+4;n.fillStyle=e.accent,n.fillRect(u-c-a,h-l,c+a*2,14+l*2),n.fillStyle=e.bg.startsWith("rgba(0,0,0,0)")?"#0d1520":e.bg,n.fillText(o,u,h),n.restore()}function Fw(n){if(n<=0||!isFinite(n))return"";const e=1e3,t=60*e,i=60*t,s=24*i,r=7*s;return n>=r&&n%r===0?n/r+"W":n>=s&&n%s===0?n/s+"D":n>=i&&n%i===0?n/i+"h":n>=t&&n%t===0?n/t+"m":n>=e&&n%e===0?n/e+"s":Math.round(n/t)+"m"}function Nw(n,e,t,i,s,r,o,a){if(!i.length)return;const l=i.length>1?i[1].start-i[0].start:6e4,c=Math.max(1,l*.5),u=Math.min(i.length,s.firstIdx+s.count),h=p=>{let g=0,x=i.length-1;for(;g<=x;){const m=g+x>>1,d=i[m].start-p;if(Math.abs(d)<=c)return m;d<0?g=m+1:x=m-1}return-1},f=7;for(const p of t){const g=h(p.timestamp);if(g<0||g<s.firstIdx||g>=u)continue;const x=ms(g,s.firstIdx,a),m=$n(p.price,r,o.priceY0,o.priceY1);if(m<o.priceY0||m>o.priceY1)continue;const d=p.color??(p.kind==="entry"?e.markerEntry:e.markerExit);n.fillStyle=d,n.strokeStyle=e.panelBgSolid,n.lineWidth=1,n.beginPath(),p.kind==="entry"?(n.moveTo(x,m-f),n.lineTo(x-f,m+f-1),n.lineTo(x+f,m+f-1)):(n.moveTo(x,m+f),n.lineTo(x-f,m-f+1),n.lineTo(x+f,m-f+1)),n.closePath(),n.fill(),n.stroke()}}function Ow(n,e,t,i,s,r=!1){const o=t.max-t.min;if(o<=0)return;const a=i.priceY1-i.priceY0,l=r?Math.max(2,Math.min(4,Math.round(a/36))):6,c=Tw(o,l),u=Math.ceil(t.min/c)*c,h=r?oh:ds;n.font=r?yw:Gi,n.fillStyle=e.text,n.strokeStyle=e.gridline,n.textBaseline="middle",n.textAlign="left",n.lineWidth=1,n.globalAlpha=.7;for(let f=u;f<=t.max;f+=c){const p=$n(f,t,i.priceY0,i.priceY1);p<i.priceY0||p>i.priceY1||(n.beginPath(),n.moveTo(ei,Math.round(p)+.5),n.lineTo(s-h,Math.round(p)+.5),n.stroke(),n.fillText(us(f),s-h+3,p))}n.globalAlpha=1}function Bw(n,e,t,i,s,r){if(i.count<=0||!t.length)return;const a=Math.max(1,Math.floor(i.count/6));n.font=Gi,n.fillStyle=e.text,n.textBaseline="top",n.textAlign="center",n.globalAlpha=.7;const l=Math.min(t.length,i.firstIdx+i.count);for(let c=i.firstIdx;c<l;c+=a){const u=t[c];if(!u)continue;const h=ms(c,i.firstIdx,s);n.fillText(ah(u.start),h,r-rh+4)}n.globalAlpha=1}function kw(n,e,t,i,s,r,o,a,l){const c=Math.floor((a.x-ei)/o),u=Math.max(0,Math.min(t.length-1,i.firstIdx+c)),h=t[u];if(!h)return;const f=ms(u,i.firstIdx,o);n.save(),n.strokeStyle=e.accent,n.lineWidth=1,n.setLineDash([3,3]),n.globalAlpha=.6,n.beginPath(),n.moveTo(Math.round(f)+.5,r.priceY0),n.lineTo(Math.round(f)+.5,r.volumeY1||r.priceY1),n.stroke();const p=Math.max(r.priceY0,Math.min(r.priceY1,a.y));n.beginPath(),n.moveTo(ei,Math.round(p)+.5),n.lineTo(l-ds,Math.round(p)+.5),n.stroke(),n.setLineDash([]),n.globalAlpha=1;const g=s.max-s.min;if(g>0){const d=s.max-(p-r.priceY0)/(r.priceY1-r.priceY0)*g,_=us(d);n.font=Gi,n.textBaseline="middle",n.textAlign="left";const b=n.measureText(_).width,v=4,I=2;n.fillStyle=e.accent,n.fillRect(l-ds+2,p-7-I,b+v*2,14+I*2),n.fillStyle=e.bg.startsWith("rgba(0,0,0,0)")?"#0d1520":e.bg,n.fillText(_,l-ds+2+v,p)}n.font=Gi,n.textBaseline="top",n.textAlign="center";const x=ah(h.start),m=n.measureText(x).width;n.fillStyle=e.accent,n.fillRect(f-m/2-4,r.volumeY1+2,m+8,14),n.fillStyle=e.bg.startsWith("rgba(0,0,0,0)")?"#0d1520":e.bg,n.fillText(x,f,r.volumeY1+4),n.restore()}const vc=.25,_c=6,cd=8;function Om(n){const e=cl();return e.run(()=>{const t=Le(0),i=Le(0),s=Le(0),r=Le(1),o=Le(null),a=Je(()=>Math.max(1,n.slotW()*r.value));$e([n.theme,n.slotW,n.showVolume,n.volumeFraction,()=>{var U;return(U=n.compact)==null?void 0:U.call(n)},()=>n.candles(),()=>{var U;return(U=n.overlays)==null?void 0:U.call(n)},()=>{var U;return(U=n.markers)==null?void 0:U.call(n)}],()=>n.host.redraw(),{deep:!1}),$e(()=>{var U;return(U=n.colors)==null?void 0:U.call(n)},()=>n.host.redraw(),{deep:!0}),$e(s,()=>n.host.redraw()),$e(r,()=>n.host.redraw()),$e(o,()=>n.host.redraw()),$e(a,()=>n.host.redraw());function l(U,y){t.value=U,i.value=y}function c(U){var k;const y=a.value;if(y<=0)return 0;const M=((k=n.candles())==null?void 0:k.length)??0,P=Math.max(1,Math.floor((t.value||1)/y)),F=Math.max(0,M-P);return Math.max(0,Math.min(U,F*y))}function u(U,y,M,P){if(U!==0||M&&y!==0){const se=U!==0?U:y;s.value=c(s.value+se);return}if(y===0)return;const F=n.candles(),k=a.value,$=Math.exp(-y*.0015);if(P>=0&&k>0&&(F!=null&&F.length)){const se=Math.max(1,Math.floor((t.value||1)/k)),J=Math.max(0,F.length-se-Math.floor(s.value/k))+(P-cd)/k,V=Math.max(vc,Math.min(_c,r.value*$));r.value=V;const he=n.slotW()*V,B=Math.max(1,Math.floor((t.value||1)/he)),W=J-(P-cd)/he,X=Math.max(0,F.length-B-W);s.value=c(X*he)}else r.value=Math.max(vc,Math.min(_c,r.value*$))}let h=!1,f=0,p=0;function g(U){h=!0,f=U,p=s.value,o.value=null}function x(U){return h?(s.value=c(p+(U-f)),!0):!1}function m(){h=!1}const d=()=>h;function _(U,y){h||(o.value=U<0||y<0?null:{x:U,y})}function b(){o.value=null}function v(U){r.value=Math.max(vc,Math.min(_c,r.value*Math.exp(U*.18))),s.value=c(s.value)}function I(U){const y=a.value,M=U.shiftKey?20:3;switch(U.key){case"ArrowLeft":U.preventDefault(),s.value=c(s.value+y*M);break;case"ArrowRight":U.preventDefault(),s.value=c(s.value-y*M);break;case"ArrowUp":U.preventDefault(),v(1);break;case"ArrowDown":U.preventDefault(),v(-1);break;case"Home":U.preventDefault(),s.value=c(Number.MAX_SAFE_INTEGER);break;case"End":U.preventDefault(),s.value=0;break}}function T(U,{dpr:y,glow:M}){var P,F,k,$;Fm(U,{candles:n.candles(),slotW:a.value,scrollX:s.value,theme:n.theme(),glow:M,showVolume:n.showVolume(),volumeFraction:n.volumeFraction(),hover:o.value,overlays:(P=n.overlays)==null?void 0:P.call(n),markers:(F=n.markers)==null?void 0:F.call(n),compact:(k=n.compact)==null?void 0:k.call(n),colors:($=n.colors)==null?void 0:$.call(n),dpr:y})}function w(){e.stop()}return{canvasW:t,canvasH:i,scrollX:s,zoomLevel:r,hover:o,effectiveSlotW:a,setViewport:l,clampScroll:c,wheel:u,panStart:g,panMove:x,panEnd:m,panning:d,hoverAt:_,leave:b,keyDown:I,applyZoom:v,paint:T,dispose:w}})}const zw=ti({__name:"CathodeCandle",props:{candles:{},theme:{default:"none"},curvature:{default:25},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},showVolume:{type:Boolean,default:!0},volumeFraction:{default:Um},slotW:{default:8},overlays:{},markers:{},flat:{type:Boolean,default:!1},compact:{type:Boolean,default:!1},colors:{},magnify:{type:Boolean,default:!1}},setup(n){const e=n,t=Le(null),i=Le(null),s={...$t},r=Om({candles:()=>e.candles,theme:()=>e.theme,slotW:()=>e.slotW,showVolume:()=>e.showVolume,volumeFraction:()=>e.volumeFraction,overlays:()=>e.overlays,markers:()=>e.markers,compact:()=>e.compact,colors:()=>e.colors,host:{redraw:()=>x()}});let o=null,a=!1;function l(){if(o){try{o.forceContextLoss()}catch{}try{o.dispose()}catch{}o=null}}let c,u,h=1;const f=new Yi({paint:(B,{dpr:W,glow:X})=>r.paint(B,{dpr:W,glow:X})});function p(){if(!(!i.value||!t.value)){if(e.flat){a=!0,g();return}try{o=new Ks({canvas:i.value,antialias:!1,alpha:!0,preserveDrawingBuffer:!0})}catch{a=!0}if(!a&&!o.getContext()&&(o.dispose(),o=null,a=!0),a){g();return}o.setPixelRatio(1),o.setClearColor(0,0),c=new js,u=new qs(-1,1,1,-1,0,1),c.add(new Ct(new It(2,2),f.material)),g()}}function g(){if(!t.value||!o&&!a)return;const B=t.value.clientWidth,W=t.value.clientHeight;!B||!W||f.resize(B,W)&&(f.setScreenSize(B,W),h=f.dpr,r.setViewport(B,W),o?(o.setPixelRatio(h),o.setSize(B,W)):i.value&&(i.value.width=Math.round(B*h),i.value.height=Math.round(W*h),i.value.style.width=B+"px",i.value.style.height=W+"px"),x())}function x(){if(!f.canvas.width)return;if(a){if(!i.value)return;f.paintOnly(!1);const W=i.value.getContext("2d");W&&(W.clearRect(0,0,i.value.width,i.value.height),W.drawImage(f.canvas,0,0));return}if(!o)return;const B=e.theme==="paper";f.setLook({curvature:e.curvature,scanlines:e.scanlines&&!B,vignette:!B,magnify:e.magnify}),f.setLens(e.magnify?s:null),f.syncUniforms(),f.paint(e.glow),o.render(c,u)}$e(()=>e.curvature,()=>x()),$e(()=>e.scanlines,()=>x()),$e(()=>e.glow,()=>x()),$e(()=>e.magnify,B=>{B||(s.x=$t.x,s.y=$t.y),x()}),$e(()=>e.flat,()=>{console.warn("[CathodeCandle] `flat` is mount-time only; remount the component (e.g. with :key) to switch pipelines.")});let m=null,d=null,_=0;const b=Ii("cathodeResetTick",Le(0));$e(b,()=>v());function v(){cancelAnimationFrame(_),_=requestAnimationFrame(g)}function I(B){B.preventDefault()}function T(){o==null||o.dispose(),o=null,a=!1,p()}function w(B){if(!i.value)return[-1,-1];const W=i.value.getBoundingClientRect();return[B.clientX-W.left,B.clientY-W.top]}function U(B){const[W]=w(B);r.wheel(B.deltaX,B.deltaY,B.shiftKey,W)}function y(B){B.button===0&&(r.panStart(B.clientX),t.value&&t.value.focus())}function M(B){r.keyDown(B)}function P(B){r.panMove(B.clientX)}function F(){r.panEnd()}function k(B){B.touches.length===1&&r.panStart(B.touches[0].clientX)}function $(B){!r.panning()||B.touches.length!==1||(B.preventDefault(),r.panMove(B.touches[0].clientX))}function se(){r.panEnd()}function Z(B){if(e.magnify&&i.value){const pe=Vo(B,i.value);s.x=pe.x,s.y=pe.y,x()}const[W,X]=w(B);r.hoverAt(W,X)}function J(){r.leave(),s.x=$t.x,s.y=$t.y,x()}_n(()=>{document.addEventListener("mousemove",P),document.addEventListener("mouseup",F),un(()=>{var B;p(),i.value&&(i.value.addEventListener("webglcontextlost",I),i.value.addEventListener("webglcontextrestored",T)),t.value&&(m=new ResizeObserver(()=>g()),m.observe(t.value),d=new IntersectionObserver(W=>{W.some(X=>X.isIntersecting)&&v()}),d.observe(t.value)),window.addEventListener("resize",v),(B=window.visualViewport)==null||B.addEventListener("resize",v)})}),Pn(()=>{var B,W,X;document.removeEventListener("mousemove",P),document.removeEventListener("mouseup",F),(B=i.value)==null||B.removeEventListener("webglcontextlost",I),(W=i.value)==null||W.removeEventListener("webglcontextrestored",T),m==null||m.disconnect(),d==null||d.disconnect(),window.removeEventListener("resize",v),(X=window.visualViewport)==null||X.removeEventListener("resize",v),cancelAnimationFrame(_),l(),r.dispose(),f.dispose()});const V=Je(()=>Gr[e.theme]??Gr.none),he=Je(()=>({background:V.value.bg}));return(B,W)=>(qe(),ht("div",{ref_key:"wrapEl",ref:t,class:"cathode-candle-wrap",style:Cn(he.value),tabindex:"0",onKeydown:M},[Ne("canvas",{ref_key:"canvasEl",ref:i,class:"cathode-candle-canvas",onWheel:Os(U,["prevent"]),onMousedown:y,onMousemove:Z,onMouseleave:J,onTouchstartPassive:k,onTouchmove:$,onTouchend:se,onTouchcancel:se},null,544)],36))}}),ud=ni(zw,[["__scopeId","data-v-f2099684"]]),Hw=["disabled"],Vw=ti({__name:"CathodeTerminal",props:{entries:{},theme:{default:"none"},curvature:{default:25},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},showTimestamps:{type:Boolean,default:!0},formatTs:{},wordWrap:{type:Boolean,default:!0},autoscroll:{type:Boolean,default:!0},maxLines:{default:0},prompt:{default:"→ "},disabled:{type:Boolean,default:!1},busy:{type:Boolean,default:!1},historyLimit:{default:100},magnify:{type:Boolean,default:!1}},emits:["submit"],setup(n,{expose:e,emit:t}){const i=n,s=t,r=Le(null),o=Le(null),a=Le(""),l=Le([]),c=Le(-1);let u="";function h(I){I.trim()&&(l.value.length&&l.value[l.value.length-1]===I||(l.value.push(I),l.value.length>i.historyLimit&&l.value.splice(0,l.value.length-i.historyLimit)))}function f(I){if(!i.disabled){if(I.key==="Enter"){I.preventDefault();const T=a.value;T.trim()&&h(T),c.value=-1,a.value="",s("submit",T);return}if(I.key==="ArrowUp"){if(!l.value.length)return;I.preventDefault(),c.value===-1?(u=a.value,c.value=l.value.length-1):c.value>0&&c.value--,a.value=l.value[c.value];return}if(I.key==="ArrowDown"){if(c.value===-1)return;I.preventDefault(),c.value<l.value.length-1?(c.value++,a.value=l.value[c.value]):(c.value=-1,a.value=u,u="");return}}}const p=Le(!0);let g=null;function x(){g||(g=setInterval(()=>{p.value=!p.value},530))}function m(){g&&(clearInterval(g),g=null),p.value=!0}const d=Je(()=>{let I;return i.disabled?I=" ":i.busy?I="█":I=p.value?"█":" ",{level:"info",text:`${i.prompt}${a.value}${I}`}}),_=Je(()=>[...i.entries,d.value]);function b(){var I;i.disabled||(I=o.value)==null||I.focus()}$e(()=>i.busy,(I,T)=>{T&&!I&&!i.disabled&&un(()=>{var w;return(w=o.value)==null?void 0:w.focus()})});function v(){var I;(I=o.value)==null||I.focus()}return e({focus:v}),_n(()=>{x(),i.disabled||requestAnimationFrame(()=>{var I;return(I=o.value)==null?void 0:I.focus()})}),Pn(()=>{m()}),(I,T)=>(qe(),ht("div",{ref_key:"wrapEl",ref:r,class:"cathode-terminal-wrap",onClick:b},[wt(Au,{entries:_.value,theme:n.theme,curvature:n.curvature,scanlines:n.scanlines,glow:n.glow,magnify:n.magnify,"show-timestamps":n.showTimestamps,"format-ts":n.formatTs,"word-wrap":n.wordWrap,autoscroll:n.autoscroll,"max-lines":n.maxLines},null,8,["entries","theme","curvature","scanlines","glow","magnify","show-timestamps","format-ts","word-wrap","autoscroll","max-lines"]),kt(Ne("input",{ref_key:"inputEl",ref:o,"onUpdate:modelValue":T[0]||(T[0]=w=>a.value=w),disabled:n.disabled||n.busy,class:"cathode-terminal-input-hidden",spellcheck:"false",autocomplete:"off",autocorrect:"off",autocapitalize:"off",type:"text","data-testid":"ct-input",onKeydown:f},null,40,Hw),[[zp,a.value]])],512))}}),hd=ni(Vw,[["__scopeId","data-v-a2b39934"]]),lh=Le(0),Cu=28;let Ru=10,el="cathode.layout",tl=!1;const Zt=Le({});function Gw(n,e="cathode.layout"){if(!tl){tl=!0,el=e;try{const t=localStorage.getItem(el);if(t){Zt.value=JSON.parse(t),fd();return}}catch{}Zt.value={...n},fd()}}function fd(){let n=10;for(const e of Object.values(Zt.value))typeof(e==null?void 0:e.zIndex)=="number"&&e.zIndex>n&&(n=e.zIndex);Ru=n}function Zs(){localStorage.setItem(el,JSON.stringify(Zt.value))}function Ww(n){tl=!1,localStorage.removeItem(el),Zt.value={...n},Zs(),tl=!0,lh.value++}function Bm(n){Ru++,Zt.value[n]&&(Zt.value[n].zIndex=Ru)}function Xw(n,e){Zt.value[n].visible=e,Zs()}function Yw(n,e){Zt.value[n].minimized=e,e&&(Zt.value[n].maximized=!1),Zs()}function $w(n,e){Zt.value[n].maximized=e,e&&(Zt.value[n].minimized=!1,Bm(n)),Zs()}function qw(n,e,t){Zt.value[n].x=Math.round(e),Zt.value[n].y=Math.round(t),Zs()}function Kw(n,e,t){Zt.value[n].w=Math.round(e),Zt.value[n].h=Math.round(t),Zs()}function km(){return{containers:Zt,TITLEBAR_H:Cu,load:Gw,save:Zs,reset:Ww,bringToFront:Bm,setVisible:Xw,setMinimized:Yw,setMaximized:$w,updatePos:qw,updateSize:Kw}}const jw={class:"ws-toolbar"},Zw={key:0,class:"ws-restore-menu"},Jw={key:0,class:"ws-restore-empty"},Qw=["onClick"],eE=ti({__name:"CathodeWorkspace",props:{storageKey:{},initialLayout:{},containerTitles:{}},setup(n){const e=n,{containers:t,load:i,reset:s,setVisible:r}=km(),o=Le(null);Cc("cathodeWorkspace",o),Cc("cathodeResetTick",lh),_n(()=>{if(!o.value)return;const{clientWidth:m,clientHeight:d}=o.value,_=e.initialLayout??{};i(_,e.storageKey??"cathode.layout");const b=Object.keys(t.value)[0];b&&a(b)});function a(m){var _;document.querySelectorAll(".cc").forEach(b=>b.classList.remove("cc-focused"));const d=(_=o.value)==null?void 0:_.querySelector(`#cc-${m}`);d&&d.classList.add("cc-focused")}function l(){!o.value||!e.initialLayout||s(e.initialLayout)}function c(m){const d=m.target.closest(".cc");d&&(document.querySelectorAll(".cc").forEach(_=>_.classList.remove("cc-focused")),d.classList.add("cc-focused"))}const u=Le(!1),h=()=>Object.entries(t.value).filter(([,m])=>!m.visible).map(([m])=>m);function f(m){r(m,!0),u.value=!1}function p(m){if(!u.value)return;const d=m.target;!d.closest(".ws-restore-menu")&&!d.closest(".ws-btn-restore")&&(u.value=!1)}function g(m){m.key==="Escape"&&(u.value=!1)}_n(()=>{document.addEventListener("click",p),document.addEventListener("keydown",g)}),Pn(()=>{document.removeEventListener("click",p),document.removeEventListener("keydown",g)});function x(m){var d;return((d=e.containerTitles)==null?void 0:d[m])??m}return(m,d)=>(qe(),ht("div",{ref_key:"workspaceEl",ref:o,class:"cathode-workspace",onMousedown:c},[Pc(m.$slots,"default",{},void 0),Pc(m.$slots,"overlay",{},void 0),Ne("div",jw,[n.initialLayout?(qe(),ht("button",{key:0,class:"ws-btn",title:"Reset all panels to default layout",onClick:l}," ↺ Reset Layout ")):Ht("",!0),d[1]||(d[1]=Ne("div",{class:"ws-sep"},null,-1)),Ne("button",{class:"ws-btn ws-btn-restore",title:"Restore a closed panel",onClick:d[0]||(d[0]=_=>u.value=!u.value)}," ⊞ Restore Panel ")]),wt(qv,{name:"menu"},{default:Is(()=>[u.value?(qe(),ht("div",Zw,[d[3]||(d[3]=Ne("div",{class:"ws-restore-title"},"Closed Panels",-1)),h().length?Ht("",!0):(qe(),ht("div",Jw," No closed panels ")),(qe(!0),ht(rn,null,nv(h(),_=>(qe(),ht("div",{key:_,class:"ws-restore-item",onClick:b=>f(_)},[d[2]||(d[2]=Ne("span",{class:"ws-restore-icon"},"⊞",-1)),At(" "+nn(x(_)),1)],8,Qw))),128))])):Ht("",!0)]),_:1})],544))}}),tE=ni(eE,[["__scopeId","data-v-5838d04b"]]),nE=["id"],iE={class:"cc-title"},sE={key:0,class:"cc-size-badge"},rE={class:"cc-controls"},oE=["title"],aE={class:"cc-body"},lE=200,cE=80,dd=60,uE=ti({__name:"CathodeContainer",props:{id:{},title:{},curvature:{},canvas:{type:Boolean}},setup(n){const e=n,{containers:t,bringToFront:i,setVisible:s,setMinimized:r,setMaximized:o,updatePos:a,updateSize:l}=km(),c=Ii("cathodeWorkspace",Le(null)),u=Je(()=>t.value[e.id]),h=Je(()=>{const B=u.value,W=e.curvature??0;if(!B)return{};const X={"--curvature":Math.abs(W)};return B.maximized?{...X,left:"0px",top:"0px",width:"100%",height:"100%",zIndex:B.zIndex}:{...X,left:B.x+"px",top:B.y+"px",width:B.w+"px",height:B.minimized?Cu+"px":B.h+"px",zIndex:B.zIndex,display:B.visible?"flex":"none"}});let f=!1,p=0,g=0;function x(B){var pe;if(B.target.closest(".cc-btn")||u.value.maximized)return;i(e.id),f=!0;const W=(pe=c.value)==null?void 0:pe.querySelector(`#cc-${e.id}`);if(!W)return;const X=W.getBoundingClientRect();p=B.clientX-X.left,g=B.clientY-X.top,document.addEventListener("mousemove",m),document.addEventListener("mouseup",d),B.preventDefault()}function m(B){var Se;if(!f||!c.value)return;const W=c.value.getBoundingClientRect(),X=((Se=u.value)==null?void 0:Se.w)??300;let pe=B.clientX-W.left-p,oe=B.clientY-W.top-g;pe=Math.max(dd-X,Math.min(W.width-dd,pe)),oe=Math.max(0,Math.min(W.height-Cu,oe)),a(e.id,pe,oe)}function d(){f=!1,document.removeEventListener("mousemove",m),document.removeEventListener("mouseup",d)}let _=!1,b=0,v=0,I=0,T=0;const w=Le("");function U(B){u.value.maximized||(i(e.id),_=!0,b=B.clientX,v=B.clientY,I=u.value.w,T=u.value.h,document.addEventListener("mousemove",y),document.addEventListener("mouseup",M),B.preventDefault(),B.stopPropagation())}function y(B){if(!_)return;const W=Math.max(lE,I+(B.clientX-b)),X=Math.max(cE,T+(B.clientY-v));l(e.id,W,X),w.value=`${Math.round(W)}×${Math.round(X)}`}function M(){_=!1,w.value="",document.removeEventListener("mousemove",y),document.removeEventListener("mouseup",M),P.value++}const P=Le(0);$e(lh,()=>{P.value++}),Pn(()=>{var B;document.removeEventListener("mousemove",m),document.removeEventListener("mouseup",d),document.removeEventListener("mousemove",y),document.removeEventListener("mouseup",M),(B=F.value)==null||B.removeEventListener("scroll",$),se()});const F=Le(null);function k(B){if(e.canvas)return[];const W=B.children[0];return W?Array.from(W.children):[]}function $(){const B=F.value,W=e.curvature??0;if(!B)return;const X=k(B);if(!X.length)return;const pe=B.clientHeight,oe=pe/2,Se=W*.0038;X.forEach(Ae=>{if(!Ae.dataset.origFs){const ve=getComputedStyle(Ae);Ae.dataset.origFs=ve.fontSize,Ae.dataset.origLh=ve.lineHeight}if(W===0){Ae.style.fontSize="",Ae.style.lineHeight="";return}const Me=Ae.getBoundingClientRect(),ze=B.getBoundingClientRect(),We=Me.top-ze.top+Me.height/2,Xe=Math.min(1,Math.abs(We-oe)/(pe/2)),Ee=1+Se*Math.cos(Xe*Math.PI/2),R=parseFloat(Ae.dataset.origFs),O=Ae.dataset.origLh,C=O==="normal"?R*1.4:parseFloat(O);isNaN(R)||(Ae.style.fontSize=`${(R*Ee).toFixed(2)}px`),isNaN(C)||(Ae.style.lineHeight=`${(C*Ee).toFixed(2)}px`)})}function se(){const B=F.value;B&&k(B).forEach(W=>{W.style.fontSize="",W.style.lineHeight="",delete W.dataset.origFs,delete W.dataset.origLh})}$e(()=>e.curvature,B=>{(B??0)===0?se():$()}),_n(()=>{var B;(B=F.value)==null||B.addEventListener("scroll",$,{passive:!0}),un($)});function Z(){r(e.id,!u.value.minimized),un(()=>{P.value++})}function J(){o(e.id,!u.value.maximized),un(()=>{P.value++})}function V(){s(e.id,!1)}function he(){i(e.id)}return(B,W)=>u.value&&u.value.visible?(qe(),ht("div",{key:0,id:`cc-${n.id}`,class:zt(["cc",{"cc-minimized":u.value.minimized,"cc-maximized":u.value.maximized,"cc-has-canvas":n.canvas}]),style:Cn(h.value),onMousedown:he},[Ne("div",{class:"cc-titlebar",onMousedown:x},[W[0]||(W[0]=Ne("span",{class:"cc-status-dot"},null,-1)),Ne("span",iE,nn(n.title),1),w.value?(qe(),ht("span",sE,nn(w.value),1)):Ht("",!0),Ne("div",rE,[Ne("button",{class:"cc-btn",title:"Minimize",onClick:Os(Z,["stop"])},"─"),Ne("button",{class:"cc-btn cc-btn-max",title:u.value.maximized?"Restore":"Maximize",onClick:Os(J,["stop"])},nn(u.value.maximized?"⤡":"⤢"),9,oE),Ne("button",{class:"cc-btn cc-btn-close",title:"Close",onClick:Os(V,["stop"])},"✕")])],32),kt(Ne("div",aE,[Ne("div",{ref_key:"bodyEl",ref:F,class:"cc-screen",onScroll:$},[Pc(B.$slots,"default",{resizeKey:P.value},void 0),W[1]||(W[1]=Ne("div",{class:"cc-shine"},null,-1))],544)],512),[[is,!u.value.minimized]]),!u.value.minimized&&!u.value.maximized?(qe(),ht("div",{key:0,class:"cc-resize",onMousedown:Os(U,["stop"])},null,32)):Ht("",!0)],46,nE)):Ht("",!0)}}),ya=ni(uE,[["__scopeId","data-v-ca0af4ca"]]),hE=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,fE=`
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
`,dE=100,pE=ti({__name:"CathodeLoader",props:{theme:{default:"none"},curvature:{default:25},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},label:{default:"BOOTING"}},setup(n){const e=n,t={none:{bg:"rgba(0,0,0,0)",text:"#33ff77",cursor:"#33ff77"},phosphor:{bg:"#060d06",text:"#33ff33",cursor:"#80ff80"},amber:{bg:"#0a0700",text:"#ffb000",cursor:"#ffd060"},paper:{bg:"rgba(0,0,0,0)",text:"#222222",cursor:"#158cba"}},i=Le(null),s=Le(null);let r=null,o=!1;function a(){if(r){try{r.forceContextLoss()}catch{}try{r.dispose()}catch{}r=null}}let l,c,u,h,f,p=null,g=0;function x(T){T-g>=dE&&(_(),g=T),p=requestAnimationFrame(x)}function m(){if(!i.value||!f)return;const T=i.value.clientWidth,w=i.value.clientHeight;T<=0||w<=0||f.width===T&&f.height===w||(f.width=T,f.height=w,r&&r.setSize(T,w,!1),s.value&&(s.value.width=T,s.value.height=w,s.value.style.width=T+"px",s.value.style.height=w+"px"))}function d(){if(!(f!=null&&f.width))return;const T=f.getContext("2d");if(!T)return;const w=f.width,U=f.height,y=t[e.theme]??t.none;T.clearRect(0,0,w,U),T.fillStyle=y.bg,T.fillRect(0,0,w,U);const M=Date.now(),P=(M/500|0)%2===0,F=(M/400|0)%4;T.font=`bold ${Math.max(14,Math.min(w,U)*.06)}px monospace`,T.textAlign="center",T.textBaseline="middle",T.fillStyle=y.text,e.glow&&(T.shadowColor=y.text,T.shadowBlur=14);const k=".".repeat(F).padEnd(3," "),$=`${e.label}${k}`;if(T.fillText($,w/2,U/2),T.shadowBlur=0,P){const se=T.measureText($),Z=T.measureText("M").width,J=parseFloat(T.font),V=w/2+se.width/2+4,he=U/2-J/2+2;T.fillStyle=y.cursor,e.glow&&(T.shadowColor=y.cursor,T.shadowBlur=12),T.fillRect(V,he,Z*.7,J*.95),T.shadowBlur=0}}function _(){if(!f)return;if(d(),o){if(!s.value)return;const w=s.value.getContext("2d");w&&w.drawImage(f,0,0);return}if(!r||!u||!h)return;const T=e.theme==="paper";u.uniforms.uStrength.value=Ys(e.curvature),u.uniforms.uScanlines.value=e.scanlines&&!T?1:0,u.uniforms.uVignette.value=T?0:1,h.needsUpdate=!0,r.render(l,c)}function b(){if(!(!s.value||!i.value)){f=document.createElement("canvas");try{r=new Ks({canvas:s.value,antialias:!1,alpha:!0})}catch{o=!0}if(!o&&!r.getContext()&&(r.dispose(),r=null,o=!0),o){m();return}r.setPixelRatio(1),r.setClearColor(0,0),l=new js,c=new qs(-1,1,1,-1,0,1),h=new gi(f),h.minFilter=qt,h.magFilter=qt,u=new Nn({uniforms:{uTex:{value:h},uStrength:{value:0},uScanlines:{value:1},uVignette:{value:1}},vertexShader:hE,fragmentShader:fE,transparent:!0}),l.add(new Ct(new It(2,2),u)),m()}}let v=null;_n(()=>{b(),_(),p=requestAnimationFrame(x),i.value&&(v=new ResizeObserver(()=>m()),v.observe(i.value))}),Pn(()=>{p!==null&&cancelAnimationFrame(p),v==null||v.disconnect(),a(),h==null||h.dispose(),u==null||u.dispose()}),$e(()=>[e.theme,e.curvature,e.scanlines,e.glow,e.label],()=>_());const I=Je(()=>({background:(t[e.theme]??t.none).bg}));return(T,w)=>(qe(),ht("div",{ref_key:"wrapEl",ref:i,class:"cathode-loader-wrap",style:Cn(I.value)},[Ne("canvas",{ref_key:"canvasEl",ref:s,class:"cathode-loader-canvas"},null,512)],4))}}),wi=ni(pE,[["__scopeId","data-v-d00e5f47"]]),zm=22,Hm=6;function ch(n){const e=Math.max(1,Math.floor(n.width/n.minCellW)),t=Math.floor(n.width/e),i=Math.round(t*n.cellAspect),s=zm+i+Hm;return{rects:Array.from({length:n.count},(o,a)=>({x:a%e*t,y:Math.floor(a/e)*s-n.scrollY,w:t,h:s})),rowH:s,totalH:Math.ceil(n.count/e)*s,cols:e}}function Pu(n,e,t){return e<0?-1:n.findIndex(i=>e>=i.x&&e<i.x+i.w&&t>=i.y&&t<i.y+i.h)}const Vm=(n,e)=>Math.max(0,n-e);function mE(n,e,t,i,s){const r=t.candles[t.candles.length-1],o=`${i}x${s}@${e.dpr}|${t.candles.length}|${r?r.start+":"+r.close:0}|${e.theme}|${e.glow}|${e.showVolume}|${e.slotW}`,a=n.get(t.id);if(a&&a.key===o)return a.canvas;const l=(a==null?void 0:a.canvas)??document.createElement("canvas");l.width=Math.round(i*e.dpr),l.height=Math.round(s*e.dpr);const c=Math.max(1.5,Math.min(e.slotW,i/Math.max(1,t.candles.length))),u=i<260&&t.overlays?t.overlays.map(h=>({...h,label:""})):t.overlays;return Fm(l,{candles:t.candles,slotW:c,scrollX:Math.max(0,t.candles.length*c-i),theme:e.theme,glow:e.glow,showVolume:e.showVolume,volumeFraction:e.volumeFraction,hover:null,overlays:u,compact:!0,colors:e.colors,dpr:e.dpr}),n.set(t.id,{canvas:l,key:o}),l}function Gm(n,e,t){if(!n.width)return;const i=n.getContext("2d");if(!i)return;const s=e.dpr,r={...Gr[e.theme]??Gr.none,...e.colors??{}};i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,n.width,n.height),r.bg&&r.bg!=="rgba(0,0,0,0)"&&(i.fillStyle=r.bg,i.fillRect(0,0,n.width,n.height)),i.setTransform(s,0,0,s,0,0);const{rects:o}=ch({count:e.cells.length,width:n.width/s,minCellW:e.minCellW,cellAspect:e.cellAspect,scrollY:e.scrollY}),a=zm,l=Hm;i.font="600 11px ui-monospace, SFMono-Regular, monospace",i.textBaseline="middle";for(let c=0;c<e.cells.length;c++){const u=e.cells[c],h=o[c];if(h.y+h.h<0||h.y>n.height/s)continue;const f=h.x+l/2,p=h.w-l;i.strokeStyle=u.open?r.candleBull:r.gridline,i.lineWidth=c===e.hoveredCell?2:1,i.strokeRect(f+.5,h.y+.5,p-1,h.h-l-1),i.save(),i.beginPath(),i.rect(f,h.y,p,a),i.clip();const g=h.y+a/2+1,x=u.note?i.measureText(u.note).width+(u.open?22:12):u.open?16:0,m=u.badge?i.measureText(u.badge).width+6:0,d=p-14-m-x;let _=u.title;if(i.measureText(_).width>d){for(;_.length>1&&i.measureText(_+"…").width>d;)_=_.slice(0,-1);_+="…"}let b=f+7;i.fillStyle=r.text,i.textAlign="left",i.fillText(_,b,g),b+=i.measureText(_).width+6,u.badge&&(i.fillStyle=r.accent,i.fillText(u.badge,b,g)),u.note&&(i.textAlign="right",i.fillStyle=u.noteColor||r.accent,i.fillText(u.note,f+p-(u.open?16:7),g),i.textAlign="left"),i.restore(),u.open&&(i.fillStyle=r.candleBull,i.beginPath(),i.arc(f+p-9,h.y+a/2+1,3,0,Math.PI*2),i.fill());const v=h.y+a,I=h.h-a-l;u.candles.length?i.drawImage(mE(t,e,u,p-2,I-1),f+1,v,p-2,I-1):(i.fillStyle=r.accent,i.textAlign="center",i.fillText("· · ·",f+p/2,v+I/2),i.textAlign="left")}}const gE=`
  varying vec2 vUv;
  void main() {
    vUv         = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,vE=ti({__name:"CathodeCandleGrid",props:{cells:{},theme:{default:"none"},curvature:{default:0},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},magnify:{type:Boolean,default:!1},showVolume:{type:Boolean,default:!0},volumeFraction:{default:.22},slotW:{default:3},colors:{},bendField:{type:Boolean,default:!0},minCellW:{default:210},cellAspect:{default:.6}},emits:["cell-click"],setup(n,{emit:e}){const t=n,i=e,s=Le(null),r=Le(null),o=Le(-1),a=Le(0),l={...$t};let c=Math.min(typeof window<"u"&&window.devicePixelRatio||1,2),u=null,h=!1;function f(){if(u){try{u.forceContextLoss()}catch{}try{u.dispose()}catch{}u=null}}let p,g,x,m,d;const _=Le(0),b=Le(0),v=`
  uniform sampler2D uTex;
  uniform float     uStrength;
  uniform float     uScanlines;
  uniform float     uVignette;
  ${Tm}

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

  ${Am}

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

    ${Cm}

    gl_FragColor = color;
  }
`;function I(){if(!(!r.value||!s.value)){d=document.createElement("canvas");try{u=new Ks({canvas:r.value,antialias:!1,alpha:!0,preserveDrawingBuffer:!0})}catch{h=!0}if(!h&&!u.getContext()&&(u.dispose(),u=null,h=!0),h){T();return}u.setPixelRatio(c),u.setClearColor(0,0),p=new js,g=new qs(-1,1,1,-1,0,1),m=new gi(d),m.minFilter=qt,m.magFilter=qt,x=new Nn({uniforms:{uTex:{value:m},uStrength:{value:0},uScanlines:{value:1},uVignette:{value:1},...Rm()},vertexShader:gE,fragmentShader:v,transparent:!0}),p.add(new Ct(new It(2,2),x)),T()}}function T(){if(!s.value||!u&&!h)return;const V=s.value.clientWidth,he=s.value.clientHeight;if(!V||!he)return;_.value=V,b.value=he,c=Math.min(window.devicePixelRatio||1,2);const B=t.bendField?Math.round(V*wm(t.curvature)):V,W=Math.round(B*c),X=Math.round(he*c),pe=d.width!==W||d.height!==X;d.width=W,d.height=X,u?(pe&&m&&(m.dispose(),m=new gi(d),m.minFilter=qt,m.magFilter=qt,x.uniforms.uTex.value=m),u.setPixelRatio(c),u.setSize(V,he)):r.value&&(r.value.width=Math.round(V*c),r.value.height=Math.round(he*c),r.value.style.width=V+"px",r.value.style.height=he+"px"),M()}function w(){return ch({count:t.cells.length,width:((d==null?void 0:d.width)||0)/c,minCellW:t.minCellW,cellAspect:t.cellAspect,scrollY:a.value})}const U=()=>Vm(w().totalH,((d==null?void 0:d.height)||0)/c),y=new Map;function M(){var V;if(d!=null&&d.width){if(Gm(d,{cells:t.cells,theme:t.theme,glow:t.glow,showVolume:t.showVolume,volumeFraction:t.volumeFraction,slotW:t.slotW,colors:t.colors,hoveredCell:o.value,scrollY:a.value,minCellW:t.minCellW,cellAspect:t.cellAspect,dpr:c},y),h){const he=(V=r.value)==null?void 0:V.getContext("2d");he&&r.value&&he.drawImage(d,0,0,d.width,d.height,0,0,r.value.width,r.value.height);return}!u||!x||!m||(x.uniforms.uStrength.value=Ys(t.curvature),x.uniforms.uScanlines.value=t.scanlines&&t.theme!=="paper"?1:0,x.uniforms.uVignette.value=t.theme==="paper"?0:1,Pm(x,t.magnify,l,_.value||d.width,b.value||d.height),m.needsUpdate=!0,u.render(p,g))}}function P(V){if(!r.value)return[-1,-1];const he=r.value.getBoundingClientRect();return bm(V.clientX-he.left,V.clientY-he.top,he.width,he.height,Ys(t.curvature),((d==null?void 0:d.width)||he.width)/c,((d==null?void 0:d.height)||he.height)/c)}function F(V,he){return Pu(w().rects,V,he)}function k(V){const[he,B]=P(V),W=F(he,B);W>=0&&i("cell-click",t.cells[W].id)}function $(V){if(t.magnify&&r.value){const X=Vo(V,r.value);l.x=X.x,l.y=X.y}const[he,B]=P(V),W=F(he,B);W!==o.value?(o.value=W,M()):t.magnify&&M(),r.value&&(r.value.style.cursor=W>=0?"pointer":"default")}function se(){o.value=-1,l.x=$t.x,l.y=$t.y,M()}function Z(V){const he=U();he<=0||(V.preventDefault(),a.value=Math.max(0,Math.min(he,a.value+V.deltaY)),M())}let J=null;return _n(()=>{I(),J=new ResizeObserver(()=>T()),s.value&&J.observe(s.value)}),Pn(()=>{J==null||J.disconnect(),f(),y.clear()}),$e(()=>[t.curvature,t.bendField],()=>un(T)),$e(()=>[t.cells,t.theme,t.glow,t.scanlines,t.showVolume,t.magnify],()=>{a.value=Math.min(a.value,U()),M()},{deep:!1}),(V,he)=>(qe(),ht("div",{ref_key:"wrapEl",ref:s,class:"cathode-candle-grid-wrap"},[Ne("canvas",{ref_key:"canvasEl",ref:r,onClick:k,onMousemove:$,onMouseleave:se,onWheel:Z},null,544)],512))}}),_E=ni(vE,[["__scopeId","data-v-f4e5e064"]]),nl={none:{bg:"rgba(0,0,0,0)",text:"#f0f8ff",dim:"#a0b8d0",left:"#ff9a9a",right:"#a0e8c0",neutral:"#a0b8d0",warn:"#ffd890",surface:"rgba(255,255,255,0.05)",border:"#2a3a50"},paper:{bg:"rgba(0,0,0,0)",text:"#222222",dim:"#888888",left:"#c0392b",right:"#1a8038",neutral:"#888888",warn:"#a06000",surface:"rgba(0,0,0,0.035)",border:"#dee2e6"},phosphor:{bg:"#060d06",text:"#80ff80",dim:"#3fbf3f",left:"#ff8080",right:"#a0ffa0",neutral:"#3fbf3f",warn:"#ffe66d",surface:"rgba(51,255,51,0.05)",border:"#0a250a"},amber:{bg:"#0a0700",text:"#ffd060",dim:"#b08020",left:"#ff8a5a",right:"#ffe6a0",neutral:"#b08020",warn:"#ff9f40",surface:"rgba(255,176,0,0.06)",border:"#3a2a00"}},pd=(n,e)=>e==="left"?n.left:e==="right"?n.right:!e||e==="neutral"?n.dim:e,Ot="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",Et=12;function xc(n,e,t){const i=[];for(const s of e.split(`
`)){let r="";for(const o of s.split(" ")){const a=r?`${r} ${o}`:o;r&&n.measureText(a).width>t?(i.push(r),r=o):r=a}i.push(r)}return i}function lo(n,e,t,i,s,r){const o=Math.min(r,i/2,s/2);n.beginPath(),n.moveTo(e+o,t),n.lineTo(e+i-o,t),n.quadraticCurveTo(e+i,t,e+i,t+o),n.lineTo(e+i,t+s-o),n.quadraticCurveTo(e+i,t+s,e+i-o,t+s),n.lineTo(e+o,t+s),n.quadraticCurveTo(e,t+s,e,t+s-o),n.lineTo(e,t+o),n.quadraticCurveTo(e,t,e+o,t),n.closePath()}function Wm(n,e){var w,U;const t=n.getContext("2d");if(!t)return 0;const i=e.dpr||1,s=n.width/i,r=n.height/i,o={...nl[e.theme]??nl.none,...e.colors??{}};t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,n.width,n.height),t.setTransform(i,0,0,i,0,0),t.fillStyle=o.bg,t.fillRect(0,0,s,r);const a=y=>y>0?o.right:y<0?o.left:o.neutral,l=a(e.value),c=(y,M=10)=>{e.glow&&(t.shadowColor=y,t.shadowBlur=M)},u=()=>{t.shadowBlur=0,t.shadowColor="transparent"},h=Math.max(40,s-Et*2);let f=Et;t.textBaseline="alphabetic",t.textAlign="left";const p=e.readout??`${e.value>0?"+":""}${e.value}`;t.font=`800 34px ${Ot}`;const g=t.measureText(p).width;t.fillStyle=l,c(l,14),t.fillText(p,Et,f+30),u();const x=Et+g+14;e.stance&&(t.font=`700 14px ${Ot}`,t.fillStyle=l,c(l,8),t.fillText(e.stance.toUpperCase(),x,f+15),u()),e.sub&&(t.font=`11px ${Ot}`,t.fillStyle=o.dim,t.fillText(e.sub,x,f+31)),f+=48,t.font=`700 9px ${Ot}`;const m=e.leftLabel.toUpperCase(),d=e.rightLabel.toUpperCase(),_=t.measureText(m).width,b=t.measureText(d).width,v=Et+_+8,I=s-Et-b-8,T=f+10;if(t.fillStyle=o.left,t.fillText(m,Et,T+3),t.fillStyle=o.right,t.textAlign="right",t.fillText(d,s-Et,T+3),t.textAlign="left",I-v>24){const y=t.createLinearGradient(v,0,I,0);y.addColorStop(0,o.left),y.addColorStop(.45,o.surface),y.addColorStop(.55,o.surface),y.addColorStop(1,o.right),lo(t,v,T-4,I-v,8,4),t.save(),t.globalAlpha=.5,t.fillStyle=y,t.fill(),t.restore(),t.strokeStyle=o.border,t.lineWidth=1,t.stroke();const M=(v+I)/2;t.strokeStyle=o.border,t.beginPath(),t.moveTo(M,T-8),t.lineTo(M,T+8),t.stroke();for(const se of[.25,.75]){const Z=v+se*(I-v);t.beginPath(),t.moveTo(Z,T-5),t.lineTo(Z,T+5),t.stroke()}const P=e.max-e.min||1,F=Math.max(0,Math.min(1,(e.shown-e.min)/P)),k=v+F*(I-v),$=a(e.shown);t.beginPath(),t.moveTo(k,T-10),t.lineTo(k-4.5,T-17),t.lineTo(k+4.5,T-17),t.closePath(),t.fillStyle=$,t.fill(),t.beginPath(),t.arc(k,T,6.5,0,Math.PI*2),t.fillStyle=$,c($,12),t.fill(),u(),t.strokeStyle=o.bg==="rgba(0,0,0,0)"?o.border:o.bg,t.lineWidth=2,t.stroke();for(const se of e.marks??[]){const Z=(se.value-e.min)/P;if(Z<0||Z>1)continue;const J=v+Z*(I-v),V=pd(o,se.color);if(t.save(),t.setLineDash([2,2]),t.strokeStyle=V,t.lineWidth=1,t.beginPath(),t.moveTo(J,T-9),t.lineTo(J,T+9),t.stroke(),t.restore(),se.label){t.font=`700 8px ${Ot}`,t.fillStyle=V;const he=t.measureText(se.label).width;t.fillText(se.label,Math.max(v,Math.min(I-he,J-he/2)),T+20)}}}if(f+=(w=e.marks)!=null&&w.some(y=>y.label)?42:30,e.meter){const y=e.meter,M=y.min??0,P=y.max??1,F=P-M||1,k=y.tone==="up"?o.right:y.tone==="down"?o.left:y.tone==="warn"?o.warn:o.neutral;y.label&&(t.font=`700 9px ${Ot}`,t.fillStyle=o.dim,t.fillText(y.label.toUpperCase(),Et,f+9)),y.hint&&(t.font=`9px ${Ot}`,t.fillStyle=o.dim,t.textAlign="right",t.fillText(y.hint,s-Et,f+9),t.textAlign="left"),(y.label||y.hint)&&(f+=15),t.font=`700 12px ${Ot}`;const $=y.valueText??(y.value==null?"—":String(y.value)),se=t.measureText($).width,Z=Et,J=s-Et-se-10,V=f+6,he=!!((U=y.thresholds)!=null&&U.some(B=>B.label));if(J-Z>24){if(lo(t,Z,V-5,J-Z,10,5),t.fillStyle=o.surface,t.fill(),t.strokeStyle=o.border,t.lineWidth=1,t.stroke(),y.value!=null){const B=Math.max(0,Math.min(1,(y.value-M)/F));B>0&&(t.save(),lo(t,Z,V-5,J-Z,10,5),t.clip(),t.globalAlpha=.7,t.fillStyle=k,c(k,8),t.fillRect(Z,V-5,(J-Z)*B,10),t.restore())}for(const B of y.thresholds??[]){const W=(B.value-M)/F;if(W<0||W>1)continue;const X=Z+W*(J-Z),pe=pd(o,B.color);if(t.strokeStyle=pe,t.lineWidth=1,t.beginPath(),t.moveTo(X,V-7),t.lineTo(X,V+7),t.stroke(),B.label){t.font=`700 7.5px ${Ot}`,t.fillStyle=pe;const oe=t.measureText(B.label).width;t.fillText(B.label,Math.max(Z,Math.min(J-oe,X-oe/2)),V+17)}}}t.font=`700 12px ${Ot}`,t.fillStyle=k,t.textAlign="right",c(k,8),t.fillText($,s-Et,V+4),u(),t.textAlign="left",f+=he?32:22}if(e.caption){t.font=`600 11.5px ${Ot}`;const y=xc(t,e.caption,h-18),M=y.length*15+12;lo(t,Et,f,h,M,4),t.fillStyle=o.surface,t.fill(),t.strokeStyle=e.value<0?o.left:o.border,t.lineWidth=1,t.stroke(),t.fillStyle=e.value<0?o.left:e.value>0?o.text:o.dim,y.forEach((P,F)=>t.fillText(P,Et+9,f+17+F*15)),f+=M+10}if(e.note){t.font=`10px ${Ot}`,t.fillStyle=o.dim;const y=xc(t,e.note,h);y.forEach((M,P)=>t.fillText(M,Et,f+10+P*14)),f+=y.length*14+10}if(e.items.length){let P=Et;for(const F of e.items){const k=F.side==="left"?o.left:F.side==="right"?o.right:o.neutral,$=F.side==="left"?e.sideLetters[0]:F.side==="right"?e.sideLetters[1]:"";t.font=`700 10px ${Ot}`;const se=t.measureText(F.label).width;t.font=`700 8px ${Ot}`;const Z=$?t.measureText($).width+6:0;t.font=`10px ${Ot}`;const J=F.value?t.measureText(F.value).width:0,V=7+se+($?4+Z:0)+(F.value?4+J:0)+7;P+V>s-Et&&P>Et&&(P=Et,f+=23),lo(t,P,f,V,18,4),t.fillStyle=o.surface,t.fill(),t.strokeStyle=o.border,t.lineWidth=1,t.stroke(),t.fillStyle=k,t.fillRect(P,f+1,2,16);let he=P+7;t.font=`700 10px ${Ot}`,t.fillStyle=o.text,t.fillText(F.label,he,f+12.5),he+=se+4,$&&(t.font=`700 8px ${Ot}`,t.fillStyle=k,t.fillText($,he+3,f+12),he+=Z+4),F.value&&(t.font=`10px ${Ot}`,t.fillStyle=F.tone==="up"?o.right:F.tone==="down"?o.left:o.dim,t.fillText(F.value,he,f+12.5)),P+=V+5}f+=18}else if(e.emptyText){t.font=`10px ${Ot}`,t.fillStyle=o.dim;const y=xc(t,e.emptyText,h);y.forEach((M,P)=>t.fillText(M,Et,f+10+P*14)),f+=y.length*14}return f+Et}const xE=ti({__name:"CathodeGauge",props:{theme:{default:"none"},curvature:{default:10},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},magnify:{type:Boolean,default:!1},value:{},min:{default:-1},max:{default:1},readout:{},stance:{},sub:{},leftLabel:{default:"−"},rightLabel:{default:"+"},sideLetters:{default:()=>["−","+"]},marks:{default:()=>[]},meter:{default:null},caption:{},note:{},items:{default:()=>[]},emptyText:{},colors:{},animate:{type:Boolean,default:!0}},setup(n){const e=n,t=Le(null),i=Le(null),s=()=>(e.min+e.max)/2,r=Le(e.animate?s():e.value);let o=0;function a(){if(cancelAnimationFrame(o),!e.animate){r.value=e.value,m();return}const P=()=>{const F=e.value-r.value;if(Math.abs(F)<.004){r.value=e.value,m();return}r.value+=F*.18,m(),o=requestAnimationFrame(P)};o=requestAnimationFrame(P)}$e(()=>e.value,a);let l=null,c=!1;function u(){if(l){try{l.forceContextLoss()}catch{}try{l.dispose()}catch{}l=null}}let h,f;const p=new Yi({paint:(P,{dpr:F,glow:k})=>Wm(P,{dpr:F,theme:e.theme,colors:e.colors,glow:k,shown:r.value,value:e.value,min:e.min,max:e.max,readout:e.readout,stance:e.stance,sub:e.sub,leftLabel:e.leftLabel,rightLabel:e.rightLabel,sideLetters:e.sideLetters,marks:e.marks,meter:e.meter,caption:e.caption,note:e.note,items:e.items,emptyText:e.emptyText})});function g(){if(!(!i.value||!t.value)){try{l=new Ks({canvas:i.value,antialias:!1,alpha:!0})}catch{c=!0}if(!c&&!l.getContext()&&(l.dispose(),l=null,c=!0),c){x();return}l.setPixelRatio(1),l.setClearColor(0,0),h=new js,f=new qs(-1,1,1,-1,0,1),h.add(new Ct(new It(2,2),p.material)),x()}}function x(){if(!t.value||!l&&!c)return;const P=t.value.clientWidth,F=t.value.clientHeight;p.resize(P,F)&&(l?(l.setPixelRatio(p.dpr),l.setSize(P,F)):i.value&&(i.value.width=p.canvas.width,i.value.height=p.canvas.height,i.value.style.width=P+"px",i.value.style.height=F+"px"),m())}function m(){if(!p.canvas.width)return;if(c){if(!i.value)return;p.paintOnly(!1);const F=i.value.getContext("2d");F&&(F.setTransform(1,0,0,1,0,0),F.clearRect(0,0,i.value.width,i.value.height),F.drawImage(p.canvas,0,0));return}if(!l)return;const P=e.theme==="paper";p.setLook({curvature:e.curvature,scanlines:e.scanlines&&!P,vignette:!P,magnify:e.magnify}),p.syncUniforms(),p.paint(e.glow),l.render(h,f)}$e(()=>[e.theme,e.curvature,e.scanlines,e.glow,e.readout,e.stance,e.sub,e.leftLabel,e.rightLabel,e.sideLetters,e.marks,e.meter,e.caption,e.note,e.items,e.emptyText,e.colors,e.min,e.max],()=>m(),{deep:!0}),$e(()=>e.magnify,P=>{P||p.setLens(null),m()});function d(P){!e.magnify||!i.value||(p.setLens(Vo(P,i.value)),m())}function _(){p.setLens(null),m()}let b=null,v=null,I=0;const T=Ii("cathodeResetTick",Le(0));$e(T,()=>w());function w(){cancelAnimationFrame(I),I=requestAnimationFrame(x)}function U(P){P.preventDefault()}function y(){l==null||l.dispose(),l=null,c=!1,g(),m()}_n(()=>{un(()=>{var P;g(),i.value&&(i.value.addEventListener("webglcontextlost",U),i.value.addEventListener("webglcontextrestored",y)),t.value&&(b=new ResizeObserver(()=>x()),b.observe(t.value),v=new IntersectionObserver(F=>{F.some(k=>k.isIntersecting)&&w()}),v.observe(t.value)),window.addEventListener("resize",w),(P=window.visualViewport)==null||P.addEventListener("resize",w),a()})}),Pn(()=>{var P,F,k;cancelAnimationFrame(o),cancelAnimationFrame(I),(P=i.value)==null||P.removeEventListener("webglcontextlost",U),(F=i.value)==null||F.removeEventListener("webglcontextrestored",y),b==null||b.disconnect(),v==null||v.disconnect(),window.removeEventListener("resize",w),(k=window.visualViewport)==null||k.removeEventListener("resize",w),u(),p.dispose()});const M=Je(()=>({background:(nl[e.theme]??nl.none).bg}));return(P,F)=>(qe(),ht("div",{ref_key:"wrapEl",ref:t,class:"cathode-gauge-wrap",style:Cn(M.value)},[Ne("canvas",{ref_key:"canvasEl",ref:i,class:"cathode-gauge-canvas",onMousemove:d,onMouseleave:_},null,544)],4))}}),yE=ni(xE,[["__scopeId","data-v-6c2fc3b2"]]),md={type:"change"},uh={type:"start"},Xm={type:"end"},Ma=new Ml,gd=new Gn,ME=Math.cos(70*Su.DEG2RAD),Bt=new ie,xn=2*Math.PI,vt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},yc=1e-6;class SE extends Gb{constructor(e,t=null){super(e,t),this.state=vt.NONE,this.enabled=!0,this.target=new ie,this.cursor=new ie,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Pr.ROTATE,MIDDLE:Pr.DOLLY,RIGHT:Pr.PAN},this.touches={ONE:Mr.ROTATE,TWO:Mr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new ie,this._lastQuaternion=new pi,this._lastTargetPosition=new ie,this._quat=new pi().setFromUnitVectors(e.up,new ie(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new id,this._sphericalDelta=new id,this._scale=1,this._panOffset=new ie,this._rotateStart=new it,this._rotateEnd=new it,this._rotateDelta=new it,this._panStart=new it,this._panEnd=new it,this._panDelta=new it,this._dollyStart=new it,this._dollyEnd=new it,this._dollyDelta=new it,this._dollyDirection=new ie,this._mouse=new it,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wE.bind(this),this._onPointerDown=bE.bind(this),this._onPointerUp=EE.bind(this),this._onContextMenu=LE.bind(this),this._onMouseWheel=CE.bind(this),this._onKeyDown=RE.bind(this),this._onTouchStart=PE.bind(this),this._onTouchMove=DE.bind(this),this._onMouseDown=TE.bind(this),this._onMouseMove=AE.bind(this),this._interceptControlDown=IE.bind(this),this._interceptControlUp=UE.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(md),this.update(),this.state=vt.NONE}update(e=null){const t=this.object.position;Bt.copy(t).sub(this.target),Bt.applyQuaternion(this._quat),this._spherical.setFromVector3(Bt),this.autoRotate&&this.state===vt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=xn:i>Math.PI&&(i-=xn),s<-Math.PI?s+=xn:s>Math.PI&&(s-=xn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Bt.setFromSpherical(this._spherical),Bt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Bt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Bt.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new ie(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new ie(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Bt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ma.origin.copy(this.object.position),Ma.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ma.direction))<ME?this.object.lookAt(this.target):(gd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ma.intersectPlane(gd,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>yc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>yc||this._lastTargetPosition.distanceToSquared(this.target)>yc?(this.dispatchEvent(md),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?xn/60*this.autoRotateSpeed*e:xn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Bt.setFromMatrixColumn(t,0),Bt.multiplyScalar(-e),this._panOffset.add(Bt)}_panUp(e,t){this.screenSpacePanning===!0?Bt.setFromMatrixColumn(t,1):(Bt.setFromMatrixColumn(t,0),Bt.crossVectors(this.object.up,Bt)),Bt.multiplyScalar(e),this._panOffset.add(Bt)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Bt.copy(s).sub(this.target);let r=Bt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/t.clientHeight),this._rotateUp(xn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(xn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-xn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(xn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-xn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/t.clientHeight),this._rotateUp(xn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new it,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function bE(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function wE(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function EE(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Xm),this.state=vt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function TE(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Pr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=vt.DOLLY;break;case Pr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=vt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=vt.ROTATE}break;case Pr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=vt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=vt.PAN}break;default:this.state=vt.NONE}this.state!==vt.NONE&&this.dispatchEvent(uh)}function AE(n){switch(this.state){case vt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case vt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case vt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function CE(n){this.enabled===!1||this.enableZoom===!1||this.state!==vt.NONE||(n.preventDefault(),this.dispatchEvent(uh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Xm))}function RE(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function PE(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Mr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=vt.TOUCH_ROTATE;break;case Mr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=vt.TOUCH_PAN;break;default:this.state=vt.NONE}break;case 2:switch(this.touches.TWO){case Mr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=vt.TOUCH_DOLLY_PAN;break;case Mr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=vt.TOUCH_DOLLY_ROTATE;break;default:this.state=vt.NONE}break;default:this.state=vt.NONE}this.state!==vt.NONE&&this.dispatchEvent(uh)}function DE(n){switch(this._trackPointer(n),this.state){case vt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case vt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case vt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case vt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=vt.NONE}}function LE(n){this.enabled!==!1&&n.preventDefault()}function IE(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function UE(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const FE={bg:"#0d1520",border:"#2a3a50",text:"#c0d0e0",muted:"#6a7f96",accent:"#40a0f0",hover:"rgba(255,255,255,0.07)",divider:"#1e2a3a"},NE=-40,OE=40,vr=2,rt=188,tn=26,Tt=24,Ti=30,Ym=24,Cs=tn+Tt*3+Ti+Ym,Rs=22,co=6,hh="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",Sa=`11px ${hh}`,Mc=`9px ${hh}`,vd=`bold 9px ${hh}`,oi=14,Pt=22,_r=10,br=class br{constructor(e,t={}){Be(this,"mesh");Be(this,"shadow");Be(this,"panel",null);Be(this,"canvas",document.createElement("canvas"));Be(this,"texture");Be(this,"colors");Be(this,"display",{curvature:0,scanlines:!1,glow:!1,magnify:!1});Be(this,"hover",null);Be(this,"h",Cs);Be(this,"cols",null);Be(this,"anchor",{x:0,y:0});Be(this,"dpr",Math.min(window.devicePixelRatio||1,2));Be(this,"scene",null);Be(this,"redraw",null);this.ppu=e,this.colors={...FE,...t},this.texture=new gi(this.canvas),this.texture.colorSpace=Yt,this.mesh=new Ct(new It(rt/e,Cs/e),new Xs({map:this.texture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.mesh.renderOrder=1e6,this.mesh.visible=!1,this.shadow=new Ct(new It((rt+oi*2)/e,(Cs+oi*2)/e),new Xs({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.shadow.renderOrder=999999,this.shadow.position.z=-.04,this.mesh.add(this.shadow),this.layout(Cs)}layout(e){var l;this.h=e;const t=this.dpr,i=this.ppu;this.canvas.width=Math.round(rt*t),this.canvas.height=Math.round(e*t),this.texture.dispose(),this.texture=new gi(this.canvas),this.texture.colorSpace=Yt;const s=this.mesh.material;s.map=this.texture,s.needsUpdate=!0,this.mesh.geometry.dispose(),this.mesh.geometry=new It(rt/i,e/i);const r=document.createElement("canvas");r.width=Math.round((rt+oi*2)*t),r.height=Math.round((e+oi*2)*t);const o=r.getContext("2d");o.scale(t,t),o.shadowColor="rgba(0,0,0,0.55)",o.shadowBlur=oi*.8,o.shadowOffsetY=oi*.3,o.fillStyle="#000",o.fillRect(oi,oi,rt,e);const a=this.shadow.material;(l=a.map)==null||l.dispose(),a.map=new gi(r),a.map.colorSpace=Yt,a.needsUpdate=!0,this.shadow.geometry.dispose(),this.shadow.geometry=new It((rt+oi*2)/i,(e+oi*2)/i)}colRows(){const e=this.cols??[];if(!e.length)return[{row:null,label:"NONE HIDDEN",muted:!0}];const t=e.slice(0,co).map(i=>({row:`col:${i.id}`,label:`↺ ${i.label.toUpperCase()}`}));return e.length>co&&t.push({row:null,label:`+${e.length-co} MORE`,muted:!0}),e.length>=2&&t.push({row:"cols-all",label:"↺ RESTORE ALL"}),t}heightFor(e){return Cs+(e?Rs+(e.length?Math.min(e.length,co)+(e.length>co?1:0)+(e.length>=2?1:0):1)*Tt:0)}get all(){return!!this.scene}get isOpen(){return!!this.panel||!!this.scene}get height(){return this.h}setColors(e){this.colors={...this.colors,...e},this.panel&&this.draw()}open(e,t,i,s){this.close(),this.panel=e,this.display={...s},this.hover=null,this.anchor={x:t,y:i},this.cols=e.content.columns?e.content.columns.hidden().map(r=>({id:r.id,label:r.label})):null,this.layout(this.heightFor(this.cols)),this.place(),e.group.add(this.mesh),this.mesh.visible=!0,this.draw()}place(){const e=this.panel;if(!e)return;const t=e.content.width,i=e.content.height,s=Math.max(4,Math.min(this.anchor.x,t-rt-4)),r=Math.max(4,Math.min(this.anchor.y,i-this.h-4));this.mesh.position.set((s+rt/2-t/2)/this.ppu,(i/2-(r+this.h/2))/this.ppu,.06)}refreshColumns(){const e=this.panel;if(!(e!=null&&e.content.columns))return;this.cols=e.content.columns.hidden().map(i=>({id:i.id,label:i.label}));const t=this.heightFor(this.cols);t!==this.h&&(this.layout(t),this.place()),this.hover=null,this.draw()}openAll(e,t,i,s){this.close(),this.scene=e,this.redraw=s,this.display={...i},this.hover=null,this.cols=null,this.layout(Cs),this.mesh.position.set(t.x+rt/2/this.ppu,t.y-Cs/2/this.ppu,t.z+.06),e.add(this.mesh),this.mesh.visible=!0,this.draw()}close(){this.panel&&this.panel.group.remove(this.mesh),this.scene&&this.scene.remove(this.mesh),this.mesh.visible=!1,this.panel=null,this.scene=null,this.redraw=null,this.hover=null}update(e){this.display={...e},this.draw()}setHover(e){e!==this.hover&&(this.hover=e,this.draw())}rowAtUV(e,t){const i=e*rt,s=(1-t)*this.h,r=s-tn;if(r<0)return null;if(r<Tt*3)return["scanlines","glow","magnify"][Math.floor(r/Tt)];if(r-Tt*3<Ti){if(i>=rt-_r-Pt)return"curve+";if(i>=rt-_r-Pt-54-Pt&&i<rt-_r-Pt-54)return"curve-"}if(this.cols){const a=s-br.COLS_Y-Rs,l=this.colRows();if(a>=0&&a<l.length*Tt)return l[Math.floor(a/Tt)].row}return null}rowCentre(e){if(e==="cols-all"||e.startsWith("col:")){const t=this.colRows().findIndex(i=>i.row===e);return{x:90,y:br.COLS_Y+Rs+Tt*(Math.max(0,t)+.5)}}switch(e){case"scanlines":return{x:90,y:tn+Tt*.5};case"glow":return{x:90,y:tn+Tt*1.5};case"magnify":return{x:90,y:tn+Tt*2.5};case"curve-":return{x:rt-_r-Pt-54-Pt/2,y:tn+Tt*3+Ti/2};case"curve+":return{x:rt-_r-Pt/2,y:tn+Tt*3+Ti/2}}return{x:90,y:tn}}draw(){var h,f;const e=Math.min(window.devicePixelRatio||1,2),t=this.colors,i=this.canvas.getContext("2d");i.setTransform(e,0,0,e,0,0);const s=this.h;i.clearRect(0,0,rt,s),i.fillStyle=t.bg,i.fillRect(0,0,rt,s),i.textBaseline="middle",i.fillStyle=t.accent,i.globalAlpha=.12,i.fillRect(1,1,rt-2,tn-2),i.globalAlpha=1,i.fillStyle=t.accent,i.font=vd,i.letterSpacing="2px",i.textAlign="left",i.fillText(this.scene?"● ALL PANELS":"● DISPLAY",10,tn/2),i.letterSpacing="0px",i.fillStyle=t.muted,i.font=Mc,i.textAlign="right",i.fillText(`CURVE ${this.display.curvature}`,rt-10,tn/2),i.strokeStyle=t.divider,i.beginPath(),i.moveTo(0,tn-.5),i.lineTo(rt,tn-.5),i.stroke(),[["scanlines","SCAN LINES",this.display.scanlines],["glow","GLOW",this.display.glow],["magnify","MAGNIFY (LENS)",this.display.magnify]].forEach(([p,g,x],m)=>{const d=tn+m*Tt;this.hover===p&&(i.fillStyle=t.hover,i.fillRect(1,d,rt-2,Tt));const _=10,b=d+(Tt-12)/2;i.strokeStyle=x?t.accent:t.muted,i.lineWidth=1,i.strokeRect(_+.5,b+.5,11,11),x&&(i.fillStyle=t.accent,i.fillRect(_+2.5,b+2.5,7,7)),i.fillStyle=t.text,i.font=Sa,i.textAlign="left",i.fillText(g,30,d+Tt/2)});const o=tn+Tt*3;i.strokeStyle=t.divider,i.lineWidth=1,i.beginPath(),i.moveTo(0,o+.5),i.lineTo(rt,o+.5),i.stroke(),i.fillStyle=t.text,i.font=Sa,i.textAlign="left",i.fillText("BEND",10,o+Ti/2);const a=(p,g,x)=>{const m=o+(Ti-Pt)/2;this.hover===p&&(i.fillStyle=t.hover,i.fillRect(g,m,Pt,Pt)),i.strokeStyle=this.hover===p?t.accent:t.border,i.lineWidth=1,i.strokeRect(g+.5,m+.5,Pt-1,Pt-1),i.strokeStyle=t.text,i.lineWidth=1.6,i.lineCap="round",i.beginPath(),i.moveTo(g+6,m+Pt/2),i.lineTo(g+Pt-6,m+Pt/2),x&&(i.moveTo(g+Pt/2,m+6),i.lineTo(g+Pt/2,m+Pt-6)),i.stroke()},l=rt-_r-Pt,c=l-54-Pt;a("curve-",c,!1),a("curve+",l,!0),i.fillStyle=t.text,i.font=Sa,i.textAlign="center",i.fillText(String(this.display.curvature),c+Pt+27,o+Ti/2);let u=o+Ti;if(this.cols){i.strokeStyle=t.divider,i.lineWidth=1,i.beginPath(),i.moveTo(0,u+.5),i.lineTo(rt,u+.5),i.stroke(),i.fillStyle=t.accent,i.globalAlpha=.12,i.fillRect(1,u+1,rt-2,Rs-2),i.globalAlpha=1,i.fillStyle=t.accent,i.font=vd,i.textAlign="left",i.letterSpacing="2px",i.fillText("● COLUMNS",10,u+Rs/2),i.letterSpacing="0px",i.fillStyle=t.muted,i.font=Mc,i.textAlign="right",i.fillText(`HIDDEN ${this.cols.length}`,rt-10,u+Rs/2),u+=Rs;for(const p of this.colRows()){p.row&&this.hover===p.row&&(i.fillStyle=t.hover,i.fillRect(1,u,rt-2,Tt)),i.fillStyle=p.muted?t.muted:p.row==="cols-all"?t.accent:t.text,i.font=Sa,i.textAlign="left";let g=p.label;for(;i.measureText(g).width>rt-20&&g.length>4;)g=g.slice(0,-2)+"…";i.fillText(g,10,u+Tt/2),u+=Tt}}i.strokeStyle=t.divider,i.lineWidth=1,i.beginPath(),i.moveTo(0,u+.5),i.lineTo(rt,u+.5),i.stroke(),i.fillStyle=t.muted,i.font=Mc,i.textAlign="left",i.fillText(this.cols?"DRAG A HEADER UP TO HIDE IT":"CMD+SHIFT +/−  BENDS THE PANEL",10,u+Ym/2),i.fillStyle="#000",i.globalAlpha=.09;for(let p=1;p<s;p+=3)i.fillRect(0,p,rt,1);i.globalAlpha=1,i.strokeStyle=t.border,i.lineWidth=1,i.strokeRect(.5,.5,rt-1,s-1),i.strokeStyle=t.accent,i.globalAlpha=.35,i.strokeRect(2.5,2.5,rt-5,s-5),i.globalAlpha=1,this.texture.needsUpdate=!0,(h=this.panel)==null||h.invalidate(),(f=this.redraw)==null||f.call(this)}dispose(){var t;this.close(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.texture.dispose(),this.shadow.geometry.dispose();const e=this.shadow.material;(t=e.map)==null||t.dispose(),e.dispose()}};Be(br,"COLS_Y",tn+Tt*3+Ti),Be(br,"width",rt);let il=br;const _d={bg:"#08130e",bgFocused:"#0f2a1d",line:"#2f6b4c",lineFocused:"#6ee7a7",text:"#6fae8f",textFocused:"#b6f5d2",box:"#2f6b4c",boxFocused:"#3f8f6b",accent:"#6ee7a7",accentText:"#d5fbe6"},Kt=26,BE=5,kE=14,zE=14,HE=24,xd={n:"ns-resize",s:"ns-resize",e:"ew-resize",w:"ew-resize",nw:"nwse-resize",se:"nwse-resize",ne:"nesw-resize",sw:"nesw-resize"},ba=20,wa=18,Ea=4,Ta=8,ks=16,yd="11px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",Md=4,VE={w:240,h:160},GE={w:4e3,h:2600},WE=4096,Sd=(n,e)=>Math.min(window.devicePixelRatio||1,WE/Math.max(n,e));class XE{constructor(e,t){Be(this,"id");Be(this,"content");Be(this,"group",new po);Be(this,"body");Be(this,"bar");Be(this,"glow");Be(this,"_display",{curvature:0,scanlines:!0,glow:!0,magnify:!1});Be(this,"dirty",!0);Be(this,"barDirty",!0);Be(this,"_title");Be(this,"controls");Be(this,"resizable");Be(this,"minSize");Be(this,"maxSize");Be(this,"_grip",null);Be(this,"_minimized",!1);Be(this,"_maximized",!1);Be(this,"hoverControl",null);Be(this,"hoverAction",null);Be(this,"_actions",[]);Be(this,"barCanvas",document.createElement("canvas"));Be(this,"barTexture");var l,c,u,h,f;this.stage=e,this.id=t.id,this._title=t.title??t.id,this.controls=t.controls??[],this._actions=(t.actions??[]).map(p=>({...p})),this.content=t.content,this.resizable=!!t.resizable&&typeof t.content.resize=="function",this.minSize=t.minSize??VE,this.maxSize=t.maxSize??GE,this.glow=t.glow??!0;const i=t.content.surface;if(i.mode!=="world")throw new Error("CathodeStage3D panels need a CathodeSurface created with mode: 'world'");const s=e.pxPerUnit,r=t.content.width/s,o=t.content.height/s,a=Kt/s;if(this.body=new Ct(new It(r,o),i.material),this.barTexture=new gi(this.barCanvas),this.barTexture.colorSpace=Yt,this.bar=new Ct(new It(r,a),new Xs({map:this.barTexture,toneMapped:!1})),this.bar.position.y=o/2+a/2,this.group.add(this.body,this.bar),this.body.userData.panel=this,this.bar.userData.panel=this,this.resizable){const p=ks/s,g=document.createElement("canvas");g.width=g.height=32;const x=g.getContext("2d");x.strokeStyle="#6ee7a7",x.lineWidth=3,x.lineCap="round",x.beginPath();for(const d of[10,18,26])x.moveTo(30,d),x.lineTo(d,30);x.stroke();const m=new gi(g);m.colorSpace=Yt,this._grip=new Ct(new It(p,p),new Xs({map:m,transparent:!0,opacity:.55,depthWrite:!1,toneMapped:!1})),this.group.add(this._grip),this.placeGrip()}t.visible===!1&&(this.group.visible=!1),t.minimized&&(this._minimized=!0,this.body.visible=!1),t.position&&this.group.position.set(...t.position),this.group.rotation.y=t.rotationY??0,t.look&&i.setLook(t.look),this._display={curvature:((l=t.look)==null?void 0:l.curvature)??0,scanlines:((c=t.look)==null?void 0:c.scanlines)??!0,glow:this.glow,magnify:((u=t.look)==null?void 0:u.magnify)??!1},i.resize(t.content.width,t.content.height,Sd(t.content.width,t.content.height)),(f=(h=t.content).attach)==null||f.call(h,()=>this.invalidate())}get grip(){return this._grip}get title(){return this._title}setTitle(e){e!==this._title&&(this._title=e,this.invalidateBar())}placeGrip(){if(!this.grip)return;const e=this.stage.pxPerUnit;this.grip.position.set((this.content.width-ks)/2/e,-(this.content.height-ks)/2/e,.003),this.grip.visible=!this._minimized}setHoverGrip(e){this.grip&&(this.grip.material.opacity=e?1:.55,this.stage.invalidate())}resize(e,t){if(!this.resizable||(e=Math.round(Math.min(this.maxSize.w,Math.max(this.minSize.w,e))),t=Math.round(Math.min(this.maxSize.h,Math.max(this.minSize.h,t))),e===this.content.width&&t===this.content.height))return!1;this.content.resize(e,t),this.content.surface.resize(e,t,Sd(e,t));const i=this.stage.pxPerUnit,s=Kt/i;return this.body.geometry.dispose(),this.body.geometry=new It(e/i,t/i),this.bar.geometry.dispose(),this.bar.geometry=new It(e/i,s),this.bar.position.y=t/i/2+s/2,this.placeGrip(),this.dirty=!0,this.barDirty=!0,this.stage.invalidate(),!0}get minimized(){return this._minimized}get maximized(){return this._maximized}setMinimized(e){this._minimized!==e&&(this._minimized=e,this.body.visible=!e,this.grip&&(this.grip.visible=!e),this.invalidateBar(),e||this.invalidate())}setMaximized(e){this._maximized!==e&&(this._maximized=e,this.invalidateBar())}setHoverControl(e,t=null){this.hoverControl===e&&this.hoverAction===t||(this.hoverControl=e,this.hoverAction=t,this.invalidateBar())}get actions(){return this._actions.map(e=>({...e}))}setActions(e){e.length===this._actions.length&&e.every((i,s)=>i.id===this._actions[s].id&&i.label===this._actions[s].label&&!!i.active==!!this._actions[s].active)||(this._actions=e.map(i=>({...i})),this.invalidateBar())}controlsLeft(){return this.controls.length?this.content.width-Ta-this.controls.length*(ba+Ea)+Ea:this.content.width-Ta}actionRects(){if(!this._actions.length)return[];const e=this.barCanvas.getContext("2d");e.font=yd;const t=this._actions.map(r=>Math.ceil(e.measureText(r.label).width)+14),i=t.reduce((r,o)=>r+o,0)+(t.length-1)*Md;let s=this.controlsLeft()-10-i;return this._actions.map((r,o)=>{const a={id:r.id,x:s,y:(Kt-wa)/2-1,w:t[o],h:wa};return s+=t[o]+Md,a})}controlRect(e){const t=this.controls.indexOf(e);if(t<0)return null;const i=this.controls.length;return{x:this.content.width-Ta-(i-t)*ba-(i-1-t)*Ea,y:(Kt-wa)/2-1,w:ba,h:wa}}controlAt(e,t){for(const i of this.controls){const s=this.controlRect(i);if(e>=s.x&&e<=s.x+s.w&&t>=s.y&&t<=s.y+s.h)return i}return null}actionAt(e,t){for(const i of this.actionRects())if(e>=i.x&&e<=i.x+i.w&&t>=i.y&&t<=i.y+i.h)return i.id;return null}get visible(){return this.group.visible}setVisible(e){this.group.visible!==e&&(this.group.visible=e,e?this.invalidate():this.stage.invalidate())}invalidate(){this.dirty=!0,this.stage.invalidate()}invalidateBar(){this.barDirty=!0,this.stage.invalidate()}setLook(e){this.content.surface.setLook(e);const t=this._display;e.curvature!==void 0&&(t.curvature=e.curvature),e.scanlines!==void 0&&(t.scanlines=e.scanlines),e.magnify!==void 0&&(t.magnify=e.magnify),this.invalidate()}get display(){return{...this._display}}setDisplay(e){this._display={...this._display,...e};const t=this._display;this.content.surface.setLook({curvature:t.curvature,scanlines:t.scanlines,magnify:t.magnify}),this.glow=t.glow,t.magnify||this.content.surface.setLens(null),this.invalidate()}setPosition(e,t,i){this.group.position.set(e,t,i),this.stage.invalidate()}setRotationY(e){this.group.rotation.y=e,this.stage.invalidate()}paintIfDirty(){if(!this.group.visible)return;const e=this.content.surface;this.dirty&&(e.syncUniforms(),e.paint(this.glow),this.dirty=!1),this.barDirty&&(this.drawBar(),this.barDirty=!1)}drawBar(){const e=Math.min(window.devicePixelRatio||1,2),t=this.content.width,i=Kt,s=this.barCanvas;(s.width!==Math.round(t*e)||s.height!==Math.round(i*e))&&(s.width=Math.round(t*e),s.height=Math.round(i*e),this.barTexture.dispose(),this.barTexture=new gi(s),this.barTexture.colorSpace=Yt,this.bar.material.map=this.barTexture,this.bar.material.needsUpdate=!0);const r=s.getContext("2d");r.setTransform(e,0,0,e,0,0);const o=this.stage.focusedId===this.id,a=this.stage.barColors,l=this.stage.barStyle==="cockpit";r.fillStyle=o?a.bgFocused:a.bg,r.fillRect(0,0,t,i),r.fillStyle=o?a.lineFocused:a.line,r.fillRect(0,i-2,t,2),r.textBaseline="middle",r.font="12px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";const c=this.actionRects(),u=l?23:10,h=c.length?c[0].x-8-u:this.controls.length?t-10-(Ta+this.controls.length*(ba+Ea))-(u-10):t-10-u;l?(r.save(),r.fillStyle=a.accent,r.shadowColor=a.accent,r.shadowBlur=4,r.beginPath(),r.arc(12.5,i/2-1,2.5,0,Math.PI*2),r.fill(),r.restore(),r.font="bold 9px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",r.letterSpacing="1.26px",r.fillStyle=(o?a.titleFocused:a.title)??(o?a.textFocused:a.text),r.fillText(this._title.toUpperCase(),u,i/2-1,Math.max(20,h)),r.letterSpacing="0px"):(r.fillStyle=o?a.textFocused:a.text,r.fillText(this._title,u,i/2-1,Math.max(20,h))),this.drawActions(r,o,c),this.drawControls(r,o),this.barTexture.needsUpdate=!0}drawActions(e,t,i){const s=this.stage.barColors;e.font=yd,e.textAlign="center",e.textBaseline="middle",this._actions.forEach((r,o)=>{const a=i[o];r.active?this.fillAlpha(e,s.accent,.28,a):this.hoverAction===r.id&&this.fillAlpha(e,s.accent,.14,a),e.strokeStyle=r.active?s.accent:t?s.boxFocused:s.box,e.lineWidth=1,e.strokeRect(a.x+.5,a.y+.5,a.w-1,a.h-1),e.fillStyle=r.active?s.accentText:t?s.textFocused:s.text,e.fillText(r.label,a.x+a.w/2,a.y+a.h/2+.5)}),e.textAlign="left"}fillAlpha(e,t,i,s){const r=/^#([0-9a-f]{6})$/i.exec(t);if(r){const o=parseInt(r[1],16);e.fillStyle=`rgba(${o>>16&255},${o>>8&255},${o&255},${i})`,e.fillRect(s.x,s.y,s.w,s.h);return}e.save(),e.globalAlpha=i,e.fillStyle=t,e.fillRect(s.x,s.y,s.w,s.h),e.restore()}drawControls(e,t){const i=this.stage.barColors;for(const s of this.controls){const r=this.controlRect(s);this.hoverControl===s&&this.fillAlpha(e,i.accent,.2,r),e.strokeStyle=t?i.textFocused:i.text,e.lineWidth=1.4;const o=r.x+r.w/2,a=r.y+r.h/2;e.beginPath(),s==="info"?(e.arc(o,a,6,0,Math.PI*2),e.moveTo(o,a-.5),e.lineTo(o,a+3),e.moveTo(o,a-3.2),e.lineTo(o,a-2.6)):s==="close"?(e.moveTo(o-4,a-4),e.lineTo(o+4,a+4),e.moveTo(o+4,a-4),e.lineTo(o-4,a+4)):s==="minimize"?this._minimized?(e.moveTo(o-5,a),e.lineTo(o+5,a),e.moveTo(o,a-5),e.lineTo(o,a+5)):(e.moveTo(o-5,a+3),e.lineTo(o+5,a+3)):this._maximized?(e.rect(o-5,a-2,7,6),e.moveTo(o-2,a-2),e.lineTo(o-2,a-5),e.lineTo(o+5,a-5),e.lineTo(o+5,a+1),e.lineTo(o+2,a+1)):e.rect(o-5,a-4,10,8),e.stroke()}}dispose(){var e,t,i;if(this.body.geometry.dispose(),this.bar.geometry.dispose(),this.bar.material.dispose(),this.barTexture.dispose(),this.grip){this.grip.geometry.dispose();const s=this.grip.material;(e=s.map)==null||e.dispose(),s.dispose()}(i=(t=this.content).dispose)==null||i.call(t)}}class YE{constructor(e){Be(this,"renderer");Be(this,"scene",new js);Be(this,"camera");Be(this,"canvas");Be(this,"panels",new Map);Be(this,"pxPerUnit");Be(this,"focusedId",null);Be(this,"barColors",{..._d});Be(this,"barStyle","plain");Be(this,"controls",null);Be(this,"ray",new Vb);Be(this,"ndc",new it);Be(this,"raf",0);Be(this,"rendering",!1);Be(this,"raiseCounter",0);Be(this,"hovered",null);Be(this,"pressed",null);Be(this,"dragging",null);Be(this,"suppressClick",!1);Be(this,"menu",null);Be(this,"lensPanel",null);Be(this,"resizeObserver");Be(this,"disposers",[]);Be(this,"lastCursor","");Be(this,"passThrough");Be(this,"swallowClick",!1);Be(this,"pressedControl",null);Be(this,"resizing",null);Be(this,"hoverGrip",null);Be(this,"hoverBar",null);Be(this,"cancelFly",null);Be(this,"expandedState",null);Be(this,"touchPointer",!1);Be(this,"disposed",!1);this.o=e,this.pxPerUnit=e.pxPerUnit??360,this.passThrough=!!e.passThrough,this.renderer=new Ks({antialias:!0,alpha:!!e.transparent}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setClearColor(e.background??329738,e.transparent?0:1),this.canvas=this.renderer.domElement,this.passThrough||(this.canvas.tabIndex=0),this.canvas.style.cssText="display:block;width:100%;height:100%;outline:none;touch-action:none"+(this.passThrough?";pointer-events:none":""),e.container.appendChild(this.canvas),this.camera=new Un(e.fov??45,1,e.near??.05,e.far??100);const t=e.cameraPosition??[0,.1,3.4];this.camera.position.set(...t),this.camera.lookAt(0,0,0),e.controls&&(this.controls=e.controls(this.camera,this.canvas),this.controls.addEventListener("change",()=>this.invalidate()));const i=this.passThrough?e.inputTarget??document:this.canvas;this.on(i,"pointerdown",s=>this.onPointerDown(s),{capture:!0}),this.on(i,"pointermove",s=>this.onPointerMove(s)),this.passThrough||this.on(this.canvas,"pointerleave",()=>this.setHover(null)),this.on(window,"pointerup",s=>this.onPointerUp(s)),this.on(window,"pointercancel",s=>this.onPointerUp(s)),this.on(i,"click",s=>this.onClick(s),{capture:this.passThrough}),this.on(i,"wheel",s=>this.onWheel(s),{capture:!0,passive:!1}),this.on(this.passThrough?window:this.canvas,"keydown",s=>this.onKey(s)),e.barColors&&(this.barColors={..._d,...e.barColors}),e.barStyle&&(this.barStyle=e.barStyle),e.displayMenu&&(this.menu=new il(this.pxPerUnit,typeof e.displayMenu=="object"?e.displayMenu.colors:{}),this.on(i,"contextmenu",s=>this.onContextMenu(s),{capture:!0})),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e.container),this.resize()}on(e,t,i,s){e.addEventListener(t,i,s),this.disposers.push(()=>e.removeEventListener(t,i,s))}setCameraPose(e){var t,i;this.camera.position.set(...e.position),this.camera.lookAt(...e.target),this.camera.updateMatrixWorld(!0),(i=(t=this.controls)==null?void 0:t.target)==null||i.set(...e.target),this.invalidate()}facingPose(e,t={}){const i=this.panels.get(e);if(!i)return null;i.group.updateWorldMatrix(!0,!0);const s=this.pxPerUnit,r=i.content.height/s,o=Kt/s,a=i.content.width/s,l=r/2+o,c=i.minimized?r/2:-r/2,u=l-c,h=i.body.localToWorld(new ie(0,(l+c)/2,0)),f=new ie(0,0,1).applyQuaternion(i.group.getWorldQuaternion(new pi)),p=Math.tan(Su.degToRad(this.camera.fov/2)),g=Math.max(u/2/p,a/2/(p*this.camera.aspect))*(1+(t.margin??.12)),x=h.clone().addScaledVector(f,g);return{position:[x.x,x.y,x.z],target:[h.x,h.y,h.z]}}framePose(e,t={}){const i=(e??[...this.panels.keys()]).map(T=>this.panels.get(T)).filter(T=>!!T);if(!i.length)return null;const s=this.pxPerUnit,r=Kt/s,o=new ie;for(const T of i)T.group.updateWorldMatrix(!0,!0),o.add(new ie(0,0,1).applyQuaternion(T.group.getWorldQuaternion(new pi)));o.normalize(),isFinite(o.x)||o.set(0,0,1);const a=new ie().crossVectors(new ie(0,1,0),o);a.lengthSq()<1e-6&&a.set(1,0,0),a.normalize();const l=new ie().crossVectors(o,a).normalize();let c=1/0,u=-1/0,h=1/0,f=-1/0,p=0,g=0;for(const T of i){const w=T.content.width/s,U=T.content.height/s,y=U/2+r,M=T.minimized?U/2:-U/2;for(const[P,F]of[[-w/2,M],[w/2,M],[-w/2,y],[w/2,y]]){const k=T.body.localToWorld(new ie(P,F,0)),$=k.dot(a),se=k.dot(l);c=Math.min(c,$),u=Math.max(u,$),h=Math.min(h,se),f=Math.max(f,se),p+=k.dot(o),g++}}const x=1+(t.margin??.08),m=(u-c)*x,d=(f-h)*x,_=Math.tan(Su.degToRad(this.camera.fov/2)),b=Math.max(d/2/_,m/2/(_*this.camera.aspect),t.minDistance??0),v=a.clone().multiplyScalar((c+u)/2).addScaledVector(l,(h+f)/2).addScaledVector(o,p/g),I=v.clone().addScaledVector(o,b);return{position:[I.x,I.y,I.z],target:[v.x,v.y,v.z]}}flyTo(e,t=550){var s;if((s=this.cancelFly)==null||s.call(this),t<=0)return this.setCameraPose(e),Promise.resolve();const i=this.getCameraPose();return new Promise(r=>{const o=performance.now();let a=0;this.cancelFly=()=>{cancelAnimationFrame(a),this.cancelFly=null,r()};const l=c=>{const u=Math.min(1,(c-o)/t),h=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2,f=(p,g)=>[p[0]+(g[0]-p[0])*h,p[1]+(g[1]-p[1])*h,p[2]+(g[2]-p[2])*h];this.setCameraPose({position:f(i.position,e.position),target:f(i.target,e.target)}),u<1?a=requestAnimationFrame(l):(this.cancelFly=null,r())};a=requestAnimationFrame(l)})}getCameraPose(){const e=this.camera.position,t=this.camera.getWorldDirection(new ie).add(e);return{position:[e.x,e.y,e.z],target:[t.x,t.y,t.z]}}footprint(e){const t=this.pxPerUnit,i=e.content.width/t,s=e.content.height/t,r=Kt/t,o=s/2+r,a=e.minimized?s/2:-s/2;return{x0:e.group.position.x-i/2,x1:e.group.position.x+i/2,y0:e.group.position.y+a,y1:e.group.position.y+o}}freeSpot(e,t={}){const i=this.pxPerUnit,s=(t.gap??24)/i,r=e.w/i,o=(e.h+Kt)/i,a=[...this.panels.values()].filter(v=>v.group.visible).map(v=>this.footprint(v)),l=[...this.panels.values()].map(v=>v.group.position.z),c=l.length?l.reduce((v,I)=>v+I,0)/l.length:0,u=(v,I)=>[v+r/2,I-Kt/i-e.h/i/2,c];if(!a.length)return{position:[0,0,0]};const h=a.reduce((v,I)=>({x0:Math.min(v.x0,I.x0),x1:Math.max(v.x1,I.x1),y0:Math.min(v.y0,I.y0),y1:Math.max(v.y1,I.y1)}),{x0:1/0,x1:-1/0,y0:1/0,y1:-1/0}),f=t.near?this.panels.get(t.near):void 0,p=f?(()=>{const v=this.footprint(f);return{x:(v.x0+v.x1)/2,y:(v.y0+v.y1)/2}})():{x:(h.x0+h.x1)/2,y:(h.y0+h.y1)/2},g=[],x=["right","below","left","above"],m=v=>x.indexOf(t.prefer??"right")===x.indexOf(v)?0:1+(x.indexOf(v)-x.indexOf(t.prefer??"right")+4)%4*.01;for(const v of[...a,h]){const I=[v.x0,(v.x0+v.x1)/2-r/2,v.x1-r],T=[v.y1,(v.y0+v.y1)/2+o/2,v.y0+o];for(const w of T)g.push({x0:v.x1+s,y1:w,rank:m("right")}),g.push({x0:v.x0-s-r,y1:w,rank:m("left")});for(const w of I)g.push({x0:w,y1:v.y0-s,rank:m("below")}),g.push({x0:w,y1:v.y1+s+o,rank:m("above")})}const d=v=>a.every(I=>v.x0+r+s*.999<=I.x0||v.x0>=I.x1+s*.999||v.y1-o-s*.999>=I.y1||v.y1<=I.y0-s*.999);let _=null,b=1/0;for(const v of g){if(!d(v))continue;const I=Math.hypot(v.x0+r/2-p.x,v.y1-o/2-p.y)+v.rank*.01;I<b-1e-9&&(b=I,_=v)}return{position:u(_.x0,_.y1)}}get expandedId(){var e;return((e=this.expandedState)==null?void 0:e.id)??null}get expansion(){return this.expandedState?{id:this.expandedState.id,pose:{position:[...this.expandedState.pose.position],target:[...this.expandedState.pose.target]}}:null}restoreExpansion(e,t){const i=this.panels.get(e);i&&(this.expandedState={id:e,pose:t},i.setMaximized(!0),this.invalidate())}expand(e,t={}){var r;const i=this.panels.get(e);if(!i)return Promise.resolve();this.expandedState?(this.expandedState.id!==e&&((r=this.panels.get(this.expandedState.id))==null||r.setMaximized(!1)),this.expandedState.id=e):this.expandedState={id:e,pose:this.getCameraPose()},i.minimized&&this.setPanelMinimized(e,!1),i.setMaximized(!0);const s=this.facingPose(e,{margin:t.margin??.03});return s?this.flyTo(s,t.ms??650):Promise.resolve()}unexpand(e,t={}){var s;const i=this.expandedState;return!i||e!==void 0&&i.id!==e?Promise.resolve():((s=this.panels.get(i.id))==null||s.setMaximized(!1),this.expandedState=null,this.flyTo(i.pose,t.ms??650))}toggleExpand(e,t={}){var i;return((i=this.expandedState)==null?void 0:i.id)===e?this.unexpand(e,t):this.expand(e,t)}addPopup(e,t={}){const i=this.freeSpot({w:e.content.width,h:e.content.height},{near:t.near,gap:t.gap,prefer:t.prefer}),s=this.addPanel({...e,position:i.position,rotationY:0,controls:e.controls??["minimize","maximize","close"]});return this.setFocus(e.id),t.zoom!==!1&&this.expand(e.id,{margin:t.margin,ms:t.ms}),s}closePanel(e,t={}){const i=this.unexpand(e,t);return this.removePanel(e),i}addPanel(e){var i,s;if(this.panels.has(e.id))throw new Error(`CathodeStage3D: duplicate panel id "${e.id}"`);const t=new XE(this,e);return t.content.surface.setAnisotropy(this.renderer.capabilities.getMaxAnisotropy()),(s=(i=t.content).attachMenu)==null||s.call(i,(r,o)=>this.openDisplayMenu(e.id,r,o)),this.panels.set(e.id,t),this.scene.add(t.group),this.raise(t),this.invalidate(),t}removePanel(e){var i,s;const t=this.panels.get(e);t&&(((i=this.expandedState)==null?void 0:i.id)===e&&(this.expandedState=null),this.focusedId===e&&this.setFocus(null),this.hovered===t&&(this.hovered=null),this.pressed===t&&(this.pressed=null),this.lensPanel===t&&(this.lensPanel=null),((s=this.menu)==null?void 0:s.panel)===t&&this.menu.close(),this.scene.remove(t.group),t.dispose(),this.panels.delete(e),this.invalidate())}setPanelVisible(e,t){var s;const i=this.panels.get(e);i&&(i.setVisible(t),t||(this.focusedId===e&&this.setFocus(null),this.hovered===i&&(this.hovered=null),this.pressed===i&&(this.pressed=null),((s=this.dragging)==null?void 0:s.panel)===i&&(this.dragging=null)),this.invalidate())}setPanelMinimized(e,t){const i=this.panels.get(e);i&&(i.setMinimized(t),t&&(this.hovered===i&&(this.hovered=null),this.pressed===i&&(this.pressed=null)),this.invalidate())}setFocus(e){var s,r;if(this.focusedId===e){e&&this.raise(this.panels.get(e));return}const t=this.focusedId&&this.panels.get(this.focusedId);this.focusedId=e,t&&t.invalidateBar();const i=e?this.panels.get(e):null;i&&(this.raise(i),i.invalidateBar()),(r=(s=this.o).onFocus)==null||r.call(s,e),this.invalidate()}raise(e){e.body.renderOrder=e.bar.renderOrder=++this.raiseCounter,e.grip&&(e.grip.renderOrder=e.body.renderOrder+.5)}getLayout(){const e={};for(const[t,i]of this.panels)e[t]={x:i.group.position.x,y:i.group.position.y,z:i.group.position.z,rotY:i.group.rotation.y,visible:i.visible,minimized:i.minimized,...i.resizable?{size:{w:i.content.width,h:i.content.height}}:{}};return e}applyLayout(e){for(const[t,i]of Object.entries(e)){const s=this.panels.get(t);s&&(s.group.position.set(i.x??s.group.position.x,i.y??s.group.position.y,i.z??s.group.position.z),i.rotY!==void 0&&(s.group.rotation.y=i.rotY),i.visible!==void 0&&this.setPanelVisible(t,i.visible),i.minimized!==void 0&&this.setPanelMinimized(t,i.minimized),i.size&&s.resize(i.size.w,i.size.h))}this.invalidate()}invalidate(){this.disposed||this.raf||this.rendering||(this.raf=requestAnimationFrame(()=>{this.raf=0,this.frame()}))}frame(){var e;if(!this.disposed){this.rendering=!0;for(const t of this.panels.values())t.paintIfDirty();(e=this.controls)==null||e.update(),this.renderer.render(this.scene,this.camera),this.rendering=!1}}resize(){const e=this.o.container.clientWidth,t=this.o.container.clientHeight;!e||!t||(this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.invalidate())}setRay(e,t){const i=this.canvas.getBoundingClientRect();this.ndc.set((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1),this.ray.setFromCamera(this.ndc,this.camera)}contentAt(e,t,i){this.setRay(t,i);const s=this.ray.intersectObject(e.body)[0];return s!=null&&s.uv?e.content.surface.contentPoint(s.uv.x,s.uv.y):null}hitScaleAt(e,t,i){const s=this.contentAt(e,t-4,i),r=this.contentAt(e,t+4,i);return!s||!r?1:Math.max(1,Math.abs(r.x-s.x)/8)}edgeAt(e,t,i,s){if(!e.resizable||e.minimized)return null;const r=this.touchPointer,o=r?kE:BE,a=r?HE:zE,l=e.content.width,c=e.content.height,u=-Kt,h=i<a,f=i>l-a,p=s<u+a,g=s>c-a,x=i<o,m=i>l-o,d=s<u+o,_=s>c-o;return p&&h?"nw":p&&f?"ne":g&&h?"sw":g&&f?"se":d?"n":_?"s":x?"w":m?"e":null}pick(e,t){this.setRay(e,t);const i=[];for(const g of this.panels.values())g.visible&&(g.minimized||i.push(g.body),i.push(g.bar));const s=this.ray.intersectObjects(i,!1);if(!s.length)return null;const r=s[0].distance;let o=s[0];for(const g of s)g.distance-r<.001&&g.object.renderOrder>o.object.renderOrder&&(o=g);const a=o.object.userData.panel,l=o.object===a.bar?"bar":"body",c=l==="body"&&o.uv?a.content.surface.contentPoint(o.uv.x,o.uv.y):null,u=l==="bar"&&o.uv?a.controlAt(o.uv.x*a.content.width,(1-o.uv.y)*Kt):null,h=l==="bar"&&o.uv&&!u?a.actionAt(o.uv.x*a.content.width,(1-o.uv.y)*Kt):null,f=l==="body"&&a.resizable&&!a.minimized&&!!o.uv&&o.uv.x*a.content.width>a.content.width-ks&&(1-o.uv.y)*a.content.height>a.content.height-ks,p=o.uv?this.edgeAt(a,l,o.uv.x*a.content.width,l==="bar"?(1-o.uv.y)*Kt-Kt:(1-o.uv.y)*a.content.height):null;return{panel:a,part:l,content:c,control:p?null:u,action:p?null:h,handle:f,edge:p,uv:o.uv?{x:o.uv.x,y:o.uv.y}:null}}clientPointForContent(e,t,i){const s=this.panels.get(e);if(!s)return null;const r=s.content.surface,o=s.content.width,a=s.content.height;let l=t/o,c=1-i/a;const u=(g,x)=>r.contentPoint(g,x);for(let g=0;g<12;g++){const x=u(l,c);if(!x){l=.5+(l-.5)*.8,c=.5+(c-.5)*.8;continue}const m=x.x-t,d=x.y-i;if(Math.hypot(m,d)<.05)break;const _=1e-4,b=u(l+_,c),v=u(l,c+_);if(!b||!v)break;const I=(b.x-x.x)/_,T=(v.x-x.x)/_,w=(b.y-x.y)/_,U=(v.y-x.y)/_,y=I*U-T*w;if(Math.abs(y)<1e-9)break;l-=(U*m-T*d)/y,c-=(-w*m+I*d)/y}const h=u(l,c);if(!h||Math.hypot(h.x-t,h.y-i)>1.5)return null;s.group.updateWorldMatrix(!0,!0);const f=s.body.localToWorld(new ie((l-.5)*(o/this.pxPerUnit),(c-.5)*(a/this.pxPerUnit),0));f.project(this.camera);const p=this.canvas.getBoundingClientRect();return{x:p.left+(f.x+1)/2*p.width,y:p.top+(1-f.y)/2*p.height}}clientPointForHandle(e){const t=this.panels.get(e);if(!t||!t.resizable)return null;t.group.updateWorldMatrix(!0,!0);const i=this.pxPerUnit,s=t.body.localToWorld(new ie((t.content.width/2-ks/2)/i,-(t.content.height/2-ks/2)/i,0)).project(this.camera),r=this.canvas.getBoundingClientRect();return{x:r.left+(s.x+1)/2*r.width,y:r.top+(1-s.y)/2*r.height}}clientPointForAction(e,t){const i=this.panels.get(e),s=i==null?void 0:i.actionRects().find(l=>l.id===t);if(!i||!s)return null;i.group.updateWorldMatrix(!0,!0);const r=this.pxPerUnit,o=i.bar.localToWorld(new ie((s.x+s.w/2-i.content.width/2)/r,-(s.y+s.h/2-Kt/2)/r,0)).project(this.camera),a=this.canvas.getBoundingClientRect();return{x:a.left+(o.x+1)/2*a.width,y:a.top+(1-o.y)/2*a.height}}clientPointForControl(e,t){const i=this.panels.get(e),s=i==null?void 0:i.controlRect(t);if(!i||!s)return null;i.group.updateWorldMatrix(!0,!0);const r=this.pxPerUnit,o=new ie((s.x+s.w/2-i.content.width/2)/r,0,0);o.y=(Kt/2-(s.y+s.h/2))/r;const a=i.bar.localToWorld(o).project(this.camera),l=this.canvas.getBoundingClientRect();return{x:l.left+(a.x+1)/2*l.width,y:l.top+(1-a.y)/2*l.height}}clientPointForBar(e){const t=this.panels.get(e);if(!t)return null;t.group.updateWorldMatrix(!0,!0);const i=t.bar.getWorldPosition(new ie).project(this.camera),s=this.canvas.getBoundingClientRect();return{x:s.left+(i.x+1)/2*s.width,y:s.top+(1-i.y)/2*s.height}}send(e,t,i,s={}){var a,l;const r=this.contentAt(e,i.clientX,i.clientY),o={kind:t,x:r?r.x:-1,y:r?r.y:-1,hitScale:r?this.hitScaleAt(e,i.clientX,i.clientY):1,clientX:i.clientX,clientY:i.clientY,deltaX:s.deltaX??0,deltaY:s.deltaY??0,detail:t==="click"?i.detail??0:0,shiftKey:!!i.shiftKey};return((l=(a=e.content).pointer)==null?void 0:l.call(a,o))??null}setCursor(e){e!==this.lastCursor&&(this.lastCursor=e,this.o.onCursor?this.o.onCursor(e):this.canvas.style.cursor=e)}setHover(e,t){this.hovered&&this.hovered!==e&&this.send(this.hovered,"leave",t??{clientX:-1,clientY:-1}),this.hovered=e,e||(this.setCursor(""),this.setLens(null))}accepts(e){return!this.passThrough||!this.o.shouldHandle||this.o.shouldHandle(e.target)}onPointerDown(e){var i;if(e.button!==0||!this.accepts(e))return;if(this.touchPointer=e.pointerType==="touch",(i=this.menu)!=null&&i.isOpen){const s=this.pickMenu(e.clientX,e.clientY);if(s){e.preventDefault(),e.stopPropagation(),this.suppressClick=!0,this.menuAct(s);return}this.menu.close(),this.invalidate()}this.passThrough||this.canvas.focus({preventScroll:!0});const t=this.pick(e.clientX,e.clientY);if(!t){this.passThrough&&this.setFocus(null);return}this.passThrough&&(e.stopPropagation(),this.swallowClick=!0),this.controls&&(this.controls.enabled=!1),this.setFocus(t.panel.id),this.suppressClick=!1,t.edge?(this.startResize(t.panel,t.edge),this.setCursor(xd[t.edge])):t.part==="bar"&&(t.control||t.action)?(this.pressedControl={panel:t.panel,control:t.control,action:t.action},this.setCursor("pointer")):t.part==="bar"?(this.startDrag(t.panel),this.setCursor("grabbing")):(this.pressed=t.panel,this.send(t.panel,"down",e))}onPointerMove(e){var s;if(this.resizing){this.resizeTo(e);return}if(this.dragging){this.dragTo(e);return}if(this.pressed){this.send(this.pressed,"drag",e);return}if(this.pressedControl)return;if(!this.accepts(e)){this.setHover(null,e),this.setHoverBar(null,null),this.setHoverGrip(null);return}if((s=this.menu)!=null&&s.isOpen){const r=this.pickMenu(e.clientX,e.clientY);if(this.menu.setHover(r),r){this.setHover(null,e),this.setHoverBar(null,null),this.setHoverGrip(null),this.setLens(null),this.setCursor("pointer");return}}this.touchPointer=e.pointerType==="touch";const t=this.pick(e.clientX,e.clientY);if(this.setLens(t&&t.part==="body"&&!t.edge?t:null),this.setHoverGrip(t!=null&&t.handle?t.panel:null),this.setHover(t&&t.part==="body"&&!t.edge?t.panel:null,e),this.setHoverBar(t&&t.part==="bar"?t.panel:null,(t==null?void 0:t.control)??null,(t==null?void 0:t.action)??null),!t){this.setCursor("");return}if(t.edge){this.setCursor(xd[t.edge]);return}if(t.part==="bar"){this.setCursor(t.control||t.action?"pointer":"grab");return}const i=this.send(t.panel,"move",e);i&&this.setCursor(i)}setHoverBar(e,t,i=null){this.hoverBar&&this.hoverBar!==e&&this.hoverBar.setHoverControl(null,null),this.hoverBar=e,e==null||e.setHoverControl(t,i)}setHoverGrip(e){this.hoverGrip&&this.hoverGrip!==e&&this.hoverGrip.setHoverGrip(!1),this.hoverGrip=e,e==null||e.setHoverGrip(!0)}onPointerUp(e){var t,i,s,r;if(this.pressedControl=null,this.resizing){const o=this.resizing;if(this.resizing=null,o.moved){this.suppressClick=!0;const a=o.panel.group.position;(i=(t=this.o).onPanelResized)==null||i.call(t,o.panel.id,{w:o.panel.content.width,h:o.panel.content.height},{x:a.x,y:a.y,z:a.z})}this.setCursor("")}if(this.dragging){this.dragging.moved&&(this.suppressClick=!0);const o=this.dragging.panel;this.dragging=null,this.setCursor(""),(r=(s=this.o).onPanelMoved)==null||r.call(s,o.id,{x:o.group.position.x,y:o.group.position.y,z:o.group.position.z})}this.pressed&&(this.send(this.pressed,"up",e),this.pressed=null),this.controls&&(this.controls.enabled=!0)}onClick(e){var i,s,r,o,a,l;if(!this.accepts(e))return;if(this.passThrough&&this.swallowClick&&(this.swallowClick=!1,e.stopPropagation()),this.suppressClick){this.suppressClick=!1;return}const t=this.pick(e.clientX,e.clientY);t&&this.passThrough&&e.stopPropagation(),t&&t.part==="body"&&this.send(t.panel,"click",e),t&&t.part==="bar"&&(t.control?(s=(i=this.o).onPanelControl)==null||s.call(i,t.panel.id,t.control):t.action?(o=(r=this.o).onPanelAction)==null||o.call(r,t.panel.id,t.action):e.detail>=2&&((l=(a=this.o).onPanelActivate)==null||l.call(a,t.panel.id)))}onWheel(e){if(!this.accepts(e))return;const t=this.pick(e.clientX,e.clientY);!t||t.part!=="body"||(e.preventDefault(),e.stopImmediatePropagation(),this.send(t.panel,"wheel",e,{deltaX:e.deltaX,deltaY:e.deltaY}))}onKey(e){if(this.passThrough){const i=e.target;if(i&&(i.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(i.tagName)))return}if(this.menu){if(e.key==="Escape"&&this.menu.isOpen){this.menu.close(),this.invalidate();return}if(e.metaKey&&e.shiftKey&&/^[=+\-_]$/.test(e.key)){const i=this.menu.panel??this.hovered;if(i){e.preventDefault(),this.stepBend(i,e.key==="="||e.key==="+"?vr:-vr);return}}}const t=this.focusedId?this.panels.get(this.focusedId):null;t!=null&&t.content.key&&(t.content.key(e),t.invalidate())}onContextMenu(e){if(!this.menu)return;if(!this.accepts(e)){this.menu.close(),this.invalidate();return}if(this.dragging||this.resizing)return;const t=this.pick(e.clientX,e.clientY);if(!t){this.openSceneMenu(e);return}e.preventDefault(),e.stopPropagation(),this.setFocus(t.panel.id);const i=t.panel.content.width,s=t.panel.content.height,r=t.part==="body"&&t.uv||t.uv?t.uv.x*i:0,o=t.part==="body"&&t.uv?(1-t.uv.y)*s:0;this.menu.open(t.panel,r,o,t.panel.display),this.invalidate()}openDisplayMenu(e,t=8,i=8){const s=this.panels.get(e);!this.menu||!s||(this.menu.open(s,t,i,s.display),this.invalidate())}setMenuColors(e){var t;(t=this.menu)==null||t.setColors(e),this.invalidate()}setBarColors(e){this.barColors={...this.barColors,...e};for(const t of this.panels.values())t.invalidateBar();this.invalidate()}setBarStyle(e){if(this.barStyle!==e){this.barStyle=e;for(const t of this.panels.values())t.invalidateBar();this.invalidate()}}closeDisplayMenu(){var e;(e=this.menu)!=null&&e.isOpen&&(this.menu.close(),this.invalidate())}get displayMenuPanel(){var e;return((e=this.menu)==null?void 0:e.panel)??null}pickMenu(e,t){var s;if(!((s=this.menu)!=null&&s.isOpen))return null;this.setRay(e,t);const i=this.ray.intersectObject(this.menu.mesh,!1)[0];return i!=null&&i.uv?this.menu.rowAtUV(i.uv.x,i.uv.y):null}clientPointForMenuRow(e){var o;if(!((o=this.menu)!=null&&o.isOpen))return null;const{x:t,y:i}=this.menu.rowCentre(e);this.menu.mesh.updateWorldMatrix(!0,!1);const s=this.menu.mesh.localToWorld(new ie((t-il.width/2)/this.pxPerUnit,(this.menu.height/2-i)/this.pxPerUnit,0)).project(this.camera),r=this.canvas.getBoundingClientRect();return{x:r.left+(s.x+1)/2*r.width,y:r.top+(1-s.y)/2*r.height}}openSceneMenu(e){const t=this.menu;if(typeof this.o.displayMenu=="object"&&this.o.displayMenu.scene===!1){t.isOpen&&(t.close(),this.invalidate());return}const i=[...this.panels.values()].filter(o=>o.visible);if(!i.length){t.isOpen&&(t.close(),this.invalidate());return}this.setRay(e.clientX,e.clientY);const s=i.reduce((o,a)=>o+a.group.position.z,0)/i.length,r=new ie;if(!this.ray.ray.intersectPlane(new Gn(new ie(0,0,1),-s),r)){t.isOpen&&(t.close(),this.invalidate());return}e.preventDefault(),e.stopPropagation(),this.setFocus(null),t.openAll(this.scene,r,this.allDisplay(),()=>this.invalidate()),this.invalidate()}allDisplay(){const e=[...this.panels.values()].filter(t=>t.visible);return{scanlines:e.every(t=>t.display.scanlines),glow:e.every(t=>t.display.glow),magnify:e.every(t=>t.display.magnify),curvature:Math.round(e.reduce((t,i)=>t+i.display.curvature,0)/Math.max(1,e.length))}}menuAct(e){var r,o,a,l;if(e==="cols-all"||e.startsWith("col:")){const c=(o=(r=this.menu)==null?void 0:r.panel)==null?void 0:o.content.columns;if(!c)return;e==="cols-all"?c.restoreAll():c.restore(e.slice(4)),this.menu.refreshColumns(),this.invalidate();return}if((a=this.menu)!=null&&a.all){const c=[...this.panels.values()].filter(h=>h.visible),u=this.allDisplay();for(const h of c)if(e==="curve-"||e==="curve+")this.stepBend(h,e==="curve+"?vr:-vr);else{const f=e;this.applyDisplay(h,{[f]:!u[f]})}this.menu.update(this.allDisplay());return}const t=(l=this.menu)==null?void 0:l.panel;if(!t)return;const i=t.display;if(e==="curve-"||e==="curve+"){this.stepBend(t,e==="curve+"?vr:-vr);return}const s=e;this.applyDisplay(t,{[s]:!i[s]})}stepBend(e,t){this.applyDisplay(e,{curvature:Math.max(NE,Math.min(OE,e.display.curvature+t))})}applyDisplay(e,t){var i,s,r;e.setDisplay(t),((i=this.menu)==null?void 0:i.panel)===e&&this.menu.update(e.display),(r=(s=this.o).onPanelDisplay)==null||r.call(s,e.id,e.display),this.invalidate()}setLens(e){const t=e&&e.uv&&e.panel.display.magnify?e.panel:null;this.lensPanel&&this.lensPanel!==t&&(this.lensPanel.content.surface.setLens(null),this.lensPanel.invalidate()),this.lensPanel=t,t&&e.uv&&(t.content.surface.setLens({x:e.uv.x,y:e.uv.y}),t.invalidate())}startResize(e,t){var p;(p=this.menu)==null||p.close(),e.group.updateWorldMatrix(!0,!0);const i=e.group.getWorldQuaternion(new pi),s=new ie(1,0,0).applyQuaternion(i),r=new ie(0,1,0).applyQuaternion(i),o=new ie(0,0,1).applyQuaternion(i),a=this.pxPerUnit,l=e.body.localToWorld(new ie(-e.content.width/a/2,e.content.height/a/2,0)),c=new Gn().setFromNormalAndCoplanarPoint(o,l),u=new ie;let h=0,f=0;if(this.ray.ray.intersectPlane(c,u)){const g=u.sub(l);h=g.dot(s)*a,f=-g.dot(r)*a}this.resizing={panel:e,edge:t,tl:l,right:s,up:r,plane:c,w0:e.content.width,h0:e.content.height,u0:h,v0:f,moved:!1}}resizeTo(e){const t=this.resizing;this.setRay(e.clientX,e.clientY);const i=new ie;if(!this.ray.ray.intersectPlane(t.plane,i))return;const s=this.pxPerUnit,r=i.sub(t.tl),o=r.dot(t.right)*s-t.u0,a=-r.dot(t.up)*s-t.v0,l=t.panel,c=v=>Math.round(Math.min(l.maxSize.w,Math.max(l.minSize.w,v))),u=v=>Math.round(Math.min(l.maxSize.h,Math.max(l.minSize.h,v))),h=t.edge.includes("w"),f=t.edge.includes("e"),p=t.edge.includes("n"),g=t.edge.includes("s"),x=h?c(t.w0-o):f?c(t.w0+o):t.w0,m=p?u(t.h0-a):g?u(t.h0+a):t.h0;if(x===l.content.width&&m===l.content.height)return;const d=h?t.w0-x:0,_=p?t.h0-m:0,b=t.tl.clone().addScaledVector(t.right,d/s).addScaledVector(t.up,-_/s);l.group.position.copy(b).addScaledVector(t.right,x/s/2).addScaledVector(t.up,-m/s/2),l.resize(x,m),t.moved=!0}startDrag(e){var o;(o=this.menu)==null||o.close(),e.group.updateWorldMatrix(!0,!0);const t=new ie(0,0,1).applyQuaternion(e.group.quaternion),i=new Gn().setFromNormalAndCoplanarPoint(t,e.group.position),s=new ie,r=new ie;this.ray.ray.intersectPlane(i,s)&&r.copy(e.group.position).sub(s),this.dragging={panel:e,plane:i,offset:r,moved:!1}}dragTo(e){const t=this.dragging;this.setRay(e.clientX,e.clientY);const i=new ie;this.ray.ray.intersectPlane(t.plane,i)&&(t.panel.group.position.copy(i.add(t.offset)),t.moved=!0,this.invalidate())}dispose(){var e,t,i;this.disposed=!0,(e=this.cancelFly)==null||e.call(this),cancelAnimationFrame(this.raf),this.resizeObserver.disconnect();for(const s of this.disposers)s();for(const s of[...this.panels.values()])this.removePanel(s.id);(t=this.menu)==null||t.dispose(),(i=this.controls)==null||i.dispose();try{this.renderer.forceContextLoss()}catch{}this.renderer.dispose(),this.canvas.remove()}}function $E(n){const e=cl();return e.run(()=>{const t=Le(0),i=Le(0),s=Le(0),r=Le(-1),o=new Map,a=()=>{var _;return((_=n.minCellW)==null?void 0:_.call(n))??210},l=()=>{var _;return((_=n.cellAspect)==null?void 0:_.call(n))??.6},c=()=>ch({count:n.cells().length,width:t.value,minCellW:a(),cellAspect:l(),scrollY:s.value}),u=()=>Vm(c().totalH,i.value);$e([n.cells,n.theme,()=>{var _;return(_=n.showVolume)==null?void 0:_.call(n)},()=>{var _;return(_=n.volumeFraction)==null?void 0:_.call(n)},()=>{var _;return(_=n.slotW)==null?void 0:_.call(n)},()=>{var _;return(_=n.colors)==null?void 0:_.call(n)},a,l],()=>{s.value=Math.min(s.value,u()),n.host.redraw()}),$e([s,r],()=>n.host.redraw());function h(_,b){t.value=_,i.value=b,s.value=Math.min(s.value,u()),n.host.redraw()}function f(_){const b=u();return b<=0?!1:(s.value=Math.max(0,Math.min(b,s.value+_)),!0)}function p(_,b){const v=Pu(c().rects,_,b);return v>=0?n.cells()[v].id:null}function g(_,b){const v=Pu(c().rects,_,b);return r.value=v,v}function x(){r.value=-1}function m(_,{dpr:b,glow:v}){var I,T,w,U;Gm(_,{cells:n.cells(),theme:n.theme(),glow:v,showVolume:((I=n.showVolume)==null?void 0:I.call(n))??!0,volumeFraction:((T=n.volumeFraction)==null?void 0:T.call(n))??.22,slotW:((w=n.slotW)==null?void 0:w.call(n))??3,colors:(U=n.colors)==null?void 0:U.call(n),hoveredCell:r.value,scrollY:s.value,minCellW:a(),cellAspect:l(),dpr:b},o)}function d(){o.clear(),e.stop()}return{viewW:t,viewH:i,scrollY:s,hoveredCell:r,layout:c,maxScroll:u,setViewport:h,wheel:f,cellIdAt:p,hover:g,leave:x,paint:m,dispose:d}})}function qE(n){let e=()=>{};const t=n.theme??"phosphor",i=Dm({columnDefs:()=>n.columnDefs,defaultColDef:()=>n.defaultColDef,rowData:()=>n.rowData,pinnedBottomRowData:()=>n.pinnedBottomRowData,rowHeight:()=>n.rowHeight??28,theme:()=>t,emit:n.emit??(()=>{}),host:{redraw:()=>e(),openColumnMenu:(c,u)=>s(c,u)},columnMenu:()=>!0});let s=()=>{};i.init(),i.setViewport(n.width,n.height,n.width,n.height);const r=new Yi({mode:"world",paint:(c,u)=>i.paint(c,u)}),o=c=>{const u={cx:c.x,cy:c.y,hitScale:c.hitScale};switch(c.kind){case"move":return i.resizing?null:i.hover(u);case"leave":return i.leave(),null;case"down":return i.pointerDown(u,c.clientX,c.clientY),null;case"drag":return i.globalMove(c.clientX,c.clientY),null;case"up":return i.globalUp(),null;case"click":return i.click(u,{shiftKey:c.shiftKey,detail:c.detail}),null;case"wheel":return i.wheel(c.deltaX,c.deltaY,c.shiftKey),null}},a=c=>{if(i.activeFilter.value){if(c.key==="Escape"){c.preventDefault(),i.clearFilter();return}if(c.key==="Enter"){c.preventDefault(),i.closeFilter();return}if(c.key==="Backspace"){c.preventDefault(),i.setFilterText(i.filterPopupValue.value.slice(0,-1)),e();return}if(c.key.length===1&&!c.ctrlKey&&!c.metaKey){c.preventDefault(),i.setFilterText(i.filterPopupValue.value+c.key),e();return}}i.keyDown(c)},l={model:i,surface:r,width:n.width,height:n.height,attach:c=>{e=c},attachMenu:c=>{s=c},columns:{hidden:()=>i.hiddenColumns.value.map(c=>({id:c.colId,label:c.label})),restore:c=>{i.showColumn(c)},restoreAll:()=>{i.showAllColumns()}},pointer:o,key:a,resize(c,u){l.width=c,l.height=u,i.setViewport(c,u,c,u),e()},dispose:()=>{i.dispose(),r.dispose()}};return l}function bd(n){let e=()=>{};const t=hl({entries:n.entries,theme:n.theme??"phosphor",showTimestamps:n.showTimestamps,formatTs:n.formatTs,wordWrap:n.wordWrap,maxLines:n.maxLines}),i=Im({entries:()=>t.entries,theme:()=>t.theme??"phosphor",showTimestamps:()=>t.showTimestamps??!0,formatTs:()=>t.formatTs,wordWrap:()=>t.wordWrap??!0,maxLines:()=>t.maxLines??0,host:{redraw:()=>e()}});i.setViewport(n.width,n.height),i.scrollToBottom();const s=new Yi({mode:"world",paint:(c,u)=>i.paint(c,u)});let r={x:0,y:0},o=!1;const a=c=>{switch(c.kind){case"move":return i.hover(c.x<0?-1:c.y),null;case"leave":return i.leave(),null;case"down":return r={x:c.clientX,y:c.clientY},o=!1,i.panStart(c.clientX*c.hitScale,c.clientY*c.hitScale),null;case"drag":return Math.hypot(c.clientX-r.x,c.clientY-r.y)>4&&(o=!0),i.panMove(c.clientX*c.hitScale,c.clientY*c.hitScale),null;case"up":return i.panEnd(),null;case"click":return o||i.click(c.x<0?-1:c.y,c.shiftKey),o=!1,null;case"wheel":return i.wheel(c.deltaX,c.deltaY,c.shiftKey),null}},l={model:i,surface:s,width:n.width,height:n.height,attach:c=>{e=c},pointer:a,key:c=>i.keyDown(c),update(c){Object.assign(t,c),e()},resize(c,u){l.width=c,l.height=u,i.setViewport(c,u),e()},dispose:()=>{i.dispose(),s.dispose()}};return l}function wd(n){let e=()=>{};const t=hl({candles:n.candles,theme:n.theme,slotW:n.slotW,showVolume:n.showVolume,volumeFraction:n.volumeFraction,overlays:n.overlays,markers:n.markers,compact:n.compact,colors:n.colors}),i=Om({candles:()=>t.candles,theme:()=>t.theme??"phosphor",slotW:()=>t.slotW??8,showVolume:()=>t.showVolume??!0,volumeFraction:()=>t.volumeFraction??Um,overlays:()=>t.overlays,markers:()=>t.markers,compact:()=>t.compact??!1,colors:()=>t.colors,host:{redraw:()=>e()}});i.setViewport(n.width,n.height);const s=new Yi({mode:"world",paint:(a,l)=>i.paint(a,l)}),r=a=>{switch(a.kind){case"move":return i.hoverAt(a.x,a.y),null;case"leave":return i.leave(),null;case"down":return i.panStart(a.clientX*a.hitScale),null;case"drag":return i.panMove(a.clientX*a.hitScale),null;case"up":return i.panEnd(),null;case"wheel":return i.wheel(a.deltaX,a.deltaY,a.shiftKey,a.x),null}},o={model:i,surface:s,width:n.width,height:n.height,attach:a=>{e=a},pointer:r,key:a=>i.keyDown(a),update(a){Object.assign(t,a),e()},resize(a,l){o.width=a,o.height=l,i.setViewport(a,l),e()},dispose:()=>{i.dispose(),s.dispose()}};return o}function KE(n){let e=()=>{};const t=hl({cells:n.cells,theme:n.theme,showVolume:n.showVolume,volumeFraction:n.volumeFraction,slotW:n.slotW,minCellW:n.minCellW,cellAspect:n.cellAspect,colors:n.colors}),i=$E({cells:()=>t.cells,theme:()=>t.theme??"phosphor",showVolume:()=>t.showVolume??!0,volumeFraction:()=>t.volumeFraction??.22,slotW:()=>t.slotW??3,colors:()=>t.colors,minCellW:()=>t.minCellW??210,cellAspect:()=>t.cellAspect??.6,host:{redraw:()=>e()}});i.setViewport(n.width,n.height);const s=new Yi({mode:"world",paint:(a,l)=>i.paint(a,l)}),r=a=>{var l;switch(a.kind){case"move":return i.hover(a.x,a.y)>=0?"pointer":null;case"leave":return i.leave(),null;case"click":{const c=i.cellIdAt(a.x,a.y);return c&&((l=n.onCellClick)==null||l.call(n,c)),null}case"wheel":return i.wheel(a.deltaY),null;default:return null}},o={model:i,surface:s,width:n.width,height:n.height,attach:a=>{e=a},pointer:r,update(a){Object.assign(t,a),e()},resize(a,l){o.width=a,o.height=l,i.setViewport(a,l),e()},dispose:()=>{i.dispose(),s.dispose()}};return o}function jE(n){let e=()=>{},t={...n};const i=()=>((t.min??-1)+(t.max??1))/2;let s=t.animate===!1?t.value:i(),r=0;const o=new Yi({mode:"world",paint:(c,{dpr:u,glow:h})=>{Wm(c,{dpr:u,theme:t.theme??"none",colors:t.colors,glow:h,shown:s,value:t.value,min:t.min??-1,max:t.max??1,readout:t.readout,stance:t.stance,sub:t.sub,leftLabel:t.leftLabel??"−",rightLabel:t.rightLabel??"+",sideLetters:t.sideLetters??["−","+"],marks:t.marks??[],meter:t.meter??null,caption:t.caption,note:t.note,items:t.items??[],emptyText:t.emptyText})}}),a=()=>{if(cancelAnimationFrame(r),t.animate===!1){s=t.value,e();return}const c=()=>{const u=t.value-s;if(Math.abs(u)<.004){s=t.value,e();return}s+=u*.18,e(),r=requestAnimationFrame(c)};r=requestAnimationFrame(c)},l={surface:o,width:n.width,height:n.height,attach:c=>{e=c,a()},resize(c,u){l.width=c,l.height=u,e()},update(c){const u=c.value!==void 0&&c.value!==t.value;t={...t,...c},u||c.animate!==void 0?a():e()},get shown(){return s},dispose:()=>{cancelAnimationFrame(r),e=()=>{},o.dispose()}};return l}const rs=300,ZE=36e5,JE=Date.UTC(2026,9,1,0,0,0);let Sc=20261122;const Aa=()=>(Sc=Sc*1664525+1013904223>>>0,Sc/4294967296),Sn=[];let Ed=100;for(let n=0;n<rs;n++){const e=Ed,t=e*(1+(Aa()-.48)*.02+Math.sin(n/17)*.002),i=Math.max(e,t)*(1+Aa()*.006),s=Math.min(e,t)*(1-Aa()*.006);Sn.push({start:JE+n*ZE,open:e,high:i,low:s,close:t,volume:800+Math.round(Aa()*2200)}),Ed=t}const $m=n=>Sn.map((e,t)=>t<n-1?NaN:Sn.slice(t-n+1,t+1).reduce((i,s)=>i+s.close,0)/n),Ba=$m(20),Td=Sn.map((n,e)=>e<19?NaN:Math.sqrt(Sn.slice(e-19,e+1).reduce((t,i)=>t+(i.close-Ba[e])**2,0)/20)),QE=[{kind:"band",upper:Ba.map((n,e)=>n+2*Td[e]),lower:Ba.map((n,e)=>n-2*Td[e]),middle:Ba,color:"#6ee7a7"},{kind:"line",data:$m(50),color:"#fbbf24",label:"SMA50"},{kind:"hline",price:Sn[rs-1].close,color:"#60a5fa",label:"last"}],eT=[{timestamp:Sn[rs-40].start,price:Sn[rs-40].low,kind:"entry"},{timestamp:Sn[rs-12].start,price:Sn[rs-12].high,kind:"exit"},{timestamp:Sn[rs-90].start,price:Sn[rs-90].low,kind:"entry",label:"E"}];function tT(n){return Array.from({length:n},(e,t)=>{const i=Sn.slice(t*7,t*7+70),s=t%3===0;return{id:`P${t}`,title:t%5===4?`Will the long question number ${t} resolve before the end of the quarter?`:`AAPL${t}`,badge:t%2?"EQ":"₿",note:`${t%2?"-":"+"}${(t*.37+.2).toFixed(2)}%`,noteColor:t%2?"#e74c3c":"#00bc8c",open:s,candles:i,overlays:s?[{kind:"hline",price:i[20].close,color:"#5b8ff9",dashed:!1,label:"entry"}]:[]}})}const nT={class:"ws3d-bar"},iT=["aria-pressed"],sT={key:0,class:"ws3d-caption",role:"status"},rT={key:1,class:"ws3d-hint ws3d-hint-touch"},Ad=26,oT=9e3,aT=ti({__name:"Workspace3D",props:{theme:{}},setup(n){const e=n,t=Le(null),i=Le(""),s=Le(!1),r=Le(!1),o={paper:{bars:{bg:"#e6edf6",bgFocused:"#f3f7fc",line:"#b9c7da",lineFocused:"#2f6fd0",text:"#5a6b80",textFocused:"#1d2b3d",title:"#2f6fd0",titleFocused:"#1f56ad",box:"#b9c7da",boxFocused:"#8aa0bd",accent:"#1f9d66",accentText:"#0b2a1a"},menu:{bg:"#f8fafd",border:"#b9c7da",text:"#1d2b3d",muted:"#6b7c92",accent:"#2f6fd0",divider:"#d6dfeb",hover:"rgba(47,111,208,0.10)"},bg:"radial-gradient(ellipse at 50% 30%, #fbfdff 0%, #eaf1fa 55%, #d3e0f1 100%)",dot:"rgba(47,111,208,0.16)",floor:"#2f6fd0",floorAlpha:.55,panel:{curvature:5,scanlines:!1,glow:!1},up:"#16794f",down:"#c0392b",surface:"#f7fafe",ui:{ink:"#2f6fd0",btnBg:"rgba(255,255,255,0.75)",btnBorder:"#b9c7da",btnInk:"#33465e",btnHoverInk:"#fff",capBg:"rgba(31,86,173,0.92)",capInk:"#fff",hint:"#5a6b80"}},none:{bars:{bg:"#12122a",bgFocused:"#181840",line:"#26324a",lineFocused:"#40a0f0",text:"#6a85a8",textFocused:"#b8d0ea",title:"#40a0f0",titleFocused:"#7cc4ff",box:"#26324a",boxFocused:"#3a5a80",accent:"#00bc8c",accentText:"#e8fff6"},menu:{bg:"#10182a",border:"#2a3a55",text:"#c0d0e0",muted:"#6a7f96",accent:"#40a0f0",divider:"#1e2a3a",hover:"rgba(255,255,255,0.07)"},bg:"radial-gradient(ellipse at 50% 30%, #131c33 0%, #0a1020 60%, #060a14 100%)",dot:"rgba(64,160,240,0.14)",floor:"#40a0f0",floorAlpha:.5,panel:{curvature:8,scanlines:!0,glow:!1},up:"#00bc8c",down:"#e74c3c",surface:"#0b1322",ui:{ink:"#40a0f0",btnBg:"rgba(16,24,42,0.78)",btnBorder:"#2a3a55",btnInk:"#a8c4e4",btnHoverInk:"#06101e",capBg:"rgba(64,160,240,0.95)",capInk:"#06101e",hint:"#6a85a8"}},phosphor:{bars:{},menu:{},bg:"radial-gradient(ellipse at 50% 30%, #0e1a22 0%, #070d12 60%, #04080b 100%)",dot:"rgba(110,231,167,0.14)",floor:"#6ee7a7",floorAlpha:.5,panel:{curvature:10,scanlines:!0,glow:!0},up:"#6ee7a7",down:"#f87171",surface:"#050c09",ui:{ink:"#6ee7a7",btnBg:"rgba(8,19,14,0.7)",btnBorder:"#2f6b4c",btnInk:"#9fd9bd",btnHoverInk:"#06150e",capBg:"rgba(110,231,167,0.95)",capInk:"#06150e",hint:"#6fae8f"}},amber:{bars:{bg:"#1a1205",bgFocused:"#271a07",line:"#5e4310",lineFocused:"#ffcc33",text:"#b8883a",textFocused:"#ffd983",title:"#ffcc33",titleFocused:"#ffe08a",box:"#5e4310",boxFocused:"#8a6418",accent:"#ffcc33",accentText:"#2a1c04"},menu:{bg:"#1a1205",border:"#5e4310",text:"#ffd983",muted:"#b8883a",accent:"#ffcc33",divider:"#3a2a0a",hover:"rgba(255,204,51,0.10)"},bg:"radial-gradient(ellipse at 50% 30%, #20160a 0%, #120c04 60%, #0a0702 100%)",dot:"rgba(255,204,51,0.13)",floor:"#ffb62e",floorAlpha:.5,panel:{curvature:10,scanlines:!0,glow:!0},up:"#ffcc33",down:"#d9531e",surface:"#130d04",ui:{ink:"#ffcc33",btnBg:"rgba(26,18,5,0.78)",btnBorder:"#5e4310",btnInk:"#e0b560",btnHoverInk:"#1a1205",capBg:"rgba(255,204,51,0.95)",capInk:"#1a1205",hint:"#b8883a"}}},a=()=>o[e.theme],l=()=>{const ae=a();return{"--bg":ae.bg,"--dot":ae.dot,"--ink":ae.ui.ink,"--btn-bg":ae.ui.btnBg,"--btn-border":ae.ui.btnBorder,"--btn-ink":ae.ui.btnInk,"--btn-hover-ink":ae.ui.btnHoverInk,"--cap-bg":ae.ui.capBg,"--cap-ink":ae.ui.capInk,"--hint":ae.ui.hint}},c=["BTC-USD","ETH-USD","SOL-USD","AVAX-USD","LINK-USD","DOGE-USD","ADA-USD","XRP-USD"],u=Array.from({length:80},(ae,ee)=>({id:ee+1,product:c[ee%c.length],side:ee%3===0?"short":"long",pnl:Math.round(Math.sin(ee*1.7)*480)/10,size:100+ee*37%900})),h=Date.UTC(2026,10,22,14,0,0),f=["info","info","success","warn","debug","info"],p=Array.from({length:60},(ae,ee)=>({ts:h+ee*7e3,level:f[ee%f.length],text:`scanner cycle ${ee*3} complete — ${ee%5} candidates passed the filter`})),g=ae=>{const ee=new Date(ae);return`${String(ee.getUTCHours()).padStart(2,"0")}:${String(ee.getUTCMinutes()).padStart(2,"0")}:${String(ee.getUTCSeconds()).padStart(2,"0")}`},x={trades:{x:0,y:0,w:560,h:320,title:"Open positions"},candle:{x:580,y:0,w:600,h:320,title:"BTC-USD · 1h"},tilt:{x:1200,y:0,w:340,h:320,title:"Net tilt"},wall:{x:0,y:370,w:740,h:320,title:"Charts"},log:{x:760,y:370,w:780,h:320,title:"Monitor log"}},m=1540,d=690+Ad;let _=null,b=null,v=null,I=0,T=null,w=null;function U(ae,ee,_e){const N=new Nn({transparent:!0,depthWrite:!1,side:Wn,uniforms:{uColor:{value:new ct(ae)},uAlpha:{value:ee},uCell:{value:.3},uFar:{value:20},uBack:{value:0}},vertexShader:"varying vec3 vP; void main() { vP = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",fragmentShader:`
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
      }`}),z=new Ct(new It(80,80),N);return z.rotation.x=-Math.PI/2,z.position.set(0,_e,-10),z.renderOrder=-10,z.name="floor",z}function y(ae){if(!_||!ae||pe)return;const ee=`wallchart-${ae.id}`;if(_.panels.has(ee)){_.expand(ee);return}const _e=a(),N=wd({width:560,height:320,candles:ae.candles,overlays:ae.overlays,theme:e.theme});_.addPopup({id:ee,title:`${ae.title} · 1h`,content:N,look:{curvature:_e.panel.curvature,scanlines:_e.panel.scanlines,vignette:!1},glow:_e.panel.glow,resizable:!0},{})}let M=0,P=null;function F(ae,ee){const _e=Math.cos(ee),N=Math.sin(ee),z=q=>[q[0]*_e+q[2]*N,q[1],-q[0]*N+q[2]*_e];return{position:z(ae.position),target:z(ae.target)}}const k=(ae,ee,_e)=>{const N=Math.min(1,Math.max(0,(_e-ae)/(ee-ae)));return N*N*(3-2*N)};function $(){!w||!T||(T.material.uniforms.uBack.value=k(.35,.9,Math.abs(w.getAzimuthalAngle())))}const se=()=>We(!1);function Z(ae){ae.addEventListener("change",$)}let J=null,V=null,he=!1;function B(){J==null||J.disconnect(),J=null,V&&clearTimeout(V),V=null}function W(ae){B(),he=!1;const ee=()=>{if(he||!_||r.value)return;const _e=L();_e&&_.setCameraPose(_e)};requestAnimationFrame(()=>requestAnimationFrame(ee)),typeof ResizeObserver<"u"&&(J=new ResizeObserver(()=>ee()),J.observe(ae)),V=setTimeout(B,1500)}let X=null,pe=!1;const oe=ae=>{X={x:ae.clientX,y:ae.clientY},pe=!1,he=!0},Se=ae=>{X&&Math.hypot(ae.clientX-X.x,ae.clientY-X.y)>5&&(pe=!0)};function Ae(ae){ae.addEventListener("pointerdown",se,!0),ae.addEventListener("wheel",se,{capture:!0,passive:!0}),ae.addEventListener("wheel",()=>{he=!0},{capture:!0,passive:!0}),ae.addEventListener("pointerdown",oe,!0),ae.addEventListener("pointermove",Se,!0)}function Me(ae){ae==null||ae.removeEventListener("pointerdown",se,!0),ae==null||ae.removeEventListener("wheel",se,!0),ae==null||ae.removeEventListener("pointerdown",oe,!0),ae==null||ae.removeEventListener("pointermove",Se,!0)}async function ze(ae=!1){if(!_||r.value)return;ae||Ie(),_.expandedId&&await _.unexpand(void 0,{ms:500});const ee=P=_.getCameraPose(),_e=++M;r.value=!0;const N=performance.now();await new Promise(z=>{const q=Re=>{if(M!==_e||!_){z();return}const Ue=Math.min(1,(Re-N)/oT),Ge=Ue<.5?2*Ue*Ue:1-Math.pow(-2*Ue+2,2)/2;_.setCameraPose(F(ee,Ge*Math.PI*2)),Ue<1?requestAnimationFrame(q):z()};requestAnimationFrame(q)}),M===_e&&_&&(_.setCameraPose(ee),r.value=!1,$())}function We(ae){r.value&&(M++,r.value=!1,ae&&P&&_&&_.flyTo(P,700))}function Xe(){r.value?We(!0):ze()}function Ee(ae){const ee=t.value,_e=a(),N=e.theme;_=new YE({container:ee,transparent:!0,controls:(ue,Fe)=>{const Oe=new SE(ue,Fe);return Oe.enableDamping=!0,Oe.minDistance=.4,Oe.maxDistance=16,Oe.zoomSpeed=.9,w=Oe,Z(Oe),Oe},cameraPosition:[0,0,6],displayMenu:{colors:_e.menu},onFocus:ue=>le(ue),barStyle:"cockpit",barColors:_e.bars,onPanelActivate:ue=>{_.toggleExpand(ue)},onPanelControl:(ue,Fe)=>{const Oe=_.panels.get(ue);if(Fe==="info"){be(ue);return}if(Fe==="minimize"){_.setPanelMinimized(ue,!Oe.minimized);return}if(Fe==="close"){_.closePanel(ue);return}_.toggleExpand(ue)}});const z=_.addPanel.bind(_);_.addPanel=ue=>ve(z(ue));const q={curvature:_e.panel.curvature,scanlines:_e.panel.scanlines,vignette:!1},Re=_e.panel.glow,Ue=_.pxPerUnit,Ge=ue=>{const Fe=x[ue];return[(Fe.x+Fe.w/2-m/2)/Ue,-(Fe.y+Ad+Fe.h/2-d/2)/Ue,0]},H=(ue,Fe,Oe={})=>_.addPanel({id:ue,title:x[ue].title,content:Fe,position:Ge(ue),look:q,glow:Re,controls:["info","minimize","maximize"],resizable:!0,...Oe});H("trades",qE({width:x.trades.w,height:x.trades.h,theme:N,rowData:u,columnDefs:[{field:"id",headerName:"ID",width:60,sortable:!0},{field:"product",headerName:"Product",width:130,sortable:!0,filter:!0},{field:"side",headerName:"Side",width:90,sortable:!0},{field:"pnl",headerName:"P&L %",width:110,sortable:!0,cellStyle:ue=>({color:ue.value>=0?_e.up:_e.down})},{field:"size",headerName:"Size",width:100,sortable:!0}],rowHeight:24})),H("candle",wd({width:x.candle.w,height:x.candle.h,candles:Sn,overlays:QE,markers:eT,theme:N})),v=jE({width:x.tilt.w,height:x.tilt.h,theme:N,value:.62,min:-1,max:1,stance:"net long",sub:"5 long · 3 short · 9 flat",leftLabel:"SHORT",rightLabel:"LONG",sideLetters:["S","L"],caption:"tilt of the book",note:"a gauge, in the same scene",items:[{label:"BTC",side:"right",value:"+2.1%",tone:"up"},{label:"ETH",side:"right",value:"+0.8%",tone:"up"},{label:"XRP",side:"left",value:"−1.4%",tone:"down"}]}),H("tilt",v);const Pe=tT(9);H("wall",KE({width:x.wall.w,height:x.wall.h,cells:Pe,theme:N,onCellClick:ue=>y(Pe.find(Fe=>Fe.id===ue))})),H("log",bd({width:x.log.w,height:x.log.h,entries:p,theme:N,formatTs:g})),T=U(_e.floor,_e.floorAlpha,-358/Ue-.12),_.scene.add(T),Ae(ee);const fe=ae??L();fe&&_.setCameraPose(fe),ae||W(ee),b=setInterval(()=>{const ue=Math.round(Math.sin(Date.now()/4e3)*90)/100;v==null||v.update({value:ue,stance:ue>=0?"net long":"net short"})},2500),window.__ws3d={stage:_,overview:Y,recenter:Q,tour:Ce,stopTour:Ie,openAbout:be,toggleRotate:Xe,spin:ze,poseAt:F,rotating:()=>r.value,get orbit(){return w},get floor(){return T},theme:()=>e.theme,layout:x,setCaption:ue=>{i.value=ue},setTilt:ue=>{b&&clearInterval(b),b=null,v==null||v.update({value:ue,stance:ue>=0?"net long":"net short"})}}}const R=new Map,O=new Map,C=ae=>{const ee=a();return new ct(ae?ee.bars.lineFocused??ee.ui.ink:ee.bars.line??ee.ui.btnBorder)};function ve(ae){const ee=new Xi;ee.setAttribute("position",new Ni([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3));const _e=new Hb(ee,new _m({color:C((_==null?void 0:_.focusedId)===ae.id),depthWrite:!1,toneMapped:!1})),N=new Ct(new It(1,1),new Xs({color:a().surface,toneMapped:!1}));N.position.z=-.004;const z=()=>{const q=ae.content.width/_.pxPerUnit,Re=ae.content.height/_.pxPerUnit,Ue=ae;(N.scale.x!==q||N.scale.y!==Re)&&(N.scale.set(q,Re,1),N.updateMatrixWorld(!0)),N.visible=!ae.minimized,N.renderOrder=Ue.body.renderOrder-.5;const Ge=ae.bar.geometry.parameters.height,H=ae.minimized?Ge:Re+Ge,Pe=ae.minimized?Re/2+Ge/2:Ge/2;(_e.scale.x!==q||_e.scale.y!==H||_e.position.y!==Pe)&&(_e.scale.set(q,H,1),_e.position.y=Pe,_e.updateMatrixWorld(!0))};return z(),_e.onBeforeRender=z,_e.frustumCulled=!1,_e.position.z=.002,N.frustumCulled=!1,N.onBeforeRender=z,ae.group.add(N,_e),R.set(ae.id,_e),O.set(ae.id,N),ae}function le(ae){var ee;for(const[_e,N]of R){if(!(_!=null&&_.panels.has(_e))){N.geometry.dispose(),R.delete(_e),(ee=O.get(_e))==null||ee.geometry.dispose(),O.delete(_e);continue}N.material.color.copy(C(_e===ae))}_==null||_.invalidate()}function ce(){B(),R.clear(),O.clear(),b&&clearInterval(b),b=null,T&&(T.geometry.dispose(),T.material.dispose()),T=null,M++,r.value=!1,w=null,Me(t.value),_==null||_.dispose(),_=null,v=null}const xe={trades:["A sortable, filterable canvas grid.","Click a header to sort; the funnel opens a filter you type into — there is no DOM input in 3D.","Rows are real data: select, copy as TSV, double-click to open."],candle:["A three.js candlestick chart.","Wheel zooms the series, drag pans, hover shows the crosshair and the OHLCV strip.","Overlays (Bollinger band, SMA50), a live price line and trade markers."],tilt:["A bipolar gauge.","The needle eases to each new reading; the figure and stance follow it."],wall:["A wall of mini charts drawn into ONE surface.","Hover rings a card, a click reports it, the wheel scrolls the wall.","Open positions are framed, with their P&L and entry line."],log:["A scrolling console.","Follows the tail until you scroll up; select and copy lines."]};function be(ae){if(!_)return;const ee=`about-${ae}`;if(_.panels.has(ee)){_.expand(ee);return}const _e=a(),N=xe[ae].map(q=>({text:q,level:"info"})),z=bd({width:520,height:220,entries:N,theme:e.theme,showTimestamps:!1});z.model.setScroll(0),_.addPopup({id:ee,title:`About — ${x[ae].title}`,content:z,look:{curvature:_e.panel.curvature,scanlines:_e.panel.scanlines,vignette:!1},glow:_e.panel.glow,resizable:!0},{near:ae})}const de=typeof matchMedia<"u"?matchMedia("(max-width: 640px)"):null,E=()=>!!(de!=null&&de.matches);function S(){const ae=_==null?void 0:_.framePose(void 0,{margin:.12});if(!ae)return null;const ee=.17;return{position:[ae.position[0],ae.position[1]-ee,ae.position[2]],target:[ae.target[0],ae.target[1]-ee,ae.target[2]]}}function L(){return E()?(_==null?void 0:_.facingPose("candle",{margin:.04}))??null:S()}function Y(){We(!1);const ae=S();ae&&_.flyTo(ae,800)}function Q(){if(We(!1),_!=null&&_.expandedId)_.unexpand();else{const ae=L();ae&&_.flyTo(ae,800)}}const re=ae=>new Promise(ee=>setTimeout(ee,ae));let De=null;async function Ce(){if(s.value){Ie();return}We(!1),s.value=!0;const ae=++I,ee=()=>I===ae&&!!_,_e=[{text:"Zoom out — the whole workspace in one view",run:()=>Y(),hold:1500},{text:"Fly in — □ expands a panel until it fills the view",run:()=>_.expand("trades",{ms:900}),hold:1500},{text:"Fly out — □ again restores the view you had",run:()=>_.unexpand(void 0,{ms:900}),hold:1300},{text:"Fly in on the chart …",run:()=>_.expand("candle",{ms:900}),hold:1400},{text:"… and out again",run:()=>_.unexpand(void 0,{ms:900}),hold:1100},{text:"ⓘ opens a pop-up in the wall — the camera flies to it",run:()=>{De="about-wall",be("wall")},hold:2300},{text:"Close it — and the camera flies back",run:async()=>{await _.closePanel("about-wall",{ms:900}),De=null},hold:1200},{text:"Rotate — a full 360° spin round the wall",run:()=>ze(!0),hold:400},{text:"Back out to the overview",run:()=>Y(),hold:1500}];for(const N of _e){if(!ee())break;i.value=N.text,await N.run(),await re(N.hold)}I===ae&&(i.value="",s.value=!1)}function Ie(){I++,s.value=!1,i.value="",We(!1),De&&(_!=null&&_.panels.has(De))&&_.closePanel(De,{ms:0}),De=null,_==null||_.flyTo(_.getCameraPose(),0),_!=null&&_.expandedId&&_.unexpand(void 0,{ms:600})}return $e(()=>e.theme,()=>{if(!_)return;const ae=_.getCameraPose(),ee=_.getLayout(),_e=_.expansion;if(Ie(),ce(),Ee(ae),!_)return;const N=z=>_.panels.has(z);_.applyLayout(Object.fromEntries(Object.entries(ee).filter(([z])=>N(z)))),_e&&N(_e.id)?_.restoreExpansion(_e.id,_e.pose):_e&&_.setCameraPose(_e.pose)}),_n(()=>{Ee(null)}),Gu(()=>{I++,ce(),delete window.__ws3d}),(ae,ee)=>(qe(),ht("div",{class:zt(["ws3d",`t-${n.theme}`]),style:Cn(l()),"data-testid":"ws3d"},[Ne("div",{ref_key:"host",ref:t,class:"ws3d-stage"},null,512),Ne("div",nT,[ee[0]||(ee[0]=Ne("span",{class:"ws3d-title"},"3D workspace",-1)),Ne("button",{class:"ws3d-btn",title:"Zoom the whole workspace out until every panel is in frame",onClick:Y},"Overview"),Ne("button",{class:"ws3d-btn",title:"Fly back to the start",onClick:Q},"Recenter"),Ne("button",{class:zt(["ws3d-btn",{on:r.value}]),"aria-pressed":r.value,title:"Spin the camera a full 360° around the wall (a drag or the wheel takes the camera back; click again to stop)",onClick:Xe},nn(r.value?"■ Spin":"⟳ Rotate"),11,iT),Ne("button",{class:zt(["ws3d-btn",{on:s.value}]),title:"Play a tour: zoom out, fly in on a panel and out again, a pop-up joining the wall, a sweep around it",onClick:Ce},nn(s.value?"■ Stop":"▶ Tour"),3)]),i.value?(qe(),ht("div",sT,nn(i.value),1)):Ht("",!0),i.value?Ht("",!0):(qe(),ht("div",rT,[...ee[1]||(ee[1]=[At("drag to ",-1),Ne("b",null,"orbit",-1),At(" · pinch to ",-1),Ne("b",null,"zoom",-1),At(" · two fingers to ",-1),Ne("b",null,"pan",-1),At(" · ",-1),Ne("b",null,"□",-1),At(" expands a panel · ",-1),Ne("b",null,"ⓘ",-1),At(" help",-1)])])),ee[2]||(ee[2]=Ne("div",{class:"ws3d-hint ws3d-hint-desk"},[At("scroll to "),Ne("b",null,"zoom"),At(" · drag to "),Ne("b",null,"orbit"),At(" · "),Ne("b",null,"⟳"),At(" spins 360° round the wall · "),Ne("b",null,"□"),At(" expands a panel (and flies back) · "),Ne("b",null,"ⓘ"),At(" opens a pop-up beside it · double-click a title bar to expand it · right-click a panel (or empty space, for all of them) for the display menu · the look follows the Theme menu")],-1))],6))}}),lT=ni(aT,[["__scopeId","data-v-8c787697"]]),cT={class:"demo-bar"},uT={class:"demo-tabs"},hT={key:1,class:"demo-btns"},fT={key:2},dT={key:3},pT={key:4},mT={class:"demo-btns"},gT=["value"],vT={class:"tab-content"},_T={class:"tab-content"},xT={class:"tab-content"},yT={class:"tab-content"},MT={class:"tab-content"},ST={class:"tab-content"},bT={key:0,class:"stage-tab"},wT=720,ET=ti({__name:"App",setup(n){const e=Le((()=>{const N=new URLSearchParams(location.search).get("tab");return["grid","workspace","stage3d","log","candle","wall","terminal","gauge"].includes(N??"")?N:"stage3d"})()),t=Le("none"),i=Je(()=>t.value!=="paper"),s=Le(null),r=()=>{s.value&&s.value.value!==t.value&&(s.value.value=t.value)};_n(()=>{r(),window.addEventListener("pageshow",r)}),Pn(()=>window.removeEventListener("pageshow",r));const o=["momentum_breakout_daily","ema_adx_daily","hh_hl_trend_follow_daily","keltner_breakout_daily","donchian_breakout_daily","hma_trend_daily","adx_psar_daily","bull_flag_breakout_long_stock_daily"],a=["BTC-USD","ETH-USD","SOL-USD","AAPL","NVDA","MSFT","TSLA","AMZN","META","GOOGL"],l=["coinbase","coinbase","coinbase","alpaca","alpaca","alpaca","alpaca","alpaca","alpaca","alpaca"];function c(N,z){return+(Math.random()*(z-N)+N).toFixed(4)}function u(N){return N[Math.floor(Math.random()*N.length)]}function h(N){return N.toISOString().replace("T"," ").slice(0,19)}const f=Date.now(),p=["trending","ranging","volatile"],g=["NY","London","Tokyo","AH"],x=Array.from({length:240},(N,z)=>{const q=z%a.length,Re=a[q],Ue=l[q],Ge=u(o),H=f-Math.floor(Math.random()*30*24*36e5),Pe=Math.random()<.15,fe=c(10,3e3),ue=c(-8,22),Fe=+(ue-.12).toFixed(4),Oe=+(fe*c(.2,2)).toFixed(2),je=Pe?null:H+Math.floor(Math.random()*15*24*36e5);return{timestamp:h(new Date(H)),entry_timestamp:h(new Date(H)),exit_timestamp:je?h(new Date(je)):"",product:Re,strategy:Ge,exchange:Ue,status:Pe?"open":"closed",entry_price:fe.toFixed(4),exit_price:Pe?"":c(fe*.92,fe*1.25).toFixed(4),pnl_pct:ue.toFixed(4),net_pnl_pct:Fe.toFixed(4),size_base:c(.001,2).toFixed(6),notional:Oe.toFixed(2),reason:Pe?"":u(["tp_hit","sl_hit","timeout","manual"]),take_profit_pct:c(10,25).toFixed(2),rsi_at_entry:c(20,80).toFixed(1),slippage_pct:(Math.random()*.08).toFixed(3),drawdown_pct:(-Math.random()*5).toFixed(2),mae_pct:(-Math.random()*3).toFixed(2),mfe_pct:(Math.random()*8).toFixed(2),hold_days:Math.floor(Math.random()*14+1),vol_score:(Math.random()*10).toFixed(1),regime:u(p),session:u(g)}}),m=N=>z=>z.value!==""&&z.value!=null&&!isNaN(Number(z.value))?Number(z.value).toFixed(N):"",d=N=>N.value!==""&&N.value!=null&&!isNaN(Number(N.value))?Number(N.value).toFixed(2)+"%":"—",_={textAlign:"right"};function b(N){var H,Pe;const z=(H=N.data)==null?void 0:H.entry_timestamp,q=(Pe=N.data)==null?void 0:Pe.exit_timestamp;if(!z||!q)return"—";const Re=new Date(q).getTime()-new Date(z).getTime();if(Re<0)return"—";const Ue=Math.floor(Re/36e5),Ge=Math.floor(Re%36e5/6e4);return Ue>0?`${Ue}h ${Ge}m`:`${Ge}m`}const v=[{headerName:"Entry Time",width:148,sort:"desc",valueGetter:N=>N.data.entry_timestamp||N.data.timestamp||""},{headerName:"Exit Time",width:148,valueGetter:N=>N.data.exit_timestamp||""},{headerName:"Duration",width:80,valueFormatter:b,cellStyle:{..._,color:"#7a90a8"}},{headerName:"Status",width:72,filter:!0,valueGetter:N=>N.data.status??"closed",cellStyle:N=>({color:N.value==="open"?"#00bc8c":"#e74c3c"}),aggFunc:"count",aggValueFormatter:N=>`${N} rows`},{field:"product",width:105,filter:!0},{field:"exchange",width:82,filter:!0},{field:"strategy",width:220,filter:!0},{field:"entry_price",width:100,headerName:"Entry",valueFormatter:m(4),cellStyle:_},{field:"exit_price",width:100,headerName:"Exit",valueFormatter:m(4),cellStyle:_},{field:"size_base",width:88,headerName:"Size",valueFormatter:m(4),cellStyle:_},{field:"notional",width:88,headerName:"Notional",valueFormatter:m(2),cellStyle:_,aggFunc:"sum",aggValueFormatter:N=>Number(N).toFixed(2)},{field:"pnl_pct",width:80,headerName:"PnL %",valueFormatter:d,cellStyle:N=>({..._,color:Number(N.value)>=0?"#00bc8c":"#e74c3c"}),aggFunc:"avg",aggValueFormatter:N=>`${Number(N).toFixed(2)}%`},{field:"net_pnl_pct",width:88,headerName:"Net PnL %",valueFormatter:d,cellStyle:N=>({..._,color:Number(N.value)>=0?"#00bc8c":"#e74c3c"}),aggFunc:"avg",aggValueFormatter:N=>`${Number(N).toFixed(2)}%`},{field:"take_profit_pct",width:72,headerName:"TP %",valueFormatter:d,cellStyle:_},{field:"rsi_at_entry",width:68,headerName:"RSI",valueFormatter:m(1),cellStyle:N=>({..._,color:Number(N.value)>65?"#e74c3c":Number(N.value)<35?"#00bc8c":"#7a90a8"}),aggFunc:"avg",aggValueFormatter:N=>Number(N).toFixed(1)},{field:"reason",width:88,filter:!0},{headerName:"Slippage %",width:72,field:"slippage_pct",cellStyle:_},{headerName:"Commission",width:88,valueGetter:N=>(Number(N.data.notional)*5e-4).toFixed(4),cellStyle:_,aggFunc:"sum",aggValueFormatter:N=>Number(N).toFixed(4)},{headerName:"Drawdown %",width:84,field:"drawdown_pct",cellStyle:{..._,color:"#e74c3c"},aggFunc:"min",aggValueFormatter:N=>`${Number(N).toFixed(2)}%`},{headerName:"MAE %",width:72,field:"mae_pct",cellStyle:{..._,color:"#e74c3c"},aggFunc:"min",aggValueFormatter:N=>`${Number(N).toFixed(2)}%`},{headerName:"MFE %",width:72,field:"mfe_pct",cellStyle:{..._,color:"#00bc8c"},aggFunc:"max",aggValueFormatter:N=>`${Number(N).toFixed(2)}%`},{headerName:"Hold Days",width:76,field:"hold_days",cellStyle:_,aggFunc:"avg",aggValueFormatter:N=>Number(N).toFixed(1)},{headerName:"Vol Score",width:76,field:"vol_score",cellStyle:_},{headerName:"Regime",width:82,field:"regime",filter:!0},{headerName:"Session",width:76,field:"session",filter:!0}],I={resizable:!0,sortable:!0},T=Le(null),w=Le(25),U=Le(!0),y=Le(!0),M=Le(!1),P=Le(!1),F=Le(-1),k=Le([{label:"QQQ",side:"left",value:"+1.4%",tone:"up"},{label:"IWM",side:"left",value:"−0.3%",tone:"down"},{label:"TLT",side:"right",value:"+0.8%",tone:"up"}]),$=Je(()=>F.value>0?"net long":F.value<0?"net short":"flat"),se=Je(()=>F.value<=-2?"CRASH-POSITIONED — the short tilt is the insurance paying out.":F.value<0?"tilting short — a downtrend is developing.":F.value===0?"balanced — no clear trend.":"calm tape — riding the up-trends; would flip short as a selloff develops."),Z=Le(.31),J=Je(()=>{const N=Z.value;return{label:"margin guard",hint:"liquidation headroom · reserve +$200.00",value:N,min:0,max:.6,valueText:N.toFixed(2),tone:N<.15?"down":N<.25?"warn":"up",thresholds:[{value:.25,label:"top-up",color:"neutral"},{value:.15,label:"de-risk",color:"left"},{value:.05,label:"halt",color:"left"}]}});function V(){let N=F.value;for(;N===F.value;)N=Math.floor(Math.random()*9)-4;F.value=N,Z.value=+(.03+Math.random()*.5).toFixed(2)}const he=Le(typeof window<"u"?window.innerWidth:1200),B=Je(()=>he.value<wT);function W(){he.value=window.innerWidth}_n(()=>window.addEventListener("resize",W)),Pn(()=>window.removeEventListener("resize",W)),$e(B,N=>{N&&e.value==="workspace"&&(e.value="grid")},{immediate:!0});const X=Le(!1),pe=Le(""),oe=Le("all"),Se=Le(0),Ae=Le(!0),Me=Le(!1),ze=Le(!1);$e(e,N=>{N==="grid"&&Se.value++});function We(N){T.value=N.api,window.__cathodeGridApi=N.api,N.api.setGridOption("rowData",x),oe.value!=="all"&&Ee(oe.value)}function Xe(N){var q;const z=N.target.value;pe.value=z,(q=T.value)==null||q.setGridOption("quickFilterText",z)}function Ee(N){var z,q,Re;oe.value=N,N==="all"?(z=T.value)==null||z.setFilterModel(null):(q=T.value)==null||q.setFilterModel({status:{type:"equals",filter:N}}),(Re=T.value)==null||Re.onFilterChanged()}const R={trades:"Trades",chart:"Chart",log:"Log",terminal:"Terminal"};function O(N,z){const Re=Math.round(N*.62)-12,Ue=Re+12*2,Ge=N-Ue-12,H=Math.round(z*.62),Pe=H+12*2,fe=z-Pe-12;return{trades:{x:12,y:12,w:Re,h:H,visible:!0,minimized:!1,maximized:!1,zIndex:1},chart:{x:Ue,y:12,w:Ge,h:H,visible:!0,minimized:!1,maximized:!1,zIndex:2},log:{x:12,y:Pe,w:Re,h:fe,visible:!0,minimized:!1,maximized:!1,zIndex:3},terminal:{x:Ue,y:Pe,w:Ge,h:fe,visible:!0,minimized:!1,maximized:!1,zIndex:4}}}const C=O(window.innerWidth,window.innerHeight-88),ve=[{level:"info",text:"▲  XLM     momentum breakout     ENTRY  size 2,134.55  notional $3,140"},{level:"success",text:"✓  HIGH    ema adx               EXIT   +2.76%   pnl +$86.75"},{level:"error",text:"✕  ZEC     hh hl trend follow    EXIT   -4.00%   pnl -$120.00"},{level:"info",text:"▲  SOL     keltner breakout      ENTRY  size 1,090     notional $4,580"},{level:"success",text:"✓  AVAX    donchian breakout     EXIT   +1.12%   pnl +$23.40"},{level:"debug",text:"··  scanner pass — 142 products evaluated, 3 entries fired, 11 in cooldown"},{level:"warn",text:"⚠  rate-limit cooldown 8s on coinbase market_trades — backing off, retry in 8s"},{level:"info",text:"▲  ADA     atr trend             ENTRY  size 4,209.18  notional $2,740"},{level:"success",text:"✓  ETH     macd cross daily      EXIT   +0.83%   pnl +$41.90"},{level:"debug",text:"··  heartbeat: 23 agents alive, 4 with open positions, 0 stalled"},{level:"info",text:"▲  HBAR    rsi oversold bounce   ENTRY  size 18,420   notional $1,985"},{level:"warn",text:"⚠  spread guard: skipping FOO-USD — bid/ask 0.81% > 0.50% threshold"},{level:"success",text:"✓  PENGU   profit floor flat     EXIT   +2.53%   pnl +$248.90"},{level:"debug",text:"··  regime classified FLAT (btc 0.6%, hysteresis sticky 6/8 windows)"},{level:"info",text:"▲  LINK    bb squeeze            ENTRY  size 287       notional $4,210"},{level:"error",text:"✕  L3      macd cross daily      EXIT   -13.44%  pnl -$1,830  flagged for watchlist"},{level:"success",text:"✓  KO      bull flag breakout    EXIT   +1.94%   pnl +$189.55"},{level:"info",text:"▲  TROLL   trend tf basic        ENTRY  size 16,750   notional $750"},{level:"debug",text:'··  spec reload: macd_cross_daily — scan_whitelist now ["ETH-USD","SOL-USD"] (was wide)'},{level:"success",text:"✓  TROLL   trend tf basic        EXIT   +3.15%   pnl +$23.70   PROFIT_FLOOR_FLAT"}];(()=>{const N=[],z=Date.now()-45e5;for(let q=0;q<140;q++){const Re=ve[q%ve.length];N.push({ts:z+q*32e3,text:Re.text,level:Re.level})}return N})();const le=[{level:"info",text:"Scanner cycle complete — 0 candidates passed filter"},{level:"info",text:"Heartbeat OK · agents 35/35 healthy · uptime 4h 12m"},{level:"success",text:"BB_BREAKOUT entry filled · KO-USDC @ 79.68 · size 122.63 · notional $9,771.15"},{level:"warn",text:"API rate limit warning — 87/100 calls in last 60s window, backing off"},{level:"error",text:"Loop error: code: 429, message: too many requests"},{level:"debug",text:"macd.bullish=true adx.trending=true adx.bullish=true trend.up=true → MACD_TREND eligible"},{level:"info",text:"Regime classified FLAT (btc 0.6%, hysteresis sticky)"},{level:"success",text:"PROFIT_FLOOR_FLAT exit · PENGU-USDC · entry 0.009869 → 0.010183 · +2.53%"},{level:"warn",text:"Position drift: ZEC-USDC underwater 12h · holding for signal exit"},{level:"info",text:'Spec reload: macd_cross_daily — scan_whitelist now ["ETH-USD","SOL-USD"] (was wide)'},{level:"error",text:"L3-USDC × macd_cross_daily SL hit at -13.44% in 4h — flagging for watchlist"},{level:"debug",text:"Wrapping a deliberately long single-line entry to exercise word-wrap behaviour. The component should split this across multiple visual lines without breaking the surrounding theme, and continuation lines should align under the text column rather than the timestamp prefix. This is also a soft-test of monospace measurement under different canvas widths."}],ce=Le([]),xe=[{level:"info",text:"commands:"},{level:"success",text:"  help                 — this list"},{level:"success",text:"  echo <text>          — print text back"},{level:"success",text:"  time                 — ISO-8601 timestamp"},{level:"success",text:"  date                 — human-readable date"},{level:"success",text:"  whoami               — current user (faked)"},{level:"success",text:"  pwd                  — current directory (faked)"},{level:"success",text:"  uname                — fake system info"},{level:"success",text:"  ls                   — fake file listing"},{level:"success",text:"  cat <name>           — fake file contents"},{level:"success",text:"  ping <host>          — simulated latency"},{level:"success",text:"  colors               — show every log-level colour"},{level:"success",text:"  cowsay <text>        — ASCII cow"},{level:"success",text:"  joke                 — deterministic groaner"},{level:"success",text:"  motd                 — message of the day"},{level:"success",text:"  fail                 — emit a fake error"},{level:"success",text:"  clear                — wipe scrollback"}],be=Le([{level:"info",text:"CathodeTerminal demo"},...xe]),de=Le(!1),E={help:()=>xe,echo:N=>({level:"info",text:N||""}),time:()=>({level:"success",text:new Date().toISOString()}),date:()=>({level:"success",text:new Date().toString().replace(/\(.*\)$/,"").trim()}),whoami:()=>({level:"success",text:"cathode-operator"}),pwd:()=>({level:"success",text:"/home/cathode/projects/demo"}),uname:()=>[{level:"success",text:"Cathode 1.0.0 (canvas-1280x720)"},{level:"debug",text:"kernel: vue3-three.js / shader: barrel-r2 / tube: phosphor-emerald"}],ls:()=>[{level:"info",text:"README.md      ROADMAP.md      package.json"},{level:"info",text:"src/           demo/           tests/"},{level:"info",text:"dist/          node_modules/   playwright.config.ts"}],cat:N=>{const z=N.trim();return z?z==="README.md"?[{level:"info",text:"# @stratchai/cathode"},{level:"info",text:""},{level:"info",text:"CRT-styled Vue 3 component library for financial UIs."},{level:"info",text:"Barrel-distorted canvas controls — terminals from a trading floor."}]:z==="package.json"?[{level:"info",text:"{"},{level:"info",text:'  "name": "@stratchai/cathode",'},{level:"info",text:'  "version": "0.1.0",'},{level:"info",text:'  "type": "module"'},{level:"info",text:"}"}]:{level:"error",text:`cat: ${z}: no such file (try README.md or package.json)`}:{level:"error",text:"usage: cat <file>"}},ping:N=>{const z=N.trim()||"localhost",q=[{level:"info",text:`PING ${z}: 56 data bytes`}];for(let Re=0;Re<4;Re++){const Ue=(12+Math.random()*18).toFixed(1);q.push({level:"success",text:`64 bytes from ${z}: icmp_seq=${Re} ttl=64 time=${Ue} ms`})}return q},colors:()=>[{level:"info",text:"level: info    — neutral output"},{level:"success",text:"level: success — happy path"},{level:"warn",text:"level: warn    — heads-up"},{level:"error",text:"level: error   — something broke"},{level:"debug",text:"level: debug   — diagnostic chatter"}],cowsay:N=>{const z=N.trim()||"moo",q="─".repeat(Math.max(2,z.length+2));return[{level:"info",text:` ╭${q}╮`},{level:"info",text:` │ ${z} │`},{level:"info",text:` ╰${q}╯`},{level:"info",text:"         \\   ^__^"},{level:"info",text:"          \\  (oo)\\_______"},{level:"info",text:"             (__)\\       )\\/\\"},{level:"info",text:"                 ||----w |"},{level:"info",text:"                 ||     ||"}]},joke:()=>{const N=["There are 10 kinds of people: those who get binary and those who don't.","Why did the programmer quit his job? Because he didn't get arrays.",'A SQL query walks into a bar, walks up to two tables and asks: "may I JOIN you?"',"I would tell you a UDP joke, but you might not get it.","Why do Java developers wear glasses? Because they don't C#."];return{level:"info",text:N[Math.floor(Math.random()*N.length)]}},motd:()=>[{level:"success",text:"═══ Cathode CRT — message of the day ═══"},{level:"info",text:"Phosphor temperature nominal. Scanlines steady. Glow within tolerance."},{level:"debug",text:"last boot: just now · uptime: a few moments · load: 0.42"}],fail:()=>({level:"error",text:"simulated failure: nothing actually went wrong"})};function S(N){be.value=[...be.value,{level:"info",text:`→ ${N}`}];const z=N.trim();if(!z)return;if(z==="clear"){be.value=[];return}const q=z.indexOf(" "),Re=q===-1?z:z.slice(0,q),Ue=q===-1?"":z.slice(q+1),Ge=E[Re];let H;Ge?H=Ge(Ue):H={level:"warn",text:`unknown command: ${Re} — type 'help' for the demo vocabulary`},de.value=!0,setTimeout(()=>{if(H!==null){const Pe=Array.isArray(H)?H:[H];be.value=[...be.value,...Pe]}de.value=!1},180)}const Y=["BTC","ETH","SOL","ARB","UNI","DASH","ZEC","AVAX","DOGE","LINK","TAO","NEAR","SPY","QQQ","NVDA","TSLA"].map((N,z)=>{const q=Q(90+z*7%60),Re=(q[q.length-1].close/q[0].close-1)*100;return{id:N,title:N,badge:z>=12?"EQ":"₿",note:`${Re>=0?"+":""}${Re.toFixed(1)}%`,noteColor:Re>=0?"#00bc8c":"#e74c3c",open:z%5===0,candles:q}});function Q(N){const z=[];let q=6e4;const Re=Date.now()-N*36e5;for(let Ue=0;Ue<N;Ue++){const Ge=(Math.random()-.495)*q*.012,H=q,Pe=Math.max(1,q+Ge),fe=Math.max(H,Pe)*(1+Math.random()*.005),ue=Math.min(H,Pe)*(1-Math.random()*.005),Fe=Math.round(20+Math.random()*80);z.push({start:Re+Ue*36e5,open:H,close:Pe,high:fe,low:ue,volume:Fe}),q=Pe}return z}const re=Le(Q(300));function De(N,z){const q=new Array(N.length).fill(NaN);let Re=0;for(let Ue=0;Ue<N.length;Ue++)Re+=N[Ue],Ue>=z&&(Re-=N[Ue-z]),Ue+1>=z&&(q[Ue]=Re/z);return q}function Ce(N,z){const q=new Array(N.length).fill(NaN);if(!N.length)return q;const Re=2/(z+1);let Ue=N[0];q[0]=Ue;for(let Ge=1;Ge<N.length;Ge++)Ue=N[Ge]*Re+Ue*(1-Re),q[Ge]=Ue;for(let Ge=0;Ge<Math.min(z-1,N.length);Ge++)q[Ge]=NaN;return q}function Ie(N,z=20,q=2){const Re=De(N,z),Ue=new Array(N.length).fill(NaN),Ge=new Array(N.length).fill(NaN);for(let H=z-1;H<N.length;H++){let Pe=0;for(let ue=H-z+1;ue<=H;ue++){const Fe=N[ue]-Re[H];Pe+=Fe*Fe}const fe=Math.sqrt(Pe/z);Ue[H]=Re[H]+q*fe,Ge[H]=Re[H]-q*fe}return{upper:Ue,middle:Re,lower:Ge}}const ae=Je(()=>{const N=re.value.map(q=>q.close),z=Ie(N,20,2);return[{kind:"band",upper:z.upper,middle:z.middle,lower:z.lower,color:"#40a0f0",fillAlpha:.06,middleDashed:!0,label:"BB(20,2)"},{kind:"line",data:Ce(N,10),color:"#26a69a",lineWidth:1,label:"EMA(10)"},{kind:"line",data:Ce(N,50),color:"#ffd060",lineWidth:1,label:"EMA(50)"}]}),ee=Je(()=>{const N=re.value;if(N.length<130)return[];const z=q=>N[q];return[{timestamp:z(N.length-120).start,price:z(N.length-120).low,kind:"entry",label:"BB_BREAKOUT_ENTRY"},{timestamp:z(N.length-100).start,price:z(N.length-100).high,kind:"exit",label:"PROFIT_FLOOR"},{timestamp:z(N.length-80).start,price:z(N.length-80).low,kind:"entry",label:"EMA_CROSS_ENTRY"},{timestamp:z(N.length-60).start,price:z(N.length-60).high,kind:"exit",label:"EMA_CROSS_EXIT"},{timestamp:z(N.length-40).start,price:z(N.length-40).low,kind:"entry",label:"ADX_PSAR_ENTRY"},{timestamp:z(N.length-20).start,price:z(N.length-20).high,kind:"exit",label:"PROFIT_FLOOR_FLAT"}]});typeof window<"u"&&(window.__cathodeDebug={getDemoMarkerCanvasCoords(){const N=re.value,z=ee.value;if(!N.length||!z.length)return[];const q=document.querySelector('.tab-content:not([style*="display: none"]) canvas');if(!q)return[];const Re=q.width/(window.devicePixelRatio||1),Ue=q.height/(window.devicePixelRatio||1),Ge=8,H=56,Pe=8,fe=22,ue=8,Fe=Re-Ge-H,Oe=Math.max(1,Math.floor(Fe/ue)),je=Math.max(0,N.length-Oe);let lt=1/0,bt=-1/0;for(let Jt=je;Jt<N.length;Jt++)N[Jt].low<lt&&(lt=N[Jt].low),N[Jt].high>bt&&(bt=N[Jt].high);const st=(bt-lt)*.04;lt-=st,bt+=st;const Nt=Pe,hn=Pe+(Ue-Pe-fe-4)*(1-.18),vs=[];for(const Jt of z){const On=N[1].start-N[0].start;let ii=-1;for(let Bn=0;Bn<N.length;Bn++)if(Math.abs(N[Bn].start-Jt.timestamp)<=On*.5){ii=Bn;break}if(ii<je||ii>=N.length)continue;const Js=Ge+(ii-je+.5)*ue,Qs=Nt+(1-(Jt.price-lt)/(bt-lt))*(hn-Nt);vs.push({x:Js,y:Qs,kind:Jt.kind,label:Jt.label||""})}return vs}});function _e(){const N=[],z=Date.now()-54e5;for(let q=0;q<320;q++){const Re=le[q%le.length];N.push({ts:z+q*16e3,text:Re.text,level:Re.level})}ce.value=N}return _e(),(N,z)=>(qe(),ht("div",{class:zt(["demo-shell",{"cathode-light":!i.value,mobile:B.value}])},[Ne("div",cT,[z[31]||(z[31]=Ne("span",{class:"demo-title"},"⬛ CATHODE",-1)),Ne("div",uT,[Ne("button",{class:zt(["tab-btn",{active:e.value==="stage3d"}]),onClick:z[0]||(z[0]=q=>e.value="stage3d")}," 3D Workspace ",2),B.value?Ht("",!0):(qe(),ht("button",{key:0,class:zt(["tab-btn",{active:e.value==="workspace"}]),onClick:z[1]||(z[1]=q=>e.value="workspace")}," Workspace ",2)),Ne("button",{class:zt(["tab-btn",{active:e.value==="grid"}]),onClick:z[2]||(z[2]=q=>e.value="grid")}," Grid ",2),Ne("button",{class:zt(["tab-btn",{active:e.value==="log"}]),onClick:z[3]||(z[3]=q=>e.value="log")}," Log ",2),Ne("button",{class:zt(["tab-btn",{active:e.value==="wall"}]),onClick:z[4]||(z[4]=q=>e.value="wall")}," WALL ",2),Ne("button",{class:zt(["tab-btn",{active:e.value==="candle"}]),onClick:z[5]||(z[5]=q=>e.value="candle")}," Candle ",2),Ne("button",{class:zt(["tab-btn",{active:e.value==="terminal"}]),onClick:z[6]||(z[6]=q=>e.value="terminal")}," Terminal ",2),Ne("button",{class:zt(["tab-btn",{active:e.value==="gauge"}]),onClick:z[7]||(z[7]=q=>e.value="gauge")}," Gauge ",2)]),z[32]||(z[32]=Ne("label",null,"Theme",-1)),kt(Ne("select",{ref_key:"themeSelect",ref:s,"onUpdate:modelValue":z[8]||(z[8]=q=>t.value=q),autocomplete:"off"},[...z[22]||(z[22]=[Ne("option",{value:"none"},"Default (dark)",-1),Ne("option",{value:"phosphor"},"Phosphor Green",-1),Ne("option",{value:"amber"},"Amber",-1),Ne("option",{value:"paper"},"Paper (light)",-1)])],512),[[m0,t.value]]),e.value!=="stage3d"?(qe(),ht(rn,{key:0},[Ne("label",null,"Curve "+nn(w.value)+" · "+nn(w.value<0?"concave":w.value>0?"convex":"flat"),1),kt(Ne("input",{type:"range",min:"-45",max:"45",step:"1","onUpdate:modelValue":z[9]||(z[9]=q=>w.value=q),style:{width:"110px"}},null,512),[[zp,w.value,void 0,{number:!0}]]),Ne("label",null,[kt(Ne("input",{type:"checkbox","onUpdate:modelValue":z[10]||(z[10]=q=>U.value=q),"data-testid":"cf-bendfield"},null,512),[[ji,U.value]]),z[23]||(z[23]=At(" Field",-1))]),Ne("label",null,[kt(Ne("input",{type:"checkbox","onUpdate:modelValue":z[11]||(z[11]=q=>y.value=q)},null,512),[[ji,y.value]]),z[24]||(z[24]=At(" Scanlines",-1))]),Ne("label",null,[kt(Ne("input",{type:"checkbox","onUpdate:modelValue":z[12]||(z[12]=q=>X.value=q)},null,512),[[ji,X.value]]),z[25]||(z[25]=At(" Glow",-1))]),Ne("label",null,[kt(Ne("input",{type:"checkbox","onUpdate:modelValue":z[13]||(z[13]=q=>M.value=q),"data-testid":"cf-magnify"},null,512),[[ji,M.value]]),z[26]||(z[26]=At(" Magnify ",-1))]),Ne("label",null,[kt(Ne("input",{type:"checkbox","onUpdate:modelValue":z[14]||(z[14]=q=>P.value=q),"data-testid":"cf-show-loaders"},null,512),[[ji,P.value]]),z[27]||(z[27]=At(" Show loaders ",-1))])],64)):Ht("",!0),e.value==="gauge"?(qe(),ht("div",hT,[Ne("button",{"data-testid":"cf-tilt",onClick:V},"Tilt")])):Ht("",!0),e.value==="candle"?(qe(),ht("label",fT,[kt(Ne("input",{type:"checkbox","onUpdate:modelValue":z[15]||(z[15]=q=>Ae.value=q),"data-testid":"cf-show-indicators"},null,512),[[ji,Ae.value]]),z[28]||(z[28]=At(" Indicators ",-1))])):Ht("",!0),e.value==="candle"?(qe(),ht("label",dT,[kt(Ne("input",{type:"checkbox","onUpdate:modelValue":z[16]||(z[16]=q=>Me.value=q),"data-testid":"cf-flat"},null,512),[[ji,Me.value]]),z[29]||(z[29]=At(" Flat (no GL) ",-1))])):Ht("",!0),e.value==="candle"?(qe(),ht("label",pT,[kt(Ne("input",{type:"checkbox","onUpdate:modelValue":z[17]||(z[17]=q=>ze.value=q),"data-testid":"cf-compact"},null,512),[[ji,ze.value]]),z[30]||(z[30]=At(" Compact ",-1))])):Ht("",!0),z[33]||(z[33]=Ne("div",{class:"demo-spacer"},null,-1)),e.value==="grid"?(qe(),ht(rn,{key:5},[Ne("div",mT,[Ne("button",{class:zt({active:oe.value==="all"}),onClick:z[18]||(z[18]=q=>Ee("all"))},"All",2),Ne("button",{class:zt({active:oe.value==="open"}),onClick:z[19]||(z[19]=q=>Ee("open"))},"Open",2),Ne("button",{class:zt({active:oe.value==="closed"}),onClick:z[20]||(z[20]=q=>Ee("closed"))},"Closed",2)]),Ne("input",{class:"demo-filter",placeholder:"Quick filter…",value:pe.value,onInput:Xe},null,40,gT)],64)):Ht("",!0)]),kt(Ne("div",vT,[P.value?(qe(),Dt(wi,{key:0,theme:t.value,curvature:w.value,scanlines:y.value,glow:X.value,"bend-field":U.value,label:"LOADING TRADES"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(qe(),Dt(ad,{key:Se.value,"column-defs":v,"default-col-def":I,"row-height":28,theme:t.value,curvature:w.value,scanlines:y.value,glow:X.value,magnify:M.value,pagination:!0,"pagination-page-size":50,onGridReady:We},null,8,["theme","curvature","scanlines","glow","magnify"]))],512),[[is,e.value==="grid"]]),kt(Ne("div",_T,[P.value?(qe(),Dt(wi,{key:0,theme:t.value,curvature:w.value,scanlines:y.value,glow:X.value,"bend-field":U.value,label:"OPENING LOG"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(qe(),Dt(Au,{key:1,entries:ce.value,theme:t.value,curvature:w.value,scanlines:y.value,glow:X.value,magnify:M.value,"word-wrap":!1},null,8,["entries","theme","curvature","scanlines","glow","magnify"]))],512),[[is,e.value==="log"]]),kt(Ne("div",xT,[P.value?(qe(),Dt(wi,{key:0,theme:t.value,curvature:w.value,scanlines:y.value,glow:X.value,"bend-field":U.value,label:"STREAMING CANDLES"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(qe(),Dt(ud,{key:`cf-${Me.value}`,candles:re.value,overlays:Ae.value?ae.value:[],markers:Ae.value?ee.value:[],theme:t.value,curvature:w.value,scanlines:y.value,glow:X.value,flat:Me.value,compact:ze.value,magnify:M.value},null,8,["candles","overlays","markers","theme","curvature","scanlines","glow","flat","compact","magnify"]))],512),[[is,e.value==="candle"]]),kt(Ne("div",yT,[wt(_E,{cells:mt(Y),theme:t.value,curvature:w.value,scanlines:y.value,glow:X.value,magnify:M.value,"bend-field":U.value,onCellClick:z[21]||(z[21]=q=>console.log("wall cell:",q))},null,8,["cells","theme","curvature","scanlines","glow","magnify","bend-field"])],512),[[is,e.value==="wall"]]),kt(Ne("div",MT,[P.value?(qe(),Dt(wi,{key:0,theme:t.value,curvature:w.value,scanlines:y.value,glow:X.value,"bend-field":U.value,label:"READING THE BOOK"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(qe(),Dt(yE,{key:1,theme:t.value,curvature:w.value,scanlines:y.value,glow:X.value,magnify:M.value,value:F.value,min:-6,max:6,stance:$.value,sub:"1 long · 2 short · 3 flat","left-label":"short","right-label":"long","side-letters":["S","L"],marks:[{value:-2,label:"crash-positioned",color:"left"},{value:3,label:"calm tape",color:"neutral"}],meter:J.value,caption:se.value,note:"Insurance, not alpha — judge it by crash-protection, not a calm-month P&L. It bleeds a small premium in quiet tape and pays off when the long books crash.",items:k.value,"empty-text":"Flat — no positions."},null,8,["theme","curvature","scanlines","glow","magnify","value","stance","meter","caption","items"]))],512),[[is,e.value==="gauge"]]),kt(Ne("div",ST,[P.value?(qe(),Dt(wi,{key:0,theme:t.value,curvature:w.value,scanlines:y.value,glow:X.value,"bend-field":U.value,label:"ATTACHING TTY"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(qe(),Dt(hd,{key:1,entries:be.value,theme:t.value,curvature:w.value,scanlines:y.value,glow:X.value,magnify:M.value,busy:de.value,prompt:"→ ",placeholder:"type a command (try: help, echo …, time)",onSubmit:S},null,8,["entries","theme","curvature","scanlines","glow","magnify","busy"]))],512),[[is,e.value==="terminal"]]),e.value==="stage3d"?(qe(),ht("div",bT,[wt(lT,{theme:t.value},null,8,["theme"])])):Ht("",!0),kt(wt(tE,{"storage-key":"cathode.demo.layout","initial-layout":mt(C),"container-titles":R},{default:Is(()=>[wt(ya,{id:"trades",title:"Trades",curvature:w.value,canvas:""},{default:Is(({resizeKey:q})=>[P.value?(qe(),Dt(wi,{key:0,theme:t.value,curvature:w.value,scanlines:y.value,glow:X.value,"bend-field":U.value,label:"LOADING TRADES"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(qe(),Dt(ad,{key:q,"column-defs":v,"default-col-def":I,"row-height":26,theme:t.value,curvature:w.value,scanlines:y.value,glow:X.value,magnify:M.value,pagination:!0,"pagination-page-size":50,onGridReady:We},null,8,["theme","curvature","scanlines","glow","magnify"]))]),_:1},8,["curvature"]),wt(ya,{id:"chart",title:"Chart",curvature:w.value,canvas:""},{default:Is(({resizeKey:q})=>[P.value?(qe(),Dt(wi,{key:0,theme:t.value,curvature:w.value,scanlines:y.value,glow:X.value,"bend-field":U.value,label:"STREAMING CANDLES"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(qe(),Dt(ud,{key:q,candles:re.value,overlays:ae.value,markers:ee.value,theme:t.value,curvature:w.value,scanlines:y.value,glow:X.value,magnify:M.value},null,8,["candles","overlays","markers","theme","curvature","scanlines","glow","magnify"]))]),_:1},8,["curvature"]),wt(ya,{id:"log",title:"Log",curvature:w.value,canvas:""},{default:Is(()=>[P.value?(qe(),Dt(wi,{key:0,theme:t.value,curvature:w.value,scanlines:y.value,glow:X.value,"bend-field":U.value,label:"OPENING LOG"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(qe(),Dt(Au,{key:1,entries:ce.value,theme:t.value,curvature:w.value,scanlines:y.value,glow:X.value,magnify:M.value,"word-wrap":!1},null,8,["entries","theme","curvature","scanlines","glow","magnify"]))]),_:1},8,["curvature"]),wt(ya,{id:"terminal",title:"Terminal",curvature:w.value,canvas:""},{default:Is(()=>[P.value?(qe(),Dt(wi,{key:0,theme:t.value,curvature:w.value,scanlines:y.value,glow:X.value,"bend-field":U.value,label:"ATTACHING TTY"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(qe(),Dt(hd,{key:1,entries:be.value,theme:t.value,curvature:w.value,scanlines:y.value,glow:X.value,magnify:M.value,busy:de.value,prompt:"→ ",onSubmit:S},null,8,["entries","theme","curvature","scanlines","glow","magnify","busy"]))]),_:1},8,["curvature"])]),_:1},8,["initial-layout"]),[[is,e.value==="workspace"]])],2))}}),TT=ni(ET,[["__scopeId","data-v-e93eee0b"]]);M0(TT).mount("#app");
