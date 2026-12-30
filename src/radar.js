// Radar: up to eight balls that roll on a surface with hills, holes and four walls, and a sweep that finds them. No imports.
// The surface is after Korg's Kaoss Physics, worked out anew; the sweep, the warning and the zones are after an air traffic screen. A recipe in Marrow's own language, so it is the same in the page, in an exported voice and in C.
export const BALLS = 8, HILLS = 4, ZONES = 3, SIZE = .045, G = 1.5; // SIZE: a ball's half width, where the surface goes from -1 to 1
// a ball: where it starts, how fast it is thrown (surface halves a second), 0 away 1 there 2 held by a hand, and a number that changes when it is thrown again
export const firstBalls = () => { const o = Array(BALLS * 6).fill(0); [[-.62, 0, 0, .95], [.4, .52, -.7, .35], [.1, -.7, 1.1, .2]].forEach((b, k) => [...b, 1, 0].forEach((v, j) => { o[k * 6 + j] = v; })); return o; };
export const firstHills = () => { const o = Array(HILLS * 4).fill(0); [0, 0, -1, .4].forEach((v, j) => { o[j] = v; }); return o; }; // where, how high (minus is a hole), how wide
export const firstZones = () => [.62, .6, .22, 0, 0, 0, 0, 0, 0], firstEdges = () => [.9, .9, .9, .9]; // zones: where and how wide. edges: top, right, bottom, left; over 1 throws back harder
// how high the surface is somewhere, for the picture
export function height(h, scale, x, y) { let z = 0; for (let k = 0; k < HILLS; k++) { const r = h[k * 4 + 3]; if (r > .01) z += h[k * 4 + 2] * scale * Math.exp(-((x - h[k * 4]) ** 2 + (y - h[k * 4 + 1]) ** 2) / (2 * r * r)); } return z; }
// where in its turn the sweep finds a place: a line that turns, a ring that grows, a line that crosses
export const bearing = (x, y, how) => how === 1 ? Math.min(.999, Math.hypot(x, y) / 1.4143) : how === 2 ? Math.min(.999, Math.max(0, x * .5 + .5)) : (Math.atan2(x, y) / 6.283185307179586 + 1) % 1;

