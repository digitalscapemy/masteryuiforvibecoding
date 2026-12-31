import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster retro 4 warna: traktor lama menarik bajak, tanah tergulung dan terbalik; sinar latar berputar satu simetri. */
const K = {cream: '#f6e6c4', brick: '#c6432b', dark: '#2b2230', ochre: '#e9a23b', soil: '#6b3524', teal: '#2f6f73'};
const GY = 820, PER = 480;
const ROWS = (() => { const r = mulberry32(9); return Array.from({length: 40}, () => ({x: r() * PER, y: r(), w: 12 + r() * 30, c: r()})); })();
const CLOD = (() => { const r = mulberry32(41); return Array.from({length: 54}, (_, i) => ({s: i % 3, p: r(), v: r(), k: 3 + Math.floor(r() * 3), r: 5 + r() * 13, a: r() * 360})); })();
const BUMP = (x: number) => 7 * Math.sin((TAU * x) / PER) + 4 * Math.sin((TAU * 3 * x) / PER + 1);

const BigWheel: React.FC<{x: number; y: number; r: number; n: number; a: number; lug: number}> = ({x, y, r, n, a, lug}) => (
  <g transform={`translate(${x} ${y})`}><g transform={`rotate(${a})`}>{Array.from({length: n}, (_, i) => <path key={i} d={`M-13 ${-r + 8}L-7 ${-r - lug}H15L13 ${-r + 8}Z`} fill={K.dark} transform={`rotate(${(i * 360) / n})`} />)}<circle r={r} fill={K.dark} /><circle r={r * 0.7} fill={K.ochre} /><circle r={r * 0.6} fill={K.cream} />{Array.from({length: 10}, (_, i) => <path key={i} d={`M-6 0L-9 ${-r * 0.63}H9L6 0Z`} fill={K.brick} transform={`rotate(${i * 36})`} />)}<circle r={r * 0.2} fill={K.dark} /><circle r={r * 0.09} fill={K.ochre} /></g><path d={`M${-r * 0.86} ${-r * 0.34}A${r * 0.92} ${r * 0.92} 0 0 1 ${-r * 0.1} ${-r * 0.92}`} stroke={K.cream} strokeWidth={6} fill="none" opacity={0.35} strokeLinecap="round" /></g>
);

