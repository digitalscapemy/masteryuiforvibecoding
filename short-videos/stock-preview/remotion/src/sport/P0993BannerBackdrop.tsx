import React from 'react';
import {useT, wave} from '../lib';
import {arr, G, mod, S} from './kit1720';

/** Latar sepanduk event: tengah kosong, jalur laju pepenjuru meluncur, roda separa di dua penjuru, tona titik. */
export const P0993BannerBackdrop: React.FC = () => {
  const t = useT(), B1 = '#0b3fd6', B2 = '#061f7a', L = '#b6f02c', CY = '#22c8f5';
  const whl = (x: number, y: number, r: number, d: number, c: string, k: string) => <g key={k} transform={`translate(${x} ${y})`}><circle r={r + 26} fill={B2} /><circle r={r} fill="none" stroke="#04134d" strokeWidth={40} /><circle r={r - 34} fill="none" stroke={c} strokeWidth={15} />{arr(60, (i) => <rect key={'t' + i} x={-5} y={-r - 24} width={10} height={17} fill="#04134d" transform={`rotate(${i * 6 + d * t * 180})`} />)}<g transform={`rotate(${d * t * 180})`}>{arr(18, (i) => <path key={i} d={`M-5 -44L-2 ${-r + 40}H2L5 -44Z`} fill={i % 3 ? '#fff' : c} opacity={i % 3 ? 0.9 : 1} transform={`rotate(${i * 20})`} />)}</g><circle r={54} fill="#04134d" /><circle r={34} fill={c} /><circle r={13} fill="#04134d" /></g>;
  return <S bg="#f5f8ff">
    <defs><G id="b" v={[0, 0, 1, 1]} s={[[0, '#1a5cff'], [1, '#0a2fae']]} /><G id="l" v={[0, 0, 1, 0]} s={[[0, '#d8ff6a'], [1, '#8fd400']]} /><pattern id="h" width={30} height={30} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={15} cy={15} r={5.4} fill={B1} /></pattern></defs>
    <rect width={1920} height={1080} fill="#f5f8ff" />{arr(14, (i) => arr(5, (j) => { const s = Math.max(0, 9 - j * 1.9) * (0.8 + 0.2 * wave(t, 2, i * 0.08 + j * 0.1)); return <g key={i + '-' + j}><circle cx={560 + i * 66} cy={40 + j * 34} r={s} fill={CY} opacity={0.4} /><circle cx={500 + i * 66} cy={1040 - j * 34} r={s} fill={CY} opacity={0.4} /></g>; }))}
    {/* blok pepenjuru */}<path d="M0 0H620L180 620L0 760Z" fill="url(#b)" /><path d="M1920 1080H1300L1740 460L1920 320Z" fill="url(#b)" /><path d="M620 0H700L150 780L0 880V760L180 620Z" fill="url(#l)" /><path d="M1300 1080H1220L1770 300L1920 200V320L1740 460Z" fill="url(#l)" />
    {/* jalur laju */}{arr(12, (i) => { const q = mod(i / 12 + t * 2), v = (i * 0.618) % 1, l = 160 + v * 240, d = i % 2 ? 1 : -1, off = 60 + v * 200; const x = d > 0 ? -300 + q * 1700 : 2220 - q * 1700, y = d > 0 ? 900 - q * 2380 + off : 180 + q * 2380 - off; return <rect key={i} x={-l / 2} y={-6} width={l} height={i % 3 ? 9 : 19} rx={5} fill={[L, '#fff', CY, B1][i % 4]} opacity={0.9} transform={`translate(${x} ${y}) rotate(-54.5)`} />; })}
    {whl(80, 1000, 330, 1, L, 'a')}{whl(1840, 80, 330, 1, CY, 'b')}
    {/* plat tengah kosong */}<path d="M470 300H1510L1410 780H370Z" fill={B2} opacity={0.14} transform="translate(16 22)" /><path d="M470 300H1510L1410 780H370Z" fill="#fff" /><path d="M470 300H1510L1410 780H370Z" fill="none" stroke={B1} strokeWidth={7} strokeDasharray="520 2580" strokeDashoffset={-t * 3100} strokeLinecap="round" /><path d="M470 300H1510L1410 780H370Z" fill="none" stroke={L} strokeWidth={7} strokeDasharray="300 2800" strokeDashoffset={-t * 3100 - 1550} strokeLinecap="round" />
    {arr(6, (i) => <path key={i} d={`M${440 + i * 40} 824h26l-16 76h-26z`} fill={mod(t * 3 - i / 6) < 0.3 ? L : B1} />)}{arr(6, (i) => <path key={'u' + i} d={`M${1240 + i * 40} 190h26l-16 76h-26z`} fill={mod(t * 3 - i / 6) < 0.3 ? L : B1} />)}
  </S>;
};
