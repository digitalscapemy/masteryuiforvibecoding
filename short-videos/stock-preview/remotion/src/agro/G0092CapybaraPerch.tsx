import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Kawaii flat: capybara tenang di tebing kolam, burung sawah hinggap dan terbang bergilir. */
const L = '#4a2f24', BC = [['#f2c53a', '#e09a1f'], ['#5fb0e0', '#3a86ba'], ['#f07f6b', '#cf5744'], ['#fff6e6', '#d9ccb4'], ['#7fce8f', '#4fa566']];
export const G0092CapybaraPerch: React.FC = () => {
  const t = useT(), ch = wave(t, 8) * 7, br = wave(t, 2) * 5, bl = Math.max(0, 1 - Math.abs(((t * 2) % 1) - 0.3) / 0.03), ear = gate(t * 3, 0.5, 0.55, 0.6, 0.68) * wave(t, 30) * 12;
  const SP = [[650, 498], [800, 474], [950, 470], [1100, 480], [1330, 330]];
  const bird = (i: number) => { const u = (((t - i * 0.18) % 1) + 1) % 1, [sx, sy] = SP[i], inn = ease(u / 0.14), out = ease((u - 0.72) / 0.14), fly = u < 0.14 || u > 0.72 ? 1 : 0, x = sx + (1 - inn) * -700 + out * 800, y = sy - (1 - inn) * 460 - out * 520 + (fly ? 0 : br * -0.6), f = Math.sin(t * TAU * 30), hp = fly ? 0 : Math.max(0, wave(t, 6, i * 0.3)) * 7, [c, d] = BC[i]; if (u > 0.87) return null;
    return <g key={i} transform={`translate(${x} ${y - hp})`} stroke={L} strokeWidth={5} strokeLinejoin="round">{!fly && <path d="M-8 -6V10M10 -6V10" stroke="#e58a2e" strokeWidth={6} strokeLinecap="round" />}<path d="M-38 -34L-84 -20L-76 -4L-34 -14Z" fill={d} /><path d={sm([-46, -30, -30, -58, 0, -66, 20, -92, 52, -88, 58, -62, 44, -30, 20, -6, -20, -4])} fill={c} /><path d="M56 -76L82 -68L56 -60Z" fill="#f29a2e" /><circle cx={38} cy={-72} r={5} fill={L} stroke="none" />{fly ? <path d={`M-4 -44C-24 ${-60 - f * 60} -60 ${-50 - f * 90} -70 ${-40 - f * 84}C-50 ${-30 - f * 20} -30 -24 10 -28Z`} fill={d} /> : <path d="M-30 -42Q0 -48 16 -30Q-6 -12 -36 -24Z" fill={d} />}</g>; };
  return (
    <AbsoluteFill style={{background: '#9fe0d6'}}><Svg>
      <defs>{lg('s', [[0, '#7fd3d0'], [1, '#e6f7e0']])}{lg('w', [[0, '#5fc0c4'], [1, '#2f8f9f']])}</defs><rect width={W} height={H} fill="url(#s)" /><circle cx={340} cy={230} r={104} fill="#fff6c9" />
      {[0, 1, 2].map((i) => <path key={i} transform={`translate(${((t + i / 3) % 1) * 2500 - 300} ${150 + (i % 2) * 120}) scale(${1 - i * 0.16})`} d="M-160 30A50 50 0 0 1 -110 -40A80 80 0 0 1 36 -60A60 60 0 0 1 136 -12A26 26 0 0 1 160 30Z" fill="#fff" opacity={0.9} />)}
      <path d="M0 600C240 480 460 540 700 540S1260 460 1500 520S1800 500 1920 540V800H0Z" fill="#8fd39f" /><path d="M0 680C300 600 700 660 1100 620S1700 640 1920 610V820H0Z" fill="#6fc088" />
      {[[120, 660], [1740, 620], [1840, 650], [260, 690]].map(([x, y], i) => <g key={i}><path d={`M${x - 9} ${y + 70}V${y}H${x + 9}V${y + 70}Z`} fill="#8a5f42" /><circle cx={x + wave(t, 1, i * 0.2) * 4} cy={y - 40} r={74} fill={i % 2 ? '#4fa870' : '#3f9465'} /><circle cx={x - 22} cy={y - 60} r={20} fill="#7fcf94" opacity={0.6} /></g>)}
      <path d="M0 780H1920V1080H0Z" fill="url(#w)" />{[830, 900, 970, 1040].map((y, i) => <path key={y} d={`M${-100 + wave(t, 1, i * 0.25) * 70} ${y}H2100`} stroke="#bff0ea" strokeWidth={9} strokeDasharray={`${80 + i * 20} ${190 + i * 40} ${40} ${130}`} strokeLinecap="round" opacity={0.7} />)}
      <path d="M260 1080C260 900 420 800 700 790H1260C1560 800 1680 900 1690 1080Z" fill="#b5804a" /><path d="M260 960C300 850 460 790 700 784H1260C1520 790 1640 850 1680 960C1600 880 1500 860 1420 880C1300 850 1160 890 1040 866C900 890 760 850 640 880C520 850 380 880 260 960Z" fill="#7fce6f" />
      <ellipse cx={960} cy={846} rx={440} ry={34} fill="#4f9a4a" opacity={0.5} />
      <g stroke={L} strokeWidth={9} strokeLinejoin="round"><path d={sm([520, 800, 500, 640, 560, 530 - br, 700, 496 - br, 940, 480 - br, 1120, 500 - br, 1210, 560, 1230, 700, 1200, 830, 860, 850, 620, 846])} fill="#b0774a" /><path d={sm([560, 790, 620, 740, 900, 760, 1160, 740, 1180, 826, 860, 840, 640, 838])} fill="#c99364" stroke="none" />
        {[[610, 850], [1130, 850]].map(([x, y], i) => <path key={i} d={`M${x - 60} ${y}Q${x - 64} ${y - 44} ${x} ${y - 46}T${x + 66} ${y}Z`} fill="#8f5c36" />)}<path d="M700 560q-20 40 -14 80M820 540q-14 40 -8 70" stroke="#8f5c36" strokeWidth={8} fill="none" strokeLinecap="round" />
        <g transform={`translate(0 ${-br * 0.5}) rotate(${wave(t, 1) * 2} 1200 600)`}><path d={sm([1130, 560, 1140, 420, 1200, 350, 1310, 330, 1430, 360, 1500, 420, 1510, 530, 1470, 610, 1330, 640, 1190, 640])} fill="#b0774a" />
          <g transform={`rotate(${ear} 1200 370)`}><ellipse cx={1204} cy={350} rx={30} ry={34} fill="#8f5c36" /><ellipse cx={1206} cy={354} rx={13} ry={17} fill="#e9a68f" stroke="none" /></g><path d={sm([1420, 400, 1496, 410, 1516, 480, 1504, 560, 1440, 590, 1390, 540, 1390, 450])} fill="#8f5c36" stroke="none" /><ellipse cx={1452} cy={432} rx={9} ry={13} fill={L} stroke="none" /><ellipse cx={1492} cy={434} rx={8} ry={12} fill={L} stroke="none" />
          <path d={`M1270 ${434 + bl * 4}Q1296 ${456} 1322 ${434 + bl * 4}`} strokeWidth={9} fill="none" strokeLinecap="round" /><ellipse cx={1276} cy={500} rx={34} ry={20} fill="#f2a08a" opacity={0.6} stroke="none" /><path d={`M1400 ${562 + ch * 0.4}Q1440 ${584 + ch} 1484 ${556 + ch * 0.4}`} strokeWidth={8} fill="none" strokeLinecap="round" /><g transform={`translate(1470 ${568 + ch}) rotate(${ch * 2})`}><path d="M0 0Q50 -20 110 0" stroke="#3f8a4a" strokeWidth={9} fill="none" /><path d="M60 -8Q70 -50 110 -50Q100 -14 60 -8ZM80 -6Q110 20 140 6Q116 -18 80 -6Z" fill="#6fc26a" strokeWidth={5} /></g></g></g>
      {[0, 1, 2, 3, 4].map(bird)}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => { const x = [300, 360, 420, 1540, 1600, 1660, 1480][i], s = wave(t, 2, i * 0.13) * 10; return <g key={i}><path d={`M${x} 1090Q${x} 980 ${x + s} ${880 + (i % 3) * 24}`} stroke="#3f8a4a" strokeWidth={11} fill="none" strokeLinecap="round" /><path d={`M${x + 2} 1000q40 -20 60 -60`} stroke="#5fb05f" strokeWidth={10} fill="none" strokeLinecap="round" /><circle cx={x + s} cy={872 + (i % 3) * 24} r={17} fill={i % 2 ? '#f9a8b8' : '#fff'} stroke={L} strokeWidth={4} /></g>; })}
    </Svg></AbsoluteFill>
  );
};
