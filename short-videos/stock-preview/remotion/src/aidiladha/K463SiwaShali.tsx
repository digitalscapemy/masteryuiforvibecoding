import React from 'react';
import {f1, H, Lg, lit, mulberry32, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';
import {Coco} from './K451TerengganuStiltHouse';

/** Seni naif: kubu lumpur-garam Siwa yang cair bentuknya, kebun kurma dan tasik garam; riak air dan pantulan bergaris. */
const TW = (() => { const r = mulberry32(19); return times(26, (i) => ({x: 620 + i * 46 + r() * 30, w: 70 + r() * 60, y: 560 - 250 * Math.exp(-(((i - 13) / 6.4) ** 2)) - r() * 60 + (i % 3) * 18, c: ['#d9a878', '#c99464', '#e6bd90', '#bb8656'][Math.floor(r() * 4)], j: r()})); })();
const blob = (x: number, w: number, y: number, b: number, j: number) => `M${f1(x - w / 2)} ${b}C${f1(x - w * 0.56)} ${f1((y + b) / 2)} ${f1(x - w * 0.46)} ${f1(y + 26)} ${f1(x - w * 0.36)} ${f1(y + 12)}Q${f1(x - w * 0.22)} ${f1(y - 14 * j)} ${f1(x - w * 0.08)} ${f1(y + 10)}Q${f1(x + w * 0.04)} ${f1(y - 20 - 14 * j)} ${f1(x + w * 0.18)} ${f1(y + 6)}Q${f1(x + w * 0.36)} ${f1(y - 8)} ${f1(x + w * 0.42)} ${f1(y + 30)}C${f1(x + w * 0.5)} ${f1((y + b) / 2)} ${f1(x + w * 0.55)} ${f1(b - 30)} ${f1(x + w / 2)} ${b}Z`;
export const K463SiwaShali: React.FC = () => {
  const t = useT(), r = mulberry32(6);
  const fort = (
    <g>
      {[...TW].sort((a, b) => a.y - b.y).map((q, i) => (
        <g key={i}><path d={blob(q.x, q.w * 1.2, q.y, 720, q.j)} fill={q.c} stroke={lit(q.c, -0.34)} strokeWidth={4} /><path d={times(6, (k) => `M${f1(q.x - q.w * 0.36)} ${f1(q.y + 54 + k * 38)}q${f1(q.w * 0.36)} ${f1(10 - q.j * 14)} ${f1(q.w * 0.72)} 0`).join('')} stroke={lit(q.c, -0.18)} strokeWidth={3.4} strokeDasharray="14 9" fill="none" strokeLinecap="round" />
          {times(3, (k) => <rect key={k} x={f1(q.x - 20 + ((k * 23 + i * 7) % 34))} y={f1(q.y + 50 + k * 62)} width={13} height={20} rx={3} fill="#5a3422" />)}{i % 6 === 3 && <path d={`M${f1(q.x - 16)} 720V684Q${f1(q.x)} 664 ${f1(q.x + 16)} 684V720Z`} fill="#5a3422" />}</g>
      ))}
    </g>
  );
  return (
    <Svg bg="#f6dcc0">
      <defs><Lg id="sk" s={[[0, '#78b7d6'], [0.45, '#c9dfd8'], [0.66, '#fbe0b4']]} /><Lg id="wa" s={[[0, '#bfe0dc'], [1, '#3f9aa8']]} /><clipPath id="wt"><path d={`M0 806Q500 780 960 800T${W} 792V${H}H0Z`} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#sk)" />
      <g transform="translate(300 250)"><circle r={78} fill="#ffd35a" stroke="#f2a93a" strokeWidth={5} />{times(16, (i) => <path key={i} transform={`rotate(${f1(i * 22.5 + t * 45)})`} d="M-9 -96L0 -134L9 -96Z" fill={i % 2 ? '#ff9f4a' : '#ffd35a'} />)}</g>
      {times(4, (i) => <g key={i} transform={`translate(${f1(640 + i * 350 + 26 * wave(t, 1, i * 0.27))} ${120 + (i % 2) * 76})`}><path d="M-70 16Q-84 -14 -50 -14Q-40 -44 -8 -30Q24 -50 40 -16Q76 -16 66 16Z" fill="#ffffff" stroke="#a9c9d2" strokeWidth={4} />{times(5, (k) => <path key={k} d={`M${-46 + k * 24} 6h12`} stroke="#c9dde2" strokeWidth={4} strokeLinecap="round" />)}</g>)}
      <path d="M0 640Q180 560 360 600T720 610T1240 590T1920 600V820H0Z" fill="#e2b98a" /><path d={times(9, (i) => `M${20 + i * 210} ${640 + (i % 3) * 16}q60 -16 120 0`).join('')} stroke="#c9975f" strokeWidth={5} fill="none" strokeLinecap="round" />
      {fort}
      {/* rumah kecil dan pagar */}
      {[[150, 690, '#f3ead8', '#2f7fb8'], [360, 700, '#f2c078', '#2f8a6a'], [1700, 690, '#f3ead8', '#d8583a']].map(([x, y, c, d], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M-74 90V-26Q-74 -34 -64 -34H64Q74 -34 74 -26V90Z" fill={c as string} stroke="#a8764a" strokeWidth={4} /><path d="M-22 90V34Q0 10 22 34V90Z" fill={d as string} stroke="#5a3422" strokeWidth={3} /><rect x={-56} y={-6} width={24} height={26} fill={d as string} /><rect x={34} y={-6} width={24} height={26} fill={d as string} /><path d="M-66 -34v-14M-44 -34v-14M-22 -34v-14M0 -34v-14M22 -34v-14M44 -34v-14M66 -34v-14" stroke="#a8764a" strokeWidth={7} strokeLinecap="round" /></g>)}
      <path d={`M0 760Q400 730 960 756T${W} 744V${H}H0Z`} fill="#8fae5a" />
      {times(16, (i) => <Coco key={i} x={30 + i * 124 + ((i * 47) % 50)} y={792 + (i % 3) * 14} h={170 + ((i * 59) % 110)} b={i % 2 ? 18 : -20} t={t} ph={i * 0.17} c={i % 3 ? '#2f7d4a' : '#3f9358'} c2={i % 3 ? '#4f9f5a' : '#6fb068'} tr="#8a5f3a" n={9} L={1.1} />)}
      {/* tasik: pantulan terbalik bergaris */}
      <g clipPath="url(#wt)"><rect y={760} width={W} height={330} fill="url(#wa)" /><g transform="translate(0 1530) scale(1 -1)" opacity={0.32}>{fort}</g>
        {times(17, (i) => { const y = 822 + i * 16; return <path key={i} d={`M-40 ${y}` + times(17, (k) => `q30 ${f1(-7 - 3 * wave(t, 2, k * 0.1 + i * 0.13))} 60 0t60 0`).join('')} transform={`translate(${f1((i % 2 ? 1 : -1) * 22 * wave(t, 1, i * 0.09))} 0)`} stroke={i % 3 ? '#e9f7f2' : '#2f8a98'} strokeOpacity={i % 3 ? 0.62 : 0.5} strokeWidth={5} fill="none" strokeDasharray={`${60 + (i % 4) * 24} ${36 + (i % 3) * 12}`} />; })}</g>
      <path d={`M0 806Q500 780 960 800T${W} 792`} stroke="#fff8ea" strokeWidth={11} fill="none" strokeLinecap="round" strokeDasharray="46 13" />
      {times(18, (i) => { const x = 40 + r() * 1840, y = 1010 + r() * 60; return <g key={i} transform={`translate(${f1(x)} ${f1(y + 3 * wave(t, 2, i * 0.13))})`}><path d="M-22 6L-10 -10L6 -14L20 -2L16 8Z" fill="#ffffff" stroke="#a9d3d6" strokeWidth={3} /></g>; })}
      <Vig c="#4a2c18" o={0.26} />
    </Svg>
  );
};
