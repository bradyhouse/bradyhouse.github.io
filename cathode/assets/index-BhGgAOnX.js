var ag=Object.defineProperty;var lg=(n,e,t)=>e in n?ag(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var He=(n,e,t)=>lg(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
* @vue/shared v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Gu(n){const e=Object.create(null);for(const t of n.split(","))e[t]=1;return t=>t in e}const Pt={},Fr=[],Ti=()=>{},Hd=()=>!1,ml=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),gl=n=>n.startsWith("onUpdate:"),Zt=Object.assign,Wu=(n,e)=>{const t=n.indexOf(e);t>-1&&n.splice(t,1)},cg=Object.prototype.hasOwnProperty,wt=(n,e)=>cg.call(n,e),rt=Array.isArray,Nr=n=>jo(n)==="[object Map]",no=n=>jo(n)==="[object Set]",Ch=n=>jo(n)==="[object Date]",ut=n=>typeof n=="function",Wt=n=>typeof n=="string",ci=n=>typeof n=="symbol",Et=n=>n!==null&&typeof n=="object",Vd=n=>(Et(n)||ut(n))&&ut(n.then)&&ut(n.catch),Gd=Object.prototype.toString,jo=n=>Gd.call(n),ug=n=>jo(n).slice(8,-1),Wd=n=>jo(n)==="[object Object]",Xu=n=>Wt(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,Ro=Gu(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),vl=n=>{const e=Object.create(null);return t=>e[t]||(e[t]=n(t))},hg=/-\w/g,ai=vl(n=>n.replace(hg,e=>e.slice(1).toUpperCase())),fg=/\B([A-Z])/g,As=vl(n=>n.replace(fg,"-$1").toLowerCase()),Xd=vl(n=>n.charAt(0).toUpperCase()+n.slice(1)),Ll=vl(n=>n?`on${Xd(n)}`:""),wi=(n,e)=>!Object.is(n,e),Ha=(n,...e)=>{for(let t=0;t<n.length;t++)n[t](...e)},Yd=(n,e,t,i=!1)=>{Object.defineProperty(n,e,{configurable:!0,enumerable:!1,writable:i,value:t})},_l=n=>{const e=parseFloat(n);return isNaN(e)?n:e},dg=n=>{const e=Wt(n)?Number(n):NaN;return isNaN(e)?n:e};let Rh;const xl=()=>Rh||(Rh=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Hn(n){if(rt(n)){const e={};for(let t=0;t<n.length;t++){const i=n[t],s=Wt(i)?vg(i):Hn(i);if(s)for(const r in s)e[r]=s[r]}return e}else if(Wt(n)||Et(n))return n}const pg=/;(?![^(]*\))/g,mg=/:([^]+)/,gg=/\/\*[^]*?\*\//g;function vg(n){const e={};return n.replace(gg,"").split(pg).forEach(t=>{if(t){const i=t.split(mg);i.length>1&&(e[i[0].trim()]=i[1].trim())}}),e}function Kt(n){let e="";if(Wt(n))e=n;else if(rt(n))for(let t=0;t<n.length;t++){const i=Kt(n[t]);i&&(e+=i+" ")}else if(Et(n))for(const t in n)n[t]&&(e+=t+" ");return e.trim()}const _g="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",xg=Gu(_g);function $d(n){return!!n||n===""}function yg(n,e){if(n.length!==e.length)return!1;let t=!0;for(let i=0;t&&i<n.length;i++)t=io(n[i],e[i]);return t}function io(n,e){if(n===e)return!0;let t=Ch(n),i=Ch(e);if(t||i)return t&&i?n.getTime()===e.getTime():!1;if(t=ci(n),i=ci(e),t||i)return n===e;if(t=rt(n),i=rt(e),t||i)return t&&i?yg(n,e):!1;if(t=Et(n),i=Et(e),t||i){if(!t||!i)return!1;const s=Object.keys(n).length,r=Object.keys(e).length;if(s!==r)return!1;for(const o in n){const a=n.hasOwnProperty(o),l=e.hasOwnProperty(o);if(a&&!l||!a&&l||!io(n[o],e[o]))return!1}}return String(n)===String(e)}function Yu(n,e){return n.findIndex(t=>io(t,e))}const qd=n=>!!(n&&n.__v_isRef===!0),cn=n=>Wt(n)?n:n==null?"":rt(n)||Et(n)&&(n.toString===Gd||!ut(n.toString))?qd(n)?cn(n.value):JSON.stringify(n,jd,2):String(n),jd=(n,e)=>qd(e)?jd(n,e.value):Nr(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((t,[i,s],r)=>(t[Il(i,r)+" =>"]=s,t),{})}:no(e)?{[`Set(${e.size})`]:[...e.values()].map(t=>Il(t))}:ci(e)?Il(e):Et(e)&&!rt(e)&&!Wd(e)?String(e):e,Il=(n,e="")=>{var t;return ci(n)?`Symbol(${(t=n.description)!=null?t:e})`:n};/**
* @vue/reactivity v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let In;class Kd{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.__v_skip=!0,this.parent=In,!e&&In&&(this.index=(In.scopes||(In.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes)for(e=0,t=this.scopes.length;e<t;e++)this.scopes[e].pause();for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes)for(e=0,t=this.scopes.length;e<t;e++)this.scopes[e].resume();for(e=0,t=this.effects.length;e<t;e++)this.effects[e].resume()}}run(e){if(this._active){const t=In;try{return In=this,e()}finally{In=t}}}on(){++this._on===1&&(this.prevScope=In,In=this)}off(){this._on>0&&--this._on===0&&(In=this.prevScope,this.prevScope=void 0)}stop(e){if(this._active){this._active=!1;let t,i;for(t=0,i=this.effects.length;t<i;t++)this.effects[t].stop();for(this.effects.length=0,t=0,i=this.cleanups.length;t<i;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){for(t=0,i=this.scopes.length;t<i;t++)this.scopes[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function yl(n){return new Kd(n)}function Mg(){return In}let It;const Ul=new WeakSet;class Zd{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,In&&In.active&&In.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Ul.has(this)&&(Ul.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Qd(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Ph(this),ep(this);const e=It,t=li;It=this,li=!0;try{return this.fn()}finally{tp(this),It=e,li=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)ju(e);this.deps=this.depsTail=void 0,Ph(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Ul.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Uc(this)&&this.run()}get dirty(){return Uc(this)}}let Jd=0,Po,Do;function Qd(n,e=!1){if(n.flags|=8,e){n.next=Do,Do=n;return}n.next=Po,Po=n}function $u(){Jd++}function qu(){if(--Jd>0)return;if(Do){let e=Do;for(Do=void 0;e;){const t=e.next;e.next=void 0,e.flags&=-9,e=t}}let n;for(;Po;){let e=Po;for(Po=void 0;e;){const t=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(i){n||(n=i)}e=t}}if(n)throw n}function ep(n){for(let e=n.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function tp(n){let e,t=n.depsTail,i=t;for(;i;){const s=i.prevDep;i.version===-1?(i===t&&(t=s),ju(i),bg(i)):e=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=s}n.deps=e,n.depsTail=t}function Uc(n){for(let e=n.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(np(e.dep.computed)||e.dep.version!==e.version))return!0;return!!n._dirty}function np(n){if(n.flags&4&&!(n.flags&16)||(n.flags&=-17,n.globalVersion===Bo)||(n.globalVersion=Bo,!n.isSSR&&n.flags&128&&(!n.deps&&!n._dirty||!Uc(n))))return;n.flags|=2;const e=n.dep,t=It,i=li;It=n,li=!0;try{ep(n);const s=n.fn(n._value);(e.version===0||wi(s,n._value))&&(n.flags|=128,n._value=s,e.version++)}catch(s){throw e.version++,s}finally{It=t,li=i,tp(n),n.flags&=-3}}function ju(n,e=!1){const{dep:t,prevSub:i,nextSub:s}=n;if(i&&(i.nextSub=s,n.prevSub=void 0),s&&(s.prevSub=i,n.nextSub=void 0),t.subs===n&&(t.subs=i,!i&&t.computed)){t.computed.flags&=-5;for(let r=t.computed.deps;r;r=r.nextDep)ju(r,!0)}!e&&!--t.sc&&t.map&&t.map.delete(t.key)}function bg(n){const{prevDep:e,nextDep:t}=n;e&&(e.nextDep=t,n.prevDep=void 0),t&&(t.prevDep=e,n.nextDep=void 0)}let li=!0;const ip=[];function Ki(){ip.push(li),li=!1}function Zi(){const n=ip.pop();li=n===void 0?!0:n}function Ph(n){const{cleanup:e}=n;if(n.cleanup=void 0,e){const t=It;It=void 0;try{e()}finally{It=t}}}let Bo=0;class Sg{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Ku{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!It||!li||It===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==It)t=this.activeLink=new Sg(It,this),It.deps?(t.prevDep=It.depsTail,It.depsTail.nextDep=t,It.depsTail=t):It.deps=It.depsTail=t,sp(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const i=t.nextDep;i.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=i),t.prevDep=It.depsTail,t.nextDep=void 0,It.depsTail.nextDep=t,It.depsTail=t,It.deps===t&&(It.deps=i)}return t}trigger(e){this.version++,Bo++,this.notify(e)}notify(e){$u();try{for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{qu()}}}function sp(n){if(n.dep.sc++,n.sub.flags&4){const e=n.dep.computed;if(e&&!n.dep.subs){e.flags|=20;for(let i=e.deps;i;i=i.nextDep)sp(i)}const t=n.dep.subs;t!==n&&(n.prevSub=t,t&&(t.nextSub=n)),n.dep.subs=n}}const Fc=new WeakMap,Ks=Symbol(""),Nc=Symbol(""),ko=Symbol("");function mn(n,e,t){if(li&&It){let i=Fc.get(n);i||Fc.set(n,i=new Map);let s=i.get(t);s||(i.set(t,s=new Ku),s.map=i,s.key=t),s.track()}}function Vi(n,e,t,i,s,r){const o=Fc.get(n);if(!o){Bo++;return}const a=l=>{l&&l.trigger()};if($u(),e==="clear")o.forEach(a);else{const l=rt(n),c=l&&Xu(t);if(l&&t==="length"){const u=Number(i);o.forEach((h,f)=>{(f==="length"||f===ko||!ci(f)&&f>=u)&&a(h)})}else switch((t!==void 0||o.has(void 0))&&a(o.get(t)),c&&a(o.get(ko)),e){case"add":l?c&&a(o.get("length")):(a(o.get(Ks)),Nr(n)&&a(o.get(Nc)));break;case"delete":l||(a(o.get(Ks)),Nr(n)&&a(o.get(Nc)));break;case"set":Nr(n)&&a(o.get(Ks));break}}qu()}function cr(n){const e=yt(n);return e===n?e:(mn(e,"iterate",ko),Kn(n)?e:e.map(ui))}function Ml(n){return mn(n=yt(n),"iterate",ko),n}function yi(n,e){return Ji(n)?Xr(Zs(n)?ui(e):e):ui(e)}const wg={__proto__:null,[Symbol.iterator](){return Fl(this,Symbol.iterator,n=>yi(this,n))},concat(...n){return cr(this).concat(...n.map(e=>rt(e)?cr(e):e))},entries(){return Fl(this,"entries",n=>(n[1]=yi(this,n[1]),n))},every(n,e){return Pi(this,"every",n,e,void 0,arguments)},filter(n,e){return Pi(this,"filter",n,e,t=>t.map(i=>yi(this,i)),arguments)},find(n,e){return Pi(this,"find",n,e,t=>yi(this,t),arguments)},findIndex(n,e){return Pi(this,"findIndex",n,e,void 0,arguments)},findLast(n,e){return Pi(this,"findLast",n,e,t=>yi(this,t),arguments)},findLastIndex(n,e){return Pi(this,"findLastIndex",n,e,void 0,arguments)},forEach(n,e){return Pi(this,"forEach",n,e,void 0,arguments)},includes(...n){return Nl(this,"includes",n)},indexOf(...n){return Nl(this,"indexOf",n)},join(n){return cr(this).join(n)},lastIndexOf(...n){return Nl(this,"lastIndexOf",n)},map(n,e){return Pi(this,"map",n,e,void 0,arguments)},pop(){return co(this,"pop")},push(...n){return co(this,"push",n)},reduce(n,...e){return Dh(this,"reduce",n,e)},reduceRight(n,...e){return Dh(this,"reduceRight",n,e)},shift(){return co(this,"shift")},some(n,e){return Pi(this,"some",n,e,void 0,arguments)},splice(...n){return co(this,"splice",n)},toReversed(){return cr(this).toReversed()},toSorted(n){return cr(this).toSorted(n)},toSpliced(...n){return cr(this).toSpliced(...n)},unshift(...n){return co(this,"unshift",n)},values(){return Fl(this,"values",n=>yi(this,n))}};function Fl(n,e,t){const i=Ml(n),s=i[e]();return i!==n&&!Kn(n)&&(s._next=s.next,s.next=()=>{const r=s._next();return r.done||(r.value=t(r.value)),r}),s}const Eg=Array.prototype;function Pi(n,e,t,i,s,r){const o=Ml(n),a=o!==n&&!Kn(n),l=o[e];if(l!==Eg[e]){const h=l.apply(n,r);return a?ui(h):h}let c=t;o!==n&&(a?c=function(h,f){return t.call(this,yi(n,h),f,n)}:t.length>2&&(c=function(h,f){return t.call(this,h,f,n)}));const u=l.call(o,c,i);return a&&s?s(u):u}function Dh(n,e,t,i){const s=Ml(n),r=s!==n&&!Kn(n);let o=t,a=!1;s!==n&&(r?(a=i.length===0,o=function(c,u,h){return a&&(a=!1,c=yi(n,c)),t.call(this,c,yi(n,u),h,n)}):t.length>3&&(o=function(c,u,h){return t.call(this,c,u,h,n)}));const l=s[e](o,...i);return a?yi(n,l):l}function Nl(n,e,t){const i=yt(n);mn(i,"iterate",ko);const s=i[e](...t);return(s===-1||s===!1)&&Qu(t[0])?(t[0]=yt(t[0]),i[e](...t)):s}function co(n,e,t=[]){Ki(),$u();const i=yt(n)[e].apply(n,t);return qu(),Zi(),i}const Tg=Gu("__proto__,__v_isRef,__isVue"),rp=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(ci));function Ag(n){ci(n)||(n=String(n));const e=yt(this);return mn(e,"has",n),e.hasOwnProperty(n)}class op{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,i){if(t==="__v_skip")return e.__v_skip;const s=this._isReadonly,r=this._isShallow;if(t==="__v_isReactive")return!s;if(t==="__v_isReadonly")return s;if(t==="__v_isShallow")return r;if(t==="__v_raw")return i===(s?r?Og:up:r?cp:lp).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(i)?e:void 0;const o=rt(e);if(!s){let l;if(o&&(l=wg[t]))return l;if(t==="hasOwnProperty")return Ag}const a=Reflect.get(e,t,yn(e)?e:i);if((ci(t)?rp.has(t):Tg(t))||(s||mn(e,"get",t),r))return a;if(yn(a)){const l=o&&Xu(t)?a:a.value;return s&&Et(l)?Bc(l):l}return Et(a)?s?Bc(a):Or(a):a}}class ap extends op{constructor(e=!1){super(!1,e)}set(e,t,i,s){let r=e[t];const o=rt(e)&&Xu(t);if(!this._isShallow){const c=Ji(r);if(!Kn(i)&&!Ji(i)&&(r=yt(r),i=yt(i)),!o&&yn(r)&&!yn(i))return c||(r.value=i),!0}const a=o?Number(t)<e.length:wt(e,t),l=Reflect.set(e,t,i,yn(e)?e:s);return e===yt(s)&&(a?wi(i,r)&&Vi(e,"set",t,i):Vi(e,"add",t,i)),l}deleteProperty(e,t){const i=wt(e,t);e[t];const s=Reflect.deleteProperty(e,t);return s&&i&&Vi(e,"delete",t,void 0),s}has(e,t){const i=Reflect.has(e,t);return(!ci(t)||!rp.has(t))&&mn(e,"has",t),i}ownKeys(e){return mn(e,"iterate",rt(e)?"length":Ks),Reflect.ownKeys(e)}}class Cg extends op{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}}const Rg=new ap,Pg=new Cg,Dg=new ap(!0);const Oc=n=>n,ta=n=>Reflect.getPrototypeOf(n);function Lg(n,e,t){return function(...i){const s=this.__v_raw,r=yt(s),o=Nr(r),a=n==="entries"||n===Symbol.iterator&&o,l=n==="keys"&&o,c=s[n](...i),u=t?Oc:e?Xr:ui;return!e&&mn(r,"iterate",l?Nc:Ks),Zt(Object.create(c),{next(){const{value:h,done:f}=c.next();return f?{value:h,done:f}:{value:a?[u(h[0]),u(h[1])]:u(h),done:f}}})}}function na(n){return function(...e){return n==="delete"?!1:n==="clear"?void 0:this}}function Ig(n,e){const t={get(s){const r=this.__v_raw,o=yt(r),a=yt(s);n||(wi(s,a)&&mn(o,"get",s),mn(o,"get",a));const{has:l}=ta(o),c=e?Oc:n?Xr:ui;if(l.call(o,s))return c(r.get(s));if(l.call(o,a))return c(r.get(a));r!==o&&r.get(s)},get size(){const s=this.__v_raw;return!n&&mn(yt(s),"iterate",Ks),s.size},has(s){const r=this.__v_raw,o=yt(r),a=yt(s);return n||(wi(s,a)&&mn(o,"has",s),mn(o,"has",a)),s===a?r.has(s):r.has(s)||r.has(a)},forEach(s,r){const o=this,a=o.__v_raw,l=yt(a),c=e?Oc:n?Xr:ui;return!n&&mn(l,"iterate",Ks),a.forEach((u,h)=>s.call(r,c(u),c(h),o))}};return Zt(t,n?{add:na("add"),set:na("set"),delete:na("delete"),clear:na("clear")}:{add(s){const r=yt(this),o=ta(r),a=yt(s),l=!e&&!Kn(s)&&!Ji(s)?a:s;return o.has.call(r,l)||wi(s,l)&&o.has.call(r,s)||wi(a,l)&&o.has.call(r,a)||(r.add(l),Vi(r,"add",l,l)),this},set(s,r){!e&&!Kn(r)&&!Ji(r)&&(r=yt(r));const o=yt(this),{has:a,get:l}=ta(o);let c=a.call(o,s);c||(s=yt(s),c=a.call(o,s));const u=l.call(o,s);return o.set(s,r),c?wi(r,u)&&Vi(o,"set",s,r):Vi(o,"add",s,r),this},delete(s){const r=yt(this),{has:o,get:a}=ta(r);let l=o.call(r,s);l||(s=yt(s),l=o.call(r,s)),a&&a.call(r,s);const c=r.delete(s);return l&&Vi(r,"delete",s,void 0),c},clear(){const s=yt(this),r=s.size!==0,o=s.clear();return r&&Vi(s,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(s=>{t[s]=Lg(s,n,e)}),t}function Zu(n,e){const t=Ig(n,e);return(i,s,r)=>s==="__v_isReactive"?!n:s==="__v_isReadonly"?n:s==="__v_raw"?i:Reflect.get(wt(t,s)&&s in i?t:i,s,r)}const Ug={get:Zu(!1,!1)},Fg={get:Zu(!1,!0)},Ng={get:Zu(!0,!1)};const lp=new WeakMap,cp=new WeakMap,up=new WeakMap,Og=new WeakMap;function Bg(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function kg(n){return n.__v_skip||!Object.isExtensible(n)?0:Bg(ug(n))}function Or(n){return Ji(n)?n:Ju(n,!1,Rg,Ug,lp)}function bl(n){return Ju(n,!1,Dg,Fg,cp)}function Bc(n){return Ju(n,!0,Pg,Ng,up)}function Ju(n,e,t,i,s){if(!Et(n)||n.__v_raw&&!(e&&n.__v_isReactive))return n;const r=kg(n);if(r===0)return n;const o=s.get(n);if(o)return o;const a=new Proxy(n,r===2?i:t);return s.set(n,a),a}function Zs(n){return Ji(n)?Zs(n.__v_raw):!!(n&&n.__v_isReactive)}function Ji(n){return!!(n&&n.__v_isReadonly)}function Kn(n){return!!(n&&n.__v_isShallow)}function Qu(n){return n?!!n.__v_raw:!1}function yt(n){const e=n&&n.__v_raw;return e?yt(e):n}function zg(n){return!wt(n,"__v_skip")&&Object.isExtensible(n)&&Yd(n,"__v_skip",!0),n}const ui=n=>Et(n)?Or(n):n,Xr=n=>Et(n)?Bc(n):n;function yn(n){return n?n.__v_isRef===!0:!1}function Re(n){return Hg(n,!1)}function Hg(n,e){return yn(n)?n:new Vg(n,e)}class Vg{constructor(e,t){this.dep=new Ku,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:yt(e),this._value=t?e:ui(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){const t=this._rawValue,i=this.__v_isShallow||Kn(e)||Ji(e);e=i?e:yt(e),wi(e,t)&&(this._rawValue=e,this._value=i?e:ui(e),this.dep.trigger())}}function At(n){return yn(n)?n.value:n}const Gg={get:(n,e,t)=>e==="__v_raw"?n:At(Reflect.get(n,e,t)),set:(n,e,t,i)=>{const s=n[e];return yn(s)&&!yn(t)?(s.value=t,!0):Reflect.set(n,e,t,i)}};function hp(n){return Zs(n)?n:new Proxy(n,Gg)}class Wg{constructor(e,t,i){this.fn=e,this.setter=t,this._value=void 0,this.dep=new Ku(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Bo-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&It!==this)return Qd(this,!0),!0}get value(){const e=this.dep.track();return np(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function Xg(n,e,t=!1){let i,s;return ut(n)?i=n:(i=n.get,s=n.set),new Wg(i,s,t)}const ia={},Ja=new WeakMap;let zs;function Yg(n,e=!1,t=zs){if(t){let i=Ja.get(t);i||Ja.set(t,i=[]),i.push(n)}}function $g(n,e,t=Pt){const{immediate:i,deep:s,once:r,scheduler:o,augmentJob:a,call:l}=t,c=g=>s?g:Kn(g)||s===!1||s===0?Gi(g,1):Gi(g);let u,h,f,m,v=!1,x=!1;if(yn(n)?(h=()=>n.value,v=Kn(n)):Zs(n)?(h=()=>c(n),v=!0):rt(n)?(x=!0,v=n.some(g=>Zs(g)||Kn(g)),h=()=>n.map(g=>{if(yn(g))return g.value;if(Zs(g))return c(g);if(ut(g))return l?l(g,2):g()})):ut(n)?e?h=l?()=>l(n,2):n:h=()=>{if(f){Ki();try{f()}finally{Zi()}}const g=zs;zs=u;try{return l?l(n,3,[m]):n(m)}finally{zs=g}}:h=Ti,e&&s){const g=h,L=s===!0?1/0:s;h=()=>Gi(g(),L)}const p=Mg(),d=()=>{u.stop(),p&&p.active&&Wu(p.effects,u)};if(r&&e){const g=e;e=(...L)=>{g(...L),d()}}let _=x?new Array(n.length).fill(ia):ia;const S=g=>{if(!(!(u.flags&1)||!u.dirty&&!g))if(e){const L=u.run();if(s||v||(x?L.some((T,E)=>wi(T,_[E])):wi(L,_))){f&&f();const T=zs;zs=u;try{const E=[L,_===ia?void 0:x&&_[0]===ia?[]:_,m];_=L,l?l(e,3,E):e(...E)}finally{zs=T}}}else u.run()};return a&&a(S),u=new Zd(h),u.scheduler=o?()=>o(S,!1):S,m=g=>Yg(g,!1,u),f=u.onStop=()=>{const g=Ja.get(u);if(g){if(l)l(g,4);else for(const L of g)L();Ja.delete(u)}},e?i?S(!0):_=u.run():o?o(S.bind(null,!0),!0):u.run(),d.pause=u.pause.bind(u),d.resume=u.resume.bind(u),d.stop=d,d}function Gi(n,e=1/0,t){if(e<=0||!Et(n)||n.__v_skip||(t=t||new Map,(t.get(n)||0)>=e))return n;if(t.set(n,e),e--,yn(n))Gi(n.value,e,t);else if(rt(n))for(let i=0;i<n.length;i++)Gi(n[i],e,t);else if(no(n)||Nr(n))n.forEach(i=>{Gi(i,e,t)});else if(Wd(n)){for(const i in n)Gi(n[i],e,t);for(const i of Object.getOwnPropertySymbols(n))Object.prototype.propertyIsEnumerable.call(n,i)&&Gi(n[i],e,t)}return n}/**
* @vue/runtime-core v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Ko(n,e,t,i){try{return i?n(...i):n()}catch(s){Sl(s,e,t)}}function hi(n,e,t,i){if(ut(n)){const s=Ko(n,e,t,i);return s&&Vd(s)&&s.catch(r=>{Sl(r,e,t)}),s}if(rt(n)){const s=[];for(let r=0;r<n.length;r++)s.push(hi(n[r],e,t,i));return s}}function Sl(n,e,t,i=!0){const s=e?e.vnode:null,{errorHandler:r,throwUnhandledErrorInProduction:o}=e&&e.appContext.config||Pt;if(e){let a=e.parent;const l=e.proxy,c=`https://vuejs.org/error-reference/#runtime-${t}`;for(;a;){const u=a.ec;if(u){for(let h=0;h<u.length;h++)if(u[h](n,l,c)===!1)return}a=a.parent}if(r){Ki(),Ko(r,null,10,[n,l,c]),Zi();return}}qg(n,t,s,i,o)}function qg(n,e,t,i=!0,s=!1){if(s)throw n;console.error(n)}const Tn=[];let _i=-1;const Br=[];let ms=null,Dr=0;const fp=Promise.resolve();let Qa=null;function Mn(n){const e=Qa||fp;return n?e.then(this?n.bind(this):n):e}function jg(n){let e=_i+1,t=Tn.length;for(;e<t;){const i=e+t>>>1,s=Tn[i],r=zo(s);r<n||r===n&&s.flags&2?e=i+1:t=i}return e}function eh(n){if(!(n.flags&1)){const e=zo(n),t=Tn[Tn.length-1];!t||!(n.flags&2)&&e>=zo(t)?Tn.push(n):Tn.splice(jg(e),0,n),n.flags|=1,dp()}}function dp(){Qa||(Qa=fp.then(mp))}function Kg(n){rt(n)?Br.push(...n):ms&&n.id===-1?ms.splice(Dr+1,0,n):n.flags&1||(Br.push(n),n.flags|=1),dp()}function Lh(n,e,t=_i+1){for(;t<Tn.length;t++){const i=Tn[t];if(i&&i.flags&2){if(n&&i.id!==n.uid)continue;Tn.splice(t,1),t--,i.flags&4&&(i.flags&=-2),i(),i.flags&4||(i.flags&=-2)}}}function pp(n){if(Br.length){const e=[...new Set(Br)].sort((t,i)=>zo(t)-zo(i));if(Br.length=0,ms){ms.push(...e);return}for(ms=e,Dr=0;Dr<ms.length;Dr++){const t=ms[Dr];t.flags&4&&(t.flags&=-2),t.flags&8||t(),t.flags&=-2}ms=null,Dr=0}}const zo=n=>n.id==null?n.flags&2?-1:1/0:n.id;function mp(n){try{for(_i=0;_i<Tn.length;_i++){const e=Tn[_i];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),Ko(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;_i<Tn.length;_i++){const e=Tn[_i];e&&(e.flags&=-2)}_i=-1,Tn.length=0,pp(),Qa=null,(Tn.length||Br.length)&&mp()}}let xn=null,gp=null;function el(n){const e=xn;return xn=n,gp=n&&n.type.__scopeId||null,e}function Vs(n,e=xn,t){if(!e||n._n)return n;const i=(...s)=>{i._d&&il(-1);const r=el(e);let o;try{o=n(...s)}finally{el(r),i._d&&il(1)}return o};return i._n=!0,i._c=!0,i._d=!0,i}function jt(n,e){if(xn===null)return n;const t=Cl(xn),i=n.dirs||(n.dirs=[]);for(let s=0;s<e.length;s++){let[r,o,a,l=Pt]=e[s];r&&(ut(r)&&(r={mounted:r,updated:r}),r.deep&&Gi(o),i.push({dir:r,instance:t,value:o,oldValue:void 0,arg:a,modifiers:l}))}return n}function Ps(n,e,t,i){const s=n.dirs,r=e&&e.dirs;for(let o=0;o<s.length;o++){const a=s[o];r&&(a.oldValue=r[o].value);let l=a.dir[i];l&&(Ki(),hi(l,t,8,[n.el,a,n,e]),Zi())}}function kc(n,e){if(An){let t=An.provides;const i=An.parent&&An.parent.provides;i===t&&(t=An.provides=Object.create(i)),t[n]=e}}function Xi(n,e,t=!1){const i=$p();if(i||zr){let s=zr?zr._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(s&&n in s)return s[n];if(arguments.length>1)return t&&ut(e)?e.call(i&&i.proxy):e}}const Zg=Symbol.for("v-scx"),Jg=()=>Xi(Zg);function nt(n,e,t){return vp(n,e,t)}function vp(n,e,t=Pt){const{immediate:i,deep:s,flush:r,once:o}=t,a=Zt({},t),l=e&&i||!e&&r!=="post";let c;if(Wo){if(r==="sync"){const m=Jg();c=m.__watcherHandles||(m.__watcherHandles=[])}else if(!l){const m=()=>{};return m.stop=Ti,m.resume=Ti,m.pause=Ti,m}}const u=An;a.call=(m,v,x)=>hi(m,u,v,x);let h=!1;r==="post"?a.scheduler=m=>{Ln(m,u&&u.suspense)}:r!=="sync"&&(h=!0,a.scheduler=(m,v)=>{v?m():eh(m)}),a.augmentJob=m=>{e&&(m.flags|=4),h&&(m.flags|=2,u&&(m.id=u.uid,m.i=u))};const f=$g(n,e,a);return Wo&&(c?c.push(f):l&&f()),f}function Qg(n,e,t){const i=this.proxy,s=Wt(n)?n.includes(".")?_p(i,n):()=>i[n]:n.bind(i,i);let r;ut(e)?r=e:(r=e.handler,t=e);const o=Zo(this),a=vp(s,r.bind(i),t);return o(),a}function _p(n,e){const t=e.split(".");return()=>{let i=n;for(let s=0;s<t.length&&i;s++)i=i[t[s]];return i}}const ev=Symbol("_vte"),xp=n=>n.__isTeleport,xi=Symbol("_leaveCb"),uo=Symbol("_enterCb");function tv(){const n={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return Cn(()=>{n.isMounted=!0}),th(()=>{n.isUnmounting=!0}),n}const Yn=[Function,Array],yp={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:Yn,onEnter:Yn,onAfterEnter:Yn,onEnterCancelled:Yn,onBeforeLeave:Yn,onLeave:Yn,onAfterLeave:Yn,onLeaveCancelled:Yn,onBeforeAppear:Yn,onAppear:Yn,onAfterAppear:Yn,onAppearCancelled:Yn},Mp=n=>{const e=n.subTree;return e.component?Mp(e.component):e},nv={name:"BaseTransition",props:yp,setup(n,{slots:e}){const t=$p(),i=tv();return()=>{const s=e.default&&wp(e.default(),!0);if(!s||!s.length)return;const r=bp(s),o=yt(n),{mode:a}=o;if(i.isLeaving)return Ol(r);const l=Ih(r);if(!l)return Ol(r);let c=zc(l,o,i,t,h=>c=h);l.type!==_n&&Ho(l,c);let u=t.subTree&&Ih(t.subTree);if(u&&u.type!==_n&&!Gs(u,l)&&Mp(t).type!==_n){let h=zc(u,o,i,t);if(Ho(u,h),a==="out-in"&&l.type!==_n)return i.isLeaving=!0,h.afterLeave=()=>{i.isLeaving=!1,t.job.flags&8||t.update(),delete h.afterLeave,u=void 0},Ol(r);a==="in-out"&&l.type!==_n?h.delayLeave=(f,m,v)=>{const x=Sp(i,u);x[String(u.key)]=u,f[xi]=()=>{m(),f[xi]=void 0,delete c.delayedLeave,u=void 0},c.delayedLeave=()=>{v(),delete c.delayedLeave,u=void 0}}:u=void 0}else u&&(u=void 0);return r}}};function bp(n){let e=n[0];if(n.length>1){for(const t of n)if(t.type!==_n){e=t;break}}return e}const iv=nv;function Sp(n,e){const{leavingVNodes:t}=n;let i=t.get(e.type);return i||(i=Object.create(null),t.set(e.type,i)),i}function zc(n,e,t,i,s){const{appear:r,mode:o,persisted:a=!1,onBeforeEnter:l,onEnter:c,onAfterEnter:u,onEnterCancelled:h,onBeforeLeave:f,onLeave:m,onAfterLeave:v,onLeaveCancelled:x,onBeforeAppear:p,onAppear:d,onAfterAppear:_,onAppearCancelled:S}=e,g=String(n.key),L=Sp(t,n),T=(y,M)=>{y&&hi(y,i,9,M)},E=(y,M)=>{const R=M[1];T(y,M),rt(y)?y.every(I=>I.length<=1)&&R():y.length<=1&&R()},P={mode:o,persisted:a,beforeEnter(y){let M=l;if(!t.isMounted)if(r)M=p||l;else return;y[xi]&&y[xi](!0);const R=L[g];R&&Gs(n,R)&&R.el[xi]&&R.el[xi](),T(M,[y])},enter(y){if(L[g]===n)return;let M=c,R=u,I=h;if(!t.isMounted)if(r)M=d||c,R=_||u,I=S||h;else return;let N=!1;y[uo]=Y=>{N||(N=!0,Y?T(I,[y]):T(R,[y]),P.delayedLeave&&P.delayedLeave(),y[uo]=void 0)};const X=y[uo].bind(null,!1);M?E(M,[y,X]):X()},leave(y,M){const R=String(n.key);if(y[uo]&&y[uo](!0),t.isUnmounting)return M();T(f,[y]);let I=!1;y[xi]=X=>{I||(I=!0,M(),X?T(x,[y]):T(v,[y]),y[xi]=void 0,L[R]===n&&delete L[R])};const N=y[xi].bind(null,!1);L[R]=n,m?E(m,[y,N]):N()},clone(y){const M=zc(y,e,t,i,s);return s&&s(M),M}};return P}function Ol(n){if(wl(n))return n=Es(n),n.children=null,n}function Ih(n){if(!wl(n))return xp(n.type)&&n.children?bp(n.children):n;if(n.component)return n.component.subTree;const{shapeFlag:e,children:t}=n;if(t){if(e&16)return t[0];if(e&32&&ut(t.default))return t.default()}}function Ho(n,e){n.shapeFlag&6&&n.component?(n.transition=e,Ho(n.component.subTree,e)):n.shapeFlag&128?(n.ssContent.transition=e.clone(n.ssContent),n.ssFallback.transition=e.clone(n.ssFallback)):n.transition=e}function wp(n,e=!1,t){let i=[],s=0;for(let r=0;r<n.length;r++){let o=n[r];const a=t==null?o.key:String(t)+String(o.key!=null?o.key:r);o.type===gn?(o.patchFlag&128&&s++,i=i.concat(wp(o.children,e,a))):(e||o.type!==_n)&&i.push(a!=null?Es(o,{key:a}):o)}if(s>1)for(let r=0;r<i.length;r++)i[r].patchFlag=-2;return i}function di(n,e){return ut(n)?Zt({name:n.name},e,{setup:n}):n}function Ep(n){n.ids=[n.ids[0]+n.ids[2]+++"-",0,0]}function Uh(n,e){let t;return!!((t=Object.getOwnPropertyDescriptor(n,e))&&!t.configurable)}const tl=new WeakMap;function Lo(n,e,t,i,s=!1){if(rt(n)){n.forEach((x,p)=>Lo(x,e&&(rt(e)?e[p]:e),t,i,s));return}if(kr(i)&&!s){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&Lo(n,e,t,i.component.subTree);return}const r=i.shapeFlag&4?Cl(i.component):i.el,o=s?null:r,{i:a,r:l}=n,c=e&&e.r,u=a.refs===Pt?a.refs={}:a.refs,h=a.setupState,f=yt(h),m=h===Pt?Hd:x=>Uh(u,x)?!1:wt(f,x),v=(x,p)=>!(p&&Uh(u,p));if(c!=null&&c!==l){if(Fh(e),Wt(c))u[c]=null,m(c)&&(h[c]=null);else if(yn(c)){const x=e;v(c,x.k)&&(c.value=null),x.k&&(u[x.k]=null)}}if(ut(l))Ko(l,a,12,[o,u]);else{const x=Wt(l),p=yn(l);if(x||p){const d=()=>{if(n.f){const _=x?m(l)?h[l]:u[l]:v()||!n.k?l.value:u[n.k];if(s)rt(_)&&Wu(_,r);else if(rt(_))_.includes(r)||_.push(r);else if(x)u[l]=[r],m(l)&&(h[l]=u[l]);else{const S=[r];v(l,n.k)&&(l.value=S),n.k&&(u[n.k]=S)}}else x?(u[l]=o,m(l)&&(h[l]=o)):p&&(v(l,n.k)&&(l.value=o),n.k&&(u[n.k]=o))};if(o){const _=()=>{d(),tl.delete(n)};_.id=-1,tl.set(n,_),Ln(_,t)}else Fh(n),d()}}}function Fh(n){const e=tl.get(n);e&&(e.flags|=8,tl.delete(n))}xl().requestIdleCallback;xl().cancelIdleCallback;const kr=n=>!!n.type.__asyncLoader,wl=n=>n.type.__isKeepAlive;function sv(n,e){Tp(n,"a",e)}function rv(n,e){Tp(n,"da",e)}function Tp(n,e,t=An){const i=n.__wdc||(n.__wdc=()=>{let s=t;for(;s;){if(s.isDeactivated)return;s=s.parent}return n()});if(El(e,i,t),t){let s=t.parent;for(;s&&s.parent;)wl(s.parent.vnode)&&ov(i,e,t,s),s=s.parent}}function ov(n,e,t,i){const s=El(e,n,i,!0);Wn(()=>{Wu(i[e],s)},t)}function El(n,e,t=An,i=!1){if(t){const s=t[n]||(t[n]=[]),r=e.__weh||(e.__weh=(...o)=>{Ki();const a=Zo(t),l=hi(e,t,n,o);return a(),Zi(),l});return i?s.unshift(r):s.push(r),r}}const ns=n=>(e,t=An)=>{(!Wo||n==="sp")&&El(n,(...i)=>e(...i),t)},av=ns("bm"),Cn=ns("m"),lv=ns("bu"),cv=ns("u"),th=ns("bum"),Wn=ns("um"),uv=ns("sp"),hv=ns("rtg"),fv=ns("rtc");function dv(n,e=An){El("ec",n,e)}const pv=Symbol.for("v-ndc");function mv(n,e,t,i){let s;const r=t,o=rt(n);if(o||Wt(n)){const a=o&&Zs(n);let l=!1,c=!1;a&&(l=!Kn(n),c=Ji(n),n=Ml(n)),s=new Array(n.length);for(let u=0,h=n.length;u<h;u++)s[u]=e(l?c?Xr(ui(n[u])):ui(n[u]):n[u],u,void 0,r)}else if(typeof n=="number"){s=new Array(n);for(let a=0;a<n;a++)s[a]=e(a+1,a,void 0,r)}else if(Et(n))if(n[Symbol.iterator])s=Array.from(n,(a,l)=>e(a,l,void 0,r));else{const a=Object.keys(n);s=new Array(a.length);for(let l=0,c=a.length;l<c;l++){const u=a[l];s[l]=e(n[u],u,l,r)}}else s=[];return s}function Hc(n,e,t={},i,s){if(xn.ce||xn.parent&&kr(xn.parent)&&xn.parent.ce){const c=Object.keys(t).length>0;return e!=="default"&&(t.name=e),st(),Gt(gn,null,[kt("slot",t,i)],c?-2:64)}let r=n[e];r&&r._c&&(r._d=!1),st();const o=r&&Ap(r(t)),a=t.key||o&&o.key,l=Gt(gn,{key:(a&&!ci(a)?a:`_${e}`)+(!o&&i?"_fb":"")},o||[],o&&n._===1?64:-2);return r&&r._c&&(r._d=!0),l}function Ap(n){return n.some(e=>Go(e)?!(e.type===_n||e.type===gn&&!Ap(e.children)):!0)?n:null}const Vc=n=>n?qp(n)?Cl(n):Vc(n.parent):null,Io=Zt(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>Vc(n.parent),$root:n=>Vc(n.root),$host:n=>n.ce,$emit:n=>n.emit,$options:n=>Rp(n),$forceUpdate:n=>n.f||(n.f=()=>{eh(n.update)}),$nextTick:n=>n.n||(n.n=Mn.bind(n.proxy)),$watch:n=>Qg.bind(n)}),Bl=(n,e)=>n!==Pt&&!n.__isScriptSetup&&wt(n,e),gv={get({_:n},e){if(e==="__v_skip")return!0;const{ctx:t,setupState:i,data:s,props:r,accessCache:o,type:a,appContext:l}=n;if(e[0]!=="$"){const f=o[e];if(f!==void 0)switch(f){case 1:return i[e];case 2:return s[e];case 4:return t[e];case 3:return r[e]}else{if(Bl(i,e))return o[e]=1,i[e];if(s!==Pt&&wt(s,e))return o[e]=2,s[e];if(wt(r,e))return o[e]=3,r[e];if(t!==Pt&&wt(t,e))return o[e]=4,t[e];Gc&&(o[e]=0)}}const c=Io[e];let u,h;if(c)return e==="$attrs"&&mn(n.attrs,"get",""),c(n);if((u=a.__cssModules)&&(u=u[e]))return u;if(t!==Pt&&wt(t,e))return o[e]=4,t[e];if(h=l.config.globalProperties,wt(h,e))return h[e]},set({_:n},e,t){const{data:i,setupState:s,ctx:r}=n;return Bl(s,e)?(s[e]=t,!0):i!==Pt&&wt(i,e)?(i[e]=t,!0):wt(n.props,e)||e[0]==="$"&&e.slice(1)in n?!1:(r[e]=t,!0)},has({_:{data:n,setupState:e,accessCache:t,ctx:i,appContext:s,props:r,type:o}},a){let l;return!!(t[a]||n!==Pt&&a[0]!=="$"&&wt(n,a)||Bl(e,a)||wt(r,a)||wt(i,a)||wt(Io,a)||wt(s.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(n,e,t){return t.get!=null?n._.accessCache[e]=0:wt(t,"value")&&this.set(n,e,t.value,null),Reflect.defineProperty(n,e,t)}};function Nh(n){return rt(n)?n.reduce((e,t)=>(e[t]=null,e),{}):n}let Gc=!0;function vv(n){const e=Rp(n),t=n.proxy,i=n.ctx;Gc=!1,e.beforeCreate&&Oh(e.beforeCreate,n,"bc");const{data:s,computed:r,methods:o,watch:a,provide:l,inject:c,created:u,beforeMount:h,mounted:f,beforeUpdate:m,updated:v,activated:x,deactivated:p,beforeDestroy:d,beforeUnmount:_,destroyed:S,unmounted:g,render:L,renderTracked:T,renderTriggered:E,errorCaptured:P,serverPrefetch:y,expose:M,inheritAttrs:R,components:I,directives:N,filters:X}=e;if(c&&_v(c,i,null),o)for(const te in o){const z=o[te];ut(z)&&(i[te]=z.bind(t))}if(s){const te=s.call(t,t);Et(te)&&(n.data=Or(te))}if(Gc=!0,r)for(const te in r){const z=r[te],re=ut(z)?z.bind(t,t):ut(z.get)?z.get.bind(t,t):Ti,B=!ut(z)&&ut(z.set)?z.set.bind(t):Ti,J=ct({get:re,set:B});Object.defineProperty(i,te,{enumerable:!0,configurable:!0,get:()=>J.value,set:W=>J.value=W})}if(a)for(const te in a)Cp(a[te],i,t,te);if(l){const te=ut(l)?l.call(t):l;Reflect.ownKeys(te).forEach(z=>{kc(z,te[z])})}u&&Oh(u,n,"c");function q(te,z){rt(z)?z.forEach(re=>te(re.bind(t))):z&&te(z.bind(t))}if(q(av,h),q(Cn,f),q(lv,m),q(cv,v),q(sv,x),q(rv,p),q(dv,P),q(fv,T),q(hv,E),q(th,_),q(Wn,g),q(uv,y),rt(M))if(M.length){const te=n.exposed||(n.exposed={});M.forEach(z=>{Object.defineProperty(te,z,{get:()=>t[z],set:re=>t[z]=re,enumerable:!0})})}else n.exposed||(n.exposed={});L&&n.render===Ti&&(n.render=L),R!=null&&(n.inheritAttrs=R),I&&(n.components=I),N&&(n.directives=N),y&&Ep(n)}function _v(n,e,t=Ti){rt(n)&&(n=Wc(n));for(const i in n){const s=n[i];let r;Et(s)?"default"in s?r=Xi(s.from||i,s.default,!0):r=Xi(s.from||i):r=Xi(s),yn(r)?Object.defineProperty(e,i,{enumerable:!0,configurable:!0,get:()=>r.value,set:o=>r.value=o}):e[i]=r}}function Oh(n,e,t){hi(rt(n)?n.map(i=>i.bind(e.proxy)):n.bind(e.proxy),e,t)}function Cp(n,e,t,i){let s=i.includes(".")?_p(t,i):()=>t[i];if(Wt(n)){const r=e[n];ut(r)&&nt(s,r)}else if(ut(n))nt(s,n.bind(t));else if(Et(n))if(rt(n))n.forEach(r=>Cp(r,e,t,i));else{const r=ut(n.handler)?n.handler.bind(t):e[n.handler];ut(r)&&nt(s,r,n)}}function Rp(n){const e=n.type,{mixins:t,extends:i}=e,{mixins:s,optionsCache:r,config:{optionMergeStrategies:o}}=n.appContext,a=r.get(e);let l;return a?l=a:!s.length&&!t&&!i?l=e:(l={},s.length&&s.forEach(c=>nl(l,c,o,!0)),nl(l,e,o)),Et(e)&&r.set(e,l),l}function nl(n,e,t,i=!1){const{mixins:s,extends:r}=e;r&&nl(n,r,t,!0),s&&s.forEach(o=>nl(n,o,t,!0));for(const o in e)if(!(i&&o==="expose")){const a=xv[o]||t&&t[o];n[o]=a?a(n[o],e[o]):e[o]}return n}const xv={data:Bh,props:kh,emits:kh,methods:To,computed:To,beforeCreate:wn,created:wn,beforeMount:wn,mounted:wn,beforeUpdate:wn,updated:wn,beforeDestroy:wn,beforeUnmount:wn,destroyed:wn,unmounted:wn,activated:wn,deactivated:wn,errorCaptured:wn,serverPrefetch:wn,components:To,directives:To,watch:Mv,provide:Bh,inject:yv};function Bh(n,e){return e?n?function(){return Zt(ut(n)?n.call(this,this):n,ut(e)?e.call(this,this):e)}:e:n}function yv(n,e){return To(Wc(n),Wc(e))}function Wc(n){if(rt(n)){const e={};for(let t=0;t<n.length;t++)e[n[t]]=n[t];return e}return n}function wn(n,e){return n?[...new Set([].concat(n,e))]:e}function To(n,e){return n?Zt(Object.create(null),n,e):e}function kh(n,e){return n?rt(n)&&rt(e)?[...new Set([...n,...e])]:Zt(Object.create(null),Nh(n),Nh(e??{})):e}function Mv(n,e){if(!n)return e;if(!e)return n;const t=Zt(Object.create(null),n);for(const i in e)t[i]=wn(n[i],e[i]);return t}function Pp(){return{app:null,config:{isNativeTag:Hd,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let bv=0;function Sv(n,e){return function(i,s=null){ut(i)||(i=Zt({},i)),s!=null&&!Et(s)&&(s=null);const r=Pp(),o=new WeakSet,a=[];let l=!1;const c=r.app={_uid:bv++,_component:i,_props:s,_container:null,_context:r,_instance:null,version:t0,get config(){return r.config},set config(u){},use(u,...h){return o.has(u)||(u&&ut(u.install)?(o.add(u),u.install(c,...h)):ut(u)&&(o.add(u),u(c,...h))),c},mixin(u){return r.mixins.includes(u)||r.mixins.push(u),c},component(u,h){return h?(r.components[u]=h,c):r.components[u]},directive(u,h){return h?(r.directives[u]=h,c):r.directives[u]},mount(u,h,f){if(!l){const m=c._ceVNode||kt(i,s);return m.appContext=r,f===!0?f="svg":f===!1&&(f=void 0),n(m,u,f),l=!0,c._container=u,u.__vue_app__=c,Cl(m.component)}},onUnmount(u){a.push(u)},unmount(){l&&(hi(a,c._instance,16),n(null,c._container),delete c._container.__vue_app__)},provide(u,h){return r.provides[u]=h,c},runWithContext(u){const h=zr;zr=c;try{return u()}finally{zr=h}}};return c}}let zr=null;const wv=(n,e)=>e==="modelValue"||e==="model-value"?n.modelModifiers:n[`${e}Modifiers`]||n[`${ai(e)}Modifiers`]||n[`${As(e)}Modifiers`];function Ev(n,e,...t){if(n.isUnmounted)return;const i=n.vnode.props||Pt;let s=t;const r=e.startsWith("update:"),o=r&&wv(i,e.slice(7));o&&(o.trim&&(s=t.map(u=>Wt(u)?u.trim():u)),o.number&&(s=t.map(_l)));let a,l=i[a=Ll(e)]||i[a=Ll(ai(e))];!l&&r&&(l=i[a=Ll(As(e))]),l&&hi(l,n,6,s);const c=i[a+"Once"];if(c){if(!n.emitted)n.emitted={};else if(n.emitted[a])return;n.emitted[a]=!0,hi(c,n,6,s)}}const Tv=new WeakMap;function Dp(n,e,t=!1){const i=t?Tv:e.emitsCache,s=i.get(n);if(s!==void 0)return s;const r=n.emits;let o={},a=!1;if(!ut(n)){const l=c=>{const u=Dp(c,e,!0);u&&(a=!0,Zt(o,u))};!t&&e.mixins.length&&e.mixins.forEach(l),n.extends&&l(n.extends),n.mixins&&n.mixins.forEach(l)}return!r&&!a?(Et(n)&&i.set(n,null),null):(rt(r)?r.forEach(l=>o[l]=null):Zt(o,r),Et(n)&&i.set(n,o),o)}function Tl(n,e){return!n||!ml(e)?!1:(e=e.slice(2).replace(/Once$/,""),wt(n,e[0].toLowerCase()+e.slice(1))||wt(n,As(e))||wt(n,e))}function zh(n){const{type:e,vnode:t,proxy:i,withProxy:s,propsOptions:[r],slots:o,attrs:a,emit:l,render:c,renderCache:u,props:h,data:f,setupState:m,ctx:v,inheritAttrs:x}=n,p=el(n);let d,_;try{if(t.shapeFlag&4){const g=s||i,L=g;d=Mi(c.call(L,g,u,h,m,f,v)),_=a}else{const g=e;d=Mi(g.length>1?g(h,{attrs:a,slots:o,emit:l}):g(h,null)),_=e.props?a:Av(a)}}catch(g){Uo.length=0,Sl(g,n,1),d=kt(_n)}let S=d;if(_&&x!==!1){const g=Object.keys(_),{shapeFlag:L}=S;g.length&&L&7&&(r&&g.some(gl)&&(_=Cv(_,r)),S=Es(S,_,!1,!0))}return t.dirs&&(S=Es(S,null,!1,!0),S.dirs=S.dirs?S.dirs.concat(t.dirs):t.dirs),t.transition&&Ho(S,t.transition),d=S,el(p),d}const Av=n=>{let e;for(const t in n)(t==="class"||t==="style"||ml(t))&&((e||(e={}))[t]=n[t]);return e},Cv=(n,e)=>{const t={};for(const i in n)(!gl(i)||!(i.slice(9)in e))&&(t[i]=n[i]);return t};function Rv(n,e,t){const{props:i,children:s,component:r}=n,{props:o,children:a,patchFlag:l}=e,c=r.emitsOptions;if(e.dirs||e.transition)return!0;if(t&&l>=0){if(l&1024)return!0;if(l&16)return i?Hh(i,o,c):!!o;if(l&8){const u=e.dynamicProps;for(let h=0;h<u.length;h++){const f=u[h];if(Lp(o,i,f)&&!Tl(c,f))return!0}}}else return(s||a)&&(!a||!a.$stable)?!0:i===o?!1:i?o?Hh(i,o,c):!0:!!o;return!1}function Hh(n,e,t){const i=Object.keys(e);if(i.length!==Object.keys(n).length)return!0;for(let s=0;s<i.length;s++){const r=i[s];if(Lp(e,n,r)&&!Tl(t,r))return!0}return!1}function Lp(n,e,t){const i=n[t],s=e[t];return t==="style"&&Et(i)&&Et(s)?!io(i,s):i!==s}function Pv({vnode:n,parent:e,suspense:t},i){for(;e;){const s=e.subTree;if(s.suspense&&s.suspense.activeBranch===n&&(s.suspense.vnode.el=s.el=i,n=s),s===n)(n=e.vnode).el=i,e=e.parent;else break}t&&t.activeBranch===n&&(t.vnode.el=i)}const Ip={},Up=()=>Object.create(Ip),Fp=n=>Object.getPrototypeOf(n)===Ip;function Dv(n,e,t,i=!1){const s={},r=Up();n.propsDefaults=Object.create(null),Np(n,e,s,r);for(const o in n.propsOptions[0])o in s||(s[o]=void 0);t?n.props=i?s:bl(s):n.type.props?n.props=s:n.props=r,n.attrs=r}function Lv(n,e,t,i){const{props:s,attrs:r,vnode:{patchFlag:o}}=n,a=yt(s),[l]=n.propsOptions;let c=!1;if((i||o>0)&&!(o&16)){if(o&8){const u=n.vnode.dynamicProps;for(let h=0;h<u.length;h++){let f=u[h];if(Tl(n.emitsOptions,f))continue;const m=e[f];if(l)if(wt(r,f))m!==r[f]&&(r[f]=m,c=!0);else{const v=ai(f);s[v]=Xc(l,a,v,m,n,!1)}else m!==r[f]&&(r[f]=m,c=!0)}}}else{Np(n,e,s,r)&&(c=!0);let u;for(const h in a)(!e||!wt(e,h)&&((u=As(h))===h||!wt(e,u)))&&(l?t&&(t[h]!==void 0||t[u]!==void 0)&&(s[h]=Xc(l,a,h,void 0,n,!0)):delete s[h]);if(r!==a)for(const h in r)(!e||!wt(e,h))&&(delete r[h],c=!0)}c&&Vi(n.attrs,"set","")}function Np(n,e,t,i){const[s,r]=n.propsOptions;let o=!1,a;if(e)for(let l in e){if(Ro(l))continue;const c=e[l];let u;s&&wt(s,u=ai(l))?!r||!r.includes(u)?t[u]=c:(a||(a={}))[u]=c:Tl(n.emitsOptions,l)||(!(l in i)||c!==i[l])&&(i[l]=c,o=!0)}if(r){const l=yt(t),c=a||Pt;for(let u=0;u<r.length;u++){const h=r[u];t[h]=Xc(s,l,h,c[h],n,!wt(c,h))}}return o}function Xc(n,e,t,i,s,r){const o=n[t];if(o!=null){const a=wt(o,"default");if(a&&i===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&ut(l)){const{propsDefaults:c}=s;if(t in c)i=c[t];else{const u=Zo(s);i=c[t]=l.call(null,e),u()}}else i=l;s.ce&&s.ce._setProp(t,i)}o[0]&&(r&&!a?i=!1:o[1]&&(i===""||i===As(t))&&(i=!0))}return i}const Iv=new WeakMap;function Op(n,e,t=!1){const i=t?Iv:e.propsCache,s=i.get(n);if(s)return s;const r=n.props,o={},a=[];let l=!1;if(!ut(n)){const u=h=>{l=!0;const[f,m]=Op(h,e,!0);Zt(o,f),m&&a.push(...m)};!t&&e.mixins.length&&e.mixins.forEach(u),n.extends&&u(n.extends),n.mixins&&n.mixins.forEach(u)}if(!r&&!l)return Et(n)&&i.set(n,Fr),Fr;if(rt(r))for(let u=0;u<r.length;u++){const h=ai(r[u]);Vh(h)&&(o[h]=Pt)}else if(r)for(const u in r){const h=ai(u);if(Vh(h)){const f=r[u],m=o[h]=rt(f)||ut(f)?{type:f}:Zt({},f),v=m.type;let x=!1,p=!0;if(rt(v))for(let d=0;d<v.length;++d){const _=v[d],S=ut(_)&&_.name;if(S==="Boolean"){x=!0;break}else S==="String"&&(p=!1)}else x=ut(v)&&v.name==="Boolean";m[0]=x,m[1]=p,(x||wt(m,"default"))&&a.push(h)}}const c=[o,a];return Et(n)&&i.set(n,c),c}function Vh(n){return n[0]!=="$"&&!Ro(n)}const nh=n=>n==="_"||n==="_ctx"||n==="$stable",ih=n=>rt(n)?n.map(Mi):[Mi(n)],Uv=(n,e,t)=>{if(e._n)return e;const i=Vs((...s)=>ih(e(...s)),t);return i._c=!1,i},Bp=(n,e,t)=>{const i=n._ctx;for(const s in n){if(nh(s))continue;const r=n[s];if(ut(r))e[s]=Uv(s,r,i);else if(r!=null){const o=ih(r);e[s]=()=>o}}},kp=(n,e)=>{const t=ih(e);n.slots.default=()=>t},zp=(n,e,t)=>{for(const i in e)(t||!nh(i))&&(n[i]=e[i])},Fv=(n,e,t)=>{const i=n.slots=Up();if(n.vnode.shapeFlag&32){const s=e._;s?(zp(i,e,t),t&&Yd(i,"_",s,!0)):Bp(e,i)}else e&&kp(n,e)},Nv=(n,e,t)=>{const{vnode:i,slots:s}=n;let r=!0,o=Pt;if(i.shapeFlag&32){const a=e._;a?t&&a===1?r=!1:zp(s,e,t):(r=!e.$stable,Bp(e,s)),o=e}else e&&(kp(n,e),o={default:1});if(r)for(const a in s)!nh(a)&&o[a]==null&&delete s[a]},Ln=Hv;function Ov(n){return Bv(n)}function Bv(n,e){const t=xl();t.__VUE__=!0;const{insert:i,remove:s,patchProp:r,createElement:o,createText:a,createComment:l,setText:c,setElementText:u,parentNode:h,nextSibling:f,setScopeId:m=Ti,insertStaticContent:v}=n,x=(D,F,C,ge=null,oe=null,le=null,pe=void 0,ve=null,he=!!F.dynamicChildren)=>{if(D===F)return;D&&!Gs(D,F)&&(ge=_e(D),W(D,oe,le,!0),D=null),F.patchFlag===-2&&(he=!1,F.dynamicChildren=null);const{type:w,ref:b,shapeFlag:U}=F;switch(w){case Al:p(D,F,C,ge);break;case _n:d(D,F,C,ge);break;case zl:D==null&&_(F,C,ge,pe);break;case gn:I(D,F,C,ge,oe,le,pe,ve,he);break;default:U&1?L(D,F,C,ge,oe,le,pe,ve,he):U&6?N(D,F,C,ge,oe,le,pe,ve,he):(U&64||U&128)&&w.process(D,F,C,ge,oe,le,pe,ve,he,$e)}b!=null&&oe?Lo(b,D&&D.ref,le,F||D,!F):b==null&&D&&D.ref!=null&&Lo(D.ref,null,le,D,!0)},p=(D,F,C,ge)=>{if(D==null)i(F.el=a(F.children),C,ge);else{const oe=F.el=D.el;F.children!==D.children&&c(oe,F.children)}},d=(D,F,C,ge)=>{D==null?i(F.el=l(F.children||""),C,ge):F.el=D.el},_=(D,F,C,ge)=>{[D.el,D.anchor]=v(D.children,F,C,ge,D.el,D.anchor)},S=({el:D,anchor:F},C,ge)=>{let oe;for(;D&&D!==F;)oe=f(D),i(D,C,ge),D=oe;i(F,C,ge)},g=({el:D,anchor:F})=>{let C;for(;D&&D!==F;)C=f(D),s(D),D=C;s(F)},L=(D,F,C,ge,oe,le,pe,ve,he)=>{if(F.type==="svg"?pe="svg":F.type==="math"&&(pe="mathml"),D==null)T(F,C,ge,oe,le,pe,ve,he);else{const w=D.el&&D.el._isVueCE?D.el:null;try{w&&w._beginPatch(),y(D,F,oe,le,pe,ve,he)}finally{w&&w._endPatch()}}},T=(D,F,C,ge,oe,le,pe,ve)=>{let he,w;const{props:b,shapeFlag:U,transition:V,dirs:ee}=D;if(he=D.el=o(D.type,le,b&&b.is,b),U&8?u(he,D.children):U&16&&P(D.children,he,null,ge,oe,kl(D,le),pe,ve),ee&&Ps(D,null,ge,"created"),E(he,D,D.scopeId,pe,ge),b){for(const Pe in b)Pe!=="value"&&!Ro(Pe)&&r(he,Pe,null,b[Pe],le,ge);"value"in b&&r(he,"value",null,b.value,le),(w=b.onVnodeBeforeMount)&&gi(w,ge,D)}ee&&Ps(D,null,ge,"beforeMount");const se=kv(oe,V);se&&V.beforeEnter(he),i(he,F,C),((w=b&&b.onVnodeMounted)||se||ee)&&Ln(()=>{try{w&&gi(w,ge,D),se&&V.enter(he),ee&&Ps(D,null,ge,"mounted")}finally{}},oe)},E=(D,F,C,ge,oe)=>{if(C&&m(D,C),ge)for(let le=0;le<ge.length;le++)m(D,ge[le]);if(oe){let le=oe.subTree;if(F===le||Wp(le.type)&&(le.ssContent===F||le.ssFallback===F)){const pe=oe.vnode;E(D,pe,pe.scopeId,pe.slotScopeIds,oe.parent)}}},P=(D,F,C,ge,oe,le,pe,ve,he=0)=>{for(let w=he;w<D.length;w++){const b=D[w]=ve?Hi(D[w]):Mi(D[w]);x(null,b,F,C,ge,oe,le,pe,ve)}},y=(D,F,C,ge,oe,le,pe)=>{const ve=F.el=D.el;let{patchFlag:he,dynamicChildren:w,dirs:b}=F;he|=D.patchFlag&16;const U=D.props||Pt,V=F.props||Pt;let ee;if(C&&Ds(C,!1),(ee=V.onVnodeBeforeUpdate)&&gi(ee,C,F,D),b&&Ps(F,D,C,"beforeUpdate"),C&&Ds(C,!0),(U.innerHTML&&V.innerHTML==null||U.textContent&&V.textContent==null)&&u(ve,""),w?M(D.dynamicChildren,w,ve,C,ge,kl(F,oe),le):pe||z(D,F,ve,null,C,ge,kl(F,oe),le,!1),he>0){if(he&16)R(ve,U,V,C,oe);else if(he&2&&U.class!==V.class&&r(ve,"class",null,V.class,oe),he&4&&r(ve,"style",U.style,V.style,oe),he&8){const se=F.dynamicProps;for(let Pe=0;Pe<se.length;Pe++){const Ee=se[Pe],Ie=U[Ee],je=V[Ee];(je!==Ie||Ee==="value")&&r(ve,Ee,Ie,je,oe,C)}}he&1&&D.children!==F.children&&u(ve,F.children)}else!pe&&w==null&&R(ve,U,V,C,oe);((ee=V.onVnodeUpdated)||b)&&Ln(()=>{ee&&gi(ee,C,F,D),b&&Ps(F,D,C,"updated")},ge)},M=(D,F,C,ge,oe,le,pe)=>{for(let ve=0;ve<F.length;ve++){const he=D[ve],w=F[ve],b=he.el&&(he.type===gn||!Gs(he,w)||he.shapeFlag&198)?h(he.el):C;x(he,w,b,null,ge,oe,le,pe,!0)}},R=(D,F,C,ge,oe)=>{if(F!==C){if(F!==Pt)for(const le in F)!Ro(le)&&!(le in C)&&r(D,le,F[le],null,oe,ge);for(const le in C){if(Ro(le))continue;const pe=C[le],ve=F[le];pe!==ve&&le!=="value"&&r(D,le,ve,pe,oe,ge)}"value"in C&&r(D,"value",F.value,C.value,oe)}},I=(D,F,C,ge,oe,le,pe,ve,he)=>{const w=F.el=D?D.el:a(""),b=F.anchor=D?D.anchor:a("");let{patchFlag:U,dynamicChildren:V,slotScopeIds:ee}=F;ee&&(ve=ve?ve.concat(ee):ee),D==null?(i(w,C,ge),i(b,C,ge),P(F.children||[],C,b,oe,le,pe,ve,he)):U>0&&U&64&&V&&D.dynamicChildren&&D.dynamicChildren.length===V.length?(M(D.dynamicChildren,V,C,oe,le,pe,ve),(F.key!=null||oe&&F===oe.subTree)&&Hp(D,F,!0)):z(D,F,C,b,oe,le,pe,ve,he)},N=(D,F,C,ge,oe,le,pe,ve,he)=>{F.slotScopeIds=ve,D==null?F.shapeFlag&512?oe.ctx.activate(F,C,ge,pe,he):X(F,C,ge,oe,le,pe,he):Y(D,F,he)},X=(D,F,C,ge,oe,le,pe)=>{const ve=D.component=qv(D,ge,oe);if(wl(D)&&(ve.ctx.renderer=$e),jv(ve,!1,pe),ve.asyncDep){if(oe&&oe.registerDep(ve,q,pe),!D.el){const he=ve.subTree=kt(_n);d(null,he,F,C),D.placeholder=he.el}}else q(ve,D,F,C,oe,le,pe)},Y=(D,F,C)=>{const ge=F.component=D.component;if(Rv(D,F,C))if(ge.asyncDep&&!ge.asyncResolved){te(ge,F,C);return}else ge.next=F,ge.update();else F.el=D.el,ge.vnode=F},q=(D,F,C,ge,oe,le,pe)=>{const ve=()=>{if(D.isMounted){let{next:U,bu:V,u:ee,parent:se,vnode:Pe}=D;{const Ne=Vp(D);if(Ne){U&&(U.el=Pe.el,te(D,U,pe)),Ne.asyncDep.then(()=>{Ln(()=>{D.isUnmounted||w()},oe)});return}}let Ee=U,Ie;Ds(D,!1),U?(U.el=Pe.el,te(D,U,pe)):U=Pe,V&&Ha(V),(Ie=U.props&&U.props.onVnodeBeforeUpdate)&&gi(Ie,se,U,Pe),Ds(D,!0);const je=zh(D),Te=D.subTree;D.subTree=je,x(Te,je,h(Te.el),_e(Te),D,oe,le),U.el=je.el,Ee===null&&Pv(D,je.el),ee&&Ln(ee,oe),(Ie=U.props&&U.props.onVnodeUpdated)&&Ln(()=>gi(Ie,se,U,Pe),oe)}else{let U;const{el:V,props:ee}=F,{bm:se,m:Pe,parent:Ee,root:Ie,type:je}=D,Te=kr(F);Ds(D,!1),se&&Ha(se),!Te&&(U=ee&&ee.onVnodeBeforeMount)&&gi(U,Ee,F),Ds(D,!0);{Ie.ce&&Ie.ce._hasShadowRoot()&&Ie.ce._injectChildStyle(je,D.parent?D.parent.type:void 0);const Ne=D.subTree=zh(D);x(null,Ne,C,ge,D,oe,le),F.el=Ne.el}if(Pe&&Ln(Pe,oe),!Te&&(U=ee&&ee.onVnodeMounted)){const Ne=F;Ln(()=>gi(U,Ee,Ne),oe)}(F.shapeFlag&256||Ee&&kr(Ee.vnode)&&Ee.vnode.shapeFlag&256)&&D.a&&Ln(D.a,oe),D.isMounted=!0,F=C=ge=null}};D.scope.on();const he=D.effect=new Zd(ve);D.scope.off();const w=D.update=he.run.bind(he),b=D.job=he.runIfDirty.bind(he);b.i=D,b.id=D.uid,he.scheduler=()=>eh(b),Ds(D,!0),w()},te=(D,F,C)=>{F.component=D;const ge=D.vnode.props;D.vnode=F,D.next=null,Lv(D,F.props,ge,C),Nv(D,F.children,C),Ki(),Lh(D),Zi()},z=(D,F,C,ge,oe,le,pe,ve,he=!1)=>{const w=D&&D.children,b=D?D.shapeFlag:0,U=F.children,{patchFlag:V,shapeFlag:ee}=F;if(V>0){if(V&128){B(w,U,C,ge,oe,le,pe,ve,he);return}else if(V&256){re(w,U,C,ge,oe,le,pe,ve,he);return}}ee&8?(b&16&&ye(w,oe,le),U!==w&&u(C,U)):b&16?ee&16?B(w,U,C,ge,oe,le,pe,ve,he):ye(w,oe,le,!0):(b&8&&u(C,""),ee&16&&P(U,C,ge,oe,le,pe,ve,he))},re=(D,F,C,ge,oe,le,pe,ve,he)=>{D=D||Fr,F=F||Fr;const w=D.length,b=F.length,U=Math.min(w,b);let V;for(V=0;V<U;V++){const ee=F[V]=he?Hi(F[V]):Mi(F[V]);x(D[V],ee,C,null,oe,le,pe,ve,he)}w>b?ye(D,oe,le,!0,!1,U):P(F,C,ge,oe,le,pe,ve,he,U)},B=(D,F,C,ge,oe,le,pe,ve,he)=>{let w=0;const b=F.length;let U=D.length-1,V=b-1;for(;w<=U&&w<=V;){const ee=D[w],se=F[w]=he?Hi(F[w]):Mi(F[w]);if(Gs(ee,se))x(ee,se,C,null,oe,le,pe,ve,he);else break;w++}for(;w<=U&&w<=V;){const ee=D[U],se=F[V]=he?Hi(F[V]):Mi(F[V]);if(Gs(ee,se))x(ee,se,C,null,oe,le,pe,ve,he);else break;U--,V--}if(w>U){if(w<=V){const ee=V+1,se=ee<b?F[ee].el:ge;for(;w<=V;)x(null,F[w]=he?Hi(F[w]):Mi(F[w]),C,se,oe,le,pe,ve,he),w++}}else if(w>V)for(;w<=U;)W(D[w],oe,le,!0),w++;else{const ee=w,se=w,Pe=new Map;for(w=se;w<=V;w++){const K=F[w]=he?Hi(F[w]):Mi(F[w]);K.key!=null&&Pe.set(K.key,w)}let Ee,Ie=0;const je=V-se+1;let Te=!1,Ne=0;const k=new Array(je);for(w=0;w<je;w++)k[w]=0;for(w=ee;w<=U;w++){const K=D[w];if(Ie>=je){W(K,oe,le,!0);continue}let De;if(K.key!=null)De=Pe.get(K.key);else for(Ee=se;Ee<=V;Ee++)if(k[Ee-se]===0&&Gs(K,F[Ee])){De=Ee;break}De===void 0?W(K,oe,le,!0):(k[De-se]=w+1,De>=Ne?Ne=De:Te=!0,x(K,F[De],C,null,oe,le,pe,ve,he),Ie++)}const G=Te?zv(k):Fr;for(Ee=G.length-1,w=je-1;w>=0;w--){const K=se+w,De=F[K],Be=F[K+1],qe=K+1<b?Be.el||Gp(Be):ge;k[w]===0?x(null,De,C,qe,oe,le,pe,ve,he):Te&&(Ee<0||w!==G[Ee]?J(De,C,qe,2):Ee--)}}},J=(D,F,C,ge,oe=null)=>{const{el:le,type:pe,transition:ve,children:he,shapeFlag:w}=D;if(w&6){J(D.component.subTree,F,C,ge);return}if(w&128){D.suspense.move(F,C,ge);return}if(w&64){pe.move(D,F,C,$e);return}if(pe===gn){i(le,F,C);for(let U=0;U<he.length;U++)J(he[U],F,C,ge);i(D.anchor,F,C);return}if(pe===zl){S(D,F,C);return}if(ge!==2&&w&1&&ve)if(ge===0)ve.beforeEnter(le),i(le,F,C),Ln(()=>ve.enter(le),oe);else{const{leave:U,delayLeave:V,afterLeave:ee}=ve,se=()=>{D.ctx.isUnmounted?s(le):i(le,F,C)},Pe=()=>{le._isLeaving&&le[xi](!0),U(le,()=>{se(),ee&&ee()})};V?V(le,se,Pe):Pe()}else i(le,F,C)},W=(D,F,C,ge=!1,oe=!1)=>{const{type:le,props:pe,ref:ve,children:he,dynamicChildren:w,shapeFlag:b,patchFlag:U,dirs:V,cacheIndex:ee,memo:se}=D;if(U===-2&&(oe=!1),ve!=null&&(Ki(),Lo(ve,null,C,D,!0),Zi()),ee!=null&&(F.renderCache[ee]=void 0),b&256){F.ctx.deactivate(D);return}const Pe=b&1&&V,Ee=!kr(D);let Ie;if(Ee&&(Ie=pe&&pe.onVnodeBeforeUnmount)&&gi(Ie,F,D),b&6)me(D.component,C,ge);else{if(b&128){D.suspense.unmount(C,ge);return}Pe&&Ps(D,null,F,"beforeUnmount"),b&64?D.type.remove(D,F,C,$e,ge):w&&!w.hasOnce&&(le!==gn||U>0&&U&64)?ye(w,F,C,!1,!0):(le===gn&&U&384||!oe&&b&16)&&ye(he,F,C),ge&&de(D)}const je=se!=null&&ee==null;(Ee&&(Ie=pe&&pe.onVnodeUnmounted)||Pe||je)&&Ln(()=>{Ie&&gi(Ie,F,D),Pe&&Ps(D,null,F,"unmounted"),je&&(D.el=null)},C)},de=D=>{const{type:F,el:C,anchor:ge,transition:oe}=D;if(F===gn){ne(C,ge);return}if(F===zl){g(D);return}const le=()=>{s(C),oe&&!oe.persisted&&oe.afterLeave&&oe.afterLeave()};if(D.shapeFlag&1&&oe&&!oe.persisted){const{leave:pe,delayLeave:ve}=oe,he=()=>pe(C,le);ve?ve(D.el,le,he):he()}else le()},ne=(D,F)=>{let C;for(;D!==F;)C=f(D),s(D),D=C;s(F)},me=(D,F,C)=>{const{bum:ge,scope:oe,job:le,subTree:pe,um:ve,m:he,a:w}=D;Gh(he),Gh(w),ge&&Ha(ge),oe.stop(),le&&(le.flags|=8,W(pe,D,F,C)),ve&&Ln(ve,F),Ln(()=>{D.isUnmounted=!0},F)},ye=(D,F,C,ge=!1,oe=!1,le=0)=>{for(let pe=le;pe<D.length;pe++)W(D[pe],F,C,ge,oe)},_e=D=>{if(D.shapeFlag&6)return _e(D.component.subTree);if(D.shapeFlag&128)return D.suspense.next();const F=f(D.anchor||D.el),C=F&&F[ev];return C?f(C):F};let Ge=!1;const Ye=(D,F,C)=>{let ge;D==null?F._vnode&&(W(F._vnode,null,null,!0),ge=F._vnode.component):x(F._vnode||null,D,F,null,null,null,C),F._vnode=D,Ge||(Ge=!0,Lh(ge),pp(),Ge=!1)},$e={p:x,um:W,m:J,r:de,mt:X,mc:P,pc:z,pbc:M,n:_e,o:n};return{render:Ye,hydrate:void 0,createApp:Sv(Ye)}}function kl({type:n,props:e},t){return t==="svg"&&n==="foreignObject"||t==="mathml"&&n==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:t}function Ds({effect:n,job:e},t){t?(n.flags|=32,e.flags|=4):(n.flags&=-33,e.flags&=-5)}function kv(n,e){return(!n||n&&!n.pendingBranch)&&e&&!e.persisted}function Hp(n,e,t=!1){const i=n.children,s=e.children;if(rt(i)&&rt(s))for(let r=0;r<i.length;r++){const o=i[r];let a=s[r];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=s[r]=Hi(s[r]),a.el=o.el),!t&&a.patchFlag!==-2&&Hp(o,a)),a.type===Al&&(a.patchFlag===-1&&(a=s[r]=Hi(a)),a.el=o.el),a.type===_n&&!a.el&&(a.el=o.el)}}function zv(n){const e=n.slice(),t=[0];let i,s,r,o,a;const l=n.length;for(i=0;i<l;i++){const c=n[i];if(c!==0){if(s=t[t.length-1],n[s]<c){e[i]=s,t.push(i);continue}for(r=0,o=t.length-1;r<o;)a=r+o>>1,n[t[a]]<c?r=a+1:o=a;c<n[t[r]]&&(r>0&&(e[i]=t[r-1]),t[r]=i)}}for(r=t.length,o=t[r-1];r-- >0;)t[r]=o,o=e[o];return t}function Vp(n){const e=n.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:Vp(e)}function Gh(n){if(n)for(let e=0;e<n.length;e++)n[e].flags|=8}function Gp(n){if(n.placeholder)return n.placeholder;const e=n.component;return e?Gp(e.subTree):null}const Wp=n=>n.__isSuspense;function Hv(n,e){e&&e.pendingBranch?rt(n)?e.effects.push(...n):e.effects.push(n):Kg(n)}const gn=Symbol.for("v-fgt"),Al=Symbol.for("v-txt"),_n=Symbol.for("v-cmt"),zl=Symbol.for("v-stc"),Uo=[];let Vn=null;function st(n=!1){Uo.push(Vn=n?null:[])}function Vv(){Uo.pop(),Vn=Uo[Uo.length-1]||null}let Vo=1;function il(n,e=!1){Vo+=n,n<0&&Vn&&e&&(Vn.hasOnce=!0)}function Xp(n){return n.dynamicChildren=Vo>0?Vn||Fr:null,Vv(),Vo>0&&Vn&&Vn.push(n),n}function Mt(n,e,t,i,s,r){return Xp(Oe(n,e,t,i,s,r,!0))}function Gt(n,e,t,i,s){return Xp(kt(n,e,t,i,s,!0))}function Go(n){return n?n.__v_isVNode===!0:!1}function Gs(n,e){return n.type===e.type&&n.key===e.key}const Yp=({key:n})=>n??null,Va=({ref:n,ref_key:e,ref_for:t})=>(typeof n=="number"&&(n=""+n),n!=null?Wt(n)||yn(n)||ut(n)?{i:xn,r:n,k:e,f:!!t}:n:null);function Oe(n,e=null,t=null,i=0,s=null,r=n===gn?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:n,props:e,key:e&&Yp(e),ref:e&&Va(e),scopeId:gp,slotScopeIds:null,children:t,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:i,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:xn};return a?(sh(l,t),r&128&&n.normalize(l)):t&&(l.shapeFlag|=Wt(t)?8:16),Vo>0&&!o&&Vn&&(l.patchFlag>0||r&6)&&l.patchFlag!==32&&Vn.push(l),l}const kt=Gv;function Gv(n,e=null,t=null,i=0,s=null,r=!1){if((!n||n===pv)&&(n=_n),Go(n)){const a=Es(n,e,!0);return t&&sh(a,t),Vo>0&&!r&&Vn&&(a.shapeFlag&6?Vn[Vn.indexOf(n)]=a:Vn.push(a)),a.patchFlag=-2,a}if(Qv(n)&&(n=n.__vccOpts),e){e=Wv(e);let{class:a,style:l}=e;a&&!Wt(a)&&(e.class=Kt(a)),Et(l)&&(Qu(l)&&!rt(l)&&(l=Zt({},l)),e.style=Hn(l))}const o=Wt(n)?1:Wp(n)?128:xp(n)?64:Et(n)?4:ut(n)?2:0;return Oe(n,e,t,i,s,o,r,!0)}function Wv(n){return n?Qu(n)||Fp(n)?Zt({},n):n:null}function Es(n,e,t=!1,i=!1){const{props:s,ref:r,patchFlag:o,children:a,transition:l}=n,c=e?Xv(s||{},e):s,u={__v_isVNode:!0,__v_skip:!0,type:n.type,props:c,key:c&&Yp(c),ref:e&&e.ref?t&&r?rt(r)?r.concat(Va(e)):[r,Va(e)]:Va(e):r,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:a,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:e&&n.type!==gn?o===-1?16:o|16:o,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:l,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&Es(n.ssContent),ssFallback:n.ssFallback&&Es(n.ssFallback),placeholder:n.placeholder,el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce};return l&&i&&Ho(u,l.clone(u)),u}function pn(n=" ",e=0){return kt(Al,null,n,e)}function nn(n="",e=!1){return e?(st(),Gt(_n,null,n)):kt(_n,null,n)}function Mi(n){return n==null||typeof n=="boolean"?kt(_n):rt(n)?kt(gn,null,n.slice()):Go(n)?Hi(n):kt(Al,null,String(n))}function Hi(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:Es(n)}function sh(n,e){let t=0;const{shapeFlag:i}=n;if(e==null)e=null;else if(rt(e))t=16;else if(typeof e=="object")if(i&65){const s=e.default;s&&(s._c&&(s._d=!1),sh(n,s()),s._c&&(s._d=!0));return}else{t=32;const s=e._;!s&&!Fp(e)?e._ctx=xn:s===3&&xn&&(xn.slots._===1?e._=1:(e._=2,n.patchFlag|=1024))}else ut(e)?(e={default:e,_ctx:xn},t=32):(e=String(e),i&64?(t=16,e=[pn(e)]):t=8);n.children=e,n.shapeFlag|=t}function Xv(...n){const e={};for(let t=0;t<n.length;t++){const i=n[t];for(const s in i)if(s==="class")e.class!==i.class&&(e.class=Kt([e.class,i.class]));else if(s==="style")e.style=Hn([e.style,i.style]);else if(ml(s)){const r=e[s],o=i[s];o&&r!==o&&!(rt(r)&&r.includes(o))?e[s]=r?[].concat(r,o):o:o==null&&r==null&&!gl(s)&&(e[s]=o)}else s!==""&&(e[s]=i[s])}return e}function gi(n,e,t,i=null){hi(n,e,7,[t,i])}const Yv=Pp();let $v=0;function qv(n,e,t){const i=n.type,s=(e?e.appContext:n.appContext)||Yv,r={uid:$v++,vnode:n,type:i,parent:e,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Kd(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(s.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Op(i,s),emitsOptions:Dp(i,s),emit:null,emitted:null,propsDefaults:Pt,inheritAttrs:i.inheritAttrs,ctx:Pt,data:Pt,props:Pt,attrs:Pt,slots:Pt,refs:Pt,setupState:Pt,setupContext:null,suspense:t,suspenseId:t?t.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=e?e.root:r,r.emit=Ev.bind(null,r),n.ce&&n.ce(r),r}let An=null;const $p=()=>An||xn;let sl,Yc;{const n=xl(),e=(t,i)=>{let s;return(s=n[t])||(s=n[t]=[]),s.push(i),r=>{s.length>1?s.forEach(o=>o(r)):s[0](r)}};sl=e("__VUE_INSTANCE_SETTERS__",t=>An=t),Yc=e("__VUE_SSR_SETTERS__",t=>Wo=t)}const Zo=n=>{const e=An;return sl(n),n.scope.on(),()=>{n.scope.off(),sl(e)}},Wh=()=>{An&&An.scope.off(),sl(null)};function qp(n){return n.vnode.shapeFlag&4}let Wo=!1;function jv(n,e=!1,t=!1){e&&Yc(e);const{props:i,children:s}=n.vnode,r=qp(n);Dv(n,i,r,e),Fv(n,s,t||e);const o=r?Kv(n,e):void 0;return e&&Yc(!1),o}function Kv(n,e){const t=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,gv);const{setup:i}=t;if(i){Ki();const s=n.setupContext=i.length>1?Jv(n):null,r=Zo(n),o=Ko(i,n,0,[n.props,s]),a=Vd(o);if(Zi(),r(),(a||n.sp)&&!kr(n)&&Ep(n),a){if(o.then(Wh,Wh),e)return o.then(l=>{Xh(n,l)}).catch(l=>{Sl(l,n,0)});n.asyncDep=o}else Xh(n,o)}else jp(n)}function Xh(n,e,t){ut(e)?n.type.__ssrInlineRender?n.ssrRender=e:n.render=e:Et(e)&&(n.setupState=hp(e)),jp(n)}function jp(n,e,t){const i=n.type;n.render||(n.render=i.render||Ti);{const s=Zo(n);Ki();try{vv(n)}finally{Zi(),s()}}}const Zv={get(n,e){return mn(n,"get",""),n[e]}};function Jv(n){const e=t=>{n.exposed=t||{}};return{attrs:new Proxy(n.attrs,Zv),slots:n.slots,emit:n.emit,expose:e}}function Cl(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy(hp(zg(n.exposed)),{get(e,t){if(t in e)return e[t];if(t in Io)return Io[t](n)},has(e,t){return t in e||t in Io}})):n.proxy}function Qv(n){return ut(n)&&"__vccOpts"in n}const ct=(n,e)=>Xg(n,e,Wo);function e0(n,e,t){try{il(-1);const i=arguments.length;return i===2?Et(e)&&!rt(e)?Go(e)?kt(n,null,[e]):kt(n,e):kt(n,null,e):(i>3?t=Array.prototype.slice.call(arguments,2):i===3&&Go(t)&&(t=[t]),kt(n,e,t))}finally{il(1)}}const t0="3.5.32";/**
* @vue/runtime-dom v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let $c;const Yh=typeof window<"u"&&window.trustedTypes;if(Yh)try{$c=Yh.createPolicy("vue",{createHTML:n=>n})}catch{}const Kp=$c?n=>$c.createHTML(n):n=>n,n0="http://www.w3.org/2000/svg",i0="http://www.w3.org/1998/Math/MathML",zi=typeof document<"u"?document:null,$h=zi&&zi.createElement("template"),s0={insert:(n,e,t)=>{e.insertBefore(n,t||null)},remove:n=>{const e=n.parentNode;e&&e.removeChild(n)},createElement:(n,e,t,i)=>{const s=e==="svg"?zi.createElementNS(n0,n):e==="mathml"?zi.createElementNS(i0,n):t?zi.createElement(n,{is:t}):zi.createElement(n);return n==="select"&&i&&i.multiple!=null&&s.setAttribute("multiple",i.multiple),s},createText:n=>zi.createTextNode(n),createComment:n=>zi.createComment(n),setText:(n,e)=>{n.nodeValue=e},setElementText:(n,e)=>{n.textContent=e},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>zi.querySelector(n),setScopeId(n,e){n.setAttribute(e,"")},insertStaticContent(n,e,t,i,s,r){const o=t?t.previousSibling:e.lastChild;if(s&&(s===r||s.nextSibling))for(;e.insertBefore(s.cloneNode(!0),t),!(s===r||!(s=s.nextSibling)););else{$h.innerHTML=Kp(i==="svg"?`<svg>${n}</svg>`:i==="mathml"?`<math>${n}</math>`:n);const a=$h.content;if(i==="svg"||i==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}e.insertBefore(a,t)}return[o?o.nextSibling:e.firstChild,t?t.previousSibling:e.lastChild]}},os="transition",ho="animation",Xo=Symbol("_vtc"),Zp={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},r0=Zt({},yp,Zp),o0=n=>(n.displayName="Transition",n.props=r0,n),a0=o0((n,{slots:e})=>e0(iv,l0(n),e)),Ls=(n,e=[])=>{rt(n)?n.forEach(t=>t(...e)):n&&n(...e)},qh=n=>n?rt(n)?n.some(e=>e.length>1):n.length>1:!1;function l0(n){const e={};for(const I in n)I in Zp||(e[I]=n[I]);if(n.css===!1)return e;const{name:t="v",type:i,duration:s,enterFromClass:r=`${t}-enter-from`,enterActiveClass:o=`${t}-enter-active`,enterToClass:a=`${t}-enter-to`,appearFromClass:l=r,appearActiveClass:c=o,appearToClass:u=a,leaveFromClass:h=`${t}-leave-from`,leaveActiveClass:f=`${t}-leave-active`,leaveToClass:m=`${t}-leave-to`}=n,v=c0(s),x=v&&v[0],p=v&&v[1],{onBeforeEnter:d,onEnter:_,onEnterCancelled:S,onLeave:g,onLeaveCancelled:L,onBeforeAppear:T=d,onAppear:E=_,onAppearCancelled:P=S}=e,y=(I,N,X,Y)=>{I._enterCancelled=Y,Is(I,N?u:a),Is(I,N?c:o),X&&X()},M=(I,N)=>{I._isLeaving=!1,Is(I,h),Is(I,m),Is(I,f),N&&N()},R=I=>(N,X)=>{const Y=I?E:_,q=()=>y(N,I,X);Ls(Y,[N,q]),jh(()=>{Is(N,I?l:r),Di(N,I?u:a),qh(Y)||Kh(N,i,x,q)})};return Zt(e,{onBeforeEnter(I){Ls(d,[I]),Di(I,r),Di(I,o)},onBeforeAppear(I){Ls(T,[I]),Di(I,l),Di(I,c)},onEnter:R(!1),onAppear:R(!0),onLeave(I,N){I._isLeaving=!0;const X=()=>M(I,N);Di(I,h),I._enterCancelled?(Di(I,f),Qh(I)):(Qh(I),Di(I,f)),jh(()=>{I._isLeaving&&(Is(I,h),Di(I,m),qh(g)||Kh(I,i,p,X))}),Ls(g,[I,X])},onEnterCancelled(I){y(I,!1,void 0,!0),Ls(S,[I])},onAppearCancelled(I){y(I,!0,void 0,!0),Ls(P,[I])},onLeaveCancelled(I){M(I),Ls(L,[I])}})}function c0(n){if(n==null)return null;if(Et(n))return[Hl(n.enter),Hl(n.leave)];{const e=Hl(n);return[e,e]}}function Hl(n){return dg(n)}function Di(n,e){e.split(/\s+/).forEach(t=>t&&n.classList.add(t)),(n[Xo]||(n[Xo]=new Set)).add(e)}function Is(n,e){e.split(/\s+/).forEach(i=>i&&n.classList.remove(i));const t=n[Xo];t&&(t.delete(e),t.size||(n[Xo]=void 0))}function jh(n){requestAnimationFrame(()=>{requestAnimationFrame(n)})}let u0=0;function Kh(n,e,t,i){const s=n._endId=++u0,r=()=>{s===n._endId&&i()};if(t!=null)return setTimeout(r,t);const{type:o,timeout:a,propCount:l}=h0(n,e);if(!o)return i();const c=o+"end";let u=0;const h=()=>{n.removeEventListener(c,f),r()},f=m=>{m.target===n&&++u>=l&&h()};setTimeout(()=>{u<l&&h()},a+1),n.addEventListener(c,f)}function h0(n,e){const t=window.getComputedStyle(n),i=v=>(t[v]||"").split(", "),s=i(`${os}Delay`),r=i(`${os}Duration`),o=Zh(s,r),a=i(`${ho}Delay`),l=i(`${ho}Duration`),c=Zh(a,l);let u=null,h=0,f=0;e===os?o>0&&(u=os,h=o,f=r.length):e===ho?c>0&&(u=ho,h=c,f=l.length):(h=Math.max(o,c),u=h>0?o>c?os:ho:null,f=u?u===os?r.length:l.length:0);const m=u===os&&/\b(?:transform|all)(?:,|$)/.test(i(`${os}Property`).toString());return{type:u,timeout:h,propCount:f,hasTransform:m}}function Zh(n,e){for(;n.length<e.length;)n=n.concat(n);return Math.max(...e.map((t,i)=>Jh(t)+Jh(n[i])))}function Jh(n){return n==="auto"?0:Number(n.slice(0,-1).replace(",","."))*1e3}function Qh(n){return(n?n.ownerDocument:document).body.offsetHeight}function f0(n,e,t){const i=n[Xo];i&&(e=(e?[e,...i]:[...i]).join(" ")),e==null?n.removeAttribute("class"):t?n.setAttribute("class",e):n.className=e}const rl=Symbol("_vod"),Jp=Symbol("_vsh"),ps={name:"show",beforeMount(n,{value:e},{transition:t}){n[rl]=n.style.display==="none"?"":n.style.display,t&&e?t.beforeEnter(n):fo(n,e)},mounted(n,{value:e},{transition:t}){t&&e&&t.enter(n)},updated(n,{value:e,oldValue:t},{transition:i}){!e!=!t&&(i?e?(i.beforeEnter(n),fo(n,!0),i.enter(n)):i.leave(n,()=>{fo(n,!1)}):fo(n,e))},beforeUnmount(n,{value:e}){fo(n,e)}};function fo(n,e){n.style.display=e?n[rl]:"none",n[Jp]=!e}const d0=Symbol(""),p0=/(?:^|;)\s*display\s*:/;function m0(n,e,t){const i=n.style,s=Wt(t);let r=!1;if(t&&!s){if(e)if(Wt(e))for(const o of e.split(";")){const a=o.slice(0,o.indexOf(":")).trim();t[a]==null&&Ga(i,a,"")}else for(const o in e)t[o]==null&&Ga(i,o,"");for(const o in t)o==="display"&&(r=!0),Ga(i,o,t[o])}else if(s){if(e!==t){const o=i[d0];o&&(t+=";"+o),i.cssText=t,r=p0.test(t)}}else e&&n.removeAttribute("style");rl in n&&(n[rl]=r?i.display:"",n[Jp]&&(i.display="none"))}const ef=/\s*!important$/;function Ga(n,e,t){if(rt(t))t.forEach(i=>Ga(n,e,i));else if(t==null&&(t=""),e.startsWith("--"))n.setProperty(e,t);else{const i=g0(n,e);ef.test(t)?n.setProperty(As(i),t.replace(ef,""),"important"):n[i]=t}}const tf=["Webkit","Moz","ms"],Vl={};function g0(n,e){const t=Vl[e];if(t)return t;let i=ai(e);if(i!=="filter"&&i in n)return Vl[e]=i;i=Xd(i);for(let s=0;s<tf.length;s++){const r=tf[s]+i;if(r in n)return Vl[e]=r}return e}const nf="http://www.w3.org/1999/xlink";function sf(n,e,t,i,s,r=xg(e)){i&&e.startsWith("xlink:")?t==null?n.removeAttributeNS(nf,e.slice(6,e.length)):n.setAttributeNS(nf,e,t):t==null||r&&!$d(t)?n.removeAttribute(e):n.setAttribute(e,r?"":ci(t)?String(t):t)}function rf(n,e,t,i,s){if(e==="innerHTML"||e==="textContent"){t!=null&&(n[e]=e==="innerHTML"?Kp(t):t);return}const r=n.tagName;if(e==="value"&&r!=="PROGRESS"&&!r.includes("-")){const a=r==="OPTION"?n.getAttribute("value")||"":n.value,l=t==null?n.type==="checkbox"?"on":"":String(t);(a!==l||!("_value"in n))&&(n.value=l),t==null&&n.removeAttribute(e),n._value=t;return}let o=!1;if(t===""||t==null){const a=typeof n[e];a==="boolean"?t=$d(t):t==null&&a==="string"?(t="",o=!0):a==="number"&&(t=0,o=!0)}try{n[e]=t}catch{}o&&n.removeAttribute(s||e)}function vs(n,e,t,i){n.addEventListener(e,t,i)}function v0(n,e,t,i){n.removeEventListener(e,t,i)}const of=Symbol("_vei");function _0(n,e,t,i,s=null){const r=n[of]||(n[of]={}),o=r[e];if(i&&o)o.value=i;else{const[a,l]=x0(e);if(i){const c=r[e]=b0(i,s);vs(n,a,c,l)}else o&&(v0(n,a,o,l),r[e]=void 0)}}const af=/(?:Once|Passive|Capture)$/;function x0(n){let e;if(af.test(n)){e={};let i;for(;i=n.match(af);)n=n.slice(0,n.length-i[0].length),e[i[0].toLowerCase()]=!0}return[n[2]===":"?n.slice(3):As(n.slice(2)),e]}let Gl=0;const y0=Promise.resolve(),M0=()=>Gl||(y0.then(()=>Gl=0),Gl=Date.now());function b0(n,e){const t=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=t.attached)return;hi(S0(i,t.value),e,5,[i])};return t.value=n,t.attached=M0(),t}function S0(n,e){if(rt(e)){const t=n.stopImmediatePropagation;return n.stopImmediatePropagation=()=>{t.call(n),n._stopped=!0},e.map(i=>s=>!s._stopped&&i&&i(s))}else return e}const lf=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,w0=(n,e,t,i,s,r)=>{const o=s==="svg";e==="class"?f0(n,i,o):e==="style"?m0(n,t,i):ml(e)?gl(e)||_0(n,e,t,i,r):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):E0(n,e,i,o))?(rf(n,e,i),!n.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&sf(n,e,i,o,r,e!=="value")):n._isVueCE&&(T0(n,e)||n._def.__asyncLoader&&(/[A-Z]/.test(e)||!Wt(i)))?rf(n,ai(e),i,r,e):(e==="true-value"?n._trueValue=i:e==="false-value"&&(n._falseValue=i),sf(n,e,i,o))};function E0(n,e,t,i){if(i)return!!(e==="innerHTML"||e==="textContent"||e in n&&lf(e)&&ut(t));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&n.tagName==="IFRAME"||e==="form"||e==="list"&&n.tagName==="INPUT"||e==="type"&&n.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const s=n.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return lf(e)&&Wt(t)?!1:e in n}function T0(n,e){const t=n._def.props;if(!t)return!1;const i=ai(e);return Array.isArray(t)?t.some(s=>ai(s)===i):Object.keys(t).some(s=>ai(s)===i)}const Yr=n=>{const e=n.props["onUpdate:modelValue"]||!1;return rt(e)?t=>Ha(e,t):e};function A0(n){n.target.composing=!0}function cf(n){const e=n.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}const Yi=Symbol("_assign");function uf(n,e,t){return e&&(n=n.trim()),t&&(n=_l(n)),n}const Qp={created(n,{modifiers:{lazy:e,trim:t,number:i}},s){n[Yi]=Yr(s);const r=i||s.props&&s.props.type==="number";vs(n,e?"change":"input",o=>{o.target.composing||n[Yi](uf(n.value,t,r))}),(t||r)&&vs(n,"change",()=>{n.value=uf(n.value,t,r)}),e||(vs(n,"compositionstart",A0),vs(n,"compositionend",cf),vs(n,"change",cf))},mounted(n,{value:e}){n.value=e??""},beforeUpdate(n,{value:e,oldValue:t,modifiers:{lazy:i,trim:s,number:r}},o){if(n[Yi]=Yr(o),n.composing)return;const a=(r||n.type==="number")&&!/^0\d/.test(n.value)?_l(n.value):n.value,l=e??"";if(a===l)return;const c=n.getRootNode();(c instanceof Document||c instanceof ShadowRoot)&&c.activeElement===n&&n.type!=="range"&&(i&&e===t||s&&n.value.trim()===l)||(n.value=l)}},as={deep:!0,created(n,e,t){n[Yi]=Yr(t),vs(n,"change",()=>{const i=n._modelValue,s=Yo(n),r=n.checked,o=n[Yi];if(rt(i)){const a=Yu(i,s),l=a!==-1;if(r&&!l)o(i.concat(s));else if(!r&&l){const c=[...i];c.splice(a,1),o(c)}}else if(no(i)){const a=new Set(i);r?a.add(s):a.delete(s),o(a)}else o(em(n,r))})},mounted:hf,beforeUpdate(n,e,t){n[Yi]=Yr(t),hf(n,e,t)}};function hf(n,{value:e,oldValue:t},i){n._modelValue=e;let s;if(rt(e))s=Yu(e,i.props.value)>-1;else if(no(e))s=e.has(i.props.value);else{if(e===t)return;s=io(e,em(n,!0))}n.checked!==s&&(n.checked=s)}const C0={deep:!0,created(n,{value:e,modifiers:{number:t}},i){const s=no(e);vs(n,"change",()=>{const r=Array.prototype.filter.call(n.options,o=>o.selected).map(o=>t?_l(Yo(o)):Yo(o));n[Yi](n.multiple?s?new Set(r):r:r[0]),n._assigning=!0,Mn(()=>{n._assigning=!1})}),n[Yi]=Yr(i)},mounted(n,{value:e}){ff(n,e)},beforeUpdate(n,e,t){n[Yi]=Yr(t)},updated(n,{value:e}){n._assigning||ff(n,e)}};function ff(n,e){const t=n.multiple,i=rt(e);if(!(t&&!i&&!no(e))){for(let s=0,r=n.options.length;s<r;s++){const o=n.options[s],a=Yo(o);if(t)if(i){const l=typeof a;l==="string"||l==="number"?o.selected=e.some(c=>String(c)===String(a)):o.selected=Yu(e,a)>-1}else o.selected=e.has(a);else if(io(Yo(o),e)){n.selectedIndex!==s&&(n.selectedIndex=s);return}}!t&&n.selectedIndex!==-1&&(n.selectedIndex=-1)}}function Yo(n){return"_value"in n?n._value:n.value}function em(n,e){const t=e?"_trueValue":"_falseValue";return t in n?n[t]:e}const R0=["ctrl","shift","alt","meta"],P0={stop:n=>n.stopPropagation(),prevent:n=>n.preventDefault(),self:n=>n.target!==n.currentTarget,ctrl:n=>!n.ctrlKey,shift:n=>!n.shiftKey,alt:n=>!n.altKey,meta:n=>!n.metaKey,left:n=>"button"in n&&n.button!==0,middle:n=>"button"in n&&n.button!==1,right:n=>"button"in n&&n.button!==2,exact:(n,e)=>R0.some(t=>n[`${t}Key`]&&!e.includes(t))},Ys=(n,e)=>{if(!n)return n;const t=n._withMods||(n._withMods={}),i=e.join(".");return t[i]||(t[i]=(s,...r)=>{for(let o=0;o<e.length;o++){const a=P0[e[o]];if(a&&a(s,e))return}return n(s,...r)})},D0={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},df=(n,e)=>{const t=n._withKeys||(n._withKeys={}),i=e.join(".");return t[i]||(t[i]=s=>{if(!("key"in s))return;const r=As(s.key);if(e.some(o=>o===r||D0[o]===r))return n(s)})},L0=Zt({patchProp:w0},s0);let pf;function I0(){return pf||(pf=Ov(L0))}const U0=(...n)=>{const e=I0().createApp(...n),{mount:t}=e;return e.mount=i=>{const s=N0(i);if(!s)return;const r=e._component;!ut(r)&&!r.render&&!r.template&&(r.template=s.innerHTML),s.nodeType===1&&(s.textContent="");const o=t(s,!1,F0(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),o},e};function F0(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function N0(n){return Wt(n)?document.querySelector(n):n}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const rh="170",Hr={ROTATE:0,DOLLY:1,PAN:2},Lr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},O0=0,mf=1,B0=2,tm=1,k0=2,ki=3,Qi=0,Nn=1,ii=2,Ms=0,Vr=1,gf=2,vf=3,_f=4,z0=5,Ws=100,H0=101,V0=102,G0=103,W0=104,X0=200,Y0=201,$0=202,q0=203,qc=204,jc=205,j0=206,K0=207,Z0=208,J0=209,Q0=210,e_=211,t_=212,n_=213,i_=214,Kc=0,Zc=1,Jc=2,$r=3,Qc=4,eu=5,tu=6,nu=7,oh=0,s_=1,r_=2,bs=0,o_=1,a_=2,l_=3,c_=4,u_=5,h_=6,f_=7,nm=300,qr=301,jr=302,iu=303,su=304,Rl=306,ru=1e3,$s=1001,ou=1002,Gn=1003,d_=1004,sa=1005,rn=1006,Wl=1007,xs=1008,es=1009,im=1010,sm=1011,$o=1012,ah=1013,er=1014,Ei=1015,Jo=1016,lh=1017,ch=1018,Kr=1020,rm=35902,om=1021,am=1022,ri=1023,lm=1024,cm=1025,Gr=1026,Zr=1027,uh=1028,hh=1029,um=1030,fh=1031,dh=1033,Wa=33776,Xa=33777,Ya=33778,$a=33779,au=35840,lu=35841,cu=35842,uu=35843,hu=36196,fu=37492,du=37496,pu=37808,mu=37809,gu=37810,vu=37811,_u=37812,xu=37813,yu=37814,Mu=37815,bu=37816,Su=37817,wu=37818,Eu=37819,Tu=37820,Au=37821,qa=36492,Cu=36494,Ru=36495,hm=36283,Pu=36284,Du=36285,Lu=36286,p_=3200,m_=3201,fm=0,g_=1,_s="",ln="srgb",so="srgb-linear",Pl="linear",Ct="srgb",ur=7680,xf=519,v_=512,__=513,x_=514,dm=515,y_=516,M_=517,b_=518,S_=519,Iu=35044,yf="300 es",Wi=2e3,ol=2001;class ir{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Mf=1234567;const Fo=Math.PI/180,qo=180/Math.PI;function $i(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function vn(n,e,t){return Math.max(e,Math.min(t,n))}function ph(n,e){return(n%e+e)%e}function w_(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function E_(n,e,t){return n!==e?(t-n)/(e-n):0}function No(n,e,t){return(1-t)*n+t*e}function T_(n,e,t,i){return No(n,e,1-Math.exp(-t*i))}function A_(n,e=1){return e-Math.abs(ph(n,e*2)-e)}function C_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function R_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function P_(n,e){return n+Math.floor(Math.random()*(e-n+1))}function D_(n,e){return n+Math.random()*(e-n)}function L_(n){return n*(.5-Math.random())}function I_(n){n!==void 0&&(Mf=n);let e=Mf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function U_(n){return n*Fo}function F_(n){return n*qo}function N_(n){return(n&n-1)===0&&n!==0}function O_(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function B_(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function k_(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),f=o((e-i)/2),m=r((i-e)/2),v=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*h,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*v,l*m,a*c);break;case"YXY":n.set(l*m,a*u,l*v,a*c);break;case"ZYZ":n.set(l*v,l*m,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function si(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Tt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Uu={DEG2RAD:Fo,RAD2DEG:qo,generateUUID:$i,clamp:vn,euclideanModulo:ph,mapLinear:w_,inverseLerp:E_,lerp:No,damp:T_,pingpong:A_,smoothstep:C_,smootherstep:R_,randInt:P_,randFloat:D_,randFloatSpread:L_,seededRandom:I_,degToRad:U_,radToDeg:F_,isPowerOfTwo:N_,ceilPowerOfTwo:O_,floorPowerOfTwo:B_,setQuaternionFromProperEuler:k_,normalize:Tt,denormalize:si};class ot{constructor(e=0,t=0){ot.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(vn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ft{constructor(e,t,i,s,r,o,a,l,c){ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],m=i[5],v=i[8],x=s[0],p=s[3],d=s[6],_=s[1],S=s[4],g=s[7],L=s[2],T=s[5],E=s[8];return r[0]=o*x+a*_+l*L,r[3]=o*p+a*S+l*T,r[6]=o*d+a*g+l*E,r[1]=c*x+u*_+h*L,r[4]=c*p+u*S+h*T,r[7]=c*d+u*g+h*E,r[2]=f*x+m*_+v*L,r[5]=f*p+m*S+v*T,r[8]=f*d+m*g+v*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,m=c*r-o*l,v=t*h+i*f+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/v;return e[0]=h*x,e[1]=(s*c-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=m*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Xl.makeScale(e,t)),this}rotate(e){return this.premultiply(Xl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Xl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Xl=new ft;function pm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function al(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function z_(){const n=al("canvas");return n.style.display="block",n}const bf={};function Ao(n){n in bf||(bf[n]=!0,console.warn(n))}function H_(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function V_(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function G_(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const vt={enabled:!0,workingColorSpace:so,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ct&&(n.r=qi(n.r),n.g=qi(n.g),n.b=qi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ct&&(n.r=Wr(n.r),n.g=Wr(n.g),n.b=Wr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===_s?Pl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Wr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Sf=[.64,.33,.3,.6,.15,.06],wf=[.2126,.7152,.0722],Ef=[.3127,.329],Tf=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Af=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);vt.define({[so]:{primaries:Sf,whitePoint:Ef,transfer:Pl,toXYZ:Tf,fromXYZ:Af,luminanceCoefficients:wf,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:Sf,whitePoint:Ef,transfer:Ct,toXYZ:Tf,fromXYZ:Af,luminanceCoefficients:wf,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}});let hr;class W_{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{hr===void 0&&(hr=al("canvas")),hr.width=e.width,hr.height=e.height;const i=hr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=hr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=al("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(qi(t[i]/255)*255):t[i]=qi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let X_=0;class mm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:X_++}),this.uuid=$i(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yl(s[o].image)):r.push(Yl(s[o]))}else r=Yl(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Yl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?W_.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Y_=0;class bn extends ir{constructor(e=bn.DEFAULT_IMAGE,t=bn.DEFAULT_MAPPING,i=$s,s=$s,r=rn,o=xs,a=ri,l=es,c=bn.DEFAULT_ANISOTROPY,u=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Y_++}),this.uuid=$i(),this.name="",this.source=new mm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ru:e.x=e.x-Math.floor(e.x);break;case $s:e.x=e.x<0?0:1;break;case ou:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ru:e.y=e.y-Math.floor(e.y);break;case $s:e.y=e.y<0?0:1;break;case ou:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=nm;bn.DEFAULT_ANISOTROPY=1;class Ht{constructor(e=0,t=0,i=0,s=1){Ht.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],m=l[5],v=l[9],x=l[2],p=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(v-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(v+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,g=(m+1)/2,L=(d+1)/2,T=(u+f)/4,E=(h+x)/4,P=(v+p)/4;return S>g&&S>L?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=T/i,r=E/i):g>L?g<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),i=T/s,r=P/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=E/r,s=P/r),this.set(i,s,r,t),this}let _=Math.sqrt((p-v)*(p-v)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(p-v)/_,this.y=(h-x)/_,this.z=(f-u)/_,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $_ extends ir{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new bn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new mm(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class tr extends $_{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class gm extends bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=$s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class q_ extends bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=$s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ai{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3];const f=r[o+0],m=r[o+1],v=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=v,e[t+3]=x;return}if(h!==x||l!==f||c!==m||u!==v){let p=1-a;const d=l*f+c*m+u*v+h*x,_=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){const L=Math.sqrt(S),T=Math.atan2(L,d*_);p=Math.sin(p*T)/L,a=Math.sin(a*T)/L}const g=a*_;if(l=l*p+f*g,c=c*p+m*g,u=u*p+v*g,h=h*p+x*g,p===1-a){const L=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=L,c*=L,u*=L,h*=L}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],m=r[o+2],v=r[o+3];return e[t]=a*v+u*h+l*m-c*f,e[t+1]=l*v+u*f+c*h-a*m,e[t+2]=c*v+u*m+a*f-l*h,e[t+3]=u*v-a*h-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),m=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*m*v,this._y=c*m*h-f*u*v,this._z=c*u*v+f*m*h,this._w=c*u*h-f*m*v;break;case"YXZ":this._x=f*u*h+c*m*v,this._y=c*m*h-f*u*v,this._z=c*u*v-f*m*h,this._w=c*u*h+f*m*v;break;case"ZXY":this._x=f*u*h-c*m*v,this._y=c*m*h+f*u*v,this._z=c*u*v+f*m*h,this._w=c*u*h-f*m*v;break;case"ZYX":this._x=f*u*h-c*m*v,this._y=c*m*h+f*u*v,this._z=c*u*v-f*m*h,this._w=c*u*h+f*m*v;break;case"YZX":this._x=f*u*h+c*m*v,this._y=c*m*h+f*u*v,this._z=c*u*v-f*m*h,this._w=c*u*h-f*m*v;break;case"XZY":this._x=f*u*h-c*m*v,this._y=c*m*h-f*u*v,this._z=c*u*v+f*m*h,this._w=c*u*h+f*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(i>a&&i>h){const m=2*Math.sqrt(1+i-a-h);this._w=(u-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>h){const m=2*Math.sqrt(1+a-i-h);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+h-i-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vn(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Q{constructor(e=0,t=0,i=0){Q.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return $l.copy(this).projectOnVector(e),this.sub($l)}reflect(e){return this.sub($l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(vn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $l=new Q,Cf=new Ai;class sr{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ei):ei.fromBufferAttribute(r,o),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ra.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ra.copy(i.boundingBox)),ra.applyMatrix4(e.matrixWorld),this.union(ra)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(po),oa.subVectors(this.max,po),fr.subVectors(e.a,po),dr.subVectors(e.b,po),pr.subVectors(e.c,po),ls.subVectors(dr,fr),cs.subVectors(pr,dr),Us.subVectors(fr,pr);let t=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Us.z,Us.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Us.z,0,-Us.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Us.y,Us.x,0];return!ql(t,fr,dr,pr,oa)||(t=[1,0,0,0,1,0,0,0,1],!ql(t,fr,dr,pr,oa))?!1:(aa.crossVectors(ls,cs),t=[aa.x,aa.y,aa.z],ql(t,fr,dr,pr,oa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Li=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],ei=new Q,ra=new sr,fr=new Q,dr=new Q,pr=new Q,ls=new Q,cs=new Q,Us=new Q,po=new Q,oa=new Q,aa=new Q,Fs=new Q;function ql(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Fs.fromArray(n,r);const a=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),l=e.dot(Fs),c=t.dot(Fs),u=i.dot(Fs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const j_=new sr,mo=new Q,jl=new Q;class Qo{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):j_.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mo.subVectors(e,this.center);const t=mo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(mo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mo.copy(e.center).add(jl)),this.expandByPoint(mo.copy(e.center).sub(jl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ii=new Q,Kl=new Q,la=new Q,us=new Q,Zl=new Q,ca=new Q,Jl=new Q;class mh{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Kl.copy(e).add(t).multiplyScalar(.5),la.copy(t).sub(e).normalize(),us.copy(this.origin).sub(Kl);const r=e.distanceTo(t)*.5,o=-this.direction.dot(la),a=us.dot(this.direction),l=-us.dot(la),c=us.lengthSq(),u=Math.abs(1-o*o);let h,f,m,v;if(u>0)if(h=o*l-a,f=o*a-l,v=r*u,h>=0)if(f>=-v)if(f<=v){const x=1/u;h*=x,f*=x,m=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*l)+c;else f<=-v?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),m=-h*h+f*(f+2*l)+c):f<=v?(h=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),m=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Kl).addScaledVector(la,f),m}intersectSphere(e,t){Ii.subVectors(e.center,this.origin);const i=Ii.dot(this.direction),s=Ii.dot(Ii)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,i,s,r){Zl.subVectors(t,e),ca.subVectors(i,e),Jl.crossVectors(Zl,ca);let o=this.direction.dot(Jl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;us.subVectors(this.origin,e);const l=a*this.direction.dot(ca.crossVectors(us,ca));if(l<0)return null;const c=a*this.direction.dot(Zl.cross(us));if(c<0||l+c>o)return null;const u=-a*us.dot(Jl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Dt{constructor(e,t,i,s,r,o,a,l,c,u,h,f,m,v,x,p){Dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,f,m,v,x,p)}set(e,t,i,s,r,o,a,l,c,u,h,f,m,v,x,p){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=m,d[7]=v,d[11]=x,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/mr.setFromMatrixColumn(e,0).length(),r=1/mr.setFromMatrixColumn(e,1).length(),o=1/mr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=o*u,m=o*h,v=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=m+v*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=v+m*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,m=l*h,v=c*u,x=c*h;t[0]=f+x*a,t[4]=v*a-m,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=m*a-v,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,m=l*h,v=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=v+m*a,t[1]=m+v*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,m=o*h,v=a*u,x=a*h;t[0]=l*u,t[4]=v*c-m,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=m*c-v,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,m=o*c,v=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=v*h+m,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=m*h+v,t[10]=f-x*h}else if(e.order==="XZY"){const f=o*l,m=o*c,v=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=m*h-v,t[2]=v*h-m,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(K_,e,Z_)}lookAt(e,t,i){const s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),hs.crossVectors(i,Bn),hs.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),hs.crossVectors(i,Bn)),hs.normalize(),ua.crossVectors(Bn,hs),s[0]=hs.x,s[4]=ua.x,s[8]=Bn.x,s[1]=hs.y,s[5]=ua.y,s[9]=Bn.y,s[2]=hs.z,s[6]=ua.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],m=i[13],v=i[2],x=i[6],p=i[10],d=i[14],_=i[3],S=i[7],g=i[11],L=i[15],T=s[0],E=s[4],P=s[8],y=s[12],M=s[1],R=s[5],I=s[9],N=s[13],X=s[2],Y=s[6],q=s[10],te=s[14],z=s[3],re=s[7],B=s[11],J=s[15];return r[0]=o*T+a*M+l*X+c*z,r[4]=o*E+a*R+l*Y+c*re,r[8]=o*P+a*I+l*q+c*B,r[12]=o*y+a*N+l*te+c*J,r[1]=u*T+h*M+f*X+m*z,r[5]=u*E+h*R+f*Y+m*re,r[9]=u*P+h*I+f*q+m*B,r[13]=u*y+h*N+f*te+m*J,r[2]=v*T+x*M+p*X+d*z,r[6]=v*E+x*R+p*Y+d*re,r[10]=v*P+x*I+p*q+d*B,r[14]=v*y+x*N+p*te+d*J,r[3]=_*T+S*M+g*X+L*z,r[7]=_*E+S*R+g*Y+L*re,r[11]=_*P+S*I+g*q+L*B,r[15]=_*y+S*N+g*te+L*J,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],m=e[14],v=e[3],x=e[7],p=e[11],d=e[15];return v*(+r*l*h-s*c*h-r*a*f+i*c*f+s*a*m-i*l*m)+x*(+t*l*m-t*c*f+r*o*f-s*o*m+s*c*u-r*l*u)+p*(+t*c*h-t*a*m-r*o*h+i*o*m+r*a*u-i*c*u)+d*(-s*a*u-t*l*h+t*a*f+s*o*h-i*o*f+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],m=e[11],v=e[12],x=e[13],p=e[14],d=e[15],_=h*p*c-x*f*c+x*l*m-a*p*m-h*l*d+a*f*d,S=v*f*c-u*p*c-v*l*m+o*p*m+u*l*d-o*f*d,g=u*x*c-v*h*c+v*a*m-o*x*m-u*a*d+o*h*d,L=v*h*l-u*x*l-v*a*f+o*x*f+u*a*p-o*h*p,T=t*_+i*S+s*g+r*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/T;return e[0]=_*E,e[1]=(x*f*r-h*p*r-x*s*m+i*p*m+h*s*d-i*f*d)*E,e[2]=(a*p*r-x*l*r+x*s*c-i*p*c-a*s*d+i*l*d)*E,e[3]=(h*l*r-a*f*r-h*s*c+i*f*c+a*s*m-i*l*m)*E,e[4]=S*E,e[5]=(u*p*r-v*f*r+v*s*m-t*p*m-u*s*d+t*f*d)*E,e[6]=(v*l*r-o*p*r-v*s*c+t*p*c+o*s*d-t*l*d)*E,e[7]=(o*f*r-u*l*r+u*s*c-t*f*c-o*s*m+t*l*m)*E,e[8]=g*E,e[9]=(v*h*r-u*x*r-v*i*m+t*x*m+u*i*d-t*h*d)*E,e[10]=(o*x*r-v*a*r+v*i*c-t*x*c-o*i*d+t*a*d)*E,e[11]=(u*a*r-o*h*r-u*i*c+t*h*c+o*i*m-t*a*m)*E,e[12]=L*E,e[13]=(u*x*s-v*h*s+v*i*f-t*x*f-u*i*p+t*h*p)*E,e[14]=(v*a*s-o*x*s-v*i*l+t*x*l+o*i*p-t*a*p)*E,e[15]=(o*h*s-u*a*s+u*i*l-t*h*l-o*i*f+t*a*f)*E,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,m=r*u,v=r*h,x=o*u,p=o*h,d=a*h,_=l*c,S=l*u,g=l*h,L=i.x,T=i.y,E=i.z;return s[0]=(1-(x+d))*L,s[1]=(m+g)*L,s[2]=(v-S)*L,s[3]=0,s[4]=(m-g)*T,s[5]=(1-(f+d))*T,s[6]=(p+_)*T,s[7]=0,s[8]=(v+S)*E,s[9]=(p-_)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=mr.set(s[0],s[1],s[2]).length();const o=mr.set(s[4],s[5],s[6]).length(),a=mr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ti.copy(this);const c=1/r,u=1/o,h=1/a;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=u,ti.elements[5]*=u,ti.elements[6]*=u,ti.elements[8]*=h,ti.elements[9]*=h,ti.elements[10]*=h,t.setFromRotationMatrix(ti),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Wi){const l=this.elements,c=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s);let m,v;if(a===Wi)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ol)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Wi){const l=this.elements,c=1/(t-e),u=1/(i-s),h=1/(o-r),f=(t+e)*c,m=(i+s)*u;let v,x;if(a===Wi)v=(o+r)*h,x=-2*h;else if(a===ol)v=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const mr=new Q,ti=new Dt,K_=new Q(0,0,0),Z_=new Q(1,1,1),hs=new Q,ua=new Q,Bn=new Q,Rf=new Dt,Pf=new Ai;class Ci{constructor(e=0,t=0,i=0,s=Ci.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(vn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(vn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-vn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(vn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-vn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Rf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pf.setFromEuler(this),this.setFromQuaternion(Pf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ci.DEFAULT_ORDER="XYZ";class gh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let J_=0;const Df=new Q,gr=new Ai,Ui=new Dt,ha=new Q,go=new Q,Q_=new Q,ex=new Ai,Lf=new Q(1,0,0),If=new Q(0,1,0),Uf=new Q(0,0,1),Ff={type:"added"},tx={type:"removed"},vr={type:"childadded",child:null},Ql={type:"childremoved",child:null};class on extends ir{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:J_++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=on.DEFAULT_UP.clone();const e=new Q,t=new Ci,i=new Ai,s=new Q(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Dt},normalMatrix:{value:new ft}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=on.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.multiply(gr),this}rotateOnWorldAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.premultiply(gr),this}rotateX(e){return this.rotateOnAxis(Lf,e)}rotateY(e){return this.rotateOnAxis(If,e)}rotateZ(e){return this.rotateOnAxis(Uf,e)}translateOnAxis(e,t){return Df.copy(e).applyQuaternion(this.quaternion),this.position.add(Df.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lf,e)}translateY(e){return this.translateOnAxis(If,e)}translateZ(e){return this.translateOnAxis(Uf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ha.copy(e):ha.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(go,ha,this.up):Ui.lookAt(ha,go,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),gr.setFromRotationMatrix(Ui),this.quaternion.premultiply(gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ff),vr.child=e,this.dispatchEvent(vr),vr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tx),Ql.child=e,this.dispatchEvent(Ql),Ql.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ff),vr.child=e,this.dispatchEvent(vr),vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,e,Q_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,ex,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),m=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),v.length>0&&(i.nodes=v)}return i.object=s,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}on.DEFAULT_UP=new Q(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ni=new Q,Fi=new Q,ec=new Q,Ni=new Q,_r=new Q,xr=new Q,Nf=new Q,tc=new Q,nc=new Q,ic=new Q,sc=new Ht,rc=new Ht,oc=new Ht;class jn{constructor(e=new Q,t=new Q,i=new Q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ni.subVectors(e,t),s.cross(ni);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ni.subVectors(s,t),Fi.subVectors(i,t),ec.subVectors(e,t);const o=ni.dot(ni),a=ni.dot(Fi),l=ni.dot(ec),c=Fi.dot(Fi),u=Fi.dot(ec),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,m=(c*l-a*u)*f,v=(o*u-a*l)*f;return r.set(1-m-v,v,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(o,Ni.y),l.addScaledVector(a,Ni.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return sc.setScalar(0),rc.setScalar(0),oc.setScalar(0),sc.fromBufferAttribute(e,t),rc.fromBufferAttribute(e,i),oc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(sc,r.x),o.addScaledVector(rc,r.y),o.addScaledVector(oc,r.z),o}static isFrontFacing(e,t,i,s){return ni.subVectors(i,t),Fi.subVectors(e,t),ni.cross(Fi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ni.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return jn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return jn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return jn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return jn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return jn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;_r.subVectors(s,i),xr.subVectors(r,i),tc.subVectors(e,i);const l=_r.dot(tc),c=xr.dot(tc);if(l<=0&&c<=0)return t.copy(i);nc.subVectors(e,s);const u=_r.dot(nc),h=xr.dot(nc);if(u>=0&&h<=u)return t.copy(s);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(_r,o);ic.subVectors(e,r);const m=_r.dot(ic),v=xr.dot(ic);if(v>=0&&m<=v)return t.copy(r);const x=m*c-l*v;if(x<=0&&c>=0&&v<=0)return a=c/(c-v),t.copy(i).addScaledVector(xr,a);const p=u*v-m*h;if(p<=0&&h-u>=0&&m-v>=0)return Nf.subVectors(r,s),a=(h-u)/(h-u+(m-v)),t.copy(s).addScaledVector(Nf,a);const d=1/(p+x+f);return o=x*d,a=f*d,t.copy(i).addScaledVector(_r,o).addScaledVector(xr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const vm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},fa={h:0,s:0,l:0};function ac(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class mt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,vt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=vt.workingColorSpace){if(e=ph(e,1),t=vn(t,0,1),i=vn(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ac(o,r,e+1/3),this.g=ac(o,r,e),this.b=ac(o,r,e-1/3)}return vt.toWorkingColorSpace(this,s),this}setStyle(e,t=ln){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){const i=vm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=Wr(e.r),this.g=Wr(e.g),this.b=Wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return vt.fromWorkingColorSpace(dn.copy(this),e),Math.round(vn(dn.r*255,0,255))*65536+Math.round(vn(dn.g*255,0,255))*256+Math.round(vn(dn.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.fromWorkingColorSpace(dn.copy(this),t);const i=dn.r,s=dn.g,r=dn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=vt.workingColorSpace){return vt.fromWorkingColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=ln){vt.fromWorkingColorSpace(dn.copy(this),e);const t=dn.r,i=dn.g,s=dn.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(fs),this.setHSL(fs.h+e,fs.s+t,fs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(fs),e.getHSL(fa);const i=No(fs.h,fa.h,t),s=No(fs.s,fa.s,t),r=No(fs.l,fa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const dn=new mt;mt.NAMES=vm;let nx=0;class ro extends ir{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nx++}),this.uuid=$i(),this.name="",this.blending=Vr,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qc,this.blendDst=jc,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=$r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ur,this.stencilZFail=ur,this.stencilZPass=ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Vr&&(i.blending=this.blending),this.side!==Qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==qc&&(i.blendSrc=this.blendSrc),this.blendDst!==jc&&(i.blendDst=this.blendDst),this.blendEquation!==Ws&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==$r&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ur&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ur&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ur&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Jr extends ro{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Xt=new Q,da=new ot;class Zn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Iu,this.updateRanges=[],this.gpuType=Ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)da.fromBufferAttribute(this,t),da.applyMatrix3(e),this.setXY(t,da.x,da.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=si(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Tt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=si(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=si(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=si(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array),s=Tt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array),s=Tt(s,this.array),r=Tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Iu&&(e.usage=this.usage),e}}class _m extends Zn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class xm extends Zn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Js extends Zn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let ix=0;const $n=new Dt,lc=new on,yr=new Q,kn=new sr,vo=new sr,en=new Q;class Cs extends ir{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pm(e)?xm:_m)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ft().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $n.makeRotationFromQuaternion(e),this.applyMatrix4($n),this}rotateX(e){return $n.makeRotationX(e),this.applyMatrix4($n),this}rotateY(e){return $n.makeRotationY(e),this.applyMatrix4($n),this}rotateZ(e){return $n.makeRotationZ(e),this.applyMatrix4($n),this}translate(e,t,i){return $n.makeTranslation(e,t,i),this.applyMatrix4($n),this}scale(e,t,i){return $n.makeScale(e,t,i),this.applyMatrix4($n),this}lookAt(e){return lc.lookAt(e),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Js(i,3))}else{for(let i=0,s=t.count;i<s;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){const i=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];vo.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(kn.min,vo.min),kn.expandByPoint(en),en.addVectors(kn.max,vo.max),kn.expandByPoint(en)):(kn.expandByPoint(vo.min),kn.expandByPoint(vo.max))}kn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)en.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(en));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)en.fromBufferAttribute(a,c),l&&(yr.fromBufferAttribute(e,c),en.add(yr)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new Q,l[P]=new Q;const c=new Q,u=new Q,h=new Q,f=new ot,m=new ot,v=new ot,x=new Q,p=new Q;function d(P,y,M){c.fromBufferAttribute(i,P),u.fromBufferAttribute(i,y),h.fromBufferAttribute(i,M),f.fromBufferAttribute(r,P),m.fromBufferAttribute(r,y),v.fromBufferAttribute(r,M),u.sub(c),h.sub(c),m.sub(f),v.sub(f);const R=1/(m.x*v.y-v.x*m.y);isFinite(R)&&(x.copy(u).multiplyScalar(v.y).addScaledVector(h,-m.y).multiplyScalar(R),p.copy(h).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(R),a[P].add(x),a[y].add(x),a[M].add(x),l[P].add(p),l[y].add(p),l[M].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let P=0,y=_.length;P<y;++P){const M=_[P],R=M.start,I=M.count;for(let N=R,X=R+I;N<X;N+=3)d(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const S=new Q,g=new Q,L=new Q,T=new Q;function E(P){L.fromBufferAttribute(s,P),T.copy(L);const y=a[P];S.copy(y),S.sub(L.multiplyScalar(L.dot(y))).normalize(),g.crossVectors(T,y);const R=g.dot(l[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,R)}for(let P=0,y=_.length;P<y;++P){const M=_[P],R=M.start,I=M.count;for(let N=R,X=R+I;N<X;N+=3)E(e.getX(N+0)),E(e.getX(N+1)),E(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Zn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const s=new Q,r=new Q,o=new Q,a=new Q,l=new Q,c=new Q,u=new Q,h=new Q;if(e)for(let f=0,m=e.count;f<m;f+=3){const v=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let m=0,v=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*u;for(let d=0;d<u;d++)f[v++]=c[m++]}return new Zn(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Cs,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,i);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],m=e(f,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const m=c[h];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Of=new Dt,Ns=new mh,pa=new Qo,Bf=new Q,ma=new Q,ga=new Q,va=new Q,cc=new Q,_a=new Q,kf=new Q,xa=new Q;class Ot extends on{constructor(e=new Cs,t=new Jr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){_a.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(cc.fromBufferAttribute(h,e),o?_a.addScaledVector(cc,u):_a.addScaledVector(cc.sub(t),u))}t.add(_a)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pa.copy(i.boundingSphere),pa.applyMatrix4(r),Ns.copy(e.ray).recast(e.near),!(pa.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(pa,Bf)===null||Ns.origin.distanceToSquared(Bf)>(e.far-e.near)**2))&&(Of.copy(r).invert(),Ns.copy(e.ray).applyMatrix4(Of),!(i.boundingBox!==null&&Ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ns)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,x=f.length;v<x;v++){const p=f[v],d=o[p.materialIndex],_=Math.max(p.start,m.start),S=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let g=_,L=S;g<L;g+=3){const T=a.getX(g),E=a.getX(g+1),P=a.getX(g+2);s=ya(this,d,e,i,c,u,h,T,E,P),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const v=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=v,d=x;p<d;p+=3){const _=a.getX(p),S=a.getX(p+1),g=a.getX(p+2);s=ya(this,o,e,i,c,u,h,_,S,g),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,x=f.length;v<x;v++){const p=f[v],d=o[p.materialIndex],_=Math.max(p.start,m.start),S=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let g=_,L=S;g<L;g+=3){const T=g,E=g+1,P=g+2;s=ya(this,d,e,i,c,u,h,T,E,P),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const v=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let p=v,d=x;p<d;p+=3){const _=p,S=p+1,g=p+2;s=ya(this,o,e,i,c,u,h,_,S,g),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function sx(n,e,t,i,s,r,o,a){let l;if(e.side===Nn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Qi,a),l===null)return null;xa.copy(a),xa.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(xa);return c<t.near||c>t.far?null:{distance:c,point:xa.clone(),object:n}}function ya(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,ma),n.getVertexPosition(l,ga),n.getVertexPosition(c,va);const u=sx(n,e,t,i,ma,ga,va,kf);if(u){const h=new Q;jn.getBarycoord(kf,ma,ga,va,h),s&&(u.uv=jn.getInterpolatedAttribute(s,a,l,c,h,new ot)),r&&(u.uv1=jn.getInterpolatedAttribute(r,a,l,c,h,new ot)),o&&(u.normal=jn.getInterpolatedAttribute(o,a,l,c,h,new Q),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new Q,materialIndex:0};jn.getNormal(ma,ga,va,f.normal),u.face=f,u.barycoord=h}return u}class Ss extends Cs{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,m=0;v("z","y","x",-1,-1,i,t,e,o,r,0),v("z","y","x",1,-1,i,t,-e,o,r,1),v("x","z","y",1,1,e,i,t,s,o,2),v("x","z","y",1,-1,e,i,-t,s,o,3),v("x","y","z",1,-1,e,t,i,s,r,4),v("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Js(c,3)),this.setAttribute("normal",new Js(u,3)),this.setAttribute("uv",new Js(h,2));function v(x,p,d,_,S,g,L,T,E,P,y){const M=g/E,R=L/P,I=g/2,N=L/2,X=T/2,Y=E+1,q=P+1;let te=0,z=0;const re=new Q;for(let B=0;B<q;B++){const J=B*R-N;for(let W=0;W<Y;W++){const de=W*M-I;re[x]=de*_,re[p]=J*S,re[d]=X,c.push(re.x,re.y,re.z),re[x]=0,re[p]=0,re[d]=T>0?1:-1,u.push(re.x,re.y,re.z),h.push(W/E),h.push(1-B/P),te+=1}}for(let B=0;B<P;B++)for(let J=0;J<E;J++){const W=f+J+Y*B,de=f+J+Y*(B+1),ne=f+(J+1)+Y*(B+1),me=f+(J+1)+Y*B;l.push(W,de,me),l.push(de,ne,me),z+=6}a.addGroup(m,z,y),m+=z,f+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ss(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Qr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function En(n){const e={};for(let t=0;t<n.length;t++){const i=Qr(n[t]);for(const s in i)e[s]=i[s]}return e}function rx(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ym(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}const ox={clone:Qr,merge:En};var ax=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Jn extends ro{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ax,this.fragmentShader=lx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qr(e.uniforms),this.uniformsGroups=rx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Mm extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=Wi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ds=new Q,zf=new ot,Hf=new ot;class qn extends Mm{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=qo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Fo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qo*2*Math.atan(Math.tan(Fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ds.x,ds.y).multiplyScalar(-e/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ds.x,ds.y).multiplyScalar(-e/ds.z)}getViewSize(e,t){return this.getViewBounds(e,zf,Hf),t.subVectors(Hf,zf)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Fo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Mr=-90,br=1;class cx extends on{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new qn(Mr,br,e,t);s.layers=this.layers,this.add(s);const r=new qn(Mr,br,e,t);r.layers=this.layers,this.add(r);const o=new qn(Mr,br,e,t);o.layers=this.layers,this.add(o);const a=new qn(Mr,br,e,t);a.layers=this.layers,this.add(a);const l=new qn(Mr,br,e,t);l.layers=this.layers,this.add(l);const c=new qn(Mr,br,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ol)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,m),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class bm extends bn{constructor(e,t,i,s,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:qr,super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ux extends tr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new bm(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:rn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ss(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:Qr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:Ms});r.uniforms.tEquirect.value=t;const o=new Ot(s,r),a=t.minFilter;return t.minFilter===xs&&(t.minFilter=rn),new cx(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}const uc=new Q,hx=new Q,fx=new ft;class bi{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=uc.subVectors(i,t).cross(hx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(uc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||fx.getNormalMatrix(e),s=this.coplanarPoint(uc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Os=new Qo,Ma=new Q;class vh{constructor(e=new bi,t=new bi,i=new bi,s=new bi,r=new bi,o=new bi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Wi){const i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],f=s[7],m=s[8],v=s[9],x=s[10],p=s[11],d=s[12],_=s[13],S=s[14],g=s[15];if(i[0].setComponents(l-r,f-c,p-m,g-d).normalize(),i[1].setComponents(l+r,f+c,p+m,g+d).normalize(),i[2].setComponents(l+o,f+u,p+v,g+_).normalize(),i[3].setComponents(l-o,f-u,p-v,g-_).normalize(),i[4].setComponents(l-a,f-h,p-x,g-S).normalize(),t===Wi)i[5].setComponents(l+a,f+h,p+x,g+S).normalize();else if(t===ol)i[5].setComponents(a,h,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(e){return Os.center.set(0,0,0),Os.radius=.7071067811865476,Os.applyMatrix4(e.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Ma.x=s.normal.x>0?e.max.x:e.min.x,Ma.y=s.normal.y>0?e.max.y:e.min.y,Ma.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Sm(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function dx(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((m,v)=>m.start-v.start);let f=0;for(let m=1;m<h.length;m++){const v=h[f],x=h[m];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++f,h[f]=x)}h.length=f+1;for(let m=0,v=h.length;m<v;m++){const x=h[m];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class un extends Cs{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,m=[],v=[],x=[],p=[];for(let d=0;d<u;d++){const _=d*f-o;for(let S=0;S<c;S++){const g=S*h-r;v.push(g,-_,0),x.push(0,0,1),p.push(S/a),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<a;_++){const S=_+c*d,g=_+c*(d+1),L=_+1+c*(d+1),T=_+1+c*d;m.push(S,g,T),m.push(g,L,T)}this.setIndex(m),this.setAttribute("position",new Js(v,3)),this.setAttribute("normal",new Js(x,3)),this.setAttribute("uv",new Js(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new un(e.width,e.height,e.widthSegments,e.heightSegments)}}var px=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mx=`#ifdef USE_ALPHAHASH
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
#endif`,gx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_x=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yx=`#ifdef USE_AOMAP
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
#endif`,Mx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bx=`#ifdef USE_BATCHING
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
#endif`,Sx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ex=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ax=`#ifdef USE_IRIDESCENCE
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
#endif`,Cx=`#ifdef USE_BUMPMAP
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
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ix=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ux=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ox=`#define PI 3.141592653589793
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
} // validated`,Bx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kx=`vec3 transformedNormal = objectNormal;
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
#endif`,zx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yx=`#ifdef USE_ENVMAP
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
#endif`,$x=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qx=`#ifdef USE_ENVMAP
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
#endif`,jx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kx=`#ifdef USE_ENVMAP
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
#endif`,Zx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ey=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ty=`#ifdef USE_GRADIENTMAP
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
}`,ny=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,iy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ry=`uniform bool receiveShadow;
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
#endif`,oy=`#ifdef USE_ENVMAP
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
#endif`,ay=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ly=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hy=`PhysicalMaterial material;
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
#endif`,fy=`struct PhysicalMaterial {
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
}`,dy=`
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
#endif`,py=`#if defined( RE_IndirectDiffuse )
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
#endif`,my=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_y=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,My=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,by=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sy=`#if defined( USE_POINTS_UV )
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
#endif`,wy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ey=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ty=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ay=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ry=`#ifdef USE_MORPHTARGETS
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
#endif`,Py=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ly=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Iy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ny=`#ifdef USE_NORMALMAP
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
#endif`,Oy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,By=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ky=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$y=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ky=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jy=`float getShadowMask() {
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
}`,Qy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eM=`#ifdef USE_SKINNING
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
#endif`,tM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nM=`#ifdef USE_SKINNING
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
#endif`,iM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,oM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,aM=`#ifdef USE_TRANSMISSION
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
#endif`,lM=`#ifdef USE_TRANSMISSION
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
#endif`,cM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pM=`uniform sampler2D t2D;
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
}`,mM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_M=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xM=`#include <common>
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
}`,yM=`#if DEPTH_PACKING == 3200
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
}`,MM=`#define DISTANCE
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
}`,bM=`#define DISTANCE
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
}`,SM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,EM=`uniform float scale;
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
}`,TM=`uniform vec3 diffuse;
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
}`,AM=`#include <common>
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
}`,CM=`uniform vec3 diffuse;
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
}`,RM=`#define LAMBERT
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
}`,PM=`#define LAMBERT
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
}`,DM=`#define MATCAP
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
}`,LM=`#define MATCAP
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
}`,IM=`#define NORMAL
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
}`,UM=`#define NORMAL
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
}`,FM=`#define PHONG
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
}`,NM=`#define PHONG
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
}`,OM=`#define STANDARD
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
}`,BM=`#define STANDARD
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
}`,kM=`#define TOON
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
}`,zM=`#define TOON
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
}`,HM=`uniform float size;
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
}`,VM=`uniform vec3 diffuse;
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
}`,GM=`#include <common>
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
}`,WM=`uniform vec3 color;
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
}`,XM=`uniform float rotation;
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
}`,YM=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:px,alphahash_pars_fragment:mx,alphamap_fragment:gx,alphamap_pars_fragment:vx,alphatest_fragment:_x,alphatest_pars_fragment:xx,aomap_fragment:yx,aomap_pars_fragment:Mx,batching_pars_vertex:bx,batching_vertex:Sx,begin_vertex:wx,beginnormal_vertex:Ex,bsdfs:Tx,iridescence_fragment:Ax,bumpmap_pars_fragment:Cx,clipping_planes_fragment:Rx,clipping_planes_pars_fragment:Px,clipping_planes_pars_vertex:Dx,clipping_planes_vertex:Lx,color_fragment:Ix,color_pars_fragment:Ux,color_pars_vertex:Fx,color_vertex:Nx,common:Ox,cube_uv_reflection_fragment:Bx,defaultnormal_vertex:kx,displacementmap_pars_vertex:zx,displacementmap_vertex:Hx,emissivemap_fragment:Vx,emissivemap_pars_fragment:Gx,colorspace_fragment:Wx,colorspace_pars_fragment:Xx,envmap_fragment:Yx,envmap_common_pars_fragment:$x,envmap_pars_fragment:qx,envmap_pars_vertex:jx,envmap_physical_pars_fragment:oy,envmap_vertex:Kx,fog_vertex:Zx,fog_pars_vertex:Jx,fog_fragment:Qx,fog_pars_fragment:ey,gradientmap_pars_fragment:ty,lightmap_pars_fragment:ny,lights_lambert_fragment:iy,lights_lambert_pars_fragment:sy,lights_pars_begin:ry,lights_toon_fragment:ay,lights_toon_pars_fragment:ly,lights_phong_fragment:cy,lights_phong_pars_fragment:uy,lights_physical_fragment:hy,lights_physical_pars_fragment:fy,lights_fragment_begin:dy,lights_fragment_maps:py,lights_fragment_end:my,logdepthbuf_fragment:gy,logdepthbuf_pars_fragment:vy,logdepthbuf_pars_vertex:_y,logdepthbuf_vertex:xy,map_fragment:yy,map_pars_fragment:My,map_particle_fragment:by,map_particle_pars_fragment:Sy,metalnessmap_fragment:wy,metalnessmap_pars_fragment:Ey,morphinstance_vertex:Ty,morphcolor_vertex:Ay,morphnormal_vertex:Cy,morphtarget_pars_vertex:Ry,morphtarget_vertex:Py,normal_fragment_begin:Dy,normal_fragment_maps:Ly,normal_pars_fragment:Iy,normal_pars_vertex:Uy,normal_vertex:Fy,normalmap_pars_fragment:Ny,clearcoat_normal_fragment_begin:Oy,clearcoat_normal_fragment_maps:By,clearcoat_pars_fragment:ky,iridescence_pars_fragment:zy,opaque_fragment:Hy,packing:Vy,premultiplied_alpha_fragment:Gy,project_vertex:Wy,dithering_fragment:Xy,dithering_pars_fragment:Yy,roughnessmap_fragment:$y,roughnessmap_pars_fragment:qy,shadowmap_pars_fragment:jy,shadowmap_pars_vertex:Ky,shadowmap_vertex:Zy,shadowmask_pars_fragment:Jy,skinbase_vertex:Qy,skinning_pars_vertex:eM,skinning_vertex:tM,skinnormal_vertex:nM,specularmap_fragment:iM,specularmap_pars_fragment:sM,tonemapping_fragment:rM,tonemapping_pars_fragment:oM,transmission_fragment:aM,transmission_pars_fragment:lM,uv_pars_fragment:cM,uv_pars_vertex:uM,uv_vertex:hM,worldpos_vertex:fM,background_vert:dM,background_frag:pM,backgroundCube_vert:mM,backgroundCube_frag:gM,cube_vert:vM,cube_frag:_M,depth_vert:xM,depth_frag:yM,distanceRGBA_vert:MM,distanceRGBA_frag:bM,equirect_vert:SM,equirect_frag:wM,linedashed_vert:EM,linedashed_frag:TM,meshbasic_vert:AM,meshbasic_frag:CM,meshlambert_vert:RM,meshlambert_frag:PM,meshmatcap_vert:DM,meshmatcap_frag:LM,meshnormal_vert:IM,meshnormal_frag:UM,meshphong_vert:FM,meshphong_frag:NM,meshphysical_vert:OM,meshphysical_frag:BM,meshtoon_vert:kM,meshtoon_frag:zM,points_vert:HM,points_frag:VM,shadow_vert:GM,shadow_frag:WM,sprite_vert:XM,sprite_frag:YM},We={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Si={basic:{uniforms:En([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:En([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new mt(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:En([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:En([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:En([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new mt(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:En([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:En([We.points,We.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:En([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:En([We.common,We.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:En([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:En([We.sprite,We.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:En([We.common,We.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:En([We.lights,We.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Si.physical={uniforms:En([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};const ba={r:0,b:0,g:0},Bs=new Ci,$M=new Dt;function qM(n,e,t,i,s,r,o){const a=new mt(0);let l=r===!0?0:1,c,u,h=null,f=0,m=null;function v(_){let S=_.isScene===!0?_.background:null;return S&&S.isTexture&&(S=(_.backgroundBlurriness>0?t:e).get(S)),S}function x(_){let S=!1;const g=v(_);g===null?d(a,l):g&&g.isColor&&(d(g,1),S=!0);const L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(_,S){const g=v(S);g&&(g.isCubeTexture||g.mapping===Rl)?(u===void 0&&(u=new Ot(new Ss(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:Qr(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Bs.copy(S.backgroundRotation),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),u.material.uniforms.envMap.value=g,u.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4($M.makeRotationFromEuler(Bs)),u.material.toneMapped=vt.getTransfer(g.colorSpace)!==Ct,(h!==g||f!==g.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,h=g,f=g.version,m=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new Ot(new un(2,2),new Jn({name:"BackgroundMaterial",uniforms:Qr(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=vt.getTransfer(g.colorSpace)!==Ct,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,m=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function d(_,S){_.getRGB(ba,ym(n)),i.buffers.color.setClear(ba.r,ba.g,ba.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(_,S=1){a.set(_),l=S,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,d(a,l)},render:x,addToRenderList:p}}function jM(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(M,R,I,N,X){let Y=!1;const q=h(N,I,R);r!==q&&(r=q,c(r.object)),Y=m(M,N,I,X),Y&&v(M,N,I,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,g(M,R,I,N),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function h(M,R,I){const N=I.wireframe===!0;let X=i[M.id];X===void 0&&(X={},i[M.id]=X);let Y=X[R.id];Y===void 0&&(Y={},X[R.id]=Y);let q=Y[N];return q===void 0&&(q=f(l()),Y[N]=q),q}function f(M){const R=[],I=[],N=[];for(let X=0;X<t;X++)R[X]=0,I[X]=0,N[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:N,object:M,attributes:{},index:null}}function m(M,R,I,N){const X=r.attributes,Y=R.attributes;let q=0;const te=I.getAttributes();for(const z in te)if(te[z].location>=0){const B=X[z];let J=Y[z];if(J===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),B===void 0||B.attribute!==J||J&&B.data!==J.data)return!0;q++}return r.attributesNum!==q||r.index!==N}function v(M,R,I,N){const X={},Y=R.attributes;let q=0;const te=I.getAttributes();for(const z in te)if(te[z].location>=0){let B=Y[z];B===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(B=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(B=M.instanceColor));const J={};J.attribute=B,B&&B.data&&(J.data=B.data),X[z]=J,q++}r.attributes=X,r.attributesNum=q,r.index=N}function x(){const M=r.newAttributes;for(let R=0,I=M.length;R<I;R++)M[R]=0}function p(M){d(M,0)}function d(M,R){const I=r.newAttributes,N=r.enabledAttributes,X=r.attributeDivisors;I[M]=1,N[M]===0&&(n.enableVertexAttribArray(M),N[M]=1),X[M]!==R&&(n.vertexAttribDivisor(M,R),X[M]=R)}function _(){const M=r.newAttributes,R=r.enabledAttributes;for(let I=0,N=R.length;I<N;I++)R[I]!==M[I]&&(n.disableVertexAttribArray(I),R[I]=0)}function S(M,R,I,N,X,Y,q){q===!0?n.vertexAttribIPointer(M,R,I,X,Y):n.vertexAttribPointer(M,R,I,N,X,Y)}function g(M,R,I,N){x();const X=N.attributes,Y=I.getAttributes(),q=R.defaultAttributeValues;for(const te in Y){const z=Y[te];if(z.location>=0){let re=X[te];if(re===void 0&&(te==="instanceMatrix"&&M.instanceMatrix&&(re=M.instanceMatrix),te==="instanceColor"&&M.instanceColor&&(re=M.instanceColor)),re!==void 0){const B=re.normalized,J=re.itemSize,W=e.get(re);if(W===void 0)continue;const de=W.buffer,ne=W.type,me=W.bytesPerElement,ye=ne===n.INT||ne===n.UNSIGNED_INT||re.gpuType===ah;if(re.isInterleavedBufferAttribute){const _e=re.data,Ge=_e.stride,Ye=re.offset;if(_e.isInstancedInterleavedBuffer){for(let $e=0;$e<z.locationSize;$e++)d(z.location+$e,_e.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let $e=0;$e<z.locationSize;$e++)p(z.location+$e);n.bindBuffer(n.ARRAY_BUFFER,de);for(let $e=0;$e<z.locationSize;$e++)S(z.location+$e,J/z.locationSize,ne,B,Ge*me,(Ye+J/z.locationSize*$e)*me,ye)}else{if(re.isInstancedBufferAttribute){for(let _e=0;_e<z.locationSize;_e++)d(z.location+_e,re.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let _e=0;_e<z.locationSize;_e++)p(z.location+_e);n.bindBuffer(n.ARRAY_BUFFER,de);for(let _e=0;_e<z.locationSize;_e++)S(z.location+_e,J/z.locationSize,ne,B,J*me,J/z.locationSize*_e*me,ye)}}else if(q!==void 0){const B=q[te];if(B!==void 0)switch(B.length){case 2:n.vertexAttrib2fv(z.location,B);break;case 3:n.vertexAttrib3fv(z.location,B);break;case 4:n.vertexAttrib4fv(z.location,B);break;default:n.vertexAttrib1fv(z.location,B)}}}}_()}function L(){P();for(const M in i){const R=i[M];for(const I in R){const N=R[I];for(const X in N)u(N[X].object),delete N[X];delete R[I]}delete i[M]}}function T(M){if(i[M.id]===void 0)return;const R=i[M.id];for(const I in R){const N=R[I];for(const X in N)u(N[X].object),delete N[X];delete R[I]}delete i[M.id]}function E(M){for(const R in i){const I=i[R];if(I[M.id]===void 0)continue;const N=I[M.id];for(const X in N)u(N[X].object),delete N[X];delete I[M.id]}}function P(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:y,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function KM(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let m=0;for(let v=0;v<h;v++)m+=u[v];t.update(m,i,1)}function l(c,u,h,f){if(h===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<c.length;v++)o(c[v],u[v],f[v]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let v=0;for(let x=0;x<h;x++)v+=u[x]*f[x];t.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ZM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==ri&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const P=E===Jo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==es&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Ei&&!P)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),g=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=v>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:g,vertexTextures:L,maxSamples:T}}function JM(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new bi,a=new ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const m=h.length!==0||f||i!==0||s;return s=f,i=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,m){const v=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,d=n.get(h);if(!s||v===null||v.length===0||r&&!p)r?u(null):c();else{const _=r?0:i,S=_*4;let g=d.clippingState||null;l.value=g,g=u(v,f,S,m);for(let L=0;L!==S;++L)g[L]=t[L];d.clippingState=g,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,m,v){const x=h!==null?h.length:0;let p=null;if(x!==0){if(p=l.value,v!==!0||p===null){const d=m+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<d)&&(p=new Float32Array(d));for(let S=0,g=m;S!==x;++S,g+=4)o.copy(h[S]).applyMatrix4(_,a),o.normal.toArray(p,g),p[g+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function QM(n){let e=new WeakMap;function t(o,a){return a===iu?o.mapping=qr:a===su&&(o.mapping=jr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===iu||a===su)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new ux(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}class Rs extends Mm{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ir=4,Vf=[.125,.215,.35,.446,.526,.582],Xs=20,hc=new Rs,Gf=new mt;let fc=null,dc=0,pc=0,mc=!1;const Hs=(1+Math.sqrt(5))/2,Sr=1/Hs,Wf=[new Q(-Hs,Sr,0),new Q(Hs,Sr,0),new Q(-Sr,0,Hs),new Q(Sr,0,Hs),new Q(0,Hs,-Sr),new Q(0,Hs,Sr),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)];class Xf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){fc=this._renderer.getRenderTarget(),dc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel(),mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$f(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fc,dc,pc),this._renderer.xr.enabled=mc,e.scissorTest=!1,Sa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qr||e.mapping===jr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fc=this._renderer.getRenderTarget(),dc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel(),mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:Jo,format:ri,colorSpace:so,depthBuffer:!1},s=Yf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yf(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=eb(r)),this._blurMaterial=tb(r,e,t)}return s}_compileMaterial(e){const t=new Ot(this._lodPlanes[0],e);this._renderer.compile(t,hc)}_sceneToCubeUV(e,t,i,s){const a=new qn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Gf),u.toneMapping=bs,u.autoClear=!1;const m=new Jr({name:"PMREM.Background",side:Nn,depthWrite:!1,depthTest:!1}),v=new Ot(new Ss,m);let x=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,x=!0):(m.color.copy(Gf),x=!0);for(let d=0;d<6;d++){const _=d%3;_===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):_===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));const S=this._cubeSize;Sa(s,_*S,d>2?S:0,S,S),u.setRenderTarget(s),x&&u.render(v,a),u.render(e,a)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===qr||e.mapping===jr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=qf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$f());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ot(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;Sa(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,hc)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Wf[(s-r-1)%Wf.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Ot(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Xs-1),x=r/v,p=isFinite(r)?1+Math.floor(u*x):Xs;p>Xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Xs}`);const d=[];let _=0;for(let E=0;E<Xs;++E){const P=E/x,y=Math.exp(-P*P/2);d.push(y),E===0?_+=y:E<p&&(_+=2*y)}for(let E=0;E<d.length;E++)d[E]=d[E]/_;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:S}=this;f.dTheta.value=v,f.mipInt.value=S-i;const g=this._sizeLods[s],L=3*g*(s>S-Ir?s-S+Ir:0),T=4*(this._cubeSize-g);Sa(t,L,T,3*g,2*g),l.setRenderTarget(t),l.render(h,hc)}}function eb(n){const e=[],t=[],i=[];let s=n;const r=n-Ir+1+Vf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Ir?l=Vf[o-n+Ir-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,v=6,x=3,p=2,d=1,_=new Float32Array(x*v*m),S=new Float32Array(p*v*m),g=new Float32Array(d*v*m);for(let T=0;T<m;T++){const E=T%3*2/3-1,P=T>2?0:-1,y=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];_.set(y,x*v*T),S.set(f,p*v*T);const M=[T,T,T,T,T,T];g.set(M,d*v*T)}const L=new Cs;L.setAttribute("position",new Zn(_,x)),L.setAttribute("uv",new Zn(S,p)),L.setAttribute("faceIndex",new Zn(g,d)),e.push(L),s>Ir&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Yf(n,e,t){const i=new tr(n,e,t);return i.texture.mapping=Rl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Sa(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function tb(n,e,t){const i=new Float32Array(Xs),s=new Q(0,1,0);return new Jn({name:"SphericalGaussianBlur",defines:{n:Xs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_h(),fragmentShader:`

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
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function $f(){return new Jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_h(),fragmentShader:`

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
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function qf(){return new Jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_h(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function _h(){return`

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
	`}function nb(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===iu||l===su,u=l===qr||l===jr;if(c||u){let h=e.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Xf(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const m=a.image;return c&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new Xf(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function ib(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Ao("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function sb(n,e,t,i){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const v in f.attributes)e.remove(f.attributes[v]);for(const v in f.morphAttributes){const x=f.morphAttributes[v];for(let p=0,d=x.length;p<d;p++)e.remove(x[p])}f.removeEventListener("dispose",o),delete s[f.id];const m=r.get(f);m&&(e.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(h){const f=h.attributes;for(const v in f)e.update(f[v],n.ARRAY_BUFFER);const m=h.morphAttributes;for(const v in m){const x=m[v];for(let p=0,d=x.length;p<d;p++)e.update(x[p],n.ARRAY_BUFFER)}}function c(h){const f=[],m=h.index,v=h.attributes.position;let x=0;if(m!==null){const _=m.array;x=m.version;for(let S=0,g=_.length;S<g;S+=3){const L=_[S+0],T=_[S+1],E=_[S+2];f.push(L,T,T,E,E,L)}}else if(v!==void 0){const _=v.array;x=v.version;for(let S=0,g=_.length/3-1;S<g;S+=3){const L=S+0,T=S+1,E=S+2;f.push(L,T,T,E,E,L)}}else return;const p=new(pm(f)?xm:_m)(f,1);p.version=x;const d=r.get(h);d&&e.remove(d),r.set(h,p)}function u(h){const f=r.get(h);if(f){const m=h.index;m!==null&&f.version<m.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function rb(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,m){n.drawElements(i,m,r,f*o),t.update(m,i,1)}function c(f,m,v){v!==0&&(n.drawElementsInstanced(i,m,r,f*o,v),t.update(m,i,v))}function u(f,m,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,f,0,v);let p=0;for(let d=0;d<v;d++)p+=m[d];t.update(p,i,1)}function h(f,m,v,x){if(v===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)c(f[d]/o,m[d],x[d]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,r,f,0,x,0,v);let d=0;for(let _=0;_<v;_++)d+=m[_]*x[_];t.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function ob(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ab(n,e,t){const i=new WeakMap,s=new Ht;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let M=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",M)};var m=M;f!==void 0&&f.texture.dispose();const v=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let g=0;v===!0&&(g=1),x===!0&&(g=2),p===!0&&(g=3);let L=a.attributes.position.count*g,T=1;L>e.maxTextureSize&&(T=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);const E=new Float32Array(L*T*4*h),P=new gm(E,L,T,h);P.type=Ei,P.needsUpdate=!0;const y=g*4;for(let R=0;R<h;R++){const I=d[R],N=_[R],X=S[R],Y=L*T*4*R;for(let q=0;q<I.count;q++){const te=q*y;v===!0&&(s.fromBufferAttribute(I,q),E[Y+te+0]=s.x,E[Y+te+1]=s.y,E[Y+te+2]=s.z,E[Y+te+3]=0),x===!0&&(s.fromBufferAttribute(N,q),E[Y+te+4]=s.x,E[Y+te+5]=s.y,E[Y+te+6]=s.z,E[Y+te+7]=0),p===!0&&(s.fromBufferAttribute(X,q),E[Y+te+8]=s.x,E[Y+te+9]=s.y,E[Y+te+10]=s.z,E[Y+te+11]=X.itemSize===4?s.w:1)}}f={count:h,texture:P,size:new ot(L,T)},i.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let v=0;for(let p=0;p<c.length;p++)v+=c[p];const x=a.morphTargetsRelative?1:1-v;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function lb(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}class wm extends bn{constructor(e,t,i,s,r,o,a,l,c,u=Gr){if(u!==Gr&&u!==Zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Gr&&(i=er),i===void 0&&u===Zr&&(i=Kr),super(null,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Gn,this.minFilter=l!==void 0?l:Gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Em=new bn,jf=new wm(1,1),Tm=new gm,Am=new q_,Cm=new bm,Kf=[],Zf=[],Jf=new Float32Array(16),Qf=new Float32Array(9),ed=new Float32Array(4);function oo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Kf[s];if(r===void 0&&(r=new Float32Array(s),Kf[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Dl(n,e){let t=Zf[e];t===void 0&&(t=new Int32Array(e),Zf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function cb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ub(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2fv(this.addr,e),Qt(t,e)}}function hb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;n.uniform3fv(this.addr,e),Qt(t,e)}}function fb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4fv(this.addr,e),Qt(t,e)}}function db(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,i))return;ed.set(i),n.uniformMatrix2fv(this.addr,!1,ed),Qt(t,i)}}function pb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,i))return;Qf.set(i),n.uniformMatrix3fv(this.addr,!1,Qf),Qt(t,i)}}function mb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,i))return;Jf.set(i),n.uniformMatrix4fv(this.addr,!1,Jf),Qt(t,i)}}function gb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function vb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2iv(this.addr,e),Qt(t,e)}}function _b(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3iv(this.addr,e),Qt(t,e)}}function xb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4iv(this.addr,e),Qt(t,e)}}function yb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Mb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2uiv(this.addr,e),Qt(t,e)}}function bb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3uiv(this.addr,e),Qt(t,e)}}function Sb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4uiv(this.addr,e),Qt(t,e)}}function wb(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(jf.compareFunction=dm,r=jf):r=Em,t.setTexture2D(e||r,s)}function Eb(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Am,s)}function Tb(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Cm,s)}function Ab(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Tm,s)}function Cb(n){switch(n){case 5126:return cb;case 35664:return ub;case 35665:return hb;case 35666:return fb;case 35674:return db;case 35675:return pb;case 35676:return mb;case 5124:case 35670:return gb;case 35667:case 35671:return vb;case 35668:case 35672:return _b;case 35669:case 35673:return xb;case 5125:return yb;case 36294:return Mb;case 36295:return bb;case 36296:return Sb;case 35678:case 36198:case 36298:case 36306:case 35682:return wb;case 35679:case 36299:case 36307:return Eb;case 35680:case 36300:case 36308:case 36293:return Tb;case 36289:case 36303:case 36311:case 36292:return Ab}}function Rb(n,e){n.uniform1fv(this.addr,e)}function Pb(n,e){const t=oo(e,this.size,2);n.uniform2fv(this.addr,t)}function Db(n,e){const t=oo(e,this.size,3);n.uniform3fv(this.addr,t)}function Lb(n,e){const t=oo(e,this.size,4);n.uniform4fv(this.addr,t)}function Ib(n,e){const t=oo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ub(n,e){const t=oo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Fb(n,e){const t=oo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Nb(n,e){n.uniform1iv(this.addr,e)}function Ob(n,e){n.uniform2iv(this.addr,e)}function Bb(n,e){n.uniform3iv(this.addr,e)}function kb(n,e){n.uniform4iv(this.addr,e)}function zb(n,e){n.uniform1uiv(this.addr,e)}function Hb(n,e){n.uniform2uiv(this.addr,e)}function Vb(n,e){n.uniform3uiv(this.addr,e)}function Gb(n,e){n.uniform4uiv(this.addr,e)}function Wb(n,e,t){const i=this.cache,s=e.length,r=Dl(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Em,r[o])}function Xb(n,e,t){const i=this.cache,s=e.length,r=Dl(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Am,r[o])}function Yb(n,e,t){const i=this.cache,s=e.length,r=Dl(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Cm,r[o])}function $b(n,e,t){const i=this.cache,s=e.length,r=Dl(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Tm,r[o])}function qb(n){switch(n){case 5126:return Rb;case 35664:return Pb;case 35665:return Db;case 35666:return Lb;case 35674:return Ib;case 35675:return Ub;case 35676:return Fb;case 5124:case 35670:return Nb;case 35667:case 35671:return Ob;case 35668:case 35672:return Bb;case 35669:case 35673:return kb;case 5125:return zb;case 36294:return Hb;case 36295:return Vb;case 36296:return Gb;case 35678:case 36198:case 36298:case 36306:case 35682:return Wb;case 35679:case 36299:case 36307:return Xb;case 35680:case 36300:case 36308:case 36293:return Yb;case 36289:case 36303:case 36311:case 36292:return $b}}class jb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Cb(t.type)}}class Kb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qb(t.type)}}class Zb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const gc=/(\w+)(\])?(\[|\.)?/g;function td(n,e){n.seq.push(e),n.map[e.id]=e}function Jb(n,e,t){const i=n.name,s=i.length;for(gc.lastIndex=0;;){const r=gc.exec(i),o=gc.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){td(t,c===void 0?new jb(a,n,e):new Kb(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Zb(a),td(t,h)),t=h}}}class ja{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Jb(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function nd(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Qb=37297;let eS=0;function tS(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const id=new ft;function nS(n){vt._getMatrix(id,vt.workingColorSpace,n);const e=`mat3( ${id.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(n)){case Pl:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function sd(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+tS(n.getShaderSource(e),o)}else return s}function iS(n,e){const t=nS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function sS(n,e){let t;switch(e){case o_:t="Linear";break;case a_:t="Reinhard";break;case l_:t="Cineon";break;case c_:t="ACESFilmic";break;case h_:t="AgX";break;case f_:t="Neutral";break;case u_:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const wa=new Q;function rS(){vt.getLuminanceCoefficients(wa);const n=wa.x.toFixed(4),e=wa.y.toFixed(4),t=wa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Co).join(`
`)}function aS(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function lS(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Co(n){return n!==""}function rd(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function od(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const cS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fu(n){return n.replace(cS,hS)}const uS=new Map;function hS(n,e){let t=pt[e];if(t===void 0){const i=uS.get(e);if(i!==void 0)t=pt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Fu(t)}const fS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ad(n){return n.replace(fS,dS)}function dS(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ld(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function pS(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===tm?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===k0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ki&&(e="SHADOWMAP_TYPE_VSM"),e}function mS(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case qr:case jr:e="ENVMAP_TYPE_CUBE";break;case Rl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function gS(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case jr:e="ENVMAP_MODE_REFRACTION";break}return e}function vS(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case oh:e="ENVMAP_BLENDING_MULTIPLY";break;case s_:e="ENVMAP_BLENDING_MIX";break;case r_:e="ENVMAP_BLENDING_ADD";break}return e}function _S(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function xS(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=pS(t),c=mS(t),u=gS(t),h=vS(t),f=_S(t),m=oS(t),v=aS(r),x=s.createProgram();let p,d,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Co).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Co).join(`
`),d.length>0&&(d+=`
`)):(p=[ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Co).join(`
`),d=[ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bs?"#define TONE_MAPPING":"",t.toneMapping!==bs?pt.tonemapping_pars_fragment:"",t.toneMapping!==bs?sS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,iS("linearToOutputTexel",t.outputColorSpace),rS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Co).join(`
`)),o=Fu(o),o=rd(o,t),o=od(o,t),a=Fu(a),a=rd(a,t),a=od(a,t),o=ad(o),a=ad(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===yf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const S=_+p+o,g=_+d+a,L=nd(s,s.VERTEX_SHADER,S),T=nd(s,s.FRAGMENT_SHADER,g);s.attachShader(x,L),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(R){if(n.debug.checkShaderErrors){const I=s.getProgramInfoLog(x).trim(),N=s.getShaderInfoLog(L).trim(),X=s.getShaderInfoLog(T).trim();let Y=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,L,T);else{const te=sd(s,L,"vertex"),z=sd(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+te+`
`+z)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(N===""||X==="")&&(q=!1);q&&(R.diagnostics={runnable:Y,programLog:I,vertexShader:{log:N,prefix:p},fragmentShader:{log:X,prefix:d}})}s.deleteShader(L),s.deleteShader(T),P=new ja(s,x),y=lS(s,x)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Qb)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=eS++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=T,this}let yS=0;class MS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new bS(e),t.set(e,i)),i}}class bS{constructor(e){this.id=yS++,this.code=e,this.usedTimes=0}}function SS(n,e,t,i,s,r,o){const a=new gh,l=new MS,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,M,R,I,N){const X=I.fog,Y=N.geometry,q=y.isMeshStandardMaterial?I.environment:null,te=(y.isMeshStandardMaterial?t:e).get(y.envMap||q),z=te&&te.mapping===Rl?te.image.height:null,re=v[y.type];y.precision!==null&&(m=s.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const B=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,J=B!==void 0?B.length:0;let W=0;Y.morphAttributes.position!==void 0&&(W=1),Y.morphAttributes.normal!==void 0&&(W=2),Y.morphAttributes.color!==void 0&&(W=3);let de,ne,me,ye;if(re){const we=Si[re];de=we.vertexShader,ne=we.fragmentShader}else de=y.vertexShader,ne=y.fragmentShader,l.update(y),me=l.getVertexShaderID(y),ye=l.getFragmentShaderID(y);const _e=n.getRenderTarget(),Ge=n.state.buffers.depth.getReversed(),Ye=N.isInstancedMesh===!0,$e=N.isBatchedMesh===!0,Se=!!y.map,D=!!y.matcap,F=!!te,C=!!y.aoMap,ge=!!y.lightMap,oe=!!y.bumpMap,le=!!y.normalMap,pe=!!y.displacementMap,ve=!!y.emissiveMap,he=!!y.metalnessMap,w=!!y.roughnessMap,b=y.anisotropy>0,U=y.clearcoat>0,V=y.dispersion>0,ee=y.iridescence>0,se=y.sheen>0,Pe=y.transmission>0,Ee=b&&!!y.anisotropyMap,Ie=U&&!!y.clearcoatMap,je=U&&!!y.clearcoatNormalMap,Te=U&&!!y.clearcoatRoughnessMap,Ne=ee&&!!y.iridescenceMap,k=ee&&!!y.iridescenceThicknessMap,G=se&&!!y.sheenColorMap,K=se&&!!y.sheenRoughnessMap,De=!!y.specularMap,Be=!!y.specularColorMap,qe=!!y.specularIntensityMap,H=Pe&&!!y.transmissionMap,Ae=Pe&&!!y.thicknessMap,fe=!!y.gradientMap,Me=!!y.alphaMap,Fe=y.alphaTest>0,ze=!!y.alphaHash,tt=!!y.extensions;let j=bs;y.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(j=n.toneMapping);const be={shaderID:re,shaderType:y.type,shaderName:y.name,vertexShader:de,fragmentShader:ne,defines:y.defines,customVertexShaderID:me,customFragmentShaderID:ye,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:$e,batchingColor:$e&&N._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&N.instanceColor!==null,instancingMorph:Ye&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:_e===null?n.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:so,alphaToCoverage:!!y.alphaToCoverage,map:Se,matcap:D,envMap:F,envMapMode:F&&te.mapping,envMapCubeUVHeight:z,aoMap:C,lightMap:ge,bumpMap:oe,normalMap:le,displacementMap:f&&pe,emissiveMap:ve,normalMapObjectSpace:le&&y.normalMapType===g_,normalMapTangentSpace:le&&y.normalMapType===fm,metalnessMap:he,roughnessMap:w,anisotropy:b,anisotropyMap:Ee,clearcoat:U,clearcoatMap:Ie,clearcoatNormalMap:je,clearcoatRoughnessMap:Te,dispersion:V,iridescence:ee,iridescenceMap:Ne,iridescenceThicknessMap:k,sheen:se,sheenColorMap:G,sheenRoughnessMap:K,specularMap:De,specularColorMap:Be,specularIntensityMap:qe,transmission:Pe,transmissionMap:H,thicknessMap:Ae,gradientMap:fe,opaque:y.transparent===!1&&y.blending===Vr&&y.alphaToCoverage===!1,alphaMap:Me,alphaTest:Fe,alphaHash:ze,combine:y.combine,mapUv:Se&&x(y.map.channel),aoMapUv:C&&x(y.aoMap.channel),lightMapUv:ge&&x(y.lightMap.channel),bumpMapUv:oe&&x(y.bumpMap.channel),normalMapUv:le&&x(y.normalMap.channel),displacementMapUv:pe&&x(y.displacementMap.channel),emissiveMapUv:ve&&x(y.emissiveMap.channel),metalnessMapUv:he&&x(y.metalnessMap.channel),roughnessMapUv:w&&x(y.roughnessMap.channel),anisotropyMapUv:Ee&&x(y.anisotropyMap.channel),clearcoatMapUv:Ie&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:je&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:k&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:G&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:K&&x(y.sheenRoughnessMap.channel),specularMapUv:De&&x(y.specularMap.channel),specularColorMapUv:Be&&x(y.specularColorMap.channel),specularIntensityMapUv:qe&&x(y.specularIntensityMap.channel),transmissionMapUv:H&&x(y.transmissionMap.channel),thicknessMapUv:Ae&&x(y.thicknessMap.channel),alphaMapUv:Me&&x(y.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(le||b),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!Y.attributes.uv&&(Se||Me),fog:!!X,useFog:y.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ge,skinning:N.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:W,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:j,decodeVideoTexture:Se&&y.map.isVideoTexture===!0&&vt.getTransfer(y.map.colorSpace)===Ct,decodeVideoTextureEmissive:ve&&y.emissiveMap.isVideoTexture===!0&&vt.getTransfer(y.emissiveMap.colorSpace)===Ct,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ii,flipSided:y.side===Nn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:tt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&y.extensions.multiDraw===!0||$e)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return be.vertexUv1s=c.has(1),be.vertexUv2s=c.has(2),be.vertexUv3s=c.has(3),c.clear(),be}function d(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const R in y.defines)M.push(R),M.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(_(M,y),S(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function _(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function S(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function g(y){const M=v[y.type];let R;if(M){const I=Si[M];R=ox.clone(I.uniforms)}else R=y.uniforms;return R}function L(y,M){let R;for(let I=0,N=u.length;I<N;I++){const X=u[I];if(X.cacheKey===M){R=X,++R.usedTimes;break}}return R===void 0&&(R=new xS(n,M,y,r),u.push(R)),R}function T(y){if(--y.usedTimes===0){const M=u.indexOf(y);u[M]=u[u.length-1],u.pop(),y.destroy()}}function E(y){l.remove(y)}function P(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:g,acquireProgram:L,releaseProgram:T,releaseShaderCache:E,programs:u,dispose:P}}function wS(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function ES(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function cd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ud(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,f,m,v,x,p){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:m,groupOrder:v,renderOrder:h.renderOrder,z:x,group:p},n[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=m,d.groupOrder=v,d.renderOrder=h.renderOrder,d.z=x,d.group=p),e++,d}function a(h,f,m,v,x,p){const d=o(h,f,m,v,x,p);m.transmission>0?i.push(d):m.transparent===!0?s.push(d):t.push(d)}function l(h,f,m,v,x,p){const d=o(h,f,m,v,x,p);m.transmission>0?i.unshift(d):m.transparent===!0?s.unshift(d):t.unshift(d)}function c(h,f){t.length>1&&t.sort(h||ES),i.length>1&&i.sort(f||cd),s.length>1&&s.sort(f||cd)}function u(){for(let h=e,f=n.length;h<f;h++){const m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function TS(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new ud,n.set(i,[o])):s>=r.length?(o=new ud,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function AS(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Q,color:new mt};break;case"SpotLight":t={position:new Q,direction:new Q,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":t={color:new mt,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return n[e.id]=t,t}}}function CS(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let RS=0;function PS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function DS(n){const e=new AS,t=CS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Q);const s=new Q,r=new Dt,o=new Dt;function a(c){let u=0,h=0,f=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let m=0,v=0,x=0,p=0,d=0,_=0,S=0,g=0,L=0,T=0,E=0;c.sort(PS);for(let y=0,M=c.length;y<M;y++){const R=c[y],I=R.color,N=R.intensity,X=R.distance,Y=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=I.r*N,h+=I.g*N,f+=I.b*N;else if(R.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(R.sh.coefficients[q],N);E++}else if(R.isDirectionalLight){const q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const te=R.shadow,z=t.get(R);z.shadowIntensity=te.intensity,z.shadowBias=te.bias,z.shadowNormalBias=te.normalBias,z.shadowRadius=te.radius,z.shadowMapSize=te.mapSize,i.directionalShadow[m]=z,i.directionalShadowMap[m]=Y,i.directionalShadowMatrix[m]=R.shadow.matrix,_++}i.directional[m]=q,m++}else if(R.isSpotLight){const q=e.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(I).multiplyScalar(N),q.distance=X,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,i.spot[x]=q;const te=R.shadow;if(R.map&&(i.spotLightMap[L]=R.map,L++,te.updateMatrices(R),R.castShadow&&T++),i.spotLightMatrix[x]=te.matrix,R.castShadow){const z=t.get(R);z.shadowIntensity=te.intensity,z.shadowBias=te.bias,z.shadowNormalBias=te.normalBias,z.shadowRadius=te.radius,z.shadowMapSize=te.mapSize,i.spotShadow[x]=z,i.spotShadowMap[x]=Y,g++}x++}else if(R.isRectAreaLight){const q=e.get(R);q.color.copy(I).multiplyScalar(N),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),i.rectArea[p]=q,p++}else if(R.isPointLight){const q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){const te=R.shadow,z=t.get(R);z.shadowIntensity=te.intensity,z.shadowBias=te.bias,z.shadowNormalBias=te.normalBias,z.shadowRadius=te.radius,z.shadowMapSize=te.mapSize,z.shadowCameraNear=te.camera.near,z.shadowCameraFar=te.camera.far,i.pointShadow[v]=z,i.pointShadowMap[v]=Y,i.pointShadowMatrix[v]=R.shadow.matrix,S++}i.point[v]=q,v++}else if(R.isHemisphereLight){const q=e.get(R);q.skyColor.copy(R.color).multiplyScalar(N),q.groundColor.copy(R.groundColor).multiplyScalar(N),i.hemi[d]=q,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=We.LTC_FLOAT_1,i.rectAreaLTC2=We.LTC_FLOAT_2):(i.rectAreaLTC1=We.LTC_HALF_1,i.rectAreaLTC2=We.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const P=i.hash;(P.directionalLength!==m||P.pointLength!==v||P.spotLength!==x||P.rectAreaLength!==p||P.hemiLength!==d||P.numDirectionalShadows!==_||P.numPointShadows!==S||P.numSpotShadows!==g||P.numSpotMaps!==L||P.numLightProbes!==E)&&(i.directional.length=m,i.spot.length=x,i.rectArea.length=p,i.point.length=v,i.hemi.length=d,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=g,i.spotShadowMap.length=g,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=g+L-T,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=E,P.directionalLength=m,P.pointLength=v,P.spotLength=x,P.rectAreaLength=p,P.hemiLength=d,P.numDirectionalShadows=_,P.numPointShadows=S,P.numSpotShadows=g,P.numSpotMaps=L,P.numLightProbes=E,i.version=RS++)}function l(c,u){let h=0,f=0,m=0,v=0,x=0;const p=u.matrixWorldInverse;for(let d=0,_=c.length;d<_;d++){const S=c[d];if(S.isDirectionalLight){const g=i.directional[h];g.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(p),h++}else if(S.isSpotLight){const g=i.spot[m];g.position.setFromMatrixPosition(S.matrixWorld),g.position.applyMatrix4(p),g.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(p),m++}else if(S.isRectAreaLight){const g=i.rectArea[v];g.position.setFromMatrixPosition(S.matrixWorld),g.position.applyMatrix4(p),o.identity(),r.copy(S.matrixWorld),r.premultiply(p),o.extractRotation(r),g.halfWidth.set(S.width*.5,0,0),g.halfHeight.set(0,S.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),v++}else if(S.isPointLight){const g=i.point[f];g.position.setFromMatrixPosition(S.matrixWorld),g.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){const g=i.hemi[x];g.direction.setFromMatrixPosition(S.matrixWorld),g.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:i}}function hd(n){const e=new DS(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function LS(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new hd(n),e.set(s,[a])):r>=o.length?(a=new hd(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}class IS extends ro{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=p_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class US extends ro{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const FS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,NS=`uniform sampler2D shadow_pass;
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
}`;function OS(n,e,t){let i=new vh;const s=new ot,r=new ot,o=new Ht,a=new IS({depthPacking:m_}),l=new US,c={},u=t.maxTextureSize,h={[Qi]:Nn,[Nn]:Qi,[ii]:ii},f=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:FS,fragmentShader:NS}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const v=new Cs;v.setAttribute("position",new Zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ot(v,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tm;let d=this.type;this.render=function(T,E,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const y=n.getRenderTarget(),M=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Ms),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const N=d!==ki&&this.type===ki,X=d===ki&&this.type!==ki;for(let Y=0,q=T.length;Y<q;Y++){const te=T[Y],z=te.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const re=z.getFrameExtents();if(s.multiply(re),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/re.x),s.x=r.x*re.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/re.y),s.y=r.y*re.y,z.mapSize.y=r.y)),z.map===null||N===!0||X===!0){const J=this.type!==ki?{minFilter:Gn,magFilter:Gn}:{};z.map!==null&&z.map.dispose(),z.map=new tr(s.x,s.y,J),z.map.texture.name=te.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();const B=z.getViewportCount();for(let J=0;J<B;J++){const W=z.getViewport(J);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),I.viewport(o),z.updateMatrices(te,J),i=z.getFrustum(),g(E,P,z.camera,te,this.type)}z.isPointLightShadow!==!0&&this.type===ki&&_(z,P),z.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(y,M,R)};function _(T,E){const P=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new tr(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(E,null,P,f,x,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(E,null,P,m,x,null)}function S(T,E,P,y){let M=null;const R=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)M=R;else if(M=P.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const I=M.uuid,N=E.uuid;let X=c[I];X===void 0&&(X={},c[I]=X);let Y=X[N];Y===void 0&&(Y=M.clone(),X[N]=Y,E.addEventListener("dispose",L)),M=Y}if(M.visible=E.visible,M.wireframe=E.wireframe,y===ki?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:h[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const I=n.properties.get(M);I.light=P}return M}function g(T,E,P,y,M){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===ki)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);const N=e.update(T),X=T.material;if(Array.isArray(X)){const Y=N.groups;for(let q=0,te=Y.length;q<te;q++){const z=Y[q],re=X[z.materialIndex];if(re&&re.visible){const B=S(T,re,y,M);T.onBeforeShadow(n,T,E,P,N,B,z),n.renderBufferDirect(P,null,N,B,T,z),T.onAfterShadow(n,T,E,P,N,B,z)}}}else if(X.visible){const Y=S(T,X,y,M);T.onBeforeShadow(n,T,E,P,N,Y,null),n.renderBufferDirect(P,null,N,Y,T,null),T.onAfterShadow(n,T,E,P,N,Y,null)}}const I=T.children;for(let N=0,X=I.length;N<X;N++)g(I[N],E,P,y,M)}function L(T){T.target.removeEventListener("dispose",L);for(const P in c){const y=c[P],M=T.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}const BS={[Kc]:Zc,[Jc]:tu,[Qc]:nu,[$r]:eu,[Zc]:Kc,[tu]:Jc,[nu]:Qc,[eu]:$r};function kS(n,e){function t(){let H=!1;const Ae=new Ht;let fe=null;const Me=new Ht(0,0,0,0);return{setMask:function(Fe){fe!==Fe&&!H&&(n.colorMask(Fe,Fe,Fe,Fe),fe=Fe)},setLocked:function(Fe){H=Fe},setClear:function(Fe,ze,tt,j,be){be===!0&&(Fe*=j,ze*=j,tt*=j),Ae.set(Fe,ze,tt,j),Me.equals(Ae)===!1&&(n.clearColor(Fe,ze,tt,j),Me.copy(Ae))},reset:function(){H=!1,fe=null,Me.set(-1,0,0,0)}}}function i(){let H=!1,Ae=!1,fe=null,Me=null,Fe=null;return{setReversed:function(ze){if(Ae!==ze){const tt=e.get("EXT_clip_control");Ae?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT);const j=Fe;Fe=null,this.setClear(j)}Ae=ze},getReversed:function(){return Ae},setTest:function(ze){ze?_e(n.DEPTH_TEST):Ge(n.DEPTH_TEST)},setMask:function(ze){fe!==ze&&!H&&(n.depthMask(ze),fe=ze)},setFunc:function(ze){if(Ae&&(ze=BS[ze]),Me!==ze){switch(ze){case Kc:n.depthFunc(n.NEVER);break;case Zc:n.depthFunc(n.ALWAYS);break;case Jc:n.depthFunc(n.LESS);break;case $r:n.depthFunc(n.LEQUAL);break;case Qc:n.depthFunc(n.EQUAL);break;case eu:n.depthFunc(n.GEQUAL);break;case tu:n.depthFunc(n.GREATER);break;case nu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=ze}},setLocked:function(ze){H=ze},setClear:function(ze){Fe!==ze&&(Ae&&(ze=1-ze),n.clearDepth(ze),Fe=ze)},reset:function(){H=!1,fe=null,Me=null,Fe=null,Ae=!1}}}function s(){let H=!1,Ae=null,fe=null,Me=null,Fe=null,ze=null,tt=null,j=null,be=null;return{setTest:function(we){H||(we?_e(n.STENCIL_TEST):Ge(n.STENCIL_TEST))},setMask:function(we){Ae!==we&&!H&&(n.stencilMask(we),Ae=we)},setFunc:function(we,Ve,Qe){(fe!==we||Me!==Ve||Fe!==Qe)&&(n.stencilFunc(we,Ve,Qe),fe=we,Me=Ve,Fe=Qe)},setOp:function(we,Ve,Qe){(ze!==we||tt!==Ve||j!==Qe)&&(n.stencilOp(we,Ve,Qe),ze=we,tt=Ve,j=Qe)},setLocked:function(we){H=we},setClear:function(we){be!==we&&(n.clearStencil(we),be=we)},reset:function(){H=!1,Ae=null,fe=null,Me=null,Fe=null,ze=null,tt=null,j=null,be=null}}}const r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,m=[],v=null,x=!1,p=null,d=null,_=null,S=null,g=null,L=null,T=null,E=new mt(0,0,0),P=0,y=!1,M=null,R=null,I=null,N=null,X=null;const Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,te=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(z)[1]),q=te>=1):z.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),q=te>=2);let re=null,B={};const J=n.getParameter(n.SCISSOR_BOX),W=n.getParameter(n.VIEWPORT),de=new Ht().fromArray(J),ne=new Ht().fromArray(W);function me(H,Ae,fe,Me){const Fe=new Uint8Array(4),ze=n.createTexture();n.bindTexture(H,ze),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let tt=0;tt<fe;tt++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(Ae,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,Fe):n.texImage2D(Ae+tt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Fe);return ze}const ye={};ye[n.TEXTURE_2D]=me(n.TEXTURE_2D,n.TEXTURE_2D,1),ye[n.TEXTURE_CUBE_MAP]=me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[n.TEXTURE_2D_ARRAY]=me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ye[n.TEXTURE_3D]=me(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_e(n.DEPTH_TEST),o.setFunc($r),oe(!1),le(mf),_e(n.CULL_FACE),C(Ms);function _e(H){u[H]!==!0&&(n.enable(H),u[H]=!0)}function Ge(H){u[H]!==!1&&(n.disable(H),u[H]=!1)}function Ye(H,Ae){return h[H]!==Ae?(n.bindFramebuffer(H,Ae),h[H]=Ae,H===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Ae),H===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Ae),!0):!1}function $e(H,Ae){let fe=m,Me=!1;if(H){fe=f.get(Ae),fe===void 0&&(fe=[],f.set(Ae,fe));const Fe=H.textures;if(fe.length!==Fe.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let ze=0,tt=Fe.length;ze<tt;ze++)fe[ze]=n.COLOR_ATTACHMENT0+ze;fe.length=Fe.length,Me=!0}}else fe[0]!==n.BACK&&(fe[0]=n.BACK,Me=!0);Me&&n.drawBuffers(fe)}function Se(H){return v!==H?(n.useProgram(H),v=H,!0):!1}const D={[Ws]:n.FUNC_ADD,[H0]:n.FUNC_SUBTRACT,[V0]:n.FUNC_REVERSE_SUBTRACT};D[G0]=n.MIN,D[W0]=n.MAX;const F={[X0]:n.ZERO,[Y0]:n.ONE,[$0]:n.SRC_COLOR,[qc]:n.SRC_ALPHA,[Q0]:n.SRC_ALPHA_SATURATE,[Z0]:n.DST_COLOR,[j0]:n.DST_ALPHA,[q0]:n.ONE_MINUS_SRC_COLOR,[jc]:n.ONE_MINUS_SRC_ALPHA,[J0]:n.ONE_MINUS_DST_COLOR,[K0]:n.ONE_MINUS_DST_ALPHA,[e_]:n.CONSTANT_COLOR,[t_]:n.ONE_MINUS_CONSTANT_COLOR,[n_]:n.CONSTANT_ALPHA,[i_]:n.ONE_MINUS_CONSTANT_ALPHA};function C(H,Ae,fe,Me,Fe,ze,tt,j,be,we){if(H===Ms){x===!0&&(Ge(n.BLEND),x=!1);return}if(x===!1&&(_e(n.BLEND),x=!0),H!==z0){if(H!==p||we!==y){if((d!==Ws||g!==Ws)&&(n.blendEquation(n.FUNC_ADD),d=Ws,g=Ws),we)switch(H){case Vr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gf:n.blendFunc(n.ONE,n.ONE);break;case vf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _f:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gf:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case vf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _f:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}_=null,S=null,L=null,T=null,E.set(0,0,0),P=0,p=H,y=we}return}Fe=Fe||Ae,ze=ze||fe,tt=tt||Me,(Ae!==d||Fe!==g)&&(n.blendEquationSeparate(D[Ae],D[Fe]),d=Ae,g=Fe),(fe!==_||Me!==S||ze!==L||tt!==T)&&(n.blendFuncSeparate(F[fe],F[Me],F[ze],F[tt]),_=fe,S=Me,L=ze,T=tt),(j.equals(E)===!1||be!==P)&&(n.blendColor(j.r,j.g,j.b,be),E.copy(j),P=be),p=H,y=!1}function ge(H,Ae){H.side===ii?Ge(n.CULL_FACE):_e(n.CULL_FACE);let fe=H.side===Nn;Ae&&(fe=!fe),oe(fe),H.blending===Vr&&H.transparent===!1?C(Ms):C(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);const Me=H.stencilWrite;a.setTest(Me),Me&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ve(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?_e(n.SAMPLE_ALPHA_TO_COVERAGE):Ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function oe(H){M!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),M=H)}function le(H){H!==O0?(_e(n.CULL_FACE),H!==R&&(H===mf?n.cullFace(n.BACK):H===B0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ge(n.CULL_FACE),R=H}function pe(H){H!==I&&(q&&n.lineWidth(H),I=H)}function ve(H,Ae,fe){H?(_e(n.POLYGON_OFFSET_FILL),(N!==Ae||X!==fe)&&(n.polygonOffset(Ae,fe),N=Ae,X=fe)):Ge(n.POLYGON_OFFSET_FILL)}function he(H){H?_e(n.SCISSOR_TEST):Ge(n.SCISSOR_TEST)}function w(H){H===void 0&&(H=n.TEXTURE0+Y-1),re!==H&&(n.activeTexture(H),re=H)}function b(H,Ae,fe){fe===void 0&&(re===null?fe=n.TEXTURE0+Y-1:fe=re);let Me=B[fe];Me===void 0&&(Me={type:void 0,texture:void 0},B[fe]=Me),(Me.type!==H||Me.texture!==Ae)&&(re!==fe&&(n.activeTexture(fe),re=fe),n.bindTexture(H,Ae||ye[H]),Me.type=H,Me.texture=Ae)}function U(){const H=B[re];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function V(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ee(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function se(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Pe(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ee(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ie(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function je(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Te(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ne(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function k(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function G(H){de.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),de.copy(H))}function K(H){ne.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),ne.copy(H))}function De(H,Ae){let fe=c.get(Ae);fe===void 0&&(fe=new WeakMap,c.set(Ae,fe));let Me=fe.get(H);Me===void 0&&(Me=n.getUniformBlockIndex(Ae,H.name),fe.set(H,Me))}function Be(H,Ae){const Me=c.get(Ae).get(H);l.get(Ae)!==Me&&(n.uniformBlockBinding(Ae,Me,H.__bindingPointIndex),l.set(Ae,Me))}function qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},re=null,B={},h={},f=new WeakMap,m=[],v=null,x=!1,p=null,d=null,_=null,S=null,g=null,L=null,T=null,E=new mt(0,0,0),P=0,y=!1,M=null,R=null,I=null,N=null,X=null,de.set(0,0,n.canvas.width,n.canvas.height),ne.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_e,disable:Ge,bindFramebuffer:Ye,drawBuffers:$e,useProgram:Se,setBlending:C,setMaterial:ge,setFlipSided:oe,setCullFace:le,setLineWidth:pe,setPolygonOffset:ve,setScissorTest:he,activeTexture:w,bindTexture:b,unbindTexture:U,compressedTexImage2D:V,compressedTexImage3D:ee,texImage2D:Ne,texImage3D:k,updateUBOMapping:De,uniformBlockBinding:Be,texStorage2D:je,texStorage3D:Te,texSubImage2D:se,texSubImage3D:Pe,compressedTexSubImage2D:Ee,compressedTexSubImage3D:Ie,scissor:G,viewport:K,reset:qe}}function fd(n,e,t,i){const s=zS(i);switch(t){case om:return n*e;case lm:return n*e;case cm:return n*e*2;case uh:return n*e/s.components*s.byteLength;case hh:return n*e/s.components*s.byteLength;case um:return n*e*2/s.components*s.byteLength;case fh:return n*e*2/s.components*s.byteLength;case am:return n*e*3/s.components*s.byteLength;case ri:return n*e*4/s.components*s.byteLength;case dh:return n*e*4/s.components*s.byteLength;case Wa:case Xa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ya:case $a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lu:case uu:return Math.max(n,16)*Math.max(e,8)/4;case au:case cu:return Math.max(n,8)*Math.max(e,8)/2;case hu:case fu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case du:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case gu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case vu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case _u:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case xu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case yu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Mu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case bu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Su:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case wu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Eu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Tu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Au:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case qa:case Cu:case Ru:return Math.ceil(n/4)*Math.ceil(e/4)*16;case hm:case Pu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Du:case Lu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zS(n){switch(n){case es:case im:return{byteLength:1,components:1};case $o:case sm:case Jo:return{byteLength:2,components:1};case lh:case ch:return{byteLength:2,components:4};case er:case ah:case Ei:return{byteLength:4,components:1};case rm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function HS(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,u=new WeakMap;let h;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(w,b){return m?new OffscreenCanvas(w,b):al("canvas")}function x(w,b,U){let V=1;const ee=he(w);if((ee.width>U||ee.height>U)&&(V=U/Math.max(ee.width,ee.height)),V<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const se=Math.floor(V*ee.width),Pe=Math.floor(V*ee.height);h===void 0&&(h=v(se,Pe));const Ee=b?v(se,Pe):h;return Ee.width=se,Ee.height=Pe,Ee.getContext("2d").drawImage(w,0,0,se,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+se+"x"+Pe+")."),Ee}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),w;return w}function p(w){return w.generateMipmaps}function d(w){n.generateMipmap(w)}function _(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(w,b,U,V,ee=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let se=b;if(b===n.RED&&(U===n.FLOAT&&(se=n.R32F),U===n.HALF_FLOAT&&(se=n.R16F),U===n.UNSIGNED_BYTE&&(se=n.R8)),b===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&(se=n.R8UI),U===n.UNSIGNED_SHORT&&(se=n.R16UI),U===n.UNSIGNED_INT&&(se=n.R32UI),U===n.BYTE&&(se=n.R8I),U===n.SHORT&&(se=n.R16I),U===n.INT&&(se=n.R32I)),b===n.RG&&(U===n.FLOAT&&(se=n.RG32F),U===n.HALF_FLOAT&&(se=n.RG16F),U===n.UNSIGNED_BYTE&&(se=n.RG8)),b===n.RG_INTEGER&&(U===n.UNSIGNED_BYTE&&(se=n.RG8UI),U===n.UNSIGNED_SHORT&&(se=n.RG16UI),U===n.UNSIGNED_INT&&(se=n.RG32UI),U===n.BYTE&&(se=n.RG8I),U===n.SHORT&&(se=n.RG16I),U===n.INT&&(se=n.RG32I)),b===n.RGB_INTEGER&&(U===n.UNSIGNED_BYTE&&(se=n.RGB8UI),U===n.UNSIGNED_SHORT&&(se=n.RGB16UI),U===n.UNSIGNED_INT&&(se=n.RGB32UI),U===n.BYTE&&(se=n.RGB8I),U===n.SHORT&&(se=n.RGB16I),U===n.INT&&(se=n.RGB32I)),b===n.RGBA_INTEGER&&(U===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),U===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),U===n.UNSIGNED_INT&&(se=n.RGBA32UI),U===n.BYTE&&(se=n.RGBA8I),U===n.SHORT&&(se=n.RGBA16I),U===n.INT&&(se=n.RGBA32I)),b===n.RGB&&U===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),b===n.RGBA){const Pe=ee?Pl:vt.getTransfer(V);U===n.FLOAT&&(se=n.RGBA32F),U===n.HALF_FLOAT&&(se=n.RGBA16F),U===n.UNSIGNED_BYTE&&(se=Pe===Ct?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function g(w,b){let U;return w?b===null||b===er||b===Kr?U=n.DEPTH24_STENCIL8:b===Ei?U=n.DEPTH32F_STENCIL8:b===$o&&(U=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===er||b===Kr?U=n.DEPTH_COMPONENT24:b===Ei?U=n.DEPTH_COMPONENT32F:b===$o&&(U=n.DEPTH_COMPONENT16),U}function L(w,b){return p(w)===!0||w.isFramebufferTexture&&w.minFilter!==Gn&&w.minFilter!==rn?Math.log2(Math.max(b.width,b.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?b.mipmaps.length:1}function T(w){const b=w.target;b.removeEventListener("dispose",T),P(b),b.isVideoTexture&&u.delete(b)}function E(w){const b=w.target;b.removeEventListener("dispose",E),M(b)}function P(w){const b=i.get(w);if(b.__webglInit===void 0)return;const U=w.source,V=f.get(U);if(V){const ee=V[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&y(w),Object.keys(V).length===0&&f.delete(U)}i.remove(w)}function y(w){const b=i.get(w);n.deleteTexture(b.__webglTexture);const U=w.source,V=f.get(U);delete V[b.__cacheKey],o.memory.textures--}function M(w){const b=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(b.__webglFramebuffer[V]))for(let ee=0;ee<b.__webglFramebuffer[V].length;ee++)n.deleteFramebuffer(b.__webglFramebuffer[V][ee]);else n.deleteFramebuffer(b.__webglFramebuffer[V]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[V])}else{if(Array.isArray(b.__webglFramebuffer))for(let V=0;V<b.__webglFramebuffer.length;V++)n.deleteFramebuffer(b.__webglFramebuffer[V]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let V=0;V<b.__webglColorRenderbuffer.length;V++)b.__webglColorRenderbuffer[V]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[V]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const U=w.textures;for(let V=0,ee=U.length;V<ee;V++){const se=i.get(U[V]);se.__webglTexture&&(n.deleteTexture(se.__webglTexture),o.memory.textures--),i.remove(U[V])}i.remove(w)}let R=0;function I(){R=0}function N(){const w=R;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),R+=1,w}function X(w){const b=[];return b.push(w.wrapS),b.push(w.wrapT),b.push(w.wrapR||0),b.push(w.magFilter),b.push(w.minFilter),b.push(w.anisotropy),b.push(w.internalFormat),b.push(w.format),b.push(w.type),b.push(w.generateMipmaps),b.push(w.premultiplyAlpha),b.push(w.flipY),b.push(w.unpackAlignment),b.push(w.colorSpace),b.join()}function Y(w,b){const U=i.get(w);if(w.isVideoTexture&&pe(w),w.isRenderTargetTexture===!1&&w.version>0&&U.__version!==w.version){const V=w.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(U,w,b);return}}t.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+b)}function q(w,b){const U=i.get(w);if(w.version>0&&U.__version!==w.version){ne(U,w,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+b)}function te(w,b){const U=i.get(w);if(w.version>0&&U.__version!==w.version){ne(U,w,b);return}t.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+b)}function z(w,b){const U=i.get(w);if(w.version>0&&U.__version!==w.version){me(U,w,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+b)}const re={[ru]:n.REPEAT,[$s]:n.CLAMP_TO_EDGE,[ou]:n.MIRRORED_REPEAT},B={[Gn]:n.NEAREST,[d_]:n.NEAREST_MIPMAP_NEAREST,[sa]:n.NEAREST_MIPMAP_LINEAR,[rn]:n.LINEAR,[Wl]:n.LINEAR_MIPMAP_NEAREST,[xs]:n.LINEAR_MIPMAP_LINEAR},J={[v_]:n.NEVER,[S_]:n.ALWAYS,[__]:n.LESS,[dm]:n.LEQUAL,[x_]:n.EQUAL,[b_]:n.GEQUAL,[y_]:n.GREATER,[M_]:n.NOTEQUAL};function W(w,b){if(b.type===Ei&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===rn||b.magFilter===Wl||b.magFilter===sa||b.magFilter===xs||b.minFilter===rn||b.minFilter===Wl||b.minFilter===sa||b.minFilter===xs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,re[b.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,re[b.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,re[b.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,B[b.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,B[b.minFilter]),b.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,J[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Gn||b.minFilter!==sa&&b.minFilter!==xs||b.type===Ei&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const U=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function de(w,b){let U=!1;w.__webglInit===void 0&&(w.__webglInit=!0,b.addEventListener("dispose",T));const V=b.source;let ee=f.get(V);ee===void 0&&(ee={},f.set(V,ee));const se=X(b);if(se!==w.__cacheKey){ee[se]===void 0&&(ee[se]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,U=!0),ee[se].usedTimes++;const Pe=ee[w.__cacheKey];Pe!==void 0&&(ee[w.__cacheKey].usedTimes--,Pe.usedTimes===0&&y(b)),w.__cacheKey=se,w.__webglTexture=ee[se].texture}return U}function ne(w,b,U){let V=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(V=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(V=n.TEXTURE_3D);const ee=de(w,b),se=b.source;t.bindTexture(V,w.__webglTexture,n.TEXTURE0+U);const Pe=i.get(se);if(se.version!==Pe.__version||ee===!0){t.activeTexture(n.TEXTURE0+U);const Ee=vt.getPrimaries(vt.workingColorSpace),Ie=b.colorSpace===_s?null:vt.getPrimaries(b.colorSpace),je=b.colorSpace===_s||Ee===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let Te=x(b.image,!1,s.maxTextureSize);Te=ve(b,Te);const Ne=r.convert(b.format,b.colorSpace),k=r.convert(b.type);let G=S(b.internalFormat,Ne,k,b.colorSpace,b.isVideoTexture);W(V,b);let K;const De=b.mipmaps,Be=b.isVideoTexture!==!0,qe=Pe.__version===void 0||ee===!0,H=se.dataReady,Ae=L(b,Te);if(b.isDepthTexture)G=g(b.format===Zr,b.type),qe&&(Be?t.texStorage2D(n.TEXTURE_2D,1,G,Te.width,Te.height):t.texImage2D(n.TEXTURE_2D,0,G,Te.width,Te.height,0,Ne,k,null));else if(b.isDataTexture)if(De.length>0){Be&&qe&&t.texStorage2D(n.TEXTURE_2D,Ae,G,De[0].width,De[0].height);for(let fe=0,Me=De.length;fe<Me;fe++)K=De[fe],Be?H&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,K.width,K.height,Ne,k,K.data):t.texImage2D(n.TEXTURE_2D,fe,G,K.width,K.height,0,Ne,k,K.data);b.generateMipmaps=!1}else Be?(qe&&t.texStorage2D(n.TEXTURE_2D,Ae,G,Te.width,Te.height),H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Te.width,Te.height,Ne,k,Te.data)):t.texImage2D(n.TEXTURE_2D,0,G,Te.width,Te.height,0,Ne,k,Te.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Be&&qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,G,De[0].width,De[0].height,Te.depth);for(let fe=0,Me=De.length;fe<Me;fe++)if(K=De[fe],b.format!==ri)if(Ne!==null)if(Be){if(H)if(b.layerUpdates.size>0){const Fe=fd(K.width,K.height,b.format,b.type);for(const ze of b.layerUpdates){const tt=K.data.subarray(ze*Fe/K.data.BYTES_PER_ELEMENT,(ze+1)*Fe/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,ze,K.width,K.height,1,Ne,tt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,K.width,K.height,Te.depth,Ne,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,G,K.width,K.height,Te.depth,0,K.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?H&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,K.width,K.height,Te.depth,Ne,k,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,G,K.width,K.height,Te.depth,0,Ne,k,K.data)}else{Be&&qe&&t.texStorage2D(n.TEXTURE_2D,Ae,G,De[0].width,De[0].height);for(let fe=0,Me=De.length;fe<Me;fe++)K=De[fe],b.format!==ri?Ne!==null?Be?H&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,K.width,K.height,Ne,K.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,G,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?H&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,K.width,K.height,Ne,k,K.data):t.texImage2D(n.TEXTURE_2D,fe,G,K.width,K.height,0,Ne,k,K.data)}else if(b.isDataArrayTexture)if(Be){if(qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,G,Te.width,Te.height,Te.depth),H)if(b.layerUpdates.size>0){const fe=fd(Te.width,Te.height,b.format,b.type);for(const Me of b.layerUpdates){const Fe=Te.data.subarray(Me*fe/Te.data.BYTES_PER_ELEMENT,(Me+1)*fe/Te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Me,Te.width,Te.height,1,Ne,k,Fe)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Te.width,Te.height,Te.depth,Ne,k,Te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,G,Te.width,Te.height,Te.depth,0,Ne,k,Te.data);else if(b.isData3DTexture)Be?(qe&&t.texStorage3D(n.TEXTURE_3D,Ae,G,Te.width,Te.height,Te.depth),H&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Te.width,Te.height,Te.depth,Ne,k,Te.data)):t.texImage3D(n.TEXTURE_3D,0,G,Te.width,Te.height,Te.depth,0,Ne,k,Te.data);else if(b.isFramebufferTexture){if(qe)if(Be)t.texStorage2D(n.TEXTURE_2D,Ae,G,Te.width,Te.height);else{let fe=Te.width,Me=Te.height;for(let Fe=0;Fe<Ae;Fe++)t.texImage2D(n.TEXTURE_2D,Fe,G,fe,Me,0,Ne,k,null),fe>>=1,Me>>=1}}else if(De.length>0){if(Be&&qe){const fe=he(De[0]);t.texStorage2D(n.TEXTURE_2D,Ae,G,fe.width,fe.height)}for(let fe=0,Me=De.length;fe<Me;fe++)K=De[fe],Be?H&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Ne,k,K):t.texImage2D(n.TEXTURE_2D,fe,G,Ne,k,K);b.generateMipmaps=!1}else if(Be){if(qe){const fe=he(Te);t.texStorage2D(n.TEXTURE_2D,Ae,G,fe.width,fe.height)}H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ne,k,Te)}else t.texImage2D(n.TEXTURE_2D,0,G,Ne,k,Te);p(b)&&d(V),Pe.__version=se.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function me(w,b,U){if(b.image.length!==6)return;const V=de(w,b),ee=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+U);const se=i.get(ee);if(ee.version!==se.__version||V===!0){t.activeTexture(n.TEXTURE0+U);const Pe=vt.getPrimaries(vt.workingColorSpace),Ee=b.colorSpace===_s?null:vt.getPrimaries(b.colorSpace),Ie=b.colorSpace===_s||Pe===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const je=b.isCompressedTexture||b.image[0].isCompressedTexture,Te=b.image[0]&&b.image[0].isDataTexture,Ne=[];for(let Me=0;Me<6;Me++)!je&&!Te?Ne[Me]=x(b.image[Me],!0,s.maxCubemapSize):Ne[Me]=Te?b.image[Me].image:b.image[Me],Ne[Me]=ve(b,Ne[Me]);const k=Ne[0],G=r.convert(b.format,b.colorSpace),K=r.convert(b.type),De=S(b.internalFormat,G,K,b.colorSpace),Be=b.isVideoTexture!==!0,qe=se.__version===void 0||V===!0,H=ee.dataReady;let Ae=L(b,k);W(n.TEXTURE_CUBE_MAP,b);let fe;if(je){Be&&qe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,De,k.width,k.height);for(let Me=0;Me<6;Me++){fe=Ne[Me].mipmaps;for(let Fe=0;Fe<fe.length;Fe++){const ze=fe[Fe];b.format!==ri?G!==null?Be?H&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe,0,0,ze.width,ze.height,G,ze.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe,De,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe,0,0,ze.width,ze.height,G,K,ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe,De,ze.width,ze.height,0,G,K,ze.data)}}}else{if(fe=b.mipmaps,Be&&qe){fe.length>0&&Ae++;const Me=he(Ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,De,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(Te){Be?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Ne[Me].width,Ne[Me].height,G,K,Ne[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,De,Ne[Me].width,Ne[Me].height,0,G,K,Ne[Me].data);for(let Fe=0;Fe<fe.length;Fe++){const tt=fe[Fe].image[Me].image;Be?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe+1,0,0,tt.width,tt.height,G,K,tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe+1,De,tt.width,tt.height,0,G,K,tt.data)}}else{Be?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,G,K,Ne[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,De,G,K,Ne[Me]);for(let Fe=0;Fe<fe.length;Fe++){const ze=fe[Fe];Be?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe+1,0,0,G,K,ze.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe+1,De,G,K,ze.image[Me])}}}p(b)&&d(n.TEXTURE_CUBE_MAP),se.__version=ee.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function ye(w,b,U,V,ee,se){const Pe=r.convert(U.format,U.colorSpace),Ee=r.convert(U.type),Ie=S(U.internalFormat,Pe,Ee,U.colorSpace),je=i.get(b),Te=i.get(U);if(Te.__renderTarget=b,!je.__hasExternalTextures){const Ne=Math.max(1,b.width>>se),k=Math.max(1,b.height>>se);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,se,Ie,Ne,k,b.depth,0,Pe,Ee,null):t.texImage2D(ee,se,Ie,Ne,k,0,Pe,Ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),le(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,V,ee,Te.__webglTexture,0,oe(b)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,V,ee,Te.__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function _e(w,b,U){if(n.bindRenderbuffer(n.RENDERBUFFER,w),b.depthBuffer){const V=b.depthTexture,ee=V&&V.isDepthTexture?V.type:null,se=g(b.stencilBuffer,ee),Pe=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=oe(b);le(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee,se,b.width,b.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee,se,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,se,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,w)}else{const V=b.textures;for(let ee=0;ee<V.length;ee++){const se=V[ee],Pe=r.convert(se.format,se.colorSpace),Ee=r.convert(se.type),Ie=S(se.internalFormat,Pe,Ee,se.colorSpace),je=oe(b);U&&le(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,je,Ie,b.width,b.height):le(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,je,Ie,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Ie,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ge(w,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const V=i.get(b.depthTexture);V.__renderTarget=b,(!V.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y(b.depthTexture,0);const ee=V.__webglTexture,se=oe(b);if(b.depthTexture.format===Gr)le(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0);else if(b.depthTexture.format===Zr)le(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Ye(w){const b=i.get(w),U=w.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==w.depthTexture){const V=w.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),V){const ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,V.removeEventListener("dispose",ee)};V.addEventListener("dispose",ee),b.__depthDisposeCallback=ee}b.__boundDepthTexture=V}if(w.depthTexture&&!b.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");Ge(b.__webglFramebuffer,w)}else if(U){b.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[V]),b.__webglDepthbuffer[V]===void 0)b.__webglDepthbuffer[V]=n.createRenderbuffer(),_e(b.__webglDepthbuffer[V],w,!1);else{const ee=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=b.__webglDepthbuffer[V];n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,se)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),_e(b.__webglDepthbuffer,w,!1);else{const V=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,V,n.RENDERBUFFER,ee)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(w,b,U){const V=i.get(w);b!==void 0&&ye(V.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&Ye(w)}function Se(w){const b=w.texture,U=i.get(w),V=i.get(b);w.addEventListener("dispose",E);const ee=w.textures,se=w.isWebGLCubeRenderTarget===!0,Pe=ee.length>1;if(Pe||(V.__webglTexture===void 0&&(V.__webglTexture=n.createTexture()),V.__version=b.version,o.memory.textures++),se){U.__webglFramebuffer=[];for(let Ee=0;Ee<6;Ee++)if(b.mipmaps&&b.mipmaps.length>0){U.__webglFramebuffer[Ee]=[];for(let Ie=0;Ie<b.mipmaps.length;Ie++)U.__webglFramebuffer[Ee][Ie]=n.createFramebuffer()}else U.__webglFramebuffer[Ee]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){U.__webglFramebuffer=[];for(let Ee=0;Ee<b.mipmaps.length;Ee++)U.__webglFramebuffer[Ee]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let Ee=0,Ie=ee.length;Ee<Ie;Ee++){const je=i.get(ee[Ee]);je.__webglTexture===void 0&&(je.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&le(w)===!1){U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let Ee=0;Ee<ee.length;Ee++){const Ie=ee[Ee];U.__webglColorRenderbuffer[Ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[Ee]);const je=r.convert(Ie.format,Ie.colorSpace),Te=r.convert(Ie.type),Ne=S(Ie.internalFormat,je,Te,Ie.colorSpace,w.isXRRenderTarget===!0),k=oe(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,k,Ne,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,U.__webglColorRenderbuffer[Ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),_e(U.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(se){t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture),W(n.TEXTURE_CUBE_MAP,b);for(let Ee=0;Ee<6;Ee++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ie=0;Ie<b.mipmaps.length;Ie++)ye(U.__webglFramebuffer[Ee][Ie],w,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ie);else ye(U.__webglFramebuffer[Ee],w,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0);p(b)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let Ee=0,Ie=ee.length;Ee<Ie;Ee++){const je=ee[Ee],Te=i.get(je);t.bindTexture(n.TEXTURE_2D,Te.__webglTexture),W(n.TEXTURE_2D,je),ye(U.__webglFramebuffer,w,je,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,0),p(je)&&d(n.TEXTURE_2D)}t.unbindTexture()}else{let Ee=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Ee=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ee,V.__webglTexture),W(Ee,b),b.mipmaps&&b.mipmaps.length>0)for(let Ie=0;Ie<b.mipmaps.length;Ie++)ye(U.__webglFramebuffer[Ie],w,b,n.COLOR_ATTACHMENT0,Ee,Ie);else ye(U.__webglFramebuffer,w,b,n.COLOR_ATTACHMENT0,Ee,0);p(b)&&d(Ee),t.unbindTexture()}w.depthBuffer&&Ye(w)}function D(w){const b=w.textures;for(let U=0,V=b.length;U<V;U++){const ee=b[U];if(p(ee)){const se=_(w),Pe=i.get(ee).__webglTexture;t.bindTexture(se,Pe),d(se),t.unbindTexture()}}}const F=[],C=[];function ge(w){if(w.samples>0){if(le(w)===!1){const b=w.textures,U=w.width,V=w.height;let ee=n.COLOR_BUFFER_BIT;const se=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(w),Ee=b.length>1;if(Ee)for(let Ie=0;Ie<b.length;Ie++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ie=0;Ie<b.length;Ie++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),Ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ie]);const je=i.get(b[Ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,je,0)}n.blitFramebuffer(0,0,U,V,0,0,U,V,ee,n.NEAREST),l===!0&&(F.length=0,C.length=0,F.push(n.COLOR_ATTACHMENT0+Ie),w.depthBuffer&&w.resolveDepthBuffer===!1&&(F.push(se),C.push(se),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,C)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,F))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ee)for(let Ie=0;Ie<b.length;Ie++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ie]);const je=i.get(b[Ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,je,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const b=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function oe(w){return Math.min(s.maxSamples,w.samples)}function le(w){const b=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function pe(w){const b=o.render.frame;u.get(w)!==b&&(u.set(w,b),w.update())}function ve(w,b){const U=w.colorSpace,V=w.format,ee=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||U!==so&&U!==_s&&(vt.getTransfer(U)===Ct?(V!==ri||ee!==es)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),b}function he(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=I,this.setTexture2D=Y,this.setTexture2DArray=q,this.setTexture3D=te,this.setTextureCube=z,this.rebindTextures=$e,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=le}function VS(n,e){function t(i,s=_s){let r;const o=vt.getTransfer(s);if(i===es)return n.UNSIGNED_BYTE;if(i===lh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ch)return n.UNSIGNED_SHORT_5_5_5_1;if(i===rm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===im)return n.BYTE;if(i===sm)return n.SHORT;if(i===$o)return n.UNSIGNED_SHORT;if(i===ah)return n.INT;if(i===er)return n.UNSIGNED_INT;if(i===Ei)return n.FLOAT;if(i===Jo)return n.HALF_FLOAT;if(i===om)return n.ALPHA;if(i===am)return n.RGB;if(i===ri)return n.RGBA;if(i===lm)return n.LUMINANCE;if(i===cm)return n.LUMINANCE_ALPHA;if(i===Gr)return n.DEPTH_COMPONENT;if(i===Zr)return n.DEPTH_STENCIL;if(i===uh)return n.RED;if(i===hh)return n.RED_INTEGER;if(i===um)return n.RG;if(i===fh)return n.RG_INTEGER;if(i===dh)return n.RGBA_INTEGER;if(i===Wa||i===Xa||i===Ya||i===$a)if(o===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===au||i===lu||i===cu||i===uu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===au)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===lu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===cu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===uu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hu||i===fu||i===du)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===hu||i===fu)return o===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===du)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===pu||i===mu||i===gu||i===vu||i===_u||i===xu||i===yu||i===Mu||i===bu||i===Su||i===wu||i===Eu||i===Tu||i===Au)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===pu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===mu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_u)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Mu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Su)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Eu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Au)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qa||i===Cu||i===Ru)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===qa)return o===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ru)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hm||i===Pu||i===Du||i===Lu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===qa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Pu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Du)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Kr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class GS extends qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class qs extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}}const WS={type:"move"};class vc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const p=t.getJointPose(x,i),d=this._getHandJoint(c,x);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,v=.005;c.inputState.pinching&&f>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(WS)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new qs;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const XS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,YS=`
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

}`;class $S{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new bn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Jn({vertexShader:XS,fragmentShader:YS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new un(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qS extends ir{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,m=null,v=null;const x=new $S,p=t.getContextAttributes();let d=null,_=null;const S=[],g=[],L=new ot;let T=null;const E=new qn;E.viewport=new Ht;const P=new qn;P.viewport=new Ht;const y=[E,P],M=new GS;let R=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let me=S[ne];return me===void 0&&(me=new vc,S[ne]=me),me.getTargetRaySpace()},this.getControllerGrip=function(ne){let me=S[ne];return me===void 0&&(me=new vc,S[ne]=me),me.getGripSpace()},this.getHand=function(ne){let me=S[ne];return me===void 0&&(me=new vc,S[ne]=me),me.getHandSpace()};function N(ne){const me=g.indexOf(ne.inputSource);if(me===-1)return;const ye=S[me];ye!==void 0&&(ye.update(ne.inputSource,ne.frame,c||o),ye.dispatchEvent({type:ne.type,data:ne.inputSource}))}function X(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",Y);for(let ne=0;ne<S.length;ne++){const me=g[ne];me!==null&&(g[ne]=null,S[ne].disconnect(me))}R=null,I=null,x.reset(),e.setRenderTarget(d),m=null,f=null,h=null,s=null,_=null,de.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){a=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",X),s.addEventListener("inputsourceschange",Y),p.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(L),s.renderState.layers===void 0){const me={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new tr(m.framebufferWidth,m.framebufferHeight,{format:ri,type:es,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let me=null,ye=null,_e=null;p.depth&&(_e=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=p.stencil?Zr:Gr,ye=p.stencil?Kr:er);const Ge={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(Ge),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new tr(f.textureWidth,f.textureHeight,{format:ri,type:es,depthTexture:new wm(f.textureWidth,f.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),de.setContext(s),de.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Y(ne){for(let me=0;me<ne.removed.length;me++){const ye=ne.removed[me],_e=g.indexOf(ye);_e>=0&&(g[_e]=null,S[_e].disconnect(ye))}for(let me=0;me<ne.added.length;me++){const ye=ne.added[me];let _e=g.indexOf(ye);if(_e===-1){for(let Ye=0;Ye<S.length;Ye++)if(Ye>=g.length){g.push(ye),_e=Ye;break}else if(g[Ye]===null){g[Ye]=ye,_e=Ye;break}if(_e===-1)break}const Ge=S[_e];Ge&&Ge.connect(ye)}}const q=new Q,te=new Q;function z(ne,me,ye){q.setFromMatrixPosition(me.matrixWorld),te.setFromMatrixPosition(ye.matrixWorld);const _e=q.distanceTo(te),Ge=me.projectionMatrix.elements,Ye=ye.projectionMatrix.elements,$e=Ge[14]/(Ge[10]-1),Se=Ge[14]/(Ge[10]+1),D=(Ge[9]+1)/Ge[5],F=(Ge[9]-1)/Ge[5],C=(Ge[8]-1)/Ge[0],ge=(Ye[8]+1)/Ye[0],oe=$e*C,le=$e*ge,pe=_e/(-C+ge),ve=pe*-C;if(me.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(ve),ne.translateZ(pe),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),Ge[10]===-1)ne.projectionMatrix.copy(me.projectionMatrix),ne.projectionMatrixInverse.copy(me.projectionMatrixInverse);else{const he=$e+pe,w=Se+pe,b=oe-ve,U=le+(_e-ve),V=D*Se/w*he,ee=F*Se/w*he;ne.projectionMatrix.makePerspective(b,U,V,ee,he,w),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function re(ne,me){me===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(me.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let me=ne.near,ye=ne.far;x.texture!==null&&(x.depthNear>0&&(me=x.depthNear),x.depthFar>0&&(ye=x.depthFar)),M.near=P.near=E.near=me,M.far=P.far=E.far=ye,(R!==M.near||I!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,I=M.far),E.layers.mask=ne.layers.mask|2,P.layers.mask=ne.layers.mask|4,M.layers.mask=E.layers.mask|P.layers.mask;const _e=ne.parent,Ge=M.cameras;re(M,_e);for(let Ye=0;Ye<Ge.length;Ye++)re(Ge[Ye],_e);Ge.length===2?z(M,E,P):M.projectionMatrix.copy(E.projectionMatrix),B(ne,M,_e)};function B(ne,me,ye){ye===null?ne.matrix.copy(me.matrixWorld):(ne.matrix.copy(ye.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(me.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(me.projectionMatrix),ne.projectionMatrixInverse.copy(me.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=qo*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(ne){l=ne,f!==null&&(f.fixedFoveation=ne),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ne)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let J=null;function W(ne,me){if(u=me.getViewerPose(c||o),v=me,u!==null){const ye=u.views;m!==null&&(e.setRenderTargetFramebuffer(_,m.framebuffer),e.setRenderTarget(_));let _e=!1;ye.length!==M.cameras.length&&(M.cameras.length=0,_e=!0);for(let Ye=0;Ye<ye.length;Ye++){const $e=ye[Ye];let Se=null;if(m!==null)Se=m.getViewport($e);else{const F=h.getViewSubImage(f,$e);Se=F.viewport,Ye===0&&(e.setRenderTargetTextures(_,F.colorTexture,f.ignoreDepthValues?void 0:F.depthStencilTexture),e.setRenderTarget(_))}let D=y[Ye];D===void 0&&(D=new qn,D.layers.enable(Ye),D.viewport=new Ht,y[Ye]=D),D.matrix.fromArray($e.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray($e.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(Se.x,Se.y,Se.width,Se.height),Ye===0&&(M.matrix.copy(D.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),_e===!0&&M.cameras.push(D)}const Ge=s.enabledFeatures;if(Ge&&Ge.includes("depth-sensing")){const Ye=h.getDepthInformation(ye[0]);Ye&&Ye.isValid&&Ye.texture&&x.init(e,Ye,s.renderState)}}for(let ye=0;ye<S.length;ye++){const _e=g[ye],Ge=S[ye];_e!==null&&Ge!==void 0&&Ge.update(_e,me,c||o)}J&&J(ne,me),me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:me}),v=null}const de=new Sm;de.setAnimationLoop(W),this.setAnimationLoop=function(ne){J=ne},this.dispose=function(){}}}const ks=new Ci,jS=new Dt;function KS(n,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,ym(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,_,S,g){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),h(p,d)):d.isMeshPhongMaterial?(r(p,d),u(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,g)):d.isMeshMatcapMaterial?(r(p,d),v(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),x(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?l(p,d,_,S):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Nn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Nn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const _=e.get(d),S=_.envMap,g=_.envMapRotation;S&&(p.envMap.value=S,ks.copy(g),ks.x*=-1,ks.y*=-1,ks.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),p.envMapRotation.value.setFromMatrix4(jS.makeRotationFromEuler(ks)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,_,S){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*_,p.scale.value=S*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function h(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,_){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Nn&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,d){d.matcap&&(p.matcap.value=d.matcap)}function x(p,d){const _=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ZS(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,S){const g=S.program;i.uniformBlockBinding(_,g)}function c(_,S){let g=s[_.id];g===void 0&&(v(_),g=u(_),s[_.id]=g,_.addEventListener("dispose",p));const L=S.program;i.updateUBOMapping(_,L);const T=e.render.frame;r[_.id]!==T&&(f(_),r[_.id]=T)}function u(_){const S=h();_.__bindingPointIndex=S;const g=n.createBuffer(),L=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,g),n.bufferData(n.UNIFORM_BUFFER,L,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,g),g}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const S=s[_.id],g=_.uniforms,L=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let T=0,E=g.length;T<E;T++){const P=Array.isArray(g[T])?g[T]:[g[T]];for(let y=0,M=P.length;y<M;y++){const R=P[y];if(m(R,T,y,L)===!0){const I=R.__offset,N=Array.isArray(R.value)?R.value:[R.value];let X=0;for(let Y=0;Y<N.length;Y++){const q=N[Y],te=x(q);typeof q=="number"||typeof q=="boolean"?(R.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,I+X,R.__data)):q.isMatrix3?(R.__data[0]=q.elements[0],R.__data[1]=q.elements[1],R.__data[2]=q.elements[2],R.__data[3]=0,R.__data[4]=q.elements[3],R.__data[5]=q.elements[4],R.__data[6]=q.elements[5],R.__data[7]=0,R.__data[8]=q.elements[6],R.__data[9]=q.elements[7],R.__data[10]=q.elements[8],R.__data[11]=0):(q.toArray(R.__data,X),X+=te.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(_,S,g,L){const T=_.value,E=S+"_"+g;if(L[E]===void 0)return typeof T=="number"||typeof T=="boolean"?L[E]=T:L[E]=T.clone(),!0;{const P=L[E];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return L[E]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function v(_){const S=_.uniforms;let g=0;const L=16;for(let E=0,P=S.length;E<P;E++){const y=Array.isArray(S[E])?S[E]:[S[E]];for(let M=0,R=y.length;M<R;M++){const I=y[M],N=Array.isArray(I.value)?I.value:[I.value];for(let X=0,Y=N.length;X<Y;X++){const q=N[X],te=x(q),z=g%L,re=z%te.boundary,B=z+re;g+=re,B!==0&&L-B<te.storage&&(g+=L-B),I.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=g,g+=te.storage}}}const T=g%L;return T>0&&(g+=L-T),_.__size=g,_.__cache={},this}function x(_){const S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=48,S.storage=48):_.isMatrix4?(S.boundary=64,S.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),S}function p(_){const S=_.target;S.removeEventListener("dispose",p);const g=o.indexOf(S.__bindingPointIndex);o.splice(g,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(const _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}class rr{constructor(e={}){const{canvas:t=z_(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const v=new Uint32Array(4),x=new Int32Array(4);let p=null,d=null;const _=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ln,this.toneMapping=bs,this.toneMappingExposure=1;const g=this;let L=!1,T=0,E=0,P=null,y=-1,M=null;const R=new Ht,I=new Ht;let N=null;const X=new mt(0);let Y=0,q=t.width,te=t.height,z=1,re=null,B=null;const J=new Ht(0,0,q,te),W=new Ht(0,0,q,te);let de=!1;const ne=new vh;let me=!1,ye=!1;const _e=new Dt,Ge=new Dt,Ye=new Q,$e=new Ht,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let D=!1;function F(){return P===null?z:1}let C=i;function ge(A,$){return t.getContext(A,$)}try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${rh}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",ze,!1),C===null){const $="webgl2";if(C=ge($,A),C===null)throw ge($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let oe,le,pe,ve,he,w,b,U,V,ee,se,Pe,Ee,Ie,je,Te,Ne,k,G,K,De,Be,qe,H;function Ae(){oe=new ib(C),oe.init(),Be=new VS(C,oe),le=new ZM(C,oe,e,Be),pe=new kS(C,oe),le.reverseDepthBuffer&&f&&pe.buffers.depth.setReversed(!0),ve=new ob(C),he=new wS,w=new HS(C,oe,pe,he,le,Be,ve),b=new QM(g),U=new nb(g),V=new dx(C),qe=new jM(C,V),ee=new sb(C,V,ve,qe),se=new lb(C,ee,V,ve),G=new ab(C,le,w),Te=new JM(he),Pe=new SS(g,b,U,oe,le,qe,Te),Ee=new KS(g,he),Ie=new TS,je=new LS(oe),k=new qM(g,b,U,pe,se,m,l),Ne=new OS(g,se,le),H=new ZS(C,ve,le,pe),K=new KM(C,oe,ve),De=new rb(C,oe,ve),ve.programs=Pe.programs,g.capabilities=le,g.extensions=oe,g.properties=he,g.renderLists=Ie,g.shadowMap=Ne,g.state=pe,g.info=ve}Ae();const fe=new qS(g,C);this.xr=fe,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const A=oe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=oe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(A){A!==void 0&&(z=A,this.setSize(q,te,!1))},this.getSize=function(A){return A.set(q,te)},this.setSize=function(A,$,ae=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=A,te=$,t.width=Math.floor(A*z),t.height=Math.floor($*z),ae===!0&&(t.style.width=A+"px",t.style.height=$+"px"),this.setViewport(0,0,A,$)},this.getDrawingBufferSize=function(A){return A.set(q*z,te*z).floor()},this.setDrawingBufferSize=function(A,$,ae){q=A,te=$,z=ae,t.width=Math.floor(A*ae),t.height=Math.floor($*ae),this.setViewport(0,0,A,$)},this.getCurrentViewport=function(A){return A.copy(R)},this.getViewport=function(A){return A.copy(J)},this.setViewport=function(A,$,ae,ue){A.isVector4?J.set(A.x,A.y,A.z,A.w):J.set(A,$,ae,ue),pe.viewport(R.copy(J).multiplyScalar(z).round())},this.getScissor=function(A){return A.copy(W)},this.setScissor=function(A,$,ae,ue){A.isVector4?W.set(A.x,A.y,A.z,A.w):W.set(A,$,ae,ue),pe.scissor(I.copy(W).multiplyScalar(z).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(A){pe.setScissorTest(de=A)},this.setOpaqueSort=function(A){re=A},this.setTransparentSort=function(A){B=A},this.getClearColor=function(A){return A.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor.apply(k,arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha.apply(k,arguments)},this.clear=function(A=!0,$=!0,ae=!0){let ue=0;if(A){let Z=!1;if(P!==null){const Ue=P.texture.format;Z=Ue===dh||Ue===fh||Ue===hh}if(Z){const Ue=P.texture.type,Xe=Ue===es||Ue===er||Ue===$o||Ue===Kr||Ue===lh||Ue===ch,Ke=k.getClearColor(),Ze=k.getClearAlpha(),lt=Ke.r,ht=Ke.g,Je=Ke.b;Xe?(v[0]=lt,v[1]=ht,v[2]=Je,v[3]=Ze,C.clearBufferuiv(C.COLOR,0,v)):(x[0]=lt,x[1]=ht,x[2]=Je,x[3]=Ze,C.clearBufferiv(C.COLOR,0,x))}else ue|=C.COLOR_BUFFER_BIT}$&&(ue|=C.DEPTH_BUFFER_BIT),ae&&(ue|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),Ie.dispose(),je.dispose(),he.dispose(),b.dispose(),U.dispose(),se.dispose(),qe.dispose(),H.dispose(),Pe.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",dt),fe.removeEventListener("sessionend",at),gt.stop()};function Me(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const A=ve.autoReset,$=Ne.enabled,ae=Ne.autoUpdate,ue=Ne.needsUpdate,Z=Ne.type;Ae(),ve.autoReset=A,Ne.enabled=$,Ne.autoUpdate=ae,Ne.needsUpdate=ue,Ne.type=Z}function ze(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function tt(A){const $=A.target;$.removeEventListener("dispose",tt),j($)}function j(A){be(A),he.remove(A)}function be(A){const $=he.get(A).programs;$!==void 0&&($.forEach(function(ae){Pe.releaseProgram(ae)}),A.isShaderMaterial&&Pe.releaseShaderCache(A))}this.renderBufferDirect=function(A,$,ae,ue,Z,Ue){$===null&&($=Se);const Xe=Z.isMesh&&Z.matrixWorld.determinant()<0,Ke=it(A,$,ae,ue,Z);pe.setMaterial(ue,Xe);let Ze=ae.index,lt=1;if(ue.wireframe===!0){if(Ze=ee.getWireframeAttribute(ae),Ze===void 0)return;lt=2}const ht=ae.drawRange,Je=ae.attributes.position;let xt=ht.start*lt,Lt=(ht.start+ht.count)*lt;Ue!==null&&(xt=Math.max(xt,Ue.start*lt),Lt=Math.min(Lt,(Ue.start+Ue.count)*lt)),Ze!==null?(xt=Math.max(xt,0),Lt=Math.min(Lt,Ze.count)):Je!=null&&(xt=Math.max(xt,0),Lt=Math.min(Lt,Je.count));const Ft=Lt-xt;if(Ft<0||Ft===1/0)return;qe.setup(Z,ue,Ke,ae,Ze);let Rn,bt=K;if(Ze!==null&&(Rn=V.get(Ze),bt=De,bt.setIndex(Rn)),Z.isMesh)ue.wireframe===!0?(pe.setLineWidth(ue.wireframeLinewidth*F()),bt.setMode(C.LINES)):bt.setMode(C.TRIANGLES);else if(Z.isLine){let et=ue.linewidth;et===void 0&&(et=1),pe.setLineWidth(et*F()),Z.isLineSegments?bt.setMode(C.LINES):Z.isLineLoop?bt.setMode(C.LINE_LOOP):bt.setMode(C.LINE_STRIP)}else Z.isPoints?bt.setMode(C.POINTS):Z.isSprite&&bt.setMode(C.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)bt.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))bt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const et=Z._multiDrawStarts,Ri=Z._multiDrawCounts,St=Z._multiDrawCount,Qn=Ze?V.get(Ze).bytesPerElement:1,lr=he.get(ue).currentProgram.getUniforms();for(let On=0;On<St;On++)lr.setValue(C,"_gl_DrawID",On),bt.render(et[On]/Qn,Ri[On])}else if(Z.isInstancedMesh)bt.renderInstances(xt,Ft,Z.count);else if(ae.isInstancedBufferGeometry){const et=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Ri=Math.min(ae.instanceCount,et);bt.renderInstances(xt,Ft,Ri)}else bt.render(xt,Ft)};function we(A,$,ae){A.transparent===!0&&A.side===ii&&A.forceSinglePass===!1?(A.side=Nn,A.needsUpdate=!0,xe(A,$,ae),A.side=Qi,A.needsUpdate=!0,xe(A,$,ae),A.side=ii):xe(A,$,ae)}this.compile=function(A,$,ae=null){ae===null&&(ae=A),d=je.get(ae),d.init($),S.push(d),ae.traverseVisible(function(Z){Z.isLight&&Z.layers.test($.layers)&&(d.pushLight(Z),Z.castShadow&&d.pushShadow(Z))}),A!==ae&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test($.layers)&&(d.pushLight(Z),Z.castShadow&&d.pushShadow(Z))}),d.setupLights();const ue=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Ue=Z.material;if(Ue)if(Array.isArray(Ue))for(let Xe=0;Xe<Ue.length;Xe++){const Ke=Ue[Xe];we(Ke,ae,Z),ue.add(Ke)}else we(Ue,ae,Z),ue.add(Ue)}),S.pop(),d=null,ue},this.compileAsync=function(A,$,ae=null){const ue=this.compile(A,$,ae);return new Promise(Z=>{function Ue(){if(ue.forEach(function(Xe){he.get(Xe).currentProgram.isReady()&&ue.delete(Xe)}),ue.size===0){Z(A);return}setTimeout(Ue,10)}oe.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Ve=null;function Qe(A){Ve&&Ve(A)}function dt(){gt.stop()}function at(){gt.start()}const gt=new Sm;gt.setAnimationLoop(Qe),typeof self<"u"&&gt.setContext(self),this.setAnimationLoop=function(A){Ve=A,fe.setAnimationLoop(A),A===null?gt.stop():gt.start()},fe.addEventListener("sessionstart",dt),fe.addEventListener("sessionend",at),this.render=function(A,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera($),$=fe.getCamera()),A.isScene===!0&&A.onBeforeRender(g,A,$,P),d=je.get(A,S.length),d.init($),S.push(d),Ge.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),ne.setFromProjectionMatrix(Ge),ye=this.localClippingEnabled,me=Te.init(this.clippingPlanes,ye),p=Ie.get(A,_.length),p.init(),_.push(p),fe.enabled===!0&&fe.isPresenting===!0){const Ue=g.xr.getDepthSensingMesh();Ue!==null&&_t(Ue,$,-1/0,g.sortObjects)}_t(A,$,0,g.sortObjects),p.finish(),g.sortObjects===!0&&p.sort(re,B),D=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,D&&k.addToRenderList(p,A),this.info.render.frame++,me===!0&&Te.beginShadows();const ae=d.state.shadowsArray;Ne.render(ae,A,$),me===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset();const ue=p.opaque,Z=p.transmissive;if(d.setupLights(),$.isArrayCamera){const Ue=$.cameras;if(Z.length>0)for(let Xe=0,Ke=Ue.length;Xe<Ke;Xe++){const Ze=Ue[Xe];ie(ue,Z,A,Ze)}D&&k.render(A);for(let Xe=0,Ke=Ue.length;Xe<Ke;Xe++){const Ze=Ue[Xe];O(p,A,Ze,Ze.viewport)}}else Z.length>0&&ie(ue,Z,A,$),D&&k.render(A),O(p,A,$);P!==null&&(w.updateMultisampleRenderTarget(P),w.updateRenderTargetMipmap(P)),A.isScene===!0&&A.onAfterRender(g,A,$),qe.resetDefaultState(),y=-1,M=null,S.pop(),S.length>0?(d=S[S.length-1],me===!0&&Te.setGlobalState(g.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?p=_[_.length-1]:p=null};function _t(A,$,ae,ue){if(A.visible===!1)return;if(A.layers.test($.layers)){if(A.isGroup)ae=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update($);else if(A.isLight)d.pushLight(A),A.castShadow&&d.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ne.intersectsSprite(A)){ue&&$e.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ge);const Xe=se.update(A),Ke=A.material;Ke.visible&&p.push(A,Xe,Ke,ae,$e.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ne.intersectsObject(A))){const Xe=se.update(A),Ke=A.material;if(ue&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),$e.copy(A.boundingSphere.center)):(Xe.boundingSphere===null&&Xe.computeBoundingSphere(),$e.copy(Xe.boundingSphere.center)),$e.applyMatrix4(A.matrixWorld).applyMatrix4(Ge)),Array.isArray(Ke)){const Ze=Xe.groups;for(let lt=0,ht=Ze.length;lt<ht;lt++){const Je=Ze[lt],xt=Ke[Je.materialIndex];xt&&xt.visible&&p.push(A,Xe,xt,ae,$e.z,Je)}}else Ke.visible&&p.push(A,Xe,Ke,ae,$e.z,null)}}const Ue=A.children;for(let Xe=0,Ke=Ue.length;Xe<Ke;Xe++)_t(Ue[Xe],$,ae,ue)}function O(A,$,ae,ue){const Z=A.opaque,Ue=A.transmissive,Xe=A.transparent;d.setupLightsView(ae),me===!0&&Te.setGlobalState(g.clippingPlanes,ae),ue&&pe.viewport(R.copy(ue)),Z.length>0&&ce(Z,$,ae),Ue.length>0&&ce(Ue,$,ae),Xe.length>0&&ce(Xe,$,ae),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function ie(A,$,ae,ue){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ue.id]===void 0&&(d.state.transmissionRenderTarget[ue.id]=new tr(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?Jo:es,minFilter:xs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:vt.workingColorSpace}));const Ue=d.state.transmissionRenderTarget[ue.id],Xe=ue.viewport||R;Ue.setSize(Xe.z,Xe.w);const Ke=g.getRenderTarget();g.setRenderTarget(Ue),g.getClearColor(X),Y=g.getClearAlpha(),Y<1&&g.setClearColor(16777215,.5),g.clear(),D&&k.render(ae);const Ze=g.toneMapping;g.toneMapping=bs;const lt=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),d.setupLightsView(ue),me===!0&&Te.setGlobalState(g.clippingPlanes,ue),ce(A,ae,ue),w.updateMultisampleRenderTarget(Ue),w.updateRenderTargetMipmap(Ue),oe.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let Je=0,xt=$.length;Je<xt;Je++){const Lt=$[Je],Ft=Lt.object,Rn=Lt.geometry,bt=Lt.material,et=Lt.group;if(bt.side===ii&&Ft.layers.test(ue.layers)){const Ri=bt.side;bt.side=Nn,bt.needsUpdate=!0,Ce(Ft,ae,ue,Rn,bt,et),bt.side=Ri,bt.needsUpdate=!0,ht=!0}}ht===!0&&(w.updateMultisampleRenderTarget(Ue),w.updateRenderTargetMipmap(Ue))}g.setRenderTarget(Ke),g.setClearColor(X,Y),lt!==void 0&&(ue.viewport=lt),g.toneMapping=Ze}function ce(A,$,ae){const ue=$.isScene===!0?$.overrideMaterial:null;for(let Z=0,Ue=A.length;Z<Ue;Z++){const Xe=A[Z],Ke=Xe.object,Ze=Xe.geometry,lt=ue===null?Xe.material:ue,ht=Xe.group;Ke.layers.test(ae.layers)&&Ce(Ke,$,ae,Ze,lt,ht)}}function Ce(A,$,ae,ue,Z,Ue){A.onBeforeRender(g,$,ae,ue,Z,Ue),A.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(g,$,ae,ue,A,Ue),Z.transparent===!0&&Z.side===ii&&Z.forceSinglePass===!1?(Z.side=Nn,Z.needsUpdate=!0,g.renderBufferDirect(ae,$,ue,Z,A,Ue),Z.side=Qi,Z.needsUpdate=!0,g.renderBufferDirect(ae,$,ue,Z,A,Ue),Z.side=ii):g.renderBufferDirect(ae,$,ue,Z,A,Ue),A.onAfterRender(g,$,ae,ue,Z,Ue)}function xe(A,$,ae){$.isScene!==!0&&($=Se);const ue=he.get(A),Z=d.state.lights,Ue=d.state.shadowsArray,Xe=Z.state.version,Ke=Pe.getParameters(A,Z.state,Ue,$,ae),Ze=Pe.getProgramCacheKey(Ke);let lt=ue.programs;ue.environment=A.isMeshStandardMaterial?$.environment:null,ue.fog=$.fog,ue.envMap=(A.isMeshStandardMaterial?U:b).get(A.envMap||ue.environment),ue.envMapRotation=ue.environment!==null&&A.envMap===null?$.environmentRotation:A.envMapRotation,lt===void 0&&(A.addEventListener("dispose",tt),lt=new Map,ue.programs=lt);let ht=lt.get(Ze);if(ht!==void 0){if(ue.currentProgram===ht&&ue.lightsStateVersion===Xe)return ke(A,Ke),ht}else Ke.uniforms=Pe.getUniforms(A),A.onBeforeCompile(Ke,g),ht=Pe.acquireProgram(Ke,Ze),lt.set(Ze,ht),ue.uniforms=Ke.uniforms;const Je=ue.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Je.clippingPlanes=Te.uniform),ke(A,Ke),ue.needsLights=Ut(A),ue.lightsStateVersion=Xe,ue.needsLights&&(Je.ambientLightColor.value=Z.state.ambient,Je.lightProbe.value=Z.state.probe,Je.directionalLights.value=Z.state.directional,Je.directionalLightShadows.value=Z.state.directionalShadow,Je.spotLights.value=Z.state.spot,Je.spotLightShadows.value=Z.state.spotShadow,Je.rectAreaLights.value=Z.state.rectArea,Je.ltc_1.value=Z.state.rectAreaLTC1,Je.ltc_2.value=Z.state.rectAreaLTC2,Je.pointLights.value=Z.state.point,Je.pointLightShadows.value=Z.state.pointShadow,Je.hemisphereLights.value=Z.state.hemi,Je.directionalShadowMap.value=Z.state.directionalShadowMap,Je.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Je.spotShadowMap.value=Z.state.spotShadowMap,Je.spotLightMatrix.value=Z.state.spotLightMatrix,Je.spotLightMap.value=Z.state.spotLightMap,Je.pointShadowMap.value=Z.state.pointShadowMap,Je.pointShadowMatrix.value=Z.state.pointShadowMatrix),ue.currentProgram=ht,ue.uniformsList=null,ht}function Le(A){if(A.uniformsList===null){const $=A.currentProgram.getUniforms();A.uniformsList=ja.seqWithValue($.seq,A.uniforms)}return A.uniformsList}function ke(A,$){const ae=he.get(A);ae.outputColorSpace=$.outputColorSpace,ae.batching=$.batching,ae.batchingColor=$.batchingColor,ae.instancing=$.instancing,ae.instancingColor=$.instancingColor,ae.instancingMorph=$.instancingMorph,ae.skinning=$.skinning,ae.morphTargets=$.morphTargets,ae.morphNormals=$.morphNormals,ae.morphColors=$.morphColors,ae.morphTargetsCount=$.morphTargetsCount,ae.numClippingPlanes=$.numClippingPlanes,ae.numIntersection=$.numClipIntersection,ae.vertexAlphas=$.vertexAlphas,ae.vertexTangents=$.vertexTangents,ae.toneMapping=$.toneMapping}function it(A,$,ae,ue,Z){$.isScene!==!0&&($=Se),w.resetTextureUnits();const Ue=$.fog,Xe=ue.isMeshStandardMaterial?$.environment:null,Ke=P===null?g.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:so,Ze=(ue.isMeshStandardMaterial?U:b).get(ue.envMap||Xe),lt=ue.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,ht=!!ae.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),Je=!!ae.morphAttributes.position,xt=!!ae.morphAttributes.normal,Lt=!!ae.morphAttributes.color;let Ft=bs;ue.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ft=g.toneMapping);const Rn=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,bt=Rn!==void 0?Rn.length:0,et=he.get(ue),Ri=d.state.lights;if(me===!0&&(ye===!0||A!==M)){const Xn=A===M&&ue.id===y;Te.setState(ue,A,Xn)}let St=!1;ue.version===et.__version?(et.needsLights&&et.lightsStateVersion!==Ri.state.version||et.outputColorSpace!==Ke||Z.isBatchedMesh&&et.batching===!1||!Z.isBatchedMesh&&et.batching===!0||Z.isBatchedMesh&&et.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&et.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&et.instancing===!1||!Z.isInstancedMesh&&et.instancing===!0||Z.isSkinnedMesh&&et.skinning===!1||!Z.isSkinnedMesh&&et.skinning===!0||Z.isInstancedMesh&&et.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&et.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&et.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&et.instancingMorph===!1&&Z.morphTexture!==null||et.envMap!==Ze||ue.fog===!0&&et.fog!==Ue||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==Te.numPlanes||et.numIntersection!==Te.numIntersection)||et.vertexAlphas!==lt||et.vertexTangents!==ht||et.morphTargets!==Je||et.morphNormals!==xt||et.morphColors!==Lt||et.toneMapping!==Ft||et.morphTargetsCount!==bt)&&(St=!0):(St=!0,et.__version=ue.version);let Qn=et.currentProgram;St===!0&&(Qn=xe(ue,$,Z));let lr=!1,On=!1,ao=!1;const Nt=Qn.getUniforms(),mi=et.uniforms;if(pe.useProgram(Qn.program)&&(lr=!0,On=!0,ao=!0),ue.id!==y&&(y=ue.id,On=!0),lr||M!==A){pe.buffers.depth.getReversed()?(_e.copy(A.projectionMatrix),V_(_e),G_(_e),Nt.setValue(C,"projectionMatrix",_e)):Nt.setValue(C,"projectionMatrix",A.projectionMatrix),Nt.setValue(C,"viewMatrix",A.matrixWorldInverse);const ss=Nt.map.cameraPosition;ss!==void 0&&ss.setValue(C,Ye.setFromMatrixPosition(A.matrixWorld)),le.logarithmicDepthBuffer&&Nt.setValue(C,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&Nt.setValue(C,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,On=!0,ao=!0)}if(Z.isSkinnedMesh){Nt.setOptional(C,Z,"bindMatrix"),Nt.setOptional(C,Z,"bindMatrixInverse");const Xn=Z.skeleton;Xn&&(Xn.boneTexture===null&&Xn.computeBoneTexture(),Nt.setValue(C,"boneTexture",Xn.boneTexture,w))}Z.isBatchedMesh&&(Nt.setOptional(C,Z,"batchingTexture"),Nt.setValue(C,"batchingTexture",Z._matricesTexture,w),Nt.setOptional(C,Z,"batchingIdTexture"),Nt.setValue(C,"batchingIdTexture",Z._indirectTexture,w),Nt.setOptional(C,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Nt.setValue(C,"batchingColorTexture",Z._colorsTexture,w));const lo=ae.morphAttributes;if((lo.position!==void 0||lo.normal!==void 0||lo.color!==void 0)&&G.update(Z,ae,Qn),(On||et.receiveShadow!==Z.receiveShadow)&&(et.receiveShadow=Z.receiveShadow,Nt.setValue(C,"receiveShadow",Z.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(mi.envMap.value=Ze,mi.flipEnvMap.value=Ze.isCubeTexture&&Ze.isRenderTargetTexture===!1?-1:1),ue.isMeshStandardMaterial&&ue.envMap===null&&$.environment!==null&&(mi.envMapIntensity.value=$.environmentIntensity),On&&(Nt.setValue(C,"toneMappingExposure",g.toneMappingExposure),et.needsLights&&Bt(mi,ao),Ue&&ue.fog===!0&&Ee.refreshFogUniforms(mi,Ue),Ee.refreshMaterialUniforms(mi,ue,z,te,d.state.transmissionRenderTarget[A.id]),ja.upload(C,Le(et),mi,w)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(ja.upload(C,Le(et),mi,w),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&Nt.setValue(C,"center",Z.center),Nt.setValue(C,"modelViewMatrix",Z.modelViewMatrix),Nt.setValue(C,"normalMatrix",Z.normalMatrix),Nt.setValue(C,"modelMatrix",Z.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){const Xn=ue.uniformsGroups;for(let ss=0,rs=Xn.length;ss<rs;ss++){const Ah=Xn[ss];H.update(Ah,Qn),H.bind(Ah,Qn)}}return Qn}function Bt(A,$){A.ambientLightColor.needsUpdate=$,A.lightProbe.needsUpdate=$,A.directionalLights.needsUpdate=$,A.directionalLightShadows.needsUpdate=$,A.pointLights.needsUpdate=$,A.pointLightShadows.needsUpdate=$,A.spotLights.needsUpdate=$,A.spotLightShadows.needsUpdate=$,A.rectAreaLights.needsUpdate=$,A.hemisphereLights.needsUpdate=$}function Ut(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(A,$,ae){he.get(A.texture).__webglTexture=$,he.get(A.depthTexture).__webglTexture=ae;const ue=he.get(A);ue.__hasExternalTextures=!0,ue.__autoAllocateDepthBuffer=ae===void 0,ue.__autoAllocateDepthBuffer||oe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ue.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,$){const ae=he.get(A);ae.__webglFramebuffer=$,ae.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(A,$=0,ae=0){P=A,T=$,E=ae;let ue=!0,Z=null,Ue=!1,Xe=!1;if(A){const Ze=he.get(A);if(Ze.__useDefaultFramebuffer!==void 0)pe.bindFramebuffer(C.FRAMEBUFFER,null),ue=!1;else if(Ze.__webglFramebuffer===void 0)w.setupRenderTarget(A);else if(Ze.__hasExternalTextures)w.rebindTextures(A,he.get(A.texture).__webglTexture,he.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Je=A.depthTexture;if(Ze.__boundDepthTexture!==Je){if(Je!==null&&he.has(Je)&&(A.width!==Je.image.width||A.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(A)}}const lt=A.texture;(lt.isData3DTexture||lt.isDataArrayTexture||lt.isCompressedArrayTexture)&&(Xe=!0);const ht=he.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ht[$])?Z=ht[$][ae]:Z=ht[$],Ue=!0):A.samples>0&&w.useMultisampledRTT(A)===!1?Z=he.get(A).__webglMultisampledFramebuffer:Array.isArray(ht)?Z=ht[ae]:Z=ht,R.copy(A.viewport),I.copy(A.scissor),N=A.scissorTest}else R.copy(J).multiplyScalar(z).floor(),I.copy(W).multiplyScalar(z).floor(),N=de;if(pe.bindFramebuffer(C.FRAMEBUFFER,Z)&&ue&&pe.drawBuffers(A,Z),pe.viewport(R),pe.scissor(I),pe.setScissorTest(N),Ue){const Ze=he.get(A.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ze.__webglTexture,ae)}else if(Xe){const Ze=he.get(A.texture),lt=$||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ze.__webglTexture,ae||0,lt)}y=-1},this.readRenderTargetPixels=function(A,$,ae,ue,Z,Ue,Xe){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=he.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ke=Ke[Xe]),Ke){pe.bindFramebuffer(C.FRAMEBUFFER,Ke);try{const Ze=A.texture,lt=Ze.format,ht=Ze.type;if(!le.textureFormatReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable(ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=A.width-ue&&ae>=0&&ae<=A.height-Z&&C.readPixels($,ae,ue,Z,Be.convert(lt),Be.convert(ht),Ue)}finally{const Ze=P!==null?he.get(P).__webglFramebuffer:null;pe.bindFramebuffer(C.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(A,$,ae,ue,Z,Ue,Xe){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ke=he.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ke=Ke[Xe]),Ke){const Ze=A.texture,lt=Ze.format,ht=Ze.type;if(!le.textureFormatReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=A.width-ue&&ae>=0&&ae<=A.height-Z){pe.bindFramebuffer(C.FRAMEBUFFER,Ke);const Je=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Je),C.bufferData(C.PIXEL_PACK_BUFFER,Ue.byteLength,C.STREAM_READ),C.readPixels($,ae,ue,Z,Be.convert(lt),Be.convert(ht),0);const xt=P!==null?he.get(P).__webglFramebuffer:null;pe.bindFramebuffer(C.FRAMEBUFFER,xt);const Lt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await H_(C,Lt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Je),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Ue),C.deleteBuffer(Je),C.deleteSync(Lt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,$=null,ae=0){A.isTexture!==!0&&(Ao("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,A=arguments[1]);const ue=Math.pow(2,-ae),Z=Math.floor(A.image.width*ue),Ue=Math.floor(A.image.height*ue),Xe=$!==null?$.x:0,Ke=$!==null?$.y:0;w.setTexture2D(A,0),C.copyTexSubImage2D(C.TEXTURE_2D,ae,0,0,Xe,Ke,Z,Ue),pe.unbindTexture()},this.copyTextureToTexture=function(A,$,ae=null,ue=null,Z=0){A.isTexture!==!0&&(Ao("WebGLRenderer: copyTextureToTexture function signature has changed."),ue=arguments[0]||null,A=arguments[1],$=arguments[2],Z=arguments[3]||0,ae=null);let Ue,Xe,Ke,Ze,lt,ht,Je,xt,Lt;const Ft=A.isCompressedTexture?A.mipmaps[Z]:A.image;ae!==null?(Ue=ae.max.x-ae.min.x,Xe=ae.max.y-ae.min.y,Ke=ae.isBox3?ae.max.z-ae.min.z:1,Ze=ae.min.x,lt=ae.min.y,ht=ae.isBox3?ae.min.z:0):(Ue=Ft.width,Xe=Ft.height,Ke=Ft.depth||1,Ze=0,lt=0,ht=0),ue!==null?(Je=ue.x,xt=ue.y,Lt=ue.z):(Je=0,xt=0,Lt=0);const Rn=Be.convert($.format),bt=Be.convert($.type);let et;$.isData3DTexture?(w.setTexture3D($,0),et=C.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(w.setTexture2DArray($,0),et=C.TEXTURE_2D_ARRAY):(w.setTexture2D($,0),et=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,$.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,$.unpackAlignment);const Ri=C.getParameter(C.UNPACK_ROW_LENGTH),St=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Qn=C.getParameter(C.UNPACK_SKIP_PIXELS),lr=C.getParameter(C.UNPACK_SKIP_ROWS),On=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Ft.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ft.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ze),C.pixelStorei(C.UNPACK_SKIP_ROWS,lt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ht);const ao=A.isDataArrayTexture||A.isData3DTexture,Nt=$.isDataArrayTexture||$.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const mi=he.get(A),lo=he.get($),Xn=he.get(mi.__renderTarget),ss=he.get(lo.__renderTarget);pe.bindFramebuffer(C.READ_FRAMEBUFFER,Xn.__webglFramebuffer),pe.bindFramebuffer(C.DRAW_FRAMEBUFFER,ss.__webglFramebuffer);for(let rs=0;rs<Ke;rs++)ao&&C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,he.get(A).__webglTexture,Z,ht+rs),A.isDepthTexture?(Nt&&C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,he.get($).__webglTexture,Z,Lt+rs),C.blitFramebuffer(Ze,lt,Ue,Xe,Je,xt,Ue,Xe,C.DEPTH_BUFFER_BIT,C.NEAREST)):Nt?C.copyTexSubImage3D(et,Z,Je,xt,Lt+rs,Ze,lt,Ue,Xe):C.copyTexSubImage2D(et,Z,Je,xt,Lt+rs,Ze,lt,Ue,Xe);pe.bindFramebuffer(C.READ_FRAMEBUFFER,null),pe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Nt?A.isDataTexture||A.isData3DTexture?C.texSubImage3D(et,Z,Je,xt,Lt,Ue,Xe,Ke,Rn,bt,Ft.data):$.isCompressedArrayTexture?C.compressedTexSubImage3D(et,Z,Je,xt,Lt,Ue,Xe,Ke,Rn,Ft.data):C.texSubImage3D(et,Z,Je,xt,Lt,Ue,Xe,Ke,Rn,bt,Ft):A.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Z,Je,xt,Ue,Xe,Rn,bt,Ft.data):A.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Z,Je,xt,Ft.width,Ft.height,Rn,Ft.data):C.texSubImage2D(C.TEXTURE_2D,Z,Je,xt,Ue,Xe,Rn,bt,Ft);C.pixelStorei(C.UNPACK_ROW_LENGTH,Ri),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,St),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Qn),C.pixelStorei(C.UNPACK_SKIP_ROWS,lr),C.pixelStorei(C.UNPACK_SKIP_IMAGES,On),Z===0&&$.generateMipmaps&&C.generateMipmap(et),pe.unbindTexture()},this.copyTextureToTexture3D=function(A,$,ae=null,ue=null,Z=0){return A.isTexture!==!0&&(Ao("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ae=arguments[0]||null,ue=arguments[1]||null,A=arguments[2],$=arguments[3],Z=arguments[4]||0),Ao('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,$,ae,ue,Z)},this.initRenderTarget=function(A){he.get(A).__webglFramebuffer===void 0&&w.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?w.setTextureCube(A,0):A.isData3DTexture?w.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?w.setTexture2DArray(A,0):w.setTexture2D(A,0),pe.unbindTexture()},this.resetState=function(){T=0,E=0,P=null,pe.reset(),qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}}class or extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class JS{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Iu,this.updateRanges=[],this.version=0,this.uuid=$i()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Sn=new Q;class ll{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=si(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Tt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=si(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=si(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=si(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=si(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array),s=Tt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array),s=Tt(s,this.array),r=Tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Zn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ll(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Rm extends ro{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let wr;const _o=new Q,Er=new Q,Tr=new Q,Ar=new ot,xo=new ot,Pm=new Dt,Ea=new Q,yo=new Q,Ta=new Q,dd=new ot,_c=new ot,pd=new ot;class QS extends on{constructor(e=new Rm){if(super(),this.isSprite=!0,this.type="Sprite",wr===void 0){wr=new Cs;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new JS(t,5);wr.setIndex([0,1,2,0,2,3]),wr.setAttribute("position",new ll(i,3,0,!1)),wr.setAttribute("uv",new ll(i,2,3,!1))}this.geometry=wr,this.material=e,this.center=new ot(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Er.setFromMatrixScale(this.matrixWorld),Pm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Tr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Er.multiplyScalar(-Tr.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;Aa(Ea.set(-.5,-.5,0),Tr,o,Er,s,r),Aa(yo.set(.5,-.5,0),Tr,o,Er,s,r),Aa(Ta.set(.5,.5,0),Tr,o,Er,s,r),dd.set(0,0),_c.set(1,0),pd.set(1,1);let a=e.ray.intersectTriangle(Ea,yo,Ta,!1,_o);if(a===null&&(Aa(yo.set(-.5,.5,0),Tr,o,Er,s,r),_c.set(0,1),a=e.ray.intersectTriangle(Ea,Ta,yo,!1,_o),a===null))return;const l=e.ray.origin.distanceTo(_o);l<e.near||l>e.far||t.push({distance:l,point:_o.clone(),uv:jn.getInterpolation(_o,Ea,yo,Ta,dd,_c,pd,new ot),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Aa(n,e,t,i,s,r){Ar.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(xo.x=r*Ar.x-s*Ar.y,xo.y=s*Ar.x+r*Ar.y):xo.copy(Ar),n.copy(e),n.x+=xo.x,n.y+=xo.y,n.applyMatrix4(Pm)}class ew extends bn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Gn,u=Gn,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class md extends Zn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Cr=new Dt,gd=new Dt,Ca=[],vd=new sr,tw=new Dt,Mo=new Ot,bo=new Qo;class xc extends Ot{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new md(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,tw)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Cr),vd.copy(e.boundingBox).applyMatrix4(Cr),this.boundingBox.union(vd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Cr),bo.copy(e.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(bo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Mo.geometry=this.geometry,Mo.material=this.material,Mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bo.copy(this.boundingSphere),bo.applyMatrix4(i),e.ray.intersectsSphere(bo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cr),gd.multiplyMatrices(i,Cr),Mo.matrixWorld=gd,Mo.raycast(e,Ca);for(let o=0,a=Ca.length;o<a;o++){const l=Ca[o];l.instanceId=r,l.object=this,t.push(l)}Ca.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new md(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ew(new Float32Array(s*this.count),s,this.count,uh,Ei));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class ji extends bn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class nw extends ro{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fm,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Dm extends on{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const yc=new Dt,_d=new Q,xd=new Q;class iw{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vh,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;_d.setFromMatrixPosition(e.matrixWorld),t.position.copy(_d),xd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xd),t.updateMatrixWorld(),yc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(yc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class sw extends iw{constructor(){super(new Rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class rw extends Dm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new sw}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ow extends Dm{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const yd=new Dt;class Lm{constructor(e,t,i=0,s=1/0){this.ray=new mh(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new gh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return yd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yd),this}intersectObject(e,t=!0,i=[]){return Nu(e,this,i,t),i.sort(Md),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Nu(e[s],this,i,t);return i.sort(Md),i}}function Md(n,e){return n.distance-e.distance}function Nu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)Nu(r[o],e,t,!0)}}class bd{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(vn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class aw extends ir{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rh);const eo={none:{bg:"rgba(0,0,0,0)",headerBg:"rgba(18,18,42,0.65)",text:"#e8f2ff",textHeader:"#6a90b8",border:"#2a3a50",accent:"#40a0f0",rowAlt:"rgba(255,255,255,0.018)"},phosphor:{bg:"#060d06",headerBg:"#030703",text:"#33ff33",textHeader:"#00cc00",border:"#0a250a",accent:"#80ff80",rowAlt:"rgba(51,255,51,0.025)"},amber:{bg:"#0a0700",headerBg:"#060400",text:"#ffb000",textHeader:"#ffd000",border:"#2a1500",accent:"#ffd060",rowAlt:"rgba(255,176,0,0.025)"},paper:{bg:"rgba(0,0,0,0)",headerBg:"rgba(255,255,255,0.65)",text:"#222222",textHeader:"#158cba",border:"#bfc8d4",accent:"#158cba",rowAlt:"rgba(21,140,186,0.04)"}},tn=30,Ou=12,lw=10,Ka=14,Im=5;function cl(){return`${Ou}px system-ui, -apple-system, sans-serif`}function Um(n,e,t){const i=String(e??"");if(!i)return[""];const s=i.split(/\s+/).filter(Boolean);if(s.length===0)return[""];const r=[];let o="";for(const a of s){const l=o?o+" "+a:a;!o||n.measureText(l).width<=t?o=l:(r.push(o),o=a)}return o&&r.push(o),r.length?r:[""]}function cw(n,e){return Math.max(e,n*Ka+Im*2)}function xh(n,e){const t=new Array(e+1);t[0]=0;for(let i=0;i<e;i++)t[i+1]=t[i]+(n[i]??0);return t}function ul(n,e){if(e<=0)return 0;let t=0,i=n.length-1;for(;t<i;){const s=t+i+1>>1;n[s]<=e?t=s:i=s-1}return t}const Fm=28;function uw(n,e){if(typeof e=="function")return e(n);const t=n.filter(s=>s!=null&&s!=="");if(e==="count")return t.length;const i=t.map(s=>Number(s)).filter(s=>!Number.isNaN(s));if(i.length===0)return null;switch(e){case"sum":return i.reduce((s,r)=>s+r,0);case"avg":return i.reduce((s,r)=>s+r,0)/i.length;case"min":return Math.min(...i);case"max":return Math.max(...i)}}function hw(n,e){const t=n.getContext("2d");if(!t)return;const i=e.dpr&&e.dpr>0?e.dpr:1;t.setTransform(i,0,0,i,0,0);const s=n.width/i,r=n.height/i,o=eo[e.theme]??eo.none,{cols:a,rows:l,pinnedRows:c,rowHeight:u,scrollY:h,scrollX:f,glow:m}=e;t.clearRect(0,0,s,r),t.fillStyle=o.bg,t.fillRect(0,0,s,r),t.save(),t.beginPath(),t.rect(0,0,s,r),t.clip();const v=c.length*u,x=e.aggregateRow?Fm:0,p=r-tn-v-x;t.fillStyle=o.headerBg,t.fillRect(0,0,s,tn),t.textBaseline="middle",t.textAlign="left";let d=-f;for(let B=0;B<a.length;B++){const J=a[B];if(d+J.width<=0){d+=J.width;continue}if(d>=s)break;const W=!!e.colFilters[J.colId],de=e.sorts.findIndex(ye=>ye.colId===J.colId),ne=de>=0,me=(J.colDef.headerName??J.colId).toUpperCase();if(t.save(),t.beginPath(),t.rect(d,0,J.width,tn),t.clip(),t.font=`bold ${lw}px system-ui, -apple-system, sans-serif`,t.fillStyle=W?o.accent:o.textHeader,m?(t.shadowColor=o.textHeader,t.shadowBlur=10,t.fillText(me,d+8,tn/2),t.shadowBlur=4,t.fillText(me,d+8,tn/2),t.shadowBlur=0):t.fillText(me,d+8,tn/2),ne){const ye=t.measureText(me).width;t.font="8px system-ui, -apple-system, sans-serif",t.fillStyle=o.accent;const _e=e.sorts[de].dir==="asc"?"▲":"▼";t.fillText(e.sorts.length>1?`${_e}${de+1}`:_e,d+8+ye+4,tn/2)}J.colDef.filter&&(t.font="13px system-ui, -apple-system, sans-serif",t.fillStyle=W?o.accent:o.textHeader,t.globalAlpha=W?1:.38,t.fillText("⌕",d+J.width-20,tn/2),t.globalAlpha=1),t.restore(),t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(d+J.width-.5,0),t.lineTo(d+J.width-.5,tn),t.stroke(),d+=J.width}t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(0,tn-.5),t.lineTo(s,tn-.5),t.stroke(),t.save(),t.beginPath(),t.rect(0,tn,s,p),t.clip();const _=e.rowHeights&&e.rowHeights.length===l.length?e.rowHeights:null,S=_?xh(_,l.length):null,g=B=>S?S[B]:B*u,L=B=>_?_[B]:u,T=S?ul(S,h):Math.max(0,Math.floor(h/u));let E;if(S)for(E=T;E<l.length&&g(E)<h+p;)E++;else E=Math.min(l.length,Math.ceil((h+p)/u));const P=e.selectionAnchorRow??e.selectedRow,y=e.selectionAnchorCol??e.selectedCol,M=e.selectedRow>=0&&P>=0?Math.min(e.selectedRow,P):-1,R=e.selectedRow>=0&&P>=0?Math.max(e.selectedRow,P):-1,I=e.selectedCol>=0&&y>=0?Math.min(e.selectedCol,y):-1,N=e.selectedCol>=0&&y>=0?Math.max(e.selectedCol,y):-1,X=R>M||N>I;let Y=Number.POSITIVE_INFINITY,q=Number.NEGATIVE_INFINITY,te=Number.POSITIVE_INFINITY,z=Number.NEGATIVE_INFINITY;const re=(B,J,W,de)=>{m?(t.shadowColor=de,t.shadowBlur=12,t.fillText(B,J,W),t.shadowBlur=6,t.fillText(B,J,W),t.shadowBlur=2,t.fillText(B,J,W),t.shadowBlur=0):t.fillText(B,J,W)};for(let B=T;B<E;B++){const J=l[B],W=L(B),de=tn+g(B)-h;B%2===1&&(t.fillStyle=o.rowAlt,t.fillRect(0,de,s,W));const ne=B>=M&&B<=R;B===e.hoveredRow&&!ne&&(t.fillStyle="rgba(255,255,255,0.045)",t.fillRect(0,de,s,W)),ne&&!X&&(t.fillStyle=Mc(o.accent,.1),t.fillRect(0,de,s,W)),t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(0,de+W-.5),t.lineTo(s,de+W-.5),t.stroke();let me=-f;for(let ye=0;ye<a.length;ye++){const _e=a[ye];if(me+_e.width<=0){me+=_e.width;continue}if(me>=s)break;const Ge=ne&&ye>=I&&ye<=N;Ge&&X&&(t.fillStyle=Mc(o.accent,.14),t.fillRect(me,de,_e.width,W)),Ge&&(me<Y&&(Y=me),me+_e.width>q&&(q=me+_e.width),de<te&&(te=de),de+W>z&&(z=de+W));const Ye=e.getCellStyle(_e,J),$e=Ye.color??o.text,Se=Ye.textAlign??"left",D=e.formatCell(_e,J);if(t.save(),t.beginPath(),t.rect(me+1,de,_e.width-2,W),t.clip(),t.font=cl(),t.fillStyle=$e,t.textBaseline="middle",_e.colDef.wrap){t.textAlign="left";const F=Um(t,D,Math.max(20,_e.width-16));let C=de+Im+Ka/2;for(const ge of F){if(C-Ka/2>=de+W)break;re(ge,me+8,C,$e),C+=Ka}}else{const F=Se==="right"?me+_e.width-8:me+8;t.textAlign=Se==="right"?"right":"left",re(D,F,de+W/2,$e)}t.restore(),B===e.selectedRow&&ye===e.selectedCol&&(t.strokeStyle=o.accent,t.lineWidth=2,t.strokeRect(me+1.5,de+1.5,_e.width-3,W-3)),t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(me+_e.width-.5,de),t.lineTo(me+_e.width-.5,de+W),t.stroke(),me+=_e.width}}if(X&&Y<q&&te<z&&(t.strokeStyle=o.accent,t.lineWidth=2,t.strokeRect(Y+.5,te+.5,q-Y-1,z-te-1)),t.restore(),c.length>0){const B=r-v-x;t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(0,B-.5),t.lineTo(s,B-.5),t.stroke();for(let J=0;J<c.length;J++){const W=c[J],de=B+J*u;t.fillStyle="rgba(0,0,0,0.35)",t.fillRect(0,de,s,u);let ne=-f;for(let me=0;me<a.length;me++){const ye=a[me];if(ne+ye.width<=0){ne+=ye.width;continue}if(ne>=s)break;const _e=e.getCellStyle(ye,W),Ge=_e.color??o.text,Ye=_e.textAlign??"left",$e=e.formatCell(ye,W);t.save(),t.beginPath(),t.rect(ne+1,de,ye.width-2,u),t.clip(),t.font=`bold ${Ou}px system-ui, -apple-system, sans-serif`,t.fillStyle=Ge,t.textBaseline="middle",Ye==="right"?(t.textAlign="right",t.fillText($e,ne+ye.width-8,de+u/2)):(t.textAlign="left",t.fillText($e,ne+8,de+u/2)),t.restore(),t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(ne+ye.width-.5,de),t.lineTo(ne+ye.width-.5,de+u),t.stroke(),ne+=ye.width}t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(0,de+u-.5),t.lineTo(s,de+u-.5),t.stroke()}}if(e.aggregateRow){const B=r-x;t.fillStyle=Mc(o.accent,.1),t.fillRect(0,B,s,x),t.strokeStyle=o.accent,t.lineWidth=1.5,t.beginPath(),t.moveTo(0,B-.5),t.lineTo(s,B-.5),t.stroke();let J=-f;for(let W=0;W<a.length;W++){const de=a[W];if(J+de.width<=0){J+=de.width;continue}if(J>=s)break;const me=e.getCellStyle(de,e.aggregateRow).textAlign??"left",ye=e.aggregateRow[de.colId]??"";t.save(),t.beginPath(),t.rect(J+1,B,de.width-2,x),t.clip(),t.font=`bold ${Ou}px system-ui, -apple-system, sans-serif`,t.fillStyle=o.accent,t.textBaseline="middle",m&&(t.shadowColor=o.accent,t.shadowBlur=8),me==="right"?(t.textAlign="right",t.fillText(ye,J+de.width-8,B+x/2)):(t.textAlign="left",t.fillText(ye,J+8,B+x/2)),t.shadowBlur=0,t.restore(),t.strokeStyle=o.border,t.lineWidth=1,t.beginPath(),t.moveTo(J+de.width-.5,B),t.lineTo(J+de.width-.5,B+x),t.stroke(),J+=de.width}}t.restore()}function Mc(n,e){if(n.startsWith("rgba")||n.startsWith("rgb"))return n.replace(/[\d.]+\)$/,`${e})`);const t=parseInt(n.slice(1,3),16),i=parseInt(n.slice(3,5),16),s=parseInt(n.slice(5,7),16);return`rgba(${t},${i},${s},${e})`}const Ra=190,bc=34;function fw(n,e,t){const i=Math.max(4,Math.min(e,n-Ra-4)),s=tn+6,r=t?26:0;return{box:{x:i,y:s,w:Ra,h:bc},input:{x:i+9,y:s+5,w:Ra-18-r,h:bc-10},clear:t?{x:i+Ra-28,y:s,w:28,h:bc}:null}}const Sc=(n,e,t,i=0)=>n>=t.x-i&&n<=t.x+t.w+i&&e>=t.y&&e<=t.y+t.h;function Pa(n,e,t,i=1){return t.clear&&Sc(n,e,t.clear,4*(i-1))?"clear":Sc(n,e,t.input)?"input":Sc(n,e,t.box)?"inside":"outside"}function dw(n,e,t,i,s){const{box:r,input:o,clear:a}=e;n.save(),n.fillStyle="rgba(8,12,22,0.94)",n.strokeStyle=s.accent,n.lineWidth=1,n.beginPath(),n.roundRect(r.x+.5,r.y+.5,r.w-1,r.h-1,4),n.fill(),n.stroke(),n.fillStyle="rgba(255,255,255,0.05)",n.beginPath(),n.roundRect(o.x,o.y,o.w,o.h,3),n.fill(),n.beginPath(),n.rect(o.x,o.y,o.w,o.h),n.clip(),n.font=cl(),n.textBaseline="middle";const l=o.y+o.h/2+1,c=5;if(t){n.fillStyle=s.text;const u=n.measureText(t).width,h=u>o.w-2*c-2?o.x+o.w-c-2-u:o.x+c;n.fillText(t,h,l),i&&(n.fillStyle=s.accent,n.fillRect(Math.min(h+u+1,o.x+o.w-c),o.y+4,1.5,o.h-8))}else n.fillStyle=s.textHeader,n.fillText("Filter…",o.x+c,l),i&&(n.fillStyle=s.accent,n.fillRect(o.x+c,o.y+4,1.5,o.h-8));n.restore(),a&&(n.save(),n.font=cl(),n.textBaseline="middle",n.textAlign="center",n.fillStyle=s.textHeader,n.fillText("✕",a.x+a.w/2,a.y+a.h/2+1),n.restore())}function pw(n,e,t){const i=n-.5,s=e-.5,r=Math.abs(t),o=(i*i+s*s)*r;if(t<0){const c=.5*r,h=1/(1-2*(.5*(1+c)*c)),f=(i+i*(1+o)*o*-1)*h,m=(s+s*(1+o)*o*-1)*h;return[.5+f,.5+m]}const a=i*(1+o)*o,l=s*(1+o)*o;return[n+a,e+l]}function Nm(n,e,t,i,s,r=t,o=i){const a=n/t,l=1-e/i,[c,u]=pw(a,l,s);return c<0||c>1||u<0||u>1?[-1,-1]:[c*r,(1-u)*o]}function wc(n,e){let t=0;for(let i=0;i<n;i++)t+=e[i].width;return t}function mw(n,e,t,i=1){return n>=e+t-24*i&&n<e+t}function Sd(n,e,t,i=1){const s=e+t;return n>=s-6*i&&n<=s+1*i}function gw(n,e,t,i,s,r,o,a,l,c=!1,u){const h=n+l;let f=-1,m=0;for(let _=0;_<t.length;_++){if(h>=m&&h<m+t[_].width){f=_;break}m+=t[_].width}if(e<tn)return{area:"header",colIdx:f,rowIdx:-1};const v=c?Fm:0;if(v>0&&e>=o-v)return{area:"agg",colIdx:f,rowIdx:-1};const x=a*s;if(x>0&&e>=o-x-v){const _=Math.floor((e-(o-x-v))/s);return{area:"pinned",colIdx:f,rowIdx:_}}const p=e-tn+r,d=u&&u.length===i?ul(xh(u,i),p):Math.floor(p/s);return d>=0&&d<i?{area:"body",colIdx:f,rowIdx:d}:{area:"none",colIdx:-1,rowIdx:-1}}function nr(n){return n/45*.55}function Om(n){const e=Math.abs(nr(n));if(e===0)return 1;if(n<0){const i=.5*e;return 1/(1-2*(.5*(1+i)*i))}const t=.25*e;return 1+2*(.5*(1+t)*t)}const vw=500,Bm=vw/2,Bu=1.6,km=`
  uniform vec2  uMouseUV;    // mouse position in UV space; (-999,-999) = lens off
  uniform float uLensR;      // lens radius in aspect-corrected units (0 = disabled)
  uniform float uLensZoom;   // lens magnification factor (~1.6)
  uniform vec3  uLensTint;   // ring tint (phosphor accent)
  uniform float uAspect;     // canvas W / H — needed to draw a circular lens
`,zm=`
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
`,Hm=`
    // Lens ring — visually masks the magnification seam at the rim.
    if (uLensR > 0.0) {
      vec2  rd       = (vUv - uMouseUV) * vec2(uAspect, 1.0);
      float ringDist = abs(length(rd) - uLensR);
      float ring     = 1.0 - smoothstep(0.002, 0.012, ringDist);
      color.rgb     += uLensTint * ring * 0.32;
    }
`;function Vm(){return{uMouseUV:{value:new ot(-999,-999)},uLensR:{value:0},uLensZoom:{value:Bu},uLensTint:{value:new mt(7268263)},uAspect:{value:1}}}const sn={x:-999,y:-999};function Gm(n,e,t,i,s){const r=e&&t.x!==-999;n.uniforms.uMouseUV.value.set(t.x,t.y),n.uniforms.uLensR.value=r&&s>0?Bm/s:0,n.uniforms.uAspect.value=s>0?i/s:1}function ea(n,e){const t=e.getBoundingClientRect();return{x:(n.clientX-t.left)/t.width,y:1-(n.clientY-t.top)/t.height}}const _w=`
  varying vec2 vUv;
  void main() {
    vUv         = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,xw=`
  varying vec2 vUv;
  void main() {
    vUv         = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,yw=`
  uniform sampler2D uTex;
  uniform float     uStrength;
  uniform float     uScanlines;
  uniform float     uVignette;
  ${km}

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

  ${zm}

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
    ${Hm}
    gl_FragColor = color;
  }
`;function Mw(n,e,t){const i=n-.5,s=e-.5,r=Math.abs(t),o=(i*i+s*s)*r,a=(1+o)*o*Math.sign(t);let l=i+i*a,c=s+s*a;if(t<0){const u=.5*r,h=.5*(1+u)*u;l/=1-2*h,c/=1-2*h}return{x:.5+l,y:.5+c}}function bw(n,e,t,i,s,r){if(!i||t.x===sn.x||r<=0)return{x:n,y:e};const o=s/r,a=Bm/r,l=(n-t.x)*o,c=e-t.y,u=Math.hypot(l,c);if(u>=a)return{x:n,y:e};const h=u/a,f=Math.min(Math.max((h-.88)/(1-.88),0),1),m=f*f*(3-2*f),v=Bu+(1-Bu)*m;return{x:t.x+l/v/o,y:t.y+c/v}}class is{constructor(e){He(this,"canvas");He(this,"material");He(this,"mode");He(this,"dpr",1);He(this,"logicalW",0);He(this,"logicalH",0);He(this,"screenW",0);He(this,"screenH",0);He(this,"texture");He(this,"painter");He(this,"maxDpr");He(this,"look",{curvature:0,scanlines:!0,vignette:!0,magnify:!1});He(this,"mouse",{x:sn.x,y:sn.y});He(this,"anisotropy",1);this.painter=e.paint,this.mode=e.mode??"screen",this.maxDpr=e.maxDpr??2,this.canvas=document.createElement("canvas"),this.texture=this.makeTexture(),this.material=new Jn({uniforms:{uTex:{value:this.texture},uStrength:{value:0},uScanlines:{value:1},uVignette:{value:1},...Vm()},vertexShader:this.mode==="world"?xw:_w,fragmentShader:yw,transparent:!0,side:this.mode==="world"?ii:Qi})}setAnisotropy(e){this.anisotropy=Math.max(1,e),this.texture.anisotropy=this.anisotropy,this.texture.needsUpdate=!0}makeTexture(){const e=new ji(this.canvas);return e.magFilter=rn,this.mode==="world"?(e.generateMipmaps=!0,e.minFilter=xs,e.anisotropy=this.anisotropy):e.minFilter=rn,e}resize(e,t,i=window.devicePixelRatio||1){if(!e||!t)return!1;const s=Math.min(i,this.maxDpr),r=Math.round(e*s),o=Math.round(t*s);return this.canvas.width===r&&this.canvas.height===o&&this.dpr===s?!1:(this.dpr=s,this.logicalW=e,this.logicalH=t,this.canvas.width=r,this.canvas.height=o,this.texture.dispose(),this.texture=this.makeTexture(),this.material.uniforms.uTex.value=this.texture,!0)}setLook(e){this.look={...this.look,...e}}setScreenSize(e,t){this.screenW=e,this.screenH=t}setLens(e){this.mouse.x=e?e.x:sn.x,this.mouse.y=e?e.y:sn.y}syncUniforms(){const e=this.material.uniforms;e.uStrength.value=nr(this.look.curvature),e.uScanlines.value=this.look.scanlines?1:0,e.uVignette.value=this.look.vignette?1:0,Gm(this.material,this.look.magnify,this.mouse,this.screenW||this.logicalW||this.canvas.width,this.screenH||this.logicalH||this.canvas.height)}paint(e){this.canvas.width&&(this.painter(this.canvas,{dpr:this.dpr,glow:e}),this.texture.needsUpdate=!0)}paintOnly(e){this.canvas.width&&this.painter(this.canvas,{dpr:this.dpr,glow:e})}contentPoint(e,t){const i=bw(e,t,this.mouse,this.look.magnify,this.screenW||this.logicalW,this.screenH||this.logicalH),s=Mw(i.x,i.y,nr(this.look.curvature));return s.x<0||s.x>1||s.y<0||s.y>1?null:{x:s.x*this.logicalW,y:(1-s.y)*this.logicalH}}dispose(){this.texture.dispose(),this.material.dispose()}}const Sw=600;function Wm(n){const e=yl(!0);return e.run(()=>ww(n,e))}function ww(n,e){var gt,_t;const{emit:t,host:i}=n,s=Re(((gt=n.rowData)==null?void 0:gt.call(n))??[]),r=Re(((_t=n.pinnedBottomRowData)==null?void 0:_t.call(n))??[]),o=Re(""),a=Re([]),l=Or({}),c=Or({}),u=Or(new Set),h=Re(0),f=Re(0),m=Re(0),v=Re(0),x=Re(0),p=Re(0),d=Re(0),_=Re(-1),S=Re(null),g=Re(null),L=Re(null),T=Re(""),E=Re(0);let P=null;const y=Re(!0);let M=null;nt(L,O=>{var ie;M&&(clearInterval(M),M=null),O?(y.value=!0,M=setInterval(()=>{y.value=!y.value,i.redraw()},530),Mn(()=>{var ce;return(ce=i.focusFilterInput)==null?void 0:ce.call(i)})):(P=null,(ie=i.blurFilterInput)==null||ie.call(i)),i.redraw()});function R(O){return O.colId??O.field??(O.headerName?O.headerName.toLowerCase().replace(/\s+/g,"_"):void 0)??`col_${Math.random().toString(36).slice(2,7)}`}const I=ct(()=>{var ie;const O=((ie=n.defaultColDef)==null?void 0:ie.call(n))??{};return n.columnDefs().filter(ce=>!u.has(R(ce))).map(ce=>{const Ce=R(ce),xe={...O,...ce};return{colId:Ce,colDef:xe,width:c[Ce]??xe.width??100}})}),N=ct(()=>{const O=f.value;if(!O)return I.value;const ie=I.value.reduce((xe,Le)=>xe+Le.width,0);if(!ie||ie>=O)return I.value;const ce=O/ie;let Ce=0;return I.value.map((xe,Le)=>{const it=Le===I.value.length-1?O-Ce:Math.max(8,Math.round(xe.width*ce));return Ce+=it,{...xe,width:it}})}),X=ct(()=>{const O=N.value.reduce((ie,ce)=>ie+ce.width,0);return Math.max(0,O-f.value)});function Y(O,ie){if(ie.colDef.valueGetter)return ie.colDef.valueGetter({data:O,colDef:ie.colDef});if(ie.colDef.field)return O[ie.colDef.field]}function q(O,ie){const ce=Y(ie,O);return O.colDef.valueFormatter?O.colDef.valueFormatter({value:ce,data:ie,colDef:O.colDef})??"":O.colDef.cellRenderer?(O.colDef.cellRenderer({value:ce,data:ie,colDef:O.colDef})??"").replace(/<[^>]+>/g,""):ce==null?"":String(ce)}function te(O,ie){return O.colDef.cellStyle?typeof O.colDef.cellStyle=="function"?O.colDef.cellStyle({value:Y(ie,O),data:ie,colDef:O.colDef})??{}:O.colDef.cellStyle:{}}function z(){return n.columnDefs().map((O,ie)=>({d:O,i:ie})).filter(({d:O})=>O.sort).sort((O,ie)=>(O.d.sortIndex??O.i)-(ie.d.sortIndex??ie.i)).map(({d:O})=>({colId:R(O),dir:O.sort}))}const re=ct(()=>{h.value;let O=s.value;const ie=o.value.trim().toLowerCase();ie&&(O=O.filter(Ce=>I.value.some(xe=>String(Y(Ce,xe)??"").toLowerCase().includes(ie))));for(const[Ce,xe]of Object.entries(l)){if(!xe)continue;const Le=I.value.find(ke=>ke.colId===Ce);if(Le)if(xe.startsWith("__eq__")){const ke=xe.slice(6).toLowerCase();O=O.filter(it=>String(Y(it,Le)??"").toLowerCase()===ke)}else{const ke=xe.toLowerCase();O=O.filter(it=>String(Y(it,Le)??"").toLowerCase().includes(ke))}}const ce=a.value.map(({colId:Ce,dir:xe})=>({col:I.value.find(Le=>Le.colId===Ce),dir:xe})).filter(Ce=>!!Ce.col);return ce.length&&(O=[...O].sort((Ce,xe)=>{for(const{col:Le,dir:ke}of ce){const it=Y(Ce,Le),Bt=Y(xe,Le);let Ut=0;if(Le.colDef.comparator?Ut=Le.colDef.comparator(it,Bt):typeof it=="number"&&typeof Bt=="number"?Ut=it-Bt:Ut=String(it??"").localeCompare(String(Bt??""),void 0,{numeric:!0}),Ut)return ke==="asc"?Ut:-Ut}return 0})),O});let B=null;function J(){if(typeof document>"u")return null;B||(B=document.createElement("canvas"));const O=B.getContext("2d");return O&&(O.font=cl()),O}const W=ct(()=>N.value.some(O=>O.colDef.wrap)),de=ct(()=>{if(!W.value)return null;const O=J();if(!O)return null;const ie=N.value.filter(Ce=>Ce.colDef.wrap),ce=n.rowHeight();return re.value.map(Ce=>{let xe=1;for(const Le of ie){const ke=Um(O,q(Le,Ce),Math.max(20,Le.width-16));ke.length>xe&&(xe=ke.length)}return cw(xe,ce)})}),ne=ct(()=>de.value?xh(de.value,re.value.length):null),me=ct(()=>ne.value?ne.value[re.value.length]:re.value.length*n.rowHeight()),ye=ct(()=>{const O=r.value.length*n.rowHeight();return Math.max(0,m.value-tn-O)}),_e=ct(()=>Math.max(0,me.value-ye.value)),Ge=ct(()=>Math.max(1,Math.floor(ye.value/n.rowHeight()))),Ye=ct(()=>{const O=re.value.length;if(O===0)return 0;const ie=ne.value?ul(ne.value,p.value):Math.floor(p.value/n.rowHeight());return Math.min(O-1,ie)}),$e=ct(()=>{const O=re.value.length;return O===0?0:ne.value?Math.min(O-1,ul(ne.value,p.value+ye.value-1)):Math.min(O-1,Ye.value+Ge.value-1)}),Se=ct(()=>{const O=I.value.filter(xe=>xe.colDef.aggFunc!=null);if(O.length===0)return null;const ie=re.value,ce={};for(const xe of O){const Le=ie.map(it=>Y(it,xe)),ke=uw(Le,xe.colDef.aggFunc);if(ke==null){ce[xe.colId]="";continue}ce[xe.colId]=xe.colDef.aggValueFormatter?xe.colDef.aggValueFormatter(ke):String(ke)}const Ce=O[0].colId;return ce[Ce]===""&&(ce[Ce]="Σ"),ce});nt(re,()=>{p.value=0,S.value=null}),nt(X,()=>{d.value=Math.min(d.value,X.value)}),nt(_e,()=>{p.value=Math.min(p.value,_e.value)}),nt([re,()=>r.value,N,p,_,S],()=>Mn(()=>i.redraw())),nt(S,O=>{if(!O)return;const ie=re.value[O.row],ce=N.value[O.col];ie&&ce&&t("cell-selected",{data:ie,row:O.row,col:O.col,colId:ce.colId})});function D(O,ie,ce,Ce){v.value=ce,x.value=Ce,f.value=O,m.value=ie,d.value=Math.max(0,Math.min(X.value,d.value)),p.value=Math.max(0,Math.min(_e.value,p.value))}function F(O){const ie=ne.value,ce=ie?ie[O]:O*n.rowHeight(),Ce=ie?ie[O+1]:ce+n.rowHeight();ce<p.value?p.value=ce:Ce>p.value+ye.value&&(p.value=Math.min(_e.value,Ce-ye.value))}function C(O){var xe;if(!f.value)return;let ie=0;for(let Le=0;Le<O;Le++)ie+=N.value[Le].width;const ce=((xe=N.value[O])==null?void 0:xe.width)??0,Ce=ie-d.value;Ce<0?d.value=Math.max(0,ie):Ce+ce>f.value&&(d.value=Math.min(X.value,ie+ce-f.value))}function ge(){p.value=Math.max(0,p.value-ye.value),i.redraw()}function oe(){p.value=Math.min(_e.value,p.value+ye.value),i.redraw()}let le=!1,pe="",ve=0,he=0,w=1,b=!1,U=!1,V=0,ee=0,se=0,Pe=0,Ee=!1;function Ie(O,ie,ce=1){var Ce;le=!0,pe=O,ve=ie,w=ce,he=((Ce=N.value.find(xe=>xe.colId===O))==null?void 0:Ce.width)??100,b=!1}function je(O,ie){U=!0,Ee=!1,V=O,ee=ie,se=d.value,Pe=p.value}function Te(O,ie){const ce=V-O,Ce=ee-ie;(Math.abs(ce)>4||Math.abs(Ce)>4)&&(Ee=!0),d.value=Math.max(0,Math.min(X.value,se+ce)),p.value=Math.max(0,Math.min(_e.value,Pe+Ce)),i.redraw()}function Ne(){U&&(Ee&&(b=!0),U=!1)}function k(O,ie){if(U){Te(O,ie);return}if(!le)return;const ce=f.value,Ce=Math.max(30,he+(O-ve)*w),xe=I.value.filter(ke=>ke.colId!==pe).reduce((ke,it)=>ke+it.width,0),Le=ce-Ce;Le>10&&(c[pe]=Math.max(10,Math.round(Ce*xe/Le))),i.redraw()}function G(){Ne(),le&&(le=!1,b=!0,t("column-resized"))}function K(O,ie){return gw(O,ie,N.value,re.value.length,n.rowHeight(),p.value,m.value,r.value.length,d.value,Se.value!==null,de.value??void 0)}let De=0;function Be(O,ie,ce){L.value=null;const Ce=Date.now();if(O!==0){De=Ce,d.value=Math.max(0,Math.min(X.value,d.value+O)),i.redraw();return}if(ce&&ie!==0){De=Ce,d.value=Math.max(0,Math.min(X.value,d.value+ie)),i.redraw();return}Ce-De<Sw||(p.value=Math.max(0,Math.min(_e.value,p.value+ie)),i.redraw())}function qe(O){if(O.cx<0)return _.value=-1,i.redraw(),null;if(L.value&&P){const Ce=Pa(O.cx,O.cy,P,O.hitScale);if(Ce!=="outside")return _.value=-1,i.redraw(),Ce==="clear"?"pointer":"text"}const ie=K(O.cx,O.cy);_.value=ie.area==="body"?ie.rowIdx:-1;let ce;if(ie.area==="header"&&ie.colIdx>=0){const Ce=N.value[ie.colIdx],xe=wc(ie.colIdx,N.value),Le=O.cx+d.value;ce=Ce&&Sd(Le,xe,Ce.width,O.hitScale)?"col-resize":"pointer"}else ie.area==="body"?ce="pointer":ce="default";return i.redraw(),ce}function H(){_.value=-1,i.redraw()}function Ae(O,ie,ce){if(O.cx<0||L.value&&P&&Pa(O.cx,O.cy,P,O.hitScale)!=="outside")return;if(O.cy>=tn){je(ie,ce);return}const Ce=O.cx+d.value;for(let xe=0;xe<N.value.length;xe++){const Le=N.value[xe],ke=wc(xe,N.value);if(Le.colDef.resizable!==!1&&Sd(Ce,ke,Le.width,O.hitScale)){Ie(Le.colId,ie,O.hitScale);return}}}function fe(O,ie){var xe,Le,ke;const ce={stopPropagation:!1};if(b)return b=!1,ce;if(le)return ce;if(O.cx<0)return L.value=null,ce;if(L.value&&P){const it=Pa(O.cx,O.cy,P,O.hitScale);if(it==="clear")return j(),ce;if(it!=="outside")return(xe=i.focusFilterInput)==null||xe.call(i),ce;L.value=null}const Ce=K(O.cx,O.cy);if(Ce.area==="header"&&Ce.colIdx>=0){const it=N.value[Ce.colIdx],Bt=wc(Ce.colIdx,N.value),Ut=O.cx+d.value;if(it.colDef.filter&&mw(Ut,Bt,it.width,O.hitScale))ce.stopPropagation=!0,L.value===it.colId?L.value=null:(L.value=it.colId,T.value=(Le=l[it.colId])!=null&&Le.startsWith("__eq__")?l[it.colId].slice(6):l[it.colId]??"",E.value=Math.max(0,Bt-d.value));else if(it.colDef.sortable!==!1){L.value=null;const A=a.value.find(ae=>ae.colId===it.colId),$=A?A.dir==="asc"?"desc":null:"asc";ie.shiftKey?a.value=A?$?a.value.map(ae=>ae.colId===it.colId?{colId:ae.colId,dir:$}:ae):a.value.filter(ae=>ae.colId!==it.colId):[...a.value,{colId:it.colId,dir:"asc"}]:a.value=$?[{colId:it.colId,dir:$}]:[],t("sort-changed")}return ce}if(L.value=null,Ce.area==="body"&&Ce.rowIdx>=0&&Ce.colIdx>=0){const it=Ce.rowIdx;ie.shiftKey&&S.value?(g.value||(g.value={...S.value}),S.value={row:it,col:Ce.colIdx}):(S.value={row:it,col:Ce.colIdx},g.value={row:it,col:Ce.colIdx}),(ke=i.focusCanvas)==null||ke.call(i);const Bt=re.value[it],Ut=N.value[Ce.colIdx];Bt&&Ut&&(t("row-clicked",{data:Bt,event:ie}),t("cell-selected",{data:Bt,row:it,col:Ce.colIdx,colId:Ut.colId}))}return ce}function Me(O){L.value&&(O&&P&&O.cx>=0&&Pa(O.cx,O.cy,P,O.hitScale)!=="outside"||(L.value=null))}function Fe(O){const ce=N.value.length-1,Ce=re.value.length-1;if(!S.value){["ArrowDown","ArrowUp","ArrowLeft","ArrowRight","Tab","Enter"].includes(O.key)&&(O.preventDefault(),S.value={row:Ye.value,col:0},g.value={row:Ye.value,col:0});return}let{row:xe,col:Le}=S.value;const ke=(it,Bt,Ut=!1)=>{xe=Math.max(0,Math.min(Ce,it)),Le=Math.max(0,Math.min(ce,Bt)),S.value={row:xe,col:Le},Ut||(g.value={row:xe,col:Le}),F(xe),C(Le)};switch(O.key){case"ArrowDown":O.preventDefault(),ke(xe+1,Le,O.shiftKey);break;case"ArrowUp":O.preventDefault(),ke(xe-1,Le,O.shiftKey);break;case"ArrowRight":O.preventDefault(),O.shiftKey?ke(xe,Le+1,!0):Le<ce?ke(xe,Le+1):ke(xe+1,0);break;case"ArrowLeft":O.preventDefault(),O.shiftKey?ke(xe,Le-1,!0):Le>0?ke(xe,Le-1):ke(xe-1,ce);break;case"Tab":O.preventDefault(),O.shiftKey?Le>0?ke(xe,Le-1):ke(xe-1,ce):Le<ce?ke(xe,Le+1):ke(xe+1,0);break;case"Enter":O.preventDefault(),O.shiftKey?ke(xe-1,Le):ke(xe+1,Le);break;case"Home":O.preventDefault(),O.ctrlKey||O.metaKey?ke(0,0,O.shiftKey):ke(xe,0,O.shiftKey);break;case"End":O.preventDefault(),O.ctrlKey||O.metaKey?ke(Ce,ce,O.shiftKey):ke(xe,ce,O.shiftKey);break;case"PageDown":O.preventDefault(),ke(Math.min(Ce,xe+Ge.value),Le,O.shiftKey);break;case"PageUp":O.preventDefault(),ke(Math.max(0,xe-Ge.value),Le,O.shiftKey);break;case"Escape":S.value=null,g.value=null;break;case"c":case"C":(O.ctrlKey||O.metaKey)&&(O.preventDefault(),ze());break}}function ze(){var Ut;if(!S.value)return;const O=N.value,ie=re.value,ce=g.value??S.value,Ce=Math.min(ce.row,S.value.row),xe=Math.max(ce.row,S.value.row),Le=Math.min(ce.col,S.value.col),ke=Math.max(ce.col,S.value.col),it=[];for(let A=Ce;A<=xe;A++){const $=ie[A];if(!$)continue;const ae=[];for(let ue=Le;ue<=ke;ue++){const Z=O[ue];Z&&ae.push(q(Z,$).replace(/[\t\r\n]+/g," "))}it.push(ae.join("	"))}const Bt=it.join(`
`);(Ut=navigator.clipboard)==null||Ut.writeText(Bt).catch(()=>{})}function tt(O){T.value=O,O?l[L.value]=O:delete l[L.value],t("filter-changed")}function j(){L.value&&delete l[L.value],T.value="",L.value=null,t("filter-changed")}function be(){L.value=null}function we(O,ie){if(!L.value||!O.width)return;const ce=O.getContext("2d");if(!ce)return;ce.setTransform(ie,0,0,ie,0,0),P=fw(O.width/ie,E.value,!!T.value);const Ce=eo[n.theme()]??eo.none;dw(ce,P,T.value,y.value,Ce)}function Ve(O,{dpr:ie,glow:ce}){var Ce,xe,Le,ke;hw(O,{cols:N.value,rows:re.value,pinnedRows:r.value,rowHeight:n.rowHeight(),rowHeights:de.value??void 0,scrollY:p.value,scrollX:d.value,theme:n.theme(),glow:ce,sorts:a.value,colFilters:l,hoveredRow:_.value,selectedRow:((Ce=S.value)==null?void 0:Ce.row)??-1,selectedCol:((xe=S.value)==null?void 0:xe.col)??-1,selectionAnchorRow:((Le=g.value)==null?void 0:Le.row)??-1,selectionAnchorCol:((ke=g.value)==null?void 0:ke.col)??-1,formatCell:q,getCellStyle:te,aggregateRow:Se.value,dpr:ie}),we(O,ie)}const Qe={setGridOption(O,ie){O==="rowData"?s.value=ie:O==="pinnedBottomRowData"?r.value=ie:O==="quickFilterText"&&(o.value=ie)},getColumnState(){return n.columnDefs().map(O=>{var ce;const ie=R(O);return{colId:ie,hide:u.has(ie),sort:((ce=a.value.find(Ce=>Ce.colId===ie))==null?void 0:ce.dir)??null,sortIndex:a.value.some(Ce=>Ce.colId===ie)?a.value.findIndex(Ce=>Ce.colId===ie):null,width:c[ie]??O.width}})},applyColumnState({state:O}){const ie=O.filter(ce=>ce.sort).sort((ce,Ce)=>(ce.sortIndex??0)-(Ce.sortIndex??0));ie.length&&(a.value=ie.map(ce=>({colId:ce.colId,dir:ce.sort})));for(const ce of O)ce.hide===!0&&u.add(ce.colId),ce.hide===!1&&u.delete(ce.colId),ce.width&&(c[ce.colId]=ce.width)},setFilterModel(O){for(const ie of Object.keys(l))delete l[ie];if(O)for(const[ie,ce]of Object.entries(O))(ce==null?void 0:ce.type)==="equals"?l[ie]=`__eq__${ce.filter}`:ce!=null&&ce.filter&&(l[ie]=ce.filter)},getFilterModel(){const O={};for(const[ie,ce]of Object.entries(l))ce&&(O[ie]=ce.startsWith("__eq__")?{type:"equals",filter:ce.slice(6)}:{type:"contains",filter:ce});return O},async setColumnFilterModel(O,ie){ie?ie.type==="equals"?l[O]=`__eq__${ie.filter}`:l[O]=ie.filter??"":delete l[O]},onFilterChanged(){},refreshCells(){h.value++},exportDataAsCsv({fileName:O="export.csv"}={}){const ie=I.value,ce=ie.map(ke=>ke.colDef.headerName??ke.colId).join(","),Ce=re.value.map(ke=>ie.map(it=>`"${String(q(it,ke)).replace(/"/g,'""')}"`).join(",")),xe=new Blob([[ce,...Ce].join(`
`)],{type:"text/csv"}),Le=URL.createObjectURL(xe);Object.assign(document.createElement("a"),{href:Le,download:O}).click(),URL.revokeObjectURL(Le)},resize(){var O;(O=i.resize)==null||O.call(i)},getSortModel(){return a.value.map(O=>({colId:O.colId,sort:O.dir}))},setSortModel(O){a.value=O.map(ie=>({colId:ie.colId,dir:ie.sort}))},getScrollY(){return p.value},setScrollY(O){Mn(()=>{p.value=Math.max(0,Math.min(_e.value,O))})},resetColumnState(){u.clear();for(const O of n.columnDefs())O.hide&&u.add(R(O));a.value=z();for(const O of Object.keys(c))delete c[O];for(const O of Object.keys(l))delete l[O];o.value="",p.value=0,S.value=null,L.value=null}};function dt(){var O,ie;for(const ce of n.columnDefs())ce.hide&&u.add(R(ce));a.value.length||(a.value=z()),s.value=((O=n.rowData)==null?void 0:O.call(n))??[],r.value=((ie=n.pinnedBottomRowData)==null?void 0:ie.call(n))??[]}function at(){M&&(clearInterval(M),M=null),e.stop()}return{scrollX:d,scrollY:p,maxScrollX:X,maxScrollY:_e,filteredRows:re,displayCols:N,resolvedCols:I,aggregateRow:Se,rowHeights:de,firstVisibleRow:Ye,lastVisibleRow:$e,visibleRowCount:Ge,selectedCell:S,selectionAnchor:g,hoveredRow:_,activeFilter:L,filterPopupValue:T,caretOn:y,canvasW:f,canvasH:m,screenW:v,screenH:x,sortState:a,colFilters:l,formatCell:q,getCellValue:Y,hit:K,get resizing(){return le},get panning(){return U},setViewport:D,pageUp:ge,pageDown:oe,ensureRowVisible:F,ensureColVisible:C,wheel:Be,hover:qe,leave:H,pointerDown:Ae,click:fe,docClick:Me,keyDown:Fe,panStart:je,panMove:Te,panEnd:Ne,globalMove:k,globalUp:G,setFilterText:tt,clearFilter:j,closeFilter:be,paint:Ve,api:Qe,init:dt,dispose:at}}const Ew=["value"],Tw=["disabled"],Aw=["disabled"],Cw=28,Rw=di({__name:"CathodeGrid",props:{columnDefs:{},rowData:{default:()=>[]},rowHeight:{default:28},defaultColDef:{},getRowStyle:{},pinnedBottomRowData:{},pagination:{type:Boolean,default:!0},paginationPageSize:{default:200},theme:{default:"none"},curvature:{default:25},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},magnify:{type:Boolean,default:!1},bendField:{type:Boolean,default:!0}},emits:["grid-ready","row-clicked","cell-selected","column-resized","sort-changed","filter-changed"],setup(n,{emit:e}){const t=n,i=e,s=Re(null),r=Wm({columnDefs:()=>t.columnDefs,defaultColDef:()=>t.defaultColDef,rowData:()=>t.rowData,pinnedBottomRowData:()=>t.pinnedBottomRowData,rowHeight:()=>t.rowHeight,theme:()=>t.theme,emit:i,host:{redraw:()=>Y(),resize:()=>X(),focusCanvas:()=>{var U;return(U=g.value)==null?void 0:U.focus()},focusFilterInput:()=>{var U;return(U=s.value)==null?void 0:U.focus()},blurFilterInput:()=>{var U;return(U=s.value)==null?void 0:U.blur()}}}),{scrollY:o,maxScrollY:a,filteredRows:l,displayCols:c,selectedCell:u,firstVisibleRow:h,lastVisibleRow:f,activeFilter:m,filterPopupValue:v,formatCell:x,pageUp:p,pageDown:d,clearFilter:_}=r,S=Re(null),g=Re(null),L=Xi("cathodeResetTick",Re(0));nt(L,()=>oe());let T=Math.min(typeof window<"u"&&window.devicePixelRatio||1,2),E=null,P=!1;function y(){if(E){try{E.forceContextLoss()}catch{}try{E.dispose()}catch{}E=null}}let M,R;const I=new is({paint:(U,{dpr:V,glow:ee})=>r.paint(U,{dpr:V,glow:ee})});function N(){if(!(!g.value||!S.value)){try{E=new rr({canvas:g.value,antialias:!1,alpha:!0})}catch{P=!0}if(!P&&!E.getContext()&&(E.dispose(),E=null,P=!0),P){X();return}E.setPixelRatio(1),E.setClearColor(0,0),M=new or,R=new Rs(-1,1,1,-1,0,1),M.add(new Ot(new un(2,2),I.material)),X()}}function X(){if(!S.value||!E&&!P)return;const U=S.value.clientWidth,V=S.value.clientHeight-(t.pagination?Cw:0);if(!U||!V)return;const ee=t.bendField?Math.round(U*Om(t.curvature)):U;I.resize(ee,V),I.setScreenSize(U,V),T=I.dpr,r.setViewport(ee,V,U,V),E?(E.setPixelRatio(T),E.setSize(U,V)):g.value&&(g.value.width=Math.round(U*T),g.value.height=Math.round(V*T),g.value.style.width=U+"px",g.value.style.height=V+"px"),Y()}function Y(){if(!I.canvas.width)return;if(P){if(!g.value)return;I.paintOnly(!1);const V=I.canvas,ee=g.value.getContext("2d");ee&&ee.drawImage(V,0,0,V.width,V.height,0,0,g.value.width,g.value.height);return}if(!E)return;const U=t.theme==="paper";I.setLook({curvature:t.curvature,scanlines:t.scanlines&&!U,vignette:!U,magnify:t.magnify}),I.syncUniforms(),I.paint(t.glow),E.render(M,R)}function q(U,V){if(!g.value)return[-1,-1];const ee=g.value.getBoundingClientRect(),se=U-ee.left,Pe=V-ee.top,Ee=ee.width,Ie=ee.height,je=nr(t.curvature),[Te,Ne]=Nm(se,Pe,Ee,Ie,je,I.canvas.width/T||Ee,I.canvas.height/T||Ie);return Te<0?[-1,-1]:[Te,Ne]}function te(U){return q(U.clientX,U.clientY)}function z(U){if(!g.value)return 1;const[V]=q(U.clientX-4,U.clientY),[ee]=q(U.clientX+4,U.clientY);return V<0||ee<0?1:Math.max(1,Math.abs(ee-V)/8)}function re(U){const[V,ee]=te(U);return{cx:V,cy:ee,hitScale:z(U)}}function B(U){r.wheel(U.deltaX,U.deltaY,U.shiftKey)}function J(U){if(r.resizing)return;t.magnify&&g.value&&I.setLens(ea(U,g.value));const V=r.hover(re(U));V&&g.value&&(g.value.style.cursor=V)}function W(){I.setLens(null),r.leave()}function de(U){r.pointerDown(re(U),U.clientX,U.clientY)}function ne(U){r.click(re(U),U).stopPropagation&&U.stopPropagation()}function me(U){m.value&&r.docClick(U.target===g.value?re(U):null)}function ye(U){r.globalMove(U.clientX,U.clientY)}function _e(){r.globalUp()}function Ge(U){U.touches.length===1&&r.panStart(U.touches[0].clientX,U.touches[0].clientY)}function Ye(U){!r.panning||U.touches.length!==1||(U.preventDefault(),r.panMove(U.touches[0].clientX,U.touches[0].clientY))}function $e(){r.panEnd()}function Se(U){r.keyDown(U)}function D(U){r.setFilterText(U.target.value)}nt(()=>t.theme,()=>Y()),nt(()=>[t.curvature,t.bendField],()=>Mn(X)),nt(()=>t.scanlines,()=>Y()),nt(()=>t.glow,()=>Y()),nt(()=>t.magnify,U=>{U||I.setLens(null),Y()});let F=null,C=null,ge=0;function oe(){cancelAnimationFrame(ge),ge=requestAnimationFrame(X)}function le(U){U.preventDefault()}function pe(){E==null||E.dispose(),E=null,P=!1,N()}Cn(()=>{r.init(),document.addEventListener("click",me),document.addEventListener("mousemove",ye),document.addEventListener("mouseup",_e),Mn(()=>{var U;N(),g.value&&(g.value.addEventListener("webglcontextlost",le),g.value.addEventListener("webglcontextrestored",pe)),S.value&&(F=new ResizeObserver(()=>X()),F.observe(S.value),C=new IntersectionObserver(V=>{V.some(ee=>ee.isIntersecting)&&oe()}),C.observe(S.value)),window.addEventListener("resize",oe),(U=window.visualViewport)==null||U.addEventListener("resize",oe),i("grid-ready",{api:r.api})})}),Wn(()=>{var U,V,ee;document.removeEventListener("click",me),document.removeEventListener("mousemove",ye),document.removeEventListener("mouseup",_e),(U=g.value)==null||U.removeEventListener("webglcontextlost",le),(V=g.value)==null||V.removeEventListener("webglcontextrestored",pe),F==null||F.disconnect(),C==null||C.disconnect(),window.removeEventListener("resize",oe),(ee=window.visualViewport)==null||ee.removeEventListener("resize",oe),cancelAnimationFrame(ge),y(),I.dispose(),r.dispose()});const ve=ct(()=>eo[t.theme]??eo.none),he=ct(()=>({background:ve.value.headerBg,borderTop:`1px solid ${ve.value.border}`,color:ve.value.text})),w=ct(()=>({background:ve.value.bg})),b=ct(()=>ve.value.accent);return(U,V)=>{var ee,se;return st(),Mt("div",{ref_key:"wrapEl",ref:S,class:"cathode-wrap",style:Hn(w.value)},[Oe("canvas",{ref_key:"canvasEl",ref:g,class:"cathode-canvas",tabindex:"0",onWheel:Ys(B,["prevent"]),onMousemove:J,onMouseleave:W,onMousedown:de,onClick:ne,onKeydown:Se,onTouchstartPassive:Ge,onTouchmove:Ye,onTouchend:$e,onTouchcancel:$e},null,544),At(m)?(st(),Mt("input",{key:0,ref_key:"filterGhostEl",ref:s,class:"cathode-filter-ghost","aria-label":"Filter column",value:At(v),autofocus:"",onInput:D,onKeydown:[V[0]||(V[0]=df((...Pe)=>At(_)&&At(_)(...Pe),["escape"])),V[1]||(V[1]=df(Pe=>At(r).closeFilter(),["enter"]))]},null,40,Ew)):nn("",!0),n.pagination?(st(),Mt("div",{key:1,class:"cathode-pagination",style:Hn(he.value)},[Oe("button",{disabled:At(o)<=0,onClick:V[2]||(V[2]=Pe=>At(p)())},"◀",8,Tw),Oe("span",null,cn((At(h)+1).toLocaleString())+"–"+cn(Math.min(At(l).length,At(f)+1).toLocaleString())+" / "+cn(At(l).length.toLocaleString()),1),Oe("button",{disabled:At(o)>=At(a),onClick:V[3]||(V[3]=Pe=>At(d)())},"▶",8,Aw),Oe("span",{class:"cathode-page-info",style:Hn({color:b.value})},cn(At(l).length.toLocaleString())+" rows ",5),At(u)?(st(),Mt("span",{key:0,class:"cathode-sel-readout",style:Hn({color:b.value})},cn(((ee=At(c)[At(u).col])==null?void 0:ee.colDef.headerName)??((se=At(c)[At(u).col])==null?void 0:se.colId))+" : "+cn(At(x)(At(c)[At(u).col],At(l)[At(u).row])),5)):nn("",!0)],4)):nn("",!0)],4)}}}),pi=(n,e)=>{const t=n.__vccOpts||n;for(const[i,s]of e)t[i]=s;return t},wd=pi(Rw,[["__scopeId","data-v-3f5baab2"]]),hl={none:{bg:"rgba(0,0,0,0)",text:"#f0f8ff",border:"#2a3a50",accent:"#60c0ff",rowAlt:"rgba(255,255,255,0.018)",levelInfo:"#e0eaf4",levelWarn:"#ffd890",levelError:"#ff9a9a",levelDebug:"#a0b8d0",levelSuccess:"#a0e8c0",timestamp:"#90b8d8"},paper:{bg:"rgba(0,0,0,0)",text:"#222222",border:"#dee2e6",accent:"#158cba",rowAlt:"rgba(0,0,0,0.020)",levelInfo:"#444444",levelWarn:"#a06000",levelError:"#c0392b",levelDebug:"#888888",levelSuccess:"#1a8038",timestamp:"#888888"},phosphor:{bg:"#060d06",text:"#80ff80",border:"#0a250a",accent:"#a0ffa0",rowAlt:"rgba(51,255,51,0.025)",levelInfo:"#80ff80",levelWarn:"#d0ff60",levelError:"#ff8080",levelDebug:"#5fcc5f",levelSuccess:"#80ffa0",timestamp:"#60dd60"},amber:{bg:"#0a0700",text:"#ffd060",border:"#2a1500",accent:"#ffe080",rowAlt:"rgba(255,176,0,0.025)",levelInfo:"#ffd060",levelWarn:"#ffe040",levelError:"#ff7030",levelDebug:"#cc9030",levelSuccess:"#ffe890",timestamp:"#ffe080"}};function Pw(n,e){switch(e){case"warn":return n.levelWarn;case"error":return n.levelError;case"debug":return n.levelDebug;case"success":return n.levelSuccess;case"info":default:return n.levelInfo}}const Dw=12,an=18,Oo=10,Qs=6,yh=`${Dw}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;function Lw(n,e,t){if(t<=0||!e)return[e];const i=[];for(const s of e.split(`
`)){if(!s){i.push("");continue}if(n.measureText(s).width<=t){i.push(s);continue}const r=s.split(/(\s+)/);let o="";for(const a of r){const l=o+a;if(n.measureText(l).width<=t)o=l;else if(o&&(i.push(o.replace(/\s+$/,"")),o=""),n.measureText(a).width>t){let c="";for(const u of a)n.measureText(c+u).width>t?(c&&i.push(c),c=u):c+=u;o=c}else o=a.replace(/^\s+/,"")}o&&i.push(o.replace(/\s+$/,""))}return i.length?i:[""]}function Xm(n){if(typeof n=="number"){const e=new Date(n),t=String(e.getHours()).padStart(2,"0"),i=String(e.getMinutes()).padStart(2,"0"),s=String(e.getSeconds()).padStart(2,"0");return`${t}:${i}:${s}`}return n}function Iw(n,e){return Math.ceil(n.measureText(e).width)+12}function Uw(n){const{entries:e,ctx:t,textMaxWidth:i,showTimestamps:s,wordWrap:r}=n,o=n.formatTs??Xm;t.font=yh;const a=[];for(let l=0;l<e.length;l++){const c=e[l],u=c.level??"info",h=s&&c.ts!=null?o(c.ts):"",f=r?Lw(t,c.text,i):c.text.split(`
`);for(let m=0;m<f.length;m++)a.push({entryIdx:l,text:f[m],level:u,timestamp:m===0?h:"",isFirstFrag:m===0,widthPx:t.measureText(f[m]).width})}return a}function Fw(n,e){const t=n.getContext("2d");if(!t)return;const i=e.dpr??1,s=n.width/i,r=n.height/i,o=hl[e.theme]??hl.none;t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,n.width,n.height),t.setTransform(i,0,0,i,0,0),t.fillStyle=o.bg,t.fillRect(0,0,s,r),t.save(),t.beginPath(),t.rect(0,0,s,r),t.clip(),t.font=yh,t.textBaseline="middle";const a=e.visualLines,l=Oo-e.scrollX,c=(e.showTimestamps?Oo+e.timestampWidth:Oo)-e.scrollX,u=Math.max(0,Math.floor((e.scrollY-Qs)/an)),h=Math.min(a.length,Math.ceil((e.scrollY+r-Qs)/an)+1);for(let f=u;f<h;f++){const m=a[f],v=Qs+f*an-e.scrollY+an/2;if(m.entryIdx%2===1&&m.isFirstFrag){t.fillStyle=o.rowAlt;let p=1;for(;f+p<h&&a[f+p].entryIdx===m.entryIdx;)p++;t.fillRect(0,v-an/2,s,an*p)}e.selectionStart>=0&&f>=e.selectionStart&&f<=e.selectionEnd&&(t.fillStyle=o.selection??"rgba(110, 231, 167, 0.16)",t.fillRect(0,v-an/2,s,an)),f===e.hoveredLine&&(t.fillStyle="rgba(255,255,255,0.045)",t.fillRect(0,v-an/2,s,an)),e.showTimestamps&&m.timestamp&&(t.fillStyle=o.timestamp,t.textAlign="left",e.glow&&(t.shadowBlur=6,t.shadowColor=o.timestamp),t.fillText(m.timestamp,l,v),t.shadowBlur=0);const x=Pw(o,m.level);t.fillStyle=x,t.textAlign="left",e.glow?(t.shadowColor=x,t.shadowBlur=14,t.fillText(m.text,c,v),t.shadowBlur=7,t.fillText(m.text,c,v),t.shadowBlur=3,t.fillText(m.text,c,v),t.shadowBlur=0):t.fillText(m.text,c,v)}t.restore()}function Ed(n,e,t){if(n<0)return-1;const i=Math.floor((n+e-Qs)/an);return i<0||i>=t?-1:i}function Nw(n){return Qs*2+n*an}function Ym(n){const e=yl();return e.run(()=>{const t=()=>{var Se;return((Se=n.showTimestamps)==null?void 0:Se.call(n))??!0},i=()=>{var Se;return((Se=n.wordWrap)==null?void 0:Se.call(n))??!0},s=Re(0),r=Re(0),o=Re(0),a=Re(0),l=Re(-1),c=Re(!0),u=Re(-1),h=Re(-1),f=document.createElement("canvas"),m=ct(()=>{var F;const Se=n.entries()??[],D=((F=n.maxLines)==null?void 0:F.call(n))??0;return D>0&&Se.length>D?Se.slice(Se.length-D):Se}),v=ct(()=>{var F;if(!t())return"";const Se=((F=n.formatTs)==null?void 0:F.call(n))??Xm;let D="00:00:00";for(const C of m.value){if(C.ts==null)continue;const ge=Se(C.ts);ge.length>D.length&&(D=ge)}return D}),x=Re(0),p=Re([]);function d(){var F;const Se=f.getContext("2d");if(!Se)return;Se.font=yh;const D=t()?Iw(Se,v.value):0;x.value=D,p.value=Uw({entries:m.value,ctx:Se,textMaxWidth:Math.max(1,s.value-Oo*2-D),showTimestamps:t(),formatTs:(F=n.formatTs)==null?void 0:F.call(n),wordWrap:i()})}const _=ct(()=>Nw(p.value.length)),S=ct(()=>Math.max(0,_.value-r.value)),g=ct(()=>{let Se=0;for(const D of p.value)D.widthPx>Se&&(Se=D.widthPx);return Oo*2+x.value+Se}),L=ct(()=>Math.max(0,g.value-s.value));nt(S,()=>{c.value?o.value=S.value:o.value=Math.min(o.value,S.value)}),nt(L,()=>{a.value=Math.min(a.value,L.value)}),nt([m,s,t,i,v],()=>{d(),Mn(()=>n.host.redraw())},{deep:!1}),nt(o,()=>n.host.redraw()),nt(a,()=>n.host.redraw()),nt(l,()=>n.host.redraw()),nt([u,h],()=>n.host.redraw());function T(Se,D){s.value=Se,r.value=D,d(),c.value&&(o.value=Math.max(0,_.value-r.value))}function E(Se){o.value=Math.max(0,Math.min(S.value,Se)),c.value=o.value>=S.value-4}function P(Se){a.value=Math.max(0,Math.min(L.value,Se))}function y(Se,D,F){F?P(a.value+D):Math.abs(Se)>Math.abs(D)?P(a.value+Se):E(o.value+D)}function M(){c.value=!0,o.value=S.value}function R(Se){E(Qs+Se*an)}let I=!1,N=!1,X=0,Y=0,q=0,te=0;function z(Se,D){I=!0,N=!1,X=Se,Y=D,q=a.value,te=o.value}function re(Se,D){if(!I)return!1;const F=X-Se,C=Y-D;return(Math.abs(F)>4||Math.abs(C)>4)&&(N=!0),P(q+F),E(te+C),!0}function B(){I&&(I=!1,N&&(N=!1))}const J=()=>I;function W(Se){l.value=Se<0?-1:Ed(Se,o.value,p.value.length)}function de(){l.value=-1}function ne(Se,D){if(N){N=!1;return}const F=Se<0?-1:Ed(Se,o.value,p.value.length);if(F<0){u.value=-1,h.value=-1;return}D&&u.value>=0||(u.value=F),h.value=F}function me(Se,D){const F=p.value.length;if(F===0)return;const C=h.value<0?0:h.value,ge=Math.max(0,Math.min(F-1,C+Se));h.value=ge,(!D||u.value<0)&&(u.value=ge),l.value=ge;const oe=Qs+ge*an,le=oe+an;oe<o.value?E(oe):le>o.value+r.value&&E(le-r.value)}function ye(){const Se=Math.min(u.value,h.value),D=Math.max(u.value,h.value);if(Se<0)return"";const F=p.value,C=new Set,ge=[];for(let oe=Se;oe<=D&&oe<F.length;oe++){const le=F[oe];if(C.has(le.entryIdx))continue;C.add(le.entryIdx);let pe="";for(let ve=0;ve<F.length;ve++)F[ve].entryIdx===le.entryIdx&&(pe+=(pe&&!F[ve].isFirstFrag?" ":"")+F[ve].text);ge.push(le.timestamp?`${le.timestamp}  ${pe}`:pe)}return ge.join(`
`)}async function _e(){const Se=ye();if(Se)try{await navigator.clipboard.writeText(Se)}catch{const D=document.createElement("textarea");D.value=Se,D.style.position="fixed",D.style.opacity="0",document.body.appendChild(D),D.select();try{document.execCommand("copy")}catch{}document.body.removeChild(D)}}function Ge(Se){if((Se.metaKey||Se.ctrlKey)&&(Se.key==="c"||Se.key==="C")){u.value>=0&&(Se.preventDefault(),_e());return}if((Se.metaKey||Se.ctrlKey)&&(Se.key==="a"||Se.key==="A")){Se.preventDefault(),u.value=0,h.value=p.value.length-1;return}switch(Se.key){case"ArrowDown":Se.preventDefault(),me(1,Se.shiftKey);break;case"ArrowUp":Se.preventDefault(),me(-1,Se.shiftKey);break;case"ArrowRight":Se.preventDefault(),P(a.value+an*2);break;case"ArrowLeft":Se.preventDefault(),P(a.value-an*2);break;case"PageDown":Se.preventDefault(),E(o.value+r.value);break;case"PageUp":Se.preventDefault(),E(o.value-r.value);break;case"Home":Se.preventDefault(),E(0),P(0);break;case"End":Se.preventDefault(),E(S.value);break;case"Escape":u.value=-1,h.value=-1;break}}function Ye(Se,{dpr:D,glow:F}){Fw(Se,{visualLines:p.value,scrollY:o.value,scrollX:a.value,theme:n.theme(),glow:F,showTimestamps:t(),timestampWidth:x.value,hoveredLine:l.value,selectionStart:Math.min(u.value,h.value),selectionEnd:Math.max(u.value,h.value),dpr:D})}function $e(){e.stop()}return{canvasW:s,canvasH:r,scrollY:o,scrollX:a,hoveredLine:l,stuckToBottom:c,selectionAnchor:u,selectionActive:h,visualLines:p,tsWidth:x,contentH:_,maxScrollY:S,maxScrollX:L,setViewport:T,setScroll:E,setScrollX:P,wheel:y,scrollToBottom:M,scrollToLine:R,panStart:z,panMove:re,panEnd:B,panning:J,hover:W,leave:de,click:ne,keyDown:Ge,moveSelection:me,selectionAsText:ye,copySelection:_e,paint:Ye,dispose:$e}})}const Ow=di({__name:"CathodeLog",props:{entries:{},theme:{default:"none"},curvature:{default:25},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},showTimestamps:{type:Boolean,default:!0},formatTs:{},wordWrap:{type:Boolean,default:!0},autoscroll:{type:Boolean,default:!0},maxLines:{default:0},magnify:{type:Boolean,default:!1}},setup(n,{expose:e}){const t=n,i=Re(null),s=Re(null),r={...sn},o=Ym({entries:()=>t.entries,theme:()=>t.theme,showTimestamps:()=>t.showTimestamps,formatTs:()=>t.formatTs,wordWrap:()=>t.wordWrap,maxLines:()=>t.maxLines,host:{redraw:()=>p()}});let a=null,l=!1;function c(){if(a){try{a.forceContextLoss()}catch{}try{a.dispose()}catch{}a=null}}let u,h,f=1;const m=new is({paint:(W,{dpr:de,glow:ne})=>o.paint(W,{dpr:de,glow:ne})});function v(){if(!(!s.value||!i.value)){try{a=new rr({canvas:s.value,antialias:!1,alpha:!0})}catch{l=!0}if(!l&&!a.getContext()&&(a.dispose(),a=null,l=!0),l){x();return}a.setPixelRatio(1),a.setClearColor(0,0),u=new or,h=new Rs(-1,1,1,-1,0,1),u.add(new Ot(new un(2,2),m.material)),x()}}function x(){if(!i.value||!a&&!l)return;const W=i.value.clientWidth,de=i.value.clientHeight;!W||!de||m.resize(W,de)&&(m.setScreenSize(W,de),f=m.dpr,o.setViewport(W,de),a?(a.setPixelRatio(f),a.setSize(W,de)):s.value&&(s.value.width=Math.round(W*f),s.value.height=Math.round(de*f),s.value.style.width=W+"px",s.value.style.height=de+"px"),p())}function p(){if(!m.canvas.width)return;if(l){if(!s.value)return;m.paintOnly(!1);const de=s.value.getContext("2d");de&&de.drawImage(m.canvas,0,0,m.canvas.width,m.canvas.height,0,0,s.value.width,s.value.height);return}if(!a)return;const W=t.theme==="paper";m.setLook({curvature:t.curvature,scanlines:t.scanlines&&!W,vignette:!W,magnify:t.magnify}),m.setLens(t.magnify?r:null),m.syncUniforms(),m.paint(t.glow),a.render(u,h)}nt(()=>t.theme,()=>p()),nt(()=>t.curvature,()=>p()),nt(()=>t.scanlines,()=>p()),nt(()=>t.glow,()=>p()),nt(()=>t.magnify,W=>{W||(r.x=sn.x,r.y=sn.y),p()});function d(W){if(!s.value)return[-1,-1];const de=s.value.getBoundingClientRect();return[W.clientX-de.left,W.clientY-de.top]}function _(W){o.wheel(W.deltaX,W.deltaY,W.shiftKey)}function S(W){o.panStart(W.clientX,W.clientY),i.value&&i.value.focus()}function g(W){o.panMove(W.clientX,W.clientY)}function L(){o.panEnd()}function T(W){if(W.touches.length!==1)return;const de=W.touches[0];o.panStart(de.clientX,de.clientY),i.value&&i.value.focus()}function E(W){if(!o.panning()||W.touches.length!==1)return;W.preventDefault();const de=W.touches[0];o.panMove(de.clientX,de.clientY)}function P(){o.panEnd()}function y(W){const[,de]=d(W);o.click(de,W.shiftKey)}function M(W){o.keyDown(W)}function R(W){if(t.magnify&&s.value){const ne=ea(W,s.value);r.x=ne.x,r.y=ne.y,p()}const[,de]=d(W);o.hover(de)}function I(){o.leave(),r.x=sn.x,r.y=sn.y,p()}e({scrollToBottom(){o.scrollToBottom()},scrollToLine(W){o.scrollToLine(W)}});let N=null,X=null,Y=0;const q=Xi("cathodeResetTick",Re(0));nt(q,()=>te());function te(){cancelAnimationFrame(Y),Y=requestAnimationFrame(x)}function z(W){W.preventDefault()}function re(){a==null||a.dispose(),a=null,l=!1,v()}Cn(()=>{document.addEventListener("mousemove",g),document.addEventListener("mouseup",L),Mn(()=>{var W;v(),s.value&&(s.value.addEventListener("webglcontextlost",z),s.value.addEventListener("webglcontextrestored",re)),i.value&&(N=new ResizeObserver(()=>x()),N.observe(i.value),X=new IntersectionObserver(de=>{de.some(ne=>ne.isIntersecting)&&te()}),X.observe(i.value)),window.addEventListener("resize",te),(W=window.visualViewport)==null||W.addEventListener("resize",te),o.scrollY.value=o.maxScrollY.value})}),Wn(()=>{var W,de,ne;document.removeEventListener("mousemove",g),document.removeEventListener("mouseup",L),(W=s.value)==null||W.removeEventListener("webglcontextlost",z),(de=s.value)==null||de.removeEventListener("webglcontextrestored",re),N==null||N.disconnect(),X==null||X.disconnect(),window.removeEventListener("resize",te),(ne=window.visualViewport)==null||ne.removeEventListener("resize",te),cancelAnimationFrame(Y),c(),o.dispose(),m.dispose()});const B=ct(()=>hl[t.theme]??hl.none),J=ct(()=>({background:B.value.bg}));return(W,de)=>(st(),Mt("div",{ref_key:"wrapEl",ref:i,class:"cathode-log-wrap",style:Hn(J.value),tabindex:"0",onKeydown:M},[Oe("canvas",{ref_key:"canvasEl",ref:s,class:"cathode-log-canvas",onWheel:Ys(_,["prevent"]),onMousemove:R,onMouseleave:I,onMousedown:S,onClick:y,onTouchstartPassive:T,onTouchmove:E,onTouchend:P,onTouchcancel:P},null,544)],36))}}),ku=pi(Ow,[["__scopeId","data-v-328a73e4"]]),to={none:{bg:"rgba(0,0,0,0)",candleBull:"#26a69a",candleBear:"#ef5350",wickBull:"#26a69a",wickBear:"#ef5350",volumeBull:"rgba(38,166,154,0.45)",volumeBear:"rgba(239,83,80,0.45)",gridline:"rgba(255,255,255,0.06)",text:"#c0d0e0",accent:"#40a0f0",markerEntry:"#00cc55",markerExit:"#e74c3c",panelBg:"rgba(13,21,32,0.55)",panelBgSolid:"rgba(13,21,32,0.92)"},paper:{bg:"rgba(0,0,0,0)",candleBull:"#1a8038",candleBear:"#c0392b",wickBull:"#1a8038",wickBear:"#c0392b",volumeBull:"rgba(26,128,56,0.30)",volumeBear:"rgba(192,57,43,0.30)",gridline:"rgba(0,0,0,0.06)",text:"#222222",accent:"#158cba",markerEntry:"#1a9e3f",markerExit:"#d93025",panelBg:"rgba(255,255,255,0.78)",panelBgSolid:"rgba(255,255,255,0.96)"},phosphor:{bg:"#060d06",candleBull:"#33ff33",candleBear:"#ff5050",wickBull:"#33ff33",wickBear:"#ff5050",volumeBull:"rgba(51,255,51,0.35)",volumeBear:"rgba(255,80,80,0.35)",gridline:"rgba(51,255,51,0.10)",text:"#33ff33",accent:"#80ff80",markerEntry:"#80ff80",markerExit:"#ff8080",panelBg:"rgba(6,13,6,0.85)",panelBgSolid:"rgba(6,13,6,0.96)"},amber:{bg:"#0a0700",candleBull:"#ffd060",candleBear:"#ff5000",wickBull:"#ffd060",wickBear:"#ff5000",volumeBull:"rgba(255,208,96,0.35)",volumeBear:"rgba(255,80,0,0.35)",gridline:"rgba(255,176,0,0.10)",text:"#ffb000",accent:"#ffd060",markerEntry:"#ffe080",markerExit:"#ff7030",panelBg:"rgba(10,7,0,0.85)",panelBgSolid:"rgba(10,7,0,0.96)"}},$m=.18,So=8,Mh=22,Bw=4,fi=8,ws=56,bh=42,ts="10px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",kw="9px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",Ec=4,zw=1,Hw=1;function Vw(n,e,t,i=0,s=!1){const r=s?bh:ws,o=Math.max(0,e-fi-r),a=Math.max(1,Math.floor(o/t)),l=Math.min(a,n);return{firstIdx:Math.max(0,n-l-Math.floor(i/t)),count:l,slotW:t}}function Gw(n,e,t){if(!n.length||t<=0)return{min:0,max:1,maxVol:1};let i=1/0,s=-1/0,r=0;const o=Math.min(n.length,e+t);for(let l=e;l<o;l++){const c=n[l];c&&(c.low<i&&(i=c.low),c.high>s&&(s=c.high),c.volume>r&&(r=c.volume))}if(!isFinite(i)||!isFinite(s)||i===s){const l=isFinite(i)?i:0;return{min:l-1,max:l+1,maxVol:Math.max(1,r)}}const a=(s-i)*.04;return{min:i-a,max:s+a,maxVol:Math.max(1,r)}}function Ww(n,e,t=!1){const i=t?Bw:Mh,s=Math.max(1,n-So-i-Ec),r=Math.max(0,Math.round(s*e)),o=s-r;return{priceY0:So,priceY1:So+o,volumeY0:So+o+Ec,volumeY1:So+o+Ec+r}}function oi(n,e,t,i){const s=e.max-e.min;return s<=0?(t+i)/2:t+(1-(n-e.min)/s)*(i-t)}function Ts(n,e,t){return fi+(n-e+.5)*t}function ys(n){const e=Math.abs(n),t=e>=1e4?{minimumFractionDigits:0,maximumFractionDigits:0}:e>=100?{minimumFractionDigits:1,maximumFractionDigits:1}:e>=1?{minimumFractionDigits:2,maximumFractionDigits:2}:e>=.01?{minimumFractionDigits:4,maximumFractionDigits:4}:{minimumFractionDigits:6,maximumFractionDigits:6};return n.toLocaleString("en-US",t)}function Sh(n){const e=new Date(n),t=String(e.getMonth()+1).padStart(2,"0"),i=String(e.getDate()).padStart(2,"0"),s=String(e.getHours()).padStart(2,"0"),r=String(e.getMinutes()).padStart(2,"0");return`${t}-${i} ${s}:${r}`}function Xw(n,e){if(n<=0||!isFinite(n))return 1;const t=n/Math.max(1,e),i=Math.pow(10,Math.floor(Math.log10(t))),s=t/i;let r;return s<1.5?r=1:s<3?r=2:s<7?r=5:r=10,r*i}function qm(n,e){var v,x,p,d,_;const t=n.getContext("2d");if(!t)return;const i=e.dpr&&e.dpr>0?e.dpr:1;t.setTransform(i,0,0,i,0,0);const s=n.width/i,r=n.height/i,o=to[e.theme]??to.none,a=e.colors?{...o,...e.colors}:o,l=!!e.compact;if(t.clearRect(0,0,s,r),t.fillStyle=a.bg,t.fillRect(0,0,s,r),!e.candles.length)return;t.save(),t.beginPath(),t.rect(0,0,s,r),t.clip();const c=Vw(e.candles.length,s,e.slotW,e.scrollX,l),u=Gw(e.candles,c.firstIdx,c.count),h=Ww(r,e.showVolume?e.volumeFraction:0,l),f=Math.max(zw,Math.floor(e.slotW*.7)),m=Math.min(e.candles.length,c.firstIdx+c.count);for(let S=c.firstIdx;S<m;S++){const g=e.candles[S];if(!g)continue;const L=Ts(S,c.firstIdx,e.slotW),T=oi(g.open,u,h.priceY0,h.priceY1),E=oi(g.close,u,h.priceY0,h.priceY1),P=oi(g.high,u,h.priceY0,h.priceY1),y=oi(g.low,u,h.priceY0,h.priceY1),M=g.close>=g.open,R=M?a.wickBull:a.wickBear,I=M?a.candleBull:a.candleBear;e.glow&&(t.shadowBlur=10,t.shadowColor=I),t.strokeStyle=R,t.lineWidth=Hw,t.beginPath(),t.moveTo(Math.round(L)+.5,P),t.lineTo(Math.round(L)+.5,y),t.stroke(),t.fillStyle=I;const N=Math.min(T,E),X=Math.max(1,Math.abs(E-T)),Y=Math.round(L-f/2),q=Math.round(N),te=Math.round(X);if(t.fillRect(Y,q,f,te),e.glow&&(t.shadowBlur=4,t.fillRect(Y,q,f,te)),t.shadowBlur=0,e.showVolume&&u.maxVol>0){const z=Math.round(g.volume/u.maxVol*(h.volumeY1-h.volumeY0));z>0&&(t.fillStyle=M?a.volumeBull:a.volumeBear,t.fillRect(Math.round(L-f/2),h.volumeY1-z,f,z))}}if((v=e.overlays)!=null&&v.length){const S={above:0,below:0},g=e.overlays.filter(T=>T.kind!=="hline"&&!!T.label).length,L=g?14+14*g+12:8;for(const T of e.overlays)T.kind==="hline"?$w(t,T,s,u,h,a,l,S,L):Yw(t,T,c,u,h,e.slotW)}(x=e.markers)!=null&&x.length&&tE(t,a,e.markers,e.candles,c,u,h,e.slotW),nE(t,a,u,h,s,l),l||(iE(t,a,e.candles,c,e.slotW,r),Qw(t,a,e.candles,s,r)),(p=e.overlays)!=null&&p.length&&jw(t,a,e.overlays,h),e.hover&&(sE(t,a,e.candles,c,u,h,e.slotW,e.hover,s),Kw(t,a,e.candles,c,e.slotW,e.hover,h,((d=e.overlays)==null?void 0:d.length)??0),(_=e.markers)!=null&&_.length&&Jw(t,a,e.markers,e.candles,c,u,h,e.slotW,e.hover,s)),t.restore()}function Yw(n,e,t,i,s,r){var a;const o=t.firstIdx+t.count;if(n.save(),n.beginPath(),n.rect(fi,s.priceY0,999999,s.priceY1-s.priceY0),n.clip(),e.kind==="line")Da(n,e.data,t.firstIdx,o,r,i,s,e.color,e.lineWidth??1,e.dashed===!0);else if(e.kind==="band"){const l=jm(e.color,e.fillAlpha??.08);qw(n,e.upper,e.lower,t.firstIdx,o,r,i,s,l),Da(n,e.upper,t.firstIdx,o,r,i,s,e.color,1,!1),Da(n,e.lower,t.firstIdx,o,r,i,s,e.color,1,!1),(a=e.middle)!=null&&a.length&&Da(n,e.middle,t.firstIdx,o,r,i,s,e.color,1,e.middleDashed!==!1)}n.restore()}function $w(n,e,t,i,s,r,o,a={above:0,below:0},l=8){const c=oi(e.price,i,s.priceY0,s.priceY1),u=c<s.priceY0-.5,h=c>s.priceY1+.5,f=u||h,m=f?u?a.above++:a.below++:0,v=f?u?s.priceY0+l+m*20:s.priceY1-8-m*20:c,x=o?bh:ws,p=Math.round(v)+.5;n.save(),f||(n.strokeStyle=e.color,n.lineWidth=e.lineWidth??1,n.setLineDash(e.dashed===!1?[]:[4,3]),n.beginPath(),n.moveTo(fi,p),n.lineTo(t-x,p),n.stroke(),n.setLineDash([]));let d=e.label??ys(e.price);if(f&&d!==""&&(d=(u?"↑ ":"↓ ")+d),d!==""){n.font=ts,n.textBaseline="middle",n.textAlign="left";const _=n.measureText(d).width,S=4,g=2,L=fi+2;n.fillStyle=e.color,f&&(n.globalAlpha=.85),n.fillRect(L,v-7-g,_+S*2,14+g*2),n.globalAlpha=1,n.fillStyle=r.bg&&!r.bg.startsWith("rgba(0,0,0,0)")?r.bg:"#0d1520",n.fillText(d,L+S,v)}n.restore()}function Da(n,e,t,i,s,r,o,a,l,c){if(!e||!e.length)return;n.strokeStyle=a,n.lineWidth=l,n.setLineDash(c?[4,3]:[]),n.beginPath();let u=!1;for(let h=t;h<i;h++){const f=e[h];if(typeof f!="number"||!isFinite(f)){u&&(n.stroke(),n.beginPath(),u=!1);continue}const m=Ts(h,t,s),v=oi(f,r,o.priceY0,o.priceY1);u?n.lineTo(m,v):(n.moveTo(m,v),u=!0)}u&&n.stroke(),n.setLineDash([])}function qw(n,e,t,i,s,r,o,a,l){if(!(e!=null&&e.length)||!(t!=null&&t.length))return;n.fillStyle=l;let c=!1,u=-1;for(let h=i;h<=s;h++){const f=e[h],m=t[h],v=h<s&&typeof f=="number"&&typeof m=="number"&&isFinite(f)&&isFinite(m);if(v&&!c&&(u=h,c=!0),!v&&c||h===s&&c){const x=v?h+1:h;n.beginPath();for(let p=u;p<x;p++){const d=Ts(p,i,r),_=oi(e[p],o,a.priceY0,a.priceY1);p===u?n.moveTo(d,_):n.lineTo(d,_)}for(let p=x-1;p>=u;p--){const d=Ts(p,i,r),_=oi(t[p],o,a.priceY0,a.priceY1);n.lineTo(d,_)}n.closePath(),n.fill(),c=!1}}}function jm(n,e){const t=Math.max(0,Math.min(1,e));if(n.startsWith("#")&&n.length===7){const i=parseInt(n.slice(1,3),16),s=parseInt(n.slice(3,5),16),r=parseInt(n.slice(5,7),16);return`rgba(${i},${s},${r},${t})`}return n.startsWith("rgba")?n.replace(/[\d.]+\)$/,`${t})`):n.startsWith("rgb(")?n.replace(/^rgb\(/,"rgba(").replace(/\)$/,`,${t})`):n}function jw(n,e,t,i){const s=t.filter(x=>x.kind!=="hline"&&!!x.label);if(!s.length)return;n.save(),n.font=ts;const r=8,o=5,a=12,l=6,c=14;let u=0;for(const x of s){const p=n.measureText(x.label).width;p>u&&(u=p)}const h=r*2+a+l+u,f=o*2+c*s.length,m=fi+4,v=i.priceY0+4;n.fillStyle=e.panelBg,n.fillRect(m,v,h,f),n.textBaseline="middle",n.textAlign="left";for(let x=0;x<s.length;x++){const p=s[x],d=v+o+c*(x+.5),_=m+r;p.kind==="line"?(n.strokeStyle=p.color,n.lineWidth=p.lineWidth??1,n.setLineDash(p.dashed?[3,3]:[]),n.beginPath(),n.moveTo(_,d),n.lineTo(_+a,d),n.stroke(),n.setLineDash([])):p.kind==="band"&&(n.fillStyle=jm(p.color,p.fillAlpha??.2),n.fillRect(_,d-4,a,8),n.strokeStyle=p.color,n.lineWidth=1,n.strokeRect(_+.5,d-4+.5,a-1,7)),n.fillStyle=e.text,n.fillText(p.label,_+a+l,d)}n.restore()}function Kw(n,e,t,i,s,r,o,a){const l=Math.floor((r.x-fi)/s),c=i.firstIdx+l;if(c<0||c>=t.length)return;const u=t[c];if(!u)return;const h=u.close-u.open,f=u.open!==0?h/u.open*100:0,m=h>=0?"+":"",v=[["O",ys(u.open),void 0],["H",ys(u.high),void 0],["L",ys(u.low),void 0],["C",ys(u.close),void 0],["V",Zw(u.volume),void 0],["",`${m}${f.toFixed(2)}%`,h>=0?e.candleBull:e.candleBear]];n.save(),n.font=ts,n.textBaseline="middle",n.textAlign="left";const x=8,p=4,d=14;let _=x;for(const[T,E]of v){const P=T?`${T} ${E}`:E,y=n.measureText(P).width+12;_+=y}_+=x-12;const S=o.priceY0+4+(a>0?p*2+14*a+4:0),g=fi+4;n.fillStyle=e.panelBg,n.fillRect(g,S,_,d+p*2);let L=g+x;for(let T=0;T<v.length;T++){const[E,P,y]=v[T];n.fillStyle=e.text,E&&(n.globalAlpha=.6,n.fillText(E+" ",L,S+p+d/2),n.globalAlpha=1,L+=n.measureText(E+" ").width),y&&(n.fillStyle=y),n.fillText(P,L,S+p+d/2),L+=n.measureText(P).width+12}n.restore()}function Zw(n){return!isFinite(n)||n<=0?"0":n>=1e9?(n/1e9).toFixed(2)+"B":n>=1e6?(n/1e6).toFixed(2)+"M":n>=1e3?(n/1e3).toFixed(1)+"K":Math.round(n).toString()}function Jw(n,e,t,i,s,r,o,a,l,c){if(!i.length)return;const u=i.length>1?i[1].start-i[0].start:6e4,h=Math.max(1,u*.5),f=Math.min(i.length,s.firstIdx+s.count),m=9;let v=null;for(const P of t){let y=0,M=i.length-1,R=-1;for(;y<=M;){const X=y+M>>1,Y=i[X].start-P.timestamp;if(Math.abs(Y)<=h){R=X;break}Y<0?y=X+1:M=X-1}if(R<0||R<s.firstIdx||R>=f)continue;const I=Ts(R,s.firstIdx,a),N=oi(P.price,r,o.priceY0,o.priceY1);if(Math.abs(l.x-I)<=m&&Math.abs(l.y-N)<=m){v={m:P,x:I,y:N};break}}if(!v)return;const x=Sh(v.m.timestamp),p=[`${v.m.kind==="entry"?"▲ ENTRY":"▼ EXIT"}`,`${x}`,`@ ${ys(v.m.price)}`];v.m.label&&p.push(v.m.label),n.save(),n.font=ts,n.textBaseline="top",n.textAlign="left";const d=6,_=14;let S=0;for(const P of p){const y=n.measureText(P).width;y>S&&(S=y)}const g=S+d*2,L=p.length*_+d*2;let T=v.x+12;T+g>c-ws&&(T=v.x-12-g);let E=v.y-L/2;E<o.priceY0&&(E=o.priceY0),E+L>o.priceY1&&(E=o.priceY1-L),n.fillStyle=e.panelBgSolid,n.strokeStyle=v.m.kind==="entry"?e.markerEntry:e.markerExit,n.lineWidth=1,n.fillRect(T,E,g,L),n.strokeRect(T+.5,E+.5,g-1,L-1);for(let P=0;P<p.length;P++){const y=p[P];n.fillStyle=P===0?v.m.kind==="entry"?e.markerEntry:e.markerExit:e.text,n.fillText(y,T+d,E+d+P*_)}n.restore()}function Qw(n,e,t,i,s){if(t.length<2)return;const r=t[1].start-t[0].start,o=eE(r);if(!o)return;n.save(),n.font=ts,n.textBaseline="top",n.textAlign="right";const a=6,l=3,c=n.measureText(o).width,u=i-ws-a,h=s-Mh+4;n.fillStyle=e.accent,n.fillRect(u-c-a,h-l,c+a*2,14+l*2),n.fillStyle=e.bg.startsWith("rgba(0,0,0,0)")?"#0d1520":e.bg,n.fillText(o,u,h),n.restore()}function eE(n){if(n<=0||!isFinite(n))return"";const e=1e3,t=60*e,i=60*t,s=24*i,r=7*s;return n>=r&&n%r===0?n/r+"W":n>=s&&n%s===0?n/s+"D":n>=i&&n%i===0?n/i+"h":n>=t&&n%t===0?n/t+"m":n>=e&&n%e===0?n/e+"s":Math.round(n/t)+"m"}function tE(n,e,t,i,s,r,o,a){if(!i.length)return;const l=i.length>1?i[1].start-i[0].start:6e4,c=Math.max(1,l*.5),u=Math.min(i.length,s.firstIdx+s.count),h=m=>{let v=0,x=i.length-1;for(;v<=x;){const p=v+x>>1,d=i[p].start-m;if(Math.abs(d)<=c)return p;d<0?v=p+1:x=p-1}return-1},f=7;for(const m of t){const v=h(m.timestamp);if(v<0||v<s.firstIdx||v>=u)continue;const x=Ts(v,s.firstIdx,a),p=oi(m.price,r,o.priceY0,o.priceY1);if(p<o.priceY0||p>o.priceY1)continue;const d=m.color??(m.kind==="entry"?e.markerEntry:e.markerExit);n.fillStyle=d,n.strokeStyle=e.panelBgSolid,n.lineWidth=1,n.beginPath(),m.kind==="entry"?(n.moveTo(x,p-f),n.lineTo(x-f,p+f-1),n.lineTo(x+f,p+f-1)):(n.moveTo(x,p+f),n.lineTo(x-f,p-f+1),n.lineTo(x+f,p-f+1)),n.closePath(),n.fill(),n.stroke()}}function nE(n,e,t,i,s,r=!1){const o=t.max-t.min;if(o<=0)return;const a=i.priceY1-i.priceY0,l=r?Math.max(2,Math.min(4,Math.round(a/36))):6,c=Xw(o,l),u=Math.ceil(t.min/c)*c,h=r?bh:ws;n.font=r?kw:ts,n.fillStyle=e.text,n.strokeStyle=e.gridline,n.textBaseline="middle",n.textAlign="left",n.lineWidth=1,n.globalAlpha=.7;for(let f=u;f<=t.max;f+=c){const m=oi(f,t,i.priceY0,i.priceY1);m<i.priceY0||m>i.priceY1||(n.beginPath(),n.moveTo(fi,Math.round(m)+.5),n.lineTo(s-h,Math.round(m)+.5),n.stroke(),n.fillText(ys(f),s-h+3,m))}n.globalAlpha=1}function iE(n,e,t,i,s,r){if(i.count<=0||!t.length)return;const a=Math.max(1,Math.floor(i.count/6));n.font=ts,n.fillStyle=e.text,n.textBaseline="top",n.textAlign="center",n.globalAlpha=.7;const l=Math.min(t.length,i.firstIdx+i.count);for(let c=i.firstIdx;c<l;c+=a){const u=t[c];if(!u)continue;const h=Ts(c,i.firstIdx,s);n.fillText(Sh(u.start),h,r-Mh+4)}n.globalAlpha=1}function sE(n,e,t,i,s,r,o,a,l){const c=Math.floor((a.x-fi)/o),u=Math.max(0,Math.min(t.length-1,i.firstIdx+c)),h=t[u];if(!h)return;const f=Ts(u,i.firstIdx,o);n.save(),n.strokeStyle=e.accent,n.lineWidth=1,n.setLineDash([3,3]),n.globalAlpha=.6,n.beginPath(),n.moveTo(Math.round(f)+.5,r.priceY0),n.lineTo(Math.round(f)+.5,r.volumeY1||r.priceY1),n.stroke();const m=Math.max(r.priceY0,Math.min(r.priceY1,a.y));n.beginPath(),n.moveTo(fi,Math.round(m)+.5),n.lineTo(l-ws,Math.round(m)+.5),n.stroke(),n.setLineDash([]),n.globalAlpha=1;const v=s.max-s.min;if(v>0){const d=s.max-(m-r.priceY0)/(r.priceY1-r.priceY0)*v,_=ys(d);n.font=ts,n.textBaseline="middle",n.textAlign="left";const S=n.measureText(_).width,g=4,L=2;n.fillStyle=e.accent,n.fillRect(l-ws+2,m-7-L,S+g*2,14+L*2),n.fillStyle=e.bg.startsWith("rgba(0,0,0,0)")?"#0d1520":e.bg,n.fillText(_,l-ws+2+g,m)}n.font=ts,n.textBaseline="top",n.textAlign="center";const x=Sh(h.start),p=n.measureText(x).width;n.fillStyle=e.accent,n.fillRect(f-p/2-4,r.volumeY1+2,p+8,14),n.fillStyle=e.bg.startsWith("rgba(0,0,0,0)")?"#0d1520":e.bg,n.fillText(x,f,r.volumeY1+4),n.restore()}const Tc=.25,Ac=6,Td=8;function Km(n){const e=yl();return e.run(()=>{const t=Re(0),i=Re(0),s=Re(0),r=Re(1),o=Re(null),a=ct(()=>Math.max(1,n.slotW()*r.value));nt([n.theme,n.slotW,n.showVolume,n.volumeFraction,()=>{var P;return(P=n.compact)==null?void 0:P.call(n)},()=>n.candles(),()=>{var P;return(P=n.overlays)==null?void 0:P.call(n)},()=>{var P;return(P=n.markers)==null?void 0:P.call(n)}],()=>n.host.redraw(),{deep:!1}),nt(()=>{var P;return(P=n.colors)==null?void 0:P.call(n)},()=>n.host.redraw(),{deep:!0}),nt(s,()=>n.host.redraw()),nt(r,()=>n.host.redraw()),nt(o,()=>n.host.redraw()),nt(a,()=>n.host.redraw());function l(P,y){t.value=P,i.value=y}function c(P){var N;const y=a.value;if(y<=0)return 0;const M=((N=n.candles())==null?void 0:N.length)??0,R=Math.max(1,Math.floor((t.value||1)/y)),I=Math.max(0,M-R);return Math.max(0,Math.min(P,I*y))}function u(P,y,M,R){if(P!==0||M&&y!==0){const Y=P!==0?P:y;s.value=c(s.value+Y);return}if(y===0)return;const I=n.candles(),N=a.value,X=Math.exp(-y*.0015);if(R>=0&&N>0&&(I!=null&&I.length)){const Y=Math.max(1,Math.floor((t.value||1)/N)),te=Math.max(0,I.length-Y-Math.floor(s.value/N))+(R-Td)/N,z=Math.max(Tc,Math.min(Ac,r.value*X));r.value=z;const re=n.slotW()*z,B=Math.max(1,Math.floor((t.value||1)/re)),J=te-(R-Td)/re,W=Math.max(0,I.length-B-J);s.value=c(W*re)}else r.value=Math.max(Tc,Math.min(Ac,r.value*X))}let h=!1,f=0,m=0;function v(P){h=!0,f=P,m=s.value,o.value=null}function x(P){return h?(s.value=c(m+(P-f)),!0):!1}function p(){h=!1}const d=()=>h;function _(P,y){h||(o.value=P<0||y<0?null:{x:P,y})}function S(){o.value=null}function g(P){r.value=Math.max(Tc,Math.min(Ac,r.value*Math.exp(P*.18))),s.value=c(s.value)}function L(P){const y=a.value,M=P.shiftKey?20:3;switch(P.key){case"ArrowLeft":P.preventDefault(),s.value=c(s.value+y*M);break;case"ArrowRight":P.preventDefault(),s.value=c(s.value-y*M);break;case"ArrowUp":P.preventDefault(),g(1);break;case"ArrowDown":P.preventDefault(),g(-1);break;case"Home":P.preventDefault(),s.value=c(Number.MAX_SAFE_INTEGER);break;case"End":P.preventDefault(),s.value=0;break}}function T(P,{dpr:y,glow:M}){var R,I,N,X;qm(P,{candles:n.candles(),slotW:a.value,scrollX:s.value,theme:n.theme(),glow:M,showVolume:n.showVolume(),volumeFraction:n.volumeFraction(),hover:o.value,overlays:(R=n.overlays)==null?void 0:R.call(n),markers:(I=n.markers)==null?void 0:I.call(n),compact:(N=n.compact)==null?void 0:N.call(n),colors:(X=n.colors)==null?void 0:X.call(n),dpr:y})}function E(){e.stop()}return{canvasW:t,canvasH:i,scrollX:s,zoomLevel:r,hover:o,effectiveSlotW:a,setViewport:l,clampScroll:c,wheel:u,panStart:v,panMove:x,panEnd:p,panning:d,hoverAt:_,leave:S,keyDown:L,applyZoom:g,paint:T,dispose:E}})}const rE=di({__name:"CathodeCandle",props:{candles:{},theme:{default:"none"},curvature:{default:25},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},showVolume:{type:Boolean,default:!0},volumeFraction:{default:$m},slotW:{default:8},overlays:{},markers:{},flat:{type:Boolean,default:!1},compact:{type:Boolean,default:!1},colors:{},magnify:{type:Boolean,default:!1}},setup(n){const e=n,t=Re(null),i=Re(null),s={...sn},r=Km({candles:()=>e.candles,theme:()=>e.theme,slotW:()=>e.slotW,showVolume:()=>e.showVolume,volumeFraction:()=>e.volumeFraction,overlays:()=>e.overlays,markers:()=>e.markers,compact:()=>e.compact,colors:()=>e.colors,host:{redraw:()=>x()}});let o=null,a=!1;function l(){if(o){try{o.forceContextLoss()}catch{}try{o.dispose()}catch{}o=null}}let c,u,h=1;const f=new is({paint:(B,{dpr:J,glow:W})=>r.paint(B,{dpr:J,glow:W})});function m(){if(!(!i.value||!t.value)){if(e.flat){a=!0,v();return}try{o=new rr({canvas:i.value,antialias:!1,alpha:!0,preserveDrawingBuffer:!0})}catch{a=!0}if(!a&&!o.getContext()&&(o.dispose(),o=null,a=!0),a){v();return}o.setPixelRatio(1),o.setClearColor(0,0),c=new or,u=new Rs(-1,1,1,-1,0,1),c.add(new Ot(new un(2,2),f.material)),v()}}function v(){if(!t.value||!o&&!a)return;const B=t.value.clientWidth,J=t.value.clientHeight;!B||!J||f.resize(B,J)&&(f.setScreenSize(B,J),h=f.dpr,r.setViewport(B,J),o?(o.setPixelRatio(h),o.setSize(B,J)):i.value&&(i.value.width=Math.round(B*h),i.value.height=Math.round(J*h),i.value.style.width=B+"px",i.value.style.height=J+"px"),x())}function x(){if(!f.canvas.width)return;if(a){if(!i.value)return;f.paintOnly(!1);const J=i.value.getContext("2d");J&&(J.clearRect(0,0,i.value.width,i.value.height),J.drawImage(f.canvas,0,0));return}if(!o)return;const B=e.theme==="paper";f.setLook({curvature:e.curvature,scanlines:e.scanlines&&!B,vignette:!B,magnify:e.magnify}),f.setLens(e.magnify?s:null),f.syncUniforms(),f.paint(e.glow),o.render(c,u)}nt(()=>e.curvature,()=>x()),nt(()=>e.scanlines,()=>x()),nt(()=>e.glow,()=>x()),nt(()=>e.magnify,B=>{B||(s.x=sn.x,s.y=sn.y),x()}),nt(()=>e.flat,()=>{console.warn("[CathodeCandle] `flat` is mount-time only; remount the component (e.g. with :key) to switch pipelines.")});let p=null,d=null,_=0;const S=Xi("cathodeResetTick",Re(0));nt(S,()=>g());function g(){cancelAnimationFrame(_),_=requestAnimationFrame(v)}function L(B){B.preventDefault()}function T(){o==null||o.dispose(),o=null,a=!1,m()}function E(B){if(!i.value)return[-1,-1];const J=i.value.getBoundingClientRect();return[B.clientX-J.left,B.clientY-J.top]}function P(B){const[J]=E(B);r.wheel(B.deltaX,B.deltaY,B.shiftKey,J)}function y(B){B.button===0&&(r.panStart(B.clientX),t.value&&t.value.focus())}function M(B){r.keyDown(B)}function R(B){r.panMove(B.clientX)}function I(){r.panEnd()}function N(B){B.touches.length===1&&r.panStart(B.touches[0].clientX)}function X(B){!r.panning()||B.touches.length!==1||(B.preventDefault(),r.panMove(B.touches[0].clientX))}function Y(){r.panEnd()}function q(B){if(e.magnify&&i.value){const de=ea(B,i.value);s.x=de.x,s.y=de.y,x()}const[J,W]=E(B);r.hoverAt(J,W)}function te(){r.leave(),s.x=sn.x,s.y=sn.y,x()}Cn(()=>{document.addEventListener("mousemove",R),document.addEventListener("mouseup",I),Mn(()=>{var B;m(),i.value&&(i.value.addEventListener("webglcontextlost",L),i.value.addEventListener("webglcontextrestored",T)),t.value&&(p=new ResizeObserver(()=>v()),p.observe(t.value),d=new IntersectionObserver(J=>{J.some(W=>W.isIntersecting)&&g()}),d.observe(t.value)),window.addEventListener("resize",g),(B=window.visualViewport)==null||B.addEventListener("resize",g)})}),Wn(()=>{var B,J,W;document.removeEventListener("mousemove",R),document.removeEventListener("mouseup",I),(B=i.value)==null||B.removeEventListener("webglcontextlost",L),(J=i.value)==null||J.removeEventListener("webglcontextrestored",T),p==null||p.disconnect(),d==null||d.disconnect(),window.removeEventListener("resize",g),(W=window.visualViewport)==null||W.removeEventListener("resize",g),cancelAnimationFrame(_),l(),r.dispose(),f.dispose()});const z=ct(()=>to[e.theme]??to.none),re=ct(()=>({background:z.value.bg}));return(B,J)=>(st(),Mt("div",{ref_key:"wrapEl",ref:t,class:"cathode-candle-wrap",style:Hn(re.value),tabindex:"0",onKeydown:M},[Oe("canvas",{ref_key:"canvasEl",ref:i,class:"cathode-candle-canvas",onWheel:Ys(P,["prevent"]),onMousedown:y,onMousemove:q,onMouseleave:te,onTouchstartPassive:N,onTouchmove:X,onTouchend:Y,onTouchcancel:Y},null,544)],36))}}),Ad=pi(rE,[["__scopeId","data-v-f2099684"]]),oE=["disabled"],aE=di({__name:"CathodeTerminal",props:{entries:{},theme:{default:"none"},curvature:{default:25},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},showTimestamps:{type:Boolean,default:!0},formatTs:{},wordWrap:{type:Boolean,default:!0},autoscroll:{type:Boolean,default:!0},maxLines:{default:0},prompt:{default:"→ "},disabled:{type:Boolean,default:!1},busy:{type:Boolean,default:!1},historyLimit:{default:100},magnify:{type:Boolean,default:!1}},emits:["submit"],setup(n,{expose:e,emit:t}){const i=n,s=t,r=Re(null),o=Re(null),a=Re(""),l=Re([]),c=Re(-1);let u="";function h(L){L.trim()&&(l.value.length&&l.value[l.value.length-1]===L||(l.value.push(L),l.value.length>i.historyLimit&&l.value.splice(0,l.value.length-i.historyLimit)))}function f(L){if(!i.disabled){if(L.key==="Enter"){L.preventDefault();const T=a.value;T.trim()&&h(T),c.value=-1,a.value="",s("submit",T);return}if(L.key==="ArrowUp"){if(!l.value.length)return;L.preventDefault(),c.value===-1?(u=a.value,c.value=l.value.length-1):c.value>0&&c.value--,a.value=l.value[c.value];return}if(L.key==="ArrowDown"){if(c.value===-1)return;L.preventDefault(),c.value<l.value.length-1?(c.value++,a.value=l.value[c.value]):(c.value=-1,a.value=u,u="");return}}}const m=Re(!0);let v=null;function x(){v||(v=setInterval(()=>{m.value=!m.value},530))}function p(){v&&(clearInterval(v),v=null),m.value=!0}const d=ct(()=>{let L;return i.disabled?L=" ":i.busy?L="█":L=m.value?"█":" ",{level:"info",text:`${i.prompt}${a.value}${L}`}}),_=ct(()=>[...i.entries,d.value]);function S(){var L;i.disabled||(L=o.value)==null||L.focus()}nt(()=>i.busy,(L,T)=>{T&&!L&&!i.disabled&&Mn(()=>{var E;return(E=o.value)==null?void 0:E.focus()})});function g(){var L;(L=o.value)==null||L.focus()}return e({focus:g}),Cn(()=>{x(),i.disabled||requestAnimationFrame(()=>{var L;return(L=o.value)==null?void 0:L.focus()})}),Wn(()=>{p()}),(L,T)=>(st(),Mt("div",{ref_key:"wrapEl",ref:r,class:"cathode-terminal-wrap",onClick:S},[kt(ku,{entries:_.value,theme:n.theme,curvature:n.curvature,scanlines:n.scanlines,glow:n.glow,magnify:n.magnify,"show-timestamps":n.showTimestamps,"format-ts":n.formatTs,"word-wrap":n.wordWrap,autoscroll:n.autoscroll,"max-lines":n.maxLines},null,8,["entries","theme","curvature","scanlines","glow","magnify","show-timestamps","format-ts","word-wrap","autoscroll","max-lines"]),jt(Oe("input",{ref_key:"inputEl",ref:o,"onUpdate:modelValue":T[0]||(T[0]=E=>a.value=E),disabled:n.disabled||n.busy,class:"cathode-terminal-input-hidden",spellcheck:"false",autocomplete:"off",autocorrect:"off",autocapitalize:"off",type:"text","data-testid":"ct-input",onKeydown:f},null,40,oE),[[Qp,a.value]])],512))}}),Cd=pi(aE,[["__scopeId","data-v-a2b39934"]]),wh=Re(0),zu=28;let Hu=10,fl="cathode.layout",dl=!1;const hn=Re({});function lE(n,e="cathode.layout"){if(!dl){dl=!0,fl=e;try{const t=localStorage.getItem(fl);if(t){hn.value=JSON.parse(t),Rd();return}}catch{}hn.value={...n},Rd()}}function Rd(){let n=10;for(const e of Object.values(hn.value))typeof(e==null?void 0:e.zIndex)=="number"&&e.zIndex>n&&(n=e.zIndex);Hu=n}function ar(){localStorage.setItem(fl,JSON.stringify(hn.value))}function cE(n){dl=!1,localStorage.removeItem(fl),hn.value={...n},ar(),dl=!0,wh.value++}function Zm(n){Hu++,hn.value[n]&&(hn.value[n].zIndex=Hu)}function uE(n,e){hn.value[n].visible=e,ar()}function hE(n,e){hn.value[n].minimized=e,e&&(hn.value[n].maximized=!1),ar()}function fE(n,e){hn.value[n].maximized=e,e&&(hn.value[n].minimized=!1,Zm(n)),ar()}function dE(n,e,t){hn.value[n].x=Math.round(e),hn.value[n].y=Math.round(t),ar()}function pE(n,e,t){hn.value[n].w=Math.round(e),hn.value[n].h=Math.round(t),ar()}function Jm(){return{containers:hn,TITLEBAR_H:zu,load:lE,save:ar,reset:cE,bringToFront:Zm,setVisible:uE,setMinimized:hE,setMaximized:fE,updatePos:dE,updateSize:pE}}const mE={class:"ws-toolbar"},gE={key:0,class:"ws-restore-menu"},vE={key:0,class:"ws-restore-empty"},_E=["onClick"],xE=di({__name:"CathodeWorkspace",props:{storageKey:{},initialLayout:{},containerTitles:{}},setup(n){const e=n,{containers:t,load:i,reset:s,setVisible:r}=Jm(),o=Re(null);kc("cathodeWorkspace",o),kc("cathodeResetTick",wh),Cn(()=>{if(!o.value)return;const{clientWidth:p,clientHeight:d}=o.value,_=e.initialLayout??{};i(_,e.storageKey??"cathode.layout");const S=Object.keys(t.value)[0];S&&a(S)});function a(p){var _;document.querySelectorAll(".cc").forEach(S=>S.classList.remove("cc-focused"));const d=(_=o.value)==null?void 0:_.querySelector(`#cc-${p}`);d&&d.classList.add("cc-focused")}function l(){!o.value||!e.initialLayout||s(e.initialLayout)}function c(p){const d=p.target.closest(".cc");d&&(document.querySelectorAll(".cc").forEach(_=>_.classList.remove("cc-focused")),d.classList.add("cc-focused"))}const u=Re(!1),h=()=>Object.entries(t.value).filter(([,p])=>!p.visible).map(([p])=>p);function f(p){r(p,!0),u.value=!1}function m(p){if(!u.value)return;const d=p.target;!d.closest(".ws-restore-menu")&&!d.closest(".ws-btn-restore")&&(u.value=!1)}function v(p){p.key==="Escape"&&(u.value=!1)}Cn(()=>{document.addEventListener("click",m),document.addEventListener("keydown",v)}),Wn(()=>{document.removeEventListener("click",m),document.removeEventListener("keydown",v)});function x(p){var d;return((d=e.containerTitles)==null?void 0:d[p])??p}return(p,d)=>(st(),Mt("div",{ref_key:"workspaceEl",ref:o,class:"cathode-workspace",onMousedown:c},[Hc(p.$slots,"default",{},void 0),Hc(p.$slots,"overlay",{},void 0),Oe("div",mE,[n.initialLayout?(st(),Mt("button",{key:0,class:"ws-btn",title:"Reset all panels to default layout",onClick:l}," ↺ Reset Layout ")):nn("",!0),d[1]||(d[1]=Oe("div",{class:"ws-sep"},null,-1)),Oe("button",{class:"ws-btn ws-btn-restore",title:"Restore a closed panel",onClick:d[0]||(d[0]=_=>u.value=!u.value)}," ⊞ Restore Panel ")]),kt(a0,{name:"menu"},{default:Vs(()=>[u.value?(st(),Mt("div",gE,[d[3]||(d[3]=Oe("div",{class:"ws-restore-title"},"Closed Panels",-1)),h().length?nn("",!0):(st(),Mt("div",vE," No closed panels ")),(st(!0),Mt(gn,null,mv(h(),_=>(st(),Mt("div",{key:_,class:"ws-restore-item",onClick:S=>f(_)},[d[2]||(d[2]=Oe("span",{class:"ws-restore-icon"},"⊞",-1)),pn(" "+cn(x(_)),1)],8,_E))),128))])):nn("",!0)]),_:1})],544))}}),yE=pi(xE,[["__scopeId","data-v-5838d04b"]]),ME=["id"],bE={class:"cc-title"},SE={key:0,class:"cc-size-badge"},wE={class:"cc-controls"},EE=["title"],TE={class:"cc-body"},AE=200,CE=80,Pd=60,RE=di({__name:"CathodeContainer",props:{id:{},title:{},curvature:{},canvas:{type:Boolean}},setup(n){const e=n,{containers:t,bringToFront:i,setVisible:s,setMinimized:r,setMaximized:o,updatePos:a,updateSize:l}=Jm(),c=Xi("cathodeWorkspace",Re(null)),u=ct(()=>t.value[e.id]),h=ct(()=>{const B=u.value,J=e.curvature??0;if(!B)return{};const W={"--curvature":Math.abs(J)};return B.maximized?{...W,left:"0px",top:"0px",width:"100%",height:"100%",zIndex:B.zIndex}:{...W,left:B.x+"px",top:B.y+"px",width:B.w+"px",height:B.minimized?zu+"px":B.h+"px",zIndex:B.zIndex,display:B.visible?"flex":"none"}});let f=!1,m=0,v=0;function x(B){var de;if(B.target.closest(".cc-btn")||u.value.maximized)return;i(e.id),f=!0;const J=(de=c.value)==null?void 0:de.querySelector(`#cc-${e.id}`);if(!J)return;const W=J.getBoundingClientRect();m=B.clientX-W.left,v=B.clientY-W.top,document.addEventListener("mousemove",p),document.addEventListener("mouseup",d),B.preventDefault()}function p(B){var me;if(!f||!c.value)return;const J=c.value.getBoundingClientRect(),W=((me=u.value)==null?void 0:me.w)??300;let de=B.clientX-J.left-m,ne=B.clientY-J.top-v;de=Math.max(Pd-W,Math.min(J.width-Pd,de)),ne=Math.max(0,Math.min(J.height-zu,ne)),a(e.id,de,ne)}function d(){f=!1,document.removeEventListener("mousemove",p),document.removeEventListener("mouseup",d)}let _=!1,S=0,g=0,L=0,T=0;const E=Re("");function P(B){u.value.maximized||(i(e.id),_=!0,S=B.clientX,g=B.clientY,L=u.value.w,T=u.value.h,document.addEventListener("mousemove",y),document.addEventListener("mouseup",M),B.preventDefault(),B.stopPropagation())}function y(B){if(!_)return;const J=Math.max(AE,L+(B.clientX-S)),W=Math.max(CE,T+(B.clientY-g));l(e.id,J,W),E.value=`${Math.round(J)}×${Math.round(W)}`}function M(){_=!1,E.value="",document.removeEventListener("mousemove",y),document.removeEventListener("mouseup",M),R.value++}const R=Re(0);nt(wh,()=>{R.value++}),Wn(()=>{var B;document.removeEventListener("mousemove",p),document.removeEventListener("mouseup",d),document.removeEventListener("mousemove",y),document.removeEventListener("mouseup",M),(B=I.value)==null||B.removeEventListener("scroll",X),Y()});const I=Re(null);function N(B){if(e.canvas)return[];const J=B.children[0];return J?Array.from(J.children):[]}function X(){const B=I.value,J=e.curvature??0;if(!B)return;const W=N(B);if(!W.length)return;const de=B.clientHeight,ne=de/2,me=J*.0038;W.forEach(ye=>{if(!ye.dataset.origFs){const ge=getComputedStyle(ye);ye.dataset.origFs=ge.fontSize,ye.dataset.origLh=ge.lineHeight}if(J===0){ye.style.fontSize="",ye.style.lineHeight="";return}const _e=ye.getBoundingClientRect(),Ge=B.getBoundingClientRect(),Ye=_e.top-Ge.top+_e.height/2,$e=Math.min(1,Math.abs(Ye-ne)/(de/2)),Se=1+me*Math.cos($e*Math.PI/2),D=parseFloat(ye.dataset.origFs),F=ye.dataset.origLh,C=F==="normal"?D*1.4:parseFloat(F);isNaN(D)||(ye.style.fontSize=`${(D*Se).toFixed(2)}px`),isNaN(C)||(ye.style.lineHeight=`${(C*Se).toFixed(2)}px`)})}function Y(){const B=I.value;B&&N(B).forEach(J=>{J.style.fontSize="",J.style.lineHeight="",delete J.dataset.origFs,delete J.dataset.origLh})}nt(()=>e.curvature,B=>{(B??0)===0?Y():X()}),Cn(()=>{var B;(B=I.value)==null||B.addEventListener("scroll",X,{passive:!0}),Mn(X)});function q(){r(e.id,!u.value.minimized),Mn(()=>{R.value++})}function te(){o(e.id,!u.value.maximized),Mn(()=>{R.value++})}function z(){s(e.id,!1)}function re(){i(e.id)}return(B,J)=>u.value&&u.value.visible?(st(),Mt("div",{key:0,id:`cc-${n.id}`,class:Kt(["cc",{"cc-minimized":u.value.minimized,"cc-maximized":u.value.maximized,"cc-has-canvas":n.canvas}]),style:Hn(h.value),onMousedown:re},[Oe("div",{class:"cc-titlebar",onMousedown:x},[J[0]||(J[0]=Oe("span",{class:"cc-status-dot"},null,-1)),Oe("span",bE,cn(n.title),1),E.value?(st(),Mt("span",SE,cn(E.value),1)):nn("",!0),Oe("div",wE,[Oe("button",{class:"cc-btn",title:"Minimize",onClick:Ys(q,["stop"])},"─"),Oe("button",{class:"cc-btn cc-btn-max",title:u.value.maximized?"Restore":"Maximize",onClick:Ys(te,["stop"])},cn(u.value.maximized?"⤡":"⤢"),9,EE),Oe("button",{class:"cc-btn cc-btn-close",title:"Close",onClick:Ys(z,["stop"])},"✕")])],32),jt(Oe("div",TE,[Oe("div",{ref_key:"bodyEl",ref:I,class:"cc-screen",onScroll:X},[Hc(B.$slots,"default",{resizeKey:R.value},void 0),J[1]||(J[1]=Oe("div",{class:"cc-shine"},null,-1))],544)],512),[[ps,!u.value.minimized]]),!u.value.minimized&&!u.value.maximized?(st(),Mt("div",{key:0,class:"cc-resize",onMousedown:Ys(P,["stop"])},null,32)):nn("",!0)],46,ME)):nn("",!0)}}),La=pi(RE,[["__scopeId","data-v-ca0af4ca"]]),PE=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,DE=`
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
`,LE=100,IE=di({__name:"CathodeLoader",props:{theme:{default:"none"},curvature:{default:25},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},label:{default:"BOOTING"}},setup(n){const e=n,t={none:{bg:"rgba(0,0,0,0)",text:"#33ff77",cursor:"#33ff77"},phosphor:{bg:"#060d06",text:"#33ff33",cursor:"#80ff80"},amber:{bg:"#0a0700",text:"#ffb000",cursor:"#ffd060"},paper:{bg:"rgba(0,0,0,0)",text:"#222222",cursor:"#158cba"}},i=Re(null),s=Re(null);let r=null,o=!1;function a(){if(r){try{r.forceContextLoss()}catch{}try{r.dispose()}catch{}r=null}}let l,c,u,h,f,m=null,v=0;function x(T){T-v>=LE&&(_(),v=T),m=requestAnimationFrame(x)}function p(){if(!i.value||!f)return;const T=i.value.clientWidth,E=i.value.clientHeight;T<=0||E<=0||f.width===T&&f.height===E||(f.width=T,f.height=E,r&&r.setSize(T,E,!1),s.value&&(s.value.width=T,s.value.height=E,s.value.style.width=T+"px",s.value.style.height=E+"px"))}function d(){if(!(f!=null&&f.width))return;const T=f.getContext("2d");if(!T)return;const E=f.width,P=f.height,y=t[e.theme]??t.none;T.clearRect(0,0,E,P),T.fillStyle=y.bg,T.fillRect(0,0,E,P);const M=Date.now(),R=(M/500|0)%2===0,I=(M/400|0)%4;T.font=`bold ${Math.max(14,Math.min(E,P)*.06)}px monospace`,T.textAlign="center",T.textBaseline="middle",T.fillStyle=y.text,e.glow&&(T.shadowColor=y.text,T.shadowBlur=14);const N=".".repeat(I).padEnd(3," "),X=`${e.label}${N}`;if(T.fillText(X,E/2,P/2),T.shadowBlur=0,R){const Y=T.measureText(X),q=T.measureText("M").width,te=parseFloat(T.font),z=E/2+Y.width/2+4,re=P/2-te/2+2;T.fillStyle=y.cursor,e.glow&&(T.shadowColor=y.cursor,T.shadowBlur=12),T.fillRect(z,re,q*.7,te*.95),T.shadowBlur=0}}function _(){if(!f)return;if(d(),o){if(!s.value)return;const E=s.value.getContext("2d");E&&E.drawImage(f,0,0);return}if(!r||!u||!h)return;const T=e.theme==="paper";u.uniforms.uStrength.value=nr(e.curvature),u.uniforms.uScanlines.value=e.scanlines&&!T?1:0,u.uniforms.uVignette.value=T?0:1,h.needsUpdate=!0,r.render(l,c)}function S(){if(!(!s.value||!i.value)){f=document.createElement("canvas");try{r=new rr({canvas:s.value,antialias:!1,alpha:!0})}catch{o=!0}if(!o&&!r.getContext()&&(r.dispose(),r=null,o=!0),o){p();return}r.setPixelRatio(1),r.setClearColor(0,0),l=new or,c=new Rs(-1,1,1,-1,0,1),h=new ji(f),h.minFilter=rn,h.magFilter=rn,u=new Jn({uniforms:{uTex:{value:h},uStrength:{value:0},uScanlines:{value:1},uVignette:{value:1}},vertexShader:PE,fragmentShader:DE,transparent:!0}),l.add(new Ot(new un(2,2),u)),p()}}let g=null;Cn(()=>{S(),_(),m=requestAnimationFrame(x),i.value&&(g=new ResizeObserver(()=>p()),g.observe(i.value))}),Wn(()=>{m!==null&&cancelAnimationFrame(m),g==null||g.disconnect(),a(),h==null||h.dispose(),u==null||u.dispose()}),nt(()=>[e.theme,e.curvature,e.scanlines,e.glow,e.label],()=>_());const L=ct(()=>({background:(t[e.theme]??t.none).bg}));return(T,E)=>(st(),Mt("div",{ref_key:"wrapEl",ref:i,class:"cathode-loader-wrap",style:Hn(L.value)},[Oe("canvas",{ref_key:"canvasEl",ref:s,class:"cathode-loader-canvas"},null,512)],4))}}),Oi=pi(IE,[["__scopeId","data-v-d00e5f47"]]),Qm=22,eg=6;function Eh(n){const e=Math.max(1,Math.floor(n.width/n.minCellW)),t=Math.floor(n.width/e),i=Math.round(t*n.cellAspect),s=Qm+i+eg;return{rects:Array.from({length:n.count},(o,a)=>({x:a%e*t,y:Math.floor(a/e)*s-n.scrollY,w:t,h:s})),rowH:s,totalH:Math.ceil(n.count/e)*s,cols:e}}function Vu(n,e,t){return e<0?-1:n.findIndex(i=>e>=i.x&&e<i.x+i.w&&t>=i.y&&t<i.y+i.h)}const tg=(n,e)=>Math.max(0,n-e);function UE(n,e,t,i,s){const r=t.candles[t.candles.length-1],o=`${i}x${s}@${e.dpr}|${t.candles.length}|${r?r.start+":"+r.close:0}|${e.theme}|${e.glow}|${e.showVolume}|${e.slotW}`,a=n.get(t.id);if(a&&a.key===o)return a.canvas;const l=(a==null?void 0:a.canvas)??document.createElement("canvas");l.width=Math.round(i*e.dpr),l.height=Math.round(s*e.dpr);const c=Math.max(1.5,Math.min(e.slotW,i/Math.max(1,t.candles.length))),u=i<260&&t.overlays?t.overlays.map(h=>({...h,label:""})):t.overlays;return qm(l,{candles:t.candles,slotW:c,scrollX:Math.max(0,t.candles.length*c-i),theme:e.theme,glow:e.glow,showVolume:e.showVolume,volumeFraction:e.volumeFraction,hover:null,overlays:u,compact:!0,colors:e.colors,dpr:e.dpr}),n.set(t.id,{canvas:l,key:o}),l}function ng(n,e,t){if(!n.width)return;const i=n.getContext("2d");if(!i)return;const s=e.dpr,r={...to[e.theme]??to.none,...e.colors??{}};i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,n.width,n.height),r.bg&&r.bg!=="rgba(0,0,0,0)"&&(i.fillStyle=r.bg,i.fillRect(0,0,n.width,n.height)),i.setTransform(s,0,0,s,0,0);const{rects:o}=Eh({count:e.cells.length,width:n.width/s,minCellW:e.minCellW,cellAspect:e.cellAspect,scrollY:e.scrollY}),a=Qm,l=eg;i.font="600 11px ui-monospace, SFMono-Regular, monospace",i.textBaseline="middle";for(let c=0;c<e.cells.length;c++){const u=e.cells[c],h=o[c];if(h.y+h.h<0||h.y>n.height/s)continue;const f=h.x+l/2,m=h.w-l;i.strokeStyle=u.open?r.candleBull:r.gridline,i.lineWidth=c===e.hoveredCell?2:1,i.strokeRect(f+.5,h.y+.5,m-1,h.h-l-1),i.save(),i.beginPath(),i.rect(f,h.y,m,a),i.clip();const v=h.y+a/2+1,x=u.note?i.measureText(u.note).width+(u.open?22:12):u.open?16:0,p=u.badge?i.measureText(u.badge).width+6:0,d=m-14-p-x;let _=u.title;if(i.measureText(_).width>d){for(;_.length>1&&i.measureText(_+"…").width>d;)_=_.slice(0,-1);_+="…"}let S=f+7;i.fillStyle=r.text,i.textAlign="left",i.fillText(_,S,v),S+=i.measureText(_).width+6,u.badge&&(i.fillStyle=r.accent,i.fillText(u.badge,S,v)),u.note&&(i.textAlign="right",i.fillStyle=u.noteColor||r.accent,i.fillText(u.note,f+m-(u.open?16:7),v),i.textAlign="left"),i.restore(),u.open&&(i.fillStyle=r.candleBull,i.beginPath(),i.arc(f+m-9,h.y+a/2+1,3,0,Math.PI*2),i.fill());const g=h.y+a,L=h.h-a-l;u.candles.length?i.drawImage(UE(t,e,u,m-2,L-1),f+1,g,m-2,L-1):(i.fillStyle=r.accent,i.textAlign="center",i.fillText("· · ·",f+m/2,g+L/2),i.textAlign="left")}}const FE=`
  varying vec2 vUv;
  void main() {
    vUv         = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,NE=di({__name:"CathodeCandleGrid",props:{cells:{},theme:{default:"none"},curvature:{default:0},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},magnify:{type:Boolean,default:!1},showVolume:{type:Boolean,default:!0},volumeFraction:{default:.22},slotW:{default:3},colors:{},bendField:{type:Boolean,default:!0},minCellW:{default:210},cellAspect:{default:.6}},emits:["cell-click"],setup(n,{emit:e}){const t=n,i=e,s=Re(null),r=Re(null),o=Re(-1),a=Re(0),l={...sn};let c=Math.min(typeof window<"u"&&window.devicePixelRatio||1,2),u=null,h=!1;function f(){if(u){try{u.forceContextLoss()}catch{}try{u.dispose()}catch{}u=null}}let m,v,x,p,d;const _=Re(0),S=Re(0),g=`
  uniform sampler2D uTex;
  uniform float     uStrength;
  uniform float     uScanlines;
  uniform float     uVignette;
  ${km}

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

  ${zm}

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

    ${Hm}

    gl_FragColor = color;
  }
`;function L(){if(!(!r.value||!s.value)){d=document.createElement("canvas");try{u=new rr({canvas:r.value,antialias:!1,alpha:!0,preserveDrawingBuffer:!0})}catch{h=!0}if(!h&&!u.getContext()&&(u.dispose(),u=null,h=!0),h){T();return}u.setPixelRatio(c),u.setClearColor(0,0),m=new or,v=new Rs(-1,1,1,-1,0,1),p=new ji(d),p.minFilter=rn,p.magFilter=rn,x=new Jn({uniforms:{uTex:{value:p},uStrength:{value:0},uScanlines:{value:1},uVignette:{value:1},...Vm()},vertexShader:FE,fragmentShader:g,transparent:!0}),m.add(new Ot(new un(2,2),x)),T()}}function T(){if(!s.value||!u&&!h)return;const z=s.value.clientWidth,re=s.value.clientHeight;if(!z||!re)return;_.value=z,S.value=re,c=Math.min(window.devicePixelRatio||1,2);const B=t.bendField?Math.round(z*Om(t.curvature)):z,J=Math.round(B*c),W=Math.round(re*c),de=d.width!==J||d.height!==W;d.width=J,d.height=W,u?(de&&p&&(p.dispose(),p=new ji(d),p.minFilter=rn,p.magFilter=rn,x.uniforms.uTex.value=p),u.setPixelRatio(c),u.setSize(z,re)):r.value&&(r.value.width=Math.round(z*c),r.value.height=Math.round(re*c),r.value.style.width=z+"px",r.value.style.height=re+"px"),M()}function E(){return Eh({count:t.cells.length,width:((d==null?void 0:d.width)||0)/c,minCellW:t.minCellW,cellAspect:t.cellAspect,scrollY:a.value})}const P=()=>tg(E().totalH,((d==null?void 0:d.height)||0)/c),y=new Map;function M(){var z;if(d!=null&&d.width){if(ng(d,{cells:t.cells,theme:t.theme,glow:t.glow,showVolume:t.showVolume,volumeFraction:t.volumeFraction,slotW:t.slotW,colors:t.colors,hoveredCell:o.value,scrollY:a.value,minCellW:t.minCellW,cellAspect:t.cellAspect,dpr:c},y),h){const re=(z=r.value)==null?void 0:z.getContext("2d");re&&r.value&&re.drawImage(d,0,0,d.width,d.height,0,0,r.value.width,r.value.height);return}!u||!x||!p||(x.uniforms.uStrength.value=nr(t.curvature),x.uniforms.uScanlines.value=t.scanlines&&t.theme!=="paper"?1:0,x.uniforms.uVignette.value=t.theme==="paper"?0:1,Gm(x,t.magnify,l,_.value||d.width,S.value||d.height),p.needsUpdate=!0,u.render(m,v))}}function R(z){if(!r.value)return[-1,-1];const re=r.value.getBoundingClientRect();return Nm(z.clientX-re.left,z.clientY-re.top,re.width,re.height,nr(t.curvature),((d==null?void 0:d.width)||re.width)/c,((d==null?void 0:d.height)||re.height)/c)}function I(z,re){return Vu(E().rects,z,re)}function N(z){const[re,B]=R(z),J=I(re,B);J>=0&&i("cell-click",t.cells[J].id)}function X(z){if(t.magnify&&r.value){const W=ea(z,r.value);l.x=W.x,l.y=W.y}const[re,B]=R(z),J=I(re,B);J!==o.value?(o.value=J,M()):t.magnify&&M(),r.value&&(r.value.style.cursor=J>=0?"pointer":"default")}function Y(){o.value=-1,l.x=sn.x,l.y=sn.y,M()}function q(z){const re=P();re<=0||(z.preventDefault(),a.value=Math.max(0,Math.min(re,a.value+z.deltaY)),M())}let te=null;return Cn(()=>{L(),te=new ResizeObserver(()=>T()),s.value&&te.observe(s.value)}),Wn(()=>{te==null||te.disconnect(),f(),y.clear()}),nt(()=>[t.curvature,t.bendField],()=>Mn(T)),nt(()=>[t.cells,t.theme,t.glow,t.scanlines,t.showVolume,t.magnify],()=>{a.value=Math.min(a.value,P()),M()},{deep:!1}),(z,re)=>(st(),Mt("div",{ref_key:"wrapEl",ref:s,class:"cathode-candle-grid-wrap"},[Oe("canvas",{ref_key:"canvasEl",ref:r,onClick:N,onMousemove:X,onMouseleave:Y,onWheel:q},null,544)],512))}}),OE=pi(NE,[["__scopeId","data-v-f4e5e064"]]),pl={none:{bg:"rgba(0,0,0,0)",text:"#f0f8ff",dim:"#a0b8d0",left:"#ff9a9a",right:"#a0e8c0",neutral:"#a0b8d0",warn:"#ffd890",surface:"rgba(255,255,255,0.05)",border:"#2a3a50"},paper:{bg:"rgba(0,0,0,0)",text:"#222222",dim:"#888888",left:"#c0392b",right:"#1a8038",neutral:"#888888",warn:"#a06000",surface:"rgba(0,0,0,0.035)",border:"#dee2e6"},phosphor:{bg:"#060d06",text:"#80ff80",dim:"#3fbf3f",left:"#ff8080",right:"#a0ffa0",neutral:"#3fbf3f",warn:"#ffe66d",surface:"rgba(51,255,51,0.05)",border:"#0a250a"},amber:{bg:"#0a0700",text:"#ffd060",dim:"#b08020",left:"#ff8a5a",right:"#ffe6a0",neutral:"#b08020",warn:"#ff9f40",surface:"rgba(255,176,0,0.06)",border:"#3a2a00"}},Dd=(n,e)=>e==="left"?n.left:e==="right"?n.right:!e||e==="neutral"?n.dim:e,$t="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",zt=12;function Cc(n,e,t){const i=[];for(const s of e.split(`
`)){let r="";for(const o of s.split(" ")){const a=r?`${r} ${o}`:o;r&&n.measureText(a).width>t?(i.push(r),r=o):r=a}i.push(r)}return i}function wo(n,e,t,i,s,r){const o=Math.min(r,i/2,s/2);n.beginPath(),n.moveTo(e+o,t),n.lineTo(e+i-o,t),n.quadraticCurveTo(e+i,t,e+i,t+o),n.lineTo(e+i,t+s-o),n.quadraticCurveTo(e+i,t+s,e+i-o,t+s),n.lineTo(e+o,t+s),n.quadraticCurveTo(e,t+s,e,t+s-o),n.lineTo(e,t+o),n.quadraticCurveTo(e,t,e+o,t),n.closePath()}function ig(n,e){var E,P;const t=n.getContext("2d");if(!t)return 0;const i=e.dpr||1,s=n.width/i,r=n.height/i,o={...pl[e.theme]??pl.none,...e.colors??{}};t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,n.width,n.height),t.setTransform(i,0,0,i,0,0),t.fillStyle=o.bg,t.fillRect(0,0,s,r);const a=y=>y>0?o.right:y<0?o.left:o.neutral,l=a(e.value),c=(y,M=10)=>{e.glow&&(t.shadowColor=y,t.shadowBlur=M)},u=()=>{t.shadowBlur=0,t.shadowColor="transparent"},h=Math.max(40,s-zt*2);let f=zt;t.textBaseline="alphabetic",t.textAlign="left";const m=e.readout??`${e.value>0?"+":""}${e.value}`;t.font=`800 34px ${$t}`;const v=t.measureText(m).width;t.fillStyle=l,c(l,14),t.fillText(m,zt,f+30),u();const x=zt+v+14;e.stance&&(t.font=`700 14px ${$t}`,t.fillStyle=l,c(l,8),t.fillText(e.stance.toUpperCase(),x,f+15),u()),e.sub&&(t.font=`11px ${$t}`,t.fillStyle=o.dim,t.fillText(e.sub,x,f+31)),f+=48,t.font=`700 9px ${$t}`;const p=e.leftLabel.toUpperCase(),d=e.rightLabel.toUpperCase(),_=t.measureText(p).width,S=t.measureText(d).width,g=zt+_+8,L=s-zt-S-8,T=f+10;if(t.fillStyle=o.left,t.fillText(p,zt,T+3),t.fillStyle=o.right,t.textAlign="right",t.fillText(d,s-zt,T+3),t.textAlign="left",L-g>24){const y=t.createLinearGradient(g,0,L,0);y.addColorStop(0,o.left),y.addColorStop(.45,o.surface),y.addColorStop(.55,o.surface),y.addColorStop(1,o.right),wo(t,g,T-4,L-g,8,4),t.save(),t.globalAlpha=.5,t.fillStyle=y,t.fill(),t.restore(),t.strokeStyle=o.border,t.lineWidth=1,t.stroke();const M=(g+L)/2;t.strokeStyle=o.border,t.beginPath(),t.moveTo(M,T-8),t.lineTo(M,T+8),t.stroke();for(const Y of[.25,.75]){const q=g+Y*(L-g);t.beginPath(),t.moveTo(q,T-5),t.lineTo(q,T+5),t.stroke()}const R=e.max-e.min||1,I=Math.max(0,Math.min(1,(e.shown-e.min)/R)),N=g+I*(L-g),X=a(e.shown);t.beginPath(),t.moveTo(N,T-10),t.lineTo(N-4.5,T-17),t.lineTo(N+4.5,T-17),t.closePath(),t.fillStyle=X,t.fill(),t.beginPath(),t.arc(N,T,6.5,0,Math.PI*2),t.fillStyle=X,c(X,12),t.fill(),u(),t.strokeStyle=o.bg==="rgba(0,0,0,0)"?o.border:o.bg,t.lineWidth=2,t.stroke();for(const Y of e.marks??[]){const q=(Y.value-e.min)/R;if(q<0||q>1)continue;const te=g+q*(L-g),z=Dd(o,Y.color);if(t.save(),t.setLineDash([2,2]),t.strokeStyle=z,t.lineWidth=1,t.beginPath(),t.moveTo(te,T-9),t.lineTo(te,T+9),t.stroke(),t.restore(),Y.label){t.font=`700 8px ${$t}`,t.fillStyle=z;const re=t.measureText(Y.label).width;t.fillText(Y.label,Math.max(g,Math.min(L-re,te-re/2)),T+20)}}}if(f+=(E=e.marks)!=null&&E.some(y=>y.label)?42:30,e.meter){const y=e.meter,M=y.min??0,R=y.max??1,I=R-M||1,N=y.tone==="up"?o.right:y.tone==="down"?o.left:y.tone==="warn"?o.warn:o.neutral;y.label&&(t.font=`700 9px ${$t}`,t.fillStyle=o.dim,t.fillText(y.label.toUpperCase(),zt,f+9)),y.hint&&(t.font=`9px ${$t}`,t.fillStyle=o.dim,t.textAlign="right",t.fillText(y.hint,s-zt,f+9),t.textAlign="left"),(y.label||y.hint)&&(f+=15),t.font=`700 12px ${$t}`;const X=y.valueText??(y.value==null?"—":String(y.value)),Y=t.measureText(X).width,q=zt,te=s-zt-Y-10,z=f+6,re=!!((P=y.thresholds)!=null&&P.some(B=>B.label));if(te-q>24){if(wo(t,q,z-5,te-q,10,5),t.fillStyle=o.surface,t.fill(),t.strokeStyle=o.border,t.lineWidth=1,t.stroke(),y.value!=null){const B=Math.max(0,Math.min(1,(y.value-M)/I));B>0&&(t.save(),wo(t,q,z-5,te-q,10,5),t.clip(),t.globalAlpha=.7,t.fillStyle=N,c(N,8),t.fillRect(q,z-5,(te-q)*B,10),t.restore())}for(const B of y.thresholds??[]){const J=(B.value-M)/I;if(J<0||J>1)continue;const W=q+J*(te-q),de=Dd(o,B.color);if(t.strokeStyle=de,t.lineWidth=1,t.beginPath(),t.moveTo(W,z-7),t.lineTo(W,z+7),t.stroke(),B.label){t.font=`700 7.5px ${$t}`,t.fillStyle=de;const ne=t.measureText(B.label).width;t.fillText(B.label,Math.max(q,Math.min(te-ne,W-ne/2)),z+17)}}}t.font=`700 12px ${$t}`,t.fillStyle=N,t.textAlign="right",c(N,8),t.fillText(X,s-zt,z+4),u(),t.textAlign="left",f+=re?32:22}if(e.caption){t.font=`600 11.5px ${$t}`;const y=Cc(t,e.caption,h-18),M=y.length*15+12;wo(t,zt,f,h,M,4),t.fillStyle=o.surface,t.fill(),t.strokeStyle=e.value<0?o.left:o.border,t.lineWidth=1,t.stroke(),t.fillStyle=e.value<0?o.left:e.value>0?o.text:o.dim,y.forEach((R,I)=>t.fillText(R,zt+9,f+17+I*15)),f+=M+10}if(e.note){t.font=`10px ${$t}`,t.fillStyle=o.dim;const y=Cc(t,e.note,h);y.forEach((M,R)=>t.fillText(M,zt,f+10+R*14)),f+=y.length*14+10}if(e.items.length){let R=zt;for(const I of e.items){const N=I.side==="left"?o.left:I.side==="right"?o.right:o.neutral,X=I.side==="left"?e.sideLetters[0]:I.side==="right"?e.sideLetters[1]:"";t.font=`700 10px ${$t}`;const Y=t.measureText(I.label).width;t.font=`700 8px ${$t}`;const q=X?t.measureText(X).width+6:0;t.font=`10px ${$t}`;const te=I.value?t.measureText(I.value).width:0,z=7+Y+(X?4+q:0)+(I.value?4+te:0)+7;R+z>s-zt&&R>zt&&(R=zt,f+=23),wo(t,R,f,z,18,4),t.fillStyle=o.surface,t.fill(),t.strokeStyle=o.border,t.lineWidth=1,t.stroke(),t.fillStyle=N,t.fillRect(R,f+1,2,16);let re=R+7;t.font=`700 10px ${$t}`,t.fillStyle=o.text,t.fillText(I.label,re,f+12.5),re+=Y+4,X&&(t.font=`700 8px ${$t}`,t.fillStyle=N,t.fillText(X,re+3,f+12),re+=q+4),I.value&&(t.font=`10px ${$t}`,t.fillStyle=I.tone==="up"?o.right:I.tone==="down"?o.left:o.dim,t.fillText(I.value,re,f+12.5)),R+=z+5}f+=18}else if(e.emptyText){t.font=`10px ${$t}`,t.fillStyle=o.dim;const y=Cc(t,e.emptyText,h);y.forEach((M,R)=>t.fillText(M,zt,f+10+R*14)),f+=y.length*14}return f+zt}const BE=di({__name:"CathodeGauge",props:{theme:{default:"none"},curvature:{default:10},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},magnify:{type:Boolean,default:!1},value:{},min:{default:-1},max:{default:1},readout:{},stance:{},sub:{},leftLabel:{default:"−"},rightLabel:{default:"+"},sideLetters:{default:()=>["−","+"]},marks:{default:()=>[]},meter:{default:null},caption:{},note:{},items:{default:()=>[]},emptyText:{},colors:{},animate:{type:Boolean,default:!0}},setup(n){const e=n,t=Re(null),i=Re(null),s=()=>(e.min+e.max)/2,r=Re(e.animate?s():e.value);let o=0;function a(){if(cancelAnimationFrame(o),!e.animate){r.value=e.value,p();return}const R=()=>{const I=e.value-r.value;if(Math.abs(I)<.004){r.value=e.value,p();return}r.value+=I*.18,p(),o=requestAnimationFrame(R)};o=requestAnimationFrame(R)}nt(()=>e.value,a);let l=null,c=!1;function u(){if(l){try{l.forceContextLoss()}catch{}try{l.dispose()}catch{}l=null}}let h,f;const m=new is({paint:(R,{dpr:I,glow:N})=>ig(R,{dpr:I,theme:e.theme,colors:e.colors,glow:N,shown:r.value,value:e.value,min:e.min,max:e.max,readout:e.readout,stance:e.stance,sub:e.sub,leftLabel:e.leftLabel,rightLabel:e.rightLabel,sideLetters:e.sideLetters,marks:e.marks,meter:e.meter,caption:e.caption,note:e.note,items:e.items,emptyText:e.emptyText})});function v(){if(!(!i.value||!t.value)){try{l=new rr({canvas:i.value,antialias:!1,alpha:!0})}catch{c=!0}if(!c&&!l.getContext()&&(l.dispose(),l=null,c=!0),c){x();return}l.setPixelRatio(1),l.setClearColor(0,0),h=new or,f=new Rs(-1,1,1,-1,0,1),h.add(new Ot(new un(2,2),m.material)),x()}}function x(){if(!t.value||!l&&!c)return;const R=t.value.clientWidth,I=t.value.clientHeight;m.resize(R,I)&&(l?(l.setPixelRatio(m.dpr),l.setSize(R,I)):i.value&&(i.value.width=m.canvas.width,i.value.height=m.canvas.height,i.value.style.width=R+"px",i.value.style.height=I+"px"),p())}function p(){if(!m.canvas.width)return;if(c){if(!i.value)return;m.paintOnly(!1);const I=i.value.getContext("2d");I&&(I.setTransform(1,0,0,1,0,0),I.clearRect(0,0,i.value.width,i.value.height),I.drawImage(m.canvas,0,0));return}if(!l)return;const R=e.theme==="paper";m.setLook({curvature:e.curvature,scanlines:e.scanlines&&!R,vignette:!R,magnify:e.magnify}),m.syncUniforms(),m.paint(e.glow),l.render(h,f)}nt(()=>[e.theme,e.curvature,e.scanlines,e.glow,e.readout,e.stance,e.sub,e.leftLabel,e.rightLabel,e.sideLetters,e.marks,e.meter,e.caption,e.note,e.items,e.emptyText,e.colors,e.min,e.max],()=>p(),{deep:!0}),nt(()=>e.magnify,R=>{R||m.setLens(null),p()});function d(R){!e.magnify||!i.value||(m.setLens(ea(R,i.value)),p())}function _(){m.setLens(null),p()}let S=null,g=null,L=0;const T=Xi("cathodeResetTick",Re(0));nt(T,()=>E());function E(){cancelAnimationFrame(L),L=requestAnimationFrame(x)}function P(R){R.preventDefault()}function y(){l==null||l.dispose(),l=null,c=!1,v(),p()}Cn(()=>{Mn(()=>{var R;v(),i.value&&(i.value.addEventListener("webglcontextlost",P),i.value.addEventListener("webglcontextrestored",y)),t.value&&(S=new ResizeObserver(()=>x()),S.observe(t.value),g=new IntersectionObserver(I=>{I.some(N=>N.isIntersecting)&&E()}),g.observe(t.value)),window.addEventListener("resize",E),(R=window.visualViewport)==null||R.addEventListener("resize",E),a()})}),Wn(()=>{var R,I,N;cancelAnimationFrame(o),cancelAnimationFrame(L),(R=i.value)==null||R.removeEventListener("webglcontextlost",P),(I=i.value)==null||I.removeEventListener("webglcontextrestored",y),S==null||S.disconnect(),g==null||g.disconnect(),window.removeEventListener("resize",E),(N=window.visualViewport)==null||N.removeEventListener("resize",E),u(),m.dispose()});const M=ct(()=>({background:(pl[e.theme]??pl.none).bg}));return(R,I)=>(st(),Mt("div",{ref_key:"wrapEl",ref:t,class:"cathode-gauge-wrap",style:Hn(M.value)},[Oe("canvas",{ref_key:"canvasEl",ref:i,class:"cathode-gauge-canvas",onMousemove:d,onMouseleave:_},null,544)],4))}}),kE=pi(BE,[["__scopeId","data-v-6c2fc3b2"]]),Ld={type:"change"},Th={type:"start"},sg={type:"end"},Ia=new mh,Id=new bi,zE=Math.cos(70*Uu.DEG2RAD),qt=new Q,Pn=2*Math.PI,Rt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Rc=1e-6;class HE extends aw{constructor(e,t=null){super(e,t),this.state=Rt.NONE,this.enabled=!0,this.target=new Q,this.cursor=new Q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Hr.ROTATE,MIDDLE:Hr.DOLLY,RIGHT:Hr.PAN},this.touches={ONE:Lr.ROTATE,TWO:Lr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new Q,this._lastQuaternion=new Ai,this._lastTargetPosition=new Q,this._quat=new Ai().setFromUnitVectors(e.up,new Q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new bd,this._sphericalDelta=new bd,this._scale=1,this._panOffset=new Q,this._rotateStart=new ot,this._rotateEnd=new ot,this._rotateDelta=new ot,this._panStart=new ot,this._panEnd=new ot,this._panDelta=new ot,this._dollyStart=new ot,this._dollyEnd=new ot,this._dollyDelta=new ot,this._dollyDirection=new Q,this._mouse=new ot,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=GE.bind(this),this._onPointerDown=VE.bind(this),this._onPointerUp=WE.bind(this),this._onContextMenu=ZE.bind(this),this._onMouseWheel=$E.bind(this),this._onKeyDown=qE.bind(this),this._onTouchStart=jE.bind(this),this._onTouchMove=KE.bind(this),this._onMouseDown=XE.bind(this),this._onMouseMove=YE.bind(this),this._interceptControlDown=JE.bind(this),this._interceptControlUp=QE.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ld),this.update(),this.state=Rt.NONE}update(e=null){const t=this.object.position;qt.copy(t).sub(this.target),qt.applyQuaternion(this._quat),this._spherical.setFromVector3(qt),this.autoRotate&&this.state===Rt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Pn:i>Math.PI&&(i-=Pn),s<-Math.PI?s+=Pn:s>Math.PI&&(s-=Pn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(qt.setFromSpherical(this._spherical),qt.applyQuaternion(this._quatInverse),t.copy(this.target).add(qt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=qt.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new Q(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new Q(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=qt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ia.origin.copy(this.object.position),Ia.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ia.direction))<zE?this.object.lookAt(this.target):(Id.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ia.intersectPlane(Id,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Rc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Rc||this._lastTargetPosition.distanceToSquared(this.target)>Rc?(this.dispatchEvent(Ld),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Pn/60*this.autoRotateSpeed*e:Pn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){qt.setFromMatrixColumn(t,0),qt.multiplyScalar(-e),this._panOffset.add(qt)}_panUp(e,t){this.screenSpacePanning===!0?qt.setFromMatrixColumn(t,1):(qt.setFromMatrixColumn(t,0),qt.crossVectors(this.object.up,qt)),qt.multiplyScalar(e),this._panOffset.add(qt)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;qt.copy(s).sub(this.target);let r=qt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Pn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Pn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Pn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Pn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ot,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function VE(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function GE(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function WE(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(sg),this.state=Rt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function XE(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Hr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Rt.DOLLY;break;case Hr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Rt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Rt.ROTATE}break;case Hr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Rt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Rt.PAN}break;default:this.state=Rt.NONE}this.state!==Rt.NONE&&this.dispatchEvent(Th)}function YE(n){switch(this.state){case Rt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Rt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Rt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function $E(n){this.enabled===!1||this.enableZoom===!1||this.state!==Rt.NONE||(n.preventDefault(),this.dispatchEvent(Th),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(sg))}function qE(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function jE(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Lr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Rt.TOUCH_ROTATE;break;case Lr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Rt.TOUCH_PAN;break;default:this.state=Rt.NONE}break;case 2:switch(this.touches.TWO){case Lr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Rt.TOUCH_DOLLY_PAN;break;case Lr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Rt.TOUCH_DOLLY_ROTATE;break;default:this.state=Rt.NONE}break;default:this.state=Rt.NONE}this.state!==Rt.NONE&&this.dispatchEvent(Th)}function KE(n){switch(this._trackPointer(n),this.state){case Rt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Rt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Rt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Rt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Rt.NONE}}function ZE(n){this.enabled!==!1&&n.preventDefault()}function JE(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function QE(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const eT={bg:"#0d1520",border:"#2a3a50",text:"#c0d0e0",muted:"#6a7f96",accent:"#40a0f0",hover:"rgba(255,255,255,0.07)",divider:"#1e2a3a"},tT=-40,nT=40,Ua=2,Yt=188,zn=26,Dn=24,vi=30,rg=24,Bi=zn+Dn*3+vi+rg,Pc="11px system-ui, -apple-system, sans-serif",Vt=22,Rr=10;class Ur{constructor(e,t={}){He(this,"mesh");He(this,"panel",null);He(this,"canvas",document.createElement("canvas"));He(this,"texture");He(this,"colors");He(this,"display",{curvature:0,scanlines:!1,glow:!1,magnify:!1});He(this,"hover",null);this.ppu=e,this.colors={...eT,...t};const i=Math.min(window.devicePixelRatio||1,2);this.canvas.width=Math.round(Yt*i),this.canvas.height=Math.round(Bi*i),this.texture=new ji(this.canvas),this.texture.colorSpace=ln,this.mesh=new Ot(new un(Yt/e,Bi/e),new Jr({map:this.texture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.mesh.renderOrder=1e6,this.mesh.visible=!1}get isOpen(){return!!this.panel}setColors(e){this.colors={...this.colors,...e},this.panel&&this.draw()}open(e,t,i,s){this.close(),this.panel=e,this.display={...s},this.hover=null;const r=e.content.width,o=e.content.height,a=Math.max(4,Math.min(t,r-Yt-4)),l=Math.max(4,Math.min(i,o-Bi-4));this.mesh.position.set((a+Yt/2-r/2)/this.ppu,(o/2-(l+Bi/2))/this.ppu,.02),e.group.add(this.mesh),this.mesh.visible=!0,this.draw()}close(){this.panel&&(this.panel.group.remove(this.mesh),this.mesh.visible=!1,this.panel=null,this.hover=null)}update(e){this.display={...e},this.draw()}setHover(e){e!==this.hover&&(this.hover=e,this.draw())}rowAtUV(e,t){const i=e*Yt,r=(1-t)*Bi-zn;if(r<0)return null;if(r<Dn*3)return["scanlines","glow","magnify"][Math.floor(r/Dn)];if(r-Dn*3<vi){if(i>=Yt-Rr-Vt)return"curve+";if(i>=Yt-Rr-Vt-54-Vt&&i<Yt-Rr-Vt-54)return"curve-"}return null}static rowCentre(e){switch(e){case"scanlines":return{x:90,y:zn+Dn*.5};case"glow":return{x:90,y:zn+Dn*1.5};case"magnify":return{x:90,y:zn+Dn*2.5};case"curve-":return{x:Yt-Rr-Vt-54-Vt/2,y:zn+Dn*3+vi/2};case"curve+":return{x:Yt-Rr-Vt/2,y:zn+Dn*3+vi/2}}}draw(){var c;const e=Math.min(window.devicePixelRatio||1,2),t=this.colors,i=this.canvas.getContext("2d");i.setTransform(e,0,0,e,0,0),i.clearRect(0,0,Yt,Bi),i.fillStyle=t.bg,i.fillRect(0,0,Yt,Bi),i.strokeStyle=t.border,i.lineWidth=1,i.strokeRect(.5,.5,Yt-1,Bi-1),i.textBaseline="middle",i.fillStyle=t.muted,i.font="bold 9px system-ui, -apple-system, sans-serif",i.letterSpacing="1px",i.textAlign="left",i.fillText("DISPLAY",10,zn/2),i.letterSpacing="0px",i.font="9px system-ui, -apple-system, sans-serif",i.textAlign="right",i.fillText(`curve: ${this.display.curvature}`,Yt-10,zn/2),i.strokeStyle=t.divider,i.beginPath(),i.moveTo(0,zn-.5),i.lineTo(Yt,zn-.5),i.stroke(),[["scanlines","Scan lines",this.display.scanlines],["glow","Glow",this.display.glow],["magnify","Magnify (hover lens)",this.display.magnify]].forEach(([u,h,f],m)=>{const v=zn+m*Dn;this.hover===u&&(i.fillStyle=t.hover,i.fillRect(1,v,Yt-2,Dn));const x=10,p=v+(Dn-12)/2;i.strokeStyle=f?t.accent:t.muted,i.lineWidth=1.2,i.strokeRect(x+.5,p+.5,11,11),f&&(i.lineWidth=1.8,i.lineCap="round",i.beginPath(),i.moveTo(x+3,p+6.5),i.lineTo(x+5.5,p+9),i.lineTo(x+9.5,p+3.5),i.stroke()),i.fillStyle=t.text,i.font=Pc,i.textAlign="left",i.fillText(h,30,v+Dn/2)});const r=zn+Dn*3;i.strokeStyle=t.divider,i.lineWidth=1,i.beginPath(),i.moveTo(0,r+.5),i.lineTo(Yt,r+.5),i.stroke(),i.fillStyle=t.text,i.font=Pc,i.textAlign="left",i.fillText("Bend",10,r+vi/2);const o=(u,h,f)=>{const m=r+(vi-Vt)/2;this.hover===u&&(i.fillStyle=t.hover,i.fillRect(h,m,Vt,Vt)),i.strokeStyle=this.hover===u?t.accent:t.border,i.lineWidth=1,i.strokeRect(h+.5,m+.5,Vt-1,Vt-1),i.strokeStyle=t.text,i.lineWidth=1.6,i.lineCap="round",i.beginPath(),i.moveTo(h+6,m+Vt/2),i.lineTo(h+Vt-6,m+Vt/2),f&&(i.moveTo(h+Vt/2,m+6),i.lineTo(h+Vt/2,m+Vt-6)),i.stroke()},a=Yt-Rr-Vt,l=a-54-Vt;o("curve-",l,!1),o("curve+",a,!0),i.fillStyle=t.text,i.font=Pc,i.textAlign="center",i.fillText(String(this.display.curvature),l+Vt+27,r+vi/2),i.strokeStyle=t.divider,i.beginPath(),i.moveTo(0,r+vi+.5),i.lineTo(Yt,r+vi+.5),i.stroke(),i.fillStyle=t.muted,i.font="9px system-ui, -apple-system, sans-serif",i.textAlign="left",i.fillText("Cmd+Shift +/−  bends the hovered panel",10,r+vi+rg/2),this.texture.needsUpdate=!0,(c=this.panel)==null||c.invalidate()}dispose(){this.close(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.texture.dispose()}}He(Ur,"width",Yt),He(Ur,"height",Bi);const Ud={bg:"#08130e",bgFocused:"#0f2a1d",line:"#2f6b4c",lineFocused:"#6ee7a7",text:"#6fae8f",textFocused:"#b6f5d2",box:"#2f6b4c",boxFocused:"#3f8f6b",accent:"#6ee7a7",accentText:"#d5fbe6"},Un=26,Fa=20,Na=18,Oa=4,Ba=8,js=16,Fd="11px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",Nd=4,iT={w:240,h:160},sT={w:1600,h:1e3};class rT{constructor(e,t){He(this,"id");He(this,"content");He(this,"group",new qs);He(this,"body");He(this,"bar");He(this,"glow");He(this,"_display",{curvature:0,scanlines:!0,glow:!0,magnify:!1});He(this,"dirty",!0);He(this,"barDirty",!0);He(this,"_title");He(this,"controls");He(this,"resizable");He(this,"minSize");He(this,"maxSize");He(this,"_grip",null);He(this,"_minimized",!1);He(this,"_maximized",!1);He(this,"hoverControl",null);He(this,"hoverAction",null);He(this,"_actions",[]);He(this,"barCanvas",document.createElement("canvas"));He(this,"barTexture");var l,c,u,h,f;this.stage=e,this.id=t.id,this._title=t.title??t.id,this.controls=t.controls??[],this._actions=(t.actions??[]).map(m=>({...m})),this.content=t.content,this.resizable=!!t.resizable&&typeof t.content.resize=="function",this.minSize=t.minSize??iT,this.maxSize=t.maxSize??sT,this.glow=t.glow??!0;const i=t.content.surface;if(i.mode!=="world")throw new Error("CathodeStage3D panels need a CathodeSurface created with mode: 'world'");const s=e.pxPerUnit,r=t.content.width/s,o=t.content.height/s,a=Un/s;if(this.body=new Ot(new un(r,o),i.material),this.barTexture=new ji(this.barCanvas),this.barTexture.colorSpace=ln,this.bar=new Ot(new un(r,a),new Jr({map:this.barTexture,toneMapped:!1})),this.bar.position.y=o/2+a/2,this.group.add(this.body,this.bar),this.body.userData.panel=this,this.bar.userData.panel=this,this.resizable){const m=js/s,v=document.createElement("canvas");v.width=v.height=32;const x=v.getContext("2d");x.strokeStyle="#6ee7a7",x.lineWidth=3,x.lineCap="round",x.beginPath();for(const d of[10,18,26])x.moveTo(30,d),x.lineTo(d,30);x.stroke();const p=new ji(v);p.colorSpace=ln,this._grip=new Ot(new un(m,m),new Jr({map:p,transparent:!0,opacity:.55,depthWrite:!1,toneMapped:!1})),this.group.add(this._grip),this.placeGrip()}t.visible===!1&&(this.group.visible=!1),t.minimized&&(this._minimized=!0,this.body.visible=!1),t.position&&this.group.position.set(...t.position),this.group.rotation.y=t.rotationY??0,t.look&&i.setLook(t.look),this._display={curvature:((l=t.look)==null?void 0:l.curvature)??0,scanlines:((c=t.look)==null?void 0:c.scanlines)??!0,glow:this.glow,magnify:((u=t.look)==null?void 0:u.magnify)??!1},i.resize(t.content.width,t.content.height,window.devicePixelRatio||1),(f=(h=t.content).attach)==null||f.call(h,()=>this.invalidate())}get grip(){return this._grip}get title(){return this._title}setTitle(e){e!==this._title&&(this._title=e,this.invalidateBar())}placeGrip(){if(!this.grip)return;const e=this.stage.pxPerUnit;this.grip.position.set((this.content.width-js)/2/e,-(this.content.height-js)/2/e,.003),this.grip.visible=!this._minimized}setHoverGrip(e){this.grip&&(this.grip.material.opacity=e?1:.55,this.stage.invalidate())}resize(e,t){if(!this.resizable||(e=Math.round(Math.min(this.maxSize.w,Math.max(this.minSize.w,e))),t=Math.round(Math.min(this.maxSize.h,Math.max(this.minSize.h,t))),e===this.content.width&&t===this.content.height))return!1;this.content.resize(e,t),this.content.surface.resize(e,t,window.devicePixelRatio||1);const i=this.stage.pxPerUnit,s=Un/i;return this.body.geometry.dispose(),this.body.geometry=new un(e/i,t/i),this.bar.geometry.dispose(),this.bar.geometry=new un(e/i,s),this.bar.position.y=t/i/2+s/2,this.placeGrip(),this.dirty=!0,this.barDirty=!0,this.stage.invalidate(),!0}get minimized(){return this._minimized}get maximized(){return this._maximized}setMinimized(e){this._minimized!==e&&(this._minimized=e,this.body.visible=!e,this.grip&&(this.grip.visible=!e),this.invalidateBar(),e||this.invalidate())}setMaximized(e){this._maximized!==e&&(this._maximized=e,this.invalidateBar())}setHoverControl(e,t=null){this.hoverControl===e&&this.hoverAction===t||(this.hoverControl=e,this.hoverAction=t,this.invalidateBar())}get actions(){return this._actions.map(e=>({...e}))}setActions(e){e.length===this._actions.length&&e.every((i,s)=>i.id===this._actions[s].id&&i.label===this._actions[s].label&&!!i.active==!!this._actions[s].active)||(this._actions=e.map(i=>({...i})),this.invalidateBar())}controlsLeft(){return this.controls.length?this.content.width-Ba-this.controls.length*(Fa+Oa)+Oa:this.content.width-Ba}actionRects(){if(!this._actions.length)return[];const e=this.barCanvas.getContext("2d");e.font=Fd;const t=this._actions.map(r=>Math.ceil(e.measureText(r.label).width)+14),i=t.reduce((r,o)=>r+o,0)+(t.length-1)*Nd;let s=this.controlsLeft()-10-i;return this._actions.map((r,o)=>{const a={id:r.id,x:s,y:(Un-Na)/2-1,w:t[o],h:Na};return s+=t[o]+Nd,a})}controlRect(e){const t=this.controls.indexOf(e);if(t<0)return null;const i=this.controls.length;return{x:this.content.width-Ba-(i-t)*Fa-(i-1-t)*Oa,y:(Un-Na)/2-1,w:Fa,h:Na}}controlAt(e,t){for(const i of this.controls){const s=this.controlRect(i);if(e>=s.x&&e<=s.x+s.w&&t>=s.y&&t<=s.y+s.h)return i}return null}actionAt(e,t){for(const i of this.actionRects())if(e>=i.x&&e<=i.x+i.w&&t>=i.y&&t<=i.y+i.h)return i.id;return null}get visible(){return this.group.visible}setVisible(e){this.group.visible!==e&&(this.group.visible=e,e?this.invalidate():this.stage.invalidate())}invalidate(){this.dirty=!0,this.stage.invalidate()}invalidateBar(){this.barDirty=!0,this.stage.invalidate()}setLook(e){this.content.surface.setLook(e);const t=this._display;e.curvature!==void 0&&(t.curvature=e.curvature),e.scanlines!==void 0&&(t.scanlines=e.scanlines),e.magnify!==void 0&&(t.magnify=e.magnify),this.invalidate()}get display(){return{...this._display}}setDisplay(e){this._display={...this._display,...e};const t=this._display;this.content.surface.setLook({curvature:t.curvature,scanlines:t.scanlines,magnify:t.magnify}),this.glow=t.glow,t.magnify||this.content.surface.setLens(null),this.invalidate()}setPosition(e,t,i){this.group.position.set(e,t,i),this.stage.invalidate()}setRotationY(e){this.group.rotation.y=e,this.stage.invalidate()}paintIfDirty(){if(!this.group.visible)return;const e=this.content.surface;this.dirty&&(e.syncUniforms(),e.paint(this.glow),this.dirty=!1),this.barDirty&&(this.drawBar(),this.barDirty=!1)}drawBar(){const e=Math.min(window.devicePixelRatio||1,2),t=this.content.width,i=Un,s=this.barCanvas;(s.width!==Math.round(t*e)||s.height!==Math.round(i*e))&&(s.width=Math.round(t*e),s.height=Math.round(i*e),this.barTexture.dispose(),this.barTexture=new ji(s),this.barTexture.colorSpace=ln,this.bar.material.map=this.barTexture,this.bar.material.needsUpdate=!0);const r=s.getContext("2d");r.setTransform(e,0,0,e,0,0);const o=this.stage.focusedId===this.id,a=this.stage.barColors,l=this.stage.barStyle==="cockpit";r.fillStyle=o?a.bgFocused:a.bg,r.fillRect(0,0,t,i),r.fillStyle=o?a.lineFocused:a.line,r.fillRect(0,i-2,t,2),r.textBaseline="middle",r.font="12px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";const c=this.actionRects(),u=l?23:10,h=c.length?c[0].x-8-u:this.controls.length?t-10-(Ba+this.controls.length*(Fa+Oa))-(u-10):t-10-u;l?(r.save(),r.fillStyle=a.accent,r.shadowColor=a.accent,r.shadowBlur=4,r.beginPath(),r.arc(12.5,i/2-1,2.5,0,Math.PI*2),r.fill(),r.restore(),r.font="bold 9px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",r.letterSpacing="1.26px",r.fillStyle=(o?a.titleFocused:a.title)??(o?a.textFocused:a.text),r.fillText(this._title.toUpperCase(),u,i/2-1,Math.max(20,h)),r.letterSpacing="0px"):(r.fillStyle=o?a.textFocused:a.text,r.fillText(this._title,u,i/2-1,Math.max(20,h))),this.drawActions(r,o,c),this.drawControls(r,o),this.barTexture.needsUpdate=!0}drawActions(e,t,i){const s=this.stage.barColors;e.font=Fd,e.textAlign="center",e.textBaseline="middle",this._actions.forEach((r,o)=>{const a=i[o];r.active?this.fillAlpha(e,s.accent,.28,a):this.hoverAction===r.id&&this.fillAlpha(e,s.accent,.14,a),e.strokeStyle=r.active?s.accent:t?s.boxFocused:s.box,e.lineWidth=1,e.strokeRect(a.x+.5,a.y+.5,a.w-1,a.h-1),e.fillStyle=r.active?s.accentText:t?s.textFocused:s.text,e.fillText(r.label,a.x+a.w/2,a.y+a.h/2+.5)}),e.textAlign="left"}fillAlpha(e,t,i,s){const r=/^#([0-9a-f]{6})$/i.exec(t);if(r){const o=parseInt(r[1],16);e.fillStyle=`rgba(${o>>16&255},${o>>8&255},${o&255},${i})`,e.fillRect(s.x,s.y,s.w,s.h);return}e.save(),e.globalAlpha=i,e.fillStyle=t,e.fillRect(s.x,s.y,s.w,s.h),e.restore()}drawControls(e,t){const i=this.stage.barColors;for(const s of this.controls){const r=this.controlRect(s);this.hoverControl===s&&this.fillAlpha(e,i.accent,.2,r),e.strokeStyle=t?i.textFocused:i.text,e.lineWidth=1.4;const o=r.x+r.w/2,a=r.y+r.h/2;e.beginPath(),s==="info"?(e.arc(o,a,6,0,Math.PI*2),e.moveTo(o,a-.5),e.lineTo(o,a+3),e.moveTo(o,a-3.2),e.lineTo(o,a-2.6)):s==="close"?(e.moveTo(o-4,a-4),e.lineTo(o+4,a+4),e.moveTo(o+4,a-4),e.lineTo(o-4,a+4)):s==="minimize"?this._minimized?(e.moveTo(o-5,a),e.lineTo(o+5,a),e.moveTo(o,a-5),e.lineTo(o,a+5)):(e.moveTo(o-5,a+3),e.lineTo(o+5,a+3)):this._maximized?(e.rect(o-5,a-2,7,6),e.moveTo(o-2,a-2),e.lineTo(o-2,a-5),e.lineTo(o+5,a-5),e.lineTo(o+5,a+1),e.lineTo(o+2,a+1)):e.rect(o-5,a-4,10,8),e.stroke()}}dispose(){var e,t,i;if(this.body.geometry.dispose(),this.bar.geometry.dispose(),this.bar.material.dispose(),this.barTexture.dispose(),this.grip){this.grip.geometry.dispose();const s=this.grip.material;(e=s.map)==null||e.dispose(),s.dispose()}(i=(t=this.content).dispose)==null||i.call(t)}}class oT{constructor(e){He(this,"renderer");He(this,"scene",new or);He(this,"camera");He(this,"canvas");He(this,"panels",new Map);He(this,"pxPerUnit");He(this,"focusedId",null);He(this,"barColors",{...Ud});He(this,"barStyle","plain");He(this,"controls",null);He(this,"ray",new Lm);He(this,"ndc",new ot);He(this,"raf",0);He(this,"rendering",!1);He(this,"raiseCounter",0);He(this,"hovered",null);He(this,"pressed",null);He(this,"dragging",null);He(this,"suppressClick",!1);He(this,"menu",null);He(this,"lensPanel",null);He(this,"resizeObserver");He(this,"disposers",[]);He(this,"lastCursor","");He(this,"passThrough");He(this,"swallowClick",!1);He(this,"pressedControl",null);He(this,"resizing",null);He(this,"hoverGrip",null);He(this,"hoverBar",null);He(this,"cancelFly",null);He(this,"expandedState",null);this.o=e,this.pxPerUnit=e.pxPerUnit??360,this.passThrough=!!e.passThrough,this.renderer=new rr({antialias:!0,alpha:!!e.transparent}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setClearColor(e.background??329738,e.transparent?0:1),this.canvas=this.renderer.domElement,this.passThrough||(this.canvas.tabIndex=0),this.canvas.style.cssText="display:block;width:100%;height:100%;outline:none;touch-action:none"+(this.passThrough?";pointer-events:none":""),e.container.appendChild(this.canvas),this.camera=new qn(e.fov??45,1,e.near??.05,e.far??100);const t=e.cameraPosition??[0,.1,3.4];this.camera.position.set(...t),this.camera.lookAt(0,0,0),e.controls&&(this.controls=e.controls(this.camera,this.canvas),this.controls.addEventListener("change",()=>this.invalidate()));const i=this.passThrough?e.inputTarget??document:this.canvas;this.on(i,"pointerdown",s=>this.onPointerDown(s),{capture:!0}),this.on(i,"pointermove",s=>this.onPointerMove(s)),this.passThrough||this.on(this.canvas,"pointerleave",()=>this.setHover(null)),this.on(window,"pointerup",s=>this.onPointerUp(s)),this.on(window,"pointercancel",s=>this.onPointerUp(s)),this.on(i,"click",s=>this.onClick(s),{capture:this.passThrough}),this.on(i,"wheel",s=>this.onWheel(s),{capture:!0,passive:!1}),this.on(this.passThrough?window:this.canvas,"keydown",s=>this.onKey(s)),e.barColors&&(this.barColors={...Ud,...e.barColors}),e.barStyle&&(this.barStyle=e.barStyle),e.displayMenu&&(this.menu=new Ur(this.pxPerUnit,typeof e.displayMenu=="object"?e.displayMenu.colors:{}),this.on(i,"contextmenu",s=>this.onContextMenu(s),{capture:!0})),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e.container),this.resize()}on(e,t,i,s){e.addEventListener(t,i,s),this.disposers.push(()=>e.removeEventListener(t,i,s))}setCameraPose(e){var t,i;this.camera.position.set(...e.position),this.camera.lookAt(...e.target),this.camera.updateMatrixWorld(!0),(i=(t=this.controls)==null?void 0:t.target)==null||i.set(...e.target),this.invalidate()}facingPose(e,t={}){const i=this.panels.get(e);if(!i)return null;i.group.updateWorldMatrix(!0,!0);const s=this.pxPerUnit,r=i.content.height/s,o=Un/s,a=i.content.width/s,l=r/2+o,c=i.minimized?r/2:-r/2,u=l-c,h=i.body.localToWorld(new Q(0,(l+c)/2,0)),f=new Q(0,0,1).applyQuaternion(i.group.getWorldQuaternion(new Ai)),m=Math.tan(Uu.degToRad(this.camera.fov/2)),v=Math.max(u/2/m,a/2/(m*this.camera.aspect))*(1+(t.margin??.12)),x=h.clone().addScaledVector(f,v);return{position:[x.x,x.y,x.z],target:[h.x,h.y,h.z]}}framePose(e,t={}){const i=(e??[...this.panels.keys()]).map(T=>this.panels.get(T)).filter(T=>!!T);if(!i.length)return null;const s=this.pxPerUnit,r=Un/s,o=new Q;for(const T of i)T.group.updateWorldMatrix(!0,!0),o.add(new Q(0,0,1).applyQuaternion(T.group.getWorldQuaternion(new Ai)));o.normalize(),isFinite(o.x)||o.set(0,0,1);const a=new Q().crossVectors(new Q(0,1,0),o);a.lengthSq()<1e-6&&a.set(1,0,0),a.normalize();const l=new Q().crossVectors(o,a).normalize();let c=1/0,u=-1/0,h=1/0,f=-1/0,m=0,v=0;for(const T of i){const E=T.content.width/s,P=T.content.height/s,y=P/2+r,M=T.minimized?P/2:-P/2;for(const[R,I]of[[-E/2,M],[E/2,M],[-E/2,y],[E/2,y]]){const N=T.body.localToWorld(new Q(R,I,0)),X=N.dot(a),Y=N.dot(l);c=Math.min(c,X),u=Math.max(u,X),h=Math.min(h,Y),f=Math.max(f,Y),m+=N.dot(o),v++}}const x=1+(t.margin??.08),p=(u-c)*x,d=(f-h)*x,_=Math.tan(Uu.degToRad(this.camera.fov/2)),S=Math.max(d/2/_,p/2/(_*this.camera.aspect),t.minDistance??0),g=a.clone().multiplyScalar((c+u)/2).addScaledVector(l,(h+f)/2).addScaledVector(o,m/v),L=g.clone().addScaledVector(o,S);return{position:[L.x,L.y,L.z],target:[g.x,g.y,g.z]}}flyTo(e,t=550){var s;if((s=this.cancelFly)==null||s.call(this),t<=0)return this.setCameraPose(e),Promise.resolve();const i=this.getCameraPose();return new Promise(r=>{const o=performance.now();let a=0;this.cancelFly=()=>{cancelAnimationFrame(a),this.cancelFly=null,r()};const l=c=>{const u=Math.min(1,(c-o)/t),h=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2,f=(m,v)=>[m[0]+(v[0]-m[0])*h,m[1]+(v[1]-m[1])*h,m[2]+(v[2]-m[2])*h];this.setCameraPose({position:f(i.position,e.position),target:f(i.target,e.target)}),u<1?a=requestAnimationFrame(l):(this.cancelFly=null,r())};a=requestAnimationFrame(l)})}getCameraPose(){const e=this.camera.position,t=this.camera.getWorldDirection(new Q).add(e);return{position:[e.x,e.y,e.z],target:[t.x,t.y,t.z]}}footprint(e){const t=this.pxPerUnit,i=e.content.width/t,s=e.content.height/t,r=Un/t,o=s/2+r,a=e.minimized?s/2:-s/2;return{x0:e.group.position.x-i/2,x1:e.group.position.x+i/2,y0:e.group.position.y+a,y1:e.group.position.y+o}}freeSpot(e,t={}){const i=this.pxPerUnit,s=(t.gap??24)/i,r=e.w/i,o=(e.h+Un)/i,a=[...this.panels.values()].filter(g=>g.group.visible).map(g=>this.footprint(g)),l=[...this.panels.values()].map(g=>g.group.position.z),c=l.length?l.reduce((g,L)=>g+L,0)/l.length:0,u=(g,L)=>[g+r/2,L-Un/i-e.h/i/2,c];if(!a.length)return{position:[0,0,0]};const h=a.reduce((g,L)=>({x0:Math.min(g.x0,L.x0),x1:Math.max(g.x1,L.x1),y0:Math.min(g.y0,L.y0),y1:Math.max(g.y1,L.y1)}),{x0:1/0,x1:-1/0,y0:1/0,y1:-1/0}),f=t.near?this.panels.get(t.near):void 0,m=f?(()=>{const g=this.footprint(f);return{x:(g.x0+g.x1)/2,y:(g.y0+g.y1)/2}})():{x:(h.x0+h.x1)/2,y:(h.y0+h.y1)/2},v=[],x=["right","below","left","above"],p=g=>x.indexOf(t.prefer??"right")===x.indexOf(g)?0:1+(x.indexOf(g)-x.indexOf(t.prefer??"right")+4)%4*.01;for(const g of[...a,h]){const L=[g.x0,(g.x0+g.x1)/2-r/2,g.x1-r],T=[g.y1,(g.y0+g.y1)/2+o/2,g.y0+o];for(const E of T)v.push({x0:g.x1+s,y1:E,rank:p("right")}),v.push({x0:g.x0-s-r,y1:E,rank:p("left")});for(const E of L)v.push({x0:E,y1:g.y0-s,rank:p("below")}),v.push({x0:E,y1:g.y1+s+o,rank:p("above")})}const d=g=>a.every(L=>g.x0+r+s*.999<=L.x0||g.x0>=L.x1+s*.999||g.y1-o-s*.999>=L.y1||g.y1<=L.y0-s*.999);let _=null,S=1/0;for(const g of v){if(!d(g))continue;const L=Math.hypot(g.x0+r/2-m.x,g.y1-o/2-m.y)+g.rank*.01;L<S-1e-9&&(S=L,_=g)}return{position:u(_.x0,_.y1)}}get expandedId(){var e;return((e=this.expandedState)==null?void 0:e.id)??null}expand(e,t={}){var r;const i=this.panels.get(e);if(!i)return Promise.resolve();this.expandedState?(this.expandedState.id!==e&&((r=this.panels.get(this.expandedState.id))==null||r.setMaximized(!1)),this.expandedState.id=e):this.expandedState={id:e,pose:this.getCameraPose()},i.minimized&&this.setPanelMinimized(e,!1),i.setMaximized(!0);const s=this.facingPose(e,{margin:t.margin??.03});return s?this.flyTo(s,t.ms??650):Promise.resolve()}unexpand(e,t={}){var s;const i=this.expandedState;return!i||e!==void 0&&i.id!==e?Promise.resolve():((s=this.panels.get(i.id))==null||s.setMaximized(!1),this.expandedState=null,this.flyTo(i.pose,t.ms??650))}toggleExpand(e,t={}){var i;return((i=this.expandedState)==null?void 0:i.id)===e?this.unexpand(e,t):this.expand(e,t)}addPopup(e,t={}){const i=this.freeSpot({w:e.content.width,h:e.content.height},{near:t.near,gap:t.gap,prefer:t.prefer}),s=this.addPanel({...e,position:i.position,rotationY:0,controls:e.controls??["minimize","maximize","close"]});return this.setFocus(e.id),t.zoom!==!1&&this.expand(e.id,{margin:t.margin,ms:t.ms}),s}closePanel(e,t={}){const i=this.unexpand(e,t);return this.removePanel(e),i}addPanel(e){if(this.panels.has(e.id))throw new Error(`CathodeStage3D: duplicate panel id "${e.id}"`);const t=new rT(this,e);return t.content.surface.setAnisotropy(this.renderer.capabilities.getMaxAnisotropy()),this.panels.set(e.id,t),this.scene.add(t.group),this.raise(t),this.invalidate(),t}removePanel(e){var i,s;const t=this.panels.get(e);t&&(((i=this.expandedState)==null?void 0:i.id)===e&&(this.expandedState=null),this.focusedId===e&&this.setFocus(null),this.hovered===t&&(this.hovered=null),this.pressed===t&&(this.pressed=null),this.lensPanel===t&&(this.lensPanel=null),((s=this.menu)==null?void 0:s.panel)===t&&this.menu.close(),this.scene.remove(t.group),t.dispose(),this.panels.delete(e),this.invalidate())}setPanelVisible(e,t){var s;const i=this.panels.get(e);i&&(i.setVisible(t),t||(this.focusedId===e&&this.setFocus(null),this.hovered===i&&(this.hovered=null),this.pressed===i&&(this.pressed=null),((s=this.dragging)==null?void 0:s.panel)===i&&(this.dragging=null)),this.invalidate())}setPanelMinimized(e,t){const i=this.panels.get(e);i&&(i.setMinimized(t),t&&(this.hovered===i&&(this.hovered=null),this.pressed===i&&(this.pressed=null)),this.invalidate())}setFocus(e){var s,r;if(this.focusedId===e){e&&this.raise(this.panels.get(e));return}const t=this.focusedId&&this.panels.get(this.focusedId);this.focusedId=e,t&&t.invalidateBar();const i=e?this.panels.get(e):null;i&&(this.raise(i),i.invalidateBar()),(r=(s=this.o).onFocus)==null||r.call(s,e),this.invalidate()}raise(e){e.body.renderOrder=e.bar.renderOrder=++this.raiseCounter,e.grip&&(e.grip.renderOrder=e.body.renderOrder+.5)}getLayout(){const e={};for(const[t,i]of this.panels)e[t]={x:i.group.position.x,y:i.group.position.y,z:i.group.position.z,rotY:i.group.rotation.y,visible:i.visible,minimized:i.minimized,...i.resizable?{size:{w:i.content.width,h:i.content.height}}:{}};return e}applyLayout(e){for(const[t,i]of Object.entries(e)){const s=this.panels.get(t);s&&(s.group.position.set(i.x??s.group.position.x,i.y??s.group.position.y,i.z??s.group.position.z),i.rotY!==void 0&&(s.group.rotation.y=i.rotY),i.visible!==void 0&&this.setPanelVisible(t,i.visible),i.minimized!==void 0&&this.setPanelMinimized(t,i.minimized),i.size&&s.resize(i.size.w,i.size.h))}this.invalidate()}invalidate(){this.raf||this.rendering||(this.raf=requestAnimationFrame(()=>{this.raf=0,this.frame()}))}frame(){var e;this.rendering=!0;for(const t of this.panels.values())t.paintIfDirty();(e=this.controls)==null||e.update(),this.renderer.render(this.scene,this.camera),this.rendering=!1}resize(){const e=this.o.container.clientWidth,t=this.o.container.clientHeight;!e||!t||(this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.invalidate())}setRay(e,t){const i=this.canvas.getBoundingClientRect();this.ndc.set((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1),this.ray.setFromCamera(this.ndc,this.camera)}contentAt(e,t,i){this.setRay(t,i);const s=this.ray.intersectObject(e.body)[0];return s!=null&&s.uv?e.content.surface.contentPoint(s.uv.x,s.uv.y):null}hitScaleAt(e,t,i){const s=this.contentAt(e,t-4,i),r=this.contentAt(e,t+4,i);return!s||!r?1:Math.max(1,Math.abs(r.x-s.x)/8)}pick(e,t){this.setRay(e,t);const i=[];for(const m of this.panels.values())m.visible&&(m.minimized||i.push(m.body),i.push(m.bar));const s=this.ray.intersectObjects(i,!1);if(!s.length)return null;const r=s[0].distance;let o=s[0];for(const m of s)m.distance-r<.001&&m.object.renderOrder>o.object.renderOrder&&(o=m);const a=o.object.userData.panel,l=o.object===a.bar?"bar":"body",c=l==="body"&&o.uv?a.content.surface.contentPoint(o.uv.x,o.uv.y):null,u=l==="bar"&&o.uv?a.controlAt(o.uv.x*a.content.width,(1-o.uv.y)*Un):null,h=l==="bar"&&o.uv&&!u?a.actionAt(o.uv.x*a.content.width,(1-o.uv.y)*Un):null,f=l==="body"&&a.resizable&&!a.minimized&&!!o.uv&&o.uv.x*a.content.width>a.content.width-js&&(1-o.uv.y)*a.content.height>a.content.height-js;return{panel:a,part:l,content:c,control:u,action:h,handle:f,uv:o.uv?{x:o.uv.x,y:o.uv.y}:null}}clientPointForContent(e,t,i){const s=this.panels.get(e);if(!s)return null;const r=s.content.surface,o=s.content.width,a=s.content.height;let l=t/o,c=1-i/a;const u=(v,x)=>r.contentPoint(v,x);for(let v=0;v<12;v++){const x=u(l,c);if(!x){l=.5+(l-.5)*.8,c=.5+(c-.5)*.8;continue}const p=x.x-t,d=x.y-i;if(Math.hypot(p,d)<.05)break;const _=1e-4,S=u(l+_,c),g=u(l,c+_);if(!S||!g)break;const L=(S.x-x.x)/_,T=(g.x-x.x)/_,E=(S.y-x.y)/_,P=(g.y-x.y)/_,y=L*P-T*E;if(Math.abs(y)<1e-9)break;l-=(P*p-T*d)/y,c-=(-E*p+L*d)/y}const h=u(l,c);if(!h||Math.hypot(h.x-t,h.y-i)>1.5)return null;s.group.updateWorldMatrix(!0,!0);const f=s.body.localToWorld(new Q((l-.5)*(o/this.pxPerUnit),(c-.5)*(a/this.pxPerUnit),0));f.project(this.camera);const m=this.canvas.getBoundingClientRect();return{x:m.left+(f.x+1)/2*m.width,y:m.top+(1-f.y)/2*m.height}}clientPointForHandle(e){const t=this.panels.get(e);if(!t||!t.resizable)return null;t.group.updateWorldMatrix(!0,!0);const i=this.pxPerUnit,s=t.body.localToWorld(new Q((t.content.width/2-js/2)/i,-(t.content.height/2-js/2)/i,0)).project(this.camera),r=this.canvas.getBoundingClientRect();return{x:r.left+(s.x+1)/2*r.width,y:r.top+(1-s.y)/2*r.height}}clientPointForAction(e,t){const i=this.panels.get(e),s=i==null?void 0:i.actionRects().find(l=>l.id===t);if(!i||!s)return null;i.group.updateWorldMatrix(!0,!0);const r=this.pxPerUnit,o=i.bar.localToWorld(new Q((s.x+s.w/2-i.content.width/2)/r,-(s.y+s.h/2-Un/2)/r,0)).project(this.camera),a=this.canvas.getBoundingClientRect();return{x:a.left+(o.x+1)/2*a.width,y:a.top+(1-o.y)/2*a.height}}clientPointForControl(e,t){const i=this.panels.get(e),s=i==null?void 0:i.controlRect(t);if(!i||!s)return null;i.group.updateWorldMatrix(!0,!0);const r=this.pxPerUnit,o=new Q((s.x+s.w/2-i.content.width/2)/r,0,0);o.y=(Un/2-(s.y+s.h/2))/r;const a=i.bar.localToWorld(o).project(this.camera),l=this.canvas.getBoundingClientRect();return{x:l.left+(a.x+1)/2*l.width,y:l.top+(1-a.y)/2*l.height}}clientPointForBar(e){const t=this.panels.get(e);if(!t)return null;t.group.updateWorldMatrix(!0,!0);const i=t.bar.getWorldPosition(new Q).project(this.camera),s=this.canvas.getBoundingClientRect();return{x:s.left+(i.x+1)/2*s.width,y:s.top+(1-i.y)/2*s.height}}send(e,t,i,s={}){var a,l;const r=this.contentAt(e,i.clientX,i.clientY),o={kind:t,x:r?r.x:-1,y:r?r.y:-1,hitScale:r?this.hitScaleAt(e,i.clientX,i.clientY):1,clientX:i.clientX,clientY:i.clientY,deltaX:s.deltaX??0,deltaY:s.deltaY??0,detail:t==="click"?i.detail??0:0,shiftKey:!!i.shiftKey};return((l=(a=e.content).pointer)==null?void 0:l.call(a,o))??null}setCursor(e){e!==this.lastCursor&&(this.lastCursor=e,this.o.onCursor?this.o.onCursor(e):this.canvas.style.cursor=e)}setHover(e,t){this.hovered&&this.hovered!==e&&this.send(this.hovered,"leave",t??{clientX:-1,clientY:-1}),this.hovered=e,e||(this.setCursor(""),this.setLens(null))}accepts(e){return!this.passThrough||!this.o.shouldHandle||this.o.shouldHandle(e.target)}onPointerDown(e){var i;if(e.button!==0||!this.accepts(e))return;if((i=this.menu)!=null&&i.isOpen){const s=this.pickMenu(e.clientX,e.clientY);if(s){e.preventDefault(),e.stopPropagation(),this.suppressClick=!0,this.menuAct(s);return}this.menu.close(),this.invalidate()}this.passThrough||this.canvas.focus({preventScroll:!0});const t=this.pick(e.clientX,e.clientY);if(!t){this.passThrough&&this.setFocus(null);return}this.passThrough&&(e.stopPropagation(),this.swallowClick=!0),this.controls&&(this.controls.enabled=!1),this.setFocus(t.panel.id),this.suppressClick=!1,t.part==="bar"&&(t.control||t.action)?(this.pressedControl={panel:t.panel,control:t.control,action:t.action},this.setCursor("pointer")):t.part==="bar"?(this.startDrag(t.panel),this.setCursor("grabbing")):t.handle?(this.startResize(t.panel),this.setCursor("nwse-resize")):(this.pressed=t.panel,this.send(t.panel,"down",e))}onPointerMove(e){var s;if(this.resizing){this.resizeTo(e);return}if(this.dragging){this.dragTo(e);return}if(this.pressed){this.send(this.pressed,"drag",e);return}if(this.pressedControl)return;if(!this.accepts(e)){this.setHover(null,e),this.setHoverBar(null,null),this.setHoverGrip(null);return}if((s=this.menu)!=null&&s.isOpen){const r=this.pickMenu(e.clientX,e.clientY);if(this.menu.setHover(r),r){this.setHover(null,e),this.setHoverBar(null,null),this.setHoverGrip(null),this.setLens(null),this.setCursor("pointer");return}}const t=this.pick(e.clientX,e.clientY);if(this.setLens(t&&t.part==="body"&&!t.handle?t:null),this.setHoverGrip(t!=null&&t.handle?t.panel:null),this.setHover(t&&t.part==="body"&&!t.handle?t.panel:null,e),this.setHoverBar(t&&t.part==="bar"?t.panel:null,(t==null?void 0:t.control)??null,(t==null?void 0:t.action)??null),!t){this.setCursor("");return}if(t.part==="bar"){this.setCursor(t.control||t.action?"pointer":"grab");return}if(t.handle){this.setCursor("nwse-resize");return}const i=this.send(t.panel,"move",e);i&&this.setCursor(i)}setHoverBar(e,t,i=null){this.hoverBar&&this.hoverBar!==e&&this.hoverBar.setHoverControl(null,null),this.hoverBar=e,e==null||e.setHoverControl(t,i)}setHoverGrip(e){this.hoverGrip&&this.hoverGrip!==e&&this.hoverGrip.setHoverGrip(!1),this.hoverGrip=e,e==null||e.setHoverGrip(!0)}onPointerUp(e){var t,i,s,r;if(this.pressedControl=null,this.resizing){const o=this.resizing;if(this.resizing=null,o.moved){this.suppressClick=!0;const a=o.panel.group.position;(i=(t=this.o).onPanelResized)==null||i.call(t,o.panel.id,{w:o.panel.content.width,h:o.panel.content.height},{x:a.x,y:a.y,z:a.z})}this.setCursor("")}if(this.dragging){this.dragging.moved&&(this.suppressClick=!0);const o=this.dragging.panel;this.dragging=null,this.setCursor(""),(r=(s=this.o).onPanelMoved)==null||r.call(s,o.id,{x:o.group.position.x,y:o.group.position.y,z:o.group.position.z})}this.pressed&&(this.send(this.pressed,"up",e),this.pressed=null),this.controls&&(this.controls.enabled=!0)}onClick(e){var i,s,r,o,a,l;if(!this.accepts(e))return;if(this.passThrough&&this.swallowClick&&(this.swallowClick=!1,e.stopPropagation()),this.suppressClick){this.suppressClick=!1;return}const t=this.pick(e.clientX,e.clientY);t&&this.passThrough&&e.stopPropagation(),t&&t.part==="body"&&this.send(t.panel,"click",e),t&&t.part==="bar"&&(t.control?(s=(i=this.o).onPanelControl)==null||s.call(i,t.panel.id,t.control):t.action?(o=(r=this.o).onPanelAction)==null||o.call(r,t.panel.id,t.action):e.detail>=2&&((l=(a=this.o).onPanelActivate)==null||l.call(a,t.panel.id)))}onWheel(e){if(!this.accepts(e))return;const t=this.pick(e.clientX,e.clientY);!t||t.part!=="body"||(e.preventDefault(),e.stopImmediatePropagation(),this.send(t.panel,"wheel",e,{deltaX:e.deltaX,deltaY:e.deltaY}))}onKey(e){if(this.passThrough){const i=e.target;if(i&&(i.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(i.tagName)))return}if(this.menu){if(e.key==="Escape"&&this.menu.isOpen){this.menu.close(),this.invalidate();return}if(e.metaKey&&e.shiftKey&&/^[=+\-_]$/.test(e.key)){const i=this.menu.panel??this.hovered;if(i){e.preventDefault(),this.stepBend(i,e.key==="="||e.key==="+"?Ua:-Ua);return}}}const t=this.focusedId?this.panels.get(this.focusedId):null;t!=null&&t.content.key&&(t.content.key(e),t.invalidate())}onContextMenu(e){if(!this.menu)return;if(!this.accepts(e)){this.menu.close(),this.invalidate();return}if(this.dragging||this.resizing)return;const t=this.pick(e.clientX,e.clientY);if(!t){this.menu.isOpen&&(this.menu.close(),this.invalidate());return}e.preventDefault(),e.stopPropagation(),this.setFocus(t.panel.id);const i=t.panel.content.width,s=t.panel.content.height,r=t.part==="body"&&t.uv||t.uv?t.uv.x*i:0,o=t.part==="body"&&t.uv?(1-t.uv.y)*s:0;this.menu.open(t.panel,r,o,t.panel.display),this.invalidate()}openDisplayMenu(e,t=8,i=8){const s=this.panels.get(e);!this.menu||!s||(this.menu.open(s,t,i,s.display),this.invalidate())}setMenuColors(e){var t;(t=this.menu)==null||t.setColors(e),this.invalidate()}setBarColors(e){this.barColors={...this.barColors,...e};for(const t of this.panels.values())t.invalidateBar();this.invalidate()}setBarStyle(e){if(this.barStyle!==e){this.barStyle=e;for(const t of this.panels.values())t.invalidateBar();this.invalidate()}}closeDisplayMenu(){var e;(e=this.menu)!=null&&e.isOpen&&(this.menu.close(),this.invalidate())}get displayMenuPanel(){var e;return((e=this.menu)==null?void 0:e.panel)??null}pickMenu(e,t){var s;if(!((s=this.menu)!=null&&s.isOpen))return null;this.setRay(e,t);const i=this.ray.intersectObject(this.menu.mesh,!1)[0];return i!=null&&i.uv?this.menu.rowAtUV(i.uv.x,i.uv.y):null}clientPointForMenuRow(e){var o;if(!((o=this.menu)!=null&&o.isOpen))return null;const{x:t,y:i}=Ur.rowCentre(e);this.menu.mesh.updateWorldMatrix(!0,!1);const s=this.menu.mesh.localToWorld(new Q((t-Ur.width/2)/this.pxPerUnit,(Ur.height/2-i)/this.pxPerUnit,0)).project(this.camera),r=this.canvas.getBoundingClientRect();return{x:r.left+(s.x+1)/2*r.width,y:r.top+(1-s.y)/2*r.height}}menuAct(e){var s;const t=(s=this.menu)==null?void 0:s.panel;if(!t)return;const i=t.display;if(e==="curve-"||e==="curve+"){this.stepBend(t,e==="curve+"?Ua:-Ua);return}this.applyDisplay(t,{[e]:!i[e]})}stepBend(e,t){this.applyDisplay(e,{curvature:Math.max(tT,Math.min(nT,e.display.curvature+t))})}applyDisplay(e,t){var i,s,r;e.setDisplay(t),((i=this.menu)==null?void 0:i.panel)===e&&this.menu.update(e.display),(r=(s=this.o).onPanelDisplay)==null||r.call(s,e.id,e.display),this.invalidate()}setLens(e){const t=e&&e.uv&&e.panel.display.magnify?e.panel:null;this.lensPanel&&this.lensPanel!==t&&(this.lensPanel.content.surface.setLens(null),this.lensPanel.invalidate()),this.lensPanel=t,t&&e.uv&&(t.content.surface.setLens({x:e.uv.x,y:e.uv.y}),t.invalidate())}startResize(e){var c;(c=this.menu)==null||c.close(),e.group.updateWorldMatrix(!0,!0);const t=e.group.getWorldQuaternion(new Ai),i=new Q(1,0,0).applyQuaternion(t),s=new Q(0,1,0).applyQuaternion(t),r=new Q(0,0,1).applyQuaternion(t),o=this.pxPerUnit,a=e.body.localToWorld(new Q(-e.content.width/o/2,e.content.height/o/2,0)),l=new bi().setFromNormalAndCoplanarPoint(r,a);this.resizing={panel:e,tl:a,right:i,up:s,plane:l,moved:!1}}resizeTo(e){const t=this.resizing;this.setRay(e.clientX,e.clientY);const i=new Q;if(!this.ray.ray.intersectPlane(t.plane,i))return;const s=this.pxPerUnit,r=i.sub(t.tl),o=Math.round(r.dot(t.right)*s),a=Math.round(-r.dot(t.up)*s),l=t.panel,c=Math.round(Math.min(l.maxSize.w,Math.max(l.minSize.w,o))),u=Math.round(Math.min(l.maxSize.h,Math.max(l.minSize.h,a)));c===l.content.width&&u===l.content.height||(l.group.position.copy(t.tl).addScaledVector(t.right,c/s/2).addScaledVector(t.up,-u/s/2),l.resize(c,u),t.moved=!0)}startDrag(e){var o;(o=this.menu)==null||o.close(),e.group.updateWorldMatrix(!0,!0);const t=new Q(0,0,1).applyQuaternion(e.group.quaternion),i=new bi().setFromNormalAndCoplanarPoint(t,e.group.position),s=new Q,r=new Q;this.ray.ray.intersectPlane(i,s)&&r.copy(e.group.position).sub(s),this.dragging={panel:e,plane:i,offset:r,moved:!1}}dragTo(e){const t=this.dragging;this.setRay(e.clientX,e.clientY);const i=new Q;this.ray.ray.intersectPlane(t.plane,i)&&(t.panel.group.position.copy(i.add(t.offset)),t.moved=!0,this.invalidate())}dispose(){var e,t,i;(e=this.cancelFly)==null||e.call(this),cancelAnimationFrame(this.raf),this.resizeObserver.disconnect();for(const s of this.disposers)s();for(const s of[...this.panels.values()])this.removePanel(s.id);(t=this.menu)==null||t.dispose(),(i=this.controls)==null||i.dispose();try{this.renderer.forceContextLoss()}catch{}this.renderer.dispose(),this.canvas.remove()}}function aT(n){const e=yl();return e.run(()=>{const t=Re(0),i=Re(0),s=Re(0),r=Re(-1),o=new Map,a=()=>{var _;return((_=n.minCellW)==null?void 0:_.call(n))??210},l=()=>{var _;return((_=n.cellAspect)==null?void 0:_.call(n))??.6},c=()=>Eh({count:n.cells().length,width:t.value,minCellW:a(),cellAspect:l(),scrollY:s.value}),u=()=>tg(c().totalH,i.value);nt([n.cells,n.theme,()=>{var _;return(_=n.showVolume)==null?void 0:_.call(n)},()=>{var _;return(_=n.volumeFraction)==null?void 0:_.call(n)},()=>{var _;return(_=n.slotW)==null?void 0:_.call(n)},()=>{var _;return(_=n.colors)==null?void 0:_.call(n)},a,l],()=>{s.value=Math.min(s.value,u()),n.host.redraw()}),nt([s,r],()=>n.host.redraw());function h(_,S){t.value=_,i.value=S,s.value=Math.min(s.value,u()),n.host.redraw()}function f(_){const S=u();return S<=0?!1:(s.value=Math.max(0,Math.min(S,s.value+_)),!0)}function m(_,S){const g=Vu(c().rects,_,S);return g>=0?n.cells()[g].id:null}function v(_,S){const g=Vu(c().rects,_,S);return r.value=g,g}function x(){r.value=-1}function p(_,{dpr:S,glow:g}){var L,T,E,P;ng(_,{cells:n.cells(),theme:n.theme(),glow:g,showVolume:((L=n.showVolume)==null?void 0:L.call(n))??!0,volumeFraction:((T=n.volumeFraction)==null?void 0:T.call(n))??.22,slotW:((E=n.slotW)==null?void 0:E.call(n))??3,colors:(P=n.colors)==null?void 0:P.call(n),hoveredCell:r.value,scrollY:s.value,minCellW:a(),cellAspect:l(),dpr:S},o)}function d(){o.clear(),e.stop()}return{viewW:t,viewH:i,scrollY:s,hoveredCell:r,layout:c,maxScroll:u,setViewport:h,wheel:f,cellIdAt:m,hover:v,leave:x,paint:p,dispose:d}})}function lT(n){let e=()=>{};const t=n.theme??"phosphor",i=Wm({columnDefs:()=>n.columnDefs,defaultColDef:()=>n.defaultColDef,rowData:()=>n.rowData,pinnedBottomRowData:()=>n.pinnedBottomRowData,rowHeight:()=>n.rowHeight??28,theme:()=>t,emit:n.emit??(()=>{}),host:{redraw:()=>e()}});i.init(),i.setViewport(n.width,n.height,n.width,n.height);const s=new is({mode:"world",paint:(l,c)=>i.paint(l,c)}),r=l=>{const c={cx:l.x,cy:l.y,hitScale:l.hitScale};switch(l.kind){case"move":return i.resizing?null:i.hover(c);case"leave":return i.leave(),null;case"down":return i.pointerDown(c,l.clientX,l.clientY),null;case"drag":return i.globalMove(l.clientX,l.clientY),null;case"up":return i.globalUp(),null;case"click":return i.click(c,{shiftKey:l.shiftKey,detail:l.detail}),null;case"wheel":return i.wheel(l.deltaX,l.deltaY,l.shiftKey),null}},o=l=>{if(i.activeFilter.value){if(l.key==="Escape"){l.preventDefault(),i.clearFilter();return}if(l.key==="Enter"){l.preventDefault(),i.closeFilter();return}if(l.key==="Backspace"){l.preventDefault(),i.setFilterText(i.filterPopupValue.value.slice(0,-1)),e();return}if(l.key.length===1&&!l.ctrlKey&&!l.metaKey){l.preventDefault(),i.setFilterText(i.filterPopupValue.value+l.key),e();return}}i.keyDown(l)},a={model:i,surface:s,width:n.width,height:n.height,attach:l=>{e=l},pointer:r,key:o,resize(l,c){a.width=l,a.height=c,i.setViewport(l,c,l,c),e()},dispose:()=>{i.dispose(),s.dispose()}};return a}function Od(n){let e=()=>{};const t=bl({entries:n.entries,theme:n.theme??"phosphor",showTimestamps:n.showTimestamps,formatTs:n.formatTs,wordWrap:n.wordWrap,maxLines:n.maxLines}),i=Ym({entries:()=>t.entries,theme:()=>t.theme??"phosphor",showTimestamps:()=>t.showTimestamps??!0,formatTs:()=>t.formatTs,wordWrap:()=>t.wordWrap??!0,maxLines:()=>t.maxLines??0,host:{redraw:()=>e()}});i.setViewport(n.width,n.height),i.scrollToBottom();const s=new is({mode:"world",paint:(c,u)=>i.paint(c,u)});let r={x:0,y:0},o=!1;const a=c=>{switch(c.kind){case"move":return i.hover(c.x<0?-1:c.y),null;case"leave":return i.leave(),null;case"down":return r={x:c.clientX,y:c.clientY},o=!1,i.panStart(c.clientX*c.hitScale,c.clientY*c.hitScale),null;case"drag":return Math.hypot(c.clientX-r.x,c.clientY-r.y)>4&&(o=!0),i.panMove(c.clientX*c.hitScale,c.clientY*c.hitScale),null;case"up":return i.panEnd(),null;case"click":return o||i.click(c.x<0?-1:c.y,c.shiftKey),o=!1,null;case"wheel":return i.wheel(c.deltaX,c.deltaY,c.shiftKey),null}},l={model:i,surface:s,width:n.width,height:n.height,attach:c=>{e=c},pointer:a,key:c=>i.keyDown(c),update(c){Object.assign(t,c),e()},resize(c,u){l.width=c,l.height=u,i.setViewport(c,u),e()},dispose:()=>{i.dispose(),s.dispose()}};return l}function Dc(n){let e=()=>{};const t=bl({candles:n.candles,theme:n.theme,slotW:n.slotW,showVolume:n.showVolume,volumeFraction:n.volumeFraction,overlays:n.overlays,markers:n.markers,compact:n.compact,colors:n.colors}),i=Km({candles:()=>t.candles,theme:()=>t.theme??"phosphor",slotW:()=>t.slotW??8,showVolume:()=>t.showVolume??!0,volumeFraction:()=>t.volumeFraction??$m,overlays:()=>t.overlays,markers:()=>t.markers,compact:()=>t.compact??!1,colors:()=>t.colors,host:{redraw:()=>e()}});i.setViewport(n.width,n.height);const s=new is({mode:"world",paint:(a,l)=>i.paint(a,l)}),r=a=>{switch(a.kind){case"move":return i.hoverAt(a.x,a.y),null;case"leave":return i.leave(),null;case"down":return i.panStart(a.clientX*a.hitScale),null;case"drag":return i.panMove(a.clientX*a.hitScale),null;case"up":return i.panEnd(),null;case"wheel":return i.wheel(a.deltaX,a.deltaY,a.shiftKey,a.x),null}},o={model:i,surface:s,width:n.width,height:n.height,attach:a=>{e=a},pointer:r,key:a=>i.keyDown(a),update(a){Object.assign(t,a),e()},resize(a,l){o.width=a,o.height=l,i.setViewport(a,l),e()},dispose:()=>{i.dispose(),s.dispose()}};return o}function cT(n){let e=()=>{};const t=bl({cells:n.cells,theme:n.theme,showVolume:n.showVolume,volumeFraction:n.volumeFraction,slotW:n.slotW,minCellW:n.minCellW,cellAspect:n.cellAspect,colors:n.colors}),i=aT({cells:()=>t.cells,theme:()=>t.theme??"phosphor",showVolume:()=>t.showVolume??!0,volumeFraction:()=>t.volumeFraction??.22,slotW:()=>t.slotW??3,colors:()=>t.colors,minCellW:()=>t.minCellW??210,cellAspect:()=>t.cellAspect??.6,host:{redraw:()=>e()}});i.setViewport(n.width,n.height);const s=new is({mode:"world",paint:(a,l)=>i.paint(a,l)}),r=a=>{var l;switch(a.kind){case"move":return i.hover(a.x,a.y)>=0?"pointer":null;case"leave":return i.leave(),null;case"click":{const c=i.cellIdAt(a.x,a.y);return c&&((l=n.onCellClick)==null||l.call(n,c)),null}case"wheel":return i.wheel(a.deltaY),null;default:return null}},o={model:i,surface:s,width:n.width,height:n.height,attach:a=>{e=a},pointer:r,update(a){Object.assign(t,a),e()},resize(a,l){o.width=a,o.height=l,i.setViewport(a,l),e()},dispose:()=>{i.dispose(),s.dispose()}};return o}function uT(n){let e=()=>{},t={...n};const i=()=>((t.min??-1)+(t.max??1))/2;let s=t.animate===!1?t.value:i(),r=0;const o=new is({mode:"world",paint:(c,{dpr:u,glow:h})=>{ig(c,{dpr:u,theme:t.theme??"none",colors:t.colors,glow:h,shown:s,value:t.value,min:t.min??-1,max:t.max??1,readout:t.readout,stance:t.stance,sub:t.sub,leftLabel:t.leftLabel??"−",rightLabel:t.rightLabel??"+",sideLetters:t.sideLetters??["−","+"],marks:t.marks??[],meter:t.meter??null,caption:t.caption,note:t.note,items:t.items??[],emptyText:t.emptyText})}}),a=()=>{if(cancelAnimationFrame(r),t.animate===!1){s=t.value,e();return}const c=()=>{const u=t.value-s;if(Math.abs(u)<.004){s=t.value,e();return}s+=u*.18,e(),r=requestAnimationFrame(c)};r=requestAnimationFrame(c)},l={surface:o,width:n.width,height:n.height,attach:c=>{e=c,a()},resize(c,u){l.width=c,l.height=u,e()},update(c){const u=c.value!==void 0&&c.value!==t.value;t={...t,...c},u||c.animate!==void 0?a():e()},get shown(){return s},dispose:()=>{cancelAnimationFrame(r),e=()=>{},o.dispose()}};return l}const gs=300,hT=36e5,fT=Date.UTC(2026,9,1,0,0,0);let Lc=20261122;const ka=()=>(Lc=Lc*1664525+1013904223>>>0,Lc/4294967296),Fn=[];let Bd=100;for(let n=0;n<gs;n++){const e=Bd,t=e*(1+(ka()-.48)*.02+Math.sin(n/17)*.002),i=Math.max(e,t)*(1+ka()*.006),s=Math.min(e,t)*(1-ka()*.006);Fn.push({start:fT+n*hT,open:e,high:i,low:s,close:t,volume:800+Math.round(ka()*2200)}),Bd=t}const og=n=>Fn.map((e,t)=>t<n-1?NaN:Fn.slice(t-n+1,t+1).reduce((i,s)=>i+s.close,0)/n),Za=og(20),kd=Fn.map((n,e)=>e<19?NaN:Math.sqrt(Fn.slice(e-19,e+1).reduce((t,i)=>t+(i.close-Za[e])**2,0)/20)),dT=[{kind:"band",upper:Za.map((n,e)=>n+2*kd[e]),lower:Za.map((n,e)=>n-2*kd[e]),middle:Za,color:"#6ee7a7"},{kind:"line",data:og(50),color:"#fbbf24",label:"SMA50"},{kind:"hline",price:Fn[gs-1].close,color:"#60a5fa",label:"last"}],pT=[{timestamp:Fn[gs-40].start,price:Fn[gs-40].low,kind:"entry"},{timestamp:Fn[gs-12].start,price:Fn[gs-12].high,kind:"exit"},{timestamp:Fn[gs-90].start,price:Fn[gs-90].low,kind:"entry",label:"E"}];function mT(n){return Array.from({length:n},(e,t)=>{const i=Fn.slice(t*7,t*7+70),s=t%3===0;return{id:`P${t}`,title:t%5===4?`Will the long question number ${t} resolve before the end of the quarter?`:`AAPL${t}`,badge:t%2?"EQ":"₿",note:`${t%2?"-":"+"}${(t*.37+.2).toFixed(2)}%`,noteColor:t%2?"#e74c3c":"#00bc8c",open:s,candles:i,overlays:s?[{kind:"hline",price:i[20].close,color:"#5b8ff9",dashed:!1,label:"entry"}]:[]}})}const gT={class:"ws3d-bar"},vT=["aria-pressed"],_T={key:0,class:"ws3d-caption",role:"status"},xT={key:1,class:"ws3d-charthint",role:"status"},zd=26,Eo=26,za=.62,Ic=.27,Pr=.17,yT=9e3,MT=di({__name:"Workspace3D",props:{theme:{}},setup(n){const e=n,t=Re(null),i=Re(""),s=Re(!1),r=Re(!1),o={paper:{bars:{bg:"#e6edf6",bgFocused:"#f3f7fc",line:"#b9c7da",lineFocused:"#2f6fd0",text:"#5a6b80",textFocused:"#1d2b3d",title:"#2f6fd0",titleFocused:"#1f56ad",box:"#b9c7da",boxFocused:"#8aa0bd",accent:"#1f9d66",accentText:"#0b2a1a"},menu:{bg:"#f8fafd",border:"#b9c7da",text:"#1d2b3d",muted:"#6b7c92",accent:"#2f6fd0",divider:"#d6dfeb",hover:"rgba(47,111,208,0.10)"},bg:"radial-gradient(ellipse at 50% 30%, #fbfdff 0%, #eaf1fa 55%, #d3e0f1 100%)",dot:"rgba(47,111,208,0.16)",floor:"#2f6fd0",floorAlpha:.55,panel:{curvature:5,scanlines:!1,glow:!1},up:"#16794f",down:"#c0392b",ui:{ink:"#2f6fd0",btnBg:"rgba(255,255,255,0.75)",btnBorder:"#b9c7da",btnInk:"#33465e",btnHoverInk:"#fff",capBg:"rgba(31,86,173,0.92)",capInk:"#fff",hint:"#5a6b80"}},none:{bars:{bg:"#12122a",bgFocused:"#181840",line:"#26324a",lineFocused:"#40a0f0",text:"#6a85a8",textFocused:"#b8d0ea",title:"#40a0f0",titleFocused:"#7cc4ff",box:"#26324a",boxFocused:"#3a5a80",accent:"#00bc8c",accentText:"#e8fff6"},menu:{bg:"#10182a",border:"#2a3a55",text:"#c0d0e0",muted:"#6a7f96",accent:"#40a0f0",divider:"#1e2a3a",hover:"rgba(255,255,255,0.07)"},bg:"radial-gradient(ellipse at 50% 30%, #131c33 0%, #0a1020 60%, #060a14 100%)",dot:"rgba(64,160,240,0.14)",floor:"#40a0f0",floorAlpha:.5,panel:{curvature:8,scanlines:!0,glow:!1},up:"#00bc8c",down:"#e74c3c",ui:{ink:"#40a0f0",btnBg:"rgba(16,24,42,0.78)",btnBorder:"#2a3a55",btnInk:"#a8c4e4",btnHoverInk:"#06101e",capBg:"rgba(64,160,240,0.95)",capInk:"#06101e",hint:"#6a85a8"}},phosphor:{bars:{},menu:{},bg:"radial-gradient(ellipse at 50% 30%, #0e1a22 0%, #070d12 60%, #04080b 100%)",dot:"rgba(110,231,167,0.14)",floor:"#6ee7a7",floorAlpha:.5,panel:{curvature:10,scanlines:!0,glow:!0},up:"#6ee7a7",down:"#f87171",ui:{ink:"#6ee7a7",btnBg:"rgba(8,19,14,0.7)",btnBorder:"#2f6b4c",btnInk:"#9fd9bd",btnHoverInk:"#06150e",capBg:"rgba(110,231,167,0.95)",capInk:"#06150e",hint:"#6fae8f"}},amber:{bars:{bg:"#1a1205",bgFocused:"#271a07",line:"#5e4310",lineFocused:"#ffcc33",text:"#b8883a",textFocused:"#ffd983",title:"#ffcc33",titleFocused:"#ffe08a",box:"#5e4310",boxFocused:"#8a6418",accent:"#ffcc33",accentText:"#2a1c04"},menu:{bg:"#1a1205",border:"#5e4310",text:"#ffd983",muted:"#b8883a",accent:"#ffcc33",divider:"#3a2a0a",hover:"rgba(255,204,51,0.10)"},bg:"radial-gradient(ellipse at 50% 30%, #20160a 0%, #120c04 60%, #0a0702 100%)",dot:"rgba(255,204,51,0.13)",floor:"#ffb62e",floorAlpha:.5,panel:{curvature:10,scanlines:!0,glow:!0},up:"#ffcc33",down:"#d9531e",ui:{ink:"#ffcc33",btnBg:"rgba(26,18,5,0.78)",btnBorder:"#5e4310",btnInk:"#e0b560",btnHoverInk:"#1a1205",capBg:"rgba(255,204,51,0.95)",capInk:"#1a1205",hint:"#b8883a"}}},a=()=>o[e.theme],l=()=>{const j=a();return{"--bg":j.bg,"--dot":j.dot,"--ink":j.ui.ink,"--btn-bg":j.ui.btnBg,"--btn-border":j.ui.btnBorder,"--btn-ink":j.ui.btnInk,"--btn-hover-ink":j.ui.btnHoverInk,"--cap-bg":j.ui.capBg,"--cap-ink":j.ui.capInk,"--hint":j.ui.hint}},c=["BTC-USD","ETH-USD","SOL-USD","AVAX-USD","LINK-USD","DOGE-USD","ADA-USD","XRP-USD"],u=Array.from({length:80},(j,be)=>({id:be+1,product:c[be%c.length],side:be%3===0?"short":"long",pnl:Math.round(Math.sin(be*1.7)*480)/10,size:100+be*37%900})),h=Date.UTC(2026,10,22,14,0,0),f=["info","info","success","warn","debug","info"],m=Array.from({length:60},(j,be)=>({ts:h+be*7e3,level:f[be%f.length],text:`scanner cycle ${be*3} complete — ${be%5} candidates passed the filter`})),v=j=>{const be=new Date(j);return`${String(be.getUTCHours()).padStart(2,"0")}:${String(be.getUTCMinutes()).padStart(2,"0")}:${String(be.getUTCSeconds()).padStart(2,"0")}`},x={trades:{x:0,y:0,w:560,h:320,title:"Open positions"},candle:{x:580,y:0,w:600,h:320,title:"BTC-USD · 1h"},tilt:{x:1200,y:0,w:340,h:320,title:"Net tilt"},wall:{x:0,y:370,w:740,h:320,title:"Charts"},log:{x:760,y:370,w:780,h:320,title:"Monitor log"}},p=1540,d=690+zd;let _=null,S=null,g=null,L=0,T=null,E=null,P=null,y=null;function M(j,be,we){const Ve=new Jn({transparent:!0,depthWrite:!1,side:ii,uniforms:{uColor:{value:new mt(j)},uAlpha:{value:be},uCell:{value:.3},uFar:{value:20},uBack:{value:0}},vertexShader:"varying vec3 vP; void main() { vP = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",fragmentShader:`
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
      }`}),Qe=new Ot(new un(80,80),Ve);return Qe.rotation.x=-Math.PI/2,Qe.position.set(0,we,-10),Qe.renderOrder=-10,Qe.name="floor",Qe}const R=["ADA","XRP","AAPL","MSFT","NVDA","TSLA","BNB","LTC","DOT","ATOM","UNI","AAVE"],I=[],N=new Map;function X(j,be){let we=7919*(j+3),Ve=80+j*37%120;const Qe=()=>(we=we*1664525+1013904223>>>0,we/4294967296),dt=[],at=Date.UTC(2026,10,1);for(let gt=0;gt<be;gt++){const _t=Ve,O=(Math.sin(gt/(7+j%5))*.9+(Qe()-.48)*1.6)*Ve*.012,ie=Math.max(5,_t+O),ce=Math.max(_t,ie)*(1+Qe()*.006),Ce=Math.min(_t,ie)*(1-Qe()*.006);dt.push({start:at+gt*36e5,open:_t,high:ce,low:Ce,close:ie,volume:800+Math.round(Qe()*2200)}),Ve=ie}return dt}const Y=new on,q=new mt,te=new mt;function z(j,be){const we=j.candles.slice(-Eo),Ve=Math.min(...we.map(ie=>ie.low)),Qe=Math.max(...we.map(ie=>ie.high)),dt=Math.max(1e-6,Qe-Ve),at=Math.max(...we.map(ie=>ie.volume)),gt=ie=>.03+(ie-Ve)/dt*(Ic-.04),_t=za/Eo,O=_t*.62;q.set(be.up),te.set(be.down),we.forEach((ie,ce)=>{const Ce=-za/2+(ce+.5)*_t,xe=ie.close>=ie.open,Le=gt(Math.min(ie.open,ie.close)),ke=gt(Math.max(ie.open,ie.close));Y.rotation.set(0,0,0),Y.position.set(Ce,(Le+ke)/2,0),Y.scale.set(O,Math.max(.008,ke-Le),Pr*.55),Y.updateMatrix(),j.bodies.setMatrixAt(ce,Y.matrix),j.bodies.setColorAt(ce,xe?q:te);const it=gt(ie.low),Bt=gt(ie.high);Y.position.set(Ce,(it+Bt)/2,0),Y.scale.set(.0055,Math.max(.006,Bt-it),.0055),Y.updateMatrix(),j.wicks.setMatrixAt(ce,Y.matrix),j.wicks.setColorAt(ce,xe?q:te);const Ut=.012+ie.volume/at*.07;Y.position.set(Ce,.014+Ut/2,Pr*.5),Y.scale.set(O,Ut,Pr*.16),Y.updateMatrix(),j.vols.setMatrixAt(ce,Y.matrix),j.vols.setColorAt(ce,xe?q:te)});for(const ie of[j.bodies,j.wicks,j.vols])ie.instanceMatrix.needsUpdate=!0,ie.instanceColor&&(ie.instanceColor.needsUpdate=!0)}function re(j,be){const we=document.createElement("canvas");we.width=192,we.height=56;const Ve=we.getContext("2d");Ve.font="700 34px ui-monospace, monospace",Ve.textAlign="center",Ve.fillStyle=be?"#1d2b3d":"#d6e8f6",Ve.fillText(j,96,40);const Qe=new ji(we);Qe.colorSpace=ln;const dt=new Rm({map:Qe,transparent:!0,depthWrite:!1,toneMapped:!1}),at=new QS(dt);return at.scale.set(.2,.058,1),at}function B(j,be){const we=new qs;we.name="scape";const Ve=e.theme==="paper",Qe=new Ss(1,1,1),dt=new Ss(za+.07,.016,Pr+.07),at=new Ss(za+.08,Ic+.12,Pr+.08);return J.push(Qe,dt,at),R.forEach((gt,_t)=>{const ie=_t,ce=new qs;{const Z=Math.floor(ie/6),Ue=ie%6;ce.position.set((Ue-2.5)*.9+Z%2*.22,be,-.95-Z*.7),ce.rotation.y=Math.PI}const Ce=[],xe=(Z={})=>{const Ue=new nw({transparent:!0,opacity:0,...Z});return Ce.push(Ue),Ue},Le=_t%4===0,ke=new Ot(dt,xe({color:Ve?"#e4edf8":"#0d1727"}));ke.position.y=.008;const it=new Ot(dt,xe({color:Le?j.up:Ve?"#9db4d2":"#2a3d58"}));it.scale.set(1.04,.5,1.12),it.position.y=.004;const Bt=new xc(Qe,xe(),Eo),Ut=new xc(Qe,xe(),Eo),A=new xc(Qe,xe({opacity:0}),Eo);for(const Z of[Bt,Ut,A])Z.frustumCulled=!1;const $=new Ot(at,new Jr({visible:!1}));$.position.y=(Ic+.12)/2;const ae=re(gt,Ve);ae.position.set(0,.045,Pr/2+.17),Ce.push(ae.material),ae.material.opacity=0,ce.add(ke,it,Bt,Ut,A,$,ae);const ue={ticker:gt,idx:_t,group:ce,hit:$,bodies:Bt,wicks:Ut,vols:A,label:ae,mats:Ce,back:!0,open:Le,candles:X(_t,120)};$.userData.chart=gt,z(ue,j),I.push(ue),we.add(ce),ce.visible=!1}),we}const J=[];function W(){var j;y&&clearInterval(y),y=null;for(const be of I){for(const we of be.mats)(j=we.map)==null||j.dispose(),we.dispose();be.bodies.dispose(),be.wicks.dispose(),be.vols.dispose(),be.hit.material.dispose()}for(const be of J)be.dispose();J.length=0,P==null||P.removeFromParent(),P=null,I.length=0,N.clear();for(const be of de)be.removeFromParent();de.length=0}const de=[],ne=Re(null),me=Re(""),ye=new Lm,_e=new ot;function Ge(j,be){if(!_||!P)return null;const we=_.canvas.getBoundingClientRect();_e.set((j-we.left)/we.width*2-1,-((be-we.top)/we.height)*2+1),ye.setFromCamera(_e,_.camera);const Ve=I.filter(at=>at.group.visible),Qe=ye.intersectObjects(Ve.map(at=>at.hit),!1)[0];if(!Qe)return null;const dt=ye.intersectObjects([..._.panels.values()].filter(at=>at.group.visible).flatMap(at=>at.minimized?[at.bar]:[at.body,at.bar]),!1)[0];return dt&&dt.distance<Qe.distance?null:Ve.find(at=>at.hit===Qe.object)??null}function Ye(j){const be=(j==null?void 0:j.ticker)??null;if(be===ne.value)return;const we=I.find(Qe=>Qe.ticker===ne.value);we&&(we.group.scale.setScalar(1),we.label.scale.set(.2,.058,1)),ne.value=be,me.value=be?`${be}-USD — click to open its chart in the wall`:"",j&&(j.group.scale.setScalar(1.07),j.label.scale.set(.24,.07,1));const Ve=_==null?void 0:_.canvas;Ve&&(Ve.style.cursor=be?"pointer":""),_==null||_.invalidate()}let $e=null;const Se=j=>{(!$e||Math.hypot(j.clientX-$e.x,j.clientY-$e.y)<5)&&Ye(Ge(j.clientX,j.clientY))},D=j=>{$e={x:j.clientX,y:j.clientY}},F=j=>{const be=$e;if($e=null,!be||Math.hypot(j.clientX-be.x,j.clientY-be.y)>5)return;const we=Ge(j.clientX,j.clientY);we&&(Ye(null),oe(we.ticker))};function C(j){j.addEventListener("pointermove",Se),j.addEventListener("pointerdown",D,!0),j.addEventListener("pointerup",F)}function ge(j){j==null||j.removeEventListener("pointermove",Se),j==null||j.removeEventListener("pointerdown",D,!0),j==null||j.removeEventListener("pointerup",F)}function oe(j){if(!_)return;const be=I.find(dt=>dt.ticker===j);if(!be)return;const we=`chart-${j}`;if(_.panels.has(we)){_.expand(we);return}const Ve=a(),Qe=Dc({width:560,height:320,candles:be.candles,theme:e.theme});N.set(we,Qe),_.addPopup({id:we,title:`${j}-USD · 1h`,content:Qe,look:{curvature:Ve.panel.curvature,scanlines:Ve.panel.scanlines,vignette:!1},glow:Ve.panel.glow,resizable:!0},{})}function le(j){if(!_||!j||Pe)return;const be=`wallchart-${j.id}`;if(_.panels.has(be)){_.expand(be);return}const we=a(),Ve=Dc({width:560,height:320,candles:j.candles,overlays:j.overlays,theme:e.theme});_.addPopup({id:be,title:`${j.title} · 1h`,content:Ve,look:{curvature:we.panel.curvature,scanlines:we.panel.scanlines,vignette:!1},glow:we.panel.glow,resizable:!0},{})}function pe(j){for(const be of I){const we=be.candles[be.candles.length-1],Ve=we.close,Qe=(Math.random()-.48)*Ve*.012,dt=Math.max(5,Ve+Qe);be.candles.push({start:we.start+36e5,open:Ve,close:dt,high:Math.max(Ve,dt)*(1+Math.random()*.005),low:Math.min(Ve,dt)*(1-Math.random()*.005),volume:800+Math.round(Math.random()*2200)}),be.candles.length>160&&be.candles.shift(),z(be,j);const at=N.get(`chart-${be.ticker}`);at&&(_!=null&&_.panels.has(`chart-${be.ticker}`)?at.update({candles:be.candles}):N.delete(`chart-${be.ticker}`))}_==null||_.invalidate()}let ve=0,he=null;function w(j,be){const we=Math.cos(be),Ve=Math.sin(be),Qe=dt=>[dt[0]*we+dt[2]*Ve,dt[1],-dt[0]*Ve+dt[2]*we];return{position:Qe(j.position),target:Qe(j.target)}}const b=(j,be,we)=>{const Ve=Math.min(1,Math.max(0,(we-j)/(be-j)));return Ve*Ve*(3-2*Ve)};function U(){var be;if(!E||!T||!P)return;const j=b(.35,.9,Math.abs(E.getAzimuthalAngle()));T.material.uniforms.uBack.value=j;for(const we of I)if(we.back){we.group.visible=j>.01;for(const Ve of we.mats)Ve.opacity=j*(Ve===we.vols.material?.75:1)}j<.5&&ne.value&&((be=I.find(we=>we.ticker===ne.value))!=null&&be.back)&&Ye(null)}const V=()=>k(!1);function ee(j){j.addEventListener("change",U)}let se=null,Pe=!1;const Ee=j=>{se={x:j.clientX,y:j.clientY},Pe=!1},Ie=j=>{se&&Math.hypot(j.clientX-se.x,j.clientY-se.y)>5&&(Pe=!0)};function je(j){j.addEventListener("pointerdown",V,!0),j.addEventListener("wheel",V,{capture:!0,passive:!0}),j.addEventListener("pointerdown",Ee,!0),j.addEventListener("pointermove",Ie,!0)}function Te(j){j==null||j.removeEventListener("pointerdown",V,!0),j==null||j.removeEventListener("wheel",V,!0),j==null||j.removeEventListener("pointerdown",Ee,!0),j==null||j.removeEventListener("pointermove",Ie,!0)}async function Ne(j=!1){if(!_||r.value)return;j||tt(),_.expandedId&&await _.unexpand(void 0,{ms:500});const be=he=_.getCameraPose(),we=++ve;r.value=!0;const Ve=performance.now();await new Promise(Qe=>{const dt=at=>{if(ve!==we||!_){Qe();return}const gt=Math.min(1,(at-Ve)/yT),_t=gt<.5?2*gt*gt:1-Math.pow(-2*gt+2,2)/2;_.setCameraPose(w(be,_t*Math.PI*2)),gt<1?requestAnimationFrame(dt):Qe()};requestAnimationFrame(dt)}),ve===we&&_&&(_.setCameraPose(be),r.value=!1,U())}function k(j){r.value&&(ve++,r.value=!1,j&&he&&_&&_.flyTo(he,700))}function G(){r.value?k(!0):Ne()}function K(j){const be=t.value,we=a(),Ve=e.theme;_=new oT({container:be,transparent:!0,controls:(xe,Le)=>{const ke=new HE(xe,Le);return ke.enableDamping=!0,ke.minDistance=.4,ke.maxDistance=16,ke.zoomSpeed=.9,E=ke,ee(ke),ke},cameraPosition:[0,0,6],displayMenu:{colors:we.menu},barStyle:"cockpit",barColors:we.bars,onCursor:xe=>{const Le=_==null?void 0:_.canvas;Le&&(Le.style.cursor=ne.value?"pointer":xe)},onPanelActivate:xe=>{const Le=_.facingPose(xe,{margin:.04});Le&&_.flyTo(Le,650)},onPanelControl:(xe,Le)=>{const ke=_.panels.get(xe);if(Le==="info"){qe(xe);return}if(Le==="minimize"){_.setPanelMinimized(xe,!ke.minimized);return}if(Le==="close"){_.closePanel(xe);return}_.toggleExpand(xe)}});const Qe={curvature:we.panel.curvature,scanlines:we.panel.scanlines,vignette:!1},dt=we.panel.glow,at=_.pxPerUnit,gt=xe=>{const Le=x[xe];return[(Le.x+Le.w/2-p/2)/at,-(Le.y+zd+Le.h/2-d/2)/at,0]},_t=(xe,Le,ke={})=>_.addPanel({id:xe,title:x[xe].title,content:Le,position:gt(xe),look:Qe,glow:dt,controls:["info","minimize","maximize"],resizable:!0,...ke});_t("trades",lT({width:x.trades.w,height:x.trades.h,theme:Ve,rowData:u,columnDefs:[{field:"id",headerName:"ID",width:60,sortable:!0},{field:"product",headerName:"Product",width:130,sortable:!0,filter:!0},{field:"side",headerName:"Side",width:90,sortable:!0},{field:"pnl",headerName:"P&L %",width:110,sortable:!0,cellStyle:xe=>({color:xe.value>=0?we.up:we.down})},{field:"size",headerName:"Size",width:100,sortable:!0}],rowHeight:24})),_t("candle",Dc({width:x.candle.w,height:x.candle.h,candles:Fn,overlays:dT,markers:pT,theme:Ve})),g=uT({width:x.tilt.w,height:x.tilt.h,theme:Ve,value:.62,min:-1,max:1,stance:"net long",sub:"5 long · 3 short · 9 flat",leftLabel:"SHORT",rightLabel:"LONG",sideLetters:["S","L"],caption:"tilt of the book",note:"a gauge, in the same scene",items:[{label:"BTC",side:"right",value:"+2.1%",tone:"up"},{label:"ETH",side:"right",value:"+0.8%",tone:"up"},{label:"XRP",side:"left",value:"−1.4%",tone:"down"}]}),_t("tilt",g);const O=mT(9);_t("wall",cT({width:x.wall.w,height:x.wall.h,cells:O,theme:Ve,onCellClick:xe=>le(O.find(Le=>Le.id===xe))})),_t("log",Od({width:x.log.w,height:x.log.h,entries:m,theme:Ve,formatTs:v})),T=M(we.floor,we.floorAlpha,-358/at-.12),_.scene.add(T),je(be);const ie=new ow(16777215,e.theme==="paper"?1.5:1.15),ce=new rw(16777215,e.theme==="paper"?1.6:1.9);ce.position.set(-1.4,3,2.2),de.push(ie,ce),_.scene.add(ie,ce),P=B(we,-358/at-.12),_.scene.add(P),C(be),y=setInterval(()=>pe(we),2600);const Ce=j??H();Ce&&_.setCameraPose(Ce),S=setInterval(()=>{const xe=Math.round(Math.sin(Date.now()/4e3)*90)/100;g==null||g.update({value:xe,stance:xe>=0?"net long":"net short"})},2500),window.__ws3d={stage:_,overview:Ae,recenter:fe,tour:ze,stopTour:tt,openAbout:qe,toggleRotate:G,spin:Ne,poseAt:w,rotating:()=>r.value,get orbit(){return E},openChart:oe,charts:()=>I,hovered:()=>ne.value,chartAt:(xe,Le)=>{var ke;return((ke=Ge(xe,Le))==null?void 0:ke.ticker)??null},get scape(){return P},get floor(){return T},theme:()=>e.theme,layout:x,setCaption:xe=>{i.value=xe},setTilt:xe=>{S&&clearInterval(S),S=null,g==null||g.update({value:xe,stance:xe>=0?"net long":"net short"})}}}function De(){S&&clearInterval(S),S=null,T&&(T.geometry.dispose(),T.material.dispose()),T=null,W(),ve++,r.value=!1,E=null,Te(t.value),ge(t.value),ne.value=null,me.value="",_==null||_.dispose(),_=null,g=null}const Be={trades:["A sortable, filterable canvas grid.","Click a header to sort; the funnel opens a filter you type into — there is no DOM input in 3D.","Rows are real data: select, copy as TSV, double-click to open."],candle:["A three.js candlestick chart.","Wheel zooms the series, drag pans, hover shows the crosshair and the OHLCV strip.","Overlays (Bollinger band, SMA50), a live price line and trade markers."],tilt:["A bipolar gauge.","The needle eases to each new reading; the figure and stance follow it."],wall:["A wall of mini charts drawn into ONE surface.","Hover rings a card, a click reports it, the wheel scrolls the wall.","Open positions are framed, with their P&L and entry line."],log:["A scrolling console.","Follows the tail until you scroll up; select and copy lines."]};function qe(j){if(!_)return;const be=`about-${j}`;if(_.panels.has(be)){_.expand(be);return}const we=a(),Ve=Be[j].map(dt=>({text:dt,level:"info"})),Qe=Od({width:520,height:220,entries:Ve,theme:e.theme,showTimestamps:!1});Qe.model.setScroll(0),_.addPopup({id:be,title:`About — ${x[j].title}`,content:Qe,look:{curvature:we.panel.curvature,scanlines:we.panel.scanlines,vignette:!1},glow:we.panel.glow,resizable:!0},{near:j})}function H(){const j=_==null?void 0:_.framePose(void 0,{margin:.12});if(!j)return null;const be=.17;return{position:[j.position[0],j.position[1]-be,j.position[2]],target:[j.target[0],j.target[1]-be,j.target[2]]}}function Ae(){k(!1);const j=H();j&&_.flyTo(j,800)}function fe(){k(!1),_!=null&&_.expandedId?_.unexpand():Ae()}const Me=j=>new Promise(be=>setTimeout(be,j));let Fe=null;async function ze(){if(s.value){tt();return}k(!1),s.value=!0;const j=++L,be=()=>L===j&&!!_,we=[{text:"Zoom out — the whole workspace in one view",run:()=>Ae(),hold:1500},{text:"Fly in — □ expands a panel until it fills the view",run:()=>_.expand("trades",{ms:900}),hold:1500},{text:"Fly out — □ again restores the view you had",run:()=>_.unexpand(void 0,{ms:900}),hold:1300},{text:"Fly in on the chart …",run:()=>_.expand("candle",{ms:900}),hold:1400},{text:"… and out again",run:()=>_.unexpand(void 0,{ms:900}),hold:1100},{text:"ⓘ opens a pop-up in the wall — the camera flies to it",run:()=>{Fe="about-wall",qe("wall")},hold:2300},{text:"Close it — and the camera flies back",run:async()=>{await _.closePanel("about-wall",{ms:900}),Fe=null},hold:1200},{text:"Rotate — a full 360° spin: the 3D charts behind the wall come into view",run:()=>Ne(!0),hold:400},{text:"Back out to the overview",run:()=>Ae(),hold:1500}];for(const Ve of we){if(!be())break;i.value=Ve.text,await Ve.run(),await Me(Ve.hold)}L===j&&(i.value="",s.value=!1)}function tt(){L++,s.value=!1,i.value="",k(!1),Fe&&(_!=null&&_.panels.has(Fe))&&_.closePanel(Fe,{ms:0}),Fe=null,_==null||_.flyTo(_.getCameraPose(),0),_!=null&&_.expandedId&&_.unexpand(void 0,{ms:600})}return nt(()=>e.theme,()=>{if(!_)return;const j=_.getCameraPose();tt(),De(),K(j)}),Cn(()=>{K(null)}),th(()=>{L++,De(),delete window.__ws3d}),(j,be)=>(st(),Mt("div",{class:Kt(["ws3d",`t-${n.theme}`]),style:Hn(l()),"data-testid":"ws3d"},[Oe("div",{ref_key:"host",ref:t,class:"ws3d-stage"},null,512),Oe("div",gT,[be[0]||(be[0]=Oe("span",{class:"ws3d-title"},"3D workspace",-1)),Oe("button",{class:"ws3d-btn",title:"Zoom the whole workspace out until every panel is in frame",onClick:Ae},"Overview"),Oe("button",{class:"ws3d-btn",title:"Fly back to the start",onClick:fe},"Recenter"),Oe("button",{class:Kt(["ws3d-btn",{on:r.value}]),"aria-pressed":r.value,title:"Spin the camera a full 360° around the wall — see the charts behind it (a drag or the wheel takes the camera back; click again to stop)",onClick:G},cn(r.value?"■ Spin":"⟳ Rotate"),11,vT),Oe("button",{class:Kt(["ws3d-btn",{on:s.value}]),title:"Play a tour: zoom out, fly in on a panel and out again, a pop-up joining the wall, a sweep around it",onClick:ze},cn(s.value?"■ Stop":"▶ Tour"),3)]),i.value?(st(),Mt("div",_T,cn(i.value),1)):me.value?(st(),Mt("div",xT,cn(me.value),1)):nn("",!0),be[1]||(be[1]=Oe("div",{class:"ws3d-hint"},[pn("scroll to "),Oe("b",null,"zoom"),pn(" · drag to "),Oe("b",null,"orbit"),pn(" · "),Oe("b",null,"⟳"),pn(" spins 360° round the wall · "),Oe("b",null,"□"),pn(" expands a panel (and flies back) · "),Oe("b",null,"ⓘ"),pn(" opens a pop-up beside it · double-click a title bar to face it · right-click a panel for its display menu · the look follows the Theme menu")],-1))],6))}}),bT=pi(MT,[["__scopeId","data-v-958e62ee"]]),ST={class:"demo-bar"},wT={class:"demo-tabs"},ET={key:1,class:"demo-btns"},TT={key:2},AT={key:3},CT={key:4},RT={class:"demo-btns"},PT=["value"],DT={class:"tab-content"},LT={class:"tab-content"},IT={class:"tab-content"},UT={class:"tab-content"},FT={class:"tab-content"},NT={class:"tab-content"},OT={key:0,class:"stage-tab"},BT=720,kT=di({__name:"App",setup(n){const e=Re((()=>{const k=new URLSearchParams(location.search).get("tab");return["grid","workspace","stage3d","log","candle","wall","terminal","gauge"].includes(k??"")?k:"stage3d"})()),t=Re(e.value==="stage3d"?"paper":"none"),i=ct(()=>t.value!=="paper"),s=Re(null),r=()=>{s.value&&s.value.value!==t.value&&(s.value.value=t.value)};Cn(()=>{r(),window.addEventListener("pageshow",r)}),Wn(()=>window.removeEventListener("pageshow",r));const o=["momentum_breakout_daily","ema_adx_daily","hh_hl_trend_follow_daily","keltner_breakout_daily","donchian_breakout_daily","hma_trend_daily","adx_psar_daily","bull_flag_breakout_long_stock_daily"],a=["BTC-USD","ETH-USD","SOL-USD","AAPL","NVDA","MSFT","TSLA","AMZN","META","GOOGL"],l=["coinbase","coinbase","coinbase","alpaca","alpaca","alpaca","alpaca","alpaca","alpaca","alpaca"];function c(k,G){return+(Math.random()*(G-k)+k).toFixed(4)}function u(k){return k[Math.floor(Math.random()*k.length)]}function h(k){return k.toISOString().replace("T"," ").slice(0,19)}const f=Date.now(),m=["trending","ranging","volatile"],v=["NY","London","Tokyo","AH"],x=Array.from({length:240},(k,G)=>{const K=G%a.length,De=a[K],Be=l[K],qe=u(o),H=f-Math.floor(Math.random()*30*24*36e5),Ae=Math.random()<.15,fe=c(10,3e3),Me=c(-8,22),Fe=+(Me-.12).toFixed(4),ze=+(fe*c(.2,2)).toFixed(2),tt=Ae?null:H+Math.floor(Math.random()*15*24*36e5);return{timestamp:h(new Date(H)),entry_timestamp:h(new Date(H)),exit_timestamp:tt?h(new Date(tt)):"",product:De,strategy:qe,exchange:Be,status:Ae?"open":"closed",entry_price:fe.toFixed(4),exit_price:Ae?"":c(fe*.92,fe*1.25).toFixed(4),pnl_pct:Me.toFixed(4),net_pnl_pct:Fe.toFixed(4),size_base:c(.001,2).toFixed(6),notional:ze.toFixed(2),reason:Ae?"":u(["tp_hit","sl_hit","timeout","manual"]),take_profit_pct:c(10,25).toFixed(2),rsi_at_entry:c(20,80).toFixed(1),slippage_pct:(Math.random()*.08).toFixed(3),drawdown_pct:(-Math.random()*5).toFixed(2),mae_pct:(-Math.random()*3).toFixed(2),mfe_pct:(Math.random()*8).toFixed(2),hold_days:Math.floor(Math.random()*14+1),vol_score:(Math.random()*10).toFixed(1),regime:u(m),session:u(v)}}),p=k=>G=>G.value!==""&&G.value!=null&&!isNaN(Number(G.value))?Number(G.value).toFixed(k):"",d=k=>k.value!==""&&k.value!=null&&!isNaN(Number(k.value))?Number(k.value).toFixed(2)+"%":"—",_={textAlign:"right"};function S(k){var H,Ae;const G=(H=k.data)==null?void 0:H.entry_timestamp,K=(Ae=k.data)==null?void 0:Ae.exit_timestamp;if(!G||!K)return"—";const De=new Date(K).getTime()-new Date(G).getTime();if(De<0)return"—";const Be=Math.floor(De/36e5),qe=Math.floor(De%36e5/6e4);return Be>0?`${Be}h ${qe}m`:`${qe}m`}const g=[{headerName:"Entry Time",width:148,sort:"desc",valueGetter:k=>k.data.entry_timestamp||k.data.timestamp||""},{headerName:"Exit Time",width:148,valueGetter:k=>k.data.exit_timestamp||""},{headerName:"Duration",width:80,valueFormatter:S,cellStyle:{..._,color:"#7a90a8"}},{headerName:"Status",width:72,filter:!0,valueGetter:k=>k.data.status??"closed",cellStyle:k=>({color:k.value==="open"?"#00bc8c":"#e74c3c"}),aggFunc:"count",aggValueFormatter:k=>`${k} rows`},{field:"product",width:105,filter:!0},{field:"exchange",width:82,filter:!0},{field:"strategy",width:220,filter:!0},{field:"entry_price",width:100,headerName:"Entry",valueFormatter:p(4),cellStyle:_},{field:"exit_price",width:100,headerName:"Exit",valueFormatter:p(4),cellStyle:_},{field:"size_base",width:88,headerName:"Size",valueFormatter:p(4),cellStyle:_},{field:"notional",width:88,headerName:"Notional",valueFormatter:p(2),cellStyle:_,aggFunc:"sum",aggValueFormatter:k=>Number(k).toFixed(2)},{field:"pnl_pct",width:80,headerName:"PnL %",valueFormatter:d,cellStyle:k=>({..._,color:Number(k.value)>=0?"#00bc8c":"#e74c3c"}),aggFunc:"avg",aggValueFormatter:k=>`${Number(k).toFixed(2)}%`},{field:"net_pnl_pct",width:88,headerName:"Net PnL %",valueFormatter:d,cellStyle:k=>({..._,color:Number(k.value)>=0?"#00bc8c":"#e74c3c"}),aggFunc:"avg",aggValueFormatter:k=>`${Number(k).toFixed(2)}%`},{field:"take_profit_pct",width:72,headerName:"TP %",valueFormatter:d,cellStyle:_},{field:"rsi_at_entry",width:68,headerName:"RSI",valueFormatter:p(1),cellStyle:k=>({..._,color:Number(k.value)>65?"#e74c3c":Number(k.value)<35?"#00bc8c":"#7a90a8"}),aggFunc:"avg",aggValueFormatter:k=>Number(k).toFixed(1)},{field:"reason",width:88,filter:!0},{headerName:"Slippage %",width:72,field:"slippage_pct",cellStyle:_},{headerName:"Commission",width:88,valueGetter:k=>(Number(k.data.notional)*5e-4).toFixed(4),cellStyle:_,aggFunc:"sum",aggValueFormatter:k=>Number(k).toFixed(4)},{headerName:"Drawdown %",width:84,field:"drawdown_pct",cellStyle:{..._,color:"#e74c3c"},aggFunc:"min",aggValueFormatter:k=>`${Number(k).toFixed(2)}%`},{headerName:"MAE %",width:72,field:"mae_pct",cellStyle:{..._,color:"#e74c3c"},aggFunc:"min",aggValueFormatter:k=>`${Number(k).toFixed(2)}%`},{headerName:"MFE %",width:72,field:"mfe_pct",cellStyle:{..._,color:"#00bc8c"},aggFunc:"max",aggValueFormatter:k=>`${Number(k).toFixed(2)}%`},{headerName:"Hold Days",width:76,field:"hold_days",cellStyle:_,aggFunc:"avg",aggValueFormatter:k=>Number(k).toFixed(1)},{headerName:"Vol Score",width:76,field:"vol_score",cellStyle:_},{headerName:"Regime",width:82,field:"regime",filter:!0},{headerName:"Session",width:76,field:"session",filter:!0}],L={resizable:!0,sortable:!0},T=Re(null),E=Re(25),P=Re(!0),y=Re(!0),M=Re(!1),R=Re(!1),I=Re(-1),N=Re([{label:"QQQ",side:"left",value:"+1.4%",tone:"up"},{label:"IWM",side:"left",value:"−0.3%",tone:"down"},{label:"TLT",side:"right",value:"+0.8%",tone:"up"}]),X=ct(()=>I.value>0?"net long":I.value<0?"net short":"flat"),Y=ct(()=>I.value<=-2?"CRASH-POSITIONED — the short tilt is the insurance paying out.":I.value<0?"tilting short — a downtrend is developing.":I.value===0?"balanced — no clear trend.":"calm tape — riding the up-trends; would flip short as a selloff develops."),q=Re(.31),te=ct(()=>{const k=q.value;return{label:"margin guard",hint:"liquidation headroom · reserve +$200.00",value:k,min:0,max:.6,valueText:k.toFixed(2),tone:k<.15?"down":k<.25?"warn":"up",thresholds:[{value:.25,label:"top-up",color:"neutral"},{value:.15,label:"de-risk",color:"left"},{value:.05,label:"halt",color:"left"}]}});function z(){let k=I.value;for(;k===I.value;)k=Math.floor(Math.random()*9)-4;I.value=k,q.value=+(.03+Math.random()*.5).toFixed(2)}const re=Re(typeof window<"u"?window.innerWidth:1200),B=ct(()=>re.value<BT);function J(){re.value=window.innerWidth}Cn(()=>window.addEventListener("resize",J)),Wn(()=>window.removeEventListener("resize",J)),nt(B,k=>{k&&e.value==="workspace"&&(e.value="grid")},{immediate:!0});const W=Re(!1),de=Re(""),ne=Re("all"),me=Re(0),ye=Re(!0),_e=Re(!1),Ge=Re(!1);nt(e,k=>{k==="grid"&&me.value++});function Ye(k){T.value=k.api,window.__cathodeGridApi=k.api,k.api.setGridOption("rowData",x),ne.value!=="all"&&Se(ne.value)}function $e(k){var K;const G=k.target.value;de.value=G,(K=T.value)==null||K.setGridOption("quickFilterText",G)}function Se(k){var G,K,De;ne.value=k,k==="all"?(G=T.value)==null||G.setFilterModel(null):(K=T.value)==null||K.setFilterModel({status:{type:"equals",filter:k}}),(De=T.value)==null||De.onFilterChanged()}const D={trades:"Trades",chart:"Chart",log:"Log",terminal:"Terminal"};function F(k,G){const De=Math.round(k*.62)-12,Be=De+12*2,qe=k-Be-12,H=Math.round(G*.62),Ae=H+12*2,fe=G-Ae-12;return{trades:{x:12,y:12,w:De,h:H,visible:!0,minimized:!1,maximized:!1,zIndex:1},chart:{x:Be,y:12,w:qe,h:H,visible:!0,minimized:!1,maximized:!1,zIndex:2},log:{x:12,y:Ae,w:De,h:fe,visible:!0,minimized:!1,maximized:!1,zIndex:3},terminal:{x:Be,y:Ae,w:qe,h:fe,visible:!0,minimized:!1,maximized:!1,zIndex:4}}}const C=F(window.innerWidth,window.innerHeight-88),ge=[{level:"info",text:"▲  XLM     momentum breakout     ENTRY  size 2,134.55  notional $3,140"},{level:"success",text:"✓  HIGH    ema adx               EXIT   +2.76%   pnl +$86.75"},{level:"error",text:"✕  ZEC     hh hl trend follow    EXIT   -4.00%   pnl -$120.00"},{level:"info",text:"▲  SOL     keltner breakout      ENTRY  size 1,090     notional $4,580"},{level:"success",text:"✓  AVAX    donchian breakout     EXIT   +1.12%   pnl +$23.40"},{level:"debug",text:"··  scanner pass — 142 products evaluated, 3 entries fired, 11 in cooldown"},{level:"warn",text:"⚠  rate-limit cooldown 8s on coinbase market_trades — backing off, retry in 8s"},{level:"info",text:"▲  ADA     atr trend             ENTRY  size 4,209.18  notional $2,740"},{level:"success",text:"✓  ETH     macd cross daily      EXIT   +0.83%   pnl +$41.90"},{level:"debug",text:"··  heartbeat: 23 agents alive, 4 with open positions, 0 stalled"},{level:"info",text:"▲  HBAR    rsi oversold bounce   ENTRY  size 18,420   notional $1,985"},{level:"warn",text:"⚠  spread guard: skipping FOO-USD — bid/ask 0.81% > 0.50% threshold"},{level:"success",text:"✓  PENGU   profit floor flat     EXIT   +2.53%   pnl +$248.90"},{level:"debug",text:"··  regime classified FLAT (btc 0.6%, hysteresis sticky 6/8 windows)"},{level:"info",text:"▲  LINK    bb squeeze            ENTRY  size 287       notional $4,210"},{level:"error",text:"✕  L3      macd cross daily      EXIT   -13.44%  pnl -$1,830  flagged for watchlist"},{level:"success",text:"✓  KO      bull flag breakout    EXIT   +1.94%   pnl +$189.55"},{level:"info",text:"▲  TROLL   trend tf basic        ENTRY  size 16,750   notional $750"},{level:"debug",text:'··  spec reload: macd_cross_daily — scan_whitelist now ["ETH-USD","SOL-USD"] (was wide)'},{level:"success",text:"✓  TROLL   trend tf basic        EXIT   +3.15%   pnl +$23.70   PROFIT_FLOOR_FLAT"}];(()=>{const k=[],G=Date.now()-45e5;for(let K=0;K<140;K++){const De=ge[K%ge.length];k.push({ts:G+K*32e3,text:De.text,level:De.level})}return k})();const oe=[{level:"info",text:"Scanner cycle complete — 0 candidates passed filter"},{level:"info",text:"Heartbeat OK · agents 35/35 healthy · uptime 4h 12m"},{level:"success",text:"BB_BREAKOUT entry filled · KO-USDC @ 79.68 · size 122.63 · notional $9,771.15"},{level:"warn",text:"API rate limit warning — 87/100 calls in last 60s window, backing off"},{level:"error",text:"Loop error: code: 429, message: too many requests"},{level:"debug",text:"macd.bullish=true adx.trending=true adx.bullish=true trend.up=true → MACD_TREND eligible"},{level:"info",text:"Regime classified FLAT (btc 0.6%, hysteresis sticky)"},{level:"success",text:"PROFIT_FLOOR_FLAT exit · PENGU-USDC · entry 0.009869 → 0.010183 · +2.53%"},{level:"warn",text:"Position drift: ZEC-USDC underwater 12h · holding for signal exit"},{level:"info",text:'Spec reload: macd_cross_daily — scan_whitelist now ["ETH-USD","SOL-USD"] (was wide)'},{level:"error",text:"L3-USDC × macd_cross_daily SL hit at -13.44% in 4h — flagging for watchlist"},{level:"debug",text:"Wrapping a deliberately long single-line entry to exercise word-wrap behaviour. The component should split this across multiple visual lines without breaking the surrounding theme, and continuation lines should align under the text column rather than the timestamp prefix. This is also a soft-test of monospace measurement under different canvas widths."}],le=Re([]),pe=[{level:"info",text:"commands:"},{level:"success",text:"  help                 — this list"},{level:"success",text:"  echo <text>          — print text back"},{level:"success",text:"  time                 — ISO-8601 timestamp"},{level:"success",text:"  date                 — human-readable date"},{level:"success",text:"  whoami               — current user (faked)"},{level:"success",text:"  pwd                  — current directory (faked)"},{level:"success",text:"  uname                — fake system info"},{level:"success",text:"  ls                   — fake file listing"},{level:"success",text:"  cat <name>           — fake file contents"},{level:"success",text:"  ping <host>          — simulated latency"},{level:"success",text:"  colors               — show every log-level colour"},{level:"success",text:"  cowsay <text>        — ASCII cow"},{level:"success",text:"  joke                 — deterministic groaner"},{level:"success",text:"  motd                 — message of the day"},{level:"success",text:"  fail                 — emit a fake error"},{level:"success",text:"  clear                — wipe scrollback"}],ve=Re([{level:"info",text:"CathodeTerminal demo"},...pe]),he=Re(!1),w={help:()=>pe,echo:k=>({level:"info",text:k||""}),time:()=>({level:"success",text:new Date().toISOString()}),date:()=>({level:"success",text:new Date().toString().replace(/\(.*\)$/,"").trim()}),whoami:()=>({level:"success",text:"cathode-operator"}),pwd:()=>({level:"success",text:"/home/cathode/projects/demo"}),uname:()=>[{level:"success",text:"Cathode 1.0.0 (canvas-1280x720)"},{level:"debug",text:"kernel: vue3-three.js / shader: barrel-r2 / tube: phosphor-emerald"}],ls:()=>[{level:"info",text:"README.md      ROADMAP.md      package.json"},{level:"info",text:"src/           demo/           tests/"},{level:"info",text:"dist/          node_modules/   playwright.config.ts"}],cat:k=>{const G=k.trim();return G?G==="README.md"?[{level:"info",text:"# @stratchai/cathode"},{level:"info",text:""},{level:"info",text:"CRT-styled Vue 3 component library for financial UIs."},{level:"info",text:"Barrel-distorted canvas controls — terminals from a trading floor."}]:G==="package.json"?[{level:"info",text:"{"},{level:"info",text:'  "name": "@stratchai/cathode",'},{level:"info",text:'  "version": "0.1.0",'},{level:"info",text:'  "type": "module"'},{level:"info",text:"}"}]:{level:"error",text:`cat: ${G}: no such file (try README.md or package.json)`}:{level:"error",text:"usage: cat <file>"}},ping:k=>{const G=k.trim()||"localhost",K=[{level:"info",text:`PING ${G}: 56 data bytes`}];for(let De=0;De<4;De++){const Be=(12+Math.random()*18).toFixed(1);K.push({level:"success",text:`64 bytes from ${G}: icmp_seq=${De} ttl=64 time=${Be} ms`})}return K},colors:()=>[{level:"info",text:"level: info    — neutral output"},{level:"success",text:"level: success — happy path"},{level:"warn",text:"level: warn    — heads-up"},{level:"error",text:"level: error   — something broke"},{level:"debug",text:"level: debug   — diagnostic chatter"}],cowsay:k=>{const G=k.trim()||"moo",K="─".repeat(Math.max(2,G.length+2));return[{level:"info",text:` ╭${K}╮`},{level:"info",text:` │ ${G} │`},{level:"info",text:` ╰${K}╯`},{level:"info",text:"         \\   ^__^"},{level:"info",text:"          \\  (oo)\\_______"},{level:"info",text:"             (__)\\       )\\/\\"},{level:"info",text:"                 ||----w |"},{level:"info",text:"                 ||     ||"}]},joke:()=>{const k=["There are 10 kinds of people: those who get binary and those who don't.","Why did the programmer quit his job? Because he didn't get arrays.",'A SQL query walks into a bar, walks up to two tables and asks: "may I JOIN you?"',"I would tell you a UDP joke, but you might not get it.","Why do Java developers wear glasses? Because they don't C#."];return{level:"info",text:k[Math.floor(Math.random()*k.length)]}},motd:()=>[{level:"success",text:"═══ Cathode CRT — message of the day ═══"},{level:"info",text:"Phosphor temperature nominal. Scanlines steady. Glow within tolerance."},{level:"debug",text:"last boot: just now · uptime: a few moments · load: 0.42"}],fail:()=>({level:"error",text:"simulated failure: nothing actually went wrong"})};function b(k){ve.value=[...ve.value,{level:"info",text:`→ ${k}`}];const G=k.trim();if(!G)return;if(G==="clear"){ve.value=[];return}const K=G.indexOf(" "),De=K===-1?G:G.slice(0,K),Be=K===-1?"":G.slice(K+1),qe=w[De];let H;qe?H=qe(Be):H={level:"warn",text:`unknown command: ${De} — type 'help' for the demo vocabulary`},he.value=!0,setTimeout(()=>{if(H!==null){const Ae=Array.isArray(H)?H:[H];ve.value=[...ve.value,...Ae]}he.value=!1},180)}const V=["BTC","ETH","SOL","ARB","UNI","DASH","ZEC","AVAX","DOGE","LINK","TAO","NEAR","SPY","QQQ","NVDA","TSLA"].map((k,G)=>{const K=ee(90+G*7%60),De=(K[K.length-1].close/K[0].close-1)*100;return{id:k,title:k,badge:G>=12?"EQ":"₿",note:`${De>=0?"+":""}${De.toFixed(1)}%`,noteColor:De>=0?"#00bc8c":"#e74c3c",open:G%5===0,candles:K}});function ee(k){const G=[];let K=6e4;const De=Date.now()-k*36e5;for(let Be=0;Be<k;Be++){const qe=(Math.random()-.495)*K*.012,H=K,Ae=Math.max(1,K+qe),fe=Math.max(H,Ae)*(1+Math.random()*.005),Me=Math.min(H,Ae)*(1-Math.random()*.005),Fe=Math.round(20+Math.random()*80);G.push({start:De+Be*36e5,open:H,close:Ae,high:fe,low:Me,volume:Fe}),K=Ae}return G}const se=Re(ee(300));function Pe(k,G){const K=new Array(k.length).fill(NaN);let De=0;for(let Be=0;Be<k.length;Be++)De+=k[Be],Be>=G&&(De-=k[Be-G]),Be+1>=G&&(K[Be]=De/G);return K}function Ee(k,G){const K=new Array(k.length).fill(NaN);if(!k.length)return K;const De=2/(G+1);let Be=k[0];K[0]=Be;for(let qe=1;qe<k.length;qe++)Be=k[qe]*De+Be*(1-De),K[qe]=Be;for(let qe=0;qe<Math.min(G-1,k.length);qe++)K[qe]=NaN;return K}function Ie(k,G=20,K=2){const De=Pe(k,G),Be=new Array(k.length).fill(NaN),qe=new Array(k.length).fill(NaN);for(let H=G-1;H<k.length;H++){let Ae=0;for(let Me=H-G+1;Me<=H;Me++){const Fe=k[Me]-De[H];Ae+=Fe*Fe}const fe=Math.sqrt(Ae/G);Be[H]=De[H]+K*fe,qe[H]=De[H]-K*fe}return{upper:Be,middle:De,lower:qe}}const je=ct(()=>{const k=se.value.map(K=>K.close),G=Ie(k,20,2);return[{kind:"band",upper:G.upper,middle:G.middle,lower:G.lower,color:"#40a0f0",fillAlpha:.06,middleDashed:!0,label:"BB(20,2)"},{kind:"line",data:Ee(k,10),color:"#26a69a",lineWidth:1,label:"EMA(10)"},{kind:"line",data:Ee(k,50),color:"#ffd060",lineWidth:1,label:"EMA(50)"}]}),Te=ct(()=>{const k=se.value;if(k.length<130)return[];const G=K=>k[K];return[{timestamp:G(k.length-120).start,price:G(k.length-120).low,kind:"entry",label:"BB_BREAKOUT_ENTRY"},{timestamp:G(k.length-100).start,price:G(k.length-100).high,kind:"exit",label:"PROFIT_FLOOR"},{timestamp:G(k.length-80).start,price:G(k.length-80).low,kind:"entry",label:"EMA_CROSS_ENTRY"},{timestamp:G(k.length-60).start,price:G(k.length-60).high,kind:"exit",label:"EMA_CROSS_EXIT"},{timestamp:G(k.length-40).start,price:G(k.length-40).low,kind:"entry",label:"ADX_PSAR_ENTRY"},{timestamp:G(k.length-20).start,price:G(k.length-20).high,kind:"exit",label:"PROFIT_FLOOR_FLAT"}]});typeof window<"u"&&(window.__cathodeDebug={getDemoMarkerCanvasCoords(){const k=se.value,G=Te.value;if(!k.length||!G.length)return[];const K=document.querySelector('.tab-content:not([style*="display: none"]) canvas');if(!K)return[];const De=K.width/(window.devicePixelRatio||1),Be=K.height/(window.devicePixelRatio||1),qe=8,H=56,Ae=8,fe=22,Me=8,Fe=De-qe-H,ze=Math.max(1,Math.floor(Fe/Me)),tt=Math.max(0,k.length-ze);let j=1/0,be=-1/0;for(let at=tt;at<k.length;at++)k[at].low<j&&(j=k[at].low),k[at].high>be&&(be=k[at].high);const we=(be-j)*.04;j-=we,be+=we;const Ve=Ae,Qe=Ae+(Be-Ae-fe-4)*(1-.18),dt=[];for(const at of G){const gt=k[1].start-k[0].start;let _t=-1;for(let ce=0;ce<k.length;ce++)if(Math.abs(k[ce].start-at.timestamp)<=gt*.5){_t=ce;break}if(_t<tt||_t>=k.length)continue;const O=qe+(_t-tt+.5)*Me,ie=Ve+(1-(at.price-j)/(be-j))*(Qe-Ve);dt.push({x:O,y:ie,kind:at.kind,label:at.label||""})}return dt}});function Ne(){const k=[],G=Date.now()-54e5;for(let K=0;K<320;K++){const De=oe[K%oe.length];k.push({ts:G+K*16e3,text:De.text,level:De.level})}le.value=k}return Ne(),(k,G)=>(st(),Mt("div",{class:Kt(["demo-shell",{"cathode-light":!i.value,mobile:B.value}])},[Oe("div",ST,[G[31]||(G[31]=Oe("span",{class:"demo-title"},"⬛ CATHODE",-1)),Oe("div",wT,[Oe("button",{class:Kt(["tab-btn",{active:e.value==="stage3d"}]),onClick:G[0]||(G[0]=K=>e.value="stage3d")}," 3D Workspace ",2),B.value?nn("",!0):(st(),Mt("button",{key:0,class:Kt(["tab-btn",{active:e.value==="workspace"}]),onClick:G[1]||(G[1]=K=>e.value="workspace")}," Workspace ",2)),Oe("button",{class:Kt(["tab-btn",{active:e.value==="grid"}]),onClick:G[2]||(G[2]=K=>e.value="grid")}," Grid ",2),Oe("button",{class:Kt(["tab-btn",{active:e.value==="log"}]),onClick:G[3]||(G[3]=K=>e.value="log")}," Log ",2),Oe("button",{class:Kt(["tab-btn",{active:e.value==="wall"}]),onClick:G[4]||(G[4]=K=>e.value="wall")}," WALL ",2),Oe("button",{class:Kt(["tab-btn",{active:e.value==="candle"}]),onClick:G[5]||(G[5]=K=>e.value="candle")}," Candle ",2),Oe("button",{class:Kt(["tab-btn",{active:e.value==="terminal"}]),onClick:G[6]||(G[6]=K=>e.value="terminal")}," Terminal ",2),Oe("button",{class:Kt(["tab-btn",{active:e.value==="gauge"}]),onClick:G[7]||(G[7]=K=>e.value="gauge")}," Gauge ",2)]),G[32]||(G[32]=Oe("label",null,"Theme",-1)),jt(Oe("select",{ref_key:"themeSelect",ref:s,"onUpdate:modelValue":G[8]||(G[8]=K=>t.value=K),autocomplete:"off"},[...G[22]||(G[22]=[Oe("option",{value:"none"},"Default (dark)",-1),Oe("option",{value:"phosphor"},"Phosphor Green",-1),Oe("option",{value:"amber"},"Amber",-1),Oe("option",{value:"paper"},"Paper (light)",-1)])],512),[[C0,t.value]]),e.value!=="stage3d"?(st(),Mt(gn,{key:0},[Oe("label",null,"Curve "+cn(E.value)+" · "+cn(E.value<0?"concave":E.value>0?"convex":"flat"),1),jt(Oe("input",{type:"range",min:"-45",max:"45",step:"1","onUpdate:modelValue":G[9]||(G[9]=K=>E.value=K),style:{width:"110px"}},null,512),[[Qp,E.value,void 0,{number:!0}]]),Oe("label",null,[jt(Oe("input",{type:"checkbox","onUpdate:modelValue":G[10]||(G[10]=K=>P.value=K),"data-testid":"cf-bendfield"},null,512),[[as,P.value]]),G[23]||(G[23]=pn(" Field",-1))]),Oe("label",null,[jt(Oe("input",{type:"checkbox","onUpdate:modelValue":G[11]||(G[11]=K=>y.value=K)},null,512),[[as,y.value]]),G[24]||(G[24]=pn(" Scanlines",-1))]),Oe("label",null,[jt(Oe("input",{type:"checkbox","onUpdate:modelValue":G[12]||(G[12]=K=>W.value=K)},null,512),[[as,W.value]]),G[25]||(G[25]=pn(" Glow",-1))]),Oe("label",null,[jt(Oe("input",{type:"checkbox","onUpdate:modelValue":G[13]||(G[13]=K=>M.value=K),"data-testid":"cf-magnify"},null,512),[[as,M.value]]),G[26]||(G[26]=pn(" Magnify ",-1))]),Oe("label",null,[jt(Oe("input",{type:"checkbox","onUpdate:modelValue":G[14]||(G[14]=K=>R.value=K),"data-testid":"cf-show-loaders"},null,512),[[as,R.value]]),G[27]||(G[27]=pn(" Show loaders ",-1))])],64)):nn("",!0),e.value==="gauge"?(st(),Mt("div",ET,[Oe("button",{"data-testid":"cf-tilt",onClick:z},"Tilt")])):nn("",!0),e.value==="candle"?(st(),Mt("label",TT,[jt(Oe("input",{type:"checkbox","onUpdate:modelValue":G[15]||(G[15]=K=>ye.value=K),"data-testid":"cf-show-indicators"},null,512),[[as,ye.value]]),G[28]||(G[28]=pn(" Indicators ",-1))])):nn("",!0),e.value==="candle"?(st(),Mt("label",AT,[jt(Oe("input",{type:"checkbox","onUpdate:modelValue":G[16]||(G[16]=K=>_e.value=K),"data-testid":"cf-flat"},null,512),[[as,_e.value]]),G[29]||(G[29]=pn(" Flat (no GL) ",-1))])):nn("",!0),e.value==="candle"?(st(),Mt("label",CT,[jt(Oe("input",{type:"checkbox","onUpdate:modelValue":G[17]||(G[17]=K=>Ge.value=K),"data-testid":"cf-compact"},null,512),[[as,Ge.value]]),G[30]||(G[30]=pn(" Compact ",-1))])):nn("",!0),G[33]||(G[33]=Oe("div",{class:"demo-spacer"},null,-1)),e.value==="grid"?(st(),Mt(gn,{key:5},[Oe("div",RT,[Oe("button",{class:Kt({active:ne.value==="all"}),onClick:G[18]||(G[18]=K=>Se("all"))},"All",2),Oe("button",{class:Kt({active:ne.value==="open"}),onClick:G[19]||(G[19]=K=>Se("open"))},"Open",2),Oe("button",{class:Kt({active:ne.value==="closed"}),onClick:G[20]||(G[20]=K=>Se("closed"))},"Closed",2)]),Oe("input",{class:"demo-filter",placeholder:"Quick filter…",value:de.value,onInput:$e},null,40,PT)],64)):nn("",!0)]),jt(Oe("div",DT,[R.value?(st(),Gt(Oi,{key:0,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,"bend-field":P.value,label:"LOADING TRADES"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(st(),Gt(wd,{key:me.value,"column-defs":g,"default-col-def":L,"row-height":28,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,magnify:M.value,pagination:!0,"pagination-page-size":50,onGridReady:Ye},null,8,["theme","curvature","scanlines","glow","magnify"]))],512),[[ps,e.value==="grid"]]),jt(Oe("div",LT,[R.value?(st(),Gt(Oi,{key:0,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,"bend-field":P.value,label:"OPENING LOG"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(st(),Gt(ku,{key:1,entries:le.value,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,magnify:M.value,"word-wrap":!1},null,8,["entries","theme","curvature","scanlines","glow","magnify"]))],512),[[ps,e.value==="log"]]),jt(Oe("div",IT,[R.value?(st(),Gt(Oi,{key:0,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,"bend-field":P.value,label:"STREAMING CANDLES"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(st(),Gt(Ad,{key:`cf-${_e.value}`,candles:se.value,overlays:ye.value?je.value:[],markers:ye.value?Te.value:[],theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,flat:_e.value,compact:Ge.value,magnify:M.value},null,8,["candles","overlays","markers","theme","curvature","scanlines","glow","flat","compact","magnify"]))],512),[[ps,e.value==="candle"]]),jt(Oe("div",UT,[kt(OE,{cells:At(V),theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,magnify:M.value,"bend-field":P.value,onCellClick:G[21]||(G[21]=K=>console.log("wall cell:",K))},null,8,["cells","theme","curvature","scanlines","glow","magnify","bend-field"])],512),[[ps,e.value==="wall"]]),jt(Oe("div",FT,[R.value?(st(),Gt(Oi,{key:0,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,"bend-field":P.value,label:"READING THE BOOK"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(st(),Gt(kE,{key:1,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,magnify:M.value,value:I.value,min:-6,max:6,stance:X.value,sub:"1 long · 2 short · 3 flat","left-label":"short","right-label":"long","side-letters":["S","L"],marks:[{value:-2,label:"crash-positioned",color:"left"},{value:3,label:"calm tape",color:"neutral"}],meter:te.value,caption:Y.value,note:"Insurance, not alpha — judge it by crash-protection, not a calm-month P&L. It bleeds a small premium in quiet tape and pays off when the long books crash.",items:N.value,"empty-text":"Flat — no positions."},null,8,["theme","curvature","scanlines","glow","magnify","value","stance","meter","caption","items"]))],512),[[ps,e.value==="gauge"]]),jt(Oe("div",NT,[R.value?(st(),Gt(Oi,{key:0,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,"bend-field":P.value,label:"ATTACHING TTY"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(st(),Gt(Cd,{key:1,entries:ve.value,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,magnify:M.value,busy:he.value,prompt:"→ ",placeholder:"type a command (try: help, echo …, time)",onSubmit:b},null,8,["entries","theme","curvature","scanlines","glow","magnify","busy"]))],512),[[ps,e.value==="terminal"]]),e.value==="stage3d"?(st(),Mt("div",OT,[kt(bT,{theme:t.value},null,8,["theme"])])):nn("",!0),jt(kt(yE,{"storage-key":"cathode.demo.layout","initial-layout":At(C),"container-titles":D},{default:Vs(()=>[kt(La,{id:"trades",title:"Trades",curvature:E.value,canvas:""},{default:Vs(({resizeKey:K})=>[R.value?(st(),Gt(Oi,{key:0,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,"bend-field":P.value,label:"LOADING TRADES"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(st(),Gt(wd,{key:K,"column-defs":g,"default-col-def":L,"row-height":26,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,magnify:M.value,pagination:!0,"pagination-page-size":50,onGridReady:Ye},null,8,["theme","curvature","scanlines","glow","magnify"]))]),_:1},8,["curvature"]),kt(La,{id:"chart",title:"Chart",curvature:E.value,canvas:""},{default:Vs(({resizeKey:K})=>[R.value?(st(),Gt(Oi,{key:0,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,"bend-field":P.value,label:"STREAMING CANDLES"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(st(),Gt(Ad,{key:K,candles:se.value,overlays:je.value,markers:Te.value,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,magnify:M.value},null,8,["candles","overlays","markers","theme","curvature","scanlines","glow","magnify"]))]),_:1},8,["curvature"]),kt(La,{id:"log",title:"Log",curvature:E.value,canvas:""},{default:Vs(()=>[R.value?(st(),Gt(Oi,{key:0,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,"bend-field":P.value,label:"OPENING LOG"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(st(),Gt(ku,{key:1,entries:le.value,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,magnify:M.value,"word-wrap":!1},null,8,["entries","theme","curvature","scanlines","glow","magnify"]))]),_:1},8,["curvature"]),kt(La,{id:"terminal",title:"Terminal",curvature:E.value,canvas:""},{default:Vs(()=>[R.value?(st(),Gt(Oi,{key:0,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,"bend-field":P.value,label:"ATTACHING TTY"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(st(),Gt(Cd,{key:1,entries:ve.value,theme:t.value,curvature:E.value,scanlines:y.value,glow:W.value,magnify:M.value,busy:he.value,prompt:"→ ",onSubmit:b},null,8,["entries","theme","curvature","scanlines","glow","magnify","busy"]))]),_:1},8,["curvature"])]),_:1},8,["initial-layout"]),[[ps,e.value==="workspace"]])],2))}}),zT=pi(kT,[["__scopeId","data-v-8fed09fe"]]);U0(zT).mount("#app");
