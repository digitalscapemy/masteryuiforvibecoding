import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Dokumen menjadi burung kertas origami dan terbang keluar dari kotak arkib merah. */
type V = [number, number, number];
const pr = (p: V, yaw: number, pit: number): V => { const c = Math.cos(yaw), s = Math.sin(yaw), x = p[0] * c + p[2] * s, z = -p[0] * s + p[2] * c, cp = Math.cos(pit), sp = Math.sin(pit); return [x, p[1] * cp - z * sp, p[1] * sp + z * cp]; };
const Crane: React.FC<{f: number; yaw: number; pit: number; roll: number; c: number[]; ln?: boolean}> = ({f, yaw, pit, roll, c, ln}) => {
  const wy = 62 * f, wz = 118 - 26 * Math.abs(f);
  const T: [V, V, V, number][] = [
    [[-30, 0, 0], [34, 0, 0], [4, -34, 0], 0.5], [[-30, 0, 0], [34, 0, 0], [0, 30, 14], 0.62], [[-30, 0, 0], [34, 0, 0], [0, 30, -14], 0.4],
    [[34, 0, 0], [96, -66, 0], [18, 14, 4], 0.75], [[96, -66, 0], [128, -48, 0], [84, -52, 3], 0.95],
    [[-30, 0, 0], [-112, -58, 0], [-14, 16, 4], 0.68],
    [[-26, -4, 0], [30, -4, 0], [10, -wy - 4, wz], 0.9], [[-26, -4, 0], [10, -wy - 4, wz], [-20, -wy * 0.55 - 2, wz * 0.62], 0.72],
    [[-26, -4, 0], [30, -4, 0], [10, -wy - 4, -wz], 0.55], [[-26, -4, 0], [10, -wy - 4, -wz], [-20, -wy * 0.55 - 2, -wz * 0.62], 0.42],
  ];
  const F = T.map(([a, b, d, l]) => { const p = [a, b, d].map((v) => pr(v, yaw, pit)); const u = p[1].map((v, i) => v - p[0][i]), w = p[2].map((v, i) => v - p[0][i]), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], m = Math.hypot(...n) || 1, li = Math.min(1, 0.35 * l + 0.65 * Math.abs((n[0] * -0.4 + n[1] * -0.75 + n[2] * 0.5) / m)); return {d: 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + 'Z', z: p[0][2] + p[1][2] + p[2][2], c: `rgb(${c.map((v) => Math.round(v * (0.52 + 0.5 * li))).join(',')})`, p}; }).sort((a, b) => a.z - b.z);
  return <g transform={`rotate(${roll})`}>{F.map((q, i) => <g key={i}><path d={q.d} fill={q.c} stroke={q.c} strokeWidth={1.5} strokeLinejoin="round" />{ln && i % 3 === 1 ? <path d={`M${q.p[0][0] * 0.7 + q.p[1][0] * 0.15 + q.p[2][0] * 0.15} ${q.p[0][1] * 0.7 + q.p[1][1] * 0.15 + q.p[2][1] * 0.15}L${q.p[1][0] * 0.6 + q.p[0][0] * 0.2 + q.p[2][0] * 0.2} ${q.p[1][1] * 0.6 + q.p[0][1] * 0.2 + q.p[2][1] * 0.2}`} stroke="#8c8f98" strokeWidth={3} opacity={0.6} /> : null}</g>)}</g>;
};
const R = mulberry32(234);
const PAL = [[255, 250, 240], [226, 74, 62], [255, 244, 224], [236, 214, 178], [255, 250, 240], [80, 92, 112]];
const B = Array.from({length: 13}, (_, i) => ({p: i / 13, c: PAL[i % 6], dx: 60 + R() * 80, lift: R(), k: 9 + Math.floor(R() * 4), sw: R(), s: 0.85 + R() * 0.5}));

