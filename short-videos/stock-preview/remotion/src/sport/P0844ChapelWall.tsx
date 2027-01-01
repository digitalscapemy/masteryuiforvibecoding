import React from 'react';
import {useT, wave} from '../lib';
import {along, arr, Bike, C, L, mod, P2, rnd, S, spl} from './kit1720';

/** Ukiran kayu: tembok cerun batu bulat ke kapel di puncak bukit. */
const IK = '#15170f', PA = '#f1e6c8', GR = '#6f7f3a';
const RD = spl([[-160, 1000], [300, 960], [760, 900], [1080, 800], [1260, 680], [1360, 560], [1470, 450], [1560, 392]], 14), wd = (y: number) => 30 + ((y - 380) / 620) * 110;
export const P0844ChapelWall: React.FC = () => {
  const t = useT(), up = RD.map((p) => [p[0], p[1] - wd(p[1]) * 0.45] as P2), dn = RD.map((p) => [p[0] + wd(p[1]) * 0.28, p[1] + wd(p[1]) * 0.45] as P2), bl = 24 * wave(t, 4);
  return <S bg={PA}>
    {/* langit cungkil */}
    {arr(30, (i) => <path key={i} d={C(arr(13, (k) => [k * 165 - 30, 20 + i * 24 + 16 * Math.sin(k * 0.9 + i * 0.35 + Math.sin(i)) + 5 * wave(t, 1, k * 0.1 + i * 0.05)] as P2))} stroke={IK} strokeWidth={1.5 + 5 * (1 - i / 30)} fill="none" strokeDasharray={`${180 + (i * 53) % 160} ${12 + (i * 17) % 30}`} strokeLinecap="round" opacity={0.85} />)}
    <circle cx={470} cy={270} r={150} fill={PA} /><circle cx={470} cy={270} r={120} fill="#d9a441" />{arr(40, (i) => <path key={i} d={`M${470 + 138 * Math.cos(i * 0.157)} ${270 + 138 * Math.sin(i * 0.157)}L${470 + (176 + 16 * wave(t, 2, i * 0.25)) * Math.cos(i * 0.157)} ${270 + (176 + 16 * wave(t, 2, i * 0.25)) * Math.sin(i * 0.157)}`} stroke={IK} strokeWidth={5} strokeLinecap="round" />)}
    {/* bukit */}
    <path d={C([[-20, 800], [300, 780], [700, 720], [1000, 600], [1250, 430], [1450, 360], [1620, 350], [1800, 420], [1940, 520]]) + 'V1100H-20Z'} fill={GR} stroke={IK} strokeWidth={9} />
    {rnd(5, 190, (r) => { const x = r() * 1900, top = 820 - 470 * Math.exp(-(((x - 1560) / 620) ** 2)), y = top + 20 + r() * (1060 - top); return {x, y, s: 0.5 + r()}; }).sort((a, b) => a.y - b.y).map((a, i) => <path key={i} d={`M${a.x} ${a.y}q${14 * a.s + 3 * wave(t, 2, a.x / 600)} ${-28 * a.s} ${34 * a.s} ${-34 * a.s}q${-8 * a.s} ${20 * a.s} ${-34 * a.s} ${34 * a.s}`} fill={i % 3 ? IK : PA} />)}
    {/* jalan batu */}
    <path d={L([...up, ...dn.slice().reverse()], true)} fill={IK} stroke={IK} strokeWidth={14} strokeLinejoin="round" />
    {arr(66, (i) => { const q = (i / 66) ** 0.78; return arr(5, (j) => { const [x, y, a] = along(RD, q), w = wd(y), o = (j - 2) / 5; return <ellipse key={i + '-' + j} cx={x + o * w * 0.3 + (j % 2) * w * 0.12} cy={y + o * w * 0.86} rx={w * 0.145} ry={w * 0.07} fill={(i * 3 + j * 5) % 7 ? PA : '#cdbd93'} transform={`rotate(${(a * 57.3) * 0.6} ${x} ${y})`} />; }); })}
    {/* kapel */}
    <g transform="translate(1610 356)" stroke={IK} strokeWidth={8} strokeLinejoin="round"><path d="M-20 0V-120L60 -176L140 -120V0Z" fill={PA} /><path d="M-38 -112L60 -184L158 -112L60 -150Z" fill={IK} /><path d="M140 0V-104H210V0Z" fill="#cdbd93" /><path d="M-90 0V-190H-20V0Z" fill={PA} /><path d="M-100 -190L-55 -290L-10 -190Z" fill="#8e3b2a" /><path d="M-55 -290V-330M-70 -316H-40" strokeWidth={7} /><path d="M-76 -120V-156Q-55 -184 -34 -156V-120Z" fill={IK} /><g transform={`translate(-55 -164) rotate(${bl})`}><path d="M-14 34C-10 24 -12 4 0 4S10 24 14 34Z" fill="#d9a441" strokeWidth={4} /><circle cy={38} r={5} fill="#d9a441" strokeWidth={3} /></g><path d="M40 0V-52Q60 -80 80 -52V0Z" fill={IK} /><circle cx={60} cy={-106} r={13} fill={IK} />{arr(6, (i) => <path key={i} d={`M-84 ${-20 - i * 16}h${i % 2 ? 26 : 16}`} strokeWidth={4} />)}{[0, 1].map((i) => { const q = mod(t * 4 + i / 2); return <path key={i} d={`M${-100 - q * 90} ${-150 - 30 * q}q-16 16 0 ${30 + 34 * q}M${-10 + q * 90} ${-150 - 30 * q}q16 16 0 ${30 + 34 * q}`} fill="none" strokeWidth={6 * (1 - q)} />; })}</g>
    {[[1380, 420, 0.9], [1850, 470, 1.1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${2 * wave(t, 2, i * 0.3)})`}><path d="M0 0V-60" stroke={IK} strokeWidth={12} /><path d="M0 -50C-40 -60 -40 -130 0 -190C40 -130 40 -60 0 -50Z" fill={IK} /><path d="M-8 -70C-22 -100 -14 -140 0 -168M8 -66C18 -90 16 -116 8 -140" stroke={PA} strokeWidth={5} fill="none" strokeLinecap="round" /></g>)}
    {arr(6, (i) => { const q = mod(i / 6 + t), [x, y, a] = along(RD, q * 0.97), s = wd(y) / 122; return {i, q, x, y, a, s}; }).sort((a, b) => a.y - b.y).map((b) => <g key={b.i} opacity={Math.min(1, (1 - b.q) * 14)}><Bike x={b.x} y={b.y + 9 * b.s} s={b.s * 1.04} rot={b.a * 57.3} a={t * 360 * 9} k={t * 360 * 5 + b.i * 50} n={8} deep={8} c={{f: PA, tire: PA, rim: PA, sp: PA, seat: PA, bar: PA, metal: PA}} /><Bike x={b.x} y={b.y + 9 * b.s} s={b.s} rot={b.a * 57.3} a={t * 360 * 9} k={t * 360 * 5 + b.i * 50} n={8} c={{f: b.i % 2 ? '#8e3b2a' : '#d9a441', tire: IK, rim: PA, sp: IK, seat: IK, bar: IK, metal: IK}} /></g>)}
    <path d="M20 20H1900V1060H20Z" fill="none" stroke={IK} strokeWidth={22} /><path d="M44 44H1876V1036H44Z" fill="none" stroke={PA} strokeWidth={6} />
  </S>;
};
