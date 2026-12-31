import React from 'react';
import {f1, H, Lg, mod, mulberry32, pol, poly, Rg, Svg, TAU, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Laman rumah Damsyik dari atas: lantai ablaq, kolam lapan segi dengan pancuran, pasu limau dan jasmin; kelopak jatuh dan hanyut. */
const oct = (R: number, o = TAU / 16) => poly(times(8, (i) => pol(R, o + (i / 8) * TAU)));
export const K475DamascusCourtyard: React.FC = () => {
  const t = useT(), CX = 1160, CY = 540, r = mulberry32(12);
  return (
    <Svg bg="#e6dccb">
      <defs><Lg id="st" x2={1} s={[[0, '#f3ebdc'], [1, '#d9ccb4']]} /><Rg id="wt" cx={0.45} cy={0.42} r={0.62} s={[[0, '#a9e4e0'], [0.5, '#4fb0b8'], [1, '#1f7488']]} /><Rg id="sh" s={[[0.6, '#3a2a1a', 0.45], [1, '#3a2a1a', 0]]} /><clipPath id="oc"><path d={oct(268)} /></clipPath><Lg id="lt" x2={1} y2={1} s={[[0, '#fff3cf', 0.4], [0.45, '#fff3cf', 0], [1, '#2a1c10', 0.25]]} /></defs>
      <rect width={W} height={H} fill="url(#st)" />
      {/* jubin lantai: petak + berlian */}
      {times(17 * 10, (n) => { const i = n % 17, j = Math.floor(n / 17), x = i * 120 - 40, y = j * 120 - 60; return <g key={n} transform={`translate(${x} ${y})`}><rect x={2} y={2} width={116} height={116} fill={(i + j) % 2 ? '#efe5d2' : '#e2d5bb'} /><path d="M60 24L96 60L60 96L24 60Z" fill={(i + j) % 2 ? '#4a4440' : '#b5674a'} /><path d="M60 42L78 60L60 78L42 60Z" fill="#f6efe0" /></g>; })}
      {/* bingkai ablaq sekeliling kolam */}
      {[0, 1].map((k) => times(48, (i) => { const a = (i / 48) * TAU, b = ((i + 1) / 48) * TAU, m = (x: number, R: number) => { const q = mod(x - TAU / 16, TAU / 8) - TAU / 16; return pol((R * Math.cos(TAU / 16)) / Math.cos(q), x, CX, CY); }; return <path key={`${k}${i}`} d={poly([m(a, k ? 400 : 344), m(b, k ? 400 : 344), m(b, k ? 344 : 298), m(a, k ? 344 : 298)])} fill={(i + k) % 2 ? '#2f2b2a' : '#f8f2e4'} />; }))}
      <g transform={`translate(${CX} ${CY})`}>
        <path d={oct(300)} fill="#c9b48e" /><path d={oct(300)} fill="none" stroke="#fff6e2" strokeWidth={5} /><path d={oct(272)} fill="#7a6a4e" /><path d={oct(268)} fill="url(#wt)" />
        <g clipPath="url(#oc)">
          {/* mozek dasar beriak */}
          {times(8, (i) => <path key={i} transform={`rotate(${f1(i * 45 + 2.4 * wave(t, 1))})`} d={`M0 0C${f1(-40 + 5 * wave(t, 2))} -70 ${f1(-40 - 5 * wave(t, 2))} -150 0 -210C${f1(40 + 5 * wave(t, 2, 0.2))} -150 ${f1(40 - 5 * wave(t, 2, 0.2))} -70 0 0Z`} fill={i % 2 ? '#f6efe0' : '#e2b45a'} opacity={0.26} />)}
          {times(6, (i) => { const u = mod(i / 6 + t * 3); return <circle key={i} r={f1(20 + u * 260)} fill="none" stroke="#ffffff" strokeWidth={f1(7 * (1 - u) + 1)} strokeOpacity={f1(0.6 * (1 - u) * 100) / 100} />; })}
          {times(12, (i) => { const [x, y] = pol(150 + (i % 3) * 38, (i / 12) * TAU + 0.3), u = mod(t * 4 + i * 0.29); return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(u * 40)} fill="none" stroke="#eafcfa" strokeWidth={3} strokeOpacity={f1(0.6 * (1 - u) * 100) / 100} />; })}
        </g>
        {/* pancuran tengah */}
        <circle cx={8} cy={12} r={70} fill="#12485a" opacity={0.3} /><path d={oct(64)} fill="#efe5d2" stroke="#b9a47c" strokeWidth={5} /><path d={oct(46)} fill="#7fd0d2" /><circle r={15} fill="#efe5d2" stroke="#b9a47c" strokeWidth={4} />
        {times(16, (i) => { const a = (i / 16) * TAU; return times(5, (k) => { const u = mod(k / 5 + t * 5 + (i % 2) * 0.1), R = 14 + u * 128, s = 1 + 1.5 * Math.sin(Math.PI * u); const [x, y] = pol(R, a); return <ellipse key={`${i}${k}`} cx={f1(x)} cy={f1(y - 24 * Math.sin(Math.PI * u))} rx={f1(3.6 * s)} ry={f1(3.6 * s)} fill="#ffffff" opacity={f1((0.95 - u * 0.5) * 100) / 100} />; }); })}
      </g>
      {/* pasu */}
      {times(8, (i) => { const [x, y] = pol(470, (i / 8) * TAU + TAU / 16, CX, CY), k = i % 2; return <g key={i} transform={`translate(${f1(x)} ${f1(y)})`}><circle cx={14} cy={18} r={74} fill="url(#sh)" /><circle r={44} fill={k ? '#b5583a' : '#2f6f8a'} /><circle r={36} fill="#4a3320" />{times(15, (m) => { const a = m * 2.4, R = 12 + m * 3.8, [u, v] = pol(R, a); return <g key={m} transform={`translate(${f1(u + 2 * wave(t, 1, m * 0.13))} ${f1(v + 2 * wave(t, 1, m * 0.17))}) rotate(${f1((a * 180) / Math.PI + 90 + 7 * wave(t, 2, m * 0.1 + i * 0.2))})`}><path d="M0 14C-14 6 -15 -14 0 -26C15 -14 14 6 0 14Z" fill={m % 3 === 0 ? '#7fb04f' : m % 3 === 1 ? '#4f8a3a' : '#376f34'} /></g>; })}{times(6, (m) => { const [u, v] = pol(22 + (m % 2) * 22, m * 1.05 + 0.4); return k ? <circle key={m} cx={f1(u)} cy={f1(v)} r={9} fill="#ffcf3f" stroke="#e09a1c" strokeWidth={2} /> : <g key={m} transform={`translate(${f1(u)} ${f1(v)})`}>{times(5, (q) => <ellipse key={q} rx={4} ry={7.4} cy={-6} transform={`rotate(${q * 72})`} fill="#ffffff" />)}<circle r={2.6} fill="#f2c94e" /></g>; })}</g>; })}
      {/* iwan / bumbung kiri dengan bidai kayu, ruang teks */}
      <rect width={430} height={H} fill="#2a1c10" opacity={0.28} transform="translate(26 0)" /><rect width={420} height={H} fill="#a8553a" />{times(28, (i) => <g key={i}><rect y={i * 40} width={420} height={36} fill={i % 2 ? '#b5613f' : '#a34e34'} /><path d={`M0 ${i * 40 + 38}H420`} stroke="#6b2f1e" strokeWidth={5} opacity={0.5} /></g>)}<path d={times(11, (i) => `M${i * 40} 0V${H}`).join('')} stroke="#6b2f1e" strokeWidth={4} opacity={0.35} /><rect x={400} width={26} height={H} fill="#e9dcc0" />{times(27, (i) => <rect key={i} x={400} y={i * 40} width={26} height={20} fill="#2f2b2a" />)}
      {/* kelopak jasmin jatuh ke kolam */}
      {times(22, (i) => { const u = mod(i / 22 + t), [x0, y0] = pol(120 + r() * 420, r() * TAU, CX, CY), x = x0 + 50 * wave(t, 1, i * 0.17), y = y0 + 40 * wave(t, 1, i * 0.23), s = 1.9 - Math.min(1, u * 1.7) * 0.9, o = Math.min(1, u * 9, (1 - u) * 5); return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(i * 40 + 360 * t)}) scale(${f1(s * 100) / 100})`} opacity={f1(o * 100) / 100}><path d="M0 -10C9 -8 9 6 0 11C-9 6 -9 -8 0 -10Z" fill="#ffffff" stroke="#e2d9c4" strokeWidth={1.4} /></g>; })}
      <rect width={W} height={H} fill="url(#lt)" /><Vig c="#2a1c10" o={0.38} />
    </Svg>
  );
};
