import React from 'react';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** Kolaj papan bukti: gabus, foto instan peranti, benang merah berjalan dari pin ke pin. */
const CORK = (() => { const r = mulberry32(31); return Array.from({length: 520}, () => ({x: r() * W, y: r() * H, s: 2 + r() * 8, a: r() * 180, c: ['#8a5a30', '#c99a62', '#6f4522', '#dbb27c'][Math.floor(r() * 4)], o: 0.25 + r() * 0.35})); })();
const PIN: [number, number][] = [[300, 170], [640, 420], [330, 640], [860, 160], [1080, 560], [1310, 190], [1640, 330], [760, 800], [1130, 850]];
const ORDER = [0, 1, 2, 7, 4, 3, 5, 6, 4, 8];
const SEG = ORDER.slice(1).map((b, i) => { const p = PIN[ORDER[i]], q = PIN[b], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2 + 26; return {d: `M${p[0]} ${p[1]}Q${mx} ${my} ${q[0]} ${q[1]}`, l: Math.hypot(q[0] - p[0], q[1] - p[1]) * 1.02}; });
const TOT = SEG.reduce((a, s) => a + s.l, 0);
const icon = (k: number, t: number) => [
  <g key={0}><rect x={-62} y={-46} width={124} height={78} rx={6} fill="#22303c" /><rect x={-53} y={-38} width={106} height={62} fill="#7fc0c4" /><path d="M-82 34H82L70 48H-70Z" fill="#22303c" /><path d={`M-44 6L-20 -12L-2 8L16 ${-20 + 5 * wave(t, 3)}L44 0`} stroke="#fff" strokeWidth={6} fill="none" /></g>,
  <g key={1}>{[-50, -12, 26].map((y, i) => <g key={y}><rect x={-60} y={y} width={120} height={32} rx={4} fill="#2c3b49" /><circle cx={-42} cy={y + 16} r={6} fill={wave(t, 4, i * 0.3) > 0 ? '#e2483d' : '#7a2a26'} /><path d={`M-24 ${y + 11}H46M-24 ${y + 21}H30`} stroke="#8fb3b6" strokeWidth={5} /></g>)}</g>,
  <g key={2}><rect x={-34} y={-60} width={68} height={120} rx={12} fill="#22303c" /><rect x={-27} y={-46} width={54} height={88} fill="#e9c46a" />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-20 + (i % 2) * 22} y={-38 + Math.floor(i / 2) * 26} width={17} height={17} rx={4} fill={i === 3 ? '#c0322b' : '#7d5d1b'} />)}</g>,
  <g key={3}><path d="M-60 18H60V48H-60Z" fill="#2c3b49" /><path d="M-40 18V-34M40 18V-34" stroke="#2c3b49" strokeWidth={8} />{[16, 32, 48].map((r, i) => <path key={r} d={`M${-r} -26A${r} ${r} 0 0 1 ${r} -26`} stroke="#c0322b" strokeWidth={6} fill="none" opacity={0.4 + 0.6 * pulse(t * 4, i * 0.2, 0.2)} />)}<circle cx={-36} cy={33} r={5} fill="#8fd0a0" /><circle cx={-18} cy={33} r={5} fill="#e9c46a" /></g>,
  <g key={4}><path d="M-52 52V-30L0 -60L52 -30V52Z" fill="#4c5f66" />{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <rect key={i} x={-36 + (i % 3) * 26} y={-22 + Math.floor(i / 3) * 24} width={16} height={15} fill={(i * 5) % 4 === 1 ? '#e9c46a' : '#24323a'} />)}</g>,
  <g key={5}><rect x={-20} y={-20} width={40} height={78} rx={8} fill="#c0322b" /><rect x={-13} y={-54} width={26} height={36} fill="#cfd5d6" /><rect x={-7} y={-46} width={5} height={10} fill="#4c5f66" /><rect x={3} y={-46} width={5} height={10} fill="#4c5f66" /><circle cy={30} r={7} fill="#ffd9b0" /></g>,
  <g key={6}><circle r={52} fill="none" stroke="#2c5f6e" strokeWidth={6} /><ellipse rx={24} ry={52} fill="none" stroke="#2c5f6e" strokeWidth={5} /><path d="M-52 0H52M-44 -26H44M-44 26H44" stroke="#2c5f6e" strokeWidth={5} /><circle cx={20} cy={-22} r={10} fill="#c0322b" /></g>,
  <g key={7}>{[[-40, -30], [30, -40], [-10, 6], [44, 26], [-44, 40]].map(([x, y], i, a) => <g key={i}>{i !== 2 && <path d={`M${x} ${y}L${a[2][0]} ${a[2][1]}`} stroke="#4c5f66" strokeWidth={5} />}<circle cx={x} cy={y} r={i === 2 ? 15 : 10} fill={i === 2 ? '#c0322b' : '#2c5f6e'} /></g>)}</g>,
  <g key={8}><path d="M-54 -36H54V36H-54Z" fill="#fff" stroke="#2c3b49" strokeWidth={6} /><path d="M-54 -36L0 8L54 -36" stroke="#2c3b49" strokeWidth={6} fill="none" /><circle cx={44} cy={-34} r={15} fill="#c0322b" /></g>,
][k];
const BG = ['#e8dcc0', '#cfd9d2', '#ded2ec', '#f0d9bd', '#d6dfe6', '#efe6d2', '#d9e5d8', '#ebdcc7', '#f1e3c4'];
export const Y408EvidenceBoard: React.FC = () => {
  const t = (useT() + 0.57) % 1, head = Math.min(1, t / 0.55) * TOT, tail = Math.max(0, (t - 0.62) / 0.36) * TOT;
  let acc = 0;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#b98450'}}>
      <defs>
        <radialGradient id="lt" cx="0.4" cy="0.35" r="0.85"><stop offset="0" stopColor="#ffe6b8" stopOpacity="0.5" /><stop offset="0.5" stopColor="#ffe6b8" stopOpacity="0.05" /><stop offset="1" stopColor="#2a1406" stopOpacity="0.6" /></radialGradient>
        <radialGradient id="pn" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffb5a6" /><stop offset="0.4" stopColor="#dd3227" /><stop offset="1" stopColor="#7c120e" /></radialGradient>
      </defs>
      {CORK.map((c, i) => <ellipse key={i} cx={c.x} cy={c.y} rx={c.s} ry={c.s * 0.55} fill={c.c} opacity={c.o} transform={`rotate(${c.a} ${c.x} ${c.y})`} />)}
      {/* sobekan kertas kolaj */}
      <path d="M-20 820L90 790L170 822L260 780L300 860L270 930L330 1100H-20Z" fill="#efe4cb" /><path d="M20 880H210M20 912H170M20 944H226M20 976H190" stroke="#a99c83" strokeWidth={9} />
      <g transform="translate(1560 700) rotate(7)"><path d="M-150 -90L-60 -98L20 -88L150 -96L156 92L40 100L-60 90L-148 98Z" fill="#2b2016" opacity={0.3} transform="translate(9 13)" /><path d="M-150 -90L-60 -98L20 -88L150 -96L156 92L40 100L-60 90L-148 98Z" fill="#d8e4e2" />{[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={-120 + i * 35} y={60 - [50, 80, 44, 120, 70, 96, 40][i]} width={22} height={[50, 80, 44, 120, 70, 96, 40][i]} fill={i === 3 ? '#c0322b' : '#4c7f86'} />)}<rect x={-60} y={-112} width={120} height={32} fill="#f2e2a0" opacity={0.8} transform="rotate(-3)" /></g>
      <g transform="translate(500 960) rotate(-5)"><rect x={-90} y={-80} width={180} height={170} fill="#2b2016" opacity={0.3} transform="translate(8 11)" /><rect x={-90} y={-80} width={180} height={170} fill="#f6d757" /><path d="M-60 -40H50M-60 -12H60M-60 16H20" stroke="#a9861b" strokeWidth={9} /><circle cx={40} cy={50} r={20} stroke="#c0322b" strokeWidth={7} fill="none" /></g>
      {PIN.map(([x, y], i) => { const a = [-6, 4, 5, -3, 3, 6, -5, -4, 4][i]; return (
        <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 1 + (i % 2), i * 0.23) * 1.5})`}>
          <rect x={-112} y={-24} width={224} height={248} fill="#2b2016" opacity={0.34} transform="translate(9 14)" />
          <rect x={-112} y={-24} width={224} height={248} fill="#fbf6ea" /><rect x={-96} y={-8} width={192} height={174} fill={BG[i]} />
          <g transform="translate(0 78) scale(1.15)">{icon(i, t)}</g>
          <path d="M-96 -8H96V166" stroke="#6d5a3d" strokeOpacity={0.35} strokeWidth={3} fill="none" /><path d={`M-70 194H${[40, 20, 56, 30, 60, 24, 44, 36, 50][i]}`} stroke="#b8ab92" strokeWidth={10} strokeLinecap="round" />
        </g>); })}
      {SEG.map((s, i) => { const a = acc; acc += s.l; const h0 = Math.max(0, Math.min(s.l, tail - a)), h1 = Math.max(0, Math.min(s.l, head - a)), len = Math.max(0, h1 - h0), da = `0 ${h0} ${len} ${s.l * 2}`; return len > 1 && <g key={i} fill="none" strokeLinecap="butt"><path d={s.d} stroke="#2b1208" strokeOpacity={0.4} strokeWidth={8} strokeDasharray={da} transform="translate(6 11)" /><path d={s.d} stroke="#d42a20" strokeWidth={8} strokeDasharray={da} /><path d={s.d} stroke="#ff8a78" strokeWidth={2.6} strokeDasharray={da} transform="translate(-1 -1.5)" /></g>; })}
      {PIN.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><ellipse cx={9} cy={14} rx={18} ry={11} fill="#1c0d04" opacity={0.45} /><circle r={18} fill="url(#pn)" /><circle cx={-5} cy={-6} r={5} fill="#fff" opacity={0.8} /></g>)}
      <rect width={W} height={H} fill="url(#lt)" />
    </svg>
  );
};
