import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air basah: loceng angin seramik bulan dan bintang di beranda waktu hujan. */
const R = mulberry32(909);
const blob = (cx: number, cy: number, rx: number, ry: number, n = 14) => { const p = Array.from({length: n}, (_, i) => { const a = (i * TAU) / n, k = 0.8 + R() * 0.38; return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]; }), m = (i: number) => [(p[i][0] + p[(i + 1) % n][0]) / 2, (p[i][1] + p[(i + 1) % n][1]) / 2]; return `M${m(n - 1)}` + p.map((q, i) => `Q${q} ${m(i)}`).join('') + 'Z'; };
const SKY = Array.from({length: 34}, () => ({d: blob(R() * W, R() * 900, 170 + R() * 330, 60 + R() * 150), c: ['#7f9bb3', '#9fb6c6', '#6c88a6', '#b9cbd2', '#8fa3bd'][Math.floor(R() * 5)], o: 0.14 + R() * 0.18, p: R()}));
const GRN = Array.from({length: 44}, () => ({d: blob(R() * W, 860 + R() * 200, 80 + R() * 150, 50 + R() * 90, 12), c: ['#5f7f78', '#7d9a86', '#4c6a70', '#8fae97', '#6b8c9a'][Math.floor(R() * 5)], o: 0.22 + R() * 0.24}));
const RAIN = Array.from({length: 130}, () => ({x: R() * (W + 200), y: R(), l: 26 + R() * 74, k: 5 + Math.floor(R() * 5), o: 0.16 + R() * 0.34, w: 1.6 + R() * 2.6}));
const RIP = Array.from({length: 18}, () => ({x: R() * W, y: 960 + R() * 100, p: R(), k: 2 + Math.floor(R() * 3)}));
const PC = [{x: -190, l: 330, k: 0}, {x: -114, l: 470, k: 1}, {x: -38, l: 390, k: 2}, {x: 38, l: 560, k: 3}, {x: 114, l: 420, k: 1}, {x: 190, l: 300, k: 2}];
const CR = 'M34 -74A78 78 0 1 0 34 74A60 60 0 1 1 34 -74Z';
const st = (n: number, a: number, b: number) => Array.from({length: n * 2}, (_, i) => { const q = (i * Math.PI) / n - Math.PI / 2, r = i % 2 ? b : a; return `${i ? 'L' : 'M'}${(Math.cos(q) * r).toFixed(1)} ${(Math.sin(q) * r).toFixed(1)}`; }).join('') + 'Z';
const SHP = [CR, st(5, 62, 28), st(8, 56, 38), CR], TINT = [['#c86f4a', '#8e4529'], ['#5f8fae', '#345d80'], ['#d9a75c', '#9c6c2a'], ['#d98b63', '#93492a']];
const Cer: React.FC<{k: number; i: number}> = ({k, i}) => { const d = SHP[k], [a, b] = TINT[(k + i) % 4]; return <g strokeLinejoin="round"><path d={d} fill="#46617a" opacity={0.18} transform="translate(13 15)" /><path d={d} fill="#fbf6ea" stroke={b} strokeWidth={3} strokeOpacity={0.75} /><clipPath id={`k${i}`}><path d={d} /></clipPath><g clipPath={`url(#k${i})`}><path d="M-90 -90H90V-6C40 14 10 -22 -30 4C-52 18 -70 10 -90 18Z" fill={a} opacity={0.6} /><path d="M-90 -90H90V-44C50 -24 14 -58 -24 -36C-52 -22 -70 -32 -90 -26Z" fill={b} opacity={0.45} /><circle cx={-20} cy={30} r={15} fill={a} opacity={0.35} /><circle cx={18} cy={42} r={8} fill={b} opacity={0.35} /></g><path d={d} fill="none" stroke={b} strokeWidth={6} opacity={0.22} transform="scale(0.93)" /></g>; };
export const M444WindChime: React.FC = () => {
  const t = useT(), CX = 1330, BY = 250, bar = 3 * wave(t, 2);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#dfe7e6" />
        {SKY.map((s, i) => <path key={i} d={s.d} fill={s.c} opacity={s.o} transform={`translate(${wave(t, 1, s.p) * 14} ${wave(t, 1, s.p + 0.25) * 6})`} />)}
        {/* bukit basah */}
        <path d="M0 800C180 690 330 720 520 770C700 660 900 700 1040 780C1240 690 1480 700 1640 770C1760 730 1860 740 1920 760V1080H0Z" fill="#6c88a0" opacity={0.42} /><path d="M0 870C240 790 420 830 640 860C860 800 1120 820 1300 866C1560 810 1760 830 1920 850V1080H0Z" fill="#56757f" opacity={0.42} />
        {GRN.map((s, i) => <path key={i} d={s.d} fill={s.c} opacity={s.o} />)}
        {/* hujan */}
        <g stroke="#f5fbfb" strokeLinecap="round">{RAIN.map((r, i) => { const p = (r.y + t * r.k) % 1, y = -100 + p * 1160, x = r.x - p * 110; return <path key={i} d={`M${x} ${y}l${-r.l * 0.095} ${r.l}`} strokeWidth={r.w} opacity={r.o} />; })}</g>
        {RIP.map((r, i) => { const p = (t * r.k + r.p) % 1; return <ellipse key={i} cx={r.x} cy={r.y} rx={8 + p * 62} ry={2 + p * 13} fill="none" stroke="#f5fbfb" strokeWidth={4 * (1 - p)} opacity={0.75 * (1 - p)} />; })}
        {/* cucur atap */}
        <path d={`M-20 -20H${W + 20}V74C1500 92 1000 66 600 84C360 92 160 74 -20 88Z`} fill="#6f4c3a" opacity={0.92} /><path d={`M-20 40H${W + 20}V74C1500 92 1000 66 600 84C360 92 160 74 -20 88Z`} fill="#3f2a26" opacity={0.5} /><path d={Array.from({length: 17}, (_, i) => `M${i * 120 + 30} -10C${i * 120 + 26} 20 ${i * 120 + 34} 50 ${i * 120 + 28} 80`).join('')} stroke="#3f2a26" strokeWidth={5} opacity={0.4} fill="none" />
        {Array.from({length: 12}, (_, i) => { const p = (t * (3 + (i % 3)) + i * 0.29) % 1, x = 70 + i * 164, g = Math.min(1, p / 0.45), f = Math.max(0, (p - 0.45) / 0.55); return <path key={i} transform={`translate(${x} ${84 + f * f * 900}) scale(${g})`} d="M0 -13C-10 2 -9 13 0 13C9 13 10 2 0 -13Z" fill="#eef8fa" stroke="#7f9bb3" strokeWidth={2} opacity={0.9 * (1 - f * 0.7)} />; })}
        {/* tiang kiri + pasu daun */}
        <path d="M1800 60C1806 400 1796 760 1802 1080H1866C1860 760 1870 400 1862 60Z" fill="#7a5643" opacity={0.85} /><path d="M1838 60C1842 400 1834 760 1840 1080H1866C1860 760 1870 400 1862 60Z" fill="#3f2a26" opacity={0.4} />
        {/* loceng */}
        <g transform={`rotate(${bar} ${CX} 60)`}>
          <path d={`M${CX} 60C${CX - 60} 130 ${CX - 160} 190 ${CX - 214} ${BY}M${CX} 60C${CX + 60} 130 ${CX + 160} 190 ${CX + 214} ${BY}M${CX} 60V${BY}`} stroke="#5b4a46" strokeWidth={4} fill="none" /><circle cx={CX} cy={70} r={14} fill="#c98b56" stroke="#5b3a28" strokeWidth={3} />
          <path d={`M${CX - 244} ${BY - 10}C${CX - 120} ${BY - 20} ${CX + 120} ${BY - 4} ${CX + 246} ${BY - 14}C${CX + 258} ${BY} ${CX + 254} ${BY + 14} ${CX + 244} ${BY + 16}C${CX + 110} ${BY + 24} ${CX - 120} ${BY + 10} ${CX - 242} ${BY + 18}C${CX - 256} ${BY + 10} ${CX - 256} ${BY - 4} ${CX - 244} ${BY - 10}Z`} fill="#c08a5c" stroke="#5b3a28" strokeWidth={3} /><path d={`M${CX - 230} ${BY + 8}C${CX - 100} ${BY + 2} ${CX + 110} ${BY + 16} ${CX + 236} ${BY + 6}`} stroke="#6f4630" strokeWidth={6} fill="none" opacity={0.45} />
          {PC.map((c, i) => {
            const a = -bar * 0.7 + 7.5 * wave(t, 2, -0.12 - i * 0.055) + 2.6 * wave(t, 4, i * 0.21), tw = Math.cos(TAU * (t * (1 + (i % 2)) + i * 0.17)) , sx = 0.55 + 0.45 * Math.abs(tw);
            return (
              <g key={i} transform={`rotate(${a} ${CX + c.x} ${BY + 8})`}>
                <path d={`M${CX + c.x} ${BY + 8}V${BY + c.l - 50}`} stroke="#5b4a46" strokeWidth={3.4} />
                {[0.3, 0.55].map((v, k) => <g key={v}><circle cx={CX + c.x} cy={BY + c.l * v} r={13} fill={TINT[(i + k) % 4][0]} opacity={0.85} stroke={TINT[(i + k) % 4][1]} strokeWidth={2.4} /><circle cx={CX + c.x - 4} cy={BY + c.l * v - 4} r={3.6} fill="#fff" opacity={0.85} /></g>)}
                <g transform={`translate(${CX + c.x + (c.k === 0 || c.k === 3 ? 0 : 0)} ${BY + c.l + 18}) rotate(${a * 0.4}) scale(${sx} 1)`}><Cer k={c.k} i={i} /></g>
              </g>
            );
          })}
        </g>
        {/* bunyi: gelang cat air lembut */}
        {[0, 1, 2].map((i) => { const p = (t * 2 + i / 3) % 1; return <circle key={i} cx={CX} cy={640} r={260 + p * 330} fill="none" stroke="#fbf6ea" strokeWidth={16 * (1 - p)} opacity={0.3 * Math.sin(Math.PI * p)} />; })}
        <path d={`M0 1046C400 1030 1300 1054 ${W} 1036V${H}H0Z`} fill="#6f4c3a" opacity={0.85} /><path d={`M0 1050C400 1034 1300 1058 ${W} 1040`} stroke="#d9b08a" strokeWidth={6} fill="none" opacity={0.6} />
      </svg>
    </AbsoluteFill>
  );
};
