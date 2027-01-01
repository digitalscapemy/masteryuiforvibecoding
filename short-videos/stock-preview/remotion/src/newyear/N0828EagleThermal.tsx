import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** helang berpusar naik di atas puncak: helang berpusing, awan mengalir. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const EG = (f: number) => [[0, -10], [-60, -40 - f * 46], [-150, -60 - f * 96], [-250, -40 - f * 130], [-330, 10 - f * 140], [-300, 34 - f * 110], [-310, 52 - f * 92], [-262, 50 - f * 84], [-264, 70 - f * 66], [-214, 60 - f * 62], [-206, 78 - f * 44], [-160, 60 - f * 40], [-90, 52 - f * 20], [0, 40]];

export const N0828EagleThermal: React.FC = () => {
  const t = useT();
const a = TAU * t, ex = 1180 + Math.cos(a) * 330, ey = 380 + Math.sin(a) * 120, dir = -Math.sin(a), sz = 0.72 + 0.3 * (0.5 + 0.5 * Math.sin(a)), f = 0.1 + 0.16 * wave(t, 2), wg = EG(f), P = (m: number) => 'M' + wg.map((p) => `${p[0] * m} ${p[1]}`).join('L') + 'Z';
const cl2 = (x: number, y: number, s: number, c: string, k: number) => <g key={k} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-330 60C-350 10 -290 -30 -230 -14C-210 -84 -110 -96 -70 -44C-20 -100 90 -90 110 -28C170 -56 250 -26 250 24C320 20 360 60 330 84C200 110 -240 110 -330 60Z" fill={c} /><path d="M-230 -14C-210 -84 -110 -96 -70 -44C-20 -100 90 -90 110 -28C170 -56 250 -26 250 24C190 -6 130 6 100 26C60 -20 -20 -20 -60 16C-110 -14 -190 -10 -230 -14Z" fill="#fff" opacity={0.4} /></g>;
  return (
    <AbsoluteFill style={{background: '#7a5a9a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#4a3f86 #a8659a:0.45 #f2a07a:0.8 #ffd99a" /></defs><rect {...R(W, H)} fill="url(#s)" />{rep(26, (i) => <path key={i} d={`M${(i * 311) % 1800} ${40 + (i * 83) % 560}q${130 + (i % 4) * 60} ${-20 + (i % 3) * 16} ${280 + (i % 5) * 60} 4`} stroke={i % 2 ? '#ffc9a8' : '#6a4f96'} strokeWidth={13 + (i % 4) * 7} fill="none" strokeLinecap="round" opacity={0.16} />)}
<circle cx={1180} cy={420} r={220} fill="#ffe6b0" opacity={0.5} />
{rep(5, (i) => { const k = md(t + i / 5); return <ellipse key={i} cx={1180} cy={690 - k * 430} rx={110 + k * 260} ry={32 + k * 80} fill="none" stroke="#fff3d6" strokeWidth={6} strokeDasharray="90 70 30 60" strokeDashoffset={-700 * md(t * 2)} opacity={0.5 * Math.sin(Math.PI * k)} />; })}
<path d="M0 700L180 560L300 640L470 480L640 640L820 560L960 660L1120 590L1300 680L1480 570L1660 650L1920 540V1080H0Z" fill="#8a68a8" /><path d="M470 480L530 556L486 566L450 540L420 556ZM1480 570L1530 612L1484 622L1450 600Z" fill="#ffe3d0" />
{[0, 1, 2].map((i) => cl2(md(i * 0.37 + t) * 2900 - 480, 720 + i * 40, 1.1 + i * 0.12, '#f4c3b8', i))}
<path d="M0 940L220 860L420 920L640 800L840 690L960 560L1040 620L1120 590L1290 760L1500 850L1700 820L1920 900V1080H0Z" fill="#5b4480" /><path d="M960 560L1040 620L1120 590L1200 672L1130 700L1080 660L1040 740L990 690L940 750L900 690L850 684Z" fill="#fff3e6" /><path d="M960 560L990 690L940 750L900 690L850 684L960 560ZM1120 590L1130 700L1080 660L1100 620Z" fill="#e6c9cf" opacity={0.7} /><path d="M960 760L900 1080H1300L1120 800Z" fill="#4a3670" opacity={0.6} /><path d="M640 800L720 1080H420Z" fill="#6b5290" opacity={0.7} />
{[0, 1, 2].map((i) => cl2(md(i * 0.34 + 0.2 - t) * 2900 - 480, 950 + i * 34, 1.5, ['#ffe0c4', '#fff0dc', '#f9d3c0'][i], i + 5))}
<g transform={`translate(${ex} ${ey}) scale(${sz}) rotate(${-16 * Math.cos(a)}) scale(${(dir >= 0 ? 1 : -1) * (0.5 + 0.5 * Math.min(1, Math.abs(dir) * 2))} 1)`}><path d={P(1)} fill="#4a2a1e" /><path d={P(-1)} fill="#6b3f2a" /><path d={'M' + wg.slice(0, 5).map((p) => `${p[0] * -1} ${p[1] + 9}`).join('L') + 'L' + [...wg.slice(1, 5)].reverse().map((p) => `${p[0] * -0.94} ${p[1] + 34}`).join('L') + 'Z'} fill="#a8683f" /><path d={'M' + wg.slice(0, 5).map((p) => `${p[0]} ${p[1] + 9}`).join('L') + 'L' + [...wg.slice(1, 5)].reverse().map((p) => `${p[0] * 0.94} ${p[1] + 34}`).join('L') + 'Z'} fill="#7a4a30" />
<path d="M-30 30L-66 130L-34 120L-16 142L4 122L28 140L34 116L66 124L30 30Z" fill="#fff6e6" /><path d="M-38 -16C-44 30 -30 70 0 84C30 70 44 30 38 -16Z" fill="#5b3424" /><path d="M-28 -12C-32 -50 -20 -72 4 -76C30 -76 40 -56 36 -30C34 -10 -10 0 -28 -12Z" fill="#fffaf0" /><path d="M30 -64C56 -62 66 -46 60 -28C52 -38 44 -40 34 -40Z" fill="#f2b02e" /><circle cx={20} cy={-54} r={5.5} fill="#2a1710" /><path d="M8 -64L32 -58" stroke="#8a6a50" strokeWidth={4} /></g>
      </svg>
    </AbsoluteFill>
  );
};
