import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bordir pada linen: syiling bersulam benang emas dalam gelung kayu; jarum menarik benang mengelilingi gelang sehingga jahitan terurai, kemudian dijahit semula. */
const r = mulberry32(196), CX = 680, CY = 540;
const RG = [{R: 292, n: 84, l: 40, c: ['#c98a24', '#e0a63a']}, {R: 246, n: 78, l: 44, c: ['#f0c254', '#e6b23e']}, {R: 200, n: 66, l: 42, c: ['#f7d47a', '#efc458']}];
const ST: {x: number; y: number; a: number; l: number; c: string; o: number}[] = []; let N0 = 0;
RG.forEach((g) => { for (let i = 0; i < g.n; i++) { const a = (i / g.n) * TAU - Math.PI / 2; ST.push({x: g.R * Math.cos(a), y: g.R * Math.sin(a), a: (a * 180) / Math.PI + 12, l: g.l, c: g.c[i % 2], o: N0++}); } });
const FILL = (() => { const o: any[] = []; for (let y = -150; y <= 150; y += 11) { const w = Math.sqrt(160 * 160 - y * y); for (let x = -w; x < w; x += 34) o.push({x: x + (Math.floor(y / 11) % 2) * 17, y, c: ['#d9463a', '#c93a30', '#e2574a'][Math.floor(r() * 3)]}); } return o.filter((q) => Math.hypot(q.x, q.y) < 158); })();
const inA = (x: number, y: number) => (y > -96 && y < 20 && Math.abs(x) < 34) || (y >= 20 && y < 112 && Math.abs(x) < (112 - y) * 0.98);
const WV = Array.from({length: 130}, () => ({x: r() * W, y: r() * H, l: 24 + r() * 90}));
export const W096StitchedCoin: React.FC = () => {
  const t = useT(), T = ST.length, e = 0.5 - 0.5 * Math.cos(TAU * t), k = e * (T * 0.62), cur = Math.floor(k), f = k - cur, s0 = ST[Math.min(T - 1, cur)], pull = 0.5 + 0.5 * wave(t, 12);
  const nx = 320 + 130 * pull + 40 * wave(t, 1), ny = -300 - 110 * pull + 40 * wave(t, 1, 0.25), th = `M${s0.x} ${s0.y}Q${(s0.x + nx) / 2 + 60 * (1 - pull)} ${(s0.y + ny) / 2 + 130 * (1 - pull)} ${nx} ${ny}`;
  const loose = Array.from({length: 240}, (_, i) => { const u = i / 239, a = u * (2 + 5 * e) * TAU; return `${(nx + 30 + u * 300 + (60 + 60 * e) * Math.sin(a) * Math.min(1, u * 4)).toFixed(1)} ${(ny + 60 + u * u * 560 + (34 + 40 * e) * Math.cos(a) * Math.min(1, u * 4) + 12 * wave(t, 2, -u)).toFixed(1)}`; }).join('L');
  return (
    <AbsoluteFill style={{background: '#e9dfca'}}>
      <svg width={W} height={H}>
        <defs>
          <pattern id="w96l" width={12} height={12} patternUnits="userSpaceOnUse"><rect width={12} height={12} fill="#efe6d3" /><path d="M0 3H6M6 9H12" stroke="#d3c5a6" strokeWidth={4} /><path d="M3 6V12M9 0V6" stroke="#fbf5e8" strokeWidth={4} /></pattern>
          <linearGradient id="w96w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e2b67c" /><stop offset=".5" stopColor="#c08a4c" /><stop offset="1" stopColor="#8f5f2c" /></linearGradient>
          <radialGradient id="w96s"><stop offset=".84" stopColor="#5a4526" stopOpacity=".6" /><stop offset="1" stopColor="#5a4526" stopOpacity="0" /></radialGradient>
          <linearGradient id="w96n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset=".5" stopColor="#b9c2cb" /><stop offset="1" stopColor="#6d7883" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#w96l)" />{WV.map((q, i) => <path key={i} d={`M${q.x} ${q.y}h${q.l}`} stroke={i % 2 ? '#c9b993' : '#fffaf0'} strokeWidth={4} opacity={0.5} />)}
        <circle cx={CX + 16} cy={CY + 26} r={492} fill="url(#w96s)" /><circle cx={CX} cy={CY} r={446} fill="url(#w96l)" /><circle cx={CX} cy={CY} r={446} fill="none" stroke="#8f5f2c" strokeWidth={42} /><circle cx={CX - 2} cy={CY - 3} r={446} fill="none" stroke="url(#w96w)" strokeWidth={34} /><circle cx={CX - 3} cy={CY - 5} r={454} fill="none" stroke="#f6dcb0" strokeWidth={5} opacity={0.7} /><circle cx={CX} cy={CY} r={421} fill="none" stroke="#5a4526" strokeWidth={6} opacity={0.35} />
        <g transform={`translate(${CX} ${CY - 474})`}><rect x={-46} y={-20} width={92} height={42} rx={10} fill="#d9a83e" stroke="#8a5f14" strokeWidth={5} /><path d="M-22 -14v30M0 -14v30M22 -14v30" stroke="#8a5f14" strokeWidth={5} /></g>
        <g transform={`translate(${CX} ${CY})`}>
          <circle r={318} fill="none" stroke="#b9a67c" strokeWidth={3} strokeDasharray="7 9" /><circle r={176} fill="none" stroke="#b9a67c" strokeWidth={3} strokeDasharray="7 9" />
          {FILL.map((q, i) => { const a = inA(q.x + 14, q.y); return <g key={i}><path d={`M${q.x} ${q.y + 2.5}h29`} stroke="#6f1712" strokeWidth={10} strokeLinecap="round" opacity={0.4} /><path d={`M${q.x} ${q.y}h29`} stroke={a ? '#fff1d2' : q.c} strokeWidth={9} strokeLinecap="round" /><path d={`M${q.x + 3} ${q.y - 2}h20`} stroke="#fff" strokeWidth={2} strokeLinecap="round" opacity={0.35} /></g>; })}
          {ST.map((s) => { const g = s.o < cur ? 0 : s.o === cur ? 1 - f : 1; return g > 0.02 ? <g key={s.o} transform={`translate(${s.x} ${s.y}) rotate(${s.a})`}><path d={`M${-s.l / 2} 3h${s.l * g}`} stroke="#6b420c" strokeWidth={15} strokeLinecap="round" opacity={0.45} /><path d={`M${-s.l / 2} 0h${s.l * g}`} stroke={s.c} strokeWidth={13} strokeLinecap="round" /><path d={`M${-s.l / 2 + 5} -3h${Math.max(0, s.l * g - 13)}`} stroke="#fff6cf" strokeWidth={3} strokeLinecap="round" opacity={0.75} /></g> : <g key={s.o} transform={`translate(${s.x} ${s.y}) rotate(${s.a})`}><circle cx={-s.l / 2} r={3.4} fill="#8a744a" /><circle cx={s.l / 2} r={3.4} fill="#8a744a" /></g>; })}
          <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={th} stroke="#6b420c" strokeWidth={10} opacity={0.35} transform="translate(8 13)" /><path d={`M${nx} ${ny}L${loose}`} stroke="#6b420c" strokeWidth={10} opacity={0.3} transform="translate(8 13)" /><path d={`M${nx} ${ny}L${loose}`} stroke="#c98a24" strokeWidth={9} /><path d={`M${nx} ${ny}L${loose}`} stroke="#f7d47a" strokeWidth={4} strokeDasharray="10 7" /><path d={th} stroke="#c98a24" strokeWidth={9} /><path d={th} stroke="#f7d47a" strokeWidth={4} strokeDasharray="10 7" /></g>
          <g transform={`translate(${nx} ${ny}) rotate(${-46 + 10 * wave(t, 12, 0.2)})`}><path d="M-26 -11Q-40 0 -26 11L214 3L232 0L214 -3Z" fill="#5a4526" opacity={0.3} transform="translate(6 16)" /><path d="M-26 -11Q-40 0 -26 11L214 3L232 0L214 -3Z" fill="url(#w96n)" /><ellipse cx={-8} rx={15} ry={4.6} fill="#5d6670" /></g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
