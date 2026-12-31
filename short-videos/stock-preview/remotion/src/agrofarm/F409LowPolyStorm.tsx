import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Low-poly: ribut supersel berputar atas dataran gandum, dua sambaran kilat. */
type V3 = [number, number, number];
const r = mulberry32(409);
const NA = 42, NR = 13;
// profil awan: jejari dan tinggi dari pangkal ke puncak (anvil)
const PROF = [[0, 0.02], [250, 0], [330, 0.06], [420, 0.14], [470, 0.22], [500, 0.32], [490, 0.42], [540, 0.52], [640, 0.62], [820, 0.74], [1000, 0.84], [900, 0.95], [0, 1]];
const n3 = (a: number, k: number) => 0.5 * Math.sin(3 * a + k * 1.3) + 0.35 * Math.sin(6 * a - k * 2.1) + 0.3 * Math.sin(9 * a + k * 0.7) + 0.28 * Math.sin(15 * a + k * 3.3);
const flash = (t: number, c: number) => { const d = t - c; return d < 0 || d > 0.07 ? 0 : Math.abs(Math.sin((d / 0.07) * Math.PI * 2.5)) * (1 - d / 0.07) ; };
const BOLTS = [{x: 690, c: 0.22, s: 7}, {x: 1130, c: 0.68, s: 19}].map((b) => { const q = mulberry32(b.s); let x = b.x, y = 560; const p = [[x, y]]; while (y < 850) { y += 22 + q() * 26; x += (q() - 0.5) * 70; p.push([x, Math.min(850, y)]); } const br = [3, 6].map((i) => { let [a, c] = p[i]; const o = [[a, c]]; for (let k = 0; k < 4; k++) { a += (i % 2 ? 1 : -1) * (14 + q() * 30); c += 14 + q() * 22; o.push([a, c]); } return o; }); return {...b, p, br}; });
const poly = (p: number[][]) => p.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ');
const mix = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * k);
const css = (c: number[]) => `rgb(${c.map((v) => Math.max(0, Math.min(255, Math.round(v)))).join(',')})`;
// langit
const SX = 16, SY = 7, sky = Array.from({length: SY + 1}, (_, j) => Array.from({length: SX + 1}, (_, i) => [(i / SX) * W + (i % SX ? (r() - 0.5) * 70 : 0), (j / SY) * 800 + (j % SY ? (r() - 0.5) * 60 : 0)]));
const skyCol = (y: number) => (y < 0.62 ? mix([38, 32, 74], [98, 74, 124], y / 0.62) : mix([98, 74, 124], [255, 178, 104], (y - 0.62) / 0.38));
const jit = Array.from({length: 900}, () => (r() - 0.5));
// tanah
const GX = 26, GZ = 11, HOR = 780;
const gv = Array.from({length: GZ + 1}, (_, j) => Array.from({length: GX + 1}, (_, i) => { const d = (j / GZ) ** 1.9, y = HOR + d * 320; return {x: W / 2 + (i / GX - 0.5) * (2200 + d * 2600) + (r() - 0.5) * (50 + 100 * d), y: y + (j && j < GZ ? (r() - 0.5) * 34 * d : 0), q: r()}; }));
const CROPS = [[232, 178, 74], [206, 148, 58], [126, 146, 72], [240, 196, 98], [160, 116, 60]];

