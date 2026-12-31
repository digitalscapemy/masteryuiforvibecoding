import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lukisan berus: jambatan kayu berbumbung merah merentasi sungai desa musim luruh; air mengalir memecahkan pantulan, daun gugur dan hanyut. */
const WL = 700; // garis air
const rnd = mulberry32(2680);
const SKYS = Array.from({length: 150}, () => ({x: rnd() * W, y: rnd() * 430, l: 120 + rnd() * 320, w: 12 + rnd() * 34, c: rnd(), b: rnd() * 30 - 15}));
const SC = ['#9cc4d4', '#b8d6d8', '#d9e4d2', '#f3e3bd', '#f9d6a2'];
const LEAF = ['#e8902c', '#d4602a', '#f2bb45', '#b8402c', '#f6d470', '#c97a2a'];
const TREES = Array.from({length: 26}, (_, i) => { const x = i * 78 - 20 + rnd() * 40, side = Math.abs(x - 960) > 640 ? 1 : 0; return {x, y: 560 - side * 14 + rnd() * 16, s: 0.75 + rnd() * 0.5 + side * 0.35, p: rnd(), k: Math.floor(rnd() * 6), d: Array.from({length: 30}, () => ({a: rnd() * TAU, r: Math.sqrt(rnd()), l: 16 + rnd() * 22, c: Math.floor(rnd() * 3)}))}; }).filter((t) => Math.abs(t.x - 960) > 500);
const BANK = Array.from({length: 150}, () => ({x: rnd() * W, y: rnd(), l: 30 + rnd() * 80, c: Math.floor(rnd() * 5)}));
const FLOW = Array.from({length: 150}, () => ({x: rnd(), y: rnd(), l: 60 + rnd() * 200, k: 1 + Math.floor(rnd() * 2), w: 3 + rnd() * 8, c: Math.floor(rnd() * 5)}));
const FALL = Array.from({length: 38}, () => ({x: rnd() * W, p: rnd(), k: 1 + Math.floor(rnd() * 2), s: 0.7 + rnd() * 0.8, c: Math.floor(rnd() * 6), a: rnd() * 360, w: 40 + rnd() * 80}));
const DRIFT = Array.from({length: 22}, () => ({x: rnd(), y: 750 + rnd() * 290, s: 0.8 + rnd() * 0.7, c: Math.floor(rnd() * 6), a: rnd() * 360}));
const lf = 'M-13 0Q-5 -10 0 -13Q6 -9 13 0Q6 8 0 10Q-6 8 -13 0Z';
const PLK = Array.from({length: 40}, () => rnd());

const Tree: React.FC<{o: (typeof TREES)[0]; t: number}> = ({o, t}) => { const b = Math.floor(o.k / 2) * 2, w = wave(t, 1, o.p) * 4; return <g transform={`translate(${o.x} ${o.y}) scale(${o.s})`}><path d={`M-7 60C-5 0 -8 -40 -22 -90M-4 0C2 -40 10 -70 26 -100M-5 60C-3 10 -2 -50 ${w * 0.5} -130`} stroke="#5a3a2c" strokeWidth={9} fill="none" strokeLinecap="round" /><g transform={`translate(${w} -118)`}><ellipse rx={76} ry={86} fill={LEAF[b]} opacity={0.9} />{o.d.map((d, i) => { const x = Math.cos(d.a) * d.r * 84, y = Math.sin(d.a) * d.r * 94; return <path key={i} d={`M${x} ${y}q${d.l * 0.5} ${-d.l * 0.5} ${d.l} ${-2}`} stroke={LEAF[(b + d.c) % 6]} strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.85} />; })}</g></g>; };

