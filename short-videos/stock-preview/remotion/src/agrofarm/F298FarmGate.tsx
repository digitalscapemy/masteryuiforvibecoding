import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Sapuan dakwat berlapis: pagar besi lima palang berayun pada engsel dan membuka lorong ladang berkabus waktu subuh; tiada kenderaan, tiada orang. */
type V = [number, number, number]; // x kanan, y atas dari tanah, z jauh
const HZ = 500, F = 900, EYE = 190;
const pr = ([x, y, z]: V): [number, number, number] => { const s = F / (z + 420); return [960 + x * s, HZ + (EYE - y) * s, s]; };
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * v * (v * (v * 6 - 15) + 10); };
const rnd = mulberry32(2980);
const GL = 420, HX = -210, GZ = 330; // panjang pagar, engsel kiri, jarak
const MIST = Array.from({length: 18}, () => ({x: rnd(), y: 470 + rnd() * 240, rx: 260 + rnd() * 380, ry: 22 + rnd() * 46, o: 0.25 + rnd() * 0.4}));
const HED = [0, 1, 2, 3, 4, 5].map((k) => Array.from({length: 26}, (_, i) => ({x: i, h: rnd(), r: rnd()})));
const GRS = Array.from({length: 260}, () => ({s: rnd() > 0.5 ? 1 : -1, x: rnd(), z: rnd(), h: rnd(), p: rnd()})).sort((a, b) => b.z - a.z);
const BIRD = Array.from({length: 7}, () => ({x: rnd(), y: 120 + rnd() * 170, p: rnd(), s: 0.6 + rnd() * 0.6}));
const mix = (a: number[], b: number[], q: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * q)).join(',')})`;
const INK = [28, 52, 50], FOG = [214, 220, 200];

export const F298FarmGate: React.FC = () => {
  const t0 = useT(), t = (t0 + 0.1) % 1;
  const op = ss((t - 0.08) / 0.36) * (1 - ss((t - 0.56) / 0.38)), settle = Math.exp(-Math.max(0, t - 0.94) * 60) * 0, ang = (op * 78 + (t > 0.44 && t < 0.56 ? Math.sin((t - 0.44) * 90) * Math.exp(-(t - 0.44) * 34) * 3 : 0) + settle) * (Math.PI / 180);
  const G = (u: number, y: number): V => [HX + Math.cos(ang) * GL * u, y, GZ + Math.sin(ang) * GL * u];
  const bar = (a: V, b: V, w: number, c: string, hl: string) => { const A = pr(a), B = pr(b), wa = (w * A[2]) / 2, wb = (w * B[2]) / 2, dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l; return <g><path d={`M${A[0] + nx * wa} ${A[1] + ny * wa}L${B[0] + nx * wb} ${B[1] + ny * wb}L${B[0] - nx * wb} ${B[1] - ny * wb}L${A[0] - nx * wa} ${A[1] - ny * wa}Z`} fill={c} /><path d={`M${A[0]} ${A[1] - wa * 0.45}L${B[0]} ${B[1] - wb * 0.45}`} stroke={hl} strokeWidth={Math.max(1.5, wa * 0.42)} strokeLinecap="round" /></g>; };
  const post = (x: number, h: number, w: number) => { const [X, Y, s] = pr([x, 0, GZ]), y1 = pr([x, h, GZ])[1]; return <g><ellipse cx={X + 30} cy={Y + 4} rx={w * s * 1.5} ry={9} fill="#1c3432" opacity={0.3} /><path d={`M${X - (w * s) / 2} ${Y + 8}L${X - (w * s) / 2 + 3} ${y1 + 10}Q${X} ${y1 - 14} ${X + (w * s) / 2 - 3} ${y1 + 8}L${X + (w * s) / 2} ${Y + 8}Z`} fill="#33403a" /><path d={`M${X + (w * s) * 0.26} ${Y}V${y1 + 16}`} stroke="#f0c08a" strokeWidth={7} opacity={0.6} strokeLinecap="round" />{[0.2, 0.44, 0.7].map((q, i) => <path key={i} d={`M${X - w * s * 0.24 + i * 6} ${y1 + (Y - y1) * q}q4 26 0 54`} stroke="#16211f" strokeWidth={4} fill="none" />)}</g>; };
  const lane = (x: number) => [0, 60, 160, 320, 560, 900, 1500, 2600, 5200].map((z) => { const [X, Y] = pr([x + Math.sin(z / 900) * 90 * Math.min(1, z / 900), 0, z - 200]); return [X, Y]; });
  const LL = lane(-190), LR = lane(190), ml = lane(-120), mr = lane(120), P = (v: number[][]) => v.map((q) => q.map((n) => n.toFixed(1)).join(' ')).join('L');
  const c1 = '#b8c4bd', hl = '#fbf3de';
  return (
    <AbsoluteFill style={{background: '#dfe3cf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="k298" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9fb9b4" /><stop offset=".5" stopColor="#dfe0c6" /><stop offset="1" stopColor="#ffd9ac" /></linearGradient>
          <radialGradient id="s298"><stop offset="0" stopColor="#fff6df" /><stop offset=".2" stopColor="#ffe3b5" stopOpacity=".85" /><stop offset="1" stopColor="#ffcf96" stopOpacity="0" /></radialGradient>
          <radialGradient id="m298"><stop offset="0" stopColor="#f5f0dd" /><stop offset="1" stopColor="#f5f0dd" stopOpacity="0" /></radialGradient>
          <linearGradient id="g298" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c3cfae" /><stop offset=".35" stopColor="#84a07a" /><stop offset="1" stopColor="#2c4a40" /></linearGradient>
          <linearGradient id="l298" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3dcb4" /><stop offset=".4" stopColor="#c9ab84" /><stop offset="1" stopColor="#6d5a48" /></linearGradient>
        </defs>
        <rect width={W} height={HZ + 40} fill="url(#k298)" /><circle cx={1120} cy={440} r={430} fill="url(#s298)" opacity={0.9 + 0.06 * wave(t0, 1)} />
        {BIRD.map((b, i) => { const x = ((b.x + t0) % 1) * (W + 300) - 150, f = wave(t0, 11, b.p) * 11; return <path key={i} transform={`translate(${x} ${b.y + wave(t0, 2, b.p) * 14}) scale(${b.s})`} d={`M-30 ${-f}Q-14 ${-10 - f * 0.4} 0 2Q14 ${-10 - f * 0.4} 30 ${-f}Q12 ${-2} 0 10Q-12 ${-2} -30 ${-f}Z`} fill="#4a5f5a" opacity={0.75} />; })}
        {/* bukit dan pokok berlapis dakwat */}
        <path d="M0 470C240 400 460 420 700 452S1240 380 1500 420S1800 440 1920 410V560H0Z" fill="#b9c8b4" /><path d="M0 500C300 450 600 470 860 488S1500 440 1920 470V570H0Z" fill="#9db39e" />
        {[0, 1].map((k) => HED[k].map((h, i) => { const x = i * 80 - 30 + h.r * 40, y = 494 + k * 10; return <ellipse key={`${k}${i}`} cx={x + wave(t0, 1, h.r) * 1.5} cy={y - 14 - h.h * 26} rx={36 + h.r * 26} ry={24 + h.h * 30} fill={mix(INK, FOG, 0.72 - k * 0.12)} />; }))}
        <rect y={HZ} width={W} height={H - HZ} fill="url(#g298)" />
        {/* lorong */}
        <path d={`M${P(LL)}L${P([...LR].reverse())}Z`} fill="url(#l298)" />{[ml, mr].map((q, i) => <path key={i} d={`M${P(q.map(([x, y], k) => [x - 24 * (1 - k / 9) ** 3 * 2.2, y]))}L${P([...q].reverse().map(([x, y], k) => [x + 24 * (k / 8) ** 3 * 2.2, y]))}Z`} fill="#54463a" opacity={0.38} />)}
        {/* pagar tanaman kiri kanan menjauh */}
        {[...Array(20)].map((_, i) => 19 - i).map((i) => { const z = 60 + i * i * 9 + i * 60, q = Math.min(0.82, z / 3600), bend = Math.sin((z + 200) / 900) * 90 * Math.min(1, z / 900); return [-1, 1].map((s) => { const h = HED[2 + (i % 4)][i], [X, Y, k] = pr([s * (330 + h.r * 50) + bend, 0, z]); return <g key={`${i}${s}`} transform={`translate(${X} ${Y}) scale(${k})`}><ellipse cy={-6} rx={150} ry={16} fill="#1c3432" opacity={0.22} />{[[-66, -52, 74], [54, -58, 80], [0, -104 - h.h * 40, 78], [-24, -34, 64]].map(([x, y, r], j) => <ellipse key={j} cx={x + s * 40 + wave(t0, 1, h.r + j * 0.1) * 3} cy={y} rx={r} ry={r * 0.82} fill={mix([INK, [44, 78, 66], [70, 106, 84], [24, 44, 42]][j], FOG, q)} />)}{i % 5 === 2 && <g><path d="M-8 -90L-5 -330H9L14 -90Z" fill={mix([40, 40, 34], FOG, q)} />{[[-70, -340, 90], [60, -360, 96], [0, -430, 104]].map(([x, y, r], j) => <ellipse key={j} cx={x + wave(t0, 1, j * 0.2 + h.r) * 6} cy={y} rx={r} ry={r * 0.76} fill={mix([[38, 70, 60], [58, 94, 76], [84, 120, 90]][j], FOG, q)} />)}</g>}</g>; }); })}
        {MIST.slice(0, 10).map((m, i) => <ellipse key={i} cx={((m.x + t0) % 1) * (W + 1500) - 750} cy={m.y} rx={m.rx} ry={m.ry} fill="url(#m298)" opacity={m.o} />)}
        {/* pagar dawai sisi */}
        {[-1, 1].map((s) => <g key={s}>{[60, 105, 150].map((y) => { const A = pr([s * 236, y, GZ]), B = pr([s * 900, y, GZ - 60]); return <path key={y} d={`M${A[0]} ${A[1]}L${B[0]} ${B[1]}`} stroke="#33403a" strokeWidth={5} opacity={0.8} />; })}{[380, 560, 740].map((x) => { const A = pr([s * x, 0, GZ - (x - 236) * 0.09]), B = pr([s * x, 168, GZ - (x - 236) * 0.09]); return <path key={x} d={`M${A[0]} ${A[1]}L${B[0]} ${B[1]}`} stroke="#2b3833" strokeWidth={24} strokeLinecap="round" />; })}</g>)}
        {/* bayang pagar */}
        <path d={`M${[G(0, 0), G(1, 0), [G(1, 0)[0] - 70, 0, G(1, 0)[2] - 90] as V, [G(0, 0)[0] - 70, 0, G(0, 0)[2] - 90] as V].map((v) => pr(v).slice(0, 2).join(' ')).join('L')}Z`} fill="#1c3432" opacity={0.2} />
        {post(236, 206, 34)}
        {/* pagar besi berayun */}
        <g>{[24, 54, 84, 114, 146].map((y) => <g key={y}>{bar(G(0.02, y), G(1, y), 8, c1, hl)}</g>)}{bar(G(0.02, 24), G(0.5, 146), 7, '#9fada6', hl)}{bar(G(1, 24), G(0.5, 146), 7, '#9fada6', hl)}{bar(G(0.02, 14), G(0.02, 160), 11, '#8d9c95', hl)}{bar(G(1, 16), G(1, 154), 11, '#8d9c95', hl)}{bar(G(0.5, 24), G(0.5, 146), 7, '#8d9c95', hl)}{bar(G(0.94, 100), G(1.055, 100), 7, '#e08a4a', '#ffd3a0')}</g>
        {post(-228, 206, 34)}{[34, 138].map((y) => { const [X, Y, s] = pr([HX - 8, y, GZ]); return <rect key={y} x={X - 13 * s} y={Y - 7 * s} width={27 * s} height={13 * s} rx={5} fill="#16211f" />; })}
        {MIST.slice(10).map((m, i) => <ellipse key={i} cx={((m.x + t0) % 1) * (W + 1500) - 750} cy={m.y + 130} rx={m.rx * 1.2} ry={m.ry} fill="url(#m298)" opacity={m.o * 0.6} />)}
        {/* rumput depan */}
        {GRS.map((g, i) => { const z = -190 + g.z * 460, x = g.s * (205 + g.x * 560), [X, Y, s] = pr([x, 0, z]), h = (26 + g.h * 40) * s, w = wave(t0, 2, -X / 1500 + g.p * 0.1) * 9; return X > -40 && X < W + 40 && <path key={i} d={`M${X - 4 * s} ${Y}Q${X - 2} ${Y - h * 0.6} ${X + w - 8} ${Y - h}Q${X + 5} ${Y - h * 0.5} ${X + 4 * s} ${Y}Z`} fill={mix([[24, 48, 44], [44, 78, 62], [92, 120, 78]][i % 3], [160, 178, 140], g.z * 0.55)} />; })}
        {Array.from({length: 22}, (_, i) => <circle key={i} cx={120 + ((i * 331) % 1680)} cy={820 + ((i * 97) % 220)} r={3.4} fill="#fff6df" opacity={0.35 + 0.5 * Math.max(0, wave(t0, 2, i * 0.17))} />)}
      </svg>
    </AbsoluteFill>
  );
};
