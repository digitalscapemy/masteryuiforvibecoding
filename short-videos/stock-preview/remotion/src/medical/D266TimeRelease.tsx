import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan sains: sebiji pelet besar dibelah; lapisan salutan larut satu demi satu melepaskan molekul mengikut masa. */
const r = mulberry32(266);
const LAY = [{R: 400, c: '#7b4bd0', d: '#5a30a8', m: '#c3a4ff'}, {R: 318, c: '#ff7aa8', d: '#d94f82', m: '#ffc0d6'}, {R: 236, c: '#ffc53d', d: '#dd9a14', m: '#ffe7a1'}, {R: 150, c: '#35c2b0', d: '#1c9486', m: '#a6f0e4'}];
const MO = LAY.map((l, k) => Array.from({length: 46}, () => ({a: r() * TAU, p: r(), s: 7 + r() * 10, v: 200 + r() * 260, t: Math.floor(r() * 3), k})));
const GR = LAY.map((l, k) => Array.from({length: 60 - k * 10}, () => {const a = r() * TAU, q = (LAY[k + 1]?.R ?? 0) + 16 + r() * (l.R - (LAY[k + 1]?.R ?? 0) - 32); return [Math.cos(a) * q, Math.sin(a) * q, 3 + r() * 6];}));
const sm = (a: number, b: number, x: number) => {const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k);};
export const D266TimeRelease: React.FC = () => {
  const t = useT(), c = (t + 0.3) % 1, CX = 690, CY = 545;
  const back = sm(0.84, 0.98, c), dis = LAY.map((_, k) => (k < 3 ? sm(0.08 + k * 0.24, 0.3 + k * 0.24, c) * (1 - back) : 0));
  const edge = (R: number, e: number, k: number) => 'M' + Array.from({length: 121}, (_, i) => {const a = (i / 120) * TAU, n = Math.sin(a * 5 + k + 1.3 * Math.sin(TAU * t)) * 0.5 + Math.sin(a * 11 - k * 2) * 0.3 + Math.sin(a * 3 + 2 * k) * 0.4, in0 = LAY[k + 1]?.R ?? 0, q = R - (R - in0) * Math.min(1, e * 1.25) + n * 26 * Math.sin(Math.min(1, e) * Math.PI); return `${(Math.cos(a) * Math.max(in0, q)).toFixed(1)} ${(Math.sin(a) * Math.max(in0, q)).toFixed(1)}`;}).join('L') + 'Z';
  return (
    <AbsoluteFill style={{background: '#efe7fb'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.36" cy="0.5" r="0.85"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#ece2fb" /><stop offset="1" stopColor="#cdb9ec" /></radialGradient>
          <radialGradient id="sd" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#2a0f55" stopOpacity="0.35" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#5a30a8" stopOpacity="0.35" /><stop offset="1" stopColor="#5a30a8" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={CX + 20} cy={CY + 50} rx={560} ry={500} fill="url(#sh)" />
        {[0, 1, 2].map((i) => <circle key={i} cx={CX} cy={CY} r={470 + i * 70 + 10 * wave(t, 2, -i * 0.15)} fill="none" stroke="#a88bdc" strokeWidth={2.5} strokeDasharray="4 18" strokeLinecap="round" opacity={0.5 - i * 0.12} />)}
        <g transform={`translate(${CX} ${CY})`}>
          {LAY.map((l, k) => {
            const e = dis[k]; if (e >= 1) return null;
            return <g key={k} opacity={k < 3 && e > 0.9 ? (1 - e) * 10 : 1}><path d={edge(l.R, e, k)} fill={l.d} /><path d={edge(l.R - 9, e, k)} fill={l.c} />{GR[k].map(([x, y, s], i) => (Math.hypot(x, y) < l.R - (l.R - (LAY[k + 1]?.R ?? 0)) * e * 1.2 - 14 ? <circle key={i} cx={x} cy={y} r={s} fill={i % 3 ? l.m : l.d} opacity={0.75} /> : null))}</g>;
          })}
          <circle r={150 + 4 * wave(t, 3)} fill="url(#sd)" />
          <circle r={Math.max(150, ...LAY.map((l, k) => (k < 3 ? l.R - (l.R - LAY[k + 1].R) * dis[k] : 0)).filter((_, k) => k < 3 && dis[k] < 0.98))} fill="url(#sd)" />
          {/* garis belahan menunjuk lapisan */}
          <path d="M-60 -34A70 70 0 0 1 20 -66" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.7} />
          {MO.flat().map((m, i) => {
            const act = m.k < 3 ? dis[m.k] > 0.01 && c < 0.97 ? Math.sin(sm(0.06 + m.k * 0.24, 0.44 + m.k * 0.24, c) * Math.PI) : 0 : 0.5 * (1 - 0) * (dis[2] > 0.95 ? 1 : 0) * sm(0.78, 0.82, c) * (1 - back); if (act < 0.02) return null;
            const u = (t * 5 + m.p) % 1, q = LAY[m.k].R - 40 + u * m.v, x = Math.cos(m.a + u * 0.3) * q, y = Math.sin(m.a + u * 0.3) * q, s = m.s * Math.min(1, u * 8, (1 - u) * 4) * act, l = LAY[m.k];
            return <g key={i} transform={`translate(${x} ${y}) rotate(${i * 40 + t * 720}) scale(${s})`}>{m.t === 0 ? <><circle r={1} fill={l.c} /><circle cx={1.4} cy={0.5} r={0.7} fill={l.d} /></> : m.t === 1 ? <path d="M0 -1.2L1 -0.6V0.6L0 1.2L-1 0.6V-0.6Z" fill={l.c} stroke={l.d} strokeWidth={0.3} /> : <circle r={1} fill={l.m} stroke={l.d} strokeWidth={0.3} />}</g>;
          })}
        </g>
        {/* jam cincin empat warna di kanan (tanpa angka) */}
        <g transform="translate(1560 300)"><circle r={104} fill="#fff" opacity={0.8} />{LAY.map((l, k) => <path key={k} d={`M${Math.sin(k * 1.571 + 0.08) * 84} ${-Math.cos(k * 1.571 + 0.08) * 84}A84 84 0 0 1 ${Math.sin((k + 1) * 1.571 - 0.08) * 84} ${-Math.cos((k + 1) * 1.571 - 0.08) * 84}`} stroke={l.c} strokeWidth={22} fill="none" opacity={Math.floor(c * 4) === k ? 1 : 0.35} />)}<path d="M0 12V-56" stroke="#4a2a85" strokeWidth={10} strokeLinecap="round" transform={`rotate(${c * 360})`} /><circle r={12} fill="#4a2a85" /></g>
      </svg>
    </AbsoluteFill>
  );
};
