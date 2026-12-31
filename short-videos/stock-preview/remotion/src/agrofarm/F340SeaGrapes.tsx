import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro 3D berkilat: tangkai anggur laut (caulerpa) dengan bebola jed berdenyut; buih melekat lalu terlepas naik. */
const r = mulberry32(57);
type Str = {x: number; y: number; h: number; lean: number; s: number; z: number; ph: number};
const STEM: Str[] = [{x: 1010, y: 1120, h: 640, lean: -110, s: 0.62, z: 0, ph: 0.1}, {x: 1330, y: 1120, h: 820, lean: 60, s: 0.66, z: 0, ph: 0.5}, {x: 1700, y: 1130, h: 700, lean: 130, s: 0.64, z: 0, ph: 0.8}, {x: 1540, y: 1160, h: 960, lean: -70, s: 1, z: 1, ph: 0.3}, {x: 1130, y: 1170, h: 860, lean: 40, s: 0.95, z: 1, ph: 0.65}, {x: 1850, y: 1180, h: 760, lean: 60, s: 1.02, z: 1, ph: 0.05}, {x: 780, y: 1180, h: 480, lean: -90, s: 0.86, z: 1, ph: 0.9}];
const BEAD = STEM.map((s) => Array.from({length: Math.round(s.h / (17 * s.s))}, (_, i) => ({u: 0.05 + 0.95 * (i / Math.round(s.h / (17 * s.s))), a: i * 2.399, k: 0.86 + r() * 0.3, ph: r()})));
export const F340SeaGrapes: React.FC = () => {
  const t = useT();
  const stem = (s: Str, si: number) => {
    const at = (u: number): [number, number] => { const sw = (Math.sin(TAU * (t - u * 0.35 + s.ph)) * 44 + Math.sin(TAU * (2 * t - u * 0.8 + s.ph)) * 12) * u * u; return [s.x + s.lean * u * u + sw, s.y - s.h * u]; };
    const bs = BEAD[si].map((b) => { const p = at(b.u), z = Math.sin(b.a), R = (b.u > 0.93 ? 24 : 31) * s.s * b.k * (0.76 + 0.24 * z) * (1 + 0.075 * Math.sin(TAU * (3 * t - b.u * 1.6 + s.ph))), off = 44 * s.s * (1 - 0.3 * b.u); return {x: p[0] + Math.cos(b.a) * off, y: p[1] + z * 9 * s.s, z, R, p, b}; }).sort((m, n) => m.z - n.z);
    const f = s.z ? 'url(#jd)' : 'url(#jf)';
    return <g key={si}>
      <path d={`M${Array.from({length: 21}, (_, i) => at(i / 21).map((n) => n.toFixed(1)).join(' ')).join('L')}`} stroke={s.z ? '#2f7a4a' : '#2a6f68'} strokeWidth={15 * s.s} fill="none" strokeLinecap="round" />
      {bs.map((q, i) => <g key={i}>
        <path d={`M${q.p[0]} ${q.p[1] + 8}L${q.x} ${q.y}`} stroke={s.z ? '#3f8f56' : '#2f7f74'} strokeWidth={8 * s.s} />
        <circle cx={q.x} cy={q.y} r={q.R} fill={f} />{s.z === 1 && <><circle cx={q.x} cy={q.y} r={q.R * 0.96} fill="none" stroke="#eaffc0" strokeWidth={1.8} opacity={0.4} /><ellipse cx={q.x - q.R * 0.32} cy={q.y - q.R * 0.42} rx={q.R * 0.27} ry={q.R * 0.16} fill="#fff" opacity={0.95} transform={`rotate(-32 ${q.x - q.R * 0.32} ${q.y - q.R * 0.42})`} /><path d={`M${q.x + q.R * 0.1} ${q.y + q.R * 0.7}A${q.R * 0.7} ${q.R * 0.7} 0 0 0 ${q.x + q.R * 0.7} ${q.y + q.R * 0.12}`} stroke="#f4ffc4" strokeWidth={q.R * 0.11} strokeLinecap="round" fill="none" opacity={0.75} /></>}
        {/* buih fotosintesis: membesar pada bebola, kemudian terlepas */}
        {s.z === 1 && i % 5 === 2 && (() => { const v = (t * 2 + q.b.ph) % 1, g = Math.min(1, v / 0.45), up = Math.max(0, (v - 0.45) / 0.55), R = 9 * g * s.s * (1 + up * 0.5); return <g transform={`translate(${q.x + q.R * 0.4 + Math.sin(up * 12 + i) * 9 * up} ${q.y - q.R * 0.8 - up * up * 560})`} opacity={Math.min(1, (1 - v) * 7)}><circle r={R} fill="url(#bb)" /><circle cx={-R * 0.32} cy={-R * 0.34} r={R * 0.26} fill="#fff" /></g>; })()}
      </g>)}
    </g>;
  };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#063b40'}}>
      <defs>
        <radialGradient id="bg" cx="0.28" cy="0.16" r="1.15"><stop offset="0" stopColor="#d9fbe0" /><stop offset="0.22" stopColor="#7fdcc3" /><stop offset="0.55" stopColor="#1f8f8b" /><stop offset="1" stopColor="#053338" /></radialGradient>
        <radialGradient id="jd" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor="#f2ffc2" /><stop offset="0.28" stopColor="#a6e35c" /><stop offset="0.68" stopColor="#3f9f3e" /><stop offset="0.9" stopColor="#176a35" /><stop offset="1" stopColor="#66c052" /></radialGradient>
        <radialGradient id="jf" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor="#c9f5c4" /><stop offset="0.5" stopColor="#5cbd95" /><stop offset="1" stopColor="#1f776f" /></radialGradient>
        <radialGradient id="bb" cx="0.4" cy="0.35" r="0.65"><stop offset="0" stopColor="#fff" stopOpacity="0.15" /><stop offset="0.75" stopColor="#dffff4" stopOpacity="0.35" /><stop offset="1" stopColor="#ffffff" stopOpacity="0.95" /></radialGradient>
        <linearGradient id="ry" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6ffe0" stopOpacity="0.55" /><stop offset="1" stopColor="#f6ffe0" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {[0, 1, 2, 3, 4, 5].map((i) => { const d = wave(t, 1, i * 0.19) * 46; return <path key={i} d={`M${220 + i * 130} -20L${40 + i * 330 + d} 1100H${190 + i * 340 + d}L${320 + i * 130} -20Z`} fill="url(#ry)" opacity={0.3 + 0.2 * wave(t, 1 + (i % 2), i * 0.31)} />; })}
      {Array.from({length: 20}, (_, i) => <circle key={i} cx={(i * 433) % 1920 + wave(t, 1, i * 0.2) * 26} cy={(i * 277) % 1080 + wave(t, 1, i * 0.37) * 22} r={26 + (i * 31) % 70} fill="#eafff0" opacity={0.05 + (i % 3) * 0.02} />)}
      {STEM.map((s, i) => (s.z ? null : stem(s, i)))}
      {STEM.map((s, i) => (s.z ? stem(s, i) : null))}
      <path d="M520 1080C760 1000 1100 1040 1400 1020C1640 1004 1800 1030 1920 1000V1080Z" fill="#0b4a3f" />
    </svg>
  );
};
void H;
