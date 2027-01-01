import React from 'react';
import {TAU, useT, wave} from '../lib';
import {arr, Bike, G, lerp, mod, S, sm} from './kit1720';

/** Pasukan pengejar empat basikal bergilir mengetuai; grafik retro futurist. */
const RD = '#d7263d', CR = '#f5ead0', BK = '#171717', OC = '#e0a03a';
export const P0818TeamPursuit: React.FC = () => {
  const t = useT();
  const pos = (i: number) => { const p = mod(t * 2 + i / 4) * 4, base = (q: number) => 1390 - q * 268; if (p < 3) { const f = Math.floor(p), g = p - f; return {x: base(3 - 0) + (f + sm(0.55, 0.95, g)) * 268, y: 800, s: 1}; } const g = p - 3, x = lerp(base(0), base(3), sm(0.1, 1, g)), u = Math.sin(Math.PI * sm(0, 1, g)); return {x: x + 30 * u, y: 800 - 190 * u, s: 1 - 0.14 * u}; };
  const bs = arr(4, (i) => ({i, ...pos(i)})).sort((a, b) => a.y - b.y);
  return <S bg={CR}>
    <defs><G id="b" s={[[0, '#efe0bd'], [1, CR]]} /><clipPath id="c"><rect width={1920} height={1080} /></clipPath></defs>
    <rect width={1920} height={1080} fill="url(#b)" />
    {/* cakera besar berpusing */}
    <g transform="translate(1450 330)"><circle r={430} fill={OC} /><g transform={`rotate(${t * 90})`}>{arr(8, (i) => <path key={i} d={`M0 0L${430 * Math.cos(0)} 0A430 430 0 0 1 ${430 * Math.cos(TAU / 16)} ${430 * Math.sin(TAU / 16)}Z`} fill={RD} transform={`rotate(${i * 45})`} />)}</g><circle r={270} fill={CR} /><g transform={`rotate(${-t * 90})`}>{arr(8, (i) => <path key={i} d={`M0 0L270 0A270 270 0 0 1 ${270 * Math.cos(TAU / 16)} ${270 * Math.sin(TAU / 16)}Z`} fill={BK} transform={`rotate(${i * 45})`} />)}</g><circle r={130} fill={OC} /><circle r={60} fill={CR} /></g>
    {/* jalur sendeng */}
    {[[520, RD, 26], [566, OC, 20], [604, BK, 10]].map(([y, c, w], i) => <path key={i} d={`M-20 ${y}C500 ${(y as number) + 30} 1200 ${(y as number) + 30} 1940 ${(y as number) - 110}`} stroke={c as string} strokeWidth={w as number} fill="none" />)}
    <path d="M-20 640C500 668 1200 668 1940 540V1100H-20Z" fill="#c98b4b" />{arr(40, (i) => { const x = mod(i * 120 - t * 120 * 24, 4800) - 1400; return <path key={i} d={`M${x} 1100L${960 + (x - 960) * 0.8} 560`} stroke="#a86d33" strokeWidth={4} opacity={0.55} />; })}
    <path d="M-20 660C500 690 1200 690 1940 568" stroke="#7a4a1e" strokeWidth={10} fill="none" />
    <path d="M-20 860C500 872 1200 872 1940 850" stroke={RD} strokeWidth={8} fill="none" /><path d="M-20 890C500 900 1200 900 1940 884" stroke={BK} strokeWidth={10} fill="none" /><path d="M-20 950H1940V1100H-20Z" fill={BK} /><path d="M-20 950H1940" stroke={CR} strokeWidth={10} />{arr(12, (i) => <rect key={i} x={mod(i * 220 - t * 220 * 24, 2640) - 260} y={1006} width={120} height={16} fill={i % 2 ? RD : OC} />)}
    {bs.map((b) => <g key={b.i}><path d={`M${b.x - 210 * b.s} ${b.y + 8}H${b.x + 190 * b.s}L${b.x + 130} ${b.y + 24}H${b.x - 260}Z`} fill={BK} opacity={0.4} />{[0, 1, 2].map((k) => <path key={k} d={`M${b.x - 240 - k * 34} ${b.y - 60 - k * 54}h${-120 - 40 * ((k + b.i) % 3)}`} stroke={k === 1 ? RD : BK} strokeWidth={9} opacity={0.75} />)}<Bike x={b.x} y={b.y + 8} s={b.s * 0.98} kind="track" rot={-1} a={t * 360 * 20} k={t * 360 * 8 + b.i * 20} disc={BK} disc2={[RD, CR, OC, CR][b.i]} c={{f: [CR, RD, CR, BK][b.i] === BK ? '#2c2c2c' : [CR, RD, CR, BK][b.i], f2: BK, tire: BK, rim: [RD, BK, OC, RD][b.i], bar: BK, seat: BK, metal: OC}} deep={8} kids={<circle cx={46} cy={-58} r={15} fill={[RD, OC, BK, CR][b.i]} />} /></g>)}
    {arr(14, (i) => <rect key={i} x={2300 - mod(i * 0.37 + t * (5 + (i % 4))) * 2800} y={90 + ((i * 131) % 430)} width={120 + (i % 5) * 50} height={6} fill={i % 2 ? BK : RD} opacity={0.5 + 0.1 * wave(t, 1)} />)}
  </S>;
};
