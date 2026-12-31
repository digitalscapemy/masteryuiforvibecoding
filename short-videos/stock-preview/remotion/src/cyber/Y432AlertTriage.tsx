import React from 'react';
import {H, useT, W, wave} from '../lib';

/** Flat vektor: amaran bergolek atas sawat, tiga pintu pengisih menjatuhkan setiap warna ke tong sendiri. */
const COL = ['#ff7f6b', '#ffc44d', '#5fd0a8'], DARK = ['#d9543f', '#dd9a1f', '#35a57e'], BX = [760, 1130, 1500], BY = 470, N = 12, SEQ = [0, 2, 1, 2, 2, 1, 0, 2, 1, 2, 0, 1];
const item = (i: number, t: number) => { const u = (t * 2 + i / N * 2) % 2, c = SEQ[i], x0 = -260 + u * 1150, tx = BX[c]; const uh = (tx + 260) / 1150; if (u < uh) return {x: x0, y: BY - 46, r: ((x0 / 46) * 180) / Math.PI, c, s: 1, u, fall: 0}; const f = (u - uh) / 0.26; return {x: tx + 26 * Math.min(1, f), y: BY - 46 + 420 * f * f, r: ((tx / 46) * 180) / Math.PI + 90 * f, c, s: f > 0.9 ? 0 : 1, u, fall: f}; };
const Shape: React.FC<{c: number}> = ({c}) => c === 0 ? <><path d="M0 -46L46 36Q48 44 40 46H-40Q-48 44 -46 36Z" fill={COL[0]} /><path d="M0 -14V14" stroke="#fff" strokeWidth={11} strokeLinecap="round" /><circle cy={31} r={6} fill="#fff" /></> : c === 1 ? <><rect x={-40} y={-40} width={80} height={80} rx={18} fill={COL[1]} /><path d="M-18 -10H18M-18 12H18" stroke="#fff" strokeWidth={11} strokeLinecap="round" /></> : <><circle r={46} fill={COL[2]} /><path d="M-19 1L-5 15L20 -13" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" /></>;
export const Y432AlertTriage: React.FC = () => {
  const t = useT(), I = Array.from({length: N}, (_, i) => item(i, t));
  const open = [0, 1, 2].map((c) => Math.max(0, ...I.filter((q) => q.c === c).map((q) => { const d = Math.abs(q.x - 13 - BX[c]); return q.fall > 0 ? Math.max(0, 1 - q.fall * 1.3) : d < 70 ? 1 - d / 70 : 0; })));
  const hit = [0, 1, 2].map((c) => Math.max(0, ...I.filter((q) => q.c === c && q.fall > 0.85).map((q) => { const e = (q.fall - 0.85) / 0.6; return e < 1 ? Math.sin(Math.PI * e) : 0; })));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#e6defa'}}>
      <defs><clipPath id="bl"><rect x={-20} y={BY} width={1680} height={66} rx={33} /></clipPath></defs>
      <rect width={W} height={H} fill="#e6defa" /><path d="M0 0H1920V300C1500 220 1200 400 800 320S260 220 0 340Z" fill="#efe9fd" /><rect y={930} width={W} height={150} fill="#cbbdf0" />
      {/* paip dan gear latar */}
      <path d="M1660 0V250Q1660 300 1710 300H1920M1800 0V170H1920" stroke="#d6caf5" strokeWidth={44} fill="none" />
      {[[330, 760, 104, 10, 1], [492, 846, 64, 6, -1]].map(([x, y, r, n, d], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${d * (360 / n) * (i ? 6 * 1 : 6 * 1) * t * (i ? 1 : 1)})`}>{Array.from({length: n}, (_, k) => <rect key={k} x={-13} y={-r - 20} width={26} height={36} rx={6} fill="#b9a8ea" transform={`rotate(${(k * 360) / n})`} />)}<circle r={r} fill="#b9a8ea" /><circle r={r * 0.45} fill="#e6defa" /></g>)}
      {/* corong masuk */}
      <path d="M-20 250H210L170 380H-20Z" fill="#6f5bb8" /><path d="M-20 250H210L204 272H-20Z" fill="#8f7dd2" />
      {/* sawat */}
      {[120, 480, 945, 1315].map((x) => <g key={x}><rect x={x - 15} y={BY + 40} width={30} height={424} fill="#a392de" /><rect x={x - 44} y={912} width={88} height={20} rx={8} fill="#8f7dd2" /></g>)}
      <rect x={-20} y={BY} width={1680} height={66} rx={33} fill="#4a3b8c" /><g clipPath="url(#bl)">{Array.from({length: 46}, (_, i) => <path key={i} d={`M${-60 + i * 38.333 + ((2300 * t) % 38.3333)} ${BY - 2}l-14 12`} stroke="#8f7dd2" strokeWidth={8} />)}</g>
      {Array.from({length: 18}, (_, i) => <g key={i} transform={`translate(${14 + i * 95} ${BY + 34}) rotate(${360 * 10 * t})`}><circle r={18} fill="#8f7dd2" /><path d="M-10 0H10" stroke="#4a3b8c" strokeWidth={6} strokeLinecap="round" /></g>)}
      {/* pintu pengisih */}
      {BX.map((x, c) => <g key={c}><path d={`M${x - 66} ${BY - 2}H${x + 88}V${BY + 68}H${x - 66}Z`} fill="#e6defa" opacity={open[c] > 0.02 ? 1 : 0} /><g transform={`rotate(${74 * open[c]} ${x - 62} ${BY + 8})`}><rect x={x - 66} y={BY} width={154} height={18} rx={9} fill={DARK[c]} /></g>
        <path d={`M${x + 11} ${BY - 330}V${BY - 214}`} stroke="#6f5bb8" strokeWidth={20} /><rect x={x - 62} y={BY - 222} width={146} height={72} rx={22} fill="#6f5bb8" /><circle cx={x + 11} cy={BY - 186} r={22} fill="#fff" /><circle cx={x + 11 + 5 * wave(t, 2, c * 0.3)} cy={BY - 186} r={11} fill={DARK[c]} /><path d={`M${x - 24} ${BY - 150}L${x - 66} ${BY}H${x + 88}L${x + 46} ${BY - 150}Z`} fill={COL[c]} opacity={0.16 + 0.4 * open[c]} /></g>)}
      {/* jatuh di belakang bibir tong */}
      {I.map((q, i) => q.fall > 0 && q.fall < 0.98 && <g key={i} transform={`translate(${q.x} ${q.y}) rotate(${q.c === 2 ? q.r : q.fall * 40}) scale(${Math.min(1, (0.98 - q.fall) * 8)})`}><Shape c={q.c} /></g>)}
      {/* tong */}
      {BX.map((x, c) => <g key={c} transform={`translate(${x + 26} ${930}) scale(${1 + 0.035 * hit[c]} ${1 - 0.06 * hit[c]})`}>
        <ellipse cy={6} rx={160} ry={16} fill="#8f7dd2" opacity={0.45} /><path d="M-140 -210H140L116 0H-116Z" fill={COL[c]} /><path d="M20 -210H140L116 0H40Z" fill={DARK[c]} opacity={0.55} /><rect x={-156} y={-232} width={312} height={34} rx={17} fill={DARK[c]} />
        <g transform="translate(0 -96) scale(0.95)">{c === 0 ? <path d="M0 -46L46 36Q48 44 40 46H-40Q-48 44 -46 36Z" fill="#fff" /> : c === 1 ? <rect x={-40} y={-40} width={80} height={80} rx={18} fill="#fff" /> : <circle r={44} fill="#fff" />}</g></g>)}
      <rect x={730} y={BY - 350} width={850} height={34} rx={17} fill="#4a3b8c" />
      {/* item atas sawat */}
      {I.map((q, i) => q.fall === 0 && <g key={i} transform={`translate(${q.x} ${q.y + (q.c === 1 ? 6 : 0)}) rotate(${q.c === 2 ? q.r : 3 * wave(t, 10, i * 0.2)})`}><Shape c={q.c} /></g>)}
      <path d="M-20 380H170L150 424H-20Z" fill="#56459c" />
    </svg>
  );
};
