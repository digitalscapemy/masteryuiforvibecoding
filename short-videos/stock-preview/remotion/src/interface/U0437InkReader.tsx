// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mx = (a: number, b: number, k: number) => a + (b - a) * k;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** pembaca e-ink di atas tuala pantai | gambar titik dakwat bertukar halaman | pantai | atas | dither hitam putih | pasir, hitam | kiri */
export const U0437InkReader: React.FC = () => {
  const t = useT();
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0);
    const B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], nx = 104, ny = 132, s = 4.2;
    const scn = [(u, v) => { const sun = Math.hypot(u - 0.66, (v - 0.26) * 1.27) < 0.13; if (sun) return 1; const m = 0.5 + 0.16 * Math.sin(u * 9) + 0.06 * Math.sin(u * 23), n = 0.68 + 0.1 * Math.sin(u * 5 + 2); return v > n ? 0.12 + 0.3 * (v - n) : v > m ? 0.42 + (v - m) * 0.8 : 0.96 - v * 0.55; },
      (u, v) => { const d = Math.hypot(u - 0.5, (v - 0.44) * 1.2); if (v > 0.72) return 0.3 + 0.35 * Math.sin((v - 0.72) * 90 + Math.sin(u * 12) * 1.6) ; if (Math.abs(u - 0.5) < 0.016 && v > 0.3) return 0.05; if (v > 0.66 && v < 0.72 && Math.abs(u - 0.5) < 0.3 - (v - 0.66) * 2) return 0; if (v > 0.16 && v < 0.63 && u > 0.52 && u < 0.52 + (v - 0.14) * 0.62) return 0.9; if (v > 0.24 && v < 0.63 && u < 0.48 && u > 0.48 - (v - 0.22) * 0.5) return 0.66; return 0.55 - 0.35 * v + 0.15 * (d < 0.4 ? 1 : 0); },
      (u, v) => { const t2 = (x, w, h) => v > 0.82 - h && v < 0.82 && Math.abs(u - x) < w * fr((v - 0.82 + h) / (h / 3)) * 0.75 + w * 0.25 * (v - 0.82 + h) / h + 0.01; if (t2(0.3, 0.2, 0.56)) return 0.14; if (t2(0.72, 0.16, 0.42)) return 0.3; if (v > 0.8) return 0.85; return 0.95 - 0.5 * Math.abs(v - 0.3); }];
    const q = t * 3, n = Math.floor(q + 1e-6), f = cl((q - n - 0.72) / 0.24), ox = 1030, oy = 268;
    c.fillStyle = '#e9e7df'; c.fillRect(ox - 4, oy - 4, nx * s + 8, ny * s + 8); c.fillStyle = '#26262a';
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const u = i / nx, v = j / ny, b = (B[(i % 4) + (j % 4) * 4] + 0.5) / 16, e = cl(f * 1.6 - v * 0.6); let g = scn[e > 0.5 ? (n + 1) % 3 : n % 3](u, v); g = e > 0 && e < 1 ? mx(g, e < 0.5 ? 0 : 1, 1 - Math.abs(2 * e - 1)) : g; if (g < b) c.fillRect(ox + i * s, oy + j * s, s + 0.15, s + 0.15); }
  });
  return (
    <AbsoluteFill style={{background: '#ecd7ae'}}>
      <canvas ref={ref} width={3840} height={2160} style={{position: 'absolute', width: W, height: H}} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="sd" cx="0.6" cy="0.6" r="0.9" c="#f5e5c3,#ecd7ae,#dcbf8c" /><mask id="mm"><rect width={W} height={H} fill="#fff" /><rect x={1026} y={264} width={445} height={563} fill="#000" /></mask></defs>
        <g mask="url(#mm)"><rect width={W} height={H} fill="url(#sd)" />{A(260, (i) => { const r = mulberry32(i + 5); return <circle key={i} cx={r() * W} cy={r() * H} r={1.5 + r() * 2.5} fill={i % 3 ? '#b8965f' : '#fff'} opacity={0.45} />; })}
          {[[40, '#d4b47c', 0.5, 0.06], [0, '#7fd3d8', 1, 0], [-46, '#3fb3c4', 1, -0.06], [-100, '#2593ad', 1, -0.12]].map(([d, f, o, p], k) => <path key={k} d={'M-20 1100V-20' + A(24, (i) => `H${(330 + d + 70 * wave(t, 1, p) + 26 * Math.sin(i * 0.55 + k * 0.5) + 14 * Math.sin(i * 1.2 + TAU * t)).toFixed(0)}V${i * 50}`).join('').replace(/H(\d+)V/g, 'L$1 ') + 'L300 1100Z'} fill={f} opacity={o} />)}<path d={'M' + A(24, (i) => `${(330 + 70 * wave(t, 1) + 26 * Math.sin(i * 0.55 + 0.5) + 14 * Math.sin(i * 1.2 + TAU * t)).toFixed(0)} ${i * 50}`).join('L')} fill="none" stroke="#fff" strokeWidth={20} strokeLinejoin="round" opacity={0.9} />
          <g transform="rotate(-7 1260 560)"><rect x={880} y={30} width={760} height={1060} fill="#8a6a3a" opacity={0.25} transform="translate(16 20)" /><rect x={880} y={30} width={760} height={1060} fill="#fff8ec" />{A(9, (i) => <rect key={i} x={880 + i * 88} y={30} width={42} height={1060} fill={i % 2 ? '#e8715a' : '#f4b942'} />)}{A(38, (i) => <rect key={i} x={884 + i * 20} y={4} width={7} height={28} fill="#fff8ec" />)}</g>
          <rect x={990} y={222} width={524} height={690} rx={34} fill="#3b2a14" opacity={0.35} transform="translate(14 20)" /><rect x={984} y={216} width={528} height={696} rx={34} fill="#2c2d33" /><rect x={990} y={222} width={516} height={684} rx={30} fill="none" stroke="#5b5d68" strokeWidth={4} /><circle cx={1248} cy={870} r={16} fill="#44464f" />
          <g transform="translate(1690 740) rotate(20)"><path d="M-90 0Q-90 -44 -40 -44Q-6 -44 -6 -6Q-10 40 -50 40Q-90 40 -90 0ZM90 0Q90 -44 40 -44Q6 -44 6 -6Q10 40 50 40Q90 40 90 0Z" fill="#20242e" /><path d="M-90 -14L-110 90M90 -14L110 90M-8 -14Q0 -26 8 -14" stroke="#8b3f2c" strokeWidth={10} fill="none" strokeLinecap="round" /><path d="M-74 -14L-46 -34M24 -14L52 -34" stroke="#fff" strokeWidth={7} opacity={0.4} /></g>
          <g transform="translate(1740 240)"><path d="M0 50C-70 40 -76 -20 -50 -44C-20 -70 20 -70 50 -44C76 -20 70 40 0 50Z" fill="#f6b8a0" />{A(7, (i) => <path key={i} d={`M0 50L${-54 + i * 18} ${-40 - 16 * Math.sin(i / 6 * Math.PI)}`} stroke="#d98a70" strokeWidth={6} />)}</g></g>
      </svg>
    </AbsoluteFill>
  );
};
