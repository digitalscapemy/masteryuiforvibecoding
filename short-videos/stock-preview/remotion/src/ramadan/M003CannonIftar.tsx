import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Meriam iftar di benteng, gaya poster perjalanan retro: dua das tembakan setiap loop. */
const SHOTS = [0.94, 0.44];
const PUFF = (() => { const r = mulberry32(12); return Array.from({length: 80}, () => ({v: 0.12 + r() * 0.85, a: (r() - 0.5) * 0.7, s: 34 + r() * 56, d: r() * 0.05, p: r()})); })();
const age = (t: number, s: number) => (((t - s) % 1) + 1) % 1;
const GRAIN = (() => { const r = mulberry32(77); return Array.from({length: 900}, () => [r() * W, r() * H, 0.8 + r() * 1.6, r() > 0.5 ? 1 : 0]); })();
const STONES = (() => { const r = mulberry32(3); const o: number[][] = []; for (let y = 0; y < 6; y++) { let x = -r() * 90; while (x < W) { const w = 90 + r() * 90; o.push([x, 850 + y * 42, w - 5, 37, r()]); x += w; } } return o; })();

const City: React.FC<{c: string; l: string; t: number}> = ({c, l, t}) => (
  <g fill={c}>
    <path d="M0 720V640H70V600H150V650H220V610H262V566H330V640H420V610H520V650H600V590H648V640H760V612H840V660H980V630H1060V600H1120V650H1300V620H1420V660H1560V610H1640V650H1780V600H1860V640H1920V860H0Z" />
    <path d="M360 640V560C360 500 470 500 470 560V640Z" /><path d="M412 512V470H418V512Z" />
    <path d="M880 640V548C880 460 1040 460 1040 548V640Z" /><path d="M957 480V430H963V480Z" />
    {[[320, 380], [500, 400], [846, 330], [1066, 330], [1500, 420]].map(([x, y], i) => <g key={i}><path d={`M${x - 11} 660V${y + 40}H${x + 11}V660Z`} /><rect x={x - 19} y={y + 90} width={38} height={9} /><path d={`M${x - 14} ${y + 42}C${x - 14} ${y + 20} ${x} ${y + 12} ${x} ${y - 12}C${x} ${y + 12} ${x + 14} ${y + 20} ${x + 14} ${y + 42}Z`} /></g>)}
    {Array.from({length: 54}, (_, i) => <rect key={i} x={20 + ((i * 257) % 1880)} y={630 + ((i * 61) % 70)} width={7} height={12} fill={l} opacity={0.55 + 0.45 * wave(t, 1 + (i % 3), i * 0.17)} />)}
  </g>
);

