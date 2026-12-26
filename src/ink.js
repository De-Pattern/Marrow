// Ink: dots on paper that a sweep passes over, and that stick, stretch and part by themselves; and Syrup, the same thickness for any movement. No imports.
// Both are recipes in Marrow's own small language (lang.js), so they sound the same in the page, in an exported voice and in C.
export const DOTS = 384, KIN = 4, OFF = 1.25, ARC = 0.95; // how many dots, how many each holds on to, where the pendulum hangs, how far it swings
const U = '(@r*4.656612873077393e-10)', ROLL = '@r=LCG(@r);';

// where in a turn (0 to 1) the sweep reaches a place on the paper. The page draws the damp streak with the same sum (GLSL in app/inkgl.js)
export function phaseAt(x, y, shape, turns) {
  const w = v => v - Math.floor(v), t = w(Math.atan2(x, -y) / 6.283185307179586), a = Math.max(-1, Math.min(1, Math.atan2(x, y + OFF) / ARC)), p = Math.atan2(Math.sqrt(1 - a * a), -a) / 6.283185307179586, r = Math.sqrt(x * x + y * y), T = Math.max(1, Math.floor(turns + .5)); let s = (Math.floor((1 - r) * T - t + .5) + t) / T; if (s < 0) s += 1 / T; if (s >= 1) s -= 1 / T;
  const h = Math.max(0, Math.min(2, shape)); return h < 1 ? t + (p - t) * h : p + (s - p) * (h - 1);
}
// what is on the paper of a new part: a thick clot, two looser ones and a few strays. Always the same
export function firstDots() {
  let q = 77; const R = () => { q = (Math.imul(q, 1103515245) + 12345) & 0x7fffffff; return q / 0x7fffffff; }, o = Array(DOTS * 4).fill(0); let k = 0;
  const put = (x, y, s, w) => { o[k * 4] = +x.toFixed(5); o[k * 4 + 1] = +y.toFixed(5); o[k * 4 + 2] = +s.toFixed(5); o[k * 4 + 3] = +w.toFixed(3); k++; }, clot = (x, y, r, n, s) => { for (let i = 0; i < n; i++) { const a = R() * 6.2832, d = r * Math.pow(R(), .8); put(x + Math.cos(a) * d, y + Math.sin(a) * d, s * (.6 + R() * .8), .45 + R() * .55); } };
  clot(.38, -.34, .1, 26, .013); clot(-.42, .16, .17, 20, .012); clot(.12, .56, .13, 15, .011); for (let i = 0; i < 11; i++) { const a = R() * 6.2832, d = .3 + R() * .62; put(Math.cos(a) * d, Math.sin(a) * d, .006 + R() * .01, .3 + R() * .6); } return o;
}

