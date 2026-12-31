import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Langsir manik: 48 utas beralun ditiup angin; corak berkod (berlian, zigzag, titik) turun satu ulangan setiap loop. */
const N = 48, NB = 32, DX = 41, DY = 36, PER = 24;
const code = (i: number, r: number) => { const m = ((r % PER) + PER) % PER, x = ((i % 16) + 16) % 16, d = Math.abs(x - 8) + Math.abs(m - 8); if (d === 7 || d === 3) return 1; if (d < 2) return 2; if (m >= 17 && m <= 22) { const z = Math.abs((x % 8) - 4); return m - 17 === z || m - 18 === z ? 2 : 0; } return (x * 7 + m * 3) % 29 === 0 ? 3 : 0; };
const COL = [['#274a86', '#4f7cc4', '#122a54'], ['#d9402f', '#ff8a70', '#7a1810'], ['#f4e6c8', '#ffffff', '#b09a6c'], ['#e8ae3a', '#ffe08a', '#8a5a10']];
const JT = (() => { const r = mulberry32(4); return Array.from({length: N}, () => r()); })();
export const Y480BeadCurtain: React.FC = () => {
  const t = useT(), fall = Math.floor(t * PER), fr = t * PER - fall;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#f0c98a'}}>
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe9bd" /><stop offset="0.6" stopColor="#f5b97a" /><stop offset="1" stopColor="#c96f4a" /></linearGradient><radialGradient id="sn"><stop offset="0" stopColor="#fffbe8" /><stop offset="0.3" stopColor="#fff0b8" stopOpacity="0.8" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient><linearGradient id="rd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c98a4e" /><stop offset="0.4" stopColor="#8a5228" /><stop offset="1" stopColor="#4a2810" /></linearGradient>
        {COL.map(([a, b, c], i) => <radialGradient key={i} id={`b${i}`} cx="0.34" cy="0.28" r="0.85"><stop offset="0" stopColor={b} /><stop offset="0.45" stopColor={a} /><stop offset="1" stopColor={c} /></radialGradient>)}
        {COL.map((_, i) => <g key={i} id={`d${i}`}><circle r={17.4} fill={`url(#b${i})`} /><ellipse cx={-5.5} cy={-6.5} rx={5} ry={3.4} fill="#fff" opacity={0.75} transform="rotate(-35 -5.5 -6.5)" /></g>)}
      </defs>
      <rect width={W} height={H} fill="url(#bg)" /><circle cx={420} cy={420} r={620} fill="url(#sn)" /><path d="M0 860C400 800 900 880 1920 820V1080H0Z" fill="#b5603f" opacity={0.6} /><path d="M0 940C500 900 1200 960 1920 910V1080H0Z" fill="#8a4030" opacity={0.6} />
      {Array.from({length: N}, (_, i) => {
        const x0 = 14 + i * DX - 10, open = 62 * Math.exp(-(((x0 - 500) / 330) ** 2)) * Math.sign(x0 - 500 || 1) * 2.1, pts: [number, number, number][] = [];
        for (let b = 0; b <= NB; b++) { const y = 58 + (b - 1 + fr) * DY, k = Math.max(0, (y - 58) / 1080), s = 26 * k ** 1.3 * (wave(t, 2, -i * 0.045 - k * 0.16) + 0.4 * wave(t, 3, -i * 0.09 + JT[i] * 0.1)); pts.push([x0 + s + open * Math.sin(Math.min(1, k * 1.15) * 1.57) ** 1.4, y, code(i, b - fall)]); }
        return <g key={i}><path d={'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')} stroke="#6a3a1c" strokeWidth={2.5} fill="none" />{pts.map((p, b) => <use key={b} href={`#d${p[2]}`} x={p[0].toFixed(1)} y={p[1].toFixed(1)} />)}</g>;
      })}
      <rect y={0} width={W} height={62} fill="url(#rd)" /><path d="M0 12H1920" stroke="#f0c48a" strokeWidth={5} opacity={0.6} />{Array.from({length: N}, (_, i) => <circle key={i} cx={4 + i * DX} cy={62} r={9} fill="#e8ae3a" stroke="#6a3a0c" strokeWidth={3} />)}
    </svg>
  );
};
