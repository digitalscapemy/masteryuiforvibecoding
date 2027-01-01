// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';


const r = mulberry32(396), LC = [[330, 380, 250, 0, 0], [760, 700, 290, 1, 0.3], [820, 210, 190, 2, 0.6], [240, 860, 180, 1, 0.75], [1180, 440, 200, 0, 0.45], [560, 480, 120, 2, 0.15], [1120, 880, 170, 2, 0.9], [1430, 170, 110, 1, 0.2], [1500, 760, 120, 0, 0.55]], FR = LC.map(() => { const n = 30; return Array.from({length: n}, (_, i) => [(i / n) * TAU + (r() - 0.5) * 0.12, 0.84 + r() * 0.24, 0.09 + r() * 0.06]); }), SP = Array.from({length: 420}, () => [r() * W, r() * H, r() * 5 + 1.5, r()]);
/** Liken merebak atas batu; tompok bercincin mengembang, risograph. */
export const Z0396LichenGrowth: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs>{[['o', '#e8692a', 12, 3.2], ['n', '#5f9a78', 12, 3], ['k', '#4a5058', 14, 2.6]].map(([k, c, q, s], i) => <pattern key={k as string} id={k as string} width={q as number} height={q as number} patternUnits="userSpaceOnUse" patternTransform={`rotate(${20 + i * 27})`}><circle cx={6} cy={6} r={s as number} fill={c as string} /></pattern>)}</defs><rect width={W} height={H} fill="#cfcbc0" /><rect width={W} height={H} fill="url(#k)" opacity={0.28} /><g fill="#4a5058">{SP.map(([x, y, q, p], i) => <circle key={i} cx={x} cy={y} r={q} opacity={0.2 + p * 0.45} />)}</g><g fill="none" stroke="#4a5058" strokeLinecap="round"><path d="M-20 560Q300 600 520 820T980 1100M1000 -20Q980 200 1260 330T1700 520T1940 500M1260 330Q1300 560 1660 640" strokeWidth={9} opacity={0.75} /><path d="M520 820Q420 900 440 1100M1700 520Q1780 700 1740 1100" strokeWidth={5} opacity={0.6} /></g><path d="M1640 300Q1760 260 1940 320M1560 900Q1700 860 1940 900" stroke="#efece2" strokeWidth={17} strokeLinecap="round" opacity={0.6} fill="none" />
{LC.map(([x, y, R, k, p], i) => { const g = 0.72 + 0.28 * wave(t, 1, p), c = ['#e8692a', '#5f9a78', '#f2a23a'][k], pat = k === 1 ? 'url(#n)' : 'url(#o)'; const lob = (q, w) => FR[i].map(([a, l, s], j) => <circle key={j} cx={Math.cos(a) * R * q * l * g} cy={Math.sin(a) * R * q * l * g} r={R * s * 1.5 * w * (0.8 + 0.2 * wave(t, 2, j * 0.21))} />); return <g key={i} transform={`translate(${x} ${y})`}><g transform="translate(9 9)" fill={pat}><circle r={R * 0.95 * g} />{lob(1, 1.05)}</g><g fill={c}><circle r={R * 0.9 * g} />{lob(1, 1)}</g><g fill="#efece2"><circle r={R * 0.74 * g} />{lob(0.76, 0.62)}</g><g fill={pat}><circle r={R * 0.74 * g} /></g><g fill={c}><circle r={R * 0.52 * g} />{lob(0.54, 0.5)}</g><g fill="#efece2"><circle r={R * 0.33 * g} />{lob(0.34, 0.34)}</g>{Array.from({length: 15}, (_, j) => { const a = j * 2.4, q = Math.sqrt(j / 15) * R * 0.3 * g, w = 0.5 + 0.5 * wave(t, 2, j * 0.13 + p); return <g key={j} transform={`translate(${Math.cos(a) * q} ${Math.sin(a) * q})`}><circle r={R * (0.03 + 0.018 * w)} fill="#4a5058" /><circle r={R * 0.018} fill={c} /></g>; })}{[0, 1].map((j) => { const u = (t * 2 + j / 2 + p) % 1; return <circle key={j} r={R * (0.9 + u * 0.45) * g} fill="none" stroke={c} strokeWidth={6} strokeDasharray="4 17" strokeLinecap="round" opacity={Math.sin(Math.PI * u) * 0.9} />; })}</g>; })}
    </svg></AbsoluteFill>
  );
};
