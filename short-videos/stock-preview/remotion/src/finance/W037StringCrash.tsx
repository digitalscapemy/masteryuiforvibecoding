import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Seni tali pada papan walnut: benang antara dua barisan paku membentuk lengkung jatuh; hujung benang berjalan dari paku ke paku. */
const r = mulberry32(37), N = 44;
const A = Array.from({length: N}, (_, i) => [230, 170 + (i / (N - 1)) * 740]), B = Array.from({length: N}, (_, i) => [230 + (i / (N - 1)) * 1130, 910]);
const L = [[330, 210], [470, 330], [560, 270], [690, 470], [800, 400], [930, 620], [1040, 560], [1180, 760], [1330, 720], [1500, 880]];
const GR = Array.from({length: 120}, () => ({x: r() * W, y: r() * H, l: 200 + r() * 700, w: 1.5 + r() * 5, o: 0.08 + r() * 0.2, b: (r() - 0.5) * 24}));
const Pin: React.FC<{x: number; y: number; g?: number}> = ({x, y, g = 0}) => <g transform={`translate(${x} ${y})`}><ellipse cx={7} cy={9} rx={9} ry={7} fill="#0d0603" opacity={0.6} /><circle r={7.5 + 3 * g} fill="#d8b36a" /><circle cx={-2} cy={-2.5} r={3} fill="#fff4d2" /></g>;
export const W037StringCrash: React.FC = () => {
  const t = useT(), k = t * N, sh = 3 * wave(t, 1);
  const str = Array.from({length: N}, (_, i) => { const p = (i + k) % N, j = Math.floor(p), f = p - j, e = f * f * (3 - 2 * f), q = (a: number[][]) => { const n = Math.min(N - 1, j + 1); return [a[j][0] + (a[n][0] - a[j][0]) * e, a[j][1] + (a[n][1] - a[j][1]) * e]; }; const u = p / (N - 1), o = Math.min(1, p / 1.5, (N - p) / 1.5); return {a: q(A), b: q(B), o: Math.max(0, o), u, i}; });
  const fan = (t * 9) % 9, fi = Math.floor(fan), ff = fan - fi;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(110deg, #4b2a18 0%, #38200f 50%, #231207 100%)'}}>
      <svg width={W} height={H}>
        <defs><radialGradient id="w37l" cx=".28" cy=".22" r=".9"><stop offset="0" stopColor="#ffdba4" stopOpacity=".38" /><stop offset=".6" stopColor="#ffdba4" stopOpacity=".04" /><stop offset="1" stopColor="#000" stopOpacity=".45" /></radialGradient></defs>
        {[0, 1, 2, 3].map((i) => <g key={i}><rect y={i * 270} width={W} height={268} fill={i % 2 ? '#442616' : '#4d2c1a'} /><path d={`M0 ${i * 270 + 269}H${W}`} stroke="#160a04" strokeWidth={5} /></g>)}
        {GR.map((g, i) => <path key={i} d={`M${g.x - 200} ${g.y}q${g.l / 2} ${g.b} ${g.l} 0`} stroke={i % 3 ? '#1d0e06' : '#7a4a2c'} strokeWidth={g.w} opacity={g.o} fill="none" />)}
        <rect width={W} height={H} fill="url(#w37l)" />
        {str.map((s) => <path key={'s' + s.i} d={`M${s.a[0] + 9} ${s.a[1] + 13}L${s.b[0] + 9} ${s.b[1] + 13}`} stroke="#0d0603" strokeWidth={4} opacity={0.32 * s.o} />)}
        {str.map((s) => <path key={s.i} d={`M${s.a[0]} ${s.a[1]}L${s.b[0]} ${s.b[1]}`} stroke={`hsl(${38 - 34 * s.u} ${30 + 60 * s.u}% ${90 - 28 * s.u}%)`} strokeWidth={3} opacity={0.88 * s.o} />)}
        {A.map((p, i) => <Pin key={i} x={p[0]} y={p[1]} />)}{B.map((p, i) => <Pin key={i} x={p[0]} y={p[1]} />)}
        {L.slice(0, -1).map((p, i) => { const q = L[i + 1]; return [0, 1, 2, 3, 4, 5].map((n) => { const o = (n - 2.5) * 5, vib = Math.exp(-(((((fan - i) % 9) + 9) % 9) * 1.1)) * 16 * wave(t, 45, n * 0.13), mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2; return <g key={`${i}-${n}`} fill="none"><path d={`M${p[0] + 10} ${p[1] + o + 14}Q${mx + 10} ${my + vib + 14} ${q[0] + 10} ${q[1] - o + 14}`} stroke="#0d0603" strokeWidth={4} opacity={0.25} /><path d={`M${p[0]} ${p[1] + o}Q${mx} ${my + vib} ${q[0]} ${q[1] - o}`} stroke={['#ff6a55', '#e2382f', '#ff8a70', '#c92a26', '#ff6a55', '#f04a3c'][n]} strokeWidth={4} /></g>; }); })}
        {L.map((p, i) => { const g = i === fi ? 1 - ff : i === fi + 1 ? ff : 0; return <g key={i}><circle cx={p[0]} cy={p[1]} r={17 + 5 * g} fill="#7a1713" opacity={0.85} /><Pin x={p[0]} y={p[1]} g={1 + g} /></g>; })}
        {(() => { const a = L[Math.min(9, fi)], b = L[Math.min(9, fi + 1)], x = a[0] + (b[0] - a[0]) * ff, y = a[1] + (b[1] - a[1]) * ff; return <circle cx={x} cy={y} r={15} fill="#fff1d6" stroke="#e2382f" strokeWidth={6} opacity={Math.min(1, fan * 3, (9 - fan) * 3)} />; })()}
        <g transform={`translate(1700 930) rotate(${t * 360})`}><circle r={92} fill="#b32420" />{Array.from({length: 7}, (_, i) => <path key={i} d={`M${-Math.sqrt(7900 - ((i - 3) * 22) ** 2)} ${(i - 3) * 22}Q0 ${(i - 3) * 22 + (i > 4 ? 14 : 30)} ${Math.sqrt(7900 - ((i - 3) * 22) ** 2)} ${(i - 3) * 22}`} stroke={i % 2 ? '#e8503f' : '#7a1713'} strokeWidth={9} fill="none" />)}<circle r={26} fill="#e7c892" /><circle r={12} fill="#4b2a18" /></g>
        <path d={`M1500 880Q${1590} ${800 + sh * 4} 1640 ${866}`} fill="none" stroke="#e2382f" strokeWidth={5} />
      </svg>
    </AbsoluteFill>
  );
};
