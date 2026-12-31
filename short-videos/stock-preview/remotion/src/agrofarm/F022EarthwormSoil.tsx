import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kartun garis tebal: dua cacing merayap dalam terowong kompos berlapis, satu menjenguk keluar dari permukaan. */
const INK = '#3a1d16';
const P = 1; void P;
/** Terowong tertutup (parametrik). */
const T1 = (u: number): [number, number] => [1130 + 560 * Math.cos(TAU * u) + 40 * Math.sin(TAU * 3 * u), 740 + 170 * Math.sin(TAU * u) + 62 * Math.sin(TAU * 2 * u + 0.6)];
const T2 = (u: number): [number, number] => [390 + 245 * Math.cos(-TAU * u) + 26 * Math.sin(TAU * 2 * u), 850 + 120 * Math.sin(-TAU * u) + 24 * Math.cos(TAU * 3 * u)];
const line = (f: (u: number) => [number, number], a: number, b: number, n: number) => 'M' + Array.from({length: n + 1}, (_, i) => f(a + ((b - a) * i) / n).map((v) => v.toFixed(1)).join(' ')).join('L');
const BITS = (() => { const r = mulberry32(18); return Array.from({length: 240}, () => ({x: r() * W, y: 440 + r() * 640, s: 4 + r() * 12, a: r() * 360, k: Math.floor(r() * 5)})); })();
const COL = ['#f29a8e', '#d8705f', '#ffc3b4', '#f7b59d'];

