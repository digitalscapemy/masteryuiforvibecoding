import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Bandul Foucault: bola loyang berayun di atas lantai marmar berbintang, satah ayunan berputar dan tugu lampu menyala bergilir. */
const CX = 960, CY = 770, K = 0.36, PIV = -1500;
const fl = (x: number, y: number): [number, number] => { const d = 1 + (y * K) / 1150; return [CX + x * d, CY + y * K * d]; };
const s2 = (p: number[]) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
const pol = (r: number, a: number) => fl(r * Math.cos(a), r * Math.sin(a));
const ring = (r0: number, r1: number, a: number, b: number, n = 6) => { let o = '', q = ''; for (let i = 0; i <= n; i++) { const w = a + ((b - a) * i) / n; o += `${i ? 'L' : 'M'}${s2(pol(r1, w))}`; q = `L${s2(pol(r0, w))}` + q; } return o + q + 'Z'; };

export const M294FoucaultPendulum: React.FC = () => {
  const t = useT();
  const pl = Math.PI * t + 0.35, sw = Math.cos(TAU * 3.5 * t), A = 430, bx = A * sw * Math.cos(pl), by = A * sw * Math.sin(pl), lift = 0.07 * (bx * bx + by * by) / A;
  const [fx, fy] = fl(bx, by), py = fy - 74 - lift, sc = 1 + (by * K) / 1150;
  const PN = 36, peg = Array.from({length: PN}, (_, i) => { const a = (i / PN) * TAU, d1 = Math.abs(Math.atan2(Math.sin(a - pl), Math.cos(a - pl))), d = Math.min(d1, Math.PI - d1); return {a, on: Math.exp(-((d / 0.16) ** 2))}; });
  const Peg = ({q}: {q: (typeof peg)[0]}) => { const [x, y] = pol(500, q.a), k = 1 + (500 * Math.sin(q.a) * K) / 1150; return <g transform={`translate(${x} ${y}) scale(${k})`}><circle cy={-34} r={52} fill="url(#gl)" opacity={q.on} /><ellipse cy={3} rx={17} ry={7} fill="#0f2b26" opacity={0.5} /><path d="M-8 0L-6 -32H6L8 0Z" fill="url(#br)" /><circle cy={-38} r={9} fill={q.on > 0.3 ? '#fff3b8' : '#d9b36a'} /></g>; };
  const arch = (x: number, w: number, top: number, bot: number) => `M${x - w} ${bot}V${top + w * 1.1}C${x - w} ${top + w * 0.45} ${x - w * 0.25} ${top + w * 0.4} ${x} ${top}C${x + w * 0.25} ${top + w * 0.4} ${x + w} ${top + w * 0.45} ${x + w} ${top + w * 1.1}V${bot}Z`;
  return (
    <AbsoluteFill style={{background: '#dcebe2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b9d6cb" /><stop offset="1" stopColor="#f2f6ec" /></linearGradient>
          <linearGradient id="in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4d8a7c" /><stop offset="1" stopColor="#a9cfc0" /></linearGradient>
          <linearGradient id="fr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfe0d4" /><stop offset="1" stopColor="#f4f1e2" /></linearGradient>
          <linearGradient id="br" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6b430f" /><stop offset="0.35" stopColor="#ffe6a8" /><stop offset="0.6" stopColor="#cf963c" /><stop offset="1" stopColor="#54320a" /></linearGradient>
          <radialGradient id="bb" cx="0.36" cy="0.28" r="0.85"><stop offset="0" stopColor="#fffbe0" /><stop offset="0.3" stopColor="#f0c060" /><stop offset="0.7" stopColor="#a86d1f" /><stop offset="1" stopColor="#4a2a08" /></radialGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#ffd35a" stopOpacity="0.9" /><stop offset="1" stopColor="#ffd35a" stopOpacity="0" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#0f2b26" stopOpacity="0.65" /><stop offset="1" stopColor="#0f2b26" stopOpacity="0" /></radialGradient>
          <linearGradient id="ry" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={560} fill="url(#wl)" />
        {/* arked marmar */}
        {[-2, -1, 0, 1, 2].map((i) => { const x = CX + i * 400; return <g key={i}><path d={arch(x, 150, 90, 520)} fill="url(#in)" /><path d={arch(x, 118, 150, 520)} fill="#e4f1e8" opacity={0.75} /><path d={arch(x, 150, 90, 520)} fill="none" stroke="#fff" strokeWidth={13} /><path d={arch(x, 166, 62, 520)} fill="none" stroke="#6fa898" strokeWidth={4} /><path transform={`translate(${x} 176)`} d="M0 -22L6 -6L22 0L6 6L0 22L-6 6L-22 0L-6 -6Z" fill="#d9a84a" /></g>; })}
        {[-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].map((i) => { const x = CX + i * 400; return <g key={i}><path d={`M${x - 24} 520V240H${x + 24}V520Z`} fill="#f7f8ee" /><path d={`M${x + 6} 520V240H${x + 24}V520Z`} fill="#a9c6b8" opacity={0.6} /><path d={`M${x - 36} 240H${x + 36}L${x + 26} 266H${x - 26}Z`} fill="#d9a84a" /><path d={`M${x - 34} 520H${x + 34}V496H${x - 34}Z`} fill="#d3e2d6" /></g>; })}
        {/* lantai */}
        <path d={`M0 512H${W}V${H}H0Z`} fill="url(#fr)" /><path d="M0 512H1920" stroke="#7fae9e" strokeWidth={5} />
        {Array.from({length: 25}, (_, i) => { const x = (i - 12) * 170; return <path key={i} d={`M${CX + x * 0.72} 512L${CX + x * 1.75} 1080`} stroke="#8fb8a8" strokeWidth={2.4} opacity={0.5} />; })}{[540, 580, 634, 706, 800, 920, 1060].map((y) => <path key={y} d={`M0 ${y}H1920`} stroke="#8fb8a8" strokeWidth={2.4} opacity={0.5} />)}
        <path d={ring(0.1, 640, 0, TAU, 90)} fill="#f6f5e8" /><path d={ring(560, 640, 0, TAU, 90)} fill="#1f6b5c" fillRule="evenodd" />{Array.from({length: 48}, (_, i) => <path key={i} d={`M${s2(pol(572, (i / 48) * TAU))}L${s2(pol(600, ((i + 0.5) / 48) * TAU))}L${s2(pol(572, ((i + 1) / 48) * TAU))}L${s2(pol(628, ((i + 0.5) / 48) * TAU))}Z`} fill="#e3b75c" />)}
        {Array.from({length: 16}, (_, i) => { const a = (i / 16) * TAU, w = TAU / 32; return <g key={i}><path d={`M${s2(pol(90, a - w))}L${s2(pol(440, a))}L${s2(pol(90, a))}Z`} fill={i % 2 ? '#d9a84a' : '#1f6b5c'} /><path d={`M${s2(pol(90, a + w))}L${s2(pol(440, a))}L${s2(pol(90, a))}Z`} fill={i % 2 ? '#f0d08a' : '#4d9a88'} /></g>; })}
        <path d={ring(440, 452, 0, TAU, 90)} fill="#1f6b5c" /><path d={ring(0.1, 92, 0, TAU, 40)} fill="#a23f2a" /><path d={ring(0.1, 60, 0, TAU, 40)} fill="#f0d08a" />
        {/* garis satah ayunan */}
        <path d={`M${s2(pol(490, pl))}L${s2(pol(490, pl + Math.PI))}`} stroke="#a23f2a" strokeWidth={5} strokeDasharray="12 9" opacity={0.75} />
        {/* sinar tingkap bergerak perlahan */}
        {[0, 1, 2].map((i) => <path key={i} d={`M${260 + i * 420 + wave(t, 1) * 24} 0H${380 + i * 420 + wave(t, 1) * 24}L${620 + i * 420 + wave(t, 1) * 44} 1080H${360 + i * 420 + wave(t, 1) * 44}Z`} fill="url(#ry)" opacity={0.35} />)}
        {peg.filter((q) => Math.sin(q.a) < 0).map((q, i) => <Peg key={i} q={q} />)}
        <ellipse cx={fx + 14} cy={fy + 6} rx={110 * sc * (1 - lift / 300)} ry={38 * sc} fill="url(#sh)" />
        {/* dawai dan bola */}
        <path d={`M${CX} ${PIV}L${fx} ${py - 70 * sc}`} stroke="#5e6f68" strokeWidth={5} /><path d={`M${CX - 1.5} ${PIV}L${fx - 1.5} ${py - 70 * sc}`} stroke="#fff" strokeWidth={1.8} opacity={0.8} />
        <g transform={`translate(${fx} ${py}) rotate(${(-Math.atan2(fx - CX, py - PIV) * 180) / Math.PI}) scale(${sc})`}><path d="M-12 -84H12L18 -56H-18Z" fill="url(#br)" /><circle r={64} fill="url(#bb)" /><path d="M-63 -8Q0 16 63 -8" stroke="#6b430f" strokeWidth={4} fill="none" /><path d="M-62 6Q0 30 62 6" stroke="#6b430f" strokeWidth={4} fill="none" /><ellipse cx={-22} cy={-32} rx={18} ry={10} transform="rotate(-35 -22 -32)" fill="#fff" opacity={0.85} /><path d="M-9 62H9L0 100Z" fill="url(#br)" /></g>
        {peg.filter((q) => Math.sin(q.a) >= 0).map((q, i) => <Peg key={i} q={q} />)}
      </svg>
    </AbsoluteFill>
  );
};
