import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;

/** Makro tayar membelah lopak: mahkota air dan titisan dilontar ke belakang. */
const SP = L(120, 6, (r) => ({p: r(), v: 0.5 + r() * 0.9, a: r(), s: 3 + r() * 13, k: 2 + Math.floor(r() * 3), f: r() > 0.8}));
export const D024PuddleWheel: React.FC = () => {
  const t = useT(), cx = 760, cy = 500, a = t * 360 * 8, b = 0.5 + 0.5 * wave(t, 10);
  const sheet = (q: number, h: number, w: number) => { let d = `M${cx - 120} 850`; for (let i = 0; i <= 90; i++) { const u = i / 90; d += `L${(cx - 160 - u * w).toFixed(1)} ${(850 - h * Math.sin(Math.PI * Math.pow(u, 0.65)) * (1 + 0.13 * wave(t, 6, u * 2 + q) + 0.07 * wave(t, 9, u * 4 + q))).toFixed(1)}`; } return d + 'Z'; };
  return (
    <Sv bg="#071420">
      <defs><G id="bg" v s="0 #050c18, .55 #12304a, .8 #2b5c78, 1 #0b1c2c" /><G id="bd" v s="0 #fbfdff, .5 #d3e2ec, 1 #6f8ba0" /><R id="ty" s="0 #303a44, .72 #1b232c, .86 #0a0e13, .93 #29323b, 1 #05070a" /><R id="rm" cx={0.4} cy={0.35} r={0.75} s="0 #f4f8fb, .6 #a7b8c5, 1 #51626f" /><G id="wt" v s="0 #7fc6e2 .9, .3 #2c6f93 .9, 1 #0a2438" /><G id="sh" v s="0 #eafaff .85, .6 #8fd4ee .55, 1 #4d9fc4 .5" /><R id="o" s="0 #ffcf86 .9, 1 #ffb056 0" /><R id="bl" s="0 #58b4ff .9, 1 #58b4ff 0" /></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {L(16, 5, (r, i) => <circle key={i} cx={mod(r() - t * (r() > 0.5 ? 1 : 2)) * 2300 - 190} cy={300 + r() * 380} r={40 + r() * 80} fill={i % 3 ? 'url(#o)' : 'url(#bl)'} opacity={0.35 + r() * 0.3} />)}
      <rect y={820} width={W} height={260} fill="#0d2233" />
      <path d="M-20 0H1920V250Q1700 262 1560 340L1400 560Q1330 620 1180 620H1140A380 380 0 0 0 380 620H-20Z" fill="url(#bd)" /><path d="M-20 420H384A380 380 0 0 1 1136 420H1498L1470 462H1139A380 380 0 0 0 381 462H-20Z" fill="#f2c230" />{N(6).map((i) => <path key={i} d={`M${-20 + i * 70} 420h35v42h-35z`} fill="#1f9d76" />)}{N(5).map((i) => <path key={i} d={`M${1150 + i * 70} 420h35l-3 42h-35z`} fill="#1f9d76" />)}<path d={`M1540 250Q1700 200 1920 190V244Q1720 250 1600 290Z`} fill={mix('#2c62a6', '#dff3ff', b)} /><circle cx={1720} cy={230} r={420} fill="url(#bl)" opacity={0.65 * b} />
      <path d="M390 620A370 370 0 0 1 1130 620V860H390Z" fill="#05090e" />
      <g transform={`translate(${cx} ${cy + 3 * wave(t, 9)})`}><circle r={346} fill="url(#ty)" /><g transform={`rotate(${a})`}>{N(48).map((i) => <path key={i} transform={`rotate(${i * 7.5})`} d="M-12 -346L-7 -312H7L10 -346Z" fill="#04060a" />)}{N(4).map((i) => <path key={i} transform={`rotate(${i * 90 + 20})`} d="M-60 -284A290 290 0 0 1 60 -284L56 -268A274 274 0 0 0 -56 -268Z" fill="#46525e" />)}</g><circle r={222} fill="#0b1016" /><circle r={214} fill="url(#rm)" /><circle r={196} fill="#1a242e" />
        <g transform={`rotate(${a})`}>{N(8).map((i) => <g key={i} transform={`rotate(${i * 45})`}><path d="M-30 -40L-19 -198H19L30 -40Z" fill="#cfdbe4" /><path d="M0 -40V-198H19L30 -40Z" fill="#8c9fae" /></g>)}</g><circle r={66} fill="url(#rm)" /><g transform={`rotate(${a})`}>{N(5).map((i) => <circle key={i} cx={40 * Math.cos((i * TAU) / 5)} cy={40 * Math.sin((i * TAU) / 5)} r={9} fill="#3c4c59" />)}</g><path d={plus(0, 0, 21)} fill="#1f9d76" /></g>
      <path d="M0 846Q960 824 1920 846V1080H0Z" fill="url(#wt)" />
      {N(9).map((i) => { const p = mod(i / 9 + t * 3); return <ellipse key={i} cx={cx - 60 - p * 240} cy={866 + p * 90} rx={180 + p * 900} ry={12 + p * 66} fill="none" stroke="#c9eefb" strokeWidth={6 * (1 - p) + 1} opacity={0.5 * (1 - p)} />; })}
      <path d={sheet(0.3, 420, 700)} fill="url(#sh)" opacity={0.35} /><path d={sheet(0, 270, 600)} fill="url(#sh)" opacity={0.6} /><path d={sheet(0.6, 150, 460)} fill="#f2fcff" opacity={0.6} />
      <path d={`M${cx + 170} 850Q${cx + 300} ${770 + 14 * wave(t, 8)} ${cx + 470} ${742 + 18 * wave(t, 8, 0.3)}Q${cx + 400} 830 ${cx + 430} 856Z`} fill="url(#sh)" opacity={0.75} />
      {SP.map((q, i) => { const p = mod(q.p + t * q.k), vx = q.f ? 560 : -(300 + q.a * 760), vy = (260 + q.v * 380) * (q.f ? 0.5 : 1), x = cx + (q.f ? 180 : -140) + vx * p, y = 850 - vy * 4 * p * (1 - p) * 0.75, r = q.s * Math.sin(Math.PI * Math.min(1, p * 1.05)); return r > 0.3 ? <g key={i}><circle cx={x} cy={y} r={r} fill="#bfe8f8" opacity={0.85} /><circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.35} fill="#fff" /></g> : null; })}
    </Sv>
  );
};
