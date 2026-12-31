import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Isometrik mekanikal: penggelek memerah tebu, jus mengalir ke jag. */
const OX = 960, OY = 640, C = 0.866, S = 0.5;
const P = (x: number, y: number, z: number) => [OX + (x - y) * C, OY + (x + y) * S - z];
const pg = (...q: number[][]) => q.map((v, i) => `${i ? 'L' : 'M'}${v[0].toFixed(1)} ${v[1].toFixed(1)}`).join('') + 'Z';
const Box: React.FC<{x: number; y: number; z: number; w: number; d: number; h: number; c: [string, string, string]}> = ({x, y, z, w, d, h, c}) => (<g>
  <path d={pg(P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h))} fill={c[0]} />
  <path d={pg(P(x, y + d, z + h), P(x + w, y + d, z + h), P(x + w, y + d, z), P(x, y + d, z))} fill={c[1]} />
  <path d={pg(P(x + w, y, z + h), P(x + w, y + d, z + h), P(x + w, y + d, z), P(x + w, y, z))} fill={c[2]} /></g>);
const fr = (x: number, y: number, z: number) => { const p = P(x, y, z); return `matrix(${C} ${S} 0 1 ${p[0]} ${p[1]})`; }; // satah xz (menghadap kiri bawah)
const Roller: React.FC<{x: number; z: number; r: number; a: number; y0: number; y1: number}> = ({x, z, r, a, y0, y1}) => { const n = 28; const pt = (q: number, y: number) => P(x + Math.cos(q) * r, y, z + Math.sin(q) * r);
  return (<g>{Array.from({length: n}, (_, i) => { const q0 = (i / n) * TAU + (a % (TAU / n * 2)), q1 = q0 + TAU / n, m = (q0 + q1) / 2; const nx = Math.cos(m), nz = Math.sin(m); if (nx * 0.61 + nz * 0.58 < -0.05) return null; const l = Math.max(0, nz * 0.75 + nx * 0.25); return <path key={i} d={pg(pt(q0, y0), pt(q1, y0), pt(q1, y1), pt(q0, y1))} fill={i % 2 ? `rgb(${120 + l * 110},${132 + l * 108},${140 + l * 104})` : `rgb(${80 + l * 110},${94 + l * 108},${104 + l * 104})`} />; })}<g transform={fr(x, y1, z)}><circle r={r} fill="#8d9aa3" /><circle r={r * 0.4} fill="#59666f" /></g></g>); };
const Gear: React.FC<{x: number; y: number; z: number; r: number; n: number; a: number; c: string; c2: string}> = ({x, y, z, r, n, a, c, c2}) => { let d = ''; for (let i = 0; i < n; i++) for (const [f, k] of [[0, 0.86], [0.14, 1.06], [0.38, 1.06], [0.52, 0.86]]) { const q = ((i + f) / n) * TAU; d += `${d ? 'L' : 'M'}${(Math.cos(q) * r * k).toFixed(1)} ${(Math.sin(q) * r * k).toFixed(1)}`; } d += 'Z'; return (<g><g transform={fr(x, y, z)}><path d={d} transform={`rotate(${a})`} fill={c2} /></g><g transform={fr(x, y + 14, z)}><g transform={`rotate(${a})`}><path d={d} fill={c} /><circle r={r * 0.64} fill={c2} />{Array.from({length: n / 4}, (_, i) => <rect key={i} x={-r * 0.09} y={-r * 0.66} width={r * 0.18} height={r * 0.66} fill={c} transform={`rotate(${i * (1440 / n)})`} />)}<circle r={r * 0.24} fill={c} /><circle r={r * 0.1} fill={c2} /></g></g></g>); };
const Cane: React.FC<{y: number; z: number; x0: number; x1: number; off: number; r: number}> = ({y, z, x0, x1, off, r}) => { const a = P(x0, y, z), b = P(x1, y, z), J = 130; const js = []; for (let k = -2; k < 14; k++) { const x = x0 + k * J + (off % J); if (x > x0 && x < x1) js.push(x); } return (<g strokeLinecap="butt"><path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke="#4c7a22" strokeWidth={r * 2} /><path d={`M${a[0]} ${a[1] - r * 0.35}L${b[0]} ${b[1] - r * 0.35}`} stroke="#8dbb3c" strokeWidth={r * 1.1} /><path d={`M${a[0]} ${a[1] - r * 0.6}L${b[0]} ${b[1] - r * 0.6}`} stroke="#cfe57e" strokeWidth={r * 0.34} />{js.map((x, i) => { const p = P(x, y, z); return <g key={i} transform={`translate(${p[0]} ${p[1]}) rotate(30)`}><rect x={-6} y={-r * 1.04} width={12} height={r * 2.08} rx={4} fill="#e9dc9a" /><rect x={5} y={-r} width={5} height={r * 2} fill="#3a5f18" opacity={0.6} /></g>; })}</g>); };

