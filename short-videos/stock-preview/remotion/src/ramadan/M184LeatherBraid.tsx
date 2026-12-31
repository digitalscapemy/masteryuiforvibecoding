import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Anyaman kulit tiga jalur bergerak ke bawah tanpa henti; kedalaman z = sin 2θ menentukan jalur mana di atas. */
const P = 660, A = 128, CX = 640, BW = 124, C = [['#6b3418', '#a55a2c', '#3a1808'], ['#c98a4c', '#eebc80', '#7d4d1f'], ['#a3402a', '#d8694a', '#5e1c10']];
const PORE = (() => { const r = mulberry32(9); return Array.from({length: 70}, () => ({u: r() * 1.6 - 0.8, v: r(), s: 1.4 + r() * 2.6})); })();
const PATCH = (() => { const r = mulberry32(19); return Array.from({length: 24}, (_, i) => ({x: (i % 6) * 340 - 60, y: Math.floor(i / 6) * 300 - 60, c: ['#e8cfa6', '#dfc093', '#f0dcb8', '#d6b184'][Math.floor(r() * 4)], a: r()})); })();
const ph = (y: number, k: number) => TAU * (y / P + k / 3), X = (y: number, k: number) => Math.sin(ph(y, k)) * A, Z = (y: number, k: number) => Math.sin(2 * ph(y, k));

