import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pop art: doh murtabak dilambung, mengembang dan mendarat atas kuali leper. */
const CX = 1270, GY = 868, K = 2;
const HALF = (() => { const o: React.ReactElement[] = []; for (let j = 0; j < 40; j++) for (let i = 0; i < 70; i++) { const x = i * 28 + (j % 2) * 14, y = j * 28, d = Math.hypot(x - CX, y - 430); const r = Math.min(13, Math.max(0, (d - 420) / 60)); if (r > 1) o.push(<circle key={`${i}-${j}`} cx={x} cy={y} r={r} fill="#1a7fd0" />); } return o; })();
const EDGE = (() => { const r = mulberry32(5); return Array.from({length: 7}, (_, k) => [(r() - 0.5) * 0.13 / (1 + k * 0.3), r() * TAU]); })();
const FLOUR = (() => { const r = mulberry32(8); return Array.from({length: 44}, () => ({a: -Math.PI * r(), v: 220 + r() * 420, s: 5 + r() * 15, sp: r()})); })();
const burst = (n: number, r0: number, r1: number) => { let d = ''; for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * TAU, r = i % 2 ? r0 : r1 * (1 + 0.12 * Math.sin(i * 2.7)); d += `${i ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r * 0.9).toFixed(1)}`; } return d + 'Z'; };
const B1 = burst(18, 430, 600), B2 = burst(18, 350, 500);