const N = DOTS, K = KIN;
export const INK = { label: 'Ink', group: 'Movement', ctl: 1, once: 1, bus: 1, ink: 1,
  about: 'Dots of ink on paper, and a sweep that passes over them. Every dot it crosses is a tiny blow, so a thick clot is a roll and bare paper is silence. The dots are alive: they hold on to each other, drift, and pull apart in strings that thin and break. One paper is shared by all the notes, and goes on living between them.',
  set: { go: [0, ['always', 'while a key is held', 'from each strike']] },
  in: { hz: [0.25, 'hz', 0.005, 1000, 'Sweep speed'], shape: [0, 'n', 0, 2, 'Sweep shape'], turns: [5, 'n', 1, 16, 'Spiral turns'], drag: [0, 'sig', -1, 1, 'Drag the sweep'], thick: [0.55, 'amt', 0, 1, 'Viscosity'], life: [0.4, 'amt', 0, 1, 'Restless'], pull: [0.4, 'amt', 0, 1, 'Pull'], home: [0, 'amt', 0, 1, 'Remembers'], len: [0.03, 's', 0.0001, 4, 'Each lasts'], unlike: [0.25, 'amt', 0, 1, 'Unlike'], again: [0, 'sig', 0, 1, 'As first drawn'] },
  out: ['out', 'dot', 'dense', 'tension', 'snap', 'x', 'y'],
  data: { dots: [N * 4, firstDots] },
  arr: { x: N, y: N, s: N, w: N, n: N * K, l: N * K, f: N, m: N, u: N, v: N, a: N, b: N, d: N * K, h: 16, g: 16 }, show: ['x', 'y', 's', 'w', 'n', 'l'],
  st: { p: 0, c: 0, k: 0, q: 0, z: 0, o: 0, e: 0, t: 0, i: 0, j: 0, hw: 0, nw: 0, tm: 0, tt: 0, sn: 0, sw: 0, rl: 0, on: 0, gd: 0, br: 4 },
  run: `if($again>0.5&&@z<=0.5)@q=${N};@z=$again;if(^go>1.5&&STRIKE>0){@p=0;@c=0;}
@c-=1;if(@c<0){@c=15;for(var q=0;q<16;q++)@h[q]=0;
let mv=^go>0.5&&GATE<=0.5?0:1,dp=clamp(min($hz*16*ISR,0.4)*mv+$drag-@o,-0.45,0.45),sg=dp<0?-1:1,ad=abs(dp),p0=@p,two=abs($shape-1)<0.5?1:0,dry=1-16*ISR*2.2;@o=$drag;var hw=I(@hw);
for(var k=0;k<hw;k++){if(@s[k]>0){@w[k]*=dry;if(ad>0){for(var t=0;t<=two;t++){let e=((t>0.5?1-@f[k]:@f[k])-p0)*sg;e-=floor(e);if(e<ad){if(@m[k]>0.5)@m[k]=0;else{${ROLL}var c=I(min(15,e/ad*16));let a=&dots[k*4+3]*(1-$unlike*(${U}*0.5+0.5));@h[c]=1-(1-@h[c])*(1-clamp(a,0,1));@g[c]=k;@w[k]=1;}}}}}}
@p=wrap(p0+dp);let gk=min(1,16*ISR*(1.5+$hz*8));@gd-=@gd*gk;
let dt=512*ISR,lf=clamp($life,0,1),th=clamp($thick,0,1),br=1.45+6*th*th,cr=lerp(0.6,0.012,sqrt(th)),mob=lerp(14,3.5,th)*min(1,lf*5),sw=lf*(10+12*th*(1-lf)),pl=clamp($pull,0,1),hm=clamp($home,0,1);@br=br;
var many=@on<0.5?${N}:${N / 32};@on=1;for(var z=0;z<many;z++){var k=I(@k);var y4=k*4;let ts=&dots[y4+2];
if(ts<=0){@s[k]=0;}else{let nx=&dots[y4],ny=&dots[y4+1];@nw=k+1;
if(@s[k]<=0||@u[k]!=nx||@v[k]!=ny||@q>0){@x[k]=nx;@y[k]=ny;@u[k]=nx;@v[k]=ny;@m[k]=-1;${ROLL}@a[k]=${U}*0.7;${ROLL}@b[k]=${U}*0.7;for(var j=0;j<${K};j++){@n[y4+j]=0;@l[y4+j]=0;@d[y4+j]=99;}}
@s[k]=ts;let x=@x[k],y=@y[k],fx=0,fy=0,hx=0,hy=0,hn=0;
if(lf>0.0001){for(var j=0;j<${K};j++){var e=y4+j;var b=I(@n[e])-1;if(b>=0){if(@s[b]<=0){@n[e]=0;@l[e]=0;@d[e]=99;}else{let dx=@x[b]-x,dy=@y[b]-y,d=sqrt(dx*dx+dy*dy)+0.000000001,c=0.65*(ts+@s[b]),g=d/c,F=0;
if(@l[e]>0){let t=(g-1)/(br-1);if(t>=1){@n[e]=0;@l[e]=0;@d[e]=99;for(var o=0;o<${K};o++){if(I(@n[b*4+o])==k+1){@l[b*4+o]=0;@n[b*4+o]=0;@d[b*4+o]=99;}}@rl=1;if(@sw<=0){@sn=max(@sn,lerp(0.15,1,th));@sw=0.09;}@a[k]-=dx/d;@b[k]-=dy/d;@a[b]+=dx/d;@b[b]+=dy/d;}
else{@l[e]+=(g-@l[e])*cr*min(1,lf*3);F+=(g-@l[e])*(0.6+th*1.6);if(t>@tm)@tm=t;let al=@a[b]*@a[k]+@b[b]*@b[k]>0?1:-0.8;hx+=@a[b]*al;hy+=@b[b]*al;hn+=1;}}
else{if(g<1.2)@l[e]=max(g,1);else if(g<5)F+=pl*0.5*(5-g)*0.25;if(g>9){@n[e]=0;g=99;}}
@d[e]=g;if(g<1)F-=(1-g)*1.6;fx+=F*dx/d;fy+=F*dy/d;}}}
for(var j=0;j<6;j++){${ROLL}var b=I((${U}*0.5+0.5)*0.999*hw);if(j>4){${ROLL}var o=I(@n[y4+I((${U}*0.5+0.5)*3.99)])-1;if(o>=0){${ROLL}b=I(@n[o*4+I((${U}*0.5+0.5)*3.99)])-1;}}
if(b>=0&&b!=k){if(@s[b]>0){let dx=@x[b]-x,dy=@y[b]-y,d=sqrt(dx*dx+dy*dy)+0.000000001,g=d/(0.65*(ts+@s[b]));if(g<30&&g>1){let F=pl*0.16*(1-g/30);fx+=F*dx/d;fy+=F*dy/d;}if(g<1){fx-=(1-g)*dx/d;fy-=(1-g)*dy/d;}
if(g<9){var at=-1;let far=g;for(var o=0;o<${K};o++){if(I(@n[y4+o])==b+1)far=-1;}for(var o=0;o<${K};o++){if(@l[y4+o]<=0&&@d[y4+o]>far&&far>0){far=@d[y4+o];at=o;}}if(at>=0){@n[y4+at]=b+1;@l[y4+at]=0;@d[y4+at]=g;}}}}}
let ha=@a[k],hb=@b[k];if(hn>0){ha+=(hx/hn-ha)*0.12;hb+=(hy/hn-hb)*0.12;}${ROLL}ha+=${U}*0.16;${ROLL}hb+=${U}*0.16;let rr=sqrt(x*x+y*y);if(rr>0.9){let i=(rr-0.9)*3;ha-=x*i;hb-=y*i;}let hl=sqrt(ha*ha+hb*hb);if(hl>1){ha/=hl;hb/=hl;}@a[k]=ha;@b[k]=hb;
if(hm>0){let hd=hm*hm*0.6/ts;fx+=clamp((@u[k]-x)*hd,-3,3);fy+=clamp((@v[k]-y)*hd,-3,3);}
let vx=dt*(sw*ha+mob*fx),vy=dt*(sw*hb+mob*fy);x+=ts*clamp(vx,-0.6,0.6);y+=ts*clamp(vy,-0.6,0.6);rr=sqrt(x*x+y*y);if(rr>0.985){x*=0.985/rr;y*=0.985/rr;}@x[k]=x;@y[k]=y;}
let ta=wrap(atan2(x,-y)/TAU),pa=clamp(atan2(x,y+${OFF})/${ARC},-1,1),pp=atan2(sqrt(1-pa*pa),-pa)/TAU,tn=max(1,floor($turns+0.5)),sp=(floor((1-sqrt(x*x+y*y))*tn-ta+0.5)+ta)/tn;if(sp<0)sp+=1/tn;if(sp>=1)sp-=1/tn;let sh=clamp($shape,0,2),nf=sh<1?lerp(ta,pp,sh):lerp(pp,sp,sh-1);
let e0=@f[k]-@p,e1=nf-@p;e0-=floor(e0+0.5);e1-=floor(e1+0.5);if(@m[k]<0)@m[k]=0;else if(ad>0&&abs(e0)<0.25&&abs(e1)<0.25){if(e0*sg>0&&e1*sg<=0){if(@m[k]>0.5)@m[k]=0;else{@h[15]=max(@h[15],&dots[y4+3]*0.8);@g[15]=k;@w[k]=1;}}else if(e0*sg<=0&&e1*sg>0)@m[k]=1;}@f[k]=nf;}
@k+=1;if(@q>0)@q-=1;if(@k>=${N}){@k=0;@hw=@nw;@nw=0;@tt=@tm*sqrt(@tm)*lerp(0.3,1,th)*(1-@rl);@tm=0;}}
@i=1-exp(-ISR*5/$len);@j=1-exp(-ISR/0.03);if(@sw>0)@sw-=16*ISR;@rl-=@rl*16*ISR/lerp(0.2,1.8,clamp($thick,0,1));}
var c=15-I(@c);let a=@h[c]+@e;if(a>0&&@t>0){@e=min(a,1);a=0;}else @e=0;@t=a;%dot=a;if(a>0){var g=I(@g[c]);%x=@x[g];%y=-@y[g];@gd+=0.12*a;}
%out+=(1-%out)*min(a,1)-%out*@i;if(%out<0.000001)%out=0;%dense+=(@gd/(0.6+@gd)-%dense)*@j;%tension+=(@tt-%tension)*@j;%snap-=%snap*ISR*80;if(%snap<0.00005)%snap=0;if(@sn>0&&%snap<=0){%snap=@sn;@sn=0;}` };

