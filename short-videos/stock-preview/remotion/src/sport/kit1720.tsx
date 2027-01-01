/** Alat bersama unit sport-17..20 sahaja: geometri basikal (sisi + 3D), kanvas 2x, kamera, utiliti kecil. */
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

export type P2 = [number, number];
export type P3 = [number, number, number];
export const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const sm = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
export const mod = (x: number, n = 1) => ((x % n) + n) % n;
/** naik di a..b, turun di c..d */
export const win = (x: number, a: number, b: number, c: number, d: number) => sm(a, b, x) * (1 - sm(c, d, x));
export const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
export const rnd = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return arr(n, (i) => f(r, i)); };
export const L = (p: P2[], z = false) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
/** lengkung licin melalui titik (Catmull-Rom) */
export const C = (p: P2[], z = false) => {
  const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; }
  return d + (z ? 'Z' : '');
};
const hx = (h: string) => { const s = h.length === 4 ? h.slice(1).split('').map((c) => c + c).join('') : h.slice(1); return [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16)); };
export const mix = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lerp(v, q[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
export const sh = (c: string, k: number) => (k >= 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
export const al = (c: string, a: number) => c + Math.round(cl(a) * 255).toString(16).padStart(2, '0');

export const G: React.FC<{id: string; s: [number, string, number?][]; r?: boolean; v?: number[]; u?: boolean}> = ({id, s, r, v, u}) => {
  const st = s.map(([o, c, a], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />), un = u ? 'userSpaceOnUse' : undefined;
  if (r) { const [x, y, q] = v ?? [0.5, 0.5, 0.5]; return <radialGradient id={id} cx={x} cy={y} r={q} gradientUnits={un}>{st}</radialGradient>; }
  const [x1, y1, x2, y2] = v ?? [0, 0, 0, 1]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={un}>{st}</linearGradient>;
};
export const S: React.FC<{bg: string; children?: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>{children}</svg></AbsoluteFill>;
export type Ctx = CanvasRenderingContext2D;
/** kanvas 3840x2160, koordinat 1920x1080 */
export const Cv: React.FC<{draw: (c: Ctx, t: number) => void; s?: number}> = ({draw, s = 2}) => {
  const ref = useRef<HTMLCanvasElement>(null), t = useT();
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(s, 0, 0, s, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); });
  return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', width: W, height: H}} />;
};
export const lg = (c: Ctx, x1: number, y1: number, x2: number, y2: number, s: [number, string][]) => { const g = c.createLinearGradient(x1, y1, x2, y2); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
export const rg = (c: Ctx, x: number, y: number, r: number, s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
export const poly = (c: Ctx, p: P2[], fill?: string | CanvasGradient, stroke?: string, w = 1, close = true) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = w; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); } };

/* ---------- basikal pandangan sisi: R=100, hab belakang (-119,0), engkol (0,20), tanah y=100, menghala kanan ---------- */
export type Kind = 'road' | 'track' | 'aero' | 'mtb' | 'bmx' | 'city' | 'gravel';
type Geo = {r: number; rh: P2; fh: P2; sc: P2; sd: P2; ht: P2; hb: P2; tw: number; fw: number; bar: string; ring: number};
export const GEO: Record<Kind, Geo> = {
  road: {r: 100, rh: [-119, 0], fh: [172, 0], sc: [-41, -122], sd: [-62, -184], ht: [118, -140], hb: [130, -103], tw: 7, fw: 10, bar: 'M114 -152L146 -161H168C186 -160 184 -126 166 -121L142 -119', ring: 30},
  gravel: {r: 100, rh: [-122, 0], fh: [180, 0], sc: [-41, -110], sd: [-62, -180], ht: [116, -148], hb: [130, -105], tw: 13, fw: 10, bar: 'M112 -160L142 -168H164C182 -167 182 -134 166 -129L138 -126', ring: 26},
  track: {r: 100, rh: [-112, 0], fh: [164, 0], sc: [-40, -126], sd: [-58, -188], ht: [116, -132], hb: [126, -100], tw: 6, fw: 11, bar: 'M112 -142L148 -142C176 -142 184 -100 164 -92L134 -90', ring: 30},
  aero: {r: 100, rh: [-114, 0], fh: [168, 0], sc: [-34, -118], sd: [-46, -190], ht: [116, -128], hb: [128, -98], tw: 6, fw: 16, bar: 'M112 -138L138 -140M104 -150H176L196 -166M140 -140L176 -128', ring: 32},
  mtb: {r: 104, rh: [-126, 0], fh: [196, 0], sc: [-36, -92], sd: [-60, -168], ht: [112, -152], hb: [126, -116], tw: 17, fw: 13, bar: 'M108 -164L130 -172L104 -182', ring: 20},
  bmx: {r: 72, rh: [-108, 0], fh: [142, 0], sc: [-36, -66], sd: [-44, -92], ht: [98, -104], hb: [106, -76], tw: 13, fw: 11, bar: 'M95 -114L112 -120L100 -192L78 -198', ring: 18},
  city: {r: 100, rh: [-132, 0], fh: [178, 0], sc: [-38, -106], sd: [-58, -172], ht: [104, -158], hb: [122, -100], tw: 11, fw: 11, bar: 'M100 -170L98 -196C96 -214 70 -210 30 -196', ring: 24},
};
export type BC = {f?: string; f2?: string; tire?: string; rim?: string; sp?: string; seat?: string; bar?: string; metal?: string};
export const Wheel: React.FC<{r: number; a: number; tw: number; n?: number; c: BC; disc?: string; deep?: number; children?: React.ReactNode}> = ({r, a, tw, n = 16, c, disc, deep = 5, children}) => {
  const ri = r - tw - deep / 2;
  return <g>
    {disc && <circle r={ri} fill={disc} />}
    <g transform={`rotate(${a})`}>
      {!disc && <path d={arr(n, (i) => { const p = (i / n) * TAU, q = p + (i % 2 ? 0.5 : -0.5); return `M${(7 * Math.cos(q)).toFixed(1)} ${(7 * Math.sin(q)).toFixed(1)}L${(ri * Math.cos(p)).toFixed(1)} ${(ri * Math.sin(p)).toFixed(1)}`; }).join('')} stroke={c.sp ?? '#c8ced6'} strokeWidth={1.5} fill="none" />}
      {disc && <path d={`M0 ${-ri}A${ri} ${ri} 0 0 1 ${ri} 0L${ri * 0.4} 0A${ri * 0.4} ${ri * 0.4} 0 0 0 0 ${-ri * 0.4}Z`} fill="#fff" opacity={0.16} />}
      {children}
      <rect x={-2.5} y={-ri - 1} width={5} height={deep + 4} fill="#fff" opacity={0.7} />
    </g>
    <circle r={ri} fill="none" stroke={c.rim ?? '#4b525c'} strokeWidth={deep} /><circle r={r - tw / 2} fill="none" stroke={c.tire ?? '#1d2026'} strokeWidth={tw} /><circle r={8} fill={c.metal ?? '#9aa3ad'} /><circle r={3} fill="#20242a" />
  </g>;
};
/** a = putaran roda (darjah), k = putaran engkol (darjah), x/y = titik tengah bawah (y tanah) */
export const Bike: React.FC<{x?: number; y?: number; s?: number; kind?: Kind; a?: number; k?: number; c?: BC; flip?: boolean; rot?: number; disc?: string; disc2?: string; n?: number; deep?: number; noWheel?: boolean; fender?: string; kids?: React.ReactNode; back?: React.ReactNode}> = ({x = 0, y = 0, s = 1, kind = 'road', a = 0, k = 0, c = {}, flip, rot = 0, disc, disc2, n, deep, noWheel, fender, kids, back}) => {
  const g = GEO[kind], f = c.f ?? '#d83a34', m = c.metal ?? '#9aa3ad', bb: P2 = [0, 20], w = g.fw, mx = (g.rh[0] + g.fh[0]) / 2, dd = deep ?? (kind === 'aero' ? 14 : 5), ck = (k * Math.PI) / 180, susp = kind === 'mtb', cog = 11;
  const l = (p: P2, q: P2, ww: number, col = f, o = {}) => <path d={`M${p}L${q}`} stroke={col} strokeWidth={ww} strokeLinecap="round" {...o} />;
  const fc: P2 = [g.hb[0] + 3, g.hb[1] + 8], ped = (d: number): P2 => [50 * 0.98 * Math.cos(ck + d), 20 + 50 * 0.98 * Math.sin(ck + d)], p1 = ped(0), p2 = ped(Math.PI);
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${rot}) translate(${-mx} ${-g.r})`} fill="none">
    {back}
    {l(bb, p2, 6, sh(m, -0.35))}<rect x={p2[0] - 13} y={p2[1] - 4} width={26} height={8} rx={3} fill="#23272e" />
    {!noWheel && <><g transform={`translate(${g.rh})`}><Wheel r={g.r} a={a} tw={g.tw} c={c} disc={disc} n={n} deep={dd} /></g><g transform={`translate(${g.fh})`}><Wheel r={g.r} a={a} tw={g.tw} c={c} disc={disc2} n={n} deep={dd} /></g></>}
    {fender && <path d={`M${g.rh[0] - g.r - 7} 14A${g.r + 7} ${g.r + 7} 0 0 1 ${g.rh[0] + g.r * 0.72} ${-g.r * 0.78}M${g.fh[0] - g.r - 6} 8A${g.r + 6} ${g.r + 6} 0 0 1 ${g.fh[0] + g.r * 0.62} ${-g.r * 0.87}`} stroke={fender} strokeWidth={7} strokeLinecap="round" />}
    {/* rantai + gear */}
    <path d={`M${g.rh[0]} ${-cog}L0 ${20 - g.ring}M${g.rh[0]} ${cog}L0 ${20 + g.ring}`} stroke={sh(m, -0.3)} strokeWidth={3.2} strokeDasharray="5 3" strokeDashoffset={-(k / 360) * 8 * Math.round((g.ring * TAU) / 8)} />
    <circle cx={g.rh[0]} cy={0} r={cog} fill={m} stroke="#2a2f36" strokeWidth={2} />
    {l(g.rh, bb, w * 0.62)}{l(g.rh, g.sc, w * 0.55)}
    {kind === 'city' ? <><path d={`M${g.hb[0] - 4} ${g.hb[1] - 8}C70 -40 50 0 0 20`} stroke={f} strokeWidth={w} strokeLinecap="round" /><path d={`M${g.ht[0] + 4} ${g.ht[1] + 18}C60 -90 30 -46 -14 -28`} stroke={f} strokeWidth={w * 0.8} strokeLinecap="round" /></> : <>{l([g.sc[0], g.sc[1] + 4], [g.ht[0] + 2, g.ht[1] + 8], w * (kind === 'aero' ? 0.8 : 0.9))}{l([g.hb[0] - 2, g.hb[1] - 4], bb, w * 1.2)}</>}
    {l(bb, g.sc, w)}{l(g.sc, [g.sd[0] + 2, g.sd[1] + 6], w * 0.62, c.bar ?? '#2b3038')}
    {/* fork */}
    {susp ? <>{l(fc, [(fc[0] + g.fh[0]) / 2 - 3, (fc[1] + g.fh[1]) / 2], 10, sh(m, 0.25))}{l([(fc[0] + g.fh[0]) / 2 - 5, (fc[1] + g.fh[1]) / 2 - 6], g.fh, 15, c.f2 ?? '#2b3038')}</> : <path d={`M${fc}L${lerp(fc[0], g.fh[0], 0.7) - 5} ${lerp(fc[1], g.fh[1], 0.7)}Q${g.fh[0] - 8} -14 ${g.fh}`} stroke={c.f2 ?? f} strokeWidth={w * 0.75} strokeLinecap="round" />}
    {l(g.ht, g.hb, w * 1.35)}{l([g.ht[0] - 3, g.ht[1] - 10], g.ht, w * 0.9, c.bar ?? '#2b3038')}
    <path d={L([[g.sc[0] + 12, g.sc[1] + 1], [g.ht[0] - 10, g.ht[1] + 5]])} stroke="#fff" strokeWidth={w * 0.22} opacity={kind === 'city' ? 0 : 0.45} strokeLinecap="round" />
    <path d={g.bar} stroke={c.bar ?? '#2b3038'} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
    <path d={`M${g.sd[0] - 32} ${g.sd[1] - 5}C${g.sd[0] - 20} ${g.sd[1] - 13} ${g.sd[0] + 6} ${g.sd[1] - 5} ${g.sd[0] + 42} ${g.sd[1] - 4}C${g.sd[0] + 46} ${g.sd[1] + 2} ${g.sd[0] + 20} ${g.sd[1] + 3} ${g.sd[0] + 4} ${g.sd[1] + 7}C${g.sd[0] - 12} ${g.sd[1] + 12} ${g.sd[0] - 34} ${g.sd[1] + 8} ${g.sd[0] - 32} ${g.sd[1] - 5}Z`} fill={c.seat ?? '#23272e'} />
    {/* engkol */}
    <circle cx={0} cy={20} r={g.ring} stroke={m} strokeWidth={5} /><circle cx={0} cy={20} r={g.ring} stroke={sh(m, -0.35)} strokeWidth={4} strokeDasharray="2.5 2.5" strokeDashoffset={-(k / 360) * g.ring * TAU} /><path d={arr(4, (i) => { const q = ck + (i * TAU) / 4 + 0.4; return `M0 20L${g.ring * 0.9 * Math.cos(q)} ${20 + g.ring * 0.9 * Math.sin(q)}`; }).join('')} stroke={m} strokeWidth={4} />
    {l(bb, p1, 7, m)}<circle cx={0} cy={20} r={7} fill={sh(m, 0.3)} /><rect x={p1[0] - 14} y={p1[1] - 4.5} width={28} height={9} rx={3} fill="#2b3038" />
    {kids}
  </g>;
};
/** basikal roda besar: roda depan r=170 di (0,0), belakang r=52; tanah y=170; menghala kanan */
export const Penny: React.FC<{x?: number; y?: number; s?: number; a?: number; c?: BC; rot?: number; flip?: boolean; n?: number}> = ({x = 0, y = 0, s = 1, a = 0, c = {}, rot = 0, flip, n = 32}) => {
  const f = c.f ?? '#22262c', k = (a * Math.PI) / 180;
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${rot}) translate(60 -170)`} fill="none" strokeLinecap="round">
    <path d={`M0 0L${-38 * Math.cos(k)} ${-38 * Math.sin(k)}`} stroke={sh(f, 0.2)} strokeWidth={6} />
    <Wheel r={170} a={a} tw={6} n={n} c={c} deep={4} /><g transform="translate(-206 118)"><Wheel r={52} a={a * 3} tw={6} n={14} c={c} deep={3} /></g>
    <path d="M-6 -192C-90 -196 -168 -120 -206 118" stroke={f} strokeWidth={9} /><path d="M-4 -208L0 0" stroke={f} strokeWidth={8} /><path d="M-2 -210C30 -212 44 -200 40 -184" stroke={c.bar ?? f} strokeWidth={8} /><path d="M-16 -200C-34 -216 -72 -212 -92 -196C-76 -186 -40 -188 -16 -192Z" fill={c.seat ?? '#6b3a22'} />
    <path d={`M0 0L${38 * Math.cos(k)} ${38 * Math.sin(k)}`} stroke={f} strokeWidth={7} /><rect x={38 * Math.cos(k) - 14} y={38 * Math.sin(k) - 5} width={28} height={10} rx={3} fill={f} />
  </g>;
};

