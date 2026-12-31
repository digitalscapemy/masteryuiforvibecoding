import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan rentas: lapisan sejarah log ditebuk gerudi teras; sampel teras terpapar di sebelah kanan. */
const r0 = mulberry32(23), TOPY = 300;
const LY = [{y: 0, c: '#5f7f4a', d: '#46633a'}, {y: 92, c: '#c98a4e', d: '#a86c36'}, {y: 212, c: '#a4583a', d: '#83402a'}, {y: 350, c: '#e0b878', d: '#c0945a'}, {y: 470, c: '#3f6b60', d: '#2c5048'}, {y: 610, c: '#7a3f34', d: '#5b2c26'}, {y: 726, c: '#2f2a2e', d: '#1d1a1e'}];
const edge = (i: number, x: number) => TOPY + LY[i].y + (i ? 16 * Math.sin(x / 210 + i * 1.9) + 9 * Math.sin(x / 83 + i * 3.3) : 8 * Math.sin(x / 260));
const path = (i: number) => { let d = `M-10 ${edge(i, -10)}`; for (let x = 30; x <= 1960; x += 40) d += `L${x} ${edge(i, x).toFixed(1)}`; return d + 'V1100H-10Z'; };
const GLY = LY.slice(1).flatMap((l, i) => Array.from({length: 15}, () => { const x = r0() * W, h = (LY[i + 2]?.y ?? 830) - l.y; return {x, y: edge(i + 1, x) + 40 + r0() * (h - 74), k: Math.floor(r0() * 4), a: (r0() - 0.5) * 24, i: i + 1, w: 40 + r0() * 70}; })).reduce<{x: number; y: number; k: number; a: number; i: number; w: number}[]>((o, g) => (o.some((q) => Math.hypot((q.x - g.x) * 0.8, q.y - g.y) < 92) ? o : [...o, g]), []);
const Gl: React.FC<{k: number; w: number; c: string}> = ({k, w, c}) => k === 0 ? <><rect x={-w / 2} y={-14} width={w} height={9} rx={4} fill={c} /><rect x={-w / 2} y={3} width={w * 0.66} height={9} rx={4} fill={c} /></> : k === 1 ? <>{[0, 1, 2, 3].map((i) => <rect key={i} x={-28 + i * 15} y={14 - [20, 34, 14, 28][i]} width={10} height={[20, 34, 14, 28][i]} fill={c} />)}</> : k === 2 ? <path d="M-20 -24H10L22 -12V24H-20Z M-10 -4H10M-10 8H10" fill="none" stroke={c} strokeWidth={6} /> : <>{[-24, 0, 24].map((x, i) => <circle key={x} cx={x} cy={i === 1 ? -10 : 8} r={7} fill={c} />)}<path d="M-24 8L0 -10L24 8" stroke={c} strokeWidth={5} fill="none" /></>;
const DX = 1010;
export const Y429LogStrata: React.FC = () => {
  const t = (useT() + 0.42) % 1, dep = 0.5 - 0.5 * Math.cos(TAU * t), tip = TOPY + 60 + 610 * dep, spin = t * 14;
  const cy0 = 190, ch = 700, shown = ch * dep;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#f3e6cb'}}>
      <defs>
        <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f8efd9" /><stop offset="1" stopColor="#efd3a2" /></linearGradient>
        <linearGradient id="st" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4a565a" /><stop offset="0.35" stopColor="#f0f3f1" /><stop offset="0.6" stopColor="#9aa6a8" /><stop offset="1" stopColor="#38454a" /></linearGradient>
        <linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1d3a38" stopOpacity="0.45" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.5" /><stop offset="0.4" stopColor="#fff" stopOpacity="0.05" /><stop offset="1" stopColor="#1d3a38" stopOpacity="0.45" /></linearGradient>
        <clipPath id="core"><rect x={1500} y={cy0 + ch - shown} width={150} height={shown + 2} /></clipPath><clipPath id="hole"><rect x={DX - 62} y={TOPY} width={124} height={tip - TOPY} /></clipPath>
        <radialGradient id="hot"><stop offset="0" stopColor="#ffd76a" stopOpacity="0.9" /><stop offset="1" stopColor="#ff8a3a" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#sk)" /><circle cx={330} cy={150} r={64} fill="#f0a94e" opacity={0.8} />
      <path d="M0 262C200 190 380 240 560 256S900 200 1200 250S1700 200 1920 236V330H0Z" fill="#c9cf9c" />
      {LY.map((l, i) => <g key={i}><path d={path(i)} fill={l.c} /><path d={path(i)} fill="none" stroke={l.d} strokeWidth={7} />{i > 0 && Array.from({length: 26}, (_, k) => { const x = (k * 157 + i * 61) % 1920, y = edge(i, x) + 22 + ((k * 53) % 90); return <path key={k} d={`M${x} ${y}l${26 + (k % 4) * 12} ${(k % 3) - 1}`} stroke={l.d} strokeWidth={5} strokeLinecap="round" opacity={0.5} />; })}</g>)}
      {GLY.map((g, i) => Math.abs(g.x - DX) > 120 && !(g.x > 1410 && g.x < 1740) && <g key={i} transform={`translate(${g.x} ${g.y}) rotate(${g.a + 3 * wave(t, 1, i * 0.1)})`}><Gl k={g.k} w={g.w} c={g.i === 5 && i % 5 === 0 ? '#ff8a5a' : '#fff1d4'} /></g>)}
      {GLY.map((g, i) => Math.abs(g.x - DX) > 120 && !(g.x > 1410 && g.x < 1740) && g.i === 5 && i % 5 === 0 && <circle key={i} cx={g.x} cy={g.y} r={90} fill="url(#hot)" opacity={0.4 + 0.3 * wave(t, 3, i * 0.2)} />)}
      {/* lubang */}
      <rect x={DX - 62} y={TOPY - 4} width={124} height={tip - TOPY + 4} fill="#1a1316" /><path d={`M${DX - 62} ${tip}L${DX} ${tip + 64}L${DX + 62} ${tip}Z`} fill="#1a1316" />
      <g>
        <rect x={DX - 17} y={60} width={34} height={tip - 50} fill="url(#st)" />
        <g clipPath="url(#hole)">{Array.from({length: 14}, (_, i) => { const y = tip - 20 - i * 56 + ((spin % 1) * 56) - 56; return <path key={i} d={`M${DX - 56} ${y + 34}Q${DX} ${y + 52} ${DX + 56} ${y}V${y + 15}Q${DX} ${y + 70} ${DX - 56} ${y + 52}Z`} fill="url(#st)" stroke="#2a3438" strokeWidth={2.5} />; })}</g>
        <path d={`M${DX - 58} ${tip - 14}H${DX + 58}L${DX + 40} ${tip + 24}L${DX} ${tip + 62}L${DX - 40} ${tip + 24}Z`} fill="#d9922f" /><path d={`M${DX - 58} ${tip - 14}H${DX + 58}L${DX + 40} ${tip + 24}H${DX - 40}Z`} fill="#ffd078" />{[0, 1, 2].map((i) => { const x = DX - 40 + (((spin + i / 3) % 1) * 80); return <path key={i} d={`M${x} ${tip + 22}L${DX} ${tip + 60}`} stroke="#8a5512" strokeWidth={6} />; })}
        {Array.from({length: 18}, (_, i) => { const e = (t * 9 + i / 18) % 1, s = i % 2 ? 1 : -1; return <rect key={i} x={DX + s * (66 + 60 * e)} y={TOPY - 6 - 130 * Math.sin(Math.PI * e)} width={13 * (1 - e * 0.5)} height={13 * (1 - e * 0.5)} fill={LY[1 + (i % 5)].c} transform={`rotate(${e * 200} ${DX + s * (66 + 60 * e)} ${TOPY - 130 * Math.sin(Math.PI * e)})`} />; })}
      </g>
      {/* menara gerudi */}
      <path d={`M${DX - 150} ${TOPY + 6}L${DX - 46} -20H${DX + 46}L${DX + 150} ${TOPY + 6}`} stroke="#24433f" strokeWidth={17} fill="none" />{[70, 150, 230].map((y) => { const q = 46 + ((y + 20) / (TOPY + 26)) * 104, q2 = 46 + ((y + 100) / (TOPY + 26)) * 104; return <path key={y} d={`M${DX - q} ${y}H${DX + q}L${DX - Math.min(150, q2)} ${Math.min(TOPY, y + 80)}`} stroke="#24433f" strokeWidth={8} fill="none" />; })}
      <rect x={DX - 60} y={84} width={120} height={78} rx={12} fill="#d8562e" stroke="#24433f" strokeWidth={7} /><circle cx={DX - 24} cy={122} r={15} fill="#f8efd9" /><path d={`M${DX - 24} 122l${11 * Math.cos(TAU * 6 * t)} ${11 * Math.sin(TAU * 6 * t)}`} stroke="#24433f" strokeWidth={5} /><circle cx={DX + 26} cy={122} r={10} fill={wave(t, 6) > 0 ? '#8fe6a4' : '#24433f'} />
      <rect x={DX - 176} y={TOPY - 14} width={110} height={26} rx={5} fill="#24433f" /><rect x={DX + 66} y={TOPY - 14} width={110} height={26} rx={5} fill="#24433f" />
      {/* tiub sampel teras */}
      <rect x={1476} y={150} width={198} height={790} rx={34} fill="#152523" opacity={0.28} transform="translate(18 20)" /><rect x={1470} y={140} width={210} height={800} rx={36} fill="#24433f" /><rect x={1494} y={176} width={162} height={728} rx={18} fill="#152523" />
      <g clipPath="url(#core)">{LY.slice(1).map((l, i) => { const a = cy0 + ((l.y - 60) / 690) * ch, b = cy0 + (((LY[i + 2]?.y ?? 800) - 60) / 690) * ch, off = ch - shown; return <g key={i} transform={`translate(0 ${off})`}><rect x={1500} y={Math.max(cy0, a)} width={150} height={b - a + 2} fill={l.c} /><path d={`M1500 ${b}q38 -12 75 0t75 0`} stroke={l.d} strokeWidth={7} fill="none" /><g transform={`translate(1575 ${(Math.max(cy0, a) + b) / 2})`}><Gl k={[0, 1, 2, 3, 0, 2][i]} w={90} c={i === 4 ? '#ffb08a' : '#fff1d4'} /></g></g>; })}</g>
      <rect x={1494} y={176} width={162} height={728} rx={18} fill="url(#gl)" />
      {Array.from({length: 13}, (_, i) => <path key={i} d={`M1696 ${200 + i * 56}h${i % 4 ? 22 : 40}`} stroke={cy0 + ch - shown < 206 + i * 56 ? '#d8562e' : '#f8efd9'} strokeWidth={7} strokeLinecap="round" />)}
    </svg>
  );
};