export const M003CannonIftar: React.FC = () => {
  const t = useT();
  const fl = SHOTS.map((s) => age(t, s));
  const flash = Math.max(...fl.map((a) => Math.exp(-((a / 0.018) ** 2)) * (a < 0.2 ? 1 : 0)), ...fl.map((a) => Math.exp(-(((1 - a) / 0.004) ** 2))));
  const rec = fl.reduce((m, a) => m + (a < 0.25 ? 62 * Math.sin(Math.min(1, a / 0.012) * Math.PI / 2) * Math.exp(-a * 22) : 0), 0);
  const MX = 860, MY = 640; // muncung (menghala kiri)
  return (
    <AbsoluteFill style={{background: '#174e5c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="iron" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4e7477" /><stop offset="0.3" stopColor="#24454c" /><stop offset="1" stopColor="#0c1f27" /></linearGradient>
          <radialGradient id="fg"><stop offset="0" stopColor="#fffbe0" /><stop offset="0.25" stopColor="#ffd25e" stopOpacity="0.9" /><stop offset="0.6" stopColor="#f2762e" stopOpacity="0.4" /><stop offset="1" stopColor="#f2762e" stopOpacity="0" /></radialGradient>
        </defs>
        {/* langit berjalur */}
        {['#174e5c', '#24687270', '#3d8482', '#7fa88b', '#d9b878', '#eb9550', '#dd6a3a'].map((c, i) => <path key={i} d={`M0 ${i * 96 - 6}C480 ${i * 96 - 30 + wave(t, 1, i * 0.13) * 9} 1300 ${i * 96 + 34 - wave(t, 1, i * 0.13) * 9} 1920 ${i * 96 - 8}V760H0Z`} fill={c} />)}
        <circle cx={1330} cy={560} r={150} fill="#ffe3a0" /><circle cx={1330} cy={560} r={210} fill="#ffe3a0" opacity={0.25 + 0.06 * wave(t, 2)} />
        {[[200, 150], [470, 90], [760, 190], [1010, 80], [1500, 120], [1760, 210], [90, 300], [1240, 210]].map(([x, y], i) => <path key={i} d={`M${x} ${y - 9}L${x + 2.5} ${y - 2.5}L${x + 9} ${y}L${x + 2.5} ${y + 2.5}L${x} ${y + 9}L${x - 2.5} ${y + 2.5}L${x - 9} ${y}L${x - 2.5} ${y - 2.5}Z`} fill="#ffeec4" opacity={0.6 + 0.4 * wave(t, 2, i * 0.3)} />)}
        <g opacity={0.55} transform="translate(-140 -34)"><City c="#c25a3a" l="#ffd98a" t={t} /></g>
        <City c="#7d3034" l="#ffd98a" t={t} />
        {/* burung terkejut */}
        {Array.from({length: 7}, (_, i) => { const x = 1960 - ((t + i * 0.05) % 1) * 2100 + (i % 3) * 26, f = Math.sin(TAU * (t * 14 + i * 0.2)) * 11; return <path key={i} d={`M${x - 20} ${300 + i * 21 - f}Q${x - 8} ${296 + i * 21 - f * 0.3} ${x} ${302 + i * 21}Q${x + 8} ${296 + i * 21 - f * 0.3} ${x + 20} ${300 + i * 21 - f}`} stroke="#16323c" strokeWidth={5} fill="none" strokeLinecap="round" />; })}
        {/* tembok */}
        <g><path d={`M0 830V750H60V790H130V750H240V790H310V750H420V790H490V750H600V790H670V850H${W}V${H}H0Z`} fill="#a44a34" /><path d="M0 850H1920V1080H0Z" fill="#8d3b30" />
          {STONES.map((s, i) => <rect key={i} x={s[0]} y={s[1] + 8} width={s[2]} height={s[3]} rx={4} fill={['#a44a34', '#b65a3c', '#96402f', '#c56b46'][Math.floor(s[4] * 4)]} />)}
          <rect x={640} y={838} width={1280} height={16} fill="#e2935a" /></g>
        {/* meriam */}
        <g transform={`translate(${rec} 0)`}>
          <ellipse cx={1270} cy={852} rx={390} ry={14} fill="#4b1c20" opacity={0.6} />
          <path d="M1090 700L1560 846H1640L1560 740L1240 650Z" fill="#6a2a22" /><path d="M1090 700L1240 650L1560 740L1576 760L1240 676Z" fill="#c9713e" />
          <g transform="rotate(7 1200 660)">
            <path d="M880 604C960 596 1010 602 1040 596L1420 570C1480 566 1500 600 1500 656C1500 712 1480 744 1420 738L1040 714C1010 708 960 716 880 706Z" fill="url(#iron)" />
            <path d="M862 594H896V716H862ZM1040 590H1066V720H1040ZM1230 578H1258V730H1230ZM1404 564H1436V744H1404Z" fill="#0f2830" /><path d="M862 594H896V612H862ZM1040 590H1066V610H1040ZM1230 578H1258V604H1230ZM1404 564H1436V594H1404Z" fill="#7aa29c" />
            <circle cx={1510} cy={654} r={26} fill="#1b3a42" /><circle cx={1504} cy={644} r={9} fill="#7aa29c" /><path d="M900 622L1400 588" stroke="#9cc0b4" strokeWidth={7} opacity={0.6} strokeLinecap="round" />
            <path d="M1360 566q-6 -34 16 -44" stroke="#e2c07c" strokeWidth={6} fill="none" /><circle cx={1377} cy={521} r={7 + 3 * wave(t, 9)} fill="#ffb64a" />
          </g>
          <g transform={`translate(1200 748) rotate(${rec * 0.55})`}><circle r={104} fill="#4a1b1c" /><circle r={104} fill="none" stroke="#1c1518" strokeWidth={15} /><circle r={80} fill="#c9713e" /><circle r={64} fill="#5a2422" />
            {Array.from({length: 10}, (_, i) => <rect key={i} x={-8} y={-84} width={16} height={84} fill="#e08b4e" transform={`rotate(${i * 36})`} />)}<circle r={25} fill="#24454c" /><circle r={10} fill="#7aa29c" /></g>
        </g>
        {/* bola meriam bertimbun */}
        {[[1722, 822], [1778, 822], [1834, 822], [1750, 774], [1806, 774], [1778, 726]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={29} fill="#12303a" /><path d={`M${x - 17} ${y - 10}A20 20 0 0 1 ${x + 4} ${y - 20}`} stroke="#6f9a96" strokeWidth={6} fill="none" strokeLinecap="round" /></g>)}
        {/* asap */}
        {fl.map((a, si) => { const q0 = a / 0.5; if (q0 >= 1) return null; return <g key={si} opacity={Math.min(1, (1 - q0) * 2.1) ** 1.2}>{[0, 1, 2].map((layer) => <g key={layer} fill={['#6f3a3c', '#e9a06a', '#ffe7bf'][layer]}>
          {PUFF.map((p, i) => {
            const q = q0 - p.d; if (q <= 0) return null;
            const dist = 640 * p.v * (1 - Math.exp(-q * 6)), s = p.s * (0.6 + q * 1.5) * Math.min(1, q * 9);
            const an = Math.PI + p.a * (0.7 + q * 0.6), x = MX - 10 + Math.cos(an) * dist, y = MY - 40 + Math.sin(an) * dist * 0.75 - q * 150 + Math.sin(TAU * (q * 2 + p.p)) * 12;
            return <circle key={i} cx={x - layer * 9} cy={y - layer * 11 + 10} r={s * (1 - layer * 0.15)} />;
          })}
        </g>)}</g>; })}
        <g opacity={flash}><circle cx={MX - 60} cy={MY - 30} r={380} fill="url(#fg)" />
          {[-34, -16, 0, 18, 36].map((a, i) => <path key={a} transform={`translate(${MX} ${MY - 34}) rotate(${a})`} d={`M0 -24L${-250 + Math.abs(a) * 3} 0L0 24Z`} fill={i % 2 ? '#ffd25e' : '#fff6cf'} />)}</g>
        {GRAIN.map((g, i) => <circle key={i} cx={g[0]} cy={g[1]} r={g[2]} fill={g[3] ? '#fff2d0' : '#2a1218'} opacity={0.18} />)}
      </svg>
    </AbsoluteFill>
  );
};
