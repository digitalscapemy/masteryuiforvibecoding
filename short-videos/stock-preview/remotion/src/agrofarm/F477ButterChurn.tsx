import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Ukiran kayu: tong pengocok mentega, galah naik turun, krim terpercik; dakwat hitam atas kertas krim, aksen kuning. */
const K = '#1c1715', P = '#f3e6cb', Y = '#e9b23a', R = '#b8432f', CX = 960;
const taper = (x0: number, y0: number, x1: number, y1: number, w: number) => { const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy) || 1, nx = (-dy / l) * w, ny = (dx / l) * w, mx = (x0 + x1) / 2, my = (y0 + y1) / 2; return `M${x0} ${y0}Q${mx + nx} ${my + ny} ${x1} ${y1}Q${mx - nx} ${my - ny} ${x0} ${y0}Z`; };
const wd = (y: number) => 172 + ((y - 470) / 460) * 78 ; // separuh lebar tong
const Cow: React.FC = () => <g><path d="M-120 -92C-60 -112 60 -108 112 -92C132 -84 136 -40 128 0H102L98 -40C50 -24 -40 -24 -82 -40L-90 0H-114L-118 -46Z" fill={K} /><path d="M112 -92L150 -112L190 -96L194 -70L162 -60L128 -62Z" fill={K} /><path d="M150 -112L144 -134M166 -108L174 -130" stroke={K} strokeWidth={7} strokeLinecap="round" /><path d="M-120 -88C-140 -70 -138 -40 -134 -20" stroke={K} strokeWidth={6} fill="none" /><path d="M-60 -98C-30 -70 10 -78 20 -100ZM50 -96C60 -76 86 -78 96 -92Z" fill={P} /></g>;

