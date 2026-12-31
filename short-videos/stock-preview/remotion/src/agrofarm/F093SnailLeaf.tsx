import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro siput merayap atas daun kubis basah: urat daun bergerak perlahan di bawahnya (tempoh 480 px), sesungut memanjang, tapak beralun. */
const sp = (p: number[][], close = true) => {
  const n = p.length, g = (i: number) => (close ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0]}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`; }
  return d + (close ? 'Z' : '');
};
const r = mulberry32(93), TP = 480;
const top = (x: number) => 800 + 24 * Math.sin((TAU * x) / TP) + 10 * Math.sin((TAU * 2 * x) / TP + 1);
const DROP = Array.from({length: 9}, () => ({x: r() * TP, y: 850 + r() * 200, s: 9 + r() * 24}));
const CELL = Array.from({length: 90}, () => ({x: r() * TP, y: 830 + r() * 260, l: 20 + r() * 46, a: r() * 360}));
const BOK = Array.from({length: 34}, () => ({x: r() * W, y: r() * 760, s: 30 + r() * 130, c: ['#cfe8a0', '#8cc477', '#f4f0b8', '#5aa06a'][Math.floor(r() * 4)], o: 0.1 + r() * 0.24, ph: r()}));
const WART = Array.from({length: 170}, () => ({u: r(), v: r(), s: 2.5 + r() * 5}));
/** Lingkaran cangkerang logaritma. */
const spiral = (off: number, a0: number, a1: number) => { const p: string[] = []; for (let i = 0; i <= 90; i++) { const a = a0 + ((a1 - a0) * i) / 90, q = 196 * Math.exp(-0.165 * a) * off; p.push(`${(Math.cos(-a - 0.5) * q).toFixed(1)} ${(Math.sin(-a - 0.5) * q * 0.96).toFixed(1)}`); } return 'M' + p.join('L'); };

export const F093SnailLeaf: React.FC = () => {
  const t = useT(), sc = -t * TP, ext = 0.5 + 0.5 * wave(t, 2, 0.1), e2 = 0.5 + 0.5 * wave(t, 2, 0.45), bob = wave(t, 4) * 3, sh = wave(t, 4, 0.12) * 1.6;
  const SX = 900, base = (x: number) => 826 + 5 * Math.sin(TAU * (t * 8 - x / 170));
  const reps = [0, 1, 2, 3, 4];
  const stalk = (x: number, y: number, l: number, a: number, e: number, w: number) => { const q = l * (0.62 + 0.38 * e), bx = x + Math.cos(a) * q, by = y + Math.sin(a) * q, mx = x + Math.cos(a - 0.28) * q * 0.5, my = y + Math.sin(a - 0.28) * q * 0.5; return <g><path d={`M${x} ${y}Q${mx} ${my} ${bx} ${by}`} stroke="#a77b52" strokeWidth={w} strokeLinecap="round" fill="none" /><path d={`M${x} ${y - 2}Q${mx} ${my - 3} ${bx} ${by - 2}`} stroke="#e9c79c" strokeWidth={w * 0.4} strokeLinecap="round" fill="none" /><circle cx={bx} cy={by} r={w * 0.78} fill="#5a3a28" /><circle cx={bx - w * 0.2} cy={by - w * 0.26} r={w * 0.26} fill="#fff" /></g>; };
  return (
    <AbsoluteFill style={{background: '#7fb36b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#dff0b4" /><stop offset="0.5" stopColor="#8fc878" /><stop offset="1" stopColor="#2f7552" /></linearGradient>
          <linearGradient id="lf" gradientUnits="userSpaceOnUse" x1="0" y1="790" x2="0" y2="1080"><stop offset="0" stopColor="#b8dc7a" /><stop offset="0.2" stopColor="#7dba52" /><stop offset="1" stopColor="#2d6e3a" /></linearGradient>
          <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9c79c" /><stop offset="0.5" stopColor="#c0946a" /><stop offset="1" stopColor="#7f5a3e" /></linearGradient>
          <radialGradient id="sl" cx="0.36" cy="0.26" r="0.85"><stop offset="0" stopColor="#ffe3ae" /><stop offset="0.35" stopColor="#dc9a4e" /><stop offset="0.75" stopColor="#8f4f24" /><stop offset="1" stopColor="#4a2412" /></radialGradient>
          <radialGradient id="dw" cx="0.35" cy="0.3" r="0.75"><stop offset="0" stopColor="#fff" stopOpacity="0.95" /><stop offset="0.3" stopColor="#e6ffd8" stopOpacity="0.45" /><stop offset="0.8" stopColor="#3f8a45" stopOpacity="0.4" /><stop offset="1" stopColor="#f2ffe6" stopOpacity="0.9" /></radialGradient>
          <clipPath id="sc"><ellipse rx={206} ry={196} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {BOK.map((b, i) => <circle key={i} cx={b.x + wave(t, 1, b.ph) * 26} cy={b.y + wave(t, 1, b.ph + 0.25) * 18} r={b.s} fill={b.c} stroke="#fff" strokeOpacity={0.35} strokeWidth={3} opacity={b.o * (1 + 0.3 * wave(t, 1, b.ph * 3))} />)}
        <path d={sp([[1300, 1160], [1340, 760], [1500, 470], [1760, 300], [1980, 260], [1980, 1160]])} fill="#4f9455" opacity={0.7} /><path d="M1360 1100C1480 700 1660 480 1960 330M1470 760L1700 780M1560 610L1800 640" stroke="#a3d488" strokeWidth={9} fill="none" opacity={0.5} />
        {/* daun bergerak */}
        <g transform={`translate(${sc} 0)`}>
          <path d={'M' + Array.from({length: 122}, (_, i) => `${i * 20} ${top(i * 20).toFixed(1)}`).join('L') + 'L2440 1120L0 1120Z'} fill="url(#lf)" />
          <path d={'M' + Array.from({length: 122}, (_, i) => `${i * 20} ${top(i * 20).toFixed(1)}`).join('L')} stroke="#e9ffc0" strokeWidth={9} fill="none" opacity={0.85} />
          {reps.map((k) => <g key={k} transform={`translate(${k * TP} 0)`}>
            <path d={`M${100} 1120C120 980 170 880 250 ${top(250) + 6}M340 1120C350 1000 390 900 460 ${top(460) + 6}`} stroke="#dff5a8" strokeWidth={11} fill="none" opacity={0.75} /><path d="M128 990Q60 940 10 930M170 900Q240 940 330 950M360 1000Q420 1010 470 1050M412 910Q340 880 280 890" stroke="#cfe99a" strokeWidth={5} fill="none" opacity={0.6} />
            {CELL.map((c, i) => <path key={i} transform={`translate(${c.x} ${c.y}) rotate(${c.a})`} d={`M0 0q${c.l * 0.5} -7 ${c.l} 0`} stroke={i % 2 ? '#d3ee9c' : '#2f6e38'} strokeWidth={2.4} opacity={0.3} fill="none" />)}
            {DROP.map((d, i) => <g key={i} transform={`translate(${d.x} ${d.y})`}><ellipse cx={3} cy={d.s * 0.6} rx={d.s * 1.05} ry={d.s * 0.4} fill="#1f5230" opacity={0.4} /><ellipse rx={d.s * 1.1} ry={d.s * 0.86} fill="url(#dw)" /><ellipse cx={-d.s * 0.36} cy={-d.s * 0.32} rx={d.s * 0.26} ry={d.s * 0.15} fill="#fff" /></g>)}</g>)}
        </g>
        {/* jejak lendir */}
        <path d={`M-20 ${top(-20 - sc) + 12}` + Array.from({length: 34}, (_, i) => `L${i * 20} ${(top(i * 20 - sc) + 13).toFixed(1)}`).join('')} stroke="#f7ffe9" strokeWidth={15} opacity={0.5} fill="none" strokeLinecap="round" />
        <ellipse cx={SX + 20} cy={852} rx={420} ry={26} fill="#143f22" opacity={0.4} />
        {/* badan siput: tapak ikut permukaan */}
        {(() => {
          const X0 = 500, X1 = 1330, b: string[] = []; for (let x = X1; x >= X0; x -= 15) b.push(`${x} ${(base(x) + (top(x - sc) - 800) * 0.85).toFixed(1)}`);
          const lift = (top(1300 - sc) - 800) * 0.5, L2 = (top(620 - sc) - 800) * 0.6;
          const d = `M${X0} ${(base(X0) + (top(X0 - sc) - 800) * 0.85).toFixed(1)}C600 ${786 + L2} 680 ${742 + L2} 780 ${724}C900 700 1050 ${706} 1130 ${676 + bob}C1190 ${640 + bob + lift} 1250 ${610 + bob + lift} 1310 ${622 + bob + lift}C1370 ${636 + bob + lift} 1392 ${690 + bob + lift} 1372 ${748 + lift}C1360 ${786 + lift} 1346 ${806 + lift} ${b.join('L')}Z`;
          return <g><path d={d} fill="url(#bd)" /><clipPath id="bc"><path d={d} /></clipPath><g clipPath="url(#bc)">{WART.map((w, i) => <ellipse key={i} cx={540 + w.u * 830} cy={640 + w.v * 190} rx={w.s * 1.7} ry={w.s} fill={i % 2 ? '#f5dcb8' : '#6e4a30'} opacity={0.38} />)}{Array.from({length: 14}, (_, i) => { const x = X0 + (((i / 14) * 830 + t * 8 * 170) % 830); return <path key={i} d={`M${x} 860q14 -26 4 -52`} stroke="#6e4a30" strokeWidth={9} opacity={0.3} fill="none" />; })}<path d={`M560 800C760 740 1000 740 1140 ${700 + bob}S1300 ${640 + bob + lift} 1350 ${660 + bob + lift}`} stroke="#fff0d3" strokeWidth={13} opacity={0.4} fill="none" /></g>
            <g transform={`translate(0 ${bob + lift})`}>{stalk(1300, 636, 170, -1.0, e2, 18)}{stalk(1336, 646, 200, -0.72, ext, 20)}{stalk(1374, 706, 66, 0.1, e2, 11)}{stalk(1366, 730, 58, 0.42, ext, 11)}<path d="M1356 744Q1340 758 1318 752" stroke="#6e4a30" strokeWidth={6} fill="none" strokeLinecap="round" /></g></g>;
        })()}
        {/* cangkerang */}
        <g transform={`translate(${SX - 20} ${588 + bob * 0.8}) rotate(${-9 + sh}) scale(1.12)`}>
          <path d="M-96 150C-20 210 120 214 206 132L190 60L-60 80Z" fill="#6b3a1c" /><ellipse rx={206} ry={196} fill="url(#sl)" />
          <g clipPath="url(#sc)">{Array.from({length: 46}, (_, i) => { const a = (i / 46) * TAU; return <path key={i} d={`M${Math.cos(a) * 80} ${Math.sin(a) * 78}Q${Math.cos(a + 0.16) * 150} ${Math.sin(a + 0.16) * 144} ${Math.cos(a + 0.12) * 214} ${Math.sin(a + 0.12) * 204}`} stroke={i % 3 ? '#5f2f14' : '#ffe0a8'} strokeWidth={4} opacity={0.24} fill="none" />; })}
            <path d={spiral(0.86, 0, 15)} stroke="#6b3216" strokeWidth={26} fill="none" opacity={0.6} /><path d={spiral(0.7, 0, 15)} stroke="#f9d79a" strokeWidth={13} fill="none" opacity={0.55} /></g>
          <path d={spiral(1.05, 0, 16)} stroke="#3a1a0b" strokeWidth={8} fill="none" strokeLinecap="round" /><path d={spiral(1.0, 0, 16)} stroke="#ffe6b8" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.6} />
          <path d="M-138 -86C-104 -140 -40 -168 20 -164" stroke="#fff" strokeWidth={17} opacity={0.5 + 0.1 * wave(t, 1)} fill="none" strokeLinecap="round" /><ellipse cx={-152} cy={-50} rx={9} ry={15} fill="#fff" opacity={0.5} transform="rotate(24 -152 -50)" />
        </g>
        {Array.from({length: 20}, (_, i) => { const p = (t + i / 20) % 1; return <circle key={i} cx={(i * 301) % 1920 + wave(t, 2, i * 0.19) * 24} cy={760 - p * 700} r={2 + (i % 4)} fill="#fbffd9" opacity={Math.sin(p * Math.PI) * 0.6} />; })}
      </svg>
    </AbsoluteFill>
  );
};
