import React from 'react';
import {f1, H, Lg, mix, mod, mulberry32, Rg, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Fajar bandar tropika: lapisan pencakar langit kaca, kabus lembah, tren landasan tinggi; lampu menyala kemudian padam bila cerah. */
export const K498KualaLumpurDawn: React.FC = () => {
  const t = useT(), dy = 0.5 - 0.5 * Math.cos(6.28318 * t); // 0 malam -> 1 pagi
  const c = (a: string, b: string) => mix(a, b, dy);
  const Tower: React.FC<{x: number; w: number; h: number; k: number; b: number; col: string; hi: string; lt: string; s: number}> = ({x, w, h, k, b, col, hi, lt, s}) => {
    const q = mulberry32(s), y = b - h, cols = Math.max(3, Math.floor(w / 17)), rows = Math.floor(h / 24);
    const top = k === 0 ? `M${x} ${y}L${x + w * 0.5} ${y - w * 0.7}L${x + w} ${y}Z` : k === 1 ? `M${x} ${y}V${y - 46}Q${x + w * 0.5} ${y - 90} ${x + w} ${y - 20}V${y}Z` : k === 2 ? `M${x + w * 0.14} ${y}V${y - 34}H${x + w * 0.86}V${y}ZM${x + w * 0.3} ${y - 34}V${y - 64}H${x + w * 0.7}V${y - 34}ZM${x + w * 0.485} ${y - 64}V${y - 150}H${x + w * 0.515}V${y - 64}Z` : k === 3 ? `M${x} ${y}L${x + w} ${y - w * 0.6}V${y}Z` : `M${x + w * 0.1} ${y}A${w * 0.4} ${w * 0.34} 0 0 1 ${x + w * 0.9} ${y}Z`;
    let lit = ''; for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) if (q() < 0.34) lit += `M${f1(x + 7 + (j * (w - 14)) / cols)} ${y + 12 + i * 24}h${f1((w - 14) / cols - 5)}v11h-${f1((w - 14) / cols - 5)}z`;
    return <g><path d={top} fill={col} /><rect x={x} y={y} width={w} height={h + 300} fill={col} /><rect x={x} y={y} width={f1(w * 0.3)} height={h + 300} fill={hi} opacity={0.5} /><path d={times(rows, (i) => `M${x + 5} ${y + 8 + i * 24}H${x + w - 5}`).join('')} stroke={hi} strokeOpacity={0.35} strokeWidth={2.5} /><path d={lit} fill={lt} fillOpacity={f1((0.95 - 0.85 * dy) * 100) / 100} />{k === 2 && <circle cx={x + w * 0.5} cy={y - 152} r={5} fill="#ff5a5a" opacity={f1((0.55 + 0.45 * wave(t, 5, s * 0.13)) * 100) / 100} />}</g>;
  };
  const row = (sd: number, n: number, b: number, lo: number, hi: number, w0: number, w1: number, a: string, z: string, ha: string, hz: string) => { const q = mulberry32(sd); return times(n, (i) => { const w = Math.round(w0 + q() * (w1 - w0)), x = Math.round((i + 0.5) * (W / n) - w / 2 + (q() - 0.5) * 30), mid = 1 - Math.abs((i + 0.5) / n - 0.66) * 1.5; return <Tower key={i} x={x} w={w} h={Math.round(lo + (hi - lo) * (0.25 * q() + 0.75 * Math.max(0, mid)))} k={(i * 3 + sd) % 5} b={b} col={c(a, z)} hi={c(ha, hz)} lt={['#ffd98a', '#ffe9b8', '#ffc27a'][i % 3]} s={sd * 50 + i} />; }); };
  const fog = (y: number, k: number, op: number, col: string) => times(7, (i) => <ellipse key={i} cx={f1(mod(i / 7 + t * k) * 2700 - 390)} cy={y + ((i * 37) % 40)} rx={400} ry={66} fill={`url(#${col})`} opacity={op} />);
  const tx = -1500 + mod(t * 2 + 0.2) * 3700, tx2 = 2300 - mod(t * 2 + 0.75) * 3700;
  const Train: React.FC<{x: number; y: number; f: number}> = ({x, y, f}) => <g transform={`translate(${f1(x)} ${y}) scale(${f} 1)`}>{times(4, (i) => <g key={i} transform={`translate(${i * 178} 0)`}><path d={i === 3 ? 'M0 -48H130Q168 -44 172 0H0Z' : i === 0 ? 'M172 -48H40Q6 -44 0 0H172Z' : 'M0 -48H172V0H0Z'} fill={c('#5a62a0', '#eef2fa')} /><path d="M10 -13H164" stroke="#f0708a" strokeWidth={7} /><path d={times(5, (k) => `M${22 + k * 28} -38h20v18h-20z`).join('')} fill={c('#ffe6a8', '#7f9ac9')} /></g>)}</g>;
  return (
    <Svg bg="#3a3a78">
      <defs><Lg id="sk" s={[[0, c('#1a1c4a', '#6f8fd6')], [0.4, c('#3f3a7c', '#c0a9dc')], [0.7, c('#8a5a90', '#ffc3ae')], [1, c('#c97f8c', '#ffe6c4')]]} /><Rg id="sn" s={[[0, '#fff4dc'], [0.14, '#ffe2b8', 0.9], [0.45, '#ffb89a', 0.4], [1, '#ffb89a', 0]]} /><Rg id="fg" s={[[0, c('#8f84c4', '#ffe4d8'), 0.75], [0.6, c('#8f84c4', '#ffe4d8'), 0.3], [1, c('#8f84c4', '#ffe4d8'), 0]]} /></defs>
      <rect width={W} height={H} fill="url(#sk)" />
      {(() => { const r = mulberry32(2); return times(70, (i) => <circle key={i} cx={f1(r() * W)} cy={f1(r() * 420)} r={f1(1 + r() * 2)} fill="#ffffff" opacity={f1(Math.max(0, 1 - dy * 1.6) * (0.4 + 0.5 * r()) * 100) / 100} />); })()}
      <circle cx={560} cy={f1(800 - 200 * dy)} r={420} fill="url(#sn)" opacity={f1((0.35 + 0.65 * dy) * 100) / 100} /><circle cx={560} cy={f1(800 - 200 * dy)} r={62} fill="#fff6e2" opacity={f1((0.3 + 0.7 * dy) * 100) / 100} />
      {times(5, (i) => <path key={i} d={`M${f1(-200 + i * 440 + 60 * wave(t, 1, i * 0.22))} ${190 + ((i * 83) % 200)}q170 -30 380 0q-180 26 -380 0z`} fill={c('#7a6aa8', '#ffe2dc')} opacity={0.55} />)}
      <path d="M0 640Q240 520 520 590T1060 560T1920 600V1080H0Z" fill={c('#4a4688', '#b9a4d0')} />
      {fog(640, 1, 0.8, 'fg')}{row(3, 17, 900, 160, 470, 56, 96, '#3f3f84', '#a99fd2', '#5a58a0', '#d9c4e0')}{fog(730, 1, 0.9, 'fg')}
      {row(7, 13, 960, 120, 560, 78, 128, '#2f3272', '#7f86c4', '#4a4c94', '#c9bfe4')}{fog(830, 1, 0.9, 'fg')}
      {row(11, 12, 1000, 60, 330, 96, 150, '#22265c', '#5a68a8', '#3a3f80', '#a9b2dc')}
      {/* landasan tinggi */}
      {fog(900, 1, 0.55, 'fg')}<Train x={tx2} y={858} f={-1} /><path d={`M0 858H${W}V884H0Z`} fill={c('#2a2c60', '#8a90bc')} />{times(9, (i) => <path key={i} d={`M${60 + i * 230} 884h70l-18 26v200h-34v-200z`} fill={c('#24265a', '#7a80ae')} />)}
      <Train x={tx} y={924} f={1} /><path d={`M0 924H${W}V954H0Z`} fill={c('#1f2152', '#6f76a8')} /><path d={`M0 926H${W}`} stroke={c('#4a4c94', '#c9cde8')} strokeWidth={5} />{times(7, (i) => <path key={i} d={`M${-20 + i * 310} 954h96l-24 34v160h-48v-160z`} fill={c('#1a1c48', '#5f669a')} />)}
      {/* kanopi pokok hujan */}
      {times(22, (i) => { const x = i * 92 - 20, y = 1040 + ((i * 29) % 34), s = 5 * wave(t, 2, -i * 0.07); return <g key={i} fill={i % 2 ? c('#141a3c', '#3f6a72') : c('#1a2248', '#4f8080')}><ellipse cx={f1(x + s)} cy={y} rx={86} ry={46} /><ellipse cx={f1(x - 34 + s * 1.4)} cy={y - 22} rx={42} ry={26} /><ellipse cx={f1(x + 36 + s * 1.4)} cy={y - 18} rx={46} ry={26} /></g>; })}
      {times(7, (i) => { const x = mod(i * 0.03 + ((i * 5) % 7) * 0.018 + t) * 2200 - 140, y = 330 + ((i * 41) % 90) + 14 * wave(t, 2, i * 0.2), w = 9 * wave(t, 14, i * 0.17); return <path key={i} d={`M${f1(x - 20)} ${f1(y - w)}Q${f1(x - 8)} ${f1(y - 6)} ${f1(x)} ${f1(y)}Q${f1(x + 8)} ${f1(y - 6)} ${f1(x + 20)} ${f1(y - w)}`} stroke={c('#d0c4ec', '#4a4c84')} strokeWidth={4.5} fill="none" strokeLinecap="round" />; })}
      <Vig c="#14123c" o={0.35} />
    </Svg>
  );
};
