import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Cat air malam: gerai pasar malam tutup diselimuti kanvas biru yang berkibar, mentol bergoyang, lopak air memantulkan cahaya. */
const r = mulberry32(342);
const blob = (x: number, y: number, a: number, b: number) => { const n = 12, p = Array.from({length: n}, (_, i) => { const q = 0.75 + r() * 0.45, g = (i / n) * Math.PI * 2; return [x + Math.cos(g) * a * q, y + Math.sin(g) * b * q]; }); return p.map((v, i) => { const w = p[(i + 1) % n], u = p[(i + n - 1) % n]; return `${i ? '' : `M${((u[0] + v[0]) / 2).toFixed(0)} ${((u[1] + v[1]) / 2).toFixed(0)}`}Q${v[0].toFixed(0)} ${v[1].toFixed(0)} ${((v[0] + w[0]) / 2).toFixed(0)} ${((v[1] + w[1]) / 2).toFixed(0)}`; }).join('') + 'Z'; };
const SKY = Array.from({length: 46}, (_, i) => ({d: blob(r() * W, r() * 760, 120 + r() * 260, 60 + r() * 150), c: ['#16305c', '#28508a', '#0f2247', '#3c6a9e', '#1d2c5e'][i % 5], o: 0.2 + r() * 0.3}));
const GND = Array.from({length: 26}, (_, i) => ({d: blob(r() * W, 860 + r() * 220, 120 + r() * 260, 16 + r() * 40), c: ['#0e1d3b', '#27406b', '#1a2c50'][i % 3], o: 0.3 + r() * 0.3}));
const FLK = Array.from({length: 80}, () => ({x: r() * W, y: r() * 700, s: 1 + r() * 3}));
export const W342TarpStall: React.FC = () => {
  const t = useT(), X0 = 850, X1 = 1650, N = 16;
  const hem = (y: number, amp: number, k: number, ph: number) => Array.from({length: N + 1}, (_, i) => [X0 - 20 + ((X1 - X0 + 40) * i) / N + amp * 0.5 * wave(t, k, -i * 0.11 + ph), y + (i % 2 ? 16 : -6) + amp * wave(t, k, -i * 0.13 + ph + 0.2)]);
  const h = hem(790, 13, 2, 0), top = (x: number) => 330 + Math.abs(x - 1250) * 0.0;
  const curve = (p: number[][]) => p.map((v, i) => (i ? `Q${p[i - 1][0] + (v[0] - p[i - 1][0]) * 0.5} ${Math.max(v[1], p[i - 1][1]) + 9} ${v[0].toFixed(1)} ${v[1].toFixed(1)}` : '')).join('');
  const bulbs = Array.from({length: 9}, (_, i) => { const u = i / 8, x = 60 + u * 1800, y = 150 + Math.sin(u * Math.PI * 3) ** 2 * 60 + 40; return {x, y, a: 12 * wave(t, 2, -u * 0.6), on: i % 4 !== 2}; });
  return (
    <AbsoluteFill style={{background: '#132750'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="g342"><stop offset="0" stopColor="#ffe7a0" stopOpacity=".9" /><stop offset=".25" stopColor="#ffc95e" stopOpacity=".42" /><stop offset="1" stopColor="#ffb040" stopOpacity="0" /></radialGradient><linearGradient id="t342" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5fa0d6" /><stop offset=".6" stopColor="#2f6eb3" /><stop offset="1" stopColor="#1d4a86" /></linearGradient></defs>
      <rect width={W} height={H} fill="#1a3462" />{SKY.map((s, i) => <path key={i} d={s.d} fill={s.c} opacity={s.o} />)}{FLK.map((f, i) => <circle key={i} cx={f.x} cy={f.y} r={f.s} fill="#dfeaff" opacity={0.25 + 0.2 * wave(t, 1, i * 0.13)} />)}
      {/* gerai jauh */}
      {[[60, 560, 250], [350, 590, 210], [600, 600, 180], [1700, 570, 260]].map(([x, y, w], i) => <g key={i} opacity={0.62}><path d={`M${x} ${y}L${x + w * 0.5} ${y - 90}L${x + w} ${y}V${y + 210}H${x}Z`} fill={['#22406f', '#3a4d7c', '#2b5580', '#22406f'][i]} /><path d={`M${x} ${y}L${x + w * 0.5} ${y - 90}L${x + w} ${y}L${x + w * 0.8} ${y + 20}L${x + w * 0.6} ${y + 2}L${x + w * 0.4} ${y + 20}L${x + w * 0.2} ${y + 2}Z`} fill="#6d86b4" opacity={0.7} /></g>)}
      <path d="M-20 800C500 776 1300 790 1940 780V1100H-20Z" fill="#16294d" />{GND.map((s, i) => <path key={i} d={s.d} fill={s.c} opacity={s.o} />)}
      {/* lopak */}
      <path d={blob(560, 930, 0, 0)} fill="none" /><ellipse cx={600} cy={960} rx={430} ry={52} fill="#3f6ea6" opacity={0.65} /><ellipse cx={620} cy={962} rx={360} ry={36} fill="#7fa9d4" opacity={0.35} /><ellipse cx={1500} cy={1016} rx={330} ry={34} fill="#3f6ea6" opacity={0.55} />
      {[[480, 0], [740, 0.33], [600, 0.66], [1480, 0.2]].map(([x, p], i) => [0, 0.5].map((o) => { const q = (t * 3 + p + o) % 1; return <ellipse key={`${i}${o}`} cx={x} cy={i === 3 ? 1014 : 958} rx={20 + q * 110} ry={3 + q * 15} fill="none" stroke="#dcebff" strokeWidth={3} opacity={(1 - q) * Math.min(1, q * 6) * 0.6} />; }))}
      {[420, 640, 830].map((x, i) => <path key={x} d={`M${x} 930q${10 * wave(t, 3, i * 0.3)} 20 0 40t0 34`} stroke="#ffd98a" strokeWidth={22} strokeLinecap="round" opacity={0.36} fill="none" />)}
      {/* gerai utama */}
      <ellipse cx={1250} cy={862} rx={470} ry={30} fill="#07112a" opacity={0.6} />{[870, 1630].map((x) => <path key={x} d={`M${x} 330V850`} stroke="#c9b58c" strokeWidth={19} strokeLinecap="round" />)}<path d="M900 760H1600V850H900Z" fill="#5f4a3e" /><path d="M900 760H1600V776H900Z" fill="#a98a66" />{[960, 1080, 1200, 1320, 1440, 1560].map((x) => <path key={x} d={`M${x} 780V848`} stroke="#3d2f2a" strokeWidth={6} opacity={0.6} />)}
      <path d={`M${X0} ${top(X0)}C1000 ${300 + 8 * wave(t, 2)} 1500 ${300 - 8 * wave(t, 2)} ${X1} ${top(X1)}L${h[N][0]} ${h[N][1]}${curve([...h].reverse())}Z`} fill="url(#t342)" />
      {Array.from({length: N - 1}, (_, i) => { const u = (i + 1) / N, x = X0 + (X1 - X0) * u, q = h[i + 1]; return <path key={i} d={`M${x} ${312 + Math.abs(u - 0.5) * 30}C${x + 30 * wave(t, 2, -i * 0.11)} 470 ${q[0] - 34 * wave(t, 2, -i * 0.11 + 0.25)} 640 ${q[0]} ${q[1]}`} stroke={i % 2 ? '#14376b' : '#a5cdf0'} strokeWidth={i % 2 ? 20 : 13} opacity={i % 2 ? 0.34 : 0.4} fill="none" strokeLinecap="round" />; })}
      <path d={`M850 560C1000 ${590 + 14 * wave(t, 2)} 1450 ${560 - 14 * wave(t, 2)} 1650 576`} stroke="#e7d6a8" strokeWidth={9} fill="none" /><g transform={`translate(1250 578) rotate(${10 * wave(t, 2, 0.2)})`} stroke="#e7d6a8" strokeWidth={8} fill="none" strokeLinecap="round"><path d="M0 0C-50 -40 -66 10 0 6C66 10 50 -40 0 0ZM0 6C-10 40 -26 54 -34 78M0 6C10 40 22 58 32 74" /></g>
      {/* bumbung berjalur */}
      {Array.from({length: 10}, (_, i) => { const x = 810 + i * 88, d = 9 * wave(t, 2, -i * 0.1); return <path key={i} d={`M${900 + i * 70} 214H${970 + i * 70}L${x + 88} ${340 + d * 0.4}q-44 ${44 + d} -88 0Z`} fill={i % 2 ? '#f3e3c0' : '#d9a23c'} opacity={0.95} />; })}<path d="M892 208H1608" stroke="#8a6a3a" strokeWidth={15} strokeLinecap="round" />
      {/* kerusi plastik bertindan */}
      <g transform="translate(740 850)">{[0, 1, 2].map((i) => <g key={i} transform={`translate(${i * 3} ${-i * 27})`}><path d="M-60 0L-46 -90H46L60 0H42L34 -72H-34L-42 0Z" fill="#c94f45" /><path d="M-54 -104H54V-84H-54Z" fill="#e87a68" /></g>)}</g>
      {/* wayar mentol */}
      <path d={'M-20 150' + bulbs.map((b) => `L${b.x} ${b.y}`).join('') + 'L1950 170'} fill="none" stroke="#0b1631" strokeWidth={6} />
      {bulbs.map((b, i) => <g key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.a})`}>{b.on && <circle cy={62} r={150} fill="url(#g342)" opacity={0.75 + 0.1 * wave(t, 3, i * 0.2)} />}<path d="M0 0V34" stroke="#0b1631" strokeWidth={6} /><path d="M-10 30H10V44H-10Z" fill="#8a7a5a" /><path d="M-10 44C-28 62 -20 88 0 88S28 62 10 44Z" fill={b.on ? '#fff0b8' : '#5d7196'} /></g>)}
    </svg></AbsoluteFill>
  );
};
