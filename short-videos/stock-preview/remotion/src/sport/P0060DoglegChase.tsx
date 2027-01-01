import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kamera dron mengekor bola; landskap bergulung berkala tepat satu period, bayang bola jauh di bawah. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
/** Lekuk bola golf: titik Fibonacci pada sfera, diputar `a` (radian) ikut arah gerak `dir`, sebagai satu path. */
const dimples = (r: number, a: number, dir = 0, n = 0, tilt = 0.4) => {
  const N = n || (r > 150 ? 300 : r > 45 ? 190 : 90), s = r * (1.72 / Math.sqrt(N)), ca = Math.cos(a), sa = Math.sin(a), cd = Math.cos(dir), sd = Math.sin(dir), f = (v: number) => v.toFixed(r > 60 ? 1 : 2);
  let d = '';
  for (let i = 0; i < N; i++) {
    const y0 = 1 - (2 * (i + 0.5)) / N, q = Math.sqrt(1 - y0 * y0), g = i * 2.399963 + tilt, x0 = q * Math.cos(g), z0 = q * Math.sin(g);
    const u = x0 * ca + z0 * sa, z = -x0 * sa + z0 * ca; if (z < 0.12) continue;
    const x = (u * cd - y0 * sd) * r * 0.985, y = (u * sd + y0 * cd) * r * 0.985, R = s * 0.94, e = R * z, h = Math.hypot(x, y) || 1, ux = x / h, uy = y / h;
    d += `M${f(x - uy * R)} ${f(y + ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x + uy * R)} ${f(y - ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x - uy * R)} ${f(y + ux * R)}Z`;
  }
  return d;
};
const Ball: React.FC<{x: number; y: number; r: number; a?: number; dir?: number; id?: string; c?: string[]; dk?: string; lt?: string; n?: number; op?: number}> = ({x, y, r, a = 0, dir = 0, id = 'gb', c = ['#ffffff', '#eef2f4', '#b9c4cc', '#7e8c98'], dk = '#5d6d7c', lt = '#ffffff', n, op = 0.34}) => { const d = dimples(r, a, dir, n), o = r * 0.018; return <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`}><radialGradient id={id} cx={0.36} cy={0.3} r={0.78}>{c.map((k, i) => <stop key={i} offset={[0, 0.42, 0.8, 1][i] ?? 1} stopColor={k} />)}</radialGradient><circle r={r} fill={`url(#${id})`} /><path d={d} fill={lt} opacity={op * 1.7} transform={`translate(${o} ${o * 1.2})`} /><path d={d} fill={dk} opacity={op} /></g>; };
/** Lengkung Catmull-Rom melalui titik. */
const spl = (p: number[][], closed = false) => { const n = p.length, g = (i: number) => (closed ? p[((i % n) + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return closed ? d + 'Z' : d; };
/** Bentuk organik tertutup di sekitar (x,y). */
const blob = (s: number, x: number, y: number, rx: number, ry: number, n = 9, j = 0.25) => { const r = mulberry32(s); return spl(A(n, (i) => { const a = (i / n) * TAU, k = 1 - j / 2 + r() * j; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
const PH = 2160, fx = (y: number) => 960 + 330 * Math.sin((y / PH) * TAU) + 120 * Math.sin((y / PH) * TAU * 2 + 1), fw = (y: number) => 190 + 50 * Math.sin((y / PH) * TAU * 3);
const TREE = (() => { const r = mulberry32(61), o: number[][] = []; for (let i = 0; i < 300; i++) { const x = r() * W, y = r() * PH, s = 34 + r() * 40; if (Math.abs(x - fx(y)) < fw(y) + s + 26) continue; if (Math.hypot((x - 300) / 330, (y - 620) / 210) < 1.15 || Math.hypot((x - 1560) / 300, (y - 1620) / 240) < 1.15) continue; o.push([x, y, s, r()]); } return o.sort((a, b) => a[1] - b[1]); })();
const band = (k: number) => { const L: string[] = [], R: string[] = []; for (let y = -60; y <= PH + 60; y += 40) { L.push(`${(fx(y) - fw(y) * k).toFixed(0)} ${y}`); R.unshift(`${(fx(y) + fw(y) * k).toFixed(0)} ${y}`); } return `M${L.join('L')}L${R.join('L')}Z`; };
const Tile: React.FC<{t: number; oy: number}> = ({t, oy}) => <g transform={`translate(0 ${oy})`}>
  {[[300, 620, 330, 210, 4], [1560, 1620, 300, 240, 9]].map(([x, y, a, b, s], i) => <g key={i}><path d={blob(s, x, y, a * 1.06, b * 1.07, 12, 0.3)} fill="#e6d6a0" /><path d={blob(s, x, y, a, b, 12, 0.3)} fill="#2f8fb8" /><path d={blob(s, x + 10, y + 12, a * 0.8, b * 0.76, 12, 0.3)} fill="#2579a6" />{A(9, (k) => <path key={k} d={`M${x - a * 0.6 + ((k * 97) % (a * 1.1)) + 12 * wave(t, 2, k * 0.2)} ${y - b * 0.5 + ((k * 61) % b)}q26 -9 52 0`} stroke="#c4ecf6" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} />)}</g>)}
  <path d={band(1.28)} fill="#3f9a50" /><path d={band(1)} fill="#67bd5c" /><clipPath id={`f${oy < 0 ? 1 : 0}`}><path d={band(1)} /></clipPath><g clipPath={`url(#f${oy < 0 ? 1 : 0})`}>{A(24, (i) => <path key={i} d={`M0 ${i * 90}H1920V${i * 90 + 45}H0Z`} transform={`rotate(0)`} fill="#8bd573" opacity={0.5} />)}</g>
  {[[1330, 300, 90, 60, 3], [1180, 980, 74, 96, 6], [560, 1180, 96, 62, 8], [1060, 1960, 110, 54, 2], [470, 1760, 70, 84, 5]].map(([x, y, a, b, s], i) => <g key={i}><path d={blob(s, x, y, a * 1.14, b * 1.16, 9, 0.4)} fill="#2f7f43" /><path d={blob(s, x, y, a, b, 9, 0.4)} fill="#f0dca6" /><path d={blob(s, x + 6, y + 7, a * 0.6, b * 0.6, 9, 0.4)} fill="#fff0c8" /></g>)}
  {TREE.map(([x, y, s, k], i) => <g key={i}><circle cx={x + s * 0.5} cy={y + s * 0.55} r={s} fill="#174a2c" opacity={0.45} /><circle cx={x} cy={y} r={s} fill={k > 0.6 ? '#1f6b3d' : k > 0.3 ? '#2a7d48' : '#3a8a3f'} /><circle cx={x - s * 0.22} cy={y - s * 0.24} r={s * 0.62} fill={k > 0.6 ? '#2f8a50' : k > 0.3 ? '#3f9e5c' : '#5aa84c'} /><circle cx={x - s * 0.34} cy={y - s * 0.38} r={s * 0.28} fill="#8fd07f" opacity={0.6} /></g>)}</g>;

export const P0060DoglegChase: React.FC = () => {
  const t = useT();
  const off = fr(t) * PH, wy = (PH - off + 540) % PH, cx = fx(wy) + 40 * wave(t, 1), alt = 1 + 0.2 * wave(t, 2), R = 62 * alt;
  return (
    <AbsoluteFill style={{background: '#2f8048'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <rect width={W} height={H} fill="#348a4b" /><Tile t={t} oy={off - PH} /><Tile t={t} oy={off} />
        <ellipse cx={cx + 130 * alt} cy={560 + 170 * alt} rx={34} ry={30} fill="#123f26" opacity={0.5} />{A(14, (i) => <circle key={i} cx={fx((wy + i * 26) % PH) * 0.25 + cx * 0.75 + 0} cy={560 + i * 32} r={Math.max(3, 30 - i * 2)} fill="#fff" opacity={0.32 - i * 0.022} />)}<Ball x={cx} y={520} r={R} a={-t * TAU * 8} dir={-Math.PI / 2} />
        {[0, 0.5].map((p) => <ellipse key={p} cx={p ? 420 : 1500} cy={fr(t * 2 + p) * 2000 - 460} rx={400} ry={170} fill="#fff" opacity={0.13} />)}
      </svg>
    </AbsoluteFill>
  );
};
