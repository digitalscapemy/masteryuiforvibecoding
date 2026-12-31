import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Low-poly: katak di atas pad teratai, pundi suara mengembang dan riak air merebak. */
type P = [number, number];
const sh = (h: string, k: number) => `rgb(${[1, 3, 5].map((i) => Math.max(0, Math.min(255, Math.round(parseInt(h.slice(i, i + 2), 16) * k)))).join(',')})`;
/** Pecahkan poligon cembung kepada faset segi tiga dari titik terang. */
const Facet: React.FC<{p: P[]; c: string; m?: P; seed?: number; lo?: number; hi?: number}> = ({p, c, m, seed = 1, lo = 0.78, hi = 1.22}) => {
  const g: P = m ?? [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length], r = mulberry32(seed);
  const ys = p.map((q) => q[1]), y0 = Math.min(...ys), y1 = Math.max(...ys), xs = p.map((q) => q[0]), x0 = Math.min(...xs), x1 = Math.max(...xs);
  return <g strokeLinejoin="round">{p.map((q, i) => { const n = p[(i + 1) % p.length], h: P = [(q[0] + n[0]) / 2 * 0.55 + g[0] * 0.45, (q[1] + n[1]) / 2 * 0.55 + g[1] * 0.45], j = r() * 0.12; const k = (a: P, b: P, d: P) => { const cy = (a[1] + b[1] + d[1]) / 3, cx = (a[0] + b[0] + d[0]) / 3; return sh(c, hi - (hi - lo) * (0.7 * ((cy - y0) / (y1 - y0 || 1)) + 0.3 * ((cx - x0) / (x1 - x0 || 1))) + j - 0.05); };
    return <React.Fragment key={i}>{([[q, n, h], [q, h, g], [n, g, h]] as P[][]).map((f, z) => <path key={z} d={`M${f.map((v) => v.map((w) => w.toFixed(1)).join(' ')).join('L')}Z`} fill={k(f[0], f[1], f[2])} stroke={k(f[0], f[1], f[2])} strokeWidth={1.4} />)}</React.Fragment>; })}</g>;
};
const mir = (p: P[]): P[] => p.map(([x, y]) => [-x, y] as P).reverse();
const rr = mulberry32(6);
const GX = 13, GY = 7, GRID = Array.from({length: GY + 1}, (_, j) => Array.from({length: GX + 1}, (_, i) => ({x: -80 + i * 162 + (rr() - 0.5) * 70, y: 560 + j * 82 + (rr() - 0.5) * 34, ph: rr()})));
const BGP = Array.from({length: 7}, (_, j) => Array.from({length: 14}, (_, i) => ({x: -80 + i * 162 + (rr() - 0.5) * 90, y: -30 + j * 104 + (rr() - 0.5) * 50, c: rr()})));
export const F330FrogPad: React.FC = () => {
  const t = useT();
  const FX = 1240, FY = 700;
  const c = (t * 3) % 1, puff = c < 0.62 ? Math.pow(Math.sin((c / 0.62) * Math.PI), 0.7) : 0; // 3 kali berbunyi
  const br = wave(t, 3, -0.1) * 5, bl = ((t * 2 + 0.3) % 1) < 0.045 ? 0.12 : 1;
  const sac: P[] = Array.from({length: 11}, (_, i) => { const a = (i / 11) * TAU; return [Math.cos(a) * (62 + 108 * puff), -26 + 62 * puff + Math.sin(a) * (34 + 92 * puff)] as P; });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#1d4d4a'}}>
      {/* latar hutan berfaset */}
      {BGP.slice(0, -1).map((row, j) => row.slice(0, -1).map((a, i) => { const b = row[i + 1], d = BGP[j + 1][i], e = BGP[j + 1][i + 1], v = 1.25 - j * 0.09 + a.c * 0.22 - Math.abs(i - 3) * 0.045; return <React.Fragment key={`${i}-${j}`}><path d={`M${a.x} ${a.y}L${b.x} ${b.y}L${e.x} ${e.y}Z`} fill={sh('#5fa06a', v)} stroke={sh('#5fa06a', v)} /><path d={`M${a.x} ${a.y}L${e.x} ${e.y}L${d.x} ${d.y}Z`} fill={sh('#4b8f66', v)} stroke={sh('#4b8f66', v)} /></React.Fragment>; }))}
      {/* buluh/rumput berfaset */}
      {[70, 190, 280, 1660, 1760, 1870].map((x, i) => { const w = wave(t, 1, i * 0.18) * 14, h = 420 + (i * 71) % 150; return <g key={i}><path d={`M${x - 16} 640L${x + w} ${640 - h}L${x} 640Z`} fill="#2f6b46" /><path d={`M${x} 640L${x + w} ${640 - h}L${x + 16} 640Z`} fill="#1f5038" /><path d={`M${x - 60} 650L${x - 90 + w} ${640 - h * 0.6}L${x - 40} 650Z`} fill="#3c7d4e" /></g>; })}
      {/* air berfaset beralun */}
      {GRID.slice(0, -1).map((row, j) => row.slice(0, -1).map((a, i) => { const pt = (q: {x: number; y: number; ph: number}) => { const d = Math.hypot(q.x - FX, (q.y - 860) * 2); return [q.x, q.y + 7 * Math.sin(TAU * (3 * t - d / 520)), Math.cos(TAU * (3 * t - d / 520))] as const; }; const A = pt(a), B = pt(row[i + 1]), D = pt(GRID[j + 1][i]), E = pt(GRID[j + 1][i + 1]); const k1 = 0.98 + (A[2] + B[2] - 2 * E[2]) * 0.09 - j * 0.045, k2 = 0.9 + (A[2] + D[2] - 2 * E[2]) * 0.09 - j * 0.045; return <React.Fragment key={`${i}-${j}`}><path d={`M${A[0]} ${A[1]}L${B[0]} ${B[1]}L${E[0]} ${E[1]}Z`} fill={sh('#3fa8a4', k1)} stroke={sh('#3fa8a4', k1)} /><path d={`M${A[0]} ${A[1]}L${E[0]} ${E[1]}L${D[0]} ${D[1]}Z`} fill={sh('#36989c', k2)} stroke={sh('#36989c', k2)} /></React.Fragment>; }))}
      {[0, 1, 2, 3].map((i) => { const u = (t * 3 + i / 4) % 1; const n = 14; return <path key={i} d={`M${Array.from({length: n}, (_, k) => { const a = (k / n) * TAU; return `${FX + Math.cos(a) * (430 + u * 460)} ${880 + Math.sin(a) * (130 + u * 150)}`; }).join('L')}Z`} fill="none" stroke="#d6fff0" strokeWidth={7 * (1 - u) + 1} strokeLinejoin="round" opacity={0.65 * (1 - u) * Math.min(1, u * 7)} />; })}
      {/* pad */}
      <g transform={`translate(${FX} ${884 + wave(t, 3) * 5}) rotate(${wave(t, 1) * 1.2})`}>
        <g opacity={0.35} transform="translate(-26 34)"><path d={`M${Array.from({length: 13}, (_, k) => { const a = 0.24 + (k / 12) * (TAU - 0.48); return `${Math.cos(a) * 450} ${Math.sin(a) * 128}`; }).join('L')}L40 0Z`} fill="#0c3a3c" /></g>
        {Array.from({length: 12}, (_, k) => { const a = 0.24 + (k / 12) * (TAU - 0.48), b = 0.24 + ((k + 1) / 12) * (TAU - 0.48); const s = 0.95 + 0.2 * Math.cos(a + 2.4) + (k % 2) * 0.05; return <React.Fragment key={k}><path d={`M40 0L${Math.cos(a) * 450} ${Math.sin(a) * 128}L${Math.cos(b) * 450} ${Math.sin(b) * 128}Z`} fill={sh('#7cc04a', s)} stroke={sh('#7cc04a', s)} /><path d={`M${Math.cos(a) * 450} ${Math.sin(a) * 128}L${Math.cos(b) * 450} ${Math.sin(b) * 128}l0 ${Math.sin(b) > 0 ? 16 : 0}L${Math.cos(a) * 450} ${Math.sin(a) * 128 + (Math.sin(a) > 0 ? 16 : 0)}Z`} fill="#3f7f34" /></React.Fragment>; })}
      </g>
      {/* katak */}
      <g transform={`translate(${FX} ${FY + wave(t, 3) * 5})`}>
        <path d="M-330 196L0 150L330 196L190 236H-190Z" fill="#1f4a24" opacity={0.45} />
        {[1, -1].map((s) => { const f = (p: P[]) => (s > 0 ? p : mir(p)); return <g key={s}><Facet p={f([[120, 20], [232, -30], [318, 40], [306, 128], [196, 176], [108, 150]])} c="#4f9a3a" seed={3} m={[s * 226, 50]} /><Facet p={f([[196, 150], [318, 132], [392, 190], [330, 214], [220, 208]])} c="#5fae42" seed={5} />{[330, 362, 390].map((x, i) => <circle key={i} cx={s * (x + 8)} cy={196 + (i - 1) * 9} r={11} fill="#a6dc6a" />)}</g>; })}
        <Facet p={[[-196, 60], [-150 - br, -30], [0, -60], [150 + br, -30], [196, 60], [170, 160], [70, 196], [-70, 196], [-170, 160]]} c="#e4e69a" seed={8} m={[0, 60]} lo={0.72} />
        {[1, -1].map((s) => { const f = (p: P[]) => (s > 0 ? p : mir(p)); return <g key={s}><Facet p={f([[112, 40], [176, 26], [196, 110], [150, 190], [104, 184]])} c="#5fae42" seed={11} /><Facet p={f([[92, 176], [160, 178], [206, 216], [140, 226], [70, 214]])} c="#76c24e" seed={12} />{[96, 140, 188].map((x, i) => <circle key={i} cx={s * x} cy={218 - Math.abs(i - 1) * 4} r={11} fill="#b4e67a" />)}</g>; })}
        {/* pundi suara */}
        <Facet p={sac} c="#ffb26b" seed={2} m={[-24, -40 + 40 * puff]} lo={0.7} hi={1.16} />{puff > 0.2 && <path d={`M${-60 * puff} ${-14 + 4 * puff}L${-34 * puff} ${-44 * puff + 6}`} stroke="#fff" strokeWidth={12 * puff} strokeLinecap="round" opacity={0.75} />}
        {/* kepala */}
        <Facet p={[[-214, -76], [-160, -164], [-60, -196], [60, -196], [160, -164], [214, -76], [140, -30], [0, -10 + 4 * puff], [-140, -30]]} c="#6cbb45" seed={9} m={[-10, -120]} />
        <path d={`M-196 -70L-96 -48L0 ${-34 + 6 * puff}L96 -48L196 -70`} stroke="#2a5c24" strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d="M-26 -118l8 6M26 -118l-8 6" stroke="#2a5c24" strokeWidth={9} strokeLinecap="round" />
        {[1, -1].map((s) => <g key={s} transform={`translate(${s * 118} -186)`}><Facet p={[[-62, 34], [-54, -26], [-16, -62], [32, -56], [62, -14], [58, 36]]} c="#7ccb50" seed={15} /><g transform={`scale(1 ${bl})`}><path d="M-38 -4L-20 -36H20L38 -4L20 28H-20Z" fill="#ffd34a" /><path d="M-38 -4L-20 -36H20L0 -4Z" fill="#ffe788" /><path d="M-24 -4L0 -17L24 -4L0 9Z" fill="#14231c" /><path d="M-18 -20l10 -8l6 8z" fill="#fff" /></g></g>)}
      </g>
      {/* kunang-kunang bersegi */}
      {Array.from({length: 18}, (_, i) => { const o = Math.max(0, wave(t, 2, i * 0.29)), x = 80 + (i * 211) % 1000 + wave(t, 1, i * 0.1) * 36, y = 90 + (i * 137) % 480 + wave(t, 1, i * 0.23) * 30; return <path key={i} transform={`translate(${x} ${y}) rotate(${45 + i * 20}) scale(${0.5 + o})`} d="M-9 -9H9V9H-9Z" fill="#fff6a8" opacity={o} />; })}
    </svg>
  );
};
void H;
