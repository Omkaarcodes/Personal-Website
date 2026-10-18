(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const o of a)if(o.type==="childList")for(const c of o.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&i(c)}).observe(document,{childList:!0,subtree:!0});function t(a){const o={};return a.integrity&&(o.integrity=a.integrity),a.referrerPolicy&&(o.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?o.credentials="include":a.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(a){if(a.ep)return;a.ep=!0;const o=t(a);fetch(a.href,o)}})();function f_(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Bd={exports:{}},Co={},zd={exports:{}},Rt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mg;function Hx(){if(Mg)return Rt;Mg=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),i=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),o=Symbol.for("react.provider"),c=Symbol.for("react.context"),u=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),_=Symbol.iterator;function g(L){return L===null||typeof L!="object"?null:(L=_&&L[_]||L["@@iterator"],typeof L=="function"?L:null)}var x={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,R={};function y(L,Z,ae){this.props=L,this.context=Z,this.refs=R,this.updater=ae||x}y.prototype.isReactComponent={},y.prototype.setState=function(L,Z){if(typeof L!="object"&&typeof L!="function"&&L!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,L,Z,"setState")},y.prototype.forceUpdate=function(L){this.updater.enqueueForceUpdate(this,L,"forceUpdate")};function S(){}S.prototype=y.prototype;function I(L,Z,ae){this.props=L,this.context=Z,this.refs=R,this.updater=ae||x}var B=I.prototype=new S;B.constructor=I,M(B,y.prototype),B.isPureReactComponent=!0;var P=Array.isArray,N=Object.prototype.hasOwnProperty,C={current:null},U={key:!0,ref:!0,__self:!0,__source:!0};function T(L,Z,ae){var ye,Le={},De=null,ie=null;if(Z!=null)for(ye in Z.ref!==void 0&&(ie=Z.ref),Z.key!==void 0&&(De=""+Z.key),Z)N.call(Z,ye)&&!U.hasOwnProperty(ye)&&(Le[ye]=Z[ye]);var ce=arguments.length-2;if(ce===1)Le.children=ae;else if(1<ce){for(var Me=Array(ce),we=0;we<ce;we++)Me[we]=arguments[we+2];Le.children=Me}if(L&&L.defaultProps)for(ye in ce=L.defaultProps,ce)Le[ye]===void 0&&(Le[ye]=ce[ye]);return{$$typeof:s,type:L,key:De,ref:ie,props:Le,_owner:C.current}}function D(L,Z){return{$$typeof:s,type:L.type,key:Z,ref:L.ref,props:L.props,_owner:L._owner}}function X(L){return typeof L=="object"&&L!==null&&L.$$typeof===s}function J(L){var Z={"=":"=0",":":"=2"};return"$"+L.replace(/[=:]/g,function(ae){return Z[ae]})}var se=/\/+/g;function le(L,Z){return typeof L=="object"&&L!==null&&L.key!=null?J(""+L.key):Z.toString(36)}function Q(L,Z,ae,ye,Le){var De=typeof L;(De==="undefined"||De==="boolean")&&(L=null);var ie=!1;if(L===null)ie=!0;else switch(De){case"string":case"number":ie=!0;break;case"object":switch(L.$$typeof){case s:case e:ie=!0}}if(ie)return ie=L,Le=Le(ie),L=ye===""?"."+le(ie,0):ye,P(Le)?(ae="",L!=null&&(ae=L.replace(se,"$&/")+"/"),Q(Le,Z,ae,"",function(we){return we})):Le!=null&&(X(Le)&&(Le=D(Le,ae+(!Le.key||ie&&ie.key===Le.key?"":(""+Le.key).replace(se,"$&/")+"/")+L)),Z.push(Le)),1;if(ie=0,ye=ye===""?".":ye+":",P(L))for(var ce=0;ce<L.length;ce++){De=L[ce];var Me=ye+le(De,ce);ie+=Q(De,Z,ae,Me,Le)}else if(Me=g(L),typeof Me=="function")for(L=Me.call(L),ce=0;!(De=L.next()).done;)De=De.value,Me=ye+le(De,ce++),ie+=Q(De,Z,ae,Me,Le);else if(De==="object")throw Z=String(L),Error("Objects are not valid as a React child (found: "+(Z==="[object Object]"?"object with keys {"+Object.keys(L).join(", ")+"}":Z)+"). If you meant to render a collection of children, use an array instead.");return ie}function V(L,Z,ae){if(L==null)return L;var ye=[],Le=0;return Q(L,ye,"","",function(De){return Z.call(ae,De,Le++)}),ye}function W(L){if(L._status===-1){var Z=L._result;Z=Z(),Z.then(function(ae){(L._status===0||L._status===-1)&&(L._status=1,L._result=ae)},function(ae){(L._status===0||L._status===-1)&&(L._status=2,L._result=ae)}),L._status===-1&&(L._status=0,L._result=Z)}if(L._status===1)return L._result.default;throw L._result}var K={current:null},q={transition:null},$={ReactCurrentDispatcher:K,ReactCurrentBatchConfig:q,ReactCurrentOwner:C};function O(){throw Error("act(...) is not supported in production builds of React.")}return Rt.Children={map:V,forEach:function(L,Z,ae){V(L,function(){Z.apply(this,arguments)},ae)},count:function(L){var Z=0;return V(L,function(){Z++}),Z},toArray:function(L){return V(L,function(Z){return Z})||[]},only:function(L){if(!X(L))throw Error("React.Children.only expected to receive a single React element child.");return L}},Rt.Component=y,Rt.Fragment=t,Rt.Profiler=a,Rt.PureComponent=I,Rt.StrictMode=i,Rt.Suspense=f,Rt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=$,Rt.act=O,Rt.cloneElement=function(L,Z,ae){if(L==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+L+".");var ye=M({},L.props),Le=L.key,De=L.ref,ie=L._owner;if(Z!=null){if(Z.ref!==void 0&&(De=Z.ref,ie=C.current),Z.key!==void 0&&(Le=""+Z.key),L.type&&L.type.defaultProps)var ce=L.type.defaultProps;for(Me in Z)N.call(Z,Me)&&!U.hasOwnProperty(Me)&&(ye[Me]=Z[Me]===void 0&&ce!==void 0?ce[Me]:Z[Me])}var Me=arguments.length-2;if(Me===1)ye.children=ae;else if(1<Me){ce=Array(Me);for(var we=0;we<Me;we++)ce[we]=arguments[we+2];ye.children=ce}return{$$typeof:s,type:L.type,key:Le,ref:De,props:ye,_owner:ie}},Rt.createContext=function(L){return L={$$typeof:c,_currentValue:L,_currentValue2:L,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},L.Provider={$$typeof:o,_context:L},L.Consumer=L},Rt.createElement=T,Rt.createFactory=function(L){var Z=T.bind(null,L);return Z.type=L,Z},Rt.createRef=function(){return{current:null}},Rt.forwardRef=function(L){return{$$typeof:u,render:L}},Rt.isValidElement=X,Rt.lazy=function(L){return{$$typeof:m,_payload:{_status:-1,_result:L},_init:W}},Rt.memo=function(L,Z){return{$$typeof:h,type:L,compare:Z===void 0?null:Z}},Rt.startTransition=function(L){var Z=q.transition;q.transition={};try{L()}finally{q.transition=Z}},Rt.unstable_act=O,Rt.useCallback=function(L,Z){return K.current.useCallback(L,Z)},Rt.useContext=function(L){return K.current.useContext(L)},Rt.useDebugValue=function(){},Rt.useDeferredValue=function(L){return K.current.useDeferredValue(L)},Rt.useEffect=function(L,Z){return K.current.useEffect(L,Z)},Rt.useId=function(){return K.current.useId()},Rt.useImperativeHandle=function(L,Z,ae){return K.current.useImperativeHandle(L,Z,ae)},Rt.useInsertionEffect=function(L,Z){return K.current.useInsertionEffect(L,Z)},Rt.useLayoutEffect=function(L,Z){return K.current.useLayoutEffect(L,Z)},Rt.useMemo=function(L,Z){return K.current.useMemo(L,Z)},Rt.useReducer=function(L,Z,ae){return K.current.useReducer(L,Z,ae)},Rt.useRef=function(L){return K.current.useRef(L)},Rt.useState=function(L){return K.current.useState(L)},Rt.useSyncExternalStore=function(L,Z,ae){return K.current.useSyncExternalStore(L,Z,ae)},Rt.useTransition=function(){return K.current.useTransition()},Rt.version="18.3.1",Rt}var Eg;function Ih(){return Eg||(Eg=1,zd.exports=Hx()),zd.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tg;function Gx(){if(Tg)return Co;Tg=1;var s=Ih(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,a=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,o={key:!0,ref:!0,__self:!0,__source:!0};function c(u,f,h){var m,_={},g=null,x=null;h!==void 0&&(g=""+h),f.key!==void 0&&(g=""+f.key),f.ref!==void 0&&(x=f.ref);for(m in f)i.call(f,m)&&!o.hasOwnProperty(m)&&(_[m]=f[m]);if(u&&u.defaultProps)for(m in f=u.defaultProps,f)_[m]===void 0&&(_[m]=f[m]);return{$$typeof:e,type:u,key:g,ref:x,props:_,_owner:a.current}}return Co.Fragment=t,Co.jsx=c,Co.jsxs=c,Co}var wg;function Wx(){return wg||(wg=1,Bd.exports=Gx()),Bd.exports}var w=Wx(),Ke=Ih();const Xx=f_(Ke);var sc={},Vd={exports:{}},ui={},Hd={exports:{}},Gd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bg;function jx(){return bg||(bg=1,(function(s){function e(q,$){var O=q.length;q.push($);e:for(;0<O;){var L=O-1>>>1,Z=q[L];if(0<a(Z,$))q[L]=$,q[O]=Z,O=L;else break e}}function t(q){return q.length===0?null:q[0]}function i(q){if(q.length===0)return null;var $=q[0],O=q.pop();if(O!==$){q[0]=O;e:for(var L=0,Z=q.length,ae=Z>>>1;L<ae;){var ye=2*(L+1)-1,Le=q[ye],De=ye+1,ie=q[De];if(0>a(Le,O))De<Z&&0>a(ie,Le)?(q[L]=ie,q[De]=O,L=De):(q[L]=Le,q[ye]=O,L=ye);else if(De<Z&&0>a(ie,O))q[L]=ie,q[De]=O,L=De;else break e}}return $}function a(q,$){var O=q.sortIndex-$.sortIndex;return O!==0?O:q.id-$.id}if(typeof performance=="object"&&typeof performance.now=="function"){var o=performance;s.unstable_now=function(){return o.now()}}else{var c=Date,u=c.now();s.unstable_now=function(){return c.now()-u}}var f=[],h=[],m=1,_=null,g=3,x=!1,M=!1,R=!1,y=typeof setTimeout=="function"?setTimeout:null,S=typeof clearTimeout=="function"?clearTimeout:null,I=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function B(q){for(var $=t(h);$!==null;){if($.callback===null)i(h);else if($.startTime<=q)i(h),$.sortIndex=$.expirationTime,e(f,$);else break;$=t(h)}}function P(q){if(R=!1,B(q),!M)if(t(f)!==null)M=!0,W(N);else{var $=t(h);$!==null&&K(P,$.startTime-q)}}function N(q,$){M=!1,R&&(R=!1,S(T),T=-1),x=!0;var O=g;try{for(B($),_=t(f);_!==null&&(!(_.expirationTime>$)||q&&!J());){var L=_.callback;if(typeof L=="function"){_.callback=null,g=_.priorityLevel;var Z=L(_.expirationTime<=$);$=s.unstable_now(),typeof Z=="function"?_.callback=Z:_===t(f)&&i(f),B($)}else i(f);_=t(f)}if(_!==null)var ae=!0;else{var ye=t(h);ye!==null&&K(P,ye.startTime-$),ae=!1}return ae}finally{_=null,g=O,x=!1}}var C=!1,U=null,T=-1,D=5,X=-1;function J(){return!(s.unstable_now()-X<D)}function se(){if(U!==null){var q=s.unstable_now();X=q;var $=!0;try{$=U(!0,q)}finally{$?le():(C=!1,U=null)}}else C=!1}var le;if(typeof I=="function")le=function(){I(se)};else if(typeof MessageChannel<"u"){var Q=new MessageChannel,V=Q.port2;Q.port1.onmessage=se,le=function(){V.postMessage(null)}}else le=function(){y(se,0)};function W(q){U=q,C||(C=!0,le())}function K(q,$){T=y(function(){q(s.unstable_now())},$)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(q){q.callback=null},s.unstable_continueExecution=function(){M||x||(M=!0,W(N))},s.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):D=0<q?Math.floor(1e3/q):5},s.unstable_getCurrentPriorityLevel=function(){return g},s.unstable_getFirstCallbackNode=function(){return t(f)},s.unstable_next=function(q){switch(g){case 1:case 2:case 3:var $=3;break;default:$=g}var O=g;g=$;try{return q()}finally{g=O}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(q,$){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var O=g;g=q;try{return $()}finally{g=O}},s.unstable_scheduleCallback=function(q,$,O){var L=s.unstable_now();switch(typeof O=="object"&&O!==null?(O=O.delay,O=typeof O=="number"&&0<O?L+O:L):O=L,q){case 1:var Z=-1;break;case 2:Z=250;break;case 5:Z=1073741823;break;case 4:Z=1e4;break;default:Z=5e3}return Z=O+Z,q={id:m++,callback:$,priorityLevel:q,startTime:O,expirationTime:Z,sortIndex:-1},O>L?(q.sortIndex=O,e(h,q),t(f)===null&&q===t(h)&&(R?(S(T),T=-1):R=!0,K(P,O-L))):(q.sortIndex=Z,e(f,q),M||x||(M=!0,W(N))),q},s.unstable_shouldYield=J,s.unstable_wrapCallback=function(q){var $=g;return function(){var O=g;g=$;try{return q.apply(this,arguments)}finally{g=O}}}})(Gd)),Gd}var Ag;function qx(){return Ag||(Ag=1,Hd.exports=jx()),Hd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rg;function Yx(){if(Rg)return ui;Rg=1;var s=Ih(),e=qx();function t(n){for(var r="https://reactjs.org/docs/error-decoder.html?invariant="+n,l=1;l<arguments.length;l++)r+="&args[]="+encodeURIComponent(arguments[l]);return"Minified React error #"+n+"; visit "+r+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var i=new Set,a={};function o(n,r){c(n,r),c(n+"Capture",r)}function c(n,r){for(a[n]=r,n=0;n<r.length;n++)i.add(r[n])}var u=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),f=Object.prototype.hasOwnProperty,h=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},_={};function g(n){return f.call(_,n)?!0:f.call(m,n)?!1:h.test(n)?_[n]=!0:(m[n]=!0,!1)}function x(n,r,l,d){if(l!==null&&l.type===0)return!1;switch(typeof r){case"function":case"symbol":return!0;case"boolean":return d?!1:l!==null?!l.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function M(n,r,l,d){if(r===null||typeof r>"u"||x(n,r,l,d))return!0;if(d)return!1;if(l!==null)switch(l.type){case 3:return!r;case 4:return r===!1;case 5:return isNaN(r);case 6:return isNaN(r)||1>r}return!1}function R(n,r,l,d,p,v,A){this.acceptsBooleans=r===2||r===3||r===4,this.attributeName=d,this.attributeNamespace=p,this.mustUseProperty=l,this.propertyName=n,this.type=r,this.sanitizeURL=v,this.removeEmptyString=A}var y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){y[n]=new R(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var r=n[0];y[r]=new R(r,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){y[n]=new R(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){y[n]=new R(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){y[n]=new R(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){y[n]=new R(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){y[n]=new R(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){y[n]=new R(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){y[n]=new R(n,5,!1,n.toLowerCase(),null,!1,!1)});var S=/[\-:]([a-z])/g;function I(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var r=n.replace(S,I);y[r]=new R(r,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var r=n.replace(S,I);y[r]=new R(r,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var r=n.replace(S,I);y[r]=new R(r,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){y[n]=new R(n,1,!1,n.toLowerCase(),null,!1,!1)}),y.xlinkHref=new R("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){y[n]=new R(n,1,!1,n.toLowerCase(),null,!0,!0)});function B(n,r,l,d){var p=y.hasOwnProperty(r)?y[r]:null;(p!==null?p.type!==0:d||!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(M(r,l,p,d)&&(l=null),d||p===null?g(r)&&(l===null?n.removeAttribute(r):n.setAttribute(r,""+l)):p.mustUseProperty?n[p.propertyName]=l===null?p.type===3?!1:"":l:(r=p.attributeName,d=p.attributeNamespace,l===null?n.removeAttribute(r):(p=p.type,l=p===3||p===4&&l===!0?"":""+l,d?n.setAttributeNS(d,r,l):n.setAttribute(r,l))))}var P=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,N=Symbol.for("react.element"),C=Symbol.for("react.portal"),U=Symbol.for("react.fragment"),T=Symbol.for("react.strict_mode"),D=Symbol.for("react.profiler"),X=Symbol.for("react.provider"),J=Symbol.for("react.context"),se=Symbol.for("react.forward_ref"),le=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),V=Symbol.for("react.memo"),W=Symbol.for("react.lazy"),K=Symbol.for("react.offscreen"),q=Symbol.iterator;function $(n){return n===null||typeof n!="object"?null:(n=q&&n[q]||n["@@iterator"],typeof n=="function"?n:null)}var O=Object.assign,L;function Z(n){if(L===void 0)try{throw Error()}catch(l){var r=l.stack.trim().match(/\n( *(at )?)/);L=r&&r[1]||""}return`
`+L+n}var ae=!1;function ye(n,r){if(!n||ae)return"";ae=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(r)if(r=function(){throw Error()},Object.defineProperty(r.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(r,[])}catch(he){var d=he}Reflect.construct(n,[],r)}else{try{r.call()}catch(he){d=he}n.call(r.prototype)}else{try{throw Error()}catch(he){d=he}n()}}catch(he){if(he&&d&&typeof he.stack=="string"){for(var p=he.stack.split(`
`),v=d.stack.split(`
`),A=p.length-1,k=v.length-1;1<=A&&0<=k&&p[A]!==v[k];)k--;for(;1<=A&&0<=k;A--,k--)if(p[A]!==v[k]){if(A!==1||k!==1)do if(A--,k--,0>k||p[A]!==v[k]){var H=`
`+p[A].replace(" at new "," at ");return n.displayName&&H.includes("<anonymous>")&&(H=H.replace("<anonymous>",n.displayName)),H}while(1<=A&&0<=k);break}}}finally{ae=!1,Error.prepareStackTrace=l}return(n=n?n.displayName||n.name:"")?Z(n):""}function Le(n){switch(n.tag){case 5:return Z(n.type);case 16:return Z("Lazy");case 13:return Z("Suspense");case 19:return Z("SuspenseList");case 0:case 2:case 15:return n=ye(n.type,!1),n;case 11:return n=ye(n.type.render,!1),n;case 1:return n=ye(n.type,!0),n;default:return""}}function De(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case U:return"Fragment";case C:return"Portal";case D:return"Profiler";case T:return"StrictMode";case le:return"Suspense";case Q:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case J:return(n.displayName||"Context")+".Consumer";case X:return(n._context.displayName||"Context")+".Provider";case se:var r=n.render;return n=n.displayName,n||(n=r.displayName||r.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case V:return r=n.displayName||null,r!==null?r:De(n.type)||"Memo";case W:r=n._payload,n=n._init;try{return De(n(r))}catch{}}return null}function ie(n){var r=n.type;switch(n.tag){case 24:return"Cache";case 9:return(r.displayName||"Context")+".Consumer";case 10:return(r._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=r.render,n=n.displayName||n.name||"",r.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return r;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return De(r);case 8:return r===T?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof r=="function")return r.displayName||r.name||null;if(typeof r=="string")return r}return null}function ce(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Me(n){var r=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(r==="checkbox"||r==="radio")}function we(n){var r=Me(n)?"checked":"value",l=Object.getOwnPropertyDescriptor(n.constructor.prototype,r),d=""+n[r];if(!n.hasOwnProperty(r)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var p=l.get,v=l.set;return Object.defineProperty(n,r,{configurable:!0,get:function(){return p.call(this)},set:function(A){d=""+A,v.call(this,A)}}),Object.defineProperty(n,r,{enumerable:l.enumerable}),{getValue:function(){return d},setValue:function(A){d=""+A},stopTracking:function(){n._valueTracker=null,delete n[r]}}}}function be(n){n._valueTracker||(n._valueTracker=we(n))}function ot(n){if(!n)return!1;var r=n._valueTracker;if(!r)return!0;var l=r.getValue(),d="";return n&&(d=Me(n)?n.checked?"true":"false":n.value),n=d,n!==l?(r.setValue(n),!0):!1}function Xe(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function ze(n,r){var l=r.checked;return O({},r,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:l??n._wrapperState.initialChecked})}function rt(n,r){var l=r.defaultValue==null?"":r.defaultValue,d=r.checked!=null?r.checked:r.defaultChecked;l=ce(r.value!=null?r.value:l),n._wrapperState={initialChecked:d,initialValue:l,controlled:r.type==="checkbox"||r.type==="radio"?r.checked!=null:r.value!=null}}function Ve(n,r){r=r.checked,r!=null&&B(n,"checked",r,!1)}function nt(n,r){Ve(n,r);var l=ce(r.value),d=r.type;if(l!=null)d==="number"?(l===0&&n.value===""||n.value!=l)&&(n.value=""+l):n.value!==""+l&&(n.value=""+l);else if(d==="submit"||d==="reset"){n.removeAttribute("value");return}r.hasOwnProperty("value")?Vt(n,r.type,l):r.hasOwnProperty("defaultValue")&&Vt(n,r.type,ce(r.defaultValue)),r.checked==null&&r.defaultChecked!=null&&(n.defaultChecked=!!r.defaultChecked)}function St(n,r,l){if(r.hasOwnProperty("value")||r.hasOwnProperty("defaultValue")){var d=r.type;if(!(d!=="submit"&&d!=="reset"||r.value!==void 0&&r.value!==null))return;r=""+n._wrapperState.initialValue,l||r===n.value||(n.value=r),n.defaultValue=r}l=n.name,l!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,l!==""&&(n.name=l)}function Vt(n,r,l){(r!=="number"||Xe(n.ownerDocument)!==n)&&(l==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+l&&(n.defaultValue=""+l))}var Ot=Array.isArray;function ut(n,r,l,d){if(n=n.options,r){r={};for(var p=0;p<l.length;p++)r["$"+l[p]]=!0;for(l=0;l<n.length;l++)p=r.hasOwnProperty("$"+n[l].value),n[l].selected!==p&&(n[l].selected=p),p&&d&&(n[l].defaultSelected=!0)}else{for(l=""+ce(l),r=null,p=0;p<n.length;p++){if(n[p].value===l){n[p].selected=!0,d&&(n[p].defaultSelected=!0);return}r!==null||n[p].disabled||(r=n[p])}r!==null&&(r.selected=!0)}}function yt(n,r){if(r.dangerouslySetInnerHTML!=null)throw Error(t(91));return O({},r,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function j(n,r){var l=r.value;if(l==null){if(l=r.children,r=r.defaultValue,l!=null){if(r!=null)throw Error(t(92));if(Ot(l)){if(1<l.length)throw Error(t(93));l=l[0]}r=l}r==null&&(r=""),l=r}n._wrapperState={initialValue:ce(l)}}function sn(n,r){var l=ce(r.value),d=ce(r.defaultValue);l!=null&&(l=""+l,l!==n.value&&(n.value=l),r.defaultValue==null&&n.defaultValue!==l&&(n.defaultValue=l)),d!=null&&(n.defaultValue=""+d)}function Ft(n){var r=n.textContent;r===n._wrapperState.initialValue&&r!==""&&r!==null&&(n.value=r)}function F(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function E(n,r){return n==null||n==="http://www.w3.org/1999/xhtml"?F(r):n==="http://www.w3.org/2000/svg"&&r==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var te,de=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(r,l,d,p){MSApp.execUnsafeLocalFunction(function(){return n(r,l,d,p)})}:n})(function(n,r){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=r;else{for(te=te||document.createElement("div"),te.innerHTML="<svg>"+r.valueOf().toString()+"</svg>",r=te.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;r.firstChild;)n.appendChild(r.firstChild)}});function pe(n,r){if(r){var l=n.firstChild;if(l&&l===n.lastChild&&l.nodeType===3){l.nodeValue=r;return}}n.textContent=r}var Re={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Oe=["Webkit","ms","Moz","O"];Object.keys(Re).forEach(function(n){Oe.forEach(function(r){r=r+n.charAt(0).toUpperCase()+n.substring(1),Re[r]=Re[n]})});function me(n,r,l){return r==null||typeof r=="boolean"||r===""?"":l||typeof r!="number"||r===0||Re.hasOwnProperty(n)&&Re[n]?(""+r).trim():r+"px"}function ve(n,r){n=n.style;for(var l in r)if(r.hasOwnProperty(l)){var d=l.indexOf("--")===0,p=me(l,r[l],d);l==="float"&&(l="cssFloat"),d?n.setProperty(l,p):n[l]=p}}var ke=O({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Qe(n,r){if(r){if(ke[n]&&(r.children!=null||r.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(r.dangerouslySetInnerHTML!=null){if(r.children!=null)throw Error(t(60));if(typeof r.dangerouslySetInnerHTML!="object"||!("__html"in r.dangerouslySetInnerHTML))throw Error(t(61))}if(r.style!=null&&typeof r.style!="object")throw Error(t(62))}}function Ue(n,r){if(n.indexOf("-")===-1)return typeof r.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ce=null;function Je(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var lt=null,gt=null,G=null;function Fe(n){if(n=po(n)){if(typeof lt!="function")throw Error(t(280));var r=n.stateNode;r&&(r=yl(r),lt(n.stateNode,n.type,r))}}function _e(n){gt?G?G.push(n):G=[n]:gt=n}function Pe(){if(gt){var n=gt,r=G;if(G=gt=null,Fe(n),r)for(n=0;n<r.length;n++)Fe(r[n])}}function He(n,r){return n(r)}function xe(){}var tt=!1;function $e(n,r,l){if(tt)return n(r,l);tt=!0;try{return He(n,r,l)}finally{tt=!1,(gt!==null||G!==null)&&(xe(),Pe())}}function mt(n,r){var l=n.stateNode;if(l===null)return null;var d=yl(l);if(d===null)return null;l=d[r];e:switch(r){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(d=!d.disabled)||(n=n.type,d=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!d;break e;default:n=!1}if(n)return null;if(l&&typeof l!="function")throw Error(t(231,r,typeof l));return l}var Pt=!1;if(u)try{var xn={};Object.defineProperty(xn,"passive",{get:function(){Pt=!0}}),window.addEventListener("test",xn,xn),window.removeEventListener("test",xn,xn)}catch{Pt=!1}function $n(n,r,l,d,p,v,A,k,H){var he=Array.prototype.slice.call(arguments,3);try{r.apply(l,he)}catch(Te){this.onError(Te)}}var sr=!1,ar=null,Ti=!1,zi=null,Ts={onError:function(n){sr=!0,ar=n}};function ws(n,r,l,d,p,v,A,k,H){sr=!1,ar=null,$n.apply(Ts,arguments)}function kt(n,r,l,d,p,v,A,k,H){if(ws.apply(this,arguments),sr){if(sr){var he=ar;sr=!1,ar=null}else throw Error(t(198));Ti||(Ti=!0,zi=he)}}function ft(n){var r=n,l=n;if(n.alternate)for(;r.return;)r=r.return;else{n=r;do r=n,(r.flags&4098)!==0&&(l=r.return),n=r.return;while(n)}return r.tag===3?l:null}function Xt(n){if(n.tag===13){var r=n.memoizedState;if(r===null&&(n=n.alternate,n!==null&&(r=n.memoizedState)),r!==null)return r.dehydrated}return null}function en(n){if(ft(n)!==n)throw Error(t(188))}function wi(n){var r=n.alternate;if(!r){if(r=ft(n),r===null)throw Error(t(188));return r!==n?null:n}for(var l=n,d=r;;){var p=l.return;if(p===null)break;var v=p.alternate;if(v===null){if(d=p.return,d!==null){l=d;continue}break}if(p.child===v.child){for(v=p.child;v;){if(v===l)return en(p),n;if(v===d)return en(p),r;v=v.sibling}throw Error(t(188))}if(l.return!==d.return)l=p,d=v;else{for(var A=!1,k=p.child;k;){if(k===l){A=!0,l=p,d=v;break}if(k===d){A=!0,d=p,l=v;break}k=k.sibling}if(!A){for(k=v.child;k;){if(k===l){A=!0,l=v,d=p;break}if(k===d){A=!0,d=v,l=p;break}k=k.sibling}if(!A)throw Error(t(189))}}if(l.alternate!==d)throw Error(t(190))}if(l.tag!==3)throw Error(t(188));return l.stateNode.current===l?n:r}function fn(n){return n=wi(n),n!==null?ri(n):null}function ri(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var r=ri(n);if(r!==null)return r;n=n.sibling}return null}var Nn=e.unstable_scheduleCallback,Zn=e.unstable_cancelCallback,bi=e.unstable_shouldYield,hi=e.unstable_requestPaint,st=e.unstable_now,an=e.unstable_getCurrentPriorityLevel,yn=e.unstable_ImmediatePriority,Bn=e.unstable_UserBlockingPriority,b=e.unstable_NormalPriority,z=e.unstable_LowPriority,ue=e.unstable_IdlePriority,re=null,ne=null;function Ee(n){if(ne&&typeof ne.onCommitFiberRoot=="function")try{ne.onCommitFiberRoot(re,n,void 0,(n.current.flags&128)===128)}catch{}}var ge=Math.clz32?Math.clz32:Ge,Ie=Math.log,Be=Math.LN2;function Ge(n){return n>>>=0,n===0?32:31-(Ie(n)/Be|0)|0}var dt=64,_t=4194304;function je(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Nt(n,r){var l=n.pendingLanes;if(l===0)return 0;var d=0,p=n.suspendedLanes,v=n.pingedLanes,A=l&268435455;if(A!==0){var k=A&~p;k!==0?d=je(k):(v&=A,v!==0&&(d=je(v)))}else A=l&~p,A!==0?d=je(A):v!==0&&(d=je(v));if(d===0)return 0;if(r!==0&&r!==d&&(r&p)===0&&(p=d&-d,v=r&-r,p>=v||p===16&&(v&4194240)!==0))return r;if((d&4)!==0&&(d|=l&16),r=n.entangledLanes,r!==0)for(n=n.entanglements,r&=d;0<r;)l=31-ge(r),p=1<<l,d|=n[l],r&=~p;return d}function Jt(n,r){switch(n){case 1:case 2:case 4:return r+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Zt(n,r){for(var l=n.suspendedLanes,d=n.pingedLanes,p=n.expirationTimes,v=n.pendingLanes;0<v;){var A=31-ge(v),k=1<<A,H=p[A];H===-1?((k&l)===0||(k&d)!==0)&&(p[A]=Jt(k,r)):H<=r&&(n.expiredLanes|=k),v&=~k}}function Wt(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function En(){var n=dt;return dt<<=1,(dt&4194240)===0&&(dt=64),n}function qe(n){for(var r=[],l=0;31>l;l++)r.push(n);return r}function mn(n,r,l){n.pendingLanes|=r,r!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,r=31-ge(r),n[r]=l}function Bt(n,r){var l=n.pendingLanes&~r;n.pendingLanes=r,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=r,n.mutableReadLanes&=r,n.entangledLanes&=r,r=n.entanglements;var d=n.eventTimes;for(n=n.expirationTimes;0<l;){var p=31-ge(l),v=1<<p;r[p]=0,d[p]=-1,n[p]=-1,l&=~v}}function zn(n,r){var l=n.entangledLanes|=r;for(n=n.entanglements;l;){var d=31-ge(l),p=1<<d;p&r|n[d]&r&&(n[d]|=r),l&=~p}}var Tt=0;function Vi(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Ar,Ht,on,Hi,jt,Ai=!1,Gi=[],Wi=null,Kr=null,$r=null,Za=new Map,Ja=new Map,Zr=[],uv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function sp(n,r){switch(n){case"focusin":case"focusout":Wi=null;break;case"dragenter":case"dragleave":Kr=null;break;case"mouseover":case"mouseout":$r=null;break;case"pointerover":case"pointerout":Za.delete(r.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ja.delete(r.pointerId)}}function Qa(n,r,l,d,p,v){return n===null||n.nativeEvent!==v?(n={blockedOn:r,domEventName:l,eventSystemFlags:d,nativeEvent:v,targetContainers:[p]},r!==null&&(r=po(r),r!==null&&Ht(r)),n):(n.eventSystemFlags|=d,r=n.targetContainers,p!==null&&r.indexOf(p)===-1&&r.push(p),n)}function dv(n,r,l,d,p){switch(r){case"focusin":return Wi=Qa(Wi,n,r,l,d,p),!0;case"dragenter":return Kr=Qa(Kr,n,r,l,d,p),!0;case"mouseover":return $r=Qa($r,n,r,l,d,p),!0;case"pointerover":var v=p.pointerId;return Za.set(v,Qa(Za.get(v)||null,n,r,l,d,p)),!0;case"gotpointercapture":return v=p.pointerId,Ja.set(v,Qa(Ja.get(v)||null,n,r,l,d,p)),!0}return!1}function ap(n){var r=bs(n.target);if(r!==null){var l=ft(r);if(l!==null){if(r=l.tag,r===13){if(r=Xt(l),r!==null){n.blockedOn=r,jt(n.priority,function(){on(l)});return}}else if(r===3&&l.stateNode.current.memoizedState.isDehydrated){n.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}n.blockedOn=null}function al(n){if(n.blockedOn!==null)return!1;for(var r=n.targetContainers;0<r.length;){var l=fu(n.domEventName,n.eventSystemFlags,r[0],n.nativeEvent);if(l===null){l=n.nativeEvent;var d=new l.constructor(l.type,l);Ce=d,l.target.dispatchEvent(d),Ce=null}else return r=po(l),r!==null&&Ht(r),n.blockedOn=l,!1;r.shift()}return!0}function op(n,r,l){al(n)&&l.delete(r)}function fv(){Ai=!1,Wi!==null&&al(Wi)&&(Wi=null),Kr!==null&&al(Kr)&&(Kr=null),$r!==null&&al($r)&&($r=null),Za.forEach(op),Ja.forEach(op)}function eo(n,r){n.blockedOn===r&&(n.blockedOn=null,Ai||(Ai=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,fv)))}function to(n){function r(p){return eo(p,n)}if(0<Gi.length){eo(Gi[0],n);for(var l=1;l<Gi.length;l++){var d=Gi[l];d.blockedOn===n&&(d.blockedOn=null)}}for(Wi!==null&&eo(Wi,n),Kr!==null&&eo(Kr,n),$r!==null&&eo($r,n),Za.forEach(r),Ja.forEach(r),l=0;l<Zr.length;l++)d=Zr[l],d.blockedOn===n&&(d.blockedOn=null);for(;0<Zr.length&&(l=Zr[0],l.blockedOn===null);)ap(l),l.blockedOn===null&&Zr.shift()}var Js=P.ReactCurrentBatchConfig,ol=!0;function hv(n,r,l,d){var p=Tt,v=Js.transition;Js.transition=null;try{Tt=1,du(n,r,l,d)}finally{Tt=p,Js.transition=v}}function pv(n,r,l,d){var p=Tt,v=Js.transition;Js.transition=null;try{Tt=4,du(n,r,l,d)}finally{Tt=p,Js.transition=v}}function du(n,r,l,d){if(ol){var p=fu(n,r,l,d);if(p===null)Cu(n,r,d,ll,l),sp(n,d);else if(dv(p,n,r,l,d))d.stopPropagation();else if(sp(n,d),r&4&&-1<uv.indexOf(n)){for(;p!==null;){var v=po(p);if(v!==null&&Ar(v),v=fu(n,r,l,d),v===null&&Cu(n,r,d,ll,l),v===p)break;p=v}p!==null&&d.stopPropagation()}else Cu(n,r,d,null,l)}}var ll=null;function fu(n,r,l,d){if(ll=null,n=Je(d),n=bs(n),n!==null)if(r=ft(n),r===null)n=null;else if(l=r.tag,l===13){if(n=Xt(r),n!==null)return n;n=null}else if(l===3){if(r.stateNode.current.memoizedState.isDehydrated)return r.tag===3?r.stateNode.containerInfo:null;n=null}else r!==n&&(n=null);return ll=n,null}function lp(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(an()){case yn:return 1;case Bn:return 4;case b:case z:return 16;case ue:return 536870912;default:return 16}default:return 16}}var Jr=null,hu=null,cl=null;function cp(){if(cl)return cl;var n,r=hu,l=r.length,d,p="value"in Jr?Jr.value:Jr.textContent,v=p.length;for(n=0;n<l&&r[n]===p[n];n++);var A=l-n;for(d=1;d<=A&&r[l-d]===p[v-d];d++);return cl=p.slice(n,1<d?1-d:void 0)}function ul(n){var r=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&r===13&&(n=13)):n=r,n===10&&(n=13),32<=n||n===13?n:0}function dl(){return!0}function up(){return!1}function pi(n){function r(l,d,p,v,A){this._reactName=l,this._targetInst=p,this.type=d,this.nativeEvent=v,this.target=A,this.currentTarget=null;for(var k in n)n.hasOwnProperty(k)&&(l=n[k],this[k]=l?l(v):v[k]);return this.isDefaultPrevented=(v.defaultPrevented!=null?v.defaultPrevented:v.returnValue===!1)?dl:up,this.isPropagationStopped=up,this}return O(r.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=dl)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=dl)},persist:function(){},isPersistent:dl}),r}var Qs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},pu=pi(Qs),no=O({},Qs,{view:0,detail:0}),mv=pi(no),mu,gu,io,fl=O({},no,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:vu,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==io&&(io&&n.type==="mousemove"?(mu=n.screenX-io.screenX,gu=n.screenY-io.screenY):gu=mu=0,io=n),mu)},movementY:function(n){return"movementY"in n?n.movementY:gu}}),dp=pi(fl),gv=O({},fl,{dataTransfer:0}),_v=pi(gv),vv=O({},no,{relatedTarget:0}),_u=pi(vv),xv=O({},Qs,{animationName:0,elapsedTime:0,pseudoElement:0}),yv=pi(xv),Sv=O({},Qs,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Mv=pi(Sv),Ev=O({},Qs,{data:0}),fp=pi(Ev),Tv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},wv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},bv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Av(n){var r=this.nativeEvent;return r.getModifierState?r.getModifierState(n):(n=bv[n])?!!r[n]:!1}function vu(){return Av}var Rv=O({},no,{key:function(n){if(n.key){var r=Tv[n.key]||n.key;if(r!=="Unidentified")return r}return n.type==="keypress"?(n=ul(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?wv[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:vu,charCode:function(n){return n.type==="keypress"?ul(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?ul(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Cv=pi(Rv),Pv=O({},fl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),hp=pi(Pv),Nv=O({},no,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:vu}),Lv=pi(Nv),Iv=O({},Qs,{propertyName:0,elapsedTime:0,pseudoElement:0}),Dv=pi(Iv),Uv=O({},fl,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Fv=pi(Uv),Ov=[9,13,27,32],xu=u&&"CompositionEvent"in window,ro=null;u&&"documentMode"in document&&(ro=document.documentMode);var kv=u&&"TextEvent"in window&&!ro,pp=u&&(!xu||ro&&8<ro&&11>=ro),mp=" ",gp=!1;function _p(n,r){switch(n){case"keyup":return Ov.indexOf(r.keyCode)!==-1;case"keydown":return r.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function vp(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ea=!1;function Bv(n,r){switch(n){case"compositionend":return vp(r);case"keypress":return r.which!==32?null:(gp=!0,mp);case"textInput":return n=r.data,n===mp&&gp?null:n;default:return null}}function zv(n,r){if(ea)return n==="compositionend"||!xu&&_p(n,r)?(n=cp(),cl=hu=Jr=null,ea=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(r.ctrlKey||r.altKey||r.metaKey)||r.ctrlKey&&r.altKey){if(r.char&&1<r.char.length)return r.char;if(r.which)return String.fromCharCode(r.which)}return null;case"compositionend":return pp&&r.locale!=="ko"?null:r.data;default:return null}}var Vv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function xp(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r==="input"?!!Vv[n.type]:r==="textarea"}function yp(n,r,l,d){_e(d),r=_l(r,"onChange"),0<r.length&&(l=new pu("onChange","change",null,l,d),n.push({event:l,listeners:r}))}var so=null,ao=null;function Hv(n){kp(n,0)}function hl(n){var r=sa(n);if(ot(r))return n}function Gv(n,r){if(n==="change")return r}var Sp=!1;if(u){var yu;if(u){var Su="oninput"in document;if(!Su){var Mp=document.createElement("div");Mp.setAttribute("oninput","return;"),Su=typeof Mp.oninput=="function"}yu=Su}else yu=!1;Sp=yu&&(!document.documentMode||9<document.documentMode)}function Ep(){so&&(so.detachEvent("onpropertychange",Tp),ao=so=null)}function Tp(n){if(n.propertyName==="value"&&hl(ao)){var r=[];yp(r,ao,n,Je(n)),$e(Hv,r)}}function Wv(n,r,l){n==="focusin"?(Ep(),so=r,ao=l,so.attachEvent("onpropertychange",Tp)):n==="focusout"&&Ep()}function Xv(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return hl(ao)}function jv(n,r){if(n==="click")return hl(r)}function qv(n,r){if(n==="input"||n==="change")return hl(r)}function Yv(n,r){return n===r&&(n!==0||1/n===1/r)||n!==n&&r!==r}var Xi=typeof Object.is=="function"?Object.is:Yv;function oo(n,r){if(Xi(n,r))return!0;if(typeof n!="object"||n===null||typeof r!="object"||r===null)return!1;var l=Object.keys(n),d=Object.keys(r);if(l.length!==d.length)return!1;for(d=0;d<l.length;d++){var p=l[d];if(!f.call(r,p)||!Xi(n[p],r[p]))return!1}return!0}function wp(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function bp(n,r){var l=wp(n);n=0;for(var d;l;){if(l.nodeType===3){if(d=n+l.textContent.length,n<=r&&d>=r)return{node:l,offset:r-n};n=d}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=wp(l)}}function Ap(n,r){return n&&r?n===r?!0:n&&n.nodeType===3?!1:r&&r.nodeType===3?Ap(n,r.parentNode):"contains"in n?n.contains(r):n.compareDocumentPosition?!!(n.compareDocumentPosition(r)&16):!1:!1}function Rp(){for(var n=window,r=Xe();r instanceof n.HTMLIFrameElement;){try{var l=typeof r.contentWindow.location.href=="string"}catch{l=!1}if(l)n=r.contentWindow;else break;r=Xe(n.document)}return r}function Mu(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r&&(r==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||r==="textarea"||n.contentEditable==="true")}function Kv(n){var r=Rp(),l=n.focusedElem,d=n.selectionRange;if(r!==l&&l&&l.ownerDocument&&Ap(l.ownerDocument.documentElement,l)){if(d!==null&&Mu(l)){if(r=d.start,n=d.end,n===void 0&&(n=r),"selectionStart"in l)l.selectionStart=r,l.selectionEnd=Math.min(n,l.value.length);else if(n=(r=l.ownerDocument||document)&&r.defaultView||window,n.getSelection){n=n.getSelection();var p=l.textContent.length,v=Math.min(d.start,p);d=d.end===void 0?v:Math.min(d.end,p),!n.extend&&v>d&&(p=d,d=v,v=p),p=bp(l,v);var A=bp(l,d);p&&A&&(n.rangeCount!==1||n.anchorNode!==p.node||n.anchorOffset!==p.offset||n.focusNode!==A.node||n.focusOffset!==A.offset)&&(r=r.createRange(),r.setStart(p.node,p.offset),n.removeAllRanges(),v>d?(n.addRange(r),n.extend(A.node,A.offset)):(r.setEnd(A.node,A.offset),n.addRange(r)))}}for(r=[],n=l;n=n.parentNode;)n.nodeType===1&&r.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<r.length;l++)n=r[l],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var $v=u&&"documentMode"in document&&11>=document.documentMode,ta=null,Eu=null,lo=null,Tu=!1;function Cp(n,r,l){var d=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;Tu||ta==null||ta!==Xe(d)||(d=ta,"selectionStart"in d&&Mu(d)?d={start:d.selectionStart,end:d.selectionEnd}:(d=(d.ownerDocument&&d.ownerDocument.defaultView||window).getSelection(),d={anchorNode:d.anchorNode,anchorOffset:d.anchorOffset,focusNode:d.focusNode,focusOffset:d.focusOffset}),lo&&oo(lo,d)||(lo=d,d=_l(Eu,"onSelect"),0<d.length&&(r=new pu("onSelect","select",null,r,l),n.push({event:r,listeners:d}),r.target=ta)))}function pl(n,r){var l={};return l[n.toLowerCase()]=r.toLowerCase(),l["Webkit"+n]="webkit"+r,l["Moz"+n]="moz"+r,l}var na={animationend:pl("Animation","AnimationEnd"),animationiteration:pl("Animation","AnimationIteration"),animationstart:pl("Animation","AnimationStart"),transitionend:pl("Transition","TransitionEnd")},wu={},Pp={};u&&(Pp=document.createElement("div").style,"AnimationEvent"in window||(delete na.animationend.animation,delete na.animationiteration.animation,delete na.animationstart.animation),"TransitionEvent"in window||delete na.transitionend.transition);function ml(n){if(wu[n])return wu[n];if(!na[n])return n;var r=na[n],l;for(l in r)if(r.hasOwnProperty(l)&&l in Pp)return wu[n]=r[l];return n}var Np=ml("animationend"),Lp=ml("animationiteration"),Ip=ml("animationstart"),Dp=ml("transitionend"),Up=new Map,Fp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Qr(n,r){Up.set(n,r),o(r,[n])}for(var bu=0;bu<Fp.length;bu++){var Au=Fp[bu],Zv=Au.toLowerCase(),Jv=Au[0].toUpperCase()+Au.slice(1);Qr(Zv,"on"+Jv)}Qr(Np,"onAnimationEnd"),Qr(Lp,"onAnimationIteration"),Qr(Ip,"onAnimationStart"),Qr("dblclick","onDoubleClick"),Qr("focusin","onFocus"),Qr("focusout","onBlur"),Qr(Dp,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),o("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),o("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),o("onBeforeInput",["compositionend","keypress","textInput","paste"]),o("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),o("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),o("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var co="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Qv=new Set("cancel close invalid load scroll toggle".split(" ").concat(co));function Op(n,r,l){var d=n.type||"unknown-event";n.currentTarget=l,kt(d,r,void 0,n),n.currentTarget=null}function kp(n,r){r=(r&4)!==0;for(var l=0;l<n.length;l++){var d=n[l],p=d.event;d=d.listeners;e:{var v=void 0;if(r)for(var A=d.length-1;0<=A;A--){var k=d[A],H=k.instance,he=k.currentTarget;if(k=k.listener,H!==v&&p.isPropagationStopped())break e;Op(p,k,he),v=H}else for(A=0;A<d.length;A++){if(k=d[A],H=k.instance,he=k.currentTarget,k=k.listener,H!==v&&p.isPropagationStopped())break e;Op(p,k,he),v=H}}}if(Ti)throw n=zi,Ti=!1,zi=null,n}function tn(n,r){var l=r[Uu];l===void 0&&(l=r[Uu]=new Set);var d=n+"__bubble";l.has(d)||(Bp(r,n,2,!1),l.add(d))}function Ru(n,r,l){var d=0;r&&(d|=4),Bp(l,n,d,r)}var gl="_reactListening"+Math.random().toString(36).slice(2);function uo(n){if(!n[gl]){n[gl]=!0,i.forEach(function(l){l!=="selectionchange"&&(Qv.has(l)||Ru(l,!1,n),Ru(l,!0,n))});var r=n.nodeType===9?n:n.ownerDocument;r===null||r[gl]||(r[gl]=!0,Ru("selectionchange",!1,r))}}function Bp(n,r,l,d){switch(lp(r)){case 1:var p=hv;break;case 4:p=pv;break;default:p=du}l=p.bind(null,r,l,n),p=void 0,!Pt||r!=="touchstart"&&r!=="touchmove"&&r!=="wheel"||(p=!0),d?p!==void 0?n.addEventListener(r,l,{capture:!0,passive:p}):n.addEventListener(r,l,!0):p!==void 0?n.addEventListener(r,l,{passive:p}):n.addEventListener(r,l,!1)}function Cu(n,r,l,d,p){var v=d;if((r&1)===0&&(r&2)===0&&d!==null)e:for(;;){if(d===null)return;var A=d.tag;if(A===3||A===4){var k=d.stateNode.containerInfo;if(k===p||k.nodeType===8&&k.parentNode===p)break;if(A===4)for(A=d.return;A!==null;){var H=A.tag;if((H===3||H===4)&&(H=A.stateNode.containerInfo,H===p||H.nodeType===8&&H.parentNode===p))return;A=A.return}for(;k!==null;){if(A=bs(k),A===null)return;if(H=A.tag,H===5||H===6){d=v=A;continue e}k=k.parentNode}}d=d.return}$e(function(){var he=v,Te=Je(l),Ae=[];e:{var Se=Up.get(n);if(Se!==void 0){var Ye=pu,et=n;switch(n){case"keypress":if(ul(l)===0)break e;case"keydown":case"keyup":Ye=Cv;break;case"focusin":et="focus",Ye=_u;break;case"focusout":et="blur",Ye=_u;break;case"beforeblur":case"afterblur":Ye=_u;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ye=dp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ye=_v;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ye=Lv;break;case Np:case Lp:case Ip:Ye=yv;break;case Dp:Ye=Dv;break;case"scroll":Ye=mv;break;case"wheel":Ye=Fv;break;case"copy":case"cut":case"paste":Ye=Mv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ye=hp}var it=(r&4)!==0,gn=!it&&n==="scroll",oe=it?Se!==null?Se+"Capture":null:Se;it=[];for(var Y=he,fe;Y!==null;){fe=Y;var Ne=fe.stateNode;if(fe.tag===5&&Ne!==null&&(fe=Ne,oe!==null&&(Ne=mt(Y,oe),Ne!=null&&it.push(fo(Y,Ne,fe)))),gn)break;Y=Y.return}0<it.length&&(Se=new Ye(Se,et,null,l,Te),Ae.push({event:Se,listeners:it}))}}if((r&7)===0){e:{if(Se=n==="mouseover"||n==="pointerover",Ye=n==="mouseout"||n==="pointerout",Se&&l!==Ce&&(et=l.relatedTarget||l.fromElement)&&(bs(et)||et[Rr]))break e;if((Ye||Se)&&(Se=Te.window===Te?Te:(Se=Te.ownerDocument)?Se.defaultView||Se.parentWindow:window,Ye?(et=l.relatedTarget||l.toElement,Ye=he,et=et?bs(et):null,et!==null&&(gn=ft(et),et!==gn||et.tag!==5&&et.tag!==6)&&(et=null)):(Ye=null,et=he),Ye!==et)){if(it=dp,Ne="onMouseLeave",oe="onMouseEnter",Y="mouse",(n==="pointerout"||n==="pointerover")&&(it=hp,Ne="onPointerLeave",oe="onPointerEnter",Y="pointer"),gn=Ye==null?Se:sa(Ye),fe=et==null?Se:sa(et),Se=new it(Ne,Y+"leave",Ye,l,Te),Se.target=gn,Se.relatedTarget=fe,Ne=null,bs(Te)===he&&(it=new it(oe,Y+"enter",et,l,Te),it.target=fe,it.relatedTarget=gn,Ne=it),gn=Ne,Ye&&et)t:{for(it=Ye,oe=et,Y=0,fe=it;fe;fe=ia(fe))Y++;for(fe=0,Ne=oe;Ne;Ne=ia(Ne))fe++;for(;0<Y-fe;)it=ia(it),Y--;for(;0<fe-Y;)oe=ia(oe),fe--;for(;Y--;){if(it===oe||oe!==null&&it===oe.alternate)break t;it=ia(it),oe=ia(oe)}it=null}else it=null;Ye!==null&&zp(Ae,Se,Ye,it,!1),et!==null&&gn!==null&&zp(Ae,gn,et,it,!0)}}e:{if(Se=he?sa(he):window,Ye=Se.nodeName&&Se.nodeName.toLowerCase(),Ye==="select"||Ye==="input"&&Se.type==="file")var at=Gv;else if(xp(Se))if(Sp)at=qv;else{at=Xv;var ht=Wv}else(Ye=Se.nodeName)&&Ye.toLowerCase()==="input"&&(Se.type==="checkbox"||Se.type==="radio")&&(at=jv);if(at&&(at=at(n,he))){yp(Ae,at,l,Te);break e}ht&&ht(n,Se,he),n==="focusout"&&(ht=Se._wrapperState)&&ht.controlled&&Se.type==="number"&&Vt(Se,"number",Se.value)}switch(ht=he?sa(he):window,n){case"focusin":(xp(ht)||ht.contentEditable==="true")&&(ta=ht,Eu=he,lo=null);break;case"focusout":lo=Eu=ta=null;break;case"mousedown":Tu=!0;break;case"contextmenu":case"mouseup":case"dragend":Tu=!1,Cp(Ae,l,Te);break;case"selectionchange":if($v)break;case"keydown":case"keyup":Cp(Ae,l,Te)}var pt;if(xu)e:{switch(n){case"compositionstart":var vt="onCompositionStart";break e;case"compositionend":vt="onCompositionEnd";break e;case"compositionupdate":vt="onCompositionUpdate";break e}vt=void 0}else ea?_p(n,l)&&(vt="onCompositionEnd"):n==="keydown"&&l.keyCode===229&&(vt="onCompositionStart");vt&&(pp&&l.locale!=="ko"&&(ea||vt!=="onCompositionStart"?vt==="onCompositionEnd"&&ea&&(pt=cp()):(Jr=Te,hu="value"in Jr?Jr.value:Jr.textContent,ea=!0)),ht=_l(he,vt),0<ht.length&&(vt=new fp(vt,n,null,l,Te),Ae.push({event:vt,listeners:ht}),pt?vt.data=pt:(pt=vp(l),pt!==null&&(vt.data=pt)))),(pt=kv?Bv(n,l):zv(n,l))&&(he=_l(he,"onBeforeInput"),0<he.length&&(Te=new fp("onBeforeInput","beforeinput",null,l,Te),Ae.push({event:Te,listeners:he}),Te.data=pt))}kp(Ae,r)})}function fo(n,r,l){return{instance:n,listener:r,currentTarget:l}}function _l(n,r){for(var l=r+"Capture",d=[];n!==null;){var p=n,v=p.stateNode;p.tag===5&&v!==null&&(p=v,v=mt(n,l),v!=null&&d.unshift(fo(n,v,p)),v=mt(n,r),v!=null&&d.push(fo(n,v,p))),n=n.return}return d}function ia(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function zp(n,r,l,d,p){for(var v=r._reactName,A=[];l!==null&&l!==d;){var k=l,H=k.alternate,he=k.stateNode;if(H!==null&&H===d)break;k.tag===5&&he!==null&&(k=he,p?(H=mt(l,v),H!=null&&A.unshift(fo(l,H,k))):p||(H=mt(l,v),H!=null&&A.push(fo(l,H,k)))),l=l.return}A.length!==0&&n.push({event:r,listeners:A})}var ex=/\r\n?/g,tx=/\u0000|\uFFFD/g;function Vp(n){return(typeof n=="string"?n:""+n).replace(ex,`
`).replace(tx,"")}function vl(n,r,l){if(r=Vp(r),Vp(n)!==r&&l)throw Error(t(425))}function xl(){}var Pu=null,Nu=null;function Lu(n,r){return n==="textarea"||n==="noscript"||typeof r.children=="string"||typeof r.children=="number"||typeof r.dangerouslySetInnerHTML=="object"&&r.dangerouslySetInnerHTML!==null&&r.dangerouslySetInnerHTML.__html!=null}var Iu=typeof setTimeout=="function"?setTimeout:void 0,nx=typeof clearTimeout=="function"?clearTimeout:void 0,Hp=typeof Promise=="function"?Promise:void 0,ix=typeof queueMicrotask=="function"?queueMicrotask:typeof Hp<"u"?function(n){return Hp.resolve(null).then(n).catch(rx)}:Iu;function rx(n){setTimeout(function(){throw n})}function Du(n,r){var l=r,d=0;do{var p=l.nextSibling;if(n.removeChild(l),p&&p.nodeType===8)if(l=p.data,l==="/$"){if(d===0){n.removeChild(p),to(r);return}d--}else l!=="$"&&l!=="$?"&&l!=="$!"||d++;l=p}while(l);to(r)}function es(n){for(;n!=null;n=n.nextSibling){var r=n.nodeType;if(r===1||r===3)break;if(r===8){if(r=n.data,r==="$"||r==="$!"||r==="$?")break;if(r==="/$")return null}}return n}function Gp(n){n=n.previousSibling;for(var r=0;n;){if(n.nodeType===8){var l=n.data;if(l==="$"||l==="$!"||l==="$?"){if(r===0)return n;r--}else l==="/$"&&r++}n=n.previousSibling}return null}var ra=Math.random().toString(36).slice(2),or="__reactFiber$"+ra,ho="__reactProps$"+ra,Rr="__reactContainer$"+ra,Uu="__reactEvents$"+ra,sx="__reactListeners$"+ra,ax="__reactHandles$"+ra;function bs(n){var r=n[or];if(r)return r;for(var l=n.parentNode;l;){if(r=l[Rr]||l[or]){if(l=r.alternate,r.child!==null||l!==null&&l.child!==null)for(n=Gp(n);n!==null;){if(l=n[or])return l;n=Gp(n)}return r}n=l,l=n.parentNode}return null}function po(n){return n=n[or]||n[Rr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function sa(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function yl(n){return n[ho]||null}var Fu=[],aa=-1;function ts(n){return{current:n}}function nn(n){0>aa||(n.current=Fu[aa],Fu[aa]=null,aa--)}function Qt(n,r){aa++,Fu[aa]=n.current,n.current=r}var ns={},Vn=ts(ns),si=ts(!1),As=ns;function oa(n,r){var l=n.type.contextTypes;if(!l)return ns;var d=n.stateNode;if(d&&d.__reactInternalMemoizedUnmaskedChildContext===r)return d.__reactInternalMemoizedMaskedChildContext;var p={},v;for(v in l)p[v]=r[v];return d&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=p),p}function ai(n){return n=n.childContextTypes,n!=null}function Sl(){nn(si),nn(Vn)}function Wp(n,r,l){if(Vn.current!==ns)throw Error(t(168));Qt(Vn,r),Qt(si,l)}function Xp(n,r,l){var d=n.stateNode;if(r=r.childContextTypes,typeof d.getChildContext!="function")return l;d=d.getChildContext();for(var p in d)if(!(p in r))throw Error(t(108,ie(n)||"Unknown",p));return O({},l,d)}function Ml(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||ns,As=Vn.current,Qt(Vn,n),Qt(si,si.current),!0}function jp(n,r,l){var d=n.stateNode;if(!d)throw Error(t(169));l?(n=Xp(n,r,As),d.__reactInternalMemoizedMergedChildContext=n,nn(si),nn(Vn),Qt(Vn,n)):nn(si),Qt(si,l)}var Cr=null,El=!1,Ou=!1;function qp(n){Cr===null?Cr=[n]:Cr.push(n)}function ox(n){El=!0,qp(n)}function is(){if(!Ou&&Cr!==null){Ou=!0;var n=0,r=Tt;try{var l=Cr;for(Tt=1;n<l.length;n++){var d=l[n];do d=d(!0);while(d!==null)}Cr=null,El=!1}catch(p){throw Cr!==null&&(Cr=Cr.slice(n+1)),Nn(yn,is),p}finally{Tt=r,Ou=!1}}return null}var la=[],ca=0,Tl=null,wl=0,Ri=[],Ci=0,Rs=null,Pr=1,Nr="";function Cs(n,r){la[ca++]=wl,la[ca++]=Tl,Tl=n,wl=r}function Yp(n,r,l){Ri[Ci++]=Pr,Ri[Ci++]=Nr,Ri[Ci++]=Rs,Rs=n;var d=Pr;n=Nr;var p=32-ge(d)-1;d&=~(1<<p),l+=1;var v=32-ge(r)+p;if(30<v){var A=p-p%5;v=(d&(1<<A)-1).toString(32),d>>=A,p-=A,Pr=1<<32-ge(r)+p|l<<p|d,Nr=v+n}else Pr=1<<v|l<<p|d,Nr=n}function ku(n){n.return!==null&&(Cs(n,1),Yp(n,1,0))}function Bu(n){for(;n===Tl;)Tl=la[--ca],la[ca]=null,wl=la[--ca],la[ca]=null;for(;n===Rs;)Rs=Ri[--Ci],Ri[Ci]=null,Nr=Ri[--Ci],Ri[Ci]=null,Pr=Ri[--Ci],Ri[Ci]=null}var mi=null,gi=null,ln=!1,ji=null;function Kp(n,r){var l=Ii(5,null,null,0);l.elementType="DELETED",l.stateNode=r,l.return=n,r=n.deletions,r===null?(n.deletions=[l],n.flags|=16):r.push(l)}function $p(n,r){switch(n.tag){case 5:var l=n.type;return r=r.nodeType!==1||l.toLowerCase()!==r.nodeName.toLowerCase()?null:r,r!==null?(n.stateNode=r,mi=n,gi=es(r.firstChild),!0):!1;case 6:return r=n.pendingProps===""||r.nodeType!==3?null:r,r!==null?(n.stateNode=r,mi=n,gi=null,!0):!1;case 13:return r=r.nodeType!==8?null:r,r!==null?(l=Rs!==null?{id:Pr,overflow:Nr}:null,n.memoizedState={dehydrated:r,treeContext:l,retryLane:1073741824},l=Ii(18,null,null,0),l.stateNode=r,l.return=n,n.child=l,mi=n,gi=null,!0):!1;default:return!1}}function zu(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Vu(n){if(ln){var r=gi;if(r){var l=r;if(!$p(n,r)){if(zu(n))throw Error(t(418));r=es(l.nextSibling);var d=mi;r&&$p(n,r)?Kp(d,l):(n.flags=n.flags&-4097|2,ln=!1,mi=n)}}else{if(zu(n))throw Error(t(418));n.flags=n.flags&-4097|2,ln=!1,mi=n}}}function Zp(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;mi=n}function bl(n){if(n!==mi)return!1;if(!ln)return Zp(n),ln=!0,!1;var r;if((r=n.tag!==3)&&!(r=n.tag!==5)&&(r=n.type,r=r!=="head"&&r!=="body"&&!Lu(n.type,n.memoizedProps)),r&&(r=gi)){if(zu(n))throw Jp(),Error(t(418));for(;r;)Kp(n,r),r=es(r.nextSibling)}if(Zp(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,r=0;n;){if(n.nodeType===8){var l=n.data;if(l==="/$"){if(r===0){gi=es(n.nextSibling);break e}r--}else l!=="$"&&l!=="$!"&&l!=="$?"||r++}n=n.nextSibling}gi=null}}else gi=mi?es(n.stateNode.nextSibling):null;return!0}function Jp(){for(var n=gi;n;)n=es(n.nextSibling)}function ua(){gi=mi=null,ln=!1}function Hu(n){ji===null?ji=[n]:ji.push(n)}var lx=P.ReactCurrentBatchConfig;function mo(n,r,l){if(n=l.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(l._owner){if(l=l._owner,l){if(l.tag!==1)throw Error(t(309));var d=l.stateNode}if(!d)throw Error(t(147,n));var p=d,v=""+n;return r!==null&&r.ref!==null&&typeof r.ref=="function"&&r.ref._stringRef===v?r.ref:(r=function(A){var k=p.refs;A===null?delete k[v]:k[v]=A},r._stringRef=v,r)}if(typeof n!="string")throw Error(t(284));if(!l._owner)throw Error(t(290,n))}return n}function Al(n,r){throw n=Object.prototype.toString.call(r),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":n))}function Qp(n){var r=n._init;return r(n._payload)}function em(n){function r(oe,Y){if(n){var fe=oe.deletions;fe===null?(oe.deletions=[Y],oe.flags|=16):fe.push(Y)}}function l(oe,Y){if(!n)return null;for(;Y!==null;)r(oe,Y),Y=Y.sibling;return null}function d(oe,Y){for(oe=new Map;Y!==null;)Y.key!==null?oe.set(Y.key,Y):oe.set(Y.index,Y),Y=Y.sibling;return oe}function p(oe,Y){return oe=ds(oe,Y),oe.index=0,oe.sibling=null,oe}function v(oe,Y,fe){return oe.index=fe,n?(fe=oe.alternate,fe!==null?(fe=fe.index,fe<Y?(oe.flags|=2,Y):fe):(oe.flags|=2,Y)):(oe.flags|=1048576,Y)}function A(oe){return n&&oe.alternate===null&&(oe.flags|=2),oe}function k(oe,Y,fe,Ne){return Y===null||Y.tag!==6?(Y=Id(fe,oe.mode,Ne),Y.return=oe,Y):(Y=p(Y,fe),Y.return=oe,Y)}function H(oe,Y,fe,Ne){var at=fe.type;return at===U?Te(oe,Y,fe.props.children,Ne,fe.key):Y!==null&&(Y.elementType===at||typeof at=="object"&&at!==null&&at.$$typeof===W&&Qp(at)===Y.type)?(Ne=p(Y,fe.props),Ne.ref=mo(oe,Y,fe),Ne.return=oe,Ne):(Ne=Zl(fe.type,fe.key,fe.props,null,oe.mode,Ne),Ne.ref=mo(oe,Y,fe),Ne.return=oe,Ne)}function he(oe,Y,fe,Ne){return Y===null||Y.tag!==4||Y.stateNode.containerInfo!==fe.containerInfo||Y.stateNode.implementation!==fe.implementation?(Y=Dd(fe,oe.mode,Ne),Y.return=oe,Y):(Y=p(Y,fe.children||[]),Y.return=oe,Y)}function Te(oe,Y,fe,Ne,at){return Y===null||Y.tag!==7?(Y=Os(fe,oe.mode,Ne,at),Y.return=oe,Y):(Y=p(Y,fe),Y.return=oe,Y)}function Ae(oe,Y,fe){if(typeof Y=="string"&&Y!==""||typeof Y=="number")return Y=Id(""+Y,oe.mode,fe),Y.return=oe,Y;if(typeof Y=="object"&&Y!==null){switch(Y.$$typeof){case N:return fe=Zl(Y.type,Y.key,Y.props,null,oe.mode,fe),fe.ref=mo(oe,null,Y),fe.return=oe,fe;case C:return Y=Dd(Y,oe.mode,fe),Y.return=oe,Y;case W:var Ne=Y._init;return Ae(oe,Ne(Y._payload),fe)}if(Ot(Y)||$(Y))return Y=Os(Y,oe.mode,fe,null),Y.return=oe,Y;Al(oe,Y)}return null}function Se(oe,Y,fe,Ne){var at=Y!==null?Y.key:null;if(typeof fe=="string"&&fe!==""||typeof fe=="number")return at!==null?null:k(oe,Y,""+fe,Ne);if(typeof fe=="object"&&fe!==null){switch(fe.$$typeof){case N:return fe.key===at?H(oe,Y,fe,Ne):null;case C:return fe.key===at?he(oe,Y,fe,Ne):null;case W:return at=fe._init,Se(oe,Y,at(fe._payload),Ne)}if(Ot(fe)||$(fe))return at!==null?null:Te(oe,Y,fe,Ne,null);Al(oe,fe)}return null}function Ye(oe,Y,fe,Ne,at){if(typeof Ne=="string"&&Ne!==""||typeof Ne=="number")return oe=oe.get(fe)||null,k(Y,oe,""+Ne,at);if(typeof Ne=="object"&&Ne!==null){switch(Ne.$$typeof){case N:return oe=oe.get(Ne.key===null?fe:Ne.key)||null,H(Y,oe,Ne,at);case C:return oe=oe.get(Ne.key===null?fe:Ne.key)||null,he(Y,oe,Ne,at);case W:var ht=Ne._init;return Ye(oe,Y,fe,ht(Ne._payload),at)}if(Ot(Ne)||$(Ne))return oe=oe.get(fe)||null,Te(Y,oe,Ne,at,null);Al(Y,Ne)}return null}function et(oe,Y,fe,Ne){for(var at=null,ht=null,pt=Y,vt=Y=0,Dn=null;pt!==null&&vt<fe.length;vt++){pt.index>vt?(Dn=pt,pt=null):Dn=pt.sibling;var Gt=Se(oe,pt,fe[vt],Ne);if(Gt===null){pt===null&&(pt=Dn);break}n&&pt&&Gt.alternate===null&&r(oe,pt),Y=v(Gt,Y,vt),ht===null?at=Gt:ht.sibling=Gt,ht=Gt,pt=Dn}if(vt===fe.length)return l(oe,pt),ln&&Cs(oe,vt),at;if(pt===null){for(;vt<fe.length;vt++)pt=Ae(oe,fe[vt],Ne),pt!==null&&(Y=v(pt,Y,vt),ht===null?at=pt:ht.sibling=pt,ht=pt);return ln&&Cs(oe,vt),at}for(pt=d(oe,pt);vt<fe.length;vt++)Dn=Ye(pt,oe,vt,fe[vt],Ne),Dn!==null&&(n&&Dn.alternate!==null&&pt.delete(Dn.key===null?vt:Dn.key),Y=v(Dn,Y,vt),ht===null?at=Dn:ht.sibling=Dn,ht=Dn);return n&&pt.forEach(function(fs){return r(oe,fs)}),ln&&Cs(oe,vt),at}function it(oe,Y,fe,Ne){var at=$(fe);if(typeof at!="function")throw Error(t(150));if(fe=at.call(fe),fe==null)throw Error(t(151));for(var ht=at=null,pt=Y,vt=Y=0,Dn=null,Gt=fe.next();pt!==null&&!Gt.done;vt++,Gt=fe.next()){pt.index>vt?(Dn=pt,pt=null):Dn=pt.sibling;var fs=Se(oe,pt,Gt.value,Ne);if(fs===null){pt===null&&(pt=Dn);break}n&&pt&&fs.alternate===null&&r(oe,pt),Y=v(fs,Y,vt),ht===null?at=fs:ht.sibling=fs,ht=fs,pt=Dn}if(Gt.done)return l(oe,pt),ln&&Cs(oe,vt),at;if(pt===null){for(;!Gt.done;vt++,Gt=fe.next())Gt=Ae(oe,Gt.value,Ne),Gt!==null&&(Y=v(Gt,Y,vt),ht===null?at=Gt:ht.sibling=Gt,ht=Gt);return ln&&Cs(oe,vt),at}for(pt=d(oe,pt);!Gt.done;vt++,Gt=fe.next())Gt=Ye(pt,oe,vt,Gt.value,Ne),Gt!==null&&(n&&Gt.alternate!==null&&pt.delete(Gt.key===null?vt:Gt.key),Y=v(Gt,Y,vt),ht===null?at=Gt:ht.sibling=Gt,ht=Gt);return n&&pt.forEach(function(Vx){return r(oe,Vx)}),ln&&Cs(oe,vt),at}function gn(oe,Y,fe,Ne){if(typeof fe=="object"&&fe!==null&&fe.type===U&&fe.key===null&&(fe=fe.props.children),typeof fe=="object"&&fe!==null){switch(fe.$$typeof){case N:e:{for(var at=fe.key,ht=Y;ht!==null;){if(ht.key===at){if(at=fe.type,at===U){if(ht.tag===7){l(oe,ht.sibling),Y=p(ht,fe.props.children),Y.return=oe,oe=Y;break e}}else if(ht.elementType===at||typeof at=="object"&&at!==null&&at.$$typeof===W&&Qp(at)===ht.type){l(oe,ht.sibling),Y=p(ht,fe.props),Y.ref=mo(oe,ht,fe),Y.return=oe,oe=Y;break e}l(oe,ht);break}else r(oe,ht);ht=ht.sibling}fe.type===U?(Y=Os(fe.props.children,oe.mode,Ne,fe.key),Y.return=oe,oe=Y):(Ne=Zl(fe.type,fe.key,fe.props,null,oe.mode,Ne),Ne.ref=mo(oe,Y,fe),Ne.return=oe,oe=Ne)}return A(oe);case C:e:{for(ht=fe.key;Y!==null;){if(Y.key===ht)if(Y.tag===4&&Y.stateNode.containerInfo===fe.containerInfo&&Y.stateNode.implementation===fe.implementation){l(oe,Y.sibling),Y=p(Y,fe.children||[]),Y.return=oe,oe=Y;break e}else{l(oe,Y);break}else r(oe,Y);Y=Y.sibling}Y=Dd(fe,oe.mode,Ne),Y.return=oe,oe=Y}return A(oe);case W:return ht=fe._init,gn(oe,Y,ht(fe._payload),Ne)}if(Ot(fe))return et(oe,Y,fe,Ne);if($(fe))return it(oe,Y,fe,Ne);Al(oe,fe)}return typeof fe=="string"&&fe!==""||typeof fe=="number"?(fe=""+fe,Y!==null&&Y.tag===6?(l(oe,Y.sibling),Y=p(Y,fe),Y.return=oe,oe=Y):(l(oe,Y),Y=Id(fe,oe.mode,Ne),Y.return=oe,oe=Y),A(oe)):l(oe,Y)}return gn}var da=em(!0),tm=em(!1),Rl=ts(null),Cl=null,fa=null,Gu=null;function Wu(){Gu=fa=Cl=null}function Xu(n){var r=Rl.current;nn(Rl),n._currentValue=r}function ju(n,r,l){for(;n!==null;){var d=n.alternate;if((n.childLanes&r)!==r?(n.childLanes|=r,d!==null&&(d.childLanes|=r)):d!==null&&(d.childLanes&r)!==r&&(d.childLanes|=r),n===l)break;n=n.return}}function ha(n,r){Cl=n,Gu=fa=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&r)!==0&&(oi=!0),n.firstContext=null)}function Pi(n){var r=n._currentValue;if(Gu!==n)if(n={context:n,memoizedValue:r,next:null},fa===null){if(Cl===null)throw Error(t(308));fa=n,Cl.dependencies={lanes:0,firstContext:n}}else fa=fa.next=n;return r}var Ps=null;function qu(n){Ps===null?Ps=[n]:Ps.push(n)}function nm(n,r,l,d){var p=r.interleaved;return p===null?(l.next=l,qu(r)):(l.next=p.next,p.next=l),r.interleaved=l,Lr(n,d)}function Lr(n,r){n.lanes|=r;var l=n.alternate;for(l!==null&&(l.lanes|=r),l=n,n=n.return;n!==null;)n.childLanes|=r,l=n.alternate,l!==null&&(l.childLanes|=r),l=n,n=n.return;return l.tag===3?l.stateNode:null}var rs=!1;function Yu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function im(n,r){n=n.updateQueue,r.updateQueue===n&&(r.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Ir(n,r){return{eventTime:n,lane:r,tag:0,payload:null,callback:null,next:null}}function ss(n,r,l){var d=n.updateQueue;if(d===null)return null;if(d=d.shared,(zt&2)!==0){var p=d.pending;return p===null?r.next=r:(r.next=p.next,p.next=r),d.pending=r,Lr(n,l)}return p=d.interleaved,p===null?(r.next=r,qu(d)):(r.next=p.next,p.next=r),d.interleaved=r,Lr(n,l)}function Pl(n,r,l){if(r=r.updateQueue,r!==null&&(r=r.shared,(l&4194240)!==0)){var d=r.lanes;d&=n.pendingLanes,l|=d,r.lanes=l,zn(n,l)}}function rm(n,r){var l=n.updateQueue,d=n.alternate;if(d!==null&&(d=d.updateQueue,l===d)){var p=null,v=null;if(l=l.firstBaseUpdate,l!==null){do{var A={eventTime:l.eventTime,lane:l.lane,tag:l.tag,payload:l.payload,callback:l.callback,next:null};v===null?p=v=A:v=v.next=A,l=l.next}while(l!==null);v===null?p=v=r:v=v.next=r}else p=v=r;l={baseState:d.baseState,firstBaseUpdate:p,lastBaseUpdate:v,shared:d.shared,effects:d.effects},n.updateQueue=l;return}n=l.lastBaseUpdate,n===null?l.firstBaseUpdate=r:n.next=r,l.lastBaseUpdate=r}function Nl(n,r,l,d){var p=n.updateQueue;rs=!1;var v=p.firstBaseUpdate,A=p.lastBaseUpdate,k=p.shared.pending;if(k!==null){p.shared.pending=null;var H=k,he=H.next;H.next=null,A===null?v=he:A.next=he,A=H;var Te=n.alternate;Te!==null&&(Te=Te.updateQueue,k=Te.lastBaseUpdate,k!==A&&(k===null?Te.firstBaseUpdate=he:k.next=he,Te.lastBaseUpdate=H))}if(v!==null){var Ae=p.baseState;A=0,Te=he=H=null,k=v;do{var Se=k.lane,Ye=k.eventTime;if((d&Se)===Se){Te!==null&&(Te=Te.next={eventTime:Ye,lane:0,tag:k.tag,payload:k.payload,callback:k.callback,next:null});e:{var et=n,it=k;switch(Se=r,Ye=l,it.tag){case 1:if(et=it.payload,typeof et=="function"){Ae=et.call(Ye,Ae,Se);break e}Ae=et;break e;case 3:et.flags=et.flags&-65537|128;case 0:if(et=it.payload,Se=typeof et=="function"?et.call(Ye,Ae,Se):et,Se==null)break e;Ae=O({},Ae,Se);break e;case 2:rs=!0}}k.callback!==null&&k.lane!==0&&(n.flags|=64,Se=p.effects,Se===null?p.effects=[k]:Se.push(k))}else Ye={eventTime:Ye,lane:Se,tag:k.tag,payload:k.payload,callback:k.callback,next:null},Te===null?(he=Te=Ye,H=Ae):Te=Te.next=Ye,A|=Se;if(k=k.next,k===null){if(k=p.shared.pending,k===null)break;Se=k,k=Se.next,Se.next=null,p.lastBaseUpdate=Se,p.shared.pending=null}}while(!0);if(Te===null&&(H=Ae),p.baseState=H,p.firstBaseUpdate=he,p.lastBaseUpdate=Te,r=p.shared.interleaved,r!==null){p=r;do A|=p.lane,p=p.next;while(p!==r)}else v===null&&(p.shared.lanes=0);Is|=A,n.lanes=A,n.memoizedState=Ae}}function sm(n,r,l){if(n=r.effects,r.effects=null,n!==null)for(r=0;r<n.length;r++){var d=n[r],p=d.callback;if(p!==null){if(d.callback=null,d=l,typeof p!="function")throw Error(t(191,p));p.call(d)}}}var go={},lr=ts(go),_o=ts(go),vo=ts(go);function Ns(n){if(n===go)throw Error(t(174));return n}function Ku(n,r){switch(Qt(vo,r),Qt(_o,n),Qt(lr,go),n=r.nodeType,n){case 9:case 11:r=(r=r.documentElement)?r.namespaceURI:E(null,"");break;default:n=n===8?r.parentNode:r,r=n.namespaceURI||null,n=n.tagName,r=E(r,n)}nn(lr),Qt(lr,r)}function pa(){nn(lr),nn(_o),nn(vo)}function am(n){Ns(vo.current);var r=Ns(lr.current),l=E(r,n.type);r!==l&&(Qt(_o,n),Qt(lr,l))}function $u(n){_o.current===n&&(nn(lr),nn(_o))}var cn=ts(0);function Ll(n){for(var r=n;r!==null;){if(r.tag===13){var l=r.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||l.data==="$!"))return r}else if(r.tag===19&&r.memoizedProps.revealOrder!==void 0){if((r.flags&128)!==0)return r}else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return null;r=r.return}r.sibling.return=r.return,r=r.sibling}return null}var Zu=[];function Ju(){for(var n=0;n<Zu.length;n++)Zu[n]._workInProgressVersionPrimary=null;Zu.length=0}var Il=P.ReactCurrentDispatcher,Qu=P.ReactCurrentBatchConfig,Ls=0,un=null,Tn=null,Ln=null,Dl=!1,xo=!1,yo=0,cx=0;function Hn(){throw Error(t(321))}function ed(n,r){if(r===null)return!1;for(var l=0;l<r.length&&l<n.length;l++)if(!Xi(n[l],r[l]))return!1;return!0}function td(n,r,l,d,p,v){if(Ls=v,un=r,r.memoizedState=null,r.updateQueue=null,r.lanes=0,Il.current=n===null||n.memoizedState===null?hx:px,n=l(d,p),xo){v=0;do{if(xo=!1,yo=0,25<=v)throw Error(t(301));v+=1,Ln=Tn=null,r.updateQueue=null,Il.current=mx,n=l(d,p)}while(xo)}if(Il.current=Ol,r=Tn!==null&&Tn.next!==null,Ls=0,Ln=Tn=un=null,Dl=!1,r)throw Error(t(300));return n}function nd(){var n=yo!==0;return yo=0,n}function cr(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ln===null?un.memoizedState=Ln=n:Ln=Ln.next=n,Ln}function Ni(){if(Tn===null){var n=un.alternate;n=n!==null?n.memoizedState:null}else n=Tn.next;var r=Ln===null?un.memoizedState:Ln.next;if(r!==null)Ln=r,Tn=n;else{if(n===null)throw Error(t(310));Tn=n,n={memoizedState:Tn.memoizedState,baseState:Tn.baseState,baseQueue:Tn.baseQueue,queue:Tn.queue,next:null},Ln===null?un.memoizedState=Ln=n:Ln=Ln.next=n}return Ln}function So(n,r){return typeof r=="function"?r(n):r}function id(n){var r=Ni(),l=r.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=n;var d=Tn,p=d.baseQueue,v=l.pending;if(v!==null){if(p!==null){var A=p.next;p.next=v.next,v.next=A}d.baseQueue=p=v,l.pending=null}if(p!==null){v=p.next,d=d.baseState;var k=A=null,H=null,he=v;do{var Te=he.lane;if((Ls&Te)===Te)H!==null&&(H=H.next={lane:0,action:he.action,hasEagerState:he.hasEagerState,eagerState:he.eagerState,next:null}),d=he.hasEagerState?he.eagerState:n(d,he.action);else{var Ae={lane:Te,action:he.action,hasEagerState:he.hasEagerState,eagerState:he.eagerState,next:null};H===null?(k=H=Ae,A=d):H=H.next=Ae,un.lanes|=Te,Is|=Te}he=he.next}while(he!==null&&he!==v);H===null?A=d:H.next=k,Xi(d,r.memoizedState)||(oi=!0),r.memoizedState=d,r.baseState=A,r.baseQueue=H,l.lastRenderedState=d}if(n=l.interleaved,n!==null){p=n;do v=p.lane,un.lanes|=v,Is|=v,p=p.next;while(p!==n)}else p===null&&(l.lanes=0);return[r.memoizedState,l.dispatch]}function rd(n){var r=Ni(),l=r.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=n;var d=l.dispatch,p=l.pending,v=r.memoizedState;if(p!==null){l.pending=null;var A=p=p.next;do v=n(v,A.action),A=A.next;while(A!==p);Xi(v,r.memoizedState)||(oi=!0),r.memoizedState=v,r.baseQueue===null&&(r.baseState=v),l.lastRenderedState=v}return[v,d]}function om(){}function lm(n,r){var l=un,d=Ni(),p=r(),v=!Xi(d.memoizedState,p);if(v&&(d.memoizedState=p,oi=!0),d=d.queue,sd(dm.bind(null,l,d,n),[n]),d.getSnapshot!==r||v||Ln!==null&&Ln.memoizedState.tag&1){if(l.flags|=2048,Mo(9,um.bind(null,l,d,p,r),void 0,null),In===null)throw Error(t(349));(Ls&30)!==0||cm(l,r,p)}return p}function cm(n,r,l){n.flags|=16384,n={getSnapshot:r,value:l},r=un.updateQueue,r===null?(r={lastEffect:null,stores:null},un.updateQueue=r,r.stores=[n]):(l=r.stores,l===null?r.stores=[n]:l.push(n))}function um(n,r,l,d){r.value=l,r.getSnapshot=d,fm(r)&&hm(n)}function dm(n,r,l){return l(function(){fm(r)&&hm(n)})}function fm(n){var r=n.getSnapshot;n=n.value;try{var l=r();return!Xi(n,l)}catch{return!0}}function hm(n){var r=Lr(n,1);r!==null&&$i(r,n,1,-1)}function pm(n){var r=cr();return typeof n=="function"&&(n=n()),r.memoizedState=r.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:So,lastRenderedState:n},r.queue=n,n=n.dispatch=fx.bind(null,un,n),[r.memoizedState,n]}function Mo(n,r,l,d){return n={tag:n,create:r,destroy:l,deps:d,next:null},r=un.updateQueue,r===null?(r={lastEffect:null,stores:null},un.updateQueue=r,r.lastEffect=n.next=n):(l=r.lastEffect,l===null?r.lastEffect=n.next=n:(d=l.next,l.next=n,n.next=d,r.lastEffect=n)),n}function mm(){return Ni().memoizedState}function Ul(n,r,l,d){var p=cr();un.flags|=n,p.memoizedState=Mo(1|r,l,void 0,d===void 0?null:d)}function Fl(n,r,l,d){var p=Ni();d=d===void 0?null:d;var v=void 0;if(Tn!==null){var A=Tn.memoizedState;if(v=A.destroy,d!==null&&ed(d,A.deps)){p.memoizedState=Mo(r,l,v,d);return}}un.flags|=n,p.memoizedState=Mo(1|r,l,v,d)}function gm(n,r){return Ul(8390656,8,n,r)}function sd(n,r){return Fl(2048,8,n,r)}function _m(n,r){return Fl(4,2,n,r)}function vm(n,r){return Fl(4,4,n,r)}function xm(n,r){if(typeof r=="function")return n=n(),r(n),function(){r(null)};if(r!=null)return n=n(),r.current=n,function(){r.current=null}}function ym(n,r,l){return l=l!=null?l.concat([n]):null,Fl(4,4,xm.bind(null,r,n),l)}function ad(){}function Sm(n,r){var l=Ni();r=r===void 0?null:r;var d=l.memoizedState;return d!==null&&r!==null&&ed(r,d[1])?d[0]:(l.memoizedState=[n,r],n)}function Mm(n,r){var l=Ni();r=r===void 0?null:r;var d=l.memoizedState;return d!==null&&r!==null&&ed(r,d[1])?d[0]:(n=n(),l.memoizedState=[n,r],n)}function Em(n,r,l){return(Ls&21)===0?(n.baseState&&(n.baseState=!1,oi=!0),n.memoizedState=l):(Xi(l,r)||(l=En(),un.lanes|=l,Is|=l,n.baseState=!0),r)}function ux(n,r){var l=Tt;Tt=l!==0&&4>l?l:4,n(!0);var d=Qu.transition;Qu.transition={};try{n(!1),r()}finally{Tt=l,Qu.transition=d}}function Tm(){return Ni().memoizedState}function dx(n,r,l){var d=cs(n);if(l={lane:d,action:l,hasEagerState:!1,eagerState:null,next:null},wm(n))bm(r,l);else if(l=nm(n,r,l,d),l!==null){var p=Qn();$i(l,n,d,p),Am(l,r,d)}}function fx(n,r,l){var d=cs(n),p={lane:d,action:l,hasEagerState:!1,eagerState:null,next:null};if(wm(n))bm(r,p);else{var v=n.alternate;if(n.lanes===0&&(v===null||v.lanes===0)&&(v=r.lastRenderedReducer,v!==null))try{var A=r.lastRenderedState,k=v(A,l);if(p.hasEagerState=!0,p.eagerState=k,Xi(k,A)){var H=r.interleaved;H===null?(p.next=p,qu(r)):(p.next=H.next,H.next=p),r.interleaved=p;return}}catch{}finally{}l=nm(n,r,p,d),l!==null&&(p=Qn(),$i(l,n,d,p),Am(l,r,d))}}function wm(n){var r=n.alternate;return n===un||r!==null&&r===un}function bm(n,r){xo=Dl=!0;var l=n.pending;l===null?r.next=r:(r.next=l.next,l.next=r),n.pending=r}function Am(n,r,l){if((l&4194240)!==0){var d=r.lanes;d&=n.pendingLanes,l|=d,r.lanes=l,zn(n,l)}}var Ol={readContext:Pi,useCallback:Hn,useContext:Hn,useEffect:Hn,useImperativeHandle:Hn,useInsertionEffect:Hn,useLayoutEffect:Hn,useMemo:Hn,useReducer:Hn,useRef:Hn,useState:Hn,useDebugValue:Hn,useDeferredValue:Hn,useTransition:Hn,useMutableSource:Hn,useSyncExternalStore:Hn,useId:Hn,unstable_isNewReconciler:!1},hx={readContext:Pi,useCallback:function(n,r){return cr().memoizedState=[n,r===void 0?null:r],n},useContext:Pi,useEffect:gm,useImperativeHandle:function(n,r,l){return l=l!=null?l.concat([n]):null,Ul(4194308,4,xm.bind(null,r,n),l)},useLayoutEffect:function(n,r){return Ul(4194308,4,n,r)},useInsertionEffect:function(n,r){return Ul(4,2,n,r)},useMemo:function(n,r){var l=cr();return r=r===void 0?null:r,n=n(),l.memoizedState=[n,r],n},useReducer:function(n,r,l){var d=cr();return r=l!==void 0?l(r):r,d.memoizedState=d.baseState=r,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:r},d.queue=n,n=n.dispatch=dx.bind(null,un,n),[d.memoizedState,n]},useRef:function(n){var r=cr();return n={current:n},r.memoizedState=n},useState:pm,useDebugValue:ad,useDeferredValue:function(n){return cr().memoizedState=n},useTransition:function(){var n=pm(!1),r=n[0];return n=ux.bind(null,n[1]),cr().memoizedState=n,[r,n]},useMutableSource:function(){},useSyncExternalStore:function(n,r,l){var d=un,p=cr();if(ln){if(l===void 0)throw Error(t(407));l=l()}else{if(l=r(),In===null)throw Error(t(349));(Ls&30)!==0||cm(d,r,l)}p.memoizedState=l;var v={value:l,getSnapshot:r};return p.queue=v,gm(dm.bind(null,d,v,n),[n]),d.flags|=2048,Mo(9,um.bind(null,d,v,l,r),void 0,null),l},useId:function(){var n=cr(),r=In.identifierPrefix;if(ln){var l=Nr,d=Pr;l=(d&~(1<<32-ge(d)-1)).toString(32)+l,r=":"+r+"R"+l,l=yo++,0<l&&(r+="H"+l.toString(32)),r+=":"}else l=cx++,r=":"+r+"r"+l.toString(32)+":";return n.memoizedState=r},unstable_isNewReconciler:!1},px={readContext:Pi,useCallback:Sm,useContext:Pi,useEffect:sd,useImperativeHandle:ym,useInsertionEffect:_m,useLayoutEffect:vm,useMemo:Mm,useReducer:id,useRef:mm,useState:function(){return id(So)},useDebugValue:ad,useDeferredValue:function(n){var r=Ni();return Em(r,Tn.memoizedState,n)},useTransition:function(){var n=id(So)[0],r=Ni().memoizedState;return[n,r]},useMutableSource:om,useSyncExternalStore:lm,useId:Tm,unstable_isNewReconciler:!1},mx={readContext:Pi,useCallback:Sm,useContext:Pi,useEffect:sd,useImperativeHandle:ym,useInsertionEffect:_m,useLayoutEffect:vm,useMemo:Mm,useReducer:rd,useRef:mm,useState:function(){return rd(So)},useDebugValue:ad,useDeferredValue:function(n){var r=Ni();return Tn===null?r.memoizedState=n:Em(r,Tn.memoizedState,n)},useTransition:function(){var n=rd(So)[0],r=Ni().memoizedState;return[n,r]},useMutableSource:om,useSyncExternalStore:lm,useId:Tm,unstable_isNewReconciler:!1};function qi(n,r){if(n&&n.defaultProps){r=O({},r),n=n.defaultProps;for(var l in n)r[l]===void 0&&(r[l]=n[l]);return r}return r}function od(n,r,l,d){r=n.memoizedState,l=l(d,r),l=l==null?r:O({},r,l),n.memoizedState=l,n.lanes===0&&(n.updateQueue.baseState=l)}var kl={isMounted:function(n){return(n=n._reactInternals)?ft(n)===n:!1},enqueueSetState:function(n,r,l){n=n._reactInternals;var d=Qn(),p=cs(n),v=Ir(d,p);v.payload=r,l!=null&&(v.callback=l),r=ss(n,v,p),r!==null&&($i(r,n,p,d),Pl(r,n,p))},enqueueReplaceState:function(n,r,l){n=n._reactInternals;var d=Qn(),p=cs(n),v=Ir(d,p);v.tag=1,v.payload=r,l!=null&&(v.callback=l),r=ss(n,v,p),r!==null&&($i(r,n,p,d),Pl(r,n,p))},enqueueForceUpdate:function(n,r){n=n._reactInternals;var l=Qn(),d=cs(n),p=Ir(l,d);p.tag=2,r!=null&&(p.callback=r),r=ss(n,p,d),r!==null&&($i(r,n,d,l),Pl(r,n,d))}};function Rm(n,r,l,d,p,v,A){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(d,v,A):r.prototype&&r.prototype.isPureReactComponent?!oo(l,d)||!oo(p,v):!0}function Cm(n,r,l){var d=!1,p=ns,v=r.contextType;return typeof v=="object"&&v!==null?v=Pi(v):(p=ai(r)?As:Vn.current,d=r.contextTypes,v=(d=d!=null)?oa(n,p):ns),r=new r(l,v),n.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=kl,n.stateNode=r,r._reactInternals=n,d&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=p,n.__reactInternalMemoizedMaskedChildContext=v),r}function Pm(n,r,l,d){n=r.state,typeof r.componentWillReceiveProps=="function"&&r.componentWillReceiveProps(l,d),typeof r.UNSAFE_componentWillReceiveProps=="function"&&r.UNSAFE_componentWillReceiveProps(l,d),r.state!==n&&kl.enqueueReplaceState(r,r.state,null)}function ld(n,r,l,d){var p=n.stateNode;p.props=l,p.state=n.memoizedState,p.refs={},Yu(n);var v=r.contextType;typeof v=="object"&&v!==null?p.context=Pi(v):(v=ai(r)?As:Vn.current,p.context=oa(n,v)),p.state=n.memoizedState,v=r.getDerivedStateFromProps,typeof v=="function"&&(od(n,r,v,l),p.state=n.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof p.getSnapshotBeforeUpdate=="function"||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(r=p.state,typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount(),r!==p.state&&kl.enqueueReplaceState(p,p.state,null),Nl(n,l,p,d),p.state=n.memoizedState),typeof p.componentDidMount=="function"&&(n.flags|=4194308)}function ma(n,r){try{var l="",d=r;do l+=Le(d),d=d.return;while(d);var p=l}catch(v){p=`
Error generating stack: `+v.message+`
`+v.stack}return{value:n,source:r,stack:p,digest:null}}function cd(n,r,l){return{value:n,source:null,stack:l??null,digest:r??null}}function ud(n,r){try{console.error(r.value)}catch(l){setTimeout(function(){throw l})}}var gx=typeof WeakMap=="function"?WeakMap:Map;function Nm(n,r,l){l=Ir(-1,l),l.tag=3,l.payload={element:null};var d=r.value;return l.callback=function(){Xl||(Xl=!0,wd=d),ud(n,r)},l}function Lm(n,r,l){l=Ir(-1,l),l.tag=3;var d=n.type.getDerivedStateFromError;if(typeof d=="function"){var p=r.value;l.payload=function(){return d(p)},l.callback=function(){ud(n,r)}}var v=n.stateNode;return v!==null&&typeof v.componentDidCatch=="function"&&(l.callback=function(){ud(n,r),typeof d!="function"&&(os===null?os=new Set([this]):os.add(this));var A=r.stack;this.componentDidCatch(r.value,{componentStack:A!==null?A:""})}),l}function Im(n,r,l){var d=n.pingCache;if(d===null){d=n.pingCache=new gx;var p=new Set;d.set(r,p)}else p=d.get(r),p===void 0&&(p=new Set,d.set(r,p));p.has(l)||(p.add(l),n=Px.bind(null,n,r,l),r.then(n,n))}function Dm(n){do{var r;if((r=n.tag===13)&&(r=n.memoizedState,r=r!==null?r.dehydrated!==null:!0),r)return n;n=n.return}while(n!==null);return null}function Um(n,r,l,d,p){return(n.mode&1)===0?(n===r?n.flags|=65536:(n.flags|=128,l.flags|=131072,l.flags&=-52805,l.tag===1&&(l.alternate===null?l.tag=17:(r=Ir(-1,1),r.tag=2,ss(l,r,1))),l.lanes|=1),n):(n.flags|=65536,n.lanes=p,n)}var _x=P.ReactCurrentOwner,oi=!1;function Jn(n,r,l,d){r.child=n===null?tm(r,null,l,d):da(r,n.child,l,d)}function Fm(n,r,l,d,p){l=l.render;var v=r.ref;return ha(r,p),d=td(n,r,l,d,v,p),l=nd(),n!==null&&!oi?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~p,Dr(n,r,p)):(ln&&l&&ku(r),r.flags|=1,Jn(n,r,d,p),r.child)}function Om(n,r,l,d,p){if(n===null){var v=l.type;return typeof v=="function"&&!Ld(v)&&v.defaultProps===void 0&&l.compare===null&&l.defaultProps===void 0?(r.tag=15,r.type=v,km(n,r,v,d,p)):(n=Zl(l.type,null,d,r,r.mode,p),n.ref=r.ref,n.return=r,r.child=n)}if(v=n.child,(n.lanes&p)===0){var A=v.memoizedProps;if(l=l.compare,l=l!==null?l:oo,l(A,d)&&n.ref===r.ref)return Dr(n,r,p)}return r.flags|=1,n=ds(v,d),n.ref=r.ref,n.return=r,r.child=n}function km(n,r,l,d,p){if(n!==null){var v=n.memoizedProps;if(oo(v,d)&&n.ref===r.ref)if(oi=!1,r.pendingProps=d=v,(n.lanes&p)!==0)(n.flags&131072)!==0&&(oi=!0);else return r.lanes=n.lanes,Dr(n,r,p)}return dd(n,r,l,d,p)}function Bm(n,r,l){var d=r.pendingProps,p=d.children,v=n!==null?n.memoizedState:null;if(d.mode==="hidden")if((r.mode&1)===0)r.memoizedState={baseLanes:0,cachePool:null,transitions:null},Qt(_a,_i),_i|=l;else{if((l&1073741824)===0)return n=v!==null?v.baseLanes|l:l,r.lanes=r.childLanes=1073741824,r.memoizedState={baseLanes:n,cachePool:null,transitions:null},r.updateQueue=null,Qt(_a,_i),_i|=n,null;r.memoizedState={baseLanes:0,cachePool:null,transitions:null},d=v!==null?v.baseLanes:l,Qt(_a,_i),_i|=d}else v!==null?(d=v.baseLanes|l,r.memoizedState=null):d=l,Qt(_a,_i),_i|=d;return Jn(n,r,p,l),r.child}function zm(n,r){var l=r.ref;(n===null&&l!==null||n!==null&&n.ref!==l)&&(r.flags|=512,r.flags|=2097152)}function dd(n,r,l,d,p){var v=ai(l)?As:Vn.current;return v=oa(r,v),ha(r,p),l=td(n,r,l,d,v,p),d=nd(),n!==null&&!oi?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~p,Dr(n,r,p)):(ln&&d&&ku(r),r.flags|=1,Jn(n,r,l,p),r.child)}function Vm(n,r,l,d,p){if(ai(l)){var v=!0;Ml(r)}else v=!1;if(ha(r,p),r.stateNode===null)zl(n,r),Cm(r,l,d),ld(r,l,d,p),d=!0;else if(n===null){var A=r.stateNode,k=r.memoizedProps;A.props=k;var H=A.context,he=l.contextType;typeof he=="object"&&he!==null?he=Pi(he):(he=ai(l)?As:Vn.current,he=oa(r,he));var Te=l.getDerivedStateFromProps,Ae=typeof Te=="function"||typeof A.getSnapshotBeforeUpdate=="function";Ae||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(k!==d||H!==he)&&Pm(r,A,d,he),rs=!1;var Se=r.memoizedState;A.state=Se,Nl(r,d,A,p),H=r.memoizedState,k!==d||Se!==H||si.current||rs?(typeof Te=="function"&&(od(r,l,Te,d),H=r.memoizedState),(k=rs||Rm(r,l,k,d,Se,H,he))?(Ae||typeof A.UNSAFE_componentWillMount!="function"&&typeof A.componentWillMount!="function"||(typeof A.componentWillMount=="function"&&A.componentWillMount(),typeof A.UNSAFE_componentWillMount=="function"&&A.UNSAFE_componentWillMount()),typeof A.componentDidMount=="function"&&(r.flags|=4194308)):(typeof A.componentDidMount=="function"&&(r.flags|=4194308),r.memoizedProps=d,r.memoizedState=H),A.props=d,A.state=H,A.context=he,d=k):(typeof A.componentDidMount=="function"&&(r.flags|=4194308),d=!1)}else{A=r.stateNode,im(n,r),k=r.memoizedProps,he=r.type===r.elementType?k:qi(r.type,k),A.props=he,Ae=r.pendingProps,Se=A.context,H=l.contextType,typeof H=="object"&&H!==null?H=Pi(H):(H=ai(l)?As:Vn.current,H=oa(r,H));var Ye=l.getDerivedStateFromProps;(Te=typeof Ye=="function"||typeof A.getSnapshotBeforeUpdate=="function")||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(k!==Ae||Se!==H)&&Pm(r,A,d,H),rs=!1,Se=r.memoizedState,A.state=Se,Nl(r,d,A,p);var et=r.memoizedState;k!==Ae||Se!==et||si.current||rs?(typeof Ye=="function"&&(od(r,l,Ye,d),et=r.memoizedState),(he=rs||Rm(r,l,he,d,Se,et,H)||!1)?(Te||typeof A.UNSAFE_componentWillUpdate!="function"&&typeof A.componentWillUpdate!="function"||(typeof A.componentWillUpdate=="function"&&A.componentWillUpdate(d,et,H),typeof A.UNSAFE_componentWillUpdate=="function"&&A.UNSAFE_componentWillUpdate(d,et,H)),typeof A.componentDidUpdate=="function"&&(r.flags|=4),typeof A.getSnapshotBeforeUpdate=="function"&&(r.flags|=1024)):(typeof A.componentDidUpdate!="function"||k===n.memoizedProps&&Se===n.memoizedState||(r.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&Se===n.memoizedState||(r.flags|=1024),r.memoizedProps=d,r.memoizedState=et),A.props=d,A.state=et,A.context=H,d=he):(typeof A.componentDidUpdate!="function"||k===n.memoizedProps&&Se===n.memoizedState||(r.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&Se===n.memoizedState||(r.flags|=1024),d=!1)}return fd(n,r,l,d,v,p)}function fd(n,r,l,d,p,v){zm(n,r);var A=(r.flags&128)!==0;if(!d&&!A)return p&&jp(r,l,!1),Dr(n,r,v);d=r.stateNode,_x.current=r;var k=A&&typeof l.getDerivedStateFromError!="function"?null:d.render();return r.flags|=1,n!==null&&A?(r.child=da(r,n.child,null,v),r.child=da(r,null,k,v)):Jn(n,r,k,v),r.memoizedState=d.state,p&&jp(r,l,!0),r.child}function Hm(n){var r=n.stateNode;r.pendingContext?Wp(n,r.pendingContext,r.pendingContext!==r.context):r.context&&Wp(n,r.context,!1),Ku(n,r.containerInfo)}function Gm(n,r,l,d,p){return ua(),Hu(p),r.flags|=256,Jn(n,r,l,d),r.child}var hd={dehydrated:null,treeContext:null,retryLane:0};function pd(n){return{baseLanes:n,cachePool:null,transitions:null}}function Wm(n,r,l){var d=r.pendingProps,p=cn.current,v=!1,A=(r.flags&128)!==0,k;if((k=A)||(k=n!==null&&n.memoizedState===null?!1:(p&2)!==0),k?(v=!0,r.flags&=-129):(n===null||n.memoizedState!==null)&&(p|=1),Qt(cn,p&1),n===null)return Vu(r),n=r.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((r.mode&1)===0?r.lanes=1:n.data==="$!"?r.lanes=8:r.lanes=1073741824,null):(A=d.children,n=d.fallback,v?(d=r.mode,v=r.child,A={mode:"hidden",children:A},(d&1)===0&&v!==null?(v.childLanes=0,v.pendingProps=A):v=Jl(A,d,0,null),n=Os(n,d,l,null),v.return=r,n.return=r,v.sibling=n,r.child=v,r.child.memoizedState=pd(l),r.memoizedState=hd,n):md(r,A));if(p=n.memoizedState,p!==null&&(k=p.dehydrated,k!==null))return vx(n,r,A,d,k,p,l);if(v){v=d.fallback,A=r.mode,p=n.child,k=p.sibling;var H={mode:"hidden",children:d.children};return(A&1)===0&&r.child!==p?(d=r.child,d.childLanes=0,d.pendingProps=H,r.deletions=null):(d=ds(p,H),d.subtreeFlags=p.subtreeFlags&14680064),k!==null?v=ds(k,v):(v=Os(v,A,l,null),v.flags|=2),v.return=r,d.return=r,d.sibling=v,r.child=d,d=v,v=r.child,A=n.child.memoizedState,A=A===null?pd(l):{baseLanes:A.baseLanes|l,cachePool:null,transitions:A.transitions},v.memoizedState=A,v.childLanes=n.childLanes&~l,r.memoizedState=hd,d}return v=n.child,n=v.sibling,d=ds(v,{mode:"visible",children:d.children}),(r.mode&1)===0&&(d.lanes=l),d.return=r,d.sibling=null,n!==null&&(l=r.deletions,l===null?(r.deletions=[n],r.flags|=16):l.push(n)),r.child=d,r.memoizedState=null,d}function md(n,r){return r=Jl({mode:"visible",children:r},n.mode,0,null),r.return=n,n.child=r}function Bl(n,r,l,d){return d!==null&&Hu(d),da(r,n.child,null,l),n=md(r,r.pendingProps.children),n.flags|=2,r.memoizedState=null,n}function vx(n,r,l,d,p,v,A){if(l)return r.flags&256?(r.flags&=-257,d=cd(Error(t(422))),Bl(n,r,A,d)):r.memoizedState!==null?(r.child=n.child,r.flags|=128,null):(v=d.fallback,p=r.mode,d=Jl({mode:"visible",children:d.children},p,0,null),v=Os(v,p,A,null),v.flags|=2,d.return=r,v.return=r,d.sibling=v,r.child=d,(r.mode&1)!==0&&da(r,n.child,null,A),r.child.memoizedState=pd(A),r.memoizedState=hd,v);if((r.mode&1)===0)return Bl(n,r,A,null);if(p.data==="$!"){if(d=p.nextSibling&&p.nextSibling.dataset,d)var k=d.dgst;return d=k,v=Error(t(419)),d=cd(v,d,void 0),Bl(n,r,A,d)}if(k=(A&n.childLanes)!==0,oi||k){if(d=In,d!==null){switch(A&-A){case 4:p=2;break;case 16:p=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:p=32;break;case 536870912:p=268435456;break;default:p=0}p=(p&(d.suspendedLanes|A))!==0?0:p,p!==0&&p!==v.retryLane&&(v.retryLane=p,Lr(n,p),$i(d,n,p,-1))}return Nd(),d=cd(Error(t(421))),Bl(n,r,A,d)}return p.data==="$?"?(r.flags|=128,r.child=n.child,r=Nx.bind(null,n),p._reactRetry=r,null):(n=v.treeContext,gi=es(p.nextSibling),mi=r,ln=!0,ji=null,n!==null&&(Ri[Ci++]=Pr,Ri[Ci++]=Nr,Ri[Ci++]=Rs,Pr=n.id,Nr=n.overflow,Rs=r),r=md(r,d.children),r.flags|=4096,r)}function Xm(n,r,l){n.lanes|=r;var d=n.alternate;d!==null&&(d.lanes|=r),ju(n.return,r,l)}function gd(n,r,l,d,p){var v=n.memoizedState;v===null?n.memoizedState={isBackwards:r,rendering:null,renderingStartTime:0,last:d,tail:l,tailMode:p}:(v.isBackwards=r,v.rendering=null,v.renderingStartTime=0,v.last=d,v.tail=l,v.tailMode=p)}function jm(n,r,l){var d=r.pendingProps,p=d.revealOrder,v=d.tail;if(Jn(n,r,d.children,l),d=cn.current,(d&2)!==0)d=d&1|2,r.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=r.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Xm(n,l,r);else if(n.tag===19)Xm(n,l,r);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===r)break e;for(;n.sibling===null;){if(n.return===null||n.return===r)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}d&=1}if(Qt(cn,d),(r.mode&1)===0)r.memoizedState=null;else switch(p){case"forwards":for(l=r.child,p=null;l!==null;)n=l.alternate,n!==null&&Ll(n)===null&&(p=l),l=l.sibling;l=p,l===null?(p=r.child,r.child=null):(p=l.sibling,l.sibling=null),gd(r,!1,p,l,v);break;case"backwards":for(l=null,p=r.child,r.child=null;p!==null;){if(n=p.alternate,n!==null&&Ll(n)===null){r.child=p;break}n=p.sibling,p.sibling=l,l=p,p=n}gd(r,!0,l,null,v);break;case"together":gd(r,!1,null,null,void 0);break;default:r.memoizedState=null}return r.child}function zl(n,r){(r.mode&1)===0&&n!==null&&(n.alternate=null,r.alternate=null,r.flags|=2)}function Dr(n,r,l){if(n!==null&&(r.dependencies=n.dependencies),Is|=r.lanes,(l&r.childLanes)===0)return null;if(n!==null&&r.child!==n.child)throw Error(t(153));if(r.child!==null){for(n=r.child,l=ds(n,n.pendingProps),r.child=l,l.return=r;n.sibling!==null;)n=n.sibling,l=l.sibling=ds(n,n.pendingProps),l.return=r;l.sibling=null}return r.child}function xx(n,r,l){switch(r.tag){case 3:Hm(r),ua();break;case 5:am(r);break;case 1:ai(r.type)&&Ml(r);break;case 4:Ku(r,r.stateNode.containerInfo);break;case 10:var d=r.type._context,p=r.memoizedProps.value;Qt(Rl,d._currentValue),d._currentValue=p;break;case 13:if(d=r.memoizedState,d!==null)return d.dehydrated!==null?(Qt(cn,cn.current&1),r.flags|=128,null):(l&r.child.childLanes)!==0?Wm(n,r,l):(Qt(cn,cn.current&1),n=Dr(n,r,l),n!==null?n.sibling:null);Qt(cn,cn.current&1);break;case 19:if(d=(l&r.childLanes)!==0,(n.flags&128)!==0){if(d)return jm(n,r,l);r.flags|=128}if(p=r.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),Qt(cn,cn.current),d)break;return null;case 22:case 23:return r.lanes=0,Bm(n,r,l)}return Dr(n,r,l)}var qm,_d,Ym,Km;qm=function(n,r){for(var l=r.child;l!==null;){if(l.tag===5||l.tag===6)n.appendChild(l.stateNode);else if(l.tag!==4&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===r)break;for(;l.sibling===null;){if(l.return===null||l.return===r)return;l=l.return}l.sibling.return=l.return,l=l.sibling}},_d=function(){},Ym=function(n,r,l,d){var p=n.memoizedProps;if(p!==d){n=r.stateNode,Ns(lr.current);var v=null;switch(l){case"input":p=ze(n,p),d=ze(n,d),v=[];break;case"select":p=O({},p,{value:void 0}),d=O({},d,{value:void 0}),v=[];break;case"textarea":p=yt(n,p),d=yt(n,d),v=[];break;default:typeof p.onClick!="function"&&typeof d.onClick=="function"&&(n.onclick=xl)}Qe(l,d);var A;l=null;for(he in p)if(!d.hasOwnProperty(he)&&p.hasOwnProperty(he)&&p[he]!=null)if(he==="style"){var k=p[he];for(A in k)k.hasOwnProperty(A)&&(l||(l={}),l[A]="")}else he!=="dangerouslySetInnerHTML"&&he!=="children"&&he!=="suppressContentEditableWarning"&&he!=="suppressHydrationWarning"&&he!=="autoFocus"&&(a.hasOwnProperty(he)?v||(v=[]):(v=v||[]).push(he,null));for(he in d){var H=d[he];if(k=p!=null?p[he]:void 0,d.hasOwnProperty(he)&&H!==k&&(H!=null||k!=null))if(he==="style")if(k){for(A in k)!k.hasOwnProperty(A)||H&&H.hasOwnProperty(A)||(l||(l={}),l[A]="");for(A in H)H.hasOwnProperty(A)&&k[A]!==H[A]&&(l||(l={}),l[A]=H[A])}else l||(v||(v=[]),v.push(he,l)),l=H;else he==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,k=k?k.__html:void 0,H!=null&&k!==H&&(v=v||[]).push(he,H)):he==="children"?typeof H!="string"&&typeof H!="number"||(v=v||[]).push(he,""+H):he!=="suppressContentEditableWarning"&&he!=="suppressHydrationWarning"&&(a.hasOwnProperty(he)?(H!=null&&he==="onScroll"&&tn("scroll",n),v||k===H||(v=[])):(v=v||[]).push(he,H))}l&&(v=v||[]).push("style",l);var he=v;(r.updateQueue=he)&&(r.flags|=4)}},Km=function(n,r,l,d){l!==d&&(r.flags|=4)};function Eo(n,r){if(!ln)switch(n.tailMode){case"hidden":r=n.tail;for(var l=null;r!==null;)r.alternate!==null&&(l=r),r=r.sibling;l===null?n.tail=null:l.sibling=null;break;case"collapsed":l=n.tail;for(var d=null;l!==null;)l.alternate!==null&&(d=l),l=l.sibling;d===null?r||n.tail===null?n.tail=null:n.tail.sibling=null:d.sibling=null}}function Gn(n){var r=n.alternate!==null&&n.alternate.child===n.child,l=0,d=0;if(r)for(var p=n.child;p!==null;)l|=p.lanes|p.childLanes,d|=p.subtreeFlags&14680064,d|=p.flags&14680064,p.return=n,p=p.sibling;else for(p=n.child;p!==null;)l|=p.lanes|p.childLanes,d|=p.subtreeFlags,d|=p.flags,p.return=n,p=p.sibling;return n.subtreeFlags|=d,n.childLanes=l,r}function yx(n,r,l){var d=r.pendingProps;switch(Bu(r),r.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Gn(r),null;case 1:return ai(r.type)&&Sl(),Gn(r),null;case 3:return d=r.stateNode,pa(),nn(si),nn(Vn),Ju(),d.pendingContext&&(d.context=d.pendingContext,d.pendingContext=null),(n===null||n.child===null)&&(bl(r)?r.flags|=4:n===null||n.memoizedState.isDehydrated&&(r.flags&256)===0||(r.flags|=1024,ji!==null&&(Rd(ji),ji=null))),_d(n,r),Gn(r),null;case 5:$u(r);var p=Ns(vo.current);if(l=r.type,n!==null&&r.stateNode!=null)Ym(n,r,l,d,p),n.ref!==r.ref&&(r.flags|=512,r.flags|=2097152);else{if(!d){if(r.stateNode===null)throw Error(t(166));return Gn(r),null}if(n=Ns(lr.current),bl(r)){d=r.stateNode,l=r.type;var v=r.memoizedProps;switch(d[or]=r,d[ho]=v,n=(r.mode&1)!==0,l){case"dialog":tn("cancel",d),tn("close",d);break;case"iframe":case"object":case"embed":tn("load",d);break;case"video":case"audio":for(p=0;p<co.length;p++)tn(co[p],d);break;case"source":tn("error",d);break;case"img":case"image":case"link":tn("error",d),tn("load",d);break;case"details":tn("toggle",d);break;case"input":rt(d,v),tn("invalid",d);break;case"select":d._wrapperState={wasMultiple:!!v.multiple},tn("invalid",d);break;case"textarea":j(d,v),tn("invalid",d)}Qe(l,v),p=null;for(var A in v)if(v.hasOwnProperty(A)){var k=v[A];A==="children"?typeof k=="string"?d.textContent!==k&&(v.suppressHydrationWarning!==!0&&vl(d.textContent,k,n),p=["children",k]):typeof k=="number"&&d.textContent!==""+k&&(v.suppressHydrationWarning!==!0&&vl(d.textContent,k,n),p=["children",""+k]):a.hasOwnProperty(A)&&k!=null&&A==="onScroll"&&tn("scroll",d)}switch(l){case"input":be(d),St(d,v,!0);break;case"textarea":be(d),Ft(d);break;case"select":case"option":break;default:typeof v.onClick=="function"&&(d.onclick=xl)}d=p,r.updateQueue=d,d!==null&&(r.flags|=4)}else{A=p.nodeType===9?p:p.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=F(l)),n==="http://www.w3.org/1999/xhtml"?l==="script"?(n=A.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof d.is=="string"?n=A.createElement(l,{is:d.is}):(n=A.createElement(l),l==="select"&&(A=n,d.multiple?A.multiple=!0:d.size&&(A.size=d.size))):n=A.createElementNS(n,l),n[or]=r,n[ho]=d,qm(n,r,!1,!1),r.stateNode=n;e:{switch(A=Ue(l,d),l){case"dialog":tn("cancel",n),tn("close",n),p=d;break;case"iframe":case"object":case"embed":tn("load",n),p=d;break;case"video":case"audio":for(p=0;p<co.length;p++)tn(co[p],n);p=d;break;case"source":tn("error",n),p=d;break;case"img":case"image":case"link":tn("error",n),tn("load",n),p=d;break;case"details":tn("toggle",n),p=d;break;case"input":rt(n,d),p=ze(n,d),tn("invalid",n);break;case"option":p=d;break;case"select":n._wrapperState={wasMultiple:!!d.multiple},p=O({},d,{value:void 0}),tn("invalid",n);break;case"textarea":j(n,d),p=yt(n,d),tn("invalid",n);break;default:p=d}Qe(l,p),k=p;for(v in k)if(k.hasOwnProperty(v)){var H=k[v];v==="style"?ve(n,H):v==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,H!=null&&de(n,H)):v==="children"?typeof H=="string"?(l!=="textarea"||H!=="")&&pe(n,H):typeof H=="number"&&pe(n,""+H):v!=="suppressContentEditableWarning"&&v!=="suppressHydrationWarning"&&v!=="autoFocus"&&(a.hasOwnProperty(v)?H!=null&&v==="onScroll"&&tn("scroll",n):H!=null&&B(n,v,H,A))}switch(l){case"input":be(n),St(n,d,!1);break;case"textarea":be(n),Ft(n);break;case"option":d.value!=null&&n.setAttribute("value",""+ce(d.value));break;case"select":n.multiple=!!d.multiple,v=d.value,v!=null?ut(n,!!d.multiple,v,!1):d.defaultValue!=null&&ut(n,!!d.multiple,d.defaultValue,!0);break;default:typeof p.onClick=="function"&&(n.onclick=xl)}switch(l){case"button":case"input":case"select":case"textarea":d=!!d.autoFocus;break e;case"img":d=!0;break e;default:d=!1}}d&&(r.flags|=4)}r.ref!==null&&(r.flags|=512,r.flags|=2097152)}return Gn(r),null;case 6:if(n&&r.stateNode!=null)Km(n,r,n.memoizedProps,d);else{if(typeof d!="string"&&r.stateNode===null)throw Error(t(166));if(l=Ns(vo.current),Ns(lr.current),bl(r)){if(d=r.stateNode,l=r.memoizedProps,d[or]=r,(v=d.nodeValue!==l)&&(n=mi,n!==null))switch(n.tag){case 3:vl(d.nodeValue,l,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&vl(d.nodeValue,l,(n.mode&1)!==0)}v&&(r.flags|=4)}else d=(l.nodeType===9?l:l.ownerDocument).createTextNode(d),d[or]=r,r.stateNode=d}return Gn(r),null;case 13:if(nn(cn),d=r.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(ln&&gi!==null&&(r.mode&1)!==0&&(r.flags&128)===0)Jp(),ua(),r.flags|=98560,v=!1;else if(v=bl(r),d!==null&&d.dehydrated!==null){if(n===null){if(!v)throw Error(t(318));if(v=r.memoizedState,v=v!==null?v.dehydrated:null,!v)throw Error(t(317));v[or]=r}else ua(),(r.flags&128)===0&&(r.memoizedState=null),r.flags|=4;Gn(r),v=!1}else ji!==null&&(Rd(ji),ji=null),v=!0;if(!v)return r.flags&65536?r:null}return(r.flags&128)!==0?(r.lanes=l,r):(d=d!==null,d!==(n!==null&&n.memoizedState!==null)&&d&&(r.child.flags|=8192,(r.mode&1)!==0&&(n===null||(cn.current&1)!==0?wn===0&&(wn=3):Nd())),r.updateQueue!==null&&(r.flags|=4),Gn(r),null);case 4:return pa(),_d(n,r),n===null&&uo(r.stateNode.containerInfo),Gn(r),null;case 10:return Xu(r.type._context),Gn(r),null;case 17:return ai(r.type)&&Sl(),Gn(r),null;case 19:if(nn(cn),v=r.memoizedState,v===null)return Gn(r),null;if(d=(r.flags&128)!==0,A=v.rendering,A===null)if(d)Eo(v,!1);else{if(wn!==0||n!==null&&(n.flags&128)!==0)for(n=r.child;n!==null;){if(A=Ll(n),A!==null){for(r.flags|=128,Eo(v,!1),d=A.updateQueue,d!==null&&(r.updateQueue=d,r.flags|=4),r.subtreeFlags=0,d=l,l=r.child;l!==null;)v=l,n=d,v.flags&=14680066,A=v.alternate,A===null?(v.childLanes=0,v.lanes=n,v.child=null,v.subtreeFlags=0,v.memoizedProps=null,v.memoizedState=null,v.updateQueue=null,v.dependencies=null,v.stateNode=null):(v.childLanes=A.childLanes,v.lanes=A.lanes,v.child=A.child,v.subtreeFlags=0,v.deletions=null,v.memoizedProps=A.memoizedProps,v.memoizedState=A.memoizedState,v.updateQueue=A.updateQueue,v.type=A.type,n=A.dependencies,v.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),l=l.sibling;return Qt(cn,cn.current&1|2),r.child}n=n.sibling}v.tail!==null&&st()>va&&(r.flags|=128,d=!0,Eo(v,!1),r.lanes=4194304)}else{if(!d)if(n=Ll(A),n!==null){if(r.flags|=128,d=!0,l=n.updateQueue,l!==null&&(r.updateQueue=l,r.flags|=4),Eo(v,!0),v.tail===null&&v.tailMode==="hidden"&&!A.alternate&&!ln)return Gn(r),null}else 2*st()-v.renderingStartTime>va&&l!==1073741824&&(r.flags|=128,d=!0,Eo(v,!1),r.lanes=4194304);v.isBackwards?(A.sibling=r.child,r.child=A):(l=v.last,l!==null?l.sibling=A:r.child=A,v.last=A)}return v.tail!==null?(r=v.tail,v.rendering=r,v.tail=r.sibling,v.renderingStartTime=st(),r.sibling=null,l=cn.current,Qt(cn,d?l&1|2:l&1),r):(Gn(r),null);case 22:case 23:return Pd(),d=r.memoizedState!==null,n!==null&&n.memoizedState!==null!==d&&(r.flags|=8192),d&&(r.mode&1)!==0?(_i&1073741824)!==0&&(Gn(r),r.subtreeFlags&6&&(r.flags|=8192)):Gn(r),null;case 24:return null;case 25:return null}throw Error(t(156,r.tag))}function Sx(n,r){switch(Bu(r),r.tag){case 1:return ai(r.type)&&Sl(),n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 3:return pa(),nn(si),nn(Vn),Ju(),n=r.flags,(n&65536)!==0&&(n&128)===0?(r.flags=n&-65537|128,r):null;case 5:return $u(r),null;case 13:if(nn(cn),n=r.memoizedState,n!==null&&n.dehydrated!==null){if(r.alternate===null)throw Error(t(340));ua()}return n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 19:return nn(cn),null;case 4:return pa(),null;case 10:return Xu(r.type._context),null;case 22:case 23:return Pd(),null;case 24:return null;default:return null}}var Vl=!1,Wn=!1,Mx=typeof WeakSet=="function"?WeakSet:Set,Ze=null;function ga(n,r){var l=n.ref;if(l!==null)if(typeof l=="function")try{l(null)}catch(d){hn(n,r,d)}else l.current=null}function vd(n,r,l){try{l()}catch(d){hn(n,r,d)}}var $m=!1;function Ex(n,r){if(Pu=ol,n=Rp(),Mu(n)){if("selectionStart"in n)var l={start:n.selectionStart,end:n.selectionEnd};else e:{l=(l=n.ownerDocument)&&l.defaultView||window;var d=l.getSelection&&l.getSelection();if(d&&d.rangeCount!==0){l=d.anchorNode;var p=d.anchorOffset,v=d.focusNode;d=d.focusOffset;try{l.nodeType,v.nodeType}catch{l=null;break e}var A=0,k=-1,H=-1,he=0,Te=0,Ae=n,Se=null;t:for(;;){for(var Ye;Ae!==l||p!==0&&Ae.nodeType!==3||(k=A+p),Ae!==v||d!==0&&Ae.nodeType!==3||(H=A+d),Ae.nodeType===3&&(A+=Ae.nodeValue.length),(Ye=Ae.firstChild)!==null;)Se=Ae,Ae=Ye;for(;;){if(Ae===n)break t;if(Se===l&&++he===p&&(k=A),Se===v&&++Te===d&&(H=A),(Ye=Ae.nextSibling)!==null)break;Ae=Se,Se=Ae.parentNode}Ae=Ye}l=k===-1||H===-1?null:{start:k,end:H}}else l=null}l=l||{start:0,end:0}}else l=null;for(Nu={focusedElem:n,selectionRange:l},ol=!1,Ze=r;Ze!==null;)if(r=Ze,n=r.child,(r.subtreeFlags&1028)!==0&&n!==null)n.return=r,Ze=n;else for(;Ze!==null;){r=Ze;try{var et=r.alternate;if((r.flags&1024)!==0)switch(r.tag){case 0:case 11:case 15:break;case 1:if(et!==null){var it=et.memoizedProps,gn=et.memoizedState,oe=r.stateNode,Y=oe.getSnapshotBeforeUpdate(r.elementType===r.type?it:qi(r.type,it),gn);oe.__reactInternalSnapshotBeforeUpdate=Y}break;case 3:var fe=r.stateNode.containerInfo;fe.nodeType===1?fe.textContent="":fe.nodeType===9&&fe.documentElement&&fe.removeChild(fe.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ne){hn(r,r.return,Ne)}if(n=r.sibling,n!==null){n.return=r.return,Ze=n;break}Ze=r.return}return et=$m,$m=!1,et}function To(n,r,l){var d=r.updateQueue;if(d=d!==null?d.lastEffect:null,d!==null){var p=d=d.next;do{if((p.tag&n)===n){var v=p.destroy;p.destroy=void 0,v!==void 0&&vd(r,l,v)}p=p.next}while(p!==d)}}function Hl(n,r){if(r=r.updateQueue,r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&n)===n){var d=l.create;l.destroy=d()}l=l.next}while(l!==r)}}function xd(n){var r=n.ref;if(r!==null){var l=n.stateNode;switch(n.tag){case 5:n=l;break;default:n=l}typeof r=="function"?r(n):r.current=n}}function Zm(n){var r=n.alternate;r!==null&&(n.alternate=null,Zm(r)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(r=n.stateNode,r!==null&&(delete r[or],delete r[ho],delete r[Uu],delete r[sx],delete r[ax])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Jm(n){return n.tag===5||n.tag===3||n.tag===4}function Qm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Jm(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function yd(n,r,l){var d=n.tag;if(d===5||d===6)n=n.stateNode,r?l.nodeType===8?l.parentNode.insertBefore(n,r):l.insertBefore(n,r):(l.nodeType===8?(r=l.parentNode,r.insertBefore(n,l)):(r=l,r.appendChild(n)),l=l._reactRootContainer,l!=null||r.onclick!==null||(r.onclick=xl));else if(d!==4&&(n=n.child,n!==null))for(yd(n,r,l),n=n.sibling;n!==null;)yd(n,r,l),n=n.sibling}function Sd(n,r,l){var d=n.tag;if(d===5||d===6)n=n.stateNode,r?l.insertBefore(n,r):l.appendChild(n);else if(d!==4&&(n=n.child,n!==null))for(Sd(n,r,l),n=n.sibling;n!==null;)Sd(n,r,l),n=n.sibling}var Fn=null,Yi=!1;function as(n,r,l){for(l=l.child;l!==null;)eg(n,r,l),l=l.sibling}function eg(n,r,l){if(ne&&typeof ne.onCommitFiberUnmount=="function")try{ne.onCommitFiberUnmount(re,l)}catch{}switch(l.tag){case 5:Wn||ga(l,r);case 6:var d=Fn,p=Yi;Fn=null,as(n,r,l),Fn=d,Yi=p,Fn!==null&&(Yi?(n=Fn,l=l.stateNode,n.nodeType===8?n.parentNode.removeChild(l):n.removeChild(l)):Fn.removeChild(l.stateNode));break;case 18:Fn!==null&&(Yi?(n=Fn,l=l.stateNode,n.nodeType===8?Du(n.parentNode,l):n.nodeType===1&&Du(n,l),to(n)):Du(Fn,l.stateNode));break;case 4:d=Fn,p=Yi,Fn=l.stateNode.containerInfo,Yi=!0,as(n,r,l),Fn=d,Yi=p;break;case 0:case 11:case 14:case 15:if(!Wn&&(d=l.updateQueue,d!==null&&(d=d.lastEffect,d!==null))){p=d=d.next;do{var v=p,A=v.destroy;v=v.tag,A!==void 0&&((v&2)!==0||(v&4)!==0)&&vd(l,r,A),p=p.next}while(p!==d)}as(n,r,l);break;case 1:if(!Wn&&(ga(l,r),d=l.stateNode,typeof d.componentWillUnmount=="function"))try{d.props=l.memoizedProps,d.state=l.memoizedState,d.componentWillUnmount()}catch(k){hn(l,r,k)}as(n,r,l);break;case 21:as(n,r,l);break;case 22:l.mode&1?(Wn=(d=Wn)||l.memoizedState!==null,as(n,r,l),Wn=d):as(n,r,l);break;default:as(n,r,l)}}function tg(n){var r=n.updateQueue;if(r!==null){n.updateQueue=null;var l=n.stateNode;l===null&&(l=n.stateNode=new Mx),r.forEach(function(d){var p=Lx.bind(null,n,d);l.has(d)||(l.add(d),d.then(p,p))})}}function Ki(n,r){var l=r.deletions;if(l!==null)for(var d=0;d<l.length;d++){var p=l[d];try{var v=n,A=r,k=A;e:for(;k!==null;){switch(k.tag){case 5:Fn=k.stateNode,Yi=!1;break e;case 3:Fn=k.stateNode.containerInfo,Yi=!0;break e;case 4:Fn=k.stateNode.containerInfo,Yi=!0;break e}k=k.return}if(Fn===null)throw Error(t(160));eg(v,A,p),Fn=null,Yi=!1;var H=p.alternate;H!==null&&(H.return=null),p.return=null}catch(he){hn(p,r,he)}}if(r.subtreeFlags&12854)for(r=r.child;r!==null;)ng(r,n),r=r.sibling}function ng(n,r){var l=n.alternate,d=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ki(r,n),ur(n),d&4){try{To(3,n,n.return),Hl(3,n)}catch(it){hn(n,n.return,it)}try{To(5,n,n.return)}catch(it){hn(n,n.return,it)}}break;case 1:Ki(r,n),ur(n),d&512&&l!==null&&ga(l,l.return);break;case 5:if(Ki(r,n),ur(n),d&512&&l!==null&&ga(l,l.return),n.flags&32){var p=n.stateNode;try{pe(p,"")}catch(it){hn(n,n.return,it)}}if(d&4&&(p=n.stateNode,p!=null)){var v=n.memoizedProps,A=l!==null?l.memoizedProps:v,k=n.type,H=n.updateQueue;if(n.updateQueue=null,H!==null)try{k==="input"&&v.type==="radio"&&v.name!=null&&Ve(p,v),Ue(k,A);var he=Ue(k,v);for(A=0;A<H.length;A+=2){var Te=H[A],Ae=H[A+1];Te==="style"?ve(p,Ae):Te==="dangerouslySetInnerHTML"?de(p,Ae):Te==="children"?pe(p,Ae):B(p,Te,Ae,he)}switch(k){case"input":nt(p,v);break;case"textarea":sn(p,v);break;case"select":var Se=p._wrapperState.wasMultiple;p._wrapperState.wasMultiple=!!v.multiple;var Ye=v.value;Ye!=null?ut(p,!!v.multiple,Ye,!1):Se!==!!v.multiple&&(v.defaultValue!=null?ut(p,!!v.multiple,v.defaultValue,!0):ut(p,!!v.multiple,v.multiple?[]:"",!1))}p[ho]=v}catch(it){hn(n,n.return,it)}}break;case 6:if(Ki(r,n),ur(n),d&4){if(n.stateNode===null)throw Error(t(162));p=n.stateNode,v=n.memoizedProps;try{p.nodeValue=v}catch(it){hn(n,n.return,it)}}break;case 3:if(Ki(r,n),ur(n),d&4&&l!==null&&l.memoizedState.isDehydrated)try{to(r.containerInfo)}catch(it){hn(n,n.return,it)}break;case 4:Ki(r,n),ur(n);break;case 13:Ki(r,n),ur(n),p=n.child,p.flags&8192&&(v=p.memoizedState!==null,p.stateNode.isHidden=v,!v||p.alternate!==null&&p.alternate.memoizedState!==null||(Td=st())),d&4&&tg(n);break;case 22:if(Te=l!==null&&l.memoizedState!==null,n.mode&1?(Wn=(he=Wn)||Te,Ki(r,n),Wn=he):Ki(r,n),ur(n),d&8192){if(he=n.memoizedState!==null,(n.stateNode.isHidden=he)&&!Te&&(n.mode&1)!==0)for(Ze=n,Te=n.child;Te!==null;){for(Ae=Ze=Te;Ze!==null;){switch(Se=Ze,Ye=Se.child,Se.tag){case 0:case 11:case 14:case 15:To(4,Se,Se.return);break;case 1:ga(Se,Se.return);var et=Se.stateNode;if(typeof et.componentWillUnmount=="function"){d=Se,l=Se.return;try{r=d,et.props=r.memoizedProps,et.state=r.memoizedState,et.componentWillUnmount()}catch(it){hn(d,l,it)}}break;case 5:ga(Se,Se.return);break;case 22:if(Se.memoizedState!==null){sg(Ae);continue}}Ye!==null?(Ye.return=Se,Ze=Ye):sg(Ae)}Te=Te.sibling}e:for(Te=null,Ae=n;;){if(Ae.tag===5){if(Te===null){Te=Ae;try{p=Ae.stateNode,he?(v=p.style,typeof v.setProperty=="function"?v.setProperty("display","none","important"):v.display="none"):(k=Ae.stateNode,H=Ae.memoizedProps.style,A=H!=null&&H.hasOwnProperty("display")?H.display:null,k.style.display=me("display",A))}catch(it){hn(n,n.return,it)}}}else if(Ae.tag===6){if(Te===null)try{Ae.stateNode.nodeValue=he?"":Ae.memoizedProps}catch(it){hn(n,n.return,it)}}else if((Ae.tag!==22&&Ae.tag!==23||Ae.memoizedState===null||Ae===n)&&Ae.child!==null){Ae.child.return=Ae,Ae=Ae.child;continue}if(Ae===n)break e;for(;Ae.sibling===null;){if(Ae.return===null||Ae.return===n)break e;Te===Ae&&(Te=null),Ae=Ae.return}Te===Ae&&(Te=null),Ae.sibling.return=Ae.return,Ae=Ae.sibling}}break;case 19:Ki(r,n),ur(n),d&4&&tg(n);break;case 21:break;default:Ki(r,n),ur(n)}}function ur(n){var r=n.flags;if(r&2){try{e:{for(var l=n.return;l!==null;){if(Jm(l)){var d=l;break e}l=l.return}throw Error(t(160))}switch(d.tag){case 5:var p=d.stateNode;d.flags&32&&(pe(p,""),d.flags&=-33);var v=Qm(n);Sd(n,v,p);break;case 3:case 4:var A=d.stateNode.containerInfo,k=Qm(n);yd(n,k,A);break;default:throw Error(t(161))}}catch(H){hn(n,n.return,H)}n.flags&=-3}r&4096&&(n.flags&=-4097)}function Tx(n,r,l){Ze=n,ig(n)}function ig(n,r,l){for(var d=(n.mode&1)!==0;Ze!==null;){var p=Ze,v=p.child;if(p.tag===22&&d){var A=p.memoizedState!==null||Vl;if(!A){var k=p.alternate,H=k!==null&&k.memoizedState!==null||Wn;k=Vl;var he=Wn;if(Vl=A,(Wn=H)&&!he)for(Ze=p;Ze!==null;)A=Ze,H=A.child,A.tag===22&&A.memoizedState!==null?ag(p):H!==null?(H.return=A,Ze=H):ag(p);for(;v!==null;)Ze=v,ig(v),v=v.sibling;Ze=p,Vl=k,Wn=he}rg(n)}else(p.subtreeFlags&8772)!==0&&v!==null?(v.return=p,Ze=v):rg(n)}}function rg(n){for(;Ze!==null;){var r=Ze;if((r.flags&8772)!==0){var l=r.alternate;try{if((r.flags&8772)!==0)switch(r.tag){case 0:case 11:case 15:Wn||Hl(5,r);break;case 1:var d=r.stateNode;if(r.flags&4&&!Wn)if(l===null)d.componentDidMount();else{var p=r.elementType===r.type?l.memoizedProps:qi(r.type,l.memoizedProps);d.componentDidUpdate(p,l.memoizedState,d.__reactInternalSnapshotBeforeUpdate)}var v=r.updateQueue;v!==null&&sm(r,v,d);break;case 3:var A=r.updateQueue;if(A!==null){if(l=null,r.child!==null)switch(r.child.tag){case 5:l=r.child.stateNode;break;case 1:l=r.child.stateNode}sm(r,A,l)}break;case 5:var k=r.stateNode;if(l===null&&r.flags&4){l=k;var H=r.memoizedProps;switch(r.type){case"button":case"input":case"select":case"textarea":H.autoFocus&&l.focus();break;case"img":H.src&&(l.src=H.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(r.memoizedState===null){var he=r.alternate;if(he!==null){var Te=he.memoizedState;if(Te!==null){var Ae=Te.dehydrated;Ae!==null&&to(Ae)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Wn||r.flags&512&&xd(r)}catch(Se){hn(r,r.return,Se)}}if(r===n){Ze=null;break}if(l=r.sibling,l!==null){l.return=r.return,Ze=l;break}Ze=r.return}}function sg(n){for(;Ze!==null;){var r=Ze;if(r===n){Ze=null;break}var l=r.sibling;if(l!==null){l.return=r.return,Ze=l;break}Ze=r.return}}function ag(n){for(;Ze!==null;){var r=Ze;try{switch(r.tag){case 0:case 11:case 15:var l=r.return;try{Hl(4,r)}catch(H){hn(r,l,H)}break;case 1:var d=r.stateNode;if(typeof d.componentDidMount=="function"){var p=r.return;try{d.componentDidMount()}catch(H){hn(r,p,H)}}var v=r.return;try{xd(r)}catch(H){hn(r,v,H)}break;case 5:var A=r.return;try{xd(r)}catch(H){hn(r,A,H)}}}catch(H){hn(r,r.return,H)}if(r===n){Ze=null;break}var k=r.sibling;if(k!==null){k.return=r.return,Ze=k;break}Ze=r.return}}var wx=Math.ceil,Gl=P.ReactCurrentDispatcher,Md=P.ReactCurrentOwner,Li=P.ReactCurrentBatchConfig,zt=0,In=null,Sn=null,On=0,_i=0,_a=ts(0),wn=0,wo=null,Is=0,Wl=0,Ed=0,bo=null,li=null,Td=0,va=1/0,Ur=null,Xl=!1,wd=null,os=null,jl=!1,ls=null,ql=0,Ao=0,bd=null,Yl=-1,Kl=0;function Qn(){return(zt&6)!==0?st():Yl!==-1?Yl:Yl=st()}function cs(n){return(n.mode&1)===0?1:(zt&2)!==0&&On!==0?On&-On:lx.transition!==null?(Kl===0&&(Kl=En()),Kl):(n=Tt,n!==0||(n=window.event,n=n===void 0?16:lp(n.type)),n)}function $i(n,r,l,d){if(50<Ao)throw Ao=0,bd=null,Error(t(185));mn(n,l,d),((zt&2)===0||n!==In)&&(n===In&&((zt&2)===0&&(Wl|=l),wn===4&&us(n,On)),ci(n,d),l===1&&zt===0&&(r.mode&1)===0&&(va=st()+500,El&&is()))}function ci(n,r){var l=n.callbackNode;Zt(n,r);var d=Nt(n,n===In?On:0);if(d===0)l!==null&&Zn(l),n.callbackNode=null,n.callbackPriority=0;else if(r=d&-d,n.callbackPriority!==r){if(l!=null&&Zn(l),r===1)n.tag===0?ox(lg.bind(null,n)):qp(lg.bind(null,n)),ix(function(){(zt&6)===0&&is()}),l=null;else{switch(Vi(d)){case 1:l=yn;break;case 4:l=Bn;break;case 16:l=b;break;case 536870912:l=ue;break;default:l=b}l=gg(l,og.bind(null,n))}n.callbackPriority=r,n.callbackNode=l}}function og(n,r){if(Yl=-1,Kl=0,(zt&6)!==0)throw Error(t(327));var l=n.callbackNode;if(xa()&&n.callbackNode!==l)return null;var d=Nt(n,n===In?On:0);if(d===0)return null;if((d&30)!==0||(d&n.expiredLanes)!==0||r)r=$l(n,d);else{r=d;var p=zt;zt|=2;var v=ug();(In!==n||On!==r)&&(Ur=null,va=st()+500,Us(n,r));do try{Rx();break}catch(k){cg(n,k)}while(!0);Wu(),Gl.current=v,zt=p,Sn!==null?r=0:(In=null,On=0,r=wn)}if(r!==0){if(r===2&&(p=Wt(n),p!==0&&(d=p,r=Ad(n,p))),r===1)throw l=wo,Us(n,0),us(n,d),ci(n,st()),l;if(r===6)us(n,d);else{if(p=n.current.alternate,(d&30)===0&&!bx(p)&&(r=$l(n,d),r===2&&(v=Wt(n),v!==0&&(d=v,r=Ad(n,v))),r===1))throw l=wo,Us(n,0),us(n,d),ci(n,st()),l;switch(n.finishedWork=p,n.finishedLanes=d,r){case 0:case 1:throw Error(t(345));case 2:Fs(n,li,Ur);break;case 3:if(us(n,d),(d&130023424)===d&&(r=Td+500-st(),10<r)){if(Nt(n,0)!==0)break;if(p=n.suspendedLanes,(p&d)!==d){Qn(),n.pingedLanes|=n.suspendedLanes&p;break}n.timeoutHandle=Iu(Fs.bind(null,n,li,Ur),r);break}Fs(n,li,Ur);break;case 4:if(us(n,d),(d&4194240)===d)break;for(r=n.eventTimes,p=-1;0<d;){var A=31-ge(d);v=1<<A,A=r[A],A>p&&(p=A),d&=~v}if(d=p,d=st()-d,d=(120>d?120:480>d?480:1080>d?1080:1920>d?1920:3e3>d?3e3:4320>d?4320:1960*wx(d/1960))-d,10<d){n.timeoutHandle=Iu(Fs.bind(null,n,li,Ur),d);break}Fs(n,li,Ur);break;case 5:Fs(n,li,Ur);break;default:throw Error(t(329))}}}return ci(n,st()),n.callbackNode===l?og.bind(null,n):null}function Ad(n,r){var l=bo;return n.current.memoizedState.isDehydrated&&(Us(n,r).flags|=256),n=$l(n,r),n!==2&&(r=li,li=l,r!==null&&Rd(r)),n}function Rd(n){li===null?li=n:li.push.apply(li,n)}function bx(n){for(var r=n;;){if(r.flags&16384){var l=r.updateQueue;if(l!==null&&(l=l.stores,l!==null))for(var d=0;d<l.length;d++){var p=l[d],v=p.getSnapshot;p=p.value;try{if(!Xi(v(),p))return!1}catch{return!1}}}if(l=r.child,r.subtreeFlags&16384&&l!==null)l.return=r,r=l;else{if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return!0;r=r.return}r.sibling.return=r.return,r=r.sibling}}return!0}function us(n,r){for(r&=~Ed,r&=~Wl,n.suspendedLanes|=r,n.pingedLanes&=~r,n=n.expirationTimes;0<r;){var l=31-ge(r),d=1<<l;n[l]=-1,r&=~d}}function lg(n){if((zt&6)!==0)throw Error(t(327));xa();var r=Nt(n,0);if((r&1)===0)return ci(n,st()),null;var l=$l(n,r);if(n.tag!==0&&l===2){var d=Wt(n);d!==0&&(r=d,l=Ad(n,d))}if(l===1)throw l=wo,Us(n,0),us(n,r),ci(n,st()),l;if(l===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=r,Fs(n,li,Ur),ci(n,st()),null}function Cd(n,r){var l=zt;zt|=1;try{return n(r)}finally{zt=l,zt===0&&(va=st()+500,El&&is())}}function Ds(n){ls!==null&&ls.tag===0&&(zt&6)===0&&xa();var r=zt;zt|=1;var l=Li.transition,d=Tt;try{if(Li.transition=null,Tt=1,n)return n()}finally{Tt=d,Li.transition=l,zt=r,(zt&6)===0&&is()}}function Pd(){_i=_a.current,nn(_a)}function Us(n,r){n.finishedWork=null,n.finishedLanes=0;var l=n.timeoutHandle;if(l!==-1&&(n.timeoutHandle=-1,nx(l)),Sn!==null)for(l=Sn.return;l!==null;){var d=l;switch(Bu(d),d.tag){case 1:d=d.type.childContextTypes,d!=null&&Sl();break;case 3:pa(),nn(si),nn(Vn),Ju();break;case 5:$u(d);break;case 4:pa();break;case 13:nn(cn);break;case 19:nn(cn);break;case 10:Xu(d.type._context);break;case 22:case 23:Pd()}l=l.return}if(In=n,Sn=n=ds(n.current,null),On=_i=r,wn=0,wo=null,Ed=Wl=Is=0,li=bo=null,Ps!==null){for(r=0;r<Ps.length;r++)if(l=Ps[r],d=l.interleaved,d!==null){l.interleaved=null;var p=d.next,v=l.pending;if(v!==null){var A=v.next;v.next=p,d.next=A}l.pending=d}Ps=null}return n}function cg(n,r){do{var l=Sn;try{if(Wu(),Il.current=Ol,Dl){for(var d=un.memoizedState;d!==null;){var p=d.queue;p!==null&&(p.pending=null),d=d.next}Dl=!1}if(Ls=0,Ln=Tn=un=null,xo=!1,yo=0,Md.current=null,l===null||l.return===null){wn=1,wo=r,Sn=null;break}e:{var v=n,A=l.return,k=l,H=r;if(r=On,k.flags|=32768,H!==null&&typeof H=="object"&&typeof H.then=="function"){var he=H,Te=k,Ae=Te.tag;if((Te.mode&1)===0&&(Ae===0||Ae===11||Ae===15)){var Se=Te.alternate;Se?(Te.updateQueue=Se.updateQueue,Te.memoizedState=Se.memoizedState,Te.lanes=Se.lanes):(Te.updateQueue=null,Te.memoizedState=null)}var Ye=Dm(A);if(Ye!==null){Ye.flags&=-257,Um(Ye,A,k,v,r),Ye.mode&1&&Im(v,he,r),r=Ye,H=he;var et=r.updateQueue;if(et===null){var it=new Set;it.add(H),r.updateQueue=it}else et.add(H);break e}else{if((r&1)===0){Im(v,he,r),Nd();break e}H=Error(t(426))}}else if(ln&&k.mode&1){var gn=Dm(A);if(gn!==null){(gn.flags&65536)===0&&(gn.flags|=256),Um(gn,A,k,v,r),Hu(ma(H,k));break e}}v=H=ma(H,k),wn!==4&&(wn=2),bo===null?bo=[v]:bo.push(v),v=A;do{switch(v.tag){case 3:v.flags|=65536,r&=-r,v.lanes|=r;var oe=Nm(v,H,r);rm(v,oe);break e;case 1:k=H;var Y=v.type,fe=v.stateNode;if((v.flags&128)===0&&(typeof Y.getDerivedStateFromError=="function"||fe!==null&&typeof fe.componentDidCatch=="function"&&(os===null||!os.has(fe)))){v.flags|=65536,r&=-r,v.lanes|=r;var Ne=Lm(v,k,r);rm(v,Ne);break e}}v=v.return}while(v!==null)}fg(l)}catch(at){r=at,Sn===l&&l!==null&&(Sn=l=l.return);continue}break}while(!0)}function ug(){var n=Gl.current;return Gl.current=Ol,n===null?Ol:n}function Nd(){(wn===0||wn===3||wn===2)&&(wn=4),In===null||(Is&268435455)===0&&(Wl&268435455)===0||us(In,On)}function $l(n,r){var l=zt;zt|=2;var d=ug();(In!==n||On!==r)&&(Ur=null,Us(n,r));do try{Ax();break}catch(p){cg(n,p)}while(!0);if(Wu(),zt=l,Gl.current=d,Sn!==null)throw Error(t(261));return In=null,On=0,wn}function Ax(){for(;Sn!==null;)dg(Sn)}function Rx(){for(;Sn!==null&&!bi();)dg(Sn)}function dg(n){var r=mg(n.alternate,n,_i);n.memoizedProps=n.pendingProps,r===null?fg(n):Sn=r,Md.current=null}function fg(n){var r=n;do{var l=r.alternate;if(n=r.return,(r.flags&32768)===0){if(l=yx(l,r,_i),l!==null){Sn=l;return}}else{if(l=Sx(l,r),l!==null){l.flags&=32767,Sn=l;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{wn=6,Sn=null;return}}if(r=r.sibling,r!==null){Sn=r;return}Sn=r=n}while(r!==null);wn===0&&(wn=5)}function Fs(n,r,l){var d=Tt,p=Li.transition;try{Li.transition=null,Tt=1,Cx(n,r,l,d)}finally{Li.transition=p,Tt=d}return null}function Cx(n,r,l,d){do xa();while(ls!==null);if((zt&6)!==0)throw Error(t(327));l=n.finishedWork;var p=n.finishedLanes;if(l===null)return null;if(n.finishedWork=null,n.finishedLanes=0,l===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var v=l.lanes|l.childLanes;if(Bt(n,v),n===In&&(Sn=In=null,On=0),(l.subtreeFlags&2064)===0&&(l.flags&2064)===0||jl||(jl=!0,gg(b,function(){return xa(),null})),v=(l.flags&15990)!==0,(l.subtreeFlags&15990)!==0||v){v=Li.transition,Li.transition=null;var A=Tt;Tt=1;var k=zt;zt|=4,Md.current=null,Ex(n,l),ng(l,n),Kv(Nu),ol=!!Pu,Nu=Pu=null,n.current=l,Tx(l),hi(),zt=k,Tt=A,Li.transition=v}else n.current=l;if(jl&&(jl=!1,ls=n,ql=p),v=n.pendingLanes,v===0&&(os=null),Ee(l.stateNode),ci(n,st()),r!==null)for(d=n.onRecoverableError,l=0;l<r.length;l++)p=r[l],d(p.value,{componentStack:p.stack,digest:p.digest});if(Xl)throw Xl=!1,n=wd,wd=null,n;return(ql&1)!==0&&n.tag!==0&&xa(),v=n.pendingLanes,(v&1)!==0?n===bd?Ao++:(Ao=0,bd=n):Ao=0,is(),null}function xa(){if(ls!==null){var n=Vi(ql),r=Li.transition,l=Tt;try{if(Li.transition=null,Tt=16>n?16:n,ls===null)var d=!1;else{if(n=ls,ls=null,ql=0,(zt&6)!==0)throw Error(t(331));var p=zt;for(zt|=4,Ze=n.current;Ze!==null;){var v=Ze,A=v.child;if((Ze.flags&16)!==0){var k=v.deletions;if(k!==null){for(var H=0;H<k.length;H++){var he=k[H];for(Ze=he;Ze!==null;){var Te=Ze;switch(Te.tag){case 0:case 11:case 15:To(8,Te,v)}var Ae=Te.child;if(Ae!==null)Ae.return=Te,Ze=Ae;else for(;Ze!==null;){Te=Ze;var Se=Te.sibling,Ye=Te.return;if(Zm(Te),Te===he){Ze=null;break}if(Se!==null){Se.return=Ye,Ze=Se;break}Ze=Ye}}}var et=v.alternate;if(et!==null){var it=et.child;if(it!==null){et.child=null;do{var gn=it.sibling;it.sibling=null,it=gn}while(it!==null)}}Ze=v}}if((v.subtreeFlags&2064)!==0&&A!==null)A.return=v,Ze=A;else e:for(;Ze!==null;){if(v=Ze,(v.flags&2048)!==0)switch(v.tag){case 0:case 11:case 15:To(9,v,v.return)}var oe=v.sibling;if(oe!==null){oe.return=v.return,Ze=oe;break e}Ze=v.return}}var Y=n.current;for(Ze=Y;Ze!==null;){A=Ze;var fe=A.child;if((A.subtreeFlags&2064)!==0&&fe!==null)fe.return=A,Ze=fe;else e:for(A=Y;Ze!==null;){if(k=Ze,(k.flags&2048)!==0)try{switch(k.tag){case 0:case 11:case 15:Hl(9,k)}}catch(at){hn(k,k.return,at)}if(k===A){Ze=null;break e}var Ne=k.sibling;if(Ne!==null){Ne.return=k.return,Ze=Ne;break e}Ze=k.return}}if(zt=p,is(),ne&&typeof ne.onPostCommitFiberRoot=="function")try{ne.onPostCommitFiberRoot(re,n)}catch{}d=!0}return d}finally{Tt=l,Li.transition=r}}return!1}function hg(n,r,l){r=ma(l,r),r=Nm(n,r,1),n=ss(n,r,1),r=Qn(),n!==null&&(mn(n,1,r),ci(n,r))}function hn(n,r,l){if(n.tag===3)hg(n,n,l);else for(;r!==null;){if(r.tag===3){hg(r,n,l);break}else if(r.tag===1){var d=r.stateNode;if(typeof r.type.getDerivedStateFromError=="function"||typeof d.componentDidCatch=="function"&&(os===null||!os.has(d))){n=ma(l,n),n=Lm(r,n,1),r=ss(r,n,1),n=Qn(),r!==null&&(mn(r,1,n),ci(r,n));break}}r=r.return}}function Px(n,r,l){var d=n.pingCache;d!==null&&d.delete(r),r=Qn(),n.pingedLanes|=n.suspendedLanes&l,In===n&&(On&l)===l&&(wn===4||wn===3&&(On&130023424)===On&&500>st()-Td?Us(n,0):Ed|=l),ci(n,r)}function pg(n,r){r===0&&((n.mode&1)===0?r=1:(r=_t,_t<<=1,(_t&130023424)===0&&(_t=4194304)));var l=Qn();n=Lr(n,r),n!==null&&(mn(n,r,l),ci(n,l))}function Nx(n){var r=n.memoizedState,l=0;r!==null&&(l=r.retryLane),pg(n,l)}function Lx(n,r){var l=0;switch(n.tag){case 13:var d=n.stateNode,p=n.memoizedState;p!==null&&(l=p.retryLane);break;case 19:d=n.stateNode;break;default:throw Error(t(314))}d!==null&&d.delete(r),pg(n,l)}var mg;mg=function(n,r,l){if(n!==null)if(n.memoizedProps!==r.pendingProps||si.current)oi=!0;else{if((n.lanes&l)===0&&(r.flags&128)===0)return oi=!1,xx(n,r,l);oi=(n.flags&131072)!==0}else oi=!1,ln&&(r.flags&1048576)!==0&&Yp(r,wl,r.index);switch(r.lanes=0,r.tag){case 2:var d=r.type;zl(n,r),n=r.pendingProps;var p=oa(r,Vn.current);ha(r,l),p=td(null,r,d,n,p,l);var v=nd();return r.flags|=1,typeof p=="object"&&p!==null&&typeof p.render=="function"&&p.$$typeof===void 0?(r.tag=1,r.memoizedState=null,r.updateQueue=null,ai(d)?(v=!0,Ml(r)):v=!1,r.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,Yu(r),p.updater=kl,r.stateNode=p,p._reactInternals=r,ld(r,d,n,l),r=fd(null,r,d,!0,v,l)):(r.tag=0,ln&&v&&ku(r),Jn(null,r,p,l),r=r.child),r;case 16:d=r.elementType;e:{switch(zl(n,r),n=r.pendingProps,p=d._init,d=p(d._payload),r.type=d,p=r.tag=Dx(d),n=qi(d,n),p){case 0:r=dd(null,r,d,n,l);break e;case 1:r=Vm(null,r,d,n,l);break e;case 11:r=Fm(null,r,d,n,l);break e;case 14:r=Om(null,r,d,qi(d.type,n),l);break e}throw Error(t(306,d,""))}return r;case 0:return d=r.type,p=r.pendingProps,p=r.elementType===d?p:qi(d,p),dd(n,r,d,p,l);case 1:return d=r.type,p=r.pendingProps,p=r.elementType===d?p:qi(d,p),Vm(n,r,d,p,l);case 3:e:{if(Hm(r),n===null)throw Error(t(387));d=r.pendingProps,v=r.memoizedState,p=v.element,im(n,r),Nl(r,d,null,l);var A=r.memoizedState;if(d=A.element,v.isDehydrated)if(v={element:d,isDehydrated:!1,cache:A.cache,pendingSuspenseBoundaries:A.pendingSuspenseBoundaries,transitions:A.transitions},r.updateQueue.baseState=v,r.memoizedState=v,r.flags&256){p=ma(Error(t(423)),r),r=Gm(n,r,d,l,p);break e}else if(d!==p){p=ma(Error(t(424)),r),r=Gm(n,r,d,l,p);break e}else for(gi=es(r.stateNode.containerInfo.firstChild),mi=r,ln=!0,ji=null,l=tm(r,null,d,l),r.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling;else{if(ua(),d===p){r=Dr(n,r,l);break e}Jn(n,r,d,l)}r=r.child}return r;case 5:return am(r),n===null&&Vu(r),d=r.type,p=r.pendingProps,v=n!==null?n.memoizedProps:null,A=p.children,Lu(d,p)?A=null:v!==null&&Lu(d,v)&&(r.flags|=32),zm(n,r),Jn(n,r,A,l),r.child;case 6:return n===null&&Vu(r),null;case 13:return Wm(n,r,l);case 4:return Ku(r,r.stateNode.containerInfo),d=r.pendingProps,n===null?r.child=da(r,null,d,l):Jn(n,r,d,l),r.child;case 11:return d=r.type,p=r.pendingProps,p=r.elementType===d?p:qi(d,p),Fm(n,r,d,p,l);case 7:return Jn(n,r,r.pendingProps,l),r.child;case 8:return Jn(n,r,r.pendingProps.children,l),r.child;case 12:return Jn(n,r,r.pendingProps.children,l),r.child;case 10:e:{if(d=r.type._context,p=r.pendingProps,v=r.memoizedProps,A=p.value,Qt(Rl,d._currentValue),d._currentValue=A,v!==null)if(Xi(v.value,A)){if(v.children===p.children&&!si.current){r=Dr(n,r,l);break e}}else for(v=r.child,v!==null&&(v.return=r);v!==null;){var k=v.dependencies;if(k!==null){A=v.child;for(var H=k.firstContext;H!==null;){if(H.context===d){if(v.tag===1){H=Ir(-1,l&-l),H.tag=2;var he=v.updateQueue;if(he!==null){he=he.shared;var Te=he.pending;Te===null?H.next=H:(H.next=Te.next,Te.next=H),he.pending=H}}v.lanes|=l,H=v.alternate,H!==null&&(H.lanes|=l),ju(v.return,l,r),k.lanes|=l;break}H=H.next}}else if(v.tag===10)A=v.type===r.type?null:v.child;else if(v.tag===18){if(A=v.return,A===null)throw Error(t(341));A.lanes|=l,k=A.alternate,k!==null&&(k.lanes|=l),ju(A,l,r),A=v.sibling}else A=v.child;if(A!==null)A.return=v;else for(A=v;A!==null;){if(A===r){A=null;break}if(v=A.sibling,v!==null){v.return=A.return,A=v;break}A=A.return}v=A}Jn(n,r,p.children,l),r=r.child}return r;case 9:return p=r.type,d=r.pendingProps.children,ha(r,l),p=Pi(p),d=d(p),r.flags|=1,Jn(n,r,d,l),r.child;case 14:return d=r.type,p=qi(d,r.pendingProps),p=qi(d.type,p),Om(n,r,d,p,l);case 15:return km(n,r,r.type,r.pendingProps,l);case 17:return d=r.type,p=r.pendingProps,p=r.elementType===d?p:qi(d,p),zl(n,r),r.tag=1,ai(d)?(n=!0,Ml(r)):n=!1,ha(r,l),Cm(r,d,p),ld(r,d,p,l),fd(null,r,d,!0,n,l);case 19:return jm(n,r,l);case 22:return Bm(n,r,l)}throw Error(t(156,r.tag))};function gg(n,r){return Nn(n,r)}function Ix(n,r,l,d){this.tag=n,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=r,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=d,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ii(n,r,l,d){return new Ix(n,r,l,d)}function Ld(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Dx(n){if(typeof n=="function")return Ld(n)?1:0;if(n!=null){if(n=n.$$typeof,n===se)return 11;if(n===V)return 14}return 2}function ds(n,r){var l=n.alternate;return l===null?(l=Ii(n.tag,r,n.key,n.mode),l.elementType=n.elementType,l.type=n.type,l.stateNode=n.stateNode,l.alternate=n,n.alternate=l):(l.pendingProps=r,l.type=n.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=n.flags&14680064,l.childLanes=n.childLanes,l.lanes=n.lanes,l.child=n.child,l.memoizedProps=n.memoizedProps,l.memoizedState=n.memoizedState,l.updateQueue=n.updateQueue,r=n.dependencies,l.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext},l.sibling=n.sibling,l.index=n.index,l.ref=n.ref,l}function Zl(n,r,l,d,p,v){var A=2;if(d=n,typeof n=="function")Ld(n)&&(A=1);else if(typeof n=="string")A=5;else e:switch(n){case U:return Os(l.children,p,v,r);case T:A=8,p|=8;break;case D:return n=Ii(12,l,r,p|2),n.elementType=D,n.lanes=v,n;case le:return n=Ii(13,l,r,p),n.elementType=le,n.lanes=v,n;case Q:return n=Ii(19,l,r,p),n.elementType=Q,n.lanes=v,n;case K:return Jl(l,p,v,r);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case X:A=10;break e;case J:A=9;break e;case se:A=11;break e;case V:A=14;break e;case W:A=16,d=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return r=Ii(A,l,r,p),r.elementType=n,r.type=d,r.lanes=v,r}function Os(n,r,l,d){return n=Ii(7,n,d,r),n.lanes=l,n}function Jl(n,r,l,d){return n=Ii(22,n,d,r),n.elementType=K,n.lanes=l,n.stateNode={isHidden:!1},n}function Id(n,r,l){return n=Ii(6,n,null,r),n.lanes=l,n}function Dd(n,r,l){return r=Ii(4,n.children!==null?n.children:[],n.key,r),r.lanes=l,r.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},r}function Ux(n,r,l,d,p){this.tag=r,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=qe(0),this.expirationTimes=qe(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=qe(0),this.identifierPrefix=d,this.onRecoverableError=p,this.mutableSourceEagerHydrationData=null}function Ud(n,r,l,d,p,v,A,k,H){return n=new Ux(n,r,l,k,H),r===1?(r=1,v===!0&&(r|=8)):r=0,v=Ii(3,null,null,r),n.current=v,v.stateNode=n,v.memoizedState={element:d,isDehydrated:l,cache:null,transitions:null,pendingSuspenseBoundaries:null},Yu(v),n}function Fx(n,r,l){var d=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:C,key:d==null?null:""+d,children:n,containerInfo:r,implementation:l}}function _g(n){if(!n)return ns;n=n._reactInternals;e:{if(ft(n)!==n||n.tag!==1)throw Error(t(170));var r=n;do{switch(r.tag){case 3:r=r.stateNode.context;break e;case 1:if(ai(r.type)){r=r.stateNode.__reactInternalMemoizedMergedChildContext;break e}}r=r.return}while(r!==null);throw Error(t(171))}if(n.tag===1){var l=n.type;if(ai(l))return Xp(n,l,r)}return r}function vg(n,r,l,d,p,v,A,k,H){return n=Ud(l,d,!0,n,p,v,A,k,H),n.context=_g(null),l=n.current,d=Qn(),p=cs(l),v=Ir(d,p),v.callback=r??null,ss(l,v,p),n.current.lanes=p,mn(n,p,d),ci(n,d),n}function Ql(n,r,l,d){var p=r.current,v=Qn(),A=cs(p);return l=_g(l),r.context===null?r.context=l:r.pendingContext=l,r=Ir(v,A),r.payload={element:n},d=d===void 0?null:d,d!==null&&(r.callback=d),n=ss(p,r,A),n!==null&&($i(n,p,A,v),Pl(n,p,A)),A}function ec(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function xg(n,r){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var l=n.retryLane;n.retryLane=l!==0&&l<r?l:r}}function Fd(n,r){xg(n,r),(n=n.alternate)&&xg(n,r)}function Ox(){return null}var yg=typeof reportError=="function"?reportError:function(n){console.error(n)};function Od(n){this._internalRoot=n}tc.prototype.render=Od.prototype.render=function(n){var r=this._internalRoot;if(r===null)throw Error(t(409));Ql(n,r,null,null)},tc.prototype.unmount=Od.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var r=n.containerInfo;Ds(function(){Ql(null,n,null,null)}),r[Rr]=null}};function tc(n){this._internalRoot=n}tc.prototype.unstable_scheduleHydration=function(n){if(n){var r=Hi();n={blockedOn:null,target:n,priority:r};for(var l=0;l<Zr.length&&r!==0&&r<Zr[l].priority;l++);Zr.splice(l,0,n),l===0&&ap(n)}};function kd(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function nc(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Sg(){}function kx(n,r,l,d,p){if(p){if(typeof d=="function"){var v=d;d=function(){var he=ec(A);v.call(he)}}var A=vg(r,d,n,0,null,!1,!1,"",Sg);return n._reactRootContainer=A,n[Rr]=A.current,uo(n.nodeType===8?n.parentNode:n),Ds(),A}for(;p=n.lastChild;)n.removeChild(p);if(typeof d=="function"){var k=d;d=function(){var he=ec(H);k.call(he)}}var H=Ud(n,0,!1,null,null,!1,!1,"",Sg);return n._reactRootContainer=H,n[Rr]=H.current,uo(n.nodeType===8?n.parentNode:n),Ds(function(){Ql(r,H,l,d)}),H}function ic(n,r,l,d,p){var v=l._reactRootContainer;if(v){var A=v;if(typeof p=="function"){var k=p;p=function(){var H=ec(A);k.call(H)}}Ql(r,A,n,p)}else A=kx(l,r,n,p,d);return ec(A)}Ar=function(n){switch(n.tag){case 3:var r=n.stateNode;if(r.current.memoizedState.isDehydrated){var l=je(r.pendingLanes);l!==0&&(zn(r,l|1),ci(r,st()),(zt&6)===0&&(va=st()+500,is()))}break;case 13:Ds(function(){var d=Lr(n,1);if(d!==null){var p=Qn();$i(d,n,1,p)}}),Fd(n,1)}},Ht=function(n){if(n.tag===13){var r=Lr(n,134217728);if(r!==null){var l=Qn();$i(r,n,134217728,l)}Fd(n,134217728)}},on=function(n){if(n.tag===13){var r=cs(n),l=Lr(n,r);if(l!==null){var d=Qn();$i(l,n,r,d)}Fd(n,r)}},Hi=function(){return Tt},jt=function(n,r){var l=Tt;try{return Tt=n,r()}finally{Tt=l}},lt=function(n,r,l){switch(r){case"input":if(nt(n,l),r=l.name,l.type==="radio"&&r!=null){for(l=n;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll("input[name="+JSON.stringify(""+r)+'][type="radio"]'),r=0;r<l.length;r++){var d=l[r];if(d!==n&&d.form===n.form){var p=yl(d);if(!p)throw Error(t(90));ot(d),nt(d,p)}}}break;case"textarea":sn(n,l);break;case"select":r=l.value,r!=null&&ut(n,!!l.multiple,r,!1)}},He=Cd,xe=Ds;var Bx={usingClientEntryPoint:!1,Events:[po,sa,yl,_e,Pe,Cd]},Ro={findFiberByHostInstance:bs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},zx={bundleType:Ro.bundleType,version:Ro.version,rendererPackageName:Ro.rendererPackageName,rendererConfig:Ro.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:P.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=fn(n),n===null?null:n.stateNode},findFiberByHostInstance:Ro.findFiberByHostInstance||Ox,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var rc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!rc.isDisabled&&rc.supportsFiber)try{re=rc.inject(zx),ne=rc}catch{}}return ui.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Bx,ui.createPortal=function(n,r){var l=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!kd(r))throw Error(t(200));return Fx(n,r,null,l)},ui.createRoot=function(n,r){if(!kd(n))throw Error(t(299));var l=!1,d="",p=yg;return r!=null&&(r.unstable_strictMode===!0&&(l=!0),r.identifierPrefix!==void 0&&(d=r.identifierPrefix),r.onRecoverableError!==void 0&&(p=r.onRecoverableError)),r=Ud(n,1,!1,null,null,l,!1,d,p),n[Rr]=r.current,uo(n.nodeType===8?n.parentNode:n),new Od(r)},ui.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var r=n._reactInternals;if(r===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=fn(r),n=n===null?null:n.stateNode,n},ui.flushSync=function(n){return Ds(n)},ui.hydrate=function(n,r,l){if(!nc(r))throw Error(t(200));return ic(null,n,r,!0,l)},ui.hydrateRoot=function(n,r,l){if(!kd(n))throw Error(t(405));var d=l!=null&&l.hydratedSources||null,p=!1,v="",A=yg;if(l!=null&&(l.unstable_strictMode===!0&&(p=!0),l.identifierPrefix!==void 0&&(v=l.identifierPrefix),l.onRecoverableError!==void 0&&(A=l.onRecoverableError)),r=vg(r,null,n,1,l??null,p,!1,v,A),n[Rr]=r.current,uo(n),d)for(n=0;n<d.length;n++)l=d[n],p=l._getVersion,p=p(l._source),r.mutableSourceEagerHydrationData==null?r.mutableSourceEagerHydrationData=[l,p]:r.mutableSourceEagerHydrationData.push(l,p);return new tc(r)},ui.render=function(n,r,l){if(!nc(r))throw Error(t(200));return ic(null,n,r,!1,l)},ui.unmountComponentAtNode=function(n){if(!nc(n))throw Error(t(40));return n._reactRootContainer?(Ds(function(){ic(null,null,n,!1,function(){n._reactRootContainer=null,n[Rr]=null})}),!0):!1},ui.unstable_batchedUpdates=Cd,ui.unstable_renderSubtreeIntoContainer=function(n,r,l,d){if(!nc(l))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return ic(n,r,l,!1,d)},ui.version="18.3.1-next-f1338f8080-20240426",ui}var Cg;function Kx(){if(Cg)return Vd.exports;Cg=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Vd.exports=Yx(),Vd.exports}var Pg;function $x(){if(Pg)return sc;Pg=1;var s=Kx();return sc.createRoot=s.createRoot,sc.hydrateRoot=s.hydrateRoot,sc}var Zx=$x();const Jx=f_(Zx);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Dh="186",Qx=0,Ng=1,ey=2,Fc=1,ty=2,Vo=3,Es=0,di=1,mr=2,Xr=0,Xo=1,Lg=2,Ig=3,Dg=4,ny=5,Fa=100,iy=101,ry=102,sy=103,ay=104,oy=200,ly=201,cy=202,uy=203,h_=204,p_=205,dy=206,fy=207,hy=208,py=209,my=210,gy=211,_y=212,vy=213,xy=214,Uf=0,Ff=1,Of=2,Yo=3,kf=4,Bf=5,zf=6,Vf=7,m_=0,yy=1,Sy=2,xr=0,g_=1,__=2,v_=3,x_=4,y_=5,S_=6,M_=7,Ug="attached",My="detached",E_=300,Ks=301,Ha=302,Wd=303,Xd=304,iu=306,Ga=1e3,gr=1001,Wc=1002,bn=1003,T_=1004,Ho=1005,An=1006,Oc=1007,Gr=1008,Si=1009,w_=1010,b_=1011,Ko=1012,Uh=1013,Sr=1014,Oi=1015,Mr=1016,Fh=1017,Oh=1018,$o=1020,A_=35902,R_=35899,C_=1021,P_=1022,ki=1023,qr=1026,qs=1027,kh=1028,Bh=1029,$s=1030,zh=1031,Vh=1033,kc=33776,Bc=33777,zc=33778,Vc=33779,Hf=35840,Gf=35841,Wf=35842,Xf=35843,jf=36196,qf=37492,Yf=37496,Kf=37488,$f=37489,Xc=37490,Zf=37491,Jf=37808,Qf=37809,eh=37810,th=37811,nh=37812,ih=37813,rh=37814,sh=37815,ah=37816,oh=37817,lh=37818,ch=37819,uh=37820,dh=37821,fh=36492,hh=36494,ph=36495,mh=36283,gh=36284,jc=36285,_h=36286,Zo=2300,Jo=2301,jd=2302,Fg=2303,Og=2400,kg=2401,Bg=2402,Ey=2500,Ty=0,N_=1,vh=2,wy=3200,xh=0,by=1,Ss="",kn="srgb",Ei="srgb-linear",qc="linear",qt="srgb",qd=7680,Ay=519,Ry=512,Cy=513,Py=514,Hh=515,Ny=516,Ly=517,Gh=518,Iy=519,L_=35044,zg="300 es",_r=2e3,Qo=2001;function Dy(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Uy(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function el(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Fy(){const s=el("canvas");return s.style.display="block",s}const Vg={};function Yc(...s){const e="THREE."+s.shift();console.log(e,...s)}function I_(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ct(...s){s=I_(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function xt(...s){s=I_(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function ka(...s){const e=s.join(" ");e in Vg||(Vg[e]=!0,ct(...s))}function Oy(s,e,t){return new Promise(function(i,a){function o(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:a();break;case s.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}const ky={[Uf]:Ff,[Of]:zf,[kf]:Vf,[Yo]:Bf,[Ff]:Uf,[zf]:Of,[Vf]:kf,[Bf]:Yo};class Zs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const a=i[e];if(a!==void 0){const o=a.indexOf(t);o!==-1&&a.splice(o,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const a=i.slice(0);for(let o=0,c=a.length;o<c;o++)a[o].call(this,e);e.target=null}}}const Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Hg=1234567;const Ba=Math.PI/180,Wa=180/Math.PI;function tr(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xn[s&255]+Xn[s>>8&255]+Xn[s>>16&255]+Xn[s>>24&255]+"-"+Xn[e&255]+Xn[e>>8&255]+"-"+Xn[e>>16&15|64]+Xn[e>>24&255]+"-"+Xn[t&63|128]+Xn[t>>8&255]+"-"+Xn[t>>16&255]+Xn[t>>24&255]+Xn[i&255]+Xn[i>>8&255]+Xn[i>>16&255]+Xn[i>>24&255]).toLowerCase()}function Dt(s,e,t){return Math.max(e,Math.min(t,s))}function Wh(s,e){return(s%e+e)%e}function By(s,e,t,i,a){return i+(s-e)*(a-i)/(t-e)}function zy(s,e,t){return s!==e?(t-s)/(e-s):0}function jo(s,e,t){return(1-t)*s+t*e}function Vy(s,e,t,i){return jo(s,e,1-Math.exp(-t*i))}function Hy(s,e=1){return e-Math.abs(Wh(s,e*2)-e)}function Gy(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Wy(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Xy(s,e){return s+Math.floor(Math.random()*(e-s+1))}function jy(s,e){return s+Math.random()*(e-s)}function qy(s){return s*(.5-Math.random())}function Yy(s){s!==void 0&&(Hg=s);let e=Hg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ky(s){return s*Ba}function $y(s){return s*Wa}function Zy(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Jy(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Qy(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function eS(s,e,t,i,a){const o=Math.cos,c=Math.sin,u=o(t/2),f=c(t/2),h=o((e+i)/2),m=c((e+i)/2),_=o((e-i)/2),g=c((e-i)/2),x=o((i-e)/2),M=c((i-e)/2);switch(a){case"XYX":s.set(u*m,f*_,f*g,u*h);break;case"YZY":s.set(f*g,u*m,f*_,u*h);break;case"ZXZ":s.set(f*_,f*g,u*m,u*h);break;case"XZX":s.set(u*m,f*M,f*x,u*h);break;case"YXY":s.set(f*x,u*m,f*M,u*h);break;case"ZYZ":s.set(f*M,f*x,u*m,u*h);break;default:ct("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function er(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:case Uint8ClampedArray:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Yt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const tS={DEG2RAD:Ba,RAD2DEG:Wa,generateUUID:tr,clamp:Dt,euclideanModulo:Wh,mapLinear:By,inverseLerp:zy,lerp:jo,damp:Vy,pingpong:Hy,smoothstep:Gy,smootherstep:Wy,randInt:Xy,randFloat:jy,randFloatSpread:qy,seededRandom:Yy,degToRad:Ky,radToDeg:$y,isPowerOfTwo:Zy,ceilPowerOfTwo:Jy,floorPowerOfTwo:Qy,setQuaternionFromProperEuler:eS,normalize:Yt,denormalize:er},ep=class ep{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6],this.y=a[1]*t+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),a=Math.sin(t),o=this.x-e.x,c=this.y-e.y;return this.x=o*i-c*a+e.x,this.y=o*a+c*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ep.prototype.isVector2=!0;let Ut=ep;class ir{constructor(e=0,t=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=a}static slerpFlat(e,t,i,a,o,c,u){let f=i[a+0],h=i[a+1],m=i[a+2],_=i[a+3],g=o[c+0],x=o[c+1],M=o[c+2],R=o[c+3];if(_!==R||f!==g||h!==x||m!==M){let y=f*g+h*x+m*M+_*R;y<0&&(g=-g,x=-x,M=-M,R=-R,y=-y);let S=1-u;if(y<.9995){const I=Math.acos(y),B=Math.sin(I);S=Math.sin(S*I)/B,u=Math.sin(u*I)/B,f=f*S+g*u,h=h*S+x*u,m=m*S+M*u,_=_*S+R*u}else{f=f*S+g*u,h=h*S+x*u,m=m*S+M*u,_=_*S+R*u;const I=1/Math.sqrt(f*f+h*h+m*m+_*_);f*=I,h*=I,m*=I,_*=I}}e[t]=f,e[t+1]=h,e[t+2]=m,e[t+3]=_}static multiplyQuaternionsFlat(e,t,i,a,o,c){const u=i[a],f=i[a+1],h=i[a+2],m=i[a+3],_=o[c],g=o[c+1],x=o[c+2],M=o[c+3];return e[t]=u*M+m*_+f*x-h*g,e[t+1]=f*M+m*g+h*_-u*x,e[t+2]=h*M+m*x+u*g-f*_,e[t+3]=m*M-u*_-f*g-h*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,a){return this._x=e,this._y=t,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,a=e._y,o=e._z,c=e._order,u=Math.cos,f=Math.sin,h=u(i/2),m=u(a/2),_=u(o/2),g=f(i/2),x=f(a/2),M=f(o/2);switch(c){case"XYZ":this._x=g*m*_+h*x*M,this._y=h*x*_-g*m*M,this._z=h*m*M+g*x*_,this._w=h*m*_-g*x*M;break;case"YXZ":this._x=g*m*_+h*x*M,this._y=h*x*_-g*m*M,this._z=h*m*M-g*x*_,this._w=h*m*_+g*x*M;break;case"ZXY":this._x=g*m*_-h*x*M,this._y=h*x*_+g*m*M,this._z=h*m*M+g*x*_,this._w=h*m*_-g*x*M;break;case"ZYX":this._x=g*m*_-h*x*M,this._y=h*x*_+g*m*M,this._z=h*m*M-g*x*_,this._w=h*m*_+g*x*M;break;case"YZX":this._x=g*m*_+h*x*M,this._y=h*x*_+g*m*M,this._z=h*m*M-g*x*_,this._w=h*m*_-g*x*M;break;case"XZY":this._x=g*m*_-h*x*M,this._y=h*x*_-g*m*M,this._z=h*m*M+g*x*_,this._w=h*m*_+g*x*M;break;default:ct("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],a=t[4],o=t[8],c=t[1],u=t[5],f=t[9],h=t[2],m=t[6],_=t[10],g=i+u+_;if(g>0){const x=.5/Math.sqrt(g+1);this._w=.25/x,this._x=(m-f)*x,this._y=(o-h)*x,this._z=(c-a)*x}else if(i>u&&i>_){const x=2*Math.sqrt(1+i-u-_);this._w=(m-f)/x,this._x=.25*x,this._y=(a+c)/x,this._z=(o+h)/x}else if(u>_){const x=2*Math.sqrt(1+u-i-_);this._w=(o-h)/x,this._x=(a+c)/x,this._y=.25*x,this._z=(f+m)/x}else{const x=2*Math.sqrt(1+_-i-u);this._w=(c-a)/x,this._x=(o+h)/x,this._y=(f+m)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const a=Math.min(1,t/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,a=e._y,o=e._z,c=e._w,u=t._x,f=t._y,h=t._z,m=t._w;return this._x=i*m+c*u+a*h-o*f,this._y=a*m+c*f+o*u-i*h,this._z=o*m+c*h+i*f-a*u,this._w=c*m-i*u-a*f-o*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,a=e._y,o=e._z,c=e._w,u=this.dot(e);u<0&&(i=-i,a=-a,o=-o,c=-c,u=-u);let f=1-t;if(u<.9995){const h=Math.acos(u),m=Math.sin(h);f=Math.sin(f*h)/m,t=Math.sin(t*h)/m,this._x=this._x*f+i*t,this._y=this._y*f+a*t,this._z=this._z*f+o*t,this._w=this._w*f+c*t,this._onChangeCallback()}else this._x=this._x*f+i*t,this._y=this._y*f+a*t,this._z=this._z*f+o*t,this._w=this._w*f+c*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const tp=class tp{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,a=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*a,this.y=o[1]*t+o[4]*i+o[7]*a,this.z=o[2]*t+o[5]*i+o[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,a=this.z,o=e.elements,c=1/(o[3]*t+o[7]*i+o[11]*a+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*a+o[12])*c,this.y=(o[1]*t+o[5]*i+o[9]*a+o[13])*c,this.z=(o[2]*t+o[6]*i+o[10]*a+o[14])*c,this}applyQuaternion(e){const t=this.x,i=this.y,a=this.z,o=e.x,c=e.y,u=e.z,f=e.w,h=2*(c*a-u*i),m=2*(u*t-o*a),_=2*(o*i-c*t);return this.x=t+f*h+c*_-u*m,this.y=i+f*m+u*h-o*_,this.z=a+f*_+o*m-c*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,a=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*a,this.y=o[1]*t+o[5]*i+o[9]*a,this.z=o[2]*t+o[6]*i+o[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this.z=Dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this.z=Dt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,a=e.y,o=e.z,c=t.x,u=t.y,f=t.z;return this.x=a*f-o*u,this.y=o*c-i*f,this.z=i*u-a*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yd.copy(this).projectOnVector(e),this.sub(Yd)}reflect(e){return this.sub(Yd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return t*t+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const a=Math.sin(t)*e;return this.x=a*Math.sin(i),this.y=Math.cos(t)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};tp.prototype.isVector3=!0;let ee=tp;const Yd=new ee,Gg=new ir,np=class np{constructor(e,t,i,a,o,c,u,f,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,a,o,c,u,f,h)}set(e,t,i,a,o,c,u,f,h){const m=this.elements;return m[0]=e,m[1]=a,m[2]=u,m[3]=t,m[4]=o,m[5]=f,m[6]=i,m[7]=c,m[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,a=t.elements,o=this.elements,c=i[0],u=i[3],f=i[6],h=i[1],m=i[4],_=i[7],g=i[2],x=i[5],M=i[8],R=a[0],y=a[3],S=a[6],I=a[1],B=a[4],P=a[7],N=a[2],C=a[5],U=a[8];return o[0]=c*R+u*I+f*N,o[3]=c*y+u*B+f*C,o[6]=c*S+u*P+f*U,o[1]=h*R+m*I+_*N,o[4]=h*y+m*B+_*C,o[7]=h*S+m*P+_*U,o[2]=g*R+x*I+M*N,o[5]=g*y+x*B+M*C,o[8]=g*S+x*P+M*U,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],a=e[2],o=e[3],c=e[4],u=e[5],f=e[6],h=e[7],m=e[8];return t*c*m-t*u*h-i*o*m+i*u*f+a*o*h-a*c*f}invert(){const e=this.elements,t=e[0],i=e[1],a=e[2],o=e[3],c=e[4],u=e[5],f=e[6],h=e[7],m=e[8],_=m*c-u*h,g=u*f-m*o,x=h*o-c*f,M=t*_+i*g+a*x;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/M;return e[0]=_*R,e[1]=(a*h-m*i)*R,e[2]=(u*i-a*c)*R,e[3]=g*R,e[4]=(m*t-a*f)*R,e[5]=(a*o-u*t)*R,e[6]=x*R,e[7]=(i*f-h*t)*R,e[8]=(c*t-i*o)*R,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,a,o,c,u){const f=Math.cos(o),h=Math.sin(o);return this.set(i*f,i*h,-i*(f*c+h*u)+c+e,-a*h,a*f,-a*(-h*c+f*u)+u+t,0,0,1),this}scale(e,t){return ka("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kd.makeScale(e,t)),this}rotate(e){return ka("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kd.makeRotation(-e)),this}translate(e,t){return ka("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let a=0;a<9;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};np.prototype.isMatrix3=!0;let Et=np;const Kd=new Et,Wg=new Et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xg=new Et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nS(){const s={enabled:!0,workingColorSpace:Ei,spaces:{},convert:function(a,o,c){return this.enabled===!1||o===c||!o||!c||(this.spaces[o].transfer===qt&&(a.r=jr(a.r),a.g=jr(a.g),a.b=jr(a.b)),this.spaces[o].primaries!==this.spaces[c].primaries&&(a.applyMatrix3(this.spaces[o].toXYZ),a.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===qt&&(a.r=za(a.r),a.g=za(a.g),a.b=za(a.b))),a},workingToColorSpace:function(a,o){return this.convert(a,this.workingColorSpace,o)},colorSpaceToWorking:function(a,o){return this.convert(a,o,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Ss?qc:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,o=this.workingColorSpace){return a.fromArray(this.spaces[o].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,o,c){return a.copy(this.spaces[o].toXYZ).multiply(this.spaces[c].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,o){return ka("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(a,o)},toWorkingColorSpace:function(a,o){return ka("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(a,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Ei]:{primaries:e,whitePoint:i,transfer:qc,toXYZ:Wg,fromXYZ:Xg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:e,whitePoint:i,transfer:qt,toXYZ:Wg,fromXYZ:Xg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}}),s}const It=nS();function jr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function za(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ya;class iS{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ya===void 0&&(ya=el("canvas")),ya.width=e.width,ya.height=e.height;const a=ya.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),i=ya}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=el("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const a=i.getImageData(0,0,e.width,e.height),o=a.data;for(let c=0;c<o.length;c++)o[c]=jr(o[c]/255)*255;return i.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(jr(t[i]/255)*255):t[i]=jr(t[i]);return{data:t,width:e.width,height:e.height}}else return ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let rS=0;class Xh{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rS++}),this.uuid=tr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let o;if(Array.isArray(a)){o=[];for(let c=0,u=a.length;c<u;c++)a[c].isDataTexture?o.push($d(a[c].image)):o.push($d(a[c]))}else o=$d(a);i.url=o}return t||(e.images[this.uuid]=i),i}}function $d(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?iS.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ct("Texture: Unable to serialize Texture."),{})}let sS=0;const Zd=new ee;class Rn extends Zs{constructor(e=Rn.DEFAULT_IMAGE,t=Rn.DEFAULT_MAPPING,i=gr,a=gr,o=An,c=Gr,u=ki,f=Si,h=Rn.DEFAULT_ANISOTROPY,m=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sS++}),this.uuid=tr(),this.name="",this.source=new Xh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=h,this.format=u,this.internalFormat=null,this.type=f,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Zd).x}get height(){return this.source.getSize(Zd).y}get depth(){return this.source.getSize(Zd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){ct(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){ct(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==E_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ga:e.x=e.x-Math.floor(e.x);break;case gr:e.x=e.x<0?0:1;break;case Wc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ga:e.y=e.y-Math.floor(e.y);break;case gr:e.y=e.y<0?0:1;break;case Wc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=E_;Rn.DEFAULT_ANISOTROPY=1;const ip=class ip{constructor(e=0,t=0,i=0,a=1){this.x=e,this.y=t,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,a){return this.x=e,this.y=t,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,a=this.z,o=this.w,c=e.elements;return this.x=c[0]*t+c[4]*i+c[8]*a+c[12]*o,this.y=c[1]*t+c[5]*i+c[9]*a+c[13]*o,this.z=c[2]*t+c[6]*i+c[10]*a+c[14]*o,this.w=c[3]*t+c[7]*i+c[11]*a+c[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,a,o;const f=e.elements,h=f[0],m=f[4],_=f[8],g=f[1],x=f[5],M=f[9],R=f[2],y=f[6],S=f[10];if(Math.abs(m-g)<.01&&Math.abs(_-R)<.01&&Math.abs(M-y)<.01){if(Math.abs(m+g)<.1&&Math.abs(_+R)<.1&&Math.abs(M+y)<.1&&Math.abs(h+x+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const B=(h+1)/2,P=(x+1)/2,N=(S+1)/2,C=(m+g)/4,U=(_+R)/4,T=(M+y)/4;return B>P&&B>N?B<.01?(i=0,a=.707106781,o=.707106781):(i=Math.sqrt(B),a=C/i,o=U/i):P>N?P<.01?(i=.707106781,a=0,o=.707106781):(a=Math.sqrt(P),i=C/a,o=T/a):N<.01?(i=.707106781,a=.707106781,o=0):(o=Math.sqrt(N),i=U/o,a=T/o),this.set(i,a,o,t),this}let I=Math.sqrt((y-M)*(y-M)+(_-R)*(_-R)+(g-m)*(g-m));return Math.abs(I)<.001&&(I=1),this.x=(y-M)/I,this.y=(_-R)/I,this.z=(g-m)/I,this.w=Math.acos((h+x+S-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this.z=Dt(this.z,e.z,t.z),this.w=Dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this.z=Dt(this.z,e,t),this.w=Dt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ip.prototype.isVector4=!0;let $t=ip;class aS extends Zs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t),this.textures=[];const a={width:e,height:t,depth:i.depth},o=new Rn(a),c=i.count;for(let u=0;u<c;u++)this.textures[u]=o.clone(),this.textures[u].isRenderTargetTexture=!0,this.textures[u].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,o=this.textures.length;a<o;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=i,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const a=Object.assign({},e.textures[t].image);this.textures[t].source=new Xh(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class nr extends aS{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class D_ extends Rn{constructor(e=null,t=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=bn,this.minFilter=bn,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class oS extends Rn{constructor(e=null,t=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=bn,this.minFilter=bn,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const nu=class nu{constructor(e,t,i,a,o,c,u,f,h,m,_,g,x,M,R,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,a,o,c,u,f,h,m,_,g,x,M,R,y)}set(e,t,i,a,o,c,u,f,h,m,_,g,x,M,R,y){const S=this.elements;return S[0]=e,S[4]=t,S[8]=i,S[12]=a,S[1]=o,S[5]=c,S[9]=u,S[13]=f,S[2]=h,S[6]=m,S[10]=_,S[14]=g,S[3]=x,S[7]=M,S[11]=R,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nu().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,a=1/Sa.setFromMatrixColumn(e,0).length(),o=1/Sa.setFromMatrixColumn(e,1).length(),c=1/Sa.setFromMatrixColumn(e,2).length();return t[0]=i[0]*a,t[1]=i[1]*a,t[2]=i[2]*a,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*c,t[9]=i[9]*c,t[10]=i[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,a=e.y,o=e.z,c=Math.cos(i),u=Math.sin(i),f=Math.cos(a),h=Math.sin(a),m=Math.cos(o),_=Math.sin(o);if(e.order==="XYZ"){const g=c*m,x=c*_,M=u*m,R=u*_;t[0]=f*m,t[4]=-f*_,t[8]=h,t[1]=x+M*h,t[5]=g-R*h,t[9]=-u*f,t[2]=R-g*h,t[6]=M+x*h,t[10]=c*f}else if(e.order==="YXZ"){const g=f*m,x=f*_,M=h*m,R=h*_;t[0]=g+R*u,t[4]=M*u-x,t[8]=c*h,t[1]=c*_,t[5]=c*m,t[9]=-u,t[2]=x*u-M,t[6]=R+g*u,t[10]=c*f}else if(e.order==="ZXY"){const g=f*m,x=f*_,M=h*m,R=h*_;t[0]=g-R*u,t[4]=-c*_,t[8]=M+x*u,t[1]=x+M*u,t[5]=c*m,t[9]=R-g*u,t[2]=-c*h,t[6]=u,t[10]=c*f}else if(e.order==="ZYX"){const g=c*m,x=c*_,M=u*m,R=u*_;t[0]=f*m,t[4]=M*h-x,t[8]=g*h+R,t[1]=f*_,t[5]=R*h+g,t[9]=x*h-M,t[2]=-h,t[6]=u*f,t[10]=c*f}else if(e.order==="YZX"){const g=c*f,x=c*h,M=u*f,R=u*h;t[0]=f*m,t[4]=R-g*_,t[8]=M*_+x,t[1]=_,t[5]=c*m,t[9]=-u*m,t[2]=-h*m,t[6]=x*_+M,t[10]=g-R*_}else if(e.order==="XZY"){const g=c*f,x=c*h,M=u*f,R=u*h;t[0]=f*m,t[4]=-_,t[8]=h*m,t[1]=g*_+R,t[5]=c*m,t[9]=x*_-M,t[2]=M*_-x,t[6]=u*m,t[10]=R*_+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lS,e,cS)}lookAt(e,t,i){const a=this.elements;return vi.subVectors(e,t),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),hs.crossVectors(i,vi),hs.lengthSq()===0&&(Math.abs(i.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),hs.crossVectors(i,vi)),hs.normalize(),ac.crossVectors(vi,hs),a[0]=hs.x,a[4]=ac.x,a[8]=vi.x,a[1]=hs.y,a[5]=ac.y,a[9]=vi.y,a[2]=hs.z,a[6]=ac.z,a[10]=vi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,a=t.elements,o=this.elements,c=i[0],u=i[4],f=i[8],h=i[12],m=i[1],_=i[5],g=i[9],x=i[13],M=i[2],R=i[6],y=i[10],S=i[14],I=i[3],B=i[7],P=i[11],N=i[15],C=a[0],U=a[4],T=a[8],D=a[12],X=a[1],J=a[5],se=a[9],le=a[13],Q=a[2],V=a[6],W=a[10],K=a[14],q=a[3],$=a[7],O=a[11],L=a[15];return o[0]=c*C+u*X+f*Q+h*q,o[4]=c*U+u*J+f*V+h*$,o[8]=c*T+u*se+f*W+h*O,o[12]=c*D+u*le+f*K+h*L,o[1]=m*C+_*X+g*Q+x*q,o[5]=m*U+_*J+g*V+x*$,o[9]=m*T+_*se+g*W+x*O,o[13]=m*D+_*le+g*K+x*L,o[2]=M*C+R*X+y*Q+S*q,o[6]=M*U+R*J+y*V+S*$,o[10]=M*T+R*se+y*W+S*O,o[14]=M*D+R*le+y*K+S*L,o[3]=I*C+B*X+P*Q+N*q,o[7]=I*U+B*J+P*V+N*$,o[11]=I*T+B*se+P*W+N*O,o[15]=I*D+B*le+P*K+N*L,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],a=e[8],o=e[12],c=e[1],u=e[5],f=e[9],h=e[13],m=e[2],_=e[6],g=e[10],x=e[14],M=e[3],R=e[7],y=e[11],S=e[15],I=f*x-h*g,B=u*x-h*_,P=u*g-f*_,N=c*x-h*m,C=c*g-f*m,U=c*_-u*m;return t*(R*I-y*B+S*P)-i*(M*I-y*N+S*C)+a*(M*B-R*N+S*U)-o*(M*P-R*C+y*U)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],a=e[8],o=e[1],c=e[5],u=e[9],f=e[2],h=e[6],m=e[10];return t*(c*m-u*h)-i*(o*m-u*f)+a*(o*h-c*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],a=e[2],o=e[3],c=e[4],u=e[5],f=e[6],h=e[7],m=e[8],_=e[9],g=e[10],x=e[11],M=e[12],R=e[13],y=e[14],S=e[15],I=t*u-i*c,B=t*f-a*c,P=t*h-o*c,N=i*f-a*u,C=i*h-o*u,U=a*h-o*f,T=m*R-_*M,D=m*y-g*M,X=m*S-x*M,J=_*y-g*R,se=_*S-x*R,le=g*S-x*y,Q=I*le-B*se+P*J+N*X-C*D+U*T;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/Q;return e[0]=(u*le-f*se+h*J)*V,e[1]=(a*se-i*le-o*J)*V,e[2]=(R*U-y*C+S*N)*V,e[3]=(g*C-_*U-x*N)*V,e[4]=(f*X-c*le-h*D)*V,e[5]=(t*le-a*X+o*D)*V,e[6]=(y*P-M*U-S*B)*V,e[7]=(m*U-g*P+x*B)*V,e[8]=(c*se-u*X+h*T)*V,e[9]=(i*X-t*se-o*T)*V,e[10]=(M*C-R*P+S*I)*V,e[11]=(_*P-m*C-x*I)*V,e[12]=(u*D-c*J-f*T)*V,e[13]=(t*J-i*D+a*T)*V,e[14]=(R*B-M*N-y*I)*V,e[15]=(m*N-_*B+g*I)*V,this}scale(e){const t=this.elements,i=e.x,a=e.y,o=e.z;return t[0]*=i,t[4]*=a,t[8]*=o,t[1]*=i,t[5]*=a,t[9]*=o,t[2]*=i,t[6]*=a,t[10]*=o,t[3]*=i,t[7]*=a,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,a))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),a=Math.sin(t),o=1-i,c=e.x,u=e.y,f=e.z,h=o*c,m=o*u;return this.set(h*c+i,h*u-a*f,h*f+a*u,0,h*u+a*f,m*u+i,m*f-a*c,0,h*f-a*u,m*f+a*c,o*f*f+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,a,o,c){return this.set(1,i,o,0,e,1,c,0,t,a,1,0,0,0,0,1),this}compose(e,t,i){const a=this.elements,o=t._x,c=t._y,u=t._z,f=t._w,h=o+o,m=c+c,_=u+u,g=o*h,x=o*m,M=o*_,R=c*m,y=c*_,S=u*_,I=f*h,B=f*m,P=f*_,N=i.x,C=i.y,U=i.z;return a[0]=(1-(R+S))*N,a[1]=(x+P)*N,a[2]=(M-B)*N,a[3]=0,a[4]=(x-P)*C,a[5]=(1-(g+S))*C,a[6]=(y+I)*C,a[7]=0,a[8]=(M+B)*U,a[9]=(y-I)*U,a[10]=(1-(g+R))*U,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,i){const a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];const o=this.determinantAffine();if(o===0)return i.set(1,1,1),t.identity(),this;let c=Sa.set(a[0],a[1],a[2]).length();const u=Sa.set(a[4],a[5],a[6]).length(),f=Sa.set(a[8],a[9],a[10]).length();o<0&&(c=-c),Zi.copy(this);const h=1/c,m=1/u,_=1/f;return Zi.elements[0]*=h,Zi.elements[1]*=h,Zi.elements[2]*=h,Zi.elements[4]*=m,Zi.elements[5]*=m,Zi.elements[6]*=m,Zi.elements[8]*=_,Zi.elements[9]*=_,Zi.elements[10]*=_,t.setFromRotationMatrix(Zi),i.x=c,i.y=u,i.z=f,this}makePerspective(e,t,i,a,o,c,u=_r,f=!1){const h=this.elements,m=2*o/(t-e),_=2*o/(i-a),g=(t+e)/(t-e),x=(i+a)/(i-a);let M,R;if(f)M=o/(c-o),R=c*o/(c-o);else if(u===_r)M=-(c+o)/(c-o),R=-2*c*o/(c-o);else if(u===Qo)M=-c/(c-o),R=-c*o/(c-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return h[0]=m,h[4]=0,h[8]=g,h[12]=0,h[1]=0,h[5]=_,h[9]=x,h[13]=0,h[2]=0,h[6]=0,h[10]=M,h[14]=R,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,a,o,c,u=_r,f=!1){const h=this.elements,m=2/(t-e),_=2/(i-a),g=-(t+e)/(t-e),x=-(i+a)/(i-a);let M,R;if(f)M=1/(c-o),R=c/(c-o);else if(u===_r)M=-2/(c-o),R=-(c+o)/(c-o);else if(u===Qo)M=-1/(c-o),R=-o/(c-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return h[0]=m,h[4]=0,h[8]=0,h[12]=g,h[1]=0,h[5]=_,h[9]=0,h[13]=x,h[2]=0,h[6]=0,h[10]=M,h[14]=R,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let a=0;a<16;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};nu.prototype.isMatrix4=!0;let At=nu;const Sa=new ee,Zi=new At,lS=new ee(0,0,0),cS=new ee(1,1,1),hs=new ee,ac=new ee,vi=new ee,jg=new At,qg=new ir;class Yr{constructor(e=0,t=0,i=0,a=Yr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,a=this._order){return this._x=e,this._y=t,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const a=e.elements,o=a[0],c=a[4],u=a[8],f=a[1],h=a[5],m=a[9],_=a[2],g=a[6],x=a[10];switch(t){case"XYZ":this._y=Math.asin(Dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-m,x),this._z=Math.atan2(-c,o)):(this._x=Math.atan2(g,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(u,x),this._z=Math.atan2(f,h)):(this._y=Math.atan2(-_,o),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-_,x),this._z=Math.atan2(-c,h)):(this._y=0,this._z=Math.atan2(f,o));break;case"ZYX":this._y=Math.asin(-Dt(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(g,x),this._z=Math.atan2(f,o)):(this._x=0,this._z=Math.atan2(-c,h));break;case"YZX":this._z=Math.asin(Dt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-m,h),this._y=Math.atan2(-_,o)):(this._x=0,this._y=Math.atan2(u,x));break;case"XZY":this._z=Math.asin(-Dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(g,h),this._y=Math.atan2(u,o)):(this._x=Math.atan2(-m,x),this._y=0);break;default:ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return jg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qg.setFromEuler(this),this.setFromQuaternion(qg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yr.DEFAULT_ORDER="XYZ";class U_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let uS=0;const Yg=new ee,Ma=new ir,Fr=new At,oc=new ee,Po=new ee,dS=new ee,fS=new ir,Kg=new ee(1,0,0),$g=new ee(0,1,0),Zg=new ee(0,0,1),Jg={type:"added"},hS={type:"removed"},Ea={type:"childadded",child:null},Jd={type:"childremoved",child:null};class dn extends Zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uS++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dn.DEFAULT_UP.clone();const e=new ee,t=new Yr,i=new ir,a=new ee(1,1,1);function o(){i.setFromEuler(t,!1)}function c(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new At},normalMatrix:{value:new Et}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=dn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new U_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ma.setFromAxisAngle(e,t),this.quaternion.multiply(Ma),this}rotateOnWorldAxis(e,t){return Ma.setFromAxisAngle(e,t),this.quaternion.premultiply(Ma),this}rotateX(e){return this.rotateOnAxis(Kg,e)}rotateY(e){return this.rotateOnAxis($g,e)}rotateZ(e){return this.rotateOnAxis(Zg,e)}translateOnAxis(e,t){return Yg.copy(e).applyQuaternion(this.quaternion),this.position.add(Yg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kg,e)}translateY(e){return this.translateOnAxis($g,e)}translateZ(e){return this.translateOnAxis(Zg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?oc.copy(e):oc.set(e,t,i);const a=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fr.lookAt(Po,oc,this.up):Fr.lookAt(oc,Po,this.up),this.quaternion.setFromRotationMatrix(Fr),a&&(Fr.extractRotation(a.matrixWorld),Ma.setFromRotationMatrix(Fr),this.quaternion.premultiply(Ma.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(xt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jg),Ea.child=e,this.dispatchEvent(Ea),Ea.child=null):xt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hS),Jd.child=e,this.dispatchEvent(Jd),Jd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jg),Ea.child=e,this.dispatchEvent(Ea),Ea.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,a=this.children.length;i<a;i++){const c=this.children[i].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const a=this.children;for(let o=0,c=a.length;o<c;o++)a[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,e,dS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,fS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,a=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*i-o[8]*a,o[13]+=i-o[1]*t-o[5]*i-o[9]*a,o[14]+=a-o[2]*t-o[6]*i-o[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const o=this.children;for(let c=0,u=o.length;c<u;c++)o[c].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(u=>({...u,boundingBox:u.boundingBox?u.boundingBox.toJSON():void 0,boundingSphere:u.boundingSphere?u.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(u=>({...u})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function o(u,f){return u[f.uuid]===void 0&&(u[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=o(e.geometries,this.geometry);const u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){const f=u.shapes;if(Array.isArray(f))for(let h=0,m=f.length;h<m;h++){const _=f[h];o(e.shapes,_)}else o(e.shapes,f)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const u=[];for(let f=0,h=this.material.length;f<h;f++)u.push(o(e.materials,this.material[f]));a.material=u}else a.material=o(e.materials,this.material);if(this.children.length>0){a.children=[];for(let u=0;u<this.children.length;u++)a.children.push(this.children[u].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let u=0;u<this.animations.length;u++){const f=this.animations[u];a.animations.push(o(e.animations,f))}}if(t){const u=c(e.geometries),f=c(e.materials),h=c(e.textures),m=c(e.images),_=c(e.shapes),g=c(e.skeletons),x=c(e.animations),M=c(e.nodes);u.length>0&&(i.geometries=u),f.length>0&&(i.materials=f),h.length>0&&(i.textures=h),m.length>0&&(i.images=m),_.length>0&&(i.shapes=_),g.length>0&&(i.skeletons=g),x.length>0&&(i.animations=x),M.length>0&&(i.nodes=M)}return i.object=a,i;function c(u){const f=[];for(const h in u){const m=u[h];delete m.metadata,f.push(m)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const a=e.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}dn.DEFAULT_UP=new ee(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class vr extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pS={type:"move"};class Qd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ee,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ee),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ee,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ee,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let a=null,o=null,c=null;const u=this._targetRay,f=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){c=!0;for(const R of e.hand.values()){const y=t.getJointPose(R,i),S=this._getHandJoint(h,R);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}const m=h.joints["index-finger-tip"],_=h.joints["thumb-tip"],g=m.position.distanceTo(_.position),x=.02,M=.005;h.inputState.pinching&&g>x+M?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&g<=x-M&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1,f.eventsEnabled&&f.dispatchEvent({type:"gripUpdated",data:e,target:this})));u!==null&&(a=t.getPose(e.targetRaySpace,i),a===null&&o!==null&&(a=o),a!==null&&(u.matrix.fromArray(a.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,a.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(a.linearVelocity)):u.hasLinearVelocity=!1,a.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(a.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(pS)))}return u!==null&&(u.visible=a!==null),f!==null&&(f.visible=o!==null),h!==null&&(h.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new vr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const F_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},lc={h:0,s:0,l:0};function ef(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Mt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.colorSpaceToWorking(this,t),this}setRGB(e,t,i,a=It.workingColorSpace){return this.r=e,this.g=t,this.b=i,It.colorSpaceToWorking(this,a),this}setHSL(e,t,i,a=It.workingColorSpace){if(e=Wh(e,1),t=Dt(t,0,1),i=Dt(i,0,1),t===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+t):i+t-i*t,c=2*i-o;this.r=ef(c,o,e+1/3),this.g=ef(c,o,e),this.b=ef(c,o,e-1/3)}return It.colorSpaceToWorking(this,a),this}setStyle(e,t=kn){function i(o){o!==void 0&&parseFloat(o)<1&&ct("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const c=a[1],u=a[2];switch(c){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:ct("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=a[1],c=o.length;if(c===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(o,16),t);ct("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kn){const i=F_[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ct("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=jr(e.r),this.g=jr(e.g),this.b=jr(e.b),this}copyLinearToSRGB(e){return this.r=za(e.r),this.g=za(e.g),this.b=za(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kn){return It.workingToColorSpace(jn.copy(this),e),Math.round(Dt(jn.r*255,0,255))*65536+Math.round(Dt(jn.g*255,0,255))*256+Math.round(Dt(jn.b*255,0,255))}getHexString(e=kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.workingToColorSpace(jn.copy(this),t);const i=jn.r,a=jn.g,o=jn.b,c=Math.max(i,a,o),u=Math.min(i,a,o);let f,h;const m=(u+c)/2;if(u===c)f=0,h=0;else{const _=c-u;switch(h=m<=.5?_/(c+u):_/(2-c-u),c){case i:f=(a-o)/_+(a<o?6:0);break;case a:f=(o-i)/_+2;break;case o:f=(i-a)/_+4;break}f/=6}return e.h=f,e.s=h,e.l=m,e}getRGB(e,t=It.workingColorSpace){return It.workingToColorSpace(jn.copy(this),t),e.r=jn.r,e.g=jn.g,e.b=jn.b,e}getStyle(e=kn){It.workingToColorSpace(jn.copy(this),e);const t=jn.r,i=jn.g,a=jn.b;return e!==kn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,t,i){return this.getHSL(ps),this.setHSL(ps.h+e,ps.s+t,ps.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ps),e.getHSL(lc);const i=jo(ps.h,lc.h,t),a=jo(ps.s,lc.s,t),o=jo(ps.l,lc.l,t);return this.setHSL(i,a,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,a=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*a,this.g=o[1]*t+o[4]*i+o[7]*a,this.b=o[2]*t+o[5]*i+o[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const jn=new Mt;Mt.NAMES=F_;class mS extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yr,this.environmentIntensity=1,this.environmentRotation=new Yr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ji=new ee,Or=new ee,tf=new ee,kr=new ee,Ta=new ee,wa=new ee,Qg=new ee,nf=new ee,rf=new ee,sf=new ee,af=new $t,of=new $t,lf=new $t;class Fi{constructor(e=new ee,t=new ee,i=new ee){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,a){a.subVectors(i,t),Ji.subVectors(e,t),a.cross(Ji);const o=a.lengthSq();return o>0?a.multiplyScalar(1/Math.sqrt(o)):a.set(0,0,0)}static getBarycoord(e,t,i,a,o){Ji.subVectors(a,t),Or.subVectors(i,t),tf.subVectors(e,t);const c=Ji.dot(Ji),u=Ji.dot(Or),f=Ji.dot(tf),h=Or.dot(Or),m=Or.dot(tf),_=c*h-u*u;if(_===0)return o.set(0,0,0),null;const g=1/_,x=(h*f-u*m)*g,M=(c*m-u*f)*g;return o.set(1-x-M,M,x)}static containsPoint(e,t,i,a){return this.getBarycoord(e,t,i,a,kr)===null?!1:kr.x>=0&&kr.y>=0&&kr.x+kr.y<=1}static getInterpolation(e,t,i,a,o,c,u,f){return this.getBarycoord(e,t,i,a,kr)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(o,kr.x),f.addScaledVector(c,kr.y),f.addScaledVector(u,kr.z),f)}static getInterpolatedAttribute(e,t,i,a,o,c){return af.setScalar(0),of.setScalar(0),lf.setScalar(0),af.fromBufferAttribute(e,t),of.fromBufferAttribute(e,i),lf.fromBufferAttribute(e,a),c.setScalar(0),c.addScaledVector(af,o.x),c.addScaledVector(of,o.y),c.addScaledVector(lf,o.z),c}static isFrontFacing(e,t,i,a){return Ji.subVectors(i,t),Or.subVectors(e,t),Ji.cross(Or).dot(a)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,a){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,i,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ji.subVectors(this.c,this.b),Or.subVectors(this.a,this.b),Ji.cross(Or).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Fi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,a,o){return Fi.getInterpolation(e,this.a,this.b,this.c,t,i,a,o)}containsPoint(e){return Fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,a=this.b,o=this.c;let c,u;Ta.subVectors(a,i),wa.subVectors(o,i),nf.subVectors(e,i);const f=Ta.dot(nf),h=wa.dot(nf);if(f<=0&&h<=0)return t.copy(i);rf.subVectors(e,a);const m=Ta.dot(rf),_=wa.dot(rf);if(m>=0&&_<=m)return t.copy(a);const g=f*_-m*h;if(g<=0&&f>=0&&m<=0)return c=f/(f-m),t.copy(i).addScaledVector(Ta,c);sf.subVectors(e,o);const x=Ta.dot(sf),M=wa.dot(sf);if(M>=0&&x<=M)return t.copy(o);const R=x*h-f*M;if(R<=0&&h>=0&&M<=0)return u=h/(h-M),t.copy(i).addScaledVector(wa,u);const y=m*M-x*_;if(y<=0&&_-m>=0&&x-M>=0)return Qg.subVectors(o,a),u=(_-m)/(_-m+(x-M)),t.copy(a).addScaledVector(Qg,u);const S=1/(y+R+g);return c=R*S,u=g*S,t.copy(i).addScaledVector(Ta,c).addScaledVector(wa,u)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Tr{constructor(e=new ee(1/0,1/0,1/0),t=new ee(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Qi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Qi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Qi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let c=0,u=o.count;c<u;c++)e.isMesh===!0?e.getVertexPosition(c,Qi):Qi.fromBufferAttribute(o,c),Qi.applyMatrix4(e.matrixWorld),this.expandByPoint(Qi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cc.copy(i.boundingBox)),cc.applyMatrix4(e.matrixWorld),this.union(cc)}const a=e.children;for(let o=0,c=a.length;o<c;o++)this.expandByObject(a[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qi),Qi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(No),uc.subVectors(this.max,No),ba.subVectors(e.a,No),Aa.subVectors(e.b,No),Ra.subVectors(e.c,No),ms.subVectors(Aa,ba),gs.subVectors(Ra,Aa),ks.subVectors(ba,Ra);let t=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-ks.z,ks.y,ms.z,0,-ms.x,gs.z,0,-gs.x,ks.z,0,-ks.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-ks.y,ks.x,0];return!cf(t,ba,Aa,Ra,uc)||(t=[1,0,0,0,1,0,0,0,1],!cf(t,ba,Aa,Ra,uc))?!1:(dc.crossVectors(ms,gs),t=[dc.x,dc.y,dc.z],cf(t,ba,Aa,Ra,uc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Br[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Br[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Br[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Br[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Br[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Br[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Br[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Br[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Br),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Br=[new ee,new ee,new ee,new ee,new ee,new ee,new ee,new ee],Qi=new ee,cc=new Tr,ba=new ee,Aa=new ee,Ra=new ee,ms=new ee,gs=new ee,ks=new ee,No=new ee,uc=new ee,dc=new ee,Bs=new ee;function cf(s,e,t,i,a){for(let o=0,c=s.length-3;o<=c;o+=3){Bs.fromArray(s,o);const u=a.x*Math.abs(Bs.x)+a.y*Math.abs(Bs.y)+a.z*Math.abs(Bs.z),f=e.dot(Bs),h=t.dot(Bs),m=i.dot(Bs);if(Math.max(-Math.max(f,h,m),Math.min(f,h,m))>u)return!1}return!0}const Mn=new ee,fc=new Ut;let gS=0;class Yn extends Zs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gS++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=L_,this.updateRanges=[],this.gpuType=Oi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let a=0,o=this.itemSize;a<o;a++)this.array[e+a]=t.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)fc.fromBufferAttribute(this,t),fc.applyMatrix3(e),this.setXY(t,fc.x,fc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix3(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=er(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Yt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=er(t,this.array)),t}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=er(t,this.array)),t}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=er(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=er(t,this.array)),t}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,a){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array),a=Yt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,t,i,a,o){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array),a=Yt(a,this.array),o=Yt(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class O_ extends Yn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class k_ extends Yn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Bi extends Yn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const _S=new Tr,Lo=new ee,uf=new ee;class wr{constructor(e=new ee,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):_S.setFromPoints(e).getCenter(i);let a=0;for(let o=0,c=e.length;o<c;o++)a=Math.max(a,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Lo.subVectors(e,this.center);const t=Lo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),a=(i-this.radius)*.5;this.center.addScaledVector(Lo,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Lo.copy(e.center).add(uf)),this.expandByPoint(Lo.copy(e.center).sub(uf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let vS=0;const Di=new At,df=new dn,Ca=new ee,xi=new Tr,Io=new Tr,Un=new ee;class Kn extends Zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vS++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dy(e)?k_:O_)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new Et().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Di.makeRotationFromQuaternion(e),this.applyMatrix4(Di),this}rotateX(e){return Di.makeRotationX(e),this.applyMatrix4(Di),this}rotateY(e){return Di.makeRotationY(e),this.applyMatrix4(Di),this}rotateZ(e){return Di.makeRotationZ(e),this.applyMatrix4(Di),this}translate(e,t,i){return Di.makeTranslation(e,t,i),this.applyMatrix4(Di),this}scale(e,t,i){return Di.makeScale(e,t,i),this.applyMatrix4(Di),this}lookAt(e){return df.lookAt(e),df.updateMatrix(),this.applyMatrix4(df.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ca).negate(),this.translate(Ca.x,Ca.y,Ca.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let a=0,o=e.length;a<o;a++){const c=e[a];i.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Bi(i,3))}else{const i=Math.min(e.length,t.count);for(let a=0;a<i;a++){const o=e[a];t.setXYZ(a,o.x,o.y,o.z||0)}e.length>t.count&&ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ee(-1/0,-1/0,-1/0),new ee(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,a=t.length;i<a;i++){const o=t[i];xi.setFromBufferAttribute(o),this.morphTargetsRelative?(Un.addVectors(this.boundingBox.min,xi.min),this.boundingBox.expandByPoint(Un),Un.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(Un)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ee,1/0);return}if(e){const i=this.boundingSphere.center;if(xi.setFromBufferAttribute(e),t)for(let o=0,c=t.length;o<c;o++){const u=t[o];Io.setFromBufferAttribute(u),this.morphTargetsRelative?(Un.addVectors(xi.min,Io.min),xi.expandByPoint(Un),Un.addVectors(xi.max,Io.max),xi.expandByPoint(Un)):(xi.expandByPoint(Io.min),xi.expandByPoint(Io.max))}xi.getCenter(i);let a=0;for(let o=0,c=e.count;o<c;o++)Un.fromBufferAttribute(e,o),a=Math.max(a,i.distanceToSquared(Un));if(t)for(let o=0,c=t.length;o<c;o++){const u=t[o],f=this.morphTargetsRelative;for(let h=0,m=u.count;h<m;h++)Un.fromBufferAttribute(u,h),f&&(Ca.fromBufferAttribute(e,h),Un.add(Ca)),a=Math.max(a,i.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,a=t.normal,o=t.uv;let c=this.getAttribute("tangent");(c===void 0||c.count!==i.count)&&(c=new Yn(new Float32Array(4*i.count),4),this.setAttribute("tangent",c));const u=[],f=[];for(let T=0;T<i.count;T++)u[T]=new ee,f[T]=new ee;const h=new ee,m=new ee,_=new ee,g=new Ut,x=new Ut,M=new Ut,R=new ee,y=new ee;function S(T,D,X){h.fromBufferAttribute(i,T),m.fromBufferAttribute(i,D),_.fromBufferAttribute(i,X),g.fromBufferAttribute(o,T),x.fromBufferAttribute(o,D),M.fromBufferAttribute(o,X),m.sub(h),_.sub(h),x.sub(g),M.sub(g);const J=1/(x.x*M.y-M.x*x.y);isFinite(J)&&(R.copy(m).multiplyScalar(M.y).addScaledVector(_,-x.y).multiplyScalar(J),y.copy(_).multiplyScalar(x.x).addScaledVector(m,-M.x).multiplyScalar(J),u[T].add(R),u[D].add(R),u[X].add(R),f[T].add(y),f[D].add(y),f[X].add(y))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let T=0,D=I.length;T<D;++T){const X=I[T],J=X.start,se=X.count;for(let le=J,Q=J+se;le<Q;le+=3)S(e.getX(le+0),e.getX(le+1),e.getX(le+2))}const B=new ee,P=new ee,N=new ee,C=new ee;function U(T){N.fromBufferAttribute(a,T),C.copy(N);const D=u[T];B.copy(D),B.sub(N.multiplyScalar(N.dot(D))).normalize(),P.crossVectors(C,D);const J=P.dot(f[T])<0?-1:1;c.setXYZW(T,B.x,B.y,B.z,J)}for(let T=0,D=I.length;T<D;++T){const X=I[T],J=X.start,se=X.count;for(let le=J,Q=J+se;le<Q;le+=3)U(e.getX(le+0)),U(e.getX(le+1)),U(e.getX(le+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Yn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let g=0,x=i.count;g<x;g++)i.setXYZ(g,0,0,0);const a=new ee,o=new ee,c=new ee,u=new ee,f=new ee,h=new ee,m=new ee,_=new ee;if(e)for(let g=0,x=e.count;g<x;g+=3){const M=e.getX(g+0),R=e.getX(g+1),y=e.getX(g+2);a.fromBufferAttribute(t,M),o.fromBufferAttribute(t,R),c.fromBufferAttribute(t,y),m.subVectors(c,o),_.subVectors(a,o),m.cross(_),u.fromBufferAttribute(i,M),f.fromBufferAttribute(i,R),h.fromBufferAttribute(i,y),u.add(m),f.add(m),h.add(m),i.setXYZ(M,u.x,u.y,u.z),i.setXYZ(R,f.x,f.y,f.z),i.setXYZ(y,h.x,h.y,h.z)}else for(let g=0,x=t.count;g<x;g+=3)a.fromBufferAttribute(t,g+0),o.fromBufferAttribute(t,g+1),c.fromBufferAttribute(t,g+2),m.subVectors(c,o),_.subVectors(a,o),m.cross(_),i.setXYZ(g+0,m.x,m.y,m.z),i.setXYZ(g+1,m.x,m.y,m.z),i.setXYZ(g+2,m.x,m.y,m.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Un.fromBufferAttribute(e,t),Un.normalize(),e.setXYZ(t,Un.x,Un.y,Un.z)}toNonIndexed(){function e(u,f){const h=u.array,m=u.itemSize,_=u.normalized,g=new h.constructor(f.length*m);let x=0,M=0;for(let R=0,y=f.length;R<y;R++){u.isInterleavedBufferAttribute?x=f[R]*u.data.stride+u.offset:x=f[R]*m;for(let S=0;S<m;S++)g[M++]=h[x++]}return new Yn(g,m,_)}if(this.index===null)return ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Kn,i=this.index.array,a=this.attributes;for(const u in a){const f=a[u],h=e(f,i);t.setAttribute(u,h)}const o=this.morphAttributes;for(const u in o){const f=[],h=o[u];for(let m=0,_=h.length;m<_;m++){const g=h[m],x=e(g,i);f.push(x)}t.morphAttributes[u]=f}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let u=0,f=c.length;u<f;u++){const h=c[u];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const f=this.parameters;for(const h in f)f[h]!==void 0&&(e[h]=f[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const f in i){const h=i[f];e.data.attributes[f]=h.toJSON(e.data)}const a={};let o=!1;for(const f in this.morphAttributes){const h=this.morphAttributes[f],m=[];for(let _=0,g=h.length;_<g;_++){const x=h[_];m.push(x.toJSON(e.data))}m.length>0&&(a[f]=m,o=!0)}o&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const u=this.boundingSphere;return u!==null&&(e.data.boundingSphere=u.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const a=e.attributes;for(const h in a){const m=a[h];this.setAttribute(h,m.clone(t))}const o=e.morphAttributes;for(const h in o){const m=[],_=o[h];for(let g=0,x=_.length;g<x;g++)m.push(_[g].clone(t));this.morphAttributes[h]=m}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let h=0,m=c.length;h<m;h++){const _=c[h];this.addGroup(_.start,_.count,_.materialIndex)}const u=e.boundingBox;u!==null&&(this.boundingBox=u.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xS{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=L_,this.updateRanges=[],this.version=0,this.uuid=tr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let a=0,o=this.stride;a<o;a++)this.array[e+a]=t.array[i+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=tr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=tr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}}const ei=new ee;class jh{constructor(e,t,i,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix4(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.applyNormalMatrix(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.transformDirection(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=er(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Yt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=er(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=er(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=er(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=er(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array),a=Yt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=a,this}setXYZW(e,t,i,a,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array),a=Yt(a,this.array),o=Yt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=a,this.data.array[e+3]=o,this}clone(e){if(e===void 0){Yc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const a=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[a+o])}return new Yn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new jh(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Yc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const a=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[a+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const ff=new ee,yS=new ee,SS=new Et;class xs{constructor(e=new ee(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,a){return this.normal.set(e,t,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const a=ff.subVectors(i,t).cross(yS.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const a=e.delta(ff),o=this.normal.dot(a);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/o;return i===!0&&(c<0||c>1)?null:t.copy(e.start).addScaledVector(a,c)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||SS.getNormalMatrix(e),a=this.coplanarPoint(ff).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let MS=0;class yr extends Zs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:MS++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=Xo,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=h_,this.blendDst=p_,this.blendEquation=Fa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=Yo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ay,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qd,this.stencilZFail=qd,this.stencilZPass=qd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){ct(`Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){ct(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector2&&i&&i.isVector2||a&&a.isEuler&&i&&i.isEuler||a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(o){const c=[];for(const u in o){const f=o[u];delete f.metadata,c.push(f)}return c}if(t){const o=a(e.textures),c=a(e.images);o.length>0&&(i.textures=o),c.length>0&&(i.images=c)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Mt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new xs().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ut().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ut().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const a=t.length;i=new Array(a);for(let o=0;o!==a;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const zr=new ee,hf=new ee,hc=new ee,pc=new ee;class ru{constructor(e=new ee,t=new ee(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=zr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zr.copy(this.origin).addScaledVector(this.direction,t),zr.distanceToSquared(e))}distanceSqToSegment(e,t,i,a){hf.copy(e).add(t).multiplyScalar(.5),hc.copy(t).sub(e).normalize(),pc.copy(this.origin).sub(hf);const o=e.distanceTo(t)*.5,c=-this.direction.dot(hc),u=pc.dot(this.direction),f=-pc.dot(hc),h=pc.lengthSq(),m=Math.abs(1-c*c);let _,g,x,M;if(m>0)if(_=c*f-u,g=c*u-f,M=o*m,_>=0)if(g>=-M)if(g<=M){const R=1/m;_*=R,g*=R,x=_*(_+c*g+2*u)+g*(c*_+g+2*f)+h}else g=o,_=Math.max(0,-(c*g+u)),x=-_*_+g*(g+2*f)+h;else g=-o,_=Math.max(0,-(c*g+u)),x=-_*_+g*(g+2*f)+h;else g<=-M?(_=Math.max(0,-(-c*o+u)),g=_>0?-o:Math.min(Math.max(-o,-f),o),x=-_*_+g*(g+2*f)+h):g<=M?(_=0,g=Math.min(Math.max(-o,-f),o),x=g*(g+2*f)+h):(_=Math.max(0,-(c*o+u)),g=_>0?o:Math.min(Math.max(-o,-f),o),x=-_*_+g*(g+2*f)+h);else g=c>0?-o:o,_=Math.max(0,-(c*g+u)),x=-_*_+g*(g+2*f)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,_),a&&a.copy(hf).addScaledVector(hc,g),x}intersectSphere(e,t){if(e.radius<0)return null;zr.subVectors(e.center,this.origin);const i=zr.dot(this.direction),a=zr.dot(zr)-i*i,o=e.radius*e.radius;if(a>o)return null;const c=Math.sqrt(o-a),u=i-c,f=i+c;return f<0?null:u<0?this.at(f,t):this.at(u,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,a,o,c,u,f;const h=1/this.direction.x,m=1/this.direction.y,_=1/this.direction.z,g=this.origin;return h>=0?(i=(e.min.x-g.x)*h,a=(e.max.x-g.x)*h):(i=(e.max.x-g.x)*h,a=(e.min.x-g.x)*h),m>=0?(o=(e.min.y-g.y)*m,c=(e.max.y-g.y)*m):(o=(e.max.y-g.y)*m,c=(e.min.y-g.y)*m),i>c||o>a||((o>i||isNaN(i))&&(i=o),(c<a||isNaN(a))&&(a=c),_>=0?(u=(e.min.z-g.z)*_,f=(e.max.z-g.z)*_):(u=(e.max.z-g.z)*_,f=(e.min.z-g.z)*_),i>f||u>a)||((u>i||i!==i)&&(i=u),(f<a||a!==a)&&(a=f),a<0)?null:this.at(i>=0?i:a,t)}intersectsBox(e){return this.intersectBox(e,zr)!==null}intersectTriangle(e,t,i,a,o){const c=this.origin,u=this.direction,f=u.x,h=u.y,m=u.z,_=e.x-c.x,g=e.y-c.y,x=e.z-c.z,M=t.x-c.x,R=t.y-c.y,y=t.z-c.z,S=i.x-c.x,I=i.y-c.y,B=i.z-c.z,P=Math.abs(f),N=Math.abs(h),C=Math.abs(m);let U,T,D,X,J,se,le,Q,V,W,K,q;if(P>=N&&P>=C?(D=f,se=_,V=M,q=S,f>=0?(U=h,T=m,X=g,J=x,le=R,Q=y,W=I,K=B):(U=m,T=h,X=x,J=g,le=y,Q=R,W=B,K=I)):N>=C?(D=h,se=g,V=R,q=I,h>=0?(U=m,T=f,X=x,J=_,le=y,Q=M,W=B,K=S):(U=f,T=m,X=_,J=x,le=M,Q=y,W=S,K=B)):(D=m,se=x,V=y,q=B,m>=0?(U=f,T=h,X=_,J=g,le=M,Q=R,W=S,K=I):(U=h,T=f,X=g,J=_,le=R,Q=M,W=I,K=S)),D===0)return null;const $=U/D,O=T/D,L=1/D,Z=X-$*se,ae=J-O*se,ye=le-$*V,Le=Q-O*V,De=W-$*q,ie=K-O*q,ce=De*Le-ie*ye,Me=Z*ie-ae*De,we=ye*ae-Le*Z;if(a){if(ce<0||Me<0||we<0)return null}else if((ce<0||Me<0||we<0)&&(ce>0||Me>0||we>0))return null;const be=ce+Me+we;if(be===0)return null;const ot=L*(ce*se+Me*V+we*q);return(be>0?ot<0:ot>0)?null:this.at(ot/be,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ms extends yr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yr,this.combine=m_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const e0=new At,zs=new ru,mc=new wr,t0=new ee,gc=new ee,_c=new ee,vc=new ee,pf=new ee,xc=new ee,n0=new ee,yc=new ee;class fi extends dn{constructor(e=new Kn,t=new Ms){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,c=a.length;o<c;o++){const u=a[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=o}}}}getVertexPosition(e,t){const i=this.geometry,a=i.attributes.position,o=i.morphAttributes.position,c=i.morphTargetsRelative;t.fromBufferAttribute(a,e);const u=this.morphTargetInfluences;if(o&&u){xc.set(0,0,0);for(let f=0,h=o.length;f<h;f++){const m=u[f],_=o[f];m!==0&&(pf.fromBufferAttribute(_,e),c?xc.addScaledVector(pf,m):xc.addScaledVector(pf.sub(t),m))}t.add(xc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,a=this.material,o=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),mc.copy(i.boundingSphere),mc.applyMatrix4(o),zs.copy(e.ray).recast(e.near),!(mc.containsPoint(zs.origin)===!1&&(zs.intersectSphere(mc,t0)===null||zs.origin.distanceToSquared(t0)>(e.far-e.near)**2))&&(e0.copy(o).invert(),zs.copy(e.ray).applyMatrix4(e0),!(i.boundingBox!==null&&zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,i){let a;const o=this.geometry,c=this.material,u=o.index,f=o.attributes.position,h=o.attributes.uv,m=o.attributes.uv1,_=o.attributes.normal,g=o.groups,x=o.drawRange;if(u!==null)if(Array.isArray(c))for(let M=0,R=g.length;M<R;M++){const y=g[M],S=c[y.materialIndex],I=Math.max(y.start,x.start),B=Math.min(u.count,Math.min(y.start+y.count,x.start+x.count));for(let P=I,N=B;P<N;P+=3){const C=u.getX(P),U=u.getX(P+1),T=u.getX(P+2);a=Sc(this,S,e,i,h,m,_,C,U,T),a&&(a.faceIndex=Math.floor(P/3),a.face.materialIndex=y.materialIndex,t.push(a))}}else{const M=Math.max(0,x.start),R=Math.min(u.count,x.start+x.count);for(let y=M,S=R;y<S;y+=3){const I=u.getX(y),B=u.getX(y+1),P=u.getX(y+2);a=Sc(this,c,e,i,h,m,_,I,B,P),a&&(a.faceIndex=Math.floor(y/3),t.push(a))}}else if(f!==void 0)if(Array.isArray(c))for(let M=0,R=g.length;M<R;M++){const y=g[M],S=c[y.materialIndex],I=Math.max(y.start,x.start),B=Math.min(f.count,Math.min(y.start+y.count,x.start+x.count));for(let P=I,N=B;P<N;P+=3){const C=P,U=P+1,T=P+2;a=Sc(this,S,e,i,h,m,_,C,U,T),a&&(a.faceIndex=Math.floor(P/3),a.face.materialIndex=y.materialIndex,t.push(a))}}else{const M=Math.max(0,x.start),R=Math.min(f.count,x.start+x.count);for(let y=M,S=R;y<S;y+=3){const I=y,B=y+1,P=y+2;a=Sc(this,c,e,i,h,m,_,I,B,P),a&&(a.faceIndex=Math.floor(y/3),t.push(a))}}}}function ES(s,e,t,i,a,o,c,u){let f;if(e.side===di?f=i.intersectTriangle(c,o,a,!0,u):f=i.intersectTriangle(a,o,c,e.side===Es,u),f===null)return null;yc.copy(u),yc.applyMatrix4(s.matrixWorld);const h=t.ray.origin.distanceTo(yc);return h<t.near||h>t.far?null:{distance:h,point:yc.clone(),object:s}}function Sc(s,e,t,i,a,o,c,u,f,h){s.getVertexPosition(u,gc),s.getVertexPosition(f,_c),s.getVertexPosition(h,vc);const m=ES(s,e,t,i,gc,_c,vc,n0);if(m){const _=new ee;Fi.getBarycoord(n0,gc,_c,vc,_),a&&(m.uv=Fi.getInterpolatedAttribute(a,u,f,h,_,new Ut)),o&&(m.uv1=Fi.getInterpolatedAttribute(o,u,f,h,_,new Ut)),c&&(m.normal=Fi.getInterpolatedAttribute(c,u,f,h,_,new ee),m.normal.dot(i.direction)>0&&m.normal.multiplyScalar(-1));const g={a:u,b:f,c:h,normal:new ee,materialIndex:0};Fi.getNormal(gc,_c,vc,g.normal),m.face=g,m.barycoord=_}return m}const Do=new $t,i0=new $t,r0=new $t,TS=new $t,s0=new At,Mc=new ee,mf=new wr,a0=new At,gf=new ru;class wS extends fi{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ug,this.bindMatrix=new At,this.bindMatrixInverse=new At,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Tr),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Mc),this.boundingBox.expandByPoint(Mc)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new wr),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Mc),this.boundingSphere.expandByPoint(Mc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const i=this.material,a=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mf.copy(this.boundingSphere),mf.applyMatrix4(a),e.ray.intersectsSphere(mf)!==!1&&(a0.copy(a).invert(),gf.copy(e.ray).applyMatrix4(a0),!(this.boundingBox!==null&&gf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,gf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new $t,t=this.geometry.attributes.skinWeight;for(let i=0,a=t.count;i<a;i++){e.fromBufferAttribute(t,i);const o=1/e.manhattanLength();o!==1/0?e.multiplyScalar(o):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ug?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===My?this.bindMatrixInverse.copy(this.bindMatrix).invert():ct("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,a=this.geometry;i0.fromBufferAttribute(a.attributes.skinIndex,e),r0.fromBufferAttribute(a.attributes.skinWeight,e),t.isVector4?(Do.copy(t),t.set(0,0,0,0)):(Do.set(...t,1),t.set(0,0,0)),Do.applyMatrix4(this.bindMatrix);for(let o=0;o<4;o++){const c=r0.getComponent(o);if(c!==0){const u=i0.getComponent(o);s0.multiplyMatrices(i.bones[u].matrixWorld,i.boneInverses[u]),t.addScaledVector(TS.copy(Do).applyMatrix4(s0),c)}}return t.isVector4&&(t.w=Do.w),t.applyMatrix4(this.bindMatrixInverse)}}class B_ extends dn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class qh extends Rn{constructor(e=null,t=1,i=1,a,o,c,u,f,h=bn,m=bn,_,g){super(null,c,u,f,h,m,a,o,_,g),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const o0=new At,bS=new At;class Yh{constructor(e=[],t=[]){this.uuid=tr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ct("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,a=this.bones.length;i<a;i++)this.boneInverses.push(new At)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new At;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,a=this.boneTexture;for(let o=0,c=e.length;o<c;o++){const u=e[o]?e[o].matrixWorld:bS;o0.multiplyMatrices(u,t[o]),o0.toArray(i,o*16)}a!==null&&(a.needsUpdate=!0)}clone(){return new Yh(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new qh(t,e,e,ki,Oi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const a=this.bones[t];if(a.name===e)return a}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,a=e.bones.length;i<a;i++){const o=e.bones[i];let c=t[o];c===void 0&&(ct("Skeleton: No bone found with UUID:",o),c=new B_),this.bones.push(c),this.boneInverses.push(new At().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let a=0,o=t.length;a<o;a++){const c=t[a];e.bones.push(c.uuid);const u=i[a];e.boneInverses.push(u.toArray())}return e}}class Kc extends Yn{constructor(e,t,i,a=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Pa=new At,l0=new At,Ec=[],c0=new Tr,AS=new At,Uo=new fi,Fo=new wr;class RS extends fi{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Kc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<i;a++)this.setMatrixAt(a,AS)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Tr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Pa),c0.copy(e.boundingBox).applyMatrix4(Pa),this.boundingBox.union(c0)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Pa),Fo.copy(e.boundingSphere).applyMatrix4(Pa),this.boundingSphere.union(Fo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,a=this.morphTexture.source.data.data,o=i.length+1,c=e*o+1;for(let u=0;u<i.length;u++)i[u]=a[c+u]}raycast(e,t){const i=this.matrixWorld,a=this.count;if(Uo.geometry=this.geometry,Uo.material=this.material,Uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fo.copy(this.boundingSphere),Fo.applyMatrix4(i),e.ray.intersectsSphere(Fo)!==!1))for(let o=0;o<a;o++){this.getMatrixAt(o,Pa),l0.multiplyMatrices(i,Pa),Uo.matrixWorld=l0,Uo.raycast(e,Ec);for(let c=0,u=Ec.length;c<u;c++){const f=Ec[c];f.instanceId=o,f.object=this,t.push(f)}Ec.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Kc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,a=i.length+1;this.morphTexture===null&&(this.morphTexture=new qh(new Float32Array(a*this.count),a,this.count,kh,Oi));const o=this.morphTexture.source.data.data;let c=0;for(let h=0;h<i.length;h++)c+=i[h];const u=this.geometry.morphTargetsRelative?1:1-c,f=a*e;return o[f]=u,o.set(i,f+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Vs=new wr,CS=new Ut(.5,.5),Tc=new ee;class Kh{constructor(e=new xs,t=new xs,i=new xs,a=new xs,o=new xs,c=new xs){this.planes=[e,t,i,a,o,c]}set(e,t,i,a,o,c){const u=this.planes;return u[0].copy(e),u[1].copy(t),u[2].copy(i),u[3].copy(a),u[4].copy(o),u[5].copy(c),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=_r,i=!1){const a=this.planes,o=e.elements,c=o[0],u=o[1],f=o[2],h=o[3],m=o[4],_=o[5],g=o[6],x=o[7],M=o[8],R=o[9],y=o[10],S=o[11],I=o[12],B=o[13],P=o[14],N=o[15];if(a[0].setComponents(h-c,x-m,S-M,N-I).normalize(),a[1].setComponents(h+c,x+m,S+M,N+I).normalize(),a[2].setComponents(h+u,x+_,S+R,N+B).normalize(),a[3].setComponents(h-u,x-_,S-R,N-B).normalize(),i)a[4].setComponents(f,g,y,P).normalize(),a[5].setComponents(h-f,x-g,S-y,N-P).normalize();else if(a[4].setComponents(h-f,x-g,S-y,N-P).normalize(),t===_r)a[5].setComponents(h+f,x+g,S+y,N+P).normalize();else if(t===Qo)a[5].setComponents(f,g,y,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(e){Vs.center.set(0,0,0);const t=CS.distanceTo(e.center);return Vs.radius=.7071067811865476+t,Vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(e){const t=this.planes,i=e.center,a=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const a=t[i];if(Tc.x=a.normal.x>0?e.max.x:e.min.x,Tc.y=a.normal.y>0?e.max.y:e.min.y,Tc.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Tc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class $c extends yr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Zc=new ee,Jc=new ee,u0=new At,Oo=new ru,wc=new wr,_f=new ee,d0=new ee;class su extends dn{constructor(e=new Kn,t=new $c){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let a=1,o=t.count;a<o;a++)Zc.fromBufferAttribute(t,a-1),Jc.fromBufferAttribute(t,a),i[a]=i[a-1],i[a]+=Zc.distanceTo(Jc);e.setAttribute("lineDistance",new Bi(i,1))}else ct("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,a=this.matrixWorld,o=e.params.Line.threshold,c=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wc.copy(i.boundingSphere),wc.applyMatrix4(a),wc.radius+=o,e.ray.intersectsSphere(wc)===!1)return;u0.copy(a).invert(),Oo.copy(e.ray).applyMatrix4(u0);const u=o/((this.scale.x+this.scale.y+this.scale.z)/3),f=u*u,h=this.isLineSegments?2:1,m=i.index,g=i.attributes.position;if(m!==null){const x=Math.max(0,c.start),M=Math.min(m.count,c.start+c.count);for(let R=x,y=M-1;R<y;R+=h){const S=m.getX(R),I=m.getX(R+1),B=bc(this,e,Oo,f,S,I,R);B&&t.push(B)}if(this.isLineLoop){const R=m.getX(M-1),y=m.getX(x),S=bc(this,e,Oo,f,R,y,M-1);S&&t.push(S)}}else{const x=Math.max(0,c.start),M=Math.min(g.count,c.start+c.count);for(let R=x,y=M-1;R<y;R+=h){const S=bc(this,e,Oo,f,R,R+1,R);S&&t.push(S)}if(this.isLineLoop){const R=bc(this,e,Oo,f,M-1,x,M-1);R&&t.push(R)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,c=a.length;o<c;o++){const u=a[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=o}}}}}function bc(s,e,t,i,a,o,c){const u=s.geometry.attributes.position;if(Zc.fromBufferAttribute(u,a),Jc.fromBufferAttribute(u,o),t.distanceSqToSegment(Zc,Jc,_f,d0)>i)return;_f.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(_f);if(!(h<e.near||h>e.far))return{distance:h,point:d0.clone().applyMatrix4(s.matrixWorld),index:c,face:null,faceIndex:null,barycoord:null,object:s}}const f0=new ee,h0=new ee;class z_ extends su{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let a=0,o=t.count;a<o;a+=2)f0.fromBufferAttribute(t,a),h0.fromBufferAttribute(t,a+1),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+f0.distanceTo(h0);e.setAttribute("lineDistance",new Bi(i,1))}else ct("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class PS extends su{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class $h extends yr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const p0=new At,yh=new ru,Ac=new wr,Rc=new ee;class V_ extends dn{constructor(e=new Kn,t=new $h){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,a=this.matrixWorld,o=e.params.Points.threshold,c=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ac.copy(i.boundingSphere),Ac.applyMatrix4(a),Ac.radius+=o,e.ray.intersectsSphere(Ac)===!1)return;p0.copy(a).invert(),yh.copy(e.ray).applyMatrix4(p0);const u=o/((this.scale.x+this.scale.y+this.scale.z)/3),f=u*u,h=i.index,_=i.attributes.position;if(h!==null){const g=Math.max(0,c.start),x=Math.min(h.count,c.start+c.count);for(let M=g,R=x;M<R;M++){const y=h.getX(M);Rc.fromBufferAttribute(_,y),m0(Rc,y,f,a,e,t,this)}}else{const g=Math.max(0,c.start),x=Math.min(_.count,c.start+c.count);for(let M=g,R=x;M<R;M++)Rc.fromBufferAttribute(_,M),m0(Rc,M,f,a,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,c=a.length;o<c;o++){const u=a[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=o}}}}}function m0(s,e,t,i,a,o,c){const u=yh.distanceSqToPoint(s);if(u<t){const f=new ee;yh.closestPointToPoint(s,f),f.applyMatrix4(i);const h=a.ray.origin.distanceTo(f);if(h<a.near||h>a.far)return;o.push({distance:h,distanceToRay:Math.sqrt(u),point:f,index:e,face:null,faceIndex:null,barycoord:null,object:c})}}class H_ extends Rn{constructor(e=[],t=Ks,i,a,o,c,u,f,h,m){super(e,t,i,a,o,c,u,f,h,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class NS extends Rn{constructor(e,t,i,a,o,c,u,f,h){super(e,t,i,a,o,c,u,f,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class tl extends Rn{constructor(e,t,i=Sr,a,o,c,u=bn,f=bn,h,m=qr,_=1){if(m!==qr&&m!==qs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:e,height:t,depth:_};super(g,a,o,c,u,f,m,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class LS extends tl{constructor(e,t=Sr,i=Ks,a,o,c=bn,u=bn,f,h=qr){const m={width:e,height:e,depth:1},_=[m,m,m,m,m,m];super(e,e,t,i,a,o,c,u,f,h),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class G_ extends Rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class rl extends Kn{constructor(e=1,t=1,i=1,a=1,o=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:a,heightSegments:o,depthSegments:c};const u=this;a=Math.floor(a),o=Math.floor(o),c=Math.floor(c);const f=[],h=[],m=[],_=[];let g=0,x=0;M("z","y","x",-1,-1,i,t,e,c,o,0),M("z","y","x",1,-1,i,t,-e,c,o,1),M("x","z","y",1,1,e,i,t,a,c,2),M("x","z","y",1,-1,e,i,-t,a,c,3),M("x","y","z",1,-1,e,t,i,a,o,4),M("x","y","z",-1,-1,e,t,-i,a,o,5),this.setIndex(f),this.setAttribute("position",new Bi(h,3)),this.setAttribute("normal",new Bi(m,3)),this.setAttribute("uv",new Bi(_,2));function M(R,y,S,I,B,P,N,C,U,T,D){const X=P/U,J=N/T,se=P/2,le=N/2,Q=C/2,V=U+1,W=T+1;let K=0,q=0;const $=new ee;for(let O=0;O<W;O++){const L=O*J-le;for(let Z=0;Z<V;Z++){const ae=Z*X-se;$[R]=ae*I,$[y]=L*B,$[S]=Q,h.push($.x,$.y,$.z),$[R]=0,$[y]=0,$[S]=C>0?1:-1,m.push($.x,$.y,$.z),_.push(Z/U),_.push(1-O/T),K+=1}}for(let O=0;O<T;O++)for(let L=0;L<U;L++){const Z=g+L+V*O,ae=g+L+V*(O+1),ye=g+(L+1)+V*(O+1),Le=g+(L+1)+V*O;f.push(Z,ae,Le),f.push(ae,ye,Le),q+=6}u.addGroup(x,q,D),x+=q,g+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}const Cc=new ee,Pc=new ee,vf=new ee,Nc=new Fi;class IS extends Kn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const a=Math.pow(10,4),o=Math.cos(Ba*t),c=e.getIndex(),u=e.getAttribute("position"),f=c?c.count:u.count,h=[0,0,0],m=["a","b","c"],_=new Array(3),g={},x=[];for(let M=0;M<f;M+=3){c?(h[0]=c.getX(M),h[1]=c.getX(M+1),h[2]=c.getX(M+2)):(h[0]=M,h[1]=M+1,h[2]=M+2);const{a:R,b:y,c:S}=Nc;if(R.fromBufferAttribute(u,h[0]),y.fromBufferAttribute(u,h[1]),S.fromBufferAttribute(u,h[2]),Nc.getNormal(vf),_[0]=`${Math.round(R.x*a)},${Math.round(R.y*a)},${Math.round(R.z*a)}`,_[1]=`${Math.round(y.x*a)},${Math.round(y.y*a)},${Math.round(y.z*a)}`,_[2]=`${Math.round(S.x*a)},${Math.round(S.y*a)},${Math.round(S.z*a)}`,!(_[0]===_[1]||_[1]===_[2]||_[2]===_[0]))for(let I=0;I<3;I++){const B=(I+1)%3,P=_[I],N=_[B],C=Nc[m[I]],U=Nc[m[B]],T=`${P}_${N}`,D=`${N}_${P}`;D in g&&g[D]?(vf.dot(g[D].normal)<=o&&(x.push(C.x,C.y,C.z),x.push(U.x,U.y,U.z)),g[D]=null):T in g||(g[T]={index0:h[I],index1:h[B],normal:vf.clone()})}}for(const M in g)if(g[M]){const{index0:R,index1:y}=g[M];Cc.fromBufferAttribute(u,R),Pc.fromBufferAttribute(u,y),x.push(Cc.x,Cc.y,Cc.z),x.push(Pc.x,Pc.y,Pc.z)}this.setAttribute("position",new Bi(x,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class sl extends Kn{constructor(e=1,t=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:a};const o=e/2,c=t/2,u=Math.floor(i),f=Math.floor(a),h=u+1,m=f+1,_=e/u,g=t/f,x=[],M=[],R=[],y=[];for(let S=0;S<m;S++){const I=S*g-c;for(let B=0;B<h;B++){const P=B*_-o;M.push(P,-I,0),R.push(0,0,1),y.push(B/u),y.push(1-S/f)}}for(let S=0;S<f;S++)for(let I=0;I<u;I++){const B=I+h*S,P=I+h*(S+1),N=I+1+h*(S+1),C=I+1+h*S;x.push(B,P,C),x.push(P,N,C)}this.setIndex(x),this.setAttribute("position",new Bi(M,3)),this.setAttribute("normal",new Bi(R,3)),this.setAttribute("uv",new Bi(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sl(e.width,e.height,e.widthSegments,e.heightSegments)}}function Xa(s){const e={};for(const t in s){e[t]={};for(const i in s[t]){const a=s[t][i];if(g0(a))a.isRenderTargetTexture?(ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=a.clone();else if(Array.isArray(a))if(g0(a[0])){const o=[];for(let c=0,u=a.length;c<u;c++)o[c]=a[c].clone();e[t][i]=o}else e[t][i]=a.slice();else e[t][i]=a}}return e}function ti(s){const e={};for(let t=0;t<s.length;t++){const i=Xa(s[t]);for(const a in i)e[a]=i[a]}return e}function g0(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function DS(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function W_(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:It.workingColorSpace}const US={clone:Xa,merge:ti};var FS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,OS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Er extends yr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=FS,this.fragmentShader=OS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xa(e.uniforms),this.uniformsGroups=DS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const c=this.uniforms[a].value;c&&c.isTexture?t.uniforms[a]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[a]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[a]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[a]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[a]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[a]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[a]={type:"m4",value:c.toArray()}:t.uniforms[a]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const a=e.uniforms[i];switch(this.uniforms[i]={},a.type){case"t":this.uniforms[i].value=t[a.value]||null;break;case"c":this.uniforms[i].value=new Mt().setHex(a.value);break;case"v2":this.uniforms[i].value=new Ut().fromArray(a.value);break;case"v3":this.uniforms[i].value=new ee().fromArray(a.value);break;case"v4":this.uniforms[i].value=new $t().fromArray(a.value);break;case"m3":this.uniforms[i].value=new Et().fromArray(a.value);break;case"m4":this.uniforms[i].value=new At().fromArray(a.value);break;default:this.uniforms[i].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class kS extends Er{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class au extends yr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xh,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class br extends au{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ut(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class BS extends yr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class zS extends yr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ys(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Hc(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function VS(s){function e(a,o){return s[a]-s[o]}const t=s.length,i=new Array(t);for(let a=0;a!==t;++a)i[a]=a;return i.sort(e),i}function _0(s,e,t){const i=s.length,a=new s.constructor(i);for(let o=0,c=0;c!==i;++o){const u=t[o]*e;for(let f=0;f!==e;++f)a[c++]=s[u+f]}return a}function HS(s,e,t,i){let a=1,o=s[0];for(;o!==void 0&&o[i]===void 0;)o=s[a++];if(o===void 0)return;let c=o[i];if(c!==void 0)if(Array.isArray(c))do c=o[i],c!==void 0&&(e.push(o.time),t.push(...c)),o=s[a++];while(o!==void 0);else if(c.toArray!==void 0)do c=o[i],c!==void 0&&(e.push(o.time),c.toArray(t,t.length)),o=s[a++];while(o!==void 0);else do c=o[i],c!==void 0&&(e.push(o.time),t.push(c)),o=s[a++];while(o!==void 0)}class ja{constructor(e,t,i,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,a=t[i],o=t[i-1];e:{t:{let c;n:{i:if(!(e<a)){for(let u=i+2;;){if(a===void 0){if(e<o)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===u)break;if(o=a,a=t[++i],e<a)break t}c=t.length;break n}if(!(e>=o)){const u=t[1];e<u&&(i=2,o=u);for(let f=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===f)break;if(a=o,o=t[--i-1],e>=o)break t}c=i,i=0;break n}break e}for(;i<c;){const u=i+c>>>1;e<t[u]?c=u:i=u+1}if(a=t[i],o=t[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,a)}return this.interpolate_(i,o,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,o=e*a;for(let c=0;c!==a;++c)t[c]=i[o+c];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class GS extends ja{constructor(e,t,i,a){super(e,t,i,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Og,endingEnd:Og}}intervalChanged_(e,t,i){const a=this.parameterPositions;let o=e-2,c=e+1,u=a[o],f=a[c];if(u===void 0)switch(this.getSettings_().endingStart){case kg:o=e,u=2*t-i;break;case Bg:o=a.length-2,u=t+a[o]-a[o+1];break;default:o=e,u=i}if(f===void 0)switch(this.getSettings_().endingEnd){case kg:c=e,f=2*i-t;break;case Bg:c=1,f=i+a[1]-a[0];break;default:c=e-1,f=t}const h=(i-t)*.5,m=this.valueSize;this._weightPrev=h/(t-u),this._weightNext=h/(f-i),this._offsetPrev=o*m,this._offsetNext=c*m}interpolate_(e,t,i,a){const o=this.resultBuffer,c=this.sampleValues,u=this.valueSize,f=e*u,h=f-u,m=this._offsetPrev,_=this._offsetNext,g=this._weightPrev,x=this._weightNext,M=(i-t)/(a-t),R=M*M,y=R*M,S=-g*y+2*g*R-g*M,I=(1+g)*y+(-1.5-2*g)*R+(-.5+g)*M+1,B=(-1-x)*y+(1.5+x)*R+.5*M,P=x*y-x*R;for(let N=0;N!==u;++N)o[N]=S*c[m+N]+I*c[h+N]+B*c[f+N]+P*c[_+N];return o}}class WS extends ja{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){const o=this.resultBuffer,c=this.sampleValues,u=this.valueSize,f=e*u,h=f-u,m=(i-t)/(a-t),_=1-m;for(let g=0;g!==u;++g)o[g]=c[h+g]*_+c[f+g]*m;return o}}class XS extends ja{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e){return this.copySampleValue_(e-1)}}class jS extends ja{interpolate_(e,t,i,a){const o=this.resultBuffer,c=this.sampleValues,u=this.valueSize,f=e*u,h=f-u,m=this.inTangents,_=this.outTangents;if(!m||!_){const M=(i-t)/(a-t),R=1-M;for(let y=0;y!==u;++y)o[y]=c[h+y]*R+c[f+y]*M;return o}const g=u*2,x=e-1;for(let M=0;M!==u;++M){const R=c[h+M],y=c[f+M],S=x*g+M*2,I=_[S],B=_[S+1],P=e*g+M*2,N=m[P],C=m[P+1],U=YS(i,t,I,N,a);o[M]=X_(U,R,B,C,y)}return o}}function X_(s,e,t,i,a){const o=1-s;return o*o*o*e+3*o*o*s*t+3*o*s*s*i+s*s*s*a}function qS(s,e,t,i,a){const o=1-s;return 3*o*o*(t-e)+6*o*s*(i-t)+3*s*s*(a-i)}function YS(s,e,t,i,a){let o=(s-e)/(a-e);for(let c=0;c<8;c++){const u=X_(o,e,t,i,a)-s;if(Math.abs(u)<1e-10)break;const f=qS(o,e,t,i,a);if(Math.abs(f)<1e-10)break;o=Math.max(0,Math.min(1,o-u/f))}return o}class rr{constructor(e,t,i,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ys(t,this.TimeBufferType),this.values=ys(i,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ys(e.times,Array),values:ys(e.values,Array)};const a=e.getInterpolation();a!==e.DefaultInterpolation&&(i.interpolation=a),Hc(e.settings)&&(i.settings={inTangents:ys(e.settings.inTangents,Array),outTangents:ys(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new XS(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new WS(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new GS(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new jS(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Zo:t=this.InterpolantFactoryMethodDiscrete;break;case Jo:t=this.InterpolantFactoryMethodLinear;break;case jd:t=this.InterpolantFactoryMethodSmooth;break;case Fg:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ct("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zo;case this.InterpolantFactoryMethodLinear:return Jo;case this.InterpolantFactoryMethodSmooth:return jd;case this.InterpolantFactoryMethodBezier:return Fg}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]*=e;Hc(this.settings)&&(v0(this.settings.inTangents,e),v0(this.settings.outTangents,e))}return this}trim(e,t){const i=this.times,a=i.length;let o=0,c=a-1;for(;o!==a&&i[o]<e;)++o;for(;c!==-1&&i[c]>t;)--c;if(++c,o!==0||c!==a){o>=c&&(c=Math.max(c,1),o=c-1);const u=this.getValueSize();this.times=i.slice(o,c),this.values=this.values.slice(o*u,c*u)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(xt("KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,a=this.values,o=i.length;o===0&&(xt("KeyframeTrack: Track is empty.",this),e=!1);let c=null;for(let u=0;u!==o;u++){const f=i[u];if(typeof f=="number"&&isNaN(f)){xt("KeyframeTrack: Time is not a valid number.",this,u,f),e=!1;break}if(c!==null&&c>f){xt("KeyframeTrack: Out of order keys.",this,u,f,c),e=!1;break}c=f}if(a!==void 0&&Uy(a))for(let u=0,f=a.length;u!==f;++u){const h=a[u];if(isNaN(h)){xt("KeyframeTrack: Value is not a valid number.",this,u,h),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),a=this.getInterpolation()===jd,o=e.length-1;let c=1;for(let u=1;u<o;++u){let f=!1;const h=e[u],m=e[u+1];if(h!==m&&(u!==1||h!==e[0]))if(a)f=!0;else{const _=u*i,g=_-i,x=_+i;for(let M=0;M!==i;++M){const R=t[_+M];if(R!==t[g+M]||R!==t[x+M]){f=!0;break}}}if(f){if(u!==c){e[c]=e[u];const _=u*i,g=c*i;for(let x=0;x!==i;++x)t[g+x]=t[_+x]}++c}}if(o>0){e[c]=e[o];for(let u=o*i,f=c*i,h=0;h!==i;++h)t[f+h]=t[u+h];++c}return c!==e.length?(this.times=e.slice(0,c),this.values=t.slice(0,c*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,a=new i(this.name,e,t);return a.createInterpolant=this.createInterpolant,Hc(this.settings)&&(a.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),a}}function v0(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]*=e}rr.prototype.ValueTypeName="";rr.prototype.TimeBufferType=Float32Array;rr.prototype.ValueBufferType=Float32Array;rr.prototype.DefaultInterpolation=Jo;class qa extends rr{constructor(e,t,i){super(e,t,i)}}qa.prototype.ValueTypeName="bool";qa.prototype.ValueBufferType=Array;qa.prototype.DefaultInterpolation=Zo;qa.prototype.InterpolantFactoryMethodLinear=void 0;qa.prototype.InterpolantFactoryMethodSmooth=void 0;class j_ extends rr{constructor(e,t,i,a){super(e,t,i,a)}}j_.prototype.ValueTypeName="color";class nl extends rr{constructor(e,t,i,a){super(e,t,i,a)}}nl.prototype.ValueTypeName="number";class KS extends ja{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){const o=this.resultBuffer,c=this.sampleValues,u=this.valueSize,f=(i-t)/(a-t);let h=e*u;for(let m=h+u;h!==m;h+=4)ir.slerpFlat(o,0,c,h-u,c,h,f);return o}}class il extends rr{constructor(e,t,i,a){super(e,t,i,a)}InterpolantFactoryMethodLinear(e){return new KS(this.times,this.values,this.getValueSize(),e)}}il.prototype.ValueTypeName="quaternion";il.prototype.InterpolantFactoryMethodSmooth=void 0;class Ya extends rr{constructor(e,t,i){super(e,t,i)}}Ya.prototype.ValueTypeName="string";Ya.prototype.ValueBufferType=Array;Ya.prototype.DefaultInterpolation=Zo;Ya.prototype.InterpolantFactoryMethodLinear=void 0;Ya.prototype.InterpolantFactoryMethodSmooth=void 0;class Qc extends rr{constructor(e,t,i,a){super(e,t,i,a)}}Qc.prototype.ValueTypeName="vector";class $S{constructor(e="",t=-1,i=[],a=Ey){this.name=e,this.tracks=i,this.duration=t,this.blendMode=a,this.uuid=tr(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,a=1/(e.fps||1);for(let c=0,u=i.length;c!==u;++c)t.push(JS(i[c]).scale(a));const o=new this(e.name,e.duration,t,e.blendMode);return o.uuid=e.uuid,o.userData=JSON.parse(e.userData||"{}"),o}static toJSON(e){const t=[],i=e.tracks,a={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let o=0,c=i.length;o!==c;++o)t.push(rr.toJSON(i[o]));return a}static CreateFromMorphTargetSequence(e,t,i,a){const o=t.length,c=[];for(let u=0;u<o;u++){let f=[],h=[];f.push((u+o-1)%o,u,(u+1)%o),h.push(0,1,0);const m=VS(f);f=_0(f,1,m),h=_0(h,1,m),!a&&f[0]===0&&(f.push(o),h.push(h[0])),c.push(new nl(".morphTargetInfluences["+t[u].name+"]",f,h).scale(1/i))}return new this(e,-1,c)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const a=e;i=a.geometry&&a.geometry.animations||a.animations}for(let a=0;a<i.length;a++)if(i[a].name===t)return i[a];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const a={},o=/^([\w-]*?)([\d]+)$/;for(let u=0,f=e.length;u<f;u++){const h=e[u],m=h.name.match(o);if(m&&m.length>1){const _=m[1];let g=a[_];g||(a[_]=g=[]),g.push(h)}}const c=[];for(const u in a)c.push(this.CreateFromMorphTargetSequence(u,a[u],t,i));return c}resetDuration(){const e=this.tracks;let t=0;for(let i=0,a=e.length;i!==a;++i){const o=this.tracks[i];t=Math.max(t,o.times[o.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function ZS(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return nl;case"vector":case"vector2":case"vector3":case"vector4":return Qc;case"color":return j_;case"quaternion":return il;case"bool":case"boolean":return qa;case"string":return Ya}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function JS(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=ZS(s.type);if(s.times===void 0){const i=[],a=[];HS(s.keys,i,a,"value"),s.times=i,s.values=a}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Hc(s.settings)&&(t.settings={inTangents:ys(s.settings.inTangents,Float32Array),outTangents:ys(s.settings.outTangents,Float32Array)}),t}const Wr={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(x0(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!x0(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function x0(s){try{const e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class QS{constructor(e,t,i){const a=this;let o=!1,c=0,u=0,f;const h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(m){u++,o===!1&&a.onStart!==void 0&&a.onStart(m,c,u),o=!0},this.itemEnd=function(m){c++,a.onProgress!==void 0&&a.onProgress(m,c,u),c===u&&(o=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(m){a.onError!==void 0&&a.onError(m)},this.resolveURL=function(m){return m=m.normalize("NFC"),f?f(m):m},this.setURLModifier=function(m){return f=m,this},this.addHandler=function(m,_){return h.push(m,_),this},this.removeHandler=function(m){const _=h.indexOf(m);return _!==-1&&h.splice(_,2),this},this.getHandler=function(m){for(let _=0,g=h.length;_<g;_+=2){const x=h[_],M=h[_+1];if(x.global&&(x.lastIndex=0),x.test(m))return M}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const eM=new QS;class Ka{constructor(e){this.manager=e!==void 0?e:eM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(a,o){i.load(e,a,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Ka.DEFAULT_MATERIAL_NAME="__DEFAULT";const Vr={};class tM extends Error{constructor(e,t){super(e),this.response=t}}class q_ extends Ka{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,a){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=Wr.get(`file:${e}`);if(o!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(o),this.manager.itemEnd(e)},0);return}if(Vr[e]!==void 0){Vr[e].push({onLoad:t,onProgress:i,onError:a});return}Vr[e]=[],Vr[e].push({onLoad:t,onProgress:i,onError:a});const c=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),u=this.mimeType,f=this.responseType;fetch(c).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&ct("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;const m=Vr[e],_=h.body.getReader(),g=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),x=g?parseInt(g):0,M=x!==0;let R=0;const y=new ReadableStream({start(S){I();function I(){_.read().then(({done:B,value:P})=>{if(B)S.close();else{R+=P.byteLength;const N=new ProgressEvent("progress",{lengthComputable:M,loaded:R,total:x});for(let C=0,U=m.length;C<U;C++){const T=m[C];T.onProgress&&T.onProgress(N)}S.enqueue(P),I()}},B=>{S.error(B)})}}});return new Response(y)}else throw new tM(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(f){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(m=>new DOMParser().parseFromString(m,u));case"json":return h.json();default:if(u==="")return h.text();{const _=/charset="?([^;"\s]*)"?/i.exec(u),g=_&&_[1]?_[1].toLowerCase():void 0,x=new TextDecoder(g);return h.arrayBuffer().then(M=>x.decode(M))}}}).then(h=>{Wr.add(`file:${e}`,h);const m=Vr[e];delete Vr[e];for(let _=0,g=m.length;_<g;_++){const x=m[_];x.onLoad&&x.onLoad(h)}}).catch(h=>{const m=Vr[e];if(m===void 0)throw this.manager.itemError(e),h;delete Vr[e];for(let _=0,g=m.length;_<g;_++){const x=m[_];x.onError&&x.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Na=new WeakMap;class nM extends Ka{constructor(e){super(e)}load(e,t,i,a){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=this,c=Wr.get(`image:${e}`);if(c!==void 0){if(c.complete===!0)o.manager.itemStart(e),setTimeout(function(){t&&t(c),o.manager.itemEnd(e)},0);else{let _=Na.get(c);_===void 0&&(_=[],Na.set(c,_)),_.push({onLoad:t,onError:a})}return c}const u=el("img");function f(){m(),t&&t(this);const _=Na.get(this)||[];for(let g=0;g<_.length;g++){const x=_[g];x.onLoad&&x.onLoad(this)}Na.delete(this),o.manager.itemEnd(e)}function h(_){m(),a&&a(_),Wr.remove(`image:${e}`);const g=Na.get(this)||[];for(let x=0;x<g.length;x++){const M=g[x];M.onError&&M.onError(_)}Na.delete(this),o.manager.itemError(e),o.manager.itemEnd(e)}function m(){u.removeEventListener("load",f,!1),u.removeEventListener("error",h,!1)}return u.addEventListener("load",f,!1),u.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(u.crossOrigin=this.crossOrigin),Wr.add(`image:${e}`,u),o.manager.itemStart(e),u.src=e,u}}class iM extends Ka{constructor(e){super(e)}load(e,t,i,a){const o=new Rn,c=new nM(this.manager);return c.setCrossOrigin(this.crossOrigin),c.setPath(this.path),c.load(e,function(u){o.image=u,o.needsUpdate=!0,t!==void 0&&t(o)},i,a),o}}class ou extends dn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const xf=new At,y0=new ee,S0=new ee;class Zh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=Si,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kh,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;y0.setFromMatrixPosition(e.matrixWorld),t.position.copy(y0),S0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(S0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,a){xf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(xf,e.coordinateSystem,e.reversedDepth);const o=this._frameExtents,c=a?a.z/o.x:1,u=a?a.w/o.y:1,f=a?a.x/o.x:0,h=a?a.y/o.y:0;e.coordinateSystem===Qo||e.reversedDepth?t.set(.5*c,0,0,.5*c+f,0,.5*u,0,.5*u+h,0,0,1,0,0,0,0,1):t.set(.5*c,0,0,.5*c+f,0,.5*u,0,.5*u+h,0,0,.5,.5,0,0,0,1),t.multiply(xf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Lc=new ee,Ic=new ir,dr=new ee;class Y_ extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=_r,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Lc,Ic,dr),dr.x===1&&dr.y===1&&dr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lc,Ic,dr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Lc,Ic,dr),dr.x===1&&dr.y===1&&dr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lc,Ic,dr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const _s=new ee,M0=new Ut,E0=new Ut;class ii extends Y_{constructor(e=50,t=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Wa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wa*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_s.x,_s.y).multiplyScalar(-e/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_s.x,_s.y).multiplyScalar(-e/_s.z)}getViewSize(e,t){return this.getViewBounds(e,M0,E0),t.subVectors(E0,M0)}setViewOffset(e,t,i,a,o,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=o,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ba*.5*this.fov)/this.zoom,i=2*t,a=this.aspect*i,o=-.5*a;const c=this.view;if(this.view!==null&&this.view.enabled){const f=c.fullWidth,h=c.fullHeight;o+=c.offsetX*a/f,t-=c.offsetY*i/h,a*=c.width/f,i*=c.height/h}const u=this.filmOffset;u!==0&&(o+=e*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+a,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class rM extends Zh{constructor(){super(new ii(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Wa*2*e.angle*this.focus,a=this.mapSize.width/this.mapSize.height*this.aspect,o=e.distance||t.far;(i!==t.fov||a!==t.aspect||o!==t.far)&&(t.fov=i,t.aspect=a,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class sM extends ou{constructor(e,t,i=0,a=Math.PI/3,o=0,c=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.distance=i,this.angle=a,this.penumbra=o,this.decay=c,this.map=null,this.shadow=new rM}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class aM extends Zh{constructor(){super(new ii(90,1,.5,500)),this.isPointLightShadow=!0}}class oM extends ou{constructor(e,t,i=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=a,this.shadow=new aM}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class lu extends Y_{constructor(e=-1,t=1,i=1,a=-1,o=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=a,this.near=o,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,a,o,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=o,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let o=i-e,c=i+e,u=a+t,f=a-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=h*this.view.offsetX,c=o+h*this.view.width,u-=m*this.view.offsetY,f=u-m*this.view.height}this.projectionMatrix.makeOrthographic(o,c,u,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class lM extends Zh{constructor(){super(new lu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Sh extends ou{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new lM}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class cM extends ou{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class qo{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const yf=new WeakMap;class uM extends Ka{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ct("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ct("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,a){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=this,c=Wr.get(`image-bitmap:${e}`);if(c!==void 0){if(o.manager.itemStart(e),c.then){c.then(h=>{yf.has(c)===!0?(a&&a(yf.get(c)),o.manager.itemError(e),o.manager.itemEnd(e)):(t&&t(h),o.manager.itemEnd(e))});return}setTimeout(function(){t&&t(c),o.manager.itemEnd(e)},0);return}const u={};u.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",u.headers=this.requestHeader,u.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const f=fetch(e,u).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign({},o.options,{colorSpaceConversion:"none"}))}).then(function(h){return Wr.add(`image-bitmap:${e}`,h),t&&t(h),o.manager.itemEnd(e),h}).catch(function(h){a&&a(h),yf.set(f,h),Wr.remove(`image-bitmap:${e}`),o.manager.itemError(e),o.manager.itemEnd(e)});Wr.add(`image-bitmap:${e}`,f),o.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const La=-90,Ia=1;class dM extends dn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new ii(La,Ia,e,t);a.layers=this.layers,this.add(a);const o=new ii(La,Ia,e,t);o.layers=this.layers,this.add(o);const c=new ii(La,Ia,e,t);c.layers=this.layers,this.add(c);const u=new ii(La,Ia,e,t);u.layers=this.layers,this.add(u);const f=new ii(La,Ia,e,t);f.layers=this.layers,this.add(f);const h=new ii(La,Ia,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,a,o,c,u,f]=t;for(const h of t)this.remove(h);if(e===_r)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===Qo)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,c,u,f,h,m]=this.children,_=e.getRenderTarget(),g=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const R=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(i,0,a),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,1,a),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,2,a),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(i,3,a),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(i,4,a),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.generateMipmaps=R,e.setRenderTarget(i,5,a),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,m),e.setRenderTarget(_,g,x),e.xr.enabled=M,i.texture.needsPMREMUpdate=!0}}class fM extends ii{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Jh="\\[\\]\\.:\\/",hM=new RegExp("["+Jh+"]","g"),Qh="[^"+Jh+"]",pM="[^"+Jh.replace("\\.","")+"]",mM=/((?:WC+[\/:])*)/.source.replace("WC",Qh),gM=/(WCOD+)?/.source.replace("WCOD",pM),_M=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qh),vM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qh),xM=new RegExp("^"+mM+gM+_M+vM+"$"),yM=["material","materials","bones","map"];class SM{constructor(e,t,i){const a=i||Kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,a=this._bindings[i];a!==void 0&&a.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let a=this._targetGroup.nCachedObjects_,o=i.length;a!==o;++a)i[a].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class Kt{constructor(e,t,i){this.path=t,this.parsedPath=i||Kt.parseTrackName(t),this.node=Kt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new Kt.Composite(e,t,i):new Kt(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hM,"")}static parseTrackName(e){const t=xM.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){const o=i.nodeName.substring(a+1);yM.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(o){for(let c=0;c<o.length;c++){const u=o[c];if(u.name===t||u.uuid===t)return u;const f=i(u.children);if(f)return f}return null},a=i(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let a=0,o=i.length;a!==o;++a)e[t++]=i[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let a=0,o=i.length;a!==o;++a)i[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let a=0,o=i.length;a!==o;++a)i[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let a=0,o=i.length;a!==o;++a)i[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,a=t.propertyName;let o=t.propertyIndex;if(e||(e=Kt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ct("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let m=0;m<e.length;m++)if(e[m].name===h){h=m;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}const c=e[a];if(c===void 0){const h=t.nodeName;xt("PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",e);return}let u=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?u=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(u=this.Versioning.MatrixWorldNeedsUpdate);let f=this.BindingType.Direct;if(o!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}f=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=o}else c.fromArray!==void 0&&c.toArray!==void 0?(f=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(f=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=a;this.getValue=this.GetterByBindingType[f],this.setValue=this.SetterByBindingTypeAndVersioning[f][u]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Kt.Composite=SM;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const rp=class rp{constructor(e,t,i,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,a){const o=this.elements;return o[0]=e,o[2]=t,o[1]=i,o[3]=a,this}};rp.prototype.isMatrix2=!0;let T0=rp;function w0(s,e,t,i){const a=MM(i);switch(t){case C_:return s*e;case kh:return s*e/a.components*a.byteLength;case Bh:return s*e/a.components*a.byteLength;case $s:return s*e*2/a.components*a.byteLength;case zh:return s*e*2/a.components*a.byteLength;case P_:return s*e*3/a.components*a.byteLength;case ki:return s*e*4/a.components*a.byteLength;case Vh:return s*e*4/a.components*a.byteLength;case kc:case Bc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case zc:case Vc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Gf:case Xf:return Math.max(s,16)*Math.max(e,8)/4;case Hf:case Wf:return Math.max(s,8)*Math.max(e,8)/2;case jf:case qf:case Kf:case $f:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Yf:case Xc:case Zf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Jf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Qf:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case eh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case th:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case nh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ih:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case rh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case sh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ah:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case oh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case lh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ch:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case uh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case dh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case fh:case hh:case ph:return Math.ceil(s/4)*Math.ceil(e/4)*16;case mh:case gh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case jc:case _h:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function MM(s){switch(s){case Si:case w_:return{byteLength:1,components:1};case Ko:case b_:case Mr:return{byteLength:2,components:1};case Fh:case Oh:return{byteLength:2,components:4};case Sr:case Uh:case Oi:return{byteLength:4,components:1};case A_:case R_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Dh}}));typeof window<"u"&&(window.__THREE__?ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Dh);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function K_(){let s=null,e=!1,t=null,i=null;function a(o,c){i=s.requestAnimationFrame(a),t(o,c)}return{start:function(){e!==!0&&t!==null&&s!==null&&(i=s.requestAnimationFrame(a),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){s=o}}}function EM(s){const e=new WeakMap;function t(u,f){const h=u.array,m=u.usage,_=h.byteLength,g=s.createBuffer();s.bindBuffer(f,g),s.bufferData(f,h,m),u.onUploadCallback();let x;if(h instanceof Float32Array)x=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=s.HALF_FLOAT;else if(h instanceof Uint16Array)u.isFloat16BufferAttribute?x=s.HALF_FLOAT:x=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=s.SHORT;else if(h instanceof Uint32Array)x=s.UNSIGNED_INT;else if(h instanceof Int32Array)x=s.INT;else if(h instanceof Int8Array)x=s.BYTE;else if(h instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:u.version,size:_}}function i(u,f,h){const m=f.array,_=f.updateRanges;if(s.bindBuffer(h,u),_.length===0)s.bufferSubData(h,0,m);else{_.sort((x,M)=>x.start-M.start);let g=0;for(let x=1;x<_.length;x++){const M=_[g],R=_[x];R.start<=M.start+M.count+1?M.count=Math.max(M.count,R.start+R.count-M.start):(++g,_[g]=R)}_.length=g+1;for(let x=0,M=_.length;x<M;x++){const R=_[x];s.bufferSubData(h,R.start*m.BYTES_PER_ELEMENT,m,R.start,R.count)}f.clearUpdateRanges()}f.onUploadCallback()}function a(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function o(u){u.isInterleavedBufferAttribute&&(u=u.data);const f=e.get(u);f&&(s.deleteBuffer(f.buffer),e.delete(u))}function c(u,f){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){const m=e.get(u);(!m||m.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}const h=e.get(u);if(h===void 0)e.set(u,t(u,f));else if(h.version<u.version){if(h.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,u,f),h.version=u.version}}return{get:a,remove:o,update:c}}var TM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wM=`#ifdef USE_ALPHAHASH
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
#endif`,bM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,AM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,RM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,CM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,PM=`#ifdef USE_AOMAP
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
#endif`,NM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,LM=`#ifdef USE_BATCHING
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
#endif`,IM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,DM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,UM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,FM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,OM=`#ifdef USE_IRIDESCENCE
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
#endif`,kM=`#ifdef USE_BUMPMAP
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
#endif`,BM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,VM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,HM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,GM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,WM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,XM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qM=`#define PI 3.141592653589793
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
} // validated`,YM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,KM=`vec3 transformedNormal = objectNormal;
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
#endif`,$M=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ZM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,JM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,QM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eE="gl_FragColor = linearToOutputTexel( gl_FragColor );",tE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nE=`#ifdef USE_ENVMAP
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
#endif`,iE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,rE=`#ifdef USE_ENVMAP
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
#endif`,sE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,aE=`#ifdef USE_ENVMAP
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
#endif`,oE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dE=`#ifdef USE_GRADIENTMAP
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
}`,fE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gE=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_E=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,SE=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,ME=`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,EE=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,TE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,wE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bE=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,AE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,RE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,CE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,PE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,NE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,LE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,IE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,DE=`#if defined( USE_POINTS_UV )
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
#endif`,UE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,FE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,OE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,BE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zE=`#ifdef USE_MORPHTARGETS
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
#endif`,VE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,HE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,GE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,WE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,XE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qE=`#ifdef USE_NORMALMAP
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
#endif`,YE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,KE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$E=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ZE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,JE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,QE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,iT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,aT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,oT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cT=`float getShadowMask() {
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
}`,uT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dT=`#ifdef USE_SKINNING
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
#endif`,fT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hT=`#ifdef USE_SKINNING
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
#endif`,pT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_T=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vT=`#ifdef USE_TRANSMISSION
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
#endif`,xT=`#ifdef USE_TRANSMISSION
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
#endif`,yT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ST=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ET=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const TT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wT=`uniform sampler2D t2D;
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
}`,bT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AT=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,PT=`#include <common>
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
}`,NT=`#if DEPTH_PACKING == 3200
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
}`,LT=`#define DISTANCE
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
}`,IT=`#define DISTANCE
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
}`,DT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,UT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FT=`uniform float scale;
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
}`,OT=`uniform vec3 diffuse;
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
}`,kT=`#include <common>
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
}`,BT=`uniform vec3 diffuse;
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
}`,zT=`#define LAMBERT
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
}`,VT=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,HT=`#define MATCAP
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
}`,GT=`#define MATCAP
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
}`,WT=`#define NORMAL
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
}`,XT=`#define NORMAL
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
}`,jT=`#define PHONG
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
}`,qT=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,YT=`#define STANDARD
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
}`,KT=`#define STANDARD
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
}`,$T=`#define TOON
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
}`,ZT=`#define TOON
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
}`,JT=`uniform float size;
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
}`,QT=`uniform vec3 diffuse;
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
}`,ew=`#include <common>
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
}`,tw=`uniform vec3 color;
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
}`,nw=`uniform float rotation;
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
}`,iw=`uniform vec3 diffuse;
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
}`,wt={alphahash_fragment:TM,alphahash_pars_fragment:wM,alphamap_fragment:bM,alphamap_pars_fragment:AM,alphatest_fragment:RM,alphatest_pars_fragment:CM,aomap_fragment:PM,aomap_pars_fragment:NM,batching_pars_vertex:LM,batching_vertex:IM,begin_vertex:DM,beginnormal_vertex:UM,bsdfs:FM,iridescence_fragment:OM,bumpmap_pars_fragment:kM,clipping_planes_fragment:BM,clipping_planes_pars_fragment:zM,clipping_planes_pars_vertex:VM,clipping_planes_vertex:HM,color_fragment:GM,color_pars_fragment:WM,color_pars_vertex:XM,color_vertex:jM,common:qM,cube_uv_reflection_fragment:YM,defaultnormal_vertex:KM,displacementmap_pars_vertex:$M,displacementmap_vertex:ZM,emissivemap_fragment:JM,emissivemap_pars_fragment:QM,colorspace_fragment:eE,colorspace_pars_fragment:tE,envmap_fragment:nE,envmap_common_pars_fragment:iE,envmap_pars_fragment:rE,envmap_pars_vertex:sE,envmap_physical_pars_fragment:gE,envmap_vertex:aE,fog_vertex:oE,fog_pars_vertex:lE,fog_fragment:cE,fog_pars_fragment:uE,gradientmap_pars_fragment:dE,lightmap_pars_fragment:fE,lights_lambert_fragment:hE,lights_lambert_pars_fragment:pE,lights_pars_begin:mE,lights_toon_fragment:_E,lights_toon_pars_fragment:vE,lights_phong_fragment:xE,lights_phong_pars_fragment:yE,lights_physical_fragment:SE,lights_physical_pars_fragment:ME,lights_fragment_begin:EE,lights_fragment_maps:TE,lights_fragment_end:wE,lightprobes_pars_fragment:bE,logdepthbuf_fragment:AE,logdepthbuf_pars_fragment:RE,logdepthbuf_pars_vertex:CE,logdepthbuf_vertex:PE,map_fragment:NE,map_pars_fragment:LE,map_particle_fragment:IE,map_particle_pars_fragment:DE,metalnessmap_fragment:UE,metalnessmap_pars_fragment:FE,morphinstance_vertex:OE,morphcolor_vertex:kE,morphnormal_vertex:BE,morphtarget_pars_vertex:zE,morphtarget_vertex:VE,normal_fragment_begin:HE,normal_fragment_maps:GE,normal_pars_fragment:WE,normal_pars_vertex:XE,normal_vertex:jE,normalmap_pars_fragment:qE,clearcoat_normal_fragment_begin:YE,clearcoat_normal_fragment_maps:KE,clearcoat_pars_fragment:$E,iridescence_pars_fragment:ZE,opaque_fragment:JE,packing:QE,premultiplied_alpha_fragment:eT,project_vertex:tT,dithering_fragment:nT,dithering_pars_fragment:iT,roughnessmap_fragment:rT,roughnessmap_pars_fragment:sT,shadowmap_pars_fragment:aT,shadowmap_pars_vertex:oT,shadowmap_vertex:lT,shadowmask_pars_fragment:cT,skinbase_vertex:uT,skinning_pars_vertex:dT,skinning_vertex:fT,skinnormal_vertex:hT,specularmap_fragment:pT,specularmap_pars_fragment:mT,tonemapping_fragment:gT,tonemapping_pars_fragment:_T,transmission_fragment:vT,transmission_pars_fragment:xT,uv_pars_fragment:yT,uv_pars_vertex:ST,uv_vertex:MT,worldpos_vertex:ET,background_vert:TT,background_frag:wT,backgroundCube_vert:bT,backgroundCube_frag:AT,cube_vert:RT,cube_frag:CT,depth_vert:PT,depth_frag:NT,distance_vert:LT,distance_frag:IT,equirect_vert:DT,equirect_frag:UT,linedashed_vert:FT,linedashed_frag:OT,meshbasic_vert:kT,meshbasic_frag:BT,meshlambert_vert:zT,meshlambert_frag:VT,meshmatcap_vert:HT,meshmatcap_frag:GT,meshnormal_vert:WT,meshnormal_frag:XT,meshphong_vert:jT,meshphong_frag:qT,meshphysical_vert:YT,meshphysical_frag:KT,meshtoon_vert:$T,meshtoon_frag:ZT,points_vert:JT,points_frag:QT,shadow_vert:ew,shadow_frag:tw,sprite_vert:nw,sprite_frag:iw},We={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Et}},envmap:{envMap:{value:null},envMapRotation:{value:new Et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Et},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new ee},probesMax:{value:new ee},probesResolution:{value:new ee}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0},uvTransform:{value:new Et}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}}},pr={basic:{uniforms:ti([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:ti([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Mt(0)},envMapIntensity:{value:1}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:ti([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:ti([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:ti([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new Mt(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:ti([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:ti([We.points,We.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:ti([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:ti([We.common,We.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:ti([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:ti([We.sprite,We.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Et}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distance:{uniforms:ti([We.common,We.displacementmap,{referencePosition:{value:new ee},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distance_vert,fragmentShader:wt.distance_frag},shadow:{uniforms:ti([We.lights,We.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};pr.physical={uniforms:ti([pr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Et},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Et},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Et},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Et},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Et},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Et}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};const Dc={r:0,b:0,g:0},rw=new At,$_=new Et;$_.set(-1,0,0,0,1,0,0,0,1);function sw(s,e,t,i,a,o){const c=new Mt(0);let u=a===!0?0:1,f,h,m=null,_=0,g=null;function x(I){let B=I.isScene===!0?I.background:null;if(B&&B.isTexture){const P=I.backgroundBlurriness>0;B=e.get(B,P)}return B}function M(I){let B=!1;const P=x(I);P===null?y(c,u):P&&P.isColor&&(y(P,1),B=!0);const N=s.xr.getEnvironmentBlendMode();N==="additive"?t.buffers.color.setClear(0,0,0,1,o):N==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(s.autoClear||B)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function R(I,B){const P=x(B);P&&(P.isCubeTexture||P.mapping===iu)?(h===void 0&&(h=new fi(new rl(1,1,1),new Er({name:"BackgroundCubeMaterial",uniforms:Xa(pr.backgroundCube.uniforms),vertexShader:pr.backgroundCube.vertexShader,fragmentShader:pr.backgroundCube.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,C,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=P,h.material.uniforms.backgroundBlurriness.value=B.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(rw.makeRotationFromEuler(B.backgroundRotation)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply($_),h.material.toneMapped=It.getTransfer(P.colorSpace)!==qt,(m!==P||_!==P.version||g!==s.toneMapping)&&(h.material.needsUpdate=!0,m=P,_=P.version,g=s.toneMapping),h.layers.enableAll(),I.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(f===void 0&&(f=new fi(new sl(2,2),new Er({name:"BackgroundMaterial",uniforms:Xa(pr.background.uniforms),vertexShader:pr.background.vertexShader,fragmentShader:pr.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(f)),f.material.uniforms.t2D.value=P,f.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,f.material.toneMapped=It.getTransfer(P.colorSpace)!==qt,P.matrixAutoUpdate===!0&&P.updateMatrix(),f.material.uniforms.uvTransform.value.copy(P.matrix),(m!==P||_!==P.version||g!==s.toneMapping)&&(f.material.needsUpdate=!0,m=P,_=P.version,g=s.toneMapping),f.layers.enableAll(),I.unshift(f,f.geometry,f.material,0,0,null))}function y(I,B){I.getRGB(Dc,W_(s)),t.buffers.color.setClear(Dc.r,Dc.g,Dc.b,B,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return c},setClearColor:function(I,B=1){c.set(I),u=B,y(c,u)},getClearAlpha:function(){return u},setClearAlpha:function(I){u=I,y(c,u)},render:M,addToRenderList:R,dispose:S}}function aw(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},a=g(null);let o=a,c=!1;function u(J,se,le,Q,V){let W=!1;const K=_(J,Q,le,se);o!==K&&(o=K,h(o.object)),W=x(J,Q,le,V),W&&M(J,Q,le,V),V!==null&&e.update(V,s.ELEMENT_ARRAY_BUFFER),(W||c)&&(c=!1,P(J,se,le,Q),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function f(){return s.createVertexArray()}function h(J){return s.bindVertexArray(J)}function m(J){return s.deleteVertexArray(J)}function _(J,se,le,Q){const V=Q.wireframe===!0;let W=i[se.id];W===void 0&&(W={},i[se.id]=W);const K=J.isInstancedMesh===!0?J.id:0;let q=W[K];q===void 0&&(q={},W[K]=q);let $=q[le.id];$===void 0&&($={},q[le.id]=$);let O=$[V];return O===void 0&&(O=g(f()),$[V]=O),O}function g(J){const se=[],le=[],Q=[];for(let V=0;V<t;V++)se[V]=0,le[V]=0,Q[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:se,enabledAttributes:le,attributeDivisors:Q,object:J,attributes:{},index:null}}function x(J,se,le,Q){const V=o.attributes,W=se.attributes;let K=0;const q=le.getAttributes();for(const $ in q)if(q[$].location>=0){const L=V[$];let Z=W[$];if(Z===void 0&&($==="instanceMatrix"&&J.instanceMatrix&&(Z=J.instanceMatrix),$==="instanceColor"&&J.instanceColor&&(Z=J.instanceColor)),L===void 0||L.attribute!==Z||Z&&L.data!==Z.data)return!0;K++}return o.attributesNum!==K||o.index!==Q}function M(J,se,le,Q){const V={},W=se.attributes;let K=0;const q=le.getAttributes();for(const $ in q)if(q[$].location>=0){let L=W[$];L===void 0&&($==="instanceMatrix"&&J.instanceMatrix&&(L=J.instanceMatrix),$==="instanceColor"&&J.instanceColor&&(L=J.instanceColor));const Z={};Z.attribute=L,L&&L.data&&(Z.data=L.data),V[$]=Z,K++}o.attributes=V,o.attributesNum=K,o.index=Q}function R(){const J=o.newAttributes;for(let se=0,le=J.length;se<le;se++)J[se]=0}function y(J){S(J,0)}function S(J,se){const le=o.newAttributes,Q=o.enabledAttributes,V=o.attributeDivisors;le[J]=1,Q[J]===0&&(s.enableVertexAttribArray(J),Q[J]=1),V[J]!==se&&(s.vertexAttribDivisor(J,se),V[J]=se)}function I(){const J=o.newAttributes,se=o.enabledAttributes;for(let le=0,Q=se.length;le<Q;le++)se[le]!==J[le]&&(s.disableVertexAttribArray(le),se[le]=0)}function B(J,se,le,Q,V,W,K){K===!0?s.vertexAttribIPointer(J,se,le,V,W):s.vertexAttribPointer(J,se,le,Q,V,W)}function P(J,se,le,Q){R();const V=Q.attributes,W=le.getAttributes(),K=se.defaultAttributeValues;for(const q in W){const $=W[q];if($.location>=0){let O=V[q];if(O===void 0&&(q==="instanceMatrix"&&J.instanceMatrix&&(O=J.instanceMatrix),q==="instanceColor"&&J.instanceColor&&(O=J.instanceColor)),O!==void 0){const L=O.normalized,Z=O.itemSize,ae=e.get(O);if(ae===void 0)continue;const ye=ae.buffer,Le=ae.type,De=ae.bytesPerElement,ie=Le===s.INT||Le===s.UNSIGNED_INT||O.gpuType===Uh;if(O.isInterleavedBufferAttribute){const ce=O.data,Me=ce.stride,we=O.offset;if(ce.isInstancedInterleavedBuffer){for(let be=0;be<$.locationSize;be++)S($.location+be,ce.meshPerAttribute);J.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let be=0;be<$.locationSize;be++)y($.location+be);s.bindBuffer(s.ARRAY_BUFFER,ye);for(let be=0;be<$.locationSize;be++)B($.location+be,Z/$.locationSize,Le,L,Me*De,(we+Z/$.locationSize*be)*De,ie)}else{if(O.isInstancedBufferAttribute){for(let ce=0;ce<$.locationSize;ce++)S($.location+ce,O.meshPerAttribute);J.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ce=0;ce<$.locationSize;ce++)y($.location+ce);s.bindBuffer(s.ARRAY_BUFFER,ye);for(let ce=0;ce<$.locationSize;ce++)B($.location+ce,Z/$.locationSize,Le,L,Z*De,Z/$.locationSize*ce*De,ie)}}else if(K!==void 0){const L=K[q];if(L!==void 0)switch(L.length){case 2:s.vertexAttrib2fv($.location,L);break;case 3:s.vertexAttrib3fv($.location,L);break;case 4:s.vertexAttrib4fv($.location,L);break;default:s.vertexAttrib1fv($.location,L)}}}}I()}function N(){D();for(const J in i){const se=i[J];for(const le in se){const Q=se[le];for(const V in Q){const W=Q[V];for(const K in W)m(W[K].object),delete W[K];delete Q[V]}}delete i[J]}}function C(J){if(i[J.id]===void 0)return;const se=i[J.id];for(const le in se){const Q=se[le];for(const V in Q){const W=Q[V];for(const K in W)m(W[K].object),delete W[K];delete Q[V]}}delete i[J.id]}function U(J){for(const se in i){const le=i[se];for(const Q in le){const V=le[Q];if(V[J.id]===void 0)continue;const W=V[J.id];for(const K in W)m(W[K].object),delete W[K];delete V[J.id]}}}function T(J){for(const se in i){const le=i[se],Q=J.isInstancedMesh===!0?J.id:0,V=le[Q];if(V!==void 0){for(const W in V){const K=V[W];for(const q in K)m(K[q].object),delete K[q];delete V[W]}delete le[Q],Object.keys(le).length===0&&delete i[se]}}}function D(){X(),c=!0,o!==a&&(o=a,h(o.object))}function X(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:u,reset:D,resetDefaultState:X,dispose:N,releaseStatesOfGeometry:C,releaseStatesOfObject:T,releaseStatesOfProgram:U,initAttributes:R,enableAttribute:y,disableUnusedAttributes:I}}function ow(s,e,t){let i;function a(f){i=f}function o(f,h){s.drawArrays(i,f,h),t.update(h,i,1)}function c(f,h,m){m!==0&&(s.drawArraysInstanced(i,f,h,m),t.update(h,i,m))}function u(f,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,h,0,m);let g=0;for(let x=0;x<m;x++)g+=h[x];t.update(g,i,1)}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=u}function lw(s,e,t,i){let a;function o(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const U=e.get("EXT_texture_filter_anisotropic");a=s.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function c(U){return!(U!==ki&&i.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(U){const T=U===Mr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==Si&&U!==Oi&&!T&&i.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function f(U){if(U==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const m=f(h);m!==h&&(ct("WebGLRenderer:",h,"not supported, using",m,"instead."),h=m);const _=t.logarithmicDepthBuffer===!0,g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&g===!1&&ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const x=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=s.getParameter(s.MAX_TEXTURE_SIZE),y=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),S=s.getParameter(s.MAX_VERTEX_ATTRIBS),I=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),B=s.getParameter(s.MAX_VARYING_VECTORS),P=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),N=s.getParameter(s.MAX_SAMPLES),C=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:f,textureFormatReadable:c,textureTypeReadable:u,precision:h,logarithmicDepthBuffer:_,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:M,maxTextureSize:R,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:I,maxVaryings:B,maxFragmentUniforms:P,maxSamples:N,samples:C}}function cw(s){const e=this;let t=null,i=0,a=!1,o=!1;const c=new xs,u=new Et,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(_,g){const x=_.length!==0||g||i!==0||a;return a=g,i=_.length,x},this.beginShadows=function(){o=!0,m(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(_,g){t=m(_,g,0)},this.setState=function(_,g,x){const M=_.clippingPlanes,R=_.clipIntersection,y=_.clipShadows,S=s.get(_);if(!a||M===null||M.length===0||o&&!y)o?m(null):h();else{const I=o?0:i,B=I*4;let P=S.clippingState||null;f.value=P,P=m(M,g,B,x);for(let N=0;N!==B;++N)P[N]=t[N];S.clippingState=P,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=I}};function h(){f.value!==t&&(f.value=t,f.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function m(_,g,x,M){const R=_!==null?_.length:0;let y=null;if(R!==0){if(y=f.value,M!==!0||y===null){const S=x+R*4,I=g.matrixWorldInverse;u.getNormalMatrix(I),(y===null||y.length<S)&&(y=new Float32Array(S));for(let B=0,P=x;B!==R;++B,P+=4)c.copy(_[B]).applyMatrix4(I,u),c.normal.toArray(y,P),y[P+3]=c.constant}f.value=y,f.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,y}}const Oa=4,uw=6,dw=20,fw=256,ko=new lu,b0=new Mt;let Sf=null,Mf=0,Ef=0,Tf=!1;const hw=new ee,Hs=new ee;class A0{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,a=100,o={}){const{size:c=256,position:u=hw}=o;Sf=this._renderer.getRenderTarget(),Mf=this._renderer.getActiveCubeFace(),Ef=this._renderer.getActiveMipmapLevel(),Tf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(c);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(e,i,a,f,u),t>0&&this._blur(f,0,0,t),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=P0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=C0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Sf,Mf,Ef),this._renderer.xr.enabled=Tf,e.scissorTest=!1,Da(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ks||e.mapping===Ha?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sf=this._renderer.getRenderTarget(),Mf=this._renderer.getActiveCubeFace(),Ef=this._renderer.getActiveMipmapLevel(),Tf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:An,minFilter:An,generateMipmaps:!1,type:Mr,format:ki,colorSpace:Ei,depthBuffer:!1},a=R0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=R0(e,t,i);const{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=pw(o)),this._blurMaterial=gw(o,e,t),this._ggxMaterial=mw(o,e,t)}return a}_compileMaterial(e){const t=new fi(new Kn,e);this._renderer.compile(t,ko)}_sceneToCubeUV(e,t,i,a,o){const f=new ii(90,1,t,i),h=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],_=this._renderer,g=_.autoClear,x=_.toneMapping;_.getClearColor(b0),_.toneMapping=xr,_.autoClear=!1,_.state.buffers.depth.getReversed()&&(_.setRenderTarget(a),_.clearDepth(),_.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new fi(new rl,new Ms({name:"PMREM.Background",side:di,depthWrite:!1,depthTest:!1})));const R=this._backgroundBox,y=R.material;let S=!1;const I=e.background;I?I.isColor&&(y.color.copy(I),e.background=null,S=!0):(y.color.copy(b0),S=!0);for(let B=0;B<6;B++){const P=B%3;P===0?(f.up.set(0,h[B],0),f.position.set(o.x,o.y,o.z),f.lookAt(o.x+m[B],o.y,o.z)):P===1?(f.up.set(0,0,h[B]),f.position.set(o.x,o.y,o.z),f.lookAt(o.x,o.y+m[B],o.z)):(f.up.set(0,h[B],0),f.position.set(o.x,o.y,o.z),f.lookAt(o.x,o.y,o.z+m[B]));const N=this._cubeSize;Da(a,P*N,B>2?N:0,N,N),_.setRenderTarget(a),S&&_.render(R,f),_.render(e,f)}_.toneMapping=x,_.autoClear=g,e.background=I}_textureToCubeUV(e,t){const i=this._renderer,a=e.mapping===Ks||e.mapping===Ha;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=P0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=C0());const o=a?this._cubemapMaterial:this._equirectMaterial,c=this._lodMeshes[0];c.material=o;const u=o.uniforms;u.envMap.value=e;const f=this._cubeSize;Da(t,0,0,3*f,2*f),i.setRenderTarget(t),i.render(c,ko)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const a=this._lodMeshes.length;for(let o=1;o<a;o++)this._applyGGXFilter(e,o-1,o);t.autoClear=i}_applyGGXFilter(e,t,i){const a=this._renderer,o=this._pingPongRenderTarget,c=this._ggxMaterial,u=this._lodMeshes[i];u.material=c;const f=c.uniforms,h=i/(this._lodMeshes.length-1),m=t/(this._lodMeshes.length-1),_=Math.sqrt(h*h-m*m),g=h*1.25,x=_*g,{_lodMax:M}=this,R=this._sizeLods[i],y=3*R*(i>M-Oa?i-M+Oa:0),S=4*(this._cubeSize-R);f.envMap.value=e.texture,f.roughness.value=x,f.mipInt.value=M-t,Da(o,y,S,3*R,2*R),a.setRenderTarget(o),a.render(u,ko),f.envMap.value=o.texture,f.roughness.value=0,f.mipInt.value=M-i,Da(e,y,S,3*R,2*R),a.setRenderTarget(e),a.render(u,ko)}_blur(e,t,i,a){const o=this._pingPongRenderTarget,c=Math.min(a,Math.PI)/Math.SQRT2;this._blurPass(e,o,t,i,c),this._blurPass(o,e,i,i,c)}_blurPass(e,t,i,a,o){const c=this._renderer,u=this._blurMaterial,f=this._lodMeshes[a];f.material=u;const h=u.uniforms;h.envMap.value=e.texture,h.sigma.value=o,h.mipInt.value=this._lodMax-i;const m=this._sizeLods[a],_=3*m*(a>this._lodMax-Oa?a-this._lodMax+Oa:0),g=4*(this._cubeSize-m);Da(t,_,g,3*m,2*m),c.setRenderTarget(t),c.render(f,ko)}}function pw(s){const e=[],t=[];let i=s;const a=s-Oa+1+uw;for(let o=0;o<a;o++){const c=Math.pow(2,i);e.push(c);const u=1/(c-2),f=-u,h=1+u,m=[f,f,h,f,h,h,f,f,h,h,f,h],_=6,g=6,x=3,M=new Float32Array(x*g*_),R=new Float32Array(x*g*_);for(let S=0;S<_;S++){const I=S%3*2/3-1,B=S>2?0:-1,P=[I,B,0,I+2/3,B,0,I+2/3,B+1,0,I,B,0,I+2/3,B+1,0,I,B+1,0];M.set(P,x*g*S);for(let N=0;N<g;N++){const C=m[N*2]*2-1,U=m[N*2+1]*2-1;S===0?Hs.set(1,U,C):S===1?Hs.set(-C,1,-U):S===2?Hs.set(-C,U,1):S===3?Hs.set(-1,U,-C):S===4?Hs.set(-C,-1,U):Hs.set(C,U,-1),Hs.toArray(R,(S*g+N)*x)}}const y=new Kn;y.setAttribute("position",new Yn(M,x)),y.setAttribute("outputDirection",new Yn(R,x)),t.push(new fi(y,null)),i>Oa&&i--}return{lodMeshes:t,sizeLods:e}}function R0(s,e,t){const i=new nr(s,e,t);return i.texture.mapping=iu,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Da(s,e,t,i,a){s.viewport.set(e,t,i,a),s.scissor.set(e,t,i,a)}function mw(s,e,t){return new Er({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:fw,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:cu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Xr,depthTest:!1,depthWrite:!1})}function gw(s,e,t){return new Er({name:"SphericalGaussianBlur",defines:{SAMPLES:dw,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:cu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Xr,depthTest:!1,depthWrite:!1})}function C0(){return new Er({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cu(),fragmentShader:`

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
		`,blending:Xr,depthTest:!1,depthWrite:!1})}function P0(){return new Er({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xr,depthTest:!1,depthWrite:!1})}function cu(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class Z_ extends nr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new H_(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new rl(5,5,5),o=new Er({name:"CubemapFromEquirect",uniforms:Xa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:di,blending:Xr});o.uniforms.tEquirect.value=t;const c=new fi(a,o),u=t.minFilter;return t.minFilter===Gr&&(t.minFilter=An),new dM(1,10,this).update(e,c),t.minFilter=u,c.geometry.dispose(),c.material.dispose(),this}clear(e,t=!0,i=!0,a=!0){const o=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,i,a);e.setRenderTarget(o)}}function _w(s){let e=new WeakMap,t=new WeakMap,i=null;function a(g,x=!1){return g==null?null:x?c(g):o(g)}function o(g){if(g&&g.isTexture){const x=g.mapping;if(x===Wd||x===Xd)if(e.has(g)){const M=e.get(g).texture;return u(M,g.mapping)}else{const M=g.image;if(M&&M.height>0){const R=new Z_(M.height);return R.fromEquirectangularTexture(s,g),e.set(g,R),g.addEventListener("dispose",h),u(R.texture,g.mapping)}else return null}}return g}function c(g){if(g&&g.isTexture){const x=g.mapping,M=x===Wd||x===Xd,R=x===Ks||x===Ha;if(M||R){let y=t.get(g);const S=y!==void 0?y.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==S)return i===null&&(i=new A0(s)),y=M?i.fromEquirectangular(g,y):i.fromCubemap(g,y),y.texture.pmremVersion=g.pmremVersion,t.set(g,y),y.texture;if(y!==void 0)return y.texture;{const I=g.image;return M&&I&&I.height>0||R&&I&&f(I)?(i===null&&(i=new A0(s)),y=M?i.fromEquirectangular(g):i.fromCubemap(g),y.texture.pmremVersion=g.pmremVersion,t.set(g,y),g.addEventListener("dispose",m),y.texture):null}}}return g}function u(g,x){return x===Wd?g.mapping=Ks:x===Xd&&(g.mapping=Ha),g}function f(g){let x=0;const M=6;for(let R=0;R<M;R++)g[R]!==void 0&&x++;return x===M}function h(g){const x=g.target;x.removeEventListener("dispose",h);const M=e.get(x);M!==void 0&&(e.delete(x),M.dispose())}function m(g){const x=g.target;x.removeEventListener("dispose",m);const M=t.get(x);M!==void 0&&(t.delete(x),M.dispose())}function _(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:_}}function vw(s){const e={};function t(i){if(e[i]!==void 0)return e[i];const a=s.getExtension(i);return e[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&ka("WebGLRenderer: "+i+" extension not supported."),a}}}function xw(s,e,t,i){const a={},o=new WeakMap;function c(_){const g=_.target;g.index!==null&&e.remove(g.index);for(const M in g.attributes)e.remove(g.attributes[M]);g.removeEventListener("dispose",c),delete a[g.id];const x=o.get(g);x&&(e.remove(x),o.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function u(_,g){return a[g.id]===!0||(g.addEventListener("dispose",c),a[g.id]=!0,t.memory.geometries++),g}function f(_){const g=_.attributes;for(const x in g)e.update(g[x],s.ARRAY_BUFFER)}function h(_){const g=[],x=_.index,M=_.attributes.position;let R=0;if(M===void 0)return;if(x!==null){const I=x.array;R=x.version;for(let B=0,P=I.length;B<P;B+=3){const N=I[B+0],C=I[B+1],U=I[B+2];g.push(N,C,C,U,U,N)}}else{const I=M.array;R=M.version;for(let B=0,P=I.length/3-1;B<P;B+=3){const N=B+0,C=B+1,U=B+2;g.push(N,C,C,U,U,N)}}const y=new(M.count>=65535?k_:O_)(g,1);y.version=R;const S=o.get(_);S&&e.remove(S),o.set(_,y)}function m(_){const g=o.get(_);if(g){const x=_.index;x!==null&&g.version<x.version&&h(_)}else h(_);return o.get(_)}return{get:u,update:f,getWireframeAttribute:m}}function yw(s,e,t){let i;function a(_){i=_}let o,c;function u(_){o=_.type,c=_.bytesPerElement}function f(_,g){s.drawElements(i,g,o,_*c),t.update(g,i,1)}function h(_,g,x){x!==0&&(s.drawElementsInstanced(i,g,o,_*c,x),t.update(g,i,x))}function m(_,g,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,o,_,0,x);let R=0;for(let y=0;y<x;y++)R+=g[y];t.update(R,i,1)}this.setMode=a,this.setIndex=u,this.render=f,this.renderInstances=h,this.renderMultiDraw=m}function Sw(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,c,u){switch(t.calls++,c){case s.TRIANGLES:t.triangles+=u*(o/3);break;case s.LINES:t.lines+=u*(o/2);break;case s.LINE_STRIP:t.lines+=u*(o-1);break;case s.LINE_LOOP:t.lines+=u*o;break;case s.POINTS:t.points+=u*o;break;default:xt("WebGLInfo: Unknown draw mode:",c);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:i}}function Mw(s,e,t){const i=new WeakMap,a=new $t;function o(c,u,f){const h=c.morphTargetInfluences,m=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,_=m!==void 0?m.length:0;let g=i.get(u);if(g===void 0||g.count!==_){let X=function(){T.dispose(),i.delete(u),u.removeEventListener("dispose",X)};var x=X;g!==void 0&&g.texture.dispose();const M=u.morphAttributes.position!==void 0,R=u.morphAttributes.normal!==void 0,y=u.morphAttributes.color!==void 0,S=u.morphAttributes.position||[],I=u.morphAttributes.normal||[],B=u.morphAttributes.color||[];let P=0;M===!0&&(P=1),R===!0&&(P=2),y===!0&&(P=3);let N=u.attributes.position.count*P,C=1;N>e.maxTextureSize&&(C=Math.ceil(N/e.maxTextureSize),N=e.maxTextureSize);const U=new Float32Array(N*C*4*_),T=new D_(U,N,C,_);T.type=Oi,T.needsUpdate=!0;const D=P*4;for(let J=0;J<_;J++){const se=S[J],le=I[J],Q=B[J],V=N*C*4*J;for(let W=0;W<se.count;W++){const K=W*D;M===!0&&(a.fromBufferAttribute(se,W),U[V+K+0]=a.x,U[V+K+1]=a.y,U[V+K+2]=a.z,U[V+K+3]=0),R===!0&&(a.fromBufferAttribute(le,W),U[V+K+4]=a.x,U[V+K+5]=a.y,U[V+K+6]=a.z,U[V+K+7]=0),y===!0&&(a.fromBufferAttribute(Q,W),U[V+K+8]=a.x,U[V+K+9]=a.y,U[V+K+10]=a.z,U[V+K+11]=Q.itemSize===4?a.w:1)}}g={count:_,texture:T,size:new Ut(N,C)},i.set(u,g),u.addEventListener("dispose",X)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)f.getUniforms().setValue(s,"morphTexture",c.morphTexture,t);else{let M=0;for(let y=0;y<h.length;y++)M+=h[y];const R=u.morphTargetsRelative?1:1-M;f.getUniforms().setValue(s,"morphTargetBaseInfluence",R),f.getUniforms().setValue(s,"morphTargetInfluences",h)}f.getUniforms().setValue(s,"morphTargetsTexture",g.texture,t),f.getUniforms().setValue(s,"morphTargetsTextureSize",g.size)}return{update:o}}function Ew(s,e,t,i,a){let o=new WeakMap;function c(h){const m=a.render.frame,_=h.geometry,g=e.get(h,_);if(o.get(g)!==m&&(e.update(g),o.set(g,m)),h.isInstancedMesh&&(h.hasEventListener("dispose",f)===!1&&h.addEventListener("dispose",f),o.get(h)!==m&&(t.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,s.ARRAY_BUFFER),o.set(h,m))),h.isSkinnedMesh){const x=h.skeleton;o.get(x)!==m&&(x.update(),o.set(x,m))}return g}function u(){o=new WeakMap}function f(h){const m=h.target;m.removeEventListener("dispose",f),i.releaseStatesOfObject(m),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:c,dispose:u}}const Tw={[g_]:"LINEAR_TONE_MAPPING",[__]:"REINHARD_TONE_MAPPING",[v_]:"CINEON_TONE_MAPPING",[x_]:"ACES_FILMIC_TONE_MAPPING",[S_]:"AGX_TONE_MAPPING",[M_]:"NEUTRAL_TONE_MAPPING",[y_]:"CUSTOM_TONE_MAPPING"};function ww(s,e,t,i,a,o){const c=new nr(e,t,{type:s,depthBuffer:a,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let u=null,f=null;const h=new Kn;h.setAttribute("position",new Bi([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Bi([0,2,0,0,2,0],2));const m=new kS({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),_=new fi(h,m),g=new lu(-1,1,1,-1,0,1);let x=null,M=null,R=!1,y,S=null,I=[],B=!1;this.setSize=function(P,N){c.setSize(P,N),u!==null&&u.setSize(P,N),f!==null&&f.setSize(P,N);for(let C=0;C<I.length;C++){const U=I[C];U.setSize&&U.setSize(P,N)}},this.setEffects=function(P){I=P,B=I.length>0&&I[0].isRenderPass===!0;const N=c.width,C=c.height;I.length>0&&u===null&&(u=new nr(N,C,{type:Mr,depthBuffer:!1,stencilBuffer:!1}),f=new nr(N,C,{type:Mr,depthBuffer:!1,stencilBuffer:!1}));for(let U=0;U<I.length;U++){const T=I[U];T.setSize&&T.setSize(N,C)}},this.begin=function(P,N){if(R||P.toneMapping===xr&&I.length===0)return!1;if(S=N,N!==null){const C=N.width,U=N.height;(c.width!==C||c.height!==U)&&this.setSize(C,U)}return B===!1&&P.setRenderTarget(c),y=P.toneMapping,P.toneMapping=xr,!0},this.hasRenderPass=function(){return B},this.end=function(P,N){P.toneMapping=y,R=!0;let C=c,U=u;for(let T=0;T<I.length;T++){const D=I[T];D.enabled!==!1&&(D.render(P,U,C,N),D.needsSwap!==!1&&(C=U,U=U===u?f:u))}if(x!==P.outputColorSpace||M!==P.toneMapping){x=P.outputColorSpace,M=P.toneMapping,m.defines={},It.getTransfer(x)===qt&&(m.defines.SRGB_TRANSFER="");const T=Tw[M];T&&(m.defines[T]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=C.texture,P.setRenderTarget(S),P.render(_,g),S=null,R=!1},this.isCompositing=function(){return R},this.dispose=function(){c.dispose(),u!==null&&u.dispose(),f!==null&&f.dispose(),h.dispose(),m.dispose()}}const J_=new Rn,Mh=new tl(1,1),Q_=new D_,ev=new oS,tv=new H_,N0=[],L0=[],I0=new Float32Array(16),D0=new Float32Array(9),U0=new Float32Array(4);function $a(s,e,t){const i=s[0];if(i<=0||i>0)return s;const a=e*t;let o=N0[a];if(o===void 0&&(o=new Float32Array(a),N0[a]=o),e!==0){i.toArray(o,0);for(let c=1,u=0;c!==e;++c)u+=t,s[c].toArray(o,u)}return o}function Cn(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function Pn(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function uu(s,e){let t=L0[e];t===void 0&&(t=new Int32Array(e),L0[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function bw(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Aw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;s.uniform2fv(this.addr,e),Pn(t,e)}}function Rw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Cn(t,e))return;s.uniform3fv(this.addr,e),Pn(t,e)}}function Cw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;s.uniform4fv(this.addr,e),Pn(t,e)}}function Pw(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(Cn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Pn(t,e)}else{if(Cn(t,i))return;U0.set(i),s.uniformMatrix2fv(this.addr,!1,U0),Pn(t,i)}}function Nw(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(Cn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Pn(t,e)}else{if(Cn(t,i))return;D0.set(i),s.uniformMatrix3fv(this.addr,!1,D0),Pn(t,i)}}function Lw(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(Cn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Pn(t,e)}else{if(Cn(t,i))return;I0.set(i),s.uniformMatrix4fv(this.addr,!1,I0),Pn(t,i)}}function Iw(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Dw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;s.uniform2iv(this.addr,e),Pn(t,e)}}function Uw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;s.uniform3iv(this.addr,e),Pn(t,e)}}function Fw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;s.uniform4iv(this.addr,e),Pn(t,e)}}function Ow(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function kw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;s.uniform2uiv(this.addr,e),Pn(t,e)}}function Bw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;s.uniform3uiv(this.addr,e),Pn(t,e)}}function zw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;s.uniform4uiv(this.addr,e),Pn(t,e)}}function Vw(s,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(s.uniform1i(this.addr,a),i[0]=a);let o;this.type===s.SAMPLER_2D_SHADOW?(Mh.compareFunction=t.isReversedDepthBuffer()?Gh:Hh,o=Mh):o=J_,t.setTexture2D(e||o,a)}function Hw(s,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(s.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(e||ev,a)}function Gw(s,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(s.uniform1i(this.addr,a),i[0]=a),t.setTextureCube(e||tv,a)}function Ww(s,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(s.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(e||Q_,a)}function Xw(s){switch(s){case 5126:return bw;case 35664:return Aw;case 35665:return Rw;case 35666:return Cw;case 35674:return Pw;case 35675:return Nw;case 35676:return Lw;case 5124:case 35670:return Iw;case 35667:case 35671:return Dw;case 35668:case 35672:return Uw;case 35669:case 35673:return Fw;case 5125:return Ow;case 36294:return kw;case 36295:return Bw;case 36296:return zw;case 35678:case 36198:case 36298:case 36306:case 35682:return Vw;case 35679:case 36299:case 36307:return Hw;case 35680:case 36300:case 36308:case 36293:return Gw;case 36289:case 36303:case 36311:case 36292:return Ww}}function jw(s,e){s.uniform1fv(this.addr,e)}function qw(s,e){const t=$a(e,this.size,2);s.uniform2fv(this.addr,t)}function Yw(s,e){const t=$a(e,this.size,3);s.uniform3fv(this.addr,t)}function Kw(s,e){const t=$a(e,this.size,4);s.uniform4fv(this.addr,t)}function $w(s,e){const t=$a(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Zw(s,e){const t=$a(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Jw(s,e){const t=$a(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Qw(s,e){s.uniform1iv(this.addr,e)}function eb(s,e){s.uniform2iv(this.addr,e)}function tb(s,e){s.uniform3iv(this.addr,e)}function nb(s,e){s.uniform4iv(this.addr,e)}function ib(s,e){s.uniform1uiv(this.addr,e)}function rb(s,e){s.uniform2uiv(this.addr,e)}function sb(s,e){s.uniform3uiv(this.addr,e)}function ab(s,e){s.uniform4uiv(this.addr,e)}function ob(s,e,t){const i=this.cache,a=e.length,o=uu(t,a);Cn(i,o)||(s.uniform1iv(this.addr,o),Pn(i,o));let c;this.type===s.SAMPLER_2D_SHADOW?c=Mh:c=J_;for(let u=0;u!==a;++u)t.setTexture2D(e[u]||c,o[u])}function lb(s,e,t){const i=this.cache,a=e.length,o=uu(t,a);Cn(i,o)||(s.uniform1iv(this.addr,o),Pn(i,o));for(let c=0;c!==a;++c)t.setTexture3D(e[c]||ev,o[c])}function cb(s,e,t){const i=this.cache,a=e.length,o=uu(t,a);Cn(i,o)||(s.uniform1iv(this.addr,o),Pn(i,o));for(let c=0;c!==a;++c)t.setTextureCube(e[c]||tv,o[c])}function ub(s,e,t){const i=this.cache,a=e.length,o=uu(t,a);Cn(i,o)||(s.uniform1iv(this.addr,o),Pn(i,o));for(let c=0;c!==a;++c)t.setTexture2DArray(e[c]||Q_,o[c])}function db(s){switch(s){case 5126:return jw;case 35664:return qw;case 35665:return Yw;case 35666:return Kw;case 35674:return $w;case 35675:return Zw;case 35676:return Jw;case 5124:case 35670:return Qw;case 35667:case 35671:return eb;case 35668:case 35672:return tb;case 35669:case 35673:return nb;case 5125:return ib;case 36294:return rb;case 36295:return sb;case 36296:return ab;case 35678:case 36198:case 36298:case 36306:case 35682:return ob;case 35679:case 36299:case 36307:return lb;case 35680:case 36300:case 36308:case 36293:return cb;case 36289:case 36303:case 36311:case 36292:return ub}}class fb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Xw(t.type)}}class hb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=db(t.type)}}class pb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const a=this.seq;for(let o=0,c=a.length;o!==c;++o){const u=a[o];u.setValue(e,t[u.id],i)}}}const wf=/(\w+)(\])?(\[|\.)?/g;function F0(s,e){s.seq.push(e),s.map[e.id]=e}function mb(s,e,t){const i=s.name,a=i.length;for(wf.lastIndex=0;;){const o=wf.exec(i),c=wf.lastIndex;let u=o[1];const f=o[2]==="]",h=o[3];if(f&&(u=u|0),h===void 0||h==="["&&c+2===a){F0(t,h===void 0?new fb(u,s,e):new hb(u,s,e));break}else{let _=t.map[u];_===void 0&&(_=new pb(u),F0(t,_)),t=_}}}class Gc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let c=0;c<i;++c){const u=e.getActiveUniform(t,c),f=e.getUniformLocation(t,u.name);mb(u,f,this)}const a=[],o=[];for(const c of this.seq)c.type===e.SAMPLER_2D_SHADOW||c.type===e.SAMPLER_CUBE_SHADOW||c.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(c):o.push(c);a.length>0&&(this.seq=a.concat(o))}setValue(e,t,i,a){const o=this.map[t];o!==void 0&&o.setValue(e,i,a)}setOptional(e,t,i){const a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let o=0,c=t.length;o!==c;++o){const u=t[o],f=i[u.id];f.needsUpdate!==!1&&u.setValue(e,f.value,a)}}static seqWithValue(e,t){const i=[];for(let a=0,o=e.length;a!==o;++a){const c=e[a];c.id in t&&i.push(c)}return i}}function O0(s,e,t){const i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}const gb=37297;let _b=0;function vb(s,e){const t=s.split(`
`),i=[],a=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let c=a;c<o;c++){const u=c+1;i.push(`${u===e?">":" "} ${u}: ${t[c]}`)}return i.join(`
`)}const k0=new Et;function xb(s){It._getMatrix(k0,It.workingColorSpace,s);const e=`mat3( ${k0.elements.map(t=>t.toFixed(4))} )`;switch(It.getTransfer(s)){case qc:return[e,"LinearTransferOETF"];case qt:return[e,"sRGBTransferOETF"];default:return ct("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function B0(s,e,t){const i=s.getShaderParameter(e,s.COMPILE_STATUS),o=(s.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";const c=/ERROR: 0:(\d+)/.exec(o);if(c){const u=parseInt(c[1]);return t.toUpperCase()+`

`+o+`

`+vb(s.getShaderSource(e),u)}else return o}function yb(s,e){const t=xb(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Sb={[g_]:"Linear",[__]:"Reinhard",[v_]:"Cineon",[x_]:"ACESFilmic",[S_]:"AgX",[M_]:"Neutral",[y_]:"Custom"};function Mb(s,e){const t=Sb[e];return t===void 0?(ct("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Uc=new ee;function Eb(){It.getLuminanceCoefficients(Uc);const s=Uc.x.toFixed(4),e=Uc.y.toFixed(4),t=Uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Go).join(`
`)}function wb(s){const e=[];for(const t in s){const i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function bb(s,e){const t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const o=s.getActiveAttrib(e,a),c=o.name;let u=1;o.type===s.FLOAT_MAT2&&(u=2),o.type===s.FLOAT_MAT3&&(u=3),o.type===s.FLOAT_MAT4&&(u=4),t[c]={type:o.type,location:s.getAttribLocation(e,c),locationSize:u}}return t}function Go(s){return s!==""}function z0(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function V0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ab=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eh(s){return s.replace(Ab,Cb)}const Rb=new Map;function Cb(s,e){let t=wt[e];if(t===void 0){const i=Rb.get(e);if(i!==void 0)t=wt[i],ct('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Eh(t)}const Pb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function H0(s){return s.replace(Pb,Nb)}function Nb(s,e,t,i){let a="";for(let o=parseInt(e);o<parseInt(t);o++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return a}function G0(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Lb={[Fc]:"SHADOWMAP_TYPE_PCF",[Vo]:"SHADOWMAP_TYPE_VSM"};function Ib(s){return Lb[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Db={[Ks]:"ENVMAP_TYPE_CUBE",[Ha]:"ENVMAP_TYPE_CUBE",[iu]:"ENVMAP_TYPE_CUBE_UV"};function Ub(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":Db[s.envMapMode]||"ENVMAP_TYPE_CUBE"}const Fb={[Ha]:"ENVMAP_MODE_REFRACTION"};function Ob(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Fb[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const kb={[m_]:"ENVMAP_BLENDING_MULTIPLY",[yy]:"ENVMAP_BLENDING_MIX",[Sy]:"ENVMAP_BLENDING_ADD"};function Bb(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":kb[s.combine]||"ENVMAP_BLENDING_NONE"}function zb(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Vb(s,e,t,i){const a=s.getContext(),o=t.defines;let c=t.vertexShader,u=t.fragmentShader;const f=Ib(t),h=Ub(t),m=Ob(t),_=Bb(t),g=zb(t),x=Tb(t),M=wb(o),R=a.createProgram();let y,S,I=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Go).join(`
`),y.length>0&&(y+=`
`),S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Go).join(`
`),S.length>0&&(S+=`
`)):(y=[G0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Go).join(`
`),S=[G0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",t.envMap?"#define "+_:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xr?"#define TONE_MAPPING":"",t.toneMapping!==xr?wt.tonemapping_pars_fragment:"",t.toneMapping!==xr?Mb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,yb("linearToOutputTexel",t.outputColorSpace),Eb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Go).join(`
`)),c=Eh(c),c=z0(c,t),c=V0(c,t),u=Eh(u),u=z0(u,t),u=V0(u,t),c=H0(c),u=H0(u),t.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,y=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,S=["#define varying in",t.glslVersion===zg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const B=I+y+c,P=I+S+u,N=O0(a,a.VERTEX_SHADER,B),C=O0(a,a.FRAGMENT_SHADER,P);a.attachShader(R,N),a.attachShader(R,C),t.index0AttributeName!==void 0?a.bindAttribLocation(R,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(R,0,"position"),a.linkProgram(R);function U(J){if(s.debug.checkShaderErrors){const se=a.getProgramInfoLog(R)||"",le=a.getShaderInfoLog(N)||"",Q=a.getShaderInfoLog(C)||"",V=se.trim(),W=le.trim(),K=Q.trim();let q=!0,$=!0;if(a.getProgramParameter(R,a.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(a,R,N,C);else{const O=B0(a,N,"vertex"),L=B0(a,C,"fragment");xt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(R,a.VALIDATE_STATUS)+`

Material Name: `+J.name+`
Material Type: `+J.type+`

Program Info Log: `+V+`
`+O+`
`+L)}else V!==""?ct("WebGLProgram: Program Info Log:",V):(W===""||K==="")&&($=!1);$&&(J.diagnostics={runnable:q,programLog:V,vertexShader:{log:W,prefix:y},fragmentShader:{log:K,prefix:S}})}a.deleteShader(N),a.deleteShader(C),T=new Gc(a,R),D=bb(a,R)}let T;this.getUniforms=function(){return T===void 0&&U(this),T};let D;this.getAttributes=function(){return D===void 0&&U(this),D};let X=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=a.getProgramParameter(R,gb)),X},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(R),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_b++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=N,this.fragmentShader=C,this}let Hb=0;class Gb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Wb(e),t.set(e,i)),i}}class Wb{constructor(e){this.id=Hb++,this.code=e,this.usedTimes=0}}function Xb(s){return s===$s||s===Xc||s===jc}function jb(s,e,t,i,a,o){const c=new U_,u=new Gb,f=new Set,h=[],m=new Map,_=i.logarithmicDepthBuffer;let g=i.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(T){return f.add(T),T===0?"uv":`uv${T}`}function R(T,D,X,J,se,le){const Q=J.fog,V=se.geometry,W=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?J.environment:null,K=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap,q=e.get(T.envMap||W,K),$=q&&q.mapping===iu?q.image.height:null,O=x[T.type];T.precision!==null&&(g=i.getMaxPrecision(T.precision),g!==T.precision&&ct("WebGLProgram.getParameters:",T.precision,"not supported, using",g,"instead."));const L=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Z=L!==void 0?L.length:0;let ae=0;V.morphAttributes.position!==void 0&&(ae=1),V.morphAttributes.normal!==void 0&&(ae=2),V.morphAttributes.color!==void 0&&(ae=3);let ye,Le,De,ie;if(O){const mt=pr[O];ye=mt.vertexShader,Le=mt.fragmentShader}else{ye=T.vertexShader,Le=T.fragmentShader;const mt=u.getVertexShaderStage(T),Pt=u.getFragmentShaderStage(T);u.update(T,mt,Pt),De=mt.id,ie=Pt.id}const ce=s.getRenderTarget(),Me=s.state.buffers.depth.getReversed(),we=se.isInstancedMesh===!0,be=se.isBatchedMesh===!0,ot=!!T.map,Xe=!!T.matcap,ze=!!q,rt=!!T.aoMap,Ve=!!T.lightMap,nt=!!T.bumpMap&&T.wireframe===!1,St=!!T.normalMap,Vt=!!T.displacementMap,Ot=!!T.emissiveMap,ut=!!T.metalnessMap,yt=!!T.roughnessMap,j=T.anisotropy>0,sn=T.clearcoat>0,Ft=T.dispersion>0,F=T.retroreflectivity>0,E=T.iridescence>0,te=T.sheen>0,de=T.transmission>0,pe=j&&!!T.anisotropyMap,Re=sn&&!!T.clearcoatMap,Oe=sn&&!!T.clearcoatNormalMap,me=sn&&!!T.clearcoatRoughnessMap,ve=E&&!!T.iridescenceMap,ke=E&&!!T.iridescenceThicknessMap,Qe=te&&!!T.sheenColorMap,Ue=te&&!!T.sheenRoughnessMap,Ce=!!T.specularMap,Je=!!T.specularColorMap,lt=!!T.specularIntensityMap,gt=de&&!!T.transmissionMap,G=de&&!!T.thicknessMap,Fe=!!T.gradientMap,_e=!!T.alphaMap,Pe=T.alphaTest>0,He=!!T.alphaHash,xe=!!T.extensions;let tt=xr;T.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(tt=s.toneMapping);const $e={shaderID:O,shaderType:T.type,shaderName:T.name,vertexShader:ye,fragmentShader:Le,defines:T.defines,customVertexShaderID:De,customFragmentShaderID:ie,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:g,batching:be,batchingColor:be&&se._colorsTexture!==null,instancing:we,instancingColor:we&&se.instanceColor!==null,instancingMorph:we&&se.morphTexture!==null,outputColorSpace:ce===null?s.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:It.workingColorSpace,alphaToCoverage:!!T.alphaToCoverage,map:ot,matcap:Xe,envMap:ze,envMapMode:ze&&q.mapping,envMapCubeUVHeight:$,aoMap:rt,lightMap:Ve,bumpMap:nt,normalMap:St,displacementMap:Vt,emissiveMap:Ot,normalMapObjectSpace:St&&T.normalMapType===by,normalMapTangentSpace:St&&T.normalMapType===xh,packedNormalMap:St&&T.normalMapType===xh&&Xb(T.normalMap.format),metalnessMap:ut,roughnessMap:yt,anisotropy:j,anisotropyMap:pe,clearcoat:sn,clearcoatMap:Re,clearcoatNormalMap:Oe,clearcoatRoughnessMap:me,dispersion:Ft,retroreflection:F,iridescence:E,iridescenceMap:ve,iridescenceThicknessMap:ke,sheen:te,sheenColorMap:Qe,sheenRoughnessMap:Ue,specularMap:Ce,specularColorMap:Je,specularIntensityMap:lt,transmission:de,transmissionMap:gt,thicknessMap:G,gradientMap:Fe,opaque:T.transparent===!1&&T.blending===Xo&&T.alphaToCoverage===!1,alphaMap:_e,alphaTest:Pe,alphaHash:He,combine:T.combine,mapUv:ot&&M(T.map.channel),aoMapUv:rt&&M(T.aoMap.channel),lightMapUv:Ve&&M(T.lightMap.channel),bumpMapUv:nt&&M(T.bumpMap.channel),normalMapUv:St&&M(T.normalMap.channel),displacementMapUv:Vt&&M(T.displacementMap.channel),emissiveMapUv:Ot&&M(T.emissiveMap.channel),metalnessMapUv:ut&&M(T.metalnessMap.channel),roughnessMapUv:yt&&M(T.roughnessMap.channel),anisotropyMapUv:pe&&M(T.anisotropyMap.channel),clearcoatMapUv:Re&&M(T.clearcoatMap.channel),clearcoatNormalMapUv:Oe&&M(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&M(T.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&M(T.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&M(T.iridescenceThicknessMap.channel),sheenColorMapUv:Qe&&M(T.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&M(T.sheenRoughnessMap.channel),specularMapUv:Ce&&M(T.specularMap.channel),specularColorMapUv:Je&&M(T.specularColorMap.channel),specularIntensityMapUv:lt&&M(T.specularIntensityMap.channel),transmissionMapUv:gt&&M(T.transmissionMap.channel),thicknessMapUv:G&&M(T.thicknessMap.channel),alphaMapUv:_e&&M(T.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(St||j),vertexNormals:!!V.attributes.normal,vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:se.isPoints===!0&&!!V.attributes.uv&&(ot||_e),fog:!!Q,useFog:T.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:T.wireframe===!1&&(T.flatShading===!0||V.attributes.normal===void 0&&St===!1&&(T.isMeshLambertMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isMeshPhysicalMaterial)),sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Me,skinning:se.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ae,numSunLights:D.sun.length,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numSunLightShadows:D.sunShadowMap.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numLightProbeGrids:le.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&X.length>0,shadowMapType:s.shadowMap.type,toneMapping:tt,decodeVideoTexture:ot&&T.map.isVideoTexture===!0&&It.getTransfer(T.map.colorSpace)===qt,decodeVideoTextureEmissive:Ot&&T.emissiveMap.isVideoTexture===!0&&It.getTransfer(T.emissiveMap.colorSpace)===qt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===mr,flipSided:T.side===di,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:xe&&T.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&T.extensions.multiDraw===!0||be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return $e.vertexUv1s=f.has(1),$e.vertexUv2s=f.has(2),$e.vertexUv3s=f.has(3),f.clear(),$e}function y(T){const D=[];if(T.shaderID?D.push(T.shaderID):(D.push(T.customVertexShaderID),D.push(T.customFragmentShaderID)),T.defines!==void 0)for(const X in T.defines)D.push(X),D.push(T.defines[X]);return T.isRawShaderMaterial===!1&&(S(D,T),I(D,T),D.push(s.outputColorSpace)),D.push(T.customProgramCacheKey),D.join()}function S(T,D){T.push(D.precision),T.push(D.outputColorSpace),T.push(D.envMapMode),T.push(D.envMapCubeUVHeight),T.push(D.mapUv),T.push(D.alphaMapUv),T.push(D.lightMapUv),T.push(D.aoMapUv),T.push(D.bumpMapUv),T.push(D.normalMapUv),T.push(D.displacementMapUv),T.push(D.emissiveMapUv),T.push(D.metalnessMapUv),T.push(D.roughnessMapUv),T.push(D.anisotropyMapUv),T.push(D.clearcoatMapUv),T.push(D.clearcoatNormalMapUv),T.push(D.clearcoatRoughnessMapUv),T.push(D.iridescenceMapUv),T.push(D.iridescenceThicknessMapUv),T.push(D.sheenColorMapUv),T.push(D.sheenRoughnessMapUv),T.push(D.specularMapUv),T.push(D.specularColorMapUv),T.push(D.specularIntensityMapUv),T.push(D.transmissionMapUv),T.push(D.thicknessMapUv),T.push(D.combine),T.push(D.fogExp2),T.push(D.sizeAttenuation),T.push(D.morphTargetsCount),T.push(D.morphAttributeCount),T.push(D.numSunLights),T.push(D.numDirLights),T.push(D.numPointLights),T.push(D.numSpotLights),T.push(D.numSpotLightMaps),T.push(D.numHemiLights),T.push(D.numRectAreaLights),T.push(D.numSunLightShadows),T.push(D.numDirLightShadows),T.push(D.numPointLightShadows),T.push(D.numSpotLightShadows),T.push(D.numSpotLightShadowsWithMaps),T.push(D.numLightProbes),T.push(D.shadowMapType),T.push(D.toneMapping),T.push(D.numClippingPlanes),T.push(D.numClipIntersection),T.push(D.depthPacking)}function I(T,D){c.disableAll(),D.instancing&&c.enable(0),D.instancingColor&&c.enable(1),D.instancingMorph&&c.enable(2),D.matcap&&c.enable(3),D.envMap&&c.enable(4),D.normalMapObjectSpace&&c.enable(5),D.normalMapTangentSpace&&c.enable(6),D.clearcoat&&c.enable(7),D.iridescence&&c.enable(8),D.alphaTest&&c.enable(9),D.vertexColors&&c.enable(10),D.vertexAlphas&&c.enable(11),D.vertexUv1s&&c.enable(12),D.vertexUv2s&&c.enable(13),D.vertexUv3s&&c.enable(14),D.vertexTangents&&c.enable(15),D.anisotropy&&c.enable(16),D.alphaHash&&c.enable(17),D.batching&&c.enable(18),D.dispersion&&c.enable(19),D.retroreflection&&c.enable(24),D.batchingColor&&c.enable(20),D.gradientMap&&c.enable(21),D.packedNormalMap&&c.enable(22),D.vertexNormals&&c.enable(23),T.push(c.mask),c.disableAll(),D.fog&&c.enable(0),D.useFog&&c.enable(1),D.flatShading&&c.enable(2),D.logarithmicDepthBuffer&&c.enable(3),D.reversedDepthBuffer&&c.enable(4),D.skinning&&c.enable(5),D.morphTargets&&c.enable(6),D.morphNormals&&c.enable(7),D.morphColors&&c.enable(8),D.premultipliedAlpha&&c.enable(9),D.shadowMapEnabled&&c.enable(10),D.doubleSided&&c.enable(11),D.flipSided&&c.enable(12),D.useDepthPacking&&c.enable(13),D.dithering&&c.enable(14),D.transmission&&c.enable(15),D.sheen&&c.enable(16),D.opaque&&c.enable(17),D.pointsUvs&&c.enable(18),D.decodeVideoTexture&&c.enable(19),D.decodeVideoTextureEmissive&&c.enable(20),D.alphaToCoverage&&c.enable(21),D.numLightProbeGrids>0&&c.enable(22),D.hasPositionAttribute&&c.enable(23),T.push(c.mask)}function B(T){const D=x[T.type];let X;if(D){const J=pr[D];X=US.clone(J.uniforms)}else X=T.uniforms;return X}function P(T,D){let X=m.get(D);return X!==void 0?++X.usedTimes:(X=new Vb(s,D,T,a),h.push(X),m.set(D,X)),X}function N(T){if(--T.usedTimes===0){const D=h.indexOf(T);h[D]=h[h.length-1],h.pop(),m.delete(T.cacheKey),T.destroy()}}function C(T){u.remove(T)}function U(){u.dispose()}return{getParameters:R,getProgramCacheKey:y,getUniforms:B,acquireProgram:P,releaseProgram:N,releaseShaderCache:C,programs:h,dispose:U}}function qb(){let s=new WeakMap;function e(c){return s.has(c)}function t(c){let u=s.get(c);return u===void 0&&(u={},s.set(c,u)),u}function i(c){s.delete(c)}function a(c,u,f){s.get(c)[u]=f}function o(){s=new WeakMap}return{has:e,get:t,remove:i,update:a,dispose:o}}function Yb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function W0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function X0(){const s=[];let e=0;const t=[],i=[],a=[];function o(){e=0,t.length=0,i.length=0,a.length=0}function c(g){let x=0;return g.isInstancedMesh&&(x+=2),g.isSkinnedMesh&&(x+=1),x}function u(g,x,M,R,y,S){let I=s[e];return I===void 0?(I={id:g.id,object:g,geometry:x,material:M,materialVariant:c(g),groupOrder:R,renderOrder:g.renderOrder,z:y,group:S},s[e]=I):(I.id=g.id,I.object=g,I.geometry=x,I.material=M,I.materialVariant=c(g),I.groupOrder=R,I.renderOrder=g.renderOrder,I.z=y,I.group=S),e++,I}function f(g,x,M,R,y,S,I){I.reversedDepth===!0&&(y=-y);const B=u(g,x,M,R,y,S);M.transmission>0?i.push(B):M.transparent===!0?a.push(B):t.push(B)}function h(g,x,M,R,y,S){const I=u(g,x,M,R,y,S);M.transmission>0?i.unshift(I):M.transparent===!0?a.unshift(I):t.unshift(I)}function m(g,x){t.length>1&&t.sort(g||Yb),i.length>1&&i.sort(x||W0),a.length>1&&a.sort(x||W0)}function _(){for(let g=e,x=s.length;g<x;g++){const M=s[g];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:i,transparent:a,init:o,push:f,unshift:h,finish:_,sort:m}}function Kb(){let s=new WeakMap;function e(i,a){const o=s.get(i);let c;return o===void 0?(c=new X0,s.set(i,[c])):a>=o.length?(c=new X0,o.push(c)):c=o[a],c}function t(){s=new WeakMap}return{get:e,dispose:t}}function $b(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ee,color:new Mt};break;case"SpotLight":t={position:new ee,direction:new ee,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ee,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ee,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":t={color:new Mt,position:new ee,halfWidth:new ee,halfHeight:new ee};break}return s[e.id]=t,t}}}function Zb(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Jb=0;function Qb(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function e1(s){const e=new $b,t=Zb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new ee);const a=new ee,o=new At,c=new At;function u(h){let m=0,_=0,g=0;for(let se=0;se<9;se++)i.probe[se].set(0,0,0);let x=0,M=0,R=0,y=0,S=0,I=0,B=0,P=0,N=0,C=0,U=0,T=0,D=0,X=0;h.sort(Qb);for(let se=0,le=h.length;se<le;se++){const Q=h[se],V=Q.color,W=Q.intensity,K=Q.distance;let q=null;if(Q.shadow&&Q.shadow.map&&(Q.shadow.map.texture.format===$s?q=Q.shadow.map.texture:q=Q.shadow.map.depthTexture||Q.shadow.map.texture),Q.isAmbientLight)m+=V.r*W,_+=V.g*W,g+=V.b*W;else if(Q.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(Q.sh.coefficients[$],W);X++}else if(Q.isSunLight){const $=e.get(Q);if($.color.copy(Q.color).multiplyScalar(Q.intensity),Q.castShadow){const O=Q.shadow,L=t.get(Q);L.shadowIntensity=O.intensity,L.shadowBias=O.bias,L.shadowNormalBias=O.normalBias,L.shadowRadius=O.radius,L.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),i.sunShadow[M]=L,i.sunShadowMap[M]=q;const Z=O.getViewportCount();for(let ae=0;ae<Z;ae++)i.sunShadowMatrix[R+ae]=O.getMatrix(ae),i.sunShadowCascade[R+ae]=O._cascadeData[ae];R+=Z,M++}i.sun[x]=$,x++}else if(Q.isDirectionalLight){const $=e.get(Q);if($.color.copy(Q.color).multiplyScalar(Q.intensity),Q.castShadow){const O=Q.shadow,L=t.get(Q);L.shadowIntensity=O.intensity,L.shadowBias=O.bias,L.shadowNormalBias=O.normalBias,L.shadowRadius=O.radius,L.shadowMapSize=O.mapSize,i.directionalShadow[y]=L,i.directionalShadowMap[y]=q,i.directionalShadowMatrix[y]=Q.shadow.matrix,N++}i.directional[y]=$,y++}else if(Q.isSpotLight){const $=e.get(Q);$.position.setFromMatrixPosition(Q.matrixWorld),$.color.copy(V).multiplyScalar(W),$.distance=K,$.coneCos=Math.cos(Q.angle),$.penumbraCos=Math.cos(Q.angle*(1-Q.penumbra)),$.decay=Q.decay,i.spot[I]=$;const O=Q.shadow;if(Q.map&&(i.spotLightMap[T]=Q.map,T++,O.updateMatrices(Q),Q.castShadow&&D++),i.spotLightMatrix[I]=O.matrix,Q.castShadow){const L=t.get(Q);L.shadowIntensity=O.intensity,L.shadowBias=O.bias,L.shadowNormalBias=O.normalBias,L.shadowRadius=O.radius,L.shadowMapSize=O.mapSize,i.spotShadow[I]=L,i.spotShadowMap[I]=q,U++}I++}else if(Q.isRectAreaLight){const $=e.get(Q);$.color.copy(V).multiplyScalar(W),$.halfWidth.set(Q.width*.5,0,0),$.halfHeight.set(0,Q.height*.5,0),i.rectArea[B]=$,B++}else if(Q.isPointLight){const $=e.get(Q);if($.color.copy(Q.color).multiplyScalar(Q.intensity),$.distance=Q.distance,$.decay=Q.decay,Q.castShadow){const O=Q.shadow,L=t.get(Q);L.shadowIntensity=O.intensity,L.shadowBias=O.bias,L.shadowNormalBias=O.normalBias,L.shadowRadius=O.radius,L.shadowMapSize=O.mapSize,L.shadowCameraNear=O.camera.near,L.shadowCameraFar=O.camera.far,i.pointShadow[S]=L,i.pointShadowMap[S]=q,i.pointShadowMatrix[S]=Q.shadow.matrix,C++}i.point[S]=$,S++}else if(Q.isHemisphereLight){const $=e.get(Q);$.skyColor.copy(Q.color).multiplyScalar(W),$.groundColor.copy(Q.groundColor).multiplyScalar(W),i.hemi[P]=$,P++}}B>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=We.LTC_FLOAT_1,i.rectAreaLTC2=We.LTC_FLOAT_2):(i.rectAreaLTC1=We.LTC_HALF_1,i.rectAreaLTC2=We.LTC_HALF_2)),i.ambient[0]=m,i.ambient[1]=_,i.ambient[2]=g;const J=i.hash;(J.sunLength!==x||J.directionalLength!==y||J.pointLength!==S||J.spotLength!==I||J.rectAreaLength!==B||J.hemiLength!==P||J.numSunShadows!==M||J.numDirectionalShadows!==N||J.numPointShadows!==C||J.numSpotShadows!==U||J.numSpotMaps!==T||J.numLightProbes!==X)&&(i.sun.length=x,i.directional.length=y,i.spot.length=I,i.rectArea.length=B,i.point.length=S,i.hemi.length=P,i.sunShadow.length=M,i.sunShadowMap.length=M,i.sunShadowMatrix.length=R,i.sunShadowCascade.length=R,i.directionalShadow.length=N,i.directionalShadowMap.length=N,i.directionalShadowMatrix.length=N,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=U,i.spotShadowMap.length=U,i.spotLightMatrix.length=U+T-D,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=X,J.sunLength=x,J.directionalLength=y,J.pointLength=S,J.spotLength=I,J.rectAreaLength=B,J.hemiLength=P,J.numSunShadows=M,J.numDirectionalShadows=N,J.numPointShadows=C,J.numSpotShadows=U,J.numSpotMaps=T,J.numLightProbes=X,i.version=Jb++)}function f(h,m){let _=0,g=0,x=0,M=0,R=0,y=0;const S=m.matrixWorldInverse;for(let I=0,B=h.length;I<B;I++){const P=h[I];if(P.isSunLight){const N=i.sun[_];N.direction.setFromMatrixPosition(P.matrixWorld),N.direction.transformDirection(S),_++}else if(P.isDirectionalLight){const N=i.directional[g];N.direction.setFromMatrixPosition(P.matrixWorld),a.setFromMatrixPosition(P.target.matrixWorld),N.direction.sub(a),N.direction.transformDirection(S),g++}else if(P.isSpotLight){const N=i.spot[M];N.position.setFromMatrixPosition(P.matrixWorld),N.position.applyMatrix4(S),N.direction.setFromMatrixPosition(P.matrixWorld),a.setFromMatrixPosition(P.target.matrixWorld),N.direction.sub(a),N.direction.transformDirection(S),M++}else if(P.isRectAreaLight){const N=i.rectArea[R];N.position.setFromMatrixPosition(P.matrixWorld),N.position.applyMatrix4(S),c.identity(),o.copy(P.matrixWorld),o.premultiply(S),c.extractRotation(o),N.halfWidth.set(P.width*.5,0,0),N.halfHeight.set(0,P.height*.5,0),N.halfWidth.applyMatrix4(c),N.halfHeight.applyMatrix4(c),R++}else if(P.isPointLight){const N=i.point[x];N.position.setFromMatrixPosition(P.matrixWorld),N.position.applyMatrix4(S),x++}else if(P.isHemisphereLight){const N=i.hemi[y];N.direction.setFromMatrixPosition(P.matrixWorld),N.direction.transformDirection(S),y++}}}return{setup:u,setupView:f,state:i}}function j0(s){const e=new e1(s),t=[],i=[],a=[];function o(g){_.camera=g,t.length=0,i.length=0,a.length=0}function c(g){t.push(g)}function u(g){i.push(g)}function f(g){a.push(g)}function h(){e.setup(t)}function m(g){e.setupView(t,g)}const _={lightsArray:t,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:_,setupLights:h,setupLightsView:m,pushLight:c,pushShadow:u,pushLightProbeGrid:f}}function t1(s){let e=new WeakMap;function t(a,o=0){const c=e.get(a);let u;return c===void 0?(u=new j0(s),e.set(a,[u])):o>=c.length?(u=new j0(s),c.push(u)):u=c[o],u}function i(){e=new WeakMap}return{get:t,dispose:i}}const n1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,r1=[new ee(1,0,0),new ee(-1,0,0),new ee(0,1,0),new ee(0,-1,0),new ee(0,0,1),new ee(0,0,-1)],s1=[new ee(0,-1,0),new ee(0,-1,0),new ee(0,0,1),new ee(0,0,-1),new ee(0,-1,0),new ee(0,-1,0)],q0=new At,Bo=new ee,bf=new ee;function a1(s,e,t){let i=new Kh;const a=new Ut,o=new Ut,c=new $t,u=new BS,f=new zS,h={},m=t.maxTextureSize,_={[Es]:di,[di]:Es,[mr]:mr},g=new Er({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:n1,fragmentShader:i1}),x=g.clone();x.defines.HORIZONTAL_PASS=1;const M=new Kn;M.setAttribute("position",new Yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new fi(M,g),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fc;let S=this.type;this.render=function(C,U,T){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||C.length===0)return;this.type===ty&&(ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fc);const D=s.getRenderTarget(),X=s.getActiveCubeFace(),J=s.getActiveMipmapLevel(),se=s.state;se.setBlending(Xr),se.buffers.depth.getReversed()===!0?se.buffers.color.setClear(0,0,0,0):se.buffers.color.setClear(1,1,1,1),se.buffers.depth.setTest(!0),se.setScissorTest(!1);const le=S!==this.type;le&&U.traverse(function(Q){Q.material&&(Array.isArray(Q.material)?Q.material.forEach(V=>V.needsUpdate=!0):Q.material.needsUpdate=!0)});for(let Q=0,V=C.length;Q<V;Q++){const W=C[Q],K=W.shadow;if(K===void 0){ct("WebGLShadowMap:",W,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;a.copy(K.mapSize);const q=K.getFrameExtents();a.multiply(q),o.copy(K.mapSize),(a.x>m||a.y>m)&&(a.x>m&&(o.x=Math.floor(m/q.x),a.x=o.x*q.x,K.mapSize.x=o.x),a.y>m&&(o.y=Math.floor(m/q.y),a.y=o.y*q.y,K.mapSize.y=o.y));const $=s.state.buffers.depth.getReversed();if(K.camera._reversedDepth=$,K.map===null||le===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===Vo){if(W.isPointLight){ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new nr(a.x,a.y,{format:$s,type:Mr,minFilter:An,magFilter:An,generateMipmaps:!1}),K.map.texture.name=W.name+".shadowMap",K.map.depthTexture=new tl(a.x,a.y,Oi),K.map.depthTexture.name=W.name+".shadowMapDepth",K.map.depthTexture.format=qr,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=bn,K.map.depthTexture.magFilter=bn}else W.isPointLight?(K.map=new Z_(a.x),K.map.depthTexture=new LS(a.x,Sr)):(K.map=new nr(a.x,a.y),K.map.depthTexture=new tl(a.x,a.y,Sr)),K.map.depthTexture.name=W.name+".shadowMap",K.map.depthTexture.format=qr,this.type===Fc?(K.map.depthTexture.compareFunction=$?Gh:Hh,K.map.depthTexture.minFilter=An,K.map.depthTexture.magFilter=An):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=bn,K.map.depthTexture.magFilter=bn);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==a.x||K.map.height!==a.y)&&K.map.setSize(a.x,a.y);const O=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();W.isPointLight!==!0&&K.updateMatrices(W,T);for(let L=0;L<O;L++){const Z=K.getCamera(L);if(W.isPointLight){const ae=K.camera,ye=K.matrix,Le=W.distance||ae.far;Le!==ae.far&&(ae.far=Le,ae.updateProjectionMatrix()),Bo.setFromMatrixPosition(W.matrixWorld),ae.position.copy(Bo),bf.copy(ae.position),bf.add(r1[L]),ae.up.copy(s1[L]),ae.lookAt(bf),ae.updateMatrixWorld(),ye.makeTranslation(-Bo.x,-Bo.y,-Bo.z),q0.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),K._frustum.setFromProjectionMatrix(q0,ae.coordinateSystem,ae.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)s.setRenderTarget(K.map,L),s.clear();else{L===0&&(s.setRenderTarget(K.map),s.clear());const ae=K.getViewport(L);c.set(o.x*ae.x,o.y*ae.y,o.x*ae.z,o.y*ae.w),se.viewport(c)}i=K.getFrustum(L),P(U,T,Z,W,this.type)}K.isPointLightShadow!==!0&&this.type===Vo&&I(K,T),K.needsUpdate=!1}S=this.type,y.needsUpdate=!1,s.setRenderTarget(D,X,J)};function I(C,U){const T=e.update(R);g.defines.VSM_SAMPLES!==C.blurSamples&&(g.defines.VSM_SAMPLES=C.blurSamples,x.defines.VSM_SAMPLES=C.blurSamples,g.needsUpdate=!0,x.needsUpdate=!0),C.mapPass===null?C.mapPass=new nr(a.x,a.y,{format:$s,type:Mr}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),g.uniforms.shadow_pass.value=C.map.depthTexture,g.uniforms.resolution.value.set(C.map.width,C.map.height),g.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(U,null,T,g,R,null),x.uniforms.shadow_pass.value=C.mapPass.texture,x.uniforms.resolution.value.set(C.map.width,C.map.height),x.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(U,null,T,x,R,null)}function B(C,U,T,D){let X=null;const J=T.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(J!==void 0)X=J;else if(X=T.isPointLight===!0?f:u,s.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){const se=X.uuid,le=U.uuid;let Q=h[se];Q===void 0&&(Q={},h[se]=Q);let V=Q[le];V===void 0&&(V=X.clone(),Q[le]=V,U.addEventListener("dispose",N)),X=V}if(X.visible=U.visible,X.wireframe=U.wireframe,D===Vo?X.side=U.shadowSide!==null?U.shadowSide:U.side:X.side=U.shadowSide!==null?U.shadowSide:_[U.side],X.alphaMap=U.alphaMap,X.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,X.map=U.map,X.clipShadows=U.clipShadows,X.clippingPlanes=U.clippingPlanes,X.clipIntersection=U.clipIntersection,X.displacementMap=U.displacementMap,X.displacementScale=U.displacementScale,X.displacementBias=U.displacementBias,X.wireframeLinewidth=U.wireframeLinewidth,X.linewidth=U.linewidth,T.isPointLight===!0&&X.isMeshDistanceMaterial===!0){const se=s.properties.get(X);se.light=T}return X}function P(C,U,T,D,X){if(C.visible===!1)return;if(C.layers.test(U.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&X===Vo)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,C.matrixWorld);const le=e.update(C),Q=C.material;if(Array.isArray(Q)){const V=le.groups;for(let W=0,K=V.length;W<K;W++){const q=V[W],$=Q[q.materialIndex];if($&&$.visible){const O=B(C,$,D,X);C.onBeforeShadow(s,C,U,T,le,O,q),s.renderBufferDirect(T,null,le,O,C,q),C.onAfterShadow(s,C,U,T,le,O,q)}}}else if(Q.visible){const V=B(C,Q,D,X);C.onBeforeShadow(s,C,U,T,le,V,null),s.renderBufferDirect(T,null,le,V,C,null),C.onAfterShadow(s,C,U,T,le,V,null)}}const se=C.children;for(let le=0,Q=se.length;le<Q;le++)P(se[le],U,T,D,X)}function N(C){C.target.removeEventListener("dispose",N);for(const T in h){const D=h[T],X=C.target.uuid;X in D&&(D[X].dispose(),delete D[X])}}}function o1(s,e){function t(){let G=!1;const Fe=new $t;let _e=null;const Pe=new $t(0,0,0,0);return{setMask:function(He){_e!==He&&!G&&(s.colorMask(He,He,He,He),_e=He)},setLocked:function(He){G=He},setClear:function(He,xe,tt,$e,mt){mt===!0&&(He*=$e,xe*=$e,tt*=$e),Fe.set(He,xe,tt,$e),Pe.equals(Fe)===!1&&(s.clearColor(He,xe,tt,$e),Pe.copy(Fe))},reset:function(){G=!1,_e=null,Pe.set(-1,0,0,0)}}}function i(){let G=!1,Fe=!1,_e=null,Pe=null,He=null;return{setReversed:function(xe){if(Fe!==xe){const tt=e.get("EXT_clip_control");xe?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),Fe=xe;const $e=He;He=null,this.setClear($e)}},getReversed:function(){return Fe},setTest:function(xe){xe?ce(s.DEPTH_TEST):Me(s.DEPTH_TEST)},setMask:function(xe){_e!==xe&&!G&&(s.depthMask(xe),_e=xe)},setFunc:function(xe){if(Fe&&(xe=ky[xe]),Pe!==xe){switch(xe){case Uf:s.depthFunc(s.NEVER);break;case Ff:s.depthFunc(s.ALWAYS);break;case Of:s.depthFunc(s.LESS);break;case Yo:s.depthFunc(s.LEQUAL);break;case kf:s.depthFunc(s.EQUAL);break;case Bf:s.depthFunc(s.GEQUAL);break;case zf:s.depthFunc(s.GREATER);break;case Vf:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Pe=xe}},setLocked:function(xe){G=xe},setClear:function(xe){He!==xe&&(He=xe,Fe&&(xe=1-xe),s.clearDepth(xe))},reset:function(){G=!1,_e=null,Pe=null,He=null,Fe=!1}}}function a(){let G=!1,Fe=null,_e=null,Pe=null,He=null,xe=null,tt=null,$e=null,mt=null;return{setTest:function(Pt){G||(Pt?ce(s.STENCIL_TEST):Me(s.STENCIL_TEST))},setMask:function(Pt){Fe!==Pt&&!G&&(s.stencilMask(Pt),Fe=Pt)},setFunc:function(Pt,xn,$n){(_e!==Pt||Pe!==xn||He!==$n)&&(s.stencilFunc(Pt,xn,$n),_e=Pt,Pe=xn,He=$n)},setOp:function(Pt,xn,$n){(xe!==Pt||tt!==xn||$e!==$n)&&(s.stencilOp(Pt,xn,$n),xe=Pt,tt=xn,$e=$n)},setLocked:function(Pt){G=Pt},setClear:function(Pt){mt!==Pt&&(s.clearStencil(Pt),mt=Pt)},reset:function(){G=!1,Fe=null,_e=null,Pe=null,He=null,xe=null,tt=null,$e=null,mt=null}}}const o=new t,c=new i,u=new a,f=new WeakMap,h=new WeakMap;let m={},_={},g={},x=new WeakMap,M=[],R=null,y=!1,S=null,I=null,B=null,P=null,N=null,C=null,U=null,T=new Mt(0,0,0),D=0,X=!1,J=null,se=null,le=null,Q=null,V=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,q=0;const $=s.getParameter(s.VERSION);$.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec($)[1]),K=q>=1):$.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),K=q>=2);let O=null,L={};const Z=s.getParameter(s.SCISSOR_BOX),ae=s.getParameter(s.VIEWPORT),ye=new $t().fromArray(Z),Le=new $t().fromArray(ae);function De(G,Fe,_e,Pe){const He=new Uint8Array(4),xe=s.createTexture();s.bindTexture(G,xe),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let tt=0;tt<_e;tt++)G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?s.texImage3D(Fe,0,s.RGBA,1,1,Pe,0,s.RGBA,s.UNSIGNED_BYTE,He):s.texImage2D(Fe+tt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,He);return xe}const ie={};ie[s.TEXTURE_2D]=De(s.TEXTURE_2D,s.TEXTURE_2D,1),ie[s.TEXTURE_CUBE_MAP]=De(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[s.TEXTURE_2D_ARRAY]=De(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ie[s.TEXTURE_3D]=De(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),c.setClear(1),u.setClear(0),ce(s.DEPTH_TEST),c.setFunc(Yo),nt(!1),St(Ng),ce(s.CULL_FACE),rt(Xr);function ce(G){m[G]!==!0&&(s.enable(G),m[G]=!0)}function Me(G){m[G]!==!1&&(s.disable(G),m[G]=!1)}function we(G,Fe){return g[G]!==Fe?(s.bindFramebuffer(G,Fe),g[G]=Fe,G===s.DRAW_FRAMEBUFFER&&(g[s.FRAMEBUFFER]=Fe),G===s.FRAMEBUFFER&&(g[s.DRAW_FRAMEBUFFER]=Fe),!0):!1}function be(G,Fe){let _e=M,Pe=!1;if(G){_e=x.get(Fe),_e===void 0&&(_e=[],x.set(Fe,_e));const He=G.textures;if(_e.length!==He.length||_e[0]!==s.COLOR_ATTACHMENT0){for(let xe=0,tt=He.length;xe<tt;xe++)_e[xe]=s.COLOR_ATTACHMENT0+xe;_e.length=He.length,Pe=!0}}else _e[0]!==s.BACK&&(_e[0]=s.BACK,Pe=!0);Pe&&s.drawBuffers(_e)}function ot(G){return R!==G?(s.useProgram(G),R=G,!0):!1}const Xe={[Fa]:s.FUNC_ADD,[iy]:s.FUNC_SUBTRACT,[ry]:s.FUNC_REVERSE_SUBTRACT};Xe[sy]=s.MIN,Xe[ay]=s.MAX;const ze={[oy]:s.ZERO,[ly]:s.ONE,[cy]:s.SRC_COLOR,[h_]:s.SRC_ALPHA,[my]:s.SRC_ALPHA_SATURATE,[hy]:s.DST_COLOR,[dy]:s.DST_ALPHA,[uy]:s.ONE_MINUS_SRC_COLOR,[p_]:s.ONE_MINUS_SRC_ALPHA,[py]:s.ONE_MINUS_DST_COLOR,[fy]:s.ONE_MINUS_DST_ALPHA,[gy]:s.CONSTANT_COLOR,[_y]:s.ONE_MINUS_CONSTANT_COLOR,[vy]:s.CONSTANT_ALPHA,[xy]:s.ONE_MINUS_CONSTANT_ALPHA};function rt(G,Fe,_e,Pe,He,xe,tt,$e,mt,Pt){if(G===Xr){y===!0&&(Me(s.BLEND),y=!1);return}if(y===!1&&(ce(s.BLEND),y=!0),G!==ny){if(G!==S||Pt!==X){if((I!==Fa||N!==Fa)&&(s.blendEquation(s.FUNC_ADD),I=Fa,N=Fa),Pt)switch(G){case Xo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lg:s.blendFunc(s.ONE,s.ONE);break;case Ig:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Dg:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:xt("WebGLState: Invalid blending: ",G);break}else switch(G){case Xo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lg:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ig:xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dg:xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xt("WebGLState: Invalid blending: ",G);break}B=null,P=null,C=null,U=null,T.set(0,0,0),D=0,S=G,X=Pt}return}He=He||Fe,xe=xe||_e,tt=tt||Pe,(Fe!==I||He!==N)&&(s.blendEquationSeparate(Xe[Fe],Xe[He]),I=Fe,N=He),(_e!==B||Pe!==P||xe!==C||tt!==U)&&(s.blendFuncSeparate(ze[_e],ze[Pe],ze[xe],ze[tt]),B=_e,P=Pe,C=xe,U=tt),($e.equals(T)===!1||mt!==D)&&(s.blendColor($e.r,$e.g,$e.b,mt),T.copy($e),D=mt),S=G,X=!1}function Ve(G,Fe){G.side===mr?Me(s.CULL_FACE):ce(s.CULL_FACE);let _e=G.side===di;Fe&&(_e=!_e),nt(_e),G.blending===Xo&&G.transparent===!1?rt(Xr):rt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),c.setFunc(G.depthFunc),c.setTest(G.depthTest),c.setMask(G.depthWrite),o.setMask(G.colorWrite);const Pe=G.stencilWrite;u.setTest(Pe),Pe&&(u.setMask(G.stencilWriteMask),u.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),u.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ot(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ce(s.SAMPLE_ALPHA_TO_COVERAGE):Me(s.SAMPLE_ALPHA_TO_COVERAGE)}function nt(G){J!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),J=G)}function St(G){G!==Qx?(ce(s.CULL_FACE),G!==se&&(G===Ng?s.cullFace(s.BACK):G===ey?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Me(s.CULL_FACE),se=G}function Vt(G){G!==le&&(K&&s.lineWidth(G),le=G)}function Ot(G,Fe,_e){G?(ce(s.POLYGON_OFFSET_FILL),(Q!==Fe||V!==_e)&&(Q=Fe,V=_e,c.getReversed()&&(Fe=-Fe),s.polygonOffset(Fe,_e))):Me(s.POLYGON_OFFSET_FILL)}function ut(G){G?ce(s.SCISSOR_TEST):Me(s.SCISSOR_TEST)}function yt(G){G===void 0&&(G=s.TEXTURE0+W-1),O!==G&&(s.activeTexture(G),O=G)}function j(G,Fe,_e){_e===void 0&&(O===null?_e=s.TEXTURE0+W-1:_e=O);let Pe=L[_e];Pe===void 0&&(Pe={type:void 0,texture:void 0},L[_e]=Pe),(Pe.type!==G||Pe.texture!==Fe)&&(O!==_e&&(s.activeTexture(_e),O=_e),s.bindTexture(G,Fe||ie[G]),Pe.type=G,Pe.texture=Fe)}function sn(){const G=L[O];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Ft(){try{s.compressedTexImage2D(...arguments)}catch(G){xt("WebGLState:",G)}}function F(){try{s.compressedTexImage3D(...arguments)}catch(G){xt("WebGLState:",G)}}function E(){try{s.texSubImage2D(...arguments)}catch(G){xt("WebGLState:",G)}}function te(){try{s.texSubImage3D(...arguments)}catch(G){xt("WebGLState:",G)}}function de(){try{s.compressedTexSubImage2D(...arguments)}catch(G){xt("WebGLState:",G)}}function pe(){try{s.compressedTexSubImage3D(...arguments)}catch(G){xt("WebGLState:",G)}}function Re(){try{s.texStorage2D(...arguments)}catch(G){xt("WebGLState:",G)}}function Oe(){try{s.texStorage3D(...arguments)}catch(G){xt("WebGLState:",G)}}function me(){try{s.texImage2D(...arguments)}catch(G){xt("WebGLState:",G)}}function ve(){try{s.texImage3D(...arguments)}catch(G){xt("WebGLState:",G)}}function ke(G){return _[G]!==void 0?_[G]:s.getParameter(G)}function Qe(G,Fe){_[G]!==Fe&&(s.pixelStorei(G,Fe),_[G]=Fe)}function Ue(G){ye.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),ye.copy(G))}function Ce(G){Le.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),Le.copy(G))}function Je(G,Fe){let _e=h.get(Fe);_e===void 0&&(_e=new WeakMap,h.set(Fe,_e));let Pe=_e.get(G);Pe===void 0&&(Pe=s.getUniformBlockIndex(Fe,G.name),_e.set(G,Pe))}function lt(G,Fe){const Pe=h.get(Fe).get(G);f.get(Fe)!==Pe&&(s.uniformBlockBinding(Fe,Pe,G.__bindingPointIndex),f.set(Fe,Pe))}function gt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),c.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),m={},_={},O=null,L={},g={},x=new WeakMap,M=[],R=null,y=!1,S=null,I=null,B=null,P=null,N=null,C=null,U=null,T=new Mt(0,0,0),D=0,X=!1,J=null,se=null,le=null,Q=null,V=null,ye.set(0,0,s.canvas.width,s.canvas.height),Le.set(0,0,s.canvas.width,s.canvas.height),o.reset(),c.reset(),u.reset()}return{buffers:{color:o,depth:c,stencil:u},enable:ce,disable:Me,bindFramebuffer:we,drawBuffers:be,useProgram:ot,setBlending:rt,setMaterial:Ve,setFlipSided:nt,setCullFace:St,setLineWidth:Vt,setPolygonOffset:Ot,setScissorTest:ut,activeTexture:yt,bindTexture:j,unbindTexture:sn,compressedTexImage2D:Ft,compressedTexImage3D:F,texImage2D:me,texImage3D:ve,pixelStorei:Qe,getParameter:ke,updateUBOMapping:Je,uniformBlockBinding:lt,texStorage2D:Re,texStorage3D:Oe,texSubImage2D:E,texSubImage3D:te,compressedTexSubImage2D:de,compressedTexSubImage3D:pe,scissor:Ue,viewport:Ce,reset:gt}}function l1(s,e,t,i,a,o,c){const u=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ut,m=new WeakMap,_=new Set;let g;const x=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function R(F,E){return M?new OffscreenCanvas(F,E):el("canvas")}function y(F,E,te){let de=1;const pe=Ft(F);if((pe.width>te||pe.height>te)&&(de=te/Math.max(pe.width,pe.height)),de<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const Re=Math.floor(de*pe.width),Oe=Math.floor(de*pe.height);g===void 0&&(g=R(Re,Oe));const me=E?R(Re,Oe):g;return me.width=Re,me.height=Oe,me.getContext("2d").drawImage(F,0,0,Re,Oe),ct("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Re+"x"+Oe+")."),me}else return"data"in F&&ct("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),F;return F}function S(F){return F.generateMipmaps}function I(F){s.generateMipmap(F)}function B(F){return F.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?s.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function P(F,E,te,de,pe,Re=!1){if(F!==null){if(s[F]!==void 0)return s[F];ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Oe;de&&(Oe=e.get("EXT_texture_norm16"),Oe||ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let me=E;if(E===s.RED&&(te===s.FLOAT&&(me=s.R32F),te===s.HALF_FLOAT&&(me=s.R16F),te===s.UNSIGNED_BYTE&&(me=s.R8),te===s.UNSIGNED_SHORT&&Oe&&(me=Oe.R16_EXT),te===s.SHORT&&Oe&&(me=Oe.R16_SNORM_EXT)),E===s.RED_INTEGER&&(te===s.UNSIGNED_BYTE&&(me=s.R8UI),te===s.UNSIGNED_SHORT&&(me=s.R16UI),te===s.UNSIGNED_INT&&(me=s.R32UI),te===s.BYTE&&(me=s.R8I),te===s.SHORT&&(me=s.R16I),te===s.INT&&(me=s.R32I)),E===s.RG&&(te===s.FLOAT&&(me=s.RG32F),te===s.HALF_FLOAT&&(me=s.RG16F),te===s.UNSIGNED_BYTE&&(me=s.RG8),te===s.UNSIGNED_SHORT&&Oe&&(me=Oe.RG16_EXT),te===s.SHORT&&Oe&&(me=Oe.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(te===s.UNSIGNED_BYTE&&(me=s.RG8UI),te===s.UNSIGNED_SHORT&&(me=s.RG16UI),te===s.UNSIGNED_INT&&(me=s.RG32UI),te===s.BYTE&&(me=s.RG8I),te===s.SHORT&&(me=s.RG16I),te===s.INT&&(me=s.RG32I)),E===s.RGB_INTEGER&&(te===s.UNSIGNED_BYTE&&(me=s.RGB8UI),te===s.UNSIGNED_SHORT&&(me=s.RGB16UI),te===s.UNSIGNED_INT&&(me=s.RGB32UI),te===s.BYTE&&(me=s.RGB8I),te===s.SHORT&&(me=s.RGB16I),te===s.INT&&(me=s.RGB32I)),E===s.RGBA_INTEGER&&(te===s.UNSIGNED_BYTE&&(me=s.RGBA8UI),te===s.UNSIGNED_SHORT&&(me=s.RGBA16UI),te===s.UNSIGNED_INT&&(me=s.RGBA32UI),te===s.BYTE&&(me=s.RGBA8I),te===s.SHORT&&(me=s.RGBA16I),te===s.INT&&(me=s.RGBA32I)),E===s.RGB&&(te===s.UNSIGNED_SHORT&&Oe&&(me=Oe.RGB16_EXT),te===s.SHORT&&Oe&&(me=Oe.RGB16_SNORM_EXT),te===s.UNSIGNED_INT_5_9_9_9_REV&&(me=s.RGB9_E5),te===s.UNSIGNED_INT_10F_11F_11F_REV&&(me=s.R11F_G11F_B10F)),E===s.RGBA){const ve=Re?qc:It.getTransfer(pe);te===s.FLOAT&&(me=s.RGBA32F),te===s.HALF_FLOAT&&(me=s.RGBA16F),te===s.UNSIGNED_BYTE&&(me=ve===qt?s.SRGB8_ALPHA8:s.RGBA8),te===s.UNSIGNED_SHORT&&Oe&&(me=Oe.RGBA16_EXT),te===s.SHORT&&Oe&&(me=Oe.RGBA16_SNORM_EXT),te===s.UNSIGNED_SHORT_4_4_4_4&&(me=s.RGBA4),te===s.UNSIGNED_SHORT_5_5_5_1&&(me=s.RGB5_A1)}return(me===s.R16F||me===s.R32F||me===s.RG16F||me===s.RG32F||me===s.RGBA16F||me===s.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function N(F,E){let te;return F?E===null||E===Sr||E===$o?te=s.DEPTH24_STENCIL8:E===Oi?te=s.DEPTH32F_STENCIL8:E===Ko&&(te=s.DEPTH24_STENCIL8,ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Sr||E===$o?te=s.DEPTH_COMPONENT24:E===Oi?te=s.DEPTH_COMPONENT32F:E===Ko&&(te=s.DEPTH_COMPONENT16),te}function C(F,E){return S(F)===!0||F.isFramebufferTexture&&F.minFilter!==bn&&F.minFilter!==An?Math.log2(Math.max(E.width,E.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?E.mipmaps.length:1}function U(F){const E=F.target;E.removeEventListener("dispose",U),D(E),E.isVideoTexture&&m.delete(E),E.isHTMLTexture&&_.delete(E)}function T(F){const E=F.target;E.removeEventListener("dispose",T),J(E)}function D(F){const E=i.get(F);if(E.__webglInit===void 0)return;const te=F.source,de=x.get(te);if(de){const pe=de[E.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&X(F),Object.keys(de).length===0&&x.delete(te)}i.remove(F)}function X(F){const E=i.get(F);s.deleteTexture(E.__webglTexture);const te=F.source,de=x.get(te);delete de[E.__cacheKey],c.memory.textures--}function J(F){const E=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(E.__webglFramebuffer[de]))for(let pe=0;pe<E.__webglFramebuffer[de].length;pe++)s.deleteFramebuffer(E.__webglFramebuffer[de][pe]);else s.deleteFramebuffer(E.__webglFramebuffer[de]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[de])}else{if(Array.isArray(E.__webglFramebuffer))for(let de=0;de<E.__webglFramebuffer.length;de++)s.deleteFramebuffer(E.__webglFramebuffer[de]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let de=0;de<E.__webglColorRenderbuffer.length;de++)E.__webglColorRenderbuffer[de]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[de]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const te=F.textures;for(let de=0,pe=te.length;de<pe;de++){const Re=i.get(te[de]);Re.__webglTexture&&(s.deleteTexture(Re.__webglTexture),c.memory.textures--),i.remove(te[de])}i.remove(F)}let se=0;function le(){se=0}function Q(){return se}function V(F){se=F}function W(){const F=se;return F>=a.maxTextures&&ct("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+a.maxTextures),se+=1,F}function K(F){const E=[];return E.push(F.wrapS),E.push(F.wrapT),E.push(F.wrapR||0),E.push(F.magFilter),E.push(F.minFilter),E.push(F.anisotropy),E.push(F.internalFormat),E.push(F.format),E.push(F.type),E.push(F.generateMipmaps),E.push(F.premultiplyAlpha),E.push(F.flipY),E.push(F.unpackAlignment),E.push(F.colorSpace),E.join()}function q(F,E){const te=i.get(F);if(F.isVideoTexture&&j(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&te.__version!==F.version){const de=F.image;if(de===null)ct("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)ct("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(te,F,E);return}}else F.isExternalTexture&&(te.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,te.__webglTexture,s.TEXTURE0+E)}function $(F,E){const te=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&te.__version!==F.version){Me(te,F,E);return}else F.isExternalTexture&&(te.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,te.__webglTexture,s.TEXTURE0+E)}function O(F,E){const te=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&te.__version!==F.version){Me(te,F,E);return}t.bindTexture(s.TEXTURE_3D,te.__webglTexture,s.TEXTURE0+E)}function L(F,E){const te=i.get(F);if(F.isCubeDepthTexture!==!0&&F.version>0&&te.__version!==F.version){we(te,F,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,te.__webglTexture,s.TEXTURE0+E)}const Z={[Ga]:s.REPEAT,[gr]:s.CLAMP_TO_EDGE,[Wc]:s.MIRRORED_REPEAT},ae={[bn]:s.NEAREST,[T_]:s.NEAREST_MIPMAP_NEAREST,[Ho]:s.NEAREST_MIPMAP_LINEAR,[An]:s.LINEAR,[Oc]:s.LINEAR_MIPMAP_NEAREST,[Gr]:s.LINEAR_MIPMAP_LINEAR},ye={[Ry]:s.NEVER,[Iy]:s.ALWAYS,[Cy]:s.LESS,[Hh]:s.LEQUAL,[Py]:s.EQUAL,[Gh]:s.GEQUAL,[Ny]:s.GREATER,[Ly]:s.NOTEQUAL};function Le(F,E){if(E.type===Oi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===An||E.magFilter===Oc||E.magFilter===Ho||E.magFilter===Gr||E.minFilter===An||E.minFilter===Oc||E.minFilter===Ho||E.minFilter===Gr)&&ct("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(F,s.TEXTURE_WRAP_S,Z[E.wrapS]),s.texParameteri(F,s.TEXTURE_WRAP_T,Z[E.wrapT]),(F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY)&&s.texParameteri(F,s.TEXTURE_WRAP_R,Z[E.wrapR]),s.texParameteri(F,s.TEXTURE_MAG_FILTER,ae[E.magFilter]),s.texParameteri(F,s.TEXTURE_MIN_FILTER,ae[E.minFilter]),E.compareFunction&&(s.texParameteri(F,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(F,s.TEXTURE_COMPARE_FUNC,ye[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===bn||E.minFilter!==Ho&&E.minFilter!==Gr||E.type===Oi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const te=e.get("EXT_texture_filter_anisotropic");s.texParameterf(F,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,a.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function De(F,E){let te=!1;F.__webglInit===void 0&&(F.__webglInit=!0,E.addEventListener("dispose",U));const de=E.source;let pe=x.get(de);pe===void 0&&(pe={},x.set(de,pe));const Re=K(E);if(Re!==F.__cacheKey){pe[Re]===void 0&&(pe[Re]={texture:s.createTexture(),usedTimes:0},c.memory.textures++,te=!0),pe[Re].usedTimes++;const Oe=pe[F.__cacheKey];Oe!==void 0&&(pe[F.__cacheKey].usedTimes--,Oe.usedTimes===0&&X(E)),F.__cacheKey=Re,F.__webglTexture=pe[Re].texture}return te}function ie(F,E,te){return Math.floor(Math.floor(F/te)/E)}function ce(F,E,te,de){const Re=F.updateRanges;if(Re.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,te,de,E.data);else{Re.sort((Qe,Ue)=>Qe.start-Ue.start);let Oe=0;for(let Qe=1;Qe<Re.length;Qe++){const Ue=Re[Oe],Ce=Re[Qe],Je=Ue.start+Ue.count,lt=ie(Ce.start,E.width,4),gt=ie(Ue.start,E.width,4);Ce.start<=Je+1&&lt===gt&&ie(Ce.start+Ce.count-1,E.width,4)===lt?Ue.count=Math.max(Ue.count,Ce.start+Ce.count-Ue.start):(++Oe,Re[Oe]=Ce)}Re.length=Oe+1;const me=t.getParameter(s.UNPACK_ROW_LENGTH),ve=t.getParameter(s.UNPACK_SKIP_PIXELS),ke=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let Qe=0,Ue=Re.length;Qe<Ue;Qe++){const Ce=Re[Qe],Je=Math.floor(Ce.start/4),lt=Math.ceil(Ce.count/4),gt=Je%E.width,G=Math.floor(Je/E.width),Fe=lt,_e=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,gt),t.pixelStorei(s.UNPACK_SKIP_ROWS,G),t.texSubImage2D(s.TEXTURE_2D,0,gt,G,Fe,_e,te,de,E.data)}F.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,me),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(s.UNPACK_SKIP_ROWS,ke)}}function Me(F,E,te){let de=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(de=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(de=s.TEXTURE_3D);const pe=De(F,E),Re=E.source;t.bindTexture(de,F.__webglTexture,s.TEXTURE0+te);const Oe=i.get(Re);if(Re.version!==Oe.__version||pe===!0){if(t.activeTexture(s.TEXTURE0+te),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const _e=It.getPrimaries(It.workingColorSpace),Pe=E.colorSpace===Ss?null:It.getPrimaries(E.colorSpace),He=E.colorSpace===Ss||_e===Pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let ve=y(E.image,!1,a.maxTextureSize);ve=sn(E,ve);const ke=o.convert(E.format,E.colorSpace),Qe=o.convert(E.type);let Ue=P(E.internalFormat,ke,Qe,E.normalized,E.colorSpace,E.isVideoTexture);Le(de,E);let Ce;const Je=E.mipmaps,lt=E.isVideoTexture!==!0,gt=Oe.__version===void 0||pe===!0,G=Re.dataReady,Fe=C(E,ve);if(E.isDepthTexture)Ue=N(E.format===qs,E.type),gt&&(lt?t.texStorage2D(s.TEXTURE_2D,1,Ue,ve.width,ve.height):t.texImage2D(s.TEXTURE_2D,0,Ue,ve.width,ve.height,0,ke,Qe,null));else if(E.isDataTexture)if(Je.length>0){lt&&gt&&t.texStorage2D(s.TEXTURE_2D,Fe,Ue,Je[0].width,Je[0].height);for(let _e=0,Pe=Je.length;_e<Pe;_e++)Ce=Je[_e],lt?G&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,Ce.width,Ce.height,ke,Qe,Ce.data):t.texImage2D(s.TEXTURE_2D,_e,Ue,Ce.width,Ce.height,0,ke,Qe,Ce.data);E.generateMipmaps=!1}else lt?(gt&&t.texStorage2D(s.TEXTURE_2D,Fe,Ue,ve.width,ve.height),G&&ce(E,ve,ke,Qe)):t.texImage2D(s.TEXTURE_2D,0,Ue,ve.width,ve.height,0,ke,Qe,ve.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){lt&&gt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Fe,Ue,Je[0].width,Je[0].height,ve.depth);for(let _e=0,Pe=Je.length;_e<Pe;_e++)if(Ce=Je[_e],E.format!==ki)if(ke!==null)if(lt){if(G)if(E.layerUpdates.size>0){const He=w0(Ce.width,Ce.height,E.format,E.type);for(const xe of E.layerUpdates){const tt=Ce.data.subarray(xe*He/Ce.data.BYTES_PER_ELEMENT,(xe+1)*He/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,xe,Ce.width,Ce.height,1,ke,tt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,0,Ce.width,Ce.height,ve.depth,ke,Ce.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,_e,Ue,Ce.width,Ce.height,ve.depth,0,Ce.data,0,0);else ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?G&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,0,Ce.width,Ce.height,ve.depth,ke,Qe,Ce.data):t.texImage3D(s.TEXTURE_2D_ARRAY,_e,Ue,Ce.width,Ce.height,ve.depth,0,ke,Qe,Ce.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{lt&&gt&&t.texStorage2D(s.TEXTURE_2D,Fe,Ue,Je[0].width,Je[0].height);for(let _e=0,Pe=Je.length;_e<Pe;_e++)Ce=Je[_e],E.format!==ki?ke!==null?lt?G&&t.compressedTexSubImage2D(s.TEXTURE_2D,_e,0,0,Ce.width,Ce.height,ke,Ce.data):t.compressedTexImage2D(s.TEXTURE_2D,_e,Ue,Ce.width,Ce.height,0,Ce.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?G&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,Ce.width,Ce.height,ke,Qe,Ce.data):t.texImage2D(s.TEXTURE_2D,_e,Ue,Ce.width,Ce.height,0,ke,Qe,Ce.data)}else if(E.isDataArrayTexture)if(lt){if(gt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Fe,Ue,ve.width,ve.height,ve.depth),G)if(E.layerUpdates.size>0){const _e=w0(ve.width,ve.height,E.format,E.type);for(const Pe of E.layerUpdates){const He=ve.data.subarray(Pe*_e/ve.data.BYTES_PER_ELEMENT,(Pe+1)*_e/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Pe,ve.width,ve.height,1,ke,Qe,He)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,ke,Qe,ve.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ue,ve.width,ve.height,ve.depth,0,ke,Qe,ve.data);else if(E.isData3DTexture)lt?(gt&&t.texStorage3D(s.TEXTURE_3D,Fe,Ue,ve.width,ve.height,ve.depth),G&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,ke,Qe,ve.data)):t.texImage3D(s.TEXTURE_3D,0,Ue,ve.width,ve.height,ve.depth,0,ke,Qe,ve.data);else if(E.isFramebufferTexture){if(gt)if(lt)t.texStorage2D(s.TEXTURE_2D,Fe,Ue,ve.width,ve.height);else{let _e=ve.width,Pe=ve.height;for(let He=0;He<Fe;He++)t.texImage2D(s.TEXTURE_2D,He,Ue,_e,Pe,0,ke,Qe,null),_e>>=1,Pe>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in s){const _e=s.canvas;if(_e.hasAttribute("layoutsubtree")||_e.setAttribute("layoutsubtree","true"),ve.parentNode!==_e){_e.appendChild(ve),_.add(E),_e.onpaint=Pe=>{const He=Pe.changedElements;for(const xe of _)He.includes(xe.image)&&(xe.needsUpdate=!0)},_e.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ve);else{const He=s.RGBA,xe=s.RGBA,tt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,He,xe,tt,ve)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Je.length>0){if(lt&&gt){const _e=Ft(Je[0]);t.texStorage2D(s.TEXTURE_2D,Fe,Ue,_e.width,_e.height)}for(let _e=0,Pe=Je.length;_e<Pe;_e++)Ce=Je[_e],lt?G&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,ke,Qe,Ce):t.texImage2D(s.TEXTURE_2D,_e,Ue,ke,Qe,Ce);E.generateMipmaps=!1}else if(lt){if(gt){const _e=Ft(ve);t.texStorage2D(s.TEXTURE_2D,Fe,Ue,_e.width,_e.height)}G&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ke,Qe,ve)}else t.texImage2D(s.TEXTURE_2D,0,Ue,ke,Qe,ve);S(E)&&I(de),Oe.__version=Re.version,E.onUpdate&&E.onUpdate(E)}F.__version=E.version}function we(F,E,te){if(E.image.length!==6)return;const de=De(F,E),pe=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+te);const Re=i.get(pe);if(pe.version!==Re.__version||de===!0){t.activeTexture(s.TEXTURE0+te);const Oe=It.getPrimaries(It.workingColorSpace),me=E.colorSpace===Ss?null:It.getPrimaries(E.colorSpace),ve=E.colorSpace===Ss||Oe===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const ke=E.isCompressedTexture||E.image[0].isCompressedTexture,Qe=E.image[0]&&E.image[0].isDataTexture,Ue=[];for(let xe=0;xe<6;xe++)!ke&&!Qe?Ue[xe]=y(E.image[xe],!0,a.maxCubemapSize):Ue[xe]=Qe?E.image[xe].image:E.image[xe],Ue[xe]=sn(E,Ue[xe]);const Ce=Ue[0],Je=o.convert(E.format,E.colorSpace),lt=o.convert(E.type),gt=P(E.internalFormat,Je,lt,E.normalized,E.colorSpace),G=E.isVideoTexture!==!0,Fe=Re.__version===void 0||de===!0,_e=pe.dataReady;let Pe=C(E,Ce);Le(s.TEXTURE_CUBE_MAP,E);let He;if(ke){G&&Fe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,gt,Ce.width,Ce.height);for(let xe=0;xe<6;xe++){He=Ue[xe].mipmaps;for(let tt=0;tt<He.length;tt++){const $e=He[tt];E.format!==ki?Je!==null?G?_e&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,tt,0,0,$e.width,$e.height,Je,$e.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,tt,gt,$e.width,$e.height,0,$e.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,tt,0,0,$e.width,$e.height,Je,lt,$e.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,tt,gt,$e.width,$e.height,0,Je,lt,$e.data)}}}else{if(He=E.mipmaps,G&&Fe){He.length>0&&Pe++;const xe=Ft(Ue[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,gt,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Qe){G?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Ue[xe].width,Ue[xe].height,Je,lt,Ue[xe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,gt,Ue[xe].width,Ue[xe].height,0,Je,lt,Ue[xe].data);for(let tt=0;tt<He.length;tt++){const mt=He[tt].image[xe].image;G?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,tt+1,0,0,mt.width,mt.height,Je,lt,mt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,tt+1,gt,mt.width,mt.height,0,Je,lt,mt.data)}}else{G?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Je,lt,Ue[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,gt,Je,lt,Ue[xe]);for(let tt=0;tt<He.length;tt++){const $e=He[tt];G?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,tt+1,0,0,Je,lt,$e.image[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,tt+1,gt,Je,lt,$e.image[xe])}}}S(E)&&I(s.TEXTURE_CUBE_MAP),Re.__version=pe.version,E.onUpdate&&E.onUpdate(E)}F.__version=E.version}function be(F,E,te,de,pe,Re){const Oe=o.convert(te.format,te.colorSpace),me=o.convert(te.type),ve=P(te.internalFormat,Oe,me,te.normalized,te.colorSpace),ke=i.get(E),Qe=i.get(te);if(Qe.__renderTarget=E,!ke.__hasExternalTextures){const Ue=Math.max(1,E.width>>Re),Ce=Math.max(1,E.height>>Re);pe===s.TEXTURE_3D||pe===s.TEXTURE_2D_ARRAY?t.texImage3D(pe,Re,ve,Ue,Ce,E.depth,0,Oe,me,null):t.texImage2D(pe,Re,ve,Ue,Ce,0,Oe,me,null)}t.bindFramebuffer(s.FRAMEBUFFER,F),yt(E)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,de,pe,Qe.__webglTexture,0,ut(E)):(pe===s.TEXTURE_2D||pe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,de,pe,Qe.__webglTexture,Re),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ot(F,E,te){if(s.bindRenderbuffer(s.RENDERBUFFER,F),E.depthBuffer){const de=E.depthTexture,pe=de&&de.isDepthTexture?de.type:null,Re=N(E.stencilBuffer,pe),Oe=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;yt(E)?u.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ut(E),Re,E.width,E.height):te?s.renderbufferStorageMultisample(s.RENDERBUFFER,ut(E),Re,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Re,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Oe,s.RENDERBUFFER,F)}else{const de=E.textures;for(let pe=0;pe<de.length;pe++){const Re=de[pe],Oe=o.convert(Re.format,Re.colorSpace),me=o.convert(Re.type),ve=P(Re.internalFormat,Oe,me,Re.normalized,Re.colorSpace);yt(E)?u.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ut(E),ve,E.width,E.height):te?s.renderbufferStorageMultisample(s.RENDERBUFFER,ut(E),ve,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ve,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Xe(F,E,te){const de=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,F),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const pe=i.get(E.depthTexture);if(pe.__renderTarget=E,(!pe.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),de){if(pe.__webglInit===void 0&&(pe.__webglInit=!0,E.depthTexture.addEventListener("dispose",U)),pe.__webglTexture===void 0){pe.__webglTexture=s.createTexture(),t.bindTexture(s.TEXTURE_CUBE_MAP,pe.__webglTexture),Le(s.TEXTURE_CUBE_MAP,E.depthTexture);const ke=o.convert(E.depthTexture.format),Qe=o.convert(E.depthTexture.type);let Ue;E.depthTexture.format===qr?Ue=s.DEPTH_COMPONENT24:E.depthTexture.format===qs&&(Ue=s.DEPTH24_STENCIL8);for(let Ce=0;Ce<6;Ce++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ue,E.width,E.height,0,ke,Qe,null)}}else q(E.depthTexture,0);const Re=pe.__webglTexture,Oe=ut(E),me=de?s.TEXTURE_CUBE_MAP_POSITIVE_X+te:s.TEXTURE_2D,ve=E.depthTexture.format===qs?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===qr)yt(E)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ve,me,Re,0,Oe):s.framebufferTexture2D(s.FRAMEBUFFER,ve,me,Re,0);else if(E.depthTexture.format===qs)yt(E)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ve,me,Re,0,Oe):s.framebufferTexture2D(s.FRAMEBUFFER,ve,me,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ze(F){const E=i.get(F),te=F.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==F.depthTexture){const de=F.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),de){const pe=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,de.removeEventListener("dispose",pe)};de.addEventListener("dispose",pe),E.__depthDisposeCallback=pe}E.__boundDepthTexture=de}if(F.depthTexture&&!E.__autoAllocateDepthBuffer)if(te)for(let de=0;de<6;de++)Xe(E.__webglFramebuffer[de],F,de);else{const de=F.texture.mipmaps;de&&de.length>0?Xe(E.__webglFramebuffer[0],F,0):Xe(E.__webglFramebuffer,F,0)}else if(te){E.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[de]),E.__webglDepthbuffer[de]===void 0)E.__webglDepthbuffer[de]=s.createRenderbuffer(),ot(E.__webglDepthbuffer[de],F,!1);else{const pe=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=E.__webglDepthbuffer[de];s.bindRenderbuffer(s.RENDERBUFFER,Re),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,Re)}}else{const de=F.texture.mipmaps;if(de&&de.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),ot(E.__webglDepthbuffer,F,!1);else{const pe=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Re),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,Re)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function rt(F,E,te){const de=i.get(F);E!==void 0&&be(de.__webglFramebuffer,F,F.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),te!==void 0&&ze(F)}function Ve(F){const E=F.texture,te=i.get(F),de=i.get(E);F.addEventListener("dispose",T);const pe=F.textures,Re=F.isWebGLCubeRenderTarget===!0,Oe=pe.length>1;if(Oe||(de.__webglTexture===void 0&&(de.__webglTexture=s.createTexture()),de.__version=E.version,c.memory.textures++),Re){te.__webglFramebuffer=[];for(let me=0;me<6;me++)if(E.mipmaps&&E.mipmaps.length>0){te.__webglFramebuffer[me]=[];for(let ve=0;ve<E.mipmaps.length;ve++)te.__webglFramebuffer[me][ve]=s.createFramebuffer()}else te.__webglFramebuffer[me]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){te.__webglFramebuffer=[];for(let me=0;me<E.mipmaps.length;me++)te.__webglFramebuffer[me]=s.createFramebuffer()}else te.__webglFramebuffer=s.createFramebuffer();if(Oe)for(let me=0,ve=pe.length;me<ve;me++){const ke=i.get(pe[me]);ke.__webglTexture===void 0&&(ke.__webglTexture=s.createTexture(),c.memory.textures++)}if(F.samples>0&&yt(F)===!1){te.__webglMultisampledFramebuffer=s.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let me=0;me<pe.length;me++){const ve=pe[me];te.__webglColorRenderbuffer[me]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,te.__webglColorRenderbuffer[me]);const ke=o.convert(ve.format,ve.colorSpace),Qe=o.convert(ve.type),Ue=P(ve.internalFormat,ke,Qe,ve.normalized,ve.colorSpace,F.isXRRenderTarget===!0),Ce=ut(F);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ce,Ue,F.width,F.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,te.__webglColorRenderbuffer[me])}s.bindRenderbuffer(s.RENDERBUFFER,null),F.depthBuffer&&(te.__webglDepthRenderbuffer=s.createRenderbuffer(),ot(te.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Re){t.bindTexture(s.TEXTURE_CUBE_MAP,de.__webglTexture),Le(s.TEXTURE_CUBE_MAP,E);for(let me=0;me<6;me++)if(E.mipmaps&&E.mipmaps.length>0)for(let ve=0;ve<E.mipmaps.length;ve++)be(te.__webglFramebuffer[me][ve],F,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,ve);else be(te.__webglFramebuffer[me],F,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);S(E)&&I(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let me=0,ve=pe.length;me<ve;me++){const ke=pe[me],Qe=i.get(ke);let Ue=s.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Ue=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ue,Qe.__webglTexture),Le(Ue,ke),be(te.__webglFramebuffer,F,ke,s.COLOR_ATTACHMENT0+me,Ue,0),S(ke)&&I(Ue)}t.unbindTexture()}else{let me=s.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(me=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(me,de.__webglTexture),Le(me,E),E.mipmaps&&E.mipmaps.length>0)for(let ve=0;ve<E.mipmaps.length;ve++)be(te.__webglFramebuffer[ve],F,E,s.COLOR_ATTACHMENT0,me,ve);else be(te.__webglFramebuffer,F,E,s.COLOR_ATTACHMENT0,me,0);S(E)&&I(me),t.unbindTexture()}F.depthBuffer&&ze(F)}function nt(F){const E=F.textures;for(let te=0,de=E.length;te<de;te++){const pe=E[te];if(S(pe)){const Re=B(F),Oe=i.get(pe).__webglTexture;t.bindTexture(Re,Oe),I(Re),t.unbindTexture()}}}const St=[],Vt=[];function Ot(F){if(F.samples>0){if(yt(F)===!1){const E=F.textures,te=F.width,de=F.height;let pe=s.COLOR_BUFFER_BIT;const Re=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Oe=i.get(F),me=E.length>1;if(me)for(let ke=0;ke<E.length;ke++)t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ke,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ke,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer);const ve=F.texture.mipmaps;ve&&ve.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let ke=0;ke<E.length;ke++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(pe|=s.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(pe|=s.STENCIL_BUFFER_BIT)),me){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Oe.__webglColorRenderbuffer[ke]);const Qe=i.get(E[ke]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Qe,0)}s.blitFramebuffer(0,0,te,de,0,0,te,de,pe,s.NEAREST),f===!0&&(St.length=0,Vt.length=0,St.push(s.COLOR_ATTACHMENT0+ke),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&(St.push(Re),Vt.push(Re),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Vt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,St))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),me)for(let ke=0;ke<E.length;ke++){t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ke,s.RENDERBUFFER,Oe.__webglColorRenderbuffer[ke]);const Qe=i.get(E[ke]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ke,s.TEXTURE_2D,Qe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&f){const E=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function ut(F){return Math.min(a.maxSamples,F.samples)}function yt(F){const E=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function j(F){const E=c.render.frame;m.get(F)!==E&&(m.set(F,E),F.update())}function sn(F,E){const te=F.colorSpace,de=F.format,pe=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||te!==Ei&&te!==Ss&&(It.getTransfer(te)===qt?(de!==ki||pe!==Si)&&ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xt("WebGLTextures: Unsupported texture color space:",te)),E}function Ft(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(h.width=F.naturalWidth||F.width,h.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(h.width=F.displayWidth,h.height=F.displayHeight):(h.width=F.width,h.height=F.height),h}this.allocateTextureUnit=W,this.resetTextureUnits=le,this.getTextureUnits=Q,this.setTextureUnits=V,this.setTexture2D=q,this.setTexture2DArray=$,this.setTexture3D=O,this.setTextureCube=L,this.rebindTextures=rt,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=be,this.useMultisampledRTT=yt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function c1(s,e){function t(i,a=Ss){let o;const c=It.getTransfer(a);if(i===Si)return s.UNSIGNED_BYTE;if(i===Fh)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Oh)return s.UNSIGNED_SHORT_5_5_5_1;if(i===A_)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===R_)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===w_)return s.BYTE;if(i===b_)return s.SHORT;if(i===Ko)return s.UNSIGNED_SHORT;if(i===Uh)return s.INT;if(i===Sr)return s.UNSIGNED_INT;if(i===Oi)return s.FLOAT;if(i===Mr)return s.HALF_FLOAT;if(i===C_)return s.ALPHA;if(i===P_)return s.RGB;if(i===ki)return s.RGBA;if(i===qr)return s.DEPTH_COMPONENT;if(i===qs)return s.DEPTH_STENCIL;if(i===kh)return s.RED;if(i===Bh)return s.RED_INTEGER;if(i===$s)return s.RG;if(i===zh)return s.RG_INTEGER;if(i===Vh)return s.RGBA_INTEGER;if(i===kc||i===Bc||i===zc||i===Vc)if(c===qt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===kc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Bc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===kc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Bc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Hf||i===Gf||i===Wf||i===Xf)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Hf)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Gf)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wf)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xf)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jf||i===qf||i===Yf||i===Kf||i===$f||i===Xc||i===Zf)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===jf||i===qf)return c===qt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Yf)return c===qt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Kf)return o.COMPRESSED_R11_EAC;if(i===$f)return o.COMPRESSED_SIGNED_R11_EAC;if(i===Xc)return o.COMPRESSED_RG11_EAC;if(i===Zf)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Jf||i===Qf||i===eh||i===th||i===nh||i===ih||i===rh||i===sh||i===ah||i===oh||i===lh||i===ch||i===uh||i===dh)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Jf)return c===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qf)return c===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===eh)return c===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===th)return c===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nh)return c===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ih)return c===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rh)return c===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sh)return c===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ah)return c===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===oh)return c===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===lh)return c===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ch)return c===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===uh)return c===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===dh)return c===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fh||i===hh||i===ph)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===fh)return c===qt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ph)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===mh||i===gh||i===jc||i===_h)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===mh)return o.COMPRESSED_RED_RGTC1_EXT;if(i===gh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_h)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$o?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}const u1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d1=`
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

}`;class f1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new G_(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Er({vertexShader:u1,fragmentShader:d1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fi(new sl(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class h1 extends Zs{constructor(e,t){super();const i=this;let a=null,o=1,c=null,u="local-floor",f=1,h=null,m=null,_=null,g=null,x=null,M=null;const R=typeof XRWebGLBinding<"u",y=new f1,S={},I=t.getContextAttributes();let B=null,P=null;const N=[],C=[],U=new Ut;let T=null,D=null;const X=new ii;X.viewport=new $t;const J=new ii;J.viewport=new $t;const se=[X,J],le=new fM;let Q=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let ce=N[ie];return ce===void 0&&(ce=new Qd,N[ie]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(ie){let ce=N[ie];return ce===void 0&&(ce=new Qd,N[ie]=ce),ce.getGripSpace()},this.getHand=function(ie){let ce=N[ie];return ce===void 0&&(ce=new Qd,N[ie]=ce),ce.getHandSpace()};function W(ie){const ce=C.indexOf(ie.inputSource);if(ce===-1)return;const Me=N[ce];Me!==void 0&&(Me.update(ie.inputSource,ie.frame,h||c),Me.dispatchEvent({type:ie.type,data:ie.inputSource}))}function K(){a.removeEventListener("select",W),a.removeEventListener("selectstart",W),a.removeEventListener("selectend",W),a.removeEventListener("squeeze",W),a.removeEventListener("squeezestart",W),a.removeEventListener("squeezeend",W),a.removeEventListener("end",K),a.removeEventListener("inputsourceschange",q);for(let ie=0;ie<N.length;ie++){const ce=C[ie];ce!==null&&(C[ie]=null,N[ie].disconnect(ce))}Q=null,V=null,y.reset();for(const ie in S)delete S[ie];if(e.setRenderTarget(B),x=null,g=null,_=null,a=null,P=null,De.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(U.width,U.height,!1),D!==null){const ie=D.camera;ie.fov=D.fov,ie.zoom=D.zoom,ie.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){o=ie,i.isPresenting===!0&&ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){u=ie,i.isPresenting===!0&&ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||c},this.setReferenceSpace=function(ie){h=ie},this.getBaseLayer=function(){return g!==null?g:x},this.getBinding=function(){return _===null&&R&&(_=new XRWebGLBinding(a,t)),_},this.getFrame=function(){return M},this.getSession=function(){return a},this.setSession=async function(ie){if(a=ie,a!==null){if(B=e.getRenderTarget(),a.addEventListener("select",W),a.addEventListener("selectstart",W),a.addEventListener("selectend",W),a.addEventListener("squeeze",W),a.addEventListener("squeezestart",W),a.addEventListener("squeezeend",W),a.addEventListener("end",K),a.addEventListener("inputsourceschange",q),I.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(U),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,we=null,be=null;I.depth&&(be=I.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=I.stencil?qs:qr,we=I.stencil?$o:Sr);const ot={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:o};_=this.getBinding(),g=_.createProjectionLayer(ot),a.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),P=new nr(g.textureWidth,g.textureHeight,{format:ki,type:Si,depthTexture:new tl(g.textureWidth,g.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:I.stencil,colorSpace:e.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{const Me={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:o};x=new XRWebGLLayer(a,t,Me),a.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),P=new nr(x.framebufferWidth,x.framebufferHeight,{format:ki,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(f),h=null,c=await a.requestReferenceSpace(u),De.setContext(a),De.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function q(ie){for(let ce=0;ce<ie.removed.length;ce++){const Me=ie.removed[ce],we=C.indexOf(Me);we>=0&&(C[we]=null,N[we].disconnect(Me))}for(let ce=0;ce<ie.added.length;ce++){const Me=ie.added[ce];let we=C.indexOf(Me);if(we===-1){for(let ot=0;ot<N.length;ot++)if(ot>=C.length){C.push(Me),we=ot;break}else if(C[ot]===null){C[ot]=Me,we=ot;break}if(we===-1)break}const be=N[we];be&&be.connect(Me)}}const $=new ee,O=new ee;function L(ie,ce,Me){$.setFromMatrixPosition(ce.matrixWorld),O.setFromMatrixPosition(Me.matrixWorld);const we=$.distanceTo(O),be=ce.projectionMatrix.elements,ot=Me.projectionMatrix.elements,Xe=be[14]/(be[10]-1),ze=be[14]/(be[10]+1),rt=(be[9]+1)/be[5],Ve=(be[9]-1)/be[5],nt=(be[8]-1)/be[0],St=(ot[8]+1)/ot[0],Vt=Xe*nt,Ot=Xe*St,ut=we/(-nt+St),yt=ut*-nt;if(ce.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(yt),ie.translateZ(ut),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),be[10]===-1)ie.projectionMatrix.copy(ce.projectionMatrix),ie.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{const j=Xe+ut,sn=ze+ut,Ft=Vt-yt,F=Ot+(we-yt),E=rt*ze/sn*j,te=Ve*ze/sn*j;ie.projectionMatrix.makePerspective(Ft,F,E,te,j,sn),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function Z(ie,ce){ce===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(ce.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(a===null)return;let ce=ie.near,Me=ie.far;y.texture!==null&&(y.depthNear>0&&(ce=y.depthNear),y.depthFar>0&&(Me=y.depthFar)),le.near=J.near=X.near=ce,le.far=J.far=X.far=Me,(Q!==le.near||V!==le.far)&&(a.updateRenderState({depthNear:le.near,depthFar:le.far}),Q=le.near,V=le.far),le.layers.mask=ie.layers.mask|6,X.layers.mask=le.layers.mask&-5,J.layers.mask=le.layers.mask&-3;const we=ie.parent,be=le.cameras;Z(le,we);for(let ot=0;ot<be.length;ot++)Z(be[ot],we);be.length===2?L(le,X,J):le.projectionMatrix.copy(X.projectionMatrix),D===null&&ie.isPerspectiveCamera&&(D={camera:ie,fov:ie.fov,zoom:ie.zoom}),ae(ie,le,we)};function ae(ie,ce,Me){Me===null?ie.matrix.copy(ce.matrixWorld):(ie.matrix.copy(Me.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(ce.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(ce.projectionMatrix),ie.projectionMatrixInverse.copy(ce.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=Wa*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return le},this.getFoveation=function(){if(!(g===null&&x===null))return f},this.setFoveation=function(ie){f=ie,g!==null&&(g.fixedFoveation=ie),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=ie)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(le)},this.getCameraTexture=function(ie){return S[ie]};let ye=null;function Le(ie,ce){if(m=ce.getViewerPose(h||c),M=ce,m!==null){const Me=m.views;x!==null&&(e.setRenderTargetFramebuffer(P,x.framebuffer),e.setRenderTarget(P));let we=!1;Me.length!==le.cameras.length&&(le.cameras.length=0,we=!0);for(let ze=0;ze<Me.length;ze++){const rt=Me[ze];let Ve=null;if(x!==null)Ve=x.getViewport(rt);else{const St=_.getViewSubImage(g,rt);Ve=St.viewport,ze===0&&(e.setRenderTargetTextures(P,St.colorTexture,St.depthStencilTexture),e.setRenderTarget(P))}let nt=se[ze];nt===void 0&&(nt=new ii,nt.layers.enable(ze),nt.viewport=new $t,se[ze]=nt),nt.matrix.fromArray(rt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(rt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),ze===0&&(le.matrix.copy(nt.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale)),we===!0&&le.cameras.push(nt)}const be=a.enabledFeatures;if(be&&be.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&R){_=i.getBinding();const ze=_.getDepthInformation(Me[0]);ze&&ze.isValid&&ze.texture&&y.init(ze,a.renderState)}if(be&&be.includes("camera-access")&&R){e.state.unbindTexture(),_=i.getBinding();for(let ze=0;ze<Me.length;ze++){const rt=Me[ze].camera;if(rt){let Ve=S[rt];Ve||(Ve=new G_,S[rt]=Ve);const nt=_.getCameraImage(rt);Ve.sourceTexture=nt}}}}for(let Me=0;Me<N.length;Me++){const we=C[Me],be=N[Me];we!==null&&be!==void 0&&be.update(we,ce,h||c)}ye&&ye(ie,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),M=null}const De=new K_;De.setAnimationLoop(Le),this.setAnimationLoop=function(ie){ye=ie},this.dispose=function(){}}}const p1=new At,nv=new Et;nv.set(-1,0,0,0,1,0,0,0,1);function m1(s,e){function t(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function i(y,S){S.color.getRGB(y.fogColor.value,W_(s)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function a(y,S,I,B,P){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?o(y,S):S.isMeshLambertMaterial?(o(y,S),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(o(y,S),_(y,S)):S.isMeshPhongMaterial?(o(y,S),m(y,S),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(o(y,S),g(y,S),S.isMeshPhysicalMaterial&&x(y,S,P)):S.isMeshMatcapMaterial?(o(y,S),M(y,S)):S.isMeshDepthMaterial?o(y,S):S.isMeshDistanceMaterial?(o(y,S),R(y,S)):S.isMeshNormalMaterial?o(y,S):S.isLineBasicMaterial?(c(y,S),S.isLineDashedMaterial&&u(y,S)):S.isPointsMaterial?f(y,S,I,B):S.isSpriteMaterial?h(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function o(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,t(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,t(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,t(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===di&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,t(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===di&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,t(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,t(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,t(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);const I=e.get(S),B=I.envMap,P=I.envMapRotation;B&&(y.envMap.value=B,y.envMapRotation.value.setFromMatrix4(p1.makeRotationFromEuler(P)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(nv),y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap&&(y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,t(S.lightMap,y.lightMapTransform)),S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,t(S.aoMap,y.aoMapTransform))}function c(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,t(S.map,y.mapTransform))}function u(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function f(y,S,I,B){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*I,y.scale.value=B*.5,S.map&&(y.map.value=S.map,t(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,t(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function h(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,t(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,t(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function m(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function _(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function g(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,t(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,t(S.roughnessMap,y.roughnessMapTransform)),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function x(y,S,I){y.ior.value=S.ior,S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,t(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,t(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,t(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,t(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,t(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===di&&y.clearcoatNormalScale.value.negate())),S.dispersion>0&&(y.dispersion.value=S.dispersion),S.retroreflectivity>0&&(y.retroreflectivity.value=S.retroreflectivity),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,t(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,t(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=I.texture,y.transmissionSamplerSize.value.set(I.width,I.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,t(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,t(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,t(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,t(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,t(S.specularIntensityMap,y.specularIntensityMapTransform))}function M(y,S){S.matcap&&(y.matcap.value=S.matcap)}function R(y,S){const I=e.get(S).light;y.referencePosition.value.setFromMatrixPosition(I.matrixWorld),y.nearDistance.value=I.shadow.camera.near,y.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function g1(s,e,t,i){let a={},o={},c=[];const u=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function f(P,N){const C=N.program;i.uniformBlockBinding(P,C)}function h(P,N){let C=a[P.id];C===void 0&&(y(P),C=m(P),a[P.id]=C,P.addEventListener("dispose",I));const U=N.program;i.updateUBOMapping(P,U);const T=e.render.frame;o[P.id]!==T&&(g(P),o[P.id]=T)}function m(P){const N=_();P.__bindingPointIndex=N;const C=s.createBuffer(),U=P.__size,T=P.usage;return s.bindBuffer(s.UNIFORM_BUFFER,C),s.bufferData(s.UNIFORM_BUFFER,U,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,N,C),C}function _(){for(let P=0;P<u;P++)if(c.indexOf(P)===-1)return c.push(P),P;return xt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(P){const N=a[P.id],C=P.uniforms,U=P.__cache;s.bindBuffer(s.UNIFORM_BUFFER,N);for(let T=0,D=C.length;T<D;T++){const X=C[T];if(Array.isArray(X))for(let J=0,se=X.length;J<se;J++)x(X[J],T,J,U);else x(X,T,0,U)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function x(P,N,C,U){if(R(P,N,C,U)===!0){const T=P.__offset,D=P.value;if(Array.isArray(D)){let X=0;for(let J=0;J<D.length;J++){const se=D[J],le=S(se);M(se,P.__data,X),typeof se!="number"&&typeof se!="boolean"&&!se.isMatrix3&&!ArrayBuffer.isView(se)&&(X+=le.storage/Float32Array.BYTES_PER_ELEMENT)}}else M(D,P.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,P.__data)}}function M(P,N,C){typeof P=="number"||typeof P=="boolean"?N[0]=P:P.isMatrix3?(N[0]=P.elements[0],N[1]=P.elements[1],N[2]=P.elements[2],N[3]=0,N[4]=P.elements[3],N[5]=P.elements[4],N[6]=P.elements[5],N[7]=0,N[8]=P.elements[6],N[9]=P.elements[7],N[10]=P.elements[8],N[11]=0):ArrayBuffer.isView(P)?N.set(new P.constructor(P.buffer,P.byteOffset,N.length)):P.toArray(N,C)}function R(P,N,C,U){const T=P.value,D=N+"_"+C;if(U[D]===void 0)return typeof T=="number"||typeof T=="boolean"?U[D]=T:ArrayBuffer.isView(T)?U[D]=T.slice():U[D]=T.clone(),!0;{const X=U[D];if(typeof T=="number"||typeof T=="boolean"){if(X!==T)return U[D]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(X.equals(T)===!1)return X.copy(T),!0}}return!1}function y(P){const N=P.uniforms;let C=0;const U=16;for(let D=0,X=N.length;D<X;D++){const J=Array.isArray(N[D])?N[D]:[N[D]];for(let se=0,le=J.length;se<le;se++){const Q=J[se],V=Array.isArray(Q.value)?Q.value:[Q.value];for(let W=0,K=V.length;W<K;W++){const q=V[W],$=S(q),O=C%U,L=O%$.boundary,Z=O+L;C+=L,Z!==0&&U-Z<$.storage&&(C+=U-Z),Q.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=C,C+=$.storage}}}const T=C%U;return T>0&&(C+=U-T),P.__size=C,P.__cache={},this}function S(P){const N={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(N.boundary=4,N.storage=4):P.isVector2?(N.boundary=8,N.storage=8):P.isVector3||P.isColor?(N.boundary=16,N.storage=12):P.isVector4?(N.boundary=16,N.storage=16):P.isMatrix3?(N.boundary=48,N.storage=48):P.isMatrix4?(N.boundary=64,N.storage=64):P.isTexture?ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(P)?(N.boundary=16,N.storage=P.byteLength):ct("WebGLRenderer: Unsupported uniform value type.",P),N}function I(P){const N=P.target;N.removeEventListener("dispose",I);const C=c.indexOf(N.__bindingPointIndex);c.splice(C,1),s.deleteBuffer(a[N.id]),delete a[N.id],delete o[N.id]}function B(){for(const P in a)s.deleteBuffer(a[P]);c=[],a={},o={}}return{bind:f,update:h,dispose:B}}const _1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let fr=null;function v1(){return fr===null&&(fr=new qh(_1,16,16,$s,Mr),fr.name="DFG_LUT",fr.minFilter=An,fr.magFilter=An,fr.wrapS=gr,fr.wrapT=gr,fr.generateMipmaps=!1,fr.needsUpdate=!0),fr}class x1{constructor(e={}){const{canvas:t=Fy(),context:i=null,depth:a=!0,stencil:o=!1,alpha:c=!1,antialias:u=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:h=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:g=!1,outputBufferType:x=Si}=e;this.isWebGLRenderer=!0;let M;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=i.getContextAttributes().alpha}else M=c;const R=x,y=new Set([Vh,zh,Bh]),S=new Set([Si,Sr,Ko,$o,Fh,Oh]),I=new Uint32Array(4),B=new Int32Array(4),P=new ee;let N=null,C=null;const U=[],T=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const X=this;let J=!1,se=null,le=null,Q=null,V=null;this._outputColorSpace=kn;let W=0,K=0,q=null,$=-1,O=null;const L=new $t,Z=new $t;let ae=null;const ye=new Mt(0);let Le=0,De=t.width,ie=t.height,ce=1,Me=null,we=null;const be=new $t(0,0,De,ie),ot=new $t(0,0,De,ie);let Xe=!1;const ze=new Kh;let rt=!1,Ve=!1;const nt=new At,St=new ee,Vt=new $t,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ut=!1;function yt(){return q===null?ce:1}let j=i;function sn(b,z){return t.getContext(b,z)}let Ft,F,E,te,de,pe,Re,Oe,me,ve,ke,Qe,Ue,Ce,Je,lt,gt,G,Fe,_e,Pe,He,xe;try{const b={alpha:!0,depth:a,stencil:o,antialias:u,premultipliedAlpha:f,preserveDrawingBuffer:h,powerPreference:m,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Dh}`),t.addEventListener("webglcontextlost",mt,!1),t.addEventListener("webglcontextrestored",Pt,!1),t.addEventListener("webglcontextcreationerror",xn,!1),j===null){const z="webgl2";if(j=sn(z,b),j===null)throw sn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(b){throw t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",Pt,!1),t.removeEventListener("webglcontextcreationerror",xn,!1),xt("WebGLRenderer: "+b.message),b}function tt(){Ft=new vw(j),Ft.init(),Pe=new c1(j,Ft),F=new lw(j,Ft,e,Pe),E=new o1(j,Ft),F.reversedDepthBuffer&&g&&E.buffers.depth.setReversed(!0),le=j.createFramebuffer(),Q=j.createFramebuffer(),V=j.createFramebuffer(),te=new Sw(j),de=new qb,pe=new l1(j,Ft,E,de,F,Pe,te),Re=new _w(X),Oe=new EM(j),He=new aw(j,Oe),me=new xw(j,Oe,te,He),ve=new Ew(j,me,Oe,He,te),G=new Mw(j,F,pe),Je=new cw(de),ke=new jb(X,Re,Ft,F,He,Je),Qe=new m1(X,de),Ue=new Kb,Ce=new t1(Ft),gt=new sw(X,Re,E,ve,M,f),lt=new a1(X,ve,F),xe=new g1(j,te,F,E),Fe=new ow(j,Ft,te),_e=new yw(j,Ft,te),te.programs=ke.programs,X.capabilities=F,X.extensions=Ft,X.properties=de,X.renderLists=Ue,X.shadowMap=lt,X.state=E,X.info=te}R!==Si&&(D=new ww(R,t.width,t.height,u,a,o));const $e=new h1(X,j);this.xr=$e,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){const b=Ft.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ft.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(b){b!==void 0&&(ce=b,this.setSize(De,ie,!1))},this.getSize=function(b){return b.set(De,ie)},this.setSize=function(b,z,ue=!0){if($e.isPresenting){ct("WebGLRenderer: Can't change size while VR device is presenting.");return}De=b,ie=z,t.width=Math.floor(b*ce),t.height=Math.floor(z*ce),ue===!0&&(t.style.width=b+"px",t.style.height=z+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,b,z)},this.getDrawingBufferSize=function(b){return b.set(De*ce,ie*ce).floor()},this.setDrawingBufferSize=function(b,z,ue){De=b,ie=z,ce=ue,t.width=Math.floor(b*ue),t.height=Math.floor(z*ue),this.setViewport(0,0,b,z)},this.setEffects=function(b){if(R===Si){xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let z=0;z<b.length;z++)if(b[z].isOutputPass===!0){ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(be)},this.setViewport=function(b,z,ue,re){b.isVector4?be.set(b.x,b.y,b.z,b.w):be.set(b,z,ue,re),E.viewport(L.copy(be).multiplyScalar(ce).round())},this.getScissor=function(b){return b.copy(ot)},this.setScissor=function(b,z,ue,re){b.isVector4?ot.set(b.x,b.y,b.z,b.w):ot.set(b,z,ue,re),E.scissor(Z.copy(ot).multiplyScalar(ce).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(b){E.setScissorTest(Xe=b)},this.setOpaqueSort=function(b){Me=b},this.setTransparentSort=function(b){we=b},this.getClearColor=function(b){return b.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor(...arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha(...arguments)},this.clear=function(b=!0,z=!0,ue=!0){let re=0;if(b){let ne=!1;if(q!==null){const Ee=q.texture.format;ne=y.has(Ee)}if(ne){const Ee=q.texture.type,ge=S.has(Ee),Ie=gt.getClearColor(),Be=gt.getClearAlpha(),Ge=Ie.r,dt=Ie.g,_t=Ie.b;ge?(I[0]=Ge,I[1]=dt,I[2]=_t,I[3]=Be,j.clearBufferuiv(j.COLOR,0,I)):(B[0]=Ge,B[1]=dt,B[2]=_t,B[3]=Be,j.clearBufferiv(j.COLOR,0,B))}else re|=j.COLOR_BUFFER_BIT}z&&(re|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ue&&(re|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&j.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),se=b},this.dispose=function(){t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",Pt,!1),t.removeEventListener("webglcontextcreationerror",xn,!1),gt.dispose(),Ue.dispose(),Ce.dispose(),de.dispose(),Re.dispose(),ve.dispose(),He.dispose(),xe.dispose(),ke.dispose(),$e.dispose(),$e.removeEventListener("sessionstart",ws),$e.removeEventListener("sessionend",kt),ft.stop()};function mt(b){b.preventDefault(),Yc("WebGLRenderer: Context Lost."),J=!0}function Pt(){Yc("WebGLRenderer: Context Restored."),J=!1;const b=te.autoReset,z=lt.enabled,ue=lt.autoUpdate,re=lt.needsUpdate,ne=lt.type;tt(),te.autoReset=b,lt.enabled=z,lt.autoUpdate=ue,lt.needsUpdate=re,lt.type=ne}function xn(b){xt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function $n(b){const z=b.target;z.removeEventListener("dispose",$n),sr(z)}function sr(b){ar(b),de.remove(b)}function ar(b){const z=de.get(b).programs;z!==void 0&&(z.forEach(function(ue){ke.releaseProgram(ue)}),b.isShaderMaterial&&ke.releaseShaderCache(b))}this.renderBufferDirect=function(b,z,ue,re,ne,Ee){z===null&&(z=Ot);const ge=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Ie=st(b,z,ue,re,ne);E.setMaterial(re,ge);let Be=ue.index,Ge=1;if(re.wireframe===!0){if(Be=me.getWireframeAttribute(ue),Be===void 0)return;Ge=2}const dt=ue.drawRange,_t=ue.attributes.position;let je=dt.start*Ge,Nt=(dt.start+dt.count)*Ge;Ee!==null&&(je=Math.max(je,Ee.start*Ge),Nt=Math.min(Nt,(Ee.start+Ee.count)*Ge)),Be!==null?(je=Math.max(je,0),Nt=Math.min(Nt,Be.count)):_t!=null&&(je=Math.max(je,0),Nt=Math.min(Nt,_t.count));const Jt=Nt-je;if(Jt<0||Jt===1/0)return;He.setup(ne,re,Ie,ue,Be);let Zt,Wt=Fe;if(Be!==null&&(Zt=Oe.get(Be),Wt=_e,Wt.setIndex(Zt)),ne.isMesh)re.wireframe===!0?(E.setLineWidth(re.wireframeLinewidth*yt()),Wt.setMode(j.LINES)):Wt.setMode(j.TRIANGLES);else if(ne.isLine){let En=re.linewidth;En===void 0&&(En=1),E.setLineWidth(En*yt()),ne.isLineSegments?Wt.setMode(j.LINES):ne.isLineLoop?Wt.setMode(j.LINE_LOOP):Wt.setMode(j.LINE_STRIP)}else ne.isPoints?Wt.setMode(j.POINTS):ne.isSprite&&Wt.setMode(j.TRIANGLES);if(ne.isBatchedMesh)if(Ft.get("WEBGL_multi_draw"))Wt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{const En=ne._multiDrawStarts,qe=ne._multiDrawCounts,mn=ne._multiDrawCount,Bt=Be?Oe.get(Be).bytesPerElement:1,zn=de.get(re).currentProgram.getUniforms();for(let Tt=0;Tt<mn;Tt++)zn.setValue(j,"_gl_DrawID",Tt),Wt.render(En[Tt]/Bt,qe[Tt])}else if(ne.isInstancedMesh)Wt.renderInstances(je,Jt,ne.count);else if(ue.isInstancedBufferGeometry){const En=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,qe=Math.min(ue.instanceCount,En);Wt.renderInstances(je,Jt,qe)}else Wt.render(je,Jt)};function Ti(b,z,ue,re){se!==null&&b.isNodeMaterial&&se.setObject(re,b),rt===!0&&Je.setState(b,ue,!1),b.transparent===!0&&b.side===mr&&b.forceSinglePass===!1?(b.side=di,b.needsUpdate=!0,Nn(b,z,re),b.side=Es,b.needsUpdate=!0,Nn(b,z,re),b.side=mr):Nn(b,z,re)}this.compile=function(b,z,ue=null){ue===null&&(ue=b),se!==null&&se.renderStart(b,z,ue),C=Ce.get(ue),C.init(z),T.push(C),ue.traverseVisible(function(ne){ne.isLight&&ne.layers.test(z.layers)&&(C.pushLight(ne),ne.castShadow&&C.pushShadow(ne))}),b!==ue&&b.traverseVisible(function(ne){ne.isLight&&ne.layers.test(z.layers)&&(C.pushLight(ne),ne.castShadow&&C.pushShadow(ne))}),C.setupLights(),se!==null&&se.updateLights(C.state.lightsArray),Ve=this.localClippingEnabled,rt=Je.init(this.clippingPlanes,Ve),rt===!0&&Je.setGlobalState(this.clippingPlanes,z),se!==null&&lt.render(C.state.shadowsArray,ue,z);const re=new Set;return b.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;const Ee=ne.material;if(Ee)if(Array.isArray(Ee))for(let ge=0;ge<Ee.length;ge++){const Ie=Ee[ge];Ti(Ie,ue,z,ne),re.add(Ie)}else Ti(Ee,ue,z,ne),re.add(Ee)}),C=T.pop(),se!==null&&se.renderEnd(),re},this.compileAsync=function(b,z,ue=null){const re=this.compile(b,z,ue);return new Promise(ne=>{function Ee(){if(re.forEach(function(ge){const Be=de.get(ge).currentProgram;(Be===void 0||Be.isReady())&&re.delete(ge)}),re.size===0){ne(b);return}setTimeout(Ee,10)}Ft.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let zi=null;function Ts(b){zi&&zi(b)}function ws(){ft.stop()}function kt(){ft.start()}const ft=new K_;ft.setAnimationLoop(Ts),typeof self<"u"&&ft.setContext(self),this.setAnimationLoop=function(b){zi=b,$e.setAnimationLoop(b),b===null?ft.stop():ft.start()},$e.addEventListener("sessionstart",ws),$e.addEventListener("sessionend",kt),this.render=function(b,z){if(z!==void 0&&z.isCamera!==!0){xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(J===!0)return;se!==null&&se.renderStart(b,z);const ue=$e.enabled===!0&&$e.isPresenting===!0,re=D!==null&&(q===null||ue)&&D.begin(X,q);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),$e.enabled===!0&&$e.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&($e.cameraAutoUpdate===!0&&$e.updateCamera(z),z=$e.getCamera()),b.isScene===!0&&b.onBeforeRender(X,b,z,q),C=Ce.get(b,T.length),C.init(z),C.state.textureUnits=pe.getTextureUnits(),T.push(C),nt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),ze.setFromProjectionMatrix(nt,_r,z.reversedDepth),Ve=this.localClippingEnabled,rt=Je.init(this.clippingPlanes,Ve),N=Ue.get(b,U.length),N.init(),U.push(N),$e.enabled===!0&&$e.isPresenting===!0){const ge=X.xr.getDepthSensingMesh();ge!==null&&Xt(ge,z,-1/0,X.sortObjects)}Xt(b,z,0,X.sortObjects),N.finish(),se!==null&&se.updateLights(C.state.lightsArray),X.sortObjects===!0&&N.sort(Me,we),ut=$e.enabled===!1||$e.isPresenting===!1||$e.hasDepthSensing()===!1,ut&&gt.addToRenderList(N,b),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),rt===!0&&Je.beginShadows();const ne=C.state.shadowsArray;if(lt.render(ne,b,z),rt===!0&&Je.endShadows(),(re&&D.hasRenderPass())===!1){const ge=N.opaque,Ie=N.transmissive;if(C.setupLights(),z.isArrayCamera){const Be=z.cameras;if(Ie.length>0)for(let Ge=0,dt=Be.length;Ge<dt;Ge++){const _t=Be[Ge];wi(ge,Ie,b,_t)}ut&&gt.render(b);for(let Ge=0,dt=Be.length;Ge<dt;Ge++){const _t=Be[Ge];en(N,b,_t,_t.viewport)}}else Ie.length>0&&wi(ge,Ie,b,z),ut&&gt.render(b),en(N,b,z)}q!==null&&K===0&&(pe.updateMultisampleRenderTarget(q),pe.updateRenderTargetMipmap(q)),re&&D.end(X),b.isScene===!0&&b.onAfterRender(X,b,z),He.resetDefaultState(),$=-1,O=null,T.pop(),T.length>0?(C=T[T.length-1],pe.setTextureUnits(C.state.textureUnits),rt===!0&&Je.setGlobalState(X.clippingPlanes,C.state.camera)):C=null,U.pop(),U.length>0?N=U[U.length-1]:N=null,se!==null&&se.renderEnd()};function Xt(b,z,ue,re){if(b.visible===!1)return;if(b.layers.test(z.layers)){if(b.isGroup)ue=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(z);else if(b.isLightProbeGrid)C.pushLightProbeGrid(b);else if(b.isLight)C.pushLight(b),b.castShadow&&C.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||b.intersectsFrustum(ze)){re&&Vt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(nt);const ge=ve.update(b),Ie=b.material;Ie.visible&&N.push(b,ge,Ie,ue,Vt.z,null,z)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||b.intersectsFrustum(ze))){const ge=ve.update(b),Ie=b.material;if(re&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Vt.copy(b.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Vt.copy(ge.boundingSphere.center)),Vt.applyMatrix4(b.matrixWorld).applyMatrix4(nt)),Array.isArray(Ie)){const Be=ge.groups;for(let Ge=0,dt=Be.length;Ge<dt;Ge++){const _t=Be[Ge],je=Ie[_t.materialIndex];je&&je.visible&&N.push(b,ge,je,ue,Vt.z,_t,z)}}else Ie.visible&&N.push(b,ge,Ie,ue,Vt.z,null,z)}}const Ee=b.children;for(let ge=0,Ie=Ee.length;ge<Ie;ge++)Xt(Ee[ge],z,ue,re)}function en(b,z,ue,re){const{opaque:ne,transmissive:Ee,transparent:ge}=b;C.setupLightsView(ue),rt===!0&&Je.setGlobalState(X.clippingPlanes,ue),re&&E.viewport(L.copy(re)),ne.length>0&&fn(ne,z,ue),Ee.length>0&&fn(Ee,z,ue),ge.length>0&&fn(ge,z,ue),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function wi(b,z,ue,re){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[re.id]===void 0){const je=Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[re.id]=new nr(1,1,{generateMipmaps:!0,type:je?Mr:Si,minFilter:Gr,samples:Math.max(4,F.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:It.workingColorSpace})}const Ee=C.state.transmissionRenderTarget[re.id],ge=re.viewport||L;Ee.setSize(ge.z*X.transmissionResolutionScale,ge.w*X.transmissionResolutionScale);const Ie=X.getRenderTarget(),Be=X.getActiveCubeFace(),Ge=X.getActiveMipmapLevel();X.setRenderTarget(Ee),X.getClearColor(ye),Le=X.getClearAlpha(),Le<1&&X.setClearColor(16777215,.5),X.clear(),ut&&gt.render(ue);const dt=X.toneMapping;X.toneMapping=xr;const _t=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),C.setupLightsView(re),rt===!0&&Je.setGlobalState(X.clippingPlanes,re),fn(b,ue,re),pe.updateMultisampleRenderTarget(Ee),pe.updateRenderTargetMipmap(Ee),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let Nt=0,Jt=z.length;Nt<Jt;Nt++){const Zt=z[Nt],{object:Wt,geometry:En,material:qe,group:mn}=Zt;if(qe.side===mr&&Wt.layers.test(re.layers)){const Bt=qe.side;qe.side=di,qe.needsUpdate=!0,ri(Wt,ue,re,En,qe,mn),qe.side=Bt,qe.needsUpdate=!0,je=!0}}je===!0&&(pe.updateMultisampleRenderTarget(Ee),pe.updateRenderTargetMipmap(Ee))}X.setRenderTarget(Ie,Be,Ge),X.setClearColor(ye,Le),_t!==void 0&&(re.viewport=_t),X.toneMapping=dt}function fn(b,z,ue){const re=z.isScene===!0?z.overrideMaterial:null;for(let ne=0,Ee=b.length;ne<Ee;ne++){const ge=b[ne],{object:Ie,geometry:Be,group:Ge}=ge;let dt=ge.material;dt.allowOverride===!0&&re!==null&&(dt=re),Ie.layers.test(ue.layers)&&ri(Ie,z,ue,Be,dt,Ge)}}function ri(b,z,ue,re,ne,Ee){se!==null&&ne.isNodeMaterial&&se.setObject(b,ne),b.onBeforeRender(X,z,ue,re,ne,Ee),b.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),ne.onBeforeRender(X,z,ue,re,b,Ee),ne.transparent===!0&&ne.side===mr&&ne.forceSinglePass===!1?(ne.side=di,ne.needsUpdate=!0,X.renderBufferDirect(ue,z,re,ne,b,Ee),ne.side=Es,ne.needsUpdate=!0,X.renderBufferDirect(ue,z,re,ne,b,Ee),ne.side=mr):X.renderBufferDirect(ue,z,re,ne,b,Ee),b.onAfterRender(X,z,ue,re,ne,Ee)}function Nn(b,z,ue){z.isScene!==!0&&(z=Ot);const re=de.get(b),ne=C.state.lights,Ee=C.state.shadowsArray,ge=ne.state.version,Ie=ke.getParameters(b,ne.state,Ee,z,ue,C.state.lightProbeGridArray),Be=ke.getProgramCacheKey(Ie);let Ge=re.programs;re.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?z.environment:null,re.fog=z.fog;const dt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;re.envMap=Re.get(b.envMap||re.environment,dt),re.envMapRotation=re.environment!==null&&b.envMap===null?z.environmentRotation:b.envMapRotation,Ge===void 0&&(b.addEventListener("dispose",$n),Ge=new Map,re.programs=Ge);let _t=Ge.get(Be);if(_t!==void 0){if(re.currentProgram===_t&&re.lightsStateVersion===ge)return bi(b,Ie),_t}else Ie.uniforms=ke.getUniforms(b),se!==null&&b.isNodeMaterial&&se.build(b,ue,Ie),b.onBeforeCompile(Ie,X),_t=ke.acquireProgram(Ie,Be),Ge.set(Be,_t),re.uniforms=Ie.uniforms;const je=re.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(je.clippingPlanes=Je.uniform),bi(b,Ie),re.needsLights=yn(b),re.lightsStateVersion=ge,re.needsLights&&(je.ambientLightColor.value=ne.state.ambient,je.lightProbe.value=ne.state.probe,je.sunLights.value=ne.state.sun,je.sunLightShadows.value=ne.state.sunShadow,je.directionalLights.value=ne.state.directional,je.directionalLightShadows.value=ne.state.directionalShadow,je.spotLights.value=ne.state.spot,je.spotLightShadows.value=ne.state.spotShadow,je.rectAreaLights.value=ne.state.rectArea,je.ltc_1.value=ne.state.rectAreaLTC1,je.ltc_2.value=ne.state.rectAreaLTC2,je.pointLights.value=ne.state.point,je.pointLightShadows.value=ne.state.pointShadow,je.hemisphereLights.value=ne.state.hemi,je.sunShadowMatrix.value=ne.state.sunShadowMatrix,je.sunShadowCascade.value=ne.state.sunShadowCascade,je.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,je.spotLightMatrix.value=ne.state.spotLightMatrix,je.spotLightMap.value=ne.state.spotLightMap,je.pointShadowMatrix.value=ne.state.pointShadowMatrix),re.lightProbeGrid=C.state.lightProbeGridArray.length>0,re.currentProgram=_t,re.uniformsList=null,_t}function Zn(b){if(b.uniformsList===null){const z=b.currentProgram.getUniforms();b.uniformsList=Gc.seqWithValue(z.seq,b.uniforms)}return b.uniformsList}function bi(b,z){const ue=de.get(b);ue.outputColorSpace=z.outputColorSpace,ue.batching=z.batching,ue.batchingColor=z.batchingColor,ue.instancing=z.instancing,ue.instancingColor=z.instancingColor,ue.instancingMorph=z.instancingMorph,ue.skinning=z.skinning,ue.morphTargets=z.morphTargets,ue.morphNormals=z.morphNormals,ue.morphColors=z.morphColors,ue.morphTargetsCount=z.morphTargetsCount,ue.numClippingPlanes=z.numClippingPlanes,ue.numIntersection=z.numClipIntersection,ue.vertexAlphas=z.vertexAlphas,ue.vertexTangents=z.vertexTangents,ue.toneMapping=z.toneMapping}function hi(b,z){if(b.length===0)return null;if(b.length===1)return b[0].texture!==null?b[0]:null;P.setFromMatrixPosition(z.matrixWorld);for(let ue=0,re=b.length;ue<re;ue++){const ne=b[ue];if(ne.texture!==null&&ne.boundingBox.containsPoint(P))return ne}return null}function st(b,z,ue,re,ne){z.isScene!==!0&&(z=Ot),pe.resetTextureUnits();const Ee=z.fog,ge=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?z.environment:null,Ie=q===null?X.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:It.workingColorSpace,Be=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,Ge=Re.get(re.envMap||ge,Be),dt=re.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,_t=!!ue.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),je=!!ue.morphAttributes.position,Nt=!!ue.morphAttributes.normal,Jt=!!ue.morphAttributes.color;let Zt=xr;re.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Zt=X.toneMapping);const Wt=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,En=Wt!==void 0?Wt.length:0,qe=de.get(re),mn=C.state.lights;if(rt===!0&&(Ve===!0||b!==O)){const jt=b===O&&re.id===$;Je.setState(re,b,jt)}let Bt=!1;re.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==mn.state.version||qe.outputColorSpace!==Ie||ne.isBatchedMesh&&qe.batching===!1||!ne.isBatchedMesh&&qe.batching===!0||ne.isBatchedMesh&&qe.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&qe.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&qe.instancing===!1||!ne.isInstancedMesh&&qe.instancing===!0||ne.isSkinnedMesh&&qe.skinning===!1||!ne.isSkinnedMesh&&qe.skinning===!0||ne.isInstancedMesh&&qe.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&qe.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&qe.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&qe.instancingMorph===!1&&ne.morphTexture!==null||qe.envMap!==Ge||re.fog===!0&&qe.fog!==Ee||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Je.numPlanes||qe.numIntersection!==Je.numIntersection)||qe.vertexAlphas!==dt||qe.vertexTangents!==_t||qe.morphTargets!==je||qe.morphNormals!==Nt||qe.morphColors!==Jt||qe.toneMapping!==Zt||qe.morphTargetsCount!==En||!!qe.lightProbeGrid!=C.state.lightProbeGridArray.length>0)&&(Bt=!0):(Bt=!0,qe.__version=re.version);let zn=qe.currentProgram;Bt===!0&&(zn=Nn(re,z,ne),se&&re.isNodeMaterial&&se.onUpdateProgram(re,zn,qe));let Tt=!1,Vi=!1,Ar=!1;const Ht=zn.getUniforms(),on=qe.uniforms;if(E.useProgram(zn.program)&&(Tt=!0,Vi=!0,Ar=!0),re.id!==$&&($=re.id,Vi=!0),qe.needsLights){const jt=hi(C.state.lightProbeGridArray,ne);qe.lightProbeGrid!==jt&&(qe.lightProbeGrid=jt,Vi=!0)}if(Tt||O!==b){E.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ht.setValue(j,"projectionMatrix",b.projectionMatrix),Ht.setValue(j,"viewMatrix",b.matrixWorldInverse);const Ai=Ht.map.cameraPosition;Ai!==void 0&&Ai.setValue(j,St.setFromMatrixPosition(b.matrixWorld)),F.logarithmicDepthBuffer&&Ht.setValue(j,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&Ht.setValue(j,"isOrthographic",b.isOrthographicCamera===!0),O!==b&&(O=b,Vi=!0,Ar=!0)}if(qe.needsLights&&(mn.state.sunShadowMap.length>0&&Ht.setValue(j,"sunShadowMap",mn.state.sunShadowMap,pe),mn.state.directionalShadowMap.length>0&&Ht.setValue(j,"directionalShadowMap",mn.state.directionalShadowMap,pe),mn.state.spotShadowMap.length>0&&Ht.setValue(j,"spotShadowMap",mn.state.spotShadowMap,pe),mn.state.pointShadowMap.length>0&&Ht.setValue(j,"pointShadowMap",mn.state.pointShadowMap,pe)),ne.isSkinnedMesh){Ht.setOptional(j,ne,"bindMatrix"),Ht.setOptional(j,ne,"bindMatrixInverse");const jt=ne.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),Ht.setValue(j,"boneTexture",jt.boneTexture,pe))}ne.isBatchedMesh&&(Ht.setOptional(j,ne,"batchingTexture"),Ht.setValue(j,"batchingTexture",ne._matricesTexture,pe),Ht.setOptional(j,ne,"batchingIdTexture"),Ht.setValue(j,"batchingIdTexture",ne._indirectTexture,pe),Ht.setOptional(j,ne,"batchingColorTexture"),ne._colorsTexture!==null&&Ht.setValue(j,"batchingColorTexture",ne._colorsTexture,pe));const Hi=ue.morphAttributes;if((Hi.position!==void 0||Hi.normal!==void 0||Hi.color!==void 0)&&G.update(ne,ue,zn),(Vi||qe.receiveShadow!==ne.receiveShadow)&&(qe.receiveShadow=ne.receiveShadow,Ht.setValue(j,"receiveShadow",ne.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&z.environment!==null&&(on.envMapIntensity.value=z.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=v1()),Vi){if(Ht.setValue(j,"toneMappingExposure",X.toneMappingExposure),qe.needsLights&&an(on,Ar),Ee&&re.fog===!0&&Qe.refreshFogUniforms(on,Ee),Qe.refreshMaterialUniforms(on,re,ce,ie,C.state.transmissionRenderTarget[b.id]),qe.needsLights&&qe.lightProbeGrid){const jt=qe.lightProbeGrid;on.probesSH.value=jt.texture,on.probesMin.value.copy(jt.boundingBox.min),on.probesMax.value.copy(jt.boundingBox.max),on.probesResolution.value.copy(jt.resolution)}Gc.upload(j,Zn(qe),on,pe)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Gc.upload(j,Zn(qe),on,pe),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&Ht.setValue(j,"center",ne.center),Ht.setValue(j,"modelViewMatrix",ne.modelViewMatrix),Ht.setValue(j,"normalMatrix",ne.normalMatrix),Ht.setValue(j,"modelMatrix",ne.matrixWorld),re.uniformsGroups!==void 0){const jt=re.uniformsGroups;for(let Ai=0,Gi=jt.length;Ai<Gi;Ai++){const Wi=jt[Ai];xe.update(Wi,zn),xe.bind(Wi,zn)}}return zn}function an(b,z){b.ambientLightColor.needsUpdate=z,b.lightProbe.needsUpdate=z,b.sunLights.needsUpdate=z,b.sunLightShadows.needsUpdate=z,b.directionalLights.needsUpdate=z,b.directionalLightShadows.needsUpdate=z,b.pointLights.needsUpdate=z,b.pointLightShadows.needsUpdate=z,b.spotLights.needsUpdate=z,b.spotLightShadows.needsUpdate=z,b.rectAreaLights.needsUpdate=z,b.hemisphereLights.needsUpdate=z}function yn(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(b,z,ue){const re=de.get(b);re.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),de.get(b.texture).__webglTexture=z,de.get(b.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:ue,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,z){const ue=de.get(b);ue.__webglFramebuffer=z,ue.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(b,z=0,ue=0){q=b,W=z,K=ue;let re=null,ne=!1,Ee=!1;if(b){const Ie=de.get(b);if(Ie.__useDefaultFramebuffer!==void 0){E.bindFramebuffer(j.FRAMEBUFFER,Ie.__webglFramebuffer),L.copy(b.viewport),Z.copy(b.scissor),ae=b.scissorTest,E.viewport(L),E.scissor(Z),E.setScissorTest(ae),$=-1;return}else if(Ie.__webglFramebuffer===void 0)pe.setupRenderTarget(b);else if(Ie.__hasExternalTextures)pe.rebindTextures(b,de.get(b.texture).__webglTexture,de.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const dt=b.depthTexture;if(Ie.__boundDepthTexture!==dt){if(dt!==null&&de.has(dt)&&(b.width!==dt.image.width||b.height!==dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(b)}}const Be=b.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Ee=!0);const Ge=de.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ge[z])?re=Ge[z][ue]:re=Ge[z],ne=!0):b.samples>0&&pe.useMultisampledRTT(b)===!1?re=de.get(b).__webglMultisampledFramebuffer:Array.isArray(Ge)?re=Ge[ue]:re=Ge,L.copy(b.viewport),Z.copy(b.scissor),ae=b.scissorTest}else L.copy(be).multiplyScalar(ce).floor(),Z.copy(ot).multiplyScalar(ce).floor(),ae=Xe;if(ue!==0&&(re=le),E.bindFramebuffer(j.FRAMEBUFFER,re)&&E.drawBuffers(b,re),E.viewport(L),E.scissor(Z),E.setScissorTest(ae),ne){const Ie=de.get(b.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ie.__webglTexture,ue)}else if(Ee){const Ie=z;for(let Be=0;Be<b.textures.length;Be++){const Ge=de.get(b.textures[Be]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+Be,Ge.__webglTexture,ue,Ie)}}else if(b!==null&&ue!==0){const Ie=de.get(b.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Ie.__webglTexture,ue)}$=-1};function Bn(b){const z=de.get(b);return(z.__readFormat!==b.format||z.__readType!==b.type)&&(z.__readFormat=b.format,z.__readType=b.type,z.__formatReadable=F.textureFormatReadable(b.format),z.__typeReadable=F.textureTypeReadable(b.type)),z}this.readRenderTargetPixels=function(b,z,ue,re,ne,Ee,ge,Ie=0){if(!(b&&b.isWebGLRenderTarget)){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=de.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ge!==void 0&&(Be=Be[ge]),Be){E.bindFramebuffer(j.FRAMEBUFFER,Be);try{const Ge=b.textures[Ie],dt=Ge.format,_t=Ge.type;b.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Ie);const je=Bn(Ge);if(je.__formatReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=b.width-re&&ue>=0&&ue<=b.height-ne&&j.readPixels(z,ue,re,ne,Pe.convert(dt),Pe.convert(_t),Ee)}finally{const Ge=q!==null?de.get(q).__webglFramebuffer:null;E.bindFramebuffer(j.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(b,z,ue,re,ne,Ee,ge,Ie=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=de.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ge!==void 0&&(Be=Be[ge]),Be)if(z>=0&&z<=b.width-re&&ue>=0&&ue<=b.height-ne){E.bindFramebuffer(j.FRAMEBUFFER,Be);const Ge=b.textures[Ie],dt=Ge.format,_t=Ge.type;b.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Ie);const je=Bn(Ge);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Nt=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Nt),j.bufferData(j.PIXEL_PACK_BUFFER,Ee.byteLength,j.STREAM_READ),j.readPixels(z,ue,re,ne,Pe.convert(dt),Pe.convert(_t),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null);const Jt=q!==null?de.get(q).__webglFramebuffer:null;E.bindFramebuffer(j.FRAMEBUFFER,Jt);const Zt=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await Oy(j,Zt,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Nt),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Ee),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(Nt),j.deleteSync(Zt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,z=null,ue=0){const re=Math.pow(2,-ue),ne=Math.floor(b.image.width*re),Ee=Math.floor(b.image.height*re),ge=z!==null?z.x:0,Ie=z!==null?z.y:0;pe.setTexture2D(b,0),j.copyTexSubImage2D(j.TEXTURE_2D,ue,0,0,ge,Ie,ne,Ee),E.unbindTexture()},this.copyTextureToTexture=function(b,z,ue=null,re=null,ne=0,Ee=0){let ge,Ie,Be,Ge,dt,_t,je,Nt,Jt;const Zt=b.isCompressedTexture?b.mipmaps[Ee]:b.image;if(ue!==null)ge=ue.max.x-ue.min.x,Ie=ue.max.y-ue.min.y,Be=ue.isBox3?ue.max.z-ue.min.z:1,Ge=ue.min.x,dt=ue.min.y,_t=ue.isBox3?ue.min.z:0;else{const on=Math.pow(2,-ne);ge=Math.floor(Zt.width*on),Ie=Math.floor(Zt.height*on),b.isDataArrayTexture?Be=Zt.depth:b.isData3DTexture?Be=Math.floor(Zt.depth*on):Be=1,Ge=0,dt=0,_t=0}re!==null?(je=re.x,Nt=re.y,Jt=re.z):(je=0,Nt=0,Jt=0);const Wt=Pe.convert(z.format),En=Pe.convert(z.type);let qe;z.isData3DTexture?(pe.setTexture3D(z,0),qe=j.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(pe.setTexture2DArray(z,0),qe=j.TEXTURE_2D_ARRAY):(pe.setTexture2D(z,0),qe=j.TEXTURE_2D),E.activeTexture(j.TEXTURE0),E.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,z.flipY),E.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),E.pixelStorei(j.UNPACK_ALIGNMENT,z.unpackAlignment);const mn=E.getParameter(j.UNPACK_ROW_LENGTH),Bt=E.getParameter(j.UNPACK_IMAGE_HEIGHT),zn=E.getParameter(j.UNPACK_SKIP_PIXELS),Tt=E.getParameter(j.UNPACK_SKIP_ROWS),Vi=E.getParameter(j.UNPACK_SKIP_IMAGES);E.pixelStorei(j.UNPACK_ROW_LENGTH,Zt.width),E.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Zt.height),E.pixelStorei(j.UNPACK_SKIP_PIXELS,Ge),E.pixelStorei(j.UNPACK_SKIP_ROWS,dt),E.pixelStorei(j.UNPACK_SKIP_IMAGES,_t);const Ar=b.isDataArrayTexture||b.isData3DTexture,Ht=z.isDataArrayTexture||z.isData3DTexture;if(b.isDepthTexture){const on=de.get(b),Hi=de.get(z),jt=de.get(on.__renderTarget),Ai=de.get(Hi.__renderTarget);E.bindFramebuffer(j.READ_FRAMEBUFFER,jt.__webglFramebuffer),E.bindFramebuffer(j.DRAW_FRAMEBUFFER,Ai.__webglFramebuffer);for(let Gi=0;Gi<Be;Gi++)Ar&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,de.get(b).__webglTexture,ne,_t+Gi),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,de.get(z).__webglTexture,Ee,Jt+Gi)),j.blitFramebuffer(Ge,dt,ge,Ie,je,Nt,ge,Ie,j.DEPTH_BUFFER_BIT,j.NEAREST);E.bindFramebuffer(j.READ_FRAMEBUFFER,null),E.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(ne!==0||b.isRenderTargetTexture||de.has(b)){const on=de.get(b),Hi=de.get(z);E.bindFramebuffer(j.READ_FRAMEBUFFER,Q),E.bindFramebuffer(j.DRAW_FRAMEBUFFER,V);for(let jt=0;jt<Be;jt++)Ar?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,on.__webglTexture,ne,_t+jt):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,on.__webglTexture,ne),Ht?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Hi.__webglTexture,Ee,Jt+jt):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Hi.__webglTexture,Ee),ne!==0?j.blitFramebuffer(Ge,dt,ge,Ie,je,Nt,ge,Ie,j.COLOR_BUFFER_BIT,j.NEAREST):Ht?j.copyTexSubImage3D(qe,Ee,je,Nt,Jt+jt,Ge,dt,ge,Ie):j.copyTexSubImage2D(qe,Ee,je,Nt,Ge,dt,ge,Ie);E.bindFramebuffer(j.READ_FRAMEBUFFER,null),E.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else Ht?b.isDataTexture||b.isData3DTexture?j.texSubImage3D(qe,Ee,je,Nt,Jt,ge,Ie,Be,Wt,En,Zt.data):z.isCompressedArrayTexture?j.compressedTexSubImage3D(qe,Ee,je,Nt,Jt,ge,Ie,Be,Wt,Zt.data):j.texSubImage3D(qe,Ee,je,Nt,Jt,ge,Ie,Be,Wt,En,Zt):b.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,Ee,je,Nt,ge,Ie,Wt,En,Zt.data):b.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,Ee,je,Nt,Zt.width,Zt.height,Wt,Zt.data):j.texSubImage2D(j.TEXTURE_2D,Ee,je,Nt,ge,Ie,Wt,En,Zt);E.pixelStorei(j.UNPACK_ROW_LENGTH,mn),E.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Bt),E.pixelStorei(j.UNPACK_SKIP_PIXELS,zn),E.pixelStorei(j.UNPACK_SKIP_ROWS,Tt),E.pixelStorei(j.UNPACK_SKIP_IMAGES,Vi),Ee===0&&z.generateMipmaps&&j.generateMipmap(qe),E.unbindTexture()},this.initRenderTarget=function(b){de.get(b).__webglFramebuffer===void 0&&pe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?pe.setTextureCube(b,0):b.isData3DTexture?pe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?pe.setTexture2DArray(b,0):pe.setTexture2D(b,0),E.unbindTexture()},this.resetState=function(){W=0,K=0,q=null,E.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _r}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}}function Y0(s,e){if(e===Ty)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===vh||e===N_){let t=s.getIndex();if(t===null){const o=[],c=s.getAttribute("position");if(c!==void 0){for(let u=0;u<c.count;u++)o.push(u);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const i=t.count-2,a=[];if(e===vh)for(let o=1;o<=i;o++)a.push(t.getX(0)),a.push(t.getX(o)),a.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(a.push(t.getX(o)),a.push(t.getX(o+1)),a.push(t.getX(o+2))):(a.push(t.getX(o+2)),a.push(t.getX(o+1)),a.push(t.getX(o)));return a.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(a),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function y1(s){const e=new Map,t=new Map,i=s.clone();return iv(s,i,function(a,o){e.set(o,a),t.set(a,o)}),i.traverse(function(a){if(!a.isSkinnedMesh)return;const o=a,c=e.get(a),u=c.skeleton.bones;o.skeleton=c.skeleton.clone(),o.bindMatrix.copy(c.bindMatrix),o.skeleton.bones=u.map(function(f){return t.get(f)}),o.bind(o.skeleton,o.bindMatrix)}),i}function iv(s,e,t){t(s,e);for(let i=0;i<s.children.length;i++)iv(s.children[i],e.children[i],t)}class S1 extends Ka{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new b1(t)}),this.register(function(t){return new A1(t)}),this.register(function(t){return new F1(t)}),this.register(function(t){return new O1(t)}),this.register(function(t){return new k1(t)}),this.register(function(t){return new C1(t)}),this.register(function(t){return new P1(t)}),this.register(function(t){return new N1(t)}),this.register(function(t){return new L1(t)}),this.register(function(t){return new w1(t)}),this.register(function(t){return new I1(t)}),this.register(function(t){return new R1(t)}),this.register(function(t){return new U1(t)}),this.register(function(t){return new D1(t)}),this.register(function(t){return new E1(t)}),this.register(function(t){return new K0(t,Ct.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new K0(t,Ct.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new B1(t)})}load(e,t,i,a){const o=this;let c;if(this.resourcePath!=="")c=this.resourcePath;else if(this.path!==""){const h=qo.extractUrlBase(e);c=qo.resolveURL(h,this.path)}else c=qo.extractUrlBase(e);this.manager.itemStart(e);const u=function(h){a?a(h):console.error(h),o.manager.itemError(e),o.manager.itemEnd(e)},f=new q_(this.manager);f.setPath(this.path),f.setResponseType("arraybuffer"),f.setRequestHeader(this.requestHeader),f.setWithCredentials(this.withCredentials),f.load(e,function(h){try{o.parse(h,c,function(m){t(m),o.manager.itemEnd(e)},u)}catch(m){u(m)}},i,u)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,a){let o;const c={},u={},f=new TextDecoder;if(typeof e=="string")o=JSON.parse(e);else if(e instanceof ArrayBuffer)if(f.decode(new Uint8Array(e,0,4))===rv){try{c[Ct.KHR_BINARY_GLTF]=new z1(e)}catch(_){a&&a(_);return}o=JSON.parse(c[Ct.KHR_BINARY_GLTF].content)}else o=JSON.parse(f.decode(e));else o=e;if(o.asset===void 0||o.asset.version[0]<2){a&&a(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const h=new Q1(o,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let m=0;m<this.pluginCallbacks.length;m++){const _=this.pluginCallbacks[m](h);_.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),u[_.name]=_,c[_.name]=!0}if(o.extensionsUsed)for(let m=0;m<o.extensionsUsed.length;++m){const _=o.extensionsUsed[m],g=o.extensionsRequired||[];switch(_){case Ct.KHR_MATERIALS_UNLIT:c[_]=new T1;break;case Ct.KHR_DRACO_MESH_COMPRESSION:c[_]=new V1(o,this.dracoLoader);break;case Ct.KHR_TEXTURE_TRANSFORM:c[_]=new H1;break;case Ct.KHR_MESH_QUANTIZATION:c[_]=new G1;break;default:g.indexOf(_)>=0&&u[_]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+_+'".')}}h.setExtensions(c),h.setPlugins(u),h.parse(i,a)}parseAsync(e,t){const i=this;return new Promise(function(a,o){i.parse(e,t,a,o)})}}function M1(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function vn(s,e,t){const i=s.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const Ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class E1{constructor(e){this.parser=e,this.name=Ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,a=t.length;i<a;i++){const o=t[i];o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let a=t.cache.get(i);if(a)return a;const o=t.json,f=((o.extensions&&o.extensions[this.name]||{}).lights||[])[e];let h;const m=new Mt(16777215);f.color!==void 0&&m.setRGB(f.color[0],f.color[1],f.color[2],Ei);const _=f.range!==void 0?f.range:0;switch(f.type){case"directional":h=new Sh(m),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new oM(m),h.distance=_;break;case"spot":h=new sM(m),h.distance=_,f.spot=f.spot||{},f.spot.innerConeAngle=f.spot.innerConeAngle!==void 0?f.spot.innerConeAngle:0,f.spot.outerConeAngle=f.spot.outerConeAngle!==void 0?f.spot.outerConeAngle:Math.PI/4,h.angle=f.spot.outerConeAngle,h.penumbra=1-f.spot.innerConeAngle/f.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+f.type)}return h.position.set(0,0,0),hr(h,f),f.intensity!==void 0&&(h.intensity=f.intensity),h.name=t.createUniqueName(f.name||"light_"+e),a=Promise.resolve(h),t.cache.add(i,a),a}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,o=i.json.nodes[e],u=(o.extensions&&o.extensions[this.name]||{}).light;return u===void 0?null:this._loadLight(u).then(function(f){return i._getNodeRef(t.cache,u,f)})}}class T1{constructor(){this.name=Ct.KHR_MATERIALS_UNLIT}getMaterialType(){return Ms}extendParams(e,t,i){const a=[];e.color=new Mt(1,1,1),e.opacity=1;const o=t.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){const c=o.baseColorFactor;e.color.setRGB(c[0],c[1],c[2],Ei),e.opacity=c[3]}o.baseColorTexture!==void 0&&a.push(i.assignTexture(e,"map",o.baseColorTexture,kn))}return Promise.all(a)}}class w1{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=vn(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class b1{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return vn(this.parser,e,this.name)!==null?br:null}extendMaterialParams(e,t){const i=vn(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(a.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const o=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ut(o,o)}return Promise.all(a)}}class A1{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){return vn(this.parser,e,this.name)!==null?br:null}extendMaterialParams(e,t){const i=vn(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class R1{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return vn(this.parser,e,this.name)!==null?br:null}extendMaterialParams(e,t){const i=vn(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(a)}}class C1{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_SHEEN}getMaterialType(e){return vn(this.parser,e,this.name)!==null?br:null}extendMaterialParams(e,t){const i=vn(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];if(t.sheenColor=new Mt(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const o=i.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Ei)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,kn)),i.sheenRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(a)}}class P1{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return vn(this.parser,e,this.name)!==null?br:null}extendMaterialParams(e,t){const i=vn(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&a.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(a)}}class N1{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_VOLUME}getMaterialType(e){return vn(this.parser,e,this.name)!==null?br:null}extendMaterialParams(e,t){const i=vn(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const o=i.attenuationColor||[1,1,1];return t.attenuationColor=new Mt().setRGB(o[0],o[1],o[2],Ei),Promise.all(a)}}class L1{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_IOR}getMaterialType(e){return vn(this.parser,e,this.name)!==null?br:null}extendMaterialParams(e,t){const i=vn(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class I1{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){return vn(this.parser,e,this.name)!==null?br:null}extendMaterialParams(e,t){const i=vn(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const o=i.specularColorFactor||[1,1,1];return t.specularColor=new Mt().setRGB(o[0],o[1],o[2],Ei),i.specularColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,kn)),Promise.all(a)}}class D1{constructor(e){this.parser=e,this.name=Ct.EXT_MATERIALS_BUMP}getMaterialType(e){return vn(this.parser,e,this.name)!==null?br:null}extendMaterialParams(e,t){const i=vn(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&a.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(a)}}class U1{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return vn(this.parser,e,this.name)!==null?br:null}extendMaterialParams(e,t){const i=vn(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&a.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(a)}}class F1{constructor(e){this.parser=e,this.name=Ct.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,a=i.textures[e];if(!a.extensions||!a.extensions[this.name])return null;const o=a.extensions[this.name],c=t.options.ktx2Loader;if(!c){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,o.source,c)}}class O1{constructor(e){this.parser=e,this.name=Ct.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,i=this.parser,a=i.json,o=a.textures[e];if(!o.extensions||!o.extensions[t])return null;const c=o.extensions[t],u=a.images[c.source];let f=i.textureLoader;if(u.uri){const h=i.options.manager.getHandler(u.uri);h!==null&&(f=h)}return i.loadTextureImage(e,c.source,f)}}class k1{constructor(e){this.parser=e,this.name=Ct.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,i=this.parser,a=i.json,o=a.textures[e];if(!o.extensions||!o.extensions[t])return null;const c=o.extensions[t],u=a.images[c.source];let f=i.textureLoader;if(u.uri){const h=i.options.manager.getHandler(u.uri);h!==null&&(f=h)}return i.loadTextureImage(e,c.source,f)}}class K0{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const a=i.extensions[this.name],o=this.parser.getDependency("buffer",a.buffer),c=this.parser.options.meshoptDecoder;if(!c||!c.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return o.then(function(u){const f=a.byteOffset||0,h=a.byteLength||0,m=a.count,_=a.byteStride,g=new Uint8Array(u,f,h);return c.decodeGltfBufferAsync?c.decodeGltfBufferAsync(m,_,g,a.mode,a.filter).then(function(x){return x.buffer}):c.ready.then(function(){const x=new ArrayBuffer(m*_);return c.decodeGltfBuffer(new Uint8Array(x),m,_,g,a.mode,a.filter),x})})}else return null}}class B1{constructor(e){this.name=Ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const a=t.meshes[i.mesh];for(const h of a.primitives)if(h.mode!==Ui.TRIANGLES&&h.mode!==Ui.TRIANGLE_STRIP&&h.mode!==Ui.TRIANGLE_FAN&&h.mode!==void 0)return null;const c=i.extensions[this.name].attributes,u=[],f={};for(const h in c)u.push(this.parser.getDependency("accessor",c[h]).then(m=>(f[h]=m,f[h])));return u.length<1?null:(u.push(this.parser.createNodeMesh(e)),Promise.all(u).then(h=>{const m=h.pop(),_=m.isGroup?m.children:[m],g=h[0].count,x=[];for(const M of _){const R=new At,y=new ee,S=new ir,I=new ee(1,1,1),B=new RS(M.geometry,M.material,g);for(let N=0;N<g;N++)f.TRANSLATION&&y.fromBufferAttribute(f.TRANSLATION,N),f.ROTATION&&S.fromBufferAttribute(f.ROTATION,N),f.SCALE&&I.fromBufferAttribute(f.SCALE,N),B.setMatrixAt(N,R.compose(y,S,I));let P=null;for(const N in f)if(N==="_COLOR_0"){const C=f[N];B.instanceColor=new Kc(C.array,C.itemSize,C.normalized)}else if(N!=="TRANSLATION"&&N!=="ROTATION"&&N!=="SCALE"){if(P===null){const U=B.geometry;P=new Kn,P.name=U.name;for(const T in U.attributes)P.setAttribute(T,U.attributes[T]);for(const T in U.morphAttributes)P.morphAttributes[T]=U.morphAttributes[T];U.index!==null&&P.setIndex(U.index),P.morphTargetsRelative=U.morphTargetsRelative;for(const T of U.groups)P.addGroup(T.start,T.count,T.materialIndex);U.boundingBox!==null&&(P.boundingBox=U.boundingBox.clone()),U.boundingSphere!==null&&(P.boundingSphere=U.boundingSphere.clone()),P.drawRange.start=U.drawRange.start,P.drawRange.count=U.drawRange.count,P.userData=Object.assign({},U.userData),B.geometry=P}const C=f[N];P.setAttribute(N,new Kc(C.array,C.itemSize,C.normalized))}dn.prototype.copy.call(B,M),this.parser.assignFinalMaterial(B),x.push(B)}return m.isGroup?(m.clear(),m.add(...x),m):x[0]}))}}const rv="glTF",zo=12,$0={JSON:1313821514,BIN:5130562};class z1{constructor(e){this.name=Ct.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,zo),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==rv)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const a=this.header.length-zo,o=new DataView(e,zo);let c=0;for(;c<a;){const u=o.getUint32(c,!0);c+=4;const f=o.getUint32(c,!0);if(c+=4,f===$0.JSON){const h=new Uint8Array(e,zo+c,u);this.content=i.decode(h)}else if(f===$0.BIN){const h=zo+c;this.body=e.slice(h,h+u)}c+=u}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class V1{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,a=this.dracoLoader,o=e.extensions[this.name].bufferView,c=e.extensions[this.name].attributes,u={},f={},h={};for(const m in c){const _=Th[m]||m.toLowerCase();u[_]=c[m]}for(const m in e.attributes){const _=Th[m]||m.toLowerCase();if(c[m]!==void 0){const g=i.accessors[e.attributes[m]],x=Va[g.componentType];h[_]=x.name,f[_]=g.normalized===!0}}return t.getDependency("bufferView",o).then(function(m){return new Promise(function(_,g){a.decodeDracoFile(m,function(x){for(const M in x.attributes){const R=x.attributes[M],y=f[M];y!==void 0&&(R.normalized=y)}_(x)},u,h,Ei,g)})})}}class H1{constructor(){this.name=Ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const i=Math.cos(e.rotation),a=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*a,e.offset.x,-e.repeat.x*a,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class G1{constructor(){this.name=Ct.KHR_MESH_QUANTIZATION}}class sv extends ja{constructor(e,t,i,a){super(e,t,i,a)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,o=e*a*3+a;for(let c=0;c!==a;c++)t[c]=i[o+c];return t}interpolate_(e,t,i,a){const o=this.resultBuffer,c=this.sampleValues,u=this.valueSize,f=u*2,h=u*3,m=a-t,_=(i-t)/m,g=_*_,x=g*_,M=e*h,R=M-h,y=-2*x+3*g,S=x-g,I=1-y,B=S-g+_;for(let P=0;P!==u;P++){const N=c[R+P+u],C=c[R+P+f]*m,U=c[M+P+u],T=c[M+P]*m;o[P]=I*N+B*C+y*U+S*T}return o}}const W1=new ir;class X1 extends sv{interpolate_(e,t,i,a){const o=super.interpolate_(e,t,i,a);return W1.fromArray(o).normalize().toArray(o),o}}const Ui={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Va={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Z0={9728:bn,9729:An,9984:T_,9985:Oc,9986:Ho,9987:Gr},J0={33071:gr,33648:Wc,10497:Ga},Af={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Th={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},vs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},j1={CUBICSPLINE:void 0,LINEAR:Jo,STEP:Zo},Rf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function q1(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new au({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Es})),s.DefaultMaterial}function Gs(s,e,t){for(const i in t.extensions)s[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function hr(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Y1(s,e,t){let i=!1,a=!1,o=!1;for(let h=0,m=e.length;h<m;h++){const _=e[h];if(_.POSITION!==void 0&&(i=!0),_.NORMAL!==void 0&&(a=!0),_.COLOR_0!==void 0&&(o=!0),i&&a&&o)break}if(!i&&!a&&!o)return Promise.resolve(s);const c=[],u=[],f=[];for(let h=0,m=e.length;h<m;h++){const _=e[h];if(i){const g=_.POSITION!==void 0?t.getDependency("accessor",_.POSITION):s.attributes.position;c.push(g)}if(a){const g=_.NORMAL!==void 0?t.getDependency("accessor",_.NORMAL):s.attributes.normal;u.push(g)}if(o){const g=_.COLOR_0!==void 0?t.getDependency("accessor",_.COLOR_0):s.attributes.color;f.push(g)}}return Promise.all([Promise.all(c),Promise.all(u),Promise.all(f)]).then(function(h){const m=h[0],_=h[1],g=h[2];return i&&(s.morphAttributes.position=m),a&&(s.morphAttributes.normal=_),o&&(s.morphAttributes.color=g),s.morphTargetsRelative=!0,s})}function K1(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let i=0,a=t.length;i<a;i++)s.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function $1(s){let e;const t=s.extensions&&s.extensions[Ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Cf(t.attributes):e=s.indices+":"+Cf(s.attributes)+":"+s.mode,s.targets!==void 0)for(let i=0,a=s.targets.length;i<a;i++)e+=":"+Cf(s.targets[i]);return e}function Cf(s){let e="";const t=Object.keys(s).sort();for(let i=0,a=t.length;i<a;i++)e+=t[i]+":"+s[t[i]]+";";return e}function wh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Z1(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const J1=new At;class Q1{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new M1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,a=-1,o=!1,c=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const u=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(u)===!0;const f=u.match(/Version\/(\d+)/);a=i&&f?parseInt(f[1],10):-1,o=u.indexOf("Firefox")>-1,c=o?u.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&a<17||o&&c<98?this.textureLoader=new iM(this.options.manager):this.textureLoader=new uM(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new q_(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,a=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(c){return c._markDefs&&c._markDefs()}),Promise.all(this._invokeAll(function(c){return c.beforeRoot&&c.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(c){const u={scene:c[0][a.scene||0],scenes:c[0],animations:c[1],cameras:c[2],asset:a.asset,parser:i,userData:{}};return Gs(o,u,a),hr(u,a),Promise.all(i._invokeAll(function(f){return f.afterRoot&&f.afterRoot(u)})).then(function(){for(const f of u.scenes)f.updateMatrixWorld();e(u)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let a=0,o=t.length;a<o;a++){const c=t[a].joints;for(let u=0,f=c.length;u<f;u++)e[c[u]].isBone=!0}for(let a=0,o=e.length;a<o;a++){const c=e[a];c.mesh!==void 0&&(this._addNodeRef(this.meshCache,c.mesh),c.skin!==void 0&&(i[c.mesh].isSkinnedMesh=!0)),c.camera!==void 0&&this._addNodeRef(this.cameraCache,c.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const a=i.clone(),o=(c,u)=>{const f=this.associations.get(c);f!=null&&this.associations.set(u,f);for(const[h,m]of c.children.entries())o(m,u.children[h])};return o(i,a),a.name+="_instance_"+e.uses[t]++,a}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const a=e(t[i]);if(a)return a}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let a=0;a<t.length;a++){const o=e(t[a]);o&&i.push(o)}return i}getDependency(e,t){const i=e+":"+t;let a=this.cache.get(i);if(!a){switch(e){case"scene":a=this.loadScene(t);break;case"node":a=this._invokeOne(function(o){return o.loadNode&&o.loadNode(t)});break;case"mesh":a=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(t)});break;case"accessor":a=this.loadAccessor(t);break;case"bufferView":a=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(t)});break;case"buffer":a=this.loadBuffer(t);break;case"material":a=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(t)});break;case"texture":a=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(t)});break;case"skin":a=this.loadSkin(t);break;case"animation":a=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(t)});break;case"camera":a=this.loadCamera(t);break;default:if(a=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(e,t)}),!a)throw new Error("Unknown type: "+e);break}this.cache.add(i,a)}return a}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,a=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(a.map(function(o,c){return i.getDependency(e,c)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ct.KHR_BINARY_GLTF].body);const a=this.options;return new Promise(function(o,c){i.load(qo.resolveURL(t.uri,a.path),o,void 0,function(){c(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const a=t.byteLength||0,o=t.byteOffset||0;return i.slice(o,o+a)})}loadAccessor(e){const t=this,i=this.json,a=this.json.accessors[e];if(a.bufferView===void 0&&a.sparse===void 0){const c=Af[a.type],u=Va[a.componentType],f=a.normalized===!0,h=new u(a.count*c);return Promise.resolve(new Yn(h,c,f))}const o=[];return a.bufferView!==void 0?o.push(this.getDependency("bufferView",a.bufferView)):o.push(null),a.sparse!==void 0&&(o.push(this.getDependency("bufferView",a.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",a.sparse.values.bufferView))),Promise.all(o).then(function(c){const u=c[0],f=Af[a.type],h=Va[a.componentType],m=h.BYTES_PER_ELEMENT,_=m*f,g=a.byteOffset||0,x=a.bufferView!==void 0?i.bufferViews[a.bufferView].byteStride:void 0,M=a.normalized===!0;let R,y;if(x&&x!==_){const S=Math.floor(g/x),I="InterleavedBuffer:"+a.bufferView+":"+a.componentType+":"+S+":"+a.count;let B=t.cache.get(I);B||(R=new h(u,S*x,a.count*x/m),B=new xS(R,x/m),t.cache.add(I,B)),y=new jh(B,f,g%x/m,M)}else u===null?R=new h(a.count*f):R=new h(u,g,a.count*f),y=new Yn(R,f,M);if(a.sparse!==void 0){const S=Af.SCALAR,I=Va[a.sparse.indices.componentType],B=a.sparse.indices.byteOffset||0,P=a.sparse.values.byteOffset||0,N=new I(c[1],B,a.sparse.count*S),C=new h(c[2],P,a.sparse.count*f);u!==null&&(y=new Yn(y.array.slice(),y.itemSize,y.normalized)),y.normalized=!1;for(let U=0,T=N.length;U<T;U++){const D=N[U];if(y.setX(D,C[U*f]),f>=2&&y.setY(D,C[U*f+1]),f>=3&&y.setZ(D,C[U*f+2]),f>=4&&y.setW(D,C[U*f+3]),f>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}y.normalized=M}return y})}loadTexture(e){const t=this.json,i=this.options,o=t.textures[e].source,c=t.images[o];let u=this.textureLoader;if(c.uri){const f=i.manager.getHandler(c.uri);f!==null&&(u=f)}return this.loadTextureImage(e,o,u)}loadTextureImage(e,t,i){const a=this,o=this.json,c=o.textures[e],u=o.images[t],f=(u.uri||u.bufferView)+":"+c.sampler;if(this.textureCache[f])return this.textureCache[f];const h=this.loadImageSource(t,i).then(function(m){m.flipY=!1,m.name=c.name||u.name||"",m.name===""&&typeof u.uri=="string"&&u.uri.startsWith("data:image/")===!1&&(m.name=u.uri);const g=(o.samplers||{})[c.sampler]||{};return m.magFilter=Z0[g.magFilter]||An,m.minFilter=Z0[g.minFilter]||Gr,m.wrapS=J0[g.wrapS]||Ga,m.wrapT=J0[g.wrapT]||Ga,m.generateMipmaps=!m.isCompressedTexture&&m.minFilter!==bn&&m.minFilter!==An,a.associations.set(m,{textures:e}),m}).catch(function(){return null});return this.textureCache[f]=h,h}loadImageSource(e,t){const i=this,a=this.json,o=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(_=>_.clone());const c=a.images[e],u=self.URL||self.webkitURL;let f=c.uri||"",h=!1;if(c.bufferView!==void 0)f=i.getDependency("bufferView",c.bufferView).then(function(_){h=!0;const g=new Blob([_],{type:c.mimeType});return f=u.createObjectURL(g),f});else if(c.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const m=Promise.resolve(f).then(function(_){return new Promise(function(g,x){let M=g;t.isImageBitmapLoader===!0&&(M=function(R){const y=new Rn(R);y.needsUpdate=!0,g(y)}),t.load(qo.resolveURL(_,o.path),M,void 0,x)})}).then(function(_){return h===!0&&u.revokeObjectURL(f),hr(_,c),_.userData.mimeType=c.mimeType||Z1(c.uri),_}).catch(function(_){throw console.error("THREE.GLTFLoader: Couldn't load texture",f),_});return this.sourceCache[e]=m,m}assignTexture(e,t,i,a){const o=this;return this.getDependency("texture",i.index).then(function(c){if(!c)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(c=c.clone(),c.channel=i.texCoord),o.extensions[Ct.KHR_TEXTURE_TRANSFORM]){const u=i.extensions!==void 0?i.extensions[Ct.KHR_TEXTURE_TRANSFORM]:void 0;if(u){const f=o.associations.get(c);c=o.extensions[Ct.KHR_TEXTURE_TRANSFORM].extendTexture(c,u),o.associations.set(c,f)}}return a!==void 0&&(c.colorSpace=a),e[t]=c,c})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const a=t.attributes.tangent===void 0,o=t.attributes.color!==void 0,c=t.attributes.normal===void 0;if(e.isPoints){const u="PointsMaterial:"+i.uuid;let f=this.cache.get(u);f||(f=new $h,yr.prototype.copy.call(f,i),f.color.copy(i.color),f.map=i.map,f.sizeAttenuation=!1,this.cache.add(u,f)),i=f}else if(e.isLine){const u="LineBasicMaterial:"+i.uuid;let f=this.cache.get(u);f||(f=new $c,yr.prototype.copy.call(f,i),f.color.copy(i.color),f.map=i.map,this.cache.add(u,f)),i=f}if(a||o||c){let u="ClonedMaterial:"+i.uuid+":";a&&(u+="derivative-tangents:"),o&&(u+="vertex-colors:"),c&&(u+="flat-shading:");let f=this.cache.get(u);f||(f=i.clone(),o&&(f.vertexColors=!0),c&&(f.flatShading=!0),a&&(f.normalScale&&(f.normalScale.y*=-1),f.clearcoatNormalScale&&(f.clearcoatNormalScale.y*=-1)),this.cache.add(u,f),this.associations.set(f,this.associations.get(i))),i=f}e.material=i}getMaterialType(){return au}loadMaterial(e){const t=this,i=this.json,a=this.extensions,o=i.materials[e];let c;const u={},f=o.extensions||{},h=[];if(f[Ct.KHR_MATERIALS_UNLIT]){const _=a[Ct.KHR_MATERIALS_UNLIT];c=_.getMaterialType(),h.push(_.extendParams(u,o,t))}else{const _=o.pbrMetallicRoughness||{};if(u.color=new Mt(1,1,1),u.opacity=1,Array.isArray(_.baseColorFactor)){const g=_.baseColorFactor;u.color.setRGB(g[0],g[1],g[2],Ei),u.opacity=g[3]}_.baseColorTexture!==void 0&&h.push(t.assignTexture(u,"map",_.baseColorTexture,kn)),u.metalness=_.metallicFactor!==void 0?_.metallicFactor:1,u.roughness=_.roughnessFactor!==void 0?_.roughnessFactor:1,_.metallicRoughnessTexture!==void 0&&(h.push(t.assignTexture(u,"metalnessMap",_.metallicRoughnessTexture)),h.push(t.assignTexture(u,"roughnessMap",_.metallicRoughnessTexture))),c=this._invokeOne(function(g){return g.getMaterialType&&g.getMaterialType(e)}),h.push(Promise.all(this._invokeAll(function(g){return g.extendMaterialParams&&g.extendMaterialParams(e,u)})))}o.doubleSided===!0&&(u.side=mr);const m=o.alphaMode||Rf.OPAQUE;if(m===Rf.BLEND?(u.transparent=!0,u.depthWrite=!1):(u.transparent=!1,m===Rf.MASK&&(u.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:.5)),o.normalTexture!==void 0&&c!==Ms&&(h.push(t.assignTexture(u,"normalMap",o.normalTexture)),u.normalScale=new Ut(1,1),o.normalTexture.scale!==void 0)){const _=o.normalTexture.scale;u.normalScale.set(_,_)}if(o.occlusionTexture!==void 0&&c!==Ms&&(h.push(t.assignTexture(u,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0&&(u.aoMapIntensity=o.occlusionTexture.strength)),o.emissiveFactor!==void 0&&c!==Ms){const _=o.emissiveFactor;u.emissive=new Mt().setRGB(_[0],_[1],_[2],Ei)}return o.emissiveTexture!==void 0&&c!==Ms&&h.push(t.assignTexture(u,"emissiveMap",o.emissiveTexture,kn)),Promise.all(h).then(function(){const _=new c(u);return o.name&&(_.name=o.name),hr(_,o),t.associations.set(_,{materials:e}),o.extensions&&Gs(a,_,o),_})}createUniqueName(e){const t=Kt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,a=this.primitiveCache;function o(u){return i[Ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(u,t).then(function(f){return Q0(f,u,t)})}const c=[];for(let u=0,f=e.length;u<f;u++){const h=e[u],m=$1(h),_=a[m];if(_)c.push(_.promise);else{let g;h.extensions&&h.extensions[Ct.KHR_DRACO_MESH_COMPRESSION]?g=o(h):g=Q0(new Kn,h,t),h.mode===Ui.TRIANGLE_STRIP?g=g.then(x=>Y0(x,N_)):h.mode===Ui.TRIANGLE_FAN&&(g=g.then(x=>Y0(x,vh))),a[m]={primitive:h,promise:g},c.push(g)}}return Promise.all(c)}loadMesh(e){const t=this,i=this.json,a=this.extensions,o=i.meshes[e],c=o.primitives,u=[];for(let f=0,h=c.length;f<h;f++){const m=c[f].material===void 0?q1(this.cache):this.getDependency("material",c[f].material);u.push(m)}return u.push(t.loadGeometries(c)),Promise.all(u).then(async function(f){const h=f.slice(0,f.length-1),m=f[f.length-1],_=[];for(let x=0,M=m.length;x<M;x++){const R=m[x],y=c[x];let S;const I=h[x];if(y.mode===Ui.TRIANGLES||y.mode===Ui.TRIANGLE_STRIP||y.mode===Ui.TRIANGLE_FAN||y.mode===void 0){const B=o.isSkinnedMesh===!0,P=R.hasAttribute("skinIndex")&&R.hasAttribute("skinWeight");B&&P===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),S=B&&P?new wS(R,I):new fi(R,I),S.isSkinnedMesh===!0&&S.normalizeSkinWeights()}else if(y.mode===Ui.LINES)S=new z_(R,I);else if(y.mode===Ui.LINE_STRIP)S=new su(R,I);else if(y.mode===Ui.LINE_LOOP)S=new PS(R,I);else if(y.mode===Ui.POINTS)S=new V_(R,I);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+y.mode);Object.keys(S.geometry.morphAttributes).length>0&&K1(S,o),S.name=t.createUniqueName(o.name||"mesh_"+e),hr(S,o),y.extensions&&Gs(a,S,y),t.assignFinalMaterial(S),_.push(S)}for(let x=0,M=_.length;x<M;x++)t.associations.set(_[x],{meshes:e,primitives:x});if(_.length===1)return o.extensions&&Gs(a,_[0],o),_[0];const g=new vr;o.extensions&&Gs(a,g,o),t.associations.set(g,{meshes:e});for(let x=0,M=_.length;x<M;x++)g.add(_[x]);return g})}loadCamera(e){let t;const i=this.json.cameras[e],a=i[i.type];if(!a){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new ii(tS.radToDeg(a.yfov),a.aspectRatio||1,a.znear||1,a.zfar||2e6):i.type==="orthographic"&&(t=new lu(-a.xmag,a.xmag,a.ymag,-a.ymag,a.znear,a.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),hr(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let a=0,o=t.joints.length;a<o;a++)i.push(this._loadNodeShallow(t.joints[a]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(a){const o=a.pop(),c=a,u=[],f=[];for(let h=0,m=c.length;h<m;h++){const _=c[h];if(_){u.push(_);const g=new At;o!==null&&g.fromArray(o.array,h*16),f.push(g)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[h])}return new Yh(u,f)})}loadAnimation(e){const t=this.json,i=this,a=t.animations[e],o=a.name?a.name:"animation_"+e,c=[],u=[],f=[],h=[],m=[];for(let _=0,g=a.channels.length;_<g;_++){const x=a.channels[_],M=a.samplers[x.sampler],R=x.target,y=R.node,S=a.parameters!==void 0?a.parameters[M.input]:M.input,I=a.parameters!==void 0?a.parameters[M.output]:M.output;R.node!==void 0&&(c.push(this.getDependency("node",y)),u.push(this.getDependency("accessor",S)),f.push(this.getDependency("accessor",I)),h.push(M),m.push(R))}return Promise.all([Promise.all(c),Promise.all(u),Promise.all(f),Promise.all(h),Promise.all(m)]).then(function(_){const g=_[0],x=_[1],M=_[2],R=_[3],y=_[4],S=[];for(let B=0,P=g.length;B<P;B++){const N=g[B],C=x[B],U=M[B],T=R[B],D=y[B];if(N===void 0)continue;N.updateMatrix&&N.updateMatrix();const X=i._createAnimationTracks(N,C,U,T,D);if(X)for(let J=0;J<X.length;J++)S.push(X[J])}const I=new $S(o,void 0,S);return hr(I,a),I})}createNodeMesh(e){const t=this.json,i=this,a=t.nodes[e];return a.mesh===void 0?null:i.getDependency("mesh",a.mesh).then(function(o){const c=i._getNodeRef(i.meshCache,a.mesh,o);return a.weights!==void 0&&c.traverse(function(u){if(u.isMesh)for(let f=0,h=a.weights.length;f<h;f++)u.morphTargetInfluences[f]=a.weights[f]}),c})}loadNode(e){const t=this.json,i=this,a=t.nodes[e],o=i._loadNodeShallow(e),c=[],u=a.children||[];for(let h=0,m=u.length;h<m;h++)c.push(i.getDependency("node",u[h]));const f=a.skin===void 0?Promise.resolve(null):i.getDependency("skin",a.skin);return Promise.all([o,Promise.all(c),f]).then(function(h){const m=h[0],_=h[1],g=h[2];g!==null&&m.traverse(function(x){x.isSkinnedMesh&&x.bind(g,J1)});for(let x=0,M=_.length;x<M;x++)m.add(_[x]);if(m.userData.pivot!==void 0&&_.length>0){const x=m.userData.pivot,M=_[0];m.pivot=new ee().fromArray(x),m.position.x-=x[0],m.position.y-=x[1],m.position.z-=x[2],M.position.set(0,0,0),delete m.userData.pivot}return m})}_loadNodeShallow(e){const t=this.json,i=this.extensions,a=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const o=t.nodes[e],c=o.name?a.createUniqueName(o.name):"",u=[],f=a._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(e)});return f&&u.push(f),o.camera!==void 0&&u.push(a.getDependency("camera",o.camera).then(function(h){return a._getNodeRef(a.cameraCache,o.camera,h)})),a._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(e)}).forEach(function(h){u.push(h)}),this.nodeCache[e]=Promise.all(u).then(function(h){let m;if(o.isBone===!0?m=new B_:h.length>1?m=new vr:h.length===1?m=h[0]:m=new dn,m!==h[0])for(let _=0,g=h.length;_<g;_++)m.add(h[_]);if(o.name&&(m.userData.name=o.name,m.name=c),hr(m,o),o.extensions&&Gs(i,m,o),o.matrix!==void 0){const _=new At;_.fromArray(o.matrix),m.applyMatrix4(_)}else o.translation!==void 0&&m.position.fromArray(o.translation),o.rotation!==void 0&&m.quaternion.fromArray(o.rotation),o.scale!==void 0&&m.scale.fromArray(o.scale);if(!a.associations.has(m))a.associations.set(m,{});else if(o.mesh!==void 0&&a.meshCache.refs[o.mesh]>1){const _=a.associations.get(m);a.associations.set(m,{..._})}return a.associations.get(m).nodes=e,m}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],a=this,o=new vr;i.name&&(o.name=a.createUniqueName(i.name)),hr(o,i),i.extensions&&Gs(t,o,i);const c=i.nodes||[],u=[];for(let f=0,h=c.length;f<h;f++)u.push(a.getDependency("node",c[f]));return Promise.all(u).then(function(f){for(let m=0,_=f.length;m<_;m++){const g=f[m];g.parent!==null?o.add(y1(g)):o.add(g)}const h=m=>{const _=new Map;for(const[g,x]of a.associations)(g instanceof yr||g instanceof Rn)&&_.set(g,x);return m.traverse(g=>{const x=a.associations.get(g);x!=null&&_.set(g,x)}),_};return a.associations=h(o),o})}_createAnimationTracks(e,t,i,a,o){const c=[],u=e.name?e.name:e.uuid,f=[];function h(x){x.morphTargetInfluences&&f.push(x.name?x.name:x.uuid)}vs[o.path]===vs.weights?(h(e),e.isGroup&&e.children.forEach(h)):f.push(u);let m;switch(vs[o.path]){case vs.weights:m=nl;break;case vs.rotation:m=il;break;case vs.translation:case vs.scale:m=Qc;break;default:switch(i.itemSize){case 1:m=nl;break;case 2:case 3:default:m=Qc;break}break}const _=a.interpolation!==void 0?j1[a.interpolation]:Jo,g=this._getArrayFromAccessor(i);for(let x=0,M=f.length;x<M;x++){const R=new m(f[x]+"."+vs[o.path],t.array,g,_);a.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(R),c.push(R)}return c}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=wh(t.constructor),a=new Float32Array(t.length);for(let o=0,c=t.length;o<c;o++)a[o]=t[o]*i;t=a}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const a=this instanceof il?X1:sv;return new a(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function eA(s,e,t){const i=e.attributes,a=new Tr;if(i.POSITION!==void 0){const u=t.json.accessors[i.POSITION],f=u.min,h=u.max;if(f!==void 0&&h!==void 0){if(a.set(new ee(f[0],f[1],f[2]),new ee(h[0],h[1],h[2])),u.normalized){const m=wh(Va[u.componentType]);a.min.multiplyScalar(m),a.max.multiplyScalar(m)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const o=e.targets;if(o!==void 0){const u=new ee,f=new ee;for(let h=0,m=o.length;h<m;h++){const _=o[h];if(_.POSITION!==void 0){const g=t.json.accessors[_.POSITION],x=g.min,M=g.max;if(x!==void 0&&M!==void 0){if(f.setX(Math.max(Math.abs(x[0]),Math.abs(M[0]))),f.setY(Math.max(Math.abs(x[1]),Math.abs(M[1]))),f.setZ(Math.max(Math.abs(x[2]),Math.abs(M[2]))),g.normalized){const R=wh(Va[g.componentType]);f.multiplyScalar(R)}u.max(f)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(u)}s.boundingBox=a;const c=new wr;a.getCenter(c.center),c.radius=a.min.distanceTo(a.max)/2,s.boundingSphere=c}function Q0(s,e,t){const i=e.attributes,a=[];function o(c,u){return t.getDependency("accessor",c).then(function(f){s.setAttribute(u,f)})}for(const c in i){const u=Th[c]||c.toLowerCase();u in s.attributes||a.push(o(i[c],u))}if(e.indices!==void 0&&!s.index){const c=t.getDependency("accessor",e.indices).then(function(u){s.setIndex(u)});a.push(c)}return It.workingColorSpace!==Ei&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${It.workingColorSpace}" not supported.`),hr(s,e),eA(s,e,t),Promise.all(a).then(function(){return e.targets!==void 0?Y1(s,e.targets,t):s})}const tA="/assets/xrp_parts (1).glb",Pf={title:"Hi, I’m Omkaar.",lead:"I help write the code and design the hardware that breathes life into machines, and this is where it started."},e_={title:"About this robot",rows:[["Platform","XRP (eXperiential Robotics Platform), a small educational robot."],["Iterated","Iterated on the build by adding distance sensors and servors for robot soccer, for example."],["Programmed","Wrote the code that drives it."],["Sensing","Integrated sensor data from external sources like IR and ultrasonic sensors to test what the platform can do."]]},Nf={light:{gold:15378944,navy:735839,steel:12831184,dark:2239027,white:15987437,red:14042437,edge:924198,edgeOpacity:.3,shadow:.8},dark:{gold:15906565,navy:3110056,steel:9345446,dark:3884886,white:14342093,red:14834266,edge:16777215,edgeOpacity:.24,shadow:0}},t_=["navy","gold","steel","dark","white","red"],n_={structure:"Structure",drive:"Drivetrain",electronics:"Electronics",power:"Power"},Lf={chassis:{id:"chassis",label:"Chassis",cat:"structure",role:"steel",note:"The frame everything else mounts to."},motor_L:{id:"motorL",label:"Left motor",cat:"drive",role:"navy",note:"Gearmotor that drives the left wheel."},motor_R:{id:"motorR",label:"Right motor",cat:"drive",role:"navy",note:"Mirror of the left motor. Driving the two at different speeds steers the robot."},wheel_L:{id:"wheelL",label:"Left wheel",cat:"drive",role:"dark",note:"60 mm spoked wheel on the left motor."},wheel_R:{id:"wheelR",label:"Right wheel",cat:"drive",role:"dark",note:"60 mm spoked wheel on the right motor."},caster_L:{id:"casterL",label:"Left ball caster",cat:"structure",role:"white",note:"Free-rolling ball that holds up the rear of the robot."},caster_R:{id:"casterR",label:"Right ball caster",cat:"structure",role:"white",note:"Free-rolling ball that holds up the rear of the robot."},board:{id:"board",label:"Control board",cat:"electronics",role:"gold",noLabel:!0,note:""},battery:{id:"battery",label:"Battery holder",cat:"power",role:"dark",noLabel:!0,note:""},"@pico":{id:"pico",label:"Raspberry Pi Pico",cat:"electronics",role:"red",anchor:{on:"board"},note:"The RP2040 microcontroller that runs the robot code."}},nA=[{a:"pico",b:"motorL",role:"gold",label:"Motor + encoder"},{a:"pico",b:"motorR",role:"red",label:"Motor + encoder"}],iA=[{id:"full",label:"Full"},{id:"mechanical",label:"Mechanical"},{id:"electronics",label:"Electronics"},{id:"xray",label:"X-ray"}],i_=.13,rA=.7,bh=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),sA=s=>1-Math.pow(1-s,3),aA=s=>s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2,Ws=s=>(s=bh(s),s*s*(3-2*s));function oA(s){return function(){s|=0,s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const lA=`
.xv-labels{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:20}
.xv-lbl{position:absolute;left:0;top:0;opacity:0;visibility:hidden;will-change:transform,opacity}
.xv-tag{position:absolute;top:0;transform:translateY(-50%);display:flex;align-items:center;appearance:none;border:0;background:none;padding:0;cursor:pointer;color:var(--xv-fg);font:600 11px/1.1 ui-monospace,"IBM Plex Mono",monospace;white-space:nowrap;pointer-events:auto}
.xv-lbl[data-side="r"] .xv-tag{left:-4px}
.xv-lbl[data-side="l"] .xv-tag{right:-4px;flex-direction:row-reverse}
.xv-dot{flex:none;width:8px;height:8px;border-radius:50%;background:var(--xv-accent);box-shadow:0 0 0 3px var(--xv-halo)}
.xv-stem{flex:none;width:22px;height:1px;background:var(--xv-accent)}
.xv-txt{padding:5px 8px;border-radius:6px;background:var(--xv-bg);border:1px solid var(--xv-line);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
.xv-lbl[data-sel="true"] .xv-txt{background:var(--xv-on-bg);color:var(--xv-on-fg);border-color:transparent}
.xv-tag:focus-visible{outline:2px solid var(--xv-accent);outline-offset:3px;border-radius:6px}
 
.xv-dock{position:absolute;left:50%;bottom:92px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:10px;width:max-content;max-width:calc(100% - 24px);z-index:25;opacity:0;pointer-events:none}
.xv-card{max-width:min(340px,100%);padding:12px 14px;border-radius:10px;background:var(--xv-bg);border:1px solid var(--xv-line);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);color:var(--xv-fg);font:400 13px/1.45 system-ui,sans-serif}
.xv-card header{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:4px}
.xv-card b{font-weight:650;font-size:14px}
.xv-card small{opacity:.65;font:500 11px/1 ui-monospace,monospace}
.xv-card button{appearance:none;border:0;background:none;color:inherit;cursor:pointer;opacity:.6;font:inherit;padding:2px 4px}
.xv-card button:hover{opacity:1}
.xv-bar{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:2px;padding:5px;border-radius:999px;background:var(--xv-bg);border:1px solid var(--xv-line);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);font:500 12px/1 ui-monospace,"IBM Plex Mono",monospace}
.xv-bar button{appearance:none;border:0;background:transparent;color:var(--xv-fg);padding:8px 12px;border-radius:999px;cursor:pointer;font:inherit;transition:background .15s,color .15s}
.xv-bar button:hover{background:var(--xv-hover)}
.xv-bar button[aria-pressed="true"]{background:var(--xv-on-bg);color:var(--xv-on-fg)}
.xv-bar button:focus-visible{outline:2px solid var(--xv-accent);outline-offset:2px}
.xv-sep{width:1px;height:16px;background:var(--xv-line);margin:0 4px}
.xv-light{--xv-bg:rgba(255,255,255,.8);--xv-fg:#0e1a26;--xv-line:rgba(14,26,38,.16);--xv-hover:rgba(14,26,38,.07);--xv-on-bg:#0b3a5f;--xv-on-fg:#fff;--xv-accent:#0b3a5f;--xv-halo:rgba(11,58,95,.18)}
.xv-dark{--xv-bg:rgba(16,22,30,.76);--xv-fg:#e8e6df;--xv-line:rgba(255,255,255,.16);--xv-hover:rgba(255,255,255,.08);--xv-on-bg:#f2b705;--xv-on-fg:#14110a;--xv-accent:#f2b705;--xv-halo:rgba(242,183,5,.2)}
/* Page text sits above the model's labels. The text layers ignore the pointer so
   clicks still reach a label tucked underneath; links stay clickable. */
.hero-sticky .hero-top,.hero-sticky .hero-intro,.hero-sticky .hero-bottom{z-index:22;pointer-events:none}
.hero-sticky .hero-top a,.hero-sticky .hero-intro a{pointer-events:auto}
.xv-about{max-width:min(380px,100%)}
.xv-about dl{margin:6px 0 10px;display:grid;grid-template-columns:auto 1fr;gap:6px 14px;align-items:baseline}
.xv-about dl>div{display:contents}
.xv-about dt{font:600 10.5px/1.4 ui-monospace,monospace;text-transform:uppercase;letter-spacing:.06em;opacity:.65}
.xv-about dd{margin:0}
.xv-link{display:inline-block;color:inherit;font:600 12px/1 ui-monospace,monospace;text-decoration:underline;text-underline-offset:3px}
@media (max-width:640px){.xv-dock{bottom:84px}.xv-bar button{padding:8px 10px}.xv-stem{width:12px}}
@media (prefers-reduced-motion:reduce){.xv-bar button{transition:none}}
`;function cA({theme:s}){const e=Ke.useRef(null),t=Ke.useRef(null),i=Ke.useRef(null),a=Ke.useRef(null),o=Ke.useRef(null),c=Ke.useRef(null),u=Ke.useRef(null),f=Ke.useRef(null),h=Ke.useRef([]),m=Ke.useRef(s),_=Ke.useRef({}),g=Ke.useRef({}),[x,M]=Ke.useState(!1),[R,y]=Ke.useState(0),[S,I]=Ke.useState([]),[B,P]=Ke.useState("full"),[N,C]=Ke.useState(!0),[U,T]=Ke.useState(!1),[D,X]=Ke.useState(!1),[J,se]=Ke.useState(()=>typeof window>"u"?!0:!window.matchMedia("(prefers-reduced-motion: reduce)").matches),[le,Q]=Ke.useState(!1),[V,W]=Ke.useState(null),[K,q]=Ke.useState(!1),[$]=Ke.useState(()=>typeof window<"u"&&new URLSearchParams(window.location.search).has("identify"));g.current={view:B,showLabels:N,showWires:U,exploded:D,spin:J,identify:le,selected:V};const O=ae=>{P(ae),ae==="electronics"?T(!0):B==="electronics"&&T(!1)};Ke.useEffect(()=>{var ae,ye;m.current=s,(ye=(ae=_.current).applyPalette)==null||ye.call(ae,s)},[s]),Ke.useEffect(()=>{const ae=ye=>{ye.key==="Escape"&&(W(null),q(!1))};return window.addEventListener("keydown",ae),()=>window.removeEventListener("keydown",ae)},[]),Ke.useEffect(()=>{const ae=t.current,ye=e.current;let Le;try{Le=new x1({canvas:ae,antialias:!0,alpha:!0})}catch{M(!0);return}const De=window.matchMedia("(prefers-reduced-motion: reduce)").matches;Le.setPixelRatio(Math.min(window.devicePixelRatio||1,2));const ie=new mS,ce=new ii(36,1,.1,100);ie.add(new cM(16777215,1.2));const Me=new Sh(16777215,2.6);Me.position.set(4,8,6),ie.add(Me);const we=new Sh(16777215,.9);we.position.set(-6,3,-5),ie.add(we);const be=new vr,ot=new vr,Xe=new vr;be.add(ot),ot.add(Xe),ie.add(be);const ze=document.createElement("canvas");ze.width=ze.height=128;const rt=ze.getContext("2d"),Ve=rt.createRadialGradient(64,64,0,64,64,64);Ve.addColorStop(0,"rgba(14,26,38,0.5)"),Ve.addColorStop(1,"rgba(14,26,38,0)"),rt.fillStyle=Ve,rt.fillRect(0,0,128,128);const nt=new NS(ze),St=new fi(new sl(1,1),new Ms({map:nt,transparent:!0,depthWrite:!1,opacity:0}));St.rotation.x=-Math.PI/2,St.position.y=-.92,ie.add(St);let Vt=.9,Ot=Nf.light,ut=[],yt=[],j=[];const sn=new $h({size:7,sizeAttenuation:!1,transparent:!0,depthTest:!1}),Ft=kt=>{Ot=Nf[kt]||Nf.light;for(const ft of ut)ft.mat.color.setHex(Ot[ft.role]),ft.mat.emissive.setHex(Ot.gold),ft.edgeMat.color.setHex(Ot.edge);for(const ft of j)ft.mat.color.setHex(Ot[ft.role]);sn.color.setHex(kt==="dark"?16777215:924198),Vt=Ot.shadow};_.current.applyPalette=Ft,Ft(m.current);const F=()=>{const kt=ae.clientWidth||1,ft=ae.clientHeight||1;Le.setSize(kt,ft,!1),ce.aspect=kt/ft,ce.updateProjectionMatrix()},E=new ResizeObserver(F);E.observe(ae),F();let te=0,de=0,pe=0,Re=0;const Oe=kt=>{te=kt.clientX/window.innerWidth*2-1,de=kt.clientY/window.innerHeight*2-1};window.addEventListener("pointermove",Oe,{passive:!0});let me=!0;const ve=new IntersectionObserver(([kt])=>{me=kt.isIntersecting});ve.observe(ye);let ke=0,Qe=!1;const Ue=[];let Ce=1;const Je=new ee(0,1,0),lt=28;new S1().load(tA,kt=>{if(Qe)return;const ft=oA(9015),Xt=[];kt.scene.traverse(st=>{st.isMesh&&Xt.push(st)});const en=Xt.map(st=>(st.geometry.computeBoundingBox(),st.geometry.boundingBox.clone())),wi=en.reduce((st,an)=>st.union(an),new Tr().makeEmpty()),fn=wi.getCenter(new ee),ri=wi.getSize(new ee);Ce=ri.length()||1;const Nn=[ri.x,ri.y,ri.z],Zn=Nn.indexOf(Math.min(...Nn));Zn===2?(ot.rotation.x=-Math.PI/2,Je.set(0,0,1)):Zn===0&&(ot.rotation.z=Math.PI/2,Je.set(1,0,0)),Xe.position.copy(fn).negate(),Xt.forEach((st,an)=>{st.geometry.computeVertexNormals();const yn=Lf[st.name]||Lf["#"+an]||null,Bn=(yn==null?void 0:yn.role)||t_[an%t_.length],b=new au({flatShading:!0,roughness:.62,metalness:.05}),z=new $c({transparent:!0});Ue.push(b,z),st.material=b;const ue=new IS(st.geometry,45);Ue.push(ue),st.add(new z_(ue,z)),Xe.add(st);const re=en[an].getCenter(new ee),ne=new ee(0,0,0),Ee=new ir,ge=re.clone().sub(fn);ge.lengthSq()<1e-6&&ge.set(ft()-.5,ft()-.3,ft()-.5),ge.add(new ee(ft()-.5,ft()-.3,ft()-.5).multiplyScalar(.35*Ce)),ge.normalize();const Ie=Ce*(.5+ft()*.7),Be=ge.multiplyScalar(Ie),Ge=new ir().setFromEuler(new Yr(ft()*6.28,ft()*6.28,ft()*6.28));ut.push({i:an,mesh:st,mat:b,edgeMat:z,role:Bn,info:yn,center:re,pos:ne,baseQ:Ee,exp:Be,expQ:Ge,delay:an/Xt.length*.5+ft()*.08,phase:ft()*6.28,op:1,hl:0,transparent:!1,side:"r"})});const bi=[];Object.values(Lf).forEach(st=>{if(!st.anchor)return;const an=ut.findIndex(b=>{var z;return((z=b.info)==null?void 0:z.id)===st.anchor.on});if(an<0)return;const yn=["x","y","z"][Zn],Bn=en[an].getCenter(new ee);Bn[yn]=en[an].max[yn],bi.push({i:ut.length+bi.length,tag:!0,info:st,center:Bn,mesh:ut[an].mesh,host:ut[an],side:"r"})}),yt=[...ut,...bi];const hi={};yt.forEach(st=>{var an;(an=st.info)!=null&&an.id&&(hi[st.info.id]=st)}),j=nA.filter(st=>hi[st.a]&&hi[st.b]).map((st,an)=>{const yn=new Kn;yn.setAttribute("position",new Yn(new Float32Array(lt*3),3));const Bn=new $c({transparent:!0,depthTest:!1}),b=new su(yn,Bn);b.renderOrder=5,b.frustumCulled=!1,b.visible=!1;const z=new Kn;z.setAttribute("position",new Yn(new Float32Array(3),3));const ue=new V_(z,sn);return ue.renderOrder=6,ue.frustumCulled=!1,ue.visible=!1,Xe.add(b,ue),Ue.push(yn,z,Bn),{...st,from:hi[st.a],to:hi[st.b],geo:yn,mat:Bn,line:b,pulse:ue,pgeo:z,k:an}}),Ue.push(sn),Ft(m.current),St.scale.set(Ce*2.2,Ce*2.2,1),St.position.y=-Nn[Zn]/2-Ce*.01,I(yt.map(st=>({i:st.i,name:st.mesh.name,info:st.info,tag:!!st.tag}))),y(ut.length),o.current&&(o.current.textContent=`00 / ${ut.length}`),a.current&&(a.current.textContent=`${ut.length} parts, still in pieces`)},void 0,kt=>console.error("Failed to load hero model",kt));const G=new ee,Fe=new ee,_e=new ee,Pe=new ee,He=(kt,ft)=>ft.copy(kt.center).applyQuaternion(kt.mesh.quaternion).add(kt.mesh.position),xe=(kt,ft,Xt,en,wi)=>{const fn=1-en;return wi.set(fn*fn*kt.x+2*fn*en*ft.x+en*en*Xt.x,fn*fn*kt.y+2*fn*en*ft.y+en*en*Xt.y,fn*fn*kt.z+2*fn*en*ft.z+en*en*Xt.z)};let tt=performance.now(),$e=0,mt=De?1:0,Pt=-1,xn="",$n="",sr=0,ar=1,Ti=0,zi=1,Ts=0;const ws=kt=>{var ne;ke=requestAnimationFrame(ws);const ft=Math.min(.05,(kt-tt)/1e3);if(tt=kt,!me||ut.length===0){Le.render(ie,ce);return}$e+=ft;const Xt=g.current,en=Xt.selected!=null&&Xt.selected<ut.length?Xt.selected:null,wi=ye.getBoundingClientRect(),fn=Math.max(1,wi.height-window.innerHeight),ri=De?1:bh(-wi.top/(fn*rA));mt+=(ri-mt)*(1-Math.exp(-ft*7)),Math.abs(ri-mt)<5e-4&&(mt=ri),pe+=(te-pe)*.05,Re+=(de-Re)*.05;const Nn=1-Math.exp(-ft*8);Ti+=((Xt.exploded?1:0)-Ti)*Nn,zi+=((Xt.showLabels?1:0)-zi)*Nn,Ts+=((Xt.showWires?1:0)-Ts)*Nn,ar+=((Xt.spin&&Xt.selected==null&&!De?1:0)-ar)*Nn,sr+=ft*.16*ar;let Zn=0;for(let Ee=0;Ee<ut.length;Ee++){const ge=ut[Ee],Ie=bh((mt-ge.delay)/.42),Be=sA(Ie);ge.mesh.position.lerpVectors(ge.exp,ge.pos,Be),ge.mesh.position.y+=Math.sin($e*.8+ge.phase)*.02*Ce*(1-Be),Ti>.001&&ge.mesh.position.addScaledVector(ge.exp,.3*Ti*Ws(mt)),ge.mesh.quaternion.slerpQuaternions(ge.expQ,ge.baseQ,Be),Ie>=1&&Zn++;const Ge=((ne=ge.info)==null?void 0:ne.cat)||"structure";let dt=1;Xt.view==="xray"?dt=.26:Xt.view==="mechanical"?dt=Ge==="structure"||Ge==="drive"?1:i_:Xt.view==="electronics"&&(dt=Ge==="electronics"||Ge==="power"?1:i_),en!=null&&(dt=ge.i===en?1:Math.min(dt,.3)),ge.op+=(dt-ge.op)*Nn;const _t=ge.op<.995;_t!==ge.transparent&&(ge.transparent=_t,ge.mat.transparent=_t,ge.mat.needsUpdate=!0),ge.mat.opacity=ge.op,ge.mat.depthWrite=ge.op>.7,ge.edgeMat.opacity=Math.min(1,Ot.edgeOpacity*(Xt.view==="xray"?1.8:1))*ge.op,ge.hl+=((en===ge.i?1:0)-ge.hl)*Nn,ge.mat.emissiveIntensity=ge.hl*.4*(.75+.25*Math.sin($e*4))}be.rotation.y=.55+sr+pe*.35+mt*.9,be.rotation.x=Re*.08;const bi=Ts*Ws((mt-.85)/.12);for(const Ee of j){const ge=bi>.01;if(Ee.line.visible=Ee.pulse.visible=ge,!ge)continue;He(Ee.from,G),He(Ee.to,Fe),_e.copy(G).add(Fe).multiplyScalar(.5).addScaledVector(Je,Ce*.1);const Ie=Ee.geo.attributes.position.array;for(let Ge=0;Ge<lt;Ge++)xe(G,_e,Fe,Ge/(lt-1),Pe),Ie[Ge*3]=Pe.x,Ie[Ge*3+1]=Pe.y,Ie[Ge*3+2]=Pe.z;Ee.geo.attributes.position.needsUpdate=!0,Ee.mat.opacity=.95*bi,xe(G,_e,Fe,($e*.35+Ee.k*.31)%1,Pe);const Be=Ee.pgeo.attributes.position.array;Be[0]=Pe.x,Be[1]=Pe.y,Be[2]=Pe.z,Ee.pgeo.attributes.position.needsUpdate=!0}sn.opacity=bi;const hi=ce.aspect,st=hi<1.15?Math.min(2.1,Math.pow(1.15/hi,.65)):1,an=Ce*(2.6-1.1*aA(mt))*st;ce.position.set(0,Ce*(.55+mt*.05),an);const yn=hi<.9?Ce*.4*Ws(mt):0;ce.lookAt(0,-Ce*.03-yn,0),St.material.opacity=(.1+.9*Ws(mt*1.2))*Vt,Le.render(ie,ce);const Bn=Ws((mt-.93)/.07),b=ae.clientWidth,z=ae.clientHeight;for(let Ee=0;Ee<yt.length;Ee++){const ge=yt[Ee],Ie=ge.i,Be=h.current[Ie];if(!Be)continue;const Ge=ge.tag?ge.host.op:ge.op,dt=Xt.identify?1:ge.info&&!ge.info.noLabel?zi:0,_t=Bn*dt*(Ge<.5&&Xt.selected!==Ie?.4:1);if(_t<.03){Be.style.visibility="hidden";continue}if(Pe.copy(ge.center).applyMatrix4(ge.mesh.matrixWorld).project(ce),Pe.z>1){Be.style.visibility="hidden";continue}const je=(Pe.x*.5+.5)*b,Nt=(-Pe.y*.5+.5)*z,Jt=je>b/2?"r":"l";Jt!==ge.side&&(ge.side=Jt,Be.dataset.side=Jt),Be.style.visibility="visible",Be.style.opacity=_t.toFixed(2),Be.style.transform=`translate3d(${je.toFixed(1)}px,${Nt.toFixed(1)}px,0)`}Zn!==Pt&&(Pt=Zn,o.current&&(o.current.textContent=`${String(Zn).padStart(2,"0")} / ${ut.length}`));const ue=mt<.02?`${ut.length} parts, still in pieces`:mt<.98?"Assembling":"Assembled";ue!==xn&&(xn=ue,a.current&&(a.current.textContent=ue));const re=mt<.98?"0":"1";if(re!==$n&&($n=re,c.current&&(c.current.textContent=re==="0"?"Scroll to build it":"Now let's run some experiments"),u.current&&(u.current.textContent=re==="0"?"Every part has a place.":"Keep scrolling.")),i.current){const Ee=Ws((mt-.8)/.15);i.current.style.opacity=Ee.toFixed(3),i.current.style.transform=`translateY(${((1-Ee)*14).toFixed(1)}px)`,i.current.style.pointerEvents="none"}if(f.current){const Ee=Ws((mt-.95)/.05);f.current.style.opacity=Ee.toFixed(3),f.current.style.pointerEvents=Ee>.4?"auto":"none"}};return ke=requestAnimationFrame(ws),()=>{Qe=!0,cancelAnimationFrame(ke),E.disconnect(),ve.disconnect(),window.removeEventListener("pointermove",Oe),ut.forEach(kt=>{var ft;return(ft=kt.mesh.geometry)==null?void 0:ft.dispose()}),Ue.forEach(kt=>kt.dispose()),St.geometry.dispose(),St.material.dispose(),nt.dispose(),Le.dispose(),_.current={}}},[]);const L=V!=null?S[V]:null,Z=ae=>{var ye;return le&&!ae.tag?`#${ae.i} · ${ae.name||"(unnamed)"}`:((ye=ae.info)==null?void 0:ye.label)||`#${ae.i}`};return w.jsxs("section",{className:"hero",ref:e,"aria-label":"Introduction",children:[w.jsx("style",{children:lA}),w.jsxs("div",{className:"hero-sticky",children:[!x&&w.jsx("canvas",{ref:t,className:"hero-canvas","aria-hidden":"true"}),!x&&w.jsx("div",{className:`xv-labels xv-${s==="dark"?"dark":"light"}`,children:S.map(ae=>w.jsx("div",{className:"xv-lbl","data-side":"r","data-sel":V===ae.i,ref:ye=>{h.current[ae.i]=ye},children:w.jsxs("button",{type:"button",className:"xv-tag","aria-pressed":V===ae.i,"aria-label":ae.info?`${ae.info.label}, ${n_[ae.info.cat]}`:Z(ae),onClick:()=>{q(!1),W(ye=>ye===ae.i?null:ae.i)},children:[w.jsx("span",{className:"xv-dot"}),w.jsx("span",{className:"xv-stem"}),w.jsx("span",{className:"xv-txt",children:Z(ae)})]})},ae.i))}),w.jsxs("div",{className:"hero-top",children:[w.jsxs("span",{className:"status",children:[w.jsx("i",{"aria-hidden":"true"}),w.jsx("span",{ref:a,children:"Loading model…"})]}),w.jsx("a",{href:"#work",className:"skip",children:"Skip to the work ↘"})]}),w.jsxs("div",{className:"hero-intro",ref:i,style:x?{opacity:1}:void 0,children:[w.jsxs("div",{className:"intro-left",children:[w.jsx("p",{className:"kicker",children:Pf.kicker}),w.jsx("h1",{children:Pf.title})]}),w.jsx("div",{className:"intro-right",children:w.jsx("p",{className:"lead",children:Pf.lead})})]}),!x&&w.jsxs("div",{className:`xv-dock xv-${s==="dark"?"dark":"light"}`,ref:f,children:[K&&!(L!=null&&L.info)&&w.jsxs("div",{className:"xv-card xv-about",role:"status",children:[w.jsxs("header",{children:[w.jsx("b",{children:e_.title}),w.jsx("button",{type:"button",onClick:()=>q(!1),"aria-label":"Close about",children:"✕"})]}),w.jsx("dl",{children:e_.rows.filter(([,ae])=>ae).map(([ae,ye])=>w.jsxs("div",{children:[w.jsx("dt",{children:ae}),w.jsx("dd",{children:ye})]},ae))}),w.jsx("a",{className:"xv-link",href:"#work",children:"See the experiments ↘"})]}),(L==null?void 0:L.info)&&w.jsxs("div",{className:"xv-card",role:"status",children:[w.jsxs("header",{children:[w.jsx("b",{children:L.info.label}),w.jsxs("span",{children:[w.jsx("small",{children:n_[L.info.cat]}),w.jsx("button",{type:"button",onClick:()=>W(null),"aria-label":"Close part details",children:"✕"})]})]}),L.info.note]}),w.jsxs("div",{className:"xv-bar",role:"toolbar","aria-label":"Model view controls",children:[w.jsx("button",{type:"button","aria-pressed":K,onClick:()=>{q(ae=>!ae),W(null)},children:"About"}),w.jsx("span",{className:"xv-sep","aria-hidden":"true"}),iA.map(ae=>w.jsx("button",{type:"button","aria-pressed":B===ae.id,onClick:()=>O(ae.id),children:ae.label},ae.id)),w.jsx("span",{className:"xv-sep","aria-hidden":"true"}),w.jsx("button",{type:"button","aria-pressed":N,onClick:()=>C(ae=>!ae),children:"Labels"}),w.jsx("button",{type:"button","aria-pressed":U,onClick:()=>T(ae=>!ae),children:"Wiring"}),w.jsx("button",{type:"button","aria-pressed":D,onClick:()=>X(ae=>!ae),children:"Exploded"}),w.jsx("button",{type:"button","aria-pressed":J,onClick:()=>se(ae=>!ae),children:"Spin"}),$&&w.jsx("button",{type:"button","aria-pressed":le,onClick:()=>Q(ae=>!ae),children:"IDs"})]})]}),w.jsxs("div",{className:"hero-bottom",children:[w.jsxs("div",{className:"cue",children:[w.jsx("span",{className:"cue-btn","aria-hidden":"true",children:"↓"}),w.jsxs("div",{children:[w.jsx("b",{ref:c,children:"Scroll to build it"}),w.jsx("small",{ref:u,children:"Every part has a place."})]})]}),w.jsxs("div",{className:"count",children:[w.jsx("b",{ref:o,children:`00 / ${R}`}),w.jsx("small",{children:"parts in place"})]})]})]})]})}const bt=44,pn=26,eu=5,qn=(s,e)=>e*bt+s,uA=[1,-1,0,0,1,1,-1,-1],dA=[0,0,1,-1,1,-1,1,-1];function yi(s,e,t,i,a,o=1){for(let c=t;c<t+a;c++)for(let u=e;u<e+i;u++)u>=0&&u<bt&&c>=0&&c<pn&&(s[qn(u,c)]=o)}function r_(){const s=new Uint8Array(bt*pn);return yi(s,10,0,2,15),yi(s,10,20,2,6),yi(s,20,9,2,17),yi(s,30,0,2,13),yi(s,30,18,2,8),yi(s,14,4,3,3),yi(s,15,18,3,2),yi(s,24,2,3,2),yi(s,25,15,3,3),yi(s,35,20,3,3),yi(s,36,6,3,3),s}function fA(s,e){const t=new Uint8Array(bt*pn);let i=Math.random()*1e9|0;const a=()=>(i=i*1664525+1013904223>>>0,i/4294967296);for(let o=0;o<16;o++){const c=2+(a()*4|0),u=2+(a()*7|0);yi(t,a()*(bt-c)|0,a()*(pn-u)|0,c,u)}for(const o of[s,e]){const c=o%bt,u=o/bt|0;yi(t,c-2,u-2,5,5,0)}return t}function hA(s){const e=new Float32Array(bt*pn),t=1e9;for(let u=0;u<pn;u++)for(let f=0;f<bt;f++){const h=qn(f,u);e[h]=s[h]?0:f===0||u===0||f===bt-1||u===pn-1?1:t}const i=Math.SQRT2,a=(u,f,h,m)=>{for(const[_,g,x]of m){const M=f+_,R=h+g;if(M<0||R<0||M>=bt||R>=pn)continue;const y=e[qn(M,R)]+x;y<e[u]&&(e[u]=y)}},o=[[-1,0,1],[-1,-1,i],[0,-1,1],[1,-1,i]],c=[[1,0,1],[1,1,i],[0,1,1],[-1,1,i]];for(let u=0;u<pn;u++)for(let f=0;f<bt;f++){const h=qn(f,u);s[h]||a(h,f,u,o)}for(let u=pn-1;u>=0;u--)for(let f=bt-1;f>=0;f--){const h=qn(f,u);s[h]||a(h,f,u,c)}return e}class pA{constructor(){this.f=[],this.n=[]}push(e,t){const i=this.f,a=this.n;let o=i.length;for(i.push(e),a.push(t);o>0;){const c=o-1>>1;if(i[c]<=i[o])break;[i[c],i[o]]=[i[o],i[c]],[a[c],a[o]]=[a[o],a[c]],o=c}}pop(){const e=this.f,t=this.n,i=t[0],a=e.pop(),o=t.pop();if(e.length){e[0]=a,t[0]=o;let c=0;const u=e.length;for(;;){const f=2*c+1,h=f+1;let m=c;if(f<u&&e[f]<e[m]&&(m=f),h<u&&e[h]<e[m]&&(m=h),m===c)break;[e[m],e[c]]=[e[c],e[m]],[t[m],t[c]]=[t[c],t[m]],c=m}}return i}}function s_(s,e,t,i,a){const o=bt*pn,c=new Float32Array(o).fill(1/0),u=new Int32Array(o).fill(-1),f=new Uint8Array(o),h=i%bt,m=i/bt|0,_=M=>{const R=Math.abs(M%bt-h),y=Math.abs((M/bt|0)-m);return R+y+(Math.SQRT2-2)*Math.min(R,y)},g=new pA;for(c[t]=0,g.push(_(t),t);g.f.length;){const M=g.pop();if(f[M])continue;if(f[M]=1,M===i)break;const R=M%bt,y=M/bt|0;for(let S=0;S<8;S++){const I=uA[S],B=dA[S],P=R+I,N=y+B;if(P<0||N<0||P>=bt||N>=pn)continue;const C=qn(P,N);if(s[C]||f[C]||I&&B&&(s[qn(R+I,y)]||s[qn(R,y+B)]))continue;const U=I&&B?Math.SQRT2:1,T=Math.max(0,(eu-e[C])/eu),D=c[M]+U*(1+a*T*T);D<c[C]&&(c[C]=D,u[C]=M,g.push(D+_(C),C))}}if(!f[i])return null;const x=[];for(let M=i;M!==-1;M=u[M])x.push(M);return x.reverse()}function a_(s,e){let t=0,i=1/0,a=0;for(let o=0;o<s.length;o++){const c=e[s[o]];if(i=Math.min(i,c),a+=c,o){const u=s[o-1],f=s[o];t+=u%bt!==f%bt&&(u/bt|0)!==(f/bt|0)?Math.SQRT2:1}}return{len:t,minClear:i-.5,meanClear:a/s.length-.5}}const Ua=s=>getComputedStyle(document.documentElement).getPropertyValue(s).trim();function mA({theme:s}){const e=Ke.useRef(null),t=Ke.useRef(r_()),i=Ke.useRef({active:!1,last:null,value:1}),[a,o]=Ke.useState(0),[c,u]=Ke.useState(qn(2,3)),[f,h]=Ke.useState(qn(41,22)),[m,_]=Ke.useState("draw"),[g,x]=Ke.useState(6),[M,R]=Ke.useState(!0),[y,S]=Ke.useState(0),I=Ke.useMemo(()=>{const V=t.current,W=hA(V),K=s_(V,W,c,f,0),q=s_(V,W,c,f,g);return{dist:W,a:K,b:q,sa:K&&a_(K,W),sb:q&&a_(q,W)}},[a,c,f,g]);Ke.useEffect(()=>{const V=e.current,W=new ResizeObserver(()=>{const K=Math.min(window.devicePixelRatio||1,2),q=Math.round(V.clientWidth*K);V.width=q,V.height=Math.round(q*pn/bt),S(q)});return W.observe(V),()=>W.disconnect()},[]),Ke.useEffect(()=>{const V=e.current;if(!V||!y)return;const W=V.getContext("2d"),K=V.width/bt;W.setTransform(K,0,0,K,0,0);const q=Ua("--surface"),$=Ua("--wall"),O=Ua("--accent"),L=Ua("--ink"),Z=Ua("--line"),ae=Ua("--muted");W.fillStyle=q,W.fillRect(0,0,bt,pn);const{dist:ye,a:Le,b:De}=I,ie=t.current;if(M){for(let we=0;we<pn;we++)for(let be=0;be<bt;be++){const ot=qn(be,we);if(ie[ot])continue;const Xe=ye[ot];Xe<eu&&(W.globalAlpha=.22*Math.pow(1-Xe/eu,1.4),W.fillStyle=O,W.fillRect(be,we,1,1))}W.globalAlpha=1}W.strokeStyle=Z,W.lineWidth=.03,W.beginPath();for(let we=0;we<=bt;we++)W.moveTo(we,0),W.lineTo(we,pn);for(let we=0;we<=pn;we++)W.moveTo(0,we),W.lineTo(bt,we);W.globalAlpha=.5,W.stroke(),W.globalAlpha=1,W.fillStyle=$;for(let we=0;we<pn;we++)for(let be=0;be<bt;be++)ie[qn(be,we)]&&W.fillRect(be,we,1.02,1.02);const ce=(we,be,ot,Xe)=>{we&&(W.beginPath(),we.forEach((ze,rt)=>{const Ve=ze%bt+.5,nt=(ze/bt|0)+.5;rt?W.lineTo(Ve,nt):W.moveTo(Ve,nt)}),W.strokeStyle=be,W.lineWidth=ot,W.lineJoin="round",W.lineCap="round",W.setLineDash(Xe||[]),W.stroke(),W.setLineDash([]))};ce(Le,ae,.2,[.5,.45]),ce(De,O,.36),ce(De,L,.08);const Me=(we,be,ot)=>{const Xe=we%bt+.5,ze=(we/bt|0)+.5;W.beginPath(),W.arc(Xe,ze,.62,0,7),W.fillStyle=be,W.fill(),W.lineWidth=.14,W.strokeStyle=ot,W.stroke()};Me(c,L,q),Me(f,O,L)},[I,y,M,s]);const B=V=>{const W=e.current.getBoundingClientRect(),K=Math.floor((V.clientX-W.left)/W.width*bt),q=Math.floor((V.clientY-W.top)/W.height*pn);return K<0||q<0||K>=bt||q>=pn?null:[K,q]},P=([V,W])=>{const K=i.current,q=t.current,$=K.last||[V,W],O=Math.max(Math.abs(V-$[0]),Math.abs(W-$[1]),1);for(let L=0;L<=O;L++){const Z=Math.round($[0]+(V-$[0])*L/O),ae=Math.round($[1]+(W-$[1])*L/O),ye=qn(Z,ae);ye===c||ye===f||(q[ye]=K.value)}K.last=[V,W],o(L=>L+1)},N=V=>{const W=B(V);if(!W)return;const K=qn(W[0],W[1]);if(m==="start"){!t.current[K]&&K!==f&&u(K);return}if(m==="goal"){!t.current[K]&&K!==c&&h(K);return}e.current.setPointerCapture(V.pointerId),i.current={active:!0,last:null,value:m==="erase"?0:1},P(W)},C=V=>{if(!i.current.active)return;const W=B(V);W&&P(W)},U=()=>{i.current.active=!1},{sa:T,sb:D,a:X,b:J}=I,se=!X,le=T&&D?(D.len/T.len-1)*100:0,Q=T&&D?D.minClear-T.minClear:0;return w.jsxs("div",{className:"panel",children:[w.jsxs("div",{className:"lab-grid",children:[w.jsxs("div",{className:"lab-stage",children:[w.jsx("canvas",{ref:e,className:"lab-canvas",style:{aspectRatio:`${bt} / ${pn}`,cursor:m==="draw"||m==="erase"?"crosshair":"pointer"},onPointerDown:N,onPointerMove:C,onPointerUp:U,onPointerCancel:U,role:"img","aria-label":"Grid map with two planned paths from start to goal: a shortest path and a safety-weighted path"}),w.jsxs("div",{className:"legend",children:[w.jsxs("span",{children:[w.jsx("i",{className:"sw dash"})," Shortest (A*)"]}),w.jsxs("span",{children:[w.jsx("i",{className:"sw gold"})," Safety-weighted"]}),w.jsxs("span",{children:[w.jsx("i",{className:"sw tint"})," Near a wall"]})]})]}),w.jsxs("div",{className:"lab-side",children:[w.jsx("fieldset",{className:"seg","aria-label":"Edit mode",children:[["draw","Draw walls"],["erase","Erase"],["start","Move start"],["goal","Move goal"]].map(([V,W])=>w.jsxs("label",{className:m===V?"on":"",children:[w.jsx("input",{type:"radio",name:"path-mode",checked:m===V,onChange:()=>_(V)}),W]},V))}),w.jsxs("label",{className:"slider",children:[w.jsxs("span",{children:["Safety weight ",w.jsx("b",{children:g})]}),w.jsx("input",{type:"range",min:"0",max:"12",step:"1",value:g,onChange:V=>x(+V.target.value)}),w.jsx("small",{children:"How much the second planner pays to stay away from walls."})]}),w.jsx("div",{className:"metrics",children:se?w.jsx("p",{className:"warn",children:"No route exists. Open a gap in the walls."}):w.jsxs(w.Fragment,{children:[w.jsxs("div",{className:"m-row m-head",children:[w.jsx("span",{}),w.jsx("span",{children:"A*"}),w.jsx("span",{children:"Safe"})]}),w.jsxs("div",{className:"m-row",children:[w.jsx("span",{children:"Path length"}),w.jsx("b",{children:T.len.toFixed(1)}),w.jsx("b",{children:D.len.toFixed(1)})]}),w.jsxs("div",{className:"m-row",children:[w.jsx("span",{children:"Closest wall"}),w.jsx("b",{children:T.minClear.toFixed(1)}),w.jsx("b",{children:D.minClear.toFixed(1)})]}),w.jsxs("div",{className:"m-row",children:[w.jsx("span",{children:"Avg. clearance"}),w.jsx("b",{children:T.meanClear.toFixed(1)}),w.jsx("b",{children:D.meanClear.toFixed(1)})]}),w.jsx("p",{className:"m-note",children:Q>.05?w.jsxs(w.Fragment,{children:["Safe path is ",w.jsxs("b",{children:[Math.max(0,le).toFixed(0),"% longer"]})," and keeps ",w.jsxs("b",{children:[Q.toFixed(1)," cells"]})," more distance from the nearest wall."]}):w.jsx(w.Fragment,{children:"With this weight, both planners take the same route."})})]})}),w.jsxs("div",{className:"btns",children:[w.jsxs("label",{className:"check",children:[w.jsx("input",{type:"checkbox",checked:M,onChange:V=>R(V.target.checked)})," Show clearance"]}),w.jsx("button",{onClick:()=>{t.current=r_(),u(qn(2,3)),h(qn(41,22)),o(V=>V+1)},children:"Reset"}),w.jsx("button",{onClick:()=>{t.current=fA(c,f),o(V=>V+1)},children:"Scatter walls"}),w.jsx("button",{onClick:()=>{t.current=new Uint8Array(bt*pn),o(V=>V+1)},children:"Clear"})]})]})]}),w.jsx("p",{className:"lab-foot",children:"A simplified illustration, not the research code. Shortest paths tend to hug obstacles; safety-oriented planners give up a little length for clearance. In the actual study (4,081 trials in PathBench), FOAM planners showed a significant clearance advantage over A* and RRT (Mann-Whitney U, p < 0.001) with no cost to success rate or runtime."})]})}const Lt=40,Hr=24,Mi=Lt*Hr,Wo=1,Ah=.06,Rh=1,gA=.2,o_=.4,_A=30,l_=1.7,If=420,Ys=(s,e)=>e*Lt+s,Xs=s=>getComputedStyle(document.documentElement).getPropertyValue(s).trim();function vA(){const s=new Uint8Array(Mi),e=(t,i,a,o)=>{for(let c=i;c<i+o;c++)for(let u=t;u<t+a;u++)s[Ys(u,c)]=1};return e(0,0,Lt,1),e(0,Hr-1,Lt,1),e(0,0,1,Hr),e(Lt-1,0,1,Hr),e(13,1,2,9),e(13,13,2,10),e(26,1,2,4),e(26,8,2,8),e(26,19,2,4),e(6,5,3,3),e(5,15,4,2),e(19,15,3,3),e(19,5,2,3),e(32,10,3,3),s}const js=vA(),_n=[];for(let s=0;s<Mi;s++)js[s]||_n.push(s);const rn=_n.length,xA=new Int16Array(Mi).fill(-1);_n.forEach((s,e)=>{xA[s]=e});const tu=new Int16Array(Mi*4).fill(-1),Ch=new Uint8Array(Mi);for(const s of _n){const e=s%Lt,t=s/Lt|0;[[1,0],[-1,0],[0,1],[0,-1]].forEach(([i,a],o)=>{const c=Ys(e+i,t+a);js[c]||(tu[s*4+o]=c,Ch[s]++)})}const c_=Ys(3,12),yA=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];function SA(){let s=0,e=0;for(;!s;)s=Math.random();for(;!e;)e=Math.random();return Math.sqrt(-2*Math.log(s))*Math.cos(6.2831853*e)}function MA(s){const e=new Float32Array(Mi*rn),t=new Float32Array(Mi);let i=0;return new Promise(a=>{const o=()=>{const c=Math.min(rn,i+24);for(;i<c;i++){const u=_n[i];t.fill(0);for(let f=0;f<_A;f++){for(let h=0;h<rn;h++){const m=_n[h];let _=0;for(let g=0;g<4;g++){const x=tu[m*4+g];x>=0&&(_+=t[x])}t[m]+=l_*((Wo*_+(m===u?Rh:0))/(Wo*Ch[m]+Ah)-t[m])}for(let h=rn-1;h>=0;h--){const m=_n[h];let _=0;for(let g=0;g<4;g++){const x=tu[m*4+g];x>=0&&(_+=t[x])}t[m]+=l_*((Wo*_+(m===u?Rh:0))/(Wo*Ch[m]+Ah)-t[m])}}for(const f of _n)e[f*rn+i]=Math.log(Math.max(t[f],1e-4))}s(i/rn),i<rn?setTimeout(o,0):a(e)};o()})}let Df=null,av=0;const Ph=new Set;function ov(){return Df||(Df=MA(s=>{av=s,Ph.forEach(e=>e(s))})),Df}function u_(s){return{src:s,u:new Float32Array(Mi),un:new Float32Array(Mi),logb:new Float32Array(rn),b:new Float32Array(rn).fill(1/rn),pos:c_,trail:[c_],visits:new Uint8Array(Mi),steps:0,fieldSteps:0,localized:!1,map:-1,conf:0,err:null,acc:0}}function d_(){for(;;){const s=_n[Math.random()*rn|0],e=s%Lt,t=s/Lt|0;if(Math.hypot(e-3,t-12)>12)return s}}function EA({theme:s}){const e=Ke.useRef(null),t=Ke.useRef(null),i=Ke.useRef(null),a=Ke.useRef({paused:!1,belief:!0,reveal:!1}),[o,c]=Ke.useState(av),[u,f]=Ke.useState(!1),[h,m]=Ke.useState({steps:0,conf:0,err:null,status:"Preparing"}),[_,g]=Ke.useState(!1),[x,M]=Ke.useState(!0),[R,y]=Ke.useState(!1),S=Ke.useRef(s);S.current=s,Ke.useEffect(()=>{let N=!0;const C=U=>N&&c(U);return Ph.add(C),ov().then(U=>{N&&(i.current=U,t.current=u_(d_()),f(!0))}),()=>{N=!1,Ph.delete(C)}},[]),Ke.useEffect(()=>{a.current={paused:_,belief:x,reveal:R}},[_,x,R]),Ke.useEffect(()=>{if(!u)return;const N=e.current,C=N.getContext("2d"),U=i.current;let T=0,D=performance.now(),X=0,J=!0;const se=new ResizeObserver(()=>{const O=Math.min(window.devicePixelRatio||1,2);N.width=Math.round(N.clientWidth*O),N.height=Math.round(N.width*Hr/Lt)});se.observe(N);const le=new IntersectionObserver(([O])=>{J=O.isIntersecting});le.observe(N);const Q=O=>{const{u:L,un:Z,src:ae}=O;for(let ye=0;ye<rn;ye++){const Le=_n[ye];let De=0;for(let ie=0;ie<4;ie++){const ce=tu[Le*4+ie];ce>=0&&(De+=L[ce]-L[Le])}Z[Le]=L[Le]+gA*(Wo*De-Ah*L[Le]+(Le===ae?Rh:0))}O.u=Z,O.un=L,O.fieldSteps++},V=O=>{const L=O.pos,Z=Math.log(Math.max(O.u[L]*Math.exp(.15*SA()),1e-4)),ae=L*rn;let ye=-1/0;for(let Ve=0;Ve<rn;Ve++){const nt=Z-U[ae+Ve];O.logb[Ve]+=-(nt*nt)/(2*o_*o_),O.logb[Ve]>ye&&(ye=O.logb[Ve])}let Le=0;for(let Ve=0;Ve<rn;Ve++)O.logb[Ve]-=ye,O.b[Ve]=Math.exp(O.logb[Ve]),Le+=O.b[Ve];let De=0;for(let Ve=0;Ve<rn;Ve++)O.b[Ve]/=Le,O.b[Ve]>O.b[De]&&(De=Ve);O.map=De;const ie=_n[De]%Lt,ce=_n[De]/Lt|0;let Me=0;for(let Ve=0;Ve<rn;Ve++){const nt=_n[Ve]%Lt,St=_n[Ve]/Lt|0;Math.hypot(nt-ie,St-ce)<=2&&(Me+=O.b[Ve])}if(O.conf=Me,O.steps++,O.err=Math.hypot(ie-O.src%Lt,ce-(O.src/Lt|0)),Me>.9&&O.steps>12){O.localized=!0;return}const we=new Int16Array(Mi).fill(-1),be=new Int16Array(Mi).fill(-1),ot=[L];we[L]=0;for(let Ve=0;Ve<ot.length;Ve++){const nt=ot[Ve],St=nt%Lt,Vt=nt/Lt|0;for(const[Ot,ut]of yA){const yt=Ys(St+Ot,Vt+ut);js[yt]||we[yt]>=0||Ot&&ut&&(js[Ys(St+Ot,Vt)]||js[Ys(St,Vt+ut)])||(we[yt]=we[nt]+1,be[yt]=nt,ot.push(yt))}}let Xe=L,ze=-1/0;for(let Ve=0;Ve<rn;Ve++){const nt=_n[Ve];if(we[nt]<0)continue;const St=nt*rn;let Vt=0;for(let yt=0;yt<rn;yt++)Vt+=O.b[yt]*U[St+yt];let Ot=0;for(let yt=0;yt<rn;yt++){const j=U[St+yt]-Vt;Ot+=O.b[yt]*j*j}const ut=Ot*Math.exp(-we[nt]/14)-.8*O.visits[nt]+Math.random()*.02;ut>ze&&(ze=ut,Xe=nt)}let rt=L;if(Xe!==L)for(rt=Xe;be[rt]!==L&&be[rt]>=0;)rt=be[rt];O.pos=rt,O.visits[rt]=Math.min(250,O.visits[rt]+1),O.trail.push(rt),O.trail.length>60&&O.trail.shift()},W=(O,L,Z)=>[O[0]+(L[0]-O[0])*Z,O[1]+(L[1]-O[1])*Z,O[2]+(L[2]-O[2])*Z],K=O=>(O=O.replace("#",""),[parseInt(O.slice(0,2),16),parseInt(O.slice(2,4),16),parseInt(O.slice(4,6),16)]),q=O=>{const L=N.width/Lt;C.setTransform(L,0,0,L,0,0);const Z=K(Xs("--surface")),ae=K(Xs("--accent")),ye=[214,84,20],Le=Xs("--wall"),De=Xs("--ink"),ie=Xs("--navy"),ce=Xs("--accent"),Me=Xs("--surface");C.fillStyle=Me,C.fillRect(0,0,Lt,Hr);let we=1e-6;for(let Xe=0;Xe<rn;Xe++)we=Math.max(we,O.u[_n[Xe]]);for(let Xe=0;Xe<rn;Xe++){const ze=_n[Xe],rt=Math.pow(Math.min(1,O.u[ze]/we),.5),Ve=rt<.55?W(Z,ae,rt/.55):W(ae,ye,(rt-.55)/.45);C.fillStyle=`rgb(${Ve[0]|0},${Ve[1]|0},${Ve[2]|0})`,C.fillRect(ze%Lt,ze/Lt|0,1.03,1.03)}C.fillStyle=Le;for(let Xe=0;Xe<Mi;Xe++)js[Xe]&&C.fillRect(Xe%Lt,Xe/Lt|0,1.03,1.03);if(a.current.belief&&O.steps>0){let Xe=0;for(let ze=0;ze<rn;ze++)Xe=Math.max(Xe,O.b[ze]);C.fillStyle=ie,C.globalAlpha=.6;for(let ze=0;ze<rn;ze++){const rt=.46*Math.sqrt(O.b[ze]/Xe);rt<.07||(C.beginPath(),C.arc(_n[ze]%Lt+.5,(_n[ze]/Lt|0)+.5,rt,0,7),C.fill())}C.globalAlpha=1}C.beginPath(),O.trail.forEach((Xe,ze)=>{const rt=Xe%Lt+.5,Ve=(Xe/Lt|0)+.5;ze?C.lineTo(rt,Ve):C.moveTo(rt,Ve)}),C.strokeStyle=De,C.lineWidth=.1,C.globalAlpha=.5,C.stroke(),C.globalAlpha=1;const be=O.pos%Lt+.5,ot=(O.pos/Lt|0)+.5;if(C.beginPath(),C.arc(be,ot,.6,0,7),C.fillStyle=De,C.fill(),C.lineWidth=.16,C.strokeStyle=Me,C.stroke(),O.steps>=3&&O.map>=0){const Xe=_n[O.map]%Lt+.5,ze=(_n[O.map]/Lt|0)+.5;C.strokeStyle=O.localized?"#1a9f5a":De,C.lineWidth=.12,C.beginPath(),C.arc(Xe,ze,1.1,0,7),C.moveTo(Xe-1.7,ze),C.lineTo(Xe+1.7,ze),C.moveTo(Xe,ze-1.7),C.lineTo(Xe,ze+1.7),C.stroke()}if(a.current.reveal||O.localized){const Xe=O.src%Lt+.5,ze=(O.src/Lt|0)+.5;C.beginPath(),C.moveTo(Xe,ze-.8),C.lineTo(Xe+.8,ze),C.lineTo(Xe,ze+.8),C.lineTo(Xe-.8,ze),C.closePath(),C.fillStyle=ce,C.fill(),C.lineWidth=.14,C.strokeStyle=De,C.stroke()}},$=O=>{T=requestAnimationFrame($);const L=Math.min(.1,(O-D)/1e3);D=O;const Z=t.current;if(!(!Z||!J)){if(!a.current.paused){const ae=Z.fieldSteps<If?12:1;for(let ye=0;ye<ae;ye++)Q(Z);if(Z.fieldSteps>=If&&!Z.localized)for(Z.acc+=L;Z.acc>.1;)Z.acc-=.1,Z.localized||V(Z)}if(q(Z),X+=L,X>.12){X=0;const ae=Z.localized?"Source localized":Z.fieldSteps<If?"Plume spreading":a.current.paused?"Paused":"Searching";m(ye=>ye.steps===Z.steps&&ye.status===ae&&Math.abs(ye.conf-Z.conf)<.005?ye:{steps:Z.steps,conf:Z.conf,err:Z.err,status:ae})}}};return T=requestAnimationFrame($),()=>{cancelAnimationFrame(T),se.disconnect(),le.disconnect()}},[u,s]);const I=N=>{t.current=u_(N??d_())},B=N=>{if(!u)return;const C=e.current.getBoundingClientRect(),U=Math.floor((N.clientX-C.left)/C.width*Lt),T=Math.floor((N.clientY-C.top)/C.height*Hr),D=Ys(U,T);U>=0&&T>=0&&U<Lt&&T<Hr&&!js[D]&&I(D)},P=Math.round(h.conf*100);return w.jsxs("div",{className:"panel",children:[w.jsxs("div",{className:"lab-grid",children:[w.jsxs("div",{className:"lab-stage",children:[w.jsx("canvas",{ref:e,className:"lab-canvas",style:{aspectRatio:`${Lt} / ${Hr}`,cursor:"pointer",visibility:u?"visible":"hidden"},onClick:B,role:"img","aria-label":"Gas concentration map with a robot searching for a hidden gas source"}),!u&&w.jsxs("div",{className:"loading",children:["Preparing plume model… ",Math.round(o*100),"%"]}),w.jsxs("div",{className:"legend",children:[w.jsxs("span",{children:[w.jsx("i",{className:"sw heat"})," Gas concentration"]}),w.jsxs("span",{children:[w.jsx("i",{className:"sw dots"})," Robot’s belief"]}),w.jsxs("span",{children:[w.jsx("i",{className:"sw robot"})," Sensor robot"]})]})]}),w.jsxs("div",{className:"lab-side",children:[w.jsxs("div",{className:"metrics",children:[w.jsxs("div",{className:"status-line",children:[w.jsx("i",{className:h.status==="Source localized"?"ok":""}),h.status]}),w.jsxs("div",{className:"m-row two",children:[w.jsx("span",{children:"Readings taken"}),w.jsx("b",{children:h.steps})]}),w.jsxs("div",{className:"m-row two",children:[w.jsx("span",{children:"Confidence"}),w.jsxs("b",{children:[P,"%"]})]}),w.jsxs("div",{className:"m-row two",children:[w.jsx("span",{children:"Estimate error"}),w.jsx("b",{children:h.err===null?"–":`${h.err.toFixed(1)} cells`})]}),w.jsx("p",{className:"m-note",children:"Click anywhere on the map to hide the source there."})]}),w.jsxs("div",{className:"btns",children:[w.jsxs("label",{className:"check",children:[w.jsx("input",{type:"checkbox",checked:x,onChange:N=>M(N.target.checked)})," Show belief"]}),w.jsxs("label",{className:"check",children:[w.jsx("input",{type:"checkbox",checked:R,onChange:N=>y(N.target.checked)})," Reveal source"]}),w.jsx("button",{onClick:()=>g(N=>!N),disabled:!u,children:_?"Resume":"Pause"}),w.jsx("button",{onClick:()=>I(),disabled:!u,children:"New hidden source"})]})]})]}),w.jsx("p",{className:"lab-foot",children:"A coarse, simplified version of the idea, not the C++ solver. Gas diffuses and decays across a walled floor plan. The robot takes one noisy reading at a time, updates a Bayesian belief over every possible source location, and steps toward where the remaining hypotheses disagree most."})]})}const ni={name:"Omkaar Sampigeadi",email:"osampigeadi3@gatech.edu",linkedin:"https://www.linkedin.com/in/omkaar-sampigeadi",github:"https://github.com/omkaarcodes",resume:"/media/Omkaar_Resume.pdf"},lv=[{id:"amcraft",title:"AMCraft",dates:"Jun 2025 – now",blurb:"A timed-exam platform for AMC math prep, used by 1,000+ people.",bullets:["Timed mock exams and automated grading that simulate real testing conditions; reached 1,000+ users.","Structured a database of 4,000+ competition problems in Supabase, with Firebase handling authentication and hosting.","Cleaned the dataset with Pandas, then wrote a Python/regex pipeline that normalizes LaTeX into KaTeX-compatible formats so problems render reliably."],stack:["React","Tailwind CSS","Firebase","Supabase","Python","Pandas"],links:{live:"https://amcpreparation-webapp.firebaseapp.com/",github:""},hardPart:"",iteration:"",stayed:""},{id:"paths",demo:"paths",title:"Benchmarking safety-oriented path planners",dates:"Dec 2025 – Apr 2026",blurb:"4,081 simulation trials comparing probabilistic-FOAM planners against A* and RRT.",bullets:["Found a statistically significant obstacle-clearance advantage for FOAM algorithms (Mann-Whitney U, p < 0.001) with no cost to success rate or runtime, using chi-squared tests and two-way ANOVA.","Ran 4,081 trials in a randomized-block design across 2D environments, using PathBench, an open-source pathfinding simulator.","Implemented 4 Probabilistic FOAM variants (PFM, GBPF, RBPF, HPF) and 5 custom urban occupancy-grid maps, and automated trial execution with a Bash/PowerShell pipeline."],stack:["Python","NumPy","Matplotlib","Bash","PowerShell"],links:{paper:"",github:""},hardPart:"",iteration:"",stayed:""},{id:"gas",demo:"gas",title:"Confined-space gas diffusion localization",dates:"Jul 2025 – now",blurb:"A C++ PDE solver, Bayesian source localization, and planned sensor sweeps.",bullets:["Built a C++ finite-difference PDE solver for time-evolving gas concentration fields in confined spaces.","Coupled it with a Bayesian source-localization pipeline and A*-based informative path planning that guides sensor sweeps toward the emission source."],stack:["C++","Finite-difference PDEs","Bayesian inference","A*"],links:{github:""},hardPart:"",iteration:"",stayed:""}],Nh=[{id:"digital-design-onboarding-f26",title:"Digital Design Onboarding F26",status:"Integration & verification",progress:80,summary:"Building a small RV32I-style single-core processor that fetches instructions, executes the required instruction set, accesses SRAM, and halts cleanly on ebreak.",current:"Connecting the CPU implementation through cpu_top.sv and validating the complete processor with the provided memory controller, SRAM wrappers, and testbench.",next:"Run the smoke tests and full RTL tests through Cadence, then debug any integration or timing issues revealed by the processor testbench.",stack:["SystemVerilog","RV32I","SRAM","Cadence"],repo:"https://github.com/Omkaarcodes/Verilog-CPU",actionItems:[{label:"Connect the implemented CPU modules through src/verilog/cpu/cpu_top.sv",done:!1},{label:"Confirm instruction SRAM request and response timing across multiple cycles",done:!1},{label:"Verify lw and sw address generation and data SRAM handshakes",done:!1},{label:"Verify register writeback and confirm x0 remains hardwired to zero",done:!1},{label:"Verify taken and not-taken beq behavior and program-counter updates",done:!1},{label:"Confirm ebreak enters a stable halt state without extra memory operations",done:!1},{label:"Run make smoke to validate the testbench and simulator wiring",done:!1},{label:"Run make regress and resolve failures across all 12 processor tests",done:!1},{label:"Inspect Cadence waveforms in SimVision for any timing or integration issues",done:!1},{label:"Save the final regression summary and document the completed design",done:!1}]}],TA=[{role:"Programmer & Co-Strategy Lead",org:"Questionable Engineering, FIRST Robotics Competition Team 9015",dates:"2023 – 2026",place:"Jersey City, NJ",items:[["Test infrastructure","Saved 15 hours of combined repair time during competitions by directing 40+ on-field validation cycles across two seasons to diagnose sensor, encoder, and localization failures. Integrated autonomous behavior across 5 robot subsystems and worked with mechanical subteams to validate hardware constraints inside 6-week build timelines."],["Software architecture","Architected and maintained a Java codebase supporting 12–15 autonomous routines across the 2024 and 2025 seasons (WPILib, PathPlanner, Choreo) with CI checks gating merges. Reviewed 50+ pull requests and mentored 7 programmers through code review and onboarding."],["Competition strategy","Built quantitative alliance-selection models from 1,000+ match-level observations across 50+ teams and 4 events, collected and modeled in Google Sheets."],["Outreach","Delivered 200 hours of hands-on instruction in programming, drivetrain control, and iterative engineering to 2,000+ students through XRP robot-soccer and LEGO maze challenges at 4 Liberty Science Center events."]]},{role:"Arduino Program Developer",org:"Upendo United Foundation Initiative",dates:"May – Sep 2025",place:"Kenya / Remote",items:[["Curriculum","Planned, developed, and delivered an Arduino curriculum and coordinated prototyping and circuit construction for 150 elementary school participants in Kenya, leading to 24 final project submissions."]]}],wA=[["200","hours of hands-on instruction"],["2,000+","students reached"],["150","students tutored in STEM"]],bA=[["Languages & tools","Python, C++, Java, TypeScript, Bash, Git, Linux, CI/CD"],["Data & simulation","NumPy, Pandas, Matplotlib, Bayesian inference, finite-difference PDE methods, hypothesis testing (ANOVA, Mann-Whitney U-Test)"],["Web Development","React, Tailwind CSS, Firebase, Supabase"]],cv=[{src:"/media/robot-build.jpg",alt:"Students and mentors working on a LEGO maze activity",tag:"Robotics",description:"FRC taught me that a robot is never finished when it first works. In the shop and at competitions, I learned to turn mechanical failures, wiring problems, and missed shots into questions I could test instead of frustrations I could only feel. Every iteration made the machine more reliable, but it also made me more comfortable building in public, failing quickly, and trying again.",caption:"Shooter prototype testing: a laser-cut wood and spare-parts testbed used to evaluate flywheel rollers and wiring before the final FRC design."},{src:"/media/robot-assembly.jpg",alt:"Robot assembly work in progress",tag:"Robotics",caption:"Robot wiring: connecting power and signal paths while integrating a linear actuator into Oscar the Trashcan’s existing motor system."},{src:"/media/robot-repair.jpg",alt:"A student repairing electronics on a competition robot",tag:"Robotics",caption:"Robot wiring: connecting power and signal paths while integrating a linear actuator into Oscar the Trashcan’s existing motor system."},{src:"/media/robot-wiring.jpg",alt:"Close-up of wiring and electronics inside a robot",tag:"Robotics",caption:"LEGO maze outreach at Liberty Science Center, where students explored robotics through a guided, hands-on engineering challenge."},{src:"/media/lego-outreach.jpg",alt:"Students and mentors working on a LEGO maze activity",tag:"Robotics",caption:"Robot assembly: building and testing mechanisms before integrating them into a competition-ready system."},{src:"/media/lsc-xrp-outreach.jpg",alt:"Students and mentors gathered around an XRP robot-soccer activity",tag:"Robotics",caption:"XRP robot-soccer outreach: organizing the programming and assembly activities for an exhibit that welcomed more than 200 parents and children."},{src:"/media/99a96a4816ec72b13b98-gallery-v1.mp4",alt:"FRC robot demonstration",tag:"Robotics",caption:"Our robot for the 2026 FIRST Robotics Competition, REBUILT."},{src:"/media/67fc92f49dc873ac859d-gallery-v1.webp",alt:"Arduino lesson and circuit simulation during a summer robotics program",tag:"Robotics",subsection:"Arduino Summer Camp w/ Upendo United Foundation",description:"Teaching Arduino in the summer program changed how I understood the transfer of technical knowledge. A circuit that felt obvious to me could still be an unopened door for a student seeing it for the first time, so I learned to slow down, ask better questions, and let students discover what broke.",caption:""},{src:"/media/c2ced73e15cb055a1e70-gallery-v1.webp",alt:"Students working on computers during an Arduino summer program",tag:"Robotics",subsection:"Arduino Summer Camp w/ Upendo United Foundation",caption:""},{src:"/media/pcb-render.png",alt:"Rendered circuit board layout for robot electronics",tag:"Electronics",subsection:"Current Electronics Work",description:"Designing these boards has taught me to treat wiring as an interface rather than an afterthought. I organized connectors, switches, and status LEDs so that the system could be understood while it was being built, tested, and repaired. The layout is an exercise in translating a messy physical system into something readable enough for another person to trust.",caption:"PCB design: planning labeled connectors, switches, LEDs, and signal paths before assembling the physical electronics."},{src:"/media/pcb-layout-dark.png",alt:"Dark-theme PCB layout showing robot electronics connections",tag:"Electronics",subsection:"Current Electronics Work",caption:"PCB layout review: checking the board’s component placement and connections to make the wiring easier to build and debug."},{src:"/media/pcb-layout-blue.png",alt:"Blue-theme PCB layout showing robot electronics connections",tag:"Electronics",subsection:"Current Electronics Work",caption:"Circuit planning: documenting switch, LED, and connector routes for a clearer and more reliable electronics build."},{src:"/media/sensor-hardware.jpg",alt:"Sensor hardware wired on a workbench",tag:"Electronics",subsection:"FRC Electronics Experiences",description:"My earlier FRC electronics work taught me that reliability often lives in details that never make it into a competition highlight. I learned to trace power and signal paths, work within hardware constraints, and make repairs while the clock was running. The most useful lesson was that good wiring is not just neat; it gives the whole team a better chance of understanding what failed.",caption:"Linear-actuator electronics: wiring a 24V-to-5V relay interface so a button press could raise and lower Oscar the Trashcan’s lid."},{src:"/media/FRC-Robot -wiring1.webp",alt:"Wiring inside an FRC competition robot",tag:"Electronics",subsection:"FRC Electronics Experiences",caption:""},{src:"/media/frc-robot-wiring2.webp",alt:"FRC robot wiring and electronics",tag:"Electronics",subsection:"FRC Electronics Experiences",caption:""},{src:"/media/robot-trashcan wiring.webp",alt:"Robot wiring for Oscar the Trashcan",tag:"Electronics",subsection:"FRC Electronics Experiences",caption:""},{src:"/media/LIDAR Map Dog.jpg",alt:"LIDAR map generated from a robot dog",tag:"Robotics",subsection:"GTXR Robotics",description:"GTXR Robotics gave me a different way to ask the same question I had asked on an FRC field: how do I make a machine understand where it is? I learned to connect sensor data, position transmission, and physical movement into one chain of evidence. The work was still full of imperfect readings and debugging, but each map made the robot’s invisible understanding a little more visible.",step:"LIDAR mapping",caption:"Visualization of LIDAR point cloud from data transmitted by the Unitree Go2 Robot Dog (proof of functionality)."},{src:"/media/Position Trasmission Logs.mp4",alt:"Position transmission logs from a robot dog",tag:"Robotics",subsection:"GTXR Robotics",step:"Position transmission",caption:"Processing and analyzing position data from the Unitree Go2 Robot Dog to improve navigation and control."}];function AA(){const[s,e]=Ke.useState(()=>{try{const i=localStorage.getItem("omkaar-theme");if(i==="dark"||i==="light")return i}catch{}return"light"});return Ke.useEffect(()=>{document.documentElement.dataset.theme=s},[s]),[s,()=>{const i=s==="dark"?"light":"dark";e(i);try{localStorage.setItem("omkaar-theme",i)}catch{}}]}function RA({theme:s,toggle:e}){return w.jsx("header",{className:"nav",children:w.jsxs("div",{className:"nav-in",children:[w.jsxs("a",{href:"#top",className:"brand",children:["omkaar sampigeadi",w.jsx("i",{"aria-hidden":"true"})]}),w.jsx("span",{className:"nav-mid",children:"Robotics · Hardware"}),w.jsxs("nav",{className:"nav-links","aria-label":"Primary",children:[w.jsx("a",{href:"#media",children:"Photos & media"}),w.jsx("a",{href:ni.github,target:"_blank",rel:"noreferrer",children:"GitHub ↗"}),w.jsx("a",{href:ni.linkedin,target:"_blank",rel:"noreferrer",children:"LinkedIn ↗"}),w.jsx("span",{className:"vr","aria-hidden":"true"}),w.jsx("button",{className:"icon-btn",onClick:e,"aria-label":s==="dark"?"Switch to light theme":"Switch to dark theme",children:s==="dark"?"☀":"☾"})]})]})})}function CA({theme:s}){const[e,t]=Ke.useState("paths");return w.jsx("ul",{className:"acc-list",children:lv.map(i=>{const a=e===i.id;return w.jsxs("li",{className:`acc ${a?"open":""}`,children:[w.jsxs("button",{className:"acc-head","aria-expanded":a,"aria-controls":`acc-${i.id}`,onClick:()=>t(a?null:i.id),children:[w.jsx("span",{className:"acc-date",children:i.dates}),w.jsxs("span",{className:"acc-title",children:[w.jsx("b",{children:i.title}),w.jsx("small",{children:i.blurb}),i.demo&&w.jsx("em",{className:"demo-tag",children:"Live demo inside"})]}),w.jsx("span",{className:"acc-x","aria-hidden":"true",children:a?"−":"+"})]}),w.jsx("div",{className:"acc-body",id:`acc-${i.id}`,role:"region","aria-label":i.title,children:w.jsxs("div",{className:"acc-clip",children:[w.jsxs("div",{className:"acc-inner",children:[w.jsx("ul",{className:"bullets",children:i.bullets.map(o=>w.jsx("li",{children:o},o))}),w.jsxs("div",{className:"notes",children:[i.hardPart&&w.jsxs("div",{children:[w.jsx("h4",{children:"The hard part"}),w.jsx("p",{children:i.hardPart})]}),i.iteration&&w.jsxs("div",{children:[w.jsx("h4",{children:"What I changed"}),w.jsx("p",{children:i.iteration})]}),i.stayed&&w.jsxs("div",{children:[w.jsx("h4",{children:"What stayed with me"}),w.jsx("p",{children:i.stayed})]})]}),w.jsx("div",{className:"chips",children:i.stack.map(o=>w.jsx("span",{children:o},o))}),w.jsxs("div",{className:"links",children:[i.links.live&&w.jsx("a",{href:i.links.live,target:"_blank",rel:"noreferrer",children:"Live site ↗"}),i.links.paper&&w.jsx("a",{href:i.links.paper,target:"_blank",rel:"noreferrer",children:"Paper ↗"}),i.links.github&&w.jsx("a",{href:i.links.github,target:"_blank",rel:"noreferrer",children:"Code ↗"})]})]}),a&&i.demo&&w.jsxs("div",{className:"acc-demo",children:[w.jsx("p",{className:"demo-label",children:"Try it: a simplified version that runs in your browser"}),i.demo==="paths"&&w.jsx(mA,{theme:s}),i.demo==="gas"&&w.jsx(EA,{theme:s})]})]})})]},i.id)})})}function PA(){return w.jsxs("div",{className:"tracker",children:[w.jsxs("div",{className:"tracker-meta",children:[w.jsxs("span",{children:[w.jsx("i",{"aria-hidden":"true"}),"Updated October 2026"]}),w.jsxs("span",{children:[Nh.length," active projects"]})]}),w.jsx("div",{className:"tracker-list",children:Nh.map(s=>w.jsxs("article",{className:"tracker-card",children:[w.jsxs("div",{className:"tracker-card-head",children:[w.jsxs("div",{children:[w.jsxs("span",{className:"tracker-status",children:[w.jsx("i",{"aria-hidden":"true"}),s.status]}),w.jsx("h3",{children:s.title})]}),w.jsxs("strong",{children:[s.progress,"%"]})]}),w.jsx("div",{className:"tracker-progress","aria-label":`${s.progress}% complete`,children:w.jsx("span",{style:{width:`${s.progress}%`}})}),w.jsx("p",{className:"tracker-summary",children:s.summary}),w.jsxs("dl",{className:"tracker-details",children:[w.jsxs("div",{children:[w.jsx("dt",{children:"Right now"}),w.jsx("dd",{children:s.current})]}),w.jsxs("div",{children:[w.jsx("dt",{children:"Next up"}),w.jsx("dd",{children:s.next})]})]}),w.jsx("div",{className:"chips",children:s.stack.map(e=>w.jsx("span",{children:e},e))}),s.repo&&w.jsx("div",{className:"links",children:w.jsx("a",{href:s.repo,target:"_blank",rel:"noreferrer",children:"Repository ↗"})}),s.actionItems&&w.jsxs("section",{className:"verification","aria-labelledby":`${s.id}-actions-title`,children:[w.jsxs("div",{className:"verification-head",children:[w.jsxs("div",{children:[w.jsxs("span",{className:"tracker-status",children:[w.jsx("i",{"aria-hidden":"true"}),"Project checklist"]}),w.jsx("h4",{id:`${s.id}-actions-title`,children:"Remaining action items"})]}),w.jsxs("span",{className:"verification-count",children:[s.actionItems.filter(e=>!e.done).length," remaining"]})]}),w.jsx("ul",{className:"action-list",children:s.actionItems.map(e=>w.jsxs("li",{className:e.done?"done":"",children:[w.jsx("span",{className:"action-check","aria-hidden":"true",children:e.done?"✓":""}),w.jsx("span",{children:e.label})]},e.label))}),w.jsxs("p",{className:"verification-note",children:["Completion path: connect the CPU, run ",w.jsx("code",{children:"make smoke"}),", run ",w.jsx("code",{children:"make regress"}),", then use Cadence and SimVision to resolve any remaining failures."]})]})]},s.id))})]})}const Lh=s=>s.type==="video"||/\.(mp4|webm|mov)$/i.test(s.src||"");function NA({items:s,onClose:e}){var c;const t=s.filter(u=>u.subsection==="GTXR Robotics"),i=[...new Set(s.filter(u=>u.subsection!=="GTXR Robotics").map(u=>u.subsection||""))].map(u=>{var f;return{title:u||"A Glimpse at my FRC Journey",items:s.filter(h=>(h.subsection||"")===u&&h.subsection!=="GTXR Robotics"),description:(f=s.find(h=>(h.subsection||"")===u))==null?void 0:f.description}}),[a,o]=Ke.useState(!1);return w.jsx("div",{className:"story-modal album-modal",role:"dialog","aria-modal":"true","aria-labelledby":"robotics-album-title",onMouseDown:u=>u.target===u.currentTarget&&e(),children:w.jsxs("div",{className:"story-modal-panel",children:[w.jsxs("div",{className:"story-modal-header",children:[w.jsxs("div",{children:[w.jsx("span",{className:"media-story-step",children:"Robotics"}),w.jsx("h3",{id:"robotics-album-title",children:"A collection of things that move"})]}),w.jsx("button",{className:"lb-close story-close",onClick:e,"aria-label":"Close Robotics album",children:"×"})]}),w.jsxs("div",{className:"album-content",children:[w.jsx("p",{className:"album-intro",children:"A visual archive of building, testing, repairing, and teaching robotics. Each project is a small record of how an idea became something physical."}),t.length>0&&w.jsxs("button",{className:"album-story-card",onClick:()=>o(u=>!u),"aria-expanded":a,children:[w.jsxs("span",{children:[w.jsx("small",{children:"Featured story"}),w.jsx("b",{children:"GTXR Robotics"}),w.jsx("em",{children:"From LIDAR mapping to position transmission (in progress)"})]}),w.jsx("span",{className:"album-story-arrow","aria-hidden":"true",children:a?"−":"+"})]}),a&&w.jsxs("div",{className:"album-inline-story",children:[w.jsx("p",{className:"media-story-lede",children:((c=t[0])==null?void 0:c.description)||"A robotics workflow from environmental mapping to motion validation."}),t.map((u,f)=>w.jsxs("article",{className:"media-story-item",children:[w.jsxs("div",{className:"media-story-copy",children:[w.jsxs("span",{className:"media-story-step",children:["0",f+1]}),w.jsx("h5",{children:u.step||`Step ${f+1}`}),u.caption&&w.jsx("p",{children:u.caption})]}),w.jsx("div",{className:"media-story-media",children:w.jsxs("figure",{children:[Lh(u)?w.jsx("video",{src:u.src,controls:!0,playsInline:!0,preload:"metadata","aria-label":u.alt}):w.jsx("img",{src:u.src,alt:u.alt,loading:"lazy"}),u.caption&&w.jsx("figcaption",{children:u.caption})]})})]},u.src))]}),w.jsx("div",{className:"album-archive",children:i.map(u=>w.jsxs("section",{className:"album-group",children:[w.jsx("div",{className:"album-archive-heading",children:w.jsx("h4",{children:u.title})}),u.description&&w.jsx("p",{className:"album-group-description",children:u.description}),w.jsx("div",{className:"album-grid",children:u.items.map(f=>w.jsxs("figure",{children:[Lh(f)?w.jsx("video",{src:f.src,controls:!0,playsInline:!0,preload:"metadata","aria-label":f.alt}):w.jsx("img",{src:f.src,alt:f.alt,loading:"lazy"}),f.caption&&w.jsx("figcaption",{children:f.caption})]},f.src))})]},u.title))})]})]})})}function LA({title:s,description:e,items:t,onClose:i}){const a=[...new Set(t.map(o=>o.subsection||""))].map(o=>{var c;return{title:o||"Archive",items:t.filter(u=>(u.subsection||"")===o),description:(c=t.find(u=>(u.subsection||"")===o))==null?void 0:c.description}});return w.jsx("div",{className:"story-modal album-modal",role:"dialog","aria-modal":"true","aria-labelledby":"media-album-title",onMouseDown:o=>o.target===o.currentTarget&&i(),children:w.jsxs("div",{className:"story-modal-panel",children:[w.jsxs("div",{className:"story-modal-header",children:[w.jsxs("div",{children:[w.jsx("span",{className:"media-story-step",children:s}),w.jsxs("h3",{id:"media-album-title",children:[s," systems and design"]})]}),w.jsx("button",{className:"lb-close story-close",onClick:i,"aria-label":`Close ${s} album`,children:"×"})]}),w.jsxs("div",{className:"album-content",children:[w.jsx("p",{className:"album-intro",children:e}),w.jsx("div",{className:"album-archive",children:a.map(o=>w.jsxs("section",{className:"album-group",children:[w.jsxs("div",{className:"album-archive-heading",children:[w.jsx("span",{className:"media-story-step",children:o.title}),w.jsx("h4",{children:o.title})]}),o.description&&w.jsx("p",{className:"album-group-description",children:o.description}),w.jsx("div",{className:"album-grid",children:o.items.map(c=>w.jsxs("figure",{children:[Lh(c)?w.jsx("video",{src:c.src,controls:!0,playsInline:!0,preload:"metadata","aria-label":c.alt}):w.jsx("img",{src:c.src,alt:c.alt,loading:"lazy"}),c.caption&&w.jsx("figcaption",{children:c.caption})]},c.src))})]},o.title))})]})]})})}function IA(){const s=cv.filter(a=>a.src),[e,t]=Ke.useState(null),i=["Robotics","Electronics"].map(a=>({title:a,items:s.filter(o=>o.tag===a)}));return s.length?w.jsxs(w.Fragment,{children:[w.jsx("div",{className:"media-scroll",tabIndex:0,role:"region","aria-label":"Photo and video gallery, scrollable",children:i.map(({title:a,items:o})=>o.length>0&&(a==="Robotics"?w.jsx("div",{className:"media-section media-section-launch",children:w.jsxs("button",{className:"media-album-trigger",onClick:()=>t({title:a,items:o}),"aria-haspopup":"dialog",children:[w.jsx("span",{children:a}),w.jsx("span",{"aria-hidden":"true",children:"↗"})]})},a):w.jsx("div",{className:"media-section media-section-launch",children:w.jsxs("button",{className:"media-album-trigger",onClick:()=>t({title:a,items:o}),"aria-haspopup":"dialog",children:[w.jsx("span",{children:a}),w.jsx("span",{"aria-hidden":"true",children:"↗"})]})},a)))}),e&&(e.title==="Robotics"?w.jsx(NA,{items:e.items,onClose:()=>t(null)}):w.jsx(LA,{title:e.title,items:e.items,description:"A visual archive of circuit design, sensor hardware, and the electronics that make robotic systems reliable.",onClose:()=>t(null)}))]}):w.jsx("div",{className:"media-scroll",children:w.jsxs("div",{className:"media-empty",children:[w.jsx("div",{className:"ghost-grid","aria-hidden":"true",children:["Robots","Research","Teaching","Robots","Research","Teaching"].map((a,o)=>w.jsx("div",{className:"ghost",children:w.jsxs("span",{children:[o===3?"Video":"Photo"," · ",a]})},o))}),w.jsxs("p",{children:["Photos and videos go here. Drop files into ",w.jsx("code",{children:"public/media/"})," and list them under"," ",w.jsx("code",{children:"gallery"})," in ",w.jsx("code",{children:"src/content.js"}),". This placeholder disappears as soon as you add one."]})]})})}function DA({theme:s}){const[e,t]=Ke.useState("projects"),i=Ke.useRef(null);return Ke.useEffect(()=>{const a=i.current,o=new IntersectionObserver(([c])=>{c.isIntersecting&&(ov(),o.disconnect())},{rootMargin:"300px"});return o.observe(a),()=>o.disconnect()},[]),w.jsx("section",{id:"work",className:"section alt",ref:i,children:w.jsxs("div",{className:"wrap",children:[w.jsxs("header",{className:"sec-head",children:[w.jsx("p",{className:"kicker",children:"The work"}),w.jsx("h2",{children:"What I’ve built."}),w.jsx("p",{className:"sec-copy",children:"Explore finished work or see what I’m actively building right now."})]}),w.jsxs("div",{className:"tabs",role:"tablist","aria-label":"Work",children:[w.jsxs("button",{role:"tab",id:"tab-projects","aria-selected":e==="projects","aria-controls":"pane-projects",className:e==="projects"?"on":"",onClick:()=>t("projects"),children:["Projects ",w.jsxs("small",{children:[lv.length," projects, 2 live demos"]})]}),w.jsxs("button",{role:"tab",id:"tab-tracker","aria-selected":e==="tracker","aria-controls":"pane-tracker",className:e==="tracker"?"on":"",onClick:()=>t("tracker"),children:["Live project tracker ",w.jsxs("small",{children:[Nh.length," active projects"]})]})]}),w.jsx("div",{role:"tabpanel",id:"pane-projects","aria-labelledby":"tab-projects",hidden:e!=="projects",children:w.jsx(CA,{theme:s})}),w.jsx("div",{role:"tabpanel",id:"pane-tracker","aria-labelledby":"tab-tracker",hidden:e!=="tracker",children:w.jsx(PA,{})})]})})}function UA(){return cv.filter(s=>s.src).length,w.jsx("section",{id:"media",className:"section",children:w.jsxs("div",{className:"wrap",children:[w.jsxs("header",{className:"sec-head",children:[w.jsx("p",{className:"kicker",children:"Photos & media"}),w.jsx("h2",{children:"A visual archive of my work."}),w.jsx("p",{className:"sec-copy",children:"Browse moments from robotics, electronics, research, and teaching."})]}),w.jsx(IA,{})]})})}function FA(){return w.jsx("section",{id:"experience",className:"section",children:w.jsxs("div",{className:"wrap",children:[w.jsxs("header",{className:"sec-head",children:[w.jsx("p",{className:"kicker",children:"Experience"}),w.jsx("h2",{children:"On the field and in the classroom."})]}),w.jsx("div",{className:"stats",children:wA.map(([s,e])=>w.jsxs("div",{children:[w.jsx("b",{children:s}),w.jsx("span",{children:e})]},e))}),w.jsx("div",{className:"exp-list",children:TA.map(s=>w.jsxs("article",{className:"exp",children:[w.jsxs("div",{className:"exp-meta",children:[w.jsx("span",{children:s.dates}),w.jsx("small",{children:s.place})]}),w.jsxs("div",{children:[w.jsx("h3",{children:s.role}),w.jsx("p",{className:"org",children:s.org}),w.jsx("dl",{children:s.items.map(([e,t])=>w.jsxs("div",{children:[w.jsx("dt",{children:e}),w.jsx("dd",{children:t})]},e))})]})]},s.org))}),w.jsxs("div",{className:"toolbox",children:[w.jsx("h3",{children:"Toolbox"}),w.jsx("dl",{children:bA.map(([s,e])=>w.jsxs("div",{children:[w.jsx("dt",{children:s}),w.jsx("dd",{children:e})]},s))})]})]})})}const OA=[{command:"resume",description:"get my resume link"},{command:"email",description:"get my email link"},{command:"github",description:"get my GitHub link"},{command:"linkedin",description:"get my LinkedIn link"},{command:"clear",description:"clear the terminal"}];function kA({open:s}){const[e,t]=Ke.useState([]),[i,a]=Ke.useState(""),[o,c]=Ke.useState(!1),u=Ke.useRef(null);Ke.useEffect(()=>{if(!s)return;const m=window.setTimeout(()=>c(!0),650);return()=>window.clearTimeout(m)},[s]),Ke.useEffect(()=>{var m;s&&o&&((m=u.current)==null||m.focus())},[s,o]);const f=m=>{const _=m.trim().toLowerCase();if(!_)return;if(_==="clear"){t([]);return}const g=_.includes("github")?"github":_.includes("linkedin")?"linkedin":_.includes("resume")?"resume":_.includes("email")||_.includes("mail")?"email":_,x=(()=>{switch(g){case"--help":case"help":return OA.map(({command:M,description:R})=>`  ${M.padEnd(9)} ${R}`);case"resume":return window.open(ni.resume,"_blank","noopener,noreferrer"),[{text:`  ${ni.resume}`,href:ni.resume}];case"email":return window.open(`mailto:${ni.email}`,"_blank","noopener,noreferrer"),[{text:`  mailto:${ni.email}`,href:`mailto:${ni.email}`}];case"github":return window.open(ni.github,"_blank","noopener,noreferrer"),[{text:`  ${ni.github}`,href:ni.github}];case"linkedin":return window.open(ni.linkedin,"_blank","noopener,noreferrer"),[{text:`  ${ni.linkedin}`,href:ni.linkedin}];default:return[`  command not found: ${_}`,"  try --help for a list of commands."]}})();t(M=>[...M,{command:_,response:x}]),a("")},h=m=>{m.preventDefault(),f(i)};return w.jsxs("div",{className:`contact-terminal ${s?"is-open":""}`,onClick:()=>{var m;return(m=u.current)==null?void 0:m.focus()},children:[w.jsxs("div",{className:"terminal-bar",children:[w.jsxs("span",{className:"terminal-dots","aria-hidden":"true",children:[w.jsx("i",{}),w.jsx("i",{}),w.jsx("i",{})]}),w.jsx("span",{children:"contact.sh"})]}),w.jsxs("div",{className:"terminal-screen","aria-live":"polite",children:[w.jsx("div",{className:"terminal-line terminal-muted",children:"Last login: today · omkaar@portfolio"}),w.jsx("div",{className:"terminal-line",children:"Hi! I’m Omkaar’s contact terminal."}),w.jsxs("div",{className:"terminal-line",children:["Ask for a link or type ",w.jsx("button",{type:"button",className:"terminal-command",onClick:()=>{var m;a("--help"),(m=u.current)==null||m.focus()},children:"--help"})," to see what’s available."]}),o&&e.map(({command:m,response:_},g)=>w.jsxs("div",{className:"terminal-entry",children:[w.jsxs("div",{className:"terminal-line",children:[w.jsx("span",{className:"terminal-prompt",children:"omkaar@portfolio:~$"})," ",m]}),_.map((x,M)=>w.jsx("div",{className:"terminal-line terminal-output",children:typeof x=="string"?x:w.jsx("a",{className:"terminal-link",href:x.href,target:x.href.startsWith("mailto:")?void 0:"_blank",rel:"noreferrer",children:x.text})},`${x.text||x}-${M}`))]},`${m}-${g}`)),o?w.jsxs("form",{className:"terminal-form",onSubmit:h,children:[w.jsx("label",{className:"terminal-prompt",htmlFor:"contact-command",children:"omkaar@portfolio:~$"}),w.jsx("input",{ref:u,id:"contact-command",value:i,onChange:m=>a(m.target.value),"aria-label":"Terminal command",autoComplete:"off",spellCheck:"false",autoFocus:!0})]}):w.jsx("div",{className:"terminal-line terminal-muted",children:"initializing contact interface..."})]})]})}function BA(){const[s,e]=Ke.useState(!1);return w.jsx("section",{id:"contact",className:"contact-wrap",children:w.jsxs("div",{className:`contact-widget ${s?"is-open":""}`,children:[s&&w.jsxs("div",{id:"contact-terminal",className:"contact-popover",children:[w.jsxs("div",{className:"contact-popover-head",children:[w.jsxs("span",{children:[w.jsx("b",{children:"About me / contact"}),w.jsx("small",{children:"Ask for my links or resume"})]}),w.jsx("button",{type:"button",onClick:()=>e(!1),"aria-label":"Close contact terminal",children:"×"})]}),w.jsx(kA,{open:s})]}),w.jsxs("button",{className:"contact-launcher",type:"button","aria-expanded":s,"aria-controls":"contact-terminal",onClick:()=>e(t=>!t),children:[w.jsx("span",{className:"contact-launcher-icon","aria-hidden":"true",children:w.jsxs("svg",{viewBox:"0 0 24 24",role:"presentation",children:[w.jsx("path",{d:"M5 5.5h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-7l-4.5 3v-3H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Z"}),w.jsx("path",{d:"M7.5 10h9M7.5 13h5"})]})}),w.jsxs("span",{children:[w.jsx("b",{children:s?"Close contact":"For More Information & Contact"}),w.jsx("small",{children:s?"Return to the page":"Get my links, resume, and info"})]})]})]})})}function zA(){const[s,e]=AA();return w.jsxs("div",{id:"top",children:[w.jsx(RA,{theme:s,toggle:e}),w.jsxs("main",{children:[w.jsx(cA,{theme:s}),w.jsx(DA,{theme:s}),w.jsx(UA,{}),w.jsx(FA,{}),w.jsx(BA,{})]}),w.jsx("footer",{className:"footer",children:w.jsxs("div",{className:"wrap foot-in",children:[w.jsxs("span",{children:["© ",new Date().getFullYear()," ",ni.name]}),w.jsx("span",{children:"Built with React and three.js"}),w.jsx("a",{href:"#top",children:"Back to top ↑"})]})})]})}Jx.createRoot(document.getElementById("root")).render(w.jsx(Xx.StrictMode,{children:w.jsx(zA,{})}));
