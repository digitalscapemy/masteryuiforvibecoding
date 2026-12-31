import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pokok berembang penuh kelip-kelip di tebing sungai; cahaya merebak bergelombang, sampan berlampu di tengah. */
const WL = 730;
const TREES: [number, number, number, number][] = [[1500, 760, 1.25, 1], [1800, 800, 1.55, 2], [1230, 742, 0.72, 3], [70, 780, 1.1, 4], [330, 744, 0.62, 5], [1060, 735, 0.42, 6], [510, 734, 0.38, 7]];
const crown = (sd: number) => { const r = mulberry32(sd * 13); return Array.from({length: 15}, () => { const a = r() * TAU, q = Math.sqrt(r()); return {x: q * 150 * Math.cos(a), y: -250 + q * 96 * Math.sin(a), r: 44 + r() * 44}; }); };
const CR = TREES.map((q) => crown(q[3]));
const FLY = TREES.map(([, , s, sd], i) => { const r = mulberry32(sd * 31); return Array.from({length: Math.round(50 + 62 * s)}, () => { const c = CR[i][Math.floor(r() * 15)], a = r() * TAU, q = Math.sqrt(r()) * 0.95; return {x: c.x + c.r * q * Math.cos(a), y: c.y + c.r * q * Math.sin(a), p: r(), s: 0.7 + r() * 0.8}; }); });
const Tree: React.FC<{i: number; t: number}> = ({i, t}) => {
  const sd = TREES[i][3], far = TREES[i][2] < 0.8, c = far ? '#12403c' : '#0a2a2c', c2 = far ? '#195049' : '#103a38', sw = wave(t, 1, i * 0.17) * 4;
  return (
    <g>
      {Array.from({length: 9}, (_, k) => { const x = (k - 4) * 24; return <path key={k} d={`M${x * 0.1} -96C${x * 0.5} -80 ${x * 0.95} -50 ${x} 12`} stroke={c} strokeWidth={9} fill="none" strokeLinecap="round" />; })}
      <path d={`M-14 -84C-10 -150 -50 -190 ${-90 + sw} -240L${-76 + sw} -248C-40 -210 -8 -190 0 -160C10 -200 50 -220 ${80 + sw} -260L${94 + sw} -250C60 -200 20 -170 16 -84Z`} fill={c} />
      <g transform={`translate(${sw} 0)`}>{CR[i].map((q, k) => <circle key={k} cx={q.x} cy={q.y} r={q.r} fill={c} />)}{CR[i].map((q, k) => <path key={k} d={`M${q.x - q.r * 0.8} ${q.y - q.r * 0.2}A${q.r * 0.86} ${q.r * 0.86} 0 0 1 ${q.x + q.r * 0.5} ${q.y - q.r * 0.68}Q${q.x - q.r * 0.1} ${q.y - q.r * 0.4} ${q.x - q.r * 0.8} ${q.y - q.r * 0.2}Z`} fill={c2} />)}
        {Array.from({length: 26}, (_, k) => { const r = mulberry32(sd * 100 + k), a = r() * TAU; return <path key={k} transform={`translate(${190 * Math.cos(a)} ${-250 + 132 * Math.sin(a)}) rotate(${r() * 360})`} d="M0 0Q12 -10 28 0Q12 10 0 0Z" fill={c} />; })}</g>
    </g>
  );
};
const Flies: React.FC<{i: number; t: number}> = ({i, t}) => { const [x, , s] = TREES[i], sw = wave(t, 1, i * 0.17) * 4; return <g>{FLY[i].map((f, k) => { const ph = (x + f.x * s) / 2600 - f.y / 2400 + f.p * 0.05, b = (0.5 + 0.5 * wave(t, 4, -ph)) ** 3, q = 0.1 + 0.9 * b; return <g key={k} transform={`translate(${f.x + sw + wave(t, 1, f.p) * 5} ${f.y + wave(t, 2, f.p) * 4})`}><circle r={15 * f.s} fill="url(#ff)" opacity={q} /><circle r={2.6 * f.s} fill="#fbffc8" opacity={0.3 + 0.7 * b} /></g>; })}</g>; };
export const M327MangroveFireflies: React.FC = () => {
  const t = useT(), bx = 760 + wave(t, 1) * 34, by = 838 + wave(t, 2) * 5, rk = wave(t, 2, 0.2) * 1.6;
  const all = <>{TREES.map(([x, y, s], i) => ({x, y, s, i})).sort((a, b) => a.s - b.s).map(({x, y, s, i}) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><Tree i={i} t={t} /><Flies i={i} t={t} /></g>)}</>;
  return (
    <AbsoluteFill style={{background: '#0b2a38'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#07172e" /><stop offset="0.6" stopColor="#134a5a" /><stop offset="1" stopColor="#3b8a7c" /></linearGradient>
          <linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f7a72" /><stop offset="0.3" stopColor="#124450" /><stop offset="1" stopColor="#051622" /></linearGradient>
          <radialGradient id="ff"><stop offset="0" stopColor="#e9ff7a" stopOpacity="0.95" /><stop offset="0.3" stopColor="#c6f04e" stopOpacity="0.45" /><stop offset="1" stopColor="#9fe04a" stopOpacity="0" /></radialGradient>
          <radialGradient id="lp"><stop offset="0" stopColor="#ffe3a0" stopOpacity="0.95" /><stop offset="0.3" stopColor="#ffb95a" stopOpacity="0.4" /><stop offset="1" stopColor="#ffb95a" stopOpacity="0" /></radialGradient>
          <clipPath id="wc"><rect y={WL} width={W} height={400} /></clipPath>
        </defs>
        <rect width={W} height={WL} fill="url(#s)" />
        {Array.from({length: 70}, (_, i) => <circle key={i} cx={(i * 367) % W} cy={(i * 173) % 460} r={1.2 + (i % 4) * 0.7} fill="#e6fff0" opacity={0.45 + 0.35 * wave(t, 1 + (i % 3), i * 0.23)} />)}
        <path transform="translate(760 190) scale(0.8)" d="M34 -80A88 88 0 1 0 80 36A71 71 0 1 1 34 -80Z" fill="#f4ffd8" />
        <path d={`M0 ${WL}V640Q120 600 260 636T560 640T840 660T1120 640T1420 620T1700 640T1920 600V${WL}Z`} fill="#1d5f5c" /><path d={`M0 ${WL}V690Q200 660 420 688T900 700T1380 684T1920 670V${WL}Z`} fill="#164a4a" />
        <rect y={WL} width={W} height={H - WL} fill="url(#w)" />
        <g clipPath="url(#wc)"><g transform={`translate(0 ${WL * 2 + 46}) scale(1 -1)`} opacity={0.34}>{TREES.map(([x, y, s], i) => <g key={i} transform={`translate(${x + wave(t, 3, i * 0.3) * 4} ${y}) scale(${s})`}><Tree i={i} t={t} />{FLY[i].map((f, k) => { const b = (0.5 + 0.5 * wave(t, 4, -((x + f.x * s) / 2600 - f.y / 2400 + f.p * 0.05))) ** 3; return <path key={k} d={`M${f.x} ${f.y - 18}V${f.y + 18}`} stroke="#e4ff86" strokeWidth={4} strokeLinecap="round" opacity={b} />; })}</g>)}</g>
          {Array.from({length: 60}, (_, i) => { const y = WL + 8 + ((i * 47) % 330), k = (y - WL) / 340, x = ((i * 293) % 2100) - 100, l = 50 + 160 * k + (i % 4) * 20; return <path key={i} d={`M${x + wave(t, 1, i * 0.13) * 30} ${y}q${l / 2} ${-5 - 6 * k} ${l} 0q${-l / 2} ${4 + 5 * k} ${-l} 0Z`} fill={i % 3 ? '#062330' : '#5fb09a'} opacity={(i % 3 ? 0.6 : 0.34) + 0.12 * wave(t, 2, i * 0.31)} />; })}</g>
        {all}
        {/* sampan */}
        <ellipse cx={bx + 130} cy={by - 70} rx={330} ry={250} fill="url(#lp)" opacity={0.55 + 0.07 * wave(t, 5)} />
        {Array.from({length: 13}, (_, k) => <ellipse key={k} cx={bx + 158 + wave(t, 3, k * 0.17) * (3 + k)} cy={by + 66 + k * 14} rx={(46 - k * 2.6) * (0.8 + 0.2 * wave(t, 4, k * 0.23))} ry={3.6} fill="#ffd488" opacity={0.62 - k * 0.04} />)}
        <g transform={`translate(${bx} ${by}) rotate(${rk})`}><path d="M-270 -52C-190 6 180 10 290 -62C250 40 170 56 0 56C-170 56 -240 34 -270 -52Z" fill="#0a1c22" /><path d="M-270 -52C-190 6 180 10 290 -62C180 -10 -180 -10 -270 -52Z" fill="#6b4a30" /><path d="M-236 -18C-140 34 160 36 254 -26" stroke="#c98f4e" strokeWidth={5} fill="none" /><path d="M-150 -10V-26H-60V-6M20 -4V-24H110V-10" stroke="#8a5f3a" strokeWidth={9} fill="none" />
          <path d="M130 -14V-150Q132 -176 158 -172" stroke="#6b4a30" strokeWidth={9} fill="none" /><g transform={`translate(158 -170) rotate(${wave(t, 2, 0.1) * 8})`}><path d="M0 0V18" stroke="#c98f4e" strokeWidth={4} /><path d="M-15 18H15L22 28V66H-22V28Z" fill="#c98f4e" /><rect x={-15} y={30} width={30} height={31} fill="#fff0b8" /></g><path d="M-250 -40L-30 30" stroke="#a87846" strokeWidth={8} strokeLinecap="round" /></g>
        {[0, 1, 2].map((k) => { const u = (2 * t + k / 3) % 1; return <ellipse key={k} cx={bx} cy={by + 54} rx={260 + u * 150} ry={10 + u * 26} fill="none" stroke="#8fd6b8" strokeWidth={3} opacity={0.45 * (1 - u) * Math.min(1, u * 6)} />; })}
        {/* kelip-kelip bebas + nipah depan */}
        {Array.from({length: 34}, (_, i) => { const x = 180 + ((i * 251) % 1560) + wave(t, 1, i * 0.21) * 60, y = 520 + ((i * 97) % 420) + wave(t, 2, i * 0.37) * 26, b = (0.5 + 0.5 * wave(t, 3, i * 0.29)) ** 2; return <g key={i} opacity={b}><circle cx={x} cy={y} r={20} fill="url(#ff)" /><circle cx={x} cy={y} r={3} fill="#fbffc8" /></g>; })}
        {[[-20, 1110, 1, 40], [1950, 1120, 1.15, -40]].map(([x, y, s, b], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`} fill="#041318">{[-60, -36, -12, 12, 36, 60].map((a, k) => { const q = a + b + wave(t, 1, k * 0.09 + i * 0.3) * 4; return <g key={k} transform={`rotate(${q})`}><path d="M-6 0Q-2 -200 0 -400Q8 -200 8 0Z" />{Array.from({length: 13}, (_, n) => <path key={n} transform={`translate(0 ${-90 - n * 24})`} d={`M0 0Q40 -30 ${104 - n * 4} -84Q44 -8 0 12ZM0 0Q-40 -30 ${-104 + n * 4} -84Q-44 -8 0 12Z`} />)}</g>; })}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
