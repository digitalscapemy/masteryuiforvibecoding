import React from 'react';
import {H, mulberry32, useT, W} from '../lib';

/** Jubin truchet: tiga jalur setiap lengkok; jubin berpusing suku pusingan ikut gelombang, laluan bertukar tetapi sentiasa bersambung. */
const S = 160, r0 = mulberry32(90), T = Array.from({length: 13 * 8}, (_, k) => ({i: k % 13, j: Math.floor(k / 13), a: Math.floor(r0() * 4), e: r0(), n: [r0() > 0.35 ? 1 : 0, r0() > 0.35 ? 1 : 0, r0() > 0.5 ? 1 : 2]}));
const sm = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
const arc = (cx: number, cy: number, r: number, k: number) => k ? `M${cx} ${cy + r}A${r} ${r} 0 0 0 ${cx + r} ${cy}` : '';
export const Y474TruchetCipher: React.FC = () => {
  const t = useT(), RD = '#b8432f', CR = '#f4e6cc', BL = '#23486e', YL = '#e6a93c';
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: CR}}>
      <defs><radialGradient id="lt" cx="0.3" cy="0.2" r="1"><stop offset="0" stopColor="#fff" stopOpacity="0.22" /><stop offset="0.6" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#1c0f08" stopOpacity="0.4" /></radialGradient></defs>
      <rect width={W} height={H} fill={CR} />
      {T.slice().sort((p, q) => { const f = (z: (typeof T)[number]) => { const w = (((t * 1 - (z.i + z.j * 0.7) / 26) % 1) + 1) % 1; return w < 0.6 ? 1 : 0; }; return f(p) - f(q); }).map((q) => {
        // empat pusingan 90 darjah setiap loop, setiap jubin ikut giliran gelombang (jumlah 360)
        const w = (((t - (q.i + q.j * 0.7) / 26 - q.e * 0.03) % 1) + 1) % 1; let turn = 0, mv = 0; for (let k = 0; k < 4; k++) { const f = sm((w - 0.04 - k * 0.25) / 0.13); turn += f; mv = Math.max(mv, Math.sin(Math.PI * Math.min(1, Math.max(0, (w - 0.04 - k * 0.25) / 0.13)))); }
        const cx = q.i * S - 80 + S / 2, cy = q.j * S - 100 + S / 2, sc = 1 - 0.16 * mv, h = S / 2;
        const bands = (x: number, y: number) => <g fill="none">{[[h, 66, BL], [h, 50, CR], [h, 34, RD], [h, 18, YL]].map(([r, sw, c], n) => <path key={n} d={arc(x, y, r as number, 1)} stroke={c as string} strokeWidth={sw as number} />)}</g>;
        return <g key={`${q.i}-${q.j}`} transform={`translate(${cx} ${cy})`}>
          {mv > 0.02 && <rect x={-h} y={-h} width={S} height={S} fill={BL} />}
          <g transform={`rotate(${(q.a + turn) * 90}) scale(${sc})`}><svg x={-h} y={-h} width={S} height={S} viewBox={`0 0 ${S} ${S}`} overflow="hidden"><rect width={S} height={S} fill={CR} /><g transform={`translate(0 ${0}) `}>{bands(0, 0)}</g><g transform={`rotate(180 ${h} ${h})`}>{bands(0, 0)}</g><circle cx={0} cy={0} r={26} fill={RD} /><circle cx={S} cy={S} r={26} fill={RD} /><circle cx={S} cy={0} r={26} fill={RD} /><circle cx={0} cy={S} r={26} fill={RD} /></svg>{mv > 0.02 && <rect x={-h} y={-h} width={S} height={S} fill="none" stroke="#fff" strokeWidth={5} opacity={mv * 0.8} />}</g></g>;
      })}
      <rect width={W} height={H} fill="url(#lt)" />
    </svg>
  );
};
