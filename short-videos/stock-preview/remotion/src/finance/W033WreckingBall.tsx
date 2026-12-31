import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Risograph dua warna: bola perobohan berayun dan menghentam bar carta yang disusun daripada blok; blok kembali ke tempat. */
const r = mulberry32(10), GY = 930, S = 92, PXX = 700, PYY = 60, L = 640;
const BK = [7, 6, 5, 4].flatMap((n, c) => Array.from({length: n}, (_, j) => ({x: 1180 + c * 122, y: GY - S / 2 - j * S, c, j, a: r(), b: r(), k: r() > 0.5})));
const DOTS = (id: string, c: string, s: number, q: number, a: number) => <pattern id={id} width={s} height={s} patternUnits="userSpaceOnUse" patternTransform={`rotate(${a})`}><circle cx={s / 2} cy={s / 2} r={q} fill={c} /></pattern>;
const SP = Array.from({length: 420}, () => ({x: r() * W, y: r() * H, s: 1 + r() * 2.4, o: 0.12 + r() * 0.3}));
const ez = (u: number) => { const v = Math.max(0, Math.min(1, u)); return v * v * (3 - 2 * v); };
export const W033WreckingBall: React.FC = () => {
  const t = useT(), ang = -0.86 * Math.cos(TAU * t) + 0.02;
  const bx = PXX + L * Math.sin(ang), by = PYY + L * Math.cos(ang), HIT = 0.36, red = '#ef4a3c', blue = '#23408e';
  const blk = BK.map((b) => { const s = HIT + b.c * 0.022 + Math.abs(b.j - 3) * 0.006, u = Math.max(0, (t - s) / 0.62), back = ez((t - 0.7 - b.j * 0.022 - b.c * 0.01) / 0.13), v = 330 + b.a * 420, fly = Math.min(u, 0.5), yy = Math.min(GY - S / 2 - (b.a * 40), b.y - (520 + b.b * 640) * fly + 5200 * fly * fly);
    const x = b.x + v * (1 - Math.exp(-fly * 7)) * (b.j > 0 ? 1 : 0.35), rot = (b.k ? 1 : -1) * 260 * (1 - Math.exp(-fly * 7)) * (b.j > 0 ? 1 : 0.2); return {...b, X: x + (b.x - x) * back, Y: (u > 0 ? yy : b.y) + (b.y - (u > 0 ? yy : b.y)) * back - Math.sin(back * Math.PI) * 120, R: u > 0 ? rot * (1 - back) : 0}; });
  const chain = Array.from({length: 17}, (_, i) => i);
  return (
    <AbsoluteFill style={{background: '#f3ead8'}}>
      <svg width={W} height={H}>
        <defs>{DOTS('w33b', blue, 13, 3.6, 25)}{DOTS('w33l', blue, 15, 2.2, 25)}{DOTS('w33r', red, 13, 3.4, 65)}{DOTS('w33w', '#f3ead8', 13, 3, 25)}</defs>
        <circle cx={1500} cy={330} r={235} fill={red} opacity={0.9} /><circle cx={1508} cy={334} r={235} fill="url(#w33w)" opacity={0.5} />
        {[0, 1, 2].map((i) => { const x = ((i * 760 - t * 2280) % 2280 + 2280) % 2280 - 300; return <path key={i} transform={`translate(${x} ${150 + i * 70})`} d="M0 40a34 34 0 0 1 20 -64a56 56 0 0 1 104 -14a44 44 0 0 1 76 78Z" fill="url(#w33l)" />; })}
        <path d={`M0 ${GY}V760H90V700H170V790H260V650H340V740H430V${GY}Z`} fill="url(#w33b)" opacity={0.75} /><path d={`M0 ${GY}V764H94V704H174V794H264V654H344V744H434V${GY}`} fill="none" stroke={blue} strokeWidth={4} opacity={0.6} />
        <rect y={GY} width={W} height={150} fill={blue} /><rect y={GY + 4} width={W} height={150} fill="url(#w33w)" opacity={0.25} />
        <g stroke={blue} strokeWidth={13} fill="none" strokeLinejoin="round"><path d="M270 930L640 40M350 930L720 40" />{Array.from({length: 9}, (_, i) => { const u = i / 9, v = (i + 1) / 9; return <path key={i} strokeWidth={7} d={`M${270 + 370 * u} ${930 - 890 * u}L${350 + 370 * v} ${930 - 890 * v}M${350 + 370 * u} ${930 - 890 * u}L${270 + 370 * v} ${930 - 890 * v}`} />; })}<path d="M120 700L680 44" strokeWidth={5} /></g>
        <rect x={80} y={760} width={330} height={120} rx={14} fill={red} /><rect x={86} y={764} width={330} height={120} rx={14} fill="url(#w33b)" opacity={0.5} /><rect x={296} y={690} width={114} height={130} rx={10} fill={red} /><rect x={316} y={710} width={72} height={60} rx={6} fill="#f3ead8" />
        <rect x={60} y={874} width={380} height={62} rx={31} fill={blue} />{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={98 + i * 76} cy={905} r={20} fill="#f3ead8" />)}
        {blk.map((b, i) => <g key={i} transform={`translate(${b.X} ${b.Y}) rotate(${b.R})`}><rect x={-50} y={-S / 2} width={100} height={S - 4} rx={5} fill={b.c % 2 ? blue : red} /><rect x={-44} y={-S / 2 + 5} width={100} height={S - 4} rx={5} fill={b.c % 2 ? 'url(#w33w)' : 'url(#w33b)'} opacity={b.c % 2 ? 0.35 : 0.55} /><path d={`M-34 ${-S / 2 + 14}H20`} stroke="#f3ead8" strokeWidth={7} strokeLinecap="round" opacity={0.8} /></g>)}
        <circle cx={PXX} cy={PYY} r={24} fill={red} stroke={blue} strokeWidth={9} />
        {chain.map((i) => { const u = (i + 0.5) / 17, x = PXX + (L - 120) * u * Math.sin(ang), y = PYY + (L - 120) * u * Math.cos(ang); return <ellipse key={i} cx={x} cy={y} rx={i % 2 ? 6 : 12} ry={20} transform={`rotate(${-ang * 57.3} ${x} ${y})`} fill={i % 2 ? blue : 'none'} stroke={blue} strokeWidth={7} />; })}
        <g transform={`translate(${bx} ${by}) rotate(${-ang * 57.3})`}><rect x={-24} y={-136} width={48} height={36} rx={8} fill={blue} /><circle r={112} fill={blue} /><path d="M-86 -50A100 100 0 0 1 -20 -98" stroke="#f3ead8" strokeWidth={13} strokeLinecap="round" fill="none" /><circle cx={7} cy={5} r={112} fill="url(#w33r)" opacity={0.6} /></g>
        {t > HIT - 0.01 && t < HIT + 0.14 && Array.from({length: 12}, (_, i) => { const q = (t - HIT + 0.01) / 0.15, an = -1.5 + i * 0.27, d = 70 + q * 220; return <path key={i} d={`M${1140 + Math.cos(an) * d} ${590 + Math.sin(an) * d}l${Math.cos(an) * 70 * (1 - q)} ${Math.sin(an) * 70 * (1 - q)}`} stroke={i % 2 ? red : blue} strokeWidth={13} strokeLinecap="round" />; })}
        {SP.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill={i % 2 ? '#f3ead8' : '#c9bda3'} opacity={s.o} />)}
      </svg>
    </AbsoluteFill>
  );
};
