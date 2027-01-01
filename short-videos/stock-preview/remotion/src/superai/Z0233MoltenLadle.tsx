// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kekunci berkala: kf(t, [masa, nilai], ...) dengan smoothstep, balik ke kekunci pertama di hujung. */
const kf = (t, ...k) => { t = ((t % 1) + 1) % 1; let i = k.length - 1; for (let j = 0; j < k.length; j++) if (k[j][0] <= t) i = j; if (t < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length]; const d = (b[0] - a[0] + 1) % 1 || 1; let u = ((t - a[0] + 1) % 1) / d; u = u * u * (3 - 2 * u); return a[1] + (b[1] - a[1]) * u; };
const P = (p, z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const r = mulberry32(233), CUT = Array.from({length: 260}, () => [r() * W, r() * H, 20 + r() * 90, r()]), SP = Array.from({length: 46}, () => [r(), r(), r()]);
/** Lengan menuang logam lebur bercahaya ke acuan, cetakan blok kayu. */
export const Z0233MoltenLadle: React.FC = () => {
  const t = (useT() + 0.4) % 1;
  const tl = kf(t, [0, 0], [0.16, 1], [0.66, 1], [0.84, 0]), on = Math.min(1, Math.max(0, (tl - 0.55) * 4)), fill = kf(t, [0, 0.1], [0.2, 0.12], [0.68, 1], [0.8, 1], [0.97, 0.1]), lx = 800, ly = 360, a = -tl * 48, lip = [lx + Math.cos(((a + 204) * Math.PI) / 180) * 196, ly + Math.sin(((a + 204) * Math.PI) / 180) * 196], fl = 0.85 + 0.15 * wave(t, 23);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><clipPath id="m"><path d="M350 760H790L740 960H400Z" /></clipPath></defs><rect width={W} height={H} fill="#f3e3c3" /><path d="M0 0H1920V900L1500 880L1100 905L640 884L0 912Z" fill="#17110f" />
{[1, 2, 3, 4].map((i) => <path key={i} d={P(Array.from({length: 48}, (_, k) => { const q = (k / 48) * TAU, R = (210 + i * 130) * (k % 2 ? 1 : 0.9) * (0.9 + 0.1 * on * fl); return [570 + Math.cos(q) * R * 1.15, 700 + Math.sin(q) * R]; }))} fill="none" stroke="#f0701a" strokeWidth={15 - i * 2.6} strokeDasharray={`${70 - i * 8} ${16 + i * 10}`} opacity={(0.3 + 0.6 * on) * (1 - i * 0.12)} />)}
{CUT.map(([x, y, l, o], i) => y < 870 && Math.hypot(x - 570, y - 700) > 300 && <path key={i} d={`M${x} ${y}l${l} ${-3 + o * 6}l${-l} 5Z`} fill="#f3e3c3" opacity={0.28 + o * 0.5} />)}
{[1180, 1480, 1780].map((x, i) => <g key={x}><path d={`M${x} 880V180h46V880Z`} fill="#f3e3c3" /><path d={`M${x + 10} 880V190M${x + 22} 880V190M${x + 31} 880V190`} stroke="#17110f" strokeWidth={4} /><path d={`M${x - 130} 180H${x + 176}V150H${x - 130}Z`} fill="#f3e3c3" /><path d={`M${x} 300L${x - 110} 182M${x + 46} 300L${x + 156} 182`} stroke="#f3e3c3" strokeWidth={13} /></g>)}
<path d="M0 905L640 884L1100 905L1500 880L1920 900V1080H0Z" fill="#8f3410" />{Array.from({length: 26}, (_, i) => <path key={i} d={`M${i * 80 - 30} ${930 + (i % 4) * 34}l90 -6l-88 14Z`} fill="#17110f" />)}
<path d="M300 730H840L770 1000H370Z" fill="#17110f" stroke="#f3e3c3" strokeWidth={9} strokeLinejoin="round" />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${330 + i * 76} 750L${390 + i * 56} 984`} stroke="#f3e3c3" strokeWidth={5} opacity={0.6} />)}<g clipPath="url(#m)"><rect x={340} y={760} width={460} height={210} fill="#3a1408" /><path d={`M340 ${954 - fill * 168}q28 ${10 * wave(t, 6)} 57 0t57 0t57 0t57 0t57 0t57 0t57 0t57 0V970H340Z`} fill="#f0701a" /><path d={`M340 ${966 - fill * 168}q28 ${10 * wave(t, 6, 0.2)} 57 0t57 0t57 0t57 0t57 0t57 0t57 0t57 0V${984 - fill * 168}H340Z`} fill="#ffd05a" /></g>
{on > 0 && <g><path d={`M${lip[0] - 26 * on} ${lip[1] - 4}Q${568 - 30 * on} ${lip[1] + 80} ${570 - 17 * on} ${940 - fill * 160}H${570 + 17 * on}Q${572 + 14 * on} ${lip[1] + 110} ${lip[0] + 26 * on} ${lip[1] + 8}Z`} fill="#f0701a" /><path d={`M${lip[0] - 10 * on} ${lip[1]}Q${562} ${lip[1] + 90} 563 ${930 - fill * 160}H575Q578 ${lip[1] + 110} ${lip[0] + 12 * on} ${lip[1] + 6}Z`} fill="#fff0b0" /></g>}
{on > 0.3 && SP.map(([p, q, s], i) => { const u = (t * 9 + p) % 1, an = -Math.PI * (0.1 + q * 0.8), v = 150 + s * 360; const x = 570 + Math.cos(an) * v * u, y = 930 - fill * 160 + Math.sin(an) * v * u + 420 * u * u; return <path key={i} d="M0 -9L4 0L0 9L-4 0Z" transform={`translate(${x} ${y}) rotate(${i * 40}) scale(${1.5 * (1 - u)})`} fill={i % 3 ? '#ffd05a' : '#f0701a'} />; })}
<path d={`M${lx} ${ly}L1010 190L1310 250`} stroke="#f3e3c3" strokeWidth={76} fill="none" strokeLinejoin="round" /><path d={`M${lx} ${ly}L1010 190L1310 250`} stroke="#17110f" strokeWidth={58} fill="none" strokeLinejoin="round" /><path d={`M${lx + 20} ${ly - 26}L1010 176L1300 234M${lx + 30} ${ly - 8}L1012 194L1300 252`} stroke="#f3e3c3" strokeWidth={6} fill="none" /><path d="M1260 200H1400V880H1240L1260 560Z" fill="#17110f" stroke="#f3e3c3" strokeWidth={9} /><path d="M1290 240H1310V860H1282ZM1336 240H1350V860H1336Z" fill="#f3e3c3" /><circle cx={1010} cy={190} r={50} fill="#f0701a" stroke="#f3e3c3" strokeWidth={9} /><circle cx={1010} cy={190} r={17} fill="#17110f" />
<g transform={`translate(${lx} ${ly}) rotate(${a})`}><path d="M-186 -80H150L126 130Q0 176 -128 130Z" fill="#17110f" stroke="#f3e3c3" strokeWidth={9} strokeLinejoin="round" /><path d="M-206 -92H160V-62H-190Z" fill="#f3e3c3" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${-130 + i * 48} -40L${-104 + i * 38} 128l8 0L${-118 + i * 48} -40Z`} fill="#f3e3c3" />)}<path d="M-160 -92Q0 -74 130 -92Z" fill="#ffd05a" /></g><circle cx={lx} cy={ly} r={40} fill="#f0701a" stroke="#f3e3c3" strokeWidth={9} /><circle cx={lx} cy={ly} r={13} fill="#17110f" />
    </svg></AbsoluteFill>
  );
};
