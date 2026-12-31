import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Perspektif manual: rasuk lampu merah jambu meluncur atas dulang microgreens; barisan daun menegak dan menyala bila dilalui. */
const ROWS = 17, DZ = 74, TW = 1500, TD = ROWS * DZ;
const r0 = mulberry32(375);
const PL = Array.from({length: ROWS}, () => Array.from({length: 46}, (_, i) => ({x: 14 + (i * (TW - 28)) / 45 + (r0() - 0.5) * 20, h: 0.75 + r0() * 0.5, a: (r0() - 0.5) * 22, c: Math.floor(r0() * 3), p: r0() * 0.2})));
const G = [['#8fe05a', '#4fae3c'], ['#c4f06a', '#74bf42'], ['#a6e88a', '#3f9a58']];

/** titik ruang -> skrin: kamera di (960, 86), jarak 1500; z = jarak ke dalam dari tepi depan dulang */
const kz = (z: number) => 1500 / (1620 + z);
const pt = (x: number, y: number, z: number) => { const k = kz(z); return `${(960 + (x - TW / 2) * k).toFixed(1)} ${(86 + (714 + y) * k).toFixed(1)}`; };
const quad = (...a: [number, number, number][]) => `M${a.map((q) => pt(...q)).join('L')}Z`;
const at = (z: number) => { const k = kz(z); return `translate(${960 - (TW / 2) * k} ${86 + 714 * k}) scale(${k})`; };

export const F375GantryMicrogreens: React.FC = () => {
  const t = useT(), pos = 0.5 - 0.5 * Math.cos(t * Math.PI * 2), bz = 40 + pos * (TD - 80);
  const mix = (a: number[], b: number[], u: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * u)).join(',')})`;
  const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const gantry = (
    <g key="g">
      <g transform={at(bz)}><path d={`M6 -330H${TW - 6}L${TW + 76} 0H-76Z`} fill="url(#cu)" /></g>
      <g transform={at(bz - 34)}><rect x={-110} y={-372} width={TW + 220} height={52} rx={12} fill="url(#ba)" />{Array.from({length: 40}, (_, i) => <rect key={i} x={-78 + i * 41.4} y={-323} width={30} height={15} rx={6} fill={i % 4 === 1 ? '#9fd0ff' : '#ffc4ef'} opacity={0.85 + 0.15 * wave(t, 6, i * 0.1)} />)}{[-128, TW + 68].map((x) => <rect key={x} x={x} y={-384} width={60} height={84} rx={12} fill="url(#or)" />)}</g>
    </g>
  );
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="bg" cx="0.5" cy="0.62" r="0.75"><stop offset="0" stopColor="#6a2470" /><stop offset="0.5" stopColor="#35124c" /><stop offset="1" stopColor="#130a26" /></radialGradient>
        <linearGradient id="cu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff78dc" stopOpacity="0.62" /><stop offset="0.6" stopColor="#ff5ad2" stopOpacity="0.16" /><stop offset="1" stopColor="#ff5ad2" stopOpacity="0" /></linearGradient>
        <linearGradient id="ba" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="0.45" stopColor="#c5b3e6" /><stop offset="1" stopColor="#6f55a0" /></linearGradient><linearGradient id="or" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb35c" /><stop offset="1" stopColor="#e0702e" /></linearGradient>
        <linearGradient id="fr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a68b0" /><stop offset="1" stopColor="#3f2b5a" /></linearGradient><linearGradient id="po" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d6c4f4" /><stop offset="1" stopColor="#6f55a0" /></linearGradient>
        <radialGradient id="fg" cx="0.5" cy="0.5"><stop offset="0" stopColor="#ff5fc8" stopOpacity="0.5" /><stop offset="1" stopColor="#ff5fc8" stopOpacity="0" /></radialGradient>
        <radialGradient id="vg" cx="0.5" cy="0.6" r="0.75"><stop offset="0.6" stopColor="#05030a" stopOpacity="0" /><stop offset="1" stopColor="#05030a" stopOpacity="0.75" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      <g stroke="#ff5fc8" strokeWidth={2} opacity={0.24}>{Array.from({length: 45}, (_, i) => <path key={i} d={`M${pt(-2200 + i * 134, 190, -500)}L${pt(-2200 + i * 134, 190, 2900)}`} />)}{Array.from({length: 20}, (_, i) => <path key={i} d={`M${pt(-2600, 190, -500 + i * 170)}L${pt(TW + 2600, 190, -500 + i * 170)}`} />)}</g>
      <ellipse cx={960} cy={940} rx={900} ry={120} fill="url(#fg)" opacity={0.5} />
      {/* kaki dan rel belakang */}
      {[-90, TW + 50].map((x) => <path key={x} d={quad([x, -330, TD + 80], [x + 40, -330, TD + 80], [x + 40, 190, TD + 80], [x, 190, TD + 80])} fill="#5a4488" />)}
      <path d={quad([-30, 6, TD + 20], [TW + 30, 6, TD + 20], [TW + 30, 96, TD + 20], [-30, 96, TD + 20])} fill="#43315a" /><path d={quad([-30, 40, -30], [TW + 30, 40, -30], [TW + 30, 40, TD + 30], [-30, 40, TD + 30])} fill="#2a1c22" />
      {[-90, TW + 50].map((x) => <path key={x} d={quad([x, -330, -80], [x + 40, -330, -80], [x + 40, -330, TD + 80], [x, -330, TD + 80])} fill="#8f78bf" />)}
      {PL.map((_, j) => ROWS - 1 - j).map((j) => {
        const z = j * DZ + 20, d = Math.abs(z - bz), lit = Math.exp(-((d / 130) ** 2)), grow = 0.68 + 0.42 * Math.exp(-((d / 230) ** 2)), dk = 0.55 * (1 - lit) * (0.35 + (j / ROWS) * 0.55);
        const before = bz >= z && bz < z + DZ;
        return (
          <React.Fragment key={j}>
            {(before || (j === ROWS - 1 && bz >= z + DZ)) && gantry}
            <g transform={at(z)}>
              <rect x={0} y={12} width={TW} height={34} fill={`rgb(${62 + lit * 90},${38 + lit * 20},${44 + lit * 70})`} />
              {PL[j].map((p, i) => { const s = p.h * grow, sw = wave(t, 2, p.p + i * 0.02 + j * 0.05) * 3 + p.a * (1 - lit * 0.7); return <g key={i} transform={`translate(${p.x} 24) rotate(${sw}) scale(${s})`}><path d="M-2.4 0L-1.6 -106H1.6L2.4 0Z" fill={mix(hex('#cdaad4'), lit > 0.05 ? [255, 217, 242] : hex('#cdaad4'), lit)} opacity={1 - dk * 0.6} /><path d="M0 -104C-8 -132 -40 -140 -50 -122C-52 -104 -22 -96 0 -104Z" fill={mix(hex(G[p.c][0]), [30, 14, 48], dk)} /><path d="M0 -104C8 -132 40 -140 50 -122C52 -104 22 -96 0 -104Z" fill={mix(hex(G[p.c][1]), [30, 14, 48], dk)} /></g>; })}
            </g>
            {j === 0 && bz < z && gantry}
          </React.Fragment>
        );
      })}
      <g transform={at(-32)}><rect x={-30} y={4} width={TW + 60} height={96} rx={10} fill="url(#fr)" /></g>
      {[-90, TW + 50].map((x) => <g key={x} transform={at(-80)}><rect x={x} y={-330} width={40} height={520} fill="url(#po)" /></g>)}
      <rect width={W} height={H} fill="url(#vg)" />
    </svg>
  );
};
