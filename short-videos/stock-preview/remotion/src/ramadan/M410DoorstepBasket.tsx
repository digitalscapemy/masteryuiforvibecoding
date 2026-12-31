import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Malam: bakul makanan ditinggalkan di depan pintu jiran; pintu terbuka dan cahaya hangat melimpah. */
const ss = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * c * (c * (c * 6 - 15) + 10); };
const R = mulberry32(17);
const BR = Array.from({length: 90}, () => ({x: Math.floor(R() * 26) * 76 + 10, y: Math.floor(R() * 24) * 34, o: 0.05 + R() * 0.12}));
const FF = Array.from({length: 14}, () => ({x: 90 + R() * 760, y: 420 + R() * 420, a: 30 + R() * 60, b: 20 + R() * 40, p: R(), k: 1 + Math.floor(R() * 2)}));
const DX = 1130, DW = 330, DT = 250, DB = 850;
const Plant: React.FC<{x: number; y: number; s: number; t: number; p: number}> = ({x, y, s, t, p}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-62, -40, -20, 0, 20, 42, 64].map((a, i) => <g key={a} transform={`rotate(${a + wave(t, 1, p + i * 0.08) * 3})`}><path d={`M0 0C-26 -70 -22 -150 0 -${200 - Math.abs(a) * 0.8}C22 -150 26 -70 0 0Z`} fill={i % 2 ? '#1f5a5c' : '#2b7568'} /><path d={`M0 0V-${180 - Math.abs(a) * 0.8}`} stroke="#5fa58a" strokeWidth={3} opacity={0.6} /></g>)}
    <path d="M-62 -14H62L46 92H-46Z" fill="#b0563c" /><path d="M10 -14H62L46 92H20Z" fill="#7d3530" /><rect x={-70} y={-30} width={140} height={26} rx={6} fill="#cf6f4a" />
  </g>
);
export const M410DoorstepBasket: React.FC = () => {
  const t = (useT() + 0.5) % 1, o = 0.12 + 0.88 * ss((t - 0.08) / 0.3) * (1 - ss((t - 0.68) / 0.27)), dw = DW * (1 - 0.8 * o), sk = 70 * o;
  const gl = 0.25 + 0.75 * o;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wa" x1="0" x2="1"><stop offset="0" stopColor="#141b3c" /><stop offset="0.6" stopColor="#26305c" /><stop offset="1" stopColor="#1b2348" /></linearGradient>
          <linearGradient id="in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb95a" /><stop offset="0.6" stopColor="#ffd98c" /><stop offset="1" stopColor="#ffefc0" /></linearGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffdf96" stopOpacity={0.85} /><stop offset="1" stopColor="#ffb95a" stopOpacity={0.05} /></linearGradient>
          <radialGradient id="ha" gradientUnits="userSpaceOnUse" cx={1295} cy={600} r={760}><stop offset="0" stopColor="#ffb95a" stopOpacity={0.6} /><stop offset="1" stopColor="#ffb95a" stopOpacity={0} /></radialGradient>
          <radialGradient id="lm"><stop offset="0" stopColor="#ffe6a8" stopOpacity={0.85} /><stop offset="1" stopColor="#ffb95a" stopOpacity={0} /></radialGradient>
          <linearGradient id="dr" x1="0" x2="1"><stop offset="0" stopColor="#1e7f7a" /><stop offset="1" stopColor="#0f4f57" /></linearGradient>
          <clipPath id="ap"><path d={`M${DX} ${DB}V${DT + 90}C${DX} ${DT} ${DX + 90} ${DT - 30} ${DX + DW / 2} ${DT - 90}C${DX + DW - 90} ${DT - 30} ${DX + DW} ${DT} ${DX + DW} ${DT + 90}V${DB}Z`} /></clipPath>
          <pattern id="wv" width={28} height={22} patternUnits="userSpaceOnUse"><rect width={28} height={22} fill="#a4662f" /><rect x={1} y={1} width={13} height={9} rx={3} fill="#e0a45a" /><rect x={15} y={12} width={13} height={9} rx={3} fill="#e0a45a" /><rect x={15} y={1} width={12} height={9} rx={3} fill="#c4843f" /><rect x={1} y={12} width={12} height={9} rx={3} fill="#c4843f" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#wa)" />
        {BR.map((b, i) => <rect key={i} x={b.x + (Math.round(b.y / 34) % 2) * 38} y={b.y} width={70} height={28} rx={3} fill="#5b6aa6" opacity={b.o} />)}
        {/* tingkap kiri */}
        <g transform="translate(1660 300)"><path d="M-80 250V60C-80 0 -30 -14 0 -50C30 -14 80 0 80 60V250Z" fill="#0c1230" stroke="#3a4680" strokeWidth={10} /><path d="M-66 244V62C-66 14 -26 -2 0 -30C26 -2 66 14 66 62V244Z" fill="#ffb95a" opacity={0.28 + 0.35 * o} /><path d="M0 -40V250M-80 90H80M-80 170H80" stroke="#3a4680" strokeWidth={8} /><rect x={-98} y={248} width={196} height={18} rx={4} fill="#3a4680" /></g>
        <rect width={W} height={H} fill="url(#ha)" opacity={gl * 0.9} />
        {/* lantai */}
        <path d={`M0 ${DB}H${W}V${H}H0Z`} fill="#10162f" /><path d={`M0 ${DB}H${W}`} stroke="#4a5894" strokeWidth={4} />
        <path d={`M${DX - 130} ${DB}H${DX + DW + 130}L${DX + DW + 170} ${DB + 58}H${DX - 170}Z`} fill="#3a4478" /><path d={`M${DX - 170} ${DB + 58}H${DX + DW + 170}V${DB + 92}H${DX - 170}Z`} fill="#232b56" />
        <path d={`M${DX + dw * 0.4} ${DB}H${DX + DW}L${DX + DW + 60 + 60 * o} ${H}H${DX - 60 - 480 * o}Z`} fill="url(#fl)" opacity={gl} />
        {/* bingkai + dalam */}
        <path d={`M${DX - 34} ${DB}V${DT + 80}C${DX - 34} ${DT - 26} ${DX + 80} ${DT - 60} ${DX + DW / 2} ${DT - 134}C${DX + DW - 80} ${DT - 60} ${DX + DW + 34} ${DT - 26} ${DX + DW + 34} ${DT + 80}V${DB}Z`} fill="#d99a4a" /><path d={`M${DX - 18} ${DB}V${DT + 84}C${DX - 18} ${DT - 14} ${DX + 84} ${DT - 46} ${DX + DW / 2} ${DT - 112}C${DX + DW - 84} ${DT - 46} ${DX + DW + 18} ${DT - 14} ${DX + DW + 18} ${DT + 84}V${DB}Z`} fill="#8b4f2a" />
        <g clipPath="url(#ap)">
          <rect x={DX} y={DT - 100} width={DW} height={DB} fill="url(#in)" />
          <path d={`M${DX} 720H${DX + DW}V${DB}H${DX}Z`} fill="#e69a4e" /><rect x={DX + 190} y={560} width={110} height={160} fill="#b9643a" /><rect x={DX + 204} y={576} width={82} height={60} fill="#8b4527" /><rect x={DX + 204} y={646} width={82} height={60} fill="#8b4527" />
          <path d={`M${DX + 245} 560C${DX + 220} 520 ${DX + 230} 500 ${DX + 245} 480C${DX + 262} 500 ${DX + 270} 520 ${DX + 245} 560Z`} fill="#2b7568" /><circle cx={DX + 236} cy={400} r={44} fill="#fff3cf" stroke="#c9772f" strokeWidth={8} />
          <path d={`M${DX + 236} 160V330`} stroke="#8b4f2a" strokeWidth={4} />
          {/* daun pintu berengsel kiri */}
          <g>
            <path d={`M${DX} ${DT - 100}L${DX + dw} ${DT - 100 + sk}V${DB + sk * 0.5}L${DX} ${DB}Z`} fill="url(#dr)" />
            {[0, 1].map((k) => [0, 1, 2].map((j) => { const f = (u: number, v: number) => `${DX + dw * u} ${DT + 20 + (DB - DT - 40) * v + sk * u * (1 - v * 0.5)}`; const u0 = 0.12 + k * 0.42, v0 = 0.06 + j * 0.32; return <g key={`${k}${j}`}><path d={`M${f(u0, v0)}L${f(u0 + 0.34, v0)}L${f(u0 + 0.34, v0 + 0.25)}L${f(u0, v0 + 0.25)}Z`} fill="#0f4f57" stroke="#4fb3a5" strokeWidth={4} /><path d={`M${f(u0 + 0.17, v0 + 0.04)}L${f(u0 + 0.28, v0 + 0.125)}L${f(u0 + 0.17, v0 + 0.21)}L${f(u0 + 0.06, v0 + 0.125)}Z`} fill="#e7b25a" /></g>; }))}
            <circle cx={DX + dw * 0.93} cy={600 + sk * 0.8} r={11} fill="#ffd98c" /><path d={`M${DX + dw} ${DT - 100 + sk}V${DB + sk * 0.5}`} stroke="#ffe7ad" strokeWidth={7} />
          </g>
        </g>
        {/* lampu dinding */}
        {[DX - 110, DX + DW + 110].map((x, i) => <g key={x}><circle cx={x} cy={440} r={150} fill="url(#lm)" opacity={0.5 + 0.08 * wave(t, 3, i * 0.3)} /><path d={`M${x} 380V360M${x - 26} 400L${x} 374L${x + 26} 400V466L${x} 490L${x - 26} 466Z`} fill="#ffe9b4" stroke="#7a4524" strokeWidth={7} strokeLinejoin="round" /><path d={`M${x - 26} 432H${x + 26}`} stroke="#7a4524" strokeWidth={5} /></g>)}
        <Plant x={1008} y={800} s={0.72} t={t} p={0} /><Plant x={1590} y={798} s={0.82} t={t} p={0.3} />
        {/* bakul */}
        <g transform="translate(1260 912)">
          <ellipse cy={26} rx={190} ry={22} fill="#060a1c" opacity={0.6} /><path d={`M-150 20L${-180 - 200 * o} 110H${40 - 160 * o}L150 24Z`} fill="#060a1c" opacity={0.35 * o} />
          <path d="M-138 -96C-130 -250 130 -250 138 -96" stroke="#8b5426" strokeWidth={18} fill="none" /><path d="M-138 -96C-130 -250 130 -250 138 -96" stroke="#e0a45a" strokeWidth={12} strokeDasharray="15 7" fill="none" />
          <g><rect x={-112} y={-206} width={52} height={120} rx={10} fill="#f4f1e6" /><rect x={-112} y={-160} width={52} height={36} fill="#3a8fb5" /><path d="M-108 -206L-86 -236L-64 -206Z" fill="#dfe6ea" />
            <ellipse cx={6} cy={-140} rx={72} ry={44} fill="#d98a3d" /><path d="M-44 -160l22 -14M-16 -172l22 -10M16 -174l20 2M42 -164l14 10" stroke="#ffd493" strokeWidth={8} strokeLinecap="round" />
            <circle cx={88} cy={-124} r={34} fill="#d8443a" /><path d="M88 -156q4 -16 16 -20" stroke="#5a3a1c" strokeWidth={5} fill="none" /><ellipse cx={110} cy={-168} rx={15} ry={7} fill="#6fae5a" transform="rotate(-24 110 -168)" /><circle cx={78} cy={-134} r={8} fill="#ff9d86" />
            <circle cx={42} cy={-108} r={30} fill="#f2a93b" /><circle cx={-46} cy={-104} r={26} fill="#8fbf4d" />{[[-6, -100], [12, -92], [-22, -92]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={17} ry={11} fill="#5a2a18" transform={`rotate(${i * 30} ${x} ${y})`} />)}</g>
          <path d="M-160 -100H160L128 24Q0 40 -128 24Z" fill="url(#wv)" /><path d="M60 -100H160L128 24Q100 30 80 31Z" fill="#4a240c" opacity={0.3} />
          <rect x={-170} y={-114} width={340} height={26} rx={13} fill="#c4843f" stroke="#8b5426" strokeWidth={3} /><path d="M-160 -101H160" stroke="#f3c27a" strokeWidth={7} strokeDasharray="18 9" strokeLinecap="round" />
          <path d={`M-60 -106C-20 -92 40 -92 84 -106L${96 + wave(t, 2) * 5} -34L${66 + wave(t, 2) * 5} -52L${30 + wave(t, 2, 0.1) * 5} -18L${-6 + wave(t, 2, 0.2) * 5} -48L${-44 + wave(t, 2, 0.3) * 5} -28Z`} fill="#e3594c" /><path d="M-30 -92L-22 -44M10 -90L12 -44M50 -94L50 -44" stroke="#fff0d6" strokeWidth={5} opacity={0.8} />
          <path d="M-138 -88L-108 22" stroke="#ffe7ad" strokeWidth={6} opacity={0.5 * o} />
        </g>
        {FF.map((f, i) => { const x = f.x + wave(t, f.k, f.p) * f.a, y = f.y + wave(t, f.k, f.p + 0.25) * f.b, g = 0.5 + 0.5 * wave(t, 3, f.p); return <g key={i} opacity={g}><circle cx={x} cy={y} r={16} fill="url(#lm)" /><circle cx={x} cy={y} r={3.5} fill="#fff3c0" /></g>; })}
        <path d={`M0 0H${W}V60Q1500 120 960 84Q420 60 0 130Z`} fill="#0a0f26" opacity={0.55} />
      </svg>
    </AbsoluteFill>
  );
};
