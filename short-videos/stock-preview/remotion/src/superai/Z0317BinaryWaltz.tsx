// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';



/** Dua bintang mengorbit sambil bertukar jirim dalam jambatan gas berpusar, risograph. */
export const Z0317BinaryWaltz: React.FC = () => {
  const t = useT();
  const CX = 960, CY = 560, a = TAU * t, A = [CX + Math.cos(a) * 300, CY + Math.sin(a) * 190], B = [CX - Math.cos(a) * 380, CY - Math.sin(a) * 240], da = Math.atan2(B[1] - A[1], B[0] - A[0]), D = Math.hypot(B[0] - A[0], B[1] - A[1]), rot = (x, y) => [A[0] + Math.cos(da) * x - Math.sin(da) * y, A[1] + Math.sin(da) * x + Math.cos(da) * y];
  const st = (o) => Array.from({length: 50}, (_, i) => { const u = i / 49; let x, y; if (u < 0.5) { const v = u * 2; const m = 1 - v, bz = (a, b, c, d) => m * m * m * a + 3 * m * m * v * b + 3 * m * v * v * c + v * v * v * d; x = bz(130, D * 0.5, D - 205, D - 192.5); y = bz(0, -60, -120, 60); } else { const v = (u - 0.5) * 2, q = Math.PI * 0.94 - v * Math.PI * 2.3, R = 196 - v * 92; x = D + Math.cos(q) * R; y = Math.sin(q) * R * 0.96 + 62 * (1 - v) * 0.4; } const w = (1 - u * 0.72) * 40 * o * (0.9 + 0.1 * Math.sin(TAU * (u * 5 - t * 8))); return [x, y, w]; });
  const ring = (o) => { const p = st(o), L = [], R = []; p.forEach(([x, y, w], i) => { const q = p[Math.min(49, i + 1)], z = p[Math.max(0, i - 1)], n = Math.atan2(q[1] - z[1], q[0] - z[0]) + Math.PI / 2; L.push(rot(x + Math.cos(n) * w, y + Math.sin(n) * w)); R.push(rot(x - Math.cos(n) * w, y - Math.sin(n) * w)); }); return 'M' + [...L, ...R.reverse()].map((v) => `${v[0].toFixed(1)} ${v[1].toFixed(1)}`).join('L') + 'Z'; };
  const pts = st(1);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><pattern id="o" width={13} height={13} patternUnits="userSpaceOnUse" patternTransform="rotate(25)"><circle cx={6} cy={6} r={3.6} fill="#ff6a2b" /></pattern><pattern id="b" width={13} height={13} patternUnits="userSpaceOnUse" patternTransform="rotate(65)"><circle cx={6} cy={6} r={3.2} fill="#1d3fa8" /></pattern><pattern id="b2" width={11} height={11} patternUnits="userSpaceOnUse" patternTransform="rotate(65)"><circle cx={5} cy={5} r={2} fill="#1d3fa8" /></pattern></defs>
<rect width={W} height={H} fill="#f8efdc" /><rect width={W} height={H} fill="url(#b2)" opacity={0.4} />{[1, 2, 3].map((i) => <ellipse key={i} cx={CX} cy={CY} rx={380 + i * 150} ry={(380 + i * 150) * 0.63} fill={i === 1 ? '#f8efdc' : 'none'} stroke="#1d3fa8" strokeWidth={5} strokeDasharray={i % 2 ? '4 20' : '30 18'} pathLength={960} strokeDashoffset={(i % 2 ? 1 : -1) * t * 240} />)}
<ellipse cx={CX} cy={CY} rx={300} ry={190} fill="none" stroke="#ff6a2b" strokeWidth={4} strokeDasharray="14 14" opacity={0.7} />{Array.from({length: 36}, (_, i) => <path key={i} d="M0 -12L3 -3L12 0L3 3L0 12L-3 3L-12 0L-3 -3Z" transform={`translate(${(i * 1187 + 90) % 1920} ${(i * i * 37 + i * 311 + 60) % 1080}) scale(${0.6 + (i % 3) * 0.4 + 0.2 * wave(t, 2, i * 0.3)})`} fill={i % 3 ? '#1d3fa8' : '#ff6a2b'} />)}
<path d={ring(1.5)} fill="url(#o)" opacity={0.7} /><path d={ring(1)} fill="#ff6a2b" /><path d={ring(0.36)} fill="#ffd36b" />
{Array.from({length: 26}, (_, i) => { const u = (t * 4 + i / 26) % 1, k = Math.floor(u * 48), p = pts[k], q = rot(p[0], p[1] + 26 * Math.sin(i * 2.3)); return <circle key={i} cx={q[0]} cy={q[1]} r={4 + (i % 3) * 3} fill={i % 2 ? '#1d3fa8' : '#f8efdc'} opacity={Math.min(1, u * 8, (1 - u) * 8)} />; })}
<circle cx={A[0] + 9} cy={A[1] + 8} r={150} fill="url(#o)" /><circle cx={A[0]} cy={A[1]} r={140} fill="#ff6a2b" /><g transform={`translate(${A[0]} ${A[1]}) rotate(${t * 720})`}>{[0, 72, 144, 216, 288].map((q) => <path key={q} d="M30 -20Q90 -60 126 -30Q80 -10 50 16Q20 16 30 -20Z" fill="#ffd36b" transform={`rotate(${q})`} />)}</g>
<circle cx={B[0] + 7} cy={B[1] + 7} r={92} fill="url(#b)" /><circle cx={B[0]} cy={B[1]} r={84} fill="#1d3fa8" /><circle cx={B[0]} cy={B[1]} r={56} fill="#5f86e8" /><circle cx={B[0]} cy={B[1]} r={28 + 5 * wave(t, 8)} fill="#f8efdc" />{Array.from({length: 12}, (_, i) => <path key={i} d={`M0 -96V${-112 - 14 * pulse(t * 4 % 1, i / 12, 0.15)}`} stroke="#1d3fa8" strokeWidth={9} strokeLinecap="round" transform={`translate(${B[0]} ${B[1]}) rotate(${i * 30 - t * 360})`} />)}
    </svg></AbsoluteFill>
  );
};
