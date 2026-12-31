import React from 'react';
import {f1, H, Lg, lit, mod, mulberry32, Svg, times, useT, W, wave} from './K401CounterchangeCamels';
import {Coco} from './K451TerengganuStiltHouse';

/** Komik garis tebal: terusan Bangkok; rumah kayu bertiang dan masjid kecil berkubah hijau, bot ekor panjang melintas, biawak berenang. */
const K = '#1f1b2e';
const st = {stroke: K, strokeWidth: 8, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const Hs: React.FC<{x: number; w: number; h: number; c: string; rf: string; t: number; i: number}> = ({x, w, h, c, rf, t, i}) => (
  <g transform={`translate(${x} 690)`}>
    {times(5, (k) => <path key={k} d={`M${14 + (k * (w - 28)) / 4} -34V${44 + (k % 2) * 8}`} stroke={K} strokeWidth={18} />)}<path d={`M14 6L${w - 14} -24M${w - 14} 6L14 -24`} stroke={K} strokeWidth={6} />
    <rect x={-22} y={-54} width={w + 44} height={24} fill={lit(c, -0.3)} {...st} />
    <rect y={-54 - h} width={w} height={h} fill={c} {...st} /><path d={times(Math.floor(w / 20), (k) => `M${k * 20 + 10} ${-48 - h}V-60`).join('')} stroke={K} strokeWidth={3} opacity={0.35} />
    <path d={`M-40 ${-50 - h}L${w * 0.18} ${-150 - h}H${w * 0.82}L${w + 40} ${-50 - h}Z`} fill={rf} {...st} /><path d={times(4, (k) => `M${-24 + k * (w * 0.05 + 6)} ${-66 - h - k * 21}H${w + 24 - k * (w * 0.05 + 6)}`).join('')} stroke={K} strokeWidth={4} opacity={0.5} />
    <rect x={w * 0.56} y={-54 - h * 0.78} width={w * 0.26} height={h * 0.78} fill="#2f3f6b" {...st} strokeWidth={6} /><path d={`M${w * 0.56} ${-54 - h * 0.78}h${w * 0.26}v${f1(h * 0.5 + 6 * wave(t, 1, i * 0.3))}q${-w * 0.065} -14 ${-w * 0.13} 0t${-w * 0.13} 0z`} fill="#ff8fa8" stroke={K} strokeWidth={5} />
    <rect x={w * 0.12} y={-54 - h * 0.74} width={w * 0.3} height={h * 0.42} fill="#ffe08a" {...st} strokeWidth={6} /><path d={`M${w * 0.27} ${-54 - h * 0.74}v${h * 0.42}M${w * 0.12} ${-54 - h * 0.53}h${w * 0.3}`} stroke={K} strokeWidth={5} />
    {times(3, (k) => <g key={k} transform={`translate(${w * 0.14 + k * w * 0.13} ${-54 - h * 0.3})`}><path d="M-13 0H13L9 20H-9Z" fill="#e8593a" stroke={K} strokeWidth={4} /><path d={`M0 0Q${f1(-16 + 4 * wave(t, 2, k * 0.2))} -18 -10 -30M0 0Q${f1(2 + 4 * wave(t, 2, k * 0.2))} -20 2 -38M0 0Q${f1(16 + 4 * wave(t, 2, k * 0.2))} -18 14 -28`} stroke="#3fa86a" strokeWidth={9} fill="none" strokeLinecap="round" /></g>)}
    {/* tangga air */}<path d={`M${w * 0.6} -34V60M${w * 0.78} -34V60M${w * 0.6} -14H${w * 0.78}M${w * 0.6} 8H${w * 0.78}M${w * 0.6} 30H${w * 0.78}`} stroke={K} strokeWidth={9} />
  </g>
);
export const K482BangkokKhlong: React.FC = () => {
  const t = useT(), r = mulberry32(4), bx = mod(t + 0.42) * 3000 - 560;
  return (
    <Svg bg="#8fdcf0">
      <defs><Lg id="sk" s={[[0, '#6fd0f2'], [0.6, '#d9f5ec'], [1, '#fff3c0']]} /><pattern id="dt" width={22} height={22} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={11} cy={11} r={4.4} fill="#ffffff" opacity={0.5} /></pattern><pattern id="dw" width={20} height={20} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={10} cy={10} r={4} fill="#1f6f8a" opacity={0.4} /></pattern><Lg id="df" s={[[0, '#fff'], [1, '#000']]} /><mask id="mk"><rect width={W} height={560} fill="url(#df)" /></mask></defs>
      <rect width={W} height={700} fill="url(#sk)" /><rect width={W} height={560} fill="url(#dt)" mask="url(#mk)" />
      {times(4, (i) => { const x = mod(i * 610 + t * 2440, 2440) - 330, y = 110 + (i % 2) * 120; return <g key={i} transform={`translate(${f1(x)} ${y})`}><path d="M-110 40C-150 40 -150 -4 -106 -4C-100 -50 -34 -54 -16 -20C10 -50 66 -36 66 0C110 -8 122 40 82 40Z" fill="#ffffff" {...st} strokeWidth={6} /><path d="M-70 16q20 -14 40 0M10 18q18 -14 36 0" stroke={K} strokeWidth={5} fill="none" strokeLinecap="round" /></g>; })}
      {[[120, 700, 560, 30], [700, 700, 480, -30], [1330, 700, 540, 40], [1860, 700, 500, -50]].map(([x, y, h, b], i) => <Coco key={i} x={x} y={y} h={h} b={b} t={t} ph={i * 0.29} c="#1f7a4a" c2="#45b563" tr="#6b4a38" />)}
      {/* pokok pisang + semak belakang */}
      <path d={`M0 720V600` + times(24, (i) => `Q${i * 84 + 20} ${540 + ((i * 37) % 40)} ${i * 84 + 84} ${600 - ((i * 53) % 24)}`).join('') + `V720Z`} fill="#3fa85f" {...st} />
      <Hs x={70} w={330} h={190} c="#f2a04f" rf="#d8483f" t={t} i={0} /><Hs x={1010} w={300} h={170} c="#7fc9b8" rf="#8f5a9a" t={t} i={1} /><Hs x={1420} w={380} h={210} c="#f7cf6a" rf="#3f8fb0" t={t} i={2} />
      {/* masjid kecil */}
      <g transform="translate(700 660)"><rect x={-190} y={-6} width={400} height={48} fill="#b9b2c9" {...st} /><rect x={-150} y={-230} width={310} height={226} fill="#fff6e2" {...st} /><path d="M-110 -230C-120 -330 -40 -350 5 -400C50 -350 130 -330 120 -230Z" fill="#35b57a" {...st} /><path d="M-60 -240C-64 -310 -20 -340 5 -372" stroke="#a9f0cc" strokeWidth={10} fill="none" strokeLinecap="round" /><path d="M5 -400V-440" stroke={K} strokeWidth={9} /><path d="M16 -462A20 20 0 1 1 -10 -444A16 16 0 1 0 16 -462Z" fill="#ffd23f" stroke={K} strokeWidth={5} /><path d="M-30 -4V-108Q5 -160 40 -108V-4Z" fill="#2f3f6b" {...st} />{[-108, 84].map((x) => <path key={x} d={`M${x} -60V-130Q${x + 18} -160 ${x + 36} -130V-60Z`} fill="#ffe08a" {...st} strokeWidth={6} />)}{[-190, 190].map((x) => <g key={x} transform={`translate(${x + (x < 0 ? 14 : -4)} -6)`}><rect x={-19} y={-330} width={38} height={330} fill="#fff6e2" {...st} /><rect x={-27} y={-262} width={54} height={18} fill="#35b57a" {...st} strokeWidth={6} /><path d="M-19 -330C-22 -366 -6 -372 0 -396C6 -372 22 -366 19 -330Z" fill="#35b57a" {...st} strokeWidth={6} /></g>)}<path d={times(12, (k) => `M${-150 + k * 26} -230h26l-13 22z`).join('')} fill="#35b57a" stroke={K} strokeWidth={4} /></g>
      {/* air */}
      <path d={`M0 ${H}V726` + times(24, (i) => `q20 ${f1(-9 - 5 * wave(t, 2, i * 0.11))} 40 0t40 0`).join('') + `V${H}Z`} fill="#3fb0b8" {...st} /><rect y={740} width={W} height={340} fill="url(#dw)" />
      {times(15, (i) => { const y = 764 + i * 21, x = (i * 397) % 1700, l = 90 + (i % 4) * 60; return <path key={i} d={`M${f1(x + (i % 2 ? 1 : -1) * 34 * wave(t, 1, i * 0.13))} ${y}q${l / 4} -11 ${l / 2} 0t${l / 2} 0`} stroke={i % 3 ? '#d9fff4' : K} strokeWidth={i % 3 ? 9 : 5} fill="none" strokeLinecap="round" />; })}
      {/* biawak air */}
      <g transform={`translate(${f1(mod(-t + 0.2) * 2500 - 260)} ${f1(812 + 4 * wave(t, 2))})`}><path d={`M-90 4C-60 -18 20 -20 60 -8C100 ${f1(-4 + 12 * wave(t, 5))} 140 ${f1(4 - 14 * wave(t, 5, 0.1))} 190 ${f1(10 * wave(t, 5, 0.25))}C140 ${f1(16 - 10 * wave(t, 5, 0.1))} 90 14 50 14H-70Z`} fill="#7f9a4a" stroke={K} strokeWidth={6} strokeLinejoin="round" /><path d="M-74 -4C-96 -24 -130 -22 -152 -10C-156 -2 -150 6 -138 8L-80 12Z" fill="#7f9a4a" stroke={K} strokeWidth={6} strokeLinejoin="round" /><circle cx={-122} cy={-8} r={4} fill={K} /><path d={times(6, (k) => `M${-40 + k * 20} -8h.1`).join('')} stroke="#e2d98a" strokeWidth={10} strokeLinecap="round" /><path d="M-170 14Q-190 6 -210 16M-100 20q30 12 60 0t60 0t60 0" stroke="#d9fff4" strokeWidth={7} fill="none" strokeLinecap="round" /></g>
      {/* bot ekor panjang */}
      <g transform={`translate(${f1(bx)} ${f1(952 + 7 * wave(t, 4))}) rotate(${f1(-2 + 1.6 * wave(t, 4, 0.2))})`}>
        <path d={`M-330 40C-420 20 -470 ${f1(-20 + 14 * wave(t, 6))} -560 20C-500 40 -430 66 -330 62Z`} fill="#ffffff" stroke={K} strokeWidth={6} strokeLinejoin="round" />{times(5, (i) => <circle key={i} cx={-380 - i * 44} cy={f1(-14 - 26 * Math.abs(wave(t, 5, i * 0.13)))} r={12 - i} fill="#ffffff" stroke={K} strokeWidth={5} />)}
        <path d="M-320 -30C-200 -6 160 -6 300 -52C350 -72 390 -118 404 -168L420 -160C420 -70 360 26 260 46H-250C-290 40 -312 10 -320 -30Z" fill="#e8593a" {...st} /><path d="M-316 -20C-200 6 170 8 316 -40L404 -128" stroke="#ffd23f" strokeWidth={15} fill="none" /><path d="M-300 16H300" stroke={K} strokeWidth={4} opacity={0.6} />
        <path d="M-170 -26V-150M-40 -22V-160M100 -26V-152" stroke={K} strokeWidth={9} /><path d="M-210 -150C-120 -186 70 -186 150 -152L146 -136H-206Z" fill="#3f8fe0" {...st} />{times(8, (i) => <path key={i} d={`M${-204 + i * 44} -138q22 ${f1(26 + 6 * wave(t, 3, i * 0.1))} 44 0z`} fill={i % 2 ? '#3f8fe0' : '#ffffff'} stroke={K} strokeWidth={5} />)}
        <g transform="translate(-280 -44)"><rect x={-34} y={-34} width={64} height={44} fill="#9aa2b8" {...st} strokeWidth={6} /><path d={`M-30 6L${f1(-150 + 4 * wave(t, 6))} 92`} stroke={K} strokeWidth={10} /><path d="M20 -24L80 -56" stroke={K} strokeWidth={8} /></g>
        {[0, 1, 2].map((i) => <path key={i} d={`M396 -158q${-14 + i * 14} ${f1(40 + 6 * wave(t, 4, i * 0.2))} ${f1(-20 + i * 18 + 10 * wave(t, 3, i * 0.2))} ${80 + i * 6}`} stroke={['#ff5fa2', '#ffd23f', '#35b57a'][i]} strokeWidth={11} fill="none" strokeLinecap="round" />)}
        {times(5, (i) => <rect key={i} x={-140 + i * 50} y={-52} width={34} height={30} rx={5} fill={i % 2 ? '#ffd23f' : '#ff8fa8'} stroke={K} strokeWidth={5} />)}</g>
      {/* teratai depan */}
      {times(7, (i) => { const x = 60 + i * 300 + r() * 60, y = 1046 + (i % 2) * 14 + 4 * wave(t, 2, i * 0.17); return <g key={i} transform={`translate(${f1(x)} ${f1(y)})`}><path d="M-70 0C-60 -26 60 -26 70 0C60 22 10 22 0 4C-10 22 -60 22 -70 0Z" fill="#45b563" stroke={K} strokeWidth={6} strokeLinejoin="round" />{i % 2 === 0 && <g transform="translate(10 -18)">{times(5, (k) => <path key={k} transform={`rotate(${-60 + k * 30})`} d="M0 6C-13 -8 -11 -32 0 -44C11 -32 13 -8 0 6Z" fill={k % 2 ? '#ff8fc0' : '#ffb8d6'} stroke={K} strokeWidth={4.6} strokeLinejoin="round" />)}</g>}</g>; })}
      <rect x={8} y={8} width={W - 16} height={H - 16} fill="none" stroke={K} strokeWidth={16} />
    </Svg>
  );
};
