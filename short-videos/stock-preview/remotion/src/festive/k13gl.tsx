import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

/** Kit 3D WebGL2 kecil untuk festive-13..16: permukaan parametrik, bayang lembut, logam/seramik/jed/toon. Deterministik (bergantung pada t sahaja). */
export type V = [number, number, number];
export type Mat = Float32Array;
export type Mesh = {v: Float32Array; i: Uint32Array; dyn?: boolean};
export const M = (...a: Mat[]): Mat => a.reduce((p, q) => {
  const o = new Float32Array(16);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = p[r] * q[c * 4] + p[4 + r] * q[c * 4 + 1] + p[8 + r] * q[c * 4 + 2] + p[12 + r] * q[c * 4 + 3];
  return o;
});
export const T = (x: number, y = 0, z = 0): Mat => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]);
export const S = (x: number, y = x, z = x): Mat => new Float32Array([x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1]);
export const RX = (a: number): Mat => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); };
export const RY = (a: number): Mat => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); };
export const RZ = (a: number): Mat => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); };
export const ID = S(1);
export const sub = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const cross = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const norm = (a: V): V => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
export const ap = (m: Mat, p: V): V => [m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14]];
/** matriks yang membawa paksi Y ke arah d pada titik p */
export const along = (p: V, d: V, tw = 0): Mat => { const y = norm(d), a: V = Math.abs(y[1]) > 0.95 ? [1, 0, 0] : [0, 1, 0], x = norm(cross(a, y)), z = cross(x, y); return M(new Float32Array([...x, 0, ...y, 0, ...z, 0, ...p, 1]), RY(tw)); };
export const lin = (h: string): V => [1, 3, 5].map((i) => Math.pow(parseInt(h.slice(i, i + 2), 16) / 255, 2.2)) as V;
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const mixV = (a: V, b: V, k: number): V => [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)];
export const sm = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const ST = 11; // pos3 nor3 col3 uv2
/** Permukaan f(u,v) dengan u,v 0..1. Normal licin, titik sama dikimpal. */
export const surf = (nu: number, nv: number, f: (u: number, v: number) => V, col?: (u: number, v: number, p: V) => V, dyn = false): Mesh => {
  const n = (nu + 1) * (nv + 1), v = new Float32Array(n * ST), P: V[] = [], idx: number[] = [], map = new Map<string, number>(), w = new Int32Array(n), N = new Float32Array(n * 3);
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const k = j * (nu + 1) + i, p = f(i / nu, j / nv); P.push(p);
    const key = `${Math.round(p[0] * 2e4)},${Math.round(p[1] * 2e4)},${Math.round(p[2] * 2e4)}`; const q = map.get(key); if (q === undefined) { map.set(key, k); w[k] = k; } else w[k] = q;
    const c = col ? col(i / nu, j / nv, p) : [1, 1, 1];
    v.set([p[0], p[1], p[2], 0, 0, 0, c[0], c[1], c[2], i / nu, j / nv], k * ST);
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; idx.push(a, b, c, b, d, c); }
  for (let k = 0; k < idx.length; k += 3) {
    const [a, b, c] = [idx[k], idx[k + 1], idx[k + 2]], m = cross(sub(P[b], P[a]), sub(P[c], P[a]));
    for (const q of [a, b, c]) for (let e = 0; e < 3; e++) N[w[q] * 3 + e] += m[e];
  }
  for (let k = 0; k < n; k++) v.set(norm([N[w[k] * 3], N[w[k] * 3 + 1], N[w[k] * 3 + 2]]), k * ST + 3);
  return {v, i: new Uint32Array(idx), dyn};
};
/** Profil [r,y] dipusing. Titik berulang = bucu tajam. */
export const lathe = (pr: [number, number][], seg = 64, col?: (v: number, p: V, u: number) => V, rf = (_u: number, _v: number) => 1): Mesh => surf(seg, pr.length - 1, (u, v) => { const [r, y] = pr[Math.round(v * (pr.length - 1))], a = -u * TAU, k = r * rf(u, v); return [Math.cos(a) * k, y, Math.sin(a) * k]; }, col && ((u, v, p) => col(v, p, u)));
/** Haluskan profil (Catmull-Rom) */
export const smooth = (p: [number, number][], n = 8): [number, number][] => { const o: [number, number][] = []; for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(p.length - 1, i + 2)]; for (let k = 0; k < n; k++) { const t = k / n; o.push([0, 1].map((e) => 0.5 * (2 * b[e] + (c[e] - a[e]) * t + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * t * t + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * t ** 3)) as [number, number]); } } o.push(p[p.length - 1]); return o.map(([r, y]) => [Math.max(0, r), y]); };
export const ball = (nu = 40, nv = 24, col?: (u: number, v: number, p: V) => V, d: (u: number, v: number, p: V) => number = () => 1): Mesh => surf(nu, nv, (u, v) => { const a = -u * TAU, b = (v - 0.5) * Math.PI, p: V = [Math.cos(a) * Math.cos(b), Math.sin(b), Math.sin(a) * Math.cos(b)], k = d(u % 1, v, p); return [p[0] * k, p[1] * k, p[2] * k]; }, col);
/** kotak bucu bulat, separuh saiz w,h,d */
export const rbox = (w: number, h: number, d: number, r = 0.05, n = 4): Mesh => merge(([[0, 1, 2, 1], [0, 1, 2, -1], [1, 2, 0, 1], [1, 2, 0, -1], [2, 0, 1, 1], [2, 0, 1, -1]] as number[][]).map(([a, b, c, s]) => [surf(2 * n + 1, 2 * n + 1, (u, v) => {
  const L = [w, h, d], q = (k: number, l: number) => { const i = Math.round(k * (2 * n + 1)); return i <= n ? [-(l - r), -Math.cos((i / n) * Math.PI / 2)] : [l - r, Math.sin(((i - n - 1) / n) * Math.PI / 2)]; };
  const [pa, da] = q(u, L[a]), [pb, db] = q(s > 0 ? v : 1 - v, L[b]), o: V = [0, 0, 0], dir: V = [0, 0, 0]; const dl = norm([da, db, Math.sqrt(Math.max(0, 1 - Math.min(1, da * da))) * Math.sqrt(Math.max(0, 1 - Math.min(1, db * db))) * s]);
  dir[a] = dl[0]; dir[b] = dl[1]; dir[c] = dl[2]; o[a] = pa; o[b] = pb; o[c] = s * (L[c] - r); return [o[0] + dir[0] * r, o[1] + dir[1] * r, o[2] + dir[2] * r];
}), ID] as [Mesh, Mat]));
export const torus = (R: number, r: number, a = 64, b = 20): Mesh => surf(a, b, (u, v) => { const x = -u * TAU, y = v * TAU, k = R + r * Math.cos(y); return [k * Math.cos(x), r * Math.sin(y), k * Math.sin(x)]; });
/** Tiub sepanjang laluan p(s), jejari r(s) */
export const tube = (p: (s: number) => V, r: (s: number) => number, n = 60, m = 10, col?: (u: number, v: number, p: V) => V, dyn = false): Mesh => {
  const F: [V, V, V][] = []; let x: V = [1, 0, 0];
  for (let i = 0; i <= n; i++) { const s = i / n, d = norm(sub(p(Math.min(1, s + 1e-3)), p(Math.max(0, s - 1e-3)))); if (i === 0) x = norm(cross(Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], d)); const k = x[0] * d[0] + x[1] * d[1] + x[2] * d[2]; x = norm([x[0] - d[0] * k, x[1] - d[1] * k, x[2] - d[2] * k]); F.push([p(s), x, cross(d, x)]); }
  return surf(m, n, (u, v) => { const [c, a, b] = F[Math.round(v * n)], q = u * TAU, R = r(v), C = Math.cos(q) * R, D = Math.sin(q) * R; return [c[0] + a[0] * C + b[0] * D, c[1] + a[1] * C + b[1] * D, c[2] + a[2] * C + b[2] * D]; }, col, dyn);
};
/** Bentuk 2D (titik lawan jam, cembung/bintang dari c) tebal d, bevel b. */
export const slab = (pts: [number, number][], d = 0.1, b = 0.02, hole?: [number, number][]): Mesh => {
  const n = pts.length, P = (u: number) => pts[Math.round(u * n) % n], Q = (u: number): [number, number] => (hole ? hole[Math.round(u * n) % n] : [0, 0]);
  const k = (q: [number, number], f: number): [number, number] => { const l = Math.hypot(...q) || 1; return [q[0] * (1 - f / l), q[1] * (1 - f / l)]; };
  const rows: [number, number, number][] = [[1, 0, d / 2], [0, b, d / 2], [0, b, d / 2], [0, 0, d / 2 - b], [0, 0, d / 2 - b], [0, 0, -d / 2 + b], [0, 0, -d / 2 + b], [0, b, -d / 2], [0, b, -d / 2], [1, 0, -d / 2]]; if (hole) rows.push([1, 0, -d / 2], [1, 0, d / 2]);
  const parts: [Mesh, Mat][] = []; for (let i = 0; i < rows.length - 1; i += (1)) { if (i % 2 && i < 9) continue; const A = rows[i], B = rows[i + 1]; parts.push([surf(n, 1, (u, v) => { const r = v > 0.5 ? B : A, q = r[0] ? Q(u) : k(P(u), r[1]); return [q[0], q[1], r[2]]; }), ID]); if (i >= 9) break; }
  return merge(parts);
};
export const circ = (n: number, r = 1): [number, number][] => Array.from({length: n}, (_, i) => [Math.cos((i / n) * TAU) * r, Math.sin((i / n) * TAU) * r]);
/** titik segi empat selari dengan circ(n) */
export const sq = (n: number, r = 0.25): [number, number][] => circ(n).map(([x, y]) => { const k = r / Math.max(Math.abs(x), Math.abs(y)); return [x * k, y * k]; });
export const merge = (a: ([Mesh, Mat] | [Mesh, Mat, V])[]): Mesh => {
  const v = new Float32Array(a.reduce((s, [m]) => s + m.v.length, 0)), i = new Uint32Array(a.reduce((s, [m]) => s + m.i.length, 0)); let o = 0, q = 0;
  for (const [m, x, c] of a) {
    const flip = x[0] * (x[5] * x[10] - x[6] * x[9]) - x[4] * (x[1] * x[10] - x[2] * x[9]) + x[8] * (x[1] * x[6] - x[2] * x[5]) < 0;
    const sx = x[0] ** 2 + x[1] ** 2 + x[2] ** 2 || 1, sy = x[4] ** 2 + x[5] ** 2 + x[6] ** 2 || 1, sz = x[8] ** 2 + x[9] ** 2 + x[10] ** 2 || 1;
    for (let k = 0; k < m.v.length; k += ST) { const p = ap(x, [m.v[k], m.v[k + 1], m.v[k + 2]]), a3 = m.v[k + 3] / sx, b3 = m.v[k + 4] / sy, c3 = m.v[k + 5] / sz; const nn = norm([x[0] * a3 + x[4] * b3 + x[8] * c3, x[1] * a3 + x[5] * b3 + x[9] * c3, x[2] * a3 + x[6] * b3 + x[10] * c3]); v.set([...p, ...nn, ...(c ? [m.v[k + 6] * c[0], m.v[k + 7] * c[1], m.v[k + 8] * c[2]] : m.v.subarray(k + 6, k + 9)), m.v[k + 9], m.v[k + 10]], o + k); }
    for (let k = 0; k < m.i.length; k += 3) { i[q++] = m.i[k] + o / ST; i[q++] = m.i[k + (flip ? 2 : 1)] + o / ST; i[q++] = m.i[k + (flip ? 1 : 2)] + o / ST; }
    o += m.v.length;
  }
  return {v, i};
};
export type Item = {m: Mesh; x?: Mat; c?: string | V; rough?: number; metal?: number; sss?: number; em?: number; a?: number; flat?: boolean; toon?: boolean; line?: number; lc?: string; tex?: number; coat?: number; noShadow?: boolean};
export type Scene = {eye: V; at: V; fov?: number; roll?: number; ortho?: number; light?: V; lc?: string; li?: number; sky?: string; gnd?: string; amb?: number; rim?: number; floor?: number | null; fs?: number; ao?: [number, number, number, number?][]; sr?: number; soft?: number; sc?: string; exp?: number; items: Item[]};

