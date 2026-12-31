import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Mikroskop: kloroplas hijau beredar mengikut dinding sel daun air, gaya resin kaca berkilat. */
const r = mulberry32(442);
const RW = 232;
type Cell = {x: number; y: number; w: number; h: number; n: number; d: number; p: number; k: number; nu: number};
const CELLS: Cell[] = [];
for (let j = -1; j < 6; j++) { let x = -380 + (j % 2 ? 210 : 0) + r() * 60; while (x < W + 300) { const w = 380 + r() * 190; CELLS.push({x, y: j * RW - 60, w, h: RW, n: 4 * Math.round((w * 2 + RW * 2) / 92 / 4), d: r() > 0.35 ? 1 : -1, p: r(), k: 1 + Math.floor(r() * 2) , nu: r()}); x += w; } }
// laluan bulat: segi empat bucu bulat, jarak s 0..1
const track = (c: Cell, s: number, ins: number): [number, number, number] => {
  const w = c.w - ins * 2, h = c.h - ins * 2, R = h * 0.42, A = (Math.PI * R) / 2, L = 2 * (w - 2 * R) + 2 * (h - 2 * R) + 4 * A; let d = (((s % 1) + 1) % 1) * L; const x0 = c.x + ins, y0 = c.y + ins;
  const seg: [number, (u: number) => [number, number, number]][] = [
    [w - 2 * R, (u) => [x0 + R + u, y0, 0]], [A, (u) => { const a = -Math.PI / 2 + u / R; return [x0 + w - R + Math.cos(a) * R, y0 + R + Math.sin(a) * R, a + Math.PI / 2]; }], [h - 2 * R, (u) => [x0 + w, y0 + R + u, Math.PI / 2]], [A, (u) => { const a = u / R; return [x0 + w - R + Math.cos(a) * R, y0 + h - R + Math.sin(a) * R, a + Math.PI / 2]; }],
    [w - 2 * R, (u) => [x0 + w - R - u, y0 + h, Math.PI]], [A, (u) => { const a = Math.PI / 2 + u / R; return [x0 + R + Math.cos(a) * R, y0 + h - R + Math.sin(a) * R, a + Math.PI / 2]; }], [h - 2 * R, (u) => [x0, y0 + h - R - u, -Math.PI / 2]], [A, (u) => { const a = Math.PI + u / R; return [x0 + R + Math.cos(a) * R, y0 + R + Math.sin(a) * R, a + Math.PI / 2]; }]];
  for (const [l, f] of seg) { if (d <= l) return f(d); d -= l; } return seg[0][1](0);
};
const rr = (c: Cell, i: number, q: number) => `M${c.x + i + q} ${c.y + i}H${c.x + c.w - i - q}Q${c.x + c.w - i} ${c.y + i} ${c.x + c.w - i} ${c.y + i + q}V${c.y + c.h - i - q}Q${c.x + c.w - i} ${c.y + c.h - i} ${c.x + c.w - i - q} ${c.y + c.h - i}H${c.x + i + q}Q${c.x + i} ${c.y + c.h - i} ${c.x + i} ${c.y + c.h - i - q}V${c.y + i + q}Q${c.x + i} ${c.y + i} ${c.x + i + q} ${c.y + i}Z`;

