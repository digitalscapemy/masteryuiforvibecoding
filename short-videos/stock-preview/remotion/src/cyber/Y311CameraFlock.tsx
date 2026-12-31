import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Kawanan kamera keselamatan low-poly bertenggek di kabel seperti burung, menoleh serentak waktu senja. */
type P3 = [number, number, number];
const rot = ([x, y, z]: P3, a: number, b: number): P3 => { const c = Math.cos(a), s = Math.sin(a), x1 = x * c + z * s, z1 = -x * s + z * c, cb = Math.cos(b), sb = Math.sin(b); return [x1, y * cb - z1 * sb, y * sb + z1 * cb]; };
// badan kamera: prisma oktagon sepanjang z, dengan hud dan kanta
const ring = (r: number, ry: number, z: number, n = 8): P3[] => Array.from({length: n}, (_, i) => { const a = ((i + 0.5) / n) * Math.PI * 2; return [Math.cos(a) * r, Math.sin(a) * ry, z]; });
type Face = {v: P3[]; c: [number, number, number]; e?: boolean};
const band = (a: P3[], b: P3[], c: [number, number, number]): Face[] => a.map((_, i) => ({v: [a[i], a[(i + 1) % a.length], b[(i + 1) % a.length], b[i]], c}));
const BODY: Face[] = (() => {
  const w: [number, number, number] = [226, 222, 236], d: [number, number, number] = [64, 58, 86];
  const a = ring(44, 40, -92), b = ring(56, 50, -70), c = ring(56, 50, 62), l0 = ring(46, 42, 66), l1 = ring(46, 42, 92);
  return [{v: [...a].reverse(), c: w}, ...band(a, b, w), ...band(b, c, w), ...band(c, l0, d), ...band(l0, l1, d), {v: l1, c: [30, 26, 46]},
    {v: [[-66, -58, -60], [66, -58, -60], [66, -62, 128], [-66, -62, 128]], c: [255, 150, 92]}, {v: [[-66, -58, -60], [-66, -62, 128], [-66, -38, 116], [-66, -34, -60]], c: [230, 118, 72]}, {v: [[66, -62, 128], [66, -58, -60], [66, -34, -60], [66, -38, 116]], c: [230, 118, 72]}];
})();
const LG: P3 = [-0.62, -0.5, 0.6];
const Cam: React.FC<{x: number; y: number; s: number; yaw: number; pit: number; t: number; i: number; dim: number}> = ({x, y, s, yaw, pit, t, i, dim}) => {
  const f = BODY.map((q) => { const v = q.v.map((p) => rot(p, yaw, pit)), u = [v[1][0] - v[0][0], v[1][1] - v[0][1], v[1][2] - v[0][2]], w = [v[2][0] - v[0][0], v[2][1] - v[0][1], v[2][2] - v[0][2]]; let n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; const l = Math.hypot(n[0], n[1], n[2]); n = n.map((k) => k / l); const flip = n[2] < 0 ? -1 : 1; const b = 0.42 + 0.58 * Math.max(0, (n[0] * LG[0] + n[1] * LG[1] + n[2] * LG[2]) * flip); return {v, z: v.reduce((a, p) => a + p[2], 0) / v.length, c: `rgb(${q.c.map((k, j) => Math.round((k * b) * (1 - dim) + [120, 70, 110][j] * dim)).join(',')})`}; }).sort((a, b) => a.z - b.z);
  const lens = rot([0, 0, 95], yaw, pit), nz = Math.max(0.05, rot([0, 0, 1], yaw, pit)[2]), ax = (Math.atan2(lens[1], lens[0]) * 180) / Math.PI, on = Math.max(0, wave(t, 5, i * 0.17));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-11 104L-7 40H7L11 104Z" fill="#4c3f63" /><path d="M-26 100H26L20 116H-20Z" fill="#2c2440" />
      <g transform="translate(0 0)">
        {f.map((q, k) => { const d = `M${q.v.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')}Z`; return <path key={k} d={d} fill={q.c} stroke={q.c} strokeWidth={1.2} strokeLinejoin="round" />; })}
        {nz > 0.12 && <g transform={`translate(${lens[0]} ${lens[1]}) rotate(${ax}) scale(${nz} 1)`}><circle r={34} fill="#1a1230" /><path d="M-24 -12L-4 -27L20 -18L27 6L10 25L-16 21Z" fill="#7a2f8e" /><path d="M-12 -10L4 -16L15 0L4 14L-10 9Z" fill="#ff4f62" opacity={0.55 + 0.45 * on} /><path d="M-20 -14L-6 -24L0 -14L-12 -6Z" fill="#ffd9e8" opacity={0.85} /></g>}
      </g>
    </g>
  );
};
const MTS = (() => { const r = mulberry32(19); return [0, 1, 2].map((l) => { const n = 13 + l * 3, p = Array.from({length: n + 1}, (_, i) => [(i / n) * (W + 200) - 100, 720 + l * 90 - r() * (190 - l * 40) * (i % 2 ? 1 : 0.4)]); return p; }); })();

