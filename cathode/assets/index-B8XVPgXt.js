var lg=Object.defineProperty;var cg=(n,e,t)=>e in n?lg(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Oe=(n,e,t)=>cg(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
* @vue/shared v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Gu(n){const e=Object.create(null);for(const t of n.split(","))e[t]=1;return t=>t in e}const Pt={},Fr=[],Ti=()=>{},Vd=()=>!1,ml=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),gl=n=>n.startsWith("onUpdate:"),Zt=Object.assign,Wu=(n,e)=>{const t=n.indexOf(e);t>-1&&n.splice(t,1)},ug=Object.prototype.hasOwnProperty,wt=(n,e)=>ug.call(n,e),st=Array.isArray,Nr=n=>jo(n)==="[object Map]",no=n=>jo(n)==="[object Set]",Ch=n=>jo(n)==="[object Date]",lt=n=>typeof n=="function",Gt=n=>typeof n=="string",ci=n=>typeof n=="symbol",Et=n=>n!==null&&typeof n=="object",Gd=n=>(Et(n)||lt(n))&&lt(n.then)&&lt(n.catch),Wd=Object.prototype.toString,jo=n=>Wd.call(n),hg=n=>jo(n).slice(8,-1),Xd=n=>jo(n)==="[object Object]",Xu=n=>Gt(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,Ro=Gu(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),vl=n=>{const e=Object.create(null);return t=>e[t]||(e[t]=n(t))},fg=/-\w/g,ai=vl(n=>n.replace(fg,e=>e.slice(1).toUpperCase())),dg=/\B([A-Z])/g,As=vl(n=>n.replace(dg,"-$1").toLowerCase()),Yd=vl(n=>n.charAt(0).toUpperCase()+n.slice(1)),Ll=vl(n=>n?`on${Yd(n)}`:""),wi=(n,e)=>!Object.is(n,e),Ha=(n,...e)=>{for(let t=0;t<n.length;t++)n[t](...e)},$d=(n,e,t,i=!1)=>{Object.defineProperty(n,e,{configurable:!0,enumerable:!1,writable:i,value:t})},_l=n=>{const e=parseFloat(n);return isNaN(e)?n:e},pg=n=>{const e=Gt(n)?Number(n):NaN;return isNaN(e)?n:e};let Rh;const xl=()=>Rh||(Rh=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Hn(n){if(st(n)){const e={};for(let t=0;t<n.length;t++){const i=n[t],s=Gt(i)?_g(i):Hn(i);if(s)for(const r in s)e[r]=s[r]}return e}else if(Gt(n)||Et(n))return n}const mg=/;(?![^(]*\))/g,gg=/:([^]+)/,vg=/\/\*[^]*?\*\//g;function _g(n){const e={};return n.replace(vg,"").split(mg).forEach(t=>{if(t){const i=t.split(gg);i.length>1&&(e[i[0].trim()]=i[1].trim())}}),e}function Kt(n){let e="";if(Gt(n))e=n;else if(st(n))for(let t=0;t<n.length;t++){const i=Kt(n[t]);i&&(e+=i+" ")}else if(Et(n))for(const t in n)n[t]&&(e+=t+" ");return e.trim()}const xg="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",yg=Gu(xg);function qd(n){return!!n||n===""}function Mg(n,e){if(n.length!==e.length)return!1;let t=!0;for(let i=0;t&&i<n.length;i++)t=io(n[i],e[i]);return t}function io(n,e){if(n===e)return!0;let t=Ch(n),i=Ch(e);if(t||i)return t&&i?n.getTime()===e.getTime():!1;if(t=ci(n),i=ci(e),t||i)return n===e;if(t=st(n),i=st(e),t||i)return t&&i?Mg(n,e):!1;if(t=Et(n),i=Et(e),t||i){if(!t||!i)return!1;const s=Object.keys(n).length,r=Object.keys(e).length;if(s!==r)return!1;for(const o in n){const a=n.hasOwnProperty(o),l=e.hasOwnProperty(o);if(a&&!l||!a&&l||!io(n[o],e[o]))return!1}}return String(n)===String(e)}function Yu(n,e){return n.findIndex(t=>io(t,e))}const jd=n=>!!(n&&n.__v_isRef===!0),cn=n=>Gt(n)?n:n==null?"":st(n)||Et(n)&&(n.toString===Wd||!lt(n.toString))?jd(n)?cn(n.value):JSON.stringify(n,Kd,2):String(n),Kd=(n,e)=>jd(e)?Kd(n,e.value):Nr(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((t,[i,s],r)=>(t[Il(i,r)+" =>"]=s,t),{})}:no(e)?{[`Set(${e.size})`]:[...e.values()].map(t=>Il(t))}:ci(e)?Il(e):Et(e)&&!st(e)&&!Xd(e)?String(e):e,Il=(n,e="")=>{var t;return ci(n)?`Symbol(${(t=n.description)!=null?t:e})`:n};/**
* @vue/reactivity v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Ln;class Zd{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.__v_skip=!0,this.parent=Ln,!e&&Ln&&(this.index=(Ln.scopes||(Ln.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes)for(e=0,t=this.scopes.length;e<t;e++)this.scopes[e].pause();for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes)for(e=0,t=this.scopes.length;e<t;e++)this.scopes[e].resume();for(e=0,t=this.effects.length;e<t;e++)this.effects[e].resume()}}run(e){if(this._active){const t=Ln;try{return Ln=this,e()}finally{Ln=t}}}on(){++this._on===1&&(this.prevScope=Ln,Ln=this)}off(){this._on>0&&--this._on===0&&(Ln=this.prevScope,this.prevScope=void 0)}stop(e){if(this._active){this._active=!1;let t,i;for(t=0,i=this.effects.length;t<i;t++)this.effects[t].stop();for(this.effects.length=0,t=0,i=this.cleanups.length;t<i;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){for(t=0,i=this.scopes.length;t<i;t++)this.scopes[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function yl(n){return new Zd(n)}function bg(){return Ln}let It;const Ul=new WeakSet;class Jd{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Ln&&Ln.active&&Ln.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Ul.has(this)&&(Ul.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||ep(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Ph(this),tp(this);const e=It,t=li;It=this,li=!0;try{return this.fn()}finally{np(this),It=e,li=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)ju(e);this.deps=this.depsTail=void 0,Ph(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Ul.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Uc(this)&&this.run()}get dirty(){return Uc(this)}}let Qd=0,Po,Do;function ep(n,e=!1){if(n.flags|=8,e){n.next=Do,Do=n;return}n.next=Po,Po=n}function $u(){Qd++}function qu(){if(--Qd>0)return;if(Do){let e=Do;for(Do=void 0;e;){const t=e.next;e.next=void 0,e.flags&=-9,e=t}}let n;for(;Po;){let e=Po;for(Po=void 0;e;){const t=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(i){n||(n=i)}e=t}}if(n)throw n}function tp(n){for(let e=n.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function np(n){let e,t=n.depsTail,i=t;for(;i;){const s=i.prevDep;i.version===-1?(i===t&&(t=s),ju(i),Sg(i)):e=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=s}n.deps=e,n.depsTail=t}function Uc(n){for(let e=n.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(ip(e.dep.computed)||e.dep.version!==e.version))return!0;return!!n._dirty}function ip(n){if(n.flags&4&&!(n.flags&16)||(n.flags&=-17,n.globalVersion===Bo)||(n.globalVersion=Bo,!n.isSSR&&n.flags&128&&(!n.deps&&!n._dirty||!Uc(n))))return;n.flags|=2;const e=n.dep,t=It,i=li;It=n,li=!0;try{tp(n);const s=n.fn(n._value);(e.version===0||wi(s,n._value))&&(n.flags|=128,n._value=s,e.version++)}catch(s){throw e.version++,s}finally{It=t,li=i,np(n),n.flags&=-3}}function ju(n,e=!1){const{dep:t,prevSub:i,nextSub:s}=n;if(i&&(i.nextSub=s,n.prevSub=void 0),s&&(s.prevSub=i,n.nextSub=void 0),t.subs===n&&(t.subs=i,!i&&t.computed)){t.computed.flags&=-5;for(let r=t.computed.deps;r;r=r.nextDep)ju(r,!0)}!e&&!--t.sc&&t.map&&t.map.delete(t.key)}function Sg(n){const{prevDep:e,nextDep:t}=n;e&&(e.nextDep=t,n.prevDep=void 0),t&&(t.prevDep=e,n.nextDep=void 0)}let li=!0;const sp=[];function Ki(){sp.push(li),li=!1}function Zi(){const n=sp.pop();li=n===void 0?!0:n}function Ph(n){const{cleanup:e}=n;if(n.cleanup=void 0,e){const t=It;It=void 0;try{e()}finally{It=t}}}let Bo=0;class wg{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Ku{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!It||!li||It===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==It)t=this.activeLink=new wg(It,this),It.deps?(t.prevDep=It.depsTail,It.depsTail.nextDep=t,It.depsTail=t):It.deps=It.depsTail=t,rp(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const i=t.nextDep;i.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=i),t.prevDep=It.depsTail,t.nextDep=void 0,It.depsTail.nextDep=t,It.depsTail=t,It.deps===t&&(It.deps=i)}return t}trigger(e){this.version++,Bo++,this.notify(e)}notify(e){$u();try{for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{qu()}}}function rp(n){if(n.dep.sc++,n.sub.flags&4){const e=n.dep.computed;if(e&&!n.dep.subs){e.flags|=20;for(let i=e.deps;i;i=i.nextDep)rp(i)}const t=n.dep.subs;t!==n&&(n.prevSub=t,t&&(t.nextSub=n)),n.dep.subs=n}}const Fc=new WeakMap,Ks=Symbol(""),Nc=Symbol(""),ko=Symbol("");function mn(n,e,t){if(li&&It){let i=Fc.get(n);i||Fc.set(n,i=new Map);let s=i.get(t);s||(i.set(t,s=new Ku),s.map=i,s.key=t),s.track()}}function Vi(n,e,t,i,s,r){const o=Fc.get(n);if(!o){Bo++;return}const a=l=>{l&&l.trigger()};if($u(),e==="clear")o.forEach(a);else{const l=st(n),c=l&&Xu(t);if(l&&t==="length"){const u=Number(i);o.forEach((h,f)=>{(f==="length"||f===ko||!ci(f)&&f>=u)&&a(h)})}else switch((t!==void 0||o.has(void 0))&&a(o.get(t)),c&&a(o.get(ko)),e){case"add":l?c&&a(o.get("length")):(a(o.get(Ks)),Nr(n)&&a(o.get(Nc)));break;case"delete":l||(a(o.get(Ks)),Nr(n)&&a(o.get(Nc)));break;case"set":Nr(n)&&a(o.get(Ks));break}}qu()}function cr(n){const e=xt(n);return e===n?e:(mn(e,"iterate",ko),jn(n)?e:e.map(ui))}function Ml(n){return mn(n=xt(n),"iterate",ko),n}function yi(n,e){return Ji(n)?Xr(Zs(n)?ui(e):e):ui(e)}const Eg={__proto__:null,[Symbol.iterator](){return Fl(this,Symbol.iterator,n=>yi(this,n))},concat(...n){return cr(this).concat(...n.map(e=>st(e)?cr(e):e))},entries(){return Fl(this,"entries",n=>(n[1]=yi(this,n[1]),n))},every(n,e){return Pi(this,"every",n,e,void 0,arguments)},filter(n,e){return Pi(this,"filter",n,e,t=>t.map(i=>yi(this,i)),arguments)},find(n,e){return Pi(this,"find",n,e,t=>yi(this,t),arguments)},findIndex(n,e){return Pi(this,"findIndex",n,e,void 0,arguments)},findLast(n,e){return Pi(this,"findLast",n,e,t=>yi(this,t),arguments)},findLastIndex(n,e){return Pi(this,"findLastIndex",n,e,void 0,arguments)},forEach(n,e){return Pi(this,"forEach",n,e,void 0,arguments)},includes(...n){return Nl(this,"includes",n)},indexOf(...n){return Nl(this,"indexOf",n)},join(n){return cr(this).join(n)},lastIndexOf(...n){return Nl(this,"lastIndexOf",n)},map(n,e){return Pi(this,"map",n,e,void 0,arguments)},pop(){return co(this,"pop")},push(...n){return co(this,"push",n)},reduce(n,...e){return Dh(this,"reduce",n,e)},reduceRight(n,...e){return Dh(this,"reduceRight",n,e)},shift(){return co(this,"shift")},some(n,e){return Pi(this,"some",n,e,void 0,arguments)},splice(...n){return co(this,"splice",n)},toReversed(){return cr(this).toReversed()},toSorted(n){return cr(this).toSorted(n)},toSpliced(...n){return cr(this).toSpliced(...n)},unshift(...n){return co(this,"unshift",n)},values(){return Fl(this,"values",n=>yi(this,n))}};function Fl(n,e,t){const i=Ml(n),s=i[e]();return i!==n&&!jn(n)&&(s._next=s.next,s.next=()=>{const r=s._next();return r.done||(r.value=t(r.value)),r}),s}const Tg=Array.prototype;function Pi(n,e,t,i,s,r){const o=Ml(n),a=o!==n&&!jn(n),l=o[e];if(l!==Tg[e]){const h=l.apply(n,r);return a?ui(h):h}let c=t;o!==n&&(a?c=function(h,f){return t.call(this,yi(n,h),f,n)}:t.length>2&&(c=function(h,f){return t.call(this,h,f,n)}));const u=l.call(o,c,i);return a&&s?s(u):u}function Dh(n,e,t,i){const s=Ml(n),r=s!==n&&!jn(n);let o=t,a=!1;s!==n&&(r?(a=i.length===0,o=function(c,u,h){return a&&(a=!1,c=yi(n,c)),t.call(this,c,yi(n,u),h,n)}):t.length>3&&(o=function(c,u,h){return t.call(this,c,u,h,n)}));const l=s[e](o,...i);return a?yi(n,l):l}function Nl(n,e,t){const i=xt(n);mn(i,"iterate",ko);const s=i[e](...t);return(s===-1||s===!1)&&Qu(t[0])?(t[0]=xt(t[0]),i[e](...t)):s}function co(n,e,t=[]){Ki(),$u();const i=xt(n)[e].apply(n,t);return qu(),Zi(),i}const Ag=Gu("__proto__,__v_isRef,__isVue"),op=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(ci));function Cg(n){ci(n)||(n=String(n));const e=xt(this);return mn(e,"has",n),e.hasOwnProperty(n)}class ap{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,i){if(t==="__v_skip")return e.__v_skip;const s=this._isReadonly,r=this._isShallow;if(t==="__v_isReactive")return!s;if(t==="__v_isReadonly")return s;if(t==="__v_isShallow")return r;if(t==="__v_raw")return i===(s?r?Bg:hp:r?up:cp).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(i)?e:void 0;const o=st(e);if(!s){let l;if(o&&(l=Eg[t]))return l;if(t==="hasOwnProperty")return Cg}const a=Reflect.get(e,t,yn(e)?e:i);if((ci(t)?op.has(t):Ag(t))||(s||mn(e,"get",t),r))return a;if(yn(a)){const l=o&&Xu(t)?a:a.value;return s&&Et(l)?Bc(l):l}return Et(a)?s?Bc(a):Or(a):a}}class lp extends ap{constructor(e=!1){super(!1,e)}set(e,t,i,s){let r=e[t];const o=st(e)&&Xu(t);if(!this._isShallow){const c=Ji(r);if(!jn(i)&&!Ji(i)&&(r=xt(r),i=xt(i)),!o&&yn(r)&&!yn(i))return c||(r.value=i),!0}const a=o?Number(t)<e.length:wt(e,t),l=Reflect.set(e,t,i,yn(e)?e:s);return e===xt(s)&&(a?wi(i,r)&&Vi(e,"set",t,i):Vi(e,"add",t,i)),l}deleteProperty(e,t){const i=wt(e,t);e[t];const s=Reflect.deleteProperty(e,t);return s&&i&&Vi(e,"delete",t,void 0),s}has(e,t){const i=Reflect.has(e,t);return(!ci(t)||!op.has(t))&&mn(e,"has",t),i}ownKeys(e){return mn(e,"iterate",st(e)?"length":Ks),Reflect.ownKeys(e)}}class Rg extends ap{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}}const Pg=new lp,Dg=new Rg,Lg=new lp(!0);const Oc=n=>n,ta=n=>Reflect.getPrototypeOf(n);function Ig(n,e,t){return function(...i){const s=this.__v_raw,r=xt(s),o=Nr(r),a=n==="entries"||n===Symbol.iterator&&o,l=n==="keys"&&o,c=s[n](...i),u=t?Oc:e?Xr:ui;return!e&&mn(r,"iterate",l?Nc:Ks),Zt(Object.create(c),{next(){const{value:h,done:f}=c.next();return f?{value:h,done:f}:{value:a?[u(h[0]),u(h[1])]:u(h),done:f}}})}}function na(n){return function(...e){return n==="delete"?!1:n==="clear"?void 0:this}}function Ug(n,e){const t={get(s){const r=this.__v_raw,o=xt(r),a=xt(s);n||(wi(s,a)&&mn(o,"get",s),mn(o,"get",a));const{has:l}=ta(o),c=e?Oc:n?Xr:ui;if(l.call(o,s))return c(r.get(s));if(l.call(o,a))return c(r.get(a));r!==o&&r.get(s)},get size(){const s=this.__v_raw;return!n&&mn(xt(s),"iterate",Ks),s.size},has(s){const r=this.__v_raw,o=xt(r),a=xt(s);return n||(wi(s,a)&&mn(o,"has",s),mn(o,"has",a)),s===a?r.has(s):r.has(s)||r.has(a)},forEach(s,r){const o=this,a=o.__v_raw,l=xt(a),c=e?Oc:n?Xr:ui;return!n&&mn(l,"iterate",Ks),a.forEach((u,h)=>s.call(r,c(u),c(h),o))}};return Zt(t,n?{add:na("add"),set:na("set"),delete:na("delete"),clear:na("clear")}:{add(s){const r=xt(this),o=ta(r),a=xt(s),l=!e&&!jn(s)&&!Ji(s)?a:s;return o.has.call(r,l)||wi(s,l)&&o.has.call(r,s)||wi(a,l)&&o.has.call(r,a)||(r.add(l),Vi(r,"add",l,l)),this},set(s,r){!e&&!jn(r)&&!Ji(r)&&(r=xt(r));const o=xt(this),{has:a,get:l}=ta(o);let c=a.call(o,s);c||(s=xt(s),c=a.call(o,s));const u=l.call(o,s);return o.set(s,r),c?wi(r,u)&&Vi(o,"set",s,r):Vi(o,"add",s,r),this},delete(s){const r=xt(this),{has:o,get:a}=ta(r);let l=o.call(r,s);l||(s=xt(s),l=o.call(r,s)),a&&a.call(r,s);const c=r.delete(s);return l&&Vi(r,"delete",s,void 0),c},clear(){const s=xt(this),r=s.size!==0,o=s.clear();return r&&Vi(s,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(s=>{t[s]=Ig(s,n,e)}),t}function Zu(n,e){const t=Ug(n,e);return(i,s,r)=>s==="__v_isReactive"?!n:s==="__v_isReadonly"?n:s==="__v_raw"?i:Reflect.get(wt(t,s)&&s in i?t:i,s,r)}const Fg={get:Zu(!1,!1)},Ng={get:Zu(!1,!0)},Og={get:Zu(!0,!1)};const cp=new WeakMap,up=new WeakMap,hp=new WeakMap,Bg=new WeakMap;function kg(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function zg(n){return n.__v_skip||!Object.isExtensible(n)?0:kg(hg(n))}function Or(n){return Ji(n)?n:Ju(n,!1,Pg,Fg,cp)}function bl(n){return Ju(n,!1,Lg,Ng,up)}function Bc(n){return Ju(n,!0,Dg,Og,hp)}function Ju(n,e,t,i,s){if(!Et(n)||n.__v_raw&&!(e&&n.__v_isReactive))return n;const r=zg(n);if(r===0)return n;const o=s.get(n);if(o)return o;const a=new Proxy(n,r===2?i:t);return s.set(n,a),a}function Zs(n){return Ji(n)?Zs(n.__v_raw):!!(n&&n.__v_isReactive)}function Ji(n){return!!(n&&n.__v_isReadonly)}function jn(n){return!!(n&&n.__v_isShallow)}function Qu(n){return n?!!n.__v_raw:!1}function xt(n){const e=n&&n.__v_raw;return e?xt(e):n}function Hg(n){return!wt(n,"__v_skip")&&Object.isExtensible(n)&&$d(n,"__v_skip",!0),n}const ui=n=>Et(n)?Or(n):n,Xr=n=>Et(n)?Bc(n):n;function yn(n){return n?n.__v_isRef===!0:!1}function Ee(n){return Vg(n,!1)}function Vg(n,e){return yn(n)?n:new Gg(n,e)}class Gg{constructor(e,t){this.dep=new Ku,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:xt(e),this._value=t?e:ui(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){const t=this._rawValue,i=this.__v_isShallow||jn(e)||Ji(e);e=i?e:xt(e),wi(e,t)&&(this._rawValue=e,this._value=i?e:ui(e),this.dep.trigger())}}function At(n){return yn(n)?n.value:n}const Wg={get:(n,e,t)=>e==="__v_raw"?n:At(Reflect.get(n,e,t)),set:(n,e,t,i)=>{const s=n[e];return yn(s)&&!yn(t)?(s.value=t,!0):Reflect.set(n,e,t,i)}};function fp(n){return Zs(n)?n:new Proxy(n,Wg)}class Xg{constructor(e,t,i){this.fn=e,this.setter=t,this._value=void 0,this.dep=new Ku(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Bo-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&It!==this)return ep(this,!0),!0}get value(){const e=this.dep.track();return ip(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function Yg(n,e,t=!1){let i,s;return lt(n)?i=n:(i=n.get,s=n.set),new Xg(i,s,t)}const ia={},Ja=new WeakMap;let zs;function $g(n,e=!1,t=zs){if(t){let i=Ja.get(t);i||Ja.set(t,i=[]),i.push(n)}}function qg(n,e,t=Pt){const{immediate:i,deep:s,once:r,scheduler:o,augmentJob:a,call:l}=t,c=g=>s?g:jn(g)||s===!1||s===0?Gi(g,1):Gi(g);let u,h,f,m,v=!1,_=!1;if(yn(n)?(h=()=>n.value,v=jn(n)):Zs(n)?(h=()=>c(n),v=!0):st(n)?(_=!0,v=n.some(g=>Zs(g)||jn(g)),h=()=>n.map(g=>{if(yn(g))return g.value;if(Zs(g))return c(g);if(lt(g))return l?l(g,2):g()})):lt(n)?e?h=l?()=>l(n,2):n:h=()=>{if(f){Ki();try{f()}finally{Zi()}}const g=zs;zs=u;try{return l?l(n,3,[m]):n(m)}finally{zs=g}}:h=Ti,e&&s){const g=h,A=s===!0?1/0:s;h=()=>Gi(g(),A)}const p=bg(),d=()=>{u.stop(),p&&p.active&&Wu(p.effects,u)};if(r&&e){const g=e;e=(...A)=>{g(...A),d()}}let x=_?new Array(n.length).fill(ia):ia;const S=g=>{if(!(!(u.flags&1)||!u.dirty&&!g))if(e){const A=u.run();if(s||v||(_?A.some((T,E)=>wi(T,x[E])):wi(A,x))){f&&f();const T=zs;zs=u;try{const E=[A,x===ia?void 0:_&&x[0]===ia?[]:x,m];x=A,l?l(e,3,E):e(...E)}finally{zs=T}}}else u.run()};return a&&a(S),u=new Jd(h),u.scheduler=o?()=>o(S,!1):S,m=g=>$g(g,!1,u),f=u.onStop=()=>{const g=Ja.get(u);if(g){if(l)l(g,4);else for(const A of g)A();Ja.delete(u)}},e?i?S(!0):x=u.run():o?o(S.bind(null,!0),!0):u.run(),d.pause=u.pause.bind(u),d.resume=u.resume.bind(u),d.stop=d,d}function Gi(n,e=1/0,t){if(e<=0||!Et(n)||n.__v_skip||(t=t||new Map,(t.get(n)||0)>=e))return n;if(t.set(n,e),e--,yn(n))Gi(n.value,e,t);else if(st(n))for(let i=0;i<n.length;i++)Gi(n[i],e,t);else if(no(n)||Nr(n))n.forEach(i=>{Gi(i,e,t)});else if(Xd(n)){for(const i in n)Gi(n[i],e,t);for(const i of Object.getOwnPropertySymbols(n))Object.prototype.propertyIsEnumerable.call(n,i)&&Gi(n[i],e,t)}return n}/**
* @vue/runtime-core v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Ko(n,e,t,i){try{return i?n(...i):n()}catch(s){Sl(s,e,t)}}function hi(n,e,t,i){if(lt(n)){const s=Ko(n,e,t,i);return s&&Gd(s)&&s.catch(r=>{Sl(r,e,t)}),s}if(st(n)){const s=[];for(let r=0;r<n.length;r++)s.push(hi(n[r],e,t,i));return s}}function Sl(n,e,t,i=!0){const s=e?e.vnode:null,{errorHandler:r,throwUnhandledErrorInProduction:o}=e&&e.appContext.config||Pt;if(e){let a=e.parent;const l=e.proxy,c=`https://vuejs.org/error-reference/#runtime-${t}`;for(;a;){const u=a.ec;if(u){for(let h=0;h<u.length;h++)if(u[h](n,l,c)===!1)return}a=a.parent}if(r){Ki(),Ko(r,null,10,[n,l,c]),Zi();return}}jg(n,t,s,i,o)}function jg(n,e,t,i=!0,s=!1){if(s)throw n;console.error(n)}const Tn=[];let _i=-1;const Br=[];let ms=null,Dr=0;const dp=Promise.resolve();let Qa=null;function Mn(n){const e=Qa||dp;return n?e.then(this?n.bind(this):n):e}function Kg(n){let e=_i+1,t=Tn.length;for(;e<t;){const i=e+t>>>1,s=Tn[i],r=zo(s);r<n||r===n&&s.flags&2?e=i+1:t=i}return e}function eh(n){if(!(n.flags&1)){const e=zo(n),t=Tn[Tn.length-1];!t||!(n.flags&2)&&e>=zo(t)?Tn.push(n):Tn.splice(Kg(e),0,n),n.flags|=1,pp()}}function pp(){Qa||(Qa=dp.then(gp))}function Zg(n){st(n)?Br.push(...n):ms&&n.id===-1?ms.splice(Dr+1,0,n):n.flags&1||(Br.push(n),n.flags|=1),pp()}function Lh(n,e,t=_i+1){for(;t<Tn.length;t++){const i=Tn[t];if(i&&i.flags&2){if(n&&i.id!==n.uid)continue;Tn.splice(t,1),t--,i.flags&4&&(i.flags&=-2),i(),i.flags&4||(i.flags&=-2)}}}function mp(n){if(Br.length){const e=[...new Set(Br)].sort((t,i)=>zo(t)-zo(i));if(Br.length=0,ms){ms.push(...e);return}for(ms=e,Dr=0;Dr<ms.length;Dr++){const t=ms[Dr];t.flags&4&&(t.flags&=-2),t.flags&8||t(),t.flags&=-2}ms=null,Dr=0}}const zo=n=>n.id==null?n.flags&2?-1:1/0:n.id;function gp(n){try{for(_i=0;_i<Tn.length;_i++){const e=Tn[_i];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),Ko(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;_i<Tn.length;_i++){const e=Tn[_i];e&&(e.flags&=-2)}_i=-1,Tn.length=0,mp(),Qa=null,(Tn.length||Br.length)&&gp()}}let xn=null,vp=null;function el(n){const e=xn;return xn=n,vp=n&&n.type.__scopeId||null,e}function Vs(n,e=xn,t){if(!e||n._n)return n;const i=(...s)=>{i._d&&il(-1);const r=el(e);let o;try{o=n(...s)}finally{el(r),i._d&&il(1)}return o};return i._n=!0,i._c=!0,i._d=!0,i}function jt(n,e){if(xn===null)return n;const t=Cl(xn),i=n.dirs||(n.dirs=[]);for(let s=0;s<e.length;s++){let[r,o,a,l=Pt]=e[s];r&&(lt(r)&&(r={mounted:r,updated:r}),r.deep&&Gi(o),i.push({dir:r,instance:t,value:o,oldValue:void 0,arg:a,modifiers:l}))}return n}function Ps(n,e,t,i){const s=n.dirs,r=e&&e.dirs;for(let o=0;o<s.length;o++){const a=s[o];r&&(a.oldValue=r[o].value);let l=a.dir[i];l&&(Ki(),hi(l,t,8,[n.el,a,n,e]),Zi())}}function kc(n,e){if(An){let t=An.provides;const i=An.parent&&An.parent.provides;i===t&&(t=An.provides=Object.create(i)),t[n]=e}}function Xi(n,e,t=!1){const i=qp();if(i||zr){let s=zr?zr._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(s&&n in s)return s[n];if(arguments.length>1)return t&&lt(e)?e.call(i&&i.proxy):e}}const Jg=Symbol.for("v-scx"),Qg=()=>Xi(Jg);function Qe(n,e,t){return _p(n,e,t)}function _p(n,e,t=Pt){const{immediate:i,deep:s,flush:r,once:o}=t,a=Zt({},t),l=e&&i||!e&&r!=="post";let c;if(Wo){if(r==="sync"){const m=Qg();c=m.__watcherHandles||(m.__watcherHandles=[])}else if(!l){const m=()=>{};return m.stop=Ti,m.resume=Ti,m.pause=Ti,m}}const u=An;a.call=(m,v,_)=>hi(m,u,v,_);let h=!1;r==="post"?a.scheduler=m=>{Dn(m,u&&u.suspense)}:r!=="sync"&&(h=!0,a.scheduler=(m,v)=>{v?m():eh(m)}),a.augmentJob=m=>{e&&(m.flags|=4),h&&(m.flags|=2,u&&(m.id=u.uid,m.i=u))};const f=qg(n,e,a);return Wo&&(c?c.push(f):l&&f()),f}function ev(n,e,t){const i=this.proxy,s=Gt(n)?n.includes(".")?xp(i,n):()=>i[n]:n.bind(i,i);let r;lt(e)?r=e:(r=e.handler,t=e);const o=Zo(this),a=_p(s,r.bind(i),t);return o(),a}function xp(n,e){const t=e.split(".");return()=>{let i=n;for(let s=0;s<t.length&&i;s++)i=i[t[s]];return i}}const tv=Symbol("_vte"),yp=n=>n.__isTeleport,xi=Symbol("_leaveCb"),uo=Symbol("_enterCb");function nv(){const n={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return Nn(()=>{n.isMounted=!0}),th(()=>{n.isUnmounting=!0}),n}const Xn=[Function,Array],Mp={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:Xn,onEnter:Xn,onAfterEnter:Xn,onEnterCancelled:Xn,onBeforeLeave:Xn,onLeave:Xn,onAfterLeave:Xn,onLeaveCancelled:Xn,onBeforeAppear:Xn,onAppear:Xn,onAfterAppear:Xn,onAppearCancelled:Xn},bp=n=>{const e=n.subTree;return e.component?bp(e.component):e},iv={name:"BaseTransition",props:Mp,setup(n,{slots:e}){const t=qp(),i=nv();return()=>{const s=e.default&&Ep(e.default(),!0);if(!s||!s.length)return;const r=Sp(s),o=xt(n),{mode:a}=o;if(i.isLeaving)return Ol(r);const l=Ih(r);if(!l)return Ol(r);let c=zc(l,o,i,t,h=>c=h);l.type!==_n&&Ho(l,c);let u=t.subTree&&Ih(t.subTree);if(u&&u.type!==_n&&!Gs(u,l)&&bp(t).type!==_n){let h=zc(u,o,i,t);if(Ho(u,h),a==="out-in"&&l.type!==_n)return i.isLeaving=!0,h.afterLeave=()=>{i.isLeaving=!1,t.job.flags&8||t.update(),delete h.afterLeave,u=void 0},Ol(r);a==="in-out"&&l.type!==_n?h.delayLeave=(f,m,v)=>{const _=wp(i,u);_[String(u.key)]=u,f[xi]=()=>{m(),f[xi]=void 0,delete c.delayedLeave,u=void 0},c.delayedLeave=()=>{v(),delete c.delayedLeave,u=void 0}}:u=void 0}else u&&(u=void 0);return r}}};function Sp(n){let e=n[0];if(n.length>1){for(const t of n)if(t.type!==_n){e=t;break}}return e}const sv=iv;function wp(n,e){const{leavingVNodes:t}=n;let i=t.get(e.type);return i||(i=Object.create(null),t.set(e.type,i)),i}function zc(n,e,t,i,s){const{appear:r,mode:o,persisted:a=!1,onBeforeEnter:l,onEnter:c,onAfterEnter:u,onEnterCancelled:h,onBeforeLeave:f,onLeave:m,onAfterLeave:v,onLeaveCancelled:_,onBeforeAppear:p,onAppear:d,onAfterAppear:x,onAppearCancelled:S}=e,g=String(n.key),A=wp(t,n),T=(y,M)=>{y&&hi(y,i,9,M)},E=(y,M)=>{const I=M[1];T(y,M),st(y)?y.every(U=>U.length<=1)&&I():y.length<=1&&I()},P={mode:o,persisted:a,beforeEnter(y){let M=l;if(!t.isMounted)if(r)M=p||l;else return;y[xi]&&y[xi](!0);const I=A[g];I&&Gs(n,I)&&I.el[xi]&&I.el[xi](),T(M,[y])},enter(y){if(A[g]===n)return;let M=c,I=u,U=h;if(!t.isMounted)if(r)M=d||c,I=x||u,U=S||h;else return;let z=!1;y[uo]=$=>{z||(z=!0,$?T(U,[y]):T(I,[y]),P.delayedLeave&&P.delayedLeave(),y[uo]=void 0)};const Y=y[uo].bind(null,!1);M?E(M,[y,Y]):Y()},leave(y,M){const I=String(n.key);if(y[uo]&&y[uo](!0),t.isUnmounting)return M();T(f,[y]);let U=!1;y[xi]=Y=>{U||(U=!0,M(),Y?T(_,[y]):T(v,[y]),y[xi]=void 0,A[I]===n&&delete A[I])};const z=y[xi].bind(null,!1);A[I]=n,m?E(m,[y,z]):z()},clone(y){const M=zc(y,e,t,i,s);return s&&s(M),M}};return P}function Ol(n){if(wl(n))return n=Es(n),n.children=null,n}function Ih(n){if(!wl(n))return yp(n.type)&&n.children?Sp(n.children):n;if(n.component)return n.component.subTree;const{shapeFlag:e,children:t}=n;if(t){if(e&16)return t[0];if(e&32&&lt(t.default))return t.default()}}function Ho(n,e){n.shapeFlag&6&&n.component?(n.transition=e,Ho(n.component.subTree,e)):n.shapeFlag&128?(n.ssContent.transition=e.clone(n.ssContent),n.ssFallback.transition=e.clone(n.ssFallback)):n.transition=e}function Ep(n,e=!1,t){let i=[],s=0;for(let r=0;r<n.length;r++){let o=n[r];const a=t==null?o.key:String(t)+String(o.key!=null?o.key:r);o.type===gn?(o.patchFlag&128&&s++,i=i.concat(Ep(o.children,e,a))):(e||o.type!==_n)&&i.push(a!=null?Es(o,{key:a}):o)}if(s>1)for(let r=0;r<i.length;r++)i[r].patchFlag=-2;return i}function di(n,e){return lt(n)?Zt({name:n.name},e,{setup:n}):n}function Tp(n){n.ids=[n.ids[0]+n.ids[2]+++"-",0,0]}function Uh(n,e){let t;return!!((t=Object.getOwnPropertyDescriptor(n,e))&&!t.configurable)}const tl=new WeakMap;function Lo(n,e,t,i,s=!1){if(st(n)){n.forEach((_,p)=>Lo(_,e&&(st(e)?e[p]:e),t,i,s));return}if(kr(i)&&!s){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&Lo(n,e,t,i.component.subTree);return}const r=i.shapeFlag&4?Cl(i.component):i.el,o=s?null:r,{i:a,r:l}=n,c=e&&e.r,u=a.refs===Pt?a.refs={}:a.refs,h=a.setupState,f=xt(h),m=h===Pt?Vd:_=>Uh(u,_)?!1:wt(f,_),v=(_,p)=>!(p&&Uh(u,p));if(c!=null&&c!==l){if(Fh(e),Gt(c))u[c]=null,m(c)&&(h[c]=null);else if(yn(c)){const _=e;v(c,_.k)&&(c.value=null),_.k&&(u[_.k]=null)}}if(lt(l))Ko(l,a,12,[o,u]);else{const _=Gt(l),p=yn(l);if(_||p){const d=()=>{if(n.f){const x=_?m(l)?h[l]:u[l]:v()||!n.k?l.value:u[n.k];if(s)st(x)&&Wu(x,r);else if(st(x))x.includes(r)||x.push(r);else if(_)u[l]=[r],m(l)&&(h[l]=u[l]);else{const S=[r];v(l,n.k)&&(l.value=S),n.k&&(u[n.k]=S)}}else _?(u[l]=o,m(l)&&(h[l]=o)):p&&(v(l,n.k)&&(l.value=o),n.k&&(u[n.k]=o))};if(o){const x=()=>{d(),tl.delete(n)};x.id=-1,tl.set(n,x),Dn(x,t)}else Fh(n),d()}}}function Fh(n){const e=tl.get(n);e&&(e.flags|=8,tl.delete(n))}xl().requestIdleCallback;xl().cancelIdleCallback;const kr=n=>!!n.type.__asyncLoader,wl=n=>n.type.__isKeepAlive;function rv(n,e){Ap(n,"a",e)}function ov(n,e){Ap(n,"da",e)}function Ap(n,e,t=An){const i=n.__wdc||(n.__wdc=()=>{let s=t;for(;s;){if(s.isDeactivated)return;s=s.parent}return n()});if(El(e,i,t),t){let s=t.parent;for(;s&&s.parent;)wl(s.parent.vnode)&&av(i,e,t,s),s=s.parent}}function av(n,e,t,i){const s=El(e,n,i,!0);Jn(()=>{Wu(i[e],s)},t)}function El(n,e,t=An,i=!1){if(t){const s=t[n]||(t[n]=[]),r=e.__weh||(e.__weh=(...o)=>{Ki();const a=Zo(t),l=hi(e,t,n,o);return a(),Zi(),l});return i?s.unshift(r):s.push(r),r}}const ns=n=>(e,t=An)=>{(!Wo||n==="sp")&&El(n,(...i)=>e(...i),t)},lv=ns("bm"),Nn=ns("m"),cv=ns("bu"),uv=ns("u"),th=ns("bum"),Jn=ns("um"),hv=ns("sp"),fv=ns("rtg"),dv=ns("rtc");function pv(n,e=An){El("ec",n,e)}const mv=Symbol.for("v-ndc");function gv(n,e,t,i){let s;const r=t,o=st(n);if(o||Gt(n)){const a=o&&Zs(n);let l=!1,c=!1;a&&(l=!jn(n),c=Ji(n),n=Ml(n)),s=new Array(n.length);for(let u=0,h=n.length;u<h;u++)s[u]=e(l?c?Xr(ui(n[u])):ui(n[u]):n[u],u,void 0,r)}else if(typeof n=="number"){s=new Array(n);for(let a=0;a<n;a++)s[a]=e(a+1,a,void 0,r)}else if(Et(n))if(n[Symbol.iterator])s=Array.from(n,(a,l)=>e(a,l,void 0,r));else{const a=Object.keys(n);s=new Array(a.length);for(let l=0,c=a.length;l<c;l++){const u=a[l];s[l]=e(n[u],u,l,r)}}else s=[];return s}function Hc(n,e,t={},i,s){if(xn.ce||xn.parent&&kr(xn.parent)&&xn.parent.ce){const c=Object.keys(t).length>0;return e!=="default"&&(t.name=e),it(),Vt(gn,null,[Bt("slot",t,i)],c?-2:64)}let r=n[e];r&&r._c&&(r._d=!1),it();const o=r&&Cp(r(t)),a=t.key||o&&o.key,l=Vt(gn,{key:(a&&!ci(a)?a:`_${e}`)+(!o&&i?"_fb":"")},o||[],o&&n._===1?64:-2);return r&&r._c&&(r._d=!0),l}function Cp(n){return n.some(e=>Go(e)?!(e.type===_n||e.type===gn&&!Cp(e.children)):!0)?n:null}const Vc=n=>n?jp(n)?Cl(n):Vc(n.parent):null,Io=Zt(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>Vc(n.parent),$root:n=>Vc(n.root),$host:n=>n.ce,$emit:n=>n.emit,$options:n=>Pp(n),$forceUpdate:n=>n.f||(n.f=()=>{eh(n.update)}),$nextTick:n=>n.n||(n.n=Mn.bind(n.proxy)),$watch:n=>ev.bind(n)}),Bl=(n,e)=>n!==Pt&&!n.__isScriptSetup&&wt(n,e),vv={get({_:n},e){if(e==="__v_skip")return!0;const{ctx:t,setupState:i,data:s,props:r,accessCache:o,type:a,appContext:l}=n;if(e[0]!=="$"){const f=o[e];if(f!==void 0)switch(f){case 1:return i[e];case 2:return s[e];case 4:return t[e];case 3:return r[e]}else{if(Bl(i,e))return o[e]=1,i[e];if(s!==Pt&&wt(s,e))return o[e]=2,s[e];if(wt(r,e))return o[e]=3,r[e];if(t!==Pt&&wt(t,e))return o[e]=4,t[e];Gc&&(o[e]=0)}}const c=Io[e];let u,h;if(c)return e==="$attrs"&&mn(n.attrs,"get",""),c(n);if((u=a.__cssModules)&&(u=u[e]))return u;if(t!==Pt&&wt(t,e))return o[e]=4,t[e];if(h=l.config.globalProperties,wt(h,e))return h[e]},set({_:n},e,t){const{data:i,setupState:s,ctx:r}=n;return Bl(s,e)?(s[e]=t,!0):i!==Pt&&wt(i,e)?(i[e]=t,!0):wt(n.props,e)||e[0]==="$"&&e.slice(1)in n?!1:(r[e]=t,!0)},has({_:{data:n,setupState:e,accessCache:t,ctx:i,appContext:s,props:r,type:o}},a){let l;return!!(t[a]||n!==Pt&&a[0]!=="$"&&wt(n,a)||Bl(e,a)||wt(r,a)||wt(i,a)||wt(Io,a)||wt(s.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(n,e,t){return t.get!=null?n._.accessCache[e]=0:wt(t,"value")&&this.set(n,e,t.value,null),Reflect.defineProperty(n,e,t)}};function Nh(n){return st(n)?n.reduce((e,t)=>(e[t]=null,e),{}):n}let Gc=!0;function _v(n){const e=Pp(n),t=n.proxy,i=n.ctx;Gc=!1,e.beforeCreate&&Oh(e.beforeCreate,n,"bc");const{data:s,computed:r,methods:o,watch:a,provide:l,inject:c,created:u,beforeMount:h,mounted:f,beforeUpdate:m,updated:v,activated:_,deactivated:p,beforeDestroy:d,beforeUnmount:x,destroyed:S,unmounted:g,render:A,renderTracked:T,renderTriggered:E,errorCaptured:P,serverPrefetch:y,expose:M,inheritAttrs:I,components:U,directives:z,filters:Y}=e;if(c&&xv(c,i,null),o)for(const Q in o){const V=o[Q];lt(V)&&(i[Q]=V.bind(t))}if(s){const Q=s.call(t,t);Et(Q)&&(n.data=Or(Q))}if(Gc=!0,r)for(const Q in r){const V=r[Q],ie=lt(V)?V.bind(t,t):lt(V.get)?V.get.bind(t,t):Ti,B=!lt(V)&&lt(V.set)?V.set.bind(t):Ti,j=at({get:ie,set:B});Object.defineProperty(i,Q,{enumerable:!0,configurable:!0,get:()=>j.value,set:Z=>j.value=Z})}if(a)for(const Q in a)Rp(a[Q],i,t,Q);if(l){const Q=lt(l)?l.call(t):l;Reflect.ownKeys(Q).forEach(V=>{kc(V,Q[V])})}u&&Oh(u,n,"c");function q(Q,V){st(V)?V.forEach(ie=>Q(ie.bind(t))):V&&Q(V.bind(t))}if(q(lv,h),q(Nn,f),q(cv,m),q(uv,v),q(rv,_),q(ov,p),q(pv,P),q(dv,T),q(fv,E),q(th,x),q(Jn,g),q(hv,y),st(M))if(M.length){const Q=n.exposed||(n.exposed={});M.forEach(V=>{Object.defineProperty(Q,V,{get:()=>t[V],set:ie=>t[V]=ie,enumerable:!0})})}else n.exposed||(n.exposed={});A&&n.render===Ti&&(n.render=A),I!=null&&(n.inheritAttrs=I),U&&(n.components=U),z&&(n.directives=z),y&&Tp(n)}function xv(n,e,t=Ti){st(n)&&(n=Wc(n));for(const i in n){const s=n[i];let r;Et(s)?"default"in s?r=Xi(s.from||i,s.default,!0):r=Xi(s.from||i):r=Xi(s),yn(r)?Object.defineProperty(e,i,{enumerable:!0,configurable:!0,get:()=>r.value,set:o=>r.value=o}):e[i]=r}}function Oh(n,e,t){hi(st(n)?n.map(i=>i.bind(e.proxy)):n.bind(e.proxy),e,t)}function Rp(n,e,t,i){let s=i.includes(".")?xp(t,i):()=>t[i];if(Gt(n)){const r=e[n];lt(r)&&Qe(s,r)}else if(lt(n))Qe(s,n.bind(t));else if(Et(n))if(st(n))n.forEach(r=>Rp(r,e,t,i));else{const r=lt(n.handler)?n.handler.bind(t):e[n.handler];lt(r)&&Qe(s,r,n)}}function Pp(n){const e=n.type,{mixins:t,extends:i}=e,{mixins:s,optionsCache:r,config:{optionMergeStrategies:o}}=n.appContext,a=r.get(e);let l;return a?l=a:!s.length&&!t&&!i?l=e:(l={},s.length&&s.forEach(c=>nl(l,c,o,!0)),nl(l,e,o)),Et(e)&&r.set(e,l),l}function nl(n,e,t,i=!1){const{mixins:s,extends:r}=e;r&&nl(n,r,t,!0),s&&s.forEach(o=>nl(n,o,t,!0));for(const o in e)if(!(i&&o==="expose")){const a=yv[o]||t&&t[o];n[o]=a?a(n[o],e[o]):e[o]}return n}const yv={data:Bh,props:kh,emits:kh,methods:To,computed:To,beforeCreate:wn,created:wn,beforeMount:wn,mounted:wn,beforeUpdate:wn,updated:wn,beforeDestroy:wn,beforeUnmount:wn,destroyed:wn,unmounted:wn,activated:wn,deactivated:wn,errorCaptured:wn,serverPrefetch:wn,components:To,directives:To,watch:bv,provide:Bh,inject:Mv};function Bh(n,e){return e?n?function(){return Zt(lt(n)?n.call(this,this):n,lt(e)?e.call(this,this):e)}:e:n}function Mv(n,e){return To(Wc(n),Wc(e))}function Wc(n){if(st(n)){const e={};for(let t=0;t<n.length;t++)e[n[t]]=n[t];return e}return n}function wn(n,e){return n?[...new Set([].concat(n,e))]:e}function To(n,e){return n?Zt(Object.create(null),n,e):e}function kh(n,e){return n?st(n)&&st(e)?[...new Set([...n,...e])]:Zt(Object.create(null),Nh(n),Nh(e??{})):e}function bv(n,e){if(!n)return e;if(!e)return n;const t=Zt(Object.create(null),n);for(const i in e)t[i]=wn(n[i],e[i]);return t}function Dp(){return{app:null,config:{isNativeTag:Vd,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Sv=0;function wv(n,e){return function(i,s=null){lt(i)||(i=Zt({},i)),s!=null&&!Et(s)&&(s=null);const r=Dp(),o=new WeakSet,a=[];let l=!1;const c=r.app={_uid:Sv++,_component:i,_props:s,_container:null,_context:r,_instance:null,version:n0,get config(){return r.config},set config(u){},use(u,...h){return o.has(u)||(u&&lt(u.install)?(o.add(u),u.install(c,...h)):lt(u)&&(o.add(u),u(c,...h))),c},mixin(u){return r.mixins.includes(u)||r.mixins.push(u),c},component(u,h){return h?(r.components[u]=h,c):r.components[u]},directive(u,h){return h?(r.directives[u]=h,c):r.directives[u]},mount(u,h,f){if(!l){const m=c._ceVNode||Bt(i,s);return m.appContext=r,f===!0?f="svg":f===!1&&(f=void 0),n(m,u,f),l=!0,c._container=u,u.__vue_app__=c,Cl(m.component)}},onUnmount(u){a.push(u)},unmount(){l&&(hi(a,c._instance,16),n(null,c._container),delete c._container.__vue_app__)},provide(u,h){return r.provides[u]=h,c},runWithContext(u){const h=zr;zr=c;try{return u()}finally{zr=h}}};return c}}let zr=null;const Ev=(n,e)=>e==="modelValue"||e==="model-value"?n.modelModifiers:n[`${e}Modifiers`]||n[`${ai(e)}Modifiers`]||n[`${As(e)}Modifiers`];function Tv(n,e,...t){if(n.isUnmounted)return;const i=n.vnode.props||Pt;let s=t;const r=e.startsWith("update:"),o=r&&Ev(i,e.slice(7));o&&(o.trim&&(s=t.map(u=>Gt(u)?u.trim():u)),o.number&&(s=t.map(_l)));let a,l=i[a=Ll(e)]||i[a=Ll(ai(e))];!l&&r&&(l=i[a=Ll(As(e))]),l&&hi(l,n,6,s);const c=i[a+"Once"];if(c){if(!n.emitted)n.emitted={};else if(n.emitted[a])return;n.emitted[a]=!0,hi(c,n,6,s)}}const Av=new WeakMap;function Lp(n,e,t=!1){const i=t?Av:e.emitsCache,s=i.get(n);if(s!==void 0)return s;const r=n.emits;let o={},a=!1;if(!lt(n)){const l=c=>{const u=Lp(c,e,!0);u&&(a=!0,Zt(o,u))};!t&&e.mixins.length&&e.mixins.forEach(l),n.extends&&l(n.extends),n.mixins&&n.mixins.forEach(l)}return!r&&!a?(Et(n)&&i.set(n,null),null):(st(r)?r.forEach(l=>o[l]=null):Zt(o,r),Et(n)&&i.set(n,o),o)}function Tl(n,e){return!n||!ml(e)?!1:(e=e.slice(2).replace(/Once$/,""),wt(n,e[0].toLowerCase()+e.slice(1))||wt(n,As(e))||wt(n,e))}function zh(n){const{type:e,vnode:t,proxy:i,withProxy:s,propsOptions:[r],slots:o,attrs:a,emit:l,render:c,renderCache:u,props:h,data:f,setupState:m,ctx:v,inheritAttrs:_}=n,p=el(n);let d,x;try{if(t.shapeFlag&4){const g=s||i,A=g;d=Mi(c.call(A,g,u,h,m,f,v)),x=a}else{const g=e;d=Mi(g.length>1?g(h,{attrs:a,slots:o,emit:l}):g(h,null)),x=e.props?a:Cv(a)}}catch(g){Uo.length=0,Sl(g,n,1),d=Bt(_n)}let S=d;if(x&&_!==!1){const g=Object.keys(x),{shapeFlag:A}=S;g.length&&A&7&&(r&&g.some(gl)&&(x=Rv(x,r)),S=Es(S,x,!1,!0))}return t.dirs&&(S=Es(S,null,!1,!0),S.dirs=S.dirs?S.dirs.concat(t.dirs):t.dirs),t.transition&&Ho(S,t.transition),d=S,el(p),d}const Cv=n=>{let e;for(const t in n)(t==="class"||t==="style"||ml(t))&&((e||(e={}))[t]=n[t]);return e},Rv=(n,e)=>{const t={};for(const i in n)(!gl(i)||!(i.slice(9)in e))&&(t[i]=n[i]);return t};function Pv(n,e,t){const{props:i,children:s,component:r}=n,{props:o,children:a,patchFlag:l}=e,c=r.emitsOptions;if(e.dirs||e.transition)return!0;if(t&&l>=0){if(l&1024)return!0;if(l&16)return i?Hh(i,o,c):!!o;if(l&8){const u=e.dynamicProps;for(let h=0;h<u.length;h++){const f=u[h];if(Ip(o,i,f)&&!Tl(c,f))return!0}}}else return(s||a)&&(!a||!a.$stable)?!0:i===o?!1:i?o?Hh(i,o,c):!0:!!o;return!1}function Hh(n,e,t){const i=Object.keys(e);if(i.length!==Object.keys(n).length)return!0;for(let s=0;s<i.length;s++){const r=i[s];if(Ip(e,n,r)&&!Tl(t,r))return!0}return!1}function Ip(n,e,t){const i=n[t],s=e[t];return t==="style"&&Et(i)&&Et(s)?!io(i,s):i!==s}function Dv({vnode:n,parent:e,suspense:t},i){for(;e;){const s=e.subTree;if(s.suspense&&s.suspense.activeBranch===n&&(s.suspense.vnode.el=s.el=i,n=s),s===n)(n=e.vnode).el=i,e=e.parent;else break}t&&t.activeBranch===n&&(t.vnode.el=i)}const Up={},Fp=()=>Object.create(Up),Np=n=>Object.getPrototypeOf(n)===Up;function Lv(n,e,t,i=!1){const s={},r=Fp();n.propsDefaults=Object.create(null),Op(n,e,s,r);for(const o in n.propsOptions[0])o in s||(s[o]=void 0);t?n.props=i?s:bl(s):n.type.props?n.props=s:n.props=r,n.attrs=r}function Iv(n,e,t,i){const{props:s,attrs:r,vnode:{patchFlag:o}}=n,a=xt(s),[l]=n.propsOptions;let c=!1;if((i||o>0)&&!(o&16)){if(o&8){const u=n.vnode.dynamicProps;for(let h=0;h<u.length;h++){let f=u[h];if(Tl(n.emitsOptions,f))continue;const m=e[f];if(l)if(wt(r,f))m!==r[f]&&(r[f]=m,c=!0);else{const v=ai(f);s[v]=Xc(l,a,v,m,n,!1)}else m!==r[f]&&(r[f]=m,c=!0)}}}else{Op(n,e,s,r)&&(c=!0);let u;for(const h in a)(!e||!wt(e,h)&&((u=As(h))===h||!wt(e,u)))&&(l?t&&(t[h]!==void 0||t[u]!==void 0)&&(s[h]=Xc(l,a,h,void 0,n,!0)):delete s[h]);if(r!==a)for(const h in r)(!e||!wt(e,h))&&(delete r[h],c=!0)}c&&Vi(n.attrs,"set","")}function Op(n,e,t,i){const[s,r]=n.propsOptions;let o=!1,a;if(e)for(let l in e){if(Ro(l))continue;const c=e[l];let u;s&&wt(s,u=ai(l))?!r||!r.includes(u)?t[u]=c:(a||(a={}))[u]=c:Tl(n.emitsOptions,l)||(!(l in i)||c!==i[l])&&(i[l]=c,o=!0)}if(r){const l=xt(t),c=a||Pt;for(let u=0;u<r.length;u++){const h=r[u];t[h]=Xc(s,l,h,c[h],n,!wt(c,h))}}return o}function Xc(n,e,t,i,s,r){const o=n[t];if(o!=null){const a=wt(o,"default");if(a&&i===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&lt(l)){const{propsDefaults:c}=s;if(t in c)i=c[t];else{const u=Zo(s);i=c[t]=l.call(null,e),u()}}else i=l;s.ce&&s.ce._setProp(t,i)}o[0]&&(r&&!a?i=!1:o[1]&&(i===""||i===As(t))&&(i=!0))}return i}const Uv=new WeakMap;function Bp(n,e,t=!1){const i=t?Uv:e.propsCache,s=i.get(n);if(s)return s;const r=n.props,o={},a=[];let l=!1;if(!lt(n)){const u=h=>{l=!0;const[f,m]=Bp(h,e,!0);Zt(o,f),m&&a.push(...m)};!t&&e.mixins.length&&e.mixins.forEach(u),n.extends&&u(n.extends),n.mixins&&n.mixins.forEach(u)}if(!r&&!l)return Et(n)&&i.set(n,Fr),Fr;if(st(r))for(let u=0;u<r.length;u++){const h=ai(r[u]);Vh(h)&&(o[h]=Pt)}else if(r)for(const u in r){const h=ai(u);if(Vh(h)){const f=r[u],m=o[h]=st(f)||lt(f)?{type:f}:Zt({},f),v=m.type;let _=!1,p=!0;if(st(v))for(let d=0;d<v.length;++d){const x=v[d],S=lt(x)&&x.name;if(S==="Boolean"){_=!0;break}else S==="String"&&(p=!1)}else _=lt(v)&&v.name==="Boolean";m[0]=_,m[1]=p,(_||wt(m,"default"))&&a.push(h)}}const c=[o,a];return Et(n)&&i.set(n,c),c}function Vh(n){return n[0]!=="$"&&!Ro(n)}const nh=n=>n==="_"||n==="_ctx"||n==="$stable",ih=n=>st(n)?n.map(Mi):[Mi(n)],Fv=(n,e,t)=>{if(e._n)return e;const i=Vs((...s)=>ih(e(...s)),t);return i._c=!1,i},kp=(n,e,t)=>{const i=n._ctx;for(const s in n){if(nh(s))continue;const r=n[s];if(lt(r))e[s]=Fv(s,r,i);else if(r!=null){const o=ih(r);e[s]=()=>o}}},zp=(n,e)=>{const t=ih(e);n.slots.default=()=>t},Hp=(n,e,t)=>{for(const i in e)(t||!nh(i))&&(n[i]=e[i])},Nv=(n,e,t)=>{const i=n.slots=Fp();if(n.vnode.shapeFlag&32){const s=e._;s?(Hp(i,e,t),t&&$d(i,"_",s,!0)):kp(e,i)}else e&&zp(n,e)},Ov=(n,e,t)=>{const{vnode:i,slots:s}=n;let r=!0,o=Pt;if(i.shapeFlag&32){const a=e._;a?t&&a===1?r=!1:Hp(s,e,t):(r=!e.$stable,kp(e,s)),o=e}else e&&(zp(n,e),o={default:1});if(r)for(const a in s)!nh(a)&&o[a]==null&&delete s[a]},Dn=Vv;function Bv(n){return kv(n)}function kv(n,e){const t=xl();t.__VUE__=!0;const{insert:i,remove:s,patchProp:r,createElement:o,createText:a,createComment:l,setText:c,setElementText:u,parentNode:h,nextSibling:f,setScopeId:m=Ti,insertStaticContent:v}=n,_=(D,O,R,ge=null,re=null,se=null,ue=void 0,xe=null,fe=!!O.dynamicChildren)=>{if(D===O)return;D&&!Gs(D,O)&&(ge=ye(D),Z(D,re,se,!0),D=null),O.patchFlag===-2&&(fe=!1,O.dynamicChildren=null);const{type:w,ref:b,shapeFlag:L}=O;switch(w){case Al:p(D,O,R,ge);break;case _n:d(D,O,R,ge);break;case zl:D==null&&x(O,R,ge,ue);break;case gn:U(D,O,R,ge,re,se,ue,xe,fe);break;default:L&1?A(D,O,R,ge,re,se,ue,xe,fe):L&6?z(D,O,R,ge,re,se,ue,xe,fe):(L&64||L&128)&&w.process(D,O,R,ge,re,se,ue,xe,fe,Ge)}b!=null&&re?Lo(b,D&&D.ref,se,O||D,!O):b==null&&D&&D.ref!=null&&Lo(D.ref,null,se,D,!0)},p=(D,O,R,ge)=>{if(D==null)i(O.el=a(O.children),R,ge);else{const re=O.el=D.el;O.children!==D.children&&c(re,O.children)}},d=(D,O,R,ge)=>{D==null?i(O.el=l(O.children||""),R,ge):O.el=D.el},x=(D,O,R,ge)=>{[D.el,D.anchor]=v(D.children,O,R,ge,D.el,D.anchor)},S=({el:D,anchor:O},R,ge)=>{let re;for(;D&&D!==O;)re=f(D),i(D,R,ge),D=re;i(O,R,ge)},g=({el:D,anchor:O})=>{let R;for(;D&&D!==O;)R=f(D),s(D),D=R;s(O)},A=(D,O,R,ge,re,se,ue,xe,fe)=>{if(O.type==="svg"?ue="svg":O.type==="math"&&(ue="mathml"),D==null)T(O,R,ge,re,se,ue,xe,fe);else{const w=D.el&&D.el._isVueCE?D.el:null;try{w&&w._beginPatch(),y(D,O,re,se,ue,xe,fe)}finally{w&&w._endPatch()}}},T=(D,O,R,ge,re,se,ue,xe)=>{let fe,w;const{props:b,shapeFlag:L,transition:G,dirs:ee}=D;if(fe=D.el=o(D.type,se,b&&b.is,b),L&8?u(fe,D.children):L&16&&P(D.children,fe,null,ge,re,kl(D,se),ue,xe),ee&&Ps(D,null,ge,"created"),E(fe,D,D.scopeId,ue,ge),b){for(const Te in b)Te!=="value"&&!Ro(Te)&&r(fe,Te,null,b[Te],se,ge);"value"in b&&r(fe,"value",null,b.value,se),(w=b.onVnodeBeforeMount)&&gi(w,ge,D)}ee&&Ps(D,null,ge,"beforeMount");const ae=zv(re,G);ae&&G.beforeEnter(fe),i(fe,O,R),((w=b&&b.onVnodeMounted)||ae||ee)&&Dn(()=>{try{w&&gi(w,ge,D),ae&&G.enter(fe),ee&&Ps(D,null,ge,"mounted")}finally{}},re)},E=(D,O,R,ge,re)=>{if(R&&m(D,R),ge)for(let se=0;se<ge.length;se++)m(D,ge[se]);if(re){let se=re.subTree;if(O===se||Xp(se.type)&&(se.ssContent===O||se.ssFallback===O)){const ue=re.vnode;E(D,ue,ue.scopeId,ue.slotScopeIds,re.parent)}}},P=(D,O,R,ge,re,se,ue,xe,fe=0)=>{for(let w=fe;w<D.length;w++){const b=D[w]=xe?Hi(D[w]):Mi(D[w]);_(null,b,O,R,ge,re,se,ue,xe)}},y=(D,O,R,ge,re,se,ue)=>{const xe=O.el=D.el;let{patchFlag:fe,dynamicChildren:w,dirs:b}=O;fe|=D.patchFlag&16;const L=D.props||Pt,G=O.props||Pt;let ee;if(R&&Ds(R,!1),(ee=G.onVnodeBeforeUpdate)&&gi(ee,R,O,D),b&&Ps(O,D,R,"beforeUpdate"),R&&Ds(R,!0),(L.innerHTML&&G.innerHTML==null||L.textContent&&G.textContent==null)&&u(xe,""),w?M(D.dynamicChildren,w,xe,R,ge,kl(O,re),se):ue||V(D,O,xe,null,R,ge,kl(O,re),se,!1),fe>0){if(fe&16)I(xe,L,G,R,re);else if(fe&2&&L.class!==G.class&&r(xe,"class",null,G.class,re),fe&4&&r(xe,"style",L.style,G.style,re),fe&8){const ae=O.dynamicProps;for(let Te=0;Te<ae.length;Te++){const we=ae[Te],Ce=L[we],Ye=G[we];(Ye!==Ce||we==="value")&&r(xe,we,Ce,Ye,re,R)}}fe&1&&D.children!==O.children&&u(xe,O.children)}else!ue&&w==null&&I(xe,L,G,R,re);((ee=G.onVnodeUpdated)||b)&&Dn(()=>{ee&&gi(ee,R,O,D),b&&Ps(O,D,R,"updated")},ge)},M=(D,O,R,ge,re,se,ue)=>{for(let xe=0;xe<O.length;xe++){const fe=D[xe],w=O[xe],b=fe.el&&(fe.type===gn||!Gs(fe,w)||fe.shapeFlag&198)?h(fe.el):R;_(fe,w,b,null,ge,re,se,ue,!0)}},I=(D,O,R,ge,re)=>{if(O!==R){if(O!==Pt)for(const se in O)!Ro(se)&&!(se in R)&&r(D,se,O[se],null,re,ge);for(const se in R){if(Ro(se))continue;const ue=R[se],xe=O[se];ue!==xe&&se!=="value"&&r(D,se,xe,ue,re,ge)}"value"in R&&r(D,"value",O.value,R.value,re)}},U=(D,O,R,ge,re,se,ue,xe,fe)=>{const w=O.el=D?D.el:a(""),b=O.anchor=D?D.anchor:a("");let{patchFlag:L,dynamicChildren:G,slotScopeIds:ee}=O;ee&&(xe=xe?xe.concat(ee):ee),D==null?(i(w,R,ge),i(b,R,ge),P(O.children||[],R,b,re,se,ue,xe,fe)):L>0&&L&64&&G&&D.dynamicChildren&&D.dynamicChildren.length===G.length?(M(D.dynamicChildren,G,R,re,se,ue,xe),(O.key!=null||re&&O===re.subTree)&&Vp(D,O,!0)):V(D,O,R,b,re,se,ue,xe,fe)},z=(D,O,R,ge,re,se,ue,xe,fe)=>{O.slotScopeIds=xe,D==null?O.shapeFlag&512?re.ctx.activate(O,R,ge,ue,fe):Y(O,R,ge,re,se,ue,fe):$(D,O,fe)},Y=(D,O,R,ge,re,se,ue)=>{const xe=D.component=jv(D,ge,re);if(wl(D)&&(xe.ctx.renderer=Ge),Kv(xe,!1,ue),xe.asyncDep){if(re&&re.registerDep(xe,q,ue),!D.el){const fe=xe.subTree=Bt(_n);d(null,fe,O,R),D.placeholder=fe.el}}else q(xe,D,O,R,re,se,ue)},$=(D,O,R)=>{const ge=O.component=D.component;if(Pv(D,O,R))if(ge.asyncDep&&!ge.asyncResolved){Q(ge,O,R);return}else ge.next=O,ge.update();else O.el=D.el,ge.vnode=O},q=(D,O,R,ge,re,se,ue)=>{const xe=()=>{if(D.isMounted){let{next:L,bu:G,u:ee,parent:ae,vnode:Te}=D;{const H=Gp(D);if(H){L&&(L.el=Te.el,Q(D,L,ue)),H.asyncDep.then(()=>{Dn(()=>{D.isUnmounted||w()},re)});return}}let we=L,Ce;Ds(D,!1),L?(L.el=Te.el,Q(D,L,ue)):L=Te,G&&Ha(G),(Ce=L.props&&L.props.onVnodeBeforeUpdate)&&gi(Ce,ae,L,Te),Ds(D,!0);const Ye=zh(D),N=D.subTree;D.subTree=Ye,_(N,Ye,h(N.el),ye(N),D,re,se),L.el=Ye.el,we===null&&Dv(D,Ye.el),ee&&Dn(ee,re),(Ce=L.props&&L.props.onVnodeUpdated)&&Dn(()=>gi(Ce,ae,L,Te),re)}else{let L;const{el:G,props:ee}=O,{bm:ae,m:Te,parent:we,root:Ce,type:Ye}=D,N=kr(O);Ds(D,!1),ae&&Ha(ae),!N&&(L=ee&&ee.onVnodeBeforeMount)&&gi(L,we,O),Ds(D,!0);{Ce.ce&&Ce.ce._hasShadowRoot()&&Ce.ce._injectChildStyle(Ye,D.parent?D.parent.type:void 0);const H=D.subTree=zh(D);_(null,H,R,ge,D,re,se),O.el=H.el}if(Te&&Dn(Te,re),!N&&(L=ee&&ee.onVnodeMounted)){const H=O;Dn(()=>gi(L,we,H),re)}(O.shapeFlag&256||we&&kr(we.vnode)&&we.vnode.shapeFlag&256)&&D.a&&Dn(D.a,re),D.isMounted=!0,O=R=ge=null}};D.scope.on();const fe=D.effect=new Jd(xe);D.scope.off();const w=D.update=fe.run.bind(fe),b=D.job=fe.runIfDirty.bind(fe);b.i=D,b.id=D.uid,fe.scheduler=()=>eh(b),Ds(D,!0),w()},Q=(D,O,R)=>{O.component=D;const ge=D.vnode.props;D.vnode=O,D.next=null,Iv(D,O.props,ge,R),Ov(D,O.children,R),Ki(),Lh(D),Zi()},V=(D,O,R,ge,re,se,ue,xe,fe=!1)=>{const w=D&&D.children,b=D?D.shapeFlag:0,L=O.children,{patchFlag:G,shapeFlag:ee}=O;if(G>0){if(G&128){B(w,L,R,ge,re,se,ue,xe,fe);return}else if(G&256){ie(w,L,R,ge,re,se,ue,xe,fe);return}}ee&8?(b&16&&be(w,re,se),L!==w&&u(R,L)):b&16?ee&16?B(w,L,R,ge,re,se,ue,xe,fe):be(w,re,se,!0):(b&8&&u(R,""),ee&16&&P(L,R,ge,re,se,ue,xe,fe))},ie=(D,O,R,ge,re,se,ue,xe,fe)=>{D=D||Fr,O=O||Fr;const w=D.length,b=O.length,L=Math.min(w,b);let G;for(G=0;G<L;G++){const ee=O[G]=fe?Hi(O[G]):Mi(O[G]);_(D[G],ee,R,null,re,se,ue,xe,fe)}w>b?be(D,re,se,!0,!1,L):P(O,R,ge,re,se,ue,xe,fe,L)},B=(D,O,R,ge,re,se,ue,xe,fe)=>{let w=0;const b=O.length;let L=D.length-1,G=b-1;for(;w<=L&&w<=G;){const ee=D[w],ae=O[w]=fe?Hi(O[w]):Mi(O[w]);if(Gs(ee,ae))_(ee,ae,R,null,re,se,ue,xe,fe);else break;w++}for(;w<=L&&w<=G;){const ee=D[L],ae=O[G]=fe?Hi(O[G]):Mi(O[G]);if(Gs(ee,ae))_(ee,ae,R,null,re,se,ue,xe,fe);else break;L--,G--}if(w>L){if(w<=G){const ee=G+1,ae=ee<b?O[ee].el:ge;for(;w<=G;)_(null,O[w]=fe?Hi(O[w]):Mi(O[w]),R,ae,re,se,ue,xe,fe),w++}}else if(w>G)for(;w<=L;)Z(D[w],re,se,!0),w++;else{const ee=w,ae=w,Te=new Map;for(w=ae;w<=G;w++){const Me=O[w]=fe?Hi(O[w]):Mi(O[w]);Me.key!=null&&Te.set(Me.key,w)}let we,Ce=0;const Ye=G-ae+1;let N=!1,H=0;const oe=new Array(Ye);for(w=0;w<Ye;w++)oe[w]=0;for(w=ee;w<=L;w++){const Me=D[w];if(Ce>=Ye){Z(Me,re,se,!0);continue}let Ne;if(Me.key!=null)Ne=Te.get(Me.key);else for(we=ae;we<=G;we++)if(oe[we-ae]===0&&Gs(Me,O[we])){Ne=we;break}Ne===void 0?Z(Me,re,se,!0):(oe[Ne-ae]=w+1,Ne>=H?H=Ne:N=!0,_(Me,O[Ne],R,null,re,se,ue,xe,fe),Ce++)}const Ae=N?Hv(oe):Fr;for(we=Ae.length-1,w=Ye-1;w>=0;w--){const Me=ae+w,Ne=O[Me],Fe=O[Me+1],We=Me+1<b?Fe.el||Wp(Fe):ge;oe[w]===0?_(null,Ne,R,We,re,se,ue,xe,fe):N&&(we<0||w!==Ae[we]?j(Ne,R,We,2):we--)}}},j=(D,O,R,ge,re=null)=>{const{el:se,type:ue,transition:xe,children:fe,shapeFlag:w}=D;if(w&6){j(D.component.subTree,O,R,ge);return}if(w&128){D.suspense.move(O,R,ge);return}if(w&64){ue.move(D,O,R,Ge);return}if(ue===gn){i(se,O,R);for(let L=0;L<fe.length;L++)j(fe[L],O,R,ge);i(D.anchor,O,R);return}if(ue===zl){S(D,O,R);return}if(ge!==2&&w&1&&xe)if(ge===0)xe.beforeEnter(se),i(se,O,R),Dn(()=>xe.enter(se),re);else{const{leave:L,delayLeave:G,afterLeave:ee}=xe,ae=()=>{D.ctx.isUnmounted?s(se):i(se,O,R)},Te=()=>{se._isLeaving&&se[xi](!0),L(se,()=>{ae(),ee&&ee()})};G?G(se,ae,Te):Te()}else i(se,O,R)},Z=(D,O,R,ge=!1,re=!1)=>{const{type:se,props:ue,ref:xe,children:fe,dynamicChildren:w,shapeFlag:b,patchFlag:L,dirs:G,cacheIndex:ee,memo:ae}=D;if(L===-2&&(re=!1),xe!=null&&(Ki(),Lo(xe,null,R,D,!0),Zi()),ee!=null&&(O.renderCache[ee]=void 0),b&256){O.ctx.deactivate(D);return}const Te=b&1&&G,we=!kr(D);let Ce;if(we&&(Ce=ue&&ue.onVnodeBeforeUnmount)&&gi(Ce,O,D),b&6)pe(D.component,R,ge);else{if(b&128){D.suspense.unmount(R,ge);return}Te&&Ps(D,null,O,"beforeUnmount"),b&64?D.type.remove(D,O,R,Ge,ge):w&&!w.hasOnce&&(se!==gn||L>0&&L&64)?be(w,O,R,!1,!0):(se===gn&&L&384||!re&&b&16)&&be(fe,O,R),ge&&de(D)}const Ye=ae!=null&&ee==null;(we&&(Ce=ue&&ue.onVnodeUnmounted)||Te||Ye)&&Dn(()=>{Ce&&gi(Ce,O,D),Te&&Ps(D,null,O,"unmounted"),Ye&&(D.el=null)},R)},de=D=>{const{type:O,el:R,anchor:ge,transition:re}=D;if(O===gn){ne(R,ge);return}if(O===zl){g(D);return}const se=()=>{s(R),re&&!re.persisted&&re.afterLeave&&re.afterLeave()};if(D.shapeFlag&1&&re&&!re.persisted){const{leave:ue,delayLeave:xe}=re,fe=()=>ue(R,se);xe?xe(D.el,se,fe):fe()}else se()},ne=(D,O)=>{let R;for(;D!==O;)R=f(D),s(D),D=R;s(O)},pe=(D,O,R)=>{const{bum:ge,scope:re,job:se,subTree:ue,um:xe,m:fe,a:w}=D;Gh(fe),Gh(w),ge&&Ha(ge),re.stop(),se&&(se.flags|=8,Z(ue,D,O,R)),xe&&Dn(xe,O),Dn(()=>{D.isUnmounted=!0},O)},be=(D,O,R,ge=!1,re=!1,se=0)=>{for(let ue=se;ue<D.length;ue++)Z(D[ue],O,R,ge,re)},ye=D=>{if(D.shapeFlag&6)return ye(D.component.subTree);if(D.shapeFlag&128)return D.suspense.next();const O=f(D.anchor||D.el),R=O&&O[tv];return R?f(R):O};let ke=!1;const He=(D,O,R)=>{let ge;D==null?O._vnode&&(Z(O._vnode,null,null,!0),ge=O._vnode.component):_(O._vnode||null,D,O,null,null,null,R),O._vnode=D,ke||(ke=!0,Lh(ge),mp(),ke=!1)},Ge={p:_,um:Z,m:j,r:de,mt:Y,mc:P,pc:V,pbc:M,n:ye,o:n};return{render:He,hydrate:void 0,createApp:wv(He)}}function kl({type:n,props:e},t){return t==="svg"&&n==="foreignObject"||t==="mathml"&&n==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:t}function Ds({effect:n,job:e},t){t?(n.flags|=32,e.flags|=4):(n.flags&=-33,e.flags&=-5)}function zv(n,e){return(!n||n&&!n.pendingBranch)&&e&&!e.persisted}function Vp(n,e,t=!1){const i=n.children,s=e.children;if(st(i)&&st(s))for(let r=0;r<i.length;r++){const o=i[r];let a=s[r];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=s[r]=Hi(s[r]),a.el=o.el),!t&&a.patchFlag!==-2&&Vp(o,a)),a.type===Al&&(a.patchFlag===-1&&(a=s[r]=Hi(a)),a.el=o.el),a.type===_n&&!a.el&&(a.el=o.el)}}function Hv(n){const e=n.slice(),t=[0];let i,s,r,o,a;const l=n.length;for(i=0;i<l;i++){const c=n[i];if(c!==0){if(s=t[t.length-1],n[s]<c){e[i]=s,t.push(i);continue}for(r=0,o=t.length-1;r<o;)a=r+o>>1,n[t[a]]<c?r=a+1:o=a;c<n[t[r]]&&(r>0&&(e[i]=t[r-1]),t[r]=i)}}for(r=t.length,o=t[r-1];r-- >0;)t[r]=o,o=e[o];return t}function Gp(n){const e=n.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:Gp(e)}function Gh(n){if(n)for(let e=0;e<n.length;e++)n[e].flags|=8}function Wp(n){if(n.placeholder)return n.placeholder;const e=n.component;return e?Wp(e.subTree):null}const Xp=n=>n.__isSuspense;function Vv(n,e){e&&e.pendingBranch?st(n)?e.effects.push(...n):e.effects.push(n):Zg(n)}const gn=Symbol.for("v-fgt"),Al=Symbol.for("v-txt"),_n=Symbol.for("v-cmt"),zl=Symbol.for("v-stc"),Uo=[];let Vn=null;function it(n=!1){Uo.push(Vn=n?null:[])}function Gv(){Uo.pop(),Vn=Uo[Uo.length-1]||null}let Vo=1;function il(n,e=!1){Vo+=n,n<0&&Vn&&e&&(Vn.hasOnce=!0)}function Yp(n){return n.dynamicChildren=Vo>0?Vn||Fr:null,Gv(),Vo>0&&Vn&&Vn.push(n),n}function yt(n,e,t,i,s,r){return Yp(Ue(n,e,t,i,s,r,!0))}function Vt(n,e,t,i,s){return Yp(Bt(n,e,t,i,s,!0))}function Go(n){return n?n.__v_isVNode===!0:!1}function Gs(n,e){return n.type===e.type&&n.key===e.key}const $p=({key:n})=>n??null,Va=({ref:n,ref_key:e,ref_for:t})=>(typeof n=="number"&&(n=""+n),n!=null?Gt(n)||yn(n)||lt(n)?{i:xn,r:n,k:e,f:!!t}:n:null);function Ue(n,e=null,t=null,i=0,s=null,r=n===gn?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:n,props:e,key:e&&$p(e),ref:e&&Va(e),scopeId:vp,slotScopeIds:null,children:t,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:i,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:xn};return a?(sh(l,t),r&128&&n.normalize(l)):t&&(l.shapeFlag|=Gt(t)?8:16),Vo>0&&!o&&Vn&&(l.patchFlag>0||r&6)&&l.patchFlag!==32&&Vn.push(l),l}const Bt=Wv;function Wv(n,e=null,t=null,i=0,s=null,r=!1){if((!n||n===mv)&&(n=_n),Go(n)){const a=Es(n,e,!0);return t&&sh(a,t),Vo>0&&!r&&Vn&&(a.shapeFlag&6?Vn[Vn.indexOf(n)]=a:Vn.push(a)),a.patchFlag=-2,a}if(e0(n)&&(n=n.__vccOpts),e){e=Xv(e);let{class:a,style:l}=e;a&&!Gt(a)&&(e.class=Kt(a)),Et(l)&&(Qu(l)&&!st(l)&&(l=Zt({},l)),e.style=Hn(l))}const o=Gt(n)?1:Xp(n)?128:yp(n)?64:Et(n)?4:lt(n)?2:0;return Ue(n,e,t,i,s,o,r,!0)}function Xv(n){return n?Qu(n)||Np(n)?Zt({},n):n:null}function Es(n,e,t=!1,i=!1){const{props:s,ref:r,patchFlag:o,children:a,transition:l}=n,c=e?Yv(s||{},e):s,u={__v_isVNode:!0,__v_skip:!0,type:n.type,props:c,key:c&&$p(c),ref:e&&e.ref?t&&r?st(r)?r.concat(Va(e)):[r,Va(e)]:Va(e):r,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:a,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:e&&n.type!==gn?o===-1?16:o|16:o,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:l,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&Es(n.ssContent),ssFallback:n.ssFallback&&Es(n.ssFallback),placeholder:n.placeholder,el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce};return l&&i&&Ho(u,l.clone(u)),u}function pn(n=" ",e=0){return Bt(Al,null,n,e)}function nn(n="",e=!1){return e?(it(),Vt(_n,null,n)):Bt(_n,null,n)}function Mi(n){return n==null||typeof n=="boolean"?Bt(_n):st(n)?Bt(gn,null,n.slice()):Go(n)?Hi(n):Bt(Al,null,String(n))}function Hi(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:Es(n)}function sh(n,e){let t=0;const{shapeFlag:i}=n;if(e==null)e=null;else if(st(e))t=16;else if(typeof e=="object")if(i&65){const s=e.default;s&&(s._c&&(s._d=!1),sh(n,s()),s._c&&(s._d=!0));return}else{t=32;const s=e._;!s&&!Np(e)?e._ctx=xn:s===3&&xn&&(xn.slots._===1?e._=1:(e._=2,n.patchFlag|=1024))}else lt(e)?(e={default:e,_ctx:xn},t=32):(e=String(e),i&64?(t=16,e=[pn(e)]):t=8);n.children=e,n.shapeFlag|=t}function Yv(...n){const e={};for(let t=0;t<n.length;t++){const i=n[t];for(const s in i)if(s==="class")e.class!==i.class&&(e.class=Kt([e.class,i.class]));else if(s==="style")e.style=Hn([e.style,i.style]);else if(ml(s)){const r=e[s],o=i[s];o&&r!==o&&!(st(r)&&r.includes(o))?e[s]=r?[].concat(r,o):o:o==null&&r==null&&!gl(s)&&(e[s]=o)}else s!==""&&(e[s]=i[s])}return e}function gi(n,e,t,i=null){hi(n,e,7,[t,i])}const $v=Dp();let qv=0;function jv(n,e,t){const i=n.type,s=(e?e.appContext:n.appContext)||$v,r={uid:qv++,vnode:n,type:i,parent:e,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Zd(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(s.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Bp(i,s),emitsOptions:Lp(i,s),emit:null,emitted:null,propsDefaults:Pt,inheritAttrs:i.inheritAttrs,ctx:Pt,data:Pt,props:Pt,attrs:Pt,slots:Pt,refs:Pt,setupState:Pt,setupContext:null,suspense:t,suspenseId:t?t.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=e?e.root:r,r.emit=Tv.bind(null,r),n.ce&&n.ce(r),r}let An=null;const qp=()=>An||xn;let sl,Yc;{const n=xl(),e=(t,i)=>{let s;return(s=n[t])||(s=n[t]=[]),s.push(i),r=>{s.length>1?s.forEach(o=>o(r)):s[0](r)}};sl=e("__VUE_INSTANCE_SETTERS__",t=>An=t),Yc=e("__VUE_SSR_SETTERS__",t=>Wo=t)}const Zo=n=>{const e=An;return sl(n),n.scope.on(),()=>{n.scope.off(),sl(e)}},Wh=()=>{An&&An.scope.off(),sl(null)};function jp(n){return n.vnode.shapeFlag&4}let Wo=!1;function Kv(n,e=!1,t=!1){e&&Yc(e);const{props:i,children:s}=n.vnode,r=jp(n);Lv(n,i,r,e),Nv(n,s,t||e);const o=r?Zv(n,e):void 0;return e&&Yc(!1),o}function Zv(n,e){const t=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,vv);const{setup:i}=t;if(i){Ki();const s=n.setupContext=i.length>1?Qv(n):null,r=Zo(n),o=Ko(i,n,0,[n.props,s]),a=Gd(o);if(Zi(),r(),(a||n.sp)&&!kr(n)&&Tp(n),a){if(o.then(Wh,Wh),e)return o.then(l=>{Xh(n,l)}).catch(l=>{Sl(l,n,0)});n.asyncDep=o}else Xh(n,o)}else Kp(n)}function Xh(n,e,t){lt(e)?n.type.__ssrInlineRender?n.ssrRender=e:n.render=e:Et(e)&&(n.setupState=fp(e)),Kp(n)}function Kp(n,e,t){const i=n.type;n.render||(n.render=i.render||Ti);{const s=Zo(n);Ki();try{_v(n)}finally{Zi(),s()}}}const Jv={get(n,e){return mn(n,"get",""),n[e]}};function Qv(n){const e=t=>{n.exposed=t||{}};return{attrs:new Proxy(n.attrs,Jv),slots:n.slots,emit:n.emit,expose:e}}function Cl(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy(fp(Hg(n.exposed)),{get(e,t){if(t in e)return e[t];if(t in Io)return Io[t](n)},has(e,t){return t in e||t in Io}})):n.proxy}function e0(n){return lt(n)&&"__vccOpts"in n}const at=(n,e)=>Yg(n,e,Wo);function t0(n,e,t){try{il(-1);const i=arguments.length;return i===2?Et(e)&&!st(e)?Go(e)?Bt(n,null,[e]):Bt(n,e):Bt(n,null,e):(i>3?t=Array.prototype.slice.call(arguments,2):i===3&&Go(t)&&(t=[t]),Bt(n,e,t))}finally{il(1)}}const n0="3.5.32";/**
* @vue/runtime-dom v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let $c;const Yh=typeof window<"u"&&window.trustedTypes;if(Yh)try{$c=Yh.createPolicy("vue",{createHTML:n=>n})}catch{}const Zp=$c?n=>$c.createHTML(n):n=>n,i0="http://www.w3.org/2000/svg",s0="http://www.w3.org/1998/Math/MathML",zi=typeof document<"u"?document:null,$h=zi&&zi.createElement("template"),r0={insert:(n,e,t)=>{e.insertBefore(n,t||null)},remove:n=>{const e=n.parentNode;e&&e.removeChild(n)},createElement:(n,e,t,i)=>{const s=e==="svg"?zi.createElementNS(i0,n):e==="mathml"?zi.createElementNS(s0,n):t?zi.createElement(n,{is:t}):zi.createElement(n);return n==="select"&&i&&i.multiple!=null&&s.setAttribute("multiple",i.multiple),s},createText:n=>zi.createTextNode(n),createComment:n=>zi.createComment(n),setText:(n,e)=>{n.nodeValue=e},setElementText:(n,e)=>{n.textContent=e},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>zi.querySelector(n),setScopeId(n,e){n.setAttribute(e,"")},insertStaticContent(n,e,t,i,s,r){const o=t?t.previousSibling:e.lastChild;if(s&&(s===r||s.nextSibling))for(;e.insertBefore(s.cloneNode(!0),t),!(s===r||!(s=s.nextSibling)););else{$h.innerHTML=Zp(i==="svg"?`<svg>${n}</svg>`:i==="mathml"?`<math>${n}</math>`:n);const a=$h.content;if(i==="svg"||i==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}e.insertBefore(a,t)}return[o?o.nextSibling:e.firstChild,t?t.previousSibling:e.lastChild]}},os="transition",ho="animation",Xo=Symbol("_vtc"),Jp={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},o0=Zt({},Mp,Jp),a0=n=>(n.displayName="Transition",n.props=o0,n),l0=a0((n,{slots:e})=>t0(sv,c0(n),e)),Ls=(n,e=[])=>{st(n)?n.forEach(t=>t(...e)):n&&n(...e)},qh=n=>n?st(n)?n.some(e=>e.length>1):n.length>1:!1;function c0(n){const e={};for(const U in n)U in Jp||(e[U]=n[U]);if(n.css===!1)return e;const{name:t="v",type:i,duration:s,enterFromClass:r=`${t}-enter-from`,enterActiveClass:o=`${t}-enter-active`,enterToClass:a=`${t}-enter-to`,appearFromClass:l=r,appearActiveClass:c=o,appearToClass:u=a,leaveFromClass:h=`${t}-leave-from`,leaveActiveClass:f=`${t}-leave-active`,leaveToClass:m=`${t}-leave-to`}=n,v=u0(s),_=v&&v[0],p=v&&v[1],{onBeforeEnter:d,onEnter:x,onEnterCancelled:S,onLeave:g,onLeaveCancelled:A,onBeforeAppear:T=d,onAppear:E=x,onAppearCancelled:P=S}=e,y=(U,z,Y,$)=>{U._enterCancelled=$,Is(U,z?u:a),Is(U,z?c:o),Y&&Y()},M=(U,z)=>{U._isLeaving=!1,Is(U,h),Is(U,m),Is(U,f),z&&z()},I=U=>(z,Y)=>{const $=U?E:x,q=()=>y(z,U,Y);Ls($,[z,q]),jh(()=>{Is(z,U?l:r),Di(z,U?u:a),qh($)||Kh(z,i,_,q)})};return Zt(e,{onBeforeEnter(U){Ls(d,[U]),Di(U,r),Di(U,o)},onBeforeAppear(U){Ls(T,[U]),Di(U,l),Di(U,c)},onEnter:I(!1),onAppear:I(!0),onLeave(U,z){U._isLeaving=!0;const Y=()=>M(U,z);Di(U,h),U._enterCancelled?(Di(U,f),Qh(U)):(Qh(U),Di(U,f)),jh(()=>{U._isLeaving&&(Is(U,h),Di(U,m),qh(g)||Kh(U,i,p,Y))}),Ls(g,[U,Y])},onEnterCancelled(U){y(U,!1,void 0,!0),Ls(S,[U])},onAppearCancelled(U){y(U,!0,void 0,!0),Ls(P,[U])},onLeaveCancelled(U){M(U),Ls(A,[U])}})}function u0(n){if(n==null)return null;if(Et(n))return[Hl(n.enter),Hl(n.leave)];{const e=Hl(n);return[e,e]}}function Hl(n){return pg(n)}function Di(n,e){e.split(/\s+/).forEach(t=>t&&n.classList.add(t)),(n[Xo]||(n[Xo]=new Set)).add(e)}function Is(n,e){e.split(/\s+/).forEach(i=>i&&n.classList.remove(i));const t=n[Xo];t&&(t.delete(e),t.size||(n[Xo]=void 0))}function jh(n){requestAnimationFrame(()=>{requestAnimationFrame(n)})}let h0=0;function Kh(n,e,t,i){const s=n._endId=++h0,r=()=>{s===n._endId&&i()};if(t!=null)return setTimeout(r,t);const{type:o,timeout:a,propCount:l}=f0(n,e);if(!o)return i();const c=o+"end";let u=0;const h=()=>{n.removeEventListener(c,f),r()},f=m=>{m.target===n&&++u>=l&&h()};setTimeout(()=>{u<l&&h()},a+1),n.addEventListener(c,f)}function f0(n,e){const t=window.getComputedStyle(n),i=v=>(t[v]||"").split(", "),s=i(`${os}Delay`),r=i(`${os}Duration`),o=Zh(s,r),a=i(`${ho}Delay`),l=i(`${ho}Duration`),c=Zh(a,l);let u=null,h=0,f=0;e===os?o>0&&(u=os,h=o,f=r.length):e===ho?c>0&&(u=ho,h=c,f=l.length):(h=Math.max(o,c),u=h>0?o>c?os:ho:null,f=u?u===os?r.length:l.length:0);const m=u===os&&/\b(?:transform|all)(?:,|$)/.test(i(`${os}Property`).toString());return{type:u,timeout:h,propCount:f,hasTransform:m}}function Zh(n,e){for(;n.length<e.length;)n=n.concat(n);return Math.max(...e.map((t,i)=>Jh(t)+Jh(n[i])))}function Jh(n){return n==="auto"?0:Number(n.slice(0,-1).replace(",","."))*1e3}function Qh(n){return(n?n.ownerDocument:document).body.offsetHeight}function d0(n,e,t){const i=n[Xo];i&&(e=(e?[e,...i]:[...i]).join(" ")),e==null?n.removeAttribute("class"):t?n.setAttribute("class",e):n.className=e}const rl=Symbol("_vod"),Qp=Symbol("_vsh"),ps={name:"show",beforeMount(n,{value:e},{transition:t}){n[rl]=n.style.display==="none"?"":n.style.display,t&&e?t.beforeEnter(n):fo(n,e)},mounted(n,{value:e},{transition:t}){t&&e&&t.enter(n)},updated(n,{value:e,oldValue:t},{transition:i}){!e!=!t&&(i?e?(i.beforeEnter(n),fo(n,!0),i.enter(n)):i.leave(n,()=>{fo(n,!1)}):fo(n,e))},beforeUnmount(n,{value:e}){fo(n,e)}};function fo(n,e){n.style.display=e?n[rl]:"none",n[Qp]=!e}const p0=Symbol(""),m0=/(?:^|;)\s*display\s*:/;function g0(n,e,t){const i=n.style,s=Gt(t);let r=!1;if(t&&!s){if(e)if(Gt(e))for(const o of e.split(";")){const a=o.slice(0,o.indexOf(":")).trim();t[a]==null&&Ga(i,a,"")}else for(const o in e)t[o]==null&&Ga(i,o,"");for(const o in t)o==="display"&&(r=!0),Ga(i,o,t[o])}else if(s){if(e!==t){const o=i[p0];o&&(t+=";"+o),i.cssText=t,r=m0.test(t)}}else e&&n.removeAttribute("style");rl in n&&(n[rl]=r?i.display:"",n[Qp]&&(i.display="none"))}const ef=/\s*!important$/;function Ga(n,e,t){if(st(t))t.forEach(i=>Ga(n,e,i));else if(t==null&&(t=""),e.startsWith("--"))n.setProperty(e,t);else{const i=v0(n,e);ef.test(t)?n.setProperty(As(i),t.replace(ef,""),"important"):n[i]=t}}const tf=["Webkit","Moz","ms"],Vl={};function v0(n,e){const t=Vl[e];if(t)return t;let i=ai(e);if(i!=="filter"&&i in n)return Vl[e]=i;i=Yd(i);for(let s=0;s<tf.length;s++){const r=tf[s]+i;if(r in n)return Vl[e]=r}return e}const nf="http://www.w3.org/1999/xlink";function sf(n,e,t,i,s,r=yg(e)){i&&e.startsWith("xlink:")?t==null?n.removeAttributeNS(nf,e.slice(6,e.length)):n.setAttributeNS(nf,e,t):t==null||r&&!qd(t)?n.removeAttribute(e):n.setAttribute(e,r?"":ci(t)?String(t):t)}function rf(n,e,t,i,s){if(e==="innerHTML"||e==="textContent"){t!=null&&(n[e]=e==="innerHTML"?Zp(t):t);return}const r=n.tagName;if(e==="value"&&r!=="PROGRESS"&&!r.includes("-")){const a=r==="OPTION"?n.getAttribute("value")||"":n.value,l=t==null?n.type==="checkbox"?"on":"":String(t);(a!==l||!("_value"in n))&&(n.value=l),t==null&&n.removeAttribute(e),n._value=t;return}let o=!1;if(t===""||t==null){const a=typeof n[e];a==="boolean"?t=qd(t):t==null&&a==="string"?(t="",o=!0):a==="number"&&(t=0,o=!0)}try{n[e]=t}catch{}o&&n.removeAttribute(s||e)}function vs(n,e,t,i){n.addEventListener(e,t,i)}function _0(n,e,t,i){n.removeEventListener(e,t,i)}const of=Symbol("_vei");function x0(n,e,t,i,s=null){const r=n[of]||(n[of]={}),o=r[e];if(i&&o)o.value=i;else{const[a,l]=y0(e);if(i){const c=r[e]=S0(i,s);vs(n,a,c,l)}else o&&(_0(n,a,o,l),r[e]=void 0)}}const af=/(?:Once|Passive|Capture)$/;function y0(n){let e;if(af.test(n)){e={};let i;for(;i=n.match(af);)n=n.slice(0,n.length-i[0].length),e[i[0].toLowerCase()]=!0}return[n[2]===":"?n.slice(3):As(n.slice(2)),e]}let Gl=0;const M0=Promise.resolve(),b0=()=>Gl||(M0.then(()=>Gl=0),Gl=Date.now());function S0(n,e){const t=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=t.attached)return;hi(w0(i,t.value),e,5,[i])};return t.value=n,t.attached=b0(),t}function w0(n,e){if(st(e)){const t=n.stopImmediatePropagation;return n.stopImmediatePropagation=()=>{t.call(n),n._stopped=!0},e.map(i=>s=>!s._stopped&&i&&i(s))}else return e}const lf=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,E0=(n,e,t,i,s,r)=>{const o=s==="svg";e==="class"?d0(n,i,o):e==="style"?g0(n,t,i):ml(e)?gl(e)||x0(n,e,t,i,r):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):T0(n,e,i,o))?(rf(n,e,i),!n.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&sf(n,e,i,o,r,e!=="value")):n._isVueCE&&(A0(n,e)||n._def.__asyncLoader&&(/[A-Z]/.test(e)||!Gt(i)))?rf(n,ai(e),i,r,e):(e==="true-value"?n._trueValue=i:e==="false-value"&&(n._falseValue=i),sf(n,e,i,o))};function T0(n,e,t,i){if(i)return!!(e==="innerHTML"||e==="textContent"||e in n&&lf(e)&&lt(t));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&n.tagName==="IFRAME"||e==="form"||e==="list"&&n.tagName==="INPUT"||e==="type"&&n.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const s=n.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return lf(e)&&Gt(t)?!1:e in n}function A0(n,e){const t=n._def.props;if(!t)return!1;const i=ai(e);return Array.isArray(t)?t.some(s=>ai(s)===i):Object.keys(t).some(s=>ai(s)===i)}const Yr=n=>{const e=n.props["onUpdate:modelValue"]||!1;return st(e)?t=>Ha(e,t):e};function C0(n){n.target.composing=!0}function cf(n){const e=n.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}const Yi=Symbol("_assign");function uf(n,e,t){return e&&(n=n.trim()),t&&(n=_l(n)),n}const em={created(n,{modifiers:{lazy:e,trim:t,number:i}},s){n[Yi]=Yr(s);const r=i||s.props&&s.props.type==="number";vs(n,e?"change":"input",o=>{o.target.composing||n[Yi](uf(n.value,t,r))}),(t||r)&&vs(n,"change",()=>{n.value=uf(n.value,t,r)}),e||(vs(n,"compositionstart",C0),vs(n,"compositionend",cf),vs(n,"change",cf))},mounted(n,{value:e}){n.value=e??""},beforeUpdate(n,{value:e,oldValue:t,modifiers:{lazy:i,trim:s,number:r}},o){if(n[Yi]=Yr(o),n.composing)return;const a=(r||n.type==="number")&&!/^0\d/.test(n.value)?_l(n.value):n.value,l=e??"";if(a===l)return;const c=n.getRootNode();(c instanceof Document||c instanceof ShadowRoot)&&c.activeElement===n&&n.type!=="range"&&(i&&e===t||s&&n.value.trim()===l)||(n.value=l)}},as={deep:!0,created(n,e,t){n[Yi]=Yr(t),vs(n,"change",()=>{const i=n._modelValue,s=Yo(n),r=n.checked,o=n[Yi];if(st(i)){const a=Yu(i,s),l=a!==-1;if(r&&!l)o(i.concat(s));else if(!r&&l){const c=[...i];c.splice(a,1),o(c)}}else if(no(i)){const a=new Set(i);r?a.add(s):a.delete(s),o(a)}else o(tm(n,r))})},mounted:hf,beforeUpdate(n,e,t){n[Yi]=Yr(t),hf(n,e,t)}};function hf(n,{value:e,oldValue:t},i){n._modelValue=e;let s;if(st(e))s=Yu(e,i.props.value)>-1;else if(no(e))s=e.has(i.props.value);else{if(e===t)return;s=io(e,tm(n,!0))}n.checked!==s&&(n.checked=s)}const R0={deep:!0,created(n,{value:e,modifiers:{number:t}},i){const s=no(e);vs(n,"change",()=>{const r=Array.prototype.filter.call(n.options,o=>o.selected).map(o=>t?_l(Yo(o)):Yo(o));n[Yi](n.multiple?s?new Set(r):r:r[0]),n._assigning=!0,Mn(()=>{n._assigning=!1})}),n[Yi]=Yr(i)},mounted(n,{value:e}){ff(n,e)},beforeUpdate(n,e,t){n[Yi]=Yr(t)},updated(n,{value:e}){n._assigning||ff(n,e)}};function ff(n,e){const t=n.multiple,i=st(e);if(!(t&&!i&&!no(e))){for(let s=0,r=n.options.length;s<r;s++){const o=n.options[s],a=Yo(o);if(t)if(i){const l=typeof a;l==="string"||l==="number"?o.selected=e.some(c=>String(c)===String(a)):o.selected=Yu(e,a)>-1}else o.selected=e.has(a);else if(io(Yo(o),e)){n.selectedIndex!==s&&(n.selectedIndex=s);return}}!t&&n.selectedIndex!==-1&&(n.selectedIndex=-1)}}function Yo(n){return"_value"in n?n._value:n.value}function tm(n,e){const t=e?"_trueValue":"_falseValue";return t in n?n[t]:e}const P0=["ctrl","shift","alt","meta"],D0={stop:n=>n.stopPropagation(),prevent:n=>n.preventDefault(),self:n=>n.target!==n.currentTarget,ctrl:n=>!n.ctrlKey,shift:n=>!n.shiftKey,alt:n=>!n.altKey,meta:n=>!n.metaKey,left:n=>"button"in n&&n.button!==0,middle:n=>"button"in n&&n.button!==1,right:n=>"button"in n&&n.button!==2,exact:(n,e)=>P0.some(t=>n[`${t}Key`]&&!e.includes(t))},Ys=(n,e)=>{if(!n)return n;const t=n._withMods||(n._withMods={}),i=e.join(".");return t[i]||(t[i]=(s,...r)=>{for(let o=0;o<e.length;o++){const a=D0[e[o]];if(a&&a(s,e))return}return n(s,...r)})},L0={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},df=(n,e)=>{const t=n._withKeys||(n._withKeys={}),i=e.join(".");return t[i]||(t[i]=s=>{if(!("key"in s))return;const r=As(s.key);if(e.some(o=>o===r||L0[o]===r))return n(s)})},I0=Zt({patchProp:E0},r0);let pf;function U0(){return pf||(pf=Bv(I0))}const F0=(...n)=>{const e=U0().createApp(...n),{mount:t}=e;return e.mount=i=>{const s=O0(i);if(!s)return;const r=e._component;!lt(r)&&!r.render&&!r.template&&(r.template=s.innerHTML),s.nodeType===1&&(s.textContent="");const o=t(s,!1,N0(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),o},e};function N0(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function O0(n){return Gt(n)?document.querySelector(n):n}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const rh="170",Hr={ROTATE:0,DOLLY:1,PAN:2},Lr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},B0=0,mf=1,k0=2,nm=1,z0=2,ki=3,Qi=0,Fn=1,ii=2,Ms=0,Vr=1,gf=2,vf=3,_f=4,H0=5,Ws=100,V0=101,G0=102,W0=103,X0=104,Y0=200,$0=201,q0=202,j0=203,qc=204,jc=205,K0=206,Z0=207,J0=208,Q0=209,e_=210,t_=211,n_=212,i_=213,s_=214,Kc=0,Zc=1,Jc=2,$r=3,Qc=4,eu=5,tu=6,nu=7,oh=0,r_=1,o_=2,bs=0,a_=1,l_=2,c_=3,u_=4,h_=5,f_=6,d_=7,im=300,qr=301,jr=302,iu=303,su=304,Rl=306,ru=1e3,$s=1001,ou=1002,Gn=1003,p_=1004,sa=1005,rn=1006,Wl=1007,xs=1008,es=1009,sm=1010,rm=1011,$o=1012,ah=1013,er=1014,Ei=1015,Jo=1016,lh=1017,ch=1018,Kr=1020,om=35902,am=1021,lm=1022,ri=1023,cm=1024,um=1025,Gr=1026,Zr=1027,uh=1028,hh=1029,hm=1030,fh=1031,dh=1033,Wa=33776,Xa=33777,Ya=33778,$a=33779,au=35840,lu=35841,cu=35842,uu=35843,hu=36196,fu=37492,du=37496,pu=37808,mu=37809,gu=37810,vu=37811,_u=37812,xu=37813,yu=37814,Mu=37815,bu=37816,Su=37817,wu=37818,Eu=37819,Tu=37820,Au=37821,qa=36492,Cu=36494,Ru=36495,fm=36283,Pu=36284,Du=36285,Lu=36286,m_=3200,g_=3201,dm=0,v_=1,_s="",ln="srgb",so="srgb-linear",Pl="linear",Ct="srgb",ur=7680,xf=519,__=512,x_=513,y_=514,pm=515,M_=516,b_=517,S_=518,w_=519,Iu=35044,yf="300 es",Wi=2e3,ol=2001;class ir{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Mf=1234567;const Fo=Math.PI/180,qo=180/Math.PI;function $i(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function vn(n,e,t){return Math.max(e,Math.min(t,n))}function ph(n,e){return(n%e+e)%e}function E_(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function T_(n,e,t){return n!==e?(t-n)/(e-n):0}function No(n,e,t){return(1-t)*n+t*e}function A_(n,e,t,i){return No(n,e,1-Math.exp(-t*i))}function C_(n,e=1){return e-Math.abs(ph(n,e*2)-e)}function R_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function P_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function D_(n,e){return n+Math.floor(Math.random()*(e-n+1))}function L_(n,e){return n+Math.random()*(e-n)}function I_(n){return n*(.5-Math.random())}function U_(n){n!==void 0&&(Mf=n);let e=Mf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function F_(n){return n*Fo}function N_(n){return n*qo}function O_(n){return(n&n-1)===0&&n!==0}function B_(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function k_(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function z_(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),f=o((e-i)/2),m=r((i-e)/2),v=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*h,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*v,l*m,a*c);break;case"YXY":n.set(l*m,a*u,l*v,a*c);break;case"ZYZ":n.set(l*v,l*m,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function si(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Tt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Uu={DEG2RAD:Fo,RAD2DEG:qo,generateUUID:$i,clamp:vn,euclideanModulo:ph,mapLinear:E_,inverseLerp:T_,lerp:No,damp:A_,pingpong:C_,smoothstep:R_,smootherstep:P_,randInt:D_,randFloat:L_,randFloatSpread:I_,seededRandom:U_,degToRad:F_,radToDeg:N_,isPowerOfTwo:O_,ceilPowerOfTwo:B_,floorPowerOfTwo:k_,setQuaternionFromProperEuler:z_,normalize:Tt,denormalize:si};class rt{constructor(e=0,t=0){rt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(vn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ut{constructor(e,t,i,s,r,o,a,l,c){ut.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],m=i[5],v=i[8],_=s[0],p=s[3],d=s[6],x=s[1],S=s[4],g=s[7],A=s[2],T=s[5],E=s[8];return r[0]=o*_+a*x+l*A,r[3]=o*p+a*S+l*T,r[6]=o*d+a*g+l*E,r[1]=c*_+u*x+h*A,r[4]=c*p+u*S+h*T,r[7]=c*d+u*g+h*E,r[2]=f*_+m*x+v*A,r[5]=f*p+m*S+v*T,r[8]=f*d+m*g+v*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,m=c*r-o*l,v=t*h+i*f+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/v;return e[0]=h*_,e[1]=(s*c-u*i)*_,e[2]=(a*i-s*o)*_,e[3]=f*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=m*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Xl.makeScale(e,t)),this}rotate(e){return this.premultiply(Xl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Xl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Xl=new ut;function mm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function al(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function H_(){const n=al("canvas");return n.style.display="block",n}const bf={};function Ao(n){n in bf||(bf[n]=!0,console.warn(n))}function V_(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function G_(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function W_(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const vt={enabled:!0,workingColorSpace:so,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ct&&(n.r=qi(n.r),n.g=qi(n.g),n.b=qi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ct&&(n.r=Wr(n.r),n.g=Wr(n.g),n.b=Wr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===_s?Pl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Wr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Sf=[.64,.33,.3,.6,.15,.06],wf=[.2126,.7152,.0722],Ef=[.3127,.329],Tf=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Af=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);vt.define({[so]:{primaries:Sf,whitePoint:Ef,transfer:Pl,toXYZ:Tf,fromXYZ:Af,luminanceCoefficients:wf,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:Sf,whitePoint:Ef,transfer:Ct,toXYZ:Tf,fromXYZ:Af,luminanceCoefficients:wf,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}});let hr;class X_{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{hr===void 0&&(hr=al("canvas")),hr.width=e.width,hr.height=e.height;const i=hr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=hr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=al("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(qi(t[i]/255)*255):t[i]=qi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Y_=0;class gm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Y_++}),this.uuid=$i(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yl(s[o].image)):r.push(Yl(s[o]))}else r=Yl(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Yl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?X_.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let $_=0;class bn extends ir{constructor(e=bn.DEFAULT_IMAGE,t=bn.DEFAULT_MAPPING,i=$s,s=$s,r=rn,o=xs,a=ri,l=es,c=bn.DEFAULT_ANISOTROPY,u=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$_++}),this.uuid=$i(),this.name="",this.source=new gm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==im)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ru:e.x=e.x-Math.floor(e.x);break;case $s:e.x=e.x<0?0:1;break;case ou:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ru:e.y=e.y-Math.floor(e.y);break;case $s:e.y=e.y<0?0:1;break;case ou:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=im;bn.DEFAULT_ANISOTROPY=1;class zt{constructor(e=0,t=0,i=0,s=1){zt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],m=l[5],v=l[9],_=l[2],p=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(v-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(v+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,g=(m+1)/2,A=(d+1)/2,T=(u+f)/4,E=(h+_)/4,P=(v+p)/4;return S>g&&S>A?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=T/i,r=E/i):g>A?g<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),i=T/s,r=P/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=E/r,s=P/r),this.set(i,s,r,t),this}let x=Math.sqrt((p-v)*(p-v)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(p-v)/x,this.y=(h-_)/x,this.z=(f-u)/x,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class q_ extends ir{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new bn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new gm(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class tr extends q_{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class vm extends bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=$s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class j_ extends bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=$s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ai{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3];const f=r[o+0],m=r[o+1],v=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=v,e[t+3]=_;return}if(h!==_||l!==f||c!==m||u!==v){let p=1-a;const d=l*f+c*m+u*v+h*_,x=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){const A=Math.sqrt(S),T=Math.atan2(A,d*x);p=Math.sin(p*T)/A,a=Math.sin(a*T)/A}const g=a*x;if(l=l*p+f*g,c=c*p+m*g,u=u*p+v*g,h=h*p+_*g,p===1-a){const A=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=A,c*=A,u*=A,h*=A}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],m=r[o+2],v=r[o+3];return e[t]=a*v+u*h+l*m-c*f,e[t+1]=l*v+u*f+c*h-a*m,e[t+2]=c*v+u*m+a*f-l*h,e[t+3]=u*v-a*h-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),m=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*m*v,this._y=c*m*h-f*u*v,this._z=c*u*v+f*m*h,this._w=c*u*h-f*m*v;break;case"YXZ":this._x=f*u*h+c*m*v,this._y=c*m*h-f*u*v,this._z=c*u*v-f*m*h,this._w=c*u*h+f*m*v;break;case"ZXY":this._x=f*u*h-c*m*v,this._y=c*m*h+f*u*v,this._z=c*u*v+f*m*h,this._w=c*u*h-f*m*v;break;case"ZYX":this._x=f*u*h-c*m*v,this._y=c*m*h+f*u*v,this._z=c*u*v-f*m*h,this._w=c*u*h+f*m*v;break;case"YZX":this._x=f*u*h+c*m*v,this._y=c*m*h+f*u*v,this._z=c*u*v-f*m*h,this._w=c*u*h-f*m*v;break;case"XZY":this._x=f*u*h-c*m*v,this._y=c*m*h-f*u*v,this._z=c*u*v+f*m*h,this._w=c*u*h+f*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(i>a&&i>h){const m=2*Math.sqrt(1+i-a-h);this._w=(u-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>h){const m=2*Math.sqrt(1+a-i-h);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+h-i-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vn(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{constructor(e=0,t=0,i=0){J.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return $l.copy(this).projectOnVector(e),this.sub($l)}reflect(e){return this.sub($l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(vn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $l=new J,Cf=new Ai;class sr{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ei):ei.fromBufferAttribute(r,o),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ra.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ra.copy(i.boundingBox)),ra.applyMatrix4(e.matrixWorld),this.union(ra)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(po),oa.subVectors(this.max,po),fr.subVectors(e.a,po),dr.subVectors(e.b,po),pr.subVectors(e.c,po),ls.subVectors(dr,fr),cs.subVectors(pr,dr),Us.subVectors(fr,pr);let t=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Us.z,Us.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Us.z,0,-Us.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Us.y,Us.x,0];return!ql(t,fr,dr,pr,oa)||(t=[1,0,0,0,1,0,0,0,1],!ql(t,fr,dr,pr,oa))?!1:(aa.crossVectors(ls,cs),t=[aa.x,aa.y,aa.z],ql(t,fr,dr,pr,oa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Li=[new J,new J,new J,new J,new J,new J,new J,new J],ei=new J,ra=new sr,fr=new J,dr=new J,pr=new J,ls=new J,cs=new J,Us=new J,po=new J,oa=new J,aa=new J,Fs=new J;function ql(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Fs.fromArray(n,r);const a=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),l=e.dot(Fs),c=t.dot(Fs),u=i.dot(Fs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const K_=new sr,mo=new J,jl=new J;class Qo{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):K_.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mo.subVectors(e,this.center);const t=mo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(mo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mo.copy(e.center).add(jl)),this.expandByPoint(mo.copy(e.center).sub(jl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ii=new J,Kl=new J,la=new J,us=new J,Zl=new J,ca=new J,Jl=new J;class mh{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Kl.copy(e).add(t).multiplyScalar(.5),la.copy(t).sub(e).normalize(),us.copy(this.origin).sub(Kl);const r=e.distanceTo(t)*.5,o=-this.direction.dot(la),a=us.dot(this.direction),l=-us.dot(la),c=us.lengthSq(),u=Math.abs(1-o*o);let h,f,m,v;if(u>0)if(h=o*l-a,f=o*a-l,v=r*u,h>=0)if(f>=-v)if(f<=v){const _=1/u;h*=_,f*=_,m=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*l)+c;else f<=-v?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),m=-h*h+f*(f+2*l)+c):f<=v?(h=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),m=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Kl).addScaledVector(la,f),m}intersectSphere(e,t){Ii.subVectors(e.center,this.origin);const i=Ii.dot(this.direction),s=Ii.dot(Ii)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,i,s,r){Zl.subVectors(t,e),ca.subVectors(i,e),Jl.crossVectors(Zl,ca);let o=this.direction.dot(Jl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;us.subVectors(this.origin,e);const l=a*this.direction.dot(ca.crossVectors(us,ca));if(l<0)return null;const c=a*this.direction.dot(Zl.cross(us));if(c<0||l+c>o)return null;const u=-a*us.dot(Jl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Dt{constructor(e,t,i,s,r,o,a,l,c,u,h,f,m,v,_,p){Dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,f,m,v,_,p)}set(e,t,i,s,r,o,a,l,c,u,h,f,m,v,_,p){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=m,d[7]=v,d[11]=_,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/mr.setFromMatrixColumn(e,0).length(),r=1/mr.setFromMatrixColumn(e,1).length(),o=1/mr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=o*u,m=o*h,v=a*u,_=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=m+v*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=v+m*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,m=l*h,v=c*u,_=c*h;t[0]=f+_*a,t[4]=v*a-m,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=m*a-v,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,m=l*h,v=c*u,_=c*h;t[0]=f-_*a,t[4]=-o*h,t[8]=v+m*a,t[1]=m+v*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,m=o*h,v=a*u,_=a*h;t[0]=l*u,t[4]=v*c-m,t[8]=f*c+_,t[1]=l*h,t[5]=_*c+f,t[9]=m*c-v,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,m=o*c,v=a*l,_=a*c;t[0]=l*u,t[4]=_-f*h,t[8]=v*h+m,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=m*h+v,t[10]=f-_*h}else if(e.order==="XZY"){const f=o*l,m=o*c,v=a*l,_=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+_,t[5]=o*u,t[9]=m*h-v,t[2]=v*h-m,t[6]=a*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Z_,e,J_)}lookAt(e,t,i){const s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),hs.crossVectors(i,Bn),hs.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),hs.crossVectors(i,Bn)),hs.normalize(),ua.crossVectors(Bn,hs),s[0]=hs.x,s[4]=ua.x,s[8]=Bn.x,s[1]=hs.y,s[5]=ua.y,s[9]=Bn.y,s[2]=hs.z,s[6]=ua.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],m=i[13],v=i[2],_=i[6],p=i[10],d=i[14],x=i[3],S=i[7],g=i[11],A=i[15],T=s[0],E=s[4],P=s[8],y=s[12],M=s[1],I=s[5],U=s[9],z=s[13],Y=s[2],$=s[6],q=s[10],Q=s[14],V=s[3],ie=s[7],B=s[11],j=s[15];return r[0]=o*T+a*M+l*Y+c*V,r[4]=o*E+a*I+l*$+c*ie,r[8]=o*P+a*U+l*q+c*B,r[12]=o*y+a*z+l*Q+c*j,r[1]=u*T+h*M+f*Y+m*V,r[5]=u*E+h*I+f*$+m*ie,r[9]=u*P+h*U+f*q+m*B,r[13]=u*y+h*z+f*Q+m*j,r[2]=v*T+_*M+p*Y+d*V,r[6]=v*E+_*I+p*$+d*ie,r[10]=v*P+_*U+p*q+d*B,r[14]=v*y+_*z+p*Q+d*j,r[3]=x*T+S*M+g*Y+A*V,r[7]=x*E+S*I+g*$+A*ie,r[11]=x*P+S*U+g*q+A*B,r[15]=x*y+S*z+g*Q+A*j,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],m=e[14],v=e[3],_=e[7],p=e[11],d=e[15];return v*(+r*l*h-s*c*h-r*a*f+i*c*f+s*a*m-i*l*m)+_*(+t*l*m-t*c*f+r*o*f-s*o*m+s*c*u-r*l*u)+p*(+t*c*h-t*a*m-r*o*h+i*o*m+r*a*u-i*c*u)+d*(-s*a*u-t*l*h+t*a*f+s*o*h-i*o*f+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],m=e[11],v=e[12],_=e[13],p=e[14],d=e[15],x=h*p*c-_*f*c+_*l*m-a*p*m-h*l*d+a*f*d,S=v*f*c-u*p*c-v*l*m+o*p*m+u*l*d-o*f*d,g=u*_*c-v*h*c+v*a*m-o*_*m-u*a*d+o*h*d,A=v*h*l-u*_*l-v*a*f+o*_*f+u*a*p-o*h*p,T=t*x+i*S+s*g+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/T;return e[0]=x*E,e[1]=(_*f*r-h*p*r-_*s*m+i*p*m+h*s*d-i*f*d)*E,e[2]=(a*p*r-_*l*r+_*s*c-i*p*c-a*s*d+i*l*d)*E,e[3]=(h*l*r-a*f*r-h*s*c+i*f*c+a*s*m-i*l*m)*E,e[4]=S*E,e[5]=(u*p*r-v*f*r+v*s*m-t*p*m-u*s*d+t*f*d)*E,e[6]=(v*l*r-o*p*r-v*s*c+t*p*c+o*s*d-t*l*d)*E,e[7]=(o*f*r-u*l*r+u*s*c-t*f*c-o*s*m+t*l*m)*E,e[8]=g*E,e[9]=(v*h*r-u*_*r-v*i*m+t*_*m+u*i*d-t*h*d)*E,e[10]=(o*_*r-v*a*r+v*i*c-t*_*c-o*i*d+t*a*d)*E,e[11]=(u*a*r-o*h*r-u*i*c+t*h*c+o*i*m-t*a*m)*E,e[12]=A*E,e[13]=(u*_*s-v*h*s+v*i*f-t*_*f-u*i*p+t*h*p)*E,e[14]=(v*a*s-o*_*s-v*i*l+t*_*l+o*i*p-t*a*p)*E,e[15]=(o*h*s-u*a*s+u*i*l-t*h*l-o*i*f+t*a*f)*E,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,m=r*u,v=r*h,_=o*u,p=o*h,d=a*h,x=l*c,S=l*u,g=l*h,A=i.x,T=i.y,E=i.z;return s[0]=(1-(_+d))*A,s[1]=(m+g)*A,s[2]=(v-S)*A,s[3]=0,s[4]=(m-g)*T,s[5]=(1-(f+d))*T,s[6]=(p+x)*T,s[7]=0,s[8]=(v+S)*E,s[9]=(p-x)*E,s[10]=(1-(f+_))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=mr.set(s[0],s[1],s[2]).length();const o=mr.set(s[4],s[5],s[6]).length(),a=mr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ti.copy(this);const c=1/r,u=1/o,h=1/a;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=u,ti.elements[5]*=u,ti.elements[6]*=u,ti.elements[8]*=h,ti.elements[9]*=h,ti.elements[10]*=h,t.setFromRotationMatrix(ti),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Wi){const l=this.elements,c=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s);let m,v;if(a===Wi)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ol)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Wi){const l=this.elements,c=1/(t-e),u=1/(i-s),h=1/(o-r),f=(t+e)*c,m=(i+s)*u;let v,_;if(a===Wi)v=(o+r)*h,_=-2*h;else if(a===ol)v=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const mr=new J,ti=new Dt,Z_=new J(0,0,0),J_=new J(1,1,1),hs=new J,ua=new J,Bn=new J,Rf=new Dt,Pf=new Ai;class Ci{constructor(e=0,t=0,i=0,s=Ci.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(vn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(vn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-vn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(vn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-vn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Rf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pf.setFromEuler(this),this.setFromQuaternion(Pf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ci.DEFAULT_ORDER="XYZ";class gh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Q_=0;const Df=new J,gr=new Ai,Ui=new Dt,ha=new J,go=new J,ex=new J,tx=new Ai,Lf=new J(1,0,0),If=new J(0,1,0),Uf=new J(0,0,1),Ff={type:"added"},nx={type:"removed"},vr={type:"childadded",child:null},Ql={type:"childremoved",child:null};class on extends ir{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Q_++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=on.DEFAULT_UP.clone();const e=new J,t=new Ci,i=new Ai,s=new J(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Dt},normalMatrix:{value:new ut}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=on.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.multiply(gr),this}rotateOnWorldAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.premultiply(gr),this}rotateX(e){return this.rotateOnAxis(Lf,e)}rotateY(e){return this.rotateOnAxis(If,e)}rotateZ(e){return this.rotateOnAxis(Uf,e)}translateOnAxis(e,t){return Df.copy(e).applyQuaternion(this.quaternion),this.position.add(Df.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lf,e)}translateY(e){return this.translateOnAxis(If,e)}translateZ(e){return this.translateOnAxis(Uf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ha.copy(e):ha.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(go,ha,this.up):Ui.lookAt(ha,go,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),gr.setFromRotationMatrix(Ui),this.quaternion.premultiply(gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ff),vr.child=e,this.dispatchEvent(vr),vr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nx),Ql.child=e,this.dispatchEvent(Ql),Ql.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ff),vr.child=e,this.dispatchEvent(vr),vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,e,ex),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,tx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),m=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),v.length>0&&(i.nodes=v)}return i.object=s,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}on.DEFAULT_UP=new J(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ni=new J,Fi=new J,ec=new J,Ni=new J,_r=new J,xr=new J,Nf=new J,tc=new J,nc=new J,ic=new J,sc=new zt,rc=new zt,oc=new zt;class qn{constructor(e=new J,t=new J,i=new J){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ni.subVectors(e,t),s.cross(ni);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ni.subVectors(s,t),Fi.subVectors(i,t),ec.subVectors(e,t);const o=ni.dot(ni),a=ni.dot(Fi),l=ni.dot(ec),c=Fi.dot(Fi),u=Fi.dot(ec),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,m=(c*l-a*u)*f,v=(o*u-a*l)*f;return r.set(1-m-v,v,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(o,Ni.y),l.addScaledVector(a,Ni.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return sc.setScalar(0),rc.setScalar(0),oc.setScalar(0),sc.fromBufferAttribute(e,t),rc.fromBufferAttribute(e,i),oc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(sc,r.x),o.addScaledVector(rc,r.y),o.addScaledVector(oc,r.z),o}static isFrontFacing(e,t,i,s){return ni.subVectors(i,t),Fi.subVectors(e,t),ni.cross(Fi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ni.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return qn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return qn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return qn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return qn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return qn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;_r.subVectors(s,i),xr.subVectors(r,i),tc.subVectors(e,i);const l=_r.dot(tc),c=xr.dot(tc);if(l<=0&&c<=0)return t.copy(i);nc.subVectors(e,s);const u=_r.dot(nc),h=xr.dot(nc);if(u>=0&&h<=u)return t.copy(s);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(_r,o);ic.subVectors(e,r);const m=_r.dot(ic),v=xr.dot(ic);if(v>=0&&m<=v)return t.copy(r);const _=m*c-l*v;if(_<=0&&c>=0&&v<=0)return a=c/(c-v),t.copy(i).addScaledVector(xr,a);const p=u*v-m*h;if(p<=0&&h-u>=0&&m-v>=0)return Nf.subVectors(r,s),a=(h-u)/(h-u+(m-v)),t.copy(s).addScaledVector(Nf,a);const d=1/(p+_+f);return o=_*d,a=f*d,t.copy(i).addScaledVector(_r,o).addScaledVector(xr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const _m={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},fa={h:0,s:0,l:0};function ac(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class gt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,vt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=vt.workingColorSpace){if(e=ph(e,1),t=vn(t,0,1),i=vn(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ac(o,r,e+1/3),this.g=ac(o,r,e),this.b=ac(o,r,e-1/3)}return vt.toWorkingColorSpace(this,s),this}setStyle(e,t=ln){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){const i=_m[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=Wr(e.r),this.g=Wr(e.g),this.b=Wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return vt.fromWorkingColorSpace(dn.copy(this),e),Math.round(vn(dn.r*255,0,255))*65536+Math.round(vn(dn.g*255,0,255))*256+Math.round(vn(dn.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.fromWorkingColorSpace(dn.copy(this),t);const i=dn.r,s=dn.g,r=dn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=vt.workingColorSpace){return vt.fromWorkingColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=ln){vt.fromWorkingColorSpace(dn.copy(this),e);const t=dn.r,i=dn.g,s=dn.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(fs),this.setHSL(fs.h+e,fs.s+t,fs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(fs),e.getHSL(fa);const i=No(fs.h,fa.h,t),s=No(fs.s,fa.s,t),r=No(fs.l,fa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const dn=new gt;gt.NAMES=_m;let ix=0;class ro extends ir{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=$i(),this.name="",this.blending=Vr,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qc,this.blendDst=jc,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=$r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ur,this.stencilZFail=ur,this.stencilZPass=ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Vr&&(i.blending=this.blending),this.side!==Qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==qc&&(i.blendSrc=this.blendSrc),this.blendDst!==jc&&(i.blendDst=this.blendDst),this.blendEquation!==Ws&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==$r&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ur&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ur&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ur&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Jr extends ro{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Xt=new J,da=new rt;class Kn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Iu,this.updateRanges=[],this.gpuType=Ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)da.fromBufferAttribute(this,t),da.applyMatrix3(e),this.setXY(t,da.x,da.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=si(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Tt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=si(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=si(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=si(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array),s=Tt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array),s=Tt(s,this.array),r=Tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Iu&&(e.usage=this.usage),e}}class xm extends Kn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class ym extends Kn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Js extends Kn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let sx=0;const Yn=new Dt,lc=new on,yr=new J,kn=new sr,vo=new sr,en=new J;class Cs extends ir{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mm(e)?ym:xm)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ut().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,i){return Yn.makeTranslation(e,t,i),this.applyMatrix4(Yn),this}scale(e,t,i){return Yn.makeScale(e,t,i),this.applyMatrix4(Yn),this}lookAt(e){return lc.lookAt(e),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Js(i,3))}else{for(let i=0,s=t.count;i<s;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){const i=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];vo.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(kn.min,vo.min),kn.expandByPoint(en),en.addVectors(kn.max,vo.max),kn.expandByPoint(en)):(kn.expandByPoint(vo.min),kn.expandByPoint(vo.max))}kn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)en.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(en));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)en.fromBufferAttribute(a,c),l&&(yr.fromBufferAttribute(e,c),en.add(yr)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new J,l[P]=new J;const c=new J,u=new J,h=new J,f=new rt,m=new rt,v=new rt,_=new J,p=new J;function d(P,y,M){c.fromBufferAttribute(i,P),u.fromBufferAttribute(i,y),h.fromBufferAttribute(i,M),f.fromBufferAttribute(r,P),m.fromBufferAttribute(r,y),v.fromBufferAttribute(r,M),u.sub(c),h.sub(c),m.sub(f),v.sub(f);const I=1/(m.x*v.y-v.x*m.y);isFinite(I)&&(_.copy(u).multiplyScalar(v.y).addScaledVector(h,-m.y).multiplyScalar(I),p.copy(h).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(I),a[P].add(_),a[y].add(_),a[M].add(_),l[P].add(p),l[y].add(p),l[M].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let P=0,y=x.length;P<y;++P){const M=x[P],I=M.start,U=M.count;for(let z=I,Y=I+U;z<Y;z+=3)d(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const S=new J,g=new J,A=new J,T=new J;function E(P){A.fromBufferAttribute(s,P),T.copy(A);const y=a[P];S.copy(y),S.sub(A.multiplyScalar(A.dot(y))).normalize(),g.crossVectors(T,y);const I=g.dot(l[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,I)}for(let P=0,y=x.length;P<y;++P){const M=x[P],I=M.start,U=M.count;for(let z=I,Y=I+U;z<Y;z+=3)E(e.getX(z+0)),E(e.getX(z+1)),E(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Kn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const s=new J,r=new J,o=new J,a=new J,l=new J,c=new J,u=new J,h=new J;if(e)for(let f=0,m=e.count;f<m;f+=3){const v=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let m=0,v=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?m=l[_]*a.data.stride+a.offset:m=l[_]*u;for(let d=0;d<u;d++)f[v++]=c[m++]}return new Kn(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Cs,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,i);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],m=e(f,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const m=c[h];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Of=new Dt,Ns=new mh,pa=new Qo,Bf=new J,ma=new J,ga=new J,va=new J,cc=new J,_a=new J,kf=new J,xa=new J;class Ot extends on{constructor(e=new Cs,t=new Jr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){_a.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(cc.fromBufferAttribute(h,e),o?_a.addScaledVector(cc,u):_a.addScaledVector(cc.sub(t),u))}t.add(_a)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pa.copy(i.boundingSphere),pa.applyMatrix4(r),Ns.copy(e.ray).recast(e.near),!(pa.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(pa,Bf)===null||Ns.origin.distanceToSquared(Bf)>(e.far-e.near)**2))&&(Of.copy(r).invert(),Ns.copy(e.ray).applyMatrix4(Of),!(i.boundingBox!==null&&Ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ns)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,_=f.length;v<_;v++){const p=f[v],d=o[p.materialIndex],x=Math.max(p.start,m.start),S=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let g=x,A=S;g<A;g+=3){const T=a.getX(g),E=a.getX(g+1),P=a.getX(g+2);s=ya(this,d,e,i,c,u,h,T,E,P),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const v=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let p=v,d=_;p<d;p+=3){const x=a.getX(p),S=a.getX(p+1),g=a.getX(p+2);s=ya(this,o,e,i,c,u,h,x,S,g),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,_=f.length;v<_;v++){const p=f[v],d=o[p.materialIndex],x=Math.max(p.start,m.start),S=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let g=x,A=S;g<A;g+=3){const T=g,E=g+1,P=g+2;s=ya(this,d,e,i,c,u,h,T,E,P),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const v=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=v,d=_;p<d;p+=3){const x=p,S=p+1,g=p+2;s=ya(this,o,e,i,c,u,h,x,S,g),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function rx(n,e,t,i,s,r,o,a){let l;if(e.side===Fn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Qi,a),l===null)return null;xa.copy(a),xa.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(xa);return c<t.near||c>t.far?null:{distance:c,point:xa.clone(),object:n}}function ya(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,ma),n.getVertexPosition(l,ga),n.getVertexPosition(c,va);const u=rx(n,e,t,i,ma,ga,va,kf);if(u){const h=new J;qn.getBarycoord(kf,ma,ga,va,h),s&&(u.uv=qn.getInterpolatedAttribute(s,a,l,c,h,new rt)),r&&(u.uv1=qn.getInterpolatedAttribute(r,a,l,c,h,new rt)),o&&(u.normal=qn.getInterpolatedAttribute(o,a,l,c,h,new J),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new J,materialIndex:0};qn.getNormal(ma,ga,va,f.normal),u.face=f,u.barycoord=h}return u}class Ss extends Cs{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,m=0;v("z","y","x",-1,-1,i,t,e,o,r,0),v("z","y","x",1,-1,i,t,-e,o,r,1),v("x","z","y",1,1,e,i,t,s,o,2),v("x","z","y",1,-1,e,i,-t,s,o,3),v("x","y","z",1,-1,e,t,i,s,r,4),v("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Js(c,3)),this.setAttribute("normal",new Js(u,3)),this.setAttribute("uv",new Js(h,2));function v(_,p,d,x,S,g,A,T,E,P,y){const M=g/E,I=A/P,U=g/2,z=A/2,Y=T/2,$=E+1,q=P+1;let Q=0,V=0;const ie=new J;for(let B=0;B<q;B++){const j=B*I-z;for(let Z=0;Z<$;Z++){const de=Z*M-U;ie[_]=de*x,ie[p]=j*S,ie[d]=Y,c.push(ie.x,ie.y,ie.z),ie[_]=0,ie[p]=0,ie[d]=T>0?1:-1,u.push(ie.x,ie.y,ie.z),h.push(Z/E),h.push(1-B/P),Q+=1}}for(let B=0;B<P;B++)for(let j=0;j<E;j++){const Z=f+j+$*B,de=f+j+$*(B+1),ne=f+(j+1)+$*(B+1),pe=f+(j+1)+$*B;l.push(Z,de,pe),l.push(de,ne,pe),V+=6}a.addGroup(m,V,y),m+=V,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ss(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Qr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function En(n){const e={};for(let t=0;t<n.length;t++){const i=Qr(n[t]);for(const s in i)e[s]=i[s]}return e}function ox(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Mm(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}const ax={clone:Qr,merge:En};var lx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zn extends ro{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lx,this.fragmentShader=cx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qr(e.uniforms),this.uniformsGroups=ox(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class bm extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=Wi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ds=new J,zf=new rt,Hf=new rt;class $n extends bm{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=qo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Fo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qo*2*Math.atan(Math.tan(Fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ds.x,ds.y).multiplyScalar(-e/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ds.x,ds.y).multiplyScalar(-e/ds.z)}getViewSize(e,t){return this.getViewBounds(e,zf,Hf),t.subVectors(Hf,zf)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Fo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Mr=-90,br=1;class ux extends on{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new $n(Mr,br,e,t);s.layers=this.layers,this.add(s);const r=new $n(Mr,br,e,t);r.layers=this.layers,this.add(r);const o=new $n(Mr,br,e,t);o.layers=this.layers,this.add(o);const a=new $n(Mr,br,e,t);a.layers=this.layers,this.add(a);const l=new $n(Mr,br,e,t);l.layers=this.layers,this.add(l);const c=new $n(Mr,br,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ol)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,m),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class Sm extends bn{constructor(e,t,i,s,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:qr,super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hx extends tr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Sm(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:rn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ss(5,5,5),r=new Zn({name:"CubemapFromEquirect",uniforms:Qr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fn,blending:Ms});r.uniforms.tEquirect.value=t;const o=new Ot(s,r),a=t.minFilter;return t.minFilter===xs&&(t.minFilter=rn),new ux(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}const uc=new J,fx=new J,dx=new ut;class bi{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=uc.subVectors(i,t).cross(fx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(uc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||dx.getNormalMatrix(e),s=this.coplanarPoint(uc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Os=new Qo,Ma=new J;class vh{constructor(e=new bi,t=new bi,i=new bi,s=new bi,r=new bi,o=new bi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Wi){const i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],f=s[7],m=s[8],v=s[9],_=s[10],p=s[11],d=s[12],x=s[13],S=s[14],g=s[15];if(i[0].setComponents(l-r,f-c,p-m,g-d).normalize(),i[1].setComponents(l+r,f+c,p+m,g+d).normalize(),i[2].setComponents(l+o,f+u,p+v,g+x).normalize(),i[3].setComponents(l-o,f-u,p-v,g-x).normalize(),i[4].setComponents(l-a,f-h,p-_,g-S).normalize(),t===Wi)i[5].setComponents(l+a,f+h,p+_,g+S).normalize();else if(t===ol)i[5].setComponents(a,h,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(e){return Os.center.set(0,0,0),Os.radius=.7071067811865476,Os.applyMatrix4(e.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Ma.x=s.normal.x>0?e.max.x:e.min.x,Ma.y=s.normal.y>0?e.max.y:e.min.y,Ma.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function wm(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function px(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((m,v)=>m.start-v.start);let f=0;for(let m=1;m<h.length;m++){const v=h[f],_=h[m];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++f,h[f]=_)}h.length=f+1;for(let m=0,v=h.length;m<v;m++){const _=h[m];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class un extends Cs{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,m=[],v=[],_=[],p=[];for(let d=0;d<u;d++){const x=d*f-o;for(let S=0;S<c;S++){const g=S*h-r;v.push(g,-x,0),_.push(0,0,1),p.push(S/a),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<a;x++){const S=x+c*d,g=x+c*(d+1),A=x+1+c*(d+1),T=x+1+c*d;m.push(S,g,T),m.push(g,A,T)}this.setIndex(m),this.setAttribute("position",new Js(v,3)),this.setAttribute("normal",new Js(_,3)),this.setAttribute("uv",new Js(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new un(e.width,e.height,e.widthSegments,e.heightSegments)}}var mx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gx=`#ifdef USE_ALPHAHASH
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
#endif`,vx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_x=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mx=`#ifdef USE_AOMAP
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
#endif`,bx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sx=`#ifdef USE_BATCHING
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
#endif`,wx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ex=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ax=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cx=`#ifdef USE_IRIDESCENCE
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
#endif`,Rx=`#ifdef USE_BUMPMAP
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
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ux=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ox=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bx=`#define PI 3.141592653589793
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
} // validated`,kx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zx=`vec3 transformedNormal = objectNormal;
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
#endif`,Hx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$x=`#ifdef USE_ENVMAP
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
#endif`,qx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ey=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ty=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ny=`#ifdef USE_GRADIENTMAP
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
}`,iy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,oy=`uniform bool receiveShadow;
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
#endif`,ay=`#ifdef USE_ENVMAP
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
#endif`,ly=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fy=`PhysicalMaterial material;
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
#endif`,dy=`struct PhysicalMaterial {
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
}`,py=`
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
#endif`,my=`#if defined( RE_IndirectDiffuse )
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
#endif`,gy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_y=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,My=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,by=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wy=`#if defined( USE_POINTS_UV )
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
#endif`,Ey=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ty=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ay=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ry=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Py=`#ifdef USE_MORPHTARGETS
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
#endif`,Dy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ly=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Iy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Uy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ny=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Oy=`#ifdef USE_NORMALMAP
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
#endif`,By=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ky=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$y=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ky=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qy=`float getShadowMask() {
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
}`,eM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tM=`#ifdef USE_SKINNING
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
#endif`,nM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iM=`#ifdef USE_SKINNING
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
#endif`,sM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,oM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,aM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lM=`#ifdef USE_TRANSMISSION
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
#endif`,cM=`#ifdef USE_TRANSMISSION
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
#endif`,uM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const pM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mM=`uniform sampler2D t2D;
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
}`,gM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_M=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yM=`#include <common>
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
}`,MM=`#if DEPTH_PACKING == 3200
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
}`,bM=`#define DISTANCE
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
}`,SM=`#define DISTANCE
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
}`,wM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,EM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TM=`uniform float scale;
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
}`,AM=`uniform vec3 diffuse;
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
}`,CM=`#include <common>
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
}`,RM=`uniform vec3 diffuse;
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
}`,PM=`#define LAMBERT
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
}`,DM=`#define LAMBERT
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
}`,LM=`#define MATCAP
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
}`,IM=`#define MATCAP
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
}`,UM=`#define NORMAL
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
}`,FM=`#define NORMAL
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
}`,NM=`#define PHONG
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
}`,OM=`#define PHONG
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
}`,BM=`#define STANDARD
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
}`,kM=`#define STANDARD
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
}`,zM=`#define TOON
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
}`,HM=`#define TOON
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
}`,VM=`uniform float size;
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
}`,GM=`uniform vec3 diffuse;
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
}`,WM=`#include <common>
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
}`,XM=`uniform vec3 color;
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
}`,YM=`uniform float rotation;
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
}`,$M=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:mx,alphahash_pars_fragment:gx,alphamap_fragment:vx,alphamap_pars_fragment:_x,alphatest_fragment:xx,alphatest_pars_fragment:yx,aomap_fragment:Mx,aomap_pars_fragment:bx,batching_pars_vertex:Sx,batching_vertex:wx,begin_vertex:Ex,beginnormal_vertex:Tx,bsdfs:Ax,iridescence_fragment:Cx,bumpmap_pars_fragment:Rx,clipping_planes_fragment:Px,clipping_planes_pars_fragment:Dx,clipping_planes_pars_vertex:Lx,clipping_planes_vertex:Ix,color_fragment:Ux,color_pars_fragment:Fx,color_pars_vertex:Nx,color_vertex:Ox,common:Bx,cube_uv_reflection_fragment:kx,defaultnormal_vertex:zx,displacementmap_pars_vertex:Hx,displacementmap_vertex:Vx,emissivemap_fragment:Gx,emissivemap_pars_fragment:Wx,colorspace_fragment:Xx,colorspace_pars_fragment:Yx,envmap_fragment:$x,envmap_common_pars_fragment:qx,envmap_pars_fragment:jx,envmap_pars_vertex:Kx,envmap_physical_pars_fragment:ay,envmap_vertex:Zx,fog_vertex:Jx,fog_pars_vertex:Qx,fog_fragment:ey,fog_pars_fragment:ty,gradientmap_pars_fragment:ny,lightmap_pars_fragment:iy,lights_lambert_fragment:sy,lights_lambert_pars_fragment:ry,lights_pars_begin:oy,lights_toon_fragment:ly,lights_toon_pars_fragment:cy,lights_phong_fragment:uy,lights_phong_pars_fragment:hy,lights_physical_fragment:fy,lights_physical_pars_fragment:dy,lights_fragment_begin:py,lights_fragment_maps:my,lights_fragment_end:gy,logdepthbuf_fragment:vy,logdepthbuf_pars_fragment:_y,logdepthbuf_pars_vertex:xy,logdepthbuf_vertex:yy,map_fragment:My,map_pars_fragment:by,map_particle_fragment:Sy,map_particle_pars_fragment:wy,metalnessmap_fragment:Ey,metalnessmap_pars_fragment:Ty,morphinstance_vertex:Ay,morphcolor_vertex:Cy,morphnormal_vertex:Ry,morphtarget_pars_vertex:Py,morphtarget_vertex:Dy,normal_fragment_begin:Ly,normal_fragment_maps:Iy,normal_pars_fragment:Uy,normal_pars_vertex:Fy,normal_vertex:Ny,normalmap_pars_fragment:Oy,clearcoat_normal_fragment_begin:By,clearcoat_normal_fragment_maps:ky,clearcoat_pars_fragment:zy,iridescence_pars_fragment:Hy,opaque_fragment:Vy,packing:Gy,premultiplied_alpha_fragment:Wy,project_vertex:Xy,dithering_fragment:Yy,dithering_pars_fragment:$y,roughnessmap_fragment:qy,roughnessmap_pars_fragment:jy,shadowmap_pars_fragment:Ky,shadowmap_pars_vertex:Zy,shadowmap_vertex:Jy,shadowmask_pars_fragment:Qy,skinbase_vertex:eM,skinning_pars_vertex:tM,skinning_vertex:nM,skinnormal_vertex:iM,specularmap_fragment:sM,specularmap_pars_fragment:rM,tonemapping_fragment:oM,tonemapping_pars_fragment:aM,transmission_fragment:lM,transmission_pars_fragment:cM,uv_pars_fragment:uM,uv_pars_vertex:hM,uv_vertex:fM,worldpos_vertex:dM,background_vert:pM,background_frag:mM,backgroundCube_vert:gM,backgroundCube_frag:vM,cube_vert:_M,cube_frag:xM,depth_vert:yM,depth_frag:MM,distanceRGBA_vert:bM,distanceRGBA_frag:SM,equirect_vert:wM,equirect_frag:EM,linedashed_vert:TM,linedashed_frag:AM,meshbasic_vert:CM,meshbasic_frag:RM,meshlambert_vert:PM,meshlambert_frag:DM,meshmatcap_vert:LM,meshmatcap_frag:IM,meshnormal_vert:UM,meshnormal_frag:FM,meshphong_vert:NM,meshphong_frag:OM,meshphysical_vert:BM,meshphysical_frag:kM,meshtoon_vert:zM,meshtoon_frag:HM,points_vert:VM,points_frag:GM,shadow_vert:WM,shadow_frag:XM,sprite_vert:YM,sprite_frag:$M},Be={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Si={basic:{uniforms:En([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:En([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new gt(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:En([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:En([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:En([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new gt(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:En([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:En([Be.points,Be.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:En([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:En([Be.common,Be.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:En([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:En([Be.sprite,Be.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:En([Be.common,Be.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:En([Be.lights,Be.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Si.physical={uniforms:En([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};const ba={r:0,b:0,g:0},Bs=new Ci,qM=new Dt;function jM(n,e,t,i,s,r,o){const a=new gt(0);let l=r===!0?0:1,c,u,h=null,f=0,m=null;function v(x){let S=x.isScene===!0?x.background:null;return S&&S.isTexture&&(S=(x.backgroundBlurriness>0?t:e).get(S)),S}function _(x){let S=!1;const g=v(x);g===null?d(a,l):g&&g.isColor&&(d(g,1),S=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(x,S){const g=v(S);g&&(g.isCubeTexture||g.mapping===Rl)?(u===void 0&&(u=new Ot(new Ss(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:Qr(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Bs.copy(S.backgroundRotation),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),u.material.uniforms.envMap.value=g,u.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(qM.makeRotationFromEuler(Bs)),u.material.toneMapped=vt.getTransfer(g.colorSpace)!==Ct,(h!==g||f!==g.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,h=g,f=g.version,m=n.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new Ot(new un(2,2),new Zn({name:"BackgroundMaterial",uniforms:Qr(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=vt.getTransfer(g.colorSpace)!==Ct,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,m=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function d(x,S){x.getRGB(ba,Mm(n)),i.buffers.color.setClear(ba.r,ba.g,ba.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(x,S=1){a.set(x),l=S,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,d(a,l)},render:_,addToRenderList:p}}function KM(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(M,I,U,z,Y){let $=!1;const q=h(z,U,I);r!==q&&(r=q,c(r.object)),$=m(M,z,U,Y),$&&v(M,z,U,Y),Y!==null&&e.update(Y,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,g(M,I,U,z),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function h(M,I,U){const z=U.wireframe===!0;let Y=i[M.id];Y===void 0&&(Y={},i[M.id]=Y);let $=Y[I.id];$===void 0&&($={},Y[I.id]=$);let q=$[z];return q===void 0&&(q=f(l()),$[z]=q),q}function f(M){const I=[],U=[],z=[];for(let Y=0;Y<t;Y++)I[Y]=0,U[Y]=0,z[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:z,object:M,attributes:{},index:null}}function m(M,I,U,z){const Y=r.attributes,$=I.attributes;let q=0;const Q=U.getAttributes();for(const V in Q)if(Q[V].location>=0){const B=Y[V];let j=$[V];if(j===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(j=M.instanceColor)),B===void 0||B.attribute!==j||j&&B.data!==j.data)return!0;q++}return r.attributesNum!==q||r.index!==z}function v(M,I,U,z){const Y={},$=I.attributes;let q=0;const Q=U.getAttributes();for(const V in Q)if(Q[V].location>=0){let B=$[V];B===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(B=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(B=M.instanceColor));const j={};j.attribute=B,B&&B.data&&(j.data=B.data),Y[V]=j,q++}r.attributes=Y,r.attributesNum=q,r.index=z}function _(){const M=r.newAttributes;for(let I=0,U=M.length;I<U;I++)M[I]=0}function p(M){d(M,0)}function d(M,I){const U=r.newAttributes,z=r.enabledAttributes,Y=r.attributeDivisors;U[M]=1,z[M]===0&&(n.enableVertexAttribArray(M),z[M]=1),Y[M]!==I&&(n.vertexAttribDivisor(M,I),Y[M]=I)}function x(){const M=r.newAttributes,I=r.enabledAttributes;for(let U=0,z=I.length;U<z;U++)I[U]!==M[U]&&(n.disableVertexAttribArray(U),I[U]=0)}function S(M,I,U,z,Y,$,q){q===!0?n.vertexAttribIPointer(M,I,U,Y,$):n.vertexAttribPointer(M,I,U,z,Y,$)}function g(M,I,U,z){_();const Y=z.attributes,$=U.getAttributes(),q=I.defaultAttributeValues;for(const Q in $){const V=$[Q];if(V.location>=0){let ie=Y[Q];if(ie===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(ie=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(ie=M.instanceColor)),ie!==void 0){const B=ie.normalized,j=ie.itemSize,Z=e.get(ie);if(Z===void 0)continue;const de=Z.buffer,ne=Z.type,pe=Z.bytesPerElement,be=ne===n.INT||ne===n.UNSIGNED_INT||ie.gpuType===ah;if(ie.isInterleavedBufferAttribute){const ye=ie.data,ke=ye.stride,He=ie.offset;if(ye.isInstancedInterleavedBuffer){for(let Ge=0;Ge<V.locationSize;Ge++)d(V.location+Ge,ye.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Ge=0;Ge<V.locationSize;Ge++)p(V.location+Ge);n.bindBuffer(n.ARRAY_BUFFER,de);for(let Ge=0;Ge<V.locationSize;Ge++)S(V.location+Ge,j/V.locationSize,ne,B,ke*pe,(He+j/V.locationSize*Ge)*pe,be)}else{if(ie.isInstancedBufferAttribute){for(let ye=0;ye<V.locationSize;ye++)d(V.location+ye,ie.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ye=0;ye<V.locationSize;ye++)p(V.location+ye);n.bindBuffer(n.ARRAY_BUFFER,de);for(let ye=0;ye<V.locationSize;ye++)S(V.location+ye,j/V.locationSize,ne,B,j*pe,j/V.locationSize*ye*pe,be)}}else if(q!==void 0){const B=q[Q];if(B!==void 0)switch(B.length){case 2:n.vertexAttrib2fv(V.location,B);break;case 3:n.vertexAttrib3fv(V.location,B);break;case 4:n.vertexAttrib4fv(V.location,B);break;default:n.vertexAttrib1fv(V.location,B)}}}}x()}function A(){P();for(const M in i){const I=i[M];for(const U in I){const z=I[U];for(const Y in z)u(z[Y].object),delete z[Y];delete I[U]}delete i[M]}}function T(M){if(i[M.id]===void 0)return;const I=i[M.id];for(const U in I){const z=I[U];for(const Y in z)u(z[Y].object),delete z[Y];delete I[U]}delete i[M.id]}function E(M){for(const I in i){const U=i[I];if(U[M.id]===void 0)continue;const z=U[M.id];for(const Y in z)u(z[Y].object),delete z[Y];delete U[M.id]}}function P(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:y,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function ZM(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let m=0;for(let v=0;v<h;v++)m+=u[v];t.update(m,i,1)}function l(c,u,h,f){if(h===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<c.length;v++)o(c[v],u[v],f[v]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let v=0;for(let _=0;_<h;_++)v+=u[_]*f[_];t.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function JM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==ri&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const P=E===Jo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==es&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Ei&&!P)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),g=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=v>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:g,vertexTextures:A,maxSamples:T}}function QM(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new bi,a=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const m=h.length!==0||f||i!==0||s;return s=f,i=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,m){const v=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,d=n.get(h);if(!s||v===null||v.length===0||r&&!p)r?u(null):c();else{const x=r?0:i,S=x*4;let g=d.clippingState||null;l.value=g,g=u(v,f,S,m);for(let A=0;A!==S;++A)g[A]=t[A];d.clippingState=g,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,m,v){const _=h!==null?h.length:0;let p=null;if(_!==0){if(p=l.value,v!==!0||p===null){const d=m+_*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<d)&&(p=new Float32Array(d));for(let S=0,g=m;S!==_;++S,g+=4)o.copy(h[S]).applyMatrix4(x,a),o.normal.toArray(p,g),p[g+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function eb(n){let e=new WeakMap;function t(o,a){return a===iu?o.mapping=qr:a===su&&(o.mapping=jr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===iu||a===su)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new hx(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}class Rs extends bm{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ir=4,Vf=[.125,.215,.35,.446,.526,.582],Xs=20,hc=new Rs,Gf=new gt;let fc=null,dc=0,pc=0,mc=!1;const Hs=(1+Math.sqrt(5))/2,Sr=1/Hs,Wf=[new J(-Hs,Sr,0),new J(Hs,Sr,0),new J(-Sr,0,Hs),new J(Sr,0,Hs),new J(0,Hs,-Sr),new J(0,Hs,Sr),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)];class Xf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){fc=this._renderer.getRenderTarget(),dc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel(),mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$f(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fc,dc,pc),this._renderer.xr.enabled=mc,e.scissorTest=!1,Sa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qr||e.mapping===jr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fc=this._renderer.getRenderTarget(),dc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel(),mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:Jo,format:ri,colorSpace:so,depthBuffer:!1},s=Yf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yf(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tb(r)),this._blurMaterial=nb(r,e,t)}return s}_compileMaterial(e){const t=new Ot(this._lodPlanes[0],e);this._renderer.compile(t,hc)}_sceneToCubeUV(e,t,i,s){const a=new $n(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Gf),u.toneMapping=bs,u.autoClear=!1;const m=new Jr({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1}),v=new Ot(new Ss,m);let _=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,_=!0):(m.color.copy(Gf),_=!0);for(let d=0;d<6;d++){const x=d%3;x===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):x===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));const S=this._cubeSize;Sa(s,x*S,d>2?S:0,S,S),u.setRenderTarget(s),_&&u.render(v,a),u.render(e,a)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===qr||e.mapping===jr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=qf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$f());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ot(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;Sa(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,hc)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Wf[(s-r-1)%Wf.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Ot(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Xs-1),_=r/v,p=isFinite(r)?1+Math.floor(u*_):Xs;p>Xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Xs}`);const d=[];let x=0;for(let E=0;E<Xs;++E){const P=E/_,y=Math.exp(-P*P/2);d.push(y),E===0?x+=y:E<p&&(x+=2*y)}for(let E=0;E<d.length;E++)d[E]=d[E]/x;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:S}=this;f.dTheta.value=v,f.mipInt.value=S-i;const g=this._sizeLods[s],A=3*g*(s>S-Ir?s-S+Ir:0),T=4*(this._cubeSize-g);Sa(t,A,T,3*g,2*g),l.setRenderTarget(t),l.render(h,hc)}}function tb(n){const e=[],t=[],i=[];let s=n;const r=n-Ir+1+Vf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Ir?l=Vf[o-n+Ir-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,v=6,_=3,p=2,d=1,x=new Float32Array(_*v*m),S=new Float32Array(p*v*m),g=new Float32Array(d*v*m);for(let T=0;T<m;T++){const E=T%3*2/3-1,P=T>2?0:-1,y=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];x.set(y,_*v*T),S.set(f,p*v*T);const M=[T,T,T,T,T,T];g.set(M,d*v*T)}const A=new Cs;A.setAttribute("position",new Kn(x,_)),A.setAttribute("uv",new Kn(S,p)),A.setAttribute("faceIndex",new Kn(g,d)),e.push(A),s>Ir&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Yf(n,e,t){const i=new tr(n,e,t);return i.texture.mapping=Rl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Sa(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function nb(n,e,t){const i=new Float32Array(Xs),s=new J(0,1,0);return new Zn({name:"SphericalGaussianBlur",defines:{n:Xs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_h(),fragmentShader:`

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
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function $f(){return new Zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_h(),fragmentShader:`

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
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function qf(){return new Zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_h(),fragmentShader:`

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
	`}function ib(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===iu||l===su,u=l===qr||l===jr;if(c||u){let h=e.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Xf(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const m=a.image;return c&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new Xf(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function sb(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Ao("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function rb(n,e,t,i){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const v in f.attributes)e.remove(f.attributes[v]);for(const v in f.morphAttributes){const _=f.morphAttributes[v];for(let p=0,d=_.length;p<d;p++)e.remove(_[p])}f.removeEventListener("dispose",o),delete s[f.id];const m=r.get(f);m&&(e.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(h){const f=h.attributes;for(const v in f)e.update(f[v],n.ARRAY_BUFFER);const m=h.morphAttributes;for(const v in m){const _=m[v];for(let p=0,d=_.length;p<d;p++)e.update(_[p],n.ARRAY_BUFFER)}}function c(h){const f=[],m=h.index,v=h.attributes.position;let _=0;if(m!==null){const x=m.array;_=m.version;for(let S=0,g=x.length;S<g;S+=3){const A=x[S+0],T=x[S+1],E=x[S+2];f.push(A,T,T,E,E,A)}}else if(v!==void 0){const x=v.array;_=v.version;for(let S=0,g=x.length/3-1;S<g;S+=3){const A=S+0,T=S+1,E=S+2;f.push(A,T,T,E,E,A)}}else return;const p=new(mm(f)?ym:xm)(f,1);p.version=_;const d=r.get(h);d&&e.remove(d),r.set(h,p)}function u(h){const f=r.get(h);if(f){const m=h.index;m!==null&&f.version<m.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function ob(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,m){n.drawElements(i,m,r,f*o),t.update(m,i,1)}function c(f,m,v){v!==0&&(n.drawElementsInstanced(i,m,r,f*o,v),t.update(m,i,v))}function u(f,m,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,f,0,v);let p=0;for(let d=0;d<v;d++)p+=m[d];t.update(p,i,1)}function h(f,m,v,_){if(v===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)c(f[d]/o,m[d],_[d]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,r,f,0,_,0,v);let d=0;for(let x=0;x<v;x++)d+=m[x]*_[x];t.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function ab(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function lb(n,e,t){const i=new WeakMap,s=new zt;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let M=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",M)};var m=M;f!==void 0&&f.texture.dispose();const v=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let g=0;v===!0&&(g=1),_===!0&&(g=2),p===!0&&(g=3);let A=a.attributes.position.count*g,T=1;A>e.maxTextureSize&&(T=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const E=new Float32Array(A*T*4*h),P=new vm(E,A,T,h);P.type=Ei,P.needsUpdate=!0;const y=g*4;for(let I=0;I<h;I++){const U=d[I],z=x[I],Y=S[I],$=A*T*4*I;for(let q=0;q<U.count;q++){const Q=q*y;v===!0&&(s.fromBufferAttribute(U,q),E[$+Q+0]=s.x,E[$+Q+1]=s.y,E[$+Q+2]=s.z,E[$+Q+3]=0),_===!0&&(s.fromBufferAttribute(z,q),E[$+Q+4]=s.x,E[$+Q+5]=s.y,E[$+Q+6]=s.z,E[$+Q+7]=0),p===!0&&(s.fromBufferAttribute(Y,q),E[$+Q+8]=s.x,E[$+Q+9]=s.y,E[$+Q+10]=s.z,E[$+Q+11]=Y.itemSize===4?s.w:1)}}f={count:h,texture:P,size:new rt(A,T)},i.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let v=0;for(let p=0;p<c.length;p++)v+=c[p];const _=a.morphTargetsRelative?1:1-v;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function cb(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}class Em extends bn{constructor(e,t,i,s,r,o,a,l,c,u=Gr){if(u!==Gr&&u!==Zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Gr&&(i=er),i===void 0&&u===Zr&&(i=Kr),super(null,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Gn,this.minFilter=l!==void 0?l:Gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Tm=new bn,jf=new Em(1,1),Am=new vm,Cm=new j_,Rm=new Sm,Kf=[],Zf=[],Jf=new Float32Array(16),Qf=new Float32Array(9),ed=new Float32Array(4);function oo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Kf[s];if(r===void 0&&(r=new Float32Array(s),Kf[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Dl(n,e){let t=Zf[e];t===void 0&&(t=new Int32Array(e),Zf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ub(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function hb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2fv(this.addr,e),Qt(t,e)}}function fb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;n.uniform3fv(this.addr,e),Qt(t,e)}}function db(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4fv(this.addr,e),Qt(t,e)}}function pb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,i))return;ed.set(i),n.uniformMatrix2fv(this.addr,!1,ed),Qt(t,i)}}function mb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,i))return;Qf.set(i),n.uniformMatrix3fv(this.addr,!1,Qf),Qt(t,i)}}function gb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,i))return;Jf.set(i),n.uniformMatrix4fv(this.addr,!1,Jf),Qt(t,i)}}function vb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function _b(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2iv(this.addr,e),Qt(t,e)}}function xb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3iv(this.addr,e),Qt(t,e)}}function yb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4iv(this.addr,e),Qt(t,e)}}function Mb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function bb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2uiv(this.addr,e),Qt(t,e)}}function Sb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3uiv(this.addr,e),Qt(t,e)}}function wb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4uiv(this.addr,e),Qt(t,e)}}function Eb(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(jf.compareFunction=pm,r=jf):r=Tm,t.setTexture2D(e||r,s)}function Tb(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Cm,s)}function Ab(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Rm,s)}function Cb(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Am,s)}function Rb(n){switch(n){case 5126:return ub;case 35664:return hb;case 35665:return fb;case 35666:return db;case 35674:return pb;case 35675:return mb;case 35676:return gb;case 5124:case 35670:return vb;case 35667:case 35671:return _b;case 35668:case 35672:return xb;case 35669:case 35673:return yb;case 5125:return Mb;case 36294:return bb;case 36295:return Sb;case 36296:return wb;case 35678:case 36198:case 36298:case 36306:case 35682:return Eb;case 35679:case 36299:case 36307:return Tb;case 35680:case 36300:case 36308:case 36293:return Ab;case 36289:case 36303:case 36311:case 36292:return Cb}}function Pb(n,e){n.uniform1fv(this.addr,e)}function Db(n,e){const t=oo(e,this.size,2);n.uniform2fv(this.addr,t)}function Lb(n,e){const t=oo(e,this.size,3);n.uniform3fv(this.addr,t)}function Ib(n,e){const t=oo(e,this.size,4);n.uniform4fv(this.addr,t)}function Ub(n,e){const t=oo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Fb(n,e){const t=oo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Nb(n,e){const t=oo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ob(n,e){n.uniform1iv(this.addr,e)}function Bb(n,e){n.uniform2iv(this.addr,e)}function kb(n,e){n.uniform3iv(this.addr,e)}function zb(n,e){n.uniform4iv(this.addr,e)}function Hb(n,e){n.uniform1uiv(this.addr,e)}function Vb(n,e){n.uniform2uiv(this.addr,e)}function Gb(n,e){n.uniform3uiv(this.addr,e)}function Wb(n,e){n.uniform4uiv(this.addr,e)}function Xb(n,e,t){const i=this.cache,s=e.length,r=Dl(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Tm,r[o])}function Yb(n,e,t){const i=this.cache,s=e.length,r=Dl(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Cm,r[o])}function $b(n,e,t){const i=this.cache,s=e.length,r=Dl(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Rm,r[o])}function qb(n,e,t){const i=this.cache,s=e.length,r=Dl(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Am,r[o])}function jb(n){switch(n){case 5126:return Pb;case 35664:return Db;case 35665:return Lb;case 35666:return Ib;case 35674:return Ub;case 35675:return Fb;case 35676:return Nb;case 5124:case 35670:return Ob;case 35667:case 35671:return Bb;case 35668:case 35672:return kb;case 35669:case 35673:return zb;case 5125:return Hb;case 36294:return Vb;case 36295:return Gb;case 36296:return Wb;case 35678:case 36198:case 36298:case 36306:case 35682:return Xb;case 35679:case 36299:case 36307:return Yb;case 35680:case 36300:case 36308:case 36293:return $b;case 36289:case 36303:case 36311:case 36292:return qb}}class Kb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Rb(t.type)}}class Zb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jb(t.type)}}class Jb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const gc=/(\w+)(\])?(\[|\.)?/g;function td(n,e){n.seq.push(e),n.map[e.id]=e}function Qb(n,e,t){const i=n.name,s=i.length;for(gc.lastIndex=0;;){const r=gc.exec(i),o=gc.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){td(t,c===void 0?new Kb(a,n,e):new Zb(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Jb(a),td(t,h)),t=h}}}class ja{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Qb(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function nd(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const eS=37297;let tS=0;function nS(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const id=new ut;function iS(n){vt._getMatrix(id,vt.workingColorSpace,n);const e=`mat3( ${id.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(n)){case Pl:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function sd(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+nS(n.getShaderSource(e),o)}else return s}function sS(n,e){const t=iS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function rS(n,e){let t;switch(e){case a_:t="Linear";break;case l_:t="Reinhard";break;case c_:t="Cineon";break;case u_:t="ACESFilmic";break;case f_:t="AgX";break;case d_:t="Neutral";break;case h_:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const wa=new J;function oS(){vt.getLuminanceCoefficients(wa);const n=wa.x.toFixed(4),e=wa.y.toFixed(4),t=wa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function aS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Co).join(`
`)}function lS(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function cS(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Co(n){return n!==""}function rd(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function od(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const uS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fu(n){return n.replace(uS,fS)}const hS=new Map;function fS(n,e){let t=dt[e];if(t===void 0){const i=hS.get(e);if(i!==void 0)t=dt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Fu(t)}const dS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ad(n){return n.replace(dS,pS)}function pS(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ld(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function mS(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===nm?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===z0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ki&&(e="SHADOWMAP_TYPE_VSM"),e}function gS(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case qr:case jr:e="ENVMAP_TYPE_CUBE";break;case Rl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function vS(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case jr:e="ENVMAP_MODE_REFRACTION";break}return e}function _S(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case oh:e="ENVMAP_BLENDING_MULTIPLY";break;case r_:e="ENVMAP_BLENDING_MIX";break;case o_:e="ENVMAP_BLENDING_ADD";break}return e}function xS(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function yS(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=mS(t),c=gS(t),u=vS(t),h=_S(t),f=xS(t),m=aS(t),v=lS(r),_=s.createProgram();let p,d,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Co).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Co).join(`
`),d.length>0&&(d+=`
`)):(p=[ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Co).join(`
`),d=[ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bs?"#define TONE_MAPPING":"",t.toneMapping!==bs?dt.tonemapping_pars_fragment:"",t.toneMapping!==bs?rS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,sS("linearToOutputTexel",t.outputColorSpace),oS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Co).join(`
`)),o=Fu(o),o=rd(o,t),o=od(o,t),a=Fu(a),a=rd(a,t),a=od(a,t),o=ad(o),a=ad(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===yf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const S=x+p+o,g=x+d+a,A=nd(s,s.VERTEX_SHADER,S),T=nd(s,s.FRAGMENT_SHADER,g);s.attachShader(_,A),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(I){if(n.debug.checkShaderErrors){const U=s.getProgramInfoLog(_).trim(),z=s.getShaderInfoLog(A).trim(),Y=s.getShaderInfoLog(T).trim();let $=!0,q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,A,T);else{const Q=sd(s,A,"vertex"),V=sd(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+U+`
`+Q+`
`+V)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(z===""||Y==="")&&(q=!1);q&&(I.diagnostics={runnable:$,programLog:U,vertexShader:{log:z,prefix:p},fragmentShader:{log:Y,prefix:d}})}s.deleteShader(A),s.deleteShader(T),P=new ja(s,_),y=cS(s,_)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,eS)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tS++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=T,this}let MS=0;class bS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new SS(e),t.set(e,i)),i}}class SS{constructor(e){this.id=MS++,this.code=e,this.usedTimes=0}}function wS(n,e,t,i,s,r,o){const a=new gh,l=new bS,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,M,I,U,z){const Y=U.fog,$=z.geometry,q=y.isMeshStandardMaterial?U.environment:null,Q=(y.isMeshStandardMaterial?t:e).get(y.envMap||q),V=Q&&Q.mapping===Rl?Q.image.height:null,ie=v[y.type];y.precision!==null&&(m=s.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const B=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,j=B!==void 0?B.length:0;let Z=0;$.morphAttributes.position!==void 0&&(Z=1),$.morphAttributes.normal!==void 0&&(Z=2),$.morphAttributes.color!==void 0&&(Z=3);let de,ne,pe,be;if(ie){const Je=Si[ie];de=Je.vertexShader,ne=Je.fragmentShader}else de=y.vertexShader,ne=y.fragmentShader,l.update(y),pe=l.getVertexShaderID(y),be=l.getFragmentShaderID(y);const ye=n.getRenderTarget(),ke=n.state.buffers.depth.getReversed(),He=z.isInstancedMesh===!0,Ge=z.isBatchedMesh===!0,Se=!!y.map,D=!!y.matcap,O=!!Q,R=!!y.aoMap,ge=!!y.lightMap,re=!!y.bumpMap,se=!!y.normalMap,ue=!!y.displacementMap,xe=!!y.emissiveMap,fe=!!y.metalnessMap,w=!!y.roughnessMap,b=y.anisotropy>0,L=y.clearcoat>0,G=y.dispersion>0,ee=y.iridescence>0,ae=y.sheen>0,Te=y.transmission>0,we=b&&!!y.anisotropyMap,Ce=L&&!!y.clearcoatMap,Ye=L&&!!y.clearcoatNormalMap,N=L&&!!y.clearcoatRoughnessMap,H=ee&&!!y.iridescenceMap,oe=ee&&!!y.iridescenceThicknessMap,Ae=ae&&!!y.sheenColorMap,Me=ae&&!!y.sheenRoughnessMap,Ne=!!y.specularMap,Fe=!!y.specularColorMap,We=!!y.specularIntensityMap,X=Te&&!!y.transmissionMap,De=Te&&!!y.thicknessMap,F=!!y.gradientMap,W=!!y.alphaMap,le=y.alphaTest>0,me=!!y.alphaHash,Pe=!!y.extensions;let $e=bs;y.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&($e=n.toneMapping);const et={shaderID:ie,shaderType:y.type,shaderName:y.name,vertexShader:de,fragmentShader:ne,defines:y.defines,customVertexShaderID:pe,customFragmentShaderID:be,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:Ge,batchingColor:Ge&&z._colorsTexture!==null,instancing:He,instancingColor:He&&z.instanceColor!==null,instancingMorph:He&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ye===null?n.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:so,alphaToCoverage:!!y.alphaToCoverage,map:Se,matcap:D,envMap:O,envMapMode:O&&Q.mapping,envMapCubeUVHeight:V,aoMap:R,lightMap:ge,bumpMap:re,normalMap:se,displacementMap:f&&ue,emissiveMap:xe,normalMapObjectSpace:se&&y.normalMapType===v_,normalMapTangentSpace:se&&y.normalMapType===dm,metalnessMap:fe,roughnessMap:w,anisotropy:b,anisotropyMap:we,clearcoat:L,clearcoatMap:Ce,clearcoatNormalMap:Ye,clearcoatRoughnessMap:N,dispersion:G,iridescence:ee,iridescenceMap:H,iridescenceThicknessMap:oe,sheen:ae,sheenColorMap:Ae,sheenRoughnessMap:Me,specularMap:Ne,specularColorMap:Fe,specularIntensityMap:We,transmission:Te,transmissionMap:X,thicknessMap:De,gradientMap:F,opaque:y.transparent===!1&&y.blending===Vr&&y.alphaToCoverage===!1,alphaMap:W,alphaTest:le,alphaHash:me,combine:y.combine,mapUv:Se&&_(y.map.channel),aoMapUv:R&&_(y.aoMap.channel),lightMapUv:ge&&_(y.lightMap.channel),bumpMapUv:re&&_(y.bumpMap.channel),normalMapUv:se&&_(y.normalMap.channel),displacementMapUv:ue&&_(y.displacementMap.channel),emissiveMapUv:xe&&_(y.emissiveMap.channel),metalnessMapUv:fe&&_(y.metalnessMap.channel),roughnessMapUv:w&&_(y.roughnessMap.channel),anisotropyMapUv:we&&_(y.anisotropyMap.channel),clearcoatMapUv:Ce&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:Ye&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:H&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Me&&_(y.sheenRoughnessMap.channel),specularMapUv:Ne&&_(y.specularMap.channel),specularColorMapUv:Fe&&_(y.specularColorMap.channel),specularIntensityMapUv:We&&_(y.specularIntensityMap.channel),transmissionMapUv:X&&_(y.transmissionMap.channel),thicknessMapUv:De&&_(y.thicknessMap.channel),alphaMapUv:W&&_(y.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(se||b),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!$.attributes.uv&&(Se||W),fog:!!Y,useFog:y.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ke,skinning:z.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:Z,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:$e,decodeVideoTexture:Se&&y.map.isVideoTexture===!0&&vt.getTransfer(y.map.colorSpace)===Ct,decodeVideoTextureEmissive:xe&&y.emissiveMap.isVideoTexture===!0&&vt.getTransfer(y.emissiveMap.colorSpace)===Ct,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ii,flipSided:y.side===Fn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Pe&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&y.extensions.multiDraw===!0||Ge)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return et.vertexUv1s=c.has(1),et.vertexUv2s=c.has(2),et.vertexUv3s=c.has(3),c.clear(),et}function d(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const I in y.defines)M.push(I),M.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(x(M,y),S(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function x(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function S(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function g(y){const M=v[y.type];let I;if(M){const U=Si[M];I=ax.clone(U.uniforms)}else I=y.uniforms;return I}function A(y,M){let I;for(let U=0,z=u.length;U<z;U++){const Y=u[U];if(Y.cacheKey===M){I=Y,++I.usedTimes;break}}return I===void 0&&(I=new yS(n,M,y,r),u.push(I)),I}function T(y){if(--y.usedTimes===0){const M=u.indexOf(y);u[M]=u[u.length-1],u.pop(),y.destroy()}}function E(y){l.remove(y)}function P(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:g,acquireProgram:A,releaseProgram:T,releaseShaderCache:E,programs:u,dispose:P}}function ES(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function TS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function cd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ud(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,f,m,v,_,p){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:m,groupOrder:v,renderOrder:h.renderOrder,z:_,group:p},n[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=m,d.groupOrder=v,d.renderOrder=h.renderOrder,d.z=_,d.group=p),e++,d}function a(h,f,m,v,_,p){const d=o(h,f,m,v,_,p);m.transmission>0?i.push(d):m.transparent===!0?s.push(d):t.push(d)}function l(h,f,m,v,_,p){const d=o(h,f,m,v,_,p);m.transmission>0?i.unshift(d):m.transparent===!0?s.unshift(d):t.unshift(d)}function c(h,f){t.length>1&&t.sort(h||TS),i.length>1&&i.sort(f||cd),s.length>1&&s.sort(f||cd)}function u(){for(let h=e,f=n.length;h<f;h++){const m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function AS(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new ud,n.set(i,[o])):s>=r.length?(o=new ud,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function CS(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new J,color:new gt};break;case"SpotLight":t={position:new J,direction:new J,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new gt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":t={color:new gt,position:new J,halfWidth:new J,halfHeight:new J};break}return n[e.id]=t,t}}}function RS(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let PS=0;function DS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function LS(n){const e=new CS,t=RS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new J);const s=new J,r=new Dt,o=new Dt;function a(c){let u=0,h=0,f=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let m=0,v=0,_=0,p=0,d=0,x=0,S=0,g=0,A=0,T=0,E=0;c.sort(DS);for(let y=0,M=c.length;y<M;y++){const I=c[y],U=I.color,z=I.intensity,Y=I.distance,$=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=U.r*z,h+=U.g*z,f+=U.b*z;else if(I.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(I.sh.coefficients[q],z);E++}else if(I.isDirectionalLight){const q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const Q=I.shadow,V=t.get(I);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,i.directionalShadow[m]=V,i.directionalShadowMap[m]=$,i.directionalShadowMatrix[m]=I.shadow.matrix,x++}i.directional[m]=q,m++}else if(I.isSpotLight){const q=e.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(U).multiplyScalar(z),q.distance=Y,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,i.spot[_]=q;const Q=I.shadow;if(I.map&&(i.spotLightMap[A]=I.map,A++,Q.updateMatrices(I),I.castShadow&&T++),i.spotLightMatrix[_]=Q.matrix,I.castShadow){const V=t.get(I);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,i.spotShadow[_]=V,i.spotShadowMap[_]=$,g++}_++}else if(I.isRectAreaLight){const q=e.get(I);q.color.copy(U).multiplyScalar(z),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),i.rectArea[p]=q,p++}else if(I.isPointLight){const q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){const Q=I.shadow,V=t.get(I);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,V.shadowCameraNear=Q.camera.near,V.shadowCameraFar=Q.camera.far,i.pointShadow[v]=V,i.pointShadowMap[v]=$,i.pointShadowMatrix[v]=I.shadow.matrix,S++}i.point[v]=q,v++}else if(I.isHemisphereLight){const q=e.get(I);q.skyColor.copy(I.color).multiplyScalar(z),q.groundColor.copy(I.groundColor).multiplyScalar(z),i.hemi[d]=q,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Be.LTC_FLOAT_1,i.rectAreaLTC2=Be.LTC_FLOAT_2):(i.rectAreaLTC1=Be.LTC_HALF_1,i.rectAreaLTC2=Be.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const P=i.hash;(P.directionalLength!==m||P.pointLength!==v||P.spotLength!==_||P.rectAreaLength!==p||P.hemiLength!==d||P.numDirectionalShadows!==x||P.numPointShadows!==S||P.numSpotShadows!==g||P.numSpotMaps!==A||P.numLightProbes!==E)&&(i.directional.length=m,i.spot.length=_,i.rectArea.length=p,i.point.length=v,i.hemi.length=d,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=g,i.spotShadowMap.length=g,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=g+A-T,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=E,P.directionalLength=m,P.pointLength=v,P.spotLength=_,P.rectAreaLength=p,P.hemiLength=d,P.numDirectionalShadows=x,P.numPointShadows=S,P.numSpotShadows=g,P.numSpotMaps=A,P.numLightProbes=E,i.version=PS++)}function l(c,u){let h=0,f=0,m=0,v=0,_=0;const p=u.matrixWorldInverse;for(let d=0,x=c.length;d<x;d++){const S=c[d];if(S.isDirectionalLight){const g=i.directional[h];g.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(p),h++}else if(S.isSpotLight){const g=i.spot[m];g.position.setFromMatrixPosition(S.matrixWorld),g.position.applyMatrix4(p),g.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(p),m++}else if(S.isRectAreaLight){const g=i.rectArea[v];g.position.setFromMatrixPosition(S.matrixWorld),g.position.applyMatrix4(p),o.identity(),r.copy(S.matrixWorld),r.premultiply(p),o.extractRotation(r),g.halfWidth.set(S.width*.5,0,0),g.halfHeight.set(0,S.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),v++}else if(S.isPointLight){const g=i.point[f];g.position.setFromMatrixPosition(S.matrixWorld),g.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){const g=i.hemi[_];g.direction.setFromMatrixPosition(S.matrixWorld),g.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:i}}function hd(n){const e=new LS(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function IS(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new hd(n),e.set(s,[a])):r>=o.length?(a=new hd(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}class US extends ro{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=m_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class FS extends ro{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const NS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,OS=`uniform sampler2D shadow_pass;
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
}`;function BS(n,e,t){let i=new vh;const s=new rt,r=new rt,o=new zt,a=new US({depthPacking:g_}),l=new FS,c={},u=t.maxTextureSize,h={[Qi]:Fn,[Fn]:Qi,[ii]:ii},f=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:NS,fragmentShader:OS}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const v=new Cs;v.setAttribute("position",new Kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ot(v,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nm;let d=this.type;this.render=function(T,E,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const y=n.getRenderTarget(),M=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Ms),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const z=d!==ki&&this.type===ki,Y=d===ki&&this.type!==ki;for(let $=0,q=T.length;$<q;$++){const Q=T[$],V=Q.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const ie=V.getFrameExtents();if(s.multiply(ie),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ie.x),s.x=r.x*ie.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ie.y),s.y=r.y*ie.y,V.mapSize.y=r.y)),V.map===null||z===!0||Y===!0){const j=this.type!==ki?{minFilter:Gn,magFilter:Gn}:{};V.map!==null&&V.map.dispose(),V.map=new tr(s.x,s.y,j),V.map.texture.name=Q.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();const B=V.getViewportCount();for(let j=0;j<B;j++){const Z=V.getViewport(j);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),U.viewport(o),V.updateMatrices(Q,j),i=V.getFrustum(),g(E,P,V.camera,Q,this.type)}V.isPointLightShadow!==!0&&this.type===ki&&x(V,P),V.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(y,M,I)};function x(T,E){const P=e.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new tr(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(E,null,P,f,_,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(E,null,P,m,_,null)}function S(T,E,P,y){let M=null;const I=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)M=I;else if(M=P.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const U=M.uuid,z=E.uuid;let Y=c[U];Y===void 0&&(Y={},c[U]=Y);let $=Y[z];$===void 0&&($=M.clone(),Y[z]=$,E.addEventListener("dispose",A)),M=$}if(M.visible=E.visible,M.wireframe=E.wireframe,y===ki?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:h[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const U=n.properties.get(M);U.light=P}return M}function g(T,E,P,y,M){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===ki)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);const z=e.update(T),Y=T.material;if(Array.isArray(Y)){const $=z.groups;for(let q=0,Q=$.length;q<Q;q++){const V=$[q],ie=Y[V.materialIndex];if(ie&&ie.visible){const B=S(T,ie,y,M);T.onBeforeShadow(n,T,E,P,z,B,V),n.renderBufferDirect(P,null,z,B,T,V),T.onAfterShadow(n,T,E,P,z,B,V)}}}else if(Y.visible){const $=S(T,Y,y,M);T.onBeforeShadow(n,T,E,P,z,$,null),n.renderBufferDirect(P,null,z,$,T,null),T.onAfterShadow(n,T,E,P,z,$,null)}}const U=T.children;for(let z=0,Y=U.length;z<Y;z++)g(U[z],E,P,y,M)}function A(T){T.target.removeEventListener("dispose",A);for(const P in c){const y=c[P],M=T.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}const kS={[Kc]:Zc,[Jc]:tu,[Qc]:nu,[$r]:eu,[Zc]:Kc,[tu]:Jc,[nu]:Qc,[eu]:$r};function zS(n,e){function t(){let X=!1;const De=new zt;let F=null;const W=new zt(0,0,0,0);return{setMask:function(le){F!==le&&!X&&(n.colorMask(le,le,le,le),F=le)},setLocked:function(le){X=le},setClear:function(le,me,Pe,$e,et){et===!0&&(le*=$e,me*=$e,Pe*=$e),De.set(le,me,Pe,$e),W.equals(De)===!1&&(n.clearColor(le,me,Pe,$e),W.copy(De))},reset:function(){X=!1,F=null,W.set(-1,0,0,0)}}}function i(){let X=!1,De=!1,F=null,W=null,le=null;return{setReversed:function(me){if(De!==me){const Pe=e.get("EXT_clip_control");De?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT);const $e=le;le=null,this.setClear($e)}De=me},getReversed:function(){return De},setTest:function(me){me?ye(n.DEPTH_TEST):ke(n.DEPTH_TEST)},setMask:function(me){F!==me&&!X&&(n.depthMask(me),F=me)},setFunc:function(me){if(De&&(me=kS[me]),W!==me){switch(me){case Kc:n.depthFunc(n.NEVER);break;case Zc:n.depthFunc(n.ALWAYS);break;case Jc:n.depthFunc(n.LESS);break;case $r:n.depthFunc(n.LEQUAL);break;case Qc:n.depthFunc(n.EQUAL);break;case eu:n.depthFunc(n.GEQUAL);break;case tu:n.depthFunc(n.GREATER);break;case nu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}W=me}},setLocked:function(me){X=me},setClear:function(me){le!==me&&(De&&(me=1-me),n.clearDepth(me),le=me)},reset:function(){X=!1,F=null,W=null,le=null,De=!1}}}function s(){let X=!1,De=null,F=null,W=null,le=null,me=null,Pe=null,$e=null,et=null;return{setTest:function(Je){X||(Je?ye(n.STENCIL_TEST):ke(n.STENCIL_TEST))},setMask:function(Je){De!==Je&&!X&&(n.stencilMask(Je),De=Je)},setFunc:function(Je,ht,pt){(F!==Je||W!==ht||le!==pt)&&(n.stencilFunc(Je,ht,pt),F=Je,W=ht,le=pt)},setOp:function(Je,ht,pt){(me!==Je||Pe!==ht||$e!==pt)&&(n.stencilOp(Je,ht,pt),me=Je,Pe=ht,$e=pt)},setLocked:function(Je){X=Je},setClear:function(Je){et!==Je&&(n.clearStencil(Je),et=Je)},reset:function(){X=!1,De=null,F=null,W=null,le=null,me=null,Pe=null,$e=null,et=null}}}const r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,m=[],v=null,_=!1,p=null,d=null,x=null,S=null,g=null,A=null,T=null,E=new gt(0,0,0),P=0,y=!1,M=null,I=null,U=null,z=null,Y=null;const $=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,Q=0;const V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(V)[1]),q=Q>=1):V.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),q=Q>=2);let ie=null,B={};const j=n.getParameter(n.SCISSOR_BOX),Z=n.getParameter(n.VIEWPORT),de=new zt().fromArray(j),ne=new zt().fromArray(Z);function pe(X,De,F,W){const le=new Uint8Array(4),me=n.createTexture();n.bindTexture(X,me),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pe=0;Pe<F;Pe++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(De,0,n.RGBA,1,1,W,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(De+Pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return me}const be={};be[n.TEXTURE_2D]=pe(n.TEXTURE_2D,n.TEXTURE_2D,1),be[n.TEXTURE_CUBE_MAP]=pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[n.TEXTURE_2D_ARRAY]=pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),be[n.TEXTURE_3D]=pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ye(n.DEPTH_TEST),o.setFunc($r),re(!1),se(mf),ye(n.CULL_FACE),R(Ms);function ye(X){u[X]!==!0&&(n.enable(X),u[X]=!0)}function ke(X){u[X]!==!1&&(n.disable(X),u[X]=!1)}function He(X,De){return h[X]!==De?(n.bindFramebuffer(X,De),h[X]=De,X===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=De),X===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=De),!0):!1}function Ge(X,De){let F=m,W=!1;if(X){F=f.get(De),F===void 0&&(F=[],f.set(De,F));const le=X.textures;if(F.length!==le.length||F[0]!==n.COLOR_ATTACHMENT0){for(let me=0,Pe=le.length;me<Pe;me++)F[me]=n.COLOR_ATTACHMENT0+me;F.length=le.length,W=!0}}else F[0]!==n.BACK&&(F[0]=n.BACK,W=!0);W&&n.drawBuffers(F)}function Se(X){return v!==X?(n.useProgram(X),v=X,!0):!1}const D={[Ws]:n.FUNC_ADD,[V0]:n.FUNC_SUBTRACT,[G0]:n.FUNC_REVERSE_SUBTRACT};D[W0]=n.MIN,D[X0]=n.MAX;const O={[Y0]:n.ZERO,[$0]:n.ONE,[q0]:n.SRC_COLOR,[qc]:n.SRC_ALPHA,[e_]:n.SRC_ALPHA_SATURATE,[J0]:n.DST_COLOR,[K0]:n.DST_ALPHA,[j0]:n.ONE_MINUS_SRC_COLOR,[jc]:n.ONE_MINUS_SRC_ALPHA,[Q0]:n.ONE_MINUS_DST_COLOR,[Z0]:n.ONE_MINUS_DST_ALPHA,[t_]:n.CONSTANT_COLOR,[n_]:n.ONE_MINUS_CONSTANT_COLOR,[i_]:n.CONSTANT_ALPHA,[s_]:n.ONE_MINUS_CONSTANT_ALPHA};function R(X,De,F,W,le,me,Pe,$e,et,Je){if(X===Ms){_===!0&&(ke(n.BLEND),_=!1);return}if(_===!1&&(ye(n.BLEND),_=!0),X!==H0){if(X!==p||Je!==y){if((d!==Ws||g!==Ws)&&(n.blendEquation(n.FUNC_ADD),d=Ws,g=Ws),Je)switch(X){case Vr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gf:n.blendFunc(n.ONE,n.ONE);break;case vf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _f:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gf:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case vf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _f:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}x=null,S=null,A=null,T=null,E.set(0,0,0),P=0,p=X,y=Je}return}le=le||De,me=me||F,Pe=Pe||W,(De!==d||le!==g)&&(n.blendEquationSeparate(D[De],D[le]),d=De,g=le),(F!==x||W!==S||me!==A||Pe!==T)&&(n.blendFuncSeparate(O[F],O[W],O[me],O[Pe]),x=F,S=W,A=me,T=Pe),($e.equals(E)===!1||et!==P)&&(n.blendColor($e.r,$e.g,$e.b,et),E.copy($e),P=et),p=X,y=!1}function ge(X,De){X.side===ii?ke(n.CULL_FACE):ye(n.CULL_FACE);let F=X.side===Fn;De&&(F=!F),re(F),X.blending===Vr&&X.transparent===!1?R(Ms):R(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);const W=X.stencilWrite;a.setTest(W),W&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),xe(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ye(n.SAMPLE_ALPHA_TO_COVERAGE):ke(n.SAMPLE_ALPHA_TO_COVERAGE)}function re(X){M!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),M=X)}function se(X){X!==B0?(ye(n.CULL_FACE),X!==I&&(X===mf?n.cullFace(n.BACK):X===k0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ke(n.CULL_FACE),I=X}function ue(X){X!==U&&(q&&n.lineWidth(X),U=X)}function xe(X,De,F){X?(ye(n.POLYGON_OFFSET_FILL),(z!==De||Y!==F)&&(n.polygonOffset(De,F),z=De,Y=F)):ke(n.POLYGON_OFFSET_FILL)}function fe(X){X?ye(n.SCISSOR_TEST):ke(n.SCISSOR_TEST)}function w(X){X===void 0&&(X=n.TEXTURE0+$-1),ie!==X&&(n.activeTexture(X),ie=X)}function b(X,De,F){F===void 0&&(ie===null?F=n.TEXTURE0+$-1:F=ie);let W=B[F];W===void 0&&(W={type:void 0,texture:void 0},B[F]=W),(W.type!==X||W.texture!==De)&&(ie!==F&&(n.activeTexture(F),ie=F),n.bindTexture(X,De||be[X]),W.type=X,W.texture=De)}function L(){const X=B[ie];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function G(){try{n.compressedTexImage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ee(){try{n.compressedTexImage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ae(){try{n.texSubImage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Te(){try{n.texSubImage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function we(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ce(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ye(){try{n.texStorage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function N(){try{n.texStorage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function H(){try{n.texImage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function oe(){try{n.texImage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ae(X){de.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),de.copy(X))}function Me(X){ne.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),ne.copy(X))}function Ne(X,De){let F=c.get(De);F===void 0&&(F=new WeakMap,c.set(De,F));let W=F.get(X);W===void 0&&(W=n.getUniformBlockIndex(De,X.name),F.set(X,W))}function Fe(X,De){const W=c.get(De).get(X);l.get(De)!==W&&(n.uniformBlockBinding(De,W,X.__bindingPointIndex),l.set(De,W))}function We(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ie=null,B={},h={},f=new WeakMap,m=[],v=null,_=!1,p=null,d=null,x=null,S=null,g=null,A=null,T=null,E=new gt(0,0,0),P=0,y=!1,M=null,I=null,U=null,z=null,Y=null,de.set(0,0,n.canvas.width,n.canvas.height),ne.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ye,disable:ke,bindFramebuffer:He,drawBuffers:Ge,useProgram:Se,setBlending:R,setMaterial:ge,setFlipSided:re,setCullFace:se,setLineWidth:ue,setPolygonOffset:xe,setScissorTest:fe,activeTexture:w,bindTexture:b,unbindTexture:L,compressedTexImage2D:G,compressedTexImage3D:ee,texImage2D:H,texImage3D:oe,updateUBOMapping:Ne,uniformBlockBinding:Fe,texStorage2D:Ye,texStorage3D:N,texSubImage2D:ae,texSubImage3D:Te,compressedTexSubImage2D:we,compressedTexSubImage3D:Ce,scissor:Ae,viewport:Me,reset:We}}function fd(n,e,t,i){const s=HS(i);switch(t){case am:return n*e;case cm:return n*e;case um:return n*e*2;case uh:return n*e/s.components*s.byteLength;case hh:return n*e/s.components*s.byteLength;case hm:return n*e*2/s.components*s.byteLength;case fh:return n*e*2/s.components*s.byteLength;case lm:return n*e*3/s.components*s.byteLength;case ri:return n*e*4/s.components*s.byteLength;case dh:return n*e*4/s.components*s.byteLength;case Wa:case Xa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ya:case $a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lu:case uu:return Math.max(n,16)*Math.max(e,8)/4;case au:case cu:return Math.max(n,8)*Math.max(e,8)/2;case hu:case fu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case du:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case gu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case vu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case _u:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case xu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case yu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Mu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case bu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Su:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case wu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Eu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Tu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Au:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case qa:case Cu:case Ru:return Math.ceil(n/4)*Math.ceil(e/4)*16;case fm:case Pu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Du:case Lu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function HS(n){switch(n){case es:case sm:return{byteLength:1,components:1};case $o:case rm:case Jo:return{byteLength:2,components:1};case lh:case ch:return{byteLength:2,components:4};case er:case ah:case Ei:return{byteLength:4,components:1};case om:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function VS(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,u=new WeakMap;let h;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(w,b){return m?new OffscreenCanvas(w,b):al("canvas")}function _(w,b,L){let G=1;const ee=fe(w);if((ee.width>L||ee.height>L)&&(G=L/Math.max(ee.width,ee.height)),G<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const ae=Math.floor(G*ee.width),Te=Math.floor(G*ee.height);h===void 0&&(h=v(ae,Te));const we=b?v(ae,Te):h;return we.width=ae,we.height=Te,we.getContext("2d").drawImage(w,0,0,ae,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ae+"x"+Te+")."),we}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),w;return w}function p(w){return w.generateMipmaps}function d(w){n.generateMipmap(w)}function x(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(w,b,L,G,ee=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ae=b;if(b===n.RED&&(L===n.FLOAT&&(ae=n.R32F),L===n.HALF_FLOAT&&(ae=n.R16F),L===n.UNSIGNED_BYTE&&(ae=n.R8)),b===n.RED_INTEGER&&(L===n.UNSIGNED_BYTE&&(ae=n.R8UI),L===n.UNSIGNED_SHORT&&(ae=n.R16UI),L===n.UNSIGNED_INT&&(ae=n.R32UI),L===n.BYTE&&(ae=n.R8I),L===n.SHORT&&(ae=n.R16I),L===n.INT&&(ae=n.R32I)),b===n.RG&&(L===n.FLOAT&&(ae=n.RG32F),L===n.HALF_FLOAT&&(ae=n.RG16F),L===n.UNSIGNED_BYTE&&(ae=n.RG8)),b===n.RG_INTEGER&&(L===n.UNSIGNED_BYTE&&(ae=n.RG8UI),L===n.UNSIGNED_SHORT&&(ae=n.RG16UI),L===n.UNSIGNED_INT&&(ae=n.RG32UI),L===n.BYTE&&(ae=n.RG8I),L===n.SHORT&&(ae=n.RG16I),L===n.INT&&(ae=n.RG32I)),b===n.RGB_INTEGER&&(L===n.UNSIGNED_BYTE&&(ae=n.RGB8UI),L===n.UNSIGNED_SHORT&&(ae=n.RGB16UI),L===n.UNSIGNED_INT&&(ae=n.RGB32UI),L===n.BYTE&&(ae=n.RGB8I),L===n.SHORT&&(ae=n.RGB16I),L===n.INT&&(ae=n.RGB32I)),b===n.RGBA_INTEGER&&(L===n.UNSIGNED_BYTE&&(ae=n.RGBA8UI),L===n.UNSIGNED_SHORT&&(ae=n.RGBA16UI),L===n.UNSIGNED_INT&&(ae=n.RGBA32UI),L===n.BYTE&&(ae=n.RGBA8I),L===n.SHORT&&(ae=n.RGBA16I),L===n.INT&&(ae=n.RGBA32I)),b===n.RGB&&L===n.UNSIGNED_INT_5_9_9_9_REV&&(ae=n.RGB9_E5),b===n.RGBA){const Te=ee?Pl:vt.getTransfer(G);L===n.FLOAT&&(ae=n.RGBA32F),L===n.HALF_FLOAT&&(ae=n.RGBA16F),L===n.UNSIGNED_BYTE&&(ae=Te===Ct?n.SRGB8_ALPHA8:n.RGBA8),L===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),L===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function g(w,b){let L;return w?b===null||b===er||b===Kr?L=n.DEPTH24_STENCIL8:b===Ei?L=n.DEPTH32F_STENCIL8:b===$o&&(L=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===er||b===Kr?L=n.DEPTH_COMPONENT24:b===Ei?L=n.DEPTH_COMPONENT32F:b===$o&&(L=n.DEPTH_COMPONENT16),L}function A(w,b){return p(w)===!0||w.isFramebufferTexture&&w.minFilter!==Gn&&w.minFilter!==rn?Math.log2(Math.max(b.width,b.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?b.mipmaps.length:1}function T(w){const b=w.target;b.removeEventListener("dispose",T),P(b),b.isVideoTexture&&u.delete(b)}function E(w){const b=w.target;b.removeEventListener("dispose",E),M(b)}function P(w){const b=i.get(w);if(b.__webglInit===void 0)return;const L=w.source,G=f.get(L);if(G){const ee=G[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&y(w),Object.keys(G).length===0&&f.delete(L)}i.remove(w)}function y(w){const b=i.get(w);n.deleteTexture(b.__webglTexture);const L=w.source,G=f.get(L);delete G[b.__cacheKey],o.memory.textures--}function M(w){const b=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(b.__webglFramebuffer[G]))for(let ee=0;ee<b.__webglFramebuffer[G].length;ee++)n.deleteFramebuffer(b.__webglFramebuffer[G][ee]);else n.deleteFramebuffer(b.__webglFramebuffer[G]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[G])}else{if(Array.isArray(b.__webglFramebuffer))for(let G=0;G<b.__webglFramebuffer.length;G++)n.deleteFramebuffer(b.__webglFramebuffer[G]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let G=0;G<b.__webglColorRenderbuffer.length;G++)b.__webglColorRenderbuffer[G]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[G]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const L=w.textures;for(let G=0,ee=L.length;G<ee;G++){const ae=i.get(L[G]);ae.__webglTexture&&(n.deleteTexture(ae.__webglTexture),o.memory.textures--),i.remove(L[G])}i.remove(w)}let I=0;function U(){I=0}function z(){const w=I;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),I+=1,w}function Y(w){const b=[];return b.push(w.wrapS),b.push(w.wrapT),b.push(w.wrapR||0),b.push(w.magFilter),b.push(w.minFilter),b.push(w.anisotropy),b.push(w.internalFormat),b.push(w.format),b.push(w.type),b.push(w.generateMipmaps),b.push(w.premultiplyAlpha),b.push(w.flipY),b.push(w.unpackAlignment),b.push(w.colorSpace),b.join()}function $(w,b){const L=i.get(w);if(w.isVideoTexture&&ue(w),w.isRenderTargetTexture===!1&&w.version>0&&L.__version!==w.version){const G=w.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(L,w,b);return}}t.bindTexture(n.TEXTURE_2D,L.__webglTexture,n.TEXTURE0+b)}function q(w,b){const L=i.get(w);if(w.version>0&&L.__version!==w.version){ne(L,w,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,L.__webglTexture,n.TEXTURE0+b)}function Q(w,b){const L=i.get(w);if(w.version>0&&L.__version!==w.version){ne(L,w,b);return}t.bindTexture(n.TEXTURE_3D,L.__webglTexture,n.TEXTURE0+b)}function V(w,b){const L=i.get(w);if(w.version>0&&L.__version!==w.version){pe(L,w,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+b)}const ie={[ru]:n.REPEAT,[$s]:n.CLAMP_TO_EDGE,[ou]:n.MIRRORED_REPEAT},B={[Gn]:n.NEAREST,[p_]:n.NEAREST_MIPMAP_NEAREST,[sa]:n.NEAREST_MIPMAP_LINEAR,[rn]:n.LINEAR,[Wl]:n.LINEAR_MIPMAP_NEAREST,[xs]:n.LINEAR_MIPMAP_LINEAR},j={[__]:n.NEVER,[w_]:n.ALWAYS,[x_]:n.LESS,[pm]:n.LEQUAL,[y_]:n.EQUAL,[S_]:n.GEQUAL,[M_]:n.GREATER,[b_]:n.NOTEQUAL};function Z(w,b){if(b.type===Ei&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===rn||b.magFilter===Wl||b.magFilter===sa||b.magFilter===xs||b.minFilter===rn||b.minFilter===Wl||b.minFilter===sa||b.minFilter===xs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,ie[b.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,ie[b.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,ie[b.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,B[b.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,B[b.minFilter]),b.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,j[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Gn||b.minFilter!==sa&&b.minFilter!==xs||b.type===Ei&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const L=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function de(w,b){let L=!1;w.__webglInit===void 0&&(w.__webglInit=!0,b.addEventListener("dispose",T));const G=b.source;let ee=f.get(G);ee===void 0&&(ee={},f.set(G,ee));const ae=Y(b);if(ae!==w.__cacheKey){ee[ae]===void 0&&(ee[ae]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,L=!0),ee[ae].usedTimes++;const Te=ee[w.__cacheKey];Te!==void 0&&(ee[w.__cacheKey].usedTimes--,Te.usedTimes===0&&y(b)),w.__cacheKey=ae,w.__webglTexture=ee[ae].texture}return L}function ne(w,b,L){let G=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(G=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(G=n.TEXTURE_3D);const ee=de(w,b),ae=b.source;t.bindTexture(G,w.__webglTexture,n.TEXTURE0+L);const Te=i.get(ae);if(ae.version!==Te.__version||ee===!0){t.activeTexture(n.TEXTURE0+L);const we=vt.getPrimaries(vt.workingColorSpace),Ce=b.colorSpace===_s?null:vt.getPrimaries(b.colorSpace),Ye=b.colorSpace===_s||we===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let N=_(b.image,!1,s.maxTextureSize);N=xe(b,N);const H=r.convert(b.format,b.colorSpace),oe=r.convert(b.type);let Ae=S(b.internalFormat,H,oe,b.colorSpace,b.isVideoTexture);Z(G,b);let Me;const Ne=b.mipmaps,Fe=b.isVideoTexture!==!0,We=Te.__version===void 0||ee===!0,X=ae.dataReady,De=A(b,N);if(b.isDepthTexture)Ae=g(b.format===Zr,b.type),We&&(Fe?t.texStorage2D(n.TEXTURE_2D,1,Ae,N.width,N.height):t.texImage2D(n.TEXTURE_2D,0,Ae,N.width,N.height,0,H,oe,null));else if(b.isDataTexture)if(Ne.length>0){Fe&&We&&t.texStorage2D(n.TEXTURE_2D,De,Ae,Ne[0].width,Ne[0].height);for(let F=0,W=Ne.length;F<W;F++)Me=Ne[F],Fe?X&&t.texSubImage2D(n.TEXTURE_2D,F,0,0,Me.width,Me.height,H,oe,Me.data):t.texImage2D(n.TEXTURE_2D,F,Ae,Me.width,Me.height,0,H,oe,Me.data);b.generateMipmaps=!1}else Fe?(We&&t.texStorage2D(n.TEXTURE_2D,De,Ae,N.width,N.height),X&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,N.width,N.height,H,oe,N.data)):t.texImage2D(n.TEXTURE_2D,0,Ae,N.width,N.height,0,H,oe,N.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Fe&&We&&t.texStorage3D(n.TEXTURE_2D_ARRAY,De,Ae,Ne[0].width,Ne[0].height,N.depth);for(let F=0,W=Ne.length;F<W;F++)if(Me=Ne[F],b.format!==ri)if(H!==null)if(Fe){if(X)if(b.layerUpdates.size>0){const le=fd(Me.width,Me.height,b.format,b.type);for(const me of b.layerUpdates){const Pe=Me.data.subarray(me*le/Me.data.BYTES_PER_ELEMENT,(me+1)*le/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,F,0,0,me,Me.width,Me.height,1,H,Pe)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,F,0,0,0,Me.width,Me.height,N.depth,H,Me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,F,Ae,Me.width,Me.height,N.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?X&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,F,0,0,0,Me.width,Me.height,N.depth,H,oe,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,F,Ae,Me.width,Me.height,N.depth,0,H,oe,Me.data)}else{Fe&&We&&t.texStorage2D(n.TEXTURE_2D,De,Ae,Ne[0].width,Ne[0].height);for(let F=0,W=Ne.length;F<W;F++)Me=Ne[F],b.format!==ri?H!==null?Fe?X&&t.compressedTexSubImage2D(n.TEXTURE_2D,F,0,0,Me.width,Me.height,H,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,F,Ae,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?X&&t.texSubImage2D(n.TEXTURE_2D,F,0,0,Me.width,Me.height,H,oe,Me.data):t.texImage2D(n.TEXTURE_2D,F,Ae,Me.width,Me.height,0,H,oe,Me.data)}else if(b.isDataArrayTexture)if(Fe){if(We&&t.texStorage3D(n.TEXTURE_2D_ARRAY,De,Ae,N.width,N.height,N.depth),X)if(b.layerUpdates.size>0){const F=fd(N.width,N.height,b.format,b.type);for(const W of b.layerUpdates){const le=N.data.subarray(W*F/N.data.BYTES_PER_ELEMENT,(W+1)*F/N.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,W,N.width,N.height,1,H,oe,le)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,H,oe,N.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ae,N.width,N.height,N.depth,0,H,oe,N.data);else if(b.isData3DTexture)Fe?(We&&t.texStorage3D(n.TEXTURE_3D,De,Ae,N.width,N.height,N.depth),X&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,H,oe,N.data)):t.texImage3D(n.TEXTURE_3D,0,Ae,N.width,N.height,N.depth,0,H,oe,N.data);else if(b.isFramebufferTexture){if(We)if(Fe)t.texStorage2D(n.TEXTURE_2D,De,Ae,N.width,N.height);else{let F=N.width,W=N.height;for(let le=0;le<De;le++)t.texImage2D(n.TEXTURE_2D,le,Ae,F,W,0,H,oe,null),F>>=1,W>>=1}}else if(Ne.length>0){if(Fe&&We){const F=fe(Ne[0]);t.texStorage2D(n.TEXTURE_2D,De,Ae,F.width,F.height)}for(let F=0,W=Ne.length;F<W;F++)Me=Ne[F],Fe?X&&t.texSubImage2D(n.TEXTURE_2D,F,0,0,H,oe,Me):t.texImage2D(n.TEXTURE_2D,F,Ae,H,oe,Me);b.generateMipmaps=!1}else if(Fe){if(We){const F=fe(N);t.texStorage2D(n.TEXTURE_2D,De,Ae,F.width,F.height)}X&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,H,oe,N)}else t.texImage2D(n.TEXTURE_2D,0,Ae,H,oe,N);p(b)&&d(G),Te.__version=ae.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function pe(w,b,L){if(b.image.length!==6)return;const G=de(w,b),ee=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+L);const ae=i.get(ee);if(ee.version!==ae.__version||G===!0){t.activeTexture(n.TEXTURE0+L);const Te=vt.getPrimaries(vt.workingColorSpace),we=b.colorSpace===_s?null:vt.getPrimaries(b.colorSpace),Ce=b.colorSpace===_s||Te===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);const Ye=b.isCompressedTexture||b.image[0].isCompressedTexture,N=b.image[0]&&b.image[0].isDataTexture,H=[];for(let W=0;W<6;W++)!Ye&&!N?H[W]=_(b.image[W],!0,s.maxCubemapSize):H[W]=N?b.image[W].image:b.image[W],H[W]=xe(b,H[W]);const oe=H[0],Ae=r.convert(b.format,b.colorSpace),Me=r.convert(b.type),Ne=S(b.internalFormat,Ae,Me,b.colorSpace),Fe=b.isVideoTexture!==!0,We=ae.__version===void 0||G===!0,X=ee.dataReady;let De=A(b,oe);Z(n.TEXTURE_CUBE_MAP,b);let F;if(Ye){Fe&&We&&t.texStorage2D(n.TEXTURE_CUBE_MAP,De,Ne,oe.width,oe.height);for(let W=0;W<6;W++){F=H[W].mipmaps;for(let le=0;le<F.length;le++){const me=F[le];b.format!==ri?Ae!==null?Fe?X&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,le,0,0,me.width,me.height,Ae,me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,le,Ne,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,le,0,0,me.width,me.height,Ae,Me,me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,le,Ne,me.width,me.height,0,Ae,Me,me.data)}}}else{if(F=b.mipmaps,Fe&&We){F.length>0&&De++;const W=fe(H[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,De,Ne,W.width,W.height)}for(let W=0;W<6;W++)if(N){Fe?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,H[W].width,H[W].height,Ae,Me,H[W].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,Ne,H[W].width,H[W].height,0,Ae,Me,H[W].data);for(let le=0;le<F.length;le++){const Pe=F[le].image[W].image;Fe?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,le+1,0,0,Pe.width,Pe.height,Ae,Me,Pe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,le+1,Ne,Pe.width,Pe.height,0,Ae,Me,Pe.data)}}else{Fe?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,Ae,Me,H[W]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,Ne,Ae,Me,H[W]);for(let le=0;le<F.length;le++){const me=F[le];Fe?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,le+1,0,0,Ae,Me,me.image[W]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,le+1,Ne,Ae,Me,me.image[W])}}}p(b)&&d(n.TEXTURE_CUBE_MAP),ae.__version=ee.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function be(w,b,L,G,ee,ae){const Te=r.convert(L.format,L.colorSpace),we=r.convert(L.type),Ce=S(L.internalFormat,Te,we,L.colorSpace),Ye=i.get(b),N=i.get(L);if(N.__renderTarget=b,!Ye.__hasExternalTextures){const H=Math.max(1,b.width>>ae),oe=Math.max(1,b.height>>ae);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,ae,Ce,H,oe,b.depth,0,Te,we,null):t.texImage2D(ee,ae,Ce,H,oe,0,Te,we,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),se(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,ee,N.__webglTexture,0,re(b)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,G,ee,N.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(w,b,L){if(n.bindRenderbuffer(n.RENDERBUFFER,w),b.depthBuffer){const G=b.depthTexture,ee=G&&G.isDepthTexture?G.type:null,ae=g(b.stencilBuffer,ee),Te=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=re(b);se(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we,ae,b.width,b.height):L?n.renderbufferStorageMultisample(n.RENDERBUFFER,we,ae,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ae,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,w)}else{const G=b.textures;for(let ee=0;ee<G.length;ee++){const ae=G[ee],Te=r.convert(ae.format,ae.colorSpace),we=r.convert(ae.type),Ce=S(ae.internalFormat,Te,we,ae.colorSpace),Ye=re(b);L&&se(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye,Ce,b.width,b.height):se(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ye,Ce,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ke(w,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const G=i.get(b.depthTexture);G.__renderTarget=b,(!G.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),$(b.depthTexture,0);const ee=G.__webglTexture,ae=re(b);if(b.depthTexture.format===Gr)se(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0);else if(b.depthTexture.format===Zr)se(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function He(w){const b=i.get(w),L=w.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==w.depthTexture){const G=w.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),G){const ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,G.removeEventListener("dispose",ee)};G.addEventListener("dispose",ee),b.__depthDisposeCallback=ee}b.__boundDepthTexture=G}if(w.depthTexture&&!b.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");ke(b.__webglFramebuffer,w)}else if(L){b.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[G]),b.__webglDepthbuffer[G]===void 0)b.__webglDepthbuffer[G]=n.createRenderbuffer(),ye(b.__webglDepthbuffer[G],w,!1);else{const ee=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=b.__webglDepthbuffer[G];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ae)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),ye(b.__webglDepthbuffer,w,!1);else{const G=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,G,n.RENDERBUFFER,ee)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ge(w,b,L){const G=i.get(w);b!==void 0&&be(G.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),L!==void 0&&He(w)}function Se(w){const b=w.texture,L=i.get(w),G=i.get(b);w.addEventListener("dispose",E);const ee=w.textures,ae=w.isWebGLCubeRenderTarget===!0,Te=ee.length>1;if(Te||(G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture()),G.__version=b.version,o.memory.textures++),ae){L.__webglFramebuffer=[];for(let we=0;we<6;we++)if(b.mipmaps&&b.mipmaps.length>0){L.__webglFramebuffer[we]=[];for(let Ce=0;Ce<b.mipmaps.length;Ce++)L.__webglFramebuffer[we][Ce]=n.createFramebuffer()}else L.__webglFramebuffer[we]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){L.__webglFramebuffer=[];for(let we=0;we<b.mipmaps.length;we++)L.__webglFramebuffer[we]=n.createFramebuffer()}else L.__webglFramebuffer=n.createFramebuffer();if(Te)for(let we=0,Ce=ee.length;we<Ce;we++){const Ye=i.get(ee[we]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&se(w)===!1){L.__webglMultisampledFramebuffer=n.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let we=0;we<ee.length;we++){const Ce=ee[we];L.__webglColorRenderbuffer[we]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,L.__webglColorRenderbuffer[we]);const Ye=r.convert(Ce.format,Ce.colorSpace),N=r.convert(Ce.type),H=S(Ce.internalFormat,Ye,N,Ce.colorSpace,w.isXRRenderTarget===!0),oe=re(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,H,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,L.__webglColorRenderbuffer[we])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(L.__webglDepthRenderbuffer=n.createRenderbuffer(),ye(L.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture),Z(n.TEXTURE_CUBE_MAP,b);for(let we=0;we<6;we++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ce=0;Ce<b.mipmaps.length;Ce++)be(L.__webglFramebuffer[we][Ce],w,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ce);else be(L.__webglFramebuffer[we],w,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);p(b)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let we=0,Ce=ee.length;we<Ce;we++){const Ye=ee[we],N=i.get(Ye);t.bindTexture(n.TEXTURE_2D,N.__webglTexture),Z(n.TEXTURE_2D,Ye),be(L.__webglFramebuffer,w,Ye,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,0),p(Ye)&&d(n.TEXTURE_2D)}t.unbindTexture()}else{let we=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(we=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(we,G.__webglTexture),Z(we,b),b.mipmaps&&b.mipmaps.length>0)for(let Ce=0;Ce<b.mipmaps.length;Ce++)be(L.__webglFramebuffer[Ce],w,b,n.COLOR_ATTACHMENT0,we,Ce);else be(L.__webglFramebuffer,w,b,n.COLOR_ATTACHMENT0,we,0);p(b)&&d(we),t.unbindTexture()}w.depthBuffer&&He(w)}function D(w){const b=w.textures;for(let L=0,G=b.length;L<G;L++){const ee=b[L];if(p(ee)){const ae=x(w),Te=i.get(ee).__webglTexture;t.bindTexture(ae,Te),d(ae),t.unbindTexture()}}}const O=[],R=[];function ge(w){if(w.samples>0){if(se(w)===!1){const b=w.textures,L=w.width,G=w.height;let ee=n.COLOR_BUFFER_BIT;const ae=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(w),we=b.length>1;if(we)for(let Ce=0;Ce<b.length;Ce++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ce=0;Ce<b.length;Ce++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),we){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[Ce]);const Ye=i.get(b[Ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ye,0)}n.blitFramebuffer(0,0,L,G,0,0,L,G,ee,n.NEAREST),l===!0&&(O.length=0,R.length=0,O.push(n.COLOR_ATTACHMENT0+Ce),w.depthBuffer&&w.resolveDepthBuffer===!1&&(O.push(ae),R.push(ae),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,R)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,O))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),we)for(let Ce=0;Ce<b.length;Ce++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,Te.__webglColorRenderbuffer[Ce]);const Ye=i.get(b[Ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,Ye,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const b=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function re(w){return Math.min(s.maxSamples,w.samples)}function se(w){const b=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ue(w){const b=o.render.frame;u.get(w)!==b&&(u.set(w,b),w.update())}function xe(w,b){const L=w.colorSpace,G=w.format,ee=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||L!==so&&L!==_s&&(vt.getTransfer(L)===Ct?(G!==ri||ee!==es)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),b}function fe(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=U,this.setTexture2D=$,this.setTexture2DArray=q,this.setTexture3D=Q,this.setTextureCube=V,this.rebindTextures=Ge,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=be,this.useMultisampledRTT=se}function GS(n,e){function t(i,s=_s){let r;const o=vt.getTransfer(s);if(i===es)return n.UNSIGNED_BYTE;if(i===lh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ch)return n.UNSIGNED_SHORT_5_5_5_1;if(i===om)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===sm)return n.BYTE;if(i===rm)return n.SHORT;if(i===$o)return n.UNSIGNED_SHORT;if(i===ah)return n.INT;if(i===er)return n.UNSIGNED_INT;if(i===Ei)return n.FLOAT;if(i===Jo)return n.HALF_FLOAT;if(i===am)return n.ALPHA;if(i===lm)return n.RGB;if(i===ri)return n.RGBA;if(i===cm)return n.LUMINANCE;if(i===um)return n.LUMINANCE_ALPHA;if(i===Gr)return n.DEPTH_COMPONENT;if(i===Zr)return n.DEPTH_STENCIL;if(i===uh)return n.RED;if(i===hh)return n.RED_INTEGER;if(i===hm)return n.RG;if(i===fh)return n.RG_INTEGER;if(i===dh)return n.RGBA_INTEGER;if(i===Wa||i===Xa||i===Ya||i===$a)if(o===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===au||i===lu||i===cu||i===uu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===au)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===lu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===cu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===uu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hu||i===fu||i===du)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===hu||i===fu)return o===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===du)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===pu||i===mu||i===gu||i===vu||i===_u||i===xu||i===yu||i===Mu||i===bu||i===Su||i===wu||i===Eu||i===Tu||i===Au)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===pu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===mu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_u)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Mu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Su)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Eu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Au)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qa||i===Cu||i===Ru)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===qa)return o===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ru)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fm||i===Pu||i===Du||i===Lu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===qa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Pu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Du)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Kr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class WS extends $n{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class qs extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}}const XS={type:"move"};class vc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,i),d=this._getHandJoint(c,_);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,v=.005;c.inputState.pinching&&f>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(XS)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new qs;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const YS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$S=`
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

}`;class qS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new bn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Zn({vertexShader:YS,fragmentShader:$S,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new un(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jS extends ir{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,m=null,v=null;const _=new qS,p=t.getContextAttributes();let d=null,x=null;const S=[],g=[],A=new rt;let T=null;const E=new $n;E.viewport=new zt;const P=new $n;P.viewport=new zt;const y=[E,P],M=new WS;let I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let pe=S[ne];return pe===void 0&&(pe=new vc,S[ne]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(ne){let pe=S[ne];return pe===void 0&&(pe=new vc,S[ne]=pe),pe.getGripSpace()},this.getHand=function(ne){let pe=S[ne];return pe===void 0&&(pe=new vc,S[ne]=pe),pe.getHandSpace()};function z(ne){const pe=g.indexOf(ne.inputSource);if(pe===-1)return;const be=S[pe];be!==void 0&&(be.update(ne.inputSource,ne.frame,c||o),be.dispatchEvent({type:ne.type,data:ne.inputSource}))}function Y(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",$);for(let ne=0;ne<S.length;ne++){const pe=g[ne];pe!==null&&(g[ne]=null,S[ne].disconnect(pe))}I=null,U=null,_.reset(),e.setRenderTarget(d),m=null,f=null,h=null,s=null,x=null,de.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){a=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",$),p.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0){const pe={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new tr(m.framebufferWidth,m.framebufferHeight,{format:ri,type:es,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let pe=null,be=null,ye=null;p.depth&&(ye=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=p.stencil?Zr:Gr,be=p.stencil?Kr:er);const ke={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(ke),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new tr(f.textureWidth,f.textureHeight,{format:ri,type:es,depthTexture:new Em(f.textureWidth,f.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),de.setContext(s),de.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(ne){for(let pe=0;pe<ne.removed.length;pe++){const be=ne.removed[pe],ye=g.indexOf(be);ye>=0&&(g[ye]=null,S[ye].disconnect(be))}for(let pe=0;pe<ne.added.length;pe++){const be=ne.added[pe];let ye=g.indexOf(be);if(ye===-1){for(let He=0;He<S.length;He++)if(He>=g.length){g.push(be),ye=He;break}else if(g[He]===null){g[He]=be,ye=He;break}if(ye===-1)break}const ke=S[ye];ke&&ke.connect(be)}}const q=new J,Q=new J;function V(ne,pe,be){q.setFromMatrixPosition(pe.matrixWorld),Q.setFromMatrixPosition(be.matrixWorld);const ye=q.distanceTo(Q),ke=pe.projectionMatrix.elements,He=be.projectionMatrix.elements,Ge=ke[14]/(ke[10]-1),Se=ke[14]/(ke[10]+1),D=(ke[9]+1)/ke[5],O=(ke[9]-1)/ke[5],R=(ke[8]-1)/ke[0],ge=(He[8]+1)/He[0],re=Ge*R,se=Ge*ge,ue=ye/(-R+ge),xe=ue*-R;if(pe.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(xe),ne.translateZ(ue),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),ke[10]===-1)ne.projectionMatrix.copy(pe.projectionMatrix),ne.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{const fe=Ge+ue,w=Se+ue,b=re-xe,L=se+(ye-xe),G=D*Se/w*fe,ee=O*Se/w*fe;ne.projectionMatrix.makePerspective(b,L,G,ee,fe,w),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function ie(ne,pe){pe===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(pe.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let pe=ne.near,be=ne.far;_.texture!==null&&(_.depthNear>0&&(pe=_.depthNear),_.depthFar>0&&(be=_.depthFar)),M.near=P.near=E.near=pe,M.far=P.far=E.far=be,(I!==M.near||U!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,U=M.far),E.layers.mask=ne.layers.mask|2,P.layers.mask=ne.layers.mask|4,M.layers.mask=E.layers.mask|P.layers.mask;const ye=ne.parent,ke=M.cameras;ie(M,ye);for(let He=0;He<ke.length;He++)ie(ke[He],ye);ke.length===2?V(M,E,P):M.projectionMatrix.copy(E.projectionMatrix),B(ne,M,ye)};function B(ne,pe,be){be===null?ne.matrix.copy(pe.matrixWorld):(ne.matrix.copy(be.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(pe.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(pe.projectionMatrix),ne.projectionMatrixInverse.copy(pe.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=qo*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(ne){l=ne,f!==null&&(f.fixedFoveation=ne),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ne)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let j=null;function Z(ne,pe){if(u=pe.getViewerPose(c||o),v=pe,u!==null){const be=u.views;m!==null&&(e.setRenderTargetFramebuffer(x,m.framebuffer),e.setRenderTarget(x));let ye=!1;be.length!==M.cameras.length&&(M.cameras.length=0,ye=!0);for(let He=0;He<be.length;He++){const Ge=be[He];let Se=null;if(m!==null)Se=m.getViewport(Ge);else{const O=h.getViewSubImage(f,Ge);Se=O.viewport,He===0&&(e.setRenderTargetTextures(x,O.colorTexture,f.ignoreDepthValues?void 0:O.depthStencilTexture),e.setRenderTarget(x))}let D=y[He];D===void 0&&(D=new $n,D.layers.enable(He),D.viewport=new zt,y[He]=D),D.matrix.fromArray(Ge.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(Ge.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(Se.x,Se.y,Se.width,Se.height),He===0&&(M.matrix.copy(D.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ye===!0&&M.cameras.push(D)}const ke=s.enabledFeatures;if(ke&&ke.includes("depth-sensing")){const He=h.getDepthInformation(be[0]);He&&He.isValid&&He.texture&&_.init(e,He,s.renderState)}}for(let be=0;be<S.length;be++){const ye=g[be],ke=S[be];ye!==null&&ke!==void 0&&ke.update(ye,pe,c||o)}j&&j(ne,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),v=null}const de=new wm;de.setAnimationLoop(Z),this.setAnimationLoop=function(ne){j=ne},this.dispose=function(){}}}const ks=new Ci,KS=new Dt;function ZS(n,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,Mm(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,x,S,g){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),h(p,d)):d.isMeshPhongMaterial?(r(p,d),u(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,g)):d.isMeshMatcapMaterial?(r(p,d),v(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),_(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?l(p,d,x,S):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Fn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Fn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const x=e.get(d),S=x.envMap,g=x.envMapRotation;S&&(p.envMap.value=S,ks.copy(g),ks.x*=-1,ks.y*=-1,ks.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),p.envMapRotation.value.setFromMatrix4(KS.makeRotationFromEuler(ks)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,x,S){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*x,p.scale.value=S*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function h(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,x){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Fn&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,d){d.matcap&&(p.matcap.value=d.matcap)}function _(p,d){const x=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function JS(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,S){const g=S.program;i.uniformBlockBinding(x,g)}function c(x,S){let g=s[x.id];g===void 0&&(v(x),g=u(x),s[x.id]=g,x.addEventListener("dispose",p));const A=S.program;i.updateUBOMapping(x,A);const T=e.render.frame;r[x.id]!==T&&(f(x),r[x.id]=T)}function u(x){const S=h();x.__bindingPointIndex=S;const g=n.createBuffer(),A=x.__size,T=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,g),n.bufferData(n.UNIFORM_BUFFER,A,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,g),g}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const S=s[x.id],g=x.uniforms,A=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let T=0,E=g.length;T<E;T++){const P=Array.isArray(g[T])?g[T]:[g[T]];for(let y=0,M=P.length;y<M;y++){const I=P[y];if(m(I,T,y,A)===!0){const U=I.__offset,z=Array.isArray(I.value)?I.value:[I.value];let Y=0;for(let $=0;$<z.length;$++){const q=z[$],Q=_(q);typeof q=="number"||typeof q=="boolean"?(I.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,U+Y,I.__data)):q.isMatrix3?(I.__data[0]=q.elements[0],I.__data[1]=q.elements[1],I.__data[2]=q.elements[2],I.__data[3]=0,I.__data[4]=q.elements[3],I.__data[5]=q.elements[4],I.__data[6]=q.elements[5],I.__data[7]=0,I.__data[8]=q.elements[6],I.__data[9]=q.elements[7],I.__data[10]=q.elements[8],I.__data[11]=0):(q.toArray(I.__data,Y),Y+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(x,S,g,A){const T=x.value,E=S+"_"+g;if(A[E]===void 0)return typeof T=="number"||typeof T=="boolean"?A[E]=T:A[E]=T.clone(),!0;{const P=A[E];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return A[E]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function v(x){const S=x.uniforms;let g=0;const A=16;for(let E=0,P=S.length;E<P;E++){const y=Array.isArray(S[E])?S[E]:[S[E]];for(let M=0,I=y.length;M<I;M++){const U=y[M],z=Array.isArray(U.value)?U.value:[U.value];for(let Y=0,$=z.length;Y<$;Y++){const q=z[Y],Q=_(q),V=g%A,ie=V%Q.boundary,B=V+ie;g+=ie,B!==0&&A-B<Q.storage&&(g+=A-B),U.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=g,g+=Q.storage}}}const T=g%A;return T>0&&(g+=A-T),x.__size=g,x.__cache={},this}function _(x){const S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=48,S.storage=48):x.isMatrix4?(S.boundary=64,S.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),S}function p(x){const S=x.target;S.removeEventListener("dispose",p);const g=o.indexOf(S.__bindingPointIndex);o.splice(g,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(const x in s)n.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}class rr{constructor(e={}){const{canvas:t=H_(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const v=new Uint32Array(4),_=new Int32Array(4);let p=null,d=null;const x=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ln,this.toneMapping=bs,this.toneMappingExposure=1;const g=this;let A=!1,T=0,E=0,P=null,y=-1,M=null;const I=new zt,U=new zt;let z=null;const Y=new gt(0);let $=0,q=t.width,Q=t.height,V=1,ie=null,B=null;const j=new zt(0,0,q,Q),Z=new zt(0,0,q,Q);let de=!1;const ne=new vh;let pe=!1,be=!1;const ye=new Dt,ke=new Dt,He=new J,Ge=new zt,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let D=!1;function O(){return P===null?V:1}let R=i;function ge(C,K){return t.getContext(C,K)}try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${rh}`),t.addEventListener("webglcontextlost",W,!1),t.addEventListener("webglcontextrestored",le,!1),t.addEventListener("webglcontextcreationerror",me,!1),R===null){const K="webgl2";if(R=ge(K,C),R===null)throw ge(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let re,se,ue,xe,fe,w,b,L,G,ee,ae,Te,we,Ce,Ye,N,H,oe,Ae,Me,Ne,Fe,We,X;function De(){re=new sb(R),re.init(),Fe=new GS(R,re),se=new JM(R,re,e,Fe),ue=new zS(R,re),se.reverseDepthBuffer&&f&&ue.buffers.depth.setReversed(!0),xe=new ab(R),fe=new ES,w=new VS(R,re,ue,fe,se,Fe,xe),b=new eb(g),L=new ib(g),G=new px(R),We=new KM(R,G),ee=new rb(R,G,xe,We),ae=new cb(R,ee,G,xe),Ae=new lb(R,se,w),N=new QM(fe),Te=new wS(g,b,L,re,se,We,N),we=new ZS(g,fe),Ce=new AS,Ye=new IS(re),oe=new jM(g,b,L,ue,ae,m,l),H=new BS(g,ae,se),X=new JS(R,xe,se,ue),Me=new ZM(R,re,xe),Ne=new ob(R,re,xe),xe.programs=Te.programs,g.capabilities=se,g.extensions=re,g.properties=fe,g.renderLists=Ce,g.shadowMap=H,g.state=ue,g.info=xe}De();const F=new jS(g,R);this.xr=F,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const C=re.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=re.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(C){C!==void 0&&(V=C,this.setSize(q,Q,!1))},this.getSize=function(C){return C.set(q,Q)},this.setSize=function(C,K,ce=!0){if(F.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=C,Q=K,t.width=Math.floor(C*V),t.height=Math.floor(K*V),ce===!0&&(t.style.width=C+"px",t.style.height=K+"px"),this.setViewport(0,0,C,K)},this.getDrawingBufferSize=function(C){return C.set(q*V,Q*V).floor()},this.setDrawingBufferSize=function(C,K,ce){q=C,Q=K,V=ce,t.width=Math.floor(C*ce),t.height=Math.floor(K*ce),this.setViewport(0,0,C,K)},this.getCurrentViewport=function(C){return C.copy(I)},this.getViewport=function(C){return C.copy(j)},this.setViewport=function(C,K,ce,he){C.isVector4?j.set(C.x,C.y,C.z,C.w):j.set(C,K,ce,he),ue.viewport(I.copy(j).multiplyScalar(V).round())},this.getScissor=function(C){return C.copy(Z)},this.setScissor=function(C,K,ce,he){C.isVector4?Z.set(C.x,C.y,C.z,C.w):Z.set(C,K,ce,he),ue.scissor(U.copy(Z).multiplyScalar(V).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(C){ue.setScissorTest(de=C)},this.setOpaqueSort=function(C){ie=C},this.setTransparentSort=function(C){B=C},this.getClearColor=function(C){return C.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor.apply(oe,arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha.apply(oe,arguments)},this.clear=function(C=!0,K=!0,ce=!0){let he=0;if(C){let te=!1;if(P!==null){const Ie=P.texture.format;te=Ie===dh||Ie===fh||Ie===hh}if(te){const Ie=P.texture.type,Ve=Ie===es||Ie===er||Ie===$o||Ie===Kr||Ie===lh||Ie===ch,qe=oe.getClearColor(),je=oe.getClearAlpha(),ot=qe.r,ct=qe.g,Ke=qe.b;Ve?(v[0]=ot,v[1]=ct,v[2]=Ke,v[3]=je,R.clearBufferuiv(R.COLOR,0,v)):(_[0]=ot,_[1]=ct,_[2]=Ke,_[3]=je,R.clearBufferiv(R.COLOR,0,_))}else he|=R.COLOR_BUFFER_BIT}K&&(he|=R.DEPTH_BUFFER_BIT),ce&&(he|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",W,!1),t.removeEventListener("webglcontextrestored",le,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Ce.dispose(),Ye.dispose(),fe.dispose(),b.dispose(),L.dispose(),ae.dispose(),We.dispose(),X.dispose(),Te.dispose(),F.dispose(),F.removeEventListener("sessionstart",ft),F.removeEventListener("sessionend",Mt),nt.stop()};function W(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function le(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const C=xe.autoReset,K=H.enabled,ce=H.autoUpdate,he=H.needsUpdate,te=H.type;De(),xe.autoReset=C,H.enabled=K,H.autoUpdate=ce,H.needsUpdate=he,H.type=te}function me(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Pe(C){const K=C.target;K.removeEventListener("dispose",Pe),$e(K)}function $e(C){et(C),fe.remove(C)}function et(C){const K=fe.get(C).programs;K!==void 0&&(K.forEach(function(ce){Te.releaseProgram(ce)}),C.isShaderMaterial&&Te.releaseShaderCache(C))}this.renderBufferDirect=function(C,K,ce,he,te,Ie){K===null&&(K=Se);const Ve=te.isMesh&&te.matrixWorld.determinant()<0,qe=tt(C,K,ce,he,te);ue.setMaterial(he,Ve);let je=ce.index,ot=1;if(he.wireframe===!0){if(je=ee.getWireframeAttribute(ce),je===void 0)return;ot=2}const ct=ce.drawRange,Ke=ce.attributes.position;let _t=ct.start*ot,Lt=(ct.start+ct.count)*ot;Ie!==null&&(_t=Math.max(_t,Ie.start*ot),Lt=Math.min(Lt,(Ie.start+Ie.count)*ot)),je!==null?(_t=Math.max(_t,0),Lt=Math.min(Lt,je.count)):Ke!=null&&(_t=Math.max(_t,0),Lt=Math.min(Lt,Ke.count));const Ft=Lt-_t;if(Ft<0||Ft===1/0)return;We.setup(te,he,qe,ce,je);let Cn,bt=Me;if(je!==null&&(Cn=G.get(je),bt=Ne,bt.setIndex(Cn)),te.isMesh)he.wireframe===!0?(ue.setLineWidth(he.wireframeLinewidth*O()),bt.setMode(R.LINES)):bt.setMode(R.TRIANGLES);else if(te.isLine){let Ze=he.linewidth;Ze===void 0&&(Ze=1),ue.setLineWidth(Ze*O()),te.isLineSegments?bt.setMode(R.LINES):te.isLineLoop?bt.setMode(R.LINE_LOOP):bt.setMode(R.LINE_STRIP)}else te.isPoints?bt.setMode(R.POINTS):te.isSprite&&bt.setMode(R.TRIANGLES);if(te.isBatchedMesh)if(te._multiDrawInstances!==null)bt.renderMultiDrawInstances(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount,te._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))bt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{const Ze=te._multiDrawStarts,Ri=te._multiDrawCounts,St=te._multiDrawCount,Qn=je?G.get(je).bytesPerElement:1,lr=fe.get(he).currentProgram.getUniforms();for(let On=0;On<St;On++)lr.setValue(R,"_gl_DrawID",On),bt.render(Ze[On]/Qn,Ri[On])}else if(te.isInstancedMesh)bt.renderInstances(_t,Ft,te.count);else if(ce.isInstancedBufferGeometry){const Ze=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,Ri=Math.min(ce.instanceCount,Ze);bt.renderInstances(_t,Ft,Ri)}else bt.render(_t,Ft)};function Je(C,K,ce){C.transparent===!0&&C.side===ii&&C.forceSinglePass===!1?(C.side=Fn,C.needsUpdate=!0,Le(C,K,ce),C.side=Qi,C.needsUpdate=!0,Le(C,K,ce),C.side=ii):Le(C,K,ce)}this.compile=function(C,K,ce=null){ce===null&&(ce=C),d=Ye.get(ce),d.init(K),S.push(d),ce.traverseVisible(function(te){te.isLight&&te.layers.test(K.layers)&&(d.pushLight(te),te.castShadow&&d.pushShadow(te))}),C!==ce&&C.traverseVisible(function(te){te.isLight&&te.layers.test(K.layers)&&(d.pushLight(te),te.castShadow&&d.pushShadow(te))}),d.setupLights();const he=new Set;return C.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;const Ie=te.material;if(Ie)if(Array.isArray(Ie))for(let Ve=0;Ve<Ie.length;Ve++){const qe=Ie[Ve];Je(qe,ce,te),he.add(qe)}else Je(Ie,ce,te),he.add(Ie)}),S.pop(),d=null,he},this.compileAsync=function(C,K,ce=null){const he=this.compile(C,K,ce);return new Promise(te=>{function Ie(){if(he.forEach(function(Ve){fe.get(Ve).currentProgram.isReady()&&he.delete(Ve)}),he.size===0){te(C);return}setTimeout(Ie,10)}re.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let ht=null;function pt(C){ht&&ht(C)}function ft(){nt.stop()}function Mt(){nt.start()}const nt=new wm;nt.setAnimationLoop(pt),typeof self<"u"&&nt.setContext(self),this.setAnimationLoop=function(C){ht=C,F.setAnimationLoop(C),C===null?nt.stop():nt.start()},F.addEventListener("sessionstart",ft),F.addEventListener("sessionend",Mt),this.render=function(C,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),F.enabled===!0&&F.isPresenting===!0&&(F.cameraAutoUpdate===!0&&F.updateCamera(K),K=F.getCamera()),C.isScene===!0&&C.onBeforeRender(g,C,K,P),d=Ye.get(C,S.length),d.init(K),S.push(d),ke.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),ne.setFromProjectionMatrix(ke),be=this.localClippingEnabled,pe=N.init(this.clippingPlanes,be),p=Ce.get(C,x.length),p.init(),x.push(p),F.enabled===!0&&F.isPresenting===!0){const Ie=g.xr.getDepthSensingMesh();Ie!==null&&mt(Ie,K,-1/0,g.sortObjects)}mt(C,K,0,g.sortObjects),p.finish(),g.sortObjects===!0&&p.sort(ie,B),D=F.enabled===!1||F.isPresenting===!1||F.hasDepthSensing()===!1,D&&oe.addToRenderList(p,C),this.info.render.frame++,pe===!0&&N.beginShadows();const ce=d.state.shadowsArray;H.render(ce,C,K),pe===!0&&N.endShadows(),this.info.autoReset===!0&&this.info.reset();const he=p.opaque,te=p.transmissive;if(d.setupLights(),K.isArrayCamera){const Ie=K.cameras;if(te.length>0)for(let Ve=0,qe=Ie.length;Ve<qe;Ve++){const je=Ie[Ve];ve(he,te,C,je)}D&&oe.render(C);for(let Ve=0,qe=Ie.length;Ve<qe;Ve++){const je=Ie[Ve];k(p,C,je,je.viewport)}}else te.length>0&&ve(he,te,C,K),D&&oe.render(C),k(p,C,K);P!==null&&(w.updateMultisampleRenderTarget(P),w.updateRenderTargetMipmap(P)),C.isScene===!0&&C.onAfterRender(g,C,K),We.resetDefaultState(),y=-1,M=null,S.pop(),S.length>0?(d=S[S.length-1],pe===!0&&N.setGlobalState(g.clippingPlanes,d.state.camera)):d=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function mt(C,K,ce,he){if(C.visible===!1)return;if(C.layers.test(K.layers)){if(C.isGroup)ce=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(K);else if(C.isLight)d.pushLight(C),C.castShadow&&d.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||ne.intersectsSprite(C)){he&&Ge.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ke);const Ve=ae.update(C),qe=C.material;qe.visible&&p.push(C,Ve,qe,ce,Ge.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||ne.intersectsObject(C))){const Ve=ae.update(C),qe=C.material;if(he&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ge.copy(C.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),Ge.copy(Ve.boundingSphere.center)),Ge.applyMatrix4(C.matrixWorld).applyMatrix4(ke)),Array.isArray(qe)){const je=Ve.groups;for(let ot=0,ct=je.length;ot<ct;ot++){const Ke=je[ot],_t=qe[Ke.materialIndex];_t&&_t.visible&&p.push(C,Ve,_t,ce,Ge.z,Ke)}}else qe.visible&&p.push(C,Ve,qe,ce,Ge.z,null)}}const Ie=C.children;for(let Ve=0,qe=Ie.length;Ve<qe;Ve++)mt(Ie[Ve],K,ce,he)}function k(C,K,ce,he){const te=C.opaque,Ie=C.transmissive,Ve=C.transparent;d.setupLightsView(ce),pe===!0&&N.setGlobalState(g.clippingPlanes,ce),he&&ue.viewport(I.copy(he)),te.length>0&&_e(te,K,ce),Ie.length>0&&_e(Ie,K,ce),Ve.length>0&&_e(Ve,K,ce),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function ve(C,K,ce,he){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[he.id]===void 0&&(d.state.transmissionRenderTarget[he.id]=new tr(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Jo:es,minFilter:xs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:vt.workingColorSpace}));const Ie=d.state.transmissionRenderTarget[he.id],Ve=he.viewport||I;Ie.setSize(Ve.z,Ve.w);const qe=g.getRenderTarget();g.setRenderTarget(Ie),g.getClearColor(Y),$=g.getClearAlpha(),$<1&&g.setClearColor(16777215,.5),g.clear(),D&&oe.render(ce);const je=g.toneMapping;g.toneMapping=bs;const ot=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),d.setupLightsView(he),pe===!0&&N.setGlobalState(g.clippingPlanes,he),_e(C,ce,he),w.updateMultisampleRenderTarget(Ie),w.updateRenderTargetMipmap(Ie),re.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let Ke=0,_t=K.length;Ke<_t;Ke++){const Lt=K[Ke],Ft=Lt.object,Cn=Lt.geometry,bt=Lt.material,Ze=Lt.group;if(bt.side===ii&&Ft.layers.test(he.layers)){const Ri=bt.side;bt.side=Fn,bt.needsUpdate=!0,Re(Ft,ce,he,Cn,bt,Ze),bt.side=Ri,bt.needsUpdate=!0,ct=!0}}ct===!0&&(w.updateMultisampleRenderTarget(Ie),w.updateRenderTargetMipmap(Ie))}g.setRenderTarget(qe),g.setClearColor(Y,$),ot!==void 0&&(he.viewport=ot),g.toneMapping=je}function _e(C,K,ce){const he=K.isScene===!0?K.overrideMaterial:null;for(let te=0,Ie=C.length;te<Ie;te++){const Ve=C[te],qe=Ve.object,je=Ve.geometry,ot=he===null?Ve.material:he,ct=Ve.group;qe.layers.test(ce.layers)&&Re(qe,K,ce,je,ot,ct)}}function Re(C,K,ce,he,te,Ie){C.onBeforeRender(g,K,ce,he,te,Ie),C.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),te.onBeforeRender(g,K,ce,he,C,Ie),te.transparent===!0&&te.side===ii&&te.forceSinglePass===!1?(te.side=Fn,te.needsUpdate=!0,g.renderBufferDirect(ce,K,he,te,C,Ie),te.side=Qi,te.needsUpdate=!0,g.renderBufferDirect(ce,K,he,te,C,Ie),te.side=ii):g.renderBufferDirect(ce,K,he,te,C,Ie),C.onAfterRender(g,K,ce,he,te,Ie)}function Le(C,K,ce){K.isScene!==!0&&(K=Se);const he=fe.get(C),te=d.state.lights,Ie=d.state.shadowsArray,Ve=te.state.version,qe=Te.getParameters(C,te.state,Ie,K,ce),je=Te.getProgramCacheKey(qe);let ot=he.programs;he.environment=C.isMeshStandardMaterial?K.environment:null,he.fog=K.fog,he.envMap=(C.isMeshStandardMaterial?L:b).get(C.envMap||he.environment),he.envMapRotation=he.environment!==null&&C.envMap===null?K.environmentRotation:C.envMapRotation,ot===void 0&&(C.addEventListener("dispose",Pe),ot=new Map,he.programs=ot);let ct=ot.get(je);if(ct!==void 0){if(he.currentProgram===ct&&he.lightsStateVersion===Ve)return Xe(C,qe),ct}else qe.uniforms=Te.getUniforms(C),C.onBeforeCompile(qe,g),ct=Te.acquireProgram(qe,je),ot.set(je,ct),he.uniforms=qe.uniforms;const Ke=he.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ke.clippingPlanes=N.uniform),Xe(C,qe),he.needsLights=Ut(C),he.lightsStateVersion=Ve,he.needsLights&&(Ke.ambientLightColor.value=te.state.ambient,Ke.lightProbe.value=te.state.probe,Ke.directionalLights.value=te.state.directional,Ke.directionalLightShadows.value=te.state.directionalShadow,Ke.spotLights.value=te.state.spot,Ke.spotLightShadows.value=te.state.spotShadow,Ke.rectAreaLights.value=te.state.rectArea,Ke.ltc_1.value=te.state.rectAreaLTC1,Ke.ltc_2.value=te.state.rectAreaLTC2,Ke.pointLights.value=te.state.point,Ke.pointLightShadows.value=te.state.pointShadow,Ke.hemisphereLights.value=te.state.hemi,Ke.directionalShadowMap.value=te.state.directionalShadowMap,Ke.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Ke.spotShadowMap.value=te.state.spotShadowMap,Ke.spotLightMatrix.value=te.state.spotLightMatrix,Ke.spotLightMap.value=te.state.spotLightMap,Ke.pointShadowMap.value=te.state.pointShadowMap,Ke.pointShadowMatrix.value=te.state.pointShadowMatrix),he.currentProgram=ct,he.uniformsList=null,ct}function ze(C){if(C.uniformsList===null){const K=C.currentProgram.getUniforms();C.uniformsList=ja.seqWithValue(K.seq,C.uniforms)}return C.uniformsList}function Xe(C,K){const ce=fe.get(C);ce.outputColorSpace=K.outputColorSpace,ce.batching=K.batching,ce.batchingColor=K.batchingColor,ce.instancing=K.instancing,ce.instancingColor=K.instancingColor,ce.instancingMorph=K.instancingMorph,ce.skinning=K.skinning,ce.morphTargets=K.morphTargets,ce.morphNormals=K.morphNormals,ce.morphColors=K.morphColors,ce.morphTargetsCount=K.morphTargetsCount,ce.numClippingPlanes=K.numClippingPlanes,ce.numIntersection=K.numClipIntersection,ce.vertexAlphas=K.vertexAlphas,ce.vertexTangents=K.vertexTangents,ce.toneMapping=K.toneMapping}function tt(C,K,ce,he,te){K.isScene!==!0&&(K=Se),w.resetTextureUnits();const Ie=K.fog,Ve=he.isMeshStandardMaterial?K.environment:null,qe=P===null?g.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:so,je=(he.isMeshStandardMaterial?L:b).get(he.envMap||Ve),ot=he.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,ct=!!ce.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),Ke=!!ce.morphAttributes.position,_t=!!ce.morphAttributes.normal,Lt=!!ce.morphAttributes.color;let Ft=bs;he.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ft=g.toneMapping);const Cn=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,bt=Cn!==void 0?Cn.length:0,Ze=fe.get(he),Ri=d.state.lights;if(pe===!0&&(be===!0||C!==M)){const Wn=C===M&&he.id===y;N.setState(he,C,Wn)}let St=!1;he.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==Ri.state.version||Ze.outputColorSpace!==qe||te.isBatchedMesh&&Ze.batching===!1||!te.isBatchedMesh&&Ze.batching===!0||te.isBatchedMesh&&Ze.batchingColor===!0&&te.colorTexture===null||te.isBatchedMesh&&Ze.batchingColor===!1&&te.colorTexture!==null||te.isInstancedMesh&&Ze.instancing===!1||!te.isInstancedMesh&&Ze.instancing===!0||te.isSkinnedMesh&&Ze.skinning===!1||!te.isSkinnedMesh&&Ze.skinning===!0||te.isInstancedMesh&&Ze.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Ze.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Ze.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Ze.instancingMorph===!1&&te.morphTexture!==null||Ze.envMap!==je||he.fog===!0&&Ze.fog!==Ie||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==N.numPlanes||Ze.numIntersection!==N.numIntersection)||Ze.vertexAlphas!==ot||Ze.vertexTangents!==ct||Ze.morphTargets!==Ke||Ze.morphNormals!==_t||Ze.morphColors!==Lt||Ze.toneMapping!==Ft||Ze.morphTargetsCount!==bt)&&(St=!0):(St=!0,Ze.__version=he.version);let Qn=Ze.currentProgram;St===!0&&(Qn=Le(he,K,te));let lr=!1,On=!1,ao=!1;const Nt=Qn.getUniforms(),mi=Ze.uniforms;if(ue.useProgram(Qn.program)&&(lr=!0,On=!0,ao=!0),he.id!==y&&(y=he.id,On=!0),lr||M!==C){ue.buffers.depth.getReversed()?(ye.copy(C.projectionMatrix),G_(ye),W_(ye),Nt.setValue(R,"projectionMatrix",ye)):Nt.setValue(R,"projectionMatrix",C.projectionMatrix),Nt.setValue(R,"viewMatrix",C.matrixWorldInverse);const ss=Nt.map.cameraPosition;ss!==void 0&&ss.setValue(R,He.setFromMatrixPosition(C.matrixWorld)),se.logarithmicDepthBuffer&&Nt.setValue(R,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&Nt.setValue(R,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,On=!0,ao=!0)}if(te.isSkinnedMesh){Nt.setOptional(R,te,"bindMatrix"),Nt.setOptional(R,te,"bindMatrixInverse");const Wn=te.skeleton;Wn&&(Wn.boneTexture===null&&Wn.computeBoneTexture(),Nt.setValue(R,"boneTexture",Wn.boneTexture,w))}te.isBatchedMesh&&(Nt.setOptional(R,te,"batchingTexture"),Nt.setValue(R,"batchingTexture",te._matricesTexture,w),Nt.setOptional(R,te,"batchingIdTexture"),Nt.setValue(R,"batchingIdTexture",te._indirectTexture,w),Nt.setOptional(R,te,"batchingColorTexture"),te._colorsTexture!==null&&Nt.setValue(R,"batchingColorTexture",te._colorsTexture,w));const lo=ce.morphAttributes;if((lo.position!==void 0||lo.normal!==void 0||lo.color!==void 0)&&Ae.update(te,ce,Qn),(On||Ze.receiveShadow!==te.receiveShadow)&&(Ze.receiveShadow=te.receiveShadow,Nt.setValue(R,"receiveShadow",te.receiveShadow)),he.isMeshGouraudMaterial&&he.envMap!==null&&(mi.envMap.value=je,mi.flipEnvMap.value=je.isCubeTexture&&je.isRenderTargetTexture===!1?-1:1),he.isMeshStandardMaterial&&he.envMap===null&&K.environment!==null&&(mi.envMapIntensity.value=K.environmentIntensity),On&&(Nt.setValue(R,"toneMappingExposure",g.toneMappingExposure),Ze.needsLights&&Wt(mi,ao),Ie&&he.fog===!0&&we.refreshFogUniforms(mi,Ie),we.refreshMaterialUniforms(mi,he,V,Q,d.state.transmissionRenderTarget[C.id]),ja.upload(R,ze(Ze),mi,w)),he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(ja.upload(R,ze(Ze),mi,w),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&Nt.setValue(R,"center",te.center),Nt.setValue(R,"modelViewMatrix",te.modelViewMatrix),Nt.setValue(R,"normalMatrix",te.normalMatrix),Nt.setValue(R,"modelMatrix",te.matrixWorld),he.isShaderMaterial||he.isRawShaderMaterial){const Wn=he.uniformsGroups;for(let ss=0,rs=Wn.length;ss<rs;ss++){const Ah=Wn[ss];X.update(Ah,Qn),X.bind(Ah,Qn)}}return Qn}function Wt(C,K){C.ambientLightColor.needsUpdate=K,C.lightProbe.needsUpdate=K,C.directionalLights.needsUpdate=K,C.directionalLightShadows.needsUpdate=K,C.pointLights.needsUpdate=K,C.pointLightShadows.needsUpdate=K,C.spotLights.needsUpdate=K,C.spotLightShadows.needsUpdate=K,C.rectAreaLights.needsUpdate=K,C.hemisphereLights.needsUpdate=K}function Ut(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(C,K,ce){fe.get(C.texture).__webglTexture=K,fe.get(C.depthTexture).__webglTexture=ce;const he=fe.get(C);he.__hasExternalTextures=!0,he.__autoAllocateDepthBuffer=ce===void 0,he.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),he.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,K){const ce=fe.get(C);ce.__webglFramebuffer=K,ce.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(C,K=0,ce=0){P=C,T=K,E=ce;let he=!0,te=null,Ie=!1,Ve=!1;if(C){const je=fe.get(C);if(je.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(R.FRAMEBUFFER,null),he=!1;else if(je.__webglFramebuffer===void 0)w.setupRenderTarget(C);else if(je.__hasExternalTextures)w.rebindTextures(C,fe.get(C.texture).__webglTexture,fe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ke=C.depthTexture;if(je.__boundDepthTexture!==Ke){if(Ke!==null&&fe.has(Ke)&&(C.width!==Ke.image.width||C.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(C)}}const ot=C.texture;(ot.isData3DTexture||ot.isDataArrayTexture||ot.isCompressedArrayTexture)&&(Ve=!0);const ct=fe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ct[K])?te=ct[K][ce]:te=ct[K],Ie=!0):C.samples>0&&w.useMultisampledRTT(C)===!1?te=fe.get(C).__webglMultisampledFramebuffer:Array.isArray(ct)?te=ct[ce]:te=ct,I.copy(C.viewport),U.copy(C.scissor),z=C.scissorTest}else I.copy(j).multiplyScalar(V).floor(),U.copy(Z).multiplyScalar(V).floor(),z=de;if(ue.bindFramebuffer(R.FRAMEBUFFER,te)&&he&&ue.drawBuffers(C,te),ue.viewport(I),ue.scissor(U),ue.setScissorTest(z),Ie){const je=fe.get(C.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+K,je.__webglTexture,ce)}else if(Ve){const je=fe.get(C.texture),ot=K||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,je.__webglTexture,ce||0,ot)}y=-1},this.readRenderTargetPixels=function(C,K,ce,he,te,Ie,Ve){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=fe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ve!==void 0&&(qe=qe[Ve]),qe){ue.bindFramebuffer(R.FRAMEBUFFER,qe);try{const je=C.texture,ot=je.format,ct=je.type;if(!se.textureFormatReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!se.textureTypeReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=C.width-he&&ce>=0&&ce<=C.height-te&&R.readPixels(K,ce,he,te,Fe.convert(ot),Fe.convert(ct),Ie)}finally{const je=P!==null?fe.get(P).__webglFramebuffer:null;ue.bindFramebuffer(R.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(C,K,ce,he,te,Ie,Ve){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=fe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ve!==void 0&&(qe=qe[Ve]),qe){const je=C.texture,ot=je.format,ct=je.type;if(!se.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=C.width-he&&ce>=0&&ce<=C.height-te){ue.bindFramebuffer(R.FRAMEBUFFER,qe);const Ke=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ke),R.bufferData(R.PIXEL_PACK_BUFFER,Ie.byteLength,R.STREAM_READ),R.readPixels(K,ce,he,te,Fe.convert(ot),Fe.convert(ct),0);const _t=P!==null?fe.get(P).__webglFramebuffer:null;ue.bindFramebuffer(R.FRAMEBUFFER,_t);const Lt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await V_(R,Lt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ke),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Ie),R.deleteBuffer(Ke),R.deleteSync(Lt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,K=null,ce=0){C.isTexture!==!0&&(Ao("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,C=arguments[1]);const he=Math.pow(2,-ce),te=Math.floor(C.image.width*he),Ie=Math.floor(C.image.height*he),Ve=K!==null?K.x:0,qe=K!==null?K.y:0;w.setTexture2D(C,0),R.copyTexSubImage2D(R.TEXTURE_2D,ce,0,0,Ve,qe,te,Ie),ue.unbindTexture()},this.copyTextureToTexture=function(C,K,ce=null,he=null,te=0){C.isTexture!==!0&&(Ao("WebGLRenderer: copyTextureToTexture function signature has changed."),he=arguments[0]||null,C=arguments[1],K=arguments[2],te=arguments[3]||0,ce=null);let Ie,Ve,qe,je,ot,ct,Ke,_t,Lt;const Ft=C.isCompressedTexture?C.mipmaps[te]:C.image;ce!==null?(Ie=ce.max.x-ce.min.x,Ve=ce.max.y-ce.min.y,qe=ce.isBox3?ce.max.z-ce.min.z:1,je=ce.min.x,ot=ce.min.y,ct=ce.isBox3?ce.min.z:0):(Ie=Ft.width,Ve=Ft.height,qe=Ft.depth||1,je=0,ot=0,ct=0),he!==null?(Ke=he.x,_t=he.y,Lt=he.z):(Ke=0,_t=0,Lt=0);const Cn=Fe.convert(K.format),bt=Fe.convert(K.type);let Ze;K.isData3DTexture?(w.setTexture3D(K,0),Ze=R.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(w.setTexture2DArray(K,0),Ze=R.TEXTURE_2D_ARRAY):(w.setTexture2D(K,0),Ze=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,K.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,K.unpackAlignment);const Ri=R.getParameter(R.UNPACK_ROW_LENGTH),St=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Qn=R.getParameter(R.UNPACK_SKIP_PIXELS),lr=R.getParameter(R.UNPACK_SKIP_ROWS),On=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ft.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ft.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,je),R.pixelStorei(R.UNPACK_SKIP_ROWS,ot),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ct);const ao=C.isDataArrayTexture||C.isData3DTexture,Nt=K.isDataArrayTexture||K.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const mi=fe.get(C),lo=fe.get(K),Wn=fe.get(mi.__renderTarget),ss=fe.get(lo.__renderTarget);ue.bindFramebuffer(R.READ_FRAMEBUFFER,Wn.__webglFramebuffer),ue.bindFramebuffer(R.DRAW_FRAMEBUFFER,ss.__webglFramebuffer);for(let rs=0;rs<qe;rs++)ao&&R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,fe.get(C).__webglTexture,te,ct+rs),C.isDepthTexture?(Nt&&R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,fe.get(K).__webglTexture,te,Lt+rs),R.blitFramebuffer(je,ot,Ie,Ve,Ke,_t,Ie,Ve,R.DEPTH_BUFFER_BIT,R.NEAREST)):Nt?R.copyTexSubImage3D(Ze,te,Ke,_t,Lt+rs,je,ot,Ie,Ve):R.copyTexSubImage2D(Ze,te,Ke,_t,Lt+rs,je,ot,Ie,Ve);ue.bindFramebuffer(R.READ_FRAMEBUFFER,null),ue.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Nt?C.isDataTexture||C.isData3DTexture?R.texSubImage3D(Ze,te,Ke,_t,Lt,Ie,Ve,qe,Cn,bt,Ft.data):K.isCompressedArrayTexture?R.compressedTexSubImage3D(Ze,te,Ke,_t,Lt,Ie,Ve,qe,Cn,Ft.data):R.texSubImage3D(Ze,te,Ke,_t,Lt,Ie,Ve,qe,Cn,bt,Ft):C.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,te,Ke,_t,Ie,Ve,Cn,bt,Ft.data):C.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,te,Ke,_t,Ft.width,Ft.height,Cn,Ft.data):R.texSubImage2D(R.TEXTURE_2D,te,Ke,_t,Ie,Ve,Cn,bt,Ft);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ri),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,St),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Qn),R.pixelStorei(R.UNPACK_SKIP_ROWS,lr),R.pixelStorei(R.UNPACK_SKIP_IMAGES,On),te===0&&K.generateMipmaps&&R.generateMipmap(Ze),ue.unbindTexture()},this.copyTextureToTexture3D=function(C,K,ce=null,he=null,te=0){return C.isTexture!==!0&&(Ao("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ce=arguments[0]||null,he=arguments[1]||null,C=arguments[2],K=arguments[3],te=arguments[4]||0),Ao('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,K,ce,he,te)},this.initRenderTarget=function(C){fe.get(C).__webglFramebuffer===void 0&&w.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?w.setTextureCube(C,0):C.isData3DTexture?w.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?w.setTexture2DArray(C,0):w.setTexture2D(C,0),ue.unbindTexture()},this.resetState=function(){T=0,E=0,P=null,ue.reset(),We.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}}class or extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class QS{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Iu,this.updateRanges=[],this.version=0,this.uuid=$i()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Sn=new J;class ll{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=si(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Tt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=si(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=si(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=si(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=si(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array),s=Tt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array),s=Tt(s,this.array),r=Tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Kn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ll(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Pm extends ro{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let wr;const _o=new J,Er=new J,Tr=new J,Ar=new rt,xo=new rt,Dm=new Dt,Ea=new J,yo=new J,Ta=new J,dd=new rt,_c=new rt,pd=new rt;class ew extends on{constructor(e=new Pm){if(super(),this.isSprite=!0,this.type="Sprite",wr===void 0){wr=new Cs;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new QS(t,5);wr.setIndex([0,1,2,0,2,3]),wr.setAttribute("position",new ll(i,3,0,!1)),wr.setAttribute("uv",new ll(i,2,3,!1))}this.geometry=wr,this.material=e,this.center=new rt(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Er.setFromMatrixScale(this.matrixWorld),Dm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Tr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Er.multiplyScalar(-Tr.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;Aa(Ea.set(-.5,-.5,0),Tr,o,Er,s,r),Aa(yo.set(.5,-.5,0),Tr,o,Er,s,r),Aa(Ta.set(.5,.5,0),Tr,o,Er,s,r),dd.set(0,0),_c.set(1,0),pd.set(1,1);let a=e.ray.intersectTriangle(Ea,yo,Ta,!1,_o);if(a===null&&(Aa(yo.set(-.5,.5,0),Tr,o,Er,s,r),_c.set(0,1),a=e.ray.intersectTriangle(Ea,Ta,yo,!1,_o),a===null))return;const l=e.ray.origin.distanceTo(_o);l<e.near||l>e.far||t.push({distance:l,point:_o.clone(),uv:qn.getInterpolation(_o,Ea,yo,Ta,dd,_c,pd,new rt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Aa(n,e,t,i,s,r){Ar.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(xo.x=r*Ar.x-s*Ar.y,xo.y=s*Ar.x+r*Ar.y):xo.copy(Ar),n.copy(e),n.x+=xo.x,n.y+=xo.y,n.applyMatrix4(Dm)}class tw extends bn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Gn,u=Gn,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class md extends Kn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Cr=new Dt,gd=new Dt,Ca=[],vd=new sr,nw=new Dt,Mo=new Ot,bo=new Qo;class xc extends Ot{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new md(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,nw)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Cr),vd.copy(e.boundingBox).applyMatrix4(Cr),this.boundingBox.union(vd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Cr),bo.copy(e.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(bo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Mo.geometry=this.geometry,Mo.material=this.material,Mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bo.copy(this.boundingSphere),bo.applyMatrix4(i),e.ray.intersectsSphere(bo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cr),gd.multiplyMatrices(i,Cr),Mo.matrixWorld=gd,Mo.raycast(e,Ca);for(let o=0,a=Ca.length;o<a;o++){const l=Ca[o];l.instanceId=r,l.object=this,t.push(l)}Ca.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new md(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new tw(new Float32Array(s*this.count),s,this.count,uh,Ei));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class ji extends bn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class iw extends ro{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dm,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Lm extends on{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const yc=new Dt,_d=new J,xd=new J;class sw{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vh,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;_d.setFromMatrixPosition(e.matrixWorld),t.position.copy(_d),xd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xd),t.updateMatrixWorld(),yc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(yc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class rw extends sw{constructor(){super(new Rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ow extends Lm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new rw}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class aw extends Lm{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const yd=new Dt;class Im{constructor(e,t,i=0,s=1/0){this.ray=new mh(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new gh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return yd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yd),this}intersectObject(e,t=!0,i=[]){return Nu(e,this,i,t),i.sort(Md),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Nu(e[s],this,i,t);return i.sort(Md),i}}function Md(n,e){return n.distance-e.distance}function Nu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)Nu(r[o],e,t,!0)}}class bd{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(vn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class lw extends ir{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rh);const eo={none:{bg:"rgba(0,0,0,0)",headerBg:"rgba(18,18,42,0.65)",text:"#e8f2ff",textHeader:"#6a90b8",border:"#2a3a50",accent:"#40a0f0",rowAlt:"rgba(255,255,255,0.018)"},phosphor:{bg:"#060d06",headerBg:"#030703",text:"#33ff33",textHeader:"#00cc00",border:"#0a250a",accent:"#80ff80",rowAlt:"rgba(51,255,51,0.025)"},amber:{bg:"#0a0700",headerBg:"#060400",text:"#ffb000",textHeader:"#ffd000",border:"#2a1500",accent:"#ffd060",rowAlt:"rgba(255,176,0,0.025)"},paper:{bg:"rgba(0,0,0,0)",headerBg:"rgba(255,255,255,0.65)",text:"#222222",textHeader:"#158cba",border:"#bfc8d4",accent:"#158cba",rowAlt:"rgba(21,140,186,0.04)"}},tn=30,Ou=12,cw=10,Ka=14,Um=5;function cl(){return`${Ou}px system-ui, -apple-system, sans-serif`}function Fm(n,e,t){const i=String(e??"");if(!i)return[""];const s=i.split(/\s+/).filter(Boolean);if(s.length===0)return[""];const r=[];let o="";for(const a of s){const l=o?o+" "+a:a;!o||n.measureText(l).width<=t?o=l:(r.push(o),o=a)}return o&&r.push(o),r.length?r:[""]}function uw(n,e){return Math.max(e,n*Ka+Um*2)}function xh(n,e){const t=new Array(e+1);t[0]=0;for(let i=0;i<e;i++)t[i+1]=t[i]+(n[i]??0);return t}function ul(n,e){if(e<=0)return 0;let t=0,i=n.length-1;for(;t<i;){const s=t+i+1>>1;n[s]<=e?t=s:i=s-1}return t}const Nm=28;function hw(n,e){if(typeof e=="function")return e(n);const t=n.filter(s=>s!=null&&s!=="");if(e==="count")return t.length;const i=t.map(s=>Number(s)).filter(s=>!Number.isNaN(s));if(i.length===0)return null;switch(e){case"sum":return i.reduce((s,r)=>s+r,0);case"avg":return i.reduce((s,r)=>s+r,0)/i.length;case"min":return Math.min(...i);case"max":return Math.max(...i)}}function fw(n,e){const t=n.getContext("2d");if(!t)return;const i=e.dpr&&e.dpr>0?e.dpr:1;t.setTransform(i,0,0,i,0,0);const s=n.width/i,r=n.height/i,o=eo[e.theme]??eo.none,{cols:a,rows:l,pinnedRows:c,rowHeight:u,scrollY:h,scrollX:f,glow:m}=e;t.clearRect(0,0,s,r),t.fillStyle=o.bg,t.fillRect(0,0,s,r),t.save(),t.beginPath(),t.rect(0,0,s,r),t.clip();const v=c.length*u,_=e.aggregateRow?Nm:0,p=r-tn-v-_;t.fillStyle=o.headerBg,t.fillRect(0,0,s,tn),t.textBaseline="middle",t.textAlign="left";let d=-f;for(let B=0;B<a.length;B++){const j=a[B];if(d+j.width<=0){d+=j.width;continue}if(d>=s)break;const Z=!!e.colFilters[j.colId],de=e.sorts.findIndex(be=>be.colId===j.colId),ne=de>=0,pe=(j.colDef.headerName??j.colId).toUpperCase();if(t.save(),t.beginPath(),t.rect(d,0,j.width,tn),t.clip(),t.font=`bold ${cw}px system-ui, -apple-system, sans-serif`,t.fillStyle=Z?o.accent:o.textHeader,m?(t.shadowColor=o.textHeader,t.shadowBlur=10,t.fillText(pe,d+8,tn/2),t.shadowBlur=4,t.fillText(pe,d+8,tn/2),t.shadowBlur=0):t.fillText(pe,d+8,tn/2),ne){const be=t.measureText(pe).width;t.font="8px system-ui, -apple-system, sans-serif",t.fillStyle=o.accent;const ye=e.sorts[de].dir==="asc"?"▲":"▼";t.fillText(e.sorts.length>1?`${ye}${de+1}`:ye,d+8+be+4,tn/2)}j.colDef.filter&&(t.font="13px system-ui, -apple-system, sans-serif",t.fillStyle=Z?o.accent:o.textHeader,t.globalAlpha=Z?1:.38,t.fillText("⌕",d+j.width-20,tn/2),t.globalAlpha=1),t.restore(),t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(d+j.width-.5,0),t.lineTo(d+j.width-.5,tn),t.stroke(),d+=j.width}t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(0,tn-.5),t.lineTo(s,tn-.5),t.stroke(),t.save(),t.beginPath(),t.rect(0,tn,s,p),t.clip();const x=e.rowHeights&&e.rowHeights.length===l.length?e.rowHeights:null,S=x?xh(x,l.length):null,g=B=>S?S[B]:B*u,A=B=>x?x[B]:u,T=S?ul(S,h):Math.max(0,Math.floor(h/u));let E;if(S)for(E=T;E<l.length&&g(E)<h+p;)E++;else E=Math.min(l.length,Math.ceil((h+p)/u));const P=e.selectionAnchorRow??e.selectedRow,y=e.selectionAnchorCol??e.selectedCol,M=e.selectedRow>=0&&P>=0?Math.min(e.selectedRow,P):-1,I=e.selectedRow>=0&&P>=0?Math.max(e.selectedRow,P):-1,U=e.selectedCol>=0&&y>=0?Math.min(e.selectedCol,y):-1,z=e.selectedCol>=0&&y>=0?Math.max(e.selectedCol,y):-1,Y=I>M||z>U;let $=Number.POSITIVE_INFINITY,q=Number.NEGATIVE_INFINITY,Q=Number.POSITIVE_INFINITY,V=Number.NEGATIVE_INFINITY;const ie=(B,j,Z,de)=>{m?(t.shadowColor=de,t.shadowBlur=12,t.fillText(B,j,Z),t.shadowBlur=6,t.fillText(B,j,Z),t.shadowBlur=2,t.fillText(B,j,Z),t.shadowBlur=0):t.fillText(B,j,Z)};for(let B=T;B<E;B++){const j=l[B],Z=A(B),de=tn+g(B)-h;B%2===1&&(t.fillStyle=o.rowAlt,t.fillRect(0,de,s,Z));const ne=B>=M&&B<=I;B===e.hoveredRow&&!ne&&(t.fillStyle="rgba(255,255,255,0.045)",t.fillRect(0,de,s,Z)),ne&&!Y&&(t.fillStyle=Mc(o.accent,.1),t.fillRect(0,de,s,Z)),t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(0,de+Z-.5),t.lineTo(s,de+Z-.5),t.stroke();let pe=-f;for(let be=0;be<a.length;be++){const ye=a[be];if(pe+ye.width<=0){pe+=ye.width;continue}if(pe>=s)break;const ke=ne&&be>=U&&be<=z;ke&&Y&&(t.fillStyle=Mc(o.accent,.14),t.fillRect(pe,de,ye.width,Z)),ke&&(pe<$&&($=pe),pe+ye.width>q&&(q=pe+ye.width),de<Q&&(Q=de),de+Z>V&&(V=de+Z));const He=e.getCellStyle(ye,j),Ge=He.color??o.text,Se=He.textAlign??"left",D=e.formatCell(ye,j);if(t.save(),t.beginPath(),t.rect(pe+1,de,ye.width-2,Z),t.clip(),t.font=cl(),t.fillStyle=Ge,t.textBaseline="middle",ye.colDef.wrap){t.textAlign="left";const O=Fm(t,D,Math.max(20,ye.width-16));let R=de+Um+Ka/2;for(const ge of O){if(R-Ka/2>=de+Z)break;ie(ge,pe+8,R,Ge),R+=Ka}}else{const O=Se==="right"?pe+ye.width-8:pe+8;t.textAlign=Se==="right"?"right":"left",ie(D,O,de+Z/2,Ge)}t.restore(),B===e.selectedRow&&be===e.selectedCol&&(t.strokeStyle=o.accent,t.lineWidth=2,t.strokeRect(pe+1.5,de+1.5,ye.width-3,Z-3)),t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(pe+ye.width-.5,de),t.lineTo(pe+ye.width-.5,de+Z),t.stroke(),pe+=ye.width}}if(Y&&$<q&&Q<V&&(t.strokeStyle=o.accent,t.lineWidth=2,t.strokeRect($+.5,Q+.5,q-$-1,V-Q-1)),t.restore(),c.length>0){const B=r-v-_;t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(0,B-.5),t.lineTo(s,B-.5),t.stroke();for(let j=0;j<c.length;j++){const Z=c[j],de=B+j*u;t.fillStyle="rgba(0,0,0,0.35)",t.fillRect(0,de,s,u);let ne=-f;for(let pe=0;pe<a.length;pe++){const be=a[pe];if(ne+be.width<=0){ne+=be.width;continue}if(ne>=s)break;const ye=e.getCellStyle(be,Z),ke=ye.color??o.text,He=ye.textAlign??"left",Ge=e.formatCell(be,Z);t.save(),t.beginPath(),t.rect(ne+1,de,be.width-2,u),t.clip(),t.font=`bold ${Ou}px system-ui, -apple-system, sans-serif`,t.fillStyle=ke,t.textBaseline="middle",He==="right"?(t.textAlign="right",t.fillText(Ge,ne+be.width-8,de+u/2)):(t.textAlign="left",t.fillText(Ge,ne+8,de+u/2)),t.restore(),t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(ne+be.width-.5,de),t.lineTo(ne+be.width-.5,de+u),t.stroke(),ne+=be.width}t.strokeStyle=o.border,t.lineWidth=1.5,t.beginPath(),t.moveTo(0,de+u-.5),t.lineTo(s,de+u-.5),t.stroke()}}if(e.aggregateRow){const B=r-_;t.fillStyle=Mc(o.accent,.1),t.fillRect(0,B,s,_),t.strokeStyle=o.accent,t.lineWidth=1.5,t.beginPath(),t.moveTo(0,B-.5),t.lineTo(s,B-.5),t.stroke();let j=-f;for(let Z=0;Z<a.length;Z++){const de=a[Z];if(j+de.width<=0){j+=de.width;continue}if(j>=s)break;const pe=e.getCellStyle(de,e.aggregateRow).textAlign??"left",be=e.aggregateRow[de.colId]??"";t.save(),t.beginPath(),t.rect(j+1,B,de.width-2,_),t.clip(),t.font=`bold ${Ou}px system-ui, -apple-system, sans-serif`,t.fillStyle=o.accent,t.textBaseline="middle",m&&(t.shadowColor=o.accent,t.shadowBlur=8),pe==="right"?(t.textAlign="right",t.fillText(be,j+de.width-8,B+_/2)):(t.textAlign="left",t.fillText(be,j+8,B+_/2)),t.shadowBlur=0,t.restore(),t.strokeStyle=o.border,t.lineWidth=1,t.beginPath(),t.moveTo(j+de.width-.5,B),t.lineTo(j+de.width-.5,B+_),t.stroke(),j+=de.width}}t.restore()}function Mc(n,e){if(n.startsWith("rgba")||n.startsWith("rgb"))return n.replace(/[\d.]+\)$/,`${e})`);const t=parseInt(n.slice(1,3),16),i=parseInt(n.slice(3,5),16),s=parseInt(n.slice(5,7),16);return`rgba(${t},${i},${s},${e})`}const Ra=190,bc=34;function dw(n,e,t){const i=Math.max(4,Math.min(e,n-Ra-4)),s=tn+6,r=t?26:0;return{box:{x:i,y:s,w:Ra,h:bc},input:{x:i+9,y:s+5,w:Ra-18-r,h:bc-10},clear:t?{x:i+Ra-28,y:s,w:28,h:bc}:null}}const Sc=(n,e,t,i=0)=>n>=t.x-i&&n<=t.x+t.w+i&&e>=t.y&&e<=t.y+t.h;function Pa(n,e,t,i=1){return t.clear&&Sc(n,e,t.clear,4*(i-1))?"clear":Sc(n,e,t.input)?"input":Sc(n,e,t.box)?"inside":"outside"}function pw(n,e,t,i,s){const{box:r,input:o,clear:a}=e;n.save(),n.fillStyle="rgba(8,12,22,0.94)",n.strokeStyle=s.accent,n.lineWidth=1,n.beginPath(),n.roundRect(r.x+.5,r.y+.5,r.w-1,r.h-1,4),n.fill(),n.stroke(),n.fillStyle="rgba(255,255,255,0.05)",n.beginPath(),n.roundRect(o.x,o.y,o.w,o.h,3),n.fill(),n.beginPath(),n.rect(o.x,o.y,o.w,o.h),n.clip(),n.font=cl(),n.textBaseline="middle";const l=o.y+o.h/2+1,c=5;if(t){n.fillStyle=s.text;const u=n.measureText(t).width,h=u>o.w-2*c-2?o.x+o.w-c-2-u:o.x+c;n.fillText(t,h,l),i&&(n.fillStyle=s.accent,n.fillRect(Math.min(h+u+1,o.x+o.w-c),o.y+4,1.5,o.h-8))}else n.fillStyle=s.textHeader,n.fillText("Filter…",o.x+c,l),i&&(n.fillStyle=s.accent,n.fillRect(o.x+c,o.y+4,1.5,o.h-8));n.restore(),a&&(n.save(),n.font=cl(),n.textBaseline="middle",n.textAlign="center",n.fillStyle=s.textHeader,n.fillText("✕",a.x+a.w/2,a.y+a.h/2+1),n.restore())}function mw(n,e,t){const i=n-.5,s=e-.5,r=Math.abs(t),o=(i*i+s*s)*r;if(t<0){const c=.5*r,h=1/(1-2*(.5*(1+c)*c)),f=(i+i*(1+o)*o*-1)*h,m=(s+s*(1+o)*o*-1)*h;return[.5+f,.5+m]}const a=i*(1+o)*o,l=s*(1+o)*o;return[n+a,e+l]}function Om(n,e,t,i,s,r=t,o=i){const a=n/t,l=1-e/i,[c,u]=mw(a,l,s);return c<0||c>1||u<0||u>1?[-1,-1]:[c*r,(1-u)*o]}function wc(n,e){let t=0;for(let i=0;i<n;i++)t+=e[i].width;return t}function gw(n,e,t,i=1){return n>=e+t-24*i&&n<e+t}function Sd(n,e,t,i=1){const s=e+t;return n>=s-6*i&&n<=s+1*i}function vw(n,e,t,i,s,r,o,a,l,c=!1,u){const h=n+l;let f=-1,m=0;for(let x=0;x<t.length;x++){if(h>=m&&h<m+t[x].width){f=x;break}m+=t[x].width}if(e<tn)return{area:"header",colIdx:f,rowIdx:-1};const v=c?Nm:0;if(v>0&&e>=o-v)return{area:"agg",colIdx:f,rowIdx:-1};const _=a*s;if(_>0&&e>=o-_-v){const x=Math.floor((e-(o-_-v))/s);return{area:"pinned",colIdx:f,rowIdx:x}}const p=e-tn+r,d=u&&u.length===i?ul(xh(u,i),p):Math.floor(p/s);return d>=0&&d<i?{area:"body",colIdx:f,rowIdx:d}:{area:"none",colIdx:-1,rowIdx:-1}}function nr(n){return n/45*.55}function Bm(n){const e=Math.abs(nr(n));if(e===0)return 1;if(n<0){const i=.5*e;return 1/(1-2*(.5*(1+i)*i))}const t=.25*e;return 1+2*(.5*(1+t)*t)}const _w=500,km=_w/2,Bu=1.6,zm=`
  uniform vec2  uMouseUV;    // mouse position in UV space; (-999,-999) = lens off
  uniform float uLensR;      // lens radius in aspect-corrected units (0 = disabled)
  uniform float uLensZoom;   // lens magnification factor (~1.6)
  uniform vec3  uLensTint;   // ring tint (phosphor accent)
  uniform float uAspect;     // canvas W / H — needed to draw a circular lens
`,Hm=`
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
`,Vm=`
    // Lens ring — visually masks the magnification seam at the rim.
    if (uLensR > 0.0) {
      vec2  rd       = (vUv - uMouseUV) * vec2(uAspect, 1.0);
      float ringDist = abs(length(rd) - uLensR);
      float ring     = 1.0 - smoothstep(0.002, 0.012, ringDist);
      color.rgb     += uLensTint * ring * 0.32;
    }
`;function Gm(){return{uMouseUV:{value:new rt(-999,-999)},uLensR:{value:0},uLensZoom:{value:Bu},uLensTint:{value:new gt(7268263)},uAspect:{value:1}}}const sn={x:-999,y:-999};function Wm(n,e,t,i,s){const r=e&&t.x!==-999;n.uniforms.uMouseUV.value.set(t.x,t.y),n.uniforms.uLensR.value=r&&s>0?km/s:0,n.uniforms.uAspect.value=s>0?i/s:1}function ea(n,e){const t=e.getBoundingClientRect();return{x:(n.clientX-t.left)/t.width,y:1-(n.clientY-t.top)/t.height}}const xw=`
  varying vec2 vUv;
  void main() {
    vUv         = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,yw=`
  varying vec2 vUv;
  void main() {
    vUv         = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Mw=`
  uniform sampler2D uTex;
  uniform float     uStrength;
  uniform float     uScanlines;
  uniform float     uVignette;
  ${zm}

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

  ${Hm}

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
    ${Vm}
    gl_FragColor = color;
  }
`;function bw(n,e,t){const i=n-.5,s=e-.5,r=Math.abs(t),o=(i*i+s*s)*r,a=(1+o)*o*Math.sign(t);let l=i+i*a,c=s+s*a;if(t<0){const u=.5*r,h=.5*(1+u)*u;l/=1-2*h,c/=1-2*h}return{x:.5+l,y:.5+c}}function Sw(n,e,t,i,s,r){if(!i||t.x===sn.x||r<=0)return{x:n,y:e};const o=s/r,a=km/r,l=(n-t.x)*o,c=e-t.y,u=Math.hypot(l,c);if(u>=a)return{x:n,y:e};const h=u/a,f=Math.min(Math.max((h-.88)/(1-.88),0),1),m=f*f*(3-2*f),v=Bu+(1-Bu)*m;return{x:t.x+l/v/o,y:t.y+c/v}}class is{constructor(e){Oe(this,"canvas");Oe(this,"material");Oe(this,"mode");Oe(this,"dpr",1);Oe(this,"logicalW",0);Oe(this,"logicalH",0);Oe(this,"screenW",0);Oe(this,"screenH",0);Oe(this,"texture");Oe(this,"painter");Oe(this,"maxDpr");Oe(this,"look",{curvature:0,scanlines:!0,vignette:!0,magnify:!1});Oe(this,"mouse",{x:sn.x,y:sn.y});Oe(this,"anisotropy",1);this.painter=e.paint,this.mode=e.mode??"screen",this.maxDpr=e.maxDpr??2,this.canvas=document.createElement("canvas"),this.texture=this.makeTexture(),this.material=new Zn({uniforms:{uTex:{value:this.texture},uStrength:{value:0},uScanlines:{value:1},uVignette:{value:1},...Gm()},vertexShader:this.mode==="world"?yw:xw,fragmentShader:Mw,transparent:!0,side:this.mode==="world"?ii:Qi})}setAnisotropy(e){this.anisotropy=Math.max(1,e),this.texture.anisotropy=this.anisotropy,this.texture.needsUpdate=!0}makeTexture(){const e=new ji(this.canvas);return e.magFilter=rn,this.mode==="world"?(e.generateMipmaps=!0,e.minFilter=xs,e.anisotropy=this.anisotropy):e.minFilter=rn,e}resize(e,t,i=window.devicePixelRatio||1){if(!e||!t)return!1;const s=Math.min(i,this.maxDpr),r=Math.round(e*s),o=Math.round(t*s);return this.canvas.width===r&&this.canvas.height===o&&this.dpr===s?!1:(this.dpr=s,this.logicalW=e,this.logicalH=t,this.canvas.width=r,this.canvas.height=o,this.texture.dispose(),this.texture=this.makeTexture(),this.material.uniforms.uTex.value=this.texture,!0)}setLook(e){this.look={...this.look,...e}}setScreenSize(e,t){this.screenW=e,this.screenH=t}setLens(e){this.mouse.x=e?e.x:sn.x,this.mouse.y=e?e.y:sn.y}syncUniforms(){const e=this.material.uniforms;e.uStrength.value=nr(this.look.curvature),e.uScanlines.value=this.look.scanlines?1:0,e.uVignette.value=this.look.vignette?1:0,Wm(this.material,this.look.magnify,this.mouse,this.screenW||this.logicalW||this.canvas.width,this.screenH||this.logicalH||this.canvas.height)}paint(e){this.canvas.width&&(this.painter(this.canvas,{dpr:this.dpr,glow:e}),this.texture.needsUpdate=!0)}paintOnly(e){this.canvas.width&&this.painter(this.canvas,{dpr:this.dpr,glow:e})}contentPoint(e,t){const i=Sw(e,t,this.mouse,this.look.magnify,this.screenW||this.logicalW,this.screenH||this.logicalH),s=bw(i.x,i.y,nr(this.look.curvature));return s.x<0||s.x>1||s.y<0||s.y>1?null:{x:s.x*this.logicalW,y:(1-s.y)*this.logicalH}}dispose(){this.texture.dispose(),this.material.dispose()}}const ww=600;function Xm(n){const e=yl(!0);return e.run(()=>Ew(n,e))}function Ew(n,e){var nt,mt;const{emit:t,host:i}=n,s=Ee(((nt=n.rowData)==null?void 0:nt.call(n))??[]),r=Ee(((mt=n.pinnedBottomRowData)==null?void 0:mt.call(n))??[]),o=Ee(""),a=Ee([]),l=Or({}),c=Or({}),u=Or(new Set),h=Ee(0),f=Ee(0),m=Ee(0),v=Ee(0),_=Ee(0),p=Ee(0),d=Ee(0),x=Ee(-1),S=Ee(null),g=Ee(null),A=Ee(null),T=Ee(""),E=Ee(0);let P=null;const y=Ee(!0);let M=null;Qe(A,k=>{var ve;M&&(clearInterval(M),M=null),k?(y.value=!0,M=setInterval(()=>{y.value=!y.value,i.redraw()},530),Mn(()=>{var _e;return(_e=i.focusFilterInput)==null?void 0:_e.call(i)})):(P=null,(ve=i.blurFilterInput)==null||ve.call(i)),i.redraw()});function I(k){return k.colId??k.field??(k.headerName?k.headerName.toLowerCase().replace(/\s+/g,"_"):void 0)??`col_${Math.random().toString(36).slice(2,7)}`}const U=at(()=>{var ve;const k=((ve=n.defaultColDef)==null?void 0:ve.call(n))??{};return n.columnDefs().filter(_e=>!u.has(I(_e))).map(_e=>{const Re=I(_e),Le={...k,..._e};return{colId:Re,colDef:Le,width:c[Re]??Le.width??100}})}),z=at(()=>{const k=f.value;if(!k)return U.value;const ve=U.value.reduce((Le,ze)=>Le+ze.width,0);if(!ve||ve>=k)return U.value;const _e=k/ve;let Re=0;return U.value.map((Le,ze)=>{const tt=ze===U.value.length-1?k-Re:Math.max(8,Math.round(Le.width*_e));return Re+=tt,{...Le,width:tt}})}),Y=at(()=>{const k=z.value.reduce((ve,_e)=>ve+_e.width,0);return Math.max(0,k-f.value)});function $(k,ve){if(ve.colDef.valueGetter)return ve.colDef.valueGetter({data:k,colDef:ve.colDef});if(ve.colDef.field)return k[ve.colDef.field]}function q(k,ve){const _e=$(ve,k);return k.colDef.valueFormatter?k.colDef.valueFormatter({value:_e,data:ve,colDef:k.colDef})??"":k.colDef.cellRenderer?(k.colDef.cellRenderer({value:_e,data:ve,colDef:k.colDef})??"").replace(/<[^>]+>/g,""):_e==null?"":String(_e)}function Q(k,ve){return k.colDef.cellStyle?typeof k.colDef.cellStyle=="function"?k.colDef.cellStyle({value:$(ve,k),data:ve,colDef:k.colDef})??{}:k.colDef.cellStyle:{}}function V(){return n.columnDefs().map((k,ve)=>({d:k,i:ve})).filter(({d:k})=>k.sort).sort((k,ve)=>(k.d.sortIndex??k.i)-(ve.d.sortIndex??ve.i)).map(({d:k})=>({colId:I(k),dir:k.sort}))}const ie=at(()=>{h.value;let k=s.value;const ve=o.value.trim().toLowerCase();ve&&(k=k.filter(Re=>U.value.some(Le=>String($(Re,Le)??"").toLowerCase().includes(ve))));for(const[Re,Le]of Object.entries(l)){if(!Le)continue;const ze=U.value.find(Xe=>Xe.colId===Re);if(ze)if(Le.startsWith("__eq__")){const Xe=Le.slice(6).toLowerCase();k=k.filter(tt=>String($(tt,ze)??"").toLowerCase()===Xe)}else{const Xe=Le.toLowerCase();k=k.filter(tt=>String($(tt,ze)??"").toLowerCase().includes(Xe))}}const _e=a.value.map(({colId:Re,dir:Le})=>({col:U.value.find(ze=>ze.colId===Re),dir:Le})).filter(Re=>!!Re.col);return _e.length&&(k=[...k].sort((Re,Le)=>{for(const{col:ze,dir:Xe}of _e){const tt=$(Re,ze),Wt=$(Le,ze);let Ut=0;if(ze.colDef.comparator?Ut=ze.colDef.comparator(tt,Wt):typeof tt=="number"&&typeof Wt=="number"?Ut=tt-Wt:Ut=String(tt??"").localeCompare(String(Wt??""),void 0,{numeric:!0}),Ut)return Xe==="asc"?Ut:-Ut}return 0})),k});let B=null;function j(){if(typeof document>"u")return null;B||(B=document.createElement("canvas"));const k=B.getContext("2d");return k&&(k.font=cl()),k}const Z=at(()=>z.value.some(k=>k.colDef.wrap)),de=at(()=>{if(!Z.value)return null;const k=j();if(!k)return null;const ve=z.value.filter(Re=>Re.colDef.wrap),_e=n.rowHeight();return ie.value.map(Re=>{let Le=1;for(const ze of ve){const Xe=Fm(k,q(ze,Re),Math.max(20,ze.width-16));Xe.length>Le&&(Le=Xe.length)}return uw(Le,_e)})}),ne=at(()=>de.value?xh(de.value,ie.value.length):null),pe=at(()=>ne.value?ne.value[ie.value.length]:ie.value.length*n.rowHeight()),be=at(()=>{const k=r.value.length*n.rowHeight();return Math.max(0,m.value-tn-k)}),ye=at(()=>Math.max(0,pe.value-be.value)),ke=at(()=>Math.max(1,Math.floor(be.value/n.rowHeight()))),He=at(()=>{const k=ie.value.length;if(k===0)return 0;const ve=ne.value?ul(ne.value,p.value):Math.floor(p.value/n.rowHeight());return Math.min(k-1,ve)}),Ge=at(()=>{const k=ie.value.length;return k===0?0:ne.value?Math.min(k-1,ul(ne.value,p.value+be.value-1)):Math.min(k-1,He.value+ke.value-1)}),Se=at(()=>{const k=U.value.filter(Le=>Le.colDef.aggFunc!=null);if(k.length===0)return null;const ve=ie.value,_e={};for(const Le of k){const ze=ve.map(tt=>$(tt,Le)),Xe=hw(ze,Le.colDef.aggFunc);if(Xe==null){_e[Le.colId]="";continue}_e[Le.colId]=Le.colDef.aggValueFormatter?Le.colDef.aggValueFormatter(Xe):String(Xe)}const Re=k[0].colId;return _e[Re]===""&&(_e[Re]="Σ"),_e});Qe(ie,()=>{p.value=0,S.value=null}),Qe(Y,()=>{d.value=Math.min(d.value,Y.value)}),Qe(ye,()=>{p.value=Math.min(p.value,ye.value)}),Qe([ie,()=>r.value,z,p,x,S],()=>Mn(()=>i.redraw())),Qe(S,k=>{if(!k)return;const ve=ie.value[k.row],_e=z.value[k.col];ve&&_e&&t("cell-selected",{data:ve,row:k.row,col:k.col,colId:_e.colId})});function D(k,ve,_e,Re){v.value=_e,_.value=Re,f.value=k,m.value=ve,d.value=Math.max(0,Math.min(Y.value,d.value)),p.value=Math.max(0,Math.min(ye.value,p.value))}function O(k){const ve=ne.value,_e=ve?ve[k]:k*n.rowHeight(),Re=ve?ve[k+1]:_e+n.rowHeight();_e<p.value?p.value=_e:Re>p.value+be.value&&(p.value=Math.min(ye.value,Re-be.value))}function R(k){var Le;if(!f.value)return;let ve=0;for(let ze=0;ze<k;ze++)ve+=z.value[ze].width;const _e=((Le=z.value[k])==null?void 0:Le.width)??0,Re=ve-d.value;Re<0?d.value=Math.max(0,ve):Re+_e>f.value&&(d.value=Math.min(Y.value,ve+_e-f.value))}function ge(){p.value=Math.max(0,p.value-be.value),i.redraw()}function re(){p.value=Math.min(ye.value,p.value+be.value),i.redraw()}let se=!1,ue="",xe=0,fe=0,w=1,b=!1,L=!1,G=0,ee=0,ae=0,Te=0,we=!1;function Ce(k,ve,_e=1){var Re;se=!0,ue=k,xe=ve,w=_e,fe=((Re=z.value.find(Le=>Le.colId===k))==null?void 0:Re.width)??100,b=!1}function Ye(k,ve){L=!0,we=!1,G=k,ee=ve,ae=d.value,Te=p.value}function N(k,ve){const _e=G-k,Re=ee-ve;(Math.abs(_e)>4||Math.abs(Re)>4)&&(we=!0),d.value=Math.max(0,Math.min(Y.value,ae+_e)),p.value=Math.max(0,Math.min(ye.value,Te+Re)),i.redraw()}function H(){L&&(we&&(b=!0),L=!1)}function oe(k,ve){if(L){N(k,ve);return}if(!se)return;const _e=f.value,Re=Math.max(30,fe+(k-xe)*w),Le=U.value.filter(Xe=>Xe.colId!==ue).reduce((Xe,tt)=>Xe+tt.width,0),ze=_e-Re;ze>10&&(c[ue]=Math.max(10,Math.round(Re*Le/ze))),i.redraw()}function Ae(){H(),se&&(se=!1,b=!0,t("column-resized"))}function Me(k,ve){return vw(k,ve,z.value,ie.value.length,n.rowHeight(),p.value,m.value,r.value.length,d.value,Se.value!==null,de.value??void 0)}let Ne=0;function Fe(k,ve,_e){A.value=null;const Re=Date.now();if(k!==0){Ne=Re,d.value=Math.max(0,Math.min(Y.value,d.value+k)),i.redraw();return}if(_e&&ve!==0){Ne=Re,d.value=Math.max(0,Math.min(Y.value,d.value+ve)),i.redraw();return}Re-Ne<ww||(p.value=Math.max(0,Math.min(ye.value,p.value+ve)),i.redraw())}function We(k){if(k.cx<0)return x.value=-1,i.redraw(),null;if(A.value&&P){const Re=Pa(k.cx,k.cy,P,k.hitScale);if(Re!=="outside")return x.value=-1,i.redraw(),Re==="clear"?"pointer":"text"}const ve=Me(k.cx,k.cy);x.value=ve.area==="body"?ve.rowIdx:-1;let _e;if(ve.area==="header"&&ve.colIdx>=0){const Re=z.value[ve.colIdx],Le=wc(ve.colIdx,z.value),ze=k.cx+d.value;_e=Re&&Sd(ze,Le,Re.width,k.hitScale)?"col-resize":"pointer"}else ve.area==="body"?_e="pointer":_e="default";return i.redraw(),_e}function X(){x.value=-1,i.redraw()}function De(k,ve,_e){if(k.cx<0||A.value&&P&&Pa(k.cx,k.cy,P,k.hitScale)!=="outside")return;if(k.cy>=tn){Ye(ve,_e);return}const Re=k.cx+d.value;for(let Le=0;Le<z.value.length;Le++){const ze=z.value[Le],Xe=wc(Le,z.value);if(ze.colDef.resizable!==!1&&Sd(Re,Xe,ze.width,k.hitScale)){Ce(ze.colId,ve,k.hitScale);return}}}function F(k,ve){var Le,ze,Xe;const _e={stopPropagation:!1};if(b)return b=!1,_e;if(se)return _e;if(k.cx<0)return A.value=null,_e;if(A.value&&P){const tt=Pa(k.cx,k.cy,P,k.hitScale);if(tt==="clear")return $e(),_e;if(tt!=="outside")return(Le=i.focusFilterInput)==null||Le.call(i),_e;A.value=null}const Re=Me(k.cx,k.cy);if(Re.area==="header"&&Re.colIdx>=0){const tt=z.value[Re.colIdx],Wt=wc(Re.colIdx,z.value),Ut=k.cx+d.value;if(tt.colDef.filter&&gw(Ut,Wt,tt.width,k.hitScale))_e.stopPropagation=!0,A.value===tt.colId?A.value=null:(A.value=tt.colId,T.value=(ze=l[tt.colId])!=null&&ze.startsWith("__eq__")?l[tt.colId].slice(6):l[tt.colId]??"",E.value=Math.max(0,Wt-d.value));else if(tt.colDef.sortable!==!1){A.value=null;const C=a.value.find(ce=>ce.colId===tt.colId),K=C?C.dir==="asc"?"desc":null:"asc";ve.shiftKey?a.value=C?K?a.value.map(ce=>ce.colId===tt.colId?{colId:ce.colId,dir:K}:ce):a.value.filter(ce=>ce.colId!==tt.colId):[...a.value,{colId:tt.colId,dir:"asc"}]:a.value=K?[{colId:tt.colId,dir:K}]:[],t("sort-changed")}return _e}if(A.value=null,Re.area==="body"&&Re.rowIdx>=0&&Re.colIdx>=0){const tt=Re.rowIdx;ve.shiftKey&&S.value?(g.value||(g.value={...S.value}),S.value={row:tt,col:Re.colIdx}):(S.value={row:tt,col:Re.colIdx},g.value={row:tt,col:Re.colIdx}),(Xe=i.focusCanvas)==null||Xe.call(i);const Wt=ie.value[tt],Ut=z.value[Re.colIdx];Wt&&Ut&&(t("row-clicked",{data:Wt,event:ve}),t("cell-selected",{data:Wt,row:tt,col:Re.colIdx,colId:Ut.colId}))}return _e}function W(k){A.value&&(k&&P&&k.cx>=0&&Pa(k.cx,k.cy,P,k.hitScale)!=="outside"||(A.value=null))}function le(k){const _e=z.value.length-1,Re=ie.value.length-1;if(!S.value){["ArrowDown","ArrowUp","ArrowLeft","ArrowRight","Tab","Enter"].includes(k.key)&&(k.preventDefault(),S.value={row:He.value,col:0},g.value={row:He.value,col:0});return}let{row:Le,col:ze}=S.value;const Xe=(tt,Wt,Ut=!1)=>{Le=Math.max(0,Math.min(Re,tt)),ze=Math.max(0,Math.min(_e,Wt)),S.value={row:Le,col:ze},Ut||(g.value={row:Le,col:ze}),O(Le),R(ze)};switch(k.key){case"ArrowDown":k.preventDefault(),Xe(Le+1,ze,k.shiftKey);break;case"ArrowUp":k.preventDefault(),Xe(Le-1,ze,k.shiftKey);break;case"ArrowRight":k.preventDefault(),k.shiftKey?Xe(Le,ze+1,!0):ze<_e?Xe(Le,ze+1):Xe(Le+1,0);break;case"ArrowLeft":k.preventDefault(),k.shiftKey?Xe(Le,ze-1,!0):ze>0?Xe(Le,ze-1):Xe(Le-1,_e);break;case"Tab":k.preventDefault(),k.shiftKey?ze>0?Xe(Le,ze-1):Xe(Le-1,_e):ze<_e?Xe(Le,ze+1):Xe(Le+1,0);break;case"Enter":k.preventDefault(),k.shiftKey?Xe(Le-1,ze):Xe(Le+1,ze);break;case"Home":k.preventDefault(),k.ctrlKey||k.metaKey?Xe(0,0,k.shiftKey):Xe(Le,0,k.shiftKey);break;case"End":k.preventDefault(),k.ctrlKey||k.metaKey?Xe(Re,_e,k.shiftKey):Xe(Le,_e,k.shiftKey);break;case"PageDown":k.preventDefault(),Xe(Math.min(Re,Le+ke.value),ze,k.shiftKey);break;case"PageUp":k.preventDefault(),Xe(Math.max(0,Le-ke.value),ze,k.shiftKey);break;case"Escape":S.value=null,g.value=null;break;case"c":case"C":(k.ctrlKey||k.metaKey)&&(k.preventDefault(),me());break}}function me(){var Ut;if(!S.value)return;const k=z.value,ve=ie.value,_e=g.value??S.value,Re=Math.min(_e.row,S.value.row),Le=Math.max(_e.row,S.value.row),ze=Math.min(_e.col,S.value.col),Xe=Math.max(_e.col,S.value.col),tt=[];for(let C=Re;C<=Le;C++){const K=ve[C];if(!K)continue;const ce=[];for(let he=ze;he<=Xe;he++){const te=k[he];te&&ce.push(q(te,K).replace(/[\t\r\n]+/g," "))}tt.push(ce.join("	"))}const Wt=tt.join(`
`);(Ut=navigator.clipboard)==null||Ut.writeText(Wt).catch(()=>{})}function Pe(k){T.value=k,k?l[A.value]=k:delete l[A.value],t("filter-changed")}function $e(){A.value&&delete l[A.value],T.value="",A.value=null,t("filter-changed")}function et(){A.value=null}function Je(k,ve){if(!A.value||!k.width)return;const _e=k.getContext("2d");if(!_e)return;_e.setTransform(ve,0,0,ve,0,0),P=dw(k.width/ve,E.value,!!T.value);const Re=eo[n.theme()]??eo.none;pw(_e,P,T.value,y.value,Re)}function ht(k,{dpr:ve,glow:_e}){var Re,Le,ze,Xe;fw(k,{cols:z.value,rows:ie.value,pinnedRows:r.value,rowHeight:n.rowHeight(),rowHeights:de.value??void 0,scrollY:p.value,scrollX:d.value,theme:n.theme(),glow:_e,sorts:a.value,colFilters:l,hoveredRow:x.value,selectedRow:((Re=S.value)==null?void 0:Re.row)??-1,selectedCol:((Le=S.value)==null?void 0:Le.col)??-1,selectionAnchorRow:((ze=g.value)==null?void 0:ze.row)??-1,selectionAnchorCol:((Xe=g.value)==null?void 0:Xe.col)??-1,formatCell:q,getCellStyle:Q,aggregateRow:Se.value,dpr:ve}),Je(k,ve)}const pt={setGridOption(k,ve){k==="rowData"?s.value=ve:k==="pinnedBottomRowData"?r.value=ve:k==="quickFilterText"&&(o.value=ve)},getColumnState(){return n.columnDefs().map(k=>{var _e;const ve=I(k);return{colId:ve,hide:u.has(ve),sort:((_e=a.value.find(Re=>Re.colId===ve))==null?void 0:_e.dir)??null,sortIndex:a.value.some(Re=>Re.colId===ve)?a.value.findIndex(Re=>Re.colId===ve):null,width:c[ve]??k.width}})},applyColumnState({state:k}){const ve=k.filter(_e=>_e.sort).sort((_e,Re)=>(_e.sortIndex??0)-(Re.sortIndex??0));ve.length&&(a.value=ve.map(_e=>({colId:_e.colId,dir:_e.sort})));for(const _e of k)_e.hide===!0&&u.add(_e.colId),_e.hide===!1&&u.delete(_e.colId),_e.width&&(c[_e.colId]=_e.width)},setFilterModel(k){for(const ve of Object.keys(l))delete l[ve];if(k)for(const[ve,_e]of Object.entries(k))(_e==null?void 0:_e.type)==="equals"?l[ve]=`__eq__${_e.filter}`:_e!=null&&_e.filter&&(l[ve]=_e.filter)},getFilterModel(){const k={};for(const[ve,_e]of Object.entries(l))_e&&(k[ve]=_e.startsWith("__eq__")?{type:"equals",filter:_e.slice(6)}:{type:"contains",filter:_e});return k},async setColumnFilterModel(k,ve){ve?ve.type==="equals"?l[k]=`__eq__${ve.filter}`:l[k]=ve.filter??"":delete l[k]},onFilterChanged(){},refreshCells(){h.value++},exportDataAsCsv({fileName:k="export.csv"}={}){const ve=U.value,_e=ve.map(Xe=>Xe.colDef.headerName??Xe.colId).join(","),Re=ie.value.map(Xe=>ve.map(tt=>`"${String(q(tt,Xe)).replace(/"/g,'""')}"`).join(",")),Le=new Blob([[_e,...Re].join(`
`)],{type:"text/csv"}),ze=URL.createObjectURL(Le);Object.assign(document.createElement("a"),{href:ze,download:k}).click(),URL.revokeObjectURL(ze)},resize(){var k;(k=i.resize)==null||k.call(i)},getSortModel(){return a.value.map(k=>({colId:k.colId,sort:k.dir}))},setSortModel(k){a.value=k.map(ve=>({colId:ve.colId,dir:ve.sort}))},getScrollY(){return p.value},setScrollY(k){Mn(()=>{p.value=Math.max(0,Math.min(ye.value,k))})},resetColumnState(){u.clear();for(const k of n.columnDefs())k.hide&&u.add(I(k));a.value=V();for(const k of Object.keys(c))delete c[k];for(const k of Object.keys(l))delete l[k];o.value="",p.value=0,S.value=null,A.value=null}};function ft(){var k,ve;for(const _e of n.columnDefs())_e.hide&&u.add(I(_e));a.value.length||(a.value=V()),s.value=((k=n.rowData)==null?void 0:k.call(n))??[],r.value=((ve=n.pinnedBottomRowData)==null?void 0:ve.call(n))??[]}function Mt(){M&&(clearInterval(M),M=null),e.stop()}return{scrollX:d,scrollY:p,maxScrollX:Y,maxScrollY:ye,filteredRows:ie,displayCols:z,resolvedCols:U,aggregateRow:Se,rowHeights:de,firstVisibleRow:He,lastVisibleRow:Ge,visibleRowCount:ke,selectedCell:S,selectionAnchor:g,hoveredRow:x,activeFilter:A,filterPopupValue:T,caretOn:y,canvasW:f,canvasH:m,screenW:v,screenH:_,sortState:a,colFilters:l,formatCell:q,getCellValue:$,hit:Me,get resizing(){return se},get panning(){return L},setViewport:D,pageUp:ge,pageDown:re,ensureRowVisible:O,ensureColVisible:R,wheel:Fe,hover:We,leave:X,pointerDown:De,click:F,docClick:W,keyDown:le,panStart:Ye,panMove:N,panEnd:H,globalMove:oe,globalUp:Ae,setFilterText:Pe,clearFilter:$e,closeFilter:et,paint:ht,api:pt,init:ft,dispose:Mt}}const Tw=["value"],Aw=["disabled"],Cw=["disabled"],Rw=28,Pw=di({__name:"CathodeGrid",props:{columnDefs:{},rowData:{default:()=>[]},rowHeight:{default:28},defaultColDef:{},getRowStyle:{},pinnedBottomRowData:{},pagination:{type:Boolean,default:!0},paginationPageSize:{default:200},theme:{default:"none"},curvature:{default:25},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},magnify:{type:Boolean,default:!1},bendField:{type:Boolean,default:!0}},emits:["grid-ready","row-clicked","cell-selected","column-resized","sort-changed","filter-changed"],setup(n,{emit:e}){const t=n,i=e,s=Ee(null),r=Xm({columnDefs:()=>t.columnDefs,defaultColDef:()=>t.defaultColDef,rowData:()=>t.rowData,pinnedBottomRowData:()=>t.pinnedBottomRowData,rowHeight:()=>t.rowHeight,theme:()=>t.theme,emit:i,host:{redraw:()=>$(),resize:()=>Y(),focusCanvas:()=>{var L;return(L=g.value)==null?void 0:L.focus()},focusFilterInput:()=>{var L;return(L=s.value)==null?void 0:L.focus()},blurFilterInput:()=>{var L;return(L=s.value)==null?void 0:L.blur()}}}),{scrollY:o,maxScrollY:a,filteredRows:l,displayCols:c,selectedCell:u,firstVisibleRow:h,lastVisibleRow:f,activeFilter:m,filterPopupValue:v,formatCell:_,pageUp:p,pageDown:d,clearFilter:x}=r,S=Ee(null),g=Ee(null),A=Xi("cathodeResetTick",Ee(0));Qe(A,()=>re());let T=Math.min(typeof window<"u"&&window.devicePixelRatio||1,2),E=null,P=!1;function y(){if(E){try{E.forceContextLoss()}catch{}try{E.dispose()}catch{}E=null}}let M,I;const U=new is({paint:(L,{dpr:G,glow:ee})=>r.paint(L,{dpr:G,glow:ee})});function z(){if(!(!g.value||!S.value)){try{E=new rr({canvas:g.value,antialias:!1,alpha:!0})}catch{P=!0}if(!P&&!E.getContext()&&(E.dispose(),E=null,P=!0),P){Y();return}E.setPixelRatio(1),E.setClearColor(0,0),M=new or,I=new Rs(-1,1,1,-1,0,1),M.add(new Ot(new un(2,2),U.material)),Y()}}function Y(){if(!S.value||!E&&!P)return;const L=S.value.clientWidth,G=S.value.clientHeight-(t.pagination?Rw:0);if(!L||!G)return;const ee=t.bendField?Math.round(L*Bm(t.curvature)):L;U.resize(ee,G),U.setScreenSize(L,G),T=U.dpr,r.setViewport(ee,G,L,G),E?(E.setPixelRatio(T),E.setSize(L,G)):g.value&&(g.value.width=Math.round(L*T),g.value.height=Math.round(G*T),g.value.style.width=L+"px",g.value.style.height=G+"px"),$()}function $(){if(!U.canvas.width)return;if(P){if(!g.value)return;U.paintOnly(!1);const G=U.canvas,ee=g.value.getContext("2d");ee&&ee.drawImage(G,0,0,G.width,G.height,0,0,g.value.width,g.value.height);return}if(!E)return;const L=t.theme==="paper";U.setLook({curvature:t.curvature,scanlines:t.scanlines&&!L,vignette:!L,magnify:t.magnify}),U.syncUniforms(),U.paint(t.glow),E.render(M,I)}function q(L,G){if(!g.value)return[-1,-1];const ee=g.value.getBoundingClientRect(),ae=L-ee.left,Te=G-ee.top,we=ee.width,Ce=ee.height,Ye=nr(t.curvature),[N,H]=Om(ae,Te,we,Ce,Ye,U.canvas.width/T||we,U.canvas.height/T||Ce);return N<0?[-1,-1]:[N,H]}function Q(L){return q(L.clientX,L.clientY)}function V(L){if(!g.value)return 1;const[G]=q(L.clientX-4,L.clientY),[ee]=q(L.clientX+4,L.clientY);return G<0||ee<0?1:Math.max(1,Math.abs(ee-G)/8)}function ie(L){const[G,ee]=Q(L);return{cx:G,cy:ee,hitScale:V(L)}}function B(L){r.wheel(L.deltaX,L.deltaY,L.shiftKey)}function j(L){if(r.resizing)return;t.magnify&&g.value&&U.setLens(ea(L,g.value));const G=r.hover(ie(L));G&&g.value&&(g.value.style.cursor=G)}function Z(){U.setLens(null),r.leave()}function de(L){r.pointerDown(ie(L),L.clientX,L.clientY)}function ne(L){r.click(ie(L),L).stopPropagation&&L.stopPropagation()}function pe(L){m.value&&r.docClick(L.target===g.value?ie(L):null)}function be(L){r.globalMove(L.clientX,L.clientY)}function ye(){r.globalUp()}function ke(L){L.touches.length===1&&r.panStart(L.touches[0].clientX,L.touches[0].clientY)}function He(L){!r.panning||L.touches.length!==1||(L.preventDefault(),r.panMove(L.touches[0].clientX,L.touches[0].clientY))}function Ge(){r.panEnd()}function Se(L){r.keyDown(L)}function D(L){r.setFilterText(L.target.value)}Qe(()=>t.theme,()=>$()),Qe(()=>[t.curvature,t.bendField],()=>Mn(Y)),Qe(()=>t.scanlines,()=>$()),Qe(()=>t.glow,()=>$()),Qe(()=>t.magnify,L=>{L||U.setLens(null),$()});let O=null,R=null,ge=0;function re(){cancelAnimationFrame(ge),ge=requestAnimationFrame(Y)}function se(L){L.preventDefault()}function ue(){E==null||E.dispose(),E=null,P=!1,z()}Nn(()=>{r.init(),document.addEventListener("click",pe),document.addEventListener("mousemove",be),document.addEventListener("mouseup",ye),Mn(()=>{var L;z(),g.value&&(g.value.addEventListener("webglcontextlost",se),g.value.addEventListener("webglcontextrestored",ue)),S.value&&(O=new ResizeObserver(()=>Y()),O.observe(S.value),R=new IntersectionObserver(G=>{G.some(ee=>ee.isIntersecting)&&re()}),R.observe(S.value)),window.addEventListener("resize",re),(L=window.visualViewport)==null||L.addEventListener("resize",re),i("grid-ready",{api:r.api})})}),Jn(()=>{var L,G,ee;document.removeEventListener("click",pe),document.removeEventListener("mousemove",be),document.removeEventListener("mouseup",ye),(L=g.value)==null||L.removeEventListener("webglcontextlost",se),(G=g.value)==null||G.removeEventListener("webglcontextrestored",ue),O==null||O.disconnect(),R==null||R.disconnect(),window.removeEventListener("resize",re),(ee=window.visualViewport)==null||ee.removeEventListener("resize",re),cancelAnimationFrame(ge),y(),U.dispose(),r.dispose()});const xe=at(()=>eo[t.theme]??eo.none),fe=at(()=>({background:xe.value.headerBg,borderTop:`1px solid ${xe.value.border}`,color:xe.value.text})),w=at(()=>({background:xe.value.bg})),b=at(()=>xe.value.accent);return(L,G)=>{var ee,ae;return it(),yt("div",{ref_key:"wrapEl",ref:S,class:"cathode-wrap",style:Hn(w.value)},[Ue("canvas",{ref_key:"canvasEl",ref:g,class:"cathode-canvas",tabindex:"0",onWheel:Ys(B,["prevent"]),onMousemove:j,onMouseleave:Z,onMousedown:de,onClick:ne,onKeydown:Se,onTouchstartPassive:ke,onTouchmove:He,onTouchend:Ge,onTouchcancel:Ge},null,544),At(m)?(it(),yt("input",{key:0,ref_key:"filterGhostEl",ref:s,class:"cathode-filter-ghost","aria-label":"Filter column",value:At(v),autofocus:"",onInput:D,onKeydown:[G[0]||(G[0]=df((...Te)=>At(x)&&At(x)(...Te),["escape"])),G[1]||(G[1]=df(Te=>At(r).closeFilter(),["enter"]))]},null,40,Tw)):nn("",!0),n.pagination?(it(),yt("div",{key:1,class:"cathode-pagination",style:Hn(fe.value)},[Ue("button",{disabled:At(o)<=0,onClick:G[2]||(G[2]=Te=>At(p)())},"◀",8,Aw),Ue("span",null,cn((At(h)+1).toLocaleString())+"–"+cn(Math.min(At(l).length,At(f)+1).toLocaleString())+" / "+cn(At(l).length.toLocaleString()),1),Ue("button",{disabled:At(o)>=At(a),onClick:G[3]||(G[3]=Te=>At(d)())},"▶",8,Cw),Ue("span",{class:"cathode-page-info",style:Hn({color:b.value})},cn(At(l).length.toLocaleString())+" rows ",5),At(u)?(it(),yt("span",{key:0,class:"cathode-sel-readout",style:Hn({color:b.value})},cn(((ee=At(c)[At(u).col])==null?void 0:ee.colDef.headerName)??((ae=At(c)[At(u).col])==null?void 0:ae.colId))+" : "+cn(At(_)(At(c)[At(u).col],At(l)[At(u).row])),5)):nn("",!0)],4)):nn("",!0)],4)}}}),pi=(n,e)=>{const t=n.__vccOpts||n;for(const[i,s]of e)t[i]=s;return t},wd=pi(Pw,[["__scopeId","data-v-3f5baab2"]]),hl={none:{bg:"rgba(0,0,0,0)",text:"#f0f8ff",border:"#2a3a50",accent:"#60c0ff",rowAlt:"rgba(255,255,255,0.018)",levelInfo:"#e0eaf4",levelWarn:"#ffd890",levelError:"#ff9a9a",levelDebug:"#a0b8d0",levelSuccess:"#a0e8c0",timestamp:"#90b8d8"},paper:{bg:"rgba(0,0,0,0)",text:"#222222",border:"#dee2e6",accent:"#158cba",rowAlt:"rgba(0,0,0,0.020)",levelInfo:"#444444",levelWarn:"#a06000",levelError:"#c0392b",levelDebug:"#888888",levelSuccess:"#1a8038",timestamp:"#888888"},phosphor:{bg:"#060d06",text:"#80ff80",border:"#0a250a",accent:"#a0ffa0",rowAlt:"rgba(51,255,51,0.025)",levelInfo:"#80ff80",levelWarn:"#d0ff60",levelError:"#ff8080",levelDebug:"#5fcc5f",levelSuccess:"#80ffa0",timestamp:"#60dd60"},amber:{bg:"#0a0700",text:"#ffd060",border:"#2a1500",accent:"#ffe080",rowAlt:"rgba(255,176,0,0.025)",levelInfo:"#ffd060",levelWarn:"#ffe040",levelError:"#ff7030",levelDebug:"#cc9030",levelSuccess:"#ffe890",timestamp:"#ffe080"}};function Dw(n,e){switch(e){case"warn":return n.levelWarn;case"error":return n.levelError;case"debug":return n.levelDebug;case"success":return n.levelSuccess;case"info":default:return n.levelInfo}}const Lw=12,an=18,Oo=10,Qs=6,yh=`${Lw}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;function Iw(n,e,t){if(t<=0||!e)return[e];const i=[];for(const s of e.split(`
`)){if(!s){i.push("");continue}if(n.measureText(s).width<=t){i.push(s);continue}const r=s.split(/(\s+)/);let o="";for(const a of r){const l=o+a;if(n.measureText(l).width<=t)o=l;else if(o&&(i.push(o.replace(/\s+$/,"")),o=""),n.measureText(a).width>t){let c="";for(const u of a)n.measureText(c+u).width>t?(c&&i.push(c),c=u):c+=u;o=c}else o=a.replace(/^\s+/,"")}o&&i.push(o.replace(/\s+$/,""))}return i.length?i:[""]}function Ym(n){if(typeof n=="number"){const e=new Date(n),t=String(e.getHours()).padStart(2,"0"),i=String(e.getMinutes()).padStart(2,"0"),s=String(e.getSeconds()).padStart(2,"0");return`${t}:${i}:${s}`}return n}function Uw(n,e){return Math.ceil(n.measureText(e).width)+12}function Fw(n){const{entries:e,ctx:t,textMaxWidth:i,showTimestamps:s,wordWrap:r}=n,o=n.formatTs??Ym;t.font=yh;const a=[];for(let l=0;l<e.length;l++){const c=e[l],u=c.level??"info",h=s&&c.ts!=null?o(c.ts):"",f=r?Iw(t,c.text,i):c.text.split(`
`);for(let m=0;m<f.length;m++)a.push({entryIdx:l,text:f[m],level:u,timestamp:m===0?h:"",isFirstFrag:m===0,widthPx:t.measureText(f[m]).width})}return a}function Nw(n,e){const t=n.getContext("2d");if(!t)return;const i=e.dpr??1,s=n.width/i,r=n.height/i,o=hl[e.theme]??hl.none;t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,n.width,n.height),t.setTransform(i,0,0,i,0,0),t.fillStyle=o.bg,t.fillRect(0,0,s,r),t.save(),t.beginPath(),t.rect(0,0,s,r),t.clip(),t.font=yh,t.textBaseline="middle";const a=e.visualLines,l=Oo-e.scrollX,c=(e.showTimestamps?Oo+e.timestampWidth:Oo)-e.scrollX,u=Math.max(0,Math.floor((e.scrollY-Qs)/an)),h=Math.min(a.length,Math.ceil((e.scrollY+r-Qs)/an)+1);for(let f=u;f<h;f++){const m=a[f],v=Qs+f*an-e.scrollY+an/2;if(m.entryIdx%2===1&&m.isFirstFrag){t.fillStyle=o.rowAlt;let p=1;for(;f+p<h&&a[f+p].entryIdx===m.entryIdx;)p++;t.fillRect(0,v-an/2,s,an*p)}e.selectionStart>=0&&f>=e.selectionStart&&f<=e.selectionEnd&&(t.fillStyle=o.selection??"rgba(110, 231, 167, 0.16)",t.fillRect(0,v-an/2,s,an)),f===e.hoveredLine&&(t.fillStyle="rgba(255,255,255,0.045)",t.fillRect(0,v-an/2,s,an)),e.showTimestamps&&m.timestamp&&(t.fillStyle=o.timestamp,t.textAlign="left",e.glow&&(t.shadowBlur=6,t.shadowColor=o.timestamp),t.fillText(m.timestamp,l,v),t.shadowBlur=0);const _=Dw(o,m.level);t.fillStyle=_,t.textAlign="left",e.glow?(t.shadowColor=_,t.shadowBlur=14,t.fillText(m.text,c,v),t.shadowBlur=7,t.fillText(m.text,c,v),t.shadowBlur=3,t.fillText(m.text,c,v),t.shadowBlur=0):t.fillText(m.text,c,v)}t.restore()}function Ed(n,e,t){if(n<0)return-1;const i=Math.floor((n+e-Qs)/an);return i<0||i>=t?-1:i}function Ow(n){return Qs*2+n*an}function $m(n){const e=yl();return e.run(()=>{const t=()=>{var Se;return((Se=n.showTimestamps)==null?void 0:Se.call(n))??!0},i=()=>{var Se;return((Se=n.wordWrap)==null?void 0:Se.call(n))??!0},s=Ee(0),r=Ee(0),o=Ee(0),a=Ee(0),l=Ee(-1),c=Ee(!0),u=Ee(-1),h=Ee(-1),f=document.createElement("canvas"),m=at(()=>{var O;const Se=n.entries()??[],D=((O=n.maxLines)==null?void 0:O.call(n))??0;return D>0&&Se.length>D?Se.slice(Se.length-D):Se}),v=at(()=>{var O;if(!t())return"";const Se=((O=n.formatTs)==null?void 0:O.call(n))??Ym;let D="00:00:00";for(const R of m.value){if(R.ts==null)continue;const ge=Se(R.ts);ge.length>D.length&&(D=ge)}return D}),_=Ee(0),p=Ee([]);function d(){var O;const Se=f.getContext("2d");if(!Se)return;Se.font=yh;const D=t()?Uw(Se,v.value):0;_.value=D,p.value=Fw({entries:m.value,ctx:Se,textMaxWidth:Math.max(1,s.value-Oo*2-D),showTimestamps:t(),formatTs:(O=n.formatTs)==null?void 0:O.call(n),wordWrap:i()})}const x=at(()=>Ow(p.value.length)),S=at(()=>Math.max(0,x.value-r.value)),g=at(()=>{let Se=0;for(const D of p.value)D.widthPx>Se&&(Se=D.widthPx);return Oo*2+_.value+Se}),A=at(()=>Math.max(0,g.value-s.value));Qe(S,()=>{c.value?o.value=S.value:o.value=Math.min(o.value,S.value)}),Qe(A,()=>{a.value=Math.min(a.value,A.value)}),Qe([m,s,t,i,v],()=>{d(),Mn(()=>n.host.redraw())},{deep:!1}),Qe(o,()=>n.host.redraw()),Qe(a,()=>n.host.redraw()),Qe(l,()=>n.host.redraw()),Qe([u,h],()=>n.host.redraw());function T(Se,D){s.value=Se,r.value=D,d(),c.value&&(o.value=Math.max(0,x.value-r.value))}function E(Se){o.value=Math.max(0,Math.min(S.value,Se)),c.value=o.value>=S.value-4}function P(Se){a.value=Math.max(0,Math.min(A.value,Se))}function y(Se,D,O){O?P(a.value+D):Math.abs(Se)>Math.abs(D)?P(a.value+Se):E(o.value+D)}function M(){c.value=!0,o.value=S.value}function I(Se){E(Qs+Se*an)}let U=!1,z=!1,Y=0,$=0,q=0,Q=0;function V(Se,D){U=!0,z=!1,Y=Se,$=D,q=a.value,Q=o.value}function ie(Se,D){if(!U)return!1;const O=Y-Se,R=$-D;return(Math.abs(O)>4||Math.abs(R)>4)&&(z=!0),P(q+O),E(Q+R),!0}function B(){U&&(U=!1,z&&(z=!1))}const j=()=>U;function Z(Se){l.value=Se<0?-1:Ed(Se,o.value,p.value.length)}function de(){l.value=-1}function ne(Se,D){if(z){z=!1;return}const O=Se<0?-1:Ed(Se,o.value,p.value.length);if(O<0){u.value=-1,h.value=-1;return}D&&u.value>=0||(u.value=O),h.value=O}function pe(Se,D){const O=p.value.length;if(O===0)return;const R=h.value<0?0:h.value,ge=Math.max(0,Math.min(O-1,R+Se));h.value=ge,(!D||u.value<0)&&(u.value=ge),l.value=ge;const re=Qs+ge*an,se=re+an;re<o.value?E(re):se>o.value+r.value&&E(se-r.value)}function be(){const Se=Math.min(u.value,h.value),D=Math.max(u.value,h.value);if(Se<0)return"";const O=p.value,R=new Set,ge=[];for(let re=Se;re<=D&&re<O.length;re++){const se=O[re];if(R.has(se.entryIdx))continue;R.add(se.entryIdx);let ue="";for(let xe=0;xe<O.length;xe++)O[xe].entryIdx===se.entryIdx&&(ue+=(ue&&!O[xe].isFirstFrag?" ":"")+O[xe].text);ge.push(se.timestamp?`${se.timestamp}  ${ue}`:ue)}return ge.join(`
`)}async function ye(){const Se=be();if(Se)try{await navigator.clipboard.writeText(Se)}catch{const D=document.createElement("textarea");D.value=Se,D.style.position="fixed",D.style.opacity="0",document.body.appendChild(D),D.select();try{document.execCommand("copy")}catch{}document.body.removeChild(D)}}function ke(Se){if((Se.metaKey||Se.ctrlKey)&&(Se.key==="c"||Se.key==="C")){u.value>=0&&(Se.preventDefault(),ye());return}if((Se.metaKey||Se.ctrlKey)&&(Se.key==="a"||Se.key==="A")){Se.preventDefault(),u.value=0,h.value=p.value.length-1;return}switch(Se.key){case"ArrowDown":Se.preventDefault(),pe(1,Se.shiftKey);break;case"ArrowUp":Se.preventDefault(),pe(-1,Se.shiftKey);break;case"ArrowRight":Se.preventDefault(),P(a.value+an*2);break;case"ArrowLeft":Se.preventDefault(),P(a.value-an*2);break;case"PageDown":Se.preventDefault(),E(o.value+r.value);break;case"PageUp":Se.preventDefault(),E(o.value-r.value);break;case"Home":Se.preventDefault(),E(0),P(0);break;case"End":Se.preventDefault(),E(S.value);break;case"Escape":u.value=-1,h.value=-1;break}}function He(Se,{dpr:D,glow:O}){Nw(Se,{visualLines:p.value,scrollY:o.value,scrollX:a.value,theme:n.theme(),glow:O,showTimestamps:t(),timestampWidth:_.value,hoveredLine:l.value,selectionStart:Math.min(u.value,h.value),selectionEnd:Math.max(u.value,h.value),dpr:D})}function Ge(){e.stop()}return{canvasW:s,canvasH:r,scrollY:o,scrollX:a,hoveredLine:l,stuckToBottom:c,selectionAnchor:u,selectionActive:h,visualLines:p,tsWidth:_,contentH:x,maxScrollY:S,maxScrollX:A,setViewport:T,setScroll:E,setScrollX:P,wheel:y,scrollToBottom:M,scrollToLine:I,panStart:V,panMove:ie,panEnd:B,panning:j,hover:Z,leave:de,click:ne,keyDown:ke,moveSelection:pe,selectionAsText:be,copySelection:ye,paint:He,dispose:Ge}})}const Bw=di({__name:"CathodeLog",props:{entries:{},theme:{default:"none"},curvature:{default:25},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},showTimestamps:{type:Boolean,default:!0},formatTs:{},wordWrap:{type:Boolean,default:!0},autoscroll:{type:Boolean,default:!0},maxLines:{default:0},magnify:{type:Boolean,default:!1}},setup(n,{expose:e}){const t=n,i=Ee(null),s=Ee(null),r={...sn},o=$m({entries:()=>t.entries,theme:()=>t.theme,showTimestamps:()=>t.showTimestamps,formatTs:()=>t.formatTs,wordWrap:()=>t.wordWrap,maxLines:()=>t.maxLines,host:{redraw:()=>p()}});let a=null,l=!1;function c(){if(a){try{a.forceContextLoss()}catch{}try{a.dispose()}catch{}a=null}}let u,h,f=1;const m=new is({paint:(Z,{dpr:de,glow:ne})=>o.paint(Z,{dpr:de,glow:ne})});function v(){if(!(!s.value||!i.value)){try{a=new rr({canvas:s.value,antialias:!1,alpha:!0})}catch{l=!0}if(!l&&!a.getContext()&&(a.dispose(),a=null,l=!0),l){_();return}a.setPixelRatio(1),a.setClearColor(0,0),u=new or,h=new Rs(-1,1,1,-1,0,1),u.add(new Ot(new un(2,2),m.material)),_()}}function _(){if(!i.value||!a&&!l)return;const Z=i.value.clientWidth,de=i.value.clientHeight;!Z||!de||m.resize(Z,de)&&(m.setScreenSize(Z,de),f=m.dpr,o.setViewport(Z,de),a?(a.setPixelRatio(f),a.setSize(Z,de)):s.value&&(s.value.width=Math.round(Z*f),s.value.height=Math.round(de*f),s.value.style.width=Z+"px",s.value.style.height=de+"px"),p())}function p(){if(!m.canvas.width)return;if(l){if(!s.value)return;m.paintOnly(!1);const de=s.value.getContext("2d");de&&de.drawImage(m.canvas,0,0,m.canvas.width,m.canvas.height,0,0,s.value.width,s.value.height);return}if(!a)return;const Z=t.theme==="paper";m.setLook({curvature:t.curvature,scanlines:t.scanlines&&!Z,vignette:!Z,magnify:t.magnify}),m.setLens(t.magnify?r:null),m.syncUniforms(),m.paint(t.glow),a.render(u,h)}Qe(()=>t.theme,()=>p()),Qe(()=>t.curvature,()=>p()),Qe(()=>t.scanlines,()=>p()),Qe(()=>t.glow,()=>p()),Qe(()=>t.magnify,Z=>{Z||(r.x=sn.x,r.y=sn.y),p()});function d(Z){if(!s.value)return[-1,-1];const de=s.value.getBoundingClientRect();return[Z.clientX-de.left,Z.clientY-de.top]}function x(Z){o.wheel(Z.deltaX,Z.deltaY,Z.shiftKey)}function S(Z){o.panStart(Z.clientX,Z.clientY),i.value&&i.value.focus()}function g(Z){o.panMove(Z.clientX,Z.clientY)}function A(){o.panEnd()}function T(Z){if(Z.touches.length!==1)return;const de=Z.touches[0];o.panStart(de.clientX,de.clientY),i.value&&i.value.focus()}function E(Z){if(!o.panning()||Z.touches.length!==1)return;Z.preventDefault();const de=Z.touches[0];o.panMove(de.clientX,de.clientY)}function P(){o.panEnd()}function y(Z){const[,de]=d(Z);o.click(de,Z.shiftKey)}function M(Z){o.keyDown(Z)}function I(Z){if(t.magnify&&s.value){const ne=ea(Z,s.value);r.x=ne.x,r.y=ne.y,p()}const[,de]=d(Z);o.hover(de)}function U(){o.leave(),r.x=sn.x,r.y=sn.y,p()}e({scrollToBottom(){o.scrollToBottom()},scrollToLine(Z){o.scrollToLine(Z)}});let z=null,Y=null,$=0;const q=Xi("cathodeResetTick",Ee(0));Qe(q,()=>Q());function Q(){cancelAnimationFrame($),$=requestAnimationFrame(_)}function V(Z){Z.preventDefault()}function ie(){a==null||a.dispose(),a=null,l=!1,v()}Nn(()=>{document.addEventListener("mousemove",g),document.addEventListener("mouseup",A),Mn(()=>{var Z;v(),s.value&&(s.value.addEventListener("webglcontextlost",V),s.value.addEventListener("webglcontextrestored",ie)),i.value&&(z=new ResizeObserver(()=>_()),z.observe(i.value),Y=new IntersectionObserver(de=>{de.some(ne=>ne.isIntersecting)&&Q()}),Y.observe(i.value)),window.addEventListener("resize",Q),(Z=window.visualViewport)==null||Z.addEventListener("resize",Q),o.scrollY.value=o.maxScrollY.value})}),Jn(()=>{var Z,de,ne;document.removeEventListener("mousemove",g),document.removeEventListener("mouseup",A),(Z=s.value)==null||Z.removeEventListener("webglcontextlost",V),(de=s.value)==null||de.removeEventListener("webglcontextrestored",ie),z==null||z.disconnect(),Y==null||Y.disconnect(),window.removeEventListener("resize",Q),(ne=window.visualViewport)==null||ne.removeEventListener("resize",Q),cancelAnimationFrame($),c(),o.dispose(),m.dispose()});const B=at(()=>hl[t.theme]??hl.none),j=at(()=>({background:B.value.bg}));return(Z,de)=>(it(),yt("div",{ref_key:"wrapEl",ref:i,class:"cathode-log-wrap",style:Hn(j.value),tabindex:"0",onKeydown:M},[Ue("canvas",{ref_key:"canvasEl",ref:s,class:"cathode-log-canvas",onWheel:Ys(x,["prevent"]),onMousemove:I,onMouseleave:U,onMousedown:S,onClick:y,onTouchstartPassive:T,onTouchmove:E,onTouchend:P,onTouchcancel:P},null,544)],36))}}),ku=pi(Bw,[["__scopeId","data-v-328a73e4"]]),to={none:{bg:"rgba(0,0,0,0)",candleBull:"#26a69a",candleBear:"#ef5350",wickBull:"#26a69a",wickBear:"#ef5350",volumeBull:"rgba(38,166,154,0.45)",volumeBear:"rgba(239,83,80,0.45)",gridline:"rgba(255,255,255,0.06)",text:"#c0d0e0",accent:"#40a0f0",markerEntry:"#00cc55",markerExit:"#e74c3c",panelBg:"rgba(13,21,32,0.55)",panelBgSolid:"rgba(13,21,32,0.92)"},paper:{bg:"rgba(0,0,0,0)",candleBull:"#1a8038",candleBear:"#c0392b",wickBull:"#1a8038",wickBear:"#c0392b",volumeBull:"rgba(26,128,56,0.30)",volumeBear:"rgba(192,57,43,0.30)",gridline:"rgba(0,0,0,0.06)",text:"#222222",accent:"#158cba",markerEntry:"#1a9e3f",markerExit:"#d93025",panelBg:"rgba(255,255,255,0.78)",panelBgSolid:"rgba(255,255,255,0.96)"},phosphor:{bg:"#060d06",candleBull:"#33ff33",candleBear:"#ff5050",wickBull:"#33ff33",wickBear:"#ff5050",volumeBull:"rgba(51,255,51,0.35)",volumeBear:"rgba(255,80,80,0.35)",gridline:"rgba(51,255,51,0.10)",text:"#33ff33",accent:"#80ff80",markerEntry:"#80ff80",markerExit:"#ff8080",panelBg:"rgba(6,13,6,0.85)",panelBgSolid:"rgba(6,13,6,0.96)"},amber:{bg:"#0a0700",candleBull:"#ffd060",candleBear:"#ff5000",wickBull:"#ffd060",wickBear:"#ff5000",volumeBull:"rgba(255,208,96,0.35)",volumeBear:"rgba(255,80,0,0.35)",gridline:"rgba(255,176,0,0.10)",text:"#ffb000",accent:"#ffd060",markerEntry:"#ffe080",markerExit:"#ff7030",panelBg:"rgba(10,7,0,0.85)",panelBgSolid:"rgba(10,7,0,0.96)"}},qm=.18,So=8,Mh=22,kw=4,fi=8,ws=56,bh=42,ts="10px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",zw="9px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",Ec=4,Hw=1,Vw=1;function Gw(n,e,t,i=0,s=!1){const r=s?bh:ws,o=Math.max(0,e-fi-r),a=Math.max(1,Math.floor(o/t)),l=Math.min(a,n);return{firstIdx:Math.max(0,n-l-Math.floor(i/t)),count:l,slotW:t}}function Ww(n,e,t){if(!n.length||t<=0)return{min:0,max:1,maxVol:1};let i=1/0,s=-1/0,r=0;const o=Math.min(n.length,e+t);for(let l=e;l<o;l++){const c=n[l];c&&(c.low<i&&(i=c.low),c.high>s&&(s=c.high),c.volume>r&&(r=c.volume))}if(!isFinite(i)||!isFinite(s)||i===s){const l=isFinite(i)?i:0;return{min:l-1,max:l+1,maxVol:Math.max(1,r)}}const a=(s-i)*.04;return{min:i-a,max:s+a,maxVol:Math.max(1,r)}}function Xw(n,e,t=!1){const i=t?kw:Mh,s=Math.max(1,n-So-i-Ec),r=Math.max(0,Math.round(s*e)),o=s-r;return{priceY0:So,priceY1:So+o,volumeY0:So+o+Ec,volumeY1:So+o+Ec+r}}function oi(n,e,t,i){const s=e.max-e.min;return s<=0?(t+i)/2:t+(1-(n-e.min)/s)*(i-t)}function Ts(n,e,t){return fi+(n-e+.5)*t}function ys(n){const e=Math.abs(n),t=e>=1e4?{minimumFractionDigits:0,maximumFractionDigits:0}:e>=100?{minimumFractionDigits:1,maximumFractionDigits:1}:e>=1?{minimumFractionDigits:2,maximumFractionDigits:2}:e>=.01?{minimumFractionDigits:4,maximumFractionDigits:4}:{minimumFractionDigits:6,maximumFractionDigits:6};return n.toLocaleString("en-US",t)}function Sh(n){const e=new Date(n),t=String(e.getMonth()+1).padStart(2,"0"),i=String(e.getDate()).padStart(2,"0"),s=String(e.getHours()).padStart(2,"0"),r=String(e.getMinutes()).padStart(2,"0");return`${t}-${i} ${s}:${r}`}function Yw(n,e){if(n<=0||!isFinite(n))return 1;const t=n/Math.max(1,e),i=Math.pow(10,Math.floor(Math.log10(t))),s=t/i;let r;return s<1.5?r=1:s<3?r=2:s<7?r=5:r=10,r*i}function jm(n,e){var v,_,p,d,x;const t=n.getContext("2d");if(!t)return;const i=e.dpr&&e.dpr>0?e.dpr:1;t.setTransform(i,0,0,i,0,0);const s=n.width/i,r=n.height/i,o=to[e.theme]??to.none,a=e.colors?{...o,...e.colors}:o,l=!!e.compact;if(t.clearRect(0,0,s,r),t.fillStyle=a.bg,t.fillRect(0,0,s,r),!e.candles.length)return;t.save(),t.beginPath(),t.rect(0,0,s,r),t.clip();const c=Gw(e.candles.length,s,e.slotW,e.scrollX,l),u=Ww(e.candles,c.firstIdx,c.count),h=Xw(r,e.showVolume?e.volumeFraction:0,l),f=Math.max(Hw,Math.floor(e.slotW*.7)),m=Math.min(e.candles.length,c.firstIdx+c.count);for(let S=c.firstIdx;S<m;S++){const g=e.candles[S];if(!g)continue;const A=Ts(S,c.firstIdx,e.slotW),T=oi(g.open,u,h.priceY0,h.priceY1),E=oi(g.close,u,h.priceY0,h.priceY1),P=oi(g.high,u,h.priceY0,h.priceY1),y=oi(g.low,u,h.priceY0,h.priceY1),M=g.close>=g.open,I=M?a.wickBull:a.wickBear,U=M?a.candleBull:a.candleBear;e.glow&&(t.shadowBlur=10,t.shadowColor=U),t.strokeStyle=I,t.lineWidth=Vw,t.beginPath(),t.moveTo(Math.round(A)+.5,P),t.lineTo(Math.round(A)+.5,y),t.stroke(),t.fillStyle=U;const z=Math.min(T,E),Y=Math.max(1,Math.abs(E-T)),$=Math.round(A-f/2),q=Math.round(z),Q=Math.round(Y);if(t.fillRect($,q,f,Q),e.glow&&(t.shadowBlur=4,t.fillRect($,q,f,Q)),t.shadowBlur=0,e.showVolume&&u.maxVol>0){const V=Math.round(g.volume/u.maxVol*(h.volumeY1-h.volumeY0));V>0&&(t.fillStyle=M?a.volumeBull:a.volumeBear,t.fillRect(Math.round(A-f/2),h.volumeY1-V,f,V))}}if((v=e.overlays)!=null&&v.length){const S={above:0,below:0},g=e.overlays.filter(T=>T.kind!=="hline"&&!!T.label).length,A=g?14+14*g+12:8;for(const T of e.overlays)T.kind==="hline"?qw(t,T,s,u,h,a,l,S,A):$w(t,T,c,u,h,e.slotW)}(_=e.markers)!=null&&_.length&&nE(t,a,e.markers,e.candles,c,u,h,e.slotW),iE(t,a,u,h,s,l),l||(sE(t,a,e.candles,c,e.slotW,r),eE(t,a,e.candles,s,r)),(p=e.overlays)!=null&&p.length&&Kw(t,a,e.overlays,h),e.hover&&(rE(t,a,e.candles,c,u,h,e.slotW,e.hover,s),Zw(t,a,e.candles,c,e.slotW,e.hover,h,((d=e.overlays)==null?void 0:d.length)??0),(x=e.markers)!=null&&x.length&&Qw(t,a,e.markers,e.candles,c,u,h,e.slotW,e.hover,s)),t.restore()}function $w(n,e,t,i,s,r){var a;const o=t.firstIdx+t.count;if(n.save(),n.beginPath(),n.rect(fi,s.priceY0,999999,s.priceY1-s.priceY0),n.clip(),e.kind==="line")Da(n,e.data,t.firstIdx,o,r,i,s,e.color,e.lineWidth??1,e.dashed===!0);else if(e.kind==="band"){const l=Km(e.color,e.fillAlpha??.08);jw(n,e.upper,e.lower,t.firstIdx,o,r,i,s,l),Da(n,e.upper,t.firstIdx,o,r,i,s,e.color,1,!1),Da(n,e.lower,t.firstIdx,o,r,i,s,e.color,1,!1),(a=e.middle)!=null&&a.length&&Da(n,e.middle,t.firstIdx,o,r,i,s,e.color,1,e.middleDashed!==!1)}n.restore()}function qw(n,e,t,i,s,r,o,a={above:0,below:0},l=8){const c=oi(e.price,i,s.priceY0,s.priceY1),u=c<s.priceY0-.5,h=c>s.priceY1+.5,f=u||h,m=f?u?a.above++:a.below++:0,v=f?u?s.priceY0+l+m*20:s.priceY1-8-m*20:c,_=o?bh:ws,p=Math.round(v)+.5;n.save(),f||(n.strokeStyle=e.color,n.lineWidth=e.lineWidth??1,n.setLineDash(e.dashed===!1?[]:[4,3]),n.beginPath(),n.moveTo(fi,p),n.lineTo(t-_,p),n.stroke(),n.setLineDash([]));let d=e.label??ys(e.price);if(f&&d!==""&&(d=(u?"↑ ":"↓ ")+d),d!==""){n.font=ts,n.textBaseline="middle",n.textAlign="left";const x=n.measureText(d).width,S=4,g=2,A=fi+2;n.fillStyle=e.color,f&&(n.globalAlpha=.85),n.fillRect(A,v-7-g,x+S*2,14+g*2),n.globalAlpha=1,n.fillStyle=r.bg&&!r.bg.startsWith("rgba(0,0,0,0)")?r.bg:"#0d1520",n.fillText(d,A+S,v)}n.restore()}function Da(n,e,t,i,s,r,o,a,l,c){if(!e||!e.length)return;n.strokeStyle=a,n.lineWidth=l,n.setLineDash(c?[4,3]:[]),n.beginPath();let u=!1;for(let h=t;h<i;h++){const f=e[h];if(typeof f!="number"||!isFinite(f)){u&&(n.stroke(),n.beginPath(),u=!1);continue}const m=Ts(h,t,s),v=oi(f,r,o.priceY0,o.priceY1);u?n.lineTo(m,v):(n.moveTo(m,v),u=!0)}u&&n.stroke(),n.setLineDash([])}function jw(n,e,t,i,s,r,o,a,l){if(!(e!=null&&e.length)||!(t!=null&&t.length))return;n.fillStyle=l;let c=!1,u=-1;for(let h=i;h<=s;h++){const f=e[h],m=t[h],v=h<s&&typeof f=="number"&&typeof m=="number"&&isFinite(f)&&isFinite(m);if(v&&!c&&(u=h,c=!0),!v&&c||h===s&&c){const _=v?h+1:h;n.beginPath();for(let p=u;p<_;p++){const d=Ts(p,i,r),x=oi(e[p],o,a.priceY0,a.priceY1);p===u?n.moveTo(d,x):n.lineTo(d,x)}for(let p=_-1;p>=u;p--){const d=Ts(p,i,r),x=oi(t[p],o,a.priceY0,a.priceY1);n.lineTo(d,x)}n.closePath(),n.fill(),c=!1}}}function Km(n,e){const t=Math.max(0,Math.min(1,e));if(n.startsWith("#")&&n.length===7){const i=parseInt(n.slice(1,3),16),s=parseInt(n.slice(3,5),16),r=parseInt(n.slice(5,7),16);return`rgba(${i},${s},${r},${t})`}return n.startsWith("rgba")?n.replace(/[\d.]+\)$/,`${t})`):n.startsWith("rgb(")?n.replace(/^rgb\(/,"rgba(").replace(/\)$/,`,${t})`):n}function Kw(n,e,t,i){const s=t.filter(_=>_.kind!=="hline"&&!!_.label);if(!s.length)return;n.save(),n.font=ts;const r=8,o=5,a=12,l=6,c=14;let u=0;for(const _ of s){const p=n.measureText(_.label).width;p>u&&(u=p)}const h=r*2+a+l+u,f=o*2+c*s.length,m=fi+4,v=i.priceY0+4;n.fillStyle=e.panelBg,n.fillRect(m,v,h,f),n.textBaseline="middle",n.textAlign="left";for(let _=0;_<s.length;_++){const p=s[_],d=v+o+c*(_+.5),x=m+r;p.kind==="line"?(n.strokeStyle=p.color,n.lineWidth=p.lineWidth??1,n.setLineDash(p.dashed?[3,3]:[]),n.beginPath(),n.moveTo(x,d),n.lineTo(x+a,d),n.stroke(),n.setLineDash([])):p.kind==="band"&&(n.fillStyle=Km(p.color,p.fillAlpha??.2),n.fillRect(x,d-4,a,8),n.strokeStyle=p.color,n.lineWidth=1,n.strokeRect(x+.5,d-4+.5,a-1,7)),n.fillStyle=e.text,n.fillText(p.label,x+a+l,d)}n.restore()}function Zw(n,e,t,i,s,r,o,a){const l=Math.floor((r.x-fi)/s),c=i.firstIdx+l;if(c<0||c>=t.length)return;const u=t[c];if(!u)return;const h=u.close-u.open,f=u.open!==0?h/u.open*100:0,m=h>=0?"+":"",v=[["O",ys(u.open),void 0],["H",ys(u.high),void 0],["L",ys(u.low),void 0],["C",ys(u.close),void 0],["V",Jw(u.volume),void 0],["",`${m}${f.toFixed(2)}%`,h>=0?e.candleBull:e.candleBear]];n.save(),n.font=ts,n.textBaseline="middle",n.textAlign="left";const _=8,p=4,d=14;let x=_;for(const[T,E]of v){const P=T?`${T} ${E}`:E,y=n.measureText(P).width+12;x+=y}x+=_-12;const S=o.priceY0+4+(a>0?p*2+14*a+4:0),g=fi+4;n.fillStyle=e.panelBg,n.fillRect(g,S,x,d+p*2);let A=g+_;for(let T=0;T<v.length;T++){const[E,P,y]=v[T];n.fillStyle=e.text,E&&(n.globalAlpha=.6,n.fillText(E+" ",A,S+p+d/2),n.globalAlpha=1,A+=n.measureText(E+" ").width),y&&(n.fillStyle=y),n.fillText(P,A,S+p+d/2),A+=n.measureText(P).width+12}n.restore()}function Jw(n){return!isFinite(n)||n<=0?"0":n>=1e9?(n/1e9).toFixed(2)+"B":n>=1e6?(n/1e6).toFixed(2)+"M":n>=1e3?(n/1e3).toFixed(1)+"K":Math.round(n).toString()}function Qw(n,e,t,i,s,r,o,a,l,c){if(!i.length)return;const u=i.length>1?i[1].start-i[0].start:6e4,h=Math.max(1,u*.5),f=Math.min(i.length,s.firstIdx+s.count),m=9;let v=null;for(const P of t){let y=0,M=i.length-1,I=-1;for(;y<=M;){const Y=y+M>>1,$=i[Y].start-P.timestamp;if(Math.abs($)<=h){I=Y;break}$<0?y=Y+1:M=Y-1}if(I<0||I<s.firstIdx||I>=f)continue;const U=Ts(I,s.firstIdx,a),z=oi(P.price,r,o.priceY0,o.priceY1);if(Math.abs(l.x-U)<=m&&Math.abs(l.y-z)<=m){v={m:P,x:U,y:z};break}}if(!v)return;const _=Sh(v.m.timestamp),p=[`${v.m.kind==="entry"?"▲ ENTRY":"▼ EXIT"}`,`${_}`,`@ ${ys(v.m.price)}`];v.m.label&&p.push(v.m.label),n.save(),n.font=ts,n.textBaseline="top",n.textAlign="left";const d=6,x=14;let S=0;for(const P of p){const y=n.measureText(P).width;y>S&&(S=y)}const g=S+d*2,A=p.length*x+d*2;let T=v.x+12;T+g>c-ws&&(T=v.x-12-g);let E=v.y-A/2;E<o.priceY0&&(E=o.priceY0),E+A>o.priceY1&&(E=o.priceY1-A),n.fillStyle=e.panelBgSolid,n.strokeStyle=v.m.kind==="entry"?e.markerEntry:e.markerExit,n.lineWidth=1,n.fillRect(T,E,g,A),n.strokeRect(T+.5,E+.5,g-1,A-1);for(let P=0;P<p.length;P++){const y=p[P];n.fillStyle=P===0?v.m.kind==="entry"?e.markerEntry:e.markerExit:e.text,n.fillText(y,T+d,E+d+P*x)}n.restore()}function eE(n,e,t,i,s){if(t.length<2)return;const r=t[1].start-t[0].start,o=tE(r);if(!o)return;n.save(),n.font=ts,n.textBaseline="top",n.textAlign="right";const a=6,l=3,c=n.measureText(o).width,u=i-ws-a,h=s-Mh+4;n.fillStyle=e.accent,n.fillRect(u-c-a,h-l,c+a*2,14+l*2),n.fillStyle=e.bg.startsWith("rgba(0,0,0,0)")?"#0d1520":e.bg,n.fillText(o,u,h),n.restore()}function tE(n){if(n<=0||!isFinite(n))return"";const e=1e3,t=60*e,i=60*t,s=24*i,r=7*s;return n>=r&&n%r===0?n/r+"W":n>=s&&n%s===0?n/s+"D":n>=i&&n%i===0?n/i+"h":n>=t&&n%t===0?n/t+"m":n>=e&&n%e===0?n/e+"s":Math.round(n/t)+"m"}function nE(n,e,t,i,s,r,o,a){if(!i.length)return;const l=i.length>1?i[1].start-i[0].start:6e4,c=Math.max(1,l*.5),u=Math.min(i.length,s.firstIdx+s.count),h=m=>{let v=0,_=i.length-1;for(;v<=_;){const p=v+_>>1,d=i[p].start-m;if(Math.abs(d)<=c)return p;d<0?v=p+1:_=p-1}return-1},f=7;for(const m of t){const v=h(m.timestamp);if(v<0||v<s.firstIdx||v>=u)continue;const _=Ts(v,s.firstIdx,a),p=oi(m.price,r,o.priceY0,o.priceY1);if(p<o.priceY0||p>o.priceY1)continue;const d=m.color??(m.kind==="entry"?e.markerEntry:e.markerExit);n.fillStyle=d,n.strokeStyle=e.panelBgSolid,n.lineWidth=1,n.beginPath(),m.kind==="entry"?(n.moveTo(_,p-f),n.lineTo(_-f,p+f-1),n.lineTo(_+f,p+f-1)):(n.moveTo(_,p+f),n.lineTo(_-f,p-f+1),n.lineTo(_+f,p-f+1)),n.closePath(),n.fill(),n.stroke()}}function iE(n,e,t,i,s,r=!1){const o=t.max-t.min;if(o<=0)return;const a=i.priceY1-i.priceY0,l=r?Math.max(2,Math.min(4,Math.round(a/36))):6,c=Yw(o,l),u=Math.ceil(t.min/c)*c,h=r?bh:ws;n.font=r?zw:ts,n.fillStyle=e.text,n.strokeStyle=e.gridline,n.textBaseline="middle",n.textAlign="left",n.lineWidth=1,n.globalAlpha=.7;for(let f=u;f<=t.max;f+=c){const m=oi(f,t,i.priceY0,i.priceY1);m<i.priceY0||m>i.priceY1||(n.beginPath(),n.moveTo(fi,Math.round(m)+.5),n.lineTo(s-h,Math.round(m)+.5),n.stroke(),n.fillText(ys(f),s-h+3,m))}n.globalAlpha=1}function sE(n,e,t,i,s,r){if(i.count<=0||!t.length)return;const a=Math.max(1,Math.floor(i.count/6));n.font=ts,n.fillStyle=e.text,n.textBaseline="top",n.textAlign="center",n.globalAlpha=.7;const l=Math.min(t.length,i.firstIdx+i.count);for(let c=i.firstIdx;c<l;c+=a){const u=t[c];if(!u)continue;const h=Ts(c,i.firstIdx,s);n.fillText(Sh(u.start),h,r-Mh+4)}n.globalAlpha=1}function rE(n,e,t,i,s,r,o,a,l){const c=Math.floor((a.x-fi)/o),u=Math.max(0,Math.min(t.length-1,i.firstIdx+c)),h=t[u];if(!h)return;const f=Ts(u,i.firstIdx,o);n.save(),n.strokeStyle=e.accent,n.lineWidth=1,n.setLineDash([3,3]),n.globalAlpha=.6,n.beginPath(),n.moveTo(Math.round(f)+.5,r.priceY0),n.lineTo(Math.round(f)+.5,r.volumeY1||r.priceY1),n.stroke();const m=Math.max(r.priceY0,Math.min(r.priceY1,a.y));n.beginPath(),n.moveTo(fi,Math.round(m)+.5),n.lineTo(l-ws,Math.round(m)+.5),n.stroke(),n.setLineDash([]),n.globalAlpha=1;const v=s.max-s.min;if(v>0){const d=s.max-(m-r.priceY0)/(r.priceY1-r.priceY0)*v,x=ys(d);n.font=ts,n.textBaseline="middle",n.textAlign="left";const S=n.measureText(x).width,g=4,A=2;n.fillStyle=e.accent,n.fillRect(l-ws+2,m-7-A,S+g*2,14+A*2),n.fillStyle=e.bg.startsWith("rgba(0,0,0,0)")?"#0d1520":e.bg,n.fillText(x,l-ws+2+g,m)}n.font=ts,n.textBaseline="top",n.textAlign="center";const _=Sh(h.start),p=n.measureText(_).width;n.fillStyle=e.accent,n.fillRect(f-p/2-4,r.volumeY1+2,p+8,14),n.fillStyle=e.bg.startsWith("rgba(0,0,0,0)")?"#0d1520":e.bg,n.fillText(_,f,r.volumeY1+4),n.restore()}const Tc=.25,Ac=6,Td=8;function Zm(n){const e=yl();return e.run(()=>{const t=Ee(0),i=Ee(0),s=Ee(0),r=Ee(1),o=Ee(null),a=at(()=>Math.max(1,n.slotW()*r.value));Qe([n.theme,n.slotW,n.showVolume,n.volumeFraction,()=>{var P;return(P=n.compact)==null?void 0:P.call(n)},()=>n.candles(),()=>{var P;return(P=n.overlays)==null?void 0:P.call(n)},()=>{var P;return(P=n.markers)==null?void 0:P.call(n)}],()=>n.host.redraw(),{deep:!1}),Qe(()=>{var P;return(P=n.colors)==null?void 0:P.call(n)},()=>n.host.redraw(),{deep:!0}),Qe(s,()=>n.host.redraw()),Qe(r,()=>n.host.redraw()),Qe(o,()=>n.host.redraw()),Qe(a,()=>n.host.redraw());function l(P,y){t.value=P,i.value=y}function c(P){var z;const y=a.value;if(y<=0)return 0;const M=((z=n.candles())==null?void 0:z.length)??0,I=Math.max(1,Math.floor((t.value||1)/y)),U=Math.max(0,M-I);return Math.max(0,Math.min(P,U*y))}function u(P,y,M,I){if(P!==0||M&&y!==0){const $=P!==0?P:y;s.value=c(s.value+$);return}if(y===0)return;const U=n.candles(),z=a.value,Y=Math.exp(-y*.0015);if(I>=0&&z>0&&(U!=null&&U.length)){const $=Math.max(1,Math.floor((t.value||1)/z)),Q=Math.max(0,U.length-$-Math.floor(s.value/z))+(I-Td)/z,V=Math.max(Tc,Math.min(Ac,r.value*Y));r.value=V;const ie=n.slotW()*V,B=Math.max(1,Math.floor((t.value||1)/ie)),j=Q-(I-Td)/ie,Z=Math.max(0,U.length-B-j);s.value=c(Z*ie)}else r.value=Math.max(Tc,Math.min(Ac,r.value*Y))}let h=!1,f=0,m=0;function v(P){h=!0,f=P,m=s.value,o.value=null}function _(P){return h?(s.value=c(m+(P-f)),!0):!1}function p(){h=!1}const d=()=>h;function x(P,y){h||(o.value=P<0||y<0?null:{x:P,y})}function S(){o.value=null}function g(P){r.value=Math.max(Tc,Math.min(Ac,r.value*Math.exp(P*.18))),s.value=c(s.value)}function A(P){const y=a.value,M=P.shiftKey?20:3;switch(P.key){case"ArrowLeft":P.preventDefault(),s.value=c(s.value+y*M);break;case"ArrowRight":P.preventDefault(),s.value=c(s.value-y*M);break;case"ArrowUp":P.preventDefault(),g(1);break;case"ArrowDown":P.preventDefault(),g(-1);break;case"Home":P.preventDefault(),s.value=c(Number.MAX_SAFE_INTEGER);break;case"End":P.preventDefault(),s.value=0;break}}function T(P,{dpr:y,glow:M}){var I,U,z,Y;jm(P,{candles:n.candles(),slotW:a.value,scrollX:s.value,theme:n.theme(),glow:M,showVolume:n.showVolume(),volumeFraction:n.volumeFraction(),hover:o.value,overlays:(I=n.overlays)==null?void 0:I.call(n),markers:(U=n.markers)==null?void 0:U.call(n),compact:(z=n.compact)==null?void 0:z.call(n),colors:(Y=n.colors)==null?void 0:Y.call(n),dpr:y})}function E(){e.stop()}return{canvasW:t,canvasH:i,scrollX:s,zoomLevel:r,hover:o,effectiveSlotW:a,setViewport:l,clampScroll:c,wheel:u,panStart:v,panMove:_,panEnd:p,panning:d,hoverAt:x,leave:S,keyDown:A,applyZoom:g,paint:T,dispose:E}})}const oE=di({__name:"CathodeCandle",props:{candles:{},theme:{default:"none"},curvature:{default:25},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},showVolume:{type:Boolean,default:!0},volumeFraction:{default:qm},slotW:{default:8},overlays:{},markers:{},flat:{type:Boolean,default:!1},compact:{type:Boolean,default:!1},colors:{},magnify:{type:Boolean,default:!1}},setup(n){const e=n,t=Ee(null),i=Ee(null),s={...sn},r=Zm({candles:()=>e.candles,theme:()=>e.theme,slotW:()=>e.slotW,showVolume:()=>e.showVolume,volumeFraction:()=>e.volumeFraction,overlays:()=>e.overlays,markers:()=>e.markers,compact:()=>e.compact,colors:()=>e.colors,host:{redraw:()=>_()}});let o=null,a=!1;function l(){if(o){try{o.forceContextLoss()}catch{}try{o.dispose()}catch{}o=null}}let c,u,h=1;const f=new is({paint:(B,{dpr:j,glow:Z})=>r.paint(B,{dpr:j,glow:Z})});function m(){if(!(!i.value||!t.value)){if(e.flat){a=!0,v();return}try{o=new rr({canvas:i.value,antialias:!1,alpha:!0,preserveDrawingBuffer:!0})}catch{a=!0}if(!a&&!o.getContext()&&(o.dispose(),o=null,a=!0),a){v();return}o.setPixelRatio(1),o.setClearColor(0,0),c=new or,u=new Rs(-1,1,1,-1,0,1),c.add(new Ot(new un(2,2),f.material)),v()}}function v(){if(!t.value||!o&&!a)return;const B=t.value.clientWidth,j=t.value.clientHeight;!B||!j||f.resize(B,j)&&(f.setScreenSize(B,j),h=f.dpr,r.setViewport(B,j),o?(o.setPixelRatio(h),o.setSize(B,j)):i.value&&(i.value.width=Math.round(B*h),i.value.height=Math.round(j*h),i.value.style.width=B+"px",i.value.style.height=j+"px"),_())}function _(){if(!f.canvas.width)return;if(a){if(!i.value)return;f.paintOnly(!1);const j=i.value.getContext("2d");j&&(j.clearRect(0,0,i.value.width,i.value.height),j.drawImage(f.canvas,0,0));return}if(!o)return;const B=e.theme==="paper";f.setLook({curvature:e.curvature,scanlines:e.scanlines&&!B,vignette:!B,magnify:e.magnify}),f.setLens(e.magnify?s:null),f.syncUniforms(),f.paint(e.glow),o.render(c,u)}Qe(()=>e.curvature,()=>_()),Qe(()=>e.scanlines,()=>_()),Qe(()=>e.glow,()=>_()),Qe(()=>e.magnify,B=>{B||(s.x=sn.x,s.y=sn.y),_()}),Qe(()=>e.flat,()=>{console.warn("[CathodeCandle] `flat` is mount-time only; remount the component (e.g. with :key) to switch pipelines.")});let p=null,d=null,x=0;const S=Xi("cathodeResetTick",Ee(0));Qe(S,()=>g());function g(){cancelAnimationFrame(x),x=requestAnimationFrame(v)}function A(B){B.preventDefault()}function T(){o==null||o.dispose(),o=null,a=!1,m()}function E(B){if(!i.value)return[-1,-1];const j=i.value.getBoundingClientRect();return[B.clientX-j.left,B.clientY-j.top]}function P(B){const[j]=E(B);r.wheel(B.deltaX,B.deltaY,B.shiftKey,j)}function y(B){B.button===0&&(r.panStart(B.clientX),t.value&&t.value.focus())}function M(B){r.keyDown(B)}function I(B){r.panMove(B.clientX)}function U(){r.panEnd()}function z(B){B.touches.length===1&&r.panStart(B.touches[0].clientX)}function Y(B){!r.panning()||B.touches.length!==1||(B.preventDefault(),r.panMove(B.touches[0].clientX))}function $(){r.panEnd()}function q(B){if(e.magnify&&i.value){const de=ea(B,i.value);s.x=de.x,s.y=de.y,_()}const[j,Z]=E(B);r.hoverAt(j,Z)}function Q(){r.leave(),s.x=sn.x,s.y=sn.y,_()}Nn(()=>{document.addEventListener("mousemove",I),document.addEventListener("mouseup",U),Mn(()=>{var B;m(),i.value&&(i.value.addEventListener("webglcontextlost",A),i.value.addEventListener("webglcontextrestored",T)),t.value&&(p=new ResizeObserver(()=>v()),p.observe(t.value),d=new IntersectionObserver(j=>{j.some(Z=>Z.isIntersecting)&&g()}),d.observe(t.value)),window.addEventListener("resize",g),(B=window.visualViewport)==null||B.addEventListener("resize",g)})}),Jn(()=>{var B,j,Z;document.removeEventListener("mousemove",I),document.removeEventListener("mouseup",U),(B=i.value)==null||B.removeEventListener("webglcontextlost",A),(j=i.value)==null||j.removeEventListener("webglcontextrestored",T),p==null||p.disconnect(),d==null||d.disconnect(),window.removeEventListener("resize",g),(Z=window.visualViewport)==null||Z.removeEventListener("resize",g),cancelAnimationFrame(x),l(),r.dispose(),f.dispose()});const V=at(()=>to[e.theme]??to.none),ie=at(()=>({background:V.value.bg}));return(B,j)=>(it(),yt("div",{ref_key:"wrapEl",ref:t,class:"cathode-candle-wrap",style:Hn(ie.value),tabindex:"0",onKeydown:M},[Ue("canvas",{ref_key:"canvasEl",ref:i,class:"cathode-candle-canvas",onWheel:Ys(P,["prevent"]),onMousedown:y,onMousemove:q,onMouseleave:Q,onTouchstartPassive:z,onTouchmove:Y,onTouchend:$,onTouchcancel:$},null,544)],36))}}),Ad=pi(oE,[["__scopeId","data-v-f2099684"]]),aE=["disabled"],lE=di({__name:"CathodeTerminal",props:{entries:{},theme:{default:"none"},curvature:{default:25},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},showTimestamps:{type:Boolean,default:!0},formatTs:{},wordWrap:{type:Boolean,default:!0},autoscroll:{type:Boolean,default:!0},maxLines:{default:0},prompt:{default:"→ "},disabled:{type:Boolean,default:!1},busy:{type:Boolean,default:!1},historyLimit:{default:100},magnify:{type:Boolean,default:!1}},emits:["submit"],setup(n,{expose:e,emit:t}){const i=n,s=t,r=Ee(null),o=Ee(null),a=Ee(""),l=Ee([]),c=Ee(-1);let u="";function h(A){A.trim()&&(l.value.length&&l.value[l.value.length-1]===A||(l.value.push(A),l.value.length>i.historyLimit&&l.value.splice(0,l.value.length-i.historyLimit)))}function f(A){if(!i.disabled){if(A.key==="Enter"){A.preventDefault();const T=a.value;T.trim()&&h(T),c.value=-1,a.value="",s("submit",T);return}if(A.key==="ArrowUp"){if(!l.value.length)return;A.preventDefault(),c.value===-1?(u=a.value,c.value=l.value.length-1):c.value>0&&c.value--,a.value=l.value[c.value];return}if(A.key==="ArrowDown"){if(c.value===-1)return;A.preventDefault(),c.value<l.value.length-1?(c.value++,a.value=l.value[c.value]):(c.value=-1,a.value=u,u="");return}}}const m=Ee(!0);let v=null;function _(){v||(v=setInterval(()=>{m.value=!m.value},530))}function p(){v&&(clearInterval(v),v=null),m.value=!0}const d=at(()=>{let A;return i.disabled?A=" ":i.busy?A="█":A=m.value?"█":" ",{level:"info",text:`${i.prompt}${a.value}${A}`}}),x=at(()=>[...i.entries,d.value]);function S(){var A;i.disabled||(A=o.value)==null||A.focus()}Qe(()=>i.busy,(A,T)=>{T&&!A&&!i.disabled&&Mn(()=>{var E;return(E=o.value)==null?void 0:E.focus()})});function g(){var A;(A=o.value)==null||A.focus()}return e({focus:g}),Nn(()=>{_(),i.disabled||requestAnimationFrame(()=>{var A;return(A=o.value)==null?void 0:A.focus()})}),Jn(()=>{p()}),(A,T)=>(it(),yt("div",{ref_key:"wrapEl",ref:r,class:"cathode-terminal-wrap",onClick:S},[Bt(ku,{entries:x.value,theme:n.theme,curvature:n.curvature,scanlines:n.scanlines,glow:n.glow,magnify:n.magnify,"show-timestamps":n.showTimestamps,"format-ts":n.formatTs,"word-wrap":n.wordWrap,autoscroll:n.autoscroll,"max-lines":n.maxLines},null,8,["entries","theme","curvature","scanlines","glow","magnify","show-timestamps","format-ts","word-wrap","autoscroll","max-lines"]),jt(Ue("input",{ref_key:"inputEl",ref:o,"onUpdate:modelValue":T[0]||(T[0]=E=>a.value=E),disabled:n.disabled||n.busy,class:"cathode-terminal-input-hidden",spellcheck:"false",autocomplete:"off",autocorrect:"off",autocapitalize:"off",type:"text","data-testid":"ct-input",onKeydown:f},null,40,aE),[[em,a.value]])],512))}}),Cd=pi(lE,[["__scopeId","data-v-a2b39934"]]),wh=Ee(0),zu=28;let Hu=10,fl="cathode.layout",dl=!1;const hn=Ee({});function cE(n,e="cathode.layout"){if(!dl){dl=!0,fl=e;try{const t=localStorage.getItem(fl);if(t){hn.value=JSON.parse(t),Rd();return}}catch{}hn.value={...n},Rd()}}function Rd(){let n=10;for(const e of Object.values(hn.value))typeof(e==null?void 0:e.zIndex)=="number"&&e.zIndex>n&&(n=e.zIndex);Hu=n}function ar(){localStorage.setItem(fl,JSON.stringify(hn.value))}function uE(n){dl=!1,localStorage.removeItem(fl),hn.value={...n},ar(),dl=!0,wh.value++}function Jm(n){Hu++,hn.value[n]&&(hn.value[n].zIndex=Hu)}function hE(n,e){hn.value[n].visible=e,ar()}function fE(n,e){hn.value[n].minimized=e,e&&(hn.value[n].maximized=!1),ar()}function dE(n,e){hn.value[n].maximized=e,e&&(hn.value[n].minimized=!1,Jm(n)),ar()}function pE(n,e,t){hn.value[n].x=Math.round(e),hn.value[n].y=Math.round(t),ar()}function mE(n,e,t){hn.value[n].w=Math.round(e),hn.value[n].h=Math.round(t),ar()}function Qm(){return{containers:hn,TITLEBAR_H:zu,load:cE,save:ar,reset:uE,bringToFront:Jm,setVisible:hE,setMinimized:fE,setMaximized:dE,updatePos:pE,updateSize:mE}}const gE={class:"ws-toolbar"},vE={key:0,class:"ws-restore-menu"},_E={key:0,class:"ws-restore-empty"},xE=["onClick"],yE=di({__name:"CathodeWorkspace",props:{storageKey:{},initialLayout:{},containerTitles:{}},setup(n){const e=n,{containers:t,load:i,reset:s,setVisible:r}=Qm(),o=Ee(null);kc("cathodeWorkspace",o),kc("cathodeResetTick",wh),Nn(()=>{if(!o.value)return;const{clientWidth:p,clientHeight:d}=o.value,x=e.initialLayout??{};i(x,e.storageKey??"cathode.layout");const S=Object.keys(t.value)[0];S&&a(S)});function a(p){var x;document.querySelectorAll(".cc").forEach(S=>S.classList.remove("cc-focused"));const d=(x=o.value)==null?void 0:x.querySelector(`#cc-${p}`);d&&d.classList.add("cc-focused")}function l(){!o.value||!e.initialLayout||s(e.initialLayout)}function c(p){const d=p.target.closest(".cc");d&&(document.querySelectorAll(".cc").forEach(x=>x.classList.remove("cc-focused")),d.classList.add("cc-focused"))}const u=Ee(!1),h=()=>Object.entries(t.value).filter(([,p])=>!p.visible).map(([p])=>p);function f(p){r(p,!0),u.value=!1}function m(p){if(!u.value)return;const d=p.target;!d.closest(".ws-restore-menu")&&!d.closest(".ws-btn-restore")&&(u.value=!1)}function v(p){p.key==="Escape"&&(u.value=!1)}Nn(()=>{document.addEventListener("click",m),document.addEventListener("keydown",v)}),Jn(()=>{document.removeEventListener("click",m),document.removeEventListener("keydown",v)});function _(p){var d;return((d=e.containerTitles)==null?void 0:d[p])??p}return(p,d)=>(it(),yt("div",{ref_key:"workspaceEl",ref:o,class:"cathode-workspace",onMousedown:c},[Hc(p.$slots,"default",{},void 0),Hc(p.$slots,"overlay",{},void 0),Ue("div",gE,[n.initialLayout?(it(),yt("button",{key:0,class:"ws-btn",title:"Reset all panels to default layout",onClick:l}," ↺ Reset Layout ")):nn("",!0),d[1]||(d[1]=Ue("div",{class:"ws-sep"},null,-1)),Ue("button",{class:"ws-btn ws-btn-restore",title:"Restore a closed panel",onClick:d[0]||(d[0]=x=>u.value=!u.value)}," ⊞ Restore Panel ")]),Bt(l0,{name:"menu"},{default:Vs(()=>[u.value?(it(),yt("div",vE,[d[3]||(d[3]=Ue("div",{class:"ws-restore-title"},"Closed Panels",-1)),h().length?nn("",!0):(it(),yt("div",_E," No closed panels ")),(it(!0),yt(gn,null,gv(h(),x=>(it(),yt("div",{key:x,class:"ws-restore-item",onClick:S=>f(x)},[d[2]||(d[2]=Ue("span",{class:"ws-restore-icon"},"⊞",-1)),pn(" "+cn(_(x)),1)],8,xE))),128))])):nn("",!0)]),_:1})],544))}}),ME=pi(yE,[["__scopeId","data-v-5838d04b"]]),bE=["id"],SE={class:"cc-title"},wE={key:0,class:"cc-size-badge"},EE={class:"cc-controls"},TE=["title"],AE={class:"cc-body"},CE=200,RE=80,Pd=60,PE=di({__name:"CathodeContainer",props:{id:{},title:{},curvature:{},canvas:{type:Boolean}},setup(n){const e=n,{containers:t,bringToFront:i,setVisible:s,setMinimized:r,setMaximized:o,updatePos:a,updateSize:l}=Qm(),c=Xi("cathodeWorkspace",Ee(null)),u=at(()=>t.value[e.id]),h=at(()=>{const B=u.value,j=e.curvature??0;if(!B)return{};const Z={"--curvature":Math.abs(j)};return B.maximized?{...Z,left:"0px",top:"0px",width:"100%",height:"100%",zIndex:B.zIndex}:{...Z,left:B.x+"px",top:B.y+"px",width:B.w+"px",height:B.minimized?zu+"px":B.h+"px",zIndex:B.zIndex,display:B.visible?"flex":"none"}});let f=!1,m=0,v=0;function _(B){var de;if(B.target.closest(".cc-btn")||u.value.maximized)return;i(e.id),f=!0;const j=(de=c.value)==null?void 0:de.querySelector(`#cc-${e.id}`);if(!j)return;const Z=j.getBoundingClientRect();m=B.clientX-Z.left,v=B.clientY-Z.top,document.addEventListener("mousemove",p),document.addEventListener("mouseup",d),B.preventDefault()}function p(B){var pe;if(!f||!c.value)return;const j=c.value.getBoundingClientRect(),Z=((pe=u.value)==null?void 0:pe.w)??300;let de=B.clientX-j.left-m,ne=B.clientY-j.top-v;de=Math.max(Pd-Z,Math.min(j.width-Pd,de)),ne=Math.max(0,Math.min(j.height-zu,ne)),a(e.id,de,ne)}function d(){f=!1,document.removeEventListener("mousemove",p),document.removeEventListener("mouseup",d)}let x=!1,S=0,g=0,A=0,T=0;const E=Ee("");function P(B){u.value.maximized||(i(e.id),x=!0,S=B.clientX,g=B.clientY,A=u.value.w,T=u.value.h,document.addEventListener("mousemove",y),document.addEventListener("mouseup",M),B.preventDefault(),B.stopPropagation())}function y(B){if(!x)return;const j=Math.max(CE,A+(B.clientX-S)),Z=Math.max(RE,T+(B.clientY-g));l(e.id,j,Z),E.value=`${Math.round(j)}×${Math.round(Z)}`}function M(){x=!1,E.value="",document.removeEventListener("mousemove",y),document.removeEventListener("mouseup",M),I.value++}const I=Ee(0);Qe(wh,()=>{I.value++}),Jn(()=>{var B;document.removeEventListener("mousemove",p),document.removeEventListener("mouseup",d),document.removeEventListener("mousemove",y),document.removeEventListener("mouseup",M),(B=U.value)==null||B.removeEventListener("scroll",Y),$()});const U=Ee(null);function z(B){if(e.canvas)return[];const j=B.children[0];return j?Array.from(j.children):[]}function Y(){const B=U.value,j=e.curvature??0;if(!B)return;const Z=z(B);if(!Z.length)return;const de=B.clientHeight,ne=de/2,pe=j*.0038;Z.forEach(be=>{if(!be.dataset.origFs){const ge=getComputedStyle(be);be.dataset.origFs=ge.fontSize,be.dataset.origLh=ge.lineHeight}if(j===0){be.style.fontSize="",be.style.lineHeight="";return}const ye=be.getBoundingClientRect(),ke=B.getBoundingClientRect(),He=ye.top-ke.top+ye.height/2,Ge=Math.min(1,Math.abs(He-ne)/(de/2)),Se=1+pe*Math.cos(Ge*Math.PI/2),D=parseFloat(be.dataset.origFs),O=be.dataset.origLh,R=O==="normal"?D*1.4:parseFloat(O);isNaN(D)||(be.style.fontSize=`${(D*Se).toFixed(2)}px`),isNaN(R)||(be.style.lineHeight=`${(R*Se).toFixed(2)}px`)})}function $(){const B=U.value;B&&z(B).forEach(j=>{j.style.fontSize="",j.style.lineHeight="",delete j.dataset.origFs,delete j.dataset.origLh})}Qe(()=>e.curvature,B=>{(B??0)===0?$():Y()}),Nn(()=>{var B;(B=U.value)==null||B.addEventListener("scroll",Y,{passive:!0}),Mn(Y)});function q(){r(e.id,!u.value.minimized),Mn(()=>{I.value++})}function Q(){o(e.id,!u.value.maximized),Mn(()=>{I.value++})}function V(){s(e.id,!1)}function ie(){i(e.id)}return(B,j)=>u.value&&u.value.visible?(it(),yt("div",{key:0,id:`cc-${n.id}`,class:Kt(["cc",{"cc-minimized":u.value.minimized,"cc-maximized":u.value.maximized,"cc-has-canvas":n.canvas}]),style:Hn(h.value),onMousedown:ie},[Ue("div",{class:"cc-titlebar",onMousedown:_},[j[0]||(j[0]=Ue("span",{class:"cc-status-dot"},null,-1)),Ue("span",SE,cn(n.title),1),E.value?(it(),yt("span",wE,cn(E.value),1)):nn("",!0),Ue("div",EE,[Ue("button",{class:"cc-btn",title:"Minimize",onClick:Ys(q,["stop"])},"─"),Ue("button",{class:"cc-btn cc-btn-max",title:u.value.maximized?"Restore":"Maximize",onClick:Ys(Q,["stop"])},cn(u.value.maximized?"⤡":"⤢"),9,TE),Ue("button",{class:"cc-btn cc-btn-close",title:"Close",onClick:Ys(V,["stop"])},"✕")])],32),jt(Ue("div",AE,[Ue("div",{ref_key:"bodyEl",ref:U,class:"cc-screen",onScroll:Y},[Hc(B.$slots,"default",{resizeKey:I.value},void 0),j[1]||(j[1]=Ue("div",{class:"cc-shine"},null,-1))],544)],512),[[ps,!u.value.minimized]]),!u.value.minimized&&!u.value.maximized?(it(),yt("div",{key:0,class:"cc-resize",onMousedown:Ys(P,["stop"])},null,32)):nn("",!0)],46,bE)):nn("",!0)}}),La=pi(PE,[["__scopeId","data-v-ca0af4ca"]]),DE=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,LE=`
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
`,IE=100,UE=di({__name:"CathodeLoader",props:{theme:{default:"none"},curvature:{default:25},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},label:{default:"BOOTING"}},setup(n){const e=n,t={none:{bg:"rgba(0,0,0,0)",text:"#33ff77",cursor:"#33ff77"},phosphor:{bg:"#060d06",text:"#33ff33",cursor:"#80ff80"},amber:{bg:"#0a0700",text:"#ffb000",cursor:"#ffd060"},paper:{bg:"rgba(0,0,0,0)",text:"#222222",cursor:"#158cba"}},i=Ee(null),s=Ee(null);let r=null,o=!1;function a(){if(r){try{r.forceContextLoss()}catch{}try{r.dispose()}catch{}r=null}}let l,c,u,h,f,m=null,v=0;function _(T){T-v>=IE&&(x(),v=T),m=requestAnimationFrame(_)}function p(){if(!i.value||!f)return;const T=i.value.clientWidth,E=i.value.clientHeight;T<=0||E<=0||f.width===T&&f.height===E||(f.width=T,f.height=E,r&&r.setSize(T,E,!1),s.value&&(s.value.width=T,s.value.height=E,s.value.style.width=T+"px",s.value.style.height=E+"px"))}function d(){if(!(f!=null&&f.width))return;const T=f.getContext("2d");if(!T)return;const E=f.width,P=f.height,y=t[e.theme]??t.none;T.clearRect(0,0,E,P),T.fillStyle=y.bg,T.fillRect(0,0,E,P);const M=Date.now(),I=(M/500|0)%2===0,U=(M/400|0)%4;T.font=`bold ${Math.max(14,Math.min(E,P)*.06)}px monospace`,T.textAlign="center",T.textBaseline="middle",T.fillStyle=y.text,e.glow&&(T.shadowColor=y.text,T.shadowBlur=14);const z=".".repeat(U).padEnd(3," "),Y=`${e.label}${z}`;if(T.fillText(Y,E/2,P/2),T.shadowBlur=0,I){const $=T.measureText(Y),q=T.measureText("M").width,Q=parseFloat(T.font),V=E/2+$.width/2+4,ie=P/2-Q/2+2;T.fillStyle=y.cursor,e.glow&&(T.shadowColor=y.cursor,T.shadowBlur=12),T.fillRect(V,ie,q*.7,Q*.95),T.shadowBlur=0}}function x(){if(!f)return;if(d(),o){if(!s.value)return;const E=s.value.getContext("2d");E&&E.drawImage(f,0,0);return}if(!r||!u||!h)return;const T=e.theme==="paper";u.uniforms.uStrength.value=nr(e.curvature),u.uniforms.uScanlines.value=e.scanlines&&!T?1:0,u.uniforms.uVignette.value=T?0:1,h.needsUpdate=!0,r.render(l,c)}function S(){if(!(!s.value||!i.value)){f=document.createElement("canvas");try{r=new rr({canvas:s.value,antialias:!1,alpha:!0})}catch{o=!0}if(!o&&!r.getContext()&&(r.dispose(),r=null,o=!0),o){p();return}r.setPixelRatio(1),r.setClearColor(0,0),l=new or,c=new Rs(-1,1,1,-1,0,1),h=new ji(f),h.minFilter=rn,h.magFilter=rn,u=new Zn({uniforms:{uTex:{value:h},uStrength:{value:0},uScanlines:{value:1},uVignette:{value:1}},vertexShader:DE,fragmentShader:LE,transparent:!0}),l.add(new Ot(new un(2,2),u)),p()}}let g=null;Nn(()=>{S(),x(),m=requestAnimationFrame(_),i.value&&(g=new ResizeObserver(()=>p()),g.observe(i.value))}),Jn(()=>{m!==null&&cancelAnimationFrame(m),g==null||g.disconnect(),a(),h==null||h.dispose(),u==null||u.dispose()}),Qe(()=>[e.theme,e.curvature,e.scanlines,e.glow,e.label],()=>x());const A=at(()=>({background:(t[e.theme]??t.none).bg}));return(T,E)=>(it(),yt("div",{ref_key:"wrapEl",ref:i,class:"cathode-loader-wrap",style:Hn(A.value)},[Ue("canvas",{ref_key:"canvasEl",ref:s,class:"cathode-loader-canvas"},null,512)],4))}}),Oi=pi(UE,[["__scopeId","data-v-d00e5f47"]]),eg=22,tg=6;function Eh(n){const e=Math.max(1,Math.floor(n.width/n.minCellW)),t=Math.floor(n.width/e),i=Math.round(t*n.cellAspect),s=eg+i+tg;return{rects:Array.from({length:n.count},(o,a)=>({x:a%e*t,y:Math.floor(a/e)*s-n.scrollY,w:t,h:s})),rowH:s,totalH:Math.ceil(n.count/e)*s,cols:e}}function Vu(n,e,t){return e<0?-1:n.findIndex(i=>e>=i.x&&e<i.x+i.w&&t>=i.y&&t<i.y+i.h)}const ng=(n,e)=>Math.max(0,n-e);function FE(n,e,t,i,s){const r=t.candles[t.candles.length-1],o=`${i}x${s}@${e.dpr}|${t.candles.length}|${r?r.start+":"+r.close:0}|${e.theme}|${e.glow}|${e.showVolume}|${e.slotW}`,a=n.get(t.id);if(a&&a.key===o)return a.canvas;const l=(a==null?void 0:a.canvas)??document.createElement("canvas");l.width=Math.round(i*e.dpr),l.height=Math.round(s*e.dpr);const c=Math.max(1.5,Math.min(e.slotW,i/Math.max(1,t.candles.length))),u=i<260&&t.overlays?t.overlays.map(h=>({...h,label:""})):t.overlays;return jm(l,{candles:t.candles,slotW:c,scrollX:Math.max(0,t.candles.length*c-i),theme:e.theme,glow:e.glow,showVolume:e.showVolume,volumeFraction:e.volumeFraction,hover:null,overlays:u,compact:!0,colors:e.colors,dpr:e.dpr}),n.set(t.id,{canvas:l,key:o}),l}function ig(n,e,t){if(!n.width)return;const i=n.getContext("2d");if(!i)return;const s=e.dpr,r={...to[e.theme]??to.none,...e.colors??{}};i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,n.width,n.height),r.bg&&r.bg!=="rgba(0,0,0,0)"&&(i.fillStyle=r.bg,i.fillRect(0,0,n.width,n.height)),i.setTransform(s,0,0,s,0,0);const{rects:o}=Eh({count:e.cells.length,width:n.width/s,minCellW:e.minCellW,cellAspect:e.cellAspect,scrollY:e.scrollY}),a=eg,l=tg;i.font="600 11px ui-monospace, SFMono-Regular, monospace",i.textBaseline="middle";for(let c=0;c<e.cells.length;c++){const u=e.cells[c],h=o[c];if(h.y+h.h<0||h.y>n.height/s)continue;const f=h.x+l/2,m=h.w-l;i.strokeStyle=u.open?r.candleBull:r.gridline,i.lineWidth=c===e.hoveredCell?2:1,i.strokeRect(f+.5,h.y+.5,m-1,h.h-l-1),i.save(),i.beginPath(),i.rect(f,h.y,m,a),i.clip();const v=h.y+a/2+1,_=u.note?i.measureText(u.note).width+(u.open?22:12):u.open?16:0,p=u.badge?i.measureText(u.badge).width+6:0,d=m-14-p-_;let x=u.title;if(i.measureText(x).width>d){for(;x.length>1&&i.measureText(x+"…").width>d;)x=x.slice(0,-1);x+="…"}let S=f+7;i.fillStyle=r.text,i.textAlign="left",i.fillText(x,S,v),S+=i.measureText(x).width+6,u.badge&&(i.fillStyle=r.accent,i.fillText(u.badge,S,v)),u.note&&(i.textAlign="right",i.fillStyle=u.noteColor||r.accent,i.fillText(u.note,f+m-(u.open?16:7),v),i.textAlign="left"),i.restore(),u.open&&(i.fillStyle=r.candleBull,i.beginPath(),i.arc(f+m-9,h.y+a/2+1,3,0,Math.PI*2),i.fill());const g=h.y+a,A=h.h-a-l;u.candles.length?i.drawImage(FE(t,e,u,m-2,A-1),f+1,g,m-2,A-1):(i.fillStyle=r.accent,i.textAlign="center",i.fillText("· · ·",f+m/2,g+A/2),i.textAlign="left")}}const NE=`
  varying vec2 vUv;
  void main() {
    vUv         = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,OE=di({__name:"CathodeCandleGrid",props:{cells:{},theme:{default:"none"},curvature:{default:0},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},magnify:{type:Boolean,default:!1},showVolume:{type:Boolean,default:!0},volumeFraction:{default:.22},slotW:{default:3},colors:{},bendField:{type:Boolean,default:!0},minCellW:{default:210},cellAspect:{default:.6}},emits:["cell-click"],setup(n,{emit:e}){const t=n,i=e,s=Ee(null),r=Ee(null),o=Ee(-1),a=Ee(0),l={...sn};let c=Math.min(typeof window<"u"&&window.devicePixelRatio||1,2),u=null,h=!1;function f(){if(u){try{u.forceContextLoss()}catch{}try{u.dispose()}catch{}u=null}}let m,v,_,p,d;const x=Ee(0),S=Ee(0),g=`
  uniform sampler2D uTex;
  uniform float     uStrength;
  uniform float     uScanlines;
  uniform float     uVignette;
  ${zm}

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

  ${Hm}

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

    ${Vm}

    gl_FragColor = color;
  }
`;function A(){if(!(!r.value||!s.value)){d=document.createElement("canvas");try{u=new rr({canvas:r.value,antialias:!1,alpha:!0,preserveDrawingBuffer:!0})}catch{h=!0}if(!h&&!u.getContext()&&(u.dispose(),u=null,h=!0),h){T();return}u.setPixelRatio(c),u.setClearColor(0,0),m=new or,v=new Rs(-1,1,1,-1,0,1),p=new ji(d),p.minFilter=rn,p.magFilter=rn,_=new Zn({uniforms:{uTex:{value:p},uStrength:{value:0},uScanlines:{value:1},uVignette:{value:1},...Gm()},vertexShader:NE,fragmentShader:g,transparent:!0}),m.add(new Ot(new un(2,2),_)),T()}}function T(){if(!s.value||!u&&!h)return;const V=s.value.clientWidth,ie=s.value.clientHeight;if(!V||!ie)return;x.value=V,S.value=ie,c=Math.min(window.devicePixelRatio||1,2);const B=t.bendField?Math.round(V*Bm(t.curvature)):V,j=Math.round(B*c),Z=Math.round(ie*c),de=d.width!==j||d.height!==Z;d.width=j,d.height=Z,u?(de&&p&&(p.dispose(),p=new ji(d),p.minFilter=rn,p.magFilter=rn,_.uniforms.uTex.value=p),u.setPixelRatio(c),u.setSize(V,ie)):r.value&&(r.value.width=Math.round(V*c),r.value.height=Math.round(ie*c),r.value.style.width=V+"px",r.value.style.height=ie+"px"),M()}function E(){return Eh({count:t.cells.length,width:((d==null?void 0:d.width)||0)/c,minCellW:t.minCellW,cellAspect:t.cellAspect,scrollY:a.value})}const P=()=>ng(E().totalH,((d==null?void 0:d.height)||0)/c),y=new Map;function M(){var V;if(d!=null&&d.width){if(ig(d,{cells:t.cells,theme:t.theme,glow:t.glow,showVolume:t.showVolume,volumeFraction:t.volumeFraction,slotW:t.slotW,colors:t.colors,hoveredCell:o.value,scrollY:a.value,minCellW:t.minCellW,cellAspect:t.cellAspect,dpr:c},y),h){const ie=(V=r.value)==null?void 0:V.getContext("2d");ie&&r.value&&ie.drawImage(d,0,0,d.width,d.height,0,0,r.value.width,r.value.height);return}!u||!_||!p||(_.uniforms.uStrength.value=nr(t.curvature),_.uniforms.uScanlines.value=t.scanlines&&t.theme!=="paper"?1:0,_.uniforms.uVignette.value=t.theme==="paper"?0:1,Wm(_,t.magnify,l,x.value||d.width,S.value||d.height),p.needsUpdate=!0,u.render(m,v))}}function I(V){if(!r.value)return[-1,-1];const ie=r.value.getBoundingClientRect();return Om(V.clientX-ie.left,V.clientY-ie.top,ie.width,ie.height,nr(t.curvature),((d==null?void 0:d.width)||ie.width)/c,((d==null?void 0:d.height)||ie.height)/c)}function U(V,ie){return Vu(E().rects,V,ie)}function z(V){const[ie,B]=I(V),j=U(ie,B);j>=0&&i("cell-click",t.cells[j].id)}function Y(V){if(t.magnify&&r.value){const Z=ea(V,r.value);l.x=Z.x,l.y=Z.y}const[ie,B]=I(V),j=U(ie,B);j!==o.value?(o.value=j,M()):t.magnify&&M(),r.value&&(r.value.style.cursor=j>=0?"pointer":"default")}function $(){o.value=-1,l.x=sn.x,l.y=sn.y,M()}function q(V){const ie=P();ie<=0||(V.preventDefault(),a.value=Math.max(0,Math.min(ie,a.value+V.deltaY)),M())}let Q=null;return Nn(()=>{A(),Q=new ResizeObserver(()=>T()),s.value&&Q.observe(s.value)}),Jn(()=>{Q==null||Q.disconnect(),f(),y.clear()}),Qe(()=>[t.curvature,t.bendField],()=>Mn(T)),Qe(()=>[t.cells,t.theme,t.glow,t.scanlines,t.showVolume,t.magnify],()=>{a.value=Math.min(a.value,P()),M()},{deep:!1}),(V,ie)=>(it(),yt("div",{ref_key:"wrapEl",ref:s,class:"cathode-candle-grid-wrap"},[Ue("canvas",{ref_key:"canvasEl",ref:r,onClick:z,onMousemove:Y,onMouseleave:$,onWheel:q},null,544)],512))}}),BE=pi(OE,[["__scopeId","data-v-f4e5e064"]]),pl={none:{bg:"rgba(0,0,0,0)",text:"#f0f8ff",dim:"#a0b8d0",left:"#ff9a9a",right:"#a0e8c0",neutral:"#a0b8d0",warn:"#ffd890",surface:"rgba(255,255,255,0.05)",border:"#2a3a50"},paper:{bg:"rgba(0,0,0,0)",text:"#222222",dim:"#888888",left:"#c0392b",right:"#1a8038",neutral:"#888888",warn:"#a06000",surface:"rgba(0,0,0,0.035)",border:"#dee2e6"},phosphor:{bg:"#060d06",text:"#80ff80",dim:"#3fbf3f",left:"#ff8080",right:"#a0ffa0",neutral:"#3fbf3f",warn:"#ffe66d",surface:"rgba(51,255,51,0.05)",border:"#0a250a"},amber:{bg:"#0a0700",text:"#ffd060",dim:"#b08020",left:"#ff8a5a",right:"#ffe6a0",neutral:"#b08020",warn:"#ff9f40",surface:"rgba(255,176,0,0.06)",border:"#3a2a00"}},Dd=(n,e)=>e==="left"?n.left:e==="right"?n.right:!e||e==="neutral"?n.dim:e,$t="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",kt=12;function Cc(n,e,t){const i=[];for(const s of e.split(`
`)){let r="";for(const o of s.split(" ")){const a=r?`${r} ${o}`:o;r&&n.measureText(a).width>t?(i.push(r),r=o):r=a}i.push(r)}return i}function wo(n,e,t,i,s,r){const o=Math.min(r,i/2,s/2);n.beginPath(),n.moveTo(e+o,t),n.lineTo(e+i-o,t),n.quadraticCurveTo(e+i,t,e+i,t+o),n.lineTo(e+i,t+s-o),n.quadraticCurveTo(e+i,t+s,e+i-o,t+s),n.lineTo(e+o,t+s),n.quadraticCurveTo(e,t+s,e,t+s-o),n.lineTo(e,t+o),n.quadraticCurveTo(e,t,e+o,t),n.closePath()}function sg(n,e){var E,P;const t=n.getContext("2d");if(!t)return 0;const i=e.dpr||1,s=n.width/i,r=n.height/i,o={...pl[e.theme]??pl.none,...e.colors??{}};t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,n.width,n.height),t.setTransform(i,0,0,i,0,0),t.fillStyle=o.bg,t.fillRect(0,0,s,r);const a=y=>y>0?o.right:y<0?o.left:o.neutral,l=a(e.value),c=(y,M=10)=>{e.glow&&(t.shadowColor=y,t.shadowBlur=M)},u=()=>{t.shadowBlur=0,t.shadowColor="transparent"},h=Math.max(40,s-kt*2);let f=kt;t.textBaseline="alphabetic",t.textAlign="left";const m=e.readout??`${e.value>0?"+":""}${e.value}`;t.font=`800 34px ${$t}`;const v=t.measureText(m).width;t.fillStyle=l,c(l,14),t.fillText(m,kt,f+30),u();const _=kt+v+14;e.stance&&(t.font=`700 14px ${$t}`,t.fillStyle=l,c(l,8),t.fillText(e.stance.toUpperCase(),_,f+15),u()),e.sub&&(t.font=`11px ${$t}`,t.fillStyle=o.dim,t.fillText(e.sub,_,f+31)),f+=48,t.font=`700 9px ${$t}`;const p=e.leftLabel.toUpperCase(),d=e.rightLabel.toUpperCase(),x=t.measureText(p).width,S=t.measureText(d).width,g=kt+x+8,A=s-kt-S-8,T=f+10;if(t.fillStyle=o.left,t.fillText(p,kt,T+3),t.fillStyle=o.right,t.textAlign="right",t.fillText(d,s-kt,T+3),t.textAlign="left",A-g>24){const y=t.createLinearGradient(g,0,A,0);y.addColorStop(0,o.left),y.addColorStop(.45,o.surface),y.addColorStop(.55,o.surface),y.addColorStop(1,o.right),wo(t,g,T-4,A-g,8,4),t.save(),t.globalAlpha=.5,t.fillStyle=y,t.fill(),t.restore(),t.strokeStyle=o.border,t.lineWidth=1,t.stroke();const M=(g+A)/2;t.strokeStyle=o.border,t.beginPath(),t.moveTo(M,T-8),t.lineTo(M,T+8),t.stroke();for(const $ of[.25,.75]){const q=g+$*(A-g);t.beginPath(),t.moveTo(q,T-5),t.lineTo(q,T+5),t.stroke()}const I=e.max-e.min||1,U=Math.max(0,Math.min(1,(e.shown-e.min)/I)),z=g+U*(A-g),Y=a(e.shown);t.beginPath(),t.moveTo(z,T-10),t.lineTo(z-4.5,T-17),t.lineTo(z+4.5,T-17),t.closePath(),t.fillStyle=Y,t.fill(),t.beginPath(),t.arc(z,T,6.5,0,Math.PI*2),t.fillStyle=Y,c(Y,12),t.fill(),u(),t.strokeStyle=o.bg==="rgba(0,0,0,0)"?o.border:o.bg,t.lineWidth=2,t.stroke();for(const $ of e.marks??[]){const q=($.value-e.min)/I;if(q<0||q>1)continue;const Q=g+q*(A-g),V=Dd(o,$.color);if(t.save(),t.setLineDash([2,2]),t.strokeStyle=V,t.lineWidth=1,t.beginPath(),t.moveTo(Q,T-9),t.lineTo(Q,T+9),t.stroke(),t.restore(),$.label){t.font=`700 8px ${$t}`,t.fillStyle=V;const ie=t.measureText($.label).width;t.fillText($.label,Math.max(g,Math.min(A-ie,Q-ie/2)),T+20)}}}if(f+=(E=e.marks)!=null&&E.some(y=>y.label)?42:30,e.meter){const y=e.meter,M=y.min??0,I=y.max??1,U=I-M||1,z=y.tone==="up"?o.right:y.tone==="down"?o.left:y.tone==="warn"?o.warn:o.neutral;y.label&&(t.font=`700 9px ${$t}`,t.fillStyle=o.dim,t.fillText(y.label.toUpperCase(),kt,f+9)),y.hint&&(t.font=`9px ${$t}`,t.fillStyle=o.dim,t.textAlign="right",t.fillText(y.hint,s-kt,f+9),t.textAlign="left"),(y.label||y.hint)&&(f+=15),t.font=`700 12px ${$t}`;const Y=y.valueText??(y.value==null?"—":String(y.value)),$=t.measureText(Y).width,q=kt,Q=s-kt-$-10,V=f+6,ie=!!((P=y.thresholds)!=null&&P.some(B=>B.label));if(Q-q>24){if(wo(t,q,V-5,Q-q,10,5),t.fillStyle=o.surface,t.fill(),t.strokeStyle=o.border,t.lineWidth=1,t.stroke(),y.value!=null){const B=Math.max(0,Math.min(1,(y.value-M)/U));B>0&&(t.save(),wo(t,q,V-5,Q-q,10,5),t.clip(),t.globalAlpha=.7,t.fillStyle=z,c(z,8),t.fillRect(q,V-5,(Q-q)*B,10),t.restore())}for(const B of y.thresholds??[]){const j=(B.value-M)/U;if(j<0||j>1)continue;const Z=q+j*(Q-q),de=Dd(o,B.color);if(t.strokeStyle=de,t.lineWidth=1,t.beginPath(),t.moveTo(Z,V-7),t.lineTo(Z,V+7),t.stroke(),B.label){t.font=`700 7.5px ${$t}`,t.fillStyle=de;const ne=t.measureText(B.label).width;t.fillText(B.label,Math.max(q,Math.min(Q-ne,Z-ne/2)),V+17)}}}t.font=`700 12px ${$t}`,t.fillStyle=z,t.textAlign="right",c(z,8),t.fillText(Y,s-kt,V+4),u(),t.textAlign="left",f+=ie?32:22}if(e.caption){t.font=`600 11.5px ${$t}`;const y=Cc(t,e.caption,h-18),M=y.length*15+12;wo(t,kt,f,h,M,4),t.fillStyle=o.surface,t.fill(),t.strokeStyle=e.value<0?o.left:o.border,t.lineWidth=1,t.stroke(),t.fillStyle=e.value<0?o.left:e.value>0?o.text:o.dim,y.forEach((I,U)=>t.fillText(I,kt+9,f+17+U*15)),f+=M+10}if(e.note){t.font=`10px ${$t}`,t.fillStyle=o.dim;const y=Cc(t,e.note,h);y.forEach((M,I)=>t.fillText(M,kt,f+10+I*14)),f+=y.length*14+10}if(e.items.length){let I=kt;for(const U of e.items){const z=U.side==="left"?o.left:U.side==="right"?o.right:o.neutral,Y=U.side==="left"?e.sideLetters[0]:U.side==="right"?e.sideLetters[1]:"";t.font=`700 10px ${$t}`;const $=t.measureText(U.label).width;t.font=`700 8px ${$t}`;const q=Y?t.measureText(Y).width+6:0;t.font=`10px ${$t}`;const Q=U.value?t.measureText(U.value).width:0,V=7+$+(Y?4+q:0)+(U.value?4+Q:0)+7;I+V>s-kt&&I>kt&&(I=kt,f+=23),wo(t,I,f,V,18,4),t.fillStyle=o.surface,t.fill(),t.strokeStyle=o.border,t.lineWidth=1,t.stroke(),t.fillStyle=z,t.fillRect(I,f+1,2,16);let ie=I+7;t.font=`700 10px ${$t}`,t.fillStyle=o.text,t.fillText(U.label,ie,f+12.5),ie+=$+4,Y&&(t.font=`700 8px ${$t}`,t.fillStyle=z,t.fillText(Y,ie+3,f+12),ie+=q+4),U.value&&(t.font=`10px ${$t}`,t.fillStyle=U.tone==="up"?o.right:U.tone==="down"?o.left:o.dim,t.fillText(U.value,ie,f+12.5)),I+=V+5}f+=18}else if(e.emptyText){t.font=`10px ${$t}`,t.fillStyle=o.dim;const y=Cc(t,e.emptyText,h);y.forEach((M,I)=>t.fillText(M,kt,f+10+I*14)),f+=y.length*14}return f+kt}const kE=di({__name:"CathodeGauge",props:{theme:{default:"none"},curvature:{default:10},scanlines:{type:Boolean,default:!0},glow:{type:Boolean,default:!0},magnify:{type:Boolean,default:!1},value:{},min:{default:-1},max:{default:1},readout:{},stance:{},sub:{},leftLabel:{default:"−"},rightLabel:{default:"+"},sideLetters:{default:()=>["−","+"]},marks:{default:()=>[]},meter:{default:null},caption:{},note:{},items:{default:()=>[]},emptyText:{},colors:{},animate:{type:Boolean,default:!0}},setup(n){const e=n,t=Ee(null),i=Ee(null),s=()=>(e.min+e.max)/2,r=Ee(e.animate?s():e.value);let o=0;function a(){if(cancelAnimationFrame(o),!e.animate){r.value=e.value,p();return}const I=()=>{const U=e.value-r.value;if(Math.abs(U)<.004){r.value=e.value,p();return}r.value+=U*.18,p(),o=requestAnimationFrame(I)};o=requestAnimationFrame(I)}Qe(()=>e.value,a);let l=null,c=!1;function u(){if(l){try{l.forceContextLoss()}catch{}try{l.dispose()}catch{}l=null}}let h,f;const m=new is({paint:(I,{dpr:U,glow:z})=>sg(I,{dpr:U,theme:e.theme,colors:e.colors,glow:z,shown:r.value,value:e.value,min:e.min,max:e.max,readout:e.readout,stance:e.stance,sub:e.sub,leftLabel:e.leftLabel,rightLabel:e.rightLabel,sideLetters:e.sideLetters,marks:e.marks,meter:e.meter,caption:e.caption,note:e.note,items:e.items,emptyText:e.emptyText})});function v(){if(!(!i.value||!t.value)){try{l=new rr({canvas:i.value,antialias:!1,alpha:!0})}catch{c=!0}if(!c&&!l.getContext()&&(l.dispose(),l=null,c=!0),c){_();return}l.setPixelRatio(1),l.setClearColor(0,0),h=new or,f=new Rs(-1,1,1,-1,0,1),h.add(new Ot(new un(2,2),m.material)),_()}}function _(){if(!t.value||!l&&!c)return;const I=t.value.clientWidth,U=t.value.clientHeight;m.resize(I,U)&&(l?(l.setPixelRatio(m.dpr),l.setSize(I,U)):i.value&&(i.value.width=m.canvas.width,i.value.height=m.canvas.height,i.value.style.width=I+"px",i.value.style.height=U+"px"),p())}function p(){if(!m.canvas.width)return;if(c){if(!i.value)return;m.paintOnly(!1);const U=i.value.getContext("2d");U&&(U.setTransform(1,0,0,1,0,0),U.clearRect(0,0,i.value.width,i.value.height),U.drawImage(m.canvas,0,0));return}if(!l)return;const I=e.theme==="paper";m.setLook({curvature:e.curvature,scanlines:e.scanlines&&!I,vignette:!I,magnify:e.magnify}),m.syncUniforms(),m.paint(e.glow),l.render(h,f)}Qe(()=>[e.theme,e.curvature,e.scanlines,e.glow,e.readout,e.stance,e.sub,e.leftLabel,e.rightLabel,e.sideLetters,e.marks,e.meter,e.caption,e.note,e.items,e.emptyText,e.colors,e.min,e.max],()=>p(),{deep:!0}),Qe(()=>e.magnify,I=>{I||m.setLens(null),p()});function d(I){!e.magnify||!i.value||(m.setLens(ea(I,i.value)),p())}function x(){m.setLens(null),p()}let S=null,g=null,A=0;const T=Xi("cathodeResetTick",Ee(0));Qe(T,()=>E());function E(){cancelAnimationFrame(A),A=requestAnimationFrame(_)}function P(I){I.preventDefault()}function y(){l==null||l.dispose(),l=null,c=!1,v(),p()}Nn(()=>{Mn(()=>{var I;v(),i.value&&(i.value.addEventListener("webglcontextlost",P),i.value.addEventListener("webglcontextrestored",y)),t.value&&(S=new ResizeObserver(()=>_()),S.observe(t.value),g=new IntersectionObserver(U=>{U.some(z=>z.isIntersecting)&&E()}),g.observe(t.value)),window.addEventListener("resize",E),(I=window.visualViewport)==null||I.addEventListener("resize",E),a()})}),Jn(()=>{var I,U,z;cancelAnimationFrame(o),cancelAnimationFrame(A),(I=i.value)==null||I.removeEventListener("webglcontextlost",P),(U=i.value)==null||U.removeEventListener("webglcontextrestored",y),S==null||S.disconnect(),g==null||g.disconnect(),window.removeEventListener("resize",E),(z=window.visualViewport)==null||z.removeEventListener("resize",E),u(),m.dispose()});const M=at(()=>({background:(pl[e.theme]??pl.none).bg}));return(I,U)=>(it(),yt("div",{ref_key:"wrapEl",ref:t,class:"cathode-gauge-wrap",style:Hn(M.value)},[Ue("canvas",{ref_key:"canvasEl",ref:i,class:"cathode-gauge-canvas",onMousemove:d,onMouseleave:x},null,544)],4))}}),zE=pi(kE,[["__scopeId","data-v-6c2fc3b2"]]),Ld={type:"change"},Th={type:"start"},rg={type:"end"},Ia=new mh,Id=new bi,HE=Math.cos(70*Uu.DEG2RAD),qt=new J,Rn=2*Math.PI,Rt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Rc=1e-6;class VE extends lw{constructor(e,t=null){super(e,t),this.state=Rt.NONE,this.enabled=!0,this.target=new J,this.cursor=new J,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Hr.ROTATE,MIDDLE:Hr.DOLLY,RIGHT:Hr.PAN},this.touches={ONE:Lr.ROTATE,TWO:Lr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new J,this._lastQuaternion=new Ai,this._lastTargetPosition=new J,this._quat=new Ai().setFromUnitVectors(e.up,new J(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new bd,this._sphericalDelta=new bd,this._scale=1,this._panOffset=new J,this._rotateStart=new rt,this._rotateEnd=new rt,this._rotateDelta=new rt,this._panStart=new rt,this._panEnd=new rt,this._panDelta=new rt,this._dollyStart=new rt,this._dollyEnd=new rt,this._dollyDelta=new rt,this._dollyDirection=new J,this._mouse=new rt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=WE.bind(this),this._onPointerDown=GE.bind(this),this._onPointerUp=XE.bind(this),this._onContextMenu=JE.bind(this),this._onMouseWheel=qE.bind(this),this._onKeyDown=jE.bind(this),this._onTouchStart=KE.bind(this),this._onTouchMove=ZE.bind(this),this._onMouseDown=YE.bind(this),this._onMouseMove=$E.bind(this),this._interceptControlDown=QE.bind(this),this._interceptControlUp=eT.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ld),this.update(),this.state=Rt.NONE}update(e=null){const t=this.object.position;qt.copy(t).sub(this.target),qt.applyQuaternion(this._quat),this._spherical.setFromVector3(qt),this.autoRotate&&this.state===Rt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Rn:i>Math.PI&&(i-=Rn),s<-Math.PI?s+=Rn:s>Math.PI&&(s-=Rn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(qt.setFromSpherical(this._spherical),qt.applyQuaternion(this._quatInverse),t.copy(this.target).add(qt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=qt.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new J(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new J(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=qt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ia.origin.copy(this.object.position),Ia.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ia.direction))<HE?this.object.lookAt(this.target):(Id.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ia.intersectPlane(Id,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Rc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Rc||this._lastTargetPosition.distanceToSquared(this.target)>Rc?(this.dispatchEvent(Ld),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Rn/60*this.autoRotateSpeed*e:Rn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){qt.setFromMatrixColumn(t,0),qt.multiplyScalar(-e),this._panOffset.add(qt)}_panUp(e,t){this.screenSpacePanning===!0?qt.setFromMatrixColumn(t,1):(qt.setFromMatrixColumn(t,0),qt.crossVectors(this.object.up,qt)),qt.multiplyScalar(e),this._panOffset.add(qt)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;qt.copy(s).sub(this.target);let r=qt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Rn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Rn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Rn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Rn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new rt,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function GE(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function WE(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function XE(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(rg),this.state=Rt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function YE(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Hr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Rt.DOLLY;break;case Hr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Rt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Rt.ROTATE}break;case Hr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Rt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Rt.PAN}break;default:this.state=Rt.NONE}this.state!==Rt.NONE&&this.dispatchEvent(Th)}function $E(n){switch(this.state){case Rt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Rt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Rt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function qE(n){this.enabled===!1||this.enableZoom===!1||this.state!==Rt.NONE||(n.preventDefault(),this.dispatchEvent(Th),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(rg))}function jE(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function KE(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Lr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Rt.TOUCH_ROTATE;break;case Lr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Rt.TOUCH_PAN;break;default:this.state=Rt.NONE}break;case 2:switch(this.touches.TWO){case Lr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Rt.TOUCH_DOLLY_PAN;break;case Lr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Rt.TOUCH_DOLLY_ROTATE;break;default:this.state=Rt.NONE}break;default:this.state=Rt.NONE}this.state!==Rt.NONE&&this.dispatchEvent(Th)}function ZE(n){switch(this._trackPointer(n),this.state){case Rt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Rt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Rt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Rt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Rt.NONE}}function JE(n){this.enabled!==!1&&n.preventDefault()}function QE(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function eT(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const tT={bg:"#0d1520",border:"#2a3a50",text:"#c0d0e0",muted:"#6a7f96",accent:"#40a0f0",hover:"rgba(255,255,255,0.07)",divider:"#1e2a3a"},nT=-40,iT=40,Ua=2,Yt=188,zn=26,Pn=24,vi=30,og=24,Bi=zn+Pn*3+vi+og,Pc="11px system-ui, -apple-system, sans-serif",Ht=22,Rr=10;class Ur{constructor(e,t={}){Oe(this,"mesh");Oe(this,"panel",null);Oe(this,"canvas",document.createElement("canvas"));Oe(this,"texture");Oe(this,"colors");Oe(this,"display",{curvature:0,scanlines:!1,glow:!1,magnify:!1});Oe(this,"hover",null);this.ppu=e,this.colors={...tT,...t};const i=Math.min(window.devicePixelRatio||1,2);this.canvas.width=Math.round(Yt*i),this.canvas.height=Math.round(Bi*i),this.texture=new ji(this.canvas),this.texture.colorSpace=ln,this.mesh=new Ot(new un(Yt/e,Bi/e),new Jr({map:this.texture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.mesh.renderOrder=1e6,this.mesh.visible=!1}get isOpen(){return!!this.panel}setColors(e){this.colors={...this.colors,...e},this.panel&&this.draw()}open(e,t,i,s){this.close(),this.panel=e,this.display={...s},this.hover=null;const r=e.content.width,o=e.content.height,a=Math.max(4,Math.min(t,r-Yt-4)),l=Math.max(4,Math.min(i,o-Bi-4));this.mesh.position.set((a+Yt/2-r/2)/this.ppu,(o/2-(l+Bi/2))/this.ppu,.02),e.group.add(this.mesh),this.mesh.visible=!0,this.draw()}close(){this.panel&&(this.panel.group.remove(this.mesh),this.mesh.visible=!1,this.panel=null,this.hover=null)}update(e){this.display={...e},this.draw()}setHover(e){e!==this.hover&&(this.hover=e,this.draw())}rowAtUV(e,t){const i=e*Yt,r=(1-t)*Bi-zn;if(r<0)return null;if(r<Pn*3)return["scanlines","glow","magnify"][Math.floor(r/Pn)];if(r-Pn*3<vi){if(i>=Yt-Rr-Ht)return"curve+";if(i>=Yt-Rr-Ht-54-Ht&&i<Yt-Rr-Ht-54)return"curve-"}return null}static rowCentre(e){switch(e){case"scanlines":return{x:90,y:zn+Pn*.5};case"glow":return{x:90,y:zn+Pn*1.5};case"magnify":return{x:90,y:zn+Pn*2.5};case"curve-":return{x:Yt-Rr-Ht-54-Ht/2,y:zn+Pn*3+vi/2};case"curve+":return{x:Yt-Rr-Ht/2,y:zn+Pn*3+vi/2}}}draw(){var c;const e=Math.min(window.devicePixelRatio||1,2),t=this.colors,i=this.canvas.getContext("2d");i.setTransform(e,0,0,e,0,0),i.clearRect(0,0,Yt,Bi),i.fillStyle=t.bg,i.fillRect(0,0,Yt,Bi),i.strokeStyle=t.border,i.lineWidth=1,i.strokeRect(.5,.5,Yt-1,Bi-1),i.textBaseline="middle",i.fillStyle=t.muted,i.font="bold 9px system-ui, -apple-system, sans-serif",i.letterSpacing="1px",i.textAlign="left",i.fillText("DISPLAY",10,zn/2),i.letterSpacing="0px",i.font="9px system-ui, -apple-system, sans-serif",i.textAlign="right",i.fillText(`curve: ${this.display.curvature}`,Yt-10,zn/2),i.strokeStyle=t.divider,i.beginPath(),i.moveTo(0,zn-.5),i.lineTo(Yt,zn-.5),i.stroke(),[["scanlines","Scan lines",this.display.scanlines],["glow","Glow",this.display.glow],["magnify","Magnify (hover lens)",this.display.magnify]].forEach(([u,h,f],m)=>{const v=zn+m*Pn;this.hover===u&&(i.fillStyle=t.hover,i.fillRect(1,v,Yt-2,Pn));const _=10,p=v+(Pn-12)/2;i.strokeStyle=f?t.accent:t.muted,i.lineWidth=1.2,i.strokeRect(_+.5,p+.5,11,11),f&&(i.lineWidth=1.8,i.lineCap="round",i.beginPath(),i.moveTo(_+3,p+6.5),i.lineTo(_+5.5,p+9),i.lineTo(_+9.5,p+3.5),i.stroke()),i.fillStyle=t.text,i.font=Pc,i.textAlign="left",i.fillText(h,30,v+Pn/2)});const r=zn+Pn*3;i.strokeStyle=t.divider,i.lineWidth=1,i.beginPath(),i.moveTo(0,r+.5),i.lineTo(Yt,r+.5),i.stroke(),i.fillStyle=t.text,i.font=Pc,i.textAlign="left",i.fillText("Bend",10,r+vi/2);const o=(u,h,f)=>{const m=r+(vi-Ht)/2;this.hover===u&&(i.fillStyle=t.hover,i.fillRect(h,m,Ht,Ht)),i.strokeStyle=this.hover===u?t.accent:t.border,i.lineWidth=1,i.strokeRect(h+.5,m+.5,Ht-1,Ht-1),i.strokeStyle=t.text,i.lineWidth=1.6,i.lineCap="round",i.beginPath(),i.moveTo(h+6,m+Ht/2),i.lineTo(h+Ht-6,m+Ht/2),f&&(i.moveTo(h+Ht/2,m+6),i.lineTo(h+Ht/2,m+Ht-6)),i.stroke()},a=Yt-Rr-Ht,l=a-54-Ht;o("curve-",l,!1),o("curve+",a,!0),i.fillStyle=t.text,i.font=Pc,i.textAlign="center",i.fillText(String(this.display.curvature),l+Ht+27,r+vi/2),i.strokeStyle=t.divider,i.beginPath(),i.moveTo(0,r+vi+.5),i.lineTo(Yt,r+vi+.5),i.stroke(),i.fillStyle=t.muted,i.font="9px system-ui, -apple-system, sans-serif",i.textAlign="left",i.fillText("Cmd+Shift +/−  bends the hovered panel",10,r+vi+og/2),this.texture.needsUpdate=!0,(c=this.panel)==null||c.invalidate()}dispose(){this.close(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.texture.dispose()}}Oe(Ur,"width",Yt),Oe(Ur,"height",Bi);const Ud={bg:"#08130e",bgFocused:"#0f2a1d",line:"#2f6b4c",lineFocused:"#6ee7a7",text:"#6fae8f",textFocused:"#b6f5d2",box:"#2f6b4c",boxFocused:"#3f8f6b",accent:"#6ee7a7",accentText:"#d5fbe6"},In=26,Fa=20,Na=18,Oa=4,Ba=8,js=16,Fd="11px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",Nd=4,sT={w:240,h:160},rT={w:1600,h:1e3};class oT{constructor(e,t){Oe(this,"id");Oe(this,"content");Oe(this,"group",new qs);Oe(this,"body");Oe(this,"bar");Oe(this,"glow");Oe(this,"_display",{curvature:0,scanlines:!0,glow:!0,magnify:!1});Oe(this,"dirty",!0);Oe(this,"barDirty",!0);Oe(this,"_title");Oe(this,"controls");Oe(this,"resizable");Oe(this,"minSize");Oe(this,"maxSize");Oe(this,"_grip",null);Oe(this,"_minimized",!1);Oe(this,"_maximized",!1);Oe(this,"hoverControl",null);Oe(this,"hoverAction",null);Oe(this,"_actions",[]);Oe(this,"barCanvas",document.createElement("canvas"));Oe(this,"barTexture");var l,c,u,h,f;this.stage=e,this.id=t.id,this._title=t.title??t.id,this.controls=t.controls??[],this._actions=(t.actions??[]).map(m=>({...m})),this.content=t.content,this.resizable=!!t.resizable&&typeof t.content.resize=="function",this.minSize=t.minSize??sT,this.maxSize=t.maxSize??rT,this.glow=t.glow??!0;const i=t.content.surface;if(i.mode!=="world")throw new Error("CathodeStage3D panels need a CathodeSurface created with mode: 'world'");const s=e.pxPerUnit,r=t.content.width/s,o=t.content.height/s,a=In/s;if(this.body=new Ot(new un(r,o),i.material),this.barTexture=new ji(this.barCanvas),this.barTexture.colorSpace=ln,this.bar=new Ot(new un(r,a),new Jr({map:this.barTexture,toneMapped:!1})),this.bar.position.y=o/2+a/2,this.group.add(this.body,this.bar),this.body.userData.panel=this,this.bar.userData.panel=this,this.resizable){const m=js/s,v=document.createElement("canvas");v.width=v.height=32;const _=v.getContext("2d");_.strokeStyle="#6ee7a7",_.lineWidth=3,_.lineCap="round",_.beginPath();for(const d of[10,18,26])_.moveTo(30,d),_.lineTo(d,30);_.stroke();const p=new ji(v);p.colorSpace=ln,this._grip=new Ot(new un(m,m),new Jr({map:p,transparent:!0,opacity:.55,depthWrite:!1,toneMapped:!1})),this.group.add(this._grip),this.placeGrip()}t.visible===!1&&(this.group.visible=!1),t.minimized&&(this._minimized=!0,this.body.visible=!1),t.position&&this.group.position.set(...t.position),this.group.rotation.y=t.rotationY??0,t.look&&i.setLook(t.look),this._display={curvature:((l=t.look)==null?void 0:l.curvature)??0,scanlines:((c=t.look)==null?void 0:c.scanlines)??!0,glow:this.glow,magnify:((u=t.look)==null?void 0:u.magnify)??!1},i.resize(t.content.width,t.content.height,window.devicePixelRatio||1),(f=(h=t.content).attach)==null||f.call(h,()=>this.invalidate())}get grip(){return this._grip}get title(){return this._title}setTitle(e){e!==this._title&&(this._title=e,this.invalidateBar())}placeGrip(){if(!this.grip)return;const e=this.stage.pxPerUnit;this.grip.position.set((this.content.width-js)/2/e,-(this.content.height-js)/2/e,.003),this.grip.visible=!this._minimized}setHoverGrip(e){this.grip&&(this.grip.material.opacity=e?1:.55,this.stage.invalidate())}resize(e,t){if(!this.resizable||(e=Math.round(Math.min(this.maxSize.w,Math.max(this.minSize.w,e))),t=Math.round(Math.min(this.maxSize.h,Math.max(this.minSize.h,t))),e===this.content.width&&t===this.content.height))return!1;this.content.resize(e,t),this.content.surface.resize(e,t,window.devicePixelRatio||1);const i=this.stage.pxPerUnit,s=In/i;return this.body.geometry.dispose(),this.body.geometry=new un(e/i,t/i),this.bar.geometry.dispose(),this.bar.geometry=new un(e/i,s),this.bar.position.y=t/i/2+s/2,this.placeGrip(),this.dirty=!0,this.barDirty=!0,this.stage.invalidate(),!0}get minimized(){return this._minimized}get maximized(){return this._maximized}setMinimized(e){this._minimized!==e&&(this._minimized=e,this.body.visible=!e,this.grip&&(this.grip.visible=!e),this.invalidateBar(),e||this.invalidate())}setMaximized(e){this._maximized!==e&&(this._maximized=e,this.invalidateBar())}setHoverControl(e,t=null){this.hoverControl===e&&this.hoverAction===t||(this.hoverControl=e,this.hoverAction=t,this.invalidateBar())}get actions(){return this._actions.map(e=>({...e}))}setActions(e){e.length===this._actions.length&&e.every((i,s)=>i.id===this._actions[s].id&&i.label===this._actions[s].label&&!!i.active==!!this._actions[s].active)||(this._actions=e.map(i=>({...i})),this.invalidateBar())}controlsLeft(){return this.controls.length?this.content.width-Ba-this.controls.length*(Fa+Oa)+Oa:this.content.width-Ba}actionRects(){if(!this._actions.length)return[];const e=this.barCanvas.getContext("2d");e.font=Fd;const t=this._actions.map(r=>Math.ceil(e.measureText(r.label).width)+14),i=t.reduce((r,o)=>r+o,0)+(t.length-1)*Nd;let s=this.controlsLeft()-10-i;return this._actions.map((r,o)=>{const a={id:r.id,x:s,y:(In-Na)/2-1,w:t[o],h:Na};return s+=t[o]+Nd,a})}controlRect(e){const t=this.controls.indexOf(e);if(t<0)return null;const i=this.controls.length;return{x:this.content.width-Ba-(i-t)*Fa-(i-1-t)*Oa,y:(In-Na)/2-1,w:Fa,h:Na}}controlAt(e,t){for(const i of this.controls){const s=this.controlRect(i);if(e>=s.x&&e<=s.x+s.w&&t>=s.y&&t<=s.y+s.h)return i}return null}actionAt(e,t){for(const i of this.actionRects())if(e>=i.x&&e<=i.x+i.w&&t>=i.y&&t<=i.y+i.h)return i.id;return null}get visible(){return this.group.visible}setVisible(e){this.group.visible!==e&&(this.group.visible=e,e?this.invalidate():this.stage.invalidate())}invalidate(){this.dirty=!0,this.stage.invalidate()}invalidateBar(){this.barDirty=!0,this.stage.invalidate()}setLook(e){this.content.surface.setLook(e);const t=this._display;e.curvature!==void 0&&(t.curvature=e.curvature),e.scanlines!==void 0&&(t.scanlines=e.scanlines),e.magnify!==void 0&&(t.magnify=e.magnify),this.invalidate()}get display(){return{...this._display}}setDisplay(e){this._display={...this._display,...e};const t=this._display;this.content.surface.setLook({curvature:t.curvature,scanlines:t.scanlines,magnify:t.magnify}),this.glow=t.glow,t.magnify||this.content.surface.setLens(null),this.invalidate()}setPosition(e,t,i){this.group.position.set(e,t,i),this.stage.invalidate()}setRotationY(e){this.group.rotation.y=e,this.stage.invalidate()}paintIfDirty(){if(!this.group.visible)return;const e=this.content.surface;this.dirty&&(e.syncUniforms(),e.paint(this.glow),this.dirty=!1),this.barDirty&&(this.drawBar(),this.barDirty=!1)}drawBar(){const e=Math.min(window.devicePixelRatio||1,2),t=this.content.width,i=In,s=this.barCanvas;(s.width!==Math.round(t*e)||s.height!==Math.round(i*e))&&(s.width=Math.round(t*e),s.height=Math.round(i*e),this.barTexture.dispose(),this.barTexture=new ji(s),this.barTexture.colorSpace=ln,this.bar.material.map=this.barTexture,this.bar.material.needsUpdate=!0);const r=s.getContext("2d");r.setTransform(e,0,0,e,0,0);const o=this.stage.focusedId===this.id,a=this.stage.barColors,l=this.stage.barStyle==="cockpit";r.fillStyle=o?a.bgFocused:a.bg,r.fillRect(0,0,t,i),r.fillStyle=o?a.lineFocused:a.line,r.fillRect(0,i-2,t,2),r.textBaseline="middle",r.font="12px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";const c=this.actionRects(),u=l?23:10,h=c.length?c[0].x-8-u:this.controls.length?t-10-(Ba+this.controls.length*(Fa+Oa))-(u-10):t-10-u;l?(r.save(),r.fillStyle=a.accent,r.shadowColor=a.accent,r.shadowBlur=4,r.beginPath(),r.arc(12.5,i/2-1,2.5,0,Math.PI*2),r.fill(),r.restore(),r.font="bold 9px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",r.letterSpacing="1.26px",r.fillStyle=(o?a.titleFocused:a.title)??(o?a.textFocused:a.text),r.fillText(this._title.toUpperCase(),u,i/2-1,Math.max(20,h)),r.letterSpacing="0px"):(r.fillStyle=o?a.textFocused:a.text,r.fillText(this._title,u,i/2-1,Math.max(20,h))),this.drawActions(r,o,c),this.drawControls(r,o),this.barTexture.needsUpdate=!0}drawActions(e,t,i){const s=this.stage.barColors;e.font=Fd,e.textAlign="center",e.textBaseline="middle",this._actions.forEach((r,o)=>{const a=i[o];r.active?this.fillAlpha(e,s.accent,.28,a):this.hoverAction===r.id&&this.fillAlpha(e,s.accent,.14,a),e.strokeStyle=r.active?s.accent:t?s.boxFocused:s.box,e.lineWidth=1,e.strokeRect(a.x+.5,a.y+.5,a.w-1,a.h-1),e.fillStyle=r.active?s.accentText:t?s.textFocused:s.text,e.fillText(r.label,a.x+a.w/2,a.y+a.h/2+.5)}),e.textAlign="left"}fillAlpha(e,t,i,s){const r=/^#([0-9a-f]{6})$/i.exec(t);if(r){const o=parseInt(r[1],16);e.fillStyle=`rgba(${o>>16&255},${o>>8&255},${o&255},${i})`,e.fillRect(s.x,s.y,s.w,s.h);return}e.save(),e.globalAlpha=i,e.fillStyle=t,e.fillRect(s.x,s.y,s.w,s.h),e.restore()}drawControls(e,t){const i=this.stage.barColors;for(const s of this.controls){const r=this.controlRect(s);this.hoverControl===s&&this.fillAlpha(e,i.accent,.2,r),e.strokeStyle=t?i.textFocused:i.text,e.lineWidth=1.4;const o=r.x+r.w/2,a=r.y+r.h/2;e.beginPath(),s==="info"?(e.arc(o,a,6,0,Math.PI*2),e.moveTo(o,a-.5),e.lineTo(o,a+3),e.moveTo(o,a-3.2),e.lineTo(o,a-2.6)):s==="close"?(e.moveTo(o-4,a-4),e.lineTo(o+4,a+4),e.moveTo(o+4,a-4),e.lineTo(o-4,a+4)):s==="minimize"?this._minimized?(e.moveTo(o-5,a),e.lineTo(o+5,a),e.moveTo(o,a-5),e.lineTo(o,a+5)):(e.moveTo(o-5,a+3),e.lineTo(o+5,a+3)):this._maximized?(e.rect(o-5,a-2,7,6),e.moveTo(o-2,a-2),e.lineTo(o-2,a-5),e.lineTo(o+5,a-5),e.lineTo(o+5,a+1),e.lineTo(o+2,a+1)):e.rect(o-5,a-4,10,8),e.stroke()}}dispose(){var e,t,i;if(this.body.geometry.dispose(),this.bar.geometry.dispose(),this.bar.material.dispose(),this.barTexture.dispose(),this.grip){this.grip.geometry.dispose();const s=this.grip.material;(e=s.map)==null||e.dispose(),s.dispose()}(i=(t=this.content).dispose)==null||i.call(t)}}class aT{constructor(e){Oe(this,"renderer");Oe(this,"scene",new or);Oe(this,"camera");Oe(this,"canvas");Oe(this,"panels",new Map);Oe(this,"pxPerUnit");Oe(this,"focusedId",null);Oe(this,"barColors",{...Ud});Oe(this,"barStyle","plain");Oe(this,"controls",null);Oe(this,"ray",new Im);Oe(this,"ndc",new rt);Oe(this,"raf",0);Oe(this,"rendering",!1);Oe(this,"raiseCounter",0);Oe(this,"hovered",null);Oe(this,"pressed",null);Oe(this,"dragging",null);Oe(this,"suppressClick",!1);Oe(this,"menu",null);Oe(this,"lensPanel",null);Oe(this,"resizeObserver");Oe(this,"disposers",[]);Oe(this,"lastCursor","");Oe(this,"passThrough");Oe(this,"swallowClick",!1);Oe(this,"pressedControl",null);Oe(this,"resizing",null);Oe(this,"hoverGrip",null);Oe(this,"hoverBar",null);Oe(this,"cancelFly",null);Oe(this,"expandedState",null);this.o=e,this.pxPerUnit=e.pxPerUnit??360,this.passThrough=!!e.passThrough,this.renderer=new rr({antialias:!0,alpha:!!e.transparent}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setClearColor(e.background??329738,e.transparent?0:1),this.canvas=this.renderer.domElement,this.passThrough||(this.canvas.tabIndex=0),this.canvas.style.cssText="display:block;width:100%;height:100%;outline:none;touch-action:none"+(this.passThrough?";pointer-events:none":""),e.container.appendChild(this.canvas),this.camera=new $n(e.fov??45,1,e.near??.05,e.far??100);const t=e.cameraPosition??[0,.1,3.4];this.camera.position.set(...t),this.camera.lookAt(0,0,0),e.controls&&(this.controls=e.controls(this.camera,this.canvas),this.controls.addEventListener("change",()=>this.invalidate()));const i=this.passThrough?e.inputTarget??document:this.canvas;this.on(i,"pointerdown",s=>this.onPointerDown(s),{capture:!0}),this.on(i,"pointermove",s=>this.onPointerMove(s)),this.passThrough||this.on(this.canvas,"pointerleave",()=>this.setHover(null)),this.on(window,"pointerup",s=>this.onPointerUp(s)),this.on(window,"pointercancel",s=>this.onPointerUp(s)),this.on(i,"click",s=>this.onClick(s),{capture:this.passThrough}),this.on(i,"wheel",s=>this.onWheel(s),{capture:!0,passive:!1}),this.on(this.passThrough?window:this.canvas,"keydown",s=>this.onKey(s)),e.barColors&&(this.barColors={...Ud,...e.barColors}),e.barStyle&&(this.barStyle=e.barStyle),e.displayMenu&&(this.menu=new Ur(this.pxPerUnit,typeof e.displayMenu=="object"?e.displayMenu.colors:{}),this.on(i,"contextmenu",s=>this.onContextMenu(s),{capture:!0})),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e.container),this.resize()}on(e,t,i,s){e.addEventListener(t,i,s),this.disposers.push(()=>e.removeEventListener(t,i,s))}setCameraPose(e){var t,i;this.camera.position.set(...e.position),this.camera.lookAt(...e.target),this.camera.updateMatrixWorld(!0),(i=(t=this.controls)==null?void 0:t.target)==null||i.set(...e.target),this.invalidate()}facingPose(e,t={}){const i=this.panels.get(e);if(!i)return null;i.group.updateWorldMatrix(!0,!0);const s=this.pxPerUnit,r=i.content.height/s,o=In/s,a=i.content.width/s,l=r/2+o,c=i.minimized?r/2:-r/2,u=l-c,h=i.body.localToWorld(new J(0,(l+c)/2,0)),f=new J(0,0,1).applyQuaternion(i.group.getWorldQuaternion(new Ai)),m=Math.tan(Uu.degToRad(this.camera.fov/2)),v=Math.max(u/2/m,a/2/(m*this.camera.aspect))*(1+(t.margin??.12)),_=h.clone().addScaledVector(f,v);return{position:[_.x,_.y,_.z],target:[h.x,h.y,h.z]}}framePose(e,t={}){const i=(e??[...this.panels.keys()]).map(T=>this.panels.get(T)).filter(T=>!!T);if(!i.length)return null;const s=this.pxPerUnit,r=In/s,o=new J;for(const T of i)T.group.updateWorldMatrix(!0,!0),o.add(new J(0,0,1).applyQuaternion(T.group.getWorldQuaternion(new Ai)));o.normalize(),isFinite(o.x)||o.set(0,0,1);const a=new J().crossVectors(new J(0,1,0),o);a.lengthSq()<1e-6&&a.set(1,0,0),a.normalize();const l=new J().crossVectors(o,a).normalize();let c=1/0,u=-1/0,h=1/0,f=-1/0,m=0,v=0;for(const T of i){const E=T.content.width/s,P=T.content.height/s,y=P/2+r,M=T.minimized?P/2:-P/2;for(const[I,U]of[[-E/2,M],[E/2,M],[-E/2,y],[E/2,y]]){const z=T.body.localToWorld(new J(I,U,0)),Y=z.dot(a),$=z.dot(l);c=Math.min(c,Y),u=Math.max(u,Y),h=Math.min(h,$),f=Math.max(f,$),m+=z.dot(o),v++}}const _=1+(t.margin??.08),p=(u-c)*_,d=(f-h)*_,x=Math.tan(Uu.degToRad(this.camera.fov/2)),S=Math.max(d/2/x,p/2/(x*this.camera.aspect),t.minDistance??0),g=a.clone().multiplyScalar((c+u)/2).addScaledVector(l,(h+f)/2).addScaledVector(o,m/v),A=g.clone().addScaledVector(o,S);return{position:[A.x,A.y,A.z],target:[g.x,g.y,g.z]}}flyTo(e,t=550){var s;if((s=this.cancelFly)==null||s.call(this),t<=0)return this.setCameraPose(e),Promise.resolve();const i=this.getCameraPose();return new Promise(r=>{const o=performance.now();let a=0;this.cancelFly=()=>{cancelAnimationFrame(a),this.cancelFly=null,r()};const l=c=>{const u=Math.min(1,(c-o)/t),h=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2,f=(m,v)=>[m[0]+(v[0]-m[0])*h,m[1]+(v[1]-m[1])*h,m[2]+(v[2]-m[2])*h];this.setCameraPose({position:f(i.position,e.position),target:f(i.target,e.target)}),u<1?a=requestAnimationFrame(l):(this.cancelFly=null,r())};a=requestAnimationFrame(l)})}getCameraPose(){const e=this.camera.position,t=this.camera.getWorldDirection(new J).add(e);return{position:[e.x,e.y,e.z],target:[t.x,t.y,t.z]}}footprint(e){const t=this.pxPerUnit,i=e.content.width/t,s=e.content.height/t,r=In/t,o=s/2+r,a=e.minimized?s/2:-s/2;return{x0:e.group.position.x-i/2,x1:e.group.position.x+i/2,y0:e.group.position.y+a,y1:e.group.position.y+o}}freeSpot(e,t={}){const i=this.pxPerUnit,s=(t.gap??24)/i,r=e.w/i,o=(e.h+In)/i,a=[...this.panels.values()].filter(g=>g.group.visible).map(g=>this.footprint(g)),l=[...this.panels.values()].map(g=>g.group.position.z),c=l.length?l.reduce((g,A)=>g+A,0)/l.length:0,u=(g,A)=>[g+r/2,A-In/i-e.h/i/2,c];if(!a.length)return{position:[0,0,0]};const h=a.reduce((g,A)=>({x0:Math.min(g.x0,A.x0),x1:Math.max(g.x1,A.x1),y0:Math.min(g.y0,A.y0),y1:Math.max(g.y1,A.y1)}),{x0:1/0,x1:-1/0,y0:1/0,y1:-1/0}),f=t.near?this.panels.get(t.near):void 0,m=f?(()=>{const g=this.footprint(f);return{x:(g.x0+g.x1)/2,y:(g.y0+g.y1)/2}})():{x:(h.x0+h.x1)/2,y:(h.y0+h.y1)/2},v=[],_=["right","below","left","above"],p=g=>_.indexOf(t.prefer??"right")===_.indexOf(g)?0:1+(_.indexOf(g)-_.indexOf(t.prefer??"right")+4)%4*.01;for(const g of[...a,h]){const A=[g.x0,(g.x0+g.x1)/2-r/2,g.x1-r],T=[g.y1,(g.y0+g.y1)/2+o/2,g.y0+o];for(const E of T)v.push({x0:g.x1+s,y1:E,rank:p("right")}),v.push({x0:g.x0-s-r,y1:E,rank:p("left")});for(const E of A)v.push({x0:E,y1:g.y0-s,rank:p("below")}),v.push({x0:E,y1:g.y1+s+o,rank:p("above")})}const d=g=>a.every(A=>g.x0+r+s*.999<=A.x0||g.x0>=A.x1+s*.999||g.y1-o-s*.999>=A.y1||g.y1<=A.y0-s*.999);let x=null,S=1/0;for(const g of v){if(!d(g))continue;const A=Math.hypot(g.x0+r/2-m.x,g.y1-o/2-m.y)+g.rank*.01;A<S-1e-9&&(S=A,x=g)}return{position:u(x.x0,x.y1)}}get expandedId(){var e;return((e=this.expandedState)==null?void 0:e.id)??null}expand(e,t={}){var r;const i=this.panels.get(e);if(!i)return Promise.resolve();this.expandedState?(this.expandedState.id!==e&&((r=this.panels.get(this.expandedState.id))==null||r.setMaximized(!1)),this.expandedState.id=e):this.expandedState={id:e,pose:this.getCameraPose()},i.minimized&&this.setPanelMinimized(e,!1),i.setMaximized(!0);const s=this.facingPose(e,{margin:t.margin??.03});return s?this.flyTo(s,t.ms??650):Promise.resolve()}unexpand(e,t={}){var s;const i=this.expandedState;return!i||e!==void 0&&i.id!==e?Promise.resolve():((s=this.panels.get(i.id))==null||s.setMaximized(!1),this.expandedState=null,this.flyTo(i.pose,t.ms??650))}toggleExpand(e,t={}){var i;return((i=this.expandedState)==null?void 0:i.id)===e?this.unexpand(e,t):this.expand(e,t)}addPopup(e,t={}){const i=this.freeSpot({w:e.content.width,h:e.content.height},{near:t.near,gap:t.gap,prefer:t.prefer}),s=this.addPanel({...e,position:i.position,rotationY:0,controls:e.controls??["minimize","maximize","close"]});return this.setFocus(e.id),t.zoom!==!1&&this.expand(e.id,{margin:t.margin,ms:t.ms}),s}closePanel(e,t={}){const i=this.unexpand(e,t);return this.removePanel(e),i}addPanel(e){if(this.panels.has(e.id))throw new Error(`CathodeStage3D: duplicate panel id "${e.id}"`);const t=new oT(this,e);return t.content.surface.setAnisotropy(this.renderer.capabilities.getMaxAnisotropy()),this.panels.set(e.id,t),this.scene.add(t.group),this.raise(t),this.invalidate(),t}removePanel(e){var i,s;const t=this.panels.get(e);t&&(((i=this.expandedState)==null?void 0:i.id)===e&&(this.expandedState=null),this.focusedId===e&&this.setFocus(null),this.hovered===t&&(this.hovered=null),this.pressed===t&&(this.pressed=null),this.lensPanel===t&&(this.lensPanel=null),((s=this.menu)==null?void 0:s.panel)===t&&this.menu.close(),this.scene.remove(t.group),t.dispose(),this.panels.delete(e),this.invalidate())}setPanelVisible(e,t){var s;const i=this.panels.get(e);i&&(i.setVisible(t),t||(this.focusedId===e&&this.setFocus(null),this.hovered===i&&(this.hovered=null),this.pressed===i&&(this.pressed=null),((s=this.dragging)==null?void 0:s.panel)===i&&(this.dragging=null)),this.invalidate())}setPanelMinimized(e,t){const i=this.panels.get(e);i&&(i.setMinimized(t),t&&(this.hovered===i&&(this.hovered=null),this.pressed===i&&(this.pressed=null)),this.invalidate())}setFocus(e){var s,r;if(this.focusedId===e){e&&this.raise(this.panels.get(e));return}const t=this.focusedId&&this.panels.get(this.focusedId);this.focusedId=e,t&&t.invalidateBar();const i=e?this.panels.get(e):null;i&&(this.raise(i),i.invalidateBar()),(r=(s=this.o).onFocus)==null||r.call(s,e),this.invalidate()}raise(e){e.body.renderOrder=e.bar.renderOrder=++this.raiseCounter,e.grip&&(e.grip.renderOrder=e.body.renderOrder+.5)}getLayout(){const e={};for(const[t,i]of this.panels)e[t]={x:i.group.position.x,y:i.group.position.y,z:i.group.position.z,rotY:i.group.rotation.y,visible:i.visible,minimized:i.minimized,...i.resizable?{size:{w:i.content.width,h:i.content.height}}:{}};return e}applyLayout(e){for(const[t,i]of Object.entries(e)){const s=this.panels.get(t);s&&(s.group.position.set(i.x??s.group.position.x,i.y??s.group.position.y,i.z??s.group.position.z),i.rotY!==void 0&&(s.group.rotation.y=i.rotY),i.visible!==void 0&&this.setPanelVisible(t,i.visible),i.minimized!==void 0&&this.setPanelMinimized(t,i.minimized),i.size&&s.resize(i.size.w,i.size.h))}this.invalidate()}invalidate(){this.raf||this.rendering||(this.raf=requestAnimationFrame(()=>{this.raf=0,this.frame()}))}frame(){var e;this.rendering=!0;for(const t of this.panels.values())t.paintIfDirty();(e=this.controls)==null||e.update(),this.renderer.render(this.scene,this.camera),this.rendering=!1}resize(){const e=this.o.container.clientWidth,t=this.o.container.clientHeight;!e||!t||(this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.invalidate())}setRay(e,t){const i=this.canvas.getBoundingClientRect();this.ndc.set((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1),this.ray.setFromCamera(this.ndc,this.camera)}contentAt(e,t,i){this.setRay(t,i);const s=this.ray.intersectObject(e.body)[0];return s!=null&&s.uv?e.content.surface.contentPoint(s.uv.x,s.uv.y):null}hitScaleAt(e,t,i){const s=this.contentAt(e,t-4,i),r=this.contentAt(e,t+4,i);return!s||!r?1:Math.max(1,Math.abs(r.x-s.x)/8)}pick(e,t){this.setRay(e,t);const i=[];for(const m of this.panels.values())m.visible&&(m.minimized||i.push(m.body),i.push(m.bar));const s=this.ray.intersectObjects(i,!1);if(!s.length)return null;const r=s[0].distance;let o=s[0];for(const m of s)m.distance-r<.001&&m.object.renderOrder>o.object.renderOrder&&(o=m);const a=o.object.userData.panel,l=o.object===a.bar?"bar":"body",c=l==="body"&&o.uv?a.content.surface.contentPoint(o.uv.x,o.uv.y):null,u=l==="bar"&&o.uv?a.controlAt(o.uv.x*a.content.width,(1-o.uv.y)*In):null,h=l==="bar"&&o.uv&&!u?a.actionAt(o.uv.x*a.content.width,(1-o.uv.y)*In):null,f=l==="body"&&a.resizable&&!a.minimized&&!!o.uv&&o.uv.x*a.content.width>a.content.width-js&&(1-o.uv.y)*a.content.height>a.content.height-js;return{panel:a,part:l,content:c,control:u,action:h,handle:f,uv:o.uv?{x:o.uv.x,y:o.uv.y}:null}}clientPointForContent(e,t,i){const s=this.panels.get(e);if(!s)return null;const r=s.content.surface,o=s.content.width,a=s.content.height;let l=t/o,c=1-i/a;const u=(v,_)=>r.contentPoint(v,_);for(let v=0;v<12;v++){const _=u(l,c);if(!_){l=.5+(l-.5)*.8,c=.5+(c-.5)*.8;continue}const p=_.x-t,d=_.y-i;if(Math.hypot(p,d)<.05)break;const x=1e-4,S=u(l+x,c),g=u(l,c+x);if(!S||!g)break;const A=(S.x-_.x)/x,T=(g.x-_.x)/x,E=(S.y-_.y)/x,P=(g.y-_.y)/x,y=A*P-T*E;if(Math.abs(y)<1e-9)break;l-=(P*p-T*d)/y,c-=(-E*p+A*d)/y}const h=u(l,c);if(!h||Math.hypot(h.x-t,h.y-i)>1.5)return null;s.group.updateWorldMatrix(!0,!0);const f=s.body.localToWorld(new J((l-.5)*(o/this.pxPerUnit),(c-.5)*(a/this.pxPerUnit),0));f.project(this.camera);const m=this.canvas.getBoundingClientRect();return{x:m.left+(f.x+1)/2*m.width,y:m.top+(1-f.y)/2*m.height}}clientPointForHandle(e){const t=this.panels.get(e);if(!t||!t.resizable)return null;t.group.updateWorldMatrix(!0,!0);const i=this.pxPerUnit,s=t.body.localToWorld(new J((t.content.width/2-js/2)/i,-(t.content.height/2-js/2)/i,0)).project(this.camera),r=this.canvas.getBoundingClientRect();return{x:r.left+(s.x+1)/2*r.width,y:r.top+(1-s.y)/2*r.height}}clientPointForAction(e,t){const i=this.panels.get(e),s=i==null?void 0:i.actionRects().find(l=>l.id===t);if(!i||!s)return null;i.group.updateWorldMatrix(!0,!0);const r=this.pxPerUnit,o=i.bar.localToWorld(new J((s.x+s.w/2-i.content.width/2)/r,-(s.y+s.h/2-In/2)/r,0)).project(this.camera),a=this.canvas.getBoundingClientRect();return{x:a.left+(o.x+1)/2*a.width,y:a.top+(1-o.y)/2*a.height}}clientPointForControl(e,t){const i=this.panels.get(e),s=i==null?void 0:i.controlRect(t);if(!i||!s)return null;i.group.updateWorldMatrix(!0,!0);const r=this.pxPerUnit,o=new J((s.x+s.w/2-i.content.width/2)/r,0,0);o.y=(In/2-(s.y+s.h/2))/r;const a=i.bar.localToWorld(o).project(this.camera),l=this.canvas.getBoundingClientRect();return{x:l.left+(a.x+1)/2*l.width,y:l.top+(1-a.y)/2*l.height}}clientPointForBar(e){const t=this.panels.get(e);if(!t)return null;t.group.updateWorldMatrix(!0,!0);const i=t.bar.getWorldPosition(new J).project(this.camera),s=this.canvas.getBoundingClientRect();return{x:s.left+(i.x+1)/2*s.width,y:s.top+(1-i.y)/2*s.height}}send(e,t,i,s={}){var a,l;const r=this.contentAt(e,i.clientX,i.clientY),o={kind:t,x:r?r.x:-1,y:r?r.y:-1,hitScale:r?this.hitScaleAt(e,i.clientX,i.clientY):1,clientX:i.clientX,clientY:i.clientY,deltaX:s.deltaX??0,deltaY:s.deltaY??0,detail:t==="click"?i.detail??0:0,shiftKey:!!i.shiftKey};return((l=(a=e.content).pointer)==null?void 0:l.call(a,o))??null}setCursor(e){e!==this.lastCursor&&(this.lastCursor=e,this.o.onCursor?this.o.onCursor(e):this.canvas.style.cursor=e)}setHover(e,t){this.hovered&&this.hovered!==e&&this.send(this.hovered,"leave",t??{clientX:-1,clientY:-1}),this.hovered=e,e||(this.setCursor(""),this.setLens(null))}accepts(e){return!this.passThrough||!this.o.shouldHandle||this.o.shouldHandle(e.target)}onPointerDown(e){var i;if(e.button!==0||!this.accepts(e))return;if((i=this.menu)!=null&&i.isOpen){const s=this.pickMenu(e.clientX,e.clientY);if(s){e.preventDefault(),e.stopPropagation(),this.suppressClick=!0,this.menuAct(s);return}this.menu.close(),this.invalidate()}this.passThrough||this.canvas.focus({preventScroll:!0});const t=this.pick(e.clientX,e.clientY);if(!t){this.passThrough&&this.setFocus(null);return}this.passThrough&&(e.stopPropagation(),this.swallowClick=!0),this.controls&&(this.controls.enabled=!1),this.setFocus(t.panel.id),this.suppressClick=!1,t.part==="bar"&&(t.control||t.action)?(this.pressedControl={panel:t.panel,control:t.control,action:t.action},this.setCursor("pointer")):t.part==="bar"?(this.startDrag(t.panel),this.setCursor("grabbing")):t.handle?(this.startResize(t.panel),this.setCursor("nwse-resize")):(this.pressed=t.panel,this.send(t.panel,"down",e))}onPointerMove(e){var s;if(this.resizing){this.resizeTo(e);return}if(this.dragging){this.dragTo(e);return}if(this.pressed){this.send(this.pressed,"drag",e);return}if(this.pressedControl)return;if(!this.accepts(e)){this.setHover(null,e),this.setHoverBar(null,null),this.setHoverGrip(null);return}if((s=this.menu)!=null&&s.isOpen){const r=this.pickMenu(e.clientX,e.clientY);if(this.menu.setHover(r),r){this.setHover(null,e),this.setHoverBar(null,null),this.setHoverGrip(null),this.setLens(null),this.setCursor("pointer");return}}const t=this.pick(e.clientX,e.clientY);if(this.setLens(t&&t.part==="body"&&!t.handle?t:null),this.setHoverGrip(t!=null&&t.handle?t.panel:null),this.setHover(t&&t.part==="body"&&!t.handle?t.panel:null,e),this.setHoverBar(t&&t.part==="bar"?t.panel:null,(t==null?void 0:t.control)??null,(t==null?void 0:t.action)??null),!t){this.setCursor("");return}if(t.part==="bar"){this.setCursor(t.control||t.action?"pointer":"grab");return}if(t.handle){this.setCursor("nwse-resize");return}const i=this.send(t.panel,"move",e);i&&this.setCursor(i)}setHoverBar(e,t,i=null){this.hoverBar&&this.hoverBar!==e&&this.hoverBar.setHoverControl(null,null),this.hoverBar=e,e==null||e.setHoverControl(t,i)}setHoverGrip(e){this.hoverGrip&&this.hoverGrip!==e&&this.hoverGrip.setHoverGrip(!1),this.hoverGrip=e,e==null||e.setHoverGrip(!0)}onPointerUp(e){var t,i,s,r;if(this.pressedControl=null,this.resizing){const o=this.resizing;if(this.resizing=null,o.moved){this.suppressClick=!0;const a=o.panel.group.position;(i=(t=this.o).onPanelResized)==null||i.call(t,o.panel.id,{w:o.panel.content.width,h:o.panel.content.height},{x:a.x,y:a.y,z:a.z})}this.setCursor("")}if(this.dragging){this.dragging.moved&&(this.suppressClick=!0);const o=this.dragging.panel;this.dragging=null,this.setCursor(""),(r=(s=this.o).onPanelMoved)==null||r.call(s,o.id,{x:o.group.position.x,y:o.group.position.y,z:o.group.position.z})}this.pressed&&(this.send(this.pressed,"up",e),this.pressed=null),this.controls&&(this.controls.enabled=!0)}onClick(e){var i,s,r,o,a,l;if(!this.accepts(e))return;if(this.passThrough&&this.swallowClick&&(this.swallowClick=!1,e.stopPropagation()),this.suppressClick){this.suppressClick=!1;return}const t=this.pick(e.clientX,e.clientY);t&&this.passThrough&&e.stopPropagation(),t&&t.part==="body"&&this.send(t.panel,"click",e),t&&t.part==="bar"&&(t.control?(s=(i=this.o).onPanelControl)==null||s.call(i,t.panel.id,t.control):t.action?(o=(r=this.o).onPanelAction)==null||o.call(r,t.panel.id,t.action):e.detail>=2&&((l=(a=this.o).onPanelActivate)==null||l.call(a,t.panel.id)))}onWheel(e){if(!this.accepts(e))return;const t=this.pick(e.clientX,e.clientY);!t||t.part!=="body"||(e.preventDefault(),e.stopImmediatePropagation(),this.send(t.panel,"wheel",e,{deltaX:e.deltaX,deltaY:e.deltaY}))}onKey(e){if(this.passThrough){const i=e.target;if(i&&(i.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(i.tagName)))return}if(this.menu){if(e.key==="Escape"&&this.menu.isOpen){this.menu.close(),this.invalidate();return}if(e.metaKey&&e.shiftKey&&/^[=+\-_]$/.test(e.key)){const i=this.menu.panel??this.hovered;if(i){e.preventDefault(),this.stepBend(i,e.key==="="||e.key==="+"?Ua:-Ua);return}}}const t=this.focusedId?this.panels.get(this.focusedId):null;t!=null&&t.content.key&&(t.content.key(e),t.invalidate())}onContextMenu(e){if(!this.menu)return;if(!this.accepts(e)){this.menu.close(),this.invalidate();return}if(this.dragging||this.resizing)return;const t=this.pick(e.clientX,e.clientY);if(!t){this.menu.isOpen&&(this.menu.close(),this.invalidate());return}e.preventDefault(),e.stopPropagation(),this.setFocus(t.panel.id);const i=t.panel.content.width,s=t.panel.content.height,r=t.part==="body"&&t.uv||t.uv?t.uv.x*i:0,o=t.part==="body"&&t.uv?(1-t.uv.y)*s:0;this.menu.open(t.panel,r,o,t.panel.display),this.invalidate()}openDisplayMenu(e,t=8,i=8){const s=this.panels.get(e);!this.menu||!s||(this.menu.open(s,t,i,s.display),this.invalidate())}setMenuColors(e){var t;(t=this.menu)==null||t.setColors(e),this.invalidate()}setBarColors(e){this.barColors={...this.barColors,...e};for(const t of this.panels.values())t.invalidateBar();this.invalidate()}setBarStyle(e){if(this.barStyle!==e){this.barStyle=e;for(const t of this.panels.values())t.invalidateBar();this.invalidate()}}closeDisplayMenu(){var e;(e=this.menu)!=null&&e.isOpen&&(this.menu.close(),this.invalidate())}get displayMenuPanel(){var e;return((e=this.menu)==null?void 0:e.panel)??null}pickMenu(e,t){var s;if(!((s=this.menu)!=null&&s.isOpen))return null;this.setRay(e,t);const i=this.ray.intersectObject(this.menu.mesh,!1)[0];return i!=null&&i.uv?this.menu.rowAtUV(i.uv.x,i.uv.y):null}clientPointForMenuRow(e){var o;if(!((o=this.menu)!=null&&o.isOpen))return null;const{x:t,y:i}=Ur.rowCentre(e);this.menu.mesh.updateWorldMatrix(!0,!1);const s=this.menu.mesh.localToWorld(new J((t-Ur.width/2)/this.pxPerUnit,(Ur.height/2-i)/this.pxPerUnit,0)).project(this.camera),r=this.canvas.getBoundingClientRect();return{x:r.left+(s.x+1)/2*r.width,y:r.top+(1-s.y)/2*r.height}}menuAct(e){var s;const t=(s=this.menu)==null?void 0:s.panel;if(!t)return;const i=t.display;if(e==="curve-"||e==="curve+"){this.stepBend(t,e==="curve+"?Ua:-Ua);return}this.applyDisplay(t,{[e]:!i[e]})}stepBend(e,t){this.applyDisplay(e,{curvature:Math.max(nT,Math.min(iT,e.display.curvature+t))})}applyDisplay(e,t){var i,s,r;e.setDisplay(t),((i=this.menu)==null?void 0:i.panel)===e&&this.menu.update(e.display),(r=(s=this.o).onPanelDisplay)==null||r.call(s,e.id,e.display),this.invalidate()}setLens(e){const t=e&&e.uv&&e.panel.display.magnify?e.panel:null;this.lensPanel&&this.lensPanel!==t&&(this.lensPanel.content.surface.setLens(null),this.lensPanel.invalidate()),this.lensPanel=t,t&&e.uv&&(t.content.surface.setLens({x:e.uv.x,y:e.uv.y}),t.invalidate())}startResize(e){var c;(c=this.menu)==null||c.close(),e.group.updateWorldMatrix(!0,!0);const t=e.group.getWorldQuaternion(new Ai),i=new J(1,0,0).applyQuaternion(t),s=new J(0,1,0).applyQuaternion(t),r=new J(0,0,1).applyQuaternion(t),o=this.pxPerUnit,a=e.body.localToWorld(new J(-e.content.width/o/2,e.content.height/o/2,0)),l=new bi().setFromNormalAndCoplanarPoint(r,a);this.resizing={panel:e,tl:a,right:i,up:s,plane:l,moved:!1}}resizeTo(e){const t=this.resizing;this.setRay(e.clientX,e.clientY);const i=new J;if(!this.ray.ray.intersectPlane(t.plane,i))return;const s=this.pxPerUnit,r=i.sub(t.tl),o=Math.round(r.dot(t.right)*s),a=Math.round(-r.dot(t.up)*s),l=t.panel,c=Math.round(Math.min(l.maxSize.w,Math.max(l.minSize.w,o))),u=Math.round(Math.min(l.maxSize.h,Math.max(l.minSize.h,a)));c===l.content.width&&u===l.content.height||(l.group.position.copy(t.tl).addScaledVector(t.right,c/s/2).addScaledVector(t.up,-u/s/2),l.resize(c,u),t.moved=!0)}startDrag(e){var o;(o=this.menu)==null||o.close(),e.group.updateWorldMatrix(!0,!0);const t=new J(0,0,1).applyQuaternion(e.group.quaternion),i=new bi().setFromNormalAndCoplanarPoint(t,e.group.position),s=new J,r=new J;this.ray.ray.intersectPlane(i,s)&&r.copy(e.group.position).sub(s),this.dragging={panel:e,plane:i,offset:r,moved:!1}}dragTo(e){const t=this.dragging;this.setRay(e.clientX,e.clientY);const i=new J;this.ray.ray.intersectPlane(t.plane,i)&&(t.panel.group.position.copy(i.add(t.offset)),t.moved=!0,this.invalidate())}dispose(){var e,t,i;(e=this.cancelFly)==null||e.call(this),cancelAnimationFrame(this.raf),this.resizeObserver.disconnect();for(const s of this.disposers)s();for(const s of[...this.panels.values()])this.removePanel(s.id);(t=this.menu)==null||t.dispose(),(i=this.controls)==null||i.dispose();try{this.renderer.forceContextLoss()}catch{}this.renderer.dispose(),this.canvas.remove()}}function lT(n){const e=yl();return e.run(()=>{const t=Ee(0),i=Ee(0),s=Ee(0),r=Ee(-1),o=new Map,a=()=>{var x;return((x=n.minCellW)==null?void 0:x.call(n))??210},l=()=>{var x;return((x=n.cellAspect)==null?void 0:x.call(n))??.6},c=()=>Eh({count:n.cells().length,width:t.value,minCellW:a(),cellAspect:l(),scrollY:s.value}),u=()=>ng(c().totalH,i.value);Qe([n.cells,n.theme,()=>{var x;return(x=n.showVolume)==null?void 0:x.call(n)},()=>{var x;return(x=n.volumeFraction)==null?void 0:x.call(n)},()=>{var x;return(x=n.slotW)==null?void 0:x.call(n)},()=>{var x;return(x=n.colors)==null?void 0:x.call(n)},a,l],()=>{s.value=Math.min(s.value,u()),n.host.redraw()}),Qe([s,r],()=>n.host.redraw());function h(x,S){t.value=x,i.value=S,s.value=Math.min(s.value,u()),n.host.redraw()}function f(x){const S=u();return S<=0?!1:(s.value=Math.max(0,Math.min(S,s.value+x)),!0)}function m(x,S){const g=Vu(c().rects,x,S);return g>=0?n.cells()[g].id:null}function v(x,S){const g=Vu(c().rects,x,S);return r.value=g,g}function _(){r.value=-1}function p(x,{dpr:S,glow:g}){var A,T,E,P;ig(x,{cells:n.cells(),theme:n.theme(),glow:g,showVolume:((A=n.showVolume)==null?void 0:A.call(n))??!0,volumeFraction:((T=n.volumeFraction)==null?void 0:T.call(n))??.22,slotW:((E=n.slotW)==null?void 0:E.call(n))??3,colors:(P=n.colors)==null?void 0:P.call(n),hoveredCell:r.value,scrollY:s.value,minCellW:a(),cellAspect:l(),dpr:S},o)}function d(){o.clear(),e.stop()}return{viewW:t,viewH:i,scrollY:s,hoveredCell:r,layout:c,maxScroll:u,setViewport:h,wheel:f,cellIdAt:m,hover:v,leave:_,paint:p,dispose:d}})}function cT(n){let e=()=>{};const t=n.theme??"phosphor",i=Xm({columnDefs:()=>n.columnDefs,defaultColDef:()=>n.defaultColDef,rowData:()=>n.rowData,pinnedBottomRowData:()=>n.pinnedBottomRowData,rowHeight:()=>n.rowHeight??28,theme:()=>t,emit:n.emit??(()=>{}),host:{redraw:()=>e()}});i.init(),i.setViewport(n.width,n.height,n.width,n.height);const s=new is({mode:"world",paint:(l,c)=>i.paint(l,c)}),r=l=>{const c={cx:l.x,cy:l.y,hitScale:l.hitScale};switch(l.kind){case"move":return i.resizing?null:i.hover(c);case"leave":return i.leave(),null;case"down":return i.pointerDown(c,l.clientX,l.clientY),null;case"drag":return i.globalMove(l.clientX,l.clientY),null;case"up":return i.globalUp(),null;case"click":return i.click(c,{shiftKey:l.shiftKey,detail:l.detail}),null;case"wheel":return i.wheel(l.deltaX,l.deltaY,l.shiftKey),null}},o=l=>{if(i.activeFilter.value){if(l.key==="Escape"){l.preventDefault(),i.clearFilter();return}if(l.key==="Enter"){l.preventDefault(),i.closeFilter();return}if(l.key==="Backspace"){l.preventDefault(),i.setFilterText(i.filterPopupValue.value.slice(0,-1)),e();return}if(l.key.length===1&&!l.ctrlKey&&!l.metaKey){l.preventDefault(),i.setFilterText(i.filterPopupValue.value+l.key),e();return}}i.keyDown(l)},a={model:i,surface:s,width:n.width,height:n.height,attach:l=>{e=l},pointer:r,key:o,resize(l,c){a.width=l,a.height=c,i.setViewport(l,c,l,c),e()},dispose:()=>{i.dispose(),s.dispose()}};return a}function Od(n){let e=()=>{};const t=bl({entries:n.entries,theme:n.theme??"phosphor",showTimestamps:n.showTimestamps,formatTs:n.formatTs,wordWrap:n.wordWrap,maxLines:n.maxLines}),i=$m({entries:()=>t.entries,theme:()=>t.theme??"phosphor",showTimestamps:()=>t.showTimestamps??!0,formatTs:()=>t.formatTs,wordWrap:()=>t.wordWrap??!0,maxLines:()=>t.maxLines??0,host:{redraw:()=>e()}});i.setViewport(n.width,n.height),i.scrollToBottom();const s=new is({mode:"world",paint:(c,u)=>i.paint(c,u)});let r={x:0,y:0},o=!1;const a=c=>{switch(c.kind){case"move":return i.hover(c.x<0?-1:c.y),null;case"leave":return i.leave(),null;case"down":return r={x:c.clientX,y:c.clientY},o=!1,i.panStart(c.clientX*c.hitScale,c.clientY*c.hitScale),null;case"drag":return Math.hypot(c.clientX-r.x,c.clientY-r.y)>4&&(o=!0),i.panMove(c.clientX*c.hitScale,c.clientY*c.hitScale),null;case"up":return i.panEnd(),null;case"click":return o||i.click(c.x<0?-1:c.y,c.shiftKey),o=!1,null;case"wheel":return i.wheel(c.deltaX,c.deltaY,c.shiftKey),null}},l={model:i,surface:s,width:n.width,height:n.height,attach:c=>{e=c},pointer:a,key:c=>i.keyDown(c),update(c){Object.assign(t,c),e()},resize(c,u){l.width=c,l.height=u,i.setViewport(c,u),e()},dispose:()=>{i.dispose(),s.dispose()}};return l}function Bd(n){let e=()=>{};const t=bl({candles:n.candles,theme:n.theme,slotW:n.slotW,showVolume:n.showVolume,volumeFraction:n.volumeFraction,overlays:n.overlays,markers:n.markers,compact:n.compact,colors:n.colors}),i=Zm({candles:()=>t.candles,theme:()=>t.theme??"phosphor",slotW:()=>t.slotW??8,showVolume:()=>t.showVolume??!0,volumeFraction:()=>t.volumeFraction??qm,overlays:()=>t.overlays,markers:()=>t.markers,compact:()=>t.compact??!1,colors:()=>t.colors,host:{redraw:()=>e()}});i.setViewport(n.width,n.height);const s=new is({mode:"world",paint:(a,l)=>i.paint(a,l)}),r=a=>{switch(a.kind){case"move":return i.hoverAt(a.x,a.y),null;case"leave":return i.leave(),null;case"down":return i.panStart(a.clientX*a.hitScale),null;case"drag":return i.panMove(a.clientX*a.hitScale),null;case"up":return i.panEnd(),null;case"wheel":return i.wheel(a.deltaX,a.deltaY,a.shiftKey,a.x),null}},o={model:i,surface:s,width:n.width,height:n.height,attach:a=>{e=a},pointer:r,key:a=>i.keyDown(a),update(a){Object.assign(t,a),e()},resize(a,l){o.width=a,o.height=l,i.setViewport(a,l),e()},dispose:()=>{i.dispose(),s.dispose()}};return o}function uT(n){let e=()=>{};const t=bl({cells:n.cells,theme:n.theme,showVolume:n.showVolume,volumeFraction:n.volumeFraction,slotW:n.slotW,minCellW:n.minCellW,cellAspect:n.cellAspect,colors:n.colors}),i=lT({cells:()=>t.cells,theme:()=>t.theme??"phosphor",showVolume:()=>t.showVolume??!0,volumeFraction:()=>t.volumeFraction??.22,slotW:()=>t.slotW??3,colors:()=>t.colors,minCellW:()=>t.minCellW??210,cellAspect:()=>t.cellAspect??.6,host:{redraw:()=>e()}});i.setViewport(n.width,n.height);const s=new is({mode:"world",paint:(a,l)=>i.paint(a,l)}),r=a=>{var l;switch(a.kind){case"move":return i.hover(a.x,a.y)>=0?"pointer":null;case"leave":return i.leave(),null;case"click":{const c=i.cellIdAt(a.x,a.y);return c&&((l=n.onCellClick)==null||l.call(n,c)),null}case"wheel":return i.wheel(a.deltaY),null;default:return null}},o={model:i,surface:s,width:n.width,height:n.height,attach:a=>{e=a},pointer:r,update(a){Object.assign(t,a),e()},resize(a,l){o.width=a,o.height=l,i.setViewport(a,l),e()},dispose:()=>{i.dispose(),s.dispose()}};return o}function hT(n){let e=()=>{},t={...n};const i=()=>((t.min??-1)+(t.max??1))/2;let s=t.animate===!1?t.value:i(),r=0;const o=new is({mode:"world",paint:(c,{dpr:u,glow:h})=>{sg(c,{dpr:u,theme:t.theme??"none",colors:t.colors,glow:h,shown:s,value:t.value,min:t.min??-1,max:t.max??1,readout:t.readout,stance:t.stance,sub:t.sub,leftLabel:t.leftLabel??"−",rightLabel:t.rightLabel??"+",sideLetters:t.sideLetters??["−","+"],marks:t.marks??[],meter:t.meter??null,caption:t.caption,note:t.note,items:t.items??[],emptyText:t.emptyText})}}),a=()=>{if(cancelAnimationFrame(r),t.animate===!1){s=t.value,e();return}const c=()=>{const u=t.value-s;if(Math.abs(u)<.004){s=t.value,e();return}s+=u*.18,e(),r=requestAnimationFrame(c)};r=requestAnimationFrame(c)},l={surface:o,width:n.width,height:n.height,attach:c=>{e=c,a()},resize(c,u){l.width=c,l.height=u,e()},update(c){const u=c.value!==void 0&&c.value!==t.value;t={...t,...c},u||c.animate!==void 0?a():e()},get shown(){return s},dispose:()=>{cancelAnimationFrame(r),e=()=>{},o.dispose()}};return l}const gs=300,fT=36e5,dT=Date.UTC(2026,9,1,0,0,0);let Dc=20261122;const ka=()=>(Dc=Dc*1664525+1013904223>>>0,Dc/4294967296),Un=[];let kd=100;for(let n=0;n<gs;n++){const e=kd,t=e*(1+(ka()-.48)*.02+Math.sin(n/17)*.002),i=Math.max(e,t)*(1+ka()*.006),s=Math.min(e,t)*(1-ka()*.006);Un.push({start:dT+n*fT,open:e,high:i,low:s,close:t,volume:800+Math.round(ka()*2200)}),kd=t}const ag=n=>Un.map((e,t)=>t<n-1?NaN:Un.slice(t-n+1,t+1).reduce((i,s)=>i+s.close,0)/n),Za=ag(20),zd=Un.map((n,e)=>e<19?NaN:Math.sqrt(Un.slice(e-19,e+1).reduce((t,i)=>t+(i.close-Za[e])**2,0)/20)),pT=[{kind:"band",upper:Za.map((n,e)=>n+2*zd[e]),lower:Za.map((n,e)=>n-2*zd[e]),middle:Za,color:"#6ee7a7"},{kind:"line",data:ag(50),color:"#fbbf24",label:"SMA50"},{kind:"hline",price:Un[gs-1].close,color:"#60a5fa",label:"last"}],mT=[{timestamp:Un[gs-40].start,price:Un[gs-40].low,kind:"entry"},{timestamp:Un[gs-12].start,price:Un[gs-12].high,kind:"exit"},{timestamp:Un[gs-90].start,price:Un[gs-90].low,kind:"entry",label:"E"}];function gT(n){return Array.from({length:n},(e,t)=>{const i=Un.slice(t*7,t*7+70),s=t%3===0;return{id:`P${t}`,title:t%5===4?`Will the long question number ${t} resolve before the end of the quarter?`:`AAPL${t}`,badge:t%2?"EQ":"₿",note:`${t%2?"-":"+"}${(t*.37+.2).toFixed(2)}%`,noteColor:t%2?"#e74c3c":"#00bc8c",open:s,candles:i,overlays:s?[{kind:"hline",price:i[20].close,color:"#5b8ff9",dashed:!1,label:"entry"}]:[]}})}const vT={class:"ws3d-bar"},_T=["aria-pressed"],xT={key:0,class:"ws3d-caption",role:"status"},yT={key:1,class:"ws3d-charthint",role:"status"},Hd=26,Lc=6,Eo=26,za=.62,Ic=.27,Pr=.17,MT=9e3,bT=di({__name:"Workspace3D",props:{theme:{}},setup(n){const e=n,t=Ee(null),i=Ee(""),s=Ee(!1),r=Ee(!1),o={paper:{bars:{bg:"#e6edf6",bgFocused:"#f3f7fc",line:"#b9c7da",lineFocused:"#2f6fd0",text:"#5a6b80",textFocused:"#1d2b3d",title:"#2f6fd0",titleFocused:"#1f56ad",box:"#b9c7da",boxFocused:"#8aa0bd",accent:"#1f9d66",accentText:"#0b2a1a"},menu:{bg:"#f8fafd",border:"#b9c7da",text:"#1d2b3d",muted:"#6b7c92",accent:"#2f6fd0",divider:"#d6dfeb",hover:"rgba(47,111,208,0.10)"},bg:"radial-gradient(ellipse at 50% 30%, #fbfdff 0%, #eaf1fa 55%, #d3e0f1 100%)",dot:"rgba(47,111,208,0.16)",floor:"#2f6fd0",floorAlpha:.55,panel:{curvature:5,scanlines:!1,glow:!1},up:"#16794f",down:"#c0392b",ui:{ink:"#2f6fd0",btnBg:"rgba(255,255,255,0.75)",btnBorder:"#b9c7da",btnInk:"#33465e",btnHoverInk:"#fff",capBg:"rgba(31,86,173,0.92)",capInk:"#fff",hint:"#5a6b80"}},none:{bars:{bg:"#12122a",bgFocused:"#181840",line:"#26324a",lineFocused:"#40a0f0",text:"#6a85a8",textFocused:"#b8d0ea",title:"#40a0f0",titleFocused:"#7cc4ff",box:"#26324a",boxFocused:"#3a5a80",accent:"#00bc8c",accentText:"#e8fff6"},menu:{bg:"#10182a",border:"#2a3a55",text:"#c0d0e0",muted:"#6a7f96",accent:"#40a0f0",divider:"#1e2a3a",hover:"rgba(255,255,255,0.07)"},bg:"radial-gradient(ellipse at 50% 30%, #131c33 0%, #0a1020 60%, #060a14 100%)",dot:"rgba(64,160,240,0.14)",floor:"#40a0f0",floorAlpha:.5,panel:{curvature:8,scanlines:!0,glow:!1},up:"#00bc8c",down:"#e74c3c",ui:{ink:"#40a0f0",btnBg:"rgba(16,24,42,0.78)",btnBorder:"#2a3a55",btnInk:"#a8c4e4",btnHoverInk:"#06101e",capBg:"rgba(64,160,240,0.95)",capInk:"#06101e",hint:"#6a85a8"}},phosphor:{bars:{},menu:{},bg:"radial-gradient(ellipse at 50% 30%, #0e1a22 0%, #070d12 60%, #04080b 100%)",dot:"rgba(110,231,167,0.14)",floor:"#6ee7a7",floorAlpha:.5,panel:{curvature:10,scanlines:!0,glow:!0},up:"#6ee7a7",down:"#f87171",ui:{ink:"#6ee7a7",btnBg:"rgba(8,19,14,0.7)",btnBorder:"#2f6b4c",btnInk:"#9fd9bd",btnHoverInk:"#06150e",capBg:"rgba(110,231,167,0.95)",capInk:"#06150e",hint:"#6fae8f"}},amber:{bars:{bg:"#1a1205",bgFocused:"#271a07",line:"#5e4310",lineFocused:"#ffcc33",text:"#b8883a",textFocused:"#ffd983",title:"#ffcc33",titleFocused:"#ffe08a",box:"#5e4310",boxFocused:"#8a6418",accent:"#ffcc33",accentText:"#2a1c04"},menu:{bg:"#1a1205",border:"#5e4310",text:"#ffd983",muted:"#b8883a",accent:"#ffcc33",divider:"#3a2a0a",hover:"rgba(255,204,51,0.10)"},bg:"radial-gradient(ellipse at 50% 30%, #20160a 0%, #120c04 60%, #0a0702 100%)",dot:"rgba(255,204,51,0.13)",floor:"#ffb62e",floorAlpha:.5,panel:{curvature:10,scanlines:!0,glow:!0},up:"#ffcc33",down:"#d9531e",ui:{ink:"#ffcc33",btnBg:"rgba(26,18,5,0.78)",btnBorder:"#5e4310",btnInk:"#e0b560",btnHoverInk:"#1a1205",capBg:"rgba(255,204,51,0.95)",capInk:"#1a1205",hint:"#b8883a"}}},a=()=>o[e.theme],l=()=>{const F=a();return{"--bg":F.bg,"--dot":F.dot,"--ink":F.ui.ink,"--btn-bg":F.ui.btnBg,"--btn-border":F.ui.btnBorder,"--btn-ink":F.ui.btnInk,"--btn-hover-ink":F.ui.btnHoverInk,"--cap-bg":F.ui.capBg,"--cap-ink":F.ui.capInk,"--hint":F.ui.hint}},c=["BTC-USD","ETH-USD","SOL-USD","AVAX-USD","LINK-USD","DOGE-USD","ADA-USD","XRP-USD"],u=Array.from({length:80},(F,W)=>({id:W+1,product:c[W%c.length],side:W%3===0?"short":"long",pnl:Math.round(Math.sin(W*1.7)*480)/10,size:100+W*37%900})),h=Date.UTC(2026,10,22,14,0,0),f=["info","info","success","warn","debug","info"],m=Array.from({length:60},(F,W)=>({ts:h+W*7e3,level:f[W%f.length],text:`scanner cycle ${W*3} complete — ${W%5} candidates passed the filter`})),v=F=>{const W=new Date(F);return`${String(W.getUTCHours()).padStart(2,"0")}:${String(W.getUTCMinutes()).padStart(2,"0")}:${String(W.getUTCSeconds()).padStart(2,"0")}`},_={trades:{x:0,y:0,w:560,h:320,title:"Open positions"},candle:{x:580,y:0,w:600,h:320,title:"BTC-USD · 1h"},tilt:{x:1200,y:0,w:340,h:320,title:"Net tilt"},wall:{x:0,y:370,w:740,h:320,title:"Charts"},log:{x:760,y:370,w:780,h:320,title:"Monitor log"}},p=1540,d=690+Hd;let x=null,S=null,g=null,A=0,T=null,E=null,P=null,y=null;function M(F,W,le){const me=new Zn({transparent:!0,depthWrite:!1,side:ii,uniforms:{uColor:{value:new gt(F)},uAlpha:{value:W},uCell:{value:.3},uFar:{value:20},uBack:{value:0}},vertexShader:"varying vec3 vP; void main() { vP = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",fragmentShader:`
      varying vec3 vP; uniform vec3 uColor; uniform float uAlpha; uniform float uCell; uniform float uFar; uniform float uBack;
      float lines(vec2 p, float cell) { vec2 c = p / cell; vec2 g = abs(fract(c - 0.5) - 0.5) / max(fwidth(c), vec2(1e-4)); return 1.0 - min(min(g.x, g.y), 1.0); }
      void main() {
        float minor = lines(vP.xz, uCell), major = lines(vP.xz, uCell * 5.0);
        float fade = smoothstep(uFar, 1.5, length(vP.xz));
        // seen from the front, only IN FRONT of the panels (a ledge they hover over) — never behind their glass, where it would cross their text; as the camera swings round to the side / back (uBack → 1) the whole floor appears
        float front = max(smoothstep(0.0, 0.4, vP.z), uBack);
        float a = max(minor * 0.55, major) * fade * front * uAlpha;
        if (a < 0.004) discard;
        gl_FragColor = vec4(uColor, a);
      }`}),Pe=new Ot(new un(80,80),me);return Pe.rotation.x=-Math.PI/2,Pe.position.set(0,le,-10),Pe.renderOrder=-10,Pe.name="floor",Pe}const I=["BTC","ETH","SOL","AVAX","LINK","DOGE","ADA","XRP","AAPL","MSFT","NVDA","TSLA","BNB","LTC","DOT","ATOM","UNI","AAVE"],U=[],z=new Map;function Y(F,W){let le=7919*(F+3),me=80+F*37%120;const Pe=()=>(le=le*1664525+1013904223>>>0,le/4294967296),$e=[],et=Date.UTC(2026,10,1);for(let Je=0;Je<W;Je++){const ht=me,pt=(Math.sin(Je/(7+F%5))*.9+(Pe()-.48)*1.6)*me*.012,ft=Math.max(5,ht+pt),Mt=Math.max(ht,ft)*(1+Pe()*.006),nt=Math.min(ht,ft)*(1-Pe()*.006);$e.push({start:et+Je*36e5,open:ht,high:Mt,low:nt,close:ft,volume:800+Math.round(Pe()*2200)}),me=ft}return $e}const $=new on,q=new gt,Q=new gt;function V(F,W){const le=F.candles.slice(-Eo),me=Math.min(...le.map(ft=>ft.low)),Pe=Math.max(...le.map(ft=>ft.high)),$e=Math.max(1e-6,Pe-me),et=Math.max(...le.map(ft=>ft.volume)),Je=ft=>.03+(ft-me)/$e*(Ic-.04),ht=za/Eo,pt=ht*.62;q.set(W.up),Q.set(W.down),le.forEach((ft,Mt)=>{const nt=-za/2+(Mt+.5)*ht,mt=ft.close>=ft.open,k=Je(Math.min(ft.open,ft.close)),ve=Je(Math.max(ft.open,ft.close));$.rotation.set(0,0,0),$.position.set(nt,(k+ve)/2,0),$.scale.set(pt,Math.max(.008,ve-k),Pr*.55),$.updateMatrix(),F.bodies.setMatrixAt(Mt,$.matrix),F.bodies.setColorAt(Mt,mt?q:Q);const _e=Je(ft.low),Re=Je(ft.high);$.position.set(nt,(_e+Re)/2,0),$.scale.set(.0055,Math.max(.006,Re-_e),.0055),$.updateMatrix(),F.wicks.setMatrixAt(Mt,$.matrix),F.wicks.setColorAt(Mt,mt?q:Q);const Le=.012+ft.volume/et*.07;$.position.set(nt,.014+Le/2,Pr*.5),$.scale.set(pt,Le,Pr*.16),$.updateMatrix(),F.vols.setMatrixAt(Mt,$.matrix),F.vols.setColorAt(Mt,mt?q:Q)});for(const ft of[F.bodies,F.wicks,F.vols])ft.instanceMatrix.needsUpdate=!0,ft.instanceColor&&(ft.instanceColor.needsUpdate=!0)}function ie(F,W){const le=document.createElement("canvas");le.width=192,le.height=56;const me=le.getContext("2d");me.font="700 34px ui-monospace, monospace",me.textAlign="center",me.fillStyle=W?"#1d2b3d":"#d6e8f6",me.fillText(F,96,40);const Pe=new ji(le);Pe.colorSpace=ln;const $e=new Pm({map:Pe,transparent:!0,depthWrite:!1,toneMapped:!1}),et=new ew($e);return et.scale.set(.2,.058,1),et}function B(F,W){const le=new qs;le.name="scape";const me=e.theme==="paper",Pe=new Ss(1,1,1),$e=new Ss(za+.07,.016,Pr+.07),et=new Ss(za+.08,Ic+.12,Pr+.08);return j.push(Pe,$e,et),I.forEach((Je,ht)=>{const pt=ht>=Lc,ft=pt?ht-Lc:ht,Mt=new qs;if(!pt)Mt.position.set((ht-(Lc-1)/2)*.84,W,1);else{const Ut=Math.floor(ft/6),C=ft%6;Mt.position.set((C-2.5)*.9+Ut%2*.22,W,-.95-Ut*.7),Mt.rotation.y=Math.PI}const nt=[],mt=(Ut={})=>{const C=new iw({transparent:!0,opacity:pt?0:1,...Ut});return nt.push(C),C},k=ht%4===0,ve=new Ot($e,mt({color:me?"#e4edf8":"#0d1727"}));ve.position.y=.008;const _e=new Ot($e,mt({color:k?F.up:me?"#9db4d2":"#2a3d58"}));_e.scale.set(1.04,.5,1.12),_e.position.y=.004;const Re=new xc(Pe,mt(),Eo),Le=new xc(Pe,mt(),Eo),ze=new xc(Pe,mt({opacity:pt?0:.75}),Eo);for(const Ut of[Re,Le,ze])Ut.frustumCulled=!1;const Xe=new Ot(et,new Jr({visible:!1}));Xe.position.y=(Ic+.12)/2;const tt=ie(Je,me);tt.position.set(0,.045,Pr/2+.17),nt.push(tt.material),pt&&(tt.material.opacity=0),Mt.add(ve,_e,Re,Le,ze,Xe,tt);const Wt={ticker:Je,idx:ht,group:Mt,hit:Xe,bodies:Re,wicks:Le,vols:ze,label:tt,mats:nt,back:pt,open:k,candles:Y(ht,120)};Xe.userData.chart=Je,V(Wt,F),U.push(Wt),le.add(Mt),pt&&(Mt.visible=!1)}),le}const j=[];function Z(){var F;y&&clearInterval(y),y=null;for(const W of U){for(const le of W.mats)(F=le.map)==null||F.dispose(),le.dispose();W.bodies.dispose(),W.wicks.dispose(),W.vols.dispose(),W.hit.material.dispose()}for(const W of j)W.dispose();j.length=0,P==null||P.removeFromParent(),P=null,U.length=0,z.clear();for(const W of de)W.removeFromParent();de.length=0}const de=[],ne=Ee(null),pe=Ee(""),be=new Im,ye=new rt;function ke(F,W){if(!x||!P)return null;const le=x.canvas.getBoundingClientRect();ye.set((F-le.left)/le.width*2-1,-((W-le.top)/le.height)*2+1),be.setFromCamera(ye,x.camera);const me=U.filter(et=>et.group.visible),Pe=be.intersectObjects(me.map(et=>et.hit),!1)[0];if(!Pe)return null;const $e=be.intersectObjects([...x.panels.values()].filter(et=>et.group.visible).flatMap(et=>et.minimized?[et.bar]:[et.body,et.bar]),!1)[0];return $e&&$e.distance<Pe.distance?null:me.find(et=>et.hit===Pe.object)??null}function He(F){const W=(F==null?void 0:F.ticker)??null;if(W===ne.value)return;const le=U.find(Pe=>Pe.ticker===ne.value);le&&(le.group.scale.setScalar(1),le.label.scale.set(.2,.058,1)),ne.value=W,pe.value=W?`${W}-USD — click to open its chart in the wall`:"",F&&(F.group.scale.setScalar(1.07),F.label.scale.set(.24,.07,1));const me=x==null?void 0:x.canvas;me&&(me.style.cursor=W?"pointer":""),x==null||x.invalidate()}let Ge=null;const Se=F=>{(!Ge||Math.hypot(F.clientX-Ge.x,F.clientY-Ge.y)<5)&&He(ke(F.clientX,F.clientY))},D=F=>{Ge={x:F.clientX,y:F.clientY}},O=F=>{const W=Ge;if(Ge=null,!W||Math.hypot(F.clientX-W.x,F.clientY-W.y)>5)return;const le=ke(F.clientX,F.clientY);le&&(He(null),re(le.ticker))};function R(F){F.addEventListener("pointermove",Se),F.addEventListener("pointerdown",D,!0),F.addEventListener("pointerup",O)}function ge(F){F==null||F.removeEventListener("pointermove",Se),F==null||F.removeEventListener("pointerdown",D,!0),F==null||F.removeEventListener("pointerup",O)}function re(F){if(!x)return;const W=U.find($e=>$e.ticker===F);if(!W)return;const le=`chart-${F}`;if(x.panels.has(le)){x.expand(le);return}const me=a(),Pe=Bd({width:560,height:320,candles:W.candles,theme:e.theme});z.set(le,Pe),x.addPopup({id:le,title:`${F}-USD · 1h`,content:Pe,look:{curvature:me.panel.curvature,scanlines:me.panel.scanlines,vignette:!1},glow:me.panel.glow,resizable:!0},{})}function se(F){for(const W of U){const le=W.candles[W.candles.length-1],me=le.close,Pe=(Math.random()-.48)*me*.012,$e=Math.max(5,me+Pe);W.candles.push({start:le.start+36e5,open:me,close:$e,high:Math.max(me,$e)*(1+Math.random()*.005),low:Math.min(me,$e)*(1-Math.random()*.005),volume:800+Math.round(Math.random()*2200)}),W.candles.length>160&&W.candles.shift(),V(W,F);const et=z.get(`chart-${W.ticker}`);et&&(x!=null&&x.panels.has(`chart-${W.ticker}`)?et.update({candles:W.candles}):z.delete(`chart-${W.ticker}`))}x==null||x.invalidate()}let ue=0,xe=null;function fe(F,W){const le=Math.cos(W),me=Math.sin(W),Pe=$e=>[$e[0]*le+$e[2]*me,$e[1],-$e[0]*me+$e[2]*le];return{position:Pe(F.position),target:Pe(F.target)}}const w=(F,W,le)=>{const me=Math.min(1,Math.max(0,(le-F)/(W-F)));return me*me*(3-2*me)};function b(){var W;if(!E||!T||!P)return;const F=w(.35,.9,Math.abs(E.getAzimuthalAngle()));T.material.uniforms.uBack.value=F;for(const le of U)if(le.back){le.group.visible=F>.01;for(const me of le.mats)me.opacity=F*(me===le.vols.material?.75:1)}F<.5&&ne.value&&((W=U.find(le=>le.ticker===ne.value))!=null&&W.back)&&He(null)}const L=()=>we(!1);function G(F){F.addEventListener("change",b)}function ee(F){F.addEventListener("pointerdown",L,!0),F.addEventListener("wheel",L,{capture:!0,passive:!0})}function ae(F){F==null||F.removeEventListener("pointerdown",L,!0),F==null||F.removeEventListener("wheel",L,!0)}async function Te(F=!1){if(!x||r.value)return;F||De(),x.expandedId&&await x.unexpand(void 0,{ms:500});const W=xe=x.getCameraPose(),le=++ue;r.value=!0;const me=performance.now();await new Promise(Pe=>{const $e=et=>{if(ue!==le||!x){Pe();return}const Je=Math.min(1,(et-me)/MT),ht=Je<.5?2*Je*Je:1-Math.pow(-2*Je+2,2)/2;x.setCameraPose(fe(W,ht*Math.PI*2)),Je<1?requestAnimationFrame($e):Pe()};requestAnimationFrame($e)}),ue===le&&x&&(x.setCameraPose(W),r.value=!1,b())}function we(F){r.value&&(ue++,r.value=!1,F&&xe&&x&&x.flyTo(xe,700))}function Ce(){r.value?we(!0):Te()}function Ye(F){const W=t.value,le=a(),me=e.theme;x=new aT({container:W,transparent:!0,controls:(nt,mt)=>{const k=new VE(nt,mt);return k.enableDamping=!0,k.minDistance=.4,k.maxDistance=16,k.zoomSpeed=.9,E=k,G(k),k},cameraPosition:[0,0,6],displayMenu:{colors:le.menu},barStyle:"cockpit",barColors:le.bars,onCursor:nt=>{const mt=x==null?void 0:x.canvas;mt&&(mt.style.cursor=ne.value?"pointer":nt)},onPanelActivate:nt=>{const mt=x.facingPose(nt,{margin:.04});mt&&x.flyTo(mt,650)},onPanelControl:(nt,mt)=>{const k=x.panels.get(nt);if(mt==="info"){oe(nt);return}if(mt==="minimize"){x.setPanelMinimized(nt,!k.minimized);return}if(mt==="close"){x.closePanel(nt);return}x.toggleExpand(nt)}});const Pe={curvature:le.panel.curvature,scanlines:le.panel.scanlines,vignette:!1},$e=le.panel.glow,et=x.pxPerUnit,Je=nt=>{const mt=_[nt];return[(mt.x+mt.w/2-p/2)/et,-(mt.y+Hd+mt.h/2-d/2)/et,0]},ht=(nt,mt,k={})=>x.addPanel({id:nt,title:_[nt].title,content:mt,position:Je(nt),look:Pe,glow:$e,controls:["info","minimize","maximize"],resizable:!0,...k});ht("trades",cT({width:_.trades.w,height:_.trades.h,theme:me,rowData:u,columnDefs:[{field:"id",headerName:"ID",width:60,sortable:!0},{field:"product",headerName:"Product",width:130,sortable:!0,filter:!0},{field:"side",headerName:"Side",width:90,sortable:!0},{field:"pnl",headerName:"P&L %",width:110,sortable:!0,cellStyle:nt=>({color:nt.value>=0?le.up:le.down})},{field:"size",headerName:"Size",width:100,sortable:!0}],rowHeight:24})),ht("candle",Bd({width:_.candle.w,height:_.candle.h,candles:Un,overlays:pT,markers:mT,theme:me})),g=hT({width:_.tilt.w,height:_.tilt.h,theme:me,value:.62,min:-1,max:1,stance:"net long",sub:"5 long · 3 short · 9 flat",leftLabel:"SHORT",rightLabel:"LONG",sideLetters:["S","L"],caption:"tilt of the book",note:"a gauge, in the same scene",items:[{label:"BTC",side:"right",value:"+2.1%",tone:"up"},{label:"ETH",side:"right",value:"+0.8%",tone:"up"},{label:"XRP",side:"left",value:"−1.4%",tone:"down"}]}),ht("tilt",g),ht("wall",uT({width:_.wall.w,height:_.wall.h,cells:gT(9),theme:me})),ht("log",Od({width:_.log.w,height:_.log.h,entries:m,theme:me,formatTs:v})),T=M(le.floor,le.floorAlpha,-358/et-.12),x.scene.add(T),ee(W);const pt=new aw(16777215,e.theme==="paper"?1.5:1.15),ft=new ow(16777215,e.theme==="paper"?1.6:1.9);ft.position.set(-1.4,3,2.2),de.push(pt,ft),x.scene.add(pt,ft),P=B(le,-358/et-.12),x.scene.add(P),R(W),y=setInterval(()=>se(le),2600);const Mt=F??Ae();Mt&&x.setCameraPose(Mt),S=setInterval(()=>{const nt=Math.round(Math.sin(Date.now()/4e3)*90)/100;g==null||g.update({value:nt,stance:nt>=0?"net long":"net short"})},2500),window.__ws3d={stage:x,overview:Me,recenter:Ne,tour:X,stopTour:De,openAbout:oe,toggleRotate:Ce,spin:Te,poseAt:fe,rotating:()=>r.value,get orbit(){return E},openChart:re,charts:()=>U,hovered:()=>ne.value,chartAt:(nt,mt)=>{var k;return((k=ke(nt,mt))==null?void 0:k.ticker)??null},get scape(){return P},get floor(){return T},theme:()=>e.theme,layout:_,setCaption:nt=>{i.value=nt},setTilt:nt=>{S&&clearInterval(S),S=null,g==null||g.update({value:nt,stance:nt>=0?"net long":"net short"})}}}function N(){S&&clearInterval(S),S=null,T&&(T.geometry.dispose(),T.material.dispose()),T=null,Z(),ue++,r.value=!1,E=null,ae(t.value),ge(t.value),ne.value=null,pe.value="",x==null||x.dispose(),x=null,g=null}const H={trades:["A sortable, filterable canvas grid.","Click a header to sort; the funnel opens a filter you type into — there is no DOM input in 3D.","Rows are real data: select, copy as TSV, double-click to open."],candle:["A three.js candlestick chart.","Wheel zooms the series, drag pans, hover shows the crosshair and the OHLCV strip.","Overlays (Bollinger band, SMA50), a live price line and trade markers."],tilt:["A bipolar gauge.","The needle eases to each new reading; the figure and stance follow it."],wall:["A wall of mini charts drawn into ONE surface.","Hover rings a card, a click reports it, the wheel scrolls the wall.","Open positions are framed, with their P&L and entry line."],log:["A scrolling console.","Follows the tail until you scroll up; select and copy lines."]};function oe(F){if(!x)return;const W=`about-${F}`;if(x.panels.has(W)){x.expand(W);return}const le=a(),me=H[F].map($e=>({text:$e,level:"info"})),Pe=Od({width:520,height:220,entries:me,theme:e.theme,showTimestamps:!1});Pe.model.setScroll(0),x.addPopup({id:W,title:`About — ${_[F].title}`,content:Pe,look:{curvature:le.panel.curvature,scanlines:le.panel.scanlines,vignette:!1},glow:le.panel.glow,resizable:!0},{near:F})}function Ae(){const F=x==null?void 0:x.framePose(void 0,{margin:.2});if(!F)return null;const W=.24;return{position:[F.position[0],F.position[1]-W,F.position[2]],target:[F.target[0],F.target[1]-W,F.target[2]]}}function Me(){we(!1);const F=Ae();F&&x.flyTo(F,800)}function Ne(){we(!1),x!=null&&x.expandedId?x.unexpand():Me()}const Fe=F=>new Promise(W=>setTimeout(W,F));let We=null;async function X(){if(s.value){De();return}we(!1),s.value=!0;const F=++A,W=()=>A===F&&!!x,le=[{text:"Zoom out — the whole workspace in one view",run:()=>Me(),hold:1500},{text:"Fly in — □ expands a panel until it fills the view",run:()=>x.expand("trades",{ms:900}),hold:1500},{text:"Fly out — □ again restores the view you had",run:()=>x.unexpand(void 0,{ms:900}),hold:1300},{text:"Fly in on the chart …",run:()=>x.expand("candle",{ms:900}),hold:1400},{text:"… and out again",run:()=>x.unexpand(void 0,{ms:900}),hold:1100},{text:"Click a chart on the floor — it opens in the wall, and the camera flies to it",run:()=>{We="chart-BTC",re("BTC")},hold:2300},{text:"Close it — and the camera flies back",run:async()=>{await x.closePanel("chart-BTC",{ms:900}),We=null},hold:1200},{text:"Rotate — a full 360° spin: the 3D charts behind the wall come into view",run:()=>Te(!0),hold:400},{text:"Back out to the overview",run:()=>Me(),hold:1500}];for(const me of le){if(!W())break;i.value=me.text,await me.run(),await Fe(me.hold)}A===F&&(i.value="",s.value=!1)}function De(){A++,s.value=!1,i.value="",we(!1),We&&(x!=null&&x.panels.has(We))&&x.closePanel(We,{ms:0}),We=null,x==null||x.flyTo(x.getCameraPose(),0),x!=null&&x.expandedId&&x.unexpand(void 0,{ms:600})}return Qe(()=>e.theme,()=>{if(!x)return;const F=x.getCameraPose();De(),N(),Ye(F)}),Nn(()=>{Ye(null)}),th(()=>{A++,N(),delete window.__ws3d}),(F,W)=>(it(),yt("div",{class:Kt(["ws3d",`t-${n.theme}`]),style:Hn(l()),"data-testid":"ws3d"},[Ue("div",{ref_key:"host",ref:t,class:"ws3d-stage"},null,512),Ue("div",vT,[W[0]||(W[0]=Ue("span",{class:"ws3d-title"},"3D workspace",-1)),Ue("button",{class:"ws3d-btn",title:"Zoom the whole workspace out until every panel is in frame",onClick:Me},"Overview"),Ue("button",{class:"ws3d-btn",title:"Fly back to the start",onClick:Ne},"Recenter"),Ue("button",{class:Kt(["ws3d-btn",{on:r.value}]),"aria-pressed":r.value,title:"Spin the camera a full 360° around the wall — see the charts behind it (a drag or the wheel takes the camera back; click again to stop)",onClick:Ce},cn(r.value?"■ Spin":"⟳ Rotate"),11,_T),Ue("button",{class:Kt(["ws3d-btn",{on:s.value}]),title:"Play a tour: zoom out, fly in on a panel and out again, a pop-up joining the wall, a sweep around it",onClick:X},cn(s.value?"■ Stop":"▶ Tour"),3)]),i.value?(it(),yt("div",xT,cn(i.value),1)):pe.value?(it(),yt("div",yT,cn(pe.value),1)):nn("",!0),W[1]||(W[1]=Ue("div",{class:"ws3d-hint"},[pn("scroll to "),Ue("b",null,"zoom"),pn(" · drag to "),Ue("b",null,"orbit"),pn(" · "),Ue("b",null,"⟳"),pn(" spins 360° round the wall · "),Ue("b",null,"□"),pn(" expands a panel (and flies back) · "),Ue("b",null,"ⓘ"),pn(" opens a pop-up beside it · double-click a title bar to face it · right-click a panel for its display menu · the look follows the Theme menu")],-1))],6))}}),ST=pi(bT,[["__scopeId","data-v-350ec3a8"]]),wT={class:"demo-bar"},ET={class:"demo-tabs"},TT={key:1,class:"demo-btns"},AT={key:2},CT={key:3},RT={key:4},PT={class:"demo-btns"},DT=["value"],LT={class:"tab-content"},IT={class:"tab-content"},UT={class:"tab-content"},FT={class:"tab-content"},NT={class:"tab-content"},OT={class:"tab-content"},BT={key:0,class:"stage-tab"},kT=720,zT=di({__name:"App",setup(n){const e=Ee((()=>{const N=new URLSearchParams(location.search).get("tab");return["grid","workspace","stage3d","log","candle","wall","terminal","gauge"].includes(N??"")?N:"stage3d"})()),t=Ee(e.value==="stage3d"?"paper":"none"),i=at(()=>t.value!=="paper"),s=["momentum_breakout_daily","ema_adx_daily","hh_hl_trend_follow_daily","keltner_breakout_daily","donchian_breakout_daily","hma_trend_daily","adx_psar_daily","bull_flag_breakout_long_stock_daily"],r=["BTC-USD","ETH-USD","SOL-USD","AAPL","NVDA","MSFT","TSLA","AMZN","META","GOOGL"],o=["coinbase","coinbase","coinbase","alpaca","alpaca","alpaca","alpaca","alpaca","alpaca","alpaca"];function a(N,H){return+(Math.random()*(H-N)+N).toFixed(4)}function l(N){return N[Math.floor(Math.random()*N.length)]}function c(N){return N.toISOString().replace("T"," ").slice(0,19)}const u=Date.now(),h=["trending","ranging","volatile"],f=["NY","London","Tokyo","AH"],m=Array.from({length:240},(N,H)=>{const oe=H%r.length,Ae=r[oe],Me=o[oe],Ne=l(s),Fe=u-Math.floor(Math.random()*30*24*36e5),We=Math.random()<.15,X=a(10,3e3),De=a(-8,22),F=+(De-.12).toFixed(4),W=+(X*a(.2,2)).toFixed(2),le=We?null:Fe+Math.floor(Math.random()*15*24*36e5);return{timestamp:c(new Date(Fe)),entry_timestamp:c(new Date(Fe)),exit_timestamp:le?c(new Date(le)):"",product:Ae,strategy:Ne,exchange:Me,status:We?"open":"closed",entry_price:X.toFixed(4),exit_price:We?"":a(X*.92,X*1.25).toFixed(4),pnl_pct:De.toFixed(4),net_pnl_pct:F.toFixed(4),size_base:a(.001,2).toFixed(6),notional:W.toFixed(2),reason:We?"":l(["tp_hit","sl_hit","timeout","manual"]),take_profit_pct:a(10,25).toFixed(2),rsi_at_entry:a(20,80).toFixed(1),slippage_pct:(Math.random()*.08).toFixed(3),drawdown_pct:(-Math.random()*5).toFixed(2),mae_pct:(-Math.random()*3).toFixed(2),mfe_pct:(Math.random()*8).toFixed(2),hold_days:Math.floor(Math.random()*14+1),vol_score:(Math.random()*10).toFixed(1),regime:l(h),session:l(f)}}),v=N=>H=>H.value!==""&&H.value!=null&&!isNaN(Number(H.value))?Number(H.value).toFixed(N):"",_=N=>N.value!==""&&N.value!=null&&!isNaN(Number(N.value))?Number(N.value).toFixed(2)+"%":"—",p={textAlign:"right"};function d(N){var Fe,We;const H=(Fe=N.data)==null?void 0:Fe.entry_timestamp,oe=(We=N.data)==null?void 0:We.exit_timestamp;if(!H||!oe)return"—";const Ae=new Date(oe).getTime()-new Date(H).getTime();if(Ae<0)return"—";const Me=Math.floor(Ae/36e5),Ne=Math.floor(Ae%36e5/6e4);return Me>0?`${Me}h ${Ne}m`:`${Ne}m`}const x=[{headerName:"Entry Time",width:148,sort:"desc",valueGetter:N=>N.data.entry_timestamp||N.data.timestamp||""},{headerName:"Exit Time",width:148,valueGetter:N=>N.data.exit_timestamp||""},{headerName:"Duration",width:80,valueFormatter:d,cellStyle:{...p,color:"#7a90a8"}},{headerName:"Status",width:72,filter:!0,valueGetter:N=>N.data.status??"closed",cellStyle:N=>({color:N.value==="open"?"#00bc8c":"#e74c3c"}),aggFunc:"count",aggValueFormatter:N=>`${N} rows`},{field:"product",width:105,filter:!0},{field:"exchange",width:82,filter:!0},{field:"strategy",width:220,filter:!0},{field:"entry_price",width:100,headerName:"Entry",valueFormatter:v(4),cellStyle:p},{field:"exit_price",width:100,headerName:"Exit",valueFormatter:v(4),cellStyle:p},{field:"size_base",width:88,headerName:"Size",valueFormatter:v(4),cellStyle:p},{field:"notional",width:88,headerName:"Notional",valueFormatter:v(2),cellStyle:p,aggFunc:"sum",aggValueFormatter:N=>Number(N).toFixed(2)},{field:"pnl_pct",width:80,headerName:"PnL %",valueFormatter:_,cellStyle:N=>({...p,color:Number(N.value)>=0?"#00bc8c":"#e74c3c"}),aggFunc:"avg",aggValueFormatter:N=>`${Number(N).toFixed(2)}%`},{field:"net_pnl_pct",width:88,headerName:"Net PnL %",valueFormatter:_,cellStyle:N=>({...p,color:Number(N.value)>=0?"#00bc8c":"#e74c3c"}),aggFunc:"avg",aggValueFormatter:N=>`${Number(N).toFixed(2)}%`},{field:"take_profit_pct",width:72,headerName:"TP %",valueFormatter:_,cellStyle:p},{field:"rsi_at_entry",width:68,headerName:"RSI",valueFormatter:v(1),cellStyle:N=>({...p,color:Number(N.value)>65?"#e74c3c":Number(N.value)<35?"#00bc8c":"#7a90a8"}),aggFunc:"avg",aggValueFormatter:N=>Number(N).toFixed(1)},{field:"reason",width:88,filter:!0},{headerName:"Slippage %",width:72,field:"slippage_pct",cellStyle:p},{headerName:"Commission",width:88,valueGetter:N=>(Number(N.data.notional)*5e-4).toFixed(4),cellStyle:p,aggFunc:"sum",aggValueFormatter:N=>Number(N).toFixed(4)},{headerName:"Drawdown %",width:84,field:"drawdown_pct",cellStyle:{...p,color:"#e74c3c"},aggFunc:"min",aggValueFormatter:N=>`${Number(N).toFixed(2)}%`},{headerName:"MAE %",width:72,field:"mae_pct",cellStyle:{...p,color:"#e74c3c"},aggFunc:"min",aggValueFormatter:N=>`${Number(N).toFixed(2)}%`},{headerName:"MFE %",width:72,field:"mfe_pct",cellStyle:{...p,color:"#00bc8c"},aggFunc:"max",aggValueFormatter:N=>`${Number(N).toFixed(2)}%`},{headerName:"Hold Days",width:76,field:"hold_days",cellStyle:p,aggFunc:"avg",aggValueFormatter:N=>Number(N).toFixed(1)},{headerName:"Vol Score",width:76,field:"vol_score",cellStyle:p},{headerName:"Regime",width:82,field:"regime",filter:!0},{headerName:"Session",width:76,field:"session",filter:!0}],S={resizable:!0,sortable:!0},g=Ee(null),A=Ee(25),T=Ee(!0),E=Ee(!0),P=Ee(!1),y=Ee(!1),M=Ee(-1),I=Ee([{label:"QQQ",side:"left",value:"+1.4%",tone:"up"},{label:"IWM",side:"left",value:"−0.3%",tone:"down"},{label:"TLT",side:"right",value:"+0.8%",tone:"up"}]),U=at(()=>M.value>0?"net long":M.value<0?"net short":"flat"),z=at(()=>M.value<=-2?"CRASH-POSITIONED — the short tilt is the insurance paying out.":M.value<0?"tilting short — a downtrend is developing.":M.value===0?"balanced — no clear trend.":"calm tape — riding the up-trends; would flip short as a selloff develops."),Y=Ee(.31),$=at(()=>{const N=Y.value;return{label:"margin guard",hint:"liquidation headroom · reserve +$200.00",value:N,min:0,max:.6,valueText:N.toFixed(2),tone:N<.15?"down":N<.25?"warn":"up",thresholds:[{value:.25,label:"top-up",color:"neutral"},{value:.15,label:"de-risk",color:"left"},{value:.05,label:"halt",color:"left"}]}});function q(){let N=M.value;for(;N===M.value;)N=Math.floor(Math.random()*9)-4;M.value=N,Y.value=+(.03+Math.random()*.5).toFixed(2)}const Q=Ee(typeof window<"u"?window.innerWidth:1200),V=at(()=>Q.value<kT);function ie(){Q.value=window.innerWidth}Nn(()=>window.addEventListener("resize",ie)),Jn(()=>window.removeEventListener("resize",ie)),Qe(V,N=>{N&&e.value==="workspace"&&(e.value="grid")},{immediate:!0});const B=Ee(!1),j=Ee(""),Z=Ee("all"),de=Ee(0),ne=Ee(!0),pe=Ee(!1),be=Ee(!1);Qe(e,N=>{N==="grid"&&de.value++});function ye(N){g.value=N.api,window.__cathodeGridApi=N.api,N.api.setGridOption("rowData",m),Z.value!=="all"&&He(Z.value)}function ke(N){var oe;const H=N.target.value;j.value=H,(oe=g.value)==null||oe.setGridOption("quickFilterText",H)}function He(N){var H,oe,Ae;Z.value=N,N==="all"?(H=g.value)==null||H.setFilterModel(null):(oe=g.value)==null||oe.setFilterModel({status:{type:"equals",filter:N}}),(Ae=g.value)==null||Ae.onFilterChanged()}const Ge={trades:"Trades",chart:"Chart",log:"Log",terminal:"Terminal"};function Se(N,H){const Ae=Math.round(N*.62)-12,Me=Ae+12*2,Ne=N-Me-12,Fe=Math.round(H*.62),We=Fe+12*2,X=H-We-12;return{trades:{x:12,y:12,w:Ae,h:Fe,visible:!0,minimized:!1,maximized:!1,zIndex:1},chart:{x:Me,y:12,w:Ne,h:Fe,visible:!0,minimized:!1,maximized:!1,zIndex:2},log:{x:12,y:We,w:Ae,h:X,visible:!0,minimized:!1,maximized:!1,zIndex:3},terminal:{x:Me,y:We,w:Ne,h:X,visible:!0,minimized:!1,maximized:!1,zIndex:4}}}const D=Se(window.innerWidth,window.innerHeight-88),O=[{level:"info",text:"▲  XLM     momentum breakout     ENTRY  size 2,134.55  notional $3,140"},{level:"success",text:"✓  HIGH    ema adx               EXIT   +2.76%   pnl +$86.75"},{level:"error",text:"✕  ZEC     hh hl trend follow    EXIT   -4.00%   pnl -$120.00"},{level:"info",text:"▲  SOL     keltner breakout      ENTRY  size 1,090     notional $4,580"},{level:"success",text:"✓  AVAX    donchian breakout     EXIT   +1.12%   pnl +$23.40"},{level:"debug",text:"··  scanner pass — 142 products evaluated, 3 entries fired, 11 in cooldown"},{level:"warn",text:"⚠  rate-limit cooldown 8s on coinbase market_trades — backing off, retry in 8s"},{level:"info",text:"▲  ADA     atr trend             ENTRY  size 4,209.18  notional $2,740"},{level:"success",text:"✓  ETH     macd cross daily      EXIT   +0.83%   pnl +$41.90"},{level:"debug",text:"··  heartbeat: 23 agents alive, 4 with open positions, 0 stalled"},{level:"info",text:"▲  HBAR    rsi oversold bounce   ENTRY  size 18,420   notional $1,985"},{level:"warn",text:"⚠  spread guard: skipping FOO-USD — bid/ask 0.81% > 0.50% threshold"},{level:"success",text:"✓  PENGU   profit floor flat     EXIT   +2.53%   pnl +$248.90"},{level:"debug",text:"··  regime classified FLAT (btc 0.6%, hysteresis sticky 6/8 windows)"},{level:"info",text:"▲  LINK    bb squeeze            ENTRY  size 287       notional $4,210"},{level:"error",text:"✕  L3      macd cross daily      EXIT   -13.44%  pnl -$1,830  flagged for watchlist"},{level:"success",text:"✓  KO      bull flag breakout    EXIT   +1.94%   pnl +$189.55"},{level:"info",text:"▲  TROLL   trend tf basic        ENTRY  size 16,750   notional $750"},{level:"debug",text:'··  spec reload: macd_cross_daily — scan_whitelist now ["ETH-USD","SOL-USD"] (was wide)'},{level:"success",text:"✓  TROLL   trend tf basic        EXIT   +3.15%   pnl +$23.70   PROFIT_FLOOR_FLAT"}];(()=>{const N=[],H=Date.now()-45e5;for(let oe=0;oe<140;oe++){const Ae=O[oe%O.length];N.push({ts:H+oe*32e3,text:Ae.text,level:Ae.level})}return N})();const R=[{level:"info",text:"Scanner cycle complete — 0 candidates passed filter"},{level:"info",text:"Heartbeat OK · agents 35/35 healthy · uptime 4h 12m"},{level:"success",text:"BB_BREAKOUT entry filled · KO-USDC @ 79.68 · size 122.63 · notional $9,771.15"},{level:"warn",text:"API rate limit warning — 87/100 calls in last 60s window, backing off"},{level:"error",text:"Loop error: code: 429, message: too many requests"},{level:"debug",text:"macd.bullish=true adx.trending=true adx.bullish=true trend.up=true → MACD_TREND eligible"},{level:"info",text:"Regime classified FLAT (btc 0.6%, hysteresis sticky)"},{level:"success",text:"PROFIT_FLOOR_FLAT exit · PENGU-USDC · entry 0.009869 → 0.010183 · +2.53%"},{level:"warn",text:"Position drift: ZEC-USDC underwater 12h · holding for signal exit"},{level:"info",text:'Spec reload: macd_cross_daily — scan_whitelist now ["ETH-USD","SOL-USD"] (was wide)'},{level:"error",text:"L3-USDC × macd_cross_daily SL hit at -13.44% in 4h — flagging for watchlist"},{level:"debug",text:"Wrapping a deliberately long single-line entry to exercise word-wrap behaviour. The component should split this across multiple visual lines without breaking the surrounding theme, and continuation lines should align under the text column rather than the timestamp prefix. This is also a soft-test of monospace measurement under different canvas widths."}],ge=Ee([]),re=[{level:"info",text:"commands:"},{level:"success",text:"  help                 — this list"},{level:"success",text:"  echo <text>          — print text back"},{level:"success",text:"  time                 — ISO-8601 timestamp"},{level:"success",text:"  date                 — human-readable date"},{level:"success",text:"  whoami               — current user (faked)"},{level:"success",text:"  pwd                  — current directory (faked)"},{level:"success",text:"  uname                — fake system info"},{level:"success",text:"  ls                   — fake file listing"},{level:"success",text:"  cat <name>           — fake file contents"},{level:"success",text:"  ping <host>          — simulated latency"},{level:"success",text:"  colors               — show every log-level colour"},{level:"success",text:"  cowsay <text>        — ASCII cow"},{level:"success",text:"  joke                 — deterministic groaner"},{level:"success",text:"  motd                 — message of the day"},{level:"success",text:"  fail                 — emit a fake error"},{level:"success",text:"  clear                — wipe scrollback"}],se=Ee([{level:"info",text:"CathodeTerminal demo"},...re]),ue=Ee(!1),xe={help:()=>re,echo:N=>({level:"info",text:N||""}),time:()=>({level:"success",text:new Date().toISOString()}),date:()=>({level:"success",text:new Date().toString().replace(/\(.*\)$/,"").trim()}),whoami:()=>({level:"success",text:"cathode-operator"}),pwd:()=>({level:"success",text:"/home/cathode/projects/demo"}),uname:()=>[{level:"success",text:"Cathode 1.0.0 (canvas-1280x720)"},{level:"debug",text:"kernel: vue3-three.js / shader: barrel-r2 / tube: phosphor-emerald"}],ls:()=>[{level:"info",text:"README.md      ROADMAP.md      package.json"},{level:"info",text:"src/           demo/           tests/"},{level:"info",text:"dist/          node_modules/   playwright.config.ts"}],cat:N=>{const H=N.trim();return H?H==="README.md"?[{level:"info",text:"# @stratchai/cathode"},{level:"info",text:""},{level:"info",text:"CRT-styled Vue 3 component library for financial UIs."},{level:"info",text:"Barrel-distorted canvas controls — terminals from a trading floor."}]:H==="package.json"?[{level:"info",text:"{"},{level:"info",text:'  "name": "@stratchai/cathode",'},{level:"info",text:'  "version": "0.1.0",'},{level:"info",text:'  "type": "module"'},{level:"info",text:"}"}]:{level:"error",text:`cat: ${H}: no such file (try README.md or package.json)`}:{level:"error",text:"usage: cat <file>"}},ping:N=>{const H=N.trim()||"localhost",oe=[{level:"info",text:`PING ${H}: 56 data bytes`}];for(let Ae=0;Ae<4;Ae++){const Me=(12+Math.random()*18).toFixed(1);oe.push({level:"success",text:`64 bytes from ${H}: icmp_seq=${Ae} ttl=64 time=${Me} ms`})}return oe},colors:()=>[{level:"info",text:"level: info    — neutral output"},{level:"success",text:"level: success — happy path"},{level:"warn",text:"level: warn    — heads-up"},{level:"error",text:"level: error   — something broke"},{level:"debug",text:"level: debug   — diagnostic chatter"}],cowsay:N=>{const H=N.trim()||"moo",oe="─".repeat(Math.max(2,H.length+2));return[{level:"info",text:` ╭${oe}╮`},{level:"info",text:` │ ${H} │`},{level:"info",text:` ╰${oe}╯`},{level:"info",text:"         \\   ^__^"},{level:"info",text:"          \\  (oo)\\_______"},{level:"info",text:"             (__)\\       )\\/\\"},{level:"info",text:"                 ||----w |"},{level:"info",text:"                 ||     ||"}]},joke:()=>{const N=["There are 10 kinds of people: those who get binary and those who don't.","Why did the programmer quit his job? Because he didn't get arrays.",'A SQL query walks into a bar, walks up to two tables and asks: "may I JOIN you?"',"I would tell you a UDP joke, but you might not get it.","Why do Java developers wear glasses? Because they don't C#."];return{level:"info",text:N[Math.floor(Math.random()*N.length)]}},motd:()=>[{level:"success",text:"═══ Cathode CRT — message of the day ═══"},{level:"info",text:"Phosphor temperature nominal. Scanlines steady. Glow within tolerance."},{level:"debug",text:"last boot: just now · uptime: a few moments · load: 0.42"}],fail:()=>({level:"error",text:"simulated failure: nothing actually went wrong"})};function fe(N){se.value=[...se.value,{level:"info",text:`→ ${N}`}];const H=N.trim();if(!H)return;if(H==="clear"){se.value=[];return}const oe=H.indexOf(" "),Ae=oe===-1?H:H.slice(0,oe),Me=oe===-1?"":H.slice(oe+1),Ne=xe[Ae];let Fe;Ne?Fe=Ne(Me):Fe={level:"warn",text:`unknown command: ${Ae} — type 'help' for the demo vocabulary`},ue.value=!0,setTimeout(()=>{if(Fe!==null){const We=Array.isArray(Fe)?Fe:[Fe];se.value=[...se.value,...We]}ue.value=!1},180)}const b=["BTC","ETH","SOL","ARB","UNI","DASH","ZEC","AVAX","DOGE","LINK","TAO","NEAR","SPY","QQQ","NVDA","TSLA"].map((N,H)=>{const oe=L(90+H*7%60),Ae=(oe[oe.length-1].close/oe[0].close-1)*100;return{id:N,title:N,badge:H>=12?"EQ":"₿",note:`${Ae>=0?"+":""}${Ae.toFixed(1)}%`,noteColor:Ae>=0?"#00bc8c":"#e74c3c",open:H%5===0,candles:oe}});function L(N){const H=[];let oe=6e4;const Ae=Date.now()-N*36e5;for(let Me=0;Me<N;Me++){const Ne=(Math.random()-.495)*oe*.012,Fe=oe,We=Math.max(1,oe+Ne),X=Math.max(Fe,We)*(1+Math.random()*.005),De=Math.min(Fe,We)*(1-Math.random()*.005),F=Math.round(20+Math.random()*80);H.push({start:Ae+Me*36e5,open:Fe,close:We,high:X,low:De,volume:F}),oe=We}return H}const G=Ee(L(300));function ee(N,H){const oe=new Array(N.length).fill(NaN);let Ae=0;for(let Me=0;Me<N.length;Me++)Ae+=N[Me],Me>=H&&(Ae-=N[Me-H]),Me+1>=H&&(oe[Me]=Ae/H);return oe}function ae(N,H){const oe=new Array(N.length).fill(NaN);if(!N.length)return oe;const Ae=2/(H+1);let Me=N[0];oe[0]=Me;for(let Ne=1;Ne<N.length;Ne++)Me=N[Ne]*Ae+Me*(1-Ae),oe[Ne]=Me;for(let Ne=0;Ne<Math.min(H-1,N.length);Ne++)oe[Ne]=NaN;return oe}function Te(N,H=20,oe=2){const Ae=ee(N,H),Me=new Array(N.length).fill(NaN),Ne=new Array(N.length).fill(NaN);for(let Fe=H-1;Fe<N.length;Fe++){let We=0;for(let De=Fe-H+1;De<=Fe;De++){const F=N[De]-Ae[Fe];We+=F*F}const X=Math.sqrt(We/H);Me[Fe]=Ae[Fe]+oe*X,Ne[Fe]=Ae[Fe]-oe*X}return{upper:Me,middle:Ae,lower:Ne}}const we=at(()=>{const N=G.value.map(oe=>oe.close),H=Te(N,20,2);return[{kind:"band",upper:H.upper,middle:H.middle,lower:H.lower,color:"#40a0f0",fillAlpha:.06,middleDashed:!0,label:"BB(20,2)"},{kind:"line",data:ae(N,10),color:"#26a69a",lineWidth:1,label:"EMA(10)"},{kind:"line",data:ae(N,50),color:"#ffd060",lineWidth:1,label:"EMA(50)"}]}),Ce=at(()=>{const N=G.value;if(N.length<130)return[];const H=oe=>N[oe];return[{timestamp:H(N.length-120).start,price:H(N.length-120).low,kind:"entry",label:"BB_BREAKOUT_ENTRY"},{timestamp:H(N.length-100).start,price:H(N.length-100).high,kind:"exit",label:"PROFIT_FLOOR"},{timestamp:H(N.length-80).start,price:H(N.length-80).low,kind:"entry",label:"EMA_CROSS_ENTRY"},{timestamp:H(N.length-60).start,price:H(N.length-60).high,kind:"exit",label:"EMA_CROSS_EXIT"},{timestamp:H(N.length-40).start,price:H(N.length-40).low,kind:"entry",label:"ADX_PSAR_ENTRY"},{timestamp:H(N.length-20).start,price:H(N.length-20).high,kind:"exit",label:"PROFIT_FLOOR_FLAT"}]});typeof window<"u"&&(window.__cathodeDebug={getDemoMarkerCanvasCoords(){const N=G.value,H=Ce.value;if(!N.length||!H.length)return[];const oe=document.querySelector('.tab-content:not([style*="display: none"]) canvas');if(!oe)return[];const Ae=oe.width/(window.devicePixelRatio||1),Me=oe.height/(window.devicePixelRatio||1),Ne=8,Fe=56,We=8,X=22,De=8,F=Ae-Ne-Fe,W=Math.max(1,Math.floor(F/De)),le=Math.max(0,N.length-W);let me=1/0,Pe=-1/0;for(let pt=le;pt<N.length;pt++)N[pt].low<me&&(me=N[pt].low),N[pt].high>Pe&&(Pe=N[pt].high);const $e=(Pe-me)*.04;me-=$e,Pe+=$e;const et=We,Je=We+(Me-We-X-4)*(1-.18),ht=[];for(const pt of H){const ft=N[1].start-N[0].start;let Mt=-1;for(let k=0;k<N.length;k++)if(Math.abs(N[k].start-pt.timestamp)<=ft*.5){Mt=k;break}if(Mt<le||Mt>=N.length)continue;const nt=Ne+(Mt-le+.5)*De,mt=et+(1-(pt.price-me)/(Pe-me))*(Je-et);ht.push({x:nt,y:mt,kind:pt.kind,label:pt.label||""})}return ht}});function Ye(){const N=[],H=Date.now()-54e5;for(let oe=0;oe<320;oe++){const Ae=R[oe%R.length];N.push({ts:H+oe*16e3,text:Ae.text,level:Ae.level})}ge.value=N}return Ye(),(N,H)=>(it(),yt("div",{class:Kt(["demo-shell",{"cathode-light":!i.value,mobile:V.value}])},[Ue("div",wT,[H[31]||(H[31]=Ue("span",{class:"demo-title"},"⬛ CATHODE",-1)),Ue("div",ET,[Ue("button",{class:Kt(["tab-btn",{active:e.value==="stage3d"}]),onClick:H[0]||(H[0]=oe=>e.value="stage3d")}," 3D Workspace ",2),V.value?nn("",!0):(it(),yt("button",{key:0,class:Kt(["tab-btn",{active:e.value==="workspace"}]),onClick:H[1]||(H[1]=oe=>e.value="workspace")}," Workspace ",2)),Ue("button",{class:Kt(["tab-btn",{active:e.value==="grid"}]),onClick:H[2]||(H[2]=oe=>e.value="grid")}," Grid ",2),Ue("button",{class:Kt(["tab-btn",{active:e.value==="log"}]),onClick:H[3]||(H[3]=oe=>e.value="log")}," Log ",2),Ue("button",{class:Kt(["tab-btn",{active:e.value==="wall"}]),onClick:H[4]||(H[4]=oe=>e.value="wall")}," WALL ",2),Ue("button",{class:Kt(["tab-btn",{active:e.value==="candle"}]),onClick:H[5]||(H[5]=oe=>e.value="candle")}," Candle ",2),Ue("button",{class:Kt(["tab-btn",{active:e.value==="terminal"}]),onClick:H[6]||(H[6]=oe=>e.value="terminal")}," Terminal ",2),Ue("button",{class:Kt(["tab-btn",{active:e.value==="gauge"}]),onClick:H[7]||(H[7]=oe=>e.value="gauge")}," Gauge ",2)]),H[32]||(H[32]=Ue("label",null,"Theme",-1)),jt(Ue("select",{"onUpdate:modelValue":H[8]||(H[8]=oe=>t.value=oe)},[...H[22]||(H[22]=[Ue("option",{value:"none"},"Default (dark)",-1),Ue("option",{value:"phosphor"},"Phosphor Green",-1),Ue("option",{value:"amber"},"Amber",-1),Ue("option",{value:"paper"},"Paper (light)",-1)])],512),[[R0,t.value]]),e.value!=="stage3d"?(it(),yt(gn,{key:0},[Ue("label",null,"Curve "+cn(A.value)+" · "+cn(A.value<0?"concave":A.value>0?"convex":"flat"),1),jt(Ue("input",{type:"range",min:"-45",max:"45",step:"1","onUpdate:modelValue":H[9]||(H[9]=oe=>A.value=oe),style:{width:"110px"}},null,512),[[em,A.value,void 0,{number:!0}]]),Ue("label",null,[jt(Ue("input",{type:"checkbox","onUpdate:modelValue":H[10]||(H[10]=oe=>T.value=oe),"data-testid":"cf-bendfield"},null,512),[[as,T.value]]),H[23]||(H[23]=pn(" Field",-1))]),Ue("label",null,[jt(Ue("input",{type:"checkbox","onUpdate:modelValue":H[11]||(H[11]=oe=>E.value=oe)},null,512),[[as,E.value]]),H[24]||(H[24]=pn(" Scanlines",-1))]),Ue("label",null,[jt(Ue("input",{type:"checkbox","onUpdate:modelValue":H[12]||(H[12]=oe=>B.value=oe)},null,512),[[as,B.value]]),H[25]||(H[25]=pn(" Glow",-1))]),Ue("label",null,[jt(Ue("input",{type:"checkbox","onUpdate:modelValue":H[13]||(H[13]=oe=>P.value=oe),"data-testid":"cf-magnify"},null,512),[[as,P.value]]),H[26]||(H[26]=pn(" Magnify ",-1))]),Ue("label",null,[jt(Ue("input",{type:"checkbox","onUpdate:modelValue":H[14]||(H[14]=oe=>y.value=oe),"data-testid":"cf-show-loaders"},null,512),[[as,y.value]]),H[27]||(H[27]=pn(" Show loaders ",-1))])],64)):nn("",!0),e.value==="gauge"?(it(),yt("div",TT,[Ue("button",{"data-testid":"cf-tilt",onClick:q},"Tilt")])):nn("",!0),e.value==="candle"?(it(),yt("label",AT,[jt(Ue("input",{type:"checkbox","onUpdate:modelValue":H[15]||(H[15]=oe=>ne.value=oe),"data-testid":"cf-show-indicators"},null,512),[[as,ne.value]]),H[28]||(H[28]=pn(" Indicators ",-1))])):nn("",!0),e.value==="candle"?(it(),yt("label",CT,[jt(Ue("input",{type:"checkbox","onUpdate:modelValue":H[16]||(H[16]=oe=>pe.value=oe),"data-testid":"cf-flat"},null,512),[[as,pe.value]]),H[29]||(H[29]=pn(" Flat (no GL) ",-1))])):nn("",!0),e.value==="candle"?(it(),yt("label",RT,[jt(Ue("input",{type:"checkbox","onUpdate:modelValue":H[17]||(H[17]=oe=>be.value=oe),"data-testid":"cf-compact"},null,512),[[as,be.value]]),H[30]||(H[30]=pn(" Compact ",-1))])):nn("",!0),H[33]||(H[33]=Ue("div",{class:"demo-spacer"},null,-1)),e.value==="grid"?(it(),yt(gn,{key:5},[Ue("div",PT,[Ue("button",{class:Kt({active:Z.value==="all"}),onClick:H[18]||(H[18]=oe=>He("all"))},"All",2),Ue("button",{class:Kt({active:Z.value==="open"}),onClick:H[19]||(H[19]=oe=>He("open"))},"Open",2),Ue("button",{class:Kt({active:Z.value==="closed"}),onClick:H[20]||(H[20]=oe=>He("closed"))},"Closed",2)]),Ue("input",{class:"demo-filter",placeholder:"Quick filter…",value:j.value,onInput:ke},null,40,DT)],64)):nn("",!0)]),jt(Ue("div",LT,[y.value?(it(),Vt(Oi,{key:0,theme:t.value,curvature:A.value,scanlines:E.value,glow:B.value,"bend-field":T.value,label:"LOADING TRADES"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(it(),Vt(wd,{key:de.value,"column-defs":x,"default-col-def":S,"row-height":28,theme:t.value,curvature:A.value,scanlines:E.value,glow:B.value,magnify:P.value,pagination:!0,"pagination-page-size":50,onGridReady:ye},null,8,["theme","curvature","scanlines","glow","magnify"]))],512),[[ps,e.value==="grid"]]),jt(Ue("div",IT,[y.value?(it(),Vt(Oi,{key:0,theme:t.value,curvature:A.value,scanlines:E.value,glow:B.value,"bend-field":T.value,label:"OPENING LOG"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(it(),Vt(ku,{key:1,entries:ge.value,theme:t.value,curvature:A.value,scanlines:E.value,glow:B.value,magnify:P.value,"word-wrap":!1},null,8,["entries","theme","curvature","scanlines","glow","magnify"]))],512),[[ps,e.value==="log"]]),jt(Ue("div",UT,[y.value?(it(),Vt(Oi,{key:0,theme:t.value,curvature:A.value,scanlines:E.value,glow:B.value,"bend-field":T.value,label:"STREAMING CANDLES"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(it(),Vt(Ad,{key:`cf-${pe.value}`,candles:G.value,overlays:ne.value?we.value:[],markers:ne.value?Ce.value:[],theme:t.value,curvature:A.value,scanlines:E.value,glow:B.value,flat:pe.value,compact:be.value,magnify:P.value},null,8,["candles","overlays","markers","theme","curvature","scanlines","glow","flat","compact","magnify"]))],512),[[ps,e.value==="candle"]]),jt(Ue("div",FT,[Bt(BE,{cells:At(b),theme:t.value,curvature:A.value,scanlines:E.value,glow:B.value,magnify:P.value,"bend-field":T.value,onCellClick:H[21]||(H[21]=oe=>console.log("wall cell:",oe))},null,8,["cells","theme","curvature","scanlines","glow","magnify","bend-field"])],512),[[ps,e.value==="wall"]]),jt(Ue("div",NT,[y.value?(it(),Vt(Oi,{key:0,theme:t.value,curvature:A.value,scanlines:E.value,glow:B.value,"bend-field":T.value,label:"READING THE BOOK"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(it(),Vt(zE,{key:1,theme:t.value,curvature:A.value,scanlines:E.value,glow:B.value,magnify:P.value,value:M.value,min:-6,max:6,stance:U.value,sub:"1 long · 2 short · 3 flat","left-label":"short","right-label":"long","side-letters":["S","L"],marks:[{value:-2,label:"crash-positioned",color:"left"},{value:3,label:"calm tape",color:"neutral"}],meter:$.value,caption:z.value,note:"Insurance, not alpha — judge it by crash-protection, not a calm-month P&L. It bleeds a small premium in quiet tape and pays off when the long books crash.",items:I.value,"empty-text":"Flat — no positions."},null,8,["theme","curvature","scanlines","glow","magnify","value","stance","meter","caption","items"]))],512),[[ps,e.value==="gauge"]]),jt(Ue("div",OT,[y.value?(it(),Vt(Oi,{key:0,theme:t.value,curvature:A.value,scanlines:E.value,glow:B.value,"bend-field":T.value,label:"ATTACHING TTY"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(it(),Vt(Cd,{key:1,entries:se.value,theme:t.value,curvature:A.value,scanlines:E.value,glow:B.value,magnify:P.value,busy:ue.value,prompt:"→ ",placeholder:"type a command (try: help, echo …, time)",onSubmit:fe},null,8,["entries","theme","curvature","scanlines","glow","magnify","busy"]))],512),[[ps,e.value==="terminal"]]),e.value==="stage3d"?(it(),yt("div",BT,[Bt(ST,{theme:t.value},null,8,["theme"])])):nn("",!0),jt(Bt(ME,{"storage-key":"cathode.demo.layout","initial-layout":At(D),"container-titles":Ge},{default:Vs(()=>[Bt(La,{id:"trades",title:"Trades",curvature:A.value,canvas:""},{default:Vs(({resizeKey:oe})=>[y.value?(it(),Vt(Oi,{key:0,theme:t.value,curvature:A.value,scanlines:E.value,glow:B.value,"bend-field":T.value,label:"LOADING TRADES"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(it(),Vt(wd,{key:oe,"column-defs":x,"default-col-def":S,"row-height":26,theme:t.value,curvature:A.value,scanlines:E.value,glow:B.value,magnify:P.value,pagination:!0,"pagination-page-size":50,onGridReady:ye},null,8,["theme","curvature","scanlines","glow","magnify"]))]),_:1},8,["curvature"]),Bt(La,{id:"chart",title:"Chart",curvature:A.value,canvas:""},{default:Vs(({resizeKey:oe})=>[y.value?(it(),Vt(Oi,{key:0,theme:t.value,curvature:A.value,scanlines:E.value,glow:B.value,"bend-field":T.value,label:"STREAMING CANDLES"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(it(),Vt(Ad,{key:oe,candles:G.value,overlays:we.value,markers:Ce.value,theme:t.value,curvature:A.value,scanlines:E.value,glow:B.value,magnify:P.value},null,8,["candles","overlays","markers","theme","curvature","scanlines","glow","magnify"]))]),_:1},8,["curvature"]),Bt(La,{id:"log",title:"Log",curvature:A.value,canvas:""},{default:Vs(()=>[y.value?(it(),Vt(Oi,{key:0,theme:t.value,curvature:A.value,scanlines:E.value,glow:B.value,"bend-field":T.value,label:"OPENING LOG"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(it(),Vt(ku,{key:1,entries:ge.value,theme:t.value,curvature:A.value,scanlines:E.value,glow:B.value,magnify:P.value,"word-wrap":!1},null,8,["entries","theme","curvature","scanlines","glow","magnify"]))]),_:1},8,["curvature"]),Bt(La,{id:"terminal",title:"Terminal",curvature:A.value,canvas:""},{default:Vs(()=>[y.value?(it(),Vt(Oi,{key:0,theme:t.value,curvature:A.value,scanlines:E.value,glow:B.value,"bend-field":T.value,label:"ATTACHING TTY"},null,8,["theme","curvature","scanlines","glow","bend-field"])):(it(),Vt(Cd,{key:1,entries:se.value,theme:t.value,curvature:A.value,scanlines:E.value,glow:B.value,magnify:P.value,busy:ue.value,prompt:"→ ",onSubmit:fe},null,8,["entries","theme","curvature","scanlines","glow","magnify","busy"]))]),_:1},8,["curvature"])]),_:1},8,["initial-layout"]),[[ps,e.value==="workspace"]])],2))}}),HT=pi(zT,[["__scopeId","data-v-bdd27823"]]);F0(HT).mount("#app");
