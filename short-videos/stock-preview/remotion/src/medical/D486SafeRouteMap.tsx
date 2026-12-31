import React, {useMemo} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Kontur topografi hijau gelap: peta gunung ekspedisi, laluan putus-putus ke tempat selamat, kompas loyang dengan jarum mencari utara. Ruang teks kiri. */
const PK = [[1230, 330, 210, 1], [1560, 620, 180, 0.8], [980, 760, 170, 0.75], [420, 210, 240, 0.5], [300, 860, 260, 0.55], [1800, 180, 190, 0.6]];
const hgt = (x: number, y: number) => PK.reduce((s, [a, b, r, h]) => s + h * Math.exp(-((x - a) ** 2 + ((y - b) * 1.15) ** 2) / (2 * r * r)), 0) + 0.06 * Math.sin(x / 90 + y / 130) + 0.05 * Math.sin(y / 70 - x / 160);
const contours = () => { const S = 20, out: {l: number; d: string}[] = []; const nx = W / S + 1, ny = H / S + 1, g: number[] = []; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) g.push(hgt(i * S, j * S)); for (let k = 1; k <= 20; k++) { const L = k * 0.056; let d = ''; for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = g[j * nx + i], b = g[j * nx + i + 1], c = g[(j + 1) * nx + i + 1], e = g[(j + 1) * nx + i], p: string[] = [], f = (u: number, v: number) => (L - u) / (v - u); if (a > L !== b > L) p.push(`${((i + f(a, b)) * S).toFixed(1)} ${j * S}`); if (b > L !== c > L) p.push(`${(i + 1) * S} ${((j + f(b, c)) * S).toFixed(1)}`); if (e > L !== c > L) p.push(`${((i + f(e, c)) * S).toFixed(1)} ${(j + 1) * S}`); if (a > L !== e > L) p.push(`${i * S} ${((j + f(a, e)) * S).toFixed(1)}`); if (p.length >= 2) d += `M${p[0]}L${p[1]}`; if (p.length === 4) d += `M${p[2]}L${p[3]}`; } out.push({l: k, d}); } return out; };
const RT = 'M760 980C860 900 780 800 880 700C960 620 1080 640 1130 560C1180 480 1330 520 1400 430C1450 366 1440 260 1560 230';
export const D486SafeRouteMap: React.FC = () => {
  const t = useT(), C = useMemo(contours, []), nd = 24 * wave(t, 1) + 13 * wave(t, 3, 0.2) + 5 * wave(t, 7, 0.1), sw = t * 3;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 66% 44%,#24604a,#123c2f 55%,#08231c)'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="br" cx="0.36" cy="0.3" r="0.85"><stop offset="0" stopColor="#fff2c2" /><stop offset="0.45" stopColor="#d8a746" /><stop offset="1" stopColor="#6d4a14" /></radialGradient><radialGradient id="fc" cx="0.42" cy="0.36" r="0.8"><stop offset="0" stopColor="#fdf8e6" /><stop offset="1" stopColor="#dccf9f" /></radialGradient></defs>
      {C.map(({l, d}) => { const g = Math.max(0, Math.cos(TAU * (l / 20 * 2 - sw))) ** 4; return <path key={l} d={d} stroke={g > 0.02 ? '#c4f5d8' : '#7cc7a0'} strokeWidth={l % 5 === 0 ? 4.6 : 2.2} opacity={(l % 5 === 0 ? 0.62 : 0.36) + 0.35 * g} fill="none" strokeLinecap="round" />; })}
      {/* sungai */}
      <path d="M1920 760C1780 780 1720 850 1600 840C1470 830 1400 930 1290 940C1180 950 1160 1020 1120 1090" stroke="#3aa6b8" strokeWidth={17} fill="none" opacity={0.75} /><path d="M1920 760C1780 780 1720 850 1600 840C1470 830 1400 930 1290 940C1180 950 1160 1020 1120 1090" stroke="#c9f6fa" strokeWidth={4} fill="none" strokeDasharray="26 44" strokeDashoffset={-t * 70 * 6} />
      {/* laluan */}
      <path d={RT} stroke="#062019" strokeWidth={21} fill="none" opacity={0.45} strokeLinecap="round" transform="translate(3 6)" /><path d={RT} stroke="#ff4b3a" strokeWidth={12} fill="none" strokeDasharray="30 22" strokeDashoffset={-t * 52 * 8} strokeLinecap="round" />
      {[0, 0.5].map((o) => { const u = (t + o) % 1; return <path key={o} d={RT} pathLength={1} stroke="#fff3cf" strokeWidth={12} strokeDasharray="0.03 2" strokeDashoffset={-u * 0.97} strokeLinecap="round" fill="none" opacity={Math.min(1, u * 12, (1 - u) * 12)} />; })}
      <circle cx={760} cy={980} r={24} fill="#fff8e2" stroke="#ff4b3a" strokeWidth={11} />
      {/* tempat selamat */}
      {[0, 1, 2].map((i) => { const u = (t * 4 + i / 3) % 1; return <circle key={i} cx={1560} cy={230} r={48 + u * 110} fill="none" stroke="#8dffbe" strokeWidth={7 * (1 - u) + 1} opacity={(1 - u) * Math.min(1, u * 8)} />; })}
      <g transform={`translate(1560 ${226 + wave(t, 4) * 6})`}><path d="M0 44C-60 -26 -74 -52 -74 -84A74 74 0 0 1 74 -84C74 -52 60 -26 0 44Z" fill="#1fae68" stroke="#fff" strokeWidth={8} strokeLinejoin="round" /><path d="M-15 -126H15V-101H40V-71H15V-46H-15V-71H-40V-101H-15Z" fill="#fff" /></g>
      {[[1010, 360], [1090, 300], [1700, 460], [1720, 640], [900, 560], [1330, 760]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M0 -36L24 8H-24ZM0 -10L30 34H-30Z" fill="#0c3125" stroke="#7cc7a0" strokeWidth={3} strokeLinejoin="round" /></g>)}
      {/* kompas */}
      <g transform="translate(1500 780)"><circle cx={16} cy={26} r={228} fill="#04140f" opacity={0.5} /><path d="M-30 -226H30V-262H-30Z" fill="url(#br)" /><circle cy={-282} r={34} fill="none" stroke="url(#br)" strokeWidth={13} /><circle r={222} fill="url(#br)" /><circle r={190} fill="#6d4a14" /><circle r={184} fill="url(#fc)" />
        {Array.from({length: 72}, (_, i) => <path key={i} transform={`rotate(${i * 5})`} d={`M0 -176V${i % 18 === 0 ? -140 : i % 6 === 0 ? -152 : -164}`} stroke="#3c5a46" strokeWidth={i % 6 ? 3 : 7} />)}
        <g transform={`rotate(${nd * 0.12})`}>{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <g key={a} transform={`rotate(${a})`}><path d={a % 90 ? 'M0 -84L13 -18L0 0Z' : 'M0 -132L20 -22L0 0Z'} fill="#1d6b4b" /><path d={a % 90 ? 'M0 -84L-13 -18L0 0Z' : 'M0 -132L-20 -22L0 0Z'} fill="#8fc7a6" /></g>)}</g>
        <g transform={`rotate(${nd})`}><path d="M7 -130L27 10H-13Z" fill="#000" opacity={0.18} transform="translate(5 9)" /><path d="M0 -146L21 0H-21Z" fill="#e5392c" /><path d="M0 -146L0 0H-21Z" fill="#ff6a58" /><path d="M0 146L21 0H-21Z" fill="#e8edf0" /><path d="M0 146L0 0H21Z" fill="#a9b5bb" /></g><circle r={18} fill="url(#br)" stroke="#6d4a14" strokeWidth={3} />
        <path d="M-150 -76A168 168 0 0 1 -30 -165C-70 -120 -100 -90 -150 -76Z" fill="#fff" opacity={0.42} /></g>
    </svg></AbsoluteFill>
  );
};
