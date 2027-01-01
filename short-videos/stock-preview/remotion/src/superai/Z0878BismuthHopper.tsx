// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const hx = (h: string) => (h[0] === '#' ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : h.match(/[\d.]+/g)!.map(Number));
const mix = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(lp(v, q[i], cl(k)))).join(',')})`; };
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const I = (x, y, z) => [(x - y) * 0.866, (x + y) * 0.5 - z], PAL = ['#ff5f8a', '#ff9a4d', '#ffe066', '#5fe0a0', '#4db8ff', '#7a7bff', '#d06bff'], pc = (k) => { const u = fr(k) * 7, i = Math.floor(u); return mix(PAL[i], PAL[(i + 1) % 7], u - i); };
const CRY = [[1250, 640, 1.0, 11, 0], [860, 800, 0.62, 9, 0.3], [1640, 830, 0.58, 8, 0.55], [1010, 370, 0.42, 7, 0.15], [1560, 430, 0.46, 7, 0.75], [600, 940, 0.34, 6, 0.9]].sort((a, b) => a[1] - b[1]);
/** hablur bismut bertangga pelangi: tangga tumbuh dan warna bergeser. */
export const Z0878BismuthHopper: React.FC = () => {
  const t = useT();
  const sh = t;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><RG id="bg" u={[1240, 560, 1250]} s={[[0, '#4b5060'], [0.5, '#2b2e39'], [1, '#14151b']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d="M0 860L1240 420L1920 700V1080H0Z" fill="#000" opacity={0.14} />
        {CRY.map(([x, y, s, n, p], q) => { const g = 1 + 0.05 * wave(t, 1, p), T = []; for (let k = 0; k < n; k++) { const R = (300 - k * 24) * g, z0 = k * 30, h = 30, th = 15; T.push([R, z0, h, k]); } return <g key={q} transform={`translate(${x} ${y}) scale(${s})`}><path d={pl([I(-320, -320, 0), I(360, -320, 0), I(420, 420, 0), I(-320, 360, 0)])} fill="#000" opacity={0.4} />
          {T.map(([R, z, h, k]) => { const c = k / n * 1.1 + p - sh, notch = 0.34 + 0.05 * (k % 3); const A = I(-R, -R, z + h), B = I(R, -R, z + h), C = I(R, R, z + h), D = I(-R, R, z + h), c0 = I(R, R, z), b0 = I(R, -R, z), d0 = I(-R, R, z), w = 20; return <g key={k} strokeLinejoin="round"><path d={pl([D, C, c0, d0])} fill={mix(pc(c + 0.12), '#1b1c26', 0.42)} /><path d={pl([B, C, c0, b0])} fill={mix(pc(c + 0.3), '#1b1c26', 0.2)} /><path d={pl([A, B, C, D])} fill={pc(c)} /><path d={pl([I(-R + w, -R + w, z + h), I(R - w, -R + w, z + h), I(R - w, R - w, z + h), I(-R + w, R - w, z + h)])} fill={mix(pc(c + 0.06), '#15161e', 0.5)} /><path d={pl([D, C, B], 0)} stroke="#fff" strokeWidth={3} fill="none" opacity={0.65} /><path d={pl([I(-R * notch, R + 1, z + h * 0.8), I(R * notch, R + 1, z + h * 0.8), I(R * notch, R + 1, z + h * 0.25), I(-R * notch, R + 1, z + h * 0.25)])} fill={mix(pc(c + 0.5), '#0d0e14', 0.55)} /><path d={pl([I(R + 1, -R * notch, z + h * 0.8), I(R + 1, R * notch, z + h * 0.8), I(R + 1, R * notch, z + h * 0.25), I(R + 1, -R * notch, z + h * 0.25)])} fill={mix(pc(c + 0.66), '#0d0e14', 0.4)} /></g>; })}
          {(() => { const z = n * 30, R = (300 - n * 24) * g, r0 = Math.max(18, R * 0.8); return rg(5, (k) => { const q2 = r0 * (1 - k * 0.2), zz = z - k * 12; return <path key={k} d={pl([I(-q2, -q2, zz), I(q2, -q2, zz), I(q2, q2, zz), I(-q2, q2, zz)])} fill={k % 2 ? '#15161e' : pc(1.1 + p - sh + k * 0.1)} opacity={0.95} />; }); })()}</g>; })}
        {rg(22, (i) => { const k = fr(t * 2 + hs(i, 1)), x = 560 + hs(i, 2) * 1250, y = 240 + hs(i, 3) * 700, R = 12 * Math.sin(Math.PI * k) ** 3; return <path key={i} d={`M${x} ${y - R * 2}L${x + R * 0.3} ${y - R * 0.3}L${x + R * 2} ${y}L${x + R * 0.3} ${y + R * 0.3}L${x} ${y + R * 2}L${x - R * 0.3} ${y + R * 0.3}L${x - R * 2} ${y}L${x - R * 0.3} ${y - R * 0.3}Z`} fill="#fff" />; })}
      </svg>
    </AbsoluteFill>
  );
};
