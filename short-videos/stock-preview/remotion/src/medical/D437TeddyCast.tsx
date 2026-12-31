import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Kraf felt: beruang teddy berkaki simen melambai atas katil, hati jahitan berdenyut, bunting plaster. Ruang teks kanan. */
const FZ = (() => { const r = mulberry32(4); return Array.from({length: 170}, () => ({a: r() * TAU, q: 0.25 + 0.75 * Math.sqrt(r()), l: 7 + r() * 12, r: r() * 180, d: r()})); })();
const Fuzz: React.FC<{rx: number; ry: number; n: number; s?: number; c?: string; d?: string}> = ({rx, ry, n, s = 0, c = '#fff', d = '#3b1f12'}) => <g strokeLinecap="round" fill="none">{FZ.slice(s, s + n).map((f, i) => <path key={i} transform={`translate(${Math.cos(f.a) * f.q * rx} ${Math.sin(f.a) * f.q * ry}) rotate(${f.r})`} d={`M0 0q${f.l * 0.4} -5 ${f.l} 0`} stroke={f.d > 0.5 ? c : d} strokeWidth={2.4} opacity={0.22} />)}</g>;
/** kepingan felt: bayang, tepi tebal, isi, jahitan */
const Felt: React.FC<{d: string; c: string; e: string; st?: string}> = ({d, c, e, st}) => <g strokeLinejoin="round"><path d={d} fill="#1a2338" opacity={0.28} transform="translate(9 14)" /><path d={d} fill={e} stroke={e} strokeWidth={9} transform="translate(2 5)" /><path d={d} fill={c} stroke={c} strokeWidth={8} />{st && <path d={d} fill="none" stroke={st} strokeWidth={5} strokeDasharray="17 13" strokeLinecap="round" transform="scale(0.93)" />}</g>;
const EL = (rx: number, ry: number) => `M${-rx} 0A${rx} ${ry} 0 1 1 ${rx} 0A${rx} ${ry} 0 1 1 ${-rx} 0Z`, HT = 'M0 46C-66 -4 -44 -62 0 -28C44 -62 66 -4 0 46Z';
export const D437TeddyCast: React.FC = () => {
  const t = useT(), wv = wave(t, 5) * 16, tl = wave(t, 1) * 4 + wave(t, 2, 0.2) * 2, bl = 1 - Math.min(1, pulse(t, 0.25, 0.011) + pulse(t, 0.77, 0.011)), hb = 1 + 0.12 * pulse((t * 10) % 1, 0.3, 0.13), BR = '#b8763f', BD = '#8f5529', CR = '#f0d6ac';
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><pattern id="wv" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 3H12M0 9H12" stroke="#fff" strokeWidth="1.6" opacity="0.1" /><path d="M3 0V12M9 0V12" stroke="#0b1a3a" strokeWidth="1.6" opacity="0.1" /></pattern><radialGradient id="lg" cx="0.4" cy="0.3"><stop offset="0" stopColor="#8fc0e8" /><stop offset="1" stopColor="#4d86bd" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#lg)" /><rect width={W} height={H} fill="url(#wv)" />
      {/* bunting plaster */}
      <path d="M-20 60Q480 250 960 130T1940 80" stroke="#fff" strokeWidth={7} fill="none" strokeDasharray="22 9" />
      {Array.from({length: 11}, (_, i) => { const x = 90 + i * 176, u = x / 960, y = x < 960 ? 60 + (250 - 60) * 2 * u * (1 - u) * 0.98 + 70 * u * u : 130 - (x - 960) * 0.085 + Math.sin(((x - 960) / 980) * Math.PI) * -40, c = ['#ff7d6b', '#ffd166', '#8fd6b4', '#fff'][i % 4]; return <g key={i} transform={`translate(${x} ${y + 4}) rotate(${wave(t, 2, i * 0.09) * 9})`}><Felt d={i % 2 ? 'M-34 4H34L0 84Z' : HT.replace(/-?\d+/g, (v) => String(Math.round(+v * 0.8)))} c={c} e="#2b5f94" />{i % 2 ? <path d="M-22 14H22L0 64Z" fill="none" stroke="#2b5f94" strokeWidth={3.4} strokeDasharray="8 7" /> : null}</g>; })}
      {/* katil */}
      <Felt d="M-40 850C400 810 1500 810 1960 850V1120H-40Z" c="#ffb3a7" e="#d97c70" /><rect y={840} width={W} height={240} fill="url(#wv)" /><path d="M0 880C400 842 1500 842 1920 880" stroke="#fff" strokeWidth={6} strokeDasharray="22 16" fill="none" />
      {Array.from({length: 13}, (_, i) => <path key={i} transform={`translate(${80 + i * 150} ${960 + (i % 2) * 62}) rotate(${i * 40}) scale(0.7)`} d={i % 3 ? HT : 'M-9 -28H9V-9H28V9H9V28H-9V9H-28V-9H-9Z'} fill="#ff8d7f" opacity={0.75} />)}
      <g transform="translate(330 740)"><Felt d="M-250 -150C-270 -200 200 -220 250 -160C280 -60 280 60 240 130C100 160 -200 160 -240 120C-280 40 -280 -60 -250 -150Z" c="#fff8ec" e="#c9d3dd" st="#9fc0dc" /></g>
      {/* beruang */}
      <g transform="translate(640 640)">
        <g transform="translate(-120 262) rotate(-14)"><Felt d={EL(98, 128)} c={BR} e={BD} /><Fuzz rx={86} ry={116} n={40} s={20} /><g transform="translate(-4 34)"><Felt d={EL(56, 64)} c={CR} e="#c9a675" st="#b98d58" /></g></g>
        <Felt d="M-190 60C-200 -80 -110 -150 0 -150C110 -150 200 -80 190 60C190 200 110 280 0 280C-110 280 -190 200 -190 60Z" c={BR} e={BD} /><Fuzz rx={170} ry={190} n={90} />
        <g transform="translate(0 80)"><Felt d={EL(118, 142)} c={CR} e="#c9a675" st="#b98d58" /></g>
        <g transform={`translate(56 -30) scale(${hb})`}><Felt d={HT} c="#e8483f" e="#a82b28" /><path d={HT} transform="scale(0.76)" fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="12 9" strokeLinecap="round" /></g>
        {/* kaki simen */}
        <g transform="translate(178 268) rotate(12)"><Felt d="M-110 -76C-60 -96 60 -96 130 -84C150 -120 210 -128 236 -86C258 -30 250 60 220 88C180 110 -60 104 -108 80C-128 40 -128 -40 -110 -76Z" c="#fbfaf5" e="#c4ccd2" />{[-70, -30, 10, 50, 90].map((x) => <path key={x} d={`M${x} -84C${x + 18} -30 ${x + 18} 40 ${x} 92`} stroke="#d3dadf" strokeWidth={6} fill="none" />)}<path transform="translate(20 6) scale(0.72)" d={HT} fill="#ff7d6b" /><path transform="translate(96 -20) scale(1)" d="M-7 -24H7V-7H24V7H7V24H-7V7H-24V-7H-7Z" fill="#3fae84" /><path d="M-50 40q14 -22 28 0t28 0" stroke="#4d86bd" strokeWidth={7} fill="none" strokeLinecap="round" /><circle cx={150} cy={40} r={13} fill="#ffd166" /><g transform="translate(222 0)"><ellipse rx={30} ry={62} fill={BR} /><ellipse cx={6} rx={17} ry={38} fill={CR} /></g></g>
        {/* lengan */}
        <g transform="translate(-172 -40) rotate(28)"><Felt d="M-40 -30C-60 40 -64 120 -40 160C-10 184 34 170 40 130C48 70 44 0 24 -40Z" c={BR} e={BD} /><Fuzz rx={36} ry={90} n={22} s={60} /></g>
        <g transform={`translate(168 -66) rotate(${-128 + wv})`}><Felt d="M-34 -30C-56 40 -60 120 -38 166C-10 194 38 182 44 138C50 70 40 0 24 -40Z" c={BR} e={BD} /><g transform="translate(2 142)"><Felt d={EL(24, 26)} c={CR} e="#c9a675" /></g></g>
        {/* kepala */}
        <g transform={`translate(0 -250) rotate(${tl} 0 100)`}>
          {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 142} -112)`}><Felt d={EL(66, 66)} c={BR} e={BD} /><Felt d={EL(34, 34)} c={CR} e="#c9a675" /></g>)}
          <Felt d="M-186 0C-190 -110 -110 -160 0 -160C110 -160 190 -110 186 0C182 100 110 142 0 142C-110 142 -182 100 -186 0Z" c={BR} e={BD} /><Fuzz rx={168} ry={136} n={90} s={40} />
          <g transform="translate(0 52)"><Felt d={EL(86, 66)} c={CR} e="#c9a675" st="#b98d58" /></g><path d="M-30 16C-30 -2 30 -2 30 16C30 34 12 46 0 46C-12 46 -30 34 -30 16Z" fill="#4a2a1a" /><path d="M0 46V64M-34 70Q-14 92 0 66Q14 92 34 70" stroke="#4a2a1a" strokeWidth={8} fill="none" strokeLinecap="round" />
          {[-76, 76].map((x) => <g key={x} transform={`translate(${x} -22) scale(1 ${Math.max(0.1, bl)})`}><circle r={22} fill="#2a1812" /><circle cx={7} cy={-8} r={7} fill="#fff" /></g>)}{[-116, 116].map((x) => <ellipse key={x} cx={x} cy={36} rx={24} ry={17} fill="#ff8d7f" opacity={0.6} />)}
          {/* plaster dahi */}
          <g transform="translate(-60 -100) rotate(-24)"><Felt d="M-62 -20C-78 -20 -78 20 -62 20H62C78 20 78 -20 62 -20Z" c="#ffd9a8" e="#c79a64" /><rect x={-24} y={-20} width={48} height={40} fill="#fff1d9" />{[[-46, -7], [-46, 7], [46, -7], [46, 7]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={3.4} fill="#c79a64" />)}</g>
        </g>
      </g>
      {[0, 1, 2].map((i) => { const u = (t * 2 + i / 3) % 1; return <g key={i} transform={`translate(${960 + i * 40 + wave(t, 2, i / 3) * 18} ${400 - u * 190}) scale(${0.62 * Math.sin(Math.PI * u)})`}><Felt d={HT} c={['#ff7d6b', '#fff', '#ffd166'][i]} e="#2b5f94" /></g>; })}
    </svg></AbsoluteFill>
  );
};
