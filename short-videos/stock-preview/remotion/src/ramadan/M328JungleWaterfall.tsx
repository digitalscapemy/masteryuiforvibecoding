import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Air terjun hutan hujan papercut: jalur kertas air mengalir turun, daun berlapis, enggang bertenggek. */
const Cut: React.FC<{d: string; f: string; e?: number}> = ({d, f, e = 10}) => <g><path d={d} transform={`translate(0 ${e * 1.9})`} fill="#03221f" opacity={0.16} /><path d={d} transform={`translate(0 ${e})`} fill="#03221f" opacity={0.26} /><path d={d} fill={f} /></g>;
const cliff = (x0: number, side: number, sd: number) => { const r = mulberry32(sd); let d = `M${side < 0 ? -30 : W + 30} -30L${x0} -30`; for (let y = 0; y < 900; y += 74) { const x = x0 + (r() - 0.5) * 60 + side * Math.max(0, (y - 560) * -0.16); d += `L${x.toFixed(0)} ${y + r() * 20}L${(x + side * -(14 + r() * 26)).toFixed(0)} ${y + 50 + r() * 16}`; } return d + `L${side < 0 ? -30 : W + 30} 940Z`; };
const Leaf: React.FC<{x: number; y: number; a: number; s: number; f: string; g: string; t: number; ph: number; k: 'm' | 'b' | 'p'}> = ({x, y, a, s, f, g, t, ph, k}) => {
  const rot = a + wave(t, 1, ph) * 5 + wave(t, 2, ph) * 1.6;
  const mon = 'M0 0C-60 -40 -150 -120 -140 -240C-134 -320 -60 -380 0 -420C60 -380 134 -320 140 -240C150 -120 60 -40 0 0Z';
  const cuts = [-1, 1].map((q) => [0, 1, 2, 3].map((i) => `M${q * 160} ${-120 - i * 66}L${q * 44} ${-104 - i * 62}L${q * 158} ${-150 - i * 66}Z`).join('')).join('');
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {k === 'm' && <><Cut d={mon} f={f} /><path d={cuts} fill={g} /><path d={`M0 0V-396${[0, 1, 2, 3].map((i) => `M0 ${-70 - i * 70}L-96 ${-150 - i * 60}M0 ${-70 - i * 70}L96 ${-150 - i * 60}`).join('')}`} stroke={g} strokeWidth={6} fill="none" /></>}
    {k === 'b' && <><Cut d="M0 0C-90 -110 -100 -330 0 -520C100 -330 90 -110 0 0Z" f={f} /><path d={`M0 0V-490${Array.from({length: 9}, (_, i) => `M0 ${-50 - i * 46}L-${66 - Math.abs(i - 4) * 6} ${-96 - i * 46}M0 ${-50 - i * 46}L${66 - Math.abs(i - 4) * 6} ${-96 - i * 46}`).join('')}`} stroke={g} strokeWidth={5} fill="none" /></>}
    {k === 'p' && Array.from({length: 11}, (_, i) => { const q = -80 + i * 16; return <g key={i} transform={`rotate(${q})`}><Cut d="M-9 -20Q-26 -200 0 -330Q26 -200 9 -20Z" f={i % 2 ? f : g} e={5} /></g>; })}
  </g>;
};
export const M328JungleWaterfall: React.FC = () => {
  const t = useT();
  const strips = Array.from({length: 11}, (_, i) => ({x: 772 + i * 38, c: ['#e9fbf6', '#a8e6de', '#d2f5ee', '#7fd0cf', '#f7fffc'][i % 5], w: 44 - (i % 3) * 6, p: i * 0.17}));
  return (
    <AbsoluteFill style={{background: '#cfeee0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdf0c8" /><stop offset="1" stopColor="#9fdcc8" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#s)" />
        <g transform="translate(960 190)"><Cut d="M34 -84A92 92 0 1 0 84 38A74 74 0 1 1 34 -84Z" f="#f7b955" e={5} /></g>
        {[['M-20 420Q300 240 620 360T1300 340T1940 300V1100H-20Z', '#a9dcc0'], ['M-20 520Q280 380 560 470L700 480H1220Q1500 420 1940 440V1100H-20Z', '#7cc4a4']].map(([d, f], i) => <Cut key={i} d={d} f={f} e={8} />)}
        {Array.from({length: 12}, (_, i) => { const x = i < 6 ? 60 + i * 100 : 1290 + (i - 6) * 110, y = 500 - (i % 3) * 30; return <Cut key={i} d={`M${x} ${y + 60}V${y - 30}Q${x - 70} ${y - 40} ${x - 50} ${y - 100}Q${x - 20} ${y - 170} ${x + 30} ${y - 140}Q${x + 90} ${y - 120} ${x + 66} ${y - 60}Q${x + 60} ${y - 26} ${x + 14} ${y - 30}V${y + 60}Z`} f={i % 2 ? '#5bb08d' : '#6fbf98'} e={5} />; })}
        {/* aliran atas tebing */}
        <Cut d="M690 470Q960 430 1230 470V560H690Z" f="#7fd0cf" e={4} />
        {/* air terjun: jalur dengan gelombang turun */}
        <Cut d="M748 486H1176V880H748Z" f="#4fb3b4" e={0} />
        {strips.map((s, i) => { let l = '', r = ''; for (let y = 470; y <= 890; y += 14) { const e = 7 * Math.sin(TAU * (y / 140 - 6 * t + s.p)); l += `${l ? 'L' : 'M'}${(s.x - s.w / 2 + e).toFixed(1)} ${y}`; r = `L${(s.x + s.w / 2 + e * 0.6).toFixed(1)} ${y}` + r; } return <g key={i}><Cut d={`${l}${r}Z`} f={s.c} e={4} />{[0, 1, 2, 3].map((k) => { const u = (k / 4 + t * (3 + (i % 2)) + s.p) % 1, y = 480 + u * 390; return <path key={k} d={`M${s.x - 7} ${y}Q${s.x} ${y + 46} ${s.x + 7} ${y}Q${s.x} ${y - 26} ${s.x - 7} ${y}Z`} fill={i % 2 ? '#fff' : '#4fb3b4'} opacity={0.7 * Math.sin(u * Math.PI)} />; })}</g>; })}
        {/* tebing */}
        <Cut d={cliff(742, -1, 4)} f="#2f7d68" e={14} /><Cut d={cliff(1180, 1, 9)} f="#2f7d68" e={14} />
        <Cut d={cliff(560, -1, 14)} f="#226653" e={14} /><Cut d={cliff(1370, 1, 19)} f="#226653" e={14} />
        {/* kolam + buih */}
        <Cut d="M-20 880Q300 840 620 872H1300Q1600 840 1940 880V1100H-20Z" f="#2f9a9e" e={8} />
        {[0, 1, 2, 3].map((k) => { const u = (2 * t + k / 4) % 1; return <ellipse key={k} cx={960} cy={906 + u * 60} rx={250 + u * 520} ry={26 + u * 76} fill="none" stroke="#c9f3ea" strokeWidth={9 - u * 5} opacity={(1 - u) * Math.min(1, u * 6)} />; })}
        {Array.from({length: 16}, (_, i) => { const u = (i / 16 + 2 * t) % 1, x = 748 + ((i * 7) % 16) * 28; return <g key={i} transform={`translate(${x} ${892 - Math.sin(u * Math.PI) * 26}) scale(${0.5 + 0.7 * Math.sin(u * Math.PI)})`}><circle r={36} cy={9} fill="#03221f" opacity={0.16} /><circle r={36} fill={i % 3 ? '#f7fffc' : '#d2f5ee'} /></g>; })}
        {[[620, 930, 74], [1330, 940, 88], [500, 990, 56], [1220, 1010, 50]].map(([x, y, s], i) => <Cut key={i} d={`M${x - s} ${y}Q${x - s * 0.8} ${y - s * 0.7} ${x} ${y - s * 0.72}Q${x + s * 0.8} ${y - s * 0.66} ${x + s} ${y}Z`} f={i % 2 ? '#184d42' : '#1f5b4c'} e={7} />)}
        {/* sulur */}
        {[[610, 0, 330], [700, 0, 230], [1240, 0, 280], [1330, 0, 400]].map(([x, y, l], i) => { const q = (u: number) => x + wave(t, 1, i * 0.2 + u * 0.12) * 30 * u * u; return <g key={i}><path d={`M${x} ${y}Q${q(0.5)} ${l * 0.5} ${q(1)} ${l}`} stroke="#174b3f" strokeWidth={8} fill="none" />{Array.from({length: 8}, (_, k) => { const u = (k + 1) / 8.2, X = q(u), Y = l * u; return <path key={k} transform={`translate(${X} ${Y}) rotate(${(k % 2 ? 40 : 140) + wave(t, 2, u) * 6})`} d="M0 0Q22 -18 52 0Q22 18 0 0Z" fill={k % 3 ? '#4fa67d' : '#7cc48f'} />; })}</g>; })}
        {/* enggang di dahan */}
        <Cut d="M1940 330Q1700 330 1480 392L1476 408Q1700 360 1940 372Z" f="#5a3b2c" e={8} />
        <g transform={`translate(1600 356) rotate(${wave(t, 1) * 3})`}><Cut d="M20 -30C70 -20 110 60 130 190L84 196C70 110 40 40 -6 6Z" f="#f7f3e6" e={5} /><path d="M118 130l12 60l-46 6l-8 -58Z" fill="#17211f" /><Cut d="M-60 -150C-10 -170 60 -110 56 -20C40 20 -30 20 -56 -20C-80 -60 -90 -130 -60 -150Z" f="#17211f" e={6} /><path d="M-50 -10C-30 16 20 18 44 -4C20 -30 -20 -40 -50 -10Z" fill="#f7f3e6" />
          <g transform={`translate(-46 -150) rotate(${wave(t, 2, 0.1) * 6 + wave(t, 1) * 5})`}><Cut d="M30 10C30 -34 -10 -54 -40 -40C-64 -28 -60 8 -40 22C-16 40 26 40 30 10Z" f="#17211f" e={4} /><Cut d="M-46 -26C-100 -40 -150 -10 -176 50C-140 20 -90 16 -50 18Z" f="#f7b955" e={4} /><Cut d="M-40 -40C-70 -74 -130 -72 -150 -40C-120 -46 -80 -40 -48 -24Z" f="#e8653a" e={4} /><circle cx={-24} cy={-14} r={9} fill="#f7f3e6" /><circle cx={-25} cy={-14} r={5} fill="#a8322a" /></g><path d="M-24 14v18M0 16v18" stroke="#e8a23a" strokeWidth={9} /></g>
        {/* daun hadapan */}
        <Leaf x={-30} y={620} a={74} s={0.95} f="#3f9a70" g="#1c5a48" t={t} ph={0.1} k="b" /><Leaf x={1950} y={660} a={-72} s={0.95} f="#3f9a70" g="#1c5a48" t={t} ph={0.5} k="b" />
        <Leaf x={90} y={1110} a={18} s={1.02} f="#1f6a54" g="#123f36" t={t} ph={0.2} k="m" /><Leaf x={330} y={1130} a={34} s={0.75} f="#4fae7e" g="#226653" t={t} ph={0.45} k="p" /><Leaf x={-20} y={960} a={58} s={0.8} f="#58b886" g="#226653" t={t} ph={0.7} k="m" />
        <Leaf x={1830} y={1110} a={-20} s={1.05} f="#1f6a54" g="#123f36" t={t} ph={0.6} k="m" /><Leaf x={1590} y={1130} a={-30} s={0.72} f="#4fae7e" g="#226653" t={t} ph={0.05} k="p" /><Leaf x={1940} y={980} a={-56} s={0.8} f="#58b886" g="#226653" t={t} ph={0.3} k="m" />
        <Leaf x={-10} y={-20} a={140} s={0.86} f="#1a5a49" g="#0f3a31" t={t} ph={0.8} k="b" /><Leaf x={230} y={-60} a={168} s={0.8} f="#2f7d62" g="#174b3f" t={t} ph={0.35} k="m" /><Leaf x={1930} y={-20} a={-142} s={0.7} f="#1a5a49" g="#0f3a31" t={t} ph={0.15} k="b" />
        {[[430, 1040, '#e8653a'], [1480, 1050, '#f7b955']].map(([x, y, c], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${wave(t, 1, i * 0.4) * 6})`}>{Array.from({length: 6}, (_, k) => <g key={k} transform={`rotate(${k * 60})`}><Cut d="M0 0C-24 -20 -22 -62 0 -78C22 -62 24 -20 0 0Z" f={c as string} e={3} /></g>)}<circle r={15} fill="#fdf0c8" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