export const F442CellStreaming: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#0b3d2c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="cb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b9f0b0" /><stop offset="0.35" stopColor="#6fd39a" /><stop offset="1" stopColor="#1f8a6c" /></linearGradient>
          <radialGradient id="va" cx="0.5" cy="0.4" r="0.6"><stop offset="0" stopColor="#eaffe6" stopOpacity="0.85" /><stop offset="1" stopColor="#a4ecc0" stopOpacity="0.1" /></radialGradient>
          <radialGradient id="ch" cx="0.36" cy="0.28" r="0.8"><stop offset="0" stopColor="#d6ff7a" /><stop offset="0.35" stopColor="#6fd03a" /><stop offset="0.8" stopColor="#1d8a34" /><stop offset="1" stopColor="#0a5a2c" /></radialGradient>
          <radialGradient id="nu" cx="0.38" cy="0.3"><stop offset="0" stopColor="#fdf6d0" /><stop offset="0.6" stopColor="#cfe08a" /><stop offset="1" stopColor="#7da04a" /></radialGradient>
          <linearGradient id="fd" x1="0" y1="0" x2="1" y2="0"><stop offset="0.45" stopColor="#06382a" stopOpacity="0" /><stop offset="0.78" stopColor="#06382a" stopOpacity="0.8" /><stop offset="1" stopColor="#042a20" stopOpacity="0.9" /></linearGradient>
          <radialGradient id="lt" cx="0.3" cy="0.35" r="0.65"><stop offset="0" stopColor="#fbffd9" stopOpacity="0.38" /><stop offset="1" stopColor="#fbffd9" stopOpacity="0" /></radialGradient>
        </defs>
        <g transform="rotate(-7 960 540)">
          {CELLS.map((c, i) => <g key={i}>
            <path d={rr(c, 0, 26)} fill="#0b3d2c" /><path d={rr(c, 6, 36)} fill="#d7f7b0" /><path d={rr(c, 13, 40)} fill="#2a7f5c" /><path d={rr(c, 17, 44)} fill="url(#cb)" />
            <path d={rr(c, 74, 40)} fill="url(#va)" />
            {[0.3, 0.62].map((u, k) => <path key={k} d={`M${c.x + c.w * u} ${c.y + 34}Q${c.x + c.w * u + 16 * wave(t, 1, c.p + k * 0.3)} ${c.y + c.h / 2} ${c.x + c.w * u + 22} ${c.y + c.h - 34}`} stroke="#f0ffdc" strokeOpacity={0.35} strokeWidth={7} fill="none" strokeLinecap="round" />)}
          </g>)}
          {CELLS.map((c, i) => <g key={i}>
            {Array.from({length: c.n}, (_, q) => {
              const m = q % (2 * c.k), s = (q + c.d * t * c.k * 2 + c.p) / c.n, ins = 48 + 9 * Math.sin(m * 2.3 + c.p * 9), [x, y, a] = track(c, s, ins), sz = 1 + 0.16 * Math.sin(m * 3.1 + i);
              return <g key={q} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${((a * 180) / Math.PI).toFixed(1)}) scale(${sz})`}><ellipse cx={4} cy={9} rx={33} ry={20} fill="#06402c" opacity={0.36} /><ellipse rx={33} ry={20} fill="url(#ch)" />{[-15, -5, 5, 15].map((u) => <path key={u} d={`M${u} -9V9`} stroke="#0c6a2e" strokeWidth={5.4} strokeOpacity={0.5} strokeLinecap="round" />)}<ellipse cx={-9} cy={-9} rx={13} ry={4.4} fill="#fff" opacity={0.6} transform="rotate(-9)" /></g>;
            })}
            {(() => { const [x, y] = track(c, c.nu + c.d * t * 1, 66); return c.nu > 0.45 ? <g transform={`translate(${x} ${y})`}><circle cx={4} cy={8} r={33} fill="#06402c" opacity={0.3} /><circle r={33} fill="url(#nu)" /><circle cx={6} cy={4} r={11} fill="#94a84a" /><ellipse cx={-11} cy={-13} rx={10} ry={6} fill="#fff" opacity={0.75} transform="rotate(-30 -11 -13)" /></g> : null; })()}
            <path d={`M${c.x + 52} ${c.y + 23}H${c.x + c.w * 0.62}`} stroke="#fff" strokeOpacity={0.75} strokeWidth={9} strokeLinecap="round" /><path d={`M${c.x + c.w * 0.62 + 24} ${c.y + 23}h18`} stroke="#fff" strokeOpacity={0.7} strokeWidth={9} strokeLinecap="round" /><path d={`M${c.x + 70} ${c.y + c.h - 23}H${c.x + c.w - 60}`} stroke="#eaffb4" strokeOpacity={0.3} strokeWidth={6} strokeLinecap="round" />
          </g>)}
        </g>
        <rect width={W} height={H} fill="url(#lt)" /><rect width={W} height={H} fill="url(#fd)" />
      </svg>
    </AbsoluteFill>
  );
};
