import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Low-poly: dua pulau terapung; hablur data disalin dari pulau kiri ke pulau kanan melalui jambatan cahaya. */
const tri = (a: number[], b: number[], c: number[]) => `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}L${c[0].toFixed(1)} ${c[1].toFixed(1)}Z`;
const mixc = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;
const island = (seed: number, rx: number, ry: number, dep: number) => {
  const r = mulberry32(seed), n = 16, ring = (s: number, y: number, j: number) => Array.from({length: n}, (_, i) => { const a = (i / n) * 6.2832; return [Math.cos(a) * rx * s * (1 + (r() - 0.5) * j), y + Math.sin(a) * ry * s * (1 + (r() - 0.5) * j)]; });
  const R0 = ring(1, 0, 0.12), R1 = ring(0.6, -10, 0.2), R2 = ring(0.78, dep * 0.32, 0.22), R3 = ring(0.42, dep * 0.68, 0.34), tip = [rx * 0.06, dep], c = [0, -18];
  const top: {d: string; f: string}[] = [], rock: {d: string; f: string; k: number}[] = [];
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, l = 0.5 + 0.5 * Math.cos((i / n) * 6.2832 + 2.3), g = (k: number) => mixc([62, 140, 96], [196, 232, 128], Math.min(1, Math.max(0, k + (r() - 0.5) * 0.28)));
    top.push({d: tri(R0[i], R0[j], R1[i]), f: g(l)}, {d: tri(R0[j], R1[j], R1[i]), f: g(l * 0.9)}, {d: tri(R1[i], R1[j], c), f: g(0.45 + l * 0.4)});
    if (Math.sin(((i + 0.5) / n) * 6.2832) > -0.25) { const h = (k: number) => mixc([78, 44, 104], [244, 176, 160], Math.min(1, Math.max(0, k + (r() - 0.5) * 0.3))); rock.push({d: tri(R0[i], R0[j], R2[i]), f: h(l), k: 0}, {d: tri(R0[j], R2[j], R2[i]), f: h(l * 0.85), k: 0}, {d: tri(R2[i], R2[j], R3[i]), f: h(l * 0.75), k: 1}, {d: tri(R2[j], R3[j], R3[i]), f: h(l * 0.6), k: 1}, {d: tri(R3[i], R3[j], tip), f: h(l * 0.5), k: 2}); }
  }
  return {top, rock};
};
const A = island(5, 330, 96, 330), B = island(11, 330, 96, 330);
const Cry: React.FC<{s: number; g?: boolean}> = ({s, g}) => (
  <g transform={`scale(${s})`}><path d="M0 -120L-34 -62L-26 0L0 12Z" fill={g ? '#ffd9f0' : '#e9b8ff'} /><path d="M0 -120L34 -62L26 0L0 12Z" fill={g ? '#ff8fc8' : '#a46be8'} /><path d="M0 -120L-34 -62L0 -52Z" fill="#fff" opacity={0.85} /><path d="M0 -120L34 -62L0 -52Z" fill={g ? '#ffb8de' : '#cf9bff'} /></g>
);
const SPOT = [[-170, -14, 0.9], [-90, -34, 1.25], [0, -8, 1.6], [96, -30, 1.15], [178, -8, 0.8], [-60, 34, 0.75], [92, 36, 0.85]];
const Isl: React.FC<{d: typeof A; t: number; rx: (i: number) => number}> = ({d, t, rx}) => (
  <g>
    {d.rock.map((f, i) => <path key={i} d={f.d} fill={f.f} stroke={f.f} strokeWidth={1.4} />)}{d.top.map((f, i) => <path key={i} d={f.d} fill={f.f} stroke={f.f} strokeWidth={1.4} />)}
    {SPOT.map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y})`}><ellipse cx={10} cy={10} rx={40 * s} ry={12 * s} fill="#2f6e58" opacity={0.5} /><Cry s={s * rx(i)} g={i % 3 === 2} /><circle cy={-60 * s} r={0} data-t={t} /></g>)}
  </g>
);
const R = mulberry32(228);
const CL = Array.from({length: 7}, (_, i) => ({x: i * 300 - 60 + R() * 120, y: 150 + R() * 780, s: 0.6 + R() * 0.8, p: R()}));

export const Y228TwinIslands: React.FC = () => {
  const t = useT(), ya = 520 + 16 * wave(t, 1), yb = 470 + 16 * wave(t, 1, 0.4), xa = 480, xb = 1440;
  const a = [xa + 190, ya - 70], b = [xb - 190, yb - 70], m = [(a[0] + b[0]) / 2, 300];
  const q = (u: number) => [0, 1].map((i) => (1 - u) ** 2 * a[i] + 2 * u * (1 - u) * m[i] + u * u * b[i]);
  const n = SPOT.length;
  return (
    <AbsoluteFill style={{background: '#f7c9b0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#8f7fd4" /><stop offset="0.45" stopColor="#efa9c4" /><stop offset="1" stopColor="#ffe3bf" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#s)" />
        {Array.from({length: 12}, (_, i) => Array.from({length: 7}, (_, j) => <path key={`${i}-${j}`} d={(i + j) % 2 ? `M${i * 175} ${j * 160}h175v160z` : `M${i * 175} ${j * 160}v160h175z`} fill="#fff" opacity={0.025 + 0.035 * ((i * 5 + j * 11) % 7) / 7 + 0.02 * wave(t, 1, (i + j) / 9)} />))}
        <path d="M1220 150l60 -40l74 0l56 44l6 70l-46 60l-76 14l-66 -36l-22 -58z" fill="#fff3d2" /><path d="M1280 110l74 0l-20 90zM1354 110l56 44l-76 46zM1410 154l6 70l-82 -24z" fill="#ffe2a6" />
        {CL.map((c, i) => <g key={i} transform={`translate(${c.x + 50 * wave(t, 1, c.p)} ${c.y}) scale(${c.s})`} opacity={0.72}><path d="M-120 20L-70 -20L-30 -14L10 -50L60 -30L110 -8L130 22L0 34Z" fill="#fff" /><path d="M-120 20L-30 -14L0 34ZM60 -30L110 -8L40 30Z" fill="#f6dcea" /></g>)}
        {/* jambatan cahaya */}
        {[-16, 0, 16].map((o, k) => <path key={k} d={`M${a[0]} ${a[1] + o}Q${m[0]} ${m[1] + o * 1.6} ${b[0]} ${b[1] + o}`} stroke={k === 1 ? '#fff' : '#ffe9b8'} strokeWidth={k === 1 ? 7 : 4} fill="none" opacity={0.75} strokeDasharray={k === 1 ? undefined : '18 16'} strokeDashoffset={-t * 34 * 12} />)}
        {Array.from({length: 26}, (_, i) => { const u = i / 25, [x, y] = q(u), y2 = q(u)[1] + 14; return <path key={i} d={`M${x} ${y - 14}V${y2}`} stroke="#fff" strokeWidth={3} opacity={0.4 + 0.4 * wave(t, 3, -u)} />; })}
        <g transform={`translate(${xa} ${ya})`}><Isl d={A} t={t} rx={(i) => 1 + 0.06 * wave(t, 2, i / n)} /></g>
        <g transform={`translate(${xb} ${yb})`}><Isl d={B} t={t} rx={(i) => 1 + 0.28 * Math.exp(-(((((t * 2 - i / n * 1 + 2.5) % 1) - 0.5) / 0.08) ** 2))} /></g>
        {/* hablur menyeberang */}
        {Array.from({length: 7}, (_, i) => { const u = (t * 2 + i / 7) % 1, [x, y] = q(u), s = 0.52 * Math.min(1, u * 7, (1 - u) * 7); return <g key={i} transform={`translate(${x} ${y + 22 + 6 * wave(t, 4, i / 7)}) rotate(${10 * wave(t, 2, i / 7)})`}><Cry s={s} g={i % 3 === 2} /></g>; })}
        {Array.from({length: 12}, (_, i) => { const l = i % 2 ? xa : xb, y0 = i % 2 ? ya : yb, x = l + ((i * 83) % 420) - 210, s = 0.4 + (i % 4) * 0.16; return <path key={i} transform={`translate(${x} ${y0 + 270 + (i % 5) * 34 + 14 * wave(t, 1, i * 0.17)}) rotate(${i * 50 + 14 * wave(t, 1, i * 0.1)}) scale(${s})`} d="M-20 -12L6 -24L26 -4L12 20L-16 16Z" fill={i % 3 ? '#8a5a94' : '#c98a9c'} />; })}
      </svg>
    </AbsoluteFill>
  );
};
