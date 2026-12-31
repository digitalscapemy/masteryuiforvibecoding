import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const CX = 960, IN = '#0d1a14', GD = '#c9a24a';
type V = {f: (u: number) => [number, number]; w: number; p: number; n: number};
const VS: V[] = [
  {f: (u) => [240 + 1500 * u + 60 * Math.sin(u * 9), 1130 - 450 * u - 150 * Math.sin(u * 7.2)], w: 26, p: 0, n: 15},
  {f: (u) => [1700 - 1480 * u - 50 * Math.sin(u * 8), 1130 - 600 * u - 120 * Math.sin(u * 7.8 + 0.4)], w: 24, p: 0.06, n: 15},
  {f: (u) => [540 + 70 * Math.sin(u * 8) + 150 * u, 1130 - 830 * u], w: 20, p: 0.12, n: 10},
  {f: (u) => [1390 - 70 * Math.sin(u * 8.4) - 120 * u, 1130 - 850 * u], w: 20, p: 0.16, n: 10},
];
const RO = [[0, 0.36, 1], [0, 0.72, 0.8], [1, 0.3, 0.95], [1, 0.66, 1.1], [2, 0.84, 0.75], [3, 0.8, 0.85], [2, 0.42, 0.7], [3, 0.46, 0.7]];
/** Duri menjalar membelit laptop gaya art nouveau gelap: batang tumbuh, bunga merah mekar, kemudian surut kembali. */
export const Y093ThornLaptop: React.FC = () => {
  const t = useT(), u = (t + 0.45) % 1, gr = ss(0.04, 0.36, u) - ss(0.7, 0.98, u);
  const g = (v: V) => Math.max(0, Math.min(1, gr * 1.2 - v.p)), pt = (v: V, k: number) => { const [x, y] = v.f(k), s = wave(t, 2, k * 0.6 + v.p * 3) * 5; return [x + s, y + s * 0.6]; };
  const rose = (s: number, op: number) => <g transform={`scale(${s * op})`} strokeLinejoin="round">{[0, 72, 144, 216, 288].map((a) => <path key={a} d="M0 0C-52 -24 -48 -80 0 -84C48 -80 52 -24 0 0Z" fill="#a81428" stroke={IN} strokeWidth={5} transform={`rotate(${a + 8 * wave(t, 1)})`} />)}{[36, 108, 180, 252, 324].map((a) => <path key={a} d="M0 0C-36 -18 -34 -54 0 -58C34 -54 36 -18 0 0Z" fill="#d8243a" stroke={IN} strokeWidth={5} transform={`rotate(${a})`} />)}<circle r={27} fill="#f04a56" stroke={IN} strokeWidth={5} /><path d="M-14 4A14 14 0 1 1 8 10A8 8 0 1 1 2 -4" stroke={IN} strokeWidth={5} fill="none" strokeLinecap="round" /></g>;
  const vine = (i: number) => { const v = VS[i], k = g(v); if (k < 0.01) return null; const n = 60, P = Array.from({length: n + 1}, (_, q) => pt(v, (q / n) * k)), L: string[] = [], R: string[] = []; P.forEach((p, q) => { const a = P[Math.max(0, q - 1)], b = P[Math.min(n, q + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, w = v.w * (1 - (q / n) ** 2.2 * 0.85) * Math.min(1, k * 3); L.push(`${(p[0] - ((b[1] - a[1]) / l) * w).toFixed(1)} ${(p[1] + ((b[0] - a[0]) / l) * w).toFixed(1)}`); R.unshift(`${(p[0] + ((b[1] - a[1]) / l) * w).toFixed(1)} ${(p[1] - ((b[0] - a[0]) / l) * w).toFixed(1)}`); });
    return (
      <g key={i} strokeLinejoin="round">
        {Array.from({length: v.n * 2}, (_, q) => { const e = (q + 0.5) / (v.n * 2); if (e > k * 0.97) return null; const a = pt(v, e), b = pt(v, e + 0.01), an = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI, s = Math.min(1, (k - e) * 9), w = v.w * (1 - (e / k) ** 2.2 * 0.85); return <path key={q} d={`M-15 ${-w * 0.6}L6 ${-w - 38 * s}L15 ${-w * 0.6}Z`} fill="#6f8a4a" stroke={IN} strokeWidth={5} transform={`translate(${a[0]} ${a[1]}) rotate(${an + (q % 2 ? 180 : 0)})`} />; })}
        <path d={`M${L.join('L')}L${R.join('L')}Z`} fill="#2f5a38" stroke={IN} strokeWidth={6} /><path d={`M${P.map((p) => `${(p[0] - 3).toFixed(1)} ${(p[1] - v.w * 0.34).toFixed(1)}`).join('L')}`} stroke="#8fb06a" strokeWidth={v.w * 0.26} fill="none" strokeLinecap="round" />
        {[0.2, 0.44, 0.56, 0.86].map((e, q) => { if (e > k) return null; const a = pt(v, e), s = Math.min(1, (k - e) * 7), sd = q % 2 ? 1 : -1; return <g key={e} transform={`translate(${a[0]} ${a[1]}) rotate(${sd * 60 + q * 50 - 60 + wave(t, 2, e) * 6}) scale(${s})`}><path d="M0 0C20 -46 80 -58 122 -20C84 22 28 26 0 0Z" fill="#3f7a48" stroke={IN} strokeWidth={5} /><path d="M6 -2C40 -14 80 -20 116 -20M44 -12l12 -22M74 -17l14 -18M50 -12l22 14" stroke={IN} strokeWidth={3.6} fill="none" /></g>; })}
      </g>); };
  const infected = gr;
  return (
    <AbsoluteFill style={{background: '#12241c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx="0.5" cy="0.5" r="0.75"><stop offset="0" stopColor="#3f6a52" /><stop offset="0.55" stopColor="#1f3f30" /><stop offset="1" stopColor="#0a1610" /></radialGradient><radialGradient id="gl"><stop offset="0" stopColor={infected > 0.5 ? '#ff5a4a' : '#d8f0c0'} stopOpacity="0.5" /><stop offset="1" stopColor={infected > 0.5 ? '#ff5a4a' : '#d8f0c0'} stopOpacity="0" /></radialGradient><linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#24402e" /><stop offset="1" stopColor="#0a1610" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* bulatan art nouveau */}
        <circle cx={CX} cy={470} r={410} fill="#efe0b0" opacity={0.13} />{[410, 432, 470].map((q, i) => <circle key={q} cx={CX} cy={470} r={q} fill="none" stroke={GD} strokeWidth={i === 1 ? 10 : 4} opacity={0.75} />)}<g transform={`rotate(${t * 30} ${CX} 470)`}>{Array.from({length: 36}, (_, i) => <path key={i} d={`M${CX + 440} 470q12 -9 22 0q-10 9 -22 0Z`} fill={GD} transform={`rotate(${i * 10} ${CX} 470)`} />)}</g>
        {[[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([a, b], i) => <g key={i} transform={`translate(${a > 0 ? 40 : W - 40} ${b > 0 ? 40 : H - 40}) scale(${a} ${b})`} fill="none" stroke={GD} strokeWidth={8} strokeLinecap="round"><path d="M0 330C6 180 60 90 120 100C170 110 160 170 116 166C80 160 90 110 130 70C190 14 300 6 430 0" /><path d="M10 240C60 240 110 210 130 170M150 60C150 100 190 120 230 100" strokeWidth={5} /><circle cx={240} cy={92} r={10} fill="#b01a2e" stroke="none" /></g>)}
        <path d="M0 960C400 900 1500 900 1920 960V1080H0Z" fill="url(#gd)" /><path d="M0 960C400 900 1500 900 1920 960" stroke={GD} strokeWidth={4} fill="none" opacity={0.6} />
        {vine(2)}
        {/* laptop */}
        <circle cx={CX} cy={560} r={520} fill="url(#gl)" opacity={0.7 + 0.1 * wave(t, 4)} /><ellipse cx={CX} cy={924} rx={520} ry={30} fill={IN} opacity={0.6} />
        <g strokeLinejoin="round"><path d={`M${CX - 340} 380Q${CX - 340} 352 ${CX - 312} 352H${CX + 312}Q${CX + 340} 352 ${CX + 340} 380V812H${CX - 340}Z`} fill="#2a3a42" stroke={IN} strokeWidth={9} /><path d={`M${CX - 306} 386H${CX + 306}V784H${CX - 306}Z`} fill="#e9e0c0" /><path d={`M${CX - 306} 386H${CX + 306}V784H${CX - 306}Z`} fill="#b01a2e" opacity={0.82 * infected} />
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={CX - 260} y={430 + i * 62} width={[300, 420, 240, 380, 180][i]} height={18} rx={9} fill={infected > 0.5 ? '#ff9a8a' : '#6f8a6a'} opacity={0.65} />)}
          <g transform={`translate(${CX + 160} 620) scale(${0.4 + 0.75 * infected})`} opacity={infected}><path d="M-34 -14V-42a34 34 0 0 1 68 0V-14" fill="none" stroke="#ffe3c0" strokeWidth={16} /><rect x={-58} y={-18} width={116} height={92} rx={14} fill="#ffe3c0" /><circle cy={20} r={12} fill="#8a1020" /><rect x={-5} y={22} width={10} height={28} fill="#8a1020" /></g>
          <path d={`M${CX - 340} 812H${CX + 340}L${CX + 440} 916H${CX - 440}Z`} fill="#3f525c" stroke={IN} strokeWidth={9} /><path d={`M${CX - 306} 826H${CX + 306}L${CX + 352} 874H${CX - 352}Z`} fill="#2a3a42" />{[0, 1, 2].map((j) => Array.from({length: 14}, (_, i) => { const w = 612 + j * 32, x = CX - w / 2 + (i * w) / 14; return <rect key={`${i}${j}`} x={x + 3} y={830 + j * 15} width={w / 14 - 6} height={11} rx={3} fill="#8fa3a8" opacity={0.75} />; }))}<path d={`M${CX - 440} 916H${CX + 440}V930H${CX - 440}Z`} fill={IN} /></g>
        {vine(3)}{vine(1)}{vine(0)}
        {RO.map(([i, e, s], q) => { const v = VS[i], k = g(v), op = ss(e + 0.03, e + 0.2, k); if (op < 0.01) return null; const a = pt(v, e); return <g key={q} transform={`translate(${a[0]} ${a[1]})`}>{rose(s, op * (1 + 0.03 * wave(t, 3, q * 0.2)))}</g>; })}
        {Array.from({length: 14}, (_, i) => { const v = (i * 0.0733 + t) % 1; return <path key={i} d="M0 -13C13 -10 12 9 0 13C-9 6 -9 -8 0 -13Z" fill="#d8243a" stroke={IN} strokeWidth={3} transform={`translate(${200 + ((i * 197) % 1540) + 60 * Math.sin(TAU * (v * 2 + i * 0.2))} ${140 + v * 860}) rotate(${v * 540}) scale(${1.2 * Math.sin(Math.PI * v) * (0.3 + 0.7 * gr)})`} />; })}
        <rect x={24} y={24} width={W - 48} height={H - 48} fill="none" stroke={GD} strokeWidth={7} />
      </svg>
    </AbsoluteFill>
  );
};
