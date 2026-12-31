import React from 'react';
import {f1, H, Lg, lit, mulberry32, pol, Rg, Svg, TAU, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Planet kecil: rumah dari pelbagai negara mengelilingi planet yang berputar sekali penuh; awan mengorbit lebih laju, bulan & bintang pastel. */
const CX = 1230, CY = 556, R = 300;
const Palm: React.FC<{s?: number; t: number; ph: number}> = ({s = 1, t, ph}) => <g transform={`scale(${s})`}><path d="M-5 4Q2 -40 -4 -84L3 -84Q10 -40 6 4Z" fill="#a8774f" /><g transform={`translate(0 -84) rotate(${f1(4 * wave(t, 2, ph))})`}>{times(7, (k) => <path key={k} transform={`rotate(${-90 + k * 30 - 0})`} d="M0 0Q6 -30 0 -54Q-9 -28 0 0Z" fill={k % 2 ? '#4fae7a' : '#7fcf8f'} />)}<circle r={6} fill="#a8774f" /></g></g>;
const Pine: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><rect x={-4} y={-18} width={8} height={22} fill="#a8774f" /><path d="M-26 -14L0 -52L26 -14Z" fill="#4f9f86" /><path d="M-21 -36L0 -72L21 -36Z" fill="#5fb596" /><path d="M-15 -58L0 -90L15 -58Z" fill="#7accaa" /></g>;
const Round: React.FC<{s?: number; c: string; t: number; ph: number}> = ({s = 1, c, t, ph}) => <g transform={`scale(${s}) rotate(${f1(2 * wave(t, 2, ph))})`}><rect x={-4} y={-34} width={8} height={38} fill="#a8774f" /><circle cy={-54} r={28} fill={c} /><circle cx={-8} cy={-62} r={14} fill={lit(c, 0.3)} /></g>;
const Win: React.FC<{x: number; y: number; w?: number; h?: number; t: number; ph: number}> = ({x, y, w = 14, h = 18, t, ph}) => <g><rect x={x - 2} y={y - 2} width={w + 4} height={h + 4} rx={2} fill="#ffffff" /><rect x={x} y={y} width={w} height={h} fill={wave(t, 1, ph) > 0 ? '#ffe08a' : '#9fc9ea'} /></g>;
export const K500LittlePlanetVillage: React.FC = () => {
  const t = useT(), rt = t * 360, r = mulberry32(6);
  const hs: ((k: number) => React.ReactNode)[] = [
    // rumah panggung Melayu
    (k) => <g key={k}><path d="M-40 4V-22M-14 4V-22M14 4V-22M40 4V-22" stroke="#8a5a3c" strokeWidth={6} /><rect x={-46} y={-62} width={92} height={42} fill="#d99a62" /><path d="M-46 -48H46M-46 -34H46" stroke="#b87a48" strokeWidth={2} /><path d="M-58 -58L-34 -96H34L58 -58Z" fill="#8a4f3a" /><path d="M-38 -90L-22 -116H22L38 -90Z" fill="#a8604a" /><path d="M-26 -114l-8 -12M26 -114l8 -12" stroke="#8a4f3a" strokeWidth={4} /><Win x={-34} y={-52} t={t} ph={0.1} /><Win x={20} y={-52} t={t} ph={0.3} /><rect x={-8} y={-54} width={16} height={34} fill="#7a4430" /><path d="M-8 -20L-16 4M8 -20L0 4M-10 -14H6M-13 -6H3" stroke="#8a5a3c" strokeWidth={3} /></g>,
    // rumah Eropah kayu silang
    (k) => <g key={k}><rect x={-34} y={-80} width={68} height={84} fill="#fff3dc" /><path d="M-34 -80V4M34 -80V4M-34 -42H34M-34 -80H34M0 -80V-42M-34 -42L0 -80L34 -42" stroke="#9a6a4a" strokeWidth={5} fill="none" /><path d="M-44 -78L0 -128L44 -78Z" fill="#e8806a" /><rect x={18} y={-124} width={11} height={26} fill="#c9604f" /><Win x={-24} y={-32} t={t} ph={0.5} /><rect x={4} y={-32} width={20} height={36} rx={10} fill="#5f9fb0" /><circle cy={-96} r={8} fill="#ffe08a" /></g>,
    // yurt
    (k) => <g key={k}><path d="M-52 4V-30H52V4Z" fill="#fff8ec" /><path d="M-60 -28Q-30 -58 0 -66Q30 -58 60 -28Z" fill="#f2e4cc" /><path d="M-12 -62Q0 -74 12 -62Z" fill="#e8806a" /><path d={'M-52 -22' + times(13, (i) => `L${-52 + i * 8.66} ${i % 2 ? -14 : -22}`).join('')} stroke="#5f9fd0" strokeWidth={4} fill="none" /><rect x={-12} y={-28} width={24} height={32} fill="#e8806a" /><path d="M0 -28V4" stroke="#ffd98a" strokeWidth={3} /></g>,
    // masjid kecil
    (k) => <g key={k}><rect x={-40} y={-48} width={80} height={52} fill="#fdf6ea" /><path d="M-30 -48Q-34 -82 0 -106Q34 -82 30 -48Z" fill="#6fc4b4" /><path d="M-12 -52Q-16 -80 0 -104Q-26 -82 -24 -52Z" fill="#a4e0d2" /><path d="M0 -104V-118" stroke="#e8b04a" strokeWidth={4} /><circle cy={-119} r={4.5} fill="#e8b04a" /><rect x={46} y={-120} width={15} height={124} fill="#fdf6ea" /><rect x={42} y={-94} width={23} height={7} fill="#6fc4b4" /><path d="M43 -120Q45 -140 53.5 -150Q62 -140 64 -120Z" fill="#6fc4b4" />{[-28, -8, 12].map((x) => <path key={x} d={`M${x} -4V-22a8 8 0 0 1 16 0V-4Z`} fill={x === -8 ? '#5f8fa8' : '#ffe08a'} />)}</g>,
    // rumah adobe
    (k) => <g key={k}><rect x={-50} y={-52} width={64} height={56} rx={6} fill="#e8a878" /><rect x={-10} y={-88} width={56} height={92} rx={6} fill="#f2bc8c" /><path d="M-54 -40h10M-54 -28h10M42 -72h12M42 -58h12" stroke="#a8704a" strokeWidth={5} strokeLinecap="round" /><Win x={4} y={-72} t={t} ph={0.7} /><Win x={-38} y={-38} t={t} ph={0.85} /><path d="M12 4V-24a9 9 0 0 1 18 0V4Z" fill="#5fb0c4" /></g>,
    // rumah hanok/teras bumbung lengkung
    (k) => <g key={k}><rect x={-46} y={-44} width={92} height={48} fill="#fff3e2" /><path d="M-46 -44V4M-16 -44V4M16 -44V4M46 -44V4" stroke="#a8604a" strokeWidth={5} /><path d="M-72 -46Q-40 -52 -24 -80H24Q40 -52 72 -46Q50 -36 0 -40Q-50 -36 -72 -46Z" fill="#6a7fb0" /><path d="M-24 -80H24" stroke="#8fa4d4" strokeWidth={7} strokeLinecap="round" /><path d="M-38 -30H-24V4H-38ZM24 -30H38V4H24ZM-10 -34H10V4H-10Z" fill="#ffd98a" /></g>,
    // kincir angin
    (k) => <g key={k}><path d="M-26 4L-17 -84H17L26 4Z" fill="#fff8ec" /><path d="M-19 -82Q0 -112 19 -82Z" fill="#e8806a" /><rect x={-8} y={-26} width={16} height={30} rx={8} fill="#5f9fb0" /><Win x={-6} y={-60} w={12} h={14} t={t} ph={0.4} /><g transform={`translate(0 -86) rotate(${f1(t * 360 * 3)})`}>{times(4, (i) => <g key={i} transform={`rotate(${i * 90})`}><path d="M0 0V-58" stroke="#a8774f" strokeWidth={4} /><path d="M2 -14H17V-56H2Z" fill="#ffffff" stroke="#c9b49a" strokeWidth={2} /></g>)}<circle r={6} fill="#a8774f" /></g></g>,
    // igloo-putih rumah sarang lebah
    (k) => <g key={k}>{[-32, 24].map((x, i) => <g key={x} transform={`translate(${x} 0) scale(${i ? 1 : 0.8})`}><path d="M-32 4Q-30 -50 0 -98Q30 -50 32 4Z" fill="#f4d9b4" /><path d="M-18 4Q-20 -44 0 -96Q-32 -48 -32 4Z" fill="#fff0d6" /><path d="M-8 4V-20a8 8 0 0 1 16 0V4Z" fill="#a8704a" /><circle cy={-60} r={4} fill="#a8704a" /></g>)}</g>,
  ];
  const n = hs.length;
  return (
    <Svg bg="#bcd8f2">
      <defs><Lg id="sk" x2={0.6} s={[[0, '#a9b8f0'], [0.45, '#d4c9f4'], [0.75, '#ffdcdc'], [1, '#ffeccb']]} /><Rg id="hl" s={[[0, '#ffffff', 0.7], [0.55, '#ffffff', 0.28], [1, '#ffffff', 0]]} /><Rg id="pl" cx={0.36} cy={0.3} r={0.8} s={[[0, '#c4efac'], [0.55, '#8fd48f'], [1, '#5faf8a']]} /><Rg id="sd" cx={0.32} cy={0.26} r={0.82} s={[[0, '#ffffff', 0.3], [0.45, '#ffffff', 0], [1, '#2f3f7a', 0.42]]} /><clipPath id="pc"><circle r={R} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#sk)" />
      {times(90, (i) => { const x = r() * W, y = r() * H, s = 2 + r() * 5; return <path key={i} d={`M${f1(x)} ${f1(y - s * 1.6)}L${f1(x + s * 0.4)} ${f1(y - s * 0.4)}L${f1(x + s * 1.6)} ${f1(y)}L${f1(x + s * 0.4)} ${f1(y + s * 0.4)}L${f1(x)} ${f1(y + s * 1.6)}L${f1(x - s * 0.4)} ${f1(y + s * 0.4)}L${f1(x - s * 1.6)} ${f1(y)}L${f1(x - s * 0.4)} ${f1(y - s * 0.4)}Z`} fill="#ffffff" opacity={f1((0.5 + 0.45 * wave(t, 1 + (i % 3), r())) * 100) / 100} />; })}
      <circle cx={CX} cy={CY} r={620} fill="url(#hl)" />
      {/* planet jiran bergelang */}
      <g transform={`translate(240 ${f1(250 + 14 * wave(t, 1))})`}><circle r={62} fill="#ffc4a8" /><path d="M-60 -14Q0 8 60 -14M-54 22Q0 42 54 22" stroke="#ffdcc4" strokeWidth={10} fill="none" /><path d="M-60 -16C-150 12 -150 40 -96 34C-20 28 90 -8 112 -34C126 -54 96 -52 58 -24" stroke="#f2a4c0" strokeWidth={11} fill="none" strokeLinecap="round" /></g>
      <g transform={`translate(${CX} ${CY})`}>
        <g transform={`rotate(${f1(rt)})`}>
          {times(n * 3, (i) => { const a = (i / (n * 3)) * 360 + 7.5; const z = i % 3; if (z === 0) return null; const s = 0.7 + ((i * 7) % 5) * 0.09; return <g key={i} transform={`rotate(${a + (z === 1 ? 3 : -3)}) translate(0 ${-R + 4})`}>{i % 5 === 0 ? <Palm s={s} t={t} ph={i * 0.13} /> : i % 5 < 3 ? <Pine s={s} /> : <Round s={s} c={['#ffb0b8', '#8fd48f', '#ffd08a'][i % 3]} t={t} ph={i * 0.17} />}</g>; })}
          {hs.map((h, k) => <g key={k} transform={`rotate(${(k / n) * 360}) translate(0 ${-R + 3}) scale(1.12)`}>{h(k)}</g>)}
          <circle r={R} fill="url(#pl)" />
        </g>
        <g clipPath="url(#pc)"><g transform={`rotate(${f1(rt)})`}>
          <g transform="scale(0.84)"><path d="M-250 -60C-160 -120 -120 -20 -40 -50C40 -80 40 -160 130 -150C200 -140 190 -40 120 -20C40 0 60 90 -20 110C-110 130 -120 40 -190 50C-270 60 -300 -20 -250 -60Z" fill="#8fd0ec" /><path d="M-236 -50C-160 -100 -116 -4 -36 -36C44 -66 52 -140 126 -134C176 -128 168 -52 112 -34C30 -10 50 74 -22 94C-100 110 -112 26 -190 36C-250 42 -280 -10 -236 -50Z" fill="#aee2f5" /></g>
          <path d={`M0 ${-R + 40}A${R - 40} ${R - 40} 0 1 1 -1 ${-R + 40}`} stroke="#f7e2b0" strokeWidth={20} fill="none" /><path d={`M0 ${-R + 40}A${R - 40} ${R - 40} 0 1 1 -1 ${-R + 40}`} stroke="#ffffff" strokeWidth={3} strokeDasharray={`${f1((TAU * (R - 40)) / 80)} ${f1((TAU * (R - 40)) / 80)}`} fill="none" />
          {times(n, (k) => { const [x, y] = pol(R - 20, (k / n) * TAU - TAU / 4, 0, 0); return <path key={k} d={`M${f1(x)} ${f1(y)}L${pol(R - 40, (k / n) * TAU - TAU / 4, 0, 0).map(f1).join(' ')}`} stroke="#f7e2b0" strokeWidth={14} />; })}
          {times(26, (i) => { const [x, y] = pol(60 + ((i * 47) % 170), i * 2.4, 0, 0); if (Math.abs(y + x * 0.35) < 105) return null; return <g key={i} transform={`translate(${f1(x)} ${f1(y)})`}><circle r={9} fill={i % 3 ? '#6fbf86' : '#ffc4c8'} /><circle cx={-3} cy={-3} r={4} fill="#ffffff" opacity={0.4} /></g>; })}
          {/* perahu di tasik */}<g transform="translate(-20 10) rotate(40)"><path d="M-22 0H22L14 12H-14Z" fill="#c97a5a" /><path d="M0 -2V-34L20 -6Z" fill="#ffffff" /></g></g></g>
        <circle r={R} fill="url(#sd)" />
        {/* awan mengorbit */}
        {times(6, (i) => <g key={i} transform={`rotate(${f1(i * 60 + 20 - t * 360)}) translate(0 ${-R - 178 - (i % 2) * 34}) scale(${0.8 + (i % 3) * 0.16})`}><path d="M-70 16A22 22 0 0 1 -48 -14A34 34 0 0 1 8 -26A28 28 0 0 1 52 -10A18 18 0 0 1 66 16Z" fill="#ffffff" /><path d="M-70 16A22 22 0 0 1 -66 2Q0 20 70 4A18 18 0 0 1 66 16Z" fill="#dfe2f8" /></g>)}
        {/* belon udara */}<g transform={`rotate(${f1(-60 + t * 720)}) translate(0 ${-R - 236})`}><path d="M-24 -10A26 28 0 1 1 24 -10L8 18H-8Z" fill="#ff9f9f" /><path d="M-9 -34Q-14 -8 -5 18H5Q14 -8 9 -34Z" fill="#fff3dc" /><path d="M-7 18L-5 28M7 18L5 28" stroke="#a8774f" strokeWidth={2} /><rect x={-7} y={28} width={14} height={10} rx={2} fill="#a8774f" /></g>
      </g><Vig c="#4a3f8a" o={0.22} />
    </Svg>
  );
};