export const Y234OrigamiCranes: React.FC = () => {
  const t = useT(), bx = 1400, by = 850;
  return (
    <AbsoluteFill style={{background: '#efe6d8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.7" cy="0.25" r="1"><stop offset="0" stopColor="#fffaf0" /><stop offset="0.55" stopColor="#efe3d2" /><stop offset="1" stopColor="#cdb9a2" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#5a3a2c" stopOpacity="0.5" /><stop offset="1" stopColor="#5a3a2c" stopOpacity="0" /></radialGradient>
          <linearGradient id="fr" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#ea5a4b" /><stop offset="1" stopColor="#b8322b" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <path d="M0 860L520 832L1100 852L1920 826V1080H0Z" fill="#dcc7ae" /><path d="M0 860L520 832L300 1080H0ZM1100 852L1920 826L1500 1080H900Z" fill="#d3bca1" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${980 + i * 210 + 24 * wave(t, 1, i * 0.2)} 0h110l-420 850h-170z`} fill="#fff" opacity={0.22} />)}
        <ellipse cx={bx - 10} cy={by + 128} rx={360} ry={50} fill="url(#sh)" />
        {/* belakang kotak */}
        <path d={`M${bx - 190} ${by - 92}L${bx + 170} ${by - 104}L${bx + 236} ${by - 40}L${bx - 250} ${by - 24}Z`} fill="#6e1c1b" /><path d={`M${bx - 190} ${by - 92}L${bx + 170} ${by - 104}L${bx + 150} ${by - 210}L${bx - 176} ${by - 196}Z`} fill="#d3483c" /><path d={`M${bx + 170} ${by - 104}L${bx + 236} ${by - 40}L${bx + 340} ${by - 96}L${bx + 262} ${by - 160}Z`} fill="#c23d33" /><path d={`M${bx - 190} ${by - 92}L${bx - 250} ${by - 24}L${bx - 360} ${by - 70}L${bx - 288} ${by - 142}Z`} fill="#f0705f" />
        {[-150, -96, -40, 18, 74, 128].map((x, i) => <path key={i} d={`M${bx + x} ${by - 30}l${-6 + i * 3} -${86 + (i % 3) * 18}l62 -4l10 90z`} fill={i % 2 ? '#fffaf0' : '#eadcc3'} stroke="#cbb796" strokeWidth={2} />)}
        {/* burung */}
        {B.map((b, i) => {
          const u = (b.p + t) % 1, e = u, x = bx - 10 - 1500 * e ** 1.25 + 60 * Math.sin(u * 7 + b.sw * 6), y = by - 90 - 640 * Math.sin(Math.min(1, u * 1.15) * 1.5) * (0.62 + 0.42 * b.lift) + 130 * u * u + 14 * wave(t, 3, b.sw), s = b.s * Math.min(1, u * 5) * (0.75 + 0.55 * u) * Math.min(1, (1 - u) * 12), fold = Math.min(1, u * 9);
          return <g key={i} transform={`translate(${x} ${y}) scale(${-s} ${s})`}><Crane f={(0.25 + 0.95 * Math.sin(6.2832 * (b.k * t + b.sw))) * fold} yaw={-0.5 + 0.25 * wave(t, 1, b.sw)} pit={0.42} roll={-14 + 20 * u} c={b.c} ln={b.c[0] === 255} /></g>;
        })}
        {/* hadapan kotak */}
        <path d={`M${bx - 250} ${by - 24}L${bx + 236} ${by - 40}L${bx + 214} ${by + 128}L${bx - 226} ${by + 132}Z`} fill="url(#fr)" /><path d={`M${bx - 250} ${by - 24}L${bx - 8} ${by - 32}L${bx - 226} ${by + 132}Z`} fill="#fff" opacity={0.1} /><path d={`M${bx - 250} ${by - 24}L${bx + 236} ${by - 40}L${bx + 250} ${by + 26}L${bx - 268} ${by + 42}Z`} fill="#f58070" /><path d={`M${bx - 268} ${by + 42}L${bx + 250} ${by + 26}L${bx + 226} ${by + 36}L${bx - 240} ${by + 52}Z`} fill="#8e2520" opacity={0.55} />
        <path d={`M${bx - 60} ${by + 66}h110v34h-110z`} fill="#fffaf0" /><path d={`M${bx - 44} ${by + 83}h60`} stroke="#c9b18e" strokeWidth={7} />
        {/* helaian di meja */}
        {[[930, 930, -14, 1], [820, 985, 22, 0.9], [1080, 1000, 6, 0.8]].map(([x, y, a, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M-70 6L-40 -34L70 -28L58 16Z" fill="#5a3a2c" opacity={0.25} transform="translate(5 9)" /><path d="M-70 6L-40 -34L70 -28L58 16Z" fill="#fffaf0" /><path d={`M70 -28L58 16L${20 - 10 * wave(t, 2, i * 0.3)} -${30 + 10 * wave(t, 2, i * 0.3)}Z`} fill="#e9d9bd" /><path d="M-38 -18L10 -15M-46 -4L20 0" stroke="#b9b2a6" strokeWidth={4} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