// Syrup: whatever goes in is a finger stuck in something thick. What comes out is dragged after it, holds back, stretches, and lets go
export const SYRUP = { label: 'Syrup', group: 'Movement', pass: 1, syrup: 1,
  about: 'Makes any movement thick. Thin, it runs after what goes in. Thick, it hangs back and stretches like honey, then lets go all at once and swings into place. Tension climbs as it stretches, Snap is the moment it breaks. Any cable can be made thick this way: right click it.',
  in: { in: [0, 'sig', -1, 1, 'In'], thick: [0.6, 'amt', 0, 1, 'Viscosity'], reach: [0.5, 'n', 0.01, 4, 'Stretches to'], back: [0.03, 's', 0.0005, 2, 'Lets go in'], swing: [0.4, 'amt', 0, 1, 'Swings'] }, out: ['out', 'tension', 'snap'],
  st: { q: 0, v: 0, a: 0, w: 0, z: 0, on: 0, y: 0 }, coef: '@a=1-exp(-ISR/(0.0004*exp2(clamp($thick,0,1)*13)));@w=min(0.5,4*ISR/$back);@z=lerp(1,0.18,clamp($swing,0,1));',
  run: `if(@on<0.5){@on=1;@y=$in;}let e=$in-@y,br=max($reach,0.001);if(@q<0.5){@y+=e*@a;let t=abs(e)/br;%tension=min(t,1);@v=0;if(t>=1&&$thick>0.02){@q=1;%snap=lerp(0.3,1,clamp($thick,0,1));}}
else{@v+=@w*(e*@w-2*@z*@v);@y+=@v;%tension-=%tension*@w;if(abs(e)<br*0.06&&abs(@v)<br*@w*0.12)@q=0;}if(!(abs(@y)<100000)){@y=0;@v=0;@q=0;}
%snap-=%snap*ISR*80;if(%snap<0.00005)%snap=0;%out=@y;` };
