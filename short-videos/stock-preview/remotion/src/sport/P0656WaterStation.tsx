import React from 'react';
import {mulberry32, useT, W, wave} from '../lib';
import {Box, clamp, ease, fr, G, iso, lerp, pl, seq, Sv} from './P0601StartCorral';

const p = iso(880, 300, 80), r = mulberry32(341), NX = 12, NY = 4, TZ = 1.35;
/** Meja stesen air isometrik: cawan terisi bergilir, jag menuang. */
export const P0656WaterStation: React.FC = () => {
  const t = useT(), jug = (k: number) => ({x: lerp(0.45, 7.05, 0.5 - 0.5 * Math.cos(6.2832 * (t + k * 0.5))), y: 0.55 + k * 1.1});
  void r;
  const Cup = ({x, y, f, c}: {x: number; y: number; f: number; c: string}) => { const a = p(x, y, TZ), b = p(x, y, TZ + 0.44), R = 15, Q = 21; return <g><ellipse cx={a[0] + 8} cy={a[1] + 4} rx={22} ry={11} fill="#274d5c" opacity={0.22} /><path d={`M${b[0] - Q} ${b[1]}L${a[0] - R} ${a[1]}A${R} ${R / 2} 0 0 0 ${a[0] + R} ${a[1]}L${b[0] + Q} ${b[1]}Z`} fill="#fff" /><path d={`M${b[0] + 4} ${b[1] + 8}L${a[0] + 4} ${a[1] + 7}A${R} ${R / 2} 0 0 0 ${a[0] + R} ${a[1]}L${b[0] + Q} ${b[1]}Z`} fill="#c5d9e2" opacity={0.7} /><path d={`M${b[0] - Q + 2} ${b[1] + 15}L${b[0] + Q - 2} ${b[1] + 15}L${b[0] + Q - 4} ${b[1] + 25}H${b[0] - Q + 4}Z`} fill={c} transform={`translate(0 2)`} /><ellipse cx={b[0]} cy={b[1]} rx={Q} ry={Q / 2} fill="#e7eff3" /><ellipse cx={b[0]} cy={b[1] + 2} rx={Q - 4} ry={Q / 2 - 2} fill="#9db7c2" />{f > 0.03 && <ellipse cx={b[0]} cy={b[1] + lerp(9, 2, f)} rx={(Q - 4) * lerp(0.7, 1, f)} ry={(Q / 2 - 2) * lerp(0.7, 1, f)} fill="#43b4e8" opacity={clamp(f * 4)} />}{f > 0.5 && <ellipse cx={b[0] - 5} cy={b[1] + lerp(7, 0, f)} rx={6} ry={2.4} fill="#fff" opacity={0.8} />}</g>; };
  return (
    <Sv>
      <defs><G id="b" a={[0, 0, 1, 1]} s={[[0, '#e4f6e9'], [1, '#b6e3d3']]} /></defs>
      <rect width={W} height={1080} fill="url(#b)" />
      <path d={pl([p(-14, 4.4), p(20, 4.4), p(20, 12), p(-14, 12)])} fill="#6f8290" /><path d={pl([p(-14, 4.1), p(20, 4.1), p(20, 4.4), p(-14, 4.4)])} fill="#fff" />{seq(14, (i) => { const x = -14 + ((i + fr(t * 4)) * 2.6) % 36.4; return <path key={i} d={pl([p(x, 7.4), p(x + 1.3, 7.4), p(x + 1.3, 7.65), p(x, 7.65)])} fill="#fff" opacity={0.85} />; })}
      {/* kaki meja, kain */}
      <path d={pl([p(-0.2, 2.6), p(8.2, 2.6), p(9.6, 3.6), p(1, 3.6)])} fill="#3b7d70" opacity={0.2} />
      <Box p={p} a={[-0.25, -0.15, 0]} s={[8, 2.7, TZ]} c={['#ffffff', '#3aa0d8', '#2683bb']} />
      {seq(8, (i) => <path key={i} d={pl([p(-0.25 + i, 2.55, 0), p(0.25 + i, 2.55, 0), p(0.25 + i, 2.55, TZ), p(-0.25 + i, 2.55, TZ)])} fill="#fff" opacity={0.22} />)}{seq(16, (i) => { const a = p(-0.25 + i * 0.5, 2.55, TZ), b = p(0.25 + i * 0.5, 2.55, TZ); return <path key={i} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}Q${(a[0] + b[0]) / 2 + 3 * wave(t, 2, i * 0.1)} ${(a[1] + b[1]) / 2 + 46} ${a[0]} ${a[1]}Z`} fill={i % 2 ? '#7bd08a' : '#fff'} />; })}
      {seq(5, (i) => { const a = p(7.75, 2.55 - i * 0.54, TZ), b = p(7.75, 2.01 - i * 0.54, TZ); return <path key={i} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + 46} ${a[0]} ${a[1]}Z`} fill={i % 2 ? '#62b673' : '#e4edf2'} />; })}
      {/* cawan + jag ikut kedalaman */}
      {seq(NY, (j) => seq(NX, (i) => { const x = 0.35 + i * 0.64, y = 0.2 + j * 0.62, k = j < 2 ? 0 : 1, J = jug(k), ph = 0.5 - 0.5 * Math.cos(6.2832 * (t + k * 0.5)), u = (x - 0.45) / 6.6, rising = Math.sin(6.2832 * (t + k * 0.5)) > 0, f = rising ? ease((ph - u) * 9 + 0.4) : ease((u - ph) * -9 + 0.4) * 1; void J; return <Cup key={`${i}${j}`} x={x} y={y} f={f} c={(i + j) % 3 === 0 ? '#7bd08a' : (i + j) % 3 === 1 ? '#3aa0d8' : '#ffc857'} />; }))}
      {[0, 1].map((k) => { const J = jug(k), s = Math.sin(6.2832 * (t + k * 0.5)), q = p(J.x, J.y, TZ + 1.55), pour = s > 0.03, e = p(J.x + 0.1, J.y, TZ + 0.45), tl = -52 * ease(s * 3); return <g key={k}>{pour && <path d={`M${q[0] - 52} ${q[1] - 2}Q${e[0] - 30} ${q[1] + 14} ${e[0] - 2} ${e[1]}`} stroke="#43b4e8" strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray="30 4" strokeDashoffset={-34 * 30 * t} />}<g transform={`translate(${q[0] + 10} ${q[1] - 20}) rotate(${tl})`}><path d="M-44 -62H40L52 58Q4 76 -52 58Z" fill="#bfe8fa" opacity={0.92} /><path d={`M-48 ${-8 + 8 * s}H46L52 58Q4 76 -52 58Z`} fill="#43b4e8" opacity={0.85} /><path d="M-44 -62H40L42 -48H-46Z" fill="#fff" /><path d="M-44 -62L-66 -74L-50 -40Z" fill="#dff4fd" /><path d="M44 -34Q88 -30 82 8Q76 36 50 34" stroke="#fff" strokeWidth={12} fill="none" /><path d="M-30 -38L-36 44" stroke="#fff" strokeWidth={8} opacity={0.7} strokeLinecap="round" /></g></g>; })}
      {/* tong + tangki */}
      {[[-3.2, 0.4, '#ffc857'], [-3.2, 2.1, '#7bd08a']].map(([x, y, c], i) => { const a = p(+x, +y), b = p(+x, +y, 1.6); return <g key={i}><ellipse cx={a[0] + 14} cy={a[1] + 6} rx={70} ry={34} fill="#3b7d70" opacity={0.25} /><path d={`M${b[0] - 58} ${b[1]}L${a[0] - 46} ${a[1]}A46 23 0 0 0 ${a[0] + 46} ${a[1]}L${b[0] + 58} ${b[1]}Z`} fill={c as string} /><path d={`M${b[0] + 10} ${b[1] + 28}L${a[0] + 8} ${a[1] + 22}A46 23 0 0 0 ${a[0] + 46} ${a[1]}L${b[0] + 58} ${b[1]}Z`} fill="#23424d" opacity={0.18} /><ellipse cx={b[0]} cy={b[1]} rx={58} ry={29} fill="#fff" /><ellipse cx={b[0]} cy={b[1] + 3} rx={48} ry={22} fill="#3c5661" />{seq(4, (k) => <ellipse key={k} cx={b[0] - 22 + k * 15} cy={b[1] + 2 - (k % 2) * 7} rx={13} ry={9} fill="#f4f8fa" stroke="#b8cad2" strokeWidth={2} />)}</g>; })}
      <Box p={p} a={[9.4, 0.2, 0]} s={[1.5, 1.5, 0.5]} c={['#e3b27a', '#a97746', '#c48f5b']} /><Box p={p} a={[9.55, 0.35, 0.5]} s={[1.2, 1.2, 1.5]} c={['#bfe8fa', '#58b5de', '#86d0ee']} /><Box p={p} a={[9.75, 0.55, 2]} s={[0.8, 0.8, 0.18]} c={['#fff', '#c3d6df', '#dbe8ee']} />
    </Sv>
  );
};
