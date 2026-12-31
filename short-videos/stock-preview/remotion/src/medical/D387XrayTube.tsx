import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tiub sinar-X vakum: anod berputar (jalur tepi bergerak), aliran elektron dari katod, kon sinar keluar ke bawah. */
const r = mulberry32(387);
const EL = Array.from({length: 60}, () => ({p: r(), o: (r() - 0.5) * 2, k: 4 + Math.floor(r() * 3)})), XR = Array.from({length: 34}, () => ({p: r(), a: (r() - 0.5) * 0.92, k: 2 + Math.floor(r() * 2)}));

export const D387XrayTube: React.FC = () => {
  const t = useT(), AX = 1090, AY = 440, g = 0.75 + 0.25 * wave(t, 5);
  const glass = 'M330 330C330 300 360 290 400 290H660C740 290 760 190 860 180H1230C1330 190 1350 290 1430 290H1600C1640 290 1660 310 1660 340V540C1660 570 1640 590 1600 590H1430C1350 590 1330 690 1230 700H860C760 690 740 590 660 590H400C360 590 330 580 330 550Z';
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="a" cx="0.55" cy="0.4" r="0.8"><stop offset="0" stopColor="#15444a" /><stop offset="0.5" stopColor="#092026" /><stop offset="1" stopColor="#03090c" /></radialGradient><linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9fff8" stopOpacity="0.55" /><stop offset="0.16" stopColor="#8fe6dc" stopOpacity="0.14" /><stop offset="0.75" stopColor="#5fc4bd" stopOpacity="0.08" /><stop offset="1" stopColor="#bffff2" stopOpacity="0.42" /></linearGradient>
        <linearGradient id="cu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a2a10" /><stop offset="0.25" stopColor="#ffbe8a" /><stop offset="0.6" stopColor="#c46f34" /><stop offset="1" stopColor="#4a200a" /></linearGradient><linearGradient id="mt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a474c" /><stop offset="0.25" stopColor="#eef6f7" /><stop offset="0.6" stopColor="#8b9ba1" /><stop offset="1" stopColor="#2a3438" /></linearGradient>
        <radialGradient id="hot"><stop offset="0" stopColor="#fff" /><stop offset="0.25" stopColor="#ffe9a8" stopOpacity="0.95" /><stop offset="1" stopColor="#ff9a3c" stopOpacity="0" /></radialGradient><linearGradient id="bm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bffff2" stopOpacity="0.75" /><stop offset="1" stopColor="#3fe0c8" stopOpacity="0" /></linearGradient><radialGradient id="gw"><stop offset="0" stopColor="#3fe0c8" stopOpacity="0.45" /><stop offset="1" stopColor="#3fe0c8" stopOpacity="0" /></radialGradient>
        <linearGradient id="fc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#dfe9ec" /><stop offset="1" stopColor="#6f8087" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#a)" /><ellipse cx={1000} cy={450} rx={950} ry={420} fill="url(#gw)" opacity={0.6} />
      {/* kon sinar-X */}
      <path d="M1020 560L620 1100H1500Z" fill="url(#bm)" opacity={0.42 * g} />
      {XR.map((x, i) => { const q = (t * x.k + x.p) % 1, d = 60 + q * 560, a = Math.PI / 2 + x.a, X = 1030 + Math.cos(a) * d, Y = 480 + Math.sin(a) * d, L = 46; return <path key={i} d={Array.from({length: 9}, (_, k) => { const u = (k / 8) * L, w = 7 * Math.sin(k * 1.57); return `${k ? 'L' : 'M'}${(X + Math.cos(a) * u - Math.sin(a) * w).toFixed(1)} ${(Y + Math.sin(a) * u + Math.cos(a) * w).toFixed(1)}`; }).join('')} stroke="#c9fff5" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={Math.sin(Math.PI * q) * 0.85} />; })}
      {/* pemegang + kabel */}
      <rect x={120} y={360} width={230} height={160} rx={20} fill="url(#mt)" /><rect x={1640} y={370} width={200} height={140} rx={20} fill="url(#mt)" />{[0, 1, 2, 3].map((i) => <rect key={i} x={150 + i * 40} y={350} width={18} height={180} rx={6} fill="url(#cu)" />)}<path d="M120 440C40 440 20 520 -30 540M1840 440C1890 440 1900 360 1950 350" stroke="#1a2a2e" strokeWidth={42} fill="none" /><path d="M120 432C40 432 20 512 -30 532M1840 432C1890 432 1900 352 1950 342" stroke="#4a6066" strokeWidth={7} fill="none" />
      <path d={glass} fill="url(#gl)" />
      {/* katod kiri */}
      <rect x={340} y={410} width={330} height={60} fill="url(#mt)" /><path d="M640 370H760Q800 370 806 410L820 470Q800 512 760 512H640Q612 512 612 480V402Q612 370 640 370Z" fill="url(#mt)" /><path d="M760 392Q806 420 806 442Q806 466 760 492Z" fill="#0c1a1e" />{[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx={786} cy={410 + i * 12.5} rx={13} ry={7} fill="none" stroke="#ffb35a" strokeWidth={5} opacity={0.7 + 0.3 * wave(t, 10, i * 0.1)} />)}<circle cx={788} cy={441} r={92} fill="url(#hot)" opacity={0.65 * g} />
      {/* anod: aci + cakera serong */}
      <rect x={1180} y={398} width={470} height={84} fill="url(#cu)" />{[1330, 1420, 1510].map((x) => <rect key={x} x={x} y={386} width={26} height={108} rx={6} fill="url(#mt)" />)}
      {Array.from({length: 9}, (_, i) => { const q = ((i / 9 + t * 5) % 1) * Math.PI, y = 440 - Math.cos(q) * 41; return <path key={i} d={`M1190 ${y}H1322`} stroke="#5a2a10" strokeWidth={3} opacity={0.6 * Math.sin(q)} />; })}
      <path d={`M${AX - 62} ${AY - 160}L${AX + 34} ${AY - 214}Q${AX + 84} ${AY - 214} ${AX + 84} ${AY}T${AX + 34} ${AY + 214}L${AX - 62} ${AY + 160}Q${AX - 96} ${AY} ${AX - 62} ${AY - 160}Z`} fill="url(#fc)" /><path d={`M${AX + 34} ${AY - 214}Q${AX + 100} ${AY - 214} ${AX + 100} ${AY}T${AX + 34} ${AY + 214}Q${AX + 84} ${AY + 160} ${AX + 84} ${AY}T${AX + 34} ${AY - 214}Z`} fill="#3f4e54" /><ellipse cx={AX - 62} cy={AY} rx={40} ry={160} fill="#aebcc1" />
      {Array.from({length: 16}, (_, i) => { const q = (i / 16) * TAU + TAU * t * 4, s = Math.sin(q), c = Math.cos(q); return <path key={i} d={`M${AX - 62 + c * 38} ${AY + s * 156}L${AX - 6 + c * 60} ${AY + s * 206}`} stroke="#5b6b71" strokeWidth={5} opacity={c < 0.25 ? 0.75 : 0} strokeLinecap="round" />; })}<ellipse cx={AX - 62} cy={AY} rx={22} ry={86} fill="url(#cu)" />
      {/* elektron ke titik fokus bawah cakera */}
      <path d={`M806 ${432}Q910 ${430} 1024 556L1010 574Q890 470 806 452Z`} fill="#7fffe6" opacity={0.18} />
      {EL.map((e, i) => { const q = (t * e.k + e.p) % 1, m = 1 - q, x = m * m * 806 + 2 * m * q * 906 + q * q * 1018, y = m * m * 442 + 2 * m * q * 448 + q * q * 566 + e.o * 13 * (1 - 0.6 * q); return <g key={i} opacity={Math.min(1, q * 9)}><circle cx={x} cy={y} r={6.5} fill="#7fffe6" /><path d={`M${x - 3.5} ${y}h7`} stroke="#0c2a2e" strokeWidth={2.4} /></g>; })}
      <circle cx={1022} cy={566} r={110 * g} fill="url(#hot)" />{Array.from({length: 8}, (_, i) => { const q = (t * 5 + i / 8) % 1, a = Math.PI * (0.65 + i * 0.12); return <path key={i} d={`M${1022 + Math.cos(a) * (20 + 70 * q)} ${566 + Math.sin(a) * (20 + 70 * q)}l${Math.cos(a) * 14} ${Math.sin(a) * 14}`} stroke="#ffe9a8" strokeWidth={4} strokeLinecap="round" opacity={1 - q} />; })}
      <path d={glass} fill="none" stroke="#bffff2" strokeWidth={5} opacity={0.75} /><path d="M420 316H650C740 316 790 220 880 212H1190" stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.55} /><path d="M1450 314H1590" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.45} /><path d="M900 676H1200" stroke="#d9fff8" strokeWidth={6} strokeLinecap="round" opacity={0.4} />
    </svg>
  );
};
