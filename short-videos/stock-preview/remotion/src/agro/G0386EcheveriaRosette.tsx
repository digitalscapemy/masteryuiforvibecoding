import React, {useMemo} from 'react';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (x: number) => ((x % 1) + 1) % 1;
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0386EcheveriaRosette: React.FC = () => {
  const t = useT();
  const P = [['#dff0e0', '#a3c9ae', '#6f9f86', '#f3b0bc'], ['#efe6fa', '#c0b0de', '#8f7fb8', '#f2a3c9'], ['#fde6e4', '#eeb3b4', '#c47f8c', '#e8687f'], ['#e2f3f2', '#9fcbd0', '#64989f', '#d3a3d8']];
  const S: [number, number, number, number, number][] = [[520, 470, 1.32, 0, 0], [1260, 620, 1.46, 1, 0.35], [1010, 170, 0.86, 2, 0.6], [1690, 260, 1.12, 0, 0.8], [190, 890, 1.02, 3, 0.5], [820, 940, 0.9, 2, 0.15], [1760, 890, 1.0, 2, 0.05], [120, 130, 0.86, 1, 0.7], [1440, 30, 0.6, 3, 0.25], [660, 60, 0.56, 3, 0.9], [470, 990, 0.5, 1, 0.3], [1480, 1040, 0.56, 3, 0.65]];
  const Pb = useMemo(() => { const r = mulberry32(6); return R(330).map(() => [r() * 1960 - 20, r() * 1120 - 20, 22 + r() * 30, r() * 180, r()]); }, []);
  return (
    <Svg bg="#cfcac6">
      <defs>{P.map((p, i) => <React.Fragment key={i}><Lg id={`l${i}`} c={[p[3], p[0], p[1], p[2]]} /></React.Fragment>)}<Rg id="pb" c={['#ffffff', '#f3efec', '#d3ccc8']} x={0.35} y={0.28} r={0.8} /><Rg id="sh" c={['#5f5560', '#5f5560']} o={[0.6, 0]} /></defs>
      {Pb.map(([x, y, r, a, k], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * (0.68 + k * 0.24)} transform={`rotate(${a} ${x} ${y})`} fill="url(#pb)" stroke="#b9b0ad" strokeWidth={2} />)}
      {S.map(([x, y, s, c, ph], q) => { const k = 0.5 + 0.5 * wave(t, 1, ph), N = 44; return <g key={q} transform={`translate(${x} ${y}) rotate(${wave(t, 1, ph + 0.25) * 5}) scale(${s})`}><circle cx={18} cy={26} r={262} fill="url(#sh)" />{R(N).map((z) => { const n = N - z, u = n / N, a = n * 137.508, l = (26 + Math.sqrt(u) * 190) * (0.86 + 0.14 * k * (0.5 + u * 0.5)), w = 15 + Math.sqrt(u) * 50, br = u > 0.3 ? 1 : 0.94; return <g key={n} transform={`rotate(${a}) scale(${br})`}><path d={`M0 0C${-w * 0.5} ${-l * 0.2} ${-w * 1.16} ${-l * 0.62} ${-w * 0.72} ${-l * 0.86}C${-w * 0.45} ${-l * 0.97} ${-w * 0.16} ${-l * 0.97} 0 ${-l * 1.07}C${w * 0.16} ${-l * 0.97} ${w * 0.45} ${-l * 0.97} ${w * 0.72} ${-l * 0.86}C${w * 1.16} ${-l * 0.62} ${w * 0.5} ${-l * 0.2} 0 0Z`} fill={`url(#l${c})`} stroke={P[c][2]} strokeOpacity={0.45} strokeWidth={2} /><path d={`M${-w * 0.5} ${-l * 0.6}C${-w * 0.56} ${-l * 0.76} ${-w * 0.3} ${-l * 0.86} ${-w * 0.1} ${-l * 0.9}`} stroke="#fff" strokeWidth={w * 0.13} strokeLinecap="round" fill="none" opacity={0.65} /><path d={`M${-w * 0.66} ${-l * 0.86}C${-w * 0.4} ${-l * 0.97} ${-w * 0.16} ${-l * 0.97} 0 ${-l * 1.07}C${w * 0.16} ${-l * 0.97} ${w * 0.4} ${-l * 0.97} ${w * 0.66} ${-l * 0.86}`} stroke={P[c][3]} strokeWidth={w * 0.17} strokeLinecap="round" fill="none" opacity={0.25 + 0.7 * k} /></g>; })}</g>; })}
      {R(14).map((i) => { const k = pulse(t * 2, fr(i * 0.173), 0.07), x = (i * 331) % 1880 + 20, y = (i * 217) % 1040 + 20; return k > 0.06 ? <path key={i} d="M0 -20C2 -5 5 -2 20 0C5 2 2 5 0 20C-2 5 -5 2 -20 0C-5 -2 -2 -5 0 -20Z" transform={`translate(${x} ${y}) scale(${k})`} fill="#fff" /> : null; })}
    </Svg>
  );
};
