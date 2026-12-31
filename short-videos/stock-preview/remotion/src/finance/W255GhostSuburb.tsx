import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pinggir kota terbiar menatal: siluet rumah berlapis, papan tergantung, tiang elektrik dan tumbleweed berguling. */
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const P = 1920, SK = '#2b1838';
const HS = (seed: number, n: number) => many(seed, n, (r, i) => ({x: i * P / n, w: P / n * (0.62 + r() * 0.2), h: 0.42 + r() * 0.2, k: Math.floor(r() * 3), b: r(), t: r(), g: r()}));
const H1 = HS(3, 9), H2 = HS(9, 6), H3 = HS(14, 4);
const TW = (() => { const r = mulberry32(5); let s = ''; for (let i = 0; i < 46; i++) { const a = r() * TAU, b = a + 1.2 + r() * 2.4, q = 60 + r() * 22; s += `M${Math.cos(a) * q} ${Math.sin(a) * q}Q${(r() - 0.5) * 60} ${(r() - 0.5) * 60} ${Math.cos(b) * q} ${Math.sin(b) * q}`; } return s; })();
const House: React.FC<{q: typeof H1[number]; y: number; c: string; w: string; d: boolean; t: number}> = ({q, y, c, w, d, t}) => { const hh = q.w * q.h, rh = q.w * 0.3, x = q.x; return <g><path d={`M${x} ${y}V${y - hh}H${x + q.w}V${y}Z`} fill={c} />
  <path d={q.k === 0 ? `M${x - q.w * 0.07} ${y - hh}L${x + q.w * 0.5} ${y - hh - rh}L${x + q.w * 1.07} ${y - hh}Z` : q.k === 1 ? `M${x - q.w * 0.07} ${y - hh}L${x + q.w * 0.22} ${y - hh - rh * 0.9}H${x + q.w * 0.78}L${x + q.w * 1.07} ${y - hh}Z` : `M${x - q.w * 0.07} ${y - hh}L${x + q.w * 0.34} ${y - hh - rh}L${x + q.w * 0.6} ${y - hh - rh * 0.35}L${x + q.w * 0.78} ${y - hh - rh * 0.72}L${x + q.w * 1.07} ${y - hh}Z`} fill={c} /><rect x={x + q.w * 0.68} y={y - hh - rh * 1.05} width={q.w * 0.09} height={rh * 0.9} fill={c} />
  {[0.12, 0.66].map((k, i) => <g key={k}><rect x={x + q.w * k} y={y - hh * 0.72} width={q.w * 0.2} height={hh * 0.34} fill={w} opacity={q.b > 0.55 && i === 0 ? 0.9 : 0.35} />{d && <path d={`M${x + q.w * (k - 0.02)} ${y - hh * 0.7}l${q.w * 0.24} ${hh * 0.24}M${x + q.w * (k - 0.02)} ${y - hh * 0.44}l${q.w * 0.24} ${-hh * 0.2}`} stroke={c} strokeWidth={q.w * 0.034} />}</g>)}<rect x={x + q.w * 0.41} y={y - hh * 0.56} width={q.w * 0.17} height={hh * 0.56} fill={w} opacity={0.28} />
  {d && <g transform={`translate(${x + q.w * 0.84} ${y - hh}) rotate(${wave(t, 2, q.t) * 14 + 18})`}><rect x={0} y={0} width={q.w * 0.04} height={q.w * 0.2} fill={c} /></g>}{q.g > 0.4 && <path d={`M${x + q.w * 1.12} ${y}v${-hh * 0.34}m${-q.w * 0.09} 0h${q.w * 0.18}v${-hh * 0.2}h${-q.w * 0.18}z`} stroke={c} strokeWidth={q.w * 0.022} fill={c} />}</g>; };

