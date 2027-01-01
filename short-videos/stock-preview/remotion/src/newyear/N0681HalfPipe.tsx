import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;

/** Papan selaju berayun sendirian di half pipe sambil berpusing di udara, cetakan riso. */
export const N0681HalfPipe: React.FC = () => {
  const t = useT();
  const th = Math.cos(TAU * t * 2), a = th * 1.35, R = 560, cx = 960, cy = 300, air = Math.max(0, Math.abs(th) - 0.86) / 0.14, s = Math.sign(th), A = Math.min(1.16, Math.abs(a)) * s * (Math.PI / 2) / 1.16, x = cx + Math.sin(A) * (R - 26) + (Math.abs(th) > 0.86 ? 0 : 0), y = cy + Math.cos(A) * (R - 26) - air * 150, spin = ss(0.86, 1, Math.abs(th)), vd = Math.sin(TAU * t * 2) * Math.cos(TAU * t * 2) < 0 ? 1 : -1, rot = (-A * 180) / Math.PI + (air > 0 ? s * (Math.sin(TAU * t * 2) * s < 0 ? 180 * spin : 360 - 180 * spin) : 0);
  return (
    <AbsoluteFill style={{background: '#ffd7dc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="h" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={8} cy={8} r={4} fill="#ff5c8a" /></pattern><pattern id="k" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)"><circle cx={7} cy={7} r={3.6} fill="#2540a8" /></pattern></defs>
<rect width={W} height={H} fill="#ffe3e0" /><circle cx={960} cy={360} r={330} fill="#ff5c8a" /><circle cx={974} cy={370} r={330} fill="url(#k)" opacity={0.25} />
{[0, 1, 2].map((i) => <g key={i} transform={`translate(${md(i * 800 - t * 2400, 2400) - 300} ${110 + i * 60})`}><path d="M0 50Q-10 0 50 0Q70 -50 130 -34Q190 -50 210 0Q270 0 270 50Z" fill="#fff" /><path d="M0 50Q-10 0 50 0Q70 -50 130 -34Q190 -50 210 0Q270 0 270 50Z" fill="url(#h)" opacity={0.4} /></g>)}
<path d="M0 620V470h120v-70h110v110h90v-190h120v160h90v140zM1390 620V440h100v-130h110v90h90v-60h110v130h120v150z" fill="url(#k)" />
<path d="M0 620H1920V1080H0Z" fill="#ffb3c4" /><path d={`M150 300H${cx - R}A${R} ${R} 0 0 0 ${cx + R} 300H1770V960H150Z`} fill="#2540a8" /><path d={`M150 300H${cx - R}A${R} ${R} 0 0 0 ${cx + R} 300H1770V960H150Z`} fill="url(#h)" opacity={0.55} transform="translate(7 8)" /><path d={`M${cx - R} 300A${R} ${R} 0 0 0 ${cx + R} 300`} stroke="#ffe3e0" strokeWidth={24} fill="none" /><path d={`M150 300H${cx - R + 14}M${cx + R - 14} 300H1770`} stroke="#ffe3e0" strokeWidth={26} /><circle cx={cx - R} cy={298} r={18} fill="#ff5c8a" /><circle cx={cx + R} cy={298} r={18} fill="#ff5c8a" />
{Array.from({length: 11}, (_, i) => <path key={i} d={`M${190 + i * 160} 950V${i < 2 || i > 8 ? 340 : 880}`} stroke="#ffe3e0" strokeWidth={6} opacity={0.35} />)}<path d="M150 960H1770" stroke="#1a2c78" strokeWidth={14} /><path d="M150 300V210M330 300V210M150 214H330M1770 300V210M1590 300V210M1770 214H1590" stroke="#ff5c8a" strokeWidth={13} />
{[1, 2, 3, 4, 5].map((i) => { const q = Math.cos(TAU * (t * 2 - i * 0.012)), b = Math.min(1.16, Math.abs(q * 1.35)) * Math.sign(q) * (Math.PI / 2) / 1.16; return <circle key={i} cx={cx + Math.sin(b) * (R - 50)} cy={cy + Math.cos(b) * (R - 50) - Math.max(0, Math.abs(q) - 0.86) / 0.14 * 150} r={20 - i * 3} fill="#fff" opacity={0.7 - i * 0.12} />; })}
<g transform={`translate(${x} ${y}) rotate(${rot})`}><path d="M-120 -62Q-96 -46 -70 -46H70Q96 -46 120 -62L126 -48Q100 -26 72 -26H-72Q-100 -26 -126 -48Z" fill="#ffd23f" stroke="#1a2c78" strokeWidth={6} strokeLinejoin="round" /><path d="M-70 -50H70" stroke="#1a2c78" strokeWidth={6} strokeDasharray="12 8" />{[-62, 62].map((q) => <g key={q}><path d={`M${q - 14} -26h28l-6 14h-16z`} fill="#1a2c78" /><circle cx={q} cy={-4} r={19} fill="#ff5c8a" stroke="#1a2c78" strokeWidth={6} /><circle cx={q} cy={-4} r={6} fill="#ffe3e0" /></g>)}</g>
      </svg>
    </AbsoluteFill>
  );
};
