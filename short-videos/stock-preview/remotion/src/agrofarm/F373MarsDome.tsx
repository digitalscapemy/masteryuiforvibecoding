import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Airbrush sci-fi retro: kubah geodesik pertanian di Marikh, semburan air berputar di dalam, bulan melintas, debu bertiup. */
const CX = 1220, CY = 800, R = 400;
// geodesik: titik atas hemisfera diprojek hadapan
const TRI = (() => { const rows = 5, pts: number[][][] = []; for (let j = 0; j <= rows; j++) { const phi = (j / rows) * (Math.PI / 2), n = 10; pts.push(Array.from({length: n + 1}, (_, i) => { const th = ((i + (j % 2) * 0.5) / n) * Math.PI * 1.0 + Math.PI; return [CX - Math.cos(th) * R * Math.sin(phi) * -1, CY - R * Math.cos(phi) - Math.sin(th) * R * Math.sin(phi) * 0.13, i]; })); } const o: {p: number[][]; k: number}[] = []; for (let j = 0; j < rows; j++) for (let i = 0; i < 10; i++) { const a = pts[j][i], b = pts[j][i + 1], c = pts[j + 1][i], d = pts[j + 1][i + 1]; if (j % 2) { o.push({p: [a, b, d], k: i + j * 3}, {p: [a, c, d], k: i * 2 + j}); } else { o.push({p: [a, b, c], k: i + j * 5}, {p: [b, c, d], k: i * 3 + j}); } } return o; })();
const r0 = mulberry32(373);
const GR = Array.from({length: 1100}, () => ({x: r0() * W, y: r0() * H, r: 0.7 + r0() * 1.7, l: r0() > 0.5}));
const ST = Array.from({length: 90}, () => ({x: r0() * W, y: r0() * 430, r: 0.8 + r0() * 1.8, p: r0()}));
const ROCK = Array.from({length: 34}, () => ({x: r0() * W, y: 850 + r0() * 210, s: 0.3 + r0() * 0.9, f: r0() > 0.5}));
const DUST = Array.from({length: 26}, () => ({y: 740 + r0() * 330, p: r0(), k: 1 + Math.floor(r0() * 2), s: 0.6 + r0() * 1.3}));
const mesa = (seed: number, y: number, h: number, step: number) => { const r = mulberry32(seed); let x = -60, d = `M-60 ${H}L-60 ${y}`; while (x < W + 60) { const w = step * (0.6 + r()), k = r() > 0.42 ? h * (0.4 + r() * 0.6) : 0; d += `L${x + 14} ${y - k}L${x + w - 14} ${y - k + (r() - 0.5) * 8}`; x += w; } return d + `L${W + 60} ${H}Z`; };
const M1 = mesa(5, 640, 190, 210), M2 = mesa(8, 706, 120, 170);

