import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Siluet kerusi komander di hadapan tingkap besar; galaksi data dua lengan berputar 180 darjah setiap loop. */
const CX = 960, CY = 430, r = mulberry32(27);
const ST = Array.from({length: 430}, () => { const q = r() ** 0.7, a = q * 5.4 + (r() - 0.5) * (0.9 - q * 0.45); return {q, a, s: 1.4 + r() * 3.2, c: r()}; });
const FAR = Array.from({length: 170}, () => ({x: r() * W, y: r() * 800, s: 0.8 + r() * 1.6, p: r(), k: 1 + Math.floor(r() * 3)}));
const at = (q: number, a: number) => { const R = 60 + q * 760, x = R * Math.cos(a), y = R * Math.sin(a) * 0.36; return [CX + x * 0.985 - y * 0.18, CY + x * 0.16 + y]; };
export const Y415CommanderChair: React.FC = () => {
  const t = useT(), rot = Math.PI * t;
  const LINK = Array.from({length: 15}, (_, i) => ST[i * 27]).filter((s) => s.q > 0.25);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#0a0620'}}>
      <defs>
        <radialGradient id="sp" cx="0.5" cy="0.42" r="0.75"><stop offset="0" stopColor="#5a2a8a" /><stop offset="0.4" stopColor="#2a1660" /><stop offset="1" stopColor="#0a0622" /></radialGradient>
        <radialGradient id="co"><stop offset="0" stopColor="#fff4fb" /><stop offset="0.12" stopColor="#ffc4ea" stopOpacity="0.9" /><stop offset="0.4" stopColor="#e85ab8" stopOpacity="0.4" /><stop offset="1" stopColor="#8a3ad0" stopOpacity="0" /></radialGradient>
        <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5b2c86" /><stop offset="0.3" stopColor="#22103f" /><stop offset="1" stopColor="#06030f" /></linearGradient>
        <radialGradient id="rf"><stop offset="0" stopColor="#ff9ad8" stopOpacity="0.6" /><stop offset="1" stopColor="#ff9ad8" stopOpacity="0" /></radialGradient>
        <linearGradient id="ch" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#120823" /><stop offset="1" stopColor="#040209" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#sp)" />
      {FAR.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#e6dcff" opacity={0.45 + 0.4 * wave(t, s.k, s.p)} />)}
      <ellipse cx={CX} cy={CY} rx={900} ry={330} fill="url(#co)" opacity={0.55} transform={`rotate(9 ${CX} ${CY})`} />
      {[0, Math.PI].map((o) => LINK.map((s, i) => { const a = at(s.q, s.a + rot + o), n = LINK[(i + 1) % LINK.length], b = at(n.q, n.a + rot + o); return Math.hypot(a[0] - b[0], a[1] - b[1]) < 190 && <path key={`${o}${i}`} d={`M${a}L${b}`} stroke="#8fe0ff" strokeOpacity={0.4} strokeWidth={2} />; }))}
      {[0, Math.PI].map((o) => ST.map((s, i) => { const p = at(s.q, s.a + rot + o); return <circle key={`${o}${i}`} cx={p[0]} cy={p[1]} r={s.s} fill={s.c > 0.75 ? '#8fe0ff' : s.c > 0.4 ? '#ffb0e4' : '#fff'} opacity={0.9 - s.q * 0.4} />; }))}
      {[0, Math.PI].map((o) => LINK.map((s, i) => { const p = at(s.q, s.a + rot + o); return <g key={`${o}${i}`}><circle cx={p[0]} cy={p[1]} r={8} fill="#dff8ff" /><circle cx={p[0]} cy={p[1]} r={15} stroke="#8fe0ff" strokeWidth={2.5} fill="none" opacity={0.7} /></g>; }))}
      <circle cx={CX} cy={CY} r={230} fill="url(#co)" />
      {/* rangka tingkap */}
      <path d="M-10 -10H1930V1090H-10ZM150 96L60 720Q960 830 1860 720L1770 96Q960 40 150 96Z" fill="#07040f" fillRule="evenodd" /><path d="M150 96L60 720Q960 830 1860 720L1770 96Q960 40 150 96Z" stroke="#a05ad8" strokeWidth={5} fill="none" opacity={0.8} />
      {[[610, 66, 560, 772], [1310, 66, 1360, 772]].map((l, i) => <g key={i}><path d={`M${l[0]} ${l[1]}L${l[2]} ${l[3]}`} stroke="#07040f" strokeWidth={34} /><path d={`M${l[0] + (i ? -17 : 17)} ${l[1]}L${l[2] + (i ? -17 : 17)} ${l[3]}`} stroke="#a05ad8" strokeWidth={3} opacity={0.7} /></g>)}
      {/* lantai */}
      <path d="M0 792Q960 868 1920 792V1080H0Z" fill="url(#fl)" /><ellipse cx={CX} cy={850} rx={620} ry={70} fill="url(#rf)" opacity={0.75 + 0.15 * wave(t, 2)} />
      {Array.from({length: 11}, (_, i) => <path key={i} d={`M${CX + (i - 5) * 150} 836L${CX + (i - 5) * 370} 1080`} stroke="#c98af0" strokeOpacity={0.14} strokeWidth={3} />)}
      {/* konsol sisi */}
      {[-1, 1].map((s) => <g key={s} transform={`translate(${CX} 0) scale(${s} 1)`}><path d="M470 1080L520 862L900 828L980 850V1080Z" fill="#090513" /><path d="M520 862L900 828L980 850" stroke="#ff9ad8" strokeWidth={4} fill="none" opacity={0.7} />
        {Array.from({length: 18}, (_, i) => <rect key={i} x={556 + (i % 6) * 58} y={886 - (i % 6) * 4 + Math.floor(i / 6) * 36} width={36} height={14} rx={3} fill={['#8fe0ff', '#ff7ac4', '#ffd27a'][(i * 7) % 3]} opacity={0.25 + 0.6 * Math.max(0, wave(t, 1 + (i % 4), i * 0.23))} transform={`skewY(-5) translate(0 ${50 + (i % 6) * 5})`} />)}</g>)}
      {/* kerusi */}
      <g transform={`translate(${CX} 1000) rotate(${1.6 * wave(t, 1)} 0 60)`}>
        <ellipse cy={76} rx={330} ry={30} fill="#000" opacity={0.6} />
        <path d="M-128 -640C-136 -716 136 -716 128 -640L172 -170C176 -96 130 -60 0 -60S-176 -96 -172 -170Z" fill="url(#ch)" />
        <path d="M-128 -640C-136 -716 136 -716 128 -640L172 -170" stroke="#ff9ad8" strokeWidth={6} fill="none" /><path d="M-128 -640L-172 -170" stroke="#ff9ad8" strokeWidth={6} />
        <path d="M-88 -612C-92 -660 92 -660 88 -612L96 -520C40 -500 -40 -500 -96 -520Z" fill="#1b0d33" /><path d="M-104 -470C-40 -450 40 -450 104 -470L128 -180C60 -150 -60 -150 -128 -180Z" fill="#160a2b" /><path d="M-112 -372Q0 -350 112 -372M-122 -276Q0 -252 122 -276" stroke="#3a1c60" strokeWidth={6} fill="none" />
        {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><path d="M168 -286H300C322 -286 326 -246 302 -242H206L196 -60H160Z" fill="#0a0516" /><path d="M172 -286H300C314 -286 320 -272 318 -262" stroke="#ff9ad8" strokeWidth={5} fill="none" /><rect x={232} y={-300} width={54} height={12} rx={5} fill="#8fe0ff" opacity={0.6 + 0.4 * wave(t, 3, s * 0.2)} /></g>)}
        <path d="M-210 -90H210L180 -20H-180Z" fill="#07030f" /><path d="M-40 -20H40L60 60H-60Z" fill="#07030f" /><path d="M-190 90C-170 46 170 46 190 90Z" fill="#0b0618" /><path d="M-190 88C-170 46 170 46 190 88" stroke="#c98af0" strokeWidth={4} fill="none" />
      </g>
    </svg>
  );
};