const pulse = (o, w, t) => `if(@${w}>0){if(%${o}>0)%${o}=0;else{%${o}=@${w};@${w}=0;@${t}=$len;}}else if(@${t}>0){@${t}-=ISR;if(@${t}<=0)%${o}=0;}`;
export const RADAR = { label: 'Radar', group: 'Movement', ctl: 1, once: 1, runs: 1, radar: 1,
  about: 'Balls rolling on a surface, and a sweep that finds them. Throw one and it keeps going: over hills, round holes, off the walls and off the others. Each one it finds is a blow, two that come close are a warning, and where they are and how fast they go can move anything.',
  set: { start: [0, ['each key throws them', 'only throw does', 'they roll while a key is held']], sweep: [0, ['a line that turns', 'a ring that grows', 'a line that crosses']], edge: [0, ['walls', 'out one side, in the other']], meet: [0, ['they knock', 'they pass']] },
  in: { launch: [0, 'sig', 0, 1, 'Throw'], tiltx: [0, 'bi', -1, 1, 'Tilt across'], tilty: [0, 'bi', -1, 1, 'Tilt up'], rub: [0.12, 'amt', 0, 1, 'Friction'], time: [1, 'x', 0.01, 64, 'Time'], hz: [0.5, 'hz', 0.005, 60, 'Sweep speed'], hill: [1, 'n', -2, 2, 'Hills'], bounce: [1, 'n', 0, 1.6, 'Bounce'], pull: [0, 'bi', -1, 1, 'Pull together'], near: [0.4, 'n', 0.05, 2, 'Warns within'], every: [0, 'n', 0, 60, 'Throws again, s'], len: [0.02, 's', 0.0005, 2, 'Pulse length'] },
  out: ['x', 'y', 'speed', 'far', 'angle', 'x2', 'y2', 'x3', 'y3', 'ping', 'where', 'hit', 'near', 'zone'],
  data: { balls: [BALLS * 6, firstBalls], hills: [HILLS * 4, firstHills], zones: [ZONES * 3, firstZones], edges: [4, firstEdges] },
  arr: { x: BALLS, y: BALLS, u: BALLS, v: BALLS, m: BALLS, s: BALLS, f: BALLS, w: BALLS, l: BALLS, o: 9, n: 9 }, show: ['x', 'y', 'm', 'l'],
  st: { p: 0, c: 0, q: 0, g: 1, e: 0, pw: 0, pt: 0, hw: 0, ht: 0, zc: 0, nr: 0 },
  run: `if($launch>0.5&&@q<=0.5)@g=1;@q=$launch;if(^start<0.5&&STRIKE>0)@g=1;
@c-=1;if(@c<0){@c=15;if($every>0.001){@e+=16*ISR;if(@e>=$every){@e=0;@g=1;}}else @e=0;
let dt=^start>1.5&&GATE<=0.5?0:16*ISR*clamp($time,0,64),rb=clamp($rub,0,1),fr=exp(-dt*6*rb*rb),bn=max($bounce,0),pl=clamp($pull,-1,1),hs=$hill*${G};
for(var k=0;k<${BALLS};k++){var b=k*6;let on=&balls[b+4],sq=&balls[b+5];
if(on<0.5)@m[k]=0;else if(on>1.5){@m[k]=2;@s[k]=sq;@u[k]=0;@v[k]=0;@x[k]+=(clamp(&balls[b],-1,1)-@x[k])*0.06;@y[k]+=(clamp(&balls[b+1],-1,1)-@y[k])*0.06;}
else{if(@m[k]<0.5||@s[k]!=sq||@g>0.5){@x[k]=clamp(&balls[b],-1,1);@y[k]=clamp(&balls[b+1],-1,1);@u[k]=clamp(&balls[b+2],-8,8);@v[k]=clamp(&balls[b+3],-8,8);@s[k]=sq;}@m[k]=1;
let x=@x[k],y=@y[k],ax=$tiltx*4,ay=$tilty*4;
for(var h=0;h<${HILLS};h++){var a=h*4;let r=&hills[a+3];if(r>0.01){let dx=x-&hills[a],dy=y-&hills[a+1],q=1/(r*r),F=hs*&hills[a+2]*q*exp(-0.5*(dx*dx+dy*dy)*q);ax+=dx*F;ay+=dy*F;}}
if(pl!=0){for(var j=0;j<${BALLS};j++){if(j!=k&&@m[j]>0.5){let dx=@x[j]-x,dy=@y[j]-y,F=pl*0.5/(dx*dx+dy*dy+0.06);ax+=dx*F;ay+=dy*F;}}}
let vx=(@u[k]+ax*dt)*fr,vy=(@v[k]+ay*dt)*fr,sp=sqrt(vx*vx+vy*vy);if(sp>8){vx*=8/sp;vy*=8/sp;}
x+=vx*dt;y+=vy*dt;
if(^edge>0.5){x-=2*floor(x*0.5+0.5);y-=2*floor(y*0.5+0.5);}
else{if(x>1){if(abs(vx)>0.05)@hw=max(@hw,min(1,abs(vx)*0.4));x=max(-1,2-x);vx=-abs(vx)*bn*&edges[1];}else if(x<-1){if(abs(vx)>0.05)@hw=max(@hw,min(1,abs(vx)*0.4));x=min(1,-2-x);vx=abs(vx)*bn*&edges[3];}
if(y>1){if(abs(vy)>0.05)@hw=max(@hw,min(1,abs(vy)*0.4));y=max(-1,2-y);vy=-abs(vy)*bn*&edges[0];}else if(y<-1){if(abs(vy)>0.05)@hw=max(@hw,min(1,abs(vy)*0.4));y=min(1,-2-y);vy=abs(vy)*bn*&edges[2];}}
@x[k]=x;@y[k]=y;@u[k]=vx;@v[k]=vy;}}
@g=0;let nr=0,wn=max($near,0.02);
for(var k=0;k<${BALLS - 1};k++){if(@m[k]>0.5){for(var j=k+1;j<${BALLS};j++){if(@m[j]>0.5){let dx=@x[j]-@x[k],dy=@y[j]-@y[k],d=sqrt(dx*dx+dy*dy)+0.000001;nr=max(nr,1-d/wn);
if(^meet<0.5&&d<${SIZE * 2}){let nx=dx/d,ny=dy/d,rv=(@u[k]-@u[j])*nx+(@v[k]-@v[j])*ny;if(rv>0){if(rv>0.05)@hw=max(@hw,min(1,rv*0.4));if(@m[k]>1.5){@u[j]+=2*rv*nx;@v[j]+=2*rv*ny;}else if(@m[j]>1.5){@u[k]-=2*rv*nx;@v[k]-=2*rv*ny;}else{@u[k]-=rv*nx;@v[k]-=rv*ny;@u[j]+=rv*nx;@v[j]+=rv*ny;}}}}}}}
@nr+=(nr-@nr)*min(1,16*ISR/0.004);
@p=wrap(@p+min($hz*16*ISR,0.2));let zn=0;
for(var k=0;k<${BALLS};k++){@l[k]*=1-16*ISR*3;if(@m[k]>0.5){let x=@x[k],y=@y[k],r=sqrt(x*x+y*y),t=wrap(atan2(x,y)/TAU);if(^sweep>1.5)t=clamp(x*0.5+0.5,0,0.999);else if(^sweep>0.5)t=min(r/1.4143,0.999);
let e=t-@p;e-=floor(e+0.5);let o=@f[k];if(((o>0&&e<=0)||(o<0&&e>=0))&&abs(o)<0.25&&abs(e)<0.25){let am=clamp(1-r*0.45,0.2,1);if(am>=@pw){@pw=am;%where=y;}@l[k]=1;}@f[k]=e;
let ns=0;for(var z=0;z<${ZONES};z++){var a=z*3;let zr=&zones[a+2],dx=x-&zones[a],dy=y-&zones[a+1];if(zr>0.005&&dx*dx+dy*dy<zr*zr)ns=1;}if(ns>0.5&&@w[k]<0.5)@zc=1;@w[k]=ns;zn=max(zn,ns);}else{@f[k]=0;@w[k]=0;}}
let x=@x[0],y=@y[0];@o[0]=x;@o[1]=y;@o[2]=min(1,sqrt(@u[0]*@u[0]+@v[0]*@v[0])*0.4);@o[3]=min(1,sqrt(x*x+y*y)/1.4143);@o[4]=abs(atan2(y,x))/TAU*2;@o[5]=@x[1];@o[6]=@y[1];@o[7]=@x[2];@o[8]=@y[2];
@n[0]=(@o[0]-%x)*0.0625;@n[1]=(@o[1]-%y)*0.0625;@n[2]=(@o[2]-%speed)*0.0625;@n[3]=(@o[3]-%far)*0.0625;@n[4]=(@o[4]-%angle)*0.0625;@n[5]=(@o[5]-%x2)*0.0625;@n[6]=(@o[6]-%y2)*0.0625;@n[7]=(@o[7]-%x3)*0.0625;@n[8]=(@o[8]-%y3)*0.0625;
if(zn<0.5)%zone=0;else %zone=1;}else if(@zc>0){@zc=0;%zone=0;@c=0;}
%x+=@n[0];%y+=@n[1];%speed+=@n[2];%far+=@n[3];%angle+=@n[4];%x2+=@n[5];%y2+=@n[6];%x3+=@n[7];%y3+=@n[8];%near+=(@nr-%near)*0.02;
${pulse('ping', 'pw', 'pt')}${pulse('hit', 'hw', 'ht')}` };
// where a ball is going, for the dotted line ahead of it: the same sums as above, without the other balls
export function ahead(b, o, steps = 48, dt = .025) { let [x, y, u, v] = b; const P = [], h = o.hills, fr = Math.exp(-dt * 6 * o.rub * o.rub); for (let i = 0; i < steps; i++) { let ax = o.tiltx * 4, ay = o.tilty * 4; for (let k = 0; k < HILLS; k++) { const r = h[k * 4 + 3]; if (r > .01) { const dx = x - h[k * 4], dy = y - h[k * 4 + 1], q = 1 / (r * r), F = o.hill * G * h[k * 4 + 2] * q * Math.exp(-.5 * (dx * dx + dy * dy) * q); ax += dx * F; ay += dy * F; } } u = (u + ax * dt) * fr; v = (v + ay * dt) * fr; x += u * dt; y += v * dt; let cut = 0; if (o.edge) { if (Math.abs(x) > 1) { x -= 2 * Math.sign(x); cut = 1; } if (Math.abs(y) > 1) { y -= 2 * Math.sign(y); cut = 1; } } else { if (Math.abs(x) > 1) { u = -u * o.bounce * o.edges[x > 0 ? 1 : 3]; x = Math.max(-1, Math.min(1, 2 * Math.sign(x) - x)); } if (Math.abs(y) > 1) { v = -v * o.bounce * o.edges[y > 0 ? 0 : 2]; y = Math.max(-1, Math.min(1, 2 * Math.sign(y) - y)); } } P.push([x, y, cut]); } return P; }
// surfaces to begin with: hills, edges, and what else is changed
const flat = (...h) => { const o = Array(HILLS * 4).fill(0); h.forEach((q, k) => q.forEach((v, j) => { o[k * 4 + j] = v; })); return o; };
export const LANDS = { 'one hole, orbits': { hills: flat([0, 0, -1, .4]), edges: [.9, .9, .9, .9], in: { rub: 0, tiltx: 0, tilty: 0, bounce: 1 } }, 'two holes': { hills: flat([-.5, .1, -.9, .3], [.5, -.1, -.9, .3]), edges: [.8, .8, .8, .8], in: { rub: .08, tiltx: 0, tilty: 0, bounce: 1 } }, 'a hill between': { hills: flat([0, 0, .8, .32]), edges: [1, 1, 1, 1], in: { rub: .05, tiltx: 0, tilty: 0, bounce: 1 } }, pinball: { hills: flat([-.45, .3, .7, .16], [.45, .3, .7, .16], [0, -.1, .7, .16]), edges: [1, 1, 1.4, 1], in: { rub: .12, tiltx: 0, tilty: -.35, bounce: 1 } }, 'a dropped ball': { hills: flat(), edges: [.5, .7, .82, .7], in: { rub: .05, tiltx: 0, tilty: -.8, bounce: 1 } }, 'flat table': { hills: flat(), edges: [.95, .95, .95, .95], in: { rub: .14, tiltx: 0, tilty: 0, bounce: 1 } } };