export const Y311CameraFlock: React.FC = () => {
  const t = useT();
  const sag = (x: number, y: number, a: number, k: number) => y + a * (1 - ((x - 960) / 1000) ** 2) + 5 * wave(t, 2, x / 1900 + k);
  const rows = [{y: 440, a: 60, s: 0.62, n: 7, d: 0.42, k: 0.1}, {y: 640, a: 110, s: 1.12, n: 6, d: 0, k: 0.4}];
  return (
    <AbsoluteFill style={{background: '#ff9a5a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4b2c6e" /><stop offset="0.35" stopColor="#c2517a" /><stop offset="0.65" stopColor="#ff9760" /><stop offset="1" stopColor="#ffd28a" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#s)" />
        {Array.from({length: 34}, (_, i) => { const x = (i * 131) % 2000 - 40, y = (i % 5) * 150 - 60, q = 210; return <path key={i} d={`M${x} ${y}L${x + q} ${y + 60 + (i % 3) * 30}L${x + 60} ${y + 190}Z`} fill={i % 2 ? '#fff' : '#3b1f5e'} opacity={0.035 + 0.02 * wave(t, 1, i * 0.1)} />; })}
        <path d="M1500 690L1444 668L1420 610L1444 552L1500 530L1556 552L1580 610L1556 668Z" fill="#fff0bd" /><path d="M1500 530L1556 552L1580 610L1500 610Z" fill="#ffe08f" />
        {MTS.map((p, l) => <g key={l}>{p.slice(0, -1).map((a, i) => { const b = p[i + 1], c = [['#a8486f', '#8f3b67'], ['#7a3264', '#64285a'], ['#4a2050', '#3a1944']][l][i % 2]; return <path key={i} d={`M${a[0] - 1} ${a[1]}L${b[0] + 1} ${b[1]}V1090H${a[0] - 1}Z`} fill={c} />; })}</g>)}
        {rows.map((r, j) => <g key={j}>
          <path d={`M-20 ${sag(-20, r.y, r.a, r.k)}${Array.from({length: 50}, (_, i) => { const x = -20 + (i + 1) * 39.5; return `L${x} ${sag(x, r.y, r.a, r.k)}`; }).join('')}`} stroke={j ? '#1f1430' : '#5e2c57'} strokeWidth={j ? 9 : 5} fill="none" />
          {Array.from({length: r.n}, (_, i) => { const x = (j ? 150 : 230) + i * ((W - (j ? 300 : 460)) / (r.n - 1)) + ((i * 37) % 40) - 20, lag = 0.05 * Math.abs(i - r.n / 2) / r.n, a = 2 * Math.PI * (t - lag); return <Cam key={i} i={i + j * 7} t={t} x={x} y={sag(x, r.y, r.a, r.k) - 108 * r.s + 5 * wave(t, 3, i * 0.21)} s={r.s} dim={r.d} yaw={1.05 * Math.sin(a) + 0.25 * Math.sin(2 * a) + ((i * 7) % 5 - 2) * 0.05} pit={-(0.2 + 0.14 * Math.sin(a + 1))} />; })}
        </g>)}
        {/* sepasang burung sebenar terbang pergi */}
        {[0, 1, 2].map((i) => { const k = (t + i * 0.07) % 1, x = -120 + k * 2200, y = 250 - 80 * Math.sin(k * 3) + i * 44, w = wave(t, 12, i * 0.3) * 26; return <path key={i} d={`M${x - 44} ${y - w}L${x} ${y}L${x + 44} ${y - w}L${x + 6} ${y + 14}L${x - 6} ${y + 14}Z`} fill="#2b1740" />; })}
      </svg>
    </AbsoluteFill>
  );
};
