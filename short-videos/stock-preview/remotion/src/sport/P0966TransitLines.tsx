import React from 'react';
import {useT, wave} from '../lib';
import {along, arr, mod, P2, S} from './kit1720';

/** Laluan lumba gaya peta rel: garisan 45 darjah bersilang, stesen, dan titik peloton bergerak. */
const LN: {c: string; p: P2[]; z: boolean; n: number}[] = [
  {c: '#ff3fa4', z: true, n: 2, p: [[180, 300], [520, 300], [700, 480], [700, 700], [540, 860], [240, 860], [120, 740], [120, 360]]},
  {c: '#7fe0b4', z: true, n: 1, p: [[330, 180], [980, 180], [1140, 340], [1140, 620], [940, 820], [420, 820], [280, 680], [280, 230]]},
  {c: '#ffc247', z: true, n: 1, p: [[480, 420], [1240, 420], [1340, 520], [1340, 840], [1240, 940], [700, 940], [420, 660], [420, 480]]},
  {c: '#5fb8ff', z: true, n: 2, p: [[820, 110], [1180, 110], [1300, 230], [1300, 360], [1000, 660], [860, 660], [780, 580], [780, 150]]},
];
const rnded = (p: P2[], r = 46) => p.map((b, i) => { const a = p[(i + p.length - 1) % p.length], c = p[(i + 1) % p.length], u = Math.hypot(a[0] - b[0], a[1] - b[1]), v = Math.hypot(c[0] - b[0], c[1] - b[1]), q = Math.min(r, u / 2, v / 2), s: P2 = [b[0] + ((a[0] - b[0]) / u) * q, b[1] + ((a[1] - b[1]) / u) * q], e: P2 = [b[0] + ((c[0] - b[0]) / v) * q, b[1] + ((c[1] - b[1]) / v) * q]; return [s, b, e] as [P2, P2, P2]; });
const dOf = (p: P2[]) => rnded(p).map(([s, b, e], i) => `${i ? 'L' : 'M'}${s}Q${b} ${e}`).join('') + 'Z';
const smp = (p: P2[]): P2[] => rnded(p).flatMap(([s, b, e]) => arr(7, (k) => { const u = k / 6; return [(1 - u) ** 2 * s[0] + 2 * u * (1 - u) * b[0] + u * u * e[0], (1 - u) ** 2 * s[1] + 2 * u * (1 - u) * b[1] + u * u * e[1]] as P2; }));
const SM = LN.map((l) => smp(l.p)), DD = LN.map((l) => dOf(l.p));
export const P0966TransitLines: React.FC = () => {
  const t = useT();
  return <S bg="#121826">
    {arr(33, (i) => <path key={i} d={`M${i * 60} 0V1080`} stroke="#1c2436" strokeWidth={2} />)}{arr(18, (i) => <path key={i} d={`M0 ${i * 60}H1920`} stroke="#1c2436" strokeWidth={2} />)}
    <path d="M-20 560Q200 500 400 560T800 560T1200 600T1600 540T1960 590V690Q1760 640 1600 650T1200 700T800 660T400 660T-20 660Z" fill="#1b3350" />
    {LN.map((l, j) => <g key={j}><path d={DD[j]} stroke="#121826" strokeWidth={34} fill="none" /><path d={DD[j]} stroke={l.c} strokeWidth={19} fill="none" strokeLinejoin="round" /><path d={DD[j]} stroke="#fff" strokeWidth={4} fill="none" strokeDasharray="6 42" strokeDashoffset={-t * 48 * 12} opacity={0.55} strokeLinecap="round" /></g>)}
    {LN.map((l, j) => arr(10, (i) => { const [x, y] = along(SM[j], i / 10 + 0.03, true), near = Math.min(...arr(2, (k) => { const q = mod(t * l.n + k / 2 - i / 10 - 0.03); return Math.min(q, 1 - q); })), g = Math.max(0, 1 - near / 0.045); return <g key={j + '-' + i}>{g > 0 && <circle cx={x} cy={y} r={20 + 34 * g} fill="none" stroke={l.c} strokeWidth={5} opacity={(1 - g) * 0.9} />}<circle cx={x} cy={y} r={(i % 5 ? 14 : 22) + 5 * g} fill="#f6f8fb" stroke="#121826" strokeWidth={7} />{i % 5 === 0 && <circle cx={x} cy={y} r={9} fill={l.c} />}</g>; }))}
    {/* peloton kecil: basikal ringkas dalam pil */}{LN.map((l, j) => arr(2, (k) => arr(4, (m) => { const [x, y, a] = along(SM[j], mod(t * l.n + k / 2 - m * 0.016), true); return m ? <circle key={`${j}${k}${m}`} cx={x} cy={y} r={11 - m * 2} fill="#fff" opacity={0.9 - m * 0.2} /> : <g key={`${j}${k}`} transform={`translate(${x} ${y})`}><circle r={37} fill="#121826" stroke={l.c} strokeWidth={6} /><g transform={`scale(${Math.cos(a) < -0.01 ? -1 : 1} 1)`} stroke="#fff" strokeWidth={3.6} fill="none" strokeLinecap="round" strokeLinejoin="round"><circle cx={-13} cy={6} r={9} /><circle cx={13} cy={6} r={9} /><path d="M-13 6L-6 -7H9L0 6ZM-6 -7L0 6M7 -12L13 6M-9 -11H-3M7 -12H14" /></g></g>; })))}
    {/* panel kanan kosong bergaya papan info */}<rect x={1430} y={90} width={400} height={900} rx={28} fill="#182034" stroke="#26314a" strokeWidth={4} />{LN.map((l, i) => <g key={i} transform={`translate(1478 ${170 + i * 86})`}><rect width={74} height={22} rx={11} fill={l.c} /><circle cx={37} cy={11} r={15} fill="#f6f8fb" stroke="#182034" strokeWidth={5} /><rect x={104} y={3} width={200} height={16} rx={8} fill="#2a3654" /><rect x={104} y={3} width={100 + 90 * (0.5 + 0.5 * wave(t, 1, i * 0.25))} height={16} rx={8} fill={l.c} opacity={0.85} /></g>)}
  </S>;
};
