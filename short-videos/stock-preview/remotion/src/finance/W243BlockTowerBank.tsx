import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Menara blok kayu di atas meja dengan bank mini di puncak: blok ditarik keluar dan menara bergoyang. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b), k = Math.max(0, Math.min(1, u)); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')})`; };
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const N = 13, BHT = 46, W3 = 330;
const CL = many(7, N * 3, (r) => ({c: mix('#d9a566', '#f3d3a0', r()), g: r(), s: r()}));
const PULL = [{l: 9, s: 1, a: 0.05}, {l: 6, s: -1, a: 0.15}, {l: 3, s: 1, a: 0.25}, {l: 7, s: 1, a: 0.35}];

export const W243BlockTowerBank: React.FC = () => {
  const t = useT();
  const pl = PULL.map((p) => ss(p.a, p.a + 0.09, t) - ss(0.7 + p.a * 0.35, 0.8 + p.a * 0.35, t)), dg = pl.reduce((a, b) => a + b, 0) / 4, lean = (wave(t, 4) * 0.85 + wave(t, 7) * 0.4) * (0.2 + dg * 1.5);
  const cx = 1240, by = 900;
  const Lv = ({i}: {i: number}) => { const y = by - (i + 1) * BHT, k = i / N, dx = Math.sin(lean * 0.0174 * 2.2 * k * 2) * i * BHT * 0.5, r = lean * k * 1.3, pi = PULL.findIndex((p) => p.l === i), front = i % 2 === 0;
    return <g transform={`translate(${cx + dx} ${y + BHT / 2}) rotate(${r})`}>
      {front ? [0, 1, 2].map((q) => { const c = CL[i * 3 + q], x = -W3 / 2 + q * W3 / 3, gone = pi >= 0 && q === 1 ? pl[pi] : 0; return <g key={q}><rect x={x} y={-BHT / 2} width={W3 / 3} height={BHT} fill="#2a1a10" /><g transform={`translate(${W3 / 6 + x} 0) scale(${1 + gone * 0.5})`} opacity={1 - ss(0.7, 1, gone)}><rect x={-W3 / 6 + 1.5} y={-BHT / 2 + 1.5} width={W3 / 3 - 3} height={BHT - 3} rx={5} fill={c.c} /><path d={`M${-30 + c.s * 10} 0a26 14 0 1 1 1 1M-14 0a10 6 0 1 1 1 1`} stroke="#a9743c" strokeWidth={2.4} fill="none" opacity={0.7} /></g></g>; })
        : (() => { const c = CL[i * 3], p = pi >= 0 ? PULL[pi] : null, o = pi >= 0 ? pl[pi] : 0; return <g><rect x={-W3 / 2 + 4} y={-BHT / 2} width={W3 - 8} height={BHT} fill={o > 0 ? mix('#c08a4c', '#5a3a1e', o) : '#c08a4c'} /><g transform={`translate(${p ? p.s * o * 420 : 0} ${o * o * 4})`} opacity={1 - ss(0.86, 1, o)}><rect x={-W3 / 2 + 1} y={-BHT / 2 + 1.5} width={W3 - 2} height={BHT - 3} rx={5} fill={c.c} /><rect x={-W3 / 2 + 1} y={-BHT / 2 + 1.5} width={W3 - 2} height={9} rx={4} fill="#fff" opacity={0.3} /><path d={`M${-W3 / 2 + 12} ${-4 + c.g * 6}q${W3 / 3} ${-8 + c.g * 12} ${W3 - 26} 2M${-W3 / 2 + 12} ${8 + c.g * 4}q${W3 / 3} 6 ${W3 - 26} -2`} stroke="#a9743c" strokeWidth={2.4} fill="none" opacity={0.6} /></g></g>; })()}
    </g>; };
  return (
    <AbsoluteFill style={{background: '#7fb4d9'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('bg', 1, '#5f9fd0', '#a9d3e9')}{L('tb', 1, '#e3b47a', '#b57f45')}{G('sd', '#3a2410 0 .55', '#3a2410 1 0')}{L('rf', 1, '#4a8fd6', '#1f5fa8')}
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={1240} cy={420} r={520} fill="#fff" opacity={0.16} /><circle cx={1240} cy={420} r={360} fill="#fff" opacity={0.14} />
        <rect y={880} width={W} height={200} fill="url(#tb)" /><rect y={880} width={W} height={10} fill="#f6d9a8" />{seq(7).map((i) => <path key={i} d={`M-20 ${912 + i * 26}Q${500 + i * 90} ${904 + i * 28} 1940 ${914 + i * 25}`} stroke="#8a5a2a" strokeWidth={3} fill="none" opacity={0.3} />)}
        <ellipse cx={1270} cy={908} rx={330} ry={30} fill="url(#sd)" />
        {seq(N).map((i) => <Lv key={i} i={i} />)}
        {(() => { const dx = Math.sin(lean * 0.0174 * 2.2 * 2) * N * BHT * 0.5; return <g transform={`translate(${cx + dx} ${by - N * BHT}) rotate(${lean * 1.3})`}><rect x={-140} y={-18} width={280} height={18} rx={4} fill="#f3e6d0" /><rect x={-126} y={-34} width={252} height={18} rx={4} fill="#dcc6a4" /><rect x={-108} y={-120} width={216} height={88} fill="#2f5f8f" />{[-114, -60, -16, 28, 82].map((x) => <rect key={x} x={x} y={-122} width={32} height={90} rx={7} fill="#fff6e6" />)}<rect x={-128} y={-144} width={256} height={26} rx={5} fill="#f3e6d0" /><path d="M-140 -144L0 -212L140 -144Z" fill="url(#rf)" stroke="#1f5fa8" strokeWidth={5} strokeLinejoin="round" /><circle cy={-168} r={13} fill="#ffd45a" /></g>; })()}
        {[[230, -8], [420, 14], [330, 0]].map(([x, a], i) => <g key={i} transform={`translate(${x} ${i === 2 ? 858 : 904 + i * 22}) rotate(${a})`}><rect x={-120} y={-22} width={240} height={46} rx={6} fill="#5a3a1e" opacity={0.3} transform="translate(8 10)" /><rect x={-120} y={-22} width={240} height={46} rx={6} fill={CL[i].c} /><path d="M-106 -4q80 -10 212 2M-106 10q90 8 212 -2" stroke="#a9743c" strokeWidth={2.4} fill="none" opacity={0.6} /></g>)}
        {seq(4).map((i) => { const u = fr(t * 2 + i / 4), s = lean > 0 ? 1 : -1; return <path key={i} d={`M${cx + s * (210 + i * 24)} ${360 + i * 70}q${s * 26} -30 0 -64`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={Math.sin(u * Math.PI) * dg * 0.7} />; })}
      </svg>
    </AbsoluteFill>
  );
};
