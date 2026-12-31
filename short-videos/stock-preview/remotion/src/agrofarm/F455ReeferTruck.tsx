import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Poster retro: lori sejuk beku membawa hasil ladang melintasi bukit senja. */
const hill = (y: number, a: number, per: number, k: number, x0: number) => { // tepat berkala per
  let d = '';
  for (let i = 0; i <= 240; i++) { const x = (i / 240) * (W + per), u = (x + x0) / per; d += `${i ? 'L' : 'M'}${x.toFixed(0)} ${(y - a * (Math.sin(u * 6.28318 * k) * 0.6 + Math.sin(u * 6.28318 * (k + 1) + 1) * 0.4)).toFixed(1)}`; }
  return d + `V${H}H0Z`;
};
const H1 = hill(560, 90, 1920, 2, 0), H2 = hill(650, 60, 1920, 3, 300), H3 = hill(745, 34, 1920, 2, 900);
const Wheel: React.FC<{x: number; a: number}> = ({x, a}) => (
  <g transform={`translate(${x} 900)`}><circle r={52} fill="#1b1838" /><circle r={42} fill="none" stroke="#3a3366" strokeWidth={5} /><circle r={27} fill="#f7dfb0" /><g transform={`rotate(${a})`}>{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cy={-17} r={4.6} transform={`rotate(${i * 60})`} fill="#d1602f" />)}</g><circle r={8} fill="#1b1838" /></g>
);
const Tree: React.FC<{x: number; s: number; c: string; d: string}> = ({x, s, c, d}) => <g transform={`translate(${x} 0) scale(${s})`}><rect x={-5} y={-40} width={10} height={44} fill={d} /><path d="M0 -190C40 -120 46 -70 34 -36H-34C-46 -70 -40 -120 0 -190Z" fill={c} /><path d="M0 -190C40 -120 46 -70 34 -36H4C16 -80 14 -130 0 -190Z" fill={d} /></g>;

