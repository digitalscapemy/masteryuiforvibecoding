import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 (a..b), kekal, 1 -> 0 (c..d). */
const hold = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const CX = 680, CY = 545, R = 400;
// satu sektor 30 darjah (0..30 dari paksi atas), lubang dalam polar [r, sudut 0..1]
const OUTL = [[0, 0], [400, 0], [372, 0.28], [392, 0.5], [318, 0.66], [338, 0.86], [286, 1]];
const HO = [[[70, 0], [112, 0], [92, 0.9]], [[150, 0], [196, 0.34], [150, 0.62], [128, 0.3]], [[222, 0], [262, 0], [246, 0.36]], [[190, 1], [238, 1], [216, 0.62]], [[290, 0.0], [340, 0.0], [318, 0.22]], [[268, 0.52], [292, 0.72], [262, 0.84], [244, 0.66]]];
const PO = ([r, a]: number[], s: number): number[] => { const q = (a * Math.PI) / 6 * s; return [Math.sin(q) * r, -Math.cos(q) * r]; };
const WEDGE = (s: number) => poly(OUTL.map((p) => PO(p, s))) + HO.map((h) => poly(h.map((p) => PO(p, s)))).join('');
const WD = [WEDGE(1), WEDGE(-1)];
export const X0069PaperSnowflake: React.FC = () => {
  const t = useT();

  const o = 1 - hold(t, 0.34, 0.5, 0.56, 0.78), N = 12;
  return (
    <Svg bg="#4f86c6">
      <defs><RG id="b" c={['#86b4e6', '#4f86c6 .55', '#2c5a99']} x={0.36} y={0.45} r={0.85} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{seq(20).map((i) => <path key={`v${i}`} d={`M${i * 100} 0V${H}`} stroke="#fff" strokeWidth={i % 5 ? 1 : 2.5} opacity={0.13} />)}{seq(11).map((i) => <path key={`h${i}`} d={`M0 ${i * 100}H${W}`} stroke="#fff" strokeWidth={i % 5 ? 1 : 2.5} opacity={0.13} />)}
      {rg(12, 34, (r, i) => { const a = r() * TAU, d = 430 + r() * 130, x = i < 20 ? CX + Math.cos(a) * d * 1.1 : 1100 + r() * 760, y = i < 20 ? CY + Math.sin(a) * d * 0.9 : 860 + r() * 190, s = 9 + r() * 17; return <g key={i} transform={`translate(${x} ${y}) rotate(${r() * 360 + 10 * wave(t, 1, r())})`}><path d={poly([[0, -s], [s, s * 0.6], [-s * 0.8, s * 0.5]])} fill="#1f4377" opacity={0.35} transform="translate(4 6)" /><path d={poly([[0, -s], [s, s * 0.6], [-s * 0.8, s * 0.5]])} fill={i % 3 ? '#fff' : '#dbe9fa'} /></g>; })}
      <g transform={`translate(${CX} ${CY}) rotate(${120 * t})`}>
        <g transform={`rotate(${-120 * t}) translate(14 20) rotate(${120 * t})`} opacity={0.22}>{seq(N).map((i) => <path key={i} transform={`rotate(${(Math.floor((i + 1) / 2) * 60) * o})`} d={WD[i % 2]} fill="#10305c" fillRule="evenodd" />)}</g>
        {seq(N).map((i) => { const fo = Math.floor((i + 1) / 2) * 60 * o; return <g key={i} transform={`rotate(${fo})`}><path d={WD[i % 2]} fill={i % 2 ? mix('#dfeaf8', '#ffffff', 0.3) : mix('#f2f7fd', '#ffffff', 0.5)} fillRule="evenodd" /><path d={`M0 0V${-R}`} stroke="#b4cbe8" strokeWidth={2} opacity={0.55} /></g>; })}
      </g>
      {(() => { const c = 10 + 9 * wave(t, 4); return <g transform={`translate(${1440 + 14 * wave(t, 1)} ${560 + 10 * wave(t, 1, 0.25)}) rotate(-64)`}>{[1, -1].map((q) => <g key={q} transform={`rotate(${q * c})`}><path d="M-9 20L-2 -230Q16 -226 13 20Z" fill="#1f4377" opacity={0.3} transform="translate(12 16)" /><path d="M-9 20L-2 -230Q16 -226 13 20Z" fill={q > 0 ? '#eef2f6' : '#c3ccd6'} /><path d="M0 10L-14 90" stroke="#ef6a5a" strokeWidth={24} strokeLinecap="round" /><ellipse cx={-32} cy={142} rx={38} ry={58} fill="none" stroke="#ef6a5a" strokeWidth={21} transform="rotate(16 -32 142)" /></g>)}<circle r={11} fill="#8893a0" /></g>; })()}
    </Svg>
  );
};