export const M184LeatherBraid: React.FC = () => {
  const t = useT(), sh = t * P, segs: {k: number; y0: number; y1: number; z: number}[] = [], D = 22;
  for (let k = 0; k < 3; k++) for (let y = -P - 200; y < H + 300; y += D) segs.push({k, y0: y, y1: y + D, z: Z(y + D / 2, k)});
  segs.sort((a, b) => a.z - b.z);
  const nrm = (y: number, k: number) => { const dx = (X(y + 2, k) - X(y - 2, k)) / 4, l = Math.hypot(dx, 1); return [1 / l, -dx / l, dx]; };
  const q = (y: number, k: number, o: number) => { const [nx, ny] = nrm(y, k); return `${(X(y, k) + nx * o).toFixed(1)} ${(y + ny * o).toFixed(1)}`; };
  return (
    <AbsoluteFill style={{background: '#e3c79c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {C.map((c, i) => <linearGradient key={i} id={`s${i}`} gradientUnits="userSpaceOnUse" x1={-A - 60} y1="0" x2={A + 60} y2="0"><stop offset="0" stopColor={c[0]} /><stop offset="0.36" stopColor={c[1]} /><stop offset="0.7" stopColor={c[0]} /><stop offset="1" stopColor={c[2]} /></linearGradient>)}
          <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff7e2" stopOpacity="0.6" /><stop offset="0.5" stopColor="#fff7e2" stopOpacity="0" /><stop offset="1" stopColor="#4a2408" stopOpacity="0.4" /></linearGradient>
          <linearGradient id="bs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff2bd" /><stop offset="0.5" stopColor="#d1a03c" /><stop offset="1" stopColor="#7a5210" /></linearGradient>
        </defs>
        {/* perca kulit */}
        {PATCH.map((p, i) => <g key={i}><rect x={p.x} y={p.y} width={332} height={292} rx={12} fill={p.c} stroke="#a87c48" strokeWidth={3} /><rect x={p.x + 14} y={p.y + 14} width={304} height={264} rx={8} fill="none" stroke="#fff6e0" strokeWidth={5} strokeDasharray="15 11" strokeLinecap="round" opacity={0.75} />{p.a > 0.5 && <path d={`M${p.x + 40} ${p.y + 150}q120 -${40 * p.a} 250 10`} stroke="#b98a55" strokeWidth={4} opacity={0.4} fill="none" />}</g>)}
        <linearGradient id="fd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ecd4ab" stopOpacity="0" /><stop offset="0.35" stopColor="#ecd4ab" stopOpacity="0.88" /><stop offset="1" stopColor="#ecd4ab" stopOpacity="0.9" /></linearGradient><rect x={820} width={1100} height={H} fill="url(#fd)" />
        <g transform={`translate(${CX} 0) rotate(7 0 540) translate(${wave(t, 1) * 6} 0)`}>
          <rect x={-190} y={-200} width={420} height={1500} fill="#4a2408" opacity={0.3} rx={150} transform="translate(34 40)" />
          <g transform={`translate(0 ${sh})`}>
            {segs.filter((s) => s.y1 + sh > -160 && s.y0 + sh < H + 160).map((s, i) => { const {k, y0, y1} = s, a = y0 - 1.5, b = y1 + 1.5; return (
              <g key={i}><path d={`M${q(a, k, -BW / 2 - 9)}L${q(a, k, BW / 2 + 9)}L${q(b, k, BW / 2 + 9)}L${q(b, k, -BW / 2 - 9)}Z`} fill="#1f0c03" opacity={0.3} />
                <path d={`M${q(a, k, -BW / 2)}L${q(a, k, BW / 2)}L${q(b, k, BW / 2)}L${q(b, k, -BW / 2)}Z`} fill={`url(#s${k})`} /><path d={`M${q(a, k, -BW / 2)}L${q(a, k, BW / 2)}L${q(b, k, BW / 2)}L${q(b, k, -BW / 2)}Z`} fill="#1f0c03" opacity={0.36 * (0.5 - 0.5 * s.z)} />
                <path d={`M${q(a, k, -BW / 2)}L${q(b, k, -BW / 2)}M${q(a, k, BW / 2)}L${q(b, k, BW / 2)}`} stroke={C[k][2]} strokeWidth={5} /><path d={`M${q(a, k, -BW * 0.3)}L${q(b, k, -BW * 0.3)}`} stroke={C[k][1]} strokeWidth={13} opacity={0.55} />
                <path d={`M${q(y0 + 5, k, -BW * 0.41)}L${q(y0 + 17, k, -BW * 0.41)}M${q(y0 + 5, k, BW * 0.41)}L${q(y0 + 17, k, BW * 0.41)}`} stroke="#fff3d9" strokeWidth={4.5} strokeLinecap="round" />
                {PORE.slice((((Math.round(y0 / D) % 30) + 30) % 30) * 2, (((Math.round(y0 / D) % 30) + 30) % 30) * 2 + 2).map((p, j) => { const [cx, cy] = q(y0 + p.v * D, k, p.u * BW * 0.34).split(' '); return <circle key={j} cx={cx} cy={cy} r={p.s} fill={C[k][2]} opacity={0.6} />; })}
              </g>); })}
          </g>
        </g>
        {/* alat: gunting jahit kulit ringkas → penebuk dan rivet */}
        <g transform="translate(1600 830) rotate(-28)"><path d="M-190 16H210V40H-190Z" fill="#4a2408" opacity={0.25} /><path d="M-190 -4L-60 -11V11L-190 4Z" fill="#c9d0d4" stroke="#6c767c" strokeWidth={2} /><path d="M-60 -20H-30V20H-60Z" fill="url(#bs)" /><path d="M-30 -24C40 -46 130 -44 180 -26C204 -14 204 14 180 26C130 44 40 46 -30 24Z" fill="#8a4a22" /><path d="M-10 -18C50 -34 120 -32 166 -18" stroke="#dc9a62" strokeWidth={8} strokeLinecap="round" fill="none" /></g>
        {[[1370, 940], [1440, 985], [1500, 925], [1420, 890]].map(([x, y], i) => <g key={i}><ellipse cx={x + 6} cy={y + 9} rx={23} ry={20} fill="#4a2408" opacity={0.3} /><circle cx={x} cy={y} r={21} fill="url(#bs)" stroke="#7a5210" strokeWidth={2} /><circle cx={x} cy={y} r={11} fill="none" stroke="#7a5210" strokeWidth={2.5} /></g>)}
        <rect width={W} height={H} fill="url(#lg)" />
      </svg>
    </AbsoluteFill>
  );
};