const NOISE = `float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return .5*ns(p)+.25*ns(p*2.03)+.125*ns(p*4.1)+.0625*ns(p*8.2);}`;
const VS = `#version 300 es
layout(location=0) in vec3 p;invariant gl_Position;layout(location=1) in vec3 n;layout(location=2) in vec3 c;layout(location=3) in vec2 uv;
uniform mat4 VP,X,L;uniform mat3 N;uniform float ln;out vec3 P,Nn,C,O;out vec2 U;out vec4 Q;
void main(){vec4 w=X*vec4(p,1.);Nn=normalize(N*n);if(ln!=0.)w.xyz+=Nn*ln;P=w.xyz;C=c;O=p;U=uv;Q=L*w;gl_Position=VP*w;}`;
const FS = (tex: string) => `#version 300 es
precision highp float;precision highp sampler2DShadow;
in vec3 P,Nn,C,O;in vec2 U;in vec4 Q;out vec4 o;
uniform vec3 eye,ld,lcol,sky,gnd,col;uniform float rough,metal,sss,em,al,ln,rim,amb,coat,ex,fs,time,sz;uniform int mode,tid;uniform sampler2DShadow sh;uniform vec4 ao[16];uniform int nao;uniform vec3 lnc;
${NOISE}
void tex(int id,vec3 p,vec2 uv,inout vec3 c,inout float r,inout float m,inout vec3 n,inout float e){${tex}}
float shad(float nl){vec3 q=Q.xyz/Q.w*.5+.5;if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)return 1.;q.z-=.0012+.003*(1.-nl);float s=0.,j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)*6.28;for(int i=0;i<5;i++){float a=float(i)*2.4+j,r=sqrt(float(i)+.5)*1.5*sz;s+=texture(sh,vec3(q.xy+vec2(cos(a),sin(a))*r,q.z));}return s/5.;}
vec3 env(vec3 d,float r){float y=d.y*.5+.5;vec3 c=mix(gnd,sky,smoothstep(.5-.35-.3*r,.5+.25+.3*r,y));float k=.03+.35*r;
c+=lcol*1.6*smoothstep(-k,k,.42-abs(d.x-.45))*smoothstep(-k,k,.3-abs(d.y-.62))*step(0.,d.z+.6)*(1.-.5*r);
c+=sky*1.2*smoothstep(-k,k,.1-abs(d.x+.78))*smoothstep(-k,k,.5-abs(d.y-.2))*(1.-.5*r);return c;}
void main(){
 if(mode==2){o=vec4(pow(lnc,vec3(.4545)),1.);return;}
 float occ=1.;if(mode==1){for(int i=0;i<nao;i++){float d=length(P.xz-ao[i].xy)/ao[i].z;occ*=1.-ao[i].w*exp(-d*d*1.6);}float s=mix(1.,shad(1.),step(.001,fs));float A=1.-occ*(1.-fs*(1.-s));o=vec4(pow(lnc,vec3(.4545))*A,A);return;}
 vec3 n=normalize(Nn);if((mode&4)!=0)n=normalize(cross(dFdx(P),dFdy(P)));vec3 v=normalize(eye-P);if(dot(n,v)<0.)n=-n;
 vec3 c=C*col;float r=rough,m=metal,e=em;if(tid>0){tex(tid,O,U,c,r,m,n,e);n=normalize(n);}
 float nl=dot(n,ld),s=nl>-sss?shad(max(nl,0.)):0.;vec3 h=normalize(ld+v);
 if((mode&8)!=0){float k=smoothstep(.02,.06,nl*s)*.55+smoothstep(.55,.6,nl*s)*.2+.35;vec3 q=c*(k*lcol+amb*sky*.5)+vec3(.5)*smoothstep(.965,.975,dot(n,h))*s*(1.-r)+rim*.35*c*smoothstep(.7,.75,1.-dot(n,v));q+=c*e;o=vec4(pow(clamp(q*ex,0.,1.),vec3(.4545))*al,al);return;}
 float w=sss*.55,df=max(0.,(nl+w)/(1.+w))*mix(1.,s,1.-sss*.55);float a=r*r+.002;float nh=max(dot(n,h),0.),D=a*a/(3.1416*pow(nh*nh*(a*a-1.)+1.,2.));
 float fr=pow(1.-max(dot(n,v),0.),5.);vec3 f0=mix(vec3(.04),c,m),F=f0+(1.-f0)*fr*(1.-r*.7)*mix(.6,1.,m);
 vec3 am=mix(gnd,sky,n.y*.5+.5)*amb;vec3 dif=c*(1.-m)*(df*lcol+am);
 vec3 spc=F*min(D*.25/(.25+.75*a),14.)*max(nl,0.)*s*lcol+F*env(reflect(-v,n),r)*(1.-r*.6)*(.45+.55*m);
 if(coat>0.){float cf=.04+.6*fr;spc+=coat*(cf*env(reflect(-v,n),.04)+smoothstep(.9965,.998,nh)*s*lcol*1.3);}
 vec3 tr=sss*c*(pow(max(dot(-v,ld)*.5+.5,0.),2.)*.5+.45*pow(1.-max(dot(n,v),0.),1.5))*lcol;
 vec3 q=dif+spc+tr+c*e+rim*pow(1.-max(dot(n,v),0.),3.)*sky*.6;q*=ex;{float mx=max(max(q.r,q.g),max(q.b,1e-4)),t=mx<.55?mx:.55+.45*(1.-exp(-(mx-.55)/.45));vec3 hp=q*t/mx,pc=1.-exp(-q*1.25);q=mix(hp,pc,.22)+vec3(.35)*max(0.,mx-1.1)*.18;}
 o=vec4(pow(clamp(q,0.,1.),vec3(.4545))*al,al);}`;
