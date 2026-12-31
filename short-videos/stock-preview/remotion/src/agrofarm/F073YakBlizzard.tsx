import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Yak berbulu panjang dalam ribut salji, dakwat basah: ribuan helai berus bergelombang ditiup angin dari kiri. */
const r = mulberry32(73);
const sp = (p: number[][]) => {
  const n = p.length, g = (i: number) => p[(i + n) % n];
  let d = `M${p[0]}`;
  for (let i = 0; i < n; i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`; }
  return d + 'Z';
};
/** Garis belakang yak (menghadap kiri, menentang angin). */
const TOP: [number, number][] = [[1010, 500], [1060, 430], [1130, 372], [1210, 350], [1300, 378], [1400, 408], [1500, 412], [1590, 420], [1660, 460], [1700, 530], [1712, 620]];
const ptop = (u: number) => { const v = u * (TOP.length - 1.001), i = Math.floor(v), f = v - i; return [TOP[i][0] + (TOP[i + 1][0] - TOP[i][0]) * f, TOP[i][1] + (TOP[i + 1][1] - TOP[i][1]) * f]; };
type S = {x: number; y: number; l: number; w: number; c: string; j: number; o: number; k: number};
const HAIR: S[] = Array.from({length: 1150}, () => { const u = r(), p = ptop(u), d = Math.pow(r(), 0.75) * 250, y = p[1] + d; return {x: p[0] + (r() - 0.5) * 20, y, l: 90 + r() * 120 + (d > 150 ? 90 : 0), w: 3 + r() * 10, c: ['#15161a', '#23252b', '#3a3d45', '#0c0d10', '#585c66'][Math.floor(r() * 5)], j: r(), o: 0.5 + r() * 0.5, k: d / 250}; }).sort((a, b) => a.y - b.y);
const FACE: S[] = Array.from({length: 190}, () => ({x: 890 + r() * 150, y: 430 + r() * 120, l: 50 + r() * 90, w: 3 + r() * 7, c: ['#15161a', '#2a2c33', '#0c0d10'][Math.floor(r() * 3)], j: r(), o: 0.6 + r() * 0.4, k: 0.5}));
const SNOW = Array.from({length: 260}, () => ({x: r(), y: r() * 1160 - 40, s: 1.6 + r() * r() * 11, k: 1 + Math.floor(r() * 3), ph: r(), o: 0.5 + r() * 0.5}));
const GUST = Array.from({length: 26}, () => ({y: 100 + r() * 950, l: 300 + r() * 600, k: 1 + Math.floor(r() * 2), ph: r(), w: 2 + r() * 9, o: 0.12 + r() * 0.3}));
const MT = [0, 1, 2].map((k) => { const p: number[][] = [[-80, 1100]]; for (let i = 0; i <= 12; i++) p.push([-80 + i * 175, 560 + k * 90 - (i % 2 ? 40 + r() * (300 - k * 80) : r() * 60)]); p.push([2020, 1100]); return p; });
const DRY = Array.from({length: 130}, () => { const k = Math.floor(r() * 3), i = 1 + Math.floor(r() * 12), p = MT[k][i]; return {x: p[0] + r() * 60, y: p[1] + 14 + r() * 120, l: 30 + r() * 110, k, w: 2 + r() * 9}; });

export const F073YakBlizzard: React.FC = () => {
  const t = useT(), br = wave(t, 2) * 4;
  const strand = (h: S, i: number, amp = 1) => {
    const g = 0.5 + 0.5 * wave(t, 2, -h.x / 1100 - h.y / 1900) + 0.35 * wave(t, 5, -h.x / 420 + h.j * 0.5), a = 1.42 - (0.32 + g * 0.55) * amp * (0.6 + h.k * 0.6), a2 = a - 0.25 * g * amp;
    const x1 = h.x + Math.cos(a + 0.15) * h.l * 0.5, y1 = h.y + Math.sin(a + 0.15) * h.l * 0.5, x2 = h.x + Math.cos(a2) * h.l, y2 = h.y + Math.sin(a2) * h.l;
    return <path key={i} d={`M${h.x - h.w * 0.5} ${h.y}Q${x1 - h.w * 0.5} ${y1} ${x2} ${y2}Q${x1 + h.w * 0.5} ${y1} ${h.x + h.w * 0.5} ${h.y}Z`} fill={h.c} opacity={h.o} />;
  };
  return (
    <AbsoluteFill style={{background: '#eceae4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfd3d6" /><stop offset="0.5" stopColor="#e9e8e3" /><stop offset="1" stopColor="#f8f6f1" /></linearGradient>
          {['#7d868f', '#5f6871', '#4a525b'].map((c, k) => <linearGradient key={k} id={`m${k}`} gradientUnits="userSpaceOnUse" x1="0" y1={300 + k * 110} x2="0" y2={760 + k * 60}><stop offset="0" stopColor={c} stopOpacity={0.62} /><stop offset="1" stopColor={c} stopOpacity="0" /></linearGradient>)}
          <radialGradient id="ws"><stop offset="0" stopColor="#6d757e" stopOpacity="0.35" /><stop offset="1" stopColor="#6d757e" stopOpacity="0" /></radialGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <filter id="pa" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.5 0.7" numOctaves={2} seed={5} /><feColorMatrix values="0 0 0 0 0.3 0 0 0 0 0.3 0 0 0 0 0.28 0 0 0 0.5 -0.2" /></filter>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={420 + wave(t, 1) * 40} cy={260} rx={760} ry={240} fill="url(#ws)" /><ellipse cx={1560} cy={210 + wave(t, 1, 0.3) * 20} rx={620} ry={200} fill="url(#ws)" />
        {MT.map((p, k) => <g key={k}><path d={'M' + p.join('L') + 'Z'} fill={`url(#m${k})`} />{DRY.filter((d) => d.k === k).map((d, i) => <path key={i} d={`M${d.x} ${d.y}l${d.l * 0.45} ${d.l}`} stroke="#2c3138" strokeWidth={d.w} opacity={0.18} strokeLinecap="round" />)}</g>)}
        <path d={sp([[-80, 1160], [-80, 900], [360, 860], [800, 906], [1240, 930], [1700, 900], [2000, 860], [2000, 1160]])} fill="#f6f5f1" /><ellipse cx={1360} cy={944} rx={470} ry={44} fill="#4a525b" opacity={0.32} />
        <g transform={`translate(0 ${br})`}>
          {/* kaki */}
          {[[1090, 0], [1180, 1], [1540, 0], [1640, 1]].map(([x, b], i) => <path key={i} d={`M${x - 30} 740C${x - 26} 820 ${x - 22} 880 ${x - 26} ${934 - br}H${x + 26}C${x + 24} 880 ${x + 34} 820 ${x + 40} 740Z`} fill={b ? '#0c0d10' : '#23252b'} />)}
          {/* ekor */}
          {Array.from({length: 40}, (_, i) => strand({x: 1690 + (i % 8) * 4, y: 520 + i * 5, l: 190 + (i % 7) * 22, w: 9, c: i % 3 ? '#15161a' : '#3a3d45', j: (i % 10) / 10, o: 0.9, k: 1}, i, 1.25))}
          <path d={sp([[1010, 520], [1060, 430], [1130, 372], [1210, 350], [1300, 378], [1400, 408], [1500, 412], [1590, 420], [1660, 460], [1704, 540], [1700, 680], [1600, 760], [1300, 780], [1100, 760], [1000, 660]])} fill="#1a1b20" />
          {HAIR.map((h, i) => strand(h, i))}
          {/* kain pelana merah + jumbai */}
          <path d={`M1330 392C1390 404 1450 410 1500 412L1530 560C1470 574 1390 570 1320 548Z`} fill="#a8252b" /><path d="M1328 420C1392 436 1450 440 1504 440M1322 520C1392 544 1470 546 1524 534" stroke="#f0d9a0" strokeWidth={8} fill="none" />{Array.from({length: 11}, (_, i) => { const x = 1324 + i * 20, y = 550 + Math.sin((i / 10) * Math.PI) * 16, a = 0.35 + 0.35 * wave(t, 2, -x / 1100 - 0.3); return <path key={i} d={`M${x} ${y}q${a * 20} 24 ${a * 62} 50`} stroke={i % 2 ? '#d8494a' : '#a8252b'} strokeWidth={9} fill="none" strokeLinecap="round" />; })}
          {/* kepala rendah ke kiri */}
          <g transform={`rotate(${wave(t, 1, 0.2) * 2.4} 1040 520)`}>
            <path d="M978 452C980 380 1010 330 1004 262C1000 226 978 206 950 196C1010 196 1044 232 1044 290C1044 350 1030 400 1020 456Z" fill="#8a8f96" stroke="#23252b" strokeWidth={4} />
            <path d={sp([[1060, 440], [980, 430], [900, 470], [850, 540], [806, 610], [796, 660], [826, 690], [880, 688], [940, 650], [1010, 640], [1080, 580]])} fill="#1a1b20" />
            <path d={sp([[850, 590], [806, 620], [796, 660], [826, 690], [880, 686], [900, 640]])} fill="#c9c9c4" /><path d="M816 640q14 -10 26 4M812 672Q850 684 886 668" stroke="#15161a" strokeWidth={6} fill="none" strokeLinecap="round" />
            <path d="M920 452C870 420 850 360 862 296C868 262 890 242 916 232C860 232 822 264 818 320C814 392 850 450 900 480Z" fill="#b7bbc0" stroke="#23252b" strokeWidth={4} /><path d="M836 340C832 390 858 430 890 456" stroke="#fff" strokeWidth={6} opacity={0.6} fill="none" />
            {FACE.filter((h) => h.x + h.y * 0.5 > 1130).map((h, i) => strand({...h, l: h.l * 0.9}, i, 0.8))}
            <path d="M1010 480C1060 470 1100 490 1120 520C1080 530 1040 526 1006 506Z" fill="#2a2c33" /><ellipse cx={906} cy={556} rx={11} ry={12 * (1 - Math.pow(Math.max(0, wave(t, 2, 0.4)), 40) * 0.9)} fill="#050506" /><circle cx={903} cy={552} r={3} fill="#fff" />
            <g transform={`rotate(${-18 + wave(t, 2, 0.1) * 14} 1010 560)`}><path d="M1004 556L992 640H1024L1016 556Z" fill="#c9303a" /><circle cx={1010} cy={556} r={15} fill="#f0d9a0" /></g>
          </g>
        </g>
        <path d={sp([[-80, 1160], [-80, 980], [300, 1000], [700, 950], [1100, 966], [1500, 940], [2000, 980], [2000, 1160]])} fill="#fbfaf7" />
        {GUST.map((g, i) => { const x = ((t * g.k + g.ph) % 1) * (W + 1300) - 1000; return <path key={i} d={`M${x} ${g.y}q${g.l / 2} ${-20 + wave(t, 1, g.ph) * 20} ${g.l} 0q${-g.l / 2} ${g.w * 2} ${-g.l} 0Z`} fill="url(#gd)" opacity={g.o * 1.6} />; })}
        {SNOW.map((s, i) => { const p = (t * s.k + s.x) % 1; return <ellipse key={i} cx={p * (W + 160) - 80} cy={s.y + wave(t, 2, s.ph) * 26 + p * 90 - 45} rx={s.s * 1.6} ry={s.s} fill="#fff" stroke="#a9b0b7" strokeWidth={0.7} opacity={s.o} />; })}
        <rect width={W} height={H} filter="url(#pa)" opacity={0.4} />
      </svg>
    </AbsoluteFill>
  );
};
