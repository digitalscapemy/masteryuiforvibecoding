import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Hologram wireframe bank berputar di atas meja: satu tiang gagal menyala merah, garis imbas menyapu ke atas. */
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const pth = (p: (readonly number[])[], z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
type V3 = [number, number, number];
const E: {a: V3; b: V3; k: number}[] = (() => { const o: {a: V3; b: V3; k: number}[] = [], L3 = (a: V3, b: V3, k = 0) => o.push({a, b, k}), box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, k = 0) => { [[x0, z0], [x1, z0], [x1, z1], [x0, z1]].forEach(([x, z], i, r) => { const [u, w] = r[(i + 1) % 4]; L3([x, y0, z], [u, y0, w], k); L3([x, y1, z], [u, y1, w], k); L3([x, y0, z], [x, y1, z], k); }); };
  box(-270, 270, 0, 18, -190, 190); box(-250, 250, 18, 36, -170, 170); box(-250, 250, 246, 276, -170, 170); box(-150, 150, 36, 246, -100, 100);
  const col = (x: number, z: number, k: number) => { const n = 8, R = 19; for (let i = 0; i < n; i++) { const p = (q: number, y: number): V3 => [x + Math.cos(q / n * TAU) * R, y, z + Math.sin(q / n * TAU) * R]; L3(p(i, 36), p(i, 246), k); [36, 106, 176, 246].forEach((y) => L3(p(i, y), p(i + 1, y), k)); } };
  [-215, -129, -43, 43, 129, 215].forEach((x, i) => { col(x, -140, i === 3 ? 1 : 0); col(x, 140, 0); }); [-215, 215].forEach((x) => [-50, 50].forEach((z) => col(x, z, 0)));
  const A: V3 = [0, 386, -170], B: V3 = [0, 386, 170]; L3(A, B); [[-262, -170], [262, -170]].forEach(([x, z]) => L3([x, 276, z], A)); [[-262, 170], [262, 170]].forEach(([x, z]) => L3([x, 276, z], B)); for (let i = 1; i < 7; i++) { const z = -170 + i * 48.6; L3([-262, 276, z], [0, 386, z]); L3([262, 276, z], [0, 386, z]); } for (let i = 1; i < 4; i++) { const u = i / 4; [-1, 1].forEach((s) => L3([s * 262 * (1 - u), 276 + 110 * u, -170], [s * 262 * (1 - u), 276 + 110 * u, 170])); } return o; })();
const PT = many(4, 90, (r) => ({a: r() * TAU, r: 60 + r() * 330, p: r(), k: 1 + Math.floor(r() * 2), s: 1.5 + r() * 3}));