/** FXAA ringkas: hanya piksel tepi dicampur */
const FX = `#version 300 es
precision highp float;uniform sampler2D T;uniform vec2 px;out vec4 o;float l(vec4 c){return dot(c.rgb,vec3(.3,.59,.11))+c.a*.5;}
void main(){ivec2 i=ivec2(gl_FragCoord.xy);vec4 m=texelFetch(T,i,0);float a=l(texelFetch(T,i+ivec2(-1,-1),0)),b=l(texelFetch(T,i+ivec2(1,-1),0)),c=l(texelFetch(T,i+ivec2(-1,1),0)),d=l(texelFetch(T,i+ivec2(1,1),0)),k=l(m),lo=min(k,min(min(a,b),min(c,d))),hi=max(k,max(max(a,b),max(c,d)));
if(hi-lo<max(.04,hi*.09)){o=m;return;}vec2 q=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float r=max((a+b+c+d)*.03,.008);q=clamp(q/(min(abs(q.x),abs(q.y))+r),-6.,6.)*px;vec2 u=gl_FragCoord.xy*px;
vec4 A=.5*(texture(T,u-q/6.)+texture(T,u+q/6.)),B=A*.5+.25*(texture(T,u-q*.5)+texture(T,u+q*.5));float e=l(B);o=(e<lo||e>hi)?A:B;}`;
const look = (e: V, a: V, roll = 0): Mat => { const z = norm(sub(e, a)), up: V = Math.abs(z[1]) > 0.999 ? [0, 0, -1] : [Math.sin(roll), Math.cos(roll), 0], x = norm(cross(up, z)), y = cross(z, x), d = (q: V) => -(q[0] * e[0] + q[1] * e[1] + q[2] * e[2]); return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, d(x), d(y), d(z), 1]); };
const persp = (f: number, as: number, n: number, r: number): Mat => { const k = 1 / Math.tan(f / 2); return new Float32Array([k / as, 0, 0, 0, 0, k, 0, 0, 0, 0, (r + n) / (n - r), -1, 0, 0, (2 * r * n) / (n - r), 0]); };
const orth = (h: number, as: number, n: number, r: number): Mat => new Float32Array([1 / (h * as), 0, 0, 0, 0, 1 / h, 0, 0, 0, 0, -2 / (r - n), 0, 0, 0, -(r + n) / (r - n), 1]);
const PLANE: Mesh = surf(1, 1, (u, v) => [(u - 0.5) * 400, 0, (0.5 - v) * 400]);
const viewOf = (s: Scene, asp: number) => M(s.ortho ? orth(s.ortho, asp, -60, 120) : persp(((s.fov ?? 30) * Math.PI) / 180, asp, 0.2, 120), look(s.eye, s.at, s.roll));
/** unjur titik dunia ke px 1920x1080 (untuk lapisan SVG di atas) */
export const proj = (s: Scene, p: V): [number, number, number] => { const m = viewOf(s, W / H), x = ap(m, p), w = m[3] * p[0] + m[7] * p[1] + m[11] * p[2] + m[15]; return [(x[0] / w * 0.5 + 0.5) * W, (0.5 - x[1] / w * 0.5) * H, w]; };