export const F409LowPolyStorm: React.FC = () => {
  const t = useT(), f0 = flash(t, BOLTS[0].c), f1 = flash(t, BOLTS[1].c), F = Math.max(f0, f1), rot = (t * TAU) / 3, CX = 900;
  const P: V3[][] = PROF.map(([R, h], k) => Array.from({length: NA}, (_, i) => {
    const a = (i / NA) * TAU + (k % 2) * (TAU / NA / 2), q = a - rot * (1 + 0), n = n3(q + k * 0.12, k), rr = R * (1 + 0.14 * n) * (1 + 0.012 * wave(t, 1, k * 0.1));
    return [Math.cos(a) * rr, 590 - h * 560 - n * 20 * (h > 0.02 && h < 1 ? 1 : 0), Math.sin(a) * rr] as V3;
  }));
  const L = [-0.62, 0.35, 0.7];
  const faces: {p: number[][]; z: number; c: string}[] = [];
  const pr = (v: V3) => { const s = 1 / (1 - v[2] / 5200); return [CX + v[0] * s, v[1] + v[2] * 0.055 * (0.5 - (590 - v[1]) / 560) * -2, v[2]]; };
  for (let k = 0; k < NR - 1; k++) for (let i = 0; i < NA; i++) {
    const a = P[k][i], b = P[k][(i + 1) % NA], c = P[k + 1][i], d = P[k + 1][(i + 1) % NA];
    for (const [u, v, w] of k % 2 ? [[a, b, d], [a, d, c]] : [[a, b, c], [b, d, c]]) {
      const e1 = [v[0] - u[0], v[1] - u[1], v[2] - u[2]], e2 = [w[0] - u[0], w[1] - u[1], w[2] - u[2]];
      let n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]; const l = Math.hypot(...n) || 1; n = n.map((x) => x / l);
      const mx = (u[0] + v[0] + w[0]) / 3, mz = (u[2] + v[2] + w[2]) / 3; if (n[0] * mx + n[2] * mz < 0) n = n.map((x) => -x);
      if (mz < -60 && k > 1) continue;
      const lit = Math.max(0, n[0] * L[0] - n[1] * -L[1] * -1 + n[2] * L[2]), low = Math.max(0, 1 - k / 5), my = (u[1] + v[1] + w[1]) / 3;
      let col = mix([58, 50, 92], [186, 170, 206], lit * 0.95); col = mix(col, [240, 150, 110], low * 0.42 * Math.max(0, -n[0] * 0.6 + 0.4)); col = mix(col, [44, 36, 70], my > 520 ? 0.35 : 0);
      col = mix(col, [236, 230, 255], F * (0.2 + 0.7 * low));
      faces.push({p: [pr(u), pr(v), pr(w)], z: mz, c: css(col)});
    }
  }
  faces.sort((a, b) => a.z - b.z);
  return (
    <AbsoluteFill style={{background: '#2a2450'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="rn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5b5288" stopOpacity="0.85" /><stop offset="1" stopColor="#a98fae" stopOpacity="0.1" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#f4eaff" stopOpacity="0.95" /><stop offset="0.3" stopColor="#cbb6ff" stopOpacity="0.45" /><stop offset="1" stopColor="#cbb6ff" stopOpacity="0" /></radialGradient>
        </defs>
        {sky.slice(0, -1).flatMap((row, j) => row.slice(0, -1).flatMap((a, i) => { const b = row[i + 1], c = sky[j + 1][i], d = sky[j + 1][i + 1]; return [[a, b, c], [b, d, c]].map((q, k) => { const y = (q[0][1] + q[1][1] + q[2][1]) / 2400, sun = Math.exp(-(((q[0][0] - 250) / 600) ** 2)) * Math.max(0, y - 0.55); let c2 = skyCol(y).map((v) => v * (1 + 0.1 * jit[j * 40 + i * 2 + k])); c2 = mix(c2, [255, 224, 150], sun * 1.3); c2 = mix(c2, [214, 200, 255], F * 0.3); const cc = css(c2); return <polygon key={`${i}-${j}-${k}`} points={poly(q)} fill={cc} stroke={cc} strokeWidth={1.2} />; }); }))}
        {[[0, 720, 260, 760], [180, 700, 520, 770], [1240, 706, 1640, 772], [1500, 690, 1960, 770]].map(([a, b, c, d], i) => <g key={i}><polygon points={`${a - 60},${d + 20} ${(a + c) / 2},${b} ${(a + c) / 2 + 40},${d + 20}`} fill="#6c5486" /><polygon points={`${(a + c) / 2},${b} ${c + 60},${d + 20} ${(a + c) / 2 + 40},${d + 20}`} fill="#4f3f70" /></g>)}
        {gv.slice(0, -1).flatMap((row, j) => row.slice(0, -1).flatMap((a, i) => { const b = row[i + 1], c = gv[j + 1][i], d = gv[j + 1][i + 1], cr = CROPS[(Math.floor(i / 3) * 7 + Math.floor(j / 3) * 3) % 5]; return [[a, b, c], [b, d, c]].map((q, k) => { const mx = (q[0].x + q[1].x + q[2].x) / 3, sh = Math.exp(-(((mx - CX) / 620) ** 2)) * 0.5 * Math.exp(-j / 9), g = 0.86 + 0.24 * q[k].q + 0.1 * wave(t, 2, -mx / 900 + j * 0.13); let c2 = mix(cr.map((v) => v * g), [70, 54, 96], sh + 0.12 * (1 - j / GZ)); c2 = mix(c2, [235, 225, 255], F * 0.42 * Math.exp(-(((mx - (f0 > f1 ? BOLTS[0].x : BOLTS[1].x)) / 480) ** 2))); const cc = css(c2); return <polygon key={`${i}-${j}-${k}`} points={q.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')} fill={cc} stroke={cc} strokeWidth={1.2} />; }); }))}
        <polygon points={`640,560 1180,560 1230,800 560,800`} fill="url(#rn)" />
        {Array.from({length: 60}, (_, i) => { const p = (t * 5 + jit[i] + 1) % 1, x = 620 + ((i * 97) % 560) - p * 24; return <polygon key={i} points={`${x},${560 + p * 220} ${x + 3},${560 + p * 220} ${x - 5},${606 + p * 200}`} fill="#cfc4ea" opacity={0.45 * Math.sin(Math.PI * p)} />; })}
        {BOLTS.map((b, i) => { const f = i ? f1 : f0; return f > 0.02 ? <g key={i} opacity={Math.min(1, f * 1.6)}><ellipse cx={b.x} cy={600} rx={420} ry={300} fill="url(#gl)" /><ellipse cx={b.p[b.p.length - 1][0]} cy={850} rx={260} ry={46} fill="url(#gl)" /><polyline points={poly(b.p)} fill="none" stroke="#c9b5ff" strokeWidth={17} opacity={0.5} strokeLinejoin="bevel" /><polyline points={poly(b.p)} fill="none" stroke="#fffdf0" strokeWidth={7} strokeLinejoin="bevel" />{b.br.map((q, k) => <polyline key={k} points={poly(q)} fill="none" stroke="#f3eaff" strokeWidth={4} strokeLinejoin="bevel" />)}</g> : null; })}
        {faces.map((f, i) => <polygon key={i} points={poly(f.p)} fill={f.c} stroke={f.c} strokeWidth={1} />)}
        <g transform="translate(1560 850)"><polygon points="-60,0 -60,-50 0,-50 0,0" fill="#a5382f" /><polygon points="0,0 0,-50 70,-60 70,-6" fill="#6e2430" /><polygon points="-68,-48 -30,-92 0,-48" fill="#c4493a" /><polygon points="-30,-92 0,-48 76,-58 44,-100" fill="#4d3b56" /><polygon points="92,-6 92,-96 122,-98 122,-8" fill="#b3a5bb" /><polygon points="92,-96 107,-116 122,-98" fill="#7f7396" /></g>
      </svg>
    </AbsoluteFill>
  );
};
