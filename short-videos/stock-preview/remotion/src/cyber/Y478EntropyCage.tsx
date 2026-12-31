import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Vintaj: sangkar bebola loyang berputar atas alas kayu; bebola kaca berguling di dasar mengikut putaran. */
const CX = 1210, CY = 480, R = 300, COL = ['#c9402e', '#2f6b54', '#e0a83a', '#33548a', '#f2e6cc', '#7a3f6a'], sm = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
/** Bebola: orbit tertutup di separuh bawah sfera, 1–3 kitaran, naik ikut dinding lalu jatuh. */
const BL = (() => { const r = mulberry32(26); return Array.from({length: 27}, (_, i) => ({p: r(), k: 1 + Math.floor(r() * 3), a: 0.1 + r() * 0.75, q: 0.55 + r() * 0.36, z: -0.6 + r() * 1.2, h: 0.2 + r() * 0.7, c: i % 6})); })();
const GRN = (() => { const r = mulberry32(3); return Array.from({length: 46}, () => ({y: r() * H, a: 6 + r() * 16, p: r() * 6, o: 0.08 + r() * 0.16})); })();
export const Y478EntropyCage: React.FC = () => {
  const t = useT(), S = BL.map((b, i) => { const e = (t * b.k * 2 + b.p) % 1, up = e < 0.55 ? sm(e / 0.55) : 1 - sm((e - 0.55) / 0.45), an = 2.2 - 1.9 * up * b.a * 1.4 - 0.5 * b.q, rr = R * b.q * (1 - 0.32 * Math.sin(Math.PI * Math.max(0, (e - 0.55) / 0.45)) * b.h) * 0.94; return {x: CX + rr * Math.cos(an) * Math.sqrt(1 - b.z * b.z * 0.5), y: CY + rr * Math.sin(an) * 0.93, z: b.z, c: b.c, r: 33 + 8 * b.z, i, sp: 360 * b.k * 2 * t + b.p * 360}; }).sort((a, b) => a.z - b.z);
  const mer = (front: boolean) => Array.from({length: 14}, (_, i) => { const a = TAU * (i / 14 + t * 2), x = R * Math.cos(a), z = Math.sin(a); return (front ? z >= 0 : z < 0) && <g key={i}><path d={`M${CX} ${CY - R}C${CX + x * 1.33} ${CY - R * 0.62} ${CX + x * 1.33} ${CY + R * 0.62} ${CX} ${CY + R}`} stroke={front ? '#7a5414' : '#5a3f14'} strokeWidth={front ? 12 : 8} fill="none" opacity={front ? 1 : 0.7} />{front && <path d={`M${CX - 3} ${CY - R}C${CX + x * 1.33 - 3} ${CY - R * 0.62} ${CX + x * 1.33 - 3} ${CY + R * 0.62} ${CX - 3} ${CY + R}`} stroke="#ffe39a" strokeWidth={4.5} fill="none" />}</g>; });
  const crank = TAU * 2 * t;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#2f4a3e'}}>
      <defs>
        <linearGradient id="wl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4f7a66" /><stop offset="1" stopColor="#1f362c" /></linearGradient><linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8683a" /><stop offset="1" stopColor="#5a3018" /></linearGradient>
        <linearGradient id="br" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6a4710" /><stop offset="0.3" stopColor="#fff0b0" /><stop offset="0.55" stopColor="#d0a040" /><stop offset="1" stopColor="#6a4710" /></linearGradient>
        {COL.map((c, i) => <radialGradient key={i} id={`b${i}`} cx="0.35" cy="0.28" r="0.85"><stop offset="0" stopColor="#fff" /><stop offset="0.25" stopColor={c} /><stop offset="1" stopColor="#1a120c" /></radialGradient>)}
        <radialGradient id="lt" cx="0.62" cy="0.35" r="0.7"><stop offset="0" stopColor="#ffeeb8" stopOpacity="0.42" /><stop offset="1" stopColor="#ffeeb8" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#wl)" />{Array.from({length: 17}, (_, i) => Array.from({length: 7}, (_, k) => <path key={`${i}${k}`} transform={`translate(${i * 120 + (k % 2) * 60} ${k * 130 + 20})`} d="M0 -34C14 -12 14 12 0 34C-14 12 -14 -12 0 -34ZM-34 0C-12 -10 12 -10 34 0C12 10 -12 10 -34 0Z" fill="#8fbf9f" opacity={0.1} />))}
      <rect width={W} height={H} fill="url(#lt)" /><rect y={890} width={W} height={190} fill="url(#wd)" /><rect y={882} width={W} height={14} fill="#d9975a" />{GRN.map((g, i) => <path key={i} d={`M0 ${900 + (g.y / H) * 180}C500 ${900 + (g.y / H) * 180 + g.a * Math.sin(g.p)} 1300 ${900 + (g.y / H) * 180 - g.a} 1920 ${900 + (g.y / H) * 180}`} stroke="#2f1609" strokeWidth={2.6} fill="none" opacity={g.o * 2} />)}
      <ellipse cx={CX} cy={932} rx={480} ry={34} fill="#140a04" opacity={0.55} />
      {/* rangka */}
      <path d={`M${CX - 390} 900H${CX + 390}L${CX + 420} 950H${CX - 420}Z`} fill="#4a2412" /><rect x={CX - 390} y={868} width={780} height={40} rx={10} fill="#8a4f28" /><path d={`M${CX - 380} 876H${CX + 380}`} stroke="#d9975a" strokeWidth={6} />
      {[-1, 1].map((s) => <g key={s}><path d={`M${CX + s * 356} 870V${CY}`} stroke="#6a4710" strokeWidth={34} strokeLinecap="round" /><path d={`M${CX + s * 356} 870V${CY}`} stroke="url(#br)" strokeWidth={26} /><path d={`M${CX + s * 356 - 6} 866V${CY}`} stroke="#fff0b0" strokeWidth={6} opacity={0.7} /><circle cx={CX + s * 356} cy={CY} r={34} fill="url(#br)" stroke="#5a3a0c" strokeWidth={5} /><path d={`M${CX + s * 356 - 46} 868h92l-16 -40h-60Z`} fill="url(#br)" /></g>)}
      <path d={`M${CX - 356} ${CY}H${CX + 356}`} stroke="#6a4710" strokeWidth={16} />
      {/* sangkar belakang */}
      <circle cx={CX} cy={CY} r={R} fill="#13201a" opacity={0.35} />
      <g transform={`rotate(90 ${CX} ${CY})`}>{mer(false)}</g>
      {S.map((b) => <g key={b.i}><circle cx={b.x + 5} cy={b.y + 8} r={b.r} fill="#0c0806" opacity={0.4} /><circle cx={b.x} cy={b.y} r={b.r} fill={`url(#b${b.c})`} /><g transform={`translate(${b.x} ${b.y}) rotate(${b.sp})`}><path d={`M${-b.r * 0.62} ${b.r * 0.2}A${b.r * 0.66} ${b.r * 0.66} 0 0 0 ${b.r * 0.62} ${b.r * 0.2}`} stroke="#fff" strokeOpacity={0.6} strokeWidth={5} fill="none" /><circle cy={-b.r * 0.34} r={b.r * 0.2} fill="#fff" opacity={0.65} /></g></g>)}
      <g transform={`rotate(90 ${CX} ${CY})`}>{mer(true)}</g>
      {[-0.62, 0, 0.62].map((q) => { const h = R * Math.sqrt(1 - q * q); return <g key={q}><ellipse cx={CX + R * q} cy={CY} rx={h * 0.13} ry={h} fill="none" stroke="#7a5414" strokeWidth={13} /><ellipse cx={CX + R * q - 2} cy={CY} rx={h * 0.13} ry={h} fill="none" stroke="#ffe39a" strokeWidth={5} /></g>; })}
      {/* engkol */}
      <g transform={`translate(${CX + 410} ${CY})`}><path d="M-54 0H10" stroke="url(#br)" strokeWidth={22} /><path d={`M8 0L${8 + 26 * Math.cos(crank)} ${118 * Math.sin(crank)}`} stroke="#7a5414" strokeWidth={24} strokeLinecap="round" /><path d={`M6 0L${6 + 26 * Math.cos(crank)} ${118 * Math.sin(crank)}`} stroke="#ffe39a" strokeWidth={9} strokeLinecap="round" /><g transform={`translate(${8 + 26 * Math.cos(crank)} ${118 * Math.sin(crank)})`}><rect x={-6} y={-24} width={92} height={48} rx={22} fill="#7a2418" /><rect x={2} y={-17} width={70} height={11} rx={5} fill="#e07a5a" /></g><circle r={22} fill="url(#br)" /></g>
      {/* dulang bebola di meja */}
      <g transform="translate(470 930)"><ellipse cy={22} rx={250} ry={30} fill="#140a04" opacity={0.5} /><path d="M-230 -26H230L200 26H-200Z" fill="#7a4420" /><ellipse cy={-26} rx={230} ry={24} fill="#3a1c0c" />{[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${-148 + i * 74} ${-46 + (i % 2) * 5 + 3 * wave(t, 2, i * 0.2)})`}><circle r={35} fill={`url(#b${(i * 2 + 1) % 6})`} /><circle cx={-10} cy={-12} r={7} fill="#fff" opacity={0.85} /></g>)}<path d="M-230 -26A230 24 0 0 0 230 -26L200 26H-200Z" fill="#8a5028" /><path d="M-222 -18A222 22 0 0 0 222 -18" stroke="#d9975a" strokeWidth={5} fill="none" /></g>
    </svg>
  );
};
