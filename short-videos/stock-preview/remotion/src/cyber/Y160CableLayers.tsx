import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Exploded view: lapisan kabel dasar laut meluncur terbuka sepusat, dari jaket hitam ke gentian kaca. */
const ss = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
// [jejari, warna gelap, tengah, terang]
const LY: [number, string, string, string][] = [[250, '#050709', '#1b2229', '#59656f'], [214, '#5a4a30', '#b89b6a', '#f0dcb0'], [184, '#2b333a', '#8b98a3', '#eef3f6'], [140, '#0a2a33', '#1f6d7c', '#7fd8e0'], [108, '#5c2a0e', '#c46a2c', '#ffc18a'], [74, '#c9d3da', '#f2f6f8', '#ffffff'], [42, '#0c4a56', '#2ab6c4', '#b9f8f6']];

export const Y160CableLayers: React.FC = () => {
  const t = useT();
  const o = ss(0.5 + 0.62 * wave(t, 1, -0.02)), X0 = 380, step = 60 + o * 128, Y = 560, k = 0.3;
  const end = (i: number) => X0 + 330 + i * step;
  return (
    <AbsoluteFill style={{background: '#dfe5e8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".4" cy=".3" r=".95"><stop offset="0" stopColor="#fbfcfd" /><stop offset=".6" stopColor="#d9e1e5" /><stop offset="1" stopColor="#9dabb3" /></radialGradient>
          {LY.map(([, a, b, c], i) => <linearGradient key={i} id={`l${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset=".2" stopColor={c} /><stop offset=".45" stopColor={b} /><stop offset="1" stopColor={a} /></linearGradient>)}
          <radialGradient id="sh"><stop offset="0" stopColor="#36444c" stopOpacity=".55" /><stop offset="1" stopColor="#36444c" stopOpacity="0" /></radialGradient><radialGradient id="fb"><stop offset="0" stopColor="#fff" /><stop offset=".3" stopColor="#8ffcf4" stopOpacity=".8" /><stop offset="1" stopColor="#2ad6d6" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d="M0 860C600 840 1300 840 1920 860V1080H0Z" fill="#c3ced4" />
        <ellipse cx={600 + o * 260} cy={910} rx={820 + o * 220} ry={74} fill="url(#sh)" />
        <g transform={`rotate(${-6 + wave(t, 1, 0.25) * 1.2} 760 560)`}>
          {/* dari teras (belakang) ke jaket: lukis teras dahulu supaya lapisan luar menutup pangkal */}
          {[6, 5, 4, 3, 2, 1, 0].map((i) => {
            const [R] = LY[i], e = end(i);
            return <g key={i}>
              <path d={`M-200 ${Y - R}H${e}A${R * k} ${R} 0 0 1 ${e} ${Y + R}H-200Z`} fill={`url(#l${i})`} />
              <clipPath id={`k${i}`}><path d={`M-200 ${Y - R}H${e}A${R * k} ${R} 0 0 1 ${e} ${Y + R}H-200Z`} /></clipPath>
              <g clipPath={`url(#k${i})`}>
                {i === 2 && Array.from({length: 46}, (_, q) => { const x = -300 + q * 42 + t * 84; return <path key={q} d={`M${x} ${Y - R}C${x + 60} ${Y - R * 0.4} ${x + 130} ${Y + R * 0.4} ${x + 160} ${Y + R}`} stroke="#3d4750" strokeWidth={6} fill="none" opacity={0.75} />; })}
                {i === 1 && Array.from({length: 26}, (_, q) => { const x = -200 + q * 84; return <path key={q} d={`M${x} ${Y - R}C${x + 20} ${Y - 60} ${x - 30} ${Y + 60} ${x - 50} ${Y + R}`} stroke="#7a5f34" strokeWidth={15} fill="none" opacity={0.42} />; })}
                {i === 0 && [0.42, 0.56].map((q) => <rect key={q} x={-200} y={Y - R + 2 * R * q} width={2400} height={9} fill="#e0a83a" opacity={0.85} />)}
                {i === 4 && Array.from({length: 40}, (_, q) => { const x = -300 + q * 48; return <path key={q} d={`M${x} ${Y - R}L${x + 96} ${Y + R}M${x + 96} ${Y - R}L${x} ${Y + R}`} stroke="#6b300f" strokeWidth={4} fill="none" opacity={0.5} />; })}
              </g>
              <ellipse cx={e} cy={Y} rx={R * k} ry={R} fill={LY[i][2]} stroke={LY[i][3]} strokeWidth={5} opacity={1} /><ellipse cx={e} cy={Y} rx={R * k * 0.86} ry={R * 0.86} fill={LY[i][1]} opacity={0.5} />
              {/* sambungan semula lapisan dalam di hadapan muka potong */}
              {i < 6 && [6, 5, 4, 3, 2, 1].filter((j) => j === i + 1).map((j) => { const r = LY[j][0]; return <path key={j} d={`M${e} ${Y - r}H${end(j)}A${r * k} ${r} 0 0 1 ${end(j)} ${Y + r}H${e}A${r * k} ${r} 0 0 1 ${e} ${Y - r}Z`} fill="none" />; })}
            </g>;
          })}
        </g>
        {/* lukis semula bahagian terdedah dari luar ke dalam */}
        <g transform={`rotate(${-6 + wave(t, 1, 0.25) * 1.2} 760 560)`}>
          {[1, 2, 3, 4, 5, 6].map((j) => { const [r] = LY[j], a = end(j - 1), e = end(j), d = `M${a} ${Y - r}H${e}A${r * k} ${r} 0 0 1 ${e} ${Y + r}H${a}A${r * k} ${r} 0 0 0 ${a} ${Y - r}Z`; return <g key={j}><path d={d} fill={`url(#l${j})`} /><clipPath id={`z${j}`}><path d={d} /></clipPath><g clipPath={`url(#z${j})`}>
            {j === 2 && Array.from({length: 46}, (_, q) => { const x = -300 + q * 42 + t * 84; return <path key={q} d={`M${x} ${Y - r}C${x + 60} ${Y - r * 0.4} ${x + 130} ${Y + r * 0.4} ${x + 160} ${Y + r}`} stroke="#3d4750" strokeWidth={6} fill="none" opacity={0.75} />; })}
            {j === 1 && Array.from({length: 26}, (_, q) => { const x = -200 + q * 84; return <path key={q} d={`M${x} ${Y - r}C${x + 20} ${Y - 60} ${x - 30} ${Y + 60} ${x - 50} ${Y + r}`} stroke="#7a5f34" strokeWidth={15} fill="none" opacity={0.42} />; })}
            {j === 4 && Array.from({length: 48}, (_, q) => { const x = -300 + q * 48; return <path key={q} d={`M${x} ${Y - r}L${x + 96} ${Y + r}M${x + 96} ${Y - r}L${x} ${Y + r}`} stroke="#6b300f" strokeWidth={4} fill="none" opacity={0.5} />; })}
            <path d={`M${a} ${Y - r}V${Y + r}`} stroke="#000" strokeWidth={46} opacity={0.18} /></g>
            <ellipse cx={e} cy={Y} rx={r * k} ry={r} fill={LY[j][2]} stroke={LY[j][3]} strokeWidth={4} /></g>; })}
          {/* gentian */}
          {Array.from({length: 8}, (_, i) => { const a = (i / 8) * TAU, R = 25, e = end(6), y0 = Y + Math.sin(a) * R, x0 = e + Math.cos(a) * R * k, L = 150 + o * 70, sp = Math.sin(a) * 78 * (0.6 + o), bx = x0 + L + Math.cos(a) * 26, by = y0 + sp + wave(t, 2, i * 0.13) * 6, g = 0.55 + 0.45 * wave(t, 5, -i * 0.21); return <g key={i}><path d={`M${x0} ${y0}C${x0 + L * 0.5} ${y0} ${x0 + L * 0.6} ${by} ${bx} ${by}`} stroke="#0f7f8c" strokeWidth={12} fill="none" /><path d={`M${x0} ${y0}C${x0 + L * 0.5} ${y0} ${x0 + L * 0.6} ${by} ${bx} ${by}`} stroke={['#7ff5ee', '#ffd27a', '#ff9db8', '#b9a6ff'][i % 4]} strokeWidth={7} fill="none" /><circle cx={bx} cy={by} r={46} fill="url(#fb)" opacity={g} /><circle cx={bx} cy={by} r={6.5} fill="#fff" /></g>; })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
