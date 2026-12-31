import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Plat 96 telaga: pipet berbilang turun lajur demi lajur, telaga terisi dan menyala, kemudian cahaya bacaan mengosongkan warna. */
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const NC = 12, NR = 8, S = 82;
// unjuran serong: x ke kanan sedikit turun, y ke kiri bawah
const P = (x: number, y: number, z = 0): [number, number] => [640 + x * 0.96 - y * 0.42, 380 + x * 0.16 + y * 0.56 - z];
const L = (...a: [number, number, number][]) => a.map((q) => P(...q).map((v) => v.toFixed(1)).join(' ')).join('L');
const PW = NC * S + 60, PH = NR * S + 60, T0 = 0.76 / NC;
const col = (c: number, r: number) => { const h = 168 + (c * 8.6) + 16 * Math.sin(r * 0.9 + c * 0.5), l = 46 + 8 * Math.sin(r * 1.7 + c); return [h, l]; };

export const F386WellPlate: React.FC = () => {
  const t = useT();
  const step = Math.min(NC - 1, Math.floor(t / T0)), u = t < 0.76 ? (t - step * T0) / T0 : 1;
  // kedudukan lajur (gerak licin antara lajur) dan pulang ke mula
  const cx = t < 0.76 ? (step === 0 ? 0 : step - 1 + ss(0, 0.34, u)) : (NC - 1) * (1 - ss(0.78, 0.97, t));
  const dip = t < 0.76 ? ss(0.34, 0.52, u) - ss(0.78, 1, u) : 0, lift = t > 0.76 ? 60 * Math.sin(Math.PI * Math.min(1, (t - 0.76) / 0.24)) ** 2 : 0;
  const px = 30 + S / 2 + cx * S, pz = 92 - dip * 74 + lift, inject = t < 0.76 ? ss(0.5, 0.56, u) - ss(0.74, 0.8, u) : 0;
  const read = ss(0.77, 0.98, t) * (NC + 2) - 1; // garis bacaan
  const fill = (c: number) => { const f = ss((c + 0.5) * T0, (c + 0.78) * T0, t); const e = t > 0.76 ? 1 - ss(c - 0.2, c + 1, read) : 1; return f * e; };
  const load = t < 0.76 ? 1 - (step + ss(0.5, 0.78, u)) / NC : ss(0.8, 0.98, t);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stopColor="#fbfdff" /><stop offset="0.6" stopColor="#e3ecf6" /><stop offset="1" stopColor="#c4d2e6" /></linearGradient>
        <linearGradient id="pt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#dfe8f2" /></linearGradient>
        <linearGradient id="bd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffffff" /><stop offset="0.55" stopColor="#e4e9f1" /><stop offset="1" stopColor="#a9b6c9" /></linearGradient>
        <linearGradient id="tip" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffffff" stopOpacity="0.95" /><stop offset="0.5" stopColor="#cfe0ef" stopOpacity="0.6" /><stop offset="1" stopColor="#8fa6c2" stopOpacity="0.8" /></linearGradient>
        <radialGradient id="sh"><stop offset="0" stopColor="#31507a" stopOpacity="0.42" /><stop offset="1" stopColor="#31507a" stopOpacity="0" /></radialGradient>
        <linearGradient id="rd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a98bff" stopOpacity="0" /><stop offset="1" stopColor="#8f6bff" stopOpacity="0.6" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {Array.from({length: 13}, (_, i) => <path key={i} d={`M${L([-700, -500 + i * 170, 0], [2000, -500 + i * 170, 0])}`} stroke="#c9d6e6" strokeWidth={2} opacity={0.5} />)}
      <ellipse cx={P(PW / 2, PH / 2)[0] + 30} cy={P(PW / 2, PH / 2)[1] + 80} rx={800} ry={330} fill="url(#sh)" />
      {/* badan plat */}
      <path d={`M${L([0, PH, 0], [PW, PH, 0], [PW, PH, -74], [0, PH, -74])}Z`} fill="#c3d0e0" /><path d={`M${L([PW, 0, 0], [PW, PH, 0], [PW, PH, -74], [PW, 0, -74])}Z`} fill="#a3b4ca" />
      <path d={`M${L([-10, PH + 10, -48], [PW + 10, PH + 10, -48], [PW + 10, PH + 10, -74], [-10, PH + 10, -74])}Z`} fill="#dbe4ef" /><path d={`M${L([PW + 10, -10, -48], [PW + 10, PH + 10, -48], [PW + 10, PH + 10, -74], [PW + 10, -10, -74])}Z`} fill="#b4c3d6" />
      <path d={`M${L([26, 0, 0], [PW, 0, 0], [PW, PH, 0], [26, PH, 0], [0, PH - 26, 0], [0, 26, 0])}Z`} fill="url(#pt)" stroke="#fff" strokeWidth={5} strokeLinejoin="round" />
      {Array.from({length: NR}, (_, r) => Array.from({length: NC}, (_, c) => {
        const [x, y] = P(30 + S / 2 + c * S, 30 + S / 2 + r * S), f = fill(c), [h, l] = col(c, r), glow = 1 + 0.1 * wave(t, 3, -(c + r) / 14);
        return (
          <g key={`${r}${c}`} transform={`translate(${x} ${y})`}>
            {f > 0.02 && <ellipse rx={46} ry={31} fill={`hsl(${h} 80% 60%)`} opacity={0.26 * f * glow} />}
            <ellipse rx={34} ry={22} fill="#b4c4d8" /><ellipse rx={34} ry={22} cy={2.5} fill="#7f94b0" /><ellipse rx={32} ry={18} cy={5} fill="#97abc4" />
            {f > 0.02 && <><ellipse rx={32 * (0.4 + 0.6 * f)} ry={19 * (0.4 + 0.6 * f)} cy={3.5} fill={`hsl(${h} 72% ${l * glow}%)`} /><ellipse cx={-9} cy={-2} rx={11 * f} ry={4.5 * f} fill="#fff" opacity={0.7} /></>}
            <ellipse rx={34} ry={22} fill="none" stroke="#fff" strokeWidth={3.6} /><path d="M-32 7A34 22 0 0 0 32 7" stroke="#8ea3bf" strokeWidth={2} fill="none" opacity={0.6} />
          </g>
        );
      }))}
      {/* tirai cahaya bacaan */}
      {t > 0.76 && (() => { const x = 30 + S / 2 + read * S, o = Math.sin(Math.PI * Math.min(1, Math.max(0, (t - 0.76) / 0.23))); return <g opacity={o}><path d={`M${L([x, 0, 0], [x, PH, 0], [x, PH, 170], [x, 0, 170])}Z`} fill="url(#rd)" /><path d={`M${L([x, 0, 2], [x, PH, 2])}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" /></g>; })()}
      {/* pipet: hujung, titisan, badan */}
      {Array.from({length: NR}, (_, r) => {
        const y = 30 + S / 2 + r * S, [a, b] = P(px, y, pz), [h, l] = col(cx, r), [, gb] = P(px, y, 0), hh = 118, lv = 0.2 + 0.72 * load;
        return (
          <g key={r}>
            <ellipse cx={a} cy={gb + 3} rx={13 + pz * 0.05} ry={7} fill="#31507a" opacity={0.22} />
            <path d={`M${a - 4} ${b}L${a - 14} ${b - hh}H${a + 14}L${a + 4} ${b}Z`} fill="url(#tip)" stroke="#fff" strokeWidth={2} />
            <path d={`M${a - 4} ${b}L${a - 4 - 9 * lv} ${b - hh * lv}H${a + 4 + 9 * lv}L${a + 4} ${b}Z`} fill={`hsl(${h} 74% ${l}%)`} opacity={0.9} />
            {inject > 0.02 && <path d={`M${a} ${b - 2}V${gb + 2}`} stroke={`hsl(${h} 74% ${l}%)`} strokeWidth={6 * inject} strokeLinecap="round" />}
            <rect x={a - 17} y={b - hh - 40} width={34} height={46} rx={7} fill="url(#bd)" stroke="#8ea3bf" strokeWidth={2} />
          </g>
        );
      })}
      {(() => { const z = pz + 150, y0 = 24, y1 = PH - 24; return <g>
        <path d={`M${L([px - 40, y1, z], [px + 40, y1, z], [px + 40, y1, z + 120], [px - 40, y1, z + 120])}Z`} fill="#e6ebf3" /><path d={`M${L([px + 40, y0, z], [px + 40, y1, z], [px + 40, y1, z + 120], [px + 40, y0, z + 120])}Z`} fill="#a9b8cc" /><path d={`M${L([px - 40, y0, z + 120], [px + 40, y0, z + 120], [px + 40, y1, z + 120], [px - 40, y1, z + 120])}Z`} fill="#ffffff" />
        <path d={`M${L([px - 40, y1, z + 26], [px + 40, y1, z + 26], [px + 40, y1, z + 48], [px - 40, y1, z + 48])}Z`} fill="#8f6bff" /><path d={`M${L([px + 40, y0, z + 26], [px + 40, y1, z + 26], [px + 40, y1, z + 48], [px + 40, y0, z + 48])}Z`} fill="#6d4be0" />
        {(() => { const [a, b] = P(px, PH / 2, z + 120), k = 26 * dip; return <g><path d={`M${a - 34} ${b}V-60H${a + 34}V${b}A34 15 0 0 1 ${a - 34} ${b}Z`} fill="url(#bd)" /><path d={`M${a - 34} ${b - 70 + k}H${a + 34}V${b - 46 + k}H${a - 34}Z`} fill="#8f6bff" /></g>; })()}
      </g>; })()}
      <circle r={TAU * 0} />
    </svg>
  );
};
