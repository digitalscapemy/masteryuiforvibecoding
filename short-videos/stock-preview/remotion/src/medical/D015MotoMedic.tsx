import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;

/** Motosikal ambulans melalui lorong kota lama bergaya geometri rata. */
const SH = L(6, 5, (r, i) => ({x: i * 480, c: ['#e2774f', '#f0c987', '#c9553f', '#f3e1bd', '#d98d5a', '#e9b06a'][i], h: 560 + r() * 160, a: i % 3, s: ['#2f8f7a', '#f7f0de', '#36607a'][i % 3]}));
export const D015MotoMedic: React.FC = () => {
  const t = useT(), a = t * 360 * 20, bob = 3 * wave(t, 8), s = mod(t * 1) * 2880;
  const Wh: React.FC<{x: number}> = ({x}) => <g transform={`translate(${x} 0)`}><circle r={104} fill="#26303a" /><circle r={76} fill="#f3e6cb" /><circle r={66} fill="#3b4854" /><g transform={`rotate(${a})`}>{N(5).map((i) => <path key={i} transform={`rotate(${i * 72})`} d="M-9 0L-15 -68H15L9 0Z" fill="#f3e6cb" />)}</g><circle r={30} fill="#b9c4c6" /><circle r={12} fill="#26303a" /></g>;
  return (
    <Sv bg="#f7d9a8">
      <defs><G id="sky" v s="0 #f6b978, 1 #fdebc8" /><G id="rd" v s="0 #b98a68, 1 #8f6450" /></defs>
      <rect width={W} height={H} fill="url(#sky)" /><circle cx={1500} cy={190} r={110} fill="#fff4d6" />
      <g transform={`translate(${-s} 0)`}>{[0, 2880].map((o) => SH.map((b, i) => (
        <g key={`${o}${i}`} transform={`translate(${b.x + o} ${840 - b.h})`}>
          <rect width={468} height={b.h} fill={b.c} /><path d={`M0 0H468L444 -40H24Z`} fill="#8d3f30" />{N(12).map((k) => <path key={k} d={`M${8 + k * 39} 0a19.500 16 0 0 0 39 0z`} fill="#a94d3a" />)}
          {[70, 200, 330].map((x) => <g key={x} transform={`translate(${x} 70)`}>{b.a === 0 ? <path d="M0 150V40A35 40 0 0 1 70 40V150Z" fill="#35414c" /> : <rect width={70} height={150} fill="#35414c" />}<path d="M-26 14H-2V150H-26ZM72 14H96V150H72Z" fill={b.s} /><path d="M-22 30h16M-22 50h16M-22 70h16M-22 90h16M-22 110h16M-22 130h16M76 30h16M76 50h16M76 70h16M76 90h16M76 110h16M76 130h16" stroke="#000" strokeOpacity={0.18} strokeWidth={4} /><path d="M35 10V150M0 80H70" stroke="#f7f0de" strokeWidth={5} /><rect x={-10} y={150} width={90} height={12} fill="#f7f0de" />{b.a === 1 && <g><rect x={-6} y={138} width={82} height={20} fill="#7d4530" />{[0, 18, 36, 54, 70].map((z, q) => <circle key={z} cx={z} cy={132} r={13} fill={q % 2 ? '#e2545a' : '#3f8f5c'} />)}</g>}</g>)}
          <rect y={270} width={468} height={12} fill="#fff" opacity={0.35} />
          <path d={`M40 ${b.h}V330A60 50 0 0 1 160 330V${b.h}Z`} fill="#5b3327" /><path d={`M52 ${b.h}V336A48 40 0 0 1 148 336V${b.h}Z`} fill={b.s} /><rect x={210} y={330} width={220} height={b.h - 380} fill="#35414c" /><rect x={222} y={342} width={196} height={b.h - 404} fill="#f8dc9a" opacity={0.8} />{N(3).map((k) => <rect key={k} x={236 + k * 60} y={b.h - 150} width={44} height={88} rx={8} fill={['#2f8f7a', '#c9553f', '#36607a'][(k + i) % 3]} />)}
          <path d="M196 320H444L462 392H178Z" fill="#f7f0de" />{N(5).map((k) => <path key={k} d={`M${196 + k * 49.6} 320h24.8l${1.8 + k * 0.4} 72h-28.400z`} fill={b.s} />)}
        </g>)))}</g>
      <rect y={836} width={W} height={34} fill="#e9d3ae" /><rect y={868} width={W} height={212} fill="url(#rd)" />
      <g transform={`translate(${-mod(t * 24) * 120} 0)`}>{N(3).map((r) => N(18).map((i) => <path key={`${r}${i}`} d={`M${i * 120 + (r % 2) * 60} ${890 + r * 66}q50 -12 100 0v34q-50 12 -100 0z`} fill="#fff" opacity={0.09 + r * 0.02} />))}</g>
      <ellipse cx={940} cy={985} rx={400} ry={22} fill="#3d2318" opacity={0.45} />
      <g transform="translate(940 880)">
        <Wh x={-250} /><Wh x={270} />
        <g transform={`translate(0 ${bob})`}>
          <path d="M-250 0L-70 -30L-40 -90" stroke="#59666e" strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M270 0L190 -250" stroke="#aebabd" strokeWidth={22} strokeLinecap="round" /><path d="M160 -112A116 116 0 0 1 384 -40" stroke="#1f8f6f" strokeWidth={24} fill="none" strokeLinecap="round" />
          <path d="M-90 -60H90L110 -140H-100Z" fill="#59666e" /><circle cx={-20} cy={-66} r={46} fill="#8b989d" /><circle cx={-20} cy={-66} r={24} fill="#3b4854" /><path d="M20 -120L60 -40H100L90 -130Z" fill="#aebabd" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${16 + i * 4} ${-128 + i * 16}h72`} stroke="#3b4854" strokeWidth={6} />)}
          <path d="M-20 -30L-190 24H-330" stroke="#c9d2d3" strokeWidth={22} fill="none" strokeLinecap="round" />
          <path d="M-60 -200Q20 -280 150 -262L214 -290Q240 -200 190 -150Q90 -110 -40 -140Z" fill="#fdf8ea" /><path d="M-52 -168Q90 -150 212 -216Q206 -176 190 -150Q90 -110 -40 -140Z" fill="#1f8f6f" /><path d={plus(96, -214, 26)} fill="#1f8f6f" />
          <path d="M-250 -196Q-140 -170 -50 -200L-34 -160H-230Z" fill="#33404a" /><path d="M196 -290L232 -420Q250 -430 256 -410L262 -290Z" fill="#bfe3e4" opacity={0.85} /><path d="M186 -286L140 -316" stroke="#33404a" strokeWidth={14} strokeLinecap="round" /><path d="M214 -300Q276 -290 280 -250Q250 -216 214 -224Z" fill="#fdf8ea" /><circle cx={258} cy={-256} r={17} fill="#fff1b0" />
          <rect x={-370} y={-340} width={170} height={136} rx={14} fill="#fdf8ea" /><rect x={-370} y={-250} width={170} height={20} fill="#1f8f6f" /><path d={plus(-285, -294, 28)} fill="#1f8f6f" /><rect x={-330} y={-190} width={150} height={104} rx={12} fill="#f4c13d" /><rect x={-330} y={-150} width={150} height={14} fill="#1f8f6f" />
          <path d="M-352 -340V-420" stroke="#59666e" strokeWidth={8} /><rect x={-374} y={-450} width={44} height={34} rx={10} fill={mix('#2f86dc', '#c9ebff', 0.5 + 0.5 * wave(t, 10))} /><circle cx={-352} cy={-433} r={70} fill="#8fd0ff" opacity={0.18 + 0.18 * wave(t, 10)} />
        </g>
      </g>
    </Sv>
  );
};
