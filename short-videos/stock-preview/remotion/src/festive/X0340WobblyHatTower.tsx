import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;

/** menara topi merah bertindan | bergoyang dan mengimbang | studio | depan | minimal 3D-look | merah, peach | sisi */
export const X0340WobblyHatTower: React.FC = () => {
  const t = useT();
  const n = 8, cx = 960, by = 920, wb = wave(t, 2), w3 = wave(t, 3, 0.2);
  const L = N(n).map((i) => { const s = 1 - i * 0.055, k = i / (n - 1); return {i, s, x: cx + k * k * (120 * wb + 30 * w3) + (i % 2 ? 9 : -9), y: by - i * 92 * (1 - i * 0.028), a: k * (15 * wb + 4 * w3) + (i % 2 ? 2 : -2)}; });
  return <Sv bg="#ffd2b8"><defs><R id="b" y={0.5} r={0.85} s="0 #ffeada, .6 #ffd3ba, 1 #f2a684" /><R id="rd" x={0.34} y={0.25} r={0.95} s="0 #ff7a6a, .4 #e53a3f, .8 #b31d2e, 1 #7d0f20" /><R id="fu" x={0.4} y={0.25} r={0.85} s="0 #fff, .6 #fbeee6, 1 #dcc0b2" /></defs><rect width={W} height={H} fill="url(#b)" /><path d="M0 830Q960 790 1920 830V1080H0Z" fill="#f9b899" opacity={0.6} /><ellipse cx={cx + 30} cy={by + 46} rx={330} ry={38} fill="#a8553c" opacity={0.35} />
    {L.map(({i, s, x, y, a}) => { const top = i === n - 1, tp = 26 * wave(t, 2, -0.1); return <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d={top ? `M-170 0Q-160 -150 -60 -220Q20 -280 ${110 + tp} -250Q${170 + tp} -220 ${190 + tp * 1.6} -130L${150 + tp * 1.6} -120Q${130 + tp} -180 100 -180Q150 -100 170 0Z` : 'M-176 0Q-170 -120 -90 -150H90Q170 -120 176 0Z'} fill="url(#rd)" /><path d="M-130 -40Q-120 -100 -70 -124" stroke="#ffb3a6" strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.6} />{top && <g transform={`translate(${176 + tp * 1.7} -96)`}><circle r={50} fill="url(#fu)" />{N(9).map((q) => <circle key={q} cx={40 * Math.cos(q * 0.7)} cy={40 * Math.sin(q * 0.7)} r={17} fill="url(#fu)" />)}</g>}<path d="M-180 24Q0 70 180 24" stroke="#7d2a20" strokeWidth={34} strokeLinecap="round" fill="none" opacity={0.25} transform="translate(0 22)" />{N(13).map((q) => <circle key={q} cx={-186 + q * 31} cy={12 + 9 * Math.sin((q / 12) * Math.PI) + 4 * Math.sin(q * 2.3)} r={36} fill="url(#fu)" />)}{N(20).map((q) => <path key={q} d={`M${-190 + q * 19.6} ${-2 + ((q * 17) % 34)}q6 -7 12 0`} stroke="#d9bfb0" strokeWidth={4} fill="none" strokeLinecap="round" />)}</g>; })}
    {rnd(6, 24, 4).map((q, i) => { const k = fr(q[1] + t); return <circle key={i} cx={q[0] * 1920} cy={1060 - 1000 * k} r={4 + q[2] * 14} fill="#fff" opacity={0.45 * Math.sin(k * Math.PI)} />; })}
  </Sv>;
};
