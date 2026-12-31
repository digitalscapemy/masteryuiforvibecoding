import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Pop art: loceng penggera kebakaran berdering, sinar dan titik halftone. */
const CX = 640, CY = 545;
export const Y410FireBell: React.FC = () => {
  const t = useT(), ring = wave(t, 40), on = 1, j = 7 * wave(t, 40, 0.1) * on;
  const rays = 14;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#ffd21f'}}>
      <defs>
        <clipPath id="face"><circle cx={CX} cy={CY} r={292} /></clipPath>
      </defs>
      {/* sinar berpusing satu segmen */}
      <g transform={`translate(${CX} ${CY}) rotate(${(360 / rays) * 2 * t})`}>{Array.from({length: rays}, (_, i) => { const a = (i / rays) * TAU, b = ((i + 0.5) / rays) * TAU; return <path key={i} d={`M0 0L${2200 * Math.cos(a)} ${2200 * Math.sin(a)}L${2200 * Math.cos(b)} ${2200 * Math.sin(b)}Z`} fill="#ffb300" />; })}</g>
      {/* halftone kanan */}
      {Array.from({length: 24}, (_, i) => Array.from({length: 23}, (_, k) => { const x = 1080 + i * 38 + (k % 2) * 19, y = 10 + k * 48, q = Math.max(0, (i - 5) / 19), r = q * 17 * (1 + 0.2 * wave(t, 2, -i * 0.06)); return r > 1 && <circle key={`${i}-${k}`} cx={x} cy={y} r={r} fill="#e8352b" />; }))}
      {/* gelang bunyi */}
      {[0, 1, 2].map((i) => { const e = (t * 10 + i / 3) % 1, R = 360 + e * 300; return <g key={i} opacity={1 - e}>{[-32, 148].map((s) => [0, 1].map((k) => { const a0 = ((s + k * 0) * Math.PI) / 180, a1 = ((s + 64) * Math.PI) / 180; return k ? null : <path key={s} d={`M${CX + R * Math.cos(a0)} ${CY + R * Math.sin(a0)}A${R} ${R} 0 0 1 ${CX + R * Math.cos(a1)} ${CY + R * Math.sin(a1)}`} stroke="#141414" strokeWidth={22 * (1 - e * 0.6)} fill="none" strokeLinecap="round" />; }))}</g>; })}
      <g transform={`translate(${j} ${-j * 0.5}) rotate(${j * 0.22} ${CX} ${CY})`}>
        {/* kotak pemukul */}
        <g transform="translate(18 20)"><circle cx={CX} cy={CY} r={318} fill="#141414" /><rect x={CX - 120} y={CY + 280} width={240} height={190} rx={22} fill="#141414" /></g>
        <rect x={CX - 120} y={CY + 280} width={240} height={190} rx={22} fill="#1b6fd8" stroke="#141414" strokeWidth={14} /><path d={`M${CX - 90} ${CY + 330}V${CY + 440}`} stroke="#8fc4ff" strokeWidth={14} strokeLinecap="round" />
        {[-50, 0, 50].map((x) => <path key={x} d={`M${CX + x + 12} ${CY + 372}V${CY + 436}`} stroke="#141414" strokeWidth={11} strokeLinecap="round" />)}
        <circle cx={CX} cy={CY} r={312} fill="#e8352b" stroke="#141414" strokeWidth={16} />
        <g clipPath="url(#face)">{Array.from({length: 17}, (_, i) => Array.from({length: 17}, (_, k) => { const x = CX - 300 + i * 37 + (k % 2) * 18, y = CY - 300 + k * 36, d = (x - CX + y - CY) / 420; return d > 0 && <circle key={i * 20 + k} cx={x} cy={y} r={Math.min(17, d * 15)} fill="#9c1210" />; }))}</g>
        <path d={`M${CX - 236} ${CY - 60}A244 244 0 0 1 ${CX - 60} ${CY - 236}`} stroke="#fff" strokeWidth={34} strokeLinecap="round" fill="none" /><circle cx={CX - 238} cy={CY + 8} r={17} fill="#fff" />
        <circle cx={CX} cy={CY} r={214} stroke="#141414" strokeWidth={10} fill="none" /><circle cx={CX} cy={CY} r={72} fill="#ffd21f" stroke="#141414" strokeWidth={14} /><circle cx={CX} cy={CY} r={30} fill="#141414" /><path d={`M${CX - 14} ${CY - 12}L${CX + 14} ${CY + 12}`} stroke="#ffd21f" strokeWidth={9} strokeLinecap="round" />
      </g>
      {/* pemukul */}
      <g transform={`rotate(${-5 + 5 * ring} ${CX + 90} ${CY + 420})`}>
        <path d={`M${CX + 90} ${CY + 420}C${CX + 300} ${CY + 420} ${CX + 366} ${CY + 330} ${CX + 366} ${CY + 210}`} stroke="#141414" strokeWidth={36} fill="none" strokeLinecap="round" /><path d={`M${CX + 90} ${CY + 420}C${CX + 300} ${CY + 420} ${CX + 366} ${CY + 330} ${CX + 366} ${CY + 210}`} stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" />
        <circle cx={CX + 362} cy={CY + 176} r={50} fill="#fff" stroke="#141414" strokeWidth={14} /><path d={`M${CX + 336} ${CY + 172}A28 28 0 0 1 ${CX + 356} ${CY + 148}`} stroke="#1b6fd8" strokeWidth={11} fill="none" strokeLinecap="round" />
      </g>
      {/* letupan hentaman */}
      <g transform={`translate(${CX + 322} ${CY + 120}) rotate(${-12 + 30 * Math.floor((t * 20) % 2)}) scale(${0.8 + 0.3 * Math.max(0, -ring)})`}><path d={'M' + Array.from({length: 20}, (_, i) => { const r = i % 2 ? 44 : 104, a = (i / 20) * TAU; return `${r * Math.cos(a)} ${r * Math.sin(a)}`; }).join('L') + 'Z'} fill="#fff" stroke="#141414" strokeWidth={11} strokeLinejoin="round" opacity={ring < 0.2 ? 1 : 0} /></g>
      {/* kilat kecil */}
      {[[170, 190, -20], [1060, 180, 24], [150, 900, 200], [1010, 930, 150]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + 8 * wave(t, 10, i * 0.25)}) scale(${1 + 0.12 * wave(t, 10, i * 0.25)})`}><path d="M16 -82L-44 12H-8L-18 82L46 -22H8Z" fill="#fff" stroke="#141414" strokeWidth={11} strokeLinejoin="round" /></g>)}
    </svg>
  );
};