export const W255GhostSuburb: React.FC = () => {
  const t = useT();
  const Row = ({h, y, c, w, k, d = false}: {h: typeof H1; y: number; c: string; w: string; k: number; d?: boolean}) => <g transform={`translate(${-fr(t * k) * P} 0)`}>{[0, P].map((o) => <g key={o} transform={`translate(${o} 0)`}>{h.map((q, i) => <House key={i} q={q} y={y} c={c} w={w} d={d} t={t} />)}</g>)}</g>;
  const tb = fr(t * 1 + 0.35), tx = 2100 - tb * 2400, ty = 960 - Math.abs(Math.sin(tb * Math.PI * 7)) * 110 * (0.6 + 0.4 * Math.cos(tb * 20));
  return (
    <AbsoluteFill style={{background: '#e8783c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('sk', 1, '#4a2a5c', '#a8486a .4', '#f0804a .72', '#ffc46a')}{G('sn', '#fff0b8', '#ffd98a .24 .9', '#ffb35a .5 .35', '#ffb35a 1 0')}{L('ds', 1, '#ffb46a 0 0', '#ffb46a .6 .42', '#ffb46a 1 0')}
        </defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={1330} cy={600} r={420} fill="url(#sn)" />
        {seq(7).map((i) => <path key={i} d={`M${fr(i * 0.31 + t) * 2600 - 500} ${120 + i * 56}q130 -16 260 0t240 4q-130 18 -260 8t-240 -12Z`} fill="#ffb07a" opacity={0.3} />)}
        <path d="M0 760Q500 700 1000 740T1920 720V1080H0Z" fill="#a8506a" opacity={0.8} />
        <Row h={H1} y={770} c="#94456a" w="#ffb06a" k={1} /><rect y={690} width={W} height={150} fill="url(#ds)" /><rect y={768} width={W} height={320} fill="#7f3a5e" />
        <Row h={H2} y={862} c="#5f2c52" w="#ff9a5a" k={2} d /><rect y={780} width={W} height={150} fill="url(#ds)" opacity={0.8} /><rect y={860} width={W} height={230} fill="#4f2447" />
        <g transform={`translate(${-fr(t * 3) * 960} 0)`} stroke={SK} fill="none">{seq(4).map((i) => <g key={i} transform={`translate(${i * 960} 0)`}><path d="M200 960V330M130 380H270M144 430H256" strokeWidth={15} /><path d="M140 384Q620 540 1100 384M260 384Q740 530 1220 384" strokeWidth={4} /></g>)}</g>
        <Row h={H3} y={962} c={SK} w="#8a3f56" k={3} d /><rect y={958} width={W} height={130} fill={SK} />
        <g transform={`translate(${-fr(t * 3) * 960} 0)`}>{seq(3).map((o) => <g key={o} transform={`translate(${o * 960} 0)`}>{seq(20).map((i) => <path key={i} d={`M${i * 48 + (i % 3) * 9} 966l-10 -${26 + (i * 17) % 34}M${i * 48 + (i % 3) * 9} 966l4 -${34 + (i * 23) % 40}M${i * 48 + (i % 3) * 9} 966l16 -${20 + (i * 11) % 30}`} stroke={SK} strokeWidth={5} />)}</g>)}</g>
        <path d="M0 1010H1920" stroke="#5a3050" strokeWidth={5} /><g transform={`translate(${-fr(t * 12) * 240} 0)`}>{seq(10).map((i) => <rect key={i} x={i * 240} y={1040} width={120} height={9} fill="#a8506a" />)}</g>
        <ellipse cx={tx} cy={1016} rx={74} ry={10} fill="#0f0716" opacity={0.6} /><g transform={`translate(${tx} ${ty - 14}) rotate(${-tb * 360 * 5}) scale(.86)`}><path d={TW} stroke="#c98a4a" strokeWidth={4} fill="none" /><path d={TW} stroke="#5a3018" strokeWidth={4} fill="none" transform="rotate(70) scale(.8)" /></g>
        {seq(26).map((i) => { const u = fr(i * 0.137 + t * 3); return <circle key={i} cx={2000 - u * 2100} cy={800 + (i * 37) % 260 + wave(t, 2, i * 0.3) * 12} r={1.5 + i % 4} fill="#ffd0a0" opacity={0.5} />; })}
      </svg>
    </AbsoluteFill>
  );
};
