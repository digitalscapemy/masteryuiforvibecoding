import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Skematik: sarkomer mengecut. Kepala miosin mendayung, filamen aktin meluncur ke tengah, garis Z mendekat. */
export const D238SarcomereSlide: React.FC = () => {
  const t = useT(), p = 0.5 - 0.5 * Math.cos(TAU * (2 * t + 0.2)), half = 830 - p * 190, CX = 960;
  const rows = [360, 520, 680, 840], mid = [440, 600, 760];
  const stroke = Math.sin(TAU * (2 * t + 0.2));
  return (
    <AbsoluteFill style={{background: '#fbf3e2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="dt" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="13" cy="13" r="2.2" fill="#c9b48b" opacity="0.45" /></pattern>
          <linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbf3e2" /><stop offset="1" stopColor="#fbf3e2" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="#fbf3e2" /><rect width={W} height={H} fill="url(#dt)" />
        {/* jalur A dan I */}
        <rect x={CX - 470} y={280} width={940} height={640} rx={30} fill="#f3d9c4" opacity={0.75} /><rect x={CX - Math.max(20, half - 560)} y={280} width={Math.max(40, (half - 560) * 2)} height={640} fill="#fbeedd" opacity={0.9} />
        {/* miosin */}
        {mid.map((y, r) => (
          <g key={y}>
            <path d={`M${CX - 460} ${y}H${CX + 460}`} stroke="#8c1f2b" strokeWidth={36} strokeLinecap="round" /><path d={`M${CX - 460} ${y - 3}H${CX + 460}`} stroke="#d23f45" strokeWidth={26} strokeLinecap="round" /><path d={`M${CX - 455} ${y - 9}H${CX + 455}`} stroke="#f58a80" strokeWidth={5} strokeLinecap="round" strokeDasharray="46 14" />
            {Array.from({length: 16}, (_, i) => {
              const s = i < 8 ? -1 : 1, k = i % 8, x = CX + s * (96 + k * 48), cyc = TAU * (8 * t + k * 0.28 + r * 0.17), sw = Math.cos(cyc) * 21 * (0.35 + 0.65 * Math.abs(stroke)), up = Math.sin(cyc) > 0 ? 1 : 0.8;
              return [-1, 1].map((v) => {
                const hx = x + s * 14 - s * sw * (stroke > 0 ? 1 : -1), hy = y + v * 46 * up;
                return <g key={`${i}${v}`}><path d={`M${x} ${y + v * 14}Q${x + s * 6} ${y + v * 32} ${hx} ${hy}`} stroke="#a82b36" strokeWidth={9} fill="none" strokeLinecap="round" /><ellipse cx={hx - 4} cy={hy + v * 2} rx={13} ry={9} fill="#ff9d3b" stroke="#b3541a" strokeWidth={3} transform={`rotate(${-s * v * 24} ${hx} ${hy})`} /><circle cx={hx + 6} cy={hy - v} r={5} fill="#ffe08a" opacity={Math.max(0, Math.sin(cyc))} /></g>;
              });
            })}
          </g>
        ))}
        {/* aktin */}
        {rows.map((y) => [-1, 1].map((s) => {
          const zx = CX + s * half, n = 27;
          return (
            <g key={`${y}${s}`}>
              <path d={`M${zx} ${y}H${zx - s * 560}`} stroke="#0f5f63" strokeWidth={7} />
              {Array.from({length: n}, (_, i) => {const x = zx - s * (18 + i * 20.6), tw = Math.sin(i * 0.72); return <g key={i}><circle cx={x} cy={y - 8 * tw} r={11} fill={i % 2 ? '#1f9a97' : '#2bb5ae'} stroke="#0f5f63" strokeWidth={2.5} /><circle cx={x} cy={y + 8 * tw} r={11} fill={i % 2 ? '#4fd0c6' : '#1f9a97'} stroke="#0f5f63" strokeWidth={2.5} /></g>;})}
            </g>
          );
        }))}
        {/* garis Z + titin */}
        {[-1, 1].map((s) => {
          const x = CX + s * half;
          return (
            <g key={s}>
              {mid.map((y) => {const x1 = CX + s * 470, n = 12; return <path key={y} d={`M${x1} ${y}` + Array.from({length: n}, (_, i) => `L${(x1 + ((x - x1) * (i + 0.5)) / n).toFixed(1)} ${y + (i % 2 ? 13 : -13)}`).join('') + `L${x} ${y}`} stroke="#e0a21f" strokeWidth={6} fill="none" strokeLinejoin="round" />;})}
              <path d={`M${x} 290` + Array.from({length: 16}, (_, i) => `L${x + (i % 2 ? -15 : 15)} ${310 + i * 38}`).join('') + `L${x} 910`} stroke="#3a2f4d" strokeWidth={17} fill="none" strokeLinejoin="round" strokeLinecap="round" />
              {/* sarkomer jiran */}
              {rows.map((y) => Array.from({length: 24}, (_, i) => <circle key={`${y}${i}`} cx={x + s * (26 + i * 20.6)} cy={y + 7 * Math.sin(i * 0.72)} r={11} fill={i % 2 ? '#7fcfc7' : '#9adcd4'} />))}
              <path d={`M${CX + s * (half * 0.5 + 200)} 968H${CX + s * (half * 0.5 + 40)}m${s * 26} -20l${-s * 26} 20l${s * 26} 20`} stroke="#3a2f4d" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.35 + 0.65 * Math.max(0, stroke)} />
            </g>
          );
        })}
        <path d={`M${CX} 300V900`} stroke="#8c1f2b" strokeWidth={8} strokeDasharray="3 15" strokeLinecap="round" />
        <rect width={W} height={250} fill="url(#fd)" />
      </svg>
    </AbsoluteFill>
  );
};
