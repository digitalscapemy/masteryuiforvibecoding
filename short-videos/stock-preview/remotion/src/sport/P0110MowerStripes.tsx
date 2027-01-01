import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pandangan atas: mesin rumput robot memotong jalur demi jalur; rumput pendek dan panjang bertukar, serpihan rumput terbang. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.save(); d(c); c.restore(); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
const LN = 8, LW = 240, pos = (u: number): [number, number, number] => { const v = u * LN, k = Math.floor(v), f = v - k, x = k * LW + 120, e = ss(0, 1, cl(f / 0.86)), up = k % 2; if (f < 0.86) { const y = lp(-190, 1270, f / 0.86); void e; return [x, up ? 1080 - y : y, up ? -90 : 90]; } const g = (f - 0.86) / 0.14, a = Math.PI * g; return [x + 120 - Math.cos(a) * 120, up ? -190 - Math.sin(a) * 120 : 1270 + Math.sin(a) * 120, up ? -90 + 180 * g : 90 - 180 * g]; };
const TF = (() => { const r = mulberry32(5); return A(2600, () => [r() * W, r() * H, r(), 8 + r() * 10]); })();

export const P0110MowerStripes: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.43), [x, y, a] = pos(u);
  return (
    <AbsoluteFill style={{background: '#3f9a45'}}>
      <Cv d={(c) => {
        const u = fr(t + 0.43), v = u * LN, k = Math.floor(v), f = v - k, y = f < 0.86 ? lp(-190, 1270, f / 0.86) : 1400; for (let i = 0; i < LN; i++) { const up = i % 2, cut = i === k ? 2 : 1, old = i === k ? 0 : ss(0.5, 0.97, fr(u - (i + 0.5) / LN)), mx = (p: number[], q: number[], m: number) => `rgb(${p.map((w, n) => Math.round(w + (q[n] - w) * m)).join()})`; for (const s of cut === 2 ? [0, 1] : [cut]) { const y0 = cut === 2 ? (up ? (s ? 1080 - y : 0) : s ? 0 : y) : 0, y1 = cut === 2 ? (up ? (s ? 1080 : 1080 - y) : s ? y : 1080) : 1080; c.fillStyle = mx(up ? [95, 191, 90] : [143, 220, 120], up ? [74, 158, 72] : [86, 171, 80], s ? old : 1); if (y1 > y0) c.fillRect(i * LW, y0, LW, y1 - y0); } }
        for (const [x, yy, q, l] of TF) { const i = Math.floor(x / LW), up = i % 2, old = i === k ? ((up ? yy > 1080 - y : yy < y) ? 0 : 1) : ss(0.5, 0.97, fr(u - (i + 0.5) / LN)), done = old < 0.5 - (q - 0.5) * 0.9, d = done ? (up ? -1 : 1) * 0.15 : Math.sin(q * 9) * 0.5, L = done ? l * 0.55 : l * 1.15; c.strokeStyle = q > 0.5 ? `rgba(225,255,190,${done ? 0.28 : 0.3})` : 'rgba(16,74,34,0.26)'; c.lineWidth = done ? 1.8 : 2.6; c.beginPath(); c.moveTo(x, yy); c.lineTo(x + Math.sin(d + 0.08 * Math.sin(TAU * (t + q))) * L, yy - Math.cos(d) * L * (done && !up ? -1 : 1)); c.stroke(); }
        for (let i = 1; i < LN; i++) { c.fillStyle = 'rgba(10,70,34,0.12)'; c.fillRect(i * LW - 3, 0, 6, H); }
      }} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <path d="M1500 -20Q1560 120 1940 150V-20Z" fill="#f3dfa8" stroke="#2f7a3a" strokeWidth={15} /><path d="M1610 -20Q1680 70 1940 90V-20Z" fill="#fff0cc" /><g transform={`translate(${x} ${y}) rotate(${a})`}>{A(40, (i) => { const r = mulberry32(i + 3), q = fr(t * 20 + r()), b = Math.PI + (r() - 0.5) * 1.9; return <path key={i} d={`M${-70 + Math.cos(b) * 180 * q} ${Math.sin(b) * 170 * q}l${8 + r() * 9} ${(r() - 0.5) * 14}`} stroke={i % 2 ? '#c4f59a' : '#3a8f3c'} strokeWidth={4} strokeLinecap="round" opacity={1 - q} />; })}<g transform="translate(16 18)"><rect x={-96} y={-106} width={196} height={212} rx={50} fill="#0d3f20" opacity={0.4} /></g>{[-1, 1].map((s) => <g key={s}><rect x={-88} y={s > 0 ? 74 : -112} width={84} height={38} rx={14} fill="#22282e" />{A(6, (i) => <rect key={i} x={-88 + fr(i / 6 + t * 40) * 78} y={s > 0 ? 74 : -112} width={5} height={38} fill="#4b545c" />)}<rect x={58} y={s > 0 ? 62 : -90} width={38} height={28} rx={10} fill="#22282e" /></g>)}<path d="M-96 -60Q-96 -96 -60 -96H40Q112 -84 112 0Q112 84 40 96H-60Q-96 96 -96 60Z" fill="#e8572f" /><path d="M-82 -52Q-82 -82 -52 -82H34Q96 -72 96 0Q96 72 34 82H-52Q-82 82 -82 52Z" fill="#ff7a4a" /><path d="M-50 -50H24Q62 -42 62 0Q62 42 24 50H-50Q-62 50 -62 38V-38Q-62 -50 -50 -50Z" fill="#2a3138" /><path d="M-46 -40H10V-6H-46Z" fill="#4b9fd0" /><path d="M-46 -40H10L-30 -6H-46Z" fill="#8fd0f0" opacity={0.7} /><circle cx={-16} cy={22} r={15} fill="#ffd23f" /><circle cx={28} cy={0} r={11} fill={wave(t, 10) > 0 ? '#5dff9a' : '#1f6b42'} /><path d="M100 -40Q112 0 100 40" stroke="#ffe9c4" strokeWidth={6} fill="none" /></g>
        {[0, 1].map((i) => { const q = fr(t * 4 + i / 2); return <circle key={i} cx={x} cy={y} r={130 + 120 * q} fill="none" stroke="#fff" strokeWidth={5 * (1 - q)} opacity={Math.sin(Math.PI * q) * 0.5} />; })}
      </svg>
    </AbsoluteFill>
  );
};
