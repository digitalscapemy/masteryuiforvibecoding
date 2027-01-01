import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';
import {cam, clamp, fr, G, lerp, pl, seq, sm, Sv} from './P0601StartCorral';

const C = cam({y: 2.2, f: 1100, cy: 520}), r = mulberry32(111);
const CR = seq(26, () => { let x = (r() - 0.5) * 40, z = 3 + r() ** 1.6 * 36; const d = r() * 6.28; return seq(7, () => { x += Math.cos(d) * 1.3 + (r() - 0.5) * 1.2; z = Math.max(2.3, z + Math.sin(d) * 1.1 + (r() - 0.5) * 1); return [x, z]; }); });
const DR = seq(70, () => ({x: r(), z: 2.6 + r() ** 2 * 34, l: 1.5 + r() * 3, k: 1 + Math.floor(r() * 2)}));
const BK = seq(24, (i) => ({z: 50 * 0.885 ** i, h: 0.25 + r() * 0.3, o: r() * 0.5}));
/** Laluan perlumbaan dibajak merentasi tasik beku. */
export const P0626FrozenLakeRace: React.FC = () => {
  const t = useT(), px = (z: number) => 5 * Math.sin(z * 0.075 + 0.5) * clamp(z / 16);
  return (
    <Sv>
      <defs><G id="s" s={[[0, '#a8cfe8'], [0.5, '#f4f1ee']]} /><G id="i" s={[[0, '#e9f4f8'], [0.25, '#b7dbe9'], [1, '#5fa3c4']]} /><G id="p" s={[[0, '#d7ecf4'], [0.5, '#79b6d2'], [1, '#2f7ea8']]} /><G id="sn" r s={[[0, '#fffdf2'], [0.3, '#fff6df', 0.7], [1, '#fff', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#s)" /><circle cx={1420} cy={330} r={330} fill="url(#sn)" /><circle cx={1420} cy={330} r={46} fill="#fffef8" />
      <path d={sm([[-40, 470], [160, 400], [330, 350], [520, 430], [760, 395], [980, 455], [1230, 410], [1500, 440], [1740, 370], [1960, 430]]) + 'V530H-40Z'} fill="#c2dbe8" /><path d={sm([[-40, 500], [220, 470], [520, 490], [820, 462], [1180, 496], [1520, 470], [1960, 492]]) + 'V530H-40Z'} fill="#9fc3d6" />
      {seq(90, (i) => { const x = i * 22 - 20, h = 16 + 16 * fr(i * 0.618) + (i % 7 === 0 ? 10 : 0); return <path key={i} d={`M${x - 8} 522L${x} ${522 - h}L${x + 8} 522Z`} fill="#6f9db3" />; })}
      <rect y={519} width={W} height={561} fill="url(#i)" />
      <ellipse cx={1420} cy={700} rx={160 + 10 * wave(t, 1)} ry={300} fill="#fffbe9" opacity={0.3} />
      {CR.map((c, i) => <g key={i}><path d={pl(c.map(([x, z]) => C(x, 0, z)), false)} stroke="#2f7ea8" strokeWidth={Math.min(5, 24 / c[0][1])} opacity={0.35} fill="none" transform="translate(0 3)" /><path d={pl(c.map(([x, z]) => C(x, 0, z)), false)} stroke="#fff" strokeWidth={Math.min(5, 24 / c[0][1])} opacity={0.55 + 0.35 * wave(t, 2, i * 0.13)} fill="none" /></g>)}
      <path d={pl([...seq(40, (i) => { const z = lerp(2, 60, (i / 39) ** 2); return C(px(z) - 2.1, 0, z); }), ...seq(40, (i) => { const z = lerp(2, 60, ((39 - i) / 39) ** 2); return C(px(z) + 2.1, 0, z); })])} fill="url(#p)" />
      {seq(3, (k) => <path key={k} d={pl(seq(40, (i) => { const z = lerp(2, 60, (i / 39) ** 2); return C(px(z) + (k - 1) * 0.9 + 0.2 * Math.sin(z * 0.5 + k), 0, z); }), false)} stroke="#eaf8ff" strokeWidth={3} opacity={0.4} fill="none" strokeDasharray="60 24" />)}
      {/* ban salji + bendera */}
      {BK.map((b, i) => [-1, 1].map((d) => { const p = C(px(b.z) + d * 2.45, 0, b.z), s = p[2]; return <g key={`${i}${d}`}><path d={`M${p[0] - s * 0.85} ${p[1] + s * 0.12}Q${p[0] - s * 0.5} ${p[1] - s * b.h} ${p[0]} ${p[1] - s * b.h * 0.9}T${p[0] + s * 0.85} ${p[1] + s * 0.12}Z`} fill="#fff" /><path d={`M${p[0] - s * 0.85} ${p[1] + s * 0.12}Q${p[0] - s * 0.3} ${p[1] - s * 0.06} ${p[0] + s * 0.85} ${p[1] + s * 0.12}Z`} fill="#bcd9e6" />
        {i % 3 === 1 && (() => { const w = s * 0.13 * wave(t, 3, b.o), f = s * 0.13 * wave(t, 3, b.o - 0.15); return <g><path d={`M${p[0]} ${p[1] - s * 0.15}v${-s * 1.55}`} stroke="#4a6273" strokeWidth={s * 0.045} strokeLinecap="round" /><path d={`M${p[0]} ${p[1] - s * 1.68}Q${p[0] + s * 0.35} ${p[1] - s * 1.75 + w} ${p[0] + s * 0.75} ${p[1] - s * 1.5 + f}L${p[0]} ${p[1] - s * 1.15}Z`} fill={d > 0 ? '#e4513f' : '#f08f2f'} /><path d={`M${p[0]} ${p[1] - s * 1.4}Q${p[0] + s * 0.35} ${p[1] - s * 1.55 + w} ${p[0] + s * 0.75} ${p[1] - s * 1.5 + f}L${p[0]} ${p[1] - s * 1.15}Z`} fill="#8e2b2b" opacity={0.3} /></g>; })()}</g>; }))}
      {DR.map((d, i) => { const u = fr(d.x + t * d.k), x = (u - 0.5) * (d.z * 1.9 + 8), a = C(x, 0.05, d.z), b = C(x + d.l, 0.05 + 0.03 * wave(t, 3, d.x), d.z); return <path key={i} d={`M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2} ${a[1] - a[2] * 0.12} ${b[0]} ${b[1]}`} stroke="#fff" strokeWidth={a[2] * 0.06} strokeLinecap="round" fill="none" opacity={0.7 * Math.sin(Math.PI * u)} />; })}
    </Sv>
  );
};
