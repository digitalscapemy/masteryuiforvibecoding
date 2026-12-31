import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kepala kuda low-poly: jaring Delaunay dalam garis bentuk, cahaya studio mengelilingi faset, surai kristal beralun. */
type P = [number, number];
const r = mulberry32(650);
const OUT: P[] = [[1010, 226], [1052, 150], [1086, 92], [1104, 168], [1112, 232], [1160, 262], [1210, 312], [1262, 380], [1322, 452], [1384, 520], [1424, 566], [1438, 612], [1424, 654], [1388, 676], [1350, 680], [1326, 702], [1290, 696], [1246, 660], [1196, 632], [1142, 622], [1098, 636], [1074, 690], [1068, 770], [1086, 860], [1120, 960], [1160, 1090], [560, 1090], [590, 960], [630, 830], [680, 700], [740, 570], [806, 450], [876, 350], [944, 272]];
const inside = ([x, y]: P, q = OUT) => { let c = false; for (let i = 0, j = q.length - 1; i < q.length; j = i++) if (q[i][1] > y !== q[j][1] > y && x < ((q[j][0] - q[i][0]) * (y - q[i][1])) / (q[j][1] - q[i][1]) + q[i][0]) c = !c; return c; };
const edge = ([x, y]: P) => { let m = 1e9; OUT.forEach((a, i) => { const b = OUT[(i + 1) % OUT.length], dx = b[0] - a[0], dy = b[1] - a[1], u = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy))); m = Math.min(m, Math.hypot(x - a[0] - u * dx, y - a[1] - u * dy)); }); return m; };
const delaunay = (p: P[]) => {
  const n = p.length, q: P[] = [...p, [-9000, -9000], [9000, -9000], [0, 14000]];
  let T: number[][] = [[n, n + 1, n + 2]];
  const circ = (t: number[], d: P) => { const [a, b, c] = t.map((i) => q[i]), D = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1])), s = (v: P) => v[0] ** 2 + v[1] ** 2, ux = (s(a) * (b[1] - c[1]) + s(b) * (c[1] - a[1]) + s(c) * (a[1] - b[1])) / D, uy = (s(a) * (c[0] - b[0]) + s(b) * (a[0] - c[0]) + s(c) * (b[0] - a[0])) / D; return Math.hypot(d[0] - ux, d[1] - uy) < Math.hypot(a[0] - ux, a[1] - uy); };
  for (let i = 0; i < n; i++) { const bad = T.filter((t) => circ(t, q[i])), E: [number, number][] = []; bad.forEach((t) => [[0, 1], [1, 2], [2, 0]].forEach(([a, b]) => { const k = E.findIndex((e) => (e[0] === t[b] && e[1] === t[a]) || (e[0] === t[a] && e[1] === t[b])); if (k >= 0) E.splice(k, 1); else E.push([t[a], t[b]]); })); T = T.filter((t) => !bad.includes(t)); E.forEach((e) => T.push([e[0], e[1], i])); }
  return T.filter((t) => t.every((i) => i < n));
};
const FEAT: P[] = [[1118, 372], [1156, 354], [1180, 384], [1148, 402], [1360, 590], [1384, 606], [1366, 626], [1070, 470], [1030, 560], [1100, 540], [1240, 470], [1290, 560], [1050, 300], [1000, 420]];
const PTS: P[] = [...OUT, ...FEAT];
for (let k = 0; k < 4000 && PTS.length < 185; k++) { const p: P = [560 + r() * 880, 100 + r() * 990]; if (inside(p) && edge(p) > 16 && PTS.every((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) > (p[0] > 1050 && p[1] < 700 ? 38 : 58))) PTS.push(p); }
const HGT = PTS.map((p, i) => (i < OUT.length ? 0 : Math.min(150, Math.sqrt(edge(p)) * 13) + (r() - 0.5) * 34));
const TRI = delaunay(PTS).filter((t) => inside([(PTS[t[0]][0] + PTS[t[1]][0] + PTS[t[2]][0]) / 3, (PTS[t[0]][1] + PTS[t[1]][1] + PTS[t[2]][1]) / 3])).map((t) => {
  const [a, b, c] = t.map((i) => [PTS[i][0], PTS[i][1], HGT[i]]), u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
  let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const l = Math.hypot(...n) * (n[2] < 0 ? -1 : 1); n = n.map((x) => x / l);
  return {t, n, x: (a[0] + b[0] + c[0]) / 3, y: (a[1] + b[1] + c[1]) / 3};
});
const BGP: P[] = Array.from({length: 13 * 8}, (_, i) => [(i % 13) * 175 - 90 + (r() - 0.5) * 110, Math.floor(i / 13) * 175 - 70 + (r() - 0.5) * 110]);
const BGT = delaunay(BGP).map((t) => ({t, k: r(), x: (BGP[t[0]][0] + BGP[t[1]][0] + BGP[t[2]][0]) / 3, y: (BGP[t[0]][1] + BGP[t[1]][1] + BGP[t[2]][1]) / 3}));
const mix = (a: number[], b: number[], u: number) => a.map((v, i) => v + (b[i] - v) * u);
const RAMP = [[14, 18, 46], [31, 42, 98], [74, 48, 140], [178, 58, 134], [240, 110, 92], [255, 190, 104], [255, 240, 200]];
const ramp = (v: number) => { const u = Math.max(0, Math.min(0.9999, v)) * (RAMP.length - 1), i = Math.floor(u); return `rgb(${mix(RAMP[i], RAMP[i + 1], u - i).map(Math.round).join(',')})`; };
const MANE = Array.from({length: 30}, (_, i) => { const q = i / 29, k = [[1040, 214], [960, 262], [870, 356], [800, 462], [730, 590], [660, 750], [610, 900]], u = q * 5.999, j = Math.floor(u), f = u - j; return {x: k[j][0] + (k[j + 1][0] - k[j][0]) * f + r() * 16, y: k[j][1] + (k[j + 1][1] - k[j][1]) * f, l: 150 + r() * 130, a: 2.62 + r() * 0.5 - q * 0.42, w: 34 + r() * 24, q, s: r()}; });

