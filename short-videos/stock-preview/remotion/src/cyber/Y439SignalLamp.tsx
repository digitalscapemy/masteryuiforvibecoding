import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Siluet: lampu isyarat berbidai di anjung kapal, berkelip kepada kapal jauh yang membalas. */
const CODE = [[0.03, 0.035], [0.1, 0.09], [0.225, 0.035], [0.29, 0.035], [0.36, 0.1]], REP = CODE.map(([a, b]) => [a + 0.5, b]);
const sm = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
const on = (t: number, C: number[][]) => Math.max(0, ...C.map(([a, w]) => sm((t - a) / 0.008) * (1 - sm((t - a - w) / 0.01))));
const ST = (() => { const r = mulberry32(3); return Array.from({length: 130}, () => ({x: r() * W, y: r() * 560, s: 0.8 + r() * 1.9, p: r(), k: 1 + Math.floor(r() * 3)})); })();
export const Y439SignalLamp: React.FC = () => {
  const t = (useT() + 0.13) % 1, a = on(t, CODE), b = on(t, REP), LX = 520, LY = 520, FX = 1520, FY = 640, rk = 0.9 * wave(t, 2);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#0a1734'}}>
      <defs>
        <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#060d22" /><stop offset="0.6" stopColor="#12305c" /><stop offset="1" stopColor="#3c6f94" /></linearGradient>
        <linearGradient id="se" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1d4568" /><stop offset="1" stopColor="#050c1c" /></linearGradient>
        <linearGradient id="bm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffe9a0" stopOpacity="0.95" /><stop offset="0.4" stopColor="#ffdf82" stopOpacity="0.4" /><stop offset="1" stopColor="#ffdf82" stopOpacity="0.04" /></linearGradient>
        <radialGradient id="gl"><stop offset="0" stopColor="#fffbe6" /><stop offset="0.15" stopColor="#ffe48a" stopOpacity="0.9" /><stop offset="0.5" stopColor="#ffc94a" stopOpacity="0.25" /><stop offset="1" stopColor="#ffc94a" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={680} fill="url(#sk)" />{ST.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#dbe9ff" opacity={0.5 + 0.4 * wave(t, s.k, s.p)} />)}
      {[[260, 420, 1.4], [1180, 350, 1], [1700, 460, 1.3]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + 40 * wave(t, 1, i * 0.33)} ${y}) scale(${s} ${s * 0.7})`} d="M-260 20C-200 -20 -120 -10 -80 -30C-30 -60 60 -50 90 -20C140 -34 220 -10 260 20Z" fill="#0a1a3a" opacity={0.55} />)}
      <rect y={672} width={W} height={408} fill="url(#se)" /><path d="M0 672H1920" stroke="#7fb0cc" strokeWidth={3} opacity={0.5} />
      {/* kapal jauh */}
      <g transform={`translate(${FX} ${FY + 5 * wave(t, 2, 0.3)}) rotate(${0.8 * wave(t, 1)})`}><path d="M-230 -6H210L176 40H-196Z" fill="#040a18" /><path d="M-120 -6V-48H60V-6ZM-80 -48V-84H20V-48Z" fill="#040a18" /><path d="M-30 -84V-176M-54 -140H-6M-46 -118H-14M50 -48V-110" stroke="#040a18" strokeWidth={6} /><path d="M96 -6V-28H150L190 -36" stroke="#040a18" strokeWidth={13} fill="none" />{[-100, -76, -52, -28, -4, 20].map((x) => <rect key={x} x={x} y={-36} width={10} height={8} fill="#ffd98a" opacity={0.7} />)}<circle cx={-64} cy={-66} r={17 + 190 * b} fill="url(#gl)" opacity={b} /><circle cx={-64} cy={-66} r={6} fill="#fff3c4" opacity={0.25 + 0.75 * b} /></g>
      {/* sinar */}
      <path d={`M${LX + 90} ${LY - 112}L1980 ${FY - 330}V${FY + 170}L${LX + 90} ${LY + 112}Z`} fill="url(#bm)" opacity={a} />
      {/* pantulan air */}
      {Array.from({length: 26}, (_, i) => { const y = 700 + i * 14, w = 40 + i * 15; return <g key={i}><rect x={FX - 64 - w / 2 + 24 * wave(t, 3, i * 0.17)} y={y} width={w} height={5} rx={2.5} fill="#ffdf8a" opacity={(0.1 + 0.7 * b) * (1 - i / 28)} /><rect x={((i * 263) % 1500) + 260 + 40 * wave(t, 2, i * 0.29)} y={y + 6} width={90 + (i % 5) * 44} height={4} rx={2} fill="#9fd0e6" opacity={0.14 + 0.2 * a * (i < 12 ? 1 : 0)} /></g>; })}
      {[0, 1, 2].map((k) => { let d = `M-20 1100V${800 + k * 86}`; for (let x = -20; x <= 1960; x += 60) d += `L${x} ${(800 + k * 86 + 13 * Math.sin((x / 480) * Math.PI * 2 + (k % 2 ? 1 : -1) * Math.PI * 2 * 2 * t + k)).toFixed(1)}`; return <path key={k} d={d + 'V1100Z'} fill={['#123454', '#0b2340', '#06142a'][k]} opacity={0.75} />; })}
      {/* anjung kapal */}
      <g transform={`rotate(${rk} 300 1080)`}>
        <path d="M-60 850H880V884H-60Z" fill="#030813" /><path d="M-60 884H820L760 1140H-60Z" fill="#030813" /><path d="M-60 850H880" stroke="#5f9cc4" strokeWidth={4} opacity={0.6 + 0.4 * a} />
        {[60, 220, 380, 660, 820].map((x) => <path key={x} d={`M${x} 850V700`} stroke="#030813" strokeWidth={13} />)}<path d="M-60 700H400M640 700H880M-60 774H400M640 774H880" stroke="#030813" strokeWidth={11} />
        <path d="M-60 -40H150V330L110 380H-60Z" fill="#030813" /><path d="M150 -40V330L110 380" stroke="#5f9cc4" strokeWidth={4} fill="none" opacity={0.5} />{[0, 1].map((i) => <rect key={i} x={-20 + i * 74} y={210} width={56} height={76} rx={6} fill="#ffbf5e" opacity={0.75} />)}
        <path d={`M${LX} 850V${LY + 130}M${LX - 70} 850L${LX} 720L${LX + 70} 850`} stroke="#030813" strokeWidth={30} /><path d={`M${LX - 106} ${LY + 6}C${LX - 106} ${LY + 160} ${LX + 60} ${LY + 160} ${LX + 60} ${LY + 6}`} stroke="#030813" strokeWidth={24} fill="none" />
        <g transform={`translate(${LX} ${LY}) rotate(${3.5 + 1.5 * wave(t, 1, 0.2)})`}>
          <path d="M-190 -76C-226 -60 -226 60 -190 76L-60 124H64V-124H-60Z" fill="#030813" /><path d="M-190 -76L-60 -124H64" stroke="#7fb8dc" strokeWidth={5} fill="none" opacity={0.7} /><rect x={60} y={-134} width={32} height={268} rx={9} fill="#030813" /><path d="M92 -130V130" stroke="#ffdf8a" strokeWidth={5} opacity={0.2 + 0.8 * a} />
          {/* muka bidai dari sisi depan */}
          <ellipse cx={92} rx={36} ry={118} fill="#0b1526" stroke="#030813" strokeWidth={9} /><ellipse cx={92} rx={30} ry={108} fill="#fff6d0" opacity={a} />{[-80, -48, -16, 16, 48, 80].map((y) => { const w = Math.sqrt(Math.max(0, 1 - (y / 112) ** 2)) * 31; return <path key={y} d={`M${92 - w} ${y - 2 - 12 * (1 - a)}H${92 + w}V${y + 2 + 12 * (1 - a)}H${92 - w}Z`} fill="#050b18" />; })}
          <path d={`M-50 -120L-40 ${-190 + 34 * a}H-96`} stroke="#030813" strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" /><circle cx={-104} cy={-190 + 34 * a} r={15} fill="#c9502e" />
          <circle cx={96} r={300} fill="url(#gl)" opacity={0.8 * a} />
        </g>
      </g>
    </svg>
  );
};
