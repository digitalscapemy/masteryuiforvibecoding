import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Sekstan gergasi gaya Samarkand dalam keratan rentas: cahaya melalui lubang bumbung meluncur menuruni arka batu. */
const OX = 1040, OY = 236, RA = 640; // lubang cahaya, jejari arka
const rad = (d: number) => (d * Math.PI) / 180;
const at = (d: number, q: number): [number, number] => [OX - q * Math.sin(rad(d)), OY + q * Math.cos(rad(d))];
const s2 = (p: [number, number]) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
const A0 = 4, A1 = 62;
const R = mulberry32(19);
const STRATA = Array.from({length: 11}, (_, i) => { let d = `M0 ${640 + i * 44}`; for (let x = 80; x <= W; x += 80) d += `L${x} ${640 + i * 44 + (R() - 0.5) * 24}`; return d + `V${H}H0Z`; });
const ROCK = Array.from({length: 90}, () => ({x: R() * W, y: 660 + R() * 410, s: 5 + R() * 20, a: R() * 90}));
const DUST = Array.from({length: 60}, () => ({u: R(), v: R() - 0.5, k: 1 + Math.floor(R() * 2), p: R(), s: 1.2 + R() * 2.6}));

export const M263MeridianArc: React.FC = () => {
  const t = useT();
  const u = 0.5 - 0.5 * Math.cos(TAU * t), d = A0 + 5 + (A1 - A0 - 12) * u, sp = at(d, RA - 6);
  const step = (q: number, a: number, b: number, n: number) => { let o = ''; for (let i = 0; i <= n; i++) o += `${i ? 'L' : 'M'}${s2(at(a + ((b - a) * i) / n, q))}`; return o; };
  const rev = (q: number, a: number, b: number, n: number) => step(q, b, a, n).replace('M', 'L');
  return (
    <AbsoluteFill style={{background: '#f3d9a4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5fb6bf" /><stop offset="0.7" stopColor="#bfe0c9" /><stop offset="1" stopColor="#f9e4b4" /></linearGradient>
          <linearGradient id="dk" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5e3a24" /><stop offset="1" stopColor="#23130d" /></linearGradient>
          <linearGradient id="st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7e8c8" /><stop offset="1" stopColor="#cfa972" /></linearGradient>
          <linearGradient id="bk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c98a4e" /><stop offset="1" stopColor="#9c5f30" /></linearGradient>
          <linearGradient id="bm" gradientUnits="userSpaceOnUse" x1={OX} y1={OY} x2={sp[0]} y2={sp[1]}><stop offset="0" stopColor="#fff6cf" stopOpacity="0.95" /><stop offset="1" stopColor="#ffd97a" stopOpacity="0.45" /></linearGradient>
          <radialGradient id="sp"><stop offset="0" stopColor="#fffdf0" /><stop offset="0.3" stopColor="#ffe28a" stopOpacity="0.9" /><stop offset="1" stopColor="#ffb63f" stopOpacity="0" /></radialGradient>
          <pattern id="br" width="44" height="24" patternUnits="userSpaceOnUse"><path d="M0 0H44M0 12H44M11 0V12M33 12V24" stroke="#6b3d1c" strokeWidth="1.6" opacity="0.5" /></pattern>
          <pattern id="tl" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#1c7f8c" /><path d="M20 3L25 15L37 20L25 25L20 37L15 25L3 20L15 15Z" fill="#f2c55c" /><circle cx="20" cy="20" r="4" fill="#fff" /></pattern>
          <clipPath id="hall"><path d={`M${step(RA - 4, A0, A1, 40).slice(1)}L300 ${250}L${OX - 20} 210H${OX + 130}V${OY + RA}H${OX - 40}Z`} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {[[1500, 150, 1.1, 0.1], [1760, 260, 0.8, 0.5], [120, 130, 0.7, 0.8]].map(([x, y, s, p], i) => <path key={i} transform={`translate(${x + wave(t, 1, p) * 24} ${y}) scale(${s})`} d="M-120 20C-130 -6 -90 -20 -66 -8C-50 -46 10 -46 24 -14C50 -34 96 -18 92 6C116 6 122 20 110 24H-108Z" fill="#fff8e4" opacity={0.85} />)}
        <path d="M0 610C200 560 420 590 700 600C1100 610 1500 560 1920 590V700H0Z" fill="#cdbb78" />
        {/* tanah berlapis */}
        {STRATA.map((q, i) => <path key={i} d={q} fill={['#c48a4e', '#b87a42', '#ad6e3a', '#a06233', '#94582e', '#875029', '#7b4726', '#6e3f22', '#61371e', '#552f1a', '#482716'][i]} />)}
        {ROCK.map((q, i) => <path key={i} transform={`translate(${q.x} ${q.y}) rotate(${q.a}) scale(${q.s / 10})`} d="M-8 -4L2 -8L9 0L4 7L-6 6Z" fill={i % 2 ? '#e0ac70' : '#5a321b'} opacity={0.35} />)}
        {/* bangunan silinder dipotong */}
        <path d={`M250 640V220H${OX + 190}V640Z`} fill="url(#bk)" /><path d={`M250 640V220H${OX + 190}V640Z`} fill="url(#br)" />
        <path d={`M224 220H${OX + 216}V186H224Z`} fill="url(#tl)" stroke="#0f4e58" strokeWidth={4} /><path d={Array.from({length: 26}, (_, i) => `M${230 + i * 39.2} 186v-20q12 -20 24 0v20Z`).join('')} fill="#c98a4e" stroke="#7b4726" strokeWidth={2} />
        {/* ruang gelap */}
        <path d={`${step(RA + 2, A0, A1, 40)}L300 ${at(A1, RA)[1] - 40}V262H${OX + 120}V${OY + RA + 2}Z`} fill="url(#dk)" />
        {/* lengkung dalaman hiasan di dinding belakang */}
        {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${396 + i * 148} 0)`} opacity={0.5}><path d={`M-50 ${500 + i * 60}V380C-50 330 -10 318 0 298C10 318 50 330 50 380V${500 + i * 60}Z`} fill="#3a2115" stroke="#a5683a" strokeWidth={4} /><circle cy={378} r={15} fill="none" stroke="#1c7f8c" strokeWidth={5} /></g>)}
        {/* sinar */}
        <path d={`M${OX - 7} ${OY - 26}L${OX + 7} ${OY - 26}L${s2(at(d - 1.5, RA - 6))}L${s2(at(d + 1.5, RA - 6))}Z`} fill="url(#bm)" opacity={0.75 + 0.1 * wave(t, 4)} />
        {DUST.map((q, i) => { const uu = (q.u + t * q.k) % 1, p = at(d + q.v * 3.2 * uu, 40 + uu * (RA - 60)); return <circle key={i} cx={p[0]} cy={p[1]} r={q.s} fill="#fffbe0" opacity={0.8 * Math.sin(Math.PI * uu)} />; })}
        <path d={`M${OX - 170} ${OY - 200}L${OX - 7 + (62 - d) * 1.2} ${OY - 26}`} stroke="none" />
        {/* arka batu: dua birai dan tangga */}
        <path d={`${step(RA, A0, A1, 60)}${rev(RA + 74, A0, A1, 60)}Z`} fill="url(#st)" stroke="#6b3d1c" strokeWidth={4} />
        <path d={`${step(RA + 26, A0, A1, 60)}${rev(RA + 50, A0, A1, 60)}Z`} fill="url(#tl)" />
        {Array.from({length: 59}, (_, i) => <path key={i} d={`M${s2(at(A0 + i, RA))}L${s2(at(A0 + i, RA + (i % 5 ? 14 : 24)))}`} stroke="#8a4b20" strokeWidth={i % 5 ? 2.4 : 5} />)}
        {Array.from({length: 28}, (_, i) => { const a = A0 + 1 + i * 2.05, p = at(a, RA + 78), q = at(a + 2.05, RA + 78); return <path key={i} d={`M${s2(p)}H${q[0].toFixed(1)}V${q[1].toFixed(1)}V${(q[1] + 46).toFixed(1)}L${p[0].toFixed(1)} ${(p[1] + 46).toFixed(1)}Z`} fill={i % 2 ? '#dcbb88' : '#caa470'} stroke="#7b4726" strokeWidth={2} />; })}
        {/* tompok cahaya */}
        <g transform={`translate(${s2(sp).replace(' ', ' ')}) rotate(${d})`}><ellipse rx={150} ry={64} fill="url(#sp)" opacity={0.75} /><ellipse rx={36} ry={11} fill="#fffef4" /></g>
        {/* lantai dan tiang lubang */}
        <path d={`M${OX - 40} ${OY + RA + 2}H${OX + 190}V${OY + RA + 74}H${OX - 50}Z`} fill="url(#st)" stroke="#6b3d1c" strokeWidth={4} />
        <path d={`M${OX + 120} 262H${OX + 190}V${OY + RA + 2}H${OX + 120}Z`} fill="url(#bk)" stroke="#6b3d1c" strokeWidth={4} /><path d={`M${OX + 120} 262H${OX + 190}V${OY + RA + 2}H${OX + 120}Z`} fill="url(#br)" />
        <path d={`M280 262V214H${OX - 16}V262ZM${OX + 16} 262V214H${OX + 170}V262Z`} fill="#e2b378" stroke="#6b3d1c" strokeWidth={4} /><path d={`M${OX - 26} 214h10v48h-10ZM${OX + 16} 214h10v48h-10Z`} fill="#f2c55c" />
        {/* tanah atas kanan + palma kecil + tangga masuk */}
        <path d={`M${OX + 216} 640C1500 622 1700 628 1920 616V660H${OX + 190}Z`} fill="#9c9a4a" />
        {[[1420, 634, 1], [1520, 630, 0.75], [1780, 626, 1.15]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-7 0C-2 -60 -4 -110 6 -160H16C8 -110 10 -50 8 0Z" fill="#8a5426" />{[-165, -130, -95, -60, -25, 8].map((a, j) => <path key={j} transform={`translate(11 -160) rotate(${a + wave(t, 2, j * 0.12 + i * 0.3) * 4})`} d="M0 0C30 -26 74 -20 104 14C70 0 34 4 0 0Z" fill={j % 2 ? '#3f7a45' : '#5b9650'} />)}</g>)}
        <g transform="translate(1660 620)"><path d="M-60 0V-46C-60 -84 -10 -92 0 -116C10 -92 60 -84 60 -46V0Z" fill="#e2b378" stroke="#7b4726" strokeWidth={4} /><path d="M-54 -50C-50 -82 -8 -92 0 -114C8 -92 50 -82 54 -50Z" fill="#1c7f8c" /><path d="M-16 0V-26C-16 -40 -4 -42 0 -50C4 -42 16 -40 16 -26V0Z" fill="#4a2a18" /></g>
      </svg>
    </AbsoluteFill>
  );
};
