import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Plat botani lama: ikatan kayu sugi, hujungnya mengembang jadi berus; dahan arak bergoyang. */
const INK = '#4a3420';
const ss = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
const R = mulberry32(77);
const FOX = Array.from({length: 260}, () => ({x: R() * W, y: R() * H, r: 1 + R() * R() * 7, o: 0.04 + R() * 0.13}));
const ST = [[-118, -9, 640, 46], [-62, -4.5, 700, 50], [0, 0, 740, 54], [64, 4.5, 690, 50], [122, 9.5, 630, 46]].map(([x, a, l, w]) => ({x, a, l, w, k: Array.from({length: 5}, () => R()), b: Array.from({length: 26}, () => R())}));
const leafHatch = (l: number, w: number) => Array.from({length: 13}, (_, i) => { const u = 0.1 + i * 0.066, h = w * Math.sin(Math.PI * u) ** 0.8; return `M${u * l} 0Q${(u + 0.03) * l} ${h * 0.6} ${(u + 0.075) * l} ${h * 0.93}`; }).join('');
const Leaf: React.FC<{x: number; y: number; a: number; l: number; w: number; c: string}> = ({x, y, a, l, w, c}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <path d={`M0 0C${l * 0.25} ${-w * 1.35} ${l * 0.75} ${-w * 1.2} ${l} 0C${l * 0.75} ${w * 1.2} ${l * 0.25} ${w * 1.35} 0 0Z`} fill={c} stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
    <path d={leafHatch(l, w)} stroke={INK} strokeWidth={1.9} fill="none" /><path d={Array.from({length: 7}, (_, i) => { const u = 0.16 + i * 0.11; return `M${u * l} 0L${(u + 0.08) * l} ${-w * 0.75 * Math.sin(Math.PI * u)}`; }).join('')} stroke={INK} strokeWidth={1.5} opacity={0.7} />
    <path d={`M-14 0H${l * 0.97}`} stroke={INK} strokeWidth={3} />
  </g>
);
const Stick: React.FC<{s: (typeof ST)[0]; o: number}> = ({s, o}) => {
  const {l, w} = s, n = 26, fr = 150;
  const tip = Array.from({length: n}, (_, i) => { const u = (i / (n - 1) - 0.5) * 2, a = u * (0.06 + 0.92 * o), len = fr * (1 - 0.16 * Math.abs(u) * o) * (0.88 + 0.16 * s.b[i]), bx = u * w * 0.44; return {d: `M${bx} 0Q${bx + Math.sin(a) * len * 0.28} ${-len * 0.55} ${bx + Math.sin(a) * len} ${-Math.cos(a) * len}`, i}; });
  return (
    <g transform={`translate(${s.x} 330) rotate(${s.a})`}>
      <g transform={`translate(0 ${-l})`}>
        {tip.map((q) => <path key={q.i} d={q.d} stroke={INK} strokeWidth={8.5} strokeLinecap="round" fill="none" />)}
        {tip.map((q) => <path key={q.i} d={q.d} stroke={q.i % 3 ? '#f4e3bd' : '#dcc08a'} strokeWidth={4.4} strokeLinecap="round" fill="none" />)}
      </g>
      <path d={`M${-w / 2} ${-l + 2}Q0 ${-l + 16} ${w / 2} ${-l + 2}L${w / 2 + 4} ${-l * 0.4}L${w / 2} 0Q0 14 ${-w / 2} 0L${-w / 2 - 3} ${-l * 0.5}Z`} fill="#c79f68" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M${-w / 2 + 2} ${-l + 4}Q0 ${-l + 18} ${w / 2 - 2} ${-l + 4}L${w / 2} ${-l + 96}Q${w * 0.2} ${-l + 128} 0 ${-l + 104}Q${-w * 0.25} ${-l + 126} ${-w / 2} ${-l + 98}Z`} fill="#f0dcb0" stroke={INK} strokeWidth={2.6} />
      <path d={Array.from({length: 62}, (_, i) => { const y = -l + 120 + i * ((l - 130) / 62); return `M${w / 2} ${y}q${-w * (0.24 + 0.12 * Math.sin(i * 1.3))} 7 ${-w * (0.42 + 0.14 * Math.sin(i * 0.7))} 3`; }).join('')} stroke={INK} strokeWidth={1.9} fill="none" />
      <path d={Array.from({length: 24}, (_, i) => { const y = -l + 130 + i * ((l - 150) / 24); return `M${-w / 2} ${y}q${w * 0.1} 5 ${w * 0.2} 2`; }).join('')} stroke={INK} strokeWidth={1.7} fill="none" />
      {s.k.map((k, i) => <g key={i} transform={`translate(${(k - 0.6) * w * 0.5} ${-l + 170 + i * ((l - 230) / 5) + k * 40})`}><ellipse rx={7} ry={11} fill="#a87c48" stroke={INK} strokeWidth={2.4} /><path d="M-12 -14Q0 -24 12 -14M-12 14Q0 24 12 14" stroke={INK} strokeWidth={1.8} fill="none" /></g>)}
      <ellipse cy={3} rx={w / 2} ry={10} fill="#ecd3a0" stroke={INK} strokeWidth={3} />
    </g>
  );
};
export const M406MiswakBotanical: React.FC = () => {
  const t = useT(), sw = (k: number, p: number) => wave(t, k, p);
  const branch = [[40, -10, -70], [86, 0, 34], [150, -22, -58], [205, -16, 40], [270, -52, -62], [330, -66, 26], [392, -112, -72], [440, -138, 10], [470, -168, -44]];
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="pp" cx="0.5" cy="0.46" r="0.75"><stop offset="0" stopColor="#f7ebcd" /><stop offset="0.7" stopColor="#eedcb2" /><stop offset="1" stopColor="#cfae74" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#pp)" />
        {FOX.map((f, i) => <circle key={i} cx={f.x} cy={f.y} r={f.r} fill="#8a5a24" opacity={f.o} />)}
        <rect x={48} y={48} width={W - 96} height={H - 96} fill="none" stroke={INK} strokeWidth={5} /><rect x={62} y={62} width={W - 124} height={H - 124} fill="none" stroke={INK} strokeWidth={1.8} />
        <g transform="translate(1270 606) scale(0.93)">
          {/* dahan kanan dan kiri */}
          {[1, -1].map((f) => (
            <g key={f} transform={`translate(${f * 60} 130) scale(${f} 1) rotate(${(f > 0 ? 8 : 20) + sw(1, f * 0.12) * 2.6}) scale(${f > 0 ? 0.86 : 0.8})`}>
              <path d="M-60 40C90 10 280 -20 480 -180" stroke={INK} strokeWidth={15} fill="none" strokeLinecap="round" /><path d="M-60 40C90 10 280 -20 480 -180" stroke="#a88a57" strokeWidth={8} fill="none" strokeLinecap="round" />
              {branch.map(([x, y, a], i) => <Leaf key={i} x={x} y={y + 12} a={a + sw(2, i * 0.11 + f * 0.2) * 5.5} l={158 - i * 5} w={34} c={i % 2 ? '#9aa56c' : '#b3b67c'} />)}
              {[[300, -70], [326, -44], [352, -84], [278, -36], [372, -58]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y + 88 + sw(2, i * 0.2) * 3})`}><path d="M0 -14Q-6 -40 -20 -66" stroke={INK} strokeWidth={3} fill="none" /><circle r={15} fill={i % 2 ? '#a9483a' : '#c2664a'} stroke={INK} strokeWidth={3.2} /><path d="M4 11Q12 4 11 -6M-1 12Q8 8 9 -1" stroke={INK} strokeWidth={1.8} fill="none" /><circle cx={-5} cy={-5} r={3} fill="#f7ebcd" /></g>)}
            </g>
          ))}
          <path d="M-190 356C-60 384 90 384 210 350L330 366C120 420 -120 410 -240 376Z" fill="#7a5a34" opacity={0.28} />
          <path d={Array.from({length: 34}, (_, i) => `M${-220 + i * 15} ${366 + 12 * Math.sin(i / 5)}l64 14`).join('')} stroke={INK} strokeWidth={1.9} opacity={0.75} />
          {[0, 4, 1, 3, 2].map((i) => <Stick key={i} s={ST[i]} o={0.12 + 0.88 * ss(0.5 + 0.75 * sw(1, 0.2 - i * 0.12))} />)}
          {/* tali */}
          <g transform="translate(0 116)">
            {[0, 15, 30, 45].map((y, i) => <g key={y}><path d={`M-150 ${y - 12}C-70 ${y + 18} 70 ${y + 18} 154 ${y - 12}`} stroke={INK} strokeWidth={16} fill="none" strokeLinecap="round" /><path d={`M-150 ${y - 12}C-70 ${y + 18} 70 ${y + 18} 154 ${y - 12}`} stroke="#e2c188" strokeWidth={10} fill="none" strokeLinecap="round" /><path d={`M-150 ${y - 12}C-70 ${y + 18} 70 ${y + 18} 154 ${y - 12}`} stroke={INK} strokeWidth={10} strokeDasharray="2 9" strokeDashoffset={i * 4} fill="none" /></g>)}
            <g transform="translate(14 34)">{[[`M0 0C-60 -50 -120 -20 -70 12C-46 26 -20 14 0 0`], [`M0 0C60 -46 118 -10 66 18C44 28 18 14 0 0`], [`M0 0C-20 50 -${52 - sw(1, 0.1) * 8} 80 -${46 - sw(1, 0.1) * 14} 126`], [`M0 0C24 44 ${34 + sw(1, 0.3) * 8} 80 ${58 + sw(1, 0.3) * 14} 112`]].map(([d], i) => <g key={i}><path d={d} stroke={INK} strokeWidth={14} fill="none" strokeLinecap="round" /><path d={d} stroke="#e2c188" strokeWidth={8} fill="none" strokeLinecap="round" /></g>)}<ellipse rx={18} ry={14} fill="#e2c188" stroke={INK} strokeWidth={3.5} /></g>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