export const F455ReeferTruck: React.FC = () => {
  const t = useT(), sp = 6 / 6, bob = 3 * wave(t, 6) + 1.6 * wave(t, 13);
  const pan = (per: number, k: number) => -((t * k * per) % per);
  const spin = 360 * 18 * sp * t;
  return (
    <AbsoluteFill style={{background: '#f7c873'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="hl"><stop offset="0" stopColor="#fff1b8" stopOpacity="0.85" /><stop offset="1" stopColor="#fff1b8" stopOpacity="0" /></linearGradient>
          <pattern id="gr" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx="2" cy="2" r="1.3" fill="#40205a" opacity="0.13" /></pattern>
        </defs>
        {['#2b2a5e', '#51356f', '#8a3f70', '#c84f5f', '#ec7447', '#f79a45', '#fbbf5a', '#fddb86'].map((c, i) => <rect key={i} y={i * 78} width={W} height={i === 7 ? 700 : 79} fill={c} />)}
        {/* jalur awan rata */}
        {[[200, 118, 420, 0.2], [1130, 196, 560, 0.5], [620, 274, 300, 0.7], [1500, 352, 380, 0.1]].map(([x, y, w, p], i) => <g key={i} transform={`translate(${26 * wave(t, 1, p)} 0)`}><rect x={x} y={y} width={w} height={22} rx={11} fill={['#c84f5f', '#ec7447', '#f79a45', '#fddb86'][i]} opacity={0.75} /><rect x={x + 90} y={y + 26} width={w * 0.6} height={16} rx={8} fill={['#ec7447', '#f79a45', '#fbbf5a', '#fff0b8'][i]} opacity={0.6} /></g>)}
        <circle cx={520} cy={470} r={170} fill="#fff0b8" /><clipPath id="sc"><circle cx={520} cy={470} r={171} /></clipPath><path clipPath="url(#sc)" d="M340 440h360v12H340zM340 478h360v18H340zM340 522h360v26H340zM340 574h360v34H340z" fill="#f79a45" />
        <g transform={`translate(${pan(1920, 1)} 0)`}><path d={H1} fill="#c1505c" /></g>
        <g transform={`translate(${pan(1920, 2)} 0)`}><path d={H2} fill="#8a3560" />{[0, 1].map((k) => [240, 780, 1500].map((x, i) => <g key={`${k}${i}`} transform={`translate(${x + k * 1920} ${[640, 690, 640][i]})`}><rect x={-52} y={-50} width={104} height={70} fill="#5b244f" /><path d="M-62 -48L-40 -86H40L62 -48Z" fill="#f2a24a" /><rect x={-16} y={-24} width={32} height={44} fill="#ffd98a" /><rect x={66} y={-104} width={34} height={124} fill="#6d2d57" /><path d="M66 -104a17 17 0 0 1 34 0z" fill="#f2a24a" /></g>))}</g>
        <g transform={`translate(${pan(1920, 3)} 0)`}><path d={H3} fill="#4e2a5e" />{[0, 1].map((k) => Array.from({length: 9}, (_, i) => <path key={`${k}${i}`} d={`M${k * 1920 + i * 213 + 20} 790q60 -34 120 0`} stroke="#8a3560" strokeWidth={9} fill="none" strokeLinecap="round" />))}</g>
        <g transform={`translate(${pan(960, 8)} 815)`}>{Array.from({length: 13}, (_, i) => <Tree key={i} x={(i % 5) * 192 + Math.floor(i / 5) * 960 + ((i % 5) * 61) % 90} s={0.62 + ((i % 5) * 7 % 4) * 0.12} c="#e2643f" d="#7d2d52" />)}</g>
        {/* jalan */}
        <rect y={806} width={W} height={274} fill="#2b2a5e" /><rect y={806} width={W} height={12} fill="#f7dfb0" />
        <g transform={`translate(${pan(320, 24)} 0)`}>{Array.from({length: 8}, (_, i) => <rect key={i} x={i * 320} y={984} width={170} height={13} fill="#fbbf5a" />)}</g>
        <g transform={`translate(${pan(320, 24)} 0)`}>{Array.from({length: 8}, (_, i) => <g key={i}><rect x={i * 320} y={752} width={16} height={62} fill="#f7dfb0" /></g>)}</g><rect y={762} width={W} height={18} fill="#fff0cf" /><rect y={774} width={W} height={7} fill="#c84f5f" />
        <path d="M520 950H1660L1700 966H490Z" fill="#15132f" opacity={0.75} />
        <path d="M1622 842L1920 800V990L1622 872Z" fill="url(#hl)" />
        {/* lori */}
        <g transform={`translate(0 ${bob})`}>
          <rect x={520} y={470} width={820} height={380} rx={16} fill="#fff3d6" /><rect x={520} y={470} width={820} height={30} rx={14} fill="#fff" /><rect x={520} y={800} width={820} height={50} fill="#e0b98a" />
          {Array.from({length: 13}, (_, i) => <path key={i} d={`M${580 + i * 60} 506V796`} stroke="#ecd2a6" strokeWidth={5} />)}
          {/* hiasan sayur besar */}
          <g transform="translate(930 655)"><path d="M-330 60C-250 -90 -60 -110 40 -60C140 -10 260 -40 330 -110C320 40 200 120 40 110C-120 130 -260 120 -330 60Z" fill="#3f9b6b" />
            <path d="M-330 60C-160 20 60 60 330 -110" stroke="#bfe3a0" strokeWidth={9} fill="none" /><path d="M-190 34C-170 0 -130 -30 -90 -40M-60 44C-50 -10 0 -40 40 -46M80 26C110 -10 150 -20 190 -24M-150 38C-130 80 -90 100 -50 104M0 46C20 80 60 98 110 98" stroke="#bfe3a0" strokeWidth={6} fill="none" />
            <g transform="translate(-180 -20)"><circle r={74} fill="#e2502f" /><path d="M-48 -30A56 56 0 0 1 -6 -56" stroke="#ff9a72" strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M0 -62L-34 -84L-10 -82L0 -108L10 -82L36 -86L6 -60Z" fill="#256b4a" /></g>
            <g transform="translate(130 6) rotate(24)"><path d="M-34 -92C-40 -40 -14 70 0 104C14 70 40 -40 34 -92C20 -108 -20 -108 -34 -92Z" fill="#f28a2e" /><path d="M-24 -40h24M0 -6h20M-14 34h18" stroke="#b9541c" strokeWidth={6} strokeLinecap="round" /><path d="M-6 -100C-40 -140 -34 -170 -20 -184C-14 -150 0 -130 0 -104C2 -140 20 -160 38 -168C36 -140 20 -110 6 -100Z" fill="#256b4a" /></g></g>
          {/* unit penyejuk */}
          <rect x={1340} y={490} width={62} height={150} rx={10} fill="#d8e6e4" /><g transform="translate(1371 560)"><circle r={25} fill="#4e2a5e" /><g transform={`rotate(${360 * 15 * t})`}>{[0, 1, 2, 3].map((i) => <path key={i} d="M0 0C6 -14 16 -18 22 -8C14 -6 8 -2 0 0Z" transform={`rotate(${i * 90})`} fill="#fff3d6" />)}</g></g>
          {/* kabin */}
          <path d="M1420 850V560C1420 540 1432 530 1452 530H1550C1576 530 1590 548 1598 572L1626 690C1646 700 1652 716 1652 740V850Z" fill="#d8432f" /><path d="M1420 740H1650V772H1420Z" fill="#fff3d6" />
          <path d="M1490 560H1546C1560 560 1568 570 1572 584L1594 680H1490Z" fill="#8fd6d8" /><path d="M1504 680L1546 560H1560L1524 680Z" fill="#d9f6f2" />
          <path d="M1448 560V842M1480 552V842" stroke="#a52c22" strokeWidth={5} /><rect x={1494} y={706} width={34} height={9} rx={4} fill="#a52c22" /><path d="M1430 528C1450 486 1540 486 1570 530Z" fill="#b93527" />
          <circle cx={1634} cy={806} r={17} fill="#fff6c8" /><rect x={1600} y={838} width={66} height={22} rx={8} fill="#f7dfb0" /><path d="M1614 600h34v56h-14v-44h-20z" fill="#1b1838" />
          <rect x={500} y={846} width={930} height={18} fill="#1b1838" /><rect x={510} y={690} width={12} height={60} fill="#d8432f" />
        </g>
        {[620, 740, 1180, 1300, 1530].map((x) => <Wheel key={x} x={x} a={spin} />)}
        {/* garis angin */}
        {Array.from({length: 6}, (_, i) => { const p = (i * 0.17 + t * 5) % 1; return <rect key={i} x={480 - p * 620} y={530 + i * 58} width={150 * Math.sin(Math.PI * p)} height={7} rx={3} fill="#fff3d6" opacity={0.65} />; })}
        <rect width={W} height={H} fill="url(#gr)" />
      </svg>
    </AbsoluteFill>
  );
};
