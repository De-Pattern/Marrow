// A patch as one plain C file (C99, only math.h, stdint.h and string.h; no memory is asked for). It does what the JavaScript does, number for number, so a voice heard in Marrow is the voice that runs in a plug-in, a game or a synthesizer.
import { compile, CH, seedOf } from './lang.js';
export const cname = s => { const n = String(s || 'voice').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '') || 'voice'; return /^[a-z]/.test(n) ? n : 'v_' + n; };
const f = v => { const s = String(+v); return /[.e]/.test(s) ? s : s + '.0'; };
export function toCode(patch, name = cname(patch.name)) {
  const Q = compile(patch, 'c'), { S, A, D, body, inits, cross, back, gates, params, voices, out } = Q, RUN = Q.run, N = name, U = N.toUpperCase(), rows = a => { let o = ''; for (let i = 0; i < a.length; i += 12) o += '  ' + a.slice(i, i + 12).map(f).join(', ') + ',\n'; return o; };
  const pull = (w, st) => S[w].map((s, i) => `double ${s[0]}=${st}[${i}];`).join('') + A[w].map(a => `${N}_mem*const ${a[0]}=${w === 'v' ? `s->${a[0]}[v]` : `s->${a[0]}`};`).join('') + D.map(d => `const ${N}_mem*const ${d[0]}=s->${d[0]};`).join(''), push = (w, st) => S[w].map((s, i) => `${st}[${i}]=${s[0]};`).join('');
  const seeds = (w, v) => S[w].map(s => f(s[1] === 'seed' ? seedOf(s[0], v) : s[1])).join(',') || '0.0', ext = s => s.replace(/\bEXTL\b/g, '(s->el?(double)s->el[s->exo+i]:0.0)').replace(/\bEXTR\b/g, '(s->er?(double)s->er[s->exo+i]:0.0)');
  const hand = 'const double SR=s->sr,ISR=1.0/SR,PRESS=s->press,HX=s->hx,HY=s->hy,HS=s->hs,HD=s->hd;const double*const P=s->P;double*const X=s->X;double*const B=s->B;(void)SR;(void)ISR;(void)PRESS;(void)HX;(void)HY;(void)HS;(void)HD;(void)P;(void)X;(void)B;';
  const quiet = 'const double GATE=0.0,PITCH=0.0,VEL=0.0,LUCK=0.0,STRIKE=0.0;const int i=0;(void)GATE;(void)PITCH;(void)VEL;(void)LUCK;(void)STRIKE;(void)i;';
  return `/* ${String(patch.name || 'voice').replace(/\*\//g, '')}: a voice made in Marrow.
   ${N} s;                          one instrument, ${voices} note${voices > 1 ? 's' : ''} (put it in static or slow memory: sizeof(${N}) is what it needs)
   ${N}_init(&s, 48000.0);
   ${N}_note_on(&s, 60, 0.8);       key 60 is middle C; loudness 0 to 1
   ${N}_run(&s, left, right, n);    makes n samples; best when n is a multiple of ${CH}
   ${N}_note_off(&s, 60);
   ${N}_set(&s, ${U}_..., x);       turns a knob; the names are listed below
   Everything random comes from fixed seeds, so the same notes give the same sound. */
#ifndef ${U}_H
#define ${U}_H
#include <math.h>
#include <stdint.h>
#include <string.h>
#ifndef ${U}_MEM
#define ${U}_MEM double            /* float halves the memory */
#endif
typedef ${U}_MEM ${N}_mem;
#define ${U}_VOICES ${voices}
enum { ${params.map((p, i) => `${U}_${p[0].replace(/\W/g, '_').toUpperCase()}=${i}`).join(', ') || U + '_NONE=0'} };
#define ${U}_KNOBS ${params.length}
typedef struct { int on, key, next, bye; double gate, to, pitch, vel, hit, luck, fade, quiet, nk, np, nv; int32_t age; } ${N}_voice;
typedef struct {
  double sr, P[${Math.max(1, params.length)}], T[${Math.max(1, params.length)}], X[${Math.max(1, cross.length) * CH}], B[${Math.max(1, back.length) * CH}], XH[${Math.max(1, cross.length)}];
  double vs[${voices}][${Math.max(1, S.v.length)}], gs[${Math.max(1, S.g.length)}], press, hx, hy, hs, hd${RUN ? `, hb[${voices}][${Math.max(1, back.length) * CH}]` : ''}, ghit, gvel, gluck, dl, dr, lim;
  int newest, broke, exo, bad, stop; int32_t clock, luck; const float *el, *er; ${N}_voice V[${voices}];
${A.v.map(a => `  ${N}_mem ${a[0]}[${voices}][${a[1]}];\n`).join('')}${A.g.map(a => `  ${N}_mem ${a[0]}[${a[1]}];\n`).join('')}${D.map(d => d[1] > 4096 ? `  const ${N}_mem *${d[0]};\n` : `  ${N}_mem ${d[0]}[${d[1]}];\n`).join('')}} ${N};
void ${N}_init(${N} *s, double sample_rate);
void ${N}_note_on(${N} *s, int key, double vel);
void ${N}_note_on_pitch(${N} *s, int key, double vel, double octaves_from_middle_c);
void ${N}_note_off(${N} *s, int key);
void ${N}_quiet(${N} *s);${RUN ? `
void ${N}_go(${N} *s, int yes);          /* its clocks go by themselves from the start: 0 stops them, 1 lets them go again */` : ''}
void ${N}_set(${N} *s, int knob, double value);
void ${N}_hand(${N} *s, double x, double y, double speed, double down);
void ${N}_press(${N} *s, double x);
void ${N}_input(${N} *s, const float *left, const float *right);  /* a sound to work on, for the next run */
void ${N}_run(${N} *s, float *left, float *right, int n);
#endif

#ifndef ${U}_ONLY_NAMES
#define TAU 6.283185307179586
#define I(x) ((int)(x))
#define MW static inline double
MW clamp(double x,double a,double b){return x<a?a:x>b?b:x;} MW lerp_(double a,double b,double t){return a+(b-a)*t;} MW wrap(double x){return x-floor(x);} MW min(double a,double b){return a<b?a:b;} MW max(double a,double b){return a>b?a:b;}
MW exp2_(double x){return exp(0.6931471805599453*(x>20.0?20.0:x<-20.0?-20.0:x));} MW LCG(double x){return (double)(int32_t)((uint32_t)(int32_t)x*1664525u+1013904223u);} MW sat(double x){return x>3.0?1.0:x<-3.0?-1.0:x*(27.0+x*x)/(27.0+9.0*x*x);}
MW sn(double p){double x=p-floor(p),y;x=x>0.75?x-1.0:x>0.25?0.5-x:x;y=x*x;return x*(6.283185307179586+y*(-41.34170224039975+y*(81.60524927607504+y*(-76.70585975306136+y*(42.05869394489765-y*14.9)))));}
MW blep(double t,double d){if(t<d){t/=d;return t+t-t*t-1.0;}if(t>1.0-d){t=(t-1.0)/d;return t*t+t+t+1.0;}return 0.0;}
static void FFT(${N}_mem*re,${N}_mem*im,const ${N}_mem*tw,int n){int a,r=0,b,h,k,j,l;for(a=1;a<n;a++){b=n>>1;for(;r&b;b>>=1)r^=b;r^=b;if(a<r){${N}_mem t=re[a];re[a]=re[r];re[r]=t;t=im[a];im[a]=im[r];im[r]=t;}}for(h=1;h<n;h*=2){const int s=(n>>1)/h;for(k=0;k<h;k++){const double wr=tw[k*s*2],wi=tw[k*s*2+1];for(j=k;j<n;j+=h*2){double xr,xi;l=j+h;xr=re[l]*wr-im[l]*wi;xi=re[l]*wi+im[l]*wr;re[l]=(${N}_mem)(re[j]-xr);im[l]=(${N}_mem)(im[j]-xi);re[j]=(${N}_mem)(re[j]+xr);im[j]=(${N}_mem)(im[j]+xi);}}}}
#define lerp lerp_
#define exp2 exp2_
#define abs(x) fabs(x)
${Q.far.join('\n').replace(/MEM_/g, N + '_mem')}
static const double ${N}_knob0[]={
${rows(params.length ? params.map(p => p[1]) : [0])}};
static const double ${N}_v0[${voices}][${Math.max(1, S.v.length)}]={${Array.from({ length: voices }, (_, v) => `{${seeds('v', v + 1)}}`).join(',\n')}};
static const double ${N}_g0[]={${seeds('g', 99)}};
${D.map(d => `static const ${N}_mem ${N}_${d[0]}0[]={\n${rows(d[2])}};\n`).join('')}
static void ${N}_vclear(${N} *s,int v){memcpy(s->vs[v],${N}_v0[v],sizeof s->vs[v]);${A.v.map(a => `memset(s->${a[0]}[v],0,sizeof s->${a[0]}[v]);`).join('')}
${inits.v ? `{${hand}${quiet}double*const st=s->vs[v];${pull('v', 'st')}\n${inits.v}${push('v', 'st')}}` : ''}}
static void ${N}_gclear(${N} *s){memcpy(s->gs,${N}_g0,sizeof s->gs);${A.g.map(a => `memset(s->${a[0]},0,sizeof s->${a[0]});`).join('')}
${inits.g ? `{${hand}${quiet}double*const st=s->gs;${pull('g', 'st')}\n${inits.g}${push('g', 'st')}}` : ''}}
void ${N}_init(${N} *s,double sr){int v;memset(s,0,sizeof *s);s->sr=sr;memcpy(s->P,${N}_knob0,${Math.max(1, params.length)}*sizeof(double));memcpy(s->T,s->P,sizeof s->P);s->hx=s->hy=0.5;s->lim=1.0;s->luck=12345;
${D.map(d => d[1] > 4096 ? `s->${d[0]}=${N}_${d[0]}0;` : `memcpy(s->${d[0]},${N}_${d[0]}0,sizeof s->${d[0]});`).join('')}
for(v=0;v<${voices};v++){s->V[v].key=-1;s->V[v].fade=1.0;${N}_vclear(s,v);}${N}_gclear(s);}
${RUN ? `static void ${N}_bye(${N}*s,int v){int i;s->V[v].bye=1;for(i=0;i<${CH};i++){${back.map((_, k) => `s->hb[v][${k * CH}+i]=${gates[k] ? '0.0' : `s->B[${k * CH + CH - 1}]`};`).join('')}}}\n` : ''}static void ${N}_start(${N} *s,int v,int fresh,int key,double vel,double pitch){${N}_voice*q=&s->V[v];if(fresh){${N}_vclear(s,v);q->pitch=pitch;}q->fade=1.0;q->next=0;q->bye=0;q->on=1;q->gate=1.0;q->key=key;q->to=pitch;q->vel=q->hit=vel;q->age=s->clock;q->quiet=0.0;
s->luck=(int32_t)LCG((double)s->luck);q->luck=(s->luck/2147483648.0+1.0)/2.0;${S.v.map((x,i)=>x[1]==='seed'?`if(fresh)s->vs[v][${i}]=LCG((double)(int32_t)((uint32_t)(int32_t)s->vs[v][${i}]+(uint32_t)s->luck));`:'').join('')}s->ghit=s->gvel=vel;s->gluck=q->luck;s->newest=v;${RUN ? `{int z;for(z=0;z<${voices};z++)if(z!=v&&s->V[z].on&&s->V[z].gate<0.5&&!s->V[z].bye)${N}_bye(s,z);}` : ''}}${RUN ? `
static void ${N}_stand(${N}*s){int v;for(v=0;v<${voices};v++)if(s->V[v].on&&!s->V[v].bye)return;{const double h=s->ghit,l=s->gvel;v=s->newest;${N}_start(s,v,1,-1,0.8,s->V[v].pitch);s->V[v].gate=s->V[v].hit=0.0;s->ghit=h;s->gvel=l;}}` : ''}
void ${N}_note_on_pitch(${N} *s,int key,double vel,double pitch){int v,b=-1;vel=vel<0.001?0.001:vel>1.0?1.0:vel;s->stop=0;s->clock++;
${patch.mono ? `b=0;if(s->V[0].on){${N}_start(s,0,0,key,vel,pitch);${+patch.glide > 0 ? '' : 's->V[0].pitch=pitch;'}return;}` : `for(v=0;v<${voices}&&b<0;v++)if(s->V[v].on&&s->V[v].key==key)b=v;for(v=0;v<${voices}&&b<0;v++)if(!s->V[v].on)b=v;
if(b<0){b=0;for(v=1;v<${voices};v++){${N}_voice*z=&s->V[v],*q=&s->V[b];double d=z->gate-q->gate;if(d<0.0||(d==0.0&&z->age<q->age))b=v;}}`}
(void)v;if(s->V[b].on){s->V[b].next=1;s->V[b].nk=key;s->V[b].nv=vel;s->V[b].np=pitch;}else ${N}_start(s,b,1,key,vel,pitch);}
void ${N}_note_on(${N} *s,int key,double vel){${N}_note_on_pitch(s,key,vel,(key-60)/12.0);}
void ${N}_note_off(${N} *s,int key){int v;for(v=0;v<${voices};v++)if(s->V[v].key==key){if(s->V[v].next){s->V[v].next=0;s->V[v].fade=1.0;}s->V[v].gate=0.0;}${RUN && !patch.mono ? `{int h=-1;for(v=0;v<${voices}&&h<0;v++)if(s->V[v].on&&s->V[v].gate>0.5)h=v;if(h>=0&&s->V[s->newest].gate<0.5)s->newest=h;for(v=0;v<${voices};v++)if(s->V[v].on&&s->V[v].gate<0.5&&!s->V[v].bye&&v!=s->newest)${N}_bye(s,v);}` : ''}}
void ${N}_quiet(${N} *s){int v;s->stop=1;for(v=0;v<${voices};v++){s->V[v].gate=0.0;s->V[v].on=s->V[v].next=0;${N}_vclear(s,v);}${N}_gclear(s);}
${RUN ? `void ${N}_go(${N} *s,int yes){if(yes)s->stop=0;else ${N}_quiet(s);}\n` : ''}void ${N}_set(${N} *s,int k,double x){if(k>=0&&k<${params.length}&&x-x==0.0)s->T[k]=x;}
void ${N}_hand(${N} *s,double x,double y,double sp,double d){s->hx=x;s->hy=y;s->hs=sp;s->hd=d;}
void ${N}_press(${N} *s,double x){s->press=x;}
void ${N}_input(${N} *s,const float*l,const float*r){s->el=l;s->er=r;}
static void ${N}_voice_run(${N} *s,int v,int n){${N}_voice*q=&s->V[v];int i,k;double f=q->fade,pk=0.0;const double df=q->next?-1.0/64.0:q->bye?-1.0/(s->sr*6.0):0.0;double STRIKE=q->hit;const double GATE=q->gate,PITCH=q->pitch,VEL=q->vel,LUCK=q->luck;double*const st=s->vs[v];${hand}(void)GATE;(void)PITCH;(void)VEL;(void)LUCK;q->hit=0.0;const double*const BV=${RUN ? 'q->bye?s->hb[v]:s->B' : 's->B'};(void)BV;
${pull('v', 'st')}
for(i=0;i<n;i++){
${ext(body.v)}f=max(0.0,f+df);${cross.map((c, k) => c[2] ? `if(v==s->newest)X[${k * CH}+i]=s->XH[${k}]=${c[1]};` : `{const double y=${c[1]};${c[0].d.ctl ? '' : 'const double a=y<0.0?-y:y;if(a>pk)pk=a;'}X[${k * CH}+i]+=y*f;}`).join('')}STRIKE=0.0;}
${push('v', 'st')}q->fade=f;(void)k;
if(!(pk-pk==0.0)${S.v.length ? `||!((${S.v.map(s => s[0]).join('+')})*0.0==0.0)` : ''}){${N}_vclear(s,v);s->broke++;q->on=0;for(k=0;k<${Math.max(1, cross.length) * CH};k++)if(!(X[k]-X[k]==0.0))X[k]=0.0;return;}
q->quiet=pk<0.00002&&q->gate<0.5?q->quiet+n:0.0;if((q->quiet>s->sr*0.25${RUN ? '&&v!=s->newest' : ''})||(q->bye&&!q->next&&f<=0.0))q->on=0;}
void ${N}_run(${N} *s,float*L,float*R,int total){int at,i,k,v;const double DCK=1.0-exp(-6.2832*5.0/s->sr),LK=1.0-exp(-1.0/(0.12*s->sr));${RUN ? `if(!s->stop)${N}_stand(s);` : ''}
for(at=0;at<total;at+=${CH}){const int n=total-at<${CH}?total-at:${CH};memset(s->X,0,sizeof s->X);${cross.map((c, k) => c[2] ? `for(k=0;k<${CH};k++)s->X[${k * CH}+k]=s->XH[${k}];` : '').join('')}s->exo=at;for(k=0;k<${params.length};k++){const double d=s->T[k]-s->P[k];if(d!=0.0)s->P[k]=fabs(d)<1e-9*(1.0+fabs(s->T[k]))?s->T[k]:s->P[k]+d*0.3;}
for(v=0;v<${voices};v++){${N}_voice*q=&s->V[v];if(!q->on)continue;if(q->next&&q->fade<=0.0)${N}_start(s,v,1,(int)q->nk,q->nv,q->np);if(q->pitch!=q->to){q->pitch+=(q->to-q->pitch)*${+patch.glide > 0 ? `(1.0-exp(-n/(${f(patch.glide)}*s->sr*0.3)))` : '1.0'};if(fabs(q->to-q->pitch)<1e-5)q->pitch=q->to;}${N}_voice_run(s,v,n);}
{double g=0.0;for(v=0;v<${voices};v++)if(s->V[v].gate>0.5)g=1.0;{const double GATE=g,PITCH=s->V[s->newest].pitch,VEL=s->gvel,LUCK=s->gluck;double STRIKE=s->ghit;double*const st=s->gs;${hand}(void)GATE;(void)PITCH;(void)VEL;(void)LUCK;s->ghit=0.0;
${pull('g', 'st')}
for(i=0;i<n;i++){
${ext(body.g)}{double l=${out.map(n => `${n.id}o_l`).join('+') || '0.0'},r=${out.map(n => `${n.id}o_r`).join('+') || '0.0'},p;if(!(fabs(l)<1e6)||!(fabs(r)<1e6)){l=r=0.0;s->bad=1;}
s->dl+=(l-s->dl)*DCK;s->dr+=(r-s->dr)*DCK;l-=s->dl;r-=s->dr;p=0.9/(max(fabs(l),fabs(r))+1e-9);s->lim+=(1.0-s->lim)*LK;if(s->lim>p)s->lim=p;L[at+i]=(float)(l*s->lim);R[at+i]=(float)(r*s->lim);}
${back.map((v, k) => `B[${k * CH}+i]=${v};`).join('')}STRIKE=0.0;}
${push('g', 'st')}if(s->bad${S.g.length ? `||!((${S.g.map(s => s[0]).join('+')})*0.0==0.0)` : ''}){${N}_gclear(s);s->broke++;s->bad=0;s->dl=s->dr=0.0;s->lim=1.0;memset(s->B,0,sizeof s->B);}}}}}
#undef TAU
#undef I
#undef MW
#undef lerp
#undef exp2
#undef abs
#endif
`;
}
// what somebody else's chat or program needs to know, in words
export function note(patch) {
  const N = cname(patch.name), Q = compile(patch, 'js'), by = new Map(Q.L.nodes.map(n => [n.id, n])); const label = k => { const [a, b] = k.split('.'); if (a === 'cable') { const c = Q.L.cab.get(b); return c ? `how much ${(by.get(c.from[0]).name || by.get(c.from[0]).d.label)} moves ${c.to[0] === 'cable' ? 'a cable' : (by.get(c.to[0]).name || by.get(c.to[0]).d.label) + ' ' + ((by.get(c.to[0]).d.in[c.to[1]] || [])[4] || c.to[1])}` : 'a cable'; } const n = by.get(a), p = n && n.d.in[b]; return n ? `${n.name || n.d.label}: ${p ? p[4] || b : b}` : `${k}`; };
  return `# ${patch.name || 'voice'}\n\n${patch.about ? patch.about + '\n\n' : ''}A synthesizer voice made in Marrow (De-Pattern). Nothing in it is sampled${Q.D.some(d => d[4] === 'pcm') ? ' except the recordings its owner put on it' : ''}. ${Q.voices} note${Q.voices > 1 ? 's' : ''} at once${patch.mono ? ', played as one' : ''}.\n\n## The files\n\n- \`${N}.marrow.json\`: the patch itself. Open it in Marrow to change it.\n- \`${N}.js\`: the voice as one JavaScript module with no imports, for a game or a page.\n- \`${N}.h\`: the same voice as one C file (C99), for a plug-in, a synthesizer or firmware.\n\nBoth sound the same. If the sound should change, change the patch in Marrow and export again; do not edit these by hand.\n\n## JavaScript\n\n\`\`\`js\nimport make, { knobs } from './${N}.js';\nconst v = make(48000);                 // the sample rate\nv.on(60, 0.8);                         // key (60 is middle C), loudness 0 to 1; a third number is the pitch in octaves from middle C\nv.run(left, right, n);                 // fills n samples of two Float32Arrays: call it inside an AudioWorklet\nv.off(60);\nv.set(knobs['${(Q.params[0] || ['name'])[0]}'], 0.5);   // turn a knob\nv.hand(x, y, speed, down);             // a gesture: 0 to 1, 0 to 1, about 0 to 1, 0 or 1\n${Q.run ? 'v.go(0);                               // it has a clock that goes by itself from the first run(): 0 stops it, 1 or a key lets it go again\\n' : ''}\`\`\`\n\n## C\n\n\`\`\`c\n#include "${N}.h"\nstatic ${N} s;\n${N}_init(&s, 48000.0);\n${N}_note_on(&s, 60, 0.8);\n${N}_run(&s, left, right, 64);\n${N}_note_off(&s, 60);\n\`\`\`\n\nInclude it in one source file. In others, write \`#define ${N.toUpperCase()}_ONLY_NAMES\` first. It asks for no memory and calls only the math library. It works in double precision: on a small chip, expect to simplify it.\n\n${patch.panel && patch.panel.items && patch.panel.items.some(i => i.to && i.to.length) ? `## The face\n\nThese are the controls its maker chose. Each goes from 0 to 1 and moves one or more knobs. \`from\` and \`to\` are the knob at 0 and at 1; log means equal steps multiply.\n\n| control | kind | moves | from | to |\n|---|---|---|---|---|\n${patch.panel.items.flatMap(i => [...(i.to || []).map(t => [i, t, i.t === 'pad' ? ', across' : '']), ...(i.up || []).map(t => [i, t, ', up'])]).map(([i, t, w]) => `| ${String(i.name || i.id).replace(/\|/g, '/')}${w} | ${i.t} | \`${t.k}\` | ${+(+t.lo).toPrecision(5)} | ${+(+t.hi).toPrecision(5)}${t.log ? ' (log)' : ''}${t.bend ? ' (bend ' + t.bend + ')' : ''} |`).join('\n')}\n\n${(patch.presets || []).length ? `It has ${patch.presets.length} presets: ${patch.presets.map(p => p.name).join(', ')}. They are in the .json, each a value for every knob.\n\n` : ''}` : ''}## The knobs\n\n| name | what it is | as saved |\n|---|---|---|\n${Q.params.map(p => `| \`${p[0]}\` | ${label(p[0])} | ${+(+p[1]).toPrecision(5)} |`).join('\n')}\n`;
}
export function toModule(patch, toJS) { const j = toJS(patch); return `// ${String(patch.name || 'voice').replace(/\s+/g, ' ')}: a voice made in Marrow. No imports, nothing sampled. How to use it is in the note beside this file.\nexport const knobs = ${JSON.stringify(Object.fromEntries(j.params.map((p, i) => [p, i])))};\nexport const tables = ${JSON.stringify(Object.fromEntries(j.data.map((p, i) => [p, i])))}; // drawn data: v.data(tables['n3.pts'], [numbers])\nexport const patch = ${JSON.stringify(patch).length < 200000 ? JSON.stringify(patch) : 'null'};\nexport default function make(SR = 48000) {\n${j.code}\n}\n`; }
