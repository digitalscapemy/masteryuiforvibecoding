import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bazar Ramadan malam dari atas: bumbung khemah berpuncak, untaian lampu, troli dan skuter lalu di lorong. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const r = mulberry32(355);
const PAL = [['#d8433b', '#f7ead0'], ['#f0b03c', '#fff3d6'], ['#2f8f83', '#e9f0d8'], ['#e4703a', '#ffe9c4'], ['#3e6fa8', '#eef1e4'], ['#b8395f', '#fbe3d0']];
type T0 = {x: number; y: number; s: number; p: number; k: number; ph: number};
const TENTS: T0[] = [];
[-40, 300, 780, 1090].forEach((y, row) => N(8, (i) => { TENTS.push({x: 70 + i * 176, y: y + (r() - 0.5) * 12, s: 154, p: Math.floor(r() * 6), k: Math.floor(r() * 3), ph: r()}); return 0; }));
const Tent: React.FC<{q: T0; t: number}> = ({q, t}) => {
  const h = q.s / 2, [a, b] = PAL[q.p], c = [wave(t, 1, q.ph) * 5, wave(t, 1, q.ph + 0.25) * 5], pts = N(8, (i) => { const an = (i / 8) * TAU + TAU / 16, m = 1 / Math.max(Math.abs(Math.cos(an)), Math.abs(Math.sin(an))), f = h * m * (1 + 0.02 * wave(t, 2, q.ph + i / 8)); return [Math.cos(an) * f, Math.sin(an) * f]; });
  const co = [[-h, -h], [h, -h], [h, h], [-h, h]].map(([x, y], i) => [x + wave(t, 2, q.ph + i * 0.2) * 2.5, y + wave(t, 2, q.ph + i * 0.3) * 2.5]);
  return (
    <g transform={`translate(${q.x} ${q.y})`}>
      <rect x={-h - 26} y={-h - 26} width={q.s + 52} height={q.s + 52} fill="url(#lamp)" opacity={0.75 + 0.2 * wave(t, 1, q.ph)} />
      <rect x={-h + 12} y={-h + 14} width={q.s} height={q.s} fill="#120b1c" opacity={0.55} rx={8} />
      {co.map((p, i) => { const n = co[(i + 1) % 4]; return <g key={i}><path d={`M${c[0]} ${c[1]}L${p[0]} ${p[1]}Q${(p[0] + n[0]) * 0.47} ${(p[1] + n[1]) * 0.47} ${n[0]} ${n[1]}Z`} fill={a} />
        {q.k !== 1 && N(q.k === 0 ? 3 : 1, (j) => { const m = q.k === 0 ? 3 : 1, u = (j + 0.3) / m, v = (j + 0.72) / m, P = (w: number) => [p[0] + (n[0] - p[0]) * w, p[1] + (n[1] - p[1]) * w]; return <path key={j} d={`M${c[0]} ${c[1]}L${P(u).join(' ')}L${P(v).join(' ')}Z`} fill={b} />; })}
        {q.k === 1 && [0.45, 0.8].map((m, j) => <path key={j} d={`M${c[0] + (p[0] - c[0]) * m} ${c[1] + (p[1] - c[1]) * m}L${c[0] + (n[0] - c[0]) * m} ${c[1] + (n[1] - c[1]) * m}`} stroke={b} strokeWidth={13} />)}
        <path d={`M${c[0]} ${c[1]}L${p[0]} ${p[1]}Q${(p[0] + n[0]) * 0.47} ${(p[1] + n[1]) * 0.47} ${n[0]} ${n[1]}Z`} fill={['#fff', '#fff', '#000', '#000'][i]} opacity={[0.16, 0.02, 0.24, 0.1][i]} /></g>; })}
      <circle cx={c[0]} cy={c[1]} r={7} fill="#fff6da" /><path d={co.map((p) => `M${p[0]} ${p[1]}h.1`).join('')} stroke="#fff6da" strokeWidth={9} strokeLinecap="round" />{pts.length > 9 && null}
    </g>
  );
};
const Tray: React.FC<{x: number; y: number; k: number; t: number}> = ({x, y, k, t}) => (
  <g transform={`translate(${x} ${y})`}><rect x={-62} y={-17} width={124} height={34} rx={5} fill="#6d4630" /><rect x={-58} y={-14} width={116} height={28} rx={4} fill="#a87446" />
    {N(4, (i) => <g key={i} transform={`translate(${-42 + i * 28} 0)`}><circle r={11} fill={['#e9e2d2', '#c9d3cf', '#3c3440', '#e0b070'][(i + k) % 4]} /><circle r={8} fill={['#e2572f', '#5d9a3c', '#f0b93c', '#a93a5b', '#f7efe0'][(i * 2 + k) % 5]} />{(i + k) % 3 === 0 && <circle cx={wave(t, 1, i * 0.3 + k) * 8} cy={-6 + wave(t, 1, i * 0.3 + k + 0.25) * 5} r={13} fill="#fff" opacity={0.13 + 0.1 * wave(t, 2, i * 0.4)} />}</g>)}</g>
);
const Scooter: React.FC<{c: string}> = ({c}) => <g><path d="M36 -30L240 -84V84L36 30Z" fill="url(#beam)" /><ellipse cx={4} cy={7} rx={48} ry={15} fill="#0c0714" opacity={0.6} /><rect x={-46} y={-6} width={26} height={12} rx={6} fill="#1c1622" /><rect x={24} y={-6} width={26} height={12} rx={6} fill="#1c1622" /><path d="M-38 -13H6Q30 -11 34 0Q30 11 6 13H-38Q-46 0 -38 -13Z" fill={c} /><rect x={-24} y={-8} width={30} height={16} rx={7} fill="#2a2030" /><rect x={-60} y={-18} width={30} height={36} rx={4} fill="#f4e8cf" /><path d="M20 -24Q26 0 20 24" stroke="#d6d2cb" strokeWidth={5} fill="none" /><circle cx={35} r={5} fill="#fff4b8" /></g>;
const Cart: React.FC<{k: number}> = ({k}) => <g><rect x={-40} y={-24} width={80} height={54} rx={6} fill="#0c0714" opacity={0.5} /><path d="M40 -18H66V18H40" stroke="#b9b2a8" strokeWidth={5} fill="none" /><rect x={-42} y={-27} width={84} height={54} rx={6} fill="#8a5a38" /><rect x={-37} y={-22} width={74} height={44} fill="#6b432a" />{N(12, (i) => <circle key={i} cx={-28 + (i % 4) * 18.5} cy={-14 + Math.floor(i / 4) * 14} r={8.4} fill={k ? ['#f0a53a', '#e8893a'][i % 2] : ['#6fa84a', '#9cc25a'][i % 2]} />)}</g>;

