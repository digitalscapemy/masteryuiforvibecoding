import React from 'react';
import {f1, H, Lg, lit, mulberry32, Rg, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Rumah sarang lebah Harran gaya tanah liat: kon berlapis cap jari; matahari berayun dari timur ke barat, bayang memanjang mengikut. */
type C = {x: number; y: number; s: number; d: boolean; c: string};
const HS: C[] = (() => { const r = mulberry32(41), o: C[] = []; [[560, 0.42, 13], [640, 0.62, 9], [752, 0.95, 6]].forEach(([y, s, n], k) => { for (let i = 0; i < n; i++) o.push({x: (i + 0.5) * (2050 / n) - 60 + (r() - 0.5) * 60, y: y + (r() - 0.5) * 24, s: s * (0.92 + r() * 0.18), d: (i + k) % 2 === 0, c: ['#dca06a', '#e6b07c', '#cf925c', '#e9b98a'][Math.floor(r() * 4)]}); }); o.push({x: 1390, y: 940, s: 1.75, d: true, c: '#e2a870'}, {x: 1790, y: 965, s: 1.55, d: false, c: '#d6985f'}, {x: 230, y: 1010, s: 1.5, d: true, c: '#dca068'}); return o; })();
const CONE = 'M-100 0C-102 -50 -92 -96 -70 -140C-48 -186 -22 -224 0 -240C22 -224 48 -186 70 -140C92 -96 102 -50 100 0Q0 26 -100 0Z';
export const K458HarranBeehives: React.FC = () => {
  const t = useT(), a = wave(t, 1), sx = 960 + a * 700, sy = 260 + 90 * a * a, L = -a;
  return (
    <Svg bg="#f7d9b4">
      <defs>
        <Lg id="sk" s={[[0, '#8fc0d0'], [0.45, '#f3dcbc'], [0.62, '#fbc796']]} /><Rg id="sn" s={[[0, '#fff9e0'], [0.18, '#fff0b8'], [0.22, '#ffdf94', 0.55], [1, '#ffdf94', 0]]} /><Lg id="gd" s={[[0, '#e2b27c'], [1, '#b87f4a']]} />
        <Lg id="lt" x2={1} y2={0} s={[[0, '#3a1a08', f1(Math.max(0, 0.5 * a + 0.12) * 100) / 100], [0.5, '#3a1a08', 0.02], [1, '#3a1a08', f1(Math.max(0, -0.5 * a + 0.12) * 100) / 100]]} />
        <Rg id="hl" cx={0.5 + a * 0.22} cy={0.42} r={0.34} s={[[0, '#fff4d6', 0.62], [1, '#fff4d6', 0]]} /><Rg id="sd" s={[[0, '#4a2410', 0.5], [0.7, '#4a2410', 0.3], [1, '#4a2410', 0]]} />
      </defs>
      <rect width={W} height={620} fill="url(#sk)" /><circle cx={f1(sx)} cy={f1(sy)} r={430} fill="url(#sn)" /><circle cx={f1(sx)} cy={f1(sy)} r={62} fill="#fff6cf" />
      {times(3, (i) => <g key={i} transform={`translate(${f1(360 + i * 560 + 40 * wave(t, 1, i * 0.3))} ${150 + i * 46})`} fill="#fff7ea">{[[-70, 10, 40], [-26, -10, 52], [30, -4, 46], [76, 12, 34]].map(([x, y, r], k) => <circle key={k} cx={x} cy={y} r={r} />)}<rect x={-100} y={10} width={200} height={36} rx={18} /></g>)}
      <path d="M0 545Q300 500 640 535T1280 520T1920 540V640H0Z" fill="#d9a677" /><rect y={556} width={W} height={H - 556} fill="url(#gd)" />
      {times(60, (i) => { const r = mulberry32(i + 7), y = 590 + r() * 480, s = (y - 520) / 300; return <ellipse key={i} cx={f1(r() * W)} cy={f1(y)} rx={f1(34 * s)} ry={f1(6 * s)} fill={i % 2 ? '#a86f3e' : '#f0c894'} opacity={0.35} />; })}
      {HS.map((q, i) => (
        <g key={i} transform={`translate(${f1(q.x)} ${f1(q.y)}) scale(${f1(q.s * 100) / 100})`}>
          <path d={`M-96 0L${f1(-96 + L * 40)} -4L${f1(L * 330)} ${f1(-26 - 20 * (1 - Math.abs(a)))}L${f1(96 + L * 40)} 4L96 8Z`} fill="#5a2c12" opacity={f1((0.34 - 0.1 * (1 - Math.abs(a))) * 100) / 100} /><ellipse cy={4} rx={118} ry={22} fill="url(#sd)" />
          <path d={CONE} fill={q.c} />
          {times(9, (k) => { const y = -14 - k * 24, w = 100 * (1 - (k / 9.6) ** 1.6); return <g key={k} fill="none" strokeLinecap="round"><path d={`M${f1(-w)} ${y}Q0 ${y + 20} ${f1(w)} ${y}`} stroke={lit(q.c, -0.2)} strokeWidth={5} /><path d={`M${f1(-w)} ${y - 6}Q0 ${y + 14} ${f1(w)} ${y - 6}`} stroke={lit(q.c, 0.3)} strokeOpacity={0.7} strokeWidth={5} /></g>; })}
          {times(12, (k) => { const y = -30 - ((k * 47) % 170), w = 80 * (1 - (-y / 240) ** 1.5); return <ellipse key={k} cx={f1(-w + ((k * 61) % 100) * 0.02 * w)} cy={y} rx={9} ry={6} fill={lit(q.c, -0.12)} opacity={0.6} transform={`rotate(${k * 31} ${f1(-w + ((k * 61) % 100) * 0.02 * w)} ${y})`} />; })}
          <circle cy={-236} r={9} fill={lit(q.c, -0.4)} />
          {q.d ? <g><path d="M-34 14V-66Q0 -102 34 -66V14Z" fill={lit(q.c, 0.22)} /><path d="M-25 13V-62Q0 -88 25 -62V13Z" fill="#4a2616" /><path d={`M-25 13V-62Q0 -88 0 -76L${f1(-4 + 4 * wave(t, 1, i * 0.2))} 14Z`} fill="#3f8a94" /></g> : <g><rect x={-22} y={-104} width={44} height={46} rx={12} fill={lit(q.c, 0.22)} /><rect x={-14} y={-96} width={28} height={30} rx={8} fill="#4a2616" /></g>}
          <path d={CONE} fill="url(#lt)" /><path d={CONE} fill="url(#hl)" />
        </g>
      ))}
      <Vig c="#4a2008" o={0.32} />
    </Svg>
  );
};
