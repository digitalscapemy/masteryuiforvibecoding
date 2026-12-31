import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Sfera armilari 3D: jalur emas diunjur sebagai kuad berlorek, sangkar dalaman berputar satu pusingan pada paksi condong. */
type V = [number, number, number];
const rx = ([x, y, z]: V, a: number): V => [x, y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
const ry = ([x, y, z]: V, a: number): V => [x * Math.cos(a) + z * Math.sin(a), y, -x * Math.sin(a) + z * Math.cos(a)];
const rz = ([x, y, z]: V, a: number): V => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a), z];
const CX = 1290, CY = 455;
const proj = ([x, y, z]: V) => { const k = 1500 / (1500 - z); return [CX + x * k, CY + y * k]; };
const N = 72;
type Ring = {r: number; w: number; pose: (v: V) => V; spin: boolean; hue: number; off?: number};
const RINGS: Ring[] = [
  {r: 345, w: 30, pose: (v) => rx(v, Math.PI / 2), spin: false, hue: 0},
  {r: 318, w: 26, pose: (v) => v, spin: true, hue: 1},
  {r: 312, w: 18, pose: (v) => rx(v, Math.PI / 2), spin: true, hue: 0},
  {r: 312, w: 18, pose: (v) => ry(rx(v, Math.PI / 2), Math.PI / 2), spin: true, hue: 0},
  {r: 300, w: 44, pose: (v) => rx(v, 0.41), spin: true, hue: 2},
  {r: 285, w: 14, pose: (v) => v, spin: true, hue: 0, off: -122}, {r: 285, w: 14, pose: (v) => v, spin: true, hue: 0, off: 122},
];
const COL = [[232, 176, 84], [214, 146, 58], [70, 190, 186]];
const STARS = (() => { const r = mulberry32(21); return Array.from({length: 170}, () => ({x: r() * W, y: r() * H * 0.95, s: 0.6 + r() * 1.9, p: r(), k: 1 + Math.floor(r() * 3)})); })();

