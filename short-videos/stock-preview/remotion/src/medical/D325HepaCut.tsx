import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Line art berwarna: silinder penulen dibelah, habuk disedut dari kiri, tertahan pada lipatan, udara bersih naik keluar atas. */
const r = mulberry32(325), INK = '#2b3f63', X = 760, B = 930;
const P = Array.from({length: 60}, () => ({y: 620 + (r() - 0.5) * 700, p: r(), s: 5 + r() * 9, k: Math.floor(r() * 4), a: r() * 90}));
const CL = Array.from({length: 26}, () => ({x: (r() - 0.5) * 190, p: r(), d: r()}));
const SPK: React.FC<{k: number; s: number}> = ({k, s}) => k === 0 ? <circle r={s} fill="#e98b5a" stroke={INK} strokeWidth={3} /> : k === 1 ? <path d={`M${-s} ${s * 0.4}L0 ${-s}L${s} ${s * 0.7}Z`} fill="#d9b15f" stroke={INK} strokeWidth={3} strokeLinejoin="round" /> : k === 2 ? <path d={`M${-s * 1.6} 0q${s * 0.8} ${-s * 1.4} ${s * 1.6} 0t${s * 1.6} 0`} stroke={INK} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : <g>{[0, 60, 120].map((a) => <path key={a} d={`M${-s * 1.2} 0H${s * 1.2}`} transform={`rotate(${a})`} stroke={INK} strokeWidth={3} />)}<circle r={s * 0.7} fill="#d96c7b" stroke={INK} strokeWidth={3} /></g>;