export const M355BazaarAerial: React.FC = () => {
  const t = useT(), go = (p: number, dir: number) => { const u = (t + p) % 1; return dir > 0 ? -300 + u * 2520 : 2220 - u * 2520; };
  return (
    <AbsoluteFill style={{background: '#2a2234'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="lamp"><stop offset="0.45" stopColor="#ffc266" stopOpacity="0.75" /><stop offset="1" stopColor="#ff9a3c" stopOpacity="0" /></radialGradient><linearGradient id="beam"><stop offset="0" stopColor="#ffefb0" stopOpacity="0.6" /><stop offset="1" stopColor="#ffefb0" stopOpacity="0" /></linearGradient>
          <clipPath id="lane"><rect x={-10} width={1470} height={H} /></clipPath><radialGradient id="park"><stop offset="0" stopColor="#3f6b4a" /><stop offset="1" stopColor="#1f3a33" /></radialGradient><radialGradient id="v" cx="0.42" r="0.75"><stop offset="0.55" stopColor="#0b0714" stopOpacity="0" /><stop offset="1" stopColor="#0b0714" stopOpacity="0.6" /></radialGradient></defs>
        <rect width={W} height={H} fill="#453947" />
        {N(260, (i) => <rect key={i} x={(i * 283) % W} y={(i * 151) % H} width={26 + (i % 4) * 14} height={3} fill={i % 2 ? '#574858' : '#382e3d'} opacity={0.7} />)}
        <rect y={122} width={1500} height={76} fill="#574748" /><rect y={398} width={1500} height={284} fill="#584848" /><rect y={888} width={1500} height={92} fill="#574748" />
        {/* padang masjid di kanan: ruang teks */}
        <path d="M1500 -10H1930V1090H1500Z" fill="url(#park)" /><path d="M1500 0V1080" stroke="#c9b28a" strokeWidth={14} /><path d="M1500 0V1080" stroke="#8a7659" strokeWidth={4} strokeDasharray="26 12" />
        {N(60, (i) => <path key={i} d={`M${1530 + (i * 67) % 370} ${(i * 131) % 1080}l${6 + wave(t, 2, i * 0.1) * 3} -16M${1536 + (i * 67) % 370} ${(i * 131) % 1080}l${-3 + wave(t, 2, i * 0.1) * 3} -12`} stroke="#5d8a58" strokeWidth={3} opacity={0.55} />)}
        {[[1560, 70], [1866, 120], [1850, 960], [1570, 1000]].map(([x, y], q) => <g key={q} transform={`translate(${x} ${y})`}><circle cx={12} cy={14} r={74} fill="#0d1a18" opacity={0.5} />{N(12, (i) => <path key={i} transform={`rotate(${i * 30 + wave(t, 1, q * 0.2 + i * 0.06) * 5})`} d="M0 0C20 -16 58 -14 84 6C56 4 24 10 0 0Z" fill={i % 2 ? '#3f7d4b' : '#5a9c56'} />)}<circle r={9} fill="#7d5a34" /></g>)}
        {TENTS.map((q, i) => <Tray key={i} x={q.x} y={q.y + (i < 8 || (i >= 16 && i < 24) ? 100 : -100)} k={i} t={t} />)}
        {/* tikar iftar di lorong lebar */}
        {N(4, (i) => <g key={i} transform={`translate(${190 + i * 345} 540)`}><rect x={-94} y={-40} width={200} height={92} fill="#120b1c" opacity={0.4} /><rect x={-100} y={-46} width={200} height={92} fill={['#9c2f3a', '#23626b', '#a9672c', '#5a3a72'][i]} /><rect x={-90} y={-36} width={180} height={72} fill="none" stroke="#f0d9a0" strokeWidth={4} /><path d={N(12, (k) => `M${-96 + k * 17.4} -46v-9M${-96 + k * 17.4} 46v9`).join('')} stroke="#f0d9a0" strokeWidth={3} />{N(5, (k) => <path key={k} transform={`translate(${-64 + k * 32} 0) rotate(${t * 90 * (k % 2 ? 1 : -1)})`} d="M0 -17L5 -5L17 0L5 5L0 17L-5 5L-17 0L-5 -5Z" fill="#f0d9a0" />)}</g>)}
        <g clipPath="url(#lane)"><g transform={`translate(${go(0.05, 1)} 436)`}><Scooter c="#e2574a" /></g><g transform={`translate(${go(0.55, 1)} 446)`}><Cart k={1} /></g><g transform={`translate(${go(0.3, -1)} 646) scale(-1 1)`}><Scooter c="#4fa3a0" /></g><g transform={`translate(${go(0.78, -1)} 640) scale(-1 1)`}><Cart k={0} /></g></g>
        <g transform="translate(1466 540)"><rect x={-44} y={-150} width={96} height={320} fill="#120b1c" opacity={0.5} /><rect x={-52} y={-158} width={96} height={316} rx={6} fill="#2f8f83" />{N(8, (i) => <rect key={i} x={-52} y={-158 + i * 40} width={96} height={20} fill="#f7ead0" />)}<rect x={-6} y={-158} width={50} height={316} fill="#000" opacity={0.2} /><path d="M-4 -158V158" stroke="#fff6da" strokeWidth={6} />{N(9, (i) => <circle key={i} cx={-52} cy={-150 + i * 37.5} r={8} fill="#fff0bd" opacity={0.5 + 0.5 * wave(t, 3, i / 4)} />)}</g>
        {TENTS.map((q, i) => <Tent key={i} q={q} t={t} />)}
        {/* untaian lampu */}
        {N(8, (i) => { const x0 = 70 + i * 176, d = i % 2 ? 176 : 0; return <g key={i}><path d={`M${x0} 372Q${x0 + d / 2 + wave(t, 1, i * 0.2) * 14} 540 ${x0 + d - 20} 704`} stroke="#1c1424" strokeWidth={3} fill="none" />{N(12, (k) => { const u = (k + 0.5) / 12, a = (1 - u) ** 2, b = 2 * u * (1 - u), c = u * u, x = a * x0 + b * (x0 + d / 2 + wave(t, 1, i * 0.2) * 14) + c * (x0 + d - 20), y = a * 372 + b * 540 + c * 704, o = 0.5 + 0.5 * wave(t, 3, -k / 6 + i * 0.3); return <g key={k}><circle cx={x} cy={y} r={15} fill="#ffcf7a" opacity={0.06 + 0.14 * o} /><circle cx={x} cy={y} r={5.5} fill={k % 3 ? '#fff0bd' : '#ff8f5a'} opacity={0.6 + 0.4 * o} /></g>; })}</g>; })}
        <rect width={W} height={H} fill="url(#v)" />
      </svg>
    </AbsoluteFill>
  );
};