/** segala yang berada di atas garis air; dipakai dua kali (asal + pantulan) */
const Scene: React.FC<{t: number}> = ({t}) => (
  <g>
    <path d="M0 520C240 420 460 430 660 480S1080 430 1300 440S1720 470 1920 420V720H0Z" fill="#8fa9a2" /><path d="M0 560C300 490 560 500 800 530S1500 480 1920 510V720H0Z" fill="#b08a52" />
    {TREES.map((o, i) => <Tree key={i} o={o} t={t} />)}
    <path d={`M-10 ${WL}V600C160 590 330 602 450 640L520 ${WL}ZM1930 ${WL}V596C1770 590 1600 600 1480 640L1400 ${WL}Z`} fill="#7d7a3c" />
    {BANK.map((b, i) => { const left = b.x < 960, x = left ? b.x * 0.48 : 1440 + (b.x - 960) * 0.5, top = left ? 604 + (x / 460) * 34 : 638 - ((x - 1440) / 480) * 36, y = top + 6 + b.y * (WL - 14 - top); return <path key={i} d={`M${x} ${y}q${b.l / 2} -7 ${b.l} 0`} stroke={['#a3963f', '#5f6b34', '#c9a544', '#8a5a2c', '#d9822e'][b.c]} strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.75} />; })}
    {/* tembok batu penyokong */}
    {[[440, 560], [1360, 1480]].map(([a, b], k) => <g key={k}><path d={`M${a} ${WL + 4}L${a + 10} 598H${b - 10}L${b} ${WL + 4}Z`} fill="#8d867c" />{Array.from({length: 12}, (_, i) => <ellipse key={i} cx={a + 22 + (i % 4) * 26 + (Math.floor(i / 4) % 2) * 10} cy={618 + Math.floor(i / 4) * 30} rx={15} ry={11} fill={['#a69f92', '#77716a', '#bdb5a5'][i % 3]} />)}</g>)}
    {/* badan jambatan */}
    <path d="M470 598L500 392H1420L1450 598Z" fill="#8f2f28" />{Array.from({length: 34}, (_, i) => { const q = i / 34, x0 = 500 + q * 920, x1 = 470 + q * 980; return <path key={i} d={`M${x0} 392L${x1} 598H${x1 + 27}L${x0 + 26} 392Z`} fill={PLK[i] > 0.6 ? '#a83a30' : PLK[i] > 0.3 ? '#9a332b' : '#842a25'} />; })}
    {Array.from({length: 7}, (_, i) => { const x = 590 + i * 112; return <g key={i}><rect x={x} y={438} width={74} height={62} fill="#2f1a18" /><path d={`M${x} 438L${x + 74} 500M${x + 74} 438L${x} 500`} stroke="#c25a42" strokeWidth={8} /><rect x={x} y={438} width={74} height={62} fill="none" stroke="#f0dcb4" strokeWidth={7} /></g>; })}
    <path d="M462 586H1458V616H462Z" fill="#4a2a20" /><path d="M462 590H1458" stroke="#c98a55" strokeWidth={5} />
    {/* bumbung */}
    <path d="M440 404L524 268H1396L1480 404Z" fill="#5d5560" />{Array.from({length: 9}, (_, r) => { const y = 282 + r * 14, q = (y - 268) / 136; return <path key={r} d={`M${524 - q * 84 + 6} ${y}H${1396 + q * 84 - 6}`} stroke={r % 2 ? '#7b7280' : '#4a434e'} strokeWidth={9} strokeDasharray={`${40 + (r % 3) * 9} 8`} opacity={0.8} />; })}<path d="M518 268H1402" stroke="#a79ca6" strokeWidth={10} strokeLinecap="round" /><path d="M436 406H1484" stroke="#f0dcb4" strokeWidth={9} strokeLinecap="round" />
    <path d="M540 290C700 280 860 284 1000 282" stroke="#ffd9a0" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.35} />
    {/* daun di atas bumbung */}
    {Array.from({length: 22}, (_, i) => <path key={i} transform={`translate(${480 + ((i * 173) % 950)} ${300 + ((i * 37) % 96)}) rotate(${i * 47})`} d={lf} fill={LEAF[i % 6]} opacity={0.9} />)}
  </g>
);

