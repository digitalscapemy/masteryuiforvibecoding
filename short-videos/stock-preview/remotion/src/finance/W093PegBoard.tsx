import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Mainan kayu: syiling dilepaskan di atas papan paku, melantun kiri kanan pada setiap paku dan jatuh ke petak; kebanyakan masuk petak merah. */
const CX = 1220, DX = 92, DY = 82, Y0 = 232, ROW = 8, r = mulberry32(193);
const PATH = Array.from({length: 14}, (_, i) => { let k = 0; const s = Array.from({length: ROW}, () => { const d = r() > 0.5 ? 1 : -1; k += d; return d; }); return {s, p: i / 14, end: k}; });
const GR = Array.from({length: 80}, () => ({x: r() * W, y: r() * H, l: 200 + r() * 700, w: 2 + r() * 6, o: 0.06 + r() * 0.14}));
const pos = (P: any, u: number) => { // u 0..1: masuk, ROW lantunan, jatuh ke petak
  const T = u * (ROW + 2.6); if (T < 1) return [CX, 70 + (Y0 - 34 - 70) * T * T, T * 60, -1];
  const n = Math.floor(T - 1), f = T - 1 - n; let x = CX; for (let i = 0; i < Math.min(n, ROW); i++) x += P.s[i] * DX / 2; if (n < ROW) { const y = Y0 - 34 + n * DY; return [x + P.s[n] * (DX / 2) * f, y - 62 * f * (1 - f) * 2 + DY * f * f, 60 + 130 * (n + f) * P.s[n], n]; }
  const y0 = Y0 - 34 + ROW * DY, g = Math.min(1, (T - 1 - ROW) / 0.7); return [x, y0 + (968 - y0 - 34) * g * g, 200, ROW]; };
