import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Udang harimau lutsinar, makro sisi, kaki renang beralun satu demi satu. */
type P = [number, number];
const f1 = (p: P) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
export const F302PrawnMacro: React.FC = () => {
  const t = useT();
  const bob = wave(t, 1) * 16, curl = wave(t, 2, 0.1) * 0.035;
  // rantai badan: kepala di kiri, ruas abdomen melengkung ke kanan bawah
  const seg: {p: P; a: number; h: number; l: number}[] = [];
  let p: P = [900, 500], a = 0.02;
  const H0 = [118, 116, 110, 100, 86, 66], L0 = [118, 116, 118, 112, 104, 118];
  for (let i = 0; i < 6; i++) { seg.push({p, a, h: H0[i], l: L0[i]}); p = [p[0] + Math.cos(a) * L0[i], p[1] + Math.sin(a) * L0[i]]; a += 0.11 + i * 0.035 + curl; }
  const tail = {p, a};
  const ped = (i: number) => Math.sin(TAU * (4 * t - i * 0.14));
  const leg = (i: number) => Math.sin(TAU * (2 * t - i * 0.2));
  const r = mulberry32(4);
  const motes = Array.from({length: 60}, () => ({x: r() * W, y: r() * H, s: 1 + r() * 4, k: 1 + Math.floor(r() * 2), ph: r(), o: 0.12 + r() * 0.4}));
  const bub = Array.from({length: 16}, () => ({x: 1350 + r() * 480, s: 4 + r() * 13, ph: r(), k: 1 + Math.floor(r() * 2), w: r()}));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#051a26'}}>
      <defs>
        <radialGradient id="bg" cx="0.3" cy="0.12" r="1.05"><stop offset="0" stopColor="#3b96a4" /><stop offset="0.35" stopColor="#14596d" /><stop offset="0.75" stopColor="#08293b" /><stop offset="1" stopColor="#04131f" /></radialGradient>
        <linearGradient id="car" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe6bd" stopOpacity="0.95" /><stop offset="0.16" stopColor="#e88a45" stopOpacity="0.9" /><stop offset="0.55" stopColor="#a5452f" stopOpacity="0.72" /><stop offset="0.85" stopColor="#f3a15f" stopOpacity="0.65" /><stop offset="1" stopColor="#ffd9a8" stopOpacity="0.9" /></linearGradient>
        <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff0d2" stopOpacity="0.95" /><stop offset="0.2" stopColor="#e7a064" stopOpacity="0.72" /><stop offset="0.6" stopColor="#7f4a45" stopOpacity="0.62" /><stop offset="1" stopColor="#ffcf9a" stopOpacity="0.8" /></linearGradient>
        <linearGradient id="fan" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d9623a" stopOpacity="0.9" /><stop offset="0.6" stopColor="#3f8fa8" stopOpacity="0.72" /><stop offset="1" stopColor="#ff9d57" stopOpacity="0.95" /></linearGradient>
        <linearGradient id="pl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0a263" stopOpacity="0.95" /><stop offset="1" stopColor="#ffd9ac" stopOpacity="0.45" /></linearGradient>
        <radialGradient id="halo"><stop offset="0" stopColor="#ffbb73" stopOpacity="0.3" /><stop offset="1" stopColor="#ffbb73" stopOpacity="0" /></radialGradient>
        <radialGradient id="bb" cx="0.35" cy="0.3"><stop offset="0" stopColor="#fff" stopOpacity="0.9" /><stop offset="0.3" stopColor="#bfeef0" stopOpacity="0.15" /><stop offset="0.85" stopColor="#bfeef0" stopOpacity="0.2" /><stop offset="1" stopColor="#e8ffff" stopOpacity="0.8" /></radialGradient>
        <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#23525a" /><stop offset="1" stopColor="#071c26" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${220 + i * 170} -20L${-160 + i * 260 + wave(t, 1, i * 0.2) * 40} 1100L${60 + i * 270 + wave(t, 1, i * 0.2) * 40} 1100L${300 + i * 170} -20Z`} fill="#c6f7ee" opacity={0.05 + 0.03 * wave(t, 1 + (i % 2), i * 0.23)} />)}
      {/* dasar + batu */}
      <path d="M0 930C300 890 620 940 960 915C1300 895 1620 935 1920 900V1080H0Z" fill="url(#fl)" />
      {Array.from({length: 40}, (_, i) => { const x = (i * 211) % 1950, y = 945 + ((i * 53) % 120), s = 14 + ((i * 29) % 40); return <g key={i}><ellipse cx={x} cy={y} rx={s} ry={s * 0.42} fill={['#2f6468', '#1d474f', '#3c7472', '#173a43'][i % 4]} /><ellipse cx={x - s * 0.2} cy={y - s * 0.13} rx={s * 0.6} ry={s * 0.16} fill="#8ec4b4" opacity={0.25} /></g>; })}
      <ellipse cx={960 + 40} cy={962} rx={560 - bob} ry={26} fill="#020c12" opacity={0.6} />
      <ellipse cx={1000} cy={560} rx={760} ry={420} fill="url(#halo)" />
      <g transform={`translate(-60 ${70 + bob}) rotate(${wave(t, 1, 0.2) * 1.5} 900 560)`}>
        {/* antena panjang */}
        {[0, 1].map((i) => { const s = wave(t, 1, i * 0.3) * 46, s2 = wave(t, 2, i * 0.4) * 30; return <path key={i} d={`M540 ${520 + i * 12}C330 ${440 + s2 + i * 60} 300 ${190 + s + i * 130} 620 ${150 + s + i * 60}S1250 ${240 + s2 - i * 60} 1620 ${110 + s * 1.3 + i * 90}`} fill="none" stroke={i ? '#ffc48a' : '#ff9d5c'} strokeWidth={i ? 4 : 5} strokeLinecap="round" opacity={0.9} />; })}
        {/* kaki jalan */}
        {[0, 1, 2, 3, 4].map((i) => { const s = leg(i), x = 660 + i * 48, kx = x - 60 + s * 16, ky = 700 + i * 4, fx = x - 96 + s * 34, fy = 846 - Math.max(0, Math.cos(TAU * (2 * t - i * 0.2))) * 34 - bob;
          return <g key={i} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={`M${x} 590L${kx} ${ky}L${fx} ${fy}`} stroke="#8e3b2c" strokeWidth={15} opacity={0.85} /><path d={`M${x} 590L${kx} ${ky}L${fx} ${fy}`} stroke={i % 2 ? '#ffd29a' : '#f49a55'} strokeWidth={7} /><circle cx={kx} cy={ky} r={8} fill="#ffe2b6" /></g>; })}
        {/* kaki renang */}
        {seg.slice(0, 5).map((s, i) => { const q = ped(i), an = (s.a * 180) / Math.PI + 14 + q * 34; const bx = s.p[0] + s.l * 0.55 - Math.sin(s.a) * s.h * 0.86, by = s.p[1] + Math.cos(s.a) * s.h * 0.86;
          return <g key={i} transform={`translate(${bx.toFixed(1)} ${by.toFixed(1)}) rotate(${an.toFixed(1)})`}><path d="M-20 -14C-22 26 -16 44 -10 58L16 58C22 38 22 10 18 -14Z" fill="#c25a38" /><g transform={`translate(2 54) rotate(${(q * 20 + Math.cos(TAU * (4 * t - i * 0.14)) * 16).toFixed(1)})`}><path d="M-13 0C-34 40 -24 96 0 128C20 92 28 36 14 0Z" fill="url(#pl)" /><path d="M0 4V116M-6 20L-16 60M6 20L15 60M-5 52L-13 92M5 52L12 90" stroke="#a4452f" strokeWidth={2.4} opacity={0.7} /></g></g>; })}
        {/* ekor kipas */}
        <g transform={`translate(${f1(tail.p)}) rotate(${(tail.a * 180) / Math.PI})`}>
          {[-34, 34, -16, 16].map((d, i) => <g key={i} transform={`rotate(${d * (1 + wave(t, 2, 0.2) * 0.18)})`}><path d={i < 2 ? 'M0 -14C70 -48 170 -44 214 -6C176 34 70 34 0 14Z' : 'M0 -13C60 -34 150 -34 200 0C150 30 60 28 0 13Z'} fill="url(#fan)" stroke="#ffd4a3" strokeWidth={2.5} strokeOpacity={0.7} /><path d="M10 0C70 -8 130 -8 188 -2" stroke="#ffe4bf" strokeWidth={3} fill="none" opacity={0.7} /></g>)}
          <path d="M-6 -30C60 -26 130 -12 176 0C130 12 60 26 -6 30Z" fill="#c8562f" /><path d="M0 -16C60 -14 110 -8 150 0" stroke="#ffe4bf" strokeWidth={5} fill="none" opacity={0.7} />
        </g>
        {/* ruas abdomen */}
        {seg.map((s, i) => ({s, i})).reverse().map(({s, i}) => (
          <g key={i} transform={`translate(${f1(s.p)}) rotate(${(s.a * 180) / Math.PI})`}>
            <path d={`M-22 ${-s.h}C${s.l * 0.4} ${-s.h - 14} ${s.l * 0.9} ${-s.h * 0.97} ${s.l + 14} ${-s.h * 0.86}C${s.l + 34} ${-s.h * 0.2} ${s.l + 26} ${s.h * 0.5} ${s.l * 0.86} ${s.h * 0.94}C${s.l * 0.5} ${s.h * 1.16} ${s.l * 0.1} ${s.h * 1.1} -18 ${s.h * 0.92}C6 ${s.h * 0.3} 4 ${-s.h * 0.4} -22 ${-s.h}Z`} fill="url(#sg)" stroke="#ffdcae" strokeWidth={2.6} strokeOpacity={0.75} />
            <path d={`M${s.l * 0.42} ${-s.h * 1.04}C${s.l * 0.66} ${-s.h * 0.3} ${s.l * 0.62} ${s.h * 0.4} ${s.l * 0.4} ${s.h * 0.98}L${s.l * 0.72} ${s.h * 0.98}C${s.l * 0.95} ${s.h * 0.4} ${s.l * 0.97} ${-s.h * 0.3} ${s.l * 0.8} ${-s.h * 0.98}Z`} fill="#3a1c26" opacity={0.62} />
            <path d={`M-8 ${-s.h * 0.86}C${s.l * 0.3} ${-s.h * 0.95} ${s.l * 0.7} ${-s.h * 0.86} ${s.l} ${-s.h * 0.74}`} stroke="#fffbe9" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.75} />
          </g>
        ))}
        <path d={`M700 440C820 424 960 432 ${seg.slice(1).map((s) => f1([s.p[0] + Math.sin(s.a) * s.h * 0.5, s.p[1] - Math.cos(s.a) * s.h * 0.5])).join('L')}`} fill="none" stroke="#2c1520" strokeWidth={9} opacity={0.4} strokeLinejoin="round" />
        {/* karapas */}
        <path d="M930 376C830 344 690 366 610 430C560 452 520 470 470 474C520 494 540 510 560 540C590 600 700 640 820 634C880 634 930 624 948 600C924 530 920 450 930 376Z" fill="url(#car)" stroke="#ffe2b8" strokeWidth={3} strokeOpacity={0.8} />
        <path d="M640 430C560 420 480 432 392 402C450 444 520 470 600 470Z" fill="#e2743f" stroke="#ffe2b8" strokeWidth={2.5} /><path d="M430 415l12 -18l12 24M476 424l14 -20l12 24M524 428l16 -20l12 22M572 428l16 -18l12 18" fill="#ffb47a" stroke="#ffe2b8" strokeWidth={2} />
        <path d="M800 380C776 460 780 560 812 626L850 630C822 560 818 450 846 370Z" fill="#3a1c26" opacity={0.55} />
        <path d="M640 440C720 390 830 378 916 394" stroke="#fffbe9" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.8} />
        <path d="M600 540C680 590 790 600 900 590" stroke="#ffe0b0" strokeWidth={5} fill="none" opacity={0.5} />
        <ellipse cx={740} cy={505} rx={64 + wave(t, 5) * 4} ry={38 + wave(t, 5) * 3} fill="#5a1c22" opacity={0.45} />
        {/* antenul + sisik antena + mata */}
        <path d="M560 512C500 500 440 520 400 560C450 566 520 560 570 544Z" fill="#f0a263" opacity={0.9} stroke="#ffe2b8" strokeWidth={2} />
        {[0, 1].map((i) => <path key={i} d={`M556 496C500 480 440 ${470 + wave(t, 2, i * 0.4) * 24 + i * 40} ${360 - i * 16} ${440 + i * 70 + wave(t, 2, i * 0.4) * 34}`} stroke="#ffb777" strokeWidth={6} fill="none" strokeLinecap="round" />)}
        <path d="M610 476L584 468" stroke="#d9733f" strokeWidth={20} strokeLinecap="round" /><circle cx={576} cy={466} r={27} fill="#0b0f16" /><circle cx={576} cy={466} r={27} fill="none" stroke="#ff9d5c" strokeWidth={3} /><circle cx={567} cy={456} r={8} fill="#eaffff" /><circle cx={584} cy={476} r={4} fill="#7fd0d8" />
      </g>
      {bub.map((b, i) => { const u = (t * b.k + b.ph) % 1; return <circle key={i} cx={b.x + Math.sin(TAU * (u * 2 + b.w)) * 14} cy={980 - u * 1050} r={b.s * Math.min(1, u * 6, (1 - u) * 6)} fill="url(#bb)" />; })}
      {motes.map((m, i) => <circle key={i} cx={m.x + wave(t, m.k, m.ph) * 20} cy={m.y + wave(t, 1, m.ph * 3) * 18} r={m.s} fill="#d9fff4" opacity={m.o * (0.6 + 0.4 * wave(t, 2, m.ph))} />)}
    </svg>
  );
};
