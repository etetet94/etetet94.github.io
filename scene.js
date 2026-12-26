'use strict';
(()=>{
const root=document.querySelector('.sculpture'),can=root.querySelector('canvas'),btn=root.querySelector('button'),back=root.querySelector('img'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
let dragging=false,running=!reduce.matches,visible=false,spinY=0,spinX=0,phase=0,clk=0,tick=0,x=0,y=0,v=0,draw;
function init(){
const gl=can.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:false,powerPreference:'low-power'});
if(!gl)throw Error('GPU unavailable');
const program=gl.createProgram();
function shader(type,src){let sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));gl.attachShader(program,sh)}
shader(gl.VERTEX_SHADER,`#version 300 es
layout(location=0) in vec3 pos;
layout(location=1) in vec3 dir;
layout(location=2) in vec3 parts;
uniform vec2 size;
uniform vec3 angles;
out vec3 N;
out vec3 P;
mat2 rot(float v){return mat2(cos(v),sin(v),-sin(v),cos(v));}
vec3 turn(vec3 v){v.xz=rot(angles.x)*v.xz;v.yz=rot(angles.y)*v.yz;v.xy=rot(angles.z)*v.xy;return v;}
void main(){vec3 p=turn(pos);N=turn(dir);P=parts;gl_Position=vec4(p.x*size.x,-p.y*size.y,-p.z*.28,1.0);}`);
shader(gl.FRAGMENT_SHADER,`#version 300 es
precision highp float;
in vec3 N;in vec3 P;
out vec4 color;
uniform float time;
float light(float v,float m,float w){float k=(v-m)/w;return exp(-k*k);}
void main(){
vec3 n=normalize(N);vec3 r=reflect(vec3(0.,0.,-1.),n);
float t=P.x,u=P.y,ao=pow(clamp(P.z,.02,1.),1.35);
float v=.74*r.y-.42*r.x+.21*r.z+.14*sin(4.*r.x+2.*r.z+t+time*.31);
float w=dot(vec3(.6,.32,-.68),r),rim=pow(1.-abs(n.z),3.);
float fres=light(v,-.42,.135)*(.64+.24*cos(w*4.))+light(v,-.48,.022)*.64+light(v,-.325,.013)*.38+light(v,.13,.016)*.83+light(v,.175,.012)*.57+light(v,.19,.055)*.29+light(v,.72,.20)*.92+light(w,-.61,.095)*max(0.,-r.y)*1.5+light(w,.43,.04)*max(0.,r.y)+rim*.66;
float cold=light(v,-.5,.3)*.81+light(w,-.24,.46)*.42+light(v,.59,.17)*.52+rim*.48;
float band=.5+.5*sin(u*4.+.71),fn=abs(sin(2.*u+.19));
float wire=light(fn,.55,.014)+light(fn,.61,.01)*.46+light(fn,.68,.008)*.6;
float lines=pow(.5+.5*sin(88.*u),5.)*(.7+.3*band)*(.13+cold)*.45;
float spec=fres*(.91+.31*sin(6.*u+1.))*ao;
vec3 rgb=vec3(.012,.026,.065)+vec3(.96,1.03,1.15)*spec+vec3(.12,.48,1.15)*(.28+.72*band)*cold*ao+vec3(.39,.65,.94)*(wire*(.19+fres)+lines);
rgb+=vec3(.35,.6,1.)*light(w,-.2,.23)*ao*.47;
color=vec4(rgb,1.);}`);
gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Linking shader');
gl.useProgram(program);gl.enable(gl.DEPTH_TEST);
const {sin:s,cos:c,pow,PI,abs,sqrt,max,min,exp}=Math;
const W=1,H=1,N=268,M=104,r=.359,spin=-.34,pitch=-.30,yaw=.08,aspect=1.4,tw=.5;
const len=a=>Math.hypot(...a),norm=a=>a.map(t=>t/len(a)),add=(a,b,u=1)=>a.map((x,i)=>x+b[i]*u),sub=(a,b)=>add(a,b,-1),cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],lerp=(a,b,u)=>add(a,sub(b,a),u);
function rotate([x,y,z]){let a=x*c(yaw)-z*s(yaw),b=x*s(yaw)+z*c(yaw),d=y*c(pitch)-b*s(pitch),f=y*s(pitch)+b*c(pitch);return [(a*c(spin)-d*s(spin))*aspect,a*s(spin)+d*c(spin),f]}
function curve(t){let k=1+.41*c(t*3);return rotate([k*c(2*t),k*s(2*t),.71*s(3*t)])}
let points=Array.from({length:40},(_,i)=>curve(i/40*PI*2))
function axis(t){let a=curve(t),n=norm(sub(curve(t+.001),curve(t-.001))),b=norm(cross(n,[0,0,1])),d=norm(cross(b,n)),k=tw*t+.46*s(t*3+.12);return [a,add(d.map(i=>i*c(k)),b,s(k)),add(b.map(i=>i*c(k)),d,-s(k))]}
let X0=90,Y0=90,X1=-90,Y1=-90,rows=[];
const powr=v=>Math.sign(v)*abs(v)**.58;
for(let i=0;i<N;i++){let t=i*2*PI/N,[o,a,b]=axis(t),row=[];for(let j=0;j<M;j++){let u=2*PI*j/M,p=add(add(o,a,r*1.22*powr(c(u))),b,r*.82*powr(s(u)));X0=min(X0,p[0]);Y0=min(Y0,p[1]);X1=max(X1,p[0]);Y1=max(Y1,p[1]);row.push({p,u,t})}rows.push(row)}
let S=.97*W/max(X1-X0,Y1-Y0);
for(let i=0;i<N;i++)for(let j=0;j<M;j++){
let v=rows[i][j],P=v.p;v.x=W/2+S*(P[0]-(X1+X0)*.5);v.y=H/2+S*(P[1]-(Y1+Y0)*.5);v.z=P[2]
let A=sub(rows[(i+1)%N][j].p,rows[(i+N-1)%N][j].p),B=sub(rows[i][(j+1)%M].p,rows[i][(j+M-1)%M].p),n=norm(cross(A,B));if(dot(n,sub(P,curve(v.t)))<0)n=n.map(k=>-k);v.n=n;
let ao=0;for(let pt of points){let g=sub(pt,P),l=dot(g,g);ao+=max(0,dot(g,n))/(l*l+.08)}v.ao=1/(1+ao*.097)
}

