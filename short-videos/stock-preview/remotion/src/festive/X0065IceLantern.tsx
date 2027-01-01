import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;

const CX = 1270;
const LN = [[260, 800, 0.42], [520, 770, 0.34], [720, 752, 0.27], [860, 740, 0.21]];
const Lan: React.FC<{t: number; p: number; big?: boolean}> = ({t, p, big}) => { const f = 0.8 + 0.1 * wave(t, 5, p) + 0.08 * wave(t, 8, p * 2); return <g><ellipse cy={10} rx={430} ry={90} fill="url(#g)" opacity={f * 0.9} /><ellipse cy={6} rx={236} ry={34} fill="#3a5680" opacity={0.5} /><path d="M-210 -20C-222 -200 -214 -360 -200 -420Q0 -470 200 -420C214 -360 222 -200 210 -20Q0 40 -210 -20Z" fill="url(#ic)" /><path d="M-210 -20C-222 -200 -214 -360 -200 -420Q0 -470 200 -420C214 -360 222 -200 210 -20Q0 40 -210 -20Z" fill="url(#gl)" opacity={f} />
  <path d="M-128 -60C-136 -200 -132 -330 -124 -400Q0 -424 124 -400C132 -330 136 -200 128 -60Q0 -24 -128 -60Z" fill="#ffc46a" opacity={0.28 * f} /><ellipse cy={-412} rx={196} ry={42} fill="#dff3ff" opacity={0.75} /><ellipse cy={-408} rx={126} ry={25} fill="url(#op)" opacity={f} />
  {big && <><g opacity={0.95}><ellipse cy={-64} rx={60} ry={13} fill="#ffe0a0" opacity={0.7} /><rect x={-40} y={-190} width={80} height={128} rx={8} fill="#fff1d4" /><ellipse cy={-190} rx={40} ry={9} fill="#ffdc96" /><path d="M0 -190v-16" stroke="#4a2f1c" strokeWidth={4} /><path d={`M0 -202C-27 -232 ${-12 + 7 * wave(t, 5, p)} -274 ${9 * wave(t, 4, p)} -322C${20 + 6 * wave(t, 6, p)} -272 27 -232 0 -202Z`} fill="#ff9f3a" /><path d={`M0 -206C-14 -226 -5 -254 ${4 * wave(t, 4, p)} -280C12 -250 14 -226 0 -206Z`} fill="#fff6c8" /></g>
    {[[-166, -250, 20, 1], [158, -170, -30, 1], [-150, -110, 70, 0.8], [170, -320, 120, 0.8]].map(([x, y, a, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={0.8}><path d="M0 -58Q8 -44 22 -46Q16 -30 26 -18Q14 -14 20 4Q8 2 0 20Q-8 2 -20 4Q-14 -14 -26 -18Q-16 -30 -22 -46Q-8 -44 0 -58Z" fill="#2b6a50" /><path d="M0 -50V16" stroke="#7fc0a0" strokeWidth={2.5} /><circle cx={-8} cy={28} r={10} fill="#c9282f" /><circle cx={11} cy={30} r={10} fill="#e0444a" /></g>)}
    {rg(4, 46, (r, i) => <ellipse key={i} cx={(r() < 0.5 ? -1 : 1) * (140 + r() * 62)} cy={-40 - r() * 360} rx={2 + r() * 5} ry={4 + r() * 12} fill="#fff" opacity={0.25 + r() * 0.4} />)}<path d="M-186 -380C-198 -280 -198 -160 -190 -60M-170 -390V-250M184 -350C194 -260 194 -180 188 -90" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.55} /><path d="M-90 -30L-110 -120L-70 -170M100 -40L122 -110" stroke="#fff" strokeWidth={2.5} fill="none" opacity={0.5} /></>}
</g>; };
export const X0065IceLantern: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#1b2f5c">
      <defs><LG id="s" c={['#122147', '#2c4b86 .6', '#7f93c4']} /><LG id="sn" c={['#8fa9d6', '#4f6cab .5', '#2f4787']} /><RG id="g" c={['#ffcf80 0 .95', '#ff9f4a .4 .35', '#ff9f4a 1 0']} /><LG id="ic" h c={['#9cc8f0 0 .9', '#dff3ff .2 .7', '#a9d2f4 .5 .55', '#dff3ff .8 .7', '#7fb0e6 1 .9']} /><RG id="gl" c={['#fff1c0 0 .95', '#ffb85a .4 .7', '#ff8f3a .9 .12', '#ff8f3a 1 0']} y={0.6} r={0.62} /><RG id="op" c={['#fff3c8', '#ffc063 .6', '#e08a3a']} /></defs>
      <rect width={W} height={700} fill="url(#s)" />{rg(2, 60, (r, i) => <circle key={i} cx={r() * W} cy={r() * 460} r={0.8 + r() * 1.6} fill="#fff" opacity={0.3 + 0.4 * (0.5 + 0.5 * wave(t, 2, r()))} />)}
      {rg(6, 26, (r, i) => { const x = i * 78 - 20 + r() * 20, h = 220 + r() * 260; return <g key={i} transform={`translate(${x} 712)`}><path d={`M0 ${-h}L${h * 0.17} ${-h * 0.55}H${h * 0.09}L${h * 0.25} ${-h * 0.2}H${h * 0.12}L${h * 0.3} 0H${-h * 0.3}L${-h * 0.12} ${-h * 0.2}H${-h * 0.25}L${-h * 0.09} ${-h * 0.55}H${-h * 0.17}Z`} fill={i % 2 ? '#1a2c57' : '#213768'} /><path d={`M0 ${-h}L${h * 0.17} ${-h * 0.55}L${h * 0.03} ${-h * 0.68}L${-h * 0.1} ${-h * 0.6}Z`} fill="#b9cdf0" opacity={0.55} /></g>; })}
      <path d="M0 700C400 660 700 720 1000 690C1400 660 1700 700 1920 680V1080H0Z" fill="url(#sn)" /><path d="M900 712C760 800 560 850 420 1080H1120C1080 900 1010 800 960 712Z" fill="#dfe9ff" opacity={0.28} />
      {LN.map(([x, y, s], i) => <g key={i}><g transform={`translate(${x} ${y + 60}) scale(${s})`}><Lan t={t} p={i * 0.23} /></g></g>)}
      <circle cx={CX} cy={720} r={640} fill="url(#g)" opacity={0.25 + 0.03 * wave(t, 5)} /><path d="M700 950C900 890 1100 930 1300 915C1600 895 1750 940 1920 920V1080H640Z" fill="#a9bfe6" opacity={0.55} />
      <g transform={`translate(${CX} 930) scale(1.5)`}><Lan t={t} p={0.1} big /></g>
      <path d="M850 950C1000 905 1080 948 1180 944C1320 936 1500 930 1700 962C1600 1010 1000 1010 850 950Z" fill="#eaf1ff" opacity={0.9} /><path d="M900 962C1100 940 1400 944 1660 966" stroke="#ffcf9a" strokeWidth={8} fill="none" opacity={0.5} strokeLinecap="round" />
      <Snow t={t} n={120} s={8} r={[2, 7]} />
    </Svg>
  );
};
