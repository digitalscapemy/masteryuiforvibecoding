import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tiga bola tisu sarang lebah: helai mengipas dari rapat ke penuh satu pusingan lalu tertutup; berayun pada tali. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const RG: React.FC<{id: string; c: string[]; o?: number[]; cx?: number; cy?: number; r?: number; u?: number[]}> = ({id, c, o, cx = 0.5, cy = 0.5, r = 0.5, u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx, cy, r})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.save(); d(c); c.restore(); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
/** Confetti kanvas: jatuh, hanyut dan berpusing, berkala tepat. */
const confetti = (c: CanvasRenderingContext2D, t: number, n: number, cols: string[], seed = 5, sz = 1, spd = 1) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { const x0 = r() * W, p = r(), k = spd + Math.floor(r() * 2), f = 2 + Math.floor(r() * 4), g = r(), z = (0.5 + r() * 0.9) * sz, u = fr(p + k * t), y = -60 + u * (H + 120), x = x0 + Math.sin(TAU * (t * (1 + (i % 2)) + g)) * 45 * z, a = TAU * (f * t + g), w = 11 * z, h = 18 * z; c.save(); c.translate(x, y); c.rotate(TAU * (g + (i % 2 ? 1 : -1) * t)); c.scale(1, Math.cos(a)); c.fillStyle = cols[i % cols.length]; c.globalAlpha = Math.cos(a) > 0 ? 1 : 0.72; if (i % 5 === 0) { c.beginPath(); c.arc(0, 0, w * 0.7, 0, TAU); c.fill(); } else c.fillRect(-w / 2, -h / 2, w, h); c.restore(); } c.globalAlpha = 1; };
const HC: React.FC<{r: number; k: number; c: string[]; id: string; rot: number}> = ({r, k, c, id, rot}) => { const n = 30, L: React.ReactNode[] = []; for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (i / (n - 1) - 0.5) * Math.PI * 1 * k, b = -Math.PI / 2 + ((i + 1) / (n - 1) - 0.5) * Math.PI * k; void b; const w = Math.sin(a + Math.PI / 2), x = w * r; L.push(<path key={i} d={`M0 ${-r}Q${(x * 2).toFixed(1)} 0 0 ${r}`} fill="none" stroke={c[i % 2 ? 1 : 2]} strokeWidth={4} opacity={0.9} />); } return <g transform={`rotate(${rot})`}><path d={`M0 ${-r}Q${2 * r * Math.sin((Math.PI / 2) * k)} 0 0 ${r}Q${-2 * r * Math.sin((Math.PI / 2) * k)} 0 0 ${-r}Z`} fill={`url(#${id})`} />{L}{A(13, (j) => { const v = (j + 1) / 14, y = -r + 2 * r * v, q = 4 * v * (1 - v) * r * Math.sin((Math.PI / 2) * k); return <path key={`h${j}`} d={`M${A(25, (i) => { const s = (i / 24) * 2 - 1, ss2 = Math.sin((s * Math.PI) / 2); return `${(q * ss2).toFixed(1)} ${(y + (i % 2 ? 7 : -7) * (1 - Math.abs(s) * 0.5)).toFixed(1)}`; }).join('L')}`} fill="none" stroke={c[1]} strokeWidth={4} strokeLinejoin="round" opacity={0.95} />; })}<path d={`M0 ${-r}V${r}`} stroke={c[2]} strokeWidth={5} /></g>; };

export const P0180HoneycombBall: React.FC = () => {
  const t = useT();
  const op = (p: number) => { const u = fr(t + p); return 0.07 + 0.93 * ss(0, 0.3, u) * (1 - ss(0.72, 0.96, u)); };
  return (
    <AbsoluteFill style={{background: '#cfeee2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" cx={0.5} cy={0.4} r={0.9} c={['#f4fffa', '#d3f2e6', '#9fd9c3']} /><RG id="w" cx={0.36} cy={0.32} r={0.8} c={['#ffffff', '#eef8f4', '#8fc4b0']} /><RG id="m" cx={0.36} cy={0.32} r={0.8} c={['#d9fff0', '#8fe0c0', '#4fae8c']} /><RG id="y" cx={0.36} cy={0.32} r={0.8} c={['#fffbe0', '#ffe28a', '#e0b048']} /></defs><rect width={W} height={H} fill="url(#b)" />{A(12, (i) => <path key={i} d={`M${i * 170} 0V1080`} stroke="#fff" strokeWidth={60} opacity={0.18} />)}
        {[[1190, 480, 320, 0.45, 'w', ['#fff', '#8fbfae', '#c9e0d6'], 0], [1660, 330, 180, 0.3, 'm', ['#fff', '#4fae8c', '#c3f5e0'], 0.3], [780, 300, 150, 0.6, 'y', ['#fff', '#d9a83a', '#fff3c0'], 0.6], [1610, 800, 130, 0.52, 'w', ['#fff', '#8fbfae', '#c9e0d6'], 0.15]].map(([x, y, r, p, id, c, q], i) => { const X = x as number, Y = y as number, R = r as number, s = 3 * wave(t, 1, q as number); return <g key={i} transform={`rotate(${s} ${X} -200)`}><ellipse cx={X + 40} cy={Y + 40} rx={R * op(p as number)} ry={R} fill="#3f8f74" opacity={0.13} /><path d={`M${X} -60V${Y - R}`} stroke="#5f9f8a" strokeWidth={5} /><g transform={`translate(${X} ${Y})`}><HC r={R} k={op(p as number)} c={c as string[]} id={id as string} rot={0} /><path d={`M-16 ${-R - 12}Q0 ${-R - 34} 16 ${-R - 12}L0 ${-R + 6}Z`} fill="#ff8f8f" /><path d={`M0 ${R}V${R + 50}`} stroke="#5f9f8a" strokeWidth={4} /><path d={`M-14 ${R + 46}H14L${20 + 4 * wave(t, 2, q as number)} ${R + 116}H${-20 + 4 * wave(t, 2, q as number)}Z`} fill="#ff8f8f" /></g></g>; })}<path d="M0 1010Q960 950 1920 1010V1080H0Z" fill="#7fcf9a" />
      </svg>
      <Cv d={(c) => {
        confetti(c, t, 34, ['#ffffff', '#ffe28a', '#ff8f8f', '#8fe0c0'], 9, 0.9, 1);
      }} />
    </AbsoluteFill>
  );
};
