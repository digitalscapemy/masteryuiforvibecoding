import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

/** belon kertas Jepun berjalur | melantun dan berputar | lantai tatami | sisi | kertas washi | merah, hijau, putih, kuning | kanan */
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Rg: React.FC<{id: string; s: (string | number)[][]; c?: number[]; u?: boolean}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
/** Bayang sentuh. */
const Sh: React.FC<{x: number; y: number; r: number; k?: number; o?: number; c?: string}> = ({x, y, r, k = 0.16, o = 0.35, c = '#000000'}) => <g opacity={o}><radialGradient id={'sh' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.5" stopColor={c} stopOpacity={0.6} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={r * k} fill={`url(#sh${c.slice(1)})`} /></g>;
const rgba = (c: string, a: number) => `rgba(${parseInt(c.slice(1, 3), 16)},${parseInt(c.slice(3, 5), 16)},${parseInt(c.slice(5, 7), 16)},${a})`;
/** Cahaya lembut pada canvas. */
const blob = (g: CanvasRenderingContext2D, x: number, y: number, r: number, c: string, a: number, k = 1) => { const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, rgba(c, a)); q.addColorStop(0.3, rgba(c, a * 0.5)); q.addColorStop(0.65, rgba(c, a * 0.12)); q.addColorStop(1, rgba(c, 0)); g.save(); g.translate(x, y); g.scale(1, k); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
/** Isi seluruh kanvas dengan gradien menegak. */
const lin = (g: CanvasRenderingContext2D, s: [number, string][], a = [0, 0, 0, H]) => { const q = g.createLinearGradient(a[0], a[1], a[2], a[3]); s.forEach((v) => q.addColorStop(v[0], v[1])); g.fillStyle = q; g.fillRect(0, 0, W, H); };
/** Kanvas 2D deterministik; still = lukis sekali sahaja. */
const Cv: React.FC<{d: (g: CanvasRenderingContext2D, t: number) => void; t?: number; s?: number}> = ({d, t = 0, s = 2}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(s, 0, 0, s, 0, 0); g.clearRect(0, 0, W, H); d(g, t); }, [t]); return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />; };
/** Putaran 3D (paksi y kemudian x). */
const rp = (p: number[], ay: number, ax: number) => { const x = p[0] * Math.cos(ay) + p[2] * Math.sin(ay), z = -p[0] * Math.sin(ay) + p[2] * Math.cos(ay); return [x, p[1] * Math.cos(ax) - z * Math.sin(ax), p[1] * Math.sin(ax) + z * Math.cos(ax)]; };
const CC = ['#d9402f', '#f7f0e0', '#2f8f5b', '#f0b92e', '#f7f0e0', '#3a76b0', '#d9402f', '#f7f0e0', '#2f8f5b', '#f0b92e', '#f7f0e0', '#3a76b0'];
const room = (g: CanvasRenderingContext2D) => { lin(g, [[0, '#efe3cd'], [1, '#e6d5b6']]); g.fillStyle = '#fffaf0'; g.fillRect(0, 60, W, 640); blob(g, 1400, 340, 900, '#fff3d0', 0.8); g.fillStyle = '#7a5334'; for (let i = 0; i < 7; i++) g.fillRect(i * 320 - 10, 60, i % 2 ? 9 : 26, 640); for (let j = 0; j < 5; j++) g.fillRect(0, 60 + j * 160 - 4, W, 8); g.fillRect(0, 36, W, 30); g.fillRect(0, 690, W, 34); const r = mulberry32(3); g.fillStyle = '#c9bd82'; g.fillRect(0, 724, W, 356); for (let y = 726; y < H; y += 4 + (y - 724) * 0.012) { g.fillStyle = `rgba(${r() > 0.5 ? '90,86,40' : '240,232,180'},${0.16 + r() * 0.16})`; g.fillRect(0, y, W, 2 + (y - 724) * 0.006); } g.fillStyle = '#35603f'; g.beginPath(); g.moveTo(1180, 724); g.lineTo(1206, 724); g.lineTo(1330, 1080); g.lineTo(1268, 1080); g.fill(); g.fillRect(0, 724, W, 9); };

