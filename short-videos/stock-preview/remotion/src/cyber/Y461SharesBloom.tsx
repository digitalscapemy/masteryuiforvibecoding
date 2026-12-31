import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gouache: bunga rahsia. Lima kelopak (pecahan) terbang keluar bawa kepingan corak, kemudian bercantum dan terasnya menyala. */
const sm = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); }, CX = 1220, CY = 450, r0 = mulberry32(12);
const DAB = Array.from({length: 190}, () => ({x: r0() * W, y: r0() * 760, l: 50 + r0() * 170, h: 7 + r0() * 18, c: ['#fff3c2', '#cfe6d6', '#8fc4c0', '#f7d98e'][Math.floor(r0() * 4)], o: 0.1 + r0() * 0.2, a: -14 + r0() * 10}));
const GR = Array.from({length: 170}, (_, i) => ({x: (i / 170) * 1960 - 20, y: 930 + r0() * 150, h: 60 + r0() * 150, l: (r0() - 0.5) * 60, p: r0(), c: ['#2f6b4a', '#3f8a5a', '#5aa56a', '#1f5340', '#8fbf5a'][Math.floor(r0() * 5)]})).sort((a, b) => a.y - b.y);
const FL = Array.from({length: 26}, () => ({x: r0() * W, y: 900 + r0() * 150, s: 0.5 + r0() * 0.8, p: r0(), c: ['#f6c945', '#fff6e0', '#4f86c6'][Math.floor(r0() * 3)]})).filter((f) => Math.abs(f.x - CX) > 90);
const PET = 'M0 -30C-88 -86 -116 -216 0 -318C116 -216 88 -86 0 -30Z', PC = [['#f6c02f', '#d9922a', '#ffe38a'], ['#3f7fc4', '#285a98', '#8fbdf0'], ['#f6c02f', '#d9922a', '#ffe38a'], ['#3fa58a', '#26745f', '#8fdcc0'], ['#3f7fc4', '#285a98', '#8fbdf0']];
export const Y461SharesBloom: React.FC = () => {
  const t = (useT() + 0.3) % 1;
  const out = (i: number) => sm((t - 0.06 - i * 0.03) / 0.22) * (1 - sm((t - 0.56 - i * 0.045) / 0.2)), all = 1 - Math.max(...PC.map((_, i) => out(i))), glow = all * (0.8 + 0.2 * wave(t, 4));
  const petal = (i: number, o: number) => { const a = i * 72, q = ((a - 90) * Math.PI) / 180, d = 290 * o, fx = 40 * o * wave(t, 2, i * 0.2), fy = 34 * o * wave(t, 2, i * 0.2 + 0.25), c = PC[i]; return (
    <g key={i} transform={`translate(${CX + d * Math.cos(q) * 1.25 + fx} ${CY + d * Math.sin(q) * 0.8 + fy}) rotate(${a + (i % 2 ? 1 : -1) * 38 * o + 6 * o * wave(t, 3, i * 0.3)}) scale(${1 - 0.22 * o})`}>
      {o > 0.02 && <path d={PET} fill="#1f3f3a" opacity={0.16} transform="translate(18 30)" />}<path d={PET} fill={c[0]} /><path d="M0 -30C88 -86 116 -216 0 -318C44 -220 40 -110 0 -30Z" fill={c[1]} opacity={0.75} /><path d="M-22 -96C-58 -150 -62 -210 -30 -256" stroke={c[2]} strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.85} />
      {/* kepingan corak: lengkok yang membentuk gelang bila bercantum */}
      <path d={`M${-168 * Math.sin(0.44)} ${-168 * Math.cos(0.44)}A168 168 0 0 1 ${168 * Math.sin(0.44)} ${-168 * Math.cos(0.44)}`} stroke="#fff8e6" strokeWidth={15} fill="none" strokeLinecap="round" /><g transform="translate(0 -222)" fill="#fff8e6">{i === 0 ? <circle r={17} /> : i === 1 ? <rect x={-15} y={-15} width={30} height={30} rx={4} /> : i === 2 ? <path d="M0 -20L19 14H-19Z" /> : i === 3 ? <path d="M0 -22L20 0L0 22L-20 0Z" /> : <path d="M-18 -7H-7V-18H7V-7H18V7H7V18H-7V7H-18Z" />}</g>
    </g>); };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#bfe0d6'}}>
      <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fc9cf" /><stop offset="0.6" stopColor="#dff0d2" /><stop offset="1" stopColor="#fbe9ae" /></linearGradient><radialGradient id="gl"><stop offset="0" stopColor="#fffbe0" /><stop offset="0.3" stopColor="#ffec9a" stopOpacity="0.8" /><stop offset="1" stopColor="#ffe27a" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#sk)" />{DAB.map((d, i) => <rect key={i} x={d.x - 80} y={d.y} width={d.l} height={d.h} rx={d.h / 2} fill={d.c} opacity={d.o} transform={`rotate(${d.a} ${d.x} ${d.y})`} />)}
      <path d="M0 760C260 660 520 720 820 740S1420 650 1920 730V1080H0Z" fill="#8fc48f" /><path d="M0 850C320 770 640 840 1000 830S1560 780 1920 840V1080H0Z" fill="#5fa56e" />
      {Array.from({length: 13}, (_, i) => <ellipse key={i} cx={60 + i * 156} cy={748 + 20 * Math.sin(i * 1.7)} rx={74} ry={38} fill={i % 2 ? '#5fa88a' : '#4a9480'} />)}
      {/* tangkai */}
      <path d={`M${CX - 40} 1090C${CX - 70} 860 ${CX + 40} 700 ${CX} ${CY}`} stroke="#1f5340" strokeWidth={30} fill="none" /><path d={`M${CX - 46} 1090C${CX - 76} 860 ${CX + 34} 700 ${CX - 6} ${CY}`} stroke="#5aa56a" strokeWidth={10} fill="none" />
      {[[CX - 22, 850, -1], [CX + 4, 760, 1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s} 1) rotate(${4 * wave(t, 2, i * 0.3)})`}><path d="M0 0C60 -110 190 -150 290 -110C230 -20 110 30 0 0Z" fill="#2f7a54" /><path d="M0 0C60 -110 190 -150 290 -110C180 -90 80 -50 0 0Z" fill="#5fb377" /></g>)}
      <circle cx={CX} cy={CY} r={520} fill="url(#gl)" opacity={0.25 + 0.6 * glow} />
      {[2, 3, 1, 4, 0].map((i) => petal(i, out(i)))}
      {/* teras */}
      <circle cx={CX} cy={CY} r={84} fill="#7a4a1c" /><circle cx={CX} cy={CY} r={72} fill="#c9792a" />{Array.from({length: 34}, (_, i) => { const a = i * 2.39996, r = 10.6 * Math.sqrt(i); return <circle key={i} cx={CX + r * Math.cos(a + TAU * t)} cy={CY + r * Math.sin(a + TAU * t)} r={6} fill={i % 3 ? '#ffd76a' : '#7a4a1c'} />; })}<circle cx={CX} cy={CY} r={150} fill="url(#gl)" opacity={glow} />
      {Array.from({length: 10}, (_, i) => <path key={i} transform={`translate(${CX} ${CY}) rotate(${i * 36 + 36 * t}) scale(${glow})`} d="M-7 -340L0 -410L7 -340L0 -326Z" fill="#fff3b8" />)}
      {/* benang penghubung semasa berpisah */}
      {PC.map((c, i) => { const o = out(i); if (o < 0.05) return null; const q = ((i * 72 - 90) * Math.PI) / 180, x = CX + 290 * o * Math.cos(q) * 1.25 + 40 * o * wave(t, 2, i * 0.2), y = CY + 290 * o * Math.sin(q) * 0.8 + 34 * o * wave(t, 2, i * 0.2 + 0.25); return <path key={i} d={`M${CX + 80 * Math.cos(q)} ${CY + 80 * Math.sin(q)}L${x} ${y}`} stroke="#fff8e6" strokeWidth={6} strokeDasharray="4 17" strokeLinecap="round" strokeDashoffset={-21 * 12 * t} opacity={o * 0.9} />; })}
      {FL.map((f, i) => { const s = 7 * wave(t, 2, f.p); return <g key={i}><path d={`M${f.x} 1090Q${f.x} ${f.y} ${f.x + s} ${f.y - 90 * f.s}`} stroke="#2f6b4a" strokeWidth={6} fill="none" /><g transform={`translate(${f.x + s} ${f.y - 90 * f.s}) scale(${f.s}) rotate(${s * 2})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy={-22} rx={14} ry={20} fill={f.c} transform={`rotate(${a})`} />)}<circle r={12} fill="#d9792a" /></g></g>; })}
      {GR.map((g, i) => { const s = g.l + 12 * wave(t, 2, g.p); return <path key={i} d={`M${g.x - 8} ${g.y + 40}Q${g.x} ${g.y - g.h * 0.5} ${g.x + s} ${g.y - g.h}Q${g.x + 12} ${g.y - g.h * 0.4} ${g.x + 10} ${g.y + 40}Z`} fill={g.c} />; })}
    </svg>
  );
};
