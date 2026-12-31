import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Keratan esofagus: gelombang otot menolak ketulan makanan turun, sfinkter membuka, masuk ke perut. */
const N = 2; // dua ketul serentak
const CX = 620;
export const D214Peristalsis: React.FC = () => {
  const t = useT();
  const bol = Array.from({length: N}, (_, i) => -160 + (((t * 2 + 0.3 + i) % N) / N) * 1300);
  // separuh lebar rongga pada y
  const lum = (y: number) => {
    let w = 20 + 4 * Math.sin(y / 60);
    for (const b of bol) { w += 74 * Math.exp(-(((y - b) / 86) ** 2)); w -= 17 * Math.exp(-(((y - b + 150) / 62) ** 2)); }
    return Math.max(5, w) ;
  };
  const cx = (y: number) => CX + 26 * Math.sin(y / 330) + (y > 640 ? ((y - 640) / 240) ** 2 * 26 : 0);
  const ys = Array.from({length: 76}, (_, i) => -40 + i * 13);
  const edge = (add: number) => {
    const L = ys.map((y) => `${(cx(y) - lum(y) - add).toFixed(1)} ${y}`), R = ys.map((y) => `${(cx(y) + lum(y) + add).toFixed(1)} ${y}`).reverse();
    return `M${L.join('L')}L${R.join('L')}Z`;
  };
  const open = Math.max(...bol.map((b) => Math.exp(-(((b - 900) / 110) ** 2))));
  const ST = 'M600 930C520 900 380 930 340 1010C300 1090 300 1140 320 1200H1200C1240 1100 1130 1010 1010 1000C900 992 800 960 760 925Z';
  return (
    <AbsoluteFill style={{background: '#f9e7dc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fdf3ea" /><stop offset="1" stopColor="#f3cdbd" /></linearGradient>
          <linearGradient id="m1" gradientUnits="userSpaceOnUse" x1="420" x2="840" y1="0" y2="0"><stop offset="0" stopColor="#8d2f38" /><stop offset="0.3" stopColor="#c9525a" /><stop offset="0.7" stopColor="#c9525a" /><stop offset="1" stopColor="#8d2f38" /></linearGradient>
          <linearGradient id="mu" gradientUnits="userSpaceOnUse" x1="480" x2="780" y1="0" y2="0"><stop offset="0" stopColor="#ffb9ac" /><stop offset="0.5" stopColor="#ffe0d4" /><stop offset="1" stopColor="#ffb9ac" /></linearGradient>
          <radialGradient id="bo" cx="0.38" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffe2a4" /><stop offset="0.6" stopColor="#dd9a4c" /><stop offset="1" stopColor="#94551f" /></radialGradient>
          <linearGradient id="st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e2737a" /><stop offset="1" stopColor="#a93b4a" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#9c4a45" stopOpacity="0.3" /><stop offset="1" stopColor="#9c4a45" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={660} cy={560} rx={560} ry={640} fill="url(#sh)" />
        {[0, 1, 2, 3].map((i) => <circle key={i} cx={1500} cy={440} r={150 + i * 95 + 14 * Math.sin(TAU * (t - i * 0.12))} fill="none" stroke="#e39b8c" strokeWidth={3} strokeDasharray="4 16" opacity={0.6 - i * 0.12} />)}
        <path d={ST} fill="url(#st)" stroke="#8d2f38" strokeWidth={10} /><path d="M622 965C560 950 440 966 400 1030C378 1080 380 1130 396 1200H1130C1150 1110 1080 1056 990 1050C880 1040 790 1010 736 960Z" fill="#ffcabb" />
        <path d={`M390 1062Q560 ${1046 + 10 * Math.sin(TAU * 3 * t)} 740 1062T1140 1062V1200H390Z`} fill="#c8dd6a" /><path d={`M390 1062Q560 ${1046 + 10 * Math.sin(TAU * 3 * t)} 740 1062T1140 1062`} stroke="#eff7ae" strokeWidth={7} fill="none" />
        {/* otot memanjang */}
        <path d={edge(92)} fill="url(#m1)" stroke="#6f1f2b" strokeWidth={7} />
        {[-1, 1].map((s) => [80, 66].map((o, k) => <path key={`${s}${k}`} d={'M' + ys.map((y) => `${(cx(y) + s * (lum(y) + o)).toFixed(1)} ${y}`).join('L')} stroke="#e98a88" strokeWidth={4} fill="none" opacity={0.7} />))}
        {/* otot bulat */}
        {ys.filter((_, i) => i % 2 === 0).map((y, i) => {
          const sq = bol.reduce((a, b) => a + Math.exp(-(((y - b + 150) / 62) ** 2)), 0), w = lum(y);
          return [-1, 1].map((s) => <g key={`${i}${s}`} transform={`translate(${cx(y) + s * (w + 38)} ${y})`}><ellipse rx={20 + sq * 8} ry={11} fill={sq > 0.4 ? '#ffd27a' : '#f0a09a'} stroke="#8d2f38" strokeWidth={3} /><ellipse cx={-5} cy={-3} rx={8} ry={3} fill="#fff" opacity={0.55} /></g>);
        })}
        <path d={edge(18)} fill="url(#mu)" stroke="#d97a74" strokeWidth={4} /><path d={edge(0)} fill="#8a2c3e" />
        {[-0.45, 0, 0.45].map((k) => <path key={k} d={'M' + ys.map((y) => `${(cx(y) + k * lum(y) * 1.3).toFixed(1)} ${y}`).join('L')} stroke="#b84d5b" strokeWidth={5} fill="none" opacity={0.8} />)}
        {bol.map((b, i) => (
          <g key={i} transform={`translate(${cx(b)} ${b}) scale(${b > 960 ? Math.max(0, 1 - (b - 960) / 170) : 1})`}>
            <path d="M0 -78C50 -78 78 -44 76 2C74 52 44 84 0 84C-44 84 -74 52 -76 2C-78 -44 -50 -78 0 -78Z" fill="url(#bo)" /><circle cx={24} cy={20} r={13} fill="#c0503a" /><circle cx={-26} cy={36} r={10} fill="#7a9b3f" /><circle cx={-8} cy={-14} r={9} fill="#b5722e" /><circle cx={36} cy={-26} r={7} fill="#7a9b3f" /><ellipse cx={-28} cy={-42} rx={19} ry={11} fill="#fff" opacity={0.55} transform="rotate(-30 -28 -42)" />
          </g>
        ))}
        {/* sfinkter */}
        {[-1, 1].map((s) => <g key={s} transform={`translate(${cx(925) + s * (66 + open * 54)} 925)`}><ellipse rx={44} ry={30} fill="#b43f4c" stroke="#6f1f2b" strokeWidth={6} /><ellipse cx={-8} cy={-9} rx={20} ry={7} fill="#f3a8a2" /></g>)}
        {/* anak panah */}
        {[0, 1, 2].map((i) => {const u = (t * 4 + i / 3) % 1; return <path key={i} d="M-26 -14L0 14L26 -14" transform={`translate(330 ${250 + (i + ((t * 4) % 1)) * 110})`} stroke="#c9525a" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={(i === 0 ? (t * 4) % 1 : i === 2 ? 1 - ((t * 4) % 1) : 1) * 0.8 + u * 0} />;})}
      </svg>
    </AbsoluteFill>
  );
};
