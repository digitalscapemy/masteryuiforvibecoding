import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Sifer scytale: rod marmar berputar, reben kulit bertanda berlilit; tanda sejajar menyala bila berada di garis baca. */
const X0 = 330, X1 = 1590, CY = 500, R = 118, NW = 11, PW = (X1 - X0 - 120) / NW, r0 = mulberry32(6);
const MK = Array.from({length: NW * 8 + 16}, () => Math.floor(r0() * 6));
const VEIN = Array.from({length: 24}, () => ({x: X0 - 80 + r0() * (X1 - X0 + 100), a: r0() * TAU, l: 60 + r0() * 160, w: 1.5 + r0() * 4}));
const mark = (k: number) => [<circle key="0" r={9} />, <path key="1" d="M0 -13V13" />, <path key="2" d="M-11 0H11M0 -11V11" />, <path key="3" d="M-11 -7H11M-11 7H11" />, <path key="4" d="M-11 9L0 -11L11 9" fill="none" />, <circle key="5" r={9} fill="none" />][k];
export const Y482ScytaleRod: React.FC = () => {
  const t = useT(), rot = TAU * 2 * t;
  // jalur reben: lilitan heliks; u = lilitan pecahan
  const pt = (u: number, e: number) => { const a = u * TAU + rot, x = X0 + 60 + (u + e) * PW + 30; return {x, y: CY - R * 1.03 * Math.cos(a), z: Math.sin(a)}; };
  const seg = 24, strip = (front: boolean) => { const o: React.ReactNode[] = []; for (let s = -seg * 3; s < seg * (NW + 3); s++) { const u0 = s / seg - ((rot / TAU) % 1), u1 = u0 + 1 / seg + 0.002; if (u0 < 0 || u1 > NW - 0.02) continue; const a = pt(u0, 0), b = pt(u1, 0), z = (a.z + b.z) / 2; if (front ? z < -0.02 : z >= -0.02) continue; const c = pt(u1, 0.8), d = pt(u0, 0.8), li = 0.5 + 0.5 * Math.cos(Math.asin(Math.max(-1, Math.min(1, (a.y - CY) / R / 1.03))) + 0.5); o.push(<path key={s} d={`M${a.x.toFixed(1)} ${a.y.toFixed(1)}L${b.x.toFixed(1)} ${b.y.toFixed(1)}L${c.x.toFixed(1)} ${c.y.toFixed(1)}L${d.x.toFixed(1)} ${d.y.toFixed(1)}Z`} fill={front ? `rgb(${Math.round(110 + 115 * li)},${Math.round(62 + 96 * li)},${Math.round(30 + 72 * li)})` : '#4a2a16'} stroke={front ? `rgb(${Math.round(110 + 115 * li)},${Math.round(62 + 96 * li)},${Math.round(30 + 72 * li)})` : '#4a2a16'} strokeWidth={1} />); } return o; };
  const marks: React.ReactNode[] = []; for (let m = -16; m < NW * 8 + 16; m++) { const u = (m + 0.5) / 8 - ((rot / TAU) % 1); if (u < 0.05 || u > NW - 0.1) continue; const p = pt(u, 0.4), c = Math.sqrt(Math.max(0, 1 - ((p.y - CY) / (R * 1.03)) ** 2)); if (p.z < 0.12) continue; const glow = Math.exp(-(((p.y - CY + 4) / 20) ** 2)); marks.push(<g key={m} transform={`translate(${p.x} ${p.y}) scale(1 ${c})`}>{glow > 0.05 && <circle r={46} fill="url(#gl)" opacity={glow} />}<g fill={glow > 0.4 ? '#fff3c0' : '#2b2f6e'} stroke={glow > 0.4 ? '#fff3c0' : '#2b2f6e'} strokeWidth={6} strokeLinecap="round" opacity={0.5 + 0.5 * p.z}>{mark(MK[((m % 8) + 8) % 8])}</g></g>); }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#3a3f7a'}}>
      <defs>
        <linearGradient id="wl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6a72b8" /><stop offset="0.5" stopColor="#3f4688" /><stop offset="1" stopColor="#1c1f4a" /></linearGradient><radialGradient id="sp" cx="0.4" cy="0.25" r="0.7"><stop offset="0" stopColor="#ffe9c0" stopOpacity="0.5" /><stop offset="1" stopColor="#ffe9c0" stopOpacity="0" /></radialGradient>
        <linearGradient id="mb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9c4cc" /><stop offset="0.28" stopColor="#ffffff" /><stop offset="0.6" stopColor="#dcd6de" /><stop offset="1" stopColor="#6f6a82" /></linearGradient><linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a87a22" /><stop offset="0.3" stopColor="#fff0b0" /><stop offset="0.6" stopColor="#d0a040" /><stop offset="1" stopColor="#5a3c0c" /></linearGradient>
        <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e6dccb" /><stop offset="1" stopColor="#8f836f" /></linearGradient><radialGradient id="gl"><stop offset="0" stopColor="#ffcf6a" stopOpacity="0.95" /><stop offset="1" stopColor="#ff9a2a" stopOpacity="0" /></radialGradient><clipPath id="rc"><rect x={X0 - 90} y={CY - R} width={X1 - X0 + 180} height={2 * R} /></clipPath><radialGradient id="sh"><stop offset="0" stopColor="#1c1408" stopOpacity="0.65" /><stop offset="1" stopColor="#1c1408" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#wl)" /><rect width={W} height={H} fill="url(#sp)" />
      {[90, 1690].map((x) => <g key={x} opacity={0.4}><rect x={x} y={-10} width={140} height={780} fill="#8f96d0" />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={x + 12 + i * 26} y={-10} width={10} height={780} fill="#3a3f7a" opacity={0.6} />)}</g>)}
      <path d="M0 760H1920V1080H0Z" fill="url(#tb)" /><path d="M0 760H1920V776H0Z" fill="#fff6e0" />{Array.from({length: 26}, (_, i) => <path key={i} d={`M${(i * 173) % 1920} ${800 + (i * 59) % 250}l${30 + (i % 5) * 16} ${-6 + (i % 3) * 6}l${26} ${9}`} stroke="#7a6e5a" strokeWidth={2.5} fill="none" opacity={0.4} />)}
      <ellipse cx={960} cy={850} rx={820} ry={54} fill="url(#sh)" />
      {/* pendakap */}
      {[X0 - 30, X1 + 30].map((x) => <g key={x}><path d={`M${x - 70} 850C${x - 60} 740 ${x - 30} 700 ${x - 26} ${CY + 60}H${x + 26}C${x + 30} 700 ${x + 60} 740 ${x + 70} 850Z`} fill="url(#gd)" stroke="#4a3008" strokeWidth={4} /><path d={`M${x - 88} 846h176v26h-176Z`} fill="url(#gd)" /><path d={`M${x - 80} ${CY - 20}A80 80 0 0 0 ${x + 80} ${CY - 20}`} stroke="url(#gd)" strokeWidth={30} fill="none" /></g>)}
      <g>{strip(false)}</g>
      {/* rod */}
      <rect x={X0 - 90} y={CY - R} width={X1 - X0 + 180} height={2 * R} rx={26} fill="url(#mb)" /><g clipPath="url(#rc)">{VEIN.map((v, i) => { const a = v.a + rot, z = Math.sin(a), y = CY - R * Math.cos(a); return z > 0 && <path key={i} d={`M${v.x} ${y}q${v.l * 0.3} ${22 * z} ${v.l * 0.6} ${4 * z}t${v.l * 0.4} ${14 * z}`} stroke="#8f88a8" strokeWidth={v.w * z + 0.5} fill="none" opacity={0.6 * z} />; })}</g>
      {strip(true)}{marks}
      {/* garis baca */}
      <path d={`M${X0 + 20} ${CY - 34}H${X1 - 10}M${X0 + 20} ${CY + 30}H${X1 - 10}`} stroke="#ffd98a" strokeWidth={3.5} strokeDasharray="16 12" opacity={0.75} />
      {[-1, 1].map((s) => { const x = s < 0 ? X0 - 104 : X1 + 104; return <g key={s}><rect x={x - 26} y={CY - R - 16} width={52} height={2 * R + 32} rx={14} fill="url(#gd)" stroke="#4a3008" strokeWidth={4} />{Array.from({length: 10}, (_, i) => { const a = (i / 10) * TAU + rot, z = Math.sin(a); return z > 0 && <ellipse key={i} cx={x} cy={CY - (R + 6) * Math.cos(a)} rx={12} ry={10 * z} fill="#7a5414" />; })}<circle cx={x + s * 46} cy={CY} r={36} fill="url(#gd)" stroke="#4a3008" strokeWidth={4} /></g>; })}
      {/* hujung reben terjuntai */}
      <path d={`M${X1 - 60} ${CY + 90}C${X1 - 20 + 12 * wave(t, 2)} 690 ${X1 - 120} 760 ${X1 - 40 + 8 * wave(t, 2, 0.2)} 880C${X1} 930 ${X1 - 90} 960 ${X1 - 150} 940`} stroke="#6a3c1c" strokeWidth={64} fill="none" /><path d={`M${X1 - 60} ${CY + 90}C${X1 - 20 + 12 * wave(t, 2)} 690 ${X1 - 120} 760 ${X1 - 40 + 8 * wave(t, 2, 0.2)} 880C${X1} 930 ${X1 - 90} 960 ${X1 - 150} 940`} stroke="#c98a52" strokeWidth={54} fill="none" />
    </svg>
  );
};
