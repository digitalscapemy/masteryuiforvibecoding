import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, TAU, W, wave} from '../lib';

/** Cetakan cyanotype: kain ikat-celup dicelup dan diangkat dari tong indigo, siluet pucuk indigo di sekeliling. */
const PB = '#0c2c5c', LT = '#dcebf5';
const edge = (() => { const r = mulberry32(6), P: string[] = []; const s = (x0: number, y0: number, x1: number, y1: number, n: number) => { for (let i = 0; i < n; i++) { const u = i / n; P.push(`${(x0 + (x1 - x0) * u + (r() - 0.5) * 26).toFixed(0)} ${(y0 + (y1 - y0) * u + (r() - 0.5) * 26).toFixed(0)}`); } }; s(44, 40, W - 44, 44, 60); s(W - 44, 44, W - 40, H - 42, 34); s(W - 40, H - 42, 42, H - 40, 60); s(42, H - 40, 44, 40, 34); return `M${P.join('L')}Z`; })();
const strokes = (() => { const r = mulberry32(16); return Array.from({length: 90}, () => ({x: r() * W, y: r() * H, l: 160 + r() * 700, w: 6 + r() * 38, o: 0.03 + r() * 0.07, d: r() > 0.5})); })();
const Sprig: React.FC<{x: number; y: number; a: number; s: number; t: number; p: number; o?: number}> = ({x, y, a, s, t, p, o = 0.92}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, p) * 3}) scale(${s})`} fill={LT} stroke={LT} opacity={o}><path d="M0 0C10 -130 -14 -260 6 -420" strokeWidth={7} fill="none" strokeLinecap="round" />
    {Array.from({length: 7}, (_, i) => { const y0 = -60 - i * 52, d = i % 2 ? 1 : -1, L = 150 - i * 12; return <g key={i} transform={`translate(${i % 2 ? 2 : -1} ${y0}) rotate(${d * (62 - i * 3) + wave(t, 1, p + i * 0.07) * 4})`}><path d={`M0 0V${-L}`} strokeWidth={3.6} fill="none" />{Array.from({length: 5}, (_, k) => [-1, 1].map((e) => <ellipse key={`${k}${e}`} cx={e * 15} cy={-L * (0.2 + k * 0.17)} rx={15} ry={8.4} transform={`rotate(${e * -34} ${e * 15} ${-L * (0.2 + k * 0.17)})`} stroke="none" opacity={0.75 + 0.25 * ((k + i) % 2)} />))}<ellipse cy={-L - 12} rx={8.4} ry={15} stroke="none" /></g>; })}
    {Array.from({length: 11}, (_, i) => <circle key={i} cx={(i % 2 ? 9 : -9) * (1 - i * 0.05)} cy={-430 - i * 11} r={8 - i * 0.5} stroke="none" opacity={0.85} />)}</g>
);
const FX = 640, TOP = 60, CW = 330, CH = 570, VY = 800;

export const F198IndigoCyanotype: React.FC = () => {
  const t = useT(), c = 0.5 - 0.5 * Math.cos(TAU * t), dip = c * c * (3 - 2 * c), y0 = TOP + 76 + dip * 270, bottom = y0 + CH; // hujung bawah kain
  const soak = (((t + 0.02) % 1) + 1) % 1, wet = soak < 0.5 ? 0.25 + 0.75 * dip : 0.25 + 0.75 * Math.pow(Math.max(0, 1 - (soak - 0.5) / 0.5), 0.55); // paras biru meresap
  const folds = 9, sway = (v: number, i: number) => wave(t, 1, v * 0.35 + i * 0.03) * 13 * v + wave(t, 2, v * 0.5) * 5 * v;
  const col = (i: number) => { const x0 = -CW / 2 + (i * CW) / folds, x1 = x0 + CW / folds, pts = (x: number, j: number) => Array.from({length: 13}, (_, k) => { const v = k / 12; return `${(x * (1 - 0.1 * Math.sin(v * 3)) + sway(v, j)).toFixed(1)} ${(v * CH).toFixed(1)}`; }); return `M${pts(x0, i).join('L')}L${pts(x1, i + 1).reverse().join('L')}Z`; };
  return (
    <AbsoluteFill style={{background: '#eef1ea'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.45" cy="0.45" r="0.8"><stop offset="0" stopColor="#1c5595" /><stop offset="0.6" stopColor="#103c74" /><stop offset="1" stopColor={PB} /></radialGradient><clipPath id="ed"><path d={edge} /></clipPath>
          <linearGradient id="wt" gradientUnits="userSpaceOnUse" x1="0" y1={CH * (1 - wet) - 70} x2="0" y2={CH * (1 - wet) + 90}><stop offset="0" stopColor="#12407f" stopOpacity="0" /><stop offset="0.5" stopColor="#12407f" stopOpacity="0.6" /><stop offset="1" stopColor="#0c2c5c" stopOpacity="0.92" /></linearGradient>
          <linearGradient id="vt" x1="0" x2="1"><stop offset="0" stopColor="#c5dcec" /><stop offset="0.35" stopColor="#f2f8fb" /><stop offset="1" stopColor="#7fa8cb" /></linearGradient>
          <clipPath id="above"><path d={`M0 0H${W}V${VY}H${FX + 330}A330 58 0 0 1 ${FX - 330} ${VY}H0Z`} /></clipPath>
          <pattern id="ti" width="110" height="128" patternUnits="userSpaceOnUse"><g fill="none" stroke="#1b5596" strokeWidth="6"><circle cx="55" cy="64" r="37" /><circle cx="55" cy="64" r="22" strokeWidth="4" strokeDasharray="7 5" /></g><circle cx="55" cy="64" r="7" fill="#1b5596" /><circle cx="0" cy="0" r="8" fill="#1b5596" /><circle cx="110" cy="0" r="8" fill="#1b5596" /><circle cx="0" cy="128" r="8" fill="#1b5596" /><circle cx="110" cy="128" r="8" fill="#1b5596" /></pattern>
        </defs>
        <g clipPath="url(#ed)">
          <rect width={W} height={H} fill="url(#bg)" />{strokes.map((s, i) => <path key={i} d={`M${s.x} ${s.y}q${s.l / 2} ${s.d ? 14 : -14} ${s.l} 0`} stroke={s.d ? '#6ea5d6' : '#061a3c'} strokeWidth={s.w} opacity={s.o} fill="none" />)}
          <Sprig x={150} y={1040} a={8} s={1.45} t={t} p={0} /><Sprig x={1130} y={1070} a={14} s={1.25} t={t} p={0.3} /><Sprig x={1330} y={1090} a={34} s={0.9} t={t} p={0.6} o={0.5} /><Sprig x={60} y={560} a={24} s={0.85} t={t} p={0.8} o={0.45} /><Sprig x={1800} y={60} a={206} s={0.95} t={t} p={0.5} o={0.4} /><Sprig x={1650} y={20} a={176} s={0.7} t={t} p={0.2} o={0.6} />
          <path d={`M${FX - 420} 92H${FX + 420}`} stroke={LT} strokeWidth={20} strokeLinecap="round" />{[-420, 420].map((d) => <circle key={d} cx={FX + d} cy={92} r={18} fill={LT} />)}
          {[-1, 1].map((d) => <path key={d} d={`M${FX + d * 130} 92V${y0 + 14}`} stroke={LT} strokeWidth={6} />)}
          <ellipse cx={FX} cy={VY} rx={330} ry={58} fill="#071d42" />
          <g clipPath="url(#above)"><g transform={`translate(${FX} ${y0})`}>
            <rect x={-CW / 2 - 14} y={-12} width={CW + 28} height={24} rx={10} fill="#a9c8df" />
            {Array.from({length: folds}, (_, i) => <path key={i} d={col(i)} fill={i % 2 ? '#e9f3f9' : '#ffffff'} />)}<g opacity={0.85}><path d={Array.from({length: folds}, (_, i) => col(i)).join('')} fill="url(#ti)" /></g>
            {Array.from({length: folds}, (_, i) => <path key={i} d={col(i)} fill="url(#wt)" />)}{Array.from({length: folds}, (_, i) => i % 2 ? <path key={i} d={col(i)} fill="#0c2c5c" opacity={0.16} /> : null)}
          </g></g>
          {/* riak permukaan */}
          {[0, 1, 2, 3].map((k) => { const u = (t * 2 + k / 4) % 1; return <ellipse key={k} cx={FX} cy={VY + 4} rx={175 + 140 * u} ry={(175 + 140 * u) * 0.165} fill="none" stroke="#9cc6e6" strokeWidth={4} opacity={Math.sin(Math.PI * u) * 0.85} />; })}
          <path d={`M${FX - 330} ${VY}C${FX - 330} 940 ${FX - 290} 1040 ${FX - 270} 1100H${FX + 270}C${FX + 290} 1040 ${FX + 330} 940 ${FX + 330} ${VY}A330 58 0 0 1 ${FX - 330} ${VY}Z`} fill="url(#vt)" /><path d={`M${FX - 330} ${VY}A330 58 0 0 0 ${FX + 330} ${VY}`} fill="none" stroke="#fff" strokeWidth={13} />
          {[866, 990].map((y, i) => <path key={y} d={`M${FX - 324 + i * 24} ${y}A${324 - i * 24} 56 0 0 0 ${FX + 324 - i * 24} ${y}`} fill="none" stroke="#1c5595" strokeWidth={13} opacity={0.75} />)}{Array.from({length: 11}, (_, i) => { const a = -1.25 + i * 0.25; return <path key={i} d={`M${FX + Math.sin(a) * 326} ${VY + Math.cos(a) * 56 + 6}L${FX + Math.sin(a) * 284} 1100`} stroke="#6f9cc4" strokeWidth={3} opacity={0.6} />; })}
          {/* titisan ketika diangkat */}
          {bottom < VY + 150 && Array.from({length: 12}, (_, i) => { const u = (t * 6 + i * 0.29) % 1, yy = Math.min(bottom, VY - 4) + u * u * 180; return yy < VY && bottom < VY ? <path key={i} transform={`translate(${FX - 140 + i * 25} ${yy})`} d="M0 -13C7 -3 8 4 0 9C-8 4 -7 -3 0 -13Z" fill="#bfe0f4" /> : null; })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