/* ---------- 3D: x ke depan, y ke kiri, z ke atas ---------- */
export type Cam = (p: P3) => [number, number, number, number];
/** kamera orbit: lihat `to` dari sudut yaw/pitch (radian), jarak d, fokus f (px) */
export const cam = (to: P3, yaw: number, pitch: number, d: number, f: number, cx = W / 2, cy = H / 2): Cam => {
  const cy_ = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), fw: P3 = [-cy_ * cp, -sy * cp, -sp], rt: P3 = [-sy, cy_, 0], up: P3 = [-cy_ * sp, -sy * sp, cp];
  return (p) => { const q: P3 = [p[0] - to[0], p[1] - to[1], p[2] - to[2]], e = (v: P3) => v[0] * q[0] + v[1] * q[1] + v[2] * q[2], z = d + e(fw), k = f / Math.max(z, 1); return [cx + e(rt) * k, cy - e(up) * k, k, z]; };
};
export type Seg = {p: P3[]; w: number; c: string};
export type Pose = {x?: number; y?: number; z?: number; h?: number; lean?: number; pitch?: number; a?: number; k?: number; s?: number; c?: BC; kind?: Kind; n?: number; disc?: string; steer?: number};
/** basikal 3D sebagai senarai garisan tebal; asal = titik tanah di bawah engkol */
export const bike3 = (o: Pose): Seg[] => {
  const {x = 0, y = 0, z = 0, h = 0, lean = 0, pitch = 0, a = 0, k = 0, s = 1, c = {}, kind = 'road', n = 12, disc} = o, g = GEO[kind], ch = Math.cos(h), sh_ = Math.sin(h), cl_ = Math.cos(lean), sl = Math.sin(lean), cp = Math.cos(pitch), sp = Math.sin(pitch), out: Seg[] = [], f = c.f ?? '#d83a34', m = c.metal ?? '#aab2bc', bar = c.bar ?? '#2b3038';
  const T = (p: P2, l = 0): P3 => { let X = p[0] * s, Z = (g.r - p[1]) * s, Y = l * s; [X, Z] = [X * cp - Z * sp, X * sp + Z * cp]; [Y, Z] = [Y * cl_ - Z * sl, Y * sl + Z * cl_]; return [x + X * ch - Y * sh_, y + X * sh_ + Y * ch, z + Z]; };
  const ln = (q: [P2, number?][], w: number, col: string) => out.push({p: q.map(([u, v]) => T(u, v ?? 0)), w: w * s, c: col});
  for (const hb of [g.rh, g.fh]) {
    const at = (r: number, q: number): P2 => [hb[0] + r * Math.cos(q), hb[1] + r * Math.sin(q)], ri = g.r - g.tw - 3;
    for (let i = 0; i < 4; i++) { const q0 = (i * TAU) / 4; ln(arr(10, (j) => [at(ri, q0 + (j / 9) * (TAU / 4))]), disc ? 4 : 6, c.rim ?? '#5b636e'); ln(arr(10, (j) => [at(g.r - g.tw / 2, q0 + (j / 9) * (TAU / 4))]), g.tw, c.tire ?? '#1a1d22'); }
    for (let i = 0; i < n; i++) { const q = (a * Math.PI) / 180 + (i * TAU) / n; ln([[hb, i % 2 ? 6 : -6], [at(ri, q)]], 1.3, c.sp ?? '#c8ced6'); }
    ln([[hb, -9], [hb, 9]], 9, m);
  }
  const bb: P2 = [0, 20], fc: P2 = [g.hb[0] + 3, g.hb[1] + 8], w = g.fw;
  for (const e of [-1, 1]) { ln([[g.rh, 9 * e], [bb, 4 * e]], w * 0.55, f); ln([[g.rh, 9 * e], [g.sc, 3 * e]], w * 0.48, f); ln([[fc, 7 * e], [g.fh, 8 * e]], w * 0.7, c.f2 ?? f); }
  ln([[[g.sc[0], g.sc[1] + 4]], [[g.ht[0] + 2, g.ht[1] + 8]]], w * 0.9, f); ln([[g.hb], [bb]], w * 1.2, f); ln([[bb], [g.sc]], w, f); ln([[g.sc], [g.sd]], w * 0.6, bar); ln([[g.ht], [g.hb]], w * 1.4, f); ln([[g.hb, -7], [g.hb, 7]], w * 0.8, c.f2 ?? f);
  const st: P2 = [g.ht[0] + 24, g.ht[1] - 18]; ln([[g.ht], [[g.ht[0] - 4, g.ht[1] - 12]], [st]], 7, bar);
  const bw = kind === 'mtb' || kind === 'bmx' || kind === 'city' ? 100 : 60;
  ln([[st, -bw], [st, bw]], 7, bar);
  if (kind === 'road' || kind === 'track' || kind === 'gravel') for (const e of [-1, 1]) ln([[st, bw * e], [[st[0] + 26, st[1]], bw * e], [[st[0] + 38, st[1] + 16], bw * e], [[st[0] + 22, st[1] + 38], bw * e], [[st[0], st[1] + 42], bw * e]], 8, c.seat ?? '#23272e');
  if (kind === 'aero') for (const e of [-1, 1]) ln([[[st[0] - 20, st[1] - 8], 14 * e], [[st[0] + 44, st[1] - 8], 10 * e], [[st[0] + 58, st[1] - 20], 10 * e]], 7, bar);
  ln([[[g.sd[0] - 26, g.sd[1]], -16], [[g.sd[0] - 26, g.sd[1]], 16]], 11, c.seat ?? '#23272e'); ln([[[g.sd[0] - 26, g.sd[1]]], [[g.sd[0] + 34, g.sd[1]]]], 12, c.seat ?? '#23272e');
  const kr = (k * Math.PI) / 180; ln(arr(13, (i) => [[g.ring * Math.cos((i * TAU) / 12), 20 + g.ring * Math.sin((i * TAU) / 12)], -10]), 5, m);
  ln([[[g.rh[0], -11], -10], [[0, 20 - g.ring], -10]], 3, '#59616b'); ln([[[g.rh[0], 11], -10], [[0, 20 + g.ring], -10]], 3, '#59616b');
  for (const e of [0, 1]) { const q: P2 = [50 * Math.cos(kr + e * Math.PI), 20 + 50 * Math.sin(kr + e * Math.PI)], l = e ? 17 : -17; ln([[bb, l], [q, l]], 7, m); ln([[q, l], [q, l * 2]], 9, '#2b3038'); }
  return out;
};
/** lukis garisan 3D ikut kedalaman, dengan sorotan cahaya; ink = garis luar */
export const draw3 = (c: Ctx, segs: Seg[], cm: Cam, o: {hi?: number; ink?: string; iw?: number; min?: number; fog?: (z: number, col: string) => string} = {}) => {
  const {hi = 0.35, ink, iw = 2.5, min = 0.6} = o; c.lineCap = 'round'; c.lineJoin = 'round';
  const d = segs.map((s) => { const q = s.p.map(cm); return {q, s, z: q.reduce((a, b) => a + b[3], 0) / q.length, k: q.reduce((a, b) => a + b[2], 0) / q.length}; }).filter((e) => e.q.every((v) => v[3] > 5)).sort((a, b) => b.z - a.z);
  const pa = (q: [number, number, number, number][], dx = 0, dy = 0) => { c.beginPath(); q.forEach((v, i) => (i ? c.lineTo(v[0] + dx, v[1] + dy) : c.moveTo(v[0] + dx, v[1] + dy))); c.stroke(); };
  if (ink) for (const e of d) { c.strokeStyle = ink; c.lineWidth = Math.max(min, e.s.w * e.k) + iw * 2; pa(e.q); }
  for (const e of d) { const w = Math.max(min, e.s.w * e.k), col = o.fog ? o.fog(e.z, e.s.c) : e.s.c; c.strokeStyle = col; c.lineWidth = w; pa(e.q); if (hi && w > 3) { c.strokeStyle = sh(col, hi); c.lineWidth = w * 0.3; pa(e.q, -w * 0.16, -w * 0.2); } }
};
/** confetti kanvas: n helai, k = kali jatuh setiap loop */
export const confetti = (c: Ctx, t: number, o: {seed: number; n: number; col: string[]; size?: number; k?: number; y0?: number; y1?: number; x0?: number; x1?: number; sway?: number}) => {
  const r = mulberry32(o.seed), {size = 14, k = 2, y0 = -40, y1 = H + 40, x0 = 0, x1 = W, sway = 40} = o;
  for (let i = 0; i < o.n; i++) { const a = r(), b = r(), e = r(), g = r(), h = r(), v = k + (r() > 0.6 ? 1 : 0), q = mod(a + t * v), sz = size * (0.6 + g * 0.8), x = lerp(x0, x1, b) + Math.sin(TAU * (t * (2 + Math.floor(e * 3)) + a)) * sway, y = lerp(y0, y1, q), fl = Math.cos(TAU * (t * (6 + Math.floor(h * 8)) + e)), rot = TAU * (t * (h > 0.5 ? 2 : -2) + e);
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(1, fl); c.fillStyle = fl < 0 ? sh(o.col[i % o.col.length], -0.2) : o.col[i % o.col.length]; if (h < 0.25) { c.beginPath(); c.arc(0, 0, sz * 0.5, 0, TAU); c.fill(); } else c.fillRect(-sz / 2, -sz * 0.32, sz, sz * 0.64); c.restore(); }
};
/** basikal dilihat tegak dari atas; ang = arah (radian), s=1 panjang ~490 */
export const topBike = (c: Ctx, x: number, y: number, ang: number, s: number, o: {f?: string; tire?: string; bar?: string; seat?: string; shadow?: string; sd?: P2} = {}) => {
  const ln = (x1: number, y1: number, x2: number, y2: number, w: number, k: string) => { c.strokeStyle = k; c.lineWidth = w; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
  const go = (flat?: string) => { const f = flat ?? o.f ?? '#d83a34', t = flat ?? o.tire ?? '#1b1e23', b = flat ?? o.bar ?? '#2b3038', e = flat ?? o.seat ?? '#15171b';
    ln(-210, 0, -28, 0, 15, t); ln(72, 0, 262, 0, 15, t); ln(-119, -11, -119, 11, 7, '#8d96a0'); ln(-119, -9, -20, -5, 7, f); ln(-119, 9, -20, 5, 7, f); ln(-45, 0, 118, 0, 15, f); ln(0, -19, 46, -19, 8, b); ln(0, 19, -46, 19, 8, b); ln(46, -24, 46, -44, 16, b); ln(-46, 24, -46, 44, 16, b);
    ln(110, 0, 146, 0, 11, b); ln(146, -62, 146, 62, 11, b); ln(146, -62, 178, -62, 11, e); ln(146, 62, 178, 62, 11, e); if (!flat) ln(-20, -3, 100, -3, 4, sh(f, 0.45));
    c.fillStyle = e; c.beginPath(); c.moveTo(-98, -22); c.quadraticCurveTo(-60, -26, -12, -5); c.quadraticCurveTo(-4, 0, -12, 5); c.quadraticCurveTo(-60, 26, -98, 22); c.closePath(); c.fill(); };
  c.lineCap = 'round'; if (o.shadow) { c.save(); c.translate(x + (o.sd?.[0] ?? 14) * 1, y + (o.sd?.[1] ?? 18)); c.rotate(ang); c.scale(s, s); go(o.shadow); c.restore(); }
  c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); go(); c.restore();
};
/** isometrik: x ke kanan-bawah, y ke kiri-bawah, z ke atas */
export const iso = (ox: number, oy: number, k: number) => (x: number, y: number, z = 0): P2 => [ox + (x - y) * 0.866 * k, oy + (x + y) * 0.5 * k - z * k];
/** titik pada laluan segi/lengkung: q 0..1 sepanjang poliline; pulangkan [x,y,sudut] */
export const along = (p: P2[], q: number, close = false): [number, number, number] => {
  const a = close ? [...p, p[0]] : p, d = a.slice(1).map((v, i) => Math.hypot(v[0] - a[i][0], v[1] - a[i][1])), T = d.reduce((x, y) => x + y, 0); let s = (close ? mod(q) : cl(q)) * T, i = 0;
  while (i < d.length - 1 && s > d[i]) { s -= d[i]; i++; } const k = d[i] ? s / d[i] : 0, u = a[i], v = a[i + 1]; return [lerp(u[0], v[0], k), lerp(u[1], v[1], k), Math.atan2(v[1] - u[1], v[0] - u[0])];
};
/** sampel spline licin jadi poliline */
export const spl = (p: P2[], n = 12, z = false): P2[] => { const N = p.length, g = (i: number) => (z ? p[(i + N) % N] : p[cl(i, 0, N - 1)]), o: P2[] = []; for (let i = 0; i < (z ? N : N - 1); i++) for (let j = 0; j < n; j++) { const t = j / n, a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2), f = (k: 0 | 1) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t); o.push([f(0), f(1)]); } if (!z) o.push(p[N - 1]); return o; };
/** potong poligon 3D pada satah dekat zn kemudian unjur */
export const clipP = (cm: Cam, p: P3[], zn = 40): P2[] => { const o: P2[] = []; p.forEach((a, i) => { const b = p[(i + 1) % p.length], A = cm(a), B = cm(b); if (A[3] > zn) o.push([A[0], A[1]]); if (A[3] > zn !== B[3] > zn) { const k = (zn + 0.5 - A[3]) / (B[3] - A[3]), q = cm([lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)]); o.push([q[0], q[1]]); } }); return o; };
/** denyut naik pantas turun perlahan, n kali setiap loop (puncak di tengah setiap kitaran), berkala */
export const pulseSafe = (t: number, n: number, c = 0.5) => { const q = mod(t * n - c); return q < 0.06 ? sm(0, 0.06, q) : (1 - sm(0.06, 0.8, q)); };
/** roda gigi: n gigi, jejari luar R, dalaman r */
export const gear = (n: number, R: number, r: number, w = 0.5) => L(arr(n * 4, (i) => { const k = i % 4, a = ((Math.floor(i / 4) + [0.5 - w / 2 - 0.1, 0.5 - w / 4, 0.5 + w / 4, 0.5 + w / 2 + 0.1][k]) / n) * TAU, q = k === 1 || k === 2 ? R : r; return [q * Math.cos(a), q * Math.sin(a)] as P2; }), true);
/** poligon bulat licin tak sekata (awan, batu, daun) */
export const blob = (seed: number, x: number, y: number, rx: number, ry: number, n = 9, k = 0.14) => C(rnd(seed, n, (r, i) => { const a = (i / n) * TAU, q = 1 - k + r() * 2 * k; return [x + Math.cos(a) * rx * q, y + Math.sin(a) * ry * q] as P2; }), true);
/** kaki dua sendi: dari pinggul H ke pedal P, panjang a dan b; lutut ke hadapan jika s=1 */
export const knee = (H0: P2, P: P2, a: number, b: number, s = 1): P2 => { const dx = P[0] - H0[0], dy = P[1] - H0[1], d = Math.min(a + b - 0.01, Math.hypot(dx, dy)), q = (a * a - b * b + d * d) / (2 * d), h = Math.sqrt(Math.max(0, a * a - q * q)), ux = dx / d, uy = dy / d; return [H0[0] + ux * q + uy * h * s, H0[1] + uy * q - ux * h * s]; };
/** koordinat pedal dalam ruang Bike (kids): d=0 sebelah kanan, pi sebelah kiri */
export const pedalAt = (k: number, d = 0): P2 => [49 * Math.cos((k * Math.PI) / 180 + d), 20 + 49 * Math.sin((k * Math.PI) / 180 + d)];
/** anggota badan dua sendi sebagai garisan tebal */
export const Limb: React.FC<{h: P2; p: P2; a: number; b: number; w: number; c: string; s?: number; w2?: number; foot?: string; fa?: number}> = ({h, p, a, b, w, c, s = 1, w2, foot, fa = 0}) => { const k = knee(h, p, a, b, s); return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={`M${h}L${k}`} stroke={c} strokeWidth={w} /><path d={`M${k}L${p}`} stroke={c} strokeWidth={w2 ?? w * 0.8} />{foot && <ellipse cx={p[0] + 7} cy={p[1] - 5} rx={w * 0.95} ry={w * 0.48} fill={foot} transform={`rotate(${fa} ${p[0]} ${p[1]})`} />}</g>; };