const data=new Float32Array((N+1)*(M+1)*9),idx=new Uint16Array(N*M*6);
let d=0,k=0;
for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){
 let v=rows[i%N][j%M],p=v.p;
 data.set([p[0]-(X1+X0)/2,p[1]-(Y1+Y0)/2,p[2],...v.n,i/N*PI*2,j/M*PI*2,v.ao],d);d+=9;
 if(i<N&&j<M){let a=i*(M+1)+j,b=a+M+1;idx.set([a,b,b+1,a,b+1,a+1],k);k+=6}
}
function upload(type,data){const b=gl.createBuffer();gl.bindBuffer(type,b);gl.bufferData(type,data,gl.STATIC_DRAW)}
upload(gl.ARRAY_BUFFER,data);upload(gl.ELEMENT_ARRAY_BUFFER,idx);
for(let i=0;i<3;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,36,12*i)}
const loc=k=>gl.getUniformLocation(program,k),a=loc('angles'),z=loc('size'),sec=loc('time');
draw=()=>{let scale=1.88/Math.max(X1-X0,(Y1-Y0)*can.width/can.height);const tilt=spinX+.06*Math.sin(phase*.55);scale*=1-.11*Math.abs(Math.sin(tilt));gl.viewport(0,0,can.width,can.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform2f(z,scale,scale*can.width/can.height);gl.uniform3f(a,spinY+.28*Math.sin(phase*.53),tilt,.07*Math.sin(phase*.34));gl.uniform1f(sec,phase);gl.drawElements(gl.TRIANGLES,idx.length,gl.UNSIGNED_SHORT,0)};
}
function fallback(){can.hidden=true;back.hidden=false;draw=()=>{back.style.transform='rotate('+(spinY*18+Math.sin(phase*.58)*4)+'deg) translateY('+(1.6*Math.sin(phase*.7))+'%)'}}
function size(){let dpr=Math.min(devicePixelRatio,2,1420/Math.max(1,root.clientWidth));can.width=Math.round(root.clientWidth*dpr);can.height=Math.round(root.clientHeight*dpr);draw()}
function render(now){tick=0;if(!visible||document.hidden)return;if(now-clk>31||dragging){let delta=Math.min(.05,(now-clk)/1000);clk=now;if(running&&!dragging)phase+=delta;if(!dragging){spinY+=v;v*=.9}draw()}if(running||Math.abs(v)>.0008)queue()}
function queue(){if(!tick)tick=requestAnimationFrame(render)}
function toggle(){btn.innerHTML='<svg><use href="#'+(running?'pause':'play')+'"/></svg>';btn.setAttribute('aria-label',running?'暫停主視覺':'播放主視覺');queue()}
try{init();size();back.hidden=true}catch{fallback()}
can.addEventListener('webglcontextlost',fallback);new ResizeObserver(size).observe(root);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;queue()}).observe(root);
document.addEventListener('visibilitychange',queue);reduce.addEventListener('change',()=>{running=!reduce.matches;toggle()});
const area=root.querySelector('.turn');area.onpointerdown=e=>{if(e.button!==0)return;dragging=true;x=e.clientX;y=e.clientY;v=0;area.setPointerCapture(e.pointerId)};
area.onpointermove=e=>{if(!dragging)return;v=(e.clientX-x)*.008;spinY+=v;spinX=Math.max(-.54,Math.min(.54,spinX+(e.clientY-y)*.004));x=e.clientX;y=e.clientY;area.setAttribute('aria-valuenow',String(Math.round(Math.sin(spinY)*180)));draw()};
area.onlostpointercapture=area.onpointercancel=()=>{dragging=false;v=running?Math.max(-.045,Math.min(.045,v)):0;queue()};
area.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();spinY+=(e.key==='ArrowLeft'?-.22:.22);area.setAttribute('aria-valuenow',String(Math.round(Math.sin(spinY)*180)));draw()}};
btn.onclick=()=>{running=!running;v=0;toggle()};toggle()
})();