type St = {fx: WebGLProgram; ft: WebGLTexture; fb: WebGLFramebuffer; dp: WebGLProgram; dv: WebGLUniformLocation | null; dx: WebGLUniformLocation | null; g: WebGL2RenderingContext; pr: WebGLProgram; u: Record<string, WebGLUniformLocation | null>; sf: WebGLFramebuffer; st: WebGLTexture; cache: Map<Mesh, [WebGLVertexArrayObject, WebGLBuffer, WebGLBuffer]>};
const SM = 2048, BB = new WeakMap<Mesh, number[]>();
const init = (cv: HTMLCanvasElement, tex: string): St => {
  const g = cv.getContext('webgl2', {antialias: false, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true})!, pr = g.createProgram()!;
  for (const [k, s] of [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, FS(tex)]] as [number, string][]) { const q = g.createShader(k)!; g.shaderSource(q, s); g.compileShader(q); if (!g.getShaderParameter(q, g.COMPILE_STATUS)) throw new Error('GLSL ' + g.getShaderInfoLog(q)); g.attachShader(pr, q); }
  g.linkProgram(pr); const u: St['u'] = {}; for (let i = 0; i < g.getProgramParameter(pr, g.ACTIVE_UNIFORMS); i++) { const a = g.getActiveUniform(pr, i)!; u[a.name.replace('[0]', '')] = g.getUniformLocation(pr, a.name); }
  const dp = g.createProgram()!; for (const [k, q0] of [[g.VERTEX_SHADER, '#version 300 es\nlayout(location=0) in vec3 p;invariant gl_Position;uniform mat4 VP,X;void main(){vec4 w=X*vec4(p,1.);gl_Position=VP*w;}'], [g.FRAGMENT_SHADER, '#version 300 es\nprecision lowp float;out vec4 o;void main(){o=vec4(0.);}']] as [number, string][]) { const q = g.createShader(k)!; g.shaderSource(q, q0); g.compileShader(q); g.attachShader(dp, q); } g.linkProgram(dp);
  const fx = g.createProgram()!; for (const [k, q0] of [[g.VERTEX_SHADER, '#version 300 es\nvoid main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}'], [g.FRAGMENT_SHADER, FX]] as [number, string][]) { const q = g.createShader(k)!; g.shaderSource(q, q0); g.compileShader(q); if (!g.getShaderParameter(q, g.COMPILE_STATUS)) throw new Error('FX ' + g.getShaderInfoLog(q)); g.attachShader(fx, q); } g.linkProgram(fx);
  const ft = g.createTexture()!, fb = g.createFramebuffer()!, rb = g.createRenderbuffer()!; g.bindTexture(g.TEXTURE_2D, ft); g.texStorage2D(g.TEXTURE_2D, 1, g.RGBA8, cv.width, cv.height); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
  g.bindRenderbuffer(g.RENDERBUFFER, rb); g.renderbufferStorage(g.RENDERBUFFER, g.DEPTH_COMPONENT24, cv.width, cv.height); g.bindFramebuffer(g.FRAMEBUFFER, fb); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, ft, 0); g.framebufferRenderbuffer(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.RENDERBUFFER, rb);
  const st = g.createTexture()!; g.bindTexture(g.TEXTURE_2D, st); g.texStorage2D(g.TEXTURE_2D, 1, g.DEPTH_COMPONENT24, SM, SM);
  for (const [a, b] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_COMPARE_MODE, g.COMPARE_REF_TO_TEXTURE], [g.TEXTURE_COMPARE_FUNC, g.LEQUAL], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, a, b);
  const sf = g.createFramebuffer()!; g.bindFramebuffer(g.FRAMEBUFFER, sf); g.framebufferTexture2D(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.TEXTURE_2D, st, 0);
  return {g, pr, u, sf, st, fx, ft, fb, dp, dv: g.getUniformLocation(dp, 'VP'), dx: g.getUniformLocation(dp, 'X'), cache: new Map()};
};
const render = (S0: St, s: Scene, w: number, h: number) => {
  const {g, u, cache} = S0; g.useProgram(S0.pr);
  const vao = (m: Mesh) => { let c = cache.get(m); if (!c) { c = [g.createVertexArray()!, g.createBuffer()!, g.createBuffer()!]; g.bindVertexArray(c[0]); g.bindBuffer(g.ARRAY_BUFFER, c[1]); g.bufferData(g.ARRAY_BUFFER, m.v, g.STATIC_DRAW); g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, c[2]); g.bufferData(g.ELEMENT_ARRAY_BUFFER, m.i, g.STATIC_DRAW); [[0, 3, 0], [1, 3, 12], [2, 3, 24], [3, 2, 36]].forEach(([l, n, o]) => { g.enableVertexAttribArray(l); g.vertexAttribPointer(l, n, g.FLOAT, false, ST * 4, o); }); cache.set(m, c); } return c[0]; };
  const ld = norm(s.light ?? [0.5, 1, 0.6]), R = s.sr ?? 6, LV = M(orth(R, 1, 0, R * 6), look([s.at[0] + ld[0] * R * 3, s.at[1] + ld[1] * R * 3, s.at[2] + ld[2] * R * 3], s.at)), VP = viewOf(s, w / h);
  const obj = (it: Item, l: number, sh = false) => {
    const x = it.x ?? ID; g.uniformMatrix4fv(u.X, false, x); g.uniform1f(u.ln, l);
    const k = [x[0] ** 2 + x[1] ** 2 + x[2] ** 2 || 1, x[4] ** 2 + x[5] ** 2 + x[6] ** 2 || 1, x[8] ** 2 + x[9] ** 2 + x[10] ** 2 || 1];
    g.uniformMatrix3fv(u.N, false, [x[0] / k[0], x[1] / k[0], x[2] / k[0], x[4] / k[1], x[5] / k[1], x[6] / k[1], x[8] / k[2], x[9] / k[2], x[10] / k[2]]);
    if (!sh) { g.uniform3fv(u.col, typeof it.c === 'string' ? lin(it.c) : it.c ?? [1, 1, 1]); g.uniform1f(u.rough, it.rough ?? 0.5); g.uniform1f(u.metal, it.metal ?? 0); g.uniform1f(u.sss, it.sss ?? 0); g.uniform1f(u.em, it.em ?? 0); g.uniform1f(u.al, it.a ?? 1); g.uniform1f(u.coat, it.coat ?? 0); g.uniform1i(u.tid, it.tex ?? 0); }
    g.bindVertexArray(vao(it.m)); g.drawElements(g.TRIANGLES, it.m.i.length, g.UNSIGNED_INT, 0);
  };
  g.enable(g.DEPTH_TEST); g.disable(g.BLEND); g.depthMask(true); g.disable(g.CULL_FACE);
  g.uniform1i(u.sh, 0); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, null);
  g.bindFramebuffer(g.FRAMEBUFFER, S0.sf); g.viewport(0, 0, SM, SM); g.clear(g.DEPTH_BUFFER_BIT); g.colorMask(false, false, false, false); g.uniformMatrix4fv(u.L, false, LV); g.useProgram(S0.dp); g.uniformMatrix4fv(S0.dv, false, LV);
  for (const it of s.items) if (!it.noShadow && (it.a ?? 1) > 0.6) { g.uniformMatrix4fv(S0.dx, false, it.x ?? ID); g.bindVertexArray(vao(it.m)); g.drawElements(g.TRIANGLES, it.m.i.length, g.UNSIGNED_INT, 0); } g.useProgram(S0.pr);
  g.colorMask(true, true, true, true); g.bindFramebuffer(g.FRAMEBUFFER, S0.fb); g.bindTexture(g.TEXTURE_2D, S0.st); g.viewport(0, 0, w, h); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT);
  g.uniformMatrix4fv(u.VP, false, VP); g.uniform3fv(u.eye, s.ortho ? [s.at[0] + (s.eye[0] - s.at[0]) * 20, s.at[1] + (s.eye[1] - s.at[1]) * 20, s.at[2] + (s.eye[2] - s.at[2]) * 20] : s.eye); g.uniform3fv(u.ld, ld); const li = s.li ?? 1.9; g.uniform3fv(u.lcol, lin(s.lc ?? '#fff4e4').map((q) => q * li)); g.uniform3fv(u.sky, lin(s.sky ?? '#e8eeff')); g.uniform3fv(u.gnd, lin(s.gnd ?? '#8a6a60'));
  g.uniform1f(u.rim, s.rim ?? 0.15); g.uniform1f(u.amb, s.amb ?? 0.55); g.uniform1f(u.ex, s.exp ?? 0.85); g.uniform1f(u.fs, s.fs ?? 0.45); g.uniform1f(u.sz, (s.soft ?? 3.2) / SM);
  const A = new Float32Array(64); (s.ao ?? []).slice(0, 16).forEach((a, i) => A.set([a[0], a[1], a[2], a[3] ?? 0.45], i * 4)); g.uniform4fv(u.ao, A); g.uniform1i(u.nao, Math.min(16, s.ao?.length ?? 0));
  const op = s.items.filter((i) => (i.a ?? 1) >= 1), tr = s.items.filter((i) => (i.a ?? 1) < 1);
  /* pas kedalaman dahulu: setiap piksel dilorek sekali sahaja */
  g.colorMask(false, false, false, false); g.useProgram(S0.dp); g.uniformMatrix4fv(S0.dv, false, VP); for (const it of op) { g.uniformMatrix4fv(S0.dx, false, it.x ?? ID); g.bindVertexArray(vao(it.m)); g.drawElements(g.TRIANGLES, it.m.i.length, g.UNSIGNED_INT, 0); } g.colorMask(true, true, true, true); g.useProgram(S0.pr); g.depthFunc(g.LEQUAL); g.depthMask(false);
  for (const it of op) { g.uniform1i(u.mode, (it.flat ? 4 : 0) | (it.toon ? 8 : 0)); obj(it, 0); }
  g.depthMask(true); const ol = op.filter((i) => i.line); if (ol.length) { g.enable(g.CULL_FACE); g.cullFace(g.FRONT); g.uniform1i(u.mode, 2); for (const it of ol) { g.uniform3fv(u.lnc, lin(it.lc ?? '#2a1210')); obj(it, it.line!); } g.disable(g.CULL_FACE); }
  g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); g.depthMask(false);
  if (s.floor !== undefined && s.floor !== null) { g.uniform1i(u.mode, 1); g.uniform3fv(u.lnc, lin(s.sc ?? '#1a0c08')); obj({m: PLANE, x: T(0, s.floor, 0)}, 0); }
  for (const it of tr) { g.uniform1i(u.mode, (it.flat ? 4 : 0) | (it.toon ? 8 : 0)); obj(it, 0); }
  /* FXAA hanya dalam kotak objek; selebihnya disalin terus */
  let bx = [w, h, 0, 0]; for (const it of s.items) { let b = BB.get(it.m); if (!b) { b = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; for (let k = 0; k < it.m.v.length; k += ST) for (let e = 0; e < 3; e++) { b[e] = Math.min(b[e], it.m.v[k + e]); b[e + 3] = Math.max(b[e + 3], it.m.v[k + e]); } BB.set(it.m, b); } const x = M(VP, it.x ?? ID); for (let c = 0; c < 8; c++) { const p = [b[c & 1 ? 3 : 0], b[c & 2 ? 4 : 1], b[c & 4 ? 5 : 2]], q = (r: number) => x[r] * p[0] + x[4 + r] * p[1] + x[8 + r] * p[2] + x[12 + r], W1 = q(3); if (W1 < 0.05) { bx = [0, 0, w, h]; break; } const X = (q(0) / W1 * 0.5 + 0.5) * w, Y = (q(1) / W1 * 0.5 + 0.5) * h; bx = [Math.min(bx[0], X), Math.min(bx[1], Y), Math.max(bx[2], X), Math.max(bx[3], Y)]; } }
  const sx = Math.max(0, Math.floor(bx[0]) - 4), sy = Math.max(0, Math.floor(bx[1]) - 4), ex = Math.min(w, Math.ceil(bx[2]) + 4), ey = Math.min(h, Math.ceil(bx[3]) + 4);
  g.bindFramebuffer(g.READ_FRAMEBUFFER, S0.fb); g.bindFramebuffer(g.DRAW_FRAMEBUFFER, null); g.blitFramebuffer(0, 0, w, h, 0, 0, w, h, g.COLOR_BUFFER_BIT, g.NEAREST); g.enable(g.SCISSOR_TEST); g.scissor(sx, sy, Math.max(0, ex - sx), Math.max(0, ey - sy));
  g.bindFramebuffer(g.FRAMEBUFFER, null); g.useProgram(S0.fx); g.bindTexture(g.TEXTURE_2D, S0.ft); g.uniform2f(g.getUniformLocation(S0.fx, 'px'), 1 / w, 1 / h); g.disable(g.BLEND); g.disable(g.DEPTH_TEST); g.viewport(0, 0, w, h); g.drawArrays(g.TRIANGLES, 0, 3); g.disable(g.SCISSOR_TEST); g.depthMask(true);
  const used = new Set(s.items.map((i) => i.m)); for (const [m, c] of cache) if (m.dyn || (m !== PLANE && !used.has(m))) { g.deleteVertexArray(c[0]); g.deleteBuffer(c[1]); g.deleteBuffer(c[2]); cache.delete(m); }
};
/** tex: isi fungsi GLSL tex(id,p,uv,c,r,m,n,e); dipanggil bila item.tex > 0 */
export const GL: React.FC<{draw: (t: number) => Scene; tex?: string; style?: React.CSSProperties}> = ({draw, tex = '', style}) => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), st = useRef<St | null>(null), d = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;
  useLayoutEffect(() => { const c = ref.current!; st.current ??= init(c, tex); render(st.current, draw(t), c.width, c.height); });
  return <canvas ref={ref} width={W * d * .75} height={H * d * .75} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, ...style}} />;
};
