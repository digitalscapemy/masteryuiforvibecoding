import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/* ---- Matematik sahaja (dikongsi sport-13..16): tiada susun atur, latar atau objek. ---- */
export const seq = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const fr = (x: number) => x - Math.floor(x);
export const ease = (k: number) => { const c = clamp(k); return c * c * (3 - 2 * c); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
export const hold = (t: number, a: number, b: number, c: number, d: number) => ease((t - a) / (b - a)) * (1 - ease((t - c) / (d - c)));
export const mix = (a: string, b: string, k: number) => {
  const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), x = p(a), y = p(b), c = clamp(k);
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * c).toString(16).padStart(2, '0')).join('');
};
export const pl = (p: number[][], close = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (close ? 'Z' : '');
/** Lengkung licin melalui titik (Catmull-Rom). */
export const sm = (p: number[][], close = false) => {
  const n = p.length, g = (i: number) => (close ? p[(i + n) % n] : p[clamp(i, 0, n - 1)]);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (close ? n : n - 1); i++) {
    const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2);
    d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`;
  }
  return d + (close ? 'Z' : '');
};
export const iso = (ox: number, oy: number, s: number) => (x: number, y: number, z = 0) => [ox + (x - y) * s * 0.866, oy + (x + y) * s * 0.5 - z * s];
type P3 = (x: number, y: number, z?: number) => number[];
/** Kotak isometrik: [atas, kiri, kanan]. */
export const Box: React.FC<{p: P3; a: number[]; s: number[]; c: string[]}> = ({p, a: [x, y, z], s: [w, d, h], c}) => (
  <g>
    <path d={pl([p(x, y + d, z), p(x + w, y + d, z), p(x + w, y + d, z + h), p(x, y + d, z + h)])} fill={c[1]} />
    <path d={pl([p(x + w, y, z), p(x + w, y + d, z), p(x + w, y + d, z + h), p(x + w, y, z + h)])} fill={c[2]} />
    <path d={pl([p(x, y, z + h), p(x + w, y, z + h), p(x + w, y + d, z + h), p(x, y + d, z + h)])} fill={c[0]} />
  </g>
);
/** Kamera: X kanan, Y atas, Z depan. Pulang [sx, sy, skala, dalam]. */
export const cam = (o: {x?: number; y: number; z?: number; yaw?: number; pitch?: number; f: number; cx?: number; cy?: number}) => {
  const cy = Math.cos(o.yaw ?? 0), sy = Math.sin(o.yaw ?? 0), cp = Math.cos(o.pitch ?? 0), sp = Math.sin(o.pitch ?? 0);
  return (X: number, Y: number, Z: number) => {
    const a = X - (o.x ?? 0), b = Y - o.y, c = Z - (o.z ?? 0), x = a * cy - c * sy, z1 = a * sy + c * cy, y = b * cp + z1 * sp, z = Math.max(0.05, z1 * cp - b * sp), s = o.f / z;
    return [(o.cx ?? W / 2) + x * s, (o.cy ?? H / 2) - y * s, s, z];
  };
};
/** Kain berjalur: pulang [path, terang -1..1] untuk setiap jalur menegak. */
export const cloth = (x: number, y: number, w: number, h: number, t: number, o: {n?: number; amp?: number; k?: number; ph?: number; v?: number; tip?: number} = {}) => {
  const {n = 14, amp = 10, k = 2, ph = 0, v = 1.2, tip = 1} = o, dy = (u: number) => amp * Math.min(1, u * 2.2) * Math.sin(TAU * (v * u - k * t + ph));
  return seq(n, (i) => {
    const a = i / n, b = Math.min(1, (i + 1.06) / n), ha = h * lerp(1, tip, a), hb = h * lerp(1, tip, b), ya = y + (h - ha) / 2 + dy(a), yb = y + (h - hb) / 2 + dy(b);
    return [pl([[x + a * w, ya], [x + b * w, yb], [x + b * w, yb + hb], [x + a * w, ya + ha]]), Math.cos(TAU * (v * a - k * t + ph)) * Math.min(1, a * 3)] as [string, number];
  });
};
export const lit = (s: number, a = 0.28) => ({fill: s > 0 ? '#fff' : '#000', opacity: Math.abs(s) * a});
export const Sv: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>{children}</svg></AbsoluteFill>
);
export const Cv: React.FC<{draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null), t = useT(), q = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;
  useLayoutEffect(() => {
    const c = r.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1; draw(c, t);
  });
  return <canvas ref={r} width={W * q} height={H * q} style={{position: 'absolute', width: W, height: H}} />;
};
/** Gradien ringkas: s = [offset, warna, opacity?][]. */
export const G: React.FC<{id: string; s: [number, string, number?][]; r?: boolean; a?: number[]}> = ({id, s, r, a = [0, 0, 0, 1]}) => {
  const st = s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />);
  return r ? <radialGradient id={id} cx={a[2] ? a[0] : 0.5} cy={a[2] ? a[1] : 0.5} r={a[2] || 0.5}>{st}</radialGradient> : <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]}>{st}</linearGradient>;
};
/* ---- tamat matematik ---- */

const C = cam({y: 3.1, f: 1150, cy: 640});
const q = (x: number, y: number, z: number) => C(x, y, z);
const TREES = (() => { const r = mulberry32(5); return seq(22, (i) => ({z: 74 - Math.floor(i / 2) * 6.2, s: i % 2 ? 1 : -1, r: 1.7 + r() * 0.6, ph: r()})); })();
const CITY = (() => { const r = mulberry32(9); return seq(44, (i) => [i * 46 - 40, 50 + r() * 190 * (1 - Math.exp(-(((i - 21.5) / 9) ** 2)) * 0.75), 46]); })();
const fence = (a: number[], b: number[]) => {
  const n = 9, P = (u: number, y: number) => q(lerp(a[0], b[0], u), y, lerp(a[1], b[1], u));
  return [pl([P(0, 0), P(0, 1.1), P(1, 1.1), P(1, 0)], false) + pl([P(0, 0.22), P(1, 0.22)], false), seq(n, (i) => pl([P((i + 1) / (n + 1), 0.22), P((i + 1) / (n + 1), 1.1)], false)).join('')];
};
/** Petak garisan mula kosong waktu fajar. */
export const P0601StartCorral: React.FC = () => {
  const t = useT(), sweep = 0.5 + 0.5 * wave(t, 1);
  const zs = seq(13, (i) => 46 - i * 3.3).filter((z) => z > 6);
  const bar = (k: string, a: number[], b: number[]) => { const [r, v] = fence(a, b), s = q(0, 0, (a[1] + b[1]) / 2)[2]; return <g key={k} stroke="#dfe6ee" fill="none" strokeLinecap="round"><path d={r} strokeWidth={s * 0.06} /><path d={v} strokeWidth={s * 0.028} stroke="#b9c5d4" /></g>; };
  return (
    <Sv>
      <defs>
        <G id="s" s={[[0, '#6f9fd0'], [0.45, '#f3c9b4'], [0.62, '#ffdcae']]} /><G id="sun" r s={[[0, '#fff6d8'], [0.25, '#ffe2a3', 0.8], [1, '#ffc98a', 0]]} />
        <G id="rd" s={[[0, '#b88f86'], [0.25, '#6c6877'], [1, '#3a3f52']]} /><G id="ar" a={[0, 0, 1, 1]} s={[[0, '#ff7a59'], [1, '#d8402f']]} />
      </defs>
      <rect width={W} height={H} fill="url(#s)" />
      <circle cx={960} cy={600} r={560 + 30 * sweep} fill="url(#sun)" />
      {CITY.map(([x, h, w], i) => <rect key={i} x={x} y={650 - h} width={w} height={h + 10} fill={i % 3 ? '#c9a0a2' : '#b890a0'} />)}
      <path d={pl([q(-60, 0, 90), q(60, 0, 90), q(60, 0, 2.5), q(-60, 0, 2.5)])} fill="#8fa07c" />
      <path d={pl([q(-9, 0, 90), q(9, 0, 90), q(9, 0, 2.5), q(-9, 0, 2.5)])} fill="#c9b6ae" />
      <path d={pl([q(-6.6, 0, 90), q(6.6, 0, 90), q(6.6, 0, 2.5), q(-6.6, 0, 2.5)])} fill="url(#rd)" />
      <path d={pl([q(-1.5 - sweep * 3, 0, 80), q(-0.5 + sweep * 3, 0, 80), q(3 + sweep * 4, 0, 2.5), q(-3 - sweep * 4, 0, 2.5)])} fill="#ffd9a0" opacity={0.2} />
      {seq(10, (i) => <path key={i} d={pl([q(-6.6, 0, 47 - i * 0.001), q(6.6, 0, 47), q(6.6, 0, 46.2), q(-6.6, 0, 46.2)])} fill="#fff" opacity={i ? 0 : 0.9} />)}
      {TREES.map((a, i) => {
        const b = q(a.s * 12.5, 0, a.z), c = q(a.s * 12.5 + wave(t, 1, a.ph) * 0.08, 4.6, a.z), s = b[2], k = clamp(a.z / 74), f = (x: string) => mix(x, '#e7b9a2', k * 0.75);
        return (
          <g key={i}>
            <ellipse cx={b[0]} cy={b[1]} rx={s * 2} ry={s * 0.35} fill="#3c4450" opacity={0.25} />
            <path d={`M${b[0] - s * 0.18} ${b[1]}L${c[0] - s * 0.08} ${c[1]}L${c[0] + s * 0.08} ${c[1]}L${b[0] + s * 0.18} ${b[1]}Z`} fill={f('#5b4438')} />
            {[[-0.9, 0.5, 0.8], [0.9, 0.5, 0.8], [0, -0.2, 1.05], [-0.5, -1, 0.75], [0.55, -1, 0.72]].map((o, j) => <circle key={j} cx={c[0] + o[0] * s * a.r * 0.6} cy={c[1] + o[1] * s * a.r * 0.7} r={s * a.r * o[2] * 0.6} fill={f(['#4b7a51', '#4b7a51', '#5d8f58', '#73a763', '#7fb168'][j])} />)}
          </g>
        );
      })}
      {(() => { const a = q(-6.9, 0, 46), b = q(6.9, 5.6, 46), s = a[2]; return (
        <g>
          <path d={`M${a[0]} ${a[1]}V${b[1]}H${b[0]}V${a[1]}h${-s * 1.1}V${b[1] + s * 1.7}H${a[0] + s * 1.1}V${a[1]}Z`} fill="url(#ar)" />
          <rect x={a[0] + s * 1.5} y={b[1] + s * 0.45} width={b[0] - a[0] - s * 3} height={s * 0.8} rx={s * 0.15} fill="#fff" opacity={0.92} />
          {seq(9, (i) => <rect key={i} x={a[0] + s * 1.9 + i * s * 1.15} y={b[1] + s * 0.65} width={s * 0.7} height={s * 0.4} fill={fr(t * 3 - i / 9) < 0.4 ? '#ffb03a' : '#f2dccb'} />)}
        </g>); })()}
      {zs.map((z, i) => (
        <g key={i}>
          {[-1, 1].map((d) => { const b = q(d * 7.6, 0, z), c = q(d * 7.6, 4.1, z), s = b[2], col = ['#ff6b4a', '#2f7fb8', '#ffc247'][i % 3]; return (
            <g key={d}>
              {i % 2 === 0 && <><rect x={b[0] - s * 0.04} y={c[1]} width={s * 0.08} height={b[1] - c[1]} fill="#f3f0ec" />
                {cloth(d > 0 ? c[0] : c[0], c[1] + s * 0.1, s * 1.15, s * 2.1, t, {n: 8, amp: s * 0.1, ph: z * 0.13}).map(([p, l], j) => <g key={j}><path d={p} fill={col} /><path d={p} {...lit(l, 0.2)} /></g>)}</>}
              {bar('f', [d * 6.5, z], [d * 6.5, z - 3.1])}
            </g>); })}
          {(i === 3 || i === 6 || i === 9) && [-1, 1].map((d) => <g key={d}>{bar('a', [d * 6.5, z], [d * 3.9, z])}{bar('b', [d * 3.9, z], [d * 1.3, z])}</g>)}
        </g>
      ))}
    </Sv>
  );
};
