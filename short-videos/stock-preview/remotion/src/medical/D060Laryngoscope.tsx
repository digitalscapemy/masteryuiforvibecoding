import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const seg = (t: number, a: number, b: number) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;

/** Line art: bilah laringoskop dibuka ke sudut kerja, mentol menyala, garisan titik mengukur sudut. */
export const D060Laryngoscope: React.FC = () => {
  const t = useT(), o = win(t, 0.08, 0.34, 0.66, 0.92), a = 84 * (1 - o), on = seg(o, 0.88, 1), K = '#23262f', jx = 760, jy = 300;
  return (
    <Sv bg="#f6efdf">
      <defs><R id="lt" s="0 #ffd23c .95, .35 #ffdc5c .4, 1 #ffe48a 0" /><G id="bm" s="0 #ffd23c .75, 1 #ffe48a 0" /></defs>
      {N(28).map((j) => N(48).map((i) => (i + j) % 2 ? null : <circle key={`${i}${j}`} cx={i * 40 + 20} cy={j * 40 + 20} r={1.8} fill={K} opacity={0.13} />))}
      <circle cx={1010} cy={560} r={430} fill="#ffe08a" opacity={0.28} />
      <g transform={`rotate(${-6 + 1.2 * wave(t, 1)} ${jx} ${jy})`}>
        <g strokeLinejoin="round" strokeLinecap="round" stroke={K} strokeWidth={8} fill="#fffaf0"><path d={`M${jx - 72} ${jy + 40}H${jx + 34}V${jy + 560}Q${jx + 34} ${jy + 610} ${jx - 19} ${jy + 610}Q${jx - 72} ${jy + 610} ${jx - 72} ${jy + 560}Z`} />{N(15).map((i) => <path key={i} d={`M${jx - 72} ${jy + 110 + i * 29}L${jx + 34} ${jy + 138 + i * 29}M${jx + 34} ${jy + 110 + i * 29}L${jx - 72} ${jy + 138 + i * 29}`} strokeWidth={3} opacity={0.6} />)}<path d={`M${jx - 72} ${jy + 84}H${jx + 34}M${jx - 72} ${jy + 560}H${jx + 34}`} strokeWidth={6} /><path d={`M${jx - 60} ${jy + 40}V${jy - 6}Q${jx - 60} ${jy - 40} ${jx - 20} ${jy - 40}H${jx + 10}Q${jx + 34} ${jy - 40} ${jx + 34} ${jy - 10}V${jy + 40}`} /></g>
        <path d={`M${jx + 210} ${jy}A210 210 0 0 1 ${jx + 210 * Math.cos((88 * Math.PI) / 180)} ${jy + 210 * Math.sin((88 * Math.PI) / 180)}`} stroke={K} strokeWidth={4} strokeDasharray="3 14" strokeLinecap="round" fill="none" opacity={0.5} />
        <g transform={`rotate(${a} ${jx} ${jy})`}>
          <path d={`M${jx + 420} ${jy + 88}L${jx + 1100} ${jy + 40}V${jy + 520}L${jx + 420} ${jy + 116}Z`} fill="url(#bm)" opacity={on} /><circle cx={jx + 410} cy={jy + 92} r={150 + 10 * wave(t, 4)} fill="url(#lt)" opacity={on} />
          <path d={`M${jx - 20} ${jy - 36}H${jx + 60}Q${jx + 330} ${jy - 50} ${jx + 520} ${jy + 40}Q${jx + 640} ${jy + 106} ${jx + 690} ${jy + 214}Q${jx + 694} ${jy + 236} ${jx + 668} ${jy + 230}Q${jx + 600} ${jy + 130} ${jx + 480} ${jy + 80}Q${jx + 320} ${jy + 22} ${jx + 60} ${jy + 30}H${jx - 20}Q${jx - 40} ${jy - 4} ${jx - 20} ${jy - 36}Z`} fill="#fffaf0" stroke={K} strokeWidth={8} strokeLinejoin="round" /><path d={`M${jx + 60} ${jy + 30}V${jy + 104}H${jx + 330}Q${jx + 460} ${jy + 116} ${jx + 540} ${jy + 146}L${jx + 520} ${jy + 98}`} fill="#fffaf0" stroke={K} strokeWidth={7} strokeLinejoin="round" /><path d={`M${jx + 90} ${jy - 6}Q${jx + 330} ${jy - 12} ${jx + 500} ${jy + 62}`} stroke={K} strokeWidth={3.500} fill="none" opacity={0.55} strokeLinecap="round" /><path d={`M${jx + 80} ${jy + 64}H${jx + 372}`} stroke={K} strokeWidth={9} strokeLinecap="round" /><rect x={jx + 372} y={jy + 50} width={42} height={28} rx={13} fill={mix('#fffaf0', '#ffd23c', on)} stroke={K} strokeWidth={6} />
          {N(9).map((i) => { const q = ((-80 + i * 24) * Math.PI) / 180, l = 24 + 12 * wave(t, 5, i / 3); return <path key={i} d={`M${jx + 404 + Math.cos(q) * 62} ${jy + 66 + Math.sin(q) * 62}l${Math.cos(q) * l} ${Math.sin(q) * l}`} stroke="#e8a616" strokeWidth={7} strokeLinecap="round" opacity={on} />; })}
        </g>
        <circle cx={jx - 12} cy={jy - 2} r={23} fill="#fffaf0" stroke={K} strokeWidth={8} /><circle cx={jx - 12} cy={jy - 2} r={7} fill={K} />
      </g>
      <path d={plus(260, 230, 46)} fill="none" stroke={K} strokeWidth={7} strokeLinejoin="round" transform={`rotate(${t * 90} 260 230)`} /><circle cx={260} cy={230} r={88} fill="none" stroke={K} strokeWidth={4} strokeDasharray="6 15" transform={`rotate(${-t * 27.35 * 2} 260 230)`} />
    </Sv>
  );
};
