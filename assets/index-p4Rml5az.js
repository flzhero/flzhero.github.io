const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Gaode-Cg9FjKdS.js","assets/leaflet-src-DShOyppd.js","assets/Leaflet.ChinaGaoDeTileLayer-BO8g0Sfs.js","assets/gcoord.esm-bundler-Dfi7ONVX.js","assets/Leaflet.ChinaBaiduTileLayer-CYvJr-SZ.js","assets/Gaode-C_exceL3.css","assets/Baidu-6rTrPbdl.js","assets/Baidu-CpJgErTl.css","assets/Tdt-DV8ty8_B.js","assets/Tdt-C2Hfg95W.css","assets/Tengxun-DIMy_Yuz.js","assets/Tengxun-Bn18ssOC.css","assets/ImageOverlay-BIp6ssOU.js","assets/ImageOverlay-C-9HeAkJ.css","assets/VideoOverlay-Dt0aQWKD.js","assets/VideoOverlay-DTILtfqi.css","assets/SvgOverlay-xgmyY2Vr.js","assets/SvgOverlay-Dafckuhn.css","assets/GeoJson-_6Fk88Jv.js","assets/GeoJson-BTed-VEX.css","assets/Overlays-BCSCgjR2.js","assets/marker_red-Bzi8hjgV.js","assets/Overlays-CNJGPsbh.css","assets/WebGLHeat-RriDyHPD.js","assets/WebGLHeat-Bs9-S9d7.css","assets/Heat-W-iWneRn.js","assets/Heat-CKl45n1Y.css","assets/PointAggregation-XB0jghk1.js","assets/PointAggregation-BmKZ5mAY.css","assets/GraphicsDrawingAndEditing-LM8SmHOk.js","assets/GraphicsDrawingAndEditing-Bwh-qrAC.css","assets/ExportPicture-CnN1UW9Z.js","assets/ExportPicture-B8mX0Bn8.css","assets/GradientPolyline-Dn3u7Ucz.js","assets/GradientPolyline-DQDlH0OV.css","assets/MeasureDistance-Dpp2Tog4.js","assets/MeasureDistance-CfLqc75G.css","assets/TrackPlayer-CVRnAsQ8.js","assets/TrackPlayer-DixlYMG3.css","assets/Velocity-Cqtps4gP.js","assets/Velocity-BR2sZGi3.css","assets/Points-BovmCcfk.js","assets/Points-BfbpD3ug.css","assets/Scatter-xhqRvu7p.js","assets/Leaflet.Echarts-BfvzqbrZ.js","assets/Scatter-h8HCoHhv.css","assets/Migrate-DcQPo-3E.js","assets/Migrate-DGHGjeMG.css","assets/Test-BlyJ__Fh.js","assets/Test-C98KzW82.css"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();/**
* @vue/shared v3.5.16
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**//*! #__NO_SIDE_EFFECTS__ */function Gc(n){const e=Object.create(null);for(const t of n.split(","))e[t]=1;return t=>t in e}const $e={},Yr=[],bn=()=>{},x1=()=>!1,al=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),Fc=n=>n.startsWith("onUpdate:"),ot=Object.assign,Hc=(n,e)=>{const t=n.indexOf(e);t>-1&&n.splice(t,1)},Q1=Object.prototype.hasOwnProperty,ge=(n,e)=>Q1.call(n,e),J=Array.isArray,Wr=n=>cl(n)==="[object Map]",yp=n=>cl(n)==="[object Set]",re=n=>typeof n=="function",je=n=>typeof n=="string",jn=n=>typeof n=="symbol",Re=n=>n!==null&&typeof n=="object",vp=n=>(Re(n)||re(n))&&re(n.then)&&re(n.catch),bp=Object.prototype.toString,cl=n=>bp.call(n),w1=n=>cl(n).slice(8,-1),Sp=n=>cl(n)==="[object Object]",Kc=n=>je(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,Xi=Gc(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),hl=n=>{const e=Object.create(null);return t=>e[t]||(e[t]=n(t))},k1=/-(\w)/g,Yt=hl(n=>n.replace(k1,(e,t)=>t?t.toUpperCase():"")),P1=/\B([A-Z])/g,Rr=hl(n=>n.replace(P1,"-$1").toLowerCase()),fl=hl(n=>n.charAt(0).toUpperCase()+n.slice(1)),Vl=hl(n=>n?`on${fl(n)}`:""),ir=(n,e)=>!Object.is(n,e),zl=(n,...e)=>{for(let t=0;t<n.length;t++)n[t](...e)},xp=(n,e,t,r=!1)=>{Object.defineProperty(n,e,{configurable:!0,enumerable:!1,writable:r,value:t})},$1=n=>{const e=parseFloat(n);return isNaN(e)?n:e};let lf;const ul=()=>lf||(lf=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Kn(n){if(J(n)){const e={};for(let t=0;t<n.length;t++){const r=n[t],i=je(r)?L1(r):Kn(r);if(i)for(const s in i)e[s]=i[s]}return e}else if(je(n)||Re(n))return n}const T1=/;(?![^(]*\))/g,C1=/:([^]+)/,_1=/\/\*[^]*?\*\//g;function L1(n){const e={};return n.replace(_1,"").split(T1).forEach(t=>{if(t){const r=t.split(C1);r.length>1&&(e[r[0].trim()]=r[1].trim())}}),e}function Fi(n){let e="";if(je(n))e=n;else if(J(n))for(let t=0;t<n.length;t++){const r=Fi(n[t]);r&&(e+=r+" ")}else if(Re(n))for(const t in n)n[t]&&(e+=t+" ");return e.trim()}const R1="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",M1=Gc(R1);function Qp(n){return!!n||n===""}const wp=n=>!!(n&&n.__v_isRef===!0),kp=n=>je(n)?n:n==null?"":J(n)||Re(n)&&(n.toString===bp||!re(n.toString))?wp(n)?kp(n.value):JSON.stringify(n,Pp,2):String(n),Pp=(n,e)=>wp(e)?Pp(n,e.value):Wr(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((t,[r,i],s)=>(t[jl(r,s)+" =>"]=i,t),{})}:yp(e)?{[`Set(${e.size})`]:[...e.values()].map(t=>jl(t))}:jn(e)?jl(e):Re(e)&&!J(e)&&!Sp(e)?String(e):e,jl=(n,e="")=>{var t;return jn(n)?`Symbol(${(t=n.description)!=null?t:e})`:n};/**
* @vue/reactivity v3.5.16
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let gt;class A1{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.parent=gt,!e&&gt&&(this.index=(gt.scopes||(gt.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes)for(e=0,t=this.scopes.length;e<t;e++)this.scopes[e].pause();for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes)for(e=0,t=this.scopes.length;e<t;e++)this.scopes[e].resume();for(e=0,t=this.effects.length;e<t;e++)this.effects[e].resume()}}run(e){if(this._active){const t=gt;try{return gt=this,e()}finally{gt=t}}}on(){++this._on===1&&(this.prevScope=gt,gt=this)}off(){this._on>0&&--this._on===0&&(gt=this.prevScope,this.prevScope=void 0)}stop(e){if(this._active){this._active=!1;let t,r;for(t=0,r=this.effects.length;t<r;t++)this.effects[t].stop();for(this.effects.length=0,t=0,r=this.cleanups.length;t<r;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){for(t=0,r=this.scopes.length;t<r;t++)this.scopes[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const i=this.parent.scopes.pop();i&&i!==this&&(this.parent.scopes[this.index]=i,i.index=this.index)}this.parent=void 0}}}function Z1(){return gt}let Pe;const Yl=new WeakSet;class $p{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,gt&&gt.active&&gt.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Yl.has(this)&&(Yl.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Cp(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,af(this),_p(this);const e=Pe,t=Gt;Pe=this,Gt=!0;try{return this.fn()}finally{Lp(this),Pe=e,Gt=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)th(e);this.deps=this.depsTail=void 0,af(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Yl.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Za(this)&&this.run()}get dirty(){return Za(this)}}let Tp=0,Ei,Di;function Cp(n,e=!1){if(n.flags|=8,e){n.next=Di,Di=n;return}n.next=Ei,Ei=n}function Jc(){Tp++}function eh(){if(--Tp>0)return;if(Di){let e=Di;for(Di=void 0;e;){const t=e.next;e.next=void 0,e.flags&=-9,e=t}}let n;for(;Ei;){let e=Ei;for(Ei=void 0;e;){const t=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(r){n||(n=r)}e=t}}if(n)throw n}function _p(n){for(let e=n.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function Lp(n){let e,t=n.depsTail,r=t;for(;r;){const i=r.prevDep;r.version===-1?(r===t&&(t=i),th(r),X1(r)):e=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=i}n.deps=e,n.depsTail=t}function Za(n){for(let e=n.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(Rp(e.dep.computed)||e.dep.version!==e.version))return!0;return!!n._dirty}function Rp(n){if(n.flags&4&&!(n.flags&16)||(n.flags&=-17,n.globalVersion===Hi)||(n.globalVersion=Hi,!n.isSSR&&n.flags&128&&(!n.deps&&!n._dirty||!Za(n))))return;n.flags|=2;const e=n.dep,t=Pe,r=Gt;Pe=n,Gt=!0;try{_p(n);const i=n.fn(n._value);(e.version===0||ir(i,n._value))&&(n.flags|=128,n._value=i,e.version++)}catch(i){throw e.version++,i}finally{Pe=t,Gt=r,Lp(n),n.flags&=-3}}function th(n,e=!1){const{dep:t,prevSub:r,nextSub:i}=n;if(r&&(r.nextSub=i,n.prevSub=void 0),i&&(i.prevSub=r,n.nextSub=void 0),t.subs===n&&(t.subs=r,!r&&t.computed)){t.computed.flags&=-5;for(let s=t.computed.deps;s;s=s.nextDep)th(s,!0)}!e&&!--t.sc&&t.map&&t.map.delete(t.key)}function X1(n){const{prevDep:e,nextDep:t}=n;e&&(e.nextDep=t,n.prevDep=void 0),t&&(t.prevDep=e,n.nextDep=void 0)}let Gt=!0;const Mp=[];function Xn(){Mp.push(Gt),Gt=!1}function En(){const n=Mp.pop();Gt=n===void 0?!0:n}function af(n){const{cleanup:e}=n;if(n.cleanup=void 0,e){const t=Pe;Pe=void 0;try{e()}finally{Pe=t}}}let Hi=0;class E1{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class nh{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0}track(e){if(!Pe||!Gt||Pe===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==Pe)t=this.activeLink=new E1(Pe,this),Pe.deps?(t.prevDep=Pe.depsTail,Pe.depsTail.nextDep=t,Pe.depsTail=t):Pe.deps=Pe.depsTail=t,Ap(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const r=t.nextDep;r.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=r),t.prevDep=Pe.depsTail,t.nextDep=void 0,Pe.depsTail.nextDep=t,Pe.depsTail=t,Pe.deps===t&&(Pe.deps=r)}return t}trigger(e){this.version++,Hi++,this.notify(e)}notify(e){Jc();try{for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{eh()}}}function Ap(n){if(n.dep.sc++,n.sub.flags&4){const e=n.dep.computed;if(e&&!n.dep.subs){e.flags|=20;for(let r=e.deps;r;r=r.nextDep)Ap(r)}const t=n.dep.subs;t!==n&&(n.prevSub=t,t&&(t.nextSub=n)),n.dep.subs=n}}const Xa=new WeakMap,xr=Symbol(""),Ea=Symbol(""),Ki=Symbol("");function tt(n,e,t){if(Gt&&Pe){let r=Xa.get(n);r||Xa.set(n,r=new Map);let i=r.get(t);i||(r.set(t,i=new nh),i.map=r,i.key=t),i.track()}}function Rn(n,e,t,r,i,s){const o=Xa.get(n);if(!o){Hi++;return}const l=a=>{a&&a.trigger()};if(Jc(),e==="clear")o.forEach(l);else{const a=J(n),h=a&&Kc(t);if(a&&t==="length"){const c=Number(r);o.forEach((f,u)=>{(u==="length"||u===Ki||!jn(u)&&u>=c)&&l(f)})}else switch((t!==void 0||o.has(void 0))&&l(o.get(t)),h&&l(o.get(Ki)),e){case"add":a?h&&l(o.get("length")):(l(o.get(xr)),Wr(n)&&l(o.get(Ea)));break;case"delete":a||(l(o.get(xr)),Wr(n)&&l(o.get(Ea)));break;case"set":Wr(n)&&l(o.get(xr));break}}eh()}function Mr(n){const e=me(n);return e===n?e:(tt(e,"iterate",Ki),Vt(n)?e:e.map(Fe))}function dl(n){return tt(n=me(n),"iterate",Ki),n}const D1={__proto__:null,[Symbol.iterator](){return Wl(this,Symbol.iterator,Fe)},concat(...n){return Mr(this).concat(...n.map(e=>J(e)?Mr(e):e))},entries(){return Wl(this,"entries",n=>(n[1]=Fe(n[1]),n))},every(n,e){return Pn(this,"every",n,e,void 0,arguments)},filter(n,e){return Pn(this,"filter",n,e,t=>t.map(Fe),arguments)},find(n,e){return Pn(this,"find",n,e,Fe,arguments)},findIndex(n,e){return Pn(this,"findIndex",n,e,void 0,arguments)},findLast(n,e){return Pn(this,"findLast",n,e,Fe,arguments)},findLastIndex(n,e){return Pn(this,"findLastIndex",n,e,void 0,arguments)},forEach(n,e){return Pn(this,"forEach",n,e,void 0,arguments)},includes(...n){return Bl(this,"includes",n)},indexOf(...n){return Bl(this,"indexOf",n)},join(n){return Mr(this).join(n)},lastIndexOf(...n){return Bl(this,"lastIndexOf",n)},map(n,e){return Pn(this,"map",n,e,void 0,arguments)},pop(){return vi(this,"pop")},push(...n){return vi(this,"push",n)},reduce(n,...e){return cf(this,"reduce",n,e)},reduceRight(n,...e){return cf(this,"reduceRight",n,e)},shift(){return vi(this,"shift")},some(n,e){return Pn(this,"some",n,e,void 0,arguments)},splice(...n){return vi(this,"splice",n)},toReversed(){return Mr(this).toReversed()},toSorted(n){return Mr(this).toSorted(n)},toSpliced(...n){return Mr(this).toSpliced(...n)},unshift(...n){return vi(this,"unshift",n)},values(){return Wl(this,"values",Fe)}};function Wl(n,e,t){const r=dl(n),i=r[e]();return r!==n&&!Vt(n)&&(i._next=i.next,i.next=()=>{const s=i._next();return s.value&&(s.value=t(s.value)),s}),i}const q1=Array.prototype;function Pn(n,e,t,r,i,s){const o=dl(n),l=o!==n&&!Vt(n),a=o[e];if(a!==q1[e]){const f=a.apply(n,s);return l?Fe(f):f}let h=t;o!==n&&(l?h=function(f,u){return t.call(this,Fe(f),u,n)}:t.length>2&&(h=function(f,u){return t.call(this,f,u,n)}));const c=a.call(o,h,r);return l&&i?i(c):c}function cf(n,e,t,r){const i=dl(n);let s=t;return i!==n&&(Vt(n)?t.length>3&&(s=function(o,l,a){return t.call(this,o,l,a,n)}):s=function(o,l,a){return t.call(this,o,Fe(l),a,n)}),i[e](s,...r)}function Bl(n,e,t){const r=me(n);tt(r,"iterate",Ki);const i=r[e](...t);return(i===-1||i===!1)&&sh(t[0])?(t[0]=me(t[0]),r[e](...t)):i}function vi(n,e,t=[]){Xn(),Jc();const r=me(n)[e].apply(n,t);return eh(),En(),r}const V1=Gc("__proto__,__v_isRef,__isVue"),Zp=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(jn));function z1(n){jn(n)||(n=String(n));const e=me(this);return tt(e,"has",n),e.hasOwnProperty(n)}class Xp{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,r){if(t==="__v_skip")return e.__v_skip;const i=this._isReadonly,s=this._isShallow;if(t==="__v_isReactive")return!i;if(t==="__v_isReadonly")return i;if(t==="__v_isShallow")return s;if(t==="__v_raw")return r===(i?s?H1:Vp:s?qp:Dp).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(r)?e:void 0;const o=J(e);if(!i){let a;if(o&&(a=D1[t]))return a;if(t==="hasOwnProperty")return z1}const l=Reflect.get(e,t,it(e)?e:r);return(jn(t)?Zp.has(t):V1(t))||(i||tt(e,"get",t),s)?l:it(l)?o&&Kc(t)?l:l.value:Re(l)?i?jp(l):pl(l):l}}class Ep extends Xp{constructor(e=!1){super(!1,e)}set(e,t,r,i){let s=e[t];if(!this._isShallow){const a=or(s);if(!Vt(r)&&!or(r)&&(s=me(s),r=me(r)),!J(e)&&it(s)&&!it(r))return a?!1:(s.value=r,!0)}const o=J(e)&&Kc(t)?Number(t)<e.length:ge(e,t),l=Reflect.set(e,t,r,it(e)?e:i);return e===me(i)&&(o?ir(r,s)&&Rn(e,"set",t,r):Rn(e,"add",t,r)),l}deleteProperty(e,t){const r=ge(e,t);e[t];const i=Reflect.deleteProperty(e,t);return i&&r&&Rn(e,"delete",t,void 0),i}has(e,t){const r=Reflect.has(e,t);return(!jn(t)||!Zp.has(t))&&tt(e,"has",t),r}ownKeys(e){return tt(e,"iterate",J(e)?"length":xr),Reflect.ownKeys(e)}}class j1 extends Xp{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}}const Y1=new Ep,W1=new j1,B1=new Ep(!0);const Da=n=>n,As=n=>Reflect.getPrototypeOf(n);function I1(n,e,t){return function(...r){const i=this.__v_raw,s=me(i),o=Wr(s),l=n==="entries"||n===Symbol.iterator&&o,a=n==="keys"&&o,h=i[n](...r),c=t?Da:e?ko:Fe;return!e&&tt(s,"iterate",a?Ea:xr),{next(){const{value:f,done:u}=h.next();return u?{value:f,done:u}:{value:l?[c(f[0]),c(f[1])]:c(f),done:u}},[Symbol.iterator](){return this}}}}function Zs(n){return function(...e){return n==="delete"?!1:n==="clear"?void 0:this}}function N1(n,e){const t={get(i){const s=this.__v_raw,o=me(s),l=me(i);n||(ir(i,l)&&tt(o,"get",i),tt(o,"get",l));const{has:a}=As(o),h=e?Da:n?ko:Fe;if(a.call(o,i))return h(s.get(i));if(a.call(o,l))return h(s.get(l));s!==o&&s.get(i)},get size(){const i=this.__v_raw;return!n&&tt(me(i),"iterate",xr),Reflect.get(i,"size",i)},has(i){const s=this.__v_raw,o=me(s),l=me(i);return n||(ir(i,l)&&tt(o,"has",i),tt(o,"has",l)),i===l?s.has(i):s.has(i)||s.has(l)},forEach(i,s){const o=this,l=o.__v_raw,a=me(l),h=e?Da:n?ko:Fe;return!n&&tt(a,"iterate",xr),l.forEach((c,f)=>i.call(s,h(c),h(f),o))}};return ot(t,n?{add:Zs("add"),set:Zs("set"),delete:Zs("delete"),clear:Zs("clear")}:{add(i){!e&&!Vt(i)&&!or(i)&&(i=me(i));const s=me(this);return As(s).has.call(s,i)||(s.add(i),Rn(s,"add",i,i)),this},set(i,s){!e&&!Vt(s)&&!or(s)&&(s=me(s));const o=me(this),{has:l,get:a}=As(o);let h=l.call(o,i);h||(i=me(i),h=l.call(o,i));const c=a.call(o,i);return o.set(i,s),h?ir(s,c)&&Rn(o,"set",i,s):Rn(o,"add",i,s),this},delete(i){const s=me(this),{has:o,get:l}=As(s);let a=o.call(s,i);a||(i=me(i),a=o.call(s,i)),l&&l.call(s,i);const h=s.delete(i);return a&&Rn(s,"delete",i,void 0),h},clear(){const i=me(this),s=i.size!==0,o=i.clear();return s&&Rn(i,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(i=>{t[i]=I1(i,n,e)}),t}function rh(n,e){const t=N1(n,e);return(r,i,s)=>i==="__v_isReactive"?!n:i==="__v_isReadonly"?n:i==="__v_raw"?r:Reflect.get(ge(t,i)&&i in r?t:r,i,s)}const U1={get:rh(!1,!1)},G1={get:rh(!1,!0)},F1={get:rh(!0,!1)};const Dp=new WeakMap,qp=new WeakMap,Vp=new WeakMap,H1=new WeakMap;function K1(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function J1(n){return n.__v_skip||!Object.isExtensible(n)?0:K1(w1(n))}function pl(n){return or(n)?n:ih(n,!1,Y1,U1,Dp)}function zp(n){return ih(n,!1,B1,G1,qp)}function jp(n){return ih(n,!0,W1,F1,Vp)}function ih(n,e,t,r,i){if(!Re(n)||n.__v_raw&&!(e&&n.__v_isReactive))return n;const s=J1(n);if(s===0)return n;const o=i.get(n);if(o)return o;const l=new Proxy(n,s===2?r:t);return i.set(n,l),l}function Br(n){return or(n)?Br(n.__v_raw):!!(n&&n.__v_isReactive)}function or(n){return!!(n&&n.__v_isReadonly)}function Vt(n){return!!(n&&n.__v_isShallow)}function sh(n){return n?!!n.__v_raw:!1}function me(n){const e=n&&n.__v_raw;return e?me(e):n}function ey(n){return!ge(n,"__v_skip")&&Object.isExtensible(n)&&xp(n,"__v_skip",!0),n}const Fe=n=>Re(n)?pl(n):n,ko=n=>Re(n)?jp(n):n;function it(n){return n?n.__v_isRef===!0:!1}function _n(n){return Yp(n,!1)}function ty(n){return Yp(n,!0)}function Yp(n,e){return it(n)?n:new ny(n,e)}class ny{constructor(e,t){this.dep=new nh,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:me(e),this._value=t?e:Fe(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){const t=this._rawValue,r=this.__v_isShallow||Vt(e)||or(e);e=r?e:me(e),ir(e,t)&&(this._rawValue=e,this._value=r?e:Fe(e),this.dep.trigger())}}function Qr(n){return it(n)?n.value:n}const ry={get:(n,e,t)=>e==="__v_raw"?n:Qr(Reflect.get(n,e,t)),set:(n,e,t,r)=>{const i=n[e];return it(i)&&!it(t)?(i.value=t,!0):Reflect.set(n,e,t,r)}};function Wp(n){return Br(n)?n:new Proxy(n,ry)}class iy{constructor(e,t,r){this.fn=e,this.setter=t,this._value=void 0,this.dep=new nh(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Hi-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=r}notify(){if(this.flags|=16,!(this.flags&8)&&Pe!==this)return Cp(this,!0),!0}get value(){const e=this.dep.track();return Rp(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function sy(n,e,t=!1){let r,i;return re(n)?r=n:(r=n.get,i=n.set),new iy(r,i,t)}const Xs={},Po=new WeakMap;let gr;function oy(n,e=!1,t=gr){if(t){let r=Po.get(t);r||Po.set(t,r=[]),r.push(n)}}function ly(n,e,t=$e){const{immediate:r,deep:i,once:s,scheduler:o,augmentJob:l,call:a}=t,h=w=>i?w:Vt(w)||i===!1||i===0?Jn(w,1):Jn(w);let c,f,u,d,p=!1,O=!1;if(it(n)?(f=()=>n.value,p=Vt(n)):Br(n)?(f=()=>h(n),p=!0):J(n)?(O=!0,p=n.some(w=>Br(w)||Vt(w)),f=()=>n.map(w=>{if(it(w))return w.value;if(Br(w))return h(w);if(re(w))return a?a(w,2):w()})):re(n)?e?f=a?()=>a(n,2):n:f=()=>{if(u){Xn();try{u()}finally{En()}}const w=gr;gr=c;try{return a?a(n,3,[d]):n(d)}finally{gr=w}}:f=bn,e&&i){const w=f,k=i===!0?1/0:i;f=()=>Jn(w(),k)}const m=Z1(),y=()=>{c.stop(),m&&m.active&&Hc(m.effects,c)};if(s&&e){const w=e;e=(...k)=>{w(...k),y()}}let S=O?new Array(n.length).fill(Xs):Xs;const Q=w=>{if(!(!(c.flags&1)||!c.dirty&&!w))if(e){const k=c.run();if(i||p||(O?k.some((R,L)=>ir(R,S[L])):ir(k,S))){u&&u();const R=gr;gr=c;try{const L=[k,S===Xs?void 0:O&&S[0]===Xs?[]:S,d];S=k,a?a(e,3,L):e(...L)}finally{gr=R}}}else c.run()};return l&&l(Q),c=new $p(f),c.scheduler=o?()=>o(Q,!1):Q,d=w=>oy(w,!1,c),u=c.onStop=()=>{const w=Po.get(c);if(w){if(a)a(w,4);else for(const k of w)k();Po.delete(c)}},e?r?Q(!0):S=c.run():o?o(Q.bind(null,!0),!0):c.run(),y.pause=c.pause.bind(c),y.resume=c.resume.bind(c),y.stop=y,y}function Jn(n,e=1/0,t){if(e<=0||!Re(n)||n.__v_skip||(t=t||new Set,t.has(n)))return n;if(t.add(n),e--,it(n))Jn(n.value,e,t);else if(J(n))for(let r=0;r<n.length;r++)Jn(n[r],e,t);else if(yp(n)||Wr(n))n.forEach(r=>{Jn(r,e,t)});else if(Sp(n)){for(const r in n)Jn(n[r],e,t);for(const r of Object.getOwnPropertySymbols(n))Object.prototype.propertyIsEnumerable.call(n,r)&&Jn(n[r],e,t)}return n}/**
* @vue/runtime-core v3.5.16
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function ws(n,e,t,r){try{return r?n(...r):n()}catch(i){Ol(i,e,t)}}function xn(n,e,t,r){if(re(n)){const i=ws(n,e,t,r);return i&&vp(i)&&i.catch(s=>{Ol(s,e,t)}),i}if(J(n)){const i=[];for(let s=0;s<n.length;s++)i.push(xn(n[s],e,t,r));return i}}function Ol(n,e,t,r=!0){const i=e?e.vnode:null,{errorHandler:s,throwUnhandledErrorInProduction:o}=e&&e.appContext.config||$e;if(e){let l=e.parent;const a=e.proxy,h=`https://vuejs.org/error-reference/#runtime-${t}`;for(;l;){const c=l.ec;if(c){for(let f=0;f<c.length;f++)if(c[f](n,a,h)===!1)return}l=l.parent}if(s){Xn(),ws(s,null,10,[n,a,h]),En();return}}ay(n,t,i,r,o)}function ay(n,e,t,r=!0,i=!1){if(i)throw n;console.error(n)}const ct=[];let hn=-1;const Ir=[];let Nn=null,Zr=0;const Bp=Promise.resolve();let $o=null;function Ip(n){const e=$o||Bp;return n?e.then(this?n.bind(this):n):e}function cy(n){let e=hn+1,t=ct.length;for(;e<t;){const r=e+t>>>1,i=ct[r],s=Ji(i);s<n||s===n&&i.flags&2?e=r+1:t=r}return e}function oh(n){if(!(n.flags&1)){const e=Ji(n),t=ct[ct.length-1];!t||!(n.flags&2)&&e>=Ji(t)?ct.push(n):ct.splice(cy(e),0,n),n.flags|=1,Np()}}function Np(){$o||($o=Bp.then(Gp))}function hy(n){J(n)?Ir.push(...n):Nn&&n.id===-1?Nn.splice(Zr+1,0,n):n.flags&1||(Ir.push(n),n.flags|=1),Np()}function hf(n,e,t=hn+1){for(;t<ct.length;t++){const r=ct[t];if(r&&r.flags&2){if(n&&r.id!==n.uid)continue;ct.splice(t,1),t--,r.flags&4&&(r.flags&=-2),r(),r.flags&4||(r.flags&=-2)}}}function Up(n){if(Ir.length){const e=[...new Set(Ir)].sort((t,r)=>Ji(t)-Ji(r));if(Ir.length=0,Nn){Nn.push(...e);return}for(Nn=e,Zr=0;Zr<Nn.length;Zr++){const t=Nn[Zr];t.flags&4&&(t.flags&=-2),t.flags&8||t(),t.flags&=-2}Nn=null,Zr=0}}const Ji=n=>n.id==null?n.flags&2?-1:1/0:n.id;function Gp(n){try{for(hn=0;hn<ct.length;hn++){const e=ct[hn];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),ws(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;hn<ct.length;hn++){const e=ct[hn];e&&(e.flags&=-2)}hn=-1,ct.length=0,Up(),$o=null,(ct.length||Ir.length)&&Gp()}}let ht=null,Fp=null;function To(n){const e=ht;return ht=n,Fp=n&&n.type.__scopeId||null,e}function qi(n,e=ht,t){if(!e||n._n)return n;const r=(...i)=>{r._d&&bf(-1);const s=To(e);let o;try{o=n(...i)}finally{To(s),r._d&&bf(1)}return o};return r._n=!0,r._c=!0,r._d=!0,r}function pr(n,e,t,r){const i=n.dirs,s=e&&e.dirs;for(let o=0;o<i.length;o++){const l=i[o];s&&(l.oldValue=s[o].value);let a=l.dir[r];a&&(Xn(),xn(a,t,8,[n.el,l,n,e]),En())}}const fy=Symbol("_vte"),uy=n=>n.__isTeleport;function lh(n,e){n.shapeFlag&6&&n.component?(n.transition=e,lh(n.component.subTree,e)):n.shapeFlag&128?(n.ssContent.transition=e.clone(n.ssContent),n.ssFallback.transition=e.clone(n.ssFallback)):n.transition=e}/*! #__NO_SIDE_EFFECTS__ */function Hp(n,e){return re(n)?ot({name:n.name},e,{setup:n}):n}function Kp(n){n.ids=[n.ids[0]+n.ids[2]+++"-",0,0]}function Co(n,e,t,r,i=!1){if(J(n)){n.forEach((p,O)=>Co(p,e&&(J(e)?e[O]:e),t,r,i));return}if(Nr(r)&&!i){r.shapeFlag&512&&r.type.__asyncResolved&&r.component.subTree.component&&Co(n,e,t,r.component.subTree);return}const s=r.shapeFlag&4?dh(r.component):r.el,o=i?null:s,{i:l,r:a}=n,h=e&&e.r,c=l.refs===$e?l.refs={}:l.refs,f=l.setupState,u=me(f),d=f===$e?()=>!1:p=>ge(u,p);if(h!=null&&h!==a&&(je(h)?(c[h]=null,d(h)&&(f[h]=null)):it(h)&&(h.value=null)),re(a))ws(a,l,12,[o,c]);else{const p=je(a),O=it(a);if(p||O){const m=()=>{if(n.f){const y=p?d(a)?f[a]:c[a]:a.value;i?J(y)&&Hc(y,s):J(y)?y.includes(s)||y.push(s):p?(c[a]=[s],d(a)&&(f[a]=c[a])):(a.value=[s],n.k&&(c[n.k]=a.value))}else p?(c[a]=o,d(a)&&(f[a]=o)):O&&(a.value=o,n.k&&(c[n.k]=o))};o?(m.id=-1,Ct(m,t)):m()}}}ul().requestIdleCallback;ul().cancelIdleCallback;const Nr=n=>!!n.type.__asyncLoader,Jp=n=>n.type.__isKeepAlive;function dy(n,e){eO(n,"a",e)}function py(n,e){eO(n,"da",e)}function eO(n,e,t=nt){const r=n.__wdc||(n.__wdc=()=>{let i=t;for(;i;){if(i.isDeactivated)return;i=i.parent}return n()});if(ml(e,r,t),t){let i=t.parent;for(;i&&i.parent;)Jp(i.parent.vnode)&&Oy(r,e,t,i),i=i.parent}}function Oy(n,e,t,r){const i=ml(e,n,r,!0);ch(()=>{Hc(r[e],i)},t)}function ml(n,e,t=nt,r=!1){if(t){const i=t[n]||(t[n]=[]),s=e.__weh||(e.__weh=(...o)=>{Xn();const l=ks(t),a=xn(e,t,n,o);return l(),En(),a});return r?i.unshift(s):i.push(s),s}}const Yn=n=>(e,t=nt)=>{(!ns||n==="sp")&&ml(n,(...r)=>e(...r),t)},my=Yn("bm"),ah=Yn("m"),gy=Yn("bu"),yy=Yn("u"),vy=Yn("bum"),ch=Yn("um"),by=Yn("sp"),Sy=Yn("rtg"),xy=Yn("rtc");function Qy(n,e=nt){ml("ec",n,e)}const wy="components";function qa(n,e){return Py(wy,n,!0,e)||n}const ky=Symbol.for("v-ndc");function Py(n,e,t=!0,r=!1){const i=ht||nt;if(i){const s=i.type;{const l=pv(s,!1);if(l&&(l===e||l===Yt(e)||l===fl(Yt(e))))return s}const o=ff(i[n]||s[n],e)||ff(i.appContext[n],e);return!o&&r?s:o}}function ff(n,e){return n&&(n[e]||n[Yt(e)]||n[fl(Yt(e))])}function $y(n,e,t,r){let i;const s=t,o=J(n);if(o||je(n)){const l=o&&Br(n);let a=!1,h=!1;l&&(a=!Vt(n),h=or(n),n=dl(n)),i=new Array(n.length);for(let c=0,f=n.length;c<f;c++)i[c]=e(a?h?ko(Fe(n[c])):Fe(n[c]):n[c],c,void 0,s)}else if(typeof n=="number"){i=new Array(n);for(let l=0;l<n;l++)i[l]=e(l+1,l,void 0,s)}else if(Re(n))if(n[Symbol.iterator])i=Array.from(n,(l,a)=>e(l,a,void 0,s));else{const l=Object.keys(n);i=new Array(l.length);for(let a=0,h=l.length;a<h;a++){const c=l[a];i[a]=e(n[c],c,a,s)}}else i=[];return i}function Il(n,e,t={},r,i){if(ht.ce||ht.parent&&Nr(ht.parent)&&ht.parent.ce)return e!=="default"&&(t.name=e),Mt(),Wa(Rt,null,[Ve("slot",t,r&&r())],64);let s=n[e];s&&s._c&&(s._d=!1),Mt();const o=s&&tO(s(t)),l=t.key||o&&o.key,a=Wa(Rt,{key:(l&&!jn(l)?l:`_${e}`)+(!o&&r?"_fb":"")},o||(r?r():[]),o&&n._===1?64:-2);return s&&s._c&&(s._d=!0),a}function tO(n){return n.some(e=>ts(e)?!(e.type===Dn||e.type===Rt&&!tO(e.children)):!0)?n:null}const Va=n=>n?SO(n)?dh(n):Va(n.parent):null,Vi=ot(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>Va(n.parent),$root:n=>Va(n.root),$host:n=>n.ce,$emit:n=>n.emit,$options:n=>rO(n),$forceUpdate:n=>n.f||(n.f=()=>{oh(n.update)}),$nextTick:n=>n.n||(n.n=Ip.bind(n.proxy)),$watch:n=>Uy.bind(n)}),Nl=(n,e)=>n!==$e&&!n.__isScriptSetup&&ge(n,e),Ty={get({_:n},e){if(e==="__v_skip")return!0;const{ctx:t,setupState:r,data:i,props:s,accessCache:o,type:l,appContext:a}=n;let h;if(e[0]!=="$"){const d=o[e];if(d!==void 0)switch(d){case 1:return r[e];case 2:return i[e];case 4:return t[e];case 3:return s[e]}else{if(Nl(r,e))return o[e]=1,r[e];if(i!==$e&&ge(i,e))return o[e]=2,i[e];if((h=n.propsOptions[0])&&ge(h,e))return o[e]=3,s[e];if(t!==$e&&ge(t,e))return o[e]=4,t[e];za&&(o[e]=0)}}const c=Vi[e];let f,u;if(c)return e==="$attrs"&&tt(n.attrs,"get",""),c(n);if((f=l.__cssModules)&&(f=f[e]))return f;if(t!==$e&&ge(t,e))return o[e]=4,t[e];if(u=a.config.globalProperties,ge(u,e))return u[e]},set({_:n},e,t){const{data:r,setupState:i,ctx:s}=n;return Nl(i,e)?(i[e]=t,!0):r!==$e&&ge(r,e)?(r[e]=t,!0):ge(n.props,e)||e[0]==="$"&&e.slice(1)in n?!1:(s[e]=t,!0)},has({_:{data:n,setupState:e,accessCache:t,ctx:r,appContext:i,propsOptions:s}},o){let l;return!!t[o]||n!==$e&&ge(n,o)||Nl(e,o)||(l=s[0])&&ge(l,o)||ge(r,o)||ge(Vi,o)||ge(i.config.globalProperties,o)},defineProperty(n,e,t){return t.get!=null?n._.accessCache[e]=0:ge(t,"value")&&this.set(n,e,t.value,null),Reflect.defineProperty(n,e,t)}};function uf(n){return J(n)?n.reduce((e,t)=>(e[t]=null,e),{}):n}let za=!0;function Cy(n){const e=rO(n),t=n.proxy,r=n.ctx;za=!1,e.beforeCreate&&df(e.beforeCreate,n,"bc");const{data:i,computed:s,methods:o,watch:l,provide:a,inject:h,created:c,beforeMount:f,mounted:u,beforeUpdate:d,updated:p,activated:O,deactivated:m,beforeDestroy:y,beforeUnmount:S,destroyed:Q,unmounted:w,render:k,renderTracked:R,renderTriggered:L,errorCaptured:F,serverPrefetch:ee,expose:le,inheritAttrs:H,components:B,directives:se,filters:ae}=e;if(h&&_y(h,r,null),o)for(const ne in o){const ie=o[ne];re(ie)&&(r[ne]=ie.bind(t))}if(i){const ne=i.call(t,t);Re(ne)&&(n.data=pl(ne))}if(za=!0,s)for(const ne in s){const ie=s[ne],ve=re(ie)?ie.bind(t,t):re(ie.get)?ie.get.bind(t,t):bn,Xe=!re(ie)&&re(ie.set)?ie.set.bind(t):bn,De=St({get:ve,set:Xe});Object.defineProperty(r,ne,{enumerable:!0,configurable:!0,get:()=>De.value,set:be=>De.value=be})}if(l)for(const ne in l)nO(l[ne],r,t,ne);if(a){const ne=re(a)?a.call(t):a;Reflect.ownKeys(ne).forEach(ie=>{lo(ie,ne[ie])})}c&&df(c,n,"c");function ce(ne,ie){J(ie)?ie.forEach(ve=>ne(ve.bind(t))):ie&&ne(ie.bind(t))}if(ce(my,f),ce(ah,u),ce(gy,d),ce(yy,p),ce(dy,O),ce(py,m),ce(Qy,F),ce(xy,R),ce(Sy,L),ce(vy,S),ce(ch,w),ce(by,ee),J(le))if(le.length){const ne=n.exposed||(n.exposed={});le.forEach(ie=>{Object.defineProperty(ne,ie,{get:()=>t[ie],set:ve=>t[ie]=ve})})}else n.exposed||(n.exposed={});k&&n.render===bn&&(n.render=k),H!=null&&(n.inheritAttrs=H),B&&(n.components=B),se&&(n.directives=se),ee&&Kp(n)}function _y(n,e,t=bn){J(n)&&(n=ja(n));for(const r in n){const i=n[r];let s;Re(i)?"default"in i?s=zt(i.from||r,i.default,!0):s=zt(i.from||r):s=zt(i),it(s)?Object.defineProperty(e,r,{enumerable:!0,configurable:!0,get:()=>s.value,set:o=>s.value=o}):e[r]=s}}function df(n,e,t){xn(J(n)?n.map(r=>r.bind(e.proxy)):n.bind(e.proxy),e,t)}function nO(n,e,t,r){let i=r.includes(".")?mO(t,r):()=>t[r];if(je(n)){const s=e[n];re(s)&&Gr(i,s)}else if(re(n))Gr(i,n.bind(t));else if(Re(n))if(J(n))n.forEach(s=>nO(s,e,t,r));else{const s=re(n.handler)?n.handler.bind(t):e[n.handler];re(s)&&Gr(i,s,n)}}function rO(n){const e=n.type,{mixins:t,extends:r}=e,{mixins:i,optionsCache:s,config:{optionMergeStrategies:o}}=n.appContext,l=s.get(e);let a;return l?a=l:!i.length&&!t&&!r?a=e:(a={},i.length&&i.forEach(h=>_o(a,h,o,!0)),_o(a,e,o)),Re(e)&&s.set(e,a),a}function _o(n,e,t,r=!1){const{mixins:i,extends:s}=e;s&&_o(n,s,t,!0),i&&i.forEach(o=>_o(n,o,t,!0));for(const o in e)if(!(r&&o==="expose")){const l=Ly[o]||t&&t[o];n[o]=l?l(n[o],e[o]):e[o]}return n}const Ly={data:pf,props:Of,emits:Of,methods:_i,computed:_i,beforeCreate:at,created:at,beforeMount:at,mounted:at,beforeUpdate:at,updated:at,beforeDestroy:at,beforeUnmount:at,destroyed:at,unmounted:at,activated:at,deactivated:at,errorCaptured:at,serverPrefetch:at,components:_i,directives:_i,watch:My,provide:pf,inject:Ry};function pf(n,e){return e?n?function(){return ot(re(n)?n.call(this,this):n,re(e)?e.call(this,this):e)}:e:n}function Ry(n,e){return _i(ja(n),ja(e))}function ja(n){if(J(n)){const e={};for(let t=0;t<n.length;t++)e[n[t]]=n[t];return e}return n}function at(n,e){return n?[...new Set([].concat(n,e))]:e}function _i(n,e){return n?ot(Object.create(null),n,e):e}function Of(n,e){return n?J(n)&&J(e)?[...new Set([...n,...e])]:ot(Object.create(null),uf(n),uf(e??{})):e}function My(n,e){if(!n)return e;if(!e)return n;const t=ot(Object.create(null),n);for(const r in e)t[r]=at(n[r],e[r]);return t}function iO(){return{app:null,config:{isNativeTag:x1,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Ay=0;function Zy(n,e){return function(r,i=null){re(r)||(r=ot({},r)),i!=null&&!Re(i)&&(i=null);const s=iO(),o=new WeakSet,l=[];let a=!1;const h=s.app={_uid:Ay++,_component:r,_props:i,_container:null,_context:s,_instance:null,version:mv,get config(){return s.config},set config(c){},use(c,...f){return o.has(c)||(c&&re(c.install)?(o.add(c),c.install(h,...f)):re(c)&&(o.add(c),c(h,...f))),h},mixin(c){return s.mixins.includes(c)||s.mixins.push(c),h},component(c,f){return f?(s.components[c]=f,h):s.components[c]},directive(c,f){return f?(s.directives[c]=f,h):s.directives[c]},mount(c,f,u){if(!a){const d=h._ceVNode||Ve(r,i);return d.appContext=s,u===!0?u="svg":u===!1&&(u=void 0),n(d,c,u),a=!0,h._container=c,c.__vue_app__=h,dh(d.component)}},onUnmount(c){l.push(c)},unmount(){a&&(xn(l,h._instance,16),n(null,h._container),delete h._container.__vue_app__)},provide(c,f){return s.provides[c]=f,h},runWithContext(c){const f=Ur;Ur=h;try{return c()}finally{Ur=f}}};return h}}let Ur=null;function lo(n,e){if(nt){let t=nt.provides;const r=nt.parent&&nt.parent.provides;r===t&&(t=nt.provides=Object.create(r)),t[n]=e}}function zt(n,e,t=!1){const r=nt||ht;if(r||Ur){let i=Ur?Ur._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(i&&n in i)return i[n];if(arguments.length>1)return t&&re(e)?e.call(r&&r.proxy):e}}const sO={},oO=()=>Object.create(sO),lO=n=>Object.getPrototypeOf(n)===sO;function Xy(n,e,t,r=!1){const i={},s=oO();n.propsDefaults=Object.create(null),aO(n,e,i,s);for(const o in n.propsOptions[0])o in i||(i[o]=void 0);t?n.props=r?i:zp(i):n.type.props?n.props=i:n.props=s,n.attrs=s}function Ey(n,e,t,r){const{props:i,attrs:s,vnode:{patchFlag:o}}=n,l=me(i),[a]=n.propsOptions;let h=!1;if((r||o>0)&&!(o&16)){if(o&8){const c=n.vnode.dynamicProps;for(let f=0;f<c.length;f++){let u=c[f];if(gl(n.emitsOptions,u))continue;const d=e[u];if(a)if(ge(s,u))d!==s[u]&&(s[u]=d,h=!0);else{const p=Yt(u);i[p]=Ya(a,l,p,d,n,!1)}else d!==s[u]&&(s[u]=d,h=!0)}}}else{aO(n,e,i,s)&&(h=!0);let c;for(const f in l)(!e||!ge(e,f)&&((c=Rr(f))===f||!ge(e,c)))&&(a?t&&(t[f]!==void 0||t[c]!==void 0)&&(i[f]=Ya(a,l,f,void 0,n,!0)):delete i[f]);if(s!==l)for(const f in s)(!e||!ge(e,f))&&(delete s[f],h=!0)}h&&Rn(n.attrs,"set","")}function aO(n,e,t,r){const[i,s]=n.propsOptions;let o=!1,l;if(e)for(let a in e){if(Xi(a))continue;const h=e[a];let c;i&&ge(i,c=Yt(a))?!s||!s.includes(c)?t[c]=h:(l||(l={}))[c]=h:gl(n.emitsOptions,a)||(!(a in r)||h!==r[a])&&(r[a]=h,o=!0)}if(s){const a=me(t),h=l||$e;for(let c=0;c<s.length;c++){const f=s[c];t[f]=Ya(i,a,f,h[f],n,!ge(h,f))}}return o}function Ya(n,e,t,r,i,s){const o=n[t];if(o!=null){const l=ge(o,"default");if(l&&r===void 0){const a=o.default;if(o.type!==Function&&!o.skipFactory&&re(a)){const{propsDefaults:h}=i;if(t in h)r=h[t];else{const c=ks(i);r=h[t]=a.call(null,e),c()}}else r=a;i.ce&&i.ce._setProp(t,r)}o[0]&&(s&&!l?r=!1:o[1]&&(r===""||r===Rr(t))&&(r=!0))}return r}const Dy=new WeakMap;function cO(n,e,t=!1){const r=t?Dy:e.propsCache,i=r.get(n);if(i)return i;const s=n.props,o={},l=[];let a=!1;if(!re(n)){const c=f=>{a=!0;const[u,d]=cO(f,e,!0);ot(o,u),d&&l.push(...d)};!t&&e.mixins.length&&e.mixins.forEach(c),n.extends&&c(n.extends),n.mixins&&n.mixins.forEach(c)}if(!s&&!a)return Re(n)&&r.set(n,Yr),Yr;if(J(s))for(let c=0;c<s.length;c++){const f=Yt(s[c]);mf(f)&&(o[f]=$e)}else if(s)for(const c in s){const f=Yt(c);if(mf(f)){const u=s[c],d=o[f]=J(u)||re(u)?{type:u}:ot({},u),p=d.type;let O=!1,m=!0;if(J(p))for(let y=0;y<p.length;++y){const S=p[y],Q=re(S)&&S.name;if(Q==="Boolean"){O=!0;break}else Q==="String"&&(m=!1)}else O=re(p)&&p.name==="Boolean";d[0]=O,d[1]=m,(O||ge(d,"default"))&&l.push(f)}}const h=[o,l];return Re(n)&&r.set(n,h),h}function mf(n){return n[0]!=="$"&&!Xi(n)}const hh=n=>n[0]==="_"||n==="$stable",fh=n=>J(n)?n.map(fn):[fn(n)],qy=(n,e,t)=>{if(e._n)return e;const r=qi((...i)=>fh(e(...i)),t);return r._c=!1,r},hO=(n,e,t)=>{const r=n._ctx;for(const i in n){if(hh(i))continue;const s=n[i];if(re(s))e[i]=qy(i,s,r);else if(s!=null){const o=fh(s);e[i]=()=>o}}},fO=(n,e)=>{const t=fh(e);n.slots.default=()=>t},uO=(n,e,t)=>{for(const r in e)(t||!hh(r))&&(n[r]=e[r])},Vy=(n,e,t)=>{const r=n.slots=oO();if(n.vnode.shapeFlag&32){const i=e._;i?(uO(r,e,t),t&&xp(r,"_",i,!0)):hO(e,r)}else e&&fO(n,e)},zy=(n,e,t)=>{const{vnode:r,slots:i}=n;let s=!0,o=$e;if(r.shapeFlag&32){const l=e._;l?t&&l===1?s=!1:uO(i,e,t):(s=!e.$stable,hO(e,i)),o=e}else e&&(fO(n,e),o={default:1});if(s)for(const l in i)!hh(l)&&o[l]==null&&delete i[l]},Ct=tv;function jy(n){return Yy(n)}function Yy(n,e){const t=ul();t.__VUE__=!0;const{insert:r,remove:i,patchProp:s,createElement:o,createText:l,createComment:a,setText:h,setElementText:c,parentNode:f,nextSibling:u,setScopeId:d=bn,insertStaticContent:p}=n,O=(g,v,x,T=null,_=null,C=null,E=void 0,Z=null,A=!!v.dynamicChildren)=>{if(g===v)return;g&&!bi(g,v)&&(T=$(g),be(g,_,C,!0),g=null),v.patchFlag===-2&&(A=!1,v.dynamicChildren=null);const{type:M,ref:G,shapeFlag:q}=v;switch(M){case yl:m(g,v,x,T);break;case Dn:y(g,v,x,T);break;case Gl:g==null&&S(v,x,T,E);break;case Rt:B(g,v,x,T,_,C,E,Z,A);break;default:q&1?k(g,v,x,T,_,C,E,Z,A):q&6?se(g,v,x,T,_,C,E,Z,A):(q&64||q&128)&&M.process(g,v,x,T,_,C,E,Z,A,I)}G!=null&&_&&Co(G,g&&g.ref,C,v||g,!v)},m=(g,v,x,T)=>{if(g==null)r(v.el=l(v.children),x,T);else{const _=v.el=g.el;v.children!==g.children&&h(_,v.children)}},y=(g,v,x,T)=>{g==null?r(v.el=a(v.children||""),x,T):v.el=g.el},S=(g,v,x,T)=>{[g.el,g.anchor]=p(g.children,v,x,T,g.el,g.anchor)},Q=({el:g,anchor:v},x,T)=>{let _;for(;g&&g!==v;)_=u(g),r(g,x,T),g=_;r(v,x,T)},w=({el:g,anchor:v})=>{let x;for(;g&&g!==v;)x=u(g),i(g),g=x;i(v)},k=(g,v,x,T,_,C,E,Z,A)=>{v.type==="svg"?E="svg":v.type==="math"&&(E="mathml"),g==null?R(v,x,T,_,C,E,Z,A):ee(g,v,_,C,E,Z,A)},R=(g,v,x,T,_,C,E,Z)=>{let A,M;const{props:G,shapeFlag:q,transition:N,dirs:K}=g;if(A=g.el=o(g.type,C,G&&G.is,G),q&8?c(A,g.children):q&16&&F(g.children,A,null,T,_,Ul(g,C),E,Z),K&&pr(g,null,T,"created"),L(A,g,g.scopeId,E,T),G){for(const ke in G)ke!=="value"&&!Xi(ke)&&s(A,ke,null,G[ke],C,T);"value"in G&&s(A,"value",null,G.value,C),(M=G.onVnodeBeforeMount)&&sn(M,T,g)}K&&pr(g,null,T,"beforeMount");const he=Wy(_,N);he&&N.beforeEnter(A),r(A,v,x),((M=G&&G.onVnodeMounted)||he||K)&&Ct(()=>{M&&sn(M,T,g),he&&N.enter(A),K&&pr(g,null,T,"mounted")},_)},L=(g,v,x,T,_)=>{if(x&&d(g,x),T)for(let C=0;C<T.length;C++)d(g,T[C]);if(_){let C=_.subTree;if(v===C||yO(C.type)&&(C.ssContent===v||C.ssFallback===v)){const E=_.vnode;L(g,E,E.scopeId,E.slotScopeIds,_.parent)}}},F=(g,v,x,T,_,C,E,Z,A=0)=>{for(let M=A;M<g.length;M++){const G=g[M]=Z?Un(g[M]):fn(g[M]);O(null,G,v,x,T,_,C,E,Z)}},ee=(g,v,x,T,_,C,E)=>{const Z=v.el=g.el;let{patchFlag:A,dynamicChildren:M,dirs:G}=v;A|=g.patchFlag&16;const q=g.props||$e,N=v.props||$e;let K;if(x&&Or(x,!1),(K=N.onVnodeBeforeUpdate)&&sn(K,x,v,g),G&&pr(v,g,x,"beforeUpdate"),x&&Or(x,!0),(q.innerHTML&&N.innerHTML==null||q.textContent&&N.textContent==null)&&c(Z,""),M?le(g.dynamicChildren,M,Z,x,T,Ul(v,_),C):E||ie(g,v,Z,null,x,T,Ul(v,_),C,!1),A>0){if(A&16)H(Z,q,N,x,_);else if(A&2&&q.class!==N.class&&s(Z,"class",null,N.class,_),A&4&&s(Z,"style",q.style,N.style,_),A&8){const he=v.dynamicProps;for(let ke=0;ke<he.length;ke++){const ye=he[ke],wt=q[ye],Ot=N[ye];(Ot!==wt||ye==="value")&&s(Z,ye,wt,Ot,_,x)}}A&1&&g.children!==v.children&&c(Z,v.children)}else!E&&M==null&&H(Z,q,N,x,_);((K=N.onVnodeUpdated)||G)&&Ct(()=>{K&&sn(K,x,v,g),G&&pr(v,g,x,"updated")},T)},le=(g,v,x,T,_,C,E)=>{for(let Z=0;Z<v.length;Z++){const A=g[Z],M=v[Z],G=A.el&&(A.type===Rt||!bi(A,M)||A.shapeFlag&198)?f(A.el):x;O(A,M,G,null,T,_,C,E,!0)}},H=(g,v,x,T,_)=>{if(v!==x){if(v!==$e)for(const C in v)!Xi(C)&&!(C in x)&&s(g,C,v[C],null,_,T);for(const C in x){if(Xi(C))continue;const E=x[C],Z=v[C];E!==Z&&C!=="value"&&s(g,C,Z,E,_,T)}"value"in x&&s(g,"value",v.value,x.value,_)}},B=(g,v,x,T,_,C,E,Z,A)=>{const M=v.el=g?g.el:l(""),G=v.anchor=g?g.anchor:l("");let{patchFlag:q,dynamicChildren:N,slotScopeIds:K}=v;K&&(Z=Z?Z.concat(K):K),g==null?(r(M,x,T),r(G,x,T),F(v.children||[],x,G,_,C,E,Z,A)):q>0&&q&64&&N&&g.dynamicChildren?(le(g.dynamicChildren,N,x,_,C,E,Z),(v.key!=null||_&&v===_.subTree)&&dO(g,v,!0)):ie(g,v,x,G,_,C,E,Z,A)},se=(g,v,x,T,_,C,E,Z,A)=>{v.slotScopeIds=Z,g==null?v.shapeFlag&512?_.ctx.activate(v,x,T,E,A):ae(v,x,T,_,C,E,A):ue(g,v,A)},ae=(g,v,x,T,_,C,E)=>{const Z=g.component=cv(g,T,_);if(Jp(g)&&(Z.ctx.renderer=I),hv(Z,!1,E),Z.asyncDep){if(_&&_.registerDep(Z,ce,E),!g.el){const A=Z.subTree=Ve(Dn);y(null,A,v,x)}}else ce(Z,g,v,x,_,C,E)},ue=(g,v,x)=>{const T=v.component=g.component;if(Jy(g,v,x))if(T.asyncDep&&!T.asyncResolved){ne(T,v,x);return}else T.next=v,T.update();else v.el=g.el,T.vnode=v},ce=(g,v,x,T,_,C,E)=>{const Z=()=>{if(g.isMounted){let{next:q,bu:N,u:K,parent:he,vnode:ke}=g;{const nn=pO(g);if(nn){q&&(q.el=ke.el,ne(g,q,E)),nn.asyncDep.then(()=>{g.isUnmounted||Z()});return}}let ye=q,wt;Or(g,!1),q?(q.el=ke.el,ne(g,q,E)):q=ke,N&&zl(N),(wt=q.props&&q.props.onVnodeBeforeUpdate)&&sn(wt,he,q,ke),Or(g,!0);const Ot=yf(g),tn=g.subTree;g.subTree=Ot,O(tn,Ot,f(tn.el),$(tn),g,_,C),q.el=Ot.el,ye===null&&ev(g,Ot.el),K&&Ct(K,_),(wt=q.props&&q.props.onVnodeUpdated)&&Ct(()=>sn(wt,he,q,ke),_)}else{let q;const{el:N,props:K}=v,{bm:he,m:ke,parent:ye,root:wt,type:Ot}=g,tn=Nr(v);Or(g,!1),he&&zl(he),!tn&&(q=K&&K.onVnodeBeforeMount)&&sn(q,ye,v),Or(g,!0);{wt.ce&&wt.ce._injectChildStyle(Ot);const nn=g.subTree=yf(g);O(null,nn,x,T,g,_,C),v.el=nn.el}if(ke&&Ct(ke,_),!tn&&(q=K&&K.onVnodeMounted)){const nn=v;Ct(()=>sn(q,ye,nn),_)}(v.shapeFlag&256||ye&&Nr(ye.vnode)&&ye.vnode.shapeFlag&256)&&g.a&&Ct(g.a,_),g.isMounted=!0,v=x=T=null}};g.scope.on();const A=g.effect=new $p(Z);g.scope.off();const M=g.update=A.run.bind(A),G=g.job=A.runIfDirty.bind(A);G.i=g,G.id=g.uid,A.scheduler=()=>oh(G),Or(g,!0),M()},ne=(g,v,x)=>{v.component=g;const T=g.vnode.props;g.vnode=v,g.next=null,Ey(g,v.props,T,x),zy(g,v.children,x),Xn(),hf(g),En()},ie=(g,v,x,T,_,C,E,Z,A=!1)=>{const M=g&&g.children,G=g?g.shapeFlag:0,q=v.children,{patchFlag:N,shapeFlag:K}=v;if(N>0){if(N&128){Xe(M,q,x,T,_,C,E,Z,A);return}else if(N&256){ve(M,q,x,T,_,C,E,Z,A);return}}K&8?(G&16&&Ue(M,_,C),q!==M&&c(x,q)):G&16?K&16?Xe(M,q,x,T,_,C,E,Z,A):Ue(M,_,C,!0):(G&8&&c(x,""),K&16&&F(q,x,T,_,C,E,Z,A))},ve=(g,v,x,T,_,C,E,Z,A)=>{g=g||Yr,v=v||Yr;const M=g.length,G=v.length,q=Math.min(M,G);let N;for(N=0;N<q;N++){const K=v[N]=A?Un(v[N]):fn(v[N]);O(g[N],K,x,null,_,C,E,Z,A)}M>G?Ue(g,_,C,!0,!1,q):F(v,x,T,_,C,E,Z,A,q)},Xe=(g,v,x,T,_,C,E,Z,A)=>{let M=0;const G=v.length;let q=g.length-1,N=G-1;for(;M<=q&&M<=N;){const K=g[M],he=v[M]=A?Un(v[M]):fn(v[M]);if(bi(K,he))O(K,he,x,null,_,C,E,Z,A);else break;M++}for(;M<=q&&M<=N;){const K=g[q],he=v[N]=A?Un(v[N]):fn(v[N]);if(bi(K,he))O(K,he,x,null,_,C,E,Z,A);else break;q--,N--}if(M>q){if(M<=N){const K=N+1,he=K<G?v[K].el:T;for(;M<=N;)O(null,v[M]=A?Un(v[M]):fn(v[M]),x,he,_,C,E,Z,A),M++}}else if(M>N)for(;M<=q;)be(g[M],_,C,!0),M++;else{const K=M,he=M,ke=new Map;for(M=he;M<=N;M++){const kt=v[M]=A?Un(v[M]):fn(v[M]);kt.key!=null&&ke.set(kt.key,M)}let ye,wt=0;const Ot=N-he+1;let tn=!1,nn=0;const yi=new Array(Ot);for(M=0;M<Ot;M++)yi[M]=0;for(M=K;M<=q;M++){const kt=g[M];if(wt>=Ot){be(kt,_,C,!0);continue}let rn;if(kt.key!=null)rn=ke.get(kt.key);else for(ye=he;ye<=N;ye++)if(yi[ye-he]===0&&bi(kt,v[ye])){rn=ye;break}rn===void 0?be(kt,_,C,!0):(yi[rn-he]=M+1,rn>=nn?nn=rn:tn=!0,O(kt,v[rn],x,null,_,C,E,Z,A),wt++)}const sf=tn?By(yi):Yr;for(ye=sf.length-1,M=Ot-1;M>=0;M--){const kt=he+M,rn=v[kt],of=kt+1<G?v[kt+1].el:T;yi[M]===0?O(null,rn,x,of,_,C,E,Z,A):tn&&(ye<0||M!==sf[ye]?De(rn,x,of,2):ye--)}}},De=(g,v,x,T,_=null)=>{const{el:C,type:E,transition:Z,children:A,shapeFlag:M}=g;if(M&6){De(g.component.subTree,v,x,T);return}if(M&128){g.suspense.move(v,x,T);return}if(M&64){E.move(g,v,x,I);return}if(E===Rt){r(C,v,x);for(let q=0;q<A.length;q++)De(A[q],v,x,T);r(g.anchor,v,x);return}if(E===Gl){Q(g,v,x);return}if(T!==2&&M&1&&Z)if(T===0)Z.beforeEnter(C),r(C,v,x),Ct(()=>Z.enter(C),_);else{const{leave:q,delayLeave:N,afterLeave:K}=Z,he=()=>{g.ctx.isUnmounted?i(C):r(C,v,x)},ke=()=>{q(C,()=>{he(),K&&K()})};N?N(C,he,ke):ke()}else r(C,v,x)},be=(g,v,x,T=!1,_=!1)=>{const{type:C,props:E,ref:Z,children:A,dynamicChildren:M,shapeFlag:G,patchFlag:q,dirs:N,cacheIndex:K}=g;if(q===-2&&(_=!1),Z!=null&&(Xn(),Co(Z,null,x,g,!0),En()),K!=null&&(v.renderCache[K]=void 0),G&256){v.ctx.deactivate(g);return}const he=G&1&&N,ke=!Nr(g);let ye;if(ke&&(ye=E&&E.onVnodeBeforeUnmount)&&sn(ye,v,g),G&6)Nt(g.component,x,T);else{if(G&128){g.suspense.unmount(x,T);return}he&&pr(g,null,v,"beforeUnmount"),G&64?g.type.remove(g,v,x,I,T):M&&!M.hasOnce&&(C!==Rt||q>0&&q&64)?Ue(M,v,x,!1,!0):(C===Rt&&q&384||!_&&G&16)&&Ue(A,v,x),T&&Ne(g)}(ke&&(ye=E&&E.onVnodeUnmounted)||he)&&Ct(()=>{ye&&sn(ye,v,g),he&&pr(g,null,v,"unmounted")},x)},Ne=g=>{const{type:v,el:x,anchor:T,transition:_}=g;if(v===Rt){pt(x,T);return}if(v===Gl){w(g);return}const C=()=>{i(x),_&&!_.persisted&&_.afterLeave&&_.afterLeave()};if(g.shapeFlag&1&&_&&!_.persisted){const{leave:E,delayLeave:Z}=_,A=()=>E(x,C);Z?Z(g.el,C,A):A()}else C()},pt=(g,v)=>{let x;for(;g!==v;)x=u(g),i(g),g=x;i(v)},Nt=(g,v,x)=>{const{bum:T,scope:_,job:C,subTree:E,um:Z,m:A,a:M,parent:G,slots:{__:q}}=g;gf(A),gf(M),T&&zl(T),G&&J(q)&&q.forEach(N=>{G.renderCache[N]=void 0}),_.stop(),C&&(C.flags|=8,be(E,g,v,x)),Z&&Ct(Z,v),Ct(()=>{g.isUnmounted=!0},v),v&&v.pendingBranch&&!v.isUnmounted&&g.asyncDep&&!g.asyncResolved&&g.suspenseId===v.pendingId&&(v.deps--,v.deps===0&&v.resolve())},Ue=(g,v,x,T=!1,_=!1,C=0)=>{for(let E=C;E<g.length;E++)be(g[E],v,x,T,_)},$=g=>{if(g.shapeFlag&6)return $(g.component.subTree);if(g.shapeFlag&128)return g.suspense.next();const v=u(g.anchor||g.el),x=v&&v[fy];return x?u(x):v};let Y=!1;const D=(g,v,x)=>{g==null?v._vnode&&be(v._vnode,null,null,!0):O(v._vnode||null,g,v,null,null,null,x),v._vnode=g,Y||(Y=!0,hf(),Up(),Y=!1)},I={p:O,um:be,m:De,r:Ne,mt:ae,mc:F,pc:ie,pbc:le,n:$,o:n};return{render:D,hydrate:void 0,createApp:Zy(D)}}function Ul({type:n,props:e},t){return t==="svg"&&n==="foreignObject"||t==="mathml"&&n==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:t}function Or({effect:n,job:e},t){t?(n.flags|=32,e.flags|=4):(n.flags&=-33,e.flags&=-5)}function Wy(n,e){return(!n||n&&!n.pendingBranch)&&e&&!e.persisted}function dO(n,e,t=!1){const r=n.children,i=e.children;if(J(r)&&J(i))for(let s=0;s<r.length;s++){const o=r[s];let l=i[s];l.shapeFlag&1&&!l.dynamicChildren&&((l.patchFlag<=0||l.patchFlag===32)&&(l=i[s]=Un(i[s]),l.el=o.el),!t&&l.patchFlag!==-2&&dO(o,l)),l.type===yl&&(l.el=o.el),l.type===Dn&&!l.el&&(l.el=o.el)}}function By(n){const e=n.slice(),t=[0];let r,i,s,o,l;const a=n.length;for(r=0;r<a;r++){const h=n[r];if(h!==0){if(i=t[t.length-1],n[i]<h){e[r]=i,t.push(r);continue}for(s=0,o=t.length-1;s<o;)l=s+o>>1,n[t[l]]<h?s=l+1:o=l;h<n[t[s]]&&(s>0&&(e[r]=t[s-1]),t[s]=r)}}for(s=t.length,o=t[s-1];s-- >0;)t[s]=o,o=e[o];return t}function pO(n){const e=n.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:pO(e)}function gf(n){if(n)for(let e=0;e<n.length;e++)n[e].flags|=8}const Iy=Symbol.for("v-scx"),Ny=()=>zt(Iy);function Gr(n,e,t){return OO(n,e,t)}function OO(n,e,t=$e){const{immediate:r,deep:i,flush:s,once:o}=t,l=ot({},t),a=e&&r||!e&&s!=="post";let h;if(ns){if(s==="sync"){const d=Ny();h=d.__watcherHandles||(d.__watcherHandles=[])}else if(!a){const d=()=>{};return d.stop=bn,d.resume=bn,d.pause=bn,d}}const c=nt;l.call=(d,p,O)=>xn(d,c,p,O);let f=!1;s==="post"?l.scheduler=d=>{Ct(d,c&&c.suspense)}:s!=="sync"&&(f=!0,l.scheduler=(d,p)=>{p?d():oh(d)}),l.augmentJob=d=>{e&&(d.flags|=4),f&&(d.flags|=2,c&&(d.id=c.uid,d.i=c))};const u=ly(n,e,l);return ns&&(h?h.push(u):a&&u()),u}function Uy(n,e,t){const r=this.proxy,i=je(n)?n.includes(".")?mO(r,n):()=>r[n]:n.bind(r,r);let s;re(e)?s=e:(s=e.handler,t=e);const o=ks(this),l=OO(i,s.bind(r),t);return o(),l}function mO(n,e){const t=e.split(".");return()=>{let r=n;for(let i=0;i<t.length&&r;i++)r=r[t[i]];return r}}const Gy=(n,e)=>e==="modelValue"||e==="model-value"?n.modelModifiers:n[`${e}Modifiers`]||n[`${Yt(e)}Modifiers`]||n[`${Rr(e)}Modifiers`];function Fy(n,e,...t){if(n.isUnmounted)return;const r=n.vnode.props||$e;let i=t;const s=e.startsWith("update:"),o=s&&Gy(r,e.slice(7));o&&(o.trim&&(i=t.map(c=>je(c)?c.trim():c)),o.number&&(i=t.map($1)));let l,a=r[l=Vl(e)]||r[l=Vl(Yt(e))];!a&&s&&(a=r[l=Vl(Rr(e))]),a&&xn(a,n,6,i);const h=r[l+"Once"];if(h){if(!n.emitted)n.emitted={};else if(n.emitted[l])return;n.emitted[l]=!0,xn(h,n,6,i)}}function gO(n,e,t=!1){const r=e.emitsCache,i=r.get(n);if(i!==void 0)return i;const s=n.emits;let o={},l=!1;if(!re(n)){const a=h=>{const c=gO(h,e,!0);c&&(l=!0,ot(o,c))};!t&&e.mixins.length&&e.mixins.forEach(a),n.extends&&a(n.extends),n.mixins&&n.mixins.forEach(a)}return!s&&!l?(Re(n)&&r.set(n,null),null):(J(s)?s.forEach(a=>o[a]=null):ot(o,s),Re(n)&&r.set(n,o),o)}function gl(n,e){return!n||!al(e)?!1:(e=e.slice(2).replace(/Once$/,""),ge(n,e[0].toLowerCase()+e.slice(1))||ge(n,Rr(e))||ge(n,e))}function yf(n){const{type:e,vnode:t,proxy:r,withProxy:i,propsOptions:[s],slots:o,attrs:l,emit:a,render:h,renderCache:c,props:f,data:u,setupState:d,ctx:p,inheritAttrs:O}=n,m=To(n);let y,S;try{if(t.shapeFlag&4){const w=i||r,k=w;y=fn(h.call(k,w,c,f,d,u,p)),S=l}else{const w=e;y=fn(w.length>1?w(f,{attrs:l,slots:o,emit:a}):w(f,null)),S=e.props?l:Hy(l)}}catch(w){zi.length=0,Ol(w,n,1),y=Ve(Dn)}let Q=y;if(S&&O!==!1){const w=Object.keys(S),{shapeFlag:k}=Q;w.length&&k&7&&(s&&w.some(Fc)&&(S=Ky(S,s)),Q=ni(Q,S,!1,!0))}return t.dirs&&(Q=ni(Q,null,!1,!0),Q.dirs=Q.dirs?Q.dirs.concat(t.dirs):t.dirs),t.transition&&lh(Q,t.transition),y=Q,To(m),y}const Hy=n=>{let e;for(const t in n)(t==="class"||t==="style"||al(t))&&((e||(e={}))[t]=n[t]);return e},Ky=(n,e)=>{const t={};for(const r in n)(!Fc(r)||!(r.slice(9)in e))&&(t[r]=n[r]);return t};function Jy(n,e,t){const{props:r,children:i,component:s}=n,{props:o,children:l,patchFlag:a}=e,h=s.emitsOptions;if(e.dirs||e.transition)return!0;if(t&&a>=0){if(a&1024)return!0;if(a&16)return r?vf(r,o,h):!!o;if(a&8){const c=e.dynamicProps;for(let f=0;f<c.length;f++){const u=c[f];if(o[u]!==r[u]&&!gl(h,u))return!0}}}else return(i||l)&&(!l||!l.$stable)?!0:r===o?!1:r?o?vf(r,o,h):!0:!!o;return!1}function vf(n,e,t){const r=Object.keys(e);if(r.length!==Object.keys(n).length)return!0;for(let i=0;i<r.length;i++){const s=r[i];if(e[s]!==n[s]&&!gl(t,s))return!0}return!1}function ev({vnode:n,parent:e},t){for(;e;){const r=e.subTree;if(r.suspense&&r.suspense.activeBranch===n&&(r.el=n.el),r===n)(n=e.vnode).el=t,e=e.parent;else break}}const yO=n=>n.__isSuspense;function tv(n,e){e&&e.pendingBranch?J(n)?e.effects.push(...n):e.effects.push(n):hy(n)}const Rt=Symbol.for("v-fgt"),yl=Symbol.for("v-txt"),Dn=Symbol.for("v-cmt"),Gl=Symbol.for("v-stc"),zi=[];let At=null;function Mt(n=!1){zi.push(At=n?null:[])}function nv(){zi.pop(),At=zi[zi.length-1]||null}let es=1;function bf(n,e=!1){es+=n,n<0&&At&&e&&(At.hasOnce=!0)}function vO(n){return n.dynamicChildren=es>0?At||Yr:null,nv(),es>0&&At&&At.push(n),n}function dn(n,e,t,r,i,s){return vO(Lt(n,e,t,r,i,s,!0))}function Wa(n,e,t,r,i){return vO(Ve(n,e,t,r,i,!0))}function ts(n){return n?n.__v_isVNode===!0:!1}function bi(n,e){return n.type===e.type&&n.key===e.key}const bO=({key:n})=>n??null,ao=({ref:n,ref_key:e,ref_for:t})=>(typeof n=="number"&&(n=""+n),n!=null?je(n)||it(n)||re(n)?{i:ht,r:n,k:e,f:!!t}:n:null);function Lt(n,e=null,t=null,r=0,i=null,s=n===Rt?0:1,o=!1,l=!1){const a={__v_isVNode:!0,__v_skip:!0,type:n,props:e,key:e&&bO(e),ref:e&&ao(e),scopeId:Fp,slotScopeIds:null,children:t,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:s,patchFlag:r,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:ht};return l?(uh(a,t),s&128&&n.normalize(a)):t&&(a.shapeFlag|=je(t)?8:16),es>0&&!o&&At&&(a.patchFlag>0||s&6)&&a.patchFlag!==32&&At.push(a),a}const Ve=rv;function rv(n,e=null,t=null,r=0,i=null,s=!1){if((!n||n===ky)&&(n=Dn),ts(n)){const l=ni(n,e,!0);return t&&uh(l,t),es>0&&!s&&At&&(l.shapeFlag&6?At[At.indexOf(n)]=l:At.push(l)),l.patchFlag=-2,l}if(Ov(n)&&(n=n.__vccOpts),e){e=iv(e);let{class:l,style:a}=e;l&&!je(l)&&(e.class=Fi(l)),Re(a)&&(sh(a)&&!J(a)&&(a=ot({},a)),e.style=Kn(a))}const o=je(n)?1:yO(n)?128:uy(n)?64:Re(n)?4:re(n)?2:0;return Lt(n,e,t,r,i,o,s,!0)}function iv(n){return n?sh(n)||lO(n)?ot({},n):n:null}function ni(n,e,t=!1,r=!1){const{props:i,ref:s,patchFlag:o,children:l,transition:a}=n,h=e?ov(i||{},e):i,c={__v_isVNode:!0,__v_skip:!0,type:n.type,props:h,key:h&&bO(h),ref:e&&e.ref?t&&s?J(s)?s.concat(ao(e)):[s,ao(e)]:ao(e):s,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:l,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:e&&n.type!==Rt?o===-1?16:o|16:o,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:a,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&ni(n.ssContent),ssFallback:n.ssFallback&&ni(n.ssFallback),el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce};return a&&r&&lh(c,a.clone(c)),c}function sv(n=" ",e=0){return Ve(yl,null,n,e)}function Lo(n="",e=!1){return e?(Mt(),Wa(Dn,null,n)):Ve(Dn,null,n)}function fn(n){return n==null||typeof n=="boolean"?Ve(Dn):J(n)?Ve(Rt,null,n.slice()):ts(n)?Un(n):Ve(yl,null,String(n))}function Un(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:ni(n)}function uh(n,e){let t=0;const{shapeFlag:r}=n;if(e==null)e=null;else if(J(e))t=16;else if(typeof e=="object")if(r&65){const i=e.default;i&&(i._c&&(i._d=!1),uh(n,i()),i._c&&(i._d=!0));return}else{t=32;const i=e._;!i&&!lO(e)?e._ctx=ht:i===3&&ht&&(ht.slots._===1?e._=1:(e._=2,n.patchFlag|=1024))}else re(e)?(e={default:e,_ctx:ht},t=32):(e=String(e),r&64?(t=16,e=[sv(e)]):t=8);n.children=e,n.shapeFlag|=t}function ov(...n){const e={};for(let t=0;t<n.length;t++){const r=n[t];for(const i in r)if(i==="class")e.class!==r.class&&(e.class=Fi([e.class,r.class]));else if(i==="style")e.style=Kn([e.style,r.style]);else if(al(i)){const s=e[i],o=r[i];o&&s!==o&&!(J(s)&&s.includes(o))&&(e[i]=s?[].concat(s,o):o)}else i!==""&&(e[i]=r[i])}return e}function sn(n,e,t,r=null){xn(n,e,7,[t,r])}const lv=iO();let av=0;function cv(n,e,t){const r=n.type,i=(e?e.appContext:n.appContext)||lv,s={uid:av++,vnode:n,type:r,parent:e,appContext:i,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new A1(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(i.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:cO(r,i),emitsOptions:gO(r,i),emit:null,emitted:null,propsDefaults:$e,inheritAttrs:r.inheritAttrs,ctx:$e,data:$e,props:$e,attrs:$e,slots:$e,refs:$e,setupState:$e,setupContext:null,suspense:t,suspenseId:t?t.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return s.ctx={_:s},s.root=e?e.root:s,s.emit=Fy.bind(null,s),n.ce&&n.ce(s),s}let nt=null,Ro,Ba;{const n=ul(),e=(t,r)=>{let i;return(i=n[t])||(i=n[t]=[]),i.push(r),s=>{i.length>1?i.forEach(o=>o(s)):i[0](s)}};Ro=e("__VUE_INSTANCE_SETTERS__",t=>nt=t),Ba=e("__VUE_SSR_SETTERS__",t=>ns=t)}const ks=n=>{const e=nt;return Ro(n),n.scope.on(),()=>{n.scope.off(),Ro(e)}},Sf=()=>{nt&&nt.scope.off(),Ro(null)};function SO(n){return n.vnode.shapeFlag&4}let ns=!1;function hv(n,e=!1,t=!1){e&&Ba(e);const{props:r,children:i}=n.vnode,s=SO(n);Xy(n,r,s,e),Vy(n,i,t||e);const o=s?fv(n,e):void 0;return e&&Ba(!1),o}function fv(n,e){const t=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,Ty);const{setup:r}=t;if(r){Xn();const i=n.setupContext=r.length>1?dv(n):null,s=ks(n),o=ws(r,n,0,[n.props,i]),l=vp(o);if(En(),s(),(l||n.sp)&&!Nr(n)&&Kp(n),l){if(o.then(Sf,Sf),e)return o.then(a=>{xf(n,a)}).catch(a=>{Ol(a,n,0)});n.asyncDep=o}else xf(n,o)}else xO(n)}function xf(n,e,t){re(e)?n.type.__ssrInlineRender?n.ssrRender=e:n.render=e:Re(e)&&(n.setupState=Wp(e)),xO(n)}function xO(n,e,t){const r=n.type;n.render||(n.render=r.render||bn);{const i=ks(n);Xn();try{Cy(n)}finally{En(),i()}}}const uv={get(n,e){return tt(n,"get",""),n[e]}};function dv(n){const e=t=>{n.exposed=t||{}};return{attrs:new Proxy(n.attrs,uv),slots:n.slots,emit:n.emit,expose:e}}function dh(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy(Wp(ey(n.exposed)),{get(e,t){if(t in e)return e[t];if(t in Vi)return Vi[t](n)},has(e,t){return t in e||t in Vi}})):n.proxy}function pv(n,e=!0){return re(n)?n.displayName||n.name:n.name||e&&n.__name}function Ov(n){return re(n)&&"__vccOpts"in n}const St=(n,e)=>sy(n,e,ns);function QO(n,e,t){const r=arguments.length;return r===2?Re(e)&&!J(e)?ts(e)?Ve(n,null,[e]):Ve(n,e):Ve(n,null,e):(r>3?t=Array.prototype.slice.call(arguments,2):r===3&&ts(t)&&(t=[t]),Ve(n,e,t))}const mv="3.5.16";/**
* @vue/runtime-dom v3.5.16
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Ia;const Qf=typeof window<"u"&&window.trustedTypes;if(Qf)try{Ia=Qf.createPolicy("vue",{createHTML:n=>n})}catch{}const wO=Ia?n=>Ia.createHTML(n):n=>n,gv="http://www.w3.org/2000/svg",yv="http://www.w3.org/1998/Math/MathML",Cn=typeof document<"u"?document:null,wf=Cn&&Cn.createElement("template"),vv={insert:(n,e,t)=>{e.insertBefore(n,t||null)},remove:n=>{const e=n.parentNode;e&&e.removeChild(n)},createElement:(n,e,t,r)=>{const i=e==="svg"?Cn.createElementNS(gv,n):e==="mathml"?Cn.createElementNS(yv,n):t?Cn.createElement(n,{is:t}):Cn.createElement(n);return n==="select"&&r&&r.multiple!=null&&i.setAttribute("multiple",r.multiple),i},createText:n=>Cn.createTextNode(n),createComment:n=>Cn.createComment(n),setText:(n,e)=>{n.nodeValue=e},setElementText:(n,e)=>{n.textContent=e},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>Cn.querySelector(n),setScopeId(n,e){n.setAttribute(e,"")},insertStaticContent(n,e,t,r,i,s){const o=t?t.previousSibling:e.lastChild;if(i&&(i===s||i.nextSibling))for(;e.insertBefore(i.cloneNode(!0),t),!(i===s||!(i=i.nextSibling)););else{wf.innerHTML=wO(r==="svg"?`<svg>${n}</svg>`:r==="mathml"?`<math>${n}</math>`:n);const l=wf.content;if(r==="svg"||r==="mathml"){const a=l.firstChild;for(;a.firstChild;)l.appendChild(a.firstChild);l.removeChild(a)}e.insertBefore(l,t)}return[o?o.nextSibling:e.firstChild,t?t.previousSibling:e.lastChild]}},bv=Symbol("_vtc");function Sv(n,e,t){const r=n[bv];r&&(e=(e?[e,...r]:[...r]).join(" ")),e==null?n.removeAttribute("class"):t?n.setAttribute("class",e):n.className=e}const kf=Symbol("_vod"),xv=Symbol("_vsh"),Qv=Symbol(""),wv=/(^|;)\s*display\s*:/;function kv(n,e,t){const r=n.style,i=je(t);let s=!1;if(t&&!i){if(e)if(je(e))for(const o of e.split(";")){const l=o.slice(0,o.indexOf(":")).trim();t[l]==null&&co(r,l,"")}else for(const o in e)t[o]==null&&co(r,o,"");for(const o in t)o==="display"&&(s=!0),co(r,o,t[o])}else if(i){if(e!==t){const o=r[Qv];o&&(t+=";"+o),r.cssText=t,s=wv.test(t)}}else e&&n.removeAttribute("style");kf in n&&(n[kf]=s?r.display:"",n[xv]&&(r.display="none"))}const Pf=/\s*!important$/;function co(n,e,t){if(J(t))t.forEach(r=>co(n,e,r));else if(t==null&&(t=""),e.startsWith("--"))n.setProperty(e,t);else{const r=Pv(n,e);Pf.test(t)?n.setProperty(Rr(r),t.replace(Pf,""),"important"):n[r]=t}}const $f=["Webkit","Moz","ms"],Fl={};function Pv(n,e){const t=Fl[e];if(t)return t;let r=Yt(e);if(r!=="filter"&&r in n)return Fl[e]=r;r=fl(r);for(let i=0;i<$f.length;i++){const s=$f[i]+r;if(s in n)return Fl[e]=s}return e}const Tf="http://www.w3.org/1999/xlink";function Cf(n,e,t,r,i,s=M1(e)){r&&e.startsWith("xlink:")?t==null?n.removeAttributeNS(Tf,e.slice(6,e.length)):n.setAttributeNS(Tf,e,t):t==null||s&&!Qp(t)?n.removeAttribute(e):n.setAttribute(e,s?"":jn(t)?String(t):t)}function _f(n,e,t,r,i){if(e==="innerHTML"||e==="textContent"){t!=null&&(n[e]=e==="innerHTML"?wO(t):t);return}const s=n.tagName;if(e==="value"&&s!=="PROGRESS"&&!s.includes("-")){const l=s==="OPTION"?n.getAttribute("value")||"":n.value,a=t==null?n.type==="checkbox"?"on":"":String(t);(l!==a||!("_value"in n))&&(n.value=a),t==null&&n.removeAttribute(e),n._value=t;return}let o=!1;if(t===""||t==null){const l=typeof n[e];l==="boolean"?t=Qp(t):t==null&&l==="string"?(t="",o=!0):l==="number"&&(t=0,o=!0)}try{n[e]=t}catch{}o&&n.removeAttribute(i||e)}function $v(n,e,t,r){n.addEventListener(e,t,r)}function Tv(n,e,t,r){n.removeEventListener(e,t,r)}const Lf=Symbol("_vei");function Cv(n,e,t,r,i=null){const s=n[Lf]||(n[Lf]={}),o=s[e];if(r&&o)o.value=r;else{const[l,a]=_v(e);if(r){const h=s[e]=Mv(r,i);$v(n,l,h,a)}else o&&(Tv(n,l,o,a),s[e]=void 0)}}const Rf=/(?:Once|Passive|Capture)$/;function _v(n){let e;if(Rf.test(n)){e={};let r;for(;r=n.match(Rf);)n=n.slice(0,n.length-r[0].length),e[r[0].toLowerCase()]=!0}return[n[2]===":"?n.slice(3):Rr(n.slice(2)),e]}let Hl=0;const Lv=Promise.resolve(),Rv=()=>Hl||(Lv.then(()=>Hl=0),Hl=Date.now());function Mv(n,e){const t=r=>{if(!r._vts)r._vts=Date.now();else if(r._vts<=t.attached)return;xn(Av(r,t.value),e,5,[r])};return t.value=n,t.attached=Rv(),t}function Av(n,e){if(J(e)){const t=n.stopImmediatePropagation;return n.stopImmediatePropagation=()=>{t.call(n),n._stopped=!0},e.map(r=>i=>!i._stopped&&r&&r(i))}else return e}const Mf=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,Zv=(n,e,t,r,i,s)=>{const o=i==="svg";e==="class"?Sv(n,r,o):e==="style"?kv(n,t,r):al(e)?Fc(e)||Cv(n,e,t,r,s):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):Xv(n,e,r,o))?(_f(n,e,r),!n.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&Cf(n,e,r,o,s,e!=="value")):n._isVueCE&&(/[A-Z]/.test(e)||!je(r))?_f(n,Yt(e),r,s,e):(e==="true-value"?n._trueValue=r:e==="false-value"&&(n._falseValue=r),Cf(n,e,r,o))};function Xv(n,e,t,r){if(r)return!!(e==="innerHTML"||e==="textContent"||e in n&&Mf(e)&&re(t));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="form"||e==="list"&&n.tagName==="INPUT"||e==="type"&&n.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const i=n.tagName;if(i==="IMG"||i==="VIDEO"||i==="CANVAS"||i==="SOURCE")return!1}return Mf(e)&&je(t)?!1:e in n}const Ev=ot({patchProp:Zv},vv);let Af;function Dv(){return Af||(Af=jy(Ev))}const qv=(...n)=>{const e=Dv().createApp(...n),{mount:t}=e;return e.mount=r=>{const i=zv(r);if(!i)return;const s=e._component;!re(s)&&!s.render&&!s.template&&(s.template=i.innerHTML),i.nodeType===1&&(i.textContent="");const o=t(i,!1,Vv(i));return i instanceof Element&&(i.removeAttribute("v-cloak"),i.setAttribute("data-v-app","")),o},e};function Vv(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function zv(n){return je(n)?document.querySelector(n):n}const jv=`<template>\r
  <div ref="mapContainer" class="map-container" />\r
</template>\r
\r
<script setup>\r
import { onMounted, onUnmounted, ref } from "vue";\r
import * as L from "leaflet";\r
import "../../assets/plugs/Leaflet.Echarts.js"; // 引入自定义覆盖层\r
import "leaflet/dist/leaflet.css";\r
import "../../assets/plugs/Leaflet.ChinaGaoDeTileLayer";\r
\r
const mapContainer = ref(null);\r
let map = null;\r
let echartsOverlay = null;\r
\r
onMounted(() => {\r
  // 初始化Leaflet地图\r
  map = L.map(mapContainer.value, {\r
    layers: [\r
      L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=7&ltype=0&scl=0&size=0"),\r
    ],\r
    center: [37.550339, 104.114129], // 武汉坐标\r
    zoom: 4,\r
  });\r
\r
  \r
  var geoCoordMap = {\r
      '上海': [121.4648, 31.2891],\r
      '东莞': [113.8953, 22.901],\r
      '东营': [118.7073, 37.5513],\r
      '中山': [113.4229, 22.478],\r
      '临汾': [111.4783, 36.1615],\r
      '临沂': [118.3118, 35.2936],\r
      '丹东': [124.541, 40.4242],\r
      '丽水': [119.5642, 28.1854],\r
      '乌鲁木齐': [87.9236, 43.5883],\r
      '佛山': [112.8955, 23.1097],\r
      '保定': [115.0488, 39.0948],\r
      '兰州': [103.5901, 36.3043],\r
      '包头': [110.3467, 41.4899],\r
      '北京': [116.4551, 40.2539],\r
      '北海': [109.314, 21.6211],\r
      '南京': [118.8062, 31.9208],\r
      '南宁': [108.479, 23.1152],\r
      '南昌': [116.0046, 28.6633],\r
      '南通': [121.1023, 32.1625],\r
      '厦门': [118.1689, 24.6478],\r
      '台州': [121.1353, 28.6688],\r
      '合肥': [117.29, 32.0581],\r
      '呼和浩特': [111.4124, 40.4901],\r
      '咸阳': [108.4131, 34.8706],\r
      '哈尔滨': [127.9688, 45.368],\r
      '唐山': [118.4766, 39.6826],\r
      '嘉兴': [120.9155, 30.6354],\r
      '大同': [113.7854, 39.8035],\r
      '大连': [122.2229, 39.4409],\r
      '天津': [117.4219, 39.4189],\r
      '太原': [112.3352, 37.9413],\r
      '威海': [121.9482, 37.1393],\r
      '宁波': [121.5967, 29.6466],\r
      '宝鸡': [107.1826, 34.3433],\r
      '宿迁': [118.5535, 33.7775],\r
      '常州': [119.4543, 31.5582],\r
      '广州': [113.5107, 23.2196],\r
      '廊坊': [116.521, 39.0509],\r
      '延安': [109.1052, 36.4252],\r
      '张家口': [115.1477, 40.8527],\r
      '徐州': [117.5208, 34.3268],\r
      '德州': [116.6858, 37.2107],\r
      '惠州': [114.6204, 23.1647],\r
      '成都': [103.9526, 30.7617],\r
      '扬州': [119.4653, 32.8162],\r
      '承德': [117.5757, 41.4075],\r
      '拉萨': [91.1865, 30.1465],\r
      '无锡': [120.3442, 31.5527],\r
      '日照': [119.2786, 35.5023],\r
      '昆明': [102.9199, 25.4663],\r
      '杭州': [119.5313, 29.8773],\r
      '枣庄': [117.323, 34.8926],\r
      '柳州': [109.3799, 24.9774],\r
      '株洲': [113.5327, 27.0319],\r
      '武汉': [114.3896, 30.6628],\r
      '汕头': [117.1692, 23.3405],\r
      '江门': [112.6318, 22.1484],\r
      '沈阳': [123.1238, 42.1216],\r
      '沧州': [116.8286, 38.2104],\r
      '河源': [114.917, 23.9722],\r
      '泉州': [118.3228, 25.1147],\r
      '泰安': [117.0264, 36.0516],\r
      '泰州': [120.0586, 32.5525],\r
      '济南': [117.1582, 36.8701],\r
      '济宁': [116.8286, 35.3375],\r
      '海口': [110.3893, 19.8516],\r
      '淄博': [118.0371, 36.6064],\r
      '淮安': [118.927, 33.4039],\r
      '深圳': [114.5435, 22.5439],\r
      '清远': [112.9175, 24.3292],\r
      '温州': [120.498, 27.8119],\r
      '渭南': [109.7864, 35.0299],\r
      '湖州': [119.8608, 30.7782],\r
      '湘潭': [112.5439, 27.7075],\r
      '滨州': [117.8174, 37.4963],\r
      '潍坊': [119.0918, 36.524],\r
      '烟台': [120.7397, 37.5128],\r
      '玉溪': [101.9312, 23.8898],\r
      '珠海': [113.7305, 22.1155],\r
      '盐城': [120.2234, 33.5577],\r
      '盘锦': [121.9482, 41.0449],\r
      '石家庄': [114.4995, 38.1006],\r
      '福州': [119.4543, 25.9222],\r
      '秦皇岛': [119.2126, 40.0232],\r
      '绍兴': [120.564, 29.7565],\r
      '聊城': [115.9167, 36.4032],\r
      '肇庆': [112.1265, 23.5822],\r
      '舟山': [122.2559, 30.2234],\r
      '苏州': [120.6519, 31.3989],\r
      '莱芜': [117.6526, 36.2714],\r
      '菏泽': [115.6201, 35.2057],\r
      '营口': [122.4316, 40.4297],\r
      '葫芦岛': [120.1575, 40.578],\r
      '衡水': [115.8838, 37.7161],\r
      '衢州': [118.6853, 28.8666],\r
      '西宁': [101.4038, 36.8207],\r
      '西安': [109.1162, 34.2004],\r
      '贵阳': [106.6992, 26.7682],\r
      '连云港': [119.1248, 34.552],\r
      '邢台': [114.8071, 37.2821],\r
      '邯郸': [114.4775, 36.535],\r
      '郑州': [113.4668, 34.6234],\r
      '鄂尔多斯': [108.9734, 39.2487],\r
      '重庆': [107.7539, 30.1904],\r
      '金华': [120.0037, 29.1028],\r
      '铜川': [109.0393, 35.1947],\r
      '银川': [106.3586, 38.1775],\r
      '镇江': [119.4763, 31.9702],\r
      '长春': [125.8154, 44.2584],\r
      '长沙': [113.0823, 28.2568],\r
      '长治': [112.8625, 36.4746],\r
      '阳泉': [113.4778, 38.0951],\r
      '青岛': [120.4651, 36.3373],\r
      '韶关': [113.7964, 24.7028]\r
  };\r
\r
  var BJData = [\r
      [{\r
          name: '北京'\r
      }, {\r
          name: '上海',\r
          value: 95\r
      }],\r
      [{\r
          name: '北京'\r
      }, {\r
          name: '广州',\r
          value: 90\r
      }],\r
      [{\r
          name: '北京'\r
      }, {\r
          name: '大连',\r
          value: 80\r
      }],\r
      [{\r
          name: '北京'\r
      }, {\r
          name: '南宁',\r
          value: 70\r
      }],\r
      [{\r
          name: '北京'\r
      }, {\r
          name: '南昌',\r
          value: 60\r
      }],\r
      [{\r
          name: '北京'\r
      }, {\r
          name: '拉萨',\r
          value: 50\r
      }],\r
      [{\r
          name: '北京'\r
      }, {\r
          name: '长春',\r
          value: 40\r
      }],\r
      [{\r
          name: '北京'\r
      }, {\r
          name: '包头',\r
          value: 30\r
      }],\r
      [{\r
          name: '北京'\r
      }, {\r
          name: '重庆',\r
          value: 20\r
      }],\r
      [{\r
          name: '北京'\r
      }, {\r
          name: '常州',\r
          value: 10\r
      }]\r
  ];\r
\r
  var SHData = [\r
      [{\r
          name: '上海'\r
      }, {\r
          name: '包头',\r
          value: 95\r
      }],\r
      [{\r
          name: '上海'\r
      }, {\r
          name: '昆明',\r
          value: 90\r
      }],\r
      [{\r
          name: '上海'\r
      }, {\r
          name: '广州',\r
          value: 80\r
      }],\r
      [{\r
          name: '上海'\r
      }, {\r
          name: '郑州',\r
          value: 70\r
      }],\r
      [{\r
          name: '上海'\r
      }, {\r
          name: '长春',\r
          value: 60\r
      }],\r
      [{\r
          name: '上海'\r
      }, {\r
          name: '重庆',\r
          value: 50\r
      }],\r
      [{\r
          name: '上海'\r
      }, {\r
          name: '长沙',\r
          value: 40\r
      }],\r
      [{\r
          name: '上海'\r
      }, {\r
          name: '北京',\r
          value: 30\r
      }],\r
      [{\r
          name: '上海'\r
      }, {\r
          name: '丹东',\r
          value: 20\r
      }],\r
      [{\r
          name: '上海'\r
      }, {\r
          name: '大连',\r
          value: 10\r
      }]\r
  ];\r
\r
  var GZData = [\r
      [{\r
          name: '广州'\r
      }, {\r
          name: '福州',\r
          value: 95\r
      }],\r
      [{\r
          name: '广州'\r
      }, {\r
          name: '太原',\r
          value: 90\r
      }],\r
      [{\r
          name: '广州'\r
      }, {\r
          name: '长春',\r
          value: 80\r
      }],\r
      [{\r
          name: '广州'\r
      }, {\r
          name: '重庆',\r
          value: 70\r
      }],\r
      [{\r
          name: '广州'\r
      }, {\r
          name: '西安',\r
          value: 60\r
      }],\r
      [{\r
          name: '广州'\r
      }, {\r
          name: '成都',\r
          value: 50\r
      }],\r
      [{\r
          name: '广州'\r
      }, {\r
          name: '常州',\r
          value: 40\r
      }],\r
      [{\r
          name: '广州'\r
      }, {\r
          name: '北京',\r
          value: 30\r
      }],\r
      [{\r
          name: '广州'\r
      }, {\r
          name: '北海',\r
          value: 20\r
      }],\r
      [{\r
          name: '广州'\r
      }, {\r
          name: '海口',\r
          value: 10\r
      }]\r
  ];\r
\r
  var planePath = 'path://M1705.06,1318.313v-89.254l-319.9-221.799l0.073-208.063c0.521-84.662-26.629-121.796-63.961-121.491c-37.332-0.305-64.482,36.829-63.961,121.491l0.073,208.063l-319.9,221.799v89.254l330.343-157.288l12.238,241.308l-134.449,92.931l0.531,42.034l175.125-42.917l175.125,42.917l0.531-42.034l-134.449-92.931l12.238-241.308L1705.06,1318.313z';\r
\r
  var convertData = function(data) {\r
      var res = [];\r
      for (var i = 0; i < data.length; i++) {\r
          var dataItem = data[i];\r
          var fromCoord = geoCoordMap[dataItem[0].name];\r
          var toCoord = geoCoordMap[dataItem[1].name];\r
          if (fromCoord && toCoord) {\r
              res.push({\r
                  fromName: dataItem[0].name,\r
                  toName: dataItem[1].name,\r
                  coords: [fromCoord, toCoord]\r
              });\r
          }\r
      }\r
      return res;\r
  };\r
\r
  var color = ['#a6c84c', '#ffa022', '#46bee9'];\r
  var series = [];\r
  [\r
      ['北京', BJData],\r
      ['上海', SHData],\r
      ['广州', GZData]\r
  ].forEach(function(item, i) {\r
      series.push({\r
          name: item[0] + ' Top10',\r
          type: 'effectScatter',\r
          coordinateSystem: 'geo',\r
          zlevel: 2,\r
          rippleEffect: {\r
              brushType: 'stroke'\r
          },\r
          label: {\r
              normal: {\r
                  show: true,\r
                  position: 'right',\r
                  formatter: '{b}'\r
              }\r
          },\r
          symbolSize: function(val) {\r
              return val[2] / 4;\r
          },\r
          showEffectOn: 'render',\r
          itemStyle: {\r
              normal: {\r
                  color: color[i]\r
              }\r
          },\r
          data: [{\r
              name: item[0],\r
              value: geoCoordMap[item[0]].concat([100])\r
          }]\r
      }, {\r
          name: item[0] + ' Top10',\r
          type: 'lines',\r
          coordinateSystem: 'geo',\r
          zlevel: 1,\r
          effect: {\r
              show: true,\r
              period: 6,\r
              trailLength: 0.7,\r
              color: '#fff',\r
              symbolSize: 3\r
          },\r
          lineStyle: {\r
              normal: {\r
                  color: color[i],\r
                  width: 0,\r
                  curveness: 0.2\r
              }\r
          },\r
          data: convertData(item[1])\r
      }, {\r
          name: item[0] + ' Top10',\r
          type: 'lines',\r
          coordinateSystem: 'geo',\r
          zlevel: 2,\r
          effect: {\r
              show: true,\r
              period: 6,\r
              trailLength: 0,\r
              symbol: planePath,\r
              symbolSize: 15\r
          },\r
          lineStyle: {\r
              normal: {\r
                  color: color[i],\r
                  width: 1,\r
                  opacity: 0.4,\r
                  curveness: 0.2\r
              }\r
          },\r
          data: convertData(item[1])\r
      }, {\r
          name: item[0] + ' Top10',\r
          type: 'effectScatter',\r
          coordinateSystem: 'geo',\r
          zlevel: 2,\r
          rippleEffect: {\r
              brushType: 'stroke'\r
          },\r
          label: {\r
              normal: {\r
                  show: true,\r
                  position: 'right',\r
                  formatter: '{b}'\r
              }\r
          },\r
          symbolSize: function(val) {\r
              return val[2] / 4;\r
          },\r
          showEffectOn: 'render',\r
          itemStyle: {\r
              normal: {\r
                  color: color[i]\r
              }\r
          },\r
          data: item[1].map(function(dataItem) {\r
              return {\r
                  name: dataItem[1].name,\r
                  value: geoCoordMap[dataItem[1].name].concat([dataItem[1].value])\r
              };\r
          })\r
      });\r
  });\r
\r
  let option = {\r
      color: ['gold', 'aqua', 'lime'],\r
      title: {\r
          text: '模拟迁徙+百度地图',\r
          subtext: 'data-visual.cn',\r
          sublink:'http://data-visual.cn',\r
          left: 'center',\r
          textStyle: {\r
              color: '#fff'\r
          }\r
      },\r
      tooltip: {\r
          trigger: 'item'\r
      },\r
      legend: {\r
          orient: 'vertical',\r
          top: 'bottom',\r
          left: 'right',\r
          data: ['北京 Top10', '上海 Top10', '广州 Top10'],\r
          textStyle: {\r
              color: '#fff'\r
          },\r
          selectedMode: 'single'\r
      },\r
      geo: {\r
        label: {\r
          emphasis: {\r
            show: false,\r
          },\r
        },\r
        itemStyle: {\r
          normal: {\r
            areaColor: "#323c48",\r
            borderColor: "#111",\r
          },\r
          emphasis: {\r
            areaColor: "#2a333d",\r
          },\r
        },\r
      },\r
      series: series\r
  };\r
  //将Echarts加到地图上\r
  L.overlayEcharts(option).addTo(map);\r
});\r
\r
onUnmounted(() => {\r
  // 清理资源\r
  if (echartsOverlay) map.removeLayer(echartsOverlay);\r
  if (map) map.remove();\r
});\r
<\/script>\r
\r
<style scoped>\r
.map-container {\r
  width: 100%;\r
  height: 100%;\r
}\r
</style>`,Yv=`<template>\r
  <div ref="mapContainer" class="map-container" />\r
</template>\r
\r
<script setup>\r
import { onMounted, onUnmounted, ref } from "vue";\r
import * as L from "leaflet";\r
import "../../assets/plugs/Leaflet.Echarts.js"; // 引入自定义覆盖层\r
import "leaflet/dist/leaflet.css";\r
import "../../assets/plugs/Leaflet.ChinaGaoDeTileLayer";\r
\r
const mapContainer = ref(null);\r
let map = null;\r
let echartsOverlay = null;\r
\r
onMounted(() => {\r
  // 初始化Leaflet地图\r
  map = L.map(mapContainer.value, {\r
    layers: [\r
      L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=7&ltype=0&scl=0&size=0"),\r
    ],\r
    center: [37.550339, 104.114129], // 武汉坐标\r
    zoom: 4,\r
  });\r
\r
  const option = {\r
    title: {\r
      subtext: "",\r
      sublink: "",\r
      x: "center",\r
      textStyle: {\r
        color: "#fff",\r
      },\r
    },\r
    tooltip: {\r
      trigger: "item",\r
      formatter: function (params) {\r
        return params.name + " : " + params.value[2];\r
      },\r
    },\r
\r
    visualMap: {\r
      min: 0,\r
      max: 200,\r
      calculable: true,\r
      inRange: {\r
        color: ["#50a3ba", "#eac736", "#d94e5d"],\r
      },\r
      textStyle: {\r
        color: "#fff",\r
      },\r
    },\r
    geo: {\r
      label: {\r
        emphasis: {\r
          show: false,\r
        },\r
      },\r
      itemStyle: {\r
        normal: {\r
          areaColor: "#323c48",\r
          borderColor: "#111",\r
        },\r
        emphasis: {\r
          areaColor: "#2a333d",\r
        },\r
      },\r
    },\r
    series: [\r
      {\r
        name: "pm2.5",\r
        type: "scatter",\r
        coordinateSystem: "geo",\r
        data: convertData([\r
          { name: "海门", value: 9 },\r
          { name: "鄂尔多斯", value: 12 },\r
          { name: "招远", value: 12 },\r
          { name: "舟山", value: 12 },\r
          { name: "齐齐哈尔", value: 14 },\r
          { name: "盐城", value: 15 },\r
          { name: "赤峰", value: 16 },\r
          { name: "青岛", value: 18 },\r
          { name: "乳山", value: 18 },\r
          { name: "金昌", value: 19 },\r
          { name: "泉州", value: 21 },\r
          { name: "莱西", value: 21 },\r
          { name: "日照", value: 21 },\r
          { name: "胶南", value: 22 },\r
          { name: "南通", value: 23 },\r
          { name: "拉萨", value: 24 },\r
          { name: "云浮", value: 24 },\r
          { name: "梅州", value: 25 },\r
          { name: "文登", value: 25 },\r
          { name: "上海", value: 25 },\r
          { name: "攀枝花", value: 25 },\r
          { name: "威海", value: 25 },\r
          { name: "承德", value: 25 },\r
          { name: "厦门", value: 26 },\r
          { name: "汕尾", value: 26 },\r
          { name: "潮州", value: 26 },\r
          { name: "丹东", value: 27 },\r
          { name: "太仓", value: 27 },\r
          { name: "曲靖", value: 27 },\r
          { name: "烟台", value: 28 },\r
          { name: "福州", value: 29 },\r
          { name: "瓦房店", value: 30 },\r
          { name: "即墨", value: 30 },\r
          { name: "抚顺", value: 31 },\r
          { name: "玉溪", value: 31 },\r
          { name: "张家口", value: 31 },\r
          { name: "阳泉", value: 31 },\r
          { name: "莱州", value: 32 },\r
          { name: "湖州", value: 32 },\r
          { name: "汕头", value: 32 },\r
          { name: "昆山", value: 33 },\r
          { name: "宁波", value: 33 },\r
          { name: "湛江", value: 33 },\r
          { name: "揭阳", value: 34 },\r
          { name: "荣成", value: 34 },\r
          { name: "连云港", value: 35 },\r
          { name: "葫芦岛", value: 35 },\r
          { name: "常熟", value: 36 },\r
          { name: "东莞", value: 36 },\r
          { name: "河源", value: 36 },\r
          { name: "淮安", value: 36 },\r
          { name: "泰州", value: 36 },\r
          { name: "南宁", value: 37 },\r
          { name: "营口", value: 37 },\r
          { name: "惠州", value: 37 },\r
          { name: "江阴", value: 37 },\r
          { name: "蓬莱", value: 37 },\r
          { name: "韶关", value: 38 },\r
          { name: "嘉峪关", value: 38 },\r
          { name: "广州", value: 38 },\r
          { name: "延安", value: 38 },\r
          { name: "太原", value: 39 },\r
          { name: "清远", value: 39 },\r
          { name: "中山", value: 39 },\r
          { name: "昆明", value: 39 },\r
          { name: "寿光", value: 40 },\r
          { name: "盘锦", value: 40 },\r
          { name: "长治", value: 41 },\r
          { name: "深圳", value: 41 },\r
          { name: "珠海", value: 42 },\r
          { name: "宿迁", value: 43 },\r
          { name: "咸阳", value: 43 },\r
          { name: "铜川", value: 44 },\r
          { name: "平度", value: 44 },\r
          { name: "佛山", value: 44 },\r
          { name: "海口", value: 44 },\r
          { name: "江门", value: 45 },\r
          { name: "章丘", value: 45 },\r
          { name: "肇庆", value: 46 },\r
          { name: "大连", value: 47 },\r
          { name: "临汾", value: 47 },\r
          { name: "吴江", value: 47 },\r
          { name: "石嘴山", value: 49 },\r
          { name: "沈阳", value: 50 },\r
          { name: "苏州", value: 50 },\r
          { name: "茂名", value: 50 },\r
          { name: "嘉兴", value: 51 },\r
          { name: "长春", value: 51 },\r
          { name: "胶州", value: 52 },\r
          { name: "银川", value: 52 },\r
          { name: "张家港", value: 52 },\r
          { name: "三门峡", value: 53 },\r
          { name: "锦州", value: 54 },\r
          { name: "南昌", value: 54 },\r
          { name: "柳州", value: 54 },\r
          { name: "三亚", value: 54 },\r
          { name: "自贡", value: 56 },\r
          { name: "吉林", value: 56 },\r
          { name: "阳江", value: 57 },\r
          { name: "泸州", value: 57 },\r
          { name: "西宁", value: 57 },\r
          { name: "宜宾", value: 58 },\r
          { name: "呼和浩特", value: 58 },\r
          { name: "成都", value: 58 },\r
          { name: "大同", value: 58 },\r
          { name: "镇江", value: 59 },\r
          { name: "桂林", value: 59 },\r
          { name: "张家界", value: 59 },\r
          { name: "宜兴", value: 59 },\r
          { name: "北海", value: 60 },\r
          { name: "西安", value: 61 },\r
          { name: "金坛", value: 62 },\r
          { name: "东营", value: 62 },\r
          { name: "牡丹江", value: 63 },\r
          { name: "遵义", value: 63 },\r
          { name: "绍兴", value: 63 },\r
          { name: "扬州", value: 64 },\r
          { name: "常州", value: 64 },\r
          { name: "潍坊", value: 65 },\r
          { name: "重庆", value: 66 },\r
          { name: "台州", value: 67 },\r
          { name: "南京", value: 67 },\r
          { name: "滨州", value: 70 },\r
          { name: "贵阳", value: 71 },\r
          { name: "无锡", value: 71 },\r
          { name: "本溪", value: 71 },\r
          { name: "克拉玛依", value: 72 },\r
          { name: "渭南", value: 72 },\r
          { name: "马鞍山", value: 72 },\r
          { name: "宝鸡", value: 72 },\r
          { name: "焦作", value: 75 },\r
          { name: "句容", value: 75 },\r
          { name: "北京", value: 79 },\r
          { name: "徐州", value: 79 },\r
          { name: "衡水", value: 80 },\r
          { name: "包头", value: 80 },\r
          { name: "绵阳", value: 80 },\r
          { name: "乌鲁木齐", value: 84 },\r
          { name: "枣庄", value: 84 },\r
          { name: "杭州", value: 84 },\r
          { name: "淄博", value: 85 },\r
          { name: "鞍山", value: 86 },\r
          { name: "溧阳", value: 86 },\r
          { name: "库尔勒", value: 86 },\r
          { name: "安阳", value: 90 },\r
          { name: "开封", value: 90 },\r
          { name: "济南", value: 92 },\r
          { name: "德阳", value: 93 },\r
          { name: "温州", value: 95 },\r
          { name: "九江", value: 96 },\r
          { name: "邯郸", value: 98 },\r
          { name: "临安", value: 99 },\r
          { name: "兰州", value: 99 },\r
          { name: "沧州", value: 100 },\r
          { name: "临沂", value: 103 },\r
          { name: "南充", value: 104 },\r
          { name: "天津", value: 105 },\r
          { name: "富阳", value: 106 },\r
          { name: "泰安", value: 112 },\r
          { name: "诸暨", value: 112 },\r
          { name: "郑州", value: 113 },\r
          { name: "哈尔滨", value: 114 },\r
          { name: "聊城", value: 116 },\r
          { name: "芜湖", value: 117 },\r
          { name: "唐山", value: 119 },\r
          { name: "平顶山", value: 119 },\r
          { name: "邢台", value: 119 },\r
          { name: "德州", value: 120 },\r
          { name: "济宁", value: 120 },\r
          { name: "荆州", value: 127 },\r
          { name: "宜昌", value: 130 },\r
          { name: "义乌", value: 132 },\r
          { name: "丽水", value: 133 },\r
          { name: "洛阳", value: 134 },\r
          { name: "秦皇岛", value: 136 },\r
          { name: "株洲", value: 143 },\r
          { name: "石家庄", value: 147 },\r
          { name: "莱芜", value: 148 },\r
          { name: "常德", value: 152 },\r
          { name: "保定", value: 153 },\r
          { name: "湘潭", value: 154 },\r
          { name: "金华", value: 157 },\r
          { name: "岳阳", value: 169 },\r
          { name: "长沙", value: 175 },\r
          { name: "衢州", value: 177 },\r
          { name: "廊坊", value: 193 },\r
          { name: "菏泽", value: 194 },\r
          { name: "合肥", value: 229 },\r
          { name: "武汉", value: 273 },\r
          { name: "大庆", value: 279 },\r
        ]),\r
        symbolSize: 12,\r
        label: {\r
          normal: {\r
            show: false,\r
          },\r
          emphasis: {\r
            show: false,\r
          },\r
        },\r
        itemStyle: {\r
          emphasis: {\r
            borderColor: "#fff",\r
            borderWidth: 1,\r
          },\r
        },\r
      },\r
    ],\r
  };\r
  console.log(option)\r
  //将Echarts加到地图上\r
  L.overlayEcharts(option).addTo(map);\r
});\r
const geoCoordMap = {\r
  海门: [121.15, 31.89],\r
  鄂尔多斯: [109.781327, 39.608266],\r
  招远: [120.38, 37.35],\r
  舟山: [122.207216, 29.985295],\r
  齐齐哈尔: [123.97, 47.33],\r
  盐城: [120.13, 33.38],\r
  赤峰: [118.87, 42.28],\r
  青岛: [120.33, 36.07],\r
  乳山: [121.52, 36.89],\r
  金昌: [102.188043, 38.520089],\r
  泉州: [118.58, 24.93],\r
  莱西: [120.53, 36.86],\r
  日照: [119.46, 35.42],\r
  胶南: [119.97, 35.88],\r
  南通: [121.05, 32.08],\r
  拉萨: [91.11, 29.97],\r
  云浮: [112.02, 22.93],\r
  梅州: [116.1, 24.55],\r
  文登: [122.05, 37.2],\r
  上海: [121.48, 31.22],\r
  攀枝花: [101.718637, 26.582347],\r
  威海: [122.1, 37.5],\r
  承德: [117.93, 40.97],\r
  厦门: [118.1, 24.46],\r
  汕尾: [115.375279, 22.786211],\r
  潮州: [116.63, 23.68],\r
  丹东: [124.37, 40.13],\r
  太仓: [121.1, 31.45],\r
  曲靖: [103.79, 25.51],\r
  烟台: [121.39, 37.52],\r
  福州: [119.3, 26.08],\r
  瓦房店: [121.979603, 39.627114],\r
  即墨: [120.45, 36.38],\r
  抚顺: [123.97, 41.97],\r
  玉溪: [102.52, 24.35],\r
  张家口: [114.87, 40.82],\r
  阳泉: [113.57, 37.85],\r
  莱州: [119.942327, 37.177017],\r
  湖州: [120.1, 30.86],\r
  汕头: [116.69, 23.39],\r
  昆山: [120.95, 31.39],\r
  宁波: [121.56, 29.86],\r
  湛江: [110.359377, 21.270708],\r
  揭阳: [116.35, 23.55],\r
  荣成: [122.41, 37.16],\r
  连云港: [119.16, 34.59],\r
  葫芦岛: [120.836932, 40.711052],\r
  常熟: [120.74, 31.64],\r
  东莞: [113.75, 23.04],\r
  河源: [114.68, 23.73],\r
  淮安: [119.15, 33.5],\r
  泰州: [119.9, 32.49],\r
  南宁: [108.33, 22.84],\r
  营口: [122.18, 40.65],\r
  惠州: [114.4, 23.09],\r
  江阴: [120.26, 31.91],\r
  蓬莱: [120.75, 37.8],\r
  韶关: [113.62, 24.84],\r
  嘉峪关: [98.289152, 39.77313],\r
  广州: [113.23, 23.16],\r
  延安: [109.47, 36.6],\r
  太原: [112.53, 37.87],\r
  清远: [113.01, 23.7],\r
  中山: [113.38, 22.52],\r
  昆明: [102.73, 25.04],\r
  寿光: [118.73, 36.86],\r
  盘锦: [122.070714, 41.119997],\r
  长治: [113.08, 36.18],\r
  深圳: [114.07, 22.62],\r
  珠海: [113.52, 22.3],\r
  宿迁: [118.3, 33.96],\r
  咸阳: [108.72, 34.36],\r
  铜川: [109.11, 35.09],\r
  平度: [119.97, 36.77],\r
  佛山: [113.11, 23.05],\r
  海口: [110.35, 20.02],\r
  江门: [113.06, 22.61],\r
  章丘: [117.53, 36.72],\r
  肇庆: [112.44, 23.05],\r
  大连: [121.62, 38.92],\r
  临汾: [111.5, 36.08],\r
  吴江: [120.63, 31.16],\r
  石嘴山: [106.39, 39.04],\r
  沈阳: [123.38, 41.8],\r
  苏州: [120.62, 31.32],\r
  茂名: [110.88, 21.68],\r
  嘉兴: [120.76, 30.77],\r
  长春: [125.35, 43.88],\r
  胶州: [120.03336, 36.264622],\r
  银川: [106.27, 38.47],\r
  张家港: [120.555821, 31.875428],\r
  三门峡: [111.19, 34.76],\r
  锦州: [121.15, 41.13],\r
  南昌: [115.89, 28.68],\r
  柳州: [109.4, 24.33],\r
  三亚: [109.511909, 18.252847],\r
  自贡: [104.778442, 29.33903],\r
  吉林: [126.57, 43.87],\r
  阳江: [111.95, 21.85],\r
  泸州: [105.39, 28.91],\r
  西宁: [101.74, 36.56],\r
  宜宾: [104.56, 29.77],\r
  呼和浩特: [111.65, 40.82],\r
  成都: [104.06, 30.67],\r
  大同: [113.3, 40.12],\r
  镇江: [119.44, 32.2],\r
  桂林: [110.28, 25.29],\r
  张家界: [110.479191, 29.117096],\r
  宜兴: [119.82, 31.36],\r
  北海: [109.12, 21.49],\r
  西安: [108.95, 34.27],\r
  金坛: [119.56, 31.74],\r
  东营: [118.49, 37.46],\r
  牡丹江: [129.58, 44.6],\r
  遵义: [106.9, 27.7],\r
  绍兴: [120.58, 30.01],\r
  扬州: [119.42, 32.39],\r
  常州: [119.95, 31.79],\r
  潍坊: [119.1, 36.62],\r
  重庆: [106.54, 29.59],\r
  台州: [121.420757, 28.656386],\r
  南京: [118.78, 32.04],\r
  滨州: [118.03, 37.36],\r
  贵阳: [106.71, 26.57],\r
  无锡: [120.29, 31.59],\r
  本溪: [123.73, 41.3],\r
  克拉玛依: [84.77, 45.59],\r
  渭南: [109.5, 34.52],\r
  马鞍山: [118.48, 31.56],\r
  宝鸡: [107.15, 34.38],\r
  焦作: [113.21, 35.24],\r
  句容: [119.16, 31.95],\r
  北京: [116.46, 39.92],\r
  徐州: [117.2, 34.26],\r
  衡水: [115.72, 37.72],\r
  包头: [110, 40.58],\r
  绵阳: [104.73, 31.48],\r
  乌鲁木齐: [87.68, 43.77],\r
  枣庄: [117.57, 34.86],\r
  杭州: [120.19, 30.26],\r
  淄博: [118.05, 36.78],\r
  鞍山: [122.85, 41.12],\r
  溧阳: [119.48, 31.43],\r
  库尔勒: [86.06, 41.68],\r
  安阳: [114.35, 36.1],\r
  开封: [114.35, 34.79],\r
  济南: [117, 36.65],\r
  德阳: [104.37, 31.13],\r
  温州: [120.65, 28.01],\r
  九江: [115.97, 29.71],\r
  邯郸: [114.47, 36.6],\r
  临安: [119.72, 30.23],\r
  兰州: [103.73, 36.03],\r
  沧州: [116.83, 38.33],\r
  临沂: [118.35, 35.05],\r
  南充: [106.110698, 30.837793],\r
  天津: [117.2, 39.13],\r
  富阳: [119.95, 30.07],\r
  泰安: [117.13, 36.18],\r
  诸暨: [120.23, 29.71],\r
  郑州: [113.65, 34.76],\r
  哈尔滨: [126.63, 45.75],\r
  聊城: [115.97, 36.45],\r
  芜湖: [118.38, 31.33],\r
  唐山: [118.02, 39.63],\r
  平顶山: [113.29, 33.75],\r
  邢台: [114.48, 37.05],\r
  德州: [116.29, 37.45],\r
  济宁: [116.59, 35.38],\r
  荆州: [112.239741, 30.335165],\r
  宜昌: [111.3, 30.7],\r
  义乌: [120.06, 29.32],\r
  丽水: [119.92, 28.45],\r
  洛阳: [112.44, 34.7],\r
  秦皇岛: [119.57, 39.95],\r
  株洲: [113.16, 27.83],\r
  石家庄: [114.48, 38.03],\r
  莱芜: [117.67, 36.19],\r
  常德: [111.69, 29.05],\r
  保定: [115.48, 38.85],\r
  湘潭: [112.91, 27.87],\r
  金华: [119.64, 29.12],\r
  岳阳: [113.09, 29.37],\r
  长沙: [113, 28.21],\r
  衢州: [118.88, 28.97],\r
  廊坊: [116.7, 39.53],\r
  菏泽: [115.480656, 35.23375],\r
  合肥: [117.27, 31.86],\r
  武汉: [114.31, 30.52],\r
  大庆: [125.03, 46.58],\r
};\r
const convertData = (data) => {\r
  const res = [];\r
  for (let i = 0; i < data.length; i++) {\r
    const geoCoord = geoCoordMap[data[i].name];\r
    if (geoCoord) {\r
      res.push({\r
        name: data[i].name,\r
        value: geoCoord.concat(data[i].value),\r
      });\r
    }\r
  }\r
  return res;\r
};\r
onUnmounted(() => {\r
  // 清理资源\r
  if (echartsOverlay) map.removeLayer(echartsOverlay);\r
  if (map) map.remove();\r
});\r
<\/script>\r
\r
<style scoped>\r
.map-container {\r
  width: 100%;\r
  height: 100%;\r
}\r
</style>`,Wv=`<script setup>\r
import { onMounted, onUnmounted, ref } from 'vue';\r
import L from 'leaflet';\r
\r
import '../assets/plugs/Leaflet.ChineseTmsProviders'\r
import '../assets/plugs/Leaflet.mapCorrection'\r
import '../assets/plugs/Leaflet.ChinaMapLayer'\r
import '../assets/plugs/Leaflet.ChinaGaoDeTileLayer'\r
import '../assets/plugs/Leaflet.ChinaBaiduTileLayer'\r
\r
\r
const mapRef = ref();\r
const mapObj = ref();\r
\r
const initMap = () => {\r
\r
\r
    let point1=[37.774562,112.554925 ]\r
    var map = L.map(mapRef.value, {\r
        center: point1,\r
        zoom: 16,\r
        zoomControl: false\r
    });\r
    L.marker(point1).addTo(map);\r
\r
    var c6000_Layer = L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=6&ltype=0&scl=0&size=0"), // 影像底图\r
      c8000_Layer = L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=8&ltype=0&scl=0&size=0"), // 影像标注，路网 + 注记\r
      c8200_Layer = L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=8&ltype=2&scl=0&size=0"), // 影像标注，路网\r
      c8400_Layer = L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=8&ltype=4&scl=0&size=0"), // 影像标注，注记\r
      c7000_Layer = L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=7&ltype=0&scl=0&size=0"), // 电子地图，区域面 + 路网 + 注记 + 楼块\r
      c7100_Layer = L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=7&ltype=1&scl=0&size=0"), // 电子底图，区域面\r
      c7200_Layer = L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=7&ltype=2&scl=0&size=0"), // 电子标注，路网\r
      c7300_Layer = L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=7&ltype=3&scl=0&size=0"), // 电子底图，区域面 + 路网\r
      c7400_Layer = L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=7&ltype=4&scl=0&size=0"), // 电子标注，注记\r
      c7500_Layer = L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=7&ltype=5&scl=0&size=0"), // 电子底图，区域面 + 注记\r
      c7600_Layer = L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=7&ltype=6&scl=0&size=0"), // 电子标注，路网 + 注记\r
      c7700_Layer = L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=7&ltype=7&scl=0&size=0"), // 电子底图，区域面 + 路网 + 注记\r
      c7800_Layer = L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=7&ltype=8&scl=0&size=0"), // 电子底图，楼块\r
      c7020_Layer = L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=7&ltype=0&scl=2&size=0") // 电子底图，区域面 + 路网 + 楼块\r
    var n7000_Layer = L.tileLayer.gaoDeTileLayer("style=7&ltype=0&scl=0&size=0"), // 旧版电子地图，中文标注\r
      e0000_Layer = L.tileLayer.gaoDeTileLayer("lang=zh_en&style=7&ltype=0&scl=0&size=0") // 旧版电子地图，英文标注\r
\r
\r
var img_Layer = L.tileLayer.baiDuTileLayer("img"), // 影像底图\r
      vsl01_Layer = L.tileLayer.baiDuTileLayer("qt=vtile&styles=sl&showtext=0&scaler=1&v=083"), // 影像标注，路网\r
      vsl11_Layer = L.tileLayer.baiDuTileLayer("qt=vtile&styles=sl&showtext=1&scaler=1&v=083"), // 影像标注，路网 + 注记\r
      vsl12_Layer = L.tileLayer.baiDuTileLayer("qt=vtile&styles=sl&showtext=1&scaler=2&v=083"), // 影像标注，路网 + 高清注记\r
      vpl01_Layer = L.tileLayer.baiDuTileLayer("qt=vtile&styles=pl&showtext=0&scaler=1&v=083"), // 电子地图，图形\r
      vpl11_Layer = L.tileLayer.baiDuTileLayer("qt=vtile&styles=pl&showtext=1&scaler=1&v=083"), // 电子地图，图形 + 注记\r
      vpl12_Layer = L.tileLayer.baiDuTileLayer("qt=vtile&styles=pl&showtext=1&scaler=2&v=083"), // 电子地图，图形 + 高清注记\r
      vph01_Layer = L.tileLayer.baiDuTileLayer("qt=vtile&styles=ph&showtext=0&scaler=1&v=083"), // 大字体电子地图，图形\r
      vph11_Layer = L.tileLayer.baiDuTileLayer("qt=vtile&styles=ph&showtext=1&scaler=1&v=083"), // 大字体电子地图，图形 + 注记\r
      \r
      _sl11_Layer = L.tileLayer.baiDuTileLayer("qt=tile&styles=sl&showtext=1&scaler=1&v=083"), // 旧影像标注，路网 + 注记\r
      _sl12_Layer = L.tileLayer.baiDuTileLayer("qt=tile&styles=sl&showtext=1&scaler=2&v=083"), // 旧影像标注，路网 + 高清注记\r
      _pl11_Layer = L.tileLayer.baiDuTileLayer("qt=tile&styles=pl&showtext=1&scaler=1&v=083"), // 旧电子地图，图形 + 注记\r
      _pl12_Layer = L.tileLayer.baiDuTileLayer("qt=tile&styles=pl&showtext=1&scaler=2&v=083"), // 旧电子地图，图形 + 高清注记\r
      _ph11_Layer = L.tileLayer.baiDuTileLayer("qt=tile&styles=ph&showtext=1&scaler=1&v=083") // 旧大字体电子地图，图形 + 注记\r
\r
\r
    var baseLayers = {\r
      "高德-影像底图": c6000_Layer, \r
      "高德-影像标注，路网 + 注记": c8000_Layer, \r
      "高德-影像标注，路网": c8200_Layer, \r
      "高德-影像标注，注记": c8400_Layer,\r
      "高德-电子地图，区域面 + 路网 + 注记 + 楼块": c7000_Layer, \r
      "高德-电子底图，区域面": c7100_Layer, \r
      "高德-电子标注，路网": c7200_Layer, \r
      "高德-电子底图，区域面 + 路网": c7300_Layer, \r
      "高德-电子标注，注记": c7400_Layer, \r
\r
      "高德-电子底图，区域面 + 注记": c7500_Layer, \r
      "高德-电子标注，路网 + 注记": c7600_Layer, \r
      "高德-电子底图，区域面 + 路网 + 注记": c7700_Layer, \r
      "高德-电子底图，楼块": c7800_Layer, \r
      "高德-电子底图，区域面 + 路网 + 楼块": c7020_Layer,\r
      "高德-旧版电子地图，中文标注": n7000_Layer, \r
      "高德-旧版电子地图，英文标注": e0000_Layer,\r
\r
\r
\r
      "百度-影像底图": img_Layer, \r
      "百度-影像标注，路网": vsl01_Layer, \r
      "百度-影像标注，路网 + 注记": vsl11_Layer, \r
      "百度-影像标注，路网 + 高清注记": vsl12_Layer, \r
\r
      "百度-电子地图，图形": vpl01_Layer, \r
      "百度-电子地图，图形 + 注记": vpl11_Layer, \r
      "百度-电子地图，图形 + 高清注记": vpl12_Layer,\r
      "百度-大字体电子地图，图形": vph01_Layer, \r
      "百度-大字体电子地图，图形 + 注记": vph11_Layer, \r
\r
      "百度-旧影像标注，路网 + 注记": _sl11_Layer, \r
      "百度-旧影像标注，路网 + 高清注记": _sl12_Layer, \r
\r
      "百度-旧电子地图，图形 + 注记": _pl11_Layer, \r
      "百度-旧电子地图，图形 + 高清注记": _pl12_Layer, \r
\r
      "百度-旧大字体电子地图，图形 + 注记": _ph11_Layer,\r
    }\r
// 添加图层控制\r
L.control.layers(baseLayers, null, {\r
    collapsed: false // 不折叠图层控制\r
}).addTo(map);\r
\r
    L.control.zoom({\r
        zoomInTitle: '放大',\r
        zoomOutTitle: '缩小'\r
    }).addTo(map);\r
  return map;\r
};\r
\r
\r
const removeMap = () => {\r
  if (mapObj.value) {\r
    mapObj.value.remove();\r
  }\r
};\r
\r
// 在 onMounted 中初始化地图\r
onMounted(() => {\r
  mapObj.value = initMap();\r
});\r
// 在组件卸载时删除地图\r
onUnmounted(() => {\r
  removeMap();\r
});\r
<\/script>\r
\r
<template>\r
  <div ref="mapRef" class="map"></div>\r
</template>\r
\r
<style scoped>\r
.map {\r
  height: 100%;\r
  z-index: 0;\r
}\r
</style>`,Bv=`<script setup>\r
import { onMounted, onUnmounted, ref } from 'vue';\r
import L from 'leaflet';\r
import '../../assets/plugs/Leaflet.ChinaBaiduTileLayer'\r
\r
\r
const mapRef = ref();\r
const mapObj = ref();\r
\r
const initMap = () => {\r
\r
\r
\r
var img_Layer = L.tileLayer.baiDuTileLayer("img"), // 影像底图\r
      vsl01_Layer = L.tileLayer.baiDuTileLayer("qt=vtile&styles=sl&showtext=0&scaler=1&v=083"), // 影像标注，路网\r
      vsl11_Layer = L.tileLayer.baiDuTileLayer("qt=vtile&styles=sl&showtext=1&scaler=1&v=083"), // 影像标注，路网 + 注记\r
      vsl12_Layer = L.tileLayer.baiDuTileLayer("qt=vtile&styles=sl&showtext=1&scaler=2&v=083"), // 影像标注，路网 + 高清注记\r
      vpl01_Layer = L.tileLayer.baiDuTileLayer("qt=vtile&styles=pl&showtext=0&scaler=1&v=083"), // 电子地图，图形\r
      vpl11_Layer = L.tileLayer.baiDuTileLayer("qt=vtile&styles=pl&showtext=1&scaler=1&v=083"), // 电子地图，图形 + 注记\r
      vpl12_Layer = L.tileLayer.baiDuTileLayer("qt=vtile&styles=pl&showtext=1&scaler=2&v=083"), // 电子地图，图形 + 高清注记\r
      vph01_Layer = L.tileLayer.baiDuTileLayer("qt=vtile&styles=ph&showtext=0&scaler=1&v=083"), // 大字体电子地图，图形\r
      vph11_Layer = L.tileLayer.baiDuTileLayer("qt=vtile&styles=ph&showtext=1&scaler=1&v=083"), // 大字体电子地图，图形 + 注记\r
      \r
      _sl11_Layer = L.tileLayer.baiDuTileLayer("qt=tile&styles=sl&showtext=1&scaler=1&v=083"), // 旧影像标注，路网 + 注记\r
      _sl12_Layer = L.tileLayer.baiDuTileLayer("qt=tile&styles=sl&showtext=1&scaler=2&v=083"), // 旧影像标注，路网 + 高清注记\r
      _pl11_Layer = L.tileLayer.baiDuTileLayer("qt=tile&styles=pl&showtext=1&scaler=1&v=083"), // 旧电子地图，图形 + 注记\r
      _pl12_Layer = L.tileLayer.baiDuTileLayer("qt=tile&styles=pl&showtext=1&scaler=2&v=083"), // 旧电子地图，图形 + 高清注记\r
      _ph11_Layer = L.tileLayer.baiDuTileLayer("qt=tile&styles=ph&showtext=1&scaler=1&v=083") // 旧大字体电子地图，图形 + 注记\r
\r
   var overlayLayers = {\r
      "影像底图": img_Layer, "影像标注，路网": vsl01_Layer, "影像标注，路网 + 注记": vsl11_Layer, "影像标注，路网 + 高清注记": vsl12_Layer, \r
      "电子地图，图形": vpl01_Layer, "电子地图，图形 + 注记": vpl11_Layer, "电子地图，图形 + 高清注记": vpl12_Layer,\r
      "大字体电子地图，图形": vph01_Layer, "大字体电子地图，图形 + 注记": vph11_Layer, \r
      "旧影像标注，路网 + 注记": _sl11_Layer, "旧影像标注，路网 + 高清注记": _sl12_Layer, \r
      "旧电子地图，图形 + 注记": _pl11_Layer, "旧电子地图，图形 + 高清注记": _pl12_Layer, \r
      "旧大字体电子地图，图形 + 注记": _ph11_Layer\r
    }\r
    let point1=[37.774003828634015,112.54890063563411 ]\r
    var map = L.map(mapRef.value, {\r
      crs: L.CRS.Baidu, //坐标系指定\r
      layers:[img_Layer],\r
        center: point1,\r
        zoom: 16,\r
        zoomControl: false\r
    });\r
    L.marker(point1).addTo(map);\r
\r
    L.control.layers([], overlayLayers, { autoZIndex: false }).addTo(map)\r
    window.map=map\r
  return map;\r
};\r
\r
\r
const removeMap = () => {\r
  if (mapObj.value) {\r
    mapObj.value.remove();\r
  }\r
};\r
\r
// 在 onMounted 中初始化地图\r
onMounted(() => {\r
  mapObj.value = initMap();\r
});\r
// 在组件卸载时删除地图\r
onUnmounted(() => {\r
  removeMap();\r
});\r
<\/script>\r
\r
<template>\r
  <div ref="mapRef" class="map"></div>\r
</template>\r
\r
<style scoped>\r
.map {\r
  height: 100%;\r
  z-index: 0;\r
}\r
</style>`,Iv=`<script setup>\r
import { onMounted, onUnmounted, ref } from 'vue';\r
import L from 'leaflet';\r
\r
import '../../assets/plugs/Leaflet.ChinaBingTileLayer'\r
\r
\r
const mapRef = ref();\r
const mapObj = ref();\r
\r
const initMap = () => {\r
\r
\r
    let point1=[37.774562,112.554925 ]\r
    var map = L.map(mapRef.value, {\r
        center: point1,\r
        zoom: 16,\r
        zoomControl: false\r
    });\r
    L.marker(point1).addTo(map);\r
\r
   test_Layer = L.tileLayer.bingTileLayer({\r
    imagerySet: param.split("|")[0], mapLayer: param.split("|")[1], getCorrect: (o) => { // 坐标系纠偏方法，输入输出都是 L.latLng 对象\r
      return L.latLng(gcoord.transform([o.lng, o.lat], gcoord.WGS84, gcoord.GCJ02).reverse())\r
    }\r
  })\r
// 定义必应地图各图层选项\r
const bingLayers = {\r
  // 1. 常规地图切片（默认）\r
  '常规地图': L.tileLayer.bingTileLayer({\r
    imagerySet: 'Road', // 必应地图类型：道路地图（默认）\r
    // 可选参数：\r
    // mapLayer: '', // 子图层（如无特殊需求可留空）\r
    // key: '你的Bing Maps API密钥', // 若需替换密钥在此处设置\r
  }),\r
\r
  // 2. 仅地图背景（区域面）\r
  '仅地图背景': L.tileLayer.bingTileLayer({\r
    imagerySet: 'Aerial', // 影像地图（背景层）\r
    mapLayer: 'Basic', // 基础背景层\r
  }),\r
\r
  // 3. 仅地图前景（路网和注记层）\r
  '仅地图前景': L.tileLayer.bingTileLayer({\r
    imagerySet: 'AerialWithLabels', // 带注记的影像地图（前景层）\r
    mapLayer: 'Labels', // 注记层\r
  }),\r
\r
  // 4. 实时路况信息（需API密钥）\r
  '实时路况': L.tileLayer.bingTileLayer({\r
    imagerySet: 'RoadFlow', // 实时路况图层\r
    // key: '你的Bing Maps API密钥', // 必须提供有效密钥才能访问\r
  }),\r
\r
  // 5. 建筑立体图形（3D建筑）\r
  '建筑立体图形': L.tileLayer.bingTileLayer({\r
    imagerySet: 'Aerial3D', // 3D建筑图层\r
    mapLayer: 'Buildings', // 建筑层\r
  }),\r
};\r
\r
// 添加图层控制组件\r
L.control.layers(bingLayers, null, {\r
  collapsed: false, // 不折叠图层列表\r
  autoZIndex: true, // 自动管理图层Z轴顺序\r
}).addTo(map);\r
\r
  return map;\r
};\r
\r
\r
const removeMap = () => {\r
  if (mapObj.value) {\r
    mapObj.value.remove();\r
  }\r
};\r
\r
// 在 onMounted 中初始化地图\r
onMounted(() => {\r
  mapObj.value = initMap();\r
});\r
// 在组件卸载时删除地图\r
onUnmounted(() => {\r
  removeMap();\r
});\r
<\/script>\r
\r
<template>\r
  <div ref="mapRef" class="map"></div>\r
</template>\r
\r
<style scoped>\r
.map {\r
  height: 100%;\r
  z-index: 0;\r
}\r
</style>`,Nv=`<script setup>\r
import { onMounted, onUnmounted, ref } from 'vue';\r
import L from 'leaflet';\r
\r
// import '../../assets/plugs/Leaflet.ChineseTmsProviders'\r
// import '../../assets/plugs/Leaflet.mapCorrection'\r
// import '../../assets/plugs/Leaflet.ChinaMapLayer'\r
import '../../assets/plugs/Leaflet.ChinaGaoDeTileLayer'\r
import '../../assets/plugs/Leaflet.ChinaBaiduTileLayer'\r
\r
\r
const mapRef = ref();\r
const mapObj = ref();\r
\r
const initMap = () => {\r
\r
\r
\r
    var c6000_Layer = L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=6&ltype=0&scl=0&size=0"), // 影像底图\r
      c8000_Layer = L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=8&ltype=0&scl=0&size=0"), // 影像标注，路网 + 注记\r
      c8200_Layer = L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=8&ltype=2&scl=0&size=0"), // 影像标注，路网\r
      c8400_Layer = L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=8&ltype=4&scl=0&size=0"), // 影像标注，注记\r
      c7000_Layer = L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=7&ltype=0&scl=0&size=0"), // 电子地图，区域面 + 路网 + 注记 + 楼块\r
      c7100_Layer = L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=7&ltype=1&scl=0&size=0"), // 电子底图，区域面\r
      c7200_Layer = L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=7&ltype=2&scl=0&size=0"), // 电子标注，路网\r
      c7300_Layer = L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=7&ltype=3&scl=0&size=0"), // 电子底图，区域面 + 路网\r
      c7400_Layer = L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=7&ltype=4&scl=0&size=0"), // 电子标注，注记\r
      c7500_Layer = L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=7&ltype=5&scl=0&size=0"), // 电子底图，区域面 + 注记\r
      c7600_Layer = L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=7&ltype=6&scl=0&size=0"), // 电子标注，路网 + 注记\r
      c7700_Layer = L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=7&ltype=7&scl=0&size=0"), // 电子底图，区域面 + 路网 + 注记\r
      c7800_Layer = L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=7&ltype=8&scl=0&size=0"), // 电子底图，楼块\r
      c7020_Layer = L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=7&ltype=0&scl=2&size=0") // 电子底图，区域面 + 路网 + 楼块\r
    var n7000_Layer = L.tileLayer.gaoDeTileLayer("style=7&ltype=0&scl=0&size=0"), // 旧版电子地图，中文标注\r
      e0000_Layer = L.tileLayer.gaoDeTileLayer("lang=zh_en&style=7&ltype=0&scl=0&size=0") // 旧版电子地图，英文标注\r
\r
\r
    var baseLayers = {\r
      "高德-影像底图": c6000_Layer, \r
      "高德-影像标注，路网 + 注记": c8000_Layer, \r
      "高德-影像标注，路网": c8200_Layer, \r
      "高德-影像标注，注记": c8400_Layer,\r
      "高德-电子地图，区域面 + 路网 + 注记 + 楼块": c7000_Layer, \r
      "高德-电子底图，区域面": c7100_Layer, \r
      "高德-电子标注，路网": c7200_Layer, \r
      "高德-电子底图，区域面 + 路网": c7300_Layer, \r
      "高德-电子标注，注记": c7400_Layer, \r
\r
      "高德-电子底图，区域面 + 注记": c7500_Layer, \r
      "高德-电子标注，路网 + 注记": c7600_Layer, \r
      "高德-电子底图，区域面 + 路网 + 注记": c7700_Layer, \r
      "高德-电子底图，楼块": c7800_Layer, \r
      "高德-电子底图，区域面 + 路网 + 楼块": c7020_Layer,\r
      "高德-旧版电子地图，中文标注": n7000_Layer, \r
      "高德-旧版电子地图，英文标注": e0000_Layer,\r
    }\r
\r
let point1=[37.774003828634015,112.54890063563411 ]\r
var map = L.map(mapRef.value, {\r
    layers:[c6000_Layer],\r
    center: point1,\r
    zoom: 16,\r
    zoomControl: false\r
});\r
L.marker(point1).addTo(map);\r
\r
// 添加图层控制\r
L.control.layers(baseLayers, null, {\r
    collapsed: false // 不折叠图层控制\r
}).addTo(map);\r
\r
    L.control.zoom({\r
        zoomInTitle: '放大',\r
        zoomOutTitle: '缩小'\r
    }).addTo(map);\r
  return map;\r
};\r
\r
\r
const removeMap = () => {\r
  if (mapObj.value) {\r
    mapObj.value.remove();\r
  }\r
};\r
\r
// 在 onMounted 中初始化地图\r
onMounted(() => {\r
  mapObj.value = initMap();\r
});\r
// 在组件卸载时删除地图\r
onUnmounted(() => {\r
  removeMap();\r
});\r
<\/script>\r
\r
<template>\r
  <div ref="mapRef" class="map"></div>\r
</template>\r
\r
<style scoped>\r
.map {\r
  height: 100%;\r
  z-index: 0;\r
}\r
</style>`,Uv=`<script setup>\r
import { onMounted, onUnmounted, ref } from 'vue';\r
import L from 'leaflet';\r
\r
import china from '../../assets/china.json'\r
\r
const mapRef = ref();\r
const mapObj = ref();\r
\r
const initMap = () => {\r
\r
     let point1=[37.774003828634015,112.54890063563411 ]\r
    var map = L.map(mapRef.value, {\r
        center: point1,\r
        zoom: 4,\r
        zoomControl: false\r
    });\r
\r
\r
    L.geoJSON(china, {\r
        style: function (feature) {\r
            return {color: feature.properties.color};\r
        }\r
    }).bindPopup(function (layer) {\r
        return layer.feature.properties.description;\r
    }).addTo(map);\r
\r
    L.marker(point1).addTo(map);\r
\r
\r
    L.control.zoom({\r
        zoomInTitle: '放大',\r
        zoomOutTitle: '缩小'\r
    }).addTo(map);\r
  return map;\r
};\r
\r
\r
const removeMap = () => {\r
  if (mapObj.value) {\r
    mapObj.value.remove();\r
  }\r
};\r
\r
// 在 onMounted 中初始化地图\r
onMounted(() => {\r
  mapObj.value = initMap();\r
});\r
// 在组件卸载时删除地图\r
onUnmounted(() => {\r
  removeMap();\r
});\r
<\/script>\r
\r
<template>\r
  <div ref="mapRef" class="map"></div>\r
</template>\r
\r
<style scoped>\r
.map {\r
  height: 100%;\r
  z-index: 0;\r
}\r
</style>`,Gv=`<script setup>\r
import { onMounted, onUnmounted, ref } from 'vue';\r
import L from 'leaflet';\r
\r
const mapRef = ref();\r
const mapObj = ref();\r
\r
const initMap = () => {\r
\r
    let point1=[40.743078, -74.175995]\r
    var map = L.map(mapRef.value, {\r
        center: point1,\r
        zoom: 13,\r
        zoomControl: false\r
    });\r
\r
    var imageUrl = 'https://maps.lib.utexas.edu/maps/historical/newark_nj_1922.jpg',\r
    imageBounds = [[40.712216, -74.22655], [40.773941, -74.12544]];\r
    L.imageOverlay(imageUrl, imageBounds).addTo(map);\r
    L.marker(point1).addTo(map);\r
\r
\r
    L.control.zoom({\r
        zoomInTitle: '放大',\r
        zoomOutTitle: '缩小'\r
    }).addTo(map);\r
  return map;\r
};\r
\r
\r
const removeMap = () => {\r
  if (mapObj.value) {\r
    mapObj.value.remove();\r
  }\r
};\r
\r
// 在 onMounted 中初始化地图\r
onMounted(() => {\r
  mapObj.value = initMap();\r
});\r
// 在组件卸载时删除地图\r
onUnmounted(() => {\r
  removeMap();\r
});\r
<\/script>\r
\r
<template>\r
  <div ref="mapRef" class="map"></div>\r
</template>\r
\r
<style scoped>\r
.map {\r
  height: 100%;\r
  z-index: 0;\r
}\r
</style>`,Fv=`<script setup>\r
import { onMounted, onUnmounted, ref } from 'vue';\r
import L from 'leaflet';\r
\r
\r
const mapRef = ref();\r
const mapObj = ref();\r
\r
const initMap = () => {\r
\r
    let point1=[22.5, -115]\r
    var map = L.map(mapRef.value, {\r
        center: point1,\r
        zoom: 5,\r
        zoomControl: false\r
    });\r
\r
\r
    var svgElement = document.createElementNS("http://www.w3.org/2000/svg", "svg");\r
    svgElement.setAttribute('xmlns', "http://www.w3.org/2000/svg");\r
    svgElement.setAttribute('viewBox', "0 0 200 200");\r
    svgElement.innerHTML = '<rect width="200" height="200"/><rect x="75" y="23" width="50" height="50" style="fill:red"/><rect x="75" y="123" width="50" height="50" style="fill:#0013ff"/>';\r
    var svgElementBounds = [ [ 32, -130 ], [ 13, -100 ] ];\r
    L.svgOverlay(svgElement, svgElementBounds).addTo(map);\r
\r
\r
\r
    L.marker(point1).addTo(map);\r
\r
\r
    L.control.zoom({\r
        zoomInTitle: '放大',\r
        zoomOutTitle: '缩小'\r
    }).addTo(map);\r
  return map;\r
};\r
\r
\r
const removeMap = () => {\r
  if (mapObj.value) {\r
    mapObj.value.remove();\r
  }\r
};\r
\r
// 在 onMounted 中初始化地图\r
onMounted(() => {\r
  mapObj.value = initMap();\r
});\r
// 在组件卸载时删除地图\r
onUnmounted(() => {\r
  removeMap();\r
});\r
<\/script>\r
\r
<template>\r
  <div ref="mapRef" class="map"></div>\r
</template>\r
\r
<style scoped>\r
.map {\r
  height: 100%;\r
  z-index: 0;\r
}\r
</style>`,Hv=`<script setup>\r
import { onMounted, onUnmounted, ref } from 'vue';\r
import L from 'leaflet';\r
\r
import '../../assets/plugs/Leaflet.ChinaTdtTileLayer'\r
\r
\r
const mapRef = ref();\r
const mapObj = ref();\r
\r
const initMap = () => {\r
\r
\r
 var img_Layer = L.tileLayer.tdtTileLayer("img_w", "d083e4cf30bfc438ef93436c10c2c20a"),\r
      cia_Layer = L.tileLayer.tdtTileLayer("cia_w", "d083e4cf30bfc438ef93436c10c2c20a"),\r
      eia_Layer = L.tileLayer.tdtTileLayer("eia_w", "d083e4cf30bfc438ef93436c10c2c20a"),\r
      vec_Layer = L.tileLayer.tdtTileLayer("vec_w", "d083e4cf30bfc438ef93436c10c2c20a"),\r
      cva_Layer = L.tileLayer.tdtTileLayer("cva_w", "d083e4cf30bfc438ef93436c10c2c20a"),\r
      eva_Layer = L.tileLayer.tdtTileLayer("eva_w", "d083e4cf30bfc438ef93436c10c2c20a"),\r
      ter_Layer = L.tileLayer.tdtTileLayer("ter_w", "d083e4cf30bfc438ef93436c10c2c20a"),\r
      cta_Layer = L.tileLayer.tdtTileLayer("cta_w", "d083e4cf30bfc438ef93436c10c2c20a"),\r
      ibo_Layer = L.tileLayer.tdtTileLayer("ibo_w", "d083e4cf30bfc438ef93436c10c2c20a")\r
\r
    var overlayLayers = {\r
      "影像底图": img_Layer, "影像注记": cia_Layer, "影像英文注记": eia_Layer,\r
      "电子底图": vec_Layer, "电子注记": cva_Layer, "电子英文注记": eva_Layer,\r
      "地形底图": ter_Layer, "地形注记": cta_Layer, "全球境界": ibo_Layer\r
    }\r
    \r
    let point1=[37.774562,112.554925 ]\r
    var map = L.map(mapRef.value, {\r
        center: point1,\r
        layers:[img_Layer],\r
        zoom: 16,\r
        zoomControl: false\r
    });\r
    L.marker(point1).addTo(map);\r
    L.control.layers([], overlayLayers, { autoZIndex: false }).addTo(map)\r
  return map;\r
};\r
\r
\r
const removeMap = () => {\r
  if (mapObj.value) {\r
    mapObj.value.remove();\r
  }\r
};\r
\r
// 在 onMounted 中初始化地图\r
onMounted(() => {\r
  mapObj.value = initMap();\r
});\r
// 在组件卸载时删除地图\r
onUnmounted(() => {\r
  removeMap();\r
});\r
<\/script>\r
\r
<template>\r
  <div ref="mapRef" class="map"></div>\r
</template>\r
\r
<style scoped>\r
.map {\r
  height: 100%;\r
  z-index: 0;\r
}\r
</style>`,Kv=`<script setup>\r
import { onMounted, onUnmounted, ref } from 'vue';\r
import L from 'leaflet';\r
\r
import '../../assets/plugs/Leaflet.ChinaTencentTileLayer'\r
\r
\r
const mapRef = ref();\r
const mapObj = ref();\r
\r
const initMap = () => {\r
    var img_Layer = L.tileLayer.tencentTileLayer("img"), // 影像底图\r
      dem_Layer = L.tileLayer.tencentTileLayer("dem"), // 地形底图\r
      tvs1_Layer = L.tileLayer.tencentTileLayer("type=vector&styleid=1"), // 电子地图，区域面 + 路网 + 注记 + 楼块\r
      tvs2_Layer = L.tileLayer.tencentTileLayer("type=vector&styleid=2"), // 影像标注，路网 + 注记\r
      tvs3_Layer = L.tileLayer.tencentTileLayer("type=vector&styleid=3"), // 简化地图，区域面 + 路网 + 注记 + 楼块\r
      tvs4_Layer = L.tileLayer.tencentTileLayer("type=vector&styleid=4"), // 电子地图，暗色地图\r
      tvs8_Layer = L.tileLayer.tencentTileLayer("type=vector&styleid=8"), // 电子地图，淡色地图\r
      tvs9_Layer = L.tileLayer.tencentTileLayer("type=vector&styleid=9") // 电子地图，淡色地图，突出学校、医院等公共设施\r
\r
    var overlayLayers = {\r
      "影像底图": img_Layer, "地形底图": dem_Layer, "电子地图，区域面 + 路网 + 注记 + 楼块": tvs1_Layer, "影像标注，路网 + 注记": tvs2_Layer, "简化地图，区域面 + 路网 + 注记 + 楼块": tvs3_Layer, \r
      "电子地图，暗色地图": tvs4_Layer, "电子地图，淡色地图": tvs8_Layer, "电子地图，淡色地图，突出学校、医院等公共设施": tvs9_Layer\r
    }\r
     let point1=[37.774562,112.554925 ]\r
    var map = L.map(mapRef.value, {\r
        center: point1,\r
        layers:[img_Layer],\r
        zoom: 16,\r
        zoomControl: false\r
    });\r
    L.marker(point1).addTo(map);\r
    L.control.layers([], overlayLayers, { autoZIndex: false }).addTo(map)\r
\r
    L.control.zoom({\r
        zoomInTitle: '放大',\r
        zoomOutTitle: '缩小'\r
    }).addTo(map);\r
  return map;\r
};\r
\r
\r
const removeMap = () => {\r
  if (mapObj.value) {\r
    mapObj.value.remove();\r
  }\r
};\r
\r
// 在 onMounted 中初始化地图\r
onMounted(() => {\r
  mapObj.value = initMap();\r
});\r
// 在组件卸载时删除地图\r
onUnmounted(() => {\r
  removeMap();\r
});\r
<\/script>\r
\r
<template>\r
  <div ref="mapRef" class="map"></div>\r
</template>\r
\r
<style scoped>\r
.map {\r
  height: 100%;\r
  z-index: 0;\r
}\r
</style>`,Jv=`<script setup>\r
import { onMounted, onUnmounted, ref } from 'vue';\r
import L from 'leaflet';\r
\r
const mapRef = ref();\r
const mapObj = ref();\r
\r
const initMap = () => {\r
\r
    let point1=[22.5, -115]\r
    var map = L.map(mapRef.value, {\r
        center: point1,\r
        zoom: 5,\r
        zoomControl: false\r
    });\r
\r
    var videoUrl = 'https://www.mapbox.com/bites/00188/patricia_nasa.webm',\r
    videoBounds = [[ 32, -130], [ 13, -100]];\r
    L.videoOverlay(videoUrl, videoBounds ).addTo(map);\r
\r
\r
\r
\r
    L.marker(point1).addTo(map);\r
\r
\r
    L.control.zoom({\r
        zoomInTitle: '放大',\r
        zoomOutTitle: '缩小'\r
    }).addTo(map);\r
  return map;\r
};\r
\r
\r
const removeMap = () => {\r
  if (mapObj.value) {\r
    mapObj.value.remove();\r
  }\r
};\r
\r
// 在 onMounted 中初始化地图\r
onMounted(() => {\r
  mapObj.value = initMap();\r
});\r
// 在组件卸载时删除地图\r
onUnmounted(() => {\r
  removeMap();\r
});\r
<\/script>\r
\r
<template>\r
  <div ref="mapRef" class="map"></div>\r
</template>\r
\r
<style scoped>\r
.map {\r
  height: 100%;\r
  z-index: 0;\r
}\r
</style>`,eb=`<script setup>\r
import { onMounted, onUnmounted, ref } from "vue";\r
import L from "leaflet";\r
\r
import "../../assets/plugs/Leaflet.ChinaGaoDeTileLayer";\r
import * as mapv from "mapv";\r
window.mapv = mapv;\r
const mapRef = ref();\r
const mapObj = ref();\r
\r
const initMap = () => {\r
  let point1 = [30.9756, 112.2707];\r
  var map = L.map(mapRef.value, {\r
    layers: [\r
      L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=6&ltype=0&scl=0&size=0"),\r
    ],\r
    center: point1,\r
    zoom: 5,\r
    zoomControl: false,\r
  });\r
  L.marker(point1).addTo(map);\r
\r
  addMapVLayer(map);\r
\r
  return map;\r
};\r
\r
// 添加MapV图层\r
function addMapVLayer(map) {\r
  var randomCount = 300;\r
\r
  var data = [];\r
\r
  var citys = [ "北京","天津","上海","重庆","石家庄","太原","呼和浩特","哈尔滨","长春","沈阳","济南","南京","合肥","杭州","南昌","福州","郑州","武汉","长沙","广州","南宁","西安","银川","兰州","西宁","乌鲁木齐","成都","贵阳","昆明","拉萨","海口",];\r
\r
  // 构造数据\r
  while (randomCount--) {\r
    var cityCenter = mapv.utilCityCenter.getCenterByCityName(\r
      citys[parseInt(Math.random() * citys.length)]\r
    );\r
    data.push({\r
      geometry: {\r
        type: "Point",\r
        coordinates: [\r
          cityCenter.lng - 2 + Math.random() * 4,\r
          cityCenter.lat - 2 + Math.random() * 4,\r
        ],\r
      },\r
      count: 30 * Math.random(),\r
    });\r
  }\r
\r
  var dataSet = new mapv.DataSet(data);\r
\r
  var options = {\r
    fillStyle: "rgba(255, 50, 50, 0.6)",\r
    shadowColor: "rgba(255, 50, 50, 1)",\r
    shadowBlur: 30,\r
    globalCompositeOperation: "lighter",\r
    methods: {\r
      click: function (item) {\r
        console.log(item);\r
      },\r
    },\r
    size: 5,\r
    // updateImmediate: true,\r
    draw: "simple",\r
  };\r
\r
  // 添加MapV图层\r
  let mapvLayer = new mapv.leafletMapLayer(dataSet, options).addTo(map);\r
  window.mapvLayer = mapvLayer;\r
  window.map = map;\r
}\r
\r
const removeMap = () => {\r
  if (mapObj.value) {\r
    mapObj.value.remove();\r
  }\r
};\r
\r
// 在 onMounted 中初始化地图\r
onMounted(() => {\r
  mapObj.value = initMap();\r
});\r
// 在组件卸载时删除地图\r
onUnmounted(() => {\r
  removeMap();\r
});\r
<\/script>\r
\r
<template>\r
  <div ref="mapRef" class="map"></div>\r
</template>\r
\r
<style scoped>\r
.map {\r
  height: 100%;\r
  z-index: 0;\r
}\r
</style>`,tb=`<script setup>\r
import { onMounted, onUnmounted, ref } from "vue";\r
import L from "leaflet";\r
\r
import "../../assets/plugs/Leaflet.ChinaGaoDeTileLayer";\r
import * as mapv from "mapv";\r
window.mapv = mapv;\r
const mapRef = ref();\r
const mapObj = ref();\r
\r
const initMap = () => {\r
  let point1 = [30.9756, 112.2707];\r
  var map = L.map(mapRef.value, {\r
    layers: [\r
      L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=6&ltype=0&scl=0&size=0"),\r
    ],\r
    center: point1,\r
    zoom: 5,\r
    zoomControl: false,\r
  });\r
  L.marker(point1).addTo(map);\r
\r
  addMapVLayer(map);\r
\r
  return map;\r
};\r
\r
// 添加MapV图层\r
function addMapVLayer(map) {\r
  var randomCount = 300;\r
\r
  var data = [];\r
\r
  var citys = [ "北京","天津","上海","重庆","石家庄","太原","呼和浩特","哈尔滨","长春","沈阳","济南","南京","合肥","杭州","南昌","福州","郑州","武汉","长沙","广州","南宁","西安","银川","兰州","西宁","乌鲁木齐","成都","贵阳","昆明","拉萨","海口",];\r
\r
  // 构造数据\r
  while (randomCount--) {\r
    var cityCenter = mapv.utilCityCenter.getCenterByCityName(\r
      citys[parseInt(Math.random() * citys.length)]\r
    );\r
    data.push({\r
      geometry: {\r
        type: "Point",\r
        coordinates: [\r
          cityCenter.lng - 2 + Math.random() * 4,\r
          cityCenter.lat - 2 + Math.random() * 4,\r
        ],\r
      },\r
      count: 30 * Math.random(),\r
    });\r
  }\r
\r
  var dataSet = new mapv.DataSet(data);\r
\r
  var options = {\r
    fillStyle: "rgba(255, 50, 50, 0.6)",\r
    shadowColor: "rgba(255, 50, 50, 1)",\r
    shadowBlur: 30,\r
    globalCompositeOperation: "lighter",\r
    methods: {\r
      click: function (item) {\r
        console.log(item);\r
      },\r
    },\r
    size: 5,\r
    // updateImmediate: true,\r
    draw: "simple",\r
  };\r
\r
  // 添加MapV图层\r
  let mapvLayer = new mapv.leafletMapLayer(dataSet, options).addTo(map);\r
  window.mapvLayer = mapvLayer;\r
  window.map = map;\r
}\r
\r
const removeMap = () => {\r
  if (mapObj.value) {\r
    mapObj.value.remove();\r
  }\r
};\r
\r
// 在 onMounted 中初始化地图\r
onMounted(() => {\r
  mapObj.value = initMap();\r
});\r
// 在组件卸载时删除地图\r
onUnmounted(() => {\r
  removeMap();\r
});\r
<\/script>\r
\r
<template>\r
  <div ref="mapRef" class="map"></div>\r
</template>\r
\r
<style scoped>\r
.map {\r
  height: 100%;\r
  z-index: 0;\r
}\r
</style>`,nb=`<template>\r
  <div style="height: 100%; position: relative">\r
    <!-- 控制面板 -->\r
    <div style="position: absolute; left: 0; top: 0; z-index: 1">\r
      <button @click="addMarker">添加标记</button>\r
      <button @click="removeMarker">删除标记</button>\r
\r
      <button @click="addCustomMarker">添加自定义标记</button>\r
      <button @click="removeCustomMarker">删除自定义标记</button>\r
\r
      <button @click="addCircle">添加圆形</button>\r
      <button @click="removeCircle">删除圆形</button>\r
\r
      <button @click="addPolyline">添加折线</button>\r
      <button @click="removePolyline">删除折线</button>\r
\r
      <button @click="addPolygon">添加多边形</button>\r
      <button @click="removePolygon">删除多边形</button>\r
\r
      <button @click="addRectangle">添加矩形</button>\r
      <button @click="removeRectangle">删除矩形</button>\r
\r
      <button @click="addPopup">添加弹出窗口</button>\r
      <button @click="removePopup">删除弹出窗口</button>\r
\r
      <button @click="addPulseCircle">添加扩散圆</button>\r
      <button @click="removePulseCircle">删除扩散圆</button>\r
    </div>\r
\r
    <!-- 地图容器 -->\r
    <div ref="mapRef" class="map"></div>\r
  </div>\r
</template>\r
\r
<script setup>\r
import { onMounted, onUnmounted, ref, reactive } from "vue";\r
import L from "leaflet";\r
import marker_red from "../assets/images/marker_red.png";\r
import "../assets/plugs/Leaflet.ChineseTmsProviders";\r
import "../assets/plugs/Leaflet.mapCorrection";\r
import "../assets/plugs/Leaflet.ChinaMapLayer";\r
import "../assets/plugs/Leaflet.ChinaGaoDeTileLayer";\r
import "../assets/plugs/Leaflet.ChinaBaiduTileLayer";\r
\r
const mapRef = ref();\r
const mapObj = ref();\r
\r
// 存储所有覆盖物的引用\r
const overlays = reactive({\r
  marker: null,\r
  customMarker: null,\r
  circle: null,\r
  polyline: null,\r
  polygon: null,\r
  rectangle: null,\r
  popup: null,\r
  pulseCircle: null,\r
});\r
\r
const initMap = () => {\r
  var c6000_Layer = L.tileLayer.gaoDeTileLayer(\r
    "lang=zh_cn&style=6&ltype=0&scl=0&size=0"\r
  );\r
\r
  let point1 = [37.779003828634015, 112.54890063563411];\r
  var map = L.map(mapRef.value, {\r
    layers: [c6000_Layer],\r
    center: point1,\r
    zoom: 16,\r
    zoomControl: false,\r
  });\r
\r
  // 监听地图点击事件\r
  map.on("click", function (e) {\r
    const lat = e.latlng.lat;\r
    const lng = e.latlng.lng;\r
    console.log(\`点击位置：纬度 \${lat.toFixed(6)},\${lng.toFixed(6)}\`);\r
  });\r
\r
  // 初始化时只添加地图底图，不添加任何覆盖物\r
  return map;\r
};\r
\r
// 添加标记\r
const addMarker = () => {\r
  if (mapObj.value && !overlays.marker) {\r
    let point1 = [37.774003828634015, 112.54890063563411];\r
    overlays.marker = L.marker(point1).addTo(mapObj.value);\r
\r
    var popup = L.popup().setContent("<p>默认标记点<br />这是一个基本标记</p>");\r
    overlays.marker.bindPopup(popup);\r
  }\r
};\r
\r
// 删除标记\r
const removeMarker = () => {\r
  if (mapObj.value && overlays.marker) {\r
    mapObj.value.removeLayer(overlays.marker);\r
    overlays.marker = null;\r
  }\r
};\r
\r
// 添加自定义标记\r
const addCustomMarker = () => {\r
  if (mapObj.value && !overlays.customMarker) {\r
    var myIcon = L.icon({\r
      iconUrl: marker_red,\r
      iconSize: [60, 60],\r
      iconAnchor: [30, 30],\r
      popupAnchor: [0, 0],\r
    });\r
\r
    overlays.customMarker = L.marker([37.775142, 112.544824], {\r
      icon: myIcon,\r
    }).addTo(mapObj.value);\r
\r
    var popup = L.popup().setContent("<p>自定义标记<br />使用自定义图标</p>");\r
    overlays.customMarker.bindPopup(popup);\r
  }\r
};\r
\r
// 删除自定义标记\r
const removeCustomMarker = () => {\r
  if (mapObj.value && overlays.customMarker) {\r
    mapObj.value.removeLayer(overlays.customMarker);\r
    overlays.customMarker = null;\r
  }\r
};\r
\r
\r
/**\r
 * \r
  // 基本样式\r
  color: 'red',               // 线条颜色，支持 CSS 颜色值\r
  weight: 3,                  // 线条粗细（像素）\r
  opacity: 0.5,               // 线条透明度（0-1）\r
  lineCap: 'round',           // 线端点样式：'butt' | 'round' | 'square'\r
  lineJoin: 'round',          // 线段连接样式：'miter' | 'round' | 'bevel'\r
  dashArray: '10, 5',         // 虚线模式，如 '10, 5' 表示 10px 实线 + 5px 空白\r
  dashOffset: '5',            // 虚线起始偏移量\r
  fill: true,                 // 是否填充（用于闭合路径）\r
  fillColor: '#ff0000',       // 填充颜色\r
  fillOpacity: 0.2,           // 填充透明度\r
  fillRule: 'evenodd',        // 填充规则：'evenodd' | 'nonzero'\r
  \r
  // 交互控制\r
  stroke: true,               // 是否绘制线条\r
  clickable: true,            // 是否响应鼠标事件\r
  pointerEvents: 'auto',      // CSS pointer-events 属性值\r
  className: 'my-polyline',   // 自定义 CSS 类名\r
  \r
  // 事件处理\r
  bubblingMouseEvents: true,  // 鼠标事件是否冒泡到地图\r
  interactive: true,          // 是否可交互\r
  \r
  // 性能优化\r
  smoothFactor: 1.0,          // 平滑因子，值越大绘制越平滑但性能越低\r
  noClip: false               // 是否裁剪到地图视图外\r
 */\r
// 添加圆形\r
const addCircle = () => {\r
  if (mapObj.value && !overlays.circle) {\r
    overlays.circle = L.circle([37.778839, 112.55491], {\r
      radius: 200,\r
      color: "blue",\r
      fillColor: "#00f",\r
      fillOpacity: 0.3,\r
    }).addTo(mapObj.value);\r
\r
    overlays.circle.bindPopup("<p>这是一个圆形覆盖物</p>");\r
  }\r
};\r
\r
// 删除圆形\r
const removeCircle = () => {\r
  if (mapObj.value && overlays.circle) {\r
    mapObj.value.removeLayer(overlays.circle);\r
    overlays.circle = null;\r
  }\r
};\r
\r
// 添加折线\r
const addPolyline = () => {\r
  if (mapObj.value && !overlays.polyline) {\r
    var latlngs = [\r
      [37.781637, 112.542142],\r
      [37.781332, 112.547614],\r
      [37.781078, 112.55212],\r
    ];\r
\r
    overlays.polyline = L.polyline(latlngs, {\r
      color: "red",\r
      weight: 3,\r
      dashArray: "10, 5",\r
    }).addTo(mapObj.value);\r
\r
    overlays.polyline.bindPopup("<p>这是一条折线</p>");\r
  }\r
};\r
\r
// 删除折线\r
const removePolyline = () => {\r
  if (mapObj.value && overlays.polyline) {\r
    mapObj.value.removeLayer(overlays.polyline);\r
    overlays.polyline = null;\r
  }\r
};\r
\r
// 添加多边形\r
const addPolygon = () => {\r
  if (mapObj.value && !overlays.polygon) {\r
    var latlngs = [\r
      [37.780586, 112.543],\r
      [37.778856, 112.542528],\r
      [37.777533, 112.542871],\r
      [37.777143, 112.545639],\r
      [37.779551, 112.546197],\r
      [37.780772, 112.544373],\r
    ];\r
\r
    overlays.polygon = L.polygon(latlngs, {\r
      color: "purple",\r
      fillColor: "#800080",\r
      fillOpacity: 0.3,\r
    }).addTo(mapObj.value);\r
\r
    overlays.polygon.bindPopup("<p>这是一个多边形</p>");\r
  }\r
};\r
\r
// 删除多边形\r
const removePolygon = () => {\r
  if (mapObj.value && overlays.polygon) {\r
    mapObj.value.removeLayer(overlays.polygon);\r
    overlays.polygon = null;\r
  }\r
};\r
\r
// 添加矩形\r
const addRectangle = () => {\r
  if (mapObj.value && !overlays.rectangle) {\r
    var bounds = [\r
      [37.779772, 112.54933],\r
      [37.778008, 112.551433],\r
    ];\r
\r
    overlays.rectangle = L.rectangle(bounds, {\r
      color: "#ff7800",\r
      weight: 2,\r
      fillColor: "#ff7800",\r
      fillOpacity: 0.2,\r
    }).addTo(mapObj.value);\r
\r
    overlays.rectangle.bindPopup("<p>这是一个矩形</p>");\r
  }\r
};\r
\r
// 删除矩形\r
const removeRectangle = () => {\r
  if (mapObj.value && overlays.rectangle) {\r
    mapObj.value.removeLayer(overlays.rectangle);\r
    overlays.rectangle = null;\r
  }\r
};\r
\r
// 添加弹出窗口\r
const addPopup = () => {\r
  if (mapObj.value && !overlays.popup) {\r
    overlays.popup = L.popup()\r
      .setLatLng([37.77253, 112.546564])\r
      .setContent("<p>这是一个弹出窗口<br />可以显示更多信息</p>")\r
      .openOn(mapObj.value);\r
  }\r
};\r
\r
// 删除弹出窗口\r
const removePopup = () => {\r
  if (mapObj.value && overlays.popup) {\r
    mapObj.value.removeLayer(overlays.popup);\r
    overlays.popup = null;\r
  }\r
};\r
\r
// 添加扩散圆\r
const addPulseCircle = () => {\r
  if (mapObj.value && !overlays.pulseCircle) {\r
    var htmlString =\r
      '<div class="yuans"><div class="yuan"></div><div class="yuan"></div><div class="yuan"></div><div class="yuan"></div><div class="yuan"></div></div>';\r
    var myIcon = L.divIcon({\r
      html: htmlString,\r
      className: "custom-html-icon",\r
      iconSize: [225, 225],\r
      iconAnchor: [112.5, 112.5],\r
    });\r
\r
    overlays.pulseCircle = L.marker([37.775583, 112.551498], {\r
      icon: myIcon,\r
    }).addTo(mapObj.value);\r
  }\r
};\r
\r
// 删除扩散圆\r
const removePulseCircle = () => {\r
  if (mapObj.value && overlays.pulseCircle) {\r
    mapObj.value.removeLayer(overlays.pulseCircle);\r
    overlays.pulseCircle = null;\r
  }\r
};\r
\r
// 移除所有覆盖物\r
const removeAllOverlays = () => {\r
  Object.keys(overlays).forEach((key) => {\r
    if (overlays[key]) {\r
      mapObj.value.removeLayer(overlays[key]);\r
      overlays[key] = null;\r
    }\r
  });\r
};\r
\r
const removeMap = () => {\r
  if (mapObj.value) {\r
    removeAllOverlays();\r
    mapObj.value.remove();\r
  }\r
};\r
\r
// 在 onMounted 中初始化地图\r
onMounted(() => {\r
  mapObj.value = initMap();\r
});\r
\r
// 在组件卸载时删除地图\r
onUnmounted(() => {\r
  removeMap();\r
});\r
<\/script>\r
\r
<style scoped>\r
.map {\r
  height: 100%;\r
  z-index: 0;\r
}\r
</style>\r
\r
<style>\r
/* leaflet 扩散园 */\r
.yuans {\r
  position: relative;\r
  width: 225px;\r
  height: 225px;\r
}\r
.yuans .yuan {\r
  position: absolute;\r
  left: 50%;\r
  top: 50%;\r
  transform: translate(-50%, -50%);\r
  border-radius: 50%;\r
  width: 0;\r
  height: 0;\r
  background: rgba(253, 164, 31, 1);\r
  border: 1px solid #fd1f1f;\r
  border-radius: 50%;\r
  animation: scaleAnimation 3s infinite linear;\r
  transition: all 1s;\r
}\r
.yuans .yuan:nth-of-type(1) {\r
  animation-delay: 0s;\r
}\r
.yuans .yuan:nth-of-type(2) {\r
  animation-delay: 0.6s;\r
}\r
.yuans .yuan:nth-of-type(3) {\r
  animation-delay: 1.2s;\r
}\r
.yuans .yuan:nth-of-type(4) {\r
  animation-delay: 1.8s;\r
}\r
.yuans .yuan:nth-of-type(5) {\r
  animation-delay: 2.4s;\r
}\r
@keyframes scaleAnimation {\r
  0% {\r
    width: 0;\r
    height: 0;\r
    opacity: 1;\r
  }\r
  100% {\r
    width: 225px;\r
    height: 225px;\r
    opacity: 0;\r
  }\r
}\r
\r
/* 控制面板样式 */\r
.flex-1 {\r
  flex: 1;\r
}\r
\r
.flex-wrap {\r
  flex-wrap: wrap;\r
}\r
\r
.gap-2 {\r
  gap: 0.5rem;\r
}\r
</style>\r
`,rb=`<script setup>\r
import { onMounted, onUnmounted, ref } from 'vue';\r
import L from 'leaflet';\r
\r
import '../../assets/plugs/Leaflet.ChinaGaoDeTileLayer'\r
\r
import leafletImage from "leaflet-image";\r
\r
import { saveAs } from 'file-saver';\r
\r
const mapRef = ref();\r
const mapObj = ref();\r
\r
\r
/**\r
 * base64转图片\r
 * @param url\r
 * @param filename\r
 * @param mimeType\r
 * @return File\r
 */\r
const base64ToFile = (url, filename, mimeType) => {\r
  return fetch(url)\r
    .then(function (res) {\r
      return res.arrayBuffer();\r
    })\r
    .then(function (buf) {\r
      return new File([buf], filename, { type: mimeType });\r
    });\r
};\r
\r
// 地图导出图片\r
const exportPicture = () => {\r
  leafletImage(mapObj.value, async (err, canvas) => {\r
    console.log(err);\r
    const fileBase64 = canvas.toDataURL();\r
    const file = await base64ToFile(fileBase64, '地图图片导出', 'png');\r
\r
    saveAs(file, \`地图图片导出.png\`);\r
  });\r
};\r
const initMap = () => {\r
\r
  let point1=[37.774003828634015,112.54890063563411 ]\r
  var map = L.map(mapRef.value, {\r
      layers:[L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=6&ltype=0&scl=0&size=0")],\r
      center: point1,\r
      zoom: 16,\r
      zoomControl: false\r
  });\r
  L.marker(point1).addTo(map);\r
\r
  return map;\r
};\r
\r
\r
const removeMap = () => {\r
  if (mapObj.value) {\r
    mapObj.value.remove();\r
  }\r
};\r
\r
// 在 onMounted 中初始化地图\r
onMounted(() => {\r
  mapObj.value = initMap();\r
});\r
// 在组件卸载时删除地图\r
onUnmounted(() => {\r
  removeMap();\r
});\r
<\/script>\r
\r
<template>\r
  <div style="position: relative;height: 100%;width: 100%;">\r
    <div ref="mapRef" class="map"></div>\r
    <button style="position: absolute;right: 20px;top: 20px;z-index: 1;" @click="exportPicture">导出图片</button>\r
  </div>\r
</template>\r
\r
<style scoped>\r
.map {\r
  height: 100%;\r
  z-index: 0;\r
}\r
</style>`,ib=`<script setup>\r
import { onMounted, onUnmounted, ref } from 'vue';\r
import L from 'leaflet';\r
\r
import '../../assets/plugs/Leaflet.ChinaGaoDeTileLayer'\r
import geoJson from '../../assets/gulou.json'\r
\r
import leafletHotline from 'leaflet-hotline';\r
\r
// 注册插件\r
leafletHotline(L);\r
\r
\r
const mapRef = ref();\r
const mapObj = ref();\r
\r
\r
function generateRandomNumber(min, max) {\r
  return Math.floor(Math.random() * (max - min + 1)) + min;\r
}\r
\r
// 创建渐变折线\r
const createGradientPolyline = async (map) => {\r
  const list = geoJson.features[0].geometry.coordinates[0][0];\r
\r
  // 处理数据\r
  const listData = list.map((item) => [\r
    item[1],\r
    item[0],\r
    generateRandomNumber(100, 160)\r
  ]);\r
\r
// min	数据数组中预期的最小 z 值。这将映射到停止值 0。任何小于此值的 z 值在选择要使用的颜色时将被视为最小值。	Number\r
// max	数据数组中预期的最大 z 值。这将映射到停止值 1。任何大于此值的 z 值在选择要使用的颜色时将被视为最大值。	Number\r
// palette	渐变调色板的配置，格式为 { <stop>: '<color>' }。默认为 { 0.0: 'green', 0.5: 'yellow', 1.0: 'red' }。值应在 0 和 1 之间。	Object\r
// weight	默认为 5，表示线条的宽度	Number\r
// outlineColor	边界线的颜色。默认为 'black'，不支持rgb、rgba	String\r
// outlineWidth	边界线的宽度，以像素为单位。可以为 0。默认为 1	Number\r
// smoothFactor	线的平滑度	Number\r
  // 配置项\r
  const options = {\r
    min: 100,\r
    max: 160,\r
    palette: {\r
      0.0: '#008800',\r
      0.5: '#ffff00',\r
      1.0: '#ff0000'\r
    },\r
    weight: 5,\r
    outlineColor: '#000000',\r
    outlineWidth: 1,\r
    smoothFactor: 1\r
  };\r
\r
  // 加载到地图\r
  L.hotline([listData], options).addTo(map);\r
};\r
\r
\r
\r
const initMap = () => {\r
\r
  let point1=[32.085774,118.759081]\r
  var map = L.map(mapRef.value, {\r
      layers:[L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=6&ltype=0&scl=0&size=0")],\r
      center: point1,\r
      zoom: 13,\r
      zoomControl: false\r
  });\r
  // 监听地图点击事件\r
  map.on("click", function (e) {\r
    const lat = e.latlng.lat;\r
    const lng = e.latlng.lng;\r
    console.log(\`点击位置：纬度 \${lat.toFixed(6)},\${lng.toFixed(6)}\`);\r
  });\r
\r
  createGradientPolyline(map);\r
  return map;\r
};\r
\r
\r
const removeMap = () => {\r
  if (mapObj.value) {\r
    mapObj.value.remove();\r
  }\r
};\r
\r
// 在 onMounted 中初始化地图\r
onMounted(() => {\r
  mapObj.value = initMap();\r
});\r
// 在组件卸载时删除地图\r
onUnmounted(() => {\r
  removeMap();\r
});\r
<\/script>\r
\r
<template>\r
  <div ref="mapRef" class="map"></div>\r
</template>\r
\r
<style scoped>\r
.map {\r
  height: 100%;\r
  z-index: 0;\r
}\r
</style>`,sb=`<script setup>\r
import { onMounted, onUnmounted, ref } from 'vue';\r
import L from 'leaflet';\r
\r
import '../../assets/plugs/Leaflet.ChinaGaoDeTileLayer'\r
\r
import "@geoman-io/leaflet-geoman-free";\r
import "@geoman-io/leaflet-geoman-free/dist/leaflet-geoman.css";\r
\r
const mapRef = ref();\r
const mapObj = ref();\r
\r
\r
const initMap = () => {\r
\r
  let point1=[37.774003828634015,112.54890063563411 ]\r
  var map = L.map(mapRef.value, {\r
      layers:[L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=6&ltype=0&scl=0&size=0")],\r
      center: point1,\r
      zoom: 16,\r
      zoomControl: false\r
  });\r
  L.marker(point1).addTo(map);\r
\r
  return map;\r
};\r
\r
\r
const removeMap = () => {\r
  if (mapObj.value) {\r
    mapObj.value.remove();\r
  }\r
};\r
\r
\r
\r
\r
const addControls = () => {\r
  mapObj.value.pm.addControls({\r
    position: 'topright',\r
    drawCircleMarker: false,\r
    rotateMode: false\r
  });\r
};\r
\r
// 自定义绘制样式\r
const customDrawingStyle = () => {\r
  mapObj.value.pm.setPathOptions(\r
    {\r
      color: 'orange', // 线的颜色\r
      fillColor: 'green', // 填充的颜色\r
      fillOpacity: 0.4 // 填充的透明度\r
    },\r
    {\r
      ignoreShapes: ['Circle'] // 忽略某些图形的更改\r
    }\r
  );\r
};\r
\r
// 绘制完成事件\r
const pmCreate = (event) => {\r
  const layer = event.layer;\r
  const shapeType = layer.pm.getShape(); // 获取绘制图形的类型\r
\r
  let coordinates = [];\r
\r
  // 根据绘制图形的类型获取坐标集合\r
  switch (shapeType) {\r
    case 'Polygon':\r
      coordinates = layer.getLatLngs()[0];\r
      break;\r
    case 'Rectangle':\r
      coordinates = layer.getLatLngs()[0];\r
      break;\r
    case 'Circle':\r
      const center = layer.getLatLng();\r
      const radius = layer.getRadius();\r
      console.log('圆形', center, radius);\r
      // 这里可以根据需要将圆形转换为多边形，以便获得更多点的坐标\r
      // coordinates = convertCircleToPolygon(center, radius, numPoints);\r
      break;\r
    default:\r
      break;\r
  }\r
\r
  console.log('绘制图形点位', coordinates);\r
};\r
\r
// 图形删除事件\r
const pmRemove = (e) => {\r
  // 关闭全局删除模式\r
  mapObj.value.pm.disableGlobalRemovalMode();\r
};\r
\r
\r
\r
/**\r
 * 手动调用 api 实现绘制、删除\r
 * https://geoman.io/docs/modes/draw-mode\r
 */\r
\r
// 手动绘制多边形\r
const drawGraphics = () => {\r
  // 启用绘制模式\r
  mapObj.value.pm.enableDraw('Polygon', {\r
    snappable: true,\r
    snapDistance: 20\r
  });\r
};\r
\r
// 手动清除绘制图形\r
const clearDrawGraphics = () => {\r
  // 开启全局删除模式\r
  mapObj.value.pm.enableGlobalRemovalMode();\r
};\r
\r
// 清除所有绘制图层\r
const clearAllDrawGraphics = () => {\r
  mapObj.value.pm.disableGlobalRemovalMode();\r
  const allLayers = mapObj.value.pm.getGeomanDrawLayers();\r
  allLayers.forEach((layer) => {\r
    mapObj.value.removeLayer(layer);\r
  });\r
};\r
// 在 onMounted 中初始化地图\r
onMounted(() => {\r
  mapObj.value = initMap();\r
   // 设置语言为中文\r
  mapObj.value.pm.setLang('zh');\r
\r
  addControls();\r
  customDrawingStyle();\r
\r
  // 监听绘制完成事件\r
  mapObj.value.on('pm:create', pmCreate);\r
\r
  // 监听图形删除事件\r
  mapObj.value?.on('pm:remove', pmRemove);\r
});\r
// 在组件卸载时删除地图\r
onUnmounted(() => {\r
  removeMap();\r
});\r
<\/script>\r
\r
<template>\r
  <div style="position: relative;height: 100%;width: 100%;">\r
    <div ref="mapRef" class="map"></div>\r
    <div style="position: absolute;left: 20px;top: 20px;">\r
      <button @click="drawGraphics">绘制图形</button>\r
      <button @click="clearDrawGraphics">清除图形</button>\r
      <button @click="clearAllDrawGraphics">清除所有</button>\r
    </div>\r
  </div>\r
</template>\r
\r
<style scoped>\r
.map {\r
  height: 100%;\r
  width: 100%;\r
  z-index: 0;\r
  position: relative;\r
}\r
</style>`,ob=`<script setup>\r
import { onMounted, onUnmounted, ref } from 'vue';\r
import L from 'leaflet';\r
\r
import '../../assets/plugs/Leaflet.ChinaGaoDeTileLayer'\r
\r
import 'leaflet.heat';\r
\r
const mapRef = ref();\r
const mapObj = ref();\r
\r
const initMap = () => {\r
\r
  let point1=[32.020274, 118.803319]\r
  var map = L.map(mapRef.value, {\r
      layers:[L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=6&ltype=0&scl=0&size=0")],\r
      center: point1,\r
      zoom: 16,\r
      zoomControl: false\r
  });\r
  L.marker(point1).addTo(map);\r
\r
  \r
// 数组 第三个参数表示强度，对象 max 表示强度\r
const points = [\r
  [32.020274, 118.803319, 0.3],\r
  [32.037394, 118.803834, 0.8],\r
  [32.037394, 118.814834, 1],\r
  {\r
    lat: 32.037394,\r
    lng: 118.894834,\r
    max: 100\r
  }\r
];\r
\r
const config = {\r
  minOpacity: 0.8,  //最小不透明度\r
  maxZoom: 20,      //\r
  max: 1,           //\r
  radius: 40,       //\r
  blur: 15,         //\r
  gradient: { 0.4: 'blue', 0.65: 'lime', 1: 'red' }  //渐变颜色渐变配置\r
};\r
  L.heatLayer(points, config).addTo(map);\r
\r
// setOptions(options)	设置新的热力图数据并重新绘制。	\r
// addLatLng(latlng{ lat: 1, lng: 1, max: 1 })	向热力图添加一个新点并重新绘制它。	\r
// setLatLngs(latlngs)	重新设置热力图数据并重新绘制它	\r
// redraw()    重新绘制\r
\r
  return map;\r
};\r
\r
\r
const removeMap = () => {\r
  if (mapObj.value) {\r
    mapObj.value.remove();\r
  }\r
};\r
\r
// 在 onMounted 中初始化地图\r
onMounted(() => {\r
  mapObj.value = initMap();\r
});\r
// 在组件卸载时删除地图\r
onUnmounted(() => {\r
  removeMap();\r
});\r
<\/script>\r
\r
<template>\r
  <div ref="mapRef" class="map"></div>\r
</template>\r
\r
<style scoped>\r
.map {\r
  height: 100%;\r
  z-index: 0;\r
}\r
</style>`,lb=`<script setup>\r
import { onMounted, onUnmounted, ref } from 'vue';\r
import L from 'leaflet';\r
\r
import '../../assets/plugs/Leaflet.ChinaGaoDeTileLayer'\r
\r
\r
const mapRef = ref();\r
const mapObj = ref();\r
\r
const initMap = () => {\r
\r
  let point1=[37.774003828634015,112.54890063563411 ]\r
  var map = L.map(mapRef.value, {\r
      layers:[L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=6&ltype=0&scl=0&size=0")],\r
      center: point1,\r
      zoom: 16,\r
      zoomControl: false\r
  });\r
  L.marker(point1).addTo(map);\r
\r
  return map;\r
};\r
\r
\r
const removeMap = () => {\r
  if (mapObj.value) {\r
    mapObj.value.remove();\r
  }\r
};\r
\r
// 在 onMounted 中初始化地图\r
onMounted(() => {\r
  mapObj.value = initMap();\r
});\r
// 在组件卸载时删除地图\r
onUnmounted(() => {\r
  removeMap();\r
});\r
<\/script>\r
\r
<template>\r
  <div ref="mapRef" class="map"></div>\r
</template>\r
\r
<style scoped>\r
.map {\r
  height: 100%;\r
  z-index: 0;\r
}\r
</style>`,ab=`<script setup>\r
import { onMounted, onUnmounted, ref } from 'vue';\r
import L from 'leaflet';\r
\r
import '../../assets/plugs/Leaflet.ChinaGaoDeTileLayer'\r
\r
import 'leaflet-ruler/src/leaflet-ruler.css';\r
import 'leaflet-ruler';\r
\r
const mapRef = ref();\r
const mapObj = ref();\r
\r
const initMap = () => {\r
\r
  let point1=[37.774003828634015,112.54890063563411 ]\r
  var map = L.map(mapRef.value, {\r
      layers:[L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=6&ltype=0&scl=0&size=0")],\r
      center: point1,\r
      zoom: 16,\r
      zoomControl: false\r
  });\r
  L.marker(point1).addTo(map);\r
initMeasureDistance(map)\r
  return map;\r
};\r
\r
const initMeasureDistance = (map) => {\r
  const options = {\r
    position: 'topleft', // 控件的位置 topright、topleft、bottomright\r
    circleMarker: {\r
      // 这个插件中 Leaflet 圆形 marker 的配置\r
      color: '#8ab4f8',\r
      radius: 4\r
    },\r
    lineStyle: {\r
      // 这个插件中 Leaflet polyline 的配置，https://leafletjs.cn/reference.html#path\r
      color: '#8ab4f8',\r
      width: 2\r
    },\r
    lengthUnit: {\r
      // 自定义长度单位默认单位是公里\r
      display: 'km', // 展示的单位\r
      decimal: 2, // 保留几位小数\r
      factor: null, // 值的转换 如 km 转换为 m，这里填 1000。\r
      label: '距离:'\r
    },\r
    angleUnit: {\r
      display: '&deg;', // 展示的单位\r
      decimal: 2, // 保留几位小数\r
      factor: null, // 角度单位转换（超纲了！）\r
      label: '角度:'\r
    }\r
  };\r
  L.control.ruler(options).addTo(map);\r
};\r
const removeMap = () => {\r
  if (mapObj.value) {\r
    mapObj.value.remove();\r
  }\r
};\r
\r
// 在 onMounted 中初始化地图\r
onMounted(() => {\r
  mapObj.value = initMap();\r
});\r
// 在组件卸载时删除地图\r
onUnmounted(() => {\r
  removeMap();\r
});\r
<\/script>\r
\r
<template>\r
  <div ref="mapRef" class="map"></div>\r
</template>\r
\r
<style scoped>\r
.map {\r
  height: 100%;\r
  z-index: 0;\r
}\r
</style>`,cb=`<script setup>\r
import { onMounted, onUnmounted, ref } from 'vue';\r
import L from 'leaflet';\r
\r
import '../../assets/plugs/Leaflet.ChinaGaoDeTileLayer'\r
\r
import "leaflet.markercluster";\r
import "leaflet.markercluster/dist/MarkerCluster.Default.css";\r
import "leaflet.markercluster/dist/MarkerCluster.css";\r
\r
import marker_red from "../../assets/images/marker_red.png";\r
\r
const mapRef = ref();\r
const mapObj = ref();\r
\r
const initMap = () => {\r
\r
  let point1=[32.0138855, 118.8979675]\r
  var map = L.map(mapRef.value, {\r
      layers:[L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=6&ltype=0&scl=0&size=0")],\r
      center: point1,\r
      zoom: 13,\r
      zoomControl: false\r
  });\r
\r
const markerLayerGroup = ref();\r
// 创建点聚合图层\r
  markerLayerGroup.value = L.markerClusterGroup();\r
\r
\r
  const points = [\r
    [32.0148855, 118.8276675],\r
    [32.0138855, 118.8477675],\r
    [32.0138855, 118.8678675],\r
    [32.0138855, 118.8979675],\r
    [32.0148855, 118.8989675],\r
    [32.0148855, 118.8969675],\r
    [32.0148855, 118.8979675],\r
    [32.0148855, 118.8989675]\r
  ];\r
\r
  points.forEach((item) => {\r
    // 创建自定义图标\r
    const icon = L.icon({\r
      iconUrl: marker_red,\r
      iconSize: [30, 30]\r
    });\r
\r
    const marker = L.marker(item, { icon });\r
\r
    // 添加\r
    markerLayerGroup.value.addLayers(marker);\r
  });\r
\r
  // 为每个 marker 绑定 popup\r
  markerLayerGroup.value.bindPopup('<b>Hello world!</b><br />marker');\r
\r
  // 绑定 marker 点击事件\r
  markerLayerGroup.value.on('click', (e) => {\r
    console.log('marker 触发点击事件', e);\r
  });\r
\r
  // 绑定聚合点点击事件\r
  markerLayerGroup.value.on('clusterclick', (e) => {\r
    console.log('点击聚合点触发点击事件', e);\r
  });\r
\r
  // 将图层组加载到地图\r
  markerLayerGroup.value.addTo(map);\r
\r
\r
  return map;\r
};\r
\r
\r
const removeMap = () => {\r
  if (mapObj.value) {\r
    mapObj.value.remove();\r
  }\r
};\r
\r
// 在 onMounted 中初始化地图\r
onMounted(() => {\r
  mapObj.value = initMap();\r
});\r
// 在组件卸载时删除地图\r
onUnmounted(() => {\r
  removeMap();\r
});\r
<\/script>\r
\r
<template>\r
  <div ref="mapRef" class="map"></div>\r
</template>\r
\r
<style scoped>\r
.map {\r
  height: 100%;\r
  z-index: 0;\r
}\r
</style>`,hb=`<script setup>\r
import { onMounted, onUnmounted, ref } from 'vue';\r
import L from 'leaflet';\r
\r
import '../../assets/plugs/Leaflet.ChinaGaoDeTileLayer'\r
import 'leaflet-trackplayer';\r
import { list } from './trajectoryData.js';\r
// https://github.com/weijun-lab/Leaflet.TrackPlayer/blob/master/README.zh-CN.md\r
\r
\r
const mapRef = ref();\r
const mapObj = ref();\r
\r
\r
const track = ref(null);\r
\r
function start() {\r
  track.value.start();\r
}\r
\r
function stop() {\r
  track.value.pause();\r
}\r
\r
const initMap = () => {\r
\r
  let point1=[34.27519341726532, 108.911884710754]\r
  var map = L.map(mapRef.value, {\r
      layers:[L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=6&ltype=0&scl=0&size=0")],\r
      center: point1,\r
      zoom: 16,\r
      zoomControl: false\r
  });\r
  L.marker(point1).addTo(map);\r
\r
\r
   // 地图设置到合适的缩放级别\r
  map.setZoom(16, { animate: false });\r
\r
  // 定义沿着轨迹移动的marker\r
  const markerIcon = L.icon({\r
    iconSize: [27, 54],\r
    iconUrl: new URL('/img/car.png', import.meta.url).href,\r
    iconAnchor: [13.5, 27]\r
  });\r
\r
  // 创建播放器对象并添加至地图\r
  track.value = new L.TrackPlayer(list, { markerIcon }).addTo(map);\r
\r
  start();\r
\r
  return map;\r
};\r
\r
\r
const removeMap = () => {\r
  if (mapObj.value) {\r
    mapObj.value.remove();\r
  }\r
};\r
\r
// 在 onMounted 中初始化地图\r
onMounted(() => {\r
  mapObj.value = initMap();\r
});\r
// 在组件卸载时删除地图\r
onUnmounted(() => {\r
  stop()\r
  removeMap();\r
});\r
<\/script>\r
\r
<template>\r
  <div style="position: relative;height: 100%;width: 100%;">\r
    <div ref="mapRef" class="map"></div>\r
     <div style="position: absolute;right: 20px;top: 20px;">\r
      <button @click="start">开始</button>\r
      <button @click="stop">暂停</button>\r
    </div>\r
  </div>\r
</template>\r
\r
<style scoped>\r
.map {\r
  height: 100%;\r
  z-index: 0;\r
}\r
</style>`,fb=`<template>\r
  <div ref="mapContainer" class="map-container" />\r
</template>\r
\r
<script setup>\r
import { onMounted, onUnmounted, ref } from "vue";\r
import * as L from "leaflet";\r
import "leaflet/dist/leaflet.css";\r
import "../../assets/plugs/Leaflet.ChinaGaoDeTileLayer";\r
import "../../assets/plugs/leaflet-velocity";\r
import data from "../../assets/data/wind-global.json";\r
// import WindLayer from "leaflet-wind";\r
// const { WindLayer } = await import('leaflet-wind');\r
\r
\r
const mapContainer = ref(null);\r
let map = null;\r
\r
const addLayer=async ()=>{\r
    // var velocityLayer = L.velocityLayer({\r
    //     displayValues: true,\r
    //     displayOptions: {\r
    //         // 标签前缀\r
    //         velocityType: "Global Wind",\r
    //         // Leaflet 控件位置\r
    //         position: "bottomleft",\r
    //         // 光标处无数据时的提示\r
    //         emptyString: "No velocity data",\r
    //         // 详见下方说明\r
    //         angleConvention: "bearingCW",\r
    //         // 在度数旁显示基本方向\r
    //         showCardinal: false,\r
    //         // 可选值：['ms', 'k/h', 'mph', 'kt']\r
    //         speedUnit: "ms",\r
    //         // 方向标签前缀\r
    //         directionString: "Direction",\r
    //         // 速度标签前缀\r
    //         speedString: "Speed",\r
    //     },\r
    //     data: data, // 示例数据参考demo/*.json或wind-js-server服务\r
    //     // 可选参数\r
    //     minVelocity: 0, // 用于对齐颜色刻度\r
    //     maxVelocity: 10, // used to align color scale\r
    //     velocityScale: 0.005, // 粒子动画速度系数，默认0.005\r
    //     colorScale: [], // 自定义十六进制/ rgb 颜色数组\r
    //     onAdd: null, // 回调函数\r
    //     onRemove: null, // callback function\r
    //     opacity: 0.97, // 图层不透明度，默认0.97\r
\r
    //     // 可选图层容器（不存在时自动创建）\r
    //     // 仅Leaflet v1+支持（旧版本回退到overlayPane）\r
    //     paneName: "overlayPane",\r
    // });\r
    // var velocityLayer = L.velocityLayer({\r
    //     displayValues: true,\r
    //     displayOptions: {\r
    //         velocityType: "Global Wind",\r
    //         position: "bottomleft",\r
    //         emptyString: "No wind data"\r
    //     },\r
    //     data: data,\r
    //     maxVelocity: 15\r
    // });\r
    // map.addLayer(velocityLayer)\r
    const { WindLayer } = await import('leaflet-wind');\r
    fetch('https://sakitam.oss-cn-beijing.aliyuncs.com/codepen/wind-layer/json/wind.json')\r
      .then(res => res.json())\r
      .then(res => {\r
        const velocityScale = [0.1, 0.2, 0.3, 0.4, 0.5];\r
\r
        const windLayer = new WindLayer('wind', res, {\r
          windOptions: {\r
            // colorScale: (m) => {\r
            //   // console.log(m);\r
            //   return '#fff';\r
            // },\r
            colorScale: [\r
              "rgb(36,104, 180)",\r
              "rgb(60,157, 194)",\r
              "rgb(128,205,193 )",\r
              "rgb(151,218,168 )",\r
              "rgb(198,231,181)",\r
              "rgb(238,247,217)",\r
              "rgb(255,238,159)",\r
              "rgb(252,217,125)",\r
              "rgb(255,182,100)",\r
              "rgb(252,150,75)",\r
              "rgb(250,112,52)",\r
              "rgb(245,64,32)",\r
              "rgb(237,45,28)",\r
              "rgb(220,24,32)",\r
              "rgb(180,0,35)"\r
            ],\r
            // velocityScale: 1 / 20,\r
            // paths: 5000,\r
            frameRate: 16,\r
            maxAge: 60,\r
            globalAlpha: 0.9,\r
            velocityScale: () => {\r
              return velocityScale[map.getZoom() - 5] * 0.1 || 0.1;\r
            },\r
            // paths: 10000,\r
            paths: 10000,\r
          },\r
        });\r
\r
        console.log(map, windLayer);\r
\r
        map.addLayer(windLayer);\r
      });\r
}\r
\r
onMounted(() => {\r
  // 初始化Leaflet地图\r
  map = L.map(mapContainer.value, {\r
    layers:[L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=6&ltype=0&scl=0&size=0")],\r
    center: [37.550339, 104.114129], // 武汉坐标\r
    zoom: 4,\r
  });\r
  addLayer()\r
});\r
\r
onUnmounted(() => {\r
  // 清理资源\r
  if (map) map.remove();\r
});\r
<\/script>\r
\r
<style scoped>\r
.map-container {\r
  width: 100%;\r
  height: 100%;\r
}\r
\r
.leaflet-control-velocity {\r
  background-color: rgba(255, 255, 255, 0.7);\r
  padding: 0 5px;\r
  margin: 0 !important;\r
  color: #333;\r
  font: 11px/1.5 "Helvetica Neue", Arial, Helvetica, sans-serif;\r
}\r
\r
.velocity-overlay {\r
  position: absolute;\r
  z-index: 1;\r
}\r
</style>`,ub=`<template>\r
  <div ref="mapContainer" class="map-container" />\r
</template>\r
\r
<script setup>\r
import { onMounted, onUnmounted, ref } from "vue";\r
import * as L from "leaflet";\r
import "leaflet/dist/leaflet.css";\r
import "../../assets/plugs/Leaflet.ChinaGaoDeTileLayer";\r
import "../../assets/plugs/leaflet-velocity";\r
import data from "../../assets/data/wind-global.json";\r
\r
\r
\r
const mapContainer = ref(null);\r
let map = null;\r
\r
const addLayer=()=>{\r
    // var velocityLayer = L.velocityLayer({\r
    //     displayValues: true,\r
    //     displayOptions: {\r
    //         // 标签前缀\r
    //         velocityType: "Global Wind",\r
    //         // Leaflet 控件位置\r
    //         position: "bottomleft",\r
    //         // 光标处无数据时的提示\r
    //         emptyString: "No velocity data",\r
    //         // 详见下方说明\r
    //         angleConvention: "bearingCW",\r
    //         // 在度数旁显示基本方向\r
    //         showCardinal: false,\r
    //         // 可选值：['ms', 'k/h', 'mph', 'kt']\r
    //         speedUnit: "ms",\r
    //         // 方向标签前缀\r
    //         directionString: "Direction",\r
    //         // 速度标签前缀\r
    //         speedString: "Speed",\r
    //     },\r
    //     data: data, // 示例数据参考demo/*.json或wind-js-server服务\r
    //     // 可选参数\r
    //     minVelocity: 0, // 用于对齐颜色刻度\r
    //     maxVelocity: 10, // used to align color scale\r
    //     velocityScale: 0.005, // 粒子动画速度系数，默认0.005\r
    //     colorScale: [], // 自定义十六进制/ rgb 颜色数组\r
    //     onAdd: null, // 回调函数\r
    //     onRemove: null, // callback function\r
    //     opacity: 0.97, // 图层不透明度，默认0.97\r
\r
    //     // 可选图层容器（不存在时自动创建）\r
    //     // 仅Leaflet v1+支持（旧版本回退到overlayPane）\r
    //     paneName: "overlayPane",\r
    // });\r
    var velocityLayer = L.velocityLayer({\r
        displayValues: true,\r
        displayOptions: {\r
            velocityType: "Global Wind",\r
            position: "bottomleft",\r
            emptyString: "No wind data"\r
        },\r
        data: data,\r
        maxVelocity: 15\r
    });\r
    map.addLayer(velocityLayer)\r
}\r
\r
onMounted(() => {\r
  // 初始化Leaflet地图\r
  map = L.map(mapContainer.value, {\r
    layers:[L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=6&ltype=0&scl=0&size=0")],\r
    center: [37.550339, 104.114129], // 武汉坐标\r
    zoom: 4,\r
  });\r
  addLayer()\r
});\r
\r
onUnmounted(() => {\r
  // 清理资源\r
  if (map) map.remove();\r
});\r
<\/script>\r
\r
<style scoped>\r
.map-container {\r
  width: 100%;\r
  height: 100%;\r
}\r
\r
.leaflet-control-velocity {\r
  background-color: rgba(255, 255, 255, 0.7);\r
  padding: 0 5px;\r
  margin: 0 !important;\r
  color: #333;\r
  font: 11px/1.5 "Helvetica Neue", Arial, Helvetica, sans-serif;\r
}\r
\r
.velocity-overlay {\r
  position: absolute;\r
  z-index: 1;\r
}\r
</style>`,db=`<script setup>\r
import { onMounted, onUnmounted, ref } from 'vue';\r
import L from 'leaflet';\r
\r
import '../../assets/plugs/Leaflet.ChinaGaoDeTileLayer'\r
\r
\r
const mapRef = ref();\r
const mapObj = ref();\r
\r
const initMap = () => {\r
\r
  let point1=[37.774003828634015,112.54890063563411 ]\r
  var map = L.map(mapRef.value, {\r
      layers:[L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=6&ltype=0&scl=0&size=0")],\r
      center: point1,\r
      zoom: 16,\r
      zoomControl: false\r
  });\r
  L.marker(point1).addTo(map);\r
\r
  return map;\r
};\r
\r
\r
const removeMap = () => {\r
  if (mapObj.value) {\r
    mapObj.value.remove();\r
  }\r
};\r
\r
// 在 onMounted 中初始化地图\r
onMounted(() => {\r
  mapObj.value = initMap();\r
});\r
// 在组件卸载时删除地图\r
onUnmounted(() => {\r
  removeMap();\r
});\r
<\/script>\r
\r
<template>\r
  <div ref="mapRef" class="map"></div>\r
</template>\r
\r
<style scoped>\r
.map {\r
  height: 100%;\r
  z-index: 0;\r
}\r
</style>`,pb=`<script setup>\r
import { onMounted, onUnmounted, ref } from 'vue';\r
import L from 'leaflet';\r
\r
import 'leaflet-webgl-heatmap';\r
import 'leaflet-webgl-heatmap/src/webgl-heatmap/webgl-heatmap';\r
\r
import '../../assets/plugs/Leaflet.ChinaGaoDeTileLayer'\r
\r
\r
const mapRef = ref();\r
const mapObj = ref();\r
\r
const initMap = () => {\r
\r
  let point1=[32.0237855, 118.8075675]\r
  var map = L.map(mapRef.value, {\r
      layers:[L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=6&ltype=0&scl=0&size=0")],\r
      center: point1,\r
      zoom: 16,\r
      zoomControl: false\r
  });\r
  L.marker(point1).addTo(map);\r
\r
\r
  const heatmapLayer = ref();\r
  \r
\r
   if (heatmapLayer.value) {\r
      mapObj.value.removeLayer(heatmapLayer.value);\r
      heatmapLayer.value = null;\r
    }\r
\r
    const heatmap = new L.webGLHeatmap({\r
       size: 1000,\r
      units: 'm', // size 单位 m、km\r
      opacity: 1, // 透明度 默认1\r
      gradientTexture: "", // 图片网址或图片\r
      alphaRange: 1 // 热力图透明度 0-1， 默认1\r
    });\r
    const points = [\r
      [32.020274, 118.803319, 2],\r
      [32.020274, 118.803319, 1],\r
      [32.015762, 118.800572],\r
      [32.015762, 118.800572],\r
      [32.015762, 118.800572],\r
      [32.013869, 118.803834],\r
      [32.013869, 118.803834],\r
      [32.013869, 118.803834]\r
    ];\r
\r
    // 设置数据\r
    heatmap.setData(points);\r
\r
    // 将图层加载到地图\r
   map.addLayer(heatmap);\r
\r
    // 强制更改所有元素的强度\r
    // heatmap.multiply(2)\r
\r
  return map;\r
};\r
\r
\r
const removeMap = () => {\r
  if (mapObj.value) {\r
    mapObj.value.remove();\r
  }\r
};\r
\r
// 在 onMounted 中初始化地图\r
onMounted(() => {\r
  mapObj.value = initMap();\r
});\r
// 在组件卸载时删除地图\r
onUnmounted(() => {\r
  removeMap();\r
});\r
<\/script>\r
\r
<template>\r
  <div ref="mapRef" class="map"></div>\r
</template>\r
\r
<style scoped>\r
.map {\r
  height: 100%;\r
  z-index: 0;\r
}\r
</style>`,Ob=`<template>\r
  <div ref="mapContainer" class="map-container" />\r
</template>\r
\r
<script setup>\r
import { onMounted, onUnmounted, ref } from "vue";\r
import * as L from "leaflet";\r
import "../../assets/plugs/Leaflet.Echarts.js"; // 引入自定义覆盖层\r
import "leaflet/dist/leaflet.css";\r
import "../../assets/plugs/Leaflet.ChinaGaoDeTileLayer";\r
\r
const mapContainer = ref(null);\r
let map = null;\r
let echartsOverlay = null;\r
\r
onMounted(() => {\r
  // 初始化Leaflet地图\r
  map = L.map(mapContainer.value, {\r
    layers: [\r
      L.tileLayer.gaoDeTileLayer("lang=zh_cn&style=7&ltype=0&scl=0&size=0"),\r
    ],\r
    center: [37.550339, 104.114129], // 武汉坐标\r
    zoom: 4,\r
  });\r
\r
  \r
  var geoCoordMap = {\r
      '上海': [121.4648, 31.2891],\r
      '东莞': [113.8953, 22.901],\r
      '东营': [118.7073, 37.5513],\r
      '中山': [113.4229, 22.478],\r
      '临汾': [111.4783, 36.1615],\r
      '临沂': [118.3118, 35.2936],\r
      '丹东': [124.541, 40.4242],\r
      '丽水': [119.5642, 28.1854],\r
      '乌鲁木齐': [87.9236, 43.5883],\r
      '佛山': [112.8955, 23.1097],\r
      '保定': [115.0488, 39.0948],\r
      '兰州': [103.5901, 36.3043],\r
      '包头': [110.3467, 41.4899],\r
      '北京': [116.4551, 40.2539],\r
      '北海': [109.314, 21.6211],\r
      '南京': [118.8062, 31.9208],\r
      '南宁': [108.479, 23.1152],\r
      '南昌': [116.0046, 28.6633],\r
      '南通': [121.1023, 32.1625],\r
      '厦门': [118.1689, 24.6478],\r
      '台州': [121.1353, 28.6688],\r
      '合肥': [117.29, 32.0581],\r
      '呼和浩特': [111.4124, 40.4901],\r
      '咸阳': [108.4131, 34.8706],\r
      '哈尔滨': [127.9688, 45.368],\r
      '唐山': [118.4766, 39.6826],\r
      '嘉兴': [120.9155, 30.6354],\r
      '大同': [113.7854, 39.8035],\r
      '大连': [122.2229, 39.4409],\r
      '天津': [117.4219, 39.4189],\r
      '太原': [112.3352, 37.9413],\r
      '威海': [121.9482, 37.1393],\r
      '宁波': [121.5967, 29.6466],\r
      '宝鸡': [107.1826, 34.3433],\r
      '宿迁': [118.5535, 33.7775],\r
      '常州': [119.4543, 31.5582],\r
      '广州': [113.5107, 23.2196],\r
      '廊坊': [116.521, 39.0509],\r
      '延安': [109.1052, 36.4252],\r
      '张家口': [115.1477, 40.8527],\r
      '徐州': [117.5208, 34.3268],\r
      '德州': [116.6858, 37.2107],\r
      '惠州': [114.6204, 23.1647],\r
      '成都': [103.9526, 30.7617],\r
      '扬州': [119.4653, 32.8162],\r
      '承德': [117.5757, 41.4075],\r
      '拉萨': [91.1865, 30.1465],\r
      '无锡': [120.3442, 31.5527],\r
      '日照': [119.2786, 35.5023],\r
      '昆明': [102.9199, 25.4663],\r
      '杭州': [119.5313, 29.8773],\r
      '枣庄': [117.323, 34.8926],\r
      '柳州': [109.3799, 24.9774],\r
      '株洲': [113.5327, 27.0319],\r
      '武汉': [114.3896, 30.6628],\r
      '汕头': [117.1692, 23.3405],\r
      '江门': [112.6318, 22.1484],\r
      '沈阳': [123.1238, 42.1216],\r
      '沧州': [116.8286, 38.2104],\r
      '河源': [114.917, 23.9722],\r
      '泉州': [118.3228, 25.1147],\r
      '泰安': [117.0264, 36.0516],\r
      '泰州': [120.0586, 32.5525],\r
      '济南': [117.1582, 36.8701],\r
      '济宁': [116.8286, 35.3375],\r
      '海口': [110.3893, 19.8516],\r
      '淄博': [118.0371, 36.6064],\r
      '淮安': [118.927, 33.4039],\r
      '深圳': [114.5435, 22.5439],\r
      '清远': [112.9175, 24.3292],\r
      '温州': [120.498, 27.8119],\r
      '渭南': [109.7864, 35.0299],\r
      '湖州': [119.8608, 30.7782],\r
      '湘潭': [112.5439, 27.7075],\r
      '滨州': [117.8174, 37.4963],\r
      '潍坊': [119.0918, 36.524],\r
      '烟台': [120.7397, 37.5128],\r
      '玉溪': [101.9312, 23.8898],\r
      '珠海': [113.7305, 22.1155],\r
      '盐城': [120.2234, 33.5577],\r
      '盘锦': [121.9482, 41.0449],\r
      '石家庄': [114.4995, 38.1006],\r
      '福州': [119.4543, 25.9222],\r
      '秦皇岛': [119.2126, 40.0232],\r
      '绍兴': [120.564, 29.7565],\r
      '聊城': [115.9167, 36.4032],\r
      '肇庆': [112.1265, 23.5822],\r
      '舟山': [122.2559, 30.2234],\r
      '苏州': [120.6519, 31.3989],\r
      '莱芜': [117.6526, 36.2714],\r
      '菏泽': [115.6201, 35.2057],\r
      '营口': [122.4316, 40.4297],\r
      '葫芦岛': [120.1575, 40.578],\r
      '衡水': [115.8838, 37.7161],\r
      '衢州': [118.6853, 28.8666],\r
      '西宁': [101.4038, 36.8207],\r
      '西安': [109.1162, 34.2004],\r
      '贵阳': [106.6992, 26.7682],\r
      '连云港': [119.1248, 34.552],\r
      '邢台': [114.8071, 37.2821],\r
      '邯郸': [114.4775, 36.535],\r
      '郑州': [113.4668, 34.6234],\r
      '鄂尔多斯': [108.9734, 39.2487],\r
      '重庆': [107.7539, 30.1904],\r
      '金华': [120.0037, 29.1028],\r
      '铜川': [109.0393, 35.1947],\r
      '银川': [106.3586, 38.1775],\r
      '镇江': [119.4763, 31.9702],\r
      '长春': [125.8154, 44.2584],\r
      '长沙': [113.0823, 28.2568],\r
      '长治': [112.8625, 36.4746],\r
      '阳泉': [113.4778, 38.0951],\r
      '青岛': [120.4651, 36.3373],\r
      '韶关': [113.7964, 24.7028]\r
  };\r
\r
  var BJData = [\r
      [{\r
          name: '北京'\r
      }, {\r
          name: '上海',\r
          value: 95\r
      }],\r
      [{\r
          name: '北京'\r
      }, {\r
          name: '广州',\r
          value: 90\r
      }],\r
      [{\r
          name: '北京'\r
      }, {\r
          name: '大连',\r
          value: 80\r
      }],\r
      [{\r
          name: '北京'\r
      }, {\r
          name: '南宁',\r
          value: 70\r
      }],\r
      [{\r
          name: '北京'\r
      }, {\r
          name: '南昌',\r
          value: 60\r
      }],\r
      [{\r
          name: '北京'\r
      }, {\r
          name: '拉萨',\r
          value: 50\r
      }],\r
      [{\r
          name: '北京'\r
      }, {\r
          name: '长春',\r
          value: 40\r
      }],\r
      [{\r
          name: '北京'\r
      }, {\r
          name: '包头',\r
          value: 30\r
      }],\r
      [{\r
          name: '北京'\r
      }, {\r
          name: '重庆',\r
          value: 20\r
      }],\r
      [{\r
          name: '北京'\r
      }, {\r
          name: '常州',\r
          value: 10\r
      }]\r
  ];\r
\r
  var SHData = [\r
      [{\r
          name: '上海'\r
      }, {\r
          name: '包头',\r
          value: 95\r
      }],\r
      [{\r
          name: '上海'\r
      }, {\r
          name: '昆明',\r
          value: 90\r
      }],\r
      [{\r
          name: '上海'\r
      }, {\r
          name: '广州',\r
          value: 80\r
      }],\r
      [{\r
          name: '上海'\r
      }, {\r
          name: '郑州',\r
          value: 70\r
      }],\r
      [{\r
          name: '上海'\r
      }, {\r
          name: '长春',\r
          value: 60\r
      }],\r
      [{\r
          name: '上海'\r
      }, {\r
          name: '重庆',\r
          value: 50\r
      }],\r
      [{\r
          name: '上海'\r
      }, {\r
          name: '长沙',\r
          value: 40\r
      }],\r
      [{\r
          name: '上海'\r
      }, {\r
          name: '北京',\r
          value: 30\r
      }],\r
      [{\r
          name: '上海'\r
      }, {\r
          name: '丹东',\r
          value: 20\r
      }],\r
      [{\r
          name: '上海'\r
      }, {\r
          name: '大连',\r
          value: 10\r
      }]\r
  ];\r
\r
  var GZData = [\r
      [{\r
          name: '广州'\r
      }, {\r
          name: '福州',\r
          value: 95\r
      }],\r
      [{\r
          name: '广州'\r
      }, {\r
          name: '太原',\r
          value: 90\r
      }],\r
      [{\r
          name: '广州'\r
      }, {\r
          name: '长春',\r
          value: 80\r
      }],\r
      [{\r
          name: '广州'\r
      }, {\r
          name: '重庆',\r
          value: 70\r
      }],\r
      [{\r
          name: '广州'\r
      }, {\r
          name: '西安',\r
          value: 60\r
      }],\r
      [{\r
          name: '广州'\r
      }, {\r
          name: '成都',\r
          value: 50\r
      }],\r
      [{\r
          name: '广州'\r
      }, {\r
          name: '常州',\r
          value: 40\r
      }],\r
      [{\r
          name: '广州'\r
      }, {\r
          name: '北京',\r
          value: 30\r
      }],\r
      [{\r
          name: '广州'\r
      }, {\r
          name: '北海',\r
          value: 20\r
      }],\r
      [{\r
          name: '广州'\r
      }, {\r
          name: '海口',\r
          value: 10\r
      }]\r
  ];\r
\r
  var planePath = 'path://M1705.06,1318.313v-89.254l-319.9-221.799l0.073-208.063c0.521-84.662-26.629-121.796-63.961-121.491c-37.332-0.305-64.482,36.829-63.961,121.491l0.073,208.063l-319.9,221.799v89.254l330.343-157.288l12.238,241.308l-134.449,92.931l0.531,42.034l175.125-42.917l175.125,42.917l0.531-42.034l-134.449-92.931l12.238-241.308L1705.06,1318.313z';\r
\r
  var convertData = function(data) {\r
      var res = [];\r
      for (var i = 0; i < data.length; i++) {\r
          var dataItem = data[i];\r
          var fromCoord = geoCoordMap[dataItem[0].name];\r
          var toCoord = geoCoordMap[dataItem[1].name];\r
          if (fromCoord && toCoord) {\r
              res.push({\r
                  fromName: dataItem[0].name,\r
                  toName: dataItem[1].name,\r
                  coords: [fromCoord, toCoord]\r
              });\r
          }\r
      }\r
      return res;\r
  };\r
\r
  var color = ['#a6c84c', '#ffa022', '#46bee9'];\r
  var series = [];\r
  [\r
      ['北京', BJData],\r
      ['上海', SHData],\r
      ['广州', GZData]\r
  ].forEach(function(item, i) {\r
      series.push({\r
          name: item[0] + ' Top10',\r
          type: 'effectScatter',\r
          coordinateSystem: 'geo',\r
          zlevel: 2,\r
          rippleEffect: {\r
              brushType: 'stroke'\r
          },\r
          label: {\r
              normal: {\r
                  show: true,\r
                  position: 'right',\r
                  formatter: '{b}'\r
              }\r
          },\r
          symbolSize: function(val) {\r
              return val[2] / 4;\r
          },\r
          showEffectOn: 'render',\r
          itemStyle: {\r
              normal: {\r
                  color: color[i]\r
              }\r
          },\r
          data: [{\r
              name: item[0],\r
              value: geoCoordMap[item[0]].concat([100])\r
          }]\r
      }, {\r
          name: item[0] + ' Top10',\r
          type: 'lines',\r
          coordinateSystem: 'geo',\r
          zlevel: 1,\r
          effect: {\r
              show: true,\r
              period: 6,\r
              trailLength: 0.7,\r
              color: '#fff',\r
              symbolSize: 3\r
          },\r
          lineStyle: {\r
              normal: {\r
                  color: color[i],\r
                  width: 0,\r
                  curveness: 0.2\r
              }\r
          },\r
          data: convertData(item[1])\r
      }, {\r
          name: item[0] + ' Top10',\r
          type: 'lines',\r
          coordinateSystem: 'geo',\r
          zlevel: 2,\r
          effect: {\r
              show: true,\r
              period: 6,\r
              trailLength: 0,\r
              symbol: planePath,\r
              symbolSize: 15\r
          },\r
          lineStyle: {\r
              normal: {\r
                  color: color[i],\r
                  width: 1,\r
                  opacity: 0.4,\r
                  curveness: 0.2\r
              }\r
          },\r
          data: convertData(item[1])\r
      }, {\r
          name: item[0] + ' Top10',\r
          type: 'effectScatter',\r
          coordinateSystem: 'geo',\r
          zlevel: 2,\r
          rippleEffect: {\r
              brushType: 'stroke'\r
          },\r
          label: {\r
              normal: {\r
                  show: true,\r
                  position: 'right',\r
                  formatter: '{b}'\r
              }\r
          },\r
          symbolSize: function(val) {\r
              return val[2] / 4;\r
          },\r
          showEffectOn: 'render',\r
          itemStyle: {\r
              normal: {\r
                  color: color[i]\r
              }\r
          },\r
          data: item[1].map(function(dataItem) {\r
              return {\r
                  name: dataItem[1].name,\r
                  value: geoCoordMap[dataItem[1].name].concat([dataItem[1].value])\r
              };\r
          })\r
      });\r
  });\r
\r
  let option = {\r
      color: ['gold', 'aqua', 'lime'],\r
      title: {\r
          text: '模拟迁徙+百度地图',\r
          subtext: 'data-visual.cn',\r
          sublink:'http://data-visual.cn',\r
          left: 'center',\r
          textStyle: {\r
              color: '#fff'\r
          }\r
      },\r
      tooltip: {\r
          trigger: 'item'\r
      },\r
      legend: {\r
          orient: 'vertical',\r
          top: 'bottom',\r
          left: 'right',\r
          data: ['北京 Top10', '上海 Top10', '广州 Top10'],\r
          textStyle: {\r
              color: '#fff'\r
          },\r
          selectedMode: 'single'\r
      },\r
      geo: {\r
        label: {\r
          emphasis: {\r
            show: false,\r
          },\r
        },\r
        itemStyle: {\r
          normal: {\r
            areaColor: "#323c48",\r
            borderColor: "#111",\r
          },\r
          emphasis: {\r
            areaColor: "#2a333d",\r
          },\r
        },\r
      },\r
      series: series\r
  };\r
  //将Echarts加到地图上\r
  L.overlayEcharts(option).addTo(map);\r
});\r
\r
onUnmounted(() => {\r
  // 清理资源\r
  if (echartsOverlay) map.removeLayer(echartsOverlay);\r
  if (map) map.remove();\r
});\r
<\/script>\r
\r
<style scoped>\r
.map-container {\r
  width: 100%;\r
  height: 100%;\r
}\r
</style>`;/*!
  * vue-router v4.5.1
  * (c) 2025 Eduardo San Martin Morote
  * @license MIT
  */const Xr=typeof document<"u";function kO(n){return typeof n=="object"||"displayName"in n||"props"in n||"__vccOpts"in n}function mb(n){return n.__esModule||n[Symbol.toStringTag]==="Module"||n.default&&kO(n.default)}const Oe=Object.assign;function Kl(n,e){const t={};for(const r in e){const i=e[r];t[r]=Ht(i)?i.map(n):n(i)}return t}const ji=()=>{},Ht=Array.isArray,PO=/#/g,gb=/&/g,yb=/\//g,vb=/=/g,bb=/\?/g,$O=/\+/g,Sb=/%5B/g,xb=/%5D/g,TO=/%5E/g,Qb=/%60/g,CO=/%7B/g,wb=/%7C/g,_O=/%7D/g,kb=/%20/g;function ph(n){return encodeURI(""+n).replace(wb,"|").replace(Sb,"[").replace(xb,"]")}function Pb(n){return ph(n).replace(CO,"{").replace(_O,"}").replace(TO,"^")}function Na(n){return ph(n).replace($O,"%2B").replace(kb,"+").replace(PO,"%23").replace(gb,"%26").replace(Qb,"`").replace(CO,"{").replace(_O,"}").replace(TO,"^")}function $b(n){return Na(n).replace(vb,"%3D")}function Tb(n){return ph(n).replace(PO,"%23").replace(bb,"%3F")}function Cb(n){return n==null?"":Tb(n).replace(yb,"%2F")}function rs(n){try{return decodeURIComponent(""+n)}catch{}return""+n}const _b=/\/$/,Lb=n=>n.replace(_b,"");function Jl(n,e,t="/"){let r,i={},s="",o="";const l=e.indexOf("#");let a=e.indexOf("?");return l<a&&l>=0&&(a=-1),a>-1&&(r=e.slice(0,a),s=e.slice(a+1,l>-1?l:e.length),i=n(s)),l>-1&&(r=r||e.slice(0,l),o=e.slice(l,e.length)),r=Zb(r??e,t),{fullPath:r+(s&&"?")+s+o,path:r,query:i,hash:rs(o)}}function Rb(n,e){const t=e.query?n(e.query):"";return e.path+(t&&"?")+t+(e.hash||"")}function Zf(n,e){return!e||!n.toLowerCase().startsWith(e.toLowerCase())?n:n.slice(e.length)||"/"}function Mb(n,e,t){const r=e.matched.length-1,i=t.matched.length-1;return r>-1&&r===i&&ri(e.matched[r],t.matched[i])&&LO(e.params,t.params)&&n(e.query)===n(t.query)&&e.hash===t.hash}function ri(n,e){return(n.aliasOf||n)===(e.aliasOf||e)}function LO(n,e){if(Object.keys(n).length!==Object.keys(e).length)return!1;for(const t in n)if(!Ab(n[t],e[t]))return!1;return!0}function Ab(n,e){return Ht(n)?Xf(n,e):Ht(e)?Xf(e,n):n===e}function Xf(n,e){return Ht(e)?n.length===e.length&&n.every((t,r)=>t===e[r]):n.length===1&&n[0]===e}function Zb(n,e){if(n.startsWith("/"))return n;if(!n)return e;const t=e.split("/"),r=n.split("/"),i=r[r.length-1];(i===".."||i===".")&&r.push("");let s=t.length-1,o,l;for(o=0;o<r.length;o++)if(l=r[o],l!==".")if(l==="..")s>1&&s--;else break;return t.slice(0,s).join("/")+"/"+r.slice(o).join("/")}const In={path:"/",name:void 0,params:{},query:{},hash:"",fullPath:"/",matched:[],meta:{},redirectedFrom:void 0};var is;(function(n){n.pop="pop",n.push="push"})(is||(is={}));var Yi;(function(n){n.back="back",n.forward="forward",n.unknown=""})(Yi||(Yi={}));function Xb(n){if(!n)if(Xr){const e=document.querySelector("base");n=e&&e.getAttribute("href")||"/",n=n.replace(/^\w+:\/\/[^\/]+/,"")}else n="/";return n[0]!=="/"&&n[0]!=="#"&&(n="/"+n),Lb(n)}const Eb=/^[^#]+#/;function Db(n,e){return n.replace(Eb,"#")+e}function qb(n,e){const t=document.documentElement.getBoundingClientRect(),r=n.getBoundingClientRect();return{behavior:e.behavior,left:r.left-t.left-(e.left||0),top:r.top-t.top-(e.top||0)}}const vl=()=>({left:window.scrollX,top:window.scrollY});function Vb(n){let e;if("el"in n){const t=n.el,r=typeof t=="string"&&t.startsWith("#"),i=typeof t=="string"?r?document.getElementById(t.slice(1)):document.querySelector(t):t;if(!i)return;e=qb(i,n)}else e=n;"scrollBehavior"in document.documentElement.style?window.scrollTo(e):window.scrollTo(e.left!=null?e.left:window.scrollX,e.top!=null?e.top:window.scrollY)}function Ef(n,e){return(history.state?history.state.position-e:-1)+n}const Ua=new Map;function zb(n,e){Ua.set(n,e)}function jb(n){const e=Ua.get(n);return Ua.delete(n),e}let Yb=()=>location.protocol+"//"+location.host;function RO(n,e){const{pathname:t,search:r,hash:i}=e,s=n.indexOf("#");if(s>-1){let l=i.includes(n.slice(s))?n.slice(s).length:1,a=i.slice(l);return a[0]!=="/"&&(a="/"+a),Zf(a,"")}return Zf(t,n)+r+i}function Wb(n,e,t,r){let i=[],s=[],o=null;const l=({state:u})=>{const d=RO(n,location),p=t.value,O=e.value;let m=0;if(u){if(t.value=d,e.value=u,o&&o===p){o=null;return}m=O?u.position-O.position:0}else r(d);i.forEach(y=>{y(t.value,p,{delta:m,type:is.pop,direction:m?m>0?Yi.forward:Yi.back:Yi.unknown})})};function a(){o=t.value}function h(u){i.push(u);const d=()=>{const p=i.indexOf(u);p>-1&&i.splice(p,1)};return s.push(d),d}function c(){const{history:u}=window;u.state&&u.replaceState(Oe({},u.state,{scroll:vl()}),"")}function f(){for(const u of s)u();s=[],window.removeEventListener("popstate",l),window.removeEventListener("beforeunload",c)}return window.addEventListener("popstate",l),window.addEventListener("beforeunload",c,{passive:!0}),{pauseListeners:a,listen:h,destroy:f}}function Df(n,e,t,r=!1,i=!1){return{back:n,current:e,forward:t,replaced:r,position:window.history.length,scroll:i?vl():null}}function Bb(n){const{history:e,location:t}=window,r={value:RO(n,t)},i={value:e.state};i.value||s(r.value,{back:null,current:r.value,forward:null,position:e.length-1,replaced:!0,scroll:null},!0);function s(a,h,c){const f=n.indexOf("#"),u=f>-1?(t.host&&document.querySelector("base")?n:n.slice(f))+a:Yb()+n+a;try{e[c?"replaceState":"pushState"](h,"",u),i.value=h}catch(d){console.error(d),t[c?"replace":"assign"](u)}}function o(a,h){const c=Oe({},e.state,Df(i.value.back,a,i.value.forward,!0),h,{position:i.value.position});s(a,c,!0),r.value=a}function l(a,h){const c=Oe({},i.value,e.state,{forward:a,scroll:vl()});s(c.current,c,!0);const f=Oe({},Df(r.value,a,null),{position:c.position+1},h);s(a,f,!1),r.value=a}return{location:r,state:i,push:l,replace:o}}function Ib(n){n=Xb(n);const e=Bb(n),t=Wb(n,e.state,e.location,e.replace);function r(s,o=!0){o||t.pauseListeners(),history.go(s)}const i=Oe({location:"",base:n,go:r,createHref:Db.bind(null,n)},e,t);return Object.defineProperty(i,"location",{enumerable:!0,get:()=>e.location.value}),Object.defineProperty(i,"state",{enumerable:!0,get:()=>e.state.value}),i}function Nb(n){return typeof n=="string"||n&&typeof n=="object"}function MO(n){return typeof n=="string"||typeof n=="symbol"}const AO=Symbol("");var qf;(function(n){n[n.aborted=4]="aborted",n[n.cancelled=8]="cancelled",n[n.duplicated=16]="duplicated"})(qf||(qf={}));function ii(n,e){return Oe(new Error,{type:n,[AO]:!0},e)}function $n(n,e){return n instanceof Error&&AO in n&&(e==null||!!(n.type&e))}const Vf="[^/]+?",Ub={sensitive:!1,strict:!1,start:!0,end:!0},Gb=/[.+*?^${}()[\]/\\]/g;function Fb(n,e){const t=Oe({},Ub,e),r=[];let i=t.start?"^":"";const s=[];for(const h of n){const c=h.length?[]:[90];t.strict&&!h.length&&(i+="/");for(let f=0;f<h.length;f++){const u=h[f];let d=40+(t.sensitive?.25:0);if(u.type===0)f||(i+="/"),i+=u.value.replace(Gb,"\\$&"),d+=40;else if(u.type===1){const{value:p,repeatable:O,optional:m,regexp:y}=u;s.push({name:p,repeatable:O,optional:m});const S=y||Vf;if(S!==Vf){d+=10;try{new RegExp(`(${S})`)}catch(w){throw new Error(`Invalid custom RegExp for param "${p}" (${S}): `+w.message)}}let Q=O?`((?:${S})(?:/(?:${S}))*)`:`(${S})`;f||(Q=m&&h.length<2?`(?:/${Q})`:"/"+Q),m&&(Q+="?"),i+=Q,d+=20,m&&(d+=-8),O&&(d+=-20),S===".*"&&(d+=-50)}c.push(d)}r.push(c)}if(t.strict&&t.end){const h=r.length-1;r[h][r[h].length-1]+=.7000000000000001}t.strict||(i+="/?"),t.end?i+="$":t.strict&&!i.endsWith("/")&&(i+="(?:/|$)");const o=new RegExp(i,t.sensitive?"":"i");function l(h){const c=h.match(o),f={};if(!c)return null;for(let u=1;u<c.length;u++){const d=c[u]||"",p=s[u-1];f[p.name]=d&&p.repeatable?d.split("/"):d}return f}function a(h){let c="",f=!1;for(const u of n){(!f||!c.endsWith("/"))&&(c+="/"),f=!1;for(const d of u)if(d.type===0)c+=d.value;else if(d.type===1){const{value:p,repeatable:O,optional:m}=d,y=p in h?h[p]:"";if(Ht(y)&&!O)throw new Error(`Provided param "${p}" is an array but it is not repeatable (* or + modifiers)`);const S=Ht(y)?y.join("/"):y;if(!S)if(m)u.length<2&&(c.endsWith("/")?c=c.slice(0,-1):f=!0);else throw new Error(`Missing required param "${p}"`);c+=S}}return c||"/"}return{re:o,score:r,keys:s,parse:l,stringify:a}}function Hb(n,e){let t=0;for(;t<n.length&&t<e.length;){const r=e[t]-n[t];if(r)return r;t++}return n.length<e.length?n.length===1&&n[0]===80?-1:1:n.length>e.length?e.length===1&&e[0]===80?1:-1:0}function ZO(n,e){let t=0;const r=n.score,i=e.score;for(;t<r.length&&t<i.length;){const s=Hb(r[t],i[t]);if(s)return s;t++}if(Math.abs(i.length-r.length)===1){if(zf(r))return 1;if(zf(i))return-1}return i.length-r.length}function zf(n){const e=n[n.length-1];return n.length>0&&e[e.length-1]<0}const Kb={type:0,value:""},Jb=/[a-zA-Z0-9_]/;function eS(n){if(!n)return[[]];if(n==="/")return[[Kb]];if(!n.startsWith("/"))throw new Error(`Invalid path "${n}"`);function e(d){throw new Error(`ERR (${t})/"${h}": ${d}`)}let t=0,r=t;const i=[];let s;function o(){s&&i.push(s),s=[]}let l=0,a,h="",c="";function f(){h&&(t===0?s.push({type:0,value:h}):t===1||t===2||t===3?(s.length>1&&(a==="*"||a==="+")&&e(`A repeatable param (${h}) must be alone in its segment. eg: '/:ids+.`),s.push({type:1,value:h,regexp:c,repeatable:a==="*"||a==="+",optional:a==="*"||a==="?"})):e("Invalid state to consume buffer"),h="")}function u(){h+=a}for(;l<n.length;){if(a=n[l++],a==="\\"&&t!==2){r=t,t=4;continue}switch(t){case 0:a==="/"?(h&&f(),o()):a===":"?(f(),t=1):u();break;case 4:u(),t=r;break;case 1:a==="("?t=2:Jb.test(a)?u():(f(),t=0,a!=="*"&&a!=="?"&&a!=="+"&&l--);break;case 2:a===")"?c[c.length-1]=="\\"?c=c.slice(0,-1)+a:t=3:c+=a;break;case 3:f(),t=0,a!=="*"&&a!=="?"&&a!=="+"&&l--,c="";break;default:e("Unknown state");break}}return t===2&&e(`Unfinished custom RegExp for param "${h}"`),f(),o(),i}function tS(n,e,t){const r=Fb(eS(n.path),t),i=Oe(r,{record:n,parent:e,children:[],alias:[]});return e&&!i.record.aliasOf==!e.record.aliasOf&&e.children.push(i),i}function nS(n,e){const t=[],r=new Map;e=Bf({strict:!1,end:!0,sensitive:!1},e);function i(f){return r.get(f)}function s(f,u,d){const p=!d,O=Yf(f);O.aliasOf=d&&d.record;const m=Bf(e,f),y=[O];if("alias"in f){const w=typeof f.alias=="string"?[f.alias]:f.alias;for(const k of w)y.push(Yf(Oe({},O,{components:d?d.record.components:O.components,path:k,aliasOf:d?d.record:O})))}let S,Q;for(const w of y){const{path:k}=w;if(u&&k[0]!=="/"){const R=u.record.path,L=R[R.length-1]==="/"?"":"/";w.path=u.record.path+(k&&L+k)}if(S=tS(w,u,m),d?d.alias.push(S):(Q=Q||S,Q!==S&&Q.alias.push(S),p&&f.name&&!Wf(S)&&o(f.name)),XO(S)&&a(S),O.children){const R=O.children;for(let L=0;L<R.length;L++)s(R[L],S,d&&d.children[L])}d=d||S}return Q?()=>{o(Q)}:ji}function o(f){if(MO(f)){const u=r.get(f);u&&(r.delete(f),t.splice(t.indexOf(u),1),u.children.forEach(o),u.alias.forEach(o))}else{const u=t.indexOf(f);u>-1&&(t.splice(u,1),f.record.name&&r.delete(f.record.name),f.children.forEach(o),f.alias.forEach(o))}}function l(){return t}function a(f){const u=sS(f,t);t.splice(u,0,f),f.record.name&&!Wf(f)&&r.set(f.record.name,f)}function h(f,u){let d,p={},O,m;if("name"in f&&f.name){if(d=r.get(f.name),!d)throw ii(1,{location:f});m=d.record.name,p=Oe(jf(u.params,d.keys.filter(Q=>!Q.optional).concat(d.parent?d.parent.keys.filter(Q=>Q.optional):[]).map(Q=>Q.name)),f.params&&jf(f.params,d.keys.map(Q=>Q.name))),O=d.stringify(p)}else if(f.path!=null)O=f.path,d=t.find(Q=>Q.re.test(O)),d&&(p=d.parse(O),m=d.record.name);else{if(d=u.name?r.get(u.name):t.find(Q=>Q.re.test(u.path)),!d)throw ii(1,{location:f,currentLocation:u});m=d.record.name,p=Oe({},u.params,f.params),O=d.stringify(p)}const y=[];let S=d;for(;S;)y.unshift(S.record),S=S.parent;return{name:m,path:O,params:p,matched:y,meta:iS(y)}}n.forEach(f=>s(f));function c(){t.length=0,r.clear()}return{addRoute:s,resolve:h,removeRoute:o,clearRoutes:c,getRoutes:l,getRecordMatcher:i}}function jf(n,e){const t={};for(const r of e)r in n&&(t[r]=n[r]);return t}function Yf(n){const e={path:n.path,redirect:n.redirect,name:n.name,meta:n.meta||{},aliasOf:n.aliasOf,beforeEnter:n.beforeEnter,props:rS(n),children:n.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:"components"in n?n.components||null:n.component&&{default:n.component}};return Object.defineProperty(e,"mods",{value:{}}),e}function rS(n){const e={},t=n.props||!1;if("component"in n)e.default=t;else for(const r in n.components)e[r]=typeof t=="object"?t[r]:t;return e}function Wf(n){for(;n;){if(n.record.aliasOf)return!0;n=n.parent}return!1}function iS(n){return n.reduce((e,t)=>Oe(e,t.meta),{})}function Bf(n,e){const t={};for(const r in n)t[r]=r in e?e[r]:n[r];return t}function sS(n,e){let t=0,r=e.length;for(;t!==r;){const s=t+r>>1;ZO(n,e[s])<0?r=s:t=s+1}const i=oS(n);return i&&(r=e.lastIndexOf(i,r-1)),r}function oS(n){let e=n;for(;e=e.parent;)if(XO(e)&&ZO(n,e)===0)return e}function XO({record:n}){return!!(n.name||n.components&&Object.keys(n.components).length||n.redirect)}function lS(n){const e={};if(n===""||n==="?")return e;const r=(n[0]==="?"?n.slice(1):n).split("&");for(let i=0;i<r.length;++i){const s=r[i].replace($O," "),o=s.indexOf("="),l=rs(o<0?s:s.slice(0,o)),a=o<0?null:rs(s.slice(o+1));if(l in e){let h=e[l];Ht(h)||(h=e[l]=[h]),h.push(a)}else e[l]=a}return e}function If(n){let e="";for(let t in n){const r=n[t];if(t=$b(t),r==null){r!==void 0&&(e+=(e.length?"&":"")+t);continue}(Ht(r)?r.map(s=>s&&Na(s)):[r&&Na(r)]).forEach(s=>{s!==void 0&&(e+=(e.length?"&":"")+t,s!=null&&(e+="="+s))})}return e}function aS(n){const e={};for(const t in n){const r=n[t];r!==void 0&&(e[t]=Ht(r)?r.map(i=>i==null?null:""+i):r==null?r:""+r)}return e}const cS=Symbol(""),Nf=Symbol(""),bl=Symbol(""),Oh=Symbol(""),Ga=Symbol("");function Si(){let n=[];function e(r){return n.push(r),()=>{const i=n.indexOf(r);i>-1&&n.splice(i,1)}}function t(){n=[]}return{add:e,list:()=>n.slice(),reset:t}}function Gn(n,e,t,r,i,s=o=>o()){const o=r&&(r.enterCallbacks[i]=r.enterCallbacks[i]||[]);return()=>new Promise((l,a)=>{const h=u=>{u===!1?a(ii(4,{from:t,to:e})):u instanceof Error?a(u):Nb(u)?a(ii(2,{from:e,to:u})):(o&&r.enterCallbacks[i]===o&&typeof u=="function"&&o.push(u),l())},c=s(()=>n.call(r&&r.instances[i],e,t,h));let f=Promise.resolve(c);n.length<3&&(f=f.then(h)),f.catch(u=>a(u))})}function ea(n,e,t,r,i=s=>s()){const s=[];for(const o of n)for(const l in o.components){let a=o.components[l];if(!(e!=="beforeRouteEnter"&&!o.instances[l]))if(kO(a)){const c=(a.__vccOpts||a)[e];c&&s.push(Gn(c,t,r,o,l,i))}else{let h=a();s.push(()=>h.then(c=>{if(!c)throw new Error(`Couldn't resolve component "${l}" at "${o.path}"`);const f=mb(c)?c.default:c;o.mods[l]=c,o.components[l]=f;const d=(f.__vccOpts||f)[e];return d&&Gn(d,t,r,o,l,i)()}))}}return s}function Uf(n){const e=zt(bl),t=zt(Oh),r=St(()=>{const a=Qr(n.to);return e.resolve(a)}),i=St(()=>{const{matched:a}=r.value,{length:h}=a,c=a[h-1],f=t.matched;if(!c||!f.length)return-1;const u=f.findIndex(ri.bind(null,c));if(u>-1)return u;const d=Gf(a[h-2]);return h>1&&Gf(c)===d&&f[f.length-1].path!==d?f.findIndex(ri.bind(null,a[h-2])):u}),s=St(()=>i.value>-1&&pS(t.params,r.value.params)),o=St(()=>i.value>-1&&i.value===t.matched.length-1&&LO(t.params,r.value.params));function l(a={}){if(dS(a)){const h=e[Qr(n.replace)?"replace":"push"](Qr(n.to)).catch(ji);return n.viewTransition&&typeof document<"u"&&"startViewTransition"in document&&document.startViewTransition(()=>h),h}return Promise.resolve()}return{route:r,href:St(()=>r.value.href),isActive:s,isExactActive:o,navigate:l}}function hS(n){return n.length===1?n[0]:n}const fS=Hp({name:"RouterLink",compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:"page"},viewTransition:Boolean},useLink:Uf,setup(n,{slots:e}){const t=pl(Uf(n)),{options:r}=zt(bl),i=St(()=>({[Ff(n.activeClass,r.linkActiveClass,"router-link-active")]:t.isActive,[Ff(n.exactActiveClass,r.linkExactActiveClass,"router-link-exact-active")]:t.isExactActive}));return()=>{const s=e.default&&hS(e.default(t));return n.custom?s:QO("a",{"aria-current":t.isExactActive?n.ariaCurrentValue:null,href:t.href,onClick:t.navigate,class:i.value},s)}}}),uS=fS;function dS(n){if(!(n.metaKey||n.altKey||n.ctrlKey||n.shiftKey)&&!n.defaultPrevented&&!(n.button!==void 0&&n.button!==0)){if(n.currentTarget&&n.currentTarget.getAttribute){const e=n.currentTarget.getAttribute("target");if(/\b_blank\b/i.test(e))return}return n.preventDefault&&n.preventDefault(),!0}}function pS(n,e){for(const t in e){const r=e[t],i=n[t];if(typeof r=="string"){if(r!==i)return!1}else if(!Ht(i)||i.length!==r.length||r.some((s,o)=>s!==i[o]))return!1}return!0}function Gf(n){return n?n.aliasOf?n.aliasOf.path:n.path:""}const Ff=(n,e,t)=>n??e??t,OS=Hp({name:"RouterView",inheritAttrs:!1,props:{name:{type:String,default:"default"},route:Object},compatConfig:{MODE:3},setup(n,{attrs:e,slots:t}){const r=zt(Ga),i=St(()=>n.route||r.value),s=zt(Nf,0),o=St(()=>{let h=Qr(s);const{matched:c}=i.value;let f;for(;(f=c[h])&&!f.components;)h++;return h}),l=St(()=>i.value.matched[o.value]);lo(Nf,St(()=>o.value+1)),lo(cS,l),lo(Ga,i);const a=_n();return Gr(()=>[a.value,l.value,n.name],([h,c,f],[u,d,p])=>{c&&(c.instances[f]=h,d&&d!==c&&h&&h===u&&(c.leaveGuards.size||(c.leaveGuards=d.leaveGuards),c.updateGuards.size||(c.updateGuards=d.updateGuards))),h&&c&&(!d||!ri(c,d)||!u)&&(c.enterCallbacks[f]||[]).forEach(O=>O(h))},{flush:"post"}),()=>{const h=i.value,c=n.name,f=l.value,u=f&&f.components[c];if(!u)return Hf(t.default,{Component:u,route:h});const d=f.props[c],p=d?d===!0?h.params:typeof d=="function"?d(h):d:null,m=QO(u,Oe({},p,e,{onVnodeUnmounted:y=>{y.component.isUnmounted&&(f.instances[c]=null)},ref:a}));return Hf(t.default,{Component:m,route:h})||m}}});function Hf(n,e){if(!n)return null;const t=n(e);return t.length===1?t[0]:t}const mS=OS;function gS(n){const e=nS(n.routes,n),t=n.parseQuery||lS,r=n.stringifyQuery||If,i=n.history,s=Si(),o=Si(),l=Si(),a=ty(In);let h=In;Xr&&n.scrollBehavior&&"scrollRestoration"in history&&(history.scrollRestoration="manual");const c=Kl.bind(null,$=>""+$),f=Kl.bind(null,Cb),u=Kl.bind(null,rs);function d($,Y){let D,I;return MO($)?(D=e.getRecordMatcher($),I=Y):I=$,e.addRoute(I,D)}function p($){const Y=e.getRecordMatcher($);Y&&e.removeRoute(Y)}function O(){return e.getRoutes().map($=>$.record)}function m($){return!!e.getRecordMatcher($)}function y($,Y){if(Y=Oe({},Y||a.value),typeof $=="string"){const x=Jl(t,$,Y.path),T=e.resolve({path:x.path},Y),_=i.createHref(x.fullPath);return Oe(x,T,{params:u(T.params),hash:rs(x.hash),redirectedFrom:void 0,href:_})}let D;if($.path!=null)D=Oe({},$,{path:Jl(t,$.path,Y.path).path});else{const x=Oe({},$.params);for(const T in x)x[T]==null&&delete x[T];D=Oe({},$,{params:f(x)}),Y.params=f(Y.params)}const I=e.resolve(D,Y),Se=$.hash||"";I.params=c(u(I.params));const g=Rb(r,Oe({},$,{hash:Pb(Se),path:I.path})),v=i.createHref(g);return Oe({fullPath:g,hash:Se,query:r===If?aS($.query):$.query||{}},I,{redirectedFrom:void 0,href:v})}function S($){return typeof $=="string"?Jl(t,$,a.value.path):Oe({},$)}function Q($,Y){if(h!==$)return ii(8,{from:Y,to:$})}function w($){return L($)}function k($){return w(Oe(S($),{replace:!0}))}function R($){const Y=$.matched[$.matched.length-1];if(Y&&Y.redirect){const{redirect:D}=Y;let I=typeof D=="function"?D($):D;return typeof I=="string"&&(I=I.includes("?")||I.includes("#")?I=S(I):{path:I},I.params={}),Oe({query:$.query,hash:$.hash,params:I.path!=null?{}:$.params},I)}}function L($,Y){const D=h=y($),I=a.value,Se=$.state,g=$.force,v=$.replace===!0,x=R(D);if(x)return L(Oe(S(x),{state:typeof x=="object"?Oe({},Se,x.state):Se,force:g,replace:v}),Y||D);const T=D;T.redirectedFrom=Y;let _;return!g&&Mb(r,I,D)&&(_=ii(16,{to:T,from:I}),De(I,I,!0,!1)),(_?Promise.resolve(_):le(T,I)).catch(C=>$n(C)?$n(C,2)?C:Xe(C):ie(C,T,I)).then(C=>{if(C){if($n(C,2))return L(Oe({replace:v},S(C.to),{state:typeof C.to=="object"?Oe({},Se,C.to.state):Se,force:g}),Y||T)}else C=B(T,I,!0,v,Se);return H(T,I,C),C})}function F($,Y){const D=Q($,Y);return D?Promise.reject(D):Promise.resolve()}function ee($){const Y=pt.values().next().value;return Y&&typeof Y.runWithContext=="function"?Y.runWithContext($):$()}function le($,Y){let D;const[I,Se,g]=yS($,Y);D=ea(I.reverse(),"beforeRouteLeave",$,Y);for(const x of I)x.leaveGuards.forEach(T=>{D.push(Gn(T,$,Y))});const v=F.bind(null,$,Y);return D.push(v),Ue(D).then(()=>{D=[];for(const x of s.list())D.push(Gn(x,$,Y));return D.push(v),Ue(D)}).then(()=>{D=ea(Se,"beforeRouteUpdate",$,Y);for(const x of Se)x.updateGuards.forEach(T=>{D.push(Gn(T,$,Y))});return D.push(v),Ue(D)}).then(()=>{D=[];for(const x of g)if(x.beforeEnter)if(Ht(x.beforeEnter))for(const T of x.beforeEnter)D.push(Gn(T,$,Y));else D.push(Gn(x.beforeEnter,$,Y));return D.push(v),Ue(D)}).then(()=>($.matched.forEach(x=>x.enterCallbacks={}),D=ea(g,"beforeRouteEnter",$,Y,ee),D.push(v),Ue(D))).then(()=>{D=[];for(const x of o.list())D.push(Gn(x,$,Y));return D.push(v),Ue(D)}).catch(x=>$n(x,8)?x:Promise.reject(x))}function H($,Y,D){l.list().forEach(I=>ee(()=>I($,Y,D)))}function B($,Y,D,I,Se){const g=Q($,Y);if(g)return g;const v=Y===In,x=Xr?history.state:{};D&&(I||v?i.replace($.fullPath,Oe({scroll:v&&x&&x.scroll},Se)):i.push($.fullPath,Se)),a.value=$,De($,Y,D,v),Xe()}let se;function ae(){se||(se=i.listen(($,Y,D)=>{if(!Nt.listening)return;const I=y($),Se=R(I);if(Se){L(Oe(Se,{replace:!0,force:!0}),I).catch(ji);return}h=I;const g=a.value;Xr&&zb(Ef(g.fullPath,D.delta),vl()),le(I,g).catch(v=>$n(v,12)?v:$n(v,2)?(L(Oe(S(v.to),{force:!0}),I).then(x=>{$n(x,20)&&!D.delta&&D.type===is.pop&&i.go(-1,!1)}).catch(ji),Promise.reject()):(D.delta&&i.go(-D.delta,!1),ie(v,I,g))).then(v=>{v=v||B(I,g,!1),v&&(D.delta&&!$n(v,8)?i.go(-D.delta,!1):D.type===is.pop&&$n(v,20)&&i.go(-1,!1)),H(I,g,v)}).catch(ji)}))}let ue=Si(),ce=Si(),ne;function ie($,Y,D){Xe($);const I=ce.list();return I.length?I.forEach(Se=>Se($,Y,D)):console.error($),Promise.reject($)}function ve(){return ne&&a.value!==In?Promise.resolve():new Promise(($,Y)=>{ue.add([$,Y])})}function Xe($){return ne||(ne=!$,ae(),ue.list().forEach(([Y,D])=>$?D($):Y()),ue.reset()),$}function De($,Y,D,I){const{scrollBehavior:Se}=n;if(!Xr||!Se)return Promise.resolve();const g=!D&&jb(Ef($.fullPath,0))||(I||!D)&&history.state&&history.state.scroll||null;return Ip().then(()=>Se($,Y,g)).then(v=>v&&Vb(v)).catch(v=>ie(v,$,Y))}const be=$=>i.go($);let Ne;const pt=new Set,Nt={currentRoute:a,listening:!0,addRoute:d,removeRoute:p,clearRoutes:e.clearRoutes,hasRoute:m,getRoutes:O,resolve:y,options:n,push:w,replace:k,go:be,back:()=>be(-1),forward:()=>be(1),beforeEach:s.add,beforeResolve:o.add,afterEach:l.add,onError:ce.add,isReady:ve,install($){const Y=this;$.component("RouterLink",uS),$.component("RouterView",mS),$.config.globalProperties.$router=Y,Object.defineProperty($.config.globalProperties,"$route",{enumerable:!0,get:()=>Qr(a)}),Xr&&!Ne&&a.value===In&&(Ne=!0,w(i.location).catch(Se=>{}));const D={};for(const Se in In)Object.defineProperty(D,Se,{get:()=>a.value[Se],enumerable:!0});$.provide(bl,Y),$.provide(Oh,zp(D)),$.provide(Ga,a);const I=$.unmount;pt.add($),$.unmount=function(){pt.delete($),pt.size<1&&(h=In,se&&se(),se=null,a.value=In,Ne=!1,ne=!1),I()}}};function Ue($){return $.reduce((Y,D)=>Y.then(()=>ee(D)),Promise.resolve())}return Nt}function yS(n,e){const t=[],r=[],i=[],s=Math.max(e.matched.length,n.matched.length);for(let o=0;o<s;o++){const l=e.matched[o];l&&(n.matched.find(h=>ri(h,l))?r.push(l):t.push(l));const a=n.matched[o];a&&(e.matched.find(h=>ri(h,a))||i.push(a))}return[t,r,i]}function vS(){return zt(bl)}function EO(n){return zt(Oh)}const mh=(n,e)=>{const t=n.__vccOpts||n;for(const[r,i]of e)t[r]=i;return t},bS={class:"router-menu"},SS={class:"menu-list"},xS={class:"menu-label"},QS={key:0,class:"submenu-toggle"},wS={key:0,class:"sub-menu"},kS={__name:"RouterMenu",props:{routes:{type:Array,default:()=>[]},basePath:{type:String,default:""},defaultExpandAll:{type:Boolean,default:!1}},setup(n){const e=n,t=zt("expandedMenus",_n(new Set)),r=vS(),i=EO();St(()=>i.fullPath.split("/"));const s=d=>{var p;return((p=d.children)==null?void 0:p.length)>0},o=d=>{const p=i.fullPath,O=d.path;return p===O||p.startsWith(`${O}/`)},l=d=>t.value.has(d.name)||e.defaultExpandAll,a=d=>{if(d.parent){const O=e.basePath?`${e.basePath}/${d.path}`:d.path;r.push(O)}else s(d)?h(d):r.push(e.basePath?e.basePath+"/"+d.path:d.path)},h=d=>{l(d)?t.value.delete(d.name):(t.value.clear(),t.value.add(d.name))},c=St(()=>i.path);Gr(c,d=>{f(d)});const f=d=>{t.value.clear(),u(d).forEach(O=>{O.name&&t.value.add(O.name)})},u=d=>{const p=[],O=r.getRoutes(),m=y=>{const S=y.substring(0,y.lastIndexOf("/"));if(S){const Q=O.find(w=>w.path===S);Q&&Q.name&&(p.push(Q),m(S))}};return m(d),p};return(d,p)=>{const O=qa("router-link"),m=qa("RouterMenu",!0);return Mt(),dn("nav",bS,[Lt("ul",SS,[(Mt(!0),dn(Rt,null,$y(n.routes,y=>(Mt(),dn("li",{key:y.name,class:Fi(["menu-item",{"is-expanded":l(y)}])},[Ve(O,{to:n.basePath?n.basePath+"/"+y.path:y.path,class:Fi([{"is-active":o(y)},"menu-link"]),onClick:S=>a(y)},{default:qi(()=>{var S;return[Lt("span",xS,kp(((S=y.meta)==null?void 0:S.label)||y.name),1),s(y)?(Mt(),dn("span",QS,p[0]||(p[0]=[Lt("i",{class:"icon-chevron-down"},null,-1)]))):Lo("",!0)]}),_:2},1032,["to","class","onClick"]),s(y)?(Mt(),dn("ul",wS,[Ve(m,{routes:y.children,"base-path":y.path},null,8,["routes","base-path"])])):Lo("",!0)],2))),128))])])}}},PS=mh(kS,[["__scopeId","data-v-5d55688e"]]),$S={class:"layout-content"},Es=100,TS={__name:"ResizableLayout",setup(n){const e=_n(!1),t=_n(0),r=_n(0),i=_n(0),s=_n(null),o=_n(0),l=()=>{e.value=!e.value,e.value?(r.value=300,i.value=i.value-300):(i.value=i.value+r.value,r.value=0)};ah(()=>{const u=document.querySelector(".layout-content");if(u){o.value=u.offsetWidth;let d=o.value-200;t.value=200,i.value=d}window.addEventListener("resize",a)}),ch(()=>{window.removeEventListener("resize",a),document.removeEventListener("mousemove",c),document.removeEventListener("mouseup",f)});const a=()=>{const u=document.querySelector(".layout-content");if(u){const d=u.offsetWidth,p=d/o.value;t.value*=p,r.value*=p,i.value*=p,o.value=d}},h=u=>{event.preventDefault(),s.value=u,document.addEventListener("mousemove",c),document.addEventListener("mouseup",f)},c=u=>{if(s.value===null)return;const d=document.querySelector(".layout-content");if(!d)return;const p=d.getBoundingClientRect(),O=u.clientX-p.left;let m;if(s.value===1)m=O-t.value,t.value+m>=Es&&r.value-m>=Es&&(t.value+=m,r.value-=m);else if(s.value===2){const y=t.value+r.value;m=O-y,r.value+m>=Es&&i.value-m>=Es&&(r.value+=m,i.value-=m)}},f=()=>{s.value=null,document.removeEventListener("mousemove",c),document.removeEventListener("mouseup",f)};return(u,d)=>(Mt(),dn("div",$S,[Lt("div",{class:"layout-panel",style:Kn({width:t.value+"px"})},[Il(u.$slots,"panel1",{},()=>[d[3]||(d[3]=Lt("div",{class:"p-4 bg-gray-100"},"第一列默认内容",-1))])],4),Lt("div",{class:"layout-split",onMousedown:d[0]||(d[0]=p=>h(1)),style:Kn({cursor:s.value===1?"col-resize":"default"})},null,36),e.value?(Mt(),dn("div",{key:0,class:"layout-panel",style:Kn({width:r.value+"px"})},[Il(u.$slots,"panel2",{},()=>[Lt("div",{class:"p-4 bg-gray-200",onClick:d[1]||(d[1]=(...p)=>u.getComponentSource&&u.getComponentSource(...p))},"第二列默认内容")])],4)):Lo("",!0),e.value?(Mt(),dn("div",{key:1,class:"layout-split",onMousedown:d[2]||(d[2]=p=>h(2)),style:Kn({cursor:s.value===2?"col-resize":"default"})},null,36)):Lo("",!0),Lt("div",{class:"layout-panel",style:Kn({width:i.value+"px"})},[Lt("button",{class:"btn1",onClick:l},"源码"),Il(u.$slots,"panel3",{},()=>[d[4]||(d[4]=Lt("div",{class:"p-4 bg-gray-100"},"第三列默认内容",-1))])],4)]))}},CS=mh(TS,[["__scopeId","data-v-71b922bc"]]);let Fa=[],DO=[];(()=>{let n="lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map(e=>e?parseInt(e,36):1);for(let e=0,t=0;e<n.length;e++)(e%2?DO:Fa).push(t=t+n[e])})();function _S(n){if(n<768)return!1;for(let e=0,t=Fa.length;;){let r=e+t>>1;if(n<Fa[r])t=r;else if(n>=DO[r])e=r+1;else return!0;if(e==t)return!1}}function Kf(n){return n>=127462&&n<=127487}const Jf=8205;function LS(n,e,t=!0,r=!0){return(t?qO:RS)(n,e,r)}function qO(n,e,t){if(e==n.length)return e;e&&VO(n.charCodeAt(e))&&zO(n.charCodeAt(e-1))&&e--;let r=ta(n,e);for(e+=eu(r);e<n.length;){let i=ta(n,e);if(r==Jf||i==Jf||t&&_S(i))e+=eu(i),r=i;else if(Kf(i)){let s=0,o=e-2;for(;o>=0&&Kf(ta(n,o));)s++,o-=2;if(s%2==0)break;e+=2}else break}return e}function RS(n,e,t){for(;e>0;){let r=qO(n,e-2,t);if(r<e)return r;e--}return 0}function ta(n,e){let t=n.charCodeAt(e);if(!zO(t)||e+1==n.length)return t;let r=n.charCodeAt(e+1);return VO(r)?(t-55296<<10)+(r-56320)+65536:t}function VO(n){return n>=56320&&n<57344}function zO(n){return n>=55296&&n<56320}function eu(n){return n<65536?1:2}class fe{lineAt(e){if(e<0||e>this.length)throw new RangeError(`Invalid position ${e} in document of length ${this.length}`);return this.lineInner(e,!1,1,0)}line(e){if(e<1||e>this.lines)throw new RangeError(`Invalid line number ${e} in ${this.lines}-line document`);return this.lineInner(e,!0,1,0)}replace(e,t,r){[e,t]=si(this,e,t);let i=[];return this.decompose(0,e,i,2),r.length&&r.decompose(0,r.length,i,3),this.decompose(t,this.length,i,1),pn.from(i,this.length-(t-e)+r.length)}append(e){return this.replace(this.length,this.length,e)}slice(e,t=this.length){[e,t]=si(this,e,t);let r=[];return this.decompose(e,t,r,0),pn.from(r,t-e)}eq(e){if(e==this)return!0;if(e.length!=this.length||e.lines!=this.lines)return!1;let t=this.scanIdentical(e,1),r=this.length-this.scanIdentical(e,-1),i=new Wi(this),s=new Wi(e);for(let o=t,l=t;;){if(i.next(o),s.next(o),o=0,i.lineBreak!=s.lineBreak||i.done!=s.done||i.value!=s.value)return!1;if(l+=i.value.length,i.done||l>=r)return!0}}iter(e=1){return new Wi(this,e)}iterRange(e,t=this.length){return new jO(this,e,t)}iterLines(e,t){let r;if(e==null)r=this.iter();else{t==null&&(t=this.lines+1);let i=this.line(e).from;r=this.iterRange(i,Math.max(i,t==this.lines+1?this.length:t<=1?0:this.line(t-1).to))}return new YO(r)}toString(){return this.sliceString(0)}toJSON(){let e=[];return this.flatten(e),e}constructor(){}static of(e){if(e.length==0)throw new RangeError("A document must have at least one line");return e.length==1&&!e[0]?fe.empty:e.length<=32?new Ee(e):pn.from(Ee.split(e,[]))}}class Ee extends fe{constructor(e,t=MS(e)){super(),this.text=e,this.length=t}get lines(){return this.text.length}get children(){return null}lineInner(e,t,r,i){for(let s=0;;s++){let o=this.text[s],l=i+o.length;if((t?r:l)>=e)return new AS(i,l,r,o);i=l+1,r++}}decompose(e,t,r,i){let s=e<=0&&t>=this.length?this:new Ee(tu(this.text,e,t),Math.min(t,this.length)-Math.max(0,e));if(i&1){let o=r.pop(),l=ho(s.text,o.text.slice(),0,s.length);if(l.length<=32)r.push(new Ee(l,o.length+s.length));else{let a=l.length>>1;r.push(new Ee(l.slice(0,a)),new Ee(l.slice(a)))}}else r.push(s)}replace(e,t,r){if(!(r instanceof Ee))return super.replace(e,t,r);[e,t]=si(this,e,t);let i=ho(this.text,ho(r.text,tu(this.text,0,e)),t),s=this.length+r.length-(t-e);return i.length<=32?new Ee(i,s):pn.from(Ee.split(i,[]),s)}sliceString(e,t=this.length,r=`
`){[e,t]=si(this,e,t);let i="";for(let s=0,o=0;s<=t&&o<this.text.length;o++){let l=this.text[o],a=s+l.length;s>e&&o&&(i+=r),e<a&&t>s&&(i+=l.slice(Math.max(0,e-s),t-s)),s=a+1}return i}flatten(e){for(let t of this.text)e.push(t)}scanIdentical(){return 0}static split(e,t){let r=[],i=-1;for(let s of e)r.push(s),i+=s.length+1,r.length==32&&(t.push(new Ee(r,i)),r=[],i=-1);return i>-1&&t.push(new Ee(r,i)),t}}class pn extends fe{constructor(e,t){super(),this.children=e,this.length=t,this.lines=0;for(let r of e)this.lines+=r.lines}lineInner(e,t,r,i){for(let s=0;;s++){let o=this.children[s],l=i+o.length,a=r+o.lines-1;if((t?a:l)>=e)return o.lineInner(e,t,r,i);i=l+1,r=a+1}}decompose(e,t,r,i){for(let s=0,o=0;o<=t&&s<this.children.length;s++){let l=this.children[s],a=o+l.length;if(e<=a&&t>=o){let h=i&((o<=e?1:0)|(a>=t?2:0));o>=e&&a<=t&&!h?r.push(l):l.decompose(e-o,t-o,r,h)}o=a+1}}replace(e,t,r){if([e,t]=si(this,e,t),r.lines<this.lines)for(let i=0,s=0;i<this.children.length;i++){let o=this.children[i],l=s+o.length;if(e>=s&&t<=l){let a=o.replace(e-s,t-s,r),h=this.lines-o.lines+a.lines;if(a.lines<h>>4&&a.lines>h>>6){let c=this.children.slice();return c[i]=a,new pn(c,this.length-(t-e)+r.length)}return super.replace(s,l,a)}s=l+1}return super.replace(e,t,r)}sliceString(e,t=this.length,r=`
`){[e,t]=si(this,e,t);let i="";for(let s=0,o=0;s<this.children.length&&o<=t;s++){let l=this.children[s],a=o+l.length;o>e&&s&&(i+=r),e<a&&t>o&&(i+=l.sliceString(e-o,t-o,r)),o=a+1}return i}flatten(e){for(let t of this.children)t.flatten(e)}scanIdentical(e,t){if(!(e instanceof pn))return 0;let r=0,[i,s,o,l]=t>0?[0,0,this.children.length,e.children.length]:[this.children.length-1,e.children.length-1,-1,-1];for(;;i+=t,s+=t){if(i==o||s==l)return r;let a=this.children[i],h=e.children[s];if(a!=h)return r+a.scanIdentical(h,t);r+=a.length+1}}static from(e,t=e.reduce((r,i)=>r+i.length+1,-1)){let r=0;for(let d of e)r+=d.lines;if(r<32){let d=[];for(let p of e)p.flatten(d);return new Ee(d,t)}let i=Math.max(32,r>>5),s=i<<1,o=i>>1,l=[],a=0,h=-1,c=[];function f(d){let p;if(d.lines>s&&d instanceof pn)for(let O of d.children)f(O);else d.lines>o&&(a>o||!a)?(u(),l.push(d)):d instanceof Ee&&a&&(p=c[c.length-1])instanceof Ee&&d.lines+p.lines<=32?(a+=d.lines,h+=d.length+1,c[c.length-1]=new Ee(p.text.concat(d.text),p.length+1+d.length)):(a+d.lines>i&&u(),a+=d.lines,h+=d.length+1,c.push(d))}function u(){a!=0&&(l.push(c.length==1?c[0]:pn.from(c,h)),h=-1,a=c.length=0)}for(let d of e)f(d);return u(),l.length==1?l[0]:new pn(l,t)}}fe.empty=new Ee([""],0);function MS(n){let e=-1;for(let t of n)e+=t.length+1;return e}function ho(n,e,t=0,r=1e9){for(let i=0,s=0,o=!0;s<n.length&&i<=r;s++){let l=n[s],a=i+l.length;a>=t&&(a>r&&(l=l.slice(0,r-i)),i<t&&(l=l.slice(t-i)),o?(e[e.length-1]+=l,o=!1):e.push(l)),i=a+1}return e}function tu(n,e,t){return ho(n,[""],e,t)}class Wi{constructor(e,t=1){this.dir=t,this.done=!1,this.lineBreak=!1,this.value="",this.nodes=[e],this.offsets=[t>0?1:(e instanceof Ee?e.text.length:e.children.length)<<1]}nextInner(e,t){for(this.done=this.lineBreak=!1;;){let r=this.nodes.length-1,i=this.nodes[r],s=this.offsets[r],o=s>>1,l=i instanceof Ee?i.text.length:i.children.length;if(o==(t>0?l:0)){if(r==0)return this.done=!0,this.value="",this;t>0&&this.offsets[r-1]++,this.nodes.pop(),this.offsets.pop()}else if((s&1)==(t>0?0:1)){if(this.offsets[r]+=t,e==0)return this.lineBreak=!0,this.value=`
`,this;e--}else if(i instanceof Ee){let a=i.text[o+(t<0?-1:0)];if(this.offsets[r]+=t,a.length>Math.max(0,e))return this.value=e==0?a:t>0?a.slice(e):a.slice(0,a.length-e),this;e-=a.length}else{let a=i.children[o+(t<0?-1:0)];e>a.length?(e-=a.length,this.offsets[r]+=t):(t<0&&this.offsets[r]--,this.nodes.push(a),this.offsets.push(t>0?1:(a instanceof Ee?a.text.length:a.children.length)<<1))}}}next(e=0){return e<0&&(this.nextInner(-e,-this.dir),e=this.value.length),this.nextInner(e,this.dir)}}class jO{constructor(e,t,r){this.value="",this.done=!1,this.cursor=new Wi(e,t>r?-1:1),this.pos=t>r?e.length:0,this.from=Math.min(t,r),this.to=Math.max(t,r)}nextInner(e,t){if(t<0?this.pos<=this.from:this.pos>=this.to)return this.value="",this.done=!0,this;e+=Math.max(0,t<0?this.pos-this.to:this.from-this.pos);let r=t<0?this.pos-this.from:this.to-this.pos;e>r&&(e=r),r-=e;let{value:i}=this.cursor.next(e);return this.pos+=(i.length+e)*t,this.value=i.length<=r?i:t<0?i.slice(i.length-r):i.slice(0,r),this.done=!this.value,this}next(e=0){return e<0?e=Math.max(e,this.from-this.pos):e>0&&(e=Math.min(e,this.to-this.pos)),this.nextInner(e,this.cursor.dir)}get lineBreak(){return this.cursor.lineBreak&&this.value!=""}}class YO{constructor(e){this.inner=e,this.afterBreak=!0,this.value="",this.done=!1}next(e=0){let{done:t,lineBreak:r,value:i}=this.inner.next(e);return t&&this.afterBreak?(this.value="",this.afterBreak=!1):t?(this.done=!0,this.value=""):r?this.afterBreak?this.value="":(this.afterBreak=!0,this.next()):(this.value=i,this.afterBreak=!1),this}get lineBreak(){return!1}}typeof Symbol<"u"&&(fe.prototype[Symbol.iterator]=function(){return this.iter()},Wi.prototype[Symbol.iterator]=jO.prototype[Symbol.iterator]=YO.prototype[Symbol.iterator]=function(){return this});class AS{constructor(e,t,r,i){this.from=e,this.to=t,this.number=r,this.text=i}get length(){return this.to-this.from}}function si(n,e,t){return e=Math.max(0,Math.min(n.length,e)),[e,Math.max(e,Math.min(n.length,t))]}function Je(n,e,t=!0,r=!0){return LS(n,e,t,r)}function ZS(n){return n>=56320&&n<57344}function XS(n){return n>=55296&&n<56320}function yt(n,e){let t=n.charCodeAt(e);if(!XS(t)||e+1==n.length)return t;let r=n.charCodeAt(e+1);return ZS(r)?(t-55296<<10)+(r-56320)+65536:t}function gh(n){return n<=65535?String.fromCharCode(n):(n-=65536,String.fromCharCode((n>>10)+55296,(n&1023)+56320))}function On(n){return n<65536?1:2}const Ha=/\r\n?|\n/;var Ke=function(n){return n[n.Simple=0]="Simple",n[n.TrackDel=1]="TrackDel",n[n.TrackBefore=2]="TrackBefore",n[n.TrackAfter=3]="TrackAfter",n}(Ke||(Ke={}));class Sn{constructor(e){this.sections=e}get length(){let e=0;for(let t=0;t<this.sections.length;t+=2)e+=this.sections[t];return e}get newLength(){let e=0;for(let t=0;t<this.sections.length;t+=2){let r=this.sections[t+1];e+=r<0?this.sections[t]:r}return e}get empty(){return this.sections.length==0||this.sections.length==2&&this.sections[1]<0}iterGaps(e){for(let t=0,r=0,i=0;t<this.sections.length;){let s=this.sections[t++],o=this.sections[t++];o<0?(e(r,i,s),i+=s):i+=o,r+=s}}iterChangedRanges(e,t=!1){Ka(this,e,t)}get invertedDesc(){let e=[];for(let t=0;t<this.sections.length;){let r=this.sections[t++],i=this.sections[t++];i<0?e.push(r,i):e.push(i,r)}return new Sn(e)}composeDesc(e){return this.empty?e:e.empty?this:WO(this,e)}mapDesc(e,t=!1){return e.empty?this:Ja(this,e,t)}mapPos(e,t=-1,r=Ke.Simple){let i=0,s=0;for(let o=0;o<this.sections.length;){let l=this.sections[o++],a=this.sections[o++],h=i+l;if(a<0){if(h>e)return s+(e-i);s+=l}else{if(r!=Ke.Simple&&h>=e&&(r==Ke.TrackDel&&i<e&&h>e||r==Ke.TrackBefore&&i<e||r==Ke.TrackAfter&&h>e))return null;if(h>e||h==e&&t<0&&!l)return e==i||t<0?s:s+a;s+=a}i=h}if(e>i)throw new RangeError(`Position ${e} is out of range for changeset of length ${i}`);return s}touchesRange(e,t=e){for(let r=0,i=0;r<this.sections.length&&i<=t;){let s=this.sections[r++],o=this.sections[r++],l=i+s;if(o>=0&&i<=t&&l>=e)return i<e&&l>t?"cover":!0;i=l}return!1}toString(){let e="";for(let t=0;t<this.sections.length;){let r=this.sections[t++],i=this.sections[t++];e+=(e?" ":"")+r+(i>=0?":"+i:"")}return e}toJSON(){return this.sections}static fromJSON(e){if(!Array.isArray(e)||e.length%2||e.some(t=>typeof t!="number"))throw new RangeError("Invalid JSON representation of ChangeDesc");return new Sn(e)}static create(e){return new Sn(e)}}class We extends Sn{constructor(e,t){super(e),this.inserted=t}apply(e){if(this.length!=e.length)throw new RangeError("Applying change set to a document with the wrong length");return Ka(this,(t,r,i,s,o)=>e=e.replace(i,i+(r-t),o),!1),e}mapDesc(e,t=!1){return Ja(this,e,t,!0)}invert(e){let t=this.sections.slice(),r=[];for(let i=0,s=0;i<t.length;i+=2){let o=t[i],l=t[i+1];if(l>=0){t[i]=l,t[i+1]=o;let a=i>>1;for(;r.length<a;)r.push(fe.empty);r.push(o?e.slice(s,s+o):fe.empty)}s+=o}return new We(t,r)}compose(e){return this.empty?e:e.empty?this:WO(this,e,!0)}map(e,t=!1){return e.empty?this:Ja(this,e,t,!0)}iterChanges(e,t=!1){Ka(this,e,t)}get desc(){return Sn.create(this.sections)}filter(e){let t=[],r=[],i=[],s=new ss(this);e:for(let o=0,l=0;;){let a=o==e.length?1e9:e[o++];for(;l<a||l==a&&s.len==0;){if(s.done)break e;let c=Math.min(s.len,a-l);et(i,c,-1);let f=s.ins==-1?-1:s.off==0?s.ins:0;et(t,c,f),f>0&&tr(r,t,s.text),s.forward(c),l+=c}let h=e[o++];for(;l<h;){if(s.done)break e;let c=Math.min(s.len,h-l);et(t,c,-1),et(i,c,s.ins==-1?-1:s.off==0?s.ins:0),s.forward(c),l+=c}}return{changes:new We(t,r),filtered:Sn.create(i)}}toJSON(){let e=[];for(let t=0;t<this.sections.length;t+=2){let r=this.sections[t],i=this.sections[t+1];i<0?e.push(r):i==0?e.push([r]):e.push([r].concat(this.inserted[t>>1].toJSON()))}return e}static of(e,t,r){let i=[],s=[],o=0,l=null;function a(c=!1){if(!c&&!i.length)return;o<t&&et(i,t-o,-1);let f=new We(i,s);l=l?l.compose(f.map(l)):f,i=[],s=[],o=0}function h(c){if(Array.isArray(c))for(let f of c)h(f);else if(c instanceof We){if(c.length!=t)throw new RangeError(`Mismatched change set length (got ${c.length}, expected ${t})`);a(),l=l?l.compose(c.map(l)):c}else{let{from:f,to:u=f,insert:d}=c;if(f>u||f<0||u>t)throw new RangeError(`Invalid change range ${f} to ${u} (in doc of length ${t})`);let p=d?typeof d=="string"?fe.of(d.split(r||Ha)):d:fe.empty,O=p.length;if(f==u&&O==0)return;f<o&&a(),f>o&&et(i,f-o,-1),et(i,u-f,O),tr(s,i,p),o=u}}return h(e),a(!l),l}static empty(e){return new We(e?[e,-1]:[],[])}static fromJSON(e){if(!Array.isArray(e))throw new RangeError("Invalid JSON representation of ChangeSet");let t=[],r=[];for(let i=0;i<e.length;i++){let s=e[i];if(typeof s=="number")t.push(s,-1);else{if(!Array.isArray(s)||typeof s[0]!="number"||s.some((o,l)=>l&&typeof o!="string"))throw new RangeError("Invalid JSON representation of ChangeSet");if(s.length==1)t.push(s[0],0);else{for(;r.length<i;)r.push(fe.empty);r[i]=fe.of(s.slice(1)),t.push(s[0],r[i].length)}}}return new We(t,r)}static createSet(e,t){return new We(e,t)}}function et(n,e,t,r=!1){if(e==0&&t<=0)return;let i=n.length-2;i>=0&&t<=0&&t==n[i+1]?n[i]+=e:i>=0&&e==0&&n[i]==0?n[i+1]+=t:r?(n[i]+=e,n[i+1]+=t):n.push(e,t)}function tr(n,e,t){if(t.length==0)return;let r=e.length-2>>1;if(r<n.length)n[n.length-1]=n[n.length-1].append(t);else{for(;n.length<r;)n.push(fe.empty);n.push(t)}}function Ka(n,e,t){let r=n.inserted;for(let i=0,s=0,o=0;o<n.sections.length;){let l=n.sections[o++],a=n.sections[o++];if(a<0)i+=l,s+=l;else{let h=i,c=s,f=fe.empty;for(;h+=l,c+=a,a&&r&&(f=f.append(r[o-2>>1])),!(t||o==n.sections.length||n.sections[o+1]<0);)l=n.sections[o++],a=n.sections[o++];e(i,h,s,c,f),i=h,s=c}}}function Ja(n,e,t,r=!1){let i=[],s=r?[]:null,o=new ss(n),l=new ss(e);for(let a=-1;;){if(o.done&&l.len||l.done&&o.len)throw new Error("Mismatched change set lengths");if(o.ins==-1&&l.ins==-1){let h=Math.min(o.len,l.len);et(i,h,-1),o.forward(h),l.forward(h)}else if(l.ins>=0&&(o.ins<0||a==o.i||o.off==0&&(l.len<o.len||l.len==o.len&&!t))){let h=l.len;for(et(i,l.ins,-1);h;){let c=Math.min(o.len,h);o.ins>=0&&a<o.i&&o.len<=c&&(et(i,0,o.ins),s&&tr(s,i,o.text),a=o.i),o.forward(c),h-=c}l.next()}else if(o.ins>=0){let h=0,c=o.len;for(;c;)if(l.ins==-1){let f=Math.min(c,l.len);h+=f,c-=f,l.forward(f)}else if(l.ins==0&&l.len<c)c-=l.len,l.next();else break;et(i,h,a<o.i?o.ins:0),s&&a<o.i&&tr(s,i,o.text),a=o.i,o.forward(o.len-c)}else{if(o.done&&l.done)return s?We.createSet(i,s):Sn.create(i);throw new Error("Mismatched change set lengths")}}}function WO(n,e,t=!1){let r=[],i=t?[]:null,s=new ss(n),o=new ss(e);for(let l=!1;;){if(s.done&&o.done)return i?We.createSet(r,i):Sn.create(r);if(s.ins==0)et(r,s.len,0,l),s.next();else if(o.len==0&&!o.done)et(r,0,o.ins,l),i&&tr(i,r,o.text),o.next();else{if(s.done||o.done)throw new Error("Mismatched change set lengths");{let a=Math.min(s.len2,o.len),h=r.length;if(s.ins==-1){let c=o.ins==-1?-1:o.off?0:o.ins;et(r,a,c,l),i&&c&&tr(i,r,o.text)}else o.ins==-1?(et(r,s.off?0:s.len,a,l),i&&tr(i,r,s.textBit(a))):(et(r,s.off?0:s.len,o.off?0:o.ins,l),i&&!o.off&&tr(i,r,o.text));l=(s.ins>a||o.ins>=0&&o.len>a)&&(l||r.length>h),s.forward2(a),o.forward(a)}}}}class ss{constructor(e){this.set=e,this.i=0,this.next()}next(){let{sections:e}=this.set;this.i<e.length?(this.len=e[this.i++],this.ins=e[this.i++]):(this.len=0,this.ins=-2),this.off=0}get done(){return this.ins==-2}get len2(){return this.ins<0?this.len:this.ins}get text(){let{inserted:e}=this.set,t=this.i-2>>1;return t>=e.length?fe.empty:e[t]}textBit(e){let{inserted:t}=this.set,r=this.i-2>>1;return r>=t.length&&!e?fe.empty:t[r].slice(this.off,e==null?void 0:this.off+e)}forward(e){e==this.len?this.next():(this.len-=e,this.off+=e)}forward2(e){this.ins==-1?this.forward(e):e==this.ins?this.next():(this.ins-=e,this.off+=e)}}class br{constructor(e,t,r){this.from=e,this.to=t,this.flags=r}get anchor(){return this.flags&32?this.to:this.from}get head(){return this.flags&32?this.from:this.to}get empty(){return this.from==this.to}get assoc(){return this.flags&8?-1:this.flags&16?1:0}get bidiLevel(){let e=this.flags&7;return e==7?null:e}get goalColumn(){let e=this.flags>>6;return e==16777215?void 0:e}map(e,t=-1){let r,i;return this.empty?r=i=e.mapPos(this.from,t):(r=e.mapPos(this.from,1),i=e.mapPos(this.to,-1)),r==this.from&&i==this.to?this:new br(r,i,this.flags)}extend(e,t=e){if(e<=this.anchor&&t>=this.anchor)return P.range(e,t);let r=Math.abs(e-this.anchor)>Math.abs(t-this.anchor)?e:t;return P.range(this.anchor,r)}eq(e,t=!1){return this.anchor==e.anchor&&this.head==e.head&&(!t||!this.empty||this.assoc==e.assoc)}toJSON(){return{anchor:this.anchor,head:this.head}}static fromJSON(e){if(!e||typeof e.anchor!="number"||typeof e.head!="number")throw new RangeError("Invalid JSON representation for SelectionRange");return P.range(e.anchor,e.head)}static create(e,t,r){return new br(e,t,r)}}class P{constructor(e,t){this.ranges=e,this.mainIndex=t}map(e,t=-1){return e.empty?this:P.create(this.ranges.map(r=>r.map(e,t)),this.mainIndex)}eq(e,t=!1){if(this.ranges.length!=e.ranges.length||this.mainIndex!=e.mainIndex)return!1;for(let r=0;r<this.ranges.length;r++)if(!this.ranges[r].eq(e.ranges[r],t))return!1;return!0}get main(){return this.ranges[this.mainIndex]}asSingle(){return this.ranges.length==1?this:new P([this.main],0)}addRange(e,t=!0){return P.create([e].concat(this.ranges),t?0:this.mainIndex+1)}replaceRange(e,t=this.mainIndex){let r=this.ranges.slice();return r[t]=e,P.create(r,this.mainIndex)}toJSON(){return{ranges:this.ranges.map(e=>e.toJSON()),main:this.mainIndex}}static fromJSON(e){if(!e||!Array.isArray(e.ranges)||typeof e.main!="number"||e.main>=e.ranges.length)throw new RangeError("Invalid JSON representation for EditorSelection");return new P(e.ranges.map(t=>br.fromJSON(t)),e.main)}static single(e,t=e){return new P([P.range(e,t)],0)}static create(e,t=0){if(e.length==0)throw new RangeError("A selection needs at least one range");for(let r=0,i=0;i<e.length;i++){let s=e[i];if(s.empty?s.from<=r:s.from<r)return P.normalized(e.slice(),t);r=s.to}return new P(e,t)}static cursor(e,t=0,r,i){return br.create(e,e,(t==0?0:t<0?8:16)|(r==null?7:Math.min(6,r))|(i??16777215)<<6)}static range(e,t,r,i){let s=(r??16777215)<<6|(i==null?7:Math.min(6,i));return t<e?br.create(t,e,48|s):br.create(e,t,(t>e?8:0)|s)}static normalized(e,t=0){let r=e[t];e.sort((i,s)=>i.from-s.from),t=e.indexOf(r);for(let i=1;i<e.length;i++){let s=e[i],o=e[i-1];if(s.empty?s.from<=o.to:s.from<o.to){let l=o.from,a=Math.max(s.to,o.to);i<=t&&t--,e.splice(--i,2,s.anchor>s.head?P.range(a,l):P.range(l,a))}}return new P(e,t)}}function BO(n,e){for(let t of n.ranges)if(t.to>e)throw new RangeError("Selection points outside of document")}let yh=0;class z{constructor(e,t,r,i,s){this.combine=e,this.compareInput=t,this.compare=r,this.isStatic=i,this.id=yh++,this.default=e([]),this.extensions=typeof s=="function"?s(this):s}get reader(){return this}static define(e={}){return new z(e.combine||(t=>t),e.compareInput||((t,r)=>t===r),e.compare||(e.combine?(t,r)=>t===r:vh),!!e.static,e.enables)}of(e){return new fo([],this,0,e)}compute(e,t){if(this.isStatic)throw new Error("Can't compute a static facet");return new fo(e,this,1,t)}computeN(e,t){if(this.isStatic)throw new Error("Can't compute a static facet");return new fo(e,this,2,t)}from(e,t){return t||(t=r=>r),this.compute([e],r=>t(r.field(e)))}}function vh(n,e){return n==e||n.length==e.length&&n.every((t,r)=>t===e[r])}class fo{constructor(e,t,r,i){this.dependencies=e,this.facet=t,this.type=r,this.value=i,this.id=yh++}dynamicSlot(e){var t;let r=this.value,i=this.facet.compareInput,s=this.id,o=e[s]>>1,l=this.type==2,a=!1,h=!1,c=[];for(let f of this.dependencies)f=="doc"?a=!0:f=="selection"?h=!0:(((t=e[f.id])!==null&&t!==void 0?t:1)&1)==0&&c.push(e[f.id]);return{create(f){return f.values[o]=r(f),1},update(f,u){if(a&&u.docChanged||h&&(u.docChanged||u.selection)||ec(f,c)){let d=r(f);if(l?!nu(d,f.values[o],i):!i(d,f.values[o]))return f.values[o]=d,1}return 0},reconfigure:(f,u)=>{let d,p=u.config.address[s];if(p!=null){let O=Ao(u,p);if(this.dependencies.every(m=>m instanceof z?u.facet(m)===f.facet(m):m instanceof Ie?u.field(m,!1)==f.field(m,!1):!0)||(l?nu(d=r(f),O,i):i(d=r(f),O)))return f.values[o]=O,0}else d=r(f);return f.values[o]=d,1}}}}function nu(n,e,t){if(n.length!=e.length)return!1;for(let r=0;r<n.length;r++)if(!t(n[r],e[r]))return!1;return!0}function ec(n,e){let t=!1;for(let r of e)Bi(n,r)&1&&(t=!0);return t}function ES(n,e,t){let r=t.map(a=>n[a.id]),i=t.map(a=>a.type),s=r.filter(a=>!(a&1)),o=n[e.id]>>1;function l(a){let h=[];for(let c=0;c<r.length;c++){let f=Ao(a,r[c]);if(i[c]==2)for(let u of f)h.push(u);else h.push(f)}return e.combine(h)}return{create(a){for(let h of r)Bi(a,h);return a.values[o]=l(a),1},update(a,h){if(!ec(a,s))return 0;let c=l(a);return e.compare(c,a.values[o])?0:(a.values[o]=c,1)},reconfigure(a,h){let c=ec(a,r),f=h.config.facets[e.id],u=h.facet(e);if(f&&!c&&vh(t,f))return a.values[o]=u,0;let d=l(a);return e.compare(d,u)?(a.values[o]=u,0):(a.values[o]=d,1)}}}const Ds=z.define({static:!0});class Ie{constructor(e,t,r,i,s){this.id=e,this.createF=t,this.updateF=r,this.compareF=i,this.spec=s,this.provides=void 0}static define(e){let t=new Ie(yh++,e.create,e.update,e.compare||((r,i)=>r===i),e);return e.provide&&(t.provides=e.provide(t)),t}create(e){let t=e.facet(Ds).find(r=>r.field==this);return((t==null?void 0:t.create)||this.createF)(e)}slot(e){let t=e[this.id]>>1;return{create:r=>(r.values[t]=this.create(r),1),update:(r,i)=>{let s=r.values[t],o=this.updateF(s,i);return this.compareF(s,o)?0:(r.values[t]=o,1)},reconfigure:(r,i)=>{let s=r.facet(Ds),o=i.facet(Ds),l;return(l=s.find(a=>a.field==this))&&l!=o.find(a=>a.field==this)?(r.values[t]=l.create(r),1):i.config.address[this.id]!=null?(r.values[t]=i.field(this),0):(r.values[t]=this.create(r),1)}}}init(e){return[this,Ds.of({field:this,create:e})]}get extension(){return this}}const yr={lowest:4,low:3,default:2,high:1,highest:0};function xi(n){return e=>new IO(e,n)}const ur={highest:xi(yr.highest),high:xi(yr.high),default:xi(yr.default),low:xi(yr.low),lowest:xi(yr.lowest)};class IO{constructor(e,t){this.inner=e,this.prec=t}}class Sl{of(e){return new tc(this,e)}reconfigure(e){return Sl.reconfigure.of({compartment:this,extension:e})}get(e){return e.config.compartments.get(this)}}class tc{constructor(e,t){this.compartment=e,this.inner=t}}class Mo{constructor(e,t,r,i,s,o){for(this.base=e,this.compartments=t,this.dynamicSlots=r,this.address=i,this.staticValues=s,this.facets=o,this.statusTemplate=[];this.statusTemplate.length<r.length;)this.statusTemplate.push(0)}staticFacet(e){let t=this.address[e.id];return t==null?e.default:this.staticValues[t>>1]}static resolve(e,t,r){let i=[],s=Object.create(null),o=new Map;for(let u of DS(e,t,o))u instanceof Ie?i.push(u):(s[u.facet.id]||(s[u.facet.id]=[])).push(u);let l=Object.create(null),a=[],h=[];for(let u of i)l[u.id]=h.length<<1,h.push(d=>u.slot(d));let c=r==null?void 0:r.config.facets;for(let u in s){let d=s[u],p=d[0].facet,O=c&&c[u]||[];if(d.every(m=>m.type==0))if(l[p.id]=a.length<<1|1,vh(O,d))a.push(r.facet(p));else{let m=p.combine(d.map(y=>y.value));a.push(r&&p.compare(m,r.facet(p))?r.facet(p):m)}else{for(let m of d)m.type==0?(l[m.id]=a.length<<1|1,a.push(m.value)):(l[m.id]=h.length<<1,h.push(y=>m.dynamicSlot(y)));l[p.id]=h.length<<1,h.push(m=>ES(m,p,d))}}let f=h.map(u=>u(l));return new Mo(e,o,f,l,a,s)}}function DS(n,e,t){let r=[[],[],[],[],[]],i=new Map;function s(o,l){let a=i.get(o);if(a!=null){if(a<=l)return;let h=r[a].indexOf(o);h>-1&&r[a].splice(h,1),o instanceof tc&&t.delete(o.compartment)}if(i.set(o,l),Array.isArray(o))for(let h of o)s(h,l);else if(o instanceof tc){if(t.has(o.compartment))throw new RangeError("Duplicate use of compartment in extensions");let h=e.get(o.compartment)||o.inner;t.set(o.compartment,h),s(h,l)}else if(o instanceof IO)s(o.inner,o.prec);else if(o instanceof Ie)r[l].push(o),o.provides&&s(o.provides,l);else if(o instanceof fo)r[l].push(o),o.facet.extensions&&s(o.facet.extensions,yr.default);else{let h=o.extension;if(!h)throw new Error(`Unrecognized extension value in extension set (${o}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);s(h,l)}}return s(n,yr.default),r.reduce((o,l)=>o.concat(l))}function Bi(n,e){if(e&1)return 2;let t=e>>1,r=n.status[t];if(r==4)throw new Error("Cyclic dependency between fields and/or facets");if(r&2)return r;n.status[t]=4;let i=n.computeSlot(n,n.config.dynamicSlots[t]);return n.status[t]=2|i}function Ao(n,e){return e&1?n.config.staticValues[e>>1]:n.values[e>>1]}const NO=z.define(),nc=z.define({combine:n=>n.some(e=>e),static:!0}),UO=z.define({combine:n=>n.length?n[0]:void 0,static:!0}),GO=z.define(),FO=z.define(),HO=z.define(),KO=z.define({combine:n=>n.length?n[0]:!1});class Wn{constructor(e,t){this.type=e,this.value=t}static define(){return new qS}}class qS{of(e){return new Wn(this,e)}}class VS{constructor(e){this.map=e}of(e){return new te(this,e)}}class te{constructor(e,t){this.type=e,this.value=t}map(e){let t=this.type.map(this.value,e);return t===void 0?void 0:t==this.value?this:new te(this.type,t)}is(e){return this.type==e}static define(e={}){return new VS(e.map||(t=>t))}static mapEffects(e,t){if(!e.length)return e;let r=[];for(let i of e){let s=i.map(t);s&&r.push(s)}return r}}te.reconfigure=te.define();te.appendConfig=te.define();class ze{constructor(e,t,r,i,s,o){this.startState=e,this.changes=t,this.selection=r,this.effects=i,this.annotations=s,this.scrollIntoView=o,this._doc=null,this._state=null,r&&BO(r,t.newLength),s.some(l=>l.type==ze.time)||(this.annotations=s.concat(ze.time.of(Date.now())))}static create(e,t,r,i,s,o){return new ze(e,t,r,i,s,o)}get newDoc(){return this._doc||(this._doc=this.changes.apply(this.startState.doc))}get newSelection(){return this.selection||this.startState.selection.map(this.changes)}get state(){return this._state||this.startState.applyTransaction(this),this._state}annotation(e){for(let t of this.annotations)if(t.type==e)return t.value}get docChanged(){return!this.changes.empty}get reconfigured(){return this.startState.config!=this.state.config}isUserEvent(e){let t=this.annotation(ze.userEvent);return!!(t&&(t==e||t.length>e.length&&t.slice(0,e.length)==e&&t[e.length]=="."))}}ze.time=Wn.define();ze.userEvent=Wn.define();ze.addToHistory=Wn.define();ze.remote=Wn.define();function zS(n,e){let t=[];for(let r=0,i=0;;){let s,o;if(r<n.length&&(i==e.length||e[i]>=n[r]))s=n[r++],o=n[r++];else if(i<e.length)s=e[i++],o=e[i++];else return t;!t.length||t[t.length-1]<s?t.push(s,o):t[t.length-1]<o&&(t[t.length-1]=o)}}function JO(n,e,t){var r;let i,s,o;return t?(i=e.changes,s=We.empty(e.changes.length),o=n.changes.compose(e.changes)):(i=e.changes.map(n.changes),s=n.changes.mapDesc(e.changes,!0),o=n.changes.compose(i)),{changes:o,selection:e.selection?e.selection.map(s):(r=n.selection)===null||r===void 0?void 0:r.map(i),effects:te.mapEffects(n.effects,i).concat(te.mapEffects(e.effects,s)),annotations:n.annotations.length?n.annotations.concat(e.annotations):e.annotations,scrollIntoView:n.scrollIntoView||e.scrollIntoView}}function rc(n,e,t){let r=e.selection,i=Fr(e.annotations);return e.userEvent&&(i=i.concat(ze.userEvent.of(e.userEvent))),{changes:e.changes instanceof We?e.changes:We.of(e.changes||[],t,n.facet(UO)),selection:r&&(r instanceof P?r:P.single(r.anchor,r.head)),effects:Fr(e.effects),annotations:i,scrollIntoView:!!e.scrollIntoView}}function em(n,e,t){let r=rc(n,e.length?e[0]:{},n.doc.length);e.length&&e[0].filter===!1&&(t=!1);for(let s=1;s<e.length;s++){e[s].filter===!1&&(t=!1);let o=!!e[s].sequential;r=JO(r,rc(n,e[s],o?r.changes.newLength:n.doc.length),o)}let i=ze.create(n,r.changes,r.selection,r.effects,r.annotations,r.scrollIntoView);return YS(t?jS(i):i)}function jS(n){let e=n.startState,t=!0;for(let i of e.facet(GO)){let s=i(n);if(s===!1){t=!1;break}Array.isArray(s)&&(t=t===!0?s:zS(t,s))}if(t!==!0){let i,s;if(t===!1)s=n.changes.invertedDesc,i=We.empty(e.doc.length);else{let o=n.changes.filter(t);i=o.changes,s=o.filtered.mapDesc(o.changes).invertedDesc}n=ze.create(e,i,n.selection&&n.selection.map(s),te.mapEffects(n.effects,s),n.annotations,n.scrollIntoView)}let r=e.facet(FO);for(let i=r.length-1;i>=0;i--){let s=r[i](n);s instanceof ze?n=s:Array.isArray(s)&&s.length==1&&s[0]instanceof ze?n=s[0]:n=em(e,Fr(s),!1)}return n}function YS(n){let e=n.startState,t=e.facet(HO),r=n;for(let i=t.length-1;i>=0;i--){let s=t[i](n);s&&Object.keys(s).length&&(r=JO(r,rc(e,s,n.changes.newLength),!0))}return r==n?n:ze.create(e,n.changes,n.selection,r.effects,r.annotations,r.scrollIntoView)}const WS=[];function Fr(n){return n==null?WS:Array.isArray(n)?n:[n]}var Le=function(n){return n[n.Word=0]="Word",n[n.Space=1]="Space",n[n.Other=2]="Other",n}(Le||(Le={}));const BS=/[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;let ic;try{ic=new RegExp("[\\p{Alphabetic}\\p{Number}_]","u")}catch{}function IS(n){if(ic)return ic.test(n);for(let e=0;e<n.length;e++){let t=n[e];if(/\w/.test(t)||t>""&&(t.toUpperCase()!=t.toLowerCase()||BS.test(t)))return!0}return!1}function NS(n){return e=>{if(!/\S/.test(e))return Le.Space;if(IS(e))return Le.Word;for(let t=0;t<n.length;t++)if(e.indexOf(n[t])>-1)return Le.Word;return Le.Other}}class pe{constructor(e,t,r,i,s,o){this.config=e,this.doc=t,this.selection=r,this.values=i,this.status=e.statusTemplate.slice(),this.computeSlot=s,o&&(o._state=this);for(let l=0;l<this.config.dynamicSlots.length;l++)Bi(this,l<<1);this.computeSlot=null}field(e,t=!0){let r=this.config.address[e.id];if(r==null){if(t)throw new RangeError("Field is not present in this state");return}return Bi(this,r),Ao(this,r)}update(...e){return em(this,e,!0)}applyTransaction(e){let t=this.config,{base:r,compartments:i}=t;for(let l of e.effects)l.is(Sl.reconfigure)?(t&&(i=new Map,t.compartments.forEach((a,h)=>i.set(h,a)),t=null),i.set(l.value.compartment,l.value.extension)):l.is(te.reconfigure)?(t=null,r=l.value):l.is(te.appendConfig)&&(t=null,r=Fr(r).concat(l.value));let s;t?s=e.startState.values.slice():(t=Mo.resolve(r,i,this),s=new pe(t,this.doc,this.selection,t.dynamicSlots.map(()=>null),(a,h)=>h.reconfigure(a,this),null).values);let o=e.startState.facet(nc)?e.newSelection:e.newSelection.asSingle();new pe(t,e.newDoc,o,s,(l,a)=>a.update(l,e),e)}replaceSelection(e){return typeof e=="string"&&(e=this.toText(e)),this.changeByRange(t=>({changes:{from:t.from,to:t.to,insert:e},range:P.cursor(t.from+e.length)}))}changeByRange(e){let t=this.selection,r=e(t.ranges[0]),i=this.changes(r.changes),s=[r.range],o=Fr(r.effects);for(let l=1;l<t.ranges.length;l++){let a=e(t.ranges[l]),h=this.changes(a.changes),c=h.map(i);for(let u=0;u<l;u++)s[u]=s[u].map(c);let f=i.mapDesc(h,!0);s.push(a.range.map(f)),i=i.compose(c),o=te.mapEffects(o,c).concat(te.mapEffects(Fr(a.effects),f))}return{changes:i,selection:P.create(s,t.mainIndex),effects:o}}changes(e=[]){return e instanceof We?e:We.of(e,this.doc.length,this.facet(pe.lineSeparator))}toText(e){return fe.of(e.split(this.facet(pe.lineSeparator)||Ha))}sliceDoc(e=0,t=this.doc.length){return this.doc.sliceString(e,t,this.lineBreak)}facet(e){let t=this.config.address[e.id];return t==null?e.default:(Bi(this,t),Ao(this,t))}toJSON(e){let t={doc:this.sliceDoc(),selection:this.selection.toJSON()};if(e)for(let r in e){let i=e[r];i instanceof Ie&&this.config.address[i.id]!=null&&(t[r]=i.spec.toJSON(this.field(e[r]),this))}return t}static fromJSON(e,t={},r){if(!e||typeof e.doc!="string")throw new RangeError("Invalid JSON representation for EditorState");let i=[];if(r){for(let s in r)if(Object.prototype.hasOwnProperty.call(e,s)){let o=r[s],l=e[s];i.push(o.init(a=>o.spec.fromJSON(l,a)))}}return pe.create({doc:e.doc,selection:P.fromJSON(e.selection),extensions:t.extensions?i.concat([t.extensions]):i})}static create(e={}){let t=Mo.resolve(e.extensions||[],new Map),r=e.doc instanceof fe?e.doc:fe.of((e.doc||"").split(t.staticFacet(pe.lineSeparator)||Ha)),i=e.selection?e.selection instanceof P?e.selection:P.single(e.selection.anchor,e.selection.head):P.single(0);return BO(i,r.length),t.staticFacet(nc)||(i=i.asSingle()),new pe(t,r,i,t.dynamicSlots.map(()=>null),(s,o)=>o.create(s),null)}get tabSize(){return this.facet(pe.tabSize)}get lineBreak(){return this.facet(pe.lineSeparator)||`
`}get readOnly(){return this.facet(KO)}phrase(e,...t){for(let r of this.facet(pe.phrases))if(Object.prototype.hasOwnProperty.call(r,e)){e=r[e];break}return t.length&&(e=e.replace(/\$(\$|\d*)/g,(r,i)=>{if(i=="$")return"$";let s=+(i||1);return!s||s>t.length?r:t[s-1]})),e}languageDataAt(e,t,r=-1){let i=[];for(let s of this.facet(NO))for(let o of s(this,t,r))Object.prototype.hasOwnProperty.call(o,e)&&i.push(o[e]);return i}charCategorizer(e){return NS(this.languageDataAt("wordChars",e).join(""))}wordAt(e){let{text:t,from:r,length:i}=this.doc.lineAt(e),s=this.charCategorizer(e),o=e-r,l=e-r;for(;o>0;){let a=Je(t,o,!1);if(s(t.slice(a,o))!=Le.Word)break;o=a}for(;l<i;){let a=Je(t,l);if(s(t.slice(l,a))!=Le.Word)break;l=a}return o==l?null:P.range(o+r,l+r)}}pe.allowMultipleSelections=nc;pe.tabSize=z.define({combine:n=>n.length?n[0]:4});pe.lineSeparator=UO;pe.readOnly=KO;pe.phrases=z.define({compare(n,e){let t=Object.keys(n),r=Object.keys(e);return t.length==r.length&&t.every(i=>n[i]==e[i])}});pe.languageData=NO;pe.changeFilter=GO;pe.transactionFilter=FO;pe.transactionExtender=HO;Sl.reconfigure=te.define();function wn(n,e,t={}){let r={};for(let i of n)for(let s of Object.keys(i)){let o=i[s],l=r[s];if(l===void 0)r[s]=o;else if(!(l===o||o===void 0))if(Object.hasOwnProperty.call(t,s))r[s]=t[s](l,o);else throw new Error("Config merge conflict for field "+s)}for(let i in e)r[i]===void 0&&(r[i]=e[i]);return r}class kr{eq(e){return this==e}range(e,t=e){return sc.create(e,t,this)}}kr.prototype.startSide=kr.prototype.endSide=0;kr.prototype.point=!1;kr.prototype.mapMode=Ke.TrackDel;let sc=class tm{constructor(e,t,r){this.from=e,this.to=t,this.value=r}static create(e,t,r){return new tm(e,t,r)}};function oc(n,e){return n.from-e.from||n.value.startSide-e.value.startSide}class bh{constructor(e,t,r,i){this.from=e,this.to=t,this.value=r,this.maxPoint=i}get length(){return this.to[this.to.length-1]}findIndex(e,t,r,i=0){let s=r?this.to:this.from;for(let o=i,l=s.length;;){if(o==l)return o;let a=o+l>>1,h=s[a]-e||(r?this.value[a].endSide:this.value[a].startSide)-t;if(a==o)return h>=0?o:l;h>=0?l=a:o=a+1}}between(e,t,r,i){for(let s=this.findIndex(t,-1e9,!0),o=this.findIndex(r,1e9,!1,s);s<o;s++)if(i(this.from[s]+e,this.to[s]+e,this.value[s])===!1)return!1}map(e,t){let r=[],i=[],s=[],o=-1,l=-1;for(let a=0;a<this.value.length;a++){let h=this.value[a],c=this.from[a]+e,f=this.to[a]+e,u,d;if(c==f){let p=t.mapPos(c,h.startSide,h.mapMode);if(p==null||(u=d=p,h.startSide!=h.endSide&&(d=t.mapPos(c,h.endSide),d<u)))continue}else if(u=t.mapPos(c,h.startSide),d=t.mapPos(f,h.endSide),u>d||u==d&&h.startSide>0&&h.endSide<=0)continue;(d-u||h.endSide-h.startSide)<0||(o<0&&(o=u),h.point&&(l=Math.max(l,d-u)),r.push(h),i.push(u-o),s.push(d-o))}return{mapped:r.length?new bh(i,s,r,l):null,pos:o}}}class de{constructor(e,t,r,i){this.chunkPos=e,this.chunk=t,this.nextLayer=r,this.maxPoint=i}static create(e,t,r,i){return new de(e,t,r,i)}get length(){let e=this.chunk.length-1;return e<0?0:Math.max(this.chunkEnd(e),this.nextLayer.length)}get size(){if(this.isEmpty)return 0;let e=this.nextLayer.size;for(let t of this.chunk)e+=t.value.length;return e}chunkEnd(e){return this.chunkPos[e]+this.chunk[e].length}update(e){let{add:t=[],sort:r=!1,filterFrom:i=0,filterTo:s=this.length}=e,o=e.filter;if(t.length==0&&!o)return this;if(r&&(t=t.slice().sort(oc)),this.isEmpty)return t.length?de.of(t):this;let l=new nm(this,null,-1).goto(0),a=0,h=[],c=new qn;for(;l.value||a<t.length;)if(a<t.length&&(l.from-t[a].from||l.startSide-t[a].value.startSide)>=0){let f=t[a++];c.addInner(f.from,f.to,f.value)||h.push(f)}else l.rangeIndex==1&&l.chunkIndex<this.chunk.length&&(a==t.length||this.chunkEnd(l.chunkIndex)<t[a].from)&&(!o||i>this.chunkEnd(l.chunkIndex)||s<this.chunkPos[l.chunkIndex])&&c.addChunk(this.chunkPos[l.chunkIndex],this.chunk[l.chunkIndex])?l.nextChunk():((!o||i>l.to||s<l.from||o(l.from,l.to,l.value))&&(c.addInner(l.from,l.to,l.value)||h.push(sc.create(l.from,l.to,l.value))),l.next());return c.finishInner(this.nextLayer.isEmpty&&!h.length?de.empty:this.nextLayer.update({add:h,filter:o,filterFrom:i,filterTo:s}))}map(e){if(e.empty||this.isEmpty)return this;let t=[],r=[],i=-1;for(let o=0;o<this.chunk.length;o++){let l=this.chunkPos[o],a=this.chunk[o],h=e.touchesRange(l,l+a.length);if(h===!1)i=Math.max(i,a.maxPoint),t.push(a),r.push(e.mapPos(l));else if(h===!0){let{mapped:c,pos:f}=a.map(l,e);c&&(i=Math.max(i,c.maxPoint),t.push(c),r.push(f))}}let s=this.nextLayer.map(e);return t.length==0?s:new de(r,t,s||de.empty,i)}between(e,t,r){if(!this.isEmpty){for(let i=0;i<this.chunk.length;i++){let s=this.chunkPos[i],o=this.chunk[i];if(t>=s&&e<=s+o.length&&o.between(s,e-s,t-s,r)===!1)return}this.nextLayer.between(e,t,r)}}iter(e=0){return os.from([this]).goto(e)}get isEmpty(){return this.nextLayer==this}static iter(e,t=0){return os.from(e).goto(t)}static compare(e,t,r,i,s=-1){let o=e.filter(f=>f.maxPoint>0||!f.isEmpty&&f.maxPoint>=s),l=t.filter(f=>f.maxPoint>0||!f.isEmpty&&f.maxPoint>=s),a=ru(o,l,r),h=new Qi(o,a,s),c=new Qi(l,a,s);r.iterGaps((f,u,d)=>iu(h,f,c,u,d,i)),r.empty&&r.length==0&&iu(h,0,c,0,0,i)}static eq(e,t,r=0,i){i==null&&(i=999999999);let s=e.filter(c=>!c.isEmpty&&t.indexOf(c)<0),o=t.filter(c=>!c.isEmpty&&e.indexOf(c)<0);if(s.length!=o.length)return!1;if(!s.length)return!0;let l=ru(s,o),a=new Qi(s,l,0).goto(r),h=new Qi(o,l,0).goto(r);for(;;){if(a.to!=h.to||!lc(a.active,h.active)||a.point&&(!h.point||!a.point.eq(h.point)))return!1;if(a.to>i)return!0;a.next(),h.next()}}static spans(e,t,r,i,s=-1){let o=new Qi(e,null,s).goto(t),l=t,a=o.openStart;for(;;){let h=Math.min(o.to,r);if(o.point){let c=o.activeForPoint(o.to),f=o.pointFrom<t?c.length+1:o.point.startSide<0?c.length:Math.min(c.length,a);i.point(l,h,o.point,c,f,o.pointRank),a=Math.min(o.openEnd(h),c.length)}else h>l&&(i.span(l,h,o.active,a),a=o.openEnd(h));if(o.to>r)return a+(o.point&&o.to>r?1:0);l=o.to,o.next()}}static of(e,t=!1){let r=new qn;for(let i of e instanceof sc?[e]:t?US(e):e)r.add(i.from,i.to,i.value);return r.finish()}static join(e){if(!e.length)return de.empty;let t=e[e.length-1];for(let r=e.length-2;r>=0;r--)for(let i=e[r];i!=de.empty;i=i.nextLayer)t=new de(i.chunkPos,i.chunk,t,Math.max(i.maxPoint,t.maxPoint));return t}}de.empty=new de([],[],null,-1);function US(n){if(n.length>1)for(let e=n[0],t=1;t<n.length;t++){let r=n[t];if(oc(e,r)>0)return n.slice().sort(oc);e=r}return n}de.empty.nextLayer=de.empty;class qn{finishChunk(e){this.chunks.push(new bh(this.from,this.to,this.value,this.maxPoint)),this.chunkPos.push(this.chunkStart),this.chunkStart=-1,this.setMaxPoint=Math.max(this.setMaxPoint,this.maxPoint),this.maxPoint=-1,e&&(this.from=[],this.to=[],this.value=[])}constructor(){this.chunks=[],this.chunkPos=[],this.chunkStart=-1,this.last=null,this.lastFrom=-1e9,this.lastTo=-1e9,this.from=[],this.to=[],this.value=[],this.maxPoint=-1,this.setMaxPoint=-1,this.nextLayer=null}add(e,t,r){this.addInner(e,t,r)||(this.nextLayer||(this.nextLayer=new qn)).add(e,t,r)}addInner(e,t,r){let i=e-this.lastTo||r.startSide-this.last.endSide;if(i<=0&&(e-this.lastFrom||r.startSide-this.last.startSide)<0)throw new Error("Ranges must be added sorted by `from` position and `startSide`");return i<0?!1:(this.from.length==250&&this.finishChunk(!0),this.chunkStart<0&&(this.chunkStart=e),this.from.push(e-this.chunkStart),this.to.push(t-this.chunkStart),this.last=r,this.lastFrom=e,this.lastTo=t,this.value.push(r),r.point&&(this.maxPoint=Math.max(this.maxPoint,t-e)),!0)}addChunk(e,t){if((e-this.lastTo||t.value[0].startSide-this.last.endSide)<0)return!1;this.from.length&&this.finishChunk(!0),this.setMaxPoint=Math.max(this.setMaxPoint,t.maxPoint),this.chunks.push(t),this.chunkPos.push(e);let r=t.value.length-1;return this.last=t.value[r],this.lastFrom=t.from[r]+e,this.lastTo=t.to[r]+e,!0}finish(){return this.finishInner(de.empty)}finishInner(e){if(this.from.length&&this.finishChunk(!1),this.chunks.length==0)return e;let t=de.create(this.chunkPos,this.chunks,this.nextLayer?this.nextLayer.finishInner(e):e,this.setMaxPoint);return this.from=null,t}}function ru(n,e,t){let r=new Map;for(let s of n)for(let o=0;o<s.chunk.length;o++)s.chunk[o].maxPoint<=0&&r.set(s.chunk[o],s.chunkPos[o]);let i=new Set;for(let s of e)for(let o=0;o<s.chunk.length;o++){let l=r.get(s.chunk[o]);l!=null&&(t?t.mapPos(l):l)==s.chunkPos[o]&&!(t!=null&&t.touchesRange(l,l+s.chunk[o].length))&&i.add(s.chunk[o])}return i}class nm{constructor(e,t,r,i=0){this.layer=e,this.skip=t,this.minPoint=r,this.rank=i}get startSide(){return this.value?this.value.startSide:0}get endSide(){return this.value?this.value.endSide:0}goto(e,t=-1e9){return this.chunkIndex=this.rangeIndex=0,this.gotoInner(e,t,!1),this}gotoInner(e,t,r){for(;this.chunkIndex<this.layer.chunk.length;){let i=this.layer.chunk[this.chunkIndex];if(!(this.skip&&this.skip.has(i)||this.layer.chunkEnd(this.chunkIndex)<e||i.maxPoint<this.minPoint))break;this.chunkIndex++,r=!1}if(this.chunkIndex<this.layer.chunk.length){let i=this.layer.chunk[this.chunkIndex].findIndex(e-this.layer.chunkPos[this.chunkIndex],t,!0);(!r||this.rangeIndex<i)&&this.setRangeIndex(i)}this.next()}forward(e,t){(this.to-e||this.endSide-t)<0&&this.gotoInner(e,t,!0)}next(){for(;;)if(this.chunkIndex==this.layer.chunk.length){this.from=this.to=1e9,this.value=null;break}else{let e=this.layer.chunkPos[this.chunkIndex],t=this.layer.chunk[this.chunkIndex],r=e+t.from[this.rangeIndex];if(this.from=r,this.to=e+t.to[this.rangeIndex],this.value=t.value[this.rangeIndex],this.setRangeIndex(this.rangeIndex+1),this.minPoint<0||this.value.point&&this.to-this.from>=this.minPoint)break}}setRangeIndex(e){if(e==this.layer.chunk[this.chunkIndex].value.length){if(this.chunkIndex++,this.skip)for(;this.chunkIndex<this.layer.chunk.length&&this.skip.has(this.layer.chunk[this.chunkIndex]);)this.chunkIndex++;this.rangeIndex=0}else this.rangeIndex=e}nextChunk(){this.chunkIndex++,this.rangeIndex=0,this.next()}compare(e){return this.from-e.from||this.startSide-e.startSide||this.rank-e.rank||this.to-e.to||this.endSide-e.endSide}}class os{constructor(e){this.heap=e}static from(e,t=null,r=-1){let i=[];for(let s=0;s<e.length;s++)for(let o=e[s];!o.isEmpty;o=o.nextLayer)o.maxPoint>=r&&i.push(new nm(o,t,r,s));return i.length==1?i[0]:new os(i)}get startSide(){return this.value?this.value.startSide:0}goto(e,t=-1e9){for(let r of this.heap)r.goto(e,t);for(let r=this.heap.length>>1;r>=0;r--)na(this.heap,r);return this.next(),this}forward(e,t){for(let r of this.heap)r.forward(e,t);for(let r=this.heap.length>>1;r>=0;r--)na(this.heap,r);(this.to-e||this.value.endSide-t)<0&&this.next()}next(){if(this.heap.length==0)this.from=this.to=1e9,this.value=null,this.rank=-1;else{let e=this.heap[0];this.from=e.from,this.to=e.to,this.value=e.value,this.rank=e.rank,e.value&&e.next(),na(this.heap,0)}}}function na(n,e){for(let t=n[e];;){let r=(e<<1)+1;if(r>=n.length)break;let i=n[r];if(r+1<n.length&&i.compare(n[r+1])>=0&&(i=n[r+1],r++),t.compare(i)<0)break;n[r]=t,n[e]=i,e=r}}class Qi{constructor(e,t,r){this.minPoint=r,this.active=[],this.activeTo=[],this.activeRank=[],this.minActive=-1,this.point=null,this.pointFrom=0,this.pointRank=0,this.to=-1e9,this.endSide=0,this.openStart=-1,this.cursor=os.from(e,t,r)}goto(e,t=-1e9){return this.cursor.goto(e,t),this.active.length=this.activeTo.length=this.activeRank.length=0,this.minActive=-1,this.to=e,this.endSide=t,this.openStart=-1,this.next(),this}forward(e,t){for(;this.minActive>-1&&(this.activeTo[this.minActive]-e||this.active[this.minActive].endSide-t)<0;)this.removeActive(this.minActive);this.cursor.forward(e,t)}removeActive(e){qs(this.active,e),qs(this.activeTo,e),qs(this.activeRank,e),this.minActive=su(this.active,this.activeTo)}addActive(e){let t=0,{value:r,to:i,rank:s}=this.cursor;for(;t<this.activeRank.length&&(s-this.activeRank[t]||i-this.activeTo[t])>0;)t++;Vs(this.active,t,r),Vs(this.activeTo,t,i),Vs(this.activeRank,t,s),e&&Vs(e,t,this.cursor.from),this.minActive=su(this.active,this.activeTo)}next(){let e=this.to,t=this.point;this.point=null;let r=this.openStart<0?[]:null;for(;;){let i=this.minActive;if(i>-1&&(this.activeTo[i]-this.cursor.from||this.active[i].endSide-this.cursor.startSide)<0){if(this.activeTo[i]>e){this.to=this.activeTo[i],this.endSide=this.active[i].endSide;break}this.removeActive(i),r&&qs(r,i)}else if(this.cursor.value)if(this.cursor.from>e){this.to=this.cursor.from,this.endSide=this.cursor.startSide;break}else{let s=this.cursor.value;if(!s.point)this.addActive(r),this.cursor.next();else if(t&&this.cursor.to==this.to&&this.cursor.from<this.cursor.to)this.cursor.next();else{this.point=s,this.pointFrom=this.cursor.from,this.pointRank=this.cursor.rank,this.to=this.cursor.to,this.endSide=s.endSide,this.cursor.next(),this.forward(this.to,this.endSide);break}}else{this.to=this.endSide=1e9;break}}if(r){this.openStart=0;for(let i=r.length-1;i>=0&&r[i]<e;i--)this.openStart++}}activeForPoint(e){if(!this.active.length)return this.active;let t=[];for(let r=this.active.length-1;r>=0&&!(this.activeRank[r]<this.pointRank);r--)(this.activeTo[r]>e||this.activeTo[r]==e&&this.active[r].endSide>=this.point.endSide)&&t.push(this.active[r]);return t.reverse()}openEnd(e){let t=0;for(let r=this.activeTo.length-1;r>=0&&this.activeTo[r]>e;r--)t++;return t}}function iu(n,e,t,r,i,s){n.goto(e),t.goto(r);let o=r+i,l=r,a=r-e;for(;;){let h=n.to+a-t.to,c=h||n.endSide-t.endSide,f=c<0?n.to+a:t.to,u=Math.min(f,o);if(n.point||t.point?n.point&&t.point&&(n.point==t.point||n.point.eq(t.point))&&lc(n.activeForPoint(n.to),t.activeForPoint(t.to))||s.comparePoint(l,u,n.point,t.point):u>l&&!lc(n.active,t.active)&&s.compareRange(l,u,n.active,t.active),f>o)break;(h||n.openEnd!=t.openEnd)&&s.boundChange&&s.boundChange(f),l=f,c<=0&&n.next(),c>=0&&t.next()}}function lc(n,e){if(n.length!=e.length)return!1;for(let t=0;t<n.length;t++)if(n[t]!=e[t]&&!n[t].eq(e[t]))return!1;return!0}function qs(n,e){for(let t=e,r=n.length-1;t<r;t++)n[t]=n[t+1];n.pop()}function Vs(n,e,t){for(let r=n.length-1;r>=e;r--)n[r+1]=n[r];n[e]=t}function su(n,e){let t=-1,r=1e9;for(let i=0;i<e.length;i++)(e[i]-r||n[i].endSide-n[t].endSide)<0&&(t=i,r=e[i]);return t}function pi(n,e,t=n.length){let r=0;for(let i=0;i<t&&i<n.length;)n.charCodeAt(i)==9?(r+=e-r%e,i++):(r++,i=Je(n,i));return r}function ac(n,e,t,r){for(let i=0,s=0;;){if(s>=e)return i;if(i==n.length)break;s+=n.charCodeAt(i)==9?t-s%t:1,i=Je(n,i)}return r===!0?-1:n.length}const cc="ͼ",ou=typeof Symbol>"u"?"__"+cc:Symbol.for(cc),hc=typeof Symbol>"u"?"__styleSet"+Math.floor(Math.random()*1e8):Symbol("styleSet"),lu=typeof globalThis<"u"?globalThis:typeof window<"u"?window:{};class lr{constructor(e,t){this.rules=[];let{finish:r}=t||{};function i(o){return/^@/.test(o)?[o]:o.split(/,\s*/)}function s(o,l,a,h){let c=[],f=/^@(\w+)\b/.exec(o[0]),u=f&&f[1]=="keyframes";if(f&&l==null)return a.push(o[0]+";");for(let d in l){let p=l[d];if(/&/.test(d))s(d.split(/,\s*/).map(O=>o.map(m=>O.replace(/&/,m))).reduce((O,m)=>O.concat(m)),p,a);else if(p&&typeof p=="object"){if(!f)throw new RangeError("The value of a property ("+d+") should be a primitive value.");s(i(d),p,c,u)}else p!=null&&c.push(d.replace(/_.*/,"").replace(/[A-Z]/g,O=>"-"+O.toLowerCase())+": "+p+";")}(c.length||u)&&a.push((r&&!f&&!h?o.map(r):o).join(", ")+" {"+c.join(" ")+"}")}for(let o in e)s(i(o),e[o],this.rules)}getRules(){return this.rules.join(`
`)}static newName(){let e=lu[ou]||1;return lu[ou]=e+1,cc+e.toString(36)}static mount(e,t,r){let i=e[hc],s=r&&r.nonce;i?s&&i.setNonce(s):i=new GS(e,s),i.mount(Array.isArray(t)?t:[t],e)}}let au=new Map;class GS{constructor(e,t){let r=e.ownerDocument||e,i=r.defaultView;if(!e.head&&e.adoptedStyleSheets&&i.CSSStyleSheet){let s=au.get(r);if(s)return e[hc]=s;this.sheet=new i.CSSStyleSheet,au.set(r,this)}else this.styleTag=r.createElement("style"),t&&this.styleTag.setAttribute("nonce",t);this.modules=[],e[hc]=this}mount(e,t){let r=this.sheet,i=0,s=0;for(let o=0;o<e.length;o++){let l=e[o],a=this.modules.indexOf(l);if(a<s&&a>-1&&(this.modules.splice(a,1),s--,a=-1),a==-1){if(this.modules.splice(s++,0,l),r)for(let h=0;h<l.rules.length;h++)r.insertRule(l.rules[h],i++)}else{for(;s<a;)i+=this.modules[s++].rules.length;i+=l.rules.length,s++}}if(r)t.adoptedStyleSheets.indexOf(this.sheet)<0&&(t.adoptedStyleSheets=[this.sheet,...t.adoptedStyleSheets]);else{let o="";for(let a=0;a<this.modules.length;a++)o+=this.modules[a].getRules()+`
`;this.styleTag.textContent=o;let l=t.head||t;this.styleTag.parentNode!=l&&l.insertBefore(this.styleTag,l.firstChild)}}setNonce(e){this.styleTag&&this.styleTag.getAttribute("nonce")!=e&&this.styleTag.setAttribute("nonce",e)}}var ar={8:"Backspace",9:"Tab",10:"Enter",12:"NumLock",13:"Enter",16:"Shift",17:"Control",18:"Alt",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",44:"PrintScreen",45:"Insert",46:"Delete",59:";",61:"=",91:"Meta",92:"Meta",106:"*",107:"+",108:",",109:"-",110:".",111:"/",144:"NumLock",145:"ScrollLock",160:"Shift",161:"Shift",162:"Control",163:"Control",164:"Alt",165:"Alt",173:"-",186:";",187:"=",188:",",189:"-",190:".",191:"/",192:"`",219:"[",220:"\\",221:"]",222:"'"},ls={48:")",49:"!",50:"@",51:"#",52:"$",53:"%",54:"^",55:"&",56:"*",57:"(",59:":",61:"+",173:"_",186:":",187:"+",188:"<",189:"_",190:">",191:"?",192:"~",219:"{",220:"|",221:"}",222:'"'},FS=typeof navigator<"u"&&/Mac/.test(navigator.platform),HS=typeof navigator<"u"&&/MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent);for(var He=0;He<10;He++)ar[48+He]=ar[96+He]=String(He);for(var He=1;He<=24;He++)ar[He+111]="F"+He;for(var He=65;He<=90;He++)ar[He]=String.fromCharCode(He+32),ls[He]=String.fromCharCode(He);for(var ra in ar)ls.hasOwnProperty(ra)||(ls[ra]=ar[ra]);function KS(n){var e=FS&&n.metaKey&&n.shiftKey&&!n.ctrlKey&&!n.altKey||HS&&n.shiftKey&&n.key&&n.key.length==1||n.key=="Unidentified",t=!e&&n.key||(n.shiftKey?ls:ar)[n.keyCode]||n.key||"Unidentified";return t=="Esc"&&(t="Escape"),t=="Del"&&(t="Delete"),t=="Left"&&(t="ArrowLeft"),t=="Up"&&(t="ArrowUp"),t=="Right"&&(t="ArrowRight"),t=="Down"&&(t="ArrowDown"),t}function xe(){var n=arguments[0];typeof n=="string"&&(n=document.createElement(n));var e=1,t=arguments[1];if(t&&typeof t=="object"&&t.nodeType==null&&!Array.isArray(t)){for(var r in t)if(Object.prototype.hasOwnProperty.call(t,r)){var i=t[r];typeof i=="string"?n.setAttribute(r,i):i!=null&&(n[r]=i)}e++}for(;e<arguments.length;e++)rm(n,arguments[e]);return n}function rm(n,e){if(typeof e=="string")n.appendChild(document.createTextNode(e));else if(e!=null)if(e.nodeType!=null)n.appendChild(e);else if(Array.isArray(e))for(var t=0;t<e.length;t++)rm(n,e[t]);else throw new RangeError("Unsupported child node: "+e)}function as(n){let e;return n.nodeType==11?e=n.getSelection?n:n.ownerDocument:e=n,e.getSelection()}function fc(n,e){return e?n==e||n.contains(e.nodeType!=1?e.parentNode:e):!1}function uo(n,e){if(!e.anchorNode)return!1;try{return fc(n,e.anchorNode)}catch{return!1}}function cs(n){return n.nodeType==3?$r(n,0,n.nodeValue.length).getClientRects():n.nodeType==1?n.getClientRects():[]}function Ii(n,e,t,r){return t?cu(n,e,t,r,-1)||cu(n,e,t,r,1):!1}function Pr(n){for(var e=0;;e++)if(n=n.previousSibling,!n)return e}function Zo(n){return n.nodeType==1&&/^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(n.nodeName)}function cu(n,e,t,r,i){for(;;){if(n==t&&e==r)return!0;if(e==(i<0?0:Qn(n))){if(n.nodeName=="DIV")return!1;let s=n.parentNode;if(!s||s.nodeType!=1)return!1;e=Pr(n)+(i<0?0:1),n=s}else if(n.nodeType==1){if(n=n.childNodes[e+(i<0?-1:0)],n.nodeType==1&&n.contentEditable=="false")return!1;e=i<0?Qn(n):0}else return!1}}function Qn(n){return n.nodeType==3?n.nodeValue.length:n.childNodes.length}function xl(n,e){let t=e?n.left:n.right;return{left:t,right:t,top:n.top,bottom:n.bottom}}function JS(n){let e=n.visualViewport;return e?{left:0,right:e.width,top:0,bottom:e.height}:{left:0,right:n.innerWidth,top:0,bottom:n.innerHeight}}function im(n,e){let t=e.width/n.offsetWidth,r=e.height/n.offsetHeight;return(t>.995&&t<1.005||!isFinite(t)||Math.abs(e.width-n.offsetWidth)<1)&&(t=1),(r>.995&&r<1.005||!isFinite(r)||Math.abs(e.height-n.offsetHeight)<1)&&(r=1),{scaleX:t,scaleY:r}}function ex(n,e,t,r,i,s,o,l){let a=n.ownerDocument,h=a.defaultView||window;for(let c=n,f=!1;c&&!f;)if(c.nodeType==1){let u,d=c==a.body,p=1,O=1;if(d)u=JS(h);else{if(/^(fixed|sticky)$/.test(getComputedStyle(c).position)&&(f=!0),c.scrollHeight<=c.clientHeight&&c.scrollWidth<=c.clientWidth){c=c.assignedSlot||c.parentNode;continue}let S=c.getBoundingClientRect();({scaleX:p,scaleY:O}=im(c,S)),u={left:S.left,right:S.left+c.clientWidth*p,top:S.top,bottom:S.top+c.clientHeight*O}}let m=0,y=0;if(i=="nearest")e.top<u.top?(y=e.top-(u.top+o),t>0&&e.bottom>u.bottom+y&&(y=e.bottom-u.bottom+o)):e.bottom>u.bottom&&(y=e.bottom-u.bottom+o,t<0&&e.top-y<u.top&&(y=e.top-(u.top+o)));else{let S=e.bottom-e.top,Q=u.bottom-u.top;y=(i=="center"&&S<=Q?e.top+S/2-Q/2:i=="start"||i=="center"&&t<0?e.top-o:e.bottom-Q+o)-u.top}if(r=="nearest"?e.left<u.left?(m=e.left-(u.left+s),t>0&&e.right>u.right+m&&(m=e.right-u.right+s)):e.right>u.right&&(m=e.right-u.right+s,t<0&&e.left<u.left+m&&(m=e.left-(u.left+s))):m=(r=="center"?e.left+(e.right-e.left)/2-(u.right-u.left)/2:r=="start"==l?e.left-s:e.right-(u.right-u.left)+s)-u.left,m||y)if(d)h.scrollBy(m,y);else{let S=0,Q=0;if(y){let w=c.scrollTop;c.scrollTop+=y/O,Q=(c.scrollTop-w)*O}if(m){let w=c.scrollLeft;c.scrollLeft+=m/p,S=(c.scrollLeft-w)*p}e={left:e.left-S,top:e.top-Q,right:e.right-S,bottom:e.bottom-Q},S&&Math.abs(S-m)<1&&(r="nearest"),Q&&Math.abs(Q-y)<1&&(i="nearest")}if(d)break;(e.top<u.top||e.bottom>u.bottom||e.left<u.left||e.right>u.right)&&(e={left:Math.max(e.left,u.left),right:Math.min(e.right,u.right),top:Math.max(e.top,u.top),bottom:Math.min(e.bottom,u.bottom)}),c=c.assignedSlot||c.parentNode}else if(c.nodeType==11)c=c.host;else break}function tx(n){let e=n.ownerDocument,t,r;for(let i=n.parentNode;i&&!(i==e.body||t&&r);)if(i.nodeType==1)!r&&i.scrollHeight>i.clientHeight&&(r=i),!t&&i.scrollWidth>i.clientWidth&&(t=i),i=i.assignedSlot||i.parentNode;else if(i.nodeType==11)i=i.host;else break;return{x:t,y:r}}class nx{constructor(){this.anchorNode=null,this.anchorOffset=0,this.focusNode=null,this.focusOffset=0}eq(e){return this.anchorNode==e.anchorNode&&this.anchorOffset==e.anchorOffset&&this.focusNode==e.focusNode&&this.focusOffset==e.focusOffset}setRange(e){let{anchorNode:t,focusNode:r}=e;this.set(t,Math.min(e.anchorOffset,t?Qn(t):0),r,Math.min(e.focusOffset,r?Qn(r):0))}set(e,t,r,i){this.anchorNode=e,this.anchorOffset=t,this.focusNode=r,this.focusOffset=i}}let Ar=null;function sm(n){if(n.setActive)return n.setActive();if(Ar)return n.focus(Ar);let e=[];for(let t=n;t&&(e.push(t,t.scrollTop,t.scrollLeft),t!=t.ownerDocument);t=t.parentNode);if(n.focus(Ar==null?{get preventScroll(){return Ar={preventScroll:!0},!0}}:void 0),!Ar){Ar=!1;for(let t=0;t<e.length;){let r=e[t++],i=e[t++],s=e[t++];r.scrollTop!=i&&(r.scrollTop=i),r.scrollLeft!=s&&(r.scrollLeft=s)}}}let hu;function $r(n,e,t=e){let r=hu||(hu=document.createRange());return r.setEnd(n,t),r.setStart(n,e),r}function Hr(n,e,t,r){let i={key:e,code:e,keyCode:t,which:t,cancelable:!0};r&&({altKey:i.altKey,ctrlKey:i.ctrlKey,shiftKey:i.shiftKey,metaKey:i.metaKey}=r);let s=new KeyboardEvent("keydown",i);s.synthetic=!0,n.dispatchEvent(s);let o=new KeyboardEvent("keyup",i);return o.synthetic=!0,n.dispatchEvent(o),s.defaultPrevented||o.defaultPrevented}function rx(n){for(;n;){if(n&&(n.nodeType==9||n.nodeType==11&&n.host))return n;n=n.assignedSlot||n.parentNode}return null}function om(n){for(;n.attributes.length;)n.removeAttributeNode(n.attributes[0])}function ix(n,e){let t=e.focusNode,r=e.focusOffset;if(!t||e.anchorNode!=t||e.anchorOffset!=r)return!1;for(r=Math.min(r,Qn(t));;)if(r){if(t.nodeType!=1)return!1;let i=t.childNodes[r-1];i.contentEditable=="false"?r--:(t=i,r=Qn(t))}else{if(t==n)return!0;r=Pr(t),t=t.parentNode}}function lm(n){return n.scrollTop>Math.max(1,n.scrollHeight-n.clientHeight-4)}function am(n,e){for(let t=n,r=e;;){if(t.nodeType==3&&r>0)return{node:t,offset:r};if(t.nodeType==1&&r>0){if(t.contentEditable=="false")return null;t=t.childNodes[r-1],r=Qn(t)}else if(t.parentNode&&!Zo(t))r=Pr(t),t=t.parentNode;else return null}}function cm(n,e){for(let t=n,r=e;;){if(t.nodeType==3&&r<t.nodeValue.length)return{node:t,offset:r};if(t.nodeType==1&&r<t.childNodes.length){if(t.contentEditable=="false")return null;t=t.childNodes[r],r=0}else if(t.parentNode&&!Zo(t))r=Pr(t)+1,t=t.parentNode;else return null}}class rt{constructor(e,t,r=!0){this.node=e,this.offset=t,this.precise=r}static before(e,t){return new rt(e.parentNode,Pr(e),t)}static after(e,t){return new rt(e.parentNode,Pr(e)+1,t)}}const Sh=[];class we{constructor(){this.parent=null,this.dom=null,this.flags=2}get overrideDOMText(){return null}get posAtStart(){return this.parent?this.parent.posBefore(this):0}get posAtEnd(){return this.posAtStart+this.length}posBefore(e){let t=this.posAtStart;for(let r of this.children){if(r==e)return t;t+=r.length+r.breakAfter}throw new RangeError("Invalid child in posBefore")}posAfter(e){return this.posBefore(e)+e.length}sync(e,t){if(this.flags&2){let r=this.dom,i=null,s;for(let o of this.children){if(o.flags&7){if(!o.dom&&(s=i?i.nextSibling:r.firstChild)){let l=we.get(s);(!l||!l.parent&&l.canReuseDOM(o))&&o.reuseDOM(s)}o.sync(e,t),o.flags&=-8}if(s=i?i.nextSibling:r.firstChild,t&&!t.written&&t.node==r&&s!=o.dom&&(t.written=!0),o.dom.parentNode==r)for(;s&&s!=o.dom;)s=fu(s);else r.insertBefore(o.dom,s);i=o.dom}for(s=i?i.nextSibling:r.firstChild,s&&t&&t.node==r&&(t.written=!0);s;)s=fu(s)}else if(this.flags&1)for(let r of this.children)r.flags&7&&(r.sync(e,t),r.flags&=-8)}reuseDOM(e){}localPosFromDOM(e,t){let r;if(e==this.dom)r=this.dom.childNodes[t];else{let i=Qn(e)==0?0:t==0?-1:1;for(;;){let s=e.parentNode;if(s==this.dom)break;i==0&&s.firstChild!=s.lastChild&&(e==s.firstChild?i=-1:i=1),e=s}i<0?r=e:r=e.nextSibling}if(r==this.dom.firstChild)return 0;for(;r&&!we.get(r);)r=r.nextSibling;if(!r)return this.length;for(let i=0,s=0;;i++){let o=this.children[i];if(o.dom==r)return s;s+=o.length+o.breakAfter}}domBoundsAround(e,t,r=0){let i=-1,s=-1,o=-1,l=-1;for(let a=0,h=r,c=r;a<this.children.length;a++){let f=this.children[a],u=h+f.length;if(h<e&&u>t)return f.domBoundsAround(e,t,h);if(u>=e&&i==-1&&(i=a,s=h),h>t&&f.dom.parentNode==this.dom){o=a,l=c;break}c=u,h=u+f.breakAfter}return{from:s,to:l<0?r+this.length:l,startDOM:(i?this.children[i-1].dom.nextSibling:null)||this.dom.firstChild,endDOM:o<this.children.length&&o>=0?this.children[o].dom:null}}markDirty(e=!1){this.flags|=2,this.markParentsDirty(e)}markParentsDirty(e){for(let t=this.parent;t;t=t.parent){if(e&&(t.flags|=2),t.flags&1)return;t.flags|=1,e=!1}}setParent(e){this.parent!=e&&(this.parent=e,this.flags&7&&this.markParentsDirty(!0))}setDOM(e){this.dom!=e&&(this.dom&&(this.dom.cmView=null),this.dom=e,e.cmView=this)}get rootView(){for(let e=this;;){let t=e.parent;if(!t)return e;e=t}}replaceChildren(e,t,r=Sh){this.markDirty();for(let i=e;i<t;i++){let s=this.children[i];s.parent==this&&r.indexOf(s)<0&&s.destroy()}r.length<250?this.children.splice(e,t-e,...r):this.children=[].concat(this.children.slice(0,e),r,this.children.slice(t));for(let i=0;i<r.length;i++)r[i].setParent(this)}ignoreMutation(e){return!1}ignoreEvent(e){return!1}childCursor(e=this.length){return new hm(this.children,e,this.children.length)}childPos(e,t=1){return this.childCursor().findPos(e,t)}toString(){let e=this.constructor.name.replace("View","");return e+(this.children.length?"("+this.children.join()+")":this.length?"["+(e=="Text"?this.text:this.length)+"]":"")+(this.breakAfter?"#":"")}static get(e){return e.cmView}get isEditable(){return!0}get isWidget(){return!1}get isHidden(){return!1}merge(e,t,r,i,s,o){return!1}become(e){return!1}canReuseDOM(e){return e.constructor==this.constructor&&!((this.flags|e.flags)&8)}getSide(){return 0}destroy(){for(let e of this.children)e.parent==this&&e.destroy();this.parent=null}}we.prototype.breakAfter=0;function fu(n){let e=n.nextSibling;return n.parentNode.removeChild(n),e}class hm{constructor(e,t,r){this.children=e,this.pos=t,this.i=r,this.off=0}findPos(e,t=1){for(;;){if(e>this.pos||e==this.pos&&(t>0||this.i==0||this.children[this.i-1].breakAfter))return this.off=e-this.pos,this;let r=this.children[--this.i];this.pos-=r.length+r.breakAfter}}}function fm(n,e,t,r,i,s,o,l,a){let{children:h}=n,c=h.length?h[e]:null,f=s.length?s[s.length-1]:null,u=f?f.breakAfter:o;if(!(e==r&&c&&!o&&!u&&s.length<2&&c.merge(t,i,s.length?f:null,t==0,l,a))){if(r<h.length){let d=h[r];d&&(i<d.length||d.breakAfter&&(f!=null&&f.breakAfter))?(e==r&&(d=d.split(i),i=0),!u&&f&&d.merge(0,i,f,!0,0,a)?s[s.length-1]=d:((i||d.children.length&&!d.children[0].length)&&d.merge(0,i,null,!1,0,a),s.push(d))):d!=null&&d.breakAfter&&(f?f.breakAfter=1:o=1),r++}for(c&&(c.breakAfter=o,t>0&&(!o&&s.length&&c.merge(t,c.length,s[0],!1,l,0)?c.breakAfter=s.shift().breakAfter:(t<c.length||c.children.length&&c.children[c.children.length-1].length==0)&&c.merge(t,c.length,null,!1,l,0),e++));e<r&&s.length;)if(h[r-1].become(s[s.length-1]))r--,s.pop(),a=s.length?0:l;else if(h[e].become(s[0]))e++,s.shift(),l=s.length?0:a;else break;!s.length&&e&&r<h.length&&!h[e-1].breakAfter&&h[r].merge(0,0,h[e-1],!1,l,a)&&e--,(e<r||s.length)&&n.replaceChildren(e,r,s)}}function um(n,e,t,r,i,s){let o=n.childCursor(),{i:l,off:a}=o.findPos(t,1),{i:h,off:c}=o.findPos(e,-1),f=e-t;for(let u of r)f+=u.length;n.length+=f,fm(n,h,c,l,a,r,0,i,s)}let vt=typeof navigator<"u"?navigator:{userAgent:"",vendor:"",platform:""},uc=typeof document<"u"?document:{documentElement:{style:{}}};const dc=/Edge\/(\d+)/.exec(vt.userAgent),dm=/MSIE \d/.test(vt.userAgent),pc=/Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(vt.userAgent),Ql=!!(dm||pc||dc),uu=!Ql&&/gecko\/(\d+)/i.test(vt.userAgent),ia=!Ql&&/Chrome\/(\d+)/.exec(vt.userAgent),sx="webkitFontSmoothing"in uc.documentElement.style,pm=!Ql&&/Apple Computer/.test(vt.vendor),du=pm&&(/Mobile\/\w+/.test(vt.userAgent)||vt.maxTouchPoints>2);var j={mac:du||/Mac/.test(vt.platform),windows:/Win/.test(vt.platform),linux:/Linux|X11/.test(vt.platform),ie:Ql,ie_version:dm?uc.documentMode||6:pc?+pc[1]:dc?+dc[1]:0,gecko:uu,gecko_version:uu?+(/Firefox\/(\d+)/.exec(vt.userAgent)||[0,0])[1]:0,chrome:!!ia,chrome_version:ia?+ia[1]:0,ios:du,android:/Android\b/.test(vt.userAgent),safari:pm,webkit_version:sx?+(/\bAppleWebKit\/(\d+)/.exec(vt.userAgent)||[0,0])[1]:0,tabSize:uc.documentElement.style.tabSize!=null?"tab-size":"-moz-tab-size"};const ox=256;class Kt extends we{constructor(e){super(),this.text=e}get length(){return this.text.length}createDOM(e){this.setDOM(e||document.createTextNode(this.text))}sync(e,t){this.dom||this.createDOM(),this.dom.nodeValue!=this.text&&(t&&t.node==this.dom&&(t.written=!0),this.dom.nodeValue=this.text)}reuseDOM(e){e.nodeType==3&&this.createDOM(e)}merge(e,t,r){return this.flags&8||r&&(!(r instanceof Kt)||this.length-(t-e)+r.length>ox||r.flags&8)?!1:(this.text=this.text.slice(0,e)+(r?r.text:"")+this.text.slice(t),this.markDirty(),!0)}split(e){let t=new Kt(this.text.slice(e));return this.text=this.text.slice(0,e),this.markDirty(),t.flags|=this.flags&8,t}localPosFromDOM(e,t){return e==this.dom?t:t?this.text.length:0}domAtPos(e){return new rt(this.dom,e)}domBoundsAround(e,t,r){return{from:r,to:r+this.length,startDOM:this.dom,endDOM:this.dom.nextSibling}}coordsAt(e,t){return lx(this.dom,e,t)}}class Vn extends we{constructor(e,t=[],r=0){super(),this.mark=e,this.children=t,this.length=r;for(let i of t)i.setParent(this)}setAttrs(e){if(om(e),this.mark.class&&(e.className=this.mark.class),this.mark.attrs)for(let t in this.mark.attrs)e.setAttribute(t,this.mark.attrs[t]);return e}canReuseDOM(e){return super.canReuseDOM(e)&&!((this.flags|e.flags)&8)}reuseDOM(e){e.nodeName==this.mark.tagName.toUpperCase()&&(this.setDOM(e),this.flags|=6)}sync(e,t){this.dom?this.flags&4&&this.setAttrs(this.dom):this.setDOM(this.setAttrs(document.createElement(this.mark.tagName))),super.sync(e,t)}merge(e,t,r,i,s,o){return r&&(!(r instanceof Vn&&r.mark.eq(this.mark))||e&&s<=0||t<this.length&&o<=0)?!1:(um(this,e,t,r?r.children.slice():[],s-1,o-1),this.markDirty(),!0)}split(e){let t=[],r=0,i=-1,s=0;for(let l of this.children){let a=r+l.length;a>e&&t.push(r<e?l.split(e-r):l),i<0&&r>=e&&(i=s),r=a,s++}let o=this.length-e;return this.length=e,i>-1&&(this.children.length=i,this.markDirty()),new Vn(this.mark,t,o)}domAtPos(e){return Om(this,e)}coordsAt(e,t){return gm(this,e,t)}}function lx(n,e,t){let r=n.nodeValue.length;e>r&&(e=r);let i=e,s=e,o=0;e==0&&t<0||e==r&&t>=0?j.chrome||j.gecko||(e?(i--,o=1):s<r&&(s++,o=-1)):t<0?i--:s<r&&s++;let l=$r(n,i,s).getClientRects();if(!l.length)return null;let a=l[(o?o<0:t>=0)?0:l.length-1];return j.safari&&!o&&a.width==0&&(a=Array.prototype.find.call(l,h=>h.width)||a),o?xl(a,o<0):a||null}class nr extends we{static create(e,t,r){return new nr(e,t,r)}constructor(e,t,r){super(),this.widget=e,this.length=t,this.side=r,this.prevWidget=null}split(e){let t=nr.create(this.widget,this.length-e,this.side);return this.length-=e,t}sync(e){(!this.dom||!this.widget.updateDOM(this.dom,e))&&(this.dom&&this.prevWidget&&this.prevWidget.destroy(this.dom),this.prevWidget=null,this.setDOM(this.widget.toDOM(e)),this.widget.editable||(this.dom.contentEditable="false"))}getSide(){return this.side}merge(e,t,r,i,s,o){return r&&(!(r instanceof nr)||!this.widget.compare(r.widget)||e>0&&s<=0||t<this.length&&o<=0)?!1:(this.length=e+(r?r.length:0)+(this.length-t),!0)}become(e){return e instanceof nr&&e.side==this.side&&this.widget.constructor==e.widget.constructor?(this.widget.compare(e.widget)||this.markDirty(!0),this.dom&&!this.prevWidget&&(this.prevWidget=this.widget),this.widget=e.widget,this.length=e.length,!0):!1}ignoreMutation(){return!0}ignoreEvent(e){return this.widget.ignoreEvent(e)}get overrideDOMText(){if(this.length==0)return fe.empty;let e=this;for(;e.parent;)e=e.parent;let{view:t}=e,r=t&&t.state.doc,i=this.posAtStart;return r?r.slice(i,i+this.length):fe.empty}domAtPos(e){return(this.length?e==0:this.side>0)?rt.before(this.dom):rt.after(this.dom,e==this.length)}domBoundsAround(){return null}coordsAt(e,t){let r=this.widget.coordsAt(this.dom,e,t);if(r)return r;let i=this.dom.getClientRects(),s=null;if(!i.length)return null;let o=this.side?this.side<0:e>0;for(let l=o?i.length-1:0;s=i[l],!(e>0?l==0:l==i.length-1||s.top<s.bottom);l+=o?-1:1);return xl(s,!o)}get isEditable(){return!1}get isWidget(){return!0}get isHidden(){return this.widget.isHidden}destroy(){super.destroy(),this.dom&&this.widget.destroy(this.dom)}}class oi extends we{constructor(e){super(),this.side=e}get length(){return 0}merge(){return!1}become(e){return e instanceof oi&&e.side==this.side}split(){return new oi(this.side)}sync(){if(!this.dom){let e=document.createElement("img");e.className="cm-widgetBuffer",e.setAttribute("aria-hidden","true"),this.setDOM(e)}}getSide(){return this.side}domAtPos(e){return this.side>0?rt.before(this.dom):rt.after(this.dom)}localPosFromDOM(){return 0}domBoundsAround(){return null}coordsAt(e){return this.dom.getBoundingClientRect()}get overrideDOMText(){return fe.empty}get isHidden(){return!0}}Kt.prototype.children=nr.prototype.children=oi.prototype.children=Sh;function Om(n,e){let t=n.dom,{children:r}=n,i=0;for(let s=0;i<r.length;i++){let o=r[i],l=s+o.length;if(!(l==s&&o.getSide()<=0)){if(e>s&&e<l&&o.dom.parentNode==t)return o.domAtPos(e-s);if(e<=s)break;s=l}}for(let s=i;s>0;s--){let o=r[s-1];if(o.dom.parentNode==t)return o.domAtPos(o.length)}for(let s=i;s<r.length;s++){let o=r[s];if(o.dom.parentNode==t)return o.domAtPos(0)}return new rt(t,0)}function mm(n,e,t){let r,{children:i}=n;t>0&&e instanceof Vn&&i.length&&(r=i[i.length-1])instanceof Vn&&r.mark.eq(e.mark)?mm(r,e.children[0],t-1):(i.push(e),e.setParent(n)),n.length+=e.length}function gm(n,e,t){let r=null,i=-1,s=null,o=-1;function l(h,c){for(let f=0,u=0;f<h.children.length&&u<=c;f++){let d=h.children[f],p=u+d.length;p>=c&&(d.children.length?l(d,c-u):(!s||s.isHidden&&(t>0||cx(s,d)))&&(p>c||u==p&&d.getSide()>0)?(s=d,o=c-u):(u<c||u==p&&d.getSide()<0&&!d.isHidden)&&(r=d,i=c-u)),u=p}}l(n,e);let a=(t<0?r:s)||r||s;return a?a.coordsAt(Math.max(0,a==r?i:o),t):ax(n)}function ax(n){let e=n.dom.lastChild;if(!e)return n.dom.getBoundingClientRect();let t=cs(e);return t[t.length-1]||null}function cx(n,e){let t=n.coordsAt(0,1),r=e.coordsAt(0,1);return t&&r&&r.top<t.bottom}function Oc(n,e){for(let t in n)t=="class"&&e.class?e.class+=" "+n.class:t=="style"&&e.style?e.style+=";"+n.style:e[t]=n[t];return e}const pu=Object.create(null);function Xo(n,e,t){if(n==e)return!0;n||(n=pu),e||(e=pu);let r=Object.keys(n),i=Object.keys(e);if(r.length-(t&&r.indexOf(t)>-1?1:0)!=i.length-(t&&i.indexOf(t)>-1?1:0))return!1;for(let s of r)if(s!=t&&(i.indexOf(s)==-1||n[s]!==e[s]))return!1;return!0}function mc(n,e,t){let r=!1;if(e)for(let i in e)t&&i in t||(r=!0,i=="style"?n.style.cssText="":n.removeAttribute(i));if(t)for(let i in t)e&&e[i]==t[i]||(r=!0,i=="style"?n.style.cssText=t[i]:n.setAttribute(i,t[i]));return r}function hx(n){let e=Object.create(null);for(let t=0;t<n.attributes.length;t++){let r=n.attributes[t];e[r.name]=r.value}return e}class Bn{eq(e){return!1}updateDOM(e,t){return!1}compare(e){return this==e||this.constructor==e.constructor&&this.eq(e)}get estimatedHeight(){return-1}get lineBreaks(){return 0}ignoreEvent(e){return!0}coordsAt(e,t,r){return null}get isHidden(){return!1}get editable(){return!1}destroy(e){}}var ft=function(n){return n[n.Text=0]="Text",n[n.WidgetBefore=1]="WidgetBefore",n[n.WidgetAfter=2]="WidgetAfter",n[n.WidgetRange=3]="WidgetRange",n}(ft||(ft={}));class U extends kr{constructor(e,t,r,i){super(),this.startSide=e,this.endSide=t,this.widget=r,this.spec=i}get heightRelevant(){return!1}static mark(e){return new Ps(e)}static widget(e){let t=Math.max(-1e4,Math.min(1e4,e.side||0)),r=!!e.block;return t+=r&&!e.inlineOrder?t>0?3e8:-4e8:t>0?1e8:-1e8,new cr(e,t,t,r,e.widget||null,!1)}static replace(e){let t=!!e.block,r,i;if(e.isBlockGap)r=-5e8,i=4e8;else{let{start:s,end:o}=ym(e,t);r=(s?t?-3e8:-1:5e8)-1,i=(o?t?2e8:1:-6e8)+1}return new cr(e,r,i,t,e.widget||null,!0)}static line(e){return new $s(e)}static set(e,t=!1){return de.of(e,t)}hasHeight(){return this.widget?this.widget.estimatedHeight>-1:!1}}U.none=de.empty;class Ps extends U{constructor(e){let{start:t,end:r}=ym(e);super(t?-1:5e8,r?1:-6e8,null,e),this.tagName=e.tagName||"span",this.class=e.class||"",this.attrs=e.attributes||null}eq(e){var t,r;return this==e||e instanceof Ps&&this.tagName==e.tagName&&(this.class||((t=this.attrs)===null||t===void 0?void 0:t.class))==(e.class||((r=e.attrs)===null||r===void 0?void 0:r.class))&&Xo(this.attrs,e.attrs,"class")}range(e,t=e){if(e>=t)throw new RangeError("Mark decorations may not be empty");return super.range(e,t)}}Ps.prototype.point=!1;class $s extends U{constructor(e){super(-2e8,-2e8,null,e)}eq(e){return e instanceof $s&&this.spec.class==e.spec.class&&Xo(this.spec.attributes,e.spec.attributes)}range(e,t=e){if(t!=e)throw new RangeError("Line decoration ranges must be zero-length");return super.range(e,t)}}$s.prototype.mapMode=Ke.TrackBefore;$s.prototype.point=!0;class cr extends U{constructor(e,t,r,i,s,o){super(t,r,s,e),this.block=i,this.isReplace=o,this.mapMode=i?t<=0?Ke.TrackBefore:Ke.TrackAfter:Ke.TrackDel}get type(){return this.startSide!=this.endSide?ft.WidgetRange:this.startSide<=0?ft.WidgetBefore:ft.WidgetAfter}get heightRelevant(){return this.block||!!this.widget&&(this.widget.estimatedHeight>=5||this.widget.lineBreaks>0)}eq(e){return e instanceof cr&&fx(this.widget,e.widget)&&this.block==e.block&&this.startSide==e.startSide&&this.endSide==e.endSide}range(e,t=e){if(this.isReplace&&(e>t||e==t&&this.startSide>0&&this.endSide<=0))throw new RangeError("Invalid range for replacement decoration");if(!this.isReplace&&t!=e)throw new RangeError("Widget decorations can only have zero-length ranges");return super.range(e,t)}}cr.prototype.point=!0;function ym(n,e=!1){let{inclusiveStart:t,inclusiveEnd:r}=n;return t==null&&(t=n.inclusive),r==null&&(r=n.inclusive),{start:t??e,end:r??e}}function fx(n,e){return n==e||!!(n&&e&&n.compare(e))}function po(n,e,t,r=0){let i=t.length-1;i>=0&&t[i]+r>=n?t[i]=Math.max(t[i],e):t.push(n,e)}class qe extends we{constructor(){super(...arguments),this.children=[],this.length=0,this.prevAttrs=void 0,this.attrs=null,this.breakAfter=0}merge(e,t,r,i,s,o){if(r){if(!(r instanceof qe))return!1;this.dom||r.transferDOM(this)}return i&&this.setDeco(r?r.attrs:null),um(this,e,t,r?r.children.slice():[],s,o),!0}split(e){let t=new qe;if(t.breakAfter=this.breakAfter,this.length==0)return t;let{i:r,off:i}=this.childPos(e);i&&(t.append(this.children[r].split(i),0),this.children[r].merge(i,this.children[r].length,null,!1,0,0),r++);for(let s=r;s<this.children.length;s++)t.append(this.children[s],0);for(;r>0&&this.children[r-1].length==0;)this.children[--r].destroy();return this.children.length=r,this.markDirty(),this.length=e,t}transferDOM(e){this.dom&&(this.markDirty(),e.setDOM(this.dom),e.prevAttrs=this.prevAttrs===void 0?this.attrs:this.prevAttrs,this.prevAttrs=void 0,this.dom=null)}setDeco(e){Xo(this.attrs,e)||(this.dom&&(this.prevAttrs=this.attrs,this.markDirty()),this.attrs=e)}append(e,t){mm(this,e,t)}addLineDeco(e){let t=e.spec.attributes,r=e.spec.class;t&&(this.attrs=Oc(t,this.attrs||{})),r&&(this.attrs=Oc({class:r},this.attrs||{}))}domAtPos(e){return Om(this,e)}reuseDOM(e){e.nodeName=="DIV"&&(this.setDOM(e),this.flags|=6)}sync(e,t){var r;this.dom?this.flags&4&&(om(this.dom),this.dom.className="cm-line",this.prevAttrs=this.attrs?null:void 0):(this.setDOM(document.createElement("div")),this.dom.className="cm-line",this.prevAttrs=this.attrs?null:void 0),this.prevAttrs!==void 0&&(mc(this.dom,this.prevAttrs,this.attrs),this.dom.classList.add("cm-line"),this.prevAttrs=void 0),super.sync(e,t);let i=this.dom.lastChild;for(;i&&we.get(i)instanceof Vn;)i=i.lastChild;if(!i||!this.length||i.nodeName!="BR"&&((r=we.get(i))===null||r===void 0?void 0:r.isEditable)==!1&&(!j.ios||!this.children.some(s=>s instanceof Kt))){let s=document.createElement("BR");s.cmIgnore=!0,this.dom.appendChild(s)}}measureTextSize(){if(this.children.length==0||this.length>20)return null;let e=0,t;for(let r of this.children){if(!(r instanceof Kt)||/[^ -~]/.test(r.text))return null;let i=cs(r.dom);if(i.length!=1)return null;e+=i[0].width,t=i[0].height}return e?{lineHeight:this.dom.getBoundingClientRect().height,charWidth:e/this.length,textHeight:t}:null}coordsAt(e,t){let r=gm(this,e,t);if(!this.children.length&&r&&this.parent){let{heightOracle:i}=this.parent.view.viewState,s=r.bottom-r.top;if(Math.abs(s-i.lineHeight)<2&&i.textHeight<s){let o=(s-i.textHeight)/2;return{top:r.top+o,bottom:r.bottom-o,left:r.left,right:r.left}}}return r}become(e){return e instanceof qe&&this.children.length==0&&e.children.length==0&&Xo(this.attrs,e.attrs)&&this.breakAfter==e.breakAfter}covers(){return!0}static find(e,t){for(let r=0,i=0;r<e.children.length;r++){let s=e.children[r],o=i+s.length;if(o>=t){if(s instanceof qe)return s;if(o>t)break}i=o+s.breakAfter}return null}}class An extends we{constructor(e,t,r){super(),this.widget=e,this.length=t,this.deco=r,this.breakAfter=0,this.prevWidget=null}merge(e,t,r,i,s,o){return r&&(!(r instanceof An)||!this.widget.compare(r.widget)||e>0&&s<=0||t<this.length&&o<=0)?!1:(this.length=e+(r?r.length:0)+(this.length-t),!0)}domAtPos(e){return e==0?rt.before(this.dom):rt.after(this.dom,e==this.length)}split(e){let t=this.length-e;this.length=e;let r=new An(this.widget,t,this.deco);return r.breakAfter=this.breakAfter,r}get children(){return Sh}sync(e){(!this.dom||!this.widget.updateDOM(this.dom,e))&&(this.dom&&this.prevWidget&&this.prevWidget.destroy(this.dom),this.prevWidget=null,this.setDOM(this.widget.toDOM(e)),this.widget.editable||(this.dom.contentEditable="false"))}get overrideDOMText(){return this.parent?this.parent.view.state.doc.slice(this.posAtStart,this.posAtEnd):fe.empty}domBoundsAround(){return null}become(e){return e instanceof An&&e.widget.constructor==this.widget.constructor?(e.widget.compare(this.widget)||this.markDirty(!0),this.dom&&!this.prevWidget&&(this.prevWidget=this.widget),this.widget=e.widget,this.length=e.length,this.deco=e.deco,this.breakAfter=e.breakAfter,!0):!1}ignoreMutation(){return!0}ignoreEvent(e){return this.widget.ignoreEvent(e)}get isEditable(){return!1}get isWidget(){return!0}coordsAt(e,t){let r=this.widget.coordsAt(this.dom,e,t);return r||(this.widget instanceof gc?null:xl(this.dom.getBoundingClientRect(),this.length?e==0:t<=0))}destroy(){super.destroy(),this.dom&&this.widget.destroy(this.dom)}covers(e){let{startSide:t,endSide:r}=this.deco;return t==r?!1:e<0?t<0:r>0}}class gc extends Bn{constructor(e){super(),this.height=e}toDOM(){let e=document.createElement("div");return e.className="cm-gap",this.updateDOM(e),e}eq(e){return e.height==this.height}updateDOM(e){return e.style.height=this.height+"px",!0}get editable(){return!0}get estimatedHeight(){return this.height}ignoreEvent(){return!1}}class Ni{constructor(e,t,r,i){this.doc=e,this.pos=t,this.end=r,this.disallowBlockEffectsFor=i,this.content=[],this.curLine=null,this.breakAtStart=0,this.pendingBuffer=0,this.bufferMarks=[],this.atCursorPos=!0,this.openStart=-1,this.openEnd=-1,this.text="",this.textOff=0,this.cursor=e.iter(),this.skip=t}posCovered(){if(this.content.length==0)return!this.breakAtStart&&this.doc.lineAt(this.pos).from!=this.pos;let e=this.content[this.content.length-1];return!(e.breakAfter||e instanceof An&&e.deco.endSide<0)}getLine(){return this.curLine||(this.content.push(this.curLine=new qe),this.atCursorPos=!0),this.curLine}flushBuffer(e=this.bufferMarks){this.pendingBuffer&&(this.curLine.append(zs(new oi(-1),e),e.length),this.pendingBuffer=0)}addBlockWidget(e){this.flushBuffer(),this.curLine=null,this.content.push(e)}finish(e){this.pendingBuffer&&e<=this.bufferMarks.length?this.flushBuffer():this.pendingBuffer=0,!this.posCovered()&&!(e&&this.content.length&&this.content[this.content.length-1]instanceof An)&&this.getLine()}buildText(e,t,r){for(;e>0;){if(this.textOff==this.text.length){let{value:s,lineBreak:o,done:l}=this.cursor.next(this.skip);if(this.skip=0,l)throw new Error("Ran out of text content when drawing inline views");if(o){this.posCovered()||this.getLine(),this.content.length?this.content[this.content.length-1].breakAfter=1:this.breakAtStart=1,this.flushBuffer(),this.curLine=null,this.atCursorPos=!0,e--;continue}else this.text=s,this.textOff=0}let i=Math.min(this.text.length-this.textOff,e,512);this.flushBuffer(t.slice(t.length-r)),this.getLine().append(zs(new Kt(this.text.slice(this.textOff,this.textOff+i)),t),r),this.atCursorPos=!0,this.textOff+=i,e-=i,r=0}}span(e,t,r,i){this.buildText(t-e,r,i),this.pos=t,this.openStart<0&&(this.openStart=i)}point(e,t,r,i,s,o){if(this.disallowBlockEffectsFor[o]&&r instanceof cr){if(r.block)throw new RangeError("Block decorations may not be specified via plugins");if(t>this.doc.lineAt(this.pos).to)throw new RangeError("Decorations that replace line breaks may not be specified via plugins")}let l=t-e;if(r instanceof cr)if(r.block)r.startSide>0&&!this.posCovered()&&this.getLine(),this.addBlockWidget(new An(r.widget||li.block,l,r));else{let a=nr.create(r.widget||li.inline,l,l?0:r.startSide),h=this.atCursorPos&&!a.isEditable&&s<=i.length&&(e<t||r.startSide>0),c=!a.isEditable&&(e<t||s>i.length||r.startSide<=0),f=this.getLine();this.pendingBuffer==2&&!h&&!a.isEditable&&(this.pendingBuffer=0),this.flushBuffer(i),h&&(f.append(zs(new oi(1),i),s),s=i.length+Math.max(0,s-i.length)),f.append(zs(a,i),s),this.atCursorPos=c,this.pendingBuffer=c?e<t||s>i.length?1:2:0,this.pendingBuffer&&(this.bufferMarks=i.slice())}else this.doc.lineAt(this.pos).from==this.pos&&this.getLine().addLineDeco(r);l&&(this.textOff+l<=this.text.length?this.textOff+=l:(this.skip+=l-(this.text.length-this.textOff),this.text="",this.textOff=0),this.pos=t),this.openStart<0&&(this.openStart=s)}static build(e,t,r,i,s){let o=new Ni(e,t,r,s);return o.openEnd=de.spans(i,t,r,o),o.openStart<0&&(o.openStart=o.openEnd),o.finish(o.openEnd),o}}function zs(n,e){for(let t of e)n=new Vn(t,[n],n.length);return n}class li extends Bn{constructor(e){super(),this.tag=e}eq(e){return e.tag==this.tag}toDOM(){return document.createElement(this.tag)}updateDOM(e){return e.nodeName.toLowerCase()==this.tag}get isHidden(){return!0}}li.inline=new li("span");li.block=new li("div");var _e=function(n){return n[n.LTR=0]="LTR",n[n.RTL=1]="RTL",n}(_e||(_e={}));const Tr=_e.LTR,xh=_e.RTL;function vm(n){let e=[];for(let t=0;t<n.length;t++)e.push(1<<+n[t]);return e}const ux=vm("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),dx=vm("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),yc=Object.create(null),on=[];for(let n of["()","[]","{}"]){let e=n.charCodeAt(0),t=n.charCodeAt(1);yc[e]=t,yc[t]=-e}function bm(n){return n<=247?ux[n]:1424<=n&&n<=1524?2:1536<=n&&n<=1785?dx[n-1536]:1774<=n&&n<=2220?4:8192<=n&&n<=8204?256:64336<=n&&n<=65023?4:1}const px=/[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;class rr{get dir(){return this.level%2?xh:Tr}constructor(e,t,r){this.from=e,this.to=t,this.level=r}side(e,t){return this.dir==t==e?this.to:this.from}forward(e,t){return e==(this.dir==t)}static find(e,t,r,i){let s=-1;for(let o=0;o<e.length;o++){let l=e[o];if(l.from<=t&&l.to>=t){if(l.level==r)return o;(s<0||(i!=0?i<0?l.from<t:l.to>t:e[s].level>l.level))&&(s=o)}}if(s<0)throw new RangeError("Index out of range");return s}}function Sm(n,e){if(n.length!=e.length)return!1;for(let t=0;t<n.length;t++){let r=n[t],i=e[t];if(r.from!=i.from||r.to!=i.to||r.direction!=i.direction||!Sm(r.inner,i.inner))return!1}return!0}const Qe=[];function Ox(n,e,t,r,i){for(let s=0;s<=r.length;s++){let o=s?r[s-1].to:e,l=s<r.length?r[s].from:t,a=s?256:i;for(let h=o,c=a,f=a;h<l;h++){let u=bm(n.charCodeAt(h));u==512?u=c:u==8&&f==4&&(u=16),Qe[h]=u==4?2:u,u&7&&(f=u),c=u}for(let h=o,c=a,f=a;h<l;h++){let u=Qe[h];if(u==128)h<l-1&&c==Qe[h+1]&&c&24?u=Qe[h]=c:Qe[h]=256;else if(u==64){let d=h+1;for(;d<l&&Qe[d]==64;)d++;let p=h&&c==8||d<t&&Qe[d]==8?f==1?1:8:256;for(let O=h;O<d;O++)Qe[O]=p;h=d-1}else u==8&&f==1&&(Qe[h]=1);c=u,u&7&&(f=u)}}}function mx(n,e,t,r,i){let s=i==1?2:1;for(let o=0,l=0,a=0;o<=r.length;o++){let h=o?r[o-1].to:e,c=o<r.length?r[o].from:t;for(let f=h,u,d,p;f<c;f++)if(d=yc[u=n.charCodeAt(f)])if(d<0){for(let O=l-3;O>=0;O-=3)if(on[O+1]==-d){let m=on[O+2],y=m&2?i:m&4?m&1?s:i:0;y&&(Qe[f]=Qe[on[O]]=y),l=O;break}}else{if(on.length==189)break;on[l++]=f,on[l++]=u,on[l++]=a}else if((p=Qe[f])==2||p==1){let O=p==i;a=O?0:1;for(let m=l-3;m>=0;m-=3){let y=on[m+2];if(y&2)break;if(O)on[m+2]|=2;else{if(y&4)break;on[m+2]|=4}}}}}function gx(n,e,t,r){for(let i=0,s=r;i<=t.length;i++){let o=i?t[i-1].to:n,l=i<t.length?t[i].from:e;for(let a=o;a<l;){let h=Qe[a];if(h==256){let c=a+1;for(;;)if(c==l){if(i==t.length)break;c=t[i++].to,l=i<t.length?t[i].from:e}else if(Qe[c]==256)c++;else break;let f=s==1,u=(c<e?Qe[c]:r)==1,d=f==u?f?1:2:r;for(let p=c,O=i,m=O?t[O-1].to:n;p>a;)p==m&&(p=t[--O].from,m=O?t[O-1].to:n),Qe[--p]=d;a=c}else s=h,a++}}}function vc(n,e,t,r,i,s,o){let l=r%2?2:1;if(r%2==i%2)for(let a=e,h=0;a<t;){let c=!0,f=!1;if(h==s.length||a<s[h].from){let O=Qe[a];O!=l&&(c=!1,f=O==16)}let u=!c&&l==1?[]:null,d=c?r:r+1,p=a;e:for(;;)if(h<s.length&&p==s[h].from){if(f)break e;let O=s[h];if(!c)for(let m=O.to,y=h+1;;){if(m==t)break e;if(y<s.length&&s[y].from==m)m=s[y++].to;else{if(Qe[m]==l)break e;break}}if(h++,u)u.push(O);else{O.from>a&&o.push(new rr(a,O.from,d));let m=O.direction==Tr!=!(d%2);bc(n,m?r+1:r,i,O.inner,O.from,O.to,o),a=O.to}p=O.to}else{if(p==t||(c?Qe[p]!=l:Qe[p]==l))break;p++}u?vc(n,a,p,r+1,i,u,o):a<p&&o.push(new rr(a,p,d)),a=p}else for(let a=t,h=s.length;a>e;){let c=!0,f=!1;if(!h||a>s[h-1].to){let O=Qe[a-1];O!=l&&(c=!1,f=O==16)}let u=!c&&l==1?[]:null,d=c?r:r+1,p=a;e:for(;;)if(h&&p==s[h-1].to){if(f)break e;let O=s[--h];if(!c)for(let m=O.from,y=h;;){if(m==e)break e;if(y&&s[y-1].to==m)m=s[--y].from;else{if(Qe[m-1]==l)break e;break}}if(u)u.push(O);else{O.to<a&&o.push(new rr(O.to,a,d));let m=O.direction==Tr!=!(d%2);bc(n,m?r+1:r,i,O.inner,O.from,O.to,o),a=O.from}p=O.from}else{if(p==e||(c?Qe[p-1]!=l:Qe[p-1]==l))break;p--}u?vc(n,p,a,r+1,i,u,o):p<a&&o.push(new rr(p,a,d)),a=p}}function bc(n,e,t,r,i,s,o){let l=e%2?2:1;Ox(n,i,s,r,l),mx(n,i,s,r,l),gx(i,s,r,l),vc(n,i,s,e,t,r,o)}function yx(n,e,t){if(!n)return[new rr(0,0,e==xh?1:0)];if(e==Tr&&!t.length&&!px.test(n))return xm(n.length);if(t.length)for(;n.length>Qe.length;)Qe[Qe.length]=256;let r=[],i=e==Tr?0:1;return bc(n,i,i,t,0,n.length,r),r}function xm(n){return[new rr(0,n,0)]}let Qm="";function vx(n,e,t,r,i){var s;let o=r.head-n.from,l=rr.find(e,o,(s=r.bidiLevel)!==null&&s!==void 0?s:-1,r.assoc),a=e[l],h=a.side(i,t);if(o==h){let u=l+=i?1:-1;if(u<0||u>=e.length)return null;a=e[l=u],o=a.side(!i,t),h=a.side(i,t)}let c=Je(n.text,o,a.forward(i,t));(c<a.from||c>a.to)&&(c=h),Qm=n.text.slice(Math.min(o,c),Math.max(o,c));let f=l==(i?e.length-1:0)?null:e[l+(i?1:-1)];return f&&c==h&&f.level+(i?0:1)<a.level?P.cursor(f.side(!i,t)+n.from,f.forward(i,t)?1:-1,f.level):P.cursor(c+n.from,a.forward(i,t)?-1:1,a.level)}function bx(n,e,t){for(let r=e;r<t;r++){let i=bm(n.charCodeAt(r));if(i==1)return Tr;if(i==2||i==4)return xh}return Tr}const wm=z.define(),km=z.define(),Pm=z.define(),$m=z.define(),Sc=z.define(),Tm=z.define(),Cm=z.define(),Qh=z.define(),wh=z.define(),_m=z.define({combine:n=>n.some(e=>e)}),Lm=z.define({combine:n=>n.some(e=>e)}),Rm=z.define();class Kr{constructor(e,t="nearest",r="nearest",i=5,s=5,o=!1){this.range=e,this.y=t,this.x=r,this.yMargin=i,this.xMargin=s,this.isSnapshot=o}map(e){return e.empty?this:new Kr(this.range.map(e),this.y,this.x,this.yMargin,this.xMargin,this.isSnapshot)}clip(e){return this.range.to<=e.doc.length?this:new Kr(P.cursor(e.doc.length),this.y,this.x,this.yMargin,this.xMargin,this.isSnapshot)}}const js=te.define({map:(n,e)=>n.map(e)}),Mm=te.define();function xt(n,e,t){let r=n.facet($m);r.length?r[0](e):window.onerror&&window.onerror(String(e),t,void 0,void 0,e)||(t?console.error(t+":",e):console.error(e))}const Mn=z.define({combine:n=>n.length?n[0]:!0});let Sx=0;const qr=z.define({combine(n){return n.filter((e,t)=>{for(let r=0;r<t;r++)if(n[r].plugin==e.plugin)return!1;return!0})}});class Ye{constructor(e,t,r,i,s){this.id=e,this.create=t,this.domEventHandlers=r,this.domEventObservers=i,this.baseExtensions=s(this),this.extension=this.baseExtensions.concat(qr.of({plugin:this,arg:void 0}))}of(e){return this.baseExtensions.concat(qr.of({plugin:this,arg:e}))}static define(e,t){const{eventHandlers:r,eventObservers:i,provide:s,decorations:o}=t||{};return new Ye(Sx++,e,r,i,l=>{let a=[];return o&&a.push(hs.of(h=>{let c=h.plugin(l);return c?o(c):U.none})),s&&a.push(s(l)),a})}static fromClass(e,t){return Ye.define((r,i)=>new e(r,i),t)}}class sa{constructor(e){this.spec=e,this.mustUpdate=null,this.value=null}get plugin(){return this.spec&&this.spec.plugin}update(e){if(this.value){if(this.mustUpdate){let t=this.mustUpdate;if(this.mustUpdate=null,this.value.update)try{this.value.update(t)}catch(r){if(xt(t.state,r,"CodeMirror plugin crashed"),this.value.destroy)try{this.value.destroy()}catch{}this.deactivate()}}}else if(this.spec)try{this.value=this.spec.plugin.create(e,this.spec.arg)}catch(t){xt(e.state,t,"CodeMirror plugin crashed"),this.deactivate()}return this}destroy(e){var t;if(!((t=this.value)===null||t===void 0)&&t.destroy)try{this.value.destroy()}catch(r){xt(e.state,r,"CodeMirror plugin crashed")}}deactivate(){this.spec=this.value=null}}const Am=z.define(),kh=z.define(),hs=z.define(),Zm=z.define(),Ph=z.define(),Xm=z.define();function Ou(n,e){let t=n.state.facet(Xm);if(!t.length)return t;let r=t.map(s=>s instanceof Function?s(n):s),i=[];return de.spans(r,e.from,e.to,{point(){},span(s,o,l,a){let h=s-e.from,c=o-e.from,f=i;for(let u=l.length-1;u>=0;u--,a--){let d=l[u].spec.bidiIsolate,p;if(d==null&&(d=bx(e.text,h,c)),a>0&&f.length&&(p=f[f.length-1]).to==h&&p.direction==d)p.to=c,f=p.inner;else{let O={from:h,to:c,direction:d,inner:[]};f.push(O),f=O.inner}}}}),i}const Em=z.define();function $h(n){let e=0,t=0,r=0,i=0;for(let s of n.state.facet(Em)){let o=s(n);o&&(o.left!=null&&(e=Math.max(e,o.left)),o.right!=null&&(t=Math.max(t,o.right)),o.top!=null&&(r=Math.max(r,o.top)),o.bottom!=null&&(i=Math.max(i,o.bottom)))}return{left:e,right:t,top:r,bottom:i}}const Li=z.define();class jt{constructor(e,t,r,i){this.fromA=e,this.toA=t,this.fromB=r,this.toB=i}join(e){return new jt(Math.min(this.fromA,e.fromA),Math.max(this.toA,e.toA),Math.min(this.fromB,e.fromB),Math.max(this.toB,e.toB))}addToSet(e){let t=e.length,r=this;for(;t>0;t--){let i=e[t-1];if(!(i.fromA>r.toA)){if(i.toA<r.fromA)break;r=r.join(i),e.splice(t-1,1)}}return e.splice(t,0,r),e}static extendWithRanges(e,t){if(t.length==0)return e;let r=[];for(let i=0,s=0,o=0,l=0;;i++){let a=i==e.length?null:e[i],h=o-l,c=a?a.fromB:1e9;for(;s<t.length&&t[s]<c;){let f=t[s],u=t[s+1],d=Math.max(l,f),p=Math.min(c,u);if(d<=p&&new jt(d+h,p+h,d,p).addToSet(r),u>c)break;s+=2}if(!a)return r;new jt(a.fromA,a.toA,a.fromB,a.toB).addToSet(r),o=a.toA,l=a.toB}}}class Eo{constructor(e,t,r){this.view=e,this.state=t,this.transactions=r,this.flags=0,this.startState=e.state,this.changes=We.empty(this.startState.doc.length);for(let s of r)this.changes=this.changes.compose(s.changes);let i=[];this.changes.iterChangedRanges((s,o,l,a)=>i.push(new jt(s,o,l,a))),this.changedRanges=i}static create(e,t,r){return new Eo(e,t,r)}get viewportChanged(){return(this.flags&4)>0}get viewportMoved(){return(this.flags&8)>0}get heightChanged(){return(this.flags&2)>0}get geometryChanged(){return this.docChanged||(this.flags&18)>0}get focusChanged(){return(this.flags&1)>0}get docChanged(){return!this.changes.empty}get selectionSet(){return this.transactions.some(e=>e.selection)}get empty(){return this.flags==0&&this.transactions.length==0}}class mu extends we{get length(){return this.view.state.doc.length}constructor(e){super(),this.view=e,this.decorations=[],this.dynamicDecorationMap=[!1],this.domChanged=null,this.hasComposition=null,this.markedForComposition=new Set,this.editContextFormatting=U.none,this.lastCompositionAfterCursor=!1,this.minWidth=0,this.minWidthFrom=0,this.minWidthTo=0,this.impreciseAnchor=null,this.impreciseHead=null,this.forceSelection=!1,this.lastUpdate=Date.now(),this.setDOM(e.contentDOM),this.children=[new qe],this.children[0].setParent(this),this.updateDeco(),this.updateInner([new jt(0,0,0,e.state.doc.length)],0,null)}update(e){var t;let r=e.changedRanges;this.minWidth>0&&r.length&&(r.every(({fromA:h,toA:c})=>c<this.minWidthFrom||h>this.minWidthTo)?(this.minWidthFrom=e.changes.mapPos(this.minWidthFrom,1),this.minWidthTo=e.changes.mapPos(this.minWidthTo,1)):this.minWidth=this.minWidthFrom=this.minWidthTo=0),this.updateEditContextFormatting(e);let i=-1;this.view.inputState.composing>=0&&!this.view.observer.editContext&&(!((t=this.domChanged)===null||t===void 0)&&t.newSel?i=this.domChanged.newSel.head:!Tx(e.changes,this.hasComposition)&&!e.selectionSet&&(i=e.state.selection.main.head));let s=i>-1?Qx(this.view,e.changes,i):null;if(this.domChanged=null,this.hasComposition){this.markedForComposition.clear();let{from:h,to:c}=this.hasComposition;r=new jt(h,c,e.changes.mapPos(h,-1),e.changes.mapPos(c,1)).addToSet(r.slice())}this.hasComposition=s?{from:s.range.fromB,to:s.range.toB}:null,(j.ie||j.chrome)&&!s&&e&&e.state.doc.lines!=e.startState.doc.lines&&(this.forceSelection=!0);let o=this.decorations,l=this.updateDeco(),a=Px(o,l,e.changes);return r=jt.extendWithRanges(r,a),!(this.flags&7)&&r.length==0?!1:(this.updateInner(r,e.startState.doc.length,s),e.transactions.length&&(this.lastUpdate=Date.now()),!0)}updateInner(e,t,r){this.view.viewState.mustMeasureContent=!0,this.updateChildren(e,t,r);let{observer:i}=this.view;i.ignore(()=>{this.dom.style.height=this.view.viewState.contentHeight/this.view.scaleY+"px",this.dom.style.flexBasis=this.minWidth?this.minWidth+"px":"";let o=j.chrome||j.ios?{node:i.selectionRange.focusNode,written:!1}:void 0;this.sync(this.view,o),this.flags&=-8,o&&(o.written||i.selectionRange.focusNode!=o.node)&&(this.forceSelection=!0),this.dom.style.height=""}),this.markedForComposition.forEach(o=>o.flags&=-9);let s=[];if(this.view.viewport.from||this.view.viewport.to<this.view.state.doc.length)for(let o of this.children)o instanceof An&&o.widget instanceof gc&&s.push(o.dom);i.updateGaps(s)}updateChildren(e,t,r){let i=r?r.range.addToSet(e.slice()):e,s=this.childCursor(t);for(let o=i.length-1;;o--){let l=o>=0?i[o]:null;if(!l)break;let{fromA:a,toA:h,fromB:c,toB:f}=l,u,d,p,O;if(r&&r.range.fromB<f&&r.range.toB>c){let w=Ni.build(this.view.state.doc,c,r.range.fromB,this.decorations,this.dynamicDecorationMap),k=Ni.build(this.view.state.doc,r.range.toB,f,this.decorations,this.dynamicDecorationMap);d=w.breakAtStart,p=w.openStart,O=k.openEnd;let R=this.compositionView(r);k.breakAtStart?R.breakAfter=1:k.content.length&&R.merge(R.length,R.length,k.content[0],!1,k.openStart,0)&&(R.breakAfter=k.content[0].breakAfter,k.content.shift()),w.content.length&&R.merge(0,0,w.content[w.content.length-1],!0,0,w.openEnd)&&w.content.pop(),u=w.content.concat(R).concat(k.content)}else({content:u,breakAtStart:d,openStart:p,openEnd:O}=Ni.build(this.view.state.doc,c,f,this.decorations,this.dynamicDecorationMap));let{i:m,off:y}=s.findPos(h,1),{i:S,off:Q}=s.findPos(a,-1);fm(this,S,Q,m,y,u,d,p,O)}r&&this.fixCompositionDOM(r)}updateEditContextFormatting(e){this.editContextFormatting=this.editContextFormatting.map(e.changes);for(let t of e.transactions)for(let r of t.effects)r.is(Mm)&&(this.editContextFormatting=r.value)}compositionView(e){let t=new Kt(e.text.nodeValue);t.flags|=8;for(let{deco:i}of e.marks)t=new Vn(i,[t],t.length);let r=new qe;return r.append(t,0),r}fixCompositionDOM(e){let t=(s,o)=>{o.flags|=8|(o.children.some(a=>a.flags&7)?1:0),this.markedForComposition.add(o);let l=we.get(s);l&&l!=o&&(l.dom=null),o.setDOM(s)},r=this.childPos(e.range.fromB,1),i=this.children[r.i];t(e.line,i);for(let s=e.marks.length-1;s>=-1;s--)r=i.childPos(r.off,1),i=i.children[r.i],t(s>=0?e.marks[s].node:e.text,i)}updateSelection(e=!1,t=!1){(e||!this.view.observer.selectionRange.focusNode)&&this.view.observer.readSelectionRange();let r=this.view.root.activeElement,i=r==this.dom,s=!i&&!(this.view.state.facet(Mn)||this.dom.tabIndex>-1)&&uo(this.dom,this.view.observer.selectionRange)&&!(r&&this.dom.contains(r));if(!(i||t||s))return;let o=this.forceSelection;this.forceSelection=!1;let l=this.view.state.selection.main,a=this.moveToLine(this.domAtPos(l.anchor)),h=l.empty?a:this.moveToLine(this.domAtPos(l.head));if(j.gecko&&l.empty&&!this.hasComposition&&xx(a)){let f=document.createTextNode("");this.view.observer.ignore(()=>a.node.insertBefore(f,a.node.childNodes[a.offset]||null)),a=h=new rt(f,0),o=!0}let c=this.view.observer.selectionRange;(o||!c.focusNode||(!Ii(a.node,a.offset,c.anchorNode,c.anchorOffset)||!Ii(h.node,h.offset,c.focusNode,c.focusOffset))&&!this.suppressWidgetCursorChange(c,l))&&(this.view.observer.ignore(()=>{j.android&&j.chrome&&this.dom.contains(c.focusNode)&&$x(c.focusNode,this.dom)&&(this.dom.blur(),this.dom.focus({preventScroll:!0}));let f=as(this.view.root);if(f)if(l.empty){if(j.gecko){let u=wx(a.node,a.offset);if(u&&u!=3){let d=(u==1?am:cm)(a.node,a.offset);d&&(a=new rt(d.node,d.offset))}}f.collapse(a.node,a.offset),l.bidiLevel!=null&&f.caretBidiLevel!==void 0&&(f.caretBidiLevel=l.bidiLevel)}else if(f.extend){f.collapse(a.node,a.offset);try{f.extend(h.node,h.offset)}catch{}}else{let u=document.createRange();l.anchor>l.head&&([a,h]=[h,a]),u.setEnd(h.node,h.offset),u.setStart(a.node,a.offset),f.removeAllRanges(),f.addRange(u)}s&&this.view.root.activeElement==this.dom&&(this.dom.blur(),r&&r.focus())}),this.view.observer.setSelectionRange(a,h)),this.impreciseAnchor=a.precise?null:new rt(c.anchorNode,c.anchorOffset),this.impreciseHead=h.precise?null:new rt(c.focusNode,c.focusOffset)}suppressWidgetCursorChange(e,t){return this.hasComposition&&t.empty&&Ii(e.focusNode,e.focusOffset,e.anchorNode,e.anchorOffset)&&this.posFromDOM(e.focusNode,e.focusOffset)==t.head}enforceCursorAssoc(){if(this.hasComposition)return;let{view:e}=this,t=e.state.selection.main,r=as(e.root),{anchorNode:i,anchorOffset:s}=e.observer.selectionRange;if(!r||!t.empty||!t.assoc||!r.modify)return;let o=qe.find(this,t.head);if(!o)return;let l=o.posAtStart;if(t.head==l||t.head==l+o.length)return;let a=this.coordsAt(t.head,-1),h=this.coordsAt(t.head,1);if(!a||!h||a.bottom>h.top)return;let c=this.domAtPos(t.head+t.assoc);r.collapse(c.node,c.offset),r.modify("move",t.assoc<0?"forward":"backward","lineboundary"),e.observer.readSelectionRange();let f=e.observer.selectionRange;e.docView.posFromDOM(f.anchorNode,f.anchorOffset)!=t.from&&r.collapse(i,s)}moveToLine(e){let t=this.dom,r;if(e.node!=t)return e;for(let i=e.offset;!r&&i<t.childNodes.length;i++){let s=we.get(t.childNodes[i]);s instanceof qe&&(r=s.domAtPos(0))}for(let i=e.offset-1;!r&&i>=0;i--){let s=we.get(t.childNodes[i]);s instanceof qe&&(r=s.domAtPos(s.length))}return r?new rt(r.node,r.offset,!0):e}nearest(e){for(let t=e;t;){let r=we.get(t);if(r&&r.rootView==this)return r;t=t.parentNode}return null}posFromDOM(e,t){let r=this.nearest(e);if(!r)throw new RangeError("Trying to find position for a DOM position outside of the document");return r.localPosFromDOM(e,t)+r.posAtStart}domAtPos(e){let{i:t,off:r}=this.childCursor().findPos(e,-1);for(;t<this.children.length-1;){let i=this.children[t];if(r<i.length||i instanceof qe)break;t++,r=0}return this.children[t].domAtPos(r)}coordsAt(e,t){let r=null,i=0;for(let s=this.length,o=this.children.length-1;o>=0;o--){let l=this.children[o],a=s-l.breakAfter,h=a-l.length;if(a<e)break;if(h<=e&&(h<e||l.covers(-1))&&(a>e||l.covers(1))&&(!r||l instanceof qe&&!(r instanceof qe&&t>=0)))r=l,i=h;else if(r&&h==e&&a==e&&l instanceof An&&Math.abs(t)<2){if(l.deco.startSide<0)break;o&&(r=null)}s=h}return r?r.coordsAt(e-i,t):null}coordsForChar(e){let{i:t,off:r}=this.childPos(e,1),i=this.children[t];if(!(i instanceof qe))return null;for(;i.children.length;){let{i:l,off:a}=i.childPos(r,1);for(;;l++){if(l==i.children.length)return null;if((i=i.children[l]).length)break}r=a}if(!(i instanceof Kt))return null;let s=Je(i.text,r);if(s==r)return null;let o=$r(i.dom,r,s).getClientRects();for(let l=0;l<o.length;l++){let a=o[l];if(l==o.length-1||a.top<a.bottom&&a.left<a.right)return a}return null}measureVisibleLineHeights(e){let t=[],{from:r,to:i}=e,s=this.view.contentDOM.clientWidth,o=s>Math.max(this.view.scrollDOM.clientWidth,this.minWidth)+1,l=-1,a=this.view.textDirection==_e.LTR;for(let h=0,c=0;c<this.children.length;c++){let f=this.children[c],u=h+f.length;if(u>i)break;if(h>=r){let d=f.dom.getBoundingClientRect();if(t.push(d.height),o){let p=f.dom.lastChild,O=p?cs(p):[];if(O.length){let m=O[O.length-1],y=a?m.right-d.left:d.right-m.left;y>l&&(l=y,this.minWidth=s,this.minWidthFrom=h,this.minWidthTo=u)}}}h=u+f.breakAfter}return t}textDirectionAt(e){let{i:t}=this.childPos(e,1);return getComputedStyle(this.children[t].dom).direction=="rtl"?_e.RTL:_e.LTR}measureTextSize(){for(let s of this.children)if(s instanceof qe){let o=s.measureTextSize();if(o)return o}let e=document.createElement("div"),t,r,i;return e.className="cm-line",e.style.width="99999px",e.style.position="absolute",e.textContent="abc def ghi jkl mno pqr stu",this.view.observer.ignore(()=>{this.dom.appendChild(e);let s=cs(e.firstChild)[0];t=e.getBoundingClientRect().height,r=s?s.width/27:7,i=s?s.height:t,e.remove()}),{lineHeight:t,charWidth:r,textHeight:i}}childCursor(e=this.length){let t=this.children.length;return t&&(e-=this.children[--t].length),new hm(this.children,e,t)}computeBlockGapDeco(){let e=[],t=this.view.viewState;for(let r=0,i=0;;i++){let s=i==t.viewports.length?null:t.viewports[i],o=s?s.from-1:this.length;if(o>r){let l=(t.lineBlockAt(o).bottom-t.lineBlockAt(r).top)/this.view.scaleY;e.push(U.replace({widget:new gc(l),block:!0,inclusive:!0,isBlockGap:!0}).range(r,o))}if(!s)break;r=s.to+1}return U.set(e)}updateDeco(){let e=1,t=this.view.state.facet(hs).map(s=>(this.dynamicDecorationMap[e++]=typeof s=="function")?s(this.view):s),r=!1,i=this.view.state.facet(Zm).map((s,o)=>{let l=typeof s=="function";return l&&(r=!0),l?s(this.view):s});for(i.length&&(this.dynamicDecorationMap[e++]=r,t.push(de.join(i))),this.decorations=[this.editContextFormatting,...t,this.computeBlockGapDeco(),this.view.viewState.lineGapDeco];e<this.decorations.length;)this.dynamicDecorationMap[e++]=!1;return this.decorations}scrollIntoView(e){if(e.isSnapshot){let h=this.view.viewState.lineBlockAt(e.range.head);this.view.scrollDOM.scrollTop=h.top-e.yMargin,this.view.scrollDOM.scrollLeft=e.xMargin;return}for(let h of this.view.state.facet(Rm))try{if(h(this.view,e.range,e))return!0}catch(c){xt(this.view.state,c,"scroll handler")}let{range:t}=e,r=this.coordsAt(t.head,t.empty?t.assoc:t.head>t.anchor?-1:1),i;if(!r)return;!t.empty&&(i=this.coordsAt(t.anchor,t.anchor>t.head?-1:1))&&(r={left:Math.min(r.left,i.left),top:Math.min(r.top,i.top),right:Math.max(r.right,i.right),bottom:Math.max(r.bottom,i.bottom)});let s=$h(this.view),o={left:r.left-s.left,top:r.top-s.top,right:r.right+s.right,bottom:r.bottom+s.bottom},{offsetWidth:l,offsetHeight:a}=this.view.scrollDOM;ex(this.view.scrollDOM,o,t.head<t.anchor?-1:1,e.x,e.y,Math.max(Math.min(e.xMargin,l),-l),Math.max(Math.min(e.yMargin,a),-a),this.view.textDirection==_e.LTR)}}function xx(n){return n.node.nodeType==1&&n.node.firstChild&&(n.offset==0||n.node.childNodes[n.offset-1].contentEditable=="false")&&(n.offset==n.node.childNodes.length||n.node.childNodes[n.offset].contentEditable=="false")}function Dm(n,e){let t=n.observer.selectionRange;if(!t.focusNode)return null;let r=am(t.focusNode,t.focusOffset),i=cm(t.focusNode,t.focusOffset),s=r||i;if(i&&r&&i.node!=r.node){let l=we.get(i.node);if(!l||l instanceof Kt&&l.text!=i.node.nodeValue)s=i;else if(n.docView.lastCompositionAfterCursor){let a=we.get(r.node);!a||a instanceof Kt&&a.text!=r.node.nodeValue||(s=i)}}if(n.docView.lastCompositionAfterCursor=s!=r,!s)return null;let o=e-s.offset;return{from:o,to:o+s.node.nodeValue.length,node:s.node}}function Qx(n,e,t){let r=Dm(n,t);if(!r)return null;let{node:i,from:s,to:o}=r,l=i.nodeValue;if(/[\n\r]/.test(l)||n.state.doc.sliceString(r.from,r.to)!=l)return null;let a=e.invertedDesc,h=new jt(a.mapPos(s),a.mapPos(o),s,o),c=[];for(let f=i.parentNode;;f=f.parentNode){let u=we.get(f);if(u instanceof Vn)c.push({node:f,deco:u.mark});else{if(u instanceof qe||f.nodeName=="DIV"&&f.parentNode==n.contentDOM)return{range:h,text:i,marks:c,line:f};if(f!=n.contentDOM)c.push({node:f,deco:new Ps({inclusive:!0,attributes:hx(f),tagName:f.tagName.toLowerCase()})});else return null}}}function wx(n,e){return n.nodeType!=1?0:(e&&n.childNodes[e-1].contentEditable=="false"?1:0)|(e<n.childNodes.length&&n.childNodes[e].contentEditable=="false"?2:0)}let kx=class{constructor(){this.changes=[]}compareRange(e,t){po(e,t,this.changes)}comparePoint(e,t){po(e,t,this.changes)}boundChange(e){po(e,e,this.changes)}};function Px(n,e,t){let r=new kx;return de.compare(n,e,t,r),r.changes}function $x(n,e){for(let t=n;t&&t!=e;t=t.assignedSlot||t.parentNode)if(t.nodeType==1&&t.contentEditable=="false")return!0;return!1}function Tx(n,e){let t=!1;return e&&n.iterChangedRanges((r,i)=>{r<e.to&&i>e.from&&(t=!0)}),t}function Cx(n,e,t=1){let r=n.charCategorizer(e),i=n.doc.lineAt(e),s=e-i.from;if(i.length==0)return P.cursor(e);s==0?t=1:s==i.length&&(t=-1);let o=s,l=s;t<0?o=Je(i.text,s,!1):l=Je(i.text,s);let a=r(i.text.slice(o,l));for(;o>0;){let h=Je(i.text,o,!1);if(r(i.text.slice(h,o))!=a)break;o=h}for(;l<i.length;){let h=Je(i.text,l);if(r(i.text.slice(l,h))!=a)break;l=h}return P.range(o+i.from,l+i.from)}function _x(n,e){return e.left>n?e.left-n:Math.max(0,n-e.right)}function Lx(n,e){return e.top>n?e.top-n:Math.max(0,n-e.bottom)}function oa(n,e){return n.top<e.bottom-1&&n.bottom>e.top+1}function gu(n,e){return e<n.top?{top:e,left:n.left,right:n.right,bottom:n.bottom}:n}function yu(n,e){return e>n.bottom?{top:n.top,left:n.left,right:n.right,bottom:e}:n}function xc(n,e,t){let r,i,s,o,l=!1,a,h,c,f;for(let p=n.firstChild;p;p=p.nextSibling){let O=cs(p);for(let m=0;m<O.length;m++){let y=O[m];i&&oa(i,y)&&(y=gu(yu(y,i.bottom),i.top));let S=_x(e,y),Q=Lx(t,y);if(S==0&&Q==0)return p.nodeType==3?vu(p,e,t):xc(p,e,t);(!r||o>Q||o==Q&&s>S)&&(r=p,i=y,s=S,o=Q,l=S?e<y.left?m>0:m<O.length-1:!0),S==0?t>y.bottom&&(!c||c.bottom<y.bottom)?(a=p,c=y):t<y.top&&(!f||f.top>y.top)&&(h=p,f=y):c&&oa(c,y)?c=yu(c,y.bottom):f&&oa(f,y)&&(f=gu(f,y.top))}}if(c&&c.bottom>=t?(r=a,i=c):f&&f.top<=t&&(r=h,i=f),!r)return{node:n,offset:0};let u=Math.max(i.left,Math.min(i.right,e));if(r.nodeType==3)return vu(r,u,t);if(l&&r.contentEditable!="false")return xc(r,u,t);let d=Array.prototype.indexOf.call(n.childNodes,r)+(e>=(i.left+i.right)/2?1:0);return{node:n,offset:d}}function vu(n,e,t){let r=n.nodeValue.length,i=-1,s=1e9,o=0;for(let l=0;l<r;l++){let a=$r(n,l,l+1).getClientRects();for(let h=0;h<a.length;h++){let c=a[h];if(c.top==c.bottom)continue;o||(o=e-c.left);let f=(c.top>t?c.top-t:t-c.bottom)-1;if(c.left-1<=e&&c.right+1>=e&&f<s){let u=e>=(c.left+c.right)/2,d=u;if((j.chrome||j.gecko)&&$r(n,l).getBoundingClientRect().left==c.right&&(d=!u),f<=0)return{node:n,offset:l+(d?1:0)};i=l+(d?1:0),s=f}}}return{node:n,offset:i>-1?i:o>0?n.nodeValue.length:0}}function qm(n,e,t,r=-1){var i,s;let o=n.contentDOM.getBoundingClientRect(),l=o.top+n.viewState.paddingTop,a,{docHeight:h}=n.viewState,{x:c,y:f}=e,u=f-l;if(u<0)return 0;if(u>h)return n.state.doc.length;for(let w=n.viewState.heightOracle.textHeight/2,k=!1;a=n.elementAtHeight(u),a.type!=ft.Text;)for(;u=r>0?a.bottom+w:a.top-w,!(u>=0&&u<=h);){if(k)return t?null:0;k=!0,r=-r}f=l+u;let d=a.from;if(d<n.viewport.from)return n.viewport.from==0?0:t?null:bu(n,o,a,c,f);if(d>n.viewport.to)return n.viewport.to==n.state.doc.length?n.state.doc.length:t?null:bu(n,o,a,c,f);let p=n.dom.ownerDocument,O=n.root.elementFromPoint?n.root:p,m=O.elementFromPoint(c,f);m&&!n.contentDOM.contains(m)&&(m=null),m||(c=Math.max(o.left+1,Math.min(o.right-1,c)),m=O.elementFromPoint(c,f),m&&!n.contentDOM.contains(m)&&(m=null));let y,S=-1;if(m&&((i=n.docView.nearest(m))===null||i===void 0?void 0:i.isEditable)!=!1){if(p.caretPositionFromPoint){let w=p.caretPositionFromPoint(c,f);w&&({offsetNode:y,offset:S}=w)}else if(p.caretRangeFromPoint){let w=p.caretRangeFromPoint(c,f);w&&({startContainer:y,startOffset:S}=w,(!n.contentDOM.contains(y)||j.safari&&Rx(y,S,c)||j.chrome&&Mx(y,S,c))&&(y=void 0))}y&&(S=Math.min(Qn(y),S))}if(!y||!n.docView.dom.contains(y)){let w=qe.find(n.docView,d);if(!w)return u>a.top+a.height/2?a.to:a.from;({node:y,offset:S}=xc(w.dom,c,f))}let Q=n.docView.nearest(y);if(!Q)return null;if(Q.isWidget&&((s=Q.dom)===null||s===void 0?void 0:s.nodeType)==1){let w=Q.dom.getBoundingClientRect();return e.y<w.top||e.y<=w.bottom&&e.x<=(w.left+w.right)/2?Q.posAtStart:Q.posAtEnd}else return Q.localPosFromDOM(y,S)+Q.posAtStart}function bu(n,e,t,r,i){let s=Math.round((r-e.left)*n.defaultCharacterWidth);if(n.lineWrapping&&t.height>n.defaultLineHeight*1.5){let l=n.viewState.heightOracle.textHeight,a=Math.floor((i-t.top-(n.defaultLineHeight-l)*.5)/l);s+=a*n.viewState.heightOracle.lineLength}let o=n.state.sliceDoc(t.from,t.to);return t.from+ac(o,s,n.state.tabSize)}function Rx(n,e,t){let r,i=n;if(n.nodeType!=3||e!=(r=n.nodeValue.length))return!1;for(;;){let s=i.nextSibling;if(s){if(s.nodeName=="BR")break;return!1}else{let o=i.parentNode;if(!o||o.nodeName=="DIV")break;i=o}}return $r(n,r-1,r).getBoundingClientRect().right>t}function Mx(n,e,t){if(e!=0)return!1;for(let i=n;;){let s=i.parentNode;if(!s||s.nodeType!=1||s.firstChild!=i)return!1;if(s.classList.contains("cm-line"))break;i=s}let r=n.nodeType==1?n.getBoundingClientRect():$r(n,0,Math.max(n.nodeValue.length,1)).getBoundingClientRect();return t-r.left>5}function Qc(n,e,t){let r=n.lineBlockAt(e);if(Array.isArray(r.type)){let i;for(let s of r.type){if(s.from>e)break;if(!(s.to<e)){if(s.from<e&&s.to>e)return s;(!i||s.type==ft.Text&&(i.type!=s.type||(t<0?s.from<e:s.to>e)))&&(i=s)}}return i||r}return r}function Ax(n,e,t,r){let i=Qc(n,e.head,e.assoc||-1),s=!r||i.type!=ft.Text||!(n.lineWrapping||i.widgetLineBreaks)?null:n.coordsAtPos(e.assoc<0&&e.head>i.from?e.head-1:e.head);if(s){let o=n.dom.getBoundingClientRect(),l=n.textDirectionAt(i.from),a=n.posAtCoords({x:t==(l==_e.LTR)?o.right-1:o.left+1,y:(s.top+s.bottom)/2});if(a!=null)return P.cursor(a,t?-1:1)}return P.cursor(t?i.to:i.from,t?-1:1)}function Su(n,e,t,r){let i=n.state.doc.lineAt(e.head),s=n.bidiSpans(i),o=n.textDirectionAt(i.from);for(let l=e,a=null;;){let h=vx(i,s,o,l,t),c=Qm;if(!h){if(i.number==(t?n.state.doc.lines:1))return l;c=`
`,i=n.state.doc.line(i.number+(t?1:-1)),s=n.bidiSpans(i),h=n.visualLineSide(i,!t)}if(a){if(!a(c))return l}else{if(!r)return h;a=r(c)}l=h}}function Zx(n,e,t){let r=n.state.charCategorizer(e),i=r(t);return s=>{let o=r(s);return i==Le.Space&&(i=o),i==o}}function Xx(n,e,t,r){let i=e.head,s=t?1:-1;if(i==(t?n.state.doc.length:0))return P.cursor(i,e.assoc);let o=e.goalColumn,l,a=n.contentDOM.getBoundingClientRect(),h=n.coordsAtPos(i,e.assoc||-1),c=n.documentTop;if(h)o==null&&(o=h.left-a.left),l=s<0?h.top:h.bottom;else{let d=n.viewState.lineBlockAt(i);o==null&&(o=Math.min(a.right-a.left,n.defaultCharacterWidth*(i-d.from))),l=(s<0?d.top:d.bottom)+c}let f=a.left+o,u=r??n.viewState.heightOracle.textHeight>>1;for(let d=0;;d+=10){let p=l+(u+d)*s,O=qm(n,{x:f,y:p},!1,s);if(p<a.top||p>a.bottom||(s<0?O<i:O>i)){let m=n.docView.coordsForChar(O),y=!m||p<m.top?-1:1;return P.cursor(O,y,void 0,o)}}}function Oo(n,e,t){for(;;){let r=0;for(let i of n)i.between(e-1,e+1,(s,o,l)=>{if(e>s&&e<o){let a=r||t||(e-s<o-e?-1:1);e=a<0?s:o,r=a}});if(!r)return e}}function la(n,e,t){let r=Oo(n.state.facet(Ph).map(i=>i(n)),t.from,e.head>t.from?-1:1);return r==t.from?t:P.cursor(r,r<t.from?1:-1)}const Ri="￿";class Ex{constructor(e,t){this.points=e,this.text="",this.lineSeparator=t.facet(pe.lineSeparator)}append(e){this.text+=e}lineBreak(){this.text+=Ri}readRange(e,t){if(!e)return this;let r=e.parentNode;for(let i=e;;){this.findPointBefore(r,i);let s=this.text.length;this.readNode(i);let o=i.nextSibling;if(o==t)break;let l=we.get(i),a=we.get(o);(l&&a?l.breakAfter:(l?l.breakAfter:Zo(i))||Zo(o)&&(i.nodeName!="BR"||i.cmIgnore)&&this.text.length>s)&&this.lineBreak(),i=o}return this.findPointBefore(r,t),this}readTextNode(e){let t=e.nodeValue;for(let r of this.points)r.node==e&&(r.pos=this.text.length+Math.min(r.offset,t.length));for(let r=0,i=this.lineSeparator?null:/\r\n?|\n/g;;){let s=-1,o=1,l;if(this.lineSeparator?(s=t.indexOf(this.lineSeparator,r),o=this.lineSeparator.length):(l=i.exec(t))&&(s=l.index,o=l[0].length),this.append(t.slice(r,s<0?t.length:s)),s<0)break;if(this.lineBreak(),o>1)for(let a of this.points)a.node==e&&a.pos>this.text.length&&(a.pos-=o-1);r=s+o}}readNode(e){if(e.cmIgnore)return;let t=we.get(e),r=t&&t.overrideDOMText;if(r!=null){this.findPointInside(e,r.length);for(let i=r.iter();!i.next().done;)i.lineBreak?this.lineBreak():this.append(i.value)}else e.nodeType==3?this.readTextNode(e):e.nodeName=="BR"?e.nextSibling&&this.lineBreak():e.nodeType==1&&this.readRange(e.firstChild,null)}findPointBefore(e,t){for(let r of this.points)r.node==e&&e.childNodes[r.offset]==t&&(r.pos=this.text.length)}findPointInside(e,t){for(let r of this.points)(e.nodeType==3?r.node==e:e.contains(r.node))&&(r.pos=this.text.length+(Dx(e,r.node,r.offset)?t:0))}}function Dx(n,e,t){for(;;){if(!e||t<Qn(e))return!1;if(e==n)return!0;t=Pr(e)+1,e=e.parentNode}}class xu{constructor(e,t){this.node=e,this.offset=t,this.pos=-1}}class qx{constructor(e,t,r,i){this.typeOver=i,this.bounds=null,this.text="",this.domChanged=t>-1;let{impreciseHead:s,impreciseAnchor:o}=e.docView;if(e.state.readOnly&&t>-1)this.newSel=null;else if(t>-1&&(this.bounds=e.docView.domBoundsAround(t,r,0))){let l=s||o?[]:jx(e),a=new Ex(l,e.state);a.readRange(this.bounds.startDOM,this.bounds.endDOM),this.text=a.text,this.newSel=Yx(l,this.bounds.from)}else{let l=e.observer.selectionRange,a=s&&s.node==l.focusNode&&s.offset==l.focusOffset||!fc(e.contentDOM,l.focusNode)?e.state.selection.main.head:e.docView.posFromDOM(l.focusNode,l.focusOffset),h=o&&o.node==l.anchorNode&&o.offset==l.anchorOffset||!fc(e.contentDOM,l.anchorNode)?e.state.selection.main.anchor:e.docView.posFromDOM(l.anchorNode,l.anchorOffset),c=e.viewport;if((j.ios||j.chrome)&&e.state.selection.main.empty&&a!=h&&(c.from>0||c.to<e.state.doc.length)){let f=Math.min(a,h),u=Math.max(a,h),d=c.from-f,p=c.to-u;(d==0||d==1||f==0)&&(p==0||p==-1||u==e.state.doc.length)&&(a=0,h=e.state.doc.length)}this.newSel=P.single(h,a)}}}function Vm(n,e){let t,{newSel:r}=e,i=n.state.selection.main,s=n.inputState.lastKeyTime>Date.now()-100?n.inputState.lastKeyCode:-1;if(e.bounds){let{from:o,to:l}=e.bounds,a=i.from,h=null;(s===8||j.android&&e.text.length<l-o)&&(a=i.to,h="end");let c=zx(n.state.doc.sliceString(o,l,Ri),e.text,a-o,h);c&&(j.chrome&&s==13&&c.toB==c.from+2&&e.text.slice(c.from,c.toB)==Ri+Ri&&c.toB--,t={from:o+c.from,to:o+c.toA,insert:fe.of(e.text.slice(c.from,c.toB).split(Ri))})}else r&&(!n.hasFocus&&n.state.facet(Mn)||r.main.eq(i))&&(r=null);if(!t&&!r)return!1;if(!t&&e.typeOver&&!i.empty&&r&&r.main.empty?t={from:i.from,to:i.to,insert:n.state.doc.slice(i.from,i.to)}:(j.mac||j.android)&&t&&t.from==t.to&&t.from==i.head-1&&/^\. ?$/.test(t.insert.toString())&&n.contentDOM.getAttribute("autocorrect")=="off"?(r&&t.insert.length==2&&(r=P.single(r.main.anchor-1,r.main.head-1)),t={from:t.from,to:t.to,insert:fe.of([t.insert.toString().replace("."," ")])}):t&&t.from>=i.from&&t.to<=i.to&&(t.from!=i.from||t.to!=i.to)&&i.to-i.from-(t.to-t.from)<=4?t={from:i.from,to:i.to,insert:n.state.doc.slice(i.from,t.from).append(t.insert).append(n.state.doc.slice(t.to,i.to))}:j.chrome&&t&&t.from==t.to&&t.from==i.head&&t.insert.toString()==`
 `&&n.lineWrapping&&(r&&(r=P.single(r.main.anchor-1,r.main.head-1)),t={from:i.from,to:i.to,insert:fe.of([" "])}),t)return Th(n,t,r,s);if(r&&!r.main.eq(i)){let o=!1,l="select";return n.inputState.lastSelectionTime>Date.now()-50&&(n.inputState.lastSelectionOrigin=="select"&&(o=!0),l=n.inputState.lastSelectionOrigin),n.dispatch({selection:r,scrollIntoView:o,userEvent:l}),!0}else return!1}function Th(n,e,t,r=-1){if(j.ios&&n.inputState.flushIOSKey(e))return!0;let i=n.state.selection.main;if(j.android&&(e.to==i.to&&(e.from==i.from||e.from==i.from-1&&n.state.sliceDoc(e.from,i.from)==" ")&&e.insert.length==1&&e.insert.lines==2&&Hr(n.contentDOM,"Enter",13)||(e.from==i.from-1&&e.to==i.to&&e.insert.length==0||r==8&&e.insert.length<e.to-e.from&&e.to>i.head)&&Hr(n.contentDOM,"Backspace",8)||e.from==i.from&&e.to==i.to+1&&e.insert.length==0&&Hr(n.contentDOM,"Delete",46)))return!0;let s=e.insert.toString();n.inputState.composing>=0&&n.inputState.composing++;let o,l=()=>o||(o=Vx(n,e,t));return n.state.facet(Tm).some(a=>a(n,e.from,e.to,s,l))||n.dispatch(l()),!0}function Vx(n,e,t){let r,i=n.state,s=i.selection.main;if(e.from>=s.from&&e.to<=s.to&&e.to-e.from>=(s.to-s.from)/3&&(!t||t.main.empty&&t.main.from==e.from+e.insert.length)&&n.inputState.composing<0){let l=s.from<e.from?i.sliceDoc(s.from,e.from):"",a=s.to>e.to?i.sliceDoc(e.to,s.to):"";r=i.replaceSelection(n.state.toText(l+e.insert.sliceString(0,void 0,n.state.lineBreak)+a))}else{let l=i.changes(e),a=t&&t.main.to<=l.newLength?t.main:void 0;if(i.selection.ranges.length>1&&n.inputState.composing>=0&&e.to<=s.to&&e.to>=s.to-10){let h=n.state.sliceDoc(e.from,e.to),c,f=t&&Dm(n,t.main.head);if(f){let p=e.insert.length-(e.to-e.from);c={from:f.from,to:f.to-p}}else c=n.state.doc.lineAt(s.head);let u=s.to-e.to,d=s.to-s.from;r=i.changeByRange(p=>{if(p.from==s.from&&p.to==s.to)return{changes:l,range:a||p.map(l)};let O=p.to-u,m=O-h.length;if(p.to-p.from!=d||n.state.sliceDoc(m,O)!=h||p.to>=c.from&&p.from<=c.to)return{range:p};let y=i.changes({from:m,to:O,insert:e.insert}),S=p.to-s.to;return{changes:y,range:a?P.range(Math.max(0,a.anchor+S),Math.max(0,a.head+S)):p.map(y)}})}else r={changes:l,selection:a&&i.selection.replaceRange(a)}}let o="input.type";return(n.composing||n.inputState.compositionPendingChange&&n.inputState.compositionEndedAt>Date.now()-50)&&(n.inputState.compositionPendingChange=!1,o+=".compose",n.inputState.compositionFirstChange&&(o+=".start",n.inputState.compositionFirstChange=!1)),i.update(r,{userEvent:o,scrollIntoView:!0})}function zx(n,e,t,r){let i=Math.min(n.length,e.length),s=0;for(;s<i&&n.charCodeAt(s)==e.charCodeAt(s);)s++;if(s==i&&n.length==e.length)return null;let o=n.length,l=e.length;for(;o>0&&l>0&&n.charCodeAt(o-1)==e.charCodeAt(l-1);)o--,l--;if(r=="end"){let a=Math.max(0,s-Math.min(o,l));t-=o+a-s}if(o<s&&n.length<e.length){let a=t<=s&&t>=o?s-t:0;s-=a,l=s+(l-o),o=s}else if(l<s){let a=t<=s&&t>=l?s-t:0;s-=a,o=s+(o-l),l=s}return{from:s,toA:o,toB:l}}function jx(n){let e=[];if(n.root.activeElement!=n.contentDOM)return e;let{anchorNode:t,anchorOffset:r,focusNode:i,focusOffset:s}=n.observer.selectionRange;return t&&(e.push(new xu(t,r)),(i!=t||s!=r)&&e.push(new xu(i,s))),e}function Yx(n,e){if(n.length==0)return null;let t=n[0].pos,r=n.length==2?n[1].pos:t;return t>-1&&r>-1?P.single(t+e,r+e):null}class Wx{setSelectionOrigin(e){this.lastSelectionOrigin=e,this.lastSelectionTime=Date.now()}constructor(e){this.view=e,this.lastKeyCode=0,this.lastKeyTime=0,this.lastTouchTime=0,this.lastFocusTime=0,this.lastScrollTop=0,this.lastScrollLeft=0,this.pendingIOSKey=void 0,this.tabFocusMode=-1,this.lastSelectionOrigin=null,this.lastSelectionTime=0,this.lastContextMenu=0,this.scrollHandlers=[],this.handlers=Object.create(null),this.composing=-1,this.compositionFirstChange=null,this.compositionEndedAt=0,this.compositionPendingKey=!1,this.compositionPendingChange=!1,this.mouseSelection=null,this.draggedContent=null,this.handleEvent=this.handleEvent.bind(this),this.notifiedFocused=e.hasFocus,j.safari&&e.contentDOM.addEventListener("input",()=>null),j.gecko&&oQ(e.contentDOM.ownerDocument)}handleEvent(e){!Kx(this.view,e)||this.ignoreDuringComposition(e)||e.type=="keydown"&&this.keydown(e)||(this.view.updateState!=0?Promise.resolve().then(()=>this.runHandlers(e.type,e)):this.runHandlers(e.type,e))}runHandlers(e,t){let r=this.handlers[e];if(r){for(let i of r.observers)i(this.view,t);for(let i of r.handlers){if(t.defaultPrevented)break;if(i(this.view,t)){t.preventDefault();break}}}}ensureHandlers(e){let t=Bx(e),r=this.handlers,i=this.view.contentDOM;for(let s in t)if(s!="scroll"){let o=!t[s].handlers.length,l=r[s];l&&o!=!l.handlers.length&&(i.removeEventListener(s,this.handleEvent),l=null),l||i.addEventListener(s,this.handleEvent,{passive:o})}for(let s in r)s!="scroll"&&!t[s]&&i.removeEventListener(s,this.handleEvent);this.handlers=t}keydown(e){if(this.lastKeyCode=e.keyCode,this.lastKeyTime=Date.now(),e.keyCode==9&&this.tabFocusMode>-1&&(!this.tabFocusMode||Date.now()<=this.tabFocusMode))return!0;if(this.tabFocusMode>0&&e.keyCode!=27&&jm.indexOf(e.keyCode)<0&&(this.tabFocusMode=-1),j.android&&j.chrome&&!e.synthetic&&(e.keyCode==13||e.keyCode==8))return this.view.observer.delayAndroidKey(e.key,e.keyCode),!0;let t;return j.ios&&!e.synthetic&&!e.altKey&&!e.metaKey&&((t=zm.find(r=>r.keyCode==e.keyCode))&&!e.ctrlKey||Ix.indexOf(e.key)>-1&&e.ctrlKey&&!e.shiftKey)?(this.pendingIOSKey=t||e,setTimeout(()=>this.flushIOSKey(),250),!0):(e.keyCode!=229&&this.view.observer.forceFlush(),!1)}flushIOSKey(e){let t=this.pendingIOSKey;return!t||t.key=="Enter"&&e&&e.from<e.to&&/^\S+$/.test(e.insert.toString())?!1:(this.pendingIOSKey=void 0,Hr(this.view.contentDOM,t.key,t.keyCode,t instanceof KeyboardEvent?t:void 0))}ignoreDuringComposition(e){return/^key/.test(e.type)?this.composing>0?!0:j.safari&&!j.ios&&this.compositionPendingKey&&Date.now()-this.compositionEndedAt<100?(this.compositionPendingKey=!1,!0):!1:!1}startMouseSelection(e){this.mouseSelection&&this.mouseSelection.destroy(),this.mouseSelection=e}update(e){this.view.observer.update(e),this.mouseSelection&&this.mouseSelection.update(e),this.draggedContent&&e.docChanged&&(this.draggedContent=this.draggedContent.map(e.changes)),e.transactions.length&&(this.lastKeyCode=this.lastSelectionTime=0)}destroy(){this.mouseSelection&&this.mouseSelection.destroy()}}function Qu(n,e){return(t,r)=>{try{return e.call(n,r,t)}catch(i){xt(t.state,i)}}}function Bx(n){let e=Object.create(null);function t(r){return e[r]||(e[r]={observers:[],handlers:[]})}for(let r of n){let i=r.spec,s=i&&i.plugin.domEventHandlers,o=i&&i.plugin.domEventObservers;if(s)for(let l in s){let a=s[l];a&&t(l).handlers.push(Qu(r.value,a))}if(o)for(let l in o){let a=o[l];a&&t(l).observers.push(Qu(r.value,a))}}for(let r in Jt)t(r).handlers.push(Jt[r]);for(let r in Wt)t(r).observers.push(Wt[r]);return e}const zm=[{key:"Backspace",keyCode:8,inputType:"deleteContentBackward"},{key:"Enter",keyCode:13,inputType:"insertParagraph"},{key:"Enter",keyCode:13,inputType:"insertLineBreak"},{key:"Delete",keyCode:46,inputType:"deleteContentForward"}],Ix="dthko",jm=[16,17,18,20,91,92,224,225],Ys=6;function Ws(n){return Math.max(0,n)*.7+8}function Nx(n,e){return Math.max(Math.abs(n.clientX-e.clientX),Math.abs(n.clientY-e.clientY))}class Ux{constructor(e,t,r,i){this.view=e,this.startEvent=t,this.style=r,this.mustSelect=i,this.scrollSpeed={x:0,y:0},this.scrolling=-1,this.lastEvent=t,this.scrollParents=tx(e.contentDOM),this.atoms=e.state.facet(Ph).map(o=>o(e));let s=e.contentDOM.ownerDocument;s.addEventListener("mousemove",this.move=this.move.bind(this)),s.addEventListener("mouseup",this.up=this.up.bind(this)),this.extend=t.shiftKey,this.multiple=e.state.facet(pe.allowMultipleSelections)&&Gx(e,t),this.dragging=Hx(e,t)&&Bm(t)==1?null:!1}start(e){this.dragging===!1&&this.select(e)}move(e){if(e.buttons==0)return this.destroy();if(this.dragging||this.dragging==null&&Nx(this.startEvent,e)<10)return;this.select(this.lastEvent=e);let t=0,r=0,i=0,s=0,o=this.view.win.innerWidth,l=this.view.win.innerHeight;this.scrollParents.x&&({left:i,right:o}=this.scrollParents.x.getBoundingClientRect()),this.scrollParents.y&&({top:s,bottom:l}=this.scrollParents.y.getBoundingClientRect());let a=$h(this.view);e.clientX-a.left<=i+Ys?t=-Ws(i-e.clientX):e.clientX+a.right>=o-Ys&&(t=Ws(e.clientX-o)),e.clientY-a.top<=s+Ys?r=-Ws(s-e.clientY):e.clientY+a.bottom>=l-Ys&&(r=Ws(e.clientY-l)),this.setScrollSpeed(t,r)}up(e){this.dragging==null&&this.select(this.lastEvent),this.dragging||e.preventDefault(),this.destroy()}destroy(){this.setScrollSpeed(0,0);let e=this.view.contentDOM.ownerDocument;e.removeEventListener("mousemove",this.move),e.removeEventListener("mouseup",this.up),this.view.inputState.mouseSelection=this.view.inputState.draggedContent=null}setScrollSpeed(e,t){this.scrollSpeed={x:e,y:t},e||t?this.scrolling<0&&(this.scrolling=setInterval(()=>this.scroll(),50)):this.scrolling>-1&&(clearInterval(this.scrolling),this.scrolling=-1)}scroll(){let{x:e,y:t}=this.scrollSpeed;e&&this.scrollParents.x&&(this.scrollParents.x.scrollLeft+=e,e=0),t&&this.scrollParents.y&&(this.scrollParents.y.scrollTop+=t,t=0),(e||t)&&this.view.win.scrollBy(e,t),this.dragging===!1&&this.select(this.lastEvent)}skipAtoms(e){let t=null;for(let r=0;r<e.ranges.length;r++){let i=e.ranges[r],s=null;if(i.empty){let o=Oo(this.atoms,i.from,0);o!=i.from&&(s=P.cursor(o,-1))}else{let o=Oo(this.atoms,i.from,-1),l=Oo(this.atoms,i.to,1);(o!=i.from||l!=i.to)&&(s=P.range(i.from==i.anchor?o:l,i.from==i.head?o:l))}s&&(t||(t=e.ranges.slice()),t[r]=s)}return t?P.create(t,e.mainIndex):e}select(e){let{view:t}=this,r=this.skipAtoms(this.style.get(e,this.extend,this.multiple));(this.mustSelect||!r.eq(t.state.selection,this.dragging===!1))&&this.view.dispatch({selection:r,userEvent:"select.pointer"}),this.mustSelect=!1}update(e){e.transactions.some(t=>t.isUserEvent("input.type"))?this.destroy():this.style.update(e)&&setTimeout(()=>this.select(this.lastEvent),20)}}function Gx(n,e){let t=n.state.facet(wm);return t.length?t[0](e):j.mac?e.metaKey:e.ctrlKey}function Fx(n,e){let t=n.state.facet(km);return t.length?t[0](e):j.mac?!e.altKey:!e.ctrlKey}function Hx(n,e){let{main:t}=n.state.selection;if(t.empty)return!1;let r=as(n.root);if(!r||r.rangeCount==0)return!0;let i=r.getRangeAt(0).getClientRects();for(let s=0;s<i.length;s++){let o=i[s];if(o.left<=e.clientX&&o.right>=e.clientX&&o.top<=e.clientY&&o.bottom>=e.clientY)return!0}return!1}function Kx(n,e){if(!e.bubbles)return!0;if(e.defaultPrevented)return!1;for(let t=e.target,r;t!=n.contentDOM;t=t.parentNode)if(!t||t.nodeType==11||(r=we.get(t))&&r.ignoreEvent(e))return!1;return!0}const Jt=Object.create(null),Wt=Object.create(null),Ym=j.ie&&j.ie_version<15||j.ios&&j.webkit_version<604;function Jx(n){let e=n.dom.parentNode;if(!e)return;let t=e.appendChild(document.createElement("textarea"));t.style.cssText="position: fixed; left: -10000px; top: 10px",t.focus(),setTimeout(()=>{n.focus(),t.remove(),Wm(n,t.value)},50)}function wl(n,e,t){for(let r of n.facet(e))t=r(t,n);return t}function Wm(n,e){e=wl(n.state,Qh,e);let{state:t}=n,r,i=1,s=t.toText(e),o=s.lines==t.selection.ranges.length;if(wc!=null&&t.selection.ranges.every(a=>a.empty)&&wc==s.toString()){let a=-1;r=t.changeByRange(h=>{let c=t.doc.lineAt(h.from);if(c.from==a)return{range:h};a=c.from;let f=t.toText((o?s.line(i++).text:e)+t.lineBreak);return{changes:{from:c.from,insert:f},range:P.cursor(h.from+f.length)}})}else o?r=t.changeByRange(a=>{let h=s.line(i++);return{changes:{from:a.from,to:a.to,insert:h.text},range:P.cursor(a.from+h.length)}}):r=t.replaceSelection(s);n.dispatch(r,{userEvent:"input.paste",scrollIntoView:!0})}Wt.scroll=n=>{n.inputState.lastScrollTop=n.scrollDOM.scrollTop,n.inputState.lastScrollLeft=n.scrollDOM.scrollLeft};Jt.keydown=(n,e)=>(n.inputState.setSelectionOrigin("select"),e.keyCode==27&&n.inputState.tabFocusMode!=0&&(n.inputState.tabFocusMode=Date.now()+2e3),!1);Wt.touchstart=(n,e)=>{n.inputState.lastTouchTime=Date.now(),n.inputState.setSelectionOrigin("select.pointer")};Wt.touchmove=n=>{n.inputState.setSelectionOrigin("select.pointer")};Jt.mousedown=(n,e)=>{if(n.observer.flush(),n.inputState.lastTouchTime>Date.now()-2e3)return!1;let t=null;for(let r of n.state.facet(Pm))if(t=r(n,e),t)break;if(!t&&e.button==0&&(t=nQ(n,e)),t){let r=!n.hasFocus;n.inputState.startMouseSelection(new Ux(n,e,t,r)),r&&n.observer.ignore(()=>{sm(n.contentDOM);let s=n.root.activeElement;s&&!s.contains(n.contentDOM)&&s.blur()});let i=n.inputState.mouseSelection;if(i)return i.start(e),i.dragging===!1}return!1};function wu(n,e,t,r){if(r==1)return P.cursor(e,t);if(r==2)return Cx(n.state,e,t);{let i=qe.find(n.docView,e),s=n.state.doc.lineAt(i?i.posAtEnd:e),o=i?i.posAtStart:s.from,l=i?i.posAtEnd:s.to;return l<n.state.doc.length&&l==s.to&&l++,P.range(o,l)}}let ku=(n,e,t)=>e>=t.top&&e<=t.bottom&&n>=t.left&&n<=t.right;function eQ(n,e,t,r){let i=qe.find(n.docView,e);if(!i)return 1;let s=e-i.posAtStart;if(s==0)return 1;if(s==i.length)return-1;let o=i.coordsAt(s,-1);if(o&&ku(t,r,o))return-1;let l=i.coordsAt(s,1);return l&&ku(t,r,l)?1:o&&o.bottom>=r?-1:1}function Pu(n,e){let t=n.posAtCoords({x:e.clientX,y:e.clientY},!1);return{pos:t,bias:eQ(n,t,e.clientX,e.clientY)}}const tQ=j.ie&&j.ie_version<=11;let $u=null,Tu=0,Cu=0;function Bm(n){if(!tQ)return n.detail;let e=$u,t=Cu;return $u=n,Cu=Date.now(),Tu=!e||t>Date.now()-400&&Math.abs(e.clientX-n.clientX)<2&&Math.abs(e.clientY-n.clientY)<2?(Tu+1)%3:1}function nQ(n,e){let t=Pu(n,e),r=Bm(e),i=n.state.selection;return{update(s){s.docChanged&&(t.pos=s.changes.mapPos(t.pos),i=i.map(s.changes))},get(s,o,l){let a=Pu(n,s),h,c=wu(n,a.pos,a.bias,r);if(t.pos!=a.pos&&!o){let f=wu(n,t.pos,t.bias,r),u=Math.min(f.from,c.from),d=Math.max(f.to,c.to);c=u<c.from?P.range(u,d):P.range(d,u)}return o?i.replaceRange(i.main.extend(c.from,c.to)):l&&r==1&&i.ranges.length>1&&(h=rQ(i,a.pos))?h:l?i.addRange(c):P.create([c])}}}function rQ(n,e){for(let t=0;t<n.ranges.length;t++){let{from:r,to:i}=n.ranges[t];if(r<=e&&i>=e)return P.create(n.ranges.slice(0,t).concat(n.ranges.slice(t+1)),n.mainIndex==t?0:n.mainIndex-(n.mainIndex>t?1:0))}return null}Jt.dragstart=(n,e)=>{let{selection:{main:t}}=n.state;if(e.target.draggable){let i=n.docView.nearest(e.target);if(i&&i.isWidget){let s=i.posAtStart,o=s+i.length;(s>=t.to||o<=t.from)&&(t=P.range(s,o))}}let{inputState:r}=n;return r.mouseSelection&&(r.mouseSelection.dragging=!0),r.draggedContent=t,e.dataTransfer&&(e.dataTransfer.setData("Text",wl(n.state,wh,n.state.sliceDoc(t.from,t.to))),e.dataTransfer.effectAllowed="copyMove"),!1};Jt.dragend=n=>(n.inputState.draggedContent=null,!1);function _u(n,e,t,r){if(t=wl(n.state,Qh,t),!t)return;let i=n.posAtCoords({x:e.clientX,y:e.clientY},!1),{draggedContent:s}=n.inputState,o=r&&s&&Fx(n,e)?{from:s.from,to:s.to}:null,l={from:i,insert:t},a=n.state.changes(o?[o,l]:l);n.focus(),n.dispatch({changes:a,selection:{anchor:a.mapPos(i,-1),head:a.mapPos(i,1)},userEvent:o?"move.drop":"input.drop"}),n.inputState.draggedContent=null}Jt.drop=(n,e)=>{if(!e.dataTransfer)return!1;if(n.state.readOnly)return!0;let t=e.dataTransfer.files;if(t&&t.length){let r=Array(t.length),i=0,s=()=>{++i==t.length&&_u(n,e,r.filter(o=>o!=null).join(n.state.lineBreak),!1)};for(let o=0;o<t.length;o++){let l=new FileReader;l.onerror=s,l.onload=()=>{/[\x00-\x08\x0e-\x1f]{2}/.test(l.result)||(r[o]=l.result),s()},l.readAsText(t[o])}return!0}else{let r=e.dataTransfer.getData("Text");if(r)return _u(n,e,r,!0),!0}return!1};Jt.paste=(n,e)=>{if(n.state.readOnly)return!0;n.observer.flush();let t=Ym?null:e.clipboardData;return t?(Wm(n,t.getData("text/plain")||t.getData("text/uri-list")),!0):(Jx(n),!1)};function iQ(n,e){let t=n.dom.parentNode;if(!t)return;let r=t.appendChild(document.createElement("textarea"));r.style.cssText="position: fixed; left: -10000px; top: 10px",r.value=e,r.focus(),r.selectionEnd=e.length,r.selectionStart=0,setTimeout(()=>{r.remove(),n.focus()},50)}function sQ(n){let e=[],t=[],r=!1;for(let i of n.selection.ranges)i.empty||(e.push(n.sliceDoc(i.from,i.to)),t.push(i));if(!e.length){let i=-1;for(let{from:s}of n.selection.ranges){let o=n.doc.lineAt(s);o.number>i&&(e.push(o.text),t.push({from:o.from,to:Math.min(n.doc.length,o.to+1)})),i=o.number}r=!0}return{text:wl(n,wh,e.join(n.lineBreak)),ranges:t,linewise:r}}let wc=null;Jt.copy=Jt.cut=(n,e)=>{let{text:t,ranges:r,linewise:i}=sQ(n.state);if(!t&&!i)return!1;wc=i?t:null,e.type=="cut"&&!n.state.readOnly&&n.dispatch({changes:r,scrollIntoView:!0,userEvent:"delete.cut"});let s=Ym?null:e.clipboardData;return s?(s.clearData(),s.setData("text/plain",t),!0):(iQ(n,t),!1)};const Im=Wn.define();function Nm(n,e){let t=[];for(let r of n.facet(Cm)){let i=r(n,e);i&&t.push(i)}return t.length?n.update({effects:t,annotations:Im.of(!0)}):null}function Um(n){setTimeout(()=>{let e=n.hasFocus;if(e!=n.inputState.notifiedFocused){let t=Nm(n.state,e);t?n.dispatch(t):n.update([])}},10)}Wt.focus=n=>{n.inputState.lastFocusTime=Date.now(),!n.scrollDOM.scrollTop&&(n.inputState.lastScrollTop||n.inputState.lastScrollLeft)&&(n.scrollDOM.scrollTop=n.inputState.lastScrollTop,n.scrollDOM.scrollLeft=n.inputState.lastScrollLeft),Um(n)};Wt.blur=n=>{n.observer.clearSelectionRange(),Um(n)};Wt.compositionstart=Wt.compositionupdate=n=>{n.observer.editContext||(n.inputState.compositionFirstChange==null&&(n.inputState.compositionFirstChange=!0),n.inputState.composing<0&&(n.inputState.composing=0))};Wt.compositionend=n=>{n.observer.editContext||(n.inputState.composing=-1,n.inputState.compositionEndedAt=Date.now(),n.inputState.compositionPendingKey=!0,n.inputState.compositionPendingChange=n.observer.pendingRecords().length>0,n.inputState.compositionFirstChange=null,j.chrome&&j.android?n.observer.flushSoon():n.inputState.compositionPendingChange?Promise.resolve().then(()=>n.observer.flush()):setTimeout(()=>{n.inputState.composing<0&&n.docView.hasComposition&&n.update([])},50))};Wt.contextmenu=n=>{n.inputState.lastContextMenu=Date.now()};Jt.beforeinput=(n,e)=>{var t,r;if(e.inputType=="insertReplacementText"&&n.observer.editContext){let s=(t=e.dataTransfer)===null||t===void 0?void 0:t.getData("text/plain"),o=e.getTargetRanges();if(s&&o.length){let l=o[0],a=n.posAtDOM(l.startContainer,l.startOffset),h=n.posAtDOM(l.endContainer,l.endOffset);return Th(n,{from:a,to:h,insert:n.state.toText(s)},null),!0}}let i;if(j.chrome&&j.android&&(i=zm.find(s=>s.inputType==e.inputType))&&(n.observer.delayAndroidKey(i.key,i.keyCode),i.key=="Backspace"||i.key=="Delete")){let s=((r=window.visualViewport)===null||r===void 0?void 0:r.height)||0;setTimeout(()=>{var o;(((o=window.visualViewport)===null||o===void 0?void 0:o.height)||0)>s+10&&n.hasFocus&&(n.contentDOM.blur(),n.focus())},100)}return j.ios&&e.inputType=="deleteContentForward"&&n.observer.flushSoon(),j.safari&&e.inputType=="insertText"&&n.inputState.composing>=0&&setTimeout(()=>Wt.compositionend(n,e),20),!1};const Lu=new Set;function oQ(n){Lu.has(n)||(Lu.add(n),n.addEventListener("copy",()=>{}),n.addEventListener("cut",()=>{}))}const Ru=["pre-wrap","normal","pre-line","break-spaces"];let ai=!1;function Mu(){ai=!1}class lQ{constructor(e){this.lineWrapping=e,this.doc=fe.empty,this.heightSamples={},this.lineHeight=14,this.charWidth=7,this.textHeight=14,this.lineLength=30}heightForGap(e,t){let r=this.doc.lineAt(t).number-this.doc.lineAt(e).number+1;return this.lineWrapping&&(r+=Math.max(0,Math.ceil((t-e-r*this.lineLength*.5)/this.lineLength))),this.lineHeight*r}heightForLine(e){return this.lineWrapping?(1+Math.max(0,Math.ceil((e-this.lineLength)/(this.lineLength-5))))*this.lineHeight:this.lineHeight}setDoc(e){return this.doc=e,this}mustRefreshForWrapping(e){return Ru.indexOf(e)>-1!=this.lineWrapping}mustRefreshForHeights(e){let t=!1;for(let r=0;r<e.length;r++){let i=e[r];i<0?r++:this.heightSamples[Math.floor(i*10)]||(t=!0,this.heightSamples[Math.floor(i*10)]=!0)}return t}refresh(e,t,r,i,s,o){let l=Ru.indexOf(e)>-1,a=Math.round(t)!=Math.round(this.lineHeight)||this.lineWrapping!=l;if(this.lineWrapping=l,this.lineHeight=t,this.charWidth=r,this.textHeight=i,this.lineLength=s,a){this.heightSamples={};for(let h=0;h<o.length;h++){let c=o[h];c<0?h++:this.heightSamples[Math.floor(c*10)]=!0}}return a}}class aQ{constructor(e,t){this.from=e,this.heights=t,this.index=0}get more(){return this.index<this.heights.length}}class mn{constructor(e,t,r,i,s){this.from=e,this.length=t,this.top=r,this.height=i,this._content=s}get type(){return typeof this._content=="number"?ft.Text:Array.isArray(this._content)?this._content:this._content.type}get to(){return this.from+this.length}get bottom(){return this.top+this.height}get widget(){return this._content instanceof cr?this._content.widget:null}get widgetLineBreaks(){return typeof this._content=="number"?this._content:0}join(e){let t=(Array.isArray(this._content)?this._content:[this]).concat(Array.isArray(e._content)?e._content:[e]);return new mn(this.from,this.length+e.length,this.top,this.height+e.height,t)}}var Ce=function(n){return n[n.ByPos=0]="ByPos",n[n.ByHeight=1]="ByHeight",n[n.ByPosNoHeight=2]="ByPosNoHeight",n}(Ce||(Ce={}));const mo=.001;class ut{constructor(e,t,r=2){this.length=e,this.height=t,this.flags=r}get outdated(){return(this.flags&2)>0}set outdated(e){this.flags=(e?2:0)|this.flags&-3}setHeight(e){this.height!=e&&(Math.abs(this.height-e)>mo&&(ai=!0),this.height=e)}replace(e,t,r){return ut.of(r)}decomposeLeft(e,t){t.push(this)}decomposeRight(e,t){t.push(this)}applyChanges(e,t,r,i){let s=this,o=r.doc;for(let l=i.length-1;l>=0;l--){let{fromA:a,toA:h,fromB:c,toB:f}=i[l],u=s.lineAt(a,Ce.ByPosNoHeight,r.setDoc(t),0,0),d=u.to>=h?u:s.lineAt(h,Ce.ByPosNoHeight,r,0,0);for(f+=d.to-h,h=d.to;l>0&&u.from<=i[l-1].toA;)a=i[l-1].fromA,c=i[l-1].fromB,l--,a<u.from&&(u=s.lineAt(a,Ce.ByPosNoHeight,r,0,0));c+=u.from-a,a=u.from;let p=Ch.build(r.setDoc(o),e,c,f);s=Do(s,s.replace(a,h,p))}return s.updateHeight(r,0)}static empty(){return new _t(0,0)}static of(e){if(e.length==1)return e[0];let t=0,r=e.length,i=0,s=0;for(;;)if(t==r)if(i>s*2){let l=e[t-1];l.break?e.splice(--t,1,l.left,null,l.right):e.splice(--t,1,l.left,l.right),r+=1+l.break,i-=l.size}else if(s>i*2){let l=e[r];l.break?e.splice(r,1,l.left,null,l.right):e.splice(r,1,l.left,l.right),r+=2+l.break,s-=l.size}else break;else if(i<s){let l=e[t++];l&&(i+=l.size)}else{let l=e[--r];l&&(s+=l.size)}let o=0;return e[t-1]==null?(o=1,t--):e[t]==null&&(o=1,r++),new cQ(ut.of(e.slice(0,t)),o,ut.of(e.slice(r)))}}function Do(n,e){return n==e?n:(n.constructor!=e.constructor&&(ai=!0),e)}ut.prototype.size=1;class Gm extends ut{constructor(e,t,r){super(e,t),this.deco=r}blockAt(e,t,r,i){return new mn(i,this.length,r,this.height,this.deco||0)}lineAt(e,t,r,i,s){return this.blockAt(0,r,i,s)}forEachLine(e,t,r,i,s,o){e<=s+this.length&&t>=s&&o(this.blockAt(0,r,i,s))}updateHeight(e,t=0,r=!1,i){return i&&i.from<=t&&i.more&&this.setHeight(i.heights[i.index++]),this.outdated=!1,this}toString(){return`block(${this.length})`}}class _t extends Gm{constructor(e,t){super(e,t,null),this.collapsed=0,this.widgetHeight=0,this.breaks=0}blockAt(e,t,r,i){return new mn(i,this.length,r,this.height,this.breaks)}replace(e,t,r){let i=r[0];return r.length==1&&(i instanceof _t||i instanceof Ge&&i.flags&4)&&Math.abs(this.length-i.length)<10?(i instanceof Ge?i=new _t(i.length,this.height):i.height=this.height,this.outdated||(i.outdated=!1),i):ut.of(r)}updateHeight(e,t=0,r=!1,i){return i&&i.from<=t&&i.more?this.setHeight(i.heights[i.index++]):(r||this.outdated)&&this.setHeight(Math.max(this.widgetHeight,e.heightForLine(this.length-this.collapsed))+this.breaks*e.lineHeight),this.outdated=!1,this}toString(){return`line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`}}class Ge extends ut{constructor(e){super(e,0)}heightMetrics(e,t){let r=e.doc.lineAt(t).number,i=e.doc.lineAt(t+this.length).number,s=i-r+1,o,l=0;if(e.lineWrapping){let a=Math.min(this.height,e.lineHeight*s);o=a/s,this.length>s+1&&(l=(this.height-a)/(this.length-s-1))}else o=this.height/s;return{firstLine:r,lastLine:i,perLine:o,perChar:l}}blockAt(e,t,r,i){let{firstLine:s,lastLine:o,perLine:l,perChar:a}=this.heightMetrics(t,i);if(t.lineWrapping){let h=i+(e<t.lineHeight?0:Math.round(Math.max(0,Math.min(1,(e-r)/this.height))*this.length)),c=t.doc.lineAt(h),f=l+c.length*a,u=Math.max(r,e-f/2);return new mn(c.from,c.length,u,f,0)}else{let h=Math.max(0,Math.min(o-s,Math.floor((e-r)/l))),{from:c,length:f}=t.doc.line(s+h);return new mn(c,f,r+l*h,l,0)}}lineAt(e,t,r,i,s){if(t==Ce.ByHeight)return this.blockAt(e,r,i,s);if(t==Ce.ByPosNoHeight){let{from:d,to:p}=r.doc.lineAt(e);return new mn(d,p-d,0,0,0)}let{firstLine:o,perLine:l,perChar:a}=this.heightMetrics(r,s),h=r.doc.lineAt(e),c=l+h.length*a,f=h.number-o,u=i+l*f+a*(h.from-s-f);return new mn(h.from,h.length,Math.max(i,Math.min(u,i+this.height-c)),c,0)}forEachLine(e,t,r,i,s,o){e=Math.max(e,s),t=Math.min(t,s+this.length);let{firstLine:l,perLine:a,perChar:h}=this.heightMetrics(r,s);for(let c=e,f=i;c<=t;){let u=r.doc.lineAt(c);if(c==e){let p=u.number-l;f+=a*p+h*(e-s-p)}let d=a+h*u.length;o(new mn(u.from,u.length,f,d,0)),f+=d,c=u.to+1}}replace(e,t,r){let i=this.length-t;if(i>0){let s=r[r.length-1];s instanceof Ge?r[r.length-1]=new Ge(s.length+i):r.push(null,new Ge(i-1))}if(e>0){let s=r[0];s instanceof Ge?r[0]=new Ge(e+s.length):r.unshift(new Ge(e-1),null)}return ut.of(r)}decomposeLeft(e,t){t.push(new Ge(e-1),null)}decomposeRight(e,t){t.push(null,new Ge(this.length-e-1))}updateHeight(e,t=0,r=!1,i){let s=t+this.length;if(i&&i.from<=t+this.length&&i.more){let o=[],l=Math.max(t,i.from),a=-1;for(i.from>t&&o.push(new Ge(i.from-t-1).updateHeight(e,t));l<=s&&i.more;){let c=e.doc.lineAt(l).length;o.length&&o.push(null);let f=i.heights[i.index++];a==-1?a=f:Math.abs(f-a)>=mo&&(a=-2);let u=new _t(c,f);u.outdated=!1,o.push(u),l+=c+1}l<=s&&o.push(null,new Ge(s-l).updateHeight(e,l));let h=ut.of(o);return(a<0||Math.abs(h.height-this.height)>=mo||Math.abs(a-this.heightMetrics(e,t).perLine)>=mo)&&(ai=!0),Do(this,h)}else(r||this.outdated)&&(this.setHeight(e.heightForGap(t,t+this.length)),this.outdated=!1);return this}toString(){return`gap(${this.length})`}}class cQ extends ut{constructor(e,t,r){super(e.length+t+r.length,e.height+r.height,t|(e.outdated||r.outdated?2:0)),this.left=e,this.right=r,this.size=e.size+r.size}get break(){return this.flags&1}blockAt(e,t,r,i){let s=r+this.left.height;return e<s?this.left.blockAt(e,t,r,i):this.right.blockAt(e,t,s,i+this.left.length+this.break)}lineAt(e,t,r,i,s){let o=i+this.left.height,l=s+this.left.length+this.break,a=t==Ce.ByHeight?e<o:e<l,h=a?this.left.lineAt(e,t,r,i,s):this.right.lineAt(e,t,r,o,l);if(this.break||(a?h.to<l:h.from>l))return h;let c=t==Ce.ByPosNoHeight?Ce.ByPosNoHeight:Ce.ByPos;return a?h.join(this.right.lineAt(l,c,r,o,l)):this.left.lineAt(l,c,r,i,s).join(h)}forEachLine(e,t,r,i,s,o){let l=i+this.left.height,a=s+this.left.length+this.break;if(this.break)e<a&&this.left.forEachLine(e,t,r,i,s,o),t>=a&&this.right.forEachLine(e,t,r,l,a,o);else{let h=this.lineAt(a,Ce.ByPos,r,i,s);e<h.from&&this.left.forEachLine(e,h.from-1,r,i,s,o),h.to>=e&&h.from<=t&&o(h),t>h.to&&this.right.forEachLine(h.to+1,t,r,l,a,o)}}replace(e,t,r){let i=this.left.length+this.break;if(t<i)return this.balanced(this.left.replace(e,t,r),this.right);if(e>this.left.length)return this.balanced(this.left,this.right.replace(e-i,t-i,r));let s=[];e>0&&this.decomposeLeft(e,s);let o=s.length;for(let l of r)s.push(l);if(e>0&&Au(s,o-1),t<this.length){let l=s.length;this.decomposeRight(t,s),Au(s,l)}return ut.of(s)}decomposeLeft(e,t){let r=this.left.length;if(e<=r)return this.left.decomposeLeft(e,t);t.push(this.left),this.break&&(r++,e>=r&&t.push(null)),e>r&&this.right.decomposeLeft(e-r,t)}decomposeRight(e,t){let r=this.left.length,i=r+this.break;if(e>=i)return this.right.decomposeRight(e-i,t);e<r&&this.left.decomposeRight(e,t),this.break&&e<i&&t.push(null),t.push(this.right)}balanced(e,t){return e.size>2*t.size||t.size>2*e.size?ut.of(this.break?[e,null,t]:[e,t]):(this.left=Do(this.left,e),this.right=Do(this.right,t),this.setHeight(e.height+t.height),this.outdated=e.outdated||t.outdated,this.size=e.size+t.size,this.length=e.length+this.break+t.length,this)}updateHeight(e,t=0,r=!1,i){let{left:s,right:o}=this,l=t+s.length+this.break,a=null;return i&&i.from<=t+s.length&&i.more?a=s=s.updateHeight(e,t,r,i):s.updateHeight(e,t,r),i&&i.from<=l+o.length&&i.more?a=o=o.updateHeight(e,l,r,i):o.updateHeight(e,l,r),a?this.balanced(s,o):(this.height=this.left.height+this.right.height,this.outdated=!1,this)}toString(){return this.left+(this.break?" ":"-")+this.right}}function Au(n,e){let t,r;n[e]==null&&(t=n[e-1])instanceof Ge&&(r=n[e+1])instanceof Ge&&n.splice(e-1,3,new Ge(t.length+1+r.length))}const hQ=5;class Ch{constructor(e,t){this.pos=e,this.oracle=t,this.nodes=[],this.lineStart=-1,this.lineEnd=-1,this.covering=null,this.writtenTo=e}get isCovered(){return this.covering&&this.nodes[this.nodes.length-1]==this.covering}span(e,t){if(this.lineStart>-1){let r=Math.min(t,this.lineEnd),i=this.nodes[this.nodes.length-1];i instanceof _t?i.length+=r-this.pos:(r>this.pos||!this.isCovered)&&this.nodes.push(new _t(r-this.pos,-1)),this.writtenTo=r,t>r&&(this.nodes.push(null),this.writtenTo++,this.lineStart=-1)}this.pos=t}point(e,t,r){if(e<t||r.heightRelevant){let i=r.widget?r.widget.estimatedHeight:0,s=r.widget?r.widget.lineBreaks:0;i<0&&(i=this.oracle.lineHeight);let o=t-e;r.block?this.addBlock(new Gm(o,i,r)):(o||s||i>=hQ)&&this.addLineDeco(i,s,o)}else t>e&&this.span(e,t);this.lineEnd>-1&&this.lineEnd<this.pos&&(this.lineEnd=this.oracle.doc.lineAt(this.pos).to)}enterLine(){if(this.lineStart>-1)return;let{from:e,to:t}=this.oracle.doc.lineAt(this.pos);this.lineStart=e,this.lineEnd=t,this.writtenTo<e&&((this.writtenTo<e-1||this.nodes[this.nodes.length-1]==null)&&this.nodes.push(this.blankContent(this.writtenTo,e-1)),this.nodes.push(null)),this.pos>e&&this.nodes.push(new _t(this.pos-e,-1)),this.writtenTo=this.pos}blankContent(e,t){let r=new Ge(t-e);return this.oracle.doc.lineAt(e).to==t&&(r.flags|=4),r}ensureLine(){this.enterLine();let e=this.nodes.length?this.nodes[this.nodes.length-1]:null;if(e instanceof _t)return e;let t=new _t(0,-1);return this.nodes.push(t),t}addBlock(e){this.enterLine();let t=e.deco;t&&t.startSide>0&&!this.isCovered&&this.ensureLine(),this.nodes.push(e),this.writtenTo=this.pos=this.pos+e.length,t&&t.endSide>0&&(this.covering=e)}addLineDeco(e,t,r){let i=this.ensureLine();i.length+=r,i.collapsed+=r,i.widgetHeight=Math.max(i.widgetHeight,e),i.breaks+=t,this.writtenTo=this.pos=this.pos+r}finish(e){let t=this.nodes.length==0?null:this.nodes[this.nodes.length-1];this.lineStart>-1&&!(t instanceof _t)&&!this.isCovered?this.nodes.push(new _t(0,-1)):(this.writtenTo<this.pos||t==null)&&this.nodes.push(this.blankContent(this.writtenTo,this.pos));let r=e;for(let i of this.nodes)i instanceof _t&&i.updateHeight(this.oracle,r),r+=i?i.length:1;return this.nodes}static build(e,t,r,i){let s=new Ch(r,e);return de.spans(t,r,i,s,0),s.finish(r)}}function fQ(n,e,t){let r=new uQ;return de.compare(n,e,t,r,0),r.changes}class uQ{constructor(){this.changes=[]}compareRange(){}comparePoint(e,t,r,i){(e<t||r&&r.heightRelevant||i&&i.heightRelevant)&&po(e,t,this.changes,5)}}function dQ(n,e){let t=n.getBoundingClientRect(),r=n.ownerDocument,i=r.defaultView||window,s=Math.max(0,t.left),o=Math.min(i.innerWidth,t.right),l=Math.max(0,t.top),a=Math.min(i.innerHeight,t.bottom);for(let h=n.parentNode;h&&h!=r.body;)if(h.nodeType==1){let c=h,f=window.getComputedStyle(c);if((c.scrollHeight>c.clientHeight||c.scrollWidth>c.clientWidth)&&f.overflow!="visible"){let u=c.getBoundingClientRect();s=Math.max(s,u.left),o=Math.min(o,u.right),l=Math.max(l,u.top),a=Math.min(h==n.parentNode?i.innerHeight:a,u.bottom)}h=f.position=="absolute"||f.position=="fixed"?c.offsetParent:c.parentNode}else if(h.nodeType==11)h=h.host;else break;return{left:s-t.left,right:Math.max(s,o)-t.left,top:l-(t.top+e),bottom:Math.max(l,a)-(t.top+e)}}function pQ(n){let e=n.getBoundingClientRect(),t=n.ownerDocument.defaultView||window;return e.left<t.innerWidth&&e.right>0&&e.top<t.innerHeight&&e.bottom>0}function OQ(n,e){let t=n.getBoundingClientRect();return{left:0,right:t.right-t.left,top:e,bottom:t.bottom-(t.top+e)}}class aa{constructor(e,t,r,i){this.from=e,this.to=t,this.size=r,this.displaySize=i}static same(e,t){if(e.length!=t.length)return!1;for(let r=0;r<e.length;r++){let i=e[r],s=t[r];if(i.from!=s.from||i.to!=s.to||i.size!=s.size)return!1}return!0}draw(e,t){return U.replace({widget:new mQ(this.displaySize*(t?e.scaleY:e.scaleX),t)}).range(this.from,this.to)}}class mQ extends Bn{constructor(e,t){super(),this.size=e,this.vertical=t}eq(e){return e.size==this.size&&e.vertical==this.vertical}toDOM(){let e=document.createElement("div");return this.vertical?e.style.height=this.size+"px":(e.style.width=this.size+"px",e.style.height="2px",e.style.display="inline-block"),e}get estimatedHeight(){return this.vertical?this.size:-1}}class Zu{constructor(e){this.state=e,this.pixelViewport={left:0,right:window.innerWidth,top:0,bottom:0},this.inView=!0,this.paddingTop=0,this.paddingBottom=0,this.contentDOMWidth=0,this.contentDOMHeight=0,this.editorHeight=0,this.editorWidth=0,this.scrollTop=0,this.scrolledToBottom=!1,this.scaleX=1,this.scaleY=1,this.scrollAnchorPos=0,this.scrollAnchorHeight=-1,this.scaler=Xu,this.scrollTarget=null,this.printing=!1,this.mustMeasureContent=!0,this.defaultTextDirection=_e.LTR,this.visibleRanges=[],this.mustEnforceCursorAssoc=!1;let t=e.facet(kh).some(r=>typeof r!="function"&&r.class=="cm-lineWrapping");this.heightOracle=new lQ(t),this.stateDeco=e.facet(hs).filter(r=>typeof r!="function"),this.heightMap=ut.empty().applyChanges(this.stateDeco,fe.empty,this.heightOracle.setDoc(e.doc),[new jt(0,0,0,e.doc.length)]);for(let r=0;r<2&&(this.viewport=this.getViewport(0,null),!!this.updateForViewport());r++);this.updateViewportLines(),this.lineGaps=this.ensureLineGaps([]),this.lineGapDeco=U.set(this.lineGaps.map(r=>r.draw(this,!1))),this.computeVisibleRanges()}updateForViewport(){let e=[this.viewport],{main:t}=this.state.selection;for(let r=0;r<=1;r++){let i=r?t.head:t.anchor;if(!e.some(({from:s,to:o})=>i>=s&&i<=o)){let{from:s,to:o}=this.lineBlockAt(i);e.push(new Bs(s,o))}}return this.viewports=e.sort((r,i)=>r.from-i.from),this.updateScaler()}updateScaler(){let e=this.scaler;return this.scaler=this.heightMap.height<=7e6?Xu:new _h(this.heightOracle,this.heightMap,this.viewports),e.eq(this.scaler)?0:2}updateViewportLines(){this.viewportLines=[],this.heightMap.forEachLine(this.viewport.from,this.viewport.to,this.heightOracle.setDoc(this.state.doc),0,0,e=>{this.viewportLines.push(Mi(e,this.scaler))})}update(e,t=null){this.state=e.state;let r=this.stateDeco;this.stateDeco=this.state.facet(hs).filter(c=>typeof c!="function");let i=e.changedRanges,s=jt.extendWithRanges(i,fQ(r,this.stateDeco,e?e.changes:We.empty(this.state.doc.length))),o=this.heightMap.height,l=this.scrolledToBottom?null:this.scrollAnchorAt(this.scrollTop);Mu(),this.heightMap=this.heightMap.applyChanges(this.stateDeco,e.startState.doc,this.heightOracle.setDoc(this.state.doc),s),(this.heightMap.height!=o||ai)&&(e.flags|=2),l?(this.scrollAnchorPos=e.changes.mapPos(l.from,-1),this.scrollAnchorHeight=l.top):(this.scrollAnchorPos=-1,this.scrollAnchorHeight=o);let a=s.length?this.mapViewport(this.viewport,e.changes):this.viewport;(t&&(t.range.head<a.from||t.range.head>a.to)||!this.viewportIsAppropriate(a))&&(a=this.getViewport(0,t));let h=a.from!=this.viewport.from||a.to!=this.viewport.to;this.viewport=a,e.flags|=this.updateForViewport(),(h||!e.changes.empty||e.flags&2)&&this.updateViewportLines(),(this.lineGaps.length||this.viewport.to-this.viewport.from>4e3)&&this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps,e.changes))),e.flags|=this.computeVisibleRanges(e.changes),t&&(this.scrollTarget=t),!this.mustEnforceCursorAssoc&&e.selectionSet&&e.view.lineWrapping&&e.state.selection.main.empty&&e.state.selection.main.assoc&&!e.state.facet(Lm)&&(this.mustEnforceCursorAssoc=!0)}measure(e){let t=e.contentDOM,r=window.getComputedStyle(t),i=this.heightOracle,s=r.whiteSpace;this.defaultTextDirection=r.direction=="rtl"?_e.RTL:_e.LTR;let o=this.heightOracle.mustRefreshForWrapping(s),l=t.getBoundingClientRect(),a=o||this.mustMeasureContent||this.contentDOMHeight!=l.height;this.contentDOMHeight=l.height,this.mustMeasureContent=!1;let h=0,c=0;if(l.width&&l.height){let{scaleX:w,scaleY:k}=im(t,l);(w>.005&&Math.abs(this.scaleX-w)>.005||k>.005&&Math.abs(this.scaleY-k)>.005)&&(this.scaleX=w,this.scaleY=k,h|=16,o=a=!0)}let f=(parseInt(r.paddingTop)||0)*this.scaleY,u=(parseInt(r.paddingBottom)||0)*this.scaleY;(this.paddingTop!=f||this.paddingBottom!=u)&&(this.paddingTop=f,this.paddingBottom=u,h|=18),this.editorWidth!=e.scrollDOM.clientWidth&&(i.lineWrapping&&(a=!0),this.editorWidth=e.scrollDOM.clientWidth,h|=16);let d=e.scrollDOM.scrollTop*this.scaleY;this.scrollTop!=d&&(this.scrollAnchorHeight=-1,this.scrollTop=d),this.scrolledToBottom=lm(e.scrollDOM);let p=(this.printing?OQ:dQ)(t,this.paddingTop),O=p.top-this.pixelViewport.top,m=p.bottom-this.pixelViewport.bottom;this.pixelViewport=p;let y=this.pixelViewport.bottom>this.pixelViewport.top&&this.pixelViewport.right>this.pixelViewport.left;if(y!=this.inView&&(this.inView=y,y&&(a=!0)),!this.inView&&!this.scrollTarget&&!pQ(e.dom))return 0;let S=l.width;if((this.contentDOMWidth!=S||this.editorHeight!=e.scrollDOM.clientHeight)&&(this.contentDOMWidth=l.width,this.editorHeight=e.scrollDOM.clientHeight,h|=16),a){let w=e.docView.measureVisibleLineHeights(this.viewport);if(i.mustRefreshForHeights(w)&&(o=!0),o||i.lineWrapping&&Math.abs(S-this.contentDOMWidth)>i.charWidth){let{lineHeight:k,charWidth:R,textHeight:L}=e.docView.measureTextSize();o=k>0&&i.refresh(s,k,R,L,S/R,w),o&&(e.docView.minWidth=0,h|=16)}O>0&&m>0?c=Math.max(O,m):O<0&&m<0&&(c=Math.min(O,m)),Mu();for(let k of this.viewports){let R=k.from==this.viewport.from?w:e.docView.measureVisibleLineHeights(k);this.heightMap=(o?ut.empty().applyChanges(this.stateDeco,fe.empty,this.heightOracle,[new jt(0,0,0,e.state.doc.length)]):this.heightMap).updateHeight(i,0,o,new aQ(k.from,R))}ai&&(h|=2)}let Q=!this.viewportIsAppropriate(this.viewport,c)||this.scrollTarget&&(this.scrollTarget.range.head<this.viewport.from||this.scrollTarget.range.head>this.viewport.to);return Q&&(h&2&&(h|=this.updateScaler()),this.viewport=this.getViewport(c,this.scrollTarget),h|=this.updateForViewport()),(h&2||Q)&&this.updateViewportLines(),(this.lineGaps.length||this.viewport.to-this.viewport.from>4e3)&&this.updateLineGaps(this.ensureLineGaps(o?[]:this.lineGaps,e)),h|=this.computeVisibleRanges(),this.mustEnforceCursorAssoc&&(this.mustEnforceCursorAssoc=!1,e.docView.enforceCursorAssoc()),h}get visibleTop(){return this.scaler.fromDOM(this.pixelViewport.top)}get visibleBottom(){return this.scaler.fromDOM(this.pixelViewport.bottom)}getViewport(e,t){let r=.5-Math.max(-.5,Math.min(.5,e/1e3/2)),i=this.heightMap,s=this.heightOracle,{visibleTop:o,visibleBottom:l}=this,a=new Bs(i.lineAt(o-r*1e3,Ce.ByHeight,s,0,0).from,i.lineAt(l+(1-r)*1e3,Ce.ByHeight,s,0,0).to);if(t){let{head:h}=t.range;if(h<a.from||h>a.to){let c=Math.min(this.editorHeight,this.pixelViewport.bottom-this.pixelViewport.top),f=i.lineAt(h,Ce.ByPos,s,0,0),u;t.y=="center"?u=(f.top+f.bottom)/2-c/2:t.y=="start"||t.y=="nearest"&&h<a.from?u=f.top:u=f.bottom-c,a=new Bs(i.lineAt(u-1e3/2,Ce.ByHeight,s,0,0).from,i.lineAt(u+c+1e3/2,Ce.ByHeight,s,0,0).to)}}return a}mapViewport(e,t){let r=t.mapPos(e.from,-1),i=t.mapPos(e.to,1);return new Bs(this.heightMap.lineAt(r,Ce.ByPos,this.heightOracle,0,0).from,this.heightMap.lineAt(i,Ce.ByPos,this.heightOracle,0,0).to)}viewportIsAppropriate({from:e,to:t},r=0){if(!this.inView)return!0;let{top:i}=this.heightMap.lineAt(e,Ce.ByPos,this.heightOracle,0,0),{bottom:s}=this.heightMap.lineAt(t,Ce.ByPos,this.heightOracle,0,0),{visibleTop:o,visibleBottom:l}=this;return(e==0||i<=o-Math.max(10,Math.min(-r,250)))&&(t==this.state.doc.length||s>=l+Math.max(10,Math.min(r,250)))&&i>o-2*1e3&&s<l+2*1e3}mapLineGaps(e,t){if(!e.length||t.empty)return e;let r=[];for(let i of e)t.touchesRange(i.from,i.to)||r.push(new aa(t.mapPos(i.from),t.mapPos(i.to),i.size,i.displaySize));return r}ensureLineGaps(e,t){let r=this.heightOracle.lineWrapping,i=r?1e4:2e3,s=i>>1,o=i<<1;if(this.defaultTextDirection!=_e.LTR&&!r)return[];let l=[],a=(c,f,u,d)=>{if(f-c<s)return;let p=this.state.selection.main,O=[p.from];p.empty||O.push(p.to);for(let y of O)if(y>c&&y<f){a(c,y-10,u,d),a(y+10,f,u,d);return}let m=yQ(e,y=>y.from>=u.from&&y.to<=u.to&&Math.abs(y.from-c)<s&&Math.abs(y.to-f)<s&&!O.some(S=>y.from<S&&y.to>S));if(!m){if(f<u.to&&t&&r&&t.visibleRanges.some(Q=>Q.from<=f&&Q.to>=f)){let Q=t.moveToLineBoundary(P.cursor(f),!1,!0).head;Q>c&&(f=Q)}let y=this.gapSize(u,c,f,d),S=r||y<2e6?y:2e6;m=new aa(c,f,y,S)}l.push(m)},h=c=>{if(c.length<o||c.type!=ft.Text)return;let f=gQ(c.from,c.to,this.stateDeco);if(f.total<o)return;let u=this.scrollTarget?this.scrollTarget.range.head:null,d,p;if(r){let O=i/this.heightOracle.lineLength*this.heightOracle.lineHeight,m,y;if(u!=null){let S=Ns(f,u),Q=((this.visibleBottom-this.visibleTop)/2+O)/c.height;m=S-Q,y=S+Q}else m=(this.visibleTop-c.top-O)/c.height,y=(this.visibleBottom-c.top+O)/c.height;d=Is(f,m),p=Is(f,y)}else{let O=f.total*this.heightOracle.charWidth,m=i*this.heightOracle.charWidth,y=0;if(O>2e6)for(let R of e)R.from>=c.from&&R.from<c.to&&R.size!=R.displaySize&&R.from*this.heightOracle.charWidth+y<this.pixelViewport.left&&(y=R.size-R.displaySize);let S=this.pixelViewport.left+y,Q=this.pixelViewport.right+y,w,k;if(u!=null){let R=Ns(f,u),L=((Q-S)/2+m)/O;w=R-L,k=R+L}else w=(S-m)/O,k=(Q+m)/O;d=Is(f,w),p=Is(f,k)}d>c.from&&a(c.from,d,c,f),p<c.to&&a(p,c.to,c,f)};for(let c of this.viewportLines)Array.isArray(c.type)?c.type.forEach(h):h(c);return l}gapSize(e,t,r,i){let s=Ns(i,r)-Ns(i,t);return this.heightOracle.lineWrapping?e.height*s:i.total*this.heightOracle.charWidth*s}updateLineGaps(e){aa.same(e,this.lineGaps)||(this.lineGaps=e,this.lineGapDeco=U.set(e.map(t=>t.draw(this,this.heightOracle.lineWrapping))))}computeVisibleRanges(e){let t=this.stateDeco;this.lineGaps.length&&(t=t.concat(this.lineGapDeco));let r=[];de.spans(t,this.viewport.from,this.viewport.to,{span(s,o){r.push({from:s,to:o})},point(){}},20);let i=0;if(r.length!=this.visibleRanges.length)i=12;else for(let s=0;s<r.length&&!(i&8);s++){let o=this.visibleRanges[s],l=r[s];(o.from!=l.from||o.to!=l.to)&&(i|=4,e&&e.mapPos(o.from,-1)==l.from&&e.mapPos(o.to,1)==l.to||(i|=8))}return this.visibleRanges=r,i}lineBlockAt(e){return e>=this.viewport.from&&e<=this.viewport.to&&this.viewportLines.find(t=>t.from<=e&&t.to>=e)||Mi(this.heightMap.lineAt(e,Ce.ByPos,this.heightOracle,0,0),this.scaler)}lineBlockAtHeight(e){return e>=this.viewportLines[0].top&&e<=this.viewportLines[this.viewportLines.length-1].bottom&&this.viewportLines.find(t=>t.top<=e&&t.bottom>=e)||Mi(this.heightMap.lineAt(this.scaler.fromDOM(e),Ce.ByHeight,this.heightOracle,0,0),this.scaler)}scrollAnchorAt(e){let t=this.lineBlockAtHeight(e+8);return t.from>=this.viewport.from||this.viewportLines[0].top-e>200?t:this.viewportLines[0]}elementAtHeight(e){return Mi(this.heightMap.blockAt(this.scaler.fromDOM(e),this.heightOracle,0,0),this.scaler)}get docHeight(){return this.scaler.toDOM(this.heightMap.height)}get contentHeight(){return this.docHeight+this.paddingTop+this.paddingBottom}}class Bs{constructor(e,t){this.from=e,this.to=t}}function gQ(n,e,t){let r=[],i=n,s=0;return de.spans(t,n,e,{span(){},point(o,l){o>i&&(r.push({from:i,to:o}),s+=o-i),i=l}},20),i<e&&(r.push({from:i,to:e}),s+=e-i),{total:s,ranges:r}}function Is({total:n,ranges:e},t){if(t<=0)return e[0].from;if(t>=1)return e[e.length-1].to;let r=Math.floor(n*t);for(let i=0;;i++){let{from:s,to:o}=e[i],l=o-s;if(r<=l)return s+r;r-=l}}function Ns(n,e){let t=0;for(let{from:r,to:i}of n.ranges){if(e<=i){t+=e-r;break}t+=i-r}return t/n.total}function yQ(n,e){for(let t of n)if(e(t))return t}const Xu={toDOM(n){return n},fromDOM(n){return n},scale:1,eq(n){return n==this}};class _h{constructor(e,t,r){let i=0,s=0,o=0;this.viewports=r.map(({from:l,to:a})=>{let h=t.lineAt(l,Ce.ByPos,e,0,0).top,c=t.lineAt(a,Ce.ByPos,e,0,0).bottom;return i+=c-h,{from:l,to:a,top:h,bottom:c,domTop:0,domBottom:0}}),this.scale=(7e6-i)/(t.height-i);for(let l of this.viewports)l.domTop=o+(l.top-s)*this.scale,o=l.domBottom=l.domTop+(l.bottom-l.top),s=l.bottom}toDOM(e){for(let t=0,r=0,i=0;;t++){let s=t<this.viewports.length?this.viewports[t]:null;if(!s||e<s.top)return i+(e-r)*this.scale;if(e<=s.bottom)return s.domTop+(e-s.top);r=s.bottom,i=s.domBottom}}fromDOM(e){for(let t=0,r=0,i=0;;t++){let s=t<this.viewports.length?this.viewports[t]:null;if(!s||e<s.domTop)return r+(e-i)/this.scale;if(e<=s.domBottom)return s.top+(e-s.domTop);r=s.bottom,i=s.domBottom}}eq(e){return e instanceof _h?this.scale==e.scale&&this.viewports.length==e.viewports.length&&this.viewports.every((t,r)=>t.from==e.viewports[r].from&&t.to==e.viewports[r].to):!1}}function Mi(n,e){if(e.scale==1)return n;let t=e.toDOM(n.top),r=e.toDOM(n.bottom);return new mn(n.from,n.length,t,r-t,Array.isArray(n._content)?n._content.map(i=>Mi(i,e)):n._content)}const Us=z.define({combine:n=>n.join(" ")}),kc=z.define({combine:n=>n.indexOf(!0)>-1}),Pc=lr.newName(),Fm=lr.newName(),Hm=lr.newName(),Km={"&light":"."+Fm,"&dark":"."+Hm};function $c(n,e,t){return new lr(e,{finish(r){return/&/.test(r)?r.replace(/&\w*/,i=>{if(i=="&")return n;if(!t||!t[i])throw new RangeError(`Unsupported selector: ${i}`);return t[i]}):n+" "+r}})}const vQ=$c("."+Pc,{"&":{position:"relative !important",boxSizing:"border-box","&.cm-focused":{outline:"1px dotted #212121"},display:"flex !important",flexDirection:"column"},".cm-scroller":{display:"flex !important",alignItems:"flex-start !important",fontFamily:"monospace",lineHeight:1.4,height:"100%",overflowX:"auto",position:"relative",zIndex:0,overflowAnchor:"none"},".cm-content":{margin:0,flexGrow:2,flexShrink:0,display:"block",whiteSpace:"pre",wordWrap:"normal",boxSizing:"border-box",minHeight:"100%",padding:"4px 0",outline:"none","&[contenteditable=true]":{WebkitUserModify:"read-write-plaintext-only"}},".cm-lineWrapping":{whiteSpace_fallback:"pre-wrap",whiteSpace:"break-spaces",wordBreak:"break-word",overflowWrap:"anywhere",flexShrink:1},"&light .cm-content":{caretColor:"black"},"&dark .cm-content":{caretColor:"white"},".cm-line":{display:"block",padding:"0 2px 0 6px"},".cm-layer":{position:"absolute",left:0,top:0,contain:"size style","& > *":{position:"absolute"}},"&light .cm-selectionBackground":{background:"#d9d9d9"},"&dark .cm-selectionBackground":{background:"#222"},"&light.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground":{background:"#d7d4f0"},"&dark.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground":{background:"#233"},".cm-cursorLayer":{pointerEvents:"none"},"&.cm-focused > .cm-scroller > .cm-cursorLayer":{animation:"steps(1) cm-blink 1.2s infinite"},"@keyframes cm-blink":{"0%":{},"50%":{opacity:0},"100%":{}},"@keyframes cm-blink2":{"0%":{},"50%":{opacity:0},"100%":{}},".cm-cursor, .cm-dropCursor":{borderLeft:"1.2px solid black",marginLeft:"-0.6px",pointerEvents:"none"},".cm-cursor":{display:"none"},"&dark .cm-cursor":{borderLeftColor:"#ddd"},".cm-dropCursor":{position:"absolute"},"&.cm-focused > .cm-scroller > .cm-cursorLayer .cm-cursor":{display:"block"},".cm-iso":{unicodeBidi:"isolate"},".cm-announced":{position:"fixed",top:"-10000px"},"@media print":{".cm-announced":{display:"none"}},"&light .cm-activeLine":{backgroundColor:"#cceeff44"},"&dark .cm-activeLine":{backgroundColor:"#99eeff33"},"&light .cm-specialChar":{color:"red"},"&dark .cm-specialChar":{color:"#f78"},".cm-gutters":{flexShrink:0,display:"flex",height:"100%",boxSizing:"border-box",insetInlineStart:0,zIndex:200},"&light .cm-gutters":{backgroundColor:"#f5f5f5",color:"#6c6c6c",borderRight:"1px solid #ddd"},"&dark .cm-gutters":{backgroundColor:"#333338",color:"#ccc"},".cm-gutter":{display:"flex !important",flexDirection:"column",flexShrink:0,boxSizing:"border-box",minHeight:"100%",overflow:"hidden"},".cm-gutterElement":{boxSizing:"border-box"},".cm-lineNumbers .cm-gutterElement":{padding:"0 3px 0 5px",minWidth:"20px",textAlign:"right",whiteSpace:"nowrap"},"&light .cm-activeLineGutter":{backgroundColor:"#e2f2ff"},"&dark .cm-activeLineGutter":{backgroundColor:"#222227"},".cm-panels":{boxSizing:"border-box",position:"sticky",left:0,right:0,zIndex:300},"&light .cm-panels":{backgroundColor:"#f5f5f5",color:"black"},"&light .cm-panels-top":{borderBottom:"1px solid #ddd"},"&light .cm-panels-bottom":{borderTop:"1px solid #ddd"},"&dark .cm-panels":{backgroundColor:"#333338",color:"white"},".cm-dialog":{padding:"2px 19px 4px 6px",position:"relative","& label":{fontSize:"80%"}},".cm-dialog-close":{position:"absolute",top:"3px",right:"4px",backgroundColor:"inherit",border:"none",font:"inherit",fontSize:"14px",padding:"0"},".cm-tab":{display:"inline-block",overflow:"hidden",verticalAlign:"bottom"},".cm-widgetBuffer":{verticalAlign:"text-top",height:"1em",width:0,display:"inline"},".cm-placeholder":{color:"#888",display:"inline-block",verticalAlign:"top",userSelect:"none"},".cm-highlightSpace":{backgroundImage:"radial-gradient(circle at 50% 55%, #aaa 20%, transparent 5%)",backgroundPosition:"center"},".cm-highlightTab":{backgroundImage:`url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="20"><path stroke="%23888" stroke-width="1" fill="none" d="M1 10H196L190 5M190 15L196 10M197 4L197 16"/></svg>')`,backgroundSize:"auto 100%",backgroundPosition:"right 90%",backgroundRepeat:"no-repeat"},".cm-trailingSpace":{backgroundColor:"#ff332255"},".cm-button":{verticalAlign:"middle",color:"inherit",fontSize:"70%",padding:".2em 1em",borderRadius:"1px"},"&light .cm-button":{backgroundImage:"linear-gradient(#eff1f5, #d9d9df)",border:"1px solid #888","&:active":{backgroundImage:"linear-gradient(#b4b4b4, #d0d3d6)"}},"&dark .cm-button":{backgroundImage:"linear-gradient(#393939, #111)",border:"1px solid #888","&:active":{backgroundImage:"linear-gradient(#111, #333)"}},".cm-textfield":{verticalAlign:"middle",color:"inherit",fontSize:"70%",border:"1px solid silver",padding:".2em .5em"},"&light .cm-textfield":{backgroundColor:"white"},"&dark .cm-textfield":{border:"1px solid #555",backgroundColor:"inherit"}},Km),bQ={childList:!0,characterData:!0,subtree:!0,attributes:!0,characterDataOldValue:!0},ca=j.ie&&j.ie_version<=11;class SQ{constructor(e){this.view=e,this.active=!1,this.editContext=null,this.selectionRange=new nx,this.selectionChanged=!1,this.delayedFlush=-1,this.resizeTimeout=-1,this.queue=[],this.delayedAndroidKey=null,this.flushingAndroidKey=-1,this.lastChange=0,this.scrollTargets=[],this.intersection=null,this.resizeScroll=null,this.intersecting=!1,this.gapIntersection=null,this.gaps=[],this.printQuery=null,this.parentCheck=-1,this.dom=e.contentDOM,this.observer=new MutationObserver(t=>{for(let r of t)this.queue.push(r);(j.ie&&j.ie_version<=11||j.ios&&e.composing)&&t.some(r=>r.type=="childList"&&r.removedNodes.length||r.type=="characterData"&&r.oldValue.length>r.target.nodeValue.length)?this.flushSoon():this.flush()}),window.EditContext&&e.constructor.EDIT_CONTEXT!==!1&&!(j.chrome&&j.chrome_version<126)&&(this.editContext=new QQ(e),e.state.facet(Mn)&&(e.contentDOM.editContext=this.editContext.editContext)),ca&&(this.onCharData=t=>{this.queue.push({target:t.target,type:"characterData",oldValue:t.prevValue}),this.flushSoon()}),this.onSelectionChange=this.onSelectionChange.bind(this),this.onResize=this.onResize.bind(this),this.onPrint=this.onPrint.bind(this),this.onScroll=this.onScroll.bind(this),window.matchMedia&&(this.printQuery=window.matchMedia("print")),typeof ResizeObserver=="function"&&(this.resizeScroll=new ResizeObserver(()=>{var t;((t=this.view.docView)===null||t===void 0?void 0:t.lastUpdate)<Date.now()-75&&this.onResize()}),this.resizeScroll.observe(e.scrollDOM)),this.addWindowListeners(this.win=e.win),this.start(),typeof IntersectionObserver=="function"&&(this.intersection=new IntersectionObserver(t=>{this.parentCheck<0&&(this.parentCheck=setTimeout(this.listenForScroll.bind(this),1e3)),t.length>0&&t[t.length-1].intersectionRatio>0!=this.intersecting&&(this.intersecting=!this.intersecting,this.intersecting!=this.view.inView&&this.onScrollChanged(document.createEvent("Event")))},{threshold:[0,.001]}),this.intersection.observe(this.dom),this.gapIntersection=new IntersectionObserver(t=>{t.length>0&&t[t.length-1].intersectionRatio>0&&this.onScrollChanged(document.createEvent("Event"))},{})),this.listenForScroll(),this.readSelectionRange()}onScrollChanged(e){this.view.inputState.runHandlers("scroll",e),this.intersecting&&this.view.measure()}onScroll(e){this.intersecting&&this.flush(!1),this.editContext&&this.view.requestMeasure(this.editContext.measureReq),this.onScrollChanged(e)}onResize(){this.resizeTimeout<0&&(this.resizeTimeout=setTimeout(()=>{this.resizeTimeout=-1,this.view.requestMeasure()},50))}onPrint(e){(e.type=="change"||!e.type)&&!e.matches||(this.view.viewState.printing=!0,this.view.measure(),setTimeout(()=>{this.view.viewState.printing=!1,this.view.requestMeasure()},500))}updateGaps(e){if(this.gapIntersection&&(e.length!=this.gaps.length||this.gaps.some((t,r)=>t!=e[r]))){this.gapIntersection.disconnect();for(let t of e)this.gapIntersection.observe(t);this.gaps=e}}onSelectionChange(e){let t=this.selectionChanged;if(!this.readSelectionRange()||this.delayedAndroidKey)return;let{view:r}=this,i=this.selectionRange;if(r.state.facet(Mn)?r.root.activeElement!=this.dom:!uo(this.dom,i))return;let s=i.anchorNode&&r.docView.nearest(i.anchorNode);if(s&&s.ignoreEvent(e)){t||(this.selectionChanged=!1);return}(j.ie&&j.ie_version<=11||j.android&&j.chrome)&&!r.state.selection.main.empty&&i.focusNode&&Ii(i.focusNode,i.focusOffset,i.anchorNode,i.anchorOffset)?this.flushSoon():this.flush(!1)}readSelectionRange(){let{view:e}=this,t=as(e.root);if(!t)return!1;let r=j.safari&&e.root.nodeType==11&&e.root.activeElement==this.dom&&xQ(this.view,t)||t;if(!r||this.selectionRange.eq(r))return!1;let i=uo(this.dom,r);return i&&!this.selectionChanged&&e.inputState.lastFocusTime>Date.now()-200&&e.inputState.lastTouchTime<Date.now()-300&&ix(this.dom,r)?(this.view.inputState.lastFocusTime=0,e.docView.updateSelection(),!1):(this.selectionRange.setRange(r),i&&(this.selectionChanged=!0),!0)}setSelectionRange(e,t){this.selectionRange.set(e.node,e.offset,t.node,t.offset),this.selectionChanged=!1}clearSelectionRange(){this.selectionRange.set(null,0,null,0)}listenForScroll(){this.parentCheck=-1;let e=0,t=null;for(let r=this.dom;r;)if(r.nodeType==1)!t&&e<this.scrollTargets.length&&this.scrollTargets[e]==r?e++:t||(t=this.scrollTargets.slice(0,e)),t&&t.push(r),r=r.assignedSlot||r.parentNode;else if(r.nodeType==11)r=r.host;else break;if(e<this.scrollTargets.length&&!t&&(t=this.scrollTargets.slice(0,e)),t){for(let r of this.scrollTargets)r.removeEventListener("scroll",this.onScroll);for(let r of this.scrollTargets=t)r.addEventListener("scroll",this.onScroll)}}ignore(e){if(!this.active)return e();try{return this.stop(),e()}finally{this.start(),this.clear()}}start(){this.active||(this.observer.observe(this.dom,bQ),ca&&this.dom.addEventListener("DOMCharacterDataModified",this.onCharData),this.active=!0)}stop(){this.active&&(this.active=!1,this.observer.disconnect(),ca&&this.dom.removeEventListener("DOMCharacterDataModified",this.onCharData))}clear(){this.processRecords(),this.queue.length=0,this.selectionChanged=!1}delayAndroidKey(e,t){var r;if(!this.delayedAndroidKey){let i=()=>{let s=this.delayedAndroidKey;s&&(this.clearDelayedAndroidKey(),this.view.inputState.lastKeyCode=s.keyCode,this.view.inputState.lastKeyTime=Date.now(),!this.flush()&&s.force&&Hr(this.dom,s.key,s.keyCode))};this.flushingAndroidKey=this.view.win.requestAnimationFrame(i)}(!this.delayedAndroidKey||e=="Enter")&&(this.delayedAndroidKey={key:e,keyCode:t,force:this.lastChange<Date.now()-50||!!(!((r=this.delayedAndroidKey)===null||r===void 0)&&r.force)})}clearDelayedAndroidKey(){this.win.cancelAnimationFrame(this.flushingAndroidKey),this.delayedAndroidKey=null,this.flushingAndroidKey=-1}flushSoon(){this.delayedFlush<0&&(this.delayedFlush=this.view.win.requestAnimationFrame(()=>{this.delayedFlush=-1,this.flush()}))}forceFlush(){this.delayedFlush>=0&&(this.view.win.cancelAnimationFrame(this.delayedFlush),this.delayedFlush=-1),this.flush()}pendingRecords(){for(let e of this.observer.takeRecords())this.queue.push(e);return this.queue}processRecords(){let e=this.pendingRecords();e.length&&(this.queue=[]);let t=-1,r=-1,i=!1;for(let s of e){let o=this.readMutation(s);o&&(o.typeOver&&(i=!0),t==-1?{from:t,to:r}=o:(t=Math.min(o.from,t),r=Math.max(o.to,r)))}return{from:t,to:r,typeOver:i}}readChange(){let{from:e,to:t,typeOver:r}=this.processRecords(),i=this.selectionChanged&&uo(this.dom,this.selectionRange);if(e<0&&!i)return null;e>-1&&(this.lastChange=Date.now()),this.view.inputState.lastFocusTime=0,this.selectionChanged=!1;let s=new qx(this.view,e,t,r);return this.view.docView.domChanged={newSel:s.newSel?s.newSel.main:null},s}flush(e=!0){if(this.delayedFlush>=0||this.delayedAndroidKey)return!1;e&&this.readSelectionRange();let t=this.readChange();if(!t)return this.view.requestMeasure(),!1;let r=this.view.state,i=Vm(this.view,t);return this.view.state==r&&(t.domChanged||t.newSel&&!t.newSel.main.eq(this.view.state.selection.main))&&this.view.update([]),i}readMutation(e){let t=this.view.docView.nearest(e.target);if(!t||t.ignoreMutation(e))return null;if(t.markDirty(e.type=="attributes"),e.type=="attributes"&&(t.flags|=4),e.type=="childList"){let r=Eu(t,e.previousSibling||e.target.previousSibling,-1),i=Eu(t,e.nextSibling||e.target.nextSibling,1);return{from:r?t.posAfter(r):t.posAtStart,to:i?t.posBefore(i):t.posAtEnd,typeOver:!1}}else return e.type=="characterData"?{from:t.posAtStart,to:t.posAtEnd,typeOver:e.target.nodeValue==e.oldValue}:null}setWindow(e){e!=this.win&&(this.removeWindowListeners(this.win),this.win=e,this.addWindowListeners(this.win))}addWindowListeners(e){e.addEventListener("resize",this.onResize),this.printQuery?this.printQuery.addEventListener?this.printQuery.addEventListener("change",this.onPrint):this.printQuery.addListener(this.onPrint):e.addEventListener("beforeprint",this.onPrint),e.addEventListener("scroll",this.onScroll),e.document.addEventListener("selectionchange",this.onSelectionChange)}removeWindowListeners(e){e.removeEventListener("scroll",this.onScroll),e.removeEventListener("resize",this.onResize),this.printQuery?this.printQuery.removeEventListener?this.printQuery.removeEventListener("change",this.onPrint):this.printQuery.removeListener(this.onPrint):e.removeEventListener("beforeprint",this.onPrint),e.document.removeEventListener("selectionchange",this.onSelectionChange)}update(e){this.editContext&&(this.editContext.update(e),e.startState.facet(Mn)!=e.state.facet(Mn)&&(e.view.contentDOM.editContext=e.state.facet(Mn)?this.editContext.editContext:null))}destroy(){var e,t,r;this.stop(),(e=this.intersection)===null||e===void 0||e.disconnect(),(t=this.gapIntersection)===null||t===void 0||t.disconnect(),(r=this.resizeScroll)===null||r===void 0||r.disconnect();for(let i of this.scrollTargets)i.removeEventListener("scroll",this.onScroll);this.removeWindowListeners(this.win),clearTimeout(this.parentCheck),clearTimeout(this.resizeTimeout),this.win.cancelAnimationFrame(this.delayedFlush),this.win.cancelAnimationFrame(this.flushingAndroidKey),this.editContext&&(this.view.contentDOM.editContext=null,this.editContext.destroy())}}function Eu(n,e,t){for(;e;){let r=we.get(e);if(r&&r.parent==n)return r;let i=e.parentNode;e=i!=n.dom?i:t>0?e.nextSibling:e.previousSibling}return null}function Du(n,e){let t=e.startContainer,r=e.startOffset,i=e.endContainer,s=e.endOffset,o=n.docView.domAtPos(n.state.selection.main.anchor);return Ii(o.node,o.offset,i,s)&&([t,r,i,s]=[i,s,t,r]),{anchorNode:t,anchorOffset:r,focusNode:i,focusOffset:s}}function xQ(n,e){if(e.getComposedRanges){let i=e.getComposedRanges(n.root)[0];if(i)return Du(n,i)}let t=null;function r(i){i.preventDefault(),i.stopImmediatePropagation(),t=i.getTargetRanges()[0]}return n.contentDOM.addEventListener("beforeinput",r,!0),n.dom.ownerDocument.execCommand("indent"),n.contentDOM.removeEventListener("beforeinput",r,!0),t?Du(n,t):null}class QQ{constructor(e){this.from=0,this.to=0,this.pendingContextChange=null,this.handlers=Object.create(null),this.composing=null,this.resetRange(e.state);let t=this.editContext=new window.EditContext({text:e.state.doc.sliceString(this.from,this.to),selectionStart:this.toContextPos(Math.max(this.from,Math.min(this.to,e.state.selection.main.anchor))),selectionEnd:this.toContextPos(e.state.selection.main.head)});this.handlers.textupdate=r=>{let i=e.state.selection.main,{anchor:s,head:o}=i,l=this.toEditorPos(r.updateRangeStart),a=this.toEditorPos(r.updateRangeEnd);e.inputState.composing>=0&&!this.composing&&(this.composing={contextBase:r.updateRangeStart,editorBase:l,drifted:!1});let h={from:l,to:a,insert:fe.of(r.text.split(`
`))};if(h.from==this.from&&s<this.from?h.from=s:h.to==this.to&&s>this.to&&(h.to=s),h.from==h.to&&!h.insert.length){let c=P.single(this.toEditorPos(r.selectionStart),this.toEditorPos(r.selectionEnd));c.main.eq(i)||e.dispatch({selection:c,userEvent:"select"});return}if((j.mac||j.android)&&h.from==o-1&&/^\. ?$/.test(r.text)&&e.contentDOM.getAttribute("autocorrect")=="off"&&(h={from:l,to:a,insert:fe.of([r.text.replace("."," ")])}),this.pendingContextChange=h,!e.state.readOnly){let c=this.to-this.from+(h.to-h.from+h.insert.length);Th(e,h,P.single(this.toEditorPos(r.selectionStart,c),this.toEditorPos(r.selectionEnd,c)))}this.pendingContextChange&&(this.revertPending(e.state),this.setSelection(e.state))},this.handlers.characterboundsupdate=r=>{let i=[],s=null;for(let o=this.toEditorPos(r.rangeStart),l=this.toEditorPos(r.rangeEnd);o<l;o++){let a=e.coordsForChar(o);s=a&&new DOMRect(a.left,a.top,a.right-a.left,a.bottom-a.top)||s||new DOMRect,i.push(s)}t.updateCharacterBounds(r.rangeStart,i)},this.handlers.textformatupdate=r=>{let i=[];for(let s of r.getTextFormats()){let o=s.underlineStyle,l=s.underlineThickness;if(o!="None"&&l!="None"){let a=this.toEditorPos(s.rangeStart),h=this.toEditorPos(s.rangeEnd);if(a<h){let c=`text-decoration: underline ${o=="Dashed"?"dashed ":o=="Squiggle"?"wavy ":""}${l=="Thin"?1:2}px`;i.push(U.mark({attributes:{style:c}}).range(a,h))}}}e.dispatch({effects:Mm.of(U.set(i))})},this.handlers.compositionstart=()=>{e.inputState.composing<0&&(e.inputState.composing=0,e.inputState.compositionFirstChange=!0)},this.handlers.compositionend=()=>{if(e.inputState.composing=-1,e.inputState.compositionFirstChange=null,this.composing){let{drifted:r}=this.composing;this.composing=null,r&&this.reset(e.state)}};for(let r in this.handlers)t.addEventListener(r,this.handlers[r]);this.measureReq={read:r=>{this.editContext.updateControlBounds(r.contentDOM.getBoundingClientRect());let i=as(r.root);i&&i.rangeCount&&this.editContext.updateSelectionBounds(i.getRangeAt(0).getBoundingClientRect())}}}applyEdits(e){let t=0,r=!1,i=this.pendingContextChange;return e.changes.iterChanges((s,o,l,a,h)=>{if(r)return;let c=h.length-(o-s);if(i&&o>=i.to)if(i.from==s&&i.to==o&&i.insert.eq(h)){i=this.pendingContextChange=null,t+=c,this.to+=c;return}else i=null,this.revertPending(e.state);if(s+=t,o+=t,o<=this.from)this.from+=c,this.to+=c;else if(s<this.to){if(s<this.from||o>this.to||this.to-this.from+h.length>3e4){r=!0;return}this.editContext.updateText(this.toContextPos(s),this.toContextPos(o),h.toString()),this.to+=c}t+=c}),i&&!r&&this.revertPending(e.state),!r}update(e){let t=this.pendingContextChange,r=e.startState.selection.main;this.composing&&(this.composing.drifted||!e.changes.touchesRange(r.from,r.to)&&e.transactions.some(i=>!i.isUserEvent("input.type")&&i.changes.touchesRange(this.from,this.to)))?(this.composing.drifted=!0,this.composing.editorBase=e.changes.mapPos(this.composing.editorBase)):!this.applyEdits(e)||!this.rangeIsValid(e.state)?(this.pendingContextChange=null,this.reset(e.state)):(e.docChanged||e.selectionSet||t)&&this.setSelection(e.state),(e.geometryChanged||e.docChanged||e.selectionSet)&&e.view.requestMeasure(this.measureReq)}resetRange(e){let{head:t}=e.selection.main;this.from=Math.max(0,t-1e4),this.to=Math.min(e.doc.length,t+1e4)}reset(e){this.resetRange(e),this.editContext.updateText(0,this.editContext.text.length,e.doc.sliceString(this.from,this.to)),this.setSelection(e)}revertPending(e){let t=this.pendingContextChange;this.pendingContextChange=null,this.editContext.updateText(this.toContextPos(t.from),this.toContextPos(t.from+t.insert.length),e.doc.sliceString(t.from,t.to))}setSelection(e){let{main:t}=e.selection,r=this.toContextPos(Math.max(this.from,Math.min(this.to,t.anchor))),i=this.toContextPos(t.head);(this.editContext.selectionStart!=r||this.editContext.selectionEnd!=i)&&this.editContext.updateSelection(r,i)}rangeIsValid(e){let{head:t}=e.selection.main;return!(this.from>0&&t-this.from<500||this.to<e.doc.length&&this.to-t<500||this.to-this.from>1e4*3)}toEditorPos(e,t=this.to-this.from){e=Math.min(e,t);let r=this.composing;return r&&r.drifted?r.editorBase+(e-r.contextBase):e+this.from}toContextPos(e){let t=this.composing;return t&&t.drifted?t.contextBase+(e-t.editorBase):e-this.from}destroy(){for(let e in this.handlers)this.editContext.removeEventListener(e,this.handlers[e])}}class V{get state(){return this.viewState.state}get viewport(){return this.viewState.viewport}get visibleRanges(){return this.viewState.visibleRanges}get inView(){return this.viewState.inView}get composing(){return!!this.inputState&&this.inputState.composing>0}get compositionStarted(){return!!this.inputState&&this.inputState.composing>=0}get root(){return this._root}get win(){return this.dom.ownerDocument.defaultView||window}constructor(e={}){var t;this.plugins=[],this.pluginMap=new Map,this.editorAttrs={},this.contentAttrs={},this.bidiCache=[],this.destroyed=!1,this.updateState=2,this.measureScheduled=-1,this.measureRequests=[],this.contentDOM=document.createElement("div"),this.scrollDOM=document.createElement("div"),this.scrollDOM.tabIndex=-1,this.scrollDOM.className="cm-scroller",this.scrollDOM.appendChild(this.contentDOM),this.announceDOM=document.createElement("div"),this.announceDOM.className="cm-announced",this.announceDOM.setAttribute("aria-live","polite"),this.dom=document.createElement("div"),this.dom.appendChild(this.announceDOM),this.dom.appendChild(this.scrollDOM),e.parent&&e.parent.appendChild(this.dom);let{dispatch:r}=e;this.dispatchTransactions=e.dispatchTransactions||r&&(i=>i.forEach(s=>r(s,this)))||(i=>this.update(i)),this.dispatch=this.dispatch.bind(this),this._root=e.root||rx(e.parent)||document,this.viewState=new Zu(e.state||pe.create(e)),e.scrollTo&&e.scrollTo.is(js)&&(this.viewState.scrollTarget=e.scrollTo.value.clip(this.viewState.state)),this.plugins=this.state.facet(qr).map(i=>new sa(i));for(let i of this.plugins)i.update(this);this.observer=new SQ(this),this.inputState=new Wx(this),this.inputState.ensureHandlers(this.plugins),this.docView=new mu(this),this.mountStyles(),this.updateAttrs(),this.updateState=0,this.requestMeasure(),!((t=document.fonts)===null||t===void 0)&&t.ready&&document.fonts.ready.then(()=>this.requestMeasure())}dispatch(...e){let t=e.length==1&&e[0]instanceof ze?e:e.length==1&&Array.isArray(e[0])?e[0]:[this.state.update(...e)];this.dispatchTransactions(t,this)}update(e){if(this.updateState!=0)throw new Error("Calls to EditorView.update are not allowed while an update is in progress");let t=!1,r=!1,i,s=this.state;for(let u of e){if(u.startState!=s)throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");s=u.state}if(this.destroyed){this.viewState.state=s;return}let o=this.hasFocus,l=0,a=null;e.some(u=>u.annotation(Im))?(this.inputState.notifiedFocused=o,l=1):o!=this.inputState.notifiedFocused&&(this.inputState.notifiedFocused=o,a=Nm(s,o),a||(l=1));let h=this.observer.delayedAndroidKey,c=null;if(h?(this.observer.clearDelayedAndroidKey(),c=this.observer.readChange(),(c&&!this.state.doc.eq(s.doc)||!this.state.selection.eq(s.selection))&&(c=null)):this.observer.clear(),s.facet(pe.phrases)!=this.state.facet(pe.phrases))return this.setState(s);i=Eo.create(this,s,e),i.flags|=l;let f=this.viewState.scrollTarget;try{this.updateState=2;for(let u of e){if(f&&(f=f.map(u.changes)),u.scrollIntoView){let{main:d}=u.state.selection;f=new Kr(d.empty?d:P.cursor(d.head,d.head>d.anchor?-1:1))}for(let d of u.effects)d.is(js)&&(f=d.value.clip(this.state))}this.viewState.update(i,f),this.bidiCache=qo.update(this.bidiCache,i.changes),i.empty||(this.updatePlugins(i),this.inputState.update(i)),t=this.docView.update(i),this.state.facet(Li)!=this.styleModules&&this.mountStyles(),r=this.updateAttrs(),this.showAnnouncements(e),this.docView.updateSelection(t,e.some(u=>u.isUserEvent("select.pointer")))}finally{this.updateState=0}if(i.startState.facet(Us)!=i.state.facet(Us)&&(this.viewState.mustMeasureContent=!0),(t||r||f||this.viewState.mustEnforceCursorAssoc||this.viewState.mustMeasureContent)&&this.requestMeasure(),t&&this.docViewUpdate(),!i.empty)for(let u of this.state.facet(Sc))try{u(i)}catch(d){xt(this.state,d,"update listener")}(a||c)&&Promise.resolve().then(()=>{a&&this.state==a.startState&&this.dispatch(a),c&&!Vm(this,c)&&h.force&&Hr(this.contentDOM,h.key,h.keyCode)})}setState(e){if(this.updateState!=0)throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");if(this.destroyed){this.viewState.state=e;return}this.updateState=2;let t=this.hasFocus;try{for(let r of this.plugins)r.destroy(this);this.viewState=new Zu(e),this.plugins=e.facet(qr).map(r=>new sa(r)),this.pluginMap.clear();for(let r of this.plugins)r.update(this);this.docView.destroy(),this.docView=new mu(this),this.inputState.ensureHandlers(this.plugins),this.mountStyles(),this.updateAttrs(),this.bidiCache=[]}finally{this.updateState=0}t&&this.focus(),this.requestMeasure()}updatePlugins(e){let t=e.startState.facet(qr),r=e.state.facet(qr);if(t!=r){let i=[];for(let s of r){let o=t.indexOf(s);if(o<0)i.push(new sa(s));else{let l=this.plugins[o];l.mustUpdate=e,i.push(l)}}for(let s of this.plugins)s.mustUpdate!=e&&s.destroy(this);this.plugins=i,this.pluginMap.clear()}else for(let i of this.plugins)i.mustUpdate=e;for(let i=0;i<this.plugins.length;i++)this.plugins[i].update(this);t!=r&&this.inputState.ensureHandlers(this.plugins)}docViewUpdate(){for(let e of this.plugins){let t=e.value;if(t&&t.docViewUpdate)try{t.docViewUpdate(this)}catch(r){xt(this.state,r,"doc view update listener")}}}measure(e=!0){if(this.destroyed)return;if(this.measureScheduled>-1&&this.win.cancelAnimationFrame(this.measureScheduled),this.observer.delayedAndroidKey){this.measureScheduled=-1,this.requestMeasure();return}this.measureScheduled=0,e&&this.observer.forceFlush();let t=null,r=this.scrollDOM,i=r.scrollTop*this.scaleY,{scrollAnchorPos:s,scrollAnchorHeight:o}=this.viewState;Math.abs(i-this.viewState.scrollTop)>1&&(o=-1),this.viewState.scrollAnchorHeight=-1;try{for(let l=0;;l++){if(o<0)if(lm(r))s=-1,o=this.viewState.heightMap.height;else{let d=this.viewState.scrollAnchorAt(i);s=d.from,o=d.top}this.updateState=1;let a=this.viewState.measure(this);if(!a&&!this.measureRequests.length&&this.viewState.scrollTarget==null)break;if(l>5){console.warn(this.measureRequests.length?"Measure loop restarted more than 5 times":"Viewport failed to stabilize");break}let h=[];a&4||([this.measureRequests,h]=[h,this.measureRequests]);let c=h.map(d=>{try{return d.read(this)}catch(p){return xt(this.state,p),qu}}),f=Eo.create(this,this.state,[]),u=!1;f.flags|=a,t?t.flags|=a:t=f,this.updateState=2,f.empty||(this.updatePlugins(f),this.inputState.update(f),this.updateAttrs(),u=this.docView.update(f),u&&this.docViewUpdate());for(let d=0;d<h.length;d++)if(c[d]!=qu)try{let p=h[d];p.write&&p.write(c[d],this)}catch(p){xt(this.state,p)}if(u&&this.docView.updateSelection(!0),!f.viewportChanged&&this.measureRequests.length==0){if(this.viewState.editorHeight)if(this.viewState.scrollTarget){this.docView.scrollIntoView(this.viewState.scrollTarget),this.viewState.scrollTarget=null,o=-1;continue}else{let p=(s<0?this.viewState.heightMap.height:this.viewState.lineBlockAt(s).top)-o;if(p>1||p<-1){i=i+p,r.scrollTop=i/this.scaleY,o=-1;continue}}break}}}finally{this.updateState=0,this.measureScheduled=-1}if(t&&!t.empty)for(let l of this.state.facet(Sc))l(t)}get themeClasses(){return Pc+" "+(this.state.facet(kc)?Hm:Fm)+" "+this.state.facet(Us)}updateAttrs(){let e=Vu(this,Am,{class:"cm-editor"+(this.hasFocus?" cm-focused ":" ")+this.themeClasses}),t={spellcheck:"false",autocorrect:"off",autocapitalize:"off",writingsuggestions:"false",translate:"no",contenteditable:this.state.facet(Mn)?"true":"false",class:"cm-content",style:`${j.tabSize}: ${this.state.tabSize}`,role:"textbox","aria-multiline":"true"};this.state.readOnly&&(t["aria-readonly"]="true"),Vu(this,kh,t);let r=this.observer.ignore(()=>{let i=mc(this.contentDOM,this.contentAttrs,t),s=mc(this.dom,this.editorAttrs,e);return i||s});return this.editorAttrs=e,this.contentAttrs=t,r}showAnnouncements(e){let t=!0;for(let r of e)for(let i of r.effects)if(i.is(V.announce)){t&&(this.announceDOM.textContent=""),t=!1;let s=this.announceDOM.appendChild(document.createElement("div"));s.textContent=i.value}}mountStyles(){this.styleModules=this.state.facet(Li);let e=this.state.facet(V.cspNonce);lr.mount(this.root,this.styleModules.concat(vQ).reverse(),e?{nonce:e}:void 0)}readMeasured(){if(this.updateState==2)throw new Error("Reading the editor layout isn't allowed during an update");this.updateState==0&&this.measureScheduled>-1&&this.measure(!1)}requestMeasure(e){if(this.measureScheduled<0&&(this.measureScheduled=this.win.requestAnimationFrame(()=>this.measure())),e){if(this.measureRequests.indexOf(e)>-1)return;if(e.key!=null){for(let t=0;t<this.measureRequests.length;t++)if(this.measureRequests[t].key===e.key){this.measureRequests[t]=e;return}}this.measureRequests.push(e)}}plugin(e){let t=this.pluginMap.get(e);return(t===void 0||t&&t.plugin!=e)&&this.pluginMap.set(e,t=this.plugins.find(r=>r.plugin==e)||null),t&&t.update(this).value}get documentTop(){return this.contentDOM.getBoundingClientRect().top+this.viewState.paddingTop}get documentPadding(){return{top:this.viewState.paddingTop,bottom:this.viewState.paddingBottom}}get scaleX(){return this.viewState.scaleX}get scaleY(){return this.viewState.scaleY}elementAtHeight(e){return this.readMeasured(),this.viewState.elementAtHeight(e)}lineBlockAtHeight(e){return this.readMeasured(),this.viewState.lineBlockAtHeight(e)}get viewportLineBlocks(){return this.viewState.viewportLines}lineBlockAt(e){return this.viewState.lineBlockAt(e)}get contentHeight(){return this.viewState.contentHeight}moveByChar(e,t,r){return la(this,e,Su(this,e,t,r))}moveByGroup(e,t){return la(this,e,Su(this,e,t,r=>Zx(this,e.head,r)))}visualLineSide(e,t){let r=this.bidiSpans(e),i=this.textDirectionAt(e.from),s=r[t?r.length-1:0];return P.cursor(s.side(t,i)+e.from,s.forward(!t,i)?1:-1)}moveToLineBoundary(e,t,r=!0){return Ax(this,e,t,r)}moveVertically(e,t,r){return la(this,e,Xx(this,e,t,r))}domAtPos(e){return this.docView.domAtPos(e)}posAtDOM(e,t=0){return this.docView.posFromDOM(e,t)}posAtCoords(e,t=!0){return this.readMeasured(),qm(this,e,t)}coordsAtPos(e,t=1){this.readMeasured();let r=this.docView.coordsAt(e,t);if(!r||r.left==r.right)return r;let i=this.state.doc.lineAt(e),s=this.bidiSpans(i),o=s[rr.find(s,e-i.from,-1,t)];return xl(r,o.dir==_e.LTR==t>0)}coordsForChar(e){return this.readMeasured(),this.docView.coordsForChar(e)}get defaultCharacterWidth(){return this.viewState.heightOracle.charWidth}get defaultLineHeight(){return this.viewState.heightOracle.lineHeight}get textDirection(){return this.viewState.defaultTextDirection}textDirectionAt(e){return!this.state.facet(_m)||e<this.viewport.from||e>this.viewport.to?this.textDirection:(this.readMeasured(),this.docView.textDirectionAt(e))}get lineWrapping(){return this.viewState.heightOracle.lineWrapping}bidiSpans(e){if(e.length>wQ)return xm(e.length);let t=this.textDirectionAt(e.from),r;for(let s of this.bidiCache)if(s.from==e.from&&s.dir==t&&(s.fresh||Sm(s.isolates,r=Ou(this,e))))return s.order;r||(r=Ou(this,e));let i=yx(e.text,t,r);return this.bidiCache.push(new qo(e.from,e.to,t,r,!0,i)),i}get hasFocus(){var e;return(this.dom.ownerDocument.hasFocus()||j.safari&&((e=this.inputState)===null||e===void 0?void 0:e.lastContextMenu)>Date.now()-3e4)&&this.root.activeElement==this.contentDOM}focus(){this.observer.ignore(()=>{sm(this.contentDOM),this.docView.updateSelection()})}setRoot(e){this._root!=e&&(this._root=e,this.observer.setWindow((e.nodeType==9?e:e.ownerDocument).defaultView||window),this.mountStyles())}destroy(){this.root.activeElement==this.contentDOM&&this.contentDOM.blur();for(let e of this.plugins)e.destroy(this);this.plugins=[],this.inputState.destroy(),this.docView.destroy(),this.dom.remove(),this.observer.destroy(),this.measureScheduled>-1&&this.win.cancelAnimationFrame(this.measureScheduled),this.destroyed=!0}static scrollIntoView(e,t={}){return js.of(new Kr(typeof e=="number"?P.cursor(e):e,t.y,t.x,t.yMargin,t.xMargin))}scrollSnapshot(){let{scrollTop:e,scrollLeft:t}=this.scrollDOM,r=this.viewState.scrollAnchorAt(e);return js.of(new Kr(P.cursor(r.from),"start","start",r.top-e,t,!0))}setTabFocusMode(e){e==null?this.inputState.tabFocusMode=this.inputState.tabFocusMode<0?0:-1:typeof e=="boolean"?this.inputState.tabFocusMode=e?0:-1:this.inputState.tabFocusMode!=0&&(this.inputState.tabFocusMode=Date.now()+e)}static domEventHandlers(e){return Ye.define(()=>({}),{eventHandlers:e})}static domEventObservers(e){return Ye.define(()=>({}),{eventObservers:e})}static theme(e,t){let r=lr.newName(),i=[Us.of(r),Li.of($c(`.${r}`,e))];return t&&t.dark&&i.push(kc.of(!0)),i}static baseTheme(e){return ur.lowest(Li.of($c("."+Pc,e,Km)))}static findFromDOM(e){var t;let r=e.querySelector(".cm-content"),i=r&&we.get(r)||we.get(e);return((t=i==null?void 0:i.rootView)===null||t===void 0?void 0:t.view)||null}}V.styleModule=Li;V.inputHandler=Tm;V.clipboardInputFilter=Qh;V.clipboardOutputFilter=wh;V.scrollHandler=Rm;V.focusChangeEffect=Cm;V.perLineTextDirection=_m;V.exceptionSink=$m;V.updateListener=Sc;V.editable=Mn;V.mouseSelectionStyle=Pm;V.dragMovesSelection=km;V.clickAddsSelectionRange=wm;V.decorations=hs;V.outerDecorations=Zm;V.atomicRanges=Ph;V.bidiIsolatedRanges=Xm;V.scrollMargins=Em;V.darkTheme=kc;V.cspNonce=z.define({combine:n=>n.length?n[0]:""});V.contentAttributes=kh;V.editorAttributes=Am;V.lineWrapping=V.contentAttributes.of({class:"cm-lineWrapping"});V.announce=te.define();const wQ=4096,qu={};class qo{constructor(e,t,r,i,s,o){this.from=e,this.to=t,this.dir=r,this.isolates=i,this.fresh=s,this.order=o}static update(e,t){if(t.empty&&!e.some(s=>s.fresh))return e;let r=[],i=e.length?e[e.length-1].dir:_e.LTR;for(let s=Math.max(0,e.length-10);s<e.length;s++){let o=e[s];o.dir==i&&!t.touchesRange(o.from,o.to)&&r.push(new qo(t.mapPos(o.from,1),t.mapPos(o.to,-1),o.dir,o.isolates,!1,o.order))}return r}}function Vu(n,e,t){for(let r=n.state.facet(e),i=r.length-1;i>=0;i--){let s=r[i],o=typeof s=="function"?s(n):s;o&&Oc(o,t)}return t}const kQ=j.mac?"mac":j.windows?"win":j.linux?"linux":"key";function PQ(n,e){const t=n.split(/-(?!$)/);let r=t[t.length-1];r=="Space"&&(r=" ");let i,s,o,l;for(let a=0;a<t.length-1;++a){const h=t[a];if(/^(cmd|meta|m)$/i.test(h))l=!0;else if(/^a(lt)?$/i.test(h))i=!0;else if(/^(c|ctrl|control)$/i.test(h))s=!0;else if(/^s(hift)?$/i.test(h))o=!0;else if(/^mod$/i.test(h))e=="mac"?l=!0:s=!0;else throw new Error("Unrecognized modifier name: "+h)}return i&&(r="Alt-"+r),s&&(r="Ctrl-"+r),l&&(r="Meta-"+r),o&&(r="Shift-"+r),r}function Gs(n,e,t){return e.altKey&&(n="Alt-"+n),e.ctrlKey&&(n="Ctrl-"+n),e.metaKey&&(n="Meta-"+n),t!==!1&&e.shiftKey&&(n="Shift-"+n),n}const $Q=ur.default(V.domEventHandlers({keydown(n,e){return eg(Jm(e.state),n,e,"editor")}})),kl=z.define({enables:$Q}),zu=new WeakMap;function Jm(n){let e=n.facet(kl),t=zu.get(e);return t||zu.set(e,t=_Q(e.reduce((r,i)=>r.concat(i),[]))),t}function TQ(n,e,t){return eg(Jm(n.state),e,n,t)}let er=null;const CQ=4e3;function _Q(n,e=kQ){let t=Object.create(null),r=Object.create(null),i=(o,l)=>{let a=r[o];if(a==null)r[o]=l;else if(a!=l)throw new Error("Key binding "+o+" is used both as a regular binding and as a multi-stroke prefix")},s=(o,l,a,h,c)=>{var f,u;let d=t[o]||(t[o]=Object.create(null)),p=l.split(/ (?!$)/).map(y=>PQ(y,e));for(let y=1;y<p.length;y++){let S=p.slice(0,y).join(" ");i(S,!0),d[S]||(d[S]={preventDefault:!0,stopPropagation:!1,run:[Q=>{let w=er={view:Q,prefix:S,scope:o};return setTimeout(()=>{er==w&&(er=null)},CQ),!0}]})}let O=p.join(" ");i(O,!1);let m=d[O]||(d[O]={preventDefault:!1,stopPropagation:!1,run:((u=(f=d._any)===null||f===void 0?void 0:f.run)===null||u===void 0?void 0:u.slice())||[]});a&&m.run.push(a),h&&(m.preventDefault=!0),c&&(m.stopPropagation=!0)};for(let o of n){let l=o.scope?o.scope.split(" "):["editor"];if(o.any)for(let h of l){let c=t[h]||(t[h]=Object.create(null));c._any||(c._any={preventDefault:!1,stopPropagation:!1,run:[]});let{any:f}=o;for(let u in c)c[u].run.push(d=>f(d,Tc))}let a=o[e]||o.key;if(a)for(let h of l)s(h,a,o.run,o.preventDefault,o.stopPropagation),o.shift&&s(h,"Shift-"+a,o.shift,o.preventDefault,o.stopPropagation)}return t}let Tc=null;function eg(n,e,t,r){Tc=e;let i=KS(e),s=yt(i,0),o=On(s)==i.length&&i!=" ",l="",a=!1,h=!1,c=!1;er&&er.view==t&&er.scope==r&&(l=er.prefix+" ",jm.indexOf(e.keyCode)<0&&(h=!0,er=null));let f=new Set,u=m=>{if(m){for(let y of m.run)if(!f.has(y)&&(f.add(y),y(t)))return m.stopPropagation&&(c=!0),!0;m.preventDefault&&(m.stopPropagation&&(c=!0),h=!0)}return!1},d=n[r],p,O;return d&&(u(d[l+Gs(i,e,!o)])?a=!0:o&&(e.altKey||e.metaKey||e.ctrlKey)&&!(j.windows&&e.ctrlKey&&e.altKey)&&(p=ar[e.keyCode])&&p!=i?(u(d[l+Gs(p,e,!0)])||e.shiftKey&&(O=ls[e.keyCode])!=i&&O!=p&&u(d[l+Gs(O,e,!1)]))&&(a=!0):o&&e.shiftKey&&u(d[l+Gs(i,e,!0)])&&(a=!0),!a&&u(d._any)&&(a=!0)),h&&(a=!0),a&&c&&e.stopPropagation(),Tc=null,a}class Ts{constructor(e,t,r,i,s){this.className=e,this.left=t,this.top=r,this.width=i,this.height=s}draw(){let e=document.createElement("div");return e.className=this.className,this.adjust(e),e}update(e,t){return t.className!=this.className?!1:(this.adjust(e),!0)}adjust(e){e.style.left=this.left+"px",e.style.top=this.top+"px",this.width!=null&&(e.style.width=this.width+"px"),e.style.height=this.height+"px"}eq(e){return this.left==e.left&&this.top==e.top&&this.width==e.width&&this.height==e.height&&this.className==e.className}static forRange(e,t,r){if(r.empty){let i=e.coordsAtPos(r.head,r.assoc||1);if(!i)return[];let s=tg(e);return[new Ts(t,i.left-s.left,i.top-s.top,null,i.bottom-i.top)]}else return LQ(e,t,r)}}function tg(n){let e=n.scrollDOM.getBoundingClientRect();return{left:(n.textDirection==_e.LTR?e.left:e.right-n.scrollDOM.clientWidth*n.scaleX)-n.scrollDOM.scrollLeft*n.scaleX,top:e.top-n.scrollDOM.scrollTop*n.scaleY}}function ju(n,e,t,r){let i=n.coordsAtPos(e,t*2);if(!i)return r;let s=n.dom.getBoundingClientRect(),o=(i.top+i.bottom)/2,l=n.posAtCoords({x:s.left+1,y:o}),a=n.posAtCoords({x:s.right-1,y:o});return l==null||a==null?r:{from:Math.max(r.from,Math.min(l,a)),to:Math.min(r.to,Math.max(l,a))}}function LQ(n,e,t){if(t.to<=n.viewport.from||t.from>=n.viewport.to)return[];let r=Math.max(t.from,n.viewport.from),i=Math.min(t.to,n.viewport.to),s=n.textDirection==_e.LTR,o=n.contentDOM,l=o.getBoundingClientRect(),a=tg(n),h=o.querySelector(".cm-line"),c=h&&window.getComputedStyle(h),f=l.left+(c?parseInt(c.paddingLeft)+Math.min(0,parseInt(c.textIndent)):0),u=l.right-(c?parseInt(c.paddingRight):0),d=Qc(n,r,1),p=Qc(n,i,-1),O=d.type==ft.Text?d:null,m=p.type==ft.Text?p:null;if(O&&(n.lineWrapping||d.widgetLineBreaks)&&(O=ju(n,r,1,O)),m&&(n.lineWrapping||p.widgetLineBreaks)&&(m=ju(n,i,-1,m)),O&&m&&O.from==m.from&&O.to==m.to)return S(Q(t.from,t.to,O));{let k=O?Q(t.from,null,O):w(d,!1),R=m?Q(null,t.to,m):w(p,!0),L=[];return(O||d).to<(m||p).from-(O&&m?1:0)||d.widgetLineBreaks>1&&k.bottom+n.defaultLineHeight/2<R.top?L.push(y(f,k.bottom,u,R.top)):k.bottom<R.top&&n.elementAtHeight((k.bottom+R.top)/2).type==ft.Text&&(k.bottom=R.top=(k.bottom+R.top)/2),S(k).concat(L).concat(S(R))}function y(k,R,L,F){return new Ts(e,k-a.left,R-a.top,L-k,F-R)}function S({top:k,bottom:R,horizontal:L}){let F=[];for(let ee=0;ee<L.length;ee+=2)F.push(y(L[ee],k,L[ee+1],R));return F}function Q(k,R,L){let F=1e9,ee=-1e9,le=[];function H(ae,ue,ce,ne,ie){let ve=n.coordsAtPos(ae,ae==L.to?-2:2),Xe=n.coordsAtPos(ce,ce==L.from?2:-2);!ve||!Xe||(F=Math.min(ve.top,Xe.top,F),ee=Math.max(ve.bottom,Xe.bottom,ee),ie==_e.LTR?le.push(s&&ue?f:ve.left,s&&ne?u:Xe.right):le.push(!s&&ne?f:Xe.left,!s&&ue?u:ve.right))}let B=k??L.from,se=R??L.to;for(let ae of n.visibleRanges)if(ae.to>B&&ae.from<se)for(let ue=Math.max(ae.from,B),ce=Math.min(ae.to,se);;){let ne=n.state.doc.lineAt(ue);for(let ie of n.bidiSpans(ne)){let ve=ie.from+ne.from,Xe=ie.to+ne.from;if(ve>=ce)break;Xe>ue&&H(Math.max(ve,ue),k==null&&ve<=B,Math.min(Xe,ce),R==null&&Xe>=se,ie.dir)}if(ue=ne.to+1,ue>=ce)break}return le.length==0&&H(B,k==null,se,R==null,n.textDirection),{top:F,bottom:ee,horizontal:le}}function w(k,R){let L=l.top+(R?k.top:k.bottom);return{top:L,bottom:L,horizontal:[]}}}function RQ(n,e){return n.constructor==e.constructor&&n.eq(e)}class MQ{constructor(e,t){this.view=e,this.layer=t,this.drawn=[],this.scaleX=1,this.scaleY=1,this.measureReq={read:this.measure.bind(this),write:this.draw.bind(this)},this.dom=e.scrollDOM.appendChild(document.createElement("div")),this.dom.classList.add("cm-layer"),t.above&&this.dom.classList.add("cm-layer-above"),t.class&&this.dom.classList.add(t.class),this.scale(),this.dom.setAttribute("aria-hidden","true"),this.setOrder(e.state),e.requestMeasure(this.measureReq),t.mount&&t.mount(this.dom,e)}update(e){e.startState.facet(go)!=e.state.facet(go)&&this.setOrder(e.state),(this.layer.update(e,this.dom)||e.geometryChanged)&&(this.scale(),e.view.requestMeasure(this.measureReq))}docViewUpdate(e){this.layer.updateOnDocViewUpdate!==!1&&e.requestMeasure(this.measureReq)}setOrder(e){let t=0,r=e.facet(go);for(;t<r.length&&r[t]!=this.layer;)t++;this.dom.style.zIndex=String((this.layer.above?150:-1)-t)}measure(){return this.layer.markers(this.view)}scale(){let{scaleX:e,scaleY:t}=this.view;(e!=this.scaleX||t!=this.scaleY)&&(this.scaleX=e,this.scaleY=t,this.dom.style.transform=`scale(${1/e}, ${1/t})`)}draw(e){if(e.length!=this.drawn.length||e.some((t,r)=>!RQ(t,this.drawn[r]))){let t=this.dom.firstChild,r=0;for(let i of e)i.update&&t&&i.constructor&&this.drawn[r].constructor&&i.update(t,this.drawn[r])?(t=t.nextSibling,r++):this.dom.insertBefore(i.draw(),t);for(;t;){let i=t.nextSibling;t.remove(),t=i}this.drawn=e}}destroy(){this.layer.destroy&&this.layer.destroy(this.dom,this.view),this.dom.remove()}}const go=z.define();function ng(n){return[Ye.define(e=>new MQ(e,n)),go.of(n)]}const fs=z.define({combine(n){return wn(n,{cursorBlinkRate:1200,drawRangeCursor:!0},{cursorBlinkRate:(e,t)=>Math.min(e,t),drawRangeCursor:(e,t)=>e||t})}});function AQ(n={}){return[fs.of(n),ZQ,XQ,EQ,Lm.of(!0)]}function rg(n){return n.startState.facet(fs)!=n.state.facet(fs)}const ZQ=ng({above:!0,markers(n){let{state:e}=n,t=e.facet(fs),r=[];for(let i of e.selection.ranges){let s=i==e.selection.main;if(i.empty||t.drawRangeCursor){let o=s?"cm-cursor cm-cursor-primary":"cm-cursor cm-cursor-secondary",l=i.empty?i:P.cursor(i.head,i.head>i.anchor?-1:1);for(let a of Ts.forRange(n,o,l))r.push(a)}}return r},update(n,e){n.transactions.some(r=>r.selection)&&(e.style.animationName=e.style.animationName=="cm-blink"?"cm-blink2":"cm-blink");let t=rg(n);return t&&Yu(n.state,e),n.docChanged||n.selectionSet||t},mount(n,e){Yu(e.state,n)},class:"cm-cursorLayer"});function Yu(n,e){e.style.animationDuration=n.facet(fs).cursorBlinkRate+"ms"}const XQ=ng({above:!1,markers(n){return n.state.selection.ranges.map(e=>e.empty?[]:Ts.forRange(n,"cm-selectionBackground",e)).reduce((e,t)=>e.concat(t))},update(n,e){return n.docChanged||n.selectionSet||n.viewportChanged||rg(n)},class:"cm-selectionLayer"}),EQ=ur.highest(V.theme({".cm-line":{"& ::selection, &::selection":{backgroundColor:"transparent !important"},caretColor:"transparent !important"},".cm-content":{caretColor:"transparent !important","& :focus":{caretColor:"initial !important","&::selection, & ::selection":{backgroundColor:"Highlight !important"}}}})),ig=te.define({map(n,e){return n==null?null:e.mapPos(n)}}),Ai=Ie.define({create(){return null},update(n,e){return n!=null&&(n=e.changes.mapPos(n)),e.effects.reduce((t,r)=>r.is(ig)?r.value:t,n)}}),DQ=Ye.fromClass(class{constructor(n){this.view=n,this.cursor=null,this.measureReq={read:this.readPos.bind(this),write:this.drawCursor.bind(this)}}update(n){var e;let t=n.state.field(Ai);t==null?this.cursor!=null&&((e=this.cursor)===null||e===void 0||e.remove(),this.cursor=null):(this.cursor||(this.cursor=this.view.scrollDOM.appendChild(document.createElement("div")),this.cursor.className="cm-dropCursor"),(n.startState.field(Ai)!=t||n.docChanged||n.geometryChanged)&&this.view.requestMeasure(this.measureReq))}readPos(){let{view:n}=this,e=n.state.field(Ai),t=e!=null&&n.coordsAtPos(e);if(!t)return null;let r=n.scrollDOM.getBoundingClientRect();return{left:t.left-r.left+n.scrollDOM.scrollLeft*n.scaleX,top:t.top-r.top+n.scrollDOM.scrollTop*n.scaleY,height:t.bottom-t.top}}drawCursor(n){if(this.cursor){let{scaleX:e,scaleY:t}=this.view;n?(this.cursor.style.left=n.left/e+"px",this.cursor.style.top=n.top/t+"px",this.cursor.style.height=n.height/t+"px"):this.cursor.style.left="-100000px"}}destroy(){this.cursor&&this.cursor.remove()}setDropPos(n){this.view.state.field(Ai)!=n&&this.view.dispatch({effects:ig.of(n)})}},{eventObservers:{dragover(n){this.setDropPos(this.view.posAtCoords({x:n.clientX,y:n.clientY}))},dragleave(n){(n.target==this.view.contentDOM||!this.view.contentDOM.contains(n.relatedTarget))&&this.setDropPos(null)},dragend(){this.setDropPos(null)},drop(){this.setDropPos(null)}}});function qQ(){return[Ai,DQ]}function Wu(n,e,t,r,i){e.lastIndex=0;for(let s=n.iterRange(t,r),o=t,l;!s.next().done;o+=s.value.length)if(!s.lineBreak)for(;l=e.exec(s.value);)i(o+l.index,l)}function VQ(n,e){let t=n.visibleRanges;if(t.length==1&&t[0].from==n.viewport.from&&t[0].to==n.viewport.to)return t;let r=[];for(let{from:i,to:s}of t)i=Math.max(n.state.doc.lineAt(i).from,i-e),s=Math.min(n.state.doc.lineAt(s).to,s+e),r.length&&r[r.length-1].to>=i?r[r.length-1].to=s:r.push({from:i,to:s});return r}class zQ{constructor(e){const{regexp:t,decoration:r,decorate:i,boundary:s,maxLength:o=1e3}=e;if(!t.global)throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");if(this.regexp=t,i)this.addMatch=(l,a,h,c)=>i(c,h,h+l[0].length,l,a);else if(typeof r=="function")this.addMatch=(l,a,h,c)=>{let f=r(l,a,h);f&&c(h,h+l[0].length,f)};else if(r)this.addMatch=(l,a,h,c)=>c(h,h+l[0].length,r);else throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");this.boundary=s,this.maxLength=o}createDeco(e){let t=new qn,r=t.add.bind(t);for(let{from:i,to:s}of VQ(e,this.maxLength))Wu(e.state.doc,this.regexp,i,s,(o,l)=>this.addMatch(l,e,o,r));return t.finish()}updateDeco(e,t){let r=1e9,i=-1;return e.docChanged&&e.changes.iterChanges((s,o,l,a)=>{a>=e.view.viewport.from&&l<=e.view.viewport.to&&(r=Math.min(l,r),i=Math.max(a,i))}),e.viewportMoved||i-r>1e3?this.createDeco(e.view):i>-1?this.updateRange(e.view,t.map(e.changes),r,i):t}updateRange(e,t,r,i){for(let s of e.visibleRanges){let o=Math.max(s.from,r),l=Math.min(s.to,i);if(l>=o){let a=e.state.doc.lineAt(o),h=a.to<l?e.state.doc.lineAt(l):a,c=Math.max(s.from,a.from),f=Math.min(s.to,h.to);if(this.boundary){for(;o>a.from;o--)if(this.boundary.test(a.text[o-1-a.from])){c=o;break}for(;l<h.to;l++)if(this.boundary.test(h.text[l-h.from])){f=l;break}}let u=[],d,p=(O,m,y)=>u.push(y.range(O,m));if(a==h)for(this.regexp.lastIndex=c-a.from;(d=this.regexp.exec(a.text))&&d.index<f-a.from;)this.addMatch(d,e,d.index+a.from,p);else Wu(e.state.doc,this.regexp,c,f,(O,m)=>this.addMatch(m,e,O,p));t=t.update({filterFrom:c,filterTo:f,filter:(O,m)=>O<c||m>f,add:u})}}return t}}const Cc=/x/.unicode!=null?"gu":"g",jQ=new RegExp(`[\0-\b
--­؜​‎‏\u2028\u2029‭‮⁦⁧⁩\uFEFF￹-￼]`,Cc),YQ={0:"null",7:"bell",8:"backspace",10:"newline",11:"vertical tab",13:"carriage return",27:"escape",8203:"zero width space",8204:"zero width non-joiner",8205:"zero width joiner",8206:"left-to-right mark",8207:"right-to-left mark",8232:"line separator",8237:"left-to-right override",8238:"right-to-left override",8294:"left-to-right isolate",8295:"right-to-left isolate",8297:"pop directional isolate",8233:"paragraph separator",65279:"zero width no-break space",65532:"object replacement"};let ha=null;function WQ(){var n;if(ha==null&&typeof document<"u"&&document.body){let e=document.body.style;ha=((n=e.tabSize)!==null&&n!==void 0?n:e.MozTabSize)!=null}return ha||!1}const yo=z.define({combine(n){let e=wn(n,{render:null,specialChars:jQ,addSpecialChars:null});return(e.replaceTabs=!WQ())&&(e.specialChars=new RegExp("	|"+e.specialChars.source,Cc)),e.addSpecialChars&&(e.specialChars=new RegExp(e.specialChars.source+"|"+e.addSpecialChars.source,Cc)),e}});function BQ(n={}){return[yo.of(n),IQ()]}let Bu=null;function IQ(){return Bu||(Bu=Ye.fromClass(class{constructor(n){this.view=n,this.decorations=U.none,this.decorationCache=Object.create(null),this.decorator=this.makeDecorator(n.state.facet(yo)),this.decorations=this.decorator.createDeco(n)}makeDecorator(n){return new zQ({regexp:n.specialChars,decoration:(e,t,r)=>{let{doc:i}=t.state,s=yt(e[0],0);if(s==9){let o=i.lineAt(r),l=t.state.tabSize,a=pi(o.text,l,r-o.from);return U.replace({widget:new FQ((l-a%l)*this.view.defaultCharacterWidth/this.view.scaleX)})}return this.decorationCache[s]||(this.decorationCache[s]=U.replace({widget:new GQ(n,s)}))},boundary:n.replaceTabs?void 0:/[^]/})}update(n){let e=n.state.facet(yo);n.startState.facet(yo)!=e?(this.decorator=this.makeDecorator(e),this.decorations=this.decorator.createDeco(n.view)):this.decorations=this.decorator.updateDeco(n,this.decorations)}},{decorations:n=>n.decorations}))}const NQ="•";function UQ(n){return n>=32?NQ:n==10?"␤":String.fromCharCode(9216+n)}class GQ extends Bn{constructor(e,t){super(),this.options=e,this.code=t}eq(e){return e.code==this.code}toDOM(e){let t=UQ(this.code),r=e.state.phrase("Control character")+" "+(YQ[this.code]||"0x"+this.code.toString(16)),i=this.options.render&&this.options.render(this.code,r,t);if(i)return i;let s=document.createElement("span");return s.textContent=t,s.title=r,s.setAttribute("aria-label",r),s.className="cm-specialChar",s}ignoreEvent(){return!1}}class FQ extends Bn{constructor(e){super(),this.width=e}eq(e){return e.width==this.width}toDOM(){let e=document.createElement("span");return e.textContent="	",e.className="cm-tab",e.style.width=this.width+"px",e}ignoreEvent(){return!1}}function HQ(){return JQ}const KQ=U.line({class:"cm-activeLine"}),JQ=Ye.fromClass(class{constructor(n){this.decorations=this.getDeco(n)}update(n){(n.docChanged||n.selectionSet)&&(this.decorations=this.getDeco(n.view))}getDeco(n){let e=-1,t=[];for(let r of n.state.selection.ranges){let i=n.lineBlockAt(r.head);i.from>e&&(t.push(KQ.range(i.from)),e=i.from)}return U.set(t)}},{decorations:n=>n.decorations}),_c=2e3;function ew(n,e,t){let r=Math.min(e.line,t.line),i=Math.max(e.line,t.line),s=[];if(e.off>_c||t.off>_c||e.col<0||t.col<0){let o=Math.min(e.off,t.off),l=Math.max(e.off,t.off);for(let a=r;a<=i;a++){let h=n.doc.line(a);h.length<=l&&s.push(P.range(h.from+o,h.to+l))}}else{let o=Math.min(e.col,t.col),l=Math.max(e.col,t.col);for(let a=r;a<=i;a++){let h=n.doc.line(a),c=ac(h.text,o,n.tabSize,!0);if(c<0)s.push(P.cursor(h.to));else{let f=ac(h.text,l,n.tabSize);s.push(P.range(h.from+c,h.from+f))}}}return s}function tw(n,e){let t=n.coordsAtPos(n.viewport.from);return t?Math.round(Math.abs((t.left-e)/n.defaultCharacterWidth)):-1}function Iu(n,e){let t=n.posAtCoords({x:e.clientX,y:e.clientY},!1),r=n.state.doc.lineAt(t),i=t-r.from,s=i>_c?-1:i==r.length?tw(n,e.clientX):pi(r.text,n.state.tabSize,t-r.from);return{line:r.number,col:s,off:i}}function nw(n,e){let t=Iu(n,e),r=n.state.selection;return t?{update(i){if(i.docChanged){let s=i.changes.mapPos(i.startState.doc.line(t.line).from),o=i.state.doc.lineAt(s);t={line:o.number,col:t.col,off:Math.min(t.off,o.length)},r=r.map(i.changes)}},get(i,s,o){let l=Iu(n,i);if(!l)return r;let a=ew(n.state,t,l);return a.length?o?P.create(a.concat(r.ranges)):P.create(a):r}}:null}function rw(n){let e=t=>t.altKey&&t.button==0;return V.mouseSelectionStyle.of((t,r)=>e(r)?nw(t,r):null)}const iw={Alt:[18,n=>!!n.altKey],Control:[17,n=>!!n.ctrlKey],Shift:[16,n=>!!n.shiftKey],Meta:[91,n=>!!n.metaKey]},sw={style:"cursor: crosshair"};function ow(n={}){let[e,t]=iw[n.key||"Alt"],r=Ye.fromClass(class{constructor(i){this.view=i,this.isDown=!1}set(i){this.isDown!=i&&(this.isDown=i,this.view.update([]))}},{eventObservers:{keydown(i){this.set(i.keyCode==e||t(i))},keyup(i){(i.keyCode==e||!t(i))&&this.set(!1)},mousemove(i){this.set(t(i))}}});return[r,V.contentAttributes.of(i=>{var s;return!((s=i.plugin(r))===null||s===void 0)&&s.isDown?sw:null})]}const wi="-10000px";class sg{constructor(e,t,r,i){this.facet=t,this.createTooltipView=r,this.removeTooltipView=i,this.input=e.state.facet(t),this.tooltips=this.input.filter(o=>o);let s=null;this.tooltipViews=this.tooltips.map(o=>s=r(o,s))}update(e,t){var r;let i=e.state.facet(this.facet),s=i.filter(a=>a);if(i===this.input){for(let a of this.tooltipViews)a.update&&a.update(e);return!1}let o=[],l=t?[]:null;for(let a=0;a<s.length;a++){let h=s[a],c=-1;if(h){for(let f=0;f<this.tooltips.length;f++){let u=this.tooltips[f];u&&u.create==h.create&&(c=f)}if(c<0)o[a]=this.createTooltipView(h,a?o[a-1]:null),l&&(l[a]=!!h.above);else{let f=o[a]=this.tooltipViews[c];l&&(l[a]=t[c]),f.update&&f.update(e)}}}for(let a of this.tooltipViews)o.indexOf(a)<0&&(this.removeTooltipView(a),(r=a.destroy)===null||r===void 0||r.call(a));return t&&(l.forEach((a,h)=>t[h]=a),t.length=l.length),this.input=i,this.tooltips=s,this.tooltipViews=o,!0}}function lw(n){let e=n.dom.ownerDocument.documentElement;return{top:0,left:0,bottom:e.clientHeight,right:e.clientWidth}}const fa=z.define({combine:n=>{var e,t,r;return{position:j.ios?"absolute":((e=n.find(i=>i.position))===null||e===void 0?void 0:e.position)||"fixed",parent:((t=n.find(i=>i.parent))===null||t===void 0?void 0:t.parent)||null,tooltipSpace:((r=n.find(i=>i.tooltipSpace))===null||r===void 0?void 0:r.tooltipSpace)||lw}}}),Nu=new WeakMap,Lh=Ye.fromClass(class{constructor(n){this.view=n,this.above=[],this.inView=!0,this.madeAbsolute=!1,this.lastTransaction=0,this.measureTimeout=-1;let e=n.state.facet(fa);this.position=e.position,this.parent=e.parent,this.classes=n.themeClasses,this.createContainer(),this.measureReq={read:this.readMeasure.bind(this),write:this.writeMeasure.bind(this),key:this},this.resizeObserver=typeof ResizeObserver=="function"?new ResizeObserver(()=>this.measureSoon()):null,this.manager=new sg(n,Rh,(t,r)=>this.createTooltip(t,r),t=>{this.resizeObserver&&this.resizeObserver.unobserve(t.dom),t.dom.remove()}),this.above=this.manager.tooltips.map(t=>!!t.above),this.intersectionObserver=typeof IntersectionObserver=="function"?new IntersectionObserver(t=>{Date.now()>this.lastTransaction-50&&t.length>0&&t[t.length-1].intersectionRatio<1&&this.measureSoon()},{threshold:[1]}):null,this.observeIntersection(),n.win.addEventListener("resize",this.measureSoon=this.measureSoon.bind(this)),this.maybeMeasure()}createContainer(){this.parent?(this.container=document.createElement("div"),this.container.style.position="relative",this.container.className=this.view.themeClasses,this.parent.appendChild(this.container)):this.container=this.view.dom}observeIntersection(){if(this.intersectionObserver){this.intersectionObserver.disconnect();for(let n of this.manager.tooltipViews)this.intersectionObserver.observe(n.dom)}}measureSoon(){this.measureTimeout<0&&(this.measureTimeout=setTimeout(()=>{this.measureTimeout=-1,this.maybeMeasure()},50))}update(n){n.transactions.length&&(this.lastTransaction=Date.now());let e=this.manager.update(n,this.above);e&&this.observeIntersection();let t=e||n.geometryChanged,r=n.state.facet(fa);if(r.position!=this.position&&!this.madeAbsolute){this.position=r.position;for(let i of this.manager.tooltipViews)i.dom.style.position=this.position;t=!0}if(r.parent!=this.parent){this.parent&&this.container.remove(),this.parent=r.parent,this.createContainer();for(let i of this.manager.tooltipViews)this.container.appendChild(i.dom);t=!0}else this.parent&&this.view.themeClasses!=this.classes&&(this.classes=this.container.className=this.view.themeClasses);t&&this.maybeMeasure()}createTooltip(n,e){let t=n.create(this.view),r=e?e.dom:null;if(t.dom.classList.add("cm-tooltip"),n.arrow&&!t.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")){let i=document.createElement("div");i.className="cm-tooltip-arrow",t.dom.appendChild(i)}return t.dom.style.position=this.position,t.dom.style.top=wi,t.dom.style.left="0px",this.container.insertBefore(t.dom,r),t.mount&&t.mount(this.view),this.resizeObserver&&this.resizeObserver.observe(t.dom),t}destroy(){var n,e,t;this.view.win.removeEventListener("resize",this.measureSoon);for(let r of this.manager.tooltipViews)r.dom.remove(),(n=r.destroy)===null||n===void 0||n.call(r);this.parent&&this.container.remove(),(e=this.resizeObserver)===null||e===void 0||e.disconnect(),(t=this.intersectionObserver)===null||t===void 0||t.disconnect(),clearTimeout(this.measureTimeout)}readMeasure(){let n=1,e=1,t=!1;if(this.position=="fixed"&&this.manager.tooltipViews.length){let{dom:s}=this.manager.tooltipViews[0];if(j.gecko)t=s.offsetParent!=this.container.ownerDocument.body;else if(s.style.top==wi&&s.style.left=="0px"){let o=s.getBoundingClientRect();t=Math.abs(o.top+1e4)>1||Math.abs(o.left)>1}}if(t||this.position=="absolute")if(this.parent){let s=this.parent.getBoundingClientRect();s.width&&s.height&&(n=s.width/this.parent.offsetWidth,e=s.height/this.parent.offsetHeight)}else({scaleX:n,scaleY:e}=this.view.viewState);let r=this.view.scrollDOM.getBoundingClientRect(),i=$h(this.view);return{visible:{left:r.left+i.left,top:r.top+i.top,right:r.right-i.right,bottom:r.bottom-i.bottom},parent:this.parent?this.container.getBoundingClientRect():this.view.dom.getBoundingClientRect(),pos:this.manager.tooltips.map((s,o)=>{let l=this.manager.tooltipViews[o];return l.getCoords?l.getCoords(s.pos):this.view.coordsAtPos(s.pos)}),size:this.manager.tooltipViews.map(({dom:s})=>s.getBoundingClientRect()),space:this.view.state.facet(fa).tooltipSpace(this.view),scaleX:n,scaleY:e,makeAbsolute:t}}writeMeasure(n){var e;if(n.makeAbsolute){this.madeAbsolute=!0,this.position="absolute";for(let l of this.manager.tooltipViews)l.dom.style.position="absolute"}let{visible:t,space:r,scaleX:i,scaleY:s}=n,o=[];for(let l=0;l<this.manager.tooltips.length;l++){let a=this.manager.tooltips[l],h=this.manager.tooltipViews[l],{dom:c}=h,f=n.pos[l],u=n.size[l];if(!f||a.clip!==!1&&(f.bottom<=Math.max(t.top,r.top)||f.top>=Math.min(t.bottom,r.bottom)||f.right<Math.max(t.left,r.left)-.1||f.left>Math.min(t.right,r.right)+.1)){c.style.top=wi;continue}let d=a.arrow?h.dom.querySelector(".cm-tooltip-arrow"):null,p=d?7:0,O=u.right-u.left,m=(e=Nu.get(h))!==null&&e!==void 0?e:u.bottom-u.top,y=h.offset||cw,S=this.view.textDirection==_e.LTR,Q=u.width>r.right-r.left?S?r.left:r.right-u.width:S?Math.max(r.left,Math.min(f.left-(d?14:0)+y.x,r.right-O)):Math.min(Math.max(r.left,f.left-O+(d?14:0)-y.x),r.right-O),w=this.above[l];!a.strictSide&&(w?f.top-m-p-y.y<r.top:f.bottom+m+p+y.y>r.bottom)&&w==r.bottom-f.bottom>f.top-r.top&&(w=this.above[l]=!w);let k=(w?f.top-r.top:r.bottom-f.bottom)-p;if(k<m&&h.resize!==!1){if(k<this.view.defaultLineHeight){c.style.top=wi;continue}Nu.set(h,m),c.style.height=(m=k)/s+"px"}else c.style.height&&(c.style.height="");let R=w?f.top-m-p-y.y:f.bottom+p+y.y,L=Q+O;if(h.overlap!==!0)for(let F of o)F.left<L&&F.right>Q&&F.top<R+m&&F.bottom>R&&(R=w?F.top-m-2-p:F.bottom+p+2);if(this.position=="absolute"?(c.style.top=(R-n.parent.top)/s+"px",Uu(c,(Q-n.parent.left)/i)):(c.style.top=R/s+"px",Uu(c,Q/i)),d){let F=f.left+(S?y.x:-y.x)-(Q+14-7);d.style.left=F/i+"px"}h.overlap!==!0&&o.push({left:Q,top:R,right:L,bottom:R+m}),c.classList.toggle("cm-tooltip-above",w),c.classList.toggle("cm-tooltip-below",!w),h.positioned&&h.positioned(n.space)}}maybeMeasure(){if(this.manager.tooltips.length&&(this.view.inView&&this.view.requestMeasure(this.measureReq),this.inView!=this.view.inView&&(this.inView=this.view.inView,!this.inView)))for(let n of this.manager.tooltipViews)n.dom.style.top=wi}},{eventObservers:{scroll(){this.maybeMeasure()}}});function Uu(n,e){let t=parseInt(n.style.left,10);(isNaN(t)||Math.abs(e-t)>1)&&(n.style.left=e+"px")}const aw=V.baseTheme({".cm-tooltip":{zIndex:500,boxSizing:"border-box"},"&light .cm-tooltip":{border:"1px solid #bbb",backgroundColor:"#f5f5f5"},"&light .cm-tooltip-section:not(:first-child)":{borderTop:"1px solid #bbb"},"&dark .cm-tooltip":{backgroundColor:"#333338",color:"white"},".cm-tooltip-arrow":{height:"7px",width:`${7*2}px`,position:"absolute",zIndex:-1,overflow:"hidden","&:before, &:after":{content:"''",position:"absolute",width:0,height:0,borderLeft:"7px solid transparent",borderRight:"7px solid transparent"},".cm-tooltip-above &":{bottom:"-7px","&:before":{borderTop:"7px solid #bbb"},"&:after":{borderTop:"7px solid #f5f5f5",bottom:"1px"}},".cm-tooltip-below &":{top:"-7px","&:before":{borderBottom:"7px solid #bbb"},"&:after":{borderBottom:"7px solid #f5f5f5",top:"1px"}}},"&dark .cm-tooltip .cm-tooltip-arrow":{"&:before":{borderTopColor:"#333338",borderBottomColor:"#333338"},"&:after":{borderTopColor:"transparent",borderBottomColor:"transparent"}}}),cw={x:0,y:0},Rh=z.define({enables:[Lh,aw]}),Vo=z.define({combine:n=>n.reduce((e,t)=>e.concat(t),[])});class Pl{static create(e){return new Pl(e)}constructor(e){this.view=e,this.mounted=!1,this.dom=document.createElement("div"),this.dom.classList.add("cm-tooltip-hover"),this.manager=new sg(e,Vo,(t,r)=>this.createHostedView(t,r),t=>t.dom.remove())}createHostedView(e,t){let r=e.create(this.view);return r.dom.classList.add("cm-tooltip-section"),this.dom.insertBefore(r.dom,t?t.dom.nextSibling:this.dom.firstChild),this.mounted&&r.mount&&r.mount(this.view),r}mount(e){for(let t of this.manager.tooltipViews)t.mount&&t.mount(e);this.mounted=!0}positioned(e){for(let t of this.manager.tooltipViews)t.positioned&&t.positioned(e)}update(e){this.manager.update(e)}destroy(){var e;for(let t of this.manager.tooltipViews)(e=t.destroy)===null||e===void 0||e.call(t)}passProp(e){let t;for(let r of this.manager.tooltipViews){let i=r[e];if(i!==void 0){if(t===void 0)t=i;else if(t!==i)return}}return t}get offset(){return this.passProp("offset")}get getCoords(){return this.passProp("getCoords")}get overlap(){return this.passProp("overlap")}get resize(){return this.passProp("resize")}}const hw=Rh.compute([Vo],n=>{let e=n.facet(Vo);return e.length===0?null:{pos:Math.min(...e.map(t=>t.pos)),end:Math.max(...e.map(t=>{var r;return(r=t.end)!==null&&r!==void 0?r:t.pos})),create:Pl.create,above:e[0].above,arrow:e.some(t=>t.arrow)}});class fw{constructor(e,t,r,i,s){this.view=e,this.source=t,this.field=r,this.setHover=i,this.hoverTime=s,this.hoverTimeout=-1,this.restartTimeout=-1,this.pending=null,this.lastMove={x:0,y:0,target:e.dom,time:0},this.checkHover=this.checkHover.bind(this),e.dom.addEventListener("mouseleave",this.mouseleave=this.mouseleave.bind(this)),e.dom.addEventListener("mousemove",this.mousemove=this.mousemove.bind(this))}update(){this.pending&&(this.pending=null,clearTimeout(this.restartTimeout),this.restartTimeout=setTimeout(()=>this.startHover(),20))}get active(){return this.view.state.field(this.field)}checkHover(){if(this.hoverTimeout=-1,this.active.length)return;let e=Date.now()-this.lastMove.time;e<this.hoverTime?this.hoverTimeout=setTimeout(this.checkHover,this.hoverTime-e):this.startHover()}startHover(){clearTimeout(this.restartTimeout);let{view:e,lastMove:t}=this,r=e.docView.nearest(t.target);if(!r)return;let i,s=1;if(r instanceof nr)i=r.posAtStart;else{if(i=e.posAtCoords(t),i==null)return;let l=e.coordsAtPos(i);if(!l||t.y<l.top||t.y>l.bottom||t.x<l.left-e.defaultCharacterWidth||t.x>l.right+e.defaultCharacterWidth)return;let a=e.bidiSpans(e.state.doc.lineAt(i)).find(c=>c.from<=i&&c.to>=i),h=a&&a.dir==_e.RTL?-1:1;s=t.x<l.left?-h:h}let o=this.source(e,i,s);if(o!=null&&o.then){let l=this.pending={pos:i};o.then(a=>{this.pending==l&&(this.pending=null,a&&!(Array.isArray(a)&&!a.length)&&e.dispatch({effects:this.setHover.of(Array.isArray(a)?a:[a])}))},a=>xt(e.state,a,"hover tooltip"))}else o&&!(Array.isArray(o)&&!o.length)&&e.dispatch({effects:this.setHover.of(Array.isArray(o)?o:[o])})}get tooltip(){let e=this.view.plugin(Lh),t=e?e.manager.tooltips.findIndex(r=>r.create==Pl.create):-1;return t>-1?e.manager.tooltipViews[t]:null}mousemove(e){var t,r;this.lastMove={x:e.clientX,y:e.clientY,target:e.target,time:Date.now()},this.hoverTimeout<0&&(this.hoverTimeout=setTimeout(this.checkHover,this.hoverTime));let{active:i,tooltip:s}=this;if(i.length&&s&&!uw(s.dom,e)||this.pending){let{pos:o}=i[0]||this.pending,l=(r=(t=i[0])===null||t===void 0?void 0:t.end)!==null&&r!==void 0?r:o;(o==l?this.view.posAtCoords(this.lastMove)!=o:!dw(this.view,o,l,e.clientX,e.clientY))&&(this.view.dispatch({effects:this.setHover.of([])}),this.pending=null)}}mouseleave(e){clearTimeout(this.hoverTimeout),this.hoverTimeout=-1;let{active:t}=this;if(t.length){let{tooltip:r}=this;r&&r.dom.contains(e.relatedTarget)?this.watchTooltipLeave(r.dom):this.view.dispatch({effects:this.setHover.of([])})}}watchTooltipLeave(e){let t=r=>{e.removeEventListener("mouseleave",t),this.active.length&&!this.view.dom.contains(r.relatedTarget)&&this.view.dispatch({effects:this.setHover.of([])})};e.addEventListener("mouseleave",t)}destroy(){clearTimeout(this.hoverTimeout),this.view.dom.removeEventListener("mouseleave",this.mouseleave),this.view.dom.removeEventListener("mousemove",this.mousemove)}}const Fs=4;function uw(n,e){let{left:t,right:r,top:i,bottom:s}=n.getBoundingClientRect(),o;if(o=n.querySelector(".cm-tooltip-arrow")){let l=o.getBoundingClientRect();i=Math.min(l.top,i),s=Math.max(l.bottom,s)}return e.clientX>=t-Fs&&e.clientX<=r+Fs&&e.clientY>=i-Fs&&e.clientY<=s+Fs}function dw(n,e,t,r,i,s){let o=n.scrollDOM.getBoundingClientRect(),l=n.documentTop+n.documentPadding.top+n.contentHeight;if(o.left>r||o.right<r||o.top>i||Math.min(o.bottom,l)<i)return!1;let a=n.posAtCoords({x:r,y:i},!1);return a>=e&&a<=t}function pw(n,e={}){let t=te.define(),r=Ie.define({create(){return[]},update(i,s){if(i.length&&(e.hideOnChange&&(s.docChanged||s.selection)?i=[]:e.hideOn&&(i=i.filter(o=>!e.hideOn(s,o))),s.docChanged)){let o=[];for(let l of i){let a=s.changes.mapPos(l.pos,-1,Ke.TrackDel);if(a!=null){let h=Object.assign(Object.create(null),l);h.pos=a,h.end!=null&&(h.end=s.changes.mapPos(h.end)),o.push(h)}}i=o}for(let o of s.effects)o.is(t)&&(i=o.value),o.is(Ow)&&(i=[]);return i},provide:i=>Vo.from(i)});return{active:r,extension:[r,Ye.define(i=>new fw(i,n,r,t,e.hoverTime||300)),hw]}}function og(n,e){let t=n.plugin(Lh);if(!t)return null;let r=t.manager.tooltips.indexOf(e);return r<0?null:t.manager.tooltipViews[r]}const Ow=te.define(),Gu=z.define({combine(n){let e,t;for(let r of n)e=e||r.topContainer,t=t||r.bottomContainer;return{topContainer:e,bottomContainer:t}}});function us(n,e){let t=n.plugin(lg),r=t?t.specs.indexOf(e):-1;return r>-1?t.panels[r]:null}const lg=Ye.fromClass(class{constructor(n){this.input=n.state.facet(ds),this.specs=this.input.filter(t=>t),this.panels=this.specs.map(t=>t(n));let e=n.state.facet(Gu);this.top=new Hs(n,!0,e.topContainer),this.bottom=new Hs(n,!1,e.bottomContainer),this.top.sync(this.panels.filter(t=>t.top)),this.bottom.sync(this.panels.filter(t=>!t.top));for(let t of this.panels)t.dom.classList.add("cm-panel"),t.mount&&t.mount()}update(n){let e=n.state.facet(Gu);this.top.container!=e.topContainer&&(this.top.sync([]),this.top=new Hs(n.view,!0,e.topContainer)),this.bottom.container!=e.bottomContainer&&(this.bottom.sync([]),this.bottom=new Hs(n.view,!1,e.bottomContainer)),this.top.syncClasses(),this.bottom.syncClasses();let t=n.state.facet(ds);if(t!=this.input){let r=t.filter(a=>a),i=[],s=[],o=[],l=[];for(let a of r){let h=this.specs.indexOf(a),c;h<0?(c=a(n.view),l.push(c)):(c=this.panels[h],c.update&&c.update(n)),i.push(c),(c.top?s:o).push(c)}this.specs=r,this.panels=i,this.top.sync(s),this.bottom.sync(o);for(let a of l)a.dom.classList.add("cm-panel"),a.mount&&a.mount()}else for(let r of this.panels)r.update&&r.update(n)}destroy(){this.top.sync([]),this.bottom.sync([])}},{provide:n=>V.scrollMargins.of(e=>{let t=e.plugin(n);return t&&{top:t.top.scrollMargin(),bottom:t.bottom.scrollMargin()}})});class Hs{constructor(e,t,r){this.view=e,this.top=t,this.container=r,this.dom=void 0,this.classes="",this.panels=[],this.syncClasses()}sync(e){for(let t of this.panels)t.destroy&&e.indexOf(t)<0&&t.destroy();this.panels=e,this.syncDOM()}syncDOM(){if(this.panels.length==0){this.dom&&(this.dom.remove(),this.dom=void 0);return}if(!this.dom){this.dom=document.createElement("div"),this.dom.className=this.top?"cm-panels cm-panels-top":"cm-panels cm-panels-bottom",this.dom.style[this.top?"top":"bottom"]="0";let t=this.container||this.view.dom;t.insertBefore(this.dom,this.top?t.firstChild:null)}let e=this.dom.firstChild;for(let t of this.panels)if(t.dom.parentNode==this.dom){for(;e!=t.dom;)e=Fu(e);e=e.nextSibling}else this.dom.insertBefore(t.dom,e);for(;e;)e=Fu(e)}scrollMargin(){return!this.dom||this.container?0:Math.max(0,this.top?this.dom.getBoundingClientRect().bottom-Math.max(0,this.view.scrollDOM.getBoundingClientRect().top):Math.min(innerHeight,this.view.scrollDOM.getBoundingClientRect().bottom)-this.dom.getBoundingClientRect().top)}syncClasses(){if(!(!this.container||this.classes==this.view.themeClasses)){for(let e of this.classes.split(" "))e&&this.container.classList.remove(e);for(let e of(this.classes=this.view.themeClasses).split(" "))e&&this.container.classList.add(e)}}}function Fu(n){let e=n.nextSibling;return n.remove(),e}const ds=z.define({enables:lg});class zn extends kr{compare(e){return this==e||this.constructor==e.constructor&&this.eq(e)}eq(e){return!1}destroy(e){}}zn.prototype.elementClass="";zn.prototype.toDOM=void 0;zn.prototype.mapMode=Ke.TrackBefore;zn.prototype.startSide=zn.prototype.endSide=-1;zn.prototype.point=!0;const vo=z.define(),mw=z.define(),gw={class:"",renderEmptyElements:!1,elementStyle:"",markers:()=>de.empty,lineMarker:()=>null,widgetMarker:()=>null,lineMarkerChange:null,initialSpacer:null,updateSpacer:null,domEventHandlers:{}},Ui=z.define();function yw(n){return[ag(),Ui.of({...gw,...n})]}const Hu=z.define({combine:n=>n.some(e=>e)});function ag(n){return[vw]}const vw=Ye.fromClass(class{constructor(n){this.view=n,this.prevViewport=n.viewport,this.dom=document.createElement("div"),this.dom.className="cm-gutters",this.dom.setAttribute("aria-hidden","true"),this.dom.style.minHeight=this.view.contentHeight/this.view.scaleY+"px",this.gutters=n.state.facet(Ui).map(e=>new Ju(n,e));for(let e of this.gutters)this.dom.appendChild(e.dom);this.fixed=!n.state.facet(Hu),this.fixed&&(this.dom.style.position="sticky"),this.syncGutters(!1),n.scrollDOM.insertBefore(this.dom,n.contentDOM)}update(n){if(this.updateGutters(n)){let e=this.prevViewport,t=n.view.viewport,r=Math.min(e.to,t.to)-Math.max(e.from,t.from);this.syncGutters(r<(t.to-t.from)*.8)}n.geometryChanged&&(this.dom.style.minHeight=this.view.contentHeight/this.view.scaleY+"px"),this.view.state.facet(Hu)!=!this.fixed&&(this.fixed=!this.fixed,this.dom.style.position=this.fixed?"sticky":""),this.prevViewport=n.view.viewport}syncGutters(n){let e=this.dom.nextSibling;n&&this.dom.remove();let t=de.iter(this.view.state.facet(vo),this.view.viewport.from),r=[],i=this.gutters.map(s=>new bw(s,this.view.viewport,-this.view.documentPadding.top));for(let s of this.view.viewportLineBlocks)if(r.length&&(r=[]),Array.isArray(s.type)){let o=!0;for(let l of s.type)if(l.type==ft.Text&&o){Lc(t,r,l.from);for(let a of i)a.line(this.view,l,r);o=!1}else if(l.widget)for(let a of i)a.widget(this.view,l)}else if(s.type==ft.Text){Lc(t,r,s.from);for(let o of i)o.line(this.view,s,r)}else if(s.widget)for(let o of i)o.widget(this.view,s);for(let s of i)s.finish();n&&this.view.scrollDOM.insertBefore(this.dom,e)}updateGutters(n){let e=n.startState.facet(Ui),t=n.state.facet(Ui),r=n.docChanged||n.heightChanged||n.viewportChanged||!de.eq(n.startState.facet(vo),n.state.facet(vo),n.view.viewport.from,n.view.viewport.to);if(e==t)for(let i of this.gutters)i.update(n)&&(r=!0);else{r=!0;let i=[];for(let s of t){let o=e.indexOf(s);o<0?i.push(new Ju(this.view,s)):(this.gutters[o].update(n),i.push(this.gutters[o]))}for(let s of this.gutters)s.dom.remove(),i.indexOf(s)<0&&s.destroy();for(let s of i)this.dom.appendChild(s.dom);this.gutters=i}return r}destroy(){for(let n of this.gutters)n.destroy();this.dom.remove()}},{provide:n=>V.scrollMargins.of(e=>{let t=e.plugin(n);return!t||t.gutters.length==0||!t.fixed?null:e.textDirection==_e.LTR?{left:t.dom.offsetWidth*e.scaleX}:{right:t.dom.offsetWidth*e.scaleX}})});function Ku(n){return Array.isArray(n)?n:[n]}function Lc(n,e,t){for(;n.value&&n.from<=t;)n.from==t&&e.push(n.value),n.next()}class bw{constructor(e,t,r){this.gutter=e,this.height=r,this.i=0,this.cursor=de.iter(e.markers,t.from)}addElement(e,t,r){let{gutter:i}=this,s=(t.top-this.height)/e.scaleY,o=t.height/e.scaleY;if(this.i==i.elements.length){let l=new cg(e,o,s,r);i.elements.push(l),i.dom.appendChild(l.dom)}else i.elements[this.i].update(e,o,s,r);this.height=t.bottom,this.i++}line(e,t,r){let i=[];Lc(this.cursor,i,t.from),r.length&&(i=i.concat(r));let s=this.gutter.config.lineMarker(e,t,i);s&&i.unshift(s);let o=this.gutter;i.length==0&&!o.config.renderEmptyElements||this.addElement(e,t,i)}widget(e,t){let r=this.gutter.config.widgetMarker(e,t.widget,t),i=r?[r]:null;for(let s of e.state.facet(mw)){let o=s(e,t.widget,t);o&&(i||(i=[])).push(o)}i&&this.addElement(e,t,i)}finish(){let e=this.gutter;for(;e.elements.length>this.i;){let t=e.elements.pop();e.dom.removeChild(t.dom),t.destroy()}}}class Ju{constructor(e,t){this.view=e,this.config=t,this.elements=[],this.spacer=null,this.dom=document.createElement("div"),this.dom.className="cm-gutter"+(this.config.class?" "+this.config.class:"");for(let r in t.domEventHandlers)this.dom.addEventListener(r,i=>{let s=i.target,o;if(s!=this.dom&&this.dom.contains(s)){for(;s.parentNode!=this.dom;)s=s.parentNode;let a=s.getBoundingClientRect();o=(a.top+a.bottom)/2}else o=i.clientY;let l=e.lineBlockAtHeight(o-e.documentTop);t.domEventHandlers[r](e,l,i)&&i.preventDefault()});this.markers=Ku(t.markers(e)),t.initialSpacer&&(this.spacer=new cg(e,0,0,[t.initialSpacer(e)]),this.dom.appendChild(this.spacer.dom),this.spacer.dom.style.cssText+="visibility: hidden; pointer-events: none")}update(e){let t=this.markers;if(this.markers=Ku(this.config.markers(e.view)),this.spacer&&this.config.updateSpacer){let i=this.config.updateSpacer(this.spacer.markers[0],e);i!=this.spacer.markers[0]&&this.spacer.update(e.view,0,0,[i])}let r=e.view.viewport;return!de.eq(this.markers,t,r.from,r.to)||(this.config.lineMarkerChange?this.config.lineMarkerChange(e):!1)}destroy(){for(let e of this.elements)e.destroy()}}class cg{constructor(e,t,r,i){this.height=-1,this.above=0,this.markers=[],this.dom=document.createElement("div"),this.dom.className="cm-gutterElement",this.update(e,t,r,i)}update(e,t,r,i){this.height!=t&&(this.height=t,this.dom.style.height=t+"px"),this.above!=r&&(this.dom.style.marginTop=(this.above=r)?r+"px":""),Sw(this.markers,i)||this.setMarkers(e,i)}setMarkers(e,t){let r="cm-gutterElement",i=this.dom.firstChild;for(let s=0,o=0;;){let l=o,a=s<t.length?t[s++]:null,h=!1;if(a){let c=a.elementClass;c&&(r+=" "+c);for(let f=o;f<this.markers.length;f++)if(this.markers[f].compare(a)){l=f,h=!0;break}}else l=this.markers.length;for(;o<l;){let c=this.markers[o++];if(c.toDOM){c.destroy(i);let f=i.nextSibling;i.remove(),i=f}}if(!a)break;a.toDOM&&(h?i=i.nextSibling:this.dom.insertBefore(a.toDOM(e),i)),h&&o++}this.dom.className=r,this.markers=t}destroy(){this.setMarkers(null,[])}}function Sw(n,e){if(n.length!=e.length)return!1;for(let t=0;t<n.length;t++)if(!n[t].compare(e[t]))return!1;return!0}const xw=z.define(),Qw=z.define(),Vr=z.define({combine(n){return wn(n,{formatNumber:String,domEventHandlers:{}},{domEventHandlers(e,t){let r=Object.assign({},e);for(let i in t){let s=r[i],o=t[i];r[i]=s?(l,a,h)=>s(l,a,h)||o(l,a,h):o}return r}})}});class ua extends zn{constructor(e){super(),this.number=e}eq(e){return this.number==e.number}toDOM(){return document.createTextNode(this.number)}}function da(n,e){return n.state.facet(Vr).formatNumber(e,n.state)}const ww=Ui.compute([Vr],n=>({class:"cm-lineNumbers",renderEmptyElements:!1,markers(e){return e.state.facet(xw)},lineMarker(e,t,r){return r.some(i=>i.toDOM)?null:new ua(da(e,e.state.doc.lineAt(t.from).number))},widgetMarker:(e,t,r)=>{for(let i of e.state.facet(Qw)){let s=i(e,t,r);if(s)return s}return null},lineMarkerChange:e=>e.startState.facet(Vr)!=e.state.facet(Vr),initialSpacer(e){return new ua(da(e,ed(e.state.doc.lines)))},updateSpacer(e,t){let r=da(t.view,ed(t.view.state.doc.lines));return r==e.number?e:new ua(r)},domEventHandlers:n.facet(Vr).domEventHandlers}));function kw(n={}){return[Vr.of(n),ag(),ww]}function ed(n){let e=9;for(;e<n;)e=e*10+9;return e}const Pw=new class extends zn{constructor(){super(...arguments),this.elementClass="cm-activeLineGutter"}},$w=vo.compute(["selection"],n=>{let e=[],t=-1;for(let r of n.selection.ranges){let i=n.doc.lineAt(r.head).from;i>t&&(t=i,e.push(Pw.range(i)))}return de.of(e)});function Tw(){return $w}const hg=1024;let Cw=0;class Et{constructor(e,t){this.from=e,this.to=t}}class oe{constructor(e={}){this.id=Cw++,this.perNode=!!e.perNode,this.deserialize=e.deserialize||(()=>{throw new Error("This node type doesn't define a deserialize function")})}add(e){if(this.perNode)throw new RangeError("Can't add per-node props to node types");return typeof e!="function"&&(e=dt.match(e)),t=>{let r=e(t);return r===void 0?null:[this,r]}}}oe.closedBy=new oe({deserialize:n=>n.split(" ")});oe.openedBy=new oe({deserialize:n=>n.split(" ")});oe.group=new oe({deserialize:n=>n.split(" ")});oe.isolate=new oe({deserialize:n=>{if(n&&n!="rtl"&&n!="ltr"&&n!="auto")throw new RangeError("Invalid value for isolate: "+n);return n||"auto"}});oe.contextHash=new oe({perNode:!0});oe.lookAhead=new oe({perNode:!0});oe.mounted=new oe({perNode:!0});class ps{constructor(e,t,r){this.tree=e,this.overlay=t,this.parser=r}static get(e){return e&&e.props&&e.props[oe.mounted.id]}}const _w=Object.create(null);class dt{constructor(e,t,r,i=0){this.name=e,this.props=t,this.id=r,this.flags=i}static define(e){let t=e.props&&e.props.length?Object.create(null):_w,r=(e.top?1:0)|(e.skipped?2:0)|(e.error?4:0)|(e.name==null?8:0),i=new dt(e.name||"",t,e.id,r);if(e.props){for(let s of e.props)if(Array.isArray(s)||(s=s(i)),s){if(s[0].perNode)throw new RangeError("Can't store a per-node prop on a node type");t[s[0].id]=s[1]}}return i}prop(e){return this.props[e.id]}get isTop(){return(this.flags&1)>0}get isSkipped(){return(this.flags&2)>0}get isError(){return(this.flags&4)>0}get isAnonymous(){return(this.flags&8)>0}is(e){if(typeof e=="string"){if(this.name==e)return!0;let t=this.prop(oe.group);return t?t.indexOf(e)>-1:!1}return this.id==e}static match(e){let t=Object.create(null);for(let r in e)for(let i of r.split(" "))t[i]=e[r];return r=>{for(let i=r.prop(oe.group),s=-1;s<(i?i.length:0);s++){let o=t[s<0?r.name:i[s]];if(o)return o}}}}dt.none=new dt("",Object.create(null),0,8);class Mh{constructor(e){this.types=e;for(let t=0;t<e.length;t++)if(e[t].id!=t)throw new RangeError("Node type ids should correspond to array positions when creating a node set")}extend(...e){let t=[];for(let r of this.types){let i=null;for(let s of e){let o=s(r);o&&(i||(i=Object.assign({},r.props)),i[o[0].id]=o[1])}t.push(i?new dt(r.name,i,r.id,r.flags):r)}return new Mh(t)}}const Ks=new WeakMap,td=new WeakMap;var Te;(function(n){n[n.ExcludeBuffers=1]="ExcludeBuffers",n[n.IncludeAnonymous=2]="IncludeAnonymous",n[n.IgnoreMounts=4]="IgnoreMounts",n[n.IgnoreOverlays=8]="IgnoreOverlays"})(Te||(Te={}));class Ae{constructor(e,t,r,i,s){if(this.type=e,this.children=t,this.positions=r,this.length=i,this.props=null,s&&s.length){this.props=Object.create(null);for(let[o,l]of s)this.props[typeof o=="number"?o:o.id]=l}}toString(){let e=ps.get(this);if(e&&!e.overlay)return e.tree.toString();let t="";for(let r of this.children){let i=r.toString();i&&(t&&(t+=","),t+=i)}return this.type.name?(/\W/.test(this.type.name)&&!this.type.isError?JSON.stringify(this.type.name):this.type.name)+(t.length?"("+t+")":""):t}cursor(e=0){return new zo(this.topNode,e)}cursorAt(e,t=0,r=0){let i=Ks.get(this)||this.topNode,s=new zo(i);return s.moveTo(e,t),Ks.set(this,s._tree),s}get topNode(){return new st(this,0,0,null)}resolve(e,t=0){let r=Os(Ks.get(this)||this.topNode,e,t,!1);return Ks.set(this,r),r}resolveInner(e,t=0){let r=Os(td.get(this)||this.topNode,e,t,!0);return td.set(this,r),r}resolveStack(e,t=0){return Mw(this,e,t)}iterate(e){let{enter:t,leave:r,from:i=0,to:s=this.length}=e,o=e.mode||0,l=(o&Te.IncludeAnonymous)>0;for(let a=this.cursor(o|Te.IncludeAnonymous);;){let h=!1;if(a.from<=s&&a.to>=i&&(!l&&a.type.isAnonymous||t(a)!==!1)){if(a.firstChild())continue;h=!0}for(;h&&r&&(l||!a.type.isAnonymous)&&r(a),!a.nextSibling();){if(!a.parent())return;h=!0}}}prop(e){return e.perNode?this.props?this.props[e.id]:void 0:this.type.prop(e)}get propValues(){let e=[];if(this.props)for(let t in this.props)e.push([+t,this.props[t]]);return e}balance(e={}){return this.children.length<=8?this:Xh(dt.none,this.children,this.positions,0,this.children.length,0,this.length,(t,r,i)=>new Ae(this.type,t,r,i,this.propValues),e.makeTree||((t,r,i)=>new Ae(dt.none,t,r,i)))}static build(e){return Aw(e)}}Ae.empty=new Ae(dt.none,[],[],0);class Ah{constructor(e,t){this.buffer=e,this.index=t}get id(){return this.buffer[this.index-4]}get start(){return this.buffer[this.index-3]}get end(){return this.buffer[this.index-2]}get size(){return this.buffer[this.index-1]}get pos(){return this.index}next(){this.index-=4}fork(){return new Ah(this.buffer,this.index)}}class hr{constructor(e,t,r){this.buffer=e,this.length=t,this.set=r}get type(){return dt.none}toString(){let e=[];for(let t=0;t<this.buffer.length;)e.push(this.childString(t)),t=this.buffer[t+3];return e.join(",")}childString(e){let t=this.buffer[e],r=this.buffer[e+3],i=this.set.types[t],s=i.name;if(/\W/.test(s)&&!i.isError&&(s=JSON.stringify(s)),e+=4,r==e)return s;let o=[];for(;e<r;)o.push(this.childString(e)),e=this.buffer[e+3];return s+"("+o.join(",")+")"}findChild(e,t,r,i,s){let{buffer:o}=this,l=-1;for(let a=e;a!=t&&!(fg(s,i,o[a+1],o[a+2])&&(l=a,r>0));a=o[a+3]);return l}slice(e,t,r){let i=this.buffer,s=new Uint16Array(t-e),o=0;for(let l=e,a=0;l<t;){s[a++]=i[l++],s[a++]=i[l++]-r;let h=s[a++]=i[l++]-r;s[a++]=i[l++]-e,o=Math.max(o,h)}return new hr(s,o,this.set)}}function fg(n,e,t,r){switch(n){case-2:return t<e;case-1:return r>=e&&t<e;case 0:return t<e&&r>e;case 1:return t<=e&&r>e;case 2:return r>e;case 4:return!0}}function Os(n,e,t,r){for(var i;n.from==n.to||(t<1?n.from>=e:n.from>e)||(t>-1?n.to<=e:n.to<e);){let o=!r&&n instanceof st&&n.index<0?null:n.parent;if(!o)return n;n=o}let s=r?0:Te.IgnoreOverlays;if(r)for(let o=n,l=o.parent;l;o=l,l=o.parent)o instanceof st&&o.index<0&&((i=l.enter(e,t,s))===null||i===void 0?void 0:i.from)!=o.from&&(n=l);for(;;){let o=n.enter(e,t,s);if(!o)return n;n=o}}class ug{cursor(e=0){return new zo(this,e)}getChild(e,t=null,r=null){let i=nd(this,e,t,r);return i.length?i[0]:null}getChildren(e,t=null,r=null){return nd(this,e,t,r)}resolve(e,t=0){return Os(this,e,t,!1)}resolveInner(e,t=0){return Os(this,e,t,!0)}matchContext(e){return Rc(this.parent,e)}enterUnfinishedNodesBefore(e){let t=this.childBefore(e),r=this;for(;t;){let i=t.lastChild;if(!i||i.to!=t.to)break;i.type.isError&&i.from==i.to?(r=t,t=i.prevSibling):t=i}return r}get node(){return this}get next(){return this.parent}}class st extends ug{constructor(e,t,r,i){super(),this._tree=e,this.from=t,this.index=r,this._parent=i}get type(){return this._tree.type}get name(){return this._tree.type.name}get to(){return this.from+this._tree.length}nextChild(e,t,r,i,s=0){for(let o=this;;){for(let{children:l,positions:a}=o._tree,h=t>0?l.length:-1;e!=h;e+=t){let c=l[e],f=a[e]+o.from;if(fg(i,r,f,f+c.length)){if(c instanceof hr){if(s&Te.ExcludeBuffers)continue;let u=c.findChild(0,c.buffer.length,t,r-f,i);if(u>-1)return new gn(new Lw(o,c,e,f),null,u)}else if(s&Te.IncludeAnonymous||!c.type.isAnonymous||Zh(c)){let u;if(!(s&Te.IgnoreMounts)&&(u=ps.get(c))&&!u.overlay)return new st(u.tree,f,e,o);let d=new st(c,f,e,o);return s&Te.IncludeAnonymous||!d.type.isAnonymous?d:d.nextChild(t<0?c.children.length-1:0,t,r,i)}}}if(s&Te.IncludeAnonymous||!o.type.isAnonymous||(o.index>=0?e=o.index+t:e=t<0?-1:o._parent._tree.children.length,o=o._parent,!o))return null}}get firstChild(){return this.nextChild(0,1,0,4)}get lastChild(){return this.nextChild(this._tree.children.length-1,-1,0,4)}childAfter(e){return this.nextChild(0,1,e,2)}childBefore(e){return this.nextChild(this._tree.children.length-1,-1,e,-2)}enter(e,t,r=0){let i;if(!(r&Te.IgnoreOverlays)&&(i=ps.get(this._tree))&&i.overlay){let s=e-this.from;for(let{from:o,to:l}of i.overlay)if((t>0?o<=s:o<s)&&(t<0?l>=s:l>s))return new st(i.tree,i.overlay[0].from+this.from,-1,this)}return this.nextChild(0,1,e,t,r)}nextSignificantParent(){let e=this;for(;e.type.isAnonymous&&e._parent;)e=e._parent;return e}get parent(){return this._parent?this._parent.nextSignificantParent():null}get nextSibling(){return this._parent&&this.index>=0?this._parent.nextChild(this.index+1,1,0,4):null}get prevSibling(){return this._parent&&this.index>=0?this._parent.nextChild(this.index-1,-1,0,4):null}get tree(){return this._tree}toTree(){return this._tree}toString(){return this._tree.toString()}}function nd(n,e,t,r){let i=n.cursor(),s=[];if(!i.firstChild())return s;if(t!=null){for(let o=!1;!o;)if(o=i.type.is(t),!i.nextSibling())return s}for(;;){if(r!=null&&i.type.is(r))return s;if(i.type.is(e)&&s.push(i.node),!i.nextSibling())return r==null?s:[]}}function Rc(n,e,t=e.length-1){for(let r=n;t>=0;r=r.parent){if(!r)return!1;if(!r.type.isAnonymous){if(e[t]&&e[t]!=r.name)return!1;t--}}return!0}class Lw{constructor(e,t,r,i){this.parent=e,this.buffer=t,this.index=r,this.start=i}}class gn extends ug{get name(){return this.type.name}get from(){return this.context.start+this.context.buffer.buffer[this.index+1]}get to(){return this.context.start+this.context.buffer.buffer[this.index+2]}constructor(e,t,r){super(),this.context=e,this._parent=t,this.index=r,this.type=e.buffer.set.types[e.buffer.buffer[r]]}child(e,t,r){let{buffer:i}=this.context,s=i.findChild(this.index+4,i.buffer[this.index+3],e,t-this.context.start,r);return s<0?null:new gn(this.context,this,s)}get firstChild(){return this.child(1,0,4)}get lastChild(){return this.child(-1,0,4)}childAfter(e){return this.child(1,e,2)}childBefore(e){return this.child(-1,e,-2)}enter(e,t,r=0){if(r&Te.ExcludeBuffers)return null;let{buffer:i}=this.context,s=i.findChild(this.index+4,i.buffer[this.index+3],t>0?1:-1,e-this.context.start,t);return s<0?null:new gn(this.context,this,s)}get parent(){return this._parent||this.context.parent.nextSignificantParent()}externalSibling(e){return this._parent?null:this.context.parent.nextChild(this.context.index+e,e,0,4)}get nextSibling(){let{buffer:e}=this.context,t=e.buffer[this.index+3];return t<(this._parent?e.buffer[this._parent.index+3]:e.buffer.length)?new gn(this.context,this._parent,t):this.externalSibling(1)}get prevSibling(){let{buffer:e}=this.context,t=this._parent?this._parent.index+4:0;return this.index==t?this.externalSibling(-1):new gn(this.context,this._parent,e.findChild(t,this.index,-1,0,4))}get tree(){return null}toTree(){let e=[],t=[],{buffer:r}=this.context,i=this.index+4,s=r.buffer[this.index+3];if(s>i){let o=r.buffer[this.index+1];e.push(r.slice(i,s,o)),t.push(0)}return new Ae(this.type,e,t,this.to-this.from)}toString(){return this.context.buffer.childString(this.index)}}function dg(n){if(!n.length)return null;let e=0,t=n[0];for(let s=1;s<n.length;s++){let o=n[s];(o.from>t.from||o.to<t.to)&&(t=o,e=s)}let r=t instanceof st&&t.index<0?null:t.parent,i=n.slice();return r?i[e]=r:i.splice(e,1),new Rw(i,t)}class Rw{constructor(e,t){this.heads=e,this.node=t}get next(){return dg(this.heads)}}function Mw(n,e,t){let r=n.resolveInner(e,t),i=null;for(let s=r instanceof st?r:r.context.parent;s;s=s.parent)if(s.index<0){let o=s.parent;(i||(i=[r])).push(o.resolve(e,t)),s=o}else{let o=ps.get(s.tree);if(o&&o.overlay&&o.overlay[0].from<=e&&o.overlay[o.overlay.length-1].to>=e){let l=new st(o.tree,o.overlay[0].from+s.from,-1,s);(i||(i=[r])).push(Os(l,e,t,!1))}}return i?dg(i):r}class zo{get name(){return this.type.name}constructor(e,t=0){if(this.mode=t,this.buffer=null,this.stack=[],this.index=0,this.bufferNode=null,e instanceof st)this.yieldNode(e);else{this._tree=e.context.parent,this.buffer=e.context;for(let r=e._parent;r;r=r._parent)this.stack.unshift(r.index);this.bufferNode=e,this.yieldBuf(e.index)}}yieldNode(e){return e?(this._tree=e,this.type=e.type,this.from=e.from,this.to=e.to,!0):!1}yieldBuf(e,t){this.index=e;let{start:r,buffer:i}=this.buffer;return this.type=t||i.set.types[i.buffer[e]],this.from=r+i.buffer[e+1],this.to=r+i.buffer[e+2],!0}yield(e){return e?e instanceof st?(this.buffer=null,this.yieldNode(e)):(this.buffer=e.context,this.yieldBuf(e.index,e.type)):!1}toString(){return this.buffer?this.buffer.buffer.childString(this.index):this._tree.toString()}enterChild(e,t,r){if(!this.buffer)return this.yield(this._tree.nextChild(e<0?this._tree._tree.children.length-1:0,e,t,r,this.mode));let{buffer:i}=this.buffer,s=i.findChild(this.index+4,i.buffer[this.index+3],e,t-this.buffer.start,r);return s<0?!1:(this.stack.push(this.index),this.yieldBuf(s))}firstChild(){return this.enterChild(1,0,4)}lastChild(){return this.enterChild(-1,0,4)}childAfter(e){return this.enterChild(1,e,2)}childBefore(e){return this.enterChild(-1,e,-2)}enter(e,t,r=this.mode){return this.buffer?r&Te.ExcludeBuffers?!1:this.enterChild(1,e,t):this.yield(this._tree.enter(e,t,r))}parent(){if(!this.buffer)return this.yieldNode(this.mode&Te.IncludeAnonymous?this._tree._parent:this._tree.parent);if(this.stack.length)return this.yieldBuf(this.stack.pop());let e=this.mode&Te.IncludeAnonymous?this.buffer.parent:this.buffer.parent.nextSignificantParent();return this.buffer=null,this.yieldNode(e)}sibling(e){if(!this.buffer)return this._tree._parent?this.yield(this._tree.index<0?null:this._tree._parent.nextChild(this._tree.index+e,e,0,4,this.mode)):!1;let{buffer:t}=this.buffer,r=this.stack.length-1;if(e<0){let i=r<0?0:this.stack[r]+4;if(this.index!=i)return this.yieldBuf(t.findChild(i,this.index,-1,0,4))}else{let i=t.buffer[this.index+3];if(i<(r<0?t.buffer.length:t.buffer[this.stack[r]+3]))return this.yieldBuf(i)}return r<0?this.yield(this.buffer.parent.nextChild(this.buffer.index+e,e,0,4,this.mode)):!1}nextSibling(){return this.sibling(1)}prevSibling(){return this.sibling(-1)}atLastNode(e){let t,r,{buffer:i}=this;if(i){if(e>0){if(this.index<i.buffer.buffer.length)return!1}else for(let s=0;s<this.index;s++)if(i.buffer.buffer[s+3]<this.index)return!1;({index:t,parent:r}=i)}else({index:t,_parent:r}=this._tree);for(;r;{index:t,_parent:r}=r)if(t>-1)for(let s=t+e,o=e<0?-1:r._tree.children.length;s!=o;s+=e){let l=r._tree.children[s];if(this.mode&Te.IncludeAnonymous||l instanceof hr||!l.type.isAnonymous||Zh(l))return!1}return!0}move(e,t){if(t&&this.enterChild(e,0,4))return!0;for(;;){if(this.sibling(e))return!0;if(this.atLastNode(e)||!this.parent())return!1}}next(e=!0){return this.move(1,e)}prev(e=!0){return this.move(-1,e)}moveTo(e,t=0){for(;(this.from==this.to||(t<1?this.from>=e:this.from>e)||(t>-1?this.to<=e:this.to<e))&&this.parent(););for(;this.enterChild(1,e,t););return this}get node(){if(!this.buffer)return this._tree;let e=this.bufferNode,t=null,r=0;if(e&&e.context==this.buffer)e:for(let i=this.index,s=this.stack.length;s>=0;){for(let o=e;o;o=o._parent)if(o.index==i){if(i==this.index)return o;t=o,r=s+1;break e}i=this.stack[--s]}for(let i=r;i<this.stack.length;i++)t=new gn(this.buffer,t,this.stack[i]);return this.bufferNode=new gn(this.buffer,t,this.index)}get tree(){return this.buffer?null:this._tree._tree}iterate(e,t){for(let r=0;;){let i=!1;if(this.type.isAnonymous||e(this)!==!1){if(this.firstChild()){r++;continue}this.type.isAnonymous||(i=!0)}for(;;){if(i&&t&&t(this),i=this.type.isAnonymous,!r)return;if(this.nextSibling())break;this.parent(),r--,i=!0}}}matchContext(e){if(!this.buffer)return Rc(this.node.parent,e);let{buffer:t}=this.buffer,{types:r}=t.set;for(let i=e.length-1,s=this.stack.length-1;i>=0;s--){if(s<0)return Rc(this._tree,e,i);let o=r[t.buffer[this.stack[s]]];if(!o.isAnonymous){if(e[i]&&e[i]!=o.name)return!1;i--}}return!0}}function Zh(n){return n.children.some(e=>e instanceof hr||!e.type.isAnonymous||Zh(e))}function Aw(n){var e;let{buffer:t,nodeSet:r,maxBufferLength:i=hg,reused:s=[],minRepeatType:o=r.types.length}=n,l=Array.isArray(t)?new Ah(t,t.length):t,a=r.types,h=0,c=0;function f(k,R,L,F,ee,le){let{id:H,start:B,end:se,size:ae}=l,ue=c,ce=h;for(;ae<0;)if(l.next(),ae==-1){let De=s[H];L.push(De),F.push(B-k);return}else if(ae==-3){h=H;return}else if(ae==-4){c=H;return}else throw new RangeError(`Unrecognized record size: ${ae}`);let ne=a[H],ie,ve,Xe=B-k;if(se-B<=i&&(ve=m(l.pos-R,ee))){let De=new Uint16Array(ve.size-ve.skip),be=l.pos-ve.size,Ne=De.length;for(;l.pos>be;)Ne=y(ve.start,De,Ne);ie=new hr(De,se-ve.start,r),Xe=ve.start-k}else{let De=l.pos-ae;l.next();let be=[],Ne=[],pt=H>=o?H:-1,Nt=0,Ue=se;for(;l.pos>De;)pt>=0&&l.id==pt&&l.size>=0?(l.end<=Ue-i&&(p(be,Ne,B,Nt,l.end,Ue,pt,ue,ce),Nt=be.length,Ue=l.end),l.next()):le>2500?u(B,De,be,Ne):f(B,De,be,Ne,pt,le+1);if(pt>=0&&Nt>0&&Nt<be.length&&p(be,Ne,B,Nt,B,Ue,pt,ue,ce),be.reverse(),Ne.reverse(),pt>-1&&Nt>0){let $=d(ne,ce);ie=Xh(ne,be,Ne,0,be.length,0,se-B,$,$)}else ie=O(ne,be,Ne,se-B,ue-se,ce)}L.push(ie),F.push(Xe)}function u(k,R,L,F){let ee=[],le=0,H=-1;for(;l.pos>R;){let{id:B,start:se,end:ae,size:ue}=l;if(ue>4)l.next();else{if(H>-1&&se<H)break;H<0&&(H=ae-i),ee.push(B,se,ae),le++,l.next()}}if(le){let B=new Uint16Array(le*4),se=ee[ee.length-2];for(let ae=ee.length-3,ue=0;ae>=0;ae-=3)B[ue++]=ee[ae],B[ue++]=ee[ae+1]-se,B[ue++]=ee[ae+2]-se,B[ue++]=ue;L.push(new hr(B,ee[2]-se,r)),F.push(se-k)}}function d(k,R){return(L,F,ee)=>{let le=0,H=L.length-1,B,se;if(H>=0&&(B=L[H])instanceof Ae){if(!H&&B.type==k&&B.length==ee)return B;(se=B.prop(oe.lookAhead))&&(le=F[H]+B.length+se)}return O(k,L,F,ee,le,R)}}function p(k,R,L,F,ee,le,H,B,se){let ae=[],ue=[];for(;k.length>F;)ae.push(k.pop()),ue.push(R.pop()+L-ee);k.push(O(r.types[H],ae,ue,le-ee,B-le,se)),R.push(ee-L)}function O(k,R,L,F,ee,le,H){if(le){let B=[oe.contextHash,le];H=H?[B].concat(H):[B]}if(ee>25){let B=[oe.lookAhead,ee];H=H?[B].concat(H):[B]}return new Ae(k,R,L,F,H)}function m(k,R){let L=l.fork(),F=0,ee=0,le=0,H=L.end-i,B={size:0,start:0,skip:0};e:for(let se=L.pos-k;L.pos>se;){let ae=L.size;if(L.id==R&&ae>=0){B.size=F,B.start=ee,B.skip=le,le+=4,F+=4,L.next();continue}let ue=L.pos-ae;if(ae<0||ue<se||L.start<H)break;let ce=L.id>=o?4:0,ne=L.start;for(L.next();L.pos>ue;){if(L.size<0)if(L.size==-3)ce+=4;else break e;else L.id>=o&&(ce+=4);L.next()}ee=ne,F+=ae,le+=ce}return(R<0||F==k)&&(B.size=F,B.start=ee,B.skip=le),B.size>4?B:void 0}function y(k,R,L){let{id:F,start:ee,end:le,size:H}=l;if(l.next(),H>=0&&F<o){let B=L;if(H>4){let se=l.pos-(H-4);for(;l.pos>se;)L=y(k,R,L)}R[--L]=B,R[--L]=le-k,R[--L]=ee-k,R[--L]=F}else H==-3?h=F:H==-4&&(c=F);return L}let S=[],Q=[];for(;l.pos>0;)f(n.start||0,n.bufferStart||0,S,Q,-1,0);let w=(e=n.length)!==null&&e!==void 0?e:S.length?Q[0]+S[0].length:0;return new Ae(a[n.topID],S.reverse(),Q.reverse(),w)}const rd=new WeakMap;function bo(n,e){if(!n.isAnonymous||e instanceof hr||e.type!=n)return 1;let t=rd.get(e);if(t==null){t=1;for(let r of e.children){if(r.type!=n||!(r instanceof Ae)){t=1;break}t+=bo(n,r)}rd.set(e,t)}return t}function Xh(n,e,t,r,i,s,o,l,a){let h=0;for(let p=r;p<i;p++)h+=bo(n,e[p]);let c=Math.ceil(h*1.5/8),f=[],u=[];function d(p,O,m,y,S){for(let Q=m;Q<y;){let w=Q,k=O[Q],R=bo(n,p[Q]);for(Q++;Q<y;Q++){let L=bo(n,p[Q]);if(R+L>=c)break;R+=L}if(Q==w+1){if(R>c){let L=p[w];d(L.children,L.positions,0,L.children.length,O[w]+S);continue}f.push(p[w])}else{let L=O[Q-1]+p[Q-1].length-k;f.push(Xh(n,p,O,w,Q,k,L,null,a))}u.push(k+S-s)}}return d(e,t,r,i,0),(l||a)(f,u,o)}class pg{constructor(){this.map=new WeakMap}setBuffer(e,t,r){let i=this.map.get(e);i||this.map.set(e,i=new Map),i.set(t,r)}getBuffer(e,t){let r=this.map.get(e);return r&&r.get(t)}set(e,t){e instanceof gn?this.setBuffer(e.context.buffer,e.index,t):e instanceof st&&this.map.set(e.tree,t)}get(e){return e instanceof gn?this.getBuffer(e.context.buffer,e.index):e instanceof st?this.map.get(e.tree):void 0}cursorSet(e,t){e.buffer?this.setBuffer(e.buffer.buffer,e.index,t):this.map.set(e.tree,t)}cursorGet(e){return e.buffer?this.getBuffer(e.buffer.buffer,e.index):this.map.get(e.tree)}}class Zn{constructor(e,t,r,i,s=!1,o=!1){this.from=e,this.to=t,this.tree=r,this.offset=i,this.open=(s?1:0)|(o?2:0)}get openStart(){return(this.open&1)>0}get openEnd(){return(this.open&2)>0}static addTree(e,t=[],r=!1){let i=[new Zn(0,e.length,e,0,!1,r)];for(let s of t)s.to>e.length&&i.push(s);return i}static applyChanges(e,t,r=128){if(!t.length)return e;let i=[],s=1,o=e.length?e[0]:null;for(let l=0,a=0,h=0;;l++){let c=l<t.length?t[l]:null,f=c?c.fromA:1e9;if(f-a>=r)for(;o&&o.from<f;){let u=o;if(a>=u.from||f<=u.to||h){let d=Math.max(u.from,a)-h,p=Math.min(u.to,f)-h;u=d>=p?null:new Zn(d,p,u.tree,u.offset+h,l>0,!!c)}if(u&&i.push(u),o.to>f)break;o=s<e.length?e[s++]:null}if(!c)break;a=c.toA,h=c.toA-c.toB}return i}}class Og{startParse(e,t,r){return typeof e=="string"&&(e=new Zw(e)),r=r?r.length?r.map(i=>new Et(i.from,i.to)):[new Et(0,0)]:[new Et(0,e.length)],this.createParse(e,t||[],r)}parse(e,t,r){let i=this.startParse(e,t,r);for(;;){let s=i.advance();if(s)return s}}}class Zw{constructor(e){this.string=e}get length(){return this.string.length}chunk(e){return this.string.slice(e)}get lineChunks(){return!1}read(e,t){return this.string.slice(e,t)}}function $l(n){return(e,t,r,i)=>new Ew(e,n,t,r,i)}class id{constructor(e,t,r,i,s){this.parser=e,this.parse=t,this.overlay=r,this.target=i,this.from=s}}function sd(n){if(!n.length||n.some(e=>e.from>=e.to))throw new RangeError("Invalid inner parse ranges given: "+JSON.stringify(n))}class Xw{constructor(e,t,r,i,s,o,l){this.parser=e,this.predicate=t,this.mounts=r,this.index=i,this.start=s,this.target=o,this.prev=l,this.depth=0,this.ranges=[]}}const Mc=new oe({perNode:!0});class Ew{constructor(e,t,r,i,s){this.nest=t,this.input=r,this.fragments=i,this.ranges=s,this.inner=[],this.innerDone=0,this.baseTree=null,this.stoppedAt=null,this.baseParse=e}advance(){if(this.baseParse){let r=this.baseParse.advance();if(!r)return null;if(this.baseParse=null,this.baseTree=r,this.startInner(),this.stoppedAt!=null)for(let i of this.inner)i.parse.stopAt(this.stoppedAt)}if(this.innerDone==this.inner.length){let r=this.baseTree;return this.stoppedAt!=null&&(r=new Ae(r.type,r.children,r.positions,r.length,r.propValues.concat([[Mc,this.stoppedAt]]))),r}let e=this.inner[this.innerDone],t=e.parse.advance();if(t){this.innerDone++;let r=Object.assign(Object.create(null),e.target.props);r[oe.mounted.id]=new ps(t,e.overlay,e.parser),e.target.props=r}return null}get parsedPos(){if(this.baseParse)return 0;let e=this.input.length;for(let t=this.innerDone;t<this.inner.length;t++)this.inner[t].from<e&&(e=Math.min(e,this.inner[t].parse.parsedPos));return e}stopAt(e){if(this.stoppedAt=e,this.baseParse)this.baseParse.stopAt(e);else for(let t=this.innerDone;t<this.inner.length;t++)this.inner[t].parse.stopAt(e)}startInner(){let e=new Vw(this.fragments),t=null,r=null,i=new zo(new st(this.baseTree,this.ranges[0].from,0,null),Te.IncludeAnonymous|Te.IgnoreMounts);e:for(let s,o;;){let l=!0,a;if(this.stoppedAt!=null&&i.from>=this.stoppedAt)l=!1;else if(e.hasNode(i)){if(t){let h=t.mounts.find(c=>c.frag.from<=i.from&&c.frag.to>=i.to&&c.mount.overlay);if(h)for(let c of h.mount.overlay){let f=c.from+h.pos,u=c.to+h.pos;f>=i.from&&u<=i.to&&!t.ranges.some(d=>d.from<u&&d.to>f)&&t.ranges.push({from:f,to:u})}}l=!1}else if(r&&(o=Dw(r.ranges,i.from,i.to)))l=o!=2;else if(!i.type.isAnonymous&&(s=this.nest(i,this.input))&&(i.from<i.to||!s.overlay)){i.tree||qw(i);let h=e.findMounts(i.from,s.parser);if(typeof s.overlay=="function")t=new Xw(s.parser,s.overlay,h,this.inner.length,i.from,i.tree,t);else{let c=ad(this.ranges,s.overlay||(i.from<i.to?[new Et(i.from,i.to)]:[]));c.length&&sd(c),(c.length||!s.overlay)&&this.inner.push(new id(s.parser,c.length?s.parser.startParse(this.input,cd(h,c),c):s.parser.startParse(""),s.overlay?s.overlay.map(f=>new Et(f.from-i.from,f.to-i.from)):null,i.tree,c.length?c[0].from:i.from)),s.overlay?c.length&&(r={ranges:c,depth:0,prev:r}):l=!1}}else if(t&&(a=t.predicate(i))&&(a===!0&&(a=new Et(i.from,i.to)),a.from<a.to)){let h=t.ranges.length-1;h>=0&&t.ranges[h].to==a.from?t.ranges[h]={from:t.ranges[h].from,to:a.to}:t.ranges.push(a)}if(l&&i.firstChild())t&&t.depth++,r&&r.depth++;else for(;!i.nextSibling();){if(!i.parent())break e;if(t&&!--t.depth){let h=ad(this.ranges,t.ranges);h.length&&(sd(h),this.inner.splice(t.index,0,new id(t.parser,t.parser.startParse(this.input,cd(t.mounts,h),h),t.ranges.map(c=>new Et(c.from-t.start,c.to-t.start)),t.target,h[0].from))),t=t.prev}r&&!--r.depth&&(r=r.prev)}}}}function Dw(n,e,t){for(let r of n){if(r.from>=t)break;if(r.to>e)return r.from<=e&&r.to>=t?2:1}return 0}function od(n,e,t,r,i,s){if(e<t){let o=n.buffer[e+1];r.push(n.slice(e,t,o)),i.push(o-s)}}function qw(n){let{node:e}=n,t=[],r=e.context.buffer;do t.push(n.index),n.parent();while(!n.tree);let i=n.tree,s=i.children.indexOf(r),o=i.children[s],l=o.buffer,a=[s];function h(c,f,u,d,p,O){let m=t[O],y=[],S=[];od(o,c,m,y,S,d);let Q=l[m+1],w=l[m+2];a.push(y.length);let k=O?h(m+4,l[m+3],o.set.types[l[m]],Q,w-Q,O-1):e.toTree();return y.push(k),S.push(Q-d),od(o,l[m+3],f,y,S,d),new Ae(u,y,S,p)}i.children[s]=h(0,l.length,dt.none,0,o.length,t.length-1);for(let c of a){let f=n.tree.children[c],u=n.tree.positions[c];n.yield(new st(f,u+n.from,c,n._tree))}}class ld{constructor(e,t){this.offset=t,this.done=!1,this.cursor=e.cursor(Te.IncludeAnonymous|Te.IgnoreMounts)}moveTo(e){let{cursor:t}=this,r=e-this.offset;for(;!this.done&&t.from<r;)t.to>=e&&t.enter(r,1,Te.IgnoreOverlays|Te.ExcludeBuffers)||t.next(!1)||(this.done=!0)}hasNode(e){if(this.moveTo(e.from),!this.done&&this.cursor.from+this.offset==e.from&&this.cursor.tree)for(let t=this.cursor.tree;;){if(t==e.tree)return!0;if(t.children.length&&t.positions[0]==0&&t.children[0]instanceof Ae)t=t.children[0];else break}return!1}}let Vw=class{constructor(e){var t;if(this.fragments=e,this.curTo=0,this.fragI=0,e.length){let r=this.curFrag=e[0];this.curTo=(t=r.tree.prop(Mc))!==null&&t!==void 0?t:r.to,this.inner=new ld(r.tree,-r.offset)}else this.curFrag=this.inner=null}hasNode(e){for(;this.curFrag&&e.from>=this.curTo;)this.nextFrag();return this.curFrag&&this.curFrag.from<=e.from&&this.curTo>=e.to&&this.inner.hasNode(e)}nextFrag(){var e;if(this.fragI++,this.fragI==this.fragments.length)this.curFrag=this.inner=null;else{let t=this.curFrag=this.fragments[this.fragI];this.curTo=(e=t.tree.prop(Mc))!==null&&e!==void 0?e:t.to,this.inner=new ld(t.tree,-t.offset)}}findMounts(e,t){var r;let i=[];if(this.inner){this.inner.cursor.moveTo(e,1);for(let s=this.inner.cursor.node;s;s=s.parent){let o=(r=s.tree)===null||r===void 0?void 0:r.prop(oe.mounted);if(o&&o.parser==t)for(let l=this.fragI;l<this.fragments.length;l++){let a=this.fragments[l];if(a.from>=s.to)break;a.tree==this.curFrag.tree&&i.push({frag:a,pos:s.from-a.offset,mount:o})}}}return i}};function ad(n,e){let t=null,r=e;for(let i=1,s=0;i<n.length;i++){let o=n[i-1].to,l=n[i].from;for(;s<r.length;s++){let a=r[s];if(a.from>=l)break;a.to<=o||(t||(r=t=e.slice()),a.from<o?(t[s]=new Et(a.from,o),a.to>l&&t.splice(s+1,0,new Et(l,a.to))):a.to>l?t[s--]=new Et(l,a.to):t.splice(s--,1))}}return r}function zw(n,e,t,r){let i=0,s=0,o=!1,l=!1,a=-1e9,h=[];for(;;){let c=i==n.length?1e9:o?n[i].to:n[i].from,f=s==e.length?1e9:l?e[s].to:e[s].from;if(o!=l){let u=Math.max(a,t),d=Math.min(c,f,r);u<d&&h.push(new Et(u,d))}if(a=Math.min(c,f),a==1e9)break;c==a&&(o?(o=!1,i++):o=!0),f==a&&(l?(l=!1,s++):l=!0)}return h}function cd(n,e){let t=[];for(let{pos:r,mount:i,frag:s}of n){let o=r+(i.overlay?i.overlay[0].from:0),l=o+i.tree.length,a=Math.max(s.from,o),h=Math.min(s.to,l);if(i.overlay){let c=i.overlay.map(u=>new Et(u.from+r,u.to+r)),f=zw(e,c,a,h);for(let u=0,d=a;;u++){let p=u==f.length,O=p?h:f[u].from;if(O>d&&t.push(new Zn(d,O,i.tree,-o,s.from>=d||s.openStart,s.to<=O||s.openEnd)),p)break;d=f[u].to}}else t.push(new Zn(a,h,i.tree,-o,s.from>=o||s.openStart,s.to<=l||s.openEnd))}return t}let jw=0;class Xt{constructor(e,t,r,i){this.name=e,this.set=t,this.base=r,this.modified=i,this.id=jw++}toString(){let{name:e}=this;for(let t of this.modified)t.name&&(e=`${t.name}(${e})`);return e}static define(e,t){let r=typeof e=="string"?e:"?";if(e instanceof Xt&&(t=e),t!=null&&t.base)throw new Error("Can not derive from a modified tag");let i=new Xt(r,[],null,[]);if(i.set.push(i),t)for(let s of t.set)i.set.push(s);return i}static defineModifier(e){let t=new jo(e);return r=>r.modified.indexOf(t)>-1?r:jo.get(r.base||r,r.modified.concat(t).sort((i,s)=>i.id-s.id))}}let Yw=0;class jo{constructor(e){this.name=e,this.instances=[],this.id=Yw++}static get(e,t){if(!t.length)return e;let r=t[0].instances.find(l=>l.base==e&&Ww(t,l.modified));if(r)return r;let i=[],s=new Xt(e.name,i,e,t);for(let l of t)l.instances.push(s);let o=Bw(t);for(let l of e.set)if(!l.modified.length)for(let a of o)i.push(jo.get(l,a));return s}}function Ww(n,e){return n.length==e.length&&n.every((t,r)=>t==e[r])}function Bw(n){let e=[[]];for(let t=0;t<n.length;t++)for(let r=0,i=e.length;r<i;r++)e.push(e[r].concat(n[t]));return e.sort((t,r)=>r.length-t.length)}function Cs(n){let e=Object.create(null);for(let t in n){let r=n[t];Array.isArray(r)||(r=[r]);for(let i of t.split(" "))if(i){let s=[],o=2,l=i;for(let f=0;;){if(l=="..."&&f>0&&f+3==i.length){o=1;break}let u=/^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(l);if(!u)throw new RangeError("Invalid path: "+i);if(s.push(u[0]=="*"?"":u[0][0]=='"'?JSON.parse(u[0]):u[0]),f+=u[0].length,f==i.length)break;let d=i[f++];if(f==i.length&&d=="!"){o=0;break}if(d!="/")throw new RangeError("Invalid path: "+i);l=i.slice(f)}let a=s.length-1,h=s[a];if(!h)throw new RangeError("Invalid path: "+i);let c=new Yo(r,o,a>0?s.slice(0,a):null);e[h]=c.sort(e[h])}}return mg.add(e)}const mg=new oe;class Yo{constructor(e,t,r,i){this.tags=e,this.mode=t,this.context=r,this.next=i}get opaque(){return this.mode==0}get inherit(){return this.mode==1}sort(e){return!e||e.depth<this.depth?(this.next=e,this):(e.next=this.sort(e.next),e)}get depth(){return this.context?this.context.length:0}}Yo.empty=new Yo([],2,null);function gg(n,e){let t=Object.create(null);for(let s of n)if(!Array.isArray(s.tag))t[s.tag.id]=s.class;else for(let o of s.tag)t[o.id]=s.class;let{scope:r,all:i=null}=e||{};return{style:s=>{let o=i;for(let l of s)for(let a of l.set){let h=t[a.id];if(h){o=o?o+" "+h:h;break}}return o},scope:r}}function Iw(n,e){let t=null;for(let r of n){let i=r.style(e);i&&(t=t?t+" "+i:i)}return t}function Nw(n,e,t,r=0,i=n.length){let s=new Uw(r,Array.isArray(e)?e:[e],t);s.highlightRange(n.cursor(),r,i,"",s.highlighters),s.flush(i)}class Uw{constructor(e,t,r){this.at=e,this.highlighters=t,this.span=r,this.class=""}startSpan(e,t){t!=this.class&&(this.flush(e),e>this.at&&(this.at=e),this.class=t)}flush(e){e>this.at&&this.class&&this.span(this.at,e,this.class)}highlightRange(e,t,r,i,s){let{type:o,from:l,to:a}=e;if(l>=r||a<=t)return;o.isTop&&(s=this.highlighters.filter(d=>!d.scope||d.scope(o)));let h=i,c=Gw(e)||Yo.empty,f=Iw(s,c.tags);if(f&&(h&&(h+=" "),h+=f,c.mode==1&&(i+=(i?" ":"")+f)),this.startSpan(Math.max(t,l),h),c.opaque)return;let u=e.tree&&e.tree.prop(oe.mounted);if(u&&u.overlay){let d=e.node.enter(u.overlay[0].from+l,1),p=this.highlighters.filter(m=>!m.scope||m.scope(u.tree.type)),O=e.firstChild();for(let m=0,y=l;;m++){let S=m<u.overlay.length?u.overlay[m]:null,Q=S?S.from+l:a,w=Math.max(t,y),k=Math.min(r,Q);if(w<k&&O)for(;e.from<k&&(this.highlightRange(e,w,k,i,s),this.startSpan(Math.min(k,e.to),h),!(e.to>=Q||!e.nextSibling())););if(!S||Q>r)break;y=S.to+l,y>t&&(this.highlightRange(d.cursor(),Math.max(t,S.from+l),Math.min(r,y),"",p),this.startSpan(Math.min(r,y),h))}O&&e.parent()}else if(e.firstChild()){u&&(i="");do if(!(e.to<=t)){if(e.from>=r)break;this.highlightRange(e,t,r,i,s),this.startSpan(Math.min(r,e.to),h)}while(e.nextSibling());e.parent()}}}function Gw(n){let e=n.type.prop(mg);for(;e&&e.context&&!n.matchContext(e.context);)e=e.next;return e||null}const X=Xt.define,Js=X(),Fn=X(),hd=X(Fn),fd=X(Fn),Hn=X(),eo=X(Hn),pa=X(Hn),cn=X(),mr=X(cn),ln=X(),an=X(),Ac=X(),ki=X(Ac),to=X(),b={comment:Js,lineComment:X(Js),blockComment:X(Js),docComment:X(Js),name:Fn,variableName:X(Fn),typeName:hd,tagName:X(hd),propertyName:fd,attributeName:X(fd),className:X(Fn),labelName:X(Fn),namespace:X(Fn),macroName:X(Fn),literal:Hn,string:eo,docString:X(eo),character:X(eo),attributeValue:X(eo),number:pa,integer:X(pa),float:X(pa),bool:X(Hn),regexp:X(Hn),escape:X(Hn),color:X(Hn),url:X(Hn),keyword:ln,self:X(ln),null:X(ln),atom:X(ln),unit:X(ln),modifier:X(ln),operatorKeyword:X(ln),controlKeyword:X(ln),definitionKeyword:X(ln),moduleKeyword:X(ln),operator:an,derefOperator:X(an),arithmeticOperator:X(an),logicOperator:X(an),bitwiseOperator:X(an),compareOperator:X(an),updateOperator:X(an),definitionOperator:X(an),typeOperator:X(an),controlOperator:X(an),punctuation:Ac,separator:X(Ac),bracket:ki,angleBracket:X(ki),squareBracket:X(ki),paren:X(ki),brace:X(ki),content:cn,heading:mr,heading1:X(mr),heading2:X(mr),heading3:X(mr),heading4:X(mr),heading5:X(mr),heading6:X(mr),contentSeparator:X(cn),list:X(cn),quote:X(cn),emphasis:X(cn),strong:X(cn),link:X(cn),monospace:X(cn),strikethrough:X(cn),inserted:X(),deleted:X(),changed:X(),invalid:X(),meta:to,documentMeta:X(to),annotation:X(to),processingInstruction:X(to),definition:Xt.defineModifier("definition"),constant:Xt.defineModifier("constant"),function:Xt.defineModifier("function"),standard:Xt.defineModifier("standard"),local:Xt.defineModifier("local"),special:Xt.defineModifier("special")};for(let n in b){let e=b[n];e instanceof Xt&&(e.name=n)}gg([{tag:b.link,class:"tok-link"},{tag:b.heading,class:"tok-heading"},{tag:b.emphasis,class:"tok-emphasis"},{tag:b.strong,class:"tok-strong"},{tag:b.keyword,class:"tok-keyword"},{tag:b.atom,class:"tok-atom"},{tag:b.bool,class:"tok-bool"},{tag:b.url,class:"tok-url"},{tag:b.labelName,class:"tok-labelName"},{tag:b.inserted,class:"tok-inserted"},{tag:b.deleted,class:"tok-deleted"},{tag:b.literal,class:"tok-literal"},{tag:b.string,class:"tok-string"},{tag:b.number,class:"tok-number"},{tag:[b.regexp,b.escape,b.special(b.string)],class:"tok-string2"},{tag:b.variableName,class:"tok-variableName"},{tag:b.local(b.variableName),class:"tok-variableName tok-local"},{tag:b.definition(b.variableName),class:"tok-variableName tok-definition"},{tag:b.special(b.variableName),class:"tok-variableName2"},{tag:b.definition(b.propertyName),class:"tok-propertyName tok-definition"},{tag:b.typeName,class:"tok-typeName"},{tag:b.namespace,class:"tok-namespace"},{tag:b.className,class:"tok-className"},{tag:b.macroName,class:"tok-macroName"},{tag:b.propertyName,class:"tok-propertyName"},{tag:b.operator,class:"tok-operator"},{tag:b.comment,class:"tok-comment"},{tag:b.meta,class:"tok-meta"},{tag:b.invalid,class:"tok-invalid"},{tag:b.punctuation,class:"tok-punctuation"}]);var Oa;const zr=new oe;function yg(n){return z.define({combine:n?e=>e.concat(n):void 0})}const Eh=new oe;class Ut{constructor(e,t,r=[],i=""){this.data=e,this.name=i,pe.prototype.hasOwnProperty("tree")||Object.defineProperty(pe.prototype,"tree",{get(){return Ze(this)}}),this.parser=t,this.extension=[fr.of(this),pe.languageData.of((s,o,l)=>{let a=ud(s,o,l),h=a.type.prop(zr);if(!h)return[];let c=s.facet(h),f=a.type.prop(Eh);if(f){let u=a.resolve(o-a.from,l);for(let d of f)if(d.test(u,s)){let p=s.facet(d.facet);return d.type=="replace"?p:p.concat(c)}}return c})].concat(r)}isActiveAt(e,t,r=-1){return ud(e,t,r).type.prop(zr)==this.data}findRegions(e){let t=e.facet(fr);if((t==null?void 0:t.data)==this.data)return[{from:0,to:e.doc.length}];if(!t||!t.allowsNesting)return[];let r=[],i=(s,o)=>{if(s.prop(zr)==this.data){r.push({from:o,to:o+s.length});return}let l=s.prop(oe.mounted);if(l){if(l.tree.prop(zr)==this.data){if(l.overlay)for(let a of l.overlay)r.push({from:a.from+o,to:a.to+o});else r.push({from:o,to:o+s.length});return}else if(l.overlay){let a=r.length;if(i(l.tree,l.overlay[0].from+o),r.length>a)return}}for(let a=0;a<s.children.length;a++){let h=s.children[a];h instanceof Ae&&i(h,s.positions[a]+o)}};return i(Ze(e),0),r}get allowsNesting(){return!0}}Ut.setState=te.define();function ud(n,e,t){let r=n.facet(fr),i=Ze(n).topNode;if(!r||r.allowsNesting)for(let s=i;s;s=s.enter(e,t,Te.ExcludeBuffers))s.type.isTop&&(i=s);return i}class Cr extends Ut{constructor(e,t,r){super(e,t,[],r),this.parser=t}static define(e){let t=yg(e.languageData);return new Cr(t,e.parser.configure({props:[zr.add(r=>r.isTop?t:void 0)]}),e.name)}configure(e,t){return new Cr(this.data,this.parser.configure(e),t||this.name)}get allowsNesting(){return this.parser.hasWrappers()}}function Ze(n){let e=n.field(Ut.state,!1);return e?e.tree:Ae.empty}class Fw{constructor(e){this.doc=e,this.cursorPos=0,this.string="",this.cursor=e.iter()}get length(){return this.doc.length}syncTo(e){return this.string=this.cursor.next(e-this.cursorPos).value,this.cursorPos=e+this.string.length,this.cursorPos-this.string.length}chunk(e){return this.syncTo(e),this.string}get lineChunks(){return!0}read(e,t){let r=this.cursorPos-this.string.length;return e<r||t>=this.cursorPos?this.doc.sliceString(e,t):this.string.slice(e-r,t-r)}}let Pi=null;class Wo{constructor(e,t,r=[],i,s,o,l,a){this.parser=e,this.state=t,this.fragments=r,this.tree=i,this.treeLen=s,this.viewport=o,this.skipped=l,this.scheduleOn=a,this.parse=null,this.tempSkipped=[]}static create(e,t,r){return new Wo(e,t,[],Ae.empty,0,r,[],null)}startParse(){return this.parser.startParse(new Fw(this.state.doc),this.fragments)}work(e,t){return t!=null&&t>=this.state.doc.length&&(t=void 0),this.tree!=Ae.empty&&this.isDone(t??this.state.doc.length)?(this.takeTree(),!0):this.withContext(()=>{var r;if(typeof e=="number"){let i=Date.now()+e;e=()=>Date.now()>i}for(this.parse||(this.parse=this.startParse()),t!=null&&(this.parse.stoppedAt==null||this.parse.stoppedAt>t)&&t<this.state.doc.length&&this.parse.stopAt(t);;){let i=this.parse.advance();if(i)if(this.fragments=this.withoutTempSkipped(Zn.addTree(i,this.fragments,this.parse.stoppedAt!=null)),this.treeLen=(r=this.parse.stoppedAt)!==null&&r!==void 0?r:this.state.doc.length,this.tree=i,this.parse=null,this.treeLen<(t??this.state.doc.length))this.parse=this.startParse();else return!0;if(e())return!1}})}takeTree(){let e,t;this.parse&&(e=this.parse.parsedPos)>=this.treeLen&&((this.parse.stoppedAt==null||this.parse.stoppedAt>e)&&this.parse.stopAt(e),this.withContext(()=>{for(;!(t=this.parse.advance()););}),this.treeLen=e,this.tree=t,this.fragments=this.withoutTempSkipped(Zn.addTree(this.tree,this.fragments,!0)),this.parse=null)}withContext(e){let t=Pi;Pi=this;try{return e()}finally{Pi=t}}withoutTempSkipped(e){for(let t;t=this.tempSkipped.pop();)e=dd(e,t.from,t.to);return e}changes(e,t){let{fragments:r,tree:i,treeLen:s,viewport:o,skipped:l}=this;if(this.takeTree(),!e.empty){let a=[];if(e.iterChangedRanges((h,c,f,u)=>a.push({fromA:h,toA:c,fromB:f,toB:u})),r=Zn.applyChanges(r,a),i=Ae.empty,s=0,o={from:e.mapPos(o.from,-1),to:e.mapPos(o.to,1)},this.skipped.length){l=[];for(let h of this.skipped){let c=e.mapPos(h.from,1),f=e.mapPos(h.to,-1);c<f&&l.push({from:c,to:f})}}}return new Wo(this.parser,t,r,i,s,o,l,this.scheduleOn)}updateViewport(e){if(this.viewport.from==e.from&&this.viewport.to==e.to)return!1;this.viewport=e;let t=this.skipped.length;for(let r=0;r<this.skipped.length;r++){let{from:i,to:s}=this.skipped[r];i<e.to&&s>e.from&&(this.fragments=dd(this.fragments,i,s),this.skipped.splice(r--,1))}return this.skipped.length>=t?!1:(this.reset(),!0)}reset(){this.parse&&(this.takeTree(),this.parse=null)}skipUntilInView(e,t){this.skipped.push({from:e,to:t})}static getSkippingParser(e){return new class extends Og{createParse(t,r,i){let s=i[0].from,o=i[i.length-1].to;return{parsedPos:s,advance(){let a=Pi;if(a){for(let h of i)a.tempSkipped.push(h);e&&(a.scheduleOn=a.scheduleOn?Promise.all([a.scheduleOn,e]):e)}return this.parsedPos=o,new Ae(dt.none,[],[],o-s)},stoppedAt:null,stopAt(){}}}}}isDone(e){e=Math.min(e,this.state.doc.length);let t=this.fragments;return this.treeLen>=e&&t.length&&t[0].from==0&&t[0].to>=e}static get(){return Pi}}function dd(n,e,t){return Zn.applyChanges(n,[{fromA:e,toA:t,fromB:e,toB:t}])}class ci{constructor(e){this.context=e,this.tree=e.tree}apply(e){if(!e.docChanged&&this.tree==this.context.tree)return this;let t=this.context.changes(e.changes,e.state),r=this.context.treeLen==e.startState.doc.length?void 0:Math.max(e.changes.mapPos(this.context.treeLen),t.viewport.to);return t.work(20,r)||t.takeTree(),new ci(t)}static init(e){let t=Math.min(3e3,e.doc.length),r=Wo.create(e.facet(fr).parser,e,{from:0,to:t});return r.work(20,t)||r.takeTree(),new ci(r)}}Ut.state=Ie.define({create:ci.init,update(n,e){for(let t of e.effects)if(t.is(Ut.setState))return t.value;return e.startState.facet(fr)!=e.state.facet(fr)?ci.init(e.state):n.apply(e)}});let vg=n=>{let e=setTimeout(()=>n(),500);return()=>clearTimeout(e)};typeof requestIdleCallback<"u"&&(vg=n=>{let e=-1,t=setTimeout(()=>{e=requestIdleCallback(n,{timeout:400})},100);return()=>e<0?clearTimeout(t):cancelIdleCallback(e)});const ma=typeof navigator<"u"&&(!((Oa=navigator.scheduling)===null||Oa===void 0)&&Oa.isInputPending)?()=>navigator.scheduling.isInputPending():null,Hw=Ye.fromClass(class{constructor(e){this.view=e,this.working=null,this.workScheduled=0,this.chunkEnd=-1,this.chunkBudget=-1,this.work=this.work.bind(this),this.scheduleWork()}update(e){let t=this.view.state.field(Ut.state).context;(t.updateViewport(e.view.viewport)||this.view.viewport.to>t.treeLen)&&this.scheduleWork(),(e.docChanged||e.selectionSet)&&(this.view.hasFocus&&(this.chunkBudget+=50),this.scheduleWork()),this.checkAsyncSchedule(t)}scheduleWork(){if(this.working)return;let{state:e}=this.view,t=e.field(Ut.state);(t.tree!=t.context.tree||!t.context.isDone(e.doc.length))&&(this.working=vg(this.work))}work(e){this.working=null;let t=Date.now();if(this.chunkEnd<t&&(this.chunkEnd<0||this.view.hasFocus)&&(this.chunkEnd=t+3e4,this.chunkBudget=3e3),this.chunkBudget<=0)return;let{state:r,viewport:{to:i}}=this.view,s=r.field(Ut.state);if(s.tree==s.context.tree&&s.context.isDone(i+1e5))return;let o=Date.now()+Math.min(this.chunkBudget,100,e&&!ma?Math.max(25,e.timeRemaining()-5):1e9),l=s.context.treeLen<i&&r.doc.length>i+1e3,a=s.context.work(()=>ma&&ma()||Date.now()>o,i+(l?0:1e5));this.chunkBudget-=Date.now()-t,(a||this.chunkBudget<=0)&&(s.context.takeTree(),this.view.dispatch({effects:Ut.setState.of(new ci(s.context))})),this.chunkBudget>0&&!(a&&!l)&&this.scheduleWork(),this.checkAsyncSchedule(s.context)}checkAsyncSchedule(e){e.scheduleOn&&(this.workScheduled++,e.scheduleOn.then(()=>this.scheduleWork()).catch(t=>xt(this.view.state,t)).then(()=>this.workScheduled--),e.scheduleOn=null)}destroy(){this.working&&this.working()}isWorking(){return!!(this.working||this.workScheduled>0)}},{eventHandlers:{focus(){this.scheduleWork()}}}),fr=z.define({combine(n){return n.length?n[0]:null},enables:n=>[Ut.state,Hw,V.contentAttributes.compute([n],e=>{let t=e.facet(n);return t&&t.name?{"data-language":t.name}:{}})]});class Tl{constructor(e,t=[]){this.language=e,this.support=t,this.extension=[e,t]}}const Kw=z.define(),Cl=z.define({combine:n=>{if(!n.length)return"  ";let e=n[0];if(!e||/\S/.test(e)||Array.from(e).some(t=>t!=e[0]))throw new Error("Invalid indent unit: "+JSON.stringify(n[0]));return e}});function Bo(n){let e=n.facet(Cl);return e.charCodeAt(0)==9?n.tabSize*e.length:e.length}function ms(n,e){let t="",r=n.tabSize,i=n.facet(Cl)[0];if(i=="	"){for(;e>=r;)t+="	",e-=r;i=" "}for(let s=0;s<e;s++)t+=i;return t}function Dh(n,e){n instanceof pe&&(n=new _l(n));for(let r of n.state.facet(Kw)){let i=r(n,e);if(i!==void 0)return i}let t=Ze(n.state);return t.length>=e?Jw(n,t,e):null}class _l{constructor(e,t={}){this.state=e,this.options=t,this.unit=Bo(e)}lineAt(e,t=1){let r=this.state.doc.lineAt(e),{simulateBreak:i,simulateDoubleBreak:s}=this.options;return i!=null&&i>=r.from&&i<=r.to?s&&i==e?{text:"",from:e}:(t<0?i<e:i<=e)?{text:r.text.slice(i-r.from),from:i}:{text:r.text.slice(0,i-r.from),from:r.from}:r}textAfterPos(e,t=1){if(this.options.simulateDoubleBreak&&e==this.options.simulateBreak)return"";let{text:r,from:i}=this.lineAt(e,t);return r.slice(e-i,Math.min(r.length,e+100-i))}column(e,t=1){let{text:r,from:i}=this.lineAt(e,t),s=this.countColumn(r,e-i),o=this.options.overrideIndentation?this.options.overrideIndentation(i):-1;return o>-1&&(s+=o-this.countColumn(r,r.search(/\S|$/))),s}countColumn(e,t=e.length){return pi(e,this.state.tabSize,t)}lineIndent(e,t=1){let{text:r,from:i}=this.lineAt(e,t),s=this.options.overrideIndentation;if(s){let o=s(i);if(o>-1)return o}return this.countColumn(r,r.search(/\S|$/))}get simulatedBreak(){return this.options.simulateBreak||null}}const Ll=new oe;function Jw(n,e,t){let r=e.resolveStack(t),i=e.resolveInner(t,-1).resolve(t,0).enterUnfinishedNodesBefore(t);if(i!=r.node){let s=[];for(let o=i;o&&!(o.from<r.node.from||o.to>r.node.to||o.from==r.node.from&&o.type==r.node.type);o=o.parent)s.push(o);for(let o=s.length-1;o>=0;o--)r={node:s[o],next:r}}return bg(r,n,t)}function bg(n,e,t){for(let r=n;r;r=r.next){let i=tk(r.node);if(i)return i(qh.create(e,t,r))}return 0}function ek(n){return n.pos==n.options.simulateBreak&&n.options.simulateDoubleBreak}function tk(n){let e=n.type.prop(Ll);if(e)return e;let t=n.firstChild,r;if(t&&(r=t.type.prop(oe.closedBy))){let i=n.lastChild,s=i&&r.indexOf(i.name)>-1;return o=>Sg(o,!0,1,void 0,s&&!ek(o)?i.from:void 0)}return n.parent==null?nk:null}function nk(){return 0}class qh extends _l{constructor(e,t,r){super(e.state,e.options),this.base=e,this.pos=t,this.context=r}get node(){return this.context.node}static create(e,t,r){return new qh(e,t,r)}get textAfter(){return this.textAfterPos(this.pos)}get baseIndent(){return this.baseIndentFor(this.node)}baseIndentFor(e){let t=this.state.doc.lineAt(e.from);for(;;){let r=e.resolve(t.from);for(;r.parent&&r.parent.from==r.from;)r=r.parent;if(rk(r,e))break;t=this.state.doc.lineAt(r.from)}return this.lineIndent(t.from)}continue(){return bg(this.context.next,this.base,this.pos)}}function rk(n,e){for(let t=e;t;t=t.parent)if(n==t)return!0;return!1}function ik(n){let e=n.node,t=e.childAfter(e.from),r=e.lastChild;if(!t)return null;let i=n.options.simulateBreak,s=n.state.doc.lineAt(t.from),o=i==null||i<=s.from?s.to:Math.min(s.to,i);for(let l=t.to;;){let a=e.childAfter(l);if(!a||a==r)return null;if(!a.type.isSkipped){if(a.from>=o)return null;let h=/^ */.exec(s.text.slice(t.to-s.from))[0].length;return{from:t.from,to:t.to+h}}l=a.to}}function sk({closing:n,align:e=!0,units:t=1}){return r=>Sg(r,e,t,n)}function Sg(n,e,t,r,i){let s=n.textAfter,o=s.match(/^\s*/)[0].length,l=r&&s.slice(o,o+r.length)==r||i==n.pos+o,a=e?ik(n):null;return a?l?n.column(a.from):n.column(a.to):n.baseIndent+(l?0:n.unit*t)}const ok=n=>n.baseIndent;function So({except:n,units:e=1}={}){return t=>{let r=n&&n.test(t.textAfter);return t.baseIndent+(r?0:e*t.unit)}}const lk=200;function ak(){return pe.transactionFilter.of(n=>{if(!n.docChanged||!n.isUserEvent("input.type")&&!n.isUserEvent("input.complete"))return n;let e=n.startState.languageDataAt("indentOnInput",n.startState.selection.main.head);if(!e.length)return n;let t=n.newDoc,{head:r}=n.newSelection.main,i=t.lineAt(r);if(r>i.from+lk)return n;let s=t.sliceString(i.from,r);if(!e.some(h=>h.test(s)))return n;let{state:o}=n,l=-1,a=[];for(let{head:h}of o.selection.ranges){let c=o.doc.lineAt(h);if(c.from==l)continue;l=c.from;let f=Dh(o,c.from);if(f==null)continue;let u=/^\s*/.exec(c.text)[0],d=ms(o,f);u!=d&&a.push({from:c.from,to:c.from+u.length,insert:d})}return a.length?[n,{changes:a,sequential:!0}]:n})}const ck=z.define(),Rl=new oe;function xg(n){let e=n.firstChild,t=n.lastChild;return e&&e.to<t.from?{from:e.to,to:t.type.isError?n.to:t.from}:null}function hk(n,e,t){let r=Ze(n);if(r.length<t)return null;let i=r.resolveStack(t,1),s=null;for(let o=i;o;o=o.next){let l=o.node;if(l.to<=t||l.from>t)continue;if(s&&l.from<e)break;let a=l.type.prop(Rl);if(a&&(l.to<r.length-50||r.length==n.doc.length||!fk(l))){let h=a(l,n);h&&h.from<=t&&h.from>=e&&h.to>t&&(s=h)}}return s}function fk(n){let e=n.lastChild;return e&&e.to==n.to&&e.type.isError}function Io(n,e,t){for(let r of n.facet(ck)){let i=r(n,e,t);if(i)return i}return hk(n,e,t)}function Qg(n,e){let t=e.mapPos(n.from,1),r=e.mapPos(n.to,-1);return t>=r?void 0:{from:t,to:r}}const Ml=te.define({map:Qg}),_s=te.define({map:Qg});function wg(n){let e=[];for(let{head:t}of n.state.selection.ranges)e.some(r=>r.from<=t&&r.to>=t)||e.push(n.lineBlockAt(t));return e}const _r=Ie.define({create(){return U.none},update(n,e){n=n.map(e.changes);for(let t of e.effects)if(t.is(Ml)&&!uk(n,t.value.from,t.value.to)){let{preparePlaceholder:r}=e.state.facet($g),i=r?U.replace({widget:new vk(r(e.state,t.value))}):pd;n=n.update({add:[i.range(t.value.from,t.value.to)]})}else t.is(_s)&&(n=n.update({filter:(r,i)=>t.value.from!=r||t.value.to!=i,filterFrom:t.value.from,filterTo:t.value.to}));if(e.selection){let t=!1,{head:r}=e.selection.main;n.between(r,r,(i,s)=>{i<r&&s>r&&(t=!0)}),t&&(n=n.update({filterFrom:r,filterTo:r,filter:(i,s)=>s<=r||i>=r}))}return n},provide:n=>V.decorations.from(n),toJSON(n,e){let t=[];return n.between(0,e.doc.length,(r,i)=>{t.push(r,i)}),t},fromJSON(n){if(!Array.isArray(n)||n.length%2)throw new RangeError("Invalid JSON for fold state");let e=[];for(let t=0;t<n.length;){let r=n[t++],i=n[t++];if(typeof r!="number"||typeof i!="number")throw new RangeError("Invalid JSON for fold state");e.push(pd.range(r,i))}return U.set(e,!0)}});function No(n,e,t){var r;let i=null;return(r=n.field(_r,!1))===null||r===void 0||r.between(e,t,(s,o)=>{(!i||i.from>s)&&(i={from:s,to:o})}),i}function uk(n,e,t){let r=!1;return n.between(e,e,(i,s)=>{i==e&&s==t&&(r=!0)}),r}function kg(n,e){return n.field(_r,!1)?e:e.concat(te.appendConfig.of(Tg()))}const dk=n=>{for(let e of wg(n)){let t=Io(n.state,e.from,e.to);if(t)return n.dispatch({effects:kg(n.state,[Ml.of(t),Pg(n,t)])}),!0}return!1},pk=n=>{if(!n.state.field(_r,!1))return!1;let e=[];for(let t of wg(n)){let r=No(n.state,t.from,t.to);r&&e.push(_s.of(r),Pg(n,r,!1))}return e.length&&n.dispatch({effects:e}),e.length>0};function Pg(n,e,t=!0){let r=n.state.doc.lineAt(e.from).number,i=n.state.doc.lineAt(e.to).number;return V.announce.of(`${n.state.phrase(t?"Folded lines":"Unfolded lines")} ${r} ${n.state.phrase("to")} ${i}.`)}const Ok=n=>{let{state:e}=n,t=[];for(let r=0;r<e.doc.length;){let i=n.lineBlockAt(r),s=Io(e,i.from,i.to);s&&t.push(Ml.of(s)),r=(s?n.lineBlockAt(s.to):i).to+1}return t.length&&n.dispatch({effects:kg(n.state,t)}),!!t.length},mk=n=>{let e=n.state.field(_r,!1);if(!e||!e.size)return!1;let t=[];return e.between(0,n.state.doc.length,(r,i)=>{t.push(_s.of({from:r,to:i}))}),n.dispatch({effects:t}),!0},gk=[{key:"Ctrl-Shift-[",mac:"Cmd-Alt-[",run:dk},{key:"Ctrl-Shift-]",mac:"Cmd-Alt-]",run:pk},{key:"Ctrl-Alt-[",run:Ok},{key:"Ctrl-Alt-]",run:mk}],yk={placeholderDOM:null,preparePlaceholder:null,placeholderText:"…"},$g=z.define({combine(n){return wn(n,yk)}});function Tg(n){return[_r,xk]}function Cg(n,e){let{state:t}=n,r=t.facet($g),i=o=>{let l=n.lineBlockAt(n.posAtDOM(o.target)),a=No(n.state,l.from,l.to);a&&n.dispatch({effects:_s.of(a)}),o.preventDefault()};if(r.placeholderDOM)return r.placeholderDOM(n,i,e);let s=document.createElement("span");return s.textContent=r.placeholderText,s.setAttribute("aria-label",t.phrase("folded code")),s.title=t.phrase("unfold"),s.className="cm-foldPlaceholder",s.onclick=i,s}const pd=U.replace({widget:new class extends Bn{toDOM(n){return Cg(n,null)}}});class vk extends Bn{constructor(e){super(),this.value=e}eq(e){return this.value==e.value}toDOM(e){return Cg(e,this.value)}}const bk={openText:"⌄",closedText:"›",markerDOM:null,domEventHandlers:{},foldingChanged:()=>!1};class ga extends zn{constructor(e,t){super(),this.config=e,this.open=t}eq(e){return this.config==e.config&&this.open==e.open}toDOM(e){if(this.config.markerDOM)return this.config.markerDOM(this.open);let t=document.createElement("span");return t.textContent=this.open?this.config.openText:this.config.closedText,t.title=e.state.phrase(this.open?"Fold line":"Unfold line"),t}}function Sk(n={}){let e={...bk,...n},t=new ga(e,!0),r=new ga(e,!1),i=Ye.fromClass(class{constructor(o){this.from=o.viewport.from,this.markers=this.buildMarkers(o)}update(o){(o.docChanged||o.viewportChanged||o.startState.facet(fr)!=o.state.facet(fr)||o.startState.field(_r,!1)!=o.state.field(_r,!1)||Ze(o.startState)!=Ze(o.state)||e.foldingChanged(o))&&(this.markers=this.buildMarkers(o.view))}buildMarkers(o){let l=new qn;for(let a of o.viewportLineBlocks){let h=No(o.state,a.from,a.to)?r:Io(o.state,a.from,a.to)?t:null;h&&l.add(a.from,a.from,h)}return l.finish()}}),{domEventHandlers:s}=e;return[i,yw({class:"cm-foldGutter",markers(o){var l;return((l=o.plugin(i))===null||l===void 0?void 0:l.markers)||de.empty},initialSpacer(){return new ga(e,!1)},domEventHandlers:{...s,click:(o,l,a)=>{if(s.click&&s.click(o,l,a))return!0;let h=No(o.state,l.from,l.to);if(h)return o.dispatch({effects:_s.of(h)}),!0;let c=Io(o.state,l.from,l.to);return c?(o.dispatch({effects:Ml.of(c)}),!0):!1}}}),Tg()]}const xk=V.baseTheme({".cm-foldPlaceholder":{backgroundColor:"#eee",border:"1px solid #ddd",color:"#888",borderRadius:".2em",margin:"0 1px",padding:"0 1px",cursor:"pointer"},".cm-foldGutter span":{padding:"0 1px",cursor:"pointer"}});class Al{constructor(e,t){this.specs=e;let r;function i(l){let a=lr.newName();return(r||(r=Object.create(null)))["."+a]=l,a}const s=typeof t.all=="string"?t.all:t.all?i(t.all):void 0,o=t.scope;this.scope=o instanceof Ut?l=>l.prop(zr)==o.data:o?l=>l==o:void 0,this.style=gg(e.map(l=>({tag:l.tag,class:l.class||i(Object.assign({},l,{tag:null}))})),{all:s}).style,this.module=r?new lr(r):null,this.themeType=t.themeType}static define(e,t){return new Al(e,t||{})}}const Zc=z.define(),_g=z.define({combine(n){return n.length?[n[0]]:null}});function ya(n){let e=n.facet(Zc);return e.length?e:n.facet(_g)}function Qk(n,e){let t=[kk],r;return n instanceof Al&&(n.module&&t.push(V.styleModule.of(n.module)),r=n.themeType),e!=null&&e.fallback?t.push(_g.of(n)):r?t.push(Zc.computeN([V.darkTheme],i=>i.facet(V.darkTheme)==(r=="dark")?[n]:[])):t.push(Zc.of(n)),t}class wk{constructor(e){this.markCache=Object.create(null),this.tree=Ze(e.state),this.decorations=this.buildDeco(e,ya(e.state)),this.decoratedTo=e.viewport.to}update(e){let t=Ze(e.state),r=ya(e.state),i=r!=ya(e.startState),{viewport:s}=e.view,o=e.changes.mapPos(this.decoratedTo,1);t.length<s.to&&!i&&t.type==this.tree.type&&o>=s.to?(this.decorations=this.decorations.map(e.changes),this.decoratedTo=o):(t!=this.tree||e.viewportChanged||i)&&(this.tree=t,this.decorations=this.buildDeco(e.view,r),this.decoratedTo=s.to)}buildDeco(e,t){if(!t||!this.tree.length)return U.none;let r=new qn;for(let{from:i,to:s}of e.visibleRanges)Nw(this.tree,t,(o,l,a)=>{r.add(o,l,this.markCache[a]||(this.markCache[a]=U.mark({class:a})))},i,s);return r.finish()}}const kk=ur.high(Ye.fromClass(wk,{decorations:n=>n.decorations})),Pk=Al.define([{tag:b.meta,color:"#404740"},{tag:b.link,textDecoration:"underline"},{tag:b.heading,textDecoration:"underline",fontWeight:"bold"},{tag:b.emphasis,fontStyle:"italic"},{tag:b.strong,fontWeight:"bold"},{tag:b.strikethrough,textDecoration:"line-through"},{tag:b.keyword,color:"#708"},{tag:[b.atom,b.bool,b.url,b.contentSeparator,b.labelName],color:"#219"},{tag:[b.literal,b.inserted],color:"#164"},{tag:[b.string,b.deleted],color:"#a11"},{tag:[b.regexp,b.escape,b.special(b.string)],color:"#e40"},{tag:b.definition(b.variableName),color:"#00f"},{tag:b.local(b.variableName),color:"#30a"},{tag:[b.typeName,b.namespace],color:"#085"},{tag:b.className,color:"#167"},{tag:[b.special(b.variableName),b.macroName],color:"#256"},{tag:b.definition(b.propertyName),color:"#00c"},{tag:b.comment,color:"#940"},{tag:b.invalid,color:"#f00"}]),$k=V.baseTheme({"&.cm-focused .cm-matchingBracket":{backgroundColor:"#328c8252"},"&.cm-focused .cm-nonmatchingBracket":{backgroundColor:"#bb555544"}}),Lg=1e4,Rg="()[]{}",Mg=z.define({combine(n){return wn(n,{afterCursor:!0,brackets:Rg,maxScanDistance:Lg,renderMatch:_k})}}),Tk=U.mark({class:"cm-matchingBracket"}),Ck=U.mark({class:"cm-nonmatchingBracket"});function _k(n){let e=[],t=n.matched?Tk:Ck;return e.push(t.range(n.start.from,n.start.to)),n.end&&e.push(t.range(n.end.from,n.end.to)),e}const Lk=Ie.define({create(){return U.none},update(n,e){if(!e.docChanged&&!e.selection)return n;let t=[],r=e.state.facet(Mg);for(let i of e.state.selection.ranges){if(!i.empty)continue;let s=yn(e.state,i.head,-1,r)||i.head>0&&yn(e.state,i.head-1,1,r)||r.afterCursor&&(yn(e.state,i.head,1,r)||i.head<e.state.doc.length&&yn(e.state,i.head+1,-1,r));s&&(t=t.concat(r.renderMatch(s,e.state)))}return U.set(t,!0)},provide:n=>V.decorations.from(n)}),Rk=[Lk,$k];function Mk(n={}){return[Mg.of(n),Rk]}const Ag=new oe;function Xc(n,e,t){let r=n.prop(e<0?oe.openedBy:oe.closedBy);if(r)return r;if(n.name.length==1){let i=t.indexOf(n.name);if(i>-1&&i%2==(e<0?1:0))return[t[i+e]]}return null}function Ec(n){let e=n.type.prop(Ag);return e?e(n.node):n}function yn(n,e,t,r={}){let i=r.maxScanDistance||Lg,s=r.brackets||Rg,o=Ze(n),l=o.resolveInner(e,t);for(let a=l;a;a=a.parent){let h=Xc(a.type,t,s);if(h&&a.from<a.to){let c=Ec(a);if(c&&(t>0?e>=c.from&&e<c.to:e>c.from&&e<=c.to))return Ak(n,e,t,a,c,h,s)}}return Zk(n,e,t,o,l.type,i,s)}function Ak(n,e,t,r,i,s,o){let l=r.parent,a={from:i.from,to:i.to},h=0,c=l==null?void 0:l.cursor();if(c&&(t<0?c.childBefore(r.from):c.childAfter(r.to)))do if(t<0?c.to<=r.from:c.from>=r.to){if(h==0&&s.indexOf(c.type.name)>-1&&c.from<c.to){let f=Ec(c);return{start:a,end:f?{from:f.from,to:f.to}:void 0,matched:!0}}else if(Xc(c.type,t,o))h++;else if(Xc(c.type,-t,o)){if(h==0){let f=Ec(c);return{start:a,end:f&&f.from<f.to?{from:f.from,to:f.to}:void 0,matched:!1}}h--}}while(t<0?c.prevSibling():c.nextSibling());return{start:a,matched:!1}}function Zk(n,e,t,r,i,s,o){let l=t<0?n.sliceDoc(e-1,e):n.sliceDoc(e,e+1),a=o.indexOf(l);if(a<0||a%2==0!=t>0)return null;let h={from:t<0?e-1:e,to:t>0?e+1:e},c=n.doc.iterRange(e,t>0?n.doc.length:0),f=0;for(let u=0;!c.next().done&&u<=s;){let d=c.value;t<0&&(u+=d.length);let p=e+u*t;for(let O=t>0?0:d.length-1,m=t>0?d.length:-1;O!=m;O+=t){let y=o.indexOf(d[O]);if(!(y<0||r.resolveInner(p+O,1).type!=i))if(y%2==0==t>0)f++;else{if(f==1)return{start:h,end:{from:p+O,to:p+O+1},matched:y>>1==a>>1};f--}}t>0&&(u+=d.length)}return c.done?{start:h,matched:!1}:null}const Xk=Object.create(null),Od=[dt.none],md=[],gd=Object.create(null),Ek=Object.create(null);for(let[n,e]of[["variable","variableName"],["variable-2","variableName.special"],["string-2","string.special"],["def","variableName.definition"],["tag","tagName"],["attribute","attributeName"],["type","typeName"],["builtin","variableName.standard"],["qualifier","modifier"],["error","invalid"],["header","heading"],["property","propertyName"]])Ek[n]=Dk(Xk,e);function va(n,e){md.indexOf(n)>-1||(md.push(n),console.warn(e))}function Dk(n,e){let t=[];for(let l of e.split(" ")){let a=[];for(let h of l.split(".")){let c=n[h]||b[h];c?typeof c=="function"?a.length?a=a.map(c):va(h,`Modifier ${h} used at start of tag`):a.length?va(h,`Tag ${h} used as modifier`):a=Array.isArray(c)?c:[c]:va(h,`Unknown highlighting tag ${h}`)}for(let h of a)t.push(h)}if(!t.length)return 0;let r=e.replace(/ /g,"_"),i=r+" "+t.map(l=>l.id),s=gd[i];if(s)return s.id;let o=gd[i]=dt.define({id:Od.length,name:r,props:[Cs({[r]:t})]});return Od.push(o),o.id}_e.RTL,_e.LTR;const qk=n=>{let{state:e}=n,t=e.doc.lineAt(e.selection.main.from),r=zh(n.state,t.from);return r.line?Vk(n):r.block?jk(n):!1};function Vh(n,e){return({state:t,dispatch:r})=>{if(t.readOnly)return!1;let i=n(e,t);return i?(r(t.update(i)),!0):!1}}const Vk=Vh(Bk,0),zk=Vh(Zg,0),jk=Vh((n,e)=>Zg(n,e,Wk(e)),0);function zh(n,e){let t=n.languageDataAt("commentTokens",e,1);return t.length?t[0]:{}}const $i=50;function Yk(n,{open:e,close:t},r,i){let s=n.sliceDoc(r-$i,r),o=n.sliceDoc(i,i+$i),l=/\s*$/.exec(s)[0].length,a=/^\s*/.exec(o)[0].length,h=s.length-l;if(s.slice(h-e.length,h)==e&&o.slice(a,a+t.length)==t)return{open:{pos:r-l,margin:l&&1},close:{pos:i+a,margin:a&&1}};let c,f;i-r<=2*$i?c=f=n.sliceDoc(r,i):(c=n.sliceDoc(r,r+$i),f=n.sliceDoc(i-$i,i));let u=/^\s*/.exec(c)[0].length,d=/\s*$/.exec(f)[0].length,p=f.length-d-t.length;return c.slice(u,u+e.length)==e&&f.slice(p,p+t.length)==t?{open:{pos:r+u+e.length,margin:/\s/.test(c.charAt(u+e.length))?1:0},close:{pos:i-d-t.length,margin:/\s/.test(f.charAt(p-1))?1:0}}:null}function Wk(n){let e=[];for(let t of n.selection.ranges){let r=n.doc.lineAt(t.from),i=t.to<=r.to?r:n.doc.lineAt(t.to);i.from>r.from&&i.from==t.to&&(i=t.to==r.to+1?r:n.doc.lineAt(t.to-1));let s=e.length-1;s>=0&&e[s].to>r.from?e[s].to=i.to:e.push({from:r.from+/^\s*/.exec(r.text)[0].length,to:i.to})}return e}function Zg(n,e,t=e.selection.ranges){let r=t.map(s=>zh(e,s.from).block);if(!r.every(s=>s))return null;let i=t.map((s,o)=>Yk(e,r[o],s.from,s.to));if(n!=2&&!i.every(s=>s))return{changes:e.changes(t.map((s,o)=>i[o]?[]:[{from:s.from,insert:r[o].open+" "},{from:s.to,insert:" "+r[o].close}]))};if(n!=1&&i.some(s=>s)){let s=[];for(let o=0,l;o<i.length;o++)if(l=i[o]){let a=r[o],{open:h,close:c}=l;s.push({from:h.pos-a.open.length,to:h.pos+h.margin},{from:c.pos-c.margin,to:c.pos+a.close.length})}return{changes:s}}return null}function Bk(n,e,t=e.selection.ranges){let r=[],i=-1;for(let{from:s,to:o}of t){let l=r.length,a=1e9,h=zh(e,s).line;if(h){for(let c=s;c<=o;){let f=e.doc.lineAt(c);if(f.from>i&&(s==o||o>f.from)){i=f.from;let u=/^\s*/.exec(f.text)[0].length,d=u==f.length,p=f.text.slice(u,u+h.length)==h?u:-1;u<f.text.length&&u<a&&(a=u),r.push({line:f,comment:p,token:h,indent:u,empty:d,single:!1})}c=f.to+1}if(a<1e9)for(let c=l;c<r.length;c++)r[c].indent<r[c].line.text.length&&(r[c].indent=a);r.length==l+1&&(r[l].single=!0)}}if(n!=2&&r.some(s=>s.comment<0&&(!s.empty||s.single))){let s=[];for(let{line:l,token:a,indent:h,empty:c,single:f}of r)(f||!c)&&s.push({from:l.from+h,insert:a+" "});let o=e.changes(s);return{changes:o,selection:e.selection.map(o,1)}}else if(n!=1&&r.some(s=>s.comment>=0)){let s=[];for(let{line:o,comment:l,token:a}of r)if(l>=0){let h=o.from+l,c=h+a.length;o.text[c-o.from]==" "&&c++,s.push({from:h,to:c})}return{changes:s}}return null}const Dc=Wn.define(),Ik=Wn.define(),Nk=z.define(),Xg=z.define({combine(n){return wn(n,{minDepth:100,newGroupDelay:500,joinToEvent:(e,t)=>t},{minDepth:Math.max,newGroupDelay:Math.min,joinToEvent:(e,t)=>(r,i)=>e(r,i)||t(r,i)})}}),Eg=Ie.define({create(){return vn.empty},update(n,e){let t=e.state.facet(Xg),r=e.annotation(Dc);if(r){let a=Qt.fromTransaction(e,r.selection),h=r.side,c=h==0?n.undone:n.done;return a?c=Uo(c,c.length,t.minDepth,a):c=Vg(c,e.startState.selection),new vn(h==0?r.rest:c,h==0?c:r.rest)}let i=e.annotation(Ik);if((i=="full"||i=="before")&&(n=n.isolate()),e.annotation(ze.addToHistory)===!1)return e.changes.empty?n:n.addMapping(e.changes.desc);let s=Qt.fromTransaction(e),o=e.annotation(ze.time),l=e.annotation(ze.userEvent);return s?n=n.addChanges(s,o,l,t,e):e.selection&&(n=n.addSelection(e.startState.selection,o,l,t.newGroupDelay)),(i=="full"||i=="after")&&(n=n.isolate()),n},toJSON(n){return{done:n.done.map(e=>e.toJSON()),undone:n.undone.map(e=>e.toJSON())}},fromJSON(n){return new vn(n.done.map(Qt.fromJSON),n.undone.map(Qt.fromJSON))}});function Uk(n={}){return[Eg,Xg.of(n),V.domEventHandlers({beforeinput(e,t){let r=e.inputType=="historyUndo"?Dg:e.inputType=="historyRedo"?qc:null;return r?(e.preventDefault(),r(t)):!1}})]}function Zl(n,e){return function({state:t,dispatch:r}){if(!e&&t.readOnly)return!1;let i=t.field(Eg,!1);if(!i)return!1;let s=i.pop(n,t,e);return s?(r(s),!0):!1}}const Dg=Zl(0,!1),qc=Zl(1,!1),Gk=Zl(0,!0),Fk=Zl(1,!0);class Qt{constructor(e,t,r,i,s){this.changes=e,this.effects=t,this.mapped=r,this.startSelection=i,this.selectionsAfter=s}setSelAfter(e){return new Qt(this.changes,this.effects,this.mapped,this.startSelection,e)}toJSON(){var e,t,r;return{changes:(e=this.changes)===null||e===void 0?void 0:e.toJSON(),mapped:(t=this.mapped)===null||t===void 0?void 0:t.toJSON(),startSelection:(r=this.startSelection)===null||r===void 0?void 0:r.toJSON(),selectionsAfter:this.selectionsAfter.map(i=>i.toJSON())}}static fromJSON(e){return new Qt(e.changes&&We.fromJSON(e.changes),[],e.mapped&&Sn.fromJSON(e.mapped),e.startSelection&&P.fromJSON(e.startSelection),e.selectionsAfter.map(P.fromJSON))}static fromTransaction(e,t){let r=Dt;for(let i of e.startState.facet(Nk)){let s=i(e);s.length&&(r=r.concat(s))}return!r.length&&e.changes.empty?null:new Qt(e.changes.invert(e.startState.doc),r,void 0,t||e.startState.selection,Dt)}static selection(e){return new Qt(void 0,Dt,void 0,void 0,e)}}function Uo(n,e,t,r){let i=e+1>t+20?e-t-1:0,s=n.slice(i,e);return s.push(r),s}function Hk(n,e){let t=[],r=!1;return n.iterChangedRanges((i,s)=>t.push(i,s)),e.iterChangedRanges((i,s,o,l)=>{for(let a=0;a<t.length;){let h=t[a++],c=t[a++];l>=h&&o<=c&&(r=!0)}}),r}function Kk(n,e){return n.ranges.length==e.ranges.length&&n.ranges.filter((t,r)=>t.empty!=e.ranges[r].empty).length===0}function qg(n,e){return n.length?e.length?n.concat(e):n:e}const Dt=[],Jk=200;function Vg(n,e){if(n.length){let t=n[n.length-1],r=t.selectionsAfter.slice(Math.max(0,t.selectionsAfter.length-Jk));return r.length&&r[r.length-1].eq(e)?n:(r.push(e),Uo(n,n.length-1,1e9,t.setSelAfter(r)))}else return[Qt.selection([e])]}function eP(n){let e=n[n.length-1],t=n.slice();return t[n.length-1]=e.setSelAfter(e.selectionsAfter.slice(0,e.selectionsAfter.length-1)),t}function ba(n,e){if(!n.length)return n;let t=n.length,r=Dt;for(;t;){let i=tP(n[t-1],e,r);if(i.changes&&!i.changes.empty||i.effects.length){let s=n.slice(0,t);return s[t-1]=i,s}else e=i.mapped,t--,r=i.selectionsAfter}return r.length?[Qt.selection(r)]:Dt}function tP(n,e,t){let r=qg(n.selectionsAfter.length?n.selectionsAfter.map(l=>l.map(e)):Dt,t);if(!n.changes)return Qt.selection(r);let i=n.changes.map(e),s=e.mapDesc(n.changes,!0),o=n.mapped?n.mapped.composeDesc(s):s;return new Qt(i,te.mapEffects(n.effects,e),o,n.startSelection.map(s),r)}const nP=/^(input\.type|delete)($|\.)/;class vn{constructor(e,t,r=0,i=void 0){this.done=e,this.undone=t,this.prevTime=r,this.prevUserEvent=i}isolate(){return this.prevTime?new vn(this.done,this.undone):this}addChanges(e,t,r,i,s){let o=this.done,l=o[o.length-1];return l&&l.changes&&!l.changes.empty&&e.changes&&(!r||nP.test(r))&&(!l.selectionsAfter.length&&t-this.prevTime<i.newGroupDelay&&i.joinToEvent(s,Hk(l.changes,e.changes))||r=="input.type.compose")?o=Uo(o,o.length-1,i.minDepth,new Qt(e.changes.compose(l.changes),qg(te.mapEffects(e.effects,l.changes),l.effects),l.mapped,l.startSelection,Dt)):o=Uo(o,o.length,i.minDepth,e),new vn(o,Dt,t,r)}addSelection(e,t,r,i){let s=this.done.length?this.done[this.done.length-1].selectionsAfter:Dt;return s.length>0&&t-this.prevTime<i&&r==this.prevUserEvent&&r&&/^select($|\.)/.test(r)&&Kk(s[s.length-1],e)?this:new vn(Vg(this.done,e),this.undone,t,r)}addMapping(e){return new vn(ba(this.done,e),ba(this.undone,e),this.prevTime,this.prevUserEvent)}pop(e,t,r){let i=e==0?this.done:this.undone;if(i.length==0)return null;let s=i[i.length-1],o=s.selectionsAfter[0]||t.selection;if(r&&s.selectionsAfter.length)return t.update({selection:s.selectionsAfter[s.selectionsAfter.length-1],annotations:Dc.of({side:e,rest:eP(i),selection:o}),userEvent:e==0?"select.undo":"select.redo",scrollIntoView:!0});if(s.changes){let l=i.length==1?Dt:i.slice(0,i.length-1);return s.mapped&&(l=ba(l,s.mapped)),t.update({changes:s.changes,selection:s.startSelection,effects:s.effects,annotations:Dc.of({side:e,rest:l,selection:o}),filter:!1,userEvent:e==0?"undo":"redo",scrollIntoView:!0})}else return null}}vn.empty=new vn(Dt,Dt);const rP=[{key:"Mod-z",run:Dg,preventDefault:!0},{key:"Mod-y",mac:"Mod-Shift-z",run:qc,preventDefault:!0},{linux:"Ctrl-Shift-z",run:qc,preventDefault:!0},{key:"Mod-u",run:Gk,preventDefault:!0},{key:"Alt-u",mac:"Mod-Shift-u",run:Fk,preventDefault:!0}];function Oi(n,e){return P.create(n.ranges.map(e),n.mainIndex)}function kn(n,e){return n.update({selection:e,scrollIntoView:!0,userEvent:"select"})}function en({state:n,dispatch:e},t){let r=Oi(n.selection,t);return r.eq(n.selection,!0)?!1:(e(kn(n,r)),!0)}function Xl(n,e){return P.cursor(e?n.to:n.from)}function zg(n,e){return en(n,t=>t.empty?n.moveByChar(t,e):Xl(t,e))}function lt(n){return n.textDirectionAt(n.state.selection.main.head)==_e.LTR}const jg=n=>zg(n,!lt(n)),Yg=n=>zg(n,lt(n));function Wg(n,e){return en(n,t=>t.empty?n.moveByGroup(t,e):Xl(t,e))}const iP=n=>Wg(n,!lt(n)),sP=n=>Wg(n,lt(n));function oP(n,e,t){if(e.type.prop(t))return!0;let r=e.to-e.from;return r&&(r>2||/[^\s,.;:]/.test(n.sliceDoc(e.from,e.to)))||e.firstChild}function El(n,e,t){let r=Ze(n).resolveInner(e.head),i=t?oe.closedBy:oe.openedBy;for(let a=e.head;;){let h=t?r.childAfter(a):r.childBefore(a);if(!h)break;oP(n,h,i)?r=h:a=t?h.to:h.from}let s=r.type.prop(i),o,l;return s&&(o=t?yn(n,r.from,1):yn(n,r.to,-1))&&o.matched?l=t?o.end.to:o.end.from:l=t?r.to:r.from,P.cursor(l,t?-1:1)}const lP=n=>en(n,e=>El(n.state,e,!lt(n))),aP=n=>en(n,e=>El(n.state,e,lt(n)));function Bg(n,e){return en(n,t=>{if(!t.empty)return Xl(t,e);let r=n.moveVertically(t,e);return r.head!=t.head?r:n.moveToLineBoundary(t,e)})}const Ig=n=>Bg(n,!1),Ng=n=>Bg(n,!0);function Ug(n){let e=n.scrollDOM.clientHeight<n.scrollDOM.scrollHeight-2,t=0,r=0,i;if(e){for(let s of n.state.facet(V.scrollMargins)){let o=s(n);o!=null&&o.top&&(t=Math.max(o==null?void 0:o.top,t)),o!=null&&o.bottom&&(r=Math.max(o==null?void 0:o.bottom,r))}i=n.scrollDOM.clientHeight-t-r}else i=(n.dom.ownerDocument.defaultView||window).innerHeight;return{marginTop:t,marginBottom:r,selfScroll:e,height:Math.max(n.defaultLineHeight,i-5)}}function Gg(n,e){let t=Ug(n),{state:r}=n,i=Oi(r.selection,o=>o.empty?n.moveVertically(o,e,t.height):Xl(o,e));if(i.eq(r.selection))return!1;let s;if(t.selfScroll){let o=n.coordsAtPos(r.selection.main.head),l=n.scrollDOM.getBoundingClientRect(),a=l.top+t.marginTop,h=l.bottom-t.marginBottom;o&&o.top>a&&o.bottom<h&&(s=V.scrollIntoView(i.main.head,{y:"start",yMargin:o.top-a}))}return n.dispatch(kn(r,i),{effects:s}),!0}const yd=n=>Gg(n,!1),Vc=n=>Gg(n,!0);function dr(n,e,t){let r=n.lineBlockAt(e.head),i=n.moveToLineBoundary(e,t);if(i.head==e.head&&i.head!=(t?r.to:r.from)&&(i=n.moveToLineBoundary(e,t,!1)),!t&&i.head==r.from&&r.length){let s=/^\s*/.exec(n.state.sliceDoc(r.from,Math.min(r.from+100,r.to)))[0].length;s&&e.head!=r.from+s&&(i=P.cursor(r.from+s))}return i}const cP=n=>en(n,e=>dr(n,e,!0)),hP=n=>en(n,e=>dr(n,e,!1)),fP=n=>en(n,e=>dr(n,e,!lt(n))),uP=n=>en(n,e=>dr(n,e,lt(n))),dP=n=>en(n,e=>P.cursor(n.lineBlockAt(e.head).from,1)),pP=n=>en(n,e=>P.cursor(n.lineBlockAt(e.head).to,-1));function OP(n,e,t){let r=!1,i=Oi(n.selection,s=>{let o=yn(n,s.head,-1)||yn(n,s.head,1)||s.head>0&&yn(n,s.head-1,1)||s.head<n.doc.length&&yn(n,s.head+1,-1);if(!o||!o.end)return s;r=!0;let l=o.start.from==s.head?o.end.to:o.end.from;return P.cursor(l)});return r?(e(kn(n,i)),!0):!1}const mP=({state:n,dispatch:e})=>OP(n,e);function Bt(n,e){let t=Oi(n.state.selection,r=>{let i=e(r);return P.range(r.anchor,i.head,i.goalColumn,i.bidiLevel||void 0)});return t.eq(n.state.selection)?!1:(n.dispatch(kn(n.state,t)),!0)}function Fg(n,e){return Bt(n,t=>n.moveByChar(t,e))}const Hg=n=>Fg(n,!lt(n)),Kg=n=>Fg(n,lt(n));function Jg(n,e){return Bt(n,t=>n.moveByGroup(t,e))}const gP=n=>Jg(n,!lt(n)),yP=n=>Jg(n,lt(n)),vP=n=>Bt(n,e=>El(n.state,e,!lt(n))),bP=n=>Bt(n,e=>El(n.state,e,lt(n)));function e0(n,e){return Bt(n,t=>n.moveVertically(t,e))}const t0=n=>e0(n,!1),n0=n=>e0(n,!0);function r0(n,e){return Bt(n,t=>n.moveVertically(t,e,Ug(n).height))}const vd=n=>r0(n,!1),bd=n=>r0(n,!0),SP=n=>Bt(n,e=>dr(n,e,!0)),xP=n=>Bt(n,e=>dr(n,e,!1)),QP=n=>Bt(n,e=>dr(n,e,!lt(n))),wP=n=>Bt(n,e=>dr(n,e,lt(n))),kP=n=>Bt(n,e=>P.cursor(n.lineBlockAt(e.head).from)),PP=n=>Bt(n,e=>P.cursor(n.lineBlockAt(e.head).to)),Sd=({state:n,dispatch:e})=>(e(kn(n,{anchor:0})),!0),xd=({state:n,dispatch:e})=>(e(kn(n,{anchor:n.doc.length})),!0),Qd=({state:n,dispatch:e})=>(e(kn(n,{anchor:n.selection.main.anchor,head:0})),!0),wd=({state:n,dispatch:e})=>(e(kn(n,{anchor:n.selection.main.anchor,head:n.doc.length})),!0),$P=({state:n,dispatch:e})=>(e(n.update({selection:{anchor:0,head:n.doc.length},userEvent:"select"})),!0),TP=({state:n,dispatch:e})=>{let t=Dl(n).map(({from:r,to:i})=>P.range(r,Math.min(i+1,n.doc.length)));return e(n.update({selection:P.create(t),userEvent:"select"})),!0},CP=({state:n,dispatch:e})=>{let t=Oi(n.selection,r=>{let i=Ze(n),s=i.resolveStack(r.from,1);if(r.empty){let o=i.resolveStack(r.from,-1);o.node.from>=s.node.from&&o.node.to<=s.node.to&&(s=o)}for(let o=s;o;o=o.next){let{node:l}=o;if((l.from<r.from&&l.to>=r.to||l.to>r.to&&l.from<=r.from)&&o.next)return P.range(l.to,l.from)}return r});return t.eq(n.selection)?!1:(e(kn(n,t)),!0)},_P=({state:n,dispatch:e})=>{let t=n.selection,r=null;return t.ranges.length>1?r=P.create([t.main]):t.main.empty||(r=P.create([P.cursor(t.main.head)])),r?(e(kn(n,r)),!0):!1};function Ls(n,e){if(n.state.readOnly)return!1;let t="delete.selection",{state:r}=n,i=r.changeByRange(s=>{let{from:o,to:l}=s;if(o==l){let a=e(s);a<o?(t="delete.backward",a=no(n,a,!1)):a>o&&(t="delete.forward",a=no(n,a,!0)),o=Math.min(o,a),l=Math.max(l,a)}else o=no(n,o,!1),l=no(n,l,!0);return o==l?{range:s}:{changes:{from:o,to:l},range:P.cursor(o,o<s.head?-1:1)}});return i.changes.empty?!1:(n.dispatch(r.update(i,{scrollIntoView:!0,userEvent:t,effects:t=="delete.selection"?V.announce.of(r.phrase("Selection deleted")):void 0})),!0)}function no(n,e,t){if(n instanceof V)for(let r of n.state.facet(V.atomicRanges).map(i=>i(n)))r.between(e,e,(i,s)=>{i<e&&s>e&&(e=t?s:i)});return e}const i0=(n,e,t)=>Ls(n,r=>{let i=r.from,{state:s}=n,o=s.doc.lineAt(i),l,a;if(t&&!e&&i>o.from&&i<o.from+200&&!/[^ \t]/.test(l=o.text.slice(0,i-o.from))){if(l[l.length-1]=="	")return i-1;let h=pi(l,s.tabSize),c=h%Bo(s)||Bo(s);for(let f=0;f<c&&l[l.length-1-f]==" ";f++)i--;a=i}else a=Je(o.text,i-o.from,e,e)+o.from,a==i&&o.number!=(e?s.doc.lines:1)?a+=e?1:-1:!e&&/[\ufe00-\ufe0f]/.test(o.text.slice(a-o.from,i-o.from))&&(a=Je(o.text,a-o.from,!1,!1)+o.from);return a}),zc=n=>i0(n,!1,!0),s0=n=>i0(n,!0,!1),o0=(n,e)=>Ls(n,t=>{let r=t.head,{state:i}=n,s=i.doc.lineAt(r),o=i.charCategorizer(r);for(let l=null;;){if(r==(e?s.to:s.from)){r==t.head&&s.number!=(e?i.doc.lines:1)&&(r+=e?1:-1);break}let a=Je(s.text,r-s.from,e)+s.from,h=s.text.slice(Math.min(r,a)-s.from,Math.max(r,a)-s.from),c=o(h);if(l!=null&&c!=l)break;(h!=" "||r!=t.head)&&(l=c),r=a}return r}),l0=n=>o0(n,!1),LP=n=>o0(n,!0),RP=n=>Ls(n,e=>{let t=n.lineBlockAt(e.head).to;return e.head<t?t:Math.min(n.state.doc.length,e.head+1)}),MP=n=>Ls(n,e=>{let t=n.moveToLineBoundary(e,!1).head;return e.head>t?t:Math.max(0,e.head-1)}),AP=n=>Ls(n,e=>{let t=n.moveToLineBoundary(e,!0).head;return e.head<t?t:Math.min(n.state.doc.length,e.head+1)}),ZP=({state:n,dispatch:e})=>{if(n.readOnly)return!1;let t=n.changeByRange(r=>({changes:{from:r.from,to:r.to,insert:fe.of(["",""])},range:P.cursor(r.from)}));return e(n.update(t,{scrollIntoView:!0,userEvent:"input"})),!0},XP=({state:n,dispatch:e})=>{if(n.readOnly)return!1;let t=n.changeByRange(r=>{if(!r.empty||r.from==0||r.from==n.doc.length)return{range:r};let i=r.from,s=n.doc.lineAt(i),o=i==s.from?i-1:Je(s.text,i-s.from,!1)+s.from,l=i==s.to?i+1:Je(s.text,i-s.from,!0)+s.from;return{changes:{from:o,to:l,insert:n.doc.slice(i,l).append(n.doc.slice(o,i))},range:P.cursor(l)}});return t.changes.empty?!1:(e(n.update(t,{scrollIntoView:!0,userEvent:"move.character"})),!0)};function Dl(n){let e=[],t=-1;for(let r of n.selection.ranges){let i=n.doc.lineAt(r.from),s=n.doc.lineAt(r.to);if(!r.empty&&r.to==s.from&&(s=n.doc.lineAt(r.to-1)),t>=i.number){let o=e[e.length-1];o.to=s.to,o.ranges.push(r)}else e.push({from:i.from,to:s.to,ranges:[r]});t=s.number+1}return e}function a0(n,e,t){if(n.readOnly)return!1;let r=[],i=[];for(let s of Dl(n)){if(t?s.to==n.doc.length:s.from==0)continue;let o=n.doc.lineAt(t?s.to+1:s.from-1),l=o.length+1;if(t){r.push({from:s.to,to:o.to},{from:s.from,insert:o.text+n.lineBreak});for(let a of s.ranges)i.push(P.range(Math.min(n.doc.length,a.anchor+l),Math.min(n.doc.length,a.head+l)))}else{r.push({from:o.from,to:s.from},{from:s.to,insert:n.lineBreak+o.text});for(let a of s.ranges)i.push(P.range(a.anchor-l,a.head-l))}}return r.length?(e(n.update({changes:r,scrollIntoView:!0,selection:P.create(i,n.selection.mainIndex),userEvent:"move.line"})),!0):!1}const EP=({state:n,dispatch:e})=>a0(n,e,!1),DP=({state:n,dispatch:e})=>a0(n,e,!0);function c0(n,e,t){if(n.readOnly)return!1;let r=[];for(let i of Dl(n))t?r.push({from:i.from,insert:n.doc.slice(i.from,i.to)+n.lineBreak}):r.push({from:i.to,insert:n.lineBreak+n.doc.slice(i.from,i.to)});return e(n.update({changes:r,scrollIntoView:!0,userEvent:"input.copyline"})),!0}const qP=({state:n,dispatch:e})=>c0(n,e,!1),VP=({state:n,dispatch:e})=>c0(n,e,!0),zP=n=>{if(n.state.readOnly)return!1;let{state:e}=n,t=e.changes(Dl(e).map(({from:i,to:s})=>(i>0?i--:s<e.doc.length&&s++,{from:i,to:s}))),r=Oi(e.selection,i=>{let s;if(n.lineWrapping){let o=n.lineBlockAt(i.head),l=n.coordsAtPos(i.head,i.assoc||1);l&&(s=o.bottom+n.documentTop-l.bottom+n.defaultLineHeight/2)}return n.moveVertically(i,!0,s)}).map(t);return n.dispatch({changes:t,selection:r,scrollIntoView:!0,userEvent:"delete.line"}),!0};function jP(n,e){if(/\(\)|\[\]|\{\}/.test(n.sliceDoc(e-1,e+1)))return{from:e,to:e};let t=Ze(n).resolveInner(e),r=t.childBefore(e),i=t.childAfter(e),s;return r&&i&&r.to<=e&&i.from>=e&&(s=r.type.prop(oe.closedBy))&&s.indexOf(i.name)>-1&&n.doc.lineAt(r.to).from==n.doc.lineAt(i.from).from&&!/\S/.test(n.sliceDoc(r.to,i.from))?{from:r.to,to:i.from}:null}const kd=h0(!1),YP=h0(!0);function h0(n){return({state:e,dispatch:t})=>{if(e.readOnly)return!1;let r=e.changeByRange(i=>{let{from:s,to:o}=i,l=e.doc.lineAt(s),a=!n&&s==o&&jP(e,s);n&&(s=o=(o<=l.to?l:e.doc.lineAt(o)).to);let h=new _l(e,{simulateBreak:s,simulateDoubleBreak:!!a}),c=Dh(h,s);for(c==null&&(c=pi(/^\s*/.exec(e.doc.lineAt(s).text)[0],e.tabSize));o<l.to&&/\s/.test(l.text[o-l.from]);)o++;a?{from:s,to:o}=a:s>l.from&&s<l.from+100&&!/\S/.test(l.text.slice(0,s))&&(s=l.from);let f=["",ms(e,c)];return a&&f.push(ms(e,h.lineIndent(l.from,-1))),{changes:{from:s,to:o,insert:fe.of(f)},range:P.cursor(s+1+f[1].length)}});return t(e.update(r,{scrollIntoView:!0,userEvent:"input"})),!0}}function jh(n,e){let t=-1;return n.changeByRange(r=>{let i=[];for(let o=r.from;o<=r.to;){let l=n.doc.lineAt(o);l.number>t&&(r.empty||r.to>l.from)&&(e(l,i,r),t=l.number),o=l.to+1}let s=n.changes(i);return{changes:i,range:P.range(s.mapPos(r.anchor,1),s.mapPos(r.head,1))}})}const WP=({state:n,dispatch:e})=>{if(n.readOnly)return!1;let t=Object.create(null),r=new _l(n,{overrideIndentation:s=>{let o=t[s];return o??-1}}),i=jh(n,(s,o,l)=>{let a=Dh(r,s.from);if(a==null)return;/\S/.test(s.text)||(a=0);let h=/^\s*/.exec(s.text)[0],c=ms(n,a);(h!=c||l.from<s.from+h.length)&&(t[s.from]=a,o.push({from:s.from,to:s.from+h.length,insert:c}))});return i.changes.empty||e(n.update(i,{userEvent:"indent"})),!0},BP=({state:n,dispatch:e})=>n.readOnly?!1:(e(n.update(jh(n,(t,r)=>{r.push({from:t.from,insert:n.facet(Cl)})}),{userEvent:"input.indent"})),!0),IP=({state:n,dispatch:e})=>n.readOnly?!1:(e(n.update(jh(n,(t,r)=>{let i=/^\s*/.exec(t.text)[0];if(!i)return;let s=pi(i,n.tabSize),o=0,l=ms(n,Math.max(0,s-Bo(n)));for(;o<i.length&&o<l.length&&i.charCodeAt(o)==l.charCodeAt(o);)o++;r.push({from:t.from+o,to:t.from+i.length,insert:l.slice(o)})}),{userEvent:"delete.dedent"})),!0),NP=n=>(n.setTabFocusMode(),!0),UP=[{key:"Ctrl-b",run:jg,shift:Hg,preventDefault:!0},{key:"Ctrl-f",run:Yg,shift:Kg},{key:"Ctrl-p",run:Ig,shift:t0},{key:"Ctrl-n",run:Ng,shift:n0},{key:"Ctrl-a",run:dP,shift:kP},{key:"Ctrl-e",run:pP,shift:PP},{key:"Ctrl-d",run:s0},{key:"Ctrl-h",run:zc},{key:"Ctrl-k",run:RP},{key:"Ctrl-Alt-h",run:l0},{key:"Ctrl-o",run:ZP},{key:"Ctrl-t",run:XP},{key:"Ctrl-v",run:Vc}],GP=[{key:"ArrowLeft",run:jg,shift:Hg,preventDefault:!0},{key:"Mod-ArrowLeft",mac:"Alt-ArrowLeft",run:iP,shift:gP,preventDefault:!0},{mac:"Cmd-ArrowLeft",run:fP,shift:QP,preventDefault:!0},{key:"ArrowRight",run:Yg,shift:Kg,preventDefault:!0},{key:"Mod-ArrowRight",mac:"Alt-ArrowRight",run:sP,shift:yP,preventDefault:!0},{mac:"Cmd-ArrowRight",run:uP,shift:wP,preventDefault:!0},{key:"ArrowUp",run:Ig,shift:t0,preventDefault:!0},{mac:"Cmd-ArrowUp",run:Sd,shift:Qd},{mac:"Ctrl-ArrowUp",run:yd,shift:vd},{key:"ArrowDown",run:Ng,shift:n0,preventDefault:!0},{mac:"Cmd-ArrowDown",run:xd,shift:wd},{mac:"Ctrl-ArrowDown",run:Vc,shift:bd},{key:"PageUp",run:yd,shift:vd},{key:"PageDown",run:Vc,shift:bd},{key:"Home",run:hP,shift:xP,preventDefault:!0},{key:"Mod-Home",run:Sd,shift:Qd},{key:"End",run:cP,shift:SP,preventDefault:!0},{key:"Mod-End",run:xd,shift:wd},{key:"Enter",run:kd,shift:kd},{key:"Mod-a",run:$P},{key:"Backspace",run:zc,shift:zc},{key:"Delete",run:s0},{key:"Mod-Backspace",mac:"Alt-Backspace",run:l0},{key:"Mod-Delete",mac:"Alt-Delete",run:LP},{mac:"Mod-Backspace",run:MP},{mac:"Mod-Delete",run:AP}].concat(UP.map(n=>({mac:n.key,run:n.run,shift:n.shift}))),FP=[{key:"Alt-ArrowLeft",mac:"Ctrl-ArrowLeft",run:lP,shift:vP},{key:"Alt-ArrowRight",mac:"Ctrl-ArrowRight",run:aP,shift:bP},{key:"Alt-ArrowUp",run:EP},{key:"Shift-Alt-ArrowUp",run:qP},{key:"Alt-ArrowDown",run:DP},{key:"Shift-Alt-ArrowDown",run:VP},{key:"Escape",run:_P},{key:"Mod-Enter",run:YP},{key:"Alt-l",mac:"Ctrl-l",run:TP},{key:"Mod-i",run:CP,preventDefault:!0},{key:"Mod-[",run:IP},{key:"Mod-]",run:BP},{key:"Mod-Alt-\\",run:WP},{key:"Shift-Mod-k",run:zP},{key:"Shift-Mod-\\",run:mP},{key:"Mod-/",run:qk},{key:"Alt-A",run:zk},{key:"Ctrl-m",mac:"Shift-Alt-m",run:NP}].concat(GP),Pd=typeof String.prototype.normalize=="function"?n=>n.normalize("NFKD"):n=>n;class hi{constructor(e,t,r=0,i=e.length,s,o){this.test=o,this.value={from:0,to:0},this.done=!1,this.matches=[],this.buffer="",this.bufferPos=0,this.iter=e.iterRange(r,i),this.bufferStart=r,this.normalize=s?l=>s(Pd(l)):Pd,this.query=this.normalize(t)}peek(){if(this.bufferPos==this.buffer.length){if(this.bufferStart+=this.buffer.length,this.iter.next(),this.iter.done)return-1;this.bufferPos=0,this.buffer=this.iter.value}return yt(this.buffer,this.bufferPos)}next(){for(;this.matches.length;)this.matches.pop();return this.nextOverlapping()}nextOverlapping(){for(;;){let e=this.peek();if(e<0)return this.done=!0,this;let t=gh(e),r=this.bufferStart+this.bufferPos;this.bufferPos+=On(e);let i=this.normalize(t);if(i.length)for(let s=0,o=r;;s++){let l=i.charCodeAt(s),a=this.match(l,o,this.bufferPos+this.bufferStart);if(s==i.length-1){if(a)return this.value=a,this;break}o==r&&s<t.length&&t.charCodeAt(s)==l&&o++}}}match(e,t,r){let i=null;for(let s=0;s<this.matches.length;s+=2){let o=this.matches[s],l=!1;this.query.charCodeAt(o)==e&&(o==this.query.length-1?i={from:this.matches[s+1],to:r}:(this.matches[s]++,l=!0)),l||(this.matches.splice(s,2),s-=2)}return this.query.charCodeAt(0)==e&&(this.query.length==1?i={from:t,to:r}:this.matches.push(1,t)),i&&this.test&&!this.test(i.from,i.to,this.buffer,this.bufferStart)&&(i=null),i}}typeof Symbol<"u"&&(hi.prototype[Symbol.iterator]=function(){return this});const f0={from:-1,to:-1,match:/.*/.exec("")},Yh="gm"+(/x/.unicode==null?"":"u");class u0{constructor(e,t,r,i=0,s=e.length){if(this.text=e,this.to=s,this.curLine="",this.done=!1,this.value=f0,/\\[sWDnr]|\n|\r|\[\^/.test(t))return new d0(e,t,r,i,s);this.re=new RegExp(t,Yh+(r!=null&&r.ignoreCase?"i":"")),this.test=r==null?void 0:r.test,this.iter=e.iter();let o=e.lineAt(i);this.curLineStart=o.from,this.matchPos=Go(e,i),this.getLine(this.curLineStart)}getLine(e){this.iter.next(e),this.iter.lineBreak?this.curLine="":(this.curLine=this.iter.value,this.curLineStart+this.curLine.length>this.to&&(this.curLine=this.curLine.slice(0,this.to-this.curLineStart)),this.iter.next())}nextLine(){this.curLineStart=this.curLineStart+this.curLine.length+1,this.curLineStart>this.to?this.curLine="":this.getLine(0)}next(){for(let e=this.matchPos-this.curLineStart;;){this.re.lastIndex=e;let t=this.matchPos<=this.to&&this.re.exec(this.curLine);if(t){let r=this.curLineStart+t.index,i=r+t[0].length;if(this.matchPos=Go(this.text,i+(r==i?1:0)),r==this.curLineStart+this.curLine.length&&this.nextLine(),(r<i||r>this.value.to)&&(!this.test||this.test(r,i,t)))return this.value={from:r,to:i,match:t},this;e=this.matchPos-this.curLineStart}else if(this.curLineStart+this.curLine.length<this.to)this.nextLine(),e=0;else return this.done=!0,this}}}const Sa=new WeakMap;class Jr{constructor(e,t){this.from=e,this.text=t}get to(){return this.from+this.text.length}static get(e,t,r){let i=Sa.get(e);if(!i||i.from>=r||i.to<=t){let l=new Jr(t,e.sliceString(t,r));return Sa.set(e,l),l}if(i.from==t&&i.to==r)return i;let{text:s,from:o}=i;return o>t&&(s=e.sliceString(t,o)+s,o=t),i.to<r&&(s+=e.sliceString(i.to,r)),Sa.set(e,new Jr(o,s)),new Jr(t,s.slice(t-o,r-o))}}class d0{constructor(e,t,r,i,s){this.text=e,this.to=s,this.done=!1,this.value=f0,this.matchPos=Go(e,i),this.re=new RegExp(t,Yh+(r!=null&&r.ignoreCase?"i":"")),this.test=r==null?void 0:r.test,this.flat=Jr.get(e,i,this.chunkEnd(i+5e3))}chunkEnd(e){return e>=this.to?this.to:this.text.lineAt(e).to}next(){for(;;){let e=this.re.lastIndex=this.matchPos-this.flat.from,t=this.re.exec(this.flat.text);if(t&&!t[0]&&t.index==e&&(this.re.lastIndex=e+1,t=this.re.exec(this.flat.text)),t){let r=this.flat.from+t.index,i=r+t[0].length;if((this.flat.to>=this.to||t.index+t[0].length<=this.flat.text.length-10)&&(!this.test||this.test(r,i,t)))return this.value={from:r,to:i,match:t},this.matchPos=Go(this.text,i+(r==i?1:0)),this}if(this.flat.to==this.to)return this.done=!0,this;this.flat=Jr.get(this.text,this.flat.from,this.chunkEnd(this.flat.from+this.flat.text.length*2))}}}typeof Symbol<"u"&&(u0.prototype[Symbol.iterator]=d0.prototype[Symbol.iterator]=function(){return this});function HP(n){try{return new RegExp(n,Yh),!0}catch{return!1}}function Go(n,e){if(e>=n.length)return e;let t=n.lineAt(e),r;for(;e<t.to&&(r=t.text.charCodeAt(e-t.from))>=56320&&r<57344;)e++;return e}function jc(n){let e=String(n.state.doc.lineAt(n.state.selection.main.head).number),t=xe("input",{class:"cm-textfield",name:"line",value:e}),r=xe("form",{class:"cm-gotoLine",onkeydown:s=>{s.keyCode==27?(s.preventDefault(),n.dispatch({effects:Gi.of(!1)}),n.focus()):s.keyCode==13&&(s.preventDefault(),i())},onsubmit:s=>{s.preventDefault(),i()}},xe("label",n.state.phrase("Go to line"),": ",t)," ",xe("button",{class:"cm-button",type:"submit"},n.state.phrase("go")),xe("button",{name:"close",onclick:()=>{n.dispatch({effects:Gi.of(!1)}),n.focus()},"aria-label":n.state.phrase("close"),type:"button"},["×"]));function i(){let s=/^([+-])?(\d+)?(:\d+)?(%)?$/.exec(t.value);if(!s)return;let{state:o}=n,l=o.doc.lineAt(o.selection.main.head),[,a,h,c,f]=s,u=c?+c.slice(1):0,d=h?+h:l.number;if(h&&f){let m=d/100;a&&(m=m*(a=="-"?-1:1)+l.number/o.doc.lines),d=Math.round(o.doc.lines*m)}else h&&a&&(d=d*(a=="-"?-1:1)+l.number);let p=o.doc.line(Math.max(1,Math.min(o.doc.lines,d))),O=P.cursor(p.from+Math.max(0,Math.min(u,p.length)));n.dispatch({effects:[Gi.of(!1),V.scrollIntoView(O.from,{y:"center"})],selection:O}),n.focus()}return{dom:r}}const Gi=te.define(),$d=Ie.define({create(){return!0},update(n,e){for(let t of e.effects)t.is(Gi)&&(n=t.value);return n},provide:n=>ds.from(n,e=>e?jc:null)}),KP=n=>{let e=us(n,jc);if(!e){let t=[Gi.of(!0)];n.state.field($d,!1)==null&&t.push(te.appendConfig.of([$d,JP])),n.dispatch({effects:t}),e=us(n,jc)}return e&&e.dom.querySelector("input").select(),!0},JP=V.baseTheme({".cm-panel.cm-gotoLine":{padding:"2px 6px 4px",position:"relative","& label":{fontSize:"80%"},"& [name=close]":{position:"absolute",top:"0",bottom:"0",right:"4px",backgroundColor:"inherit",border:"none",font:"inherit",padding:"0"}}}),e2={highlightWordAroundCursor:!1,minSelectionLength:1,maxMatches:100,wholeWords:!1},t2=z.define({combine(n){return wn(n,e2,{highlightWordAroundCursor:(e,t)=>e||t,minSelectionLength:Math.min,maxMatches:Math.min})}});function n2(n){return[l2,o2]}const r2=U.mark({class:"cm-selectionMatch"}),i2=U.mark({class:"cm-selectionMatch cm-selectionMatch-main"});function Td(n,e,t,r){return(t==0||n(e.sliceDoc(t-1,t))!=Le.Word)&&(r==e.doc.length||n(e.sliceDoc(r,r+1))!=Le.Word)}function s2(n,e,t,r){return n(e.sliceDoc(t,t+1))==Le.Word&&n(e.sliceDoc(r-1,r))==Le.Word}const o2=Ye.fromClass(class{constructor(n){this.decorations=this.getDeco(n)}update(n){(n.selectionSet||n.docChanged||n.viewportChanged)&&(this.decorations=this.getDeco(n.view))}getDeco(n){let e=n.state.facet(t2),{state:t}=n,r=t.selection;if(r.ranges.length>1)return U.none;let i=r.main,s,o=null;if(i.empty){if(!e.highlightWordAroundCursor)return U.none;let a=t.wordAt(i.head);if(!a)return U.none;o=t.charCategorizer(i.head),s=t.sliceDoc(a.from,a.to)}else{let a=i.to-i.from;if(a<e.minSelectionLength||a>200)return U.none;if(e.wholeWords){if(s=t.sliceDoc(i.from,i.to),o=t.charCategorizer(i.head),!(Td(o,t,i.from,i.to)&&s2(o,t,i.from,i.to)))return U.none}else if(s=t.sliceDoc(i.from,i.to),!s)return U.none}let l=[];for(let a of n.visibleRanges){let h=new hi(t.doc,s,a.from,a.to);for(;!h.next().done;){let{from:c,to:f}=h.value;if((!o||Td(o,t,c,f))&&(i.empty&&c<=i.from&&f>=i.to?l.push(i2.range(c,f)):(c>=i.to||f<=i.from)&&l.push(r2.range(c,f)),l.length>e.maxMatches))return U.none}}return U.set(l)}},{decorations:n=>n.decorations}),l2=V.baseTheme({".cm-selectionMatch":{backgroundColor:"#99ff7780"},".cm-searchMatch .cm-selectionMatch":{backgroundColor:"transparent"}}),a2=({state:n,dispatch:e})=>{let{selection:t}=n,r=P.create(t.ranges.map(i=>n.wordAt(i.head)||P.cursor(i.head)),t.mainIndex);return r.eq(t)?!1:(e(n.update({selection:r})),!0)};function c2(n,e){let{main:t,ranges:r}=n.selection,i=n.wordAt(t.head),s=i&&i.from==t.from&&i.to==t.to;for(let o=!1,l=new hi(n.doc,e,r[r.length-1].to);;)if(l.next(),l.done){if(o)return null;l=new hi(n.doc,e,0,Math.max(0,r[r.length-1].from-1)),o=!0}else{if(o&&r.some(a=>a.from==l.value.from))continue;if(s){let a=n.wordAt(l.value.from);if(!a||a.from!=l.value.from||a.to!=l.value.to)continue}return l.value}}const h2=({state:n,dispatch:e})=>{let{ranges:t}=n.selection;if(t.some(s=>s.from===s.to))return a2({state:n,dispatch:e});let r=n.sliceDoc(t[0].from,t[0].to);if(n.selection.ranges.some(s=>n.sliceDoc(s.from,s.to)!=r))return!1;let i=c2(n,r);return i?(e(n.update({selection:n.selection.addRange(P.range(i.from,i.to),!1),effects:V.scrollIntoView(i.to)})),!0):!1},mi=z.define({combine(n){return wn(n,{top:!1,caseSensitive:!1,literal:!1,regexp:!1,wholeWord:!1,createPanel:e=>new x2(e),scrollToMatch:e=>V.scrollIntoView(e)})}});class p0{constructor(e){this.search=e.search,this.caseSensitive=!!e.caseSensitive,this.literal=!!e.literal,this.regexp=!!e.regexp,this.replace=e.replace||"",this.valid=!!this.search&&(!this.regexp||HP(this.search)),this.unquoted=this.unquote(this.search),this.wholeWord=!!e.wholeWord}unquote(e){return this.literal?e:e.replace(/\\([nrt\\])/g,(t,r)=>r=="n"?`
`:r=="r"?"\r":r=="t"?"	":"\\")}eq(e){return this.search==e.search&&this.replace==e.replace&&this.caseSensitive==e.caseSensitive&&this.regexp==e.regexp&&this.wholeWord==e.wholeWord}create(){return this.regexp?new p2(this):new u2(this)}getCursor(e,t=0,r){let i=e.doc?e:pe.create({doc:e});return r==null&&(r=i.doc.length),this.regexp?Dr(this,i,t,r):Er(this,i,t,r)}}class O0{constructor(e){this.spec=e}}function Er(n,e,t,r){return new hi(e.doc,n.unquoted,t,r,n.caseSensitive?void 0:i=>i.toLowerCase(),n.wholeWord?f2(e.doc,e.charCategorizer(e.selection.main.head)):void 0)}function f2(n,e){return(t,r,i,s)=>((s>t||s+i.length<r)&&(s=Math.max(0,t-2),i=n.sliceString(s,Math.min(n.length,r+2))),(e(Fo(i,t-s))!=Le.Word||e(Ho(i,t-s))!=Le.Word)&&(e(Ho(i,r-s))!=Le.Word||e(Fo(i,r-s))!=Le.Word))}class u2 extends O0{constructor(e){super(e)}nextMatch(e,t,r){let i=Er(this.spec,e,r,e.doc.length).nextOverlapping();if(i.done){let s=Math.min(e.doc.length,t+this.spec.unquoted.length);i=Er(this.spec,e,0,s).nextOverlapping()}return i.done||i.value.from==t&&i.value.to==r?null:i.value}prevMatchInRange(e,t,r){for(let i=r;;){let s=Math.max(t,i-1e4-this.spec.unquoted.length),o=Er(this.spec,e,s,i),l=null;for(;!o.nextOverlapping().done;)l=o.value;if(l)return l;if(s==t)return null;i-=1e4}}prevMatch(e,t,r){let i=this.prevMatchInRange(e,0,t);return i||(i=this.prevMatchInRange(e,Math.max(0,r-this.spec.unquoted.length),e.doc.length)),i&&(i.from!=t||i.to!=r)?i:null}getReplacement(e){return this.spec.unquote(this.spec.replace)}matchAll(e,t){let r=Er(this.spec,e,0,e.doc.length),i=[];for(;!r.next().done;){if(i.length>=t)return null;i.push(r.value)}return i}highlight(e,t,r,i){let s=Er(this.spec,e,Math.max(0,t-this.spec.unquoted.length),Math.min(r+this.spec.unquoted.length,e.doc.length));for(;!s.next().done;)i(s.value.from,s.value.to)}}function Dr(n,e,t,r){return new u0(e.doc,n.search,{ignoreCase:!n.caseSensitive,test:n.wholeWord?d2(e.charCategorizer(e.selection.main.head)):void 0},t,r)}function Fo(n,e){return n.slice(Je(n,e,!1),e)}function Ho(n,e){return n.slice(e,Je(n,e))}function d2(n){return(e,t,r)=>!r[0].length||(n(Fo(r.input,r.index))!=Le.Word||n(Ho(r.input,r.index))!=Le.Word)&&(n(Ho(r.input,r.index+r[0].length))!=Le.Word||n(Fo(r.input,r.index+r[0].length))!=Le.Word)}class p2 extends O0{nextMatch(e,t,r){let i=Dr(this.spec,e,r,e.doc.length).next();return i.done&&(i=Dr(this.spec,e,0,t).next()),i.done?null:i.value}prevMatchInRange(e,t,r){for(let i=1;;i++){let s=Math.max(t,r-i*1e4),o=Dr(this.spec,e,s,r),l=null;for(;!o.next().done;)l=o.value;if(l&&(s==t||l.from>s+10))return l;if(s==t)return null}}prevMatch(e,t,r){return this.prevMatchInRange(e,0,t)||this.prevMatchInRange(e,r,e.doc.length)}getReplacement(e){return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g,(t,r)=>{if(r=="&")return e.match[0];if(r=="$")return"$";for(let i=r.length;i>0;i--){let s=+r.slice(0,i);if(s>0&&s<e.match.length)return e.match[s]+r.slice(i)}return t})}matchAll(e,t){let r=Dr(this.spec,e,0,e.doc.length),i=[];for(;!r.next().done;){if(i.length>=t)return null;i.push(r.value)}return i}highlight(e,t,r,i){let s=Dr(this.spec,e,Math.max(0,t-250),Math.min(r+250,e.doc.length));for(;!s.next().done;)i(s.value.from,s.value.to)}}const gs=te.define(),Wh=te.define(),sr=Ie.define({create(n){return new xa(Yc(n).create(),null)},update(n,e){for(let t of e.effects)t.is(gs)?n=new xa(t.value.create(),n.panel):t.is(Wh)&&(n=new xa(n.query,t.value?Bh:null));return n},provide:n=>ds.from(n,e=>e.panel)});class xa{constructor(e,t){this.query=e,this.panel=t}}const O2=U.mark({class:"cm-searchMatch"}),m2=U.mark({class:"cm-searchMatch cm-searchMatch-selected"}),g2=Ye.fromClass(class{constructor(n){this.view=n,this.decorations=this.highlight(n.state.field(sr))}update(n){let e=n.state.field(sr);(e!=n.startState.field(sr)||n.docChanged||n.selectionSet||n.viewportChanged)&&(this.decorations=this.highlight(e))}highlight({query:n,panel:e}){if(!e||!n.spec.valid)return U.none;let{view:t}=this,r=new qn;for(let i=0,s=t.visibleRanges,o=s.length;i<o;i++){let{from:l,to:a}=s[i];for(;i<o-1&&a>s[i+1].from-2*250;)a=s[++i].to;n.highlight(t.state,l,a,(h,c)=>{let f=t.state.selection.ranges.some(u=>u.from==h&&u.to==c);r.add(h,c,f?m2:O2)})}return r.finish()}},{decorations:n=>n.decorations});function Rs(n){return e=>{let t=e.state.field(sr,!1);return t&&t.query.spec.valid?n(e,t):y0(e)}}const Ko=Rs((n,{query:e})=>{let{to:t}=n.state.selection.main,r=e.nextMatch(n.state,t,t);if(!r)return!1;let i=P.single(r.from,r.to),s=n.state.facet(mi);return n.dispatch({selection:i,effects:[Ih(n,r),s.scrollToMatch(i.main,n)],userEvent:"select.search"}),g0(n),!0}),Jo=Rs((n,{query:e})=>{let{state:t}=n,{from:r}=t.selection.main,i=e.prevMatch(t,r,r);if(!i)return!1;let s=P.single(i.from,i.to),o=n.state.facet(mi);return n.dispatch({selection:s,effects:[Ih(n,i),o.scrollToMatch(s.main,n)],userEvent:"select.search"}),g0(n),!0}),y2=Rs((n,{query:e})=>{let t=e.matchAll(n.state,1e3);return!t||!t.length?!1:(n.dispatch({selection:P.create(t.map(r=>P.range(r.from,r.to))),userEvent:"select.search.matches"}),!0)}),v2=({state:n,dispatch:e})=>{let t=n.selection;if(t.ranges.length>1||t.main.empty)return!1;let{from:r,to:i}=t.main,s=[],o=0;for(let l=new hi(n.doc,n.sliceDoc(r,i));!l.next().done;){if(s.length>1e3)return!1;l.value.from==r&&(o=s.length),s.push(P.range(l.value.from,l.value.to))}return e(n.update({selection:P.create(s,o),userEvent:"select.search.matches"})),!0},Cd=Rs((n,{query:e})=>{let{state:t}=n,{from:r,to:i}=t.selection.main;if(t.readOnly)return!1;let s=e.nextMatch(t,r,r);if(!s)return!1;let o=s,l=[],a,h,c=[];o.from==r&&o.to==i&&(h=t.toText(e.getReplacement(o)),l.push({from:o.from,to:o.to,insert:h}),o=e.nextMatch(t,o.from,o.to),c.push(V.announce.of(t.phrase("replaced match on line $",t.doc.lineAt(r).number)+".")));let f=n.state.changes(l);return o&&(a=P.single(o.from,o.to).map(f),c.push(Ih(n,o)),c.push(t.facet(mi).scrollToMatch(a.main,n))),n.dispatch({changes:f,selection:a,effects:c,userEvent:"input.replace"}),!0}),b2=Rs((n,{query:e})=>{if(n.state.readOnly)return!1;let t=e.matchAll(n.state,1e9).map(i=>{let{from:s,to:o}=i;return{from:s,to:o,insert:e.getReplacement(i)}});if(!t.length)return!1;let r=n.state.phrase("replaced $ matches",t.length)+".";return n.dispatch({changes:t,effects:V.announce.of(r),userEvent:"input.replace.all"}),!0});function Bh(n){return n.state.facet(mi).createPanel(n)}function Yc(n,e){var t,r,i,s,o;let l=n.selection.main,a=l.empty||l.to>l.from+100?"":n.sliceDoc(l.from,l.to);if(e&&!a)return e;let h=n.facet(mi);return new p0({search:((t=e==null?void 0:e.literal)!==null&&t!==void 0?t:h.literal)?a:a.replace(/\n/g,"\\n"),caseSensitive:(r=e==null?void 0:e.caseSensitive)!==null&&r!==void 0?r:h.caseSensitive,literal:(i=e==null?void 0:e.literal)!==null&&i!==void 0?i:h.literal,regexp:(s=e==null?void 0:e.regexp)!==null&&s!==void 0?s:h.regexp,wholeWord:(o=e==null?void 0:e.wholeWord)!==null&&o!==void 0?o:h.wholeWord})}function m0(n){let e=us(n,Bh);return e&&e.dom.querySelector("[main-field]")}function g0(n){let e=m0(n);e&&e==n.root.activeElement&&e.select()}const y0=n=>{let e=n.state.field(sr,!1);if(e&&e.panel){let t=m0(n);if(t&&t!=n.root.activeElement){let r=Yc(n.state,e.query.spec);r.valid&&n.dispatch({effects:gs.of(r)}),t.focus(),t.select()}}else n.dispatch({effects:[Wh.of(!0),e?gs.of(Yc(n.state,e.query.spec)):te.appendConfig.of(w2)]});return!0},v0=n=>{let e=n.state.field(sr,!1);if(!e||!e.panel)return!1;let t=us(n,Bh);return t&&t.dom.contains(n.root.activeElement)&&n.focus(),n.dispatch({effects:Wh.of(!1)}),!0},S2=[{key:"Mod-f",run:y0,scope:"editor search-panel"},{key:"F3",run:Ko,shift:Jo,scope:"editor search-panel",preventDefault:!0},{key:"Mod-g",run:Ko,shift:Jo,scope:"editor search-panel",preventDefault:!0},{key:"Escape",run:v0,scope:"editor search-panel"},{key:"Mod-Shift-l",run:v2},{key:"Mod-Alt-g",run:KP},{key:"Mod-d",run:h2,preventDefault:!0}];class x2{constructor(e){this.view=e;let t=this.query=e.state.field(sr).query.spec;this.commit=this.commit.bind(this),this.searchField=xe("input",{value:t.search,placeholder:Pt(e,"Find"),"aria-label":Pt(e,"Find"),class:"cm-textfield",name:"search",form:"","main-field":"true",onchange:this.commit,onkeyup:this.commit}),this.replaceField=xe("input",{value:t.replace,placeholder:Pt(e,"Replace"),"aria-label":Pt(e,"Replace"),class:"cm-textfield",name:"replace",form:"",onchange:this.commit,onkeyup:this.commit}),this.caseField=xe("input",{type:"checkbox",name:"case",form:"",checked:t.caseSensitive,onchange:this.commit}),this.reField=xe("input",{type:"checkbox",name:"re",form:"",checked:t.regexp,onchange:this.commit}),this.wordField=xe("input",{type:"checkbox",name:"word",form:"",checked:t.wholeWord,onchange:this.commit});function r(i,s,o){return xe("button",{class:"cm-button",name:i,onclick:s,type:"button"},o)}this.dom=xe("div",{onkeydown:i=>this.keydown(i),class:"cm-search"},[this.searchField,r("next",()=>Ko(e),[Pt(e,"next")]),r("prev",()=>Jo(e),[Pt(e,"previous")]),r("select",()=>y2(e),[Pt(e,"all")]),xe("label",null,[this.caseField,Pt(e,"match case")]),xe("label",null,[this.reField,Pt(e,"regexp")]),xe("label",null,[this.wordField,Pt(e,"by word")]),...e.state.readOnly?[]:[xe("br"),this.replaceField,r("replace",()=>Cd(e),[Pt(e,"replace")]),r("replaceAll",()=>b2(e),[Pt(e,"replace all")])],xe("button",{name:"close",onclick:()=>v0(e),"aria-label":Pt(e,"close"),type:"button"},["×"])])}commit(){let e=new p0({search:this.searchField.value,caseSensitive:this.caseField.checked,regexp:this.reField.checked,wholeWord:this.wordField.checked,replace:this.replaceField.value});e.eq(this.query)||(this.query=e,this.view.dispatch({effects:gs.of(e)}))}keydown(e){TQ(this.view,e,"search-panel")?e.preventDefault():e.keyCode==13&&e.target==this.searchField?(e.preventDefault(),(e.shiftKey?Jo:Ko)(this.view)):e.keyCode==13&&e.target==this.replaceField&&(e.preventDefault(),Cd(this.view))}update(e){for(let t of e.transactions)for(let r of t.effects)r.is(gs)&&!r.value.eq(this.query)&&this.setQuery(r.value)}setQuery(e){this.query=e,this.searchField.value=e.search,this.replaceField.value=e.replace,this.caseField.checked=e.caseSensitive,this.reField.checked=e.regexp,this.wordField.checked=e.wholeWord}mount(){this.searchField.select()}get pos(){return 80}get top(){return this.view.state.facet(mi).top}}function Pt(n,e){return n.state.phrase(e)}const ro=30,io=/[\s\.,:;?!]/;function Ih(n,{from:e,to:t}){let r=n.state.doc.lineAt(e),i=n.state.doc.lineAt(t).to,s=Math.max(r.from,e-ro),o=Math.min(i,t+ro),l=n.state.sliceDoc(s,o);if(s!=r.from){for(let a=0;a<ro;a++)if(!io.test(l[a+1])&&io.test(l[a])){l=l.slice(a);break}}if(o!=i){for(let a=l.length-1;a>l.length-ro;a--)if(!io.test(l[a-1])&&io.test(l[a])){l=l.slice(0,a);break}}return V.announce.of(`${n.state.phrase("current match")}. ${l} ${n.state.phrase("on line")} ${r.number}.`)}const Q2=V.baseTheme({".cm-panel.cm-search":{padding:"2px 6px 4px",position:"relative","& [name=close]":{position:"absolute",top:"0",right:"4px",backgroundColor:"inherit",border:"none",font:"inherit",padding:0,margin:0},"& input, & button, & label":{margin:".2em .6em .2em 0"},"& input[type=checkbox]":{marginRight:".2em"},"& label":{fontSize:"80%",whiteSpace:"pre"}},"&light .cm-searchMatch":{backgroundColor:"#ffff0054"},"&dark .cm-searchMatch":{backgroundColor:"#00ffff8a"},"&light .cm-searchMatch-selected":{backgroundColor:"#ff6a0054"},"&dark .cm-searchMatch-selected":{backgroundColor:"#ff00ff8a"}}),w2=[sr,ur.low(g2),Q2];class b0{constructor(e,t,r,i){this.state=e,this.pos=t,this.explicit=r,this.view=i,this.abortListeners=[],this.abortOnDocChange=!1}tokenBefore(e){let t=Ze(this.state).resolveInner(this.pos,-1);for(;t&&e.indexOf(t.name)<0;)t=t.parent;return t?{from:t.from,to:this.pos,text:this.state.sliceDoc(t.from,this.pos),type:t.type}:null}matchBefore(e){let t=this.state.doc.lineAt(this.pos),r=Math.max(t.from,this.pos-250),i=t.text.slice(r-t.from,this.pos-t.from),s=i.search(x0(e,!1));return s<0?null:{from:r+s,to:this.pos,text:i.slice(s)}}get aborted(){return this.abortListeners==null}addEventListener(e,t,r){e=="abort"&&this.abortListeners&&(this.abortListeners.push(t),r&&r.onDocChange&&(this.abortOnDocChange=!0))}}function _d(n){let e=Object.keys(n).join(""),t=/\w/.test(e);return t&&(e=e.replace(/\w/g,"")),`[${t?"\\w":""}${e.replace(/[^\w\s]/g,"\\$&")}]`}function k2(n){let e=Object.create(null),t=Object.create(null);for(let{label:i}of n){e[i[0]]=!0;for(let s=1;s<i.length;s++)t[i[s]]=!0}let r=_d(e)+_d(t)+"*$";return[new RegExp("^"+r),new RegExp(r)]}function S0(n){let e=n.map(i=>typeof i=="string"?{label:i}:i),[t,r]=e.every(i=>/^\w+$/.test(i.label))?[/\w*$/,/\w+$/]:k2(e);return i=>{let s=i.matchBefore(r);return s||i.explicit?{from:s?s.from:i.pos,options:e,validFor:t}:null}}function P2(n,e){return t=>{for(let r=Ze(t.state).resolveInner(t.pos,-1);r;r=r.parent){if(n.indexOf(r.name)>-1)return null;if(r.type.isTop)break}return e(t)}}class Ld{constructor(e,t,r,i){this.completion=e,this.source=t,this.match=r,this.score=i}}function wr(n){return n.selection.main.from}function x0(n,e){var t;let{source:r}=n,i=e&&r[0]!="^",s=r[r.length-1]!="$";return!i&&!s?n:new RegExp(`${i?"^":""}(?:${r})${s?"$":""}`,(t=n.flags)!==null&&t!==void 0?t:n.ignoreCase?"i":"")}const Nh=Wn.define();function $2(n,e,t,r){let{main:i}=n.selection,s=t-i.from,o=r-i.from;return Object.assign(Object.assign({},n.changeByRange(l=>{if(l!=i&&t!=r&&n.sliceDoc(l.from+s,l.from+o)!=n.sliceDoc(t,r))return{range:l};let a=n.toText(e);return{changes:{from:l.from+s,to:r==i.from?l.to:l.from+o,insert:a},range:P.cursor(l.from+s+a.length)}})),{scrollIntoView:!0,userEvent:"input.complete"})}const Rd=new WeakMap;function T2(n){if(!Array.isArray(n))return n;let e=Rd.get(n);return e||Rd.set(n,e=S0(n)),e}const el=te.define(),ys=te.define();class C2{constructor(e){this.pattern=e,this.chars=[],this.folded=[],this.any=[],this.precise=[],this.byWord=[],this.score=0,this.matched=[];for(let t=0;t<e.length;){let r=yt(e,t),i=On(r);this.chars.push(r);let s=e.slice(t,t+i),o=s.toUpperCase();this.folded.push(yt(o==s?s.toLowerCase():o,0)),t+=i}this.astral=e.length!=this.chars.length}ret(e,t){return this.score=e,this.matched=t,this}match(e){if(this.pattern.length==0)return this.ret(-100,[]);if(e.length<this.pattern.length)return null;let{chars:t,folded:r,any:i,precise:s,byWord:o}=this;if(t.length==1){let S=yt(e,0),Q=On(S),w=Q==e.length?0:-100;if(S!=t[0])if(S==r[0])w+=-200;else return null;return this.ret(w,[0,Q])}let l=e.indexOf(this.pattern);if(l==0)return this.ret(e.length==this.pattern.length?0:-100,[0,this.pattern.length]);let a=t.length,h=0;if(l<0){for(let S=0,Q=Math.min(e.length,200);S<Q&&h<a;){let w=yt(e,S);(w==t[h]||w==r[h])&&(i[h++]=S),S+=On(w)}if(h<a)return null}let c=0,f=0,u=!1,d=0,p=-1,O=-1,m=/[a-z]/.test(e),y=!0;for(let S=0,Q=Math.min(e.length,200),w=0;S<Q&&f<a;){let k=yt(e,S);l<0&&(c<a&&k==t[c]&&(s[c++]=S),d<a&&(k==t[d]||k==r[d]?(d==0&&(p=S),O=S+1,d++):d=0));let R,L=k<255?k>=48&&k<=57||k>=97&&k<=122?2:k>=65&&k<=90?1:0:(R=gh(k))!=R.toLowerCase()?1:R!=R.toUpperCase()?2:0;(!S||L==1&&m||w==0&&L!=0)&&(t[f]==k||r[f]==k&&(u=!0)?o[f++]=S:o.length&&(y=!1)),w=L,S+=On(k)}return f==a&&o[0]==0&&y?this.result(-100+(u?-200:0),o,e):d==a&&p==0?this.ret(-200-e.length+(O==e.length?0:-100),[0,O]):l>-1?this.ret(-700-e.length,[l,l+this.pattern.length]):d==a?this.ret(-900-e.length,[p,O]):f==a?this.result(-100+(u?-200:0)+-700+(y?0:-1100),o,e):t.length==2?null:this.result((i[0]?-700:0)+-200+-1100,i,e)}result(e,t,r){let i=[],s=0;for(let o of t){let l=o+(this.astral?On(yt(r,o)):1);s&&i[s-1]==o?i[s-1]=l:(i[s++]=o,i[s++]=l)}return this.ret(e-r.length,i)}}class _2{constructor(e){this.pattern=e,this.matched=[],this.score=0,this.folded=e.toLowerCase()}match(e){if(e.length<this.pattern.length)return null;let t=e.slice(0,this.pattern.length),r=t==this.pattern?0:t.toLowerCase()==this.folded?-200:null;return r==null?null:(this.matched=[0,t.length],this.score=r+(e.length==this.pattern.length?0:-100),this)}}const Be=z.define({combine(n){return wn(n,{activateOnTyping:!0,activateOnCompletion:()=>!1,activateOnTypingDelay:100,selectOnOpen:!0,override:null,closeOnBlur:!0,maxRenderedOptions:100,defaultKeymap:!0,tooltipClass:()=>"",optionClass:()=>"",aboveCursor:!1,icons:!0,addToOptions:[],positionInfo:L2,filterStrict:!1,compareCompletions:(e,t)=>e.label.localeCompare(t.label),interactionDelay:75,updateSyncTime:100},{defaultKeymap:(e,t)=>e&&t,closeOnBlur:(e,t)=>e&&t,icons:(e,t)=>e&&t,tooltipClass:(e,t)=>r=>Md(e(r),t(r)),optionClass:(e,t)=>r=>Md(e(r),t(r)),addToOptions:(e,t)=>e.concat(t),filterStrict:(e,t)=>e||t})}});function Md(n,e){return n?e?n+" "+e:n:e}function L2(n,e,t,r,i,s){let o=n.textDirection==_e.RTL,l=o,a=!1,h="top",c,f,u=e.left-i.left,d=i.right-e.right,p=r.right-r.left,O=r.bottom-r.top;if(l&&u<Math.min(p,d)?l=!1:!l&&d<Math.min(p,u)&&(l=!0),p<=(l?u:d))c=Math.max(i.top,Math.min(t.top,i.bottom-O))-e.top,f=Math.min(400,l?u:d);else{a=!0,f=Math.min(400,(o?e.right:i.right-e.left)-30);let S=i.bottom-e.bottom;S>=O||S>e.top?c=t.bottom-e.top:(h="bottom",c=e.bottom-t.top)}let m=(e.bottom-e.top)/s.offsetHeight,y=(e.right-e.left)/s.offsetWidth;return{style:`${h}: ${c/m}px; max-width: ${f/y}px`,class:"cm-completionInfo-"+(a?o?"left-narrow":"right-narrow":l?"left":"right")}}function R2(n){let e=n.addToOptions.slice();return n.icons&&e.push({render(t){let r=document.createElement("div");return r.classList.add("cm-completionIcon"),t.type&&r.classList.add(...t.type.split(/\s+/g).map(i=>"cm-completionIcon-"+i)),r.setAttribute("aria-hidden","true"),r},position:20}),e.push({render(t,r,i,s){let o=document.createElement("span");o.className="cm-completionLabel";let l=t.displayLabel||t.label,a=0;for(let h=0;h<s.length;){let c=s[h++],f=s[h++];c>a&&o.appendChild(document.createTextNode(l.slice(a,c)));let u=o.appendChild(document.createElement("span"));u.appendChild(document.createTextNode(l.slice(c,f))),u.className="cm-completionMatchedText",a=f}return a<l.length&&o.appendChild(document.createTextNode(l.slice(a))),o},position:50},{render(t){if(!t.detail)return null;let r=document.createElement("span");return r.className="cm-completionDetail",r.textContent=t.detail,r},position:80}),e.sort((t,r)=>t.position-r.position).map(t=>t.render)}function Qa(n,e,t){if(n<=t)return{from:0,to:n};if(e<0&&(e=0),e<=n>>1){let i=Math.floor(e/t);return{from:i*t,to:(i+1)*t}}let r=Math.floor((n-e)/t);return{from:n-(r+1)*t,to:n-r*t}}class M2{constructor(e,t,r){this.view=e,this.stateField=t,this.applyCompletion=r,this.info=null,this.infoDestroy=null,this.placeInfoReq={read:()=>this.measureInfo(),write:a=>this.placeInfo(a),key:this},this.space=null,this.currentClass="";let i=e.state.field(t),{options:s,selected:o}=i.open,l=e.state.facet(Be);this.optionContent=R2(l),this.optionClass=l.optionClass,this.tooltipClass=l.tooltipClass,this.range=Qa(s.length,o,l.maxRenderedOptions),this.dom=document.createElement("div"),this.dom.className="cm-tooltip-autocomplete",this.updateTooltipClass(e.state),this.dom.addEventListener("mousedown",a=>{let{options:h}=e.state.field(t).open;for(let c=a.target,f;c&&c!=this.dom;c=c.parentNode)if(c.nodeName=="LI"&&(f=/-(\d+)$/.exec(c.id))&&+f[1]<h.length){this.applyCompletion(e,h[+f[1]]),a.preventDefault();return}}),this.dom.addEventListener("focusout",a=>{let h=e.state.field(this.stateField,!1);h&&h.tooltip&&e.state.facet(Be).closeOnBlur&&a.relatedTarget!=e.contentDOM&&e.dispatch({effects:ys.of(null)})}),this.showOptions(s,i.id)}mount(){this.updateSel()}showOptions(e,t){this.list&&this.list.remove(),this.list=this.dom.appendChild(this.createListBox(e,t,this.range)),this.list.addEventListener("scroll",()=>{this.info&&this.view.requestMeasure(this.placeInfoReq)})}update(e){var t;let r=e.state.field(this.stateField),i=e.startState.field(this.stateField);if(this.updateTooltipClass(e.state),r!=i){let{options:s,selected:o,disabled:l}=r.open;(!i.open||i.open.options!=s)&&(this.range=Qa(s.length,o,e.state.facet(Be).maxRenderedOptions),this.showOptions(s,r.id)),this.updateSel(),l!=((t=i.open)===null||t===void 0?void 0:t.disabled)&&this.dom.classList.toggle("cm-tooltip-autocomplete-disabled",!!l)}}updateTooltipClass(e){let t=this.tooltipClass(e);if(t!=this.currentClass){for(let r of this.currentClass.split(" "))r&&this.dom.classList.remove(r);for(let r of t.split(" "))r&&this.dom.classList.add(r);this.currentClass=t}}positioned(e){this.space=e,this.info&&this.view.requestMeasure(this.placeInfoReq)}updateSel(){let e=this.view.state.field(this.stateField),t=e.open;if((t.selected>-1&&t.selected<this.range.from||t.selected>=this.range.to)&&(this.range=Qa(t.options.length,t.selected,this.view.state.facet(Be).maxRenderedOptions),this.showOptions(t.options,e.id)),this.updateSelectedOption(t.selected)){this.destroyInfo();let{completion:r}=t.options[t.selected],{info:i}=r;if(!i)return;let s=typeof i=="string"?document.createTextNode(i):i(r);if(!s)return;"then"in s?s.then(o=>{o&&this.view.state.field(this.stateField,!1)==e&&this.addInfoPane(o,r)}).catch(o=>xt(this.view.state,o,"completion info")):this.addInfoPane(s,r)}}addInfoPane(e,t){this.destroyInfo();let r=this.info=document.createElement("div");if(r.className="cm-tooltip cm-completionInfo",e.nodeType!=null)r.appendChild(e),this.infoDestroy=null;else{let{dom:i,destroy:s}=e;r.appendChild(i),this.infoDestroy=s||null}this.dom.appendChild(r),this.view.requestMeasure(this.placeInfoReq)}updateSelectedOption(e){let t=null;for(let r=this.list.firstChild,i=this.range.from;r;r=r.nextSibling,i++)r.nodeName!="LI"||!r.id?i--:i==e?r.hasAttribute("aria-selected")||(r.setAttribute("aria-selected","true"),t=r):r.hasAttribute("aria-selected")&&r.removeAttribute("aria-selected");return t&&Z2(this.list,t),t}measureInfo(){let e=this.dom.querySelector("[aria-selected]");if(!e||!this.info)return null;let t=this.dom.getBoundingClientRect(),r=this.info.getBoundingClientRect(),i=e.getBoundingClientRect(),s=this.space;if(!s){let o=this.dom.ownerDocument.documentElement;s={left:0,top:0,right:o.clientWidth,bottom:o.clientHeight}}return i.top>Math.min(s.bottom,t.bottom)-10||i.bottom<Math.max(s.top,t.top)+10?null:this.view.state.facet(Be).positionInfo(this.view,t,i,r,s,this.dom)}placeInfo(e){this.info&&(e?(e.style&&(this.info.style.cssText=e.style),this.info.className="cm-tooltip cm-completionInfo "+(e.class||"")):this.info.style.cssText="top: -1e6px")}createListBox(e,t,r){const i=document.createElement("ul");i.id=t,i.setAttribute("role","listbox"),i.setAttribute("aria-expanded","true"),i.setAttribute("aria-label",this.view.state.phrase("Completions")),i.addEventListener("mousedown",o=>{o.target==i&&o.preventDefault()});let s=null;for(let o=r.from;o<r.to;o++){let{completion:l,match:a}=e[o],{section:h}=l;if(h){let u=typeof h=="string"?h:h.name;if(u!=s&&(o>r.from||r.from==0))if(s=u,typeof h!="string"&&h.header)i.appendChild(h.header(h));else{let d=i.appendChild(document.createElement("completion-section"));d.textContent=u}}const c=i.appendChild(document.createElement("li"));c.id=t+"-"+o,c.setAttribute("role","option");let f=this.optionClass(l);f&&(c.className=f);for(let u of this.optionContent){let d=u(l,this.view.state,this.view,a);d&&c.appendChild(d)}}return r.from&&i.classList.add("cm-completionListIncompleteTop"),r.to<e.length&&i.classList.add("cm-completionListIncompleteBottom"),i}destroyInfo(){this.info&&(this.infoDestroy&&this.infoDestroy(),this.info.remove(),this.info=null)}destroy(){this.destroyInfo()}}function A2(n,e){return t=>new M2(t,n,e)}function Z2(n,e){let t=n.getBoundingClientRect(),r=e.getBoundingClientRect(),i=t.height/n.offsetHeight;r.top<t.top?n.scrollTop-=(t.top-r.top)/i:r.bottom>t.bottom&&(n.scrollTop+=(r.bottom-t.bottom)/i)}function Ad(n){return(n.boost||0)*100+(n.apply?10:0)+(n.info?5:0)+(n.type?1:0)}function X2(n,e){let t=[],r=null,i=h=>{t.push(h);let{section:c}=h.completion;if(c){r||(r=[]);let f=typeof c=="string"?c:c.name;r.some(u=>u.name==f)||r.push(typeof c=="string"?{name:f}:c)}},s=e.facet(Be);for(let h of n)if(h.hasResult()){let c=h.result.getMatch;if(h.result.filter===!1)for(let f of h.result.options)i(new Ld(f,h.source,c?c(f):[],1e9-t.length));else{let f=e.sliceDoc(h.from,h.to),u,d=s.filterStrict?new _2(f):new C2(f);for(let p of h.result.options)if(u=d.match(p.label)){let O=p.displayLabel?c?c(p,u.matched):[]:u.matched;i(new Ld(p,h.source,O,u.score+(p.boost||0)))}}}if(r){let h=Object.create(null),c=0,f=(u,d)=>{var p,O;return((p=u.rank)!==null&&p!==void 0?p:1e9)-((O=d.rank)!==null&&O!==void 0?O:1e9)||(u.name<d.name?-1:1)};for(let u of r.sort(f))c-=1e5,h[u.name]=c;for(let u of t){let{section:d}=u.completion;d&&(u.score+=h[typeof d=="string"?d:d.name])}}let o=[],l=null,a=s.compareCompletions;for(let h of t.sort((c,f)=>f.score-c.score||a(c.completion,f.completion))){let c=h.completion;!l||l.label!=c.label||l.detail!=c.detail||l.type!=null&&c.type!=null&&l.type!=c.type||l.apply!=c.apply||l.boost!=c.boost?o.push(h):Ad(h.completion)>Ad(l)&&(o[o.length-1]=h),l=h.completion}return o}class jr{constructor(e,t,r,i,s,o){this.options=e,this.attrs=t,this.tooltip=r,this.timestamp=i,this.selected=s,this.disabled=o}setSelected(e,t){return e==this.selected||e>=this.options.length?this:new jr(this.options,Zd(t,e),this.tooltip,this.timestamp,e,this.disabled)}static build(e,t,r,i,s,o){if(i&&!o&&e.some(h=>h.isPending))return i.setDisabled();let l=X2(e,t);if(!l.length)return i&&e.some(h=>h.isPending)?i.setDisabled():null;let a=t.facet(Be).selectOnOpen?0:-1;if(i&&i.selected!=a&&i.selected!=-1){let h=i.options[i.selected].completion;for(let c=0;c<l.length;c++)if(l[c].completion==h){a=c;break}}return new jr(l,Zd(r,a),{pos:e.reduce((h,c)=>c.hasResult()?Math.min(h,c.from):h,1e8),create:j2,above:s.aboveCursor},i?i.timestamp:Date.now(),a,!1)}map(e){return new jr(this.options,this.attrs,Object.assign(Object.assign({},this.tooltip),{pos:e.mapPos(this.tooltip.pos)}),this.timestamp,this.selected,this.disabled)}setDisabled(){return new jr(this.options,this.attrs,this.tooltip,this.timestamp,this.selected,!0)}}class tl{constructor(e,t,r){this.active=e,this.id=t,this.open=r}static start(){return new tl(V2,"cm-ac-"+Math.floor(Math.random()*2e6).toString(36),null)}update(e){let{state:t}=e,r=t.facet(Be),s=(r.override||t.languageDataAt("autocomplete",wr(t)).map(T2)).map(a=>(this.active.find(c=>c.source==a)||new qt(a,this.active.some(c=>c.state!=0)?1:0)).update(e,r));s.length==this.active.length&&s.every((a,h)=>a==this.active[h])&&(s=this.active);let o=this.open,l=e.effects.some(a=>a.is(Uh));o&&e.docChanged&&(o=o.map(e.changes)),e.selection||s.some(a=>a.hasResult()&&e.changes.touchesRange(a.from,a.to))||!E2(s,this.active)||l?o=jr.build(s,t,this.id,o,r,l):o&&o.disabled&&!s.some(a=>a.isPending)&&(o=null),!o&&s.every(a=>!a.isPending)&&s.some(a=>a.hasResult())&&(s=s.map(a=>a.hasResult()?new qt(a.source,0):a));for(let a of e.effects)a.is(w0)&&(o=o&&o.setSelected(a.value,this.id));return s==this.active&&o==this.open?this:new tl(s,this.id,o)}get tooltip(){return this.open?this.open.tooltip:null}get attrs(){return this.open?this.open.attrs:this.active.length?D2:q2}}function E2(n,e){if(n==e)return!0;for(let t=0,r=0;;){for(;t<n.length&&!n[t].hasResult();)t++;for(;r<e.length&&!e[r].hasResult();)r++;let i=t==n.length,s=r==e.length;if(i||s)return i==s;if(n[t++].result!=e[r++].result)return!1}}const D2={"aria-autocomplete":"list"},q2={};function Zd(n,e){let t={"aria-autocomplete":"list","aria-haspopup":"listbox","aria-controls":n};return e>-1&&(t["aria-activedescendant"]=n+"-"+e),t}const V2=[];function Q0(n,e){if(n.isUserEvent("input.complete")){let r=n.annotation(Nh);if(r&&e.activateOnCompletion(r))return 12}let t=n.isUserEvent("input.type");return t&&e.activateOnTyping?5:t?1:n.isUserEvent("delete.backward")?2:n.selection?8:n.docChanged?16:0}class qt{constructor(e,t,r=!1){this.source=e,this.state=t,this.explicit=r}hasResult(){return!1}get isPending(){return this.state==1}update(e,t){let r=Q0(e,t),i=this;(r&8||r&16&&this.touches(e))&&(i=new qt(i.source,0)),r&4&&i.state==0&&(i=new qt(this.source,1)),i=i.updateFor(e,r);for(let s of e.effects)if(s.is(el))i=new qt(i.source,1,s.value);else if(s.is(ys))i=new qt(i.source,0);else if(s.is(Uh))for(let o of s.value)o.source==i.source&&(i=o);return i}updateFor(e,t){return this.map(e.changes)}map(e){return this}touches(e){return e.changes.touchesRange(wr(e.state))}}class ei extends qt{constructor(e,t,r,i,s,o){super(e,3,t),this.limit=r,this.result=i,this.from=s,this.to=o}hasResult(){return!0}updateFor(e,t){var r;if(!(t&3))return this.map(e.changes);let i=this.result;i.map&&!e.changes.empty&&(i=i.map(i,e.changes));let s=e.changes.mapPos(this.from),o=e.changes.mapPos(this.to,1),l=wr(e.state);if(l>o||!i||t&2&&(wr(e.startState)==this.from||l<this.limit))return new qt(this.source,t&4?1:0);let a=e.changes.mapPos(this.limit);return z2(i.validFor,e.state,s,o)?new ei(this.source,this.explicit,a,i,s,o):i.update&&(i=i.update(i,s,o,new b0(e.state,l,!1)))?new ei(this.source,this.explicit,a,i,i.from,(r=i.to)!==null&&r!==void 0?r:wr(e.state)):new qt(this.source,1,this.explicit)}map(e){return e.empty?this:(this.result.map?this.result.map(this.result,e):this.result)?new ei(this.source,this.explicit,e.mapPos(this.limit),this.result,e.mapPos(this.from),e.mapPos(this.to,1)):new qt(this.source,0)}touches(e){return e.changes.touchesRange(this.from,this.to)}}function z2(n,e,t,r){if(!n)return!1;let i=e.sliceDoc(t,r);return typeof n=="function"?n(i,t,r,e):x0(n,!0).test(i)}const Uh=te.define({map(n,e){return n.map(t=>t.map(e))}}),w0=te.define(),bt=Ie.define({create(){return tl.start()},update(n,e){return n.update(e)},provide:n=>[Rh.from(n,e=>e.tooltip),V.contentAttributes.from(n,e=>e.attrs)]});function Gh(n,e){const t=e.completion.apply||e.completion.label;let r=n.state.field(bt).active.find(i=>i.source==e.source);return r instanceof ei?(typeof t=="string"?n.dispatch(Object.assign(Object.assign({},$2(n.state,t,r.from,r.to)),{annotations:Nh.of(e.completion)})):t(n,e.completion,r.from,r.to),!0):!1}const j2=A2(bt,Gh);function so(n,e="option"){return t=>{let r=t.state.field(bt,!1);if(!r||!r.open||r.open.disabled||Date.now()-r.open.timestamp<t.state.facet(Be).interactionDelay)return!1;let i=1,s;e=="page"&&(s=og(t,r.open.tooltip))&&(i=Math.max(2,Math.floor(s.dom.offsetHeight/s.dom.querySelector("li").offsetHeight)-1));let{length:o}=r.open.options,l=r.open.selected>-1?r.open.selected+i*(n?1:-1):n?0:o-1;return l<0?l=e=="page"?0:o-1:l>=o&&(l=e=="page"?o-1:0),t.dispatch({effects:w0.of(l)}),!0}}const Y2=n=>{let e=n.state.field(bt,!1);return n.state.readOnly||!e||!e.open||e.open.selected<0||e.open.disabled||Date.now()-e.open.timestamp<n.state.facet(Be).interactionDelay?!1:Gh(n,e.open.options[e.open.selected])},Xd=n=>n.state.field(bt,!1)?(n.dispatch({effects:el.of(!0)}),!0):!1,W2=n=>{let e=n.state.field(bt,!1);return!e||!e.active.some(t=>t.state!=0)?!1:(n.dispatch({effects:ys.of(null)}),!0)};class B2{constructor(e,t){this.active=e,this.context=t,this.time=Date.now(),this.updates=[],this.done=void 0}}const I2=50,N2=1e3,U2=Ye.fromClass(class{constructor(n){this.view=n,this.debounceUpdate=-1,this.running=[],this.debounceAccept=-1,this.pendingStart=!1,this.composing=0;for(let e of n.state.field(bt).active)e.isPending&&this.startQuery(e)}update(n){let e=n.state.field(bt),t=n.state.facet(Be);if(!n.selectionSet&&!n.docChanged&&n.startState.field(bt)==e)return;let r=n.transactions.some(s=>{let o=Q0(s,t);return o&8||(s.selection||s.docChanged)&&!(o&3)});for(let s=0;s<this.running.length;s++){let o=this.running[s];if(r||o.context.abortOnDocChange&&n.docChanged||o.updates.length+n.transactions.length>I2&&Date.now()-o.time>N2){for(let l of o.context.abortListeners)try{l()}catch(a){xt(this.view.state,a)}o.context.abortListeners=null,this.running.splice(s--,1)}else o.updates.push(...n.transactions)}this.debounceUpdate>-1&&clearTimeout(this.debounceUpdate),n.transactions.some(s=>s.effects.some(o=>o.is(el)))&&(this.pendingStart=!0);let i=this.pendingStart?50:t.activateOnTypingDelay;if(this.debounceUpdate=e.active.some(s=>s.isPending&&!this.running.some(o=>o.active.source==s.source))?setTimeout(()=>this.startUpdate(),i):-1,this.composing!=0)for(let s of n.transactions)s.isUserEvent("input.type")?this.composing=2:this.composing==2&&s.selection&&(this.composing=3)}startUpdate(){this.debounceUpdate=-1,this.pendingStart=!1;let{state:n}=this.view,e=n.field(bt);for(let t of e.active)t.isPending&&!this.running.some(r=>r.active.source==t.source)&&this.startQuery(t);this.running.length&&e.open&&e.open.disabled&&(this.debounceAccept=setTimeout(()=>this.accept(),this.view.state.facet(Be).updateSyncTime))}startQuery(n){let{state:e}=this.view,t=wr(e),r=new b0(e,t,n.explicit,this.view),i=new B2(n,r);this.running.push(i),Promise.resolve(n.source(r)).then(s=>{i.context.aborted||(i.done=s||null,this.scheduleAccept())},s=>{this.view.dispatch({effects:ys.of(null)}),xt(this.view.state,s)})}scheduleAccept(){this.running.every(n=>n.done!==void 0)?this.accept():this.debounceAccept<0&&(this.debounceAccept=setTimeout(()=>this.accept(),this.view.state.facet(Be).updateSyncTime))}accept(){var n;this.debounceAccept>-1&&clearTimeout(this.debounceAccept),this.debounceAccept=-1;let e=[],t=this.view.state.facet(Be),r=this.view.state.field(bt);for(let i=0;i<this.running.length;i++){let s=this.running[i];if(s.done===void 0)continue;if(this.running.splice(i--,1),s.done){let l=wr(s.updates.length?s.updates[0].startState:this.view.state),a=Math.min(l,s.done.from+(s.active.explicit?0:1)),h=new ei(s.active.source,s.active.explicit,a,s.done,s.done.from,(n=s.done.to)!==null&&n!==void 0?n:l);for(let c of s.updates)h=h.update(c,t);if(h.hasResult()){e.push(h);continue}}let o=r.active.find(l=>l.source==s.active.source);if(o&&o.isPending)if(s.done==null){let l=new qt(s.active.source,0);for(let a of s.updates)l=l.update(a,t);l.isPending||e.push(l)}else this.startQuery(o)}(e.length||r.open&&r.open.disabled)&&this.view.dispatch({effects:Uh.of(e)})}},{eventHandlers:{blur(n){let e=this.view.state.field(bt,!1);if(e&&e.tooltip&&this.view.state.facet(Be).closeOnBlur){let t=e.open&&og(this.view,e.open.tooltip);(!t||!t.dom.contains(n.relatedTarget))&&setTimeout(()=>this.view.dispatch({effects:ys.of(null)}),10)}},compositionstart(){this.composing=1},compositionend(){this.composing==3&&setTimeout(()=>this.view.dispatch({effects:el.of(!1)}),20),this.composing=0}}}),G2=typeof navigator=="object"&&/Win/.test(navigator.platform),F2=ur.highest(V.domEventHandlers({keydown(n,e){let t=e.state.field(bt,!1);if(!t||!t.open||t.open.disabled||t.open.selected<0||n.key.length>1||n.ctrlKey&&!(G2&&n.altKey)||n.metaKey)return!1;let r=t.open.options[t.open.selected],i=t.active.find(o=>o.source==r.source),s=r.completion.commitCharacters||i.result.commitCharacters;return s&&s.indexOf(n.key)>-1&&Gh(e,r),!1}})),k0=V.baseTheme({".cm-tooltip.cm-tooltip-autocomplete":{"& > ul":{fontFamily:"monospace",whiteSpace:"nowrap",overflow:"hidden auto",maxWidth_fallback:"700px",maxWidth:"min(700px, 95vw)",minWidth:"250px",maxHeight:"10em",height:"100%",listStyle:"none",margin:0,padding:0,"& > li, & > completion-section":{padding:"1px 3px",lineHeight:1.2},"& > li":{overflowX:"hidden",textOverflow:"ellipsis",cursor:"pointer"},"& > completion-section":{display:"list-item",borderBottom:"1px solid silver",paddingLeft:"0.5em",opacity:.7}}},"&light .cm-tooltip-autocomplete ul li[aria-selected]":{background:"#17c",color:"white"},"&light .cm-tooltip-autocomplete-disabled ul li[aria-selected]":{background:"#777"},"&dark .cm-tooltip-autocomplete ul li[aria-selected]":{background:"#347",color:"white"},"&dark .cm-tooltip-autocomplete-disabled ul li[aria-selected]":{background:"#444"},".cm-completionListIncompleteTop:before, .cm-completionListIncompleteBottom:after":{content:'"···"',opacity:.5,display:"block",textAlign:"center"},".cm-tooltip.cm-completionInfo":{position:"absolute",padding:"3px 9px",width:"max-content",maxWidth:"400px",boxSizing:"border-box",whiteSpace:"pre-line"},".cm-completionInfo.cm-completionInfo-left":{right:"100%"},".cm-completionInfo.cm-completionInfo-right":{left:"100%"},".cm-completionInfo.cm-completionInfo-left-narrow":{right:"30px"},".cm-completionInfo.cm-completionInfo-right-narrow":{left:"30px"},"&light .cm-snippetField":{backgroundColor:"#00000022"},"&dark .cm-snippetField":{backgroundColor:"#ffffff22"},".cm-snippetFieldPosition":{verticalAlign:"text-top",width:0,height:"1.15em",display:"inline-block",margin:"0 -0.7px -.7em",borderLeft:"1.4px dotted #888"},".cm-completionMatchedText":{textDecoration:"underline"},".cm-completionDetail":{marginLeft:"0.5em",fontStyle:"italic"},".cm-completionIcon":{fontSize:"90%",width:".8em",display:"inline-block",textAlign:"center",paddingRight:".6em",opacity:"0.6",boxSizing:"content-box"},".cm-completionIcon-function, .cm-completionIcon-method":{"&:after":{content:"'ƒ'"}},".cm-completionIcon-class":{"&:after":{content:"'○'"}},".cm-completionIcon-interface":{"&:after":{content:"'◌'"}},".cm-completionIcon-variable":{"&:after":{content:"'𝑥'"}},".cm-completionIcon-constant":{"&:after":{content:"'𝐶'"}},".cm-completionIcon-type":{"&:after":{content:"'𝑡'"}},".cm-completionIcon-enum":{"&:after":{content:"'∪'"}},".cm-completionIcon-property":{"&:after":{content:"'□'"}},".cm-completionIcon-keyword":{"&:after":{content:"'🔑︎'"}},".cm-completionIcon-namespace":{"&:after":{content:"'▢'"}},".cm-completionIcon-text":{"&:after":{content:"'abc'",fontSize:"50%",verticalAlign:"middle"}}});class H2{constructor(e,t,r,i){this.field=e,this.line=t,this.from=r,this.to=i}}class Fh{constructor(e,t,r){this.field=e,this.from=t,this.to=r}map(e){let t=e.mapPos(this.from,-1,Ke.TrackDel),r=e.mapPos(this.to,1,Ke.TrackDel);return t==null||r==null?null:new Fh(this.field,t,r)}}class Hh{constructor(e,t){this.lines=e,this.fieldPositions=t}instantiate(e,t){let r=[],i=[t],s=e.doc.lineAt(t),o=/^\s*/.exec(s.text)[0];for(let a of this.lines){if(r.length){let h=o,c=/^\t*/.exec(a)[0].length;for(let f=0;f<c;f++)h+=e.facet(Cl);i.push(t+h.length-c),a=h+a.slice(c)}r.push(a),t+=a.length+1}let l=this.fieldPositions.map(a=>new Fh(a.field,i[a.line]+a.from,i[a.line]+a.to));return{text:r,ranges:l}}static parse(e){let t=[],r=[],i=[],s;for(let o of e.split(/\r\n?|\n/)){for(;s=/[#$]\{(?:(\d+)(?::([^}]*))?|((?:\\[{}]|[^}])*))\}/.exec(o);){let l=s[1]?+s[1]:null,a=s[2]||s[3]||"",h=-1,c=a.replace(/\\[{}]/g,f=>f[1]);for(let f=0;f<t.length;f++)(l!=null?t[f].seq==l:c&&t[f].name==c)&&(h=f);if(h<0){let f=0;for(;f<t.length&&(l==null||t[f].seq!=null&&t[f].seq<l);)f++;t.splice(f,0,{seq:l,name:c}),h=f;for(let u of i)u.field>=h&&u.field++}i.push(new H2(h,r.length,s.index,s.index+c.length)),o=o.slice(0,s.index)+a+o.slice(s.index+s[0].length)}o=o.replace(/\\([{}])/g,(l,a,h)=>{for(let c of i)c.line==r.length&&c.from>h&&(c.from--,c.to--);return a}),r.push(o)}return new Hh(r,i)}}let K2=U.widget({widget:new class extends Bn{toDOM(){let n=document.createElement("span");return n.className="cm-snippetFieldPosition",n}ignoreEvent(){return!1}}}),J2=U.mark({class:"cm-snippetField"});class gi{constructor(e,t){this.ranges=e,this.active=t,this.deco=U.set(e.map(r=>(r.from==r.to?K2:J2).range(r.from,r.to)))}map(e){let t=[];for(let r of this.ranges){let i=r.map(e);if(!i)return null;t.push(i)}return new gi(t,this.active)}selectionInsideField(e){return e.ranges.every(t=>this.ranges.some(r=>r.field==this.active&&r.from<=t.from&&r.to>=t.to))}}const Ms=te.define({map(n,e){return n&&n.map(e)}}),e$=te.define(),vs=Ie.define({create(){return null},update(n,e){for(let t of e.effects){if(t.is(Ms))return t.value;if(t.is(e$)&&n)return new gi(n.ranges,t.value)}return n&&e.docChanged&&(n=n.map(e.changes)),n&&e.selection&&!n.selectionInsideField(e.selection)&&(n=null),n},provide:n=>V.decorations.from(n,e=>e?e.deco:U.none)});function Kh(n,e){return P.create(n.filter(t=>t.field==e).map(t=>P.range(t.from,t.to)))}function t$(n){let e=Hh.parse(n);return(t,r,i,s)=>{let{text:o,ranges:l}=e.instantiate(t.state,i),{main:a}=t.state.selection,h={changes:{from:i,to:s==a.from?a.to:s,insert:fe.of(o)},scrollIntoView:!0,annotations:r?[Nh.of(r),ze.userEvent.of("input.complete")]:void 0};if(l.length&&(h.selection=Kh(l,0)),l.some(c=>c.field>0)){let c=new gi(l,0),f=h.effects=[Ms.of(c)];t.state.field(vs,!1)===void 0&&f.push(te.appendConfig.of([vs,o$,l$,k0]))}t.dispatch(t.state.update(h))}}function P0(n){return({state:e,dispatch:t})=>{let r=e.field(vs,!1);if(!r||n<0&&r.active==0)return!1;let i=r.active+n,s=n>0&&!r.ranges.some(o=>o.field==i+n);return t(e.update({selection:Kh(r.ranges,i),effects:Ms.of(s?null:new gi(r.ranges,i)),scrollIntoView:!0})),!0}}const n$=({state:n,dispatch:e})=>n.field(vs,!1)?(e(n.update({effects:Ms.of(null)})),!0):!1,r$=P0(1),i$=P0(-1),s$=[{key:"Tab",run:r$,shift:i$},{key:"Escape",run:n$}],Ed=z.define({combine(n){return n.length?n[0]:s$}}),o$=ur.highest(kl.compute([Ed],n=>n.facet(Ed)));function mt(n,e){return Object.assign(Object.assign({},e),{apply:t$(n)})}const l$=V.domEventHandlers({mousedown(n,e){let t=e.state.field(vs,!1),r;if(!t||(r=e.posAtCoords({x:n.clientX,y:n.clientY}))==null)return!1;let i=t.ranges.find(s=>s.from<=r&&s.to>=r);return!i||i.field==t.active?!1:(e.dispatch({selection:Kh(t.ranges,i.field),effects:Ms.of(t.ranges.some(s=>s.field>i.field)?new gi(t.ranges,i.field):null),scrollIntoView:!0}),!0)}}),bs={brackets:["(","[","{","'",'"'],before:")]}:;>",stringPrefixes:[]},Sr=te.define({map(n,e){let t=e.mapPos(n,-1,Ke.TrackAfter);return t??void 0}}),Jh=new class extends kr{};Jh.startSide=1;Jh.endSide=-1;const $0=Ie.define({create(){return de.empty},update(n,e){if(n=n.map(e.changes),e.selection){let t=e.state.doc.lineAt(e.selection.main.head);n=n.update({filter:r=>r>=t.from&&r<=t.to})}for(let t of e.effects)t.is(Sr)&&(n=n.update({add:[Jh.range(t.value,t.value+1)]}));return n}});function a$(){return[h$,$0]}const wa="()[]{}<>«»»«［］｛｝";function T0(n){for(let e=0;e<wa.length;e+=2)if(wa.charCodeAt(e)==n)return wa.charAt(e+1);return gh(n<128?n:n+1)}function C0(n,e){return n.languageDataAt("closeBrackets",e)[0]||bs}const c$=typeof navigator=="object"&&/Android\b/.test(navigator.userAgent),h$=V.inputHandler.of((n,e,t,r)=>{if((c$?n.composing:n.compositionStarted)||n.state.readOnly)return!1;let i=n.state.selection.main;if(r.length>2||r.length==2&&On(yt(r,0))==1||e!=i.from||t!=i.to)return!1;let s=d$(n.state,r);return s?(n.dispatch(s),!0):!1}),f$=({state:n,dispatch:e})=>{if(n.readOnly)return!1;let r=C0(n,n.selection.main.head).brackets||bs.brackets,i=null,s=n.changeByRange(o=>{if(o.empty){let l=p$(n.doc,o.head);for(let a of r)if(a==l&&ql(n.doc,o.head)==T0(yt(a,0)))return{changes:{from:o.head-a.length,to:o.head+a.length},range:P.cursor(o.head-a.length)}}return{range:i=o}});return i||e(n.update(s,{scrollIntoView:!0,userEvent:"delete.backward"})),!i},u$=[{key:"Backspace",run:f$}];function d$(n,e){let t=C0(n,n.selection.main.head),r=t.brackets||bs.brackets;for(let i of r){let s=T0(yt(i,0));if(e==i)return s==i?g$(n,i,r.indexOf(i+i+i)>-1,t):O$(n,i,s,t.before||bs.before);if(e==s&&_0(n,n.selection.main.from))return m$(n,i,s)}return null}function _0(n,e){let t=!1;return n.field($0).between(0,n.doc.length,r=>{r==e&&(t=!0)}),t}function ql(n,e){let t=n.sliceString(e,e+2);return t.slice(0,On(yt(t,0)))}function p$(n,e){let t=n.sliceString(e-2,e);return On(yt(t,0))==t.length?t:t.slice(1)}function O$(n,e,t,r){let i=null,s=n.changeByRange(o=>{if(!o.empty)return{changes:[{insert:e,from:o.from},{insert:t,from:o.to}],effects:Sr.of(o.to+e.length),range:P.range(o.anchor+e.length,o.head+e.length)};let l=ql(n.doc,o.head);return!l||/\s/.test(l)||r.indexOf(l)>-1?{changes:{insert:e+t,from:o.head},effects:Sr.of(o.head+e.length),range:P.cursor(o.head+e.length)}:{range:i=o}});return i?null:n.update(s,{scrollIntoView:!0,userEvent:"input.type"})}function m$(n,e,t){let r=null,i=n.changeByRange(s=>s.empty&&ql(n.doc,s.head)==t?{changes:{from:s.head,to:s.head+t.length,insert:t},range:P.cursor(s.head+t.length)}:r={range:s});return r?null:n.update(i,{scrollIntoView:!0,userEvent:"input.type"})}function g$(n,e,t,r){let i=r.stringPrefixes||bs.stringPrefixes,s=null,o=n.changeByRange(l=>{if(!l.empty)return{changes:[{insert:e,from:l.from},{insert:e,from:l.to}],effects:Sr.of(l.to+e.length),range:P.range(l.anchor+e.length,l.head+e.length)};let a=l.head,h=ql(n.doc,a),c;if(h==e){if(Dd(n,a))return{changes:{insert:e+e,from:a},effects:Sr.of(a+e.length),range:P.cursor(a+e.length)};if(_0(n,a)){let u=t&&n.sliceDoc(a,a+e.length*3)==e+e+e?e+e+e:e;return{changes:{from:a,to:a+u.length,insert:u},range:P.cursor(a+u.length)}}}else{if(t&&n.sliceDoc(a-2*e.length,a)==e+e&&(c=qd(n,a-2*e.length,i))>-1&&Dd(n,c))return{changes:{insert:e+e+e+e,from:a},effects:Sr.of(a+e.length),range:P.cursor(a+e.length)};if(n.charCategorizer(a)(h)!=Le.Word&&qd(n,a,i)>-1&&!y$(n,a,e,i))return{changes:{insert:e+e,from:a},effects:Sr.of(a+e.length),range:P.cursor(a+e.length)}}return{range:s=l}});return s?null:n.update(o,{scrollIntoView:!0,userEvent:"input.type"})}function Dd(n,e){let t=Ze(n).resolveInner(e+1);return t.parent&&t.from==e}function y$(n,e,t,r){let i=Ze(n).resolveInner(e,-1),s=r.reduce((o,l)=>Math.max(o,l.length),0);for(let o=0;o<5;o++){let l=n.sliceDoc(i.from,Math.min(i.to,i.from+t.length+s)),a=l.indexOf(t);if(!a||a>-1&&r.indexOf(l.slice(0,a))>-1){let c=i.firstChild;for(;c&&c.from==i.from&&c.to-c.from>t.length+a;){if(n.sliceDoc(c.to-t.length,c.to)==t)return!1;c=c.firstChild}return!0}let h=i.to==e&&i.parent;if(!h)break;i=h}return!1}function qd(n,e,t){let r=n.charCategorizer(e);if(r(n.sliceDoc(e-1,e))!=Le.Word)return e;for(let i of t){let s=e-i.length;if(n.sliceDoc(s,e)==i&&r(n.sliceDoc(s-1,s))!=Le.Word)return s}return-1}function v$(n={}){return[F2,bt,Be.of(n),U2,b$,k0]}const L0=[{key:"Ctrl-Space",run:Xd},{mac:"Alt-`",run:Xd},{key:"Escape",run:W2},{key:"ArrowDown",run:so(!0)},{key:"ArrowUp",run:so(!1)},{key:"PageDown",run:so(!0,"page")},{key:"PageUp",run:so(!1,"page")},{key:"Enter",run:Y2}],b$=ur.highest(kl.computeN([Be],n=>n.facet(Be).defaultKeymap?[L0]:[]));class Vd{constructor(e,t,r){this.from=e,this.to=t,this.diagnostic=r}}class vr{constructor(e,t,r){this.diagnostics=e,this.panel=t,this.selected=r}static init(e,t,r){let i=r.facet(Ss).markerFilter;i&&(e=i(e,r));let s=e.slice().sort((c,f)=>c.from-f.from||c.to-f.to),o=new qn,l=[],a=0;for(let c=0;;){let f=c==s.length?null:s[c];if(!f&&!l.length)break;let u,d;for(l.length?(u=a,d=l.reduce((O,m)=>Math.min(O,m.to),f&&f.from>u?f.from:1e8)):(u=f.from,d=f.to,l.push(f),c++);c<s.length;){let O=s[c];if(O.from==u&&(O.to>O.from||O.to==u))l.push(O),c++,d=Math.min(O.to,d);else{d=Math.min(O.from,d);break}}let p=M$(l);if(l.some(O=>O.from==O.to||O.from==O.to-1&&r.doc.lineAt(O.from).to==O.from))o.add(u,u,U.widget({widget:new C$(p),diagnostics:l.slice()}));else{let O=l.reduce((m,y)=>y.markClass?m+" "+y.markClass:m,"");o.add(u,d,U.mark({class:"cm-lintRange cm-lintRange-"+p+O,diagnostics:l.slice(),inclusiveEnd:l.some(m=>m.to>d)}))}a=d;for(let O=0;O<l.length;O++)l[O].to<=a&&l.splice(O--,1)}let h=o.finish();return new vr(h,t,fi(h))}}function fi(n,e=null,t=0){let r=null;return n.between(t,1e9,(i,s,{spec:o})=>{if(!(e&&o.diagnostics.indexOf(e)<0))if(!r)r=new Vd(i,s,e||o.diagnostics[0]);else{if(o.diagnostics.indexOf(r.diagnostic)<0)return!1;r=new Vd(r.from,s,r.diagnostic)}}),r}function S$(n,e){let t=e.pos,r=e.end||t,i=n.state.facet(Ss).hideOn(n,t,r);if(i!=null)return i;let s=n.startState.doc.lineAt(e.pos);return!!(n.effects.some(o=>o.is(R0))||n.changes.touchesRange(s.from,Math.max(s.to,r)))}function x$(n,e){return n.field(Zt,!1)?e:e.concat(te.appendConfig.of(A$))}const R0=te.define(),ef=te.define(),M0=te.define(),Zt=Ie.define({create(){return new vr(U.none,null,null)},update(n,e){if(e.docChanged&&n.diagnostics.size){let t=n.diagnostics.map(e.changes),r=null,i=n.panel;if(n.selected){let s=e.changes.mapPos(n.selected.from,1);r=fi(t,n.selected.diagnostic,s)||fi(t,null,s)}!t.size&&i&&e.state.facet(Ss).autoPanel&&(i=null),n=new vr(t,i,r)}for(let t of e.effects)if(t.is(R0)){let r=e.state.facet(Ss).autoPanel?t.value.length?xs.open:null:n.panel;n=vr.init(t.value,r,e.state)}else t.is(ef)?n=new vr(n.diagnostics,t.value?xs.open:null,n.selected):t.is(M0)&&(n=new vr(n.diagnostics,n.panel,t.value));return n},provide:n=>[ds.from(n,e=>e.panel),V.decorations.from(n,e=>e.diagnostics)]}),Q$=U.mark({class:"cm-lintRange cm-lintRange-active"});function w$(n,e,t){let{diagnostics:r}=n.state.field(Zt),i,s=-1,o=-1;r.between(e-(t<0?1:0),e+(t>0?1:0),(a,h,{spec:c})=>{if(e>=a&&e<=h&&(a==h||(e>a||t>0)&&(e<h||t<0)))return i=c.diagnostics,s=a,o=h,!1});let l=n.state.facet(Ss).tooltipFilter;return i&&l&&(i=l(i,n.state)),i?{pos:s,end:o,above:n.state.doc.lineAt(s).to<o,create(){return{dom:k$(n,i)}}}:null}function k$(n,e){return xe("ul",{class:"cm-tooltip-lint"},e.map(t=>Z0(n,t,!1)))}const P$=n=>{let e=n.state.field(Zt,!1);(!e||!e.panel)&&n.dispatch({effects:x$(n.state,[ef.of(!0)])});let t=us(n,xs.open);return t&&t.dom.querySelector(".cm-panel-lint ul").focus(),!0},zd=n=>{let e=n.state.field(Zt,!1);return!e||!e.panel?!1:(n.dispatch({effects:ef.of(!1)}),!0)},$$=n=>{let e=n.state.field(Zt,!1);if(!e)return!1;let t=n.state.selection.main,r=e.diagnostics.iter(t.to+1);return!r.value&&(r=e.diagnostics.iter(0),!r.value||r.from==t.from&&r.to==t.to)?!1:(n.dispatch({selection:{anchor:r.from,head:r.to},scrollIntoView:!0}),!0)},T$=[{key:"Mod-Shift-m",run:P$,preventDefault:!0},{key:"F8",run:$$}],Ss=z.define({combine(n){return Object.assign({sources:n.map(e=>e.source).filter(e=>e!=null)},wn(n.map(e=>e.config),{delay:750,markerFilter:null,tooltipFilter:null,needsRefresh:null,hideOn:()=>null},{needsRefresh:(e,t)=>e?t?r=>e(r)||t(r):e:t}))}});function A0(n){let e=[];if(n)e:for(let{name:t}of n){for(let r=0;r<t.length;r++){let i=t[r];if(/[a-zA-Z]/.test(i)&&!e.some(s=>s.toLowerCase()==i.toLowerCase())){e.push(i);continue e}}e.push("")}return e}function Z0(n,e,t){var r;let i=t?A0(e.actions):[];return xe("li",{class:"cm-diagnostic cm-diagnostic-"+e.severity},xe("span",{class:"cm-diagnosticText"},e.renderMessage?e.renderMessage(n):e.message),(r=e.actions)===null||r===void 0?void 0:r.map((s,o)=>{let l=!1,a=u=>{if(u.preventDefault(),l)return;l=!0;let d=fi(n.state.field(Zt).diagnostics,e);d&&s.apply(n,d.from,d.to)},{name:h}=s,c=i[o]?h.indexOf(i[o]):-1,f=c<0?h:[h.slice(0,c),xe("u",h.slice(c,c+1)),h.slice(c+1)];return xe("button",{type:"button",class:"cm-diagnosticAction",onclick:a,onmousedown:a,"aria-label":` Action: ${h}${c<0?"":` (access key "${i[o]})"`}.`},f)}),e.source&&xe("div",{class:"cm-diagnosticSource"},e.source))}class C$ extends Bn{constructor(e){super(),this.sev=e}eq(e){return e.sev==this.sev}toDOM(){return xe("span",{class:"cm-lintPoint cm-lintPoint-"+this.sev})}}class jd{constructor(e,t){this.diagnostic=t,this.id="item_"+Math.floor(Math.random()*4294967295).toString(16),this.dom=Z0(e,t,!0),this.dom.id=this.id,this.dom.setAttribute("role","option")}}class xs{constructor(e){this.view=e,this.items=[];let t=i=>{if(i.keyCode==27)zd(this.view),this.view.focus();else if(i.keyCode==38||i.keyCode==33)this.moveSelection((this.selectedIndex-1+this.items.length)%this.items.length);else if(i.keyCode==40||i.keyCode==34)this.moveSelection((this.selectedIndex+1)%this.items.length);else if(i.keyCode==36)this.moveSelection(0);else if(i.keyCode==35)this.moveSelection(this.items.length-1);else if(i.keyCode==13)this.view.focus();else if(i.keyCode>=65&&i.keyCode<=90&&this.selectedIndex>=0){let{diagnostic:s}=this.items[this.selectedIndex],o=A0(s.actions);for(let l=0;l<o.length;l++)if(o[l].toUpperCase().charCodeAt(0)==i.keyCode){let a=fi(this.view.state.field(Zt).diagnostics,s);a&&s.actions[l].apply(e,a.from,a.to)}}else return;i.preventDefault()},r=i=>{for(let s=0;s<this.items.length;s++)this.items[s].dom.contains(i.target)&&this.moveSelection(s)};this.list=xe("ul",{tabIndex:0,role:"listbox","aria-label":this.view.state.phrase("Diagnostics"),onkeydown:t,onclick:r}),this.dom=xe("div",{class:"cm-panel-lint"},this.list,xe("button",{type:"button",name:"close","aria-label":this.view.state.phrase("close"),onclick:()=>zd(this.view)},"×")),this.update()}get selectedIndex(){let e=this.view.state.field(Zt).selected;if(!e)return-1;for(let t=0;t<this.items.length;t++)if(this.items[t].diagnostic==e.diagnostic)return t;return-1}update(){let{diagnostics:e,selected:t}=this.view.state.field(Zt),r=0,i=!1,s=null,o=new Set;for(e.between(0,this.view.state.doc.length,(l,a,{spec:h})=>{for(let c of h.diagnostics){if(o.has(c))continue;o.add(c);let f=-1,u;for(let d=r;d<this.items.length;d++)if(this.items[d].diagnostic==c){f=d;break}f<0?(u=new jd(this.view,c),this.items.splice(r,0,u),i=!0):(u=this.items[f],f>r&&(this.items.splice(r,f-r),i=!0)),t&&u.diagnostic==t.diagnostic?u.dom.hasAttribute("aria-selected")||(u.dom.setAttribute("aria-selected","true"),s=u):u.dom.hasAttribute("aria-selected")&&u.dom.removeAttribute("aria-selected"),r++}});r<this.items.length&&!(this.items.length==1&&this.items[0].diagnostic.from<0);)i=!0,this.items.pop();this.items.length==0&&(this.items.push(new jd(this.view,{from:-1,to:-1,severity:"info",message:this.view.state.phrase("No diagnostics")})),i=!0),s?(this.list.setAttribute("aria-activedescendant",s.id),this.view.requestMeasure({key:this,read:()=>({sel:s.dom.getBoundingClientRect(),panel:this.list.getBoundingClientRect()}),write:({sel:l,panel:a})=>{let h=a.height/this.list.offsetHeight;l.top<a.top?this.list.scrollTop-=(a.top-l.top)/h:l.bottom>a.bottom&&(this.list.scrollTop+=(l.bottom-a.bottom)/h)}})):this.selectedIndex<0&&this.list.removeAttribute("aria-activedescendant"),i&&this.sync()}sync(){let e=this.list.firstChild;function t(){let r=e;e=r.nextSibling,r.remove()}for(let r of this.items)if(r.dom.parentNode==this.list){for(;e!=r.dom;)t();e=r.dom.nextSibling}else this.list.insertBefore(r.dom,e);for(;e;)t()}moveSelection(e){if(this.selectedIndex<0)return;let t=this.view.state.field(Zt),r=fi(t.diagnostics,this.items[e].diagnostic);r&&this.view.dispatch({selection:{anchor:r.from,head:r.to},scrollIntoView:!0,effects:M0.of(r)})}static open(e){return new xs(e)}}function _$(n,e='viewBox="0 0 40 40"'){return`url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${e}>${encodeURIComponent(n)}</svg>')`}function oo(n){return _$(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${n}" fill="none" stroke-width=".7"/>`,'width="6" height="3"')}const L$=V.baseTheme({".cm-diagnostic":{padding:"3px 6px 3px 8px",marginLeft:"-1px",display:"block",whiteSpace:"pre-wrap"},".cm-diagnostic-error":{borderLeft:"5px solid #d11"},".cm-diagnostic-warning":{borderLeft:"5px solid orange"},".cm-diagnostic-info":{borderLeft:"5px solid #999"},".cm-diagnostic-hint":{borderLeft:"5px solid #66d"},".cm-diagnosticAction":{font:"inherit",border:"none",padding:"2px 4px",backgroundColor:"#444",color:"white",borderRadius:"3px",marginLeft:"8px",cursor:"pointer"},".cm-diagnosticSource":{fontSize:"70%",opacity:.7},".cm-lintRange":{backgroundPosition:"left bottom",backgroundRepeat:"repeat-x",paddingBottom:"0.7px"},".cm-lintRange-error":{backgroundImage:oo("#d11")},".cm-lintRange-warning":{backgroundImage:oo("orange")},".cm-lintRange-info":{backgroundImage:oo("#999")},".cm-lintRange-hint":{backgroundImage:oo("#66d")},".cm-lintRange-active":{backgroundColor:"#ffdd9980"},".cm-tooltip-lint":{padding:0,margin:0},".cm-lintPoint":{position:"relative","&:after":{content:'""',position:"absolute",bottom:0,left:"-2px",borderLeft:"3px solid transparent",borderRight:"3px solid transparent",borderBottom:"4px solid #d11"}},".cm-lintPoint-warning":{"&:after":{borderBottomColor:"orange"}},".cm-lintPoint-info":{"&:after":{borderBottomColor:"#999"}},".cm-lintPoint-hint":{"&:after":{borderBottomColor:"#66d"}},".cm-panel.cm-panel-lint":{position:"relative","& ul":{maxHeight:"100px",overflowY:"auto","& [aria-selected]":{backgroundColor:"#ddd","& u":{textDecoration:"underline"}},"&:focus [aria-selected]":{background_fallback:"#bdf",backgroundColor:"Highlight",color_fallback:"white",color:"HighlightText"},"& u":{textDecoration:"none"},padding:0,margin:0},"& [name=close]":{position:"absolute",top:"0",right:"2px",background:"inherit",border:"none",font:"inherit",padding:0,margin:0}}});function R$(n){return n=="error"?4:n=="warning"?3:n=="info"?2:1}function M$(n){let e="hint",t=1;for(let r of n){let i=R$(r.severity);i>t&&(t=i,e=r.severity)}return e}const A$=[Zt,V.decorations.compute([Zt],n=>{let{selected:e,panel:t}=n.field(Zt);return!e||!t||e.from==e.to?U.none:U.set([Q$.range(e.from,e.to)])}),pw(w$,{hideOn:S$}),L$],Z$=[kw(),Tw(),BQ(),Uk(),Sk(),AQ(),qQ(),pe.allowMultipleSelections.of(!0),ak(),Qk(Pk,{fallback:!0}),Mk(),a$(),v$(),rw(),ow(),HQ(),n2(),kl.of([...u$,...FP,...S2,...rP,...gk,...L0,...T$])];var Yd={};class nl{constructor(e,t,r,i,s,o,l,a,h,c=0,f){this.p=e,this.stack=t,this.state=r,this.reducePos=i,this.pos=s,this.score=o,this.buffer=l,this.bufferBase=a,this.curContext=h,this.lookAhead=c,this.parent=f}toString(){return`[${this.stack.filter((e,t)=>t%3==0).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`}static start(e,t,r=0){let i=e.parser.context;return new nl(e,[],t,r,r,0,[],0,i?new Wd(i,i.start):null,0,null)}get context(){return this.curContext?this.curContext.context:null}pushState(e,t){this.stack.push(this.state,t,this.bufferBase+this.buffer.length),this.state=e}reduce(e){var t;let r=e>>19,i=e&65535,{parser:s}=this.p,o=this.reducePos<this.pos-25;o&&this.setLookAhead(this.pos);let l=s.dynamicPrecedence(i);if(l&&(this.score+=l),r==0){this.pushState(s.getGoto(this.state,i,!0),this.reducePos),i<s.minRepeatTerm&&this.storeNode(i,this.reducePos,this.reducePos,o?8:4,!0),this.reduceContext(i,this.reducePos);return}let a=this.stack.length-(r-1)*3-(e&262144?6:0),h=a?this.stack[a-2]:this.p.ranges[0].from,c=this.reducePos-h;c>=2e3&&!(!((t=this.p.parser.nodeSet.types[i])===null||t===void 0)&&t.isAnonymous)&&(h==this.p.lastBigReductionStart?(this.p.bigReductionCount++,this.p.lastBigReductionSize=c):this.p.lastBigReductionSize<c&&(this.p.bigReductionCount=1,this.p.lastBigReductionStart=h,this.p.lastBigReductionSize=c));let f=a?this.stack[a-1]:0,u=this.bufferBase+this.buffer.length-f;if(i<s.minRepeatTerm||e&131072){let d=s.stateFlag(this.state,1)?this.pos:this.reducePos;this.storeNode(i,h,d,u+4,!0)}if(e&262144)this.state=this.stack[a];else{let d=this.stack[a-3];this.state=s.getGoto(d,i,!0)}for(;this.stack.length>a;)this.stack.pop();this.reduceContext(i,h)}storeNode(e,t,r,i=4,s=!1){if(e==0&&(!this.stack.length||this.stack[this.stack.length-1]<this.buffer.length+this.bufferBase)){let o=this,l=this.buffer.length;if(l==0&&o.parent&&(l=o.bufferBase-o.parent.bufferBase,o=o.parent),l>0&&o.buffer[l-4]==0&&o.buffer[l-1]>-1){if(t==r)return;if(o.buffer[l-2]>=t){o.buffer[l-2]=r;return}}}if(!s||this.pos==r)this.buffer.push(e,t,r,i);else{let o=this.buffer.length;if(o>0&&this.buffer[o-4]!=0){let l=!1;for(let a=o;a>0&&this.buffer[a-2]>r;a-=4)if(this.buffer[a-1]>=0){l=!0;break}if(l)for(;o>0&&this.buffer[o-2]>r;)this.buffer[o]=this.buffer[o-4],this.buffer[o+1]=this.buffer[o-3],this.buffer[o+2]=this.buffer[o-2],this.buffer[o+3]=this.buffer[o-1],o-=4,i>4&&(i-=4)}this.buffer[o]=e,this.buffer[o+1]=t,this.buffer[o+2]=r,this.buffer[o+3]=i}}shift(e,t,r,i){if(e&131072)this.pushState(e&65535,this.pos);else if((e&262144)==0){let s=e,{parser:o}=this.p;(i>this.pos||t<=o.maxNode)&&(this.pos=i,o.stateFlag(s,1)||(this.reducePos=i)),this.pushState(s,r),this.shiftContext(t,r),t<=o.maxNode&&this.buffer.push(t,r,i,4)}else this.pos=i,this.shiftContext(t,r),t<=this.p.parser.maxNode&&this.buffer.push(t,r,i,4)}apply(e,t,r,i){e&65536?this.reduce(e):this.shift(e,t,r,i)}useNode(e,t){let r=this.p.reused.length-1;(r<0||this.p.reused[r]!=e)&&(this.p.reused.push(e),r++);let i=this.pos;this.reducePos=this.pos=i+e.length,this.pushState(t,i),this.buffer.push(r,i,this.reducePos,-1),this.curContext&&this.updateContext(this.curContext.tracker.reuse(this.curContext.context,e,this,this.p.stream.reset(this.pos-e.length)))}split(){let e=this,t=e.buffer.length;for(;t>0&&e.buffer[t-2]>e.reducePos;)t-=4;let r=e.buffer.slice(t),i=e.bufferBase+t;for(;e&&i==e.bufferBase;)e=e.parent;return new nl(this.p,this.stack.slice(),this.state,this.reducePos,this.pos,this.score,r,i,this.curContext,this.lookAhead,e)}recoverByDelete(e,t){let r=e<=this.p.parser.maxNode;r&&this.storeNode(e,this.pos,t,4),this.storeNode(0,this.pos,t,r?8:4),this.pos=this.reducePos=t,this.score-=190}canShift(e){for(let t=new X$(this);;){let r=this.p.parser.stateSlot(t.state,4)||this.p.parser.hasAction(t.state,e);if(r==0)return!1;if((r&65536)==0)return!0;t.reduce(r)}}recoverByInsert(e){if(this.stack.length>=300)return[];let t=this.p.parser.nextStates(this.state);if(t.length>8||this.stack.length>=120){let i=[];for(let s=0,o;s<t.length;s+=2)(o=t[s+1])!=this.state&&this.p.parser.hasAction(o,e)&&i.push(t[s],o);if(this.stack.length<120)for(let s=0;i.length<8&&s<t.length;s+=2){let o=t[s+1];i.some((l,a)=>a&1&&l==o)||i.push(t[s],o)}t=i}let r=[];for(let i=0;i<t.length&&r.length<4;i+=2){let s=t[i+1];if(s==this.state)continue;let o=this.split();o.pushState(s,this.pos),o.storeNode(0,o.pos,o.pos,4,!0),o.shiftContext(t[i],this.pos),o.reducePos=this.pos,o.score-=200,r.push(o)}return r}forceReduce(){let{parser:e}=this.p,t=e.stateSlot(this.state,5);if((t&65536)==0)return!1;if(!e.validAction(this.state,t)){let r=t>>19,i=t&65535,s=this.stack.length-r*3;if(s<0||e.getGoto(this.stack[s],i,!1)<0){let o=this.findForcedReduction();if(o==null)return!1;t=o}this.storeNode(0,this.pos,this.pos,4,!0),this.score-=100}return this.reducePos=this.pos,this.reduce(t),!0}findForcedReduction(){let{parser:e}=this.p,t=[],r=(i,s)=>{if(!t.includes(i))return t.push(i),e.allActions(i,o=>{if(!(o&393216))if(o&65536){let l=(o>>19)-s;if(l>1){let a=o&65535,h=this.stack.length-l*3;if(h>=0&&e.getGoto(this.stack[h],a,!1)>=0)return l<<19|65536|a}}else{let l=r(o,s+1);if(l!=null)return l}})};return r(this.state,0)}forceAll(){for(;!this.p.parser.stateFlag(this.state,2);)if(!this.forceReduce()){this.storeNode(0,this.pos,this.pos,4,!0);break}return this}get deadEnd(){if(this.stack.length!=3)return!1;let{parser:e}=this.p;return e.data[e.stateSlot(this.state,1)]==65535&&!e.stateSlot(this.state,4)}restart(){this.storeNode(0,this.pos,this.pos,4,!0),this.state=this.stack[0],this.stack.length=0}sameState(e){if(this.state!=e.state||this.stack.length!=e.stack.length)return!1;for(let t=0;t<this.stack.length;t+=3)if(this.stack[t]!=e.stack[t])return!1;return!0}get parser(){return this.p.parser}dialectEnabled(e){return this.p.parser.dialect.flags[e]}shiftContext(e,t){this.curContext&&this.updateContext(this.curContext.tracker.shift(this.curContext.context,e,this,this.p.stream.reset(t)))}reduceContext(e,t){this.curContext&&this.updateContext(this.curContext.tracker.reduce(this.curContext.context,e,this,this.p.stream.reset(t)))}emitContext(){let e=this.buffer.length-1;(e<0||this.buffer[e]!=-3)&&this.buffer.push(this.curContext.hash,this.pos,this.pos,-3)}emitLookAhead(){let e=this.buffer.length-1;(e<0||this.buffer[e]!=-4)&&this.buffer.push(this.lookAhead,this.pos,this.pos,-4)}updateContext(e){if(e!=this.curContext.context){let t=new Wd(this.curContext.tracker,e);t.hash!=this.curContext.hash&&this.emitContext(),this.curContext=t}}setLookAhead(e){e>this.lookAhead&&(this.emitLookAhead(),this.lookAhead=e)}close(){this.curContext&&this.curContext.tracker.strict&&this.emitContext(),this.lookAhead>0&&this.emitLookAhead()}}class Wd{constructor(e,t){this.tracker=e,this.context=t,this.hash=e.strict?e.hash(t):0}}class X${constructor(e){this.start=e,this.state=e.state,this.stack=e.stack,this.base=this.stack.length}reduce(e){let t=e&65535,r=e>>19;r==0?(this.stack==this.start.stack&&(this.stack=this.stack.slice()),this.stack.push(this.state,0,0),this.base+=3):this.base-=(r-1)*3;let i=this.start.p.parser.getGoto(this.stack[this.base-3],t,!0);this.state=i}}class rl{constructor(e,t,r){this.stack=e,this.pos=t,this.index=r,this.buffer=e.buffer,this.index==0&&this.maybeNext()}static create(e,t=e.bufferBase+e.buffer.length){return new rl(e,t,t-e.bufferBase)}maybeNext(){let e=this.stack.parent;e!=null&&(this.index=this.stack.bufferBase-e.bufferBase,this.stack=e,this.buffer=e.buffer)}get id(){return this.buffer[this.index-4]}get start(){return this.buffer[this.index-3]}get end(){return this.buffer[this.index-2]}get size(){return this.buffer[this.index-1]}next(){this.index-=4,this.pos-=4,this.index==0&&this.maybeNext()}fork(){return new rl(this.stack,this.pos,this.index)}}function Zi(n,e=Uint16Array){if(typeof n!="string")return n;let t=null;for(let r=0,i=0;r<n.length;){let s=0;for(;;){let o=n.charCodeAt(r++),l=!1;if(o==126){s=65535;break}o>=92&&o--,o>=34&&o--;let a=o-32;if(a>=46&&(a-=46,l=!0),s+=a,l)break;s*=46}t?t[i++]=s:t=new e(s)}return t}class xo{constructor(){this.start=-1,this.value=-1,this.end=-1,this.extended=-1,this.lookAhead=0,this.mask=0,this.context=0}}const Bd=new xo;class E${constructor(e,t){this.input=e,this.ranges=t,this.chunk="",this.chunkOff=0,this.chunk2="",this.chunk2Pos=0,this.next=-1,this.token=Bd,this.rangeIndex=0,this.pos=this.chunkPos=t[0].from,this.range=t[0],this.end=t[t.length-1].to,this.readNext()}resolveOffset(e,t){let r=this.range,i=this.rangeIndex,s=this.pos+e;for(;s<r.from;){if(!i)return null;let o=this.ranges[--i];s-=r.from-o.to,r=o}for(;t<0?s>r.to:s>=r.to;){if(i==this.ranges.length-1)return null;let o=this.ranges[++i];s+=o.from-r.to,r=o}return s}clipPos(e){if(e>=this.range.from&&e<this.range.to)return e;for(let t of this.ranges)if(t.to>e)return Math.max(e,t.from);return this.end}peek(e){let t=this.chunkOff+e,r,i;if(t>=0&&t<this.chunk.length)r=this.pos+e,i=this.chunk.charCodeAt(t);else{let s=this.resolveOffset(e,1);if(s==null)return-1;if(r=s,r>=this.chunk2Pos&&r<this.chunk2Pos+this.chunk2.length)i=this.chunk2.charCodeAt(r-this.chunk2Pos);else{let o=this.rangeIndex,l=this.range;for(;l.to<=r;)l=this.ranges[++o];this.chunk2=this.input.chunk(this.chunk2Pos=r),r+this.chunk2.length>l.to&&(this.chunk2=this.chunk2.slice(0,l.to-r)),i=this.chunk2.charCodeAt(0)}}return r>=this.token.lookAhead&&(this.token.lookAhead=r+1),i}acceptToken(e,t=0){let r=t?this.resolveOffset(t,-1):this.pos;if(r==null||r<this.token.start)throw new RangeError("Token end out of bounds");this.token.value=e,this.token.end=r}acceptTokenTo(e,t){this.token.value=e,this.token.end=t}getChunk(){if(this.pos>=this.chunk2Pos&&this.pos<this.chunk2Pos+this.chunk2.length){let{chunk:e,chunkPos:t}=this;this.chunk=this.chunk2,this.chunkPos=this.chunk2Pos,this.chunk2=e,this.chunk2Pos=t,this.chunkOff=this.pos-this.chunkPos}else{this.chunk2=this.chunk,this.chunk2Pos=this.chunkPos;let e=this.input.chunk(this.pos),t=this.pos+e.length;this.chunk=t>this.range.to?e.slice(0,this.range.to-this.pos):e,this.chunkPos=this.pos,this.chunkOff=0}}readNext(){return this.chunkOff>=this.chunk.length&&(this.getChunk(),this.chunkOff==this.chunk.length)?this.next=-1:this.next=this.chunk.charCodeAt(this.chunkOff)}advance(e=1){for(this.chunkOff+=e;this.pos+e>=this.range.to;){if(this.rangeIndex==this.ranges.length-1)return this.setDone();e-=this.range.to-this.pos,this.range=this.ranges[++this.rangeIndex],this.pos=this.range.from}return this.pos+=e,this.pos>=this.token.lookAhead&&(this.token.lookAhead=this.pos+1),this.readNext()}setDone(){return this.pos=this.chunkPos=this.end,this.range=this.ranges[this.rangeIndex=this.ranges.length-1],this.chunk="",this.next=-1}reset(e,t){if(t?(this.token=t,t.start=e,t.lookAhead=e+1,t.value=t.extended=-1):this.token=Bd,this.pos!=e){if(this.pos=e,e==this.end)return this.setDone(),this;for(;e<this.range.from;)this.range=this.ranges[--this.rangeIndex];for(;e>=this.range.to;)this.range=this.ranges[++this.rangeIndex];e>=this.chunkPos&&e<this.chunkPos+this.chunk.length?this.chunkOff=e-this.chunkPos:(this.chunk="",this.chunkOff=0),this.readNext()}return this}read(e,t){if(e>=this.chunkPos&&t<=this.chunkPos+this.chunk.length)return this.chunk.slice(e-this.chunkPos,t-this.chunkPos);if(e>=this.chunk2Pos&&t<=this.chunk2Pos+this.chunk2.length)return this.chunk2.slice(e-this.chunk2Pos,t-this.chunk2Pos);if(e>=this.range.from&&t<=this.range.to)return this.input.read(e,t);let r="";for(let i of this.ranges){if(i.from>=t)break;i.to>e&&(r+=this.input.read(Math.max(i.from,e),Math.min(i.to,t)))}return r}}class ti{constructor(e,t){this.data=e,this.id=t}token(e,t){let{parser:r}=t.p;X0(this.data,e,t,this.id,r.data,r.tokenPrecTable)}}ti.prototype.contextual=ti.prototype.fallback=ti.prototype.extend=!1;class un{constructor(e,t,r){this.precTable=t,this.elseToken=r,this.data=typeof e=="string"?Zi(e):e}token(e,t){let r=e.pos,i=0;for(;;){let s=e.next<0,o=e.resolveOffset(1,1);if(X0(this.data,e,t,0,this.data,this.precTable),e.token.value>-1)break;if(this.elseToken==null)return;if(s||i++,o==null)break;e.reset(o,e.token)}i&&(e.reset(r,e.token),e.acceptToken(this.elseToken,i))}}un.prototype.contextual=ti.prototype.fallback=ti.prototype.extend=!1;class It{constructor(e,t={}){this.token=e,this.contextual=!!t.contextual,this.fallback=!!t.fallback,this.extend=!!t.extend}}function X0(n,e,t,r,i,s){let o=0,l=1<<r,{dialect:a}=t.p.parser;e:for(;(l&n[o])!=0;){let h=n[o+1];for(let d=o+3;d<h;d+=2)if((n[d+1]&l)>0){let p=n[d];if(a.allows(p)&&(e.token.value==-1||e.token.value==p||D$(p,e.token.value,i,s))){e.acceptToken(p);break}}let c=e.next,f=0,u=n[o+2];if(e.next<0&&u>f&&n[h+u*3-3]==65535){o=n[h+u*3-1];continue e}for(;f<u;){let d=f+u>>1,p=h+d+(d<<1),O=n[p],m=n[p+1]||65536;if(c<O)u=d;else if(c>=m)f=d+1;else{o=n[p+2],e.advance();continue e}}break}}function Id(n,e,t){for(let r=e,i;(i=n[r])!=65535;r++)if(i==t)return r-e;return-1}function D$(n,e,t,r){let i=Id(t,r,e);return i<0||Id(t,r,n)<i}const $t=typeof process<"u"&&Yd&&/\bparse\b/.test(Yd.LOG);let ka=null;function Nd(n,e,t){let r=n.cursor(Te.IncludeAnonymous);for(r.moveTo(e);;)if(!(t<0?r.childBefore(e):r.childAfter(e)))for(;;){if((t<0?r.to<e:r.from>e)&&!r.type.isError)return t<0?Math.max(0,Math.min(r.to-1,e-25)):Math.min(n.length,Math.max(r.from+1,e+25));if(t<0?r.prevSibling():r.nextSibling())break;if(!r.parent())return t<0?0:n.length}}class q${constructor(e,t){this.fragments=e,this.nodeSet=t,this.i=0,this.fragment=null,this.safeFrom=-1,this.safeTo=-1,this.trees=[],this.start=[],this.index=[],this.nextFragment()}nextFragment(){let e=this.fragment=this.i==this.fragments.length?null:this.fragments[this.i++];if(e){for(this.safeFrom=e.openStart?Nd(e.tree,e.from+e.offset,1)-e.offset:e.from,this.safeTo=e.openEnd?Nd(e.tree,e.to+e.offset,-1)-e.offset:e.to;this.trees.length;)this.trees.pop(),this.start.pop(),this.index.pop();this.trees.push(e.tree),this.start.push(-e.offset),this.index.push(0),this.nextStart=this.safeFrom}else this.nextStart=1e9}nodeAt(e){if(e<this.nextStart)return null;for(;this.fragment&&this.safeTo<=e;)this.nextFragment();if(!this.fragment)return null;for(;;){let t=this.trees.length-1;if(t<0)return this.nextFragment(),null;let r=this.trees[t],i=this.index[t];if(i==r.children.length){this.trees.pop(),this.start.pop(),this.index.pop();continue}let s=r.children[i],o=this.start[t]+r.positions[i];if(o>e)return this.nextStart=o,null;if(s instanceof Ae){if(o==e){if(o<this.safeFrom)return null;let l=o+s.length;if(l<=this.safeTo){let a=s.prop(oe.lookAhead);if(!a||l+a<this.fragment.to)return s}}this.index[t]++,o+s.length>=Math.max(this.safeFrom,e)&&(this.trees.push(s),this.start.push(o),this.index.push(0))}else this.index[t]++,this.nextStart=o+s.length}}}class V${constructor(e,t){this.stream=t,this.tokens=[],this.mainToken=null,this.actions=[],this.tokens=e.tokenizers.map(r=>new xo)}getActions(e){let t=0,r=null,{parser:i}=e.p,{tokenizers:s}=i,o=i.stateSlot(e.state,3),l=e.curContext?e.curContext.hash:0,a=0;for(let h=0;h<s.length;h++){if((1<<h&o)==0)continue;let c=s[h],f=this.tokens[h];if(!(r&&!c.fallback)&&((c.contextual||f.start!=e.pos||f.mask!=o||f.context!=l)&&(this.updateCachedToken(f,c,e),f.mask=o,f.context=l),f.lookAhead>f.end+25&&(a=Math.max(f.lookAhead,a)),f.value!=0)){let u=t;if(f.extended>-1&&(t=this.addActions(e,f.extended,f.end,t)),t=this.addActions(e,f.value,f.end,t),!c.extend&&(r=f,t>u))break}}for(;this.actions.length>t;)this.actions.pop();return a&&e.setLookAhead(a),!r&&e.pos==this.stream.end&&(r=new xo,r.value=e.p.parser.eofTerm,r.start=r.end=e.pos,t=this.addActions(e,r.value,r.end,t)),this.mainToken=r,this.actions}getMainToken(e){if(this.mainToken)return this.mainToken;let t=new xo,{pos:r,p:i}=e;return t.start=r,t.end=Math.min(r+1,i.stream.end),t.value=r==i.stream.end?i.parser.eofTerm:0,t}updateCachedToken(e,t,r){let i=this.stream.clipPos(r.pos);if(t.token(this.stream.reset(i,e),r),e.value>-1){let{parser:s}=r.p;for(let o=0;o<s.specialized.length;o++)if(s.specialized[o]==e.value){let l=s.specializers[o](this.stream.read(e.start,e.end),r);if(l>=0&&r.p.parser.dialect.allows(l>>1)){(l&1)==0?e.value=l>>1:e.extended=l>>1;break}}}else e.value=0,e.end=this.stream.clipPos(i+1)}putAction(e,t,r,i){for(let s=0;s<i;s+=3)if(this.actions[s]==e)return i;return this.actions[i++]=e,this.actions[i++]=t,this.actions[i++]=r,i}addActions(e,t,r,i){let{state:s}=e,{parser:o}=e.p,{data:l}=o;for(let a=0;a<2;a++)for(let h=o.stateSlot(s,a?2:1);;h+=3){if(l[h]==65535)if(l[h+1]==1)h=Ln(l,h+2);else{i==0&&l[h+1]==2&&(i=this.putAction(Ln(l,h+2),t,r,i));break}l[h]==t&&(i=this.putAction(Ln(l,h+1),t,r,i))}return i}}class z${constructor(e,t,r,i){this.parser=e,this.input=t,this.ranges=i,this.recovering=0,this.nextStackID=9812,this.minStackPos=0,this.reused=[],this.stoppedAt=null,this.lastBigReductionStart=-1,this.lastBigReductionSize=0,this.bigReductionCount=0,this.stream=new E$(t,i),this.tokens=new V$(e,this.stream),this.topTerm=e.top[1];let{from:s}=i[0];this.stacks=[nl.start(this,e.top[0],s)],this.fragments=r.length&&this.stream.end-s>e.bufferLength*4?new q$(r,e.nodeSet):null}get parsedPos(){return this.minStackPos}advance(){let e=this.stacks,t=this.minStackPos,r=this.stacks=[],i,s;if(this.bigReductionCount>300&&e.length==1){let[o]=e;for(;o.forceReduce()&&o.stack.length&&o.stack[o.stack.length-2]>=this.lastBigReductionStart;);this.bigReductionCount=this.lastBigReductionSize=0}for(let o=0;o<e.length;o++){let l=e[o];for(;;){if(this.tokens.mainToken=null,l.pos>t)r.push(l);else{if(this.advanceStack(l,r,e))continue;{i||(i=[],s=[]),i.push(l);let a=this.tokens.getMainToken(l);s.push(a.value,a.end)}}break}}if(!r.length){let o=i&&Y$(i);if(o)return $t&&console.log("Finish with "+this.stackID(o)),this.stackToTree(o);if(this.parser.strict)throw $t&&i&&console.log("Stuck with token "+(this.tokens.mainToken?this.parser.getName(this.tokens.mainToken.value):"none")),new SyntaxError("No parse at "+t);this.recovering||(this.recovering=5)}if(this.recovering&&i){let o=this.stoppedAt!=null&&i[0].pos>this.stoppedAt?i[0]:this.runRecovery(i,s,r);if(o)return $t&&console.log("Force-finish "+this.stackID(o)),this.stackToTree(o.forceAll())}if(this.recovering){let o=this.recovering==1?1:this.recovering*3;if(r.length>o)for(r.sort((l,a)=>a.score-l.score);r.length>o;)r.pop();r.some(l=>l.reducePos>t)&&this.recovering--}else if(r.length>1){e:for(let o=0;o<r.length-1;o++){let l=r[o];for(let a=o+1;a<r.length;a++){let h=r[a];if(l.sameState(h)||l.buffer.length>500&&h.buffer.length>500)if((l.score-h.score||l.buffer.length-h.buffer.length)>0)r.splice(a--,1);else{r.splice(o--,1);continue e}}}r.length>12&&r.splice(12,r.length-12)}this.minStackPos=r[0].pos;for(let o=1;o<r.length;o++)r[o].pos<this.minStackPos&&(this.minStackPos=r[o].pos);return null}stopAt(e){if(this.stoppedAt!=null&&this.stoppedAt<e)throw new RangeError("Can't move stoppedAt forward");this.stoppedAt=e}advanceStack(e,t,r){let i=e.pos,{parser:s}=this,o=$t?this.stackID(e)+" -> ":"";if(this.stoppedAt!=null&&i>this.stoppedAt)return e.forceReduce()?e:null;if(this.fragments){let h=e.curContext&&e.curContext.tracker.strict,c=h?e.curContext.hash:0;for(let f=this.fragments.nodeAt(i);f;){let u=this.parser.nodeSet.types[f.type.id]==f.type?s.getGoto(e.state,f.type.id):-1;if(u>-1&&f.length&&(!h||(f.prop(oe.contextHash)||0)==c))return e.useNode(f,u),$t&&console.log(o+this.stackID(e)+` (via reuse of ${s.getName(f.type.id)})`),!0;if(!(f instanceof Ae)||f.children.length==0||f.positions[0]>0)break;let d=f.children[0];if(d instanceof Ae&&f.positions[0]==0)f=d;else break}}let l=s.stateSlot(e.state,4);if(l>0)return e.reduce(l),$t&&console.log(o+this.stackID(e)+` (via always-reduce ${s.getName(l&65535)})`),!0;if(e.stack.length>=8400)for(;e.stack.length>6e3&&e.forceReduce(););let a=this.tokens.getActions(e);for(let h=0;h<a.length;){let c=a[h++],f=a[h++],u=a[h++],d=h==a.length||!r,p=d?e:e.split(),O=this.tokens.mainToken;if(p.apply(c,f,O?O.start:p.pos,u),$t&&console.log(o+this.stackID(p)+` (via ${(c&65536)==0?"shift":`reduce of ${s.getName(c&65535)}`} for ${s.getName(f)} @ ${i}${p==e?"":", split"})`),d)return!0;p.pos>i?t.push(p):r.push(p)}return!1}advanceFully(e,t){let r=e.pos;for(;;){if(!this.advanceStack(e,null,null))return!1;if(e.pos>r)return Ud(e,t),!0}}runRecovery(e,t,r){let i=null,s=!1;for(let o=0;o<e.length;o++){let l=e[o],a=t[o<<1],h=t[(o<<1)+1],c=$t?this.stackID(l)+" -> ":"";if(l.deadEnd&&(s||(s=!0,l.restart(),$t&&console.log(c+this.stackID(l)+" (restarted)"),this.advanceFully(l,r))))continue;let f=l.split(),u=c;for(let d=0;f.forceReduce()&&d<10&&($t&&console.log(u+this.stackID(f)+" (via force-reduce)"),!this.advanceFully(f,r));d++)$t&&(u=this.stackID(f)+" -> ");for(let d of l.recoverByInsert(a))$t&&console.log(c+this.stackID(d)+" (via recover-insert)"),this.advanceFully(d,r);this.stream.end>l.pos?(h==l.pos&&(h++,a=0),l.recoverByDelete(a,h),$t&&console.log(c+this.stackID(l)+` (via recover-delete ${this.parser.getName(a)})`),Ud(l,r)):(!i||i.score<l.score)&&(i=l)}return i}stackToTree(e){return e.close(),Ae.build({buffer:rl.create(e),nodeSet:this.parser.nodeSet,topID:this.topTerm,maxBufferLength:this.parser.bufferLength,reused:this.reused,start:this.ranges[0].from,length:e.pos-this.ranges[0].from,minRepeatType:this.parser.minRepeatTerm})}stackID(e){let t=(ka||(ka=new WeakMap)).get(e);return t||ka.set(e,t=String.fromCodePoint(this.nextStackID++)),t+e}}function Ud(n,e){for(let t=0;t<e.length;t++){let r=e[t];if(r.pos==n.pos&&r.sameState(n)){e[t].score<n.score&&(e[t]=n);return}}e.push(n)}class j${constructor(e,t,r){this.source=e,this.flags=t,this.disabled=r}allows(e){return!this.disabled||this.disabled[e]==0}}const Pa=n=>n;class E0{constructor(e){this.start=e.start,this.shift=e.shift||Pa,this.reduce=e.reduce||Pa,this.reuse=e.reuse||Pa,this.hash=e.hash||(()=>0),this.strict=e.strict!==!1}}class Lr extends Og{constructor(e){if(super(),this.wrappers=[],e.version!=14)throw new RangeError(`Parser version (${e.version}) doesn't match runtime version (14)`);let t=e.nodeNames.split(" ");this.minRepeatTerm=t.length;for(let l=0;l<e.repeatNodeCount;l++)t.push("");let r=Object.keys(e.topRules).map(l=>e.topRules[l][1]),i=[];for(let l=0;l<t.length;l++)i.push([]);function s(l,a,h){i[l].push([a,a.deserialize(String(h))])}if(e.nodeProps)for(let l of e.nodeProps){let a=l[0];typeof a=="string"&&(a=oe[a]);for(let h=1;h<l.length;){let c=l[h++];if(c>=0)s(c,a,l[h++]);else{let f=l[h+-c];for(let u=-c;u>0;u--)s(l[h++],a,f);h++}}}this.nodeSet=new Mh(t.map((l,a)=>dt.define({name:a>=this.minRepeatTerm?void 0:l,id:a,props:i[a],top:r.indexOf(a)>-1,error:a==0,skipped:e.skippedNodes&&e.skippedNodes.indexOf(a)>-1}))),e.propSources&&(this.nodeSet=this.nodeSet.extend(...e.propSources)),this.strict=!1,this.bufferLength=hg;let o=Zi(e.tokenData);this.context=e.context,this.specializerSpecs=e.specialized||[],this.specialized=new Uint16Array(this.specializerSpecs.length);for(let l=0;l<this.specializerSpecs.length;l++)this.specialized[l]=this.specializerSpecs[l].term;this.specializers=this.specializerSpecs.map(Gd),this.states=Zi(e.states,Uint32Array),this.data=Zi(e.stateData),this.goto=Zi(e.goto),this.maxTerm=e.maxTerm,this.tokenizers=e.tokenizers.map(l=>typeof l=="number"?new ti(o,l):l),this.topRules=e.topRules,this.dialects=e.dialects||{},this.dynamicPrecedences=e.dynamicPrecedences||null,this.tokenPrecTable=e.tokenPrec,this.termNames=e.termNames||null,this.maxNode=this.nodeSet.types.length-1,this.dialect=this.parseDialect(),this.top=this.topRules[Object.keys(this.topRules)[0]]}createParse(e,t,r){let i=new z$(this,e,t,r);for(let s of this.wrappers)i=s(i,e,t,r);return i}getGoto(e,t,r=!1){let i=this.goto;if(t>=i[0])return-1;for(let s=i[t+1];;){let o=i[s++],l=o&1,a=i[s++];if(l&&r)return a;for(let h=s+(o>>1);s<h;s++)if(i[s]==e)return a;if(l)return-1}}hasAction(e,t){let r=this.data;for(let i=0;i<2;i++)for(let s=this.stateSlot(e,i?2:1),o;;s+=3){if((o=r[s])==65535)if(r[s+1]==1)o=r[s=Ln(r,s+2)];else{if(r[s+1]==2)return Ln(r,s+2);break}if(o==t||o==0)return Ln(r,s+1)}return 0}stateSlot(e,t){return this.states[e*6+t]}stateFlag(e,t){return(this.stateSlot(e,0)&t)>0}validAction(e,t){return!!this.allActions(e,r=>r==t?!0:null)}allActions(e,t){let r=this.stateSlot(e,4),i=r?t(r):void 0;for(let s=this.stateSlot(e,1);i==null;s+=3){if(this.data[s]==65535)if(this.data[s+1]==1)s=Ln(this.data,s+2);else break;i=t(Ln(this.data,s+1))}return i}nextStates(e){let t=[];for(let r=this.stateSlot(e,1);;r+=3){if(this.data[r]==65535)if(this.data[r+1]==1)r=Ln(this.data,r+2);else break;if((this.data[r+2]&1)==0){let i=this.data[r+1];t.some((s,o)=>o&1&&s==i)||t.push(this.data[r],i)}}return t}configure(e){let t=Object.assign(Object.create(Lr.prototype),this);if(e.props&&(t.nodeSet=this.nodeSet.extend(...e.props)),e.top){let r=this.topRules[e.top];if(!r)throw new RangeError(`Invalid top rule name ${e.top}`);t.top=r}return e.tokenizers&&(t.tokenizers=this.tokenizers.map(r=>{let i=e.tokenizers.find(s=>s.from==r);return i?i.to:r})),e.specializers&&(t.specializers=this.specializers.slice(),t.specializerSpecs=this.specializerSpecs.map((r,i)=>{let s=e.specializers.find(l=>l.from==r.external);if(!s)return r;let o=Object.assign(Object.assign({},r),{external:s.to});return t.specializers[i]=Gd(o),o})),e.contextTracker&&(t.context=e.contextTracker),e.dialect&&(t.dialect=this.parseDialect(e.dialect)),e.strict!=null&&(t.strict=e.strict),e.wrap&&(t.wrappers=t.wrappers.concat(e.wrap)),e.bufferLength!=null&&(t.bufferLength=e.bufferLength),t}hasWrappers(){return this.wrappers.length>0}getName(e){return this.termNames?this.termNames[e]:String(e<=this.maxNode&&this.nodeSet.types[e].name||e)}get eofTerm(){return this.maxNode+1}get topNode(){return this.nodeSet.types[this.top[1]]}dynamicPrecedence(e){let t=this.dynamicPrecedences;return t==null?0:t[e]||0}parseDialect(e){let t=Object.keys(this.dialects),r=t.map(()=>!1);if(e)for(let s of e.split(" ")){let o=t.indexOf(s);o>=0&&(r[o]=!0)}let i=null;for(let s=0;s<t.length;s++)if(!r[s])for(let o=this.dialects[t[s]],l;(l=this.data[o++])!=65535;)(i||(i=new Uint8Array(this.maxTerm+1)))[l]=1;return new j$(e,r,i)}static deserialize(e){return new Lr(e)}}function Ln(n,e){return n[e]|n[e+1]<<16}function Y$(n){let e=null;for(let t of n){let r=t.p.stoppedAt;(t.pos==t.p.stream.end||r!=null&&t.pos>r)&&t.p.parser.stateFlag(t.state,2)&&(!e||e.score<t.score)&&(e=t)}return e}function Gd(n){if(n.external){let e=n.extend?1:0;return(t,r)=>n.external(t,r)<<1|e}return n.get}const W$=54,B$=1,I$=55,N$=2,U$=56,G$=3,Fd=4,F$=5,il=6,D0=7,q0=8,V0=9,z0=10,H$=11,K$=12,J$=13,$a=57,eT=14,Hd=58,j0=20,tT=22,Y0=23,nT=24,Wc=26,W0=27,rT=28,iT=31,sT=34,oT=36,lT=37,aT=0,cT=1,hT={area:!0,base:!0,br:!0,col:!0,command:!0,embed:!0,frame:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0,menuitem:!0},fT={dd:!0,li:!0,optgroup:!0,option:!0,p:!0,rp:!0,rt:!0,tbody:!0,td:!0,tfoot:!0,th:!0,tr:!0},Kd={dd:{dd:!0,dt:!0},dt:{dd:!0,dt:!0},li:{li:!0},option:{option:!0,optgroup:!0},optgroup:{optgroup:!0},p:{address:!0,article:!0,aside:!0,blockquote:!0,dir:!0,div:!0,dl:!0,fieldset:!0,footer:!0,form:!0,h1:!0,h2:!0,h3:!0,h4:!0,h5:!0,h6:!0,header:!0,hgroup:!0,hr:!0,menu:!0,nav:!0,ol:!0,p:!0,pre:!0,section:!0,table:!0,ul:!0},rp:{rp:!0,rt:!0},rt:{rp:!0,rt:!0},tbody:{tbody:!0,tfoot:!0},td:{td:!0,th:!0},tfoot:{tbody:!0},th:{td:!0,th:!0},thead:{tbody:!0,tfoot:!0},tr:{tr:!0}};function uT(n){return n==45||n==46||n==58||n>=65&&n<=90||n==95||n>=97&&n<=122||n>=161}function B0(n){return n==9||n==10||n==13||n==32}let Jd=null,ep=null,tp=0;function Bc(n,e){let t=n.pos+e;if(tp==t&&ep==n)return Jd;let r=n.peek(e);for(;B0(r);)r=n.peek(++e);let i="";for(;uT(r);)i+=String.fromCharCode(r),r=n.peek(++e);return ep=n,tp=t,Jd=i?i.toLowerCase():r==dT||r==pT?void 0:null}const I0=60,sl=62,tf=47,dT=63,pT=33,OT=45;function np(n,e){this.name=n,this.parent=e}const mT=[il,z0,D0,q0,V0],gT=new E0({start:null,shift(n,e,t,r){return mT.indexOf(e)>-1?new np(Bc(r,1)||"",n):n},reduce(n,e){return e==j0&&n?n.parent:n},reuse(n,e,t,r){let i=e.type.id;return i==il||i==oT?new np(Bc(r,1)||"",n):n},strict:!1}),yT=new It((n,e)=>{if(n.next!=I0){n.next<0&&e.context&&n.acceptToken($a);return}n.advance();let t=n.next==tf;t&&n.advance();let r=Bc(n,0);if(r===void 0)return;if(!r)return n.acceptToken(t?eT:il);let i=e.context?e.context.name:null;if(t){if(r==i)return n.acceptToken(H$);if(i&&fT[i])return n.acceptToken($a,-2);if(e.dialectEnabled(aT))return n.acceptToken(K$);for(let s=e.context;s;s=s.parent)if(s.name==r)return;n.acceptToken(J$)}else{if(r=="script")return n.acceptToken(D0);if(r=="style")return n.acceptToken(q0);if(r=="textarea")return n.acceptToken(V0);if(hT.hasOwnProperty(r))return n.acceptToken(z0);i&&Kd[i]&&Kd[i][r]?n.acceptToken($a,-1):n.acceptToken(il)}},{contextual:!0}),vT=new It(n=>{for(let e=0,t=0;;t++){if(n.next<0){t&&n.acceptToken(Hd);break}if(n.next==OT)e++;else if(n.next==sl&&e>=2){t>=3&&n.acceptToken(Hd,-2);break}else e=0;n.advance()}});function bT(n){for(;n;n=n.parent)if(n.name=="svg"||n.name=="math")return!0;return!1}const ST=new It((n,e)=>{if(n.next==tf&&n.peek(1)==sl){let t=e.dialectEnabled(cT)||bT(e.context);n.acceptToken(t?F$:Fd,2)}else n.next==sl&&n.acceptToken(Fd,1)});function nf(n,e,t){let r=2+n.length;return new It(i=>{for(let s=0,o=0,l=0;;l++){if(i.next<0){l&&i.acceptToken(e);break}if(s==0&&i.next==I0||s==1&&i.next==tf||s>=2&&s<r&&i.next==n.charCodeAt(s-2))s++,o++;else if((s==2||s==r)&&B0(i.next))o++;else if(s==r&&i.next==sl){l>o?i.acceptToken(e,-o):i.acceptToken(t,-(o-2));break}else if((i.next==10||i.next==13)&&l){i.acceptToken(e,1);break}else s=o=0;i.advance()}})}const xT=nf("script",W$,B$),QT=nf("style",I$,N$),wT=nf("textarea",U$,G$),kT=Cs({"Text RawText":b.content,"StartTag StartCloseTag SelfClosingEndTag EndTag":b.angleBracket,TagName:b.tagName,"MismatchedCloseTag/TagName":[b.tagName,b.invalid],AttributeName:b.attributeName,"AttributeValue UnquotedAttributeValue":b.attributeValue,Is:b.definitionOperator,"EntityReference CharacterReference":b.character,Comment:b.blockComment,ProcessingInst:b.processingInstruction,DoctypeDecl:b.documentMeta}),PT=Lr.deserialize({version:14,states:",xOVO!rOOO!WQ#tO'#CqO!]Q#tO'#CzO!bQ#tO'#C}O!gQ#tO'#DQO!lQ#tO'#DSO!qOaO'#CpO!|ObO'#CpO#XOdO'#CpO$eO!rO'#CpOOO`'#Cp'#CpO$lO$fO'#DTO$tQ#tO'#DVO$yQ#tO'#DWOOO`'#Dk'#DkOOO`'#DY'#DYQVO!rOOO%OQ&rO,59]O%ZQ&rO,59fO%fQ&rO,59iO%qQ&rO,59lO%|Q&rO,59nOOOa'#D^'#D^O&XOaO'#CxO&dOaO,59[OOOb'#D_'#D_O&lObO'#C{O&wObO,59[OOOd'#D`'#D`O'POdO'#DOO'[OdO,59[OOO`'#Da'#DaO'dO!rO,59[O'kQ#tO'#DROOO`,59[,59[OOOp'#Db'#DbO'pO$fO,59oOOO`,59o,59oO'xQ#|O,59qO'}Q#|O,59rOOO`-E7W-E7WO(SQ&rO'#CsOOQW'#DZ'#DZO(bQ&rO1G.wOOOa1G.w1G.wOOO`1G/Y1G/YO(mQ&rO1G/QOOOb1G/Q1G/QO(xQ&rO1G/TOOOd1G/T1G/TO)TQ&rO1G/WOOO`1G/W1G/WO)`Q&rO1G/YOOOa-E7[-E7[O)kQ#tO'#CyOOO`1G.v1G.vOOOb-E7]-E7]O)pQ#tO'#C|OOOd-E7^-E7^O)uQ#tO'#DPOOO`-E7_-E7_O)zQ#|O,59mOOOp-E7`-E7`OOO`1G/Z1G/ZOOO`1G/]1G/]OOO`1G/^1G/^O*PQ,UO,59_OOQW-E7X-E7XOOOa7+$c7+$cOOO`7+$t7+$tOOOb7+$l7+$lOOOd7+$o7+$oOOO`7+$r7+$rO*[Q#|O,59eO*aQ#|O,59hO*fQ#|O,59kOOO`1G/X1G/XO*kO7[O'#CvO*|OMhO'#CvOOQW1G.y1G.yOOO`1G/P1G/POOO`1G/S1G/SOOO`1G/V1G/VOOOO'#D['#D[O+_O7[O,59bOOQW,59b,59bOOOO'#D]'#D]O+pOMhO,59bOOOO-E7Y-E7YOOQW1G.|1G.|OOOO-E7Z-E7Z",stateData:",]~O!^OS~OUSOVPOWQOXROYTO[]O][O^^O`^Oa^Ob^Oc^Ox^O{_O!dZO~OfaO~OfbO~OfcO~OfdO~OfeO~O!WfOPlP!ZlP~O!XiOQoP!ZoP~O!YlORrP!ZrP~OUSOVPOWQOXROYTOZqO[]O][O^^O`^Oa^Ob^Oc^Ox^O!dZO~O!ZrO~P#dO![sO!euO~OfvO~OfwO~OS|OT}OhyO~OS!POT}OhyO~OS!ROT}OhyO~OS!TOT}OhyO~OS}OT}OhyO~O!WfOPlX!ZlX~OP!WO!Z!XO~O!XiOQoX!ZoX~OQ!ZO!Z!XO~O!YlORrX!ZrX~OR!]O!Z!XO~O!Z!XO~P#dOf!_O~O![sO!e!aO~OS!bO~OS!cO~Oi!dOSgXTgXhgX~OS!fOT!gOhyO~OS!hOT!gOhyO~OS!iOT!gOhyO~OS!jOT!gOhyO~OS!gOT!gOhyO~Of!kO~Of!lO~Of!mO~OS!nO~Ok!qO!`!oO!b!pO~OS!rO~OS!sO~OS!tO~Oa!uOb!uOc!uO!`!wO!a!uO~Oa!xOb!xOc!xO!b!wO!c!xO~Oa!uOb!uOc!uO!`!{O!a!uO~Oa!xOb!xOc!xO!b!{O!c!xO~OT~bac!dx{!d~",goto:"%p!`PPPPPPPPPPPPPPPPPPPP!a!gP!mPP!yP!|#P#S#Y#]#`#f#i#l#r#x!aP!a!aP$O$U$l$r$x%O%U%[%bPPPPPPPP%hX^OX`pXUOX`pezabcde{!O!Q!S!UR!q!dRhUR!XhXVOX`pRkVR!XkXWOX`pRnWR!XnXXOX`pQrXR!XpXYOX`pQ`ORx`Q{aQ!ObQ!QcQ!SdQ!UeZ!e{!O!Q!S!UQ!v!oR!z!vQ!y!pR!|!yQgUR!VgQjVR!YjQmWR![mQpXR!^pQtZR!`tS_O`ToXp",nodeNames:"⚠ StartCloseTag StartCloseTag StartCloseTag EndTag SelfClosingEndTag StartTag StartTag StartTag StartTag StartTag StartCloseTag StartCloseTag StartCloseTag IncompleteCloseTag Document Text EntityReference CharacterReference InvalidEntity Element OpenTag TagName Attribute AttributeName Is AttributeValue UnquotedAttributeValue ScriptText CloseTag OpenTag StyleText CloseTag OpenTag TextareaText CloseTag OpenTag CloseTag SelfClosingTag Comment ProcessingInst MismatchedCloseTag CloseTag DoctypeDecl",maxTerm:67,context:gT,nodeProps:[["closedBy",-10,1,2,3,7,8,9,10,11,12,13,"EndTag",6,"EndTag SelfClosingEndTag",-4,21,30,33,36,"CloseTag"],["openedBy",4,"StartTag StartCloseTag",5,"StartTag",-4,29,32,35,37,"OpenTag"],["group",-9,14,17,18,19,20,39,40,41,42,"Entity",16,"Entity TextContent",-3,28,31,34,"TextContent Entity"],["isolate",-11,21,29,30,32,33,35,36,37,38,41,42,"ltr",-3,26,27,39,""]],propSources:[kT],skippedNodes:[0],repeatNodeCount:9,tokenData:"!<p!aR!YOX$qXY,QYZ,QZ[$q[]&X]^,Q^p$qpq,Qqr-_rs3_sv-_vw3}wxHYx}-_}!OH{!O!P-_!P!Q$q!Q![-_![!]Mz!]!^-_!^!_!$S!_!`!;x!`!a&X!a!c-_!c!}Mz!}#R-_#R#SMz#S#T1k#T#oMz#o#s-_#s$f$q$f%W-_%W%oMz%o%p-_%p&aMz&a&b-_&b1pMz1p4U-_4U4dMz4d4e-_4e$ISMz$IS$I`-_$I`$IbMz$Ib$Kh-_$Kh%#tMz%#t&/x-_&/x&EtMz&Et&FV-_&FV;'SMz;'S;:j!#|;:j;=`3X<%l?&r-_?&r?AhMz?Ah?BY$q?BY?MnMz?MnO$q!Z$|c`PkW!a`!cpOX$qXZ&XZ[$q[^&X^p$qpq&Xqr$qrs&}sv$qvw+Pwx(tx!^$q!^!_*V!_!a&X!a#S$q#S#T&X#T;'S$q;'S;=`+z<%lO$q!R&bX`P!a`!cpOr&Xrs&}sv&Xwx(tx!^&X!^!_*V!_;'S&X;'S;=`*y<%lO&Xq'UV`P!cpOv&}wx'kx!^&}!^!_(V!_;'S&};'S;=`(n<%lO&}P'pT`POv'kw!^'k!_;'S'k;'S;=`(P<%lO'kP(SP;=`<%l'kp([S!cpOv(Vx;'S(V;'S;=`(h<%lO(Vp(kP;=`<%l(Vq(qP;=`<%l&}a({W`P!a`Or(trs'ksv(tw!^(t!^!_)e!_;'S(t;'S;=`*P<%lO(t`)jT!a`Or)esv)ew;'S)e;'S;=`)y<%lO)e`)|P;=`<%l)ea*SP;=`<%l(t!Q*^V!a`!cpOr*Vrs(Vsv*Vwx)ex;'S*V;'S;=`*s<%lO*V!Q*vP;=`<%l*V!R*|P;=`<%l&XW+UYkWOX+PZ[+P^p+Pqr+Psw+Px!^+P!a#S+P#T;'S+P;'S;=`+t<%lO+PW+wP;=`<%l+P!Z+}P;=`<%l$q!a,]``P!a`!cp!^^OX&XXY,QYZ,QZ]&X]^,Q^p&Xpq,Qqr&Xrs&}sv&Xwx(tx!^&X!^!_*V!_;'S&X;'S;=`*y<%lO&X!_-ljhS`PkW!a`!cpOX$qXZ&XZ[$q[^&X^p$qpq&Xqr-_rs&}sv-_vw/^wx(tx!P-_!P!Q$q!Q!^-_!^!_*V!_!a&X!a#S-_#S#T1k#T#s-_#s$f$q$f;'S-_;'S;=`3X<%l?Ah-_?Ah?BY$q?BY?Mn-_?MnO$q[/ebhSkWOX+PZ[+P^p+Pqr/^sw/^x!P/^!P!Q+P!Q!^/^!a#S/^#S#T0m#T#s/^#s$f+P$f;'S/^;'S;=`1e<%l?Ah/^?Ah?BY+P?BY?Mn/^?MnO+PS0rXhSqr0msw0mx!P0m!Q!^0m!a#s0m$f;'S0m;'S;=`1_<%l?Ah0m?BY?Mn0mS1bP;=`<%l0m[1hP;=`<%l/^!V1vchS`P!a`!cpOq&Xqr1krs&}sv1kvw0mwx(tx!P1k!P!Q&X!Q!^1k!^!_*V!_!a&X!a#s1k#s$f&X$f;'S1k;'S;=`3R<%l?Ah1k?Ah?BY&X?BY?Mn1k?MnO&X!V3UP;=`<%l1k!_3[P;=`<%l-_!Z3hV!`h`P!cpOv&}wx'kx!^&}!^!_(V!_;'S&};'S;=`(n<%lO&}!_4WihSkWc!ROX5uXZ7SZ[5u[^7S^p5uqr8trs7Sst>]tw8twx7Sx!P8t!P!Q5u!Q!]8t!]!^/^!^!a7S!a#S8t#S#T;{#T#s8t#s$f5u$f;'S8t;'S;=`>V<%l?Ah8t?Ah?BY5u?BY?Mn8t?MnO5u!Z5zbkWOX5uXZ7SZ[5u[^7S^p5uqr5urs7Sst+Ptw5uwx7Sx!]5u!]!^7w!^!a7S!a#S5u#S#T7S#T;'S5u;'S;=`8n<%lO5u!R7VVOp7Sqs7St!]7S!]!^7l!^;'S7S;'S;=`7q<%lO7S!R7qOa!R!R7tP;=`<%l7S!Z8OYkWa!ROX+PZ[+P^p+Pqr+Psw+Px!^+P!a#S+P#T;'S+P;'S;=`+t<%lO+P!Z8qP;=`<%l5u!_8{ihSkWOX5uXZ7SZ[5u[^7S^p5uqr8trs7Sst/^tw8twx7Sx!P8t!P!Q5u!Q!]8t!]!^:j!^!a7S!a#S8t#S#T;{#T#s8t#s$f5u$f;'S8t;'S;=`>V<%l?Ah8t?Ah?BY5u?BY?Mn8t?MnO5u!_:sbhSkWa!ROX+PZ[+P^p+Pqr/^sw/^x!P/^!P!Q+P!Q!^/^!a#S/^#S#T0m#T#s/^#s$f+P$f;'S/^;'S;=`1e<%l?Ah/^?Ah?BY+P?BY?Mn/^?MnO+P!V<QchSOp7Sqr;{rs7Sst0mtw;{wx7Sx!P;{!P!Q7S!Q!];{!]!^=]!^!a7S!a#s;{#s$f7S$f;'S;{;'S;=`>P<%l?Ah;{?Ah?BY7S?BY?Mn;{?MnO7S!V=dXhSa!Rqr0msw0mx!P0m!Q!^0m!a#s0m$f;'S0m;'S;=`1_<%l?Ah0m?BY?Mn0m!V>SP;=`<%l;{!_>YP;=`<%l8t!_>dhhSkWOX@OXZAYZ[@O[^AY^p@OqrBwrsAYswBwwxAYx!PBw!P!Q@O!Q!]Bw!]!^/^!^!aAY!a#SBw#S#TE{#T#sBw#s$f@O$f;'SBw;'S;=`HS<%l?AhBw?Ah?BY@O?BY?MnBw?MnO@O!Z@TakWOX@OXZAYZ[@O[^AY^p@Oqr@OrsAYsw@OwxAYx!]@O!]!^Az!^!aAY!a#S@O#S#TAY#T;'S@O;'S;=`Bq<%lO@O!RA]UOpAYq!]AY!]!^Ao!^;'SAY;'S;=`At<%lOAY!RAtOb!R!RAwP;=`<%lAY!ZBRYkWb!ROX+PZ[+P^p+Pqr+Psw+Px!^+P!a#S+P#T;'S+P;'S;=`+t<%lO+P!ZBtP;=`<%l@O!_COhhSkWOX@OXZAYZ[@O[^AY^p@OqrBwrsAYswBwwxAYx!PBw!P!Q@O!Q!]Bw!]!^Dj!^!aAY!a#SBw#S#TE{#T#sBw#s$f@O$f;'SBw;'S;=`HS<%l?AhBw?Ah?BY@O?BY?MnBw?MnO@O!_DsbhSkWb!ROX+PZ[+P^p+Pqr/^sw/^x!P/^!P!Q+P!Q!^/^!a#S/^#S#T0m#T#s/^#s$f+P$f;'S/^;'S;=`1e<%l?Ah/^?Ah?BY+P?BY?Mn/^?MnO+P!VFQbhSOpAYqrE{rsAYswE{wxAYx!PE{!P!QAY!Q!]E{!]!^GY!^!aAY!a#sE{#s$fAY$f;'SE{;'S;=`G|<%l?AhE{?Ah?BYAY?BY?MnE{?MnOAY!VGaXhSb!Rqr0msw0mx!P0m!Q!^0m!a#s0m$f;'S0m;'S;=`1_<%l?Ah0m?BY?Mn0m!VHPP;=`<%lE{!_HVP;=`<%lBw!ZHcW!bx`P!a`Or(trs'ksv(tw!^(t!^!_)e!_;'S(t;'S;=`*P<%lO(t!aIYlhS`PkW!a`!cpOX$qXZ&XZ[$q[^&X^p$qpq&Xqr-_rs&}sv-_vw/^wx(tx}-_}!OKQ!O!P-_!P!Q$q!Q!^-_!^!_*V!_!a&X!a#S-_#S#T1k#T#s-_#s$f$q$f;'S-_;'S;=`3X<%l?Ah-_?Ah?BY$q?BY?Mn-_?MnO$q!aK_khS`PkW!a`!cpOX$qXZ&XZ[$q[^&X^p$qpq&Xqr-_rs&}sv-_vw/^wx(tx!P-_!P!Q$q!Q!^-_!^!_*V!_!`&X!`!aMS!a#S-_#S#T1k#T#s-_#s$f$q$f;'S-_;'S;=`3X<%l?Ah-_?Ah?BY$q?BY?Mn-_?MnO$q!TM_X`P!a`!cp!eQOr&Xrs&}sv&Xwx(tx!^&X!^!_*V!_;'S&X;'S;=`*y<%lO&X!aNZ!ZhSfQ`PkW!a`!cpOX$qXZ&XZ[$q[^&X^p$qpq&Xqr-_rs&}sv-_vw/^wx(tx}-_}!OMz!O!PMz!P!Q$q!Q![Mz![!]Mz!]!^-_!^!_*V!_!a&X!a!c-_!c!}Mz!}#R-_#R#SMz#S#T1k#T#oMz#o#s-_#s$f$q$f$}-_$}%OMz%O%W-_%W%oMz%o%p-_%p&aMz&a&b-_&b1pMz1p4UMz4U4dMz4d4e-_4e$ISMz$IS$I`-_$I`$IbMz$Ib$Je-_$Je$JgMz$Jg$Kh-_$Kh%#tMz%#t&/x-_&/x&EtMz&Et&FV-_&FV;'SMz;'S;:j!#|;:j;=`3X<%l?&r-_?&r?AhMz?Ah?BY$q?BY?MnMz?MnO$q!a!$PP;=`<%lMz!R!$ZY!a`!cpOq*Vqr!$yrs(Vsv*Vwx)ex!a*V!a!b!4t!b;'S*V;'S;=`*s<%lO*V!R!%Q]!a`!cpOr*Vrs(Vsv*Vwx)ex}*V}!O!%y!O!f*V!f!g!']!g#W*V#W#X!0`#X;'S*V;'S;=`*s<%lO*V!R!&QX!a`!cpOr*Vrs(Vsv*Vwx)ex}*V}!O!&m!O;'S*V;'S;=`*s<%lO*V!R!&vV!a`!cp!dPOr*Vrs(Vsv*Vwx)ex;'S*V;'S;=`*s<%lO*V!R!'dX!a`!cpOr*Vrs(Vsv*Vwx)ex!q*V!q!r!(P!r;'S*V;'S;=`*s<%lO*V!R!(WX!a`!cpOr*Vrs(Vsv*Vwx)ex!e*V!e!f!(s!f;'S*V;'S;=`*s<%lO*V!R!(zX!a`!cpOr*Vrs(Vsv*Vwx)ex!v*V!v!w!)g!w;'S*V;'S;=`*s<%lO*V!R!)nX!a`!cpOr*Vrs(Vsv*Vwx)ex!{*V!{!|!*Z!|;'S*V;'S;=`*s<%lO*V!R!*bX!a`!cpOr*Vrs(Vsv*Vwx)ex!r*V!r!s!*}!s;'S*V;'S;=`*s<%lO*V!R!+UX!a`!cpOr*Vrs(Vsv*Vwx)ex!g*V!g!h!+q!h;'S*V;'S;=`*s<%lO*V!R!+xY!a`!cpOr!+qrs!,hsv!+qvw!-Swx!.[x!`!+q!`!a!/j!a;'S!+q;'S;=`!0Y<%lO!+qq!,mV!cpOv!,hvx!-Sx!`!,h!`!a!-q!a;'S!,h;'S;=`!.U<%lO!,hP!-VTO!`!-S!`!a!-f!a;'S!-S;'S;=`!-k<%lO!-SP!-kO{PP!-nP;=`<%l!-Sq!-xS!cp{POv(Vx;'S(V;'S;=`(h<%lO(Vq!.XP;=`<%l!,ha!.aX!a`Or!.[rs!-Ssv!.[vw!-Sw!`!.[!`!a!.|!a;'S!.[;'S;=`!/d<%lO!.[a!/TT!a`{POr)esv)ew;'S)e;'S;=`)y<%lO)ea!/gP;=`<%l!.[!R!/sV!a`!cp{POr*Vrs(Vsv*Vwx)ex;'S*V;'S;=`*s<%lO*V!R!0]P;=`<%l!+q!R!0gX!a`!cpOr*Vrs(Vsv*Vwx)ex#c*V#c#d!1S#d;'S*V;'S;=`*s<%lO*V!R!1ZX!a`!cpOr*Vrs(Vsv*Vwx)ex#V*V#V#W!1v#W;'S*V;'S;=`*s<%lO*V!R!1}X!a`!cpOr*Vrs(Vsv*Vwx)ex#h*V#h#i!2j#i;'S*V;'S;=`*s<%lO*V!R!2qX!a`!cpOr*Vrs(Vsv*Vwx)ex#m*V#m#n!3^#n;'S*V;'S;=`*s<%lO*V!R!3eX!a`!cpOr*Vrs(Vsv*Vwx)ex#d*V#d#e!4Q#e;'S*V;'S;=`*s<%lO*V!R!4XX!a`!cpOr*Vrs(Vsv*Vwx)ex#X*V#X#Y!+q#Y;'S*V;'S;=`*s<%lO*V!R!4{Y!a`!cpOr!4trs!5ksv!4tvw!6Vwx!8]x!a!4t!a!b!:]!b;'S!4t;'S;=`!;r<%lO!4tq!5pV!cpOv!5kvx!6Vx!a!5k!a!b!7W!b;'S!5k;'S;=`!8V<%lO!5kP!6YTO!a!6V!a!b!6i!b;'S!6V;'S;=`!7Q<%lO!6VP!6lTO!`!6V!`!a!6{!a;'S!6V;'S;=`!7Q<%lO!6VP!7QOxPP!7TP;=`<%l!6Vq!7]V!cpOv!5kvx!6Vx!`!5k!`!a!7r!a;'S!5k;'S;=`!8V<%lO!5kq!7yS!cpxPOv(Vx;'S(V;'S;=`(h<%lO(Vq!8YP;=`<%l!5ka!8bX!a`Or!8]rs!6Vsv!8]vw!6Vw!a!8]!a!b!8}!b;'S!8];'S;=`!:V<%lO!8]a!9SX!a`Or!8]rs!6Vsv!8]vw!6Vw!`!8]!`!a!9o!a;'S!8];'S;=`!:V<%lO!8]a!9vT!a`xPOr)esv)ew;'S)e;'S;=`)y<%lO)ea!:YP;=`<%l!8]!R!:dY!a`!cpOr!4trs!5ksv!4tvw!6Vwx!8]x!`!4t!`!a!;S!a;'S!4t;'S;=`!;r<%lO!4t!R!;]V!a`!cpxPOr*Vrs(Vsv*Vwx)ex;'S*V;'S;=`*s<%lO*V!R!;uP;=`<%l!4t!V!<TXiS`P!a`!cpOr&Xrs&}sv&Xwx(tx!^&X!^!_*V!_;'S&X;'S;=`*y<%lO&X",tokenizers:[xT,QT,wT,ST,yT,vT,0,1,2,3,4,5],topRules:{Document:[0,15]},dialects:{noMatch:0,selfClosing:509},tokenPrec:511});function N0(n,e){let t=Object.create(null);for(let r of n.getChildren(Y0)){let i=r.getChild(nT),s=r.getChild(Wc)||r.getChild(W0);i&&(t[e.read(i.from,i.to)]=s?s.type.id==Wc?e.read(s.from+1,s.to-1):e.read(s.from,s.to):"")}return t}function rp(n,e){let t=n.getChild(tT);return t?e.read(t.from,t.to):" "}function Ta(n,e,t){let r;for(let i of t)if(!i.attrs||i.attrs(r||(r=N0(n.node.parent.firstChild,e))))return{parser:i.parser};return null}function U0(n=[],e=[]){let t=[],r=[],i=[],s=[];for(let l of n)(l.tag=="script"?t:l.tag=="style"?r:l.tag=="textarea"?i:s).push(l);let o=e.length?Object.create(null):null;for(let l of e)(o[l.name]||(o[l.name]=[])).push(l);return $l((l,a)=>{let h=l.type.id;if(h==rT)return Ta(l,a,t);if(h==iT)return Ta(l,a,r);if(h==sT)return Ta(l,a,i);if(h==j0&&s.length){let c=l.node,f=c.firstChild,u=f&&rp(f,a),d;if(u){for(let p of s)if(p.tag==u&&(!p.attrs||p.attrs(d||(d=N0(f,a))))){let O=c.lastChild,m=O.type.id==lT?O.from:c.to;if(m>f.to)return{parser:p.parser,overlay:[{from:f.to,to:m}]}}}}if(o&&h==Y0){let c=l.node,f;if(f=c.firstChild){let u=o[a.read(f.from,f.to)];if(u)for(let d of u){if(d.tagName&&d.tagName!=rp(c.parent,a))continue;let p=c.lastChild;if(p.type.id==Wc){let O=p.from+1,m=p.lastChild,y=p.to-(m&&m.isError?0:1);if(y>O)return{parser:d.parser,overlay:[{from:O,to:y}]}}else if(p.type.id==W0)return{parser:d.parser,overlay:[{from:p.from,to:p.to}]}}}}return null})}const $T=107,ip=1,TT=108,CT=109,sp=2,op=110,G0=[9,10,11,12,13,32,133,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8232,8233,8239,8287,12288],_T=58,LT=40,F0=95,RT=91,Qo=45,MT=46,AT=35,ZT=37,XT=38,ET=92,DT=10,qT=42;function Qs(n){return n>=65&&n<=90||n>=97&&n<=122||n>=161}function H0(n){return n>=48&&n<=57}const VT=new It((n,e)=>{for(let t=!1,r=0,i=0;;i++){let{next:s}=n;if(Qs(s)||s==Qo||s==F0||t&&H0(s))!t&&(s!=Qo||i>0)&&(t=!0),r===i&&s==Qo&&r++,n.advance();else if(s==ET&&n.peek(1)!=DT)n.advance(),n.next>-1&&n.advance(),t=!0;else{t&&n.acceptToken(r==2&&e.canShift(sp)?sp:e.canShift(op)?op:s==LT?TT:CT);break}}}),zT=new It(n=>{if(G0.includes(n.peek(-1))){let{next:e}=n;(Qs(e)||e==F0||e==AT||e==MT||e==qT||e==RT||e==_T&&Qs(n.peek(1))||e==Qo||e==XT)&&n.acceptToken($T)}}),jT=new It(n=>{if(!G0.includes(n.peek(-1))){let{next:e}=n;if(e==ZT&&(n.advance(),n.acceptToken(ip)),Qs(e)){do n.advance();while(Qs(n.next)||H0(n.next));n.acceptToken(ip)}}}),YT=Cs({"AtKeyword import charset namespace keyframes media supports":b.definitionKeyword,"from to selector":b.keyword,NamespaceName:b.namespace,KeyframeName:b.labelName,KeyframeRangeName:b.operatorKeyword,TagName:b.tagName,ClassName:b.className,PseudoClassName:b.constant(b.className),IdName:b.labelName,"FeatureName PropertyName":b.propertyName,AttributeName:b.attributeName,NumberLiteral:b.number,KeywordQuery:b.keyword,UnaryQueryOp:b.operatorKeyword,"CallTag ValueName":b.atom,VariableName:b.variableName,Callee:b.operatorKeyword,Unit:b.unit,"UniversalSelector NestingSelector":b.definitionOperator,"MatchOp CompareOp":b.compareOperator,"ChildOp SiblingOp, LogicOp":b.logicOperator,BinOp:b.arithmeticOperator,Important:b.modifier,Comment:b.blockComment,ColorLiteral:b.color,"ParenthesizedContent StringLiteral":b.string,":":b.punctuation,"PseudoOp #":b.derefOperator,"; ,":b.separator,"( )":b.paren,"[ ]":b.squareBracket,"{ }":b.brace}),WT={__proto__:null,lang:34,"nth-child":34,"nth-last-child":34,"nth-of-type":34,"nth-last-of-type":34,dir:34,"host-context":34,url:62,"url-prefix":62,domain:62,regexp:62},BT={__proto__:null,"@import":120,"@media":154,"@charset":158,"@namespace":162,"@keyframes":168,"@supports":180},IT={__proto__:null,layer:124,not:144,only:144,selector:150},NT=Lr.deserialize({version:14,states:">`QYQ[OOO#kQ[OOP#rOWOOOOQP'#Cd'#CdOOQP'#Cc'#CcO#wQ[O'#CfO$hQXO'#CaO$rQ[O'#CiO$}Q[O'#DUO%SQ[O'#DXO%XQ[O'#D[O%XQ[O'#D_OOQP'#Ev'#EvO%yQdO'#DhO&hQ[O'#DzO%yQdO'#D|O&yQ[O'#EOO'UQ[O'#ERO'^Q[O'#EXO'lQ[O'#EZOOQS'#Eu'#EuOOQS'#E^'#E^QYQ[OOO'sQXO'#CdO(hQWO'#DdO(mQWO'#E{O(xQ[O'#E{QOQWOOP)SO#tO'#C_POOO)C@e)C@eOOQP'#Ch'#ChOOQP,59Q,59QO#wQ[O,59QO)_Q[O,59TO$}Q[O,59pO%SQ[O,59sO%XQ[O,59vO%XQ[O,59xO%XQ[O,59yO%XQ[O'#EcO)jQWO,58{O)rQ[O'#DcOOQS,58{,58{OOQP'#Cl'#ClOOQO'#DS'#DSOOQP,59T,59TO)yQWO,59TO*OQWO,59TOOQP'#DW'#DWOOQP,59p,59pOOQO'#DY'#DYO*TQ`O,59sO*nQXO,59vO+UQXO,59yOOQS'#Cq'#CqO%yQdO'#CrO+lQvO'#CtO-hQtO,5:SOOQO'#Cy'#CyO*OQWO'#CxO-rQWO'#CzO-wQ[O'#DPOOQS'#Ex'#ExOOQO'#Dn'#DnO.eQdO'#DwO.uQWO'#E|O'^Q[O'#DuO/TQWO'#DxOOQO'#E}'#E}O)mQWO,5:fO/YQpO,5:hOOQS'#EQ'#EQO/bQWO,5:jO/gQ[O,5:jOOQO'#ET'#ETO/oQWO,5:mO/tQWO,5:sO/|QWO,5:uOOQS-E8[-E8[O0UQdO,5:OO0fQ[O'#EeO0sQWO,5;gO0sQWO,5;gPOOO'#E]'#E]P1OO#tO,58yPOOO,58y,58yOOQP1G.l1G.lOOQP1G.o1G.oO)yQWO1G.oO*OQWO1G.oOOQP1G/[1G/[O1ZQ`O1G/_O1cQXO1G/bO1yQXO1G/dO2aQXO1G/eO2wQXO,5:}OOQO-E8a-E8aOOQS1G.g1G.gO3RQWO,59}O3WQ[O'#DTO3_QdO'#CpOOQP1G/_1G/_O%yQdO1G/_O3fQpO,59^OOQS,59`,59`O%yQdO,59bO3nQ[O'#DkO4PQWO1G/nO-VQ[O1G/nOOQS,59d,59dO4UQ!bO,59fOOQS'#DQ'#DQOOQS'#E`'#E`O4aQ[O,59kOOQS,59k,59kO4iQpO'#DnO4wQpO,5:ZO5PQWO,5:cOOQO'#FO'#FOO4zQpO,5:_O'^Q[O,5:]O5XQ[O'#EgO5pQWO,5;hO5{QWO,5:aO%XQ[O,5:dOOQS1G0Q1G0QOOQS1G0S1G0SOOQS1G0U1G0UO6^QWO1G0UO6cQdO'#EUOOQS1G0X1G0XOOQS1G0_1G0_OOQS1G0a1G0aO6nQtO1G/jOOQO1G/j1G/jOOQO,5;P,5;PO7UQ[O,5;POOQO-E8c-E8cO7cQWO1G1RPOOO-E8Z-E8ZPOOO1G.e1G.eOOQP7+$Z7+$ZOOQP7+$y7+$yO%yQdO7+$yOOQS1G/i1G/iO7nQXO'#EzO7xQWO,59oO7}QtO'#E_O8uQdO'#EwO9PQWO,59[O9UQpO7+$yOOQS1G.x1G.xOOQS1G.|1G.|O9^Q[O,5:VOOQS7+%Y7+%YO9cQWO7+%YOOQS1G/Q1G/QO9hQWO1G/QOOQS-E8^-E8^OOQS1G/V1G/VO%yQdO1G/uO9mQdO1G/yOOQO1G/}1G/}OOQO1G/w1G/wO9tQWO,5;ROOQO-E8e-E8eO:SQXO1G0OOOQS7+%p7+%pO:ZQYO'#CtOOQO'#EW'#EWO:iQ`O'#EVOOQO'#EV'#EVO:tQWO'#EhO:|QdO,5:pOOQS,5:p,5:pO;XQtO'#EdO%yQdO'#EdO<YQdO7+%UOOQO7+%U7+%UOOQO1G0k1G0kO<mQpO<<HeO<uQ[O'#EbO=PQWO,5;fOOQP1G/Z1G/ZOOQS-E8]-E8]O=XQdO'#EaO=cQWO,5;cOOQT1G.v1G.vOOQP<<He<<HeOOQO'#Dm'#DmO=kQWO1G/qOOQS<<Ht<<HtOOQS7+$l7+$lO=sQdO7+%aOOQO'#Dp'#DpO=zQpO7+%eOOQO7+%j7+%jOOQO,5:q,5:qO6fQdO'#EiO:tQWO,5;SOOQS,5;S,5;SOOQS-E8f-E8fOOQS1G0[1G0[O>SQtO,5;OOOQS-E8b-E8bOOQO<<Hp<<HpOOQPAN>PAN>PO?TQXO,5:|OOQO-E8`-E8`O?_QdO,5:{OOQO-E8_-E8_O9^Q[O'#EfO?iQWO7+%]OOQS7+%]7+%]OOQO<<H{<<H{OOQO<<IP<<IPO?qQdO<<IPOOQO,5;T,5;TOOQO-E8g-E8gOOQS1G0n1G0nOOQO,5;Q,5;QOOQO-E8d-E8dOOQS<<Hw<<HwO@YQWOAN>kOOQOG24VG24V",stateData:"@g~O#dOS#eQQ~OU[OX[OZTO^VO_VOrXOyWO!PYO!SZO!]cO!^]O!o^O!q_O!s`O!vaO!|bO#aRO~OQhOU[OX[OZTO^VO_VOrXOyWO!PYO!SZO!]cO!^]O!o^O!q_O!s`O!vaO!|bO#agO~O#^#oP~P!aO#elO~O#anO~OZpO^qO_qOrsOyrO!PtO!SvO#_uO~OuwO!UyO~P#|Oa!PO#`|O#a{O~O#a!QO~O#a!SO~OU[OX[OZTO^VO_VOrXOyWO!PYO!SZO#aRO~OQ!`Oc!XOg!`Oi!`Oo!^Or!_O#`![O#a!WO#m!YO~Oc!bO!j!dO!m!eO#b!aO!U#pP~Oi!jOo!^O#a!iO~Oi!lO#a!lO~Oc!bO!j!dO!m!eO#b!aO~O!Z#pP~P&hOZWX^WX^!XX_WXrWXuWXyWX!PWX!SWX!UWX#_WX~O^!qO~O!Z!rO#^#oX!T#oX~O#^#oX!T#oX~P!aO#f!uO#g!uO#h!wO~Oa!{O#`|O#a{O~OuwO!UyO~O!T#oP~P!aOc#VO~Oc#WO~Oq#XO}#YO~OZpO^qO_qOrsOyrO~Ou!Oa!P!Oa!S!Oa!U!Oa#_!Oab!Oa~P*]Ou!Ra!P!Ra!S!Ra!U!Ra#_!Rab!Ra~P*]OP#[OchXkhX!ZhX!`hX!jhX!mhX#bhXbhX!hhXQhXghXihXohXrhXuhX!YhX#^hX#`hX#ahX#mhXqhX!ThX~Oc!bO!j!dO!m!eO#b!aO!Z#pP~Ok#]O!`#^O~P-VOc#bO~Oq#fO#a#cO~OQ#jOg#jOi#jOo!^O#`![O#m!YO~Oc!bO!j!dO!m!eO#b#gO~P.POu#mO!f#lO!U#pX!Z#pX~Oc#pO~Ok#]O!Z#rO~O!Z#sO~Oi#tOo!^O~O!U#uO~O!UyO!f#lO~O!UyO!Z#xO~O!Y#zO!Z!Wa#^!Wa!T!Wa~P%yO!Z#XX#^#XX!T#XX~P!aO!Z!rO#^#oa!T#oa~O#f!uO#g!uO#h$QO~Oq$SO}$TO~Ou!Oi!P!Oi!S!Oi!U!Oi#_!Oib!Oi~P*]Ou!Qi!P!Qi!S!Qi!U!Qi#_!Qib!Qi~P*]Ou!Ri!P!Ri!S!Ri!U!Ri#_!Rib!Ri~P*]Ou#Va!U#Va~P#|O!T$UO~Ob#nP~P%XOb#kP~P%yOb$]Ok#]O~Oc$_O!Z!_X!j!_X!m!_X#b!_X~O!Z$`O~Ob$bOi$cOp$cO~Oq$eO#a#cO~O^!dXb!bX!f!bX!h!dX~O^$fO!h$gO~Ob$hO!f#lO~Oc!bO!j!dO!m!eO#b!aOu#ZX!U#ZX!Z#ZX~Ou#mO!U#pa!Z#pa~O!f#lOu!ia!U!ia!Z!iab!ia~O!Z$mO~O!T$tO#a$oO#m$nO~Ok#]Ou$vO!Y$xO!Z!Wi#^!Wi!T!Wi~P%yO!Z#Xa#^#Xa!T#Xa~P!aO!Z!rO#^#oi!T#oi~Ou${Ob#nX~P#|Ob$}O~Ok#]OQ#RXb#RXc#RXg#RXi#RXo#RXr#RXu#RX#`#RX#a#RX#m#RX~Ou%POb#kX~P%yOb%RO~Ok#]Oq%SO~O#a%TO~O!Z%VO~Ob%WO~O#b%YO~P.PO!f#lOu#Za!U#Za!Z#Za~Ob%[O~P#|OP#[OuhX!UhXbhX~O#m$nOu!yX!U!yX~Ou%^O!UyO~O!T%bO#a$oO#m$nO~Ok#]OQ#WXc#WXg#WXi#WXo#WXr#WXu#WX!Y#WX!Z#WX#^#WX#`#WX#a#WX#m#WX!T#WX~Ou$vO!Y%eO!Z!Wq#^!Wq!T!Wq~P%yOk#]Oq%fO~Ob#UXu#UX~P%XOu${Ob#na~Ob#TXu#TX~P%yOu%POb#ka~OZ%kOb%mO~Ob%nO~P%yOb%oO!h%pO~Ok#]OQ#Wac#Wag#Wai#Wao#War#Wau#Wa!Y#Wa!Z#Wa#^#Wa#`#Wa#a#Wa#m#Wa!T#Wa~Ob#Uau#Ua~P#|Ob#Tau#Ta~P%yOZ%kOb%vO~OQ#jOg#jOi#jOo!^O#`![O#b%YO#m$nO~Ob%xO~O#dp#e#mk!S#m~",goto:"/l#sPPP#tP#wP$Q$dP$QP$v$QPP$|PPP%S%]%]P%oP%]P&`&w'^PPPP%]'{P(P(V$QP(]$Q(cP$QP$Q$QPPP(i)O)]PP#wPP)dP)g)m)m)x)mP)mP)mP)m)mP#wP#wP#wP*R#wP*U*X*[*c#wP#wP*h*n*}+]+c+i+o+u+{,V,],c,iPPPPPPPPPPP,o,x-n-qP.g.j.p.|/cRmQ_dOPfjy!r#|q[OPYZfjtuvwy!r#V#p#|${qSOPYZfjtuvwy!r#V#p#|${QoTR!xpQ}VR!yqQ!y!PQ#a!]R$R!{q!`]_!X!q#W#Y#]#y$T$Y$f$v$w%P%X%ip!`]_!X!q#W#Y#]#y$T$Y$f$v$w%P%X%iU#j!b$g%pU$q#u$s%^R%]$pp!`]_!X!q#W#Y#]#y$T$Y$f$v$w%P%X%iV#j!b$g%pw!]]_!X!b!q#W#Y#]#y$T$Y$f$g$v$w%P%X%i%pp!`]_!X!q#W#Y#]#y$T$Y$f$v$w%P%X%iQ!j`U#j!b$g%pR#t!kT#d!_#eQ!OVR!zqQ!y!OR$R!zQ!RWR!|rQ!TXR!}sQzUQ#TxQ#q!gQ#w!nQ#x!oQ%`$rR%s%_SiPyQ!tjQ#{!rR$y#|ZhPjy!r#|R#`!ZQ%U$_R%t%kc!f^bc!Z!b!d#`#l#mQ#h!bQ%Z$gR%w%pR!k`R!maR#v!mS$r#u$sR%q%^V$p#u$s%^Q!vlR$P!vQfOSjPyU!pfj#|R#|!rQ$Y#WU%O$Y%X%iQ%X$fR%i%PQ#e!_R$d#eQ%Q$YR%j%QQ$|$VR%h$|QxUR#SxQ$w#yR%d$wQ!siS#}!s$OR$O!tQ%l%UR%u%lQ#n!cR$k#nQ$s#uR%a$sQ%_$rR%r%__eOPfjy!r#|^UOPfjy!r#|Q!UYQ!VZQ#OtQ#PuQ#QvQ#RwQ$V#VQ$l#pR%g${R$Z#WQ!Z]Q!h_Q#Z!XQ#y!q[$X#W$Y$f%P%X%iQ$[#YQ$^#]S$u#y$wQ$z$TR%c$vR$W#VQkPR#UyQ!g^Q!ocQ#_!ZR$a#`W!c^c!Z#`Q!nbQ#i!bQ#o!dQ$i#lR$j#mQ#k!bQ%Z$gR%w%p",nodeNames:"⚠ Unit VariableName Comment StyleSheet RuleSet UniversalSelector TagSelector TagName NestingSelector ClassSelector . ClassName PseudoClassSelector : :: PseudoClassName PseudoClassName ) ( ArgList ValueName ParenthesizedValue ColorLiteral NumberLiteral StringLiteral BinaryExpression BinOp CallExpression Callee CallLiteral CallTag ParenthesizedContent ] [ LineNames LineName , PseudoClassName ArgList IdSelector # IdName AttributeSelector AttributeName MatchOp ChildSelector ChildOp DescendantSelector SiblingSelector SiblingOp } { Block Declaration PropertyName Important ; ImportStatement AtKeyword import Layer layer LayerName KeywordQuery FeatureQuery FeatureName BinaryQuery LogicOp ComparisonQuery CompareOp UnaryQuery UnaryQueryOp ParenthesizedQuery SelectorQuery selector MediaStatement media CharsetStatement charset NamespaceStatement namespace NamespaceName KeyframesStatement keyframes KeyframeName KeyframeList KeyframeSelector KeyframeRangeName SupportsStatement supports AtRule Styles",maxTerm:126,nodeProps:[["isolate",-2,3,25,""],["openedBy",18,"(",33,"[",51,"{"],["closedBy",19,")",34,"]",52,"}"]],propSources:[YT],skippedNodes:[0,3,93],repeatNodeCount:13,tokenData:"LU~R!^OX$}X^%u^p$}pq%uqr)Xrs.Rst/utu6duv$}vw7^wx7oxy9^yz9oz{9t{|:_|}?Q}!O?c!O!P@Q!P!Q@i!Q![Ab![!]B]!]!^CX!^!_Cj!_!`Df!`!aDy!a!b$}!b!cEz!c!}$}!}#OHX#O#P$}#P#QHj#Q#R6d#R#T$}#T#UH{#U#c$}#c#dJ^#d#o$}#o#pJs#p#q6d#q#rKU#r#sKg#s#y$}#y#z%u#z$f$}$f$g%u$g#BY$}#BY#BZ%u#BZ$IS$}$IS$I_%u$I_$I|$}$I|$JO%u$JO$JT$}$JT$JU%u$JU$KV$}$KV$KW%u$KW&FU$}&FU&FV%u&FV;'S$};'S;=`LO<%lO$}`%QSOy%^z;'S%^;'S;=`%o<%lO%^`%cSp`Oy%^z;'S%^;'S;=`%o<%lO%^`%rP;=`<%l%^~%zh#d~OX%^X^'f^p%^pq'fqy%^z#y%^#y#z'f#z$f%^$f$g'f$g#BY%^#BY#BZ'f#BZ$IS%^$IS$I_'f$I_$I|%^$I|$JO'f$JO$JT%^$JT$JU'f$JU$KV%^$KV$KW'f$KW&FU%^&FU&FV'f&FV;'S%^;'S;=`%o<%lO%^~'mh#d~p`OX%^X^'f^p%^pq'fqy%^z#y%^#y#z'f#z$f%^$f$g'f$g#BY%^#BY#BZ'f#BZ$IS%^$IS$I_'f$I_$I|%^$I|$JO'f$JO$JT%^$JT$JU'f$JU$KV%^$KV$KW'f$KW&FU%^&FU&FV'f&FV;'S%^;'S;=`%o<%lO%^l)[UOy%^z#]%^#]#^)n#^;'S%^;'S;=`%o<%lO%^l)sUp`Oy%^z#a%^#a#b*V#b;'S%^;'S;=`%o<%lO%^l*[Up`Oy%^z#d%^#d#e*n#e;'S%^;'S;=`%o<%lO%^l*sUp`Oy%^z#c%^#c#d+V#d;'S%^;'S;=`%o<%lO%^l+[Up`Oy%^z#f%^#f#g+n#g;'S%^;'S;=`%o<%lO%^l+sUp`Oy%^z#h%^#h#i,V#i;'S%^;'S;=`%o<%lO%^l,[Up`Oy%^z#T%^#T#U,n#U;'S%^;'S;=`%o<%lO%^l,sUp`Oy%^z#b%^#b#c-V#c;'S%^;'S;=`%o<%lO%^l-[Up`Oy%^z#h%^#h#i-n#i;'S%^;'S;=`%o<%lO%^l-uS!Y[p`Oy%^z;'S%^;'S;=`%o<%lO%^~.UWOY.RZr.Rrs.ns#O.R#O#P.s#P;'S.R;'S;=`/o<%lO.R~.sOi~~.vRO;'S.R;'S;=`/P;=`O.R~/SXOY.RZr.Rrs.ns#O.R#O#P.s#P;'S.R;'S;=`/o;=`<%l.R<%lO.R~/rP;=`<%l.Rn/zYyQOy%^z!Q%^!Q![0j![!c%^!c!i0j!i#T%^#T#Z0j#Z;'S%^;'S;=`%o<%lO%^l0oYp`Oy%^z!Q%^!Q![1_![!c%^!c!i1_!i#T%^#T#Z1_#Z;'S%^;'S;=`%o<%lO%^l1dYp`Oy%^z!Q%^!Q![2S![!c%^!c!i2S!i#T%^#T#Z2S#Z;'S%^;'S;=`%o<%lO%^l2ZYg[p`Oy%^z!Q%^!Q![2y![!c%^!c!i2y!i#T%^#T#Z2y#Z;'S%^;'S;=`%o<%lO%^l3QYg[p`Oy%^z!Q%^!Q![3p![!c%^!c!i3p!i#T%^#T#Z3p#Z;'S%^;'S;=`%o<%lO%^l3uYp`Oy%^z!Q%^!Q![4e![!c%^!c!i4e!i#T%^#T#Z4e#Z;'S%^;'S;=`%o<%lO%^l4lYg[p`Oy%^z!Q%^!Q![5[![!c%^!c!i5[!i#T%^#T#Z5[#Z;'S%^;'S;=`%o<%lO%^l5aYp`Oy%^z!Q%^!Q![6P![!c%^!c!i6P!i#T%^#T#Z6P#Z;'S%^;'S;=`%o<%lO%^l6WSg[p`Oy%^z;'S%^;'S;=`%o<%lO%^d6gUOy%^z!_%^!_!`6y!`;'S%^;'S;=`%o<%lO%^d7QS}Sp`Oy%^z;'S%^;'S;=`%o<%lO%^b7cSXQOy%^z;'S%^;'S;=`%o<%lO%^~7rWOY7oZw7owx.nx#O7o#O#P8[#P;'S7o;'S;=`9W<%lO7o~8_RO;'S7o;'S;=`8h;=`O7o~8kXOY7oZw7owx.nx#O7o#O#P8[#P;'S7o;'S;=`9W;=`<%l7o<%lO7o~9ZP;=`<%l7on9cSc^Oy%^z;'S%^;'S;=`%o<%lO%^~9tOb~n9{UUQkWOy%^z!_%^!_!`6y!`;'S%^;'S;=`%o<%lO%^n:fWkW!SQOy%^z!O%^!O!P;O!P!Q%^!Q![>T![;'S%^;'S;=`%o<%lO%^l;TUp`Oy%^z!Q%^!Q![;g![;'S%^;'S;=`%o<%lO%^l;nYp`#m[Oy%^z!Q%^!Q![;g![!g%^!g!h<^!h#X%^#X#Y<^#Y;'S%^;'S;=`%o<%lO%^l<cYp`Oy%^z{%^{|=R|}%^}!O=R!O!Q%^!Q![=j![;'S%^;'S;=`%o<%lO%^l=WUp`Oy%^z!Q%^!Q![=j![;'S%^;'S;=`%o<%lO%^l=qUp`#m[Oy%^z!Q%^!Q![=j![;'S%^;'S;=`%o<%lO%^l>[[p`#m[Oy%^z!O%^!O!P;g!P!Q%^!Q![>T![!g%^!g!h<^!h#X%^#X#Y<^#Y;'S%^;'S;=`%o<%lO%^n?VSu^Oy%^z;'S%^;'S;=`%o<%lO%^l?hWkWOy%^z!O%^!O!P;O!P!Q%^!Q![>T![;'S%^;'S;=`%o<%lO%^n@VUZQOy%^z!Q%^!Q![;g![;'S%^;'S;=`%o<%lO%^~@nTkWOy%^z{@}{;'S%^;'S;=`%o<%lO%^~AUSp`#e~Oy%^z;'S%^;'S;=`%o<%lO%^lAg[#m[Oy%^z!O%^!O!P;g!P!Q%^!Q![>T![!g%^!g!h<^!h#X%^#X#Y<^#Y;'S%^;'S;=`%o<%lO%^jBbU^YOy%^z![%^![!]Bt!];'S%^;'S;=`%o<%lO%^bB{S_Qp`Oy%^z;'S%^;'S;=`%o<%lO%^nC^S!Z^Oy%^z;'S%^;'S;=`%o<%lO%^hCoU!hWOy%^z!_%^!_!`DR!`;'S%^;'S;=`%o<%lO%^hDYS!hWp`Oy%^z;'S%^;'S;=`%o<%lO%^lDmS!hW}SOy%^z;'S%^;'S;=`%o<%lO%^jEQV!PQ!hWOy%^z!_%^!_!`DR!`!aEg!a;'S%^;'S;=`%o<%lO%^bEnS!PQp`Oy%^z;'S%^;'S;=`%o<%lO%^bE}YOy%^z}%^}!OFm!O!c%^!c!}G[!}#T%^#T#oG[#o;'S%^;'S;=`%o<%lO%^bFrWp`Oy%^z!c%^!c!}G[!}#T%^#T#oG[#o;'S%^;'S;=`%o<%lO%^bGc[!]Qp`Oy%^z}%^}!OG[!O!Q%^!Q![G[![!c%^!c!}G[!}#T%^#T#oG[#o;'S%^;'S;=`%o<%lO%^nH^Sr^Oy%^z;'S%^;'S;=`%o<%lO%^nHoSq^Oy%^z;'S%^;'S;=`%o<%lO%^jIOUOy%^z#b%^#b#cIb#c;'S%^;'S;=`%o<%lO%^jIgUp`Oy%^z#W%^#W#XIy#X;'S%^;'S;=`%o<%lO%^jJQS!fYp`Oy%^z;'S%^;'S;=`%o<%lO%^jJaUOy%^z#f%^#f#gIy#g;'S%^;'S;=`%o<%lO%^fJxS!UUOy%^z;'S%^;'S;=`%o<%lO%^nKZS!T^Oy%^z;'S%^;'S;=`%o<%lO%^fKlU!SQOy%^z!_%^!_!`6y!`;'S%^;'S;=`%o<%lO%^`LRP;=`<%l$}",tokenizers:[zT,jT,VT,1,2,3,4,new un("m~RRYZ[z{a~~g~aO#g~~dP!P!Qg~lO#h~~",28,114)],topRules:{StyleSheet:[0,4],Styles:[1,92]},specialized:[{term:108,get:n=>WT[n]||-1},{term:59,get:n=>BT[n]||-1},{term:110,get:n=>IT[n]||-1}],tokenPrec:1441});let Ca=null;function _a(){if(!Ca&&typeof document=="object"&&document.body){let{style:n}=document.body,e=[],t=new Set;for(let r in n)r!="cssText"&&r!="cssFloat"&&typeof n[r]=="string"&&(/[A-Z]/.test(r)&&(r=r.replace(/[A-Z]/g,i=>"-"+i.toLowerCase())),t.has(r)||(e.push(r),t.add(r)));Ca=e.sort().map(r=>({type:"property",label:r,apply:r+": "}))}return Ca||[]}const lp=["active","after","any-link","autofill","backdrop","before","checked","cue","default","defined","disabled","empty","enabled","file-selector-button","first","first-child","first-letter","first-line","first-of-type","focus","focus-visible","focus-within","fullscreen","has","host","host-context","hover","in-range","indeterminate","invalid","is","lang","last-child","last-of-type","left","link","marker","modal","not","nth-child","nth-last-child","nth-last-of-type","nth-of-type","only-child","only-of-type","optional","out-of-range","part","placeholder","placeholder-shown","read-only","read-write","required","right","root","scope","selection","slotted","target","target-text","valid","visited","where"].map(n=>({type:"class",label:n})),ap=["above","absolute","activeborder","additive","activecaption","after-white-space","ahead","alias","all","all-scroll","alphabetic","alternate","always","antialiased","appworkspace","asterisks","attr","auto","auto-flow","avoid","avoid-column","avoid-page","avoid-region","axis-pan","background","backwards","baseline","below","bidi-override","blink","block","block-axis","bold","bolder","border","border-box","both","bottom","break","break-all","break-word","bullets","button","button-bevel","buttonface","buttonhighlight","buttonshadow","buttontext","calc","capitalize","caps-lock-indicator","caption","captiontext","caret","cell","center","checkbox","circle","cjk-decimal","clear","clip","close-quote","col-resize","collapse","color","color-burn","color-dodge","column","column-reverse","compact","condensed","contain","content","contents","content-box","context-menu","continuous","copy","counter","counters","cover","crop","cross","crosshair","currentcolor","cursive","cyclic","darken","dashed","decimal","decimal-leading-zero","default","default-button","dense","destination-atop","destination-in","destination-out","destination-over","difference","disc","discard","disclosure-closed","disclosure-open","document","dot-dash","dot-dot-dash","dotted","double","down","e-resize","ease","ease-in","ease-in-out","ease-out","element","ellipse","ellipsis","embed","end","ethiopic-abegede-gez","ethiopic-halehame-aa-er","ethiopic-halehame-gez","ew-resize","exclusion","expanded","extends","extra-condensed","extra-expanded","fantasy","fast","fill","fill-box","fixed","flat","flex","flex-end","flex-start","footnotes","forwards","from","geometricPrecision","graytext","grid","groove","hand","hard-light","help","hidden","hide","higher","highlight","highlighttext","horizontal","hsl","hsla","hue","icon","ignore","inactiveborder","inactivecaption","inactivecaptiontext","infinite","infobackground","infotext","inherit","initial","inline","inline-axis","inline-block","inline-flex","inline-grid","inline-table","inset","inside","intrinsic","invert","italic","justify","keep-all","landscape","large","larger","left","level","lighter","lighten","line-through","linear","linear-gradient","lines","list-item","listbox","listitem","local","logical","loud","lower","lower-hexadecimal","lower-latin","lower-norwegian","lowercase","ltr","luminosity","manipulation","match","matrix","matrix3d","medium","menu","menutext","message-box","middle","min-intrinsic","mix","monospace","move","multiple","multiple_mask_images","multiply","n-resize","narrower","ne-resize","nesw-resize","no-close-quote","no-drop","no-open-quote","no-repeat","none","normal","not-allowed","nowrap","ns-resize","numbers","numeric","nw-resize","nwse-resize","oblique","opacity","open-quote","optimizeLegibility","optimizeSpeed","outset","outside","outside-shape","overlay","overline","padding","padding-box","painted","page","paused","perspective","pinch-zoom","plus-darker","plus-lighter","pointer","polygon","portrait","pre","pre-line","pre-wrap","preserve-3d","progress","push-button","radial-gradient","radio","read-only","read-write","read-write-plaintext-only","rectangle","region","relative","repeat","repeating-linear-gradient","repeating-radial-gradient","repeat-x","repeat-y","reset","reverse","rgb","rgba","ridge","right","rotate","rotate3d","rotateX","rotateY","rotateZ","round","row","row-resize","row-reverse","rtl","run-in","running","s-resize","sans-serif","saturation","scale","scale3d","scaleX","scaleY","scaleZ","screen","scroll","scrollbar","scroll-position","se-resize","self-start","self-end","semi-condensed","semi-expanded","separate","serif","show","single","skew","skewX","skewY","skip-white-space","slide","slider-horizontal","slider-vertical","sliderthumb-horizontal","sliderthumb-vertical","slow","small","small-caps","small-caption","smaller","soft-light","solid","source-atop","source-in","source-out","source-over","space","space-around","space-between","space-evenly","spell-out","square","start","static","status-bar","stretch","stroke","stroke-box","sub","subpixel-antialiased","svg_masks","super","sw-resize","symbolic","symbols","system-ui","table","table-caption","table-cell","table-column","table-column-group","table-footer-group","table-header-group","table-row","table-row-group","text","text-bottom","text-top","textarea","textfield","thick","thin","threeddarkshadow","threedface","threedhighlight","threedlightshadow","threedshadow","to","top","transform","translate","translate3d","translateX","translateY","translateZ","transparent","ultra-condensed","ultra-expanded","underline","unidirectional-pan","unset","up","upper-latin","uppercase","url","var","vertical","vertical-text","view-box","visible","visibleFill","visiblePainted","visibleStroke","visual","w-resize","wait","wave","wider","window","windowframe","windowtext","words","wrap","wrap-reverse","x-large","x-small","xor","xx-large","xx-small"].map(n=>({type:"keyword",label:n})).concat(["aliceblue","antiquewhite","aqua","aquamarine","azure","beige","bisque","black","blanchedalmond","blue","blueviolet","brown","burlywood","cadetblue","chartreuse","chocolate","coral","cornflowerblue","cornsilk","crimson","cyan","darkblue","darkcyan","darkgoldenrod","darkgray","darkgreen","darkkhaki","darkmagenta","darkolivegreen","darkorange","darkorchid","darkred","darksalmon","darkseagreen","darkslateblue","darkslategray","darkturquoise","darkviolet","deeppink","deepskyblue","dimgray","dodgerblue","firebrick","floralwhite","forestgreen","fuchsia","gainsboro","ghostwhite","gold","goldenrod","gray","grey","green","greenyellow","honeydew","hotpink","indianred","indigo","ivory","khaki","lavender","lavenderblush","lawngreen","lemonchiffon","lightblue","lightcoral","lightcyan","lightgoldenrodyellow","lightgray","lightgreen","lightpink","lightsalmon","lightseagreen","lightskyblue","lightslategray","lightsteelblue","lightyellow","lime","limegreen","linen","magenta","maroon","mediumaquamarine","mediumblue","mediumorchid","mediumpurple","mediumseagreen","mediumslateblue","mediumspringgreen","mediumturquoise","mediumvioletred","midnightblue","mintcream","mistyrose","moccasin","navajowhite","navy","oldlace","olive","olivedrab","orange","orangered","orchid","palegoldenrod","palegreen","paleturquoise","palevioletred","papayawhip","peachpuff","peru","pink","plum","powderblue","purple","rebeccapurple","red","rosybrown","royalblue","saddlebrown","salmon","sandybrown","seagreen","seashell","sienna","silver","skyblue","slateblue","slategray","snow","springgreen","steelblue","tan","teal","thistle","tomato","turquoise","violet","wheat","white","whitesmoke","yellow","yellowgreen"].map(n=>({type:"constant",label:n}))),UT=["a","abbr","address","article","aside","b","bdi","bdo","blockquote","body","br","button","canvas","caption","cite","code","col","colgroup","dd","del","details","dfn","dialog","div","dl","dt","em","figcaption","figure","footer","form","header","hgroup","h1","h2","h3","h4","h5","h6","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","meter","nav","ol","output","p","pre","ruby","section","select","small","source","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","tr","u","ul"].map(n=>({type:"type",label:n})),GT=["@charset","@color-profile","@container","@counter-style","@font-face","@font-feature-values","@font-palette-values","@import","@keyframes","@layer","@media","@namespace","@page","@position-try","@property","@scope","@starting-style","@supports","@view-transition"].map(n=>({type:"keyword",label:n})),Tn=/^(\w[\w-]*|-\w[\w-]*|)$/,FT=/^-(-[\w-]*)?$/;function HT(n,e){var t;if((n.name=="("||n.type.isError)&&(n=n.parent||n),n.name!="ArgList")return!1;let r=(t=n.parent)===null||t===void 0?void 0:t.firstChild;return(r==null?void 0:r.name)!="Callee"?!1:e.sliceString(r.from,r.to)=="var"}const cp=new pg,KT=["Declaration"];function JT(n){for(let e=n;;){if(e.type.isTop)return e;if(!(e=e.parent))return n}}function K0(n,e,t){if(e.to-e.from>4096){let r=cp.get(e);if(r)return r;let i=[],s=new Set,o=e.cursor(Te.IncludeAnonymous);if(o.firstChild())do for(let l of K0(n,o.node,t))s.has(l.label)||(s.add(l.label),i.push(l));while(o.nextSibling());return cp.set(e,i),i}else{let r=[],i=new Set;return e.cursor().iterate(s=>{var o;if(t(s)&&s.matchContext(KT)&&((o=s.node.nextSibling)===null||o===void 0?void 0:o.name)==":"){let l=n.sliceString(s.from,s.to);i.has(l)||(i.add(l),r.push({label:l,type:"variable"}))}}),r}}const e5=n=>e=>{let{state:t,pos:r}=e,i=Ze(t).resolveInner(r,-1),s=i.type.isError&&i.from==i.to-1&&t.doc.sliceString(i.from,i.to)=="-";if(i.name=="PropertyName"||(s||i.name=="TagName")&&/^(Block|Styles)$/.test(i.resolve(i.to).name))return{from:i.from,options:_a(),validFor:Tn};if(i.name=="ValueName")return{from:i.from,options:ap,validFor:Tn};if(i.name=="PseudoClassName")return{from:i.from,options:lp,validFor:Tn};if(n(i)||(e.explicit||s)&&HT(i,t.doc))return{from:n(i)||s?i.from:r,options:K0(t.doc,JT(i),n),validFor:FT};if(i.name=="TagName"){for(let{parent:a}=i;a;a=a.parent)if(a.name=="Block")return{from:i.from,options:_a(),validFor:Tn};return{from:i.from,options:UT,validFor:Tn}}if(i.name=="AtKeyword")return{from:i.from,options:GT,validFor:Tn};if(!e.explicit)return null;let o=i.resolve(r),l=o.childBefore(r);return l&&l.name==":"&&o.name=="PseudoClassSelector"?{from:r,options:lp,validFor:Tn}:l&&l.name==":"&&o.name=="Declaration"||o.name=="ArgList"?{from:r,options:ap,validFor:Tn}:o.name=="Block"||o.name=="Styles"?{from:r,options:_a(),validFor:Tn}:null},t5=e5(n=>n.name=="VariableName"),ol=Cr.define({name:"css",parser:NT.configure({props:[Ll.add({Declaration:So()}),Rl.add({"Block KeyframeList":xg})]}),languageData:{commentTokens:{block:{open:"/*",close:"*/"}},indentOnInput:/^\s*\}$/,wordChars:"-"}});function n5(){return new Tl(ol,ol.data.of({autocomplete:t5}))}const r5=315,i5=316,hp=1,s5=2,o5=3,l5=4,a5=317,c5=319,h5=320,f5=5,u5=6,d5=0,Ic=[9,10,11,12,13,32,133,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8232,8233,8239,8287,12288],J0=125,p5=59,Nc=47,O5=42,m5=43,g5=45,y5=60,v5=44,b5=63,S5=46,x5=91,Q5=new E0({start:!1,shift(n,e){return e==f5||e==u5||e==c5?n:e==h5},strict:!1}),w5=new It((n,e)=>{let{next:t}=n;(t==J0||t==-1||e.context)&&n.acceptToken(a5)},{contextual:!0,fallback:!0}),k5=new It((n,e)=>{let{next:t}=n,r;Ic.indexOf(t)>-1||t==Nc&&((r=n.peek(1))==Nc||r==O5)||t!=J0&&t!=p5&&t!=-1&&!e.context&&n.acceptToken(r5)},{contextual:!0}),P5=new It((n,e)=>{n.next==x5&&!e.context&&n.acceptToken(i5)},{contextual:!0}),$5=new It((n,e)=>{let{next:t}=n;if(t==m5||t==g5){if(n.advance(),t==n.next){n.advance();let r=!e.context&&e.canShift(hp);n.acceptToken(r?hp:s5)}}else t==b5&&n.peek(1)==S5&&(n.advance(),n.advance(),(n.next<48||n.next>57)&&n.acceptToken(o5))},{contextual:!0});function La(n,e){return n>=65&&n<=90||n>=97&&n<=122||n==95||n>=192||!e&&n>=48&&n<=57}const T5=new It((n,e)=>{if(n.next!=y5||!e.dialectEnabled(d5)||(n.advance(),n.next==Nc))return;let t=0;for(;Ic.indexOf(n.next)>-1;)n.advance(),t++;if(La(n.next,!0)){for(n.advance(),t++;La(n.next,!1);)n.advance(),t++;for(;Ic.indexOf(n.next)>-1;)n.advance(),t++;if(n.next==v5)return;for(let r=0;;r++){if(r==7){if(!La(n.next,!0))return;break}if(n.next!="extends".charCodeAt(r))break;n.advance(),t++}}n.acceptToken(l5,-t)}),C5=Cs({"get set async static":b.modifier,"for while do if else switch try catch finally return throw break continue default case":b.controlKeyword,"in of await yield void typeof delete instanceof as satisfies":b.operatorKeyword,"let var const using function class extends":b.definitionKeyword,"import export from":b.moduleKeyword,"with debugger new":b.keyword,TemplateString:b.special(b.string),super:b.atom,BooleanLiteral:b.bool,this:b.self,null:b.null,Star:b.modifier,VariableName:b.variableName,"CallExpression/VariableName TaggedTemplateExpression/VariableName":b.function(b.variableName),VariableDefinition:b.definition(b.variableName),Label:b.labelName,PropertyName:b.propertyName,PrivatePropertyName:b.special(b.propertyName),"CallExpression/MemberExpression/PropertyName":b.function(b.propertyName),"FunctionDeclaration/VariableDefinition":b.function(b.definition(b.variableName)),"ClassDeclaration/VariableDefinition":b.definition(b.className),"NewExpression/VariableName":b.className,PropertyDefinition:b.definition(b.propertyName),PrivatePropertyDefinition:b.definition(b.special(b.propertyName)),UpdateOp:b.updateOperator,"LineComment Hashbang":b.lineComment,BlockComment:b.blockComment,Number:b.number,String:b.string,Escape:b.escape,ArithOp:b.arithmeticOperator,LogicOp:b.logicOperator,BitOp:b.bitwiseOperator,CompareOp:b.compareOperator,RegExp:b.regexp,Equals:b.definitionOperator,Arrow:b.function(b.punctuation),": Spread":b.punctuation,"( )":b.paren,"[ ]":b.squareBracket,"{ }":b.brace,"InterpolationStart InterpolationEnd":b.special(b.brace),".":b.derefOperator,", ;":b.separator,"@":b.meta,TypeName:b.typeName,TypeDefinition:b.definition(b.typeName),"type enum interface implements namespace module declare":b.definitionKeyword,"abstract global Privacy readonly override":b.modifier,"is keyof unique infer asserts":b.operatorKeyword,JSXAttributeValue:b.attributeValue,JSXText:b.content,"JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag":b.angleBracket,"JSXIdentifier JSXNameSpacedName":b.tagName,"JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName":b.attributeName,"JSXBuiltin/JSXIdentifier":b.standard(b.tagName)}),_5={__proto__:null,export:20,as:25,from:33,default:36,async:41,function:42,in:52,out:55,const:56,extends:60,this:64,true:72,false:72,null:84,void:88,typeof:92,super:108,new:142,delete:154,yield:163,await:167,class:172,public:235,private:235,protected:235,readonly:237,instanceof:256,satisfies:259,import:292,keyof:349,unique:353,infer:359,asserts:395,is:397,abstract:417,implements:419,type:421,let:424,var:426,using:429,interface:435,enum:439,namespace:445,module:447,declare:451,global:455,for:474,of:483,while:486,with:490,do:494,if:498,else:500,switch:504,case:510,try:516,catch:520,finally:524,return:528,throw:532,break:536,continue:540,debugger:544},L5={__proto__:null,async:129,get:131,set:133,declare:195,public:197,private:197,protected:197,static:199,abstract:201,override:203,readonly:209,accessor:211,new:401},R5={__proto__:null,"<":193},M5=Lr.deserialize({version:14,states:"$EOQ%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Ik'#IkO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JqO6[Q!0MxO'#JrO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO7eQMhO'#F|O9[Q`O'#F{OOQ!0Lf'#Jr'#JrOOQ!0Lb'#Jq'#JqO9aQ`O'#GwOOQ['#K^'#K^O9lQ`O'#IXO9qQ!0LrO'#IYOOQ['#J_'#J_OOQ['#I^'#I^Q`QlOOQ`QlOOO9yQ!L^O'#DvO:QQlO'#EOO:XQlO'#EQO9gQ`O'#GsO:`QMhO'#CoO:nQ`O'#EnO:yQ`O'#EyO;OQMhO'#FeO;mQ`O'#GsOOQO'#K_'#K_O;rQ`O'#K_O<QQ`O'#G{O<QQ`O'#G|O<QQ`O'#HOO9gQ`O'#HRO<wQ`O'#HUO>`Q`O'#CeO>pQ`O'#HbO>xQ`O'#HhO>xQ`O'#HjO`QlO'#HlO>xQ`O'#HnO>xQ`O'#HqO>}Q`O'#HwO?SQ!0LsO'#H}O%[QlO'#IPO?_Q!0LsO'#IRO?jQ!0LsO'#ITO9qQ!0LrO'#IVO?uQ!0MxO'#CiO@wQpO'#DlQOQ`OOO%[QlO'#EQOA_Q`O'#ETO:`QMhO'#EnOAjQ`O'#EnOAuQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Ju'#JuO%[QlO'#JuOOQO'#Jx'#JxOOQO'#Ig'#IgOBuQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J|'#J|OCqQ!0MSO'#EgOC{QpO'#EWOOQO'#Jw'#JwODaQpO'#JxOEnQpO'#EWOC{QpO'#EgPE{O&2DjO'#CbPOOO)CD|)CD|OOOO'#I_'#I_OFWO#tO,59UOOQ!0Lh,59U,59UOOOO'#I`'#I`OFfO&jO,59UOFtQ!L^O'#DcOOOO'#Ib'#IbOF{O#@ItO,59{OOQ!0Lf,59{,59{OGZQlO'#IcOGnQ`O'#JsOImQ!fO'#JsO+}QlO'#JsOItQ`O,5:ROJ[Q`O'#EpOJiQ`O'#KSOJtQ`O'#KROJtQ`O'#KROJ|Q`O,5;^OKRQ`O'#KQOOQ!0Ln,5:^,5:^OKYQlO,5:^OMWQ!0MxO,5:fOMwQ`O,5:nONbQ!0LrO'#KPONiQ`O'#KOO9aQ`O'#KOON}Q`O'#KOO! VQ`O,5;]O! [Q`O'#KOO!#aQ!fO'#JrOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$PQ!fO,5:sOOQS'#Jy'#JyOOQO-E<i-E<iO9gQ`O,5=_O!$gQ`O,5=_O!$lQlO,5;ZO!&oQMhO'#EkO!(YQ`O,5;ZO!(_QlO'#DyO!(iQpO,5;dO!(qQpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)PQlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IoO!+SQ!0LrO,5<iO%[QlO,5;eO!&oQMhO,5;eO!+qQMhO,5;eO!-cQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-jQ,UO'#FjO!.gQ,UO'#KWO!.RQ,UO'#KWO!.nQ,UO'#KWOOQO'#KW'#KWO!/SQ,UO,5<SOOOW,5<`,5<`O!/eQlO'#FvOOOW'#In'#InO7VO7dO,5<QO!/lQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0]Q$IUO'#CyOOQ!0Lh'#C}'#C}O!0pO#@ItO'#DRO!1^QMjO,5<eO!1eQ`O,5<hO!3QQ(CWO'#GXO!3_Q`O'#GYO!3dQ`O'#GYO!5SQ(CWO'#G^O!6XQpO'#GbOOQO'#Gn'#GnO!+xQMhO'#GmOOQO'#Gp'#GpO!+xQMhO'#GoO!6zQ$IUO'#JkOOQ!0Lh'#Jk'#JkO!7UQ`O'#JjO!7dQ`O'#JiO!7lQ`O'#CuOOQ!0Lh'#C{'#C{O!7}Q`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO1SQ`O'#DZO!+xQMhO'#GPO!+xQMhO'#GRO!8SQ`O'#GTO!8XQ`O'#GUO!3dQ`O'#G[O!+xQMhO'#GaO<QQ`O'#JjO!8^Q`O'#EqO!8{Q`O,5<gOOQ!0Lb'#Cr'#CrO!9TQ`O'#ErO!9}QpO'#EsOOQ!0Lb'#KQ'#KQO!:UQ!0LrO'#K`O9qQ!0LrO,5=cO`QlO,5>sOOQ['#Jg'#JgOOQ[,5>t,5>tOOQ[-E<[-E<[O!<TQ!0MxO,5:bO!9xQpO,5:`O!>nQ!0MxO,5:jO%[QlO,5:jO!AUQ!0MxO,5:lOOQO,5@y,5@yO!AuQMhO,5=_O!BTQ!0LrO'#JhO9[Q`O'#JhO!BfQ!0LrO,59ZO!BqQpO,59ZO!ByQMhO,59ZO:`QMhO,59ZO!CUQ`O,5;ZO!C^Q`O'#HaO!CrQ`O'#KcO%[QlO,5;}O!9xQpO,5<PO!CzQ`O,5=zO!DPQ`O,5=zO!DUQ`O,5=zO9qQ!0LrO,5=zO<QQ`O,5=jOOQO'#Cy'#CyO!DdQpO,5=gO!DlQMhO,5=hO!DwQ`O,5=jO!D|Q!bO,5=mO!EUQ`O'#K_O>}Q`O'#HWO9gQ`O'#HYO!EZQ`O'#HYO:`QMhO'#H[O!E`Q`O'#H[OOQ[,5=p,5=pO!EeQ`O'#H]O!EvQ`O'#CoO!E{Q`O,59PO!FVQ`O,59PO!H[QlO,59POOQ[,59P,59PO!HlQ!0LrO,59PO%[QlO,59PO!JwQlO'#HdOOQ['#He'#HeOOQ['#Hf'#HfO`QlO,5=|O!K_Q`O,5=|O`QlO,5>SO`QlO,5>UO!KdQ`O,5>WO`QlO,5>YO!KiQ`O,5>]O!KnQlO,5>cOOQ[,5>i,5>iO%[QlO,5>iO9qQ!0LrO,5>kOOQ[,5>m,5>mO# xQ`O,5>mOOQ[,5>o,5>oO# xQ`O,5>oOOQ[,5>q,5>qO#!fQpO'#D_O%[QlO'#JuO##XQpO'#JuO##cQpO'#DmO##tQpO'#DmO#&VQlO'#DmO#&^Q`O'#JtO#&fQ`O,5:WO#&kQ`O'#EtO#&yQ`O'#KTO#'RQ`O,5;_O#'WQpO'#DmO#'eQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#'lQ`O,5:oO>}Q`O,5;YO!BqQpO,5;YO!ByQMhO,5;YO:`QMhO,5;YO#'tQ`O,5@aO#'yQ07dO,5:sOOQO-E<e-E<eO#)PQ!0MSO,5;ROC{QpO,5:rO#)ZQpO,5:rOC{QpO,5;RO!BfQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#)hQ!0LrO,5;RO#)sQ!0LrO,5;RO!BqQpO,5:rOOQO,5;X,5;XO#*RQ!0LrO,5;RPOOO'#I]'#I]P#*gO&2DjO,58|POOO,58|,58|OOOO-E<]-E<]OOQ!0Lh1G.p1G.pOOOO-E<^-E<^OOOO,59},59}O#*rQ!bO,59}OOOO-E<`-E<`OOQ!0Lf1G/g1G/gO#*wQ!fO,5>}O+}QlO,5>}OOQO,5?T,5?TO#+RQlO'#IcOOQO-E<a-E<aO#+`Q`O,5@_O#+hQ!fO,5@_O#+oQ`O,5@mOOQ!0Lf1G/m1G/mO%[QlO,5@nO#+wQ`O'#IiOOQO-E<g-E<gO#+oQ`O,5@mOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@kO#,]Q!0LrO,5@kO#,nQ!0LrO,5@kO#,uQ`O,5@jO9aQ`O,5@jO#,}Q`O,5@jO#-]Q`O'#IlO#,uQ`O,5@jOOQ!0Lb1G0w1G0wO!(iQpO,5:uO!(tQpO,5:uOOQS,5:w,5:wO#-}QdO,5:wO#.VQMhO1G2yO9gQ`O1G2yOOQ!0Lf1G0u1G0uO#.eQ!0MxO1G0uO#/jQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0WQ!0MzO'#JkO!$lQlO1G0uO#2cQ!fO'#JvO%[QlO'#JvO#2mQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#2rQ`O1G1OO#5WQ!0MxO1G1PO#5_Q!0MxO1G1PO#7uQ!0MxO1G1PO#7|Q!0MxO1G1PO#:dQ!0MxO1G1PO#<zQ!0MxO1G1PO#=RQ!0MxO1G1PO#=YQ!0MxO1G1PO#?pQ!0MxO1G1PO#?wQ!0MxO1G1PO#BUQ?MtO'#CiO#DPQ?MtO1G1`O#DWQ?MtO'#JrO#DkQ!0MxO,5?ZOOQ!0Lb-E<m-E<mO#FxQ!0MxO1G1PO#GuQ!0MzO1G1POOQ!0Lf1G1P1G1PO#HxQMjO'#J{O#ISQ`O,5:xO#IXQ!0MxO1G1cO#I{Q,UO,5<WO#JTQ,UO,5<XO#J]Q,UO'#FoO#JtQ`O'#FnOOQO'#KX'#KXOOQO'#Im'#ImO#JyQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#K[Q?MtO'#JqO#KfQ`O,5<bO!)PQlO,5<bOOOW-E<l-E<lOOQ!0Lf1G1l1G1lO#KkQpO'#KWOOQ!0Lf,5<d,5<dO#KsQpO,5<dO#KxQMhO'#DTOOOO'#Ia'#IaO#LPO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8XQ`O'#IqO#L[Q`O,5<zOOQ!0Lh,5<w,5<wO!+xQMhO'#ItO#LxQMjO,5=XO!+xQMhO'#IvO#MkQMjO,5=ZO!&oQMhO,5=]OOQO1G2S1G2SO#MuQ!dO'#CrO#NYQ(CWO'#ErO$ _QpO'#GbO$ uQ!dO,5<sO$ |Q`O'#KZO9aQ`O'#KZO$![Q`O,5<uO!+xQMhO,5<tO$!aQ`O'#GZO$!rQ`O,5<tO$!wQ!dO'#GWO$#UQ!dO'#K[O$#`Q`O'#K[O!&oQMhO'#K[O$#eQ`O,5<xO$#jQlO'#JuO$#tQpO'#GcO##tQpO'#GcO$$VQ`O'#GgO!3dQ`O'#GkO$$[Q!0LrO'#IsO$$gQpO,5<|OOQ!0Lp,5<|,5<|O$$nQpO'#GcO$${QpO'#GdO$%^QpO'#GdO$%cQMjO,5=XO$%sQMjO,5=ZOOQ!0Lh,5=^,5=^O!+xQMhO,5@UO!+xQMhO,5@UO$&TQ`O'#IxO$&iQ`O,5@TO$&qQ`O,59aOOQ!0Lh,59i,59iO$'hQ$IYO,59uOOQ!0Lh'#Jo'#JoO$(ZQMjO,5<kO$(|QMjO,5<mO@oQ`O,5<oOOQ!0Lh,5<p,5<pO$)WQ`O,5<vO$)]QMjO,5<{O$)mQ`O,5@UO$){Q`O'#KOO!$lQlO1G2RO$*QQ`O1G2RO9aQ`O'#KRO9aQ`O'#EtO%[QlO'#EtO9aQ`O'#IzO$*VQ!0LrO,5@zOOQ[1G2}1G2}OOQ[1G4_1G4_OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$,XQ!0MxO1G0UOOQ[1G2y1G2yO!&oQMhO1G2yO%[QlO1G2yO#.YQ`O1G2yO$.]QMhO'#EkOOQ!0Lb,5@S,5@SO$.jQ!0LrO,5@SOOQ[1G.u1G.uO!BfQ!0LrO1G.uO!BqQpO1G.uO!ByQMhO1G.uO$.{Q`O1G0uO$/QQ`O'#CiO$/]Q`O'#KdO$/eQ`O,5={O$/jQ`O'#KdO$/oQ`O'#KdO$/}Q`O'#JQO$0]Q`O,5@}O$0eQ!fO1G1iOOQ!0Lf1G1k1G1kO9gQ`O1G3fO@oQ`O1G3fO$0lQ`O1G3fO$0qQ`O1G3fOOQ[1G3f1G3fO!DwQ`O1G3UO!&oQMhO1G3RO$0vQ`O1G3ROOQ[1G3S1G3SO!&oQMhO1G3SO$0{Q`O1G3SO$1TQpO'#HQOOQ[1G3U1G3UO!6SQpO'#I|O!D|Q!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$1]QMhO,5=tO9gQ`O,5=tO$$VQ`O,5=vO9[Q`O,5=vO!BqQpO,5=vO!ByQMhO,5=vO:`QMhO,5=vO$1kQ`O'#KbO$1vQ`O,5=wOOQ[1G.k1G.kO$1{Q!0LrO1G.kO@oQ`O1G.kO$2WQ`O1G.kO9qQ!0LrO1G.kO$4`Q!fO,5APO$4mQ`O,5APO9aQ`O,5APO$4xQlO,5>OO$5PQ`O,5>OOOQ[1G3h1G3hO`QlO1G3hOOQ[1G3n1G3nOOQ[1G3p1G3pO>xQ`O1G3rO$5UQlO1G3tO$9YQlO'#HsOOQ[1G3w1G3wO$9gQ`O'#HyO>}Q`O'#H{OOQ[1G3}1G3}O$9oQlO1G3}O9qQ!0LrO1G4TOOQ[1G4V1G4VOOQ!0Lb'#G_'#G_O9qQ!0LrO1G4XO9qQ!0LrO1G4ZO$=vQ`O,5@aO!)PQlO,5;`O9aQ`O,5;`O>}Q`O,5:XO!)PQlO,5:XO!BqQpO,5:XO$={Q?MtO,5:XOOQO,5;`,5;`O$>VQpO'#IdO$>mQ`O,5@`OOQ!0Lf1G/r1G/rO$>uQpO'#IjO$?PQ`O,5@oOOQ!0Lb1G0y1G0yO##tQpO,5:XOOQO'#If'#IfO$?XQpO,5:qOOQ!0Ln,5:q,5:qO#'oQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO>}Q`O1G0tO!BqQpO1G0tO!ByQMhO1G0tOOQ!0Lb1G5{1G5{O!BfQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$?`Q!0LrO1G0mO$?kQ!0LrO1G0mO!BqQpO1G0^OC{QpO1G0^O$?yQ!0LrO1G0mOOQO1G0^1G0^O$@_Q!0MxO1G0mPOOO-E<Z-E<ZPOOO1G.h1G.hOOOO1G/i1G/iO$@iQ!bO,5<iO$@qQ!fO1G4iOOQO1G4o1G4oO%[QlO,5>}O$@{Q`O1G5yO$ATQ`O1G6XO$A]Q!fO1G6YO9aQ`O,5?TO$AgQ!0MxO1G6VO%[QlO1G6VO$AwQ!0LrO1G6VO$BYQ`O1G6UO$BYQ`O1G6UO9aQ`O1G6UO$BbQ`O,5?WO9aQ`O,5?WOOQO,5?W,5?WO$BvQ`O,5?WO$){Q`O,5?WOOQO-E<j-E<jOOQS1G0a1G0aOOQS1G0c1G0cO#.QQ`O1G0cOOQ[7+(e7+(eO!&oQMhO7+(eO%[QlO7+(eO$CUQ`O7+(eO$CaQMhO7+(eO$CoQ!0MzO,5=XO$EzQ!0MzO,5=ZO$HVQ!0MzO,5=XO$JhQ!0MzO,5=ZO$LyQ!0MzO,59uO% OQ!0MzO,5<kO%#ZQ!0MzO,5<mO%%fQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%'wQ!0MxO7+&aO%(kQlO'#IeO%(xQ`O,5@bO%)QQ!fO,5@bOOQ!0Lf1G0P1G0PO%)[Q`O7+&jOOQ!0Lf7+&j7+&jO%)aQ?MtO,5:fO%[QlO7+&zO%)kQ?MtO,5:bO%)xQ?MtO,5:jO%*SQ?MtO,5:lO%*^QMhO'#IhO%*hQ`O,5@gOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%*pQ!jO,5<ZO!)PQlO,5<YOOQO-E<k-E<kOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%*{Q`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%+QQ!dO,59oOOOO-E<_-E<_OOQ!0Lh1G/X1G/XO%+XQ!0MxO7+'kOOQ!0Lh,5?],5?]O%+{QMhO1G2fP%,SQ`O'#IqPOQ!0Lh-E<o-E<oO%,pQMjO,5?`OOQ!0Lh-E<r-E<rO%-cQMjO,5?bOOQ!0Lh-E<t-E<tO%-mQ!dO1G2wO%-tQ!dO'#CrO%.[QMhO'#KRO$#jQlO'#JuOOQ!0Lh1G2_1G2_O%.cQ`O'#IpO%.wQ`O,5@uO%.wQ`O,5@uO%/PQ`O,5@uO%/[Q`O,5@uOOQO1G2a1G2aO%/jQMjO1G2`O!+xQMhO1G2`O%/zQ(CWO'#IrO%0XQ`O,5@vO!&oQMhO,5@vO%0aQ!dO,5@vOOQ!0Lh1G2d1G2dO%2qQ!fO'#CiO%2{Q`O,5=POOQ!0Lb,5<},5<}O%3TQpO,5<}OOQ!0Lb,5=O,5=OOClQ`O,5<}O%3`QpO,5<}OOQ!0Lb,5=R,5=RO$){Q`O,5=VOOQO,5?_,5?_OOQO-E<q-E<qOOQ!0Lp1G2h1G2hO##tQpO,5<}O$#jQlO,5=PO%3nQ`O,5=OO%3yQpO,5=OO!+xQMhO'#ItO%4sQMjO1G2sO!+xQMhO'#IvO%5fQMjO1G2uO%5pQMjO1G5pO%5zQMjO1G5pOOQO,5?d,5?dOOQO-E<v-E<vOOQO1G.{1G.{O!9xQpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%6XQ`O1G2ZO!+xQMhO1G2bO!+xQMhO1G5pO!+xQMhO1G5pO%6^Q!0MxO7+'mOOQ!0Lf7+'m7+'mO!$lQlO7+'mO%7QQ`O,5;`OOQ!0Lb,5?f,5?fOOQ!0Lb-E<x-E<xO%7VQ!dO'#K]O#'oQ`O7+(eO4UQ!fO7+(eO$CXQ`O7+(eO%7aQ!0MvO'#CiO%7tQ!0MvO,5=SO%8fQ`O,5=SO%8nQ`O,5=SOOQ!0Lb1G5n1G5nOOQ[7+$a7+$aO!BfQ!0LrO7+$aO!BqQpO7+$aO!$lQlO7+&aO%8sQ`O'#JPO%9[Q`O,5AOOOQO1G3g1G3gO9gQ`O,5AOO%9[Q`O,5AOO%9dQ`O,5AOOOQO,5?l,5?lOOQO-E=O-E=OOOQ!0Lf7+'T7+'TO%9iQ`O7+)QO9qQ!0LrO7+)QO9gQ`O7+)QO@oQ`O7+)QOOQ[7+(p7+(pO%9nQ!0MvO7+(mO!&oQMhO7+(mO!DrQ`O7+(nOOQ[7+(n7+(nO!&oQMhO7+(nO%9xQ`O'#KaO%:TQ`O,5=lOOQO,5?h,5?hOOQO-E<z-E<zOOQ[7+(s7+(sO%;gQpO'#HZOOQ[1G3`1G3`O!&oQMhO1G3`O%[QlO1G3`O%;nQ`O1G3`O%;yQMhO1G3`O9qQ!0LrO1G3bO$$VQ`O1G3bO9[Q`O1G3bO!BqQpO1G3bO!ByQMhO1G3bO%<XQ`O'#JOO%<mQ`O,5@|O%<uQpO,5@|OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@oQ`O7+$VO9qQ!0LrO7+$VO%=QQ`O7+$VO%[QlO1G6kO%[QlO1G6lO%=VQ!0LrO1G6kO%=aQlO1G3jO%=hQ`O1G3jO%=mQlO1G3jOOQ[7+)S7+)SO9qQ!0LrO7+)^O`QlO7+)`OOQ['#Kg'#KgOOQ['#JR'#JRO%=tQlO,5>_OOQ[,5>_,5>_O%[QlO'#HtO%>RQ`O'#HvOOQ[,5>e,5>eO9aQ`O,5>eOOQ[,5>g,5>gOOQ[7+)i7+)iOOQ[7+)o7+)oOOQ[7+)s7+)sOOQ[7+)u7+)uO%>WQpO1G5{O%>rQ?MtO1G0zO%>|Q`O1G0zOOQO1G/s1G/sO%?XQ?MtO1G/sO>}Q`O1G/sO!)PQlO'#DmOOQO,5?O,5?OOOQO-E<b-E<bOOQO,5?U,5?UOOQO-E<h-E<hO!BqQpO1G/sOOQO-E<d-E<dOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#'oQ`O7+%uOOQ!0Lf7+&`7+&`O>}Q`O7+&`O!BqQpO7+&`OOQO7+%x7+%xO$@_Q!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%?cQ!0LrO7+&XO!BfQ!0LrO7+%xO!BqQpO7+%xO%?nQ!0LrO7+&XO%?|Q!0MxO7++qO%[QlO7++qO%@^Q`O7++pO%@^Q`O7++pOOQO1G4r1G4rO9aQ`O1G4rO%@fQ`O1G4rOOQS7+%}7+%}O#'oQ`O<<LPO4UQ!fO<<LPO%@tQ`O<<LPOOQ[<<LP<<LPO!&oQMhO<<LPO%[QlO<<LPO%@|Q`O<<LPO%AXQ!0MzO,5?`O%CdQ!0MzO,5?bO%EoQ!0MzO1G2`O%HQQ!0MzO1G2sO%J]Q!0MzO1G2uO%LhQ!fO,5?PO%[QlO,5?POOQO-E<c-E<cO%LrQ`O1G5|OOQ!0Lf<<JU<<JUO%LzQ?MtO1G0uO& RQ?MtO1G1PO& YQ?MtO1G1PO&#ZQ?MtO1G1PO&#bQ?MtO1G1PO&%cQ?MtO1G1PO&'dQ?MtO1G1PO&'kQ?MtO1G1PO&'rQ?MtO1G1PO&)sQ?MtO1G1PO&)zQ?MtO1G1PO&*RQ!0MxO<<JfO&+yQ?MtO1G1PO&,vQ?MvO1G1PO&-yQ?MvO'#JkO&0PQ?MtO1G1cO&0^Q?MtO1G0UO&0hQMjO,5?SOOQO-E<f-E<fO!)PQlO'#FqOOQO'#KY'#KYOOQO1G1u1G1uO&0rQ`O1G1tO&0wQ?MtO,5?ZOOOW7+'h7+'hOOOO1G/Z1G/ZO&1RQ!dO1G4wOOQ!0Lh7+(Q7+(QP!&oQMhO,5?]O!+xQMhO7+(cO&1YQ`O,5?[O9aQ`O,5?[OOQO-E<n-E<nO&1hQ`O1G6aO&1hQ`O1G6aO&1pQ`O1G6aO&1{QMjO7+'zO&2]Q!dO,5?^O&2gQ`O,5?^O!&oQMhO,5?^OOQO-E<p-E<pO&2lQ!dO1G6bO&2vQ`O1G6bO&3OQ`O1G2kO!&oQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%3TQpO1G2iO!BqQpO1G2iOClQ`O1G2iOOQ!0Lb1G2q1G2qO&3TQpO1G2iO&3cQ`O1G2kO$){Q`O1G2jOClQ`O1G2jO$#jQlO1G2kO&3kQ`O1G2jO&4_QMjO,5?`OOQ!0Lh-E<s-E<sO&5QQMjO,5?bOOQ!0Lh-E<u-E<uO!+xQMhO7++[OOQ!0Lh1G/c1G/cO&5[Q`O1G/cOOQ!0Lh7+'u7+'uO&5aQMjO7+'|O&5qQMjO7++[O&5{QMjO7++[O&6YQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&6|Q`O1G0zO!&oQMhO'#IyO&7RQ`O,5@wO&9TQ!fO<<LPO!&oQMhO1G2nO&9[Q!0LrO1G2nOOQ[<<G{<<G{O!BfQ!0LrO<<G{O&9mQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?k,5?kO&:aQ`O,5?kO&:fQ`O,5?kOOQO-E<}-E<}O&:tQ`O1G6jO&:tQ`O1G6jO9gQ`O1G6jO@oQ`O<<LlOOQ[<<Ll<<LlO&:|Q`O<<LlO9qQ!0LrO<<LlOOQ[<<LX<<LXO%9nQ!0MvO<<LXOOQ[<<LY<<LYO!DrQ`O<<LYO&;RQpO'#I{O&;^Q`O,5@{O!)PQlO,5@{OOQ[1G3W1G3WOOQO'#I}'#I}O9qQ!0LrO'#I}O&;fQpO,5=uOOQ[,5=u,5=uO&;mQpO'#EgO&;tQpO'#GeO&;yQ`O7+(zO&<OQ`O7+(zOOQ[7+(z7+(zO!&oQMhO7+(zO%[QlO7+(zO&<WQ`O7+(zOOQ[7+(|7+(|O9qQ!0LrO7+(|O$$VQ`O7+(|O9[Q`O7+(|O!BqQpO7+(|O&<cQ`O,5?jOOQO-E<|-E<|OOQO'#H^'#H^O&<nQ`O1G6hO9qQ!0LrO<<GqOOQ[<<Gq<<GqO@oQ`O<<GqO&<vQ`O7+,VO&<{Q`O7+,WO%[QlO7+,VO%[QlO7+,WOOQ[7+)U7+)UO&=QQ`O7+)UO&=VQlO7+)UO&=^Q`O7+)UOOQ[<<Lx<<LxOOQ[<<Lz<<LzOOQ[-E=P-E=POOQ[1G3y1G3yO&=cQ`O,5>`OOQ[,5>b,5>bO&=hQ`O1G4PO9aQ`O7+&fO!)PQlO7+&fOOQO7+%_7+%_O&=mQ?MtO1G6YO>}Q`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO>}Q`O<<IzOOQO<<Is<<IsO$@_Q!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!BfQ!0LrO<<IdO&=wQ!0LrO<<IsO&>SQ!0MxO<= ]O&>dQ`O<= [OOQO7+*^7+*^O9aQ`O7+*^OOQ[ANAkANAkO&>lQ!fOANAkO!&oQMhOANAkO#'oQ`OANAkO4UQ!fOANAkO&>sQ`OANAkO%[QlOANAkO&>{Q!0MzO7+'zO&A^Q!0MzO,5?`O&CiQ!0MzO,5?bO&EtQ!0MzO7+'|O&HVQ!fO1G4kO&HaQ?MtO7+&aO&JeQ?MvO,5=XO&LlQ?MvO,5=ZO&L|Q?MvO,5=XO&M^Q?MvO,5=ZO&MnQ?MvO,59uO' tQ?MvO,5<kO'#wQ?MvO,5<mO'&]Q?MvO,5<{O'(RQ?MtO7+'kO'(`Q?MtO7+'mO'(mQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*c7+*cO'(rQMjO<<K}OOQO1G4v1G4vO'(yQ`O1G4vO')UQ`O1G4vO')dQ`O7++{O')dQ`O7++{O!&oQMhO1G4xO')lQ!dO1G4xO')vQ`O7++|O'*OQ`O7+(VO'*ZQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!BqQpO7+(TOClQ`O7+(TO'*eQ`O7+(VO!&oQMhO7+(VO$){Q`O7+(UO'*jQ`O7+(VOClQ`O7+(UO'*rQMjO<<NvOOQ!0Lh7+$}7+$}O!+xQMhO<<NvO'*|Q!dO,5?eOOQO-E<w-E<wO'+WQ!0MvO7+(YO!&oQMhO7+(YOOQ[AN=gAN=gO9gQ`O1G5VOOQO1G5V1G5VO'+hQ`O1G5VO'+mQ`O7+,UO'+mQ`O7+,UO9qQ!0LrOANBWO@oQ`OANBWOOQ[ANBWANBWOOQ[ANAsANAsOOQ[ANAtANAtO'+uQ`O,5?gOOQO-E<y-E<yO',QQ?MtO1G6gOOQO,5?i,5?iOOQO-E<{-E<{OOQ[1G3a1G3aO',[Q`O,5=POOQ[<<Lf<<LfO!&oQMhO<<LfO&;yQ`O<<LfO',aQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9qQ!0LrO<<LhO$$VQ`O<<LhO9[Q`O<<LhO',iQpO1G5UO',tQ`O7+,SOOQ[AN=]AN=]O9qQ!0LrOAN=]OOQ[<= q<= qOOQ[<= r<= rO',|Q`O<= qO'-RQ`O<= rOOQ[<<Lp<<LpO'-WQ`O<<LpO'-]QlO<<LpOOQ[1G3z1G3zO>}Q`O7+)kO'-dQ`O<<JQO'-oQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$@_Q!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<Mx<<MxOOQ[G27VG27VO!&oQMhOG27VO#'oQ`OG27VO'-yQ!fOG27VO4UQ!fOG27VO'.QQ`OG27VO'.YQ?MtO<<JfO'.gQ?MvO1G2`O'0]Q?MvO,5?`O'2`Q?MvO,5?bO'4cQ?MvO1G2sO'6fQ?MvO1G2uO'8iQ?MtO<<KXO'8vQ?MtO<<I{OOQO1G1w1G1wO!+xQMhOANAiOOQO7+*b7+*bO'9TQ`O7+*bO'9`Q`O<= gO'9hQ!dO7+*dOOQ!0Lb<<Kq<<KqO$){Q`O<<KqOClQ`O<<KqO'9rQ`O<<KqO!&oQMhO<<KqOOQ!0Lb<<Ko<<KoO!BqQpO<<KoO'9}Q!dO<<KqOOQ!0Lb<<Kp<<KpO':XQ`O<<KqO!&oQMhO<<KqO$){Q`O<<KpO':^QMjOANDbO':hQ!0MvO<<KtOOQO7+*q7+*qO9gQ`O7+*qO':xQ`O<= pOOQ[G27rG27rO9qQ!0LrOG27rO!)PQlO1G5RO';QQ`O7+,RO';YQ`O1G2kO&;yQ`OANBQOOQ[ANBQANBQO!&oQMhOANBQO';_Q`OANBQOOQ[ANBSANBSO9qQ!0LrOANBSO$$VQ`OANBSOOQO'#H_'#H_OOQO7+*p7+*pOOQ[G22wG22wOOQ[ANE]ANE]OOQ[ANE^ANE^OOQ[ANB[ANB[O';gQ`OANB[OOQ[<<MV<<MVO!)PQlOAN?lOOQOG24yG24yO$@_Q!0MxOG24yO#'oQ`OLD,qOOQ[LD,qLD,qO!&oQMhOLD,qO';lQ!fOLD,qO';sQ?MvO7+'zO'=iQ?MvO,5?`O'?lQ?MvO,5?bO'AoQ?MvO7+'|O'CeQMjOG27TOOQO<<M|<<M|OOQ!0LbANA]ANA]O$){Q`OANA]OClQ`OANA]O'CuQ!dOANA]OOQ!0LbANAZANAZO'C|Q`OANA]O!&oQMhOANA]O'DXQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N]<<N]OOQ[LD-^LD-^O'DcQ?MtO7+*mOOQO'#Gf'#GfOOQ[G27lG27lO&;yQ`OG27lO!&oQMhOG27lOOQ[G27nG27nO9qQ!0LrOG27nOOQ[G27vG27vO'DmQ?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#'oQ`O!$(!]O!&oQMhO!$(!]O'DwQ!0MzOG27TOOQ!0LbG26wG26wO$){Q`OG26wO'GYQ`OG26wOClQ`OG26wO'GeQ!dOG26wO!&oQMhOG26wOOQ[LD-WLD-WO&;yQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#'oQ`O!)9EwOOQ!0LbLD,cLD,cO$){Q`OLD,cOClQ`OLD,cO'GlQ`OLD,cO'GwQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'HOQ?MvOG27TOOQ!0Lb!$( }!$( }O$){Q`O!$( }OClQ`O!$( }O'ItQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$){Q`O!)9EiOClQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$){Q`O!.K;TOOQ!0Lb!4/0o!4/0oO!)PQlO'#DzO1PQ`O'#EXO'JPQ!fO'#JqO'JWQ!L^O'#DvO'J_QlO'#EOO'JfQ!fO'#CiO'L|Q!fO'#CiO!)PQlO'#EQO'M^QlO,5;ZO!)PQlO,5;eO!)PQlO,5;eO!)PQlO,5;eO!)PQlO,5;eO!)PQlO,5;eO!)PQlO,5;eO!)PQlO,5;eO!)PQlO,5;eO!)PQlO,5;eO!)PQlO,5;eO!)PQlO'#IoO( aQ`O,5<iO!)PQlO,5;eO( iQMhO,5;eO(#SQMhO,5;eO!)PQlO,5;wO!&oQMhO'#GmO( iQMhO'#GmO!&oQMhO'#GoO( iQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&oQMhO'#GPO( iQMhO'#GPO!&oQMhO'#GRO( iQMhO'#GRO!&oQMhO'#GaO( iQMhO'#GaO!)PQlO,5:jO(#ZQpO'#D_O(#eQpO'#JuO!)PQlO,5@nO'M^QlO1G0uO(#oQ?MtO'#CiO!)PQlO1G2PO!&oQMhO'#ItO( iQMhO'#ItO!&oQMhO'#IvO( iQMhO'#IvO(#yQ!dO'#CrO!&oQMhO,5<tO( iQMhO,5<tO'M^QlO1G2RO!)PQlO7+&zO!&oQMhO1G2`O( iQMhO1G2`O!&oQMhO'#ItO( iQMhO'#ItO!&oQMhO'#IvO( iQMhO'#IvO!&oQMhO1G2bO( iQMhO1G2bO'M^QlO7+'mO'M^QlO7+&aO!&oQMhOANAiO( iQMhOANAiO($^Q`O'#EoO($cQ`O'#EoO($kQ`O'#F]O($pQ`O'#EyO($uQ`O'#KSO(%QQ`O'#KQO(%]Q`O,5;ZO(%bQMjO,5<eO(%iQ`O'#GYO(%nQ`O'#GYO(%sQ`O,5<gO(%{Q`O,5;ZO(&TQ?MtO1G1`O(&[Q`O,5<tO(&aQ`O,5<tO(&fQ`O,5<vO(&kQ`O,5<vO(&pQ`O1G2RO(&uQ`O1G0uO(&zQMjO<<K}O('RQMjO<<K}O7eQMhO'#F|O9[Q`O'#F{OAjQ`O'#EnO!)PQlO,5;tO!3dQ`O'#GYO!3dQ`O'#GYO!3dQ`O'#G[O!3dQ`O'#G[O!+xQMhO7+(cO!+xQMhO7+(cO%-mQ!dO1G2wO%-mQ!dO1G2wO!&oQMhO,5=]O!&oQMhO,5=]",stateData:"((X~O'{OS'|OSTOS'}RQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&V!WO&]!XO&_!YO&a!ZO&c![O&f!]O&l!^O&r!_O&t!`O&v!aO&x!bO&z!cO(SSO(UTO(XUO(`VO(n[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(S!dO(UTO(XUO(`VO(n[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|;wO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(T!lO(UTO(XUO(d!mO(n!sO~O'}!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'y]X(`]X(q]X(x]X(y]X~O!g%RX~P(qO_!}O(U#PO(V!}O(W#PO~O_#QO(W#PO(X#PO(Y#QO~Ox#SO!U#TO(a#TO(b#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(S;{O(UTO(XUO(`VO(n[O~O![#ZO!]#WO!Y(gP!Y(uP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(UTO(XUO(`VO(n[O~Op#mO![#iO!|]O#i#lO#j#iO(S;|O!k(rP~P.iO!l#oO(S#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(`VO(q$YO(x#|O(y#}O~Oa(eX'y(eX'v(eX!k(eX!Y(eX!_(eX%i(eX!g(eX~P1qO#S$dO#`$eO$Q$eOP(fXR(fX[(fXj(fXr(fX!Q(fX!S(fX!](fX!l(fX!p(fX#R(fX#n(fX#o(fX#p(fX#q(fX#r(fX#s(fX#t(fX#u(fX#v(fX#x(fX#z(fX#{(fX(`(fX(q(fX(x(fX(y(fX!_(fX%i(fX~Oa(fX'y(fX'v(fX!Y(fX!k(fXv(fX!g(fX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%cOk%cOl%cOp%WOr%XOs$tOt$tOz%YO|%ZO!O%[O!S${O!_$|O!i%aO!l$xO#j%bO$W%_O$t%]O$v%^O$y%`O(S$sO(UTO(XUO(`$uO(x$}O(y%POg(]P~O!l%dO~O!S%gO!_%hO(S%fO~O!g%lO~Oa%mO'y%mO~O!Q%qO~P%[O(T!lO~P%[O%n%uO~P%[Oh%VO!l%dO(S%fO(T!lO~Oe%|O!l%dO(S%fO~Oj$RO~O!Q&RO!_&OO!l&QO%j&UO(S%fO(T!lO(UTO(XUO`)VP~O!x#sO~O%s&WO!S)RX!_)RX(S)RX~O(S&XO~Ol!PO!u&^O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&cOe&bO!x&`O%h&aO%{&_O~P<VOd&fOeyOl!PO!_&eO!u&^O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&iO#`&lO%j&gO(T!lO~P=[O!l&mO!u&qO~O!l#oO~O!_XO~Oa%mO'w&yO'y%mO~Oa%mO'w&|O'y%mO~Oa%mO'w'OO'y%mO~O'v]X!Y]Xv]X!k]X&Z]X!_]X%i]X!g]X~P(qO!b']O!c'UO!d'UO(T!lO(UTO(XUO~Os'SO!S'RO!['VO(d'QO!^(hP!^(wP~P@cOn'`O!_'^O(S%fO~Oe'eO!l%dO(S%fO~O!Q&RO!l&QO~Os!nO!S!oO!|;wO#T!pO#U!pO#W!pO#X!pO(T!lO(UTO(XUO(d!mO(n!sO~O!b'kO!c'jO!d'jO#V!pO#['lO#]'lO~PA}Oa%mOh%VO!g#vO!l%dO'y%mO(q'nO~O!p'rO#`'pO~PC]Os!nO!S!oO(UTO(XUO(d!mO(n!sO~O!_XOs(lX!S(lX!b(lX!c(lX!d(lX!|(lX#T(lX#U(lX#V(lX#W(lX#X(lX#[(lX#](lX(T(lX(U(lX(X(lX(d(lX(n(lX~O!c'jO!d'jO(T!lO~PC{O(O'vO(P'vO(Q'xO~O_!}O(U'zO(V!}O(W'zO~O_#QO(W'zO(X'zO(Y#QO~Ov'|O~P%[Ox#SO!U#TO(a#TO(b(PO~O![(RO!Y'VX!Y']X!]'VX!]']X~P+}O!](TO!Y(gX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](TO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(`VO(q$YO(x#|O(y#}O~O!Y(gX~PGvO!Y(YO~O!Y(tX!](tX!g(tX!k(tX(q(tX~O#`(tX#k#dX!^(tX~PIyO#`(ZO!Y(vX!](vX~O!]([O!Y(uX~O!Y(_O~O#`$eO~PIyO!^(`O~P`OR#zO!Q#yO!S#{O!l#xO(`VOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(q!na(x!na(y!na~Oa!na'y!na'v!na!Y!na!k!nav!na!_!na%i!na!g!na~PKaO!k(aO~O!g#vO#`(bO(q'nO!](sXa(sX'y(sX~O!k(sX~PM|O!S%gO!_%hO!|]O#i(gO#j(fO(S%fO~O!](hO!k(rX~O!k(jO~O!S%gO!_%hO#j(fO(S%fO~OP(fXR(fX[(fXj(fXr(fX!Q(fX!S(fX!](fX!l(fX!p(fX#R(fX#n(fX#o(fX#p(fX#q(fX#r(fX#s(fX#t(fX#u(fX#v(fX#x(fX#z(fX#{(fX(`(fX(q(fX(x(fX(y(fX~O!g#vO!k(fX~P! jOR(lO!Q(kO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(S!{a~P!#kO!x(pO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(S!dO(UTO(XUO(`VO(n[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<eO!S${O!_$|O!i=vO!l$xO#j<kO$W%_O$t<gO$v<iO$y%`O(S(tO(UTO(XUO(`$uO(x$}O(y%PO~O#k(vO~O![(xO!k(jP~P%[O(d(zO(n[O~O!S(|O!l#xO(d(zO(n[O~OP;vOQ;vOSfOd=rOe!iOpkOr;vOskOtkOzkO|;vO!O;vO!SWO!WkO!XkO!_!eO!i;yO!lZO!o;vO!p;vO!q;vO!s;zO!u;}O!x!hO$W!kO$n=pO(S)ZO(UTO(XUO(`VO(n[O~O!]$_Oa$qa'y$qa'v$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)bO~P!&oOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%[O!S${O!_$|O!i%aO!l$xO#j%bO$W%_O$t%]O$v%^O$y%`O(S(tO(UTO(XUO(`$uO(x$}O(y%PO~Og(oP~P!+xO!Q)gO!g)fO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)fO!_(zX$Z(zX$](zX$_(zX$f(zX~O!Q)gO~P!.RO!Q)gO!_(zX$Z(zX$](zX$_(zX$f(zX~O!_)iO$Z)mO$])hO$_)hO$f)nO~O![)qO~P!)PO$]$hO$_$gO$f)uO~On$zX!Q$zX#S$zX'x$zX(x$zX(y$zX~OgmXg$zXnmX!]mX#`mX~P!/wOx)wO(a)xO(b)zO~On*TO!Q)|O'x)}O(x$}O(y%PO~Og){O~P!0{Og*UO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<eO!S*WO!_*XO!i=vO!l$xO#j<kO$W%_O$t<gO$v<iO$y%`O(UTO(XUO(`$uO(x$}O(y%PO~O![*[O(S*VO!k(}P~P!1jO#k*^O~O!l*_O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<eO!S${O!_$|O!i=vO!l$xO#j<kO$W%_O$t<gO$v<iO$y%`O(S*aO(UTO(XUO(`$uO(x$}O(y%PO~O![*dO!Y)OP~P!3iOr*pOs!nO!S*fO!b*nO!c*hO!d*hO!l*_O#[*oO%`*jO(T!lO(UTO(XUO(d!mO~O!^*mO~P!5^O#S$dOn(_X!Q(_X'x(_X(x(_X(y(_X!](_X#`(_X~Og(_X$O(_X~P!6`On*uO#`*tOg(^X!](^X~O!]*vOg(]X~Oj%cOk%cOl%cO(S&XOg(]P~Os*yO~O!l+OO~O(S(tO~Op+TO!S%gO![#iO!_%hO!|]O#i#lO#j#iO(S%fO!k(rP~O!g#vO#k+UO~O!S%gO![+WO!]([O!_%hO(S%fO!Y(uP~Os'YO!S+YO![+XO(UTO(XUO(d(zO~O!^(wP~P!9iO!]+ZOa)SX'y)SX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(`VO(q$YO(x#|O(y#}O~Oa!ja!]!ja'y!ja'v!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:aOR#zO!Q#yO!S#{O!l#xO(`VOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(q!ra(x!ra(y!ra~Oa!ra'y!ra'v!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!<wOR#zO!Q#yO!S#{O!l#xO(`VOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(q!ta(x!ta(y!ta~Oa!ta'y!ta'v!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?_Oh%VOn+dO!_'^O%i+cO~O!g+fOa([X!_([X'y([X!]([X~Oa%mO!_XO'y%mO~Oh%VO!l%dO~Oh%VO!l%dO(S%fO~O!g#vO#k(vO~Ob+qO%j+rO(S+nO(UTO(XUO!^)WP~O!]+sO`)VX~O[+wO~O`+xO~O!_&OO(S%fO(T!lO`)VP~Oh%VO#`+}O~Oh%VOn,QO!_$|O~O!_,SO~O!Q,UO!_XO~O%n%uO~O!x,ZO~Oe,`O~Ob,aO(S#nO(UTO(XUO!^)UP~Oe%|O~O%j!QO(S&XO~P=[O[,fO`,eO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(UTO(XUO(`VO(n[O~O!_!eO!u!gO$W!kO(S!dO~P!F_O`,eOa%mO'y%mO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(S!dO(UTO(XUO(`VO(n[O~Oa,kOl!OO!uwO%l!OO%m!OO%n!OO~P!HwO!l&mO~O&],qO~O!_,sO~O&n,uO&p,vOP&kaQ&kaS&kaY&kaa&kad&kae&kal&kap&kar&kas&kat&kaz&ka|&ka!O&ka!S&ka!W&ka!X&ka!_&ka!i&ka!l&ka!o&ka!p&ka!q&ka!s&ka!u&ka!x&ka!|&ka$W&ka$n&ka%h&ka%j&ka%l&ka%m&ka%n&ka%q&ka%s&ka%v&ka%w&ka%y&ka&V&ka&]&ka&_&ka&a&ka&c&ka&f&ka&l&ka&r&ka&t&ka&v&ka&x&ka&z&ka'v&ka(S&ka(U&ka(X&ka(`&ka(n&ka!^&ka&d&kab&ka&i&ka~O(S,{O~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P# }O!g-QO#`-POh(iX!]#hX!^#hX!g(iX!l(iX~O!](iX!^(iX~P#!pOh%VO!g-SO!l%dO!]!aX!^!aX~Os!nO!S!oO(UTO(XUO(d!mO~OP;vOQ;vOSfOd=rOe!iOpkOr;vOskOtkOzkO|;vO!O;vO!SWO!WkO!XkO!_!eO!i;yO!lZO!o;vO!p;vO!q;vO!s;zO!u;}O!x!hO$W!kO$n=pO(UTO(XUO(`VO(n[O~O(S<rO~P#$VO!]-WO!^(hX~O!^-YO~O!g-QO#`-PO!]#hX!^#hX~O!]-ZO!^(wX~O!^-]O~O!c-^O!d-^O(T!lO~P##tO!^-aO~P'_On-dO!_'^O~O!Y-iO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(T!{a(U!{a(X!{a(d!{a(n!{a~P!#kO!p-nO#`-lO~PC]O!c-pO!d-pO(T!lO~PC{Oa%mO#`-lO'y%mO~Oa%mO!g#vO#`-lO'y%mO~Oa%mO!g#vO!p-nO#`-lO'y%mO(q'nO~O(O'vO(P'vO(Q-uO~Ov-vO~O!Y'Va!]'Va~P!:aO![-zO!Y'VX!]'VX~P%[O!](TO!Y(ga~O!Y(ga~PGvO!]([O!Y(ua~O!S%gO![.OO!_%hO(S%fO!Y']X!]']X~O#`.QO!](sa!k(saa(sa'y(sa~O!g#vO~P#,]O!](hO!k(ra~O!S%gO!_%hO#j.UO(S%fO~Op.ZO!S%gO![.WO!_%hO!|]O#i.YO#j.WO(S%fO!]'`X!k'`X~OR._O!l#xO~Oh%VOn.bO!_'^O%i.aO~Oa#ci!]#ci'y#ci'v#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:aOn=|O!Q)|O'x)}O(x$}O(y%PO~O#k#_aa#_a#`#_a'y#_a!]#_a!k#_a!_#_a!Y#_a~P#/XO#k(_XP(_XR(_X[(_Xa(_Xj(_Xr(_X!S(_X!l(_X!p(_X#R(_X#n(_X#o(_X#p(_X#q(_X#r(_X#s(_X#t(_X#u(_X#v(_X#x(_X#z(_X#{(_X'y(_X(`(_X(q(_X!k(_X!Y(_X'v(_Xv(_X!_(_X%i(_X!g(_X~P!6`O!].oO!k(jX~P!:aO!k.rO~O!Y.tO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(`VO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'y#mi(q#mi(x#mi(y#mi'v#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#2wO#n$OO~P#2wOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(`VO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'y#mi(q#mi(x#mi(y#mi'v#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#5fO#r$QO~P#5fOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(`VOa#mi!]#mi#x#mi#z#mi#{#mi'y#mi(q#mi(x#mi(y#mi'v#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8TOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(`VO(y#}Oa#mi!]#mi#z#mi#{#mi'y#mi(q#mi(x#mi'v#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#:kO#x#mi~P#:kO#v$SO~P#8TOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(`VO(x#|O(y#}Oa#mi!]#mi#{#mi'y#mi(q#mi'v#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#=aO#z$WO~P#=aOP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(`]X(q]X(x]X(y]X!]]X!^]X~O$O]X~P#@OOP$[OR#zO[<_Oj<SOr<]O!Q#yO!S#{O!l#xO!p$[O#R<SO#n<PO#o<QO#p<QO#q<QO#r<RO#s<SO#t<SO#u<^O#v<TO#x<VO#z<XO#{<YO(`VO(q$YO(x#|O(y#}O~O$O.vO~P#B]O#S$dO#`<`O$Q<`O$O(fX!^(fX~P! jOa'ca!]'ca'y'ca'v'ca!k'ca!Y'cav'ca!_'ca%i'ca!g'ca~P!:aO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'y#mi(q#mi'v#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(`VO(x#mi(y#mi~P#E_On=|O!Q)|O'x)}O(x$}O(y%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(`#mi~P#E_O!].zOg(oX~P!0{Og.|O~Oa$Pi!]$Pi'y$Pi'v$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:aO$].}O$_.}O~O$]/OO$_/OO~O!g)fO#`/PO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/QO~O!_)iO$Z/SO$])hO$_)hO$f/TO~O!]<ZO!^(eX~P#B]O!^/UO~O!g)fO$f(zX~O$f/WO~Ov/XO~P!&oOx)wO(a)xO(b/[O~O!S/_O~O(x$}On%aa!Q%aa'x%aa(y%aa!]%aa#`%aa~Og%aa$O%aa~P#LaO(y%POn%ca!Q%ca'x%ca(x%ca!]%ca#`%ca~Og%ca$O%ca~P#MSO!]fX!gfX!kfX!k$zX(qfX~P!/wO![/hO!]([O(S/gO!Y(uP!Y)OP~P!1jOr*pO!b*nO!c*hO!d*hO!l*_O#[*oO%`*jO(T!lO(UTO(XUO~Os<oO!S/iO![+XO!^*mO(d<nO!^(wP~P#NmO!k/jO~P#/XO!]/kO!g#vO(q'nO!k(}X~O!k/pO~O!S%gO![*[O!_%hO(S%fO!k(}P~O#k/rO~O!Y$zX!]$zX!g%RX~P!/wO!]/sO!Y)OX~P#/XO!g/uO~O!Y/wO~OpkO(S/xO~P.iOh%VOr/}O!g#vO!l%dO(q'nO~O!g+fO~Oa%mO!]0RO'y%mO~O!^0TO~P!5^O!c0UO!d0UO(T!lO~P##tOs!nO!S0VO(UTO(XUO(d!mO~O#[0XO~Og%aa!]%aa#`%aa$O%aa~P!0{Og%ca!]%ca#`%ca$O%ca~P!0{Oj%cOk%cOl%cO(S&XOg'lX!]'lX~O!]*vOg(]a~Og0bO~OR0cO!Q0cO!S0dO#S$dOn}a'x}a(x}a(y}a!]}a#`}a~Og}a$O}a~P$&vO!Q)|O'x)}On$sa(x$sa(y$sa!]$sa#`$sa~Og$sa$O$sa~P$'rO!Q)|O'x)}On$ua(x$ua(y$ua!]$ua#`$ua~Og$ua$O$ua~P$(eO#k0gO~Og%Ta!]%Ta#`%Ta$O%Ta~P!0{On0iO#`0hOg(^a!](^a~O!g#vO~O#k0lO~O!]+ZOa)Sa'y)Sa~OR#zO!Q#yO!S#{O!l#xO(`VOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(q!ri(x!ri(y!ri~Oa!ri'y!ri'v!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$*bOh%VOr%XOs$tOt$tOz%YO|%ZO!O<eO!S${O!_$|O!i=vO!l$xO#j<kO$W%_O$t<gO$v<iO$y%`O(UTO(XUO(`$uO(x$}O(y%PO~Op0uO%]0vO(S0tO~P$,xO!g+fOa([a!_([a'y([a!]([a~O#k0|O~O[]X!]fX!^fX~O!]0}O!^)WX~O!^1PO~O[1QO~Ob1SO(S+nO(UTO(XUO~O!_&OO(S%fO`'tX!]'tX~O!]+sO`)Va~O!k1VO~P!:aO[1YO~O`1ZO~O#`1^O~On1aO!_$|O~O(d(zO!^)TP~Oh%VOn1jO!_1gO%i1iO~O[1tO!]1rO!^)UX~O!^1uO~O`1wOa%mO'y%mO~O(S#nO(UTO(XUO~O#S$dO#`$eO$Q$eOP(fXR(fX[(fXr(fX!Q(fX!S(fX!](fX!l(fX!p(fX#R(fX#n(fX#o(fX#p(fX#q(fX#r(fX#s(fX#t(fX#u(fX#v(fX#x(fX#z(fX#{(fX(`(fX(q(fX(x(fX(y(fX~Oj1zO&Z1{Oa(fX~P$2cOj1zO#`$eO&Z1{O~Oa1}O~P%[Oa2PO~O&d2SOP&biQ&biS&biY&bia&bid&bie&bil&bip&bir&bis&bit&biz&bi|&bi!O&bi!S&bi!W&bi!X&bi!_&bi!i&bi!l&bi!o&bi!p&bi!q&bi!s&bi!u&bi!x&bi!|&bi$W&bi$n&bi%h&bi%j&bi%l&bi%m&bi%n&bi%q&bi%s&bi%v&bi%w&bi%y&bi&V&bi&]&bi&_&bi&a&bi&c&bi&f&bi&l&bi&r&bi&t&bi&v&bi&x&bi&z&bi'v&bi(S&bi(U&bi(X&bi(`&bi(n&bi!^&bib&bi&i&bi~Ob2YO!^2WO&i2XO~P`O!_XO!l2[O~O&p,vOP&kiQ&kiS&kiY&kia&kid&kie&kil&kip&kir&kis&kit&kiz&ki|&ki!O&ki!S&ki!W&ki!X&ki!_&ki!i&ki!l&ki!o&ki!p&ki!q&ki!s&ki!u&ki!x&ki!|&ki$W&ki$n&ki%h&ki%j&ki%l&ki%m&ki%n&ki%q&ki%s&ki%v&ki%w&ki%y&ki&V&ki&]&ki&_&ki&a&ki&c&ki&f&ki&l&ki&r&ki&t&ki&v&ki&x&ki&z&ki'v&ki(S&ki(U&ki(X&ki(`&ki(n&ki!^&ki&d&kib&ki&i&ki~O!Y2bO~O!]!aa!^!aa~P#B]Os!nO!S!oO![2hO(d!mO!]'WX!^'WX~P@cO!]-WO!^(ha~O!]'^X!^'^X~P!9iO!]-ZO!^(wa~O!^2oO~P'_Oa%mO#`2xO'y%mO~Oa%mO!g#vO#`2xO'y%mO~Oa%mO!g#vO!p2|O#`2xO'y%mO(q'nO~Oa%mO'y%mO~P!:aO!]$_Ov$qa~O!Y'Vi!]'Vi~P!:aO!](TO!Y(gi~O!]([O!Y(ui~O!Y(vi!](vi~P!:aO!](si!k(sia(si'y(si~P!:aO#`3OO!](si!k(sia(si'y(si~O!](hO!k(ri~O!S%gO!_%hO!|]O#i3TO#j3SO(S%fO~O!S%gO!_%hO#j3SO(S%fO~On3[O!_'^O%i3ZO~Oh%VOn3[O!_'^O%i3ZO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'y%aa(`%aa(q%aa!k%aa!Y%aa'v%aav%aa!_%aa%i%aa!g%aa~P#LaO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'y%ca(`%ca(q%ca!k%ca!Y%ca'v%cav%ca!_%ca%i%ca!g%ca~P#MSO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'y%aa(`%aa(q%aa!k%aa!Y%aa'v%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/XO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'y%ca(`%ca(q%ca!k%ca!Y%ca'v%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/XO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'y}a(`}a(q}a!k}a!Y}a'v}av}a!_}a%i}a!g}a~P$&vO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'y$sa(`$sa(q$sa!k$sa!Y$sa'v$sav$sa!_$sa%i$sa!g$sa~P$'rO#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'y$ua(`$ua(q$ua!k$ua!Y$ua'v$uav$ua!_$ua%i$ua!g$ua~P$(eO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'y%Ta(`%Ta(q%Ta!k%Ta!Y%Ta'v%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/XOa#cq!]#cq'y#cq'v#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:aO![3dO!]'XX!k'XX~P%[O!].oO!k(ja~O!].oO!k(ja~P!:aO!Y3gO~O$O!na!^!na~PKaO$O!ja!]!ja!^!ja~P#B]O$O!ra!^!ra~P!<wO$O!ta!^!ta~P!?_Og'[X!]'[X~P!+xO!].zOg(oa~OSfO!_3{O$d3|O~O!^4QO~Ov4RO~P#/XOa$mq!]$mq'y$mq'v$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:aO!Y4TO~P!&oO!S4UO~O!Q)|O'x)}O(y%POn'ha(x'ha!]'ha#`'ha~Og'ha$O'ha~P%,XO!Q)|O'x)}On'ja(x'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P%,zO(q$YO~P#/XO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!/wO(S<xO~P!1jO!S%gO![4XO!_%hO(S%fO!]'dX!k'dX~O!]/kO!k(}a~O!]/kO!g#vO!k(}a~O!]/kO!g#vO(q'nO!k(}a~Og$|i!]$|i#`$|i$O$|i~P!0{O![4aO!Y'fX!]'fX~P!3iO!]/sO!Y)Oa~O!]/sO!Y)Oa~P#/XOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(`]X(q]X(x]X(y]X~Oj%YX!g%YX~P%0kOj4fO!g#vO~Oh%VO!g#vO!l%dO~Oh%VOr4kO!l%dO(q'nO~Or4pO!g#vO(q'nO~Os!nO!S4qO(UTO(XUO(d!mO~O(x$}On%ai!Q%ai'x%ai(y%ai!]%ai#`%ai~Og%ai$O%ai~P%4[O(y%POn%ci!Q%ci'x%ci(x%ci!]%ci#`%ci~Og%ci$O%ci~P%4}Og(^i!](^i~P!0{O#`4wOg(^i!](^i~P!0{O!k4zO~Oa$oq!]$oq'y$oq'v$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:aO!Y5QO~O!]5RO!_)PX~P#/XOa$zX!_$zX%^]X'y$zX!]$zX~P!/wO%^5UOaoXnoX!QoX!_oX'xoX'yoX(xoX(yoX!]oX~Op5VO(S#nO~O%^5UO~Ob5]O%j5^O(S+nO(UTO(XUO!]'sX!^'sX~O!]0}O!^)Wa~O[5bO~O`5cO~Oa%mO'y%mO~P#/XO!]5kO#`5mO!^)TX~O!^5nO~Or5tOs!nO!S*fO!b!yO!c!vO!d!vO!|;wO#T!pO#U!pO#V!pO#W!pO#X!pO#[5sO#]!zO(T!lO(UTO(XUO(d!mO(n!sO~O!^5rO~P%:YOn5yO!_1gO%i5xO~Oh%VOn5yO!_1gO%i5xO~Ob6QO(S#nO(UTO(XUO!]'rX!^'rX~O!]1rO!^)Ua~O(UTO(XUO(d6SO~O`6WO~Oj6ZO&Z6[O~PM|O!k6]O~P%[Oa6_O~Oa6_O~P%[Ob2YO!^6dO&i2XO~P`O!g6fO~O!g6hOh(ii!](ii!^(ii!g(ii!l(iir(ii(q(ii~O!]#hi!^#hi~P#B]O#`6iO!]#hi!^#hi~O!]!ai!^!ai~P#B]Oa%mO#`6rO'y%mO~Oa%mO!g#vO#`6rO'y%mO~O!](sq!k(sqa(sq'y(sq~P!:aO!](hO!k(rq~O!S%gO!_%hO#j6yO(S%fO~O!_'^O%i6|O~On7QO!_'^O%i6|O~O#k'haP'haR'ha['haa'haj'har'ha!S'ha!l'ha!p'ha#R'ha#n'ha#o'ha#p'ha#q'ha#r'ha#s'ha#t'ha#u'ha#v'ha#x'ha#z'ha#{'ha'y'ha(`'ha(q'ha!k'ha!Y'ha'v'hav'ha!_'ha%i'ha!g'ha~P%,XO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'y'ja(`'ja(q'ja!k'ja!Y'ja'v'jav'ja!_'ja%i'ja!g'ja~P%,zO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'y$|i(`$|i(q$|i!k$|i!Y$|i'v$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/XO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'y%ai(`%ai(q%ai!k%ai!Y%ai'v%aiv%ai!_%ai%i%ai!g%ai~P%4[O#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'y%ci(`%ci(q%ci!k%ci!Y%ci'v%civ%ci!_%ci%i%ci!g%ci~P%4}O!]'Xa!k'Xa~P!:aO!].oO!k(ji~O$O#ci!]#ci!^#ci~P#B]OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(`VO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(q#mi(x#mi(y#mi!]#mi!^#mi~O#n#mi~P%MXO#n<PO~P%MXOP$[OR#zOr<]O!Q#yO!S#{O!l#xO!p$[O#n<PO#o<QO#p<QO#q<QO(`VO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(q#mi(x#mi(y#mi!]#mi!^#mi~O#r#mi~P& aO#r<RO~P& aOP$[OR#zO[<_Oj<SOr<]O!Q#yO!S#{O!l#xO!p$[O#R<SO#n<PO#o<QO#p<QO#q<QO#r<RO#s<SO#t<SO#u<^O(`VO#x#mi#z#mi#{#mi$O#mi(q#mi(x#mi(y#mi!]#mi!^#mi~O#v#mi~P&#iOP$[OR#zO[<_Oj<SOr<]O!Q#yO!S#{O!l#xO!p$[O#R<SO#n<PO#o<QO#p<QO#q<QO#r<RO#s<SO#t<SO#u<^O#v<TO(`VO(y#}O#z#mi#{#mi$O#mi(q#mi(x#mi!]#mi!^#mi~O#x<VO~P&%jO#x#mi~P&%jO#v<TO~P&#iOP$[OR#zO[<_Oj<SOr<]O!Q#yO!S#{O!l#xO!p$[O#R<SO#n<PO#o<QO#p<QO#q<QO#r<RO#s<SO#t<SO#u<^O#v<TO#x<VO(`VO(x#|O(y#}O#{#mi$O#mi(q#mi!]#mi!^#mi~O#z#mi~P&'yO#z<XO~P&'yOa#|y!]#|y'y#|y'v#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:aO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(q#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<PO#o<QO#p<QO#q<QO(`VO(x#mi(y#mi~P&*uOn=}O!Q)|O'x)}O(x$}O(y%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(`#mi~P&*uO#S$dOP(_XR(_X[(_Xj(_Xn(_Xr(_X!Q(_X!S(_X!l(_X!p(_X#R(_X#n(_X#o(_X#p(_X#q(_X#r(_X#s(_X#t(_X#u(_X#v(_X#x(_X#z(_X#{(_X$O(_X'x(_X(`(_X(q(_X(x(_X(y(_X!](_X!^(_X~O$O$Pi!]$Pi!^$Pi~P#B]O$O!ri!^!ri~P$*bOg'[a!]'[a~P!0{O!^7dO~O!]'ca!^'ca~P#B]O!Y7eO~P#/XO!g#vO(q'nO!]'da!k'da~O!]/kO!k(}i~O!]/kO!g#vO!k(}i~Og$|q!]$|q#`$|q$O$|q~P!0{O!Y'fa!]'fa~P#/XO!g7lO~O!]/sO!Y)Oi~P#/XO!]/sO!Y)Oi~O!Y7oO~Oh%VOr7tO!l%dO(q'nO~Oj7vO!g#vO~Or7yO!g#vO(q'nO~O!Q)|O'x)}O(y%POn'ia(x'ia!]'ia#`'ia~Og'ia$O'ia~P&3vO!Q)|O'x)}On'ka(x'ka(y'ka!]'ka#`'ka~Og'ka$O'ka~P&4iO!Y7{O~Og%Oq!]%Oq#`%Oq$O%Oq~P!0{Og(^q!](^q~P!0{O#`7|Og(^q!](^q~P!0{Oa$oy!]$oy'y$oy'v$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:aO!g6hO~O!]5RO!_)Pa~O!_'^OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(`$Ta(q$Ta(x$Ta(y$Ta~O%i6|O~P&7ZO%^8QOa%[i!_%[i'y%[i!]%[i~Oa#cy!]#cy'y#cy'v#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:aO[8SO~Ob8UO(S+nO(UTO(XUO~O!]0}O!^)Wi~O`8YO~O(d(zO!]'oX!^'oX~O!]5kO!^)Ta~O!^8cO~P%:YO(n!sO~P$${O#[8dO~O!_1gO~O!_1gO%i8fO~On8iO!_1gO%i8fO~O[8nO!]'ra!^'ra~O!]1rO!^)Ui~O!k8rO~O!k8sO~O!k8vO~O!k8vO~P%[Oa8xO~O!g8yO~O!k8zO~O!](vi!^(vi~P#B]Oa%mO#`9SO'y%mO~O!](sy!k(sya(sy'y(sy~P!:aO!](hO!k(ry~O%i9VO~P&7ZO!_'^O%i9VO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'y$|q(`$|q(q$|q!k$|q!Y$|q'v$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/XO#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'y'ia(`'ia(q'ia!k'ia!Y'ia'v'iav'ia!_'ia%i'ia!g'ia~P&3vO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'y'ka(`'ka(q'ka!k'ka!Y'ka'v'kav'ka!_'ka%i'ka!g'ka~P&4iO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'y%Oq(`%Oq(q%Oq!k%Oq!Y%Oq'v%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/XO!]'Xi!k'Xi~P!:aO$O#cq!]#cq!^#cq~P#B]O(x$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(`%aa(q%aa!]%aa!^%aa~On%aa!Q%aa'x%aa(y%aa~P&HnO(y%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(`%ca(q%ca!]%ca!^%ca~On%ca!Q%ca'x%ca(x%ca~P&JuOn=}O!Q)|O'x)}O(y%PO~P&HnOn=}O!Q)|O'x)}O(x$}O~P&JuOR0cO!Q0cO!S0dO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'x}a(`}a(q}a(x}a(y}a!]}a!^}a~O!Q)|O'x)}OP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(`$sa(q$sa(x$sa(y$sa!]$sa!^$sa~O!Q)|O'x)}OP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(`$ua(q$ua(x$ua(y$ua!]$ua!^$ua~On=}O!Q)|O'x)}O(x$}O(y%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(`%Ta(q%Ta!]%Ta!^%Ta~P'%zO$O$mq!]$mq!^$mq~P#B]O$O$oq!]$oq!^$oq~P#B]O!^9dO~O$O9eO~P!0{O!g#vO!]'di!k'di~O!g#vO(q'nO!]'di!k'di~O!]/kO!k(}q~O!Y'fi!]'fi~P#/XO!]/sO!Y)Oq~Or9lO!g#vO(q'nO~O[9nO!Y9mO~P#/XO!Y9mO~Oj9tO!g#vO~Og(^y!](^y~P!0{O!]'ma!_'ma~P#/XOa%[q!_%[q'y%[q!]%[q~P#/XO[9yO~O!]0}O!^)Wq~O#`9}O!]'oa!^'oa~O!]5kO!^)Ti~P#B]O!S:PO~O!_1gO%i:SO~O(UTO(XUO(d:XO~O!]1rO!^)Uq~O!k:[O~O!k:]O~O!k:^O~O!k:^O~P%[O#`:aO!]#hy!^#hy~O!]#hy!^#hy~P#B]O%i:fO~P&7ZO!_'^O%i:fO~O$O#|y!]#|y!^#|y~P#B]OP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(`$|i(q$|i!]$|i!^$|i~P'%zO!Q)|O'x)}O(y%POP'haR'ha['haj'han'har'ha!S'ha!l'ha!p'ha#R'ha#n'ha#o'ha#p'ha#q'ha#r'ha#s'ha#t'ha#u'ha#v'ha#x'ha#z'ha#{'ha$O'ha(`'ha(q'ha(x'ha!]'ha!^'ha~O!Q)|O'x)}OP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(`'ja(q'ja(x'ja(y'ja!]'ja!^'ja~O(x$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'x%ai(`%ai(q%ai(y%ai!]%ai!^%ai~O(y%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'x%ci(`%ci(q%ci(x%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#B]O$O#cy!]#cy!^#cy~P#B]O!g#vO!]'dq!k'dq~O!]/kO!k(}y~O!Y'fq!]'fq~P#/XOr:pO!g#vO(q'nO~O[:tO!Y:sO~P#/XO!Y:sO~Og(^!R!](^!R~P!0{Oa%[y!_%[y'y%[y!]%[y~P#/XO!]0}O!^)Wy~O!]5kO!^)Tq~O(S:zO~O!_1gO%i:}O~O!k;QO~O%i;VO~P&7ZOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(`$|q(q$|q!]$|q!^$|q~P'%zO!Q)|O'x)}O(y%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(`'ia(q'ia(x'ia!]'ia!^'ia~O!Q)|O'x)}OP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(`'ka(q'ka(x'ka(y'ka!]'ka!^'ka~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(`%Oq(q%Oq!]%Oq!^%Oq~P'%zOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!0{O!Y;ZO~P#/XOr;[O!g#vO(q'nO~O[;^O!Y;ZO~P#/XO!]'oq!^'oq~P#B]O!]#h!Z!^#h!Z~P#B]O#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'y%e!Z(`%e!Z(q%e!Z!k%e!Z!Y%e!Z'v%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/XOr;fO!g#vO(q'nO~O!Y;gO~P#/XOr;nO!g#vO(q'nO~O!Y;oO~P#/XOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(`%e!Z(q%e!Z!]%e!Z!^%e!Z~P'%zOr;rO!g#vO(q'nO~Ov(eX~P1qO!Q%qO~P!)PO(T!lO~P!)PO!YfX!]fX#`fX~P%0kOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(`]X(q]X(x]X(y]X~O!gfX!k]X!kfX(qfX~P'JsOP;vOQ;vOSfOd=rOe!iOpkOr;vOskOtkOzkO|;vO!O;vO!SWO!WkO!XkO!_XO!i;yO!lZO!o;vO!p;vO!q;vO!s;zO!u;}O!x!hO$W!kO$n=pO(S)ZO(UTO(XUO(`VO(n[O~O!]<ZO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<fO!S${O!_$|O!i=wO!l$xO#j<lO$W%_O$t<hO$v<jO$y%`O(S(tO(UTO(XUO(`$uO(x$}O(y%PO~Ol)bO~P( iOr!eX(q!eX~P# }Or(iX(q(iX~P#!pO!^]X!^fX~P'JsO!YfX!Y$zX!]fX!]$zX#`fX~P!/wO#k<OO~O!g#vO#k<OO~O#`<`O~Oj<SO~O#`<pO!](vX!^(vX~O#`<`O!](tX!^(tX~O#k<qO~Og<sO~P!0{O#k<yO~O#k<zO~O!g#vO#k<{O~O!g#vO#k<qO~O$O<|O~P#B]O#k<}O~O#k=OO~O#k=TO~O#k=UO~O#k=VO~O#k=WO~O$O=XO~P!0{O$O=YO~P!0{Ok#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~'}T#o!X'{(T#ps#n#qr!Q'|$]'|(S$_(d~",goto:"$8g)[PPPPPP)]PP)`P)qP+R/WPPPP6bPP6xPP<pPPP@dP@zP@zPPP@zPCSP@zP@zP@zPCWPC]PCzPHtPPPHxPPPPHxK{PPPLRLsPHxPHxPP! RHxPPPHxPHxP!#YHxP!&p!'u!(OP!(r!(v!(r!,TPPPPPPP!,t!'uPP!-U!.vP!2SHxHx!2X!5e!:R!:R!>QPPP!>YHxPPPPPPPPP!AiP!BvPPHx!DXPHxPHxHxHxHxHxPHx!EkP!HuP!K{P!LP!LZ!L_!L_P!HrP!Lc!LcP# iP# mHxPHx# s#$xCW@zP@zP@z@zP#&V@z@z#(i@z#+a@z#-m@z@z#.]#0q#0q#0v#1P#0q#1[PP#0qP@z#1t@z#5s@z@z6bPPP#9xPPP#:c#:cP#:cP#:y#:cPP#;PP#:vP#:v#;d#:v#<O#<U#<X)`#<[)`P#<c#<c#<cP)`P)`P)`P)`PP)`P#<i#<lP#<l)`P#<pP#<sP)`P)`P)`P)`P)`P)`)`PP#<y#=P#=[#=b#=h#=n#=t#>S#>Y#>d#>j#>t#>z#?[#?b#@S#@f#@l#@r#AQ#Ag#C[#Cj#Cq#E]#Ek#G]#Gk#Gq#Gw#G}#HX#H_#He#Ho#IR#IXPPPPPPPPPPP#I_PPPPPPP#JS#MZ#Ns#Nz$ SPPP$&nP$&w$)p$0Z$0^$0a$1`$1c$1j$1rP$1x$1{P$2i$2m$3e$4s$4x$5`PP$5e$5k$5o$5r$5v$5z$6v$7_$7v$7z$7}$8Q$8W$8Z$8_$8cR!|RoqOXst!Z#d%l&p&r&s&u,n,s2S2VY!vQ'^-`1g5qQ%svQ%{yQ&S|Q&h!VS'U!e-WQ'd!iS'j!r!yU*h$|*X*lQ+l%|Q+y&UQ,_&bQ-^']Q-h'eQ-p'kQ0U*nQ1q,`R<m;z%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%l%s&Q&i&l&p&r&s&u&y'R'`'p(R(T(Z(b(v(x(|){*f+U+Y,k,n,s-d-l-z.Q.o.v/i0V0d0l0|1j1z1{1}2P2S2V2X2x3O3d4q5y6Z6[6_6r8i8x9SS#q];w!r)]$Z$n'V)q-P-S/Q2h3{5m6i9}:a;v;y;z;}<O<P<Q<R<S<T<U<V<W<X<Y<Z<]<`<m<p<q<s<{<|=V=W=sU*{%[<e<fQ+q&OQ,a&eQ,h&mQ0r+dQ0w+fQ1S+rQ1y,fQ3W.bQ5V0vQ5]0}Q6Q1rQ7O3[Q8U5^R9Y7Q'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%l%s&Q&i&l&m&p&r&s&u&y'R'V'`'p(R(T(Z(b(v(x(|)q){*f+U+Y+d,k,n,s-P-S-d-l-z.Q.b.o.v/Q/i0V0d0l0|1j1z1{1}2P2S2V2X2h2x3O3[3d3{4q5m5y6Z6[6_6i6r7Q8i8x9S9}:a;v;y;z;}<O<P<Q<R<S<T<U<V<W<X<Y<Z<]<`<m<p<q<s<{<|=V=W=s!S!nQ!r!v!y!z$|'U']'^'j'k'l*h*l*n*o-W-^-`-p0U0X1g5q5s%[$ti#v$b$c$d$x${%O%Q%]%^%b)w*P*R*T*W*^*d*t*u+c+f+},Q.a.z/_/h/r/s/u0Y0[0g0h0i1^1a1i3Z4U4V4a4f4w5R5U5x6|7l7v7|8Q8f9V9e9n9t:S:f:t:};V;^<^<_<a<b<c<d<g<h<i<j<k<l<t<u<v<w<y<z<}=O=P=Q=R=S=T=U=X=Y=p=x=y=|=}Q&V|Q'S!eS'Y%h-ZQ+q&OQ,a&eQ0f+OQ1S+rQ1X+xQ1x,eQ1y,fQ5]0}Q5f1ZQ6Q1rQ6T1tQ6U1wQ8U5^Q8X5cQ8q6WQ9|8YQ:Y8nR<o*XrnOXst!V!Z#d%l&g&p&r&s&u,n,s2S2VR,c&i&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%l%s&Q&i&l&m&p&r&s&u&y'R'`'p(T(Z(b(v(x(|)q){*f+U+Y+d,k,n,s-P-S-d-l-z.Q.b.o.v/Q/i0V0d0l0|1j1z1{1}2P2S2V2X2h2x3O3[3d3{4q5m5y6Z6[6_6i6r7Q8i8x9S9}:a;v;y;z;}<O<P<Q<R<S<T<U<V<W<X<Y<Z<]<`<m<p<q<s<{<|=V=W=r=s[#]WZ#W#Z'V(R!b%im#h#i#l$x%d%g([(f(g(h*W*[*_+W+X+Z,j-Q.O.U.V.W.Y/h/k2[3S3T4X6h6yQ%vxQ%zyS&P|&UQ&]!TQ'a!hQ'c!iQ(o#sS+k%{%|Q+o&OQ,Y&`Q,^&bS-g'd'eQ.d(pQ0{+lQ1R+rQ1T+sQ1W+wQ1l,ZS1p,_,`Q2t-hQ5[0}Q5`1QQ5e1YQ6P1qQ8T5^Q8W5bQ9x8SR:w9y!U$zi$d%O%Q%]%^%b*P*R*^*t*u.z/r0Y0[0g0h0i4V4w7|9e=p=x=y!^%xy!i!u%z%{%|'T'c'd'e'i's*g+k+l-T-g-h-o/{0O0{2m2t2{4i4j4m7s9pQ+e%vQ,O&YQ,R&ZQ,]&bQ.c(oQ1k,YU1o,^,_,`Q3].dQ5z1lS6O1p1qQ8m6P#f=t#v$b$c$x${)w*T*W*d+c+f+},Q.a/_/h/s/u1^1a1i3Z4U4a4f5R5U5x6|7l7v8Q8f9V9n9t:S:f:t:};V;^<a<c<g<i<k<t<v<y<}=P=R=T=X=|=}o=u<^<_<b<d<h<j<l<u<w<z=O=Q=S=U=YW%Ti%V*v=pS&Y!Q&gQ&Z!RQ&[!SQ+S%cR+|&W%]%Si#v$b$c$d$x${%O%Q%]%^%b)w*P*R*T*W*^*d*t*u+c+f+},Q.a.z/_/h/r/s/u0Y0[0g0h0i1^1a1i3Z4U4V4a4f4w5R5U5x6|7l7v7|8Q8f9V9e9n9t:S:f:t:};V;^<^<_<a<b<c<d<g<h<i<j<k<l<t<u<v<w<y<z<}=O=P=Q=R=S=T=U=X=Y=p=x=y=|=}T)x$u)yV*{%[<e<fW'Y!e%h*X-ZS({#y#zQ+`%qQ+v&RS.](k(lQ1b,SQ4x0cR8^5k'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%l%s&Q&i&l&m&p&r&s&u&y'R'V'`'p(R(T(Z(b(v(x(|)q){*f+U+Y+d,k,n,s-P-S-d-l-z.Q.b.o.v/Q/i0V0d0l0|1j1z1{1}2P2S2V2X2h2x3O3[3d3{4q5m5y6Z6[6_6i6r7Q8i8x9S9}:a;v;y;z;}<O<P<Q<R<S<T<U<V<W<X<Y<Z<]<`<m<p<q<s<{<|=V=W=s$i$^c#Y#e%p%r%t(Q(W(r(w)P)Q)R)S)T)U)V)W)X)Y)[)^)`)e)o+a+u-U-s-x-}.P.n.q.u.w.x.y/]0j2c2f2v2}3c3h3i3j3k3l3m3n3o3p3q3r3s3t3w3x4P5O5Y6k6q6v7V7W7a7b8`8|9Q9[9b9c:c:y;R;x=gT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%l%s&Q&i&l&m&p&r&s&u&y'R'V'`'p(R(T(Z(b(v(x(|)q){*f+U+Y+d,k,n,s-P-S-d-l-z.Q.b.o.v/Q/i0V0d0l0|1j1z1{1}2P2S2V2X2h2x3O3[3d3{4q5m5y6Z6[6_6i6r7Q8i8x9S9}:a;v;y;z;}<O<P<Q<R<S<T<U<V<W<X<Y<Z<]<`<m<p<q<s<{<|=V=W=sQ'W!eR2i-W!W!nQ!e!r!v!y!z$|'U']'^'j'k'l*X*h*l*n*o-W-^-`-p0U0X1g5q5sR1d,UnqOXst!Z#d%l&p&r&s&u,n,s2S2VQ&w!^Q't!xS(q#u<OQ+i%yQ,W&]Q,X&_Q-e'bQ-r'mS.m(v<qS0k+U<{Q0y+jQ1f,VQ2Z,uQ2],vQ2e-RQ2r-fQ2u-jS5P0l=VQ5W0zS5Z0|=WQ6j2gQ6n2sQ6s2zQ8R5XQ8}6lQ9O6oQ9R6tR:`8z$d$]c#Y#e%r%t(Q(W(r(w)P)Q)R)S)T)U)V)W)X)Y)[)^)`)e)o+a+u-U-s-x-}.P.n.q.u.x.y/]0j2c2f2v2}3c3h3i3j3k3l3m3n3o3p3q3r3s3t3w3x4P5O5Y6k6q6v7V7W7a7b8`8|9Q9[9b9c:c:y;R;x=gS(m#p'gQ(}#zS+_%p.wS.^(l(nR3U._'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%l%s&Q&i&l&m&p&r&s&u&y'R'V'`'p(R(T(Z(b(v(x(|)q){*f+U+Y+d,k,n,s-P-S-d-l-z.Q.b.o.v/Q/i0V0d0l0|1j1z1{1}2P2S2V2X2h2x3O3[3d3{4q5m5y6Z6[6_6i6r7Q8i8x9S9}:a;v;y;z;}<O<P<Q<R<S<T<U<V<W<X<Y<Z<]<`<m<p<q<s<{<|=V=W=sS#q];wQ&r!XQ&s!YQ&u![Q&v!]R2R,qQ'_!hQ+b%vQ-c'aS.`(o+eQ2p-bW3Y.c.d0q0sQ6m2qW6z3V3X3]5TU9U6{6}7PU:e9W9X9ZS;T:d:gQ;b;UR;j;cU!wQ'^-`T5o1g5q!Q_OXZ`st!V!Z#d#h%d%l&g&i&p&r&s&u(h,n,s.V2S2V]!pQ!r'^-`1g5qT#q];w%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%l%s&Q&i&l&m&p&r&s&u&y'R'`'p(R(T(Z(b(v(x(|){*f+U+Y+d,k,n,s-d-l-z.Q.b.o.v/i0V0d0l0|1j1z1{1}2P2S2V2X2x3O3[3d4q5y6Z6[6_6r7Q8i8x9SS({#y#zS.](k(l!s=^$Z$n'V)q-P-S/Q2h3{5m6i9}:a;v;y;z;}<O<P<Q<R<S<T<U<V<W<X<Y<Z<]<`<m<p<q<s<{<|=V=W=sU$fd)],hS(n#p'gU*s%R(u3vU0e*z.i7]Q5T0rQ6{3WQ9X7OR:g9Ym!tQ!r!v!y!z'^'j'k'l-`-p1g5q5sQ'r!uS(d#g1|S-n'i'uQ/n*ZQ/{*gQ2|-qQ4]/oQ4i/}Q4j0OQ4o0WQ7h4WS7s4k4mS7w4p4rQ9g7iQ9k7oQ9p7tQ9u7yS:o9l9mS;Y:p:sS;e;Z;[S;m;f;gS;q;n;oR;t;rQ#wbQ'q!uS(c#g1|S(e#m+TQ+V%eQ+g%wQ+m%}U-m'i'r'uQ.R(dQ/m*ZQ/|*gQ0P*iQ0x+hQ1m,[S2y-n-qQ3R.ZS4[/n/oQ4e/yS4h/{0WQ4l0QQ5|1nQ6u2|Q7g4WQ7k4]U7r4i4o4rQ7u4nQ8k5}S9f7h7iQ9j7oQ9r7wQ9s7xQ:V8lQ:m9gS:n9k9mQ:v9uQ;P:WS;X:o:sS;d;Y;ZS;l;e;gS;p;m;oQ;s;qQ;u;tQ=a=[Q=l=eR=m=fV!wQ'^-`%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%l%s&Q&i&l&m&p&r&s&u&y'R'`'p(R(T(Z(b(v(x(|){*f+U+Y+d,k,n,s-d-l-z.Q.b.o.v/i0V0d0l0|1j1z1{1}2P2S2V2X2x3O3[3d4q5y6Z6[6_6r7Q8i8x9SS#wz!j!r=Z$Z$n'V)q-P-S/Q2h3{5m6i9}:a;v;y;z;}<O<P<Q<R<S<T<U<V<W<X<Y<Z<]<`<m<p<q<s<{<|=V=W=sR=a=r%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%l%s&Q&i&l&m&p&r&s&u&y'R'`'p(R(T(Z(b(v(x(|){*f+U+Y+d,k,n,s-d-l-z.Q.b.o.v/i0V0d0l0|1j1z1{1}2P2S2V2X2x3O3[3d4q5y6Z6[6_6r7Q8i8x9SQ%ej!^%wy!i!u%z%{%|'T'c'd'e'i's*g+k+l-T-g-h-o/{0O0{2m2t2{4i4j4m7s9pS%}z!jQ+h%xQ,[&bW1n,],^,_,`U5}1o1p1qS8l6O6PQ:W8m!r=[$Z$n'V)q-P-S/Q2h3{5m6i9}:a;v;y;z;}<O<P<Q<R<S<T<U<V<W<X<Y<Z<]<`<m<p<q<s<{<|=V=W=sQ=e=qR=f=r%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%l%s&Q&i&l&p&r&s&u&y'R'`'p(T(Z(b(v(x(|){*f+U+Y+d,k,n,s-d-l-z.Q.b.o.v/i0V0d0l0|1j1z1{1}2P2S2V2X2x3O3[3d4q5y6Z6[6_6r7Q8i8x9SY#bWZ#W#Z(R!b%im#h#i#l$x%d%g([(f(g(h*W*[*_+W+X+Z,j-Q.O.U.V.W.Y/h/k2[3S3T4X6h6yQ,i&m!p=]$Z$n)q-P-S/Q2h3{5m6i9}:a;v;y;z;}<O<P<Q<R<S<T<U<V<W<X<Y<Z<]<`<m<p<q<s<{<|=V=W=sR=`'VU'Z!e%h*XR2k-Z%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%l%s&Q&i&l&p&r&s&u&y'R'`'p(R(T(Z(b(v(x(|){*f+U+Y,k,n,s-d-l-z.Q.o.v/i0V0d0l0|1j1z1{1}2P2S2V2X2x3O3d4q5y6Z6[6_6r8i8x9S!r)]$Z$n'V)q-P-S/Q2h3{5m6i9}:a;v;y;z;}<O<P<Q<R<S<T<U<V<W<X<Y<Z<]<`<m<p<q<s<{<|=V=W=sQ,h&mQ0r+dQ3W.bQ7O3[R9Y7Q!b$Tc#Y%p(Q(W(r(w)X)Y)^)e+u-s-x-}.P.n.q/]0j2v2}3c3s5O5Y6q6v7V9Q:c;x!P<U)[)o-U.w2c2f3h3q3r3w4P6k7W7a7b8`8|9[9b9c:y;R=g!f$Vc#Y%p(Q(W(r(w)U)V)X)Y)^)e+u-s-x-}.P.n.q/]0j2v2}3c3s5O5Y6q6v7V9Q:c;x!T<W)[)o-U.w2c2f3h3n3o3q3r3w4P6k7W7a7b8`8|9[9b9c:y;R=g!^$Zc#Y%p(Q(W(r(w)^)e+u-s-x-}.P.n.q/]0j2v2}3c3s5O5Y6q6v7V9Q:c;xQ4V/fz=s)[)o-U.w2c2f3h3w4P6k7W7a7b8`8|9[9b9c:y;R=gQ=x=zR=y={'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%l%s&Q&i&l&m&p&r&s&u&y'R'V'`'p(R(T(Z(b(v(x(|)q){*f+U+Y+d,k,n,s-P-S-d-l-z.Q.b.o.v/Q/i0V0d0l0|1j1z1{1}2P2S2V2X2h2x3O3[3d3{4q5m5y6Z6[6_6i6r7Q8i8x9S9}:a;v;y;z;}<O<P<Q<R<S<T<U<V<W<X<Y<Z<]<`<m<p<q<s<{<|=V=W=sS$oh$pR3|/P'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%l%s&Q&i&l&m&p&r&s&u&y'R'V'`'p(R(T(Z(b(v(x(|)q){*f+U+Y+d,k,n,s-P-S-d-l-z.Q.b.o.v/P/Q/i0V0d0l0|1j1z1{1}2P2S2V2X2h2x3O3[3d3{4q5m5y6Z6[6_6i6r7Q8i8x9S9}:a;v;y;z;}<O<P<Q<R<S<T<U<V<W<X<Y<Z<]<`<m<p<q<s<{<|=V=W=sT$kf$qQ$ifS)h$l)lR)t$qT$jf$qT)j$l)l'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%l%s&Q&i&l&m&p&r&s&u&y'R'V'`'p(R(T(Z(b(v(x(|)q){*f+U+Y+d,k,n,s-P-S-d-l-z.Q.b.o.v/P/Q/i0V0d0l0|1j1z1{1}2P2S2V2X2h2x3O3[3d3{4q5m5y6Z6[6_6i6r7Q8i8x9S9}:a;v;y;z;}<O<P<Q<R<S<T<U<V<W<X<Y<Z<]<`<m<p<q<s<{<|=V=W=sT$oh$pQ$rhR)s$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%l%s&Q&i&l&m&p&r&s&u&y'R'`'p(R(T(Z(b(v(x(|){*f+U+Y+d,k,n,s-d-l-z.Q.b.o.v/i0V0d0l0|1j1z1{1}2P2S2V2X2x3O3[3d4q5y6Z6[6_6r7Q8i8x9S!s=q$Z$n'V)q-P-S/Q2h3{5m6i9}:a;v;y;z;}<O<P<Q<R<S<T<U<V<W<X<Y<Z<]<`<m<p<q<s<{<|=V=W=s#glOPXZst!Z!`!o#S#d#o#{$n%l&i&l&m&p&r&s&u&y'R'`(|)q*f+Y+d,k,n,s-d.b/Q/i0V0d1j1z1{1}2P2S2V2X3[3{4q5y6Z6[6_7Q8i8x!U%Ri$d%O%Q%]%^%b*P*R*^*t*u.z/r0Y0[0g0h0i4V4w7|9e=p=x=y#f(u#v$b$c$x${)w*T*W*d+c+f+},Q.a/_/h/s/u1^1a1i3Z4U4a4f5R5U5x6|7l7v8Q8f9V9n9t:S:f:t:};V;^<a<c<g<i<k<t<v<y<}=P=R=T=X=|=}Q+P%`Q/^)|o3v<^<_<b<d<h<j<l<u<w<z=O=Q=S=U=Y!U$yi$d%O%Q%]%^%b*P*R*^*t*u.z/r0Y0[0g0h0i4V4w7|9e=p=x=yQ*`$zU*i$|*X*lQ+Q%aQ0Q*j#f=c#v$b$c$x${)w*T*W*d+c+f+},Q.a/_/h/s/u1^1a1i3Z4U4a4f5R5U5x6|7l7v8Q8f9V9n9t:S:f:t:};V;^<a<c<g<i<k<t<v<y<}=P=R=T=X=|=}n=d<^<_<b<d<h<j<l<u<w<z=O=Q=S=U=YQ=h=tQ=i=uQ=j=vR=k=w!U%Ri$d%O%Q%]%^%b*P*R*^*t*u.z/r0Y0[0g0h0i4V4w7|9e=p=x=y#f(u#v$b$c$x${)w*T*W*d+c+f+},Q.a/_/h/s/u1^1a1i3Z4U4a4f5R5U5x6|7l7v8Q8f9V9n9t:S:f:t:};V;^<a<c<g<i<k<t<v<y<}=P=R=T=X=|=}o3v<^<_<b<d<h<j<l<u<w<z=O=Q=S=U=YnoOXst!Z#d%l&p&r&s&u,n,s2S2VS*c${*WQ,|&|Q,}'OR4`/s%[%Si#v$b$c$d$x${%O%Q%]%^%b)w*P*R*T*W*^*d*t*u+c+f+},Q.a.z/_/h/r/s/u0Y0[0g0h0i1^1a1i3Z4U4V4a4f4w5R5U5x6|7l7v7|8Q8f9V9e9n9t:S:f:t:};V;^<^<_<a<b<c<d<g<h<i<j<k<l<t<u<v<w<y<z<}=O=P=Q=R=S=T=U=X=Y=p=x=y=|=}Q,P&ZQ1`,RQ5i1_R8]5jV*k$|*X*lU*k$|*X*lT5p1g5qS/y*f/iQ4n0VT7x4q:PQ+g%wQ0P*iQ0x+hQ1m,[Q5|1nQ8k5}Q:V8lR;P:W!U%Oi$d%O%Q%]%^%b*P*R*^*t*u.z/r0Y0[0g0h0i4V4w7|9e=p=x=yx*P$v)c*Q*r+R/q0^0_3y4^4{4|4}7f7z9v:l=b=n=oS0Y*q0Z#f<a#v$b$c$x${)w*T*W*d+c+f+},Q.a/_/h/s/u1^1a1i3Z4U4a4f5R5U5x6|7l7v8Q8f9V9n9t:S:f:t:};V;^<a<c<g<i<k<t<v<y<}=P=R=T=X=|=}n<b<^<_<b<d<h<j<l<u<w<z=O=Q=S=U=Y!d<t(s)a*Y*b.e.h.l/Y/f/v0p1]3`4S4_4c5h7R7U7m7p7}8P9i9q9w:q:u;W;];h=z={`<u3u7X7[7`9]:h:k;kS=P.g3aT=Q7Z9`!U%Qi$d%O%Q%]%^%b*P*R*^*t*u.z/r0Y0[0g0h0i4V4w7|9e=p=x=y|*R$v)c*S*q+R/b/q0^0_3y4^4s4{4|4}7f7z9v:l=b=n=oS0[*r0]#f<c#v$b$c$x${)w*T*W*d+c+f+},Q.a/_/h/s/u1^1a1i3Z4U4a4f5R5U5x6|7l7v8Q8f9V9n9t:S:f:t:};V;^<a<c<g<i<k<t<v<y<}=P=R=T=X=|=}n<d<^<_<b<d<h<j<l<u<w<z=O=Q=S=U=Y!h<v(s)a*Y*b.f.g.l/Y/f/v0p1]3^3`4S4_4c5h7R7S7U7m7p7}8P9i9q9w:q:u;W;];h=z={d<w3u7Y7Z7`9]9^:h:i:k;kS=R.h3bT=S7[9arnOXst!V!Z#d%l&g&p&r&s&u,n,s2S2VQ&d!UR,k&mrnOXst!V!Z#d%l&g&p&r&s&u,n,s2S2VR&d!UQ,T&[R1[+|snOXst!V!Z#d%l&g&p&r&s&u,n,s2S2VQ1h,YS5w1k1lU8e5u5v5zS:R8g8hS:{:Q:TQ;_:|R;i;`Q&k!VR,d&gR6T1tR:Y8nS&P|&UR1T+sQ&p!WR,n&qR,t&vT2T,s2VR,x&wQ,w&wR2^,xQ'w!{R-t'wSsOtQ#dXT%os#dQ#OTR'y#OQ#RUR'{#RQ)y$uR/Z)yQ#UVR(O#UQ#XWU(U#X(V-{Q(V#YR-{(WQ-X'WR2j-XQ.p(wS3e.p3fR3f.qQ-`'^R2n-`Y!rQ'^-`1g5qR'h!rQ.{)cR3z.{U#_W%g*WU(]#_(^-|Q(^#`R-|(XQ-['ZR2l-[t`OXst!V!Z#d%l&g&i&p&r&s&u,n,s2S2VS#hZ%dU#r`#h.VR.V(hQ(i#jQ.S(eW.[(i.S3P6wQ3P.TR6w3QQ)l$lR/R)lQ$phR)r$pQ$`cU)_$`-w<[Q-w;xR<[)oQ/l*ZW4Y/l4Z7j9hU4Z/m/n/oS7j4[4]R9h7k$e*O$v(s)a)c*Y*b*q*r*|*}+R.g.h.j.k.l/Y/b/d/f/q/v0^0_0p1]3^3_3`3u3y4S4^4_4c4s4u4{4|4}5h7R7S7T7U7Z7[7^7_7`7f7m7p7z7}8P9]9^9_9i9q9v9w:h:i:j:k:l:q:u;W;];h;k=b=n=o=z={Q/t*bU4b/t4d7nQ4d/vR7n4cS*l$|*XR0S*lx*Q$v)c*q*r+R/q0^0_3y4^4{4|4}7f7z9v:l=b=n=o!d.e(s)a*Y*b.g.h.l/Y/f/v0p1]3`4S4_4c5h7R7U7m7p7}8P9i9q9w:q:u;W;];h=z={U/c*Q.e7Xa7X3u7Z7[7`9]:h:k;kQ0Z*qQ3a.gU4t0Z3a9`R9`7Z|*S$v)c*q*r+R/b/q0^0_3y4^4s4{4|4}7f7z9v:l=b=n=o!h.f(s)a*Y*b.g.h.l/Y/f/v0p1]3^3`4S4_4c5h7R7S7U7m7p7}8P9i9q9w:q:u;W;];h=z={U/e*S.f7Ye7Y3u7Z7[7`9]9^:h:i:k;kQ0]*rQ3b.hU4v0]3b9aR9a7[Q*w%UR0a*wQ5S0pR8O5SQ+[%jR0o+[Q5l1bS8_5l:OR:O8`Q,V&]R1e,VQ5q1gR8b5qQ1s,aS6R1s8oR8o6TQ1O+oW5_1O5a8V9zQ5a1RQ8V5`R9z8WQ+t&PR1U+tQ2V,sR6c2VYrOXst#dQ&t!ZQ+^%lQ,m&pQ,o&rQ,p&sQ,r&uQ2Q,nS2T,s2VR6b2SQ%npQ&x!_Q&{!aQ&}!bQ'P!cQ'o!uQ+]%kQ+i%yQ+{&VQ,c&kQ,z&zW-k'i'q'r'uQ-r'mQ0R*kQ0y+jS1v,d,gQ2_,yQ2`,|Q2a,}Q2u-jW2w-m-n-q-sQ5W0zQ5d1XQ5g1]Q5{1mQ6V1xQ6a2RU6p2v2y2|Q6s2zQ8R5XQ8Z5fQ8[5hQ8a5pQ8j5|Q8p6US9P6q6uQ9R6tQ9{8XQ:U8kQ:Z8qQ:b9QQ:x9|Q;O:VQ;S:cR;a;PQ%yyQ'b!iQ'm!uU+j%z%{%|Q-R'TU-f'c'd'eS-j'i'sQ/z*gS0z+k+lQ2g-TS2s-g-hQ2z-oS4g/{0OQ5X0{Q6l2mQ6o2tQ6t2{U7q4i4j4mQ9o7sR:r9pS$wi=pR*x%VU%Ui%V=pR0`*vQ$viS(s#v+fS)a$b$cQ)c$dQ*Y$xS*b${*WQ*q%OQ*r%QQ*|%]Q*}%^Q+R%bQ.g<aQ.h<cQ.j<gQ.k<iQ.l<kQ/Y)wQ/b*PQ/d*RQ/f*TQ/q*^S/v*d/hQ0^*tQ0_*ul0p+c,Q.a1a1i3Z5x6|8f9V:S:f:};VQ1]+}Q3^<tQ3_<vQ3`<yS3u<^<_Q3y.zS4S/_4UQ4^/rQ4_/sQ4c/uQ4s0YQ4u0[Q4{0gQ4|0hQ4}0iQ5h1^Q7R<}Q7S=PQ7T=RQ7U=TQ7Z<bQ7[<dQ7^<hQ7_<jQ7`<lQ7f4VQ7m4aQ7p4fQ7z4wQ7}5RQ8P5UQ9]<zQ9^<uQ9_<wQ9i7lQ9q7vQ9v7|Q9w8QQ:h=OQ:i=QQ:j=SQ:k=UQ:l9eQ:q9nQ:u9tQ;W=XQ;]:tQ;h;^Q;k=YQ=b=pQ=n=xQ=o=yQ=z=|R={=}Q*z%[Q.i<eR7]<fnpOXst!Z#d%l&p&r&s&u,n,s2S2VQ!fPS#fZ#oQ&z!`W'f!o*f0V4qQ'}#SQ)O#{Q)p$nS,g&i&lQ,l&mQ,y&yS-O'R/iQ-b'`Q.s(|Q/V)qQ0m+YQ0s+dQ2O,kQ2q-dQ3X.bQ4O/QQ4y0dQ5v1jQ6X1zQ6Y1{Q6^1}Q6`2PQ6e2XQ7P3[Q7c3{Q8h5yQ8t6ZQ8u6[Q8w6_Q9Z7QQ:T8iR:_8x#[cOPXZst!Z!`!o#d#o#{%l&i&l&m&p&r&s&u&y'R'`(|*f+Y+d,k,n,s-d.b/i0V0d1j1z1{1}2P2S2V2X3[4q5y6Z6[6_7Q8i8xQ#YWQ#eYQ%puQ%rvS%tw!gS(Q#W(TQ(W#ZQ(r#uQ(w#xQ)P$OQ)Q$PQ)R$QQ)S$RQ)T$SQ)U$TQ)V$UQ)W$VQ)X$WQ)Y$XQ)[$ZQ)^$_Q)`$aQ)e$eW)o$n)q/Q3{Q+a%sQ+u&QS-U'V2hQ-s'pS-x(R-zQ-}(ZQ.P(bQ.n(vQ.q(xQ.u;vQ.w;yQ.x;zQ.y;}Q/]){Q0j+UQ2c-PQ2f-SQ2v-lQ2}.QQ3c.oQ3h<OQ3i<PQ3j<QQ3k<RQ3l<SQ3m<TQ3n<UQ3o<VQ3p<WQ3q<XQ3r<YQ3s.vQ3t<]Q3w<`Q3x<mQ4P<ZQ5O0lQ5Y0|Q6k<pQ6q2xQ6v3OQ7V3dQ7W<qQ7a<sQ7b<{Q8`5mQ8|6iQ9Q6rQ9[<|Q9b=VQ9c=WQ:c9SQ:y9}Q;R:aQ;x#SR=g=sR#[WR'X!el!tQ!r!v!y!z'^'j'k'l-`-p1g5q5sS'T!e-WU*g$|*X*lS-T'U']S0O*h*nQ0W*oQ2m-^Q4m0UR4r0XR(y#xQ!fQT-_'^-`]!qQ!r'^-`1g5qQ#p]R'g;wR)d$dY!uQ'^-`1g5qQ'i!rS's!v!yS'u!z5sS-o'j'kQ-q'lR2{-pT#kZ%dS#jZ%dS%jm,jU(e#h#i#lS.T(f(gQ.X(hQ0n+ZQ3Q.UU3R.V.W.YS6x3S3TR9T6yd#^W#W#Z%g(R([*W+W.O/hr#gZm#h#i#l%d(f(g(h+Z.U.V.W.Y3S3T6yS*Z$x*_Q/o*[Q1|,jQ2d-QQ4W/kQ6g2[Q7i4XQ8{6hT=_'V+XV#aW%g*WU#`W%g*WS(S#W([U(X#Z+W/hS-V'V+XT-y(R.OV'[!e%h*XQ$lfR)v$qT)k$l)lR3}/PT*]$x*_T*e${*WQ0q+cQ1_,QQ3V.aQ5j1aQ5u1iQ6}3ZQ8g5xQ9W6|Q:Q8fQ:d9VQ:|:SQ;U:fQ;`:}R;c;VnqOXst!Z#d%l&p&r&s&u,n,s2S2VQ&j!VR,c&gtmOXst!U!V!Z#d%l&g&p&r&s&u,n,s2S2VR,j&mT%km,jR1c,SR,b&eQ&T|R+z&UR+p&OT&n!W&qT&o!W&qT2U,s2V",nodeNames:"⚠ ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",maxTerm:379,context:Q5,nodeProps:[["isolate",-8,5,6,14,37,39,51,53,55,""],["group",-26,9,17,19,68,207,211,215,216,218,221,224,234,236,242,244,246,248,251,257,263,265,267,269,271,273,274,"Statement",-34,13,14,32,35,36,42,51,54,55,57,62,70,72,76,80,82,84,85,110,111,120,121,136,139,141,142,143,144,145,147,148,167,169,171,"Expression",-23,31,33,37,41,43,45,173,175,177,178,180,181,182,184,185,186,188,189,190,201,203,205,206,"Type",-3,88,103,109,"ClassItem"],["openedBy",23,"<",38,"InterpolationStart",56,"[",60,"{",73,"(",160,"JSXStartCloseTag"],["closedBy",-2,24,168,">",40,"InterpolationEnd",50,"]",61,"}",74,")",165,"JSXEndTag"]],propSources:[C5],skippedNodes:[0,5,6,277],repeatNodeCount:37,tokenData:"$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Vp(Y!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Y!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Y!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(VpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(VpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Vp(Y!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Vp(Y!b'{0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(W#S$i&j'|0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Vp(Y!b'|0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Vp(Y!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Vp(Y!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Vp(Y!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(U':f$i&j(Y!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Y!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Y!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Y!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Y!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Vp(Y!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Vp(Y!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Y!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Y!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(VpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(VpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Vp(Y!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(n%1l(Vp(Y!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Vp(Y!b$]#t(S,2j(d$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Vp(Y!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Vp(Y!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Vp(Y!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(y+JY$i&j(Vp(Y!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Vp(Y!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(X';W$i&j(VpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(VpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(VpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(VpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(VpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Vp(Y!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Vp(Y!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Vp(Y!b(T%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Vp(Y!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Vp(Y!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Vp(Y!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Vp(Y!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Vp(Y!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Vp(Y!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Vp(Y!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Vp(Y!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Vp(Y!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Vp(Y!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Vp(Y!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Vp(Y!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Y!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Y!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Y!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Y!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Y!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Y!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Vp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Vp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Vp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Vp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(VpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(VpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Vp(Y!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Vp(Y!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Vp(Y!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Vp(Y!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Vp(Y!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Vp(Y!b'}0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Vp(Y!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Y!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Y!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(VpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(VpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Vp(Y!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Vp(Y!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Vp(Y!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Vp(Y!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Vp(Y!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Vp(Y!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Vp(Y!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Vp(Y!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Vp(Y!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Vp(Y!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Vp(Y!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Vp(Y!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Vp(Y!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Vp(Y!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Vp(Y!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Vp(Y!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Vp(Y!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Vp(Y!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Vp(Y!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Vp(Y!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Vp(Y!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Vp(Y!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Vp(Y!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Vp(Y!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Vp(Y!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(q(Ct$i&j(Vp(Y!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Vp(Y!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Vp(Y!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Vp(Y!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Vp(Y!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Vp(Y!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Vp(Y!b(`+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Vp(Y!b(S,2j$_#t(d$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Vp(Y!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Vp(Y!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(x+JY$i&j(Vp(Y!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Vp(Y!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Vp(Y!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Vp(Y!b'{0/l$]#t(S,2j(d$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Vp(Y!b'|0/l$]#t(S,2j(d$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",tokenizers:[k5,P5,$5,T5,2,3,4,5,6,7,8,9,10,11,12,13,14,w5,new un("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(b~~",141,339),new un("j~RQYZXz{^~^O(P~~aP!P!Qd~iO(Q~~",25,322)],topRules:{Script:[0,7],SingleExpression:[1,275],SingleClassItem:[2,276]},dialects:{jsx:0,ts:15098},dynamicPrecedences:{80:1,82:1,94:1,169:1,199:1},specialized:[{term:326,get:n=>_5[n]||-1},{term:342,get:n=>L5[n]||-1},{term:95,get:n=>R5[n]||-1}],tokenPrec:15124}),e1=[mt("function ${name}(${params}) {\n	${}\n}",{label:"function",detail:"definition",type:"keyword"}),mt("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n	${}\n}",{label:"for",detail:"loop",type:"keyword"}),mt("for (let ${name} of ${collection}) {\n	${}\n}",{label:"for",detail:"of loop",type:"keyword"}),mt("do {\n	${}\n} while (${})",{label:"do",detail:"loop",type:"keyword"}),mt("while (${}) {\n	${}\n}",{label:"while",detail:"loop",type:"keyword"}),mt(`try {
	\${}
} catch (\${error}) {
	\${}
}`,{label:"try",detail:"/ catch block",type:"keyword"}),mt("if (${}) {\n	${}\n}",{label:"if",detail:"block",type:"keyword"}),mt(`if (\${}) {
	\${}
} else {
	\${}
}`,{label:"if",detail:"/ else block",type:"keyword"}),mt(`class \${name} {
	constructor(\${params}) {
		\${}
	}
}`,{label:"class",detail:"definition",type:"keyword"}),mt('import {${names}} from "${module}"\n${}',{label:"import",detail:"named",type:"keyword"}),mt('import ${name} from "${module}"\n${}',{label:"import",detail:"default",type:"keyword"})],A5=e1.concat([mt("interface ${name} {\n	${}\n}",{label:"interface",detail:"definition",type:"keyword"}),mt("type ${name} = ${type}",{label:"type",detail:"definition",type:"keyword"}),mt("enum ${name} {\n	${}\n}",{label:"enum",detail:"definition",type:"keyword"})]),fp=new pg,t1=new Set(["Script","Block","FunctionExpression","FunctionDeclaration","ArrowFunction","MethodDeclaration","ForStatement"]);function Ti(n){return(e,t)=>{let r=e.node.getChild("VariableDefinition");return r&&t(r,n),!0}}const Z5=["FunctionDeclaration"],X5={FunctionDeclaration:Ti("function"),ClassDeclaration:Ti("class"),ClassExpression:()=>!0,EnumDeclaration:Ti("constant"),TypeAliasDeclaration:Ti("type"),NamespaceDeclaration:Ti("namespace"),VariableDefinition(n,e){n.matchContext(Z5)||e(n,"variable")},TypeDefinition(n,e){e(n,"type")},__proto__:null};function n1(n,e){let t=fp.get(e);if(t)return t;let r=[],i=!0;function s(o,l){let a=n.sliceString(o.from,o.to);r.push({label:a,type:l})}return e.cursor(Te.IncludeAnonymous).iterate(o=>{if(i)i=!1;else if(o.name){let l=X5[o.name];if(l&&l(o,s)||t1.has(o.name))return!1}else if(o.to-o.from>8192){for(let l of n1(n,o.node))r.push(l);return!1}}),fp.set(e,r),r}const up=/^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,r1=["TemplateString","String","RegExp","LineComment","BlockComment","VariableDefinition","TypeDefinition","Label","PropertyDefinition","PropertyName","PrivatePropertyDefinition","PrivatePropertyName","JSXText","JSXAttributeValue","JSXOpenTag","JSXCloseTag","JSXSelfClosingTag",".","?."];function E5(n){let e=Ze(n.state).resolveInner(n.pos,-1);if(r1.indexOf(e.name)>-1)return null;let t=e.name=="VariableName"||e.to-e.from<20&&up.test(n.state.sliceDoc(e.from,e.to));if(!t&&!n.explicit)return null;let r=[];for(let i=e;i;i=i.parent)t1.has(i.name)&&(r=r.concat(n1(n.state.doc,i)));return{options:r,from:t?e.from:n.pos,validFor:up}}const Ft=Cr.define({name:"javascript",parser:M5.configure({props:[Ll.add({IfStatement:So({except:/^\s*({|else\b)/}),TryStatement:So({except:/^\s*({|catch\b|finally\b)/}),LabeledStatement:ok,SwitchBody:n=>{let e=n.textAfter,t=/^\s*\}/.test(e),r=/^\s*(case|default)\b/.test(e);return n.baseIndent+(t?0:r?1:2)*n.unit},Block:sk({closing:"}"}),ArrowFunction:n=>n.baseIndent+n.unit,"TemplateString BlockComment":()=>null,"Statement Property":So({except:/^\s*{/}),JSXElement(n){let e=/^\s*<\//.test(n.textAfter);return n.lineIndent(n.node.from)+(e?0:n.unit)},JSXEscape(n){let e=/\s*\}/.test(n.textAfter);return n.lineIndent(n.node.from)+(e?0:n.unit)},"JSXOpenTag JSXSelfClosingTag"(n){return n.column(n.node.from)+n.unit}}),Rl.add({"Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType":xg,BlockComment(n){return{from:n.from+2,to:n.to-2}}})]}),languageData:{closeBrackets:{brackets:["(","[","{","'",'"',"`"]},commentTokens:{line:"//",block:{open:"/*",close:"*/"}},indentOnInput:/^\s*(?:case |default:|\{|\}|<\/)$/,wordChars:"$"}}),i1={test:n=>/^JSX/.test(n.name),facet:yg({commentTokens:{block:{open:"{/*",close:"*/}"}}})},s1=Ft.configure({dialect:"ts"},"typescript"),o1=Ft.configure({dialect:"jsx",props:[Eh.add(n=>n.isTop?[i1]:void 0)]}),l1=Ft.configure({dialect:"jsx ts",props:[Eh.add(n=>n.isTop?[i1]:void 0)]},"typescript");let a1=n=>({label:n,type:"keyword"});const c1="break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(a1),D5=c1.concat(["declare","implements","private","protected","public"].map(a1));function q5(n={}){let e=n.jsx?n.typescript?l1:o1:n.typescript?s1:Ft,t=n.typescript?A5.concat(D5):e1.concat(c1);return new Tl(e,[Ft.data.of({autocomplete:P2(r1,S0(t))}),Ft.data.of({autocomplete:E5}),n.jsx?j5:[]])}function V5(n){for(;;){if(n.name=="JSXOpenTag"||n.name=="JSXSelfClosingTag"||n.name=="JSXFragmentTag")return n;if(n.name=="JSXEscape"||!n.parent)return null;n=n.parent}}function dp(n,e,t=n.length){for(let r=e==null?void 0:e.firstChild;r;r=r.nextSibling)if(r.name=="JSXIdentifier"||r.name=="JSXBuiltin"||r.name=="JSXNamespacedName"||r.name=="JSXMemberExpression")return n.sliceString(r.from,Math.min(r.to,t));return""}const z5=typeof navigator=="object"&&/Android\b/.test(navigator.userAgent),j5=V.inputHandler.of((n,e,t,r,i)=>{if((z5?n.composing:n.compositionStarted)||n.state.readOnly||e!=t||r!=">"&&r!="/"||!Ft.isActiveAt(n.state,e,-1))return!1;let s=i(),{state:o}=s,l=o.changeByRange(a=>{var h;let{head:c}=a,f=Ze(o).resolveInner(c-1,-1),u;if(f.name=="JSXStartTag"&&(f=f.parent),!(o.doc.sliceString(c-1,c)!=r||f.name=="JSXAttributeValue"&&f.to>c)){if(r==">"&&f.name=="JSXFragmentTag")return{range:a,changes:{from:c,insert:"</>"}};if(r=="/"&&f.name=="JSXStartCloseTag"){let d=f.parent,p=d.parent;if(p&&d.from==c-2&&((u=dp(o.doc,p.firstChild,c))||((h=p.firstChild)===null||h===void 0?void 0:h.name)=="JSXFragmentTag")){let O=`${u}>`;return{range:P.cursor(c+O.length,-1),changes:{from:c,insert:O}}}}else if(r==">"){let d=V5(f);if(d&&d.name=="JSXOpenTag"&&!/^\/?>|^<\//.test(o.doc.sliceString(c,c+2))&&(u=dp(o.doc,d,c)))return{range:a,changes:{from:c,insert:`</${u}>`}}}}return{range:a}});return l.changes.empty?!1:(n.dispatch([s,o.update(l,{userEvent:"input.complete",scrollIntoView:!0})]),!0)}),Ci=["_blank","_self","_top","_parent"],Ra=["ascii","utf-8","utf-16","latin1","latin1"],Ma=["get","post","put","delete"],Aa=["application/x-www-form-urlencoded","multipart/form-data","text/plain"],Tt=["true","false"],W={},Y5={a:{attrs:{href:null,ping:null,type:null,media:null,target:Ci,hreflang:null}},abbr:W,address:W,area:{attrs:{alt:null,coords:null,href:null,target:null,ping:null,media:null,hreflang:null,type:null,shape:["default","rect","circle","poly"]}},article:W,aside:W,audio:{attrs:{src:null,mediagroup:null,crossorigin:["anonymous","use-credentials"],preload:["none","metadata","auto"],autoplay:["autoplay"],loop:["loop"],controls:["controls"]}},b:W,base:{attrs:{href:null,target:Ci}},bdi:W,bdo:W,blockquote:{attrs:{cite:null}},body:W,br:W,button:{attrs:{form:null,formaction:null,name:null,value:null,autofocus:["autofocus"],disabled:["autofocus"],formenctype:Aa,formmethod:Ma,formnovalidate:["novalidate"],formtarget:Ci,type:["submit","reset","button"]}},canvas:{attrs:{width:null,height:null}},caption:W,center:W,cite:W,code:W,col:{attrs:{span:null}},colgroup:{attrs:{span:null}},command:{attrs:{type:["command","checkbox","radio"],label:null,icon:null,radiogroup:null,command:null,title:null,disabled:["disabled"],checked:["checked"]}},data:{attrs:{value:null}},datagrid:{attrs:{disabled:["disabled"],multiple:["multiple"]}},datalist:{attrs:{data:null}},dd:W,del:{attrs:{cite:null,datetime:null}},details:{attrs:{open:["open"]}},dfn:W,div:W,dl:W,dt:W,em:W,embed:{attrs:{src:null,type:null,width:null,height:null}},eventsource:{attrs:{src:null}},fieldset:{attrs:{disabled:["disabled"],form:null,name:null}},figcaption:W,figure:W,footer:W,form:{attrs:{action:null,name:null,"accept-charset":Ra,autocomplete:["on","off"],enctype:Aa,method:Ma,novalidate:["novalidate"],target:Ci}},h1:W,h2:W,h3:W,h4:W,h5:W,h6:W,head:{children:["title","base","link","style","meta","script","noscript","command"]},header:W,hgroup:W,hr:W,html:{attrs:{manifest:null}},i:W,iframe:{attrs:{src:null,srcdoc:null,name:null,width:null,height:null,sandbox:["allow-top-navigation","allow-same-origin","allow-forms","allow-scripts"],seamless:["seamless"]}},img:{attrs:{alt:null,src:null,ismap:null,usemap:null,width:null,height:null,crossorigin:["anonymous","use-credentials"]}},input:{attrs:{alt:null,dirname:null,form:null,formaction:null,height:null,list:null,max:null,maxlength:null,min:null,name:null,pattern:null,placeholder:null,size:null,src:null,step:null,value:null,width:null,accept:["audio/*","video/*","image/*"],autocomplete:["on","off"],autofocus:["autofocus"],checked:["checked"],disabled:["disabled"],formenctype:Aa,formmethod:Ma,formnovalidate:["novalidate"],formtarget:Ci,multiple:["multiple"],readonly:["readonly"],required:["required"],type:["hidden","text","search","tel","url","email","password","datetime","date","month","week","time","datetime-local","number","range","color","checkbox","radio","file","submit","image","reset","button"]}},ins:{attrs:{cite:null,datetime:null}},kbd:W,keygen:{attrs:{challenge:null,form:null,name:null,autofocus:["autofocus"],disabled:["disabled"],keytype:["RSA"]}},label:{attrs:{for:null,form:null}},legend:W,li:{attrs:{value:null}},link:{attrs:{href:null,type:null,hreflang:null,media:null,sizes:["all","16x16","16x16 32x32","16x16 32x32 64x64"]}},map:{attrs:{name:null}},mark:W,menu:{attrs:{label:null,type:["list","context","toolbar"]}},meta:{attrs:{content:null,charset:Ra,name:["viewport","application-name","author","description","generator","keywords"],"http-equiv":["content-language","content-type","default-style","refresh"]}},meter:{attrs:{value:null,min:null,low:null,high:null,max:null,optimum:null}},nav:W,noscript:W,object:{attrs:{data:null,type:null,name:null,usemap:null,form:null,width:null,height:null,typemustmatch:["typemustmatch"]}},ol:{attrs:{reversed:["reversed"],start:null,type:["1","a","A","i","I"]},children:["li","script","template","ul","ol"]},optgroup:{attrs:{disabled:["disabled"],label:null}},option:{attrs:{disabled:["disabled"],label:null,selected:["selected"],value:null}},output:{attrs:{for:null,form:null,name:null}},p:W,param:{attrs:{name:null,value:null}},pre:W,progress:{attrs:{value:null,max:null}},q:{attrs:{cite:null}},rp:W,rt:W,ruby:W,samp:W,script:{attrs:{type:["text/javascript"],src:null,async:["async"],defer:["defer"],charset:Ra}},section:W,select:{attrs:{form:null,name:null,size:null,autofocus:["autofocus"],disabled:["disabled"],multiple:["multiple"]}},slot:{attrs:{name:null}},small:W,source:{attrs:{src:null,type:null,media:null}},span:W,strong:W,style:{attrs:{type:["text/css"],media:null,scoped:null}},sub:W,summary:W,sup:W,table:W,tbody:W,td:{attrs:{colspan:null,rowspan:null,headers:null}},template:W,textarea:{attrs:{dirname:null,form:null,maxlength:null,name:null,placeholder:null,rows:null,cols:null,autofocus:["autofocus"],disabled:["disabled"],readonly:["readonly"],required:["required"],wrap:["soft","hard"]}},tfoot:W,th:{attrs:{colspan:null,rowspan:null,headers:null,scope:["row","col","rowgroup","colgroup"]}},thead:W,time:{attrs:{datetime:null}},title:W,tr:W,track:{attrs:{src:null,label:null,default:null,kind:["subtitles","captions","descriptions","chapters","metadata"],srclang:null}},ul:{children:["li","script","template","ul","ol"]},var:W,video:{attrs:{src:null,poster:null,width:null,height:null,crossorigin:["anonymous","use-credentials"],preload:["auto","metadata","none"],autoplay:["autoplay"],mediagroup:["movie"],muted:["muted"],controls:["controls"]}},wbr:W},h1={accesskey:null,class:null,contenteditable:Tt,contextmenu:null,dir:["ltr","rtl","auto"],draggable:["true","false","auto"],dropzone:["copy","move","link","string:","file:"],hidden:["hidden"],id:null,inert:["inert"],itemid:null,itemprop:null,itemref:null,itemscope:["itemscope"],itemtype:null,lang:["ar","bn","de","en-GB","en-US","es","fr","hi","id","ja","pa","pt","ru","tr","zh"],spellcheck:Tt,autocorrect:Tt,autocapitalize:Tt,style:null,tabindex:null,title:null,translate:["yes","no"],rel:["stylesheet","alternate","author","bookmark","help","license","next","nofollow","noreferrer","prefetch","prev","search","tag"],role:"alert application article banner button cell checkbox complementary contentinfo dialog document feed figure form grid gridcell heading img list listbox listitem main navigation region row rowgroup search switch tab table tabpanel textbox timer".split(" "),"aria-activedescendant":null,"aria-atomic":Tt,"aria-autocomplete":["inline","list","both","none"],"aria-busy":Tt,"aria-checked":["true","false","mixed","undefined"],"aria-controls":null,"aria-describedby":null,"aria-disabled":Tt,"aria-dropeffect":null,"aria-expanded":["true","false","undefined"],"aria-flowto":null,"aria-grabbed":["true","false","undefined"],"aria-haspopup":Tt,"aria-hidden":Tt,"aria-invalid":["true","false","grammar","spelling"],"aria-label":null,"aria-labelledby":null,"aria-level":null,"aria-live":["off","polite","assertive"],"aria-multiline":Tt,"aria-multiselectable":Tt,"aria-owns":null,"aria-posinset":null,"aria-pressed":["true","false","mixed","undefined"],"aria-readonly":Tt,"aria-relevant":null,"aria-required":Tt,"aria-selected":["true","false","undefined"],"aria-setsize":null,"aria-sort":["ascending","descending","none","other"],"aria-valuemax":null,"aria-valuemin":null,"aria-valuenow":null,"aria-valuetext":null},f1="beforeunload copy cut dragstart dragover dragleave dragenter dragend drag paste focus blur change click load mousedown mouseenter mouseleave mouseup keydown keyup resize scroll unload".split(" ").map(n=>"on"+n);for(let n of f1)h1[n]=null;class ll{constructor(e,t){this.tags=Object.assign(Object.assign({},Y5),e),this.globalAttrs=Object.assign(Object.assign({},h1),t),this.allTags=Object.keys(this.tags),this.globalAttrNames=Object.keys(this.globalAttrs)}}ll.default=new ll;function ui(n,e,t=n.length){if(!e)return"";let r=e.firstChild,i=r&&r.getChild("TagName");return i?n.sliceString(i.from,Math.min(i.to,t)):""}function di(n,e=!1){for(;n;n=n.parent)if(n.name=="Element")if(e)e=!1;else return n;return null}function u1(n,e,t){let r=t.tags[ui(n,di(e))];return(r==null?void 0:r.children)||t.allTags}function rf(n,e){let t=[];for(let r=di(e);r&&!r.type.isTop;r=di(r.parent)){let i=ui(n,r);if(i&&r.lastChild.name=="CloseTag")break;i&&t.indexOf(i)<0&&(e.name=="EndTag"||e.from>=r.firstChild.to)&&t.push(i)}return t}const d1=/^[:\-\.\w\u00b7-\uffff]*$/;function pp(n,e,t,r,i){let s=/\s*>/.test(n.sliceDoc(i,i+5))?"":">",o=di(t,!0);return{from:r,to:i,options:u1(n.doc,o,e).map(l=>({label:l,type:"type"})).concat(rf(n.doc,t).map((l,a)=>({label:"/"+l,apply:"/"+l+s,type:"type",boost:99-a}))),validFor:/^\/?[:\-\.\w\u00b7-\uffff]*$/}}function Op(n,e,t,r){let i=/\s*>/.test(n.sliceDoc(r,r+5))?"":">";return{from:t,to:r,options:rf(n.doc,e).map((s,o)=>({label:s,apply:s+i,type:"type",boost:99-o})),validFor:d1}}function W5(n,e,t,r){let i=[],s=0;for(let o of u1(n.doc,t,e))i.push({label:"<"+o,type:"type"});for(let o of rf(n.doc,t))i.push({label:"</"+o+">",type:"type",boost:99-s++});return{from:r,to:r,options:i,validFor:/^<\/?[:\-\.\w\u00b7-\uffff]*$/}}function B5(n,e,t,r,i){let s=di(t),o=s?e.tags[ui(n.doc,s)]:null,l=o&&o.attrs?Object.keys(o.attrs):[],a=o&&o.globalAttrs===!1?l:l.length?l.concat(e.globalAttrNames):e.globalAttrNames;return{from:r,to:i,options:a.map(h=>({label:h,type:"property"})),validFor:d1}}function I5(n,e,t,r,i){var s;let o=(s=t.parent)===null||s===void 0?void 0:s.getChild("AttributeName"),l=[],a;if(o){let h=n.sliceDoc(o.from,o.to),c=e.globalAttrs[h];if(!c){let f=di(t),u=f?e.tags[ui(n.doc,f)]:null;c=(u==null?void 0:u.attrs)&&u.attrs[h]}if(c){let f=n.sliceDoc(r,i).toLowerCase(),u='"',d='"';/^['"]/.test(f)?(a=f[0]=='"'?/^[^"]*$/:/^[^']*$/,u="",d=n.sliceDoc(i,i+1)==f[0]?"":f[0],f=f.slice(1),r++):a=/^[^\s<>='"]*$/;for(let p of c)l.push({label:p,apply:u+p+d,type:"constant"})}}return{from:r,to:i,options:l,validFor:a}}function N5(n,e){let{state:t,pos:r}=e,i=Ze(t).resolveInner(r,-1),s=i.resolve(r);for(let o=r,l;s==i&&(l=i.childBefore(o));){let a=l.lastChild;if(!a||!a.type.isError||a.from<a.to)break;s=i=l,o=a.from}return i.name=="TagName"?i.parent&&/CloseTag$/.test(i.parent.name)?Op(t,i,i.from,r):pp(t,n,i,i.from,r):i.name=="StartTag"?pp(t,n,i,r,r):i.name=="StartCloseTag"||i.name=="IncompleteCloseTag"?Op(t,i,r,r):i.name=="OpenTag"||i.name=="SelfClosingTag"||i.name=="AttributeName"?B5(t,n,i,i.name=="AttributeName"?i.from:r,r):i.name=="Is"||i.name=="AttributeValue"||i.name=="UnquotedAttributeValue"?I5(t,n,i,i.name=="Is"?r:i.from,r):e.explicit&&(s.name=="Element"||s.name=="Text"||s.name=="Document")?W5(t,n,i,r):null}function U5(n){let{extraTags:e,extraGlobalAttributes:t}=n,r=t||e?new ll(e,t):ll.default;return i=>N5(r,i)}const G5=Ft.parser.configure({top:"SingleExpression"}),p1=[{tag:"script",attrs:n=>n.type=="text/typescript"||n.lang=="ts",parser:s1.parser},{tag:"script",attrs:n=>n.type=="text/babel"||n.type=="text/jsx",parser:o1.parser},{tag:"script",attrs:n=>n.type=="text/typescript-jsx",parser:l1.parser},{tag:"script",attrs(n){return/^(importmap|speculationrules|application\/(.+\+)?json)$/i.test(n.type)},parser:G5},{tag:"script",attrs(n){return!n.type||/^(?:text|application)\/(?:x-)?(?:java|ecma)script$|^module$|^$/i.test(n.type)},parser:Ft.parser},{tag:"style",attrs(n){return(!n.lang||n.lang=="css")&&(!n.type||/^(text\/)?(x-)?(stylesheet|css)$/i.test(n.type))},parser:ol.parser}],O1=[{name:"style",parser:ol.parser.configure({top:"Styles"})}].concat(f1.map(n=>({name:n,parser:Ft.parser}))),m1=Cr.define({name:"html",parser:PT.configure({props:[Ll.add({Element(n){let e=/^(\s*)(<\/)?/.exec(n.textAfter);return n.node.to<=n.pos+e[0].length?n.continue():n.lineIndent(n.node.from)+(e[2]?0:n.unit)},"OpenTag CloseTag SelfClosingTag"(n){return n.column(n.node.from)+n.unit},Document(n){if(n.pos+/\s*/.exec(n.textAfter)[0].length<n.node.to)return n.continue();let e=null,t;for(let r=n.node;;){let i=r.lastChild;if(!i||i.name!="Element"||i.to!=r.to)break;e=r=i}return e&&!((t=e.lastChild)&&(t.name=="CloseTag"||t.name=="SelfClosingTag"))?n.lineIndent(e.from)+n.unit:null}}),Rl.add({Element(n){let e=n.firstChild,t=n.lastChild;return!e||e.name!="OpenTag"?null:{from:e.to,to:t.name=="CloseTag"?t.from:n.to}}}),Ag.add({"OpenTag CloseTag":n=>n.getChild("TagName")})]}),languageData:{commentTokens:{block:{open:"<!--",close:"-->"}},indentOnInput:/^\s*<\/\w+\W$/,wordChars:"-._"}}),wo=m1.configure({wrap:U0(p1,O1)});function F5(n={}){let e="",t;n.matchClosingTags===!1&&(e="noMatch"),n.selfClosingTags===!0&&(e=(e?e+" ":"")+"selfClosing"),(n.nestedLanguages&&n.nestedLanguages.length||n.nestedAttributes&&n.nestedAttributes.length)&&(t=U0((n.nestedLanguages||[]).concat(p1),(n.nestedAttributes||[]).concat(O1)));let r=t?m1.configure({wrap:t,dialect:e}):e?wo.configure({dialect:e}):wo;return new Tl(r,[wo.data.of({autocomplete:U5(n)}),n.autoCloseTags!==!1?H5:[],q5().support,n5().support])}const mp=new Set("area base br col command embed frame hr img input keygen link meta param source track wbr menuitem".split(" ")),H5=V.inputHandler.of((n,e,t,r,i)=>{if(n.composing||n.state.readOnly||e!=t||r!=">"&&r!="/"||!wo.isActiveAt(n.state,e,-1))return!1;let s=i(),{state:o}=s,l=o.changeByRange(a=>{var h,c,f;let u=o.doc.sliceString(a.from-1,a.to)==r,{head:d}=a,p=Ze(o).resolveInner(d,-1),O;if(u&&r==">"&&p.name=="EndTag"){let m=p.parent;if(((c=(h=m.parent)===null||h===void 0?void 0:h.lastChild)===null||c===void 0?void 0:c.name)!="CloseTag"&&(O=ui(o.doc,m.parent,d))&&!mp.has(O)){let y=d+(o.doc.sliceString(d,d+1)===">"?1:0),S=`</${O}>`;return{range:a,changes:{from:d,to:y,insert:S}}}}else if(u&&r=="/"&&p.name=="IncompleteCloseTag"){let m=p.parent;if(p.from==d-2&&((f=m.lastChild)===null||f===void 0?void 0:f.name)!="CloseTag"&&(O=ui(o.doc,m,d))&&!mp.has(O)){let y=d+(o.doc.sliceString(d,d+1)===">"?1:0),S=`${O}>`;return{range:P.cursor(d+S.length,-1),changes:{from:d,to:y,insert:S}}}}return{range:a}});return l.changes.empty?!1:(n.dispatch([s,o.update(l,{userEvent:"input.complete",scrollIntoView:!0})]),!0)}),K5=Lr.deserialize({version:14,states:"%pOVOWOOObQPOOOpOSO'#C_OOOO'#Cp'#CpQVOWOOQxQPOOO!TQQOOQ!YQPOOOOOO,58y,58yO!_OSO,58yOOOO-E6n-E6nO!dQQO'#CqQ{QPOOO!iQPOOQ{QPOOO!qQPOOOOOO1G.e1G.eOOQO,59],59]OOQO-E6o-E6oO!yOpO'#CiO#RO`O'#CiQOQPOOO#ZO#tO'#CmO#fO!bO'#CmOOQO,59T,59TO#qOpO,59TO#vO`O,59TOOOO'#Cr'#CrO#{O#tO,59XOOQO,59X,59XOOOO'#Cs'#CsO$WO!bO,59XOOQO1G.o1G.oOOOO-E6p-E6pOOQO1G.s1G.sOOOO-E6q-E6q",stateData:"$g~OjOS~OQROUROkQO~OWTOXUOZUO`VO~OSXOTWO~OXUO[]OlZO~OY^O~O[_O~OT`O~OYaO~OmcOodO~OmfOogO~O^iOnhO~O_jOphO~ObkOqkOrmO~OcnOsnOtmO~OnpO~OppO~ObkOqkOrrO~OcnOsnOtrO~OWX`~",goto:"!^hPPPiPPPPPPPPPmPPPpPPsy!Q!WTROSRe]Re_QSORYSS[T^Rb[QlfRqlQogRso",nodeNames:"⚠ Content Text Interpolation InterpolationContent }} Entity Attribute VueAttributeName : Identifier @ Is ScriptAttributeValue AttributeScript AttributeScript AttributeName AttributeValue Entity Entity",maxTerm:36,nodeProps:[["isolate",-3,3,13,17,""]],skippedNodes:[0],repeatNodeCount:4,tokenData:"'y~RdXY!aYZ!a]^!apq!ars!rwx!w}!O!|!O!P#t!Q![#y![!]$s!_!`%g!b!c%l!c!}#y#R#S#y#T#j#y#j#k%q#k#o#y%W;'S#y;'S;:j$m<%lO#y~!fSj~XY!aYZ!a]^!apq!a~!wOm~~!|Oo~!b#RX`!b}!O!|!Q![!|![!]!|!c!}!|#R#S!|#T#o!|%W;'S!|;'S;:j#n<%lO!|!b#qP;=`<%l!|~#yOl~%W$QXY#t`!b}!O!|!Q![#y![!]!|!c!}#y#R#S#y#T#o#y%W;'S#y;'S;:j$m<%lO#y%W$pP;=`<%l#y~$zXX~`!b}!O!|!Q![!|![!]!|!c!}!|#R#S!|#T#o!|%W;'S!|;'S;:j#n<%lO!|~%lO[~~%qOZ~%W%xXY#t`!b}!O&e!Q![#y![!]!|!c!}#y#R#S#y#T#o#y%W;'S#y;'S;:j$m<%lO#y!b&jX`!b}!O!|!Q![!|![!]!|!c!}'V#R#S!|#T#o'V%W;'S!|;'S;:j#n<%lO!|!b'^XW!b`!b}!O!|!Q![!|![!]!|!c!}'V#R#S!|#T#o'V%W;'S!|;'S;:j#n<%lO!|",tokenizers:[6,7,new un("b~RP#q#rU~XP#q#r[~aOT~~",17,4),new un("!k~RQvwX#o#p!_~^TU~Opmq!]m!^;'Sm;'S;=`!X<%lOm~pUOpmq!]m!]!^!S!^;'Sm;'S;=`!X<%lOm~!XOU~~![P;=`<%lm~!bP#o#p!e~!jOk~~",72,2),new un("[~RPwxU~ZOp~~",11,15),new un("[~RPrsU~ZOn~~",11,14),new un("!e~RQvwXwx!_~^Tc~Opmq!]m!^;'Sm;'S;=`!X<%lOm~pUOpmq!]m!]!^!S!^;'Sm;'S;=`!X<%lOm~!XOc~~![P;=`<%lm~!dOt~~",66,35),new un("!e~RQrsXvw^~^Or~~cTb~Oprq!]r!^;'Sr;'S;=`!^<%lOr~uUOprq!]r!]!^!X!^;'Sr;'S;=`!^<%lOr~!^Ob~~!aP;=`<%lr~",66,33)],topRules:{Content:[0,1],Attribute:[1,7]},tokenPrec:157}),J5=Ft.parser.configure({top:"SingleExpression"}),g1=K5.configure({props:[Cs({Text:b.content,Is:b.definitionOperator,AttributeName:b.attributeName,VueAttributeName:b.keyword,Identifier:b.variableName,"AttributeValue ScriptAttributeValue":b.attributeValue,Entity:b.character,"{{ }}":b.brace,"@ :":b.punctuation})]}),y1={parser:J5},e3=g1.configure({wrap:$l((n,e)=>n.name=="InterpolationContent"?y1:null)}),t3=g1.configure({wrap:$l((n,e)=>n.name=="AttributeScript"?y1:null),top:"Attribute"}),n3={parser:e3},r3={parser:t3},Uc=F5();function v1(n){return n.configure({dialect:"selfClosing",wrap:$l(s3)},"vue")}const i3=v1(Uc.language);function s3(n,e){switch(n.name){case"Attribute":return/^(@|:|v-)/.test(e.read(n.from,n.from+2))?r3:null;case"Text":return n3}return null}function o3(n={}){let e=Uc;if(n.base){if(n.base.language.name!="html"||!(n.base.language instanceof Cr))throw new RangeError("The base option must be the result of calling html(...)");e=n.base}return new Tl(e.language==Uc.language?i3:v1(e.language),[e.support,e.language.data.of({closeBrackets:{brackets:["{",'"']}})])}const l3={__name:"VueSfcEditor",props:{code:String},setup(n){const e=_n();let t=null;const r=n;ah(()=>{e.value&&(t=new V({doc:r.code||"",extensions:[Z$,o3(),V.theme({"&":{height:"100%",fontSize:"14px"},".cm-scroller":{overflow:"auto"}})],parent:e.value}),r.code&&i(r.code))}),Gr(()=>r.code,s=>{t&&s!==t.state.doc.toString()&&i(s)});const i=s=>{const o=t.state.update({changes:{from:0,to:t.state.doc.length,insert:s}});t.dispatch(o)};return(s,o)=>(Mt(),dn("div",{style:{width:"100%",height:"100%"},ref_key:"vueSfcEditor",ref:e},null,512))}},a3="modulepreload",c3=function(n){return"/"+n},gp={},Me=function(e,t,r){let i=Promise.resolve();if(t&&t.length>0){let o=function(h){return Promise.all(h.map(c=>Promise.resolve(c).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),a=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));i=o(t.map(h=>{if(h=c3(h),h in gp)return;gp[h]=!0;const c=h.endsWith(".css"),f=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${h}"]${f}`))return;const u=document.createElement("link");if(u.rel=c?"stylesheet":a3,c||(u.as="script"),u.crossOrigin="",u.href=h,a&&u.setAttribute("nonce",a),document.head.appendChild(u),c)return new Promise((d,p)=>{u.addEventListener("load",d),u.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${h}`)))})}))}function s(o){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=o,window.dispatchEvent(l),!l.defaultPrevented)throw o}return i.then(o=>{for(const l of o||[])l.status==="rejected"&&s(l.reason);return e().catch(s)})},b1=gS({history:Ib("/"),routes:[{path:"/layers",name:"Layers",meta:{label:"图层",icon:"fa fa-users"},children:[{path:"gaode",name:"Gaode",component:()=>Me(()=>import("./Gaode-Cg9FjKdS.js"),__vite__mapDeps([0,1,2,3,4,5])),meta:{label:"高德地图"}},{path:"baidu",name:"Baidu",component:()=>Me(()=>import("./Baidu-6rTrPbdl.js"),__vite__mapDeps([6,1,4,3,7])),meta:{label:"百度地图"}},{path:"tdt",name:"Tdt",component:()=>Me(()=>import("./Tdt-DV8ty8_B.js"),__vite__mapDeps([8,1,9])),meta:{label:"天地图"}},{path:"tengxun",name:"Tengxun",component:()=>Me(()=>import("./Tengxun-DIMy_Yuz.js"),__vite__mapDeps([10,1,3,11])),meta:{label:"腾讯地图"}},{path:"imageOverlay",name:"ImageOverlay",component:()=>Me(()=>import("./ImageOverlay-BIp6ssOU.js"),__vite__mapDeps([12,1,13])),meta:{label:"图片图层"}},{path:"videoOverlay",name:"VideoOverlay",component:()=>Me(()=>import("./VideoOverlay-Dt0aQWKD.js"),__vite__mapDeps([14,1,15])),meta:{label:"视频图层"}},{path:"svgOverlay",name:"SVGOverlay",component:()=>Me(()=>import("./SvgOverlay-xgmyY2Vr.js"),__vite__mapDeps([16,1,17])),meta:{label:"SVG图层"}},{path:"geoJson",name:"GeoJson",component:()=>Me(()=>import("./GeoJson-_6Fk88Jv.js"),__vite__mapDeps([18,1,19])),meta:{label:"geoJson图层"}},{path:"geoJson",name:"GeoJson",component:()=>Me(()=>import("./GeoJson-_6Fk88Jv.js"),__vite__mapDeps([18,1,19])),meta:{label:"图层操作"}}]},{path:"/overlays",name:"Overlays",component:()=>Me(()=>import("./Overlays-BCSCgjR2.js"),__vite__mapDeps([20,1,21,3,2,4,22])),meta:{label:"覆盖物",icon:"fa fa-users"}},{path:"/plugs",name:"Plugs",meta:{label:"插件",icon:"fa fa-users"},children:[{path:"webGLHeat",name:"WebGLHeat",component:()=>Me(()=>import("./WebGLHeat-RriDyHPD.js"),__vite__mapDeps([23,1,2,3,24])),meta:{label:"webGL 热力图"}},{path:"heat",name:"Heat",component:()=>Me(()=>import("./Heat-W-iWneRn.js"),__vite__mapDeps([25,1,2,3,26])),meta:{label:"leaflet.heat 热力图"}},{path:"pointAggregation",name:"PointAggregation",component:()=>Me(()=>import("./PointAggregation-XB0jghk1.js"),__vite__mapDeps([27,1,2,3,21,28])),meta:{label:"点聚合"}},{path:"graphicsDrawingAndEditing",name:"GraphicsDrawingAndEditing",component:()=>Me(()=>import("./GraphicsDrawingAndEditing-LM8SmHOk.js"),__vite__mapDeps([29,1,2,3,30])),meta:{label:"图形绘制与编辑"}},{path:"exportPicture",name:"ExportPicture",component:()=>Me(()=>import("./ExportPicture-CnN1UW9Z.js"),__vite__mapDeps([31,1,2,3,32])),meta:{label:" 截图并导出"}},{path:"gradientPolyline",name:"GradientPolyline",component:()=>Me(()=>import("./GradientPolyline-Dn3u7Ucz.js"),__vite__mapDeps([33,1,2,3,34])),meta:{label:"渐变折线"}},{path:"measureDistance",name:"MeasureDistance",component:()=>Me(()=>import("./MeasureDistance-Dpp2Tog4.js"),__vite__mapDeps([35,1,2,3,36])),meta:{label:"测距"}},{path:"trackPlayer",name:"TrackPlayer",component:()=>Me(()=>import("./TrackPlayer-CVRnAsQ8.js"),__vite__mapDeps([37,1,2,3,38])),meta:{label:"轨迹回放"}},{path:"velocity",name:"Velocity",component:()=>Me(()=>import("./Velocity-Cqtps4gP.js"),__vite__mapDeps([39,1,2,3,40])),meta:{label:"风场洋流"}}]},{path:"/mapv",name:"Mapv",meta:{label:"Mapv"},children:[{path:"points",name:"Points",component:()=>Me(()=>import("./Points-BovmCcfk.js"),__vite__mapDeps([41,1,2,3,42])),meta:{label:"海量点"}}]},{path:"/echarts",name:"Echarts",meta:{label:"Echarts"},children:[{path:"scatter",name:"Scatter",component:()=>Me(()=>import("./Scatter-xhqRvu7p.js"),__vite__mapDeps([43,1,44,2,3,45])),meta:{label:"散点图"}},{path:"migrate",name:"Migrate",component:()=>Me(()=>import("./Migrate-DcQPo-3E.js"),__vite__mapDeps([46,1,44,2,3,47])),meta:{label:"迁徙图"}}]},{path:"/test",name:"Test",component:()=>Me(()=>import("./Test-BlyJ__Fh.js"),__vite__mapDeps([48,1,44,2,3,49]))}]}),h3={class:"layout-container"},f3={__name:"App",setup(n){const e=b1.options.routes,t=EO(),r=Object.assign({"./views/Echarts/Migrate.vue":jv,"./views/Echarts/Scatter.vue":Yv,"./views/Layers.vue":Wv,"./views/Layers/Baidu.vue":Bv,"./views/Layers/Bing.vue":Iv,"./views/Layers/Gaode.vue":Nv,"./views/Layers/GeoJson.vue":Uv,"./views/Layers/ImageOverlay.vue":Gv,"./views/Layers/SvgOverlay.vue":Fv,"./views/Layers/Tdt.vue":Hv,"./views/Layers/Tengxun.vue":Kv,"./views/Layers/VideoOverlay.vue":Jv,"./views/Mapv/Mapv.vue":eb,"./views/Mapv/Points.vue":tb,"./views/Overlays.vue":nb,"./views/Plugs/ExportPicture.vue":rb,"./views/Plugs/GradientPolyline.vue":ib,"./views/Plugs/GraphicsDrawingAndEditing.vue":sb,"./views/Plugs/Heat.vue":ob,"./views/Plugs/Heatmapjs.vue":lb,"./views/Plugs/MeasureDistance.vue":ab,"./views/Plugs/PointAggregation.vue":cb,"./views/Plugs/TrackPlayer.vue":hb,"./views/Plugs/Velocity copy.vue":fb,"./views/Plugs/Velocity.vue":ub,"./views/Plugs/WebGLHeat copy 8.vue":db,"./views/Plugs/WebGLHeat.vue":pb,"./views/Test/Test.vue":Ob});window.modules=r,window.route=t;const i=St(()=>{const l=`./views/${t.fullPath.split("/").filter(a=>a!=="").map(a=>a.charAt(0).toUpperCase()+a.slice(1)).join("/")}.vue`;return r[l]||""});return(s,o)=>{const l=qa("RouterView");return Mt(),dn("div",h3,[o[0]||(o[0]=Lt("div",{class:"layout-header"},null,-1)),Ve(CS,null,{panel1:qi(()=>[Ve(PS,{routes:Qr(e)},null,8,["routes"])]),panel2:qi(()=>[Ve(l3,{code:i.value},null,8,["code"])]),panel3:qi(()=>[Ve(l)]),_:1})])}}},u3=mh(f3,[["__scopeId","data-v-c75a7f36"]]),S1=qv(u3);S1.use(b1);S1.mount("#app");export{mh as _,ch as a,Mt as b,dn as c,pl as d,Lt as e,ah as o,_n as r};