const Worm: React.FC<{f: (u: number) => [number, number]; head: number; len: number; w: number; t: number; ph: number}> = ({f, head, len, w, t, ph}) => {
  const n = 34, sq = (i: number) => { const q = i / n, body = Math.min(1, q * 7, (1 - q) * 9 + 0.35); return w * body * (1 + 0.17 * Math.sin(TAU * (8 * t + q * 3.2 + ph))); };
  const pos = Array.from({length: n + 1}, (_, i) => { const q = i / n; return f(head - len * (1 - q) + 0.010 * Math.sin(TAU * (8 * t + q * 1.5 + ph)) * (len / 0.3)); });
  const side = (o: number) => { const L: string[] = [], R: string[] = []; pos.forEach((p, i) => { const a = pos[Math.max(0, i - 1)], b = pos[Math.min(n, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, s = sq(i) + o; L.push(`${(p[0] - dy / l * s).toFixed(1)} ${(p[1] + dx / l * s).toFixed(1)}`); R.push(`${(p[0] + dy / l * s).toFixed(1)} ${(p[1] - dx / l * s).toFixed(1)}`); }); return 'M' + L.join('L') + 'L' + R.reverse().join('L') + 'Z'; };
  const h = pos[n], g = pos[n - 2], an = (Math.atan2(h[1] - g[1], h[0] - g[0]) * 180) / Math.PI;
  return (
    <g strokeLinejoin="round"><path d={side(0)} fill={COL[0]} stroke={INK} strokeWidth={15} />
      <g transform={`translate(${h[0]} ${h[1]}) rotate(${an})`}><circle r={sq(n) + 11} fill={INK} /><circle r={sq(n) + 4} fill={COL[0]} /></g><path d={side(0)} fill={COL[0]} />
      {pos.map((p, i) => { if (i < 2 || i > n - 1) return null; const a = pos[i - 1], b = pos[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, s = sq(i) * 0.94, band = i > n * 0.66 && i < n * 0.8; const nx = -dy / l, ny = dx / l, up = ny < 0 ? 1 : -1; return <g key={i}>{band ? <path d={`M${p[0] - nx * s} ${p[1] - ny * s}L${p[0] + nx * s} ${p[1] + ny * s}`} stroke="#ffd0bf" strokeWidth={(l / 2) * 1.25} /> : null}<path d={`M${p[0] - nx * s} ${p[1] - ny * s}Q${p[0] + dx * 0.12} ${p[1] + dy * 0.12} ${p[0] + nx * s} ${p[1] + ny * s}`} stroke={COL[1]} strokeWidth={4.500} fill="none" />{i % 1 === 0 ? <circle cx={p[0] + nx * s * 0.5 * up} cy={p[1] + ny * s * 0.5 * up} r={s * 0.17} fill="#fff" opacity={0.65} /> : null}</g>; })}
      <g transform={`translate(${h[0]} ${h[1]}) rotate(${an})`}><circle cx={4} cy={-10} r={9} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={7} cy={-10} r={4} fill={INK} /><circle cx={4} cy={12} r={9} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={7} cy={12} r={4} fill={INK} /></g></g>);
};

export const F022EarthwormSoil: React.FC = () => {
  const t = useT();
  const pk = 0.5 - 0.5 * Math.cos(TAU * t), T3 = (u: number): [number, number] => { const y = 640 - 330 * u; return [1010 + 20 * Math.sin(u * 7) + Math.max(0, 0.42 * 0 + (430 - y) / 100) * 34 * wave(t, 3), y]; };
  const lay = (y: number, a: number, k: number, p: number) => { let d = `M-10 1100V${y}`; for (let i = 0; i <= 48; i++) d += `L${i * 40.4 - 10} ${(y + a * Math.sin(TAU * (i * k / 48 + p)) + a * 0.5 * Math.sin(TAU * (i * k * 2.7 / 48))).toFixed(1)}`; return d + 'V1100Z'; };
  const s = {stroke: INK, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  return (
    <AbsoluteFill style={{background: '#ffe9a8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={460} fill="#bfe8e4" /><circle cx={1580} cy={150} r={82} fill="#ffd34f" {...s} />{Array.from({length: 12}, (_, i) => <path key={i} d="M0 -106V-134" transform={`translate(1580 150) rotate(${i * 30 + 30 * t})`} {...s} stroke="#ffd34f" strokeWidth={13} />)}
        {[[300, 130, 1], [900, 90, 0.75]].map(([x, y, k], i) => <path key={i} transform={`translate(${x + 30 * wave(t, 1, i * 0.4)} ${y}) scale(${k})`} d="M-110 34C-150 30 -146 -16 -104 -14C-96 -60 -30 -66 -12 -34C20 -62 84 -44 80 -8C126 -10 130 34 96 34Z" fill="#fff" {...s} />)}
        <path d="M0 400C260 340 560 380 820 366C1200 344 1500 390 1930 350V470H0Z" fill="#9fd68b" {...s} />
        {/* lapisan kompos */}
        <path d={lay(430, 10, 3, 0.1)} fill="#d99a4e" {...s} /><path d={lay(556, 14, 2, 0.5)} fill="#a3623a" {...s} /><path d={lay(700, 16, 3, 0.8)} fill="#7a432b" {...s} /><path d={lay(968, 12, 2, 0.2)} fill="#57301f" {...s} />
        {BITS.map((b, i) => <g key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.a})`}>{b.k < 2 ? <ellipse rx={b.s} ry={b.s * 0.6} fill={b.y > 700 ? '#4b2718' : '#c07b45'} opacity={0.75} /> : b.k === 2 ? <path d={`M${-b.s} 0L${b.s} 0`} stroke={b.y > 560 ? '#c98a52' : '#8a5a2c'} strokeWidth={6} strokeLinecap="round" opacity={0.7} /> : <circle r={b.s * 0.35} fill={b.y > 560 ? '#e2ad74' : '#7c4a26'} opacity={0.7} />}</g>)}
        {/* sisa dapur */}
        <g transform={`translate(230 512) rotate(${-14 + 3 * wave(t, 1)})`}><path d="M-34 -52C-8 -44 8 -44 34 -52C22 -20 22 14 34 46C8 40 -8 40 -34 46C-22 14 -22 -20 -34 -52Z" fill="#fff2c9" {...s} /><path d="M-38 -54C-10 -70 10 -70 38 -54C10 -40 -10 -40 -38 -54ZM-38 48C-10 34 10 34 38 48C10 64 -10 64 -38 48Z" fill="#ef5b4c" {...s} /><path d="M0 -64C0 -80 8 -88 16 -90" fill="none" {...s} /><ellipse cx={-4} cy={-4} rx={5} ry={9} fill={INK} /></g>
        <g transform="translate(560 500)"><path d="M-70 26C-60 -10 -30 -30 0 -34C34 -30 62 -8 72 28L44 34C36 12 20 0 4 0C6 16 2 30 -10 40L-24 30C-14 16 -14 4 -16 0C-34 6 -42 20 -44 36Z" fill="#ffd64a" {...s} /><path d="M-10 -34L-6 -52H10L8 -34Z" fill="#8a5a2c" {...s} /></g>
        <g transform={`translate(1290 500) rotate(${8 + 4 * wave(t, 1, 0.4)})`}><path d="M-52 6C-52 -40 52 -40 52 6L36 -2L20 12L2 -2L-14 12L-32 -2Z" fill="#fffaf0" {...s} transform="rotate(180 0 0)" /></g>
        <g transform="translate(1660 508) rotate(16)"><path d="M-80 0C-50 -44 40 -44 84 0C40 40 -50 40 -80 0Z" fill="#8cc152" {...s} /><path d="M-100 4L70 0M-30 2L-10 -24M-30 2L-10 26M14 0L36 -20M14 0L36 22" fill="none" {...s} strokeWidth={6} /></g>
        <g transform="translate(790 640) rotate(-24)"><path d="M-14 -40L70 -8L70 8L-14 30C-34 20 -34 -28 -14 -40Z" fill="#ff8f3c" {...s} opacity={0.95} /><path d="M0 -20l14 6M20 10l14 -2" {...s} strokeWidth={5} /><path d="M-26 -6C-50 -30 -60 -26 -70 -20M-26 0C-54 4 -62 12 -66 22" stroke="#5fa53c" strokeWidth={13} fill="none" strokeLinecap="round" /></g>
        <g transform="translate(1500 640) rotate(12)"><path d="M-60 0C-36 -34 30 -34 64 0C30 30 -36 30 -60 0Z" fill="#b98a3e" {...s} opacity={0.9} /><path d="M-76 2L50 0" {...s} strokeWidth={5} /></g>
        {/* terowong */}
        <path d="M968 422C962 520 1000 560 986 660L1052 664C1050 560 1020 520 1054 424Z" fill="#351a12" {...s} />
        {[T1, T2].map((f, i) => { const d = line(f, 0, 1, 140) + 'Z'; return <g key={i} fill="none" strokeLinejoin="round"><path d={d} stroke={INK} strokeWidth={i ? 98 : 122} /><path d={d} stroke="#351a12" strokeWidth={i ? 82 : 106} /><path d={d} stroke="#4a261a" strokeWidth={i ? 58 : 78} transform="translate(0 8)" /></g>; })}
        {/* baja cacing (casting) di belakang ekor */}
        {[T1, T2].map((f, q) => Array.from({length: 26}, (_, i) => { const u = i / 26 + 0.01, d = (((q ? 1 : 1) * t + (q ? 0.35 : 0.1) - 0.36 - u) % 1 + 1) % 1, k = Math.min(1, d * 9) * Math.max(0, 1 - d * 1.55), p = f(u); return k > 0 ? <g key={q + '-' + i}>{[0, 1, 2].map((j) => <circle key={j} cx={p[0] + (j - 1) * 13} cy={p[1] + (q ? 26 : 34) - (j === 1 ? 9 : 0)} r={9 * k} fill="#a5673c" stroke={INK} strokeWidth={4 * k} />)}</g> : null; }))}
        <Worm f={T1} head={t + 0.1} len={0.34} w={36} t={t} ph={0} /><Worm f={T2} head={t + 0.35} len={0.4} w={27} t={t} ph={0.4} />
        <Worm f={T3} head={0.52 + 0.6 * pk} len={0.78} w={26} t={t} ph={0.2} />
        <path d="M940 436C960 412 984 420 992 440C980 452 956 452 940 436ZM1030 440C1040 416 1070 414 1084 436C1070 452 1044 454 1030 440Z" fill="#d99a4e" {...s} />
        {/* rumput + anak pokok */}
        {Array.from({length: 44}, (_, i) => { const x = i * 45 + (i * 17) % 20; if (x > 930 && x < 1090) return null; const w = 7 * wave(t, 2, i * 0.11), y = 434 + 6 * Math.sin(i); return <path key={i} d={`M${x - 10} ${y}Q${x - 14 + w * 0.5} ${y - 20} ${x - 18 + w} ${y - 36 - (i % 4) * 7}Q${x - 2 + w * 0.4} ${y - 18} ${x} ${y}Q${x + 6 + w * 0.4} ${y - 24} ${x + 16 + w} ${y - 32 - (i % 3) * 8}Q${x + 12} ${y - 10} ${x + 12} ${y}Z`} fill="#5fb04a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />; })}
        {[[640, 1], [1400, 0.8]].map(([x, k], i) => <g key={i} transform={`translate(${x} 430) scale(${k}) rotate(${4 * wave(t, 2, i * 0.3)})`}><path d="M0 0C-4 -40 4 -70 0 -100" stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" /><path d="M0 0C-4 -40 4 -70 0 -100" stroke="#7ac74f" strokeWidth={10} fill="none" strokeLinecap="round" /><path d="M0 -96C-20 -150 -84 -146 -96 -124C-80 -90 -30 -80 0 -96ZM0 -96C20 -150 84 -146 96 -124C80 -90 30 -80 0 -96Z" fill="#8fdb5e" {...s} /></g>)}
        {/* kumbang kecil berjalan di permukaan */}
        <g transform={`translate(${1240 + 70 * wave(t, 1, 0.1)} 420) scale(${Math.cos(TAU * (t + 0.1)) > 0 ? 1 : -1} 1)`}><path d="M-14 8l-8 10M0 10v10M14 8l8 10" {...s} strokeWidth={5} /><path d="M-26 6C-26 -26 26 -26 26 6Z" fill="#e2453b" {...s} strokeWidth={6} /><path d="M0 -18V6" {...s} strokeWidth={5} /><circle cx={-12} cy={-4} r={4} fill={INK} /><circle cx={12} cy={-6} r={4} fill={INK} /><circle cx={30} cy={-2} r={9} fill={INK} /></g>
      </svg>
    </AbsoluteFill>
  );
};
