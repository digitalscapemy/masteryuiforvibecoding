import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Seramik sgraffito: gurita keluar masuk periuk tanah liat (perangkap gurita), lengan berpenghisap beralun. */
const DK = '#14223f', CO = '#e2694a', CD = '#a83c35', CL = '#ffb48c', SA = '#e9cfa0';
type P = [number, number];
const r = mulberry32(71);
const DOTS = Array.from({length: 260}, () => ({x: r() * W, y: r() * H, s: 1.5 + r() * 3.5, o: 0.08 + r() * 0.2}));
/** Lengan tirus: sudut asas + lilitan + gelombang menjalar; penghisap pada satu sisi. */
const Arm: React.FC<{x: number; y: number; a: number; len: number; w: number; curl: number; ph: number; t: number; side: number; back?: boolean}> = ({x, y, a, len, w, curl, ph, t, side, back}) => {
  const n = 36, pt: P[] = [[x, y]]; let px = x, py = y;
  const ang = (u: number) => a + curl * u * u * 1.5 + (0.16 + 0.75 * u) * Math.sin(TAU * (2 * t - u * 0.9 + ph)) + 0.12 * wave(t, 1, ph);
  for (let i = 1; i <= n; i++) { const q = ang(i / n); px += Math.cos(q) * len / n; py += Math.sin(q) * len / n; pt.push([px, py]); }
  const wd = (u: number) => w * Math.pow(1 - u, 0.8) + 3;
  const s = (k: number) => pt.map((p, i) => { const q = ang(i / n), d = wd(i / n) * k; return `${(p[0] - Math.sin(q) * d).toFixed(1)} ${(p[1] + Math.cos(q) * d).toFixed(1)}`; });
  return <g>
    <path d={`M${s(1).join('L')}L${s(-1).reverse().join('L')}Z`} fill={back ? CD : CO} stroke={DK} strokeWidth={6} strokeLinejoin="round" />
    <path d={`M${s(-side * 0.45).slice(1, 32).join('L')}`} stroke={back ? CO : CL} strokeWidth={w * 0.17} fill="none" strokeLinecap="round" strokeDasharray="34 13" opacity={0.75} />
    {pt.slice(3, n - 1).map((p, i) => { const u = (i + 3) / n, q = ang(u), d = wd(u) * 0.62 * side, R = wd(u) * 0.3; return i % 2 ? null : <g key={i}><circle cx={p[0] - Math.sin(q) * d} cy={p[1] + Math.cos(q) * d} r={R} fill="#ffe3cb" stroke={CD} strokeWidth={R * 0.3} /><circle cx={p[0] - Math.sin(q) * d} cy={p[1] + Math.cos(q) * d} r={R * 0.32} fill={CD} /></g>; })}
  </g>;
};
export const F328OctopusPot: React.FC = () => {
  const t = useT();
  const o = 0.5 - 0.5 * Math.cos(TAU * t), up = 0.28 + 0.72 * o * o * (3 - 2 * o), Y = 560 - 165 * up, X = 1240 - 24 * wave(t, 1, 0.1), bre = 1 + 0.035 * wave(t, 4), bl = ((t * 3 + 0.4) % 1) < 0.05 ? 0.12 : 1;
  const RY = 590; // bibir periuk
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#1d4b8f'}}>
      <defs>
        <radialGradient id="bg" cx="0.3" cy="0.15" r="1.1"><stop offset="0" stopColor="#6fb7d8" /><stop offset="0.4" stopColor="#2c6bad" /><stop offset="1" stopColor="#122a5c" /></radialGradient>
        <linearGradient id="pot" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8f5a35" /><stop offset="0.3" stopColor="#dda066" /><stop offset="0.65" stopColor="#b97842" /><stop offset="1" stopColor="#6e3f25" /></linearGradient>
        <clipPath id="pc"><path d="M1010 590C880 660 860 850 990 980H1490C1620 850 1600 660 1470 590Z" /></clipPath>
        <clipPath id="hc"><path d={`M0 -200H${W}V${RY}H1478A238 54 0 0 1 1002 ${RY}H0Z`} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {Array.from({length: 9}, (_, j) => <path key={j} d={`M-20 ${70 + j * 84}` + Array.from({length: 49}, (_, i) => `L${-20 + i * 41} ${(70 + j * 84 + 11 * Math.sin(TAU * (i / 11 - (1 + (j % 2)) * t + j * 0.23))).toFixed(1)}`).join('')} stroke="#bfe4ee" strokeWidth={4} fill="none" strokeDasharray={`${120 + j * 23} ${60 + j * 17}`} opacity={0.22} />)}
      {/* batu + rumpai jauh */}
      <path d="M0 900C120 760 300 800 420 880C560 800 700 860 800 930H0ZM1620 930C1700 800 1820 780 1920 840V940Z" fill="#173768" />
      {[[120, 300], [230, 220], [1760, 330], [1860, 240]].map(([x, h], i) => <path key={i} d={`M${x - 20} 940C${x - 50} ${940 - h * 0.4} ${x + 30 + wave(t, 1, i * 0.2) * 24} ${940 - h * 0.7} ${x + wave(t, 1, i * 0.2) * 38} ${940 - h}C${x + 44 + wave(t, 1, i * 0.2) * 28} ${940 - h * 0.6} ${x} ${940 - h * 0.3} ${x + 24} 940Z`} fill={i % 2 ? '#2f8f86' : '#24706f'} stroke={DK} strokeWidth={5} />)}
      <path d="M0 930C400 890 900 950 1300 920C1600 900 1780 930 1920 910V1080H0Z" fill={SA} stroke={DK} strokeWidth={6} />{Array.from({length: 7}, (_, i) => <path key={i} d={`M${60 + i * 280} ${985 + (i % 3) * 30}q50 -20 100 0t100 0`} stroke="#b98f5a" strokeWidth={7} fill="none" strokeLinecap="round" />)}
      <ellipse cx={1240} cy={985} rx={380} ry={34} fill={DK} opacity={0.35} />
      {/* dalam mulut periuk */}
      <ellipse cx={1240} cy={RY} rx={238} ry={52} fill="#3a1d16" stroke={DK} strokeWidth={7} />
      <Arm x={X - 90} y={Y + 190} a={-2.5} len={430 * (0.55 + 0.45 * up)} w={34} curl={-0.9} ph={0.1} t={t} side={-1} back /><Arm x={X + 90} y={Y + 190} a={-0.6} len={440 * (0.55 + 0.45 * up)} w={34} curl={0.9} ph={0.55} t={t} side={1} back />
      {/* periuk */}
      <path d="M1010 590C880 660 860 850 990 980H1490C1620 850 1600 660 1470 590C1440 656 1040 656 1010 590Z" fill="url(#pot)" stroke={DK} strokeWidth={8} strokeLinejoin="round" />
      <g clipPath="url(#pc)" fill="none" stroke="#fbe6bd" strokeWidth={8} strokeLinecap="round"><path d="M860 716Q1240 786 1620 716M860 880Q1240 950 1620 880" />{Array.from({length: 9}, (_, i) => { const x = 900 + i * 85, y = 822 - Math.abs(i - 4) ** 2 * 3.4 + 12; return <path key={i} d={`M${x - 34} ${y}c0 -44 58 -44 58 -6c0 26 -34 26 -34 4`} />; })}</g>
      <path d="M1006 588C1030 662 1450 662 1474 588" stroke={DK} strokeWidth={34} fill="none" strokeLinecap="round" /><path d="M1006 588C1030 662 1450 662 1474 588" stroke="#e8b27a" strokeWidth={20} fill="none" strokeLinecap="round" />
      {/* tali pada periuk */}
      <path d={`M1476 620C1600 560 ${1690 + wave(t, 2) * 14} 380 ${1660 + wave(t, 1) * 26} -20`} stroke={DK} strokeWidth={17} fill="none" /><path d={`M1476 620C1600 560 ${1690 + wave(t, 2) * 14} 380 ${1660 + wave(t, 1) * 26} -20`} stroke="#fbe6bd" strokeWidth={9} fill="none" strokeDasharray="16 7" />
      {/* lengan depan melepasi bibir, pangkal dilindungi badan */}
        <Arm x={X - 56} y={RY - 14} a={2.95} len={600} w={42} curl={-1.15} ph={0.3} t={t} side={1} /><Arm x={X + 56} y={RY - 14} a={0.2} len={560} w={42} curl={1.25} ph={0.8} t={t} side={-1} /><Arm x={X - 34} y={RY - 6} a={2.2} len={400} w={36} curl={0.7} ph={0.62} t={t} side={1} /><Arm x={X + 36} y={RY - 6} a={0.95} len={390} w={36} curl={-0.7} ph={0.15} t={t} side={-1} />
      <g clipPath="url(#hc)">
      {/* kepala + mantel */}
      <g transform={`translate(${X} ${Y}) scale(${bre} ${2 - bre})`}>
        <path d="M-96 230C-120 130 -190 60 -178 -60C-166 -200 -70 -262 10 -258C120 -252 196 -170 182 -40C172 60 116 130 96 230Z" fill={CO} stroke={DK} strokeWidth={8} strokeLinejoin="round" /><path d="M60 -248C150 -214 196 -140 182 -40C172 60 116 130 96 230H40C70 100 130 40 128 -60C126 -150 100 -210 60 -248Z" fill={CD} opacity={0.6} /><path d="M-140 -90C-128 -160 -80 -206 -30 -216" stroke={CL} strokeWidth={17} fill="none" strokeLinecap="round" />
        {[[-60, -120, 15], [-10, -170, 10], [30, -110, 18], [80, -170, 12], [-110, -40, 11], [100, -70, 13], [-20, -60, 9]].map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={q * (1 + 0.2 * wave(t, 2, i * 0.17))} fill={CL} stroke={CD} strokeWidth={4} />)}
        {[-78, 78].map((x) => <g key={x} transform={`translate(${x} 50)`}><circle r={49} fill={CO} stroke={DK} strokeWidth={7} /><g transform={`scale(1 ${bl})`}><circle r={34} fill="#fff4d2" stroke={DK} strokeWidth={5} /><rect x={-23} y={-9} width={46} height={18} rx={9} fill={DK} /><circle cx={-10} cy={-14} r={6} fill="#fff" /></g></g>)}
        <path d="M-30 134C-14 146 14 146 30 134" stroke={CD} strokeWidth={8} fill="none" strokeLinecap="round" />
      </g>
      </g>
      {Array.from({length: 13}, (_, i) => { const u = (t * (1 + (i % 2)) + i * 0.618) % 1; return <circle key={i} cx={980 + (i * 71) % 480 + wave(t, 3, i * 0.2) * 9} cy={560 - u * 600} r={(8 + (i * 5) % 17) * Math.min(1, u * 6, (1 - u) * 6)} fill="none" stroke="#d9f3f5" strokeWidth={5} opacity={0.85} />; })}
      {DOTS.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.s} fill={i % 2 ? '#fff' : DK} opacity={d.o} />)}
    </svg>
  );
};