export const F019TractorPlough: React.FC = () => {
  const t = useT(), sc = 4 * PER * t, bob = 4 * wave(t, 12) + 2.500 * wave(t, 20);
  const tile = Array.from({length: 7}, (_, i) => i * PER - (sc % PER) - PER * 0.5);
  const share = [430, 560, 690];
  const curl = (x: number, i: number) => { const w = wave(t, 12, i * 0.3) * 7; return (
    <g key={i} transform={`translate(${x} ${GY + 24})`}><path d={`M60 26C20 ${10 + w} -10 ${-70 + w} -70 ${-92 + w}C-130 ${-104 + w} -166 ${-60 + w} -140 ${-34 + w}C-122 ${-18 + w} -98 ${-34 + w} -104 ${-50 + w}C-150 -20 -190 10 -220 40L60 60Z`} fill={K.soil} /><path d={`M44 14C10 ${0 + w} -20 ${-66 + w} -72 ${-80 + w}C-120 ${-90 + w} -150 ${-58 + w} -130 ${-40 + w}`} stroke={K.ochre} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.85} /><path d={`M30 24C0 ${14 + w} -30 ${-44 + w} -72 ${-58 + w}`} stroke={K.brick} strokeWidth={8} fill="none" strokeLinecap="round" /></g>); };
  return (
    <AbsoluteFill style={{background: K.cream}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="f19g" width={220} height={220} patternUnits="userSpaceOnUse">{Array.from({length: 190}, (_, i) => <circle key={i} cx={(i * 83 + i * i * 7) % 220} cy={(i * 59 + i * i * 3) % 220} r={0.7 + (i % 5) * 0.42} fill={i % 3 ? K.cream : K.dark} opacity={i % 3 ? 0.5 : 0.22} />)}</pattern>
          <linearGradient id="f19s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={K.teal} /><stop offset="1" stopColor="#7aa89a" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#f19s)" />
        <g transform={`translate(620 620) rotate(${(360 / 18) * t})`}>{Array.from({length: 18}, (_, i) => <path key={i} d={`M0 0L${1900 * Math.cos((i / 18) * TAU)} ${1900 * Math.sin((i / 18) * TAU)}L${1900 * Math.cos(((i + 0.5) / 18) * TAU)} ${1900 * Math.sin(((i + 0.5) / 18) * TAU)}Z`} fill={K.cream} opacity={0.42} />)}</g>
        <circle cx={620} cy={620} r={250} fill={K.ochre} /><circle cx={620} cy={620} r={206} fill={K.cream} />
        {/* burung mengekori bajak */}
        {[0, 1, 2, 3, 4].map((i) => { const f = 20 * wave(t, 10, i * 0.23), x = 170 + i * 92 + 50 * wave(t, 1, i * 0.21), y = 470 + ((i * 67) % 150) + 34 * wave(t, 2, i * 0.3); return <path key={i} transform={`translate(${x} ${y})`} d={`M-44 ${-f}Q-20 ${-16 - f * 0.4} 0 0Q20 ${-16 - f * 0.4} 44 ${-f}Q20 ${-4 - f * 0.4} 4 11H-4Q-20 ${-4 - f * 0.4} -44 ${-f}Z`} fill={K.dark} />; })}
        {/* bukit jauh */}
        <path d="M0 700C260 620 520 650 800 690C1120 730 1500 600 1920 670V900H0Z" fill={K.ochre} /><path d="M0 742C400 690 800 740 1180 726C1500 712 1700 730 1920 716V900H0Z" fill={K.brick} opacity={0.9} />
        {tile.map((x, i) => <g key={i} transform={`translate(${x} 0)`}><path d="M120 742V640M120 640C70 640 60 590 90 570C84 530 156 530 150 570C180 590 170 640 120 640Z" fill={K.dark} stroke={K.dark} strokeWidth={9} /><path d="M330 742V690M330 696C300 696 296 664 330 640C364 664 360 696 330 696Z" fill={K.dark} stroke={K.dark} strokeWidth={6} /></g>)}
        {/* tanah belum dibajak + jalur */}
        <path d={`M0 ${GY - 40}H${W}V${H}H0Z`} fill={K.ochre} />
        {tile.map((x, i) => <g key={i} transform={`translate(${x} 0)`}>{ROWS.slice(0, 24).map((r, k) => <path key={k} d={`M${r.x} ${GY - 34 + r.y * 60}h${r.w}`} stroke={r.c > 0.5 ? K.cream : K.brick} strokeWidth={6} strokeLinecap="round" />)}{Array.from({length: 12}, (_, k) => <path key={'s' + k} d={`M${k * 40} ${GY - 34}q-3 -14 -10 -20M${k * 40} ${GY - 34}q2 -16 6 -24`} stroke={K.soil} strokeWidth={5} fill="none" strokeLinecap="round" />)}</g>)}
        <path d={`M-20 ${GY + 6}H720L790 ${GY + 40}V${H}H-20Z`} fill={K.soil} /><path d={`M0 ${GY + 60}H${W}V${H}H0Z`} fill={K.soil} />
        {tile.map((x, i) => <g key={i} transform={`translate(${x} 0)`}>{[0, 1, 2, 3].map((q) => <path key={q} d={'M' + Array.from({length: 25}, (_, k) => `${k * 20} ${GY + 84 + q * 48 + BUMP(k * 20 + q * 90) * (1 + q * 0.5)}`).join('L')} stroke={q % 2 ? K.brick : K.dark} strokeWidth={9 + q * 5} fill="none" opacity={0.75} strokeLinejoin="round" />)}{ROWS.map((r, k) => <path key={k} d={`M${r.x} ${GY + 78 + r.y * 180}h${r.w}`} stroke={r.c > 0.6 ? K.ochre : r.c > 0.3 ? K.brick : K.dark} strokeWidth={7} strokeLinecap="round" />)}</g>)}
        {/* gelombang alur selepas bajak */}
        {tile.map((x, i) => Array.from({length: 6}, (_, k) => { const xx = x + k * 80; if (xx > 300) return null; return <path key={i + '-' + k} d={`M${xx - 60} ${GY + 34}C${xx - 40} ${GY - 24} ${xx + 6} ${GY - 34} ${xx + 24} ${GY + 6}C${xx + 28} ${GY + 20} ${xx + 34} ${GY + 34} ${xx + 40} ${GY + 40}Z`} fill={k % 2 ? K.soil : '#7f4430'} stroke={K.dark} strokeWidth={4} strokeOpacity={0.5} />; }))}
        {/* bajak */}
        {share.map((x, i) => <g key={i}>{curl(x, i)}<path d={`M${x + 30} ${GY - 110 + bob}L${x + 66} ${GY - 100 + bob}C${x + 60} ${GY - 40} ${x + 84} ${GY + 10} ${x + 120} ${GY + 46}L${x + 20} ${GY + 44}C${x + 50} ${GY} ${x + 40} ${GY - 60} ${x + 30} ${GY - 110 + bob}Z`} fill={K.teal} /><path d={`M${x + 50} ${GY - 100 + bob}C${x + 48} ${GY - 40} ${x + 60} ${GY + 6} ${x + 84} ${GY + 34}`} stroke={K.cream} strokeWidth={7} fill="none" strokeLinecap="round" /></g>)}
        <path d={`M400 ${GY - 122 + bob}L1080 ${GY - 150 + bob}L1080 ${GY - 118 + bob}L400 ${GY - 92 + bob}Z`} fill={K.dark} /><path d={`M880 ${GY - 140 + bob}L960 ${GY - 230 + bob}L1080 ${GY - 236 + bob}`} stroke={K.dark} strokeWidth={14} fill="none" />
        {/* traktor */}
        <g transform={`translate(0 ${bob})`}>
          <path d={`M1130 ${GY - 150}H1660V${GY - 84}H1130Z`} fill={K.dark} />
          <path d={`M1250 ${GY - 330}H1660C1700 ${GY - 330} 1712 ${GY - 300} 1712 ${GY - 260}V${GY - 140}H1250Z`} fill={K.brick} /><path d={`M1250 ${GY - 330}H1660C1690 ${GY - 330} 1706 ${GY - 314} 1710 ${GY - 290}H1250Z`} fill="#e46a48" />
          <path d={`M1712 ${GY - 280}h22v120h-22Z`} fill={K.ochre} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M1500 ${GY - 262 + i * 22}H1640`} stroke={K.dark} strokeWidth={9} strokeLinecap="round" />)}
          <circle cx={1690} cy={GY - 326} r={25} fill={K.ochre} /><circle cx={1696} cy={GY - 328} r={15} fill={K.cream} />
          <path d={`M1448 ${GY - 330}V${GY - 480}H1472V${GY - 330}Z`} fill={K.dark} /><path d={`M1440 ${GY - 476}L1450 ${GY - 500}H1486L1476 ${GY - 476}Z`} fill={K.dark} />
          {[0, 1, 2, 3, 4].map((i) => { const u = (5 * t + i / 5) % 1; return <circle key={i} cx={1456 - 220 * u - 20 * Math.sin(u * 6)} cy={GY - 510 - 190 * u} r={(14 + 52 * u) * Math.min(1, (1 - u) * 4)} fill={i % 2 ? K.cream : '#e8d3a8'} />; })}
          {/* tempat duduk, stereng, bumbung */}
          <path d={`M1060 ${GY - 290}C1050 ${GY - 340} 1070 ${GY - 360} 1084 ${GY - 356}L1096 ${GY - 290}H1190V${GY - 262}H1070Z`} fill={K.dark} /><path d={`M1270 ${GY - 330}L1222 ${GY - 392}`} stroke={K.dark} strokeWidth={12} /><path d={`M1190 ${GY - 372}L1252 ${GY - 414}`} stroke={K.dark} strokeWidth={13} strokeLinecap="round" />
          <path d={`M1010 ${GY - 230}V${GY - 560}M1296 ${GY - 330}V${GY - 560}`} stroke={K.dark} strokeWidth={13} /><path d={`M976 ${GY - 560}C1000 ${GY - 596} 1310 ${GY - 596} 1336 ${GY - 560}V${GY - 544}H976Z`} fill={K.brick} /><path d={`M976 ${GY - 552}H1336V${GY - 540}H976Z`} fill={K.dark} />
          <path d={`M920 ${GY - 190}C940 ${GY - 340} 1220 ${GY - 350} 1290 ${GY - 200}L1250 ${GY - 190}C1190 ${GY - 290} 1010 ${GY - 290} 960 ${GY - 180}Z`} fill={K.brick} />
        </g>
        <ellipse cx={1330} cy={GY + 32} rx={440} ry={22} fill={K.dark} opacity={0.4} />
        <BigWheel x={1104} y={GY - 134 + bob * 0.3} r={156} n={20} a={360 * 2 * t} lug={17} /><BigWheel x={1624} y={GY - 66 + bob * 0.3} r={86} n={14} a={360 * 3.0 * t * 1 + 10} lug={11} />
        {CLOD.map((c, i) => { const u = (c.k * t + c.p) % 1, x = share[c.s] + 30 - (110 + 190 * c.v) * u, y = GY - 20 - (330 * c.v + 160) * u * (1 - u) * 1.6 + 40 * u; return <path key={i} transform={`translate(${x} ${y}) rotate(${c.a + 360 * u}) scale(${Math.min(1, u * 8, (1 - u) * 8)})`} d={`M${-c.r} 0L${-c.r * 0.3} ${-c.r * 0.8}L${c.r} ${-c.r * 0.3}L${c.r * 0.5} ${c.r * 0.8}Z`} fill={i % 3 ? K.soil : K.brick} />; })}
        <rect width={W} height={H} fill="url(#f19g)" />
        <path d={`M0 0H${W}V${H}H0ZM34 34V${H - 34}H${W - 34}V34Z`} fill={K.cream} fillRule="evenodd" />
      </svg>
    </AbsoluteFill>
  );
};
