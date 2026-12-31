import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ukiran sepia: mesin pita ticker dalam kubah kaca, roda berputar dan pita bertebuk meluncur keluar. */
const r = mulberry32(19), INK = '#3b2412', CX = 640;
const hatch = (x: number, y: number, w: number, h: number, n: number, seed: number) => { const q = mulberry32(seed); return Array.from({length: n}, (_, i) => `M${x} ${y + (i + 0.5) * h / n + q() * 2}q${w / 2} ${q() * 4 - 2} ${w * (0.55 + q() * 0.45)} 0`).join(''); };
const PAPER = Array.from({length: 240}, () => ({x: r() * W, y: r() * H, w: 3 + r() * 16, a: (r() - 0.5) * 40, o: 0.05 + r() * 0.12}));
// pita: keluar dari mesin, melengkung ke meja dan bergulung
const TP: [number, number][] = (() => { const o: [number, number][] = []; for (let i = 0; i <= 220; i++) { const u = i / 220; if (u < 0.42) { const v = u / 0.42; o.push([CX + 90 + 420 * v + 60 * Math.sin(v * 3.1), 560 - 90 * Math.sin(v * 3.14) + 330 * v ** 2.4]); } else { const v = (u - 0.42) / 0.58; o.push([CX + 510 + v * 860, 890 + 34 * Math.sin(v * TAU * 2.5) * (0.6 + 0.6 * v)]); } } return o; })();
const LEN = (() => { const a = [0]; for (let i = 1; i < TP.length; i++) a.push(a[i - 1] + Math.hypot(TP[i][0] - TP[i - 1][0], TP[i][1] - TP[i - 1][1])); return a; })();
const TL = LEN[LEN.length - 1];
const at = (s: number) => { let i = 1; while (i < LEN.length - 1 && LEN[i] < s) i++; const u = (s - LEN[i - 1]) / (LEN[i] - LEN[i - 1]), A = TP[i - 1], B = TP[i]; return [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u]; };
const HOLE = Array.from({length: 24}, () => [r() > 0.4, r() > 0.55, r() > 0.45]);
const Gear: React.FC<{x: number; y: number; R: number; n: number; a: number}> = ({x, y, R, n, a}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={INK} strokeWidth={4}>
    <path d={'M' + Array.from({length: n * 4}, (_, i) => { const q = (i / (n * 4)) * TAU, R2 = i % 4 < 2 ? R : R - 13; return `${R2 * Math.cos(q)} ${R2 * Math.sin(q)}`; }).join('L') + 'Z'} fill="#c89a58" />
    <circle r={R * 0.68} fill="#e6c78f" /><g strokeWidth={R * 0.12} stroke="#a87436">{[0, 60, 120].map((q) => <path key={q} transform={`rotate(${q})`} d={`M${-R * 0.66} 0H${R * 0.66}`} />)}</g><circle r={R * 0.2} fill="#a87436" />
    {Array.from({length: 18}, (_, i) => <path key={i} transform={`rotate(${i * 20})`} d={`M${R * 0.72} 0H${R * 0.82}`} strokeWidth={2.5} />)}
  </g>
);
export const W016TickerDome: React.FC = () => {
  const t = useT(), off = t * TL * 0 + t * 46 * 48, tape = 'M' + TP.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L');
  const n = Math.floor(TL / 46);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 45% 45%, #f6e8c8 0%, #ead5a8 60%, #cfae78 100%)'}}>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="w16b" x1="0" x2="1"><stop offset="0" stopColor="#7a4c20" /><stop offset=".3" stopColor="#d8ae6a" /><stop offset=".6" stopColor="#a87436" /><stop offset="1" stopColor="#5b3514" /></linearGradient>
          <linearGradient id="w16w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8b5a30" /><stop offset="1" stopColor="#54301a" /></linearGradient>
          <linearGradient id="w16g" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity=".6" /><stop offset=".25" stopColor="#fff" stopOpacity=".08" /><stop offset=".8" stopColor="#fff" stopOpacity=".05" /><stop offset="1" stopColor="#fff" stopOpacity=".4" /></linearGradient>
        </defs>
        {PAPER.map((p, i) => <path key={i} d={`M${p.x} ${p.y}l${p.w} ${p.a * 0.1}`} stroke={INK} strokeWidth={1.6} opacity={p.o} />)}
        <path d="M0 880H1920V1080H0Z" fill="url(#w16w)" /><path d={hatch(0, 884, 1920, 190, 22, 3)} stroke="#2b1608" strokeWidth={3} fill="none" opacity={0.55} /><path d="M0 880H1920" stroke={INK} strokeWidth={6} />
        <ellipse cx={CX} cy={946} rx={400} ry={36} fill="#2b1608" opacity={0.5} />
        <path d={`M${CX - 330} 850h660l26 60a14 14 0 0 1 -14 22h-684a14 14 0 0 1 -14 -22Z`} fill="url(#w16w)" stroke={INK} strokeWidth={6} /><path d={hatch(CX - 330, 862, 660, 60, 8, 5)} stroke="#2b1608" strokeWidth={3} fill="none" opacity={0.6} /><ellipse cx={CX} cy={850} rx={330} ry={42} fill="#9b6a3a" stroke={INK} strokeWidth={5} />
        <rect x={CX - 170} y={810} width={340} height={36} rx={8} fill="url(#w16b)" stroke={INK} strokeWidth={5} />
        {[-140, 140].map((x) => <g key={x}><rect x={CX + x - 13} y={420} width={26} height={394} fill="url(#w16b)" stroke={INK} strokeWidth={5} /><circle cx={CX + x} cy={410} r={20} fill="url(#w16b)" stroke={INK} strokeWidth={5} /></g>)}
        <rect x={CX - 164} y={500} width={328} height={22} fill="url(#w16b)" stroke={INK} strokeWidth={5} />
        <Gear x={CX - 62} y={690} R={104} n={24} a={t * 360} /><Gear x={CX + 78} y={634} R={52} n={12} a={-t * 720 + 9} /><Gear x={CX + 72} y={752} R={62} n={14} a={-t * 360 * 24 / 14 * 14 / 24 * 2} />
        <g transform={`rotate(${t * 720} ${CX - 60} 566)`}><circle cx={CX - 60} cy={566} r={46} fill="#f3e2bd" stroke={INK} strokeWidth={5} />{Array.from({length: 16}, (_, i) => <rect key={i} x={CX - 65} y={522} width={10} height={14} fill={INK} transform={`rotate(${i * 22.5} ${CX - 60} 566)`} />)}</g>
        <g transform={`translate(0 ${-10 * Math.abs(wave(t, 24))})`}><path d={`M${CX + 40} 470h70v44l-35 26l-35 -26Z`} fill="url(#w16b)" stroke={INK} strokeWidth={5} /></g>
        <path d={tape} stroke="#2b1608" strokeWidth={62} fill="none" opacity={0.22} transform="translate(8 22)" /><path d={tape} stroke={INK} strokeWidth={60} fill="none" strokeLinejoin="round" /><path d={tape} stroke="#fbf1d8" strokeWidth={51} fill="none" strokeLinejoin="round" />
        {Array.from({length: n}, (_, i) => { const s = i * 46 + (off % 46), id = (((i - Math.floor(off / 46)) % 24) + 24) % 24; if (s > TL - 4) return null; const [x, y] = at(s), [x2, y2] = at(Math.min(TL, s + 3)), a = Math.atan2(y2 - y, x2 - x) * 57.3; return <g key={i} transform={`translate(${x} ${y}) rotate(${a})`} fill={INK}>{HOLE[id].map((h, k) => h && <circle key={k} cy={-13 + k * 13} r={4.6} />)}<rect x={16} y={-20 + (id % 5) * 7} width={9} height={8} fill="#a3271c" /></g>; })}
        <path d={`M${CX - 292} 850V430A292 292 0 0 1 ${CX + 292} 430V850`} fill="url(#w16g)" stroke={INK} strokeWidth={6} /><path d={`M${CX - 250} 800V440A252 252 0 0 1 ${CX - 120} 218`} fill="none" stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.75} /><path d={`M${CX + 262} 790V460`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.55} />
        <circle cx={CX} cy={118} r={24} fill="url(#w16b)" stroke={INK} strokeWidth={5} />
      </svg>
    </AbsoluteFill>
  );
};
