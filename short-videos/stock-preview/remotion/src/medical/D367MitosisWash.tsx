import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air: satu sel melalui mitosis (kromosom berbaris, ditarik ke kutub, sel genting) dan kembali bercantum lembut. */
const r = mulberry32(367), SM = (u: number) => { const c = Math.max(0, Math.min(1, u)); return c * c * (3 - 2 * c); };
const CX = 700, CY = 540;
const CHR = Array.from({length: 9}, (_, i) => ({y: (i - 4) * 46 + (r() - 0.5) * 10, a: (r() - 0.5) * 30, rx: (r() - 0.5) * 230, ry: (r() - 0.5) * 230, s: 0.8 + r() * 0.35, c: i % 2}));
const RIM = Array.from({length: 40}, () => (r() - 0.5) * 7);
const SPL = Array.from({length: 90}, () => [r() * W, r() * H, 1.5 + r() * r() * 14, Math.floor(r() * 3)]), FIB = Array.from({length: 300}, () => [r() * W, r() * H, (r() - 0.5) * 20, (r() - 0.5) * 20]);
const GR = Array.from({length: 60}, () => { const a = r() * TAU, d = Math.sqrt(r()); return [Math.cos(a) * d, Math.sin(a) * d, 4 + r() * 11, r()]; });
const NB = Array.from({length: 7}, (_, i) => ({x: [1500, 1760, 1300, 180, 90, 1650, 1420][i], y: [220, 520, 930, 130, 880, 880, 560][i], s: [120, 140, 110, 120, 130, 96, 60][i], p: r()}));

