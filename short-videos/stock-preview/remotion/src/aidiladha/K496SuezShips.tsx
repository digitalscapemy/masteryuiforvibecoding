import React from 'react';
import {f1, H, Lg, mix, mod, mulberry32, Rg, Svg, TAU, times, useT, Vig, W, wave} from './K401CounterchangeCamels';
import {Coco} from './K451TerengganuStiltHouse';

/** Terusan Suez: kapal kontena gergasi meluncur di belakang bandar siluet, udara emas berdebu, burung merpati berpusing. */
export const K496SuezShips: React.FC = () => {
  const t = useT(), r = mulberry32(9);
  const Ship: React.FC<{x: number; y: number; s: number; c: string; f: number; hz: string}> = ({x, y, s, c, f, hz}) => {
    const q = mulberry32(f * 7 + 3); return (
      <g transform={`translate(${f1(x)} ${f1(y + 2 * wave(t, 2, f * 0.3))}) scale(${s})`}>
        {times(17, (i) => i === 12 ? null : times(3 + Math.floor(q() * 3), (k) => { const z = q(); return <g key={`${i}${k}`}><rect x={-690 + i * 74} y={-170 - k * 30} width={71} height={28} fill={mix(mix('#8a4a28', '#3f4a4a', z), hz, 0.32 + 0.12 * q())} /><path d={`M${-690 + i * 74 + 10} ${-166 - k * 30}v20m12 -20v20m12 -20v20m12 -20v20m12 -20v20`} stroke="#3a2210" strokeOpacity={0.18} strokeWidth={3} /></g>; }))}
        <path d="M194 -142V-360H262V-142Z" fill={mix(c, '#f2d9a4', 0.6)} /><path d="M176 -360H280V-384H176Z" fill={mix(c, '#f2d9a4', 0.4)} /><path d={times(6, (i) => `M200 ${-340 + i * 30}h56v9h-56z`).join('')} fill={mix(c, '#ffe9b8', 0.85)} /><path d="M228 -384V-440M208 -420H248" stroke={c} strokeWidth={6} />
        <path d="M-740 -142H640L720 -176L650 0H-700Q-734 -60 -740 -142Z" fill={c} /><path d="M-712 -34H664L650 0H-700Z" fill={mix(c, '#a8432a', 0.6)} /><path d="M-740 -128H702" stroke={mix(c, '#f2d9a4', 0.45)} strokeWidth={5} /></g>);
  };
  const L = 3900, bl = (sd: number, y0: number, c: string, lt: string, lo: number, hi: number, n: number) => { const q = mulberry32(sd), w0 = W / n; return times(n + 1, (i) => { const x = i * w0 - 30, w = w0 * (0.86 + 0.3 * q()), h = lo + q() * (hi - lo), y = y0 - h, cols = Math.floor(w / 42), ty = q(); return <g key={i}><rect x={f1(x)} y={f1(y)} width={f1(w)} height={f1(h + 200)} fill={c} /><rect x={f1(x - 5)} y={f1(y - 8)} width={f1(w + 10)} height={14} fill={c} />{ty < 0.35 ? <g><path d={`M${f1(x + w * 0.3)} ${f1(y)}v-26h34v26z`} fill={c} /><ellipse cx={f1(x + w * 0.3 + 17)} cy={f1(y - 28)} rx={20} ry={11} fill={c} /></g> : ty < 0.6 ? <g><path d={`M${f1(x + w * 0.6)} ${f1(y - 6)}v-24`} stroke={c} strokeWidth={6} /><path d={`M${f1(x + w * 0.6 - 24)} ${f1(y - 44)}Q${f1(x + w * 0.6 - 10)} ${f1(y - 14)} ${f1(x + w * 0.6 + 20)} ${f1(y - 24)}Z`} fill={c} /></g> : ty < 0.8 ? <g><path d={times(5, (k) => `M${f1(x + 14 + k * 22)} ${f1(y - 6)}v-46`).join('')} stroke={c} strokeWidth={5} /><path d={`M${f1(x + 4)} ${f1(y - 52)}h${110}l12 -10h-134z`} fill={c} /></g> : null}{times(cols, (a) => times(Math.floor(h / 56), (b) => q() < 0.42 ? <path key={`${a}${b}`} d={`M${f1(x + 14 + a * 42)} ${f1(y + 50 + b * 56)}v-18a9 9 0 0 1 18 0v18z`} fill={lt} opacity={f1((0.55 + 0.35 * wave(t, 1, q())) * 100) / 100} /> : null))}</g>; }); };
  return (
    <Svg bg="#e8b56a">
      <defs><Lg id="sk" s={[[0, '#d98a3f'], [0.34, '#f2b65f'], [0.62, '#ffe2a0'], [1, '#f7c880']]} /><Rg id="sn" s={[[0, '#fffbe8'], [0.2, '#ffefb8', 0.9], [0.5, '#ffd880', 0.35], [1, '#ffd880', 0]]} /><Lg id="wt" s={[[0, '#f6cf8a'], [1, '#c98a48']]} />{[0, 1, 2].map((i) => <Lg key={i} id={`h${i}`} s={[[0, '#ffdf9a', 0], [1, '#ffdf9a', 0.75 - i * 0.14]]} />)}</defs>
      <rect width={W} height={H} fill="url(#sk)" /><circle cx={620} cy={400} r={560} fill="url(#sn)" /><circle cx={620} cy={400} r={74} fill="#fffdf0" />
      {times(6, (i) => <path key={i} d={`M${f1(-300 + i * 420 + 40 * wave(t, 1, i * 0.21))} ${130 + ((i * 71) % 190)}q160 -26 330 0q-160 20 -330 0z`} fill="#fff0c4" opacity={0.34} />)}
      {/* tebing jauh */}<path d="M0 640Q300 600 620 628T1300 610T1920 634V760H0Z" fill="#dda35a" /><rect y={690} width={W} height={200} fill="url(#wt)" />
      <Ship x={mod(t + 0.62) * L - 900} y={704} s={0.62} c="#a8713c" f={1} hz="#e2ab62" /><rect y={560} width={W} height={190} fill="url(#h0)" />
      <Ship x={mod(t + 0.12) * L - 1000} y={800} s={1} c="#7a4a26" f={2} hz="#c98a4a" />
      {times(34, (i) => { const y = 712 + (i % 12) * 9, x = mod(r() + t * (1 + (i % 2))) * 2100 - 90; return <path key={i} d={`M${f1(x)} ${y}h${f1(40 + r() * 70)}`} stroke="#fff0c4" strokeWidth={4} opacity={0.55} strokeLinecap="round" />; })}
      <rect y={650} width={W} height={190} fill="url(#h1)" />
      <g>{bl(4, 900, '#8a5228', '#ffcf74', 90, 220, 11)}</g>
      {/* menara masjid + kubah */}
      <g fill="#6e3d1c"><path d="M1384 900V404H1430V900Z" /><path d="M1370 520H1444V536H1370ZM1374 408H1440V424H1374ZM1392 404V352H1422V404ZM1388 352Q1388 318 1407 296Q1426 318 1426 352Z" /><path d="M1407 298V268" stroke="#6e3d1c" strokeWidth={5} /><path d="M1500 900V660H1720V900ZM1524 660Q1520 560 1610 516Q1700 560 1696 660Z" /><path d="M1610 520V474" stroke="#6e3d1c" strokeWidth={6} /></g><path d={times(5, (i) => `M${1520 + i * 38} 760v-34a12 12 0 0 1 24 0v34z`).join('')} fill="#ffcf74" opacity={0.85} />
      {[[130, 480, 36], [250, 380, -30], [1000, 420, 34], [1860, 500, -40]].map(([x, h, b], i) => <Coco key={i} x={x} y={930} h={h} b={b} t={t} ph={i * 0.23} c="#5a3216" c2="#6e4220" tr="#5a3216" />)}
      <rect y={740} width={W} height={240} fill="url(#h2)" />
      <g>{bl(12, 1080, '#4a2812', '#ffb850', 70, 190, 8)}</g>
      {/* jemuran, tali lampu */}
      {[[170, 900, 520, 912], [900, 930, 1280, 916]].map(([a, b, c, d], k) => <g key={k}><path d={`M${a} ${b}Q${(a + c) / 2} ${(b + d) / 2 + 30} ${c} ${d}`} stroke="#2f180a" strokeWidth={4} fill="none" />{times(6, (i) => { const u = (i + 0.7) / 6.4, x = a + (c - a) * u, y = b + (d - b) * u + 60 * u * (1 - u), s = 9 * wave(t, 2, -i * 0.12 + k * 0.4); return <path key={i} d={`M${f1(x - 20)} ${f1(y)}h40l${f1(s)} 54q-20 ${f1(8 * wave(t, 2, i * 0.2))} -40 0z`} fill={['#c9682a', '#e8a850', '#8a4420', '#f2cf8a'][(i + k) % 4]} />; })}</g>)}
      {/* merpati berpusing */}
      {times(16, (i) => { const a = TAU * (t + i / 16 + 0.03 * ((i * 7) % 5)), R = 1 + 0.12 * ((i * 3) % 4), x = 1030 + 330 * R * Math.cos(a), y = 300 + 96 * R * Math.sin(a) + 20 * ((i * 5) % 3), s = 0.75 + 0.35 * Math.sin(a), w = 15 * wave(t, 24 + (i % 4), i * 0.3); return <path key={i} transform={`translate(${f1(x)} ${f1(y)}) scale(${f1(-Math.sign(Math.sin(a) || 1) * s)} ${f1(s)})`} d={`M22 0Q6 -7 -4 -4L-14 ${f1(-14 - w)}L-10 -2L-26 3L-8 5Q8 8 22 0Z`} fill={Math.sin(a) > 0 ? '#5a3216' : '#a8703a'} />; })}
      {times(60, (i) => { const x = mod(r() + t * (1 + (i % 2))) * 1980 - 30, y = r() * H + 14 * wave(t, 2, r()); return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(1.5 + r() * 3)} fill="#fff3cc" opacity={f1((0.2 + r() * 0.4) * 100) / 100} />; })}
      <Vig c="#4a200a" o={0.4} />
    </Svg>
  );
};