export const M076MurtabakToss: React.FC = () => {
  const t = useT(), f = (K * t + 0.3) % 1, cook = 0.2;
  const air = f > cook ? (f - cook) / (1 - cook) : 0, h = 4 * air * (1 - air), y = GY - 14 - h * 520;
  const spin = air * TAU, open = f <= cook ? 1 : 0.62 + 0.38 * Math.sin(air * Math.PI), tilt = f <= cook ? 0.24 : 0.24 + 0.5 * Math.pow(Math.sin(air * Math.PI), 1) * (0.55 + 0.45 * Math.cos(spin * 2));
  const squash = f < 0.07 ? 1 + 0.12 * Math.sin((f / 0.07) * Math.PI) : 1, R = 292 * open * squash;
  let d = '', di = ''; for (let i = 0; i <= 72; i++) { const a = (i / 72) * TAU, q = 1 + EDGE.reduce((s, [m, p], k) => s + m * Math.sin((k + 2) * (a - spin) + p), 0); const fl = air > 0 ? Math.sin(a * 4 - spin * 2) * 26 * Math.sin(air * Math.PI) : 0; d += `${i ? 'L' : 'M'}${(Math.cos(a) * R * q).toFixed(1)} ${(Math.sin(a) * R * q * tilt + fl).toFixed(1)}`; di += `${i ? 'L' : 'M'}${(Math.cos(a) * R * q * 0.84).toFixed(1)} ${(Math.sin(a) * R * q * 0.84 * tilt + fl * 0.85).toFixed(1)}`; }
  const boom = f < 0.24 ? f / 0.24 : -1, br = 1 + 0.03 * wave(t, 4);
  return (
    <AbsoluteFill style={{background: '#3fb0f2'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <rect width={W} height={H} fill="#46b8f5" />{HALF}
        <g transform={`translate(${CX} 440) scale(${br}) rotate(${20 * t})`}><path d={B1} fill="#111" transform="translate(12 14)" /><path d={B1} fill="#ff4a3d" stroke="#111" strokeWidth={9} strokeLinejoin="round" /><path d={B2} fill="#ffe23a" stroke="#111" strokeWidth={8} strokeLinejoin="round" /></g>
        {/* garis laju */}
        {air > 0 && [-230, -120, 0, 120, 230].map((x, i) => { const up = air < 0.5, l = Math.abs(1 - 2 * air) * 230; return <path key={i} d={`M${CX + x} ${y + (up ? 90 : -90)}V${y + (up ? 90 + l : -90 - l)}`} stroke="#111" strokeWidth={9 - Math.abs(i - 2) * 1.5} strokeLinecap="round" opacity={l > 14 ? 1 : 0} />; })}
        {/* kuali leper */}
        <path d={`M0 ${GY + 116}H1920V1080H0Z`} fill="#ff4a3d" /><path d={`M0 ${GY + 116}H1920`} stroke="#111" strokeWidth={10} />{Array.from({length: 30}, (_, i) => <circle key={i} cx={i * 68 + 20} cy={GY + 166} r={14} fill="#c9281e" />)}
        <path d={`M${CX - 330} ${GY + 40}L${CX - 290} ${GY + 122}H${CX + 290}L${CX + 330} ${GY + 40}Z`} fill="#5a6470" stroke="#111" strokeWidth={9} strokeLinejoin="round" />{[-220, -110, 0, 110, 220].map((x, i) => <path key={i} d={`M${CX + x - 22} ${GY + 112}Q${CX + x - 24} ${GY + 78} ${CX + x + wave(t, 6, i * 0.3) * 8} ${GY + 60 + wave(t, 5, i * 0.4) * 6}Q${CX + x + 24} ${GY + 78} ${CX + x + 22} ${GY + 112}Z`} fill={i % 2 ? '#ffe23a' : '#ff8a1c'} stroke="#111" strokeWidth={5} />)}
        <ellipse cx={CX} cy={GY + 28} rx={420} ry={86} fill="#111" /><ellipse cx={CX} cy={GY + 14} rx={420} ry={86} fill="#7d8894" stroke="#111" strokeWidth={9} /><ellipse cx={CX} cy={GY + 10} rx={386} ry={72} fill="#39424d" /><path d={`M${CX - 330} ${GY}A350 60 0 0 1 ${CX - 60} ${GY - 48}`} stroke="#c9d3dc" strokeWidth={9} fill="none" strokeLinecap="round" />
        <ellipse cx={CX} cy={GY + 12} rx={R * (1 - h * 0.45)} ry={R * 0.2 * (1 - h * 0.45)} fill="#111" opacity={0.6} />
        {boom >= 0 && <g opacity={1 - boom ** 3}>{Array.from({length: 13}, (_, i) => { const a = -Math.PI * (0.04 + i * 0.0767), r0 = 330 + boom * 90, r1 = r0 + 90 * (1 - boom); return <path key={i} d={`M${CX + Math.cos(a) * r0} ${GY + Math.sin(a) * r0 * 0.42}L${CX + Math.cos(a) * r1} ${GY + Math.sin(a) * r1 * 0.5}`} stroke="#111" strokeWidth={12} strokeLinecap="round" />; })}</g>}
        {/* doh */}
        <g transform={`translate(${CX} ${y})`}><path d={d} transform="translate(10 14)" fill="#111" /><path d={d} fill="#fff1cf" stroke="#111" strokeWidth={10} strokeLinejoin="round" /><path d={di} fill="#ffe0a0" />
          {Array.from({length: 13}, (_, i) => { const a = i * 2.4 + spin, q = R * 0.2 * Math.sqrt(i + 0.6), fl = Math.sin(a * 4 - spin * 2) * 26 * Math.sin(air * Math.PI) * (q / R); return <ellipse key={i} cx={Math.cos(a) * q} cy={Math.sin(a) * q * tilt + fl} rx={12 + (i % 4) * 7} ry={(12 + (i % 4) * 7) * Math.max(0.35, tilt)} fill={i % 3 ? '#e8a23c' : '#fff'} />; })}
          <path d={`M${-R * 0.7} ${-R * 0.22 * tilt}Q${-R * 0.5} ${-R * 0.72 * tilt} ${-R * 0.1} ${-R * 0.78 * tilt}`} stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" /></g>
        {/* tepung */}
        {FLOUR.map((q, i) => { const p = f; const x = CX + Math.cos(q.a) * (120 + q.v * p), yy = GY - 10 + Math.sin(q.a) * q.v * p * 1.1 + 520 * p * p; const s = q.s * Math.min(1, p * 14) * Math.max(0, 1 - p * 1.35); return s > 0.6 ? <circle key={i} cx={x} cy={yy} r={s} fill="#fff" stroke="#111" strokeWidth={4} /> : null; })}
      </svg>
    </AbsoluteFill>
  );
};