export const D367MitosisWash: React.FC = () => {
  const t = useT(), u = 0.5 - 0.5 * Math.cos(TAU * t), al = SM(u / 0.3), sp = SM((u - 0.32) / 0.5), pin = SM((u - 0.5) / 0.5), D = 40 + 210 * sp + 40 * pin;
  const body = (k: number, j: number) => { const n = 80, o: string[] = []; for (let i = 0; i < n; i++) { const a = (i / n) * TAU, c = Math.cos(a), s = Math.sin(a), R = (300 - 46 * pin) * k, off = (sp * 90 + pin * 108), x = c * R + Math.sign(c) * off * Math.min(1, Math.abs(c) * 2.4), waist = 1 - (0.12 * sp + 0.8 * pin) * Math.exp(-((x / (90 + 40 * (1 - pin))) ** 2)), y = s * R * 0.98 * waist + 4 * Math.sin(a * 5 + TAU * t); o.push(`${i ? 'L' : 'M'}${(x + RIM[(i * j) % 40] * 0.6).toFixed(1)} ${(y + RIM[(i * j + 9) % 40] * 0.6).toFixed(1)}`); } return o.join('') + 'Z'; };
  const pole = 90 + 150 * al + 70 * sp + 40 * pin;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} strokeLinecap="round" strokeLinejoin="round">
      <defs><radialGradient id="p" cx="0.4" cy="0.45" r="0.9"><stop offset="0" stopColor="#fffdf8" /><stop offset="1" stopColor="#efe8dc" /></radialGradient><radialGradient id="ws"><stop offset="0" stopColor="#cbb6e6" stopOpacity="0.5" /><stop offset="0.8" stopColor="#cbb6e6" stopOpacity="0.2" /><stop offset="1" stopColor="#cbb6e6" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#p)" /><ellipse cx={CX + 40} cy={CY + 20} rx={720} ry={520} fill="url(#ws)" />
      {NB.map((n, i) => <g key={i} transform={`translate(${n.x + 10 * wave(t, 1, n.p)} ${n.y + 8 * wave(t, 1, n.p + 0.3)})`} opacity={0.5}><circle r={n.s} fill="#a9cdb8" opacity={0.5} /><circle r={n.s * 0.95} cx={4} cy={5} fill="#a9cdb8" opacity={0.4} /><circle r={n.s} fill="none" stroke="#6fa389" strokeWidth={4} opacity={0.6} /><circle r={n.s * 0.42} cx={-8} cy={6} fill="#8f78c0" opacity={0.55} /><circle r={n.s * 0.42} cx={-8} cy={6} fill="none" stroke="#5f4a94" strokeWidth={3} opacity={0.5} /></g>)}
      <g transform={`translate(${CX} ${CY}) rotate(${-8 + 3 * wave(t, 1)})`}>
        <path d={body(1.05, 3)} fill="#9fd0b4" opacity={0.42} /><path d={body(1, 7)} fill="#9fd0b4" opacity={0.42} transform="translate(5 7)" /><path d={body(0.9, 5)} fill="#e4f3e2" opacity={0.7} /><path d={body(1.05, 3)} fill="none" stroke="#4f9478" strokeWidth={6} opacity={0.7} />
        {GR.map(([x, y, s, p], i) => { const X = x * 230 + Math.sign(x) * (sp * 90 + pin * 100), w = 1 - 0.85 * pin * Math.exp(-((X / 120) ** 2)); return <circle key={i} cx={X + 6 * wave(t, 2, p)} cy={y * 230 * w} r={s} fill={i % 3 ? '#6fb594' : '#e6b36a'} opacity={0.32} />; })}
        {/* membran nukleus pudar */}
        <circle r={190} fill="#cbb6e6" opacity={0.42 * (1 - al)} /><circle r={190} fill="none" stroke="#7a5fae" strokeWidth={5} opacity={0.7 * (1 - al)} strokeDasharray="26 12" />
        {/* gelendong */}
        {al > 0.02 && [-1, 1].map((d) => CHR.map((c, i) => <path key={`${d}${i}`} d={`M${d * pole} 0Q${d * pole * 0.5} ${c.y * 1.25} ${d * Math.max(4, D - 40) * (sp > 0 ? 1 : 0.1)} ${c.y * (1 - 0.25 * sp)}`} stroke="#4f9478" strokeWidth={3.4} fill="none" opacity={0.55 * al} />))}
        {[-1, 1].map((d) => <g key={d} transform={`translate(${d * pole} 0)`} opacity={al}>{Array.from({length: 12}, (_, i) => <path key={i} d={`M12 0H${36 + 5 * wave(t, 3, i * 0.17)}`} transform={`rotate(${i * 30 + 15})`} stroke="#4f9478" strokeWidth={3} opacity={0.6} />)}<circle r={13} fill="#e6964a" opacity={0.85} /><circle r={13} fill="none" stroke="#a85f22" strokeWidth={3} /></g>)}
        {/* kromosom */}
        {CHR.map((c, i) => [-1, 1].map((d) => { const x = c.rx * (1 - al) + d * (8 + (D - 34) * sp), y = c.ry * (1 - al) + c.y * al * (1 - 0.25 * sp), a = c.a + (c.rx * 0.6) * (1 - al), bend = d * 34 * sp; return <g key={`${i}${d}`} transform={`translate(${x} ${y}) rotate(${a * (1 - sp)}) scale(${c.s})`}><path d={`M${-bend - d * 4} -32Q${bend * 0.7 + d * 7} 0 ${-bend - d * 4} 32`} stroke={c.c ? '#6a45a8' : '#c2477f'} strokeWidth={19} fill="none" opacity={0.72} /><path d={`M${-bend - d * 4} -30Q${bend * 0.7 + d * 7} 0 ${-bend - d * 4} 30`} stroke={c.c ? '#3f2475' : '#8a2456'} strokeWidth={7} fill="none" opacity={0.6} /><path d={`M${-bend - d * 8} -28l3 9`} stroke="#fff" strokeWidth={4} opacity={0.6} /></g>; }))}
      </g>
      {SPL.map(([x, y, s, c], i) => <circle key={i} cx={x} cy={y} r={s} fill={['#a98fd6', '#8fc7a8', '#e0a8c2'][c]} opacity={0.25} />)}{FIB.map((f, i) => <path key={i} d={`M${f[0]} ${f[1]}l${f[2]} ${f[3]}`} stroke={i % 2 ? '#9a8f7c' : '#fff'} strokeWidth={1.1} opacity={0.2} />)}
    </svg>
  );
};
