import React from 'react';
import {f1, H, Lg, mod, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';
import {Coco} from './K451TerengganuStiltHouse';

/** Vektor rata: tebing Creek dengan menara angin; abra beratap menyeberang dua arah dengan riak dan pantulan warna. */
const Barjeel: React.FC<{x: number; w: number; h: number; c: string; d: string}> = ({x, w, h, c, d}) => (
  <g transform={`translate(${x} 0)`}><rect x={-w / 2} y={-h} width={w} height={h} fill={c} /><rect x={w * 0.2} y={-h} width={w * 0.3} height={h} fill={d} opacity={0.5} />{times(3, (i) => <g key={i} transform={`translate(${-w * 0.32 + i * w * 0.32} ${-h + 22})`}><path d={`M${-w * 0.1} ${h * 0.36}V${w * 0.12}Q0 ${-w * 0.1} ${w * 0.1} ${w * 0.12}V${h * 0.36}Z`} fill={d} /><path d={`M0 ${w * 0.04}V${h * 0.36}`} stroke={c} strokeWidth={3} /></g>)}<rect x={-w * 0.58} y={-h - 10} width={w * 1.16} height={14} fill={d} />{[-0.44, 0, 0.44].map((u) => <path key={u} d={`M${u * w - 9} ${-h - 10}l9 -22l9 22z`} fill={c} />)}{times(3, (i) => <path key={i} d={`M${-w * 0.7} ${-h * 0.42 + i * 26}H${w * 0.7}`} stroke="#7a5230" strokeWidth={6} strokeLinecap="round" />)}</g>
);
const Abra: React.FC<{t: number; ph: number; c: string; s: number}> = ({t, ph, c, s}) => (
  <g transform={`scale(${s} ${Math.abs(s)}) rotate(${f1(1.2 * wave(t, 2, ph))})`}>
    <path d="M-190 -20C-170 44 130 48 206 -46L160 -22H-176Z" fill="#6b4128" /><path d="M-184 -20H160L206 -46" stroke="#f3dcae" strokeWidth={8} fill="none" strokeLinejoin="round" /><path d="M-172 6C-150 30 120 34 170 -10" stroke="#4a2a18" strokeWidth={5} fill="none" />
    {[-150, -50, 50, 128].map((x) => <rect key={x} x={x} y={-132} width={8} height={114} fill="#8a5a38" />)}<path d="M-178 -128Q-10 -166 156 -128L148 -112H-170Z" fill={c} />{times(12, (i) => <path key={i} d={`M${-168 + i * 27} -114q13 ${f1(20 + 4 * wave(t, 2, i * 0.1 + ph))} 26 0z`} fill={i % 2 ? c : '#fff6e2'} />)}
    <rect x={-130} y={-44} width={260} height={20} rx={5} fill="#a8703f" /><rect x={-20} y={-66} width={44} height={42} rx={6} fill="#33506b" /><circle cx={2} cy={-48} r={9} fill="#e9d9b6" />{[-1, 1].map((z) => <g key={z}><circle cx={z * 104} cy={-12} r={17} fill="#e2533a" /><circle cx={z * 104} cy={-12} r={8} fill="#6b4128" /></g>)}
  </g>
);
export const K471DubaiAbra: React.FC = () => {
  const t = useT(), Y = 610;
  const lanes = [{y: 690, s: 0.62, d: 1, n: 3, k: 1, c: '#2f8f94', p: 0.1}, {y: 810, s: 0.94, d: -1, n: 2, k: 1, c: '#e2533a', p: 0.35}, {y: 970, s: 1.3, d: 1, n: 1, k: 1, c: '#f0a93a', p: 0.24}];
  return (
    <Svg bg="#f7e6c4">
      <defs><Lg id="sk" s={[[0, '#8fcad0'], [0.4, '#d9e6d2'], [0.58, '#fde6bb']]} /><Lg id="wa" s={[[0, '#8fcfc9'], [0.4, '#3f9fa8'], [1, '#1b5f73']]} /></defs>
      <rect width={W} height={Y + 10} fill="url(#sk)" /><circle cx={1440} cy={260} r={84} fill="#fff4cf" /><circle cx={1440} cy={260} r={130} fill="#fff4cf" opacity={0.35 + 0.1 * wave(t, 1)} />
      {/* bandar moden kabur jauh */}
      {times(24, (i) => { const h = 90 + ((i * 71) % 190) + (i === 9 ? 170 : 0), x = i * 84 - 20; return <path key={i} d={`M${x} ${Y}V${Y - h}${i % 3 ? `L${x + 24} ${Y - h - 26}` : ''}L${x + 48} ${Y - h}V${Y}Z`} fill="#b4d3cd" opacity={0.75} />; })}
      {/* tebing warisan */}
      <g transform={`translate(0 ${Y})`}>
        {[[-20, 230, 190, '#e6c290'], [220, 170, 150, '#d9ad74'], [400, 260, 200, '#efcfa0'], [680, 190, 140, '#dcb27c'], [880, 280, 180, '#e9c593'], [1170, 200, 220, '#d9ad74'], [1380, 250, 150, '#efcfa0'], [1640, 300, 190, '#e2ba84']].map(([x, w, h, c], i) => <g key={i} transform={`translate(${x} 0)`}><rect y={-(h as number)} width={w as number} height={h as number} fill={c as string} /><path d={times(Math.floor((w as number) / 28), (k) => `M${k * 28 + 3} ${-(h as number)}v-14h16v14z`).join('')} fill={c as string} /><path d={`M0 ${-(h as number) + 12}H${w}`} stroke="#a87b48" strokeWidth={5} />{times(Math.floor((w as number) / 64), (k) => <g key={k} transform={`translate(${28 + k * 62} ${-(h as number) + 38})`}><path d="M-14 46V12Q0 -8 14 12V46Z" fill="#2f7f86" /><path d="M0 0V46M-14 24H14" stroke="#efcfa0" strokeWidth={3} /></g>)}<path d={`M${(w as number) * 0.4} 0V-66Q${(w as number) * 0.4 + 22} -96 ${(w as number) * 0.4 + 44} -66V0Z`} fill="#6b4128" /><path d={`M${(w as number) * 0.4 + 22} -82V0`} stroke="#a87b48" strokeWidth={3} /></g>)}
        <Barjeel x={330} w={92} h={330} c="#e6c290" d="#8a5f38" /><Barjeel x={800} w={84} h={290} c="#efcfa0" d="#8a5f38" /><Barjeel x={1120} w={104} h={370} c="#e2ba84" d="#7a5230" /><Barjeel x={1590} w={90} h={310} c="#efcfa0" d="#8a5f38" />
      </g>
      {[[190, 250, 24], [640, 280, -26], [1330, 260, 22], [1850, 290, -20]].map(([x, h, b], i) => <Coco key={i} x={x} y={Y + 6} h={h} b={b} t={t} ph={i * 0.23} c="#2f7f5a" c2="#4f9f6a" />)}
      <rect y={Y - 4} width={W} height={26} fill="#a88a62" /><rect y={Y - 4} width={W} height={7} fill="#d9bd8f" />{times(33, (i) => <rect key={i} x={i * 60 + 10} y={Y + 18} width={9} height={26} fill="#6b5238" />)}
      <rect y={Y + 22} width={W} height={H - Y - 22} fill="url(#wa)" />
      {times(16, (i) => { const y = Y + 44 + i * 28, a = 6 + i * 0.7; return <path key={i} d={`M-120 ${y}` + times(12, () => `q45 ${f1(-a)} 90 0t90 0`).join('')} transform={`translate(${f1((i % 2 ? 1 : -1) * 180 * mod(t) + (i * 37) % 90 - 40)} 0)`} stroke={i % 3 ? '#c4ebe2' : '#f7e6c4'} strokeOpacity={0.4} strokeWidth={3 + i * 0.24} fill="none" strokeLinecap="round" strokeDasharray={i % 3 ? undefined : '60 30'} />; })}
      {lanes.map((l, j) => times(l.n, (i) => { const sp = 2600 / l.n, x = mod(i * sp + (l.p * 2600) + l.d * t * 2600, 2600) - 340; return <g key={`${j}${i}`} transform={`translate(${f1(x)} ${f1(l.y + 5 * wave(t, 2, i * 0.4 + j * 0.2))})`}><g opacity={0.35}><path d={times(5, (k) => `M${f1((-170 + k * 16 + 8 * wave(t, 3, k * 0.2)) * l.s)} ${f1((52 + k * 16) * l.s)}h${f1((330 - k * 40) * l.s)}`).join('')} stroke={l.c} strokeWidth={f1(9 * l.s)} strokeLinecap="round" /></g><path d={`M${f1(-l.d * 180 * l.s)} ${f1(26 * l.s)}q${f1(-l.d * 90 * l.s)} ${f1(-12 * l.s)} ${f1(-l.d * 180 * l.s)} 0t${f1(-l.d * 160 * l.s)} 2M${f1(l.d * 190 * l.s)} ${f1(18 * l.s)}q${f1(l.d * 26 * l.s)} ${f1(18 * l.s)} ${f1(-l.d * 30 * l.s)} ${f1(28 * l.s)}`} stroke="#ffffff" strokeOpacity={0.8} strokeWidth={f1(7 * l.s)} fill="none" strokeLinecap="round" /><Abra t={t} ph={i * 0.3 + j * 0.2} c={l.c} s={l.d * l.s} /></g>; }))}
      <Vig c="#0e3a48" o={0.28} />
    </Svg>
  );
};
