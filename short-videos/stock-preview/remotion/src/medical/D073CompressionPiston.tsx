import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };

/** Alat tekanan dada mekanikal: omboh mengepam sepuluh kali, rangka terurai perlahan dan bercantum. */
export const D073CompressionPiston: React.FC = () => {
  const t = useT(), e = 0.5 - 0.5 * Math.cos(TAU * t), k = Math.pow(e, 1.5), p = mod(t * 12), dn = p < 0.5 ? Math.sin(Math.PI * p * 2 * 0.5) ** 2 : Math.cos(Math.PI * (p - 0.5)) ** 2, cx = 1180, g = 150 * k, st = 74 * dn;
  return (
    <Sv bg="#33414b">
      <defs><R id="bg" cx={0.62} cy={0.45} r={0.85} s="0 #7d909c, .5 #465662, 1 #1b242b" /><G id="or" s="0 #b9480f, .25 #ff9a55, .5 #f0701f, 1 #a33c0a" /><G id="mt" s="0 #5f6e78, .25 #ffffff, .5 #b5c2ca, .8 #e9eff2, 1 #55636c" /><G id="dk" s="0 #171e24, .3 #4c5a65, 1 #11171c" /><R id="sh" s="0 #0a0f13 .7, 1 #0a0f13 0" /><G id="pd" v s="0 #3f4d57, 1 #12181d" /></defs>
      <rect width={W} height={H} fill="url(#bg)" />{N(22).map((i) => <path key={i} d={`M${i * 90} 0V1080`} stroke="#fff" strokeWidth={1.500} opacity={0.05} />)}{N(12).map((i) => <path key={i} d={`M0 ${i * 90}H1920`} stroke="#fff" strokeWidth={1.500} opacity={0.05} />)}
      <ellipse cx={cx} cy={992} rx={520} ry={36} fill="url(#sh)" />
      <path d={`M${cx} ${120 - g * 0.3}V940`} stroke="#ffd0a8" strokeWidth={3} strokeDasharray="12 10" opacity={0.7 * k} />
      <rect x={cx - 420} y={930} width={840} height={50} rx={22} fill="url(#dk)" /><rect x={cx - 420} y={930} width={840} height={12} rx={6} fill="#7d909c" opacity={0.6} />{N(9).map((i) => <rect key={i} x={cx - 360 + i * 84} y={950} width={48} height={12} rx={6} fill="#f0701f" opacity={0.8} />)}
      {[-1, 1].map((s) => <g key={s} transform={`translate(${s * g * 1.1} 0)`}><path d={`M${cx + s * 372} 930V560Q${cx + s * 372} 400 ${cx + s * 220} 372`} stroke="#0f151a" strokeWidth={62} fill="none" /><path d={`M${cx + s * 372} 930V560Q${cx + s * 372} 400 ${cx + s * 220} 372`} stroke="#dfe7eb" strokeWidth={46} fill="none" /><path d={`M${cx + s * 372} 930V560Q${cx + s * 372} 400 ${cx + s * 220} 372`} stroke="#8fa0aa" strokeWidth={12} fill="none" transform={`translate(${s * 13} 6)`} /><circle cx={cx + s * 372} cy={900} r={30} fill="url(#or)" /><circle cx={cx + s * 372} cy={900} r={12} fill="#26313a" /><circle cx={cx + s * 214} cy={372} r={36} fill="url(#dk)" /><circle cx={cx + s * 214} cy={372} r={15} fill="#f0701f" /></g>)}
      <g transform={`translate(0 ${-g * 0.06})`}><path d={`M${cx - 200} 330Q${cx - 200} 220 ${cx - 96} 204H${cx + 96}Q${cx + 200} 220 ${cx + 200} 330V430Q${cx + 196} 470 ${cx + 150} 474H${cx - 150}Q${cx - 196} 470 ${cx - 200} 430Z`} fill="url(#or)" /><path d={`M${cx - 200} 400H${cx + 200}V430Q${cx + 196} 470 ${cx + 150} 474H${cx - 150}Q${cx - 196} 470 ${cx - 200} 430Z`} fill="#26313a" /><rect x={cx - 130} y={262} width={260} height={104} rx={18} fill="#10171c" />{N(12).map((i) => <rect key={i} x={cx - 114 + i * 19.500} y={350 - 66 * (i < 12 * (0.3 + 0.65 * dn) ? 1 : 0.18)} width={13} height={66 * (i < 12 * (0.3 + 0.65 * dn) ? 1 : 0.18)} rx={4} fill={i > 8 ? '#ffd24f' : '#6dffb8'} />)}</g>
      <g transform={`translate(0 ${-g * 0.6})`}><rect x={cx - 86} y={130} width={172} height={80} rx={26} fill="url(#dk)" /><circle cx={cx} cy={168} r={20} fill={mix('#1f7a55', '#8fffc8', dn)} /><path d={`M${cx - 60} 130Q${cx} 96 ${cx + 60} 130`} stroke="#4c5a65" strokeWidth={13} fill="none" /></g>
      <g transform={`translate(0 ${g * 0.35})`}><rect x={cx - 78} y={466} width={156} height={90} rx={12} fill="url(#mt)" />{N(4).map((i) => <path key={i} d={`M${cx - 78} ${484 + i * 20}H${cx + 78}`} stroke="#55636c" strokeWidth={4} opacity={0.6} />)}</g>
      <g transform={`translate(0 ${g * 0.55 + st})`}><rect x={cx - 44} y={500} width={88} height={190} fill="url(#mt)" /><path d={`M${cx - 44} ${600 - 0}H${cx + 44}`} stroke="#f0701f" strokeWidth={9} /></g>
      <g transform={`translate(0 ${g * 0.8 + st})`}><path d={`M${cx - 62} 686H${cx + 62}L${cx + 134} 744V772Q${cx} 812 ${cx - 134} 772V744Z`} fill="url(#pd)" /><path d={`M${cx - 134} 756Q${cx} 796 ${cx + 134} 756`} stroke="#f0701f" strokeWidth={9} fill="none" /></g>
      {[0, 1].map((i) => { const q = Math.max(0, dn - i * 0.3); return <path key={i} d={`M${cx - 190 - i * 50} ${800 + i * 12}Q${cx} ${880 + i * 26} ${cx + 190 + i * 50} ${800 + i * 12}`} stroke="#ffb27a" strokeWidth={7} fill="none" opacity={0.75 * q * (1 - k)} strokeLinecap="round" />; })}
    </Sv>
  );
};
