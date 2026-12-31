import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;

/** Jaket pemantul dan topi keledar tergantung di loker, berayun lembut sambil cahaya pemantul menyapu. */
export const D037ResponderGear: React.FC = () => {
  const t = useT(), sw = 2.6 * wave(t, 2), s2 = 4.5 * wave(t, 2, 0.12), gl = mod(t * 2) * 1.5 - 0.25;
  const Refl: React.FC<{d: string; id: string}> = ({d, id}) => <g><path d={d} fill="#c9d2d6" /><path d={d} fill="url(#hex)" /><path d={d} fill={`url(#${id})`} /></g>;
  return (
    <Sv bg="#1c2733">
      <defs>
        <G id="wl" v s="0 #324454, 1 #1a2530" /><G id="lk" s="0 #48606f, .08 #5d7888, .9 #3c5261, 1 #22313c" /><pattern id="hex" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width={14} height={14} fill="none" stroke="#7b8a92" strokeOpacity={0.45} strokeWidth={1.4} /></pattern>
        <linearGradient id="sw" gradientUnits="userSpaceOnUse" x1={-420 + gl * 1000} y1={0} x2={-180 + gl * 1000} y2={90}><stop offset={0} stopColor="#fff" stopOpacity={0} /><stop offset={0.5} stopColor="#fff" stopOpacity={1} /><stop offset={1} stopColor="#fff" stopOpacity={0} /></linearGradient>
        <G id="jy" s="0 #b9c51c, .25 #e9f23a, .5 #cdd92a, .75 #eef646, 1 #a7b218" /><G id="jn" s="0 #101b33, .3 #24385e, .55 #182846, .8 #263c64, 1 #0d172b" /><G id="sl" s="0 #0d172b, .5 #263c64, 1 #111d36" /><R id="hm" cx={0.36} cy={0.28} r={0.8} s="0 #fff, .4 #eef3f5, .8 #a9b8c1, 1 #6d7f8b" /><G id="vs" d="0 0 1 1" s="0 #3a5c7a, .4 #14273a, 1 #28465f" /><R id="lt" cx={0.38} cy={0.05} r={0.9} s="0 #ffe9b8 .5, 1 #ffe9b8 0" /><R id="sh" s="0 #060b11 .6, 1 #060b11 0" />
      </defs>
      <rect width={W} height={H} fill="url(#wl)" />
      {N(5).map((i) => <g key={i} transform={`translate(${i * 390 - 20} 0)`}><rect x={8} y={-10} width={374} height={1000} fill="url(#lk)" /><rect x={0} y={-10} width={9} height={1010} fill="#111a22" />{N(6).map((k) => <rect key={k} x={110} y={36 + k * 22} width={160} height={9} rx={4} fill="#1a2731" />)}<rect x={330} y={470} width={16} height={80} rx={8} fill="#c5d2d8" /><rect x={36} y={840} width={300} height={90} rx={8} fill="none" stroke="#22313c" strokeWidth={4} opacity={0.6} /></g>)}
      <rect y={990} width={W} height={90} fill="#0f171f" /><rect y={990} width={W} height={5} fill="#5d7888" opacity={0.6} />
      <rect x={250} y={150} width={1010} height={44} rx={10} fill="#8a5f3b" /><rect x={250} y={150} width={1010} height={10} rx={5} fill="#c0905f" />{[660, 1110].map((x) => <g key={x}><circle cx={x} cy={172} r={15} fill="#26323b" /><path d={`M${x} 172V206Q${x} 232 ${x + 20} 230`} stroke="#c5d2d8" strokeWidth={10} fill="none" strokeLinecap="round" /></g>)}
      <ellipse cx={690} cy={620} rx={360} ry={430} fill="url(#sh)" transform="translate(40 30)" /><ellipse cx={1140} cy={430} rx={190} ry={190} fill="url(#sh)" transform="translate(24 24)" />
      <g transform={`translate(660 222) rotate(${sw})`}>
        <path d="M-26 6Q0 -26 26 6" stroke="#c5d2d8" strokeWidth={8} fill="none" />
        <path d="M-150 40Q-250 70 -276 170L-330 590Q-330 620 -300 624L-226 630Q-206 630 -204 610L-160 300ZM150 40Q250 70 276 170L330 590Q330 620 300 624L226 630Q206 630 204 610L160 300Z" fill="url(#sl)" /><path d="M-316 480L-214 492L-222 548L-323 536ZM316 480L214 492L222 548L323 536Z" fill="#cdd92a" /><Refl id="sw" d="M-313 498L-216 510L-219 530L-315 518ZM313 498L216 510L219 530L315 518Z" />
        <path d="M-160 36Q-90 0 -50 6Q0 40 50 6Q90 0 160 36Q190 60 192 120L206 700Q206 724 180 724H-180Q-206 724 -206 700L-192 120Q-190 60 -160 36Z" fill="url(#jn)" />
        <path d="M-190 130Q0 160 190 130L196 380Q0 410 -198 380Z" fill="url(#jy)" /><path d="M-199 520Q0 548 201 520L203 610Q0 640 -203 610Z" fill="url(#jy)" />
        <Refl id="sw" d="M-195 250Q0 280 194 250L196 296Q0 326 -196 296Z" /><Refl id="sw" d="M-201 546Q0 574 202 546L203 586Q0 614 -202 586Z" /><Refl id="sw" d="M-140 32L-104 14L-84 268L-126 262ZM140 32L104 14L84 268L126 262Z" />
        <path d="M-60 0Q0 50 60 0L78 40Q0 100 -78 40Z" fill="#1c2c4c" /><path d="M0 60V722" stroke="#0a1222" strokeWidth={9} /><path d="M0 60V722" stroke="#8fa0ac" strokeWidth={3} strokeDasharray="6 6" /><rect x={-7} y={150} width={14} height={34} rx={5} fill="#c5d2d8" />
        <path d="M-168 420H-52V500Q-110 516 -168 500ZM52 420H168V500Q110 516 52 500Z" fill="#0f1a30" stroke="#33486f" strokeWidth={3} strokeDasharray="9 6" /><circle cx={110} cy={200} r={34} fill="#1f9d76" /><path d={plus(110, 200, 21)} fill="#fff" /><rect x={-150} y={188} width={62} height={34} rx={5} fill="#1c2c4c" /><path d="M-160 640Q-90 610 -30 660M150 650Q90 620 40 670M-150 90Q-120 110 -100 200" stroke="#0a1222" strokeWidth={6} fill="none" opacity={0.4} />
        <g transform={`translate(-130 420) rotate(${-sw + 5 * wave(t, 3)})`}><path d="M0 0V60" stroke="#e8553c" strokeWidth={7} /><rect x={-17} y={56} width={34} height={64} rx={9} fill="#202b36" /><circle cy={74} r={7} fill="#7dff9a" opacity={0.4 + 0.6 * pulse(mod(t * 5), 0.5, 0.2)} /></g>
      </g>
      <g transform={`translate(1130 230) rotate(${s2})`}>
        <path d="M-70 150Q-60 40 0 0Q60 40 74 150" stroke="#26323b" strokeWidth={11} fill="none" />
        <path d="M-160 290Q-172 130 -40 110Q120 94 160 220L176 300Q170 326 140 330H-120Q-156 330 -160 290Z" fill="url(#hm)" /><path d="M-160 264Q0 236 168 262L172 286Q0 262 -160 292Z" fill="#1f9d76" /><Refl id="sw" d="M-156 224Q-10 196 160 222L164 240Q-10 214 -158 244Z" /><path d="M-30 306Q80 286 176 298Q196 340 170 376Q90 396 -10 380Q-40 350 -30 306Z" fill="url(#vs)" opacity={0.93} /><path d="M10 318Q50 308 84 310L50 370Q24 370 10 366Z" fill="#fff" opacity={0.2} /><path d={plus(20, 172, 27)} fill="#1f9d76" /><circle cx={-100} cy={300} r={18} fill="#3a4a56" /><path d={`M-96 330Q-60 440 0 ${450 + 6 * wave(t, 2, 0.3)}Q50 440 70 382`} stroke="#26323b" strokeWidth={11} fill="none" />
      </g>
      <rect width={W} height={H} fill="url(#lt)" />
    </Sv>
  );
};