export const F065LowPolyHorse: React.FC = () => {
  const t = useT(), a = TAU * t, L = [Math.cos(a) * 0.72, -0.35 + Math.sin(a) * 0.42, 0.62], ll = Math.hypot(...L);
  const V = PTS.map((p, i): P => { const h = Math.max(0, (1000 - p[1]) / 900), s = wave(t, 1, 0.1) * 13 * h; return [p[0] + s + (i >= OUT.length ? wave(t, 1, i * 0.13) * 2.4 : 0), p[1] + wave(t, 1, 0.35) * 5 * h]; });
  const lit = (n: number[]) => Math.max(0, (n[0] * L[0] + n[1] * L[1] + n[2] * L[2]) / ll);
  return (
    <AbsoluteFill style={{background: '#0a1230'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="g"><stop offset="0" stopColor="#5fd0d6" stopOpacity="0.5" /><stop offset="1" stopColor="#5fd0d6" stopOpacity="0" /></radialGradient><radialGradient id="v" cx="0.55" cy="0.45" r="0.75"><stop offset="0.5" stopColor="#050a1e" stopOpacity="0" /><stop offset="1" stopColor="#050a1e" stopOpacity="0.75" /></radialGradient></defs>
        {BGT.map((q, i) => { const d = Math.hypot(q.x - 960 - Math.cos(a) * 420, q.y - 440 - Math.sin(a) * 260), v = Math.max(0, 1 - d / 1050) * 0.75 + q.k * 0.16, c = mix([9, 24, 58], [46, 150, 164], v).map(Math.round).join(','); return <path key={i} d={`M${q.t.map((j) => BGP[j].join(' ')).join('L')}Z`} fill={`rgb(${c})`} stroke={`rgb(${c})`} strokeWidth={1.4} />; })}
        <circle cx={960 + Math.cos(a) * 420} cy={440 + Math.sin(a) * 260} r={640} fill="url(#g)" />
        {/* surai kristal */}
        {MANE.map((m, i) => { const h = Math.max(0, (1000 - m.y) / 900), x = m.x + wave(t, 1, 0.1) * 13 * h, w = (k: number) => wave(t, 2, -m.q * 0.9 - k * 0.22 + m.s * 0.12) * 0.16 * (1 + k), p = (k: number): P => { const an = m.a + w(k); return [x + Math.cos(an) * m.l * k, m.y + Math.sin(an) * m.l * k * 0.9 + k * k * 46]; }, nx = Math.sin(m.a) * m.w * 0.6, ny = -Math.cos(m.a) * m.w * 0.6, [b, c] = [p(0.5), p(1)], v = 0.28 + 0.5 * Math.max(0, wave(t, 1, -m.q * 0.5 + m.s * 0.3)); return (
          <g key={i} strokeWidth={1}><path d={`M${x + nx + 20} ${m.y + ny}L${b[0] + nx * 0.8} ${b[1] + ny * 0.8}L${b[0]} ${b[1]}L${x + 20} ${m.y}Z`} fill={ramp(v)} stroke={ramp(v)} /><path d={`M${x - nx + 20} ${m.y - ny}L${b[0] - nx * 0.8} ${b[1] - ny * 0.8}L${b[0]} ${b[1]}L${x + 20} ${m.y}Z`} fill={ramp(v * 0.6)} stroke={ramp(v * 0.6)} /><path d={`M${b[0] + nx * 0.8} ${b[1] + ny * 0.8}L${c[0]} ${c[1]}L${b[0]} ${b[1]}Z`} fill={ramp(v * 1.2)} stroke={ramp(v * 1.2)} /><path d={`M${b[0] - nx * 0.8} ${b[1] - ny * 0.8}L${c[0]} ${c[1]}L${b[0]} ${b[1]}Z`} fill={ramp(v * 0.76)} stroke={ramp(v * 0.76)} /></g>); })}
        {TRI.map((q, i) => { const v = 0.05 + lit(q.n) ** 1.5 * 0.92, c = ramp(v); return <path key={i} d={`M${q.t.map((j) => V[j].map((z) => z.toFixed(1)).join(' ')).join('L')}Z`} fill={c} stroke={c} strokeWidth={1.4} strokeLinejoin="round" />; })}
        {/* mata + lubang hidung ikut jaring */}
        {(() => { const e = (k: number) => V[OUT.length + k]; const bl = 1 - Math.pow(Math.max(0, wave(t, 1, 0.55)), 120) * 0.9; const c = [(e(0)[0] + e(2)[0]) / 2, (e(1)[1] + e(3)[1]) / 2]; return <g><path d={`M${e(0)}L${c[0]} ${c[1] - 26 * bl}L${e(2)}L${c[0]} ${c[1] + 22 * bl}Z`} fill="#060818" /><path d={`M${c[0] + 2} ${c[1] - 16 * bl}l16 ${8 * bl}l-14 ${5 * bl}Z`} fill="#ffe9c4" /><path d={`M${e(4)}L${e(5)}L${e(6)}Z`} fill="#0a0a20" /><path d={`M${V[14]}L${V[15][0] - 8} ${V[15][1] - 18}L${V[17][0] - 40} ${V[17][1] - 30}`} stroke="#0a0a20" strokeWidth={5} fill="none" /></g>; })()}
        {/* serpihan melayang */}
        {Array.from({length: 26}, (_, i) => { const p = (t + i / 26) % 1, x = 120 + ((i * 263) % 1700), s = (8 + (i % 5) * 5) * Math.sin(p * Math.PI), g = TAU * (t * (1 + (i % 3)) + i * 0.2); return <path key={i} d={`M${x + Math.cos(g) * s} ${1080 - p * 1100 + Math.sin(g) * s}L${x + Math.cos(g + 2.2) * s} ${1080 - p * 1100 + Math.sin(g + 2.2) * s}L${x + Math.cos(g + 4) * s * 0.7} ${1080 - p * 1100 + Math.sin(g + 4) * s * 0.7}Z`} fill={ramp(0.45 + 0.4 * Math.sin(g))} opacity={0.8} />; })}
        <rect width={W} height={H} fill="url(#v)" />
      </svg>
    </AbsoluteFill>
  );
};
