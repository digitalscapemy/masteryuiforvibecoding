import React from 'react';
import {useT, wave} from '../lib';
import {arr, C, L, P2, rnd, S, win} from './kit1720';

/** Lakaran pensel: roda dalam dirian penjajar, goyangan rim mengecil lalu kembali. */
const GR = '#3a3a3f';
const jit = (seed: number, p: P2[], k = 2.2): P2[] => { const R = rnd(seed, p.length * 2, (r) => (r() - 0.5) * 2 * k); return p.map((q, i) => [q[0] + R[i * 2], q[1] + R[i * 2 + 1]]); };
const sub = (a: P2, b: P2, n = 7): P2[] => arr(n + 1, (i) => [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n]);
const Pen: React.FC<{p: P2[]; s: number; w?: number; c?: string}> = ({p, s, w = 4, c = GR}) => <><path d={C(jit(s, p))} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" opacity={0.85} /><path d={C(jit(s + 50, p, 3.5))} stroke={c} strokeWidth={w * 0.5} fill="none" strokeLinecap="round" opacity={0.5} /></>;
export const P0857TruingStand: React.FC = () => {
  const t = useT(), CX = 1180, CY = 500, am = 1 - win(t, 0.1, 0.45, 0.72, 0.98), wob = (y: number) => 34 * am * Math.sin((y - CY) / 130 + t * 6.2832 * 12), gap = 30 * am * wave(t, 12, 0.3), sq = 0.2;
  const el = (r: number, n = 48): P2[] => arr(n + 1, (i) => { const a = (i / n) * 6.2832, y = CY + r * Math.sin(a); return [CX + r * sq * Math.cos(a) + wob(y) * (r / 400), y] as P2; });
  return <S bg="#f3eee2">
    <defs><pattern id="g" width={60} height={60} patternUnits="userSpaceOnUse"><path d="M60 0H0V60" fill="none" stroke="#c9bfa8" strokeWidth={1.3} /></pattern><pattern id="h" width={12} height={12} patternUnits="userSpaceOnUse" patternTransform="rotate(52)"><path d="M0 6H12" stroke={GR} strokeWidth={2} opacity={0.5} /></pattern></defs>
    <rect width={1920} height={1080} fill="url(#g)" />{rnd(3, 90, (r, i) => <circle key={i} cx={r() * 1920} cy={r() * 1080} r={1 + r() * 2} fill={GR} opacity={0.14} />)}
    {/* tapak dan lengan dirian belakang */}
    <path d={L([[860, 966], [1500, 966], [1560, 1020], [800, 1020]], true)} fill="url(#h)" /><Pen p={[...sub([860, 966], [1500, 966]), ...sub([1500, 966], [1560, 1020], 3), ...sub([1560, 1020], [800, 1020]), ...sub([800, 1020], [860, 966], 3)]} s={2} w={5} />
    <path d={L([[1310, 966], [1380, 966], [1350, 470], [1310, 470]], true)} fill="url(#h)" /><Pen p={[...sub([1310, 966], [1310, 470]), ...sub([1310, 470], [1350, 470], 2), ...sub([1350, 470], [1380, 966])]} s={5} w={5} />
    {/* roda condong */}
    <g>{arr(28, (i) => { const a = (i / 28) * 6.2832 + t * 6.2832 * 2, y = CY + 372 * Math.sin(a); return <path key={i} d={`M${CX + (i % 2 ? 34 : -34)} ${CY + 12 * Math.sin(a)}L${CX + 372 * sq * Math.cos(a) + wob(y) * 0.93} ${y}`} stroke={GR} strokeWidth={2.2} opacity={0.75} />; })}<path d={C(el(410))} fill="none" stroke="#f3eee2" strokeWidth={44} /><Pen p={el(432)} s={11} w={5} /><Pen p={el(388)} s={13} w={5} /><path d={C(el(410))} fill="none" stroke={GR} strokeWidth={34} opacity={0.16} /><path d={C(el(410))} fill="none" stroke="#d1352b" strokeWidth={5} strokeDasharray="6 86" strokeDashoffset={-t * 92 * 20} strokeLinecap="round" />{arr(9, (i) => { const y = CY - 300 + i * 74; return <path key={i} d={`M${CX + 410 * sq * Math.sqrt(Math.max(0, 1 - ((y - CY) / 410) ** 2)) + wob(y) - 14} ${y}l28 -9`} stroke={GR} strokeWidth={3} opacity={0.5} />; })}</g>
    <Pen p={[...sub([1060, 488], [1330, 488]), ...sub([1330, 488], [1330, 512], 2), ...sub([1330, 512], [1060, 512])]} s={17} w={5} /><path d="M1060 488H1330V512H1060Z" fill="url(#h)" /><circle cx={1180} cy={500} r={42} fill="#f3eee2" /><Pen p={arr(13, (i) => [1180 + 42 * Math.cos(i * 0.5236), 500 + 42 * Math.sin(i * 0.5236)])} s={19} w={5} />
    {/* lengan depan */}
    <path d={L([[990, 966], [1066, 966], [1076, 470], [1032, 470]], true)} fill="#f3eee2" /><path d={L([[1040, 966], [1066, 966], [1076, 470], [1058, 470]], true)} fill="url(#h)" /><Pen p={[...sub([990, 966], [1032, 470]), ...sub([1032, 470], [1076, 470], 2), ...sub([1076, 470], [1066, 966])]} s={23} w={6} /><Pen p={arr(9, (i) => [1054 + 20 * Math.cos(i * 0.785), 500 + 20 * Math.sin(i * 0.785)])} s={29} w={5} />
    {/* tolok penjajar */}
    {[-1, 1].map((s) => <g key={s}><Pen p={[...sub([1180 + s * 250, 800], [1180 + s * 132, 800]), ...sub([1180 + s * 132, 800], [1180 + s * 98, 778], 2)]} s={31 + s} w={8} c="#d1352b" /></g>)}
    {/* dail */}
    <circle cx={470} cy={500} r={210} fill="#f9f6ee" /><Pen p={arr(33, (i) => [470 + 210 * Math.cos(i * 0.19635), 500 + 210 * Math.sin(i * 0.19635)])} s={41} w={6} />{arr(21, (i) => { const a = -2.6 + i * 0.208, k = i % 5 ? 20 : 40; return <path key={i} d={`M${470 + 186 * Math.sin(a)} ${500 - 186 * Math.cos(a)}L${470 + (186 - k) * Math.sin(a)} ${500 - (186 - k) * Math.cos(a)}`} stroke={i === 10 ? '#d1352b' : GR} strokeWidth={i % 5 ? 3 : 6} strokeLinecap="round" />; })}
    <g transform={`rotate(${gap * 2.4} 470 500)`}><path d="M462 540L470 340L478 540Z" fill="#d1352b" /></g><circle cx={470} cy={500} r={15} fill={GR} /><path d="M470 712V800" stroke={GR} strokeWidth={9} /><Pen p={[...sub([470, 800], [700, 860], 4), ...sub([700, 860], [928, 800], 4)]} s={47} w={4} />
    <g transform={`translate(1560 300) rotate(${win(t, 0.12, 0.2, 0.4, 0.48) * 50 * wave(t, 6)})`}><Pen p={arr(17, (i) => [64 * Math.cos(i * 0.3927), 64 * Math.sin(i * 0.3927)])} s={53} w={6} /><path d="M-16 -64V-24H16V-64" stroke={GR} strokeWidth={6} fill="#f3eee2" /><path d="M-40 30A50 50 0 0 0 40 30Z" fill="url(#h)" /></g>
  </S>;
};
