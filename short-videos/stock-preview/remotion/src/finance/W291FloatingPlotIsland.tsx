import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pulau low-poly terapung dengan rumah kecil; ketulan tanah terlepas satu demi satu dari bawah kemudian kembali. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b), k = Math.max(0, Math.min(1, u)); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')})`; };
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const pth = (p: (readonly number[])[], z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const V3 = (x: number, y: number, z: number) => [1230 + (x - y) * 0.86, 520 + (x + y) * 0.4 - z];
const RM = (() => { const r = mulberry32(5); return seq(14).map((i) => { const a = i / 14 * TAU, R = 330 * (0.86 + r() * 0.24); return [Math.cos(a) * R, Math.sin(a) * R]; }); })();
const MD = (() => { const r = mulberry32(9); return seq(14).map((i) => { const a = (i + 0.3) / 14 * TAU, R = 210 * (0.8 + r() * 0.4); return [Math.cos(a) * R, Math.sin(a) * R, -110 - r() * 60]; }); })();
const LWR = (() => { const r = mulberry32(12); return seq(14).map((i) => { const a = (i + 0.6) / 14 * TAU, R = 100 * (0.7 + r() * 0.6); return [Math.cos(a) * R, Math.sin(a) * R, -240 - r() * 70]; }); })();
const TIP = [10, -10, -390];
type TRI = {p: number[][]; s: number; y: number; ch: number};
const TRS: TRI[] = (() => { const o: TRI[] = [], r = mulberry32(3), add = (a: number[], b: number[], c: number[], k: number) => { const n = (a[0] + b[0] + c[0] - a[1] - b[1] - c[1]) / 900; o.push({p: [a, b, c], s: 0.5 + n * 0.32 + (r() - 0.5) * 0.24, y: a[0] + a[1] + b[0] + b[1] + c[0] + c[1], ch: k}); }; for (let i = 0; i < 14; i++) { const j = (i + 1) % 14, A = [...RM[i], 0], B = [...RM[j], 0], C = MD[i], D = MD[j], E = LWR[i], F = LWR[j], g = i % 5 === 1 || i % 5 === 3 ? i : -1; add(A, B, C, -1); add(B, D, C, g); add(C, D, E, g); add(D, F, E, g + 20 > 20 && i % 2 ? g : -1); add(E, F, TIP, -1); } return o.sort((a, b) => a.y - b.y); })();
const TOPT = (() => { const r = mulberry32(7), c = [20, 10, 8]; const inr = RM.map(([x, y]) => [x * 0.52 + (r() - 0.5) * 40, y * 0.52 + (r() - 0.5) * 40, 6]); const o: {p: number[][]; k: number}[] = []; RM.forEach((q, i) => { const j = (i + 1) % 14, A = [...q, 0], B = [...RM[j], 0]; o.push({p: [A, B, inr[i]], k: r()}, {p: [B, inr[j], inr[i]], k: r()}, {p: [inr[i], inr[j], c], k: r()}); }); return o; })();
const BGT = many(4, 60, (r) => ({x: r() * W, y: r() * H, s: 90 + r() * 200, a: r() * 360, o: r() * 0.09})), ROK = many(8, 14, (r) => ({x: 200 + r() * 1600, y: 160 + r() * 760, s: 10 + r() * 26, p: r(), a: r() * 360}));
const Tree: React.FC<{x: number; y: number; h: number}> = ({x, y, h}) => { const b = V3(x, y, 6), q = 34; return <g><path d={pth([V3(x - 6, y + 6, 6), V3(x + 6, y - 6, 6), V3(x + 6, y - 6, 34), V3(x - 6, y + 6, 34)])} fill="#7a4a3a" />{[0, 1].map((k) => { const z = 28 + k * h * 0.36, w = q * (1 - k * 0.24), tp = [b[0], b[1] - z - h * 0.62], l = V3(x - w, y + w, z), m = V3(x + w * 0.9, y + w * 0.9, z), rr = V3(x + w, y - w, z); return <g key={k}><path d={pth([l, m, tp])} fill="#4fb08a" /><path d={pth([m, rr, tp])} fill="#2f7f70" /></g>; })}</g>; };

export const W291FloatingPlotIsland: React.FC = () => {
  const t = useT();
  const bob = wave(t, 1) * 16, dr = (k: number) => k < 0 ? 0 : ss(0.12 + (k % 7) * 0.04, 0.42 + (k % 7) * 0.04, t) - ss(0.6 + (k % 5) * 0.03, 0.88 + (k % 5) * 0.02, t);
  return (
    <AbsoluteFill style={{background: '#7a68c8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('bg', 2, '#5f55b8', '#9a86dc .4', '#f0a9b4 .8', '#ffd2b0')}{G('gl', '#fff0e0 0 .6', '#fff0e0 1 0')}{G('sd', '#2a1f60 0 .35', '#2a1f60 1 0')}
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />{BGT.map((b, i) => <path key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.a})`} d={`M${-b.s} ${b.s * 0.5}L0 ${-b.s * 0.7}L${b.s} ${b.s * 0.6}Z`} fill={i % 2 ? '#fff' : '#3a2f8a'} opacity={b.o} />)}<ellipse cx={1230} cy={500} rx={760} ry={560} fill="url(#gl)" />
        {[[260, 250, 1], [640, 800, 1.2], [1760, 210, 0.8], [330, 900, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.27) * 44} ${y}) scale(${s})`} opacity={0.88}><path d="M-170 30L-120 -20L-60 30Z" fill="#fff" /><path d="M-120 -20L-60 30L-20 -56Z" fill="#f3e6f7" /><path d="M-60 30L-20 -56L60 30Z" fill="#fff" /><path d="M-20 -56L60 30L70 -30Z" fill="#e6d6f0" /><path d="M60 30L70 -30L160 30Z" fill="#f7eefa" /><path d="M-170 30H160L90 56H-110Z" fill="#cfbde4" /></g>)}
        <g transform={`translate(0 ${bob})`}>
          {TRS.map((q, i) => { const d = dr(q.ch), k = q.ch, P = q.p.map((v) => V3(v[0], v[1], v[2])), cx = (P[0][0] + P[1][0] + P[2][0]) / 3, cy = (P[0][1] + P[1][1] + P[2][1]) / 3, dx = k < 0 ? 0 : (cx - 1230) * 0.5 * d, dy = d * d * (240 + (k % 4) * 60); return <g key={i}>{d > 0.01 && <path d={pth(P)} fill="#4a2f5a" />}<g transform={`translate(${dx} ${dy}) rotate(${d * (k % 2 ? 60 : -50)} ${cx} ${cy}) scale(1)`} opacity={1 - ss(0.75, 1, d)}><path d={pth(P)} fill={mix('#6a4468', '#e0a27c', q.s)} stroke={mix('#6a4468', '#e0a27c', q.s)} strokeWidth={1.4} /></g></g>; })}
          {TOPT.map((q, i) => <path key={i} d={pth(q.p.map((v) => V3(v[0], v[1], v[2])))} fill={mix('#5fae7a', '#b4e08a', q.k)} stroke={mix('#5fae7a', '#b4e08a', q.k)} strokeWidth={1.4} />)}
          <path d={pth([V3(40, 150, 7), V3(80, 140, 7), V3(150, 290, 2), V3(90, 300, 2)])} fill="#f3d9a8" /><Tree x={-190} y={-60} h={110} /><Tree x={-130} y={-170} h={136} /><Tree x={60} y={-220} h={120} />
          {(() => { const x0 = -90, x1 = 110, y0 = -90, y1 = 110, z = 8, h = 118, rz = 220, m = (x0 + x1) / 2; return <g><path d={pth([V3(x1 + 20, y0, z), V3(x1 + 150, y0 + 60, z), V3(x1 + 60, y1 + 40, z), V3(x1, y1, z)])} fill="#2f6f50" opacity={0.3} /><path d={pth([V3(x0, y1, z), V3(x1, y1, z), V3(x1, y1, h), V3(m, y1, rz - 8), V3(x0, y1, h)])} fill="#fff4e6" /><path d={pth([V3(x1, y0, z), V3(x1, y1, z), V3(x1, y1, h), V3(x1, y0, h)])} fill="#d9b8c4" /><path d={pth([V3(x0, y1, z), V3(m, y1, z), V3(x0, y1, h)])} fill="#fff" opacity={0.6} />
            <path d={pth([V3(x0 - 22, y1 + 16, h - 12), V3(m, y1 + 16, rz), V3(m, y0 - 16, rz), V3(x0 - 22, y0 - 16, h - 12)])} fill="#ff9a86" /><path d={pth([V3(x1 + 22, y1 + 16, h - 12), V3(m, y1 + 16, rz), V3(m, y0 - 16, rz), V3(x1 + 22, y0 - 16, h - 12)])} fill="#e0605a" /><path d={pth([V3(x1 + 22, y1 + 16, h - 12), V3(m, y1 + 16, rz), V3(x1 + 22, y0 - 16, h - 12)])} fill="#f07a6e" />
            <path d={pth([V3(m - 24, y1 + 1, z), V3(m + 24, y1 + 1, z), V3(m + 24, y1 + 1, 82), V3(m - 24, y1 + 1, 82)])} fill="#6a4a9a" />{[-66, 56].map((q) => <path key={q} d={pth([V3(m + q - 16, y1 + 1, 50), V3(m + q + 22, y1 + 1, 50), V3(m + q + 22, y1 + 1, 90), V3(m + q - 16, y1 + 1, 90)])} fill="#ffe08a" />)}<path d={pth([V3(x1 + 1, 40, 46), V3(x1 + 1, -30, 46), V3(x1 + 1, -30, 90), V3(x1 + 1, 40, 90)])} fill="#ffd06a" /></g>; })()}
          <Tree x={-40} y={210} h={104} /><Tree x={210} y={-70} h={118} />
        </g>
        {ROK.map((r, i) => <g key={i} transform={`translate(${r.x < 900 || r.x > 1560 ? r.x : r.x - 760} ${r.y + wave(t, 1, r.p) * 24}) rotate(${r.a + wave(t, 1, r.p + 0.2) * 20})`}><path d={`M${-r.s} 0L${-r.s * 0.2} ${-r.s}L${r.s * 0.9} ${-r.s * 0.3}L${r.s * 0.5} ${r.s * 0.8}Z`} fill="#c98a86" /><path d={`M${-r.s} 0L${-r.s * 0.2} ${-r.s}L${r.s * 0.1} ${r.s * 0.1}Z`} fill="#f0b8a0" /><path d={`M${r.s * 0.9} ${-r.s * 0.3}L${r.s * 0.5} ${r.s * 0.8}L${r.s * 0.1} ${r.s * 0.1}Z`} fill="#8a5a80" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