export const C0249KamifusenBounce: React.FC = () => {
  const t = useT();
const u = md(t * 3), h = 4 * u * (1 - u), y = h * 400, sq = Math.exp(-u * 16) * 0.16 + Math.exp(-(1 - u) * 16) * 0.16, R = 200, ay = t * TAU, tilt = 0.42 + 0.14 * wave(t, 1), x = 720 + wave(t, 1) * 130;
  const P = (a: number, v: number) => rp([Math.cos(a) * Math.cos(v), Math.sin(v), Math.sin(a) * Math.cos(v)], ay, tilt), n = 12;
  const gs = Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, b = ((i + 1) / n) * TAU; const L = Array.from({length: 13}, (_, j) => P(a, -Math.PI / 2 + (j / 12) * Math.PI)), Q = Array.from({length: 13}, (_, j) => P(b, -Math.PI / 2 + (j / 12) * Math.PI)).reverse(), m = P((a + b) / 2, 0); return {L, Q, m, c: CC[i], i}; }).sort((a, b) => a.m[2] - b.m[2]).filter((q) => q.m[2] > -0.55);
  return <AbsoluteFill><Cv d={room} /><Svg>
    <defs><Rg id="lt" c={[0.34, 0.26, 0.85]} s={[[0, '#ffffff', 0.5], [0.45, '#ffffff', 0], [0.75, '#4a2410', 0.14], [1, '#4a2410', 0.5]]} /></defs><Sh x={x + 20} y={960} r={250 - h * 90} k={0.17} o={0.5 - h * 0.3} c="#3a3010" />
    <g transform={`translate(${x} ${950 - y}) scale(${1 + sq * 0.6} ${1 - sq}) translate(0 ${-R})`}><circle r={R} fill="#f7f0e0" />{gs.map((q) => <path key={q.i} d={pl(q.L.concat(q.Q).map((p) => [p[0] * R, p[1] * R]))} fill={q.c} stroke="#8a5a34" strokeOpacity={0.35} strokeWidth={2} />)}
      {[-1, 1].map((s) => { const c = P(0, (s * Math.PI) / 2); return c[2] > -0.1 ? <g key={s}><path d={pl(Array.from({length: 24}, (_, j) => { const q = P((j / 24) * TAU, s * (Math.PI / 2 - 0.3)); return [q[0] * R, q[1] * R]; }))} fill="#e9e4da" stroke="#b9ae98" strokeWidth={2} /><path d={pl(Array.from({length: 16}, (_, j) => { const q = P((j / 16) * TAU, s * (Math.PI / 2 - 0.07)); return [q[0] * R, q[1] * R]; }))} fill="#5a4a3a" /></g> : null; })}
      {many(16, 4, (r) => [r() * TAU, (r() - 0.5) * 2]).map((k, i) => { const p = P(k[0], k[1]), q = P(k[0] + 0.14, k[1] + 0.12); return p[2] > 0.15 ? <path key={i} d={`M${p[0] * R} ${p[1] * R}L${q[0] * R} ${q[1] * R}`} stroke="#4a2410" strokeWidth={3} opacity={0.16} /> : null; })}<circle r={R + 1} fill="url(#lt)" /></g>
    {u < 0.3 && [0, 1, 2, 3, 4, 5].map((i) => { const k = u / 0.3, q = Math.PI * (1 + (i + 0.5) / 6); return <path key={i} d={`M${x + Math.cos(q) * (210 + k * 70)} ${952 + Math.sin(q) * (20 + k * 46)}l${Math.cos(q) * 34} ${Math.sin(q) * 20}`} stroke="#8a7a44" strokeWidth={6} strokeLinecap="round" opacity={(1 - k) * 0.7} />; })}
  </Svg></AbsoluteFill>;
};
