import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const PIC: Record<string, [string, React.ReactNode]> = {
  cloud: ['#4f9fe0', <path key="a" d="M-70 34C-110 30 -104 -22 -62 -20C-56 -66 14 -74 28 -32C70 -46 100 6 68 34Z" fill="#fff" />],
  tree: ['#ffd45c', <g key="a"><rect x={-13} y={20} width={26} height={56} fill="#8a5230" /><path d="M0 -84L62 34H-62Z" fill="#2f9a63" /><path d="M0 -84L62 34H0Z" fill="#23804f" /></g>],
  fish: ['#ff7d5e', <g key="a"><path d="M-66 0C-34 -54 36 -50 58 0C36 50 -34 54 -66 0Z" fill="#fff3da" /><path d="M46 0L92 -38V38Z" fill="#ffd45c" /><circle cx={-32} cy={-10} r={8} fill="#2b2f52" /></g>],
  star: ['#6a5bd0', <path key="a" d="M0 -78L20 -26L76 -24L32 10L48 64L0 32L-48 64L-32 10L-76 -24L-20 -26Z" fill="#ffd45c" />],
  boat: ['#35b8a6', <g key="a"><path d="M-80 26H80L52 66H-52Z" fill="#ff7d5e" /><path d="M-4 -80V14H-66Z" fill="#fff" /><path d="M8 -62V14H58Z" fill="#fff3da" /></g>],
  leaf: ['#fff0d2', <g key="a"><path d="M-54 60C-76 -30 10 -78 70 -70C74 0 28 74 -54 60Z" fill="#35b8a6" /><path d="M-60 72L48 -50" stroke="#1f7f73" strokeWidth={8} /></g>],
  moon: ['#2f4a8f', <path key="a" d="M24 -76A78 78 0 1 0 70 46A62 62 0 1 1 24 -76Z" fill="#fff0b8" />],
  heart: ['#ffb3c1', <path key="a" d="M0 66C-104 -4 -60 -84 0 -34C60 -84 104 -4 0 66Z" fill="#e0405c" />],
};
const SETS = [['heart', 'moon', 'cloud', 'leaf'], ['boat', 'tree', 'star', 'fish'], ['moon', 'cloud', 'fish', 'tree'], ['leaf', 'heart', 'boat', 'star']];

/** Empat blok kayu bergambar berguling menukar muka, berhenti sebagai frasa laluan bergambar, lampu hijau menyala. */
export const Y022PassphraseBlocks: React.FC = () => {
  const t = useT(), S = 150;
  const ok = ss(0.48, 0.52, t) - ss(0.8, 0.85, t);
  return (
    <AbsoluteFill style={{background: '#fbe6c8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff3dc" /><stop offset="1" stopColor="#f6d3a6" /></linearGradient>
          <linearGradient id="sf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d99a5b" /><stop offset="1" stopColor="#a8683a" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#5e3315" stopOpacity="0.6" /><stop offset="1" stopColor="#5e3315" stopOpacity="0" /></radialGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3cf9a" /><stop offset="1" stopColor="#d9a566" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />
        {Array.from({length: 26}, (_, i) => <circle key={i} cx={(i % 13) * 160 + (i > 12 ? 80 : 0)} cy={110 + Math.floor(i / 13) * 150} r={12} fill="#f0c58e" opacity={0.6} />)}
        {/* bendera kertas latar */}
        <path d="M0 40Q960 150 1920 40" fill="none" stroke="#c98a52" strokeWidth={4} />
        {Array.from({length: 15}, (_, i) => { const x = 60 + i * 128, u = x / W, y = 40 + 220 * u * (1 - u); return <path key={i} d="M-40 0H40L0 74Z" fill={['#ff7d5e', '#4f9fe0', '#ffd45c', '#35b8a6', '#6a5bd0'][i % 5]} transform={`translate(${x} ${y}) rotate(${wave(t, 2, i * 0.09) * 7})`} />; })}
        <rect y={838} width={W} height={60} fill="#e6ae70" /><rect y={838} width={W} height={10} fill="#ffe0ae" /><rect y={898} width={W} height={182} fill="url(#sf)" /><rect y={898} width={W} height={26} fill="#6e3f1d" opacity={0.35} />
        {/* lampu */}
        <g transform="translate(1655 838)"><rect x={-70} y={-150} width={140} height={150} rx={24} fill="#fff" /><rect x={-70} y={-150} width={140} height={150} rx={24} fill="#2b2f52" opacity={0.12} /><circle cy={-150} r={150} fill="#3fe08c" opacity={0.25 * ok} /><path d="M-52 -150A52 52 0 0 1 52 -150Z" fill={ok > 0.5 ? '#3fe08c' : '#ff7d5e'} /><path d="M-32 -164A36 36 0 0 1 -4 -188" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} /><path d="M-30 -76L-8 -52L34 -100" fill="none" stroke={ok > 0.5 ? '#2bb673' : '#d8d3cf'} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" /></g>
        {SETS.map((set, i) => {
          const d0 = 0.04 + i * 0.07, spin = ss(d0, d0 + 0.2, t) * (2 + (i % 2) * 2) + ss(0.86 + i * 0.012, 0.95 + i * 0.012, t) * (2 - (i % 2) * 2 + (i % 2) * 4 - (i % 2) * 0), hop = -46 * Math.sin(Math.PI * Math.min(1, Math.max(0, (t - d0) / 0.2))) - 46 * Math.sin(Math.PI * Math.min(1, Math.max(0, (t - 0.86 - i * 0.012) / 0.09))) - 26 * pulse(t, 0.52 + i * 0.025, 0.018) - 26 * pulse(t, 0.64 + i * 0.025, 0.018);
          const x = 330 + i * 318, y = 838 - S;
          return (
            <g key={i}>
              <ellipse cx={x + 14} cy={846} rx={S * 1.15 + hop * 0.4} ry={20} fill="url(#sh)" />
              <g transform={`translate(${x} ${y + hop})`}>
                {[0, 1, 2, 3].map((f) => {
                  const a = ((f + spin) / 4) * TAU, c0 = Math.sin(a - TAU / 8) * Math.SQRT2, c1 = Math.sin(a + TAU / 8) * Math.SQRT2, z = Math.cos(a);
                  if (z <= 0.001) return null;
                  const [col, art] = PIC[set[f]], y0 = c0 * S * 1.0, y1 = c1 * S * 1.0, k = (y1 - y0) / (2 * S), sh = 1 - z;
                  return <g key={f} transform={`translate(0 ${(y0 + y1) / 2}) scale(1 ${k})`}><rect x={-S} y={-S} width={2 * S} height={2 * S} rx={26} fill="url(#wd)" /><rect x={-S + 5} y={-S + 5} width={2 * S - 10} height={2 * S - 10} rx={22} fill="none" stroke="#fff" strokeWidth={4} opacity={0.5} /><rect x={-S + 24} y={-S + 24} width={2 * S - 48} height={2 * S - 48} rx={18} fill={col} /><g transform="scale(1.12)">{art}</g><path d={`M${-S + 34} ${S - 12}q80 -7 160 0`} stroke="#b57a40" strokeWidth={3} fill="none" opacity={0.7} /><rect x={-S} y={-S} width={2 * S} height={2 * S} rx={26} fill={y0 + y1 < 0 ? '#fff' : '#3a1c08'} opacity={sh * 0.55} /></g>;
                })}
              </g>
              <rect x={x - 60} y={868} width={120} height={14} rx={7} fill={ok > 0.5 ? '#3fe08c' : '#b57a40'} />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
