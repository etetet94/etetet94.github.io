(()=>{var Yd=Object.defineProperty;var ea=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var Zd=(i,e)=>{for(var t in e)Yd(i,t,{get:e[t],enumerable:!0})};function Xi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]).toLowerCase()}function Ye(i,e,t){return Math.max(e,Math.min(t,i))}function ml(i,e){return(i%e+e)%e}function Qd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function ep(i,e,t){return i!==e?(t-i)/(e-i):0}function nr(i,e,t){return(1-t)*i+t*e}function tp(i,e,t,n){return nr(i,e,1-Math.exp(-t*n))}function np(i,e=1){return e-Math.abs(ml(i,e*2)-e)}function ip(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function sp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function rp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ap(i,e){return i+Math.random()*(e-i)}function op(i){return i*(.5-Math.random())}function cp(i){i!==void 0&&(rh=i);let e=rh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lp(i){return i*tr}function hp(i){return i*xs}function up(i){return(i&i-1)===0&&i!==0}function dp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function pp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fp(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),_=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*_,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*_,o*l);break;case"ZYZ":i.set(c*_,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ms(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function gl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mu(){let i=cr("canvas");return i.style.display="block",i}function ws(i){i in oh||(oh[i]=!0,console.warn(i))}function Su(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function mp(){let i={enabled:!0,workingColorSpace:Oi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===at&&(s.r=Yn(s.r),s.g=Yn(s.g),s.b=Yn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===at&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ii?ar:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ws("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ws("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Oi]:{primaries:e,whitePoint:n,transfer:ar,toXYZ:ch,fromXYZ:lh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:at,toXYZ:ch,fromXYZ:lh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),i}function Yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function _c(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ia.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function xc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Pi.fromArray(i,r);let o=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),c=e.dot(Pi),l=t.dot(Pi),h=n.dot(Pi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}function Dc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Rp(i,e,t,n,s,r,a,o){let c;if(e.side===Wt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Zn,o),c===null)return null;ga.copy(o),ga.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ga);return l<t.near||l>t.far?null:{distance:l,point:ga.clone(),object:i}}function _a(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,da),i.getVertexPosition(c,pa),i.getVertexPosition(l,fa);let h=Rp(i,e,t,n,da,pa,fa,wh);if(h){let u=new N;pi.getBarycoord(wh,da,pa,fa,u),s&&(h.uv=pi.getInterpolatedAttribute(s,o,c,l,u,new _e)),r&&(h.uv1=pi.getInterpolatedAttribute(r,o,c,l,u,new _e)),a&&(h.normal=pi.getInterpolatedAttribute(a,o,c,l,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new N,materialIndex:0};pi.getNormal(da,pa,fa,d.normal),h.face=d,h.barycoord=u}return h}function $i(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function kt(i){let e={};for(let t=0;t<i.length;t++){let n=$i(i[t]);for(let s in n)e[s]=n[s]}return e}function Cp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function _l(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}function wa(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Na.fromBufferAttribute(o,s),Fa.fromBufferAttribute(o,r),t.distanceSqToSegment(Na,Fa,Fc,Sh)>n)return;Fc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Fc);if(!(l<e.near||l>e.far))return{distance:l,point:Sh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function vl(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}function Eh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Fp(i,e){let t=1-i;return t*t*e}function Op(i,e){return 2*(1-i)*i*e}function Bp(i,e){return i*i*e}function ir(i,e,t,n){return Fp(i,e)+Op(i,t)+Bp(i,n)}function kp(i,e){let t=1-i;return t*t*t*e}function zp(i,e){let t=1-i;return 3*t*t*i*e}function Gp(i,e){return 3*(1-i)*i*i*e}function Vp(i,e){return i*i*i*e}function sr(i,e,t,n,s){return kp(i,e)+zp(i,t)+Gp(i,n)+Vp(i,s)}function Hp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Eu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=qp(i,e,r,t)),i.length>80*t){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let f=i[d],_=i[d+1];f<o&&(o=f),_<c&&(c=_),f>h&&(h=f),_>u&&(u=_)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Ar(r,a,t,o,c,l,0),a}function Eu(i,e,t,n,s){let r;if(s===af(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Rh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Rh(a/n|0,i[a],i[a+1],r);return r&&Rs(r,r.next)&&(Er(r),r=r.next),r}function ki(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Rs(t,t.next)||_t(t.prev,t,t.next)===0)){if(Er(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ar(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Qp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Xp(i,n,s,r):Wp(i)){e.push(c.i,i.i,l.i),Er(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=$p(ki(i),e),Ar(i,e,t,n,s,r,2)):a===2&&jp(i,e,t,n,s,r):Ar(ki(i),e,t,n,s,r,1);break}}}function Wp(i){let e=i.prev,t=i,n=i.next;if(_t(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=d&&_.y>=u&&_.y<=f&&er(s,o,r,c,a,l,_.x,_.y)&&_t(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Xp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(_t(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,c,l),_=Math.min(h,u,d),x=Math.max(o,c,l),m=Math.max(h,u,d),p=qc(f,_,e,t,n),E=qc(x,m,e,t,n),S=i.prevZ,v=i.nextZ;for(;S&&S.z>=p&&v&&v.z<=E;){if(S.x>=f&&S.x<=x&&S.y>=_&&S.y<=m&&S!==s&&S!==a&&er(o,h,c,u,l,d,S.x,S.y)&&_t(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=f&&v.x<=x&&v.y>=_&&v.y<=m&&v!==s&&v!==a&&er(o,h,c,u,l,d,v.x,v.y)&&_t(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=p;){if(S.x>=f&&S.x<=x&&S.y>=_&&S.y<=m&&S!==s&&S!==a&&er(o,h,c,u,l,d,S.x,S.y)&&_t(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=E;){if(v.x>=f&&v.x<=x&&v.y>=_&&v.y<=m&&v!==s&&v!==a&&er(o,h,c,u,l,d,v.x,v.y)&&_t(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function $p(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Rs(n,s)&&Cu(n,t,t.next,s)&&Tr(n,s)&&Tr(s,n)&&(e.push(n.i,t.i,s.i),Er(t),Er(t.next),t=i=s),t=t.next}while(t!==i);return ki(t)}function jp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&nf(a,o)){let c=Iu(a,o);a=ki(a,a.next),c=ki(c,c.next),Ar(a,e,t,n,s,r,0),Ar(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function qp(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Eu(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(tf(l))}s.sort(Yp);for(let r=0;r<s.length;r++)t=Zp(s[r],t);return t}function Yp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Zp(i,e){let t=Jp(i,e);if(!t)return e;let n=Iu(t,i);return ki(n,n.next),ki(t,t.next)}function Jp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Rs(i,t))return t;do{if(Rs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Ru(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Tr(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Kp(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Kp(i,e){return _t(i.prev,i,e.prev)<0&&_t(e.next,i,i.next)<0}function Qp(i,e,t,n){let s=i;do s.z===0&&(s.z=qc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ef(s)}function ef(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function qc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function tf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ru(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function er(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Ru(i,e,t,n,s,r,a,o)}function nf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!sf(i,e)&&(Tr(i,e)&&Tr(e,i)&&rf(i,e)&&(_t(i.prev,i,e.prev)||_t(i,e.prev,e))||Rs(i,e)&&_t(i.prev,i,i.next)>0&&_t(e.prev,e,e.next)>0)}function _t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Rs(i,e){return i.x===e.x&&i.y===e.y}function Cu(i,e,t,n){let s=Ma(_t(i,e,t)),r=Ma(_t(i,e,n)),a=Ma(_t(t,n,i)),o=Ma(_t(t,n,e));return!!(s!==r&&a!==o||s===0&&ba(i,t,e)||r===0&&ba(i,n,e)||a===0&&ba(t,i,n)||o===0&&ba(t,e,n))}function ba(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ma(i){return i>0?1:i<0?-1:0}function sf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Cu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Tr(i,e){return _t(i.prev,i,i.next)<0?_t(i,e,i.next)>=0&&_t(i,i.prev,e)>=0:_t(i,e,i.prev)<0||_t(i,i.next,e)<0}function rf(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Iu(i,e){let t=Yc(i.i,i.x,i.y),n=Yc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Rh(i,e,t,n){let s=Yc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Er(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Yc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function af(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function Ch(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ih(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function of(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}function Sa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function cf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Nh(i,e){return i.distance-e.distance}function el(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)el(r[a],e,t,!0)}}function yl(i,e,t,n){let s=_f(n);switch(t){case ll:return i*e;case ul:return i*e/s.components*s.byteLength;case go:return i*e/s.components*s.byteLength;case dl:return i*e*2/s.components*s.byteLength;case _o:return i*e*2/s.components*s.byteLength;case hl:return i*e*3/s.components*s.byteLength;case wn:return i*e*4/s.components*s.byteLength;case vo:return i*e*4/s.components*s.byteLength;case Hr:case Wr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xr:case $r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wo:case bo:return Math.max(i,16)*Math.max(e,8)/4;case xo:case yo:return Math.max(i,8)*Math.max(e,8)/2;case Mo:case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case To:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ro:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Co:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Io:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Po:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Do:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Lo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ko:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case zo:case Go:case Vo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ho:case Wo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Xo:case $o:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _f(i){switch(i){case Rn:case rl:return{byteLength:1,components:1};case Ds:case al:case Ls:return{byteLength:2,components:1};case fo:case mo:return{byteLength:2,components:4};case bi:case po:case On:return{byteLength:4,components:1};case ol:case cl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}var xi,wi,Fh,tl,Oh,kr,Bh,Fn,Zn,Wt,xn,ti,Jn,zr,nl,il,kh,mi,zh,Gh,Vh,Hh,Wh,Xh,$h,jh,Ta,Ea,qh,Yh,Zh,Jh,Kh,Qh,eu,tu,nu,no,io,so,Ni,ro,ao,oo,co,lo,iu,su,ni,ru,au,ou,cu,lu,hu,uu,sl,Hi,Wi,Ps,ho,Gr,Fi,fi,Ra,mn,du,Vr,Tn,uo,yi,Rn,rl,al,Ds,po,bi,On,Ls,fo,mo,Us,ol,cl,ll,hl,wn,vs,Ns,ul,go,dl,_o,vo,Hr,Wr,Xr,$r,xo,wo,yo,bo,Mo,So,Ao,To,Eo,Ro,Co,Io,Po,Do,Lo,Uo,No,Fo,Oo,Bo,ko,zo,Go,Vo,Ho,Wo,Xo,$o,rr,Ca,Aa,Vc,Hc,Wc,pu,fu,jo,mu,ii,Vt,Oi,ar,at,Ui,Xc,gu,_u,vu,pl,xu,wu,yu,bu,$c,fl,An,or,Dn,Ot,rh,tr,xs,Fs,_e,gn,N,mc,ah,Xe,gc,oh,ch,lh,et,is,Ia,gp,ys,_p,vc,jt,rt,Pa,Ln,lr,Da,Un,Hn,bn,na,ss,rs,as,oi,ci,Ii,qs,ia,sa,Pi,vp,Ys,wc,Bi,Wn,yc,ra,li,bc,aa,Mc,gi,pt,os,Mn,xp,wp,hi,oa,en,hh,uh,_n,bs,yp,dh,cs,Xn,ca,Zs,bp,Mp,ph,fh,mh,gh,Sp,ls,Sc,Ut,Sn,$n,Ac,jn,hs,us,_h,Tc,Ec,Rc,Cc,Ic,Pc,pi,Au,ui,la,je,Bt,Ap,Nn,En,Mt,ha,Tp,$t,hr,ur,nt,Ep,pn,Lc,ds,tn,Js,Pt,Dt,vh,Di,ua,xh,da,pa,fa,Uc,ma,wh,ga,Ht,Kn,Tu,Ip,Pp,qt,dr,di,yh,bh,Lt,ps,fs,La,pr,Ua,qn,Dp,Ms,fr,Nc,Lp,Up,fn,Li,Np,va,Ss,mr,Na,Fa,Mh,Ks,xa,Fc,Sh,Oa,Ah,Th,Ba,gr,_r,vr,vn,nn,As,ka,ya,Oc,Bc,kc,Ts,xr,za,wr,Ga,yr,br,Mr,jc,Va,Sr,Es,Zc,_s,zi,Rr,Cs,Qn,Cr,Ir,Pr,Ha,Wa,Gi,Xa,$a,ja,sn,_i,qa,Ya,Za,Dr,vi,Ja,Ka,Pu,Qa,Is,Lr,zc,Ph,Dh,eo,Lh,Qs,Gc,Jc,Vi,Ur,Kc,Nr,to,xl,lf,wl,hf,uf,df,pf,ff,mf,gf,Qc,dt,B2,Uh,Fr,ei,Or,Br,bl=ea(()=>{xi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},wi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Fh=0,tl=1,Oh=2,kr=1,Bh=2,Fn=3,Zn=0,Wt=1,xn=2,ti=0,Jn=1,zr=2,nl=3,il=4,kh=5,mi=100,zh=101,Gh=102,Vh=103,Hh=104,Wh=200,Xh=201,$h=202,jh=203,Ta=204,Ea=205,qh=206,Yh=207,Zh=208,Jh=209,Kh=210,Qh=211,eu=212,tu=213,nu=214,no=0,io=1,so=2,Ni=3,ro=4,ao=5,oo=6,co=7,lo=0,iu=1,su=2,ni=0,ru=1,au=2,ou=3,cu=4,lu=5,hu=6,uu=7,sl=300,Hi=301,Wi=302,Ps=303,ho=304,Gr=306,Fi=1e3,fi=1001,Ra=1002,mn=1003,du=1004,Vr=1005,Tn=1006,uo=1007,yi=1008,Rn=1009,rl=1010,al=1011,Ds=1012,po=1013,bi=1014,On=1015,Ls=1016,fo=1017,mo=1018,Us=1020,ol=35902,cl=35899,ll=1021,hl=1022,wn=1023,vs=1026,Ns=1027,ul=1028,go=1029,dl=1030,_o=1031,vo=1033,Hr=33776,Wr=33777,Xr=33778,$r=33779,xo=35840,wo=35841,yo=35842,bo=35843,Mo=36196,So=37492,Ao=37496,To=37808,Eo=37809,Ro=37810,Co=37811,Io=37812,Po=37813,Do=37814,Lo=37815,Uo=37816,No=37817,Fo=37818,Oo=37819,Bo=37820,ko=37821,zo=36492,Go=36494,Vo=36495,Ho=36283,Wo=36284,Xo=36285,$o=36286,rr=2300,Ca=2301,Aa=2302,Vc=2400,Hc=2401,Wc=2402,pu=3200,fu=3201,jo=0,mu=1,ii="",Vt="srgb",Oi="srgb-linear",ar="linear",at="srgb",Ui=7680,Xc=519,gu=512,_u=513,vu=514,pl=515,xu=516,wu=517,yu=518,bu=519,$c=35044,fl="300 es",An=2e3,or=2001,Dn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rh=1234567,tr=Math.PI/180,xs=180/Math.PI;Fs={DEG2RAD:tr,RAD2DEG:xs,generateUUID:Xi,clamp:Ye,euclideanModulo:ml,mapLinear:Qd,inverseLerp:ep,lerp:nr,damp:tp,pingpong:np,smoothstep:ip,smootherstep:sp,randInt:rp,randFloat:ap,randFloatSpread:op,seededRandom:cp,degToRad:lp,radToDeg:hp,isPowerOfTwo:up,ceilPowerOfTwo:dp,floorPowerOfTwo:pp,setQuaternionFromProperEuler:fp,normalize:Gt,denormalize:ms},_e=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],_=r[a+2],x=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=_,e[t+3]=x;return}if(u!==x||c!==d||l!==f||h!==_){let m=1-o,p=c*d+l*f+h*_+u*x,E=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let R=Math.sqrt(S),A=Math.atan2(R,p*E);m=Math.sin(m*A)/R,o=Math.sin(o*A)/R}let v=o*E;if(c=c*m+d*v,l=l*m+f*v,h=h*m+_*v,u=u*m+x*v,m===1-o){let R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],_=r[a+3];return e[t]=o*_+h*u+c*f-l*d,e[t+1]=c*_+h*d+l*u-o*f,e[t+2]=l*_+h*f+o*d-c*u,e[t+3]=h*_-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*_,this._y=l*f*u-d*h*_,this._z=l*h*_+d*f*u,this._w=l*h*u-d*f*_;break;case"YXZ":this._x=d*h*u+l*f*_,this._y=l*f*u-d*h*_,this._z=l*h*_-d*f*u,this._w=l*h*u+d*f*_;break;case"ZXY":this._x=d*h*u-l*f*_,this._y=l*f*u+d*h*_,this._z=l*h*_+d*f*u,this._w=l*h*u-d*f*_;break;case"ZYX":this._x=d*h*u-l*f*_,this._y=l*f*u+d*h*_,this._z=l*h*_-d*f*u,this._w=l*h*u+d*f*_;break;case"YZX":this._x=d*h*u+l*f*_,this._y=l*f*u+d*h*_,this._z=l*h*_-d*f*u,this._w=l*h*u-d*f*_;break;case"XZY":this._x=d*h*u-l*f*_,this._y=l*f*u-d*h*_,this._z=l*h*_+d*f*u,this._w=l*h*u+d*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ah.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ah.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mc.copy(this).projectOnVector(e),this.sub(mc)}reflect(e){return this.sub(mc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mc=new N,ah=new gn,Xe=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],_=n[8],x=s[0],m=s[3],p=s[6],E=s[1],S=s[4],v=s[7],R=s[2],A=s[5],L=s[8];return r[0]=a*x+o*E+c*R,r[3]=a*m+o*S+c*A,r[6]=a*p+o*v+c*L,r[1]=l*x+h*E+u*R,r[4]=l*m+h*S+u*A,r[7]=l*p+h*v+u*L,r[2]=d*x+f*E+_*R,r[5]=d*m+f*S+_*A,r[8]=d*p+f*v+_*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,_=t*u+n*d+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=d*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(gc.makeScale(e,t)),this}rotate(e){return this.premultiply(gc.makeRotation(-e)),this}translate(e,t){return this.premultiply(gc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gc=new Xe;oh={};ch=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lh=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);et=mp();Ia=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{is===void 0&&(is=cr("canvas")),is.width=e.width,is.height=e.height;let s=is.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=is}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yn(t[n]/255)*255):t[n]=Yn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gp=0,ys=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Xi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(_c(s[a].image)):r.push(_c(s[a]))}else r=_c(s);n.url=r}return t||(e.images[this.uuid]=n),n}};_p=0,vc=new N,jt=class i extends Dn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=fi,s=fi,r=Tn,a=yi,o=wn,c=Rn,l=i.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Xi(),this.name="",this.source=new ys(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(vc).x}get height(){return this.source.getSize(vc).y}get depth(){return this.source.getSize(vc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fi:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case Ra:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fi:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case Ra:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=sl;jt.DEFAULT_ANISOTROPY=1;rt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],_=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(_+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,v=(f+1)/2,R=(p+1)/2,A=(h+d)/4,L=(u+x)/4,U=(_+m)/4;return S>v&&S>R?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=A/n,r=L/n):v>R?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=A/s,r=U/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=L/r,s=U/r),this.set(n,s,r,t),this}let E=Math.sqrt((m-_)*(m-_)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(m-_)/E,this.y=(u-x)/E,this.z=(d-h)/E,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pa=class extends Dn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new jt(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ys(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends Pa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},lr=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Da=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Un=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,bn):bn.fromBufferAttribute(r,a),bn.applyMatrix4(e.matrixWorld),this.expandByPoint(bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),na.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),na.copy(n.boundingBox)),na.applyMatrix4(e.matrixWorld),this.union(na)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bn),bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qs),ia.subVectors(this.max,qs),ss.subVectors(e.a,qs),rs.subVectors(e.b,qs),as.subVectors(e.c,qs),oi.subVectors(rs,ss),ci.subVectors(as,rs),Ii.subVectors(ss,as);let t=[0,-oi.z,oi.y,0,-ci.z,ci.y,0,-Ii.z,Ii.y,oi.z,0,-oi.x,ci.z,0,-ci.x,Ii.z,0,-Ii.x,-oi.y,oi.x,0,-ci.y,ci.x,0,-Ii.y,Ii.x,0];return!xc(t,ss,rs,as,ia)||(t=[1,0,0,0,1,0,0,0,1],!xc(t,ss,rs,as,ia))?!1:(sa.crossVectors(oi,ci),t=[sa.x,sa.y,sa.z],xc(t,ss,rs,as,ia))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hn=[new N,new N,new N,new N,new N,new N,new N,new N],bn=new N,na=new Un,ss=new N,rs=new N,as=new N,oi=new N,ci=new N,Ii=new N,qs=new N,ia=new N,sa=new N,Pi=new N;vp=new Un,Ys=new N,wc=new N,Bi=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):vp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ys.subVectors(e,this.center);let t=Ys.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ys,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ys.copy(e.center).add(wc)),this.expandByPoint(Ys.copy(e.center).sub(wc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wn=new N,yc=new N,ra=new N,li=new N,bc=new N,aa=new N,Mc=new N,gi=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){yc.copy(e).add(t).multiplyScalar(.5),ra.copy(t).sub(e).normalize(),li.copy(this.origin).sub(yc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ra),o=li.dot(this.direction),c=-li.dot(ra),l=li.lengthSq(),h=Math.abs(1-a*a),u,d,f,_;if(h>0)if(u=a*c-o,d=a*o-c,_=r*h,u>=0)if(d>=-_)if(d<=_){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-_?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=_?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(yc).addScaledVector(ra,d),f}intersectSphere(e,t){Wn.subVectors(e.center,this.origin);let n=Wn.dot(this.direction),s=Wn.dot(Wn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,n,s,r){bc.subVectors(t,e),aa.subVectors(n,e),Mc.crossVectors(bc,aa);let a=this.direction.dot(Mc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;li.subVectors(this.origin,e);let c=o*this.direction.dot(aa.crossVectors(li,aa));if(c<0)return null;let l=o*this.direction.dot(bc.cross(li));if(l<0||c+l>a)return null;let h=-o*li.dot(Mc);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pt=class i{constructor(e,t,n,s,r,a,o,c,l,h,u,d,f,_,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,f,_,x,m)}set(e,t,n,s,r,a,o,c,l,h,u,d,f,_,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=_,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/os.setFromMatrixColumn(e,0).length(),r=1/os.setFromMatrixColumn(e,1).length(),a=1/os.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,_=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+_*l,t[5]=d-x*l,t[9]=-o*c,t[2]=x-d*l,t[6]=_+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,_=l*h,x=l*u;t[0]=d+x*o,t[4]=_*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-_,t[6]=x+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,_=l*h,x=l*u;t[0]=d-x*o,t[4]=-a*u,t[8]=_+f*o,t[1]=f+_*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,_=o*h,x=o*u;t[0]=c*h,t[4]=_*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-_,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,_=o*c,x=o*l;t[0]=c*h,t[4]=x-d*u,t[8]=_*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+_,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*c,f=a*l,_=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-_,t[2]=_*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xp,e,wp)}lookAt(e,t,n){let s=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),hi.crossVectors(n,en),hi.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),hi.crossVectors(n,en)),hi.normalize(),oa.crossVectors(en,hi),s[0]=hi.x,s[4]=oa.x,s[8]=en.x,s[1]=hi.y,s[5]=oa.y,s[9]=en.y,s[2]=hi.z,s[6]=oa.z,s[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],_=n[2],x=n[6],m=n[10],p=n[14],E=n[3],S=n[7],v=n[11],R=n[15],A=s[0],L=s[4],U=s[8],w=s[12],M=s[1],D=s[5],P=s[9],F=s[13],O=s[2],Z=s[6],J=s[10],se=s[14],Y=s[3],oe=s[7],ue=s[11],ce=s[15];return r[0]=a*A+o*M+c*O+l*Y,r[4]=a*L+o*D+c*Z+l*oe,r[8]=a*U+o*P+c*J+l*ue,r[12]=a*w+o*F+c*se+l*ce,r[1]=h*A+u*M+d*O+f*Y,r[5]=h*L+u*D+d*Z+f*oe,r[9]=h*U+u*P+d*J+f*ue,r[13]=h*w+u*F+d*se+f*ce,r[2]=_*A+x*M+m*O+p*Y,r[6]=_*L+x*D+m*Z+p*oe,r[10]=_*U+x*P+m*J+p*ue,r[14]=_*w+x*F+m*se+p*ce,r[3]=E*A+S*M+v*O+R*Y,r[7]=E*L+S*D+v*Z+R*oe,r[11]=E*U+S*P+v*J+R*ue,r[15]=E*w+S*F+v*se+R*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],_=e[3],x=e[7],m=e[11],p=e[15];return _*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*f-n*c*f)+x*(+t*c*f-t*l*d+r*a*d-s*a*f+s*l*h-r*c*h)+m*(+t*l*u-t*o*f-r*a*u+n*a*f+r*o*h-n*l*h)+p*(-s*o*h-t*c*u+t*o*d+s*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],_=e[12],x=e[13],m=e[14],p=e[15],E=u*m*l-x*d*l+x*c*f-o*m*f-u*c*p+o*d*p,S=_*d*l-h*m*l-_*c*f+a*m*f+h*c*p-a*d*p,v=h*x*l-_*u*l+_*o*f-a*x*f-h*o*p+a*u*p,R=_*u*c-h*x*c-_*o*d+a*x*d+h*o*m-a*u*m,A=t*E+n*S+s*v+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/A;return e[0]=E*L,e[1]=(x*d*r-u*m*r-x*s*f+n*m*f+u*s*p-n*d*p)*L,e[2]=(o*m*r-x*c*r+x*s*l-n*m*l-o*s*p+n*c*p)*L,e[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*f-n*c*f)*L,e[4]=S*L,e[5]=(h*m*r-_*d*r+_*s*f-t*m*f-h*s*p+t*d*p)*L,e[6]=(_*c*r-a*m*r-_*s*l+t*m*l+a*s*p-t*c*p)*L,e[7]=(a*d*r-h*c*r+h*s*l-t*d*l-a*s*f+t*c*f)*L,e[8]=v*L,e[9]=(_*u*r-h*x*r-_*n*f+t*x*f+h*n*p-t*u*p)*L,e[10]=(a*x*r-_*o*r+_*n*l-t*x*l-a*n*p+t*o*p)*L,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*f-t*o*f)*L,e[12]=R*L,e[13]=(h*x*s-_*u*s+_*n*d-t*x*d-h*n*m+t*u*m)*L,e[14]=(_*o*s-a*x*s-_*n*c+t*x*c+a*n*m-t*o*m)*L,e[15]=(a*u*s-h*o*s+h*n*c-t*u*c-a*n*d+t*o*d)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,_=r*u,x=a*h,m=a*u,p=o*u,E=c*l,S=c*h,v=c*u,R=n.x,A=n.y,L=n.z;return s[0]=(1-(x+p))*R,s[1]=(f+v)*R,s[2]=(_-S)*R,s[3]=0,s[4]=(f-v)*A,s[5]=(1-(d+p))*A,s[6]=(m+E)*A,s[7]=0,s[8]=(_+S)*L,s[9]=(m-E)*L,s[10]=(1-(d+x))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=os.set(s[0],s[1],s[2]).length(),a=os.set(s[4],s[5],s[6]).length(),o=os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Mn.copy(this);let l=1/r,h=1/a,u=1/o;return Mn.elements[0]*=l,Mn.elements[1]*=l,Mn.elements[2]*=l,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=u,Mn.elements[9]*=u,Mn.elements[10]*=u,t.setFromRotationMatrix(Mn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=An,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),_,x;if(c)_=r/(a-r),x=a*r/(a-r);else if(o===An)_=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===or)_=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=An,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),_,x;if(c)_=1/(a-r),x=a/(a-r);else if(o===An)_=-2/(a-r),x=-(a+r)/(a-r);else if(o===or)_=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=_,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},os=new N,Mn=new pt,xp=new N(0,0,0),wp=new N(1,1,1),hi=new N,oa=new N,en=new N,hh=new pt,uh=new gn,_n=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uh.setFromEuler(this),this.setFromQuaternion(uh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";bs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yp=0,dh=new N,cs=new gn,Xn=new pt,ca=new N,Zs=new N,bp=new N,Mp=new gn,ph=new N(1,0,0),fh=new N(0,1,0),mh=new N(0,0,1),gh={type:"added"},Sp={type:"removed"},ls={type:"childadded",child:null},Sc={type:"childremoved",child:null},Ut=class i extends Dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new _n,n=new gn,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new Xe}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.multiply(cs),this}rotateOnWorldAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.premultiply(cs),this}rotateX(e){return this.rotateOnAxis(ph,e)}rotateY(e){return this.rotateOnAxis(fh,e)}rotateZ(e){return this.rotateOnAxis(mh,e)}translateOnAxis(e,t){return dh.copy(e).applyQuaternion(this.quaternion),this.position.add(dh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ph,e)}translateY(e){return this.translateOnAxis(fh,e)}translateZ(e){return this.translateOnAxis(mh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ca.copy(e):ca.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Zs,ca,this.up):Xn.lookAt(ca,Zs,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(Xn),this.quaternion.premultiply(cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gh),ls.child=e,this.dispatchEvent(ls),ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sp),Sc.child=e,this.dispatchEvent(Sc),Sc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gh),ls.child=e,this.dispatchEvent(ls),ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,e,bp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,Mp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ut.DEFAULT_UP=new N(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Sn=new N,$n=new N,Ac=new N,jn=new N,hs=new N,us=new N,_h=new N,Tc=new N,Ec=new N,Rc=new N,Cc=new rt,Ic=new rt,Pc=new rt,pi=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Sn.subVectors(e,t),s.cross(Sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Sn.subVectors(s,t),$n.subVectors(n,t),Ac.subVectors(e,t);let a=Sn.dot(Sn),o=Sn.dot($n),c=Sn.dot(Ac),l=$n.dot($n),h=$n.dot(Ac),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,_=(a*h-o*c)*d;return r.set(1-f-_,_,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,jn.x),c.addScaledVector(a,jn.y),c.addScaledVector(o,jn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Cc.setScalar(0),Ic.setScalar(0),Pc.setScalar(0),Cc.fromBufferAttribute(e,t),Ic.fromBufferAttribute(e,n),Pc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Cc,r.x),a.addScaledVector(Ic,r.y),a.addScaledVector(Pc,r.z),a}static isFrontFacing(e,t,n,s){return Sn.subVectors(n,t),$n.subVectors(e,t),Sn.cross($n).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Sn.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;hs.subVectors(s,n),us.subVectors(r,n),Tc.subVectors(e,n);let c=hs.dot(Tc),l=us.dot(Tc);if(c<=0&&l<=0)return t.copy(n);Ec.subVectors(e,s);let h=hs.dot(Ec),u=us.dot(Ec);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(hs,a);Rc.subVectors(e,r);let f=hs.dot(Rc),_=us.dot(Rc);if(_>=0&&f<=_)return t.copy(r);let x=f*l-c*_;if(x<=0&&l>=0&&_<=0)return o=l/(l-_),t.copy(n).addScaledVector(us,o);let m=h*_-f*u;if(m<=0&&u-h>=0&&f-_>=0)return _h.subVectors(r,s),o=(u-h)/(u-h+(f-_)),t.copy(s).addScaledVector(_h,o);let p=1/(m+x+d);return a=x*p,o=d*p,t.copy(n).addScaledVector(hs,a).addScaledVector(us,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Au={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},la={h:0,s:0,l:0};je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=et.workingColorSpace){if(e=ml(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Dc(a,r,e+1/3),this.g=Dc(a,r,e),this.b=Dc(a,r,e-1/3)}return et.colorSpaceToWorking(this,s),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=Au[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yn(e.r),this.g=Yn(e.g),this.b=Yn(e.b),this}copyLinearToSRGB(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return et.workingToColorSpace(Bt.copy(this),e),Math.round(Ye(Bt.r*255,0,255))*65536+Math.round(Ye(Bt.g*255,0,255))*256+Math.round(Ye(Bt.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(Bt.copy(this),t);let n=Bt.r,s=Bt.g,r=Bt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=Vt){et.workingToColorSpace(Bt.copy(this),e);let t=Bt.r,n=Bt.g,s=Bt.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ui),this.setHSL(ui.h+e,ui.s+t,ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ui),e.getHSL(la);let n=nr(ui.h,la.h,t),s=nr(ui.s,la.s,t),r=nr(ui.l,la.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bt=new je;je.NAMES=Au;Ap=0,Nn=class extends Dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=Jn,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ta,this.blendDst=Ea,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=Ni,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Jn&&(n.blending=this.blending),this.side!==Zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ta&&(n.blendSrc=this.blendSrc),this.blendDst!==Ea&&(n.blendDst=this.blendDst),this.blendEquation!==mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ni&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},En=class extends Nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Mt=new N,ha=new _e,Tp=0,$t=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$c,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ha.fromBufferAttribute(this,t),ha.applyMatrix3(e),this.setXY(t,ha.x,ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ms(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ms(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ms(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ms(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ms(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array),r=Gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$c&&(e.usage=this.usage),e}},hr=class extends $t{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ur=class extends $t{constructor(e,t,n){super(new Uint32Array(e),t,n)}},nt=class extends $t{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ep=0,pn=new pt,Lc=new Ut,ds=new N,tn=new Un,Js=new Un,Pt=new N,Dt=class i extends Dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gl(e)?ur:hr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return pn.makeRotationFromQuaternion(e),this.applyMatrix4(pn),this}rotateX(e){return pn.makeRotationX(e),this.applyMatrix4(pn),this}rotateY(e){return pn.makeRotationY(e),this.applyMatrix4(pn),this}rotateZ(e){return pn.makeRotationZ(e),this.applyMatrix4(pn),this}translate(e,t,n){return pn.makeTranslation(e,t,n),this.applyMatrix4(pn),this}scale(e,t,n){return pn.makeScale(e,t,n),this.applyMatrix4(pn),this}lookAt(e){return Lc.lookAt(e),Lc.updateMatrix(),this.applyMatrix4(Lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Js.setFromBufferAttribute(o),this.morphTargetsRelative?(Pt.addVectors(tn.min,Js.min),tn.expandByPoint(Pt),Pt.addVectors(tn.max,Js.max),tn.expandByPoint(Pt)):(tn.expandByPoint(Js.min),tn.expandByPoint(Js.max))}tn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Pt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Pt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Pt.fromBufferAttribute(o,l),c&&(ds.fromBufferAttribute(e,l),Pt.add(ds)),s=Math.max(s,n.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $t(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let U=0;U<n.count;U++)o[U]=new N,c[U]=new N;let l=new N,h=new N,u=new N,d=new _e,f=new _e,_=new _e,x=new N,m=new N;function p(U,w,M){l.fromBufferAttribute(n,U),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,U),f.fromBufferAttribute(r,w),_.fromBufferAttribute(r,M),h.sub(l),u.sub(l),f.sub(d),_.sub(d);let D=1/(f.x*_.y-_.x*f.y);isFinite(D)&&(x.copy(h).multiplyScalar(_.y).addScaledVector(u,-f.y).multiplyScalar(D),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-_.x).multiplyScalar(D),o[U].add(x),o[w].add(x),o[M].add(x),c[U].add(m),c[w].add(m),c[M].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let U=0,w=E.length;U<w;++U){let M=E[U],D=M.start,P=M.count;for(let F=D,O=D+P;F<O;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let S=new N,v=new N,R=new N,A=new N;function L(U){R.fromBufferAttribute(s,U),A.copy(R);let w=o[U];S.copy(w),S.sub(R.multiplyScalar(R.dot(w))).normalize(),v.crossVectors(A,w);let D=v.dot(c[U])<0?-1:1;a.setXYZW(U,S.x,S.y,S.z,D)}for(let U=0,w=E.length;U<w;++U){let M=E[U],D=M.start,P=M.count;for(let F=D,O=D+P;F<O;F+=3)L(e.getX(F+0)),L(e.getX(F+1)),L(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,c=new N,l=new N,h=new N,u=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){let _=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,_=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let p=0;p<h;p++)d[_++]=l[f++]}return new $t(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vh=new pt,Di=new gi,ua=new Bi,xh=new N,da=new N,pa=new N,fa=new N,Uc=new N,ma=new N,wh=new N,ga=new N,Ht=class extends Ut{constructor(e=new Dt,t=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ma.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Uc.fromBufferAttribute(u,e),a?ma.addScaledVector(Uc,h):ma.addScaledVector(Uc.sub(t),h))}t.add(ma)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(r),Di.copy(e.ray).recast(e.near),!(ua.containsPoint(Di.origin)===!1&&(Di.intersectSphere(ua,xh)===null||Di.origin.distanceToSquared(xh)>(e.far-e.near)**2))&&(vh.copy(r).invert(),Di.copy(e.ray).applyMatrix4(vh),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Di)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=d.length;_<x;_++){let m=d[_],p=a[m.materialIndex],E=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=E,R=S;v<R;v+=3){let A=o.getX(v),L=o.getX(v+1),U=o.getX(v+2);s=_a(this,p,e,n,l,h,u,A,L,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=_,p=x;m<p;m+=3){let E=o.getX(m),S=o.getX(m+1),v=o.getX(m+2);s=_a(this,a,e,n,l,h,u,E,S,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,x=d.length;_<x;_++){let m=d[_],p=a[m.materialIndex],E=Math.max(m.start,f.start),S=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=E,R=S;v<R;v+=3){let A=v,L=v+1,U=v+2;s=_a(this,p,e,n,l,h,u,A,L,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=_,p=x;m<p;m+=3){let E=m,S=m+1,v=m+2;s=_a(this,a,e,n,l,h,u,E,S,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};Kn=class i extends Dt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2));function _(x,m,p,E,S,v,R,A,L,U,w){let M=v/L,D=R/U,P=v/2,F=R/2,O=A/2,Z=L+1,J=U+1,se=0,Y=0,oe=new N;for(let ue=0;ue<J;ue++){let ce=ue*D-F;for(let Ce=0;Ce<Z;Ce++){let Ve=Ce*M-P;oe[x]=Ve*E,oe[m]=ce*S,oe[p]=O,l.push(oe.x,oe.y,oe.z),oe[x]=0,oe[m]=0,oe[p]=A>0?1:-1,h.push(oe.x,oe.y,oe.z),u.push(Ce/L),u.push(1-ue/U),se+=1}}for(let ue=0;ue<U;ue++)for(let ce=0;ce<L;ce++){let Ce=d+ce+Z*ue,Ve=d+ce+Z*(ue+1),we=d+(ce+1)+Z*(ue+1),Je=d+(ce+1)+Z*ue;c.push(Ce,Ve,Je),c.push(Ve,we,Je),Y+=6}o.addGroup(f,Y,w),f+=Y,d+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Tu={clone:$i,merge:kt},Ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qt=class extends Nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ip,this.fragmentShader=Pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$i(e.uniforms),this.uniformsGroups=Cp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},dr=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},di=new N,yh=new _e,bh=new _e,Lt=class extends dr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xs*2*Math.atan(Math.tan(tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(di.x,di.y).multiplyScalar(-e/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-e/di.z)}getViewSize(e,t){return this.getViewBounds(e,yh,bh),t.subVectors(bh,yh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ps=-90,fs=1,La=class extends Ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Lt(ps,fs,e,t);s.layers=this.layers,this.add(s);let r=new Lt(ps,fs,e,t);r.layers=this.layers,this.add(r);let a=new Lt(ps,fs,e,t);a.layers=this.layers,this.add(a);let o=new Lt(ps,fs,e,t);o.layers=this.layers,this.add(o);let c=new Lt(ps,fs,e,t);c.layers=this.layers,this.add(c);let l=new Lt(ps,fs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},pr=class extends jt{constructor(e=[],t=Hi,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ua=class extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new pr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kn(5,5,5),r=new qt({name:"CubemapFromEquirect",uniforms:$i(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:ti});r.uniforms.tEquirect.value=t;let a=new Ht(s,r),o=t.minFilter;return t.minFilter===yi&&(t.minFilter=Tn),new La(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},qn=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dp={type:"move"},Ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,_=.005;l.inputState.pinching&&d>f+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fr=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Nc=new N,Lp=new N,Up=new Xe,fn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Nc.subVectors(n,t).cross(Lp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Nc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Up.getNormalMatrix(e),s=this.coplanarPoint(Nc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Li=new Bi,Np=new _e(.5,.5),va=new N,Ss=class{constructor(e=new fn,t=new fn,n=new fn,s=new fn,r=new fn,a=new fn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=An,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],_=r[8],x=r[9],m=r[10],p=r[11],E=r[12],S=r[13],v=r[14],R=r[15];if(s[0].setComponents(l-a,f-h,p-_,R-E).normalize(),s[1].setComponents(l+a,f+h,p+_,R+E).normalize(),s[2].setComponents(l+o,f+u,p+x,R+S).normalize(),s[3].setComponents(l-o,f-u,p-x,R-S).normalize(),n)s[4].setComponents(c,d,m,v).normalize(),s[5].setComponents(l-c,f-d,p-m,R-v).normalize();else if(s[4].setComponents(l-c,f-d,p-m,R-v).normalize(),t===An)s[5].setComponents(l+c,f+d,p+m,R+v).normalize();else if(t===or)s[5].setComponents(c,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(e){Li.center.set(0,0,0);let t=Np.distanceTo(e.center);return Li.radius=.7071067811865476+t,Li.applyMatrix4(e.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(va.x=s.normal.x>0?e.max.x:e.min.x,va.y=s.normal.y>0?e.max.y:e.min.y,va.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(va)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mr=class extends Nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Na=new N,Fa=new N,Mh=new pt,Ks=new gi,xa=new Bi,Fc=new N,Sh=new N,Oa=class extends Ut{constructor(e=new Dt,t=new mr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Na.fromBufferAttribute(t,s-1),Fa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Na.distanceTo(Fa);e.setAttribute("lineDistance",new nt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(s),xa.radius+=r,e.ray.intersectsSphere(xa)===!1)return;Mh.copy(s).invert(),Ks.copy(e.ray).applyMatrix4(Mh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let x=f,m=_-1;x<m;x+=l){let p=h.getX(x),E=h.getX(x+1),S=wa(this,e,Ks,c,p,E,x);S&&t.push(S)}if(this.isLineLoop){let x=h.getX(_-1),m=h.getX(f),p=wa(this,e,Ks,c,x,m,_-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let x=f,m=_-1;x<m;x+=l){let p=wa(this,e,Ks,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=wa(this,e,Ks,c,_-1,f,_-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Ah=new N,Th=new N,Ba=class extends Oa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ah.fromBufferAttribute(t,s),Th.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ah.distanceTo(Th);e.setAttribute("lineDistance",new nt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},gr=class extends jt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},_r=class extends jt{constructor(e,t,n=bi,s,r,a,o=mn,c=mn,l,h=vs,u=1){if(h!==vs&&h!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ys(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},vr=class extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vn=class i extends Dt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],_=0,x=[],m=n/2,p=0;E(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(f,2));function E(){let v=new N,R=new N,A=0,L=(t-e)/n;for(let U=0;U<=r;U++){let w=[],M=U/r,D=M*(t-e)+e;for(let P=0;P<=s;P++){let F=P/s,O=F*c+o,Z=Math.sin(O),J=Math.cos(O);R.x=D*Z,R.y=-M*n+m,R.z=D*J,u.push(R.x,R.y,R.z),v.set(Z,L,J).normalize(),d.push(v.x,v.y,v.z),f.push(F,1-M),w.push(_++)}x.push(w)}for(let U=0;U<s;U++)for(let w=0;w<r;w++){let M=x[w][U],D=x[w+1][U],P=x[w+1][U+1],F=x[w][U+1];(e>0||w!==0)&&(h.push(M,D,F),A+=3),(t>0||w!==r-1)&&(h.push(D,P,F),A+=3)}l.addGroup(p,A,0),p+=A}function S(v){let R=_,A=new _e,L=new N,U=0,w=v===!0?e:t,M=v===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),_++;let D=_;for(let P=0;P<=s;P++){let O=P/s*c+o,Z=Math.cos(O),J=Math.sin(O);L.x=w*J,L.y=m*M,L.z=w*Z,u.push(L.x,L.y,L.z),d.push(0,M,0),A.x=Z*.5+.5,A.y=J*.5*M+.5,f.push(A.x,A.y),_++}for(let P=0;P<s;P++){let F=R+P,O=D+P;v===!0?h.push(O,O+1,F):h.push(O+1,O,F),U+=3}l.addGroup(p,U,v===!0?1:2),p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new _e:new N);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],a=[],o=new N,c=new pt;for(let f=0;f<=e;f++){let _=f/e;s[f]=this.getTangentAt(_,new N)}r[0]=new N,a[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Ye(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,_))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ye(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let _=1;_<=e;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],f*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},As=class extends nn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new _e){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ka=class extends As{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};ya=new N,Oc=new vl,Bc=new vl,kc=new vl,Ts=class extends nn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(ya.subVectors(s[0],s[1]).add(s[0]),l=ya);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ya.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ya),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),_<1e-4&&(_=x),m<1e-4&&(m=x),Oc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,_,x,m),Bc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,_,x,m),kc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,_,x,m)}else this.curveType==="catmullrom"&&(Oc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Bc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),kc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Oc.calc(c),Bc.calc(c),kc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};xr=class extends nn{constructor(e=new _e,t=new _e,n=new _e,s=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new _e){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(sr(e,s.x,r.x,a.x,o.x),sr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},za=class extends nn{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(sr(e,s.x,r.x,a.x,o.x),sr(e,s.y,r.y,a.y,o.y),sr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wr=class extends nn{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ga=class extends nn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yr=class extends nn{constructor(e=new _e,t=new _e,n=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _e){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ir(e,s.x,r.x,a.x),ir(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},br=class extends nn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ir(e,s.x,r.x,a.x),ir(e,s.y,r.y,a.y),ir(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mr=class extends nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Eh(o,c.x,l.x,h.x,u.x),Eh(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new _e().fromArray(s))}return this}},jc=Object.freeze({__proto__:null,ArcCurve:ka,CatmullRomCurve3:Ts,CubicBezierCurve:xr,CubicBezierCurve3:za,EllipseCurve:As,LineCurve:wr,LineCurve3:Ga,QuadraticBezierCurve:yr,QuadraticBezierCurve3:br,SplineCurve:Mr}),Va=class extends nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new jc[s.type]().fromJSON(s))}return this}},Sr=class extends Va{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new wr(this.currentPoint.clone(),new _e(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new yr(this.currentPoint.clone(),new _e(e,t),new _e(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new xr(this.currentPoint.clone(),new _e(e,t),new _e(n,s),new _e(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Mr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new As(e,t,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Es=class extends Sr{constructor(e){super(e),this.uuid=Xi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Sr().fromJSON(s))}return this}};Zc=class{static triangulate(e,t,n=2){return Hp(e,t,n)}},_s=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Ch(e),Ih(n,e);let a=e.length;t.forEach(Ch);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Ih(n,t[c]);let o=Zc.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};zi=class i extends Dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],_=[],x=[],m=[];for(let p=0;p<h;p++){let E=p*d-a;for(let S=0;S<l;S++){let v=S*u-r;_.push(v,-E,0),x.push(0,0,1),m.push(S/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let E=0;E<o;E++){let S=E+l*p,v=E+l*(p+1),R=E+1+l*(p+1),A=E+1+l*p;f.push(S,v,A),f.push(v,R,A)}this.setIndex(f),this.setAttribute("position",new nt(_,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Rr=class i extends Dt{constructor(e=new Es([new _e(0,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new nt(s,3)),this.setAttribute("normal",new nt(r,3)),this.setAttribute("uv",new nt(a,2));function l(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,_=d.holes;_s.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=_.length;m<p;m++){let E=_[m];_s.isClockWise(E)===!0&&(_[m]=E.reverse())}let x=_s.triangulateShape(f,_);for(let m=0,p=_.length;m<p;m++){let E=_[m];f=f.concat(E)}for(let m=0,p=f.length;m<p;m++){let E=f[m];s.push(E.x,E.y,0),r.push(0,0,1),a.push(E.x,E.y)}for(let m=0,p=x.length;m<p;m++){let E=x[m],S=E[0]+u,v=E[1]+u,R=E[2]+u;n.push(S,v,R),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return of(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};Cs=class i extends Dt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new N,d=new N,f=[],_=[],x=[],m=[];for(let p=0;p<=n;p++){let E=[],S=p/n,v=0;p===0&&a===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let R=0;R<=t;R++){let A=R/t;u.x=-e*Math.cos(s+A*r)*Math.sin(a+S*o),u.y=e*Math.cos(a+S*o),u.z=e*Math.sin(s+A*r)*Math.sin(a+S*o),_.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(A+v,1-S),E.push(l++)}h.push(E)}for(let p=0;p<n;p++)for(let E=0;E<t;E++){let S=h[p][E+1],v=h[p][E],R=h[p+1][E],A=h[p+1][E+1];(p!==0||a>0)&&f.push(S,v,A),(p!==n-1||c<Math.PI)&&f.push(v,R,A)}this.setIndex(f),this.setAttribute("position",new nt(_,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Qn=class i extends Dt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new N,u=new N,d=new N;for(let f=0;f<=n;f++)for(let _=0;_<=s;_++){let x=_/s*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(_/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let _=1;_<=s;_++){let x=(s+1)*f+_-1,m=(s+1)*(f-1)+_-1,p=(s+1)*(f-1)+_,E=(s+1)*f+_;a.push(x,m,E),a.push(m,p,E)}this.setIndex(a),this.setAttribute("position",new nt(o,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Cr=class i extends Dt{constructor(e=new br(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,c=new N,l=new _e,h=new N,u=[],d=[],f=[],_=[];x(),this.setIndex(_),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(f,2));function x(){for(let S=0;S<t;S++)m(S);m(r===!1?t:0),E(),p()}function m(S){h=e.getPointAt(S/t,h);let v=a.normals[S],R=a.binormals[S];for(let A=0;A<=s;A++){let L=A/s*Math.PI*2,U=Math.sin(L),w=-Math.cos(L);c.x=w*v.x+U*R.x,c.y=w*v.y+U*R.y,c.z=w*v.z+U*R.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let S=1;S<=t;S++)for(let v=1;v<=s;v++){let R=(s+1)*(S-1)+(v-1),A=(s+1)*S+(v-1),L=(s+1)*S+v,U=(s+1)*(S-1)+v;_.push(R,A,U),_.push(A,L,U)}}function E(){for(let S=0;S<=t;S++)for(let v=0;v<=s;v++)l.x=S/t,l.y=v/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new jc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Ir=class extends Nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jo,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pr=class extends Nn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new je(16777215),this.specular=new je(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jo,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ha=class extends Nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wa=class extends Nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Gi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xa=class extends Gi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vc,endingEnd:Vc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hc:r=e,o=2*t-n;break;case Wc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Hc:a=e,c=2*n-t;break;case Wc:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(n-t)/(s-t),x=_*_,m=x*_,p=-d*m+2*d*x-d*_,E=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*_+1,S=(-1-f)*m+(1.5+f)*x+.5*_,v=f*m-f*x;for(let R=0;R!==o;++R)r[R]=p*a[h+R]+E*a[l+R]+S*a[c+R]+v*a[u+R];return r}},$a=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},ja=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},sn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sa(t,this.TimeBufferType),this.values=Sa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Sa(e.times,Array),values:Sa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case rr:t=this.InterpolantFactoryMethodDiscrete;break;case Ca:t=this.InterpolantFactoryMethodLinear;break;case Aa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rr;case this.InterpolantFactoryMethodLinear:return Ca;case this.InterpolantFactoryMethodSmooth:return Aa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&cf(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Aa,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let _=0;_!==n;++_){let x=t[u+_];if(x!==t[d+_]||x!==t[f+_]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};sn.prototype.ValueTypeName="";sn.prototype.TimeBufferType=Float32Array;sn.prototype.ValueBufferType=Float32Array;sn.prototype.DefaultInterpolation=Ca;_i=class extends sn{constructor(e,t,n){super(e,t,n)}};_i.prototype.ValueTypeName="bool";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=rr;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;qa=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};qa.prototype.ValueTypeName="color";Ya=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};Ya.prototype.ValueTypeName="number";Za=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)gn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Dr=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Za(this.times,this.values,this.getValueSize(),e)}};Dr.prototype.ValueTypeName="quaternion";Dr.prototype.InterpolantFactoryMethodSmooth=void 0;vi=class extends sn{constructor(e,t,n){super(e,t,n)}};vi.prototype.ValueTypeName="string";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=rr;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;Ja=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};Ja.prototype.ValueTypeName="vector";Ka=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],_=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Pu=new Ka,Qa=class{constructor(e){this.manager=e!==void 0?e:Pu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Qa.DEFAULT_MATERIAL_NAME="__DEFAULT";Is=class extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Lr=class extends Is{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},zc=new pt,Ph=new N,Dh=new N,eo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ss,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ph.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ph),Dh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Dh),t.updateMatrixWorld(),zc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Lh=new pt,Qs=new N,Gc=new N,Jc=class extends eo{constructor(){super(new Lt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _e(4,2),this._viewportCount=6,this._viewports=[new rt(2,1,1,1),new rt(0,1,1,1),new rt(3,1,1,1),new rt(1,1,1,1),new rt(3,0,1,1),new rt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Qs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Qs),Gc.copy(n.position),Gc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Gc),n.updateMatrixWorld(),s.makeTranslation(-Qs.x,-Qs.y,-Qs.z),Lh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lh,n.coordinateSystem,n.reversedDepth)}},Vi=class extends Is{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Jc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ur=class extends dr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kc=class extends eo{constructor(){super(new Ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Nr=class extends Is{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new Kc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},to=class extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},xl="\\[\\]\\.:\\/",lf=new RegExp("["+xl+"]","g"),wl="[^"+xl+"]",hf="[^"+xl.replace("\\.","")+"]",uf=/((?:WC+[\/:])*)/.source.replace("WC",wl),df=/(WCOD+)?/.source.replace("WCOD",hf),pf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wl),ff=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wl),mf=new RegExp("^"+uf+df+pf+ff+"$"),gf=["material","materials","bones","map"],Qc=class{constructor(e,t,n){let s=n||dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lf,"")}static parseTrackName(e){let t=mf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);gf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dt.Composite=Qc;dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray];dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];B2=new Float32Array(1),Uh=new pt,Fr=class{constructor(e,t,n=0,s=1/0){this.ray=new gi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new bs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Uh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Uh),this}intersectObject(e,t=!0,n=[]){return el(e,this,n,t),n.sort(Nh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)el(e[s],this,n,t);return n.sort(Nh),n}};ei=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ye(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ye(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Or=class extends Ba{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new Dt;r.setIndex(new $t(n,1)),r.setAttribute("position",new nt(s,3)),super(r,new mr({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}},Br=class extends Dn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function td(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function xf(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<u.length;f++){let _=u[d],x=u[f];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,_=u.length;f<_;f++){let x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}function eg(i,e,t,n,s,r,a){let o=new je(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function _(S){let v=S.isScene===!0?S.background:null;return v&&v.isTexture&&(v=(S.backgroundBlurriness>0?t:e).get(v)),v}function x(S){let v=!1,R=_(S);R===null?p(o,c):R&&R.isColor&&(p(R,1),v=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,v){let R=_(v);R&&(R.isCubeTexture||R.mapping===Gr)?(h===void 0&&(h=new Ht(new Kn(1,1,1),new qt({name:"BackgroundCubeMaterial",uniforms:$i(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,L,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ji.copy(v.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Q0.makeRotationFromEuler(ji)),h.material.toneMapped=et.getTransfer(R.colorSpace)!==at,(u!==R||d!==R.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=R,d=R.version,f=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Ht(new zi(2,2),new qt({name:"BackgroundMaterial",uniforms:$i(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=et.getTransfer(R.colorSpace)!==at,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||d!==R.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=R,d=R.version,f=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,v){S.getRGB(qo,_l(i)),n.buffers.color.setClear(qo.r,qo.g,qo.b,v,a)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,v=1){o.set(S),c=v,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(o,c)},render:x,addToRenderList:m,dispose:E}}function tg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(M,D,P,F,O){let Z=!1,J=u(F,P,D);r!==J&&(r=J,l(r.object)),Z=f(M,F,P,O),Z&&_(M,F,P,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,v(M,D,P,F),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,D,P){let F=P.wireframe===!0,O=n[M.id];O===void 0&&(O={},n[M.id]=O);let Z=O[D.id];Z===void 0&&(Z={},O[D.id]=Z);let J=Z[F];return J===void 0&&(J=d(c()),Z[F]=J),J}function d(M){let D=[],P=[],F=[];for(let O=0;O<t;O++)D[O]=0,P[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:P,attributeDivisors:F,object:M,attributes:{},index:null}}function f(M,D,P,F){let O=r.attributes,Z=D.attributes,J=0,se=P.getAttributes();for(let Y in se)if(se[Y].location>=0){let ue=O[Y],ce=Z[Y];if(ce===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(ce=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(ce=M.instanceColor)),ue===void 0||ue.attribute!==ce||ce&&ue.data!==ce.data)return!0;J++}return r.attributesNum!==J||r.index!==F}function _(M,D,P,F){let O={},Z=D.attributes,J=0,se=P.getAttributes();for(let Y in se)if(se[Y].location>=0){let ue=Z[Y];ue===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(ue=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(ue=M.instanceColor));let ce={};ce.attribute=ue,ue&&ue.data&&(ce.data=ue.data),O[Y]=ce,J++}r.attributes=O,r.attributesNum=J,r.index=F}function x(){let M=r.newAttributes;for(let D=0,P=M.length;D<P;D++)M[D]=0}function m(M){p(M,0)}function p(M,D){let P=r.newAttributes,F=r.enabledAttributes,O=r.attributeDivisors;P[M]=1,F[M]===0&&(i.enableVertexAttribArray(M),F[M]=1),O[M]!==D&&(i.vertexAttribDivisor(M,D),O[M]=D)}function E(){let M=r.newAttributes,D=r.enabledAttributes;for(let P=0,F=D.length;P<F;P++)D[P]!==M[P]&&(i.disableVertexAttribArray(P),D[P]=0)}function S(M,D,P,F,O,Z,J){J===!0?i.vertexAttribIPointer(M,D,P,O,Z):i.vertexAttribPointer(M,D,P,F,O,Z)}function v(M,D,P,F){x();let O=F.attributes,Z=P.getAttributes(),J=D.defaultAttributeValues;for(let se in Z){let Y=Z[se];if(Y.location>=0){let oe=O[se];if(oe===void 0&&(se==="instanceMatrix"&&M.instanceMatrix&&(oe=M.instanceMatrix),se==="instanceColor"&&M.instanceColor&&(oe=M.instanceColor)),oe!==void 0){let ue=oe.normalized,ce=oe.itemSize,Ce=e.get(oe);if(Ce===void 0)continue;let Ve=Ce.buffer,we=Ce.type,Je=Ce.bytesPerElement,te=we===i.INT||we===i.UNSIGNED_INT||oe.gpuType===po;if(oe.isInterleavedBufferAttribute){let re=oe.data,Te=re.stride,Be=oe.offset;if(re.isInstancedInterleavedBuffer){for(let Pe=0;Pe<Y.locationSize;Pe++)p(Y.location+Pe,re.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Pe=0;Pe<Y.locationSize;Pe++)m(Y.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,Ve);for(let Pe=0;Pe<Y.locationSize;Pe++)S(Y.location+Pe,ce/Y.locationSize,we,ue,Te*Je,(Be+ce/Y.locationSize*Pe)*Je,te)}else{if(oe.isInstancedBufferAttribute){for(let re=0;re<Y.locationSize;re++)p(Y.location+re,oe.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let re=0;re<Y.locationSize;re++)m(Y.location+re);i.bindBuffer(i.ARRAY_BUFFER,Ve);for(let re=0;re<Y.locationSize;re++)S(Y.location+re,ce/Y.locationSize,we,ue,ce*Je,ce/Y.locationSize*re*Je,te)}}else if(J!==void 0){let ue=J[se];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(Y.location,ue);break;case 3:i.vertexAttrib3fv(Y.location,ue);break;case 4:i.vertexAttrib4fv(Y.location,ue);break;default:i.vertexAttrib1fv(Y.location,ue)}}}}E()}function R(){U();for(let M in n){let D=n[M];for(let P in D){let F=D[P];for(let O in F)h(F[O].object),delete F[O];delete D[P]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;let D=n[M.id];for(let P in D){let F=D[P];for(let O in F)h(F[O].object),delete F[O];delete D[P]}delete n[M.id]}function L(M){for(let D in n){let P=n[D];if(P[M.id]===void 0)continue;let F=P[M.id];for(let O in F)h(F[O].object),delete F[O];delete P[M.id]}}function U(){w(),a=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:m,disableUnusedAttributes:E}}function ng(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let _=0;_<u;_++)f+=h[_];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<l.length;_++)a(l[_],h[_],d[_]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let _=0;for(let x=0;x<u;x++)_+=h[x]*d[x];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function ig(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(L){return!(L!==wn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){let U=L===Ls&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Rn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==On&&!U)}function c(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=_>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:R,maxSamples:A}}function sg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new fn,o=new Xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let _=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||_===null||_.length===0||r&&!m)r?h(null):l();else{let E=r?0:n,S=E*4,v=p.clippingState||null;c.value=v,v=h(_,d,S,f);for(let R=0;R!==S;++R)v[R]=t[R];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,_){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,_!==!0||m===null){let p=f+x*4,E=d.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,v=f;S!==x;++S,v+=4)a.copy(u[S]).applyMatrix4(E,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function rg(i){let e=new WeakMap;function t(a,o){return o===Ps?a.mapping=Hi:o===ho&&(a.mapping=Wi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ps||o===ho)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Ua(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}function og(i){let e=[],t=[],n=[],s=i,r=i-Bs+1+Du.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Bs?c=Du[a-i+Bs-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,_=6,x=3,m=2,p=1,E=new Float32Array(x*_*f),S=new Float32Array(m*_*f),v=new Float32Array(p*_*f);for(let A=0;A<f;A++){let L=A%3*2/3-1,U=A>2?0:-1,w=[L,U,0,L+2/3,U,0,L+2/3,U+1,0,L,U,0,L+2/3,U+1,0,L,U+1,0];E.set(w,x*_*A),S.set(d,m*_*A);let M=[A,A,A,A,A,A];v.set(M,p*_*A)}let R=new Dt;R.setAttribute("position",new $t(E,x)),R.setAttribute("uv",new $t(S,m)),R.setAttribute("faceIndex",new $t(v,p)),e.push(R),s>Bs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Nu(i,e,t){let n=new Ln(i,e,t);return n.texture.mapping=Gr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Yo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function cg(i,e,t){let n=new Float32Array(Zi),s=new N(0,1,0);return new qt({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Fu(){return new qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Ou(){return new qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Ol(){return`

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
	`}function lg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Ps||c===ho,h=c===Hi||c===Wi;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Jo(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Jo(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function hg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ws("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ug(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let _ in d.attributes)e.remove(d.attributes[_]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,_=u.attributes.position,x=0;if(f!==null){let E=f.array;x=f.version;for(let S=0,v=E.length;S<v;S+=3){let R=E[S+0],A=E[S+1],L=E[S+2];d.push(R,A,A,L,L,R)}}else if(_!==void 0){let E=_.array;x=_.version;for(let S=0,v=E.length/3-1;S<v;S+=3){let R=S+0,A=S+1,L=S+2;d.push(R,A,A,L,L,R)}}else return;let m=new(gl(d)?ur:hr)(d,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function dg(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function l(d,f,_){_!==0&&(i.drawElementsInstanced(n,f,r,d*a,_),t.update(f,n,_))}function h(d,f,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,_);let m=0;for(let p=0;p<_;p++)m+=f[p];t.update(m,n,1)}function u(d,f,_,x){if(_===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,_);let p=0;for(let E=0;E<_;E++)p+=f[E]*x[E];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function pg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function fg(i,e,t){let n=new WeakMap,s=new rt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let w=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],S=0;f===!0&&(S=1),_===!0&&(S=2),x===!0&&(S=3);let v=o.attributes.position.count*S,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let A=new Float32Array(v*R*4*u),L=new lr(A,v,R,u);L.type=On,L.needsUpdate=!0;let U=S*4;for(let M=0;M<u;M++){let D=m[M],P=p[M],F=E[M],O=v*R*4*M;for(let Z=0;Z<D.count;Z++){let J=Z*U;f===!0&&(s.fromBufferAttribute(D,Z),A[O+J+0]=s.x,A[O+J+1]=s.y,A[O+J+2]=s.z,A[O+J+3]=0),_===!0&&(s.fromBufferAttribute(P,Z),A[O+J+4]=s.x,A[O+J+5]=s.y,A[O+J+6]=s.z,A[O+J+7]=0),x===!0&&(s.fromBufferAttribute(F,Z),A[O+J+8]=s.x,A[O+J+9]=s.y,A[O+J+10]=s.z,A[O+J+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:L,size:new _e(v,R)},n.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let _=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function mg(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}function zs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ku[s];if(r===void 0&&(r=new Float32Array(s),ku[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Tt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Et(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Qo(i,e){let t=zu[e];t===void 0&&(t=new Int32Array(e),zu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function gg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2fv(this.addr,e),Et(t,e)}}function vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;i.uniform3fv(this.addr,e),Et(t,e)}}function xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4fv(this.addr,e),Et(t,e)}}function wg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(Tt(t,n))return;Hu.set(n),i.uniformMatrix2fv(this.addr,!1,Hu),Et(t,n)}}function yg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(Tt(t,n))return;Vu.set(n),i.uniformMatrix3fv(this.addr,!1,Vu),Et(t,n)}}function bg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(Tt(t,n))return;Gu.set(n),i.uniformMatrix4fv(this.addr,!1,Gu),Et(t,n)}}function Mg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2iv(this.addr,e),Et(t,e)}}function Ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3iv(this.addr,e),Et(t,e)}}function Tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4iv(this.addr,e),Et(t,e)}}function Eg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2uiv(this.addr,e),Et(t,e)}}function Cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3uiv(this.addr,e),Et(t,e)}}function Ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4uiv(this.addr,e),Et(t,e)}}function Pg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Bu.compareFunction=pl,r=Bu):r=nd,t.setTexture2D(e||r,s)}function Dg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||sd,s)}function Lg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||rd,s)}function Ug(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||id,s)}function Ng(i){switch(i){case 5126:return gg;case 35664:return _g;case 35665:return vg;case 35666:return xg;case 35674:return wg;case 35675:return yg;case 35676:return bg;case 5124:case 35670:return Mg;case 35667:case 35671:return Sg;case 35668:case 35672:return Ag;case 35669:case 35673:return Tg;case 5125:return Eg;case 36294:return Rg;case 36295:return Cg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Pg;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return Lg;case 36289:case 36303:case 36311:case 36292:return Ug}}function Fg(i,e){i.uniform1fv(this.addr,e)}function Og(i,e){let t=zs(e,this.size,2);i.uniform2fv(this.addr,t)}function Bg(i,e){let t=zs(e,this.size,3);i.uniform3fv(this.addr,t)}function kg(i,e){let t=zs(e,this.size,4);i.uniform4fv(this.addr,t)}function zg(i,e){let t=zs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Gg(i,e){let t=zs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Vg(i,e){let t=zs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Hg(i,e){i.uniform1iv(this.addr,e)}function Wg(i,e){i.uniform2iv(this.addr,e)}function Xg(i,e){i.uniform3iv(this.addr,e)}function $g(i,e){i.uniform4iv(this.addr,e)}function jg(i,e){i.uniform1uiv(this.addr,e)}function qg(i,e){i.uniform2uiv(this.addr,e)}function Yg(i,e){i.uniform3uiv(this.addr,e)}function Zg(i,e){i.uniform4uiv(this.addr,e)}function Jg(i,e,t){let n=this.cache,s=e.length,r=Qo(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||nd,r[a])}function Kg(i,e,t){let n=this.cache,s=e.length,r=Qo(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||sd,r[a])}function Qg(i,e,t){let n=this.cache,s=e.length,r=Qo(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||rd,r[a])}function e1(i,e,t){let n=this.cache,s=e.length,r=Qo(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||id,r[a])}function t1(i){switch(i){case 5126:return Fg;case 35664:return Og;case 35665:return Bg;case 35666:return kg;case 35674:return zg;case 35675:return Gg;case 35676:return Vg;case 5124:case 35670:return Hg;case 35667:case 35671:return Wg;case 35668:case 35672:return Xg;case 35669:case 35673:return $g;case 5125:return jg;case 36294:return qg;case 36295:return Yg;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Jg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return Qg;case 36289:case 36303:case 36311:case 36292:return e1}}function Wu(i,e){i.seq.push(e),i.map[e.id]=e}function n1(i,e,t){let n=i.name,s=n.length;for(Rl.lastIndex=0;;){let r=Rl.exec(n),a=Rl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Wu(t,l===void 0?new Cl(o,i,e):new Il(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Pl(o),Wu(t,u)),t=u}}}function Xu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function r1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function a1(i){et._getMatrix($u,et.workingColorSpace,i);let e=`mat3( ${$u.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(i)){case ar:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ju(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+r1(i.getShaderSource(e),o)}else return r}function o1(i,e){let t=a1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function c1(i,e){let t;switch(e){case ru:t="Linear";break;case au:t="Reinhard";break;case ou:t="Cineon";break;case cu:t="ACESFilmic";break;case hu:t="AgX";break;case uu:t="Neutral";break;case lu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function l1(){et.getLuminanceCoefficients(Zo);let i=Zo.x.toFixed(4),e=Zo.y.toFixed(4),t=Zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jr).join(`
`)}function u1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function d1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function jr(i){return i!==""}function qu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Dl(i){return i.replace(p1,m1)}function m1(i,e){let t=Ze[e];if(t===void 0){let n=f1.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Dl(t)}function Zu(i){return i.replace(g1,_1)}function _1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ju(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function v1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===kr?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Bh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Fn&&(e="SHADOWMAP_TYPE_VSM"),e}function x1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Hi:case Wi:e="ENVMAP_TYPE_CUBE";break;case Gr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function w1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Wi&&(e="ENVMAP_MODE_REFRACTION"),e}function y1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case lo:e="ENVMAP_BLENDING_MULTIPLY";break;case iu:e="ENVMAP_BLENDING_MIX";break;case su:e="ENVMAP_BLENDING_ADD";break}return e}function b1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function M1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=v1(t),l=x1(t),h=w1(t),u=y1(t),d=b1(t),f=h1(t),_=u1(r),x=s.createProgram(),m,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(jr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(jr).join(`
`),p.length>0&&(p+=`
`)):(m=[Ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jr).join(`
`),p=[Ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?Ze.tonemapping_pars_fragment:"",t.toneMapping!==ni?c1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,o1("linearToOutputTexel",t.outputColorSpace),l1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jr).join(`
`)),a=Dl(a),a=qu(a,t),a=Yu(a,t),o=Dl(o),o=qu(o,t),o=Yu(o,t),a=Zu(a),o=Zu(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=E+m+a,v=E+p+o,R=Xu(s,s.VERTEX_SHADER,S),A=Xu(s,s.FRAGMENT_SHADER,v);s.attachShader(x,R),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function L(D){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(R)||"",O=s.getShaderInfoLog(A)||"",Z=P.trim(),J=F.trim(),se=O.trim(),Y=!0,oe=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,A);else{let ue=ju(s,R,"vertex"),ce=ju(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Z+`
`+ue+`
`+ce)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(J===""||se==="")&&(oe=!1);oe&&(D.diagnostics={runnable:Y,programLog:Z,vertexShader:{log:J,prefix:m},fragmentShader:{log:se,prefix:p}})}s.deleteShader(R),s.deleteShader(A),U=new ks(s,x),w=d1(s,x)}let U;this.getUniforms=function(){return U===void 0&&L(this),U};let w;this.getAttributes=function(){return w===void 0&&L(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,i1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=s1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=A,this}function A1(i,e,t,n,s,r,a){let o=new bs,c=new Ll,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,M,D,P,F){let O=P.fog,Z=F.geometry,J=w.isMeshStandardMaterial?P.environment:null,se=(w.isMeshStandardMaterial?t:e).get(w.envMap||J),Y=se&&se.mapping===Gr?se.image.height:null,oe=_[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let ue=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ce=ue!==void 0?ue.length:0,Ce=0;Z.morphAttributes.position!==void 0&&(Ce=1),Z.morphAttributes.normal!==void 0&&(Ce=2),Z.morphAttributes.color!==void 0&&(Ce=3);let Ve,we,Je,te;if(oe){let st=Bn[oe];Ve=st.vertexShader,we=st.fragmentShader}else Ve=w.vertexShader,we=w.fragmentShader,c.update(w),Je=c.getVertexShaderID(w),te=c.getFragmentShaderID(w);let re=i.getRenderTarget(),Te=i.state.buffers.depth.getReversed(),Be=F.isInstancedMesh===!0,Pe=F.isBatchedMesh===!0,Ke=!!w.map,bt=!!w.matcap,T=!!se,Ae=!!w.aoMap,I=!!w.lightMap,B=!!w.bumpMap,q=!!w.normalMap,H=!!w.displacementMap,W=!!w.emissiveMap,fe=!!w.metalnessMap,Ee=!!w.roughnessMap,Me=w.anisotropy>0,y=w.clearcoat>0,g=w.dispersion>0,C=w.iridescence>0,V=w.sheen>0,G=w.transmission>0,z=Me&&!!w.anisotropyMap,le=y&&!!w.clearcoatMap,$=y&&!!w.clearcoatNormalMap,ne=y&&!!w.clearcoatRoughnessMap,ve=C&&!!w.iridescenceMap,he=C&&!!w.iridescenceThicknessMap,ye=V&&!!w.sheenColorMap,Oe=V&&!!w.sheenRoughnessMap,De=!!w.specularMap,xe=!!w.specularColorMap,$e=!!w.specularIntensityMap,k=G&&!!w.transmissionMap,me=G&&!!w.thicknessMap,ge=!!w.gradientMap,Ie=!!w.alphaMap,de=w.alphaTest>0,ie=!!w.alphaHash,Ne=!!w.extensions,We=ni;w.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(We=i.toneMapping);let ht={shaderID:oe,shaderType:w.type,shaderName:w.name,vertexShader:Ve,fragmentShader:we,defines:w.defines,customVertexShaderID:Je,customFragmentShaderID:te,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Pe,batchingColor:Pe&&F._colorsTexture!==null,instancing:Be,instancingColor:Be&&F.instanceColor!==null,instancingMorph:Be&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Oi,alphaToCoverage:!!w.alphaToCoverage,map:Ke,matcap:bt,envMap:T,envMapMode:T&&se.mapping,envMapCubeUVHeight:Y,aoMap:Ae,lightMap:I,bumpMap:B,normalMap:q,displacementMap:d&&H,emissiveMap:W,normalMapObjectSpace:q&&w.normalMapType===mu,normalMapTangentSpace:q&&w.normalMapType===jo,metalnessMap:fe,roughnessMap:Ee,anisotropy:Me,anisotropyMap:z,clearcoat:y,clearcoatMap:le,clearcoatNormalMap:$,clearcoatRoughnessMap:ne,dispersion:g,iridescence:C,iridescenceMap:ve,iridescenceThicknessMap:he,sheen:V,sheenColorMap:ye,sheenRoughnessMap:Oe,specularMap:De,specularColorMap:xe,specularIntensityMap:$e,transmission:G,transmissionMap:k,thicknessMap:me,gradientMap:ge,opaque:w.transparent===!1&&w.blending===Jn&&w.alphaToCoverage===!1,alphaMap:Ie,alphaTest:de,alphaHash:ie,combine:w.combine,mapUv:Ke&&x(w.map.channel),aoMapUv:Ae&&x(w.aoMap.channel),lightMapUv:I&&x(w.lightMap.channel),bumpMapUv:B&&x(w.bumpMap.channel),normalMapUv:q&&x(w.normalMap.channel),displacementMapUv:H&&x(w.displacementMap.channel),emissiveMapUv:W&&x(w.emissiveMap.channel),metalnessMapUv:fe&&x(w.metalnessMap.channel),roughnessMapUv:Ee&&x(w.roughnessMap.channel),anisotropyMapUv:z&&x(w.anisotropyMap.channel),clearcoatMapUv:le&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:$&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:he&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&x(w.sheenRoughnessMap.channel),specularMapUv:De&&x(w.specularMap.channel),specularColorMapUv:xe&&x(w.specularColorMap.channel),specularIntensityMapUv:$e&&x(w.specularIntensityMap.channel),transmissionMapUv:k&&x(w.transmissionMap.channel),thicknessMapUv:me&&x(w.thicknessMap.channel),alphaMapUv:Ie&&x(w.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(q||Me),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Z.attributes.uv&&(Ke||Ie),fog:!!O,useFog:w.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Te,skinning:F.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Ce,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:Ke&&w.map.isVideoTexture===!0&&et.getTransfer(w.map.colorSpace)===at,decodeVideoTextureEmissive:W&&w.emissiveMap.isVideoTexture===!0&&et.getTransfer(w.emissiveMap.colorSpace)===at,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===xn,flipSided:w.side===Wt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ne&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&w.extensions.multiDraw===!0||Pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let D in w.defines)M.push(D),M.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(E(M,w),S(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function E(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function S(w,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){let M=_[w.type],D;if(M){let P=Bn[M];D=Tu.clone(P.uniforms)}else D=w.uniforms;return D}function R(w,M){let D;for(let P=0,F=h.length;P<F;P++){let O=h[P];if(O.cacheKey===M){D=O,++D.usedTimes;break}}return D===void 0&&(D=new M1(i,M,w,r),h.push(D)),D}function A(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function L(w){c.remove(w)}function U(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:A,releaseShaderCache:L,programs:h,dispose:U}}function T1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function E1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ku(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Qu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,f,_,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:_,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=_,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function o(u,d,f,_,x,m){let p=a(u,d,f,_,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,_,x,m){let p=a(u,d,f,_,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||E1),n.length>1&&n.sort(d||Ku),s.length>1&&s.sort(d||Ku)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function R1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Qu,i.set(n,[a])):s>=r.length?(a=new Qu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function C1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new je};break;case"SpotLight":t={position:new N,direction:new N,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function I1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function D1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function L1(i){let e=new C1,t=I1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let s=new N,r=new pt,a=new pt;function o(l){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,_=0,x=0,m=0,p=0,E=0,S=0,v=0,R=0,A=0,L=0;l.sort(D1);for(let w=0,M=l.length;w<M;w++){let D=l[w],P=D.color,F=D.intensity,O=D.distance,Z=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=P.r*F,u+=P.g*F,d+=P.b*F;else if(D.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(D.sh.coefficients[J],F);L++}else if(D.isDirectionalLight){let J=e.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let se=D.shadow,Y=t.get(D);Y.shadowIntensity=se.intensity,Y.shadowBias=se.bias,Y.shadowNormalBias=se.normalBias,Y.shadowRadius=se.radius,Y.shadowMapSize=se.mapSize,n.directionalShadow[f]=Y,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=D.shadow.matrix,E++}n.directional[f]=J,f++}else if(D.isSpotLight){let J=e.get(D);J.position.setFromMatrixPosition(D.matrixWorld),J.color.copy(P).multiplyScalar(F),J.distance=O,J.coneCos=Math.cos(D.angle),J.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),J.decay=D.decay,n.spot[x]=J;let se=D.shadow;if(D.map&&(n.spotLightMap[R]=D.map,R++,se.updateMatrices(D),D.castShadow&&A++),n.spotLightMatrix[x]=se.matrix,D.castShadow){let Y=t.get(D);Y.shadowIntensity=se.intensity,Y.shadowBias=se.bias,Y.shadowNormalBias=se.normalBias,Y.shadowRadius=se.radius,Y.shadowMapSize=se.mapSize,n.spotShadow[x]=Y,n.spotShadowMap[x]=Z,v++}x++}else if(D.isRectAreaLight){let J=e.get(D);J.color.copy(P).multiplyScalar(F),J.halfWidth.set(D.width*.5,0,0),J.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=J,m++}else if(D.isPointLight){let J=e.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),J.distance=D.distance,J.decay=D.decay,D.castShadow){let se=D.shadow,Y=t.get(D);Y.shadowIntensity=se.intensity,Y.shadowBias=se.bias,Y.shadowNormalBias=se.normalBias,Y.shadowRadius=se.radius,Y.shadowMapSize=se.mapSize,Y.shadowCameraNear=se.camera.near,Y.shadowCameraFar=se.camera.far,n.pointShadow[_]=Y,n.pointShadowMap[_]=Z,n.pointShadowMatrix[_]=D.shadow.matrix,S++}n.point[_]=J,_++}else if(D.isHemisphereLight){let J=e.get(D);J.skyColor.copy(D.color).multiplyScalar(F),J.groundColor.copy(D.groundColor).multiplyScalar(F),n.hemi[p]=J,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let U=n.hash;(U.directionalLength!==f||U.pointLength!==_||U.spotLength!==x||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==E||U.numPointShadows!==S||U.numSpotShadows!==v||U.numSpotMaps!==R||U.numLightProbes!==L)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+R-A,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=L,U.directionalLength=f,U.pointLength=_,U.spotLength=x,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=E,U.numPointShadows=S,U.numSpotShadows=v,U.numSpotMaps=R,U.numLightProbes=L,n.version=P1++)}function c(l,h){let u=0,d=0,f=0,_=0,x=0,m=h.matrixWorldInverse;for(let p=0,E=l.length;p<E;p++){let S=l[p];if(S.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(S.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(S.isRectAreaLight){let v=n.rectArea[_];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function ed(i){let e=new L1(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function U1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ed(i),e.set(s,[o])):r>=a.length?(o=new ed(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function O1(i,e,t){let n=new Ss,s=new _e,r=new _e,a=new rt,o=new Ha({depthPacking:fu}),c=new Wa,l={},h=t.maxTextureSize,u={[Zn]:Wt,[Wt]:Zn,[xn]:xn},d=new qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:N1,fragmentShader:F1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new Dt;_.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ht(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kr;let p=this.type;this.render=function(A,L,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let w=i.getRenderTarget(),M=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),P=i.state;P.setBlending(ti),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let F=p!==Fn&&this.type===Fn,O=p===Fn&&this.type!==Fn;for(let Z=0,J=A.length;Z<J;Z++){let se=A[Z],Y=se.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let oe=Y.getFrameExtents();if(s.multiply(oe),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/oe.x),s.x=r.x*oe.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/oe.y),s.y=r.y*oe.y,Y.mapSize.y=r.y)),Y.map===null||F===!0||O===!0){let ce=this.type!==Fn?{minFilter:mn,magFilter:mn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Ln(s.x,s.y,ce),Y.map.texture.name=se.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let ue=Y.getViewportCount();for(let ce=0;ce<ue;ce++){let Ce=Y.getViewport(ce);a.set(r.x*Ce.x,r.y*Ce.y,r.x*Ce.z,r.y*Ce.w),P.viewport(a),Y.updateMatrices(se,ce),n=Y.getFrustum(),v(L,U,Y.camera,se,this.type)}Y.isPointLightShadow!==!0&&this.type===Fn&&E(Y,U),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,M,D)};function E(A,L){let U=e.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ln(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(L,null,U,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(L,null,U,f,x,null)}function S(A,L,U,w){let M=null,D=U.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)M=D;else if(M=U.isPointLight===!0?c:o,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let P=M.uuid,F=L.uuid,O=l[P];O===void 0&&(O={},l[P]=O);let Z=O[F];Z===void 0&&(Z=M.clone(),O[F]=Z,L.addEventListener("dispose",R)),M=Z}if(M.visible=L.visible,M.wireframe=L.wireframe,w===Fn?M.side=L.shadowSide!==null?L.shadowSide:L.side:M.side=L.shadowSide!==null?L.shadowSide:u[L.side],M.alphaMap=L.alphaMap,M.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,M.map=L.map,M.clipShadows=L.clipShadows,M.clippingPlanes=L.clippingPlanes,M.clipIntersection=L.clipIntersection,M.displacementMap=L.displacementMap,M.displacementScale=L.displacementScale,M.displacementBias=L.displacementBias,M.wireframeLinewidth=L.wireframeLinewidth,M.linewidth=L.linewidth,U.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let P=i.properties.get(M);P.light=U}return M}function v(A,L,U,w,M){if(A.visible===!1)return;if(A.layers.test(L.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Fn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,A.matrixWorld);let F=e.update(A),O=A.material;if(Array.isArray(O)){let Z=F.groups;for(let J=0,se=Z.length;J<se;J++){let Y=Z[J],oe=O[Y.materialIndex];if(oe&&oe.visible){let ue=S(A,oe,w,M);A.onBeforeShadow(i,A,L,U,F,ue,Y),i.renderBufferDirect(U,null,F,ue,A,Y),A.onAfterShadow(i,A,L,U,F,ue,Y)}}}else if(O.visible){let Z=S(A,O,w,M);A.onBeforeShadow(i,A,L,U,F,Z,null),i.renderBufferDirect(U,null,F,Z,A,null),A.onAfterShadow(i,A,L,U,F,Z,null)}}let P=A.children;for(let F=0,O=P.length;F<O;F++)v(P[F],L,U,w,M)}function R(A){A.target.removeEventListener("dispose",R);for(let U in l){let w=l[U],M=A.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}function k1(i,e){function t(){let k=!1,me=new rt,ge=null,Ie=new rt(0,0,0,0);return{setMask:function(de){ge!==de&&!k&&(i.colorMask(de,de,de,de),ge=de)},setLocked:function(de){k=de},setClear:function(de,ie,Ne,We,ht){ht===!0&&(de*=We,ie*=We,Ne*=We),me.set(de,ie,Ne,We),Ie.equals(me)===!1&&(i.clearColor(de,ie,Ne,We),Ie.copy(me))},reset:function(){k=!1,ge=null,Ie.set(-1,0,0,0)}}}function n(){let k=!1,me=!1,ge=null,Ie=null,de=null;return{setReversed:function(ie){if(me!==ie){let Ne=e.get("EXT_clip_control");ie?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),me=ie;let We=de;de=null,this.setClear(We)}},getReversed:function(){return me},setTest:function(ie){ie?re(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(ie){ge!==ie&&!k&&(i.depthMask(ie),ge=ie)},setFunc:function(ie){if(me&&(ie=B1[ie]),Ie!==ie){switch(ie){case no:i.depthFunc(i.NEVER);break;case io:i.depthFunc(i.ALWAYS);break;case so:i.depthFunc(i.LESS);break;case Ni:i.depthFunc(i.LEQUAL);break;case ro:i.depthFunc(i.EQUAL);break;case ao:i.depthFunc(i.GEQUAL);break;case oo:i.depthFunc(i.GREATER);break;case co:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=ie}},setLocked:function(ie){k=ie},setClear:function(ie){de!==ie&&(me&&(ie=1-ie),i.clearDepth(ie),de=ie)},reset:function(){k=!1,ge=null,Ie=null,de=null,me=!1}}}function s(){let k=!1,me=null,ge=null,Ie=null,de=null,ie=null,Ne=null,We=null,ht=null;return{setTest:function(st){k||(st?re(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function(st){me!==st&&!k&&(i.stencilMask(st),me=st)},setFunc:function(st,Gn,In){(ge!==st||Ie!==Gn||de!==In)&&(i.stencilFunc(st,Gn,In),ge=st,Ie=Gn,de=In)},setOp:function(st,Gn,In){(ie!==st||Ne!==Gn||We!==In)&&(i.stencilOp(st,Gn,In),ie=st,Ne=Gn,We=In)},setLocked:function(st){k=st},setClear:function(st){ht!==st&&(i.clearStencil(st),ht=st)},reset:function(){k=!1,me=null,ge=null,Ie=null,de=null,ie=null,Ne=null,We=null,ht=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],_=null,x=!1,m=null,p=null,E=null,S=null,v=null,R=null,A=null,L=new je(0,0,0),U=0,w=!1,M=null,D=null,P=null,F=null,O=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,se=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(Y)[1]),J=se>=1):Y.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),J=se>=2);let oe=null,ue={},ce=i.getParameter(i.SCISSOR_BOX),Ce=i.getParameter(i.VIEWPORT),Ve=new rt().fromArray(ce),we=new rt().fromArray(Ce);function Je(k,me,ge,Ie){let de=new Uint8Array(4),ie=i.createTexture();i.bindTexture(k,ie),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ne=0;Ne<ge;Ne++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(me+Ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return ie}let te={};te[i.TEXTURE_2D]=Je(i.TEXTURE_2D,i.TEXTURE_2D,1),te[i.TEXTURE_CUBE_MAP]=Je(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[i.TEXTURE_2D_ARRAY]=Je(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),te[i.TEXTURE_3D]=Je(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(i.DEPTH_TEST),a.setFunc(Ni),B(!1),q(tl),re(i.CULL_FACE),Ae(ti);function re(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Te(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Be(k,me){return u[k]!==me?(i.bindFramebuffer(k,me),u[k]=me,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=me),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=me),!0):!1}function Pe(k,me){let ge=f,Ie=!1;if(k){ge=d.get(me),ge===void 0&&(ge=[],d.set(me,ge));let de=k.textures;if(ge.length!==de.length||ge[0]!==i.COLOR_ATTACHMENT0){for(let ie=0,Ne=de.length;ie<Ne;ie++)ge[ie]=i.COLOR_ATTACHMENT0+ie;ge.length=de.length,Ie=!0}}else ge[0]!==i.BACK&&(ge[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(ge)}function Ke(k){return _!==k?(i.useProgram(k),_=k,!0):!1}let bt={[mi]:i.FUNC_ADD,[zh]:i.FUNC_SUBTRACT,[Gh]:i.FUNC_REVERSE_SUBTRACT};bt[Vh]=i.MIN,bt[Hh]=i.MAX;let T={[Wh]:i.ZERO,[Xh]:i.ONE,[$h]:i.SRC_COLOR,[Ta]:i.SRC_ALPHA,[Kh]:i.SRC_ALPHA_SATURATE,[Zh]:i.DST_COLOR,[qh]:i.DST_ALPHA,[jh]:i.ONE_MINUS_SRC_COLOR,[Ea]:i.ONE_MINUS_SRC_ALPHA,[Jh]:i.ONE_MINUS_DST_COLOR,[Yh]:i.ONE_MINUS_DST_ALPHA,[Qh]:i.CONSTANT_COLOR,[eu]:i.ONE_MINUS_CONSTANT_COLOR,[tu]:i.CONSTANT_ALPHA,[nu]:i.ONE_MINUS_CONSTANT_ALPHA};function Ae(k,me,ge,Ie,de,ie,Ne,We,ht,st){if(k===ti){x===!0&&(Te(i.BLEND),x=!1);return}if(x===!1&&(re(i.BLEND),x=!0),k!==kh){if(k!==m||st!==w){if((p!==mi||v!==mi)&&(i.blendEquation(i.FUNC_ADD),p=mi,v=mi),st)switch(k){case Jn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zr:i.blendFunc(i.ONE,i.ONE);break;case nl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case il:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Jn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case il:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}E=null,S=null,R=null,A=null,L.set(0,0,0),U=0,m=k,w=st}return}de=de||me,ie=ie||ge,Ne=Ne||Ie,(me!==p||de!==v)&&(i.blendEquationSeparate(bt[me],bt[de]),p=me,v=de),(ge!==E||Ie!==S||ie!==R||Ne!==A)&&(i.blendFuncSeparate(T[ge],T[Ie],T[ie],T[Ne]),E=ge,S=Ie,R=ie,A=Ne),(We.equals(L)===!1||ht!==U)&&(i.blendColor(We.r,We.g,We.b,ht),L.copy(We),U=ht),m=k,w=!1}function I(k,me){k.side===xn?Te(i.CULL_FACE):re(i.CULL_FACE);let ge=k.side===Wt;me&&(ge=!ge),B(ge),k.blending===Jn&&k.transparent===!1?Ae(ti):Ae(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let Ie=k.stencilWrite;o.setTest(Ie),Ie&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),W(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function B(k){M!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),M=k)}function q(k){k!==Fh?(re(i.CULL_FACE),k!==D&&(k===tl?i.cullFace(i.BACK):k===Oh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),D=k}function H(k){k!==P&&(J&&i.lineWidth(k),P=k)}function W(k,me,ge){k?(re(i.POLYGON_OFFSET_FILL),(F!==me||O!==ge)&&(i.polygonOffset(me,ge),F=me,O=ge)):Te(i.POLYGON_OFFSET_FILL)}function fe(k){k?re(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function Ee(k){k===void 0&&(k=i.TEXTURE0+Z-1),oe!==k&&(i.activeTexture(k),oe=k)}function Me(k,me,ge){ge===void 0&&(oe===null?ge=i.TEXTURE0+Z-1:ge=oe);let Ie=ue[ge];Ie===void 0&&(Ie={type:void 0,texture:void 0},ue[ge]=Ie),(Ie.type!==k||Ie.texture!==me)&&(oe!==ge&&(i.activeTexture(ge),oe=ge),i.bindTexture(k,me||te[k]),Ie.type=k,Ie.texture=me)}function y(){let k=ue[oe];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function g(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function C(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function V(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function G(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function z(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function le(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ve(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function he(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ye(k){Ve.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Ve.copy(k))}function Oe(k){we.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),we.copy(k))}function De(k,me){let ge=l.get(me);ge===void 0&&(ge=new WeakMap,l.set(me,ge));let Ie=ge.get(k);Ie===void 0&&(Ie=i.getUniformBlockIndex(me,k.name),ge.set(k,Ie))}function xe(k,me){let Ie=l.get(me).get(k);c.get(me)!==Ie&&(i.uniformBlockBinding(me,Ie,k.__bindingPointIndex),c.set(me,Ie))}function $e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},oe=null,ue={},u={},d=new WeakMap,f=[],_=null,x=!1,m=null,p=null,E=null,S=null,v=null,R=null,A=null,L=new je(0,0,0),U=0,w=!1,M=null,D=null,P=null,F=null,O=null,Ve.set(0,0,i.canvas.width,i.canvas.height),we.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:Te,bindFramebuffer:Be,drawBuffers:Pe,useProgram:Ke,setBlending:Ae,setMaterial:I,setFlipSided:B,setCullFace:q,setLineWidth:H,setPolygonOffset:W,setScissorTest:fe,activeTexture:Ee,bindTexture:Me,unbindTexture:y,compressedTexImage2D:g,compressedTexImage3D:C,texImage2D:ve,texImage3D:he,updateUBOMapping:De,uniformBlockBinding:xe,texStorage2D:$,texStorage3D:ne,texSubImage2D:V,texSubImage3D:G,compressedTexSubImage2D:z,compressedTexSubImage3D:le,scissor:ye,viewport:Oe,reset:$e}}function z1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new _e,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(y,g){return f?new OffscreenCanvas(y,g):cr("canvas")}function x(y,g,C){let V=1,G=Me(y);if((G.width>C||G.height>C)&&(V=C/Math.max(G.width,G.height)),V<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let z=Math.floor(V*G.width),le=Math.floor(V*G.height);u===void 0&&(u=_(z,le));let $=g?_(z,le):u;return $.width=z,$.height=le,$.getContext("2d").drawImage(y,0,0,z,le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+G.width+"x"+G.height+") to ("+z+"x"+le+")."),$}else return"data"in y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+G.width+"x"+G.height+")."),y;return y}function m(y){return y.generateMipmaps}function p(y){i.generateMipmap(y)}function E(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(y,g,C,V,G=!1){if(y!==null){if(i[y]!==void 0)return i[y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let z=g;if(g===i.RED&&(C===i.FLOAT&&(z=i.R32F),C===i.HALF_FLOAT&&(z=i.R16F),C===i.UNSIGNED_BYTE&&(z=i.R8)),g===i.RED_INTEGER&&(C===i.UNSIGNED_BYTE&&(z=i.R8UI),C===i.UNSIGNED_SHORT&&(z=i.R16UI),C===i.UNSIGNED_INT&&(z=i.R32UI),C===i.BYTE&&(z=i.R8I),C===i.SHORT&&(z=i.R16I),C===i.INT&&(z=i.R32I)),g===i.RG&&(C===i.FLOAT&&(z=i.RG32F),C===i.HALF_FLOAT&&(z=i.RG16F),C===i.UNSIGNED_BYTE&&(z=i.RG8)),g===i.RG_INTEGER&&(C===i.UNSIGNED_BYTE&&(z=i.RG8UI),C===i.UNSIGNED_SHORT&&(z=i.RG16UI),C===i.UNSIGNED_INT&&(z=i.RG32UI),C===i.BYTE&&(z=i.RG8I),C===i.SHORT&&(z=i.RG16I),C===i.INT&&(z=i.RG32I)),g===i.RGB_INTEGER&&(C===i.UNSIGNED_BYTE&&(z=i.RGB8UI),C===i.UNSIGNED_SHORT&&(z=i.RGB16UI),C===i.UNSIGNED_INT&&(z=i.RGB32UI),C===i.BYTE&&(z=i.RGB8I),C===i.SHORT&&(z=i.RGB16I),C===i.INT&&(z=i.RGB32I)),g===i.RGBA_INTEGER&&(C===i.UNSIGNED_BYTE&&(z=i.RGBA8UI),C===i.UNSIGNED_SHORT&&(z=i.RGBA16UI),C===i.UNSIGNED_INT&&(z=i.RGBA32UI),C===i.BYTE&&(z=i.RGBA8I),C===i.SHORT&&(z=i.RGBA16I),C===i.INT&&(z=i.RGBA32I)),g===i.RGB&&(C===i.UNSIGNED_INT_5_9_9_9_REV&&(z=i.RGB9_E5),C===i.UNSIGNED_INT_10F_11F_11F_REV&&(z=i.R11F_G11F_B10F)),g===i.RGBA){let le=G?ar:et.getTransfer(V);C===i.FLOAT&&(z=i.RGBA32F),C===i.HALF_FLOAT&&(z=i.RGBA16F),C===i.UNSIGNED_BYTE&&(z=le===at?i.SRGB8_ALPHA8:i.RGBA8),C===i.UNSIGNED_SHORT_4_4_4_4&&(z=i.RGBA4),C===i.UNSIGNED_SHORT_5_5_5_1&&(z=i.RGB5_A1)}return(z===i.R16F||z===i.R32F||z===i.RG16F||z===i.RG32F||z===i.RGBA16F||z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),z}function v(y,g){let C;return y?g===null||g===bi||g===Us?C=i.DEPTH24_STENCIL8:g===On?C=i.DEPTH32F_STENCIL8:g===Ds&&(C=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===bi||g===Us?C=i.DEPTH_COMPONENT24:g===On?C=i.DEPTH_COMPONENT32F:g===Ds&&(C=i.DEPTH_COMPONENT16),C}function R(y,g){return m(y)===!0||y.isFramebufferTexture&&y.minFilter!==mn&&y.minFilter!==Tn?Math.log2(Math.max(g.width,g.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?g.mipmaps.length:1}function A(y){let g=y.target;g.removeEventListener("dispose",A),U(g),g.isVideoTexture&&h.delete(g)}function L(y){let g=y.target;g.removeEventListener("dispose",L),M(g)}function U(y){let g=n.get(y);if(g.__webglInit===void 0)return;let C=y.source,V=d.get(C);if(V){let G=V[g.__cacheKey];G.usedTimes--,G.usedTimes===0&&w(y),Object.keys(V).length===0&&d.delete(C)}n.remove(y)}function w(y){let g=n.get(y);i.deleteTexture(g.__webglTexture);let C=y.source,V=d.get(C);delete V[g.__cacheKey],a.memory.textures--}function M(y){let g=n.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),n.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(g.__webglFramebuffer[V]))for(let G=0;G<g.__webglFramebuffer[V].length;G++)i.deleteFramebuffer(g.__webglFramebuffer[V][G]);else i.deleteFramebuffer(g.__webglFramebuffer[V]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[V])}else{if(Array.isArray(g.__webglFramebuffer))for(let V=0;V<g.__webglFramebuffer.length;V++)i.deleteFramebuffer(g.__webglFramebuffer[V]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let V=0;V<g.__webglColorRenderbuffer.length;V++)g.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[V]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let C=y.textures;for(let V=0,G=C.length;V<G;V++){let z=n.get(C[V]);z.__webglTexture&&(i.deleteTexture(z.__webglTexture),a.memory.textures--),n.remove(C[V])}n.remove(y)}let D=0;function P(){D=0}function F(){let y=D;return y>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+s.maxTextures),D+=1,y}function O(y){let g=[];return g.push(y.wrapS),g.push(y.wrapT),g.push(y.wrapR||0),g.push(y.magFilter),g.push(y.minFilter),g.push(y.anisotropy),g.push(y.internalFormat),g.push(y.format),g.push(y.type),g.push(y.generateMipmaps),g.push(y.premultiplyAlpha),g.push(y.flipY),g.push(y.unpackAlignment),g.push(y.colorSpace),g.join()}function Z(y,g){let C=n.get(y);if(y.isVideoTexture&&fe(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&C.__version!==y.version){let V=y.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(C,y,g);return}}else y.isExternalTexture&&(C.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,C.__webglTexture,i.TEXTURE0+g)}function J(y,g){let C=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&C.__version!==y.version){te(C,y,g);return}t.bindTexture(i.TEXTURE_2D_ARRAY,C.__webglTexture,i.TEXTURE0+g)}function se(y,g){let C=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&C.__version!==y.version){te(C,y,g);return}t.bindTexture(i.TEXTURE_3D,C.__webglTexture,i.TEXTURE0+g)}function Y(y,g){let C=n.get(y);if(y.version>0&&C.__version!==y.version){re(C,y,g);return}t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+g)}let oe={[Fi]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[Ra]:i.MIRRORED_REPEAT},ue={[mn]:i.NEAREST,[du]:i.NEAREST_MIPMAP_NEAREST,[Vr]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[uo]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},ce={[gu]:i.NEVER,[bu]:i.ALWAYS,[_u]:i.LESS,[pl]:i.LEQUAL,[vu]:i.EQUAL,[yu]:i.GEQUAL,[xu]:i.GREATER,[wu]:i.NOTEQUAL};function Ce(y,g){if(g.type===On&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===Tn||g.magFilter===uo||g.magFilter===Vr||g.magFilter===yi||g.minFilter===Tn||g.minFilter===uo||g.minFilter===Vr||g.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(y,i.TEXTURE_WRAP_S,oe[g.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,oe[g.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,oe[g.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,ue[g.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,ue[g.minFilter]),g.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,ce[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===mn||g.minFilter!==Vr&&g.minFilter!==yi||g.type===On&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let C=e.get("EXT_texture_filter_anisotropic");i.texParameterf(y,C.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function Ve(y,g){let C=!1;y.__webglInit===void 0&&(y.__webglInit=!0,g.addEventListener("dispose",A));let V=g.source,G=d.get(V);G===void 0&&(G={},d.set(V,G));let z=O(g);if(z!==y.__cacheKey){G[z]===void 0&&(G[z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,C=!0),G[z].usedTimes++;let le=G[y.__cacheKey];le!==void 0&&(G[y.__cacheKey].usedTimes--,le.usedTimes===0&&w(g)),y.__cacheKey=z,y.__webglTexture=G[z].texture}return C}function we(y,g,C){return Math.floor(Math.floor(y/C)/g)}function Je(y,g,C,V){let z=y.updateRanges;if(z.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,C,V,g.data);else{z.sort((he,ye)=>he.start-ye.start);let le=0;for(let he=1;he<z.length;he++){let ye=z[le],Oe=z[he],De=ye.start+ye.count,xe=we(Oe.start,g.width,4),$e=we(ye.start,g.width,4);Oe.start<=De+1&&xe===$e&&we(Oe.start+Oe.count-1,g.width,4)===xe?ye.count=Math.max(ye.count,Oe.start+Oe.count-ye.start):(++le,z[le]=Oe)}z.length=le+1;let $=i.getParameter(i.UNPACK_ROW_LENGTH),ne=i.getParameter(i.UNPACK_SKIP_PIXELS),ve=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let he=0,ye=z.length;he<ye;he++){let Oe=z[he],De=Math.floor(Oe.start/4),xe=Math.ceil(Oe.count/4),$e=De%g.width,k=Math.floor(De/g.width),me=xe,ge=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,$e),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,$e,k,me,ge,C,V,g.data)}y.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,$),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),i.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function te(y,g,C){let V=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(V=i.TEXTURE_3D);let G=Ve(y,g),z=g.source;t.bindTexture(V,y.__webglTexture,i.TEXTURE0+C);let le=n.get(z);if(z.version!==le.__version||G===!0){t.activeTexture(i.TEXTURE0+C);let $=et.getPrimaries(et.workingColorSpace),ne=g.colorSpace===ii?null:et.getPrimaries(g.colorSpace),ve=g.colorSpace===ii||$===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let he=x(g.image,!1,s.maxTextureSize);he=Ee(g,he);let ye=r.convert(g.format,g.colorSpace),Oe=r.convert(g.type),De=S(g.internalFormat,ye,Oe,g.colorSpace,g.isVideoTexture);Ce(V,g);let xe,$e=g.mipmaps,k=g.isVideoTexture!==!0,me=le.__version===void 0||G===!0,ge=z.dataReady,Ie=R(g,he);if(g.isDepthTexture)De=v(g.format===Ns,g.type),me&&(k?t.texStorage2D(i.TEXTURE_2D,1,De,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,De,he.width,he.height,0,ye,Oe,null));else if(g.isDataTexture)if($e.length>0){k&&me&&t.texStorage2D(i.TEXTURE_2D,Ie,De,$e[0].width,$e[0].height);for(let de=0,ie=$e.length;de<ie;de++)xe=$e[de],k?ge&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,xe.width,xe.height,ye,Oe,xe.data):t.texImage2D(i.TEXTURE_2D,de,De,xe.width,xe.height,0,ye,Oe,xe.data);g.generateMipmaps=!1}else k?(me&&t.texStorage2D(i.TEXTURE_2D,Ie,De,he.width,he.height),ge&&Je(g,he,ye,Oe)):t.texImage2D(i.TEXTURE_2D,0,De,he.width,he.height,0,ye,Oe,he.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){k&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,De,$e[0].width,$e[0].height,he.depth);for(let de=0,ie=$e.length;de<ie;de++)if(xe=$e[de],g.format!==wn)if(ye!==null)if(k){if(ge)if(g.layerUpdates.size>0){let Ne=yl(xe.width,xe.height,g.format,g.type);for(let We of g.layerUpdates){let ht=xe.data.subarray(We*Ne/xe.data.BYTES_PER_ELEMENT,(We+1)*Ne/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,We,xe.width,xe.height,1,ye,ht)}g.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,xe.width,xe.height,he.depth,ye,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,De,xe.width,xe.height,he.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,xe.width,xe.height,he.depth,ye,Oe,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,De,xe.width,xe.height,he.depth,0,ye,Oe,xe.data)}else{k&&me&&t.texStorage2D(i.TEXTURE_2D,Ie,De,$e[0].width,$e[0].height);for(let de=0,ie=$e.length;de<ie;de++)xe=$e[de],g.format!==wn?ye!==null?k?ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,xe.width,xe.height,ye,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,de,De,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?ge&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,xe.width,xe.height,ye,Oe,xe.data):t.texImage2D(i.TEXTURE_2D,de,De,xe.width,xe.height,0,ye,Oe,xe.data)}else if(g.isDataArrayTexture)if(k){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,De,he.width,he.height,he.depth),ge)if(g.layerUpdates.size>0){let de=yl(he.width,he.height,g.format,g.type);for(let ie of g.layerUpdates){let Ne=he.data.subarray(ie*de/he.data.BYTES_PER_ELEMENT,(ie+1)*de/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,he.width,he.height,1,ye,Oe,Ne)}g.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,ye,Oe,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,De,he.width,he.height,he.depth,0,ye,Oe,he.data);else if(g.isData3DTexture)k?(me&&t.texStorage3D(i.TEXTURE_3D,Ie,De,he.width,he.height,he.depth),ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,ye,Oe,he.data)):t.texImage3D(i.TEXTURE_3D,0,De,he.width,he.height,he.depth,0,ye,Oe,he.data);else if(g.isFramebufferTexture){if(me)if(k)t.texStorage2D(i.TEXTURE_2D,Ie,De,he.width,he.height);else{let de=he.width,ie=he.height;for(let Ne=0;Ne<Ie;Ne++)t.texImage2D(i.TEXTURE_2D,Ne,De,de,ie,0,ye,Oe,null),de>>=1,ie>>=1}}else if($e.length>0){if(k&&me){let de=Me($e[0]);t.texStorage2D(i.TEXTURE_2D,Ie,De,de.width,de.height)}for(let de=0,ie=$e.length;de<ie;de++)xe=$e[de],k?ge&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ye,Oe,xe):t.texImage2D(i.TEXTURE_2D,de,De,ye,Oe,xe);g.generateMipmaps=!1}else if(k){if(me){let de=Me(he);t.texStorage2D(i.TEXTURE_2D,Ie,De,de.width,de.height)}ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Oe,he)}else t.texImage2D(i.TEXTURE_2D,0,De,ye,Oe,he);m(g)&&p(V),le.__version=z.version,g.onUpdate&&g.onUpdate(g)}y.__version=g.version}function re(y,g,C){if(g.image.length!==6)return;let V=Ve(y,g),G=g.source;t.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+C);let z=n.get(G);if(G.version!==z.__version||V===!0){t.activeTexture(i.TEXTURE0+C);let le=et.getPrimaries(et.workingColorSpace),$=g.colorSpace===ii?null:et.getPrimaries(g.colorSpace),ne=g.colorSpace===ii||le===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let ve=g.isCompressedTexture||g.image[0].isCompressedTexture,he=g.image[0]&&g.image[0].isDataTexture,ye=[];for(let ie=0;ie<6;ie++)!ve&&!he?ye[ie]=x(g.image[ie],!0,s.maxCubemapSize):ye[ie]=he?g.image[ie].image:g.image[ie],ye[ie]=Ee(g,ye[ie]);let Oe=ye[0],De=r.convert(g.format,g.colorSpace),xe=r.convert(g.type),$e=S(g.internalFormat,De,xe,g.colorSpace),k=g.isVideoTexture!==!0,me=z.__version===void 0||V===!0,ge=G.dataReady,Ie=R(g,Oe);Ce(i.TEXTURE_CUBE_MAP,g);let de;if(ve){k&&me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,$e,Oe.width,Oe.height);for(let ie=0;ie<6;ie++){de=ye[ie].mipmaps;for(let Ne=0;Ne<de.length;Ne++){let We=de[Ne];g.format!==wn?De!==null?k?ge&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ne,0,0,We.width,We.height,De,We.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ne,$e,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ne,0,0,We.width,We.height,De,xe,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ne,$e,We.width,We.height,0,De,xe,We.data)}}}else{if(de=g.mipmaps,k&&me){de.length>0&&Ie++;let ie=Me(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,$e,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(he){k?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ye[ie].width,ye[ie].height,De,xe,ye[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,$e,ye[ie].width,ye[ie].height,0,De,xe,ye[ie].data);for(let Ne=0;Ne<de.length;Ne++){let ht=de[Ne].image[ie].image;k?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ne+1,0,0,ht.width,ht.height,De,xe,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ne+1,$e,ht.width,ht.height,0,De,xe,ht.data)}}else{k?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,De,xe,ye[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,$e,De,xe,ye[ie]);for(let Ne=0;Ne<de.length;Ne++){let We=de[Ne];k?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ne+1,0,0,De,xe,We.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ne+1,$e,De,xe,We.image[ie])}}}m(g)&&p(i.TEXTURE_CUBE_MAP),z.__version=G.version,g.onUpdate&&g.onUpdate(g)}y.__version=g.version}function Te(y,g,C,V,G,z){let le=r.convert(C.format,C.colorSpace),$=r.convert(C.type),ne=S(C.internalFormat,le,$,C.colorSpace),ve=n.get(g),he=n.get(C);if(he.__renderTarget=g,!ve.__hasExternalTextures){let ye=Math.max(1,g.width>>z),Oe=Math.max(1,g.height>>z);G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?t.texImage3D(G,z,ne,ye,Oe,g.depth,0,le,$,null):t.texImage2D(G,z,ne,ye,Oe,0,le,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,y),W(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,G,he.__webglTexture,0,H(g)):(G===i.TEXTURE_2D||G>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,G,he.__webglTexture,z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(y,g,C){if(i.bindRenderbuffer(i.RENDERBUFFER,y),g.depthBuffer){let V=g.depthTexture,G=V&&V.isDepthTexture?V.type:null,z=v(g.stencilBuffer,G),le=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=H(g);W(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$,z,g.width,g.height):C?i.renderbufferStorageMultisample(i.RENDERBUFFER,$,z,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,z,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,y)}else{let V=g.textures;for(let G=0;G<V.length;G++){let z=V[G],le=r.convert(z.format,z.colorSpace),$=r.convert(z.type),ne=S(z.internalFormat,le,$,z.colorSpace),ve=H(g);C&&W(g)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,ne,g.width,g.height):W(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,ne,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,ne,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(y,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,y),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let V=n.get(g.depthTexture);V.__renderTarget=g,(!V.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),Z(g.depthTexture,0);let G=V.__webglTexture,z=H(g);if(g.depthTexture.format===vs)W(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,G,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,G,0);else if(g.depthTexture.format===Ns)W(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,G,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,G,0);else throw new Error("Unknown depthTexture format")}function Ke(y){let g=n.get(y),C=y.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==y.depthTexture){let V=y.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),V){let G=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,V.removeEventListener("dispose",G)};V.addEventListener("dispose",G),g.__depthDisposeCallback=G}g.__boundDepthTexture=V}if(y.depthTexture&&!g.__autoAllocateDepthBuffer){if(C)throw new Error("target.depthTexture not supported in Cube render targets");let V=y.texture.mipmaps;V&&V.length>0?Pe(g.__webglFramebuffer[0],y):Pe(g.__webglFramebuffer,y)}else if(C){g.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[V]),g.__webglDepthbuffer[V]===void 0)g.__webglDepthbuffer[V]=i.createRenderbuffer(),Be(g.__webglDepthbuffer[V],y,!1);else{let G=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=g.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,z)}}else{let V=y.texture.mipmaps;if(V&&V.length>0?t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),Be(g.__webglDepthbuffer,y,!1);else{let G=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,z)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(y,g,C){let V=n.get(y);g!==void 0&&Te(V.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),C!==void 0&&Ke(y)}function T(y){let g=y.texture,C=n.get(y),V=n.get(g);y.addEventListener("dispose",L);let G=y.textures,z=y.isWebGLCubeRenderTarget===!0,le=G.length>1;if(le||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=g.version,a.memory.textures++),z){C.__webglFramebuffer=[];for(let $=0;$<6;$++)if(g.mipmaps&&g.mipmaps.length>0){C.__webglFramebuffer[$]=[];for(let ne=0;ne<g.mipmaps.length;ne++)C.__webglFramebuffer[$][ne]=i.createFramebuffer()}else C.__webglFramebuffer[$]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){C.__webglFramebuffer=[];for(let $=0;$<g.mipmaps.length;$++)C.__webglFramebuffer[$]=i.createFramebuffer()}else C.__webglFramebuffer=i.createFramebuffer();if(le)for(let $=0,ne=G.length;$<ne;$++){let ve=n.get(G[$]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&W(y)===!1){C.__webglMultisampledFramebuffer=i.createFramebuffer(),C.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let $=0;$<G.length;$++){let ne=G[$];C.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,C.__webglColorRenderbuffer[$]);let ve=r.convert(ne.format,ne.colorSpace),he=r.convert(ne.type),ye=S(ne.internalFormat,ve,he,ne.colorSpace,y.isXRRenderTarget===!0),Oe=H(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,ye,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,C.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(C.__webglDepthRenderbuffer=i.createRenderbuffer(),Be(C.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(z){t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),Ce(i.TEXTURE_CUBE_MAP,g);for(let $=0;$<6;$++)if(g.mipmaps&&g.mipmaps.length>0)for(let ne=0;ne<g.mipmaps.length;ne++)Te(C.__webglFramebuffer[$][ne],y,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ne);else Te(C.__webglFramebuffer[$],y,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);m(g)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(le){for(let $=0,ne=G.length;$<ne;$++){let ve=G[$],he=n.get(ve),ye=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(ye=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,he.__webglTexture),Ce(ye,ve),Te(C.__webglFramebuffer,y,ve,i.COLOR_ATTACHMENT0+$,ye,0),m(ve)&&p(ye)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&($=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,V.__webglTexture),Ce($,g),g.mipmaps&&g.mipmaps.length>0)for(let ne=0;ne<g.mipmaps.length;ne++)Te(C.__webglFramebuffer[ne],y,g,i.COLOR_ATTACHMENT0,$,ne);else Te(C.__webglFramebuffer,y,g,i.COLOR_ATTACHMENT0,$,0);m(g)&&p($),t.unbindTexture()}y.depthBuffer&&Ke(y)}function Ae(y){let g=y.textures;for(let C=0,V=g.length;C<V;C++){let G=g[C];if(m(G)){let z=E(y),le=n.get(G).__webglTexture;t.bindTexture(z,le),p(z),t.unbindTexture()}}}let I=[],B=[];function q(y){if(y.samples>0){if(W(y)===!1){let g=y.textures,C=y.width,V=y.height,G=i.COLOR_BUFFER_BIT,z=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(y),$=g.length>1;if($)for(let ve=0;ve<g.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer);let ne=y.texture.mipmaps;ne&&ne.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let ve=0;ve<g.length;ve++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(G|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(G|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[ve]);let he=n.get(g[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,C,V,0,0,C,V,G,i.NEAREST),c===!0&&(I.length=0,B.length=0,I.push(i.COLOR_ATTACHMENT0+ve),y.depthBuffer&&y.resolveDepthBuffer===!1&&(I.push(z),B.push(z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,I))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let ve=0;ve<g.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,le.__webglColorRenderbuffer[ve]);let he=n.get(g[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,he,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&c){let g=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function H(y){return Math.min(s.maxSamples,y.samples)}function W(y){let g=n.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function fe(y){let g=a.render.frame;h.get(y)!==g&&(h.set(y,g),y.update())}function Ee(y,g){let C=y.colorSpace,V=y.format,G=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||C!==Oi&&C!==ii&&(et.getTransfer(C)===at?(V!==wn||G!==Rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",C)),g}function Me(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(l.width=y.naturalWidth||y.width,l.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(l.width=y.displayWidth,l.height=y.displayHeight):(l.width=y.width,l.height=y.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=P,this.setTexture2D=Z,this.setTexture2DArray=J,this.setTexture3D=se,this.setTextureCube=Y,this.rebindTextures=bt,this.setupRenderTarget=T,this.updateRenderTargetMipmap=Ae,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=W}function G1(i,e){function t(n,s=ii){let r,a=et.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===fo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ol)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rl)return i.BYTE;if(n===al)return i.SHORT;if(n===Ds)return i.UNSIGNED_SHORT;if(n===po)return i.INT;if(n===bi)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===Ls)return i.HALF_FLOAT;if(n===ll)return i.ALPHA;if(n===hl)return i.RGB;if(n===wn)return i.RGBA;if(n===vs)return i.DEPTH_COMPONENT;if(n===Ns)return i.DEPTH_STENCIL;if(n===ul)return i.RED;if(n===go)return i.RED_INTEGER;if(n===dl)return i.RG;if(n===_o)return i.RG_INTEGER;if(n===vo)return i.RGBA_INTEGER;if(n===Hr||n===Wr||n===Xr||n===$r)if(a===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xo||n===wo||n===yo||n===bo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mo||n===So||n===Ao)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mo||n===So)return a===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ao)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===To||n===Eo||n===Ro||n===Co||n===Io||n===Po||n===Do||n===Lo||n===Uo||n===No||n===Fo||n===Oo||n===Bo||n===ko)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===To)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Eo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ro)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Co)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Io)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Po)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Do)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===No)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ko)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zo||n===Go||n===Vo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===zo)return a===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Go)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ho||n===Wo||n===Xo||n===$o)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ho)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$o)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function X1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,_l(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,E,S,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,E,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Wt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Wt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let E=e.get(p),S=E.envMap,v=E.envMapRotation;S&&(m.envMap.value=S,qi.copy(v),qi.x*=-1,qi.y*=-1,qi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),m.envMapRotation.value.setFromMatrix4(W1.makeRotationFromEuler(qi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,E,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Wt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let E=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $1(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,S){let v=S.program;n.uniformBlockBinding(E,v)}function l(E,S){let v=s[E.id];v===void 0&&(_(E),v=h(E),s[E.id]=v,E.addEventListener("dispose",m));let R=S.program;n.updateUBOMapping(E,R);let A=e.render.frame;r[E.id]!==A&&(d(E),r[E.id]=A)}function h(E){let S=u();E.__bindingPointIndex=S;let v=i.createBuffer(),R=E.__size,A=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,R,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,v),v}function u(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let S=s[E.id],v=E.uniforms,R=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let A=0,L=v.length;A<L;A++){let U=Array.isArray(v[A])?v[A]:[v[A]];for(let w=0,M=U.length;w<M;w++){let D=U[w];if(f(D,A,w,R)===!0){let P=D.__offset,F=Array.isArray(D.value)?D.value:[D.value],O=0;for(let Z=0;Z<F.length;Z++){let J=F[Z],se=x(J);typeof J=="number"||typeof J=="boolean"?(D.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,P+O,D.__data)):J.isMatrix3?(D.__data[0]=J.elements[0],D.__data[1]=J.elements[1],D.__data[2]=J.elements[2],D.__data[3]=0,D.__data[4]=J.elements[3],D.__data[5]=J.elements[4],D.__data[6]=J.elements[5],D.__data[7]=0,D.__data[8]=J.elements[6],D.__data[9]=J.elements[7],D.__data[10]=J.elements[8],D.__data[11]=0):(J.toArray(D.__data,O),O+=se.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(E,S,v,R){let A=E.value,L=S+"_"+v;if(R[L]===void 0)return typeof A=="number"||typeof A=="boolean"?R[L]=A:R[L]=A.clone(),!0;{let U=R[L];if(typeof A=="number"||typeof A=="boolean"){if(U!==A)return R[L]=A,!0}else if(U.equals(A)===!1)return U.copy(A),!0}return!1}function _(E){let S=E.uniforms,v=0,R=16;for(let L=0,U=S.length;L<U;L++){let w=Array.isArray(S[L])?S[L]:[S[L]];for(let M=0,D=w.length;M<D;M++){let P=w[M],F=Array.isArray(P.value)?P.value:[P.value];for(let O=0,Z=F.length;O<Z;O++){let J=F[O],se=x(J),Y=v%R,oe=Y%se.boundary,ue=Y+oe;v+=oe,ue!==0&&R-ue<se.storage&&(v+=R-ue),P.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=v,v+=se.storage}}}let A=v%R;return A>0&&(v+=R-A),E.__size=v,E.__cache={},this}function x(E){let S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),S}function m(E){let S=E.target;S.removeEventListener("dispose",m);let v=a.indexOf(S.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var wf,yf,bf,Mf,Sf,Af,Tf,Ef,Rf,Cf,If,Pf,Df,Lf,Uf,Nf,Ff,Of,Bf,kf,zf,Gf,Vf,Hf,Wf,Xf,$f,jf,qf,Yf,Zf,Jf,Kf,Qf,em,tm,nm,im,sm,rm,am,om,cm,lm,hm,um,dm,pm,fm,mm,gm,_m,vm,xm,wm,ym,bm,Mm,Sm,Am,Tm,Em,Rm,Cm,Im,Pm,Dm,Lm,Um,Nm,Fm,Om,Bm,km,zm,Gm,Vm,Hm,Wm,Xm,$m,jm,qm,Ym,Zm,Jm,Km,Qm,e0,t0,n0,i0,s0,r0,a0,o0,c0,l0,h0,u0,d0,p0,f0,m0,g0,_0,v0,x0,w0,y0,b0,M0,S0,A0,T0,E0,R0,C0,I0,P0,D0,L0,U0,N0,F0,O0,B0,k0,z0,G0,V0,H0,W0,X0,$0,j0,q0,Y0,Z0,J0,K0,Ze,be,Bn,qo,ji,Q0,Bs,Du,Zi,Ml,Lu,Sl,Al,Tl,El,Yi,Os,Uu,ag,Jo,nd,Bu,id,sd,rd,ku,zu,Gu,Vu,Hu,Cl,Il,Pl,Rl,ks,i1,s1,$u,Zo,p1,f1,g1,S1,Ll,Ul,P1,N1,F1,B1,V1,H1,Nl,Fl,qi,W1,Ko,Bl=ea(()=>{bl();bl();wf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yf=`#ifdef USE_ALPHAHASH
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
#endif`,bf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Af=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tf=`#ifdef USE_AOMAP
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
#endif`,Ef=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rf=`#ifdef USE_BATCHING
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
#endif`,Cf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,If=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Df=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lf=`#ifdef USE_IRIDESCENCE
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
#endif`,Uf=`#ifdef USE_BUMPMAP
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
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hf=`#define PI 3.141592653589793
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
} // validated`,Wf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xf=`vec3 transformedNormal = objectNormal;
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
#endif`,$f=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,om=`#ifdef USE_GRADIENTMAP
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
}`,cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,um=`uniform bool receiveShadow;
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
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_m=`PhysicalMaterial material;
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
#endif`,vm=`struct PhysicalMaterial {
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
}`,xm=`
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
#endif`,wm=`#if defined( RE_IndirectDiffuse )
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
#endif`,ym=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cm=`#if defined( USE_POINTS_UV )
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
#endif`,Im=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Um=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nm=`#ifdef USE_MORPHTARGETS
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
#endif`,Fm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vm=`#ifdef USE_NORMALMAP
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
#endif`,Hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$m=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,n0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,s0=`float getShadowMask() {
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
}`,r0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a0=`#ifdef USE_SKINNING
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
#endif`,o0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c0=`#ifdef USE_SKINNING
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
#endif`,l0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p0=`#ifdef USE_TRANSMISSION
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
#endif`,f0=`#ifdef USE_TRANSMISSION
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,x0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w0=`uniform sampler2D t2D;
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`#include <common>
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
}`,T0=`#if DEPTH_PACKING == 3200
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
}`,E0=`#define DISTANCE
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
}`,R0=`#define DISTANCE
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
}`,C0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,I0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`uniform float scale;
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
}`,D0=`uniform vec3 diffuse;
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
}`,L0=`#include <common>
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
}`,U0=`uniform vec3 diffuse;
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
}`,N0=`#define LAMBERT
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
}`,F0=`#define LAMBERT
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
}`,O0=`#define MATCAP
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
}`,B0=`#define MATCAP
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
}`,k0=`#define NORMAL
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
}`,z0=`#define NORMAL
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
}`,G0=`#define PHONG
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
}`,V0=`#define PHONG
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
}`,H0=`#define STANDARD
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
}`,W0=`#define STANDARD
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
}`,X0=`#define TOON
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
}`,$0=`#define TOON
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
}`,j0=`uniform float size;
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
}`,q0=`uniform vec3 diffuse;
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
}`,Y0=`#include <common>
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
}`,Z0=`uniform vec3 color;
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
}`,J0=`uniform float rotation;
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
}`,K0=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:wf,alphahash_pars_fragment:yf,alphamap_fragment:bf,alphamap_pars_fragment:Mf,alphatest_fragment:Sf,alphatest_pars_fragment:Af,aomap_fragment:Tf,aomap_pars_fragment:Ef,batching_pars_vertex:Rf,batching_vertex:Cf,begin_vertex:If,beginnormal_vertex:Pf,bsdfs:Df,iridescence_fragment:Lf,bumpmap_pars_fragment:Uf,clipping_planes_fragment:Nf,clipping_planes_pars_fragment:Ff,clipping_planes_pars_vertex:Of,clipping_planes_vertex:Bf,color_fragment:kf,color_pars_fragment:zf,color_pars_vertex:Gf,color_vertex:Vf,common:Hf,cube_uv_reflection_fragment:Wf,defaultnormal_vertex:Xf,displacementmap_pars_vertex:$f,displacementmap_vertex:jf,emissivemap_fragment:qf,emissivemap_pars_fragment:Yf,colorspace_fragment:Zf,colorspace_pars_fragment:Jf,envmap_fragment:Kf,envmap_common_pars_fragment:Qf,envmap_pars_fragment:em,envmap_pars_vertex:tm,envmap_physical_pars_fragment:dm,envmap_vertex:nm,fog_vertex:im,fog_pars_vertex:sm,fog_fragment:rm,fog_pars_fragment:am,gradientmap_pars_fragment:om,lightmap_pars_fragment:cm,lights_lambert_fragment:lm,lights_lambert_pars_fragment:hm,lights_pars_begin:um,lights_toon_fragment:pm,lights_toon_pars_fragment:fm,lights_phong_fragment:mm,lights_phong_pars_fragment:gm,lights_physical_fragment:_m,lights_physical_pars_fragment:vm,lights_fragment_begin:xm,lights_fragment_maps:wm,lights_fragment_end:ym,logdepthbuf_fragment:bm,logdepthbuf_pars_fragment:Mm,logdepthbuf_pars_vertex:Sm,logdepthbuf_vertex:Am,map_fragment:Tm,map_pars_fragment:Em,map_particle_fragment:Rm,map_particle_pars_fragment:Cm,metalnessmap_fragment:Im,metalnessmap_pars_fragment:Pm,morphinstance_vertex:Dm,morphcolor_vertex:Lm,morphnormal_vertex:Um,morphtarget_pars_vertex:Nm,morphtarget_vertex:Fm,normal_fragment_begin:Om,normal_fragment_maps:Bm,normal_pars_fragment:km,normal_pars_vertex:zm,normal_vertex:Gm,normalmap_pars_fragment:Vm,clearcoat_normal_fragment_begin:Hm,clearcoat_normal_fragment_maps:Wm,clearcoat_pars_fragment:Xm,iridescence_pars_fragment:$m,opaque_fragment:jm,packing:qm,premultiplied_alpha_fragment:Ym,project_vertex:Zm,dithering_fragment:Jm,dithering_pars_fragment:Km,roughnessmap_fragment:Qm,roughnessmap_pars_fragment:e0,shadowmap_pars_fragment:t0,shadowmap_pars_vertex:n0,shadowmap_vertex:i0,shadowmask_pars_fragment:s0,skinbase_vertex:r0,skinning_pars_vertex:a0,skinning_vertex:o0,skinnormal_vertex:c0,specularmap_fragment:l0,specularmap_pars_fragment:h0,tonemapping_fragment:u0,tonemapping_pars_fragment:d0,transmission_fragment:p0,transmission_pars_fragment:f0,uv_pars_fragment:m0,uv_pars_vertex:g0,uv_vertex:_0,worldpos_vertex:v0,background_vert:x0,background_frag:w0,backgroundCube_vert:y0,backgroundCube_frag:b0,cube_vert:M0,cube_frag:S0,depth_vert:A0,depth_frag:T0,distanceRGBA_vert:E0,distanceRGBA_frag:R0,equirect_vert:C0,equirect_frag:I0,linedashed_vert:P0,linedashed_frag:D0,meshbasic_vert:L0,meshbasic_frag:U0,meshlambert_vert:N0,meshlambert_frag:F0,meshmatcap_vert:O0,meshmatcap_frag:B0,meshnormal_vert:k0,meshnormal_frag:z0,meshphong_vert:G0,meshphong_frag:V0,meshphysical_vert:H0,meshphysical_frag:W0,meshtoon_vert:X0,meshtoon_frag:$0,points_vert:j0,points_frag:q0,shadow_vert:Y0,shadow_frag:Z0,sprite_vert:J0,sprite_frag:K0},be={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Bn={basic:{uniforms:kt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:kt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new je(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:kt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:kt([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:kt([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new je(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:kt([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:kt([be.points,be.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:kt([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:kt([be.common,be.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:kt([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:kt([be.sprite,be.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:kt([be.common,be.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:kt([be.lights,be.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Bn.physical={uniforms:kt([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};qo={r:0,b:0,g:0},ji=new _n,Q0=new pt;Bs=4,Du=[.125,.215,.35,.446,.526,.582],Zi=20,Ml=new Ur,Lu=new je,Sl=null,Al=0,Tl=0,El=!1,Yi=(1+Math.sqrt(5))/2,Os=1/Yi,Uu=[new N(-Yi,Os,0),new N(Yi,Os,0),new N(-Os,0,Yi),new N(Os,0,Yi),new N(0,Yi,-Os),new N(0,Yi,Os),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],ag=new N,Jo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=ag}=r;Sl=this._renderer.getRenderTarget(),Al=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),El=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ou(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sl,Al,Tl),this._renderer.xr.enabled=El,e.scissorTest=!1,Yo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hi||e.mapping===Wi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sl=this._renderer.getRenderTarget(),Al=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),El=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:Ls,format:wn,colorSpace:Oi,depthBuffer:!1},s=Nu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=og(r)),this._blurMaterial=cg(r,e,t)}return s}_compileMaterial(e){let t=new Ht(this._lodPlanes[0],e);this._renderer.compile(t,Ml)}_sceneToCubeUV(e,t,n,s,r){let c=new Lt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Lu),u.toneMapping=ni,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new En({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1}),m=new Ht(new Kn,x),p=!1,E=e.background;E?E.isColor&&(x.color.copy(E),e.background=null,p=!0):(x.color.copy(Lu),p=!0);for(let S=0;S<6;S++){let v=S%3;v===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[S],r.y,r.z)):v===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[S]));let R=this._cubeSize;Yo(s,v*R,S>2?R:0,R,R),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=E}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Hi||e.mapping===Wi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ou()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ht(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Yo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Ml)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Uu[(s-r-1)%Uu.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ht(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Zi-1),x=r/_,m=isFinite(r)?1+Math.floor(h*x):Zi;m>Zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zi}`);let p=[],E=0;for(let L=0;L<Zi;++L){let U=L/x,w=Math.exp(-U*U/2);p.push(w),L===0?E+=w:L<m&&(E+=2*w)}for(let L=0;L<p.length;L++)p[L]=p[L]/E;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:S}=this;d.dTheta.value=_,d.mipInt.value=S-n;let v=this._sizeLods[s],R=3*v*(s>S-Bs?s-S+Bs:0),A=4*(this._cubeSize-v);Yo(t,R,A,3*v,2*v),c.setRenderTarget(t),c.render(u,Ml)}};nd=new jt,Bu=new _r(1,1),id=new lr,sd=new Da,rd=new pr,ku=[],zu=[],Gu=new Float32Array(16),Vu=new Float32Array(9),Hu=new Float32Array(4);Cl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ng(t.type)}},Il=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=t1(t.type)}},Pl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Rl=/(\w+)(\])?(\[|\.)?/g;ks=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);n1(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};i1=37297,s1=0;$u=new Xe;Zo=new N;p1=/^[ \t]*#include +<([\w\d./]+)>/gm;f1=new Map;g1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;S1=0,Ll=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ul(e),t.set(e,n)),n}},Ul=class{constructor(e){this.id=S1++,this.code=e,this.usedTimes=0}};P1=0;N1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F1=`uniform sampler2D shadow_pass;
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
}`;B1={[no]:io,[so]:oo,[ro]:co,[Ni]:ao,[io]:no,[oo]:so,[co]:ro,[ao]:Ni};V1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H1=`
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

}`,Nl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new vr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new qt({vertexShader:V1,fragmentShader:H1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fl=class extends Dn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,_=null,x=typeof XRWebGLBinding<"u",m=new Nl,p={},E=t.getContextAttributes(),S=null,v=null,R=[],A=[],L=new _e,U=null,w=new Lt;w.viewport=new rt;let M=new Lt;M.viewport=new rt;let D=[w,M],P=new to,F=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let re=R[te];return re===void 0&&(re=new Ms,R[te]=re),re.getTargetRaySpace()},this.getControllerGrip=function(te){let re=R[te];return re===void 0&&(re=new Ms,R[te]=re),re.getGripSpace()},this.getHand=function(te){let re=R[te];return re===void 0&&(re=new Ms,R[te]=re),re.getHandSpace()};function Z(te){let re=A.indexOf(te.inputSource);if(re===-1)return;let Te=R[re];Te!==void 0&&(Te.update(te.inputSource,te.frame,l||a),Te.dispatchEvent({type:te.type,data:te.inputSource}))}function J(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",se);for(let te=0;te<R.length;te++){let re=A[te];re!==null&&(A[te]=null,R[te].disconnect(re))}F=null,O=null,m.reset();for(let te in p)delete p[te];e.setRenderTarget(S),f=null,d=null,u=null,s=null,v=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(te){l=te},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",J),s.addEventListener("inputsourceschange",se),E.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(L),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Be=null,Pe=null;E.depth&&(Pe=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=E.stencil?Ns:vs,Be=E.stencil?Us:bi);let Ke={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ke),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Ln(d.textureWidth,d.textureHeight,{format:wn,type:Rn,depthTexture:new _r(d.textureWidth,d.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Te={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Te),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Ln(f.framebufferWidth,f.framebufferHeight,{format:wn,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Je.setContext(s),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(te){for(let re=0;re<te.removed.length;re++){let Te=te.removed[re],Be=A.indexOf(Te);Be>=0&&(A[Be]=null,R[Be].disconnect(Te))}for(let re=0;re<te.added.length;re++){let Te=te.added[re],Be=A.indexOf(Te);if(Be===-1){for(let Ke=0;Ke<R.length;Ke++)if(Ke>=A.length){A.push(Te),Be=Ke;break}else if(A[Ke]===null){A[Ke]=Te,Be=Ke;break}if(Be===-1)break}let Pe=R[Be];Pe&&Pe.connect(Te)}}let Y=new N,oe=new N;function ue(te,re,Te){Y.setFromMatrixPosition(re.matrixWorld),oe.setFromMatrixPosition(Te.matrixWorld);let Be=Y.distanceTo(oe),Pe=re.projectionMatrix.elements,Ke=Te.projectionMatrix.elements,bt=Pe[14]/(Pe[10]-1),T=Pe[14]/(Pe[10]+1),Ae=(Pe[9]+1)/Pe[5],I=(Pe[9]-1)/Pe[5],B=(Pe[8]-1)/Pe[0],q=(Ke[8]+1)/Ke[0],H=bt*B,W=bt*q,fe=Be/(-B+q),Ee=fe*-B;if(re.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(Ee),te.translateZ(fe),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),Pe[10]===-1)te.projectionMatrix.copy(re.projectionMatrix),te.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let Me=bt+fe,y=T+fe,g=H-Ee,C=W+(Be-Ee),V=Ae*T/y*Me,G=I*T/y*Me;te.projectionMatrix.makePerspective(g,C,V,G,Me,y),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function ce(te,re){re===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(re.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let re=te.near,Te=te.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(Te=m.depthFar)),P.near=M.near=w.near=re,P.far=M.far=w.far=Te,(F!==P.near||O!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,O=P.far),P.layers.mask=te.layers.mask|6,w.layers.mask=P.layers.mask&3,M.layers.mask=P.layers.mask&5;let Be=te.parent,Pe=P.cameras;ce(P,Be);for(let Ke=0;Ke<Pe.length;Ke++)ce(Pe[Ke],Be);Pe.length===2?ue(P,w,M):P.projectionMatrix.copy(w.projectionMatrix),Ce(te,P,Be)};function Ce(te,re,Te){Te===null?te.matrix.copy(re.matrixWorld):(te.matrix.copy(Te.matrixWorld),te.matrix.invert(),te.matrix.multiply(re.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(re.projectionMatrix),te.projectionMatrixInverse.copy(re.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=xs*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(te){c=te,d!==null&&(d.fixedFoveation=te),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=te)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(te){return p[te]};let Ve=null;function we(te,re){if(h=re.getViewerPose(l||a),_=re,h!==null){let Te=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Be=!1;Te.length!==P.cameras.length&&(P.cameras.length=0,Be=!0);for(let T=0;T<Te.length;T++){let Ae=Te[T],I=null;if(f!==null)I=f.getViewport(Ae);else{let q=u.getViewSubImage(d,Ae);I=q.viewport,T===0&&(e.setRenderTargetTextures(v,q.colorTexture,q.depthStencilTexture),e.setRenderTarget(v))}let B=D[T];B===void 0&&(B=new Lt,B.layers.enable(T),B.viewport=new rt,D[T]=B),B.matrix.fromArray(Ae.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(Ae.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(I.x,I.y,I.width,I.height),T===0&&(P.matrix.copy(B.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Be===!0&&P.cameras.push(B)}let Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let T=u.getDepthInformation(Te[0]);T&&T.isValid&&T.texture&&m.init(T,s.renderState)}if(Pe&&Pe.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let T=0;T<Te.length;T++){let Ae=Te[T].camera;if(Ae){let I=p[Ae];I||(I=new vr,p[Ae]=I);let B=u.getCameraImage(Ae);I.sourceTexture=B}}}}for(let Te=0;Te<R.length;Te++){let Be=A[Te],Pe=R[Te];Be!==null&&Pe!==void 0&&Pe.update(Be,re,l||a)}Ve&&Ve(te,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),_=null}let Je=new td;Je.setAnimationLoop(we),this.setAnimationLoop=function(te){Ve=te},this.dispose=function(){}}},qi=new _n,W1=new pt;Ko=class{constructor(e={}){let{canvas:t=Mu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let _=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,E=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,R=!1;this._outputColorSpace=Vt;let A=0,L=0,U=null,w=-1,M=null,D=new rt,P=new rt,F=null,O=new je(0),Z=0,J=t.width,se=t.height,Y=1,oe=null,ue=null,ce=new rt(0,0,J,se),Ce=new rt(0,0,J,se),Ve=!1,we=new Ss,Je=!1,te=!1,re=new pt,Te=new N,Be=new rt,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function bt(){return U===null?Y:1}let T=n;function Ae(b,X){return t.getContext(b,X)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",de,!1),T===null){let X="webgl2";if(T=Ae(X,b),T===null)throw Ae(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let I,B,q,H,W,fe,Ee,Me,y,g,C,V,G,z,le,$,ne,ve,he,ye,Oe,De,xe,$e;function k(){I=new hg(T),I.init(),De=new G1(T,I),B=new ig(T,I,e,De),q=new k1(T,I),B.reversedDepthBuffer&&d&&q.buffers.depth.setReversed(!0),H=new pg(T),W=new T1,fe=new z1(T,I,q,W,B,De,H),Ee=new rg(v),Me=new lg(v),y=new xf(T),xe=new tg(T,y),g=new ug(T,y,H,xe),C=new mg(T,g,y,H),he=new fg(T,B,fe),$=new sg(W),V=new A1(v,Ee,Me,I,B,xe,$),G=new X1(v,W),z=new R1,le=new U1(I),ve=new eg(v,Ee,Me,q,C,f,c),ne=new O1(v,C,B),$e=new $1(T,H,B,q),ye=new ng(T,I,H),Oe=new dg(T,I,H),H.programs=V.programs,v.capabilities=B,v.extensions=I,v.properties=W,v.renderLists=z,v.shadowMap=ne,v.state=q,v.info=H}k();let me=new Fl(v,T);this.xr=me,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let b=I.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=I.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(b){b!==void 0&&(Y=b,this.setSize(J,se,!1))},this.getSize=function(b){return b.set(J,se)},this.setSize=function(b,X,Q=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=b,se=X,t.width=Math.floor(b*Y),t.height=Math.floor(X*Y),Q===!0&&(t.style.width=b+"px",t.style.height=X+"px"),this.setViewport(0,0,b,X)},this.getDrawingBufferSize=function(b){return b.set(J*Y,se*Y).floor()},this.setDrawingBufferSize=function(b,X,Q){J=b,se=X,Y=Q,t.width=Math.floor(b*Q),t.height=Math.floor(X*Q),this.setViewport(0,0,b,X)},this.getCurrentViewport=function(b){return b.copy(D)},this.getViewport=function(b){return b.copy(ce)},this.setViewport=function(b,X,Q,ee){b.isVector4?ce.set(b.x,b.y,b.z,b.w):ce.set(b,X,Q,ee),q.viewport(D.copy(ce).multiplyScalar(Y).round())},this.getScissor=function(b){return b.copy(Ce)},this.setScissor=function(b,X,Q,ee){b.isVector4?Ce.set(b.x,b.y,b.z,b.w):Ce.set(b,X,Q,ee),q.scissor(P.copy(Ce).multiplyScalar(Y).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(b){q.setScissorTest(Ve=b)},this.setOpaqueSort=function(b){oe=b},this.setTransparentSort=function(b){ue=b},this.getClearColor=function(b){return b.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(b=!0,X=!0,Q=!0){let ee=0;if(b){let j=!1;if(U!==null){let pe=U.texture.format;j=pe===vo||pe===_o||pe===go}if(j){let pe=U.texture.type,Se=pe===Rn||pe===bi||pe===Ds||pe===Us||pe===fo||pe===mo,Le=ve.getClearColor(),Re=ve.getClearAlpha(),Ge=Le.r,He=Le.g,ke=Le.b;Se?(_[0]=Ge,_[1]=He,_[2]=ke,_[3]=Re,T.clearBufferuiv(T.COLOR,0,_)):(x[0]=Ge,x[1]=He,x[2]=ke,x[3]=Re,T.clearBufferiv(T.COLOR,0,x))}else ee|=T.COLOR_BUFFER_BIT}X&&(ee|=T.DEPTH_BUFFER_BIT),Q&&(ee|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",de,!1),ve.dispose(),z.dispose(),le.dispose(),W.dispose(),Ee.dispose(),Me.dispose(),C.dispose(),xe.dispose(),$e.dispose(),V.dispose(),me.dispose(),me.removeEventListener("sessionstart",In),me.removeEventListener("sessionend",Jl),Ri.stop()};function ge(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let b=H.autoReset,X=ne.enabled,Q=ne.autoUpdate,ee=ne.needsUpdate,j=ne.type;k(),H.autoReset=b,ne.enabled=X,ne.autoUpdate=Q,ne.needsUpdate=ee,ne.type=j}function de(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ie(b){let X=b.target;X.removeEventListener("dispose",ie),Ne(X)}function Ne(b){We(b),W.remove(b)}function We(b){let X=W.get(b).programs;X!==void 0&&(X.forEach(function(Q){V.releaseProgram(Q)}),b.isShaderMaterial&&V.releaseShaderCache(b))}this.renderBufferDirect=function(b,X,Q,ee,j,pe){X===null&&(X=Pe);let Se=j.isMesh&&j.matrixWorld.determinant()<0,Le=Hd(b,X,Q,ee,j);q.setMaterial(ee,Se);let Re=Q.index,Ge=1;if(ee.wireframe===!0){if(Re=g.getWireframeAttribute(Q),Re===void 0)return;Ge=2}let He=Q.drawRange,ke=Q.attributes.position,Qe=He.start*Ge,ot=(He.start+He.count)*Ge;pe!==null&&(Qe=Math.max(Qe,pe.start*Ge),ot=Math.min(ot,(pe.start+pe.count)*Ge)),Re!==null?(Qe=Math.max(Qe,0),ot=Math.min(ot,Re.count)):ke!=null&&(Qe=Math.max(Qe,0),ot=Math.min(ot,ke.count));let vt=ot-Qe;if(vt<0||vt===1/0)return;xe.setup(j,ee,Le,Q,Re);let ut,lt=ye;if(Re!==null&&(ut=y.get(Re),lt=Oe,lt.setIndex(ut)),j.isMesh)ee.wireframe===!0?(q.setLineWidth(ee.wireframeLinewidth*bt()),lt.setMode(T.LINES)):lt.setMode(T.TRIANGLES);else if(j.isLine){let ze=ee.linewidth;ze===void 0&&(ze=1),q.setLineWidth(ze*bt()),j.isLineSegments?lt.setMode(T.LINES):j.isLineLoop?lt.setMode(T.LINE_LOOP):lt.setMode(T.LINE_STRIP)}else j.isPoints?lt.setMode(T.POINTS):j.isSprite&&lt.setMode(T.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)ws("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),lt.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(I.get("WEBGL_multi_draw"))lt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let ze=j._multiDrawStarts,mt=j._multiDrawCounts,tt=j._multiDrawCount,Kt=Re?y.get(Re).bytesPerElement:1,ts=W.get(ee).currentProgram.getUniforms();for(let Qt=0;Qt<tt;Qt++)ts.setValue(T,"_gl_DrawID",Qt),lt.render(ze[Qt]/Kt,mt[Qt])}else if(j.isInstancedMesh)lt.renderInstances(Qe,vt,j.count);else if(Q.isInstancedBufferGeometry){let ze=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,mt=Math.min(Q.instanceCount,ze);lt.renderInstances(Qe,vt,mt)}else lt.render(Qe,vt)};function ht(b,X,Q){b.transparent===!0&&b.side===xn&&b.forceSinglePass===!1?(b.side=Wt,b.needsUpdate=!0,Qr(b,X,Q),b.side=Zn,b.needsUpdate=!0,Qr(b,X,Q),b.side=xn):Qr(b,X,Q)}this.compile=function(b,X,Q=null){Q===null&&(Q=b),p=le.get(Q),p.init(X),S.push(p),Q.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),b!==Q&&b.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();let ee=new Set;return b.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let pe=j.material;if(pe)if(Array.isArray(pe))for(let Se=0;Se<pe.length;Se++){let Le=pe[Se];ht(Le,Q,j),ee.add(Le)}else ht(pe,Q,j),ee.add(pe)}),p=S.pop(),ee},this.compileAsync=function(b,X,Q=null){let ee=this.compile(b,X,Q);return new Promise(j=>{function pe(){if(ee.forEach(function(Se){W.get(Se).currentProgram.isReady()&&ee.delete(Se)}),ee.size===0){j(b);return}setTimeout(pe,10)}I.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let st=null;function Gn(b){st&&st(b)}function In(){Ri.stop()}function Jl(){Ri.start()}let Ri=new td;Ri.setAnimationLoop(Gn),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(b){st=b,me.setAnimationLoop(b),b===null?Ri.stop():Ri.start()},me.addEventListener("sessionstart",In),me.addEventListener("sessionend",Jl),this.render=function(b,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(X),X=me.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,X,U),p=le.get(b,S.length),p.init(X),S.push(p),re.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),we.setFromProjectionMatrix(re,An,X.reversedDepth),te=this.localClippingEnabled,Je=$.init(this.clippingPlanes,te),m=z.get(b,E.length),m.init(),E.push(m),me.enabled===!0&&me.isPresenting===!0){let pe=v.xr.getDepthSensingMesh();pe!==null&&uc(pe,X,-1/0,v.sortObjects)}uc(b,X,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(oe,ue),Ke=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Ke&&ve.addToRenderList(m,b),this.info.render.frame++,Je===!0&&$.beginShadows();let Q=p.state.shadowsArray;ne.render(Q,b,X),Je===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=m.opaque,j=m.transmissive;if(p.setupLights(),X.isArrayCamera){let pe=X.cameras;if(j.length>0)for(let Se=0,Le=pe.length;Se<Le;Se++){let Re=pe[Se];Ql(ee,j,b,Re)}Ke&&ve.render(b);for(let Se=0,Le=pe.length;Se<Le;Se++){let Re=pe[Se];Kl(m,b,Re,Re.viewport)}}else j.length>0&&Ql(ee,j,b,X),Ke&&ve.render(b),Kl(m,b,X);U!==null&&L===0&&(fe.updateMultisampleRenderTarget(U),fe.updateRenderTargetMipmap(U)),b.isScene===!0&&b.onAfterRender(v,b,X),xe.resetDefaultState(),w=-1,M=null,S.pop(),S.length>0?(p=S[S.length-1],Je===!0&&$.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function uc(b,X,Q,ee){if(b.visible===!1)return;if(b.layers.test(X.layers)){if(b.isGroup)Q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(X);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||we.intersectsSprite(b)){ee&&Be.setFromMatrixPosition(b.matrixWorld).applyMatrix4(re);let Se=C.update(b),Le=b.material;Le.visible&&m.push(b,Se,Le,Q,Be.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||we.intersectsObject(b))){let Se=C.update(b),Le=b.material;if(ee&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Be.copy(b.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Be.copy(Se.boundingSphere.center)),Be.applyMatrix4(b.matrixWorld).applyMatrix4(re)),Array.isArray(Le)){let Re=Se.groups;for(let Ge=0,He=Re.length;Ge<He;Ge++){let ke=Re[Ge],Qe=Le[ke.materialIndex];Qe&&Qe.visible&&m.push(b,Se,Qe,Q,Be.z,ke)}}else Le.visible&&m.push(b,Se,Le,Q,Be.z,null)}}let pe=b.children;for(let Se=0,Le=pe.length;Se<Le;Se++)uc(pe[Se],X,Q,ee)}function Kl(b,X,Q,ee){let j=b.opaque,pe=b.transmissive,Se=b.transparent;p.setupLightsView(Q),Je===!0&&$.setGlobalState(v.clippingPlanes,Q),ee&&q.viewport(D.copy(ee)),j.length>0&&Kr(j,X,Q),pe.length>0&&Kr(pe,X,Q),Se.length>0&&Kr(Se,X,Q),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function Ql(b,X,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ee.id]===void 0&&(p.state.transmissionRenderTarget[ee.id]=new Ln(1,1,{generateMipmaps:!0,type:I.has("EXT_color_buffer_half_float")||I.has("EXT_color_buffer_float")?Ls:Rn,minFilter:yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));let pe=p.state.transmissionRenderTarget[ee.id],Se=ee.viewport||D;pe.setSize(Se.z*v.transmissionResolutionScale,Se.w*v.transmissionResolutionScale);let Le=v.getRenderTarget(),Re=v.getActiveCubeFace(),Ge=v.getActiveMipmapLevel();v.setRenderTarget(pe),v.getClearColor(O),Z=v.getClearAlpha(),Z<1&&v.setClearColor(16777215,.5),v.clear(),Ke&&ve.render(Q);let He=v.toneMapping;v.toneMapping=ni;let ke=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),p.setupLightsView(ee),Je===!0&&$.setGlobalState(v.clippingPlanes,ee),Kr(b,Q,ee),fe.updateMultisampleRenderTarget(pe),fe.updateRenderTargetMipmap(pe),I.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let ot=0,vt=X.length;ot<vt;ot++){let ut=X[ot],lt=ut.object,ze=ut.geometry,mt=ut.material,tt=ut.group;if(mt.side===xn&&lt.layers.test(ee.layers)){let Kt=mt.side;mt.side=Wt,mt.needsUpdate=!0,eh(lt,Q,ee,ze,mt,tt),mt.side=Kt,mt.needsUpdate=!0,Qe=!0}}Qe===!0&&(fe.updateMultisampleRenderTarget(pe),fe.updateRenderTargetMipmap(pe))}v.setRenderTarget(Le,Re,Ge),v.setClearColor(O,Z),ke!==void 0&&(ee.viewport=ke),v.toneMapping=He}function Kr(b,X,Q){let ee=X.isScene===!0?X.overrideMaterial:null;for(let j=0,pe=b.length;j<pe;j++){let Se=b[j],Le=Se.object,Re=Se.geometry,Ge=Se.group,He=Se.material;He.allowOverride===!0&&ee!==null&&(He=ee),Le.layers.test(Q.layers)&&eh(Le,X,Q,Re,He,Ge)}}function eh(b,X,Q,ee,j,pe){b.onBeforeRender(v,X,Q,ee,j,pe),b.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),j.onBeforeRender(v,X,Q,ee,b,pe),j.transparent===!0&&j.side===xn&&j.forceSinglePass===!1?(j.side=Wt,j.needsUpdate=!0,v.renderBufferDirect(Q,X,ee,j,b,pe),j.side=Zn,j.needsUpdate=!0,v.renderBufferDirect(Q,X,ee,j,b,pe),j.side=xn):v.renderBufferDirect(Q,X,ee,j,b,pe),b.onAfterRender(v,X,Q,ee,j,pe)}function Qr(b,X,Q){X.isScene!==!0&&(X=Pe);let ee=W.get(b),j=p.state.lights,pe=p.state.shadowsArray,Se=j.state.version,Le=V.getParameters(b,j.state,pe,X,Q),Re=V.getProgramCacheKey(Le),Ge=ee.programs;ee.environment=b.isMeshStandardMaterial?X.environment:null,ee.fog=X.fog,ee.envMap=(b.isMeshStandardMaterial?Me:Ee).get(b.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&b.envMap===null?X.environmentRotation:b.envMapRotation,Ge===void 0&&(b.addEventListener("dispose",ie),Ge=new Map,ee.programs=Ge);let He=Ge.get(Re);if(He!==void 0){if(ee.currentProgram===He&&ee.lightsStateVersion===Se)return nh(b,Le),He}else Le.uniforms=V.getUniforms(b),b.onBeforeCompile(Le,v),He=V.acquireProgram(Le,Re),Ge.set(Re,He),ee.uniforms=Le.uniforms;let ke=ee.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ke.clippingPlanes=$.uniform),nh(b,Le),ee.needsLights=Xd(b),ee.lightsStateVersion=Se,ee.needsLights&&(ke.ambientLightColor.value=j.state.ambient,ke.lightProbe.value=j.state.probe,ke.directionalLights.value=j.state.directional,ke.directionalLightShadows.value=j.state.directionalShadow,ke.spotLights.value=j.state.spot,ke.spotLightShadows.value=j.state.spotShadow,ke.rectAreaLights.value=j.state.rectArea,ke.ltc_1.value=j.state.rectAreaLTC1,ke.ltc_2.value=j.state.rectAreaLTC2,ke.pointLights.value=j.state.point,ke.pointLightShadows.value=j.state.pointShadow,ke.hemisphereLights.value=j.state.hemi,ke.directionalShadowMap.value=j.state.directionalShadowMap,ke.directionalShadowMatrix.value=j.state.directionalShadowMatrix,ke.spotShadowMap.value=j.state.spotShadowMap,ke.spotLightMatrix.value=j.state.spotLightMatrix,ke.spotLightMap.value=j.state.spotLightMap,ke.pointShadowMap.value=j.state.pointShadowMap,ke.pointShadowMatrix.value=j.state.pointShadowMatrix),ee.currentProgram=He,ee.uniformsList=null,He}function th(b){if(b.uniformsList===null){let X=b.currentProgram.getUniforms();b.uniformsList=ks.seqWithValue(X.seq,b.uniforms)}return b.uniformsList}function nh(b,X){let Q=W.get(b);Q.outputColorSpace=X.outputColorSpace,Q.batching=X.batching,Q.batchingColor=X.batchingColor,Q.instancing=X.instancing,Q.instancingColor=X.instancingColor,Q.instancingMorph=X.instancingMorph,Q.skinning=X.skinning,Q.morphTargets=X.morphTargets,Q.morphNormals=X.morphNormals,Q.morphColors=X.morphColors,Q.morphTargetsCount=X.morphTargetsCount,Q.numClippingPlanes=X.numClippingPlanes,Q.numIntersection=X.numClipIntersection,Q.vertexAlphas=X.vertexAlphas,Q.vertexTangents=X.vertexTangents,Q.toneMapping=X.toneMapping}function Hd(b,X,Q,ee,j){X.isScene!==!0&&(X=Pe),fe.resetTextureUnits();let pe=X.fog,Se=ee.isMeshStandardMaterial?X.environment:null,Le=U===null?v.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Oi,Re=(ee.isMeshStandardMaterial?Me:Ee).get(ee.envMap||Se),Ge=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,He=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),ke=!!Q.morphAttributes.position,Qe=!!Q.morphAttributes.normal,ot=!!Q.morphAttributes.color,vt=ni;ee.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(vt=v.toneMapping);let ut=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,lt=ut!==void 0?ut.length:0,ze=W.get(ee),mt=p.state.lights;if(Je===!0&&(te===!0||b!==M)){let zt=b===M&&ee.id===w;$.setState(ee,b,zt)}let tt=!1;ee.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==mt.state.version||ze.outputColorSpace!==Le||j.isBatchedMesh&&ze.batching===!1||!j.isBatchedMesh&&ze.batching===!0||j.isBatchedMesh&&ze.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&ze.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&ze.instancing===!1||!j.isInstancedMesh&&ze.instancing===!0||j.isSkinnedMesh&&ze.skinning===!1||!j.isSkinnedMesh&&ze.skinning===!0||j.isInstancedMesh&&ze.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&ze.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&ze.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&ze.instancingMorph===!1&&j.morphTexture!==null||ze.envMap!==Re||ee.fog===!0&&ze.fog!==pe||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==$.numPlanes||ze.numIntersection!==$.numIntersection)||ze.vertexAlphas!==Ge||ze.vertexTangents!==He||ze.morphTargets!==ke||ze.morphNormals!==Qe||ze.morphColors!==ot||ze.toneMapping!==vt||ze.morphTargetsCount!==lt)&&(tt=!0):(tt=!0,ze.__version=ee.version);let Kt=ze.currentProgram;tt===!0&&(Kt=Qr(ee,X,j));let ts=!1,Qt=!1,$s=!1,gt=Kt.getUniforms(),cn=ze.uniforms;if(q.useProgram(Kt.program)&&(ts=!0,Qt=!0,$s=!0),ee.id!==w&&(w=ee.id,Qt=!0),ts||M!==b){q.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),gt.setValue(T,"projectionMatrix",b.projectionMatrix),gt.setValue(T,"viewMatrix",b.matrixWorldInverse);let Xt=gt.map.cameraPosition;Xt!==void 0&&Xt.setValue(T,Te.setFromMatrixPosition(b.matrixWorld)),B.logarithmicDepthBuffer&&gt.setValue(T,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&gt.setValue(T,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,Qt=!0,$s=!0)}if(j.isSkinnedMesh){gt.setOptional(T,j,"bindMatrix"),gt.setOptional(T,j,"bindMatrixInverse");let zt=j.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),gt.setValue(T,"boneTexture",zt.boneTexture,fe))}j.isBatchedMesh&&(gt.setOptional(T,j,"batchingTexture"),gt.setValue(T,"batchingTexture",j._matricesTexture,fe),gt.setOptional(T,j,"batchingIdTexture"),gt.setValue(T,"batchingIdTexture",j._indirectTexture,fe),gt.setOptional(T,j,"batchingColorTexture"),j._colorsTexture!==null&&gt.setValue(T,"batchingColorTexture",j._colorsTexture,fe));let ln=Q.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&he.update(j,Q,Kt),(Qt||ze.receiveShadow!==j.receiveShadow)&&(ze.receiveShadow=j.receiveShadow,gt.setValue(T,"receiveShadow",j.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(cn.envMap.value=Re,cn.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&X.environment!==null&&(cn.envMapIntensity.value=X.environmentIntensity),Qt&&(gt.setValue(T,"toneMappingExposure",v.toneMappingExposure),ze.needsLights&&Wd(cn,$s),pe&&ee.fog===!0&&G.refreshFogUniforms(cn,pe),G.refreshMaterialUniforms(cn,ee,Y,se,p.state.transmissionRenderTarget[b.id]),ks.upload(T,th(ze),cn,fe)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(ks.upload(T,th(ze),cn,fe),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&gt.setValue(T,"center",j.center),gt.setValue(T,"modelViewMatrix",j.modelViewMatrix),gt.setValue(T,"normalMatrix",j.normalMatrix),gt.setValue(T,"modelMatrix",j.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let zt=ee.uniformsGroups;for(let Xt=0,dc=zt.length;Xt<dc;Xt++){let Ci=zt[Xt];$e.update(Ci,Kt),$e.bind(Ci,Kt)}}return Kt}function Wd(b,X){b.ambientLightColor.needsUpdate=X,b.lightProbe.needsUpdate=X,b.directionalLights.needsUpdate=X,b.directionalLightShadows.needsUpdate=X,b.pointLights.needsUpdate=X,b.pointLightShadows.needsUpdate=X,b.spotLights.needsUpdate=X,b.spotLightShadows.needsUpdate=X,b.rectAreaLights.needsUpdate=X,b.hemisphereLights.needsUpdate=X}function Xd(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(b,X,Q){let ee=W.get(b);ee.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),W.get(b.texture).__webglTexture=X,W.get(b.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:Q,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,X){let Q=W.get(b);Q.__webglFramebuffer=X,Q.__useDefaultFramebuffer=X===void 0};let $d=T.createFramebuffer();this.setRenderTarget=function(b,X=0,Q=0){U=b,A=X,L=Q;let ee=!0,j=null,pe=!1,Se=!1;if(b){let Re=W.get(b);if(Re.__useDefaultFramebuffer!==void 0)q.bindFramebuffer(T.FRAMEBUFFER,null),ee=!1;else if(Re.__webglFramebuffer===void 0)fe.setupRenderTarget(b);else if(Re.__hasExternalTextures)fe.rebindTextures(b,W.get(b.texture).__webglTexture,W.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let ke=b.depthTexture;if(Re.__boundDepthTexture!==ke){if(ke!==null&&W.has(ke)&&(b.width!==ke.image.width||b.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(b)}}let Ge=b.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Se=!0);let He=W.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(He[X])?j=He[X][Q]:j=He[X],pe=!0):b.samples>0&&fe.useMultisampledRTT(b)===!1?j=W.get(b).__webglMultisampledFramebuffer:Array.isArray(He)?j=He[Q]:j=He,D.copy(b.viewport),P.copy(b.scissor),F=b.scissorTest}else D.copy(ce).multiplyScalar(Y).floor(),P.copy(Ce).multiplyScalar(Y).floor(),F=Ve;if(Q!==0&&(j=$d),q.bindFramebuffer(T.FRAMEBUFFER,j)&&ee&&q.drawBuffers(b,j),q.viewport(D),q.scissor(P),q.setScissorTest(F),pe){let Re=W.get(b.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+X,Re.__webglTexture,Q)}else if(Se){let Re=X;for(let Ge=0;Ge<b.textures.length;Ge++){let He=W.get(b.textures[Ge]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+Ge,He.__webglTexture,Q,Re)}}else if(b!==null&&Q!==0){let Re=W.get(b.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Re.__webglTexture,Q)}w=-1},this.readRenderTargetPixels=function(b,X,Q,ee,j,pe,Se,Le=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=W.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Se!==void 0&&(Re=Re[Se]),Re){q.bindFramebuffer(T.FRAMEBUFFER,Re);try{let Ge=b.textures[Le],He=Ge.format,ke=Ge.type;if(!B.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!B.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=b.width-ee&&Q>=0&&Q<=b.height-j&&(b.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Le),T.readPixels(X,Q,ee,j,De.convert(He),De.convert(ke),pe))}finally{let Ge=U!==null?W.get(U).__webglFramebuffer:null;q.bindFramebuffer(T.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(b,X,Q,ee,j,pe,Se,Le=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=W.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Se!==void 0&&(Re=Re[Se]),Re)if(X>=0&&X<=b.width-ee&&Q>=0&&Q<=b.height-j){q.bindFramebuffer(T.FRAMEBUFFER,Re);let Ge=b.textures[Le],He=Ge.format,ke=Ge.type;if(!B.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!B.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Qe),T.bufferData(T.PIXEL_PACK_BUFFER,pe.byteLength,T.STREAM_READ),b.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Le),T.readPixels(X,Q,ee,j,De.convert(He),De.convert(ke),0);let ot=U!==null?W.get(U).__webglFramebuffer:null;q.bindFramebuffer(T.FRAMEBUFFER,ot);let vt=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Su(T,vt,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Qe),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,pe),T.deleteBuffer(Qe),T.deleteSync(vt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,X=null,Q=0){let ee=Math.pow(2,-Q),j=Math.floor(b.image.width*ee),pe=Math.floor(b.image.height*ee),Se=X!==null?X.x:0,Le=X!==null?X.y:0;fe.setTexture2D(b,0),T.copyTexSubImage2D(T.TEXTURE_2D,Q,0,0,Se,Le,j,pe),q.unbindTexture()};let jd=T.createFramebuffer(),qd=T.createFramebuffer();this.copyTextureToTexture=function(b,X,Q=null,ee=null,j=0,pe=null){pe===null&&(j!==0?(ws("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=j,j=0):pe=0);let Se,Le,Re,Ge,He,ke,Qe,ot,vt,ut=b.isCompressedTexture?b.mipmaps[pe]:b.image;if(Q!==null)Se=Q.max.x-Q.min.x,Le=Q.max.y-Q.min.y,Re=Q.isBox3?Q.max.z-Q.min.z:1,Ge=Q.min.x,He=Q.min.y,ke=Q.isBox3?Q.min.z:0;else{let ln=Math.pow(2,-j);Se=Math.floor(ut.width*ln),Le=Math.floor(ut.height*ln),b.isDataArrayTexture?Re=ut.depth:b.isData3DTexture?Re=Math.floor(ut.depth*ln):Re=1,Ge=0,He=0,ke=0}ee!==null?(Qe=ee.x,ot=ee.y,vt=ee.z):(Qe=0,ot=0,vt=0);let lt=De.convert(X.format),ze=De.convert(X.type),mt;X.isData3DTexture?(fe.setTexture3D(X,0),mt=T.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(fe.setTexture2DArray(X,0),mt=T.TEXTURE_2D_ARRAY):(fe.setTexture2D(X,0),mt=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,X.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,X.unpackAlignment);let tt=T.getParameter(T.UNPACK_ROW_LENGTH),Kt=T.getParameter(T.UNPACK_IMAGE_HEIGHT),ts=T.getParameter(T.UNPACK_SKIP_PIXELS),Qt=T.getParameter(T.UNPACK_SKIP_ROWS),$s=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,ut.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ut.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Ge),T.pixelStorei(T.UNPACK_SKIP_ROWS,He),T.pixelStorei(T.UNPACK_SKIP_IMAGES,ke);let gt=b.isDataArrayTexture||b.isData3DTexture,cn=X.isDataArrayTexture||X.isData3DTexture;if(b.isDepthTexture){let ln=W.get(b),zt=W.get(X),Xt=W.get(ln.__renderTarget),dc=W.get(zt.__renderTarget);q.bindFramebuffer(T.READ_FRAMEBUFFER,Xt.__webglFramebuffer),q.bindFramebuffer(T.DRAW_FRAMEBUFFER,dc.__webglFramebuffer);for(let Ci=0;Ci<Re;Ci++)gt&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,W.get(b).__webglTexture,j,ke+Ci),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,W.get(X).__webglTexture,pe,vt+Ci)),T.blitFramebuffer(Ge,He,Se,Le,Qe,ot,Se,Le,T.DEPTH_BUFFER_BIT,T.NEAREST);q.bindFramebuffer(T.READ_FRAMEBUFFER,null),q.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(j!==0||b.isRenderTargetTexture||W.has(b)){let ln=W.get(b),zt=W.get(X);q.bindFramebuffer(T.READ_FRAMEBUFFER,jd),q.bindFramebuffer(T.DRAW_FRAMEBUFFER,qd);for(let Xt=0;Xt<Re;Xt++)gt?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ln.__webglTexture,j,ke+Xt):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,ln.__webglTexture,j),cn?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,zt.__webglTexture,pe,vt+Xt):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,zt.__webglTexture,pe),j!==0?T.blitFramebuffer(Ge,He,Se,Le,Qe,ot,Se,Le,T.COLOR_BUFFER_BIT,T.NEAREST):cn?T.copyTexSubImage3D(mt,pe,Qe,ot,vt+Xt,Ge,He,Se,Le):T.copyTexSubImage2D(mt,pe,Qe,ot,Ge,He,Se,Le);q.bindFramebuffer(T.READ_FRAMEBUFFER,null),q.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else cn?b.isDataTexture||b.isData3DTexture?T.texSubImage3D(mt,pe,Qe,ot,vt,Se,Le,Re,lt,ze,ut.data):X.isCompressedArrayTexture?T.compressedTexSubImage3D(mt,pe,Qe,ot,vt,Se,Le,Re,lt,ut.data):T.texSubImage3D(mt,pe,Qe,ot,vt,Se,Le,Re,lt,ze,ut):b.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,pe,Qe,ot,Se,Le,lt,ze,ut.data):b.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,pe,Qe,ot,ut.width,ut.height,lt,ut.data):T.texSubImage2D(T.TEXTURE_2D,pe,Qe,ot,Se,Le,lt,ze,ut);T.pixelStorei(T.UNPACK_ROW_LENGTH,tt),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Kt),T.pixelStorei(T.UNPACK_SKIP_PIXELS,ts),T.pixelStorei(T.UNPACK_SKIP_ROWS,Qt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,$s),pe===0&&X.generateMipmaps&&T.generateMipmap(mt),q.unbindTexture()},this.initRenderTarget=function(b){W.get(b).__webglFramebuffer===void 0&&fe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?fe.setTextureCube(b,0):b.isData3DTexture?fe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?fe.setTexture2DArray(b,0):fe.setTexture2D(b,0),q.unbindTexture()},this.resetState=function(){A=0,L=0,U=null,q.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}});function Y1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Z1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function J1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(cd),this.state=ct.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function K1(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case xi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ct.DOLLY;break;case xi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ct.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ct.ROTATE}break;case xi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ct.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ct.PAN}break;default:this.state=ct.NONE}this.state!==ct.NONE&&this.dispatchEvent(zl)}function Q1(i){switch(this.state){case ct.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ct.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ct.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function e2(i){this.enabled===!1||this.enableZoom===!1||this.state!==ct.NONE||(i.preventDefault(),this.dispatchEvent(zl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(cd))}function t2(i){this.enabled!==!1&&this._handleKeyDown(i)}function n2(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case wi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ct.TOUCH_ROTATE;break;case wi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ct.TOUCH_PAN;break;default:this.state=ct.NONE}break;case 2:switch(this.touches.TWO){case wi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ct.TOUCH_DOLLY_PAN;break;case wi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ct.TOUCH_DOLLY_ROTATE;break;default:this.state=ct.NONE}break;default:this.state=ct.NONE}this.state!==ct.NONE&&this.dispatchEvent(zl)}function i2(i){switch(this._trackPointer(i),this.state){case ct.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ct.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ct.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ct.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ct.NONE}}function s2(i){this.enabled!==!1&&i.preventDefault()}function r2(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function a2(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ad,zl,cd,ec,od,q1,Rt,Yt,ct,kl,tc,ld=ea(()=>{Bl();ad={type:"change"},zl={type:"start"},cd={type:"end"},ec=new gi,od=new fn,q1=Math.cos(70*Fs.DEG2RAD),Rt=new N,Yt=2*Math.PI,ct={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},kl=1e-6,tc=class extends Br{constructor(e,t=null){super(e,t),this.state=ct.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:xi.ROTATE,MIDDLE:xi.DOLLY,RIGHT:xi.PAN},this.touches={ONE:wi.ROTATE,TWO:wi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new gn,this._lastTargetPosition=new N,this._quat=new gn().setFromUnitVectors(e.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ei,this._sphericalDelta=new ei,this._scale=1,this._panOffset=new N,this._rotateStart=new _e,this._rotateEnd=new _e,this._rotateDelta=new _e,this._panStart=new _e,this._panEnd=new _e,this._panDelta=new _e,this._dollyStart=new _e,this._dollyEnd=new _e,this._dollyDelta=new _e,this._dollyDirection=new N,this._mouse=new _e,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Z1.bind(this),this._onPointerDown=Y1.bind(this),this._onPointerUp=J1.bind(this),this._onContextMenu=s2.bind(this),this._onMouseWheel=e2.bind(this),this._onKeyDown=t2.bind(this),this._onTouchStart=n2.bind(this),this._onTouchMove=i2.bind(this),this._onMouseDown=K1.bind(this),this._onMouseMove=Q1.bind(this),this._interceptControlDown=r2.bind(this),this._interceptControlUp=a2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ad),this.update(),this.state=ct.NONE}update(e=null){let t=this.object.position;Rt.copy(t).sub(this.target),Rt.applyQuaternion(this._quat),this._spherical.setFromVector3(Rt),this.autoRotate&&this.state===ct.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Yt:n>Math.PI&&(n-=Yt),s<-Math.PI?s+=Yt:s>Math.PI&&(s-=Yt),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Rt.setFromSpherical(this._spherical),Rt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Rt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Rt.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new N(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new N(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Rt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ec.origin.copy(this.object.position),ec.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ec.direction))<q1?this.object.lookAt(this.target):(od.setFromNormalAndCoplanarPoint(this.object.up,this.target),ec.intersectPlane(od,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>kl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>kl||this._lastTargetPosition.distanceToSquared(this.target)>kl?(this.dispatchEvent(ad),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Yt/60*this.autoRotateSpeed*e:Yt/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Rt.setFromMatrixColumn(t,0),Rt.multiplyScalar(-e),this._panOffset.add(Rt)}_panUp(e,t){this.screenSpacePanning===!0?Rt.setFromMatrixColumn(t,1):(Rt.setFromMatrixColumn(t,0),Rt.crossVectors(this.object.up,Rt)),Rt.multiplyScalar(e),this._panOffset.add(Rt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Rt.copy(s).sub(this.target);let r=Rt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Yt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Yt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Yt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Yt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Yt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Yt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Yt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Yt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new _e,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});var _d={};Zd(_d,{mountRig:()=>g2});function l2(i,e){let t=[],n=[],s=[];for(let a=0;a<e;a++){let o=Vl/e;for(let c=0;c<=10;c++)for(let l=0;l<=6;l++){let h=c/10,u=l/6,d=i*(.229+.768*h-.015*h*h*Math.pow(u,3)),f=(a+(.86-.16*h)*u-.85*h*h+.11*h)*o,_=i*(.24*(u-.5)+.048*Math.sin(u*qe)-.02*h),x=t.length/3;t.push(d*Math.cos(f),d*Math.sin(f),_),n.push(h,u),c<10&&l<6&&s.push(x,x+7,x+8,x,x+8,x+1)}}let r=new Dt;return r.setAttribute("position",new nt(t,3)),r.setAttribute("uv",new nt(n,2)),r.setIndex(s),r.computeVertexNormals(),r}function h2(i,e=4343634,t=53){let n=new Pr({color:i,specular:e,shininess:t});return n.onBeforeCompile=s=>{s.vertexShader=`varying vec3 metalP;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 metalP=position;`),s.fragmentShader=`varying vec3 metalP;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
     vec3 eye=normalize(vViewPosition);
     vec3 ray=reflect(-eye,normal);
     float grazing=pow(1.-abs(dot(normal,eye)),3.);
     float top=exp(-14.*abs(dot(ray,vec3(.23,.87,-.14))-.55));
     float right=exp(-22.*abs(dot(ray,vec3(.73,-.28,-.17))+.54));
     float grain=fract(sin(dot(floor(metalP*2.),vec3(4.68,7.16,9.32)))*123.543);
     float satin=.91+.09*grain;
     float profile=(top+right)*.6+grazing*.35;
     outgoingLight=outgoingLight*satin+specular*profile*vec3(.68,.78,1.)+.0021*grain;
     #include <opaque_fragment>
   `)},n}function u2(){let i=Ki(256,128,(e,t,n)=>{e.fillStyle="#090b11",e.fillRect(0,0,t,n),e.fillStyle="#303748",e.fillRect(0,12,t,33);let s=(r,a,o,c,l)=>{e.fillStyle=l,e.fillRect(r,a,o,c)};s(2,45,34,36,"#cadcf8"),s(115,8,99,21,"#96b3e4"),s(87,18,14,70,"#fbf8f3"),s(54,44,4,59,"#f3feff"),s(175,26,5,64,"#7ea4dc"),s(186,33,40,17,"#d4edff"),s(0,88,256,14,"#262a36"),s(213,68,32,2,"#a1bce3")});return i.mapping=Ps,i}function nc(i,e=.46,t=.6){let n=new Ir({color:i,roughness:e,metalness:t,envMapIntensity:1.32});return n.onBeforeCompile=s=>{s.vertexShader=`varying vec3 brushedP;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 brushedP=position;`),s.fragmentShader=`varying vec3 brushedP;
`+s.fragmentShader.replace("#include <roughnessmap_fragment>",`
     #include <roughnessmap_fragment>
     float line=dot(brushedP,vec3(.115,2.,2.01));
     float grain=fract(sin(floor(line)*11.05)*123.57);
     roughnessFactor=clamp(roughnessFactor+.086*(grain-.5),.21,.9);
   `)},n}function p2(i,e,t,n){if(!n)return new Kn(i,e,t);let s=new Kn(i,e,t,3,3,3),r=s.attributes.position,a=s.attributes.normal,o=new Mi(i*.5,e*.5,t*.5);n=Math.min(n,i*.48,e*.48,t*.48);let c=new Mi,l=new Mi,h=new Mi;for(let u=0;u<r.count;u++){c.fromBufferAttribute(r,u),h.fromBufferAttribute(a,u);for(let d of["x","y","z"]){let f=Math.abs(c[d])>o[d]*.9,_=Math.sign(c[d]);l[d]=(o[d]-n)*_,h[d]=f?_+h[d]*.54:0}h.normalize(),c.copy(l).addScaledVector(h,n),r.setXYZ(u,c.x,c.y,c.z),a.setXYZ(u,h.x,h.y,h.z)}return s.computeBoundingSphere(),s}function gd(i){let e=new Map;for(let t of i.children.slice()){if(!t.isMesh){gd(t);continue}t.material.transparent||t.material.map||(e.has(t.material)||e.set(t.material,[]),e.get(t.material).push(t))}for(let[t,n]of e){if(n.length<2)continue;let s=[],r=[],a=[],o=[];for(let l of n){l.updateMatrix();let h=l.geometry.applyMatrix4(l.matrix),u=s.length/3;for(let[d,f]of[["position",s],["normal",r],["uv",a]])for(let _ of h.attributes[d].array)f.push(_);if(h.index)for(let d of h.index.array)o.push(d+u);else for(let d=0;d<h.attributes.position.count;d++)o.push(d+u);i.remove(l),h.dispose()}let c=new Dt;for(let[l,h,u]of[["position",s,3],["normal",r,3],["uv",a,2]])c.setAttribute(l,new nt(h,u));c.setIndex(o),i.add(new Ht(c,t))}}function Ji(i,e,t=0,n=0,s=0){return e.position.set(t,n,s),i.add(e),e}function Zt(i,...e){return Ji(i,new qn,...e)}function At(i,e,t,...n){return Ji(i,new Ht(e,t),...n)}function K(i,e,t,n,s,r,a,o,c=0){return At(i,p2(s,r,a,c),o,e,t,n)}function it(i,e,t,n,s,r,a,o=40){let c=At(i,new vn(s,s,r,o),a,e,t,n);return c.rotation.x=qe/2,c}function Cn(i,e,t,n,s,r,a){return At(i,new zi(s,r),a,e,t,n)}function kn(i,e,t,n){let s=new Ts(e.map(r=>new Mi(...r)));return At(i,new Cr(s,Math.max(15,e.length*7),t,10,!1),n)}function Ki(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new gr(n);return s.colorSpace=Vt,s.anisotropy=4,s}function fd(i){let e=new Set;i.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&e.add(t.material)});for(let t of e)t.map&&t.map.dispose(),t.dispose();i.removeFromParent()}function f2(i,e,t){let n=e.parts,s={},r={},a=Zt(i),o=h2,c=o(11613494),l=o(2454969),h=o(1514018),u=o(461072,2106165),d=o(1842725),f=o(3422019),_=o(9476521,13292513,66),x=o(5396584,10137544,58),m=o(13225430),p=o(15067375),E=o(8949401),S=o(11573604,16770231),v=nc(2566450,.5,.43),R=nc(3750980,.38,.65),A=nc(13882844,.53,.31),L=nc(8884379,.38,.78),U=St(n.case),w=U?A:v,M=U?m:R,D=U?E:h,P=U?f:u;function F(I,B,q,H,W=0,fe=0,Ee=0){let Me=Zt(a,B,q,H);return s[I]=Me,Me.userData.key=I,r[I]={at:Me.position.clone(),to:new Mi(W,fe,Ee)},Me}function O(I,B=0,q=!0,H=!1,W=!1){return new qt({uniforms:{...t,phase:{value:B},style:{value:H?1:0},power:q?t.power:{value:0}},transparent:W,depthWrite:!W,blending:W?zr:Jn,vertexShader:hd,fragmentShader:I})}let Z=O(Gl,0),J=O(Gl,1.95),se=new Map;function Y(I,B,q,H,W,fe,Ee,Me="#e7eef9",y="",g=800){let C=[W,fe,Ee,Me,y,g].join();if(!se.has(C)){let G=Ki(Math.round(rn(W/fe*128,128,1024)),128,(z,le,$)=>{y&&(z.fillStyle=y,z.fillRect(0,0,le,$)),z.fillStyle=Me,z.textAlign="center",z.textBaseline="middle",z.font=g+" 100px Arial, sans-serif",z.fillText(Ee,le/2,$*.54,le*.97)});se.set(C,new En({map:G,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}))}let V=Cn(I,B,q,H,W,fe,se.get(C));return V.renderOrder=1,V}function oe(I,B,q,H,W=1.9){it(I,B,q,H,W,.95,x,10),it(I,B,q,H+.48,W*.62,.16,u,6)}let ue=[];function ce(I,B,q,H,W,fe,Ee,Me){let y=O(c2,fe,H,W);y.vertexShader=o2,y.side=xn;let g=At(I,l2(B*.86,Ee),y,0,0,q);ue.push(g),it(I,0,0,q,B*.243,B*.273,W?m:d,36);let C=q+.14*B;it(I,0,0,C,B*.221,.7,W?p:h,36),At(I,new Qn(B*.222,.56,6,40),x,0,0,C),Me&&!/COOLER/.test(Me)&&Y(I,0,0,C+.56,B*.331,B*.091,Me,W?"#51607a":"#b7b9c0")}function Ce(I,B,q,H,W,fe,Ee,Me,y,g){let C=Zt(I,B,q,H);C.rotation.set(fe,Ee,0);let V=n[I.userData.key]?.brand?.toUpperCase()||"",G=y?A:v,z=y?p:f;K(C,0,0,-5,W*2,W*2,12,G,4);for(let $ of[-1,1])K(C,0,$*(W-2.4),3,W*1.91,4.6,16,G,1.2),K(C,$*(W-2.4),0,3,4.6,W*1.91,16,G,1.2);let le=At(C,new vn(W*.933,W*.933,12,52,1,!0),G,0,0,7.1);le.rotation.x=qe/2,it(C,0,0,1.1,W*.946,.85,u,56);for(let $ of[-1,1])for(let ne of[-1,1])K(C,W*.867*$,W*.867*ne,6,W*.24,W*.24,12,z,1.5),K(C,W*.748*$,W*.748*ne,6,W*.14,W*.41,10,G,1).rotation.z=$*ne*qe*.25,oe(C,W*.865*$,W*.865*ne,12,W*.042);if(At(C,new Qn(W*.938,2.3,8,56),G,0,0,12.9),At(C,new Qn(W*.896,Me?1.6:1,8,64),Me?O(ud,g):x,0,0,13.3),ce(C,W,9.9,Me,y,g,V==="MSI"?7:9,V),!te&&I===we&&B>0){let $=Zt(C,0,0,0);$.rotation.y=qe,it($,0,0,11.35,W*.94,.4,u),At($,new Qn(W*.91,1.6,7,60),Me?O(ud,g):x,0,0,16),ce($,W,19,Me,y,g,9,V)}if(Me){let $=Cn(C,0,0,23,W*3.47,W*3.47,O(pd,g,!0,y,!0));if($.renderOrder=3,$.userData.pass=!0,I.userData.key==="fan"){let ne=O(Gl,g);for(let ve of[-1,1])K(C,0,W*ve,-3,W*1.18,1,1.2,ne)}}}function Ve(I,B,q,H,W,fe,Ee=0,Me=0,y=5,g=!1){let C=new En({map:Ki(256,256,G=>{G.fillStyle="#ffffff",G.fillRect(0,0,256,256),G.fillStyle="#090b12",g&&(G.globalCompositeOperation="destination-out");for(let z=-1;z<17;z++)for(let le=-1;le<17;le++)G.beginPath(),G.arc((z+le%2*.5)*16,16*le,6.2,0,Vl),G.fill()}),color:U?11976137:3750979});g&&(C.transparent=!0,C.depthWrite=!1,C.opacity=.59),C.map.wrapS=C.map.wrapT=Fi,C.map.repeat.set(W/(16*y),fe/(16*y));let V=Cn(I,B,q,H,W,fe,C);return g&&(V.renderOrder=4),V.rotation.set(Me,Ee,0,"YXZ"),V}let we=F("case",0,0,0,-110,0,-130),Je=Zt(we),te=n.case?.panoramic!==!1,re=n.case?.fans??3,Te=/^xr/i.test(n.case?.id),Be=/^air100/.test(n.case?.id),Pe=String(n.case?.id||"").startsWith("king"),Ke=String(n.case?.id||"").startsWith("ap201"),bt=new qt({vertexShader:hd,fragmentShader:d2,transparent:!0,depthWrite:!1});function T(I,B,q,H,W,fe=0){let Ee=Cn(Je,I,B,q,H,W,bt);Ee.rotation.y=fe,Ee.renderOrder=5,Ee.userData.pass=!0}if(n.case){K(we,0,23,0,433,23,230,w,3),K(we,0,442,0,433,17,230,w,2),K(we,0,452,0,431,3,228,M,1),K(we,0,434,0,431,4,227,P),Ve(we,-22,453.7,18,373,163,0,-qe/2,4),K(we,0,232,-111,430,402,7,w,2),K(we,-211,232,0,9,402,229,M,1),K(we,-71,233,-90,270,390,3,D),K(we,-208,232,111,13,400,7,w),K(we,212,232,-94,9,401,42,D),K(we,0,104,2,419,8,208,D,1),K(we,te?0:-16,70,96,te?417:385,72,15,D,1);for(let H of[-1,1])for(let W of[-1,1])K(we,H*162,10,W*86,61,16,32,M,4),K(we,H*162,2,W*86,52,4,28,u,1);if(Te){K(we,0,69,105,414,69,1.5,U?E:u);for(let H=0;H<14;H++)K(we,0,37+H*4.81,106,415,2.25,3,U?p:R);K(we,-127,67,106,103,61,1.1,U?m:d);for(let H=0;H<12;H++)K(we,-128,40+H*4.81,107,103,1.45,1.5,U?E:h);K(we,211,68,0,5,72,212,w,1),Y(we,214,48,46,66,10,(n.case.brand||"").toUpperCase(),U?"#414346":"#cfced4").rotation.y=qe/2}else Be||(Ve(we,67,67,104,234,54,0,0,4),te&&Ve(we,212,68,6,192,62,qe/2,0,4));Ve(we,140,265,-115,126,298,qe);let I=Zt(we,-215.8,0,0);if(I.rotation.y=-qe/2,Ve(I,2,418,.4,193,24),re){it(I,34,323,0,58,1,u),Cn(I,34,323,.62,115,115,O(dd,1.6,yt(n.case),U));for(let H=0;H<4;H++)K(I,34,323,1.6,111,2.7,1,M).rotation.z=(.25+H)*qe/4;Ve(I,34,323,2.35,122,123,0,0,5,!0)}else Ve(I,34,323,1,117,119);for(let H of[-1,1])for(let W of[-1,1])oe(I,34+H*54,323+W*54,2.7,2.8);if(K(I,-61,319,1.1,57,150,2,P),n.mb){K(I,-61,319,2.45,53,146,2,U?x:h),Y(I,-61,379,3.65,42,9,n.mb.brand||"I/O");for(let H=0;H<6;H++)for(let W=0;W<2;W++){let fe=-74+W*25,Ee=364-H*15;K(I,fe,Ee,4,17,9,2,E),K(I,fe,Ee,5.5,15.3,7.1,2,u),K(I,fe,Ee+1.1,6.55,12.2,2.3,.4,H<2?x:H<4?l:c)}for(let H=0;H<3;H++)it(I,-76+15*H,261,4,5.3,2,S,16),it(I,-76+15*H,261,5,3,2,u,14)}Ve(I,78,181,1,43,126);for(let H=0;H<6;H++)if(K(I,-19,228-H*20,2,143,17,1,P),oe(I,45,228-H*20,2.55,2.75),H===2&&n.gpu)for(let W=0;W<4;W++)K(I,-68+29*W,188,2.8,21,10,1.5,_),K(I,-68+29*W,188,3.9,17,7,1.5,u),K(I,-68+29*W,188,4.9,12,1,.5,S);else for(let W=0;W<16;W++)K(I,-84+W*7.4,228-H*20,2.5,4,9,1,D).rotation.z=-.32;if(n.psu){K(I,-3,66,1,158,73,2,h),Ve(I,-22,66,2.15,111,65),K(I,54,52,3,31,21,2,x,2),K(I,54,52,4,27,18,2,u,1);for(let H=0;H<3;H++)K(I,46+H*8,50+H%2*5,5,1.6,5,1,_);K(I,54,82,2.8,18,22,1.5,u),Y(I,54,82,3.9,13,10,"I  O")}for(let H of[-1,1])for(let W of[46,388])oe(I,H*102,W,2.1,4),oe(we,203*H,W,-115,2.9);let B=Zt(we,0,226,-115);B.rotation.y=qe;for(let H=0;H<3;H++)K(B,162+12*H,152,1,5,33,1,x).rotation.z=-.47;Te||Y(we,-145,69,104.1,87,11,(n.case.brand||"").toUpperCase(),U?"#313335":"#b4bbc5"),Ke&&(Ve(Je,0,234,116,419,387,0,0,3,!0).userData.pass=!0);for(let H of[-1,1])for(let W of[26,442])oe(we,H*203,W,115,2.8);let q=Zt(we,187,454,-5);q.rotation.x=-qe/2,it(q,0,-44,0,9,2,P),it(q,0,-44,1.2,7.5,.4,yt(n.case)?Z:x),it(q,0,-44,1.6,6,.5,D);for(let H=0;H<2;H++)K(q,0,H*14-18,0,15,7,2,P,1),K(q,0,H*14-18,1,11,2,1,x),it(q,0,H*12+18,0,3.4,1.8,P);if(K(q,0,51,0,9,4,2,u,1),T(0,233,115.7,431,397),te){if(Pe){T(216.1,233,5,156,397,qe/2),T(200.1,233,99.45,45.93,398,qe/4),Je.children.find(H=>H.position.z===115.7).scale.x=.928,Je.children.find(H=>H.position.z===115.7).position.x=-15.5,K(we,211,232,-58,2,398,19,w),K(we,212,232,-51,3,388,4,yt(n.case)?Z:x);for(let H=0;H<3;H++)Ce(we,-10+123*(H-1),121,32,59.5,-qe/2,0,yt(n.case),U,1.28*H)}else T(216.1,233,21,188,397,qe/2);K(we,214,233,-73,4,398,2,M),Pe||K(we,215,234,115,1,398,1,M)}else{K(we,209,234,-80,14,399,56,P),K(we,209,234,99,14,399,25,P);for(let H of[-1,1])K(we,209,234+H*187,16,14,22,151,P);Ve(we,218.5,231,15,154,363,qe/2,0,4,!0),K(we,200,233,110,31,402,10,M)}for(let H=0;H<6;H++)K(we,-205,134+H*18,13,2,14,144,P),K(we,-205,134+H*18,13,2.5,9,125,D);for(let H of[1,-1])K(we,0,H===1?436:32,115,429,1,.8,x);if(K(we,0,108.4,103,393,1.65,1.5,M),re&&Ce(we,-191,323,34,58,0,qe/2,yt(n.case),U,2),te)for(let H=0;H<Math.min(re-1,2);H++)Ce(we,131,344-H*121,-87,59.5,0,0,yt(n.case),U,H*1.1);else for(let H=0;H<Math.min(re-1,3);H++)Ce(we,190,re===2?238:353-H*121,16,59.5,0,qe/2,yt(n.case),U,H*1.1)}if(n.fan){let I=F("fan",0,0,0,74,-96,95),B=Math.min(3,n.fan.fans||1),q=Math.min(66,(n.fan.size||120)*.49);for(let H=0;H<B;H++){let W=H>1&&!te||Pe;Ce(I,W?-114+H*(q*2+1):(te?7:-28)+(H-(Math.min(te?3:2,B)-1)*.5)*(q*2+1),W?420:121,32,q,W?qe/2:-qe/2,0,yt(n.fan),St(n.fan),H*1.32+2.1)}}if(n.mb){let I=F("mb",0,0,0,-35,12,-30),B=St(n.mb),q=n.mb.form==="ITX"?182:242,H=n.mb.form==="ATX"?282:n.mb.form==="ITX"?175:244,W=-196+q*.5,fe=393-H*.5,Ee=B?m:f,Me=B?p:d;K(I,W,fe,-77,q,H,5,h);let y=Ki(1024,1024,(g,C,V)=>{g.fillStyle=B?"#555960":"#0e1018",g.fillRect(0,0,C,V),g.lineWidth=1.5,g.strokeStyle=B?"#93979c":"#2f3341";for(let G=0;G<208;G++){let z=Math.floor(G/8)*263%1024,le=Math.floor(G/8)*639%1024+G%8*4.5;g.beginPath(),g.moveTo(z,le),g.lineTo(z-87-G%8*2,le),g.lineTo(z-124-G%8*2,le+37),g.lineTo(z-124-G%8*2,le+91),g.lineTo(z-189-G%8*2,le+156),g.stroke(),g.fillStyle="#949494",g.fillRect(z,le,3,3)}for(let G=0;G<600;G++)g.fillStyle=["#505465","#080811","#434447","#918d77"][G%4],g.fillRect(G*617%1014,G*G*51%1023,4+G%9,3+G%7)});Cn(I,W,fe,-74,q,H,new En({map:y}));for(let g=0;g<3;g++)for(let C=0;C<3;C++)oe(I,W+(q*.5-7)*(g-1),fe+(H*.5-7)*(C-1),-73,3.9);K(I,-165,320,-51,48,114,43,Ee,4);for(let g=0;g<5;g++)K(I,-166,358-g*6,-28,44,3,7,Me,1).rotation.z=.24;if(Y(I,-165,303,-28.5,32,11,(n.mb.brand||"B850").toUpperCase(),B?"#15171a":"#cccfd8"),K(I,-91,373,-56,91,25,32,Ee,2),q>210){K(I,36,277,-68,15,58,12,u,2);for(let g=0;g<9;g++)K(I,12,381-g*7,-70,8,4.8,6,Me,.8);for(let g=0;g<6;g++)it(I,30-g*7,361,-69,2.86,11,L,12),it(I,30-g*7,361,-63,2.32,1,_,10);K(I,15,239,-69,36,15,9,u,1);for(let g=0;g<10;g++)K(I,0+g*3.2,239,-64,1,11,2,Me)}for(let g=0;g<16;g++)K(I,-131+g*5.4,373,-38,2,24,7,Me);for(let g=0;g<11;g++)it(I,-134+g*7.6,351,-66,3.1,17,_,10);K(I,-95,310,-67,64,65,13,u,2),K(I,-95,310,-59,57,55,4,_,2),K(I,-95,310,-56,44,44,2,S);for(let g=0;g<(n.mb.slots||4);g++){K(I,-43+g*11,310,-63,8,132,22,u,1);for(let C of[-1,1])K(I,-43+g*11,310+C*63,-51,7,9,5,E)}for(let g=0;g<(n.mb.form==="ITX"?1:2);g++)K(I,-103,226-g*51,-66,132,9,17,x,1),K(I,-103,226-g*51,-57,127,5,2,u);if(q>210){K(I,12,202,-66,52,61,14,Me,2);for(let g=0;g<7;g++)K(I,13,188+g*5,-58,41,2,2,Ee).rotation.z=.43}}if(n.cpu){let I=F("cpu",-95,310,-55,-53,87,101);K(I,0,0,0,44,44,3,o(1790533),2),K(I,0,0,3,37,37,4,m,1.4),Y(I,0,3,5.3,31,9,/intel|i[3579]-/i.test(n.cpu.name)?"intel":"RYZEN","#303742"),Y(I,0,-7,5.4,26,5,String(n.cpu.name||"").split(" ").find(B=>/[0-9]{3}/.test(B))||n.cpu.socket||"CPU","#343844")}if(n.ram){let I=F("ram",0,0,0,70,126,50),B=rn(n.ram.sticks||2,1,4);for(let q=0;q<B;q++){let H=-43+(n.mb?.slots===2||B>2?q:q*2+1)*11;K(I,H,310,-45,8,129,49,St(n.ram)?m:f,1.5),K(I,H,310,-19,7,119,7,yt(n.ram)?q%2?J:Z:x,2),K(I,H+4,310,-44,1,104,39,St(n.ram)?p:h,1);for(let W=0;W<9;W++)K(I,H+5,282+W*7,-36,1,2,26,St(n.ram)?E:f).rotation.x=.34;Y(I,H+5.2,310,-56,64,8,(n.ram.brand||"DDR")+"  "+(n.ram.gb||"")+" GB",St(n.ram)?"#3c3e42":"#c9cbdb").rotation.set(0,qe/2,qe/2,"YXZ");for(let W of[-1,1])K(I,H,310+W*60,-24,8.5,9,17,St(n.ram)?p:d,1)}}for(let I of["ssd","ssd2"])if(n[I]){let B=I==="ssd"?F("ssd",-98,245,-64,-190,-112,100):F("ssd2",-98,158,-65,-190,-74,141);K(B,0,0,0,87,21,4,u),K(B,0,0,4,77,18,4,f,2);for(let q=0;q<11;q++)K(B,22-q*5,0,6,2,16,2,h).rotation.z=.34;Y(B,4,0,7.2,66,9,(n[I].brand||"NVMe")+" "+(n[I].gb||"M.2")),oe(B,-39,0,4)}if(n.network){let I=F("network",-217,0,0,-162,42,-12);if(/3000e/.test(n.network.id)){K(I,65,147,-26,112,5,83,h),K(I,39,151,-31,41,6,50,o(9248278));for(let B=0;B<2;B++)kn(I,[[10,150,-43+B*40],[-16,150,-43+B*40],[-29,167,-48+B*49],[-39,251,-63+B*78]],3.8,u)}else K(I,-19,273,-45,41,17,10,d,2),/tx20/.test(n.network.id)&&kn(I,[[-28,273,-44],[-36,290,-44],[-37,388,-40]],4,h)}if(n.hdd){let I=F("hdd",110,65,0,140,-90,150);K(I,0,0,0,143,32,98,h,2),K(I,0,17,0,140,3,96,_,2),Y(I,0,0,49.5,100,13,(n.hdd.brand||"SATA")+"   HDD")}if(n.psu){let I=F("psu",-127,65,-3,-45,-150,-39);K(I,0,0,0,156,72,147,St(n.psu)?m:h,3),Ve(I,-78.3,0,0,121,61,-qe/2),Y(I,0,0,74,110,25,(n.psu.brand||"ATX")+(n.psu.watts?"  "+n.psu.watts+" W":""),St(n.psu)?"#33363f":"#fff"),K(I,163,212,-67,10,29,13,h,1);for(let B=0;B<7;B++)kn(I,[[73,0,-38],[100,B*3,-53],[120,45,-90],[160,181,-95],[189,224-B*3,-81],[173,228-B*3,-32],[166,221-B*3,-30],[163,221-B*3,-66]],2.15,U?m:u)}if(n.gpu){let I=F("gpu",-195,199,4,29,-21,286),B=rn(+n.gpu.length||294,145,385),q=St(n.gpu),H=q?A:R,W=q?p:L,fe=q?E:v,Ee=(n.gpu.chip||n.gpu.name||"GPU").toUpperCase(),Me=/RTX/.test(Ee)?"GEFORCE RTX":/GTX/.test(Ee)?"GEFORCE GTX":/RX/.test(Ee)?"RADEON RX":/ARC/.test(Ee)?"ARC":n.gpu.brand||"CUSTOM",y=rn(n.gpu.fans||3,1,3),g=+n.gpu.watts>340?61:+n.gpu.watts>240?53:y===1?38:44,C=/AERO/.test(n.gpu.name)?"AERO":n.gpu.brand?.toUpperCase()||"GPU";K(I,B/2,0,0,B-5,g-3,140,fe,8);for(let $=0;$<3;$++){let ne=-7+7*$;kn(I,[[B-12,ne,-50],[B+3.2,ne,-34],[B+3.2,ne,29],[B-12,ne,55]],2.55,q?E:x)}K(I,B-1,0,0,5,g-5,117,fe,1.8),K(I,B*.5,g*.5+1,70,B-12,1,4,u),K(I,B/2,g/2,0,B-2,3,142,H,1.5),K(I,B/2-13,g/2-4,-68,B-28,4,16,u),K(I,B/2,0,72,B-26,g-7,4,h,2),K(I,B/2,g/2-3,74,B-5,5,5,W,1.5),K(I,B/2,-g/2+3,74,B-7,4,5,H,1.5);for(let $=0;$<B-32;$+=2.7)K(I,15+$,-1,75,1.05,g-14,4,$%49<2.8?x:L);for(let $=0;$<2;$++)K(I,B/2,(-.5+$)*(g-22),77,B-24,1.5,1.6,x);for(let $=0;$<4;$++)for(let ne of[-1,1])oe(I,9+$*(B-20)/3,18*ne,74,1.3);let V=Zt(I,0,g/2+1.9,0);V.rotation.x=-qe/2;for(let $ of[-1,1])for(let ne of[-1,1])oe(V,68+24*$,20*ne,0,2.1);for(let $=0;$<8;$++)K(V,28+$*5,1,.25,2,98,.55,fe).rotation.z=-.26;K(V,68,0,.3,40,30,.75,fe,1),K(V,68,0,1,30,24,1,H,1),Y(V,Math.min(B*.53,141),-15,.7,Math.min(B*.27,100),26,C,q?"#626371":"#828ca5"),Y(V,Math.min(B*.53,141),-36,.8,Math.min(B*.265,83),10,(n.gpu.chip||"VGA")+"  "+(n.gpu.gb||"")+"G",q?"#535663":"#a8b2c7");for(let $=0;$<7;$++)K(I,B-.4,0,-52+17*$,1.7,g-17,9,h,1);let G=rn(B*.236,32,86);K(V,B-G*.5-8,0,.75,G,116,1.2,u,2);for(let $=0;$<G-4;$+=2.6)K(V,B-G-7+$,0,1.32,1.2,112,.55,x);for(let $=0;$<4;$++)K(V,B-G*.5-8,-40+$*27,1.4,G+2,4.7,1.4,H,.45).rotation.z=-.16;for(let $=0;$<3;$++)K(V,B-G-28+$*4,0,1.3,1.7,97,.7,W).rotation.z=.26;let z=rn(B*.48,70,163);K(I,z/2+8,1,77,z,28,4,H,3);for(let $=0;$<4;$++)K(I,z+4-$*4,1,79.4,1.7,22,.85,fe).rotation.z=-.32;Y(I,z/2,1,79.24,z-27,16,Me,q?"#252836":"#e4e7fb");let le=Math.max(21,Math.min(83,B-z-55));K(I,B-11-le*.5,-2,77,le,27,5,fe,3),Y(I,B-11-le*.5,-2,79.65,le-6,14,C,q?"#212432":"#c8cde3"),yt(n.gpu)&&(K(I,B-11-le*.5,14,78,le-6,3,3,Z,1),K(I,B-12-le*.5,-17,78,le-12,1.7,3,fe,1));for(let $=0;$<4;$++)oe(I,11+($%2?B-23:0),$<2?16:-16,77,1.5);for(let $=0;$<y;$++){let ne=Math.min(56,(B/y-4)/2),ve=Zt(I,($+.5)*B/y,-g/2,3);ve.rotation.x=qe/2,it(ve,0,0,0,ne,3,u),ce(ve,ne,8.2,!1,q,0,11,C)}for(let $=0;$<8;$++){let ne=z+22+$*3.5;kn(I,[[ne,19,63],[ne,17,85],[ne+2,6,94],[ne-2,-35,96],[ne-9,-56,99],[ne-16,-70,98],[ne-22,-98,98]],1.57,q?p:h)}K(I,z+34,17,75,33,13,17,u,2);for(let $=0;$<2;$++)K(I,z+34-$*4,7-$*40,95,32,3,4,H,1)}if(n.cooler){let I=F("cooler",0,0,0,24,151,155),B=St(n.cooler),q=yt(n.cooler),H=B?A:v,W=B?p:R,fe=q?Z:x;if(n.cooler.type==="air"){let Ee=rn(+n.cooler.height||148,85,165),Me=Ee>140?116:90;K(I,-92,311,Ee/2-51,63,Me,Ee-14,W,3);for(let y=0;y<Me;y+=2.35)K(I,-92,311-Me/2+y,Ee/2-51,67,1.05,Ee-18,L);for(let y=0;y<4;y++)for(let g of[-1,1]){let C=-113+y*13;kn(I,[[C,310,-49],[C,310+g*30,-53],[C,310+g*42,-43],[C,310+g*42,Ee-59]],3,L)}K(I,-92,311,Ee-56,67,Me,9,/Cooler Master/i.test(n.cooler.name)?L:H,3),/Cooler Master/i.test(n.cooler.name)||(Y(I,-92,311,Ee-51,84,12,n.cooler.brand||"AIR",B?"#202936":"#dfe6f3").rotation.z=qe/2);for(let y=0;y<4;y++)for(let g of[-1,1])it(I,-112+y*13,311+g*(Me/2-9),Ee-50,3.8,6,/Cooler Master/i.test(n.cooler.name)?_:x,16);Ce(I,-45,311,Ee/2-44,Me/2,0,qe/2,q,B,.5)}else{let Ee=rn(Math.round((n.cooler.size||360)/120),1,3),Me=Ee*120,y=Me-188;K(I,Me/2-187,423,29,Me+18,22,126,H,3),K(I,Me/2-187,423,93,Me+12,13,2,W,1);for(let C=0;C<Me-6;C+=3.5)K(I,-185+C,423,94,1.6,9,1.25,H);for(let C=0;C<2;C++)K(I,Me/2-187,417+C*12,94,Me+11,1.8,1.35,L);Y(I,Me*.5-187,423,95,55,8,n.cooler.brand||"",B?"#363849":"#adadb8");for(let C=0;C<Ee;C++)Ce(I,-128+120*C,400,29,59,qe/2,0,q,B,1.8*C),oe(I,-179+120*C,423,95);if(/TUF/i.test(n.cooler.name)&&!/lcd/i.test(n.cooler.name)){K(I,-95,310,-25,84,84,49,H,11),K(I,-95,310,-4,85,85,21,W,8.5),K(I,-95,310,6,81,81,17,H,7.5),K(I,-95,310,10.4,74,74,10,u,4.5);let C=[[[-25,19],[-12,14],[-12,-9],[-25,-2]],[[-8,12],[0,8],[8,12],[8,-13],[0,-17],[-8,-13]],[[12,14],[25,19],[25,9],[12,4]],[[12,1],[21,5],[21,-4],[12,-9]]].map(z=>new Es(z.map(([le,$])=>new _e(le,$)))),V=new Rr(C),G=V.attributes.uv;for(let z=0;z<G.count;z++)G.setXY(z,G.getX(z)/48+.5,G.getY(z)/36+.5);if(At(I,V,fe,-95,310,15.85),q){let z=Cn(I,-95,310,16,77,68,O(pd,1,!0,B,!0));z.userData.pass=!0}}else{it(I,-95,310,-24,41,49,H);for(let C=0;C<8;C++)it(I,-95,310,-37+C*4.6,42,1.55,C===0?L:W);for(let C of[-1,1])for(let V of[-1,1]){let G=-95+C*31,z=310+V*31;it(I,G,z,-40,6,17,x,8),oe(I,G,z,-31,3.8)}if(it(I,-95,310,6,43,12,W),it(I,-95,310,12,39,5,fe),it(I,-95,310,16,36,4,u),At(I,new Qn(33,.83,8,68),q?J:f,-95,310,18.3),/LCD/i.test(n.cooler.name)){let C=O(dd,1.2,q,B);Cn(I,-95,310,18.5,58,58,C),it(I,-95,310,19,19,1,u),Y(I,-95,310,19.6,30,11,n.cooler.brand||"","#fafbff")}else Y(I,-95,313,18.8,49,16,n.cooler.brand||"","#fafbff")}for(let C of[-1,1]){let V=C*10,G=y+11,z=[[-95+V,280,-6],[-95+V,256,11],[-66+V,255+V/2,50],[-3+V*1.3,249+V*.6,80+V],[Math.max(54,G-46)+V*.7,301+V,84+V],[G+10,353,59+V],[G+3,402,40+V],[G,414,40+V]],le=Ki(128,128,ne=>{ne.fillStyle=B?"#a3a9b6":"#101117",ne.fillRect(0,0,128,128),ne.strokeStyle=B?"#eceff2":"#3a3e48",ne.lineWidth=3;for(let ve=-16;ve<32;ve++)ne.beginPath(),ne.moveTo(ve*8,0),ne.lineTo(ve*8+128,128),ne.stroke(),ne.beginPath(),ne.moveTo(ve*8+128,0),ne.lineTo(ve*8,128),ne.stroke()});le.wrapS=le.wrapT=Fi,le.repeat.set(12,1);let $=o(16777215,3159100,15);$.map=le,kn(I,z,6.55,$);for(let ne=0;ne<3;ne++)At(I,new vn(8.1,8.1,5,22),ne===1?x:H,-95+V,276-ne*5,-6+ne*3).rotation.x=-.54}}}let Ae=0;if(e.desk&&!e.explode&&(n.monitor||n.keyboard||n.audio||n.mouse)){let Me=function(y,g,C,V){let G=Cn(a,y,3.45,g,C,V,Ee);G.rotation.x=-qe/2,G.userData.pass=!0},I=!!(n.monitor||n.keyboard),B=I?-596:-376,q=/bs2x|耳麥|耳機/i.test(n.audio?.id+" "+n.audio?.info),H=q&&(n.monitor||n.keyboard),W=H?1160:I?965:548,fe=I?422:292,Ee=new En({map:Ki(128,128,y=>{let g=y.createRadialGradient(64,64,14,64,64,64);g.addColorStop(0,"rgba(0,0,0,.94)"),g.addColorStop(.6,"rgba(0,0,0,.6)"),g.addColorStop(1,"rgba(0,0,0,0)"),y.fillStyle=g,y.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1});if(Me(0,15,536,352),Ae=W+241,K(a,-Ae/2+241,0,(fe-159)/2,Ae,4,fe+159,x,1.9),K(a,-Ae/2+241,2,(fe-159)/2,Ae-3,2,fe+156,u,1),n.monitor){let y=St(n.monitor)?p:d,g=parseFloat(n.monitor.info)||27,C=rn(g,20,29)*22.14,V=C*9/16,G=F("monitor",B,0,-50);G.rotation.y=.05,Me(B,-28,436,287),K(G,0,10,0,232,14,193,y,6),K(G,0,146,-44,54,275,33,y,7),K(G,0,285,-21,133,133,31,y,7),K(G,0,280,0,C+16,V+24,29,y,5),K(G,0,283,14,C+5,V+6,4,u,2),Cn(G,0,283,16.2,C,V,O(Gs+`
       void main(){
        vec2 p=(v-.5)*vec2(1.7,1.);
        float r=length(p),a=atan(p.y,p.x);
        vec3 css=vec3(.026,.043,.106);
        vec3 tint=led(a+r*.71);
        vec3 lum=mix(vec3(.1,.28,.81),tint,.61);
        for(int j=0;j<6;j++){
          float k=float(j)/6.;
          float t=abs(.94*p.y-.19*sin(p.x*4.3+1.2+k*3.)-.27*cos(p.x*3.14)-.33*k+.28);
          css+=lum*(.034/(.077+t)+.21*exp(-177.*t));
        }
        gl_FragColor=vec4(css*(.27+smoothstep(.09,.66,r)),1.);
       }`)),Y(G,0,277-V*.5,16,52,11,n.monitor.brand||"",St(n.monitor)?"#232738":"#e5ecff"),Y(G,0,332,-16,133,36,n.monitor.brand||"").rotation.y=qe}if(n.keyboard){let y=n.keyboard,g=/k380/.test(y.id),C=St(y)?p:f,V=/k120/.test(y.id)?22:/falchion|k380/.test(y.id)?15:/azothw?$/.test(y.id)?20:18,G=g||/falchion/.test(y.id),z=G?5:6,le=F("keyboard",B-(n.mouse?53:0),3,300),$=V*19+14,ne=G?9:15;Me(le.position.x,300,$*1.53,228),K(le,0,ne/2,0,$,ne,z*19+19,St(y)?m:d,5),K(le,0,ne,0,$-7,2,z*19+12,yt(y)?Z:u,1);for(let ve=0;ve<z;ve++)for(let he=0;he<V;he++){let ye=(ve-(z-1)*.5)*19,Oe=he===4&&ve===z-1,De=(he-(V-1)*.5)*19+(Oe?47.5:0),xe=ve===0&&(he===0||g&&he<3)?g?S:x:C;g&&!Oe?At(le,new vn(8.5,8.9,5,16),xe,De,ne+3,ye):K(le,De,ne+(G?3:6),ye,Oe?112:17.5,G?6:12,17.5,xe,1.75),K(le,De,ne+(G?6.14:12.15),ye,Oe?16:4,.32,1.8,St(y)?E:m),Oe&&(he+=5)}}if(n.mouse){let y=n.mouse,g=St(y)?p:f,C=F("mouse",B+(I?242:n.audio?88:0),3,I?298:192);At(C,new Cs(1,36,20,0,Vl,0,qe/2),g,0,7,0).scale.set(33,34,60),Me(C.position.x,C.position.z,125,189),At(C,new vn(1,1,6,36),h,0,3,0).scale.set(30,1,57),At(C,new vn(1,1,3,36),yt(y)?Z:d,0,6,0).scale.set(33,1,60),kn(C,[[0,8,-60],[0,28,-48],[0,39,-23],[0,41,0]],1,u),At(C,new vn(9,9,7,24),d,0,37,-26).rotation.z=qe/2,Y(C,0,37,30,13,11,y.brand==="Logitech"?"G":"R",St(y)?"#343349":"#eef4ff").rotation.x=-1.25}if(n.audio){let y=n.audio,g=St(y)?p:f;if(q){let C=F("audio",H?-1046:B-(n.mouse?39:0),3,89);C.rotation.y=-.42,Me(C.position.x,89,231,193),K(C,0,5,0,130,10,110,d,4),K(C,0,133,-18,12,253,12,x,5),K(C,0,259,0,48,9,75,f,4);let V=[[-80,113,0],[-80,214,0],[-48,257,0],[0,270,0],[48,257,0],[80,214,0],[80,113,0]];for(let G of[-10,0,10])kn(C,V.map(([z,le])=>[z,le,G]),8,g);for(let G of[-1,1]){let z=Zt(C,G*71,120,0);z.rotation.y=G*qe/2,it(z,0,0,0,46,26,g),it(z,0,0,-26,44,22,u),it(z,0,0,14,36,3,x),it(z,0,0,16,34,3,g)}kn(C,[[-84,110,24],[-81,74,81],[-27,70,108]],3,h),K(C,-27,71,108,28,12,12,u,5)}else{let C=F("audio",B,3,112);for(let V of[-1,1]){let G=Zt(C,(I?245:77)*V,0,0);G.rotation.y=-V*.28,Me(C.position.x+G.position.x,112,152,163),At(G,new vn(41,41,9,36),yt(y)?J:x,0,6,0),At(G,new Cs(58,28,18),g,0,55,0).scale.y=.89;let z=Zt(G,0,55,0);z.rotation.x=-.48,it(z,0,0,48,38,9,h),it(z,0,0,53,32,7,S),it(z,0,0,57,13,3,d)}}}}return gd(a),{rig:a,parts:s,fly:r,windows:Je,deskWidth:Ae,rotors:ue}}function g2(i,e={}){let t={...m2,...e},n=new Ko({alpha:!0,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});n.setClearColor(0,0);let s=n.domElement;Object.assign(s.style,{display:"block",width:"100%",height:"100%",cursor:"grab",outlineOffset:"-3px"}),s.setAttribute("aria-label","3D \u4E3B\u6A5F\u6A21\u578B\uFF0C\u62D6\u66F3\u65CB\u8F49\u3001\u96D9\u6307\u7E2E\u653E\uFF0C\u9EDE\u9078\u96F6\u4EF6\u67E5\u770B\u898F\u683C"),s.setAttribute("role","img"),i.appendChild(s);let r=new fr,a=new Lt(23,1,4,22e3);r.environment=u2();let o=new tc(a,s);o.enableDamping=!0,o.dampingFactor=.13,o.enablePan=!1,o.rotateSpeed=.72,o.zoomSpeed=.75,o.minPolarAngle=.22,o.maxPolarAngle=2.42,o.autoRotateSpeed=.85;let c={time:{value:0},run:{value:0},power:{value:1},scheme:{value:3},light:{value:new je(1,1,1)}},l=(T,Ae,I,B,q)=>Ji(r,new Nr(B,q),T,Ae,I);Ji(r,new Lr(15397375,8621487,.71));let h=l(218,614,670,16579327,2.48);h.target=Zt(r,-26,253,0),h.castShadow=!0,h.shadow.radius=2.5,h.shadow.mapSize.set(768,768),Object.assign(h.shadow.camera,{left:-371,right:371,top:360,bottom:-360,near:180,far:1360}),h.shadow.camera.updateProjectionMatrix(),h.shadow.normalBias=1.06,h.shadow.bias=-25e-5,n.shadowMap.enabled=!0,n.shadowMap.type=kr,n.shadowMap.autoUpdate=!1,l(-3,1,2,12571135,.59),l(-1,2,-4,12571647,1.68),l(3,1,-2,11783164,.88);let u=Ji(r,new Vi(7638783,1,408,2),103,311,57),d=Ji(r,new Vi(10845951,1,342,2),-150,264,70),f=Ji(r,new Vi(6138623,1,295,2),66,178,77),_=Ki(256,256,T=>{let Ae=T.createRadialGradient(128,128,12,128,128,128);Ae.addColorStop(0,"rgba(0,0,5,.94)"),Ae.addColorStop(.56,"rgba(0,0,6,.62)"),Ae.addColorStop(1,"rgba(0,0,4,0)"),T.fillStyle=Ae,T.fillRect(0,0,256,256)}),x=Cn(r,0,-1,0,820,523,new En({map:_,transparent:!0,depthWrite:!1}));x.rotation.x=-qe/2,x.userData.pass=!0;let m=new Or(new Un,9293055);m.material.transparent=!0,m.material.opacity=.7,m.visible=!1,r.add(m);let p,E,S=!0,v=!1,R=0,A=3,L=0,U=0,w=+!!t.explode,M=0,D=null,P=null,F=!1,O=!1,Z=matchMedia("(prefers-reduced-motion: reduce)"),J=new Mi(0,208,0);function se(){let T=/^#[\da-f]{6}$/i.test(t.color)?t.color:"#8589ff";c.light.value.set(T).convertLinearToSRGB(),c.scheme.value={static:0,rainbow:1,breath:2,aurora:3}[t.mode]??0;let Ae=Object.values(t.parts).some(yt);if(c.power.value=t.mode==="off"||!Ae?0:rn(+t.intensity||0,0,1),t.mode==="aurora")u.color.set(6846207),d.color.set(12540927),f.color.set(3122431);else for(let I of[u,d,f])I.color.set(T)}function Y(T={}){Object.assign(t,T);let Ae=JSON.stringify([t.parts,t.desk&&!t.explode]);if(!p||E!==Ae){let I=p?.deskWidth||0;if(p&&fd(p.rig),p=f2(r,t,c),E=Ae,p.rig.traverse(B=>{if(!B.isMesh||B.material.transparent||B.material.isShaderMaterial)return;B.receiveShadow=!0;let q=B.parent;for(;q&&q!==p.rig&&!q.userData.key;)q=q.parent;B.castShadow=q?.userData.key!=="case"&&B.material.type!=="MeshBasicMaterial"}),n.shadowMap.needsUpdate=!0,I!==p.deskWidth){let B=p.deskWidth;J.set(B?241-B*.5:0,B?184:208,B?104:0),O=!1,ue(),ce("iso",!1)}}P=t.focus,"spin"in T&&(O=!1),"glass"in T&&(F=!1),se(),te()}function oe(){let T=Math.tan(a.fov*qe/360);return p.deskWidth?Math.max(392,(p.deskWidth*.512+66)/a.aspect)/T+195:Math.max(281,259/a.aspect)/T+129}function ue(){let T=i.clientWidth,Ae=i.clientHeight;!T||!Ae||(n.setPixelRatio(rn(Math.min(1450/Math.max(T,Ae),window.devicePixelRatio||1),.8,2)),n.setSize(T,Ae,!1),a.aspect=T/Ae,a.updateProjectionMatrix(),M=oe(),o.minDistance=M*.345,o.maxDistance=M*2.65,a.position.length()?O||a.position.sub(o.target).setLength(M*(1+.59*w)).add(o.target):ce("iso",!1),te())}function ce(T="iso",Ae=!0){let[I,B]=p.deskWidth&&["iso","reset"].includes(T)?[.24,.42]:md[T]||md.iso;F=T==="inside";let q=J.clone();F&&q.set(-44,245,0);let H=new Mi().setFromSphericalCoords((F?Math.max(o.minDistance,1080):M)*(1+.59*w),qe/2-B,I);D={end:H,to:q},(!Ae||Z.matches)&&(o.target.copy(q),a.position.copy(H).add(q),o.update(),D=null),te()}function Ce(T){O=!1,ce(T)}function Ve(T){O=!0,D=null;let Ae=rn(a.position.distanceTo(o.target)*Math.exp(-T*.16),o.minDistance,o.maxDistance);a.position.sub(o.target).setLength(Ae).add(o.target),te()}function we(T){let Ae=Z.matches?1:1-Math.exp(-T*9),I=w;if(w=Fs.lerp(w,+!!t.explode,Ae),Math.abs(w-+!!t.explode)<.001&&(w=+!!t.explode),I!==w){n.shadowMap.needsUpdate=!0;let q=(1+.59*w)/(1+.59*I);a.position.sub(o.target).multiplyScalar(q).add(o.target),D&&D.end.multiplyScalar(q),A=3}if(D){let q=a.position.clone().sub(o.target),H=new ei().setFromVector3(q),W=new ei().setFromVector3(D.end),fe=W.theta-H.theta;H.theta+=Math.atan2(Math.sin(fe),Math.cos(fe))*Ae,H.radius+=(W.radius-H.radius)*Ae,H.phi+=(W.phi-H.phi)*Ae,o.target.lerp(D.to,Ae),a.position.setFromSpherical(H).add(o.target),a.position.distanceTo(D.end.clone().add(D.to))<.45&&(D=null),A=3}p.windows.visible=!!t.glass&&!F&&w<.045,x.visible=!p.deskWidth,x.material.opacity=1-w;for(let[q,H]of Object.entries(p.parts)){let W=p.fly[q];H.position.copy(W.at).addScaledVector(W.to,w)}let B=p.parts[P];m.visible=!!B&&P!=="case",m.visible&&(m.box.makeEmpty(),B.updateMatrixWorld(!0),B.traverse(q=>{!q.isMesh||q.userData.pass||(q.geometry.boundingBox||q.geometry.computeBoundingBox(),m.box.union(q.geometry.boundingBox.clone().applyMatrix4(q.matrixWorld)))}),m.box.expandByScalar(2))}function Je(T){if(R=0,v||!S||!M)return;let Ae=rn((T-L)/1e3,.001,.06),I=!Z.matches,B=t.mode==="rainbow"||t.mode==="breath",q=t.spin&&!D&&!O;if(A<1&&!q&&Ae<.037){te(!1);return}if(L=T,U+=Ae,c.time.value=U,I){c.run.value=U*.815;for(let fe of p.rotors)fe.rotation.z=c.run.value}let W=+Object.entries(t.parts).some(([fe,Ee])=>["case","cooler","gpu","ram","fan"].includes(fe)&&yt(Ee))*c.power.value*(t.mode==="breath"?.58+.42*Math.cos(U*2.2):1);if(t.mode==="rainbow")for(let[fe,Ee]of[u,d,f].entries())Ee.color.setHSL((U*.145+.2*fe)%1,.88,.67);u.intensity=(yt(t.parts.case)?22200:4400)*W,d.intensity=(yt(t.parts.cooler)||yt(t.parts.ram)?14200:2300)*W,f.intensity=(yt(t.parts.fan)||yt(t.parts.gpu)?11500:3200)*W,we(Ae),o.autoRotate=q,o.update(Ae),n.render(r,a),A--,(A>0||q||B||I)&&te(!1)}function te(T=!0){T&&(A=3),!R&&S&&!v&&(R=requestAnimationFrame(Je))}let re=new ResizeObserver(ue);re.observe(i);let Te=new IntersectionObserver(([T])=>{S=T.isIntersecting,S&&te()});Te.observe(i);let Be=null;function Pe(T){if(T.type==="pointerdown")Be={x:T.clientX,y:T.clientY,id:T.pointerId},s.style.cursor="grabbing";else{if(s.style.cursor="grab",T.type==="pointerup"&&T.pointerId===Be?.id&&Math.hypot(T.clientX-Be.x,T.clientY-Be.y)<5&&typeof t.onSelect=="function"){let Ae=s.getBoundingClientRect(),I=new Fr;I.setFromCamera({x:(T.clientX-Ae.left)/Ae.width*2-1,y:1-(T.clientY-Ae.top)/Ae.height*2},a);for(let B of I.intersectObject(p.rig,!0)){if(B.object.userData.pass)continue;let q=B.object;for(;q&&!q.userData.key;)q=q.parent;if(q?.userData.key){t.onSelect(q.userData.key);break}}}Be=null}}o.addEventListener("change",()=>te()),o.addEventListener("start",()=>{O=!0,D=null,te()});for(let T of["pointerdown","pointerup","pointercancel"])s.addEventListener(T,Pe);function Ke(){return n.render(r,a),s.toDataURL("image/png")}function bt(){if(!v){v=!0,cancelAnimationFrame(R),re.disconnect(),Te.disconnect();for(let T of["pointerdown","pointerup","pointercancel"])s.removeEventListener(T,Pe);o.dispose(),r.environment.dispose(),h.shadow.dispose(),fd(r),n.dispose(),n.forceContextLoss(),s.remove()}}return Y(),ue(),{update:Y,zoom:Ve,view:Ce,capture:Ke,dispose:bt}}var qe,Vl,Mi,rn,St,yt,hd,Gs,o2,c2,ud,dd,Gl,pd,d2,md,m2,vd=ea(()=>{Bl();ld();qe=Math.PI,Vl=qe*2,Mi=N,rn=Fs.clamp,St=i=>/white|白/i.test((i?.color||"")+" "+(i?.name||"")),yt=i=>!!(i&&(i.rgb??/rgb|led|幻彩/i.test(i.name))),hd=`
varying vec2 v;
void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,Gs=`
uniform vec3 light;
uniform float time, power, run, phase;
uniform int scheme;
varying vec2 v;
const float TAU=6.283185307;
vec3 hue(vec3 c,float t){
 vec3 k=vec3(.57735027);
 float a=cos(t), b=sin(t);
 return max(vec3(0.),c*a+cross(k,c)*b+k*dot(k,c)*(1.-a));
}
vec3 led(float a){
 float t=phase+a;
 vec3 c=light;
 if(scheme==1)c=hue(vec3(.95,.39,.61),t+time*.91);
 if(scheme==3)c=mix(vec3(.08,.69,1.),vec3(1.,.25,.95),.5+.5*sin(t));
 float pulse=scheme==2?.58+.42*cos(time*2.2):1.;
 return min(vec3(1.),c)*pulse*power;
}`,o2=`
 varying vec2 v;
 varying vec3 local, normalToEye;
 void main(){
   v=uv;
   local=position;
   normalToEye=normalize(normalMatrix*normal);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,c2=Gs+`
 uniform float style;
 varying vec3 local, normalToEye;
 void main(){
   vec3 n=normalize(normalToEye);
   vec3 lit=led(atan(local.y,local.x)+run);
   float r=v.x, side=v.y;
   float facing=.26+.67*abs(dot(n,normalize(vec3(.36,.82,.52))));
   float shine=pow(abs(dot(n,normalize(vec3(.31,.23,.92)))),22.);
   float bevel=1.-smoothstep(.0,.042,min(side,1.-side));
   float relief=.54+.46*smoothstep(.0,.31,side);
   vec3 lacquer=mix(vec3(.11,.13,.16),vec3(.57,.59,.61),style)*facing;
   vec3 diffusion=lit*(.52+.52*r*r+.20*exp(-6.*r))*(.63+.56*facing)*(1.-style*.23);
   vec3 color=(lacquer+diffusion)*relief+vec3(.19*shine+.08*bevel);
   gl_FragColor=vec4(color,1.);
 }`,ud=Gs+`
 void main(){
   vec3 c=led(v.x*TAU);
   float band=.61+.61*pow(abs(cos(6.283185*v.y)),1.6);
   gl_FragColor=vec4(.11+c*band*1.1+length(c)*.14,1.);
 }`;dd=Gs+`
// Wind-swept blades and frosted acrylic diffuser. Rotor, frame, and guards live in separate planes.
uniform float style;
void main(){
 vec2 p=v*2.-1.;
 float r=length(p);
 if(r>1.)discard;
 float a=atan(p.y,p.x);
 vec3 c=led(a);
 float b=fract((a+.56*r-.08*sin(5.*r)-run)*9./TAU);
 float edge=1.-smoothstep(.005,.02,b);
 float blade=smoothstep(.015,.04,b)*(1.-smoothstep(.78,.82,b+.07*r));
 float shine=.45+.55*pow(cos(a+.38),2.);
 float rad=.28+.57*r*r+.28*exp(-8.*abs(r-.27));
 float brush=.92+.08*sin(r*180.);
 vec3 rgb=mix(vec3(.014,.023,.046),vec3(.042,.047,.065),style);
 rgb+=vec3(.135+.46*style)*blade*shine*(.68+.32*b);
 rgb+=vec3(.3)*edge*shine;
 rgb+=c*(.19+(.38+shine*.55)*blade*(.52+.58*b))*rad*brush;
 rgb+=c*edge*.7*rad;
 float rim=exp(-13.*abs(r-.877));
 rgb+=c*(rim*.95+.17*exp(-17.*abs(r-.235)));
 rgb+=vec3(.93,.96,1.)*dot(c,vec3(.12,.19,.08))*rim*rim;
 if(r>.828) {
   float l=1.-smoothstep(.015,.041,abs(r-.886));
   vec3 wall=mix(vec3(.047,.052,.076),vec3(.69,.71,.76),style);
   rgb=wall*(.49+.36*shine)+vec3(.21)*l+c*(l*.94+rim*.8);
   rgb+=vec3(1.)*length(c)*.49*pow(rim,2.);
   rgb+=vec3(.24)*exp(-260.*abs(r-.964));
 }
 if(r<.245){
   rgb=mix(vec3(.074,.083,.1),vec3(.75,.78,.84),style)*(.28+shine);
   rgb+=.085*sin(a*3.)*vec3(1.)+.035*vec3(sin(r*500.));
   rgb+=c*(.4*exp(-180.*abs(r-.208))+1.25*exp(-500.*abs(r-.216)));
 }
 gl_FragColor=vec4(rgb,1.);
}`,Gl=Gs+`
void main(){
 vec3 c=led(v.x*3.+v.y*.55);
 gl_FragColor=vec4(.108+c*(.95+.21*cos(v.y*3.))+vec3(length(c)*.05),1.);
}`,pd=Gs+`
void main(){
 vec2 p=v*2.-1.;
 float r=length(p);
 if(r>1.)discard;
 vec3 col=led(atan(p.y,p.x));
 float m=exp(-10.*abs(r-.448))*.32+pow(1.-r,2.)*.25;
 gl_FragColor=vec4(col,m);
}`,d2=`
varying vec2 v;
void main(){
 float x=v.x-.44*v.y;
 float k=.25+.55*smoothstep(.06,.95,v.y);
 float gloss=exp(-9.*abs(x+.23))+.52*exp(-33.*abs(x+.16))+.24*exp(-25.*abs(x-.81));
 float edge=1.-smoothstep(0.,.008,min(min(v.x,v.y),min(1.-v.x,1.-v.y)));
 gl_FragColor=vec4(vec3(.65,.79,1.)*k,.023+.207*gloss+.41*edge);
}`;md={iso:[.61,.24],side:[0,.016],front:[qe/2,.045],back:[-qe/2,.055],inside:[-.18,.12],reset:[.61,.24]},m2={mode:"aurora",color:"#8b88ff",intensity:.9,parts:{},explode:!1,glass:!0,spin:!1,focus:null,hero:!1,desk:!1}});var ih={cpu:[{id:"7500f",name:"AMD Ryzen 5 7500F MPK",brand:"AMD",price:4590,info:"AM5 \xB7 6 \u6838 12 \u7DD2 \xB7 \u9700\u7368\u986F \xB7 \u4EFB\u642D\u50F9",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,socket:"AM5",cores:6,threads:12,watts:88,igpu:!1,term:"\u4EFB\u642D\u50F9"},{id:"7700",name:"AMD Ryzen 7 7700 MPK",brand:"AMD",price:6840,info:"AM5 \xB7 8 \u6838 16 \u7DD2 \xB7 \u542B\u5167\u986F \xB7 \u4EFB\u642D\u50F9",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,socket:"AM5",cores:8,threads:16,watts:88,igpu:!0,term:"\u4EFB\u642D\u50F9"},{id:"7800x3d",name:"AMD Ryzen 7 7800X3D",brand:"AMD",price:10290,info:"AM5 \xB7 8 \u6838 16 \u7DD2 \xB7 \u542B\u5167\u986F",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,socket:"AM5",cores:8,threads:16,watts:162,igpu:!0},{id:"8400f",name:"AMD Ryzen 5 8400F",brand:"AMD",price:4450,info:"AM5 \xB7 6 \u6838 12 \u7DD2 \xB7 \u9700\u7368\u986F",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,socket:"AM5",cores:6,threads:12,watts:88,igpu:!1},{id:"8600g",name:"AMD Ryzen 5 8600G",brand:"AMD",price:6550,info:"AM5 \xB7 6 \u6838 12 \u7DD2 \xB7 \u542B\u5167\u986F",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,socket:"AM5",cores:6,threads:12,watts:88,igpu:!0},{id:"9600x",name:"AMD Ryzen 5 9600X",brand:"AMD",price:7250,info:"AM5 \xB7 6 \u6838 12 \u7DD2 \xB7 \u542B\u5167\u986F \xB7 \u4EFB\u642D\u50F9",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,socket:"AM5",cores:6,threads:12,watts:88,igpu:!0,term:"\u4EFB\u642D\u50F9"},{id:"9700x",name:"AMD Ryzen 7 9700X",brand:"AMD",price:10350,info:"AM5 \xB7 8 \u6838 16 \u7DD2 \xB7 \u542B\u5167\u986F \xB7 \u4EFB\u642D\u50F9",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,socket:"AM5",cores:8,threads:16,watts:88,igpu:!0,term:"\u4EFB\u642D\u50F9"},{id:"9900x",name:"AMD Ryzen 9 9900X",brand:"AMD",price:14450,info:"AM5 \xB7 12 \u6838 24 \u7DD2 \xB7 \u542B\u5167\u986F",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,socket:"AM5",cores:12,threads:24,watts:162,igpu:!0},{id:"9950x",name:"AMD Ryzen 9 9950X",brand:"AMD",price:20350,info:"AM5 \xB7 16 \u6838 32 \u7DD2 \xB7 \u542B\u5167\u986F",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,socket:"AM5",cores:16,threads:32,watts:230,igpu:!0},{id:"9800x3d",name:"AMD Ryzen 7 9800X3D",brand:"AMD",price:14950,info:"AM5 \xB7 8 \u6838 16 \u7DD2 \xB7 \u542B\u5167\u986F \xB7 \u4EFB\u642D\u50F9",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,socket:"AM5",cores:8,threads:16,watts:162,igpu:!0,term:"\u4EFB\u642D\u50F9"},{id:"9850x3d",name:"AMD Ryzen 7 9850X3D",brand:"AMD",price:17050,info:"AM5 \xB7 8 \u6838 16 \u7DD2 \xB7 \u542B\u5167\u986F",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,socket:"AM5",cores:8,threads:16,watts:162,igpu:!0},{id:"9900x3d",name:"AMD Ryzen 9 9900X3D",brand:"AMD",price:20450,info:"AM5 \xB7 12 \u6838 24 \u7DD2 \xB7 \u542B\u5167\u986F",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,socket:"AM5",cores:12,threads:24,watts:162,igpu:!0},{id:"9950x3d",name:"AMD Ryzen 9 9950X3D",brand:"AMD",price:23950,info:"AM5 \xB7 16 \u6838 32 \u7DD2 \xB7 \u542B\u5167\u986F",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,socket:"AM5",cores:16,threads:32,watts:230,igpu:!0},{id:"5600x",name:"AMD Ryzen 5 5600X MPK",brand:"AMD",price:3990,info:"AM4 \xB7 6 \u6838 12 \u7DD2 \xB7 \u9700\u7368\u986F",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,socket:"AM4",cores:6,threads:12,watts:88,igpu:!1},{id:"5800x3d",name:"AMD Ryzen 7 5800X3D",brand:"AMD",price:11790,info:"AM4 \xB7 8 \u6838 16 \u7DD2 \xB7 \u9700\u7368\u986F",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,socket:"AM4",cores:8,threads:16,watts:142,igpu:!1},{id:"12400",name:"Intel Core i5-12400",brand:"Intel",price:5580,info:"LGA1700 \xB7 6 \u6838 12 \u7DD2 \xB7 \u542B\u5167\u986F",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,socket:"LGA1700",cores:6,threads:12,watts:117,igpu:!0},{id:"14100",name:"Intel Core i3-14100",brand:"Intel",price:4080,info:"LGA1700 \xB7 4 \u6838 8 \u7DD2 \xB7 \u542B\u5167\u986F",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,socket:"LGA1700",cores:4,threads:8,watts:110,igpu:!0},{id:"14400f",name:"Intel Core i5-14400F",brand:"Intel",price:4990,info:"LGA1700 \xB7 10 \u6838 16 \u7DD2 \xB7 \u9700\u7368\u986F",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,socket:"LGA1700",cores:10,threads:16,watts:148,igpu:!1},{id:"14400",name:"Intel Core i5-14400",brand:"Intel",price:5990,info:"LGA1700 \xB7 10 \u6838 16 \u7DD2 \xB7 \u542B\u5167\u986F",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,socket:"LGA1700",cores:10,threads:16,watts:148,igpu:!0},{id:"14700",name:"Intel Core i7-14700",brand:"Intel",price:9999,info:"LGA1700 \xB7 20 \u6838 28 \u7DD2 \xB7 \u542B\u5167\u986F",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,socket:"LGA1700",cores:20,threads:28,watts:219,igpu:!0},{id:"225f",name:"Intel Core Ultra 5 225F",brand:"Intel",price:4500,info:"LGA1851 \xB7 10 \u6838 10 \u7DD2 \xB7 \u9700\u7368\u986F",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,socket:"LGA1851",cores:10,threads:10,watts:121,igpu:!1},{id:"225",name:"Intel Core Ultra 5 225",brand:"Intel",price:5600,info:"LGA1851 \xB7 10 \u6838 10 \u7DD2 \xB7 \u542B\u5167\u986F",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,socket:"LGA1851",cores:10,threads:10,watts:121,igpu:!0},{id:"250k",name:"Intel Core Ultra 5 250K Plus",brand:"Intel",price:7150,info:"LGA1851 \xB7 18 \u6838 18 \u7DD2 \xB7 \u542B\u5167\u986F",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,socket:"LGA1851",cores:18,threads:18,watts:159,igpu:!0},{id:"270k",name:"Intel Core Ultra 7 270K Plus",brand:"Intel",price:11400,info:"LGA1851 \xB7 24 \u6838 24 \u7DD2 \xB7 \u542B\u5167\u986F",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,socket:"LGA1851",cores:24,threads:24,watts:250,igpu:!0},{id:"285k",name:"Intel Core Ultra 9 285K",brand:"Intel",price:21500,info:"LGA1851 \xB7 24 \u6838 24 \u7DD2 \xB7 \u542B\u5167\u986F",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,socket:"LGA1851",cores:24,threads:24,watts:250,igpu:!0}],mb:[{id:"b650",name:"ASRock B650M Pro RS",brand:"ASRock",price:3390,info:"AM5 \xB7 mATX \xB7 DDR5 \xD74 \xB7 M.2 \xD73",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!1,socket:"AM5",ddr:5,form:"mATX",m2:3,slots:4},{id:"b650g",name:"MSI B650M GAMING PLUS WIFI",brand:"MSI",price:4390,info:"AM5 \xB7 mATX \xB7 DDR5 \xD74 \xB7 M.2 \xD72",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,socket:"AM5",ddr:5,form:"mATX",m2:2,slots:4},{id:"b850",name:"ASUS TUF GAMING B850-PLUS WIFI",brand:"ASUS",price:7090,info:"AM5 \xB7 ATX \xB7 DDR5 \xD74 \xB7 M.2 \xD73",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,socket:"AM5",ddr:5,form:"ATX",m2:3,slots:4},{id:"b850ice",name:"GIGABYTE B850 AORUS ELITE WIFI7 ICE",brand:"GIGABYTE",price:7490,info:"AM5 \xB7 ATX \xB7 DDR5 \xD74 \xB7 M.2 \xD73 \xB7 \u512A\u60E0\u81F312/31",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!1,socket:"AM5",ddr:5,form:"ATX",m2:3,slots:4,term:"\u512A\u60E0\u81F312/31"},{id:"b850i",name:"MSI MPG B850I EDGE TI WIFI",brand:"MSI",price:8590,info:"AM5 \xB7 ITX \xB7 DDR5 \xD72 \xB7 M.2 \xD72 \xB7 \u4EFB\u642D\u512A\u60E012/27\u6B62",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!1,socket:"AM5",ddr:5,form:"ITX",m2:2,slots:2,term:"\u4EFB\u642D\u512A\u60E012/27\u6B62"},{id:"x870e",name:"MSI MAG X870E TOMAHAWK WIFI",brand:"MSI",price:11600,info:"AM5 \xB7 ATX \xB7 DDR5 \xD74 \xB7 M.2 \xD74",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,socket:"AM5",ddr:5,form:"ATX",m2:4,slots:4},{id:"b550",name:"MSI B550M PRO-VDH WIFI",brand:"MSI",price:3390,info:"AM4 \xB7 mATX \xB7 DDR4 \xD74 \xB7 M.2 \xD72",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,socket:"AM4",ddr:4,form:"mATX",m2:2,slots:4},{id:"b760",name:"ASUS PRIME B760M-A WIFI-CSM",brand:"ASUS",price:3490,info:"LGA1700 \xB7 mATX \xB7 DDR5 \xD74 \xB7 M.2 \xD72",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!1,socket:"LGA1700",ddr:5,form:"mATX",m2:2,slots:4},{id:"b760d4",name:"ASUS PRIME B760M-A WIFI D4-CSM",brand:"ASUS",price:4290,info:"LGA1700 \xB7 mATX \xB7 DDR4 \xD74 \xB7 M.2 \xD72",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!1,socket:"LGA1700",ddr:4,form:"mATX",m2:2,slots:4},{id:"b760e",name:"MSI PRO B760M-E DDR4",brand:"MSI",price:2690,info:"LGA1700 \xB7 mATX \xB7 DDR4 \xD72 \xB7 M.2 \xD71",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,socket:"LGA1700",ddr:4,form:"mATX",m2:1,slots:2},{id:"b760m",name:"MSI PRO B760M-A WIFI",brand:"MSI",price:3760,info:"LGA1700 \xB7 mATX \xB7 DDR5 \xD74 \xB7 M.2 \xD72",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,socket:"LGA1700",ddr:5,form:"mATX",m2:2,slots:4},{id:"b860",name:"MSI MAG B860M MORTAR WIFI",brand:"MSI",price:6690,info:"LGA1851 \xB7 mATX \xB7 DDR5 \xD74 \xB7 M.2 \xD73",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,socket:"LGA1851",ddr:5,form:"mATX",m2:3,slots:4},{id:"z890",name:"MSI MAG Z890 TOMAHAWK WIFI",brand:"MSI",price:9290,info:"LGA1851 \xB7 ATX \xB7 DDR5 \xD74 \xB7 M.2 \xD74",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,socket:"LGA1851",ddr:5,form:"ATX",m2:4,slots:4}],ram:[{id:"ram16",name:"XPG LANCER BLADE 16GB",brand:"XPG",price:8399,info:"DDR5-6000 \xB7 CL48 \xB7 16GB \xD71",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,gb:16,sticks:1,ddr:5},{id:"ram32",name:"XPG LANCER BLADE 32GB \u767D",brand:"XPG",price:15999,info:"DDR5-6000 \xB7 CL36 \xB7 16GB \xD72",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!1,gb:32,sticks:2,ddr:5},{id:"ram32rgb",name:"XPG LANCER BLADE RGB 32GB",brand:"XPG",price:18099,info:"DDR5-6000 \xB7 CL36 \xB7 16GB \xD72",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!0,gb:32,sticks:2,ddr:5},{id:"ram32w",name:"XPG LANCER BLADE RGB 32GB \u767D",brand:"XPG",price:18099,info:"DDR5-6000 \xB7 CL36 \xB7 16GB \xD72",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!0,gb:32,sticks:2,ddr:5},{id:"ram32cl30",name:"XPG LANCER RGB 32GB \u767D",brand:"XPG",price:19399,info:"DDR5-6000 \xB7 CL30 \xB7 16GB \xD72",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!0,gb:32,sticks:2,ddr:5},{id:"ram64rgb",name:"XPG LANCER BLADE RGB 64GB",brand:"XPG",price:38199,info:"DDR5-6000 \xB7 CL30 \xB7 32GB \xD72",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!0,gb:64,sticks:2,ddr:5},{id:"ram64w",name:"XPG LANCER BLADE RGB 64GB \u767D",brand:"XPG",price:38199,info:"DDR5-6000 \xB7 CL30 \xB7 32GB \xD72",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!0,gb:64,sticks:2,ddr:5},{id:"dw32",name:"Biwin Black Opal DW100 RGB 32GB",brand:"Biwin",price:15990,info:"DDR5-6000 \xB7 CL28 \xB7 16GB \xD72",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!0,gb:32,sticks:2,ddr:5},{id:"dw48",name:"Biwin Black Opal DW100 RGB 48GB",brand:"Biwin",price:21890,info:"DDR5-6000 \xB7 CL28 \xB7 24GB \xD72",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!0,gb:48,sticks:2,ddr:5},{id:"fury32",name:"Kingston FURY Beast 32GB",brand:"Kingston",price:19e3,info:"DDR5-6000 \xB7 CL30 \xB7 16GB \xD72",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,gb:32,sticks:2,ddr:5},{id:"fury64",name:"Kingston FURY Beast RGB 64GB",brand:"Kingston",price:42e3,info:"DDR5-6000 \xB7 CL30 \xB7 32GB \xD72",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!0,gb:64,sticks:2,ddr:5},{id:"veng32",name:"Corsair VENGEANCE 32GB",brand:"Corsair",price:18190,info:"DDR5-6000 \xB7 CL36 \xB7 16GB \xD72",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,gb:32,sticks:2,ddr:5},{id:"veng32rgb",name:"Corsair VENGEANCE RGB 32GB",brand:"Corsair",price:18390,info:"DDR5-6000 \xB7 CL36 \xB7 16GB \xD72",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!0,gb:32,sticks:2,ddr:5},{id:"veng128",name:"Corsair VENGEANCE 128GB",brand:"Corsair",price:88888,info:"DDR5-6000 \xB7 CL40 \xB7 64GB \xD72",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,gb:128,sticks:2,ddr:5},{id:"d4-8",name:"UMAX DDR4 8GB",brand:"UMAX",price:2190,info:"DDR4-3200 \xB7 CL16 \xB7 8GB \xD71",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,gb:8,sticks:1,ddr:4},{id:"d4-16",name:"TeamGroup ELITE 16GB",brand:"TeamGroup",price:3699,info:"DDR4-3200 \xB7 CL22 \xB7 16GB \xD71",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,gb:16,sticks:1,ddr:4},{id:"d4-dual",name:"UMAX DDR4 16GB",brand:"UMAX",price:4450,info:"DDR4-3200 \xB7 CL16 \xB7 8GB \xD72",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,gb:16,sticks:2,ddr:4},{id:"d4-32",name:"XPG GAMMIX D10 32GB",brand:"XPG",price:8299,info:"DDR4-3200 \xB7 CL16 \xB7 16GB \xD72",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,gb:32,sticks:2,ddr:4}],gpu:[{id:"rtx3050-6",name:"ASUS RTX 3050 DUAL OC 6GB",brand:"ASUS",price:9700,info:"2 \u98A8\u6247 \xB7 \u7D04 201 mm \xB7 \u96FB\u6E90\u5EFA\u8B70 450W+",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,chip:"RTX 3050",gb:6,watts:70,length:201,fans:2,minPsu:450},{id:"rtx3050",name:"GIGABYTE RTX 3050 WINDFORCE OC V2 8GB",brand:"GIGABYTE",price:11490,info:"2 \u98A8\u6247 \xB7 \u7D04 199 mm \xB7 \u96FB\u6E90\u5EFA\u8B70 450W+",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,chip:"RTX 3050",gb:8,watts:130,length:199,fans:2,minPsu:450},{id:"rtx5050",name:"MSI RTX 5050 SHADOW 2X OC 8GB",brand:"MSI",price:13590,info:"2 \u98A8\u6247 \xB7 \u7D04 197 mm \xB7 \u96FB\u6E90\u5EFA\u8B70 550W+",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,chip:"RTX 5050",gb:8,watts:130,length:197,fans:2,minPsu:550},{id:"rtx5050solo",name:"ZOTAC RTX 5050 SOLO 8GB",brand:"ZOTAC",price:13590,info:"1 \u98A8\u6247 \xB7 \u7D04 165 mm \xB7 \u96FB\u6E90\u5EFA\u8B70 550W+",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,chip:"RTX 5050",gb:8,watts:130,length:165,fans:1,minPsu:550},{id:"rtx5060",name:"GIGABYTE RTX 5060 WINDFORCE MAX OC 8GB",brand:"GIGABYTE",price:17490,info:"2 \u98A8\u6247 \xB7 \u7D04 199 mm \xB7 \u96FB\u6E90\u5EFA\u8B70 550W+",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,chip:"RTX 5060",gb:8,watts:145,length:199,fans:2,minPsu:550},{id:"rtx5060w",name:"MSI RTX 5060 VENTUS 2X OC WHITE 8GB",brand:"MSI",price:17990,info:"2 \u98A8\u6247 \xB7 \u7D04 197 mm \xB7 \u96FB\u6E90\u5EFA\u8B70 550W+",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!1,chip:"RTX 5060",gb:8,watts:145,length:197,fans:2,minPsu:550},{id:"rtx5060g",name:"MSI RTX 5060 GAMING TRIO OC 8GB",brand:"MSI",price:18590,info:"3 \u98A8\u6247 \xB7 \u7D04 300 mm \xB7 \u96FB\u6E90\u5EFA\u8B70 550W+ \xB7 \u4EFB\u642D\u512A\u60E0",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!0,chip:"RTX 5060",gb:8,watts:145,length:300,fans:3,minPsu:550,term:"\u4EFB\u642D\u512A\u60E0"},{id:"rtx5060solo",name:"ZOTAC RTX 5060 SOLO 8GB",brand:"ZOTAC",price:16990,info:"1 \u98A8\u6247 \xB7 \u7D04 165 mm \xB7 \u96FB\u6E90\u5EFA\u8B70 550W+",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,chip:"RTX 5060",gb:8,watts:145,length:165,fans:1,minPsu:550},{id:"rtx5060ti8",name:"GIGABYTE RTX 5060 Ti WINDFORCE OC 8GB",brand:"GIGABYTE",price:19990,info:"2 \u98A8\u6247 \xB7 \u7D04 208 mm \xB7 \u96FB\u6E90\u5EFA\u8B70 650W+",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,chip:"RTX 5060 Ti",gb:8,watts:180,length:208,fans:2,minPsu:650},{id:"rtx5060ti",name:"GIGABYTE RTX 5060 Ti WINDFORCE OC 16GB",brand:"GIGABYTE",price:28990,info:"2 \u98A8\u6247 \xB7 \u7D04 208 mm \xB7 \u96FB\u6E90\u5EFA\u8B70 650W+",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,chip:"RTX 5060 Ti",gb:16,watts:180,length:208,fans:2,minPsu:650},{id:"rtx5060tiw",name:"GIGABYTE RTX 5060 Ti EAGLE OC ICE 16GB",brand:"GIGABYTE",price:29990,info:"2 \u98A8\u6247 \xB7 \u7D04 215 mm \xB7 \u96FB\u6E90\u5EFA\u8B70 650W+",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!0,chip:"RTX 5060 Ti",gb:16,watts:180,length:215,fans:2,minPsu:650},{id:"rtx5070sff",name:"GIGABYTE RTX 5070 WINDFORCE OC SFF 12GB",brand:"GIGABYTE",price:31990,info:"3 \u98A8\u6247 \xB7 \u7D04 282 mm \xB7 \u96FB\u6E90\u5EFA\u8B70 750W+",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,chip:"RTX 5070",gb:12,watts:250,length:282,fans:3,minPsu:750},{id:"rtx5070",name:"GIGABYTE RTX 5070 GAMING OC 12GB",brand:"GIGABYTE",price:33990,info:"3 \u98A8\u6247 \xB7 \u7D04 327 mm \xB7 \u96FB\u6E90\u5EFA\u8B70 750W+ \xB7 \u4EFB\u642D\u512A\u60E0",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!0,chip:"RTX 5070",gb:12,watts:250,length:327,fans:3,minPsu:750,term:"\u4EFB\u642D\u512A\u60E0"},{id:"rtx5070w",name:"GIGABYTE RTX 5070 AERO OC 12GB",brand:"GIGABYTE",price:34990,info:"3 \u98A8\u6247 \xB7 \u7D04 324 mm \xB7 \u96FB\u6E90\u5EFA\u8B70 750W+",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!0,chip:"RTX 5070",gb:12,watts:250,length:324,fans:3,minPsu:750},{id:"rtx5070s",name:"MSI RTX 5070 SHADOW 2X OC 12GB",brand:"MSI",price:30990,info:"2 \u98A8\u6247 \xB7 \u7D04 231 mm \xB7 \u96FB\u6E90\u5EFA\u8B70 650W+",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,chip:"RTX 5070",gb:12,watts:250,length:231,fans:2,minPsu:650},{id:"rtx5070g",name:"MSI RTX 5070 GAMING TRIO OC 12GB",brand:"MSI",price:34990,info:"3 \u98A8\u6247 \xB7 \u7D04 338 mm \xB7 \u96FB\u6E90\u5EFA\u8B70 650W+",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!0,chip:"RTX 5070",gb:12,watts:250,length:338,fans:3,minPsu:650},{id:"rtx5070x3",name:"INNO3D RTX 5070 iCHILL X3 12GB",brand:"INNO3D",price:32888,info:"3 \u98A8\u6247 \xB7 \u7D04 334 mm \xB7 \u96FB\u6E90\u5EFA\u8B70 650W+",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!0,chip:"RTX 5070",gb:12,watts:250,length:334,fans:3,minPsu:650},{id:"rtx5070ti",name:"GIGABYTE RTX 5070 Ti WINDFORCE OC SFF 16GB",brand:"GIGABYTE",price:47990,info:"3 \u98A8\u6247 \xB7 \u7D04 304 mm \xB7 \u96FB\u6E90\u5EFA\u8B70 750W+ \xB7 \u9650\u642D\u6A5F",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,chip:"RTX 5070 Ti",gb:16,watts:300,length:304,fans:3,minPsu:750,term:"\u9650\u642D\u6A5F"},{id:"rtx5070tis",name:"MSI RTX 5070 Ti SHADOW 3X OC 16GB",brand:"MSI",price:47990,info:"3 \u98A8\u6247 \xB7 \u7D04 303 mm \xB7 \u96FB\u6E90\u5EFA\u8B70 750W+ \xB7 \u9650\u642D\u6A5F",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,chip:"RTX 5070 Ti",gb:16,watts:300,length:303,fans:3,minPsu:750,term:"\u9650\u642D\u6A5F"},{id:"rtx5070tia",name:"ZOTAC RTX 5070 Ti \u5929\u555F OC 16GB",brand:"ZOTAC",price:52990,info:"3 \u98A8\u6247 \xB7 \u7D04 360 mm \xB7 \u96FB\u6E90\u5EFA\u8B70 750W+",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!0,chip:"RTX 5070 Ti",gb:16,watts:300,length:360,fans:3,minPsu:750},{id:"rtx5080",name:"MSI RTX 5080 VENTUS 3X OC 16GB",brand:"MSI",price:61990,info:"3 \u98A8\u6247 \xB7 \u7D04 303 mm \xB7 \u96FB\u6E90\u5EFA\u8B70 850W+ \xB7 \u9650\u8CFC\u4E00\u5F35",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,chip:"RTX 5080",gb:16,watts:360,length:303,fans:3,minPsu:850,term:"\u9650\u8CFC\u4E00\u5F35"},{id:"rtx5080g",name:"MSI RTX 5080 GAMING TRIO OC 16GB",brand:"MSI",price:63990,info:"3 \u98A8\u6247 \xB7 \u7D04 338 mm \xB7 \u96FB\u6E90\u5EFA\u8B70 850W+ \xB7 \u9650\u8CFC\u4E00\u5F35",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!0,chip:"RTX 5080",gb:16,watts:360,length:338,fans:3,minPsu:850,term:"\u9650\u8CFC\u4E00\u5F35"},{id:"rtx5090",name:"MSI RTX 5090 GAMING TRIO OC 32GB",brand:"MSI",price:229990,info:"3 \u98A8\u6247 \xB7 \u7D04 359 mm \xB7 \u96FB\u6E90\u5EFA\u8B70 1000W+ \xB7 \u9650\u642D\u6A5F",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!0,chip:"RTX 5090",gb:32,watts:575,length:359,fans:3,minPsu:1e3,term:"\u9650\u642D\u6A5F"},{id:"rx9060xt8",name:"SAPPHIRE RX 9060 XT PULSE GAMING OC 8GB",brand:"SAPPHIRE",price:17490,info:"2 \u98A8\u6247 \xB7 \u7D04 250 mm \xB7 \u96FB\u6E90\u5EFA\u8B70 450W+",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,chip:"RX 9060 XT",gb:8,watts:150,length:250,fans:2,minPsu:450},{id:"rx9060xt",name:"ASUS RX 9060 XT PRIME OC 16GB",brand:"ASUS",price:20900,info:"3 \u98A8\u6247 \xB7 \u7D04 304 mm \xB7 \u96FB\u6E90\u5EFA\u8B70 550W+",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,chip:"RX 9060 XT",gb:16,watts:160,length:304,fans:3,minPsu:550},{id:"rx9060xtw",name:"GIGABYTE RX 9060 XT GAMING OC ICE 16GB",brand:"GIGABYTE",price:26890,info:"3 \u98A8\u6247 \xB7 \u7D04 281 mm \xB7 \u96FB\u6E90\u5EFA\u8B70 450W+",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!0,chip:"RX 9060 XT",gb:16,watts:160,length:281,fans:3,minPsu:450},{id:"rx9070",name:"GIGABYTE RX 9070 GAMING OC 16GB",brand:"GIGABYTE",price:32890,info:"3 \u98A8\u6247 \xB7 \u7D04 288 mm \xB7 \u96FB\u6E90\u5EFA\u8B70 750W+",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!0,chip:"RX 9070",gb:16,watts:220,length:288,fans:3,minPsu:750},{id:"rx9070xt",name:"GIGABYTE RX 9070 XT GAMING OC 16GB",brand:"GIGABYTE",price:36990,info:"3 \u98A8\u6247 \xB7 \u7D04 288 mm \xB7 \u96FB\u6E90\u5EFA\u8B70 850W+",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!0,chip:"RX 9070 XT",gb:16,watts:304,length:288,fans:3,minPsu:850},{id:"rx9070xtw",name:"GIGABYTE RX 9070 XT GAMING OC ICE 16GB",brand:"GIGABYTE",price:37390,info:"3 \u98A8\u6247 \xB7 \u7D04 288 mm \xB7 \u96FB\u6E90\u5EFA\u8B70 850W+",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!0,chip:"RX 9070 XT",gb:16,watts:304,length:288,fans:3,minPsu:850},{id:"rx9070xts",name:"SAPPHIRE RX 9070 XT PULSE GAMING 16GB",brand:"SAPPHIRE",price:35990,info:"3 \u98A8\u6247 \xB7 \u7D04 320 mm \xB7 \u96FB\u6E90\u5EFA\u8B70 750W+",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,chip:"RX 9070 XT",gb:16,watts:304,length:320,fans:3,minPsu:750}],ssd:[{id:"nv3-1t",name:"Kingston NV3 1TB",brand:"Kingston",price:4680,info:"M.2 2280 \xB7 NVMe \xB7 PCIe 4.0 \xD74",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,gb:1e3,gen:4},{id:"nv3-2t",name:"Kingston NV3 2TB",brand:"Kingston",price:7800,info:"M.2 2280 \xB7 NVMe \xB7 PCIe 4.0 \xD74",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,gb:2e3,gen:4},{id:"nv3-4t",name:"Kingston NV3 4TB",brand:"Kingston",price:17800,info:"M.2 2280 \xB7 NVMe \xB7 PCIe 4.0 \xD74",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,gb:4e3,gen:4},{id:"l900-512",name:"ADATA LEGEND 900 512GB",brand:"ADATA",price:3299,info:"M.2 2280 \xB7 NVMe \xB7 PCIe 4.0 \xD74",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,gb:512,gen:4},{id:"l900-1t",name:"ADATA LEGEND 900 1TB",brand:"ADATA",price:5399,info:"M.2 2280 \xB7 NVMe \xB7 PCIe 4.0 \xD74",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,gb:1e3,gen:4},{id:"l900-2t",name:"ADATA LEGEND 900 2TB",brand:"ADATA",price:9549,info:"M.2 2280 \xB7 NVMe \xB7 PCIe 4.0 \xD74",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,gb:2e3,gen:4},{id:"990p-1t",name:"Samsung 990 PRO 1TB",brand:"Samsung",price:8799,info:"M.2 2280 \xB7 NVMe \xB7 PCIe 4.0 \xD74",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,gb:1e3,gen:4},{id:"990p-2t",name:"Samsung 990 PRO 2TB",brand:"Samsung",price:16e3,info:"M.2 2280 \xB7 NVMe \xB7 PCIe 4.0 \xD74",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,gb:2e3,gen:4},{id:"ti9100-1t",name:"ZhiTai TiPlus 9100 1TB",brand:"ZhiTai",price:6099,info:"M.2 2280 \xB7 NVMe \xB7 PCIe 5.0 \xD74",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,gb:1e3,gen:5},{id:"ti9100-2t",name:"ZhiTai TiPlus 9100 2TB",brand:"ZhiTai",price:9699,info:"M.2 2280 \xB7 NVMe \xB7 PCIe 5.0 \xD74",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,gb:2e3,gen:5},{id:"ti9100-4t",name:"ZhiTai TiPlus 9100 4TB",brand:"ZhiTai",price:18599,info:"M.2 2280 \xB7 NVMe \xB7 PCIe 5.0 \xD74",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,gb:4e3,gen:5},{id:"9100p-1t",name:"Samsung 9100 PRO 1TB",brand:"Samsung",price:8499,info:"M.2 2280 \xB7 NVMe \xB7 PCIe 5.0 \xD74",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,gb:1e3,gen:5},{id:"9100p-2t",name:"Samsung 9100 PRO 2TB",brand:"Samsung",price:19999,info:"M.2 2280 \xB7 NVMe \xB7 PCIe 5.0 \xD74",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,gb:2e3,gen:5},{id:"9100p-4t",name:"Samsung 9100 PRO 4TB",brand:"Samsung",price:33e3,info:"M.2 2280 \xB7 NVMe \xB7 PCIe 5.0 \xD74",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,gb:4e3,gen:5},{id:"9100p-8t",name:"Samsung 9100 PRO 8TB",brand:"Samsung",price:79999,info:"M.2 2280 \xB7 NVMe \xB7 PCIe 5.0 \xD74",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,gb:8e3,gen:5}],hdd:[{id:"p300",name:"Toshiba P300 4TB",brand:"Toshiba",price:6890,info:"3.5 \u540B \xB7 SATA \xB7 5400 rpm",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,gb:4e3,rpm:5400},{id:"x300",name:"Toshiba X300 6TB",brand:"Toshiba",price:10990,info:"3.5 \u540B \xB7 SATA \xB7 7200 rpm",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,gb:6e3,rpm:7200},{id:"blue2",name:"WD Blue WD20EZBX 2TB",brand:"WD",price:5890,info:"3.5 \u540B \xB7 SATA \xB7 7200 rpm",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,gb:2e3,rpm:7200},{id:"blue4",name:"WD Blue WD40EZZX 4TB",brand:"WD",price:6890,info:"3.5 \u540B \xB7 SATA \xB7 5400 rpm",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,gb:4e3,rpm:5400},{id:"blue6",name:"WD Blue WD60EZAX 6TB",brand:"WD",price:9090,info:"3.5 \u540B \xB7 SATA \xB7 5400 rpm",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,gb:6e3,rpm:5400}],cooler:[{id:"air120",name:"Cooler Master Hyper 212 Spectrum V3",brand:"Cooler",price:590,info:"\u5854\u5F0F\u98A8\u51B7 \xB7 \u9AD8 152 mm \xB7 ARGB",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!0,type:"air",size:0,height:152,sockets:["AM5","AM4","LGA1700","LGA1851"]},{id:"pa-mini",name:"Thermalright Peerless Assassin 120 MINI",brand:"Thermalright",price:1250,info:"\u5854\u5F0F\u98A8\u51B7 \xB7 \u9AD8 135 mm",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,type:"air",size:0,height:135,sockets:["AM5","AM4","LGA1700","LGA1851"]},{id:"pa-miniw",name:"Thermalright Peerless Assassin 120 MINI \u767D",brand:"Thermalright",price:1250,info:"\u5854\u5F0F\u98A8\u51B7 \xB7 \u9AD8 135 mm",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!1,type:"air",size:0,height:135,sockets:["AM5","AM4","LGA1700","LGA1851"]},{id:"pa-v3",name:"Thermalright Peerless Assassin 120 V3",brand:"Thermalright",price:1190,info:"\u5854\u5F0F\u98A8\u51B7 \xB7 \u9AD8 157 mm",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,type:"air",size:0,height:157,sockets:["AM5","AM4","LGA1700","LGA1851"]},{id:"pa-v3w",name:"Thermalright Peerless Assassin 120 V3 \u767D",brand:"Thermalright",price:1190,info:"\u5854\u5F0F\u98A8\u51B7 \xB7 \u9AD8 157 mm",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!1,type:"air",size:0,height:157,sockets:["AM5","AM4","LGA1700","LGA1851"]},{id:"pa-sew",name:"Thermalright Peerless Assassin 120 SE ARGB \u767D",brand:"Thermalright",price:1490,info:"\u5854\u5F0F\u98A8\u51B7 \xB7 \u9AD8 155 mm \xB7 ARGB",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!0,type:"air",size:0,height:155,sockets:["AM5","AM4","LGA1700","LGA1851"]},{id:"pa-led",name:"Thermalright Peerless Assassin 120 Digital ARGB",brand:"Thermalright",price:1690,info:"\u5854\u5F0F\u98A8\u51B7 \xB7 \u9AD8 162 mm \xB7 ARGB",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!0,type:"air",size:0,height:162,sockets:["AM5","AM4","LGA1700","LGA1851"]},{id:"pa-ledw",name:"Thermalright Peerless Assassin 120 Digital ARGB \u767D",brand:"Thermalright",price:1690,info:"\u5854\u5F0F\u98A8\u51B7 \xB7 \u9AD8 162 mm \xB7 ARGB",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!0,type:"air",size:0,height:162,sockets:["AM5","AM4","LGA1700","LGA1851"]},{id:"pa140",name:"Thermalright Peerless Assassin 140",brand:"Thermalright",price:1600,info:"\u5854\u5F0F\u98A8\u51B7 \xB7 \u9AD8 158 mm",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,type:"air",size:0,height:158,sockets:["AM5","AM4","LGA1700","LGA1851"]},{id:"pa140w",name:"Thermalright Peerless Assassin 140 \u767D",brand:"Thermalright",price:1600,info:"\u5854\u5F0F\u98A8\u51B7 \xB7 \u9AD8 158 mm",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!1,type:"air",size:0,height:158,sockets:["AM5","AM4","LGA1700","LGA1851"]},{id:"lc240",name:"ASUS LC 240 ARGB",brand:"ASUS",price:1990,info:"\u4E00\u9AD4\u5F0F\u6C34\u51B7 \xB7 240 mm \xB7 2 \u98A8\u6247",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!0,type:"aio",size:240,height:0,sockets:["AM5","LGA1700","LGA1851"],fans:2},{id:"lc360",name:"ASUS LC 360 ARGB",brand:"ASUS",price:2390,info:"\u4E00\u9AD4\u5F0F\u6C34\u51B7 \xB7 360 mm \xB7 3 \u98A8\u6247",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!0,type:"aio",size:360,height:0,sockets:["AM5","LGA1700","LGA1851"],fans:3},{id:"prime360",name:"ASUS Prime LC II 360 ARGB LCD",brand:"ASUS",price:3890,info:"\u4E00\u9AD4\u5F0F\u6C34\u51B7 \xB7 360 mm \xB7 3 \u98A8\u6247",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!0,type:"aio",size:360,height:0,sockets:["AM5","LGA1700","LGA1851"],fans:3},{id:"prime360w",name:"ASUS Prime LC II 360 ARGB LCD \u767D",brand:"ASUS",price:3990,info:"\u4E00\u9AD4\u5F0F\u6C34\u51B7 \xB7 360 mm \xB7 3 \u98A8\u6247",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!0,type:"aio",size:360,height:0,sockets:["AM5","LGA1700","LGA1851"],fans:3},{id:"aio240w",name:"ASUS TUF GAMING LC III 240 ARGB \u767D",brand:"ASUS",price:2990,info:"\u4E00\u9AD4\u5F0F\u6C34\u51B7 \xB7 240 mm \xB7 2 \u98A8\u6247",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!0,type:"aio",size:240,height:0,sockets:["AM5","AM4","LGA1700","LGA1851"],fans:2},{id:"aio360",name:"ASUS TUF GAMING LC III 360 ARGB",brand:"ASUS",price:3790,info:"\u4E00\u9AD4\u5F0F\u6C34\u51B7 \xB7 360 mm \xB7 3 \u98A8\u6247",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!0,type:"aio",size:360,height:0,sockets:["AM5","AM4","LGA1700","LGA1851"],fans:3},{id:"aio360w",name:"ASUS TUF GAMING LC III 360 ARGB \u767D",brand:"ASUS",price:3990,info:"\u4E00\u9AD4\u5F0F\u6C34\u51B7 \xB7 360 mm \xB7 3 \u98A8\u6247",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!0,type:"aio",size:360,height:0,sockets:["AM5","AM4","LGA1700","LGA1851"],fans:3},{id:"aio360lcd",name:"ASUS TUF GAMING LC III 360 ARGB LCD",brand:"ASUS",price:4690,info:"\u4E00\u9AD4\u5F0F\u6C34\u51B7 \xB7 360 mm \xB7 3 \u98A8\u6247",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!0,type:"aio",size:360,height:0,sockets:["AM5","AM4","LGA1700","LGA1851"],fans:3},{id:"aio360lcdw",name:"ASUS TUF GAMING LC III 360 ARGB LCD \u767D",brand:"ASUS",price:4890,info:"\u4E00\u9AD4\u5F0F\u6C34\u51B7 \xB7 360 mm \xB7 3 \u98A8\u6247",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!0,type:"aio",size:360,height:0,sockets:["AM5","AM4","LGA1700","LGA1851"],fans:3}],psu:[{id:"psu650",name:"Montech GAMMA 3 650W",brand:"Montech",price:1890,info:"80 PLUS \u91D1\u724C \xB7 ATX 3.1",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,watts:650},{id:"psu750",name:"Montech GAMMA 3 750W",brand:"Montech",price:2190,info:"80 PLUS \u91D1\u724C \xB7 ATX 3.1",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,watts:750},{id:"gamma850",name:"Montech GAMMA 3 850W",brand:"Montech",price:2490,info:"80 PLUS \u91D1\u724C \xB7 ATX 3.1",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,watts:850},{id:"psu850",name:"Montech CENTURY II 850W",brand:"Montech",price:2990,info:"80 PLUS \u91D1\u724C \xB7 ATX 3.1 \xB7 \u5168\u6A21\u7D44",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,watts:850},{id:"psu1050",name:"Montech CENTURY II 1050W",brand:"Montech",price:3990,info:"80 PLUS \u91D1\u724C \xB7 ATX 3.1 \xB7 \u5168\u6A21\u7D44",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,watts:1050},{id:"psu1200",name:"Montech CENTURY II 1200W",brand:"Montech",price:4790,info:"80 PLUS \u91D1\u724C \xB7 ATX 3.1 \xB7 \u5168\u6A21\u7D44",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,watts:1200},{id:"gx750",name:"Seasonic FOCUS GX 750W",brand:"Seasonic",price:3790,info:"80 PLUS \u91D1\u724C \xB7 ATX 3.1 \xB7 \u5168\u6A21\u7D44",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,watts:750},{id:"gx750w",name:"Seasonic FOCUS GX 750W \u767D",brand:"Seasonic",price:4090,info:"80 PLUS \u91D1\u724C \xB7 ATX 3.1 \xB7 \u5168\u6A21\u7D44",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!1,watts:750},{id:"gx850",name:"Seasonic FOCUS GX 850W",brand:"Seasonic",price:3790,info:"80 PLUS \u91D1\u724C \xB7 ATX 3.1 \xB7 \u5168\u6A21\u7D44 \xB7 \u4E0B\u6BBA\u5230 12/31 20:00",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,watts:850,term:"\u4E0B\u6BBA\u5230 12/31 20:00"},{id:"gx850w",name:"Seasonic FOCUS GX 850W \u767D",brand:"Seasonic",price:3990,info:"80 PLUS \u91D1\u724C \xB7 ATX 3.1 \xB7 \u5168\u6A21\u7D44 \xB7 \u4E0B\u6BBA\u5230 12/31 20:00",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!1,watts:850,term:"\u4E0B\u6BBA\u5230 12/31 20:00"},{id:"gx1000",name:"Seasonic FOCUS GX 1000W",brand:"Seasonic",price:5490,info:"80 PLUS \u91D1\u724C \xB7 ATX 3.1 \xB7 \u5168\u6A21\u7D44",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,watts:1e3},{id:"gx1000w",name:"Seasonic FOCUS GX 1000W \u767D",brand:"Seasonic",price:5790,info:"80 PLUS \u91D1\u724C \xB7 ATX 3.1 \xB7 \u5168\u6A21\u7D44",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!1,watts:1e3}],case:[{id:"xr",name:"Montech XR \u9ED1",brand:"Montech",price:1590,info:"ATX \xB7 \u986F\u5361 \u2264 420 mm \xB7 3 \u9846 ARGB \u98A8\u6247",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!0,forms:["ATX","mATX","ITX"],maxGpu:420,maxCooler:175,rad:360,fans:3,maxFans:9,panoramic:!0},{id:"xrw",name:"Montech XR \u767D",brand:"Montech",price:1690,info:"ATX \xB7 \u986F\u5361 \u2264 420 mm \xB7 3 \u9846 ARGB \u98A8\u6247",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!0,forms:["ATX","mATX","ITX"],maxGpu:420,maxCooler:175,rad:360,fans:3,maxFans:9,panoramic:!0},{id:"air100lite",name:"Montech AIR 100 LITE \u9ED1",brand:"Montech",price:1190,info:"mATX \xB7 \u986F\u5361 \u2264 330 mm \xB7 2 \u9846 \u98A8\u6247",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,forms:["mATX","ITX"],maxGpu:330,maxCooler:161,rad:280,fans:2,maxFans:8,panoramic:!1},{id:"air100litew",name:"Montech AIR 100 LITE \u767D",brand:"Montech",price:1290,info:"mATX \xB7 \u986F\u5361 \u2264 330 mm \xB7 2 \u9846 \u98A8\u6247",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!1,forms:["mATX","ITX"],maxGpu:330,maxCooler:161,rad:280,fans:2,maxFans:8,panoramic:!1},{id:"air100",name:"Montech AIR 100 ARGB \u9ED1",brand:"Montech",price:1690,info:"mATX \xB7 \u986F\u5361 \u2264 330 mm \xB7 4 \u9846 ARGB \u98A8\u6247",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!0,forms:["mATX","ITX"],maxGpu:330,maxCooler:161,rad:280,fans:4,maxFans:8,panoramic:!1},{id:"air100w",name:"Montech AIR 100 ARGB \u767D",brand:"Montech",price:1890,info:"mATX \xB7 \u986F\u5361 \u2264 330 mm \xB7 4 \u9846 ARGB \u98A8\u6247",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!0,forms:["mATX","ITX"],maxGpu:330,maxCooler:161,rad:280,fans:4,maxFans:8,panoramic:!1},{id:"king",name:"Montech KING 95 PRO \u9ED1",brand:"Montech",price:3990,info:"ATX \xB7 \u986F\u5361 \u2264 420 mm \xB7 6 \u9846 ARGB \u98A8\u6247",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!0,forms:["ATX","mATX","ITX"],maxGpu:420,maxCooler:175,rad:360,fans:6,maxFans:9,panoramic:!0},{id:"kingw",name:"Montech KING 95 PRO \u767D",brand:"Montech",price:4190,info:"ATX \xB7 \u986F\u5361 \u2264 420 mm \xB7 6 \u9846 ARGB \u98A8\u6247",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!0,forms:["ATX","mATX","ITX"],maxGpu:420,maxCooler:175,rad:360,fans:6,maxFans:9,panoramic:!0},{id:"ap201",name:"ASUS Prime AP201 \u9ED1",brand:"ASUS",price:1890,info:"mATX \xB7 \u986F\u5361 \u2264 338 mm \xB7 1 \u9846 \u98A8\u6247",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,forms:["mATX","ITX"],maxGpu:338,maxCooler:170,rad:360,fans:1,maxFans:6,panoramic:!1},{id:"ap201w",name:"ASUS Prime AP201 \u767D",brand:"ASUS",price:1990,info:"mATX \xB7 \u986F\u5361 \u2264 338 mm \xB7 1 \u9846 \u98A8\u6247",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!1,forms:["mATX","ITX"],maxGpu:338,maxCooler:170,rad:360,fans:1,maxFans:6,panoramic:!1}],fan:[{id:"fan120",name:"Montech AX120 PRO \u9ED1",brand:"Montech",price:299,info:"120 mm \xD71 \xB7 \u6B63\u5411\u6247\u8449 \xB7 ARGB",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!0,fans:1,reverse:!1,size:120},{id:"fan120w",name:"Montech AX120 PRO \u767D",brand:"Montech",price:299,info:"120 mm \xD71 \xB7 \u6B63\u5411\u6247\u8449 \xB7 ARGB",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!0,fans:1,reverse:!1,size:120},{id:"rx120",name:"Montech RX120 PRO \u9ED1",brand:"Montech",price:299,info:"120 mm \xD71 \xB7 \u53CD\u5411\u6247\u8449 \xB7 ARGB",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!0,fans:1,reverse:!0,size:120},{id:"rx120w",name:"Montech RX120 PRO \u767D",brand:"Montech",price:299,info:"120 mm \xD71 \xB7 \u53CD\u5411\u6247\u8449 \xB7 ARGB",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!0,fans:1,reverse:!0,size:120},{id:"mag120",name:"MSI MAG F120 ARGB \u9ED1",brand:"MSI",price:799,info:"120 mm \xD73 \xB7 \u53CD\u5411\u6247\u8449 \xB7 ARGB",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!0,fans:3,reverse:!0,size:120},{id:"mag120w",name:"MSI MAG F120 ARGB \u767D",brand:"MSI",price:799,info:"120 mm \xD73 \xB7 \u53CD\u5411\u6247\u8449 \xB7 ARGB",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!0,fans:3,reverse:!0,size:120},{id:"mr120",name:"ASUS Prime MR120 ARGB \u9ED1",brand:"ASUS",price:999,info:"120 mm \xD73 \xB7 \u6B63\u5411\u6247\u8449 \xB7 ARGB",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!0,fans:3,reverse:!1,size:120},{id:"mr120w",name:"ASUS Prime MR120 ARGB \u767D",brand:"ASUS",price:1099,info:"120 mm \xD73 \xB7 \u6B63\u5411\u6247\u8449 \xB7 ARGB",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!0,fans:3,reverse:!1,size:120},{id:"tl120",name:"Thermalright TL-C12 PRO \u9ED1",brand:"Thermalright",price:550,info:"120 mm \xD71 \xB7 \u6B63\u5411\u6247\u8449",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1,fans:1,reverse:!1,size:120},{id:"tl120w",name:"Thermalright TL-C12 PRO \u767D",brand:"Thermalright",price:550,info:"120 mm \xD71 \xB7 \u6B63\u5411\u6247\u8449",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!1,fans:1,reverse:!1,size:120}],os:[{id:"w11home",name:"Microsoft Windows 11 Home",brand:"Microsoft",price:4590,info:"\u7E41\u9AD4\u4E2D\u6587 \xB7 64 \u4F4D\u5143 \xB7 \u96A8\u6A5F\u7248",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1},{id:"w11pro",name:"Microsoft Windows 11 Pro",brand:"Microsoft",price:5990,info:"\u7E41\u9AD4\u4E2D\u6587 \xB7 64 \u4F4D\u5143 \xB7 \u96A8\u6A5F\u7248",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1},{id:"w11homeusb",name:"Microsoft Windows 11 Home",brand:"Microsoft",price:4790,info:"\u7E41\u9AD4\u4E2D\u6587 \xB7 64 \u4F4D\u5143 \xB7 \u76D2\u88DD USB",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1},{id:"w11prousb",name:"Microsoft Windows 11 Pro",brand:"Microsoft",price:6790,info:"\u7E41\u9AD4\u4E2D\u6587 \xB7 64 \u4F4D\u5143 \xB7 \u76D2\u88DD USB",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1}],monitor:[{id:"vg249",name:"ASUS VG249QM5F",brand:"ASUS",price:3688,info:"24 \u540B\u7D1A \xB7 IPS \xB7 FHD 260 Hz",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1},{id:"vg259",name:"ASUS TUF VG259Q5A",brand:"ASUS",price:2988,info:"25 \u540B\u7D1A \xB7 IPS \xB7 FHD 200 Hz",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1},{id:"vg279",name:"ASUS TUF VG279Q5A",brand:"ASUS",price:3288,info:"27 \u540B \xB7 IPS \xB7 FHD 200 Hz",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1},{id:"vg279w",name:"ASUS TUF VG279Q5A-W",brand:"ASUS",price:3288,info:"27 \u540B \xB7 IPS \xB7 FHD 200 Hz",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!1},{id:"qfx24",name:"MSI MAG 274QF X24",brand:"MSI",price:5288,info:"27 \u540B \xB7 IPS \xB7 QHD 240 Hz",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1},{id:"qfe21",name:"MSI MAG 275QF E21",brand:"MSI",price:4288,info:"27 \u540B \xB7 IPS \xB7 QHD 210 Hz",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1},{id:"upde14",name:"MSI MAG 275UPD E14",brand:"MSI",price:6990,info:"27 \u540B \xB7 4K 144 Hz / FHD 288 Hz",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1},{id:"updf",name:"MSI MAG 274UPDF E16M",brand:"MSI",price:11111,info:"27 \u540B \xB7 Mini LED \xB7 4K 160 Hz / FHD 320 Hz",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1},{id:"upe16",name:"MSI MAG 272UP QD-OLED E16",brand:"MSI",price:16900,info:"27 \u540B\u7D1A \xB7 QD-OLED \xB7 4K 165 Hz",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1},{id:"upx24",name:"MSI MAG 272UP QD-OLED X24",brand:"MSI",price:19900,info:"27 \u540B\u7D1A \xB7 QD-OLED \xB7 4K 240 Hz",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1}],keyboard:[{id:"k120",name:"Logitech K120",brand:"Logitech",price:349,info:"USB \u6709\u7DDA \xB7 \u6A19\u6E96\u9375\u76E4",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1},{id:"k380",name:"Logitech K380s",brand:"Logitech",price:990,info:"\u85CD\u7259 \xB7 \u6DF1\u8272",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1},{id:"k380w",name:"Logitech K380s",brand:"Logitech",price:990,info:"\u85CD\u7259 \xB7 \u767D\u8272",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!1},{id:"pro-x2",name:"Logitech G PRO X2 RAPID",brand:"Logitech",price:7290,info:"\u78C1\u8EF8 \xB7 USB",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!0},{id:"pro-x2w",name:"Logitech G PRO X2 RAPID \u767D",brand:"Logitech",price:7290,info:"\u78C1\u8EF8 \xB7 USB",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!0},{id:"falchion",name:"ASUS ROG Falchion RX LP",brand:"ASUS",price:4990,info:"65% \xB7 \u4F4E\u8EF8 \xB7 \u9752\u8EF8",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!0},{id:"falchionr",name:"ASUS ROG Falchion RX LP",brand:"ASUS",price:4990,info:"65% \xB7 \u4F4E\u8EF8 \xB7 \u7D05\u8EF8",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!0},{id:"azoth",name:"ASUS ROG Azoth 96 HE",brand:"ASUS",price:10990,info:"\u78C1\u8EF8 \xB7 \u9ED1\u8272",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!0},{id:"azothw",name:"ASUS ROG Azoth 96 HE \u767D",brand:"ASUS",price:10990,info:"\u78C1\u8EF8 \xB7 \u767D\u8272",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!0},{id:"azothx",name:"ASUS ROG Azoth X",brand:"ASUS",price:8990,info:"\u6A5F\u68B0\u9375\u76E4 \xB7 \u96EA\u8EF8",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!0}],mouse:[{id:"g102",name:"Logitech G102",brand:"Logitech",price:499,info:"\u6709\u7DDA \xB7 8,000 DPI",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!0},{id:"g102w",name:"Logitech G102 \u767D",brand:"Logitech",price:499,info:"\u6709\u7DDA \xB7 8,000 DPI",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!0},{id:"g304",name:"Logitech G304 LIGHTSPEED",brand:"Logitech",price:990,info:"\u7121\u7DDA \xB7 12,000 DPI",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1},{id:"g304w",name:"Logitech G304 LIGHTSPEED \u767D",brand:"Logitech",price:990,info:"\u7121\u7DDA \xB7 12,000 DPI",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!1},{id:"death",name:"Razer DeathAdder Essential",brand:"Razer",price:518,info:"\u6709\u7DDA \xB7 6,400 DPI",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1},{id:"deathw",name:"Razer DeathAdder Essential \u767D",brand:"Razer",price:518,info:"\u6709\u7DDA \xB7 6,400 DPI",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!1},{id:"v3",name:"Razer DeathAdder V3",brand:"Razer",price:1990,info:"\u6709\u7DDA \xB7 30,000 DPI \xB7 59g",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1},{id:"v3hs",name:"Razer DeathAdder V3 HyperSpeed",brand:"Razer",price:2490,info:"\u7121\u7DDA \xB7 26,000 DPI \xB7 55g",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1}],audio:[{id:"pebble",name:"Creative Pebble \u9ED1",brand:"Creative",price:690,info:"USB \u4F9B\u96FB\u5587\u53ED \xB7 4.4W",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1},{id:"pebblew",name:"Creative Pebble \u767D",brand:"Creative",price:690,info:"USB \u4F9B\u96FB\u5587\u53ED \xB7 4.4W",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!1},{id:"pebblese",name:"Creative Pebble SE \u9ED1",brand:"Creative",price:990,info:"USB-C \u4F9B\u96FB\u5587\u53ED \xB7 4.4W",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!0},{id:"pebblesew",name:"Creative Pebble SE \u767D",brand:"Creative",price:990,info:"USB-C \u4F9B\u96FB\u5587\u53ED \xB7 4.4W",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!0},{id:"pebblev3",name:"Creative Pebble V3 \u9ED1",brand:"Creative",price:1090,info:"\u85CD\u7259\u5587\u53ED \xB7 USB-C",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1},{id:"pebblev3w",name:"Creative Pebble V3 \u767D",brand:"Creative",price:1090,info:"\u85CD\u7259\u5587\u53ED \xB7 USB-C",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!1},{id:"bs2x",name:"Razer BlackShark V2 X \u9ED1",brand:"Razer",price:1212,info:"3.5 mm \u8033\u9EA5 \xB7 50 mm \u55AE\u9AD4",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1},{id:"bs2xw",name:"Razer BlackShark V2 X \u767D",brand:"Razer",price:1212,info:"3.5 mm \u8033\u9EA5 \xB7 50 mm \u55AE\u9AD4",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"white",rgb:!1}],network:[{id:"t2u",name:"TP-Link Archer T2U Nano",brand:"TP-Link",price:299,info:"AC600 \xB7 Wi-Fi 5 \xB7 USB",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1},{id:"t3u",name:"TP-Link Archer T3U",brand:"TP-Link",price:449,info:"AC1300 \xB7 Wi-Fi 5 \xB7 USB 3.0",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1},{id:"tx20u",name:"TP-Link Archer TX20U Nano",brand:"TP-Link",price:539,info:"AX1800 \xB7 Wi-Fi 6 \xB7 USB",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1},{id:"tx20up",name:"TP-Link Archer TX20U Plus",brand:"TP-Link",price:799,info:"AX1800 \xB7 Wi-Fi 6 \xB7 USB \u96D9\u5929\u7DDA",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1},{id:"tx3000e",name:"TP-Link Archer TX3000E",brand:"TP-Link",price:1290,info:"AX3000 \xB7 Wi-Fi 6 \xB7 PCIe \xB7 \u85CD\u7259",source:"https://www.coolpc.com.tw/evaluate.php",date:"2026-12-26",sourceAt:"2026-12-26T19:27:00+08:00",color:"black",rgb:!1}]};var ft={cpu:["\u8655\u7406\u5668","CPU","cpu"],mb:["\u4E3B\u6A5F\u677F","MB","circuit-board"],ram:["\u8A18\u61B6\u9AD4","RAM","memory-stick"],gpu:["\u986F\u793A\u5361","GPU","gpu"],ssd:["\u56FA\u614B\u786C\u789F","SSD","hard-drive"],cooler:["\u8655\u7406\u5668\u6563\u71B1","COOLING","fan"],psu:["\u96FB\u6E90\u4F9B\u61C9\u5668","PSU","plug-zap"],case:["\u6A5F\u6BBC","CASE","pc-case"],fan:["\u6A5F\u6BBC\u98A8\u6247","FANS","fan"],hdd:["\u50B3\u7D71\u786C\u789F","HDD","hard-drive"],ssd2:["\u7B2C\u4E8C\u9846\u56FA\u614B\u786C\u789F","M.2","hard-drive"],network:["\u7DB2\u8DEF\u914D\u4EF6","LAN","wifi"],os:["\u4F5C\u696D\u7CFB\u7D71","OS","panels-top-left"],monitor:["\u87A2\u5E55","DISPLAY","monitor"],keyboard:["\u9375\u76E4","KB","keyboard"],mouse:["\u6ED1\u9F20","MOUSE","mouse"],audio:["\u8033\u6A5F\u8207\u97F3\u6548","AUDIO","headphones"],extra:["\u5176\u4ED6\u6307\u5B9A\u914D\u4EF6","OTHER","boxes"]},Nt=Object.keys(ft),Jd=Nt.slice(0,8);var It=i=>"NT$ "+Number(i).toLocaleString("en-US"),Ue=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Vn=[{id:"nova",title:"\u6975\u5149\u73A9\u5BB6",line:"1440p \u904A\u6232",note:"\u70BA\u9AD8\u66F4\u65B0\u7387\u87A2\u5E55\u642D\u914D X3D \u8655\u7406\u5668\u3002\u5168\u666F\u73BB\u7483\u4FDD\u7559\u6C34\u51B7\u982D\u3001\u8A18\u61B6\u9AD4\u548C\u6574\u6392\u98A8\u6247\u7684\u71C8\u5149\u7D30\u7BC0\u3002",list:"9800x3d b850 ram32rgb rtx5070 nv3-1t aio360 psu850 xr mag120",mode:"aurora",color:"#6086ff"},{id:"ice",title:"\u971C\u767D\u8996\u754C",line:"\u5F71\u97F3\u5275\u4F5C",note:"\u7528\u767D\u8272\u6A5F\u6BBC\u3001\u8A18\u61B6\u9AD4\u8207\u6C34\u51B7\u7D71\u4E00\u8996\u89BA\u3002\u526A\u8F2F\u7D20\u6750\u8F03\u591A\u6642\uFF0C\u53EF\u4EE5\u5728\u6E05\u55AE\u88E1\u518D\u52A0\u4E00\u9846 SSD \u7576\u7D20\u6750\u789F\u3002",list:"14400f b760 ram32w rtx5070w nv3-1t aio360w psu850 xrw mag120w",mode:"static",color:"#80e7ff"},{id:"core",title:"\u8F15\u88DD\u4E0A\u9663",line:"1080p \u65E5\u7528\u904A\u6232",note:"\u5C0F\u677F\u3001\u5854\u5F0F\u98A8\u51B7\u8207\u4E2D\u968E\u7368\u986F\uFF0C\u628A\u9810\u7B97\u7559\u7D66\u904A\u6232\u3002\u5DF2\u7D93\u6709\u87A2\u5E55\u6216\u9375\u9F20\uFF0C\u5C31\u6CBF\u7528\u624B\u908A\u7684\u3002",list:"7500f b650 ram16 rtx5060 nv3-1t air120 psu650 air100",mode:"static",color:"#ff633f"}],sh=["#598fff","#4ee2ed","#ad73ff","#fc6097","#ff5c38","#41df99","#e9f6ff"],Ft={get(i,e){try{return JSON.parse(localStorage.getItem("etalab.pc.v1."+i))??e}catch{return e}},set(i,e){try{return localStorage.setItem("etalab.pc.v1."+i,JSON.stringify(e)),!0}catch{return!1}}},hn=(i=0)=>({codes:Object.fromEntries(Vn[i].list.split(" ").map((e,t)=>[Nt[t],e])),custom:{},mode:Vn[i].mode,color:Vn[i].color,intensity:.92,notes:"",budget:0}),un=["\u5F85\u78BA\u8A8D","\u73FE\u8CA8","\u53EF\u8ABF\u8CA8","\u66AB\u7F3A"],Kd=i=>i==="ssd2"?"ssd":i,ai=i=>ih[Kd(i)]||[];function ns(i,e){if(!i)return null;let t=e[i.id]||{};return{...i,retail:i.price,price:t.price??i.price,supply:t.supply||0,shop:t.price!=null}}function dn(i,e){return Object.fromEntries(Nt.map(t=>{let n=i.custom?.[t];return[t,n?{...n,custom:!0,id:"custom-"+t,price:n.owner?0:null,info:n.owner?"\u6CBF\u7528\u81EA\u5099\u30FB\u76F8\u5BB9\u6027\u5F85\u6838\u5C0D":"\u6307\u5B9A\u578B\u865F\u30FB\u9700\u53E6\u5916\u8A62\u50F9"}:ns(ai(t).find(s=>s.id===i.codes[t]),e)]}))}function Pn(i){let e=[],t=[],n=[],s=(E,...S)=>e.push({msg:E,idx:S}),{cpu:r,mb:a,ram:o,gpu:c,psu:l,cooler:h,fan:u}=i,d=i.case,f=Nt.filter(E=>i[E]),_=f.reduce((E,S)=>E+(i[S].price||0),0);for(let E of Jd)!i[E]&&!(E==="gpu"&&r?.igpu)&&!(E==="ssd"&&(i.hdd||i.ssd2))&&n.push(E);r?.socket&&a?.socket&&r.socket!==a.socket&&s("CPU \u70BA "+r.socket+"\uFF0C\u4E3B\u6A5F\u677F\u70BA "+a.socket+"\uFF0C\u63D2\u69FD\u4E0D\u540C\u3002","cpu","mb"),a?.ddr&&o?.ddr&&a.ddr!==o.ddr&&s("\u4E3B\u6A5F\u677F\u652F\u63F4 DDR"+a.ddr+"\uFF0C\u76EE\u524D\u70BA DDR"+o.ddr+" \u8A18\u61B6\u9AD4\u3002","mb","ram"),a?.slots<o?.sticks&&s("\u8A18\u61B6\u9AD4\u689D\u6578\u8D85\u904E\u63D2\u69FD\u6578\u3002","mb","ram"),a?.m2<[i.ssd,i.ssd2].filter(Boolean).length&&s("M.2 \u63D2\u69FD\u6578\u91CF\u4E0D\u8DB3\u3002","mb","ssd2"),a?.form&&d?.forms&&!d.forms.includes(a.form)&&s("\u6A5F\u6BBC\u4E0D\u652F\u63F4 "+a.form+" \u4E3B\u6A5F\u677F\u3002","case","mb"),c?.length>d?.maxGpu&&s("\u986F\u5361\u9577 "+c.length+" mm\uFF0C\u8D85\u904E\u6A5F\u6BBC\u4E0A\u9650 "+d.maxGpu+" mm\u3002","gpu","case"),h?.sockets&&r?.socket&&!h.sockets.includes(r.socket)&&s("\u6563\u71B1\u5668\u7F3A\u5C11 "+r.socket+" \u5C0D\u61C9\u6263\u5177\u3002","cooler","cpu"),h?.type==="air"&&h.height>d?.maxCooler&&s("\u5854\u6563\u9AD8\u5EA6\u8D85\u51FA\u6A5F\u6BBC "+(h.height-d.maxCooler)+" mm\u3002","cooler","case"),h?.type==="aio"&&h.size>d?.rad&&s("\u6A5F\u6BBC\u51B7\u6392\u5B89\u88DD\u4F4D\u4E0D\u8DB3 "+h.size+" mm\u3002","cooler","case");let x=(d?.fans||0)+(u?.fans||0)+(h?.type==="aio"?Math.ceil(h.size/120):0);x>d?.maxFans&&s("\u98A8\u6247\u548C\u51B7\u6392\u5171\u9700 "+x+" \u500B\u4F4D\u7F6E\uFF0C\u8ACB\u78BA\u8A8D\u662F\u5426\u8981\u66FF\u63DB\u539F\u88DD\u98A8\u6247\u3002","fan","case","cooler");let m=(r?.watts||0)+(c?.watts||0)+(f.length?65:0)+(i.hdd?9:0)+(i.ssd?6:0)+(i.ssd2?6:0)+(x*3||0)+(h?.type==="aio"?10:0),p=m?Math.max(c?.minPsu||0,Math.ceil(m*1.25/50)*50):0;l?.watts<p&&s("\u4F9D\u529F\u8017\u9810\u7559\u8207\u986F\u5361\u9700\u6C42\uFF0C\u5EFA\u8B70\u6539\u7528 "+p+" W \u4EE5\u4E0A\u96FB\u6E90\u3002","psu","gpu","cpu");for(let E of f)i[E].custom&&t.push(ft[E][0]+(i[E].owner?"\u6CBF\u7528\u81EA\u5099\uFF0C\u9700\u78BA\u8A8D\u76F8\u5BB9\u3002":"\u70BA\u6307\u5B9A\u578B\u865F\uFF0C\u9700\u8A62\u50F9\u4E26\u6838\u5C0D\u898F\u683C\u3002")),i[E].supply===3&&t.push(ft[E][0]+"\u66AB\u7F3A\uFF0C\u8ACB\u78BA\u8A8D\u66FF\u4EE3\u6B3E\u3002");return r&&!c&&r.igpu===!1&&s("\u9019\u9846\u8655\u7406\u5668\u6C92\u6709\u5167\u986F\uFF0C\u9700\u8981\u7368\u7ACB\u986F\u5361\u3002","cpu","gpu"),{sum:_,chosen:f,missing:n,pending:t,warnings:e,power:m,recommended:p,unknown:f.some(E=>i[E].price==null),status:e.length?e.length+" \u9805\u9700\u8ABF\u6574":n.length?"\u5F85\u9078 "+n.length+" \u9805":t.length?"\u9700\u4EBA\u5DE5\u6838\u5C0D":"\u57FA\u672C\u898F\u683C\u76F8\u7B26"}}function pc(i){let e=new URLSearchParams;for(let t of Nt)!i.custom[t]&&i.codes[t]&&e.set(t,i.codes[t]);return e.set("m",i.mode),e.set("c",i.color.slice(1)),e.set("i",Math.round(i.intensity*100)),e.toString()}function fc(i){let e=new URLSearchParams(i),t=hn();t.codes={};for(let n of Nt)ai(n).some(s=>s.id===e.get(n))&&(t.codes[n]=e.get(n));return["aurora","static","breath","rainbow","off"].includes(e.get("m"))&&(t.mode=e.get("m")),/^[\da-f]{6}$/i.test(e.get("c"))&&(t.color="#"+e.get("c")),e.has("i")&&+e.get("i")>=0&&+e.get("i")<=100&&(t.intensity=+e.get("i")/100),t}function ta(i,e,t,n){return["\u60A8\u597D\uFF0C\u60F3\u8ACB\u4F60\u78BA\u8A8D\u9019\u4EFD\u914D\u55AE\u7684\u73FE\u8CA8\u3001\u76F8\u5BB9\u6027\u548C\u7D44\u88DD\u5831\u50F9\u3002",i.stock===!1?"\u5E0C\u671B\u4EE5\u6307\u5B9A\u578B\u865F\u70BA\u4E3B\uFF0C\u7F3A\u8CA8\u6642\u60F3\u5148\u4E86\u89E3\u4EA4\u671F\u3002":"\u53EF\u4EE5\u512A\u5148\u7528\u5E97\u5167\u73FE\u8CA8\uFF0C\u82E5\u8981\u63DB\u578B\u865F\uFF0C\u9EBB\u7169\u5148\u548C\u6211\u8A0E\u8AD6\u898F\u683C\u8207\u50F9\u5DEE\u3002",i.budget?"\u9810\u7B97\u4E0A\u9650 "+It(i.budget):"\u9810\u7B97\u53EF\u518D\u8A0E\u8AD6",i.notes?"\u9700\u6C42\uFF5C"+i.notes:"","",...t.chosen.map(s=>ft[s][0]+"\uFF5C"+e[s].name+"  "+(e[s].owner?"\u81EA\u5099":e[s].price==null?"\u53E6\u8A62":It(e[s].price))),"\u71C8\u6548\uFF5C"+n[i.mode]+(["static","breath"].includes(i.mode)?" "+i.color:""),"\u5DF2\u77E5\u96F6\u4EF6\u5C0F\u8A08 "+It(t.sum)+"\uFF08\u53E6\u8B70\u9805\u76EE\u8207\u5DE5\u8CC7\u672A\u8A08\uFF09",...t.warnings.map(s=>"\u8ACB\u5354\u52A9\u78BA\u8A8D\uFF5C"+s.msg),t.missing.length?"\u5F85\u642D\u914D\uFF5C"+t.missing.map(s=>ft[s][0]).join("\u3001"):"","\u8B1D\u8B1D\uFF01"].filter(Boolean).join(`
`)}var js={"arrow-up-right":`<path d="M7 7h10v10" />
  <path d="M7 17 17 7" />`,"arrow-right":`<path d="M5 12h14" />
  <path d="m12 5 7 7-7 7" />`,"arrow-left":`<path d="m12 19-7-7 7-7" />
  <path d="M19 12H5" />`,play:'<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />',orbit:`<path d="M20.341 6.484A10 10 0 0 1 10.266 21.85" />
  <path d="M3.659 17.516A10 10 0 0 1 13.74 2.152" />
  <circle cx="12" cy="12" r="3" />
  <circle cx="19" cy="5" r="2" />
  <circle cx="5" cy="19" r="2" />`,"rotate-3d":`<path d="m15.194 13.707 3.814 1.86-1.86 3.814" />
  <path d="M16.472 7.528A5 10 0 1 0 13 21.798" />
  <path d="M21.798 11A10 5 0 1 0 19 15.57" />`,"rotate-ccw":`<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
  <path d="M3 3v5h5" />`,"rotate-cw":`<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
  <path d="M21 3v5h-5" />`,plus:`<path d="M5 12h14" />
  <path d="M12 5v14" />`,minus:'<path d="M5 12h14" />',x:`<path d="M18 6 6 18" />
  <path d="m6 6 12 12" />`,menu:`<path d="M4 5h16" />
  <path d="M4 12h16" />
  <path d="M4 19h16" />`,"chevron-down":'<path d="m6 9 6 6 6-6" />',"chevron-right":'<path d="m9 18 6-6-6-6" />',"chevron-left":'<path d="m15 18-6-6 6-6" />',monitor:`<rect width="20" height="14" x="2" y="3" rx="2" />
  <line x1="8" x2="16" y1="21" y2="21" />
  <line x1="12" x2="12" y1="17" y2="21" />`,"gamepad-2":`<line x1="6" x2="10" y1="11" y2="11" />
  <line x1="8" x2="8" y1="9" y2="13" />
  <line x1="15" x2="15.01" y1="12" y2="12" />
  <line x1="18" x2="18.01" y1="10" y2="10" />
  <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5" />`,mouse:`<rect x="5" y="2" width="14" height="20" rx="7" />
  <path d="M12 6v4" />`,cpu:`<path d="M12 20v2" />
  <path d="M12 2v2" />
  <path d="M17 20v2" />
  <path d="M17 2v2" />
  <path d="M2 12h2" />
  <path d="M2 17h2" />
  <path d="M2 7h2" />
  <path d="M20 12h2" />
  <path d="M20 17h2" />
  <path d="M20 7h2" />
  <path d="M7 20v2" />
  <path d="M7 2v2" />
  <rect x="4" y="4" width="16" height="16" rx="2" />
  <rect x="8" y="8" width="8" height="8" rx="1" />`,"circuit-board":`<rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M11 9h4a2 2 0 0 0 2-2V3" />
  <circle cx="9" cy="9" r="2" />
  <path d="M7 21v-4a2 2 0 0 1 2-2h4" />
  <circle cx="15" cy="15" r="2" />`,gpu:`<path d="M2 17h18a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H2" />
  <path d="M2 21V3" />
  <path d="M7 17v3a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-3" />
  <circle cx="16" cy="11" r="2" />
  <circle cx="8" cy="11" r="2" />`,"memory-stick":`<path d="M12 12v-2" />
  <path d="M12 18v-2" />
  <path d="M16 12v-2" />
  <path d="M16 18v-2" />
  <path d="M2 11h1.5" />
  <path d="M20 18v-2" />
  <path d="M20.5 11H22" />
  <path d="M4 18v-2" />
  <path d="M8 12v-2" />
  <path d="M8 18v-2" />
  <rect x="2" y="6" width="20" height="10" rx="2" />`,"pc-case":`<rect width="14" height="20" x="5" y="2" rx="2" />
  <path d="M15 14h.01" />
  <path d="M9 6h6" />
  <path d="M9 10h6" />`,"hard-drive":`<path d="M10 16h.01" />
  <path d="M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
  <path d="M21.946 12.013H2.054" />
  <path d="M6 16h.01" />`,fan:`<path d="M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618z" />
  <path d="M12 12v.01" />`,keyboard:`<path d="M10 8h.01" />
  <path d="M12 12h.01" />
  <path d="M14 8h.01" />
  <path d="M16 12h.01" />
  <path d="M18 8h.01" />
  <path d="M6 8h.01" />
  <path d="M7 16h10" />
  <path d="M8 12h.01" />
  <rect width="20" height="16" x="2" y="4" rx="2" />`,headphones:'<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />',"plug-zap":`<path d="M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z" />
  <path d="m2 22 3-3" />
  <path d="M7.5 13.5 10 11" />
  <path d="M10.5 16.5 13 14" />
  <path d="m18 3-4 4h6l-4 4" />`,wifi:`<path d="M12 20h.01" />
  <path d="M2 8.82a15 15 0 0 1 20 0" />
  <path d="M5 12.859a10 10 0 0 1 14 0" />
  <path d="M8.5 16.429a5 5 0 0 1 7 0" />`,box:`<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
  <path d="m3.3 7 8.7 5 8.7-5" />
  <path d="M12 22V12" />`,boxes:`<path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z" />
  <path d="m7 16.5-4.74-2.85" />
  <path d="m7 16.5 5-3" />
  <path d="M7 16.5v5.17" />
  <path d="M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z" />
  <path d="m17 16.5-5-3" />
  <path d="m17 16.5 4.74-2.85" />
  <path d="M17 16.5v5.17" />
  <path d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z" />
  <path d="M12 8 7.26 5.15" />
  <path d="m12 8 4.74-2.85" />
  <path d="M12 13.5V8" />`,"shopping-cart":`<path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18" />
  <path d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25" />
  <circle cx="18" cy="20" r="2" />
  <circle cx="8" cy="20" r="2" />`,"list-filter":`<path d="M2 5h20" />
  <path d="M6 12h12" />
  <path d="M9 19h6" />`,check:'<path d="M20 6 9 17l-5-5" />',info:`<circle cx="12" cy="12" r="10" />
  <path d="M12 16v-4" />
  <path d="M12 8h.01" />`,"circle-check":`<circle cx="12" cy="12" r="10" />
  <path d="m16 9-5.5 5.5L8 12" />`,"circle-alert":`<circle cx="12" cy="12" r="10" />
  <line x1="12" x2="12" y1="8" y2="12" />
  <line x1="12" x2="12.01" y1="16" y2="16" />`,"settings-2":`<path d="M14 17H5" />
  <path d="M19 7h-9" />
  <circle cx="17" cy="17" r="3" />
  <circle cx="7" cy="7" r="3" />`,search:`<path d="m21 21-4.34-4.34" />
  <circle cx="11" cy="11" r="8" />`,expand:`<path d="m15 15 6 6" />
  <path d="m15 9 6-6" />
  <path d="M21 16v5h-5" />
  <path d="M21 8V3h-5" />
  <path d="M3 16v5h5" />
  <path d="m3 21 6-6" />
  <path d="M3 8V3h5" />
  <path d="M9 9 3 3" />`,shrink:`<path d="m15 15 6 6m-6-6v4.8m0-4.8h4.8" />
  <path d="M9 19.8V15m0 0H4.2M9 15l-6 6" />
  <path d="M15 4.2V9m0 0h4.8M15 9l6-6" />
  <path d="M9 4.2V9m0 0H4.2M9 9 3 3" />`,lightbulb:`<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
  <path d="M9 18h6" />
  <path d="M10 22h4" />`,power:`<path d="M12 2v10" />
  <path d="M18.4 6.6a9 9 0 1 1-12.77.04" />`,copy:`<rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />`,download:`<path d="M12 15V3" />
  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
  <path d="m7 10 5 5 5-5" />`,save:`<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
  <path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" />
  <path d="M7 3v4a1 1 0 0 0 1 1h7" />`,bookmark:'<path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />',"trash-2":`<path d="M10 11v6" />
  <path d="M14 11v6" />
  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
  <path d="M3 6h18" />
  <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />`,"glass-water":`<path d="M5.116 4.104A1 1 0 0 1 6.11 3h11.78a1 1 0 0 1 .994 1.105L17.19 20.21A2 2 0 0 1 15.2 22H8.8a2 2 0 0 1-2-1.79z" />
  <path d="M6 12a5 5 0 0 1 6 0 5 5 0 0 0 6 0" />`,printer:`<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
  <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
  <rect x="6" y="14" width="12" height="8" rx="1" />`,"message-circle":'<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z" />',"clipboard-list":`<rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
  <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
  <path d="M12 11h4" />
  <path d="M12 16h4" />
  <path d="M8 11h.01" />
  <path d="M8 16h.01" />`,"package-check":`<path d="M12 22V12" />
  <path d="m16 17 2 2 4-4" />
  <path d="M21 11.127V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.32-.753" />
  <path d="M3.29 7 12 12l8.71-5" />
  <path d="m7.5 4.27 8.997 5.148" />`,zap:'<path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z" />',wallet:`<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
  <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />`,layers:`<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
  <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
  <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />`,"user-round":`<circle cx="12" cy="8" r="5" />
  <path d="M20 21a8 8 0 0 0-16 0" />`,"scan-line":`<path d="M3 7V5a2 2 0 0 1 2-2h2" />
  <path d="M17 3h2a2 2 0 0 1 2 2v2" />
  <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
  <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
  <path d="M7 12h10" />`,"maximize-2":`<path d="M15 3h6v6" />
  <path d="m21 3-7 7" />
  <path d="m3 21 7-7" />
  <path d="M9 21H3v-6" />`,"move-3d":`<path d="M5 3v16h16" />
  <path d="m5 19 6-6" />
  <path d="m2 6 3-3 3 3" />
  <path d="m18 16 3 3-3 3" />`,"panel-top":`<rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M3 9h18" />`,"panels-top-left":`<rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M3 9h18" />
  <path d="M9 21V9" />`,"monitor-cog":`<path d="M12 17v4" />
  <path d="m14.305 7.53.923-.382" />
  <path d="m15.228 4.852-.923-.383" />
  <path d="m16.852 3.228-.383-.924" />
  <path d="m16.852 8.772-.383.923" />
  <path d="m19.148 3.228.383-.924" />
  <path d="m19.53 9.696-.382-.924" />
  <path d="m20.772 4.852.924-.383" />
  <path d="m20.772 7.148.924.383" />
  <path d="M22 13v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7" />
  <path d="M8 21h8" />
  <circle cx="18" cy="6" r="3" />`,"box-select":`<path d="M5 3a2 2 0 0 0-2 2" />
  <path d="M19 3a2 2 0 0 1 2 2" />
  <path d="M21 19a2 2 0 0 1-2 2" />
  <path d="M5 21a2 2 0 0 1-2-2" />
  <path d="M9 3h1" />
  <path d="M9 21h1" />
  <path d="M14 3h1" />
  <path d="M14 21h1" />
  <path d="M3 9v1" />
  <path d="M21 9v1" />
  <path d="M3 14v1" />
  <path d="M21 14v1" />`,"share-2":`<circle cx="18" cy="5" r="3" />
  <circle cx="6" cy="12" r="3" />
  <circle cx="18" cy="19" r="3" />
  <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
  <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />`,send:`<path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z" />
  <path d="M20.7 3.3 9.34 14.66" />`,"refresh-cw":`<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
  <path d="M21 3v5h-5" />
  <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
  <path d="M8 16H3v5" />`,"lightbulb-off":`<path d="M16.8 11.2c.8-.9 1.2-2 1.2-3.2a6 6 0 0 0-9.3-5" />
  <path d="m2 2 20 20" />
  <path d="M6.3 6.3a4.67 4.67 0 0 0 1.2 5.2c.7.7 1.3 1.5 1.5 2.5" />
  <path d="M9 18h6" />
  <path d="M10 22h4" />`,eye:`<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
  <circle cx="12" cy="12" r="3" />`,"eye-off":`<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49" />
  <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
  <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
  <path d="m2 2 20 20" />`,ruler:`<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z" />
  <path d="m14.5 12.5 2-2" />
  <path d="m11.5 9.5 2-2" />
  <path d="m8.5 6.5 2-2" />
  <path d="m17.5 15.5 2-2" />`,cable:`<path d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z" />
  <path d="M17 21v-2" />
  <path d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10" />
  <path d="M21 21v-2" />
  <path d="M3 5V3" />
  <path d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z" />
  <path d="M7 5V3" />`,"ethernet-port":`<path d="M10 8v1" />
  <path d="M14 8v1" />
  <path d="M18 8v1" />
  <path d="M19 17a2 2 0 0 0-1.765 1.059l-.47.882A2 2 0 0 1 15 20H9a2 2 0 0 1-1.765-1.059l-.47-.882A2 2 0 0 0 5 17H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2z" />
  <path d="M6 8v1" />`,"sliders-horizontal":`<path d="M10 5H3" />
  <path d="M12 19H3" />
  <path d="M14 3v4" />
  <path d="M16 17v4" />
  <path d="M21 12h-9" />
  <path d="M21 19h-5" />
  <path d="M21 5h-7" />
  <path d="M8 10v4" />
  <path d="M8 12H3" />`,camera:`<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" />
  <circle cx="12" cy="13" r="3" />`,palette:`<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" />
  <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
  <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
  <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
  <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />`,"chart-column":`<path d="M3 3v16a2 2 0 0 0 2 2h16" />
  <path d="M18 17V9" />
  <path d="M13 17V5" />
  <path d="M8 17v-3" />`,"file-text":`<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
  <path d="M14 2v5a1 1 0 0 0 1 1h5" />
  <path d="M10 9H8" />
  <path d="M16 13H8" />
  <path d="M16 17H8" />`,"arrow-down":`<path d="M12 5v14" />
  <path d="m19 12-7 7-7-7" />`,"external-link":`<path d="M15 3h6v6" />
  <path d="M10 14 21 3" />
  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />`,pencil:`<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
  <path d="m15 5 4 4" />`,"clock-3":`<circle cx="12" cy="12" r="10" />
  <path d="M12 6v6h4" />`,"x-circle":`<circle cx="12" cy="12" r="10" />
  <path d="m15 9-6 6" />
  <path d="m9 9 6 6" />`,"code-xml":`<path d="m18 16 4-4-4-4" />
  <path d="m6 8-4 4 4 4" />
  <path d="m14.5 4-5 16" />`,crosshair:`<circle cx="12" cy="12" r="10" />
  <line x1="22" x2="18" y1="12" y2="12" />
  <line x1="6" x2="2" y1="12" y2="12" />
  <line x1="12" x2="12" y1="6" y2="2" />
  <line x1="12" x2="12" y1="22" y2="18" />`,aperture:`<circle cx="12" cy="12" r="10" />
  <path d="m14.31 8 5.74 9.94" />
  <path d="M9.69 8h11.48" />
  <path d="m7.38 12 5.74-9.94" />
  <path d="M9.69 16 3.95 6.06" />
  <path d="M14.31 16H2.83" />
  <path d="m16.62 12-5.74 9.94" />`,"monitor-dot":`<path d="M12 17v4" />
  <path d="M22 12.307V15a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8.693" />
  <path d="M8 21h8" />
  <circle cx="19" cy="6" r="3" />`,snowflake:`<path d="m10 20-1.25-2.5L6 18" />
  <path d="M10 4 8.75 6.5 6 6" />
  <path d="m14 20 1.25-2.5L18 18" />
  <path d="m14 4 1.25 2.5L18 6" />
  <path d="m17 21-3-6h-4" />
  <path d="m17 3-3 6 1.5 3" />
  <path d="M2 12h6.5L10 9" />
  <path d="m20 10-1.5 2 1.5 2" />
  <path d="M22 12h-6.5L14 15" />
  <path d="m4 10 1.5 2L4 14" />
  <path d="m7 21 3-6-1.5-3" />
  <path d="m7 3 3 6h4" />`,circle:'<circle cx="12" cy="12" r="10" />',gauge:`<path d="m12 14 4-4" />
  <path d="M3.34 19a10 10 0 1 1 17.32 0" />`,link:`<path d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13" />
  <path d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11" />
  <path d="m9 15 6-6" />`,package:`<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
  <path d="M12 22V12" />
  <polyline points="3.29 7 12 12 20.71 7" />
  <path d="m7.5 4.27 9 5.15" />`,usb:`<circle cx="10" cy="7" r="1" />
  <circle cx="4" cy="20" r="1" />
  <path d="M4.7 19.3 19 5" />
  <path d="m21 3-3 1 2 2Z" />
  <path d="M9.26 7.68 5 12l2 5" />
  <path d="m10 14 5 2 3.5-3.5" />
  <path d="m18 12 1-1 1 1-1 1Z" />`,computer:`<path d="M12 18h6" />
  <path d="M6 18h.01" />
  <path d="M8 6h1" />
  <rect x="2" y="14" width="20" height="8" rx="2" />
  <rect x="4" y="2" width="16" height="12" rx="2" />`,"shield-check":`<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
  <path d="m9 12 2 2 4-4" />`,hammer:`<path d="m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9" />
  <path d="m18 15 4-4" />
  <path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5" />`};var ae=(i,e=document)=>e.querySelector(i),an=(i,e=document)=>[...e.querySelectorAll(i)],Fe=(i,e=20)=>`<svg aria-hidden="true" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${js[i]||js.box}</svg>`;var xt=(i,e,t,n="")=>`<button type="button" class="ctl" data-do="${i}" aria-label="${Ue(t)}" title="${Ue(t)}" ${n}>${Fe(e,19)}</button>`,zn=(i,e,t="arrow-right",n="")=>`<button class="btn ${n}" data-do="${i}">${e}${t?Fe(t,18):""}</button>`,Qi=(i,e,t="link")=>`<a class="${t}" href="${Ue(i)}" target="_blank" rel="noopener noreferrer">${e} ${Fe("arrow-up-right",16)}</a>`,si=i=>i?.owner?"\u81EA\u5099":i?.price==null?"\u53E6\u8A62":It(i.price),yn=ae("#root"),wt=ae("#dialog"),Si={aurora:"\u6975\u5149",static:"\u6046\u4EAE",rainbow:"\u5F69\u8679",breath:"\u547C\u5438",off:"\u95DC\u71C8"},Ct=Ft.get("prices",{}),qr=ai("cpu")[0]?.date?.replaceAll("-",".")||"",Ai=Nt.filter(i=>i!=="ssd2").flatMap(i=>ai(i).map(e=>({...e,key:i})));var Vs=i=>`<span class="status ${i.warnings.length?"warn":i.missing.length||i.pending.length?"wait":""}">${Fe(i.warnings.length?"circle-alert":i.missing.length||i.pending.length?"info":"circle-check",16)} ${i.status}</span>`,ic='<a class="word" href="index.html"><b><span style="color:#94c7ff">ET.</span> PC LAB</b></a>',xd=0;function Jt(i){let e=ae("#toast");e.textContent=i,e.hidden=!1,clearTimeout(xd),xd=setTimeout(()=>e.hidden=!0,3200)}function on(i,e,t=""){wt.className=t,wt.innerHTML=`<div class="dialog-head"><h2>${i}</h2>${xt("close","x","\u95DC\u9589")}</div><div class="dialog-main">${e}</div>`,wt.open||wt.showModal(),ae(".dialog-main").scrollTop=0}async function Yr(i){try{return await navigator.clipboard.writeText(i),Jt("\u5DF2\u8907\u88FD\u5230\u526A\u8CBC\u7C3F"),!0}catch{return on("\u8ACB\u8907\u88FD\u4EE5\u4E0B\u5167\u5BB9",`<textarea id="manual" rows="8" readonly>${Ue(i)}</textarea>`),ae("#manual").select(),!1}}var es=(i,e,t)=>`<div class="headline"><div class="kicker">${i}</div><h1>${e}</h1><p>${t}</p></div>`,wd=i=>`<span class="kicker">${i}</span>`;function _2(){ae("#footer").innerHTML=`<div class="wrap"><div class="between foot-top">${ic}<div class="row"><a href="../gallery.html" target="_top">\u4F5C\u54C1\u5C55\u5EF3</a><a href="saved.html">\u5DF2\u5B58\u6E05\u55AE</a><a href="admin.html">\u5E97\u52D9\u8A66\u7528</a></div></div><div class="between legal"><span>\u6A21\u578B\u8207\u50F9\u683C\u4F9B\u8A66\u7B97\uFF0C\u8A2D\u5B9A\u50C5\u5132\u5B58\u5728\u9019\u53F0\u88DD\u7F6E\u3002</span><a href="source.html">\u884C\u60C5\u8207\u6E2C\u8A66\u4F86\u6E90 ${Fe("arrow-up-right",14)}</a></div></div>`}function yd(i){let e=[["index","\u9996\u9801"],["systems","\u4E3B\u6A5F\u65B9\u6848"],["builder","3D \u7D44\u88DD"],["saved","\u914D\u55AE\u6BD4\u8F03"],["admin","\u5E97\u52D9\u8A66\u7528"]];ae("#bar").innerHTML=`<div class="wrap top">${ic}<nav id="nav">${e.map(([t,n])=>`<a href="${t}.html" ${i===t?'aria-current="page"':""}>${n}</a>`).join("")}</nav><div class="actions"><a href="saved.html" class="save-btn" aria-label="\u5DF2\u5B58\u6E05\u55AE">${Fe("bookmark",21)}<i id="saveCount"></i></a><a class="btn consult" href="contact.html">\u9700\u6C42\u55AE ${Fe("arrow-up-right",17)}</a><button id="menu" class="ctl mobile" aria-controls="nav" aria-expanded="false" aria-label="\u9078\u55AE">${Fe("menu")}</button></div></div>`,ae("#menu").onclick=()=>{let t=ae("#bar").classList.toggle("open");ae("#menu").setAttribute("aria-expanded",t),ae("#menu").innerHTML=Fe(t?"x":"menu")},document.addEventListener("keydown",t=>{t.key==="Escape"&&ae("#bar.open")&&ae("#menu").click()}),Zr(),_2()}function Zr(){let i=Ft.get("saved",[]).length;ae("#saveCount").textContent=i||""}function Jr(i,e=!1){return`<div class="swatches" aria-label="RGB \u71C8\u5149\u984F\u8272"><button data-mode="aurora" class="sw aurora" title="\u6975\u5149" aria-label="\u6975\u5149" aria-pressed="${i.mode==="aurora"}"></button>${sh.map((t,n)=>`<button data-color="${t}" class="sw" style="--sw:${t}" aria-label="${["\u85CD\u8272","\u51B0\u9752","\u7D2B\u8272","\u7C89\u8272","\u6A58\u7D05","\u7DA0\u8272","\u51B7\u767D"][n]}" aria-pressed="${i.color===t&&["static","breath"].includes(i.mode)}"></button>`).join("")}${e?`<label class="sw custom" title="\u81EA\u8A02\u71C8\u8272" style="--sw:${Ue(i.color)}">${Fe("plus",16)}<input type="color" aria-label="\u81EA\u8A02\u71C8\u8272" value="${Ue(i.color)}" id="color"></label>`:""}</div>`}function Hl(i=!1){return`<div class="plans">${[2,0,1].map(e=>{let t=Vn[e],n=dn(hn(e),Ct),s=Pn(n);return`<article class="plan-card ${t.id}"><div class="plan-img"><img loading="lazy" src="assets/${t.id}.webp" alt="${t.title} \u4E3B\u6A5F\u793A\u610F\u5716"></div><div class="plan-copy"><span>${t.line}</span><h3>${t.title}</h3><p>${n.cpu?.name}<br>${n.gpu?.chip} \xB7 ${n.ram?.gb}GB RAM</p>${i?`<p class="muted">${t.note}</p><details><summary>\u5B8C\u6574\u96F6\u4EF6\u8207\u8A66\u7B97 ${Fe("chevron-down",16)}</summary>${s.chosen.map(r=>`<div class="mini-item"><span>${Ue(n[r].name)}</span><b>${si(n[r])}</b></div>`).join("")}</details>`:""}<div class="cost"><strong>${It(s.sum)}</strong><small>\u53C3\u8003</small></div><a class="plan-start" href="builder.html#preset=${e}">${i?"\u8F09\u5165\u4E26\u8ABF\u6574":"\u81EA\u8A02\u914D\u7F6E"} ${Fe("arrow-right",17)}</a></div></article>`}).join("")}</div>`}var Hs=()=>`<div class="source-line">${Fe("clock-3",15)} ${qr} \u539F\u50F9\u5C4B\u901A\u8DEF\u5FEB\u7167\uFF0C\u90E8\u5206\u70BA\u642D\u6A5F\u50F9\u3002\u73FE\u8CA8\u8207\u7D44\u88DD\u5DE5\u8CC7\u53E6\u8A62\u3002<a href="source.html">\u8A08\u50F9\u8AAA\u660E ${Fe("arrow-up-right",14)}</a></div>`,bd="https://www.coolpc.com.tw/evaluate.php";function sc(i=!1){return`<div class="studio ${i?"large":""}"><div class="lines"></div><div class="pad-floor"></div><div class="rig-view" aria-label="\u81EA\u8A02\u4E3B\u6A5F 3D \u5916\u89C0\uFF0C\u62D6\u66F3\u65CB\u8F49\u3001\u6EFE\u8F2A\u7E2E\u653E"></div><div class="scene-controls">${xt("expand","expand","\u653E\u5927\u6AA2\u8996")}${xt("rotate","orbit","\u81EA\u52D5\u65CB\u8F49",'aria-pressed="false"')}${xt("reset-view","rotate-ccw","\u91CD\u8A2D\u8996\u89D2")}${i?xt("plus","plus","\u62C9\u8FD1")+xt("minus","minus","\u62C9\u9060"):""}</div><div class="orbit-help">${Fe("rotate-3d",19)} \u62D6\u66F3\u65CB\u8F49<span> \xB7 \u6EFE\u8F2A\u7E2E\u653E</span></div></div>`}async function rc(i,e,t,n=0){let s=ae(".rig-view"),r=s.closest(".studio"),a,o=!1,c=`<img class="standin" src="assets/${Vn[n].id}.webp" alt="${Vn[n].title} \u6A21\u64EC\u6A5F\u6BBC\u793A\u610F">`;s.innerHTML=c;try{let{mountRig:u}=await Promise.resolve().then(()=>(vd(),_d));a=u(s,{parts:dn(i,Ct),mode:i.mode,color:i.color,intensity:i.intensity,hero:e,onSelect:t}),ae(".standin",s)?.remove()}catch(u){s.innerHTML=c,r.classList.add("limited"),ae(".orbit-help",r).textContent="\u76EE\u524D\u70BA\u793A\u610F\u5716\uFF0C\u8ACB\u555F\u7528 WebGL 2 \u67E5\u770B 3D",console.warn("3D fallback",u.message)}let l=()=>{o&&(o=!1,a?.update({spin:o}),ae("[data-do=rotate]",r).setAttribute("aria-pressed",!1))};s.addEventListener("pointerdown",l),s.addEventListener("wheel",l,{passive:!0});let h=()=>{r.classList.toggle("imax"),document.body.classList.toggle("locked",r.classList.contains("imax")),ae("[data-do=expand]",r).innerHTML=Fe(r.classList.contains("imax")?"shrink":"expand")};return document.addEventListener("keydown",u=>{u.key==="Escape"&&r.classList.contains("imax")&&!wt.open&&h()}),r.addEventListener("click",u=>{let d=u.target.closest("[data-do]")?.dataset.do;if(d==="expand")return h();a&&(d==="rotate"&&(o=!o,a.update({spin:o}),ae("[data-do=rotate]",r).setAttribute("aria-pressed",o)),d==="reset-view"&&(o=!1,a.update({spin:o,focus:null}),a.view("reset"),ae("[data-do=rotate]",r).setAttribute("aria-pressed",!1)),["plus","minus"].includes(d)&&(l(),a.zoom(d==="plus"?1:-1)))}),a}wt.addEventListener("click",i=>{(i.target===wt||i.target.closest("[data-do=close]"))&&wt.close()});var ac={225:{image:"assets/retail/225.jpg",source:"https://24h.pchome.com.tw/prod/DRAI7J-1900JV47I",label:"PChome \u5546\u54C1\u5716"},7700:{image:"assets/retail/7700.jpg",source:"https://24h.pchome.com.tw/prod/DRAI7U-A900JNQG4",label:"PChome \u5546\u54C1\u5716"},12400:{image:"assets/retail/12400.jpg",source:"https://24h.pchome.com.tw/prod/DRAI3X-1900JZJMW",label:"PChome \u5546\u54C1\u5716"},14100:{image:"assets/retail/14100.jpg",source:"https://24h.pchome.com.tw/prod/DSBC0B-A900IYCLF",label:"PChome \u5546\u54C1\u5716"},14400:{image:"assets/retail/14400.jpg",source:"https://24h.pchome.com.tw/prod/DRAI63-1900K46T9",label:"PChome \u5546\u54C1\u5716"},14700:{image:"assets/retail/14700.jpg",source:"https://24h.pchome.com.tw/prod/DRAI63-1900K1LY0",label:"PChome \u5546\u54C1\u5716"},b850:{image:"assets/retail/b850.jpg",source:"https://www.coolpc.com.tw/eval/5/asustufb850mpluswifi.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"9800x3d":{image:"assets/retail/9800x3d.jpg",source:"https://www.coolpc.com.tw/eval/4/amd9800x3d.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},xr:{image:"assets/retail/xr.jpg",source:"https://www.coolpc.com.tw/eval/14/montechxr.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},rtx5070:{image:"assets/retail/rtx5070.jpg",source:"https://www.coolpc.com.tw/eval/12/giga5070goc12g.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"nv3-1t":{image:"assets/retail/nv3-1t.jpg",source:"https://www.coolpc.com.tw/eval/7/kingstonnv3.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},ram32rgb:{image:"assets/retail/ram32rgb.jpg",source:"https://www.coolpc.com.tw/eval/6/xpglancerbladergb.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},aio360:{image:"assets/retail/aio360.jpg",source:"https://www.coolpc.com.tw/eval/11/asustuflciii360.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},psu850:{image:"assets/retail/psu850.jpg",source:"https://www.coolpc.com.tw/eval/15/montechcenturyii.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},mag120:{image:"assets/retail/mag120.jpg",source:"https://www.coolpc.com.tw/eval/16/msif120x3.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},ram32w:{image:"assets/retail/ram32w.jpg",source:"https://www.coolpc.com.tw/eval/6/xpglancerbladergbw.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},b760:{image:"assets/retail/b760.jpg",source:"https://www.coolpc.com.tw/eval/5/asusb760mawificsm.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},rtx5070w:{image:"assets/retail/rtx5070w.jpg",source:"https://www.coolpc.com.tw/eval/12/giga5070aerooc12g.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},aio360w:{image:"assets/retail/aio360w.jpg",source:"https://www.coolpc.com.tw/eval/11/asustuflciii360.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},xrw:{image:"assets/retail/xrw.jpg",source:"https://www.coolpc.com.tw/eval/14/montechxrw.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},mag120w:{image:"assets/retail/mag120w.jpg",source:"https://www.coolpc.com.tw/eval/16/msif120x3w.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},ram16:{image:"assets/retail/ram16.jpg",source:"https://www.coolpc.com.tw/eval/6/xpglancerbladed5s.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},b650:{image:"assets/retail/b650.jpg",source:"https://www.coolpc.com.tw/eval/5/asrockb650mprors.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},rtx5060:{image:"assets/retail/rtx5060.jpg",source:"https://www.coolpc.com.tw/eval/12/giga5060wfmaxoc8g.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},psu650:{image:"assets/retail/psu650.jpg",source:"https://www.coolpc.com.tw/eval/15/montechgama3650a3.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},air120:{image:"assets/retail/air120.jpg",source:"https://www.coolpc.com.tw/eval/10/cmhyper212spectrumv3.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},air100:{image:"assets/retail/air100.jpg",source:"https://www.coolpc.com.tw/eval/14/montechair100argb.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"9850x3d":{image:"assets/retail/9850x3d.jpg",source:"https://www.coolpc.com.tw/eval/4/amd9850x3d.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"9900x3d":{image:"assets/retail/9900x3d.jpg",source:"https://www.coolpc.com.tw/eval/4/amd9900x3d.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"9950x3d":{image:"assets/retail/9950x3d.jpg",source:"https://www.coolpc.com.tw/eval/4/amd9900x3d.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"5800x3d":{image:"assets/retail/5800x3d.jpg",source:"https://www.coolpc.com.tw/eval/4/amd5800x3d10y.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},b650g:{image:"assets/retail/b650g.jpg",source:"https://www.coolpc.com.tw/eval/5/msib650mgpluswifi.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},b850ice:{image:"assets/retail/b850ice.jpg",source:"https://www.coolpc.com.tw/eval/5/gigab850aoruselitewifi7ice.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},b850i:{image:"assets/retail/b850i.jpg",source:"https://www.coolpc.com.tw/eval/5/msib850iedgetiwifi.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},x870e:{image:"assets/retail/x870e.jpg",source:"https://www.coolpc.com.tw/eval/5/msix870etomahawkwifi.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},b550:{image:"assets/retail/b550.jpg",source:"https://www.coolpc.com.tw/eval/5/msib550mprovdhwifi.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},b760d4:{image:"assets/retail/b760d4.jpg",source:"https://www.coolpc.com.tw/eval/5/asusb760mawifid4csm.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},b760e:{image:"assets/retail/b760e.jpg",source:"https://www.coolpc.com.tw/eval/5/msiprob760meddr4.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},b860:{image:"assets/retail/b860.jpg",source:"https://www.coolpc.com.tw/eval/5/msib860mmotarwifi.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},b760m:{image:"assets/retail/b760m.jpg",source:"https://www.coolpc.com.tw/eval/5/msiprob760mawifi.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},z890:{image:"assets/retail/z890.jpg",source:"https://www.coolpc.com.tw/eval/5/msiz890tomahawkwifi.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},ram32:{image:"assets/retail/ram32.jpg",source:"https://www.coolpc.com.tw/eval/6/xpglancerbladed5x2w.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},ram32cl30:{image:"assets/retail/ram32cl30.jpg",source:"https://www.coolpc.com.tw/eval/6/xpglancerrgbw.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},ram64rgb:{image:"assets/retail/ram64rgb.jpg",source:"https://www.coolpc.com.tw/eval/6/xpglancerbladergb.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},ram64w:{image:"assets/retail/ram64w.jpg",source:"https://www.coolpc.com.tw/eval/6/xpglancerbladergbw.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},dw32:{image:"assets/retail/dw32.jpg",source:"https://www.coolpc.com.tw/eval/6/biwindw100rgb.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},dw48:{image:"assets/retail/dw48.jpg",source:"https://www.coolpc.com.tw/eval/6/biwindw100rgb.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},fury32:{image:"assets/retail/fury32.jpg",source:"https://www.coolpc.com.tw/eval/6/kingstond5furyx2.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},fury64:{image:"assets/retail/fury64.jpg",source:"https://www.coolpc.com.tw/eval/6/kingstond5furyx2rgb.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},veng32:{image:"assets/retail/veng32.jpg",source:"https://www.coolpc.com.tw/eval/6/corsairvengeanced5x2.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},veng32rgb:{image:"assets/retail/veng32rgb.jpg",source:"https://www.coolpc.com.tw/eval/6/corsairvengeanced5x2rgb.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"d4-8":{image:"assets/retail/d4-8.jpg",source:"https://www.coolpc.com.tw/eval/6/umax8gd43200.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},veng128:{image:"assets/retail/veng128.jpg",source:"https://www.coolpc.com.tw/eval/6/corsairvengeanced5x2b.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"d4-32":{image:"assets/retail/d4-32.jpg",source:"https://www.coolpc.com.tw/eval/6/xpgd10x2.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"d4-dual":{image:"assets/retail/d4-dual.jpg",source:"https://www.coolpc.com.tw/eval/6/umax8x2d43200.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},rtx3050:{image:"assets/retail/rtx3050.jpg",source:"https://www.coolpc.com.tw/eval/12/giga3050wfocv28g.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"rtx3050-6":{image:"assets/retail/rtx3050-6.jpg",source:"https://www.coolpc.com.tw/eval/12/asus3050o6g.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},rtx5050:{image:"assets/retail/rtx5050.jpg",source:"https://www.coolpc.com.tw/eval/12/msi50508gshoadow2xoc.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},rtx5050solo:{image:"assets/retail/rtx5050solo.jpg",source:"https://www.coolpc.com.tw/eval/12/zotac5050solo.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},rtx5060w:{image:"assets/retail/rtx5060w.jpg",source:"https://www.coolpc.com.tw/eval/12/msi50608gvenyus2xocw.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},rtx5060g:{image:"assets/retail/rtx5060g.jpg",source:"https://www.coolpc.com.tw/eval/12/msi50608ggtriooc.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},rtx5060solo:{image:"assets/retail/rtx5060solo.jpg",source:"https://www.coolpc.com.tw/eval/12/zotac5060solo.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},rtx5060ti8:{image:"assets/retail/rtx5060ti8.jpg",source:"https://www.coolpc.com.tw/eval/12/giga5060tiwfo8g.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},rtx5060ti:{image:"assets/retail/rtx5060ti.jpg",source:"https://www.coolpc.com.tw/eval/12/giga5060tiwfoc16g.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},rtx5060tiw:{image:"assets/retail/rtx5060tiw.jpg",source:"https://www.coolpc.com.tw/eval/12/giga5060tieagleocice16.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},rtx5070s:{image:"assets/retail/rtx5070s.jpg",source:"https://www.coolpc.com.tw/eval/12/msi507012gchadow2xoc.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},rtx5070sff:{image:"assets/retail/rtx5070sff.jpg",source:"https://www.coolpc.com.tw/eval/12/giga5070wfocsff.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},rtx5070x3:{image:"assets/retail/rtx5070x3.jpg",source:"https://www.coolpc.com.tw/eval/12/inno3d5070ichillx3.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},rtx5070g:{image:"assets/retail/rtx5070g.jpg",source:"https://www.coolpc.com.tw/eval/12/msi507012ggtriooc.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},rtx5070ti:{image:"assets/retail/rtx5070ti.jpg",source:"https://www.coolpc.com.tw/eval/12/giga5070tiwfocsff16g.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},rtx5070tis:{image:"assets/retail/rtx5070tis.jpg",source:"https://www.coolpc.com.tw/eval/12/msi5070ti16gshadow3xoc.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},rtx5070tia:{image:"assets/retail/rtx5070tia.jpg",source:"https://www.coolpc.com.tw/eval/12/zotc5070ti16goc.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},rtx5080:{image:"assets/retail/rtx5080.jpg",source:"https://www.coolpc.com.tw/eval/12/msi508016gventus3xoc.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},rtx5080g:{image:"assets/retail/rtx5080g.jpg",source:"https://www.coolpc.com.tw/eval/12/msi508016ggtriooc.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},rx9060xt8:{image:"assets/retail/rx9060xt8.jpg",source:"https://www.coolpc.com.tw/eval/12/sapphirepulserx9060xt8g.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},rx9060xtw:{image:"assets/retail/rx9060xtw.jpg",source:"https://www.coolpc.com.tw/eval/12/gigarx9060xtgocice16g.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},rx9060xt:{image:"assets/retail/rx9060xt.jpg",source:"https://www.coolpc.com.tw/eval/12/asusrx9060xto16g.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},rx9070:{image:"assets/retail/rx9070.jpg",source:"https://www.coolpc.com.tw/eval/12/gigarx9070goc.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},rx9070xtw:{image:"assets/retail/rx9070xtw.jpg",source:"https://www.coolpc.com.tw/eval/12/gigarx9070xtgocice16g.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},rx9070xt:{image:"assets/retail/rx9070xt.jpg",source:"https://www.coolpc.com.tw/eval/12/gigarx9070xtgoc16g.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},rx9070xts:{image:"assets/retail/rx9070xts.jpg",source:"https://www.coolpc.com.tw/eval/12/sapphirepulesrx9070xtg16g.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"nv3-2t":{image:"assets/retail/nv3-2t.jpg",source:"https://www.coolpc.com.tw/eval/7/kingstonnv3.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"l900-512":{image:"assets/retail/l900-512.jpg",source:"https://www.coolpc.com.tw/eval/7/adatalegend900.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"nv3-4t":{image:"assets/retail/nv3-4t.jpg",source:"https://www.coolpc.com.tw/eval/7/kingstonnv3.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"l900-1t":{image:"assets/retail/l900-1t.jpg",source:"https://www.coolpc.com.tw/eval/7/adatalegend900.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"990p-1t":{image:"assets/retail/990p-1t.jpg",source:"https://www.coolpc.com.tw/eval/7/samsung990pro.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"l900-2t":{image:"assets/retail/l900-2t.jpg",source:"https://www.coolpc.com.tw/eval/7/adatalegend900.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"990p-2t":{image:"assets/retail/990p-2t.jpg",source:"https://www.coolpc.com.tw/eval/7/samsung990pro.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"ti9100-1t":{image:"assets/retail/ti9100-1t.jpg",source:"https://www.coolpc.com.tw/eval/7/zhitaitiplus9100.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"ti9100-2t":{image:"assets/retail/ti9100-2t.jpg",source:"https://www.coolpc.com.tw/eval/7/zhitaitiplus9100.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"ti9100-4t":{image:"assets/retail/ti9100-4t.jpg",source:"https://www.coolpc.com.tw/eval/7/zhitaitiplus9100.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"9100p-2t":{image:"assets/retail/9100p-2t.jpg",source:"https://www.coolpc.com.tw/eval/7/samsung9100pro.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"9100p-1t":{image:"assets/retail/9100p-1t.jpg",source:"https://www.coolpc.com.tw/eval/7/samsung9100pro.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"9100p-4t":{image:"assets/retail/9100p-4t.jpg",source:"https://www.coolpc.com.tw/eval/7/samsung9100pro.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"9100p-8t":{image:"assets/retail/9100p-8t.jpg",source:"https://www.coolpc.com.tw/eval/7/samsung9100pro.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},p300:{image:"assets/retail/p300.jpg",source:"https://www.coolpc.com.tw/eval/8/toshibap300.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},x300:{image:"assets/retail/x300.jpg",source:"https://www.coolpc.com.tw/eval/8/toshibax300.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},blue2:{image:"assets/retail/blue2.jpg",source:"https://www.coolpc.com.tw/eval/8/wdhddblue.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},blue4:{image:"assets/retail/blue4.jpg",source:"https://www.coolpc.com.tw/eval/8/wdhddblue.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"pa-miniw":{image:"assets/retail/pa-miniw.jpg",source:"https://www.coolpc.com.tw/eval/10/sapa120miniw.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"pa-mini":{image:"assets/retail/pa-mini.jpg",source:"https://www.coolpc.com.tw/eval/10/sapa120mini.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"pa-v3":{image:"assets/retail/pa-v3.jpg",source:"https://www.coolpc.com.tw/eval/10/trpa120v3.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"pa-sew":{image:"assets/retail/pa-sew.jpg",source:"https://www.coolpc.com.tw/eval/10/trpeerlessass120se.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"pa-v3w":{image:"assets/retail/pa-v3w.jpg",source:"https://www.coolpc.com.tw/eval/10/trpa120v3w.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"pa-ledw":{image:"assets/retail/pa-ledw.jpg",source:"https://www.coolpc.com.tw/eval/10/trpeerlessass120dgw.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"pa-led":{image:"assets/retail/pa-led.jpg",source:"https://www.coolpc.com.tw/eval/10/trpeerlessass120dg.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},pa140:{image:"assets/retail/pa140.jpg",source:"https://www.coolpc.com.tw/eval/10/sapa140bl.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},pa140w:{image:"assets/retail/pa140w.jpg",source:"https://www.coolpc.com.tw/eval/10/sapa140w.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},lc240:{image:"assets/retail/lc240.jpg",source:"https://www.coolpc.com.tw/eval/11/asuslc240n.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},lc360:{image:"assets/retail/lc360.jpg",source:"https://www.coolpc.com.tw/eval/11/asuslc360n.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},prime360w:{image:"assets/retail/prime360w.jpg",source:"https://www.coolpc.com.tw/eval/11/asusprimelcii360w.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},prime360:{image:"assets/retail/prime360.jpg",source:"https://www.coolpc.com.tw/eval/11/asusprimelcii360.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},aio240w:{image:"assets/retail/aio240w.jpg",source:"https://www.coolpc.com.tw/eval/11/asustuflciii240w.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},aio360lcd:{image:"assets/retail/aio360lcd.jpg",source:"https://www.coolpc.com.tw/eval/11/asustuflciii360argblcd.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},aio360lcdw:{image:"assets/retail/aio360lcdw.jpg",source:"https://www.coolpc.com.tw/eval/11/asustuflciii360argblcdw.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},psu750:{image:"assets/retail/psu750.jpg",source:"https://www.coolpc.com.tw/eval/15/montechgama3750a3.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},psu1050:{image:"assets/retail/psu1050.jpg",source:"https://www.coolpc.com.tw/eval/15/montechcenturyii.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},gamma850:{image:"assets/retail/gamma850.jpg",source:"https://www.coolpc.com.tw/eval/15/montechgama3850a3.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},psu1200:{image:"assets/retail/psu1200.jpg",source:"https://www.coolpc.com.tw/eval/15/montechcenturyii.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},gx750:{image:"assets/retail/gx750.jpg",source:"https://www.coolpc.com.tw/eval/15/focusgx750a30n.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},gx750w:{image:"assets/retail/gx750w.jpg",source:"https://www.coolpc.com.tw/eval/15/focusgx75031w.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},gx850:{image:"assets/retail/gx850.jpg",source:"https://www.coolpc.com.tw/eval/15/focusgx850a30n.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},gx1000:{image:"assets/retail/gx1000.jpg",source:"https://www.coolpc.com.tw/eval/15/focusgx1000a30n.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},air100lite:{image:"assets/retail/air100lite.jpg",source:"https://www.coolpc.com.tw/eval/14/montechair100lite.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},air100litew:{image:"assets/retail/air100litew.jpg",source:"https://www.coolpc.com.tw/eval/14/montechair100litew.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},air100w:{image:"assets/retail/air100w.jpg",source:"https://www.coolpc.com.tw/eval/14/montechair100argbw.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},kingw:{image:"assets/retail/kingw.jpg",source:"https://www.coolpc.com.tw/eval/14/montechking95prow.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},king:{image:"assets/retail/king.jpg",source:"https://www.coolpc.com.tw/eval/14/montechking95pro.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},ap201:{image:"assets/retail/ap201.jpg",source:"https://www.coolpc.com.tw/eval/14/asusap201.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},ap201w:{image:"assets/retail/ap201w.jpg",source:"https://www.coolpc.com.tw/eval/14/asusap201w.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},fan120w:{image:"assets/retail/fan120w.jpg",source:"https://www.coolpc.com.tw/eval/16/montechax120prow.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},fan120:{image:"assets/retail/fan120.jpg",source:"https://www.coolpc.com.tw/eval/16/montechax120pro.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},rx120:{image:"assets/retail/rx120.jpg",source:"https://www.coolpc.com.tw/eval/16/montechax120pro.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},rx120w:{image:"assets/retail/rx120w.jpg",source:"https://www.coolpc.com.tw/eval/16/montechax120prow.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},mr120:{image:"assets/retail/mr120.jpg",source:"https://www.coolpc.com.tw/eval/16/asusmr120.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},mr120w:{image:"assets/retail/mr120w.jpg",source:"https://www.coolpc.com.tw/eval/16/asusmr120w.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},tl120:{image:"assets/retail/tl120.jpg",source:"https://www.coolpc.com.tw/eval/16/satlc12prog.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},tl120w:{image:"assets/retail/tl120w.jpg",source:"https://www.coolpc.com.tw/eval/16/satlc12prow.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},w11home:{image:"assets/retail/w11home.jpg",source:"https://www.coolpc.com.tw/eval/29/windows11h.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},w11homeusb:{image:"assets/retail/w11homeusb.jpg",source:"https://www.coolpc.com.tw/eval/29/windows11hbox.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},w11pro:{image:"assets/retail/w11pro.jpg",source:"https://www.coolpc.com.tw/eval/29/wiindows11pro.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},w11prousb:{image:"assets/retail/w11prousb.jpg",source:"https://www.coolpc.com.tw/eval/29/windows11probox.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},vg249:{image:"assets/retail/vg249.jpg",source:"https://www.coolpc.com.tw/eval/13/asusvg249qm5f.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},vg259:{image:"assets/retail/vg259.jpg",source:"https://www.coolpc.com.tw/eval/13/asustufvg259q5a.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},vg279:{image:"assets/retail/vg279.jpg",source:"https://www.coolpc.com.tw/eval/13/asustufvg279q5a.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},qfx24:{image:"assets/retail/qfx24.jpg",source:"https://www.coolpc.com.tw/eval/13/msi274qfx24.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},qfe21:{image:"assets/retail/qfe21.jpg",source:"https://www.coolpc.com.tw/eval/13/msi275qfe21.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},upde14:{image:"assets/retail/upde14.jpg",source:"https://www.coolpc.com.tw/eval/13/msi275upde14.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},updf:{image:"assets/retail/updf.jpg",source:"https://www.coolpc.com.tw/eval/13/msi274updfe16m.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},upe16:{image:"assets/retail/upe16.jpg",source:"https://www.coolpc.com.tw/eval/13/msi272upqdolede16.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},upx24:{image:"assets/retail/upx24.jpg",source:"https://www.coolpc.com.tw/eval/13/msi272upqdx24.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},k120:{image:"assets/retail/k120.jpg",source:"https://www.coolpc.com.tw/eval/17/logik120.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},k380:{image:"assets/retail/k380.jpg",source:"https://www.coolpc.com.tw/eval/17/logik380s.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},k380w:{image:"assets/retail/k380w.jpg",source:"https://www.coolpc.com.tw/eval/17/logik380s.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"pro-x2":{image:"assets/retail/pro-x2.jpg",source:"https://www.coolpc.com.tw/eval/17/logigpx2rapid.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},falchion:{image:"assets/retail/falchion.jpg",source:"https://www.coolpc.com.tw/eval/17/asusrogfalchionrxlp.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"pro-x2w":{image:"assets/retail/pro-x2w.jpg",source:"https://www.coolpc.com.tw/eval/17/logigpx2rapid.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},falchionr:{image:"assets/retail/falchionr.jpg",source:"https://www.coolpc.com.tw/eval/17/asusrogfalchionrxlp.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},azothx:{image:"assets/retail/azothx.jpg",source:"https://www.coolpc.com.tw/eval/17/asusrogazothx.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},azoth:{image:"assets/retail/azoth.jpg",source:"https://www.coolpc.com.tw/eval/17/asusrogazoth96he.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},azothw:{image:"assets/retail/azothw.jpg",source:"https://www.coolpc.com.tw/eval/17/asusrogazoth96he.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},g102w:{image:"assets/retail/g102w.jpg",source:"https://www.coolpc.com.tw/eval/18/logig102rgbw.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},g102:{image:"assets/retail/g102.jpg",source:"https://www.coolpc.com.tw/eval/18/logig102rgb.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},g304:{image:"assets/retail/g304.jpg",source:"https://www.coolpc.com.tw/eval/18/logig304c.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},g304w:{image:"assets/retail/g304w.jpg",source:"https://www.coolpc.com.tw/eval/18/logig304c.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},death:{image:"assets/retail/death.jpg",source:"https://www.coolpc.com.tw/eval/18/razerdaessential.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},deathw:{image:"assets/retail/deathw.jpg",source:"https://www.coolpc.com.tw/eval/18/razerdaessentialw.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},v3:{image:"assets/retail/v3.jpg",source:"https://www.coolpc.com.tw/eval/18/razerdav3.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},v3hs:{image:"assets/retail/v3hs.jpg",source:"https://www.coolpc.com.tw/eval/18/razerdav3hs.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},pebble:{image:"assets/retail/pebble.jpg",source:"https://www.coolpc.com.tw/eval/22/creativepebbleb.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},pebblew:{image:"assets/retail/pebblew.jpg",source:"https://www.coolpc.com.tw/eval/22/creativepebblew.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},pebblesew:{image:"assets/retail/pebblesew.jpg",source:"https://www.coolpc.com.tw/eval/22/creativepebblesew.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},pebblese:{image:"assets/retail/pebblese.jpg",source:"https://www.coolpc.com.tw/eval/22/creativepebblese.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},pebblev3:{image:"assets/retail/pebblev3.jpg",source:"https://www.coolpc.com.tw/eval/22/creativepebblev30.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},pebblev3w:{image:"assets/retail/pebblev3w.jpg",source:"https://www.coolpc.com.tw/eval/22/creativepebblev3.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},bs2x:{image:"assets/retail/bs2x.jpg",source:"https://www.coolpc.com.tw/eval/22/razerblacksharkv2x.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},bs2xw:{image:"assets/retail/bs2xw.jpg",source:"https://www.coolpc.com.tw/eval/22/razerblacksharkv2xw.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},t2u:{image:"assets/retail/t2u.jpg",source:"https://www.coolpc.com.tw/eval/19/tplinkarchert2unano.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},t3u:{image:"assets/retail/t3u.jpg",source:"https://www.coolpc.com.tw/eval/19/tplinkarchert3u.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},tx20u:{image:"assets/retail/tx20u.jpg",source:"https://www.coolpc.com.tw/eval/19/tplinktx20unano.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},tx20up:{image:"assets/retail/tx20up.jpg",source:"https://www.coolpc.com.tw/eval/19/tplinktx20uplus.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},tx3000e:{image:"assets/retail/tx3000e.jpg",source:"https://www.coolpc.com.tw/eval/19/tplinktx3000e.jpg",label:"\u539F\u50F9\u5C4B\u5546\u54C1\u5716"},"7500f":{image:"assets/retail/7500f.jpg",source:"https://24h.pchome.com.tw/prod/DRAI4B-A900JNQK5",label:"PChome \u5546\u54C1\u5716"},"5600x":{image:"assets/retail/5600x.jpg",source:"https://24h.pchome.com.tw/prod/DRAI73-A900KKGBC",label:"PChome \u5546\u54C1\u5716"},"8400f":{image:"assets/retail/8400f.jpg",source:"https://24h.pchome.com.tw/prod/DRAI72-A900HGYBW",label:"PChome \u5546\u54C1\u5716"},"8600g":{image:"assets/retail/8600g.jpg",source:"https://24h.pchome.com.tw/prod/DRAI08-A900H4FQX",label:"PChome \u5546\u54C1\u5716"},"7800x3d":{image:"assets/retail/7800x3d.jpg",source:"https://24h.pchome.com.tw/prod/DRAI79-A900K128F",label:"PChome \u5546\u54C1\u5716"},"225f":{image:"assets/retail/225f.jpg",source:"https://24h.pchome.com.tw/prod/DRAI7J-1900JV474",label:"PChome \u5546\u54C1\u5716"},"9700x":{image:"assets/retail/9700x.jpg",source:"https://24h.pchome.com.tw/prod/DRAI7E-A900HPT11",label:"PChome \u5546\u54C1\u5716"},"250k":{image:"assets/retail/250k.jpg",source:"https://24h.pchome.com.tw/prod/DRAI7J-1900JV466",label:"PChome \u5546\u54C1\u5716"},gx850w:{image:"assets/retail/gx850w.jpg",source:"https://24h.pchome.com.tw/prod/DSAZ1I-A900I96B7",label:"PChome \u5546\u54C1\u5716"},gx1000w:{image:"assets/retail/gx1000w.jpg",source:"https://24h.pchome.com.tw/prod/DSAZ1I-A900IM2O7",label:"PChome \u5546\u54C1\u5716"},vg279w:{image:"assets/retail/vg279w.jpg",source:"https://24h.pchome.com.tw/prod/DSABW5-A900JS314",label:"PChome \u5546\u54C1\u5716"},"d4-16":{image:"assets/retail/d4-16.jpg",source:"https://24h.pchome.com.tw/prod/DRAC0H-A900B0JEQ",label:"PChome \u5546\u54C1\u5716"},blue6:{image:"assets/retail/blue6.jpg",source:"https://24h.pchome.com.tw/prod/DRAB26-A900K9J6J",label:"PChome \u5546\u54C1\u5716"},rtx5090:{image:"assets/retail/rtx5090.jpg",source:"https://24h.pchome.com.tw/prod/DRADLA-A900IC5ZL",label:"PChome \u5546\u54C1\u5716"},"14400f":{image:"assets/retail/14400f.jpg",source:"https://24h.pchome.com.tw/prod/DRAI02-A900HFO4D",label:"PChome \u5546\u54C1\u5716"},"9950x":{image:"assets/retail/9950x.jpg",source:"https://24h.pchome.com.tw/prod/DRAI7E-A900HP61M",label:"PChome \u5546\u54C1\u5716"},"9900x":{image:"assets/retail/9900x.jpg",source:"https://24h.pchome.com.tw/prod/DRAI7E-A900HP67L",label:"PChome \u5546\u54C1\u5716"},"9600x":{image:"assets/retail/9600x.jpg",source:"https://24h.pchome.com.tw/prod/DRAI7E-A900HP6MO",label:"PChome \u5546\u54C1\u5716"},"285k":{image:"assets/retail/285k.jpg",source:"https://24h.pchome.com.tw/prod/DRAI7J-A900I0BWX",label:"PChome \u5546\u54C1\u5716"},"270k":{image:"assets/retail/270k.png",source:"https://24h.pchome.com.tw/prod/DRAI7J-1900K3774",label:"PChome \u5546\u54C1\u5716"}};var oc={"9800x3d":{source:"https://www.amd.com/en/products/processors/desktops/ryzen/9000-series/amd-ryzen-7-9800x3d.html",gallery:["assets/products/9800x3d.jpeg"]},b850:{source:"https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b850-plus-wifi/",gallery:["assets/products/b850.png"]},b760:{source:"https://www.asus.com/motherboards-components/motherboards/prime/prime-b760m-a-wifi-csm/",gallery:["assets/products/b760.png"]},rtx5070:{source:"https://www.gigabyte.com/Graphics-Card/GV-N5070GAMING-OC-12GD",gallery:["assets/products/rtx5070.png"]},rtx5070w:{source:"https://www.gigabyte.com/Graphics-Card/GV-N5070AERO-OC-12GD",gallery:["assets/products/rtx5070w.png"]},rtx5060:{source:"https://www.gigabyte.com/Graphics-Card/GV-N5060WF2MAX-OC-8GD",gallery:["assets/products/rtx5060.png"]},air120:{source:"https://www.coolermaster.com/en-global/products/hyper-212-spectrum-v3/",gallery:["assets/products/air120.png"]},aio360:{source:"https://www.asus.com/us/motherboards-components/cooling/tuf-gaming/tuf-gaming-lc-iii-360-argb/",gallery:["assets/products/aio360.png"]},xr:{source:"https://www.montechpc.com/xr",gallery:["assets/products/xr-0.webp","assets/products/xr-1.webp","assets/products/xr-3.webp","assets/products/xr-6.webp"]},air100:{source:"https://www.montechpc.com/air-100-argb",gallery:["assets/products/air100-0.png","assets/products/air100-1.png","assets/products/air100-3.png"]},psu650:{source:"https://www.montechpc.com/gamma-3-650w",gallery:["assets/products/psu650-1.png","assets/products/psu650-0.png"]},psu850:{source:"https://www.montechpc.com/century-ii-850w",gallery:["assets/products/psu850-1.png","assets/products/psu850-0.png"]}};var Ti=i=>!!(i&&(ac[i.id]||oc[i.id])),Ws=(i,e)=>{if(!Ti(i))return"";let t=oc[i.id]?.gallery[0],n=t||ac[i.id]?.image;return`<button type="button" class="part-shot ${t?"o-shot":""}" data-product="${Ue(i.id)}" data-key="${Ue(e)}" title="\u67E5\u770B\u5546\u54C1\u5716" aria-label="\u67E5\u770B ${Ue(i.name)} \u5546\u54C1\u5716"><img loading="lazy" src="${n}" alt=""><span>${Fe("expand",16)}</span></button>`};function Xs(i,e,t){if(!i.length)return;let n=Math.max(0,i.findIndex(({k:a})=>a===e)),s=0;function r(){let{k:a,t:o}=i[n],c=oc[o.id],l=ac[o.id],h=(c?.gallery||[]).map((d,f)=>({src:d,title:"\u539F\u5EE0\u5716"+(c.gallery.length>1?" "+(f+1):""),url:c.source}));l&&h.push({src:l.image,title:l.label,url:l.source});let u=h[s];if(on("\u96F6\u4EF6\u5BE6\u54C1\u5716",`
 <div class="product-body">
 <div><button class="product-main ${u.src===l?.image&&l.label.includes("\u539F\u50F9\u5C4B")?"tall":""}" title="\u653E\u5927\u6216\u9084\u539F\u5716\u7247" aria-pressed="false"><img src="${u.src}" alt="${Ue(o.name)} \xB7 ${Ue(u.title)}"><span>${Fe("expand",18)}</span></button>
 ${h.length>1?`<div class="image-choices row">${h.map((d,f)=>`<button data-image="${f}" aria-pressed="${f===s}">${d.title}</button>`).join("")}</div>`:""}</div>
 <div class="product-info"><small>${ft[a][0]}\u3000/\u3000${Ue(o.brand)}</small><h3>${Ue(o.name)}</h3>
 <p>${Ue(o.info)}</p><strong>${si(o)}</strong><p>${o.shop?"\u5E97\u5167\u5831\u50F9":Ue(o.date)+" \u901A\u8DEF\u53C3\u8003"} \xB7 ${un[o.supply]}</p>
 ${Qi(u.url,u.src===l?.image?"\u67E5\u770B"+Ue(l.label):"\u67E5\u770B\u539F\u5EE0\u7522\u54C1\u9801")}
 <small>${["gx750","gx850","gx1000"].includes(o.id)?"\u901A\u8DEF\u5716\u6A19\u793A ATX 3.0\uFF0C\u4F30\u50F9\u9801\u6A19\u793A ATX 3.1\u3002\u8ACB\u5148\u5411\u4F9B\u61C9\u5546\u6838\u5C0D\u4F9B\u8CA8\u7248\u672C\u8207\u63A5\u982D\u3002":"\u90E8\u5206\u5546\u54C1\u6CBF\u7528\u540C\u7CFB\u5217\u5305\u88DD\u5716\u3002\u984F\u8272\u3001\u5BB9\u91CF\u8207\u914D\u4EF6\u8ACB\u4EE5\u5BE6\u969B\u51FA\u8CA8\u898F\u683C\u70BA\u6E96\u3002"}</small>
 <button class="btn" id="chooseShot">${t?"\u9078\u7528\u9019\u6B3E":document.body.dataset.page==="builder"?"\u56DE\u5230\u7D44\u88DD":"\u8FD4\u56DE\u6E05\u55AE"} ${Fe("arrow-right",17)}</button></div></div>
 ${i.length>1?`<div class="between photo-turn">${xt("previous-product","chevron-left","\u4E0A\u500B\u96F6\u4EF6")}<span>${n+1} / ${i.length}</span>${xt("next-product","chevron-right","\u4E0B\u500B\u96F6\u4EF6")}</div>`:""}`,"product-view"),ae(".product-main").onclick=d=>{let f=d.currentTarget,_=f.classList.toggle("zoomed");f.setAttribute("aria-pressed",_),ae("span",f).innerHTML=Fe(_?"shrink":"expand",18)},ae("#chooseShot").onclick=()=>{wt.close(),t?.(a,o.id)},an("[data-image]").forEach(d=>d.onclick=()=>{s=+d.dataset.image,r()}),i.length>1)for(let d of[-1,1])ae('[data-do="'+(d===1?"next":"previous")+'-product"]').onclick=()=>{n=(n+d+i.length)%i.length,s=0,r()}}r()}var Md={label:"Tom\u2019s Hardware",source:"https://www.tomshardware.com/reviews/gpu-hierarchy,4388.html",platform:"Ryzen 7 9800X3D \xB7 X670E \xB7 32 GB DDR5-6000 CL30"},cc={label:"Tweakers",source:"https://tweakers.net/best-buy-guide/videokaarten/benchmarks",platform:"Ryzen 7 9800X3D \u5168\u6838 5.4 GHz \xB7 X870E \xB7 DDR5-6000"},v2=[{...Md,name:"\u5149\u67F5\u6E32\u67D3 \xB7 11 \u6B3E\u904A\u6232",settings:"\u539F\u751F\u89E3\u6790\u5EA6 \xB7 \u9AD8\u81F3\u6975\u9AD8\u756B\u8CEA \xB7 \u5E7E\u4F55\u5E73\u5747"},{...Md,name:"\u5149\u7DDA\u8FFD\u8E64 \xB7 8 \u6B3E\u904A\u6232",settings:"\u539F\u751F\u89E3\u6790\u5EA6 \xB7 \u9AD8\u81F3\u6975\u9AD8\u756B\u8CEA \xB7 \u958B\u555F\u5149\u8FFD"},{...cc,name:"\u96FB\u99AD\u53DB\u5BA2 2077",settings:"Ultra \xB7 \u5E73\u5747\u5E40\u7387"},{...cc,name:"F1 25",settings:"Ultra \xB7 \u5E73\u5747\u5E40\u7387"},{...cc,name:"\u6C7A\u52DD\u6642\u523B\uFF1A\u9ED1\u8272\u884C\u52D5 7",settings:"Extreme \xB7 \u5E73\u5747\u5E40\u7387"},{...cc,name:"\u5149\u8207\u5F71\uFF1A33 \u865F\u9060\u5F81\u968A",settings:"Ultra \xB7 \u5E73\u5747\u5E40\u7387"}],x2={RTX5090:[[203.8,167.3,110.8],[125.7,100.8,64.1],[240,217.1,111.9],[303.2,295.4,232.9],[239.7,223.1,166.3],[107,86.3,56.4]],RTX5080:[[166.9,128.3,77.4],[98.3,74,42.1],[216.5,149.7,72.3],[282.9,242.2,165.4],[211.6,171.6,113.5],[83.3,63.5,37.6]],RTX5070TI:[[155.4,116.8,68.6],[90.4,66.2,36.7],[200.5,129.9,59.7],[264.9,220.9,145.6],[193.1,150.9,98.6],[78,59,33.6]],RTX5070:[[132.6,96.4,54.3],[74.1,51.5,22.7],[166.3,106.2,48.2],[221.5,178.1,112.5],[177.9,133.6,85.5],[66.1,47.3,25.5]],RTX5060TI16GB:[[105.2,73.4,40.2],[56.2,38.9,20.6],[123.6,79,null],[177.2,84.2,null],[132.2,94.5,null],[53.4,36,null]],RTX5060TI8GB:[[100.4,68.6,28.1],[46,26.6,7.2],[123,78.5,null],[175.7,137.5,null],[132.2,94.6,null],[52.6,35.1,null]],RTX5060:[[88.5,59.8,21.8],[40.9,24.6,6.8],[110.8,68.5,null],[155.1,119.6,null],[118.1,84.1,null],[49,29.1,null]],RTX5050:[[69.3,45.2,17],[31.2,18.7,6.2],[83.5,null,null],[122.5,null,null],[91.4,null,null],[38.1,null,null]],RX9070XT:[[156.6,116.5,65.8],[77.8,55.5,30.1],[195.4,133.4,63.4],[295.5,239.8,153.1],[230.4,182.9,120.2],[87.4,61.9,34.1]],RX9070:[[140.9,104,57.7],[67.6,47.6,25.8],[175.6,117.4,54.4],[267.2,212.8,131],[217.2,166.8,106.1],[78.2,54.6,29.6]],RX9070GRE:[[120.6,86.6,46.3],[58.4,37.3,15.5],[147.9,96.8,43.5],[234,182.9,111.7],[196.5,148.7,91],[66.9,45.7,23.5]],RX9060XT16GB:[[98.3,67.3,35.2],[45.3,31,14.9],[114.6,72.7,null],[181.1,129.9,null],[166.6,110,null],[54.6,35.6,null]],RX9060XT8GB:[[93.2,62.5,29.7],[33,20.2,7.3],[100.7,69.8,null],[180.3,129.2,null],[144.5,103.6,null],[52.7,34.5,null]],ARCB580:[[71.5,50.7,27.6],[34.9,23.1,3.8],[100.7,66.3,null],[144,110.5,null],[90.5,67.7,null],[43.4,32.1,null]],ARCB570:[[63.5,44.3,19.6],[19.8,13.1,3.3],[88,57.1,null],[126.9,96.8,null],[82.3,60.7,null],[34.6,22.9,null]],RX7600:[[69.9,45.4,18.4],[16,9.3,4.1],[82.7,null,null],[94.9,null,null],[94.9,null,null],[37.3,null,null]],RTX4060:[[71.5,47.6,17.4],[33.6,21.3,6.8]],RTX4070:[[111.5,77.8,41.3],[63.8,38.6,19.3]]},w2=[["\u5149\u67F5\u6E32\u67D3 \xB7 7 \u6B3E\u904A\u6232","\u5404\u904A\u6232\u756B\u8CEA\u4E0D\u540C \xB7 \u5E7E\u4F55\u5E73\u5747"],["\u7D55\u5C0D\u6B66\u529B 2","High \xB7 \u95DC\u9589 Reflex"],["\u96FB\u99AD\u53DB\u5BA2 2077\uFF1A\u81EA\u7531\u5E7B\u5C40","High \xB7 2.11 \u7248"],["\u6697\u9ED1\u7834\u58DE\u795E IV","Medium"],["\u67CF\u5FB7\u4E4B\u9580 3","Ultra \xB7 \u77ED\u5834\u666F"]],Sd={6:[82,184.6,36,103.9,48.4],8:[101,223.2,45.5,128.8,61.8]},Wl={"5600X":21821,"5800X3D":28295,"7500F":26488,7700:34307,"7800X3D":34284,"8400F":24346,"8600G":25160,"9600X":29999,"9700X":36909,"9800X3D":39915,"9850X3D":41339,"9900X":54273,"9900X3D":56031,"9950X":65682,"9950X3D":70129},Xl={12400:18840,14100:15101,14400:24885,"14400F":25368,14700:40117,225:30424,"225F":30930,"250K":51631,"270K":68485,"285K":67229},$l={235:[1286,131,"65/121 W \xB7 CU-DDR5-6400CL36"],7600:[856,115,"65/88 W \xB7 DDR5-5200CL26"],"285K":[2437,148,"250/250 W \xB7 DDR5-5600CL26"],"9950X3D":[2402,140,"170/200 W \xB7 DDR5-5600CL26"],"9950X":[2296,140,"170/200 W \xB7 DDR5-5600CL26"],"265K":[2137,144,"250/250 W \xB7 CU-DDR5-6400CL36"],"7950X3D":[2108,125,"120/162 W \xB7 DDR5-5200CL26"],"14900K":[2080,135,"253/253 W \xB7 DDR5-5600CL26"],"9900X3D":[1853,137,"120/162 W \xB7 DDR5-5600CL26"],"9900X":[1814,138,"120/162 W \xB7 DDR5-5600CL26"],"245K":[1527,137,"159/159 W \xB7 CU-DDR5-6400CL36"],"9800X3D":[1347,133,"120/162 W \xB7 DDR5-5600CL26"],"7700X":[1192,124,"105/142 W \xB7 DDR5-5200CL26"],"9700X":[1163,137,"65/88 W \xB7 DDR5-5600CL26"],"7800X3D":[1116,117,"120/162 W \xB7 DDR5-5200CL26"],"225F":[1026,128,"65/121 W \xB7 CU-DDR5-6400CL36"],"12600K":[990,113,"150/150 W \xB7 DDR5-4800CL24"],"9600X":[964,134,"65/88 W \xB7 DDR5-5600CL26"],"7600X":[916,122,"105/142 W \xB7 DDR5-5200CL26"],"5800X3D":[862,95,"105/142 W \xB7 DDR4-3200CL14"],"7500F":[854,113,"65/88 W \xB7 DDR5-5200CL26"],"7600X3D":[834,110,"65/88 W \xB7 DDR5-5200CL26"],"14400F":[778,104,"65/148 W \xB7 DDR5-4800CL24"]},Ad={label:"ComputerBase",source:"https://www.computerbase.de/artikel/prozessoren/intel-core-ultra-5-225f-235-test.92075/seite-3",unit:"pts"};function y2(i){let e=String(i?.chip??"").toUpperCase().replace(/[^A-Z0-9]/g,"").replace(/^(?:NVIDIA|AMD|INTEL)/,"").replace(/^(?:GEFORCE|RADEON)/,""),t=e.replace(/(?:6|8|12|16|24|32)GB?$/,""),n=t==="RTX5060TI"||t==="RX9060XT",s=String(i?.gb??"").match(/^\s*(\d+)/)?.[1]??e.match(/(16|8|6)GB?$/)?.[1]??String(i?.name??"").match(/(?:^|\D)(16|8|6)\s*G(?:B)?(?!\d)/i)?.[1];if(t==="RTX3050")return Sd[s]?w2.map(([o,c],l)=>({name:o,settings:c,fps:[Sd[s][l],null,null],label:"ComputerBase",source:"https://www.computerbase.de/artikel/grafikkarten/geforce-rtx-3050-6gb-test.86897/seite-2",platform:"Ryzen 9 7900 \xB7 32 GB DDR5-5200 CL38 \xB7 Windows 11"})):[];let r=n?t+s+"GB":t;return(x2[r]??[]).map((o,c)=>({...v2[c],fps:[...o]}))}function b2(i){let e=String(i?.id??"").toUpperCase(),t=String(i?.name??"").toUpperCase(),n=u=>Wl[u]||Xl[u]||$l[u],s=n(e)?e:t.split(/[^A-Z0-9]+/).find(n);if(!s)return[];let r=!!Wl[s],a=Wl[s]||Xl[s];if(r&&/INTEL|CORE I/.test(t))return[];if(Xl[s]&&/AMD|RYZEN/.test(t))return[];let o=a?[{name:"PassMark CPU Mark",value:a,unit:"pts",label:"PassMark",platform:"\u591A\u53F0\u96FB\u8166\u6E2C\u8A66\u5E73\u5747 \xB7 2026-12-26",source:"https://www.cpubenchmark.net/cpu-list/"+(r?"amd/":"")}]:[];if(!$l[s])return o;let[c,l,h]=$l[s];return[...o,{...Ad,platform:h,name:"Cinebench 2024.1 \u591A\u6838",value:c},{...Ad,platform:h,name:"Cinebench 2024.1 \u55AE\u6838",value:l}]}function Td(i){return{gpu:y2(i?.gpu),cpu:b2(i?.cpu)}}var M2=["1080p","1440p","4K"],Cd=["1920 \xD7 1080","2560 \xD7 1440","3840 \xD7 2160"],ql=(i,e=18)=>`<svg aria-hidden="true" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${js[i]}</svg>`,Id=i=>`<a href="${Ue(i.source)}" target="_blank" rel="noopener noreferrer">${Ue(i.label)} ${ql("arrow-up-right",14)}</a>`,Ed,jl;function S2(i,e,t){let n=i?.id??"";n!==Ed&&(Ed=n,jl=void 0);let s=i?.info?.match(/4K|UHD|QHD|FHD/i)?.[0].toUpperCase();return jl??{FHD:0,QHD:1,UHD:2,"4K":2}[s]??(e?.gb<=8||!t.some(r=>r.fps[1]!=null)?0:1)}function Pd(i){let e=new Map;for(let t of i)e.has(t.source)||e.set(t.source,[]),e.get(t.source).push(t);return[...e.values()]}function Dd(i,e,t){return`<header class="ep-title"><h3>${ql(i,19)} ${e}</h3><span>${Ue(t)}</span></header>`}function Rd(i,e){let t=i.filter(a=>a.fps[e]!=null),n=t.length,s=n?n<i.length?`\u6B64\u89E3\u6790\u5EA6\u6709 ${i.length-n} \u9805\u7F3A\u5C11\u5BE6\u6E2C\uFF0C\u5207\u56DE 1080p \u53EF\u770B\u5168\u90E8\u3002`:"":"\u9019\u6B3E\u986F\u793A\u5361\u50C5\u6709 1080p \u5BE6\u6E2C\uFF0C\u8ACB\u5207\u56DE 1080p \u67E5\u770B\u3002",r=Pd(t);return`<div class="ep-legend" role="status">
      <span>${Cd[e]} \xB7 ${n} \u9805\u5BE6\u6E2C</span>
      ${n?'<span class="ep-mark">60 FPS \u53C3\u8003\u7DDA</span>':""}
    </div>
    ${r.map(a=>{let o=a[0],c=o.name.includes("\u5149\u67F5")&&a.length===2,l=c?"\u539F\u751F\u89E3\u6790\u5EA6\uFF0C\u756B\u8CEA\u4F9D\u904A\u6232\u63A1\u9AD8\u6216\u6975\u9AD8\u3002\u5149\u8FFD\u8207\u5149\u67F5\u6DB5\u84CB\u7684\u904A\u6232\u4E0D\u540C\u3002":"";return`<section class="ep-set">
        <div class="ep-source">${Id(o)}<span>${Ue(o.platform)}</span></div>
        ${a.map(h=>{let u=h.fps[e],d=c?"":h.settings.replace(" \xB7 \u5E73\u5747\u5E40\u7387","");return`<div class="ep-game">
            <div class="ep-result">
              <div class="ep-label">${Ue(h.name)}${d?` <small>${Ue(d)}</small>`:""}</div>
              <b>${u.toFixed(1)} <small>FPS</small></b>
            </div>
            <div class="ep-track" aria-hidden="true"><i style="width:${Math.min(100,u/320*100)}%"></i></div>
          </div>`}).join("")}
        ${l?`<p>${l}</p>`:""}
      </section>`}).join("")}
    ${s?`<p class="ep-empty">${s}</p>`:""}`}function A2(i,e){let t=Dd("cpu","\u8655\u7406\u5668\u8DD1\u5206",i?.name);return e.length?t+Pd(e).map(n=>`<section class="ep-set">
    <div class="ep-source">${Id(n[0])}<span>${Ue(n[0].platform)}</span></div>
    ${n.map(s=>`<div class="ep-result">
      <span>${Ue(s.name)}</span><b>${s.value.toLocaleString("en-US")} <small>${Ue(s.unit)}</small></b>
    </div>`).join("")}
  </section>`).join(""):t+`<p class="ep-empty">${i?"\u9019\u6B3E\u8655\u7406\u5668\u5C1A\u7121\u5C0D\u61C9\u7684\u6E2C\u8A66\u8CC7\u6599\u3002":"\u9078\u64C7\u8655\u7406\u5668\u5F8C\uFF0C\u5C31\u80FD\u5728\u9019\u88E1\u67E5\u770B\u8DD1\u5206\u3002"}</p>`}function Ld(i,e={}){let t=Td(e),n=e.gpu,s=n?.chip?[n.chip,n.gb&&`${n.gb} GB`].filter(Boolean).join(" \xB7 "):n?.name,r=n?"\u9019\u5F35\u986F\u793A\u5361\u66AB\u7121\u5C0D\u61C9\u7684\u904A\u6232\u5BE6\u6E2C\u3002":e.cpu?.igpu?"\u76EE\u524D\u4F7F\u7528\u5167\u986F\u3002\u9078\u64C7\u7368\u7ACB\u986F\u793A\u5361\u5F8C\uFF0C\u53EF\u67E5\u770B\u5404\u904A\u6232\u7684\u5BE6\u6E2C\u5E40\u7387\u3002":"\u9078\u64C7\u986F\u793A\u5361\u5F8C\uFF0C\u5C31\u80FD\u5207\u63DB\u89E3\u6790\u5EA6\u67E5\u770B\u904A\u6232\u8868\u73FE\u3002",a=S2(e.monitor,n,t.gpu);i.innerHTML=`<div class="system-performance">
    <section class="ep-block">
      ${Dd("gamepad-2","\u904A\u6232\u5E40\u7387",s)}
      ${t.gpu.length?`
        <div class="ep-switch" role="group" aria-label="\u904A\u6232\u89E3\u6790\u5EA6">
          ${M2.map((l,h)=>`<button type="button" aria-pressed="${a===h}" title="${Cd[h]}">${l}</button>`).join("")}
        </div>
        <div class="ep-chart">${Rd(t.gpu,a)}</div>
      `:`<p class="ep-empty">${r}</p>`}
    </section>
    <section class="ep-block">${A2(e.cpu,t.cpu)}</section>
    ${t.gpu.length||t.cpu.length?`<p class="ep-info">${ql("info",15)}<span>\u986F\u793A\u5361\u548C\u8655\u7406\u5668\u5206\u958B\u6E2C\u8A66\u3002\u81EA\u9078\u4E3B\u6A5F\u7684\u6548\u80FD\u6703\u96A8\u8A18\u61B6\u9AD4\u3001\u6563\u71B1\u8207\u9A45\u52D5\u7248\u672C\u8B8A\u52D5\uFF0C\u8ACB\u5728\u540C\u4E00\u6E2C\u8A66\u9805\u76EE\u4E0B\u6BD4\u8F03\u3002</span></p>`:""}
  </div>`;let o=[...i.querySelectorAll(".ep-switch button")],c=i.querySelector(".ep-chart");o.forEach((l,h)=>{l.addEventListener("click",()=>{jl=h,o.forEach((u,d)=>u.setAttribute("aria-pressed",String(d===h))),c.innerHTML=Rd(t.gpu,h)}),l.addEventListener("keydown",u=>{if(u.key!=="ArrowLeft"&&u.key!=="ArrowRight")return;u.preventDefault();let d=o[(h+(u.key==="ArrowRight"?1:-1)+o.length)%o.length];d.focus(),d.click()})})}function Ud(i,e){let t=document.createElement("a");t.href=i,t.download=e,t.click()}async function Nd(){let i=new URLSearchParams(location.hash.substring(1)),e=Ft.get("current",hn()),t,n,s,r="parts",a="",o=!1,c=!0,l=!1,h=0;i.has("preset")?(h=[0,1,2].includes(+i.get("preset"))?+i.get("preset"):0,e=hn(h),Object.hasOwn(Si,i.get("mode"))&&(e.mode=i.get("mode")),/^[\da-f]{6}$/i.test(i.get("color"))&&(e.color="#"+i.get("color"))):i.has("blank")?(e=hn(),e.codes={}):i.has("load")?e=Ft.get("saved",[]).find(P=>P.id===i.get("load"))?.b||e:i.has("m")&&(e=fc(i));try{history.replaceState(null,"",location.pathname+location.search)}catch{}let u=()=>matchMedia("(max-width:900px)").matches,d=()=>Ft.set("current",e);function f(){yn.innerHTML=`<div class="wrap build">
 <div class="between tools"><h1>3D \u7D44\u88DD</h1><div class="row">
 <button data-do="presets">${Fe("boxes",17)} \u5957\u7528\u65B9\u6848</button>
 ${xt("undo","rotate-ccw","\u5FA9\u539F\u4E0A\u6B21\u9078\u914D")}${xt("reset","trash-2","\u6E05\u7A7A\u91CD\u9078")}${xt("share","share-2","\u5206\u4EAB\u6216\u532F\u5165\u914D\u55AE")}
 <button data-do="save" class="outlined">${Fe("bookmark",17)} \u5132\u5B58</button></div></div>
 <div class="workspace"><div class="workspace-left"><div class="station">${sc(!0)}<button data-do="product-list" class="product-list" hidden>${Fe("aperture",16)} \u96F6\u4EF6\u5BE6\u54C1\u5716</button><button class="empty-case" hidden data-do="pick-empty">${Fe("pc-case",42)}<span>\u5F9E\u6A5F\u6BBC\u958B\u59CB\u7D44\u88DD</span></button>
 <div class="bar-view"><label><select id="angle" aria-label="\u6A21\u578B\u8996\u89D2">${Object.entries({iso:"\u7ACB\u9AD4\u8996\u5716",front:"\u6B63\u9762",side:"\u5074\u9762",back:"\u80CC\u9762",inside:"\u5167\u90E8"}).map(([P,F])=>`<option value="${P}">${F}</option>`).join("")}</select></label>
 <div class="row">${xt("desk","monitor","\u684C\u9762\u5468\u908A\u6A21\u5F0F",'hidden aria-pressed="false"')}${xt("glass","eye","\u96B1\u85CF\u73BB\u7483",'aria-pressed="false"')}<button data-do="explode" aria-pressed="false">${Fe("layers",16)} \u62C6\u89E3</button>${xt("capture","camera","\u4E0B\u8F09\u6A21\u578B\u622A\u5716")}</div></div></div>
 <div id="light"></div><div class="model-note">3D \u5916\u89C0\u793A\u610F \xB7 \u9EDE\u9078\u6A21\u578B\u4E0A\u7684\u914D\u4EF6\u53EF\u76F4\u63A5\u66F4\u63DB</div></div>
 <div class="config"><div id="panel"></div></div></div>
 <div class="checkout"><div class="wrap between"><div class="total row"><div id="sum" aria-live="polite"></div><button id="check" data-do="checks"></button></div><div class="row">
 <button data-do="budget" aria-label="\u9810\u7B97\u8207\u9700\u6C42">${Fe("wallet",18)} <span>\u9810\u7B97\u8207\u9700\u6C42</span></button>
 <button data-do="quote" class="btn">\u67E5\u770B\u4F30\u50F9\u55AE ${Fe("arrow-right",19)}</button></div></div></div></div>`}f();let _=ae("#panel");function x(){ae(".station").style.setProperty("--ambient",e.mode==="off"?"#222732":e.mode==="aurora"?"#3979ff":e.color),ae("#light").innerHTML=`<div class="between lights"><b>RGB \u71C8\u6548</b>${Jr(e,!0)}<select id="mode" aria-label="\u71C8\u5149\u6A21\u5F0F">${Object.entries(Si).map(([P,F])=>`<option value="${P}" ${e.mode===P?"selected":""}>${F}</option>`).join("")}</select></div>
 <label class="row brightness">${Fe("lightbulb",17)} \u4EAE\u5EA6<input type="range" id="intensity" min="0" max="100" value="${Math.round(e.intensity*100)}"><output>${Math.round(e.intensity*100)}%</output></label>`}function m(){ae(".station").style.setProperty("--ambient",e.mode==="off"?"#222732":e.mode==="aurora"?"#3979ff":e.color),ae("#mode").value=e.mode,ae("#color").value=e.color,ae(".custom").style.setProperty("--sw",e.color),an(".swatches button").forEach(P=>P.setAttribute("aria-pressed",P.dataset.mode===e.mode||["static","breath"].includes(e.mode)&&P.dataset.color===e.color)),ae("output").textContent=Math.round(e.intensity*100)+"%",s?.update({mode:e.mode,color:e.color,intensity:e.intensity}),d()}ae("#light").addEventListener("input",P=>{P.target.id==="mode"&&(e.mode=P.target.value),P.target.id==="intensity"&&(e.intensity=+P.target.value/100),P.target.id==="color"&&(e.color=P.target.value,e.mode!=="breath"&&(e.mode="static")),m()}),ae("#angle").onchange=P=>s?.view(P.target.value);function p(){let P=t.mouse||t.keyboard||t.monitor||t.audio;(!P||l)&&(o=!1),ae("[data-do=product-list]").hidden=!Nt.some(O=>Ti(t[O])),ae(".empty-case").hidden=Nt.slice(0,12).some(O=>t[O])||o,ae(".station").classList.toggle("desk",o),ae("[data-do=desk]").hidden=!P;for(let[O,Z]of Object.entries({desk:o,glass:!c,explode:l}))ae("[data-do="+O+"]").setAttribute("aria-pressed",Z);let F=ae("[data-do=glass]");F.innerHTML=Fe(c?"eye":"eye-off",18),F.title=c?"\u96B1\u85CF\u73BB\u7483":"\u986F\u793A\u73BB\u7483",F.setAttribute("aria-label",F.title)}let E=[];function S(P){E.push(JSON.stringify(e)),E.length>20&&E.shift(),e=P,["monitor","keyboard","mouse","audio"].includes(a)&&(o=!0,l=!1),v()}function v(){t=dn(e,Ct),n=Pn(t),p(),d(),x(),ae(".limited .standin")&&(ae(".limited .standin").src="assets/"+(t.case?.color==="white"?"ice":t.cooler?.type==="air"?"core":"nova")+".webp"),s?.update({parts:t,mode:e.mode,color:e.color,intensity:e.intensity,focus:null,explode:l,glass:c,desk:o}),ae("[data-do=undo]").disabled=!E.length,ae("#sum").innerHTML=`<small>\u5DF2\u77E5\u5C0F\u8A08${n.unknown?" \xB7 \u53E6\u6709\u8A62\u50F9\u54C1":""}</small><strong>${It(n.sum)}</strong>${e.budget?`<small class="${e.budget<n.sum?"warn":""}">${e.budget<n.sum?"\u8D85\u51FA":"\u5269\u9918"} ${It(Math.abs(e.budget-n.sum))}</small>`:""}`,ae("#check").innerHTML=Vs(n),A("parts",!1)}function R(){(u()||_.getBoundingClientRect().top<0)&&_.scrollIntoView({block:"start"})}function A(P,F=!0){a="",r=P,s?.update({focus:null}),_.innerHTML=`<div class="row tabs">${[["parts","\u9078\u914D\u96F6\u4EF6","settings-2"],["perf","\u6548\u80FD\u5BE6\u6E2C","chart-column"],["checks","\u76F8\u5BB9\u6AA2\u67E5","shield-check"]].map(([Z,J,se])=>`<button aria-pressed="${Z===r}" data-do="${Z}">${Fe(se,17)}${J}${Z==="checks"&&n.warnings.length?" ("+n.warnings.length+")":""}</button>`).join("")}</div><div id="content"></div>`;let O=ae("#content");r==="perf"?Ld(O,t):r==="checks"?L(O):O.innerHTML=Nt.map((Z,J)=>{let[se,Y,oe]=ft[Z],ue=t[Z],ce=n.warnings.some(Ve=>Ve.idx.includes(Z)),Ce={0:"\u6838\u5FC3\u7D44\u4EF6",8:"\u64F4\u5145\u8207\u8EDF\u9AD4",13:"\u684C\u9762\u5468\u908A\u8207\u5BA2\u88FD"}[J];return`${Ce?`<div class="group-heading between"><b>${Ce}</b>${J===0?"<span>\u9EDE\u5716\u770B\u5BE6\u54C1 \xB7 \u9EDE\u540D\u7A31\u66F4\u63DB</span>":""}</div>`:""}
    <div class="part-line ${ce?"problem":""}">${Ws(ue,Z)||`<span class="part-icon">${Fe(oe,21)}</span>`}<button data-pick="${Z}" class="part"><span class="part-desc"><small>${se} <em>${Y}</em>${ce?" <i>\u9700\u78BA\u8A8D</i>":ue?.supply?' <i class="supply'+ue.supply+'">'+un[ue.supply]+"</i>":""}</small><strong>${ue?Ue(ue.name):Z==="extra"?"\u6307\u5B9A\u578B\u865F\u6216\u81EA\u5099\u914D\u4EF6":"\u9078\u64C7"+se}</strong></span><span class="price">${ue?si(ue):""}</span>${Fe(ue?"chevron-right":"plus",17)}</button></div>`}).join("")+`<div class="extra-row">${zn("budget","\u586B\u5BEB\u9810\u7B97\u8207\u5176\u4ED6\u9700\u6C42","pencil","alt")}${Hs()}</div>`,F&&R()}function L(P){let F=[["CPU \u63D2\u69FD",t.cpu?.socket,t.mb?.socket],["\u8A18\u61B6\u9AD4\u4E16\u4EE3",t.ram?.ddr&&"DDR"+t.ram.ddr,t.mb?.ddr&&"DDR"+t.mb.ddr],["\u4E3B\u6A5F\u677F\u677F\u578B",t.mb?.form,t.case?.forms?.join(" / ")],["\u986F\u5361\u9577\u5EA6",t.gpu?.length&&t.gpu.length+" mm",t.case?.maxGpu&&t.case.maxGpu+" mm"],t.cooler?.type==="aio"?["\u51B7\u6392\u5C3A\u5BF8",t.cooler?.size+" mm",t.case?.rad&&t.case.rad+" mm"]:["\u5854\u6563\u9AD8\u5EA6",t.cooler?.height&&t.cooler.height+" mm",t.case?.maxCooler&&t.case.maxCooler+" mm"],["\u96FB\u6E90\u74E6\u6578",t.psu?.watts&&t.psu.watts+" W",n.recommended?"\u5EFA\u8B70 "+n.recommended+" W \u4EE5\u4E0A":""]];P.innerHTML=`<div class="diagnose">${Vs(n)}
  ${n.warnings.map(O=>`<div class="issue"><p>${Ue(O.msg)}</p>${O.idx.map(Z=>`<button data-pick="${Z}">\u63DB${ft[Z][0]} ${Fe("arrow-right",14)}</button>`).join("")}</div>`).join("")}
  ${n.missing.length?`<p>\u9084\u9700\u642D\u914D</p>${n.missing.map(O=>`<button class="pill" data-pick="${O}">+ ${ft[O][0]}</button>`).join("")}`:""}
  ${n.pending.map(O=>`<p class="muted">${Ue(O)}</p>`).join("")}
  <h3>\u5E73\u53F0\u4F30\u7B97\u529F\u8017 <strong>${n.power} W</strong></h3><div class="gauge"><i style="width:${Math.min(100,100*n.power/(t.psu?.watts||1e3))}%"></i></div>
  ${F.map(([O,Z,J])=>`<div class="spec"><span>${O}</span><b>${Z||"\u2014"}</b><span>${J||"\u2014"}</span></div>`).join("")}
  <p class="muted">\u5DE6\u70BA\u6240\u9078\u898F\u683C\uFF0C\u53F3\u70BA\u642D\u914D\u689D\u4EF6\u3002\u81EA\u5099\u96F6\u4EF6\u3001BIOS \u7248\u672C\u3001\u5B89\u88DD\u5E72\u6D89\u8207\u4F9B\u96FB\u63A5\u982D\u4ECD\u9700\u4EBA\u5DE5\u78BA\u8A8D\u3002</p><a href="source.html">\u67E5\u770B\u8A66\u7B97\u65B9\u5F0F ${Fe("arrow-up-right",15)}</a></div>`}function U(P){if(!Object.hasOwn(ft,P))return;ae(".studio.imax")&&ae("[data-do=expand]").click(),a=P;let[F]=ft[P],O=ai(P).map(se=>ns(se,Ct)),Z=e.custom[P];_.innerHTML=`<div class="between picker-head">${xt("parts","arrow-left","\u8FD4\u56DE\u96F6\u4EF6\u6E05\u55AE")}<h2>${F}</h2>${t[P]?zn("remove","\u79FB\u9664","trash-2","minor"):""}</div>
  <div class="picker">
  <details class="order" ${Z||!O.length?"open":""}><summary>${Fe("pencil",16)} \u6307\u5B9A\u578B\u865F\u6216\u81EA\u5099${F==="\u5176\u4ED6\u6307\u5B9A\u914D\u4EF6"?"":F} ${Fe("chevron-down",15)}</summary><form><label>\u578B\u865F\u8207\u898F\u683C<input required maxlength="150" name="partname" placeholder="\u627E\u4E0D\u5230\u60F3\u8981\u7684\u6B3E\u5F0F\uFF1F\u5BEB\u4E0B\u54C1\u724C\u548C\u578B\u865F" value="${Ue(Z?.name)}"></label><div class="between"><label class="row"><input name="own" type="checkbox" ${Z?.owner?"checked":""}>\u6211\u6709\u9019\u500B\u96F6\u4EF6</label><button class="btn">\u52A0\u5165\u6E05\u55AE</button></div><small>\u6307\u5B9A\u54C1\u53E6\u8A62\u50F9\u3002\u81EA\u5099\u54C1\u4E0D\u8A08\u8CBB\uFF0C\u898F\u683C\u8207\u5B89\u88DD\u7A7A\u9593\u9700\u6838\u5C0D\u3002</small></form></details>
  ${O.length?`<div class="search-row"><label>${Fe("search",17)}<input type="search" id="find" placeholder="\u641C\u5C0B\u54C1\u724C\u3001\u578B\u865F\u3001\u898F\u683C" aria-label="\u641C\u5C0B\u96F6\u4EF6"></label><select aria-label="\u6392\u5E8F" id="sort"><option value="supply">\u73FE\u8CA8\u512A\u5148</option><option value="only">\u53EA\u770B\u73FE\u8CA8</option><option value="low">\u50F9\u683C\u4F4E\u5230\u9AD8</option><option value="high">\u50F9\u683C\u9AD8\u5230\u4F4E</option></select></div>
   <div class="between options"><label class="row"><input type="checkbox" id="compatible">\u96B1\u85CF\u6709\u885D\u7A81\u7684\u578B\u865F</label><span id="count"></span></div><div id="results"></div>${Hs()}`:""}</div>`;let J=ae(".order form");if(J.onsubmit=se=>{se.preventDefault();let Y=J.elements.partname.value.trim();if(!Y)return Jt("\u8ACB\u5148\u8F38\u5165\u578B\u865F\u3002");w(P,null,{name:Y,owner:J.elements.own.checked})},O.length){let se=function(){let Y=O.map(ce=>({item:ce,issues:Pn({...t,[P]:ce}).warnings.filter(Ce=>Ce.idx.includes(P))})).filter(({item:ce,issues:Ce})=>(ae("#sort").value!=="only"||ce.supply===1)&&(!ae("#compatible").checked||!Ce.length)&&ae("#find").value.toLowerCase().trim().split(/\s+/).every(Ve=>(ce.name+" "+ce.info+" "+ce.brand+" "+un[ce.supply]).toLowerCase().includes(Ve))),oe=ae("#sort").value,ue=[2,0,1,3];Y.sort(({item:ce},{item:Ce})=>oe==="high"?Ce.price-ce.price:oe==="low"?ce.price-Ce.price:ue[ce.supply]-ue[Ce.supply]||+(t[P]?.id===Ce.id)-+(t[P]?.id===ce.id)),ae("#count").textContent=Y.length+" \u9805",ae("#results").innerHTML=Y.map(({item:ce,issues:Ce})=>`<div class="option-line">${Ws(ce,P)}<button class="option" data-part="${Ue(ce.id)}" aria-pressed="${ce.id===t[P]?.id}"><span><strong>${Ue(ce.name)} ${ce.id===t[P]?.id?Fe("check",17):""}</strong><small>${Ue(ce.info)}</small><small>${ce.shop?"\u5E97\u5167\u5831\u50F9":Ue(ce.date)+" \u901A\u8DEF"} \xB7 <i class="supply${ce.supply}">${un[ce.supply]}</i></small>${Ce.map(Ve=>`<small class="warn">${Ue(Ve.msg)}</small>`).join("")}</span><b>${si(ce)}</b></button></div>`).join("")||'<p class="muted">\u6C92\u6709\u7B26\u5408\u689D\u4EF6\u7684\u578B\u865F\u3002\u53EF\u8ABF\u6574\u7BE9\u9078\uFF0C\u6216\u5728\u4E0A\u65B9\u586B\u5165\u6307\u5B9A\u578B\u865F\u3002</p>'};ae("#sort").onchange=ae("#find").oninput=ae("#compatible").onchange=se,se()}s?.update({focus:P}),R()}function w(P,F,O){let Z=structuredClone(e);delete Z.codes[P],delete Z.custom[P],F&&(Z.codes[P]=F),O&&(Z.custom[P]=O),S(Z);let J=ae("[data-pick="+P+"]");u()?ae(".station").scrollIntoView({block:"start"}):J.getBoundingClientRect().bottom>innerHeight-116&&J.scrollIntoView({block:"center"}),Jt((t[P]?t[P].name+" \u5DF2\u52A0\u5165":"\u5DF2\u79FB\u9664"+ft[P][0])+(n.warnings.length?" \xB7 "+n.status:""))}function M(){let P=ta(e,t,n,Si);on("\u7D44\u88DD\u4F30\u50F9\u55AE",`<div class="quote"><div class="between">${ic}<small>${qr}\u3000\u50F9\u683C\u53C3\u8003</small></div>
   ${n.chosen.length?n.chosen.map(F=>`<div class="quote-row"><small>${ft[F][0]}</small><span>${Ue(t[F].name)}<small>${Ue(t[F].custom?t[F].info:(t[F].shop?"\u5E97\u50F9":t[F].date+" \u901A\u8DEF")+" \xB7 "+un[t[F].supply]+(t[F].term?" \xB7 "+t[F].term:""))}</small></span><strong>${si(t[F])}</strong></div>`).join(""):"<p>\u5C1A\u672A\u9078\u64C7\u914D\u4EF6\uFF0C\u53EF\u4EE5\u76F4\u63A5\u5E36\u8457\u9810\u7B97\u8AEE\u8A62\u3002</p>"}
   <div class="between subtotal"><b>\u5DF2\u77E5\u96F6\u4EF6\u5C0F\u8A08</b><strong>${It(n.sum)}</strong></div>
   ${Vs(n)}${n.warnings.map(F=>`<p class="warn">${Ue(F.msg)}</p>`).join("")}
   ${n.missing.length?`<p>\u5F85\u642D\u914D \xB7 ${n.missing.map(F=>ft[F][0]).join("\u3001")}</p>`:""}
   <p class="muted">${e.budget?"\u9810\u7B97 "+It(e.budget)+" \xB7 ":""}RGB ${Si[e.mode]} ${Ue(e.notes)}</p>
   <p>${e.stock===!1?"\u4F9D\u6307\u5B9A\u578B\u865F\u8A62\u50F9\uFF0C\u7F3A\u8CA8\u6642\u5148\u78BA\u8A8D\u4EA4\u671F\u3002":"\u5E97\u5167\u73FE\u8CA8\u512A\u5148\uFF0C\u66FF\u63DB\u524D\u5148\u8A0E\u8AD6\u3002"}\u5DE5\u8CC7\u3001\u6307\u5B9A\u54C1\u8207\u4EA4\u671F\u53E6\u8B70\u3002</p></div>
   <div class="quote-actions row">${zn("copyquote","\u8907\u88FD\u8A62\u50F9\u5167\u5BB9","copy")}${xt("text","download","\u4E0B\u8F09\u6587\u5B57\u4F30\u50F9\u55AE")}${xt("print","printer","\u5217\u5370\u6216\u53E6\u5B58 PDF")}</div><small class="noprint">\u6B64\u8655\u50C5\u4F9B\u8A66\u7B97\uFF0C\u6E05\u55AE\u53EF\u8907\u88FD\u6216\u4E0B\u8F09\uFF0C\u4E0D\u6703\u50B3\u9001\u8A02\u55AE\u3002</small>`,"quote-dialog"),ae("[data-do=copyquote]").onclick=async()=>{await Yr(P)&&(ae("[data-do=copyquote]").innerHTML="\u5DF2\u8907\u88FD\u6E05\u55AE "+Fe("check",17))},ae("[data-do=text]").onclick=()=>Ud("data:text/plain;charset=utf-8,"+encodeURIComponent("\uFEFF"+P),"ET \u786C\u9AD4\u5BE6\u9A57\u5BA4-\u8A62\u50F9\u55AE.txt"),ae("[data-do=print]").onclick=()=>window.print()}function D(P){if(P==="budget"&&(on("\u9810\u7B97\u8207\u9700\u6C42",`<form id="inputForm"><label>\u9810\u7B97\u4E0A\u9650\uFF08NT$\uFF09<input type="number" min="0" max="99999999" value="${e.budget||""}" name="budget" placeholder="\u672A\u5B9A\u53EF\u7559\u7A7A"></label><label class="row"><input name="stock" type="checkbox" ${e.stock===!1?"":"checked"}>\u512A\u5148\u4F7F\u7528\u5E97\u5167\u73FE\u8CA8\uFF0C\u66F4\u63DB\u578B\u865F\u524D\u5148\u8A0E\u8AD6</label><label>\u7D44\u88DD\u9700\u6C42<textarea name="notes" maxlength="1200" rows="5" placeholder="\u5E73\u5E38\u73A9\u7684\u904A\u6232\u3001\u5E38\u7528\u8EDF\u9AD4\u3001\u504F\u597D\u914D\u8272\uFF0C\u6216\u5E0C\u671B\u512A\u5148\u63A1\u7528\u73FE\u8CA8\u2026">${Ue(e.notes)}</textarea></label><button class="btn">\u5957\u7528\u5230\u4F30\u50F9\u55AE</button></form>`),ae("#inputForm").onsubmit=F=>{F.preventDefault();let{budget:O,notes:Z,stock:J}=F.currentTarget.elements;S({...e,stock:J.checked,budget:+O.value,notes:Z.value.trim()}),wt.close()}),P==="save"){let F=Ft.get("saved",[]);on("\u5132\u5B58\u914D\u7F6E",`<form id="saveForm"><label>\u6E05\u55AE\u540D\u7A31<input name="title" maxlength="60" required value="${Ue((t.gpu?.chip||"\u81EA\u8A02\u4E3B\u6A5F")+" \u914D\u7F6E "+(F.length+1))}"></label><p class="muted">\u50C5\u5B58\u65BC\u76EE\u524D\u700F\u89BD\u5668\uFF0C\u53EF\u5230\u300C\u5DF2\u5B58\u6E05\u55AE\u300D\u6BD4\u8F03\u3002</p><button class="btn">\u5132\u5B58\u6E05\u55AE</button></form>`),ae("#saveForm").onsubmit=O=>{O.preventDefault();let Z=O.currentTarget.elements.title.value.trim();if(!Z)return Jt("\u8ACB\u8F38\u5165\u6E05\u55AE\u540D\u7A31");Ft.set("saved",[{title:Z,b:e,id:Date.now().toString(36)},...F])?(Zr(),wt.close(),Jt("\u5DF2\u5132\u5B58\uFF0C\u53EF\u5F9E\u53F3\u4E0A\u89D2\u66F8\u7C64\u67E5\u770B")):Jt("\u7121\u6CD5\u5BEB\u5165\u5132\u5B58\u7A7A\u9593\uFF0C\u8ACB\u4E0B\u8F09\u6587\u5B57\u4F30\u50F9\u55AE")}}if((P==="reset"||P==="presets")&&(on(P==="reset"?"\u6E05\u7A7A\u76EE\u524D\u9078\u914D\uFF1F":"\u9078\u64C7\u8D77\u59CB\u65B9\u6848",`<p>\u5C07\u66FF\u63DB\u76EE\u524D\u914D\u7F6E\uFF0C\u9810\u7B97\u548C\u9700\u6C42\u6703\u4FDD\u7559\u3002</p>${P==="reset"?zn("clear","\u78BA\u8A8D\u6E05\u7A7A","trash-2"):Vn.map((F,O)=>`<button class="option preset" data-plan="${O}"><img src="assets/${F.id}.webp" alt=""><span><strong>${F.title}</strong><small>${F.line}</small></span><b>${It(Pn(dn(hn(O),Ct)).sum)}</b></button>`).join("")}`),an("[data-plan],[data-do=clear]").forEach(F=>F.onclick=()=>{let O=hn(+F.dataset.plan||0);F.dataset.plan||(O.codes={}),S({...O,budget:e.budget,notes:e.notes,stock:e.stock}),wt.close(),window.scrollTo(0,0)})),P==="share"){let F=pc(e);on("\u5206\u4EAB\u6216\u532F\u5165\u914D\u7F6E",`<p>\u914D\u55AE\u78BC\u53EA\u542B\u76EE\u9304\u578B\u865F\u8207\u71C8\u6548\uFF0C\u4E0D\u542B\u81EA\u5099\u3001\u6307\u5B9A\u54C1\u3001\u5E97\u50F9\u548C\u5099\u8A3B\u3002\u5C07\u4EE3\u78BC\u8CBC\u5230\u53E6\u4E00\u53F0\u88DD\u7F6E\u7684\u7D44\u88DD\u9801\u5373\u53EF\u9084\u539F\u3002</p>
   <label>\u914D\u55AE\u78BC<textarea id="code" rows="4" maxlength="2300">${Ue(F)}</textarea></label>
   <div class="row">${zn("copycode","\u8907\u88FD\u914D\u55AE\u78BC","copy")}${zn("readcode","\u8F09\u5165\u4EE3\u78BC","arrow-right","alt")}</div>`),ae("[data-do=copycode]").onclick=async()=>{await Yr(F)&&(ae("[data-do=copycode]").innerHTML="\u5DF2\u8907\u88FD "+Fe("check",17))},ae("[data-do=readcode]").onclick=()=>{let O=ae("#code").value.trim().split("#").pop(),Z=fc(O);if(pc(Z)!==O)return Jt("\u4EE3\u78BC\u7121\u6548\uFF0C\u8ACB\u8907\u88FD\u5B8C\u6574\u914D\u55AE\u78BC");S(Z),wt.close()}}}yn.addEventListener("click",P=>{let F=P.target.closest("button");if(!F)return;let{do:O,pick:Z,part:J,color:se,mode:Y,product:oe,key:ue}=F.dataset;if(oe&&a){let ce=ns(ai(ue).find(Ce=>Ce.id===oe),Ct);ce&&Xs([{k:ue,t:ce}],ue,w);return}if(oe||O==="product-list")return Xs(Nt.filter(ce=>Ti(t[ce])).map(ce=>({k:ce,t:t[ce]})),ue);if(se||Y){e.mode=Y||(e.mode==="breath"?"breath":"static"),se&&(e.color=se),m();return}if(O==="pick-empty")return U("case");if(Z)return U(Z);if(J)return w(a,J);if(O==="remove")return w(a);if(["parts","perf","checks"].includes(O))return A(O);O==="reset-view"&&(ae("#angle").value="iso"),(O==="explode"||O==="glass"||O==="desk")&&(O==="explode"&&(l=!l),O==="glass"&&(c=!c),O==="desk"&&(o=!o,l=!1),p(),s?.update({desk:o,explode:l,glass:c})),O==="capture"&&s&&Ud(s.capture(),"my-pc.png"),O==="undo"&&E.length&&(e=JSON.parse(E.pop()),v()),O==="quote"&&M(),["budget","reset","presets","save","share"].includes(O)&&D(O)}),v(),s=await rc(e,!1,U,h),s||ae(".workspace-left").classList.add("limited"),i.has("edit")&&U(i.get("edit"))}var Zl=new Map(Ai.map(i=>[i.id,i])),Fd="etalab.pc.v1.prices",Od=i=>i.trim().normalize("NFKC").replace(/\s+/g,"").toLowerCase(),Bd=i=>[i?.price??"",i?.supply??0].join("/"),lc=(i,e)=>[...Zl.keys()].filter(t=>Bd(i[t])!==Bd(e[t])),kd=i=>i!==null&&typeof i=="object"&&!Array.isArray(i),zd=i=>Number.isSafeInteger(i)&&i>0&&i<=9999999,ri=(i,e,t=!1)=>`<option value="${Ue(i)}"${t?" selected":""}>${Ue(e)}</option>`,Ei=(i,e,t,n="alt")=>`<button type="button" class="btn ${n}" data-op="${i}">${t?Fe(t,17):""} ${e}</button>`;function Yl(i){if(!kd(i))throw Error("\u5FEB\u7167\u7684\u5E97\u52D9\u8A2D\u5B9A\u683C\u5F0F\u6709\u8AA4\u3002");let e={};for(let[t,n]of Object.entries(i)){if(!Zl.has(t)||!kd(n)||Object.keys(n).some(s=>!["price","supply"].includes(s))||n.price!==void 0&&!zd(n.price)||n.supply!==void 0&&(!Number.isInteger(n.supply)||!un[n.supply]))throw Error("\u5FEB\u7167\u4E2D\u542B\u672A\u77E5\u578B\u865F\u6216\u7121\u6548\u7684\u5E97\u50F9\u3001\u4F9B\u8CA8\u72C0\u614B\u3002\u8ACB\u4F7F\u7528\u9019\u500B\u578B\u9304\u532F\u51FA\u7684\u6A94\u6848\u3002");(n.price!=null||n.supply)&&(e[t]={...n.price==null?{}:{price:n.price},supply:n.supply||0})}return e}function Gd(){let i=[...new Set(Ai.map(v=>v.key))],e=12,t=Yl(Ct),n=structuredClone(t),s,r=1,a="all",o=new Map,c=[["all","\u578B\u9304\u54C1\u9805","boxes"],["price","\u81EA\u8A02\u5E97\u50F9","wallet"],["ready","\u6709\u73FE\u8CA8","package-check"],["out","\u66AB\u7F3A","circle-alert"]],l=(v,R)=>{let A=n[v.id];return R==="all"||R==="price"&&A?.price!=null||R==="ready"&&A?.supply===1||R==="out"&&A?.supply===3};yn.innerHTML=`<div class="wrap admin-page">
    <div class="stock-top">
      ${es("Inventory / Local","\u5E97\u52D9\u8A66\u7528","\u8ABF\u6574\u96F6\u4EF6\u552E\u50F9\u8207\u4F9B\u8CA8\u72C0\u614B\u3002\u5132\u5B58\u5F8C\u53EF\u5728\u540C\u4E00\u700F\u89BD\u5668\u7684\u7D44\u88DD\u9801\u67E5\u770B\u7D50\u679C\u3002")}
      <a href="builder.html" class="btn alt">${Fe("eye",18)} \u67E5\u770B\u7D44\u88DD\u9801</a>
    </div>
    <div class="stock-local">${Fe("monitor-dot",18)}<span>\u672C\u6A5F\u793A\u4F8B\u8CC7\u6599\uFF0C\u4E0D\u6703\u8B8A\u66F4\u9580\u5E02\u552E\u50F9\u3001\u5EAB\u5B58\u6216\u5176\u4ED6\u8A2A\u5BA2\u7684\u914D\u55AE\u3002</span></div>
    <div class="stock-totals" aria-label="\u5FEB\u901F\u7BE9\u9078">
      ${c.map(([v,R,A])=>`<button type="button" data-scope="${v}"><span>${Fe(A,18)} ${R}</span><strong></strong></button>`).join("")}
    </div>
    <section class="stock-list" aria-label="\u96F6\u4EF6\u578B\u9304">
      <div class="stock-filters">
        <label class="stock-search">${Fe("search",18)}<input id="stock-q" type="search" placeholder="\u641C\u5C0B\u578B\u865F\u3001\u54C1\u724C\u6216\u898F\u683C" aria-label="\u641C\u5C0B\u578B\u865F\u3001\u54C1\u724C\u6216\u898F\u683C" autocomplete="off"></label>
        <select id="stock-cat" aria-label="\u96F6\u4EF6\u985E\u5225">${ri("","\u6240\u6709\u985E\u5225")}${i.map(v=>ri(v,ft[v][0])).join("")}</select>
        <select id="stock-state" aria-label="\u4F9B\u8CA8\u72C0\u614B">${ri("","\u6240\u6709\u72C0\u614B")}${un.map((v,R)=>ri(R,v)).join("")}</select>
        <select id="stock-order" aria-label="\u6392\u5E8F">${ri("","\u578B\u9304\u9806\u5E8F")}${ri("asc","\u552E\u50F9\u7531\u4F4E\u5230\u9AD8")}${ri("desc","\u552E\u50F9\u7531\u9AD8\u5230\u4F4E")}${ri("changed","\u5DF2\u8ABF\u6574\u512A\u5148")}</select>
      </div>
      <div class="stock-meta"><span id="stock-count" role="status"></span><button type="button" data-op="clear">\u6E05\u9664\u7BE9\u9078</button></div>
      <div class="stock-labels stock-grid"><span>\u54C1\u9805\u8207\u898F\u683C</span><span>\u539F\u50F9\u5C4B\u53C3\u8003\u50F9</span><span>\u5E97\u50F9\uFF08NT$\uFF09</span><span>\u4F9B\u8CA8\u72C0\u614B</span><span>\u9084\u539F</span></div>
      <div id="stock-items"></div>
      <div class="stock-pager">
        <span>\u539F\u50F9\u5C4B\u5FEB\u7167 ${Ue(qr)} \xB7 \u5E97\u50F9\u7559\u7A7A\u5373\u6CBF\u7528\u53C3\u8003\u50F9</span>
        <div class="row"><button class="ctl" data-op="prev" aria-label="\u4E0A\u4E00\u9801">${Fe("chevron-left",18)}</button><b id="stock-page"></b><button class="ctl" data-op="next" aria-label="\u4E0B\u4E00\u9801">${Fe("chevron-right",18)}</button></div>
      </div>
    </section>
    <section class="stock-files">
      <div><h2>\u5E97\u52D9\u5FEB\u7167</h2><p>\u4EE5 JSON \u6A94\u5099\u4EFD\u5DF2\u5132\u5B58\u7684\u5E97\u50F9\u548C\u4F9B\u8CA8\u72C0\u614B\u3002\u53EF\u5728\u53E6\u4E00\u90E8\u88DD\u7F6E\u532F\u5165\u3002</p></div>
      <div>${Ei("download","\u532F\u51FA","download")}${Ei("upload","\u532F\u5165","file-text")}${Ei("reset","\u9084\u539F\u5168\u90E8","rotate-ccw")}</div>
      <input id="stock-file" type="file" accept=".json,application/json" hidden>
    </section>
    <div class="stock-save" hidden>
      <div role="status" id="stock-message"></div>
      <div>${Ei("cancel","\u53D6\u6D88\u8B8A\u66F4",null)}${Ei("save","\u5132\u5B58\u8B8A\u66F4","save","")}${Ei("undo","\u5FA9\u539F\u4E0A\u6B21\u5132\u5B58","rotate-ccw")}</div>
    </div>
  </div>`;let h=ae(".admin-page",yn),u=v=>ae("#stock-"+v,h),d=v=>ae('[data-op="'+v+'"]',h);function f(v){let R=v.id,A=n[R],L=A?.supply||0,U=Ue(v.name);return`<article class="stock-grid stock-item" data-part="${R}">
      <div class="stock-info"><span title="${Ue(ft[v.key][0])}">${Fe(ft[v.key][2],21)}</span>
        <div><strong>${U}</strong><small>${Ue(v.info)}</small></div></div>
      <div class="stock-retail"><span>\u539F\u50F9\u5C4B</span><a href="${Ue(v.source)}" target="_blank" rel="noopener noreferrer" title="${Ue(v.date)} \u539F\u50F9\u5C4B\u53C3\u8003\u50F9">${It(v.price)} ${Fe("arrow-up-right",13)}</a></div>
      <label><span>\u5E97\u50F9\uFF08NT$\uFF09</span><input aria-label="${U} \u7684\u5E97\u50F9" inputmode="numeric" autocomplete="off" placeholder="${v.price}" value="${Ue(o.get(R)??A?.price??"")}" aria-invalid="${o.has(R)}"></label>
      <label><span>\u4F9B\u8CA8\u72C0\u614B</span><select aria-label="${U} \u7684\u4F9B\u8CA8\u72C0\u614B" data-supply="${L}">${un.map((w,M)=>ri(M,w,L===M)).join("")}</select></label>
      <button type="button" data-op="revert" class="ctl" title="\u9084\u539F\u53C3\u8003\u50F9\u8207\u5F85\u78BA\u8A8D\u72C0\u614B" aria-label="\u9084\u539F ${U}">${Fe("rotate-ccw",17)}</button>
    </article>`}function _(){let v=new Set([...lc(n,t),...o.keys()]);for(let R of an("[data-scope]",h)){let A=R.dataset.scope;R.setAttribute("aria-pressed",a===A),ae("strong",R).textContent=Ai.filter(L=>l(L,A)).length}for(let R of an("[data-part]",h)){let A=R.dataset.part;R.classList.toggle("edited",v.has(A)),ae('[data-op="revert"]',R).disabled=!n[A]&&!o.has(A),ae("input",R).setAttribute("aria-invalid",o.has(A))}ae(".stock-save",h).hidden=!v.size&&!s,d("save").hidden=d("cancel").hidden=!v.size,d("save").disabled=o.size>0,d("undo").hidden=!!v.size,d("download").disabled=!!v.size,d("reset").disabled=!Object.keys(t).length&&!v.size,u("message").textContent=o.size?"\u5E97\u50F9\u8ACB\u586B 1 \u81F3 9,999,999 \u7684\u6574\u6578\uFF0C\u6216\u7559\u7A7A\u3002":v.size?v.size+" \u9805\u8B8A\u66F4\u5C1A\u672A\u5132\u5B58":"\u5DF2\u5132\u5B58\u5728\u6B64\u700F\u89BD\u5668",u("message").classList.toggle("stock-error",!!o.size)}function x(){let v=Od(u("q").value),R=u("cat").value,A=u("state").value,L=u("order").value,U=Ai.filter(D=>l(D,a)&&(!R||D.key===R)&&(!A||(n[D.id]?.supply||0)===Number(A))&&(!v||Od([D.name,D.info,D.brand,D.id,...ft[D.key]].join(" ")).includes(v))),w=D=>n[D.id]?.price??D.price;L==="changed"?U.sort((D,P)=>+!!n[P.id]-+!!n[D.id]):L&&U.sort((D,P)=>(w(D)-w(P))*(L==="asc"?1:-1));let M=Math.max(1,Math.ceil(U.length/e));r=Math.max(1,Math.min(r,M)),u("count").textContent="\u7B26\u5408 "+U.length+" \u9805",u("items").innerHTML=U.slice((r-1)*e,r*e).map(f).join("")||'<p class="stock-empty">\u6C92\u6709\u7B26\u5408\u7684\u96F6\u4EF6\uFF0C\u8ACB\u8ABF\u6574\u641C\u5C0B\u6216\u7BE9\u9078\u689D\u4EF6\u3002</p>',u("page").textContent=r+" / "+M,d("prev").disabled=r===1,d("next").disabled=r===M,_()}function m(v){let R=v.target.closest("[data-part]");if(!R)return;let A=R.dataset.part,L=ae("input",R),U=ae("select",R),w=L.value.normalize("NFKC").trim(),M=Number(U.value);U.dataset.supply=U.value,w&&(!/^\d+$/.test(w)||!zd(+w))?o.set(A,w):o.delete(A),!w&&!M?delete n[A]:n[A]={supply:M,...w&&!o.has(A)?{price:+w}:{}},_()}function p(v,R=!1){let A;try{A=Yl(Ft.get("prices",{}))}catch(L){Jt(L.message);return}if(lc(A,t).length){Jt("\u5176\u4ED6\u9801\u9762\u5DF2\u5132\u5B58\u8B8A\u66F4\u3002\u8ACB\u91CD\u65B0\u8F09\u5165\uFF0C\u907F\u514D\u8986\u84CB\u3002");return}if(!Ft.set("prices",v)){Jt("\u7121\u6CD5\u5BEB\u5165\uFF0C\u8ACB\u6AA2\u67E5\u700F\u89BD\u5668\u7684\u5132\u5B58\u6B0A\u9650\u3002");return}s=R?null:t,t=structuredClone(v),n=structuredClone(v);for(let L of Object.keys(Ct))delete Ct[L];Object.assign(Ct,v),o.clear(),x(),Jt(R?"\u5DF2\u5FA9\u539F\u4E0A\u6B21\u5132\u5B58":"\u5DF2\u5132\u5B58\uFF0C\u91CD\u65B0\u958B\u555F\u7D44\u88DD\u9801\u5373\u53EF\u67E5\u770B\u3002")}function E(v,R){let A=lc(v,t).length;on(R,`<div class="admin-page stock-confirm"><p>\u5C07\u6539\u52D5 ${A} \u500B\u54C1\u9805\uFF0C\u4E26\u6368\u68C4\u6B64\u9801\u5C1A\u672A\u5132\u5B58\u7684\u8B8A\u66F4\u3002\u5DF2\u5B58\u914D\u55AE\u6703\u4FDD\u7559\u3002</p>
      <div>${Ei("leave","\u53D6\u6D88",null)}${Ei("replace","\u78BA\u8A8D"+R,null,"")}</div></div>`),ae('[data-op="leave"]',wt).onclick=()=>wt.close(),ae('[data-op="replace"]',wt).onclick=()=>{wt.close(),p(v)}}function S(){let v={type:Fd,createdAt:new Date().toISOString(),prices:t},R=document.createElement("a");R.href=URL.createObjectURL(new Blob([JSON.stringify(v,null,2)],{type:"application/json"})),R.download="etalab-prices-"+v.createdAt.slice(0,10)+".json",R.click(),setTimeout(()=>URL.revokeObjectURL(R.href),1500)}u("file").onchange=async v=>{let R=v.target.files?.[0];if(R){v.target.value="";try{if(R.size>256*1024)throw Error("\u5FEB\u7167\u6A94\u6848\u8D85\u904E 256 KB\u3002");let A=JSON.parse(await R.text());if(A?.type!==Fd)throw Error("\u8ACB\u4F7F\u7528\u5E97\u52D9\u8A66\u7528\u532F\u51FA\u7684 JSON \u6A94\u3002");E(Yl(A.prices),"\u532F\u5165\u5FEB\u7167")}catch(A){Jt(A instanceof SyntaxError?"\u7121\u6CD5\u89E3\u6790 JSON\uFF0C\u8ACB\u4F7F\u7528\u5E97\u52D9\u5FEB\u7167\u3002":A.message)}}},u("items").oninput=m,u("items").onchange=m,u("q").oninput=()=>{r=1,x()};for(let v of["cat","state","order"])u(v).onchange=()=>{v==="state"&&["ready","out"].includes(a)&&(a="all"),r=1,x()};h.onclick=v=>{let R=v.target.closest("button");if(!R)return;if(R.dataset.scope){a=R.dataset.scope===a?"all":R.dataset.scope,u("state").value="",r=1,x();return}let A=R.dataset.op;if(A==="save"&&!o.size)return p(n);if(A==="undo"&&s)return p(s,!0);if(A==="download")return S();if(A==="upload")return u("file").click();if(A==="reset")return E({},"\u9084\u539F\u5168\u90E8");if(A==="revert"){let L=R.closest("[data-part]"),U=L.dataset.part;delete n[U],o.delete(U),L.outerHTML=f(Zl.get(U)),_();return}if(A==="cancel"&&(n=structuredClone(t),o.clear()),A==="clear"){a="all",r=1;for(let L of["q","cat","state","order"])u(L).value=""}(A==="prev"||A==="next")&&(r+=A==="prev"?-1:1),x(),(A==="prev"||A==="next")&&ae(".stock-list",h).scrollIntoView({block:"start"})},window.addEventListener("beforeunload",v=>{!o.size&&!lc(n,t).length||(v.preventDefault(),v.returnValue=!0)}),x()}var hc=document.body.dataset.page;yd(hc);var T2=(i,e,t)=>`<div class="between sec"><h2>${i}</h2>${e?`<a href="${e}">${t} ${Fe("arrow-right",18)}</a>`:""}</div>`,Vd=()=>'<section class="wrap ask between"><div><h2>\u6574\u7406\u4F60\u7684\u88DD\u6A5F\u9700\u6C42</h2><p>\u628A\u7528\u9014\u3001\u9810\u7B97\u548C\u914D\u55AE\u6574\u7406\u6210\u4E00\u4EFD\u53EF\u8907\u88FD\u7684\u8A62\u50F9\u55AE\u3002</p></div><a class="btn" href="contact.html">\u5EFA\u7ACB\u9700\u6C42\u55AE \u2197</a></section>';async function E2(){let i=hn();yn.innerHTML=`<section class="hero"><div class="wrap lead"><div class="pitch">
 ${wd("ET LAB &nbsp; / &nbsp; CUSTOM PC")}
 <h1>\u6253\u9020\u4F60\u7684<br><em>\u5C08\u5C6C\u4E3B\u6A5F</em></h1>
 <p>\u9078\u914D\u96F6\u4EF6\uFF0C\u65CB\u8F49\u4E3B\u6A5F\u78BA\u8A8D\u71C8\u5149\u548C\u7D50\u69CB\u3002<br>\u5728\u4E0D\u540C\u9810\u7B97\u4E4B\u9593\uFF0C\u6BD4\u8F03\u6548\u80FD\u8207\u76F8\u5BB9\u6027\u3002</p></div>
 <div class="hero-actions row"><a class="btn start" href="builder.html#${new URLSearchParams({preset:0})}">${Fe("box",22)} \u958B\u59CB 3D \u7D44\u88DD ${Fe("arrow-right",19)}</a><a class="btn alt" href="systems.html">\u700F\u89BD\u4E3B\u6A5F\u65B9\u6848</a></div>
 <div class="showcase">${sc()}<div class="hero-light"><span>RGB \u71C8\u6548</span>${Jr(i)}${xt("off","power","\u95DC\u9589\u71C8\u5149",'aria-pressed="false"')}</div></div>
 </div></section>
 <section class="wrap featured">${T2("\u7CBE\u9078\u4E3B\u6A5F\u65B9\u6848","systems.html","\u5168\u90E8\u65B9\u6848")}${Hl()}${Hs()}</section>
 ${Vd()}`;let e;ae(".hero-light").onclick=t=>{let n=t.target.closest("button");if(!n)return;let{color:s,mode:r}=n.dataset;s?(i.color=s,i.mode="static"):i.mode=r||(i.mode==="off"?"aurora":"off"),e?.update({mode:i.mode,color:i.color}),ae(".hero").style.setProperty("--ambient",i.mode==="off"?"#252930":i.mode==="aurora"?"#193670":i.color),ae(".swatches").outerHTML=Jr(i),ae("[data-do=off]").setAttribute("aria-pressed",i.mode==="off"),ae(".start").href="builder.html#preset=0&mode="+i.mode+"&color="+i.color.slice(1)},e=await rc(i,!0,t=>{ft[t]&&(location.href=ae(".start").href+"&edit="+t)})}function R2(){yn.innerHTML=`<div class="wrap detailed">${es("SYSTEMS","\u4E3B\u6A5F\u65B9\u6848","\u5148\u9078\u7528\u9014\uFF0C\u518D\u9010\u4EF6\u8ABF\u6574\u3002\u6BCF\u5957\u90FD\u80FD\u6539\u6210\u5E97\u5167\u73FE\u8CA8\u7D44\u5408\uFF0C\u4E5F\u53EF\u4EE5\u642D\u914D\u4F60\u539F\u672C\u7684\u96F6\u4EF6\u3002")}${Hl(!0)}${Hs()}<a class="inline-start" href="builder.html#blank=1">${Fe("plus")} \u5F9E\u7A7A\u767D\u6E05\u55AE\u7D44\u88DD</a></div>${Vd()}`}function C2(){an(".detailed .plan-card").forEach((i,e)=>{let t=dn(hn([2,0,1][e]),Ct),n=Nt.filter(s=>t[s]);an(".mini-item",i).forEach((s,r)=>{let a=n[r],o=t[a];Ti(o)&&(s.insertAdjacentHTML("afterbegin",Ws(o,a)),ae(".part-shot",s).onclick=()=>Xs(n.filter(c=>Ti(t[c])).map(c=>({k:c,t:t[c]})),a))})})}function I2(){let i=Ft.get("saved",[]);function e(){yn.innerHTML=`<div class="wrap saves">${es("MY BUILDS","\u5DF2\u5B58\u6E05\u55AE","\u6E05\u55AE\u5132\u5B58\u5728\u6B64\u700F\u89BD\u5668\u3002\u6BD4\u8F03\u6642\u4F9D\u76EE\u524D\u7684\u5E97\u5167\u8A2D\u5B9A\u8207\u53C3\u8003\u50F9\u683C\u91CD\u7B97\u3002")}
 ${i.length?`<div class="scroll"><table class="compare"><thead><tr><th>\u914D\u7F6E\u6BD4\u8F03</th>${i.map(({title:t,id:n,b:s})=>`<th><div class="between">${Ue(t)}${xt("remove","trash-2","\u79FB\u9664 "+t,'data-id="'+n+'"')}</div><a href="builder.html#load=${n}">\u7E7C\u7E8C\u7D44\u88DD ${Fe("arrow-right",15)}</a></th>`).join("")}</tr></thead><tbody>${["price","ok",...Nt.filter(t=>i.some(n=>dn(n.b,Ct)[t])),"rgb"].map(t=>`<tr><th>${{price:"\u5DF2\u77E5\u5C0F\u8A08",ok:"\u6AA2\u67E5\u7D50\u679C",rgb:"RGB \u71C8\u6548"}[t]||ft[t][0]}</th>${i.map(({b:n})=>{let s=dn(n,Ct),r=Pn(s);return`<td>${t==="price"?`<strong>${It(r.sum)}</strong>`:t==="ok"?Vs(r):t==="rgb"?Si[n.mode]:s[t]?Ue(s[t].name)+"<small>"+si(s[t])+"</small>":"\u2014"}</td>`}).join("")}</tr>`).join("")}</tbody></table></div>`:"<p>\u9084\u6C92\u6709\u5132\u5B58\u7684\u914D\u7F6E\u3002\u9032\u5165\u7D44\u88DD\u9801\uFF0C\u6309\u300C\u5132\u5B58\u300D\u5C31\u80FD\u5728\u9019\u88E1\u6BD4\u8F03\u3002</p>"}
 <a class="btn" href="builder.html">\u56DE\u5230 3D \u7D44\u88DD ${Fe("arrow-right")}</a></div>`,an("[data-do=remove]").forEach(t=>t.onclick=()=>{let n=i.findIndex(s=>s.id===t.dataset.id);n<0||(on("\u79FB\u9664\u6E05\u55AE",`<p>\u78BA\u5B9A\u5F9E\u6B64\u700F\u89BD\u5668\u79FB\u9664\u300C${Ue(i[n].title)}\u300D\uFF1F</p>${zn("delete","\u79FB\u9664","trash-2")}`),ae("[data-do=delete]").onclick=()=>{i.splice(n,1),Ft.set("saved",i),wt.close(),e(),Zr()})})}e()}function P2(){let i=Ft.get("current",null);yn.innerHTML=`<div class="wrap">${es("REQUEST","\u88DD\u6A5F\u9700\u6C42\u55AE","\u6574\u7406\u5E38\u7528\u8EDF\u9AD4\u3001\u73FE\u6709\u8A2D\u5099\u8207\u65B0\u96F6\u4EF6\u3002\u50C5\u4F9B\u8907\u88FD\uFF0C\u9019\u88E1\u4E0D\u6703\u6536\u96C6\u4F60\u7684\u8CC7\u6599\u3002")}
 <div class="contact"><div class="profile"><h2>PC LAB</h2><p>\u9084\u6C92\u6C7A\u5B9A\u898F\u683C\uFF1F\u5F9E\u4E09\u5957\u4E3B\u6A5F\u958B\u59CB\u6BD4\u8F03\u3002</p><a class="btn" href="systems.html">\u770B\u65B9\u6848</a></div>
 <div class="panel"><h2>\u6574\u7406\u8AEE\u8A62\u5167\u5BB9</h2><label>\u4E3B\u8981\u7528\u9014<select id="use">${["\u904A\u6232\u4E3B\u6A5F","\u526A\u8F2F\u8207\u5275\u4F5C","\u6587\u66F8\u8207\u65E5\u5E38","\u786C\u9AD4\u5347\u7D1A","\u7DAD\u4FEE\u8207\u5176\u4ED6"].map(e=>`<option>${e}</option>`).join("")}</select></label>
 <label>\u5E0C\u671B\u63A7\u5236\u7684\u9810\u7B97\uFF08NT$\uFF09<input type="number" id="budget" min="0" placeholder="\u53EF\u4EE5\u518D\u804A" value="${+i?.budget||""}"></label>
 <label>\u5176\u4ED6\u9700\u6C42<textarea id="more" rows="4" placeholder="\u5E38\u73A9\u7684\u904A\u6232\u3001\u820A\u4E3B\u6A5F\u578B\u865F\u3001\u984F\u8272\u504F\u597D\u2026">${Ue(i?.notes)}</textarea></label>
 ${i?`<label class="row"><input type="checkbox" id="include" checked>\u9644\u4E0A\u76EE\u524D\u6E05\u55AE \xB7 ${It(Pn(dn(i,Ct)).sum)}</label>`:'<a href="builder.html">\u4E5F\u53EF\u4EE5\u5148\u9078\u914D\u96F6\u4EF6 \u2192</a>'}
 <div class="row">${zn("copymsg","\u8907\u88FD\u8AEE\u8A62\u5167\u5BB9","copy")}</div><small>\u8907\u88FD\u5F8C\u53EF\u8CBC\u5230\u81EA\u5DF1\u7684\u8A18\u4E8B\u672C\u3002</small></div></div></div>`,ae("[data-do=copymsg]").onclick=()=>{let e=ae("#use").value+" "+ae("#more").value,t=+ae("#budget").value,n=i&&dn(i,Ct);Yr(ae("#include")?.checked?ta({...i,notes:e,budget:t},n,Pn(n),Si):"\u60A8\u597D\uFF0C\u60F3\u8ACB\u6559 "+e+(t?"\u3002\u6211\u7684\u9810\u7B97\u662F "+It(t):"\u3002\u9810\u7B97\u53EF\u4EE5\u518D\u8A0E\u8AD6")+"\uFF0C\u8B1D\u8B1D\uFF01")}}function D2(){yn.innerHTML=`<div class="wrap method">${es("DATA & SOURCES","\u884C\u60C5\u8207\u6E2C\u8A66\u4F86\u6E90","\u4F30\u50F9\u7528\u4F86\u6BD4\u8F03\u65B9\u6848\uFF0C\u5BE6\u969B\u552E\u50F9\u3001\u4F9B\u8CA8\u72C0\u6CC1\u53CA\u4EA4\u671F\u4EE5\u4F9B\u61C9\u5546\u78BA\u8A8D\u70BA\u6E96\u3002")}
 <article><h2>\u96F6\u4EF6\u884C\u60C5</h2><p>\u76EE\u9304\u9078\u9304 ${Ai.length} \u9805\u96F6\u4EF6\u8207\u5468\u908A\uFF0C\u50F9\u683C\u4EE5\u65B0\u53F0\u5E63\u8A08\u3002\u6BCF\u9805\u6A19\u793A\u8CC7\u6599\u65E5\u671F\uFF0C\u90E8\u5206\u9700\u7B26\u5408\u642D\u6A5F\u6216\u4EFB\u642D\u689D\u4EF6\u3002\u8CC7\u6599\u4FDD\u5B58\u5728\u7DB2\u7AD9\u7248\u672C\u4E2D\uFF0C\u4E26\u975E\u5373\u6642\u540C\u6B65\u3002\u5E97\u5167\u53E6\u8A2D\u50F9\u683C\u6642\u512A\u5148\u63A1\u7528\u5E97\u50F9\uFF0C\u672A\u8A2D\u5B9A\u73FE\u8CA8\u7684\u54C1\u9805\u4E00\u5F8B\u5F85\u78BA\u8A8D\u3002</p>${Qi(bd,"\u539F\u50F9\u5C4B\u7DDA\u4E0A\u4F30\u50F9")}<p>\u8A66\u7B97\u50C5\u52A0\u7E3D\u6709\u6A19\u50F9\u7684\u9805\u76EE\uFF0C\u672A\u8A08\u5DE5\u8CC7\u3001\u904B\u9001\u6216\u6298\u6263\u3002\u6CBF\u7528\u81EA\u5099\u9805\u76EE\u4EE5\u96F6\u5143\u8A08\uFF0C\u53E6\u8A62\u54C1\u9805\u4E0D\u542B\u5728\u5C0F\u8A08\u5167\u3002</p></article>
 <article><h2>\u5BE6\u6E2C\u600E\u9EBC\u770B</h2><p>\u5206\u5225\u5F15\u7528\u8655\u7406\u5668\u8207\u986F\u5361\u7684\u516C\u958B\u6E2C\u8A66\u3002\u5404\u4F86\u6E90\u7684\u5E73\u53F0\u3001\u904A\u6232\u7248\u672C\u548C\u756B\u8CEA\u4E0D\u540C\uFF0C\u8ACB\u5728\u540C\u4E00\u4F86\u6E90\u4E0B\u6BD4\u8F03\u3002\u540C\u6676\u7247\u4E0D\u540C\u6563\u71B1\u3001\u983B\u7387\u7684\u7248\u672C\u4E5F\u53EF\u80FD\u6709\u5DEE\u7570\u3002\u672A\u63D0\u4F9B\u6E2C\u8A66\u7684\u89E3\u6790\u5EA6\u6703\u7559\u7A7A\u3002</p><div class="row">${Qi("https://www.cpubenchmark.net/cpu-list/","PassMark")}${Qi("https://www.tomshardware.com/reviews/gpu-hierarchy,4388.html","Tom\u2019s Hardware")}${Qi("https://tweakers.net/best-buy-guide/videokaarten/benchmarks","Tweakers")}</div></article>
 <article><h2>3D \u6A21\u578B\u8207\u898F\u683C\u6AA2\u67E5</h2><p>\u4F9D\u96F6\u4EF6\u985E\u578B\u3001\u914D\u8272\u8207\u7279\u5FB5\u7E6A\u88FD\u5916\u89C0\uFF0C\u4E26\u975E\u539F\u5EE0 CAD \u5716\u3002\u81EA\u5099\u53CA\u7279\u6B8A\u8A02\u88FD\u54C1\u7684\u5916\u89C0\u3001\u6263\u5177\u3001\u7DDA\u6750\u8207\u5BE6\u969B\u5B89\u88DD\u7A7A\u9593\u9808\u4EBA\u5DE5\u6838\u5BE6\u3002\u529F\u8017\u4EE5 CPU\u3001GPU \u53C3\u8003\u74E6\u6578\u52A0\u5E73\u53F0\u53CA\u5132\u5B58\u3001\u98A8\u6247\u4F30\u7B97\uFF0C\u4FDD\u7559\u7D04 25% \u9918\u88D5\u5F8C\u8207\u986F\u5361\u5EFA\u8B70\u74E6\u6578\u53D6\u9AD8\u503C\u3002</p></article>
 <article><h2>\u5546\u54C1\u5716\u8207\u5916\u89C0</h2><p>\u5546\u54C1\u5716\u7247\u4EE5\u96F6\u4EF6\u539F\u5EE0\u53CA\u53F0\u7063\u901A\u8DEF\u70BA\u4F86\u6E90\u3002\u53EF\u9EDE\u9078\u96F6\u4EF6\u7E2E\u5716\u67E5\u770B\u4F86\u6E90\u8207\u5305\u88DD\u53C3\u8003\uFF0C\u540C\u7CFB\u5217\u5171\u7528\u5716\u7247\u6642\uFF0C\u8ACB\u4EE5\u6587\u5B57\u898F\u683C\u548C\u88DD\u6A5F\u524D\u78BA\u8A8D\u7684\u578B\u865F\u70BA\u6E96\u3002</p></article><article><h2>\u8CC7\u6599\u8207\u96B1\u79C1</h2><p>\u672C\u9801\u70BA\u516C\u958B\u529F\u80FD\u5C55\u793A\u3002\u6E05\u55AE\u8207\u5E97\u52D9\u8A2D\u5B9A\u53EA\u5B58\u65BC\u540C\u4E00\u700F\u89BD\u5668\uFF0C\u6E05\u9664\u7DB2\u7AD9\u8CC7\u6599\u6703\u4E00\u4F75\u79FB\u9664\u3002\u5206\u4EAB\u78BC\u53EA\u542B\u76EE\u9304\u54C1\u9805\u548C\u71C8\u6548\uFF0C\u5206\u4EAB\u524D\u53EF\u53E6\u884C\u8907\u88FD\u6709\u81EA\u5099\u578B\u865F\u53CA\u9810\u7B97\u7684\u5B8C\u6574\u5831\u50F9\u6587\u5B57\u3002</p></article></div>`}({index:E2,systems:R2,builder:Nd,saved:I2,contact:P2,source:D2,admin:Gd})[hc]();hc==="systems"&&C2();if(hc==="admin"){let i=new Map(Ai.map(t=>[t.id,t])),e=()=>{an(".stock-item").forEach(t=>{let n=i.get(t.dataset.part),s=ae(".stock-info>span",t);s&&Ti(n)&&(s.outerHTML=Ws(n,n.key))})};e(),new MutationObserver(e).observe(ae("#stock-items"),{childList:!0}),ae("#stock-items").addEventListener("click",t=>{let n=t.target.closest("[data-product]");n&&Xs([{k:n.dataset.key,t:ns(i.get(n.dataset.product),Ct)}],n.dataset.key)})}})();
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
