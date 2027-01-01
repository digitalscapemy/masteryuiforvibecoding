import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Risograph dua dakwat: hamparan heather ungu beralun, kabus melintas, rusa jantan di rabung (kepala menoleh). */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };
/** Lengkung Catmull-Rom melalui titik. */
const spl = (p: number[][], closed = false) => { const n = p.length, g = (i: number) => (closed ? p[((i % n) + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return closed ? d + 'Z' : d; };
/** Bentuk organik tertutup di sekitar (x,y). */
const blob = (s: number, x: number, y: number, rx: number, ry: number, n = 9, j = 0.25) => { const r = mulberry32(s); return spl(A(n, (i) => { const a = (i / n) * TAU, k = 1 - j / 2 + r() * j; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
/** Garis bukit berkala dalam lebar W. */
const ridge = (s: number, y: number, am: number, sh = 0, rough = 5) => { const r = mulberry32(s), q = A(rough, (i) => [1 + i, r() * TAU, 1 / (1 + i * 0.8)]); let d = `M0 ${H}`; for (let x = 0; x <= W; x += 24) { let v = 0; for (const [k, p, a] of q) v += a * Math.sin((TAU * k * (x + sh)) / W + p); d += `L${x} ${(y - v * am).toFixed(1)}`; } return `${d}L${W} ${H}Z`; };
/** n helai rumput dari garis y, satu path. */
const blades = (s: number, n: number, x0: number, x1: number, y: number, h: number, t: number, am = 8, w = 4, dy = 0) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), g = h * (0.5 + r() * 0.7), yy = y + r() * dy, l = (r() - 0.5) * g * 0.5 + am * Math.sin(TAU * (2 * t - x / 900 + r() * 0.3)); d += `M${(x - w).toFixed(1)} ${yy.toFixed(1)}Q${(x - w * 0.4 + l * 0.25).toFixed(1)} ${(yy - g * 0.6).toFixed(1)} ${(x + l).toFixed(1)} ${(yy - g).toFixed(1)}Q${(x + w * 0.7 + l * 0.3).toFixed(1)} ${(yy - g * 0.5).toFixed(1)} ${(x + w).toFixed(1)} ${yy.toFixed(1)}Z`; } return d; };
const V = '#6f4bb0', G = '#3fa17a', HE = (() => { const r = mulberry32(9); return A(620, () => { const u = Math.pow(r(), 0.7); return [r() * 2000 - 40, 700 + u * 400, 0.35 + u * 1.1, r(), r()]; }).filter(([x, y]) => Math.hypot((x - 760) / 600, (y - 830) / 95) > 1).sort((a, b) => a[1] - b[1]); })();

export const P0033HeatherMoor: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#f4efe4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><pattern id="h1" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={7} cy={7} r={3.6} fill={V} /></pattern><pattern id="h2" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(75)"><circle cx={7} cy={7} r={4.4} fill={G} /></pattern><pattern id="h3" width={12} height={12} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={6} cy={6} r={2.2} fill={V} /></pattern><filter id="gr" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={3} /><feColorMatrix values="0 0 0 0 0.96  0 0 0 0 0.94  0 0 0 0 0.9  0 0 0 2.4 -1.35" /></filter></defs>
        <rect width={W} height={H} fill="#f4efe4" /><path d="M0 0H1920V260Q1300 360 700 250T0 320Z" fill="url(#h3)" opacity={0.7} /><circle cx={1380} cy={300} r={140} fill="#ff9d76" /><circle cx={1386} cy={306} r={140} fill="url(#h3)" opacity={0.35} />
        <path d={ridge(5, 500, 60)} fill="url(#h1)" opacity={0.75} /><path d={ridge(5, 500, 60)} fill="none" stroke={V} strokeWidth={5} transform="translate(5 4)" /><path d={ridge(11, 600, 44)} fill={V} opacity={0.55} /><path d={ridge(11, 606, 44)} fill="url(#h2)" opacity={0.55} transform="translate(-5 5)" />
        <g transform="translate(1560 566) scale(1.15)" fill="#35205e"><path d="M-70 -60Q-66 -84 -30 -84Q20 -88 46 -84L62 -128L82 -120L74 -74Q72 -50 54 -46L50 30H42L38 -42L22 -44L20 30H12L8 -46Q-24 -44 -44 -50L-50 30H-58L-58 -40L-66 30H-74L-74 -46Q-80 -52 -70 -60Z" /><g transform={`rotate(${7 * wave(t, 1)} 72 -124)`}><path d="M60 -126Q62 -148 80 -150L112 -136Q118 -128 108 -126L84 -118Z" /><path d="M72 -148Q52 -176 62 -204M58 -184L40 -196M60 -170L42 -172M80 -150Q92 -182 84 -210M88 -190L106 -204M88 -174L108 -182" stroke="#35205e" strokeWidth={6} fill="none" strokeLinecap="round" /></g></g>
        {[0, 1, 2, 3].map((i) => { const x = fr(t + i * 0.27) * 3000 - 540; return <path key={i} d={blob(i + 3, x, 630 + (i % 2) * 56, 460, 24, 12, 0.5)} fill="#f4efe4" opacity={0.85} />; })}
        <path d="M0 720Q600 660 1100 716T1920 700V1080H0Z" fill={V} opacity={0.4} /><path d="M0 730Q600 670 1100 726T1920 710V1080H0Z" fill="url(#h1)" opacity={0.6} /><path d={blob(6, 766, 836, 590, 92, 12, 0.18)} fill={G} opacity={0.6} /><path d={blob(6, 760, 830, 590, 92, 12, 0.18)} fill="url(#h2)" opacity={0.7} /><path d={blob(8, 800, 820, 400, 56, 11, 0.2)} fill="#cfe6b0" /><path d={blob(8, 806, 826, 400, 56, 11, 0.2)} fill="none" stroke={G} strokeWidth={5} />
        <ellipse cx={940} cy={816} rx={19} ry={7} fill="#35205e" /><rect x={936} y={520} width={8} height={296} fill="#35205e" /><path d={flagD(138, 82, t, 2, 13)} transform="translate(950 528)" fill="#ff7a52" opacity={0.9} /><path d={flagD(138, 82, t, 2, 13)} transform="translate(944 522)" fill="none" stroke="#35205e" strokeWidth={5} /><circle cx={640} cy={830} r={16} fill="#fff" stroke="#35205e" strokeWidth={5} /><path d={blob(4, 1180, 866, 110, 26, 9, 0.3)} fill="#fff3d6" stroke={V} strokeWidth={5} />
        {HE.map(([x, y, s, p, k], i) => { const b = 7 * s * wave(t, 2, p * 0.25 - x / 1600), c = k > 0.5 ? '#8f63cf' : k > 0.2 ? '#b489e0' : '#5a3a98'; return <path key={i} d={`M${x} ${y}q${b * 0.4} ${-34 * s} ${b} ${-62 * s}`} stroke={c} strokeWidth={15 * s} strokeDasharray={`${3.4 * s} ${6.5 * s}`} fill="none" strokeLinecap="round" />; })}
        <path d={blades(6, 120, -10, 1930, 1092, 110, t, 10, 5)} fill={G} opacity={0.85} /><rect width={W} height={H} filter="url(#gr)" />
      </svg>
    </AbsoluteFill>
  );
};