export const F268CoveredBridge: React.FC = () => {
  const t = useT(), SL = 20, sh = (H - WL) / SL;
  return (
    <AbsoluteFill style={{background: '#cfe0d8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="k268" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8dbbd0" /><stop offset=".6" stopColor="#e6e4c8" /><stop offset="1" stopColor="#fbd79c" /></linearGradient>
          <linearGradient id="w268" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6d8f97" stopOpacity=".18" /><stop offset=".55" stopColor="#3f6f84" stopOpacity=".5" /><stop offset="1" stopColor="#1f4a60" stopOpacity=".86" /></linearGradient>
          <g id="sc268"><Scene t={t} /></g>
          {Array.from({length: SL}, (_, i) => <clipPath key={i} id={`sl268${i}`}><rect x={-60} y={WL + i * sh - 0.6} width={W + 120} height={sh + 1.2} /></clipPath>)}
        </defs>
        <rect width={W} height={WL} fill="url(#k268)" />
        {SKYS.map((s, i) => <path key={i} d={`M${s.x - 160 + wave(t, 1, s.c) * 14} ${s.y}q${s.l / 2} ${s.b} ${s.l} 0`} stroke={SC[Math.min(4, Math.floor((s.y / 430) * 4 + s.c * 1.3))]} strokeWidth={s.w} strokeLinecap="round" fill="none" opacity={0.5} />)}
        <use href="#sc268" />
        {/* pantulan dipotong jalur, setiap jalur beralun */}
        <rect y={WL} width={W} height={H - WL} fill="#d8cfa6" />
        {Array.from({length: SL}, (_, i) => { const q = (i + 1) / SL, dx = wave(t, 3, i * 0.19) * (3 + q * 17) + wave(t, 5, i * 0.31) * q * 7; return <g key={i} clipPath={`url(#sl268${i})`}><use href="#sc268" transform={`translate(${dx} ${WL * 1.86}) scale(1 -.86)`} /></g>; })}
        <rect y={WL} width={W} height={H - WL} fill="url(#w268)" />
        {/* aliran sapuan berus */}
        {FLOW.map((f, i) => { const y = WL + 12 + f.y ** 1.3 * 356, z = 0.35 + ((y - WL) / 380) * 1.1, x = ((f.x + t * f.k) % 1) * (W + 600) - 300, l = f.l * z; return <path key={i} d={`M${x} ${y}q${l / 2} ${-6 * z} ${l} 0`} stroke={['#eef6ec', '#a9c9cf', '#2f5f76', '#f6d9a0', '#5f93a5'][f.c]} strokeWidth={f.w * z} strokeLinecap="round" fill="none" opacity={0.5} />; })}
        {/* batu sungai + buih */}
        {[[250, 880, 1.2], [1560, 830, 0.9], [1690, 1000, 1.6], [620, 1010, 1.3]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-70 14C-66 -26 -20 -44 20 -38C56 -32 74 -8 76 14Z" fill="#6f6a66" /><path d="M-44 -10C-28 -32 6 -38 34 -28" stroke="#b9b1a4" strokeWidth={11} strokeLinecap="round" fill="none" /><path d={`M-84 16q${40 + wave(t, 4, i * 0.2) * 8} -9 80 0t86 0`} stroke="#f2f8f0" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.85} /></g>)}
        {DRIFT.map((d, i) => { const x = ((d.x + t) % 1) * (W + 200) - 100; return <g key={i} transform={`translate(${x} ${d.y + wave(t, 3, d.x) * 5}) rotate(${d.a + wave(t, 2, d.x) * 26}) scale(${d.s * 1.35} ${d.s * 0.8})`}><path d={lf} fill="#16394a" opacity={0.35} transform="translate(3 8)" /><path d={lf} fill={LEAF[d.c]} /></g>; })}
        {FALL.map((f, i) => { const q = (t * f.k + f.p) % 1, y = -40 + q * 860, x = f.x + Math.sin(q * TAU * 2 + f.p * 9) * f.w - q * 90; return <path key={i} transform={`translate(${x} ${y}) rotate(${f.a + q * 360}) scale(${f.s * Math.min(1, (1 - q) * 9)} ${f.s * (0.45 + 0.55 * Math.abs(Math.sin(q * 14 + f.p * 5))) * Math.min(1, (1 - q) * 9)})`} d={lf} fill={LEAF[f.c]} />; })}
      </svg>
    </AbsoluteFill>
  );
};