export const W250HologramBank: React.FC = () => {
  const t = useT();
  const an = t * TAU, SC = 1.42, CX = 1270, CY = 790, pr = ([x, y, z]: V3) => { const X = x * Math.cos(an) + z * Math.sin(an), Z = -x * Math.sin(an) + z * Math.cos(an), p = 1500 / (1500 + Z); return [CX + X * SC * p, CY - y * SC * p - Z * 0.36 * p, Z] as const; };
  const sy = fr(t * 3) * 420, al = 0.55 + 0.45 * wave(t, 6);
  const bk: string[] = ['', '', '', '']; E.forEach((e) => { const a = pr(e.a), b = pr(e.b), z = (a[2] + b[2]) / 2; if (e.k) { bk[3] += `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`; return; } bk[z > 90 ? 0 : z > -60 ? 1 : 2] += `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`; });
  const ring = (r: number, y: number) => pth(seq(48).map((i) => { const p = pr([Math.cos(i / 48 * TAU) * r, y, Math.sin(i / 48 * TAU) * r]); return [p[0], p[1]]; }));
  return (
    <AbsoluteFill style={{background: '#04080f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {G('bg', '#0b2a3d', '#06131f .55', '#03060c')}{L('bm', 1, '#2fd8ff 0 0', '#2fd8ff 1 .3')}{G('gl', '#2fd8ff 0 .75', '#2fd8ff .4 .25', '#2fd8ff 1 0')}{G('rg', '#ff3048 0 .7', '#ff3048 1 0')}{L('tb', 1, '#1a2836', '#070c13')}
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />{seq(17).map((i) => <path key={i} d={`M${960 + (i - 8) * 90} 700L${960 + (i - 8) * 420} 1080`} stroke="#2fd8ff" strokeWidth={2} opacity={0.12} />)}{seq(7).map((i) => <path key={i} d={`M0 ${705 + i * i * 9}H1920`} stroke="#2fd8ff" strokeWidth={2} opacity={0.11} />)}
        <ellipse cx={CX} cy={950} rx={560} ry={92} fill="#02050a" opacity={0.8} /><path d="M790 868L840 980H1700L1750 868Z" fill="url(#tb)" /><ellipse cx={CX} cy={868} rx={480} ry={98} fill="#101c28" stroke="#2f4a60" strokeWidth={5} /><ellipse cx={CX} cy={862} rx={400} ry={76} fill="#071420" stroke="#2fd8ff" strokeWidth={4} opacity={0.9} /><ellipse cx={CX} cy={858} rx={420} ry={90} fill="url(#gl)" />
        <path d={`M900 858L${CX - 560} 150H${CX + 560}L1640 858Z`} fill="url(#bm)" opacity={0.42 + 0.05 * wave(t, 9)} />
        {[330, 380].map((r, i) => <path key={r} d={ring(r, 0)} fill="none" stroke="#2fd8ff" strokeWidth={3 - i} strokeDasharray={i ? '18 14' : undefined} opacity={0.6} />)}
        {[0, 1, 2].map((i) => <g key={i} fill="none" strokeLinejoin="round"><path d={bk[i]} stroke="#2fd8ff" strokeWidth={7} opacity={[0.05, 0.1, 0.17][i]} /><path d={bk[i]} stroke={['#1a8fb8', '#3fd0f5', '#b9f4ff'][i]} strokeWidth={[1.4, 1.9, 2.6][i]} opacity={[0.55, 0.8, 1][i]} /></g>)}
        {(() => { const [x, y] = pr([43, 141, -140]); return <circle cx={x} cy={y} r={190} fill="url(#rg)" opacity={al * 0.8} />; })()}<path d={bk[3]} stroke="#ff3048" strokeWidth={10} opacity={0.3 * al} fill="none" /><path d={bk[3]} stroke="#ff8a96" strokeWidth={3} fill="none" />
        <path d={ring(330, sy)} fill="#2fd8ff" opacity={0.12 * Math.sin(sy / 420 * Math.PI)} /><path d={ring(330, sy)} fill="none" stroke="#d6faff" strokeWidth={4} opacity={Math.sin(sy / 420 * Math.PI)} />
        {PT.map((p, i) => { const u = fr(p.p + t * p.k), q = pr([Math.cos(p.a) * p.r, u * 460, Math.sin(p.a) * p.r]); return <circle key={i} cx={q[0]} cy={q[1]} r={p.s} fill="#9ff0ff" opacity={Math.sin(u * Math.PI) * 0.75} />; })}
        {(() => { const [x, y] = pr([43, 246, -140]); return <g opacity={0.9}><path d={`M${x} ${y}L820 330H640`} stroke="#ff8a96" strokeWidth={3} fill="none" /><circle cx={x} cy={y} r={9} fill="#fff" /><rect x={330} y={262} width={310} height={136} rx={8} fill="#2a0a14" stroke="#ff5468" strokeWidth={3} />{seq(12).map((i) => <rect key={i} x={350 + i * 23} y={376 - (0.25 + 0.75 * Math.abs(Math.sin(i * 1.3 + 1))) * 88 * (0.75 + 0.25 * wave(t, 3, i * 0.13))} width={14} height={(0.25 + 0.75 * Math.abs(Math.sin(i * 1.3 + 1))) * 88 * (0.75 + 0.25 * wave(t, 3, i * 0.13))} fill="#ff5468" />)}</g>; })()}
      </svg>
    </AbsoluteFill>
  );
};