export const W093PegBoard: React.FC = () => {
  const t = useT();
  const cs = PATH.map((P, i) => { const u = (t * 2 + P.p) % 1; return {q: pos(P, u), u, i, P}; });
  const hit = (row: number, k: number) => cs.reduce((a, c) => { const T = c.u * (ROW + 2.6) - 1, n = Math.round(T); if (n !== row || n >= ROW) return a; let x = 0; for (let i = 0; i < n; i++) x += c.P.s[i]; return x === k ? Math.max(a, Math.exp(-(((T - n) / 0.16) ** 2))) : a; }, 0);
  return (
    <AbsoluteFill style={{background: '#d9b384'}}>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="w93b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f5deb6" /><stop offset="1" stopColor="#dcb17c" /></linearGradient><linearGradient id="w93f" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c8854a" /><stop offset=".5" stopColor="#b06f38" /><stop offset="1" stopColor="#8a5228" /></linearGradient>
          <radialGradient id="w93p" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#fff" /><stop offset=".4" stopColor="#e4e0d8" /><stop offset="1" stopColor="#8f8678" /></radialGradient><linearGradient id="w93c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0b0" /><stop offset=".5" stopColor="#f2bd42" /><stop offset="1" stopColor="#b8781c" /></linearGradient>
          <linearGradient id="w93w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ecd2a8" /><stop offset="1" stopColor="#c99a66" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#w93w)" />{GR.map((g, i) => <path key={i} d={`M${g.x - 300} ${g.y}q${g.l / 2} ${10 * Math.sin(i)} ${g.l} 0`} stroke="#a5713f" strokeWidth={g.w} opacity={g.o} fill="none" />)}
        <rect x={CX - 480} y={20} width={990} height={1050} rx={40} fill="#6b3f1c" opacity={0.35} transform="translate(14 20)" /><rect x={CX - 490} y={14} width={980} height={1050} rx={40} fill="url(#w93f)" /><rect x={CX - 442} y={62} width={884} height={954} rx={18} fill="url(#w93b)" /><rect x={CX - 442} y={62} width={884} height={26} rx={12} fill="#6b3f1c" opacity={0.22} /><rect x={CX - 442} y={62} width={22} height={954} fill="#6b3f1c" opacity={0.18} />
        {Array.from({length: 7}, (_, i) => <path key={i} d={`M${CX - 420} ${160 + i * 130}q420 ${26 * Math.sin(i * 2)} 850 0`} stroke="#c99a66" strokeWidth={4} fill="none" opacity={0.6} />)}
        {Array.from({length: 9}, (_, i) => { const x = CX + (i - 4) * DX, red = Math.abs(i - 4) < 3; return <g key={i}><rect x={x - DX / 2 + 7} y={888} width={DX - 14} height={128} fill={red ? '#d9463a' : '#3f8f6a'} opacity={0.85} /><path d={red ? `M${x} 1000l-22 -26h12v-34h20v34h12Z` : `M${x} 940l22 26h-12v34h-20v-34h-12Z`} fill="#fff2dc" opacity={0.9} /></g>; })}
        {Array.from({length: 10}, (_, i) => { const x = CX + (i - 4.5) * DX; return <g key={i}><rect x={x - 3} y={866} width={18} height={156} rx={6} fill="#6b3f1c" opacity={0.35} /><rect x={x - 8} y={860} width={16} height={156} rx={7} fill="url(#w93f)" /></g>; })}
        {Array.from({length: ROW}, (_, n) => Array.from({length: n + 1}, (_, j) => { const k = -n + 2 * j, x = CX + k * DX / 2, y = Y0 + n * DY, h = hit(n, k); return <g key={`${n}-${j}`}><ellipse cx={x + 9} cy={y + 12} rx={15} ry={13} fill="#6b3f1c" opacity={0.35} /><circle cx={x} cy={y} r={13 + 5 * h} fill={h > 0.3 ? '#ffd76a' : 'url(#w93p)'} /><circle cx={x} cy={y} r={20 + 26 * h} fill="none" stroke="#d9463a" strokeWidth={5} opacity={h * 0.8} /></g>; }))}
        {[-1, 1].map((d) => Array.from({length: ROW}, (_, n) => { const x = CX + d * ((n + 2) * DX / 2), y = Y0 + n * DY; return x > CX - 420 && x < CX + 420 && <g key={`${d}${n}`}><ellipse cx={x + 9} cy={y + 12} rx={12} ry={10} fill="#6b3f1c" opacity={0.25} /><circle cx={x} cy={y} r={10} fill="#c8854a" /></g>; }))}
        <path d={`M${CX - 100} 66H${CX + 100}L${CX + 46} 150H${CX - 46}Z`} fill="#d9463a" /><path d={`M${CX - 78} 76H${CX + 40}`} stroke="#ff9a86" strokeWidth={8} strokeLinecap="round" />
        {cs.map((c) => { const [x, y, a] = c.q, e = c.u > 0.93 ? (1 - c.u) / 0.07 : 1; return <g key={c.i} opacity={e}><circle cx={x + 11} cy={y + 15} r={29} fill="#6b3f1c" opacity={0.3} /><g transform={`translate(${x} ${y}) rotate(${a})`}><circle r={30} fill="#9a6014" cy={3} /><circle r={30} fill="url(#w93c)" /><circle r={20} fill="none" stroke="#b8781c" strokeWidth={4} /><path d="M-8 -8H8V8H-8Z" fill="#b8781c" /></g></g>; })}
        <g transform={`translate(330 830) rotate(${6 * wave(t, 1)})`}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${i * 14 - 14} ${-i * 34})`}><path d="M-86 0V24A86 26 0 0 0 86 24V0Z" fill="#a86c18" /><ellipse rx={86} ry={26} fill="url(#w93c)" /><ellipse rx={60} ry={17} fill="none" stroke="#b8781c" strokeWidth={6} /></g>)}</g>
      </svg>
    </AbsoluteFill>
  );
};
