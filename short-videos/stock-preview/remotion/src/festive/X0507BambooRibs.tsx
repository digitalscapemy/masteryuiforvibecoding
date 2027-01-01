import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], close = false) => {
  const n = p.length, g = (i: number) => close ? p[(i + n) % n] : p[clamp(i, 0, n - 1)];
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`; }
  return d + (close ? 'Z' : '');
};
const leaf = (l: number, w: number) => `M0 0C${f1(l * 0.25)} ${f1(-w)} ${f1(l * 0.75)} ${f1(-w * 0.8)} ${f1(l)} 0C${f1(l * 0.75)} ${f1(w * 0.8)} ${f1(l * 0.25)} ${f1(w)} 0 0Z`;
const Svg: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <radialGradient id="hi" cx="0.34" cy="0.28" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id="sh" cx="0.4" cy="0.35" r="0.68"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0620" stopOpacity="0.55" /></radialGradient>
        <radialGradient id="sd"><stop offset="0" stopColor="#05030f" stopOpacity="0.55" /><stop offset="0.6" stopColor="#05030f" stopOpacity="0.22" /><stop offset="1" stopColor="#05030f" stopOpacity="0" /></radialGradient>
      </defs>
      {children}
    </svg>
  </AbsoluteFill>
);
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;
const Shade: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => <ellipse cx={x} cy={y} rx={w} ry={h} fill="url(#sd)" opacity={o} />;

export const X0507BambooRibs: React.FC = () => {
  const t = useT(), k = ss(0.06, 0.42, t) * (1 - ss(0.68, 0.96, t)), X = 1240, Y = 540, N = 16, a0 = t * TAU / 16 * 2, sk = ss(0.42, 0.52, t) * (1 - ss(0.6, 0.68, t));
  const rib = (i: number) => { const a = (i / N) * TAU + a0, st = ((i * 7) % N) / N * 0.3, u = ss(st, st + 0.7, k), out = (1 - u) * 300, bend = u, P = ar(17, (j) => { const v = (j / 16) * 2 - 1, r = 66 + 250 * Math.sqrt(Math.max(0, 1 - v * v * 0.965)) * bend + (1 - bend) * 120, x = Math.sin(a) * (r + out), z = Math.cos(a) * (r + out); return [X + x, Y + v * 265 * lerp(1.12, 1, bend) + z * 0.14]; }); return {z: Math.cos(a), P, i}; };
  const R = ar(N, rib).sort((a, b) => a.z - b.z), hoop = (y: number, r: number, o: number, f: boolean, w = 15) => { const P = ar(25, (i) => { const a = (f ? -Math.PI / 2 : Math.PI / 2) + (i / 24) * Math.PI; return [X + Math.sin(a) * r, y + Math.cos(a) * r * 0.16]; }); return <g opacity={o}><path d={sm(P)} stroke="#7a5524" strokeWidth={w + 4} fill="none" /><path d={sm(P)} stroke={f ? '#e0bd74' : '#a8803c'} strokeWidth={w} fill="none" />{f && <path d={sm(P.map((p) => [p[0], p[1] - w * 0.25]))} stroke="#fff0c4" strokeWidth={w * 0.2} fill="none" opacity={0.7} />}</g>; }, ht = (1 - k) * 150;
  const HP = [[-225, 128], [-120, 290], [0, 322], [120, 290], [225, 128]];
  return (
    <Svg bg="#f4ead4">
      <defs><Rg id="bg" a={[0.64, 0.5, 0.8]} s={[[0, '#fffaea'], [0.55, '#f2e3c2'], [1, '#d6b882']]} /></defs><Full f="url(#bg)" />{ar(24, (i) => <path key={i} d={`M${i * 84} 0V1080`} stroke="#c9a868" strokeWidth={1.6} opacity={0.24} />)}
      {[[90, 1.1], [230, 0.9], [400, 1]].map(([x, s], i) => <g key={i}>{ar(8, (j) => <g key={j}><path d={`M${x - 24 * s} ${j * 150 - 40}C${x - 19 * s} ${j * 150} ${x - 19 * s} ${j * 150 + 70} ${x - 24 * s} ${j * 150 + 106}H${x + 24 * s}C${x + 19 * s} ${j * 150 + 70} ${x + 19 * s} ${j * 150} ${x + 24 * s} ${j * 150 - 40}Z`} fill={['#a9bf72', '#b9cc86', '#9ab265'][i]} opacity={0.5} /><path d={`M${x - 26 * s} ${j * 150 - 38}H${x + 26 * s}`} stroke="#7a9148" strokeWidth={6} opacity={0.5} strokeLinecap="round" /></g>)}{[200, 560, 800].map((y, j) => <g key={y} transform={`translate(${x + 20} ${y + i * 50}) rotate(${f1(20 + j * 14 + wave(t, 1, i * 0.2 + j * 0.3) * 6)})`}><path d={leaf(150, 17)} fill="#7f9c4c" opacity={0.5} /><path d={leaf(120, 14)} fill="#95b05c" opacity={0.5} transform="rotate(28)" /></g>)}</g>)}
      <Shade x={X} y={960} w={lerp(560, 330, k)} h={38} o={0.75} /><path d={`M${X} 60V1020`} stroke="#a8803c" strokeWidth={2.4} strokeDasharray="20 9 4 9" opacity={f1(0.7 * (1 - k))} />
      {HP.map(([y, r], i) => <g key={i}>{hoop(Y + y * (1 + (1 - k) * 0.52), r + (1 - k) * 40, 1, false)}</g>)}
      {R.filter((r) => r.z < 0).map((r) => <g key={r.i}><path d={sm(r.P)} stroke="#6e4c1e" strokeWidth={14} fill="none" strokeLinecap="round" /><path d={sm(r.P)} stroke="#b08a48" strokeWidth={10} fill="none" strokeLinecap="round" /></g>)}
      {sk > 0.01 && <g opacity={f1(sk)}><Glow x={X} y={Y} r={430} c="#ffb04a" o={0.9} /><ellipse cx={X} cy={Y} rx={322} ry={262} fill="#e2402c" opacity={0.62} /><ellipse cx={X} cy={Y} rx={170} ry={220} fill="#ffb45a" opacity={0.45} /></g>}
      {HP.map(([y, r], i) => <g key={i}>{hoop(Y + y * (1 + (1 - k) * 0.52), r + (1 - k) * 40, 1, true)}</g>)}
      {R.filter((r) => r.z >= 0).map((r) => <g key={r.i}><path d={sm(r.P)} stroke="#7a5524" strokeWidth={17} fill="none" strokeLinecap="round" /><path d={sm(r.P)} stroke="#e6c47c" strokeWidth={12} fill="none" strokeLinecap="round" /><path d={sm(r.P.map((p) => [p[0] - 2.5, p[1]]))} stroke="#fff3cc" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.8} /></g>)}
      {k > 0.96 && HP.slice(1, 4).map(([y, r], i) => R.filter((q) => q.z > 0.1).map((q) => { const a = (q.i / N) * TAU + a0; return <path key={i + '-' + q.i} d={`M${f1(X + Math.sin(a) * r - 9)} ${f1(Y + y + Math.cos(a) * r * 0.16 - 9)}l18 18m0 -18l-18 18`} stroke="#b3382a" strokeWidth={5} strokeLinecap="round" opacity={f1((k - 0.96) * 25)} />; }))}
      {[[-1, 290], [1, 290]].map(([s, y], i) => <g key={i} transform={`translate(0 ${f1(s * ht * 1.3)})`}><path d={`M${X - 96} ${Y + s * y - 24}C${X - 96} ${Y + s * y - 4} ${X + 96} ${Y + s * y - 4} ${X + 96} ${Y + s * y - 24}V${Y + s * y + 20}C${X + 96} ${Y + s * y + 42} ${X - 96} ${Y + s * y + 42} ${X - 96} ${Y + s * y + 20}Z`} fill="#8a3a1e" /><ellipse cx={X} cy={Y + s * y - 24} rx={96} ry={17} fill="#b8582c" /><path d={`M${X - 90} ${Y + s * y}Q${X} ${Y + s * y + 20} ${X + 90} ${Y + s * y}`} stroke="#f0c46a" strokeWidth={5} fill="none" /></g>)}
    </Svg>
  );
};
