import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Jubin majolika Mediterranean: jubin lemon lukisan tangan berpaling jadi corak biru dan kembali, beralun menyerong. Ruang teks dinding plaster bawah. */
const S = 214, B1 = '#1f4fa8', B2 = '#5b8ed8', B3 = '#143676';
const Lemon: React.FC<{x: number; y: number; r: number; s: number}> = ({x, y, r, s}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-46 0C-44 -26 -22 -36 0 -35C20 -34 34 -24 42 -10C52 -8 58 -4 57 1C56 6 50 9 42 9C34 24 20 34 0 35C-22 36 -44 26 -46 0Z" fill="#f8cc2c" stroke={B3} strokeWidth={3} /><path d="M-38 10C-20 28 18 30 38 10C32 24 18 33 0 34C-20 35 -36 26 -38 10Z" fill="#e09a14" opacity={0.75} /><path d="M-30 -14C-22 -24 -8 -28 6 -27" stroke="#fff6c0" strokeWidth={6} strokeLinecap="round" fill="none" />{[[-14, 4], [6, -4], [20, 8], [-2, 14]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={1.8} fill="#c8860e" />)}</g>;
const Leaf: React.FC<{x: number; y: number; r: number; s: number}> = ({x, y, r, s}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M0 0C14 -24 48 -28 72 -4C48 20 16 20 0 0Z" fill="#4f9a4a" stroke={B3} strokeWidth={2.6} /><path d="M2 0C24 2 46 0 66 -4M20 1l10 -12M36 1l10 -12M24 2l10 9" stroke="#d4ecb0" strokeWidth={2.4} fill="none" strokeLinecap="round" /></g>;
const Front: React.FC<{v: number}> = ({v}) => <g transform={`rotate(${v * 90})`}><Leaf x={-14} y={-20} r={-150} s={0.92} /><Leaf x={10} y={-26} r={-36} s={0.92} /><Leaf x={18} y={22} r={42} s={0.86} /><Leaf x={-24} y={24} r={150} s={0.8} /><path d="M-60 58C-30 30 20 -10 62 -56" stroke="#6b4a2a" strokeWidth={5} fill="none" strokeLinecap="round" /><Lemon x={-18} y={16} r={-38} s={0.98} /><Lemon x={36} y={-14} r={24} s={0.76} />{[[62, 44], [-58, -48]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy={-10} rx={6.4} ry={9.4} transform={`rotate(${a})`} fill="#fff" stroke={B1} strokeWidth={2} />)}<circle r={5} fill="#f8cc2c" stroke={B1} strokeWidth={1.4} /></g>)}</g>;
const Back: React.FC = () => <g>{[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M0 -8C22 -32 22 -62 0 -88C-22 -62 -22 -32 0 -8Z" fill={B1} /><path d="M0 -22C10 -38 10 -56 0 -72C-10 -56 -10 -38 0 -22Z" fill="#f8cc2c" /><g transform="rotate(45)"><path d="M0 -12C14 -36 14 -66 0 -96C-14 -66 -14 -36 0 -12Z" fill={B2} /><path d="M0 -36V-78" stroke="#fdf9ee" strokeWidth={4} strokeLinecap="round" /></g></g>)}<circle r={19} fill="#fdf9ee" stroke={B1} strokeWidth={5} /><circle r={8} fill="#f08a2a" /></g>;
const Edge: React.FC = () => <g>{[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M-107 -107H-55A52 52 0 0 1 -107 -55Z" fill={B1} /><path d="M-107 -107H-74A33 33 0 0 1 -107 -74Z" fill="#f8cc2c" /></g>)}<rect x={-103} y={-103} width={206} height={206} fill="none" stroke={B2} strokeWidth={3} opacity={0.7} /></g>;
const crk = Array.from({length: 45}, (_, i) => { const r = mulberry32(i + 3); let x = -90 + r() * 180, y = -90 + r() * 180, d = `M${x} ${y}`; for (let k = 0; k < 5; k++) { x += (r() - 0.5) * 50; y += (r() - 0.5) * 50; d += `L${x.toFixed(0)} ${y.toFixed(0)}`; } return d; });
const ease = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };

export const F148LemonMajolica: React.FC = () => {
  const t = useT(), r = mulberry32(6);
  return (
    <AbsoluteFill style={{background: '#f6efe0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="gz" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="0.35" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#1a2c5a" stopOpacity="0.16" /></linearGradient><linearGradient id="pl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbf6ea" /><stop offset="1" stopColor="#e6d8bc" /></linearGradient><linearGradient id="sd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6a5230" stopOpacity="0.45" /><stop offset="1" stopColor="#6a5230" stopOpacity="0" /></linearGradient><linearGradient id="su" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff4c8" stopOpacity="0.5" /><stop offset="0.5" stopColor="#fff4c8" stopOpacity="0" /><stop offset="1" stopColor="#1a2c5a" stopOpacity="0.2" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#pl)" />
        {Array.from({length: 150}, (_, i) => <path key={i} d={`M${r() * W} ${690 + r() * 390}q${20 + r() * 40} ${r() * 20 - 10} ${50 + r() * 90} ${r() * 12 - 6}`} stroke={i % 2 ? '#fff' : '#c8b48c'} strokeWidth={4 + r() * 10} strokeLinecap="round" fill="none" opacity={0.17} />)}
        <rect width={W} height={3 * S} fill="#bfb39a" />
        {Array.from({length: 27}, (_, n) => {
          const i = n % 9, j = Math.floor(n / 9), d = (i + j * 1.2) / 11, u = (((t + 0.12 - d * 0.5) % 1) + 1) % 1, p = ease((u - 0.02) / 0.15) - ease((u - 0.5) / 0.15), a = p * Math.PI, c = Math.cos(a), sx = Math.max(0.03, Math.abs(c)), front = c >= 0, x = i * S + S / 2 - 3, y = j * S + S / 2, li = Math.sin(a);
          return (
            <g key={n} transform={`translate(${x} ${y})`}>
              <rect x={-104} y={-104} width={208} height={208} fill="#8f8268" opacity={0.6} />
              <g transform={`translate(0 ${-li * 7}) scale(${sx * (1 + li * 0.07)} ${1 + li * 0.07}) skewY(${(front ? 1 : -1) * li * 7})`}>
                <rect x={-104 + 7} y={-104 + 9} width={208} height={208} rx={8} fill="#4a3c22" opacity={0.32} /><rect x={-104} y={-104} width={208} height={208} rx={7} fill={front ? '#fdfaf0' : '#eef4fb'} /><g transform="scale(.965)">{front ? <Front v={(i * 3 + j * 2) % 4} /> : <Back />}<Edge /></g>
                <path d={crk[n]} stroke="#8a7a58" strokeWidth={1.1} fill="none" opacity={0.4} /><rect x={-104} y={-104} width={208} height={208} rx={7} fill="url(#gz)" /><rect x={-104} y={-104} width={208} height={208} rx={7} fill={front ? '#0d1c40' : '#fff'} opacity={li * 0.3} />
              </g>
            </g>
          );
        })}
        {/* jalur sempadan + bayang */}
        <rect y={3 * S} width={W} height={58} fill="url(#sd)" transform="translate(0 34)" /><rect y={3 * S - 2} width={W} height={38} fill={B1} /><rect y={3 * S + 2} width={W} height={7} fill="#fff" opacity={0.35} />{Array.from({length: 33}, (_, i) => <g key={i} transform={`translate(${30 + i * 58} ${3 * S + 17})`}><path d="M-22 0L0 -11L22 0L0 11Z" fill="#f8cc2c" /><circle r={4} fill={B3} /></g>)}
        {/* bayang dahan bergerak di plaster */}
        <g opacity={0.13} fill="#4a3c22" transform={`translate(${1500 + wave(t, 1) * 16} 760) rotate(${wave(t, 1, 0.1) * 2.4})`}><path d="M500 -40C340 30 180 60 -20 150L-24 142C170 46 330 14 490 -60Z" />{Array.from({length: 11}, (_, i) => <path key={i} d="M0 0C24 -40 80 -46 120 -8C80 32 26 32 0 0Z" transform={`translate(${430 - i * 42} ${-10 + i * 14}) rotate(${i % 2 ? 60 + wave(t, 2, i / 11) * 7 : 210 + wave(t, 2, i / 11) * 7})`} />)}<ellipse cx={250} cy={150} rx={50} ry={66} /><ellipse cx={90} cy={190} rx={44} ry={58} /></g>
        <rect width={W} height={3 * S} fill="url(#su)" />
      </svg>
    </AbsoluteFill>
  );
};
