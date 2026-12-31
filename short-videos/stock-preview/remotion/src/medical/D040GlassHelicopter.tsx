import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;
const P = (pts: [number, number][]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';

/** Tingkap kaca berwarna: helikopter penyelamat dari kepingan kaca, cahaya matahari bergerak antara kepingan. */
export const D040GlassHelicopter: React.FC = () => {
  const t = useT(), lead = '#15131a', cx = 960, cy = 540;
  const Gp: React.FC<{d: string; c: string; x: number; y: number}> = ({d, c, x, y}) => { const l = 0.5 + 0.5 * Math.cos(TAU * (t - (x + y * 0.6) / 1900)); return <path d={d} fill={mix(mix(c, '#0c0a18', 0.32), mix(c, '#ffffff', 0.34), l)} stroke={lead} strokeWidth={9} strokeLinejoin="round" />; };
  const rays = N(24), seg0 = (i: number) => (i / 24) * 360, SK = ['#2e6fb8', '#4a93cf', '#245a9c', '#6fb3dc', '#3b7fc2', '#8cc8e6'], pol = (r: number, a: number): [number, number] => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
  const RG = [330, 560, 800, 1160], rt = Math.floor(mod(t * 6 + 0.04) * 6);
  return (
    <Sv bg="#0b0a12">
      <defs><R id="v" r={0.72} s=".45 #06050c 0, 1 #06050c .72" /><R id="gl" cx={0.35} cy={0.3} r={0.7} s="0 #fff .3, 1 #fff 0" /></defs>
      {[0, 1, 2].map((j) => rays.map((i) => { const o = j % 2 ? 7.5 : 0, a0 = seg0(i) + o, a1 = seg0(i + 1) + o, m = pol((RG[j] + RG[j + 1]) / 2, (a0 + a1) / 2), warm = m[1] > 720; return <Gp key={`${j}${i}`} d={P([pol(RG[j], a0), pol(RG[j + 1], a0), pol(RG[j + 1], a1), pol(RG[j], a1)])} c={warm ? ['#3f9a5c', '#e0a53a', '#2f7d57', '#76b85a'][(i + j) % 4] : SK[(i * 5 + j * 3) % 6]} x={m[0]} y={m[1]} />; }))}
      {rays.map((i) => { const m = pol(200, seg0(i) + 7.5); return <Gp key={i} d={P([[cx, cy], pol(330, seg0(i)), pol(330, seg0(i + 1))])} c={['#ffd04a', '#ffb32e', '#ffe07a'][i % 3]} x={m[0]} y={m[1]} />; })}
      <g>
        <Gp d="M700 560L380 500L360 420L320 420L300 330L250 330L300 540L690 640Z" c="#d8432f" x={450} y={500} /><Gp d="M300 540L250 620L300 630L370 560Z" c="#a92a22" x={310} y={590} />
        <Gp d="M690 640L700 560C730 470 820 440 930 436L920 600L700 640Z" c="#e8553a" x={800} y={540} /><Gp d="M930 436C1080 430 1180 470 1240 540L1080 560L920 600Z" c="#f0f3ea" x={1080} y={500} /><Gp d="M1240 540C1300 600 1310 660 1290 700L1110 690L1080 560Z" c="#7fd8e8" x={1200} y={630} /><Gp d="M920 600L1080 560L1110 690L930 700Z" c="#4aa6d6" x={1010} y={640} /><Gp d="M690 640L700 640L920 600L930 700L940 770C820 770 720 740 690 640Z" c="#c23a2a" x={810} y={700} /><Gp d="M930 700L1110 690L1290 700C1260 760 1180 780 1100 780L940 770Z" c="#e0a53a" x={1110} y={740} />
        <Gp d="M860 438L890 380H1010L1040 436Z" c="#a92a22" x={950} y={410} /><Gp d={plus(808, 586, 56)} c="#f4f7ee" x={808} y={586} /><path d="M940 380V330" stroke={lead} strokeWidth={20} />
        <path d="M860 770L830 850M1130 780L1160 850" stroke={lead} strokeWidth={18} /><Gp d="M740 846H1270L1310 806L1326 824L1284 874H740Z" c="#8c97a8" x={1020} y={860} />
      </g>
      {N(6).map((i) => { const a = i * 60, on = i === rt || i === (rt + 3) % 6 ? 1 : 0, c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180), p = (r: number, w: number): [number, number] => [940 + c * r - s * w * 0.2, 322 + s * r * 0.17 + w * (0.35 + 0.4 * Math.abs(c))]; return <path key={i} d={P([p(26, -16), p(470, -22), p(486, 0), p(470, 22), p(26, 16)])} fill={on ? '#ffe9a6' : '#6b4fa8'} stroke={lead} strokeWidth={8} strokeLinejoin="round" />; })}<circle cx={940} cy={322} r={24} fill="#e0a53a" stroke={lead} strokeWidth={8} />
      <g transform={`translate(275 420)`}><circle r={74} fill="#8fd8c8" fillOpacity={0.55} stroke={lead} strokeWidth={8} /><g transform={`rotate(${t * 360 * 4})`}>{N(4).map((i) => <path key={i} transform={`rotate(${i * 90})`} d="M0 0L-13 -66H13Z" fill={i % 2 ? '#ffd04a' : '#e8553a'} stroke={lead} strokeWidth={6} strokeLinejoin="round" />)}</g><circle r={11} fill={lead} /></g>
      <path d="M0 0H1920V1080H0ZM34 34V1046H1886V34Z" fill={lead} fillRule="evenodd" /><rect width={W} height={H} fill="url(#gl)" /><rect width={W} height={H} fill="url(#v)" />
    </Sv>
  );
};
