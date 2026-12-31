import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Jambatan angkat terusan kota: dua daun naik, bot berhias lalu, daun turun semula. Cukil kayu dua blok. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const IN = '#1c2a5e', CR = '#f4e6c8', OR = '#e8752f', SK = '#8fb7c9';
const r = mulberry32(3671);
const g = (x: number, y: number, a: number, l: number, w: number) => { const c = Math.cos(a) * l / 2, s = Math.sin(a) * l / 2, nx = -Math.sin(a) * w, ny = Math.cos(a) * w; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Q${(x + nx).toFixed(1)} ${(y + ny).toFixed(1)} ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}Q${(x - nx * 0.4).toFixed(1)} ${(y - ny * 0.4).toFixed(1)} ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
const ease = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const SKY = N(210, (i) => g(r() * W, 30 + r() * 480, Math.sin(i) * 0.06, 90 + r() * 200, 2 + r() * 4)).join('');
const WAT = N(20, (j) => N(8, () => ({x: r() * 960, y: 852 + j * 12, l: 50 + r() * 90, w: 3 + j * 0.24, p: r(), k: j % 2 ? 1 : -1}))).flat();
const HS = [[-20, 150, 330, 0], [130, 128, 410, 1], [258, 140, 360, 2], [398, 116, 300, 0], [1406, 124, 320, 1], [1530, 142, 420, 2], [1672, 126, 350, 0], [1798, 150, 390, 1]];
export const M367Drawbridge: React.FC = () => {
  const t = useT(), op = ease((t - 0.08) / 0.2) - ease((t - 0.72) / 0.2), A = op * 62, bx = -420 + t * 2760, bob = wave(t, 4) * 5;
  const Leaf = ({s}: {s: number}) => <g transform={`translate(${960 + s * 330} 690) scale(${-s} 1)`}>
    <g transform={`rotate(${-A})`}><path d="M-10 -16H330V14H-10Z" fill={OR} stroke={IN} strokeWidth={7} /><path d={N(11, (i) => `M${10 + i * 30} -16V14`).join('')} stroke={IN} strokeWidth={5} /><path d="M10 -16V-62H322V-16M10 -40H322" stroke={IN} strokeWidth={7} fill="none" /><path d={N(5, (i) => g(40 + i * 62, 8, 0, 44, 5)).join('')} fill={IN} /></g></g>;
  const Tower = ({s}: {s: number}) => { const px = 960 + s * 330, a = A * Math.PI / 180, ex = px - s * Math.cos(a) * 300, ey = 690 - Math.sin(a) * 300 - 16, bmx = px - s * Math.cos(a) * 250, bmy = 352 - Math.sin(a) * 250, cx = px + s * Math.cos(a) * 190, cy = 352 + Math.sin(a) * 190; return <g><path d={`M${bmx} ${bmy}L${ex} ${ey}`} stroke={IN} strokeWidth={6} /><path d={`M${bmx} ${bmy}L${cx} ${cy}`} stroke={IN} strokeWidth={34} strokeLinecap="round" /><path d={`M${bmx} ${bmy}L${cx} ${cy}`} stroke={CR} strokeWidth={18} strokeLinecap="round" /><rect x={cx - 42} y={cy - 26} width={84} height={64} fill={OR} stroke={IN} strokeWidth={7} /><path d={N(4, (i) => g(cx + 8, cy - 10 + i * 13, 0, 56, 5)).join('')} fill={IN} />
    <path d={`M${px - 40} 850L${px - 24} 330H${px + 24}L${px + 40} 850H${px + 16}L${px + 8} 380H${px - 8}L${px - 16} 850Z`} fill={CR} stroke={IN} strokeWidth={7} /><path d={N(12, (i) => g(px + 20 + i * 1.2, 400 + i * 36, 1.5, 34, 6)).join('') + g(px, 480, 0, 40, 7) + g(px, 600, 0, 50, 7)} fill={IN} /><circle cx={px} cy={352} r={22} fill={OR} stroke={IN} strokeWidth={7} /><g transform={`translate(${px} 312) rotate(${wave(t, 2, s * 0.2) * 6})`}><path transform="translate(0 -34) scale(0.24) rotate(-20)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill={OR} stroke={IN} strokeWidth={16} /></g></g>; };
  return (
    <AbsoluteFill style={{background: CR}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={860} fill={SK} /><path d={SKY} fill={CR} opacity={0.85} /><path d={N(90, (i) => g((i * 211) % W, 60 + (i * 83) % 420, 0.04, 70 + (i % 5) * 20, 2)).join('')} fill={IN} opacity={0.45} />
        {/* rumah terusan */}
        {HS.map(([x, w, h, k], i) => { const y = 780 - h; return <g key={i}><path d={k === 0 ? `M${x} 780V${y}H${x + w * 0.18}V${y - 30}H${x + w * 0.34}V${y - 60}H${x + w * 0.66}V${y - 30}H${x + w * 0.82}V${y}H${x + w}V780Z` : k === 1 ? `M${x} 780V${y}C${x + w * 0.1} ${y - 50} ${x + w * 0.38} ${y - 30} ${x + w / 2} ${y - 86}C${x + w * 0.62} ${y - 30} ${x + w * 0.9} ${y - 50} ${x + w} ${y}V780Z` : `M${x} 780V${y}L${x + w / 2} ${y - 70}L${x + w} ${y}V780Z`} fill={i % 3 === 1 ? OR : CR} stroke={IN} strokeWidth={7} /><path d={N(Math.floor(h / 15), (q) => g(x + w * 0.84, y + 14 + q * 15, 0.03, w * 0.28, 5)).join('')} fill={IN} />{N(3, (q) => N(2, (z) => <path key={q + '-' + z} d={`M${x + 18 + z * 44} ${y + 76 + q * 92}v-36a14 16 0 0 1 28 0v36z`} fill={(q + z + i) % 3 ? IN : '#ffd070'} stroke={IN} strokeWidth={5} opacity={(q + z + i) % 3 ? 1 : 0.8 + 0.2 * wave(t, 2, i * 0.2)} />))}</g>; })}
        {/* masjid di hujung terusan */}
        <path d="M850 780V600H880C862 530 930 510 960 452C990 510 1058 530 1040 600H1070V780Z" fill={CR} stroke={IN} strokeWidth={6} /><path d={N(8, (i) => g(1014, 610 + i * 20, 0, 70, 5)).join('') + N(6, (i) => g(1000 - i * 5, 590 - i * 16, 0.3, 50 - i * 6, 5)).join('')} fill={IN} />{[800, 1120].map((x) => <path key={x} d={`M${x - 11} 780V480H${x - 18}V466H${x - 9}L${x} 396L${x + 9} 466H${x + 18}V480H${x + 11}V780Z`} fill={CR} stroke={IN} strokeWidth={6} />)}
        <path d="M0 780H640V862H0ZM1280 780H1920V862H1280Z" fill={CR} stroke={IN} strokeWidth={7} /><path d={N(44, (i) => { const x = i < 22 ? 20 + i * 29 : 1290 + (i - 22) * 29; return g(x, 800 + (i % 3) * 22, 0, 26, 6); }).join('')} fill={IN} /><path d="M0 690H640V780H0ZM1280 690H1920V780H1280Z" fill={OR} opacity={0.001} /><path d="M0 672H640V704H0ZM1280 672H1920V704H1280Z" fill={OR} stroke={IN} strokeWidth={7} /><path d={N(16, (i) => `M${16 + i * 40} 672V624M${1296 + i * 40} 672V624`).join('') + 'M0 624H640M1280 624H1920'} stroke={IN} strokeWidth={7} fill="none" /><path d={N(4, (i) => `M${40 + i * 160} 780V704M${1330 + i * 160} 780V704`).join('')} stroke={IN} strokeWidth={14} />
        <rect y={850} width={W} height={240} fill={IN} />
        <Leaf s={1} /><Leaf s={-1} />
        {/* bot */}
        <g transform={`translate(${bx} ${846 + bob}) rotate(${wave(t, 3) * 1.2})`}><path d="M-210 -10C-180 70 170 70 230 -30L180 -16H-190Z" fill={OR} stroke={IN} strokeWidth={8} /><path d={N(9, (i) => g(-140 + i * 38, 20 + (i % 2) * 12, 0, 34, 6)).join('')} fill={IN} /><path d="M-110 -14V-92H70V-14Z" fill={CR} stroke={IN} strokeWidth={7} /><path d="M-130 -92H90L74 -116H-114Z" fill={IN} />{N(4, (i) => <rect key={i} x={-94 + i * 42} y={-76} width={28} height={34} fill="#ffd070" stroke={IN} strokeWidth={5} />)}<path d="M130 -20V-330M-180 -14L130 -330L210 -26" stroke={IN} strokeWidth={6} fill="none" />{N(12, (i) => { const u = (i + 0.5) / 12, L = u < 0.62, x = L ? -180 + (u / 0.62) * 310 : 130 + ((u - 0.62) / 0.38) * 80, y = L ? -14 - (u / 0.62) * 316 : -330 + ((u - 0.62) / 0.38) * 304; return <path key={i} transform={`translate(${x} ${y}) rotate(${wave(t, 3, i * 0.1) * 14})`} d="M-11 0H11L15 14L9 32H-9L-15 14Z" fill={i % 2 ? '#ffd070' : CR} stroke={IN} strokeWidth={4} />; })}</g>
        <Tower s={1} /><Tower s={-1} />
        {N(2, (c) => WAT.map((q, i) => { const x = ((q.x + q.k * t * 960 + 1920) % 960) + c * 960; return <path key={c + '-' + i} d={g(x, q.y + wave(t, 2, q.p) * 3, 0, q.l, q.w)} fill={i % 7 === 0 ? OR : i % 3 ? CR : SK} />; }))}{N(3, (c) => <path key={c} d={WAT.slice(0, 1).map((q) => g(q.x + c * 960 - 960, 860, 0, 60, 4)).join('')} fill={CR} opacity={0} />)}
        {N(8, (i) => { const x = bx - 200 - i * 44; return <path key={i} d={g(x, 884 + (i % 2) * 14 + i * 3, 0.1, 80, 7)} fill={CR} opacity={1 - i / 9} />; })}
        <rect x={8} y={8} width={W - 16} height={H - 16} fill="none" stroke={IN} strokeWidth={16} />
      </svg>
    </AbsoluteFill>
  );
};
void TAU;
