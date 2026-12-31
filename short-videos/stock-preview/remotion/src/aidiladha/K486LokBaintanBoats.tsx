import React from 'react';
import {f1, H, Lg, lit, mod, mulberry32, pol, Rg, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Pasar terapung dari atas: jukung sarat buah, sayur dan kuih hanyut perlahan sambil berpusing kecil; riak dan pantulan awan. */
const Item: React.FC<{k: number; x: number; y: number; q: number}> = ({k, x, y, q}) => {
  if (k === 0) return <g transform={`translate(${x} ${y})`}><circle r={13} fill="#f28a1c" /><circle cx={-4} cy={-4} r={4} fill="#ffc670" /><circle cx={2} cy={-9} r={2.4} fill="#4f7a2f" /></g>;
  if (k === 1) return <g transform={`translate(${x} ${y}) rotate(${q * 360})`}><path d="M-17 6C-10 -14 10 -14 17 6C8 -2 -8 -2 -17 6Z" fill="#ffd23f" stroke="#c9961c" strokeWidth={2} /></g>;
  if (k === 2) return <g transform={`translate(${x} ${y})`}><circle r={15} fill="#4f9a3f" />{times(6, (i) => <path key={i} transform={`rotate(${i * 60})`} d="M0 -14Q4 -7 0 0Q-4 -7 0 -14Z" fill="#2f6f2f" />)}</g>;
  if (k === 3) return <g transform={`translate(${x} ${y})`}><circle r={12} fill="#d8352f" />{times(10, (i) => { const [a, b] = pol(12, i * 0.628); return <path key={i} d={`M${f1(a * 0.8)} ${f1(b * 0.8)}L${f1(a * 1.35)} ${f1(b * 1.35)}`} stroke="#e8706a" strokeWidth={2.4} />; })}<circle r={4} fill="#ff9c8f" /></g>;
  if (k === 4) return <g transform={`translate(${x} ${y}) rotate(${q * 360})`}>{times(7, (i) => <path key={i} transform={`rotate(${-54 + i * 18})`} d="M0 8Q-6 -10 0 -24Q6 -10 0 8Z" fill={i % 2 ? '#6fb84a' : '#4f9a3a'} />)}</g>;
  return <g transform={`translate(${x} ${y}) rotate(${q * 90})`}><rect x={-13} y={-13} width={26} height={26} rx={4} fill={q > 0.5 ? '#f2a6c2' : '#fff4dc'} /><path d="M-13 0H13M0 -13V13" stroke="#3f8f5a" strokeWidth={3} /></g>;
};
type Bt = {x: number; y: number; a: number; s: number; k: number[]; ph: number; hat?: boolean};
const BT: Bt[] = [{x: 330, y: 250, a: 24, s: 1.05, k: [0, 4], ph: 0}, {x: 760, y: 170, a: -14, s: 0.98, k: [2, 1], ph: 0.2}, {x: 1230, y: 210, a: 12, s: 1.05, k: [3, 5], ph: 0.45}, {x: 1680, y: 260, a: -32, s: 1, k: [1, 4], ph: 0.7}, {x: 250, y: 830, a: -26, s: 1.08, k: [5, 3], ph: 0.55}, {x: 690, y: 930, a: 10, s: 1.02, k: [4, 0], ph: 0.8}, {x: 1190, y: 910, a: -12, s: 1.06, k: [1, 2], ph: 0.3}, {x: 1660, y: 850, a: 22, s: 1.04, k: [0, 3], ph: 0.1}];
const HL = 'M-300 0C-230 -34 -150 -52 0 -54C150 -52 230 -34 300 0C230 34 150 52 0 54C-150 52 -230 34 -300 0Z';
export const K486LokBaintanBoats: React.FC = () => {
  const t = useT();
  const boat = (b: Bt, i: number) => {
    const r = mulberry32(i * 11 + 4);
    return (
      <g key={i} transform={`translate(${f1(b.x + 24 * wave(t, 1, b.ph))} ${f1(b.y + 15 * wave(t, 1, b.ph + 0.25))}) rotate(${f1(b.a + 5 * wave(t, 1, b.ph + 0.4))}) scale(${b.s})`}>
        {times(3, (k) => { const u = mod(k / 3 + t * 2 + b.ph); return <path key={k} d={HL} fill="none" stroke="#e9d9ad" strokeOpacity={f1(0.4 * (1 - u) * 100) / 100} strokeWidth={4} transform={`scale(${f1((1 + u * 0.26) * 100) / 100} ${f1((1 + u * 1.1) * 100) / 100})`} />; })}
        <path d={HL} fill="#2b1c0c" opacity={0.4} transform="translate(14 22)" /><path d={HL} fill="#7a4d28" /><path d={HL} transform="scale(0.95 0.82)" fill="#a8723f" /><path d={HL} transform="scale(0.9 0.7)" fill="#5a3518" />
        <path d="M-296 0H-250M250 0H296" stroke="#c99458" strokeWidth={9} strokeLinecap="round" />{[-196, -8, 190].map((x) => <path key={x} d={`M${x} ${x === -8 ? -46 : -32}V${x === -8 ? 46 : 32}`} stroke="#c99458" strokeWidth={14} />)}
        {/* dua timbunan */}
        {[-1, 1].map((z, m) => <g key={z} transform={`translate(${z * 100} 0)`}><ellipse rx={80} ry={38} fill="#d9b26f" />{times(26, (n) => { const a = r() * 6.283, d = Math.sqrt(r()) * 0.86, x = Math.cos(a) * d * 72, y = Math.sin(a) * d * 32; return <Item key={n} k={b.k[m]} x={f1(x)} y={f1(y)} q={r()} />; })}{times(7, (n) => <Item key={`t${n}`} k={b.k[m]} x={-36 + n * 12} y={f1(-4 + 7 * Math.sin(n * 2))} q={n / 7} />)}</g>)}
        {/* tudung tanggui (topi anyaman) letak di buritan */}
        <g transform="translate(-228 2)"><circle cx={4} cy={6} r={30} fill="#2b1c0c" opacity={0.35} /><circle r={30} fill="#e2c07a" /><circle r={21} fill="none" stroke="#b98a42" strokeWidth={4} /><circle r={11} fill="none" stroke="#b98a42" strokeWidth={4} />{times(10, (n) => <path key={n} transform={`rotate(${n * 36})`} d="M0 -4V-29" stroke="#b98a42" strokeWidth={2.4} />)}<circle r={4.4} fill="#d8432f" /></g>
        {/* dayung */}<g transform={`translate(226 8) rotate(${f1(28 + 9 * wave(t, 2, b.ph))})`}><path d="M-60 0H70" stroke="#c99458" strokeWidth={7} strokeLinecap="round" /><path d="M66 -9C100 -15 116 -8 118 0C116 8 100 15 66 9Z" fill="#c99458" /></g>
      </g>
    );
  };
  return (
    <Svg bg="#8a7440">
      <defs><Lg id="wt" x2={1} s={[[0, '#b39a58'], [0.45, '#8f7c46'], [1, '#6a6038']]} /><Rg id="cl" s={[[0, '#efe3bd', 0.36], [0.6, '#efe3bd', 0.16], [1, '#efe3bd', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#wt)" />
      {times(5, (i) => { const x = mod(i * 520 + t * 2600, 2600) - 340; return <ellipse key={i} cx={f1(x)} cy={180 + ((i * 263) % 780)} rx={330} ry={150} fill="url(#cl)" />; })}
      {times(110, (i) => { const x = (i * 397) % 1960 - 20, y = (i * 233) % 1090, l = 34 + (i % 5) * 18; return <path key={i} d={`M${f1(x + 26 * wave(t, 1, i * 0.071))} ${y}q${l / 2} ${-7 - (i % 3) * 3} ${l} 0`} stroke={i % 4 ? '#d9c78f' : '#4f4a2a'} strokeOpacity={f1((0.24 + 0.16 * wave(t, 2, i * 0.13)) * 100) / 100} strokeWidth={5} fill="none" strokeLinecap="round" />; })}
      {BT.map(boat)}
      {/* buah tercicir + kiambang hanyut di lorong tengah */}
      {times(9, (i) => { const x = mod(i * 246 + t * 2214, 2214) - 140, y = 500 + ((i * 47) % 100) + 12 * wave(t, 2, i * 0.2); return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${i * 50}) scale(${0.8 + (i % 3) * 0.2})`}>{i % 3 === 0 ? <Item k={0} x={0} y={0} q={0} /> : times(6, (k) => <ellipse key={k} cx={17} rx={14} ry={9} transform={`rotate(${k * 60})`} fill={k % 2 ? '#4f8a3a' : lit('#4f8a3a', 0.22)} />)}</g>; })}
      <Vig c="#1f1a08" o={0.42} />
    </Svg>
  );
};