export const F477ButterChurn: React.FC = () => {
  const t = useT(), d = wave(t, 5), y = d * 92, hit = Math.max(0, d);
  return (
    <AbsoluteFill style={{background: P}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="brl"><path d={`M${CX - 172} 470L${CX - 250} 930Q${CX} 978 ${CX + 250} 930L${CX + 172} 470Q${CX} 500 ${CX - 172} 470Z`} /></clipPath>
          <pattern id="gr" width="160" height="160" patternUnits="userSpaceOnUse">{Array.from({length: 46}, (_, i) => <path key={i} d={`M${(i * 53) % 160} ${(i * 97) % 160}h${5 + (i % 6) * 3}`} stroke={i % 2 ? P : K} strokeWidth={1.4} opacity={0.35} />)}</pattern></defs>
        <rect width={W} height={H} fill={P} />
        {/* sinar ukiran berputar perlahan */}
        <g>{Array.from({length: 72}, (_, i) => { const a = ((i * 5 + t * 10) / 180) * Math.PI, r0 = 420 + (i % 2) * 60, r1 = 1250; return <path key={i} d={`M${CX + Math.cos(a) * r0} ${450 + Math.sin(a) * r0}L${CX + Math.cos(a - 0.012) * r1} ${450 + Math.sin(a - 0.012) * r1}L${CX + Math.cos(a + 0.012) * r1} ${450 + Math.sin(a + 0.012) * r1}Z`} fill={Y} opacity={i % 2 ? 0.55 : 0.85} />; })}</g>
        <circle cx={CX} cy={450} r={402} fill={P} /><circle cx={CX} cy={450} r={398} fill="none" stroke={K} strokeWidth={7} /><circle cx={CX} cy={450} r={380} fill="none" stroke={K} strokeWidth={2.5} />
        {/* bukit dan lembu */}
        <path d="M0 800C200 700 420 720 600 790C700 830 1200 830 1330 780C1500 710 1750 700 1920 790V1080H0Z" fill={K} />
        {Array.from({length: 60}, (_, i) => { const x = i * 33 - 10, y0 = 830 + ((i * 47) % 60) - 60 * Math.exp(-((((x % 1400) - 330) / 260) ** 2)); return <path key={i} d={taper(x, y0 + 16, x + 60 + 6 * wave(t, 1, i * 0.05), y0 + 2, 3.4)} fill={P} opacity={0.75} />; })}
        <g transform="translate(300 738) scale(0.95)"><Cow /></g><g transform="translate(1640 742) scale(-0.8 0.8)"><Cow /></g>
        <path d="M0 930H1920V1080H0Z" fill={R} /><path d="M0 930H1920" stroke={K} strokeWidth={10} />{Array.from({length: 40}, (_, i) => <path key={i} d={taper((i * 173) % 1920, 952 + ((i * 29) % 116), ((i * 173) % 1920) + 120 + (i % 4) * 40, 954 + ((i * 29) % 116), 4)} fill={K} opacity={0.7} />)}
        {/* galah belakang bibir */}
        <ellipse cx={CX + 24} cy={968} rx={330} ry={34} fill={K} />
        <ellipse cx={CX} cy={470} rx={172} ry={36} fill={K} /><ellipse cx={CX} cy={476} rx={150} ry={26} fill={P} /><path d={`M${CX - 140} 478Q${CX - 70} ${470 - 8 * d} ${CX} 480T${CX + 140} 478`} stroke={K} strokeWidth={4} fill="none" />
        <g transform={`translate(0 ${y})`}><path d={`M${CX - 17} 40H${CX + 17}V600H${CX - 17}Z`} fill={P} stroke={K} strokeWidth={8} /><path d={`M${CX + 5} 44V600`} stroke={K} strokeWidth={9} /><path d={`M${CX - 7} 80V560`} stroke={K} strokeWidth={2.5} strokeDasharray="60 14 22 12" /><path d={`M${CX - 110} 46Q${CX} 22 ${CX + 110} 46Q${CX + 128} 62 ${CX + 110} 78Q${CX} 60 ${CX - 110} 78Q${CX - 128} 62 ${CX - 110} 46Z`} fill={Y} stroke={K} strokeWidth={8} strokeLinejoin="round" /><path d={`M${CX - 90} 62Q${CX} 42 ${CX + 90} 62`} stroke={K} strokeWidth={3.5} fill="none" /></g>
        {/* krim terpercik */}
        {Array.from({length: 14}, (_, i) => { const q = (t * 5 + 0.72 + (i % 5) * 0.03) % 1, a = -Math.PI * (0.16 + (0.68 * i) / 13), v = 250 + ((i * 61) % 130), s = q, x = CX + Math.cos(a) * v * s, yy = 470 + Math.sin(a) * v * 1.35 * s + 420 * s * s, k = Math.min(1, (1 - s) * 3) * Math.min(1, s * 9); return <path key={i} transform={`translate(${x} ${yy}) rotate(${(a * 180) / Math.PI + 90 + 120 * s * Math.sign(Math.cos(a))}) scale(${k * (0.8 + (i % 3) * 0.3)})`} d="M0 -22C8 -8 13 0 13 8A13 13 0 0 1 -13 8C-13 0 -8 -8 0 -22Z" fill={P} stroke={K} strokeWidth={5} />; })}
        {/* tong */}
        <g clipPath="url(#brl)"><rect x={600} y={440} width={720} height={560} fill={Y} />
          {Array.from({length: 11}, (_, i) => { const u = (i - 5) / 5, s = Math.sin((u * Math.PI) / 2); return <path key={i} d={`M${CX + s * 172} 470L${CX + s * 250} 960`} stroke={K} strokeWidth={6} />; })}
          {Array.from({length: 60}, (_, i) => { const u = 0.16 + ((i * 0.618) % 1) * 0.84, y0 = 490 + ((i * 71) % 430), x = CX + u * wd(y0), l = 24 + u * 74; return <path key={i} d={taper(x - l * 0.5, y0, x + l * 0.5, y0 - 3, 3 + 4.5 * u)} fill={K} />; })}
          {Array.from({length: 26}, (_, i) => { const y0 = 500 + ((i * 83) % 420), x = CX - (0.2 + ((i * 0.41) % 1) * 0.7) * wd(y0); return <path key={i} d={taper(x, y0, x + 6, y0 + 50, 2)} fill={K} opacity={0.8} />; })}</g>
        <path d={`M${CX - 172} 470L${CX - 250} 930Q${CX} 978 ${CX + 250} 930L${CX + 172} 470Q${CX} 506 ${CX - 172} 470Z`} fill="none" stroke={K} strokeWidth={10} strokeLinejoin="round" />
        {[[540, 34], [700, 30], [876, 38]].map(([yy, h], i) => { const a = wd(yy) + 5, b = wd(yy + h) + 5; return <g key={i}><path d={`M${CX - a} ${yy}Q${CX} ${yy + 42} ${CX + a} ${yy}L${CX + b} ${yy + h}Q${CX} ${yy + h + 44} ${CX - b} ${yy + h}Z`} fill={K} /><path d={`M${CX - a + 16} ${yy + 12}Q${CX - 60} ${yy + 40} ${CX + 20} ${yy + 38}`} stroke={P} strokeWidth={6} strokeLinecap="round" fill="none" /></g>; })}
        {/* penutup kayu */}
        <path d={`M${CX - 186} 466Q${CX} 512 ${CX + 186} 466L${CX + 180} 496Q${CX} 542 ${CX - 180} 496Z`} fill={P} stroke={K} strokeWidth={8} strokeLinejoin="round" />{Array.from({length: 11}, (_, i) => <path key={i} d={taper(CX - 150 + i * 31, 490 + 14 * Math.sin((Math.PI * (i + 0.5)) / 11), CX - 146 + i * 31, 508 + 14 * Math.sin((Math.PI * (i + 0.5)) / 11), 2.6)} fill={K} />)}
        {/* mentega dan bunga */}
        <g transform={`translate(1380 984) scale(${1 + 0.012 * hit})`}><path d="M-150 20Q0 60 150 20L130 44Q0 74 -130 44Z" fill={P} stroke={K} strokeWidth={8} strokeLinejoin="round" /><path d="M-96 18V-46L-60 -78H100V-14L70 22Z" fill={Y} stroke={K} strokeWidth={8} strokeLinejoin="round" /><path d="M-96 -46H70L100 -78M70 -46V22" stroke={K} strokeWidth={6} fill="none" />{[0, 1, 2, 3].map((i) => <path key={i} d={taper(76, -34 + i * 14, 96, -54 + i * 14, 3)} fill={K} />)}</g>
        {[[560, 978, 0], [470, 996, 0.3], [650, 1000, 0.6]].map(([x, yy, p], i) => <g key={i} transform={`translate(${x} ${yy}) rotate(${6 * wave(t, 1, p)})`}><path d="M0 40V-40" stroke={K} strokeWidth={8} /><g transform="translate(0 -52)">{Array.from({length: 9}, (_, k) => <path key={k} d="M0 0C-12 -20 -9 -38 0 -46C9 -38 12 -20 0 0Z" transform={`rotate(${k * 40})`} fill={P} stroke={K} strokeWidth={4.5} />)}<circle r={13} fill={Y} stroke={K} strokeWidth={5} /></g></g>)}
        <rect width={W} height={H} fill="url(#gr)" /><rect x={20} y={20} width={W - 40} height={H - 40} fill="none" stroke={K} strokeWidth={16} /><rect x={42} y={42} width={W - 84} height={H - 84} fill="none" stroke={K} strokeWidth={4} />
      </svg>
    </AbsoluteFill>
  );
};