export const M255ArmillarySphere: React.FC = () => {
  const t = useT(), sp = t * TAU;
  const cage = (v: V, spin: boolean): V => rx(rz(spin ? ry(v, sp) : v, -0.42), -0.3);
  const quads: {z: number; d: string; c: string; o?: number}[] = [];
  RINGS.forEach((R) => {
    const r2 = R.off ? Math.sqrt(R.r * R.r - R.off * R.off) : R.r;
    for (let i = 0; i < N; i++) {
      const a0 = (i / N) * TAU, a1 = ((i + 1.06) / N) * TAU, f = (a: number, h: number) => cage(R.pose([r2 * Math.cos(a), h + (R.off ?? 0), r2 * Math.sin(a)]), R.spin);
      const P = [f(a0, -R.w / 2), f(a1, -R.w / 2), f(a1, R.w / 2), f(a0, R.w / 2)], m = (a0 + a1) / 2;
      const n0 = f(m, 0), c0 = cage(R.pose([0, R.off ?? 0, 0]), R.spin), n = [n0[0] - c0[0], n0[1] - c0[1], n0[2] - c0[2]].map((q) => q / r2);
      const inside = n[2] < 0, l = Math.abs(n[0] * -0.5 + n[1] * -0.62 + n[2] * 0.6), sh = (inside ? 0.28 : 0.42) + l * 0.55 + Math.pow(l, 10) * 0.7, b = COL[R.hue];
      quads.push({z: n0[2], c: `rgb(${b.map((q) => Math.min(255, Math.round(q * sh))).join()})`, d: 'M' + P.map((v) => proj(v).map((q) => q.toFixed(1)).join(' ')).join('L') + 'Z'});
      if (R.hue === 2 ? i % 3 === 0 : i % 6 === 0) { const q0 = f(a0, -R.w * 0.34), q1 = f(a0, R.w * 0.34), A = proj(q0), B = proj(q1); quads.push({z: n0[2] + 0.5, c: '', d: `M${A[0]} ${A[1]}L${B[0]} ${B[1]}`}); }
    }
  });
  quads.sort((a, b) => a.z - b.z);
  const mid = quads.findIndex((q) => q.z > 0), draw = (q: (typeof quads)[0], i: number) => q.c ? <path key={i} d={q.d} fill={q.c} stroke={q.c} strokeWidth={0.8} /> : <path key={i} d={q.d} stroke="#ffeebb" strokeWidth={2.4} opacity={0.75} />;
  const n = proj(cage([0, -400, 0], true)), s = proj(cage([0, 400, 0], true));
  const pl = [0, 1, 2].map((i) => { const a = sp * (i + 1) + i * 2, v = cage([(105 + i * 42) * Math.cos(a), 0, (105 + i * 42) * Math.sin(a)], false); return {v, p: proj(v), r: [11, 16, 13][i], c: ['#ff9d6b', '#7fe0d6', '#e8dcff'][i]}; });
  const Planet = ({q}: {q: (typeof pl)[0]}) => <g><circle cx={q.p[0]} cy={q.p[1]} r={q.r} fill={q.c} /><circle cx={q.p[0] + q.r * 0.3} cy={q.p[1] + q.r * 0.3} r={q.r * 0.75} fill="#0a1538" opacity={0.35} /></g>;
  return (
    <AbsoluteFill style={{background: '#070d2b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.67" cy="0.42" r="0.8"><stop offset="0" stopColor="#2c4a9c" /><stop offset="0.4" stopColor="#152661" /><stop offset="1" stopColor="#060a22" /></radialGradient>
          <radialGradient id="ea" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#bdf7ff" /><stop offset="0.35" stopColor="#2f8fc4" /><stop offset="1" stopColor="#071b4a" /></radialGradient>
          <linearGradient id="br" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4a2c0a" /><stop offset="0.3" stopColor="#ffdf95" /><stop offset="0.55" stopColor="#b77c2c" /><stop offset="1" stopColor="#3b2208" /></linearGradient>
          <radialGradient id="hl"><stop offset="0" stopColor="#ffd98a" stopOpacity="0.35" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {STARS.map((q, i) => <circle key={i} cx={q.x} cy={q.y} r={q.s} fill="#dfe8ff" opacity={0.45 + 0.4 * wave(t, q.k, q.p)} />)}
        <g fill="none" stroke="#8fb0ff" strokeOpacity={0.09} strokeWidth={2}>{[420, 500, 580, 680].map((r) => <circle key={r} cx={CX} cy={CY} r={r} />)}{Array.from({length: 24}, (_, i) => <path key={i} transform={`rotate(${i * 15} ${CX} ${CY})`} d={`M${CX} ${CY - 420}L${CX + 60} ${CY - 550}L${CX} ${CY - 680}L${CX - 60} ${CY - 550}Z`} />)}</g>
        <path d="M0 985C600 965 1300 965 1920 985V1080H0Z" fill="#050920" /><ellipse cx={CX} cy={1000} rx={430} ry={34} fill="url(#hl)" />
        {/* dudukan: tangkai dan lengan separuh bulatan */}
        <ellipse cx={CX} cy={1006} rx={210} ry={24} fill="#000" opacity={0.6} />
        <path d={`M${CX - 180} 1000C${CX - 170} 950 ${CX - 60} 960 ${CX - 34} 920C${CX - 20} 895 ${CX - 22} 870 ${CX - 16} 838H${CX + 16}C${CX + 22} 870 ${CX + 20} 895 ${CX + 34} 920C${CX + 60} 960 ${CX + 170} 950 ${CX + 180} 1000Z`} fill="url(#br)" /><ellipse cx={CX} cy={900} rx={40} ry={13} fill="url(#br)" stroke="#ffe7ad" strokeWidth={2} />
        <path d={`M${CX - 385} ${CY}A385 385 0 0 0 ${CX + 385} ${CY}`} fill="none" stroke="#5b390e" strokeWidth={24} /><path d={`M${CX - 385} ${CY}A385 385 0 0 0 ${CX + 385} ${CY}`} fill="none" stroke="#e0aa50" strokeWidth={13} /><path d={`M${CX - 388} ${CY}A388 388 0 0 0 ${CX + 200} ${CY + 332}`} fill="none" stroke="#fff0be" strokeWidth={3} />
        <path d={`M${CX - 392} ${CY}m-14 0a14 14 0 1 0 28 0a14 14 0 1 0 -28 0M${CX + 378} ${CY}m-7 0a14 14 0 1 0 28 0a14 14 0 1 0 -28 0`} fill="url(#br)" />
        {quads.slice(0, mid).map(draw)}
        {pl.filter((q) => q.v[2] < 0).map((q, i) => <Planet key={i} q={q} />)}
        <path d={`M${s[0]} ${s[1]}L${n[0]} ${n[1]}`} stroke="#6b4210" strokeWidth={11} /><path d={`M${s[0] - 2} ${s[1]}L${n[0] - 2} ${n[1]}`} stroke="#ffdf95" strokeWidth={4} />
        <circle cx={CX} cy={CY} r={170} fill="url(#hl)" /><circle cx={CX} cy={CY} r={62} fill="url(#ea)" />
        <g transform={`translate(${CX} ${CY}) rotate(-24)`} fill="none" stroke="#dffaff" strokeOpacity={0.5} strokeWidth={2}>{Array.from({length: 6}, (_, i) => { const c = Math.cos(sp + (i * Math.PI) / 6 * 1); return <ellipse key={i} rx={Math.abs(62 * c)} ry={62} />; })}<ellipse rx={62} ry={16} /></g>
        {pl.filter((q) => q.v[2] >= 0).map((q, i) => <Planet key={i} q={q} />)}
        {quads.slice(mid).map(draw)}
        <g transform={`translate(${n[0]} ${n[1]}) rotate(-24)`}><circle r={15} fill="url(#br)" /><path d="M10 -50A24 24 0 1 0 10 -10A19 19 0 1 1 10 -50Z" fill="#ffe09a" stroke="#8a5c1c" strokeWidth={1.5} /></g><circle cx={s[0]} cy={s[1]} r={13} fill="url(#br)" />
      </svg>
    </AbsoluteFill>
  );
};
