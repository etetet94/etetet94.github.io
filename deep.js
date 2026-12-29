(()=>{var G1=Object.create;var Sh=Object.defineProperty;var H1=Object.getOwnPropertyDescriptor;var W1=Object.getOwnPropertyNames;var X1=Object.getPrototypeOf,q1=Object.prototype.hasOwnProperty;var j1=(n,e,t)=>e in n?Sh(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Up=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Y1=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of W1(e))!q1.call(n,r)&&r!==t&&Sh(n,r,{get:()=>e[r],enumerable:!(i=H1(e,r))||i.enumerable});return n};var Z1=(n,e,t)=>(t=n!=null?G1(X1(n)):{},Y1(e||!n||!n.__esModule?Sh(t,"default",{value:n,enumerable:!0}):t,n));var De=(n,e,t)=>j1(n,typeof e!="symbol"?e+"":e,t);var Ht=Up(Xg=>{var sd=Object.defineProperty,w2=Object.defineProperties,T2=Object.getOwnPropertyDescriptors,dg=Object.getOwnPropertySymbols,A2=Object.prototype.hasOwnProperty,E2=Object.prototype.propertyIsEnumerable,pg=(n,e,t)=>e in n?sd(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t,C2=(n,e)=>{for(var t in e||(e={}))A2.call(e,t)&&pg(n,t,e[t]);if(dg)for(var t of dg(e))E2.call(e,t)&&pg(n,t,e[t]);return n},P2=(n,e)=>w2(n,T2(e)),R2=n=>sd(n,"__esModule",{value:!0}),I2=(n,e)=>{R2(n);for(var t in e)sd(n,t,{get:e[t],enumerable:!0})};I2(Xg,{Atom:()=>Gg,PointerProxy:()=>PA,Ticker:()=>Wg,getPointerParts:()=>La,isPointer:()=>mo,isPrism:()=>ku,iterateAndCountTicks:()=>AA,iterateOver:()=>CA,pointer:()=>hd,pointerToPrism:()=>Vu,prism:()=>Uu,val:()=>Hg});var D2=Array.isArray,od=D2,L2=typeof global=="object"&&global&&global.Object===Object&&global,N2=L2,O2=typeof self=="object"&&self&&self.Object===Object&&self,U2=N2||O2||Function("return this")(),ad=U2,F2=ad.Symbol,po=F2,Eg=Object.prototype,B2=Eg.hasOwnProperty,z2=Eg.toString,Da=po?po.toStringTag:void 0;function k2(n){var e=B2.call(n,Da),t=n[Da];try{n[Da]=void 0;var i=!0}catch{}var r=z2.call(n);return i&&(e?n[Da]=t:delete n[Da]),r}var V2=k2,G2=Object.prototype,H2=G2.toString;function W2(n){return H2.call(n)}var X2=W2,q2="[object Null]",j2="[object Undefined]",mg=po?po.toStringTag:void 0;function Y2(n){return n==null?n===void 0?j2:q2:mg&&mg in Object(n)?V2(n):X2(n)}var ld=Y2;function Z2(n){return n!=null&&typeof n=="object"}var Cg=Z2,J2="[object Symbol]";function $2(n){return typeof n=="symbol"||Cg(n)&&ld(n)==J2}var cd=$2,K2=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,Q2=/^\w*$/;function eT(n,e){if(od(n))return!1;var t=typeof n;return t=="number"||t=="symbol"||t=="boolean"||n==null||cd(n)?!0:Q2.test(n)||!K2.test(n)||e!=null&&n in Object(e)}var tT=eT;function nT(n){var e=typeof n;return n!=null&&(e=="object"||e=="function")}var Pg=nT,iT="[object AsyncFunction]",rT="[object Function]",sT="[object GeneratorFunction]",oT="[object Proxy]";function aT(n){if(!Pg(n))return!1;var e=ld(n);return e==rT||e==sT||e==iT||e==oT}var lT=aT,cT=ad["__core-js_shared__"],nd=cT,gg=(function(){var n=/[^.]+$/.exec(nd&&nd.keys&&nd.keys.IE_PROTO||"");return n?"Symbol(src)_1."+n:""})();function uT(n){return!!gg&&gg in n}var hT=uT,fT=Function.prototype,dT=fT.toString;function pT(n){if(n!=null){try{return dT.call(n)}catch{}try{return n+""}catch{}}return""}var mT=pT,gT=/[\\^$.*+?()[\]{}|]/g,vT=/^\[object .+?Constructor\]$/,_T=Function.prototype,xT=Object.prototype,yT=_T.toString,bT=xT.hasOwnProperty,ST=RegExp("^"+yT.call(bT).replace(gT,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?")+"$");function MT(n){if(!Pg(n)||hT(n))return!1;var e=lT(n)?ST:vT;return e.test(mT(n))}var wT=MT;function TT(n,e){return n?.[e]}var AT=TT;function ET(n,e){var t=AT(n,e);return wT(t)?t:void 0}var Rg=ET,CT=Rg(Object,"create"),Ua=CT;function PT(){this.__data__=Ua?Ua(null):{},this.size=0}var RT=PT;function IT(n){var e=this.has(n)&&delete this.__data__[n];return this.size-=e?1:0,e}var DT=IT,LT="__lodash_hash_undefined__",NT=Object.prototype,OT=NT.hasOwnProperty;function UT(n){var e=this.__data__;if(Ua){var t=e[n];return t===LT?void 0:t}return OT.call(e,n)?e[n]:void 0}var FT=UT,BT=Object.prototype,zT=BT.hasOwnProperty;function kT(n){var e=this.__data__;return Ua?e[n]!==void 0:zT.call(e,n)}var VT=kT,GT="__lodash_hash_undefined__";function HT(n,e){var t=this.__data__;return this.size+=this.has(n)?0:1,t[n]=Ua&&e===void 0?GT:e,this}var WT=HT;function go(n){var e=-1,t=n==null?0:n.length;for(this.clear();++e<t;){var i=n[e];this.set(i[0],i[1])}}go.prototype.clear=RT;go.prototype.delete=DT;go.prototype.get=FT;go.prototype.has=VT;go.prototype.set=WT;var vg=go;function XT(){this.__data__=[],this.size=0}var qT=XT;function jT(n,e){return n===e||n!==n&&e!==e}var YT=jT;function ZT(n,e){for(var t=n.length;t--;)if(YT(n[t][0],e))return t;return-1}var Fu=ZT,JT=Array.prototype,$T=JT.splice;function KT(n){var e=this.__data__,t=Fu(e,n);if(t<0)return!1;var i=e.length-1;return t==i?e.pop():$T.call(e,t,1),--this.size,!0}var QT=KT;function e3(n){var e=this.__data__,t=Fu(e,n);return t<0?void 0:e[t][1]}var t3=e3;function n3(n){return Fu(this.__data__,n)>-1}var i3=n3;function r3(n,e){var t=this.__data__,i=Fu(t,n);return i<0?(++this.size,t.push([n,e])):t[i][1]=e,this}var s3=r3;function vo(n){var e=-1,t=n==null?0:n.length;for(this.clear();++e<t;){var i=n[e];this.set(i[0],i[1])}}vo.prototype.clear=qT;vo.prototype.delete=QT;vo.prototype.get=t3;vo.prototype.has=i3;vo.prototype.set=s3;var o3=vo,a3=Rg(ad,"Map"),l3=a3;function c3(){this.size=0,this.__data__={hash:new vg,map:new(l3||o3),string:new vg}}var u3=c3;function h3(n){var e=typeof n;return e=="string"||e=="number"||e=="symbol"||e=="boolean"?n!=="__proto__":n===null}var f3=h3;function d3(n,e){var t=n.__data__;return f3(e)?t[typeof e=="string"?"string":"hash"]:t.map}var Bu=d3;function p3(n){var e=Bu(this,n).delete(n);return this.size-=e?1:0,e}var m3=p3;function g3(n){return Bu(this,n).get(n)}var v3=g3;function _3(n){return Bu(this,n).has(n)}var x3=_3;function y3(n,e){var t=Bu(this,n),i=t.size;return t.set(n,e),this.size+=t.size==i?0:1,this}var b3=y3;function _o(n){var e=-1,t=n==null?0:n.length;for(this.clear();++e<t;){var i=n[e];this.set(i[0],i[1])}}_o.prototype.clear=u3;_o.prototype.delete=m3;_o.prototype.get=v3;_o.prototype.has=x3;_o.prototype.set=b3;var Ig=_o,S3="Expected a function";function ud(n,e){if(typeof n!="function"||e!=null&&typeof e!="function")throw new TypeError(S3);var t=function(){var i=arguments,r=e?e.apply(this,i):i[0],s=t.cache;if(s.has(r))return s.get(r);var o=n.apply(this,i);return t.cache=s.set(r,o)||s,o};return t.cache=new(ud.Cache||Ig),t}ud.Cache=Ig;var M3=ud,w3=500;function T3(n){var e=M3(n,function(i){return t.size===w3&&t.clear(),i}),t=e.cache;return e}var A3=T3,E3=/[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,C3=/\\(\\)?/g,P3=A3(function(n){var e=[];return n.charCodeAt(0)===46&&e.push(""),n.replace(E3,function(t,i,r,s){e.push(r?s.replace(C3,"$1"):i||t)}),e}),R3=P3;function I3(n,e){for(var t=-1,i=n==null?0:n.length,r=Array(i);++t<i;)r[t]=e(n[t],t,n);return r}var D3=I3,L3=1/0,_g=po?po.prototype:void 0,xg=_g?_g.toString:void 0;function Dg(n){if(typeof n=="string")return n;if(od(n))return D3(n,Dg)+"";if(cd(n))return xg?xg.call(n):"";var e=n+"";return e=="0"&&1/n==-L3?"-0":e}var N3=Dg;function O3(n){return n==null?"":N3(n)}var U3=O3;function F3(n,e){return od(n)?n:tT(n,e)?[n]:R3(U3(n))}var B3=F3,z3=1/0;function k3(n){if(typeof n=="string"||cd(n))return n;var e=n+"";return e=="0"&&1/n==-z3?"-0":e}var V3=k3;function G3(n,e){e=B3(e,n);for(var t=0,i=e.length;n!=null&&t<i;)n=n[V3(e[t++])];return t&&t==i?n:void 0}var H3=G3;function W3(n,e,t){var i=n==null?void 0:H3(n,e);return i===void 0?t:i}var X3=W3;function q3(n,e){return function(t){return n(e(t))}}var j3=q3,Y3=j3(Object.getPrototypeOf,Object),Z3=Y3,J3="[object Object]",$3=Function.prototype,K3=Object.prototype,Lg=$3.toString,Q3=K3.hasOwnProperty,eA=Lg.call(Object);function tA(n){if(!Cg(n)||ld(n)!=J3)return!1;var e=Z3(n);if(e===null)return!0;var t=Q3.call(e,"constructor")&&e.constructor;return typeof t=="function"&&t instanceof t&&Lg.call(t)==eA}var nA=tA;function iA(n){var e=n==null?0:n.length;return e?n[e-1]:void 0}var rA=iA,id=new WeakMap,yg=new WeakMap,Ng=Symbol("pointerMeta"),sA={get(n,e){if(e===Ng)return id.get(n);let t=yg.get(n);t||(t=new Map,yg.set(n,t));let i=t.get(e);if(i!==void 0)return i;let r=id.get(n),s=Og({root:r.root,path:[...r.path,e]});return t.set(e,s),s}},zu=n=>n[Ng],La=n=>{let{root:e,path:t}=zu(n);return{root:e,path:t}};function Og(n){var e;let t={root:n.root,path:(e=n.path)!=null?e:[]},i={};return id.set(i,t),new Proxy(i,sA)}var hd=Og,mo=n=>n&&!!zu(n);function oA(n,e,t){return e.length===0?t(n):Nu(n,e,t)}var Nu=(n,e,t)=>{if(e.length===0)return t(n);if(Array.isArray(n)){let[i,...r]=e;i=parseInt(String(i),10),isNaN(i)&&(i=0);let s=n[i],o=Nu(s,r,t);if(s===o)return n;let a=[...n];return a.splice(i,1,o),a}else if(typeof n=="object"&&n!==null){let[i,...r]=e,s=n[i],o=Nu(s,r,t);return s===o?n:P2(C2({},n),{[i]:o})}else{let[i,...r]=e;return{[i]:Nu(void 0,r,t)}}},Ug=class{constructor(){this._head=void 0}peek(){return this._head&&this._head.data}pop(){let n=this._head;if(n)return this._head=n.next,n.data}push(n){let e={next:this._head,data:n};this._head=e}};function ku(n){return!!(n&&n.isPrism&&n.isPrism===!0)}function bg(){let n=()=>{},e=new Ug,t=n;return{type:"Dataverse_discoveryMechanism",startIgnoringDependencies:()=>{e.push(t)},stopIgnoringDependencies:()=>{e.peek()!==t||e.pop()},reportResolutionStart:c=>{let h=e.peek();h&&h(c),e.push(t)},reportResolutionEnd:c=>{e.pop()},pushCollector:c=>{e.push(c)},popCollector:c=>{if(e.peek()!==c)throw new Error("Popped collector is not on top of the stack");e.pop()}}}function aA(){let n="__dataverse_discoveryMechanism_sharedStack",e=typeof window<"u"?window:typeof global<"u"?global:{};if(e){let t=e[n];if(t&&typeof t=="object"&&t.type==="Dataverse_discoveryMechanism")return t;{let i=bg();return e[n]=i,i}}else return bg()}var{startIgnoringDependencies:Na,stopIgnoringDependencies:Oa,reportResolutionEnd:lA,reportResolutionStart:cA,pushCollector:uA,popCollector:hA}=aA(),Sg=()=>{},fA=class{constructor(n,e){this._fn=n,this._prismInstance=e,this._didMarkDependentsAsStale=!1,this._isFresh=!1,this._cacheOfDendencyValues=new Map,this._dependents=new Set,this._dependencies=new Set,this._possiblyStaleDeps=new Set,this._scope=new Fg(this),this._lastValue=void 0,this._forciblySetToStale=!1,this._reactToDependencyGoingStale=t=>{this._possiblyStaleDeps.add(t),this._markAsStale()};for(let t of this._dependencies)t._addDependent(this._reactToDependencyGoingStale);Na(),this.getValue(),Oa()}get hasDependents(){return this._dependents.size>0}removeDependent(n){this._dependents.delete(n)}addDependent(n){this._dependents.add(n)}destroy(){for(let n of this._dependencies)n._removeDependent(this._reactToDependencyGoingStale);Bg(this._scope)}getValue(){if(!this._isFresh){let n=this._recalculate();this._lastValue=n,this._isFresh=!0,this._didMarkDependentsAsStale=!1,this._forciblySetToStale=!1}return this._lastValue}_recalculate(){let n;if(!this._forciblySetToStale&&this._possiblyStaleDeps.size>0){let i=!1;Na();for(let r of this._possiblyStaleDeps)if(this._cacheOfDendencyValues.get(r)!==r.getValue()){i=!0;break}if(Oa(),this._possiblyStaleDeps.clear(),!i)return this._lastValue}let e=new Set;this._cacheOfDendencyValues.clear();let t=i=>{e.add(i),this._addDependency(i)};uA(t),Mn.push(this._scope);try{n=this._fn()}catch(i){console.error(i)}finally{Mn.pop()!==this._scope&&console.warn("The Prism hook stack has slipped. This is a bug.")}hA(t);for(let i of this._dependencies)e.has(i)||this._removeDependency(i);this._dependencies=e,Na();for(let i of e)this._cacheOfDendencyValues.set(i,i.getValue());return Oa(),n}forceStale(){this._forciblySetToStale=!0,this._markAsStale()}_markAsStale(){if(!this._didMarkDependentsAsStale){this._didMarkDependentsAsStale=!0,this._isFresh=!1;for(let n of this._dependents)n(this._prismInstance)}}_addDependency(n){this._dependencies.has(n)||(this._dependencies.add(n),n._addDependent(this._reactToDependencyGoingStale))}_removeDependency(n){this._dependencies.has(n)&&(this._dependencies.delete(n),n._removeDependent(this._reactToDependencyGoingStale))}},dA={},pA=class{constructor(n){this._fn=n,this.isPrism=!0,this._state={hot:!1,handle:void 0}}get isHot(){return this._state.hot}onChange(n,e,t=!1){let i=()=>{n.onThisOrNextTick(s)},r=dA,s=()=>{let a=this.getValue();a!==r&&(r=a,e(a))};return this._addDependent(i),t&&(r=this.getValue(),e(r)),()=>{this._removeDependent(i),n.offThisOrNextTick(s),n.offNextTick(s)}}onStale(n){let e=()=>{this._removeDependent(t)},t=()=>n();return this._addDependent(t),e}keepHot(){return this.onStale(()=>{})}_addDependent(n){this._state.hot||this._goHot(),this._state.handle.addDependent(n)}_goHot(){let n=new fA(this._fn,this);this._state={hot:!0,handle:n}}_removeDependent(n){let e=this._state;if(!e.hot)return;let t=e.handle;t.removeDependent(n),t.hasDependents||(this._state={hot:!1,handle:void 0},t.destroy())}getValue(){cA(this);let n=this._state,e;return n.hot?e=n.handle.getValue():e=MA(this._fn),lA(this),e}},Fg=class{constructor(n){this._hotHandle=n,this._refs=new Map,this.isPrismScope=!0,this.subs={},this.effects=new Map,this.memos=new Map}ref(n,e){let t=this._refs.get(n);if(t!==void 0)return t;{let i={current:e};return this._refs.set(n,i),i}}effect(n,e,t){let i=this.effects.get(n);i===void 0&&(i={cleanup:Sg,deps:void 0},this.effects.set(n,i)),Mg(i.deps,t)&&(i.cleanup(),Na(),i.cleanup=Ou(e,Sg).value,Oa(),i.deps=t)}memo(n,e,t){let i=this.memos.get(n);return i===void 0&&(i={cachedValue:null,deps:void 0},this.memos.set(n,i)),Mg(i.deps,t)&&(Na(),i.cachedValue=Ou(e,void 0).value,Oa(),i.deps=t),i.cachedValue}state(n,e){let{value:t,setValue:i}=this.memo("state/"+n,()=>{let r={current:e};return{value:r,setValue:o=>{r.current=o,this._hotHandle.forceStale()}}},[]);return[t.current,i]}sub(n){return this.subs[n]||(this.subs[n]=new Fg(this._hotHandle)),this.subs[n]}cleanupEffects(){for(let n of this.effects.values())Ou(n.cleanup,void 0);this.effects.clear()}source(n,e){return this.effect("$$source/blah",()=>n(()=>{this._hotHandle.forceStale()}),[n]),e()}};function Bg(n){for(let e of Object.values(n.subs))Bg(e);n.cleanupEffects()}function Ou(n,e){try{return{value:n(),ok:!0}}catch(t){return setTimeout(function(){throw t}),{value:e,ok:!1}}}var Mn=new Ug;function mA(n,e){let t=Mn.peek();if(!t)throw new Error("prism.ref() is called outside of a prism() call.");return t.ref(n,e)}function gA(n,e,t){let i=Mn.peek();if(!i)throw new Error("prism.effect() is called outside of a prism() call.");return i.effect(n,e,t)}function Mg(n,e){if(n===void 0||e===void 0)return!0;let t=n.length;if(t!==e.length)return!0;for(let i=0;i<t;i++)if(n[i]!==e[i])return!0;return!1}function zg(n,e,t){let i=Mn.peek();if(!i)throw new Error("prism.memo() is called outside of a prism() call.");return i.memo(n,e,t)}function vA(n,e){let t=Mn.peek();if(!t)throw new Error("prism.state() is called outside of a prism() call.");return t.state(n,e)}function _A(){if(!Mn.peek())throw new Error("The parent function is called outside of a prism() call.")}function xA(n,e){let t=Mn.peek();if(!t)throw new Error("prism.scope() is called outside of a prism() call.");let i=t.sub(n);Mn.push(i);let r=Ou(e,void 0).value;return Mn.pop(),r}function yA(n,e,t){return zg(n,()=>mi(e),t).getValue()}function bA(){return!!Mn.peek()}function SA(n,e){let t=Mn.peek();if(!t)throw new Error("prism.source() is called outside of a prism() call.");return t.source(n,e)}var mi=n=>new pA(n),kg=class{effect(n,e,t){console.warn("prism.effect() does not run in cold prisms")}memo(n,e,t){return e()}state(n,e){return[e,()=>{}]}ref(n,e){return{current:e}}sub(n){return new kg}source(n,e){return e()}};function MA(n){let e=new kg;Mn.push(e);let t;try{t=n()}catch(i){console.error(i)}finally{Mn.pop()!==e&&console.warn("The Prism hook stack has slipped. This is a bug.")}return t}mi.ref=mA;mi.effect=gA;mi.memo=zg;mi.ensurePrism=_A;mi.state=vA;mi.scope=xA;mi.sub=yA;mi.inPrism=bA;mi.source=SA;var Uu=mi,wg;(function(n){n[n.Dict=0]="Dict",n[n.Array=1]="Array",n[n.Other=2]="Other"})(wg||(wg={}));var rd=n=>Array.isArray(n)?1:nA(n)?0:2,Tg=(n,e,t=rd(n))=>t===0&&typeof e=="string"||t===1&&wA(e)?n[e]:void 0,wA=n=>{let e=typeof n=="number"?n:parseInt(n,10);return!isNaN(e)&&e>=0&&e<1/0&&(e|0)===e},Vg=class{constructor(n,e){this._parent=n,this._path=e,this.children=new Map,this.identityChangeListeners=new Set}addIdentityChangeListener(n){this.identityChangeListeners.add(n)}removeIdentityChangeListener(n){this.identityChangeListeners.delete(n),this._checkForGC()}removeChild(n){this.children.delete(n),this._checkForGC()}getChild(n){return this.children.get(n)}getOrCreateChild(n){let e=this.children.get(n);return e||(e=e=new Vg(this,this._path.concat([n])),this.children.set(n,e)),e}_checkForGC(){this.identityChangeListeners.size>0||this.children.size>0||this._parent&&this._parent.removeChild(rA(this._path))}},Gg=class{constructor(n){this.$$isPointerToPrismProvider=!0,this.pointer=hd({root:this,path:[]}),this.prism=this.pointerToPrism(this.pointer),this._onPointerValueChange=(e,t)=>{let{path:i}=La(e),r=this._getOrCreateScopeForPath(i);return r.identityChangeListeners.add(t),()=>{r.identityChangeListeners.delete(t)}},this._currentState=n,this._rootScope=new Vg(void 0,[])}set(n){let e=this._currentState;this._currentState=n,this._checkUpdates(this._rootScope,e,n)}get(){return this._currentState}getByPointer(n){let e=mo(n)?n:n(this.pointer),t=La(e).path;return this._getIn(t)}_getIn(n){return n.length===0?this.get():X3(this.get(),n)}reduce(n){this.set(n(this.get()))}reduceByPointer(n,e){let t=mo(n)?n:n(this.pointer),i=La(t).path,r=oA(this.get(),i,e);this.set(r)}setByPointer(n,e){this.reduceByPointer(n,()=>e)}_checkUpdates(n,e,t){if(e===t)return;for(let s of n.identityChangeListeners)s(t);if(n.children.size===0)return;let i=rd(e),r=rd(t);if(!(i===2&&i===r))for(let[s,o]of n.children){let a=Tg(e,s,i),l=Tg(t,s,r);this._checkUpdates(o,a,l)}}_getOrCreateScopeForPath(n){let e=this._rootScope;for(let t of n)e=e.getOrCreateChild(t);return e}pointerToPrism(n){let{path:e}=La(n),t=r=>this._onPointerValueChange(n,r),i=()=>this._getIn(e);return Uu(()=>Uu.source(t,i))}},Ag=new WeakMap;function TA(n){return typeof n=="object"&&n!==null&&n.$$isPointerToPrismProvider===!0}var Vu=n=>{let e=zu(n),t=Ag.get(e);if(!t){let i=e.root;if(!TA(i))throw new Error("Cannot run pointerToPrism() on a pointer whose root is not an PointerToPrismProvider");t=i.pointerToPrism(n),Ag.set(e,t)}return t},Hg=n=>mo(n)?Vu(n).getValue():ku(n)?n.getValue():n;function*AA(n){let e;if(mo(n))e=Vu(n);else if(ku(n))e=n;else throw new Error("Only pointers and prisms are supported");let t=0,i=e.onStale(()=>{t++});try{for(;;){let r=t;t=0,yield{value:e.getValue(),ticks:r}}}finally{i()}}var EA=180,Wg=class{constructor(n){this._conf=n,this._ticking=!1,this._dormant=!0,this._numberOfDormantTicks=0,this.__ticks=0,this._scheduledForThisOrNextTick=new Set,this._scheduledForNextTick=new Set,this._timeAtCurrentTick=0}get dormant(){return this._dormant}onThisOrNextTick(n){this._scheduledForThisOrNextTick.add(n),this._dormant&&this._goActive()}onNextTick(n){this._scheduledForNextTick.add(n),this._dormant&&this._goActive()}offThisOrNextTick(n){this._scheduledForThisOrNextTick.delete(n)}offNextTick(n){this._scheduledForNextTick.delete(n)}get time(){return this._ticking?this._timeAtCurrentTick:performance.now()}_goActive(){var n,e;this._dormant&&(this._dormant=!1,(e=(n=this._conf)==null?void 0:n.onActive)==null||e.call(n))}_goDormant(){var n,e;this._dormant||(this._dormant=!0,this._numberOfDormantTicks=0,(e=(n=this._conf)==null?void 0:n.onDormant)==null||e.call(n))}tick(n=performance.now()){if(this.__ticks++,!this._dormant&&this._scheduledForNextTick.size===0&&this._scheduledForThisOrNextTick.size===0&&(this._numberOfDormantTicks++,this._numberOfDormantTicks>=EA)){this._goDormant();return}this._ticking=!0,this._timeAtCurrentTick=n;for(let e of this._scheduledForNextTick)this._scheduledForThisOrNextTick.add(e);this._scheduledForNextTick.clear(),this._tick(0),this._ticking=!1}_tick(n){let e=this.time;if(n>10&&console.warn("_tick() recursing for 10 times"),n>100)throw new Error("Maximum recursion limit for _tick()");let t=this._scheduledForThisOrNextTick;this._scheduledForThisOrNextTick=new Set;for(let i of t)i(e);if(this._scheduledForThisOrNextTick.size>0)return this._tick(n+1)}};function*CA(n){let e;if(mo(n))e=Vu(n);else if(ku(n))e=n;else throw new Error("Only pointers and prisms are supported");let t=new Wg,i=e.onChange(t,r=>{});try{for(;;)t.tick(),yield e.getValue()}finally{i()}}var PA=class{constructor(n){this.$$isPointerToPrismProvider=!0,this._currentPointerBox=new Gg(n),this.pointer=hd({root:this,path:[]})}setPointer(n){this._currentPointerBox.set(n)}pointerToPrism(n){let{path:e}=zu(n);return Uu(()=>{let t=this._currentPointerBox.prism.getValue(),i=e.reduce((r,s)=>r[s],t);return Hg(i)})}}});var d1=Up((Vn,wn)=>{"use strict";var RA=Object.create,Za=Object.defineProperty,IA=Object.defineProperties,DA=Object.getOwnPropertyDescriptor,LA=Object.getOwnPropertyDescriptors,Jv=Object.getOwnPropertyNames,qg=Object.getOwnPropertySymbols,NA=Object.getPrototypeOf,$v=Object.prototype.hasOwnProperty,OA=Object.prototype.propertyIsEnumerable,wd=(n,e,t)=>e in n?Za(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t,Ft=(n,e)=>{for(var t in e||(e={}))$v.call(e,t)&&wd(n,t,e[t]);if(qg)for(var t of qg(e))OA.call(e,t)&&wd(n,t,e[t]);return n},zi=(n,e)=>IA(n,LA(e)),rh=(n,e)=>function(){return e||(0,n[Jv(n)[0]])((e={exports:{}}).exports,e),e.exports},zd=(n,e)=>{for(var t in e)Za(n,t,{get:e[t],enumerable:!0})},Kv=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Jv(e))!$v.call(n,r)&&r!==t&&Za(n,r,{get:()=>e[r],enumerable:!(i=DA(e,r))||i.enumerable});return n},sh=(n,e,t)=>(t=n!=null?RA(NA(n)):{},Kv(e||!n||!n.__esModule?Za(t,"default",{value:n,enumerable:!0}):t,n)),UA=n=>Kv(Za({},"__esModule",{value:!0}),n),Be=(n,e,t)=>(wd(n,typeof e!="symbol"?e+"":e,t),t),FA=rh({"../node_modules/timing-function/lib/UnitBezier.js"(n,e){var t;e.exports=t=(function(){function i(r,s,o,a){this.set(r,s,o,a)}return i.prototype.set=function(r,s,o,a){this._cx=3*r,this._bx=3*(o-r)-this._cx,this._ax=1-this._cx-this._bx,this._cy=3*s,this._by=3*(a-s)-this._cy,this._ay=1-this._cy-this._by},i.epsilon=1e-6,i.prototype._sampleCurveX=function(r){return((this._ax*r+this._bx)*r+this._cx)*r},i.prototype._sampleCurveY=function(r){return((this._ay*r+this._by)*r+this._cy)*r},i.prototype._sampleCurveDerivativeX=function(r){return(3*this._ax*r+2*this._bx)*r+this._cx},i.prototype._solveCurveX=function(r,s){var o,a,l,c,h,u;for(l=void 0,c=void 0,h=void 0,u=void 0,o=void 0,a=void 0,h=r,a=0;a<8;){if(u=this._sampleCurveX(h)-r,Math.abs(u)<s)return h;if(o=this._sampleCurveDerivativeX(h),Math.abs(o)<s)break;h=h-u/o,a++}if(l=0,c=1,h=r,h<l)return l;if(h>c)return c;for(;l<c;){if(u=this._sampleCurveX(h),Math.abs(u-r)<s)return h;r>u?l=h:c=h,h=(c-l)*.5+l}return h},i.prototype.solve=function(r,s){return this._sampleCurveY(this._solveCurveX(r,s))},i.prototype.solveSimple=function(r){return this._sampleCurveY(this._solveCurveX(r,1e-6))},i})()}}),BA=rh({"../node_modules/levenshtein-edit-distance/index.js"(n,e){var t,i;t=[],i=[];function r(s,o,a){var l,c,h,u,f,d,m,v;if(s===o)return 0;if(l=s.length,c=o.length,l===0)return c;if(c===0)return l;for(a&&(s=s.toLowerCase(),o=o.toLowerCase()),m=0;m<l;)i[m]=s.charCodeAt(m),t[m]=++m;for(v=0;v<c;)for(h=o.charCodeAt(v),u=f=v++,m=-1;++m<l;)d=h===i[m]?f:f+1,f=t[m],t[m]=u=f>u?d>u?u+1:d:d>f?f+1:d;return u}e.exports=r}}),zA=rh({"../node_modules/propose/propose.js"(n,e){var t=BA();function i(){var r,s,o,a,l,c=0,h=arguments[0],u=arguments[1],f=u.length,d=arguments[2];d&&(a=d.threshold,l=d.ignoreCase),a===void 0&&(a=0);for(var m=0;m<f;++m)l?s=t(h,u[m],!0):s=t(h,u[m]),s>h.length?r=1-s/u[m].length:r=1-s/h.length,r>c&&(c=r,o=u[m]);return c>=a?o:null}e.exports=i}}),Qv=rh({"../node_modules/fast-deep-equal/index.js"(n,e){"use strict";e.exports=function t(i,r){if(i===r)return!0;if(i&&r&&typeof i=="object"&&typeof r=="object"){if(i.constructor!==r.constructor)return!1;var s,o,a;if(Array.isArray(i)){if(s=i.length,s!=r.length)return!1;for(o=s;o--!==0;)if(!t(i[o],r[o]))return!1;return!0}if(i.constructor===RegExp)return i.source===r.source&&i.flags===r.flags;if(i.valueOf!==Object.prototype.valueOf)return i.valueOf()===r.valueOf();if(i.toString!==Object.prototype.toString)return i.toString()===r.toString();if(a=Object.keys(i),s=a.length,s!==Object.keys(r).length)return!1;for(o=s;o--!==0;)if(!Object.prototype.hasOwnProperty.call(r,a[o]))return!1;for(o=s;o--!==0;){var l=a[o];if(!t(i[l],r[l]))return!1}return!0}return i!==i&&r!==r}}}),e_={};zd(e_,{createRafDriver:()=>sp,getProject:()=>h1,notify:()=>hs,onChange:()=>vp,types:()=>op,val:()=>f1});wn.exports=UA(e_);var t_={};zd(t_,{createRafDriver:()=>sp,getProject:()=>h1,notify:()=>hs,onChange:()=>vp,types:()=>op,val:()=>f1});var kA=Ht(),VA=class{constructor(){Be(this,"atom",new kA.Atom({projects:{}}))}add(n,e){this.atom.setByPointer(t=>t.projects[n],e)}get(n){return this.atom.get().projects[n]}has(n){return!!this.get(n)}},GA=new VA,kd=GA,n_=new WeakMap;function dt(n){return n_.get(n)}function Ja(n,e){n_.set(n,e)}var fd=[],HA=Array.isArray,Fi=HA,WA=typeof global=="object"&&global&&global.Object===Object&&global,i_=WA,XA=typeof self=="object"&&self&&self.Object===Object&&self,qA=i_||XA||Function("return this")(),vi=qA,jA=vi.Symbol,Bi=jA,r_=Object.prototype,YA=r_.hasOwnProperty,ZA=r_.toString,Fa=Bi?Bi.toStringTag:void 0;function JA(n){var e=YA.call(n,Fa),t=n[Fa];try{n[Fa]=void 0;var i=!0}catch{}var r=ZA.call(n);return i&&(e?n[Fa]=t:delete n[Fa]),r}var $A=JA,KA=Object.prototype,QA=KA.toString;function eE(n){return QA.call(n)}var tE=eE,nE="[object Null]",iE="[object Undefined]",jg=Bi?Bi.toStringTag:void 0;function rE(n){return n==null?n===void 0?iE:nE:jg&&jg in Object(n)?$A(n):tE(n)}var ps=rE;function sE(n){return n!=null&&typeof n=="object"}var rr=sE,oE="[object Symbol]";function aE(n){return typeof n=="symbol"||rr(n)&&ps(n)==oE}var oh=aE,lE=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,cE=/^\w*$/;function uE(n,e){if(Fi(n))return!1;var t=typeof n;return t=="number"||t=="symbol"||t=="boolean"||n==null||oh(n)?!0:cE.test(n)||!lE.test(n)||e!=null&&n in Object(e)}var Vd=uE;function hE(n){var e=typeof n;return n!=null&&(e=="object"||e=="function")}var gi=hE,fE="[object AsyncFunction]",dE="[object Function]",pE="[object GeneratorFunction]",mE="[object Proxy]";function gE(n){if(!gi(n))return!1;var e=ps(n);return e==dE||e==pE||e==fE||e==mE}var s_=gE,vE=vi["__core-js_shared__"],dd=vE,Yg=(function(){var n=/[^.]+$/.exec(dd&&dd.keys&&dd.keys.IE_PROTO||"");return n?"Symbol(src)_1."+n:""})();function _E(n){return!!Yg&&Yg in n}var xE=_E,yE=Function.prototype,bE=yE.toString;function SE(n){if(n!=null){try{return bE.call(n)}catch{}try{return n+""}catch{}}return""}var ms=SE,ME=/[\\^$.*+?()[\]{}|]/g,wE=/^\[object .+?Constructor\]$/,TE=Function.prototype,AE=Object.prototype,EE=TE.toString,CE=AE.hasOwnProperty,PE=RegExp("^"+EE.call(CE).replace(ME,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?")+"$");function RE(n){if(!gi(n)||xE(n))return!1;var e=s_(n)?PE:wE;return e.test(ms(n))}var IE=RE;function DE(n,e){return n?.[e]}var LE=DE;function NE(n,e){var t=LE(n,e);return IE(t)?t:void 0}var gs=NE,OE=gs(Object,"create"),Ha=OE;function UE(){this.__data__=Ha?Ha(null):{},this.size=0}var FE=UE;function BE(n){var e=this.has(n)&&delete this.__data__[n];return this.size-=e?1:0,e}var zE=BE,kE="__lodash_hash_undefined__",VE=Object.prototype,GE=VE.hasOwnProperty;function HE(n){var e=this.__data__;if(Ha){var t=e[n];return t===kE?void 0:t}return GE.call(e,n)?e[n]:void 0}var WE=HE,XE=Object.prototype,qE=XE.hasOwnProperty;function jE(n){var e=this.__data__;return Ha?e[n]!==void 0:qE.call(e,n)}var YE=jE,ZE="__lodash_hash_undefined__";function JE(n,e){var t=this.__data__;return this.size+=this.has(n)?0:1,t[n]=Ha&&e===void 0?ZE:e,this}var $E=JE;function Mo(n){var e=-1,t=n==null?0:n.length;for(this.clear();++e<t;){var i=n[e];this.set(i[0],i[1])}}Mo.prototype.clear=FE;Mo.prototype.delete=zE;Mo.prototype.get=WE;Mo.prototype.has=YE;Mo.prototype.set=$E;var Zg=Mo;function KE(){this.__data__=[],this.size=0}var QE=KE;function eC(n,e){return n===e||n!==n&&e!==e}var Gd=eC;function tC(n,e){for(var t=n.length;t--;)if(Gd(n[t][0],e))return t;return-1}var ah=tC,nC=Array.prototype,iC=nC.splice;function rC(n){var e=this.__data__,t=ah(e,n);if(t<0)return!1;var i=e.length-1;return t==i?e.pop():iC.call(e,t,1),--this.size,!0}var sC=rC;function oC(n){var e=this.__data__,t=ah(e,n);return t<0?void 0:e[t][1]}var aC=oC;function lC(n){return ah(this.__data__,n)>-1}var cC=lC;function uC(n,e){var t=this.__data__,i=ah(t,n);return i<0?(++this.size,t.push([n,e])):t[i][1]=e,this}var hC=uC;function wo(n){var e=-1,t=n==null?0:n.length;for(this.clear();++e<t;){var i=n[e];this.set(i[0],i[1])}}wo.prototype.clear=QE;wo.prototype.delete=sC;wo.prototype.get=aC;wo.prototype.has=cC;wo.prototype.set=hC;var lh=wo,fC=gs(vi,"Map"),Wa=fC;function dC(){this.size=0,this.__data__={hash:new Zg,map:new(Wa||lh),string:new Zg}}var pC=dC;function mC(n){var e=typeof n;return e=="string"||e=="number"||e=="symbol"||e=="boolean"?n!=="__proto__":n===null}var gC=mC;function vC(n,e){var t=n.__data__;return gC(e)?t[typeof e=="string"?"string":"hash"]:t.map}var ch=vC;function _C(n){var e=ch(this,n).delete(n);return this.size-=e?1:0,e}var xC=_C;function yC(n){return ch(this,n).get(n)}var bC=yC;function SC(n){return ch(this,n).has(n)}var MC=SC;function wC(n,e){var t=ch(this,n),i=t.size;return t.set(n,e),this.size+=t.size==i?0:1,this}var TC=wC;function To(n){var e=-1,t=n==null?0:n.length;for(this.clear();++e<t;){var i=n[e];this.set(i[0],i[1])}}To.prototype.clear=pC;To.prototype.delete=xC;To.prototype.get=bC;To.prototype.has=MC;To.prototype.set=TC;var uh=To,AC="Expected a function";function Hd(n,e){if(typeof n!="function"||e!=null&&typeof e!="function")throw new TypeError(AC);var t=function(){var i=arguments,r=e?e.apply(this,i):i[0],s=t.cache;if(s.has(r))return s.get(r);var o=n.apply(this,i);return t.cache=s.set(r,o)||s,o};return t.cache=new(Hd.Cache||uh),t}Hd.Cache=uh;var EC=Hd,CC=500;function PC(n){var e=EC(n,function(i){return t.size===CC&&t.clear(),i}),t=e.cache;return e}var RC=PC,IC=/[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,DC=/\\(\\)?/g,LC=RC(function(n){var e=[];return n.charCodeAt(0)===46&&e.push(""),n.replace(IC,function(t,i,r,s){e.push(r?s.replace(DC,"$1"):i||t)}),e}),NC=LC;function OC(n,e){for(var t=-1,i=n==null?0:n.length,r=Array(i);++t<i;)r[t]=e(n[t],t,n);return r}var UC=OC,FC=1/0,Jg=Bi?Bi.prototype:void 0,$g=Jg?Jg.toString:void 0;function o_(n){if(typeof n=="string")return n;if(Fi(n))return UC(n,o_)+"";if(oh(n))return $g?$g.call(n):"";var e=n+"";return e=="0"&&1/n==-FC?"-0":e}var a_=o_;function BC(n){return n==null?"":a_(n)}var l_=BC;function zC(n,e){return Fi(n)?n:Vd(n,e)?[n]:NC(l_(n))}var hh=zC,kC=1/0;function VC(n){if(typeof n=="string"||oh(n))return n;var e=n+"";return e=="0"&&1/n==-kC?"-0":e}var Ao=VC;function GC(n,e){e=hh(e,n);for(var t=0,i=e.length;n!=null&&t<i;)n=n[Ao(e[t++])];return t&&t==i?n:void 0}var Wd=GC;function HC(n,e,t){var i=n==null?void 0:Wd(n,e);return i===void 0?t:i}var c_=HC;function Kg(n,e){return e.length===0?n:c_(n,e)}var Xd=class{constructor(){Be(this,"_values",{})}get(n,e){if(this.has(n))return this._values[n];{let t=e();return this._values[n]=t,t}}has(n){return this._values.hasOwnProperty(n)}},mn=Ht(),WC=(function(){try{var n=gs(Object,"defineProperty");return n({},"",{}),n}catch{}})(),Qg=WC;function XC(n,e,t){e=="__proto__"&&Qg?Qg(n,e,{configurable:!0,enumerable:!0,value:t,writable:!0}):n[e]=t}var qd=XC,qC=Object.prototype,jC=qC.hasOwnProperty;function YC(n,e,t){var i=n[e];(!(jC.call(n,e)&&Gd(i,t))||t===void 0&&!(e in n))&&qd(n,e,t)}var jd=YC,ZC=9007199254740991,JC=/^(?:0|[1-9]\d*)$/;function $C(n,e){var t=typeof n;return e=e??ZC,!!e&&(t=="number"||t!="symbol"&&JC.test(n))&&n>-1&&n%1==0&&n<e}var Yd=$C;function KC(n,e,t,i){if(!gi(n))return n;e=hh(e,n);for(var r=-1,s=e.length,o=s-1,a=n;a!=null&&++r<s;){var l=Ao(e[r]),c=t;if(l==="__proto__"||l==="constructor"||l==="prototype")return n;if(r!=o){var h=a[l];c=i?i(h,l,a):void 0,c===void 0&&(c=gi(h)?h:Yd(e[r+1])?[]:{})}jd(a,l,c),a=a[l]}return n}var QC=KC;function eP(n,e,t){return n==null?n:QC(n,e,t)}var tP=eP,pd=new WeakMap;function nP(n){return Zd(n)}function Zd(n){if(pd.has(n))return pd.get(n);let e=n.type==="compound"?rP(n):n.type==="enum"?iP(n):n.default;return pd.set(n,e),e}function iP(n){let e={$case:n.defaultCase};for(let[t,i]of Object.entries(n.cases))e[t]=Zd(i);return e}function rP(n){let e={};for(let[t,i]of Object.entries(n.props))e[t]=Zd(i);return e}var kn=Ht(),sP=sh(FA());function oP(n,e,t){return(0,kn.prism)(()=>{let i=(0,kn.val)(e);return kn.prism.memo("driver",()=>i?i.type==="BasicKeyframedTrack"?aP(n,i,t):(n.logger.error("Track type not yet supported."),(0,kn.prism)(()=>{})):(0,kn.prism)(()=>{}),[i]).getValue()})}function aP(n,e,t){return(0,kn.prism)(()=>{let i=kn.prism.ref("state",{started:!1}),r=i.current,s=t.getValue();return(!r.started||s<r.validFrom||r.validTo<=s)&&(i.current=r=lP(n,t,e)),r.der.getValue()})}var u_=(0,kn.prism)(()=>{});function lP(n,e,t){let i=e.getValue();if(t.keyframes.length===0)return{started:!0,validFrom:-1/0,validTo:1/0,der:u_};let r=0;for(;;){let s=t.keyframes[r];if(!s)return ss.error;let o=r===t.keyframes.length-1;if(i<s.position)return r===0?ss.beforeFirstKeyframe(s):ss.error;if(s.position===i)return o?ss.lastKeyframe(s):ss.between(s,t.keyframes[r+1],e);if(r===t.keyframes.length-1)return ss.lastKeyframe(s);{let a=r+1;if(t.keyframes[a].position<=i){r=a;continue}else return ss.between(s,t.keyframes[r+1],e)}}}var ss={beforeFirstKeyframe(n){return{started:!0,validFrom:-1/0,validTo:n.position,der:(0,kn.prism)(()=>({left:n.value,progression:0}))}},lastKeyframe(n){return{started:!0,validFrom:n.position,validTo:1/0,der:(0,kn.prism)(()=>({left:n.value,progression:0}))}},between(n,e,t){if(!n.connectedRight)return{started:!0,validFrom:n.position,validTo:e.position,der:(0,kn.prism)(()=>({left:n.value,progression:0}))};let i=s=>(s-n.position)/(e.position-n.position);if(!n.type||n.type==="bezier"){let s=new sP.default(n.handles[2],n.handles[3],e.handles[0],e.handles[1]),o=(0,kn.prism)(()=>{let a=i(t.getValue()),l=s.solveSimple(a);return{left:n.value,right:e.value,progression:l}});return{started:!0,validFrom:n.position,validTo:e.position,der:o}}let r=(0,kn.prism)(()=>{let s=i(t.getValue()),o=Math.floor(s);return{left:n.value,right:e.value,progression:o}});return{started:!0,validFrom:n.position,validTo:e.position,der:r}},error:{started:!0,validFrom:-1/0,validTo:1/0,der:u_}};function Wu(n,e,t){let r=t.get(n);if(r&&r.override===e)return r.merged;let s=Ft({},n);for(let o of Object.keys(e)){let a=e[o],l=n[o];s[o]=typeof a=="object"&&typeof l=="object"?Wu(l,a,t):a===void 0?l:a}return t.set(n,{override:e,merged:s}),s}function Ba(n,e){let t=n;for(let i of e)t=t[i];return t}var ev=Ht(),cP=(n,e)=>{let t=ev.prism.memo(n,()=>new ev.Atom(e),[]);return t.set(e),t},Tt=Ht(),tv=Ht(),uP=/\s/;function hP(n){for(var e=n.length;e--&&uP.test(n.charAt(e)););return e}var fP=hP,dP=/^\s+/;function pP(n){return n&&n.slice(0,fP(n)+1).replace(dP,"")}var mP=pP,nv=NaN,gP=/^[-+]0x[0-9a-f]+$/i,vP=/^0b[01]+$/i,_P=/^0o[0-7]+$/i,xP=parseInt;function yP(n){if(typeof n=="number")return n;if(oh(n))return nv;if(gi(n)){var e=typeof n.valueOf=="function"?n.valueOf():n;n=gi(e)?e+"":e}if(typeof n!="string")return n===0?n:+n;n=mP(n);var t=vP.test(n);return t||_P.test(n)?xP(n.slice(2),t?2:8):gP.test(n)?nv:+n}var yo=yP,iv=1/0,bP=17976931348623157e292;function SP(n){if(!n)return n===0?n:0;if(n=yo(n),n===iv||n===-iv){var e=n<0?-1:1;return e*bP}return n===n?n:0}var MP=SP;function wP(n){var e=MP(n),t=e%1;return e===e?t?e-t:e:0}var h_=wP;function TP(n){return n}var AP=TP,EP=gs(vi,"WeakMap"),Td=EP,rv=Object.create,CP=(function(){function n(){}return function(e){if(!gi(e))return{};if(rv)return rv(e);n.prototype=e;var t=new n;return n.prototype=void 0,t}})(),PP=CP;function RP(n,e){var t=-1,i=n.length;for(e||(e=Array(i));++t<i;)e[t]=n[t];return e}var IP=RP;function DP(n,e){for(var t=-1,i=n==null?0:n.length;++t<i&&e(n[t],t,n)!==!1;);return n}var LP=DP;function NP(n,e,t,i){var r=!t;t||(t={});for(var s=-1,o=e.length;++s<o;){var a=e[s],l=i?i(t[a],n[a],a,t,n):void 0;l===void 0&&(l=n[a]),r?qd(t,a,l):jd(t,a,l)}return t}var fh=NP,OP=9007199254740991;function UP(n){return typeof n=="number"&&n>-1&&n%1==0&&n<=OP}var Jd=UP;function FP(n){return n!=null&&Jd(n.length)&&!s_(n)}var f_=FP,BP=Object.prototype;function zP(n){var e=n&&n.constructor,t=typeof e=="function"&&e.prototype||BP;return n===t}var $d=zP;function kP(n,e){for(var t=-1,i=Array(n);++t<n;)i[t]=e(t);return i}var VP=kP,GP="[object Arguments]";function HP(n){return rr(n)&&ps(n)==GP}var sv=HP,d_=Object.prototype,WP=d_.hasOwnProperty,XP=d_.propertyIsEnumerable,qP=sv((function(){return arguments})())?sv:function(n){return rr(n)&&WP.call(n,"callee")&&!XP.call(n,"callee")},p_=qP;function jP(){return!1}var YP=jP,m_=typeof Vn=="object"&&Vn&&!Vn.nodeType&&Vn,ov=m_&&typeof wn=="object"&&wn&&!wn.nodeType&&wn,ZP=ov&&ov.exports===m_,av=ZP?vi.Buffer:void 0,JP=av?av.isBuffer:void 0,$P=JP||YP,Ju=$P,KP="[object Arguments]",QP="[object Array]",eR="[object Boolean]",tR="[object Date]",nR="[object Error]",iR="[object Function]",rR="[object Map]",sR="[object Number]",oR="[object Object]",aR="[object RegExp]",lR="[object Set]",cR="[object String]",uR="[object WeakMap]",hR="[object ArrayBuffer]",fR="[object DataView]",dR="[object Float32Array]",pR="[object Float64Array]",mR="[object Int8Array]",gR="[object Int16Array]",vR="[object Int32Array]",_R="[object Uint8Array]",xR="[object Uint8ClampedArray]",yR="[object Uint16Array]",bR="[object Uint32Array]",At={};At[dR]=At[pR]=At[mR]=At[gR]=At[vR]=At[_R]=At[xR]=At[yR]=At[bR]=!0;At[KP]=At[QP]=At[hR]=At[eR]=At[fR]=At[tR]=At[nR]=At[iR]=At[rR]=At[sR]=At[oR]=At[aR]=At[lR]=At[cR]=At[uR]=!1;function SR(n){return rr(n)&&Jd(n.length)&&!!At[ps(n)]}var MR=SR;function wR(n){return function(e){return n(e)}}var Kd=wR,g_=typeof Vn=="object"&&Vn&&!Vn.nodeType&&Vn,Va=g_&&typeof wn=="object"&&wn&&!wn.nodeType&&wn,TR=Va&&Va.exports===g_,md=TR&&i_.process,AR=(function(){try{var n=Va&&Va.require&&Va.require("util").types;return n||md&&md.binding&&md.binding("util")}catch{}})(),bo=AR,lv=bo&&bo.isTypedArray,ER=lv?Kd(lv):MR,v_=ER,CR=Object.prototype,PR=CR.hasOwnProperty;function RR(n,e){var t=Fi(n),i=!t&&p_(n),r=!t&&!i&&Ju(n),s=!t&&!i&&!r&&v_(n),o=t||i||r||s,a=o?VP(n.length,String):[],l=a.length;for(var c in n)(e||PR.call(n,c))&&!(o&&(c=="length"||r&&(c=="offset"||c=="parent")||s&&(c=="buffer"||c=="byteLength"||c=="byteOffset")||Yd(c,l)))&&a.push(c);return a}var __=RR;function IR(n,e){return function(t){return n(e(t))}}var x_=IR,DR=x_(Object.keys,Object),LR=DR,NR=Object.prototype,OR=NR.hasOwnProperty;function UR(n){if(!$d(n))return LR(n);var e=[];for(var t in Object(n))OR.call(n,t)&&t!="constructor"&&e.push(t);return e}var FR=UR;function BR(n){return f_(n)?__(n):FR(n)}var $a=BR;function zR(n){var e=[];if(n!=null)for(var t in Object(n))e.push(t);return e}var kR=zR,VR=Object.prototype,GR=VR.hasOwnProperty;function HR(n){if(!gi(n))return kR(n);var e=$d(n),t=[];for(var i in n)i=="constructor"&&(e||!GR.call(n,i))||t.push(i);return t}var WR=HR;function XR(n){return f_(n)?__(n,!0):WR(n)}var Qd=XR;function qR(n,e){for(var t=-1,i=e.length,r=n.length;++t<i;)n[r+t]=e[t];return n}var y_=qR,jR=x_(Object.getPrototypeOf,Object),ep=jR,YR="[object Object]",ZR=Function.prototype,JR=Object.prototype,b_=ZR.toString,$R=JR.hasOwnProperty,KR=b_.call(Object);function QR(n){if(!rr(n)||ps(n)!=YR)return!1;var e=ep(n);if(e===null)return!0;var t=$R.call(e,"constructor")&&e.constructor;return typeof t=="function"&&t instanceof t&&b_.call(t)==KR}var eI=QR;function tI(n,e,t){var i=-1,r=n.length;e<0&&(e=-e>r?0:r+e),t=t>r?r:t,t<0&&(t+=r),r=e>t?0:t-e>>>0,e>>>=0;for(var s=Array(r);++i<r;)s[i]=n[i+e];return s}var S_=tI;function nI(n,e,t){var i=n.length;return t=t===void 0?i:t,!e&&t>=i?n:S_(n,e,t)}var iI=nI,rI="\\ud800-\\udfff",sI="\\u0300-\\u036f",oI="\\ufe20-\\ufe2f",aI="\\u20d0-\\u20ff",lI=sI+oI+aI,cI="\\ufe0e\\ufe0f",uI="\\u200d",hI=RegExp("["+uI+rI+lI+cI+"]");function fI(n){return hI.test(n)}var tp=fI;function dI(n){return n.split("")}var pI=dI,M_="\\ud800-\\udfff",mI="\\u0300-\\u036f",gI="\\ufe20-\\ufe2f",vI="\\u20d0-\\u20ff",_I=mI+gI+vI,xI="\\ufe0e\\ufe0f",yI="["+M_+"]",Ad="["+_I+"]",Ed="\\ud83c[\\udffb-\\udfff]",bI="(?:"+Ad+"|"+Ed+")",w_="[^"+M_+"]",T_="(?:\\ud83c[\\udde6-\\uddff]){2}",A_="[\\ud800-\\udbff][\\udc00-\\udfff]",SI="\\u200d",E_=bI+"?",C_="["+xI+"]?",MI="(?:"+SI+"(?:"+[w_,T_,A_].join("|")+")"+C_+E_+")*",wI=C_+E_+MI,TI="(?:"+[w_+Ad+"?",Ad,T_,A_,yI].join("|")+")",AI=RegExp(Ed+"(?="+Ed+")|"+TI+wI,"g");function EI(n){return n.match(AI)||[]}var CI=EI;function PI(n){return tp(n)?CI(n):pI(n)}var RI=PI;function II(n,e,t){return n===n&&(t!==void 0&&(n=n<=t?n:t),e!==void 0&&(n=n>=e?n:e)),n}var DI=II;function LI(n,e,t){return t===void 0&&(t=e,e=void 0),t!==void 0&&(t=yo(t),t=t===t?t:0),e!==void 0&&(e=yo(e),e=e===e?e:0),DI(yo(n),e,t)}var P_=LI;function NI(){this.__data__=new lh,this.size=0}var OI=NI;function UI(n){var e=this.__data__,t=e.delete(n);return this.size=e.size,t}var FI=UI;function BI(n){return this.__data__.get(n)}var zI=BI;function kI(n){return this.__data__.has(n)}var VI=kI,GI=200;function HI(n,e){var t=this.__data__;if(t instanceof lh){var i=t.__data__;if(!Wa||i.length<GI-1)return i.push([n,e]),this.size=++t.size,this;t=this.__data__=new uh(i)}return t.set(n,e),this.size=t.size,this}var WI=HI;function Eo(n){var e=this.__data__=new lh(n);this.size=e.size}Eo.prototype.clear=OI;Eo.prototype.delete=FI;Eo.prototype.get=zI;Eo.prototype.has=VI;Eo.prototype.set=WI;var Ga=Eo;function XI(n,e){return n&&fh(e,$a(e),n)}var qI=XI;function jI(n,e){return n&&fh(e,Qd(e),n)}var YI=jI,R_=typeof Vn=="object"&&Vn&&!Vn.nodeType&&Vn,cv=R_&&typeof wn=="object"&&wn&&!wn.nodeType&&wn,ZI=cv&&cv.exports===R_,uv=ZI?vi.Buffer:void 0,hv=uv?uv.allocUnsafe:void 0;function JI(n,e){if(e)return n.slice();var t=n.length,i=hv?hv(t):new n.constructor(t);return n.copy(i),i}var $I=JI;function KI(n,e){for(var t=-1,i=n==null?0:n.length,r=0,s=[];++t<i;){var o=n[t];e(o,t,n)&&(s[r++]=o)}return s}var QI=KI;function e4(){return[]}var I_=e4,t4=Object.prototype,n4=t4.propertyIsEnumerable,fv=Object.getOwnPropertySymbols,i4=fv?function(n){return n==null?[]:(n=Object(n),QI(fv(n),function(e){return n4.call(n,e)}))}:I_,np=i4;function r4(n,e){return fh(n,np(n),e)}var s4=r4,o4=Object.getOwnPropertySymbols,a4=o4?function(n){for(var e=[];n;)y_(e,np(n)),n=ep(n);return e}:I_,D_=a4;function l4(n,e){return fh(n,D_(n),e)}var c4=l4;function u4(n,e,t){var i=e(n);return Fi(n)?i:y_(i,t(n))}var L_=u4;function h4(n){return L_(n,$a,np)}var Cd=h4;function f4(n){return L_(n,Qd,D_)}var d4=f4,p4=gs(vi,"DataView"),Pd=p4,m4=gs(vi,"Promise"),Rd=m4,g4=gs(vi,"Set"),Id=g4,dv="[object Map]",v4="[object Object]",pv="[object Promise]",mv="[object Set]",gv="[object WeakMap]",vv="[object DataView]",_4=ms(Pd),x4=ms(Wa),y4=ms(Rd),b4=ms(Id),S4=ms(Td),as=ps;(Pd&&as(new Pd(new ArrayBuffer(1)))!=vv||Wa&&as(new Wa)!=dv||Rd&&as(Rd.resolve())!=pv||Id&&as(new Id)!=mv||Td&&as(new Td)!=gv)&&(as=function(n){var e=ps(n),t=e==v4?n.constructor:void 0,i=t?ms(t):"";if(i)switch(i){case _4:return vv;case x4:return dv;case y4:return pv;case b4:return mv;case S4:return gv}return e});var Xa=as,M4=Object.prototype,w4=M4.hasOwnProperty;function T4(n){var e=n.length,t=new n.constructor(e);return e&&typeof n[0]=="string"&&w4.call(n,"index")&&(t.index=n.index,t.input=n.input),t}var A4=T4,E4=vi.Uint8Array,$u=E4;function C4(n){var e=new n.constructor(n.byteLength);return new $u(e).set(new $u(n)),e}var ip=C4;function P4(n,e){var t=e?ip(n.buffer):n.buffer;return new n.constructor(t,n.byteOffset,n.byteLength)}var R4=P4,I4=/\w*$/;function D4(n){var e=new n.constructor(n.source,I4.exec(n));return e.lastIndex=n.lastIndex,e}var L4=D4,_v=Bi?Bi.prototype:void 0,xv=_v?_v.valueOf:void 0;function N4(n){return xv?Object(xv.call(n)):{}}var O4=N4;function U4(n,e){var t=e?ip(n.buffer):n.buffer;return new n.constructor(t,n.byteOffset,n.length)}var F4=U4,B4="[object Boolean]",z4="[object Date]",k4="[object Map]",V4="[object Number]",G4="[object RegExp]",H4="[object Set]",W4="[object String]",X4="[object Symbol]",q4="[object ArrayBuffer]",j4="[object DataView]",Y4="[object Float32Array]",Z4="[object Float64Array]",J4="[object Int8Array]",$4="[object Int16Array]",K4="[object Int32Array]",Q4="[object Uint8Array]",e5="[object Uint8ClampedArray]",t5="[object Uint16Array]",n5="[object Uint32Array]";function i5(n,e,t){var i=n.constructor;switch(e){case q4:return ip(n);case B4:case z4:return new i(+n);case j4:return R4(n,t);case Y4:case Z4:case J4:case $4:case K4:case Q4:case e5:case t5:case n5:return F4(n,t);case k4:return new i;case V4:case W4:return new i(n);case G4:return L4(n);case H4:return new i;case X4:return O4(n)}}var r5=i5;function s5(n){return typeof n.constructor=="function"&&!$d(n)?PP(ep(n)):{}}var o5=s5,a5="[object Map]";function l5(n){return rr(n)&&Xa(n)==a5}var c5=l5,yv=bo&&bo.isMap,u5=yv?Kd(yv):c5,h5=u5,f5="[object Set]";function d5(n){return rr(n)&&Xa(n)==f5}var p5=d5,bv=bo&&bo.isSet,m5=bv?Kd(bv):p5,g5=m5,v5=1,_5=2,x5=4,N_="[object Arguments]",y5="[object Array]",b5="[object Boolean]",S5="[object Date]",M5="[object Error]",O_="[object Function]",w5="[object GeneratorFunction]",T5="[object Map]",A5="[object Number]",U_="[object Object]",E5="[object RegExp]",C5="[object Set]",P5="[object String]",R5="[object Symbol]",I5="[object WeakMap]",D5="[object ArrayBuffer]",L5="[object DataView]",N5="[object Float32Array]",O5="[object Float64Array]",U5="[object Int8Array]",F5="[object Int16Array]",B5="[object Int32Array]",z5="[object Uint8Array]",k5="[object Uint8ClampedArray]",V5="[object Uint16Array]",G5="[object Uint32Array]",xt={};xt[N_]=xt[y5]=xt[D5]=xt[L5]=xt[b5]=xt[S5]=xt[N5]=xt[O5]=xt[U5]=xt[F5]=xt[B5]=xt[T5]=xt[A5]=xt[U_]=xt[E5]=xt[C5]=xt[P5]=xt[R5]=xt[z5]=xt[k5]=xt[V5]=xt[G5]=!0;xt[M5]=xt[O_]=xt[I5]=!1;function Xu(n,e,t,i,r,s){var o,a=e&v5,l=e&_5,c=e&x5;if(t&&(o=r?t(n,i,r,s):t(n)),o!==void 0)return o;if(!gi(n))return n;var h=Fi(n);if(h){if(o=A4(n),!a)return IP(n,o)}else{var u=Xa(n),f=u==O_||u==w5;if(Ju(n))return $I(n,a);if(u==U_||u==N_||f&&!r){if(o=l||f?{}:o5(n),!a)return l?c4(n,YI(o,n)):s4(n,qI(o,n))}else{if(!xt[u])return r?n:{};o=r5(n,u,a)}}s||(s=new Ga);var d=s.get(n);if(d)return d;s.set(n,o),g5(n)?n.forEach(function(g){o.add(Xu(g,e,t,g,n,s))}):h5(n)&&n.forEach(function(g,p){o.set(p,Xu(g,e,t,p,n,s))});var m=c?l?d4:Cd:l?Qd:$a,v=h?void 0:m(n);return LP(v||n,function(g,p){v&&(p=g,g=n[p]),jd(o,p,Xu(g,e,t,p,n,s))}),o}var H5=Xu,W5=1,X5=4;function q5(n){return H5(n,W5|X5)}var j5=q5,Y5="__lodash_hash_undefined__";function Z5(n){return this.__data__.set(n,Y5),this}var J5=Z5;function $5(n){return this.__data__.has(n)}var K5=$5;function Ku(n){var e=-1,t=n==null?0:n.length;for(this.__data__=new uh;++e<t;)this.add(n[e])}Ku.prototype.add=Ku.prototype.push=J5;Ku.prototype.has=K5;var Q5=Ku;function eD(n,e){for(var t=-1,i=n==null?0:n.length;++t<i;)if(e(n[t],t,n))return!0;return!1}var tD=eD;function nD(n,e){return n.has(e)}var iD=nD,rD=1,sD=2;function oD(n,e,t,i,r,s){var o=t&rD,a=n.length,l=e.length;if(a!=l&&!(o&&l>a))return!1;var c=s.get(n),h=s.get(e);if(c&&h)return c==e&&h==n;var u=-1,f=!0,d=t&sD?new Q5:void 0;for(s.set(n,e),s.set(e,n);++u<a;){var m=n[u],v=e[u];if(i)var g=o?i(v,m,u,e,n,s):i(m,v,u,n,e,s);if(g!==void 0){if(g)continue;f=!1;break}if(d){if(!tD(e,function(p,x){if(!iD(d,x)&&(m===p||r(m,p,t,i,s)))return d.push(x)})){f=!1;break}}else if(!(m===v||r(m,v,t,i,s))){f=!1;break}}return s.delete(n),s.delete(e),f}var F_=oD;function aD(n){var e=-1,t=Array(n.size);return n.forEach(function(i,r){t[++e]=[r,i]}),t}var lD=aD;function cD(n){var e=-1,t=Array(n.size);return n.forEach(function(i){t[++e]=i}),t}var uD=cD,hD=1,fD=2,dD="[object Boolean]",pD="[object Date]",mD="[object Error]",gD="[object Map]",vD="[object Number]",_D="[object RegExp]",xD="[object Set]",yD="[object String]",bD="[object Symbol]",SD="[object ArrayBuffer]",MD="[object DataView]",Sv=Bi?Bi.prototype:void 0,gd=Sv?Sv.valueOf:void 0;function wD(n,e,t,i,r,s,o){switch(t){case MD:if(n.byteLength!=e.byteLength||n.byteOffset!=e.byteOffset)return!1;n=n.buffer,e=e.buffer;case SD:return!(n.byteLength!=e.byteLength||!s(new $u(n),new $u(e)));case dD:case pD:case vD:return Gd(+n,+e);case mD:return n.name==e.name&&n.message==e.message;case _D:case yD:return n==e+"";case gD:var a=lD;case xD:var l=i&hD;if(a||(a=uD),n.size!=e.size&&!l)return!1;var c=o.get(n);if(c)return c==e;i|=fD,o.set(n,e);var h=F_(a(n),a(e),i,r,s,o);return o.delete(n),h;case bD:if(gd)return gd.call(n)==gd.call(e)}return!1}var TD=wD,AD=1,ED=Object.prototype,CD=ED.hasOwnProperty;function PD(n,e,t,i,r,s){var o=t&AD,a=Cd(n),l=a.length,c=Cd(e),h=c.length;if(l!=h&&!o)return!1;for(var u=l;u--;){var f=a[u];if(!(o?f in e:CD.call(e,f)))return!1}var d=s.get(n),m=s.get(e);if(d&&m)return d==e&&m==n;var v=!0;s.set(n,e),s.set(e,n);for(var g=o;++u<l;){f=a[u];var p=n[f],x=e[f];if(i)var b=o?i(x,p,f,e,n,s):i(p,x,f,n,e,s);if(!(b===void 0?p===x||r(p,x,t,i,s):b)){v=!1;break}g||(g=f=="constructor")}if(v&&!g){var M=n.constructor,A=e.constructor;M!=A&&"constructor"in n&&"constructor"in e&&!(typeof M=="function"&&M instanceof M&&typeof A=="function"&&A instanceof A)&&(v=!1)}return s.delete(n),s.delete(e),v}var RD=PD,ID=1,Mv="[object Arguments]",wv="[object Array]",Gu="[object Object]",DD=Object.prototype,Tv=DD.hasOwnProperty;function LD(n,e,t,i,r,s){var o=Fi(n),a=Fi(e),l=o?wv:Xa(n),c=a?wv:Xa(e);l=l==Mv?Gu:l,c=c==Mv?Gu:c;var h=l==Gu,u=c==Gu,f=l==c;if(f&&Ju(n)){if(!Ju(e))return!1;o=!0,h=!1}if(f&&!h)return s||(s=new Ga),o||v_(n)?F_(n,e,t,i,r,s):TD(n,e,l,t,i,r,s);if(!(t&ID)){var d=h&&Tv.call(n,"__wrapped__"),m=u&&Tv.call(e,"__wrapped__");if(d||m){var v=d?n.value():n,g=m?e.value():e;return s||(s=new Ga),r(v,g,t,i,s)}}return f?(s||(s=new Ga),RD(n,e,t,i,r,s)):!1}var ND=LD;function B_(n,e,t,i,r){return n===e?!0:n==null||e==null||!rr(n)&&!rr(e)?n!==n&&e!==e:ND(n,e,t,i,B_,r)}var z_=B_,OD=1,UD=2;function FD(n,e,t,i){var r=t.length,s=r,o=!i;if(n==null)return!s;for(n=Object(n);r--;){var a=t[r];if(o&&a[2]?a[1]!==n[a[0]]:!(a[0]in n))return!1}for(;++r<s;){a=t[r];var l=a[0],c=n[l],h=a[1];if(o&&a[2]){if(c===void 0&&!(l in n))return!1}else{var u=new Ga;if(i)var f=i(c,h,l,n,e,u);if(!(f===void 0?z_(h,c,OD|UD,i,u):f))return!1}}return!0}var BD=FD;function zD(n){return n===n&&!gi(n)}var k_=zD;function kD(n){for(var e=$a(n),t=e.length;t--;){var i=e[t],r=n[i];e[t]=[i,r,k_(r)]}return e}var VD=kD;function GD(n,e){return function(t){return t==null?!1:t[n]===e&&(e!==void 0||n in Object(t))}}var V_=GD;function HD(n){var e=VD(n);return e.length==1&&e[0][2]?V_(e[0][0],e[0][1]):function(t){return t===n||BD(t,n,e)}}var WD=HD;function XD(n,e){return n!=null&&e in Object(n)}var qD=XD;function jD(n,e,t){e=hh(e,n);for(var i=-1,r=e.length,s=!1;++i<r;){var o=Ao(e[i]);if(!(s=n!=null&&t(n,o)))break;n=n[o]}return s||++i!=r?s:(r=n==null?0:n.length,!!r&&Jd(r)&&Yd(o,r)&&(Fi(n)||p_(n)))}var YD=jD;function ZD(n,e){return n!=null&&YD(n,e,qD)}var JD=ZD,$D=1,KD=2;function QD(n,e){return Vd(n)&&k_(e)?V_(Ao(n),e):function(t){var i=c_(t,n);return i===void 0&&i===e?JD(t,n):z_(e,i,$D|KD)}}var eL=QD;function tL(n){return function(e){return e?.[n]}}var G_=tL;function nL(n){return function(e){return Wd(e,n)}}var iL=nL;function rL(n){return Vd(n)?G_(Ao(n)):iL(n)}var sL=rL;function oL(n){return typeof n=="function"?n:n==null?AP:typeof n=="object"?Fi(n)?eL(n[0],n[1]):WD(n):sL(n)}var aL=oL;function lL(n){return function(e,t,i){for(var r=-1,s=Object(e),o=i(e),a=o.length;a--;){var l=o[n?a:++r];if(t(s[l],l,s)===!1)break}return e}}var cL=lL,uL=cL(),hL=uL;function fL(n,e){return n&&hL(n,e,$a)}var dL=fL,pL=function(){return vi.Date.now()},vd=pL,mL="Expected a function",gL=Math.max,vL=Math.min;function _L(n,e,t){var i,r,s,o,a,l,c=0,h=!1,u=!1,f=!0;if(typeof n!="function")throw new TypeError(mL);e=yo(e)||0,gi(t)&&(h=!!t.leading,u="maxWait"in t,s=u?gL(yo(t.maxWait)||0,e):s,f="trailing"in t?!!t.trailing:f);function d(S){var y=i,_=r;return i=r=void 0,c=S,o=n.apply(_,y),o}function m(S){return c=S,a=setTimeout(p,e),h?d(S):o}function v(S){var y=S-l,_=S-c,w=e-y;return u?vL(w,s-_):w}function g(S){var y=S-l,_=S-c;return l===void 0||y>=e||y<0||u&&_>=s}function p(){var S=vd();if(g(S))return x(S);a=setTimeout(p,v(S))}function x(S){return a=void 0,f&&i?d(S):(i=r=void 0,o)}function b(){a!==void 0&&clearTimeout(a),c=0,i=l=r=a=void 0}function M(){return a===void 0?o:x(vd())}function A(){var S=vd(),y=g(S);if(i=arguments,r=this,l=S,y){if(a===void 0)return m(l);if(u)return clearTimeout(a),a=setTimeout(p,e),d(l)}return a===void 0&&(a=setTimeout(p,e)),o}return A.cancel=b,A.flush=M,A}var xL=_L;function yL(n){var e=n==null?0:n.length;return e?n[e-1]:void 0}var bL=yL;function SL(n,e){return e.length<2?n:Wd(n,S_(e,0,-1))}var ML=SL;function wL(n){return typeof n=="number"&&n==h_(n)}var TL=wL;function AL(n,e){var t={};return e=aL(e,3),dL(n,function(i,r,s){qd(t,r,e(i,r,s))}),t}var EL=AL;function CL(n,e){return e=hh(e,n),n=ML(n,e),n==null||delete n[Ao(bL(e))]}var PL=CL,RL=9007199254740991,IL=Math.floor;function DL(n,e){var t="";if(!n||e<1||e>RL)return t;do e%2&&(t+=n),e=IL(e/2),e&&(n+=n);while(e);return t}var Av=DL,LL=G_("length"),NL=LL,H_="\\ud800-\\udfff",OL="\\u0300-\\u036f",UL="\\ufe20-\\ufe2f",FL="\\u20d0-\\u20ff",BL=OL+UL+FL,zL="\\ufe0e\\ufe0f",kL="["+H_+"]",Dd="["+BL+"]",Ld="\\ud83c[\\udffb-\\udfff]",VL="(?:"+Dd+"|"+Ld+")",W_="[^"+H_+"]",X_="(?:\\ud83c[\\udde6-\\uddff]){2}",q_="[\\ud800-\\udbff][\\udc00-\\udfff]",GL="\\u200d",j_=VL+"?",Y_="["+zL+"]?",HL="(?:"+GL+"(?:"+[W_,X_,q_].join("|")+")"+Y_+j_+")*",WL=Y_+j_+HL,XL="(?:"+[W_+Dd+"?",Dd,X_,q_,kL].join("|")+")",Ev=RegExp(Ld+"(?="+Ld+")|"+XL+WL,"g");function qL(n){for(var e=Ev.lastIndex=0;Ev.test(n);)++e;return e}var jL=qL;function YL(n){return tp(n)?jL(n):NL(n)}var Z_=YL,ZL=Math.ceil;function JL(n,e){e=e===void 0?" ":a_(e);var t=e.length;if(t<2)return t?Av(e,n):e;var i=Av(e,ZL(n/Z_(e)));return tp(e)?iI(RI(i),0,n).join(""):i.slice(0,n)}var $L=JL;function KL(n,e,t){n=l_(n),e=h_(e);var i=e?Z_(n):0;return e&&i<e?$L(e-i,t)+n:n}var za=KL;function QL(n,e){return n==null?!0:PL(n,e)}var Cv=QL,Pv=5*1e3,eN=class{constructor(n){Be(this,"_cache",new Xd),Be(this,"_keepHotUntapDebounce"),Ja(this,n)}get type(){return"Theatre_SheetObject_PublicAPI"}get props(){return dt(this).propsP}get sheet(){return dt(this).sheet.publicApi}get project(){return dt(this).sheet.project.publicApi}get address(){return Ft({},dt(this).address)}_valuesPrism(){return this._cache.get("_valuesPrism",()=>{let n=dt(this);return(0,tv.prism)(()=>(0,tv.val)(n.getValues().getValue()))})}onValuesChange(n,e){return vp(this._valuesPrism(),n,e)}get value(){let n=this._valuesPrism();if(Pv!=null){if(!n.isHot){this._keepHotUntapDebounce!=null&&this._keepHotUntapDebounce.flush();let e=n.keepHot();this._keepHotUntapDebounce=xL(()=>{e(),this._keepHotUntapDebounce=void 0},Pv)}this._keepHotUntapDebounce&&this._keepHotUntapDebounce()}return n.getValue()}set initialValue(n){dt(this).setInitialValue(n)}};function J_(n){let e=new WeakMap;return t=>(e.has(t)||e.set(t,n(t)),e.get(t))}function qa(n){return n.type==="compound"||n.type==="enum"}function rp(n,e){if(!n)return;let[t,...i]=e;if(t===void 0)return n;if(!qa(n))return;let r=n.type==="enum"?n.cases[t]:n.props[t];return rp(r,i)}function tN(n){return!qa(n)}var nN=J_(n=>{if(n.type==="enum")throw new Error("Not implemented yet for enums");for(let e in n.props){let t=n.props[e];if(qa(t)){if(nN(t))return!0}else return!0}return!1}),iN=class{constructor(n,e,t){this.sheet=n,this.template=e,this.nativeObject=t,Be(this,"$$isPointerToPrismProvider",!0),Be(this,"address"),Be(this,"publicApi"),Be(this,"_initialValue",new Tt.Atom({})),Be(this,"_cache",new Xd),Be(this,"_logger"),Be(this,"_internalUtilCtx"),this._logger=n._logger.named("SheetObject",e.address.objectKey),this._logger._trace("creating object"),this._internalUtilCtx={logger:this._logger.utilFor.internal()},this.address=zi(Ft({},e.address),{sheetInstanceId:n.address.sheetInstanceId}),this.publicApi=new eN(this)}get type(){return"Theatre_SheetObject"}getValues(){return this._cache.get("getValues()",()=>(0,Tt.prism)(()=>{let n=(0,Tt.val)(this.template.getDefaultValues()),e=(0,Tt.val)(this._initialValue.pointer),t=Tt.prism.memo("withInitialCache",()=>new WeakMap,[]),i=Wu(n,e,t),r=(0,Tt.val)(this.template.getStaticValues()),s=Tt.prism.memo("withStatics",()=>new WeakMap,[]),a=Wu(i,r,s),l;{let h=Tt.prism.memo("seq",()=>this.getSequencedValues(),[]),u=Tt.prism.memo("withSeqsCache",()=>new WeakMap,[]);l=(0,Tt.val)((0,Tt.val)(h)),a=Wu(a,l,u)}return cP("finalAtom",a).pointer}))}getValueByPointer(n){let e=(0,Tt.val)(this.getValues()),{path:t}=(0,Tt.getPointerParts)(n);return(0,Tt.val)(Ba(e,t))}pointerToPrism(n){let{path:e}=(0,Tt.getPointerParts)(n);return(0,Tt.prism)(()=>{let t=(0,Tt.val)(this.getValues());return(0,Tt.val)(Ba(t,e))})}getSequencedValues(){return(0,Tt.prism)(()=>{let n=Tt.prism.memo("tracksToProcess",()=>this.template.getArrayOfValidSequenceTracks(),[]),e=(0,Tt.val)(n),t=new Tt.Atom({}),i=(0,Tt.val)(this.template.configPointer);return Tt.prism.effect("processTracks",()=>{let r=[];for(let{trackId:s,pathToProp:o}of e){let a=this._trackIdToPrism(s),l=rp(i,o),c=l.deserializeAndSanitize,h=l.interpolate,u=()=>{let d=a.getValue();if(!d)return t.setByPointer(x=>Ba(x,o),void 0);let m=c(d.left),v=m===void 0?l.default:m;if(d.right===void 0)return t.setByPointer(x=>Ba(x,o),v);let g=c(d.right),p=g===void 0?l.default:g;return t.setByPointer(x=>Ba(x,o),h(v,p,d.progression))},f=a.onStale(u);u(),r.push(f)}return()=>{for(let s of r)s()}},[i,...e]),t.pointer})}_trackIdToPrism(n){let e=this.template.project.pointers.historic.sheetsById[this.address.sheetId].sequence.tracksByObject[this.address.objectKey].trackData[n],t=this.sheet.getSequence().positionPrism;return oP(this._internalUtilCtx,e,t)}get propsP(){return this._cache.get("propsP",()=>(0,Tt.pointer)({root:this,path:[]}))}validateValue(n,e){}setInitialValue(n){this.validateValue(this.propsP,n),this._initialValue.set(n)}};function yt(n){return function(t,i){return n(t,i())}}var Bn={_hmm:zn(524),_todo:zn(522),_error:zn(521),errorDev:zn(529),errorPublic:zn(545),_kapow:zn(268),_warn:zn(265),warnDev:zn(273),warnPublic:zn(289),_debug:zn(137),debugDev:zn(145),_trace:zn(73),traceDev:zn(81)};function zn(n){return Object.freeze({audience:os(n,8)?"internal":os(n,16)?"dev":"public",category:os(n,4)?"troubleshooting":os(n,2)?"todo":"general",level:os(n,512)?512:os(n,256)?256:os(n,128)?128:64})}function os(n,e){return(n&e)===e}function bt(n,e){return((e&32)===32?!0:(e&16)===16?n.dev:(e&8)===8?n.internal:!1)&&n.min<=e}var nr={loggingConsoleStyle:!0,loggerConsoleStyle:!0,includes:Object.freeze({internal:!1,dev:!1,min:256}),filtered:function(){},include:function(){return{}},create:null,creatExt:null,named(n,e,t){return this.create({names:[...n.names,{name:e,key:t}]})},style:{bold:void 0,italic:void 0,cssMemo:new Map([["",""]]),collapseOnRE:/[a-z- ]+/g,color:void 0,collapsed(n){if(n.length<5)return n;let e=n.replace(this.collapseOnRE,"");return this.cssMemo.has(e)||this.cssMemo.set(e,this.css(n)),e},css(n){var e,t,i,r;let s=this.cssMemo.get(n);if(s)return s;let o="color:".concat((t=(e=this.color)==null?void 0:e.call(this,n))!=null?t:"hsl(".concat((n.charCodeAt(0)+n.charCodeAt(n.length-1))%360,", 100%, 60%)"));return(i=this.bold)!=null&&i.test(n)&&(o+=";font-weight:600"),(r=this.italic)!=null&&r.test(n)&&(o+=";font-style:italic"),this.cssMemo.set(n,o),o}}};function $_(n=console,e={}){let t=zi(Ft({},nr),{includes:Ft({},nr.includes)}),i={styled:oN.bind(t,n),noStyle:lN.bind(t,n)},r=sN.bind(t);function s(){return t.loggingConsoleStyle&&t.loggerConsoleStyle?i.styled:i.noStyle}return t.create=s(),{configureLogger(o){var a;o==="console"?(t.loggerConsoleStyle=nr.loggerConsoleStyle,t.create=s()):o.type==="console"?(t.loggerConsoleStyle=(a=o.style)!=null?a:nr.loggerConsoleStyle,t.create=s()):o.type==="keyed"?(t.creatExt=l=>o.keyed(l.names),t.create=r):o.type==="named"&&(t.creatExt=rN.bind(null,o.named),t.create=r)},configureLogging(o){var a,l,c,h,u;t.includes.dev=(a=o.dev)!=null?a:nr.includes.dev,t.includes.internal=(l=o.internal)!=null?l:nr.includes.internal,t.includes.min=(c=o.min)!=null?c:nr.includes.min,t.include=(h=o.include)!=null?h:nr.include,t.loggingConsoleStyle=(u=o.consoleStyle)!=null?u:nr.loggingConsoleStyle,t.create=s()},getLogger(){return t.create({names:[]})}}}function rN(n,e){let t=[];for(let{name:i,key:r}of e.names)t.push(r==null?i:"".concat(i," (").concat(r,")"));return n(t)}function sN(n){let e=Ft(Ft({},this.includes),this.include(n)),t=this.filtered,i=this.named.bind(this,n),r=this.creatExt(n),s=bt(e,524),o=bt(e,522),a=bt(e,521),l=bt(e,529),c=bt(e,545),h=bt(e,265),u=bt(e,268),f=bt(e,273),d=bt(e,289),m=bt(e,137),v=bt(e,145),g=bt(e,73),p=bt(e,81),x=s?r.error.bind(r,Bn._hmm):t.bind(n,524),b=o?r.error.bind(r,Bn._todo):t.bind(n,522),M=a?r.error.bind(r,Bn._error):t.bind(n,521),A=l?r.error.bind(r,Bn.errorDev):t.bind(n,529),S=c?r.error.bind(r,Bn.errorPublic):t.bind(n,545),y=u?r.warn.bind(r,Bn._kapow):t.bind(n,268),_=h?r.warn.bind(r,Bn._warn):t.bind(n,265),w=f?r.warn.bind(r,Bn.warnDev):t.bind(n,273),L=d?r.warn.bind(r,Bn.warnPublic):t.bind(n,273),C=m?r.debug.bind(r,Bn._debug):t.bind(n,137),B=v?r.debug.bind(r,Bn.debugDev):t.bind(n,145),G=g?r.trace.bind(r,Bn._trace):t.bind(n,73),Z=p?r.trace.bind(r,Bn.traceDev):t.bind(n,81),U={_hmm:x,_todo:b,_error:M,errorDev:A,errorPublic:S,_kapow:y,_warn:_,warnDev:w,warnPublic:L,_debug:C,debugDev:B,_trace:G,traceDev:Z,lazy:{_hmm:s?yt(x):x,_todo:o?yt(b):b,_error:a?yt(M):M,errorDev:l?yt(A):A,errorPublic:c?yt(S):S,_kapow:u?yt(y):y,_warn:h?yt(_):_,warnDev:f?yt(w):w,warnPublic:d?yt(L):L,_debug:m?yt(C):C,debugDev:v?yt(B):B,_trace:g?yt(G):G,traceDev:p?yt(Z):Z},named:i,utilFor:{internal(){return{debug:U._debug,error:U._error,warn:U._warn,trace:U._trace,named(Y,V){return U.named(Y,V).utilFor.internal()}}},dev(){return{debug:U.debugDev,error:U.errorDev,warn:U.warnDev,trace:U.traceDev,named(Y,V){return U.named(Y,V).utilFor.dev()}}},public(){return{error:U.errorPublic,warn:U.warnPublic,debug(Y,V){U._warn('(public "debug" filtered out) '.concat(Y),V)},trace(Y,V){U._warn('(public "trace" filtered out) '.concat(Y),V)},named(Y,V){return U.named(Y,V).utilFor.public()}}}}};return U}function oN(n,e){let t=Ft(Ft({},this.includes),this.include(e)),i=[],r="";for(let l=0;l<e.names.length;l++){let{name:c,key:h}=e.names[l];if(r+=" %c".concat(c),i.push(this.style.css(c)),h!=null){let u="%c#".concat(h);r+=u,i.push(this.style.css(u))}}let s=this.filtered,o=this.named.bind(this,e),a=[r,...i];return K_(s,e,t,n,a,aN(a),o)}function aN(n){let e=n.slice(0);for(let t=1;t<e.length;t++)e[t]+=";background-color:#e0005a;padding:2px;color:white";return e}function lN(n,e){let t=Ft(Ft({},this.includes),this.include(e)),i="";for(let a=0;a<e.names.length;a++){let{name:l,key:c}=e.names[a];i+=" ".concat(l),c!=null&&(i+="#".concat(c))}let r=this.filtered,s=this.named.bind(this,e),o=[i];return K_(r,e,t,n,o,o,s)}function K_(n,e,t,i,r,s,o){let a=bt(t,524),l=bt(t,522),c=bt(t,521),h=bt(t,529),u=bt(t,545),f=bt(t,265),d=bt(t,268),m=bt(t,273),v=bt(t,289),g=bt(t,137),p=bt(t,145),x=bt(t,73),b=bt(t,81),M=a?i.error.bind(i,...r):n.bind(e,524),A=l?i.error.bind(i,...r):n.bind(e,522),S=c?i.error.bind(i,...r):n.bind(e,521),y=h?i.error.bind(i,...r):n.bind(e,529),_=u?i.error.bind(i,...r):n.bind(e,545),w=d?i.warn.bind(i,...s):n.bind(e,268),L=f?i.warn.bind(i,...r):n.bind(e,265),C=m?i.warn.bind(i,...r):n.bind(e,273),B=v?i.warn.bind(i,...r):n.bind(e,273),G=g?i.info.bind(i,...r):n.bind(e,137),Z=p?i.info.bind(i,...r):n.bind(e,145),U=x?i.debug.bind(i,...r):n.bind(e,73),Y=b?i.debug.bind(i,...r):n.bind(e,81),V={_hmm:M,_todo:A,_error:S,errorDev:y,errorPublic:_,_kapow:w,_warn:L,warnDev:C,warnPublic:B,_debug:G,debugDev:Z,_trace:U,traceDev:Y,lazy:{_hmm:a?yt(M):M,_todo:l?yt(A):A,_error:c?yt(S):S,errorDev:h?yt(y):y,errorPublic:u?yt(_):_,_kapow:d?yt(w):w,_warn:f?yt(L):L,warnDev:m?yt(C):C,warnPublic:v?yt(B):B,_debug:g?yt(G):G,debugDev:p?yt(Z):Z,_trace:x?yt(U):U,traceDev:b?yt(Y):Y},named:o,utilFor:{internal(){return{debug:V._debug,error:V._error,warn:V._warn,trace:V._trace,named(q,z){return V.named(q,z).utilFor.internal()}}},dev(){return{debug:V.debugDev,error:V.errorDev,warn:V.warnDev,trace:V.traceDev,named(q,z){return V.named(q,z).utilFor.dev()}}},public(){return{error:V.errorPublic,warn:V.warnPublic,debug(q,z){V._warn('(public "debug" filtered out) '.concat(q),z)},trace(q,z){V._warn('(public "trace" filtered out) '.concat(q),z)},named(q,z){return V.named(q,z).utilFor.public()}}}}};return V}var Q_=$_(console,{_debug:function(){},_error:function(){}});Q_.configureLogging({dev:!0,min:64});var qu=Q_.getLogger().named("Theatre.js (default logger)").utilFor.dev(),Rv=new WeakMap;function cN(n){let e=Rv.get(n);if(e)return e;let t=new Map;return Rv.set(n,t),e1([],n,t),t}function e1(n,e,t){for(let[i,r]of Object.entries(e.props))if(!qa(r)){let s=[...n,i];t.set(JSON.stringify(s),t.size),Iv(s,r,t)}for(let[i,r]of Object.entries(e.props))if(qa(r)){let s=[...n,i];t.set(JSON.stringify(s),t.size),Iv(s,r,t)}}function Iv(n,e,t){if(e.type==="compound")e1(n,e,t);else{if(e.type==="enum")throw new Error("Enums aren't supported yet");t.set(JSON.stringify(n),t.size)}}function Dv(n){return typeof n=="object"&&n!==null&&Object.keys(n).length===0}var uN=class{constructor(n,e,t,i,r){this.sheetTemplate=n,Be(this,"address"),Be(this,"type","Theatre_SheetObjectTemplate"),Be(this,"_config"),Be(this,"_temp_actions_atom"),Be(this,"_cache",new Xd),Be(this,"project"),Be(this,"pointerToSheetState"),Be(this,"pointerToStaticOverrides"),this.address=zi(Ft({},n.address),{objectKey:e}),this._config=new mn.Atom(i),this._temp_actions_atom=new mn.Atom(r),this.project=n.project,this.pointerToSheetState=this.sheetTemplate.project.pointers.historic.sheetsById[this.address.sheetId],this.pointerToStaticOverrides=this.pointerToSheetState.staticOverrides.byObject[this.address.objectKey]}get staticConfig(){return this._config.get()}get configPointer(){return this._config.pointer}get _temp_actions(){return this._temp_actions_atom.get()}get _temp_actionsPointer(){return this._temp_actions_atom.pointer}createInstance(n,e,t){return this._config.set(t),new iN(n,this,e)}reconfigure(n){this._config.set(n)}_temp_setActions(n){this._temp_actions_atom.set(n)}getDefaultValues(){return this._cache.get("getDefaultValues()",()=>(0,mn.prism)(()=>{let n=(0,mn.val)(this.configPointer);return nP(n)}))}getStaticValues(){return this._cache.get("getStaticValues",()=>(0,mn.prism)(()=>{var n;let e=(n=(0,mn.val)(this.pointerToStaticOverrides))!=null?n:{};return(0,mn.val)(this.configPointer).deserializeAndSanitize(e)||{}}))}getArrayOfValidSequenceTracks(){return this._cache.get("getArrayOfValidSequenceTracks",()=>(0,mn.prism)(()=>{let n=this.project.pointers.historic.sheetsById[this.address.sheetId],e=(0,mn.val)(n.sequence.tracksByObject[this.address.objectKey].trackIdByPropPath);if(!e)return fd;let t=[];if(!e)return fd;let i=(0,mn.val)(this.configPointer),r=Object.entries(e);for(let[o,a]of r){let l=hN(o);if(!l)continue;let c=rp(i,l);c&&tN(c)&&t.push({pathToProp:l,trackId:a})}let s=cN(i);return t.sort((o,a)=>{let l=o.pathToProp,c=a.pathToProp,h=s.get(JSON.stringify(l)),u=s.get(JSON.stringify(c));return h>u?1:-1}),t.length===0?fd:t}))}getMapOfValidSequenceTracks_forStudio(){return this._cache.get("getMapOfValidSequenceTracks_forStudio",()=>(0,mn.prism)(()=>{let n=(0,mn.val)(this.getArrayOfValidSequenceTracks()),e={};for(let{pathToProp:t,trackId:i}of n)tP(e,t,i);return e}))}getStaticButNotSequencedOverrides(){return this._cache.get("getStaticButNotSequencedOverrides",()=>(0,mn.prism)(()=>{let n=(0,mn.val)(this.getStaticValues()),e=(0,mn.val)(this.getArrayOfValidSequenceTracks()),t=j5(n);for(let{pathToProp:i}of e){Cv(t,i);let r=i.slice(0,-1);for(;r.length>0;){let s=Kg(t,r);if(!Dv(s))break;Cv(t,r),r=r.slice(0,-1)}}if(!Dv(t))return t}))}getDefaultsAtPointer(n){let{path:e}=(0,mn.getPointerParts)(n),t=this.getDefaultValues().getValue();return Kg(t,e)}};function hN(n){try{return JSON.parse(n)}catch{qu.warn("property ".concat(JSON.stringify(n)," cannot be parsed. Skipping."));return}}var Lv=Ht(),fN=J_(n=>JSON.stringify(n)),C8=sh(zA()),dN=class extends Error{},So=class extends dN{},Nv=Ht(),pN=Ht(),mN=Ht(),tn=Ht();function Lr(){let n,e,t=new Promise((r,s)=>{n=o=>{r(o),i.status="resolved"},e=o=>{s(o),i.status="rejected"}}),i={resolve:n,reject:e,promise:t,status:"pending"};return i}var gN=()=>{},Qu=gN,vN=Ht(),_N=class{constructor(){Be(this,"_stopPlayCallback",Qu),Be(this,"_state",new vN.Atom({position:0,playing:!1})),Be(this,"statePointer"),this.statePointer=this._state.pointer}destroy(){}pause(){this._stopPlayCallback(),this.playing=!1,this._stopPlayCallback=Qu}gotoPosition(n){this._updatePositionInState(n)}_updatePositionInState(n){this._state.setByPointer(e=>e.position,n)}getCurrentPosition(){return this._state.get().position}get playing(){return this._state.get().playing}set playing(n){this._state.setByPointer(e=>e.playing,n)}play(n,e,t,i,r){this.playing&&this.pause(),this.playing=!0;let s=e[1]-e[0];{let f=this.getCurrentPosition();f<e[0]||f>e[1]?i==="normal"||i==="alternate"?this._updatePositionInState(e[0]):(i==="reverse"||i==="alternateReverse")&&this._updatePositionInState(e[1]):i==="normal"||i==="alternate"?f===e[1]&&this._updatePositionInState(e[0]):f===e[0]&&this._updatePositionInState(e[1])}let o=Lr(),a=r.time,l=s*n,c=this.getCurrentPosition()-e[0];(i==="reverse"||i==="alternateReverse")&&(c=e[1]-this.getCurrentPosition());let h=f=>{let m=Math.max(f-a,0)/1e3,v=Math.min(m*t+c,l);if(v!==l){let g=Math.floor(v/s),p=v/s%1*s;if(i!=="normal")if(i==="reverse")p=s-p;else{let x=g%2===0;i==="alternate"?x||(p=s-p):x&&(p=s-p)}this._updatePositionInState(p+e[0]),u()}else{if(i==="normal")this._updatePositionInState(e[1]);else if(i==="reverse")this._updatePositionInState(e[0]);else{let g=(n-1)%2===0;i==="alternate"?g?this._updatePositionInState(e[1]):this._updatePositionInState(e[0]):g?this._updatePositionInState(e[0]):this._updatePositionInState(e[1])}this.playing=!1,o.resolve(!0)}};this._stopPlayCallback=()=>{r.offThisOrNextTick(h),r.offNextTick(h),this.playing&&o.resolve(!1)};let u=()=>r.onNextTick(h);return r.onThisOrNextTick(h),o.promise}playDynamicRange(n,e){this.playing&&this.pause(),this.playing=!0;let t=Lr(),i=n.keepHot();t.promise.then(i,i);let r=e.time,s=a=>{let l=Math.max(a-r,0);r=a;let c=l/1e3,h=this.getCurrentPosition(),u=n.getValue();if(h<u[0]||h>u[1])this.gotoPosition(u[0]);else{let f=h+c;f>u[1]&&(f=u[0]+(f-u[1])),this.gotoPosition(f)}o()};this._stopPlayCallback=()=>{e.offThisOrNextTick(s),e.offNextTick(s),t.resolve(!1)};let o=()=>e.onNextTick(s);return e.onThisOrNextTick(s),t.promise}},xN=Ht(),yN="__TheatreJS_StudioBundle",_d="__TheatreJS_CoreBundle",bN="__TheatreJS_Notifications",Hu=n=>(...e)=>{var t;switch(n){case"success":{qu.debug(e.slice(0,2).join(`
`));break}case"info":{qu.debug(e.slice(0,2).join(`
`));break}case"warning":{qu.warn(e.slice(0,2).join(`
`));break}case"error":}return typeof window<"u"?(t=window[bN])==null?void 0:t.notify[n](...e):void 0},hs={warning:Hu("warning"),success:Hu("success"),info:Hu("info"),error:Hu("error")};typeof window<"u"&&(window.addEventListener("error",n=>{hs.error("An error occurred","<pre>".concat(n.message,`</pre>

See **console** for details.`))}),window.addEventListener("unhandledrejection",n=>{hs.error("An error occurred","<pre>".concat(n.reason,`</pre>

See **console** for details.`))}));var SN=class{constructor(n,e,t){this._decodedBuffer=n,this._audioContext=e,this._nodeDestination=t,Be(this,"_mainGain"),Be(this,"_state",new xN.Atom({position:0,playing:!1})),Be(this,"statePointer"),Be(this,"_stopPlayCallback",Qu),this.statePointer=this._state.pointer,this._mainGain=this._audioContext.createGain(),this._mainGain.connect(this._nodeDestination)}playDynamicRange(n,e){let t=Lr();this._playing&&this.pause(),this._playing=!0;let i,r=()=>{i?.(),i=this._loopInRange(n.getValue(),e).stop},s=n.onStale(r);return r(),this._stopPlayCallback=()=>{i?.(),s(),t.resolve(!1)},t.promise}_loopInRange(n,e){let i=this.getCurrentPosition(),r=n[1]-n[0];i<n[0]||i>n[1]?this._updatePositionInState(n[0]):i===n[1]&&this._updatePositionInState(n[0]),i=this.getCurrentPosition();let s=this._audioContext.createBufferSource();s.buffer=this._decodedBuffer,s.connect(this._mainGain),s.playbackRate.value=1,s.loop=!0,s.loopStart=n[0],s.loopEnd=n[1];let o=e.time,a=i-n[0];s.start(0,i);let l=u=>{let v=(Math.max(u-o,0)/1e3*1+a)/r%1*r;this._updatePositionInState(v+n[0]),c()},c=()=>e.onNextTick(l);return e.onThisOrNextTick(l),{stop:()=>{s.stop(),s.disconnect(),e.offThisOrNextTick(l),e.offNextTick(l)}}}get _playing(){return this._state.get().playing}set _playing(n){this._state.setByPointer(e=>e.playing,n)}destroy(){}pause(){this._stopPlayCallback(),this._playing=!1,this._stopPlayCallback=Qu}gotoPosition(n){this._updatePositionInState(n)}_updatePositionInState(n){this._state.reduce(e=>zi(Ft({},e),{position:n}))}getCurrentPosition(){return this._state.get().position}play(n,e,t,i,r){this._playing&&this.pause(),this._playing=!0;let s=this.getCurrentPosition(),o=e[1]-e[0];if(i!=="normal")throw new So('Audio-controlled sequences can only be played in the "normal" direction. '+"'".concat(i,"' given."));s<e[0]||s>e[1]?this._updatePositionInState(e[0]):s===e[1]&&this._updatePositionInState(e[0]),s=this.getCurrentPosition();let a=Lr(),l=this._audioContext.createBufferSource();l.buffer=this._decodedBuffer,l.connect(this._mainGain),l.playbackRate.value=t,n>1e3&&(hs.warning("Can't play sequences with audio more than 1000 times","The sequence will still play, but only 1000 times. The `iterationCount: ".concat(n,"` provided to `sequence.play()`\nis too high for a sequence with audio.\n\nTo fix this, either set `iterationCount` to a lower value, or remove the audio from the sequence."),[{url:"https://www.theatrejs.com/docs/latest/manual/audio",title:"Using Audio"},{url:"https://www.theatrejs.com/docs/latest/api/core#sequence.attachaudio",title:"Audio API"}]),n=1e3),n>1&&(l.loop=!0,l.loopStart=e[0],l.loopEnd=e[1]);let c=r.time,h=s-e[0],u=o*n;l.start(0,s,u-h);let f=v=>{let p=Math.max(v-c,0)/1e3,x=Math.min(p*t+h,u);if(x!==u){let b=x/o%1*o;this._updatePositionInState(b+e[0]),m()}else this._updatePositionInState(e[1]),this._playing=!1,d(),a.resolve(!0)},d=()=>{l.stop(),l.disconnect()};this._stopPlayCallback=()=>{d(),r.offThisOrNextTick(f),r.offNextTick(f),this._playing&&a.resolve(!1)};let m=()=>r.onNextTick(f);return r.onThisOrNextTick(f),a.promise}},MN=Ht(),Ov=0;function sp(n){var e;let t=o=>{i.tick(o)},i=new MN.Ticker({onActive(){var o;(o=n?.start)==null||o.call(n)},onDormant(){var o;(o=n?.stop)==null||o.call(n)}}),r={tick:t,id:Ov++,name:(e=n?.name)!=null?e:"CustomRafDriver-".concat(Ov),type:"Theatre_RafDriver_PublicAPI"},s={type:"Theatre_RafDriver_PrivateAPI",publicApi:r,ticker:i,start:n?.start,stop:n?.stop};return Ja(r,s),r}function wN(){let n=null,i=sp({name:"DefaultCoreRafDriver",start:()=>{if(typeof window<"u"){let r=s=>{i.tick(s),n=window.requestAnimationFrame(r)};n=window.requestAnimationFrame(r)}else i.tick(0),setTimeout(()=>i.tick(1),0)},stop:()=>{typeof window<"u"&&n!==null&&window.cancelAnimationFrame(n)}});return i}var eh;function t1(){return eh||TN(wN()),eh}function n1(){return t1().ticker}function TN(n){if(eh)throw new Error("`setCoreRafDriver()` is already called.");eh=dt(n)}var AN=class{get type(){return"Theatre_Sequence_PublicAPI"}constructor(n){Ja(this,n)}play(n){let e=dt(this);if(e._project.isReady()){let t=n?.rafDriver?dt(n.rafDriver).ticker:n1();return e.play(n??{},t)}else{let t=Lr();return t.resolve(!0),t.promise}}pause(){dt(this).pause()}get position(){return dt(this).position}set position(n){dt(this).position=n}__experimental_getKeyframes(n){return dt(this).getKeyframesOfSimpleProp(n)}async attachAudio(n){let{audioContext:e,destinationNode:t,decodedBuffer:i,gainNode:r}=await EN(n),s=new SN(i,e,r);return dt(this).replacePlaybackController(s),{audioContext:e,destinationNode:t,decodedBuffer:i,gainNode:r}}get pointer(){return dt(this).pointer}};async function EN(n){function e(){if(n.audioContext)return Promise.resolve(n.audioContext);let c=new AudioContext;return c.state==="running"||typeof window>"u"?Promise.resolve(c):new Promise(h=>{let u=()=>{c.resume().catch(m=>{console.error(m)})},f=["mousedown","keydown","touchstart"],d={capture:!0,passive:!1};f.forEach(m=>{window.addEventListener(m,u,d)}),c.addEventListener("statechange",()=>{c.state==="running"&&(f.forEach(m=>{window.removeEventListener(m,u,d)}),h(c))})})}async function t(){if(n.source instanceof AudioBuffer)return n.source;let c=Lr();if(typeof n.source!="string")throw new Error("Error validating arguments to sequence.attachAudio(). args.source must either be a string or an instance of AudioBuffer.");let h;try{h=await fetch(n.source)}catch(m){throw console.error(m),new Error("Could not fetch '".concat(n.source,"'. Network error logged above."))}let u;try{u=await h.arrayBuffer()}catch(m){throw console.error(m),new Error("Could not read '".concat(n.source,"' as an arrayBuffer."))}(await i).decodeAudioData(u,c.resolve,c.reject);let d;try{d=await c.promise}catch(m){throw console.error(m),new Error("Could not decode ".concat(n.source," as an audio file."))}return d}let i=e(),r=t(),[s,o]=await Promise.all([i,r]),a=n.destinationNode||s.destination,l=s.createGain();return l.connect(a),{audioContext:s,decodedBuffer:o,gainNode:l,destinationNode:a}}var P8=sr("Theatre_Project"),R8=sr("Theatre_Sheet"),I8=sr("Theatre_SheetTemplate"),CN=sr("Theatre_SheetObject"),D8=sr("Theatre_Sequence"),L8=sr("Theatre_SheetObjectTemplate"),N8=sr("Theatre_Project_PublicAPI"),O8=sr("Theatre_Sheet_PublicAPI"),U8=sr("Theatre_SheetObject_PublicAPI");function sr(n){return e=>typeof e=="object"&&!!e&&e.type===n}var PN=class{constructor(n,e,t,i,r){this._project=n,this._sheet=e,this._lengthD=t,this._subUnitsPerUnitD=i,Be(this,"address"),Be(this,"publicApi"),Be(this,"_playbackControllerBox"),Be(this,"_prismOfStatePointer"),Be(this,"_positionD"),Be(this,"_positionFormatterD"),Be(this,"_playableRangeD"),Be(this,"pointer",(0,mN.pointer)({root:this,path:[]})),Be(this,"$$isPointerToPrismProvider",!0),Be(this,"_logger"),Be(this,"closestGridPosition",s=>{let a=1/this.subUnitsPerUnit;return parseFloat((Math.round(s/a)*a).toFixed(3))}),this._logger=n._logger.named("Sheet",e.address.sheetId).named("Instance",e.address.sheetInstanceId),this.address=zi(Ft({},this._sheet.address),{sequenceName:"default"}),this.publicApi=new AN(this),this._playbackControllerBox=new pN.Atom(r??new _N),this._prismOfStatePointer=(0,tn.prism)(()=>this._playbackControllerBox.prism.getValue().statePointer),this._positionD=(0,tn.prism)(()=>{let s=this._prismOfStatePointer.getValue();return(0,tn.val)(s.position)}),this._positionFormatterD=(0,tn.prism)(()=>{let s=(0,tn.val)(this._subUnitsPerUnitD);return new RN(s)})}get type(){return"Theatre_Sequence"}pointerToPrism(n){let{path:e}=(0,Nv.getPointerParts)(n);if(e.length===0)return(0,tn.prism)(()=>({length:(0,tn.val)(this.pointer.length),playing:(0,tn.val)(this.pointer.playing),position:(0,tn.val)(this.pointer.position),subUnitsPerUnit:(0,tn.val)(this.pointer.subUnitsPerUnit)}));if(e.length>1)return(0,tn.prism)(()=>{});let[t]=e;return t==="length"?this._lengthD:t==="subUnitsPerUnit"?this._subUnitsPerUnitD:t==="position"?this._positionD:t==="playing"?(0,tn.prism)(()=>(0,tn.val)(this._prismOfStatePointer.getValue().playing)):(0,tn.prism)(()=>{})}getKeyframesOfSimpleProp(n){let{path:e,root:t}=(0,Nv.getPointerParts)(n);if(!CN(t))throw new So("Argument prop must be a pointer to a SheetObject property");let i=(0,tn.val)(this._project.pointers.historic.sheetsById[this._sheet.address.sheetId].sequence.tracksByObject[t.address.objectKey]);if(!i)return[];let{trackData:r,trackIdByPropPath:s}=i,o=fN(e),a=s[o];if(!a)return[];let l=r[a];return l?l.keyframes:[]}get positionFormatter(){return this._positionFormatterD.getValue()}get prismOfStatePointer(){return this._prismOfStatePointer}get length(){return this._lengthD.getValue()}get positionPrism(){return this._positionD}get position(){return this._playbackControllerBox.get().getCurrentPosition()}get subUnitsPerUnit(){return this._subUnitsPerUnitD.getValue()}get positionSnappedToGrid(){return this.closestGridPosition(this.position)}set position(n){let e=n;this.pause(),e>this.length&&(e=this.length);let t=this.length;this._playbackControllerBox.get().gotoPosition(e>t?t:e)}getDurationCold(){return this._lengthD.getValue()}get playing(){return(0,tn.val)(this._playbackControllerBox.get().statePointer.playing)}_makeRangeFromSequenceTemplate(){return(0,tn.prism)(()=>[0,(0,tn.val)(this._lengthD)])}playDynamicRange(n,e){return this._playbackControllerBox.get().playDynamicRange(n,e)}async play(n,e){let t=this.length,i=n&&n.range?n.range:[0,t],r=n&&typeof n.iterationCount=="number"?n.iterationCount:1,s=n&&typeof n.rate<"u"?n.rate:1,o=n&&n.direction?n.direction:"normal";return await this._play(r,[i[0],i[1]],s,o,e)}_play(n,e,t,i,r){return this._playbackControllerBox.get().play(n,e,t,i,r)}pause(){this._playbackControllerBox.get().pause()}replacePlaybackController(n){this.pause();let e=this._playbackControllerBox.get();this._playbackControllerBox.set(n);let t=e.getCurrentPosition();e.destroy(),n.gotoPosition(t)}},RN=class{constructor(n){this._fps=n}formatSubUnitForGrid(n){let e=n%1,t=1/this._fps;return Math.round(e/t)+"f"}formatFullUnitForGrid(n){let e=n,t="";if(e>=xo){let r=Math.floor(e/xo);t+=r+"h",e=e%xo}if(e>=cs){let r=Math.floor(e/cs);t+=r+"m",e=e%cs}if(e>=ls){let r=Math.floor(e/ls);t+=r+"s",e=e%ls}let i=1/this._fps;if(e>=i){let r=Math.floor(e/i);t+=r+"f",e=e%i}return t.length===0?"0s":t}formatForPlayhead(n){let e=n,t="";if(e>=xo){let r=Math.floor(e/xo);t+=za(r.toString(),2,"0")+"h",e=e%xo}if(e>=cs){let r=Math.floor(e/cs);t+=za(r.toString(),2,"0")+"m",e=e%cs}else t.length>0&&(t+="00m");if(e>=ls){let r=Math.floor(e/ls);t+=za(r.toString(),2,"0")+"s",e=e%ls}else t+="00s";let i=1/this._fps;if(e>=i){let r=Math.round(e/i);t+=za(r.toString(),2,"0")+"f",e=e%i}else e/i>.98?(t+=za("1",2,"0")+"f",e=e%i):t+="00f";return t.length===0?"00s00f":t}formatBasic(n){return n.toFixed(2)+"s"}},ls=1,cs=ls*60,xo=cs*60,op={};zd(op,{boolean:()=>s1,compound:()=>lp,file:()=>zN,image:()=>VN,number:()=>r1,rgba:()=>qN,string:()=>o1,stringLiteral:()=>$N});function Uv(n,e){return n.length<=e?n:n.substr(0,e-3)+"..."}var IN=n=>typeof n=="string"?'string("'.concat(Uv(n,10),'")'):typeof n=="number"?"number(".concat(Uv(String(n),10),")"):n===null?"null":n===void 0?"undefined":typeof n=="boolean"?String(n):Array.isArray(n)?"array":typeof n=="object"?"object":"unknown",Fv=IN;function DN(n,{removeAlphaIfOpaque:e=!1}={}){let t=(n.a*255|256).toString(16).slice(1),i=(n.r*255|256).toString(16).slice(1)+(n.g*255|256).toString(16).slice(1)+(n.b*255|256).toString(16).slice(1)+(e&&t==="ff"?"":t);return"#".concat(i)}function ap(n){return zi(Ft({},n),{toString(){return DN(this,{removeAlphaIfOpaque:!0})}})}function LN(n){return Object.fromEntries(Object.entries(n).map(([e,t])=>[e,P_(t,0,1)]))}function NN(n){function e(t){return t>=.0031308?1.055*t**(1/2.4)-.055:12.92*t}return LN({r:e(n.r),g:e(n.g),b:e(n.b),a:n.a})}function Bv(n){function e(t){return t>=.04045?((t+.055)/(1+.055))**2.4:t/12.92}return{r:e(n.r),g:e(n.g),b:e(n.b),a:n.a}}function zv(n){let e=.4122214708*n.r+.5363325363*n.g+.0514459929*n.b,t=.2119034982*n.r+.6806995451*n.g+.1073969566*n.b,i=.0883024619*n.r+.2817188376*n.g+.6299787005*n.b,r=Math.cbrt(e),s=Math.cbrt(t),o=Math.cbrt(i);return{L:.2104542553*r+.793617785*s-.0040720468*o,a:1.9779984951*r-2.428592205*s+.4505937099*o,b:.0259040371*r+.7827717662*s-.808675766*o,alpha:n.a}}function ON(n){let e=n.L+.3963377774*n.a+.2158037573*n.b,t=n.L-.1055613458*n.a-.0638541728*n.b,i=n.L-.0894841775*n.a-1.291485548*n.b,r=e*e*e,s=t*t*t,o=i*i*i;return{r:4.0767416621*r-3.3077115913*s+.2309699292*o,g:-1.2684380046*r+2.6097574011*s-.3413193965*o,b:-.0041960863*r-.7034186147*s+1.707614701*o,a:n.alpha}}var or=Symbol("TheatrePropType_Basic");function i1(n){return typeof n=="object"&&!!n&&n[or]==="TheatrePropType"}function UN(n){if(typeof n=="number")return r1(n);if(typeof n=="boolean")return s1(n);if(typeof n=="string")return o1(n);if(typeof n=="object"&&n){if(i1(n))return n;if(eI(n))return lp(n);throw new So("This value is not a valid prop type: ".concat(Fv(n)))}else throw new So("This value is not a valid prop type: ".concat(Fv(n)))}function FN(n){let e={};for(let t of Object.keys(n)){let i=n[t];i1(i)?e[t]=i:e[t]=UN(i)}return e}var BN=(n,e)=>{},lp=(n,e={})=>{BN("t.compound(props, opts)",e);let t=FN(n),i=new WeakMap;return{type:"compound",props:t,valueType:null,[or]:"TheatrePropType",label:e.label,default:EL(t,s=>s.default),deserializeAndSanitize:s=>{if(typeof s!="object"||!s)return;if(i.has(s))return i.get(s);let o={},a=!1;for(let[l,c]of Object.entries(t))if(Object.prototype.hasOwnProperty.call(s,l)){let h=c.deserializeAndSanitize(s[l]);h!=null&&(a=!0,o[l]=h)}if(i.set(s,o),a)return o}}},zN=(n,e={})=>{let t=(i,r,s)=>{var o;return{type:"file",id:((o=e.interpolate)!=null?o:Ka)(i.id,r.id,s)}};return{type:"file",default:{type:"file",id:n},valueType:null,[or]:"TheatrePropType",label:e.label,interpolate:t,deserializeAndSanitize:kN}},kN=n=>{if(!n)return;let e=!0;if(typeof n.id!="string"&&![null,void 0].includes(n.id)&&(e=!1),n.type!=="file"&&(e=!1),!!e)return n},VN=(n,e={})=>{let t=(i,r,s)=>{var o;return{type:"image",id:((o=e.interpolate)!=null?o:Ka)(i.id,r.id,s)}};return{type:"image",default:{type:"image",id:n},valueType:null,[or]:"TheatrePropType",label:e.label,interpolate:t,deserializeAndSanitize:GN}},GN=n=>{if(!n)return;let e=!0;if(typeof n.id!="string"&&![null,void 0].includes(n.id)&&(e=!1),n.type!=="image"&&(e=!1),!!e)return n},r1=(n,e={})=>{var t;return zi(Ft({type:"number",valueType:0,default:n,[or]:"TheatrePropType"},e||{}),{label:e.label,nudgeFn:(t=e.nudgeFn)!=null?t:KN,nudgeMultiplier:typeof e.nudgeMultiplier=="number"?e.nudgeMultiplier:void 0,interpolate:XN,deserializeAndSanitize:HN(e.range)})},HN=n=>n?e=>{if(typeof e=="number"&&isFinite(e))return P_(e,n[0],n[1])}:WN,WN=n=>typeof n=="number"&&isFinite(n)?n:void 0,XN=(n,e,t)=>n+t*(e-n),qN=(n={r:0,g:0,b:0,a:1},e={})=>{let t={};for(let i of["r","g","b","a"])t[i]=Math.min(Math.max(n[i],0),1);return{type:"rgba",valueType:null,default:ap(t),[or]:"TheatrePropType",label:e.label,interpolate:YN,deserializeAndSanitize:jN}},jN=n=>{if(!n)return;let e=!0;for(let i of["r","g","b","a"])(!Object.prototype.hasOwnProperty.call(n,i)||typeof n[i]!="number")&&(e=!1);if(!e)return;let t={};for(let i of["r","g","b","a"])t[i]=Math.min(Math.max(n[i],0),1);return ap(t)},YN=(n,e,t)=>{let i=zv(Bv(n)),r=zv(Bv(e)),s={L:(1-t)*i.L+t*r.L,a:(1-t)*i.a+t*r.a,b:(1-t)*i.b+t*r.b,alpha:(1-t)*i.alpha+t*r.alpha},o=NN(ON(s));return ap(o)},s1=(n,e={})=>{var t;return{type:"boolean",default:n,valueType:null,[or]:"TheatrePropType",label:e.label,interpolate:(t=e.interpolate)!=null?t:Ka,deserializeAndSanitize:ZN}},ZN=n=>typeof n=="boolean"?n:void 0;function Ka(n){return n}var o1=(n,e={})=>{var t;return{type:"string",default:n,valueType:null,[or]:"TheatrePropType",label:e.label,interpolate:(t=e.interpolate)!=null?t:Ka,deserializeAndSanitize:JN}};function JN(n){return typeof n=="string"?n:void 0}function $N(n,e,t={}){var i,r;return{type:"stringLiteral",default:n,valuesAndLabels:Ft({},e),[or]:"TheatrePropType",valueType:null,as:(i=t.as)!=null?i:"menu",label:t.label,interpolate:(r=t.interpolate)!=null?r:Ka,deserializeAndSanitize(s){if(typeof s=="string"&&Object.prototype.hasOwnProperty.call(e,s))return s}}}var KN=({config:n,deltaX:e,deltaFraction:t,magnitude:i})=>{var r;let{range:s}=n;return!n.nudgeMultiplier&&s&&!s.includes(1/0)&&!s.includes(-1/0)?t*(s[1]-s[0])*i:e*i*((r=n.nudgeMultiplier)!=null?r:1)},QN=n=>n.replace(/^[\s\/]*/,"").replace(/[\s\/]*$/,"").replace(/\s*\/\s*/g," / "),eO=n=>{if(typeof n!="string")return"it is not a string. (it is a ".concat(typeof n,")");let e=n.split(/\//);if(e.length===0)return"it is empty.";for(let t=0;t<e.length;t++){let i=e[t].trim();if(i.length===0)return"the component #".concat(t+1," is empty.");if(i.length>64)return"the component '".concat(i,"' must have 64 characters or less.")}};function ju(n,e){let t=QN(n);return t}var F8=sh(Qv()),tO=class{get type(){return"Theatre_Sheet_PublicAPI"}constructor(n){Ja(this,n)}object(n,e,t){let i=dt(this),r=ju(n,"sheet.object"),s=i.getObject(r),o=null,a=t?.__actions__THIS_API_IS_UNSTABLE_AND_WILL_CHANGE_IN_THE_NEXT_VERSION;if(s)return a&&s.template._temp_setActions(a),s.publicApi;{let l=lp(e);return i.createObject(r,o,l,a).publicApi}}__experimental_getExistingObject(n){let e=dt(this),t=ju(n,"sheet.object"),i=e.getObject(t);return i?.publicApi}get sequence(){return dt(this).getSequence().publicApi}get project(){return dt(this).project.publicApi}get address(){return Ft({},dt(this).address)}detachObject(n){let e=dt(this),t=ju(n,'sheet.deleteObject("'.concat(n,'")'));if(!e.getObject(t)){hs.warning(`Couldn't delete object "`.concat(t,'"'),'There is no object with key "'.concat(t,`".

To fix this, make sure you are calling \`sheet.deleteObject("`).concat(t,'")` with the correct key.')),console.warn('Object key "'.concat(t,'" does not exist.'));return}e.deleteObject(t)}},ka=Ht(),nO=class{constructor(n,e){this.template=n,this.instanceId=e,Be(this,"_objects",new ka.Atom({})),Be(this,"_sequence"),Be(this,"address"),Be(this,"publicApi"),Be(this,"project"),Be(this,"objectsP",this._objects.pointer),Be(this,"type","Theatre_Sheet"),Be(this,"_logger"),this._logger=n.project._logger.named("Sheet",e),this._logger._trace("creating sheet"),this.project=n.project,this.address=zi(Ft({},n.address),{sheetInstanceId:this.instanceId}),this.publicApi=new tO(this)}createObject(n,e,t,i={}){let s=this.template.getObjectTemplate(n,e,t,i).createInstance(this,e,t);return this._objects.setByPointer(o=>o[n],s),s}getObject(n){return this._objects.get()[n]}deleteObject(n){this._objects.reduce(e=>{let t=Ft({},e);return delete t[n],t})}getSequence(){if(!this._sequence){let n=(0,ka.prism)(()=>{let t=(0,ka.val)(this.project.pointers.historic.sheetsById[this.address.sheetId].sequence.length);return iO(t)}),e=(0,ka.prism)(()=>{let t=(0,ka.val)(this.project.pointers.historic.sheetsById[this.address.sheetId].sequence.subUnitsPerUnit);return rO(t)});this._sequence=new PN(this.template.project,this,n,e)}return this._sequence}},iO=n=>typeof n=="number"&&isFinite(n)&&n>0?n:10,rO=n=>typeof n=="number"&&TL(n)&&n>=1&&n<=1e3?n:30,sO=class{constructor(n,e){this.project=n,Be(this,"type","Theatre_SheetTemplate"),Be(this,"address"),Be(this,"_instances",new Lv.Atom({})),Be(this,"instancesP",this._instances.pointer),Be(this,"_objectTemplates",new Lv.Atom({})),Be(this,"objectTemplatesP",this._objectTemplates.pointer),this.address=zi(Ft({},n.address),{sheetId:e})}getInstance(n){let e=this._instances.get()[n];return e||(e=new nO(this,n),this._instances.setByPointer(t=>t[n],e)),e}getObjectTemplate(n,e,t,i){let r=this._objectTemplates.get()[n];return r||(r=new uN(this,n,e,t,i),this._objectTemplates.setByPointer(s=>s[n],r)),r}},xd=Ht(),kv=Ht(),oO=n=>new Promise(e=>setTimeout(e,n)),aO=oO;function ei(n){for(var e=arguments.length,t=Array(e>1?e-1:0),i=1;i<e;i++)t[i-1]=arguments[i];if(0)var r,s;throw Error("[Immer] minified error nr: "+n+(t.length?" "+t.map(function(o){return"'"+o+"'"}).join(","):"")+". Find the full error at: https://bit.ly/3cXEKWf")}function fs(n){return!!n&&!!n[Tn]}function ds(n){return!!n&&((function(e){if(!e||typeof e!="object")return!1;var t=Object.getPrototypeOf(e);if(t===null)return!0;var i=Object.hasOwnProperty.call(t,"constructor")&&t.constructor;return i===Object||typeof i=="function"&&Function.toString.call(i)===gO})(n)||Array.isArray(n)||!!n[Yv]||!!n.constructor[Yv]||cp(n)||up(n))}function lO(n){return fs(n)||ei(23,n),n[Tn].t}function ja(n,e,t){t===void 0&&(t=!1),Co(n)===0?(t?Object.keys:mp)(n).forEach(function(i){t&&typeof i=="symbol"||e(i,n[i],n)}):n.forEach(function(i,r){return e(r,i,n)})}function Co(n){var e=n[Tn];return e?e.i>3?e.i-4:e.i:Array.isArray(n)?1:cp(n)?2:up(n)?3:0}function Nd(n,e){return Co(n)===2?n.has(e):Object.prototype.hasOwnProperty.call(n,e)}function cO(n,e){return Co(n)===2?n.get(e):n[e]}function a1(n,e,t){var i=Co(n);i===2?n.set(e,t):i===3?(n.delete(e),n.add(t)):n[e]=t}function uO(n,e){return n===e?n!==0||1/n==1/e:n!=n&&e!=e}function cp(n){return pO&&n instanceof Map}function up(n){return mO&&n instanceof Set}function us(n){return n.o||n.t}function hp(n){if(Array.isArray(n))return Array.prototype.slice.call(n);var e=vO(n);delete e[Tn];for(var t=mp(e),i=0;i<t.length;i++){var r=t[i],s=e[r];s.writable===!1&&(s.writable=!0,s.configurable=!0),(s.get||s.set)&&(e[r]={configurable:!0,writable:!0,enumerable:s.enumerable,value:n[r]})}return Object.create(Object.getPrototypeOf(n),e)}function fp(n,e){return e===void 0&&(e=!1),dp(n)||fs(n)||!ds(n)||(Co(n)>1&&(n.set=n.add=n.clear=n.delete=hO),Object.freeze(n),e&&ja(n,function(t,i){return fp(i,!0)},!0)),n}function hO(){ei(2)}function dp(n){return n==null||typeof n!="object"||Object.isFrozen(n)}function ir(n){var e=_O[n];return e||ei(18,n),e}function Vv(){return Ya}function yd(n,e){e&&(ir("Patches"),n.u=[],n.s=[],n.v=e)}function th(n){Od(n),n.p.forEach(fO),n.p=null}function Od(n){n===Ya&&(Ya=n.l)}function Gv(n){return Ya={p:[],l:Ya,h:n,m:!0,_:0}}function fO(n){var e=n[Tn];e.i===0||e.i===1?e.j():e.O=!0}function bd(n,e){e._=e.p.length;var t=e.p[0],i=n!==void 0&&n!==t;return e.h.g||ir("ES5").S(e,n,i),i?(t[Tn].P&&(th(e),ei(4)),ds(n)&&(n=nh(e,n),e.l||ih(e,n)),e.u&&ir("Patches").M(t[Tn],n,e.u,e.s)):n=nh(e,t,[]),th(e),e.u&&e.v(e.u,e.s),n!==l1?n:void 0}function nh(n,e,t){if(dp(e))return e;var i=e[Tn];if(!i)return ja(e,function(s,o){return Hv(n,i,e,s,o,t)},!0),e;if(i.A!==n)return e;if(!i.P)return ih(n,i.t,!0),i.t;if(!i.I){i.I=!0,i.A._--;var r=i.i===4||i.i===5?i.o=hp(i.k):i.o;ja(i.i===3?new Set(r):r,function(s,o){return Hv(n,i,r,s,o,t)}),ih(n,r,!1),t&&n.u&&ir("Patches").R(i,t,n.u,n.s)}return i.o}function Hv(n,e,t,i,r,s){if(fs(r)){var o=nh(n,r,s&&e&&e.i!==3&&!Nd(e.D,i)?s.concat(i):void 0);if(a1(t,i,o),!fs(o))return;n.m=!1}if(ds(r)&&!dp(r)){if(!n.h.F&&n._<1)return;nh(n,r),e&&e.A.l||ih(n,r)}}function ih(n,e,t){t===void 0&&(t=!1),n.h.F&&n.m&&fp(e,t)}function Sd(n,e){var t=n[Tn];return(t?us(t):n)[e]}function Wv(n,e){if(e in n)for(var t=Object.getPrototypeOf(n);t;){var i=Object.getOwnPropertyDescriptor(t,e);if(i)return i;t=Object.getPrototypeOf(t)}}function Ud(n){n.P||(n.P=!0,n.l&&Ud(n.l))}function Md(n){n.o||(n.o=hp(n.t))}function Fd(n,e,t){var i=cp(e)?ir("MapSet").N(e,t):up(e)?ir("MapSet").T(e,t):n.g?(function(r,s){var o=Array.isArray(r),a={i:o?1:0,A:s?s.A:Vv(),P:!1,I:!1,D:{},l:s,t:r,k:null,o:null,j:null,C:!1},l=a,c=Yu;o&&(l=[a],c=Zu);var h=Proxy.revocable(l,c),u=h.revoke,f=h.proxy;return a.k=f,a.j=u,f})(e,t):ir("ES5").J(e,t);return(t?t.A:Vv()).p.push(i),i}function dO(n){return fs(n)||ei(22,n),(function e(t){if(!ds(t))return t;var i,r=t[Tn],s=Co(t);if(r){if(!r.P&&(r.i<4||!ir("ES5").K(r)))return r.t;r.I=!0,i=Xv(t,s),r.I=!1}else i=Xv(t,s);return ja(i,function(o,a){r&&cO(r.t,o)===a||a1(i,o,e(a))}),s===3?new Set(i):i})(n)}function Xv(n,e){switch(e){case 2:return new Map(n);case 3:return Array.from(n)}return hp(n)}var qv,Ya,pp=typeof Symbol<"u"&&typeof Symbol("x")=="symbol",pO=typeof Map<"u",mO=typeof Set<"u",jv=typeof Proxy<"u"&&Proxy.revocable!==void 0&&typeof Reflect<"u",l1=pp?Symbol.for("immer-nothing"):((qv={})["immer-nothing"]=!0,qv),Yv=pp?Symbol.for("immer-draftable"):"__$immer_draftable",Tn=pp?Symbol.for("immer-state"):"__$immer_state",gO=""+Object.prototype.constructor,mp=typeof Reflect<"u"&&Reflect.ownKeys?Reflect.ownKeys:Object.getOwnPropertySymbols!==void 0?function(n){return Object.getOwnPropertyNames(n).concat(Object.getOwnPropertySymbols(n))}:Object.getOwnPropertyNames,vO=Object.getOwnPropertyDescriptors||function(n){var e={};return mp(n).forEach(function(t){e[t]=Object.getOwnPropertyDescriptor(n,t)}),e},_O={},Yu={get:function(n,e){if(e===Tn)return n;var t=us(n);if(!Nd(t,e))return(function(r,s,o){var a,l=Wv(s,o);return l?"value"in l?l.value:(a=l.get)===null||a===void 0?void 0:a.call(r.k):void 0})(n,t,e);var i=t[e];return n.I||!ds(i)?i:i===Sd(n.t,e)?(Md(n),n.o[e]=Fd(n.A.h,i,n)):i},has:function(n,e){return e in us(n)},ownKeys:function(n){return Reflect.ownKeys(us(n))},set:function(n,e,t){var i=Wv(us(n),e);if(i?.set)return i.set.call(n.k,t),!0;if(!n.P){var r=Sd(us(n),e),s=r?.[Tn];if(s&&s.t===t)return n.o[e]=t,n.D[e]=!1,!0;if(uO(t,r)&&(t!==void 0||Nd(n.t,e)))return!0;Md(n),Ud(n)}return n.o[e]===t&&typeof t!="number"&&(t!==void 0||e in n.o)||(n.o[e]=t,n.D[e]=!0,!0)},deleteProperty:function(n,e){return Sd(n.t,e)!==void 0||e in n.t?(n.D[e]=!1,Md(n),Ud(n)):delete n.D[e],n.o&&delete n.o[e],!0},getOwnPropertyDescriptor:function(n,e){var t=us(n),i=Reflect.getOwnPropertyDescriptor(t,e);return i&&{writable:!0,configurable:n.i!==1||e!=="length",enumerable:i.enumerable,value:t[e]}},defineProperty:function(){ei(11)},getPrototypeOf:function(n){return Object.getPrototypeOf(n.t)},setPrototypeOf:function(){ei(12)}},Zu={};ja(Yu,function(n,e){Zu[n]=function(){return arguments[0]=arguments[0][0],e.apply(this,arguments)}}),Zu.deleteProperty=function(n,e){return Yu.deleteProperty.call(this,n[0],e)},Zu.set=function(n,e,t){return Yu.set.call(this,n[0],e,t,n[0])};var xO=(function(){function n(t){var i=this;this.g=jv,this.F=!0,this.produce=function(r,s,o){if(typeof r=="function"&&typeof s!="function"){var a=s;s=r;var l=i;return function(d){var m=this;d===void 0&&(d=a);for(var v=arguments.length,g=Array(v>1?v-1:0),p=1;p<v;p++)g[p-1]=arguments[p];return l.produce(d,function(x){var b;return(b=s).call.apply(b,[m,x].concat(g))})}}var c;if(typeof s!="function"&&ei(6),o!==void 0&&typeof o!="function"&&ei(7),ds(r)){var h=Gv(i),u=Fd(i,r,void 0),f=!0;try{c=s(u),f=!1}finally{f?th(h):Od(h)}return typeof Promise<"u"&&c instanceof Promise?c.then(function(d){return yd(h,o),bd(d,h)},function(d){throw th(h),d}):(yd(h,o),bd(c,h))}if(!r||typeof r!="object")return(c=s(r))===l1?void 0:(c===void 0&&(c=r),i.F&&fp(c,!0),c);ei(21,r)},this.produceWithPatches=function(r,s){return typeof r=="function"?function(l){for(var c=arguments.length,h=Array(c>1?c-1:0),u=1;u<c;u++)h[u-1]=arguments[u];return i.produceWithPatches(l,function(f){return r.apply(void 0,[f].concat(h))})}:[i.produce(r,s,function(l,c){o=l,a=c}),o,a];var o,a},typeof t?.useProxies=="boolean"&&this.setUseProxies(t.useProxies),typeof t?.autoFreeze=="boolean"&&this.setAutoFreeze(t.autoFreeze)}var e=n.prototype;return e.createDraft=function(t){ds(t)||ei(8),fs(t)&&(t=dO(t));var i=Gv(this),r=Fd(this,t,void 0);return r[Tn].C=!0,Od(i),r},e.finishDraft=function(t,i){var r=t&&t[Tn],s=r.A;return yd(s,i),bd(void 0,s)},e.setAutoFreeze=function(t){this.F=t},e.setUseProxies=function(t){t&&!jv&&ei(20),this.g=t},e.applyPatches=function(t,i){var r;for(r=i.length-1;r>=0;r--){var s=i[r];if(s.path.length===0&&s.op==="replace"){t=s.value;break}}var o=ir("Patches").$;return fs(t)?o(t,i):this.produce(t,function(a){return o(a,i.slice(r+1))})},n})(),Gn=new xO,B8=Gn.produce,z8=Gn.produceWithPatches.bind(Gn),k8=Gn.setAutoFreeze.bind(Gn),V8=Gn.setUseProxies.bind(Gn),G8=Gn.applyPatches.bind(Gn),H8=Gn.createDraft.bind(Gn),W8=Gn.finishDraft.bind(Gn),yO={currentProjectStateDefinitionVersion:"0.4.0"},gp=yO;async function bO(n,e,t){await aO(0),n.transaction(({drafts:i})=>{var r;let s=e.address.projectId;i.ephemeral.coreByProject[s]={lastExportedObject:null,loadingState:{type:"loading"}},i.ahistoric.coreByProject[s]={ahistoricStuff:""};function o(){i.ephemeral.coreByProject[s].loadingState={type:"loaded"},i.historic.coreByProject[s]={sheetsById:{},definitionVersion:gp.currentProjectStateDefinitionVersion,revisionHistory:[]}}function a(u){i.ephemeral.coreByProject[s].loadingState={type:"loaded"},i.historic.coreByProject[s]=u}function l(){i.ephemeral.coreByProject[s].loadingState={type:"loaded"}}function c(u){i.ephemeral.coreByProject[s].loadingState={type:"browserStateIsNotBasedOnDiskState",onDiskState:u}}let h=(r=lO(i.historic))==null?void 0:r.coreByProject[e.address.projectId];h?t&&h.revisionHistory.indexOf(t.revisionHistory[0])==-1?c(t):l():t?a(t):o()})}function Zv(){}function c1(n){var e,t;let i=(e=n?.logging)!=null&&e.internal?(t=n.logging.min)!=null?t:256:1/0,r=i<=128,s=i<=512,o=$_(void 0,{_debug:r?console.debug.bind(console,"_coreLogger(TheatreInternalLogger) debug"):Zv,_error:s?console.error.bind(console,"_coreLogger(TheatreInternalLogger) error"):Zv});if(n){let{logger:a,logging:l}=n;a&&o.configureLogger(a),l?o.configureLogging(l):o.configureLogging({dev:!1})}return o.getLogger().named("Theatre")}var SO=class{constructor(n,e={},t){this.config=e,this.publicApi=t,Be(this,"pointers"),Be(this,"_pointerProxies"),Be(this,"address"),Be(this,"_studioReadyDeferred"),Be(this,"_assetStorageReadyDeferred"),Be(this,"_readyPromise"),Be(this,"_sheetTemplates",new kv.Atom({})),Be(this,"sheetTemplatesP",this._sheetTemplates.pointer),Be(this,"_studio"),Be(this,"assetStorage"),Be(this,"type","Theatre_Project"),Be(this,"_logger");var i;this._logger=c1({logging:{dev:!0}}).named("Project",n),this._logger.traceDev("creating project"),this.address={projectId:n};let r=new kv.Atom({ahistoric:{ahistoricStuff:""},historic:(i=e.state)!=null?i:{sheetsById:{},definitionVersion:gp.currentProjectStateDefinitionVersion,revisionHistory:[]},ephemeral:{loadingState:{type:"loaded"},lastExportedObject:null}});this._assetStorageReadyDeferred=Lr(),this.assetStorage={getAssetUrl:s=>{var o;return"".concat((o=e.assets)==null?void 0:o.baseUrl,"/").concat(s)},createAsset:()=>{throw new Error("Please wait for Project.ready to use assets.")}},this._pointerProxies={historic:new xd.PointerProxy(r.pointer.historic),ahistoric:new xd.PointerProxy(r.pointer.ahistoric),ephemeral:new xd.PointerProxy(r.pointer.ephemeral)},this.pointers={historic:this._pointerProxies.historic.pointer,ahistoric:this._pointerProxies.ahistoric.pointer,ephemeral:this._pointerProxies.ephemeral.pointer},kd.add(n,this),this._studioReadyDeferred=Lr(),this._readyPromise=Promise.all([this._studioReadyDeferred.promise,this._assetStorageReadyDeferred.promise]).then(()=>{}),e.state?setTimeout(()=>{this._studio||(this._studioReadyDeferred.resolve(void 0),this._assetStorageReadyDeferred.resolve(void 0),this._logger._trace("ready deferred resolved with no state"))},0):typeof window>"u"?console.error('Argument config.state in Theatre.getProject("'.concat(n,'", config) is empty. ')+"You can safely ignore this message if you're developing a Next.js/Remix project in development mode. But if you are shipping to your end-users, then you need to set config.state, otherwise your project's state will be empty and nothing will animate. Learn more at https://www.theatrejs.com/docs/latest/manual/projects#state"):setTimeout(()=>{if(!this._studio)throw new Error('Argument config.state in Theatre.getProject("'.concat(n,'", config) is empty. This is fine ')+"while you are using @theatre/core along with @theatre/studio. But since @theatre/studio "+'is not loaded, the state of project "'.concat(n,`" will be empty.

`)+`To fix this, you need to add @theatre/studio into the bundle and export the project's state. Learn how to do that at https://www.theatrejs.com/docs/latest/manual/projects#state
`)},1e3)}attachToStudio(n){if(this._studio){if(this._studio!==n)throw new Error("Project ".concat(this.address.projectId," is already attached to studio ").concat(this._studio.address.studioId));console.warn("Project ".concat(this.address.projectId," is already attached to studio ").concat(this._studio.address.studioId));return}this._studio=n,n.initialized.then(async()=>{var e;await bO(n,this,this.config.state),this._pointerProxies.historic.setPointer(n.atomP.historic.coreByProject[this.address.projectId]),this._pointerProxies.ahistoric.setPointer(n.atomP.ahistoric.coreByProject[this.address.projectId]),this._pointerProxies.ephemeral.setPointer(n.atomP.ephemeral.coreByProject[this.address.projectId]),await n.createAssetStorage(this,(e=this.config.assets)==null?void 0:e.baseUrl).then(t=>{this.assetStorage=t,this._assetStorageReadyDeferred.resolve(void 0)}),this._studioReadyDeferred.resolve(void 0)}).catch(e=>{throw console.error(e),e})}get isAttachedToStudio(){return!!this._studio}get ready(){return this._readyPromise}isReady(){return this._studioReadyDeferred.status==="resolved"&&this._assetStorageReadyDeferred.status==="resolved"}getOrCreateSheet(n,e="default"){let t=this._sheetTemplates.get()[n];return t||(t=new sO(this,n),this._sheetTemplates.reduce(i=>zi(Ft({},i),{[n]:t}))),t.getInstance(e)}},MO=class{get type(){return"Theatre_Project_PublicAPI"}constructor(n,e={}){Ja(this,new SO(n,e,this))}get ready(){return dt(this).ready}get isReady(){return dt(this).isReady()}get address(){return Ft({},dt(this).address)}getAssetUrl(n){if(!this.isReady){console.error("Calling `project.getAssetUrl()` before `project.ready` is resolved, will always return `undefined`. Either use `project.ready.then(() => project.getAssetUrl())` or `await project.ready` before calling `project.getAssetUrl()`.");return}return n.id?dt(this).assetStorage.getAssetUrl(n.id):void 0}sheet(n,e="default"){let t=ju(n,"project.sheet");return dt(this).getOrCreateSheet(t,e).publicApi}},X8=sh(Qv()),u1=Ht(),Bd=Ht();function h1(n,e={}){let t=kd.get(n);if(t)return t.publicApi;let r=c1().named("Project",n);return e.state?(TO(n,e.state),r._debug("deep validated config.state on disk")):r._debug("no config.state"),new MO(n,e)}var wO=(n,e)=>{if(Array.isArray(e)||e==null||e.definitionVersion!==gp.currentProjectStateDefinitionVersion)throw new So("Error validating conf.state in Theatre.getProject(".concat(JSON.stringify(n),", conf). The state seems to be formatted in a way that is unreadable to Theatre.js. Read more at https://www.theatrejs.com/docs/latest/manual/projects#state"))},TO=(n,e)=>{wO(n,e)};function vp(n,e,t){let i=t?dt(t).ticker:n1();if((0,u1.isPointer)(n))return(0,Bd.pointerToPrism)(n).onChange(i,e,!0);if((0,Bd.isPrism)(n))return n.onChange(i,e,!0);throw new Error("Called onChange(p) where p is neither a pointer nor a prism.")}function f1(n){if((0,u1.isPointer)(n))return(0,Bd.pointerToPrism)(n).getValue();throw new Error("Called val(p) where p is not a pointer.")}var AO=class{constructor(){Be(this,"_studio")}get type(){return"Theatre_CoreBundle"}get version(){return"0.7.2"}getBitsForStudio(n,e){if(this._studio)throw new Error("@theatre/core is already attached to @theatre/studio");this._studio=n;let t={projectsP:kd.atom.pointer.projects,privateAPI:dt,coreExports:t_,getCoreRafDriver:t1};e(t)}};EO();function EO(){if(typeof window>"u")return;let n=window[_d];if(typeof n<"u")throw typeof n=="object"&&n&&typeof n.version=="string"?new Error(`It seems that the module '@theatre/core' is loaded more than once. This could have two possible causes:
1. You might have two separate versions of Theatre.js in node_modules.
2. Or this might be a bundling misconfiguration, in case you're using a bundler like Webpack/ESBuild/Rollup.

Note that it **is okay** to import '@theatre/core' multiple times. But those imports should point to the same module.`):new Error("The variable window.".concat(_d," seems to be already set by a module other than @theatre/core."));let e=new AO;window[_d]=e;let t=window[yN];t&&t!==null&&t.type==="Theatre_StudioBundle"&&t.registerCoreBundle(e)}});var vm=0,ff=1,_m=2;var fa=1,xm=2,$s=3,Zi=0,Wt=1,wt=2,Ri=0,Wr=1,Un=2,df=3,pf=4,Ec=5;var br=100,ym=101,bm=102,Sm=103,Mm=104,wm=200,Cc=201,Tm=202,Am=203,kl=204,Bs=205,Em=206,Cm=207,Pm=208,Rm=209,Im=210,Dm=211,Lm=212,Nm=213,Om=214,Vl=0,Gl=1,Hl=2,Xr=3,Wl=4,Xl=5,ql=6,jl=7,Pc=0,Um=1,Fm=2,hi=0,mf=1,gf=2,vf=3,da=4,_f=5,xf=6,yf=7;var bf=300,Ar=301,$r=302,Rc=303,Ic=304,pa=306,Yl=1e3,wi=1001,Zl=1002,$t=1003,Bm=1004;var ma=1005;var rn=1006,Dc=1007;var Er=1008;var _n=1009,Sf=1010,Mf=1011,Ks=1012,Lc=1013,fi=1014,Yn=1015,Ii=1016,Nc=1017,Oc=1018,Qs=1020,wf=35902,Tf=35899,Af=1021,Ef=1022,Zn=1023,Ti=1026,Cr=1027,Uc=1028,Fc=1029,Kr=1030,Bc=1031;var zc=1033,ga=33776,va=33777,_a=33778,xa=33779,kc=35840,Vc=35841,Gc=35842,Hc=35843,Wc=36196,Xc=37492,qc=37496,jc=37488,Yc=37489,Zc=37490,Jc=37491,$c=37808,Kc=37809,Qc=37810,eu=37811,tu=37812,nu=37813,iu=37814,ru=37815,su=37816,ou=37817,au=37818,lu=37819,cu=37820,uu=37821,hu=36492,fu=36494,du=36495,pu=36283,mu=36284,gu=36285,vu=36286;var Vo=2300,Jl=2301,Bl=2302,$h=2303,Kh=2400,Qh=2401,ef=2402;var zm=3200;var _u=0,km=1,di="",Lt="srgb",qr="srgb-linear",Go="linear",lt="srgb";var Gr=7680;var tf=519,Vm=512,Gm=513,Hm=514,xu=515,Wm=516,Xm=517,yu=518,qm=519,nf=35044,tr=35048;var Cf="300 es",ai=2e3,zs=2001;function J1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function $1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ks(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function jm(){let n=ks("canvas");return n.style.display="block",n}var Fp={},Vs=null;function Pf(...n){let e="THREE."+n.shift();Vs?Vs("log",e,...n):console.log(e,...n)}function Ym(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function je(...n){n=Ym(n);let e="THREE."+n.shift();if(Vs)Vs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function qe(...n){n=Ym(n);let e="THREE."+n.shift();if(Vs)Vs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ho(...n){let e=n.join(" ");e in Fp||(Fp[e]=!0,je(...n))}function Zm(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Jm={[Vl]:Gl,[Hl]:ql,[Wl]:jl,[Xr]:Xl,[Gl]:Vl,[ql]:Hl,[jl]:Wl,[Xl]:Xr},Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mh=Math.PI/180,$l=180/Math.PI;function eo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function it(n,e,t){return Math.max(e,Math.min(t,n))}function K1(n,e){return(n%e+e)%e}function wh(n,e,t){return(1-t)*n+t*e}function Ro(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function gn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ye=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ai=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],f=s[o+0],d=s[o+1],m=s[o+2],v=s[o+3];if(u!==v||l!==f||c!==d||h!==m){let g=l*f+c*d+h*m+u*v;g<0&&(f=-f,d=-d,m=-m,v=-v,g=-g);let p=1-a;if(g<.9995){let x=Math.acos(g),b=Math.sin(x);p=Math.sin(p*x)/b,a=Math.sin(a*x)/b,l=l*p+f*a,c=c*p+d*a,h=h*p+m*a,u=u*p+v*a}else{l=l*p+f*a,c=c*p+d*a,h=h*p+m*a,u=u*p+v*a;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[o],f=s[o+1],d=s[o+2],m=s[o+3];return e[t]=a*m+h*u+l*d-c*f,e[t+1]=l*m+h*f+c*u-a*d,e[t+2]=c*m+h*d+a*f-l*u,e[t+3]=h*m-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),u=a(s/2),f=l(i/2),d=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),h=2*(a*t-s*r),u=2*(s*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Th.copy(this).projectOnVector(e),this.sub(Th)}reflect(e){return this.sub(Th.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Th=new k,Bp=new Ai,Qe=class n{constructor(e,t,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],v=r[0],g=r[3],p=r[6],x=r[1],b=r[4],M=r[7],A=r[2],S=r[5],y=r[8];return s[0]=o*v+a*x+l*A,s[3]=o*g+a*b+l*S,s[6]=o*p+a*M+l*y,s[1]=c*v+h*x+u*A,s[4]=c*g+h*b+u*S,s[7]=c*p+h*M+u*y,s[2]=f*v+d*x+m*A,s[5]=f*g+d*b+m*S,s[8]=f*p+d*M+m*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,m=t*u+i*f+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(r*c-h*i)*v,e[2]=(a*i-r*o)*v,e[3]=f*v,e[4]=(h*t-r*l)*v,e[5]=(r*s-a*t)*v,e[6]=d*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ah.makeScale(e,t)),this}rotate(e){return this.premultiply(Ah.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ah.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ah=new Qe,zp=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kp=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Q1(){let n={enabled:!0,workingColorSpace:qr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===lt&&(r.r=Yi(r.r),r.g=Yi(r.g),r.b=Yi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===lt&&(r.r=Fs(r.r),r.g=Fs(r.g),r.b=Fs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===di?Go:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ho("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ho("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qr]:{primaries:e,whitePoint:i,transfer:Go,toXYZ:zp,fromXYZ:kp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:i,transfer:lt,toXYZ:zp,fromXYZ:kp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),n}var st=Q1();function Yi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ms,Kl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ms===void 0&&(Ms=ks("canvas")),Ms.width=e.width,Ms.height=e.height;let r=Ms.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ms}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ks("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Yi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Yi(t[i]/255)*255):t[i]=Yi(t[i]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ex=0,Gs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=eo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Eh(r[o].image)):s.push(Eh(r[o]))}else s=Eh(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Eh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Kl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var tx=0,Ch=new k,hn=class n extends Ji{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=wi,r=wi,s=rn,o=Er,a=Zn,l=_n,c=n.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=eo(),this.name="",this.source=new Gs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ch).x}get height(){return this.source.getSize(Ch).y}get depth(){return this.source.getSize(Ch).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yl:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case Zl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yl:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case Zl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=bf;hn.DEFAULT_ANISOTROPY=1;var vt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,M=(d+1)/2,A=(p+1)/2,S=(h+f)/4,y=(u+v)/4,_=(m+g)/4;return b>M&&b>A?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=S/i,s=y/i):M>A?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=S/r,s=_/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=y/s,r=_/s),this.set(i,r,s,t),this}let x=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-v)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ql=class extends Ji{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let r={width:e,height:t,depth:i.depth},s=new hn(r),o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Gs(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends Ql{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Wo=class extends hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=$t,this.minFilter=$t,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ec=class extends hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=$t,this.minFilter=$t,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ot=class n{constructor(e,t,i,r,s,o,a,l,c,h,u,f,d,m,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,h,u,f,d,m,v,g)}set(e,t,i,r,s,o,a,l,c,h,u,f,d,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,i=e.elements,r=1/ws.setFromMatrixColumn(e,0).length(),s=1/ws.setFromMatrixColumn(e,1).length(),o=1/ws.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,m=c*h,v=c*u;t[0]=f+v*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,m=c*h,v=c*u;t[0]=f-v*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,v=a*u;t[0]=l*h,t[4]=m*c-d,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=v-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nx,e,ix)}lookAt(e,t,i){let r=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),pr.crossVectors(i,Cn),pr.lengthSq()===0&&(Math.abs(i.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),pr.crossVectors(i,Cn)),pr.normalize(),ul.crossVectors(Cn,pr),r[0]=pr.x,r[4]=ul.x,r[8]=Cn.x,r[1]=pr.y,r[5]=ul.y,r[9]=Cn.y,r[2]=pr.z,r[6]=ul.z,r[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],v=i[6],g=i[10],p=i[14],x=i[3],b=i[7],M=i[11],A=i[15],S=r[0],y=r[4],_=r[8],w=r[12],L=r[1],C=r[5],B=r[9],G=r[13],Z=r[2],U=r[6],Y=r[10],V=r[14],q=r[3],z=r[7],F=r[11],J=r[15];return s[0]=o*S+a*L+l*Z+c*q,s[4]=o*y+a*C+l*U+c*z,s[8]=o*_+a*B+l*Y+c*F,s[12]=o*w+a*G+l*V+c*J,s[1]=h*S+u*L+f*Z+d*q,s[5]=h*y+u*C+f*U+d*z,s[9]=h*_+u*B+f*Y+d*F,s[13]=h*w+u*G+f*V+d*J,s[2]=m*S+v*L+g*Z+p*q,s[6]=m*y+v*C+g*U+p*z,s[10]=m*_+v*B+g*Y+p*F,s[14]=m*w+v*G+g*V+p*J,s[3]=x*S+b*L+M*Z+A*q,s[7]=x*y+b*C+M*U+A*z,s[11]=x*_+b*B+M*Y+A*F,s[15]=x*w+b*G+M*V+A*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],v=e[7],g=e[11],p=e[15],x=l*d-c*f,b=a*d-c*u,M=a*f-l*u,A=o*d-c*h,S=o*f-l*h,y=o*u-a*h;return t*(v*x-g*b+p*M)-i*(m*x-g*A+p*S)+r*(m*b-v*A+p*y)-s*(m*M-v*S+g*y)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],v=e[13],g=e[14],p=e[15],x=t*a-i*o,b=t*l-r*o,M=t*c-s*o,A=i*l-r*a,S=i*c-s*a,y=r*c-s*l,_=h*v-u*m,w=h*g-f*m,L=h*p-d*m,C=u*g-f*v,B=u*p-d*v,G=f*p-d*g,Z=x*G-b*B+M*C+A*L-S*w+y*_;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/Z;return e[0]=(a*G-l*B+c*C)*U,e[1]=(r*B-i*G-s*C)*U,e[2]=(v*y-g*S+p*A)*U,e[3]=(f*S-u*y-d*A)*U,e[4]=(l*L-o*G-c*w)*U,e[5]=(t*G-r*L+s*w)*U,e[6]=(g*M-m*y-p*b)*U,e[7]=(h*y-f*M+d*b)*U,e[8]=(o*B-a*L+c*_)*U,e[9]=(i*L-t*B-s*_)*U,e[10]=(m*S-v*M+p*x)*U,e[11]=(u*M-h*S-d*x)*U,e[12]=(a*w-o*C-l*_)*U,e[13]=(t*C-i*w+r*_)*U,e[14]=(v*b-m*A-g*x)*U,e[15]=(h*A-u*b+f*x)*U,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,m=s*u,v=o*h,g=o*u,p=a*u,x=l*c,b=l*h,M=l*u,A=i.x,S=i.y,y=i.z;return r[0]=(1-(v+p))*A,r[1]=(d+M)*A,r[2]=(m-b)*A,r[3]=0,r[4]=(d-M)*S,r[5]=(1-(f+p))*S,r[6]=(g+x)*S,r[7]=0,r[8]=(m+b)*y,r[9]=(g-x)*y,r[10]=(1-(f+v))*y,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinant();if(s===0)return i.set(1,1,1),t.identity(),this;let o=ws.set(r[0],r[1],r[2]).length(),a=ws.set(r[4],r[5],r[6]).length(),l=ws.set(r[8],r[9],r[10]).length();s<0&&(o=-o),ri.copy(this);let c=1/o,h=1/a,u=1/l;return ri.elements[0]*=c,ri.elements[1]*=c,ri.elements[2]*=c,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=u,ri.elements[9]*=u,ri.elements[10]*=u,t.setFromRotationMatrix(ri),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=ai,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(i-r),f=(t+e)/(t-e),d=(i+r)/(i-r),m,v;if(l)m=s/(o-s),v=o*s/(o-s);else if(a===ai)m=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===zs)m=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=ai,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-r),f=-(t+e)/(t-e),d=-(i+r)/(i-r),m,v;if(l)m=1/(o-s),v=o/(o-s);else if(a===ai)m=-2/(o-s),v=-(o+s)/(o-s);else if(a===zs)m=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ws=new k,ri=new ot,nx=new k(0,0,0),ix=new k(1,1,1),pr=new k,ul=new k,Cn=new k,Vp=new ot,Gp=new Ai,Xn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(it(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Vp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gp.setFromEuler(this),this.setFromQuaternion(Gp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var Hs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rx=0,Hp=new k,Ts=new Ai,Hi=new ot,hl=new k,Io=new k,sx=new k,ox=new Ai,Wp=new k(1,0,0),Xp=new k(0,1,0),qp=new k(0,0,1),jp={type:"added"},ax={type:"removed"},As={type:"childadded",child:null},Ph={type:"childremoved",child:null},_t=class n extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=eo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new k,t=new Xn,i=new Ai,r=new k(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ot},normalMatrix:{value:new Qe}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.premultiply(Ts),this}rotateX(e){return this.rotateOnAxis(Wp,e)}rotateY(e){return this.rotateOnAxis(Xp,e)}rotateZ(e){return this.rotateOnAxis(qp,e)}translateOnAxis(e,t){return Hp.copy(e).applyQuaternion(this.quaternion),this.position.add(Hp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wp,e)}translateY(e){return this.translateOnAxis(Xp,e)}translateZ(e){return this.translateOnAxis(qp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?hl.copy(e):hl.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(Io,hl,this.up):Hi.lookAt(hl,Io,this.up),this.quaternion.setFromRotationMatrix(Hi),r&&(Hi.extractRotation(r.matrixWorld),Ts.setFromRotationMatrix(Hi),this.quaternion.premultiply(Ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jp),As.child=e,this.dispatchEvent(As),As.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ax),Ph.child=e,this.dispatchEvent(Ph),Ph.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jp),As.child=e,this.dispatchEvent(As),As.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,e,sx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,ox,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};_t.DEFAULT_UP=new k(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var nt=class extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}},lx={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lx)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new nt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},$m={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mr={h:0,s:0,l:0},fl={h:0,s:0,l:0};function Rh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=st.workingColorSpace){if(e=K1(e,1),t=it(t,0,1),i=it(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Rh(o,s,e+1/3),this.g=Rh(o,s,e),this.b=Rh(o,s,e-1/3)}return st.colorSpaceToWorking(this,r),this}setStyle(e,t=Lt){function i(s){s!==void 0&&parseFloat(s)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let i=$m[e.toLowerCase()];return i!==void 0?this.setHex(i,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=Fs(e.r),this.g=Fs(e.g),this.b=Fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return st.workingToColorSpace(un.copy(this),e),Math.round(it(un.r*255,0,255))*65536+Math.round(it(un.g*255,0,255))*256+Math.round(it(un.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(un.copy(this),t);let i=un.r,r=un.g,s=un.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=Lt){st.workingToColorSpace(un.copy(this),e);let t=un.r,i=un.g,r=un.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(mr),this.setHSL(mr.h+e,mr.s+t,mr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(mr),e.getHSL(fl);let i=wh(mr.h,fl.h,t),r=wh(mr.s,fl.s,t),s=wh(mr.l,fl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Xe;Xe.NAMES=$m;var fn=class extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},si=new k,Wi=new k,Ih=new k,Xi=new k,Es=new k,Cs=new k,Yp=new k,Dh=new k,Lh=new k,Nh=new k,Oh=new vt,Uh=new vt,Fh=new vt,yr=class n{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),si.subVectors(e,t),r.cross(si);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){si.subVectors(r,t),Wi.subVectors(i,t),Ih.subVectors(e,t);let o=si.dot(si),a=si.dot(Wi),l=si.dot(Ih),c=Wi.dot(Wi),h=Wi.dot(Ih),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return s.set(1-d-m,m,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Xi.x),l.addScaledVector(o,Xi.y),l.addScaledVector(a,Xi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Oh.setScalar(0),Uh.setScalar(0),Fh.setScalar(0),Oh.fromBufferAttribute(e,t),Uh.fromBufferAttribute(e,i),Fh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Oh,s.x),o.addScaledVector(Uh,s.y),o.addScaledVector(Fh,s.z),o}static isFrontFacing(e,t,i,r){return si.subVectors(i,t),Wi.subVectors(e,t),si.cross(Wi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),si.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Es.subVectors(r,i),Cs.subVectors(s,i),Dh.subVectors(e,i);let l=Es.dot(Dh),c=Cs.dot(Dh);if(l<=0&&c<=0)return t.copy(i);Lh.subVectors(e,r);let h=Es.dot(Lh),u=Cs.dot(Lh);if(h>=0&&u<=h)return t.copy(r);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Es,o);Nh.subVectors(e,s);let d=Es.dot(Nh),m=Cs.dot(Nh);if(m>=0&&d<=m)return t.copy(s);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Cs,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Yp.subVectors(s,r),a=(u-h)/(u-h+(d-m)),t.copy(r).addScaledVector(Yp,a);let p=1/(g+v+f);return o=v*p,a=f*p,t.copy(i).addScaledVector(Es,o).addScaledVector(Cs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kt=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,oi):oi.fromBufferAttribute(s,o),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),dl.copy(i.boundingBox)),dl.applyMatrix4(e.matrixWorld),this.union(dl)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Do),pl.subVectors(this.max,Do),Ps.subVectors(e.a,Do),Rs.subVectors(e.b,Do),Is.subVectors(e.c,Do),gr.subVectors(Rs,Ps),vr.subVectors(Is,Rs),Br.subVectors(Ps,Is);let t=[0,-gr.z,gr.y,0,-vr.z,vr.y,0,-Br.z,Br.y,gr.z,0,-gr.x,vr.z,0,-vr.x,Br.z,0,-Br.x,-gr.y,gr.x,0,-vr.y,vr.x,0,-Br.y,Br.x,0];return!Bh(t,Ps,Rs,Is,pl)||(t=[1,0,0,0,1,0,0,0,1],!Bh(t,Ps,Rs,Is,pl))?!1:(ml.crossVectors(gr,vr),t=[ml.x,ml.y,ml.z],Bh(t,Ps,Rs,Is,pl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qi=[new k,new k,new k,new k,new k,new k,new k,new k],oi=new k,dl=new Kt,Ps=new k,Rs=new k,Is=new k,gr=new k,vr=new k,Br=new k,Do=new k,pl=new k,ml=new k,zr=new k;function Bh(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){zr.fromArray(n,s);let a=r.x*Math.abs(zr.x)+r.y*Math.abs(zr.y)+r.z*Math.abs(zr.z),l=e.dot(zr),c=t.dot(zr),h=i.dot(zr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Gt=new k,gl=new ye,cx=0,Et=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=nf,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)gl.fromBufferAttribute(this,t),gl.applyMatrix3(e),this.setXY(t,gl.x,gl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ro(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=gn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ro(t,this.array)),t}setX(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ro(t,this.array)),t}setY(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ro(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ro(t,this.array)),t}setW(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),i=gn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),i=gn(i,this.array),r=gn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),i=gn(i,this.array),r=gn(r,this.array),s=gn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nf&&(e.usage=this.usage),e}};var Xo=class extends Et{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var qo=class extends Et{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ke=class extends Et{constructor(e,t,i){super(new Float32Array(e),t,i)}},ux=new Kt,Lo=new k,zh=new k,Ei=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ux.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Lo.subVectors(e,this.center);let t=Lo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Lo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Lo.copy(e.center).add(zh)),this.expandByPoint(Lo.copy(e.center).sub(zh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hx=0,Wn=new ot,kh=new _t,Ds=new k,Pn=new Kt,No=new Kt,Jt=new k,rt=class n extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=eo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(J1(e)?qo:Xo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Qe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,i){return Wn.makeTranslation(e,t,i),this.applyMatrix4(Wn),this}scale(e,t,i){return Wn.makeScale(e,t,i),this.applyMatrix4(Wn),this}lookAt(e){return kh.lookAt(e),kh.updateMatrix(),this.applyMatrix4(kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Pn.setFromBufferAttribute(s),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let i=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];No.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(Pn.min,No.min),Pn.expandByPoint(Jt),Jt.addVectors(Pn.max,No.max),Pn.expandByPoint(Jt)):(Pn.expandByPoint(No.min),Pn.expandByPoint(No.max))}Pn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Jt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Jt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Jt.fromBufferAttribute(a,c),l&&(Ds.fromBufferAttribute(e,c),Jt.add(Ds)),r=Math.max(r,i.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Et(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let _=0;_<i.count;_++)a[_]=new k,l[_]=new k;let c=new k,h=new k,u=new k,f=new ye,d=new ye,m=new ye,v=new k,g=new k;function p(_,w,L){c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,L),f.fromBufferAttribute(s,_),d.fromBufferAttribute(s,w),m.fromBufferAttribute(s,L),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(C),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(C),a[_].add(v),a[w].add(v),a[L].add(v),l[_].add(g),l[w].add(g),l[L].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let _=0,w=x.length;_<w;++_){let L=x[_],C=L.start,B=L.count;for(let G=C,Z=C+B;G<Z;G+=3)p(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let b=new k,M=new k,A=new k,S=new k;function y(_){A.fromBufferAttribute(r,_),S.copy(A);let w=a[_];b.copy(w),b.sub(A.multiplyScalar(A.dot(w))).normalize(),M.crossVectors(S,w);let C=M.dot(l[_])<0?-1:1;o.setXYZW(_,b.x,b.y,b.z,C)}for(let _=0,w=x.length;_<w;++_){let L=x[_],C=L.start,B=L.count;for(let G=C,Z=C+B;G<Z;G+=3)y(e.getX(G+0)),y(e.getX(G+1)),y(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let r=new k,s=new k,o=new k,a=new k,l=new k,c=new k,h=new k,u=new k;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new Et(f,h,u)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var fx=0,li=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=eo(),this.name="",this.type="Material",this.blending=Wr,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kl,this.blendDst=Bs,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gr,this.stencilZFail=Gr,this.stencilZPass=Gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Wr&&(i.blending=this.blending),this.side!==Zi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==kl&&(i.blendSrc=this.blendSrc),this.blendDst!==Bs&&(i.blendDst=this.blendDst),this.blendEquation!==br&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Gr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Gr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ji=new k,Vh=new k,vl=new k,_r=new k,Gh=new k,_l=new k,Hh=new k,jr=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,t),ji.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Vh.copy(e).add(t).multiplyScalar(.5),vl.copy(t).sub(e).normalize(),_r.copy(this.origin).sub(Vh);let s=e.distanceTo(t)*.5,o=-this.direction.dot(vl),a=_r.dot(this.direction),l=-_r.dot(vl),c=_r.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=s*h,u>=0)if(f>=-m)if(f<=m){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Vh).addScaledVector(vl,f),d}intersectSphere(e,t){ji.subVectors(e.center,this.origin);let i=ji.dot(this.direction),r=ji.dot(ji)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,t,i,r,s){Gh.subVectors(t,e),_l.subVectors(i,e),Hh.crossVectors(Gh,_l);let o=this.direction.dot(Hh),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_r.subVectors(this.origin,e);let l=a*this.direction.dot(_l.crossVectors(_r,_l));if(l<0)return null;let c=a*this.direction.dot(Gh.cross(_r));if(c<0||l+c>o)return null;let h=-a*_r.dot(Hh);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class extends li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zp=new ot,kr=new jr,xl=new Ei,Jp=new k,yl=new k,bl=new k,Sl=new k,Wh=new k,Ml=new k,$p=new k,wl=new k,Ge=class extends _t{constructor(e=new rt,t=new Qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ml.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Wh.fromBufferAttribute(u,e),o?Ml.addScaledVector(Wh,h):Ml.addScaledVector(Wh.sub(t),h))}t.add(Ml)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xl.copy(i.boundingSphere),xl.applyMatrix4(s),kr.copy(e.ray).recast(e.near),!(xl.containsPoint(kr.origin)===!1&&(kr.intersectSphere(xl,Jp)===null||kr.origin.distanceToSquared(Jp)>(e.far-e.near)**2))&&(Zp.copy(s).invert(),kr.copy(e.ray).applyMatrix4(Zp),!(i.boundingBox!==null&&kr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,kr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],x=Math.max(g.start,d.start),b=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let M=x,A=b;M<A;M+=3){let S=a.getX(M),y=a.getX(M+1),_=a.getX(M+2);r=Tl(this,p,e,i,c,h,u,S,y,_),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let x=a.getX(g),b=a.getX(g+1),M=a.getX(g+2);r=Tl(this,o,e,i,c,h,u,x,b,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],x=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=x,A=b;M<A;M+=3){let S=M,y=M+1,_=M+2;r=Tl(this,p,e,i,c,h,u,S,y,_),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let x=g,b=g+1,M=g+2;r=Tl(this,o,e,i,c,h,u,x,b,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function dx(n,e,t,i,r,s,o,a){let l;if(e.side===Wt?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Zi,a),l===null)return null;wl.copy(a),wl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(wl);return c<t.near||c>t.far?null:{distance:c,point:wl.clone(),object:n}}function Tl(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,yl),n.getVertexPosition(l,bl),n.getVertexPosition(c,Sl);let h=dx(n,e,t,i,yl,bl,Sl,$p);if(h){let u=new k;yr.getBarycoord($p,yl,bl,Sl,u),r&&(h.uv=yr.getInterpolatedAttribute(r,a,l,c,u,new ye)),s&&(h.uv1=yr.getInterpolatedAttribute(s,a,l,c,u,new ye)),o&&(h.normal=yr.getInterpolatedAttribute(o,a,l,c,u,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new k,materialIndex:0};yr.getNormal(yl,bl,Sl,f.normal),h.face=f,h.barycoord=u}return h}var jo=class extends hn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=$t,h=$t,u,f){super(null,o,a,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ci=class extends Et{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ls=new ot,Kp=new ot,Al=[],Qp=new Kt,px=new ot,Oo=new Ge,Uo=new Ei,ci=class extends Ge{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ci(new Float32Array(i*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,px)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ls),Qp.copy(e.boundingBox).applyMatrix4(Ls),this.boundingBox.union(Qp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ls),Uo.copy(e.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(Uo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Oo.geometry=this.geometry,Oo.material=this.material,Oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uo.copy(this.boundingSphere),Uo.applyMatrix4(i),e.ray.intersectsSphere(Uo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ls),Kp.multiplyMatrices(i,Ls),Oo.matrixWorld=Kp,Oo.raycast(e,Al);for(let o=0,a=Al.length;o<a;o++){let l=Al[o];l.instanceId=s,l.object=this,t.push(l)}Al.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new jo(new Float32Array(r*this.count),r,this.count,Uc,Yn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xh=new k,mx=new k,gx=new Qe,Rn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Xh.subVectors(i,t).cross(mx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Xh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||gx.getNormalMatrix(e),r=this.coplanarPoint(Xh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vr=new Ei,vx=new ye(.5,.5),El=new k,Xs=class{constructor(e=new Rn,t=new Rn,i=new Rn,r=new Rn,s=new Rn,o=new Rn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ai,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],m=s[8],v=s[9],g=s[10],p=s[11],x=s[12],b=s[13],M=s[14],A=s[15];if(r[0].setComponents(c-o,d-h,p-m,A-x).normalize(),r[1].setComponents(c+o,d+h,p+m,A+x).normalize(),r[2].setComponents(c+a,d+u,p+v,A+b).normalize(),r[3].setComponents(c-a,d-u,p-v,A-b).normalize(),i)r[4].setComponents(l,f,g,M).normalize(),r[5].setComponents(c-l,d-f,p-g,A-M).normalize();else if(r[4].setComponents(c-l,d-f,p-g,A-M).normalize(),t===ai)r[5].setComponents(c+l,d+f,p+g,A+M).normalize();else if(t===zs)r[5].setComponents(l,f,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vr)}intersectsSprite(e){Vr.center.set(0,0,0);let t=vx.distanceTo(e.center);return Vr.radius=.7071067811865476+t,Vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(El.x=r.normal.x>0?e.max.x:e.min.x,El.y=r.normal.y>0?e.max.y:e.min.y,El.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(El)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var qs=class extends li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},tc=new k,nc=new k,em=new ot,Fo=new jr,Cl=new Ei,qh=new k,tm=new k,ic=class extends _t{constructor(e=new rt,t=new qs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)tc.fromBufferAttribute(t,r-1),nc.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=tc.distanceTo(nc);e.setAttribute("lineDistance",new Ke(i,1))}else je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Cl.copy(i.boundingSphere),Cl.applyMatrix4(r),Cl.radius+=s,e.ray.intersectsSphere(Cl)===!1)return;em.copy(r).invert(),Fo.copy(e.ray).applyMatrix4(em);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=c){let p=h.getX(v),x=h.getX(v+1),b=Pl(this,e,Fo,l,p,x,v);b&&t.push(b)}if(this.isLineLoop){let v=h.getX(m-1),g=h.getX(d),p=Pl(this,e,Fo,l,v,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=c){let p=Pl(this,e,Fo,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=Pl(this,e,Fo,l,m-1,d,m-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Pl(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(tc.fromBufferAttribute(a,r),nc.fromBufferAttribute(a,s),t.distanceSqToSegment(tc,nc,qh,tm)>i)return;qh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(qh);if(!(c<e.near||c>e.far))return{distance:c,point:tm.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var nm=new k,im=new k,Yo=class extends ic{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)nm.fromBufferAttribute(t,r),im.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+nm.distanceTo(im);e.setAttribute("lineDistance",new Ke(i,1))}else je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var rc=class extends li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rm=new ot,rf=new jr,Rl=new Ei,Il=new k,qn=class extends _t{constructor(e=new rt,t=new rc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rl.copy(i.boundingSphere),Rl.applyMatrix4(r),Rl.radius+=s,e.ray.intersectsSphere(Rl)===!1)return;rm.copy(r).invert(),rf.copy(e.ray).applyMatrix4(rm);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,v=d;m<v;m++){let g=c.getX(m);Il.fromBufferAttribute(u,g),sm(Il,g,l,r,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,v=d;m<v;m++)Il.fromBufferAttribute(u,m),sm(Il,m,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function sm(n,e,t,i,r,s,o){let a=rf.distanceSqToPoint(n);if(a<t){let l=new k;rf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Zo=class extends hn{constructor(e=[],t=Ar,i,r,s,o,a,l,c,h){super(e,t,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Jo=class extends hn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Sr=class extends hn{constructor(e,t,i=fi,r,s,o,a=$t,l=$t,c,h=Ti,u=1){if(h!==Ti&&h!==Cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},sc=class extends Sr{constructor(e,t=fi,i=Ar,r,s,o=$t,a=$t,l,c=Ti){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,r,s,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},$o=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ut=class n extends rt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(u,2));function m(v,g,p,x,b,M,A,S,y,_,w){let L=M/y,C=A/_,B=M/2,G=A/2,Z=S/2,U=y+1,Y=_+1,V=0,q=0,z=new k;for(let F=0;F<Y;F++){let J=F*C-G;for(let W=0;W<U;W++){let H=W*L-B;z[v]=H*x,z[g]=J*b,z[p]=Z,c.push(z.x,z.y,z.z),z[v]=0,z[g]=0,z[p]=S>0?1:-1,h.push(z.x,z.y,z.z),u.push(W/y),u.push(1-F/_),V+=1}}for(let F=0;F<_;F++)for(let J=0;J<y;J++){let W=f+J+U*F,H=f+J+U*(F+1),P=f+(J+1)+U*(F+1),D=f+(J+1)+U*F;l.push(W,H,D),l.push(H,P,D),q+=6}a.addGroup(d,q,w),d+=q,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var js=class n extends rt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new k,h=new ye;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=i+u/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(a,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ct=class n extends rt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],d=[],m=0,v=[],g=i/2,p=0;x(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(d,2));function x(){let M=new k,A=new k,S=0,y=(t-e)/i;for(let _=0;_<=s;_++){let w=[],L=_/s,C=L*(t-e)+e;for(let B=0;B<=r;B++){let G=B/r,Z=G*l+a,U=Math.sin(Z),Y=Math.cos(Z);A.x=C*U,A.y=-L*i+g,A.z=C*Y,u.push(A.x,A.y,A.z),M.set(U,y,Y).normalize(),f.push(M.x,M.y,M.z),d.push(G,1-L),w.push(m++)}v.push(w)}for(let _=0;_<r;_++)for(let w=0;w<s;w++){let L=v[w][_],C=v[w+1][_],B=v[w+1][_+1],G=v[w][_+1];(e>0||w!==0)&&(h.push(L,C,G),S+=3),(t>0||w!==s-1)&&(h.push(C,B,G),S+=3)}c.addGroup(p,S,0),p+=S}function b(M){let A=m,S=new ye,y=new k,_=0,w=M===!0?e:t,L=M===!0?1:-1;for(let B=1;B<=r;B++)u.push(0,g*L,0),f.push(0,L,0),d.push(.5,.5),m++;let C=m;for(let B=0;B<=r;B++){let Z=B/r*l+a,U=Math.cos(Z),Y=Math.sin(Z);y.x=w*Y,y.y=g*L,y.z=w*U,u.push(y.x,y.y,y.z),f.push(0,L,0),S.x=U*.5+.5,S.y=Y*.5*L+.5,d.push(S.x,S.y),m++}for(let B=0;B<r;B++){let G=A+B,Z=C+B;M===!0?h.push(Z,Z+1,G):h.push(Z+1,Z,G),_+=3}c.addGroup(p,_,M===!0?1:2),p+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ko=class n extends Ct{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let h=i[r],f=i[r+1]-h,d=(o-h)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new ye:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new k,r=[],s=[],o=[],a=new k,l=new ot;for(let d=0;d<=e;d++){let m=d/e;r[d]=this.getTangentAt(m,new k)}s[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(it(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(it(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],d*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ys=class extends Dn{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ye){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},oc=class extends Ys{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Rf(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var Dl=new k,jh=new Rf,Yh=new Rf,Zh=new Rf,Ln=class extends Dn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new k){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(Dl.subVectors(r[0],r[1]).add(r[0]),c=Dl);let u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Dl.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Dl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),jh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,v,g),Yh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,v,g),Zh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(jh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Yh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Zh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(jh.calc(l),Yh.calc(l),Zh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new k().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function om(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function _x(n,e){let t=1-n;return t*t*e}function xx(n,e){return 2*(1-n)*n*e}function yx(n,e){return n*n*e}function zo(n,e,t,i){return _x(n,e)+xx(n,t)+yx(n,i)}function bx(n,e){let t=1-n;return t*t*t*e}function Sx(n,e){let t=1-n;return 3*t*t*n*e}function Mx(n,e){return 3*(1-n)*n*n*e}function wx(n,e){return n*n*n*e}function ko(n,e,t,i,r){return bx(n,e)+Sx(n,t)+Mx(n,i)+wx(n,r)}var Qo=class extends Dn{constructor(e=new ye,t=new ye,i=new ye,r=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ye){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ko(e,r.x,s.x,o.x,a.x),ko(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ac=class extends Dn{constructor(e=new k,t=new k,i=new k,r=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new k){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ko(e,r.x,s.x,o.x,a.x),ko(e,r.y,s.y,o.y,a.y),ko(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ea=class extends Dn{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lc=class extends Dn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ta=class extends Dn{constructor(e=new ye,t=new ye,i=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ye){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(zo(e,r.x,s.x,o.x),zo(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends Dn{constructor(e=new k,t=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new k){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(zo(e,r.x,s.x,o.x),zo(e,r.y,s.y,o.y),zo(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ia=class extends Dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(om(a,l.x,c.x,h.x,u.x),om(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ye().fromArray(r))}return this}},cc=Object.freeze({__proto__:null,ArcCurve:oc,CatmullRomCurve3:Ln,CubicBezierCurve:Qo,CubicBezierCurve3:ac,EllipseCurve:Ys,LineCurve:ea,LineCurve3:lc,QuadraticBezierCurve:ta,QuadraticBezierCurve3:na,SplineCurve:ia}),uc=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new cc[r.type]().fromJSON(r))}return this}},$i=class extends uc{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ea(this.currentPoint.clone(),new ye(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new ta(this.currentPoint.clone(),new ye(e,t),new ye(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new Qo(this.currentPoint.clone(),new ye(e,t),new ye(i,r),new ye(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ia(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){let c=new Ys(e,t,i,r,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Mt=class extends $i{constructor(e){super(e),this.uuid=eo(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new $i().fromJSON(r))}return this}};function Tx(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=Km(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=Rx(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let h=a,u=l;for(let f=t;f<r;f+=t){let d=n[f],m=n[f+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ra(s,o,t,a,l,c,0),o}function Km(n,e,t,i,r){let s;if(r===Vx(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=am(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=am(o/i|0,n[o],n[o+1],s);return s&&Zs(s,s.next)&&(oa(s),s=s.next),s}function Yr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Zs(t,t.next)||Ot(t.prev,t,t.next)===0)){if(oa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ra(n,e,t,i,r,s,o){if(!n)return;!o&&s&&Ox(n,i,r,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?Ex(n,i,r,s):Ax(n)){e.push(l.i,n.i,c.i),oa(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Cx(Yr(n),e),ra(n,e,t,i,r,s,2)):o===2&&Px(n,e,t,i,r,s):ra(Yr(n),e,t,i,r,s,1);break}}}function Ax(n){let e=n.prev,t=n,i=n.next;if(Ot(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(r,s,o),u=Math.min(a,l,c),f=Math.max(r,s,o),d=Math.max(a,l,c),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Bo(r,a,s,l,o,c,m.x,m.y)&&Ot(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ex(n,e,t,i){let r=n.prev,s=n,o=n.next;if(Ot(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,h=r.y,u=s.y,f=o.y,d=Math.min(a,l,c),m=Math.min(h,u,f),v=Math.max(a,l,c),g=Math.max(h,u,f),p=sf(d,m,e,t,i),x=sf(v,g,e,t,i),b=n.prevZ,M=n.nextZ;for(;b&&b.z>=p&&M&&M.z<=x;){if(b.x>=d&&b.x<=v&&b.y>=m&&b.y<=g&&b!==r&&b!==o&&Bo(a,h,l,u,c,f,b.x,b.y)&&Ot(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=d&&M.x<=v&&M.y>=m&&M.y<=g&&M!==r&&M!==o&&Bo(a,h,l,u,c,f,M.x,M.y)&&Ot(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=v&&b.y>=m&&b.y<=g&&b!==r&&b!==o&&Bo(a,h,l,u,c,f,b.x,b.y)&&Ot(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=x;){if(M.x>=d&&M.x<=v&&M.y>=m&&M.y<=g&&M!==r&&M!==o&&Bo(a,h,l,u,c,f,M.x,M.y)&&Ot(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Cx(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Zs(i,r)&&e0(i,t,t.next,r)&&sa(i,r)&&sa(r,i)&&(e.push(i.i,t.i,r.i),oa(t),oa(t.next),t=n=r),t=t.next}while(t!==n);return Yr(t)}function Px(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Bx(o,a)){let l=t0(o,a);o=Yr(o,o.next),l=Yr(l,l.next),ra(o,e,t,i,r,s,0),ra(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Rx(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=Km(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(Fx(c))}r.sort(Ix);for(let s=0;s<r.length;s++)t=Dx(r[s],t);return t}function Ix(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function Dx(n,e){let t=Lx(n,e);if(!t)return e;let i=t0(t,n);return Yr(i,i.next),Yr(t,t.next)}function Lx(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(Zs(n,t))return t;do{if(Zs(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Qm(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){let u=Math.abs(r-t.y)/(i-t.x);sa(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Nx(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Nx(n,e){return Ot(n.prev,n,e.prev)<0&&Ot(e.next,n,n.next)<0}function Ox(n,e,t,i){let r=n;do r.z===0&&(r.z=sf(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Ux(r)}function Ux(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function sf(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Fx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Qm(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Bo(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&Qm(n,e,t,i,r,s,o,a)}function Bx(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!zx(n,e)&&(sa(n,e)&&sa(e,n)&&kx(n,e)&&(Ot(n.prev,n,e.prev)||Ot(n,e.prev,e))||Zs(n,e)&&Ot(n.prev,n,n.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Zs(n,e){return n.x===e.x&&n.y===e.y}function e0(n,e,t,i){let r=Nl(Ot(n,e,t)),s=Nl(Ot(n,e,i)),o=Nl(Ot(t,i,n)),a=Nl(Ot(t,i,e));return!!(r!==s&&o!==a||r===0&&Ll(n,t,e)||s===0&&Ll(n,i,e)||o===0&&Ll(t,n,i)||a===0&&Ll(t,e,i))}function Ll(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Nl(n){return n>0?1:n<0?-1:0}function zx(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&e0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function sa(n,e){return Ot(n.prev,n,n.next)<0?Ot(n,e,n.next)>=0&&Ot(n,n.prev,e)>=0:Ot(n,e,n.prev)<0||Ot(n,n.next,e)<0}function kx(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function t0(n,e){let t=of(n.i,n.x,n.y),i=of(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function am(n,e,t,i){let r=of(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function oa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function of(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Vx(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var af=class{static triangulate(e,t,i=2){return Tx(e,t,i)}},Hr=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];lm(e),cm(i,e);let o=e.length;t.forEach(lm);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,cm(i,t[l]);let a=af.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function lm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function cm(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var sn=class n extends rt{constructor(e=new Mt([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ke(r,3)),this.setAttribute("uv",new Ke(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Gx,b,M=!1,A,S,y,_;if(p){b=p.getSpacedPoints(h),M=!0,f=!1;let ae=p.isCatmullRomCurve3?p.closed:!1;A=p.computeFrenetFrames(h,ae),S=new k,y=new k,_=new k}f||(g=0,d=0,m=0,v=0);let w=a.extractPoints(c),L=w.shape,C=w.holes;if(!Hr.isClockWise(L)){L=L.reverse();for(let ae=0,he=C.length;ae<he;ae++){let le=C[ae];Hr.isClockWise(le)&&(C[ae]=le.reverse())}}function G(ae){let le=10000000000000001e-36,be=ae[0];for(let O=1;O<=ae.length;O++){let $=O%ae.length,te=ae[$],me=te.x-be.x,ce=te.y-be.y,R=me*me+ce*ce,T=Math.max(Math.abs(te.x),Math.abs(te.y),Math.abs(be.x),Math.abs(be.y)),X=le*T*T;if(R<=X){ae.splice($,1),O--;continue}be=te}}G(L),C.forEach(G);let Z=C.length,U=L;for(let ae=0;ae<Z;ae++){let he=C[ae];L=L.concat(he)}function Y(ae,he,le){return he||qe("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(he,le)}let V=L.length;function q(ae,he,le){let be,O,$,te=ae.x-he.x,me=ae.y-he.y,ce=le.x-ae.x,R=le.y-ae.y,T=te*te+me*me,X=te*R-me*ce;if(Math.abs(X)>Number.EPSILON){let ne=Math.sqrt(T),ue=Math.sqrt(ce*ce+R*R),K=he.x-me/ne,_e=he.y+te/ne,pe=le.x-R/ue,Ae=le.y+ce/ue,Ue=((pe-K)*R-(Ae-_e)*ce)/(te*R-me*ce);be=K+te*Ue-ae.x,O=_e+me*Ue-ae.y;let ge=be*be+O*O;if(ge<=2)return new ye(be,O);$=Math.sqrt(ge/2)}else{let ne=!1;te>Number.EPSILON?ce>Number.EPSILON&&(ne=!0):te<-Number.EPSILON?ce<-Number.EPSILON&&(ne=!0):Math.sign(me)===Math.sign(R)&&(ne=!0),ne?(be=-me,O=te,$=Math.sqrt(T)):(be=te,O=me,$=Math.sqrt(T/2))}return new ye(be/$,O/$)}let z=[];for(let ae=0,he=U.length,le=he-1,be=ae+1;ae<he;ae++,le++,be++)le===he&&(le=0),be===he&&(be=0),z[ae]=q(U[ae],U[le],U[be]);let F=[],J,W=z.concat();for(let ae=0,he=Z;ae<he;ae++){let le=C[ae];J=[];for(let be=0,O=le.length,$=O-1,te=be+1;be<O;be++,$++,te++)$===O&&($=0),te===O&&(te=0),J[be]=q(le[be],le[$],le[te]);F.push(J),W=W.concat(J)}let H;if(g===0)H=Hr.triangulateShape(U,C);else{let ae=[],he=[];for(let le=0;le<g;le++){let be=le/g,O=d*Math.cos(be*Math.PI/2),$=m*Math.sin(be*Math.PI/2)+v;for(let te=0,me=U.length;te<me;te++){let ce=Y(U[te],z[te],$);se(ce.x,ce.y,-O),be===0&&ae.push(ce)}for(let te=0,me=Z;te<me;te++){let ce=C[te];J=F[te];let R=[];for(let T=0,X=ce.length;T<X;T++){let ne=Y(ce[T],J[T],$);se(ne.x,ne.y,-O),be===0&&R.push(ne)}be===0&&he.push(R)}}H=Hr.triangulateShape(ae,he)}let P=H.length,D=m+v;for(let ae=0;ae<V;ae++){let he=f?Y(L[ae],W[ae],D):L[ae];M?(y.copy(A.normals[0]).multiplyScalar(he.x),S.copy(A.binormals[0]).multiplyScalar(he.y),_.copy(b[0]).add(y).add(S),se(_.x,_.y,_.z)):se(he.x,he.y,0)}for(let ae=1;ae<=h;ae++)for(let he=0;he<V;he++){let le=f?Y(L[he],W[he],D):L[he];M?(y.copy(A.normals[ae]).multiplyScalar(le.x),S.copy(A.binormals[ae]).multiplyScalar(le.y),_.copy(b[ae]).add(y).add(S),se(_.x,_.y,_.z)):se(le.x,le.y,u/h*ae)}for(let ae=g-1;ae>=0;ae--){let he=ae/g,le=d*Math.cos(he*Math.PI/2),be=m*Math.sin(he*Math.PI/2)+v;for(let O=0,$=U.length;O<$;O++){let te=Y(U[O],z[O],be);se(te.x,te.y,u+le)}for(let O=0,$=C.length;O<$;O++){let te=C[O];J=F[O];for(let me=0,ce=te.length;me<ce;me++){let R=Y(te[me],J[me],be);M?se(R.x,R.y+b[h-1].y,b[h-1].x+le):se(R.x,R.y,u+le)}}}I(),N();function I(){let ae=r.length/3;if(f){let he=0,le=V*he;for(let be=0;be<P;be++){let O=H[be];de(O[2]+le,O[1]+le,O[0]+le)}he=h+g*2,le=V*he;for(let be=0;be<P;be++){let O=H[be];de(O[0]+le,O[1]+le,O[2]+le)}}else{for(let he=0;he<P;he++){let le=H[he];de(le[2],le[1],le[0])}for(let he=0;he<P;he++){let le=H[he];de(le[0]+V*h,le[1]+V*h,le[2]+V*h)}}i.addGroup(ae,r.length/3-ae,0)}function N(){let ae=r.length/3,he=0;j(U,he),he+=U.length;for(let le=0,be=C.length;le<be;le++){let O=C[le];j(O,he),he+=O.length}i.addGroup(ae,r.length/3-ae,1)}function j(ae,he){let le=ae.length;for(;--le>=0;){let be=le,O=le-1;O<0&&(O=ae.length-1);for(let $=0,te=h+g*2;$<te;$++){let me=V*$,ce=V*($+1),R=he+be+me,T=he+O+me,X=he+O+ce,ne=he+be+ce;ve(R,T,X,ne)}}}function se(ae,he,le){l.push(ae),l.push(he),l.push(le)}function de(ae,he,le){Pe(ae),Pe(he),Pe(le);let be=r.length/3,O=x.generateTopUV(i,r,be-3,be-2,be-1);Se(O[0]),Se(O[1]),Se(O[2])}function ve(ae,he,le,be){Pe(ae),Pe(he),Pe(be),Pe(he),Pe(le),Pe(be);let O=r.length/3,$=x.generateSideWallUV(i,r,O-6,O-3,O-2,O-1);Se($[0]),Se($[1]),Se($[3]),Se($[1]),Se($[2]),Se($[3])}function Pe(ae){r.push(l[ae*3+0]),r.push(l[ae*3+1]),r.push(l[ae*3+2])}function Se(ae){s.push(ae.x),s.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Hx(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new cc[r.type]().fromJSON(r)),new n(i,e.options)}},Gx={generateTopUV:function(n,e,t,i,r){let s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],h=e[r*3+1];return[new ye(s,o),new ye(a,l),new ye(c,h)]},generateSideWallUV:function(n,e,t,i,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[r*3],d=e[r*3+1],m=e[r*3+2],v=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ye(o,1-l),new ye(c,1-u),new ye(f,1-m),new ye(v,1-p)]:[new ye(a,1-l),new ye(h,1-u),new ye(d,1-m),new ye(g,1-p)]}};function Hx(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ui=class n extends rt{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=it(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/t,u=new k,f=new ye,d=new k,m=new k,v=new k,g=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let x=0;x<=t;x++){let b=i+x*h*r,M=Math.sin(b),A=Math.cos(b);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*M,u.y=e[S].y,u.z=e[S].x*A,o.push(u.x,u.y,u.z),f.x=x/t,f.y=S/(e.length-1),a.push(f.x,f.y);let y=l[3*S+0]*M,_=l[3*S+1],w=l[3*S+0]*A;c.push(y,_,w)}}for(let x=0;x<t;x++)for(let b=0;b<e.length-1;b++){let M=b+x*e.length,A=M,S=M+e.length,y=M+e.length+1,_=M+1;s.push(A,S,_),s.push(y,_,S)}this.setIndex(s),this.setAttribute("position",new Ke(o,3)),this.setAttribute("uv",new Ke(a,2)),this.setAttribute("normal",new Ke(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var zt=class n extends rt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,u=e/a,f=t/l,d=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let x=p*f-o;for(let b=0;b<c;b++){let M=b*u-s;m.push(M,-x,0),v.push(0,0,1),g.push(b/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){let b=x+c*p,M=x+c*(p+1),A=x+1+c*(p+1),S=x+1+c*p;d.push(b,M,S),d.push(M,A,S)}this.setIndex(d),this.setAttribute("position",new Ke(m,3)),this.setAttribute("normal",new Ke(v,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ki=class n extends rt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/r,d=new k,m=new ye;for(let v=0;v<=r;v++){for(let g=0;g<=i;g++){let p=s+g/i*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let v=0;v<r;v++){let g=v*(i+1);for(let p=0;p<i;p++){let x=p+g,b=x,M=x+i+1,A=x+i+2,S=x+1;a.push(b,M,S),a.push(M,A,S)}}this.setIndex(a),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Pt=class n extends rt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new k,f=new k,d=[],m=[],v=[],g=[];for(let p=0;p<=i;p++){let x=[],b=p/i,M=0;p===0&&o===0?M=.5/t:p===i&&l===Math.PI&&(M=-.5/t);for(let A=0;A<=t;A++){let S=A/t;u.x=-e*Math.cos(r+S*s)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(r+S*s)*Math.sin(o+b*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(S+M,1-b),x.push(c++)}h.push(x)}for(let p=0;p<i;p++)for(let x=0;x<t;x++){let b=h[p][x+1],M=h[p][x],A=h[p+1][x],S=h[p+1][x+1];(p!==0||o>0)&&d.push(b,M,S),(p!==i-1||l<Math.PI)&&d.push(M,A,S)}this.setIndex(d),this.setAttribute("position",new Ke(m,3)),this.setAttribute("normal",new Ke(v,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Rt=class n extends rt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],h=[],u=[],f=new k,d=new k,m=new k;for(let v=0;v<=i;v++){let g=o+v/i*a;for(let p=0;p<=r;p++){let x=p/r*s;d.x=(e+t*Math.cos(g))*Math.cos(x),d.y=(e+t*Math.cos(g))*Math.sin(x),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(p/r),u.push(v/i)}}for(let v=1;v<=i;v++)for(let g=1;g<=r;g++){let p=(r+1)*v+g-1,x=(r+1)*(v-1)+g-1,b=(r+1)*(v-1)+g,M=(r+1)*v+g;l.push(p,x,M),l.push(x,b,M)}this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var jn=class n extends rt{constructor(e=new na(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,l=new k,c=new ye,h=new k,u=[],f=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(d,2));function v(){for(let b=0;b<t;b++)g(b);g(s===!1?t:0),x(),p()}function g(b){h=e.getPointAt(b/t,h);let M=o.normals[b],A=o.binormals[b];for(let S=0;S<=r;S++){let y=S/r*Math.PI*2,_=Math.sin(y),w=-Math.cos(y);l.x=w*M.x+_*A.x,l.y=w*M.y+_*A.y,l.z=w*M.z+_*A.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=t;b++)for(let M=1;M<=r;M++){let A=(r+1)*(b-1)+(M-1),S=(r+1)*b+(M-1),y=(r+1)*b+M,_=(r+1)*(b-1)+M;m.push(A,S,_),m.push(S,y,_)}}function x(){for(let b=0;b<=t;b++)for(let M=0;M<=r;M++)c.x=b/t,c.y=M/r,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new cc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Qr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function dn(n){let e={};for(let t=0;t<n.length;t++){let i=Qr(n[t]);for(let r in i)e[r]=i[r]}return e}function Wx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function If(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var n0={clone:Qr,merge:dn},Xx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ft=class extends li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xx,this.fragmentShader=qx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qr(e.uniforms),this.uniformsGroups=Wx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},hc=class extends ft{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},mt=class extends li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_u,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var aa=class extends li{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_u,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Pc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fc=class extends li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dc=class extends li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ol(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}var Mr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pc=class extends Mr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kh,endingEnd:Kh}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qh:s=e,a=2*t-i;break;case ef:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Qh:o=e,l=2*i-t;break;case ef:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-t)/(r-t),v=m*m,g=v*m,p=-f*g+2*f*v-f*m,x=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,b=(-1-d)*g+(1.5+d)*v+.5*m,M=d*g-d*v;for(let A=0;A!==a;++A)s[A]=p*o[h+A]+x*o[c+A]+b*o[l+A]+M*o[u+A];return s}},mc=class extends Mr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(r-t),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}},gc=class extends Mr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},vc=class extends Mr{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.settings||this.DefaultSettings_,u=h.inTangents,f=h.outTangents;if(!u||!f){let v=(i-t)/(r-t),g=1-v;for(let p=0;p!==a;++p)s[p]=o[c+p]*g+o[l+p]*v;return s}let d=a*2,m=e-1;for(let v=0;v!==a;++v){let g=o[c+v],p=o[l+v],x=m*d+v*2,b=f[x],M=f[x+1],A=e*d+v*2,S=u[A],y=u[A+1],_=(i-t)/(r-t),w,L,C,B,G;for(let Z=0;Z<8;Z++){w=_*_,L=w*_,C=1-_,B=C*C,G=B*C;let Y=G*t+3*B*_*b+3*C*w*S+L*r-i;if(Math.abs(Y)<1e-10)break;let V=3*B*(b-t)+6*C*_*(S-b)+3*w*(r-S);if(Math.abs(V)<1e-10)break;_=_-Y/V,_=Math.max(0,Math.min(1,_))}s[v]=G*g+3*B*_*M+3*C*w*y+L*p}return s}},Nn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ol(t,this.TimeBufferType),this.values=Ol(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ol(e.times,Array),values:Ol(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new vc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case Vo:t=this.InterpolantFactoryMethodDiscrete;break;case Jl:t=this.InterpolantFactoryMethodLinear;break;case Bl:t=this.InterpolantFactoryMethodSmooth;break;case $h:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vo;case this.InterpolantFactoryMethodLinear:return Jl;case this.InterpolantFactoryMethodSmooth:return Bl;case this.InterpolantFactoryMethodBezier:return $h}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){qe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){qe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&$1(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){qe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Bl,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let v=t[u+m];if(v!==t[f+m]||v!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Jl;var wr=class extends Nn{constructor(e,t,i){super(e,t,i)}};wr.prototype.ValueTypeName="bool";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=Vo;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;var _c=class extends Nn{constructor(e,t,i,r){super(e,t,i,r)}};_c.prototype.ValueTypeName="color";var xc=class extends Nn{constructor(e,t,i,r){super(e,t,i,r)}};xc.prototype.ValueTypeName="number";var yc=class extends Mr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ai.slerpFlat(s,0,o,c-a,o,c,l);return s}},la=class extends Nn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new yc(this.times,this.values,this.getValueSize(),e)}};la.prototype.ValueTypeName="quaternion";la.prototype.InterpolantFactoryMethodSmooth=void 0;var Tr=class extends Nn{constructor(e,t,i){super(e,t,i)}};Tr.prototype.ValueTypeName="string";Tr.prototype.ValueBufferType=Array;Tr.prototype.DefaultInterpolation=Vo;Tr.prototype.InterpolantFactoryMethodLinear=void 0;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends Nn{constructor(e,t,i,r){super(e,t,i,r)}};bc.prototype.ValueTypeName="vector";var zl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(um(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!um(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function um(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Sc=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},i0=new Sc,Js=class{constructor(e){this.manager=e!==void 0?e:i0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Js.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ns=new WeakMap,Mc=class extends Js{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=zl.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let u=Ns.get(o);u===void 0&&(u=[],Ns.set(o,u)),u.push({onLoad:t,onError:r})}return o}let a=ks("img");function l(){h(),t&&t(this);let u=Ns.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Ns.delete(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),zl.remove(`image:${e}`);let f=Ns.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}Ns.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),zl.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var vn=class extends Js{constructor(e){super(e)}load(e,t,i,r){let s=new hn,o=new Mc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},Zr=class extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Qi=class extends Zr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Jh=new ot,hm=new k,fm=new k,wc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xs,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;hm.setFromMatrixPosition(e.matrixWorld),t.position.copy(hm),fm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fm),t.updateMatrixWorld(),Jh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jh,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===zs||t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Jh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ul=new k,Fl=new Ai,Mi=new k,ca=class extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ul,Fl,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ul,Fl,Mi.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Ul,Fl,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ul,Fl,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},xr=new k,dm=new ye,pm=new ye,Nt=class extends ca{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$l*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $l*2*Math.atan(Math.tan(Mh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xr.x,xr.y).multiplyScalar(-e/xr.z),xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xr.x,xr.y).multiplyScalar(-e/xr.z)}getViewSize(e,t){return this.getViewBounds(e,dm,pm),t.subVectors(pm,dm)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mh*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var lf=class extends wc{constructor(){super(new Nt(90,1,.5,500)),this.isPointLightShadow=!0}},er=class extends Zr{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new lf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Pi=class extends ca{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cf=class extends wc{constructor(){super(new Pi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},On=class extends Zr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new cf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ua=class extends Zr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var ha=class extends rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Os=-90,Us=1,Tc=class extends _t{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Nt(Os,Us,e,t);r.layers=this.layers,this.add(r);let s=new Nt(Os,Us,e,t);s.layers=this.layers,this.add(s);let o=new Nt(Os,Us,e,t);o.layers=this.layers,this.add(o);let a=new Nt(Os,Us,e,t);a.layers=this.layers,this.add(a);let l=new Nt(Os,Us,e,t);l.layers=this.layers,this.add(l);let c=new Nt(Os,Us,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===ai)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===zs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Ac=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Df="\\[\\]\\.:\\/",jx=new RegExp("["+Df+"]","g"),Lf="[^"+Df+"]",Yx="[^"+Df.replace("\\.","")+"]",Zx=/((?:WC+[\/:])*)/.source.replace("WC",Lf),Jx=/(WCOD+)?/.source.replace("WCOD",Yx),$x=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lf),Kx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lf),Qx=new RegExp("^"+Zx+Jx+$x+Kx+"$"),ey=["material","materials","bones","map"],uf=class{constructor(e,t,i){let r=i||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},St=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jx,"")}static parseTrackName(e){let t=Qx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);ey.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=uf;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BO=new Float32Array(1);var mm=new ot,Jr=class{constructor(e,t,i=0,r=1/0){this.ray=new jr(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Hs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return mm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mm),this}intersectObject(e,t=!0,i=[]){return hf(e,this,i,t),i.sort(gm),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)hf(e[r],this,i,t);return i.sort(gm),i}};function gm(n,e){return n.distance-e.distance}function hf(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)hf(s[o],e,t,!0)}}function Nf(n,e,t,i){let r=ty(i);switch(t){case Af:return n*e;case Uc:return n*e/r.components*r.byteLength;case Fc:return n*e/r.components*r.byteLength;case Kr:return n*e*2/r.components*r.byteLength;case Bc:return n*e*2/r.components*r.byteLength;case Ef:return n*e*3/r.components*r.byteLength;case Zn:return n*e*4/r.components*r.byteLength;case zc:return n*e*4/r.components*r.byteLength;case ga:case va:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _a:case xa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vc:case Hc:return Math.max(n,16)*Math.max(e,8)/4;case kc:case Gc:return Math.max(n,8)*Math.max(e,8)/2;case Wc:case Xc:case jc:case Yc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case qc:case Zc:case Jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $c:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Qc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case eu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case tu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case nu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case iu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ru:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case su:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ou:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case au:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case lu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case cu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case uu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case hu:case fu:case du:return Math.ceil(n/4)*Math.ceil(e/4)*16;case pu:case mu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case gu:case vu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ty(n){switch(n){case _n:case Sf:return{byteLength:1,components:1};case Ks:case Mf:case Ii:return{byteLength:2,components:1};case Nc:case Oc:return{byteLength:2,components:4};case fi:case Lc:case Yn:return{byteLength:4,components:1};case wf:case Tf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function A0(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function ly(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],v=u[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let v=u[d];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var cy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uy=`#ifdef USE_ALPHAHASH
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
#endif`,hy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,py=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,my=`#ifdef USE_AOMAP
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
#endif`,gy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vy=`#ifdef USE_BATCHING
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
#endif`,_y=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,by=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sy=`#ifdef USE_IRIDESCENCE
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
#endif`,My=`#ifdef USE_BUMPMAP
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
#endif`,wy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ty=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ay=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ey=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Py=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ry=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Iy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dy=`#define PI 3.141592653589793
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
} // validated`,Ly=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ny=`vec3 transformedNormal = objectNormal;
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
#endif`,Oy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,By=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zy="gl_FragColor = linearToOutputTexel( gl_FragColor );",ky=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vy=`#ifdef USE_ENVMAP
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
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Gy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Hy=`#ifdef USE_ENVMAP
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
#endif`,Wy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xy=`#ifdef USE_ENVMAP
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
#endif`,qy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jy=`#ifdef USE_GRADIENTMAP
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
}`,$y=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ky=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eb=`uniform bool receiveShadow;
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
#endif`,tb=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,nb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ib=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ob=`PhysicalMaterial material;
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
#endif`,ab=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return v;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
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
}`,lb=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
#endif`,cb=`#if defined( RE_IndirectDiffuse )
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
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ub=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,db=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_b=`#if defined( USE_POINTS_UV )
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
#endif`,xb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wb=`#ifdef USE_MORPHTARGETS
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
#endif`,Tb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ab=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Eb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ib=`#ifdef USE_NORMALMAP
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
#endif`,Db=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ob=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ub=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Xb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jb=`float getShadowMask() {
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
}`,Yb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zb=`#ifdef USE_SKINNING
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
#endif`,Jb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$b=`#ifdef USE_SKINNING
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
#endif`,Kb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nS=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,iS=`#ifdef USE_TRANSMISSION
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
#endif`,rS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cS=`uniform sampler2D t2D;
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
}`,uS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pS=`#include <common>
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
}`,mS=`#if DEPTH_PACKING == 3200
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
}`,gS=`#define DISTANCE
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
}`,vS=`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,_S=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yS=`uniform float scale;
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
}`,bS=`uniform vec3 diffuse;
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
}`,SS=`#include <common>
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
}`,MS=`uniform vec3 diffuse;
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
}`,wS=`#define LAMBERT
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
}`,TS=`#define LAMBERT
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
}`,AS=`#define MATCAP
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
}`,ES=`#define MATCAP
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
}`,CS=`#define NORMAL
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
}`,PS=`#define NORMAL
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
}`,RS=`#define PHONG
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
}`,IS=`#define PHONG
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
}`,DS=`#define STANDARD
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
}`,LS=`#define STANDARD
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
}`,NS=`#define TOON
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
}`,OS=`#define TOON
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
}`,US=`uniform float size;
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
}`,FS=`uniform vec3 diffuse;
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
}`,BS=`#include <common>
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
}`,zS=`uniform vec3 color;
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
}`,kS=`uniform float rotation;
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
}`,VS=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:cy,alphahash_pars_fragment:uy,alphamap_fragment:hy,alphamap_pars_fragment:fy,alphatest_fragment:dy,alphatest_pars_fragment:py,aomap_fragment:my,aomap_pars_fragment:gy,batching_pars_vertex:vy,batching_vertex:_y,begin_vertex:xy,beginnormal_vertex:yy,bsdfs:by,iridescence_fragment:Sy,bumpmap_pars_fragment:My,clipping_planes_fragment:wy,clipping_planes_pars_fragment:Ty,clipping_planes_pars_vertex:Ay,clipping_planes_vertex:Ey,color_fragment:Cy,color_pars_fragment:Py,color_pars_vertex:Ry,color_vertex:Iy,common:Dy,cube_uv_reflection_fragment:Ly,defaultnormal_vertex:Ny,displacementmap_pars_vertex:Oy,displacementmap_vertex:Uy,emissivemap_fragment:Fy,emissivemap_pars_fragment:By,colorspace_fragment:zy,colorspace_pars_fragment:ky,envmap_fragment:Vy,envmap_common_pars_fragment:Gy,envmap_pars_fragment:Hy,envmap_pars_vertex:Wy,envmap_physical_pars_fragment:tb,envmap_vertex:Xy,fog_vertex:qy,fog_pars_vertex:jy,fog_fragment:Yy,fog_pars_fragment:Zy,gradientmap_pars_fragment:Jy,lightmap_pars_fragment:$y,lights_lambert_fragment:Ky,lights_lambert_pars_fragment:Qy,lights_pars_begin:eb,lights_toon_fragment:nb,lights_toon_pars_fragment:ib,lights_phong_fragment:rb,lights_phong_pars_fragment:sb,lights_physical_fragment:ob,lights_physical_pars_fragment:ab,lights_fragment_begin:lb,lights_fragment_maps:cb,lights_fragment_end:ub,logdepthbuf_fragment:hb,logdepthbuf_pars_fragment:fb,logdepthbuf_pars_vertex:db,logdepthbuf_vertex:pb,map_fragment:mb,map_pars_fragment:gb,map_particle_fragment:vb,map_particle_pars_fragment:_b,metalnessmap_fragment:xb,metalnessmap_pars_fragment:yb,morphinstance_vertex:bb,morphcolor_vertex:Sb,morphnormal_vertex:Mb,morphtarget_pars_vertex:wb,morphtarget_vertex:Tb,normal_fragment_begin:Ab,normal_fragment_maps:Eb,normal_pars_fragment:Cb,normal_pars_vertex:Pb,normal_vertex:Rb,normalmap_pars_fragment:Ib,clearcoat_normal_fragment_begin:Db,clearcoat_normal_fragment_maps:Lb,clearcoat_pars_fragment:Nb,iridescence_pars_fragment:Ob,opaque_fragment:Ub,packing:Fb,premultiplied_alpha_fragment:Bb,project_vertex:zb,dithering_fragment:kb,dithering_pars_fragment:Vb,roughnessmap_fragment:Gb,roughnessmap_pars_fragment:Hb,shadowmap_pars_fragment:Wb,shadowmap_pars_vertex:Xb,shadowmap_vertex:qb,shadowmask_pars_fragment:jb,skinbase_vertex:Yb,skinning_pars_vertex:Zb,skinning_vertex:Jb,skinnormal_vertex:$b,specularmap_fragment:Kb,specularmap_pars_fragment:Qb,tonemapping_fragment:eS,tonemapping_pars_fragment:tS,transmission_fragment:nS,transmission_pars_fragment:iS,uv_pars_fragment:rS,uv_pars_vertex:sS,uv_vertex:oS,worldpos_vertex:aS,background_vert:lS,background_frag:cS,backgroundCube_vert:uS,backgroundCube_frag:hS,cube_vert:fS,cube_frag:dS,depth_vert:pS,depth_frag:mS,distance_vert:gS,distance_frag:vS,equirect_vert:_S,equirect_frag:xS,linedashed_vert:yS,linedashed_frag:bS,meshbasic_vert:SS,meshbasic_frag:MS,meshlambert_vert:wS,meshlambert_frag:TS,meshmatcap_vert:AS,meshmatcap_frag:ES,meshnormal_vert:CS,meshnormal_frag:PS,meshphong_vert:RS,meshphong_frag:IS,meshphysical_vert:DS,meshphysical_frag:LS,meshtoon_vert:NS,meshtoon_frag:OS,points_vert:US,points_frag:FS,shadow_vert:BS,shadow_frag:zS,sprite_vert:kS,sprite_frag:VS},Ce={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Li={basic:{uniforms:dn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:dn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:dn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:dn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:dn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Xe(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:dn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:dn([Ce.points,Ce.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:dn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:dn([Ce.common,Ce.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:dn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:dn([Ce.sprite,Ce.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:dn([Ce.common,Ce.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:dn([Ce.lights,Ce.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Li.physical={uniforms:dn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var bu={r:0,b:0,g:0},es=new Xn,GS=new ot;function HS(n,e,t,i,r,s){let o=new Xe(0),a=r===!0?0:1,l,c,h=null,u=0,f=null;function d(x){let b=x.isScene===!0?x.background:null;if(b&&b.isTexture){let M=x.backgroundBlurriness>0;b=e.get(b,M)}return b}function m(x){let b=!1,M=d(x);M===null?g(o,a):M&&M.isColor&&(g(M,1),b=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(x,b){let M=d(b);M&&(M.isCubeTexture||M.mapping===pa)?(c===void 0&&(c=new Ge(new Ut(1,1,1),new ft({name:"BackgroundCubeMaterial",uniforms:Qr(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,S,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),es.copy(b.backgroundRotation),es.x*=-1,es.y*=-1,es.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),c.material.uniforms.envMap.value=M,c.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(GS.makeRotationFromEuler(es)),c.material.toneMapped=st.getTransfer(M.colorSpace)!==lt,(h!==M||u!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ge(new zt(2,2),new ft({name:"BackgroundMaterial",uniforms:Qr(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=st.getTransfer(M.colorSpace)!==lt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,b){x.getRGB(bu,If(n)),t.buffers.color.setClear(bu.r,bu.g,bu.b,b,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,b=1){o.set(x),a=b,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,g(o,a)},render:m,addToRenderList:v,dispose:p}}function WS(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(C,B,G,Z,U){let Y=!1,V=u(C,Z,G,B);s!==V&&(s=V,c(s.object)),Y=d(C,Z,G,U),Y&&m(C,Z,G,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,M(C,B,G,Z),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function h(C){return n.deleteVertexArray(C)}function u(C,B,G,Z){let U=Z.wireframe===!0,Y=i[B.id];Y===void 0&&(Y={},i[B.id]=Y);let V=C.isInstancedMesh===!0?C.id:0,q=Y[V];q===void 0&&(q={},Y[V]=q);let z=q[G.id];z===void 0&&(z={},q[G.id]=z);let F=z[U];return F===void 0&&(F=f(l()),z[U]=F),F}function f(C){let B=[],G=[],Z=[];for(let U=0;U<t;U++)B[U]=0,G[U]=0,Z[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:G,attributeDivisors:Z,object:C,attributes:{},index:null}}function d(C,B,G,Z){let U=s.attributes,Y=B.attributes,V=0,q=G.getAttributes();for(let z in q)if(q[z].location>=0){let J=U[z],W=Y[z];if(W===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(W=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(W=C.instanceColor)),J===void 0||J.attribute!==W||W&&J.data!==W.data)return!0;V++}return s.attributesNum!==V||s.index!==Z}function m(C,B,G,Z){let U={},Y=B.attributes,V=0,q=G.getAttributes();for(let z in q)if(q[z].location>=0){let J=Y[z];J===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(J=C.instanceColor));let W={};W.attribute=J,J&&J.data&&(W.data=J.data),U[z]=W,V++}s.attributes=U,s.attributesNum=V,s.index=Z}function v(){let C=s.newAttributes;for(let B=0,G=C.length;B<G;B++)C[B]=0}function g(C){p(C,0)}function p(C,B){let G=s.newAttributes,Z=s.enabledAttributes,U=s.attributeDivisors;G[C]=1,Z[C]===0&&(n.enableVertexAttribArray(C),Z[C]=1),U[C]!==B&&(n.vertexAttribDivisor(C,B),U[C]=B)}function x(){let C=s.newAttributes,B=s.enabledAttributes;for(let G=0,Z=B.length;G<Z;G++)B[G]!==C[G]&&(n.disableVertexAttribArray(G),B[G]=0)}function b(C,B,G,Z,U,Y,V){V===!0?n.vertexAttribIPointer(C,B,G,U,Y):n.vertexAttribPointer(C,B,G,Z,U,Y)}function M(C,B,G,Z){v();let U=Z.attributes,Y=G.getAttributes(),V=B.defaultAttributeValues;for(let q in Y){let z=Y[q];if(z.location>=0){let F=U[q];if(F===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(F=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(F=C.instanceColor)),F!==void 0){let J=F.normalized,W=F.itemSize,H=e.get(F);if(H===void 0)continue;let P=H.buffer,D=H.type,I=H.bytesPerElement,N=D===n.INT||D===n.UNSIGNED_INT||F.gpuType===Lc;if(F.isInterleavedBufferAttribute){let j=F.data,se=j.stride,de=F.offset;if(j.isInstancedInterleavedBuffer){for(let ve=0;ve<z.locationSize;ve++)p(z.location+ve,j.meshPerAttribute);C.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ve=0;ve<z.locationSize;ve++)g(z.location+ve);n.bindBuffer(n.ARRAY_BUFFER,P);for(let ve=0;ve<z.locationSize;ve++)b(z.location+ve,W/z.locationSize,D,J,se*I,(de+W/z.locationSize*ve)*I,N)}else{if(F.isInstancedBufferAttribute){for(let j=0;j<z.locationSize;j++)p(z.location+j,F.meshPerAttribute);C.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let j=0;j<z.locationSize;j++)g(z.location+j);n.bindBuffer(n.ARRAY_BUFFER,P);for(let j=0;j<z.locationSize;j++)b(z.location+j,W/z.locationSize,D,J,W*I,W/z.locationSize*j*I,N)}}else if(V!==void 0){let J=V[q];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(z.location,J);break;case 3:n.vertexAttrib3fv(z.location,J);break;case 4:n.vertexAttrib4fv(z.location,J);break;default:n.vertexAttrib1fv(z.location,J)}}}}x()}function A(){w();for(let C in i){let B=i[C];for(let G in B){let Z=B[G];for(let U in Z){let Y=Z[U];for(let V in Y)h(Y[V].object),delete Y[V];delete Z[U]}}delete i[C]}}function S(C){if(i[C.id]===void 0)return;let B=i[C.id];for(let G in B){let Z=B[G];for(let U in Z){let Y=Z[U];for(let V in Y)h(Y[V].object),delete Y[V];delete Z[U]}}delete i[C.id]}function y(C){for(let B in i){let G=i[B];for(let Z in G){let U=G[Z];if(U[C.id]===void 0)continue;let Y=U[C.id];for(let V in Y)h(Y[V].object),delete Y[V];delete U[C.id]}}}function _(C){for(let B in i){let G=i[B],Z=C.isInstancedMesh===!0?C.id:0,U=G[Z];if(U!==void 0){for(let Y in U){let V=U[Y];for(let q in V)h(V[q].object),delete V[q];delete U[Y]}delete G[Z],Object.keys(G).length===0&&delete i[B]}}}function w(){L(),o=!0,s!==r&&(s=r,c(s.object))}function L(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:w,resetDefaultState:L,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:_,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function XS(n,e,t){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*f[v];t.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function qS(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(y){return!(y!==Zn&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let _=y===Ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==_n&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==Yn&&!_)}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(je("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:M,maxSamples:A,samples:S}}function jS(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Rn,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||r;return r=f,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!r||m===null||m.length===0||s&&!g)s?h(null):c();else{let x=s?0:i,b=x*4,M=p.clippingState||null;l.value=M,M=h(m,f,b,d);for(let A=0;A!==b;++A)M[A]=t[A];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let p=d+v*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,M=d;b!==v;++b,M+=4)o.copy(u[b]).applyMatrix4(x,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var Pr=4,r0=[.125,.215,.35,.446,.526,.582],ns=20,YS=256,ya=new Pi,s0=new Xe,Of=null,Uf=0,Ff=0,Bf=!1,ZS=new k,io=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=ZS}=s;Of=this._renderer.getRenderTarget(),Uf=this._renderer.getActiveCubeFace(),Ff=this._renderer.getActiveMipmapLevel(),Bf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=l0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=a0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Of,Uf,Ff),this._renderer.xr.enabled=Bf,e.scissorTest=!1,to(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ar||e.mapping===$r?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Of=this._renderer.getRenderTarget(),Uf=this._renderer.getActiveCubeFace(),Ff=this._renderer.getActiveMipmapLevel(),Bf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:Ii,format:Zn,colorSpace:qr,depthBuffer:!1},r=o0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=o0(e,t,i);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=JS(s)),this._blurMaterial=KS(s,e,t),this._ggxMaterial=$S(s,e,t)}return r}_compileMaterial(e){let t=new Ge(new rt,e);this._renderer.compile(t,ya)}_sceneToCubeUV(e,t,i,r,s){let l=new Nt(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(s0),u.toneMapping=hi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ge(new Ut,new Qt({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,g=v.material,p=!1,x=e.background;x?x.isColor&&(g.color.copy(x),e.background=null,p=!0):(g.color.copy(s0),p=!0);for(let b=0;b<6;b++){let M=b%3;M===0?(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[b],s.y,s.z)):M===1?(l.up.set(0,0,c[b]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[b],s.z)):(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[b]));let A=this._cubeSize;to(r,M*A,b>2?A:0,A,A),u.setRenderTarget(r),p&&u.render(v,l),u.render(e,l)}u.toneMapping=d,u.autoClear=f,e.background=x}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Ar||e.mapping===$r;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=l0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=a0());let s=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;let a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;to(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,ya)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){let r=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,c=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),f=0+c*1.25,d=u*f,{_lodMax:m}=this,v=this._sizeLods[i],g=3*v*(i>m-Pr?i-m+Pr:0),p=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=m-t,to(s,g,p,3*v,2*v),r.setRenderTarget(s),r.render(a,ya),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=m-i,to(e,g,p,3*v,2*v),r.setRenderTarget(e),r.render(a,ya)}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&qe("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[r];u.material=c;let f=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*ns-1),v=s/m,g=isFinite(s)?1+Math.floor(h*v):ns;g>ns&&je(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ns}`);let p=[],x=0;for(let y=0;y<ns;++y){let _=y/v,w=Math.exp(-_*_/2);p.push(w),y===0?x+=w:y<g&&(x+=2*w)}for(let y=0;y<p.length;y++)p[y]=p[y]/x;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=m,f.mipInt.value=b-i;let M=this._sizeLods[r],A=3*M*(r>b-Pr?r-b+Pr:0),S=4*(this._cubeSize-M);to(t,A,S,3*M,2*M),l.setRenderTarget(t),l.render(u,ya)}};function JS(n){let e=[],t=[],i=[],r=n,s=n-Pr+1+r0.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let l=1/a;o>n-Pr?l=r0[o-n+Pr-1]:o===0&&(l=0),t.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,v=3,g=2,p=1,x=new Float32Array(v*m*d),b=new Float32Array(g*m*d),M=new Float32Array(p*m*d);for(let S=0;S<d;S++){let y=S%3*2/3-1,_=S>2?0:-1,w=[y,_,0,y+2/3,_,0,y+2/3,_+1,0,y,_,0,y+2/3,_+1,0,y,_+1,0];x.set(w,v*m*S),b.set(f,g*m*S);let L=[S,S,S,S,S,S];M.set(L,p*m*S)}let A=new rt;A.setAttribute("position",new Et(x,v)),A.setAttribute("uv",new Et(b,g)),A.setAttribute("faceIndex",new Et(M,p)),i.push(new Ge(A,null)),r>Pr&&r--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function o0(n,e,t){let i=new In(n,e,t);return i.texture.mapping=pa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function to(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function $S(n,e,t){return new ft({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:YS,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Tu(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function KS(n,e,t){let i=new Float32Array(ns),r=new k(0,1,0);return new ft({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Tu(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function a0(){return new ft({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tu(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function l0(){return new ft({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Tu(){return`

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
	`}var Mu=class extends In{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Zo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ut(5,5,5),s=new ft({name:"CubemapFromEquirect",uniforms:Qr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wt,blending:Ri});s.uniforms.tEquirect.value=t;let o=new Ge(r,s),a=t.minFilter;return t.minFilter===Er&&(t.minFilter=rn),new Tc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}};function QS(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,d=!1){return f==null?null:d?o(f):s(f)}function s(f){if(f&&f.isTexture){let d=f.mapping;if(d===Rc||d===Ic)if(e.has(f)){let m=e.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let v=new Mu(m.height);return v.fromEquirectangularTexture(n,f),e.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture){let d=f.mapping,m=d===Rc||d===Ic,v=d===Ar||d===$r;if(m||v){let g=t.get(f),p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new io(n)),g=m?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let x=f.image;return m&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new io(n)),g=m?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function a(f,d){return d===Rc?f.mapping=Ar:d===Ic&&(f.mapping=$r),f}function l(f){let d=0,m=6;for(let v=0;v<m;v++)f[v]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:u}}function eM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Ho("WebGLRenderer: "+i+" extension not supported."),r}}}function tM(n,e,t,i){let r={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,m=u.attributes.position,v=0;if(m===void 0)return;if(d!==null){let x=d.array;v=d.version;for(let b=0,M=x.length;b<M;b+=3){let A=x[b+0],S=x[b+1],y=x[b+2];f.push(A,S,S,y,y,A)}}else{let x=m.array;v=m.version;for(let b=0,M=x.length/3-1;b<M;b+=3){let A=b+0,S=b+1,y=b+2;f.push(A,S,S,y,y,A)}}let g=new(m.count>=65535?qo:Xo)(f,1);g.version=v;let p=s.get(u);p&&e.remove(p),s.set(u,g)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function nM(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,s,f*o),t.update(d,i,1)}function c(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,s,f*o,m),t.update(d,i,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,i,1)}function u(f,d,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,v,0,m);let p=0;for(let x=0;x<m;x++)p+=d[x]*v[x];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function iM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:qe("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function rM(n,e,t){let i=new WeakMap,r=new vt;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let w=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),v===!0&&(b=3);let M=a.attributes.position.count*b,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*A*4*u),y=new Wo(S,M,A,u);y.type=Yn,y.needsUpdate=!0;let _=b*4;for(let L=0;L<u;L++){let C=g[L],B=p[L],G=x[L],Z=M*A*4*L;for(let U=0;U<C.count;U++){let Y=U*_;d===!0&&(r.fromBufferAttribute(C,U),S[Z+Y+0]=r.x,S[Z+Y+1]=r.y,S[Z+Y+2]=r.z,S[Z+Y+3]=0),m===!0&&(r.fromBufferAttribute(B,U),S[Z+Y+4]=r.x,S[Z+Y+5]=r.y,S[Z+Y+6]=r.z,S[Z+Y+7]=0),v===!0&&(r.fromBufferAttribute(G,U),S[Z+Y+8]=r.x,S[Z+Y+9]=r.y,S[Z+Y+10]=r.z,S[Z+Y+11]=G.itemSize===4?r.w:1)}}f={count:u,texture:y,size:new ye(M,A)},i.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function sM(n,e,t,i,r){let s=new WeakMap;function o(c){let h=r.render.frame,u=c.geometry,f=e.get(c,u);if(s.get(f)!==h&&(e.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return f}function a(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var oM={[mf]:"LINEAR_TONE_MAPPING",[gf]:"REINHARD_TONE_MAPPING",[vf]:"CINEON_TONE_MAPPING",[da]:"ACES_FILMIC_TONE_MAPPING",[xf]:"AGX_TONE_MAPPING",[yf]:"NEUTRAL_TONE_MAPPING",[_f]:"CUSTOM_TONE_MAPPING"};function aM(n,e,t,i,r){let s=new In(e,t,{type:n,depthBuffer:i,stencilBuffer:r}),o=new In(e,t,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),a=new rt;a.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let l=new hc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Ge(a,l),h=new Pi(-1,1,1,-1,0,1),u=null,f=null,d=!1,m,v=null,g=[],p=!1;this.setSize=function(x,b){s.setSize(x,b),o.setSize(x,b);for(let M=0;M<g.length;M++){let A=g[M];A.setSize&&A.setSize(x,b)}},this.setEffects=function(x){g=x,p=g.length>0&&g[0].isRenderPass===!0;let b=s.width,M=s.height;for(let A=0;A<g.length;A++){let S=g[A];S.setSize&&S.setSize(b,M)}},this.begin=function(x,b){if(d||x.toneMapping===hi&&g.length===0)return!1;if(v=b,b!==null){let M=b.width,A=b.height;(s.width!==M||s.height!==A)&&this.setSize(M,A)}return p===!1&&x.setRenderTarget(s),m=x.toneMapping,x.toneMapping=hi,!0},this.hasRenderPass=function(){return p},this.end=function(x,b){x.toneMapping=m,d=!0;let M=s,A=o;for(let S=0;S<g.length;S++){let y=g[S];if(y.enabled!==!1&&(y.render(x,A,M,b),y.needsSwap!==!1)){let _=M;M=A,A=_}}if(u!==x.outputColorSpace||f!==x.toneMapping){u=x.outputColorSpace,f=x.toneMapping,l.defines={},st.getTransfer(u)===lt&&(l.defines.SRGB_TRANSFER="");let S=oM[f];S&&(l.defines[S]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=M.texture,x.setRenderTarget(v),x.render(c,h),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){s.dispose(),o.dispose(),a.dispose(),l.dispose()}}var E0=new hn,Vf=new Sr(1,1),C0=new Wo,P0=new ec,R0=new Zo,c0=[],u0=[],h0=new Float32Array(16),f0=new Float32Array(9),d0=new Float32Array(4);function ro(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=c0[r];if(s===void 0&&(s=new Float32Array(r),c0[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Xt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Au(n,e){let t=u0[e];t===void 0&&(t=new Int32Array(e),u0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function lM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function cM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2fv(this.addr,e),qt(t,e)}}function uM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;n.uniform3fv(this.addr,e),qt(t,e)}}function hM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4fv(this.addr,e),qt(t,e)}}function fM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,i))return;d0.set(i),n.uniformMatrix2fv(this.addr,!1,d0),qt(t,i)}}function dM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,i))return;f0.set(i),n.uniformMatrix3fv(this.addr,!1,f0),qt(t,i)}}function pM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,i))return;h0.set(i),n.uniformMatrix4fv(this.addr,!1,h0),qt(t,i)}}function mM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function gM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2iv(this.addr,e),qt(t,e)}}function vM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3iv(this.addr,e),qt(t,e)}}function _M(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4iv(this.addr,e),qt(t,e)}}function xM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function yM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2uiv(this.addr,e),qt(t,e)}}function bM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3uiv(this.addr,e),qt(t,e)}}function SM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4uiv(this.addr,e),qt(t,e)}}function MM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Vf.compareFunction=t.isReversedDepthBuffer()?yu:xu,s=Vf):s=E0,t.setTexture2D(e||s,r)}function wM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||P0,r)}function TM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||R0,r)}function AM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||C0,r)}function EM(n){switch(n){case 5126:return lM;case 35664:return cM;case 35665:return uM;case 35666:return hM;case 35674:return fM;case 35675:return dM;case 35676:return pM;case 5124:case 35670:return mM;case 35667:case 35671:return gM;case 35668:case 35672:return vM;case 35669:case 35673:return _M;case 5125:return xM;case 36294:return yM;case 36295:return bM;case 36296:return SM;case 35678:case 36198:case 36298:case 36306:case 35682:return MM;case 35679:case 36299:case 36307:return wM;case 35680:case 36300:case 36308:case 36293:return TM;case 36289:case 36303:case 36311:case 36292:return AM}}function CM(n,e){n.uniform1fv(this.addr,e)}function PM(n,e){let t=ro(e,this.size,2);n.uniform2fv(this.addr,t)}function RM(n,e){let t=ro(e,this.size,3);n.uniform3fv(this.addr,t)}function IM(n,e){let t=ro(e,this.size,4);n.uniform4fv(this.addr,t)}function DM(n,e){let t=ro(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function LM(n,e){let t=ro(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function NM(n,e){let t=ro(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function OM(n,e){n.uniform1iv(this.addr,e)}function UM(n,e){n.uniform2iv(this.addr,e)}function FM(n,e){n.uniform3iv(this.addr,e)}function BM(n,e){n.uniform4iv(this.addr,e)}function zM(n,e){n.uniform1uiv(this.addr,e)}function kM(n,e){n.uniform2uiv(this.addr,e)}function VM(n,e){n.uniform3uiv(this.addr,e)}function GM(n,e){n.uniform4uiv(this.addr,e)}function HM(n,e,t){let i=this.cache,r=e.length,s=Au(t,r);Xt(i,s)||(n.uniform1iv(this.addr,s),qt(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Vf:o=E0;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function WM(n,e,t){let i=this.cache,r=e.length,s=Au(t,r);Xt(i,s)||(n.uniform1iv(this.addr,s),qt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||P0,s[o])}function XM(n,e,t){let i=this.cache,r=e.length,s=Au(t,r);Xt(i,s)||(n.uniform1iv(this.addr,s),qt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||R0,s[o])}function qM(n,e,t){let i=this.cache,r=e.length,s=Au(t,r);Xt(i,s)||(n.uniform1iv(this.addr,s),qt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||C0,s[o])}function jM(n){switch(n){case 5126:return CM;case 35664:return PM;case 35665:return RM;case 35666:return IM;case 35674:return DM;case 35675:return LM;case 35676:return NM;case 5124:case 35670:return OM;case 35667:case 35671:return UM;case 35668:case 35672:return FM;case 35669:case 35673:return BM;case 5125:return zM;case 36294:return kM;case 36295:return VM;case 36296:return GM;case 35678:case 36198:case 36298:case 36306:case 35682:return HM;case 35679:case 36299:case 36307:return WM;case 35680:case 36300:case 36308:case 36293:return XM;case 36289:case 36303:case 36311:case 36292:return qM}}var Gf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=EM(t.type)}},Hf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jM(t.type)}},Wf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},zf=/(\w+)(\])?(\[|\.)?/g;function p0(n,e){n.seq.push(e),n.map[e.id]=e}function YM(n,e,t){let i=n.name,r=i.length;for(zf.lastIndex=0;;){let s=zf.exec(i),o=zf.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){p0(t,c===void 0?new Gf(a,n,e):new Hf(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Wf(a),p0(t,u)),t=u}}}var no=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);YM(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function m0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ZM=37297,JM=0;function $M(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var g0=new Qe;function KM(n){st._getMatrix(g0,st.workingColorSpace,n);let e=`mat3( ${g0.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case Go:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function v0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+$M(n.getShaderSource(e),a)}else return s}function QM(n,e){let t=KM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var ew={[mf]:"Linear",[gf]:"Reinhard",[vf]:"Cineon",[da]:"ACESFilmic",[xf]:"AgX",[yf]:"Neutral",[_f]:"Custom"};function tw(n,e){let t=ew[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Su=new k;function nw(){st.getLuminanceCoefficients(Su);let n=Su.x.toFixed(4),e=Su.y.toFixed(4),t=Su.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sa).join(`
`)}function rw(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function sw(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Sa(n){return n!==""}function _0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function x0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ow=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xf(n){return n.replace(ow,lw)}var aw=new Map;function lw(n,e){let t=et[e];if(t===void 0){let i=aw.get(e);if(i!==void 0)t=et[i],je('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Xf(t)}var cw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function y0(n){return n.replace(cw,uw)}function uw(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function b0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var hw={[fa]:"SHADOWMAP_TYPE_PCF",[$s]:"SHADOWMAP_TYPE_VSM"};function fw(n){return hw[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dw={[Ar]:"ENVMAP_TYPE_CUBE",[$r]:"ENVMAP_TYPE_CUBE",[pa]:"ENVMAP_TYPE_CUBE_UV"};function pw(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":dw[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var mw={[$r]:"ENVMAP_MODE_REFRACTION"};function gw(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":mw[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var vw={[Pc]:"ENVMAP_BLENDING_MULTIPLY",[Um]:"ENVMAP_BLENDING_MIX",[Fm]:"ENVMAP_BLENDING_ADD"};function _w(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":vw[n.combine]||"ENVMAP_BLENDING_NONE"}function xw(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function yw(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=fw(t),c=pw(t),h=gw(t),u=_w(t),f=xw(t),d=iw(t),m=rw(s),v=r.createProgram(),g,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Sa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Sa).join(`
`),p.length>0&&(p+=`
`)):(g=[b0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sa).join(`
`),p=[b0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?et.tonemapping_pars_fragment:"",t.toneMapping!==hi?tw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,QM("linearToOutputTexel",t.outputColorSpace),nw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sa).join(`
`)),o=Xf(o),o=_0(o,t),o=x0(o,t),a=Xf(a),a=_0(a,t),a=x0(a,t),o=y0(o),a=y0(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Cf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=x+g+o,M=x+p+a,A=m0(r,r.VERTEX_SHADER,b),S=m0(r,r.FRAGMENT_SHADER,M);r.attachShader(v,A),r.attachShader(v,S),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function y(C){if(n.debug.checkShaderErrors){let B=r.getProgramInfoLog(v)||"",G=r.getShaderInfoLog(A)||"",Z=r.getShaderInfoLog(S)||"",U=B.trim(),Y=G.trim(),V=Z.trim(),q=!0,z=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,A,S);else{let F=v0(r,A,"vertex"),J=v0(r,S,"fragment");qe("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+F+`
`+J)}else U!==""?je("WebGLProgram: Program Info Log:",U):(Y===""||V==="")&&(z=!1);z&&(C.diagnostics={runnable:q,programLog:U,vertexShader:{log:Y,prefix:g},fragmentShader:{log:V,prefix:p}})}r.deleteShader(A),r.deleteShader(S),_=new no(r,v),w=sw(r,v)}let _;this.getUniforms=function(){return _===void 0&&y(this),_};let w;this.getAttributes=function(){return w===void 0&&y(this),w};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(v,ZM)),L},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=JM++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=S,this}var bw=0,qf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new jf(e),t.set(e,i)),i}},jf=class{constructor(e){this.id=bw++,this.code=e,this.usedTimes=0}};function Sw(n,e,t,i,r,s){let o=new Hs,a=new qf,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f=i.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function v(_,w,L,C,B){let G=C.fog,Z=B.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,V=e.get(_.envMap||U,Y),q=V&&V.mapping===pa?V.image.height:null,z=d[_.type];_.precision!==null&&(f=i.getMaxPrecision(_.precision),f!==_.precision&&je("WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let F=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,J=F!==void 0?F.length:0,W=0;Z.morphAttributes.position!==void 0&&(W=1),Z.morphAttributes.normal!==void 0&&(W=2),Z.morphAttributes.color!==void 0&&(W=3);let H,P,D,I;if(z){let ct=Li[z];H=ct.vertexShader,P=ct.fragmentShader}else H=_.vertexShader,P=_.fragmentShader,a.update(_),D=a.getVertexShaderID(_),I=a.getFragmentShaderID(_);let N=n.getRenderTarget(),j=n.state.buffers.depth.getReversed(),se=B.isInstancedMesh===!0,de=B.isBatchedMesh===!0,ve=!!_.map,Pe=!!_.matcap,Se=!!V,ae=!!_.aoMap,he=!!_.lightMap,le=!!_.bumpMap,be=!!_.normalMap,O=!!_.displacementMap,$=!!_.emissiveMap,te=!!_.metalnessMap,me=!!_.roughnessMap,ce=_.anisotropy>0,R=_.clearcoat>0,T=_.dispersion>0,X=_.iridescence>0,ne=_.sheen>0,ue=_.transmission>0,K=ce&&!!_.anisotropyMap,_e=R&&!!_.clearcoatMap,pe=R&&!!_.clearcoatNormalMap,Ae=R&&!!_.clearcoatRoughnessMap,Ue=X&&!!_.iridescenceMap,ge=X&&!!_.iridescenceThicknessMap,xe=ne&&!!_.sheenColorMap,Le=ne&&!!_.sheenRoughnessMap,Ne=!!_.specularMap,Ee=!!_.specularColorMap,Ze=!!_.specularIntensityMap,Q=ue&&!!_.transmissionMap,Te=ue&&!!_.thicknessMap,we=!!_.gradientMap,Fe=!!_.alphaMap,Me=_.alphaTest>0,fe=!!_.alphaHash,ze=!!_.extensions,Je=hi;_.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Je=n.toneMapping);let gt={shaderID:z,shaderType:_.type,shaderName:_.name,vertexShader:H,fragmentShader:P,defines:_.defines,customVertexShaderID:D,customFragmentShaderID:I,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:de,batchingColor:de&&B._colorsTexture!==null,instancing:se,instancingColor:se&&B.instanceColor!==null,instancingMorph:se&&B.morphTexture!==null,outputColorSpace:N===null?n.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:qr,alphaToCoverage:!!_.alphaToCoverage,map:ve,matcap:Pe,envMap:Se,envMapMode:Se&&V.mapping,envMapCubeUVHeight:q,aoMap:ae,lightMap:he,bumpMap:le,normalMap:be,displacementMap:O,emissiveMap:$,normalMapObjectSpace:be&&_.normalMapType===km,normalMapTangentSpace:be&&_.normalMapType===_u,metalnessMap:te,roughnessMap:me,anisotropy:ce,anisotropyMap:K,clearcoat:R,clearcoatMap:_e,clearcoatNormalMap:pe,clearcoatRoughnessMap:Ae,dispersion:T,iridescence:X,iridescenceMap:Ue,iridescenceThicknessMap:ge,sheen:ne,sheenColorMap:xe,sheenRoughnessMap:Le,specularMap:Ne,specularColorMap:Ee,specularIntensityMap:Ze,transmission:ue,transmissionMap:Q,thicknessMap:Te,gradientMap:we,opaque:_.transparent===!1&&_.blending===Wr&&_.alphaToCoverage===!1,alphaMap:Fe,alphaTest:Me,alphaHash:fe,combine:_.combine,mapUv:ve&&m(_.map.channel),aoMapUv:ae&&m(_.aoMap.channel),lightMapUv:he&&m(_.lightMap.channel),bumpMapUv:le&&m(_.bumpMap.channel),normalMapUv:be&&m(_.normalMap.channel),displacementMapUv:O&&m(_.displacementMap.channel),emissiveMapUv:$&&m(_.emissiveMap.channel),metalnessMapUv:te&&m(_.metalnessMap.channel),roughnessMapUv:me&&m(_.roughnessMap.channel),anisotropyMapUv:K&&m(_.anisotropyMap.channel),clearcoatMapUv:_e&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:pe&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&m(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:Le&&m(_.sheenRoughnessMap.channel),specularMapUv:Ne&&m(_.specularMap.channel),specularColorMapUv:Ee&&m(_.specularColorMap.channel),specularIntensityMapUv:Ze&&m(_.specularIntensityMap.channel),transmissionMapUv:Q&&m(_.transmissionMap.channel),thicknessMapUv:Te&&m(_.thicknessMap.channel),alphaMapUv:Fe&&m(_.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(be||ce),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Z.attributes.uv&&(ve||Fe),fog:!!G,useFog:_.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||Z.attributes.normal===void 0&&be===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:j,skinning:B.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:W,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Je,decodeVideoTexture:ve&&_.map.isVideoTexture===!0&&st.getTransfer(_.map.colorSpace)===lt,decodeVideoTextureEmissive:$&&_.emissiveMap.isVideoTexture===!0&&st.getTransfer(_.emissiveMap.colorSpace)===lt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===wt,flipSided:_.side===Wt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ze&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&_.extensions.multiDraw===!0||de)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return gt.vertexUv1s=l.has(1),gt.vertexUv2s=l.has(2),gt.vertexUv3s=l.has(3),l.clear(),gt}function g(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)w.push(L),w.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(p(w,_),x(w,_),w.push(n.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function p(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapCubeUVHeight),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.morphAttributeCount),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function x(_,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),_.push(o.mask)}function b(_){let w=d[_.type],L;if(w){let C=Li[w];L=n0.clone(C.uniforms)}else L=_.uniforms;return L}function M(_,w){let L=h.get(w);return L!==void 0?++L.usedTimes:(L=new yw(n,w,_,r),c.push(L),h.set(w,L)),L}function A(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function S(_){a.remove(_)}function y(){a.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:b,acquireProgram:M,releaseProgram:A,releaseShaderCache:S,programs:c,dispose:y}}function Mw(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function ww(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function S0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function M0(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,v,g,p){let x=n[e];return x===void 0?(x={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:g,group:p},n[e]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=m,x.materialVariant=o(f),x.groupOrder=v,x.renderOrder=f.renderOrder,x.z=g,x.group=p),e++,x}function l(f,d,m,v,g,p){let x=a(f,d,m,v,g,p);m.transmission>0?i.push(x):m.transparent===!0?r.push(x):t.push(x)}function c(f,d,m,v,g,p){let x=a(f,d,m,v,g,p);m.transmission>0?i.unshift(x):m.transparent===!0?r.unshift(x):t.unshift(x)}function h(f,d){t.length>1&&t.sort(f||ww),i.length>1&&i.sort(d||S0),r.length>1&&r.sort(d||S0)}function u(){for(let f=e,d=n.length;f<d;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:u,sort:h}}function Tw(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new M0,n.set(i,[o])):r>=s.length?(o=new M0,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Aw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Xe};break;case"SpotLight":t={position:new k,direction:new k,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function Ew(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Cw=0;function Pw(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Rw(n){let e=new Aw,t=Ew(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let r=new k,s=new ot,o=new ot;function a(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,x=0,b=0,M=0,A=0,S=0,y=0;c.sort(Pw);for(let w=0,L=c.length;w<L;w++){let C=c[w],B=C.color,G=C.intensity,Z=C.distance,U=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Kr?U=C.shadow.map.texture:U=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=B.r*G,u+=B.g*G,f+=B.b*G;else if(C.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(C.sh.coefficients[Y],G);y++}else if(C.isDirectionalLight){let Y=e.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let V=C.shadow,q=t.get(C);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,i.directionalShadow[d]=q,i.directionalShadowMap[d]=U,i.directionalShadowMatrix[d]=C.shadow.matrix,x++}i.directional[d]=Y,d++}else if(C.isSpotLight){let Y=e.get(C);Y.position.setFromMatrixPosition(C.matrixWorld),Y.color.copy(B).multiplyScalar(G),Y.distance=Z,Y.coneCos=Math.cos(C.angle),Y.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Y.decay=C.decay,i.spot[v]=Y;let V=C.shadow;if(C.map&&(i.spotLightMap[A]=C.map,A++,V.updateMatrices(C),C.castShadow&&S++),i.spotLightMatrix[v]=V.matrix,C.castShadow){let q=t.get(C);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,i.spotShadow[v]=q,i.spotShadowMap[v]=U,M++}v++}else if(C.isRectAreaLight){let Y=e.get(C);Y.color.copy(B).multiplyScalar(G),Y.halfWidth.set(C.width*.5,0,0),Y.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=Y,g++}else if(C.isPointLight){let Y=e.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),Y.distance=C.distance,Y.decay=C.decay,C.castShadow){let V=C.shadow,q=t.get(C);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,q.shadowCameraNear=V.camera.near,q.shadowCameraFar=V.camera.far,i.pointShadow[m]=q,i.pointShadowMap[m]=U,i.pointShadowMatrix[m]=C.shadow.matrix,b++}i.point[m]=Y,m++}else if(C.isHemisphereLight){let Y=e.get(C);Y.skyColor.copy(C.color).multiplyScalar(G),Y.groundColor.copy(C.groundColor).multiplyScalar(G),i.hemi[p]=Y,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ce.LTC_FLOAT_1,i.rectAreaLTC2=Ce.LTC_FLOAT_2):(i.rectAreaLTC1=Ce.LTC_HALF_1,i.rectAreaLTC2=Ce.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let _=i.hash;(_.directionalLength!==d||_.pointLength!==m||_.spotLength!==v||_.rectAreaLength!==g||_.hemiLength!==p||_.numDirectionalShadows!==x||_.numPointShadows!==b||_.numSpotShadows!==M||_.numSpotMaps!==A||_.numLightProbes!==y)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=M+A-S,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=y,_.directionalLength=d,_.pointLength=m,_.spotLength=v,_.rectAreaLength=g,_.hemiLength=p,_.numDirectionalShadows=x,_.numPointShadows=b,_.numSpotShadows=M,_.numSpotMaps=A,_.numLightProbes=y,i.version=Cw++)}function l(c,h){let u=0,f=0,d=0,m=0,v=0,g=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){let b=c[p];if(b.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(g),u++}else if(b.isSpotLight){let M=i.spot[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(g),d++}else if(b.isRectAreaLight){let M=i.rectArea[m];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),o.identity(),s.copy(b.matrixWorld),s.premultiply(g),o.extractRotation(s),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(b.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let M=i.hemi[v];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:i}}function w0(n){let e=new Rw(n),t=[],i=[];function r(h){c.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Iw(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new w0(n),e.set(r,[a])):s>=o.length?(a=new w0(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Dw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lw=`uniform sampler2D shadow_pass;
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
}`,Nw=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Ow=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],T0=new ot,ba=new k,kf=new k;function Uw(n,e,t){let i=new Xs,r=new ye,s=new ye,o=new vt,a=new fc,l=new dc,c={},h=t.maxTextureSize,u={[Zi]:Wt,[Wt]:Zi,[wt]:wt},f=new ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:Dw,fragmentShader:Lw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new rt;m.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ge(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fa;let p=this.type;this.render=function(S,y,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===xm&&(je("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=fa);let w=n.getRenderTarget(),L=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Ri),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let G=p!==this.type;G&&y.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(U=>U.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,U=S.length;Z<U;Z++){let Y=S[Z],V=Y.shadow;if(V===void 0){je("WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);let q=V.getFrameExtents();r.multiply(q),s.copy(V.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/q.x),r.x=s.x*q.x,V.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/q.y),r.y=s.y*q.y,V.mapSize.y=s.y));let z=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=z,V.map===null||G===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===$s){if(Y.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new In(r.x,r.y,{format:Kr,type:Ii,minFilter:rn,magFilter:rn,generateMipmaps:!1}),V.map.texture.name=Y.name+".shadowMap",V.map.depthTexture=new Sr(r.x,r.y,Yn),V.map.depthTexture.name=Y.name+".shadowMapDepth",V.map.depthTexture.format=Ti,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=$t,V.map.depthTexture.magFilter=$t}else Y.isPointLight?(V.map=new Mu(r.x),V.map.depthTexture=new sc(r.x,fi)):(V.map=new In(r.x,r.y),V.map.depthTexture=new Sr(r.x,r.y,fi)),V.map.depthTexture.name=Y.name+".shadowMap",V.map.depthTexture.format=Ti,this.type===fa?(V.map.depthTexture.compareFunction=z?yu:xu,V.map.depthTexture.minFilter=rn,V.map.depthTexture.magFilter=rn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=$t,V.map.depthTexture.magFilter=$t);V.camera.updateProjectionMatrix()}let F=V.map.isWebGLCubeRenderTarget?6:1;for(let J=0;J<F;J++){if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,J),n.clear();else{J===0&&(n.setRenderTarget(V.map),n.clear());let W=V.getViewport(J);o.set(s.x*W.x,s.y*W.y,s.x*W.z,s.y*W.w),B.viewport(o)}if(Y.isPointLight){let W=V.camera,H=V.matrix,P=Y.distance||W.far;P!==W.far&&(W.far=P,W.updateProjectionMatrix()),ba.setFromMatrixPosition(Y.matrixWorld),W.position.copy(ba),kf.copy(W.position),kf.add(Nw[J]),W.up.copy(Ow[J]),W.lookAt(kf),W.updateMatrixWorld(),H.makeTranslation(-ba.x,-ba.y,-ba.z),T0.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),V._frustum.setFromProjectionMatrix(T0,W.coordinateSystem,W.reversedDepth)}else V.updateMatrices(Y);i=V.getFrustum(),M(y,_,V.camera,Y,this.type)}V.isPointLightShadow!==!0&&this.type===$s&&x(V,_),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(w,L,C)};function x(S,y){let _=e.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new In(r.x,r.y,{format:Kr,type:Ii})),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(y,null,_,f,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(y,null,_,d,v,null)}function b(S,y,_,w){let L=null,C=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)L=C;else if(L=_.isPointLight===!0?l:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let B=L.uuid,G=y.uuid,Z=c[B];Z===void 0&&(Z={},c[B]=Z);let U=Z[G];U===void 0&&(U=L.clone(),Z[G]=U,y.addEventListener("dispose",A)),L=U}if(L.visible=y.visible,L.wireframe=y.wireframe,w===$s?L.side=y.shadowSide!==null?y.shadowSide:y.side:L.side=y.shadowSide!==null?y.shadowSide:u[y.side],L.alphaMap=y.alphaMap,L.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,L.map=y.map,L.clipShadows=y.clipShadows,L.clippingPlanes=y.clippingPlanes,L.clipIntersection=y.clipIntersection,L.displacementMap=y.displacementMap,L.displacementScale=y.displacementScale,L.displacementBias=y.displacementBias,L.wireframeLinewidth=y.wireframeLinewidth,L.linewidth=y.linewidth,_.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let B=n.properties.get(L);B.light=_}return L}function M(S,y,_,w,L){if(S.visible===!1)return;if(S.layers.test(y.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===$s)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);let G=e.update(S),Z=S.material;if(Array.isArray(Z)){let U=G.groups;for(let Y=0,V=U.length;Y<V;Y++){let q=U[Y],z=Z[q.materialIndex];if(z&&z.visible){let F=b(S,z,w,L);S.onBeforeShadow(n,S,y,_,G,F,q),n.renderBufferDirect(_,null,G,F,S,q),S.onAfterShadow(n,S,y,_,G,F,q)}}}else if(Z.visible){let U=b(S,Z,w,L);S.onBeforeShadow(n,S,y,_,G,U,null),n.renderBufferDirect(_,null,G,U,S,null),S.onAfterShadow(n,S,y,_,G,U,null)}}let B=S.children;for(let G=0,Z=B.length;G<Z;G++)M(B[G],y,_,w,L)}function A(S){S.target.removeEventListener("dispose",A);for(let _ in c){let w=c[_],L=S.target.uuid;L in w&&(w[L].dispose(),delete w[L])}}}function Fw(n,e){function t(){let Q=!1,Te=new vt,we=null,Fe=new vt(0,0,0,0);return{setMask:function(Me){we!==Me&&!Q&&(n.colorMask(Me,Me,Me,Me),we=Me)},setLocked:function(Me){Q=Me},setClear:function(Me,fe,ze,Je,gt){gt===!0&&(Me*=Je,fe*=Je,ze*=Je),Te.set(Me,fe,ze,Je),Fe.equals(Te)===!1&&(n.clearColor(Me,fe,ze,Je),Fe.copy(Te))},reset:function(){Q=!1,we=null,Fe.set(-1,0,0,0)}}}function i(){let Q=!1,Te=!1,we=null,Fe=null,Me=null;return{setReversed:function(fe){if(Te!==fe){let ze=e.get("EXT_clip_control");fe?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),Te=fe;let Je=Me;Me=null,this.setClear(Je)}},getReversed:function(){return Te},setTest:function(fe){fe?N(n.DEPTH_TEST):j(n.DEPTH_TEST)},setMask:function(fe){we!==fe&&!Q&&(n.depthMask(fe),we=fe)},setFunc:function(fe){if(Te&&(fe=Jm[fe]),Fe!==fe){switch(fe){case Vl:n.depthFunc(n.NEVER);break;case Gl:n.depthFunc(n.ALWAYS);break;case Hl:n.depthFunc(n.LESS);break;case Xr:n.depthFunc(n.LEQUAL);break;case Wl:n.depthFunc(n.EQUAL);break;case Xl:n.depthFunc(n.GEQUAL);break;case ql:n.depthFunc(n.GREATER);break;case jl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Fe=fe}},setLocked:function(fe){Q=fe},setClear:function(fe){Me!==fe&&(Me=fe,Te&&(fe=1-fe),n.clearDepth(fe))},reset:function(){Q=!1,we=null,Fe=null,Me=null,Te=!1}}}function r(){let Q=!1,Te=null,we=null,Fe=null,Me=null,fe=null,ze=null,Je=null,gt=null;return{setTest:function(ct){Q||(ct?N(n.STENCIL_TEST):j(n.STENCIL_TEST))},setMask:function(ct){Te!==ct&&!Q&&(n.stencilMask(ct),Te=ct)},setFunc:function(ct,Vi,Gi){(we!==ct||Fe!==Vi||Me!==Gi)&&(n.stencilFunc(ct,Vi,Gi),we=ct,Fe=Vi,Me=Gi)},setOp:function(ct,Vi,Gi){(fe!==ct||ze!==Vi||Je!==Gi)&&(n.stencilOp(ct,Vi,Gi),fe=ct,ze=Vi,Je=Gi)},setLocked:function(ct){Q=ct},setClear:function(ct){gt!==ct&&(n.clearStencil(ct),gt=ct)},reset:function(){Q=!1,Te=null,we=null,Fe=null,Me=null,fe=null,ze=null,Je=null,gt=null}}}let s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,x=null,b=null,M=null,A=null,S=null,y=new Xe(0,0,0),_=0,w=!1,L=null,C=null,B=null,G=null,Z=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,V=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(q)[1]),Y=V>=1):q.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Y=V>=2);let z=null,F={},J=n.getParameter(n.SCISSOR_BOX),W=n.getParameter(n.VIEWPORT),H=new vt().fromArray(J),P=new vt().fromArray(W);function D(Q,Te,we,Fe){let Me=new Uint8Array(4),fe=n.createTexture();n.bindTexture(Q,fe),n.texParameteri(Q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ze=0;ze<we;ze++)Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?n.texImage3D(Te,0,n.RGBA,1,1,Fe,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(Te+ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return fe}let I={};I[n.TEXTURE_2D]=D(n.TEXTURE_2D,n.TEXTURE_2D,1),I[n.TEXTURE_CUBE_MAP]=D(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[n.TEXTURE_2D_ARRAY]=D(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),I[n.TEXTURE_3D]=D(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),N(n.DEPTH_TEST),o.setFunc(Xr),le(!1),be(ff),N(n.CULL_FACE),ae(Ri);function N(Q){h[Q]!==!0&&(n.enable(Q),h[Q]=!0)}function j(Q){h[Q]!==!1&&(n.disable(Q),h[Q]=!1)}function se(Q,Te){return u[Q]!==Te?(n.bindFramebuffer(Q,Te),u[Q]=Te,Q===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Te),Q===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Te),!0):!1}function de(Q,Te){let we=d,Fe=!1;if(Q){we=f.get(Te),we===void 0&&(we=[],f.set(Te,we));let Me=Q.textures;if(we.length!==Me.length||we[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,ze=Me.length;fe<ze;fe++)we[fe]=n.COLOR_ATTACHMENT0+fe;we.length=Me.length,Fe=!0}}else we[0]!==n.BACK&&(we[0]=n.BACK,Fe=!0);Fe&&n.drawBuffers(we)}function ve(Q){return m!==Q?(n.useProgram(Q),m=Q,!0):!1}let Pe={[br]:n.FUNC_ADD,[ym]:n.FUNC_SUBTRACT,[bm]:n.FUNC_REVERSE_SUBTRACT};Pe[Sm]=n.MIN,Pe[Mm]=n.MAX;let Se={[wm]:n.ZERO,[Cc]:n.ONE,[Tm]:n.SRC_COLOR,[kl]:n.SRC_ALPHA,[Im]:n.SRC_ALPHA_SATURATE,[Pm]:n.DST_COLOR,[Em]:n.DST_ALPHA,[Am]:n.ONE_MINUS_SRC_COLOR,[Bs]:n.ONE_MINUS_SRC_ALPHA,[Rm]:n.ONE_MINUS_DST_COLOR,[Cm]:n.ONE_MINUS_DST_ALPHA,[Dm]:n.CONSTANT_COLOR,[Lm]:n.ONE_MINUS_CONSTANT_COLOR,[Nm]:n.CONSTANT_ALPHA,[Om]:n.ONE_MINUS_CONSTANT_ALPHA};function ae(Q,Te,we,Fe,Me,fe,ze,Je,gt,ct){if(Q===Ri){v===!0&&(j(n.BLEND),v=!1);return}if(v===!1&&(N(n.BLEND),v=!0),Q!==Ec){if(Q!==g||ct!==w){if((p!==br||M!==br)&&(n.blendEquation(n.FUNC_ADD),p=br,M=br),ct)switch(Q){case Wr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Un:n.blendFunc(n.ONE,n.ONE);break;case df:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:qe("WebGLState: Invalid blending: ",Q);break}else switch(Q){case Wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Un:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case df:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pf:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",Q);break}x=null,b=null,A=null,S=null,y.set(0,0,0),_=0,g=Q,w=ct}return}Me=Me||Te,fe=fe||we,ze=ze||Fe,(Te!==p||Me!==M)&&(n.blendEquationSeparate(Pe[Te],Pe[Me]),p=Te,M=Me),(we!==x||Fe!==b||fe!==A||ze!==S)&&(n.blendFuncSeparate(Se[we],Se[Fe],Se[fe],Se[ze]),x=we,b=Fe,A=fe,S=ze),(Je.equals(y)===!1||gt!==_)&&(n.blendColor(Je.r,Je.g,Je.b,gt),y.copy(Je),_=gt),g=Q,w=!1}function he(Q,Te){Q.side===wt?j(n.CULL_FACE):N(n.CULL_FACE);let we=Q.side===Wt;Te&&(we=!we),le(we),Q.blending===Wr&&Q.transparent===!1?ae(Ri):ae(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),s.setMask(Q.colorWrite);let Fe=Q.stencilWrite;a.setTest(Fe),Fe&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),$(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?N(n.SAMPLE_ALPHA_TO_COVERAGE):j(n.SAMPLE_ALPHA_TO_COVERAGE)}function le(Q){L!==Q&&(Q?n.frontFace(n.CW):n.frontFace(n.CCW),L=Q)}function be(Q){Q!==vm?(N(n.CULL_FACE),Q!==C&&(Q===ff?n.cullFace(n.BACK):Q===_m?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):j(n.CULL_FACE),C=Q}function O(Q){Q!==B&&(Y&&n.lineWidth(Q),B=Q)}function $(Q,Te,we){Q?(N(n.POLYGON_OFFSET_FILL),(G!==Te||Z!==we)&&(G=Te,Z=we,o.getReversed()&&(Te=-Te),n.polygonOffset(Te,we))):j(n.POLYGON_OFFSET_FILL)}function te(Q){Q?N(n.SCISSOR_TEST):j(n.SCISSOR_TEST)}function me(Q){Q===void 0&&(Q=n.TEXTURE0+U-1),z!==Q&&(n.activeTexture(Q),z=Q)}function ce(Q,Te,we){we===void 0&&(z===null?we=n.TEXTURE0+U-1:we=z);let Fe=F[we];Fe===void 0&&(Fe={type:void 0,texture:void 0},F[we]=Fe),(Fe.type!==Q||Fe.texture!==Te)&&(z!==we&&(n.activeTexture(we),z=we),n.bindTexture(Q,Te||I[Q]),Fe.type=Q,Fe.texture=Te)}function R(){let Q=F[z];Q!==void 0&&Q.type!==void 0&&(n.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function T(){try{n.compressedTexImage2D(...arguments)}catch(Q){qe("WebGLState:",Q)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(Q){qe("WebGLState:",Q)}}function ne(){try{n.texSubImage2D(...arguments)}catch(Q){qe("WebGLState:",Q)}}function ue(){try{n.texSubImage3D(...arguments)}catch(Q){qe("WebGLState:",Q)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(Q){qe("WebGLState:",Q)}}function _e(){try{n.compressedTexSubImage3D(...arguments)}catch(Q){qe("WebGLState:",Q)}}function pe(){try{n.texStorage2D(...arguments)}catch(Q){qe("WebGLState:",Q)}}function Ae(){try{n.texStorage3D(...arguments)}catch(Q){qe("WebGLState:",Q)}}function Ue(){try{n.texImage2D(...arguments)}catch(Q){qe("WebGLState:",Q)}}function ge(){try{n.texImage3D(...arguments)}catch(Q){qe("WebGLState:",Q)}}function xe(Q){H.equals(Q)===!1&&(n.scissor(Q.x,Q.y,Q.z,Q.w),H.copy(Q))}function Le(Q){P.equals(Q)===!1&&(n.viewport(Q.x,Q.y,Q.z,Q.w),P.copy(Q))}function Ne(Q,Te){let we=c.get(Te);we===void 0&&(we=new WeakMap,c.set(Te,we));let Fe=we.get(Q);Fe===void 0&&(Fe=n.getUniformBlockIndex(Te,Q.name),we.set(Q,Fe))}function Ee(Q,Te){let Fe=c.get(Te).get(Q);l.get(Te)!==Fe&&(n.uniformBlockBinding(Te,Fe,Q.__bindingPointIndex),l.set(Te,Fe))}function Ze(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},z=null,F={},u={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,x=null,b=null,M=null,A=null,S=null,y=new Xe(0,0,0),_=0,w=!1,L=null,C=null,B=null,G=null,Z=null,H.set(0,0,n.canvas.width,n.canvas.height),P.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:N,disable:j,bindFramebuffer:se,drawBuffers:de,useProgram:ve,setBlending:ae,setMaterial:he,setFlipSided:le,setCullFace:be,setLineWidth:O,setPolygonOffset:$,setScissorTest:te,activeTexture:me,bindTexture:ce,unbindTexture:R,compressedTexImage2D:T,compressedTexImage3D:X,texImage2D:Ue,texImage3D:ge,updateUBOMapping:Ne,uniformBlockBinding:Ee,texStorage2D:pe,texStorage3D:Ae,texSubImage2D:ne,texSubImage3D:ue,compressedTexSubImage2D:K,compressedTexSubImage3D:_e,scissor:xe,viewport:Le,reset:Ze}}function Bw(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,T){return d?new OffscreenCanvas(R,T):ks("canvas")}function v(R,T,X){let ne=1,ue=ce(R);if((ue.width>X||ue.height>X)&&(ne=X/Math.max(ue.width,ue.height)),ne<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let K=Math.floor(ne*ue.width),_e=Math.floor(ne*ue.height);u===void 0&&(u=m(K,_e));let pe=T?m(K,_e):u;return pe.width=K,pe.height=_e,pe.getContext("2d").drawImage(R,0,0,K,_e),je("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+K+"x"+_e+")."),pe}else return"data"in R&&je("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(R,T,X,ne,ue=!1){if(R!==null){if(n[R]!==void 0)return n[R];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let K=T;if(T===n.RED&&(X===n.FLOAT&&(K=n.R32F),X===n.HALF_FLOAT&&(K=n.R16F),X===n.UNSIGNED_BYTE&&(K=n.R8)),T===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.R8UI),X===n.UNSIGNED_SHORT&&(K=n.R16UI),X===n.UNSIGNED_INT&&(K=n.R32UI),X===n.BYTE&&(K=n.R8I),X===n.SHORT&&(K=n.R16I),X===n.INT&&(K=n.R32I)),T===n.RG&&(X===n.FLOAT&&(K=n.RG32F),X===n.HALF_FLOAT&&(K=n.RG16F),X===n.UNSIGNED_BYTE&&(K=n.RG8)),T===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.RG8UI),X===n.UNSIGNED_SHORT&&(K=n.RG16UI),X===n.UNSIGNED_INT&&(K=n.RG32UI),X===n.BYTE&&(K=n.RG8I),X===n.SHORT&&(K=n.RG16I),X===n.INT&&(K=n.RG32I)),T===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.RGB8UI),X===n.UNSIGNED_SHORT&&(K=n.RGB16UI),X===n.UNSIGNED_INT&&(K=n.RGB32UI),X===n.BYTE&&(K=n.RGB8I),X===n.SHORT&&(K=n.RGB16I),X===n.INT&&(K=n.RGB32I)),T===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),X===n.UNSIGNED_INT&&(K=n.RGBA32UI),X===n.BYTE&&(K=n.RGBA8I),X===n.SHORT&&(K=n.RGBA16I),X===n.INT&&(K=n.RGBA32I)),T===n.RGB&&(X===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),T===n.RGBA){let _e=ue?Go:st.getTransfer(ne);X===n.FLOAT&&(K=n.RGBA32F),X===n.HALF_FLOAT&&(K=n.RGBA16F),X===n.UNSIGNED_BYTE&&(K=_e===lt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function M(R,T){let X;return R?T===null||T===fi||T===Qs?X=n.DEPTH24_STENCIL8:T===Yn?X=n.DEPTH32F_STENCIL8:T===Ks&&(X=n.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===fi||T===Qs?X=n.DEPTH_COMPONENT24:T===Yn?X=n.DEPTH_COMPONENT32F:T===Ks&&(X=n.DEPTH_COMPONENT16),X}function A(R,T){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==$t&&R.minFilter!==rn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function S(R){let T=R.target;T.removeEventListener("dispose",S),_(T),T.isVideoTexture&&h.delete(T)}function y(R){let T=R.target;T.removeEventListener("dispose",y),L(T)}function _(R){let T=i.get(R);if(T.__webglInit===void 0)return;let X=R.source,ne=f.get(X);if(ne){let ue=ne[T.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&w(R),Object.keys(ne).length===0&&f.delete(X)}i.remove(R)}function w(R){let T=i.get(R);n.deleteTexture(T.__webglTexture);let X=R.source,ne=f.get(X);delete ne[T.__cacheKey],o.memory.textures--}function L(R){let T=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(T.__webglFramebuffer[ne]))for(let ue=0;ue<T.__webglFramebuffer[ne].length;ue++)n.deleteFramebuffer(T.__webglFramebuffer[ne][ue]);else n.deleteFramebuffer(T.__webglFramebuffer[ne]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ne])}else{if(Array.isArray(T.__webglFramebuffer))for(let ne=0;ne<T.__webglFramebuffer.length;ne++)n.deleteFramebuffer(T.__webglFramebuffer[ne]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ne=0;ne<T.__webglColorRenderbuffer.length;ne++)T.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ne]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let X=R.textures;for(let ne=0,ue=X.length;ne<ue;ne++){let K=i.get(X[ne]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(X[ne])}i.remove(R)}let C=0;function B(){C=0}function G(){let R=C;return R>=r.maxTextures&&je("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),C+=1,R}function Z(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function U(R,T){let X=i.get(R);if(R.isVideoTexture&&te(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){let ne=R.image;if(ne===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{I(X,R,T);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+T)}function Y(R,T){let X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){I(X,R,T);return}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+T)}function V(R,T){let X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){I(X,R,T);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+T)}function q(R,T){let X=i.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&X.__version!==R.version){N(X,R,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+T)}let z={[Yl]:n.REPEAT,[wi]:n.CLAMP_TO_EDGE,[Zl]:n.MIRRORED_REPEAT},F={[$t]:n.NEAREST,[Bm]:n.NEAREST_MIPMAP_NEAREST,[ma]:n.NEAREST_MIPMAP_LINEAR,[rn]:n.LINEAR,[Dc]:n.LINEAR_MIPMAP_NEAREST,[Er]:n.LINEAR_MIPMAP_LINEAR},J={[Vm]:n.NEVER,[qm]:n.ALWAYS,[Gm]:n.LESS,[xu]:n.LEQUAL,[Hm]:n.EQUAL,[yu]:n.GEQUAL,[Wm]:n.GREATER,[Xm]:n.NOTEQUAL};function W(R,T){if(T.type===Yn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===rn||T.magFilter===Dc||T.magFilter===ma||T.magFilter===Er||T.minFilter===rn||T.minFilter===Dc||T.minFilter===ma||T.minFilter===Er)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,z[T.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,z[T.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,z[T.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,F[T.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,F[T.minFilter]),T.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,J[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===$t||T.minFilter!==ma&&T.minFilter!==Er||T.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function H(R,T){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",S));let ne=T.source,ue=f.get(ne);ue===void 0&&(ue={},f.set(ne,ue));let K=Z(T);if(K!==R.__cacheKey){ue[K]===void 0&&(ue[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ue[K].usedTimes++;let _e=ue[R.__cacheKey];_e!==void 0&&(ue[R.__cacheKey].usedTimes--,_e.usedTimes===0&&w(T)),R.__cacheKey=K,R.__webglTexture=ue[K].texture}return X}function P(R,T,X){return Math.floor(Math.floor(R/X)/T)}function D(R,T,X,ne){let K=R.updateRanges;if(K.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,X,ne,T.data);else{K.sort((ge,xe)=>ge.start-xe.start);let _e=0;for(let ge=1;ge<K.length;ge++){let xe=K[_e],Le=K[ge],Ne=xe.start+xe.count,Ee=P(Le.start,T.width,4),Ze=P(xe.start,T.width,4);Le.start<=Ne+1&&Ee===Ze&&P(Le.start+Le.count-1,T.width,4)===Ee?xe.count=Math.max(xe.count,Le.start+Le.count-xe.start):(++_e,K[_e]=Le)}K.length=_e+1;let pe=n.getParameter(n.UNPACK_ROW_LENGTH),Ae=n.getParameter(n.UNPACK_SKIP_PIXELS),Ue=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let ge=0,xe=K.length;ge<xe;ge++){let Le=K[ge],Ne=Math.floor(Le.start/4),Ee=Math.ceil(Le.count/4),Ze=Ne%T.width,Q=Math.floor(Ne/T.width),Te=Ee,we=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ze),n.pixelStorei(n.UNPACK_SKIP_ROWS,Q),t.texSubImage2D(n.TEXTURE_2D,0,Ze,Q,Te,we,X,ne,T.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,pe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ue)}}function I(R,T,X){let ne=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ne=n.TEXTURE_3D);let ue=H(R,T),K=T.source;t.bindTexture(ne,R.__webglTexture,n.TEXTURE0+X);let _e=i.get(K);if(K.version!==_e.__version||ue===!0){t.activeTexture(n.TEXTURE0+X);let pe=st.getPrimaries(st.workingColorSpace),Ae=T.colorSpace===di?null:st.getPrimaries(T.colorSpace),Ue=T.colorSpace===di||pe===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let ge=v(T.image,!1,r.maxTextureSize);ge=me(T,ge);let xe=s.convert(T.format,T.colorSpace),Le=s.convert(T.type),Ne=b(T.internalFormat,xe,Le,T.colorSpace,T.isVideoTexture);W(ne,T);let Ee,Ze=T.mipmaps,Q=T.isVideoTexture!==!0,Te=_e.__version===void 0||ue===!0,we=K.dataReady,Fe=A(T,ge);if(T.isDepthTexture)Ne=M(T.format===Cr,T.type),Te&&(Q?t.texStorage2D(n.TEXTURE_2D,1,Ne,ge.width,ge.height):t.texImage2D(n.TEXTURE_2D,0,Ne,ge.width,ge.height,0,xe,Le,null));else if(T.isDataTexture)if(Ze.length>0){Q&&Te&&t.texStorage2D(n.TEXTURE_2D,Fe,Ne,Ze[0].width,Ze[0].height);for(let Me=0,fe=Ze.length;Me<fe;Me++)Ee=Ze[Me],Q?we&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Ee.width,Ee.height,xe,Le,Ee.data):t.texImage2D(n.TEXTURE_2D,Me,Ne,Ee.width,Ee.height,0,xe,Le,Ee.data);T.generateMipmaps=!1}else Q?(Te&&t.texStorage2D(n.TEXTURE_2D,Fe,Ne,ge.width,ge.height),we&&D(T,ge,xe,Le)):t.texImage2D(n.TEXTURE_2D,0,Ne,ge.width,ge.height,0,xe,Le,ge.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Q&&Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Fe,Ne,Ze[0].width,Ze[0].height,ge.depth);for(let Me=0,fe=Ze.length;Me<fe;Me++)if(Ee=Ze[Me],T.format!==Zn)if(xe!==null)if(Q){if(we)if(T.layerUpdates.size>0){let ze=Nf(Ee.width,Ee.height,T.format,T.type);for(let Je of T.layerUpdates){let gt=Ee.data.subarray(Je*ze/Ee.data.BYTES_PER_ELEMENT,(Je+1)*ze/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,Je,Ee.width,Ee.height,1,xe,gt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,Ee.width,Ee.height,ge.depth,xe,Ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Me,Ne,Ee.width,Ee.height,ge.depth,0,Ee.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?we&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,Ee.width,Ee.height,ge.depth,xe,Le,Ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Me,Ne,Ee.width,Ee.height,ge.depth,0,xe,Le,Ee.data)}else{Q&&Te&&t.texStorage2D(n.TEXTURE_2D,Fe,Ne,Ze[0].width,Ze[0].height);for(let Me=0,fe=Ze.length;Me<fe;Me++)Ee=Ze[Me],T.format!==Zn?xe!==null?Q?we&&t.compressedTexSubImage2D(n.TEXTURE_2D,Me,0,0,Ee.width,Ee.height,xe,Ee.data):t.compressedTexImage2D(n.TEXTURE_2D,Me,Ne,Ee.width,Ee.height,0,Ee.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?we&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Ee.width,Ee.height,xe,Le,Ee.data):t.texImage2D(n.TEXTURE_2D,Me,Ne,Ee.width,Ee.height,0,xe,Le,Ee.data)}else if(T.isDataArrayTexture)if(Q){if(Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Fe,Ne,ge.width,ge.height,ge.depth),we)if(T.layerUpdates.size>0){let Me=Nf(ge.width,ge.height,T.format,T.type);for(let fe of T.layerUpdates){let ze=ge.data.subarray(fe*Me/ge.data.BYTES_PER_ELEMENT,(fe+1)*Me/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,fe,ge.width,ge.height,1,xe,Le,ze)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,xe,Le,ge.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ne,ge.width,ge.height,ge.depth,0,xe,Le,ge.data);else if(T.isData3DTexture)Q?(Te&&t.texStorage3D(n.TEXTURE_3D,Fe,Ne,ge.width,ge.height,ge.depth),we&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,xe,Le,ge.data)):t.texImage3D(n.TEXTURE_3D,0,Ne,ge.width,ge.height,ge.depth,0,xe,Le,ge.data);else if(T.isFramebufferTexture){if(Te)if(Q)t.texStorage2D(n.TEXTURE_2D,Fe,Ne,ge.width,ge.height);else{let Me=ge.width,fe=ge.height;for(let ze=0;ze<Fe;ze++)t.texImage2D(n.TEXTURE_2D,ze,Ne,Me,fe,0,xe,Le,null),Me>>=1,fe>>=1}}else if(Ze.length>0){if(Q&&Te){let Me=ce(Ze[0]);t.texStorage2D(n.TEXTURE_2D,Fe,Ne,Me.width,Me.height)}for(let Me=0,fe=Ze.length;Me<fe;Me++)Ee=Ze[Me],Q?we&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,xe,Le,Ee):t.texImage2D(n.TEXTURE_2D,Me,Ne,xe,Le,Ee);T.generateMipmaps=!1}else if(Q){if(Te){let Me=ce(ge);t.texStorage2D(n.TEXTURE_2D,Fe,Ne,Me.width,Me.height)}we&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,Le,ge)}else t.texImage2D(n.TEXTURE_2D,0,Ne,xe,Le,ge);g(T)&&p(ne),_e.__version=K.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function N(R,T,X){if(T.image.length!==6)return;let ne=H(R,T),ue=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+X);let K=i.get(ue);if(ue.version!==K.__version||ne===!0){t.activeTexture(n.TEXTURE0+X);let _e=st.getPrimaries(st.workingColorSpace),pe=T.colorSpace===di?null:st.getPrimaries(T.colorSpace),Ae=T.colorSpace===di||_e===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Ue=T.isCompressedTexture||T.image[0].isCompressedTexture,ge=T.image[0]&&T.image[0].isDataTexture,xe=[];for(let fe=0;fe<6;fe++)!Ue&&!ge?xe[fe]=v(T.image[fe],!0,r.maxCubemapSize):xe[fe]=ge?T.image[fe].image:T.image[fe],xe[fe]=me(T,xe[fe]);let Le=xe[0],Ne=s.convert(T.format,T.colorSpace),Ee=s.convert(T.type),Ze=b(T.internalFormat,Ne,Ee,T.colorSpace),Q=T.isVideoTexture!==!0,Te=K.__version===void 0||ne===!0,we=ue.dataReady,Fe=A(T,Le);W(n.TEXTURE_CUBE_MAP,T);let Me;if(Ue){Q&&Te&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,Ze,Le.width,Le.height);for(let fe=0;fe<6;fe++){Me=xe[fe].mipmaps;for(let ze=0;ze<Me.length;ze++){let Je=Me[ze];T.format!==Zn?Ne!==null?Q?we&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ze,0,0,Je.width,Je.height,Ne,Je.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ze,Ze,Je.width,Je.height,0,Je.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ze,0,0,Je.width,Je.height,Ne,Ee,Je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ze,Ze,Je.width,Je.height,0,Ne,Ee,Je.data)}}}else{if(Me=T.mipmaps,Q&&Te){Me.length>0&&Fe++;let fe=ce(xe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,Ze,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(ge){Q?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,xe[fe].width,xe[fe].height,Ne,Ee,xe[fe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Ze,xe[fe].width,xe[fe].height,0,Ne,Ee,xe[fe].data);for(let ze=0;ze<Me.length;ze++){let gt=Me[ze].image[fe].image;Q?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ze+1,0,0,gt.width,gt.height,Ne,Ee,gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ze+1,Ze,gt.width,gt.height,0,Ne,Ee,gt.data)}}else{Q?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Ne,Ee,xe[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Ze,Ne,Ee,xe[fe]);for(let ze=0;ze<Me.length;ze++){let Je=Me[ze];Q?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ze+1,0,0,Ne,Ee,Je.image[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ze+1,Ze,Ne,Ee,Je.image[fe])}}}g(T)&&p(n.TEXTURE_CUBE_MAP),K.__version=ue.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function j(R,T,X,ne,ue,K){let _e=s.convert(X.format,X.colorSpace),pe=s.convert(X.type),Ae=b(X.internalFormat,_e,pe,X.colorSpace),Ue=i.get(T),ge=i.get(X);if(ge.__renderTarget=T,!Ue.__hasExternalTextures){let xe=Math.max(1,T.width>>K),Le=Math.max(1,T.height>>K);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,K,Ae,xe,Le,T.depth,0,_e,pe,null):t.texImage2D(ue,K,Ae,xe,Le,0,_e,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),$(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,ue,ge.__webglTexture,0,O(T)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,ue,ge.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(R,T,X){if(n.bindRenderbuffer(n.RENDERBUFFER,R),T.depthBuffer){let ne=T.depthTexture,ue=ne&&ne.isDepthTexture?ne.type:null,K=M(T.stencilBuffer,ue),_e=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;$(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,O(T),K,T.width,T.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,O(T),K,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,K,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,R)}else{let ne=T.textures;for(let ue=0;ue<ne.length;ue++){let K=ne[ue],_e=s.convert(K.format,K.colorSpace),pe=s.convert(K.type),Ae=b(K.internalFormat,_e,pe,K.colorSpace);$(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,O(T),Ae,T.width,T.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,O(T),Ae,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function de(R,T,X){let ne=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ue=i.get(T.depthTexture);if(ue.__renderTarget=T,(!ue.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),ne){if(ue.__webglInit===void 0&&(ue.__webglInit=!0,T.depthTexture.addEventListener("dispose",S)),ue.__webglTexture===void 0){ue.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),W(n.TEXTURE_CUBE_MAP,T.depthTexture);let Ue=s.convert(T.depthTexture.format),ge=s.convert(T.depthTexture.type),xe;T.depthTexture.format===Ti?xe=n.DEPTH_COMPONENT24:T.depthTexture.format===Cr&&(xe=n.DEPTH24_STENCIL8);for(let Le=0;Le<6;Le++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,xe,T.width,T.height,0,Ue,ge,null)}}else U(T.depthTexture,0);let K=ue.__webglTexture,_e=O(T),pe=ne?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,Ae=T.depthTexture.format===Cr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ti)$(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ae,pe,K,0,_e):n.framebufferTexture2D(n.FRAMEBUFFER,Ae,pe,K,0);else if(T.depthTexture.format===Cr)$(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ae,pe,K,0,_e):n.framebufferTexture2D(n.FRAMEBUFFER,Ae,pe,K,0);else throw new Error("Unknown depthTexture format")}function ve(R){let T=i.get(R),X=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let ne=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ne){let ue=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ne.removeEventListener("dispose",ue)};ne.addEventListener("dispose",ue),T.__depthDisposeCallback=ue}T.__boundDepthTexture=ne}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let ne=0;ne<6;ne++)de(T.__webglFramebuffer[ne],R,ne);else{let ne=R.texture.mipmaps;ne&&ne.length>0?de(T.__webglFramebuffer[0],R,0):de(T.__webglFramebuffer,R,0)}else if(X){T.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ne]),T.__webglDepthbuffer[ne]===void 0)T.__webglDepthbuffer[ne]=n.createRenderbuffer(),se(T.__webglDepthbuffer[ne],R,!1);else{let ue=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,K)}}else{let ne=R.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),se(T.__webglDepthbuffer,R,!1);else{let ue=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,K)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pe(R,T,X){let ne=i.get(R);T!==void 0&&j(ne.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&ve(R)}function Se(R){let T=R.texture,X=i.get(R),ne=i.get(T);R.addEventListener("dispose",y);let ue=R.textures,K=R.isWebGLCubeRenderTarget===!0,_e=ue.length>1;if(_e||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=T.version,o.memory.textures++),K){X.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer[pe]=[];for(let Ae=0;Ae<T.mipmaps.length;Ae++)X.__webglFramebuffer[pe][Ae]=n.createFramebuffer()}else X.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer=[];for(let pe=0;pe<T.mipmaps.length;pe++)X.__webglFramebuffer[pe]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(_e)for(let pe=0,Ae=ue.length;pe<Ae;pe++){let Ue=i.get(ue[pe]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&$(R)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let pe=0;pe<ue.length;pe++){let Ae=ue[pe];X.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[pe]);let Ue=s.convert(Ae.format,Ae.colorSpace),ge=s.convert(Ae.type),xe=b(Ae.internalFormat,Ue,ge,Ae.colorSpace,R.isXRRenderTarget===!0),Le=O(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,xe,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,X.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),se(X.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),W(n.TEXTURE_CUBE_MAP,T);for(let pe=0;pe<6;pe++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ae=0;Ae<T.mipmaps.length;Ae++)j(X.__webglFramebuffer[pe][Ae],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ae);else j(X.__webglFramebuffer[pe],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);g(T)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let pe=0,Ae=ue.length;pe<Ae;pe++){let Ue=ue[pe],ge=i.get(Ue),xe=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(xe=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,ge.__webglTexture),W(xe,Ue),j(X.__webglFramebuffer,R,Ue,n.COLOR_ATTACHMENT0+pe,xe,0),g(Ue)&&p(xe)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(pe=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,ne.__webglTexture),W(pe,T),T.mipmaps&&T.mipmaps.length>0)for(let Ae=0;Ae<T.mipmaps.length;Ae++)j(X.__webglFramebuffer[Ae],R,T,n.COLOR_ATTACHMENT0,pe,Ae);else j(X.__webglFramebuffer,R,T,n.COLOR_ATTACHMENT0,pe,0);g(T)&&p(pe),t.unbindTexture()}R.depthBuffer&&ve(R)}function ae(R){let T=R.textures;for(let X=0,ne=T.length;X<ne;X++){let ue=T[X];if(g(ue)){let K=x(R),_e=i.get(ue).__webglTexture;t.bindTexture(K,_e),p(K),t.unbindTexture()}}}let he=[],le=[];function be(R){if(R.samples>0){if($(R)===!1){let T=R.textures,X=R.width,ne=R.height,ue=n.COLOR_BUFFER_BIT,K=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(R),pe=T.length>1;if(pe)for(let Ue=0;Ue<T.length;Ue++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);let Ae=R.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Ue=0;Ue<T.length;Ue++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[Ue]);let ge=i.get(T[Ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ge,0)}n.blitFramebuffer(0,0,X,ne,0,0,X,ne,ue,n.NEAREST),l===!0&&(he.length=0,le.length=0,he.push(n.COLOR_ATTACHMENT0+Ue),R.depthBuffer&&R.resolveDepthBuffer===!1&&(he.push(K),le.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,le)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let Ue=0;Ue<T.length;Ue++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,_e.__webglColorRenderbuffer[Ue]);let ge=i.get(T[Ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,ge,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let T=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function O(R){return Math.min(r.maxSamples,R.samples)}function $(R){let T=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function te(R){let T=o.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function me(R,T){let X=R.colorSpace,ne=R.format,ue=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==qr&&X!==di&&(st.getTransfer(X)===lt?(ne!==Zn||ue!==_n)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",X)),T}function ce(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=B,this.setTexture2D=U,this.setTexture2DArray=Y,this.setTexture3D=V,this.setTextureCube=q,this.rebindTextures=Pe,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=j,this.useMultisampledRTT=$,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function zw(n,e){function t(i,r=di){let s,o=st.getTransfer(r);if(i===_n)return n.UNSIGNED_BYTE;if(i===Nc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Oc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===wf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Tf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Sf)return n.BYTE;if(i===Mf)return n.SHORT;if(i===Ks)return n.UNSIGNED_SHORT;if(i===Lc)return n.INT;if(i===fi)return n.UNSIGNED_INT;if(i===Yn)return n.FLOAT;if(i===Ii)return n.HALF_FLOAT;if(i===Af)return n.ALPHA;if(i===Ef)return n.RGB;if(i===Zn)return n.RGBA;if(i===Ti)return n.DEPTH_COMPONENT;if(i===Cr)return n.DEPTH_STENCIL;if(i===Uc)return n.RED;if(i===Fc)return n.RED_INTEGER;if(i===Kr)return n.RG;if(i===Bc)return n.RG_INTEGER;if(i===zc)return n.RGBA_INTEGER;if(i===ga||i===va||i===_a||i===xa)if(o===lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ga)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ga)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===va)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_a)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kc||i===Vc||i===Gc||i===Hc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===kc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Gc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Hc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wc||i===Xc||i===qc||i===jc||i===Yc||i===Zc||i===Jc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Wc||i===Xc)return o===lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===qc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===jc)return s.COMPRESSED_R11_EAC;if(i===Yc)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Zc)return s.COMPRESSED_RG11_EAC;if(i===Jc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===$c||i===Kc||i===Qc||i===eu||i===tu||i===nu||i===iu||i===ru||i===su||i===ou||i===au||i===lu||i===cu||i===uu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===$c)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Kc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===eu)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tu)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nu)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===iu)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ru)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===su)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ou)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===au)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lu)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cu)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===uu)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hu||i===fu||i===du)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===hu)return o===lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===du)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pu||i===mu||i===gu||i===vu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===pu)return s.COMPRESSED_RED_RGTC1_EXT;if(i===mu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===gu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Qs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var kw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vw=`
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

}`,Yf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new $o(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ft({vertexShader:kw,fragmentShader:Vw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new zt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zf=class extends Ji{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,v=typeof XRWebGLBinding<"u",g=new Yf,p={},x=t.getContextAttributes(),b=null,M=null,A=[],S=[],y=new ye,_=null,w=new Nt;w.viewport=new vt;let L=new Nt;L.viewport=new vt;let C=[w,L],B=new Ac,G=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let N=A[I];return N===void 0&&(N=new Ws,A[I]=N),N.getTargetRaySpace()},this.getControllerGrip=function(I){let N=A[I];return N===void 0&&(N=new Ws,A[I]=N),N.getGripSpace()},this.getHand=function(I){let N=A[I];return N===void 0&&(N=new Ws,A[I]=N),N.getHandSpace()};function U(I){let N=S.indexOf(I.inputSource);if(N===-1)return;let j=A[N];j!==void 0&&(j.update(I.inputSource,I.frame,c||o),j.dispatchEvent({type:I.type,data:I.inputSource}))}function Y(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",V);for(let I=0;I<A.length;I++){let N=S[I];N!==null&&(S[I]=null,A[I].disconnect(N))}G=null,Z=null,g.reset();for(let I in p)delete p[I];e.setRenderTarget(b),d=null,f=null,u=null,r=null,M=null,D.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(y.width,y.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){s=I,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){a=I,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(I){c=I},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(I){if(r=I,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",V),x.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(y),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,se=null,de=null;x.depth&&(de=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=x.stencil?Cr:Ti,se=x.stencil?Qs:fi);let ve={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(ve),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new In(f.textureWidth,f.textureHeight,{format:Zn,type:_n,depthTexture:new Sr(f.textureWidth,f.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let j={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,j),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new In(d.framebufferWidth,d.framebufferHeight,{format:Zn,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),D.setContext(r),D.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(I){for(let N=0;N<I.removed.length;N++){let j=I.removed[N],se=S.indexOf(j);se>=0&&(S[se]=null,A[se].disconnect(j))}for(let N=0;N<I.added.length;N++){let j=I.added[N],se=S.indexOf(j);if(se===-1){for(let ve=0;ve<A.length;ve++)if(ve>=S.length){S.push(j),se=ve;break}else if(S[ve]===null){S[ve]=j,se=ve;break}if(se===-1)break}let de=A[se];de&&de.connect(j)}}let q=new k,z=new k;function F(I,N,j){q.setFromMatrixPosition(N.matrixWorld),z.setFromMatrixPosition(j.matrixWorld);let se=q.distanceTo(z),de=N.projectionMatrix.elements,ve=j.projectionMatrix.elements,Pe=de[14]/(de[10]-1),Se=de[14]/(de[10]+1),ae=(de[9]+1)/de[5],he=(de[9]-1)/de[5],le=(de[8]-1)/de[0],be=(ve[8]+1)/ve[0],O=Pe*le,$=Pe*be,te=se/(-le+be),me=te*-le;if(N.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(me),I.translateZ(te),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert(),de[10]===-1)I.projectionMatrix.copy(N.projectionMatrix),I.projectionMatrixInverse.copy(N.projectionMatrixInverse);else{let ce=Pe+te,R=Se+te,T=O-me,X=$+(se-me),ne=ae*Se/R*ce,ue=he*Se/R*ce;I.projectionMatrix.makePerspective(T,X,ne,ue,ce,R),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}}function J(I,N){N===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(N.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(r===null)return;let N=I.near,j=I.far;g.texture!==null&&(g.depthNear>0&&(N=g.depthNear),g.depthFar>0&&(j=g.depthFar)),B.near=L.near=w.near=N,B.far=L.far=w.far=j,(G!==B.near||Z!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),G=B.near,Z=B.far),B.layers.mask=I.layers.mask|6,w.layers.mask=B.layers.mask&-5,L.layers.mask=B.layers.mask&-3;let se=I.parent,de=B.cameras;J(B,se);for(let ve=0;ve<de.length;ve++)J(de[ve],se);de.length===2?F(B,w,L):B.projectionMatrix.copy(w.projectionMatrix),W(I,B,se)};function W(I,N,j){j===null?I.matrix.copy(N.matrixWorld):(I.matrix.copy(j.matrixWorld),I.matrix.invert(),I.matrix.multiply(N.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(N.projectionMatrix),I.projectionMatrixInverse.copy(N.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=$l*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(I){l=I,f!==null&&(f.fixedFoveation=I),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=I)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(I){return p[I]};let H=null;function P(I,N){if(h=N.getViewerPose(c||o),m=N,h!==null){let j=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let se=!1;j.length!==B.cameras.length&&(B.cameras.length=0,se=!0);for(let Se=0;Se<j.length;Se++){let ae=j[Se],he=null;if(d!==null)he=d.getViewport(ae);else{let be=u.getViewSubImage(f,ae);he=be.viewport,Se===0&&(e.setRenderTargetTextures(M,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(M))}let le=C[Se];le===void 0&&(le=new Nt,le.layers.enable(Se),le.viewport=new vt,C[Se]=le),le.matrix.fromArray(ae.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(ae.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(he.x,he.y,he.width,he.height),Se===0&&(B.matrix.copy(le.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),se===!0&&B.cameras.push(le)}let de=r.enabledFeatures;if(de&&de.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let Se=u.getDepthInformation(j[0]);Se&&Se.isValid&&Se.texture&&g.init(Se,r.renderState)}if(de&&de.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let Se=0;Se<j.length;Se++){let ae=j[Se].camera;if(ae){let he=p[ae];he||(he=new $o,p[ae]=he);let le=u.getCameraImage(ae);he.sourceTexture=le}}}}for(let j=0;j<A.length;j++){let se=S[j],de=A[j];se!==null&&de!==void 0&&de.update(se,N,c||o)}H&&H(I,N),N.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:N}),m=null}let D=new A0;D.setAnimationLoop(P),this.setAnimationLoop=function(I){H=I},this.dispose=function(){}}},ts=new Xn,Gw=new ot;function Hw(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,If(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,x,b,M){p.isMeshBasicMaterial?s(g,p):p.isMeshLambertMaterial?(s(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,M)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,x,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Wt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Wt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=e.get(p),b=x.envMap,M=x.envMapRotation;b&&(g.envMap.value=b,ts.copy(M),ts.x*=-1,ts.y*=-1,ts.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),g.envMapRotation.value.setFromMatrix4(Gw.makeRotationFromEuler(ts)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Wt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Ww(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,b){let M=b.program;i.uniformBlockBinding(x,M)}function c(x,b){let M=r[x.id];M===void 0&&(m(x),M=h(x),r[x.id]=M,x.addEventListener("dispose",g));let A=b.program;i.updateUBOMapping(x,A);let S=e.render.frame;s[x.id]!==S&&(f(x),s[x.id]=S)}function h(x){let b=u();x.__bindingPointIndex=b;let M=n.createBuffer(),A=x.__size,S=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,A,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,M),M}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return qe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let b=r[x.id],M=x.uniforms,A=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let S=0,y=M.length;S<y;S++){let _=Array.isArray(M[S])?M[S]:[M[S]];for(let w=0,L=_.length;w<L;w++){let C=_[w];if(d(C,S,w,A)===!0){let B=C.__offset,G=Array.isArray(C.value)?C.value:[C.value],Z=0;for(let U=0;U<G.length;U++){let Y=G[U],V=v(Y);typeof Y=="number"||typeof Y=="boolean"?(C.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,B+Z,C.__data)):Y.isMatrix3?(C.__data[0]=Y.elements[0],C.__data[1]=Y.elements[1],C.__data[2]=Y.elements[2],C.__data[3]=0,C.__data[4]=Y.elements[3],C.__data[5]=Y.elements[4],C.__data[6]=Y.elements[5],C.__data[7]=0,C.__data[8]=Y.elements[6],C.__data[9]=Y.elements[7],C.__data[10]=Y.elements[8],C.__data[11]=0):(Y.toArray(C.__data,Z),Z+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(x,b,M,A){let S=x.value,y=b+"_"+M;if(A[y]===void 0)return typeof S=="number"||typeof S=="boolean"?A[y]=S:A[y]=S.clone(),!0;{let _=A[y];if(typeof S=="number"||typeof S=="boolean"){if(_!==S)return A[y]=S,!0}else if(_.equals(S)===!1)return _.copy(S),!0}return!1}function m(x){let b=x.uniforms,M=0,A=16;for(let y=0,_=b.length;y<_;y++){let w=Array.isArray(b[y])?b[y]:[b[y]];for(let L=0,C=w.length;L<C;L++){let B=w[L],G=Array.isArray(B.value)?B.value:[B.value];for(let Z=0,U=G.length;Z<U;Z++){let Y=G[Z],V=v(Y),q=M%A,z=q%V.boundary,F=q+z;M+=z,F!==0&&A-F<V.storage&&(M+=A-F),B.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=M,M+=V.storage}}}let S=M%A;return S>0&&(M+=A-S),x.__size=M,x.__cache={},this}function v(x){let b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):je("WebGLRenderer: Unsupported uniform value type.",x),b}function g(x){let b=x.target;b.removeEventListener("dispose",g);let M=o.indexOf(b.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function p(){for(let x in r)n.deleteBuffer(r[x]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var Xw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function qw(){return Di===null&&(Di=new jo(Xw,16,16,Kr,Ii),Di.name="DFG_LUT",Di.minFilter=rn,Di.magFilter=rn,Di.wrapS=wi,Di.wrapT=wi,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var wu=class{constructor(e={}){let{canvas:t=jm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=_n}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let v=d,g=new Set([zc,Bc,Fc]),p=new Set([_n,fi,Ks,Qs,Nc,Oc]),x=new Uint32Array(4),b=new Int32Array(4),M=null,A=null,S=[],y=[],_=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,L=!1;this._outputColorSpace=Lt;let C=0,B=0,G=null,Z=-1,U=null,Y=new vt,V=new vt,q=null,z=new Xe(0),F=0,J=t.width,W=t.height,H=1,P=null,D=null,I=new vt(0,0,J,W),N=new vt(0,0,J,W),j=!1,se=new Xs,de=!1,ve=!1,Pe=new ot,Se=new k,ae=new vt,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function be(){return G===null?H:1}let O=i;function $(E,ee){return t.getContext(E,ee)}try{let E={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"183"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",gt,!1),O===null){let ee="webgl2";if(O=$(ee,E),O===null)throw $(ee)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw qe("WebGLRenderer: "+E.message),E}let te,me,ce,R,T,X,ne,ue,K,_e,pe,Ae,Ue,ge,xe,Le,Ne,Ee,Ze,Q,Te,we,Fe;function Me(){te=new eM(O),te.init(),Te=new zw(O,te),me=new qS(O,te,e,Te),ce=new Fw(O,te),me.reversedDepthBuffer&&f&&ce.buffers.depth.setReversed(!0),R=new iM(O),T=new Mw,X=new Bw(O,te,ce,T,me,Te,R),ne=new QS(w),ue=new ly(O),we=new WS(O,ue),K=new tM(O,ue,R,we),_e=new sM(O,K,ue,we,R),Ee=new rM(O,me,X),xe=new jS(T),pe=new Sw(w,ne,te,me,we,xe),Ae=new Hw(w,T),Ue=new Tw,ge=new Iw(te),Ne=new HS(w,ne,ce,_e,m,l),Le=new Uw(w,_e,me),Fe=new Ww(O,R,me,ce),Ze=new XS(O,te,R),Q=new nM(O,te,R),R.programs=pe.programs,w.capabilities=me,w.extensions=te,w.properties=T,w.renderLists=Ue,w.shadowMap=Le,w.state=ce,w.info=R}Me(),v!==_n&&(_=new aM(v,t.width,t.height,r,s));let fe=new Zf(w,O);this.xr=fe,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=te.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=te.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(J,W,!1))},this.getSize=function(E){return E.set(J,W)},this.setSize=function(E,ee,oe=!0){if(fe.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}J=E,W=ee,t.width=Math.floor(E*H),t.height=Math.floor(ee*H),oe===!0&&(t.style.width=E+"px",t.style.height=ee+"px"),_!==null&&_.setSize(t.width,t.height),this.setViewport(0,0,E,ee)},this.getDrawingBufferSize=function(E){return E.set(J*H,W*H).floor()},this.setDrawingBufferSize=function(E,ee,oe){J=E,W=ee,H=oe,t.width=Math.floor(E*oe),t.height=Math.floor(ee*oe),this.setViewport(0,0,E,ee)},this.setEffects=function(E){if(v===_n){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let ee=0;ee<E.length;ee++)if(E[ee].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Y)},this.getViewport=function(E){return E.copy(I)},this.setViewport=function(E,ee,oe,re){E.isVector4?I.set(E.x,E.y,E.z,E.w):I.set(E,ee,oe,re),ce.viewport(Y.copy(I).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(N)},this.setScissor=function(E,ee,oe,re){E.isVector4?N.set(E.x,E.y,E.z,E.w):N.set(E,ee,oe,re),ce.scissor(V.copy(N).multiplyScalar(H).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(E){ce.setScissorTest(j=E)},this.setOpaqueSort=function(E){P=E},this.setTransparentSort=function(E){D=E},this.getClearColor=function(E){return E.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(E=!0,ee=!0,oe=!0){let re=0;if(E){let ie=!1;if(G!==null){let Re=G.texture.format;ie=g.has(Re)}if(ie){let Re=G.texture.type,Oe=p.has(Re),Ie=Ne.getClearColor(),ke=Ne.getClearAlpha(),He=Ie.r,$e=Ie.g,tt=Ie.b;Oe?(x[0]=He,x[1]=$e,x[2]=tt,x[3]=ke,O.clearBufferuiv(O.COLOR,0,x)):(b[0]=He,b[1]=$e,b[2]=tt,b[3]=ke,O.clearBufferiv(O.COLOR,0,b))}else re|=O.COLOR_BUFFER_BIT}ee&&(re|=O.DEPTH_BUFFER_BIT),oe&&(re|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&O.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",gt,!1),Ne.dispose(),Ue.dispose(),ge.dispose(),T.dispose(),ne.dispose(),_e.dispose(),we.dispose(),Fe.dispose(),pe.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Cp),fe.removeEventListener("sessionend",Pp),Ur.stop()};function ze(E){E.preventDefault(),Pf("WebGLRenderer: Context Lost."),L=!0}function Je(){Pf("WebGLRenderer: Context Restored."),L=!1;let E=R.autoReset,ee=Le.enabled,oe=Le.autoUpdate,re=Le.needsUpdate,ie=Le.type;Me(),R.autoReset=E,Le.enabled=ee,Le.autoUpdate=oe,Le.needsUpdate=re,Le.type=ie}function gt(E){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ct(E){let ee=E.target;ee.removeEventListener("dispose",ct),Vi(ee)}function Vi(E){Gi(E),T.remove(E)}function Gi(E){let ee=T.get(E).programs;ee!==void 0&&(ee.forEach(function(oe){pe.releaseProgram(oe)}),E.isShaderMaterial&&pe.releaseShaderCache(E))}this.renderBufferDirect=function(E,ee,oe,re,ie,Re){ee===null&&(ee=he);let Oe=ie.isMesh&&ie.matrixWorld.determinant()<0,Ie=U1(E,ee,oe,re,ie);ce.setMaterial(re,Oe);let ke=oe.index,He=1;if(re.wireframe===!0){if(ke=K.getWireframeAttribute(oe),ke===void 0)return;He=2}let $e=oe.drawRange,tt=oe.attributes.position,We=$e.start*He,ut=($e.start+$e.count)*He;Re!==null&&(We=Math.max(We,Re.start*He),ut=Math.min(ut,(Re.start+Re.count)*He)),ke!==null?(We=Math.max(We,0),ut=Math.min(ut,ke.count)):tt!=null&&(We=Math.max(We,0),ut=Math.min(ut,tt.count));let kt=ut-We;if(kt<0||kt===1/0)return;we.setup(ie,re,Ie,oe,ke);let Bt,ht=Ze;if(ke!==null&&(Bt=ue.get(ke),ht=Q,ht.setIndex(Bt)),ie.isMesh)re.wireframe===!0?(ce.setLineWidth(re.wireframeLinewidth*be()),ht.setMode(O.LINES)):ht.setMode(O.TRIANGLES);else if(ie.isLine){let ln=re.linewidth;ln===void 0&&(ln=1),ce.setLineWidth(ln*be()),ie.isLineSegments?ht.setMode(O.LINES):ie.isLineLoop?ht.setMode(O.LINE_LOOP):ht.setMode(O.LINE_STRIP)}else ie.isPoints?ht.setMode(O.POINTS):ie.isSprite&&ht.setMode(O.TRIANGLES);if(ie.isBatchedMesh)if(ie._multiDrawInstances!==null)Ho("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount,ie._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))ht.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let ln=ie._multiDrawStarts,Ve=ie._multiDrawCounts,En=ie._multiDrawCount,at=ke?ue.get(ke).bytesPerElement:1,ii=T.get(re).currentProgram.getUniforms();for(let Si=0;Si<En;Si++)ii.setValue(O,"_gl_DrawID",Si),ht.render(ln[Si]/at,Ve[Si])}else if(ie.isInstancedMesh)ht.renderInstances(We,kt,ie.count);else if(oe.isInstancedBufferGeometry){let ln=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Ve=Math.min(oe.instanceCount,ln);ht.renderInstances(We,kt,Ve)}else ht.render(We,kt)};function Ep(E,ee,oe){E.transparent===!0&&E.side===wt&&E.forceSinglePass===!1?(E.side=Wt,E.needsUpdate=!0,cl(E,ee,oe),E.side=Zi,E.needsUpdate=!0,cl(E,ee,oe),E.side=wt):cl(E,ee,oe)}this.compile=function(E,ee,oe=null){oe===null&&(oe=E),A=ge.get(oe),A.init(ee),y.push(A),oe.traverseVisible(function(ie){ie.isLight&&ie.layers.test(ee.layers)&&(A.pushLight(ie),ie.castShadow&&A.pushShadow(ie))}),E!==oe&&E.traverseVisible(function(ie){ie.isLight&&ie.layers.test(ee.layers)&&(A.pushLight(ie),ie.castShadow&&A.pushShadow(ie))}),A.setupLights();let re=new Set;return E.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Re=ie.material;if(Re)if(Array.isArray(Re))for(let Oe=0;Oe<Re.length;Oe++){let Ie=Re[Oe];Ep(Ie,oe,ie),re.add(Ie)}else Ep(Re,oe,ie),re.add(Re)}),A=y.pop(),re},this.compileAsync=function(E,ee,oe=null){let re=this.compile(E,ee,oe);return new Promise(ie=>{function Re(){if(re.forEach(function(Oe){T.get(Oe).currentProgram.isReady()&&re.delete(Oe)}),re.size===0){ie(E);return}setTimeout(Re,10)}te.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let yh=null;function O1(E){yh&&yh(E)}function Cp(){Ur.stop()}function Pp(){Ur.start()}let Ur=new A0;Ur.setAnimationLoop(O1),typeof self<"u"&&Ur.setContext(self),this.setAnimationLoop=function(E){yh=E,fe.setAnimationLoop(E),E===null?Ur.stop():Ur.start()},fe.addEventListener("sessionstart",Cp),fe.addEventListener("sessionend",Pp),this.render=function(E,ee){if(ee!==void 0&&ee.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;let oe=fe.enabled===!0&&fe.isPresenting===!0,re=_!==null&&(G===null||oe)&&_.begin(w,G);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(ee),ee=fe.getCamera()),E.isScene===!0&&E.onBeforeRender(w,E,ee,G),A=ge.get(E,y.length),A.init(ee),y.push(A),Pe.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),se.setFromProjectionMatrix(Pe,ai,ee.reversedDepth),ve=this.localClippingEnabled,de=xe.init(this.clippingPlanes,ve),M=Ue.get(E,S.length),M.init(),S.push(M),fe.enabled===!0&&fe.isPresenting===!0){let Oe=w.xr.getDepthSensingMesh();Oe!==null&&bh(Oe,ee,-1/0,w.sortObjects)}bh(E,ee,0,w.sortObjects),M.finish(),w.sortObjects===!0&&M.sort(P,D),le=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,le&&Ne.addToRenderList(M,E),this.info.render.frame++,de===!0&&xe.beginShadows();let ie=A.state.shadowsArray;if(Le.render(ie,E,ee),de===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset(),(re&&_.hasRenderPass())===!1){let Oe=M.opaque,Ie=M.transmissive;if(A.setupLights(),ee.isArrayCamera){let ke=ee.cameras;if(Ie.length>0)for(let He=0,$e=ke.length;He<$e;He++){let tt=ke[He];Ip(Oe,Ie,E,tt)}le&&Ne.render(E);for(let He=0,$e=ke.length;He<$e;He++){let tt=ke[He];Rp(M,E,tt,tt.viewport)}}else Ie.length>0&&Ip(Oe,Ie,E,ee),le&&Ne.render(E),Rp(M,E,ee)}G!==null&&B===0&&(X.updateMultisampleRenderTarget(G),X.updateRenderTargetMipmap(G)),re&&_.end(w),E.isScene===!0&&E.onAfterRender(w,E,ee),we.resetDefaultState(),Z=-1,U=null,y.pop(),y.length>0?(A=y[y.length-1],de===!0&&xe.setGlobalState(w.clippingPlanes,A.state.camera)):A=null,S.pop(),S.length>0?M=S[S.length-1]:M=null};function bh(E,ee,oe,re){if(E.visible===!1)return;if(E.layers.test(ee.layers)){if(E.isGroup)oe=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(ee);else if(E.isLight)A.pushLight(E),E.castShadow&&A.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||se.intersectsSprite(E)){re&&ae.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Pe);let Oe=_e.update(E),Ie=E.material;Ie.visible&&M.push(E,Oe,Ie,oe,ae.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||se.intersectsObject(E))){let Oe=_e.update(E),Ie=E.material;if(re&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ae.copy(E.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),ae.copy(Oe.boundingSphere.center)),ae.applyMatrix4(E.matrixWorld).applyMatrix4(Pe)),Array.isArray(Ie)){let ke=Oe.groups;for(let He=0,$e=ke.length;He<$e;He++){let tt=ke[He],We=Ie[tt.materialIndex];We&&We.visible&&M.push(E,Oe,We,oe,ae.z,tt)}}else Ie.visible&&M.push(E,Oe,Ie,oe,ae.z,null)}}let Re=E.children;for(let Oe=0,Ie=Re.length;Oe<Ie;Oe++)bh(Re[Oe],ee,oe,re)}function Rp(E,ee,oe,re){let{opaque:ie,transmissive:Re,transparent:Oe}=E;A.setupLightsView(oe),de===!0&&xe.setGlobalState(w.clippingPlanes,oe),re&&ce.viewport(Y.copy(re)),ie.length>0&&ll(ie,ee,oe),Re.length>0&&ll(Re,ee,oe),Oe.length>0&&ll(Oe,ee,oe),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Ip(E,ee,oe,re){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[re.id]===void 0){let We=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[re.id]=new In(1,1,{generateMipmaps:!0,type:We?Ii:_n,minFilter:Er,samples:Math.max(4,me.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace})}let Re=A.state.transmissionRenderTarget[re.id],Oe=re.viewport||Y;Re.setSize(Oe.z*w.transmissionResolutionScale,Oe.w*w.transmissionResolutionScale);let Ie=w.getRenderTarget(),ke=w.getActiveCubeFace(),He=w.getActiveMipmapLevel();w.setRenderTarget(Re),w.getClearColor(z),F=w.getClearAlpha(),F<1&&w.setClearColor(16777215,.5),w.clear(),le&&Ne.render(oe);let $e=w.toneMapping;w.toneMapping=hi;let tt=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),A.setupLightsView(re),de===!0&&xe.setGlobalState(w.clippingPlanes,re),ll(E,oe,re),X.updateMultisampleRenderTarget(Re),X.updateRenderTargetMipmap(Re),te.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let ut=0,kt=ee.length;ut<kt;ut++){let Bt=ee[ut],{object:ht,geometry:ln,material:Ve,group:En}=Bt;if(Ve.side===wt&&ht.layers.test(re.layers)){let at=Ve.side;Ve.side=Wt,Ve.needsUpdate=!0,Dp(ht,oe,re,ln,Ve,En),Ve.side=at,Ve.needsUpdate=!0,We=!0}}We===!0&&(X.updateMultisampleRenderTarget(Re),X.updateRenderTargetMipmap(Re))}w.setRenderTarget(Ie,ke,He),w.setClearColor(z,F),tt!==void 0&&(re.viewport=tt),w.toneMapping=$e}function ll(E,ee,oe){let re=ee.isScene===!0?ee.overrideMaterial:null;for(let ie=0,Re=E.length;ie<Re;ie++){let Oe=E[ie],{object:Ie,geometry:ke,group:He}=Oe,$e=Oe.material;$e.allowOverride===!0&&re!==null&&($e=re),Ie.layers.test(oe.layers)&&Dp(Ie,ee,oe,ke,$e,He)}}function Dp(E,ee,oe,re,ie,Re){E.onBeforeRender(w,ee,oe,re,ie,Re),E.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),ie.onBeforeRender(w,ee,oe,re,E,Re),ie.transparent===!0&&ie.side===wt&&ie.forceSinglePass===!1?(ie.side=Wt,ie.needsUpdate=!0,w.renderBufferDirect(oe,ee,re,ie,E,Re),ie.side=Zi,ie.needsUpdate=!0,w.renderBufferDirect(oe,ee,re,ie,E,Re),ie.side=wt):w.renderBufferDirect(oe,ee,re,ie,E,Re),E.onAfterRender(w,ee,oe,re,ie,Re)}function cl(E,ee,oe){ee.isScene!==!0&&(ee=he);let re=T.get(E),ie=A.state.lights,Re=A.state.shadowsArray,Oe=ie.state.version,Ie=pe.getParameters(E,ie.state,Re,ee,oe),ke=pe.getProgramCacheKey(Ie),He=re.programs;re.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?ee.environment:null,re.fog=ee.fog;let $e=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;re.envMap=ne.get(E.envMap||re.environment,$e),re.envMapRotation=re.environment!==null&&E.envMap===null?ee.environmentRotation:E.envMapRotation,He===void 0&&(E.addEventListener("dispose",ct),He=new Map,re.programs=He);let tt=He.get(ke);if(tt!==void 0){if(re.currentProgram===tt&&re.lightsStateVersion===Oe)return Np(E,Ie),tt}else Ie.uniforms=pe.getUniforms(E),E.onBeforeCompile(Ie,w),tt=pe.acquireProgram(Ie,ke),He.set(ke,tt),re.uniforms=Ie.uniforms;let We=re.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(We.clippingPlanes=xe.uniform),Np(E,Ie),re.needsLights=B1(E),re.lightsStateVersion=Oe,re.needsLights&&(We.ambientLightColor.value=ie.state.ambient,We.lightProbe.value=ie.state.probe,We.directionalLights.value=ie.state.directional,We.directionalLightShadows.value=ie.state.directionalShadow,We.spotLights.value=ie.state.spot,We.spotLightShadows.value=ie.state.spotShadow,We.rectAreaLights.value=ie.state.rectArea,We.ltc_1.value=ie.state.rectAreaLTC1,We.ltc_2.value=ie.state.rectAreaLTC2,We.pointLights.value=ie.state.point,We.pointLightShadows.value=ie.state.pointShadow,We.hemisphereLights.value=ie.state.hemi,We.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,We.spotLightMatrix.value=ie.state.spotLightMatrix,We.spotLightMap.value=ie.state.spotLightMap,We.pointShadowMatrix.value=ie.state.pointShadowMatrix),re.currentProgram=tt,re.uniformsList=null,tt}function Lp(E){if(E.uniformsList===null){let ee=E.currentProgram.getUniforms();E.uniformsList=no.seqWithValue(ee.seq,E.uniforms)}return E.uniformsList}function Np(E,ee){let oe=T.get(E);oe.outputColorSpace=ee.outputColorSpace,oe.batching=ee.batching,oe.batchingColor=ee.batchingColor,oe.instancing=ee.instancing,oe.instancingColor=ee.instancingColor,oe.instancingMorph=ee.instancingMorph,oe.skinning=ee.skinning,oe.morphTargets=ee.morphTargets,oe.morphNormals=ee.morphNormals,oe.morphColors=ee.morphColors,oe.morphTargetsCount=ee.morphTargetsCount,oe.numClippingPlanes=ee.numClippingPlanes,oe.numIntersection=ee.numClipIntersection,oe.vertexAlphas=ee.vertexAlphas,oe.vertexTangents=ee.vertexTangents,oe.toneMapping=ee.toneMapping}function U1(E,ee,oe,re,ie){ee.isScene!==!0&&(ee=he),X.resetTextureUnits();let Re=ee.fog,Oe=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?ee.environment:null,Ie=G===null?w.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:qr,ke=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,He=ne.get(re.envMap||Oe,ke),$e=re.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,tt=!!oe.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),We=!!oe.morphAttributes.position,ut=!!oe.morphAttributes.normal,kt=!!oe.morphAttributes.color,Bt=hi;re.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Bt=w.toneMapping);let ht=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,ln=ht!==void 0?ht.length:0,Ve=T.get(re),En=A.state.lights;if(de===!0&&(ve===!0||E!==U)){let Zt=E===U&&re.id===Z;xe.setState(re,E,Zt)}let at=!1;re.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==En.state.version||Ve.outputColorSpace!==Ie||ie.isBatchedMesh&&Ve.batching===!1||!ie.isBatchedMesh&&Ve.batching===!0||ie.isBatchedMesh&&Ve.batchingColor===!0&&ie.colorTexture===null||ie.isBatchedMesh&&Ve.batchingColor===!1&&ie.colorTexture!==null||ie.isInstancedMesh&&Ve.instancing===!1||!ie.isInstancedMesh&&Ve.instancing===!0||ie.isSkinnedMesh&&Ve.skinning===!1||!ie.isSkinnedMesh&&Ve.skinning===!0||ie.isInstancedMesh&&Ve.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Ve.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&Ve.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&Ve.instancingMorph===!1&&ie.morphTexture!==null||Ve.envMap!==He||re.fog===!0&&Ve.fog!==Re||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==xe.numPlanes||Ve.numIntersection!==xe.numIntersection)||Ve.vertexAlphas!==$e||Ve.vertexTangents!==tt||Ve.morphTargets!==We||Ve.morphNormals!==ut||Ve.morphColors!==kt||Ve.toneMapping!==Bt||Ve.morphTargetsCount!==ln)&&(at=!0):(at=!0,Ve.__version=re.version);let ii=Ve.currentProgram;at===!0&&(ii=cl(re,ee,ie));let Si=!1,Fr=!1,bs=!1,pt=ii.getUniforms(),nn=Ve.uniforms;if(ce.useProgram(ii.program)&&(Si=!0,Fr=!0,bs=!0),re.id!==Z&&(Z=re.id,Fr=!0),Si||U!==E){ce.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),pt.setValue(O,"projectionMatrix",E.projectionMatrix),pt.setValue(O,"viewMatrix",E.matrixWorldInverse);let dr=pt.map.cameraPosition;dr!==void 0&&dr.setValue(O,Se.setFromMatrixPosition(E.matrixWorld)),me.logarithmicDepthBuffer&&pt.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&pt.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),U!==E&&(U=E,Fr=!0,bs=!0)}if(Ve.needsLights&&(En.state.directionalShadowMap.length>0&&pt.setValue(O,"directionalShadowMap",En.state.directionalShadowMap,X),En.state.spotShadowMap.length>0&&pt.setValue(O,"spotShadowMap",En.state.spotShadowMap,X),En.state.pointShadowMap.length>0&&pt.setValue(O,"pointShadowMap",En.state.pointShadowMap,X)),ie.isSkinnedMesh){pt.setOptional(O,ie,"bindMatrix"),pt.setOptional(O,ie,"bindMatrixInverse");let Zt=ie.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),pt.setValue(O,"boneTexture",Zt.boneTexture,X))}ie.isBatchedMesh&&(pt.setOptional(O,ie,"batchingTexture"),pt.setValue(O,"batchingTexture",ie._matricesTexture,X),pt.setOptional(O,ie,"batchingIdTexture"),pt.setValue(O,"batchingIdTexture",ie._indirectTexture,X),pt.setOptional(O,ie,"batchingColorTexture"),ie._colorsTexture!==null&&pt.setValue(O,"batchingColorTexture",ie._colorsTexture,X));let fr=oe.morphAttributes;if((fr.position!==void 0||fr.normal!==void 0||fr.color!==void 0)&&Ee.update(ie,oe,ii),(Fr||Ve.receiveShadow!==ie.receiveShadow)&&(Ve.receiveShadow=ie.receiveShadow,pt.setValue(O,"receiveShadow",ie.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&ee.environment!==null&&(nn.envMapIntensity.value=ee.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=qw()),Fr&&(pt.setValue(O,"toneMappingExposure",w.toneMappingExposure),Ve.needsLights&&F1(nn,bs),Re&&re.fog===!0&&Ae.refreshFogUniforms(nn,Re),Ae.refreshMaterialUniforms(nn,re,H,W,A.state.transmissionRenderTarget[E.id]),no.upload(O,Lp(Ve),nn,X)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(no.upload(O,Lp(Ve),nn,X),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&pt.setValue(O,"center",ie.center),pt.setValue(O,"modelViewMatrix",ie.modelViewMatrix),pt.setValue(O,"normalMatrix",ie.normalMatrix),pt.setValue(O,"modelMatrix",ie.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){let Zt=re.uniformsGroups;for(let dr=0,Ss=Zt.length;dr<Ss;dr++){let Op=Zt[dr];Fe.update(Op,ii),Fe.bind(Op,ii)}}return ii}function F1(E,ee){E.ambientLightColor.needsUpdate=ee,E.lightProbe.needsUpdate=ee,E.directionalLights.needsUpdate=ee,E.directionalLightShadows.needsUpdate=ee,E.pointLights.needsUpdate=ee,E.pointLightShadows.needsUpdate=ee,E.spotLights.needsUpdate=ee,E.spotLightShadows.needsUpdate=ee,E.rectAreaLights.needsUpdate=ee,E.hemisphereLights.needsUpdate=ee}function B1(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(E,ee,oe){let re=T.get(E);re.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),T.get(E.texture).__webglTexture=ee,T.get(E.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:oe,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,ee){let oe=T.get(E);oe.__webglFramebuffer=ee,oe.__useDefaultFramebuffer=ee===void 0};let z1=O.createFramebuffer();this.setRenderTarget=function(E,ee=0,oe=0){G=E,C=ee,B=oe;let re=null,ie=!1,Re=!1;if(E){let Ie=T.get(E);if(Ie.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(O.FRAMEBUFFER,Ie.__webglFramebuffer),Y.copy(E.viewport),V.copy(E.scissor),q=E.scissorTest,ce.viewport(Y),ce.scissor(V),ce.setScissorTest(q),Z=-1;return}else if(Ie.__webglFramebuffer===void 0)X.setupRenderTarget(E);else if(Ie.__hasExternalTextures)X.rebindTextures(E,T.get(E.texture).__webglTexture,T.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let $e=E.depthTexture;if(Ie.__boundDepthTexture!==$e){if($e!==null&&T.has($e)&&(E.width!==$e.image.width||E.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(E)}}let ke=E.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Re=!0);let He=T.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(He[ee])?re=He[ee][oe]:re=He[ee],ie=!0):E.samples>0&&X.useMultisampledRTT(E)===!1?re=T.get(E).__webglMultisampledFramebuffer:Array.isArray(He)?re=He[oe]:re=He,Y.copy(E.viewport),V.copy(E.scissor),q=E.scissorTest}else Y.copy(I).multiplyScalar(H).floor(),V.copy(N).multiplyScalar(H).floor(),q=j;if(oe!==0&&(re=z1),ce.bindFramebuffer(O.FRAMEBUFFER,re)&&ce.drawBuffers(E,re),ce.viewport(Y),ce.scissor(V),ce.setScissorTest(q),ie){let Ie=T.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie.__webglTexture,oe)}else if(Re){let Ie=ee;for(let ke=0;ke<E.textures.length;ke++){let He=T.get(E.textures[ke]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+ke,He.__webglTexture,oe,Ie)}}else if(E!==null&&oe!==0){let Ie=T.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ie.__webglTexture,oe)}Z=-1},this.readRenderTargetPixels=function(E,ee,oe,re,ie,Re,Oe,Ie=0){if(!(E&&E.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=T.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Oe!==void 0&&(ke=ke[Oe]),ke){ce.bindFramebuffer(O.FRAMEBUFFER,ke);try{let He=E.textures[Ie],$e=He.format,tt=He.type;if(E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ie),!me.textureFormatReadable($e)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!me.textureTypeReadable(tt)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ee>=0&&ee<=E.width-re&&oe>=0&&oe<=E.height-ie&&O.readPixels(ee,oe,re,ie,Te.convert($e),Te.convert(tt),Re)}finally{let He=G!==null?T.get(G).__webglFramebuffer:null;ce.bindFramebuffer(O.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(E,ee,oe,re,ie,Re,Oe,Ie=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=T.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Oe!==void 0&&(ke=ke[Oe]),ke)if(ee>=0&&ee<=E.width-re&&oe>=0&&oe<=E.height-ie){ce.bindFramebuffer(O.FRAMEBUFFER,ke);let He=E.textures[Ie],$e=He.format,tt=He.type;if(E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ie),!me.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!me.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,We),O.bufferData(O.PIXEL_PACK_BUFFER,Re.byteLength,O.STREAM_READ),O.readPixels(ee,oe,re,ie,Te.convert($e),Te.convert(tt),0);let ut=G!==null?T.get(G).__webglFramebuffer:null;ce.bindFramebuffer(O.FRAMEBUFFER,ut);let kt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Zm(O,kt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,We),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Re),O.deleteBuffer(We),O.deleteSync(kt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,ee=null,oe=0){let re=Math.pow(2,-oe),ie=Math.floor(E.image.width*re),Re=Math.floor(E.image.height*re),Oe=ee!==null?ee.x:0,Ie=ee!==null?ee.y:0;X.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,oe,0,0,Oe,Ie,ie,Re),ce.unbindTexture()};let k1=O.createFramebuffer(),V1=O.createFramebuffer();this.copyTextureToTexture=function(E,ee,oe=null,re=null,ie=0,Re=0){let Oe,Ie,ke,He,$e,tt,We,ut,kt,Bt=E.isCompressedTexture?E.mipmaps[Re]:E.image;if(oe!==null)Oe=oe.max.x-oe.min.x,Ie=oe.max.y-oe.min.y,ke=oe.isBox3?oe.max.z-oe.min.z:1,He=oe.min.x,$e=oe.min.y,tt=oe.isBox3?oe.min.z:0;else{let nn=Math.pow(2,-ie);Oe=Math.floor(Bt.width*nn),Ie=Math.floor(Bt.height*nn),E.isDataArrayTexture?ke=Bt.depth:E.isData3DTexture?ke=Math.floor(Bt.depth*nn):ke=1,He=0,$e=0,tt=0}re!==null?(We=re.x,ut=re.y,kt=re.z):(We=0,ut=0,kt=0);let ht=Te.convert(ee.format),ln=Te.convert(ee.type),Ve;ee.isData3DTexture?(X.setTexture3D(ee,0),Ve=O.TEXTURE_3D):ee.isDataArrayTexture||ee.isCompressedArrayTexture?(X.setTexture2DArray(ee,0),Ve=O.TEXTURE_2D_ARRAY):(X.setTexture2D(ee,0),Ve=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,ee.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,ee.unpackAlignment);let En=O.getParameter(O.UNPACK_ROW_LENGTH),at=O.getParameter(O.UNPACK_IMAGE_HEIGHT),ii=O.getParameter(O.UNPACK_SKIP_PIXELS),Si=O.getParameter(O.UNPACK_SKIP_ROWS),Fr=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Bt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Bt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,He),O.pixelStorei(O.UNPACK_SKIP_ROWS,$e),O.pixelStorei(O.UNPACK_SKIP_IMAGES,tt);let bs=E.isDataArrayTexture||E.isData3DTexture,pt=ee.isDataArrayTexture||ee.isData3DTexture;if(E.isDepthTexture){let nn=T.get(E),fr=T.get(ee),Zt=T.get(nn.__renderTarget),dr=T.get(fr.__renderTarget);ce.bindFramebuffer(O.READ_FRAMEBUFFER,Zt.__webglFramebuffer),ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,dr.__webglFramebuffer);for(let Ss=0;Ss<ke;Ss++)bs&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,T.get(E).__webglTexture,ie,tt+Ss),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,T.get(ee).__webglTexture,Re,kt+Ss)),O.blitFramebuffer(He,$e,Oe,Ie,We,ut,Oe,Ie,O.DEPTH_BUFFER_BIT,O.NEAREST);ce.bindFramebuffer(O.READ_FRAMEBUFFER,null),ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(ie!==0||E.isRenderTargetTexture||T.has(E)){let nn=T.get(E),fr=T.get(ee);ce.bindFramebuffer(O.READ_FRAMEBUFFER,k1),ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,V1);for(let Zt=0;Zt<ke;Zt++)bs?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,nn.__webglTexture,ie,tt+Zt):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,nn.__webglTexture,ie),pt?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,fr.__webglTexture,Re,kt+Zt):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,fr.__webglTexture,Re),ie!==0?O.blitFramebuffer(He,$e,Oe,Ie,We,ut,Oe,Ie,O.COLOR_BUFFER_BIT,O.NEAREST):pt?O.copyTexSubImage3D(Ve,Re,We,ut,kt+Zt,He,$e,Oe,Ie):O.copyTexSubImage2D(Ve,Re,We,ut,He,$e,Oe,Ie);ce.bindFramebuffer(O.READ_FRAMEBUFFER,null),ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else pt?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(Ve,Re,We,ut,kt,Oe,Ie,ke,ht,ln,Bt.data):ee.isCompressedArrayTexture?O.compressedTexSubImage3D(Ve,Re,We,ut,kt,Oe,Ie,ke,ht,Bt.data):O.texSubImage3D(Ve,Re,We,ut,kt,Oe,Ie,ke,ht,ln,Bt):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Re,We,ut,Oe,Ie,ht,ln,Bt.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Re,We,ut,Bt.width,Bt.height,ht,Bt.data):O.texSubImage2D(O.TEXTURE_2D,Re,We,ut,Oe,Ie,ht,ln,Bt);O.pixelStorei(O.UNPACK_ROW_LENGTH,En),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,at),O.pixelStorei(O.UNPACK_SKIP_PIXELS,ii),O.pixelStorei(O.UNPACK_SKIP_ROWS,Si),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Fr),Re===0&&ee.generateMipmaps&&O.generateMipmap(Ve),ce.unbindTexture()},this.initRenderTarget=function(E){T.get(E).__webglFramebuffer===void 0&&X.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?X.setTextureCube(E,0):E.isData3DTexture?X.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?X.setTexture2DArray(E,0):X.setTexture2D(E,0),ce.unbindTexture()},this.resetState=function(){C=0,B=0,G=null,ce.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var Ma=new k;function Jn(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Ma.copy(e),Ma[i]=0,Ma.normalize();let c=.5*o/(o+a),h=1-Ma.angleTo(n)/l;return Math.sign(Ma[t])===1?h*c:a/(o+a)+c+c*(1-h)}var $n=class n extends Ut{constructor(e=1,t=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new k,c=new k,h=new k(e,t,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,v=new k,g=.5/o;for(let p=0,x=0;p<u.length;p+=3,x+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*s,u[p+1]=h.y*Math.sign(l.y)+c.y*s,u[p+2]=h.z*Math.sign(l.z)+c.z*s,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:v.set(1,0,0),d[x+0]=Jn(v,c,"z","y",s,i),d[x+1]=1-Jn(v,c,"y","z",s,t);break;case 1:v.set(-1,0,0),d[x+0]=1-Jn(v,c,"z","y",s,i),d[x+1]=1-Jn(v,c,"y","z",s,t);break;case 2:v.set(0,1,0),d[x+0]=1-Jn(v,c,"x","z",s,e),d[x+1]=Jn(v,c,"z","x",s,i);break;case 3:v.set(0,-1,0),d[x+0]=1-Jn(v,c,"x","z",s,e),d[x+1]=1-Jn(v,c,"z","x",s,i);break;case 4:v.set(0,0,1),d[x+0]=1-Jn(v,c,"x","y",s,e),d[x+1]=1-Jn(v,c,"y","x",s,t);break;case 5:v.set(0,0,-1),d[x+0]=Jn(v,c,"x","y",s,e),d[x+1]=1-Jn(v,c,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var Ta=Math.PI,Eu=Ta/2,Ca=(n,e,t,i=0)=>new mt({color:n,metalness:e,roughness:t,emissive:i}),pi=Ca(15857407,.73,.26),Aa=Ca(11321296,.59,.37),so=Ca(2111305,.38,.22),Ir=Ca(10740986,.26,.27,2573134),Cu=Ca(5277860,.46,.19,398106);function I0(n,e,t=0,i=0,r=0,s=0,o=0,a=0){return e.position.set(t,i,r),e.rotation.set(s,o,a),n.add(e),e}var Ea=(n,...e)=>I0(n,new nt,...e),yn=(n,e,t,...i)=>I0(n,new Ge(t,e),...i),Jf=(n,e,t,i,r,s,...o)=>yn(n,e,new $n(t,i,r,2,s),...o),D0=(n,e,t,...i)=>yn(n,e,new Pt(t,18,12),...i),Rr=(n,e,t,i,...r)=>yn(n,e,new Rt(t,i,10,54),...r),wa=(n,e,t,i,...r)=>yn(n,e,new Ct(t,t,i,28),...r);function jw(n){n.rotation.set(.2,.04,-.286),yn(n,Cu,new Pt(.728,44,28)),Rr(n,pi,.738,.06);for(let e of[-1,1])Rr(n,pi,.739,.047,0,0,0,0,e*1.091),Rr(n,Aa,.604,.044,0,e*.428,0,Eu);Rr(n,Ir,.788,.061,0,0,0,Eu)}function Yw(n){n.rotation.set(.33,-.162,-.04),n.scale.y=1.082;let e=new $n(.511,.63,.16,2,.075),t=new $n(.394,.508,.091,2,.043);for(let i=-1;i<=1;i++){let r=Ea(n,i*.572,0,Math.abs(i)*.156,0,-i*.494);for(let s of[-1,1])yn(r,pi,e,0,s*.364,0),yn(r,i===0?Ir:Cu,t,0,s*.364,.067)}}function Zw(n){n.rotation.set(.493,Ta/4,0);let e=new $n(1.216,.168,1.216,3,.081);for(let t of[-1,0,1])yn(n,t===0?Ir:pi,e,0,t*.422,0),Jf(n,so,1.126,.096,1.126,.045,0,t*.422-.092,0)}function Jw(n){n.rotation.set(.163,-.174,-.025);let e=Ea(n,0,0,0,0,0,Ta/4);wa(e,pi,.106,.423,0,-.722,0),wa(e,Aa,.145,.496,0,-1.153,0),wa(e,so,.148,.114,0,-.995,0),wa(e,Ir,.152,.094,0,-.895,0),D0(e,pi,.146,0,-1.395,0),Rr(n,Aa,.559,.105,0,0,-.085),Rr(n,pi,.553,.107,0,0,.02),Rr(n,so,.457,.039,0,0,.012),yn(n,Cu,new Pt(.446,36,22)).scale.z=.151,yn(n,Ir,new Rt(.311,.039,8,18,.979),0,0,.061,0,0,1.835)}function $w(n){n.rotation.set(.135,-.167,.058);let e=new Pt(.223,24,16),t=new Pt(.083,14,10);for(let i of[-1,1]){let r=Ea(n,0,0,0,0,0,i===1?0:Ta);yn(r,pi,new Rt(.294,.079,9,26,Ta),.401,.294,0,0,0,-Eu),wa(r,pi,.079,.426,.196,0,0,0,0,Eu);for(let s=0;s<3;s++)yn(r,Ir,t,.361-s*.229,.588,0)}for(let i=-1;i<=1;i++){let r=Ea(n,.557*i,-.588*i,.058);yn(r,pi,e).scale.z=.68,Rr(r,so,.126,.032,0,0,.12),D0(r,i?Ir:Cu,.106,0,0,.111)}}function Kw(n){n.rotation.set(.153,-.239,-.052),n.scale.y=1.134,Jf(n,Aa,1.65,1.212,.249,.118,0,0,-.053),Jf(n,so,1.59,1.151,.145,.071,0,0,.047);function e(t,i,r){let s=new Mt(i.map(o=>new ye(...o)));yn(n,t,new sn(s,{depth:.03,bevelSegments:3,bevelSize:.034,bevelThickness:.035}),0,0,r)}e(Aa,[[-.749,.335],[0,-.345],[.749,.335],[.749,-.469],[.702,-.529],[-.702,-.529],[-.749,-.469]],.119),e(Ir,[[-.739,-.488],[-.248,-.035],[.248,-.035],[.739,-.488],[.704,-.526],[-.704,-.526]],.158),e(so,[[-.753,.446],[-.681,.51],[.681,.51],[.753,.446],[.06,-.27],[-.06,-.27]],.204),e(pi,[[-.751,.492],[-.693,.543],[.693,.543],[.751,.492],[.054,-.156],[-.054,-.156]],.246)}var Qw=[jw,Yw,Zw,Jw,$w,Kw];function L0(n){let e=new nt,t=Ea(e);Qw[n](t);let i=new Kt().setFromObject(t,!0),r=i.getSize(new k),s=1.68/Math.max(r.x,r.y);return t.position.copy(i.getCenter(new k)).multiplyScalar(-s),t.scale.multiplyScalar(s),e}var is=(n,e,t)=>Math.max(e,Math.min(t,n)),N0=n=>document.querySelector(n);function O0(n,e,t,i,r){let s=new fn,o=new Nt(51,1,.1,1e4),a=new Jr,l=new vn().load("panorama.webp",r,void 0,()=>{B.classList.add("names-only"),N()});l.colorSpace=Lt,l.anisotropy=4;let c=new vn().load("screens/spot.webp",r);c.colorSpace=Lt,c.anisotropy=4;let hushTile=new vn().load("studies/hush/villa-cast.webp",r);hushTile.colorSpace=Lt,hushTile.anisotropy=4;let h=new Ut(1,1,.055),u=[];for(let $ of n){let te=window.exhibition.catalog.indexOf($);u.push($.id==="hush-granny"?-8:$.id==="spot"?-4:te%16/16,1-Math.floor(te/16)/11)}h.setAttribute("atlas",new Ci(new Float32Array(u),2).setUsage(tr));let f=new ft({uniforms:{hush:{value:hushTile},spot:{value:c},art:{value:l},unfurl:{value:1}},vertexShader:`
 attribute vec2 atlas;
 varying vec2 vUV,loc;
 varying float face,hot,side;
 void main(){
  loc=uv;face=normal.z;hot=instanceColor.r;
  vUV=atlas+vec2((2.+uv.x*236.)/3840.,(-156.+uv.y*154.)/1738.);
  gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
  side=abs(gl_Position.x/gl_Position.w);
 }`,fragmentShader:`
 uniform sampler2D spot,art,hush;uniform float unfurl;
 varying vec2 vUV,loc;varying float face,hot,side;
 void main(){
  vec2 p=abs(loc-.5);
  float edge=max(p.x,p.y);
  vec3 c=vUV.x < -7.?texture2D(hush,loc).rgb:vUV.x < -3.?texture2D(spot,loc).rgb:texture2D(art,vUV).rgb;
  float bevel=smoothstep(.478,.5,edge);
  c=mix(c*(.79+.27*hot),vec3(.14,.18,.24)+vec3(.47,.64,.83)*hot,bevel);
  if(face<.5)c=vec3(.066,.113,.16)+vec3(.24,.34,.44)*hot;
  float wave=1.25*unfurl-side;
  float edgeLight=exp(-abs(.13-wave)*20.);
  c+=vec3(.41,.68,1.)*(edgeLight*(.32+bevel)+.29*hot*bevel);
  gl_FragColor=vec4(c,smoothstep(-.04,.19,wave));
  #include <colorspace_fragment>
 }`}),d=new ci(h,f,n.length);d.frustumCulled=!1,d.instanceMatrix.setUsage(tr);let m=new _t;for(let $=0;$<n.length;$++)d.setColorAt($,new Xe(0,0,0));let v=new Ge(new zt(1,1),new Qt({color:264467,transparent:!0,opacity:.24,depthWrite:!1,depthTest:!1}));v.renderOrder=-5,d.renderOrder=4,f.transparent=!0,s.add(v,d);let g=[],p=-1,x=-1,b,M=!1,A=1,S=0,y=0,_=0,w=0,L=1,C=1,B=N0("#mini"),G=!1,Z=!0,U,Y,V,q,z,F,J,W,H,P,D=0,I=$=>{$!==x&&(x=$,t(g[$]),r(),e.toggleAttribute("data-hit",$>=0))};function N(){G=!0,B.hidden=!M,B.innerHTML="";for(let $ of g){let te=document.createElement("button");te.title=n[$].title,te.setAttribute("aria-label",te.title),B.classList.contains("names-only")&&(te.textContent=te.title);let me=window.exhibition.catalog.indexOf(n[$]);te.style.backgroundPosition=me%16*100/15+"% "+Math.floor(me/16)*10+"%",n[$].id==="hush-granny"&&(te.style.background="center/cover url(studies/hush/villa-cast.webp)"),n[$].id==="spot"&&(te.style.background="center/cover url(screens/spot.webp)"),te.onclick=()=>i($),B.append(te)}}let j=()=>{A=L=1,_=w=S=y=0,r(),I(-1)};function se($){g=$,d.count=$.length,j(),Z=!0,t(),$.forEach((te,me)=>h.attributes.atlas.setXY(me,u[2*te],u[2*te+1])),h.attributes.atlas.needsUpdate=!0,G&&N()}function de(){P=e.clientWidth,H=e.clientHeight;let $=P<=760,te=$?61:78,me=$?153:155,ce=P*($?.96:.943),R=Math.max(140,H-te-me);F=(me-te)*.5,z=H*.5/Math.tan(o.fov*Math.PI/360),o.aspect=P/H,o.position.z=z,o.far=z*30,o.updateProjectionMatrix(),o.updateMatrixWorld(),v.scale.set(P*3,H*3,1),v.position.z=-z;let T=g.length,X=0;for(let ne=1;ne<=Math.max(1,T);ne++){let ue=Math.max(1,Math.ceil(T/ne)),K=Math.min(ce/ne,R*1.53/ue);K>X&&(X=K,U=ne,Y=ue)}q=Math.min(ce/U,R/Y*1.64,P*.8,555),V=Math.min(R/Y,q/1.42),J=q*U,W=V*Y,Z=!1}let ve=()=>{S=is(S,-J*(A-1)*.51,J*(A-1)*.51),y=is(y,-W*(A-1)*.51,W*(A-1)*.51)},Pe=($,te=P/2,me=H/2-F)=>{if(!M)return;let ce=A;A=is(A*$,1,5),S=(S-(te-P/2))*A/ce+te-P/2,y=(y-(H/2-me-F))*A/ce+H/2-me-F,ve(),I(-1),r()},Se=($,te)=>!M||G||!g.length?-1:(a.setFromCamera({x:$/P*2-1,y:1-te/H*2},o),a.intersectObject(d,!1)[0]?.instanceId??-1),ae=new Map,he=0,le=()=>{let[$,te]=ae.values();return Math.hypot($.x-te.x,$.y-te.y)};e.addEventListener("pointerdown",$=>{if(M){if(e.setPointerCapture($.pointerId),ae.set($.pointerId,{x:$.clientX,y:$.clientY}),ae.size>1){b=null,he=le();return}b={x:$.clientX,y:$.clientY,dx:S,dy:y,id:Se($.clientX,$.clientY)}}}),e.addEventListener("pointermove",$=>{if(!M)return;let{clientX:te,clientY:me}=$;if(ae.has($.pointerId)&&ae.set($.pointerId,{x:te,y:me}),ae.size>1){let ce=le();Pe(ce/Math.max(he,1),te,me),he=ce;return}b&&Math.hypot(te-b.x,me-b.y)>6?(S=b.dx+(te-b.x),y=b.dy-(me-b.y),ve(),r(),I(-1)):I(Se(te,me))}),e.addEventListener("pointerup",$=>{ae.delete($.pointerId),M&&b&&Math.hypot($.clientX-b.x,$.clientY-b.y)<7&&b.id>=0&&i(g[b.id]),b=null}),e.addEventListener("pointercancel",$=>{ae.delete($.pointerId),b=null}),e.addEventListener("pointerleave",()=>{M&&I(-1)});let be=new Float32Array(n.length);return{render:($,te)=>{if(!M||G)return;(Z||P!==e.clientWidth||H!==e.clientHeight)&&de();let me=te?1:.18;L+=(A-L)*me,_+=(S-_)*me,w+=(y-w)*me,C=te?1:is((performance.now()-D)/900,0,1),f.uniforms.unfurl.value=C;for(let ce=0;ce<g.length;ce++){let R=ce%U,T=Math.floor(ce/U),X=Math.min(U,g.length-T*U),ne=(R-(X-1)/2)*q,ue=(.5*(Y-1)-T)*V,K=2*ne/J;be[ce]+=((ce===x?1:0)-be[ce])*(te?1:.21);let _e=be[ce],pe=1-(1-C)**3*(.36+.58*Math.abs(K)),Ae=z*(.18*K*K-.07+_e*.066),Ue=-.46*K,ge=1-Ae/z;m.position.set((ne*L*pe+_)*ge,(ue*L*(.918+.074*K*K)*pe+F+w)*ge,Ae-z*.14*(1-pe)),m.rotation.set(0,Ue*(1-_e),0);let xe=L*(1+.32*_e)*pe*ge;m.scale.set(q*xe*(.942-.064*K*K),V*xe*(.831+.075*K*K),q*xe),m.updateMatrix(),d.setMatrixAt(ce,m.matrix),d.instanceColor.setX(ce,_e)}d.instanceMatrix.needsUpdate=!0,d.instanceColor.needsUpdate=!0,d.boundingSphere=null,$.clearDepth(),$.render(s,o)},magnify:Pe,reset:j,fill:se,showGrid:N,get active(){return M},save:()=>[A,S,y],restore:$=>{Array.isArray($)&&$.length===3&&$.every(Number.isFinite)&&(de(),[A,S,y]=$,A=is(A,1,5),ve(),L=A,_=S,w=y,C=1)},set active($){$&&!M&&(D=location.search?-2e3:performance.now()),M=$,B.hidden=!M||!G,b=null,ae.clear(),I(-1),r()},key($){if(!g.length)return;if(G){let me=Array.from(B.children),ce=me.indexOf(document.activeElement),R=getComputedStyle(B).gridTemplateColumns.split(" ").length,T=$==="ArrowDown"?R:$==="ArrowUp"?-R:$==="ArrowRight"?1:-1;if($==="Enter")return i(g[Math.max(0,ce)]);me[ce<0?0:is(ce+T,0,g.length-1)]?.focus();return}let te=$==="ArrowDown"?U:$==="ArrowUp"?-U:$==="ArrowRight"?1:-1;if($==="Enter")return i(g[x<0?0:x]);p=is(x<0?0:x+te,0,g.length-1),j(),I(p)}}}function U0(n,e,t){let i=new fn,r=new Pi(-1,1,1,-1,.1,100);r.position.z=66,i.environment=e,i.environmentIntensity=.7;let s=new On(16775405,2.9);s.position.set(-4,4,6);let o=new On(9095423,3.3);o.position.set(3,2,-3),i.add(s,o,new ua(16776436,1.1));let a=Array.from(document.querySelectorAll("#console button")),l=-1,c=a.map((h,u)=>{let f=L0(u);i.add(f);for(let d of["pointerenter","focus"])h.addEventListener(d,()=>{l=u,t()});for(let d of["pointerleave","blur"])h.addEventListener(d,()=>{l=-1,t()});return{b:h,g:f,k:0}});return(h,u)=>{if(N0("#console").hidden)return;let{clientWidth:f,clientHeight:d}=n.domElement;r.left=-f/2,r.right=f/2,r.top=d/2,r.bottom=-d/2,r.updateProjectionMatrix();for(let[m,{b:v,g}]of c.entries()){let p=v.getBoundingClientRect(),x=c[m].k+=((l===m?1:0)-c[m].k)*(u?1:.25);g.position.set(p.x+p.width*.5-f/2,d*.5-p.y-p.height*.5+2+x*4,0),g.rotation.y=.1*Math.sin(h*.7+m*1.34)+.38*x,g.rotation.z=-.13*x,g.scale.setScalar(Math.min(19,p.width*.357)*(1+.23*x))}n.clearDepth(),n.render(i,r)}}function B0(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new rt,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in s){let u=F0(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);let m=F0(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function F0(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new Et(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let v=h.getComponent(f,m);a.setComponent(f+u,m,v)}}else o.set(h.array,l);l+=h.count*t}return r!==void 0&&(a.gpuType=r),a}function Pu(n,e){if(!["pc","affogato","ocean","coastal","track","studio"].includes(n?.id))return;let t=new nt,i=new nt;t.add(i);let r=Math.PI,s=r*2,{sin:o,cos:a}=Math,l=(q,z=.18,F=.36,J={})=>new mt({color:q,metalness:z,roughness:F,...J}),c=q=>new Qt({color:q,toneMapped:!1}),h=l(1449002,.38),u=l(592658,.15,.55),f=l(14015978,.45,.25),d=l(6910592,.51),m=l(15118169,.46),v=l(16773580,.08),g=l(12922665),p=c(6023167),x=c(16414161),b=c(16770995),M=l(10545919,.08,.09,{transparent:!0,opacity:.145,depthWrite:!1,side:wt}),A=i;function S(q,z,F,J,W){let H=new Ge(q,z);return H.position.set(F,J,W),A.add(H),H}function y(q,z,F,J,W,H,P,D=0){if(!D)return S(new Ut(W,H,P),q,z,F,J);let I=Math.min(P*.23,D*.44),N=W*.5-I,j=H*.5-I,se=D-I,de=new Mt;de.moveTo(-N+se,-j),de.lineTo(N-se,-j),de.quadraticCurveTo(N,-j,N,-j+se),de.lineTo(N,j-se),de.quadraticCurveTo(N,j,N-se,j),de.lineTo(-N+se,j),de.quadraticCurveTo(-N,j,-N,j-se),de.lineTo(-N,-j+se),de.quadraticCurveTo(-N,-j,-N+se,-j);let ve=new sn(de,{depth:P-2*I,bevelSize:I,bevelThickness:I,bevelSegments:2,curveSegments:6});return ve.translate(0,0,I-P/2),S(ve,q,z,F,J)}let _=(q,z,F,J,W)=>S(new Pt(W,20,14),q,z,F,J);function w(q,z,F,J,W,H,P="y",D=W,I=48){let N=S(new Ct(W,D,H,I),q,z,F,J);return P==="z"&&(N.rotation.x=r/2),P==="x"&&(N.rotation.z=-r/2),N}function L(q,z,F,J,W,H,P="z"){let D=S(new Rt(W,H,7,52),q,z,F,J);return P==="y"&&(D.rotation.x=r/2),P==="x"&&(D.rotation.y=r/2),D}let C=q=>new k(...q);function B(q,z,F,J=!1){let W=new Ln(F.map(C),J);return S(new jn(W,J?180:Math.max(5,F.length*5),z,7,J),q,0,0,0)}function G(q,z,F,J,W,H,P){let D=A;A=new nt,D.add(A),A.position.set(q,z,F),A.rotation.set(J,W,H),P(),A=D}let Z=(q,z,F=0,J=0,W=0)=>S(new ui(z.map(([H,P])=>new ye(H,P)),64),q,F,J,W);function U(q,z,F,J){let W=new Mt(z.map(H=>new ye(...H)));return S(new sn(W,{depth:F,bevelEnabled:!1}),q,0,0,J-F*.5)}if(n.id==="studio"){i.rotation.set(.248,.505,-.055);let q=l(2696745,.06,.77);y(q,0,0,0,2.34,1.27,.74,.105),y(f,0,-.614,0,2.36,.135,.76,.055),y(f,0,.522,0,2.36,.27,.76,.053),U(f,[[-.46,.57],[-.21,.987],[.21,.987],[.46,.57]],.703,.038),y(u,0,1.008,0,.37,.04,.36);for(let z of[-.16,.16])y(f,z,1.034,0,.045,.021,.37);for(let[z,F,J]of[[-.768,-.044,.248],[.845,-.064,.209],[.556,.192,.103]]){w(h,z,.716,F,J,.116),w(f,z,.781,F,J*.93,.037),w(u,z,.804,F,J*.73,.013);for(let W=0;W<30;W++){let H=W*s/30;y(d,z+J*a(H),.724,F+J*o(H),.016,.08,.024).rotation.y=-H}w(z===.556?g:f,z,.822,F,J*.38,.03)}for(let z of[-1.19,1.19])L(f,z,.38,0,.107,.026);w(f,-.786,-.031,.389,.095,.091,"z"),y(f,-.86,.087,.456,.066,.326,.035,.031).rotation.z=.46,w(g,.906,.507,.388,.069,.024,"z"),y(u,.805,.17,.39,.222,.13,.045,.025),y(f,.802,.17,.414,.156,.072,.01),G(.053,-.045,.373,0,0,0,()=>{for(let[F,J,W,H]of[[.05,.558,.114,f],[.187,.528,.161,h],[.317,.52,.124,f],[.515,.531,.304,u],[.691,.52,.063,d],[.743,.537,.059,u]])w(H,0,0,F,J,W,"z"),L(H===u?d:f,0,0,F+W/2,J-.01,.013);for(let F=0;F<78;F++){let J=F*s/78;y(h,.532*a(J),.532*o(J),.515,.016,.022,.266).rotation.z=J,F%2===0&&(y(u,.52*a(J),.52*o(J),.318,.012,.012,F%4?.034:.072).rotation.z=J)}L(m,0,0,.775,.479,.008),L(d,0,0,.78,.39,.016),w(l(2245220,.36,.12),0,0,.782,.369,.027,"z");for(let F=0;F<9;F++){let J=F*s/9;y(F%2?u:h,.22*a(J),.22*o(J),.795+F*7e-4,.118,.218,.009).rotation.z=J+.54}w(u,0,0,.815,.138,.018,"z");let z=_(l(4885188,.23,.08,{transparent:!0,opacity:.29}),0,0,.81,.348);z.scale.z=.21,_(p,-.16,.155,.87,.043).scale.set(1.5,.52,.22),_(b,-.079,.171,.879,.017)})}if(n.id==="pc"){let z=function(F,J,W,H,P,D){G(F,J,W,H,P,0,()=>{y(q,0,0,-.046,D,D,.104,.043),w(h,0,0,.007,D*.467,.021,"z");for(let I=0;I<9;I++)G(0,0,.03,0,0,I*s/9,()=>{let N=_(I%3===0?x:p,D*.255,0,0,D*.175);N.scale.set(1,.358,.14),N.rotation.z=.466});L(p,0,0,.055,D*.433,.009),L(x,0,0,.05,D*.465,.006),w(f,0,0,.051,D*.11,.05,"z")})};i.rotation.set(.24,-.607,0);let q=l(15988223,.26,.25);y(d,0,0,-.485,1.78,2,.063),y(h,-.14,.3,-.417,1.29,1.1,.085);for(let F=0;F<10;F++)y(d,-.452,.04+F*.072,-.36,.413,.019,.032);for(let F of[-.982,.982])y(q,0,F,0,1.91,.09,1.11,.026);for(let F of[-.909,.909])for(let J of[-.505,.505]){y(f,F,0,J,.044,1.96,.044),y(h,F*.91,-1.07,J*.86,.178,.086,.144);for(let W of[-.984,.984])w(h,F,W,J+.061,.014,.025,"z")}y(f,0,-.787,0,1.79,.286,1.044);for(let F=0;F<10;F++)y(d,0,-.905+.026*F,.527,1.741,.01,.012);for(let F=0;F<3;F++)z(.815,.63-.5*F,0,0,r/2,.494),z(-.568+F*.535,-.547,0,-r/2,0,.526);z(-.649,.531,.195,0,0,.462),y(q,-.111,.873,.055,1.42,.12,.723);for(let F=0;F<3;F++)y(f,.172+F*.093,.5,-.182,.064,.547,.225),y(F%2?p:x,.172+F*.093,.5,-.061,.048,.528,.019);w(f,-.108,.498,-.13,.199,.451,"z"),w(h,-.108,.498,.104,.173,.028,"z"),L(x,-.108,.498,.129,.17,.012),L(p,-.108,.498,.13,.139,.005);for(let F of[-.034,.034])B(q,.029,[[-.112+F,.345,.035],[-.124+F,.192,.214],[.191+F,.211,.325],[.53+F,.478,.292],[.546+F,.822,.172]]);y(h,-.115,-.079,.105,1.42,.222,.54,.029),y(q,-.115,.049,.105,1.437,.044,.565),y(f,-.115,-.08,.389,1.322,.163,.025),y(x,-.115,.012,.406,1.312,.014,.012);for(let F=0;F<12;F++)y(d,.096+.038*F,-.081,.406,.015,.12,.021).rotation.z=-.44;for(let F=0;F<6;F++)B(q,.011,[[-.27+F*.024,-.043,.397],[-.27+F*.024,-.125,.505],[-.427+F*.024,-.646,.455]]);y(M,0,0,.544,1.8,1.9,.003);for(let F=0;F<16;F++)y(d,-.088,1.032,-.34+F*.043,1.333,.012,.014);L(p,.78,1.034,.25,.058,.01,"y")}if(n.id==="affogato"){i.rotation.set(.292,.056,0);let q=l(6037775,.01,.18),z=l(13395748,.05,.22),F=l(16772030,.01,.83);Z(v,[[0,-.85],[.5,-.85],[.96,-.714],[.97,-.681],[.48,-.778],[0,-.778]]),L(m,0,-.687,0,.939,.014,"y"),Z(M,[[0,-.774],[.514,-.774],[.538,-.714],[.685,.267],[.653,.271],[.498,-.693],[0,-.693]]),L(f,0,.272,0,.672,.013,"y"),L(f,0,-.735,0,.525,.014,"y"),Z(q,[[0,-.691],[.489,-.691],[.592,-.072],[0,-.072]]),L(z,0,-.077,0,.568,.026,"y"),B(M,.084,[[.604,.129,0],[.936,.102,0],[.987,-.176,0],[.798,-.398,0],[.578,-.47,0]]);for(let H=0;H<32;H++){let P=H*s/32;B(M,.009,[[.519*a(P),-.695,.519*o(P)],[.627*a(P),-.079,.627*o(P)]])}let J=S(new Pt(.531,70,48),F,-.067,.097,.011),W=J.geometry.attributes.position;for(let H=0;H<W.count;H++){let P=W.getX(H),D=W.getY(H),I=W.getZ(H),N=1+.024*a(34*P+o(D*23))*o(31*I+13*D)+.008*o(92*P+171*D+50*I);W.setXYZ(H,P*N,D*N,I*N)}J.geometry.computeVertexNormals();for(let H=0;H<26;H++){let P=s*H/26;_(F,-.064+.464*a(P),.012+.035*o(22*P),.465*o(P),.073+.038*a(P*8))}for(let H=0;H<6;H++){let P=.39+H*.53;B(H===2?z:q,.02+.019*o(H*41)**2,Array.from({length:13},(D,I)=>{let N=I*.141,j=.544*o(N);return[-.067+.23*a(N)**4+j*a(P),.099+.539*a(N),.011+j*o(P)]}))}_(q,.134,.601,.024,.119).scale.set(1.42,.357,1),B(q,.052,[[.133,.607,.02],[.146,.898,.028],[.207,1.126,.043],[.362,1.268,.021]]),G(.71,1.247,0,0,0,.99,()=>{Z(f,[[0,-.27],[.288,-.27],[.344,.27],[.319,.27],[.292,-.22],[0,-.22]]),w(q,0,.213,0,.314,.028),B(m,.033,[[.298,.174,0],[.514,.19,0],[.493,-.091,0],[.291,-.178,0]])});for(let H=0;H<7;H++){let P=H*1.75;_(q,.126+.16*a(P),.63+.146*o(P)**2,.119*o(P),.026).scale.y=1.54}}if(n.id==="ocean"){i.rotation.set(.17,-.41,-.061);let q=l(6499351),z=l(15849372,.03,.65,{side:wt}),F=l(11412779,.08,.62,{side:wt});U(q,[[-1.151,-.182],[-.84,-.708],[-.595,-.787],[.681,-.787],[.881,-.657],[1.306,-.18],[.862,-.305],[-.85,-.305]],.531,0);for(let W of[-.272,.272]){for(let H of[0,-.186])B(m,.019,[[-1.113-H*.56,-.222+H,W],[-.857,-.299+H,W],[.797,-.299+H,W],[1.248+H*.79,-.214+H,W]]);for(let H=0;H<8;H++){let P=-.79+H*.222;w(u,P,-.403,W,.056,.032,"z"),L(m,P,-.403,W,.057,.009)}}y(q,-.891,-.088,0,.39,.189,.48);for(let W=0;W<4;W++)y(b,-1.032+W*.094,-.089,.244,.056,.087,.015);B(q,.025,[[.707,-.384,0],[1.592,.004,0]]);for(let[W,H,P]of[[-.749,.836,.529],[-.05,1.259,.825],[.694,.938,.569]]){w(q,W,H*.5-.169,0,.019,H+.369,"y",.044),B(u,.009,[[W-.374,-.308,-.198],[W,H-.08,0],[W+.418,-.308,-.243]]);for(let D=0;D<2;D++){let I=H-.227-D*H*.49,N=P*(D?1:.79),j=H*.451;y(m,W,I,0,N+.087,.022,.032);let se=new zt(N,j,16,12),de=se.attributes.position;for(let ve=0;ve<de.count;ve++){let Pe=de.getX(ve)/N,Se=.5-de.getY(ve)/j;de.setXYZ(ve,Pe*N*(1+.117*Se),-Se*j+.066*Se*(1-4*Pe*Pe),.022+o(Se*r)*.164+.028*o(12*Pe)*Se)}se.computeVertexNormals(),S(se,D||W<0?z:F,W,I,.007)}U(F,[[W,H],[W-.327,H-.075],[W,H-.145]],.007,0),w(m,W,H-.155,0,.089,.049,"y",.052)}U(z,[[.779,.629],[1.417,-.013],[1.019,-.167]],.012,0);for(let W=0;W<8;W++){let H=-1.23+.328*W;_(l(W%2?1869484:2117745),H,-.784,.165*a(W*8),.284).scale.set(1.36,.363,1.87)}}if(n.id==="coastal"){i.rotation.set(.164,-.426,-.16),y(m,0,0,0,1.524,2.952,.183,.223),y(u,0,0,.078,1.502,2.927,.082,.219),y(l(9023913),0,0,.122,1.404,2.82,.019,.184),y(h,0,1.307,.147,.44,.109,.014,.052),w(d,.136,1.306,.164,.032,.016,"z"),y(m,.763,.382,0,.038,.404,.089,.014);let q=new vn().load("six-A.webp",e);q.colorSpace=Lt;let z=new Qt({map:q,toneMapped:!1});S(new zt(1.397,.943),z,0,-.775,.143);for(let[F,J,W,H]of[[-.138,.843,.781,v],[.214,.474,.814,l(2254420)],[-.09,.095,.88,v]]){y(H,F,J,.152,W,.258,.023,.087),F<0&&w(m,-.599,J,.16,.066,.02,"z");for(let P=0;P<2;P++)y(F<0?d:v,F-.066*P,J+.04-P*.072,.174,.537-.132*P,.023,.009,.008)}y(u,0,-1.331,.142,.474,.029,.012,.013)}if(n.id==="track"){i.rotation.set(.756,-.31,.065);let q=l(2643785,.03,.79),z=l(3553610,.12,.69);y(h,0,-.197,0,3.21,2.161,.236,.262).rotation.x=-r/2,y(q,0,-.061,0,3.165,2.12,.069,.236).rotation.x=-r/2;let F=new Ln([[-1.253,0,.552],[-.707,0,.766],[.956,0,.769],[1.356,0,.402],[1.065,0,.092],[.589,0,.192],[.47,0,-.199],[1.243,0,-.541],[.931,0,-.814],[.092,0,-.682],[-.358,0,.035],[-.795,0,-.786],[-1.294,0,-.554],[-1.028,0,.003]].map(C),!0),J=F.getSpacedPoints(260);for(let[W,H,P,D]of[[.147,.015,-.011,v],[.119,.021,.001,z]]){let I=new jn(F,260,W,16,!0);S(I,D,0,P,0).scale.y=H/W}for(let W=0;W<260;W+=2){let H=J[W],P=J[W+2],D=Math.atan2(P.z-H.z,P.x-H.x);W%8===0&&(y(v,H.x,.024,H.z,.103,.008,.012).rotation.y=-D);for(let I of[-.13,.13])y(W%4?g:v,H.x-I*o(D),.01,H.z+I*a(D),.082,.018,.035).rotation.y=-D}for(let W=0;W<4;W++){let H=-.621+W*.201;y(f,H,.063,.379,.186,.176,.221),y(g,H,.163,.379,.197,.033,.239),y(h,H,.057,.493,.128,.112,.009)}for(let W of[.564,.94])y(d,.379,.114,W,.032,.256,.033);y(u,.38,.259,.749,.061,.121,.491);for(let W=0;W<8;W++)for(let H=0;H<2;H++)y((W+H)%2?v:h,.413,.285-.051*H,.562+W*.055,.023,.052,.057);for(let[W,H]of[[-.21,.774],[.782,.774],[-.845,.721]]){y(W<0?g:p,W,.06,H,.202,.074,.092,.023),y(u,W,.102,H,.09,.048,.083,.009);for(let P of[-.067,.067])for(let D of[-.059,.059])w(u,W+P,.051,H+D,.03,.028,"z")}}i.updateMatrixWorld(!0);let Y=new Map;i.traverse(q=>{!q.isMesh||q.material.transparent||(Y.has(q.material)||Y.set(q.material,[]),Y.get(q.material).push(q))});let V=i.matrixWorld.clone().invert();for(let[q,z]of Y){if(z.length<3)continue;let F=new rt,J=z.reduce((P,D)=>P+D.geometry.attributes.position.count,0);for(let[P,D]of[["position",3],["normal",3],["uv",2]])F.setAttribute(P,new Et(new Float32Array(J*D),D));let W=0,H=[];for(let P of z){let D=P.geometry;D.applyMatrix4(new ot().multiplyMatrices(V,P.matrixWorld));for(let N in F.attributes){let j=F.attributes[N];D.attributes[N]&&j.array.set(D.attributes[N].array,W*j.itemSize)}let I=D.attributes.position.count;if(D.index)for(let N of D.index.array)H.push(N+W);else for(let N=0;N<I;N++)H.push(N+W);W+=I,P.removeFromParent(),D.dispose()}F.setIndex(H),i.add(new Ge(F,q))}return t}var e2=new Set(["assist","discord","radar","orbit","gold","materials","desk","workflow","card","proposal","hunter"]),Qn=Math.PI,pn=Qn/2,It=1517377,Pa=1054507,en=16759886,oo=11823147,on=16774106,Fn=12242656,Kn=6024644,bn=1541513,Ni=16737104,ao=4352714,lo=11379711;function co({id:n}={}){if(!e2.has(n))return;let e=new nt,t=new Map;e.name="Studio \u2022 "+n,e.rotation.set(.15,-.32,0);function i(m,v,g=0,p=0,x=0,b=0,M=0,A=0){return v.position.set(g,p,x),v.rotation.set(b,M,A),m.add(v),v}function r(m,v,g,...p){if(!t.has(v)){let x=[Fn,en,oo].includes(v);t.set(v,new mt({color:v,metalness:x?.59:.11,roughness:x?.28:.43}))}return i(m,new Ge(g,t.get(v)),...p)}let s=(m,...v)=>i(m,new nt,...v),o=(m,v,g,p,x,b,...M)=>r(m,v,b?new $n(g,p,x,b>.08?3:1,b):new Ut(g,p,x),...M),a=(m,v,g,p,...x)=>r(m,v,new Ct(g,g,p,36),...x),l=(m,v,g,p,x,b,M)=>a(m,v,g,p,x,b,M,pn),c=(m,v,g,...p)=>r(m,v,new Pt(g,24,16),...p),h=(m,v,g,p,...x)=>r(m,v,new Rt(g,p,8,60),...x),u=(m,v,g,p)=>r(m,v,new jn(new Ln(p.map(x=>new k(...x))),p.length*6,g,8));function f(m,v,g,p,...x){let b=Math.min(.018,p*.18),M=new sn(g,{depth:p-2*b,bevelSize:b,bevelThickness:b,bevelSegments:2,curveSegments:8});return r(m,v,M.translate(0,0,b-p/2),...x)}function d(m,v,g,p,x,b,M,A){A.forEach((S,y)=>o(m,Array.isArray(v)?v[y%v.length]:v,b*.7,M*S,.026,.01,g+y*b,p+M*S/2,x))}if(n==="assist"||n==="discord"){let m=n==="discord",v=m?ao:on,g=m?lo:bn,p=s(e,0,m?0:.28,0,-.06,0,m?-.1:.095);o(p,v,1.69,1.23,1.1,.42,0,0,0),o(p,It,1.47,.95,.41,.2,0,0,.385),o(p,Pa,1.31,.8,.22,.11,0,0,.51);for(let x of[-1,1])o(p,m?lo:Kn,.125,.265,.078,.038,x*.292,.06,.62),o(p,m?ao:16749689,.155,.055,.041,.019,x*.428,-.114,.62),a(p,g,.294,.22,x*.855,0,0,0,0,pn),a(p,Fn,.184,.05,x*.966,0,0,0,0,pn);if(m){for(let x=-2;x<=2;x++)o(p,Kn,.047,[.07,.134,.21,.11,.062][x+2],.03,.014,x*.077,-.165,.625);for(let x of[-1,1])a(p,Pa,.409,.188,x*.899,-.023,0,0,0,pn),a(p,lo,.358,.175,x*1.066,-.023,0,0,0,pn),a(p,ao,.256,.058,x*1.161,-.023,0,0,0,pn),h(p,Kn,.195,.023,x*1.197,-.023,0,0,pn);r(p,It,new Rt(1.03,.083,10,48,Qn),0,.004,0),r(p,lo,new Rt(1.048,.106,10,40,Qn*.58),0,.004,0,0,0,.21*Qn),u(p,Fn,.033,[[1.13,-.08,.16],[1.1,-.39,.5],[.85,-.535,.75],[.45,-.482,.84]]),o(p,It,.411,.183,.192,.09,.423,-.483,.84);for(let x=0;x<3;x++)o(p,Kn,.021,.088,.02,.008,.361+x*.063,-.48,.934);e.rotation.set(.14,-.49,.015)}else{u(p,Kn,.023,[[-.126,-.119,.634],[0,-.18,.634],[.126,-.119,.634]]),a(p,Fn,.039,.29,0,.73,0),c(p,Ni,.113,0,.908,0),a(e,bn,.33,.24,0,-.363,0),o(e,on,1.047,.818,.85,.283,0,-.805,0),a(e,It,.408,.127,0,-1.214,0),a(e,Kn,.405,.036,0,-1.225,0);for(let b of[-1,1]){c(e,bn,.143,.52*b,-.636,0);let M=s(e,.58*b,-.639,0,-.22,0,b===1?2.42:-.25);o(M,on,.26,.56,.329,.128,0,-.248,0)}let x=new Mt;x.moveTo(0,-.156);for(let b of[1,-1])b>0?x.bezierCurveTo(.349,.086,.082,.206,0,.082):x.bezierCurveTo(-.082,.206,-.349,.086,0,-.156);f(e,Ni,x,.055,0,-.802,.438)}}if(n==="radar"){a(e,It,.652,.161,0,-.854,0),a(e,bn,.545,.105,0,-.733,0),a(e,Kn,.576,.035,0,-.795,0),r(e,Fn,new Ct(.145,.319,.7,36),0,-.34,0),l(e,It,.243,.46,0,-.062,0),l(e,en,.136,.052,0,-.062,.23);let m=s(e,0,.058,0,.63,0,-.51),v=[];for(let g=0;g<=16;g++)v.push(new ye(g/16,.366*(g/16)**2));v.push(...v.slice().reverse().map(g=>new ye(g.x,g.y-.059))),r(m,on,new ui(v.reverse(),56)),h(m,bn,1,.043,0,.337,0,pn);for(let g of[.34,.65,.834])h(m,Fn,g,.009,0,.366*g*g+.002,0,pn);for(let g=0;g<3;g++){let p=s(m,0,0,0,0,g*Qn*2/3);u(p,It,.02,[[.906,.3,0],[.076,.75,0]])}a(m,bn,.126,.214,0,.794,0),c(m,en,.104,0,.913,0);for(let g=0;g<3;g++)h(m,g===2?bn:Kn,.195+.127*g,.028,0,1.11+g*.174,0,pn);e.rotation.set(.146,.484,-.09)}if(n==="orbit"){let m=s(e,0,0,0,.326,0,.315);r(m,7694026,new Pt(.75,56,36));for(let[v,g,p]of[[.64,.12,lo],[.435,.071,on],[.1,.178,11047412],[-.019,.033,14858989],[-.41,.156,5590197],[-.56,.048,lo]])r(m,p,new Pt(.754,56,5,0,Qn*2,pn-v-g/2,g));for(let[v,g,p]of[[.923,.072,en],[1.014,.162,16163478],[1.204,.032,on],[1.265,.063,en]]){let x=r(m,p,new Ki(v,v+g,80),0,0,0,-pn);x.material.side=wt,h(m,p,v+g,.012,0,0,0,pn)}c(m,on,.167,1.11,.433,.18),c(m,Ni,.089,-.996,-.36,.49),e.rotation.set(.103,-.158,.132)}if(n==="gold"){let m=new $n(.77,.409,1.58,3,.067),v=m.attributes.position;for(let g=0;g<v.count;g++){let p=v.getY(g)+.2045;v.setXYZ(g,v.getX(g)*(1-.51*p),v.getY(g),v.getZ(g)*(1-.233*p))}m.computeVertexNormals();for(let g=0;g<3;g++)for(let p=0;p<3-g;p++){let x=s(e,(p-1+g/2)*.797,g*.411-.411,p%2*.072,0,g===2?.104:0);r(x,en,m),h(x,oo,.164,.015,0,.205,-.196,pn),o(x,16770711,.147,.147,.017,.008,0,.21,-.196,pn,0,Qn/4);for(let b=0;b<3;b++)o(x,oo,.294-b*.051,.015,.037,.006,0,.209,.166+b*.091)}e.rotation.set(.454,-.487,.02)}if(n==="materials"){let m=function(v,g,p,x,b,M){let A=new Mt;A.moveTo(-b,-x),A.lineTo(M,-x),A.quadraticCurveTo(1.32,-x,M+.477,0),A.quadraticCurveTo(1.32,x,M,x),A.lineTo(-b,x),A.closePath(),f(e,v,A,p,0,g,0,pn)};m(Ni,-.423,.175,.333,1.136,.725),m(It,-.151,.389,.392,1.223,.911),m(on,.051,.052,.402,1.235,.927),o(e,on,.413,.627,.589,.044,-.951,.387,0),o(e,It,.52,.162,.693,.028,-.94,.612,0),o(e,on,.579,.067,.733,.018,-.94,.721,0);for(let v=0;v<4;v++)o(e,Kn,.075,.067,.708,.01,-1.107+v*.11,.608,0);a(e,Ni,.096,.213,-1.046,.861,0),a(e,It,.098,.064,-1.046,.965,0),a(e,Fn,.022,.354,-.795,.903,0),c(e,en,.048,-.795,1.097,0);for(let v=0;v<3;v++)for(let g=0;g<(v===2?1:2);g++){let p=-.398+v*.57,x=.216+g*.278;o(e,[bn,Ni,en,ao,Ni][2*v+g],.548,.261,.669,.018,p,x,0);for(let b=-2;b<=2;b++)o(e,2439507,.016,.203,.676,0,p+.091*b,x,0)}for(let v=0;v<5;v++)l(e,Fn,.049,.034,-1.068+v*.201,-.117,.409);e.rotation.set(.234,-.531,-.026)}if(n==="desk"){o(e,15112031,2.571,.137,1.365,.043,0,-.283,0);for(let m of[-1.081,1.081]){for(let v of[-.497,.497])o(e,It,.117,.907,.124,.022,m,-.784,v);o(e,It,.136,.108,1.161,.028,m,-1.189,0)}o(e,Fn,.654,.051,.424,.023,-.176,-.19,-.216),o(e,Fn,.174,.497,.11,.023,-.176,.068,-.303),o(e,It,1.675,1.036,.143,.07,-.176,.637,-.293),o(e,Pa,1.524,.889,.03,.013,-.176,.637,-.207),d(e,[Kn,ao],-.747,.343,-.184,.146,.624,[.41,.26,.54,.61,.34,.72,.91,.56,.98]),o(e,It,1.017,.056,.375,.027,-.236,-.187,.314);for(let m=0;m<3;m++)for(let v=0;v<6;v++)o(e,v===5?Ni:on,.141,.037,.083,.013,-.638+v*.16,-.143,.218+m*.099);c(e,Fn,.107,.491,-.199,.309).scale.set(1,.77,1.36),a(e,bn,.145,.358,.952,-.038,-.035),a(e,5582375,.123,.014,.952,.142,-.035),h(e,bn,.095,.029,1.107,-.025,-.035),e.rotation.set(.33,.366,-.021)}if(n==="workflow"){let m=function(g,p,x,b,M,A){let S=s(e,g,p,0,0,0,A),y=new Mt;for(let w=0;w<b;w++)for(let[L,C]of[[0,-.067],[.13,.065],[.51,.065],[.64,-.067]]){let B=2*Qn*(w+L)/b,G=(x+C)*Math.cos(B),Z=(x+C)*Math.sin(B);!L&&!w?y.moveTo(G,Z):y.lineTo(G,Z)}y.closePath();let _=new $i;_.absarc(0,0,x*.62,0,2*Qn,!0),y.holes.push(_),f(S,M,y,.233);for(let w=0;w<3;w++)o(S,M,x*1.31,.087,.122,.016,0,0,0,0,0,w*Qn/3);l(S,It,x*.343,.311,0,0,0),l(S,Fn,x*.234,.368,0,0,0),h(S,on,x*.785,.014,0,0,.118)},v=Math.atan2(.582,.892);m(-.391,-.221,.64,12,bn,v-.167),m(.501,.361,.426,8,en,v-.65),u(e,It,.118,[[-.391,-.221,-.233],[.501,.361,-.233]]),e.rotation.set(.273,-.392,.07)}if(n==="card"){for(let m=0;m<5;m++){let v=s(e,(2-m)*.096,(m-2)*.053,m*.105,0,0,(m-2)*.157);if(o(v,[It,en,on,oo,Pa][m],2.276,1.301,.077,.037),o(v,en,.074,1.291,.023,.006,-.933,0,.044),m===4){for(let g=0;g<3;g++)h(v,[oo,en,on][g],.225,.025,-.511+g*.121,.071*g-.079,.061+g*.014);for(let g=0;g<3;g++)o(v,g?Fn:en,.836-.137*g,g?.043:.091,.016,.007,.527-.069*g,.162-g*.159,.051);d(v,en,.663,-.489,.054,.072,.199,[.31,.66,.47,.87,1])}}e.rotation.set(.23,-.347,-.117)}if(n==="proposal"){let m=s(e,.286,.324,-.367);o(m,on,1.86,1.232,.105,.048);for(let g of[-1,1])o(m,It,1.961,.091,.126,.036,0,g*.607,0);d(m,[bn,Kn],.109,-.365,.063,.146,.739,[.35,.6,.45,.78,.98]);for(let[g,p,x]of[[0,.59,ao],[.59,.41,Ni]])r(m,x,new Rt(.257,.067,9,38,p*Qn*2-.091),-.397,.089,.068,0,0,g*Qn*2);o(m,It,.074,1.109,.076,.018,0,-1.167,0),a(m,It,.369,.059,0,-1.735,0);let v=s(e,-.618,-.721,.297,0,.25);o(v,bn,.768,1.237,.469,.06),o(v,It,.934,.102,.628,.035,0,-.633,0),o(v,16758122,1.013,.113,.717,.029,0,.641,0,-.192),l(v,en,.203,.038,0,.242,.238),h(v,on,.143,.014,0,.242,.261),u(v,It,.023,[[-.263,.687,0],[-.256,.923,0],[-.133,1.05,0]]),o(v,Pa,.181,.095,.095,.047,-.106,1.053,0,0,0,.524),e.rotation.set(.125,-.266,.013)}if(n==="hunter"){let m=s(e,-.267,.292,0);h(m,en,.731,.069),h(m,oo,.731,.068,0,0,-.098),l(m,2114663,.689,.07,0,0,-.093);for(let g=0;g<5;g++){let p=(g-2)*.19,x=[-.121,-.017,-.103,.074,.189][g],b=g===2?Ni:Kn;o(m,b,.104,.214,.034,.01,p,x,-.035),o(m,b,.026,.413,.031,.008,p,x,-.033)}r(m,on,new Rt(.592,.022,8,30,.861),0,0,.013,0,0,1.813);let v=s(m,0,0,-.055,0,0,.756);a(v,en,.112,.298,0,-.895,0),a(v,It,.156,1.014,0,-1.513,0);for(let g=0;g<6;g++)a(v,g===0||g===5?en:bn,.162,.049,0,-1.061-g*.187,0);c(v,It,.154,0,-2.01,0),e.rotation.set(.175,-.393,.017)}return e}var z0=[[0,-.025],[.568,-.025],[.58,-.022],[.582,-.016],[.653,-.016],[.671,-.013],[.675,-.01],[.675,-.006],[.671,-.004],[.653,-.003],[.653,.006],[.669,.008],[.671,.011],[.668,.015],[.654,.017],[.608,.017],[.602,.015],[.594,.015],[.588,.019],[.559,.019],[.549,.017],[.545,.018],[.535,.022],[.519,.023],[0,.023]],Ra=`
  uniform vec4 slot[3],accent[3];
  uniform vec2 cursor;
  uniform float clock,enter,density;
  const float tau=6.283185307;
  const float baseY=-.527;
  vec2 localCursor(vec4 s){return clamp((cursor-s.xy)/s.w,vec2(-1.5),vec2(1.5));}
`,$f=`
  varying vec3 tint;
  varying float strength;
`,k0=$f+`
  const vec3 ice=vec3(.76,.88,1.);
  const vec3 pearl=vec3(.965,.99,1.);
  float glow(float d,float width){return width*width/(width*width+d*d);}
  float hair(float d,float width){
    float aa=max(fwidth(d),.0001);
    return (1.-smoothstep(0.,width+aa,abs(d)))*min(1.,2.*width/aa);
  }
`,t2=Ra+$f+`
  varying vec3 local;
  varying float path,look;
  void main(){
    int i=gl_InstanceID;
    vec4 s=slot[i];
    strength=accent[i].a;
    tint=accent[i].rgb;
    look=localCursor(s).x;
    local=position;
    path=uv.y*${(z0.length-1).toFixed(1)};
    vec3 q=position;
    float pitch=.095;
    q.yz=mat2(cos(pitch),sin(pitch),-sin(pitch),cos(pitch))*q.yz;
    q.xz*=.64+.36*enter;
    q.y+=baseY;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(s.xyz+s.w*q,1.);
  }`,n2=Ra+k0+`
  varying vec3 local;
  varying float path,look;
  void main(){
    float r=length(local.xz);
    float a=atan(local.x,local.z+.000001);
    float shift=.061*look+.061*sin(clock*.57);
    float b=a+shift;
    float shine=.91*glow(b+.69,.072)+.63*glow(b-.336,.058)
      +.81*glow(b-1.15,.154)+.46*glow(b+1.34,.099)+.24*glow(b,.46);
    float sweep=.5+.5*cos(a*11.+1.5*sin(b*3.)+.45*clock);
    vec3 tone=mix(ice,tint,.38);
    vec3 metal=mix(vec3(.051,.085,.125),tone,shine*.63+sweep*.096);
    vec3 c=metal;
    float trace=pow(.5+.5*cos(a*3.-clock*.68),10.);
    if(path<4.){
      c=metal*.56+.45*tint*glow(path-2.,.35);
    }else if(path<14.){
      // Two polished lips separated by a recessed light guide.
      c*=.34+1.22*glow(path-5.97,.92)+1.04*glow(path-12.8,.7);
      c+=pearl*(.4+.46*shine)*glow(path-6.,.299);
      c+=tint*(.6+.33*strength+.25*trace)*glow(path-9.58,.56);
      c+=pearl*.28*glow(path-12.9,.36);
    }else{
      float brush=.5+.5*cos(441.*r);
      float chamfer=glow(path-18.,.43)+glow(path-22.3,.37);
      float groove=hair(r-.598,.005)+hair(r-.547,.004);
      c=(metal*(.45+.58*shine)+tone*.035*brush)*(.48+.52*smoothstep(.26,.59,r));
      c+=tone*(.22+.64*shine)*chamfer;
      c+=tint*(.24+.55*strength+.35*trace)*groove;
      c+=tint*(hair(r-.47,.0025)*.41+.34*glow(r-.44,.013)*trace);
      c+=tint*glow(r,.287)*(.34+.36*strength);
      c+=pearl*.56*hair(r-.658,.006);
    }
    gl_FragColor=vec4(c*(.71+.29*strength),enter);
  }`,i2=Ra+$f+`
  varying vec2 q,look;
  void main(){
    int i=gl_InstanceID;
    vec4 s=slot[i];
    strength=accent[i].a;
    tint=accent[i].rgb;
    look=localCursor(s);
    q=position.xy*vec2(2.56,3.73)+vec2(0.,.944);
    vec3 world=s.xyz+s.w*vec3(q,-.86);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(world,1.);
  }`,r2=Ra+k0+`
  varying vec2 q,look;
  void main(){
    vec3 beam=mix(ice,tint,.72);
    float power=.55+.45*strength;
    float h=q.y-baseY;
    float lampHeight=2.76-1.055*strength;
    float f=clamp(h/lampHeight,0.,1.);
    float aperture=.589-.379*f;
    float drift=(.092+.062*look.x+.018*cos(clock*.35))*f;
    float u=(q.x+drift)/aperture;
    float mask=1.-smoothstep(.765,1.38,abs(u));
    float cone=mask*smoothstep(-.043,.22,h)*(1.-smoothstep(.66,1.14,h/lampHeight));
    float ray=.49+.24*cos(18.*u-clock*.161)+.18*cos(42.*u+.22*clock);
    float stripe=glow(u+.435,.053)+glow(u-.51,.026)+.47*glow(u-.21,.029);
    float mist=cone*(.061+.121*f+.036*ray+.055*stripe);
    float air=exp(-dot(q,q)*2.98);
    vec3 c=beam*(mist+.101*air);

    // Broken arcs of scattered light, dimmest where they meet the plinth.
    vec2 v=q-.021*look;
    float a=atan(v.y,v.x+.000001);
    float r=length(v);
    float arc=.5+.5*cos(a*2.-.54+clock*.123);
    float fade=smoothstep(-.49,.02,q.y);
    float radius=.596+.052*sin(a*2.+.41+.153*clock);
    float d=r-radius;
    float ribbon=hair(d,.0016)+.27*glow(d,.008)+.079*glow(d,.044);
    float outer=hair(r-.715-.034*sin(3.*a+.162*clock),.0011);
    float orbit=pow(arc,2.)*ribbon*.53+.19*outer*pow(1.-arc,4.);
    c+=tint*fade*(orbit+.052*glow(d,.097))*(.27+.73*strength);

    // The base emits onto the floor. Alpha attenuates only the contact shadow.
    float x=abs(q.x);
    float edge=h+.093*sqrt(max(.0,.44-q.x*q.x));
    float limit=1.-smoothstep(.527,.803,x);
    float band=glow(edge,.016)*.233+glow(edge,.053)*.111;
    float spec=glow(q.x+.434,.044)+glow(q.x-.206,.043)+.69*glow(q.x-.604,.057);
    float floorMask=smoothstep(.0,.061,-h)*(1.-smoothstep(.2,.369,-h));
    float pool=exp(-q.x*q.x*18.)*glow(h,.16);
    c+=beam*(limit*band+.27*pool+.144*limit*spec*floorMask*glow(edge,.097));
    c+=pearl*.22*glow(h,.019)*exp(-31.*x*x);
    float shadow=.88*floorMask*glow(h+.074,.084)*(1.-smoothstep(.47,.87,x));
    float borders=(1.-smoothstep(1.03,1.28,x))*smoothstep(-.388,-.142,h);
    gl_FragColor=vec4(c*power*borders*enter,shadow*enter);
  }`,s2=Ra+`
  attribute vec2 key;
  varying vec3 paint;
  varying float sparkle;
  void main(){
    int i=gl_InstanceID;
    vec4 s=slot[i];
    float power=accent[i].a;
    vec3 tint=accent[i].rgb;
    vec3 v=fract(position+float(i)*vec3(.756,.271,.635));
    float seed=key.x;
    float speed=clock*(.63+.39*v.z);
    float a=v.x*tau;
    float fade=1.;
    vec3 q;
    if(seed<.46){
      // Several offset orbits form a loose ribbon, with feathered edges.
      a+=speed*.15;
      float offset=(v.y-.5)*(.38*v.z*v.z+.018);
      float r=.596+offset+.052*sin(a*2.+.41+.153*clock);
      q=vec3(cos(a)*r,sin(a)*r,-.405+.348*sin(a+3.7*v.y));
      q.xy+=localCursor(s)*.021;
      fade=smoothstep(-.513,-.252,q.y)*(.36+.64*power);
      fade*=.51+.49*cos(a*2.-.54+clock*.123);
    }else if(seed<.727){
      float f=fract(v.y+.052*speed);
      float r=(.088+.513*sqrt(v.z))*(1.-.638*f);
      q=vec3(cos(a+f*1.13)*r-.09*f,baseY+f*1.97,-.26+r*sin(a));
      fade=(1.-smoothstep(.05,.95,f))*smoothstep(0.,.031,f)*.69;
    }else if(seed<.877){
      a+=speed*.33;
      float r=.435+.217*v.z;
      q=vec3(r*cos(a),baseY+.039+.099*pow(v.y,4.)-.094*r*sin(a),r*sin(a));
      fade=.69;
    }else{
      q=vec3(3.86*(v.x-.5),1.93*fract(v.y+.023*speed)-.69,1.6*v.z-.76);
      q.x+=.074*sin(speed*.51+a);
      q.xy+=localCursor(s)*.034*q.z;
      fade=.64*smoothstep(-.65,-.37,q.y)*(1.-smoothstep(.76,1.23,q.y));
    }
    vec2 delta=q.xy-(cursor-s.xy)/s.w;
    float pulse=exp(-dot(delta,delta)*13.);
    q.xy+=delta*pulse*.34;
    q.xy*=1.+.62*(1.-enter);
    float twinkle=.5+.5*sin(speed*1.86+128.*v.z);
    sparkle=pow(key.y,18.)*twinkle*twinkle;
    float bright=(.12+.61*v.z+.45*twinkle+.54*sparkle+.62*pulse)*fade;
    paint=mix(tint,vec3(.977,.989,1.),.12+.59*key.y)*bright*(.45+.55*power)*enter;
    float diameter=1.13+1.37*key.y*key.y+sparkle*9.;
    gl_PointSize=clamp(density*diameter*(.76+.24*power),1.,17.);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(s.xyz+s.w*q,1.);
  }`,o2=`
  varying vec3 paint;
  varying float sparkle;
  void main(){
    vec2 p=abs(gl_PointCoord*2.-1.);
    float d=dot(p,p);
    float crossLight=exp(-28.*min(p.x,p.y))*(1.-smoothstep(.04,1.,d));
    float falloff=(1.-smoothstep(.02,.98,d))*(.82-.61*sparkle);
    gl_FragColor=vec4(paint*(falloff+sparkle*crossLight),1.);
  }`;function V0(n,e){let t=new nt;t.name="Orbit \u2022 exhibition lighting",t.visible=!1,n.add(t);let i=Array.from({length:3},()=>new vt),r=Array.from({length:3},()=>new vt),s={clock:{value:0},enter:{value:0},density:{value:1},slot:{value:i},accent:{value:r},cursor:{value:new ye}};function o(m,v,g,p,x,b={}){let M=new ha().copy(v);M.instanceCount=3;let A=new ft({uniforms:s,vertexShader:g,fragmentShader:p,transparent:!0,depthWrite:!1,toneMapped:!1,...b}),S=new m(M,A);return S.frustumCulled=!1,S.renderOrder=x,S.raycast=()=>{},t.add(S),S}o(Ge,new zt(1,1),i2,r2,-4,{blending:Ec,blendSrc:Cc,blendDst:Bs});let a=z0.map(([m,v])=>new ye(m,v));o(Ge,new ui(a,e?96:144),t2,n2,-3,{depthWrite:!0});let l=183,c=()=>(l=l*16807%2147483647)/2147483647,h=new rt,u=e?810:1600;for(let[m,v]of[["position",3],["key",2]]){let g=Float32Array.from({length:u*v},c);h.setAttribute(m,new Et(g,v))}let f=o(qn,h,s2,o2,1,{blending:Un});f.onBeforeRender=m=>{s.density.value=Math.min(2,m.getPixelRatio())};let d=new Xe;return function(v,g,p,x=1){if(t.visible=x>.001,!!t.visible){s.clock.value=v,s.enter.value=x,s.cursor.value.set(p.x,p.y);for(let b=0;b<3;b++){let M=g[b];i[b].set(M.x,M.y,M.z,Math.max(.001,M.size)),d.copy(M.color).convertLinearToSRGB(),r[b].set(d.r,d.g,d.b,M.power)}}}}var Sn=n=>document.querySelector(n),Ru=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Kf=n=>n*n*(3-2*n),Oi=n=>(n%5+5)%5,G0=(n,e)=>Oi(n-e+2.5)-2.5;function a2(n){n.updateMatrixWorld(!0);let e=new Kt().setFromObject(n),t=e.getSize(new k),i=e.getCenter(new k),r=new nt,s=new Map,o=new Set;n.traverse(a=>{if(!a.isMesh)return;let l=a.material;s.has(l)||s.set(l,[]);let c=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();c.applyMatrix4(a.matrixWorld).translate(-i.x,-i.y,-i.z),s.get(l).push(c),o.add(a.geometry)});for(let a of o)a.dispose();for(let[a,l]of s){let c=l.length>1?B0(l):l[0];if(!c){l.forEach(h=>r.add(new Ge(h,a)));continue}l.length>1&&l.forEach(h=>h.dispose()),r.add(new Ge(c,a))}return r.userData.unit=1/Math.max(t.x,t.y,t.z),r}function H0(n,e,t,i,r){let s=new fn,o=new Pi(-1,1,1,-1,1,6800);o.position.z=3e3;let[a,l,c]=document.querySelectorAll("#rotunda .legend"),h=[a,l,c],u=["WEB DESIGN","BRAND IDENTITY","MOTION & FILM","DIGITAL TOOLS","INTERACTIVE"],f=["pc","coastal","affogato","assist","ocean"].map((z,F)=>{let J=n.findIndex(W=>W.id===z);return{id:z,index:J,title:n[J].title,cat:F+1,name:window.exhibition.categories[F+1],count:n.filter(W=>W.cat===F+1).length}}),d=(z,F,J,W,H)=>{let P=new On(z,F);P.position.set(J,W,H),s.add(P)};d(16774630,2.08,-4,5,6),d(8373759,2.84,4,3,-4),d(12232956,.69,-1,-4,1),s.add(new Qi(13231871,4799582,1.19));let m=[10152703,16634795,16760707,9826019,12435455].map(z=>new Xe(z)),v={x:-9999,y:0},g=V0(s,innerWidth<760),p=!1,x=0,b=0,M=-1,A=null,S=0,y=0,_=0,w=-1,L=-1e3,C="",B=!1,G=[{},{},{}],Z=()=>f[Oi(x)],U=z=>{x=z,y=0,_=0;let F=Z();if(Sn("#wingName").textContent=F.name,Sn("#wingEnglish").textContent="0"+F.cat+"   /   "+u[F.cat-1],Sn("#inside").textContent="\u770B\u6B64\u5C55\u5340\u7684 "+F.count+" \u7D44\u4F5C\u54C1",Sn("#inside").setAttribute("aria-label","\u700F\u89BD"+F.name+"\u5168\u90E8 "+F.count+" \u7D44\u4F5C\u54C1"),Sn("#focusLabel").textContent=F.title,Sn("#sideA").textContent=f[Oi(x-1)].name,Sn("#sideB").textContent=f[Oi(x+1)].name,Sn("#rotunda").dataset.category=F.cat,Array.from(Sn("#stations").children).forEach((J,W)=>J.setAttribute("aria-pressed",String(W===F.cat-1))),p&&!document.documentElement.classList.contains("calm"))for(let J of[Sn("#wingHeading"),...h])J.animate([{opacity:.1,filter:"blur(4px)"},{opacity:1,filter:"none"}],{duration:520,easing:"ease-out"});r()};f.forEach((z,F)=>{let J=document.createElement("button");J.setAttribute("aria-label",z.name),J.title=z.name,J.onclick=()=>U(x+Math.round(G0(F,x))),Sn("#stations").append(J)}),a.onclick=()=>U(x-1),c.onclick=()=>U(x+1),Sn("#focusWork").onclick=()=>t(Z().index),Sn("#inside").onclick=()=>i(Z().cat);let Y=z=>z===Oi(x)?t(Z().index):U(x+Math.round(G0(z,x))),V=z=>{let F=z.clientX-e.clientWidth*.5,J=e.clientHeight*.5-z.clientY;for(let W of G)if(W.size&&Math.hypot((F-W.x)*.94,J-W.y)<W.size*.68)return W.index;return-1};e.addEventListener("pointerdown",z=>{if(!p||z.button!==0)return;e.setPointerCapture(z.pointerId),A={index:V(z),x:z.clientX,y:z.clientY,spin:y,tilt:_,pointer:z.pointerId}}),e.addEventListener("pointermove",z=>{p&&(v.x=z.clientX-e.clientWidth*.5,v.y=e.clientHeight*.5-z.clientY,w=V(z),e.toggleAttribute("data-hit",w!==-1),A&&A.pointer===z.pointerId&&A.index===Oi(x)&&(y=A.spin+(z.clientX-A.x)*.012,_=Ru(A.tilt+(z.clientY-A.y)*.003,-.5,.5)),r())}),e.addEventListener("pointerup",z=>{if(!p||!A||A.pointer!==z.pointerId)return;let F=z.clientX-A.x,J=z.clientY-A.y;Math.hypot(F,J)<8&&A.index>=0?Y(A.index):A.index!==Oi(x)&&Math.abs(F)>34?U(x-Math.sign(F)):Math.abs(J)>58&&Math.abs(F)<Math.abs(J)&&z.pointerType==="touch"&&U(x+Math.sign(-J)),A=null}),e.addEventListener("pointercancel",()=>{A=null}),e.addEventListener("pointerleave",()=>{p&&(v.x=-9999,w=-1,r())});function q(z,F,J){if(!p)return;let W=performance.now(),H=e.clientWidth,P=e.clientHeight;M<0&&(M=W);let D=F||B?1:Kf(Ru((W-M)/1040)),I=H<=760&&P>H,N=P<585;o.left=-H/2,o.right=H/2,o.top=P/2,o.bottom=-P/2,o.updateProjectionMatrix(),b+=(x-b)*(F?1:.145),Math.abs(b-x)<65e-5&&(b=x),S+=(y-S)*(F?1:.24);let j=I?Math.min(H*.59,P*.267):Math.min(H*.306,P*(N?.325:.402)),se=I?P*.289:P*(N?.37:.401),de=I?P*.621:P*.439,ve=I?Math.min(H*.25,P*.123):Math.min(H*.176,P*.232),Pe=H*(I?.257:.324),Se=H+":"+P;if(Se!==C){C=Se;for(let[he,le]of h.entries())le.style.left=H*.5+(he-1)*Pe+"px",le.style.top=(he===1?se+j*.654:de+ve*.675)+"px"}let ae=Math.round(b);for(let he of f)he.mesh&&(he.mesh.visible=!1);for(let he=0;he<3;he++){let le=Oi(ae+he-1),be=f[le];be.mesh||(be.mesh=a2(Pu(be,r)||co(be)),s.add(be.mesh));let O=be.mesh,$=he-1+ae-b,te=Math.abs($),me=Kf(Ru(1-te)),ce=Kf(Ru((1.5-te)*2)),R=(ve+(j-ve)*me)*ce,T=D*(1+.041*(le===w?1:0)),X=G[he];X.x=Pe*$*(1.15-.15*D),X.y=P/2-(de+(se-de)*me)+j*(D-1)*.19,X.size=R*T,X.power=me,X.z=(me-1)*220,X.color=m[le],X.index=le,O.visible=T>.002,O.position.set(X.x,X.y+R*(.036+.019*Math.sin(J*1.55+le)),X.z),O.scale.setScalar(X.size*O.userData.unit*.915),O.rotation.set(_*me+.04*Math.cos(J*.68+le),S*me-$*.105+.16*Math.sin(J*.53+le)-.78*(1-D),.018*Math.sin(J*.64))}g(J,G,v,D),z.clearDepth(),z.render(s,o)}return{set env(z){s.environment=z,s.environmentIntensity=.47},get active(){return p},set active(z){z!==p&&(p=z,Sn("#rotunda").hidden=!z,A=null,w=-1,e.removeAttribute("data-hit"),z&&(M=-1,U(x)),r())},save:()=>[Oi(x),y,_],restore(z){z?.length===3&&z.every(Number.isFinite)&&(b=x=Oi(Math.round(z[0])),U(x),y=S=z[1],_=z[2],B=!0)},key(z){if(z==="Enter")return t(Z().index);U(x+(["ArrowLeft","ArrowUp"].includes(z)?-1:1))},wheel(z){Math.abs(z)>13&&performance.now()-L>460&&(U(x+Math.sign(z)),L=performance.now())},render:q}}var Iu={"hush-granny":["studies/hush/villa-cast.webp",16/9],spot:["screens/spot.webp",1.5384615384615385],pc:["screens/pc.webp",1.5],studio:["previews/studio.webp",1.53985],ocean:["Board.webp",1.77719],beauty:["screens/beauty.webp",1.5],track:["screens/track.webp",1.5],affogato:["screens/affogato.webp",.5625],coastal:["six-A.webp",1.48248],model:["screens/model.webp",1.5],daily:["screens/daily.webp",1.5],palette:["screens/palette.webp",1.5],closet:["screens/closet.webp",1.5],wardrobe:["screens/wardrobe.webp",1.5],casting:["screens/casting.webp",1.5],editorial:["previews/editorial.webp",1.53985],road:["previews/road.webp",1.53985],spring:["spring.webp",.8],game:["screens/game.webp",1.5],markets:["screens/markets.webp",1.5],caption:["screens/caption.webp",1.42455],"cp-wild":["screens/cp-wild.webp",1.5],citrus:["1080x1350.svg",.8],shop:["screens/shop.webp",1.5],print:["more/order.png",.70724],menu:["menu.svg",.8],line:["line.webp",2.9656],flow:["screens/flow.webp",1.5],sound:["screens/sound.webp",1.93029],cell:["dark.svg",1],deliver:["previews/deliver.webp",1.53985],cue:["screens/cue.webp",1.5],posters:["posters/reunion.png",.8],explainer:["screens/explainer.webp",.5625],seat:["screens/seat.webp",1.5],volley:["previews/volley.webp",1.53985],sale:["screens/sale.webp",.5625],letter:["screens/letter.webp",1.5],story:["screens/story.webp",1.5],assist:["screens/assist.webp",1.5],mahjong:["screens/mahjong.webp",1.6],translate:["screens/translate.webp",1.5],hunter:["screens/hunter.webp",1.6],materials:["screens/materials.webp",1.6],discord:["screens/discord.webp",1.6],volume:["screens/volume.webp",1.47039],gold:["screens/gold.webp",1.36106],card:["screens/card.webp",1.5],desk:["screens/desk.webp",1.5],unity:["screens/unity.webp",1.5],radar:["screens/radar.webp",1.6],orbit:["screens/orbit.webp",1.5],check:["screens/check.webp",1.5],workflow:["screens/workflow.webp",1.5],proposal:["screens/proposal.webp",1.5],mod:["screens/mod.webp",1.5],crew:["screens/crew.webp",1.5],"sea-film":["screens/sea-film.webp",1.5],rank:["screens/rank.webp",1.5],"proposal-0":["screens/proposal-0.webp",1.5],"proposal-1":["screens/proposal-1.webp",1.5],"proposal-2":["screens/proposal-2.webp",1.5],"proposal-3":["screens/proposal-3.webp",1.5],"cp-promo":["screens/cp-promo.webp",1.5],"cp-casebook":["screens/cp-casebook.webp",1.5],"cp-caseplay":["screens/cp-caseplay.webp",1.5],"cp-batch":["screens/cp-batch.webp",1.5],"cp-harbor":["screens/cp-harbor.webp",1.5],"cp-curry":["screens/cp-curry.webp",1.5],"cp-course":["screens/cp-course.webp",1.5],"cp-cue":["screens/cp-cue.webp",1.5],"cp-cut":["screens/cp-cut.webp",1.5],"cp-seatfilm":["screens/cp-seatfilm.webp",1.5],"cp-filmcheck":["screens/cp-filmcheck.webp",1.5],"cp-recall":["screens/cp-recall.webp",1.5],"cp-recut":["screens/cp-recut.webp",1.5],"cp-sync":["screens/cp-sync.webp",1.5],"cp-spring":["screens/cp-spring.webp",1.5],"cp-transcript":["screens/cp-transcript.webp",1.5],"cp-gifts":["screens/cp-gifts.webp",1.5],"cp-harvest":["screens/cp-harvest.webp",1.5],"cp-meal":["screens/cp-meal.webp",1.5],"cp-kajitsu":["screens/cp-kajitsu.webp",1.5],"cp-clay":["screens/cp-clay.webp",1.5],"cp-print":["screens/cp-print.webp",1.5],"cp-board":["screens/cp-board.webp",1.5],"cp-review":["screens/cp-review.webp",1.5],"cp-soy":["screens/cp-soy.webp",1.5],"cp-label":["screens/cp-label.webp",1.5],"cp-studio":["screens/cp-studio.webp",1.5],"cp-takeout":["screens/cp-takeout.webp",1.5],"cp-tea":["screens/cp-tea.webp",1.5],"cp-cake":["screens/cp-cake.webp",1.5],"food-harbor":["posters/harbor.png",.80029],"food-reunion":["posters/reunion.png",.8],"food-pickup":["posters/pickup.png",2.9656],"food-cue":["posters/cue.png",.5625],"food-wild":["posters/wild.jpg",1],"more-dusk":["more/dusk.png",.46209],"more-azure":["more/azure.png",.46209],"more-gull":["more/gull.png",.46209],"more-flow":["more/flow.jpg",.5625],"more-order":["more/order.png",.70724],"more-mobile":["screens/more-mobile.webp",1.5],"more-themes":["screens/more-themes.webp",1.5],"brief-1":["screens/brief-1.webp",1.70149],"brief-2":["screens/brief-2.webp",1.53226],"brief-3":["screens/brief-3.webp",1.59664],"brief-4":["screens/brief-4.webp",1.17526],"brief-5":["screens/brief-5.webp",1.69139],"brief-6":["screens/brief-6.webp",1.69139],"brief-7":["screens/brief-7.webp",1.69139],"brief-8":["screens/brief-8.webp",1.72205],"brief-9":["screens/brief-9.webp",1.86275],"brief-10":["screens/brief-10.webp",1.5],"brief-11":["screens/brief-11.webp",1.69643],"brief-12":["screens/brief-12.webp",2.00704],"brief-13":["screens/brief-13.webp",1.69139],"brief-14":["screens/brief-14.webp",1.45038],"brief-15":["screens/brief-15.webp",1.60563],"brief-16":["screens/brief-16.webp",1.8038],"brief-17":["screens/brief-17.webp",2.05036],"brief-18":["screens/brief-18.webp",1.55313],"brief-19":["screens/brief-19.webp",1.6474],"brief-20":["screens/brief-20.webp",1.82109],"brief-21":["screens/brief-21.webp",1.8038],"brief-22":["screens/brief-22.webp",1.53226],"brief-23":["screens/brief-23.webp",1.91919],"brief-24":["screens/brief-24.webp",1.69643],"brief-25":["screens/brief-25.webp",1.40049],"brief-26":["screens/brief-26.webp",1.45038],"brief-27":["screens/brief-27.webp",1.34434],"brief-28":["screens/brief-28.webp",1.96552],"brief-29":["screens/brief-29.webp",1.74312],"brief-30":["screens/brief-30.webp",1.53226],"brief-31":["screens/brief-31.webp",1.53226],"brief-32":["screens/brief-32.webp",1.75385],"brief-33":["screens/brief-33.webp",1.55313],"brief-34":["screens/brief-34.webp",1.94539],"brief-35":["screens/brief-35.webp",1.69643],"brief-36":["screens/brief-36.webp",1.62857],"brief-37":["screens/brief-37.webp",1.8038],"brief-38":["screens/brief-38.webp",1.53226],"brief-39":["screens/brief-39.webp",1.68639],"brief-40":["screens/brief-40.webp",1.53226],"brief-41":["screens/brief-41.webp",1.76471],"brief-42":["screens/brief-42.webp",1.52815],"brief-43":["screens/brief-43.webp",1.36691],"brief-44":["screens/brief-44.webp",1.53226],"brief-45":["screens/brief-45.webp",1.7757],"brief-46":["screens/brief-46.webp",1.44304],"brief-47":["screens/brief-47.webp",1.36364],"brief-48":["screens/brief-48.webp",1.38686],"brief-49":["screens/brief-49.webp",1.69643],"brief-50":["screens/brief-50.webp",1.15854],"brief-51":["screens/brief-51.webp",1.53226],"brief-52":["screens/brief-52.webp",1.64265],"brief-53":["screens/brief-53.webp",1.91919],"brief-54":["screens/brief-54.webp",1.75385],"brief-55":["screens/brief-55.webp",1.75385],"brief-56":["screens/brief-56.webp",1.5],"brief-57":["screens/brief-57.webp",1.5],"brief-58":["screens/brief-58.webp",1.5],"brief-59":["screens/brief-59.webp",1.5],"brief-60":["screens/brief-60.webp",1.5],"brief-61":["screens/brief-61.webp",1.5],"brief-62":["screens/brief-62.webp",1.5],"brief-63":["screens/brief-63.webp",1.94539],"brief-64":["screens/brief-64.webp",1.53226]};function W0(n,e){let t=document.createElement("section");t.id="deck",t.hidden=!0,t.innerHTML='<header><small>ET\u3000/\u3000SELECTED SOFTWARE</small><h2>\u958B\u6E90\u8207\u81EA\u7814</h2></header><div class="rail"></div><div class="railTitle"><button aria-label="\u4E0A\u4E00\u500B\u5C08\u6848">\u2190</button><button class="launch" aria-live="polite"></button><button aria-label="\u4E0B\u4E00\u500B\u5C08\u6848">\u2192</button></div><nav aria-label="\u81EA\u7814\u5C08\u6848"></nav>',document.querySelector("#panorama").append(t);let i=[["mahjong","\u9EBB\u5C07\u7CFB\u7D71"],["discord","DC \u6A5F\u5668\u4EBA"],["hunter","\u6578\u64DA\u7375\u624B"],["radar","\u5916\u5305\u96F7\u9054"],["materials","\u570B\u969B\u7269\u6599"],["volume","\u91CF\u5316\u6307\u6A19"],["gold","\u91CF\u5316\u7814\u7A76"],["spot","\u73FE\u8CA8\u6230\u60C5\u5BA4"]],r=p=>(p%i.length+i.length)%i.length,s=t.querySelector(".rail"),o=t.querySelector("nav"),[a,l,c]=t.querySelectorAll(".railTitle button"),h=i.map(([p])=>n.findIndex(x=>x.id===p)),u=i.findIndex(([p])=>p==="spot"),f=null,d=0,m=0,v=()=>e(h[u]);function g(p){u=r(p);for(let[x,b]of Array.from(s.children).entries()){let M=r(x-u+3)-3;b.style.setProperty("--step",M),b.style.setProperty("--layer",Math.abs(M)),b.style.setProperty("--sign",Math.sign(M)),b.style.zIndex=5-Math.abs(M),b.setAttribute("aria-pressed",String(M===0)),o.children[x].setAttribute("aria-pressed",String(M===0))}l.textContent=i[u][0]==="spot"?"\u958B\u555F ET \u73FE\u8CA8\u6230\u60C5\u5BA4":u===5?"\u88F8 K \u91CF\u50F9\u6307\u6A19 \xB7 \u539F\u59CB\u78BC \u2197":"\u25B6\u3000"+["TaiwanMahjong \u9EBB\u5C07\u7CFB\u7D71","Sapphire \u793E\u7FA4\u6A5F\u5668\u4EBA","DataHunter \u6578\u64DA\u7375\u624B","AI \u5916\u5305\u96F7\u9054","\u570B\u969B\u7269\u6599 AI \u5E73\u53F0","","xau_8 \u56DE\u6E2C\u5831\u544A"][u]}return i.forEach(([p,x],b)=>{let M=document.createElement("button"),A=document.createElement("button");M.setAttribute("aria-label",x),M.innerHTML='<img src="screens/'+p+'.webp" draggable="false" alt="">',A.textContent=x,M.onclick=S=>{S.detail&&performance.now()<m||(b===u?v():g(b))},A.onclick=()=>g(b),s.append(M),o.append(A)}),s.onpointerdown=p=>{p.button===0&&(f=p.clientX)},s.onpointercancel=()=>f=null,s.onpointerup=p=>{if(f===null)return;let x=p.clientX-f;Math.abs(x)>28&&(m=performance.now()+400,g(u-Math.sign(x))),f=null},l.onclick=v,a.onclick=()=>g(u-1),c.onclick=()=>g(u+1),{get active(){return!t.hidden},set active(p){t.hidden=!p,p&&g(u)},save:()=>u,restore(p){Number.isInteger(p)&&g(p)},render(){},key(p){p==="Enter"?v():g(u+(["ArrowLeft","ArrowUp"].includes(p)?-1:1))},magnify(p){Math.abs(p-1)>.03&&performance.now()-d>360&&(g(u+Math.sign(1-p)),d=performance.now())}}}var Qf=Math.PI*2,uo=(n,e,t)=>Math.max(e,Math.min(t,n)),X0=[14478079,8837119,16758904,16755421,7595469,12429311],Du=(n,e)=>new Ke(n,e);function q0(n,e,t,i,r){let s=new fn,o=new Nt(48,1,.1,5e4),a=window.exhibition.catalog||n,l=new vn().load("panorama.webp",r);l.colorSpace=Lt,l.anisotropy=4;let c={time:{value:0},size:{value:1},focus:{value:new ye},bounds:{value:new ye},zoom:{value:1},art:{value:l}},h=($,te,me={})=>new ft({uniforms:c,vertexShader:$,fragmentShader:te,transparent:!0,depthWrite:!1,depthTest:!1,...me}),u=new Ge(new zt(2,2),h("void main(){gl_Position=vec4(position.xy,0.,1.);}",`uniform vec2 focus,bounds;
   uniform float size,time,zoom;
   void main(){
     vec2 p=(gl_FragCoord.xy/size-focus)/bounds;
     float r=length(p),theta=atan(p.y,p.x+.00001);
     float curve=theta+3.65*r+.15*sin(4.2*theta+2.*r)-time*.016;
     float ice=pow(max(0.,.5+.5*cos(curve*3.)),6.);
     float veil=pow(max(0.,.5+.5*sin(curve*5.+r*7.)),5.);
     float vapor=exp(-r*r*1.45)*(.25+.84*ice+.41*veil);
     float core=exp(-r*11.)+.8*exp(-r*44.);
     vec3 c=vec3(.009,.022,.069)+vapor*vec3(.055,.18,.39)+core*vec3(.74,.92,1.);
     c+=vec3(.22,.12,.5)*exp(-dot(p-vec2(-.28,.4),p-vec2(-.28,.4))*7.)*veil*.33;
     c+=vec3(.51,.72,1.)*exp(-abs(p.y+p.x*.1)*220.-abs(p.x)*9.);
     gl_FragColor=vec4(c,.69+.22*exp(-r*r));
   }`));u.frustumCulled=!1,u.renderOrder=0,s.add(u);let f=3001,d=()=>(f=Math.imul(f,1664525)+1013904223|0,(f>>>0)/4294967296),m=[],v=[],g=e.clientWidth<760?6200:12500;for(let $=0;$<g;$++){let te=$%5===0,me=te?d()*1.99:Math.pow(d(),.78)*1.18,ce=$%3*Qf/3,R=te?d()*Qf:ce-3.65*me+(d()+d()+d()-1.5)*(.09+.49*me);m.push(Math.cos(R)*me,Math.sin(R)*me,(d()-.5)*.22),v.push(d(),d(),d())}let p=new rt;p.setAttribute("position",Du(m,3)),p.setAttribute("light",Du(v,3));let x=new qn(p,h(`attribute vec3 light;
   uniform vec2 focus,bounds;
   uniform float time,size;
   varying vec3 tint;varying float flash;
   void main(){
     float t=time*.016+position.z*.5, a=cos(t), b=sin(t);
     vec2 xy=mat2(a,b,-b,a)*position.xy*bounds+focus;
     gl_Position=projectionMatrix*vec4((xy/cameraPosition.z-vec2(1./projectionMatrix[0][0],1./projectionMatrix[1][1]))*cameraPosition.z,-cameraPosition.z,1.);
     flash=smoothstep(.973,1.,light.r);
     gl_PointSize=(.65+1.32*light.g+flash*9.)*size;
     float blink=.78+.22*sin(time*(.43+light.y)+light.b*77.);
     tint=mix(vec3(.34,.57,1.),vec3(.91,.97,1.),light.z)*(.2+light.y*.6+flash)*blink;
   }`,`varying vec3 tint;varying float flash;
   void main(){
     vec2 p=abs(gl_PointCoord-.5);
     float beam=exp(-min(p.x,p.y)*39.-max(p.x,p.y)*6.);
     float shine=exp(-dot(p,p)*(12.+55.*flash));
     gl_FragColor=vec4(tint,shine+flash*beam);
   }`,{blending:Un}));x.frustumCulled=!1,x.renderOrder=1,s.add(x);let b=new Yo(new rt,new qs({vertexColors:!0,transparent:!0,opacity:.42,depthTest:!1,depthWrite:!1,blending:Un}));b.frustumCulled=!1,b.renderOrder=2,s.add(b);let M=new zt(1,1),A=new Ci(new Float32Array(n.length*4),4);M.setAttribute("chart",A);let S=new ci(M,h(`attribute vec4 chart;
    varying vec2 st,uvTile;varying vec3 accent;varying float hot,level;
    void main(){
      st=(uv-.5)*1.35;
      uvTile=chart.xy+vec2((120.+clamp(st.x,-.5,.5)*235.)/3840.,(-79.+clamp(st.y,-.5,.5)*153.)/1738.);
      accent=instanceColor;hot=chart.z;level=chart.w;
      gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
    }`,`uniform sampler2D art;
    varying vec2 st,uvTile;varying vec3 accent;varying float hot,level;
    void main(){
      vec2 p=st*vec2(1.52,1.);
      vec2 q=abs(p)-vec2(.698,.438);
      float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.062;
      float aa=clamp(fwidth(d),.002,.045);
      float mask=1.-smoothstep(-aa,aa,d);
      float edge=smoothstep(-.022-aa,-.022+aa,d);
      vec3 light=mix(accent,vec3(1.),hot*.8);
      vec3 col=texture2D(art,uvTile).rgb*(.79+level*.27+hot*.23);
      col=mix(col,light,edge*.92);
      col+=accent*.09*pow(max(0.,st.y+.5),7.);
      float glow=exp(-max(0.,d)*22.)*(.58+hot*.42);
      gl_FragColor=vec4(mix(light,col,mask),mix(glow,1.,mask));
      #include <colorspace_fragment>
    }`),n.length);S.frustumCulled=!1,S.renderOrder=3,s.add(S);let y=new _t,_=document.createElement("div");_.setAttribute("aria-hidden","true"),_.style.cssText="position:absolute;left:0;right:0;pointer-events:none;z-index:1;display:flex;flex-wrap:wrap;justify-content:center;gap:3px clamp(7px,2vw,28px);font-size:clamp(11px,1vw,14px);font-weight:500;line-height:19px;color:#eef7ff;text-shadow:0 1px 5px #000,0 0 9px #000",_.hidden=!0,e.parentElement.appendChild(_);let w=!1,L=[],C=[],B=[],G=-1,Z=0,U=0,Y,V,q,z,F=1,J=1,W=0,H=0,P=0,D=0,I=!0,N=null,j=0,se=new Map,de=$=>new Xe(X0[$]||X0[0]);function ve(){Z=e.clientWidth,U=e.clientHeight;let $=U<500?53:76,te=U<500?144:182;q=Z*.5,z=(U+$-te)*.5,Y=Z*.47,V=Math.max(38,z-$),o.aspect=Z/U,o.position.z=U*.5/Math.tan(o.fov*Math.PI/360),o.updateProjectionMatrix(),o.updateMatrixWorld(),_.style.bottom=te-25+"px",_.hidden=!w||U<500||!L.length,_.replaceChildren();let me=[...new Set(L.map(K=>n[K].cat))].sort();for(let K of me){let _e=document.createElement("span"),pe=document.createElement("span");pe.style.cssText="font-size:.8em;color:#"+de(K).getHexString()+";text-shadow:0 0 7px currentColor",pe.textContent="\u25C6 ",_e.append(pe,window.exhibition.categories[K]),_.append(_e)}let ce=L.length,R=Math.min(Math.sqrt(Math.PI*Y*V*1.52/Math.max(1,ce))*.71,Z*.71,V*2.44,352),T=ce>10?.04:0,X=L.map((K,_e)=>{let pe=ce===1?0:Math.sqrt(T+(1-T)*(_e+.6)/ce),Ae=_e*2.39996323+.7;return{x:Math.cos(Ae)*pe*(Y-R*.33),y:Math.sin(Ae)*pe*(V-R*.2),angle:(Ae+pe*2.45)%Qf,r:pe}}).sort((K,_e)=>K.angle-_e.angle),ne=L.map((K,_e)=>({id:K,j:_e})).sort((K,_e)=>n[K.id].cat-n[_e.id].cat);C=new Array(ce),ne.forEach(({id:K,j:_e},pe)=>{let Ae=X[pe],Ue=n[K].cat,ge=(Math.sin(K*41.5)*.59+Math.cos(Ae.angle*3.2)*.31)*.17,xe=R*(1+ge);C[_e]={...Ae,id:K,cat:Ue,depth:ge,w:xe,h:xe/1.52,hot:0}});for(let K=0;K<35;K++)for(let _e=0;_e<ce;_e++){let pe=C[_e];for(let ge=0;ge<_e;ge++){let xe=C[ge],Le=pe.x-xe.x,Ne=pe.y-xe.y,Ee=(pe.w+xe.w)*.568-Math.abs(Le),Ze=(pe.h+xe.h)*.599-Math.abs(Ne);if(!(Ee<=0||Ze<=0))if(Ee<Ze*1.33){let Q=Math.sign(Le||1)*Ee*.48;pe.x+=Q,xe.x-=Q}else{let Q=Math.sign(Ne||1)*Ze*.48;pe.y+=Q,xe.y-=Q}}let Ae=Y-pe.w*.54,Ue=V-pe.h*.54;pe.x=uo(pe.x,-Ae,Ae),pe.y=uo(pe.y,-Ue,Ue)}B=[];let ue=[];for(let K=0;K<ce;K++){let _e=C[K],pe=1/0,Ae;for(let ge=0;ge<K;ge++){let xe=C[ge];if(_e.cat!==xe.cat)continue;let Le=(_e.x-xe.x)**2+(_e.y-xe.y)**2;Le<pe&&(pe=Le,Ae=xe)}if(!Ae||pe>R**2*10)continue;B.push([_e,Ae]);let Ue=de(_e.cat).toArray();ue.push(...Ue,...Ue)}b.geometry.dispose(),b.geometry=new rt,b.geometry.setAttribute("position",Du(new Float32Array(B.length*6),3)),b.geometry.setAttribute("color",Du(ue,3)),S.count=ce,C.forEach((K,_e)=>{let pe=a.indexOf(n[K.id]);K.u=pe%16/16,K.v=1-Math.floor(pe/16)/11,K.tint=de(K.cat),S.setColorAt(_e,K.tint)}),S.instanceColor&&(S.instanceColor.needsUpdate=!0),I=!1}function Pe($){G!==$&&(G=$,w&&(t(L[$]),e.toggleAttribute("data-hit",$>=0),r()))}function Se($,te,me=0){if(!w)return;(I||Z!==e.clientWidth||U!==e.clientHeight)&&ve();let ce=te?0:me,R=te?1:.21;J+=(F-J)*R,P+=(W-P)*R,D+=(H-D)*R;let T=1+(J-1)*.59;c.time.value=ce,c.size.value=$.getPixelRatio(),c.bounds.value.set(Y*T,V*T),c.focus.value.set(q+P*.6,U-z-D*.6);let X=o.position.z;for(let ue=0;ue<C.length;ue++){let K=C[ue];K.hot+=((G===ue?1:0)-K.hot)*R;let _e=K.hot,pe=K.depth+.24*_e,Ae=1-pe,Ue=Math.sin(ce*.368+ue*7),ge=K.w*J+Math.max(0,Math.min(137,Z*.27,K.w*2.8)-K.w*J)*_e,xe=ge/1.52,Le=q+P+K.x*J,Ne=z+D+K.y*J+K.h*.027*Ue;K.px=Le,K.py=Ne,K.left=Le-ge*.5,K.top=Ne-xe*.5,K.width=ge,K.height=xe,y.position.set((Le-q)*Ae,(U*.5-Ne)*Ae,X*pe),y.rotation.set(.06*Ue*(1-_e),(-K.x/Y*.17+Ue*.09)*(1-_e),Math.cos(ue*8)*.085*(1-_e)),y.scale.set(ge*Ae*1.35,xe*Ae*1.35,1),y.updateMatrix();let Ee=C.length-1,Ze=ue===G?Ee:ue===Ee&&G>=0?G:ue;S.setMatrixAt(Ze,y.matrix),S.setColorAt(Ze,K.tint),A.setXYZW(Ze,K.u,K.v,_e,K.depth+.51)}let ne=b.geometry.attributes.position;B.forEach(([ue,K],_e)=>{ne.setXYZ(_e*2,ue.px-q,U*.5-ue.py,0),ne.setXYZ(_e*2+1,K.px-q,U*.5-K.py,0)}),ne.needsUpdate=!0,A.needsUpdate=!0,S.instanceMatrix.needsUpdate=!0,S.instanceColor&&(S.instanceColor.needsUpdate=!0),b.visible=B.length>0,S.visible=C.length>0,$.clearDepth(),$.render(s,o)}function ae(){F=J=1,W=H=P=D=0,Pe(-1),w&&r()}function he(){let $=Y*(F-1),te=V*(F-1);W=uo(W,-$,$),H=uo(H,-te,te)}function le($,te,me){if(!w)return;I&&ve();let ce=F;F=uo(F*$,1,7);let R=(te??q)-q,T=(me??z)-z;W=R+(W-R)*F/ce,H=T+(H-T)*F/ce,he(),Pe(-1),r()}function be($,te){let me=-1,ce=1/0;return C.forEach((R,T)=>{let X=($-R.px)/Math.max(16,R.w*J*.55),ne=(te-R.py)/Math.max(13,R.h*J*.55),ue=X*X+ne*ne;Math.max(Math.abs(X),Math.abs(ne))<=1&&ue<ce&&(me=T,ce=ue)}),me}function O(){let[$,te]=se.values();return Math.hypot($.x-te.x,$.y-te.y)}return e.addEventListener("pointerdown",$=>{if(!w||$.button!==0)return;e.setPointerCapture($.pointerId);let te=$.clientX,me=$.clientY;if(se.set($.pointerId,{x:te,y:me}),se.size>1){N=null,j=O();return}N={x:te,y:me,dx:W,dy:H,id:be(te,me)}}),e.addEventListener("pointermove",$=>{if(!w)return;let te=$.clientX,me=$.clientY;if(se.has($.pointerId)&&se.set($.pointerId,{x:te,y:me}),se.size>1){let[ce,R]=se.values(),T=O();le(T/Math.max(1,j),(ce.x+R.x)/2,(ce.y+R.y)/2),j=T;return}N&&Math.hypot(te-N.x,me-N.y)>6?(N.id=-1,W=N.dx+te-N.x,H=N.dy+me-N.y,he(),Pe(-1),r()):!N&&$.pointerType!=="touch"&&Pe(be(te,me))}),e.addEventListener("pointerup",$=>{w&&(se.delete($.pointerId),N&&N.id>=0&&Math.hypot($.clientX-N.x,$.clientY-N.y)<7&&i(L[N.id]),N=null)}),e.addEventListener("pointercancel",$=>{w&&(N=null,se.delete($.pointerId))}),e.addEventListener("pointerleave",()=>{w&&Pe(-1)}),{render:Se,magnify:le,reset:ae,fill($){L=[...$],C=[],I=!0,N=null,se.clear(),ae(),w&&t()},get active(){return w},set active($){w!==$&&(w&&(e.removeAttribute("data-hit"),t()),w=$,G=-1,N=null,se.clear(),_.hidden=!0,I=!0,r())},save(){return[F,W,H]},restore($){$?.length!==3||!$.every(Number.isFinite)||(I&&ve(),F=uo($[0],1,7),W=$[1],H=$[2],he(),J=F,P=W,D=H,Pe(-1),w&&r())},key($){if(!w||!L.length)return;if($==="Enter")return i(L[G<0?0:G]);I&&ve();let te={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[$];if(!te)return;let me=0;if(G>=0){let ce=C[G],R=1/0;C.forEach((T,X)=>{let ne=T.x-ce.x,ue=T.y-ce.y,K=ne*te[0]+ue*te[1],_e=K>0?K+Math.abs(ue*te[0]-ne*te[1])*2.7:1/0;_e<R&&(me=X,R=_e)}),Number.isFinite(R)||(me=G)}W=-C[me].x*F,H=-C[me].y*F,he(),Pe(me),r()}}}var j0=Math.PI*2,ed=Math.PI/2,td=n=>Math.max(0,Math.min(1,n)),ho=(n,e,t)=>{let i=td((t-n)/(e-n));return i*i*(3-2*i)},rs=(n,e,t)=>n+(e-n)*t,l2=`
  varying vec3 p;
  void main(){
    p=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }`,c2=`
  varying vec3 p;
  uniform float t;
  const vec3 cold=vec3(.57,.81,1.);
  const vec3 pearl=vec3(.87,.94,1.);
  const float pi=3.14159265;
  float line(float x,float thickness){
    float f=max(.0005,fwidth(x));
    return (1.-smoothstep(thickness,thickness+f,abs(x)))*min(1.,thickness*2./f);
  }
  float glow(float d,float r){return r*r/(r*r+d*d);}
  float trace(float x,float dist){
    return 1.-smoothstep(dist-.75,dist,x)+glow(x-dist,.29)*1.7;
  }`;function Y0(){let n=new fn,e=new Nt(60,1,.08,105),t={value:0},i=new _t,r=new Ut,s=[],o=new mt({metalness:.55,roughness:.33}),a=new Qt,l=new Qi(12902655,2635078,1.55),c=new er(13954815,360,33);c.position.set(0,9,-5.35);let h=new On(9550815,1.7);h.position.set(-1,4,7),n.add(l,c,h);function u(V,q,z=0,F=0){let J=new Ge(V,q);return J.position.set(0,z,F),n.add(J),J}function f(V,q={}){return new ft({uniforms:{t},vertexShader:l2,fragmentShader:c2+V,...q})}let d=f(`
    void main(){
      vec2 q=p.xz;
      float r=length(q), a=atan(q.x,-q.y);
      float f=t*73.-2.;
      float settle=smoothstep(.27,.53,t);
      float grid=abs(fract(a*24./pi+.5)-.5)*r*.13;
      float course=abs(fract(r*.5+.5)-.5)*2.;
      float light=0.;
      for(int j=0;j<4;j++){
        float radius=3.15+float(j)*4.;
        float z=r-radius;
        light+=(line(z,.024)+.115*glow(z,.15)+.55*line(z-.18,.009))
          *trace(abs(a)*1.83+radius,f);
      }
      light+=.43*line(grid,.009)*trace(r,f-2.);
      float wave=glow(f-r,1.35);
      vec3 base=vec3(.027,.043,.065)*(.57+.8*wave+.4*settle);
      base*=1.-.65*max(line(course,.015),line(grid,.015));
      base+=cold*(light*mix(.94,.21,settle)+wave*.21)*smoothstep(.036,.094,t);
      vec3 ray=normalize(p-cameraPosition);
      float h=dot(q,ray.xz),k=dot(ray.xz,ray.xz);
      float d=(sqrt(max(0.,h*h+k*(272.25-r*r)))-h)/max(.001,k);
      vec2 col=q+d*ray.xz;
      float ang=atan(col.x,-col.y);
      float ht=-ray.y*d;
      float slit=abs(fract(ang*16./pi)-.5);
      float growth=smoothstep(.21,.505,t-abs(ang)*.05);
      float mirror=glow(slit,.029+.008*ht)+.34*glow(slit,.12+.015*ht);
      mirror*=smoothstep(-.2,1.2,12.*growth-ht)*exp(-.24*ht)*growth;
      mirror+=glow(ht,.25)*growth*.32;
      vec2 ceiling=q+vec2(0.,5.35)+ray.xz*11.7/max(.001,-ray.y);
      float halo=length(ceiling)-7.8;
      float center=exp(-q.x*q.x*.047);
      mirror+=smoothstep(.6,.78,t)*(.73*glow(halo,1.15)+.115*center+.057*glow(halo,6.));
      float polish=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
      base+=cold*mirror*(.83+polish*.17);
      base*=smoothstep(.022,.075,t)*(1.-smoothstep(f,f+4.,r))*(1.-smoothstep(17.,22.,r));
      gl_FragColor=vec4(base,1.);
    }`),m=u(new js(23,128),d);m.rotation.x=-ed;function v(V,q,z=r){let F=new ci(z,q,V.length);F.frustumCulled=!1,F.instanceMatrix.setUsage(tr),V.forEach((J,W)=>F.setColorAt(W,new Xe(J.color).multiplyScalar(J.power||1))),n.add(F),s.push(J=>{let W=!1;V.forEach((H,P)=>{let D=ho(H.start,H.end,J);W||(W=D>0);let[I,N,j]=H.xyz;if(i.position.set(I,N,j),i.rotation.set(0,H.yaw||0,0),i.scale.fromArray(H.size),H.target){let[se,de,ve]=H.target;i.position.set(rs(I,se,D*.5),rs(N,de,D*.5),rs(j,ve,D*.5)),i.rotation.set(-Math.atan2(de-N,Math.hypot(se-I,ve-j)),Math.atan2(se-I,ve-j),0,"YXZ"),i.scale.z=Math.max(1e-4,Math.hypot(se-I,de-N,ve-j)*D)}else i.position.y=(N+H.size[1]*.5)*D,i.scale.y*=Math.max(1e-4,D);D||i.scale.set(0,0,0),i.updateMatrix(),F.setMatrixAt(P,i.matrix)}),F.visible=W,F.instanceMatrix.needsUpdate=!0})}let g=[],p=[],x=[],b=[];for(let V=-11;V<11;V++){let H=function(P,D,I,N,j,se,de,ve=0,Pe=0,Se=1){P.push({xyz:[F*I+D*z,ve,-z*I+D*F],size:[N,j,se],yaw:-q,color:de,start:J+Pe,end:W+Pe,power:Se})},q=(V+.5)*j0/32,z=Math.cos(q),F=Math.sin(q),J=.206+Math.abs(q)*.061,W=J+.256;H(g,0,17.45,3.52,12.02,.42,1450800,0,.019),H(g,0,16.58,1.24,11.82,.89,4610928);for(let P of[-1,1])H(g,P*.58,16.12,.15,11.96,.45,11391205),H(p,P*.51,15.9,.043,11.97,.052,12378106,0,.012,1.53),H(g,P*1.32,17.18,.08,11.78,.15,5399418,0,.031),H(p,P*1.4,17.17,.017,11.84,.07,7112614,0,.048);for(let P=-2;P<=2;P++)H(g,P*.183,16.08,.089,11.93,.312,8755627,0,.009),H(p,P*.183,15.919,.04,11.86,.022,13036799,0,.026,1.22);H(g,0,16.49,1.49,.27,1.38,8492968),H(p,0,16.45,1.49,.052,1.37,14610431,.265),H(g,0,16.43,1.65,.368,1.46,8294308,11.53),H(p,0,16.43,1.652,.043,1.468,13757695,11.55,0,1.48)}v(g,o),v(p,a);let M=-5.35;for(let V=0;V<96;V++){let H=function(P,D,I,N,j,se,de,ve=0,Pe=1){let Se=(ae,he)=>[z*ae+D*F,he,M-F*ae+D*z];P.push({xyz:Se(J,11.49+se),target:Se(j,11.99+se),size:[I,N,1],color:de,start:W+ve,end:W+ve+.184,power:Pe})},q=V*j0/96,z=Math.sin(q),F=Math.cos(q),J=M*F+Math.sqrt(17.44**2-M*M*z*z),W=.428+Math.abs(Math.sin(q*.5))*.121;H(b,0,1.67,.15,7.56,.66,1582128),H(b,0,V%4===0?.39:.213,V%4===0?.88:.54,7.79,.11,7570841,.015),V%2===0&&H(x,.024,.043,.04,7.83,V%4===0?-.34:-.173,12115450,.049),H(b,-.209,.047,.31,7.77,.14,11517648,.027)}v(b,o),v(x,a);let A=f(`
    void main(){
      vec2 q=p.xz-vec2(0.,-5.35);
      float a=atan(q.x,-q.y);
      float r=length(q);
      float rise=smoothstep(.565,.78,t);
      float front=rise*3.28-abs(a);
      if(front<0.)discard;
      float d=r-7.81;
      float bands=glow(d,.16)+.24*glow(d,.6)+.62*glow(d-.53,.034)+.46*glow(d+.339,.064);
      float ticks=step(.29,fract(a*76./pi))*glow(d-.78,.065);
      float energy=smoothstep(.6,.76,t)+glow(t-.757,.052)*1.3;
      vec3 c=vec3(.12,.16,.21)+cold*(bands+.44*ticks)*energy;
      c+=.21*pearl*pow(abs(cos(a*3.)),8.);
      c+=pearl*glow(front,.055);
      gl_FragColor=vec4(c,1.);
    }`,{side:wt}),S=u(new Ki(7.31,8.78,192),A,11.412,M);S.rotation.x=ed;let y=f(`
    void main(){
      vec2 q=p.xz-vec2(0.,-5.35);
      float r=length(q);
      float a=atan(q.x,-q.y);
      float on=smoothstep(.622,.764,t);
      float bars=line(abs(fract(a*16./pi+.5)-.5)*r*.19,.025);
      float rim=glow(r-7.12,.929);
      float light=(.33+rim*.67+.56*glow(r,2.2))*(1.-.41*bars-.18*line(r-5.85,.064));
      vec3 c=mix(cold,pearl,.57+rim*.31)*light*(on+glow(t-.762,.042));
      gl_FragColor=vec4(c,1.);
    }`),_=u(new js(7.85,160),y,11.68,M);_.rotation.x=ed;let w=f(`
    void main(){
      vec2 q=p.xz-vec2(0.,-5.35);
      float a=atan(q.x,-q.y);
      float y=p.y/11.4;
      float l=max(0.,sin(a*17.+.9*sin(a*37.)));
      float folds=.48+.24*cos(a*9.)+.64*pow(l,5.)+.14*sin(73.*a);
      float fade=smoothstep(.61,.77,t)*(1.-.59*smoothstep(.79,1.,t));
      vec3 c=cold*(.26*folds*y*y+.09*pow(y,7.)+.16*pow(y,25.));
      gl_FragColor=vec4(c*fade,1.);
    }`,{transparent:!0,depthWrite:!1,blending:Un,side:wt});w.forceSinglePass=!0,u(new Ct(7.54,10.3,11.4,96,1,!0),w,5.7,M);let L=19,C=()=>(L=L*16807%2147483647)/2147483647,B=new rt;B.setAttribute("position",new Ke(Array.from({length:3600*3},C),3));let G=new qn(B,new ft({uniforms:{t},transparent:!0,depthWrite:!1,blending:Un,vertexShader:`
      uniform float t;
      varying float intensity;
      void main(){
        vec3 v=position;
        float a=v.x*6.2831853;
        float u=smoothstep(.034,.315,t-.079*v.z);
        float r=mix(.97*pow(v.y,1.82),16.+.74*v.y,u);
        float spiral=mod(floor(v.x*3.),3.)*2.0944+v.y*6.+.38*sin(v.z*57.);
        float theta=mix(spiral,a,u)+(1.-u)*t*23.;
        float y=(.73+.64*v.y*sin(theta)+.36*(v.z-.5))*(1.-u)+.028;
        float tall=smoothstep(.206,.547,t-abs(a-3.14159)*.03);
        y+=tall*11.85*pow(v.z,.181);
        vec3 q=vec3(r*cos(theta),max(.025,y),r*sin(theta));
        vec4 view=modelViewMatrix*vec4(q,1.);
        gl_Position=projectionMatrix*view;
        gl_PointSize=clamp((14.+v.x*v.y*55.)/-view.z,1.36,7.);
        intensity=(1.-smoothstep(.465,.717,t))*(.25+.22*sin(v.y*56.+t*41.));
      }`,fragmentShader:`
      varying float intensity;
      void main(){
        float d=length(gl_PointCoord-.5);
        gl_FragColor=vec4(.65,.83,1.,intensity*max(0.,1.-2.*d));
      }`}));G.frustumCulled=!1,n.add(G);let Z={value:1},U=u(new zt(2,2),new ft({uniforms:{t,dimmer:Z},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=vec4(v,0.,1.);}",fragmentShader:`
      varying vec2 v;
      uniform float t,dimmer;
      void main(){
        float center=1.-smoothstep(.595,.956,abs(v.y));
        float settle=smoothstep(.777,1.,t);
        float vig=.148*dot(v,v);
        float dim=mix(vig,dimmer*center+(1.-center)*(.29+vig),settle);
        gl_FragColor=vec4(.014,.027,.045,dim);
      }`}));U.frustumCulled=!1,U.renderOrder=10;let Y=-1;return(V,q,z,F=!1)=>{if(Z.value=F?.77:.948,q=td(q),q!==Y){for(let D of s)D(q);t.value=q,c.intensity=124+275*ho(.5,.77,q),G.visible=q<.717,S.visible=q>.565,_.visible=q>.622,Y=q}let J=ho(.04,.713,q),W=ho(.346,.729,q),H=ho(.712,1,q),P=Math.sin(J*Math.PI)*2.33;e.position.set(P,rs(2.34-1.06*J,5.94,H),rs(13.9-9.81*J,9,H)),e.lookAt(0,rs(.46+2.61*ho(.115,.411,q)+5.95*W,5.94,H),-6*J),e.aspect=z,e.fov=rs(43+26*J+9*W+14*td(1-z),35.8,H),e.updateProjectionMatrix(),V.render(n,e)}}var Lu=class extends fn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Ut;e.deleteAttribute("uv");let t=new mt({side:Wt}),i=new mt,r=new er(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Ge(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new ci(e,i,6),a=new _t;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Ge(e,fo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ge(e,fo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Ge(e,fo(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Ge(e,fo(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new Ge(e,fo(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Ge(e,fo(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function fo(n){return new aa({color:0,emissive:16777215,emissiveIntensity:n})}function Z0(n,e,t){let i=Iu[n.id];if(!i)return e;let r=new nt,s=new nt;r.add(s);let o=n.cat===2&&!["line","coastal"].includes(n.id),a=n.cat===3,[l,c]=i,h=c<.91,u=Math.min(2.22,c*1.85),f=u/c,d=new mt({color:10661050,metalness:.79,roughness:.25}),m=new mt({color:1317925,metalness:.52,roughness:.3}),v=new mt({color:15788508,metalness:.11}),g=new Qt({color:9756159});function p(w,L,C,B,G,Z,U,Y=.014){let V=new Ge(new $n(B,G,Z,2,Y),U);return V.position.set(w,L,C),s.add(V),V}let x=o?.028:.058;p(0,0,-.048,u+x*1.86,f+x*1.86,.088,o?v:d,.04),p(0,0,-.005,u+x*1.5,f+x*1.5,.02,o&&n.id!=="cell"?v:m,.009);let b=new vn().load(l,t,void 0,()=>{M.visible=!1,t()});b.colorSpace=Lt,b.anisotropy=4;let M=new Ge(new zt(u,f),new Qt({map:b,toneMapped:!1,transparent:n.id==="cell"}));M.position.z=.008,s.add(M);let A=document.createElement("canvas");A.width=900,A.height=Math.round(900/c);let S=A.getContext("2d");S.fillStyle="#131d29",S.fillRect(0,0,900,A.height),S.fillStyle="#acc9e6",S.font="500 24px sans-serif",S.fillText("ET    /    STUDIO",55,A.height*.24),S.font="600 51px sans-serif",S.fillStyle="#f6fcff",S.fillText(n.title,55,A.height*.52,790),S.font="400 27px sans-serif",S.fillStyle="#acc9e6",S.fillText(window.exhibition.categories[n.cat]+"     /     "+(n.kind||"\u5C08\u6848\u5C55\u793A"),55,A.height*.75,790);let y=new Jo(A);y.colorSpace=Lt;let _=new Ge(new zt(u,f),new Qt({map:y,toneMapped:!1}));if(_.rotation.y=Math.PI,_.position.z=-.094,s.add(_),o)for(let w=1;w<=2;w++)p(-w*.072,.006,-.12*w-.04,u+.04,f+.04,.045,w===1?m:v).rotation.z=.061*w;else if(a)for(let w of[-1,1]){p(w*(u*.5+.078),0,-.03,.1,f+.09,.072,m);for(let L=0;L<12;L++)p(w*(u*.5+.08),f*(L-5.5)/12,.015,.043,f*.036,.01,d)}else if(!h&&n.cat===1){p(0,-f*.5-.07,.31,u+.115,.054,.78,d),p(0,-f*.5-.04,.196,u*.93,.009,.424,m),p(0,-f*.5-.04,.539,u*.32,.008,.199,m);for(let w=0;w<5;w++)p(0,-f*.5-.032,.056+.077*w,u*.91,.01,.008,d);for(let w=0;w<13;w++)p((w-6)*u*.068,-f*.5-.03,.198,.009,.008,.388,d);p(.18,-f*.5-.07,.703,.14,.011,.004,g)}else{p(0,f*.5+.024,.012,.103,.011,.006,d);for(let w=0;w<2;w++)p(-u*.5-.059,f*.232-w*.154,-.052,.025,.105,.024,d)}if(s.rotation.set(.086,-.235,.01),s.position.set(e?-.09:0,e?.098:.02,0),e){let w=new Kt().setFromObject(e),L=w.getSize(new k),C=(h?.74:.615)/Math.max(L.x,L.y,L.z),B=new nt,G=w.getCenter(new k);e.position.sub(G),B.add(e),B.scale.setScalar(C),B.position.set(u*.47+.048,-f*.49-.09,.41),r.add(B)}return r.userData.display=!0,r}function J0(n){let e=n.id;if(!["beauty","daily","model","wardrobe","closet","palette","casting","editorial"].includes(e))return;let t=new nt,i=Math.PI,r=16772562,s=15314531,o=2367025,a=13030112;function l(b,M,A,S,y,_=0,w=0,L=0){return b.add(M),M.position.set(A,S,y),M.rotation.set(_,w,L),M}let c=(b,...M)=>l(b,new nt,...M),h=new Map;function u(b,M,A,...S){if(!h.has(A)){let y=A===s||A===a;h.set(A,new mt({color:A,roughness:y?.26:.52,metalness:y?.55:.08,side:wt}))}return l(b,new Ge(M,h.get(A)),...S)}function f(b,M,A,S,y,_,...w){_=Math.min(A/2-.001,S/2-.001,_);let L=A/2,C=S/2,B=new Mt;return B.moveTo(-L+_,-C),B.lineTo(L-_,-C),B.quadraticCurveTo(L,-C,L,-C+_),B.lineTo(L,C-_),B.quadraticCurveTo(L,C,L-_,C),B.lineTo(-L+_,C),B.quadraticCurveTo(-L,C,-L,C-_),B.lineTo(-L,-C+_),B.quadraticCurveTo(-L,-C,-L+_,-C),d(b,M,B,y,...w)}function d(b,M,A,S,...y){let _=Math.min(.032,S*.2),w=new sn(A,{depth:S-2*_,bevelSegments:3,bevelSize:_,bevelThickness:_,curveSegments:6});return u(b,w.translate(0,0,-S/2+_),M,...y)}let m=(b,M,A,S,...y)=>u(b,new Ct(A,A,S,48),M,...y),v=(b,M,A,S,...y)=>u(b,new Rt(A,S,9,48),M,...y),g=(b,M,A,...S)=>u(b,new Pt(A,16,10),M,...S);function p(b,M,A,S){let y=new Ln(S.map(_=>new k(..._)));return u(b,new jn(y,Math.max(12,S.length*4),A,7),M,0,0,0)}function x(b,M,A,S,...y){return d(b,M,new Mt(S.map(([_,w])=>new ye(_,w))),A,...y)}if(t.rotation.set(.11,-.31,-.03),e==="beauty"){let b=c(t,-.83,-1.31,.18,0,.06,.09);m(b,4661305,.42,1.25,0,.625,0),m(b,s,.423,.09,0,.135,0),m(b,s,.428,.105,0,1.23,0),m(b,11426402,.35,.09,0,1.33,0),m(b,s,.315,.53,0,1.62,0),v(b,r,.293,.018,0,1.885,0,i/2),m(b,o,.275,.03,0,1.89,0);let M=new Ct(.23,.236,.81,48),A=M.attributes.position;for(let _=0;_<A.count;_++)A.getY(_)>0&&A.setY(_,.4+.58*A.getX(_)-.34*A.getZ(_));M.computeVertexNormals(),u(b,M,15811936,0,2.3,0);let S=c(t,.63,-.99,0,.25,-.09,0),y=c(S,0,.05,-.95,-1.28);m(S,12415600,1.01,.24,0,0,0),m(S,s,1.02,.065,0,.135,0),m(S,5514295,.935,.055,0,.19,0),m(S,16755616,.858,.043,0,.225,0);for(let _ of[.66,.72])v(S,14715520,_,.01,0,.247,0,i/2);m(y,12546682,1,.15,0,0,1),m(y,a,.906,.035,0,-.08,1),v(y,s,.92,.041,0,-.095,1,i/2);for(let _ of[0,.16])f(y,15990783,.07+_*.6,1.22,.012,.02,_-.31,-.107,.98,i/2,0,-.46);t.rotation.set(.19,.32,-.06)}if(e==="daily"){let b=c(t,0,0,0,.16,-.11,-.12);f(b,2842697,2.64,3.14,.105,.13,0,0,-.21),f(b,r,2.52,3,.31,.08,.02,0,0);for(let A=0;A<5;A++)f(b,13020292,2.515,3.003,.01,.08,.03,0,-.12+A*.055);f(b,4425838,2.65,3.15,.115,.13,0,0,.21);for(let A=-3;A<=3;A++)v(b,s,.345,.04,-1.25,.405*A,0,i/2);let M=c(b,.11,.12,.29,0,0,.1);f(M,16775142,1.83,2.03,.04,.024,0,0,.015),f(M,9555671,1.59,1.48,.025,.01,0,.134,.054),m(M,16764754,.241,.02,.3,.492,.082,i/2),x(M,2913382,.02,[[-.79,-.61],[-.79,.07],[-.33,.39],[.07,-.05],[.44,.142],[.79,-.12],[.79,-.61]],0,0,.1),f(M,4685460,1.59,.46,.022,.008,0,-.38,.12);for(let A=0;A<3;A++)f(M,r,.29+.15*A,.023,.01,.01,.32-A*.17,-.26-A*.1,.14);f(M,14859384,.7,.2,.027,.006,0,1.01,.077,0,0,-.08),f(b,15572321,.09,3.18,.039,.01,1.09,0,.301),f(b,16745593,.38,.39,.051,.04,.85,-1.57,-.03)}if(e==="model"||e==="editorial"){let b=e==="editorial",M=b?5409947:10818374,A=b?9158068:14772089;p(t,s,.044,[[0,.96,0],[0,1.17,0],[.21,1.43,0],[.13,1.64,0],[-.12,1.64,0],[-.22,1.5,0]]),p(t,s,.055,[[-.96,.62,0],[-.23,.92,0],[0,.97,0],[.23,.92,0],[.96,.62,0]]);let S=new Mt;S.moveTo(-.61,.84),S.lineTo(-.42,.897),S.quadraticCurveTo(0,.16,.42,.897),S.lineTo(.61,.84),S.bezierCurveTo(.54,.47,.28,.03,.47,-.28),S.lineTo(1.02,-1.39),S.quadraticCurveTo(0,-1.67,-1.02,-1.39),S.lineTo(-.47,-.28),S.bezierCurveTo(-.28,.03,-.54,.47,-.61,.84),d(t,M,S,.33,0,0,.02);for(let y=-2;y<=2;y++)x(t,A,.04,[[y*.14,-.14],[y*.38-.05,-1.48+Math.abs(y)*.04],[y*.38+.1,-1.47+Math.abs(y)*.04]],0,0,.201);f(t,o,.884,.146,.42,.05,0,-.083,.03),f(t,s,.24,.15,.02,.025,0,-.083,.255);for(let y of[-1,1])p(t,r,.018,[[.405*y,.88,.21],[.23*y,.63,.218],[0,.528,.22]]);g(t,s,.06,0,.471,.232),t.rotation.y=b?.41:-.39}if(e==="wardrobe"){for(let b of[-1,1]){let M=c(t,0,0,0,0,0,b*.022);M.scale.x=b,x(M,7443648,.47,[[-.012,1.29],[.666,1.29],[.77,.78],[.603,-.43],[.945,-1.45],[.15,-1.45],[0,.44]],0,0,0),p(M,4218247,.018,[[.61,1.24,.247],[.7,.78,.247],[.55,-.43,.247],[.859,-1.425,.247]]),p(M,r,.012,[[.26,1.26,.251],[.4,.92,.25],[.678,.85,.25]]),f(M,4284561,.759,.118,.5,.015,.54,-1.403,0),f(M,10402523,.091,.29,.06,.016,.398,1.278,.305),g(M,s,.033,.389,.951,.255)}f(t,4877977,1.41,.214,.55,.03,0,1.31,0),m(t,a,.076,.04,0,1.301,.303,i/2),p(t,r,.012,[[.075,1.165,.27],[.08,.79,.275],[0,.668,.27]]),t.rotation.z=-.119}if(e==="closet"){for(let b of[-1,1]){p(t,9386287,.077,[[-.6,.36,.26*b],[-.56,1.16,.24*b],[0,1.54,.24*b],[.56,1.16,.24*b],[.6,.36,.26*b]]);for(let M of[-.6,.6])v(t,s,.117,.035,M,.424,.39*b)}x(t,9843246,.89,[[-1.31,-1.04],[-1,.36],[1,.36],[1.31,-1.04],[1.15,-1.17],[-1.15,-1.17]],0,0,0),f(t,11815742,2.19,.64,.163,.19,0,.013,.485);for(let b of[-1,1])p(t,15770493,.016,[[b*.967,.236,.585],[b*1.016,-.07,.585],[b*.858,-.206,.585],[0,-.215,.585]]);f(t,s,.411,.333,.129,.06,0,-.245,.586),f(t,o,.192,.096,.051,.04,0,-.245,.658);for(let b of[-.91,.91])m(t,s,.079,.119,b,-1.232,.28);t.rotation.set(.24,-.45,.035)}if(e==="palette"&&([4020563,5672618,9999038,13203355,16160873,15253354].forEach((M,A)=>{let S=c(t,0,-1.22,(A-2.5)*.089,0,0,(A-2.5)*.365);f(S,r,.71,2.91,.065,.066,0,1.167,0);for(let y=0;y<3;y++)f(S,new Xe(M).lerp(new Xe(r),y*.235).getHex(),.649,.59,.013,.012,0,2.29-y*.61,.043);for(let y=0;y<2;y++)f(S,o,.34-y*.144,.024,.008,.01,-.125-y*.072,.556-y*.078,.044)}),m(t,s,.133,.6,0,-1.22,.026,i/2),m(t,o,.06,.04,0,-1.22,.34,i/2),t.rotation.set(.13,.32,-.11)),e==="casting"){m(t,o,.879,.119,0,-1.484,0),m(t,s,.824,.052,0,-1.41,0),m(t,o,.137,.756,0,-1.01,0),m(t,s,.189,.28,0,-1.283,0),p(t,s,.078,[[-.866,.645,0],[-.86,-.276,0],[-.607,-.597,0],[0,-.668,0],[.607,-.597,0],[.86,-.276,0],[.866,.645,0]]);let b=c(t,0,.511,0,.226);f(b,3689828,1.232,1.92,.875,.43,0,0,0),f(b,1515308,1.128,1.76,.051,.36,0,0,.474);for(let M=-6;M<=6;M++)f(b,a,1.16-Math.max(0,Math.abs(M)-4)*.106,.069,.085,.029,0,M*.124,.51);f(b,s,.15,1.8,.082,.06,0,0,.568);for(let M of[-1,1])m(t,o,.171,.405,M*.79,.499,0,0,0,i/2);m(b,o,.176,.085,0,-.39,.637,i/2),m(b,16737617,.087,.033,0,-.39,.687,i/2),t.rotation.set(.196,-.389,.014)}return t}var u2=["yarn","hotel","bento","bag","gift","scent","stage","cookie","villa","tee","cloche","press","date","cloche","balloons","gift","course","speaker","label","bowl","camera","camera","gift","gift","bouquet","villa","label","bouquet","bento","bouquet","medal","label","bouquet","pot","bouquet","garden","tee","bus","wedding","press","bear","fabric","gift","coffee","press","bottle","stage","parcel","slate","panel","stage","course","fabric","press","mic","slate","course","basket","apron","coffee","bouquet","till","tea","truck"],h2={promo:"till",casebook:"date",curry:"bowl",spring:"cake",transcript:"mic",gifts:"gift",harvest:"basket",meal:"cloche",kajitsu:"truck",clay:"pot",print:"press",soy:"bottle",label:"label",studio:"camera",takeout:"bento",tea:"tea",cake:"cake","proposal-0":"cloche","proposal-1":"cookie","proposal-2":"bento","proposal-3":"bowl","more-mobile":"panel","more-themes":"press"},$0=[[4440496,1139831,16755810],[15827307,11680092,16565086],[7709183,3752091,8252884],[10126830,6895752,16751795],[16758870,13195567,6673606],[7587816,1402509,16746083],[16030640,10040930,16765808],[10802557,2387049,15768664]],Ui=Math.PI;function K0(n={}){let{id:e="",title:t="",info:i="",terms:r=""}=n,s=Number(e.split("-")[1])||0,o=s||Array.from(e+t).reduce((P,D)=>(P*71+D.codePointAt(0))%8191,17),a=h2[e.replace(/^cp-/,"")]||u2[s-1]||(Object.entries({\u82B1:"bouquet",\u651D:"camera",\u5305\u88DD:"parcel",\u8336:"tea",\u70D8\u7119:"cake",\u670D\u98FE:"tee",\u8A02\u4F4D:"date",\u5496\u5561:"coffee",\u51FA\u8CA8:"truck",\u5370\u5237:"press"}).find(([P])=>(t+i+r).includes(P))||[])[1]||"till",l=new nt;l.name="Trade \u2022 "+a;let[c,h,u]=$0[(o*3+Math.floor(o/8))%$0.length].map(P=>new Xe(P).offsetHSL((o*37%89-44)*.001,.012,(o%7-3)*.008).getHex()),f=16773589,d=16760434,m=1976643,v=8644042,g=1672826,p=16209747,x=6829879,b=16645106,M=new Map,A=new Map;function S(P,D,I,N,j,se,de=0,ve=0,Pe=0){M.has(I)||M.set(I,new mt({color:I,metalness:I===d?.62:.095,roughness:I===d?.31:.45})),A.has(P)||A.set(P,D());let Se=new Ge(A.get(P),M.get(I));return Se.position.set(N,j,se),Se.rotation.set(de,ve,Pe),l.add(Se),Se}function y(P,D,I,N,j,se,de,ve=.045){return ve=Math.min(ve,N*.48,j*.48,se*.48),S("b"+[N,j,se,ve],()=>{if(ve<.009)return new Ut(N,j,se);let Pe=new Ut(N,j,se,3,3,3),Se=Pe.attributes.position,ae=Pe.attributes.normal,he=new k,le=new k,be=new k(N/2-ve,j/2-ve,se/2-ve),O=be.clone().negate();for(let $=0;$<Se.count;$++){he.fromBufferAttribute(Se,$);for(let te of["x","y","z"])Math.abs(he[te])<be[te]+ve*.5&&(he[te]=Math.sign(he[te])*be[te]);le.copy(he).clamp(O,be),he.sub(le).normalize(),ae.setXYZ($,he.x,he.y,he.z),le.addScaledVector(he,ve),Se.setXYZ($,le.x,le.y,le.z)}return Pe},de,P,D,I)}function _(P,D,I,N,j,se,de,ve=0){let Pe=S("sphere",()=>new Pt(1,18,12),de,P,D,I,0,0,ve);return Pe.scale.set(N,j,se),Pe}function w(P,D,I,N,j,se,de=N,ve=0,Pe=40){return S("c"+[N,de,j,Pe],()=>new Ct(N,de,j,Pe),se,P,D,I,ve)}let L=(P,D,I,N,j,se)=>w(P,D,I,N,j,se,N,Ui/2),C=(P,D,I,N,j,se,de=0)=>S("r"+[N,j],()=>new Rt(N,j,9,42),se,P,D,I,de),B=(P,D,I,N,j,se)=>C(P,D,I,N,j,se,Ui/2);function G(P,D,I){let N=P.map(j=>new k(...j));return S("l"+P.flat(),()=>new jn(new Ln(N),Math.max(8,P.length*5),D,8,!1),I,0,0,0)}function Z(P,D,I,N=0,j=0,se=0,de=.026){let ve=new Mt(P.map(Pe=>new ye(...Pe)));return S("p"+[...P.flat(),D,de],()=>new sn(ve,{depth:D,bevelThickness:de,bevelSize:de,bevelSegments:3}),I,N,j,se-D/2)}let U=(P,D,I,N,j,se)=>y(P,D,I,N,j,.045,se,.015),Y=(P,D,I)=>{for(let N=0;N<P;N++){let j=N*2*Ui/P;I(D*Math.cos(j),D*Math.sin(j),j,N)}};function V(P,D,I,N=.18){L(P,D,I,N,.055,f),L(P,D,I+.032,N*.79,.022,h),U(P,D,I+.05,N*.95,N*.21,d).rotation.z=.65,U(P,D,I+.05,N*.21,N*.95,d).rotation.z=.65}function q(P,D,I,N,j){Y(5,N*.58,(se,de,ve)=>_(P+se,D+de,I,N*.56,N*.37,N*.4,j,ve)),_(P,D,I+N*.32,N*.4,N*.4,N*.31,d)}function z(P,D,I,N){for(let j of[-1,1]){let se=C(P+j*N*.31,D+N*.1,I,N*.24,.055,d);se.scale.set(1.43,.78,1),se.rotation.z=j*.46}_(P,D,I,.14,.13,.15,u)}let F=()=>{for(let P of[-.65,.65])for(let D of[-.37,.37])w(P,-.68,D,.074,.3,d,.056)},J=a==="truck"||a==="bus";switch(a){case"pot":case"garden":case"bouquet":{let P=a==="pot",D=a==="garden",I=P?[[.06,-.83],[.49,-.83],[.5,-.74],[.67,-.47],[.73,-.21],[.69,.07],[.55,.25],[.41,.34],[.35,.55],[.39,.73],[.32,.74],[.27,.57],[.22,.28],[.02,.11]]:[[.03,-.94],[.41,-.94],[.52,-.83],[.61,-.5],[.54,-.35],[.42,-.22],[.32,-.17],[.32,0],[.27,.01],[.26,-.2],[.01,-.32]];if(S("vase",()=>new ui(I.map(j=>new ye(...j)),s===30?12:48),c,0,0,0),B(0,P?.73:0,0,P?.355:.305,.038,d),B(0,P?-.73:-.84,0,.51,.025,d),P){B(0,-.24,0,.73,.042,h),B(0,-.11,0,.72,.016,f);for(let j of[-1,1])G([[j*.47,.3,0],[j*.86,.4,0],[j*.88,.02,0],[j*.71,-.17,0]],.06,c);break}let N=D?4:3+o%3;for(let j=0;j<N;j++){let se=(j/(N-1)-.5)*(D?.85:1.32),de=(D?.72:.92)-Math.abs(se)*.67+.07*Math.cos(o+j),ve=j%2?.13:-.12;G([[se*.15,-.28,0],[se*.35,.16,ve*.5],[se,de,ve]],.024,g),_(se*.67+(se<=0?-.14:.14),.26,ve,.085,.24,.067,j%2?v:g,se>0?-.83:.83),D?_(se,de-.13,ve,.13,.22,.085,j%2?g:v,-se):q(se,de,ve,.21+j%2*.035,[u,f,p,c][j%4])}if(D){for(let j of[0,Ui/2])C(0,.27,0,.72,.018,d).rotation.y=j;B(0,.27,0,.72,.018,d)}break}case"cookie":case"cake":{let P=a==="cake";if(w(0,-.5,0,1.04,.09,h),B(0,-.45,0,.99,.024,d),P){for(let D=0;D<5;D++)w(0,-.38+D*.16,0,.84,.16,D%2?f:s?d:c);w(0,.37,0,.86,.16,f),Y(10,.64,(D,I,N,j)=>{_(D,.46,I,.15,.11,.15,b),j%2&&_(D,.6,I,.09,.14,.09,p,N*.03)}),w(0,.66,0,.047,.45,u),_(0,.96,0,.066,.14,.065,d,-.24)}else w(0,-.17,0,.96,.52,c),B(0,.095,0,.94,.03,d),Y(6,.57,(D,I,N,j)=>{w(D,.18,I,.262,.19,j%2?d:x),Y(4,.12,(se,de)=>_(D+se,.28,I+de,.045,.028,.045,j%2?x:f))}),q(0,.26,0,.218,u);break}case"gift":case"parcel":{let P=a==="parcel",D=1.3+o%3*.16,I=.84+o%4*.105;if(y(0,0,0,D,I,1.26,P?d:h,.07),P){y(0,I/2,0,D-.076,.025,1.18,x);for(let N of[-1,1])y(N*(D/2+.23),I/2+.17,0,.6,.05,1.22,d).rotation.z=N*.61,y(0,I/2+.18,N*.76,D,.05,.48,f).rotation.x=-N*.83;V(0,0,.66)}else y(0,I*.48,0,D+.09,.22,1.34,c),y(0,.052,0,.245,I+.18,1.36,u,.014),y(0,.052,0,D+.12,I+.17,.18,u,.013),z(0,I/2+.2,0,.85),o%2&&V(.38,.14,.68,.142);break}case"coffee":case"tea":case"cloche":case"bowl":case"bento":case"basket":{if(a==="coffee"||a==="tea"){w(0,-.59,0,.94,.12,c,.76),B(0,-.54,0,.91,.024,d);let P=a==="tea"?.61:.68;if(C(.69,.02,0,.322,.081,h),w(0,0,0,P,1,h,.45),B(0,.5,0,P,.04,f),w(0,.51,0,P-.042,.035,a==="coffee"?x:13074999),a==="tea")G([[.13,.55,.15],[.27,.59,.57],[.28,.23,.63]],.012,f),y(.28,.115,.64,.2,.26,.027,u).rotation.z=.1,_(-.15,.54,-.13,.092,.015,.2,v).rotation.y=.8;else for(let D=0;D<3;D++)_(0,.534+D*.003,-.22+D*.195,.21-D*.036,.012,.086,f);V(-.11,-.02,P-.063,.19);for(let D=0;D<2;D++)G([[-.28+D*.34,.67,-.17],[-.19+D*.34,.84,-.17],[-.28+D*.34,1.04,-.17]],.022,f)}else if(a==="cloche")w(0,-.41,0,1.08,.12,h,.94),B(0,-.35,0,1.04,.028,d),S("dome",()=>new Pt(.9,36,18,0,2*Ui,0,Ui/2),c,0,-.32,0),w(0,.59,0,.09,.16,d),_(0,.71,0,.18,.109,.18,d);else{let P=a==="bowl",D=a==="basket";if(P)w(0,-.2,0,.9,.65,h,.48),B(0,.13,0,.89,.037,c);else if(y(0,-.25,0,1.74,.65,1.24,D?d:h,.105),y(0,.05,0,1.81,.13,1.3,c,.04),y(0,.13,0,1.66,.05,1.16,f),D){G([[-.8,0,0],[-.72,.86,0],[0,1.02,0],[.72,.86,0],[.8,0,0]],.054,d);for(let I=0;I<9;I++)U(-.73+.18*I,-.26,.622,.064,.49,x)}else y(0,.2,0,.07,.19,1.14,h);for(let I=0;I<6;I++){let N=(I<3?-1:1)*(.36+Math.sin(I)*.067);_(N,.17+I%2*.074,(I%3-1)*.34,.26,.228,.25,[f,g,v,p,d,x][(I+o)%6])}if(!D)for(let I of[-.14,.05])y(.08,.49,I,1.88,.043,.055,d).rotation.y=.34}break}case"truck":case"bus":{let P=a==="bus";y(0,-.28,0,2.48,.3,1.03,m,.09),y(.8,.12,0,.91,.99,1.06,c,.13),y(.93,.29,0,.48,.45,1.09,m,.072),y(1.23,.3,0,.066,.44,.85,m,.03).rotation.z=.07,y(1.243,-.19,0,.07,.22,.54,h);for(let D of[-.34,.34])y(1.262,-.185,D,.09,.12,.14,f);y(-.46,.22,0,1.63,1.18,1.11,P?c:f,.094),y(-.46,.81,0,1.54,.06,1,h);for(let D of[-1,1]){if(P)for(let I=0;I<3;I++)y(-.97+I*.48,.3,D*.553,.39,.45,.045,m);else{for(let I of[.11,.23,.35])y(-.47,I,D*.56,.94,.054,.018,u);L(-.49,.26,D*.59,.279,.05,h),L(-.49,.26,D*.63,.14,.04,d)}y(-.4,-.06,D*.56,1.53,.072,.034,u);for(let I of[-.82,.8])L(I,-.43,D*.5,.302,.235,m),L(I,-.43,D*.628,.185,.038,f),L(I,-.43,D*.66,.083,.04,d)}break}case"villa":case"hotel":{let P=a==="hotel",D=s===26;y(0,-.79,0,2.23,.12,1.55,h,.07);let I=(N,j,se,de)=>{y(N,j,0,se,de,1.07,f,.035),P?y(N,j+de*.5,0,se+.12,.14,1.18,c):Z([[-se*.57,0],[0,.43],[se*.57,0]],1.26,h,N,j+de*.5),U(N,j-de*.5+.3,.557,.24,.6,h);for(let ve of[-1,1])for(let Pe=0;Pe<(P?3:2);Pe++){let Se=j+.32-Pe*.397;U(N+ve*se*.33,Se,.554,.22,.24,c),U(N+ve*se*.33,Se-.119,.583,.252,.038,d)}};if(D?(I(-.49,-.12,.82,1.22),I(.45,-.217,.83,1.03)):I(-.107,P?.04:-.12,1.47,P?1.54:1.22),P){U(-.1,.877,.6,1.03,.255,m);for(let N=-2;N<=2;N++)L(-.1+N*.178,.88,.629,.056,.05,d)}else w(.92,-.47,.52,.041,.59,x),_(.92,-.09,.51,.208,.37,.2,g);break}case"camera":{let P=s===22?.88:.55;y(0,0,0,1.96,1.21,.74,m,.126),y(0,.401,0,1.94,.376,.74,c,.052),y(-.79,-.077,.35,.32,.869,.277,h,.08),y(.12,.63,0,.689,.38,.57,h,.074),y(.102,.666,.297,.331,.146,.074,f),w(-.626,.667,0,.151,.172,d),w(.74,.645,0,.138,.124,m),L(.1,-.04,.39,.589,.12,d),L(.1,-.04,.47+P*.5,.516,P,m);for(let D=0;D<5;D++)C(.1,-.04,.52+P*D/5,.513,.022,D===3?u:h);L(.1,-.04,.5+P,.454,.04,h),L(.1,-.04,.535+P,.327,.04,1055027),_(.025,.09,.562+P,.108,.056,.015,v,-.55),s===21&&(y(.097,.955,0,.59,.39,.31,m),y(.097,.969,.165,.474,.244,.031,f));break}case"slate":{y(0,-.174,0,1.86,1.19,.244,m,.062);let P=(D,I,N)=>{y(D,I,0,1.85,.219,.283,h,.02).rotation.z=N;for(let j=-3;j<=3;j++)U(D+j*.251*Math.cos(N),I+j*.251*Math.sin(N),.161,.106,.236,f).rotation.z=N-.498};P(0,.396,0),P(-.02,.843,s===49?.257:.164),U(-.767,.577,.173,.246,.51,d).rotation.z=.052,L(-.76,.657,.213,.066,.038,m);for(let D=0;D<3;D++)U(.09,.053-D*.154,.124,1.26-D*.166,.042,c);for(let D=0;D<5;D++)U(-.53+D*.263,-.524,.13,.18,.173,[c,f,u,p,v][D]);break}case"mic":{w(0,-.899,0,.524,.135,h),w(0,-.67,0,.061,.45,d),G([[-.624,.25,0],[-.565,-.412,0],[0,-.535,0],[.565,-.412,0],[.624,.25,0]],.063,c),y(0,.255,0,.862,1.397,.693,m,.29);for(let P of[-1,1])w(.558*P,.194,0,.106,.34,d).rotation.z=Ui/2;for(let P=0;P<7;P++)U(0,.688-P*.107,.342,.695-Math.abs(P-3)*.05,.053,P===5?u:f);L(0,-.181,.347,.056,.021,p);break}case"speaker":{y(0,0,0,1.263,1.83,.968,c,.125),y(0,0,.46,1.128,1.695,.128,m,.085);for(let[P,D]of[[.54,.229],[-.237,.48]])L(0,P,.544,D,.065,h),C(0,P,.59,D,.036,d),L(0,P,.579,D*.716,.043,m),_(0,P,.644,D*.423,D*.423,D*.164,c);break}case"course":case"stage":case"wedding":{let P=a==="course",D=a==="wedding";if(y(0,-.78,0,2.26,.128,1.62,h,.068),D){G([[-.805,-.734,0],[-.804,.426,0],[-.566,.84,0],[0,1.013,0],[.566,.84,0],[.804,.426,0],[.805,-.734,0]],.069,d);for(let I=0;I<6;I++)q(-.795+.027*I*I,-.011+I*.183,.083,.18,[c,f,u][I%3]);C(-.102,.234,0,.259,.039,d),C(.102,.234,.072,.259,.039,d)}else{if(y(0,.226,-.52,1.96,1.285,.164,d,.062),y(0,.225,-.431,1.821,1.136,.073,P?g:m),P){for(let N=0;N<4;N++)U(-.267,.551-N*.171,-.368,.858-N*.123,.044,f);C(.476,.244,-.378,.234,.027,u),U(.476,.244,-.346,.38,.044,f).rotation.z=.86}else{for(let N of[-1,1])for(let j=0;j<3;j++)_(N*(.904-.116*j),.157,-.357,.156,.701,.119,j%2?h:c);for(let N=0;N<5;N++)L((N-2)*.242,.626,-.365,.048,.088,d)}let I=o%2?2:1;for(let N of[-1,1])y(N*.837,-.46,-.525,.088,.59,.094,h);for(let N=0;N<I;N++)for(let j=-1;j<=1;j++){let se=j*.539,de=.014+N*.506;y(se,-.499,de,.393,.093,.314,N===0?u:c),y(se,-.369,de+.146,.391,.307,.087,N===0?u:c),w(se,-.64,de,.052,.19,d)}}break}case"tee":case"apron":case"bag":{if(a==="bag"){C(0,.43,0,.466,.076,x),y(0,-.169,0,1.624,1.21,.728,x,.134),y(0,.145,.384,1.583,.597,.145,h,.073);for(let P of[-1,1])U(.451*P,-.097,.461,.139,1.101,d);V(0,-.131,.466)}else if(Z([[-.393,.783],[-.174,.604],[.174,.604],[.393,.783],[.657,.65],[1.023,.172],[.704,-.077],[.511,.111],[.511,-.836],[-.511,-.836],[-.511,.111],[-.704,-.077],[-1.023,.172],[-.657,.65]],.283,c),G([[-.378,.769,.14],[0,.482,.146],[.378,.769,.14]],.058,f),a==="apron"){y(0,-.269,.193,.985,1.171,.119,h);for(let P of[-1,1])U(.321*P,.486,.179,.115,.552,x),L(.321*P,.28,.256,.05,.026,d),U(.234*P,-.422,.269,.397,.383,c)}else{V(s===37?.224:0,.131,.183,s===37?.142:.286);for(let P=0;P<2;P++)U(0,-.615+P*.092,.148,1.036,.049,P?u:h)}break}case"yarn":case"fabric":{if(a==="yarn"){_(0,0,0,.793,.793,.793,h);for(let P=-5;P<=5;P++){let D=P*.112,I=Math.sqrt(.65-D*D),N=C(D*.816,D*.577,0,I,.057,c);N.rotation.set(0,Ui/2,0),N.rotateX(.61)}for(let P of[-1,1])G([[P*.42,.37,0],[P*.605,.964,0]],.041,d),_(P*.605,.964,0,.105,.105,.105,u);G([[.01,-.678,.345],[.59,-.789,.355],[.919,-.748,.577],[1.22,-.796,.385]],.054,c)}else{for(let P=0;P<4;P++){let D=Math.sin(P)*.11;y(D,-.552+P*.342,0,1.7,.35,1.243,[c,f,h,u][P],.154);for(let I=0;I<2;I++)U(.418+D+.147*I,-.548+P*.342,.621,.049,.201,I?h:d)}s===53&&_(0,.685,0,.241,.091,.256,h)}break}case"bear":{for(let P of[-1,1])_(.49*P,.676,0,.219,.229,.149,c),_(.49*P,.676,.125,.133,.14,.074,u),_(.434*P,-.267,0,.166,.346,.209,c,P*.406),_(.324*P,-.691,.116,.247,.264,.289,c);_(0,-.287,0,.456,.53,.372,c),_(0,.346,0,.668,.542,.466,c),_(0,.196,.413,.305,.202,.127,f);for(let P of[-.244,.244])_(P,.412,.435,.073,.09,.061,m);_(0,.258,.532,.079,.056,.046,x),z(0,-.18,.386,.5);break}case"scent":case"bottle":{a==="scent"?(y(0,-.173,0,1.35,1.277,.778,c,.232),y(0,-.218,.397,.841,.725,.048,f,.023),q(0,-.219,.457,.238,h),w(0,.513,0,.255,.159,d),w(0,.689,0,.167,.251,h),w(0,.892,0,.415,.151,d,.27,0,8),w(0,1.02,0,.216,.112,u,.414,0,8)):(w(0,-.178,0,.522,1.416,f),w(0,.64,0,.26,.261,f,.522),w(0,.809,0,.254,.149,f),w(0,.957,0,.301,.224,h),Y(18,.297,(P,D)=>w(P,.954,D,.012,.176,c,.012,0,6)),w(0,-.159,0,.537,.834,c),B(0,-.575,0,.532,.026,d),V(0,-.115,.53,.185));break}case"press":case"panel":case"label":{if(a==="press"){F(),y(0,-.124,0,1.989,1.018,1.113,c,.148),y(0,-.182,.532,1.642,.368,.118,m,.052),y(0,.424,-.171,1.569,.089,.706,h),y(0,.705,-.271,1.238,.729,.044,f).rotation.x=-.143;for(let P=0;P<4;P++)U(-.377+P*.25,.793,-.236,.184,.191,[c,h,u,p][P]);y(0,-.237,.761,1.326,.061,.837,f);for(let P=0;P<4;P++)y(-.443+P*.29,-.2,.943,.226,.019,.256,[m,c,h,u][P]);L(.688,.166,.554,.085,.068,v),L(.431,.166,.554,.064,.064,h)}else if(a==="panel"){for(let P=0;P<5;P++)y((2-P)*.115,(P-2)*.168,(P-2)*.105,1.369,1.24,.094,[c,f,h,u,m][P]).rotation.z=(P-2)*.103;for(let P=0;P<4;P++)U(-.193,.635-P*.235,.276,.724-P*.092,.059,[c,h,u,f][P]).rotation.z=.2;L(.232,.098,.276,.106,.04,d)}else{let P=s===27||s===32;L(-.344,.125,0,.797,1.017,f),L(-.344,.125,.52,.733,.028,c),L(-.344,.125,.543,.396,.027,d),L(-.344,.125,.583,.269,.031,m),C(-.344,.125,.572,.611,.019,h),y(.41,-.67,0,1.663,.054,1.01,f);for(let D=0;D<3;D++){let I=[h,c,u][D];P?w(.765,-.619,(D-1)*.314,.141,.056,I):y(.765,-.623,(D-1)*.313,.673,.039,.247,I)}}break}case"date":case"till":{if(a==="date"){y(0,0,0,1.737,1.6,.445,f,.092),y(0,.537,0,1.809,.563,.51,h,.059);for(let D=-1;D<=1;D++)C(D*.521,.787,0,.176,.047,d).rotation.y=Ui/2;for(let D=0;D<15;D++){let I=(D%5-2)*.296,N=.05-Math.floor(D/5)*.28;D===o%15?(L(I,N,.282,.13,.083,u),U(I-.036,N-.015,.339,.079,.033,f).rotation.z=-.8,U(I+.034,N,.339,.114,.032,f).rotation.z=.85):y(I,N,.243,.158,.117,.074,D%5===4?c:h)}}else{y(0,-.165,0,1.374,1.645,.667,h,.143),y(0,.262,.337,1.159,.45,.054,m);for(let D=0;D<5;D++)U(-.372+D*.188,.251,.376,.099,.191,D===4?d:v);for(let D=0;D<3;D++)for(let I=0;I<4;I++)y(-.417+I*.278,-.19-D*.284,.384,.212,.218,.173,I===3?u:(I+D)%3?f:c);y(0,.819,-.046,.873,.532,.062,f);for(let D=0;D<3;D++)U(-.065,.995-D*.104,0,.569-D*.079,.021,m)}break}case"medal":{for(let D of[-1,1])y(D*.283,-.578,-.114,.416,.786,.072,h).rotation.z=D*.321,y(D*.295,-.6,-.048,.077,.718,.052,u).rotation.z=D*.321;L(0,.228,0,.738,.213,d),L(0,.228,.124,.65,.061,h),C(0,.228,.166,.564,.026,c);let P=[];for(let D=0;D<10;D++){let I=D*Ui*.2,N=D%2?.22:.448;P.push([N*Math.sin(I),N*Math.cos(I)])}Z(P,.145,d,0,.228,.216);break}case"balloons":{w(0,-1,0,.363,.135,h);for(let P=0;P<5;P++){let D=(P-2)*.336,I=.847-Math.abs(P-2)*.298,N=P%2?.36:-.24;G([[0,-.946,0],[D*.71,-.524,N*.634],[D,I-.318,N]],.015,d),_(D,I,N,.321,.431,.321,[c,u,h,f,c][P],-D*.42),_(D-.093,I+.188,N+.258,.044,.081,.036,f,-.38),w(D,I-.414,N,.023,.089,d,.061)}break}}l.rotation.order="YXZ";let W=["cake","cookie","bento","bowl","coffee","tea","basket","fabric"].includes(a),H=["tee","apron","date","till","medal","bag","slate","panel"].includes(a);return l.rotation.x=W?.398:H?.105:.212,l.rotation.y=J?-.62:(o%2?1:-1)*(H?.276:.36),(a==="camera"||a==="label")&&(l.rotation.y=-.414),l.userData.trade=a,l}function Q0(n){let e=n.id;if(n.cat!==3&&!["game","letter","volley","rank","mod","mahjong","translate","crew","unity"].includes(e))return;let t=Math.PI,i=t/2,r=2106421,s=16759909,o=3238838,a=12900079,l=16773337,c=16735057,h=4963762,u=new nt,f=new Map;u.rotation.set(.18,-.39,-.035);function d(S,y,_,w,L,C=0,B=0,G=0){return S.add(y),y.position.set(_,w,L),y.rotation.set(C,B,G),y}function m(S,y,_,...w){return f.has(_)||f.set(_,new mt({color:_,metalness:[a,s].includes(_)?.54:.09,roughness:.37,side:wt})),d(S,new Ge(y,f.get(_)),...w)}function v(S,y,_,w,L,C,...B){let G=_/2-C,Z=w/2-C,U=new Mt;U.absarc(G,-Z,C,-i,0),U.absarc(G,Z,C,0,i),U.absarc(-G,Z,C,i,t),U.absarc(-G,-Z,C,t,1.5*t),U.closePath();let Y=Math.min(.035,L/5);return m(S,new sn(U,{depth:L-2*Y,bevelSegments:3,bevelSize:Y,bevelThickness:Y,curveSegments:4}).translate(0,0,-L/2+Y),y,...B)}let g=(S,y,_,w,...L)=>m(S,new Rt(_,w,8,48),y,...L),p=(S,y,_,...w)=>m(S,new Pt(_,30,18),y,...w),x=(S,y,_,w,...L)=>m(S,new Ct(_,_,w,40),y,...L),b=(S,...y)=>d(S,new nt,...y);function M(S,y,_,w,...L){let C=_ instanceof Mt?_:new Mt(_.map(([Z,U])=>new ye(Z,U))),B=Math.min(w*.24,.022),G=new sn(C,{depth:w-2*B,bevelSize:B,bevelThickness:B,bevelSegments:2,curveSegments:16});return m(S,G.translate(0,0,B-w/2),y,...L)}let A=(S,y,_,...w)=>M(S,y,[[-_*.64,_],[-_*.64,-_],[_,0]],.06,...w);if(["volley","rank","translate"].includes(e)){let S=b(u,0,0,0,-.41,.61,e==="rank"?.31:-.68),y=e==="rank"?[s,7158418]:e==="translate"?[h,c]:[16692769,o];p(S,r,1.18,0,0,0);for(let _=0;_<6;_++)for(let w=0;w<2;w++){let L=new Pt(1.214,14,30,_*t/3+w*t/6+.012,t/6-.024,.018,t-.036),C=L.attributes.position;for(let B=0;B<C.count;B++){let G=new k().fromBufferAttribute(C,B);G.applyAxisAngle(new k(0,1,0),.76*G.y),C.setXYZ(B,G.x,G.y,G.z)}L.computeVertexNormals(),m(S,L,w===0?l:y[_%2],0,0,0)}if(e==="rank")for(let _=0;_<3;_++)x(u,_===1?s:r,1.1-_*.11,.12,0,-1.47+_*.12,0)}else if(e==="mahjong")for(let S=-1;S<=1;S++){let y=b(u,S*1.04,-Math.abs(S)*.105,-Math.abs(S)*.21,0,-S*.24,-S*.12);if(v(y,1340004,.94,1.47,.48,.105,0,0,-.08),v(y,l,.94,1.47,.19,.105,0,0,.238),S===0)for(let[_,w,L,C]of[[0,0,.076,1.06],[-.26,.05,.079,.49],[.26,.05,.079,.49],[0,.26,.54,.076],[0,-.16,.54,.076]])v(y,11217705,L,C,.025,.015,_,w,.35);else for(let _=0;_<(S===1?4:3);_++){let w=S===1?(_%2-.5)*.41:(_-1)*.135,L=S===1?(Math.floor(_/2)-.5)*.55:(_-1)*.39;g(y,_%2?o:484947,.133,.029,w,L,.346),x(y,_%2?o:c,.057,.023,w,L,.35,i)}}else if(e==="crew"){let S=b(u,0,0,0,0,0,.21);g(S,11294257,1,.145,0,0,0),g(S,s,1,.032,0,0,.144);for(let y=0;y<8;y++){let _=b(S,0,0,0,0,0,y*t/4);x(_,12148779,.083,1.46,0,.73,0),x(_,s,.108,.072,0,1.235,0),p(_,14057280,.103,0,1.46,0)}x(S,s,.34,.32,0,0,0,i),x(S,r,.237,.06,0,0,.18,i),p(S,s,.112,0,0,.23)}else if(["game","unity"].includes(e)){let S=b(u,0,0,0,.23,0,0);v(S,e==="game"?13190469:o,3,1.83,.51,.23,0,-.43,0,-i),v(S,r,2.94,1.78,.097,.2,0,-.142,0,-i);for(let y=0;y<3;y++)x(S,y===1?a:r,.439-.081*y,.089,-.693,-.062+.079*y,0);x(S,a,.09,.73,-.693,.47,0),p(S,e==="game"?c:h,.36,-.693,.895,0);for(let y=0;y<4;y++){let _=.43+y%2*.557,w=Math.floor(y/2)*.64-.34;x(S,a,.227,.074,_,-.054,w),x(S,[s,h,c,o][y],.188,.121,_,.031,w)}u.rotation.x=.35}else if(e==="cp-harbor"||e==="sea-film"){let S=e==="cp-harbor";u.rotation.set(.24,S?-.24:.33,S?-.025:.06),x(u,1590642,1.51,.19,0,-.71,0),x(u,S?4431280:4374470,1.47,.065,0,-.59,0);for(let y=0;y<5;y++){let _=.49+y*.207;v(u,S?s:l,.93-y*.134,.054,.026,.023,(S?.46:0)+.092*(y%2),-.549,_,-i),v(u,11267563,.21,.046,.026,.019,(y%2?-1:1)*(1.15-y*.12),-.55,_,-i)}if(S){x(u,16746329,.816,.148,.55,-.01,-.64,i),x(u,16761953,.689,.035,.55,-.01,-.554,i);for(let _=0;_<6;_++){let w=b(u,.55,-.01,-.64,0,0,.16+_*.47);v(w,s,.059,_%2?.222:.121,.055,.026,0,1.011,0)}let y=b(u,-.645,-.556,.041);x(y,r,.51,.16,0,.078,0);for(let _=0;_<4;_++)m(y,new Ct(.343-_*.041,.384-_*.041,.31,32),_%2?c:l,0,.312+_*.31,0);v(y,r,.153,.278,.045,.071,0,.301,.373),x(y,r,.389,.081,0,1.43,0),x(y,s,.252,.331,0,1.63,0);for(let _ of[-.221,.221])x(y,r,.026,.34,_,1.63,.15);m(y,new Ko(.419,.308,32),c,0,1.94,0),p(y,s,.068,0,2.112,0)}else{let y=b(u,0,-.522,0,0,0,-.056);M(y,2180980,[[-1.35,.49],[-.91,0],[.77,0],[1.36,.49]],.57,0,0,0),v(y,c,2.68,.084,.63,.039,0,.49,0);for(let w=-2;w<=2;w++)x(y,l,.067,.06,w*.38,.248,.299,i);x(y,s,.041,2.08,-.19,1.532,0);let _=new Mt;_.moveTo(-.109,.655),_.lineTo(-.109,2.361),_.quadraticCurveTo(1.101,1.172,1.128,.655),_.closePath(),M(y,l,_,.116,0,0,0),M(y,16755789,[[-1.201,.649],[-.292,.649],[-.292,2.047]],.121,0,0,0),M(y,c,[[-.211,2.555],[-.79,2.41],[-.211,2.249]],.074,0,0,0)}}else if(e==="cp-seatfilm"){u.rotation.set(.337,-.62,-.073);for(let _ of[-.642,.642]){for(let w of[-.55,.55]){let L=b(u,_,-.044,w,.18*Math.sign(-w),0,.12*Math.sign(_));m(L,new Ct(.101,.069,1.369,16),12083762,0,-.672,0),x(L,s,.074,.13,0,-1.295,0)}x(u,12083762,.064,1.23,1.125*_,-.792,0,i),x(u,12083762,.087,1.34,_,.551,-.661,-.135)}v(u,12083762,1.749,1.596,.193,.279,0,0,0,-i),v(u,2132611,1.657,1.507,.187,.275,0,.168,0,-i),v(u,15642216,1.881,.582,.226,.17,0,1.232,-.751,-.135);for(let _ of[-.642,.642])x(u,s,.045,.045,_,1.229,-.627,i-.135);for(let _=-2;_<=2;_++)x(u,15642216,.047,.877,_*.196,.585,-.649,-.135)}else if(e==="cp-recall"){x(u,r,.72,.125,0,-1.395,0),x(u,s,.636,.071,0,-1.303,0),x(u,r,.123,.594,0,-1.01,0);let S=new Rt(.788,.075,10,36,t);m(u,S,s,0,.029,0,0,0,t);for(let _ of[-.788,.788])x(u,s,.075,.464,_,.256,0),x(u,r,.143,.319,_,.457,0,0,0,i),x(u,s,.085,.364,_,.457,0,0,0,i);let y=b(u,0,.451,0,-.19);v(y,2651765,1.29,1.831,.896,.479,0,0,0),v(y,r,1.133,1.636,.066,.459,0,0,.473);for(let _=-4;_<=4;_++)v(y,16763782,1.171-.029*_*_,.07,.074,.032,0,_*.165,.528);v(y,s,.126,1.625,.075,.054,0,0,.562),x(y,r,.211,.077,0,-.163,.628,i),x(y,c,.131,.067,0,-.163,.68,i),u.rotation.y=-.511}else if(e==="letter"){for(let S=0;S<4;S++){let y=S-1.5,_=b(u,y*.402,-Math.abs(y)*.129,.19*S,0,0,-y*.326);v(_,[o,h,c,l][S],1.61,1.107,.121,.048,0,0,0),M(_,[6528734,9692106,16754577,16766122][S],[[-.767,.495],[0,-.169],[.767,.495]],.037,0,0,.08),x(_,S===3?11614002:s,.151,.059,0,-.129,.124,i),g(_,s,.101,.013,0,-.129,.157)}u.rotation.set(.153,-.29,.154)}else if(e==="cp-filmcheck"){let S=new Mt;S.absarc(0,0,1.32,0,t*2);for(let _=0;_<6;_++){let w=new $i,L=_*t/3;w.absarc(.804*Math.cos(L),.804*Math.sin(L),.299,0,t*2,!0),S.holes.push(w)}x(u,r,1.189,.429,0,0,0,i);for(let _ of[-1,1])M(u,a,S,.084,0,0,_*.253),g(u,s,1.229,.026,0,0,_*.304),x(u,r,.376,.092,0,0,_*.325,i),x(u,s,.262,.071,0,0,_*.397,i),x(u,r,.102,.021,0,0,_*.441,i);let y=b(u,.663,-.38,.485,0,0,.72);g(y,c,.481,.071,0,0,0),x(y,s,.092,.28,0,-.602,0),x(y,r,.132,.731,0,-1.043,0),x(y,s,.139,.089,0,-1.391,0),u.rotation.set(.12,-.343,.204)}else if(e==="cp-recut"){let S=b(u,0,.684,-.145,0,0,-.111);v(S,r,2.654,.698,.068,.024,0,0,0);for(let y=-2;y<=2;y++)v(S,y%2?3314316:h,.441,.419,.03,.019,y*.519,0,.053);for(let y of[-.284,.284])for(let _=-6;_<=6;_++)v(S,l,.106,.059,.03,.008,_*.199,y,.053);for(let y of[-1,1]){let _=b(u,0,0,.06*y,0,0,y*.451);M(_,y===1?a:l,[[-.104,-.708],[-.134,.767],[0,1.543],[.103,.03],[.067,-.708]],.106,0,0,0),g(_,y===1?c:14107963,.341,.105,0,-1.049,0).scale.y=1.248}x(u,s,.167,.279,0,0,0,i),v(u,r,.171,.035,.032,.015,0,0,.151,0,0,.731),u.rotation.set(.089,-.247,-.237)}else if(e==="cp-course"){u.rotation.set(.578,-.447,.017);for(let S=0;S<3;S++){let y=b(u,0,.453*(S-1),0,0,[.18,-.12,.06][S]),_=[883061,15628117,3493257][S];for(let w of[-.182,.182])v(y,_,2.277,1.829,.086,.078,0,w,0,-i);v(y,l,2.19,1.698,.295,.081,0,0,0,-i),v(y,_,.149,.39,1.854,.069,-1.052,0,0),v(y,s,.157,.051,.374,.018,.629-S*.233,0,.907),S===2&&(x(y,c,.559,.068,0,.269,0),A(y,l,.296,.021,.331,0,-i))}}else if(e==="cp-batch"){v(u,13203761,2.79,1.789,.117,.114,0,0,-.433),v(u,13203761,1.034,.408,.119,.103,-.875,.923,-.433);for(let S=0;S<3;S++){let y=b(u,0,.45-S*.163,-.262+S*.202,0,0,.121-S*.115);v(y,[o,h,l][S],2.214,1.71,.077,.086,0,0,0);for(let _=0;_<3;_++)v(y,4284549,1.301-_*.142,.05,.025,.02,-.238,.607-.132*_,.049)}v(u,s,2.79,1.39,.142,.139,0,-.224,.449,.174),x(u,1340004,.384,.08,.747,-.209,.542,i+.174);for(let[S,y,_,w]of[[.636,-.229,.194,.792],[.826,-.181,.357,-.712]])v(u,l,.069,_,.053,.024,S,y,.602,.174,0,w)}else if(e==="check"||e==="cp-sync"){let S=e==="cp-sync";v(u,S?l:8089772,2.651,1.788,.171,.13,0,0,0),v(u,r,2.42,1.516,.061,.078,0,0,.119);for(let[y,_,w]of[[-.32,-.353,.794],[.529,-.353,.569],[0,-.567,1.188]])v(u,l,w,.082,.033,.028,y,_,.172);if(S){for(let y of[-.871,.871]){x(u,o,.088,2.9,0,y,0,0,0,i);for(let _ of[-1.45,1.45])p(u,s,.094,_,y,0)}g(u,s,.348,.039,0,.233,.206);for(let[y,_,w,L]of[[0,.337,.218,0],[.074,.167,.192,.827]])v(u,l,.042,w,.029,.017,y,_,.211,0,0,L);x(u,r,.044,.531,0,-1.172,0),x(u,o,.496,.078,0,-1.44,0)}else{let y=b(u,0,.236,.216);g(y,h,.402,.052,0,0,0),v(y,l,.078,.233,.072,.032,-.128,-.067,0,0,0,.752),v(y,l,.078,.431,.072,.032,.084,.014,0,0,0,-.726),u.rotation.z=.168}}else if(e==="cp-cut"||e==="cp-review"){let S=e==="cp-cut";for(let y of[-1,1]){let _=b(u,y*(S?.759:.404),y*(S?0:-.258),y*(S?0:.147),0,S?-.203*y:0,S?0:.113*y),w=S?1.424:2.07,L=S?1.978:1.471;v(_,y===1?16348758:4819385,w,L,.185,.143,0,0,0),v(_,r,w-.146,L-.165,.051,.091,0,0,.113),x(_,y===1?s:h,.375,.043,0,.079,.155,i),A(_,l,.192,.02,.079,.199),v(_,a,w-.479,.039,.031,.016,0,-L*.344,.162),x(_,c,.078,.047,y*.21,-L*.344,.183,i)}u.rotation.set(.168,S?-.126:-.36,S?.068:-.1)}else if(["mod","sound","caption","cue"].includes(e)||/字幕|音響|音樂/.test(n.title||"")){let S=e==="mod"?3432102:e==="cue"?4949358:6642056;v(u,S,3,1.92,.42,.159,0,0,0),v(u,l,2.717,1.23,.05,.105,0,.213,.233),v(u,s,2.66,.124,.026,.018,0,.638,.272),v(u,r,2.127,.572,.047,.271,0,.061,.281);for(let y of[-.747,.747]){x(u,a,.205,.042,y,.061,.314,i),x(u,r,.118,.045,y,.061,.345,i);for(let _=0;_<6;_++)x(u,l,.029,.024,y+.118*Math.cos(_*t/3),.061+.118*Math.sin(_*t/3),.371,i)}v(u,S,.764,.197,.047,.04,0,.061,.32),v(u,r,1.951,.337,.094,.055,0,-.739,.247);for(let y of[-.724,-.354,.354,.724])x(u,a,.068,.04,y,-.738,.305,i);for(let y of[-1.375,1.375])for(let _ of[-.834,.834])x(u,s,.041,.025,y,_,.244,i);u.rotation.z=.14}else if(["affogato","sale","story"].includes(e)||/短片|電影|開箱/.test(n.title||"")){v(u,e==="affogato"?9917240:3565945,2.2,1.42,1.05,.15,-.29,-.29,0),v(u,r,1.86,.39,.074,.067,-.29,-.516,.56);for(let y=0;y<10;y++)v(u,a,.065,.248,.047,.02,-1.076+y*.129,-.516,.618);p(u,c,.094,.396,-.516,.63);for(let y of[-.95,.354]){x(u,r,.612,.552,y,.956,0,i);for(let _ of[-.295,.295]){x(u,s,.61,.052,y,.956,_,i);for(let w=0;w<6;w++)x(u,r,.143,.027,y+.368*Math.cos(w*t/3),.956+.368*Math.sin(w*t/3),_*1.117,i)}x(u,a,.114,.756,y,.956,0,i)}x(u,r,.382,.75,.99,-.196,0,0,0,i),x(u,s,.437,.111,1.328,-.196,0,0,0,i),x(u,2238288,.341,.086,1.421,-.196,0,0,0,i),p(u,9496559,.077,1.482,-.087,.107),u.rotation.y=-.646}else{v(u,e==="cp-board"?3042416:r,2.7,1.83,.32,.108,0,-.257,0);for(let S of[-.791,-.221,.139])v(u,l,2.44,.032,.032,.009,0,S,.182);for(let S of[-.457,.457])v(u,l,.032,.561,.032,.009,S,-.511,.182);for(let S=0;S<2;S++){let y=b(u,-1.35,.561+S*.33,0,0,0,S*.24);v(y,1580067,2.7,.321,.372,.042,1.35,0,0);for(let _=0;_<6;_++)v(y,l,.199,.345,.035,.008,.243+_*.445,0,.207,0,0,S?.538:-.538)}v(u,a,.291,.629,.091,.049,-1.232,.755,.231);for(let S of[-1,1])x(u,r,.061,.041,-1.232,.765+S*.174,.298,i)}return u}function eg(n,e){let t=Pu(n,e)||J0(n)||Q0(n)||co(n);!t&&/^(brief-|cp-|proposal-\d|more-mobile|more-themes)/.test(n.id)&&(t=K0(n)),!t&&n.id==="volume"&&(t=co({id:"hunter"})),t=Z0(n,t,e),t||(t=co({id:"desk"}));let i=new Kt().setFromObject(t),r=i.getSize(new k),s=new nt,o=new nt,a=(t.userData.display?2.38:2.04)/Math.max(r.x,r.y,r.z);return o.add(t),s.add(o),o.position.copy(i.getCenter(new k)).multiplyScalar(-1),s.scale.setScalar(a),s.traverse(l=>{l.isMesh&&(l.castShadow=!0,l.receiveShadow=!0)}),s.updateMatrixWorld(!0),s}function tg(n,e,t){let i=[],r=0,s=new k,o=new k,a=new k;n.traverse(h=>{if(!h.isMesh||!h.geometry.attributes.position)return;let u=h.geometry,f=u.attributes.position,d=u.index,m=d?.count||f.count,v=new Float32Array(Math.floor(m/3)),g=0;for(let x=0;x+2<m;x+=3)s.fromBufferAttribute(f,d?d.getX(x):x),o.fromBufferAttribute(f,d?d.getX(x+1):x+1),a.fromBufferAttribute(f,d?d.getX(x+2):x+2),g+=o.sub(s).cross(a.sub(s)).length(),v[x/3]=g;if(!g)return;let p=Math.pow(Math.abs(h.matrixWorld.determinant()),2/3)*g*(h.material.opacity<.4?.13:1);r+=p,i.push({cdf:v,verts:f,ind:d,limit:r,matrix:h.matrixWorld})});let l=new Float32Array(e*3);if(!i.length)return l;let c=(h,u,f=!1)=>{let d=0,m=u.length-1;for(;d<m;){let v=d+m>>1;(f?u[v].limit:u[v])<h?d=v+1:m=v}return d};for(let h=0;h<e;h++){let{cdf:u,verts:f,ind:d,matrix:m}=i[c(t()*r,i,!0)],v=3*c(t()*u[u.length-1],u),g=Math.sqrt(t()),p=t();s.fromBufferAttribute(f,d?d.getX(v):v).multiplyScalar(1-g),o.fromBufferAttribute(f,d?d.getX(v+1):v+1).multiplyScalar(g*(1-p)),a.fromBufferAttribute(f,d?d.getX(v+2):v+2).multiplyScalar(g*p),s.add(o).add(a).applyMatrix4(m).toArray(l,h*3)}return l}function ng(n){let e=new Set;n.traverse(t=>{if(t.isMesh){e.add(t.geometry);for(let i of[t.material].flat())e.add(i),i.map&&e.add(i.map)}}),e.forEach(t=>t.dispose()),n.removeFromParent()}function ig(n,e,t){let i=new vn().load("atrium.webp",t);i.colorSpace=di;let r=new ft({uniforms:{...e,plate:{value:i}},side:Wt,depthWrite:!1,vertexShader:`varying vec3 wp;
  void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:`uniform sampler2D plate;varying vec3 wp;uniform float t,alpha,burst;uniform vec3 sheen;
  void main(){
   vec2 q=wp.xy/(5.-wp.z);
   vec2 uv=vec2(.70,.512)+q*vec2(.757,1.11);
   float foot=1.-smoothstep(.179,.34,uv.y);
   uv.y+=.018*foot-.057*smoothstep(.58,.96,uv.y);
   float uvY=uv.y;
   vec3 paint=texture2D(plate,clamp(uv,.001,.999)).rgb;
   float wet=1.-smoothstep(.172,.202,uvY);
   float ripple=.6+.19*sin(519.*uvY+sin(q.x*64.+t)+t*2.)+.2*sin(uvY*947.-t);
   float glow=exp(-q.x*q.x*21.);
   paint+=wet*ripple*.105*glow*sheen;
   paint*=smoothstep(-.012,.02,uv.x)*(1.-smoothstep(.972,1.026,uv.x))*smoothstep(-.07,.05,uv.y)*(1.-smoothstep(.996,1.05,uv.y));
   paint*=.74+.17*glow;
   paint+=.012+sheen*.038*glow*burst;
   gl_FragColor=vec4(paint,1.);
  }`}),s=new Ge(new Ut(10,5.4,10),r);s.position.set(0,.03,-.75),s.renderOrder=-20,n.add(s);let o=new nt;o.scale.set(.87,1,.39),n.add(o);let a=new mt({metalness:.9,roughness:.23,color:3556435}),l=new mt({metalness:.65,roughness:.29,color:1450027});function c(g,p,x,b){let M=new Ge(new Ct(g,g,x,144),b);return M.position.y=p,o.add(M),M}c(1.85,-1.35,.092,a),c(1.814,-1.28,.05,l),c(1.77,-1.247,.018,a);let h=new Qt({color:9755644}),u=(g,p,x,b=.006)=>{let M=new Ge(new Rt(g,b,8,156),x);return M.position.set(0,p,0),M.rotation.x=Math.PI/2,o.add(M),M};u(1.82,-1.302,h,.004),u(1.46,-1.235,h,.003),u(1.72,-1.233,l,.012);let f=new Ge(new Ki(.02,1.752,128),new ft({uniforms:e,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`uniform float t,burst;uniform vec3 sheen;varying vec3 p;void main(){float r=length(p);
  vec3 ink=vec3(.055,.074,.10)+sheen*(.44+.25*burst)*exp(-1.7*r*r);
  ink+=.012*sin(180.*r)*vec3(.32,.46,.7)+.035*cos(p.x*3.2);
  gl_FragColor=vec4(ink,1.);}`,side:wt}));f.rotation.x=-Math.PI/2,f.position.y=-1.236,o.add(f);let d=new er(10807295,4,5);d.position.set(-1.2,2,1),n.add(d);let m=new On(16773592,2.14);m.position.set(-3,5,4),n.add(m);let v=new On(14151167,3.4);return v.position.set(2,3,-4),n.add(v),n.add(new Qi(15266047,7759738,1.47)),()=>{let g=e.sheen.value;h.color.setRGB(g.x,g.y,g.z).multiplyScalar(.7+.3*e.burst.value),d.intensity=3.6+e.burst.value*4}}var rg="1.3.32";function cg(n,e,t){return Math.max(n,Math.min(e,t))}function f2(n,e,t){return(1-t)*n+t*e}function d2(n,e,t,i){return f2(n,e,1-Math.exp(-t*i))}function sg(n,e){return(n%e+e)%e}var p2=.05,m2=class{constructor(){De(this,"isRunning",!1);De(this,"value",0);De(this,"from",0);De(this,"to",0);De(this,"currentTime",0);De(this,"lerp");De(this,"duration");De(this,"easing");De(this,"onUpdate")}advance(n){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=n;let t=cg(0,this.currentTime/this.duration,1);e=t>=1;let i=e?1:this.easing(t);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=d2(this.value,this.to,this.lerp*60,n),Math.abs(this.to-this.value)<p2&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(n,e,{lerp:t,duration:i,easing:r,onStart:s,onUpdate:o}){this.from=this.value=n,this.to=e,this.lerp=t,this.duration=i,this.easing=r,this.currentTime=0,this.isRunning=!0,s?.(),this.onUpdate=o}};function g2(n,e){let t;return function(...i){clearTimeout(t),t=setTimeout(()=>{t=void 0,n.apply(this,i)},e)}}var v2=class{constructor(n,e,{autoResize:t=!0,debounce:i=250}={}){De(this,"wrapper");De(this,"content");De(this,"width",0);De(this,"height",0);De(this,"scrollHeight",0);De(this,"scrollWidth",0);De(this,"debouncedResize");De(this,"wrapperResizeObserver");De(this,"contentResizeObserver");De(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});De(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});De(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=n,this.content=e,t&&(this.debouncedResize=g2(this.resize,i),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},ug=class{constructor(){De(this,"events",{})}emit(n,...e){let t=this.events[n]||[];for(let i=0,r=t.length;i<r;i++)t[i]?.(...e)}on(n,e){return this.events[n]?this.events[n].push(e):this.events[n]=[e],()=>{this.events[n]=this.events[n]?.filter(t=>e!==t)}}off(n,e){this.events[n]=this.events[n]?.filter(t=>e!==t)}destroy(){this.events={}}},og=40,_2=.875,x2=new Set(["button","checkbox","image","reset","submit"]);function y2(n,e){return n instanceof HTMLElement?n.matches("button, summary")||n instanceof HTMLInputElement&&x2.has(n.type)?e===" ":n.isContentEditable||n.matches("input, textarea, select, video, audio, embed, object")||n.localName.includes("-")&&!n.shadowRoot:!1}function b2({key:n,shiftKey:e},t,i,r){if(e&&n!==" ")return;let s=t*_2;if(n==="ArrowUp")return{deltaX:0,deltaY:-40};if(n==="ArrowDown")return{deltaX:0,deltaY:og};if(n==="ArrowLeft")return{deltaX:-40,deltaY:0};if(n==="ArrowRight")return{deltaX:og,deltaY:0};if(n==="PageUp")return{deltaX:0,deltaY:-s};if(n==="PageDown")return{deltaX:0,deltaY:s};if(n===" ")return{deltaX:0,deltaY:e?-s:s};if(n==="Home")return{deltaX:0,deltaY:-i};if(n==="End")return{deltaX:0,deltaY:r-i}}var S2=100/6,Dr={passive:!1};function ag(n,e){return n===1?S2:n===2?e:1}var M2=class{constructor(n,e={wheelMultiplier:1,touchMultiplier:1}){De(this,"element");De(this,"options");De(this,"touchStart",{x:0,y:0});De(this,"lastDelta",{x:0,y:0});De(this,"window",{width:0,height:0});De(this,"emitter",new ug);De(this,"onTouchStart",n=>{let{clientX:e,clientY:t}=n.targetTouches?n.targetTouches[0]:n;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:n})});De(this,"onTouchMove",n=>{let{clientX:e,clientY:t}=n.targetTouches?n.targetTouches[0]:n,i=-(e-this.touchStart.x)*this.options.touchMultiplier,r=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:i,y:r},this.emitter.emit("scroll",{deltaX:i,deltaY:r,event:n})});De(this,"onTouchEnd",n=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:n})});De(this,"onWheel",n=>{let{deltaMode:e}=n,{deltaX:t,deltaY:i}=n,r=ag(e,this.window.width),s=ag(e,this.window.height);t*=r,i*=s,t*=this.options.wheelMultiplier,i*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:i,event:n})});De(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=n,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Dr),this.element.addEventListener("touchstart",this.onTouchStart,Dr),this.element.addEventListener("touchmove",this.onTouchMove,Dr),this.element.addEventListener("touchend",this.onTouchEnd,Dr)}on(n,e){return this.emitter.on(n,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Dr),this.element.removeEventListener("touchstart",this.onTouchStart,Dr),this.element.removeEventListener("touchmove",this.onTouchMove,Dr),this.element.removeEventListener("touchend",this.onTouchEnd,Dr)}},lg=n=>Math.min(1,1.001-2**(-10*n)),Ia=new WeakMap,hg=class fg{constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:i=e,smoothWheel:r=!0,syncTouch:s=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:h=.1,infinite:u=!1,orientation:f="vertical",gestureOrientation:d=f==="horizontal"?"both":"vertical",touchMultiplier:m=1,wheelMultiplier:v=1,autoResize:g=!0,prevent:p,virtualScroll:x,overscroll:b=!0,autoRaf:M=!1,anchors:A=!1,autoToggle:S=!1,allowNestedScroll:y=!1,__experimental__naiveDimensions:_=!1,naiveDimensions:w=_,stopInertiaOnNavigate:L=!1,respectReducedMotion:C=!0,smoothKeyboard:B=!1}={}){De(this,"_isScrolling",!1);De(this,"_isStopped",!1);De(this,"_isLocked",!1);De(this,"_isManuallyLocked",!1);De(this,"_preventNextNativeScrollEvent",!1);De(this,"_resetVelocityTimeout",null);De(this,"_rafId",null);De(this,"_isDraggingSelection",!1);De(this,"_pressedNode",null);De(this,"nestedInstances",new Set);De(this,"_nestedSweepFrame",0);De(this,"_adopter",null);De(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));De(this,"isTouching");De(this,"isIos");De(this,"time",0);De(this,"userData",{});De(this,"lastVelocity",0);De(this,"velocity",0);De(this,"direction",0);De(this,"options");De(this,"targetScroll");De(this,"animatedScroll");De(this,"animate",new m2);De(this,"emitter",new ug);De(this,"dimensions");De(this,"virtualScroll");De(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});De(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});De(this,"onTransitionEnd",e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});De(this,"onClick",e=>{let t=e.composedPath().flatMap(r=>{if(!(r instanceof HTMLAnchorElement&&r.href))return[];try{return[new URL(r.href)]}catch{return[]}}),i=new URL(window.location.href);if(this.options.anchors){let r=t.find(s=>i.host===s.host&&i.pathname===s.pathname&&s.hash);if(r){let s=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:o}=r,a=document.getElementById(o.slice(1))?o:o.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(a,s);return}}if(this.options.stopInertiaOnNavigate&&t.some(r=>i.host===r.host&&i.pathname!==r.pathname)){this.internalReset();return}});De(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});De(this,"onPress",e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))});De(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});De(this,"onKeyDown",e=>{if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.composedPath();if(y2(t[0],e.key))return;let i=this._pressedNode?.deref();if(t[0]===document.body&&i?.isConnected){t=[];for(let s=i;s;s=s.parentNode??s.host??null)t.push(s)}if(!t.includes(this.rootElement)||this.prefersReducedMotion)return;let r=b2(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?sg(this.targetScroll,this.limit):this.targetScroll,this.limit);r&&this.onVirtualScroll({...r,event:e},t)});De(this,"onVirtualScroll",(e,t=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;let{deltaX:i,deltaY:r,event:s}=e;if(this.emitter.emit("virtual-scroll",{deltaX:i,deltaY:r,event:s}),s.ctrlKey||s.lenisStopPropagation)return;let o=s.type.includes("touch"),a=s.type.includes("wheel"),l=s.type==="keydown";if(o&&this.isIos&&(s.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(s)),this._isDraggingSelection)){s.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=s.type==="touchstart"||s.type==="touchmove";let c=i===0&&r===0;if(this.options.syncTouch&&o&&s.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let h=this.options.gestureOrientation==="vertical"&&r===0||this.options.gestureOrientation==="horizontal"&&i===0,u=this.options.allowNestedScroll==="smooth";if(c||h&&!u)return;let f=Math.abs(i)>=Math.abs(r)?"horizontal":"vertical";if(this._adopter&&f!==(this.isHorizontal?"horizontal":"vertical"))return;let d=t.slice(0,t.indexOf(this.rootElement)),m=this.options.prevent,v=S=>typeof m=="function"&&m?.(S)||S.hasAttribute?.("data-lenis-prevent")||f==="vertical"&&S.hasAttribute?.("data-lenis-prevent-vertical")||f==="horizontal"&&S.hasAttribute?.("data-lenis-prevent-horizontal")||o&&S.hasAttribute?.("data-lenis-prevent-touch")||a&&S.hasAttribute?.("data-lenis-prevent-wheel")||l&&S.hasAttribute?.("data-lenis-prevent-keyboard"),g=d.find(S=>S instanceof HTMLElement&&(v(S)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(S,{deltaX:i,deltaY:r})));if(g){u&&(a&&this.options.smoothWheel||o&&this.options.syncTouch)&&!d.slice(d.indexOf(g)).some(S=>S instanceof HTMLElement&&v(S))&&this.isNestedAdoptable(g)&&this.adoptNestedScroller(g,e);return}if(h)return;let p=this.options.syncTouch&&o||this.options.smoothWheel&&a||l,x=!p&&s.type==="touchmove"&&!s.cancelable;if(this.isStopped||this.isLocked&&!x){s.cancelable&&s.preventDefault();return}if(!p){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),s.lenisStopPropagation=!0;return}let b=r;this.options.gestureOrientation==="both"?b=Math.abs(r)>Math.abs(i)?r:i:this.options.gestureOrientation==="horizontal"&&(b=i),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?b:r)>0||this.animatedScroll===this.limit&&(this._adopter?b:r)<0))&&(s.lenisStopPropagation=!0),s.cancelable&&s.preventDefault();let M=o&&this.options.syncTouch,A=o&&s.type==="touchend";A&&(b=Math.sign(b)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+b,{programmatic:!1,...M?{lerp:A?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});De(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});De(this,"raf",e=>{let t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(let i of this.nestedInstances)i.time=t,i.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=rg,window.lenis||(window.lenis={}),window.lenis.version=rg,f==="horizontal"&&(window.lenis.horizontal=!0),s===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof c!="function"?c=lg:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:i,smoothWheel:r,syncTouch:s,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:h,infinite:u,gestureOrientation:d,orientation:f,touchMultiplier:m,wheelMultiplier:v,autoResize:g,prevent:p,virtualScroll:x,overscroll:b,autoRaf:M,anchors:A,autoToggle:S,allowNestedScroll:y,naiveDimensions:w,stopInertiaOnNavigate:L,respectReducedMotion:C,smoothKeyboard:B},this.dimensions=new v2(e,t,{autoResize:g}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new M2(i,{touchMultiplier:m,wheelMultiplier:v}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Ia.set(this.rootElement,this)}static get(e){return Ia.get(e)}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),Ia.get(this.rootElement)===this&&Ia.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}get overflow(){let e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let i=e.targetTouches[0]??e.changedTouches[0];if(!i)return!1;let r=t.getRangeAt(0).getClientRects();if(r.length===0)return!1;let s=r[0],o=r[r.length-1],a=40,l=Math.hypot(i.clientX-s.left,i.clientY-s.top)<=a,c=Math.hypot(i.clientX-o.right,i.clientY-o.bottom)<=a;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(let e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:i=!1,lock:r=!1,programmatic:s=!0,lerp:o=s?this.options.lerp:void 0,duration:a=s?this.options.duration:void 0,easing:l=s?this.options.easing:void 0,onStart:c,onComplete:h,force:u=!1,userData:f}={}){if(this.prefersReducedMotion&&(s?i=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!u)return;let d=e,m=t;if(typeof d=="string"&&["top","left","start","#"].includes(d))d=0;else if(typeof d=="string"&&["bottom","right","end"].includes(d))d=this.limit;else{let v=null;if(typeof d=="string"?(v=d.startsWith("#")?document.getElementById(d.slice(1)):document.querySelector(d),v||(d==="#top"?d=0:console.warn("Lenis: Target not found",d))):d instanceof Element&&(v=d),v){if(this.options.wrapper!==window){let A=this.rootElement.getBoundingClientRect();m-=this.isHorizontal?A.left:A.top}let g=v.getBoundingClientRect(),p=getComputedStyle(v),x=this.isHorizontal?Number.parseFloat(p.scrollMarginLeft):Number.parseFloat(p.scrollMarginTop),b=getComputedStyle(this.rootElement),M=this.isHorizontal?Number.parseFloat(b.scrollPaddingLeft):Number.parseFloat(b.scrollPaddingTop);d=(this.isHorizontal?g.left:g.top)+this.animatedScroll-(Number.isNaN(x)?0:x)-(Number.isNaN(M)?0:M)}}if(typeof d=="number"){if(d+=m,this.options.infinite){if(s){this.targetScroll=this.animatedScroll=this.scroll;let v=d-this.animatedScroll;v>this.limit/2?d-=this.limit:v<-this.limit/2&&(d+=this.limit)}}else d=cg(0,d,this.limit);if(d===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=f??{},i){this.animatedScroll=this.targetScroll=d,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}s||(this.targetScroll=d),typeof a=="number"&&typeof l!="function"?l=lg:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,d,{duration:a,easing:l,lerp:o,onStart:()=>{r&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(v,g)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=v-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=v,this.setScroll(this.scroll),s&&(this.targetScroll=v),g||this.emit(),g&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(Ia.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){let i=getComputedStyle(e),r=["auto","overlay","scroll"].includes(i.overflowX)&&e.scrollWidth>e.clientWidth,s=["auto","overlay","scroll"].includes(i.overflowY)&&e.scrollHeight>e.clientHeight,o=r&&!s?"horizontal":"vertical",a=window.lenis?.horizontal,l=new fg({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:i}){let r=Date.now();e._lenis||(e._lenis={});let s=e._lenis,o,a,l,c,h,u,f,d,m,v;if(r-(s.time??0)>2e3){s.time=Date.now();let y=window.getComputedStyle(e);if(s.computedStyle=y,o=["auto","overlay","scroll"].includes(y.overflowX),a=["auto","overlay","scroll"].includes(y.overflowY),h=["auto"].includes(y.overscrollBehaviorX),u=["auto"].includes(y.overscrollBehaviorY),s.hasOverflowX=o,s.hasOverflowY=a,!(o||a))return!1;f=e.scrollWidth,d=e.scrollHeight,m=e.clientWidth,v=e.clientHeight,l=f>m,c=d>v,s.isScrollableX=l,s.isScrollableY=c,s.scrollWidth=f,s.scrollHeight=d,s.clientWidth=m,s.clientHeight=v,s.hasOverscrollBehaviorX=h,s.hasOverscrollBehaviorY=u}else l=s.isScrollableX,c=s.isScrollableY,o=s.hasOverflowX,a=s.hasOverflowY,f=s.scrollWidth,d=s.scrollHeight,m=s.clientWidth,v=s.clientHeight,h=s.hasOverscrollBehaviorX,u=s.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let g=Math.abs(t)>=Math.abs(i)?"horizontal":"vertical",p,x,b,M,A,S;if(g==="horizontal")p=Math.round(e.scrollLeft),x=f-m,b=t,M=o,A=l,S=h;else if(g==="vertical")p=Math.round(e.scrollTop),x=d-v,b=i,M=a,A=c,S=u;else return!1;return!S&&(p>=x||p<=0)?!0:(b>0?p<x:p>0)&&M&&A}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?sg(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};var p1=Z1(d1());function m1(){let n={},e={};for(let[a,l]of Object.entries({zoom:[1,1.065,1.23],tilt:[0,.16,.42],lift:[0,.055,.22]})){let c=a+"Track";e[JSON.stringify([a])]=c,n[c]={type:"BasicKeyframedTrack",keyframes:l.map((h,u)=>({id:c+u,value:h,position:[0,.42,1][u],handles:[.5,1,.5,0],connectedRight:!0,type:"bezier"}))}}let i=(0,p1.getProject)("ET Exhibition",{state:{definitionVersion:"0.4.0",revisionHistory:["tide-01"],sheetsById:{Hall:{staticOverrides:{byObject:{}},sequence:{type:"PositionalSequence",subUnitsPerUnit:30,length:1,tracksByObject:{Camera:{trackData:n,trackIdByPropPath:e}}}}}}}),r=i.sheet("Hall"),s=r.object("Camera",{zoom:1,tilt:0,lift:0}),o=-1;return a=>(o!==a&&(r.sequence.position=a,o=a),s.value)}var CO=2*Math.PI,vs=Math.cos,_i=Math.sin;function g1(n,e){let t=new Float32Array(n*3);for(let i=0;i<n;i++){let r=e(),s=r*CO,o=e(),a=i%5;e()<.26&&(o=e()>.5?.985*e()*.04+.96:e()*.04);let l=(o-.5)*.77,c=(a+.5+l)/5*Math.PI,h=s+1.6*c,f=(1+(.018*_i(s*4+c*2)+.026*_i(s*2+c*6))+.012*vs(l*26))*(1-.055*o*o),d=f*_i(c)*vs(h),m=f*vs(c)+.125*_i(s*2+c*1.5)*_i(c),v=f*_i(c)*_i(h),g=.035*e()**4+.009*e(),p=.64,x=-.3,b=m*vs(x)-v*_i(x);t[i*3]=d*vs(p)-b*_i(p)+(e()-.5)*g,t[i*3+1]=d*_i(p)+b*vs(p)+(e()-.5)*g,t[i*3+2]=v*vs(x)+m*_i(x)}return t}var v1=`
attribute vec3 destination,entropy;
uniform float t,alpha,density,sp,kind,dissolve;
uniform vec3 sheen;
varying vec3 tint;
varying float flare,amount;
void main(){
 vec3 seed=entropy;float u=smoothstep(.045*seed.x,.8+.2*seed.y,alpha);
 float chaos=sin(3.14159*u),scatter=max(chaos,dissolve);
 vec3 p=mix(position,destination,u);
 float d=length(p);
 float phi=scatter*(1.2+seed.z*.74);
 float jet=(seed.z-.5)*sin(u*3.14159);
 vec3 drift=vec3(sin(31.*seed.x+3.*p.y+t*.26),cos(42.*seed.y+4.*p.x+t*.25),cos(51.*seed.z+t*.29));
 p.xz=mat2(cos(phi),sin(phi),-sin(phi),cos(phi))*p.xz;
 p+=drift*(.005+.13*pow(seed.x,25.));
 p+=scatter*(vec3(1.05,.48,.67)*drift*(.26+pow(seed.y,4.))+.11*p);
 p.x+=jet*1.32;
 p.y+=.26*scatter*sin(p.x*3.1+t)+dissolve*.42;
 vec4 mv=modelViewMatrix*vec4(p,1.);
 vec3 g=(modelViewMatrix*vec4(p,0.)).xyz/sp;
 float depth=clamp(g.z*.51+.51,.02,1.);
 float wave=.5+.5*cos(t*1.4+g.x*4.9+g.y*3.5+seed.z*.75);
 float highlight=pow(seed.y,40.)*(.58+.42*sin(t*2.9+seed.x*110.));
 float fine=pow(seed.z,5.);
 flare=highlight;
 float width=1.08+1.48*fine+1.1*depth+highlight*5.;
 gl_PointSize=clamp(density*width,1.,14.);
 vec3 cold=mix(sheen,vec3(.955,.985,1.),.24+.5*wave);
 vec3 warm=vec3(1.,.81,.57);
 tint=mix(cold,warm,smoothstep(.76,.99,seed.x)*(.44+.52*wave));
 tint*=.67+.44*depth+.35*wave;
 amount=(.19+.31*seed.x+.28*highlight+.24*fine)*(.31+.86*depth)*(1.-dissolve*.72);
 gl_Position=projectionMatrix*mv;
}`,_1=`
varying float amount,flare;varying vec3 tint;
void main(){
 vec2 uv=gl_PointCoord*2.-1.;
 float r=dot(uv,uv);
 float a=(1.-smoothstep(.08,.96,r))*(.87+.13*flare);
 a+=.33*exp(-6.*r);
 gl_FragColor=vec4(tint,a*amount);
}`;var Ye=n=>document.querySelector(n),Hn=Ye(".deepsea"),yi=Ye("#deep"),lr=Ye("#sheets"),{rows:jt,services:PO,categories:bp}=window.exhibition,_p=matchMedia("(prefers-reduced-motion:reduce)"),vh=[null,...jt],_s=(n,e,t)=>Math.min(t,Math.max(e,n)),bi=-1,Dt=_p.matches,Qa,Sp,Yt=!0,Po=0,x1=0,M1=null,xs=0,ys=0,ph=0,mh=0,xi=null,sl=0,el=0,ol=0,Mp=-50,w1=0,T1=0,al=!1,y1=0,_h=()=>{Qa?.destroy(),Qa=null,!Dt&&["services","process"].includes(document.body.dataset.space)&&(Qa=new hg({wrapper:lr,content:lr.querySelector("#"+document.body.dataset.space),lerp:.13,autoRaf:!0,anchors:!1})),document.documentElement.classList.toggle("calm",Dt),Ye("#toggle").setAttribute("aria-pressed",String(Dt)),Ye("#toggle").setAttribute("aria-label",Dt?"\u64AD\u653E\u5834\u666F":"\u66AB\u505C\u5834\u666F"),window.tideRive?.setPaused(Dt),Yt=!0};Ye("#toggle").onclick=()=>{Dt=!Dt,_h()};_p.onchange=()=>{Dt=_p.matches,_h()};_h();var{catalog:A1,owners:RO,series:b1}=window.exhibition,cr=document.body.dataset.space||"home",Vt=cr==="gallery",nl=cr==="work",ur=cr==="home",il=cr==="services"||cr==="process",ti=new URLSearchParams(location.search),wp=Ye("#console"),tl=ti.has("return"),An,Tp=tl||ti.has("search")||ti.has("cat")||ti.has("view")||Dt,an="stage",ar={},E1=!1,Or=Vt&&!Tp,C1=n=>jt.findIndex(e=>e.id===(RO[n]||n))+1,P1=()=>location.assign("gallery.html?return=1"),R1=()=>!Ye("dialog[open]")&&lr.hidden,ki=Ye("#sector"),ni=Ye("#query"),Nr;try{Nr=JSON.parse(sessionStorage.getItem("et.view"))}catch{}function I1(){try{sessionStorage.setItem("et.view",JSON.stringify({mode:an,query:ni.value,filter:ki.value,pan:An?.save()}))}catch{}}var rl=n=>{Vt&&I1();let e=encodeURIComponent(jt[n].id);location.assign("work.html?id="+e+(Vt&&an==="lab"?"#"+e:""))};function dh(n){if(n===bi)return;bi=n;let e=vh[n];if(Ye("#welcome").hidden=n>0||Vt||il,Ye("#captionBox").hidden=n===0||il,Ye("#counter").textContent=n?String(n).padStart(3,"0")+" / "+jt.length:jt.length+" \u7D44\u4F5C\u54C1",Ye("#travel").style.width=n/jt.length*100+"%",Hn.dataset.current=e?.id||"entrance",Hn.setAttribute("aria-labelledby",Vt?"hoverName":n?"piece":"title"),Hn.style.setProperty("--still",e?.id==="hush-granny"?'url("studies/hush/villa-cast.webp")':e?.id==="spot"?'url("screens/spot.webp")':'url("models/'+(n?A1.indexOf(e)+1:0)+'.webp")'),e){Ye("#wing").textContent=bp[e.cat]+"\u3000/\u3000"+(b1[e.id]?"\u7CFB\u5217\u4F5C\u54C1":e.file?.startsWith("edits/")?"\u533F\u540D\u8A66\u4F5C":e.kind||(e.image?"\u8A2D\u8A08\u7A3F":e.file?"\u8A66\u4F5C":"\u5C08\u6848\u7D00\u9304"))+"\u3000\u2304",Ye("#piece").textContent=e.title,Ye("#blurb").textContent=e.info,Ye("#explore").dataset.demo=e.id,Ye("#explore").textContent=e.id==="hush-granny"?"看遊戲畫面":e.id==="spot"?"\u9032\u5165\u73FE\u8CA8\u6230\u60C5\u5BA4":e.recording?"\u770B\u64CD\u4F5C\u5BE6\u9304":e.id==="volume"?"\u770B\u516C\u958B\u539F\u59CB\u78BC":b1[e.id]?"\u770B\u7CFB\u5217\u5167\u5BB9":e.id.startsWith("brief-")?"\u958B\u555F\u8A66\u7B97":e.image?"\u770B\u8A2D\u8A08\u7A3F":e.file?"\u9AD4\u9A57\u5C08\u6848":"\u958B\u555F\u4F5C\u54C1";let t=Iu[e.id];Ye("#enlarge").hidden=!t,t&&(Ye("#enlarge").href=t[0],Ye("#enlarge").setAttribute("aria-label","\u53E6\u958B"+e.title+"\u7684\u5C55\u793A\u756B\u9762")),Dt||Ye("#captionBox").animate([{opacity:.16,transform:"translateY(8px)"},{opacity:1,transform:"translateY(0)"}],{duration:550,easing:"ease-out"})}sl=ol=0,Yt=!0}Ye("#refAsk").onclick=()=>{if(bi>0){let n=vh[bi];reference=n.title,window.go("ask",n.svc)}};function xh(n){let e=(n-1+jt.length)%jt.length+1;history.replaceState(null,"","work.html?id="+jt[e-1].id),dh(e),document.title=jt[e-1].title+"\uFF5CET.\u5DE5\u4F5C\u574A"}function IO(n){lr.hidden&&(M1=document.activeElement),lr.hidden=!1,document.body.classList.add("isSheet");for(let e of lr.querySelectorAll(":scope>section"))e.hidden=e.id!==n;lr.scrollTop=0,n==="archive"&&Ye("#find").focus({preventScroll:!0})}function DO(){if(il)return P1();lr.hidden=!0,document.body.classList.remove("isSheet"),M1?.focus?.({preventScroll:!0}),Yt=!0}var gh=()=>{Tp=!0,Yt=!0};Ye("#skipEntry").onclick=gh;var Ap=()=>{Or=!1,Ye("#building").hidden=!0,Ye("#panorama").hidden=!1,wp.hidden=!1,Hn.classList.add("wall-mode"),document.body.classList.remove("construct"),An.active=!0,ti.has("search")&&ni.focus()},D1=n=>n.normalize("NFKC").toLowerCase().replace(/[\s·・]/g,""),LO=jt.map(n=>D1([n.title,n.info,n.terms,n.kind,n.features?.join(" "),bp[n.cat],PO[n.svc][0],n.svc===9?"3d rgb \u7ACB\u9AD4":""].join(" "))),xp=n=>{Ye("#hoverName").textContent=jt[n]?.title||"\u4F5C\u54C1\u5C55\u5EF3"};function yp(){if(an==="stage"||an==="lab")return;let n=D1(ni.value),e=Number(ki.value),t=[];jt.forEach((i,r)=>{(!e||i.cat===e)&&LO[r].includes(n)&&t.push(r)}),An.fill(t),Ye("#showCount").textContent=t.length+" \u7D44\u4F5C\u54C1"+(!n&&!e?"\u3000\xB7\u3000"+A1.length+" \u7B46\u5167\u5BB9":""),Ye("#nothing").hidden=t.length!==0,Yt=!0}function hr(n,e){(E1&&n!=="lab"||!["stage","cosmos","all","lab"].includes(n))&&(n="all"),n==="lab"&&!ar.lab&&(ar.lab=W0(jt,rl)),An&&(An.active=!1),n==="cosmos"&&!ar.cosmos&&(ar.cosmos=q0(jt,yi,xp,rl,()=>Yt=!0)),an=n,An=ar[an],Ye("#panorama").dataset.mode=an,document.querySelectorAll("#lenses button").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.look===an))),Ye("#nothing").hidden=!0,e!=null&&(ki.value=String(e),ni.value=""),an==="stage"||an==="lab"?(ki.value="0",ni.value="",xp()):yp(),Or||(An.active=!0),Yt=!0}function NO(){ar.all=O0(jt,yi,xp,rl,()=>Yt=!0),ar.stage=H0(jt,yi,rl,n=>hr("all",n),()=>Yt=!0),ki.innerHTML=bp.map((n,e)=>'<option value="'+e+'">'+(e?n:"\u5168\u90E8\u5206\u985E")+"</option>").join(""),tl&&Nr&&(ni.value=Nr.query||"",ki.value=Nr.filter||"0"),ti.get("cat")&&(ki.value=ti.get("cat")),ki.onchange=ni.oninput=yp,hr(ti.has("search")||ti.has("cat")?"all":ti.get("view")||tl&&Nr?.mode||"stage");for(let n of document.querySelectorAll("#lenses button"))n.onclick=()=>{an!==n.dataset.look&&hr(n.dataset.look,0)};tl&&Nr&&An.restore(Nr.pan),Ye("#in").onclick=()=>An.magnify(1.52),Ye("#out").onclick=()=>An.magnify(1/1.52),Ye("#whole").onclick=Ye("#clearAll").onclick=()=>{if(an==="stage")return hr("all",0);ki.value="0",ni.value="",yp()},Or?(Ye("#building").hidden=!1,wp.hidden=!0,document.body.classList.add("construct")):Ap(),window.addEventListener("pagehide",I1)}function OO(){dh(0);let n=location.hash.slice(1);if(ur&&n.startsWith("exhibit-")&&location.replace("work.html?id="+n.slice(8)),Vt&&NO(),nl){let i=Math.max(1,C1(ti.get("id")));dh(i),document.title=jt[i-1].title+"\uFF5CET.\u5DE5\u4F5C\u574A",Ye(".depth span").textContent="\u62D6\u66F3\u65CB\u8F49\u3000\xB7\u3000\u9EDE\u64CA\u958B\u555F"}if(il&&(IO(cr),Qa?.resize(),dh(cr==="services"?0:2),cr==="services")){let i=Array.from(Ye("#serviceList").children);i.forEach(r=>r.addEventListener("toggle",()=>{Qa?.resize(),r.open&&r.getBoundingClientRect().bottom>lr.getBoundingClientRect().bottom-25&&r.scrollIntoView({block:"nearest",behavior:Dt?"auto":"smooth"})})),i[0].open=!0}ur&&["works","services","process","archive"].includes(n)&&location.replace({works:"gallery",archive:"gallery.html?search=1",services:"services",process:"process"}[n]+(n==="archive"?"":".html"));let e=["home","gallery","services","search","process"],t=wp.querySelectorAll("button");e.forEach((i,r)=>{cr===i&&t[r].setAttribute("aria-current","page"),t[r].onclick=()=>{if(i==="search"&&Vt){gh(),(an==="stage"||an==="lab")&&hr("all",0),ni.focus(),ni.select();return}if(i==="gallery"&&Vt){hr("stage",0);return}if(i==="home"&&ur){sl=ol=0,Mp=Po,Yt=!0;return}location.assign(["index.html",ur?"gallery.html":"gallery.html?return=1","services.html","gallery.html?search=1","process.html"][r])}}),Vt||(document.querySelector("#panorama").hidden=!0)}OO();document.addEventListener("click",n=>{let e=n.target.closest('[data-exhibit],a[href="#archive"]');e&&(n.preventDefault(),e.dataset.exhibit?rl(C1(e.dataset.exhibit)-1):location.assign("gallery.html?search=1"))});Ye("#prevArt").onclick=()=>xh(bi-1);Ye("#nextArt").onclick=()=>xh(bi+1);Ye("#wing").onclick=()=>location.assign("gallery.html?cat="+vh[bi].cat);Ye("#sheetClose").onclick=DO;var S1=-1e3;window.addEventListener("wheel",n=>{if(!(!R1()||n.target.closest("input,select,#mini")||n.ctrlKey&&!Vt)){if(ur&&n.deltaY>35){location.assign("gallery.html");return}if(!(!nl&&!Vt)){if(n.preventDefault(),Vt){Or||(an==="stage"?An.wheel(n.deltaY):An.magnify(Math.exp(-_s(n.deltaY,-160,160)*.0038),n.clientX,n.clientY));return}Math.abs(n.deltaY)>15&&performance.now()-S1>540&&(xh(bi+Math.sign(n.deltaY)),S1=performance.now())}}},{passive:!1,capture:!0});document.addEventListener("keydown",n=>{if(!(Ye("dialog[open]")||n.metaKey||n.ctrlKey||n.altKey)){if(n.key==="Escape"){if(Or)return gh();if(nl||il)return P1();if(Vt){an==="stage"?location.assign("index.html"):ni.value||ki.value!=="0"?Ye("#whole").click():hr("stage",0),ni.blur();return}}if(!n.target.matches("input,textarea,select")){if(n.key==="/"){n.preventDefault(),Ye('[data-place="search"]').click();return}if(R1()){if(Vt){if(Or&&(n.key==="Enter"||n.key===" ")){n.preventDefault(),gh();return}(n.key.startsWith("Arrow")||n.key==="Enter"&&!n.target.closest("button,a"))&&(n.preventDefault(),An.key(n.key));return}ur&&["ArrowDown","PageDown","ArrowRight"].includes(n.key)&&location.assign("gallery.html"),nl&&["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Home","End","PageUp","PageDown"].includes(n.key)&&(n.preventDefault(),xh(n.key==="Home"?1:n.key==="End"?jt.length:bi+(["ArrowLeft","ArrowUp","PageUp"].includes(n.key)?-1:1)))}}}});var L1=()=>!1;Hn.addEventListener("pointermove",n=>{if(!Vt){if(xs=n.clientX/innerWidth*2-1,ys=1-n.clientY/innerHeight*2,xi){let e=n.clientX-xi.x,t=n.clientY-xi.y;sl=xi.yaw+e*.011,ol=_s(xi.pitch+t*.003,-.54,.54)}al=!0,Yt=!0}});Hn.addEventListener("pointerleave",()=>{xs=ys=0,al=!1,Yt=!0});yi.onpointerdown=n=>{Vt||(xs=n.clientX/innerWidth*2-1,ys=1-n.clientY/innerHeight*2,al=!0,xi={x:n.clientX,y:n.clientY,yaw:sl,pitch:ol},yi.setPointerCapture(n.pointerId),Mp=Po,w1=xs,T1=ys,Yt=!0)};yi.onpointerup=n=>{if(!xi)return;let e=n.clientX-xi.x,t=n.clientY-xi.y;ur&&t<-70&&Math.abs(e)<64&&location.assign("gallery.html"),Math.hypot(e,t)<7&&L1(xs,ys)&&(ur&&location.assign("gallery.html"),nl&&Ye("#explore").click()),xi=null,n.pointerType!=="mouse"&&(al=!1),Yt=!0};yi.onlostpointercapture=()=>{xi=null};function UO(){let n=yi.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"high-performance"});if(!n)return;let e=new wu({canvas:yi,context:n,antialias:!0,alpha:!1});e.toneMapping=da,e.toneMappingExposure=.84,e.localClippingEnabled=!0;let t=new fn,i=new Nt(40,1,.05,60),r=new io(e),s=new Lu,o=r.fromScene(s,.04);t.environment=o.texture,t.environmentIntensity=.43,s.dispose(),r.dispose();let a={alpha:{value:1},density:{value:1},t:{value:0},sp:{value:1},kind:{value:0},dissolve:{value:0},sheen:{value:new k(.59,.81,1)},burst:{value:0},exposure:{value:1},pointer:{value:new k(4,4,0)},impact:{value:new k},pulse:{value:50},touch:{value:0},size:{value:1}},l=()=>{Yt=!0},c=Vt?null:ig(t,a,l),h=Vt?Y0():null;Vt&&(ar.stage.env=o.texture);let u=U0(e,o.texture,l);e.autoClear=!1;let f=(Se,ae)=>new ft({uniforms:a,vertexShader:Se,fragmentShader:ae,transparent:!0,depthTest:!1,depthWrite:!1,blending:Un}),d=399,m=()=>(d=Math.imul(d,1664525)+1013904223>>>0,d/4294967296),v=innerWidth<=760,g=v?31800:69e3,p=new rt,x=Se=>new Et(Float32Array.from({length:Se*3},m),3);p.setAttribute("entropy",x(g));let b=g1(g,m),M=new Et(b.slice(),3).setUsage(tr),A=new Et(b.slice(),3).setUsage(tr);p.setAttribute("position",M),p.setAttribute("destination",A);let S=v1.replace("uniform float t,","uniform vec3 pointer;uniform float touch;uniform float t,").replace("vec4 mv=modelViewMatrix*vec4(p,1.);","vec4 mv=modelViewMatrix*vec4(p,1.);vec3 local=vec3(modelMatrix*vec4(p,1.));vec2 dir=local.xy-pointer.xy;float m=exp(-dot(dir,dir)*10.);mv.xy+=touch*dir*(1.65*m);"),y=new qn(p,f(S,_1.replace("varying float amount","uniform float exposure;varying float amount").replace("a*amount","a*amount*exposure")));y.frustumCulled=!1,y.renderOrder=4,t.add(y);let _=new rt;_.setAttribute("position",x(v?14700:30500));let w=new qn(_,f(`
 uniform float t,alpha,size,burst,pulse,touch;
 uniform vec3 pointer,impact,sheen;
 varying vec3 col;
 varying float lum;
 void main(){
 vec3 n=position;float phase=n.x*6.283185;
 float d=n.y;float ang=phase+t*(.09+.15*n.z);
 float tube=(d-.5)*.12+.017*sin(ang*7.+t*1.3);
 float r=1.282+tube+.018*cos(ang*4.+t*.47);
 if(n.z>.86)r+=.07+.055*sin(ang*3.+t*.55);
 vec3 p=vec3(cos(ang)*r,sin(ang)*r,-.19+.22*sin(ang+.4)+.09*cos(ang*2.+t*.64));
 p.y*=.91;
 p.xy+=vec2(.019*cos(t+ang*3.),.024*sin(t*.8+ang*4.));
 float dust=step(n.z,.31);
 if(dust>0.){
 p=vec3((n.x-.5)*9.,mod(n.y*5.+.072*t,5.)-2.5,-1.+n.z*11.);p.x+=.071*sin(t*.27+d*3.);
 }
 vec2 dir=p.xy-pointer.xy;
 float fall=exp(-dot(dir,dir)*5.8)*touch;
 float wave=exp(-pow(abs(length(p.xy-impact.xy)-pulse*2.65)*4.,2.))*max(0.,1.-pulse*.7);
 float wobble=.4+.6*n.z;
 float gain=fall+wave;
 vec3 force=vec3(sin(n.z*112.+t),cos(d*80.+t),sin(d*33.));
 p.xy+=dir*1.16*fall;
 p+=force*((gain*.25+burst*.26)*wobble+.015*(1.-dust));
 float gleam=pow(max(0.,.5+.5*sin(3.*ang-1.3*t)),9.);
 col=mix(sheen,vec3(1.,.87,.64),.24*gleam+.52*smoothstep(.77,1.,d));
 lum=(.14+.18*gleam+.21*pow(d,8.)+gain*.43)*(.49+.51*n.z);
 if(dust>.5)lum=(.04+.25*pow(n.y,5.)+.12*wave)*(.6+.4*cos(t*1.7+150.*n.y));
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 gl_PointSize=size*(1.14+1.15*n.z+1.18*gleam+gain*1.58+6.*pow(d,43.))*clamp(5./gl_Position.w,.8,2.);
 }`,"varying float lum;varying vec3 col;void main(){vec2 v=gl_PointCoord*2.-1.;gl_FragColor=vec4(col,lum*exp(-dot(v,v)*3.1));}"));w.frustumCulled=!1,w.renderOrder=3,t.add(w);let L=new Ge(new zt(6,5.2),f("varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`
 varying vec2 v;uniform vec3 sheen,pointer;uniform float t,touch,burst;
 void main(){
 vec2 q=v;q.y*=1.1;float orbit=length(q);
 float rim=exp(-abs(orbit-1.29)*11.);
 float rays=pow(.5+.5*sin((q.x-.21*q.y)*29.+2.*sin(q.x*4.-q.y+t*.17)+t*.33),2.);
 float spot=exp(-pow(abs(q.x-.15*q.y),2.)*1.65)*smoothstep(-.7,1.48,q.y);
 float lum=(.03+.046*rays)*spot+.075*rim+.38*rim*exp(-dot(v-pointer.xy,v-pointer.xy)*7.)*touch;
 lum+=exp(-orbit*orbit*1.15)*(.048+.25*burst);
 gl_FragColor=vec4(sheen,lum);
 }`));L.renderOrder=2,t.add(L);let C=new nt;t.add(C);let B=new Rn(new k(0,-1,0),2),G=-1,Z=null,U=1,Y=new k(.61,.82,1),V=Y.clone(),q;try{q=m1()}catch{}function z(Se){Z&&(ng(Z),Z=null);let ae=vh[Se];if(M.copyArray(A.array),G>=0&&!Dt&&M.applyMatrix4(new ot().makeRotationY(el)),Se){Z=eg(ae,l),C.add(Z),A.copyArray(tg(Z,g,m)),Z.traverse(be=>{if(be.isMesh)for(let O of[be.material].flat())O.clippingPlanes=[B]});let he=[10078975,11066879,16761242,15254527,10676696,16766361][ae.cat],le=new Xe(he).convertLinearToSRGB();V.set(le.r,le.g,le.b)}else A.copyArray(b),V.set(.58,.82,1);G<0&&M.copyArray(A.array),M.needsUpdate=A.needsUpdate=!0,Y.copy(a.sheen.value),y1=performance.now(),U=G<0?1:0,G=Se,el=0}let F,J,W,H,P,D,I;function N(){F=Hn.clientWidth,J=Hn.clientHeight,W=F<=760&&J>F*.93,H=Math.min(devicePixelRatio||1,1.9,Math.sqrt(268e4/(F*J))),e.setPixelRatio(H),e.setSize(F,J,!1),i.aspect=F/J,P=W?Math.min(.177,F/J*.345):Math.min(J<550?.246:.266,F/J*.204),D=W?.5:.677,I=W?.333:.461,a.size.value=H*_s(J*P/210,.72,1.44),a.density.value=H*_s(J*P/(v?151:209),.62,1.75),Yt=!0}N(),new ResizeObserver(N).observe(Hn);let j=new Jr,se=new Rn(new k(0,0,1),0),de=!1,ve=-1,Pe=new ye;L1=(Se,ae)=>(j.setFromCamera(Pe.set(Se,ae),i),j.ray.intersectPlane(se,new k)?.length()<1.05?!0:!!Z&&j.intersectObject(Z,!0).length>0),Sp=()=>{if(de)return;if(e.clear(),Vt){ve===-1&&(ve=performance.now());let me=Tp||Dt?1:_s((performance.now()-ve)/6300,0,1);h(e,me,i.aspect,an==="stage"),Or&&(Ye("#progress").style.transform="scaleX("+me+")"),Or&&me>=1&&Ap(),An.render(e,Dt,Po),u(Po,Dt),Hn.classList.add("ready");return}bi!==G&&z(bi);let Se=Po;U=Dt?1:_s((performance.now()-y1)/(ur?820:1010),0,1);let ae=Math.sin(U*Math.PI),he=q?.(ae);a.burst.value=ae,a.t.value=Se,a.alpha.value=U,a.sheen.value.lerpVectors(Y,V,U),a.dissolve.value=Dt?0:Math.max(0,1-Se*1.2)**2*.46;let le=_s((U-.57)/.43,0,1),be=le*le*(3-2*le);a.exposure.value=Z?.029+.971*(1-be):1,a.pulse.value=Dt?50:Se-Mp,a.touch.value+=((al?1:0)-a.touch.value)*(Dt?1:.16);let O=1+(he?.zoom-1||0)*.48,$=ph*.092+Math.sin(Se*.28)*.042+(he?.tilt||0)*.37,te=.115+mh*.119+.034*Math.cos(Se*.39);i.position.set(5*Math.sin($)/O,te,5*Math.cos($)/O),i.lookAt(0,0,0),i.fov=Math.atan(.1/P)*360/Math.PI,i.updateProjectionMatrix(),i.projectionMatrix.elements[8]+=1-2*D,i.projectionMatrix.elements[9]+=2*I-1,i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),i.updateMatrixWorld(),j.setFromCamera(Pe.set(xs,ys),i),j.ray.intersectPlane(se,a.pointer.value),a.pulse.value<.12&&(j.setFromCamera(Pe.set(w1,T1),i),j.ray.intersectPlane(se,a.impact.value)),y.position.set(0,.03*Math.sin(Se*1.14),0),y.rotation.set(-ol+mh*.09,el+Math.sin(Se*.6)*.125+ph*.153,.028*Math.sin(Se*.54)),C.rotation.copy(y.rotation),C.position.copy(y.position),Z&&(C.visible=be>.001,B.constant=U===1?2:-1.23+2.52*be),c(),e.render(t,i),u(Se,Dt),Hn.classList.add("ready")},yi.onwebglcontextlost=Se=>{Se.preventDefault(),de=!0,Hn.classList.remove("ready")},yi.onwebglcontextrestored=()=>{de=!1,Yt=!0}}try{UO()}catch(n){console.error(n)}Sp||(Hn.classList.add("static-room"),document.body.classList.add("static-view"),Vt&&(E1=!0,hr("all"),Ap(),ar.all.showGrid(),(ti.get("view")==="lab"||tl&&Nr?.mode==="lab")&&hr("lab")),Dt=!0,_h());function N1(n){requestAnimationFrame(N1);let e=n-x1;if(document.hidden||Ye("dialog[open]")||!Yt&&(Dt||e<15))return;let t=Math.min(.085,e/1e3);x1=n,Dt||(Po+=t,ph+=(xs-ph)*.062,mh+=(ys-mh)*.062),el+=(sl-el)*(Dt?1:.18),Yt=!1,Sp?.()}requestAnimationFrame(N1);})();
/*! Bundled license information:

@theatre/core/dist/index.js:
  (*! Bundled license information:
  
  lodash-es/lodash.js:
    (**
     * @license
     * Lodash (Custom Build) <https://lodash.com/>
     * Build: `lodash modularize exports="es" -o ./`
     * Copyright OpenJS Foundation and other contributors <https://openjsf.org/>
     * Released under MIT license <https://lodash.com/license>
     * Based on Underscore.js 1.8.3 <http://underscorejs.org/LICENSE>
     * Copyright Jeremy Ashkenas, DocumentCloud and Investigative Reporters & Editors
     *)
  *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
