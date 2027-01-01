import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;

const I = (x: number, y: number, z = 0) => [960 + (x - y) * 0.866, 560 + (x + y) * 0.5 - z];
const Box: React.FC<{x: number; y: number; z?: number; a: number; b: number; h: number; c: string[]}> = ({x, y, z = 0, a, b, h, c}) => <g><path d={poly([I(x, y, z + h), I(x + a, y, z + h), I(x + a, y + b, z + h), I(x, y + b, z + h)])} fill={c[0]} /><path d={poly([I(x, y + b, z + h), I(x + a, y + b, z + h), I(x + a, y + b, z), I(x, y + b, z)])} fill={c[1]} /><path d={poly([I(x + a, y, z + h), I(x + a, y + b, z + h), I(x + a, y + b, z), I(x + a, y, z)])} fill={c[2]} /></g>;
const Fir: React.FC<{x: number; y: number; s: number; t: number}> = ({x, y, s, t}) => { const [px, py] = I(x, y), sw = 1.3 * wave(t, 2, (x + y) / 900); return <g transform={`translate(${px} ${py}) scale(${s})`}><path d="M0 4L96 -28L120 0L30 22Z" fill="#8fb0cc" opacity={0.5} /><rect x={-6} y={-16} width={12} height={20} fill="#6a4630" />{[[-14, 46, 62], [-46, 37, 56], [-78, 26, 50]].map(([b, w, h], i) => <g key={i} transform={`rotate(${sw * (i + 1) * 0.5})`}><path d={`M0 ${b - h}L${-w} ${b}Q0 ${b + 15} ${w} ${b}Z`} fill="#2f8a63" /><path d={`M0 ${b - h}L${w} ${b}Q${w / 2} ${b + 10} 0 ${b + 8}Z`} fill="#1f6450" /><path d={`M0 ${b - h}L${-w * 0.55} ${b - h * 0.45}Q${-w * 0.2} ${b - h * 0.34} 0 ${b - h * 0.52}Q${w * 0.18} ${b - h * 0.4} ${w * 0.4} ${b - h * 0.6}Z`} fill="#fff" /></g>)}</g>; };
const TR = (() => { const r = mulberry32(3), o: {x: number; y: number; s: number}[] = []; for (const y of [-430, -270, 170, 330, 490, 650]) for (let x = -900; x <= 1100; x += 128) { if (y < -200 && x > 60 && x < 560) continue; const [px, py] = I(x, y); if (px < -80 || px > 2000 || py < 250) continue; o.push({x: x + (r() - 0.5) * 16, y: y + (r() - 0.5) * 16, s: 0.84 + r() * 0.34}); } return o.sort((a, b) => a.x + a.y - b.x - b.y); })();
export const X0014TreeFarm: React.FC = () => {
  const t = useT();

  const X = -1750 + 3100 * t, bump = Math.abs(wave(t, 14)) * 2.4, back = TR.filter((q) => q.y < 0), front = TR.filter((q) => q.y > 0), wh = (x: number, y: number) => { const [a, b] = I(x, y, 13); return <g transform={`translate(${a} ${b})`}><ellipse rx={14} ry={17} fill="#20242e" transform="skewY(28)" /><ellipse rx={6} ry={7.5} fill="#cfd6df" transform="skewY(28)" /></g>; };
  return (
    <Svg bg="#eef6fc">
      <defs><LG id="b" c={['#cfe6f5', '#eef7fd .4', '#ffffff']} /><RG id="sm" c={['#ffffff 0 .9', '#ffffff 1 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {seq(9).map((i) => <path key={i} d={poly([I(-1400, -520 + i * 160 + 40), I(1500, -520 + i * 160 + 40), I(1500, -520 + i * 160 + 62), I(-1400, -520 + i * 160 + 62)])} fill="#d3e5f2" opacity={0.7} />)}
      <path d={poly([I(-1500, -110), I(1600, -110), I(1600, 70), I(-1500, 70)])} fill="#d9e4ee" />{[-62, -44, 12, 30].map((y) => <path key={y} d={poly([I(-1500, y), I(1600, y)], false)} stroke="#b3c6d6" strokeWidth={6} />)}
      {back.filter((q) => q.x < 60).map((q, i) => <Fir key={i} {...q} t={t} />)}
      <path d={poly([I(160, -210), I(560, -210), I(660, -150), I(260, -150)])} fill="#8fb0cc" opacity={0.45} />
      <Box x={150} y={-400} a={260} b={190} h={120} c={['#a2332f', '#c8453b', '#8f2b2b']} />
      <path d={poly([I(138, -412, 118), I(138, -305, 205), I(422, -305, 205), I(422, -412, 118)])} fill="#dfeaf3" /><path d={poly([I(138, -198, 112), I(138, -305, 205), I(422, -305, 205), I(422, -198, 112)])} fill="#ffffff" /><path d={poly([I(410, -400, 120), I(410, -305, 200), I(410, -210, 120)])} fill="#8f2b2b" />
      <path d={poly([I(230, -210, 86), I(330, -210, 86), I(330, -210, 0), I(230, -210, 0)])} fill="#5f1d1f" /><path d={poly([I(230, -210, 86), I(330, -210, 86), I(330, -210, 0), I(230, -210, 0)])} fill="none" stroke="#fff" strokeWidth={5} /><path d={poly([I(230, -210, 86), I(330, -210, 0)], false) + poly([I(330, -210, 86), I(230, -210, 0)], false)} stroke="#fff" strokeWidth={4} /><path d={poly([I(410, -330, 90), I(410, -280, 90), I(410, -280, 50), I(410, -330, 50)])} fill={mix('#ffcf6b', '#fff1b8', 0.5 + 0.5 * wave(t, 2))} />
      {back.filter((q) => q.x >= 60).map((q, i) => <Fir key={i} {...q} t={t} />)}
      <g><path d={poly([I(X - 20, 20), I(X + 250, 20), I(X + 290, 56), I(X + 20, 56)])} fill="#7f9cb8" opacity={0.5} />{wh(X + 48, 22)}{wh(X + 205, 22)}<g transform={`translate(0 ${-bump})`}>
        <Box x={X} y={-60} z={16} a={150} b={80} h={30} c={['#7d2422', '#d2453c', '#9c2f2c']} /><Box x={X + 150} y={-60} z={16} a={70} b={80} h={74} c={['#e8584c', '#d2453c', '#9c2f2c']} /><Box x={X + 220} y={-60} z={16} a={48} b={80} h={36} c={['#e8584c', '#d2453c', '#9c2f2c']} />
        <path d={poly([I(X + 160, 20, 82), I(X + 212, 20, 82), I(X + 212, 20, 52), I(X + 160, 20, 52)])} fill="#bfe3f2" /><path d={poly([I(X + 220, -52, 84), I(X + 220, 12, 84), I(X + 220, 12, 54), I(X + 220, -52, 54)])} fill="#8fc2da" /><path d={poly([I(X + 268, -50, 40), I(X + 268, -34, 40), I(X + 268, -34, 28), I(X + 268, -50, 28)])} fill="#fff1b8" /><path d={poly([I(X + 268, -6, 40), I(X + 268, 10, 40), I(X + 268, 10, 28), I(X + 268, -6, 28)])} fill="#fff1b8" />
        {(() => { const [a, b] = I(X + 148, -20, 66), [c, d] = I(X - 96, -20, 74), an = (Math.atan2(d - b, c - a) * 180) / Math.PI, L = Math.hypot(c - a, d - b); return <g transform={`translate(${a} ${b}) rotate(${an})`}><path d={`M0 -42${seq(7).map((i) => `L${(i + 1) * L / 8} ${-38 + i * 5.2}L${(i + 0.7) * L / 8} ${-30 + i * 5}`).join('')}L${L} 0${seq(7).map((i) => `L${(7 - i) * L / 8} ${8 + i * 5.2}L${(6.7 - i) * L / 8} ${4 + i * 5}`).join('')}L0 42Z`} fill="#237a58" /><path d={`M10 24L${L * 0.9} 4L${L * 0.5} 20L10 40Z`} fill="#175744" />{[0.25, 0.55].map((u) => <path key={u} d={`M${u * L} ${-36 + u * 34}Q${u * L + 12} 0 ${u * L} ${36 - u * 34}`} stroke="#f4d79a" strokeWidth={4} fill="none" />)}<rect x={-26} y={-7} width={28} height={14} fill="#8a5a38" /></g>; })()}
      </g></g>
      {seq(6).map((i) => { const p = mod(t * 8 + i / 6), [a, b] = I(X - 20 - p * 110, -20, 14 + p * 26); return <circle key={i} cx={a} cy={b} r={10 + p * 24} fill="url(#sm)" opacity={(1 - p) * 0.9} />; })}
      {front.map((q, i) => <Fir key={i} {...q} t={t} />)}
      <Snow t={t} n={90} s={2} r={[2, 5]} c="#ffffff" o={0.95} />
    </Svg>
  );
};