export const M074SugarcanePress: React.FC = () => {
  const t = useT(), a = 90 * t * 2, ar = (a * Math.PI) / 180 , off = 130 * 4 * t;
  return (
    <AbsoluteFill style={{background: '#f7cf4a'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <rect width={W} height={H} fill="#f9d558" />
        <path d={pg(P(-760, -560, -140), P(700, -560, -140), P(700, 560, -140), P(-760, 560, -140))} fill="#f3bd2f" /><path d={pg(P(-700, -500, -140), P(640, -500, -140), P(640, 500, -140), P(-700, 500, -140))} fill="none" stroke="#fbe38c" strokeWidth={6} strokeDasharray="26 18" strokeDashoffset={-44 * 4 * t} />
        <path d={pg(P(-250, -140, -140), P(330, -140, -140), P(420, 330, -140), P(-160, 330, -140))} fill="#d99a1a" opacity={0.7} />
        {/* tapak */}
        <Box x={-250} y={-150} z={-140} w={500} d={300} h={110} c={['#2f8a6a', '#1c6b50', '#14513d']} />
        {[-180, 0, 180].map((x) => <g key={x} transform={fr(x, 150, -86)}><rect x={-64} y={-34} width={128} height={68} rx={8} fill="#14513d" /><circle cx={-46} cy={-18} r={5} fill="#f7cf4a" /><circle cx={46} cy={18} r={5} fill="#f7cf4a" /></g>)}
        <Box x={-268} y={-168} z={-30} w={536} d={336} h={22} c={['#e5eee9', '#b5c7be', '#93a89d']} />
        {/* palung jus */}
        <path d={pg(P(-120, -100, -7), P(200, -100, -7), P(200, 100, -7), P(-120, 100, -7))} fill="#8aa838" /><path d={pg(P(-104, -88, -7), P(188, -88, -7), P(188, 88, -7), P(-104, 88, -7))} fill="#c8dd5a" />{[0, 1, 2].map((i) => { const p = (2 * t + i / 3) % 1, q = P(40, 0, -7); return <ellipse key={i} cx={q[0]} cy={q[1]} rx={20 + p * 120} ry={(20 + p * 120) * 0.57} fill="none" stroke="#f3fbc0" strokeWidth={5} opacity={1 - p} />; })}
        {/* plat belakang */}
        <Box x={-150} y={-150} z={-8} w={300} d={26} h={350} c={['#ee6a4a', '#d24a34', '#a5321f']} />
        {/* ampas keluar kanan */}
        <g>{[-50, 20].map((y, i) => { const q0 = P(60, y, 176), q1 = P(330, y, 150), q2 = P(470, y, -60 + wave(t, 2, i * 0.3) * 6); return <g key={i}><path d={`M${q0[0]} ${q0[1]}L${q1[0]} ${q1[1]}Q${q2[0] - 14} ${q2[1] - 150} ${q2[0]} ${q2[1]}`} stroke="#b9a75a" strokeWidth={34} fill="none" /><path d={`M${q0[0]} ${q0[1] - 5}L${q1[0]} ${q1[1] - 5}Q${q2[0] - 14} ${q2[1] - 155} ${q2[0]} ${q2[1]}`} stroke="#efe3a4" strokeWidth={22} fill="none" strokeDasharray="46 6 20 8" strokeDashoffset={-80 * 5 * t} /></g>; })}</g>
        <Roller x={-10} z={92} r={76} a={-ar * 2} y0={-124} y1={122} />
        {/* tirai jus */}
        {Array.from({length: 9}, (_, i) => { const y = -96 + i * 24; return [0, 1].map((k) => { const p = (4 * t + i * 0.37 + k * 0.5) % 1, q = P(74, y, 92 - p * p * 96); return <path key={`${i}${k}`} transform={`translate(${q[0]} ${q[1]})`} d="M0 -26C6 -8 10 -2 10 5A10 10 0 0 1 -10 5C-10 -2 -6 -8 0 -26Z" fill="#dff06a" stroke="#8aa838" strokeWidth={2} />; }); })}
        {/* tebu masuk */}
        <Cane y={-50} z={176} x0={-900} x1={-20} off={off} r={24} /><Cane y={20} z={176} x0={-960} x1={-20} off={off + 60} r={25} />
        <Roller x={-10} z={256} r={76} a={ar * 2} y0={-124} y1={122} />
        {/* plat depan + gear */}
        <Box x={-150} y={124} z={-8} w={300} d={26} h={350} c={['#ff8a66', '#ea5a3e', '#b53a26']} />
        <g transform={fr(0, 150, 167)}>{[[-132, -156], [132, -156], [-132, 156], [132, 156]].map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r={9} fill="#ffd0b8" />)}</g>
        <Gear x={-10} y={152} z={256} r={84} n={16} a={-a} c="#ffd34a" c2="#c98f12" /><Gear x={-10} y={152} z={92} r={84} n={16} a={a + 5} c="#e5eee9" c2="#7f958a" />
        {/* cerat + jag */}
        {(() => { const s = P(300, 0, -34), e = P(300, 0, -140); return <g><Box x={262} y={-24} z={-44} w={56} d={48} h={24} c={['#e5eee9', '#b5c7be', '#93a89d']} /><ellipse cx={e[0]} cy={e[1] + 8} rx={104} ry={56} fill="#b57d10" opacity={0.5} />
          <path d={`M${e[0] - 78} ${e[1] - 128}V${e[1]}A78 42 0 0 0 ${e[0] + 78} ${e[1]}V${e[1] - 128}Z`} fill="#fff" opacity={0.35} /><path d={`M${e[0] - 70} ${e[1] - 78}V${e[1]}A70 37 0 0 0 ${e[0] + 70} ${e[1]}V${e[1] - 78}Z`} fill="#b9d043" /><path d={`M${e[0] + 20} ${e[1] - 60}V${e[1] + 34}Q${e[0] + 66} ${e[1] + 24} ${e[0] + 70} ${e[1]}V${e[1] - 78}Z`} fill="#8aa838" opacity={0.6} /><ellipse cx={e[0]} cy={e[1] - 78} rx={70} ry={37} fill="#e6f48a" />{[0, 1].map((i) => { const p = (3 * t + i / 2) % 1; return <ellipse key={i} cx={e[0]} cy={e[1] - 78} rx={10 + p * 56} ry={(10 + p * 56) * 0.52} fill="none" stroke="#fff" strokeWidth={4} opacity={1 - p} />; })}
          <path d={`M${s[0] - 13} ${s[1]}Q${s[0] - 12 + wave(t, 4) * 3} ${(s[1] + e[1]) / 2} ${e[0] - 9} ${e[1] - 78}H${e[0] + 9}Q${s[0] + 12 + wave(t, 4, 0.2) * 3} ${(s[1] + e[1]) / 2} ${s[0] + 13} ${s[1]}Z`} fill="#d6e95e" /><ellipse cx={e[0]} cy={e[1] - 128} rx={78} ry={42} fill="none" stroke="#fff" strokeWidth={8} /><path d={`M${e[0] + 78} ${e[1] - 110}C${e[0] + 136} ${e[1] - 116} ${e[0] + 134} ${e[1] - 20} ${e[0] + 78} ${e[1] - 20}`} stroke="#fff" strokeWidth={14} fill="none" opacity={0.85} /></g>; })()}
        {/* batang tebu simpanan */}
        {[0, 1, 2].map((i) => <Cane key={i} y={400 + i * 52} z={-116} x0={-480} x1={60} off={i * 40 + 30} r={23} />)}<Cane y={426} z={-76} x0={-460} x1={80} off={80} r={23} />
      </svg>
    </AbsoluteFill>
  );
};
