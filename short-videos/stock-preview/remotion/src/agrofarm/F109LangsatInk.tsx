import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ilustrasi botani dakwat: tandan langsat berputar pada tangkai (3D), arsiran tangan. Ruang teks kanan. */
type B = {a: number; y: number; r: number; d: number; id: number};
const BALLS: B[] = (() => {
  const r = mulberry32(12), o: B[] = []; let id = 0;
  for (let k = 0; k < 9; k++) { const n = [3, 5, 6, 7, 7, 6, 5, 4, 1][k], w = [60, 112, 146, 160, 156, 138, 110, 66, 0][k]; for (let i = 0; i < n; i++) o.push({a: ((i + (k % 2) * 0.5) / n) * TAU + r() * 0.2, y: k * 76 + (r() - 0.5) * 20, r: 50 + r() * 9 - Math.abs(k - 4) * 1.5, d: w, id: id++}); }
  return o;
})();
const hatch = (id: number, R: number) => { // arsir lengkung pada sisi gelap
  const r = mulberry32(id + 40); let d = '';
  for (let i = 0; i < 9; i++) { const k = R * (0.34 + i * 0.072), a0 = -0.5 + r() * 0.3 + i * 0.03, a1 = 1.75 + r() * 0.35 - i * 0.02; d += `M${Math.cos(a0) * k} ${Math.sin(a0) * k}A${k} ${k} 0 0 1 ${Math.cos(a1) * k} ${Math.sin(a1) * k}`; }
  return d;
};
const HS = BALLS.map((b) => hatch(b.id, b.r));
const Leaf: React.FC<{x: number; y: number; r: number; s: number; t: number; ph: number; f: string}> = ({x, y, r, s, t, ph, f}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + wave(t, 1, ph) * 5}) scale(${s} ${s * (1 + 0.04 * wave(t, 2, ph))})`}>
    <path d="M0 0C70 -84 210 -108 372 -14C240 62 84 72 0 0Z" fill={f} />
    <path d="M0 0C84 72 240 62 372 -14C250 4 120 10 0 0Z" fill="#5b5a2c" opacity={0.28} />
    <path d="M0 0C70 -84 210 -108 372 -14C240 62 84 72 0 0ZM0 0C120 10 250 4 372 -14" fill="none" stroke="#3a2a1a" strokeWidth={3.2} strokeLinejoin="round" />
    <g clipPath="url(#lc)"><path d={Array.from({length: 10}, (_, i) => { const q = 34 + i * 31; return `M${q} ${3 - i * 0.6}q${22} ${-24 - Math.sin((i / 9) * 3) * 26} ${44} ${-34 - Math.sin((i / 9) * 3) * 24}M${q} ${4 - i * 0.6}q22 ${14 + Math.sin((i / 9) * 3) * 10} 40 ${18 + Math.sin((i / 9) * 3) * 16}`; }).join('')} fill="none" stroke="#3a2a1a" strokeWidth={1.7} />
    <path d={Array.from({length: 46}, (_, i) => { const q = 20 + i * 7; return `M${q} ${8 - i * 0.2}l7 ${8 + Math.sin((i / 45) * 3.1) * 22}`; }).join('')} stroke="#3a2a1a" strokeWidth={1.1} opacity={0.6} /></g>
  </g>
);
const foxing = (() => { const r = mulberry32(31); return Array.from({length: 90}, () => [r() * W, r() * H, 1 + r() * 5, r()]); })();

export const F109LangsatInk: React.FC = () => {
  const t = useT(), sway = wave(t, 1) * 2.6;
  const bs = BALLS.map((b, i) => { const a = b.a + t * TAU, z = Math.sin(a); return {...b, i, x: Math.cos(a) * b.d, z: b.d ? z : 0.6, yy: b.y + z * 12}; }).sort((p, q) => p.z - q.z);
  return (
    <AbsoluteFill style={{background: '#f2e6c9'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <clipPath id="lc"><path d="M0 0C70 -84 210 -108 372 -14C240 62 84 72 0 0Z" /></clipPath>
          <radialGradient id="pg" cx="0.45" cy="0.45" r="0.8"><stop offset="0" stopColor="#fbf3dc" /><stop offset="0.65" stopColor="#f1e4c4" /><stop offset="1" stopColor="#d4bb8b" /></radialGradient>
          <radialGradient id="fr" cx="0.34" cy="0.3" r="0.85"><stop offset="0" stopColor="#fff4c0" /><stop offset="0.6" stopColor="#ecd084" /><stop offset="1" stopColor="#b98d47" /></radialGradient>
          <pattern id="lai" width="200" height="5" patternUnits="userSpaceOnUse"><path d="M0 2.5H200" stroke="#9a7b48" strokeWidth="0.7" opacity="0.16" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#pg)" /><rect width={W} height={H} fill="url(#lai)" />
        {foxing.map((f, i) => <circle key={i} cx={f[0]} cy={f[1]} r={f[2]} fill="#a4783a" opacity={0.05 + f[3] * 0.12} />)}
        <rect x={46} y={46} width={W - 92} height={H - 92} fill="none" stroke="#6b4d2b" strokeWidth={2.5} /><rect x={58} y={58} width={W - 116} height={H - 116} fill="none" stroke="#6b4d2b" strokeWidth={1} />
        <Leaf x={690} y={196} r={-158} s={1.15} t={t} ph={0.2} f="#a8ab62" /><Leaf x={730} y={190} r={16} s={1.06} t={t} ph={0.6} f="#b7b66c" />
        <g transform={`translate(700 176) rotate(${sway})`}>
          <path d="M0 0C10 60 -8 130 4 200C10 300 0 460 0 640" stroke="#3a2a1a" strokeWidth={17} fill="none" /><path d="M0 0C10 60 -8 130 4 200C10 300 0 460 0 640" stroke="#b99a63" strokeWidth={11} fill="none" />
          <g transform="translate(0 150)">
            {bs.map((b) => (
              <g key={b.i}>
                {b.z < 0.2 && <path d={`M0 ${b.yy - 34}Q${b.x * 0.5} ${b.yy - 44} ${b.x} ${b.yy - b.r * 0.7}`} stroke="#5b4124" strokeWidth={6} fill="none" />}
                <g transform={`translate(${b.x.toFixed(1)} ${b.yy.toFixed(1)}) scale(${0.9 + b.z * 0.1})`}>
                  <circle r={b.r} fill="url(#fr)" /><circle r={b.r} fill="#7b5426" opacity={Math.max(0, 0.26 - b.z * 0.26)} />
                  <path d={HS[b.i]} stroke="#3a2a1a" strokeWidth={1.7} fill="none" opacity={0.75} strokeLinecap="round" />
                  <path d={`M${-b.r * 0.5} ${-b.r * 0.3}l2 2M${-b.r * 0.2} ${-b.r * 0.1}l2 1M${-b.r * 0.6} ${b.r * 0.1}l1 2M${b.r * 0.05} ${-b.r * 0.45}l2 1M${-b.r * 0.3} ${b.r * 0.35}l2 1M${b.r * 0.1} ${b.r * 0.15}l1 2`} stroke="#3a2a1a" strokeWidth={2.6} strokeLinecap="round" />
                  <circle r={b.r} fill="none" stroke="#3a2a1a" strokeWidth={3} />
                  <g transform={`translate(${-b.x * 0.05} ${-b.r * 0.82})`}><path d="M-17 2C-12 -10 -4 -8 0 -12C4 -8 12 -10 17 2C8 8 -8 8 -17 2Z" fill="#a78d4e" stroke="#3a2a1a" strokeWidth={2.4} /></g>
                </g>
              </g>
            ))}
          </g>
        </g>
        <path d="M180 150C360 196 560 196 720 168C800 154 880 130 960 90L972 112C890 156 810 184 724 196C560 224 350 222 172 176Z" fill="#b08c58" stroke="#3a2a1a" strokeWidth={3.4} strokeLinejoin="round" />
        <path d={Array.from({length: 60}, (_, i) => { const x = 200 + i * 12.6, y = 180 + Math.sin(i / 19) * 16 - Math.max(0, i - 42) * 3.6; return `M${x} ${y}l12 ${4 - Math.max(0, i - 40) * 0.3}`; }).join('')} stroke="#3a2a1a" strokeWidth={1.8} opacity={0.7} />
        {/* butiran belah kecil di bawah */}
        <g transform={`translate(1130 890) rotate(${wave(t, 1, 0.4) * 4})`}><circle r={74} fill="#fffaf0" stroke="#3a2a1a" strokeWidth={3} /><circle r={74} fill="none" stroke="#d9b767" strokeWidth={12} opacity={0.8} /><circle r={80} fill="none" stroke="#3a2a1a" strokeWidth={3} />{[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`rotate(${i * 72})`}><path d="M0 -4C-34 -14 -38 -52 -8 -62C24 -66 38 -20 0 -4Z" fill="#f6efd8" stroke="#3a2a1a" strokeWidth={2} />{i % 2 === 0 && <ellipse cy={-34} rx={9} ry={16} fill="#8d9a4c" stroke="#3a2a1a" strokeWidth={2} />}</g>)}</g>
      </svg>
    </AbsoluteFill>
  );
};
