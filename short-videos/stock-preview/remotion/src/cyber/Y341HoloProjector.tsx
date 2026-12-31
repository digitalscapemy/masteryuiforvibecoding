import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Projektor pintar memancar bandar wireframe berputar; menara merah glitch menyelinap antara bangunan. */
const B = (() => { const r = mulberry32(44), o: {x: number; z: number; w: number; h: number; bad: boolean; p: number}[] = []; for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) { const d = Math.hypot(i, j); if (d > 3.5) continue; o.push({x: i * 66, z: j * 66, w: 21 + r() * 7, h: (290 - d * 58) * (0.45 + r() * 0.75) + 26, bad: false, p: r()}); } [5, 17, 30, 24].forEach((k) => { o[k].bad = true; }); return o; })();
const CX = 1220, CY = 560;

export const Y341HoloProjector: React.FC = () => {
  const t = useT(), fl = 0.88 + 0.12 * wave(t, 17) * wave(t, 5);
  const R = TAU * t, C = Math.cos(R), S = Math.sin(R);
  const P = (x: number, y: number, z: number): [number, number, number] => { const X = x * C - z * S, Z = x * S + z * C, k = 900 / (900 + Z); return [CX + X * 1.28 * k, CY + (Z * 0.36 - y) * 1.12 * k, Z]; };
  const L = (...q: [number, number, number][]) => 'M' + q.map((v) => { const p = P(...v); return `${p[0].toFixed(1)} ${p[1].toFixed(1)}`; }).join('L');
  const sorted = B.map((b) => ({b, z: P(b.x, 0, b.z)[2]})).sort((a, b) => b.z - a.z);
  return (
    <AbsoluteFill style={{background: '#0a0618'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx="0.63" cy="0.5" r="0.75"><stop offset="0" stopColor="#2c1a5e" /><stop offset="0.6" stopColor="#140b30" /><stop offset="1" stopColor="#080414" /></radialGradient><linearGradient id="bm" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#7df3ff" stopOpacity="0.6" /><stop offset="1" stopColor="#7df3ff" stopOpacity="0.03" /></linearGradient><radialGradient id="ds"><stop offset="0" stopColor="#5fe6ff" stopOpacity="0.4" /><stop offset="1" stopColor="#5fe6ff" stopOpacity="0" /></radialGradient><linearGradient id="bdy" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1f1840" /><stop offset="0.35" stopColor="#6f5fc0" /><stop offset="0.6" stopColor="#3a2f75" /><stop offset="1" stopColor="#120c28" /></linearGradient><linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b1f58" /><stop offset="1" stopColor="#0c0720" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M${i * 240 - 40} 0V900`} stroke="#5a45b8" strokeWidth={2} opacity={0.18} />)}
        <path d="M0 900H1920V1080H0Z" fill="url(#tb)" /><path d="M0 901H1920" stroke="#8f7cf0" strokeWidth={3} opacity={0.6} /><ellipse cx={CX} cy={960} rx={620} ry={70} fill="url(#ds)" opacity={0.9 * fl} />
        <path d={`M${CX - 66} 838L${CX - 430} ${CY - 60}H${CX + 430}L${CX + 66} 838Z`} fill="url(#bm)" opacity={0.55 * fl} />{[-0.7, -0.35, 0, 0.35, 0.7].map((k, i) => <path key={i} d={`M${CX + k * 60} 838L${CX + (k + 0.05 * wave(t, 2, i * 0.2)) * 430} ${CY - 20}`} stroke="#9df6ff" strokeWidth={3} opacity={0.25 + 0.2 * wave(t, 3, i * 0.2)} />)}
        {/* cincin tapak */}
        {[300, 262, 210].map((r, i) => <path key={r} d={`${L(...Array.from({length: 73}, (_, j) => [Math.cos((j / 72) * TAU) * r, 0, Math.sin((j / 72) * TAU) * r] as [number, number, number]))}`} fill={i === 0 ? '#2ad4ff' : 'none'} fillOpacity={0.07} stroke="#6ff0ff" strokeWidth={i ? 2.5 : 5} strokeDasharray={i === 1 ? '26 14' : undefined} opacity={0.9 * fl} />)}
        {Array.from({length: 9}, (_, i) => { const q = (i - 4) * 66, h = Math.sqrt(Math.max(0, 262 ** 2 - q * q)); return <path key={i} d={`${L([q, 0, -h], [q, 0, h])}${L([-h, 0, q], [h, 0, q])}`} stroke="#3fb7e8" strokeWidth={2} opacity={0.4} fill="none" />; })}
        {/* bangunan */}
        {sorted.map(({b, z}, i) => { const g = b.bad ? 1 : 0, j = g * 13 * (Math.sin(t * 400 + i) > 0.5 ? 1 : 0), h = b.h * (b.bad ? 0.75 + 0.4 * Math.abs(wave(t, 3, b.p)) : 0.96 + 0.04 * wave(t, 2, b.p)), w = b.w, x = b.x + j, q: [number, number][] = [[-w, -w], [w, -w], [w, w], [-w, w]], col = b.bad ? '#ff3f62' : '#6ff0ff', dim = 0.55 + 0.45 * (1 - (z + 300) / 600), top = L(...q.map(([u, v]) => [x + u, h, b.z + v] as [number, number, number])) + 'Z';
          return <g key={i} opacity={fl * dim}>{q.map(([u, v], k) => { const [u2, v2] = q[(k + 1) % 4]; return <path key={k} d={`${L([x + u, 0, b.z + v], [x + u2, 0, b.z + v2], [x + u2, h, b.z + v2], [x + u, h, b.z + v])}Z`} fill={b.bad ? '#ff2f55' : '#1f9fe0'} fillOpacity={0.13} stroke={col} strokeWidth={2.6} strokeLinejoin="round" />; })}<path d={top} fill={col} fillOpacity={0.36} stroke={col} strokeWidth={3} />
            {Array.from({length: Math.floor(h / 34)}, (_, k) => <path key={k} d={`${L(...q.map(([u, v]) => [x + u, (k + 1) * 34 - 12, b.z + v] as [number, number, number]))}Z`} fill="none" stroke={col} strokeWidth={1.5} opacity={0.5} />)}{b.bad && (() => { const p = P(x, h + 56 + 8 * wave(t, 4, b.p), b.z); return <g transform={`translate(${p[0]} ${p[1]})`}><path d="M0 -26L25 18H-25Z" fill="#ff3f62" fillOpacity={0.3} stroke="#ff8ca0" strokeWidth={4} strokeLinejoin="round" /><path d="M0 -9V5M0 11v1" stroke="#fff" strokeWidth={4.5} strokeLinecap="round" /></g>; })()}</g>; })}
        {/* satah imbasan menaik */}
        {[0, 1].map((k) => { const q = (t * 2 + k / 2) % 1; return <path key={k} d={`${L(...Array.from({length: 49}, (_, j) => [Math.cos((j / 48) * TAU) * 262, q * 380, Math.sin((j / 48) * TAU) * 262] as [number, number, number]))}Z`} fill="#8ff6ff" fillOpacity={0.05} stroke="#b9fbff" strokeWidth={3} opacity={Math.sin(Math.PI * q) * 0.7} />; })}
        {/* blok glitch melayang */}
        {Array.from({length: 26}, (_, i) => { const k = (t * (1 + (i % 2)) + i * 0.618) % 1, a = i * 2.4, r = 300 + (i % 5) * 34; const p = P(Math.cos(a) * r, 40 + k * 330, Math.sin(a) * r); return <rect key={i} x={p[0]} y={p[1]} width={10 + (i % 4) * 11} height={7} fill={i % 3 ? '#6ff0ff' : '#ff3f62'} opacity={Math.sin(Math.PI * k) * 0.9} />; })}
        {/* projektor */}
        <ellipse cx={CX} cy={984} rx={250} ry={30} fill="#000" opacity={0.6} /><path d={`M${CX - 190} 862V950A190 36 0 0 0 ${CX + 190} 950V862Z`} fill="url(#bdy)" /><path d={`M${CX - 190} 908A190 36 0 0 0 ${CX + 190} 908`} stroke="#0c0720" strokeWidth={6} fill="none" /><ellipse cx={CX} cy={862} rx={190} ry={36} fill="#4a3d90" /><ellipse cx={CX} cy={858} rx={160} ry={28} fill="#1a1236" /><ellipse cx={CX} cy={854} rx={96} ry={17} fill="#5fe6ff" opacity={0.8 * fl} /><ellipse cx={CX} cy={852} rx={56} ry={9} fill="#fff" />{Array.from({length: 9}, (_, i) => <circle key={i} cx={CX - 120 + i * 30} cy={930 + 26 * Math.sqrt(1 - ((i - 4) / 6.5) ** 2) - 6} r={5} fill={i === 4 ? '#ff3f62' : '#6ff0ff'} opacity={0.3 + 0.7 * Math.max(0, wave(t, 4, -i / 9))} />)}
      </svg>
    </AbsoluteFill>
  );
};
