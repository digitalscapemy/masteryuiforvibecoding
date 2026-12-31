import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bebola salji kaca di atas rak: rumah kecil bertingkap ambar, salji berpusar dan pantulan bergerak. */
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const SN = many(5, 150, (r) => ({a: r() * TAU, r: Math.sqrt(r()) * 270, k: r() > 0.5 ? 1 : 2, h: r(), v: r() > 0.6 ? 2 : 1, s: 2 + r() * 5}));
const BK = many(8, 30, (r) => ({x: r() * W, y: r() * 760, r: 20 + r() * 70, p: r(), c: ['#ffd98a', '#8fb4ff', '#ff9ab0'][Math.floor(r() * 3)]}));

export const W268SnowGlobeHome: React.FC = () => {
  const t = useT();
  const CX = 1290, CY = 470, R = 320;
  return (
    <AbsoluteFill style={{background: '#0e1836'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {G('bg', '#24386e', '#131f47 .6', '#080d22')}{G('bk', '#fff .0 .5', '#fff .7 .3', '#fff 1 0')}{G('gi', '#3f62a8', '#24427f .6', '#142a5c .92', '#0e1f48')}{L('wd', 1, '#8a5a34', '#4a2c18 .25', '#2c190d')}{L('bs', 0, '#4a2412', '#b8683a .3', '#8a4726 .6', '#3a1a0c')}{L('gd', 0, '#7a5316', '#ffe9a8 .35', '#c08a30 .7', '#6b4710')}{G('gl', '#ffc86a 0 .85', '#ffc86a 1 0')}{L('hl', 2, '#ffffff 0 .75', '#ffffff .5 .08', '#ffffff 1 0')}{G('sd', '#04060f 0 .75', '#04060f 1 0')}<clipPath id="gb"><circle cx={1290} cy={470} r={306} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />{BK.map((b, i) => <circle key={i} cx={b.x + wave(t, 1, b.p) * 14} cy={b.y} r={b.r} fill={b.c} opacity={0.05 + 0.05 * wave(t, 1, b.p)} />)}
        <rect y={860} width={W} height={220} fill="url(#wd)" /><path d="M0 862H1920" stroke="#d9a066" strokeWidth={4} opacity={0.6} />{seq(7).map((i) => <path key={i} d={`M-20 ${890 + i * 27}Q${400 + i * 120} ${880 + i * 28} 1940 ${893 + i * 26}`} stroke="#1a0d06" strokeWidth={3} fill="none" opacity={0.4} />)}
        <ellipse cx={CX} cy={930} rx={420} ry={44} fill="url(#sd)" /><ellipse cx={CX - 60} cy={960} rx={440} ry={60} fill="url(#gl)" opacity={0.28 + 0.06 * wave(t, 3)} />
        <circle cx={CX} cy={CY} r={R} fill="#9fc0ff" opacity={0.3} /><circle cx={CX} cy={CY} r={308} fill="url(#gi)" />
        <g clipPath="url(#gb)">
          <circle cx={CX - 140} cy={CY - 150} r={36} fill="#fff6dc" /><circle cx={CX - 140} cy={CY - 150} r={90} fill="url(#gl)" opacity={0.35} />
          <path d="M940 640L1060 470L1140 580L1240 440L1350 580L1440 480L1640 660V800H940Z" fill="#4f74b8" opacity={0.6} /><path d="M1240 440L1204 492L1236 484L1262 506L1290 502ZM1060 470L1026 518L1062 508L1096 524Z" fill="#fff" opacity={0.8} />
          <path d="M960 660Q1120 590 1290 630T1620 640V800H960Z" fill="#dfeaff" />{[[1060, 650, 0.8], [1120, 668, 1.1], [1500, 650, 1], [1556, 676, 0.75]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><rect x={-6} y={-16} width={12} height={20} fill="#5a3a28" />{[0, 1, 2].map((q) => <g key={q}><path d={`M${-48 + q * 10} ${-14 - q * 34}L0 ${-76 - q * 32}L${48 - q * 10} ${-14 - q * 34}Z`} fill="#1f5f58" /><path d={`M${-22 + q * 4} ${-48 - q * 33}L0 ${-76 - q * 32}L${22 - q * 4} ${-48 - q * 33}Q0 ${-40 - q * 33} ${-22 + q * 4} ${-48 - q * 33}Z`} fill="#eef4ff" /></g>)}</g>)}
          <g transform="translate(1300 676)"><circle cy={-60} r={190} fill="url(#gl)" opacity={0.45 + 0.08 * wave(t, 4)} /><rect x={-100} y={-120} width={200} height={124} fill="#b8503c" />{seq(6).map((i) => <path key={i} d={`M-100 ${-102 + i * 20}H100`} stroke="#8f3a2a" strokeWidth={3} />)}<path d="M-128 -114L0 -216L128 -114Z" fill="#8f3a2a" /><path d="M-136 -106Q-140 -122 -124 -130L-8 -226Q0 -232 8 -226L124 -130Q140 -122 136 -106Q110 -118 90 -110Q60 -126 34 -112Q0 -128 -34 -112Q-64 -126 -90 -110Q-114 -118 -136 -106Z" fill="#fff" /><rect x={50} y={-226} width={30} height={64} fill="#8f3a2a" /><rect x={44} y={-234} width={42} height={14} rx={6} fill="#fff" />
            {seq(4).map((i) => { const u = fr(t * 2 + i / 4); return <circle key={i} cx={65 + u * 40 + wave(t, 2, i * 0.3) * 6} cy={-240 - u * 90} r={7 + u * 17} fill="#dfeaff" opacity={(1 - u) * 0.55} />; })}
            {[-76, 34].map((x) => <g key={x}><rect x={x} y={-86} width={42} height={42} fill="#ffd98a" stroke="#fff" strokeWidth={5} /><path d={`M${x + 21} -86v42M${x} -65h42`} stroke="#fff" strokeWidth={4} /></g>)}<path d="M-20 4V-58a20 20 0 0 1 40 0V4Z" fill="#3f6a4a" stroke="#fff" strokeWidth={5} /></g>
          <path d="M960 706Q1130 660 1300 690T1620 690V800H960Z" fill="#fff" /><path d="M1280 690Q1240 730 1300 790H1370Q1310 730 1322 690Z" fill="#c2d3f2" />
          {SN.map((s, i) => { const a = s.a + t * TAU * s.k, h = fr(s.h - t * s.v * -1), y = CY - 290 + h * 520, lim = Math.sqrt(Math.max(0, 300 ** 2 - (y - CY) ** 2)), x = CX + Math.cos(a) * Math.min(lim, s.r + 20); return <circle key={i} cx={x} cy={y + Math.sin(a) * 26} r={s.s * (0.7 + 0.3 * Math.sin(a))} fill="#fff" opacity={Math.min(1, h * 8, (1 - h) * 8) * 0.95} />; })}
        </g>
        <circle cx={CX} cy={CY} r={312} fill="none" stroke="#dbe8ff" strokeWidth={7} opacity={0.6} /><path d={`M${CX - 250} ${CY - 60}A258 258 0 0 1 ${CX - 60} ${CY - 250}`} stroke="#fff" strokeWidth={26} fill="none" strokeLinecap="round" opacity={0.55 + 0.12 * wave(t, 1)} /><path d={`M${CX - 256} ${CY + 10}A256 256 0 0 0 ${CX - 250} ${CY + 48}`} stroke="#fff" strokeWidth={22} fill="none" strokeLinecap="round" opacity={0.5} /><path d={`M${CX + 150} ${CY + 232}A276 276 0 0 0 ${CX + 262} ${CY + 86}`} stroke="#ffd98a" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.4} />
        <path d="M1070 730Q1290 800 1510 730L1536 800H1044Z" fill="url(#gd)" /><path d="M1044 798H1536L1580 900Q1586 926 1560 926H1020Q994 926 1000 900Z" fill="url(#bs)" /><path d="M1036 816H1544M1010 896H1570" stroke="#ffd98a" strokeWidth={4} opacity={0.6} /><path d="M1290 834L1330 860L1290 886L1250 860Z" fill="url(#gd)" />
        {[[220, 0.9], [330, 0.7]].map(([x, s], i) => <g key={i} transform={`translate(${x} 900) scale(${s})`} opacity={0.9}><ellipse cy={6} rx={70} ry={12} fill="#04060f" opacity={0.5} /><rect x={-34} y={-150} width={68} height={154} rx={8} fill="#e8dcc4" /><path d="M-34 -150Q0 -132 34 -150V-120Q10 -110 -6 -118T-34 -96Z" fill="#fff6e0" /><path d="M0 -146V-166" stroke="#2a1a10" strokeWidth={5} /><path d={`M0 ${-228 + wave(t, 7, i * 0.3) * 6}Q${20 + wave(t, 5, i * 0.2) * 5} -190 0 -164Q${-20 + wave(t, 5, i * 0.2) * 5} -190 0 ${-228 + wave(t, 7, i * 0.3) * 6}Z`} fill="#ffc04a" /><circle cy={-190} r={150} fill="url(#gl)" opacity={0.4 + 0.08 * wave(t, 6, i * 0.4)} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