export const D325HepaCut: React.FC = () => {
  const t = useT(), fold = 'M0 0' + 'l44 13l-44 13'.repeat(15);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} strokeLinecap="round" strokeLinejoin="round">
      <rect width={W} height={H} fill="#f0e4cf" /><circle cx={X} cy={520} r={470} fill="#f7efdf" />
      <path d={`M0 ${B}H${W}V${H}H0Z`} fill="#dcc7a1" /><path d={`M0 ${B}H${W}`} stroke={INK} strokeWidth={6} />{Array.from({length: 15}, (_, i) => <path key={i} d={`M${i * 140} ${B + 44 + (i % 3) * 34}h84`} stroke={INK} strokeWidth={3} opacity={0.3} />)}
      {/* perabot latar */}
      <g stroke={INK} strokeWidth={5}><path d="M1330 930V760Q1330 700 1390 700H1800Q1860 700 1860 760V930Z" fill="#a9c6d6" /><path d="M1290 930V800Q1290 762 1328 762T1366 800V850H1824V800Q1824 762 1862 762T1900 800V930Z" fill="#8fb2c7" /><path d="M1595 710V850" /><rect x={1440} y={740} width={110} height={104} rx={20} fill="#e98b5a" transform="rotate(-9 1495 790)" /></g>
      <g stroke={INK} strokeWidth={5} transform="translate(130 930)">{[-44, -22, 2, 26, 46].map((a, i) => <path key={i} d="M0 -110C-40 -210 -30 -320 0 -400C30 -320 40 -210 0 -110ZM0 -120V-370" transform={`rotate(${a + 3 * wave(t, 1, i * 0.17)} 0 -90)`} fill={i % 2 ? '#7fae92' : '#9cc4a4'} />)}<path d="M-64 -120H64L48 0H-48Z" fill="#fff" /><path d="M-60 -84H60" /></g>
      
      {/* badan penulen */}
      <ellipse cx={X + 10} cy={B + 8} rx={250} ry={22} fill={INK} opacity={0.18} />
      <path d={`M${X - 200} 300Q${X - 200} 240 ${X - 140} 240H${X + 140}Q${X + 200} 240 ${X + 200} 300V${B - 26}Q${X + 200} ${B} ${X + 174} ${B}H${X - 174}Q${X - 200} ${B} ${X - 200} ${B - 26}Z`} fill="#fff" stroke={INK} strokeWidth={8} />
      <rect x={X - 172} y={330} width={344} height={546} rx={14} fill="#d8ecf2" stroke={INK} strokeWidth={5} />
      <ellipse cx={X} cy={242} rx={132} ry={17} fill={INK} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${X - 108 + i * 27} 232v20`} stroke="#fff" strokeWidth={6} />)}
      {/* kipas atas */}
      <g transform={`translate(${X} 392)`}>{[0, 1, 2, 3].map((i) => { const c = Math.cos(TAU * (t * 8 + i / 4)), d = Math.sin(TAU * (t * 8 + i / 4)); return <path key={i} d={`M0 0Q${70 * c} ${-26 - 10 * d} ${142 * c} ${-10 + 12 * d}Q${80 * c} ${22 + 10 * d} 0 8Z`} fill={d > 0 ? '#5f9ec4' : '#8fc0dc'} stroke={INK} strokeWidth={4} />; })}<path d="M-24 -22H24V24H-24Z" fill="#e98b5a" stroke={INK} strokeWidth={5} /><path d="M0 24V60" stroke={INK} strokeWidth={8} /></g>
      <path d={`M${X - 172} 452H${X + 172}`} stroke={INK} strokeWidth={5} />
      {/* lipatan penapis kiri & kanan */}
      {[-1, 1].map((d) => <g key={d} transform={`translate(${X + d * 146} 470) scale(${-d} 1)`}><path d={`${fold}V0`} fill="#fff" stroke="none" /><path d={fold} fill="none" stroke={INK} strokeWidth={5} /><path d={fold} fill="none" stroke="#5f9ec4" strokeWidth={5} transform="translate(13 0)" opacity={0.7} /></g>)}
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${X} 862V470`} transform={`translate(${(i - 2) * 34} 0)`} stroke="#5f9ec4" strokeWidth={5} strokeDasharray="34 62" strokeDashoffset={(t * 96 * 6 + i * 37)} fill="none" opacity={0.8} />)}
      {/* liang masuk */}
      {Array.from({length: 20}, (_, i) => <g key={i}><path d={`M${X - 206} ${490 + i * 19}h22M${X + 184} ${490 + i * 19}h22`} stroke={INK} strokeWidth={7} /></g>)}
      {/* zarah masuk */}
      {P.map((p, i) => { const q = (t * 2 + p.p) % 1, side = i % 4 === 0 ? 1 : -1, u = 1 - (1 - q) ** 1.6, yt = 490 + ((p.y - 270) / 700) * 370, x = X + side * (740 - u * 590), y = p.y + (yt - p.y) * u * u + 14 * wave(t, 2, p.a / 90); return <g key={i} transform={`translate(${x} ${y}) rotate(${p.a + q * 180})`} opacity={Math.min(1, q * 7) * Math.min(1, (1 - q) * 9)}><SPK k={p.k} s={p.s * 1.15} /></g>; })}
      {P.slice(0, 30).map((p, i) => <g key={i} transform={`translate(${X + (i % 4 === 0 ? 1 : -1) * (146 - (i % 2 ? 6 : 20))} ${486 + (i * 12.3)}) rotate(${p.a}) scale(${0.62 + 0.2 * wave(t, 1, p.p)})`}><SPK k={p.k} s={p.s} /></g>)}
      {/* udara bersih */}
      {[-1, 0, 1].map((d) => <path key={d} d={`M${X + d * 56} 214C${X + d * 70} 150 ${X + d * 60} 110 ${X + d * 150} 70S${X + d * 260 + 30} 40 ${X + d * 330 + 40} -20`} stroke="#5f9ec4" strokeWidth={8} fill="none" strokeDasharray="70 60" strokeDashoffset={-t * 130 * 3} />)}
      {CL.map((c, i) => { const q = (t + c.p) % 1; return <path key={i} d="M0 -11L3 -3L11 0L3 3L0 11L-3 3L-11 0L-3 -3Z" transform={`translate(${X + c.x + (c.x * 1.7) * q} ${215 - 230 * q}) scale(${Math.sin(Math.PI * q) * (0.8 + c.d)})`} fill="#fff" stroke={INK} strokeWidth={2.5} />; })}
      <g transform={`translate(${X} 288)`}>{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={(i - 2) * 30} r={8} fill={i <= 2 + 2 * wave(t, 1) ? '#7fae92' : '#fff'} stroke={INK} strokeWidth={4} />)}</g>
    </svg>
  );
};
