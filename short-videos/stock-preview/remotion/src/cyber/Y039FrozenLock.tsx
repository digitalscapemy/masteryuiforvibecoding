import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(52), CX = 1180, CY = 560;
/** Titik bongkah ais low-poly: gelang luar + tengah + pusat, disegitiga. */
const RI = (n: number, q: number, sq: number, j: number, off: number) => Array.from({length: n}, (_, i) => { const a = ((i + off) / n) * TAU, k = q * (1 + (r() - 0.5) * j); return [CX + Math.cos(a) * k * 1.04, CY + Math.sin(a) * k * sq, r()]; });
const A = RI(16, 400, 0.98, 0.12, 0), B = RI(16, 285, 0.96, 0.16, 0.5), C = RI(8, 140, 0.96, 0.2, 0.2), O = [CX + 10, CY - 14, 0.5];
const TRI: number[][][] = [];
for (let i = 0; i < 16; i++) { TRI.push([A[i], A[(i + 1) % 16], B[i]], [B[i], B[(i + 1) % 16], A[(i + 1) % 16]]); }
for (let i = 0; i < 8; i++) { TRI.push([B[i * 2], B[(i * 2 + 1) % 16], C[i]], [B[(i * 2 + 1) % 16], C[i], C[(i + 1) % 8]], [B[(i * 2 + 1) % 16], B[(i * 2 + 2) % 16], C[(i + 1) % 8]], [C[i], C[(i + 1) % 8], O]); }
const SN = Array.from({length: 90}, () => ({x: r() * W, p: r(), k: 1 + Math.floor(r() * 2), s: 3 + r() * 6, d: 20 + r() * 50}));
const MT = [[0, 640, 170, 380, 330, 560, 480, 420, 640, 640], [420, 650, 640, 300, 760, 420, 900, 260, 1130, 650], [980, 650, 1220, 330, 1360, 470, 1560, 280, 1920, 640]];
/** Mangga tembaga beku dalam ais low-poly: faset berkelip, ais mencair sedikit dan membeku semula, titisan jatuh. */
export const Y039FrozenLock: React.FC = () => {
  const t = useT(), m = 0.5 - 0.5 * Math.cos(TAU * t);
  const pull = (p: number[]) => { const k = 1 - 0.075 * m * (0.5 + p[2]); return `${(CX + (p[0] - CX) * k).toFixed(1)} ${(CY + 60 + (p[1] - CY - 60) * k).toFixed(1)}`; };
  return (
    <AbsoluteFill style={{background: '#a9d4ea'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5f9fcf" /><stop offset="0.6" stopColor="#bfe2ef" /><stop offset="1" stopColor="#fbe9dc" /></linearGradient>
          <linearGradient id="lk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cdeaf5" /><stop offset="1" stopColor="#5d9cc6" /></linearGradient>
          <radialGradient id="wm"><stop offset="0" stopColor="#ffb27a" stopOpacity="0.75" /><stop offset="1" stopColor="#ff9a5c" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={700} fill="url(#sk)" />
        {MT.map((q, i) => { const n = q.length / 2; return <g key={i}>{Array.from({length: n - 1}, (_, k) => <path key={k} d={`M${q[k * 2]} ${q[k * 2 + 1]}L${q[k * 2 + 2]} ${q[k * 2 + 3]}V660H${q[k * 2]}Z`} fill={q[k * 2 + 3] < q[k * 2 + 1] ? '#dff0f7' : '#8fb9d6'} />)}{Array.from({length: n - 1}, (_, k) => { const up = q[k * 2 + 3] < q[k * 2 + 1], px = up ? q[k * 2 + 2] : q[k * 2], py = up ? q[k * 2 + 3] : q[k * 2 + 1]; return <path key={k} d={`M${px} ${py}L${px + (up ? -46 : 46)} ${py + 80}L${px + (up ? -14 : 14)} ${py + 62}L${px} ${py + 96}Z`} fill="#fff" />; })}</g>; })}
        <path d="M0 640L500 622L980 650L1500 626L1920 646V1080H0Z" fill="url(#lk)" />
        {Array.from({length: 26}, (_, i) => { const x = (i * 173) % 1920, y = 680 + ((i * 97) % 380); return <path key={i} d={`M${x} ${y}L${x + 160 + (i % 4) * 30} ${y - 26}L${x + 220} ${y + 40}Z`} fill={i % 2 ? '#fff' : '#3f82b3'} opacity={0.13} />; })}
        {[[180, 900, 300, 860, 390, 930, 560, 905], [760, 1010, 900, 960, 1010, 1020, 1240, 1000], [1500, 960, 1650, 1000, 1790, 940]].map((q, i) => <path key={i} d={'M' + Array.from({length: q.length / 2}, (_, k) => `${q[k * 2]} ${q[k * 2 + 1]}`).join('L')} stroke="#fff" strokeWidth={4} fill="none" opacity={0.7} />)}
        <path d={`M${CX - 430} 950L${CX - 200} 905L${CX + 260} 900L${CX + 450} 955L${CX + 200} 1005L${CX - 230} 1002Z`} fill="#2f6f9f" opacity={0.4} /><path d={`M${CX - 380 - 40 * m} 950L${CX - 150} 925L${CX + 300 + 30 * m} 940L${CX + 150} ${985 + 8 * m}L${CX - 210} ${982 + 8 * m}Z`} fill="#d5f1fb" opacity={0.75} />
        <circle cx={CX} cy={CY + 40} r={430} fill="url(#wm)" opacity={0.5 + 0.35 * m} />
        {/* mangga low-poly */}
        <g transform={`translate(${CX} ${CY + 40})`} strokeLinejoin="round">
          {[['M-150 -40V-150L-106 -150V-40Z', '#7f8fa0'], ['M-150 -150L-124 -232L-86 -204L-106 -150Z', '#a9b8c6'], ['M-124 -232L-50 -284L-34 -238L-86 -204Z', '#dbe5ec'], ['M-50 -284L50 -284L34 -238L-34 -238Z', '#f7fbfd'], ['M50 -284L124 -232L86 -204L34 -238Z', '#c4d1dc'], ['M124 -232L150 -150L106 -150L86 -204Z', '#94a5b5'], ['M150 -150V-40H106V-150Z', '#6c7d8f'],
            ['M-190 -40L-20 -40L-60 90Z', '#ffb27c'], ['M-190 -40L-60 90L-200 120Z', '#e88a52'], ['M-20 -40H190L70 60Z', '#f49c62'], ['M-20 -40L70 60L-60 90Z', '#ffc797'], ['M190 -40L200 130L70 60Z', '#c9683a'], ['M-200 120L-60 90L-130 230Z', '#cf7040'], ['M-60 90L70 60L20 236L-130 230Z', '#e58850'], ['M70 60L200 130L140 232L20 236Z', '#a9502b']].map(([d, c], i) => <path key={i} d={d} fill={c} stroke={c} strokeWidth={1.5} />)}
          <path d="M-22 60L0 34L24 60L14 86L26 150H-24L-12 86Z" fill="#43190c" /><path d="M-22 60L0 34L2 90L-24 150L-12 86Z" fill="#6b2c17" />
        </g>
        {/* ais */}
        {TRI.map((q, i) => { const mx = (q[0][0] + q[1][0] + q[2][0]) / 3 - CX, my = (q[0][1] + q[1][1] + q[2][1]) / 3 - CY, li = 0.5 - (mx * 0.7 + my) / 760, sp = Math.max(0, wave(t, 1, mx / 900 + my / 1300 + q[0][2] * 0.15)) ** 6, edge = Math.min(1, Math.hypot(mx, my) / 380); return <path key={i} d={`M${pull(q[0])}L${pull(q[1])}L${pull(q[2])}Z`} fill={li > 0.62 ? '#ffffff' : li > 0.42 ? '#c9ecfa' : '#4f9ccb'} fillOpacity={(0.1 + 0.42 * edge ** 2) * (1 - 0.35 * m * (1 - edge)) + 0.42 * sp} stroke="#fff" strokeWidth={2.2} strokeOpacity={0.55} strokeLinejoin="round" />; })}
        {[[-330, 0.0], [-120, 0.35], [210, 0.6], [350, 0.8]].map(([dx, p], i) => { const u = (t * 2 + p) % 1, y0 = CY + 300 - Math.abs(dx) * 0.4, y = y0 + u * u * (960 - y0), s = Math.min(1, u * 6, (1 - u) * 12); return <path key={i} transform={`translate(${CX + dx} ${y}) scale(${s})`} d="M0 -30L15 4L0 22L-15 4Z" fill="#eefaff" stroke="#6fb4da" strokeWidth={3} />; })}
        {SN.map((s, i) => { const u = (s.p + t * s.k) % 1; return <path key={i} transform={`translate(${s.x + wave(t, 1, s.p * 3) * s.d} ${-20 + u * 1120}) rotate(${u * 360})`} d={`M0 ${-s.s}L${s.s} 0L0 ${s.s}L${-s.s} 0Z`} fill="#fff" opacity={0.9} />; })}
      </svg>
    </AbsoluteFill>
  );
};
