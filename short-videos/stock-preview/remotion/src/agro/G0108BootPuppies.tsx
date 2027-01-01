import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Tanah liat: anak anjing muncul bergilir dari but getah berwarna di beranda ladang. */
const Cl: React.FC<{d: string; c: string; o?: number}> = ({d, c, o = 9}) => <g><path d={d} fill="#3a2410" opacity={0.2} transform={`translate(${o} ${o * 1.3})`} /><path d={d} fill={c} /><path d={d} fill="url(#h)" /></g>;
const BT = [[330, '#f2c02e', '#fff6e6', '#c98a4a'], [700, '#3f9a5f', '#5a4038', '#3a2822'], [1080, '#e2483c', '#e6a964', '#fff2dc'], [1470, '#3f7fc4', '#f6ead6', '#2f2a2c']] as const;
export const G0108BootPuppies: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#a9d6e6'}}><Svg>
      <defs>{rg('h', [[0, '#fff', 0.45], [0.5, '#fff', 0.05], [1, '#1a0c00', 0.22]], 0.34, 0.2, 0.9)}{rg('s', [[0, '#4a2f14', 0.55], [1, '#4a2f14', 0]])}</defs>
      {Array.from({length: 9}, (_, i) => <g key={i}><path d={`M0 ${i * 92}H1920V${i * 92 + 90}H0Z`} fill={i % 2 ? '#b9dfeb' : '#aed8e7'} /><path d={`M0 ${i * 92 + 90}H1920`} stroke="#86b5c9" strokeWidth={6} /></g>)}<Cl o={6} d="M1560 90H1860V400H1560Z" c="#fff8ea" /><path d="M1586 116H1834V374H1586Z" fill="#7fc7e0" /><path d="M1586 330q120 -60 248 -10v54h-248z" fill="#8fcb74" /><path d="M1710 116V374M1586 245H1834" stroke="#fff8ea" strokeWidth={17} />
      <path d="M0 800H1920V1080H0Z" fill="#c98f55" />{[800, 890, 990].map((y) => <path key={y} d={`M0 ${y}H1920`} stroke="#8f5f33" strokeWidth={9} />)}<path d="M0 806H1920" stroke="#e9bd86" strokeWidth={8} />
      {BT.map(([x, c, f, e], i) => {
        const u = (((t * 2 - i * 0.25) % 1) + 1) % 1, up = u < 0.16 ? ease(u / 0.16) : u < 0.62 ? 1 : 1 - ease((u - 0.62) / 0.14), ov = u < 0.3 && u > 0.12 ? Math.sin(((u - 0.12) / 0.18) * Math.PI * 2) * 12 : 0, sq = 1 + (u < 0.16 ? Math.sin((u / 0.16) * Math.PI) * 0.05 : 0), y = 560 - up * 210 + ov, ti = up * wave(t, 6, i * 0.3) * 8, er = up * (wave(t, 6, i * 0.3 - 0.1) * 10), tg = u > 0.24 && u < 0.56 ? 1 : 0, bl = Math.max(0, 1 - Math.abs(u - 0.42) / 0.02);
        const bt = sm([x - 104, 520, x - 100, 700, x - 104, 860, x - 90, 920, x + 30, 930, x + 190, 926, x + 226, 870, x + 180, 810, x + 110, 770, x + 102, 640, x + 104, 520], true, 0.14);
        return <g key={i}><ellipse cx={x + 50} cy={934} rx={210} ry={28} fill="url(#s)" /><ellipse cx={x} cy={520} rx={106} ry={28} fill={mix(c, '#000000', 0.55)} />
          <clipPath id={'b' + i}><path d={`M${x - 400} -200H${x + 400}V520A106 28 0 0 1 ${x + 102} 524A106 28 0 0 1 ${x - 102} 524H${x - 400}Z`} /></clipPath>
          <g clipPath={`url(#b${i})`}><g transform={`translate(${x} ${y}) rotate(${ti})`}><Cl o={5} d={sm([-70, 240, -74, 90, -40, 50, 40, 50, 74, 90, 70, 240])} c={f} /><Cl d={sm([-96, -10, -80, -80, 0, -110, 80, -80, 96, -10, 70, 60, 0, 86, -70, 60])} c={f} />
            {[-1, 1].map((s) => <Cl key={s} o={5} d={sm([s * 70, -84, s * 116, -70 + er * s, s * 136, 0 + er * s, s * 116, 56 + er * s, s * 90, 40, s * 80, -20])} c={e} />)}{i === 2 && <path d={sm([-14, -104, 14, -104, 18, -40, 0, -10, -18, -40])} fill={e} />}{i === 0 && <ellipse cx={38} cy={-14} rx={34} ry={38} fill={e} opacity={0.9} />}
            <Cl o={3} d={sm([-46, 24, 0, 6, 46, 24, 44, 60, 0, 78, -44, 60])} c={i === 1 ? '#d9b08a' : '#fffaf0'} />{[-38, 38].map((X) => <g key={X}><circle cx={X} cy={-16} r={17} fill="#1a100c" /><circle cx={X - 5} cy={-22} r={6} fill="#fff" />{bl > 0.05 && <ellipse cx={X} cy={-16} rx={19} ry={19 * bl} fill={i === 0 && X > 0 ? e : f} />}</g>)}<ellipse cy={22} rx={19} ry={13} fill="#1a100c" /><ellipse cx={-5} cy={17} rx={6} ry={4} fill="#fff" opacity={0.7} />{tg ? <path d={sm([-14, 48, 14, 48, 15, 78 + wave(t, 16) * 5, 0, 92 + wave(t, 16) * 5, -15, 78 + wave(t, 16) * 5])} fill="#f2788a" /> : null}<path d="M-20 46Q0 58 20 46" stroke="#5a3a2a" strokeWidth={6} fill="none" strokeLinecap="round" /></g></g>
          <g transform={`translate(${x} 930) scale(${2 - sq} ${sq}) translate(${-x} -930)`}><Cl d={bt} c={c} /><path d={`M${x - 104} 530Q${x} 566 ${x + 104} 530V572Q${x} 606 ${x - 104} 572Z`} fill={mix(c, '#ffffff', 0.35)} /><Cl o={4} d={`M${x - 104} 896H${x + 226}V936H${x - 104}Z`} c={mix(c, '#000000', 0.35)} /><path d={`M${x - 70} 620Q${x - 76} 720 ${x - 70} 800`} stroke="#fff" strokeWidth={17} opacity={0.45} strokeLinecap="round" fill="none" /></g>
          {up > 0.6 && [-1, 1].map((s) => <Cl key={s} o={4} d={sm([x + s * 34, 520, x + s * 44, 492, x + s * 74, 490, x + s * 86, 516, x + s * 80, 552, x + s * 50, 560])} c={f} />)}</g>;
      })}
      {[[120, 900], [1800, 920]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y + 60} rx={110} ry={17} fill="url(#s)" /><Cl o={5} d={`M${x - 60} ${y - 20}H${x + 60}L${x + 46} ${y + 62}H${x - 46}Z`} c="#c9683f" />{[-34, 0, 34].map((a, j) => <g key={a} transform={`translate(${x + a * 0.6} ${y - 20}) rotate(${a + wave(t, 2, j * 0.2) * 5})`}><path d="M0 0V-80" stroke="#4f8f45" strokeWidth={11} strokeLinecap="round" />{[0, 72, 144, 216, 288].map((d) => <circle key={d} cx={Math.cos(d * TAU / 360) * 17} cy={-92 + Math.sin(d * TAU / 360) * 17} r={14} fill={j % 2 ? '#fff' : '#f58fa8'} />)}<circle cy={-92} r={11} fill="#ffcf3f" /></g>)}</g>)}
    </Svg></AbsoluteFill>
  );
};