export const F373MarsDome: React.FC = () => {
  const t = useT(), u = t, mx = -160 + u * (W + 320), my = 330 - Math.sin(Math.PI * u) * 190;
  const spray = t * TAU * 3;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a1230" /><stop offset="0.3" stopColor="#7a2b3c" /><stop offset="0.52" stopColor="#e07a4a" /><stop offset="0.66" stopColor="#ffd19a" /></linearGradient>
        <linearGradient id="m1" x1="0" y1="0" x2="0" y2="1"><stop offset="0.35" stopColor="#c65b3f" /><stop offset="0.7" stopColor="#f0a070" /></linearGradient><linearGradient id="m2" x1="0" y1="0" x2="0" y2="1"><stop offset="0.5" stopColor="#8f3a34" /><stop offset="0.72" stopColor="#d9764c" /></linearGradient>
        <linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e88b55" /><stop offset="0.4" stopColor="#b9502f" /><stop offset="1" stopColor="#5e1f22" /></linearGradient>
        <radialGradient id="mo" cx="0.35" cy="0.32"><stop offset="0" stopColor="#fff3df" /><stop offset="0.6" stopColor="#e3b79a" /><stop offset="1" stopColor="#7a4048" /></radialGradient>
        <radialGradient id="in" cx="0.5" cy="0.95" r="0.95"><stop offset="0" stopColor="#f3ffd2" /><stop offset="0.45" stopColor="#8fe0b0" /><stop offset="1" stopColor="#1f6f7c" /></radialGradient>
        <linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.75" /><stop offset="0.35" stopColor="#d9fff4" stopOpacity="0.12" /><stop offset="0.75" stopColor="#0d3d50" stopOpacity="0.1" /><stop offset="1" stopColor="#0d2d40" stopOpacity="0.55" /></linearGradient>
        <radialGradient id="ha"><stop offset="0.55" stopColor="#d9ffce" stopOpacity="0.5" /><stop offset="1" stopColor="#d9ffce" stopOpacity="0" /></radialGradient>
        <radialGradient id="du"><stop offset="0" stopColor="#ffcf9e" stopOpacity="0.4" /><stop offset="1" stopColor="#ffcf9e" stopOpacity="0" /></radialGradient>
        <clipPath id="dm"><path d={`M${CX - R} ${CY}A${R} ${R} 0 0 1 ${CX + R} ${CY}A${R} ${R * 0.13} 0 0 1 ${CX - R} ${CY}Z`} /></clipPath>
        <linearGradient id="mt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" /><stop offset="0.5" stopColor="#d6c6bd" /><stop offset="1" stopColor="#6b4a50" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#sk)" />
      {ST.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff1dd" opacity={(1 - s.y / 480) * (0.6 + 0.4 * wave(t, 2, s.p))} />)}
      <g transform={`translate(${mx} ${my})`}><circle r={74} fill="url(#mo)" /><circle cx={-20} cy={-14} r={15} fill="#b98a7a" opacity={0.5} /><circle cx={20} cy={20} r={20} fill="#a87468" opacity={0.5} /><circle cx={24} cy={-30} r={9} fill="#b98a7a" opacity={0.5} /></g>
      <g transform="translate(330 150)"><circle r={30} fill="url(#mo)" opacity={0.85} /></g>
      <path d={M1} fill="url(#m1)" /><path d={M2} fill="url(#m2)" />
      <path d="M0 740C400 700 900 742 1300 720C1600 706 1800 730 1920 716V1080H0Z" fill="url(#gd)" />
      {/* pantulan halo */}
      <ellipse cx={CX} cy={CY - 60} rx={600} ry={520} fill="url(#ha)" opacity={0.55 + 0.1 * wave(t, 2)} />
      <ellipse cx={CX} cy={CY + 30} rx={R + 70} ry={78} fill="#4a1a1e" opacity={0.6} />
      {/* dalam kubah */}
      <g clipPath="url(#dm)">
        <rect x={CX - R} y={CY - R} width={R * 2} height={R * 1.2} fill="url(#in)" />
        {/* rak bertingkat tanaman */}
        {[0, 1, 2, 3].map((j) => { const y = CY - 136 + j * 46, w = 250 + j * 46, n = 7 + j * 2; return <g key={j}><path d={`M${CX - w} ${y}H${CX + w}L${CX + w + 12} ${y + 24}H${CX - w - 12}Z`} fill={j % 2 ? '#6b3b2c' : '#7c4934'} />{Array.from({length: n}, (_, i) => { const x = CX - w + 24 + (i * (w * 2 - 48)) / (n - 1), s = 0.72 + j * 0.16, k = (i + j) % 3; return <g key={i} transform={`translate(${x} ${y + 6}) scale(${s}) rotate(${wave(t, 2, i * 0.13 + j * 0.2) * 3})`}>{k === 0 ? [-60, -30, 0, 30, 60].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0C-14 -20 -12 -52 0 -70C12 -52 14 -20 0 0Z" fill={a % 60 ? '#2f9a52' : '#58c063'} />) : k === 1 ? <><path d="M0 0V-70" stroke="#3f8f3e" strokeWidth={5} /><circle cx={-14} cy={-46} r={11} fill="#ff5b3c" /><circle cx={13} cy={-62} r={10} fill="#ff7a45" /><circle cx={10} cy={-30} r={11} fill="#ff5b3c" /><path d="M0 -20q-26 -4 -28 -24q22 0 28 24M0 -50q24 -4 28 -22q-22 0 -28 22" fill="#58c063" /></> : [-24, 0, 24].map((a) => <path key={a} transform={`rotate(${a})`} d="M-2 0L-3 -74Q0 -96 3 -74L2 0Z" fill="#b8dc5a" />)}</g>; })}</g>; })}
        {/* penyembur berputar */}
        <path d={`M${CX - 6} ${CY - 20}V${CY - 300}H${CX + 6}V${CY - 20}Z`} fill="#eefcf6" />
        {[0, 1, 2, 3].map((k) => { const a = spray + (k * TAU) / 4, c = Math.cos(a), z = Math.sin(a); return <g key={k} opacity={0.55 + 0.35 * z}><path d={`M${CX} ${CY - 300}L${CX + c * 60} ${CY - 300 + z * 9}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" />{Array.from({length: 13}, (_, q) => { const v = ((q / 13 + t * 12) % 1), b = a - v * 0.7; return <circle key={q} cx={CX + Math.cos(b) * (60 + v * 250)} cy={CY - 300 + Math.sin(b) * (9 + v * 34) + v * v * 200 - v * 34} r={5.4 * Math.sin(Math.PI * Math.min(1, v + 0.08))} fill="#f4ffff" />; })}</g>; })}
        <circle cx={CX} cy={CY - 306} r={14} fill="#ff8a4c" />
      </g>
      {/* kerangka kaca */}
      {TRI.map((q, i) => { const g = Math.max(0, wave(t, 1, -(q.p[0][0] + q.p[0][1]) / 1500 + 0.1)) ** 6; return <path key={i} d={`M${q.p.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')}Z`} fill="#fff" fillOpacity={0.03 + (q.k % 5) * 0.022 + g * 0.3} stroke="#f7fffb" strokeWidth={4} strokeLinejoin="round" />; })}
      <path d={`M${CX - R} ${CY}A${R} ${R} 0 0 1 ${CX + R} ${CY}A${R} ${R * 0.13} 0 0 1 ${CX - R} ${CY}Z`} fill="url(#gl)" stroke="#fff" strokeWidth={7} />
      <path d={`M${CX - R - 24} ${CY - 6}A${R + 24} ${R * 0.14} 0 0 0 ${CX + R + 24} ${CY - 6}V${CY + 24}A${R + 24} ${R * 0.14} 0 0 1 ${CX - R - 24} ${CY + 24}Z`} fill="url(#mt)" />
      {Array.from({length: 15}, (_, i) => { const a = (i / 14) * Math.PI, x = CX - Math.cos(a) * (R + 14), y = CY + 9 + Math.sin(a) * R * 0.139; return <circle key={i} cx={x} cy={y} r={6} fill="#ffd27a" opacity={0.45 + 0.55 * Math.max(0, wave(t, 3, -i / 7))} />; })}
      {/* terowong + modul kiri */}
      <path d={`M700 ${CY + 24}V${CY - 52}A48 48 0 0 1 748 ${CY - 100}H880V${CY + 30}Z`} fill="url(#mt)" /><rect x={560} y={CY - 150} width={176} height={176} rx={42} fill="url(#mt)" /><rect x={590} y={CY - 112} width={74} height={50} rx={18} fill="#7fe8d0" /><path d={`M600 ${CY + 26}l-22 34M700 ${CY + 26}l22 34`} stroke="#6b4a50" strokeWidth={12} strokeLinecap="round" />{[0, 1, 2].map((k) => <path key={k} d={`M${770 + k * 38} ${CY - 98}V${CY + 28}`} stroke="#8d6d6f" strokeWidth={5} opacity={0.6} />)}
      <path d={`M648 ${CY - 150}V${CY - 226}`} stroke="#e8d8cf" strokeWidth={7} /><g transform={`translate(648 ${CY - 230}) rotate(${wave(t, 1) * 26 - 20})`}><path d="M-44 -8A46 46 0 0 0 44 -8Z" fill="#fff4ea" /><path d="M0 -8V-38" stroke="#e8d8cf" strokeWidth={5} /><circle cy={-40} r={6} fill="#ff6a4a" /></g>
      {ROCK.map((q, i) => <g key={i} transform={`translate(${q.x} ${q.y}) scale(${q.f ? q.s : -q.s} ${q.s})`}><ellipse cx={16} cy={5} rx={54} ry={10} fill="#3d1218" opacity={0.5} /><path d="M-40 4L-30 -20L-6 -32L24 -24L42 4Z" fill="#8f3a2c" /><path d="M-40 4L-30 -20L-6 -32L-12 4Z" fill="#f0a070" /></g>)}
      {DUST.map((d, i) => { const v = (t * d.k + d.p) % 1; return <ellipse key={i} cx={-200 + v * (W + 400)} cy={d.y + wave(t, 1, d.p) * 14} rx={240 * d.s} ry={34 * d.s} fill="url(#du)" />; })}
      {GR.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.r} fill={g.l ? '#ffe9cf' : '#2a1230'} opacity={0.16} />)}
    </svg>
  );
};
