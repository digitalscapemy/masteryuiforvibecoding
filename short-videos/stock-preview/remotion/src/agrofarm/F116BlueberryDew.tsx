import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro beri biru pagi: embun menggelongsor di kulit, berkumpul di bawah dan jatuh. Ruang teks kanan. */
const sm = (a: number, b: number, x: number) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
type B = {x: number; y: number; r: number; a: number; u?: boolean; px: number; py: number};
const BS: B[] = [
  {x: 330, y: 300, r: 118, a: 150, px: 300, py: 150}, {x: 760, y: 330, r: 112, a: 40, px: 720, py: 170}, {x: 545, y: 285, r: 122, a: 70, px: 540, py: 150},
  {x: 250, y: 505, r: 136, a: 120, px: 330, py: 170}, {x: 800, y: 540, r: 130, a: 30, px: 730, py: 180}, {x: 660, y: 730, r: 128, a: 62, px: 600, py: 200, u: true}, {x: 390, y: 745, r: 132, a: 110, px: 440, py: 180}, {x: 525, y: 525, r: 156, a: 84, px: 520, py: 180},
];
const Drop: React.FC<{x: number; y: number; r: number; st?: number}> = ({x, y, r, st = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 20} ${(r / 20) * st})`}><path d="M0 -24C8 -13 18 -4 18 7A18 18 0 0 1 -18 7C-18 -4 -8 -13 0 -24Z" fill="url(#dw)" /><path d="M-10 10A11 11 0 0 0 9 13" stroke="#fff" strokeWidth={3.4} fill="none" strokeLinecap="round" opacity={0.8} /><circle cx={-6} cy={-1} r={3.6} fill="#fff" /></g>
);
const Berry: React.FC<{b: B; i: number; t: number}> = ({b, i, t}) => {
  const r = mulberry32(i + 50), ca = (b.a / 180) * Math.PI, cx = Math.cos(ca) * b.r * 0.34, cy = Math.sin(ca) * b.r * 0.34, sq = 0.82;
  const dew = Array.from({length: 13}, () => { const a = r() * TAU, d = Math.sqrt(r()) * 0.82; return {x: Math.cos(a) * d * b.r, y: Math.sin(a) * d * b.r, r: 3 + r() * 7, p: r()}; });
  return (
    <g>
      <circle cx={8} cy={16} r={b.r * 1.02} fill="#0a1430" opacity={0.3} /><circle r={b.r} fill="url(#bb)" />
      <ellipse cx={-b.r * 0.2} cy={-b.r * 0.32} rx={b.r * 0.7} ry={b.r * 0.55} fill="url(#wx)" transform="rotate(-24)" />
      {Array.from({length: 20}, (_, k) => { const a = r() * TAU, d = r() * 0.8; return <ellipse key={k} cx={Math.cos(a) * d * b.r} cy={Math.sin(a) * d * b.r} rx={8 + r() * 18} ry={3 + r() * 7} transform={`rotate(${r() * 180} ${Math.cos(a) * d * b.r} ${Math.sin(a) * d * b.r})`} fill="#c5d4f2" opacity={0.09} />; })}
      <path d={`M${b.r * 0.35} ${b.r * 0.88}A${b.r * 0.95} ${b.r * 0.95} 0 0 0 ${b.r * 0.92} ${-b.r * 0.22}`} stroke="#9db7f0" strokeWidth={6} fill="none" opacity={0.5} strokeLinecap="round" />
      <g transform={`translate(${cx} ${cy}) rotate(${b.a - 90}) scale(1 ${sq})`}>
        <path d={'M' + Array.from({length: 10}, (_, k) => { const a = (k / 10) * TAU - TAU / 4, q = (k % 2 ? 0.24 : 0.42) * b.r; return `${Math.cos(a) * q} ${Math.sin(a) * q}`; }).join('L') + 'Z'} fill="#6f86bd" stroke="#26345f" strokeWidth={3} strokeLinejoin="round" />
        <circle r={b.r * 0.235} fill="#141d42" /><path d={`M${-b.r * 0.16} ${b.r * 0.1}A${b.r * 0.19} ${b.r * 0.19} 0 0 0 ${b.r * 0.16} ${b.r * 0.1}`} stroke="#5c74ac" strokeWidth={4} fill="none" /><circle r={b.r * 0.05} fill="#3b4c80" />
      </g>
      <path d={`M${-b.r * 0.72} ${-b.r * 0.2}C${-b.r * 0.66} ${-b.r * 0.5} ${-b.r * 0.42} ${-b.r * 0.7} ${-b.r * 0.2} ${-b.r * 0.74}`} stroke="#eef4ff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.55} />
      {dew.map((d, k) => <g key={k}><ellipse cx={d.x + 1.5} cy={d.y + 3} rx={d.r} ry={d.r * 0.9} fill="#0d1738" opacity={0.4} /><circle cx={d.x} cy={d.y} r={d.r} fill="url(#dw)" /><circle cx={d.x - d.r * 0.3} cy={d.y - d.r * 0.35} r={d.r * 0.24} fill="#fff" opacity={0.75 + 0.25 * wave(t, 2, d.p)} /></g>)}
    </g>
  );
};
const LEAF = 'M0 0C60 -70 190 -88 330 -8C200 66 70 62 0 0Z';
const BOK = (() => { const r = mulberry32(33); return Array.from({length: 40}, () => ({x: r() * W, y: r() * H, r: 30 + r() * 95, c: ['#cfe88a', '#8ec07a', '#f4f0b0', '#5fa08a', '#a8d8c0'][Math.floor(r() * 5)], o: 0.1 + r() * 0.2, p: r()})); })();

export const F116BlueberryDew: React.FC = () => {
  const t = useT(), falls = [{i: 5, p: 0}, {i: 6, p: 0.38}, {i: 4, p: 0.7}, {i: 3, p: 0.22}];
  return (
    <AbsoluteFill style={{background: '#4c8067'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#eef0b4" /><stop offset="0.4" stopColor="#8fbf83" /><stop offset="1" stopColor="#24564f" /></linearGradient>
          <radialGradient id="bb" cx="0.35" cy="0.28" r="0.85"><stop offset="0" stopColor="#7f9be0" /><stop offset="0.45" stopColor="#3e559f" /><stop offset="0.85" stopColor="#1d2758" /><stop offset="1" stopColor="#141a40" /></radialGradient>
          <radialGradient id="wx"><stop offset="0" stopColor="#d4e0fa" stopOpacity="0.62" /><stop offset="1" stopColor="#d4e0fa" stopOpacity="0" /></radialGradient>
          <radialGradient id="dw" cx="0.42" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffffff" stopOpacity="0.28" /><stop offset="0.6" stopColor="#dff0ff" stopOpacity="0.38" /><stop offset="1" stopColor="#ffffff" stopOpacity="0.85" /></radialGradient>
          <linearGradient id="lf" x1="0" y1="0" x2="1" y2="0.4"><stop offset="0" stopColor="#4f8f3e" /><stop offset="1" stopColor="#a5cf5c" /></linearGradient><linearGradient id="ld" x1="0" y1="0" x2="1" y2="0.4"><stop offset="0" stopColor="#326c39" /><stop offset="1" stopColor="#74ab49" /></linearGradient>
          <radialGradient id="vg" cx="0.55" cy="0.45" r="0.75"><stop offset="0.55" stopColor="#0f3a38" stopOpacity="0" /><stop offset="1" stopColor="#0f3a38" stopOpacity="0.5" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {BOK.map((b, i) => <circle key={i} cx={b.x + wave(t, 1, b.p) * 12} cy={b.y + wave(t, 1, b.p + 0.3) * 9} r={b.r} fill={b.c} opacity={b.o * (1 + 0.35 * wave(t, 2, b.p))} />)}
        <g transform={`translate(${60 + wave(t, 1) * 5} ${wave(t, 1, 0.2) * 6}) rotate(${wave(t, 1, 0.1) * 0.7} 500 0)`}>
          {[[120, 120, 150, 1.05], [860, 170, 8, 1.15], [700, 130, -34, 1], [420, 110, 218, 0.95]].map(([x, y, a, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 2, i * 0.27) * 3}) scale(${s})`}><path d={LEAF} fill="url(#lf)" /><path d="M0 0C70 62 200 66 330 -8C220 6 100 8 0 0Z" fill="url(#ld)" /><path d="M0 0C100 8 220 6 330 -8M50 3l34 -34M100 5l40 -42M152 5l40 -38M206 3l32 -28M60 4l36 26M112 6l40 26M166 5l38 20" stroke="#dcefa0" strokeWidth={2.6} fill="none" opacity={0.75} /></g>)}
          <path d="M-120 60C160 130 380 100 560 140C700 170 820 180 940 120" stroke="#5b4634" strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M-120 54C160 122 380 92 560 132C700 162 820 172 936 114" stroke="#a88660" strokeWidth={8} fill="none" strokeLinecap="round" />
          {BS.map((b, i) => <path key={i} d={`M${b.px} ${b.py - 20}Q${(b.px + b.x) / 2 + 14} ${(b.py + b.y) / 2 - 30} ${b.x} ${b.y - b.r * 0.6}`} stroke="#76a04c" strokeWidth={12} fill="none" />)}
          {BS.map((b, i) => <g key={i} transform={`translate(${b.x} ${b.y}) rotate(${wave(t, 1, i * 0.13) * 1.4})`}><Berry b={b} i={i} t={t} /></g>)}
          {falls.map(({i, p}) => {
            const b = BS[i], u = (t + p) % 1, sl = sm(0.02, 0.5, u), a = -0.95 + sl * (Math.PI / 2 + 0.95), f = Math.max(0, (u - 0.62) / 0.24), gr = 0.55 + 0.45 * sm(0.05, 0.6, u), hang = sm(0.5, 0.62, u), x = b.x + Math.cos(Math.PI - a) * b.r * (0.8 + 0.2 * sl), y = b.y + Math.sin(a) * b.r * (0.8 + 0.2 * sl) + hang * 16 + f * f * 620;
            return f < 1 ? <g key={i}><Drop x={x} y={y} r={(12 + 9 * gr) * sm(0, 0.05, u)} st={1 + hang * 0.22 + Math.min(0.35, f)} />{u < 0.6 && Array.from({length: 7}, (_, k) => { const q = a - 0.1 - k * 0.13; return q > -0.95 ? <circle key={k} cx={b.x + Math.cos(Math.PI - q) * b.r * 0.86} cy={b.y + Math.sin(q) * b.r * 0.86} r={(4 - k * 0.4) * (1 - sm(0.48, 0.6, u))} fill="#e8f3ff" opacity={0.5} /> : null; })}</g> : null;
          })}
        </g>
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
