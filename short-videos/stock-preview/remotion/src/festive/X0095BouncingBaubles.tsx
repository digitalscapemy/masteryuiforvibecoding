import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const BL = [[250, 96, '#e8484c', 3, 0, 430], [520, 72, '#f2b93a', 4, 0.3, 320], [800, 120, '#2f9a80', 2, 0.55, 520], [1110, 84, '#f08aa8', 3, 0.2, 400], [1400, 110, '#4f86d6', 2, 0.05, 560], [1690, 78, '#f4ead6', 4, 0.65, 300]] as [number, number, string, number, number, number][];
export const X0095BouncingBaubles: React.FC = () => {
  const t = useT();

  const FY = 900;
  return (
    <Svg bg="#bfe5d6">
      <defs><LG id="b" c={['#d9f2e8', '#bfe5d6 .8', '#a5d6c4']} /><LG id="f" c={['#a9dac8', '#cdeee1']} /><RG id="s" c={['#1f5a4c 0 .55', '#1f5a4c .6 .18', '#1f5a4c 1 0']} />{BL.map(([, , c], i) => <RG key={i} id={`b${i}`} c={[mix(c, '#ffffff', 0.55), c + ' .42', mix(c, '#3a1040', 0.42)]} x={0.36} y={0.3} r={0.78} />)}</defs>
      <rect width={W} height={H} fill="url(#b)" /><rect y={FY - 40} width={W} height={H - FY + 40} fill="url(#f)" />
      {[[330, 200, 90], [960, 130, 60], [1560, 240, 110]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y + 10 * wave(t, 1, i / 3)} r={r} fill="#fff" opacity={0.22} />)}
      {BL.map(([x, r, c, k, p, h], i) => {
        const q = mod(t * k + p), ct = 0.12, air = q < ct ? 0 : (q - ct) / (1 - ct), y = air * (1 - air) * 4 * h, sq = q < ct ? Math.sin((q / ct) * Math.PI) * 0.34 : -0.16 * Math.abs(1 - 2 * air) ** 2 * Math.sin(air * Math.PI) ** 0.3, sx = 1 + sq * 0.8, sy = 1 - sq, Y = FY - y - r * sy, rot = (k % 2 ? 1 : -1) * 360 * t * (k > 2 ? 1 : 1) + p * 200, sh = 1 - y / (h * 1.5), rip = q / 0.3;
        return <g key={i}><ellipse cx={x + 8} cy={FY + 8} rx={r * (0.5 + 0.7 * sh) * sx} ry={r * 0.17 * sh + 4} fill="url(#s)" opacity={0.3 + 0.7 * sh} />{rip < 1 && <ellipse cx={x} cy={FY + 6} rx={r * (1 + rip * 0.9)} ry={r * (0.2 + rip * 0.17)} fill="none" stroke="#fff" strokeWidth={6 * (1 - rip)} opacity={1 - rip} />}
          <g transform={`translate(${x} ${Y}) scale(${sx} ${sy})`}><circle r={r} fill={`url(#b${i})`} /><g transform={`rotate(${rot})`}>{i % 3 === 0 ? <><path d={`M${-r * 0.97} ${-r * 0.16}Q0 ${r * 0.1} ${r * 0.97} ${-r * 0.16}V${r * 0.16}Q0 ${r * 0.42} ${-r * 0.97} ${r * 0.16}Z`} fill="#fff" opacity={0.85} /></> : i % 3 === 1 ? <path d={star(0, 0, r * 0.52, r * 0.24)} fill={c === '#f4ead6' ? '#e8484c' : '#fff'} opacity={0.9} stroke={c === '#f4ead6' ? '#e8484c' : '#fff'} strokeWidth={r * 0.1} strokeLinejoin="round" /> : seq(6).map((j) => <circle key={j} cx={Math.cos(j * TAU / 6) * r * 0.56} cy={Math.sin(j * TAU / 6) * r * 0.56} r={r * 0.14} fill="#fff" opacity={0.9} />)}<rect x={-r * 0.2} y={-r * 1.16} width={r * 0.4} height={r * 0.24} rx={r * 0.06} fill="#d9a93f" /><circle cy={-r * 1.24} r={r * 0.11} fill="none" stroke="#d9a93f" strokeWidth={r * 0.06} /></g><circle r={r} fill={`url(#b${i})`} opacity={0.28} /><ellipse cx={-r * 0.38} cy={-r * 0.46} rx={r * 0.24} ry={r * 0.14} fill="#fff" opacity={0.9} transform={`rotate(-36 ${-r * 0.38} ${-r * 0.46})`} /><path d={`M${r * 0.2} ${r * 0.84}A${r * 0.86} ${r * 0.86} 0 0 0 ${r * 0.8} ${r * 0.3}`} stroke="#fff" strokeWidth={r * 0.06} fill="none" strokeLinecap="round" opacity={0.35} /></g></g>;
      })}
    </Svg>
  );
};
