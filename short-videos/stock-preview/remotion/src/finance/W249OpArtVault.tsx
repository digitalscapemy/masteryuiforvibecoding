import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Ilusi op-art: cincin pintu kebal bergaris berputar bertentangan, lebar jalur berdenyut dan pusat seperti bergerak dalam. */
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const G = '#0e3b2c', C = '#f3ecd4';
const RG = [[620, 74], [540, 60], [470, 48], [405, 40], [345, 34], [290, 28], [240, 24], [195, 20], [155, 16], [120, 12]];
const sector = (R: number, r: number, a: number, b: number, tw: number) => { const p: string[] = []; const S = 5; for (let i = 0; i <= S; i++) { const k = i / S, q = R + (r - R) * k, an = a + tw * k; p.push(`${(Math.cos(an) * q).toFixed(1)} ${(Math.sin(an) * q).toFixed(1)}`); } for (let i = S; i >= 0; i--) { const k = i / S, q = R + (r - R) * k, an = b + tw * k; p.push(`${(Math.cos(an) * q).toFixed(1)} ${(Math.sin(an) * q).toFixed(1)}`); } return `M${p.join('L')}Z`; };

export const W249OpArtVault: React.FC = () => {
  const t = useT();
  const dr = (R: number) => 1 + 0.03 * wave(t, 2, R / 700);
  return (
    <AbsoluteFill style={{background: '#f3ecd4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill={C} />
        {seq(41).map((i) => { const x = i * 48; let s = `M${x} -10`; const e = (y: number, o: number) => { const dx = x + o - 960, dy = y - 540, d = Math.hypot(dx, dy), f = 90 * Math.exp(-(((d - 690) / 170) ** 2)) * (1 + 0.35 * wave(t, 1, d / 900)); return x + o + dx / (d + 1) * f; }; s = ''; for (let y = -10; y <= 1090; y += 25) s += `${y > -10 ? 'L' : 'M'}${e(y, 0).toFixed(1)} ${y}`; for (let y = 1090; y >= -10; y -= 25) s += `L${e(y, 24 + 6 * wave(t, 1, i / 10)).toFixed(1)} ${y}`; return <path key={i} d={s + 'Z'} fill={G} />; })}
        <g transform="translate(960 540)">
          <circle r={650} fill={C} /><circle r={632} fill={G} />
          {RG.map(([R, n], i) => { const r = i < RG.length - 1 ? RG[i + 1][0] : 86, dir = i % 2 ? 1 : -1, m = n / 2, tw = dir * 0.32, k = 0.5 + 0.18 * wave(t, 1, i * 0.1); return <g key={i} transform={`rotate(${dir * t * 360 / m * (3 + (i % 3))})`}><circle r={R * dr(R)} fill={i % 2 ? C : G} /><path d={seq(m).map((q) => sector(R * dr(R), r * dr(r) - 1, q / m * TAU, (q + k) / m * TAU, tw)).join('')} fill={i % 2 ? G : C} /></g>; })}
          {RG.map(([R], i) => <circle key={i} r={R * dr(R)} fill="none" stroke={i % 2 ? G : C} strokeWidth={7 - i * 0.5} />)}
          <circle r={90} fill={G} /><circle r={78} fill={C} /><g transform={`rotate(${t * 120})`}>{seq(3).map((i) => <path key={i} transform={`rotate(${i * 120})`} d="M-12 0L-8 -74H8L12 0Z" fill={G} />)}</g><circle r={26} fill={G} /><circle r={12} fill={C} />
          {seq(8).map((i) => { const a = i * 45 + 22.5; return <g key={i} transform={`rotate(${a}) translate(${640 + 22 * wave(t, 2, i % 2 * 0.5)} 0)`}><rect x={-46} y={-40} width={120} height={80} rx={8} fill={C} stroke={G} strokeWidth={9} /><path d="M-30 -22H60M-30 0H60M-30 22H60" stroke={G} strokeWidth={9} /></g>; })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
