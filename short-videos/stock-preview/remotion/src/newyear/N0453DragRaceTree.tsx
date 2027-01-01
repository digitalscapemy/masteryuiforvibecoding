import React from 'react';
import {TAU, useT, wave} from '../lib';
import {cl, ez, fr, glow, Cv, LG, RG, row, Svg} from './N0401Kit';

/** Lampu start litar: 3 ambar berturut, hijau, papan LED 2028 menyala, asap tayar mengalir dan jejak lampu kereta melintas. */
export const N0453DragRaceTree: React.FC = () => {
  const t = fr(useT() + 0.62), on = (i: number) => (t > 0.08 + i * 0.1 && t < 0.08 + i * 0.1 + (i === 3 ? 0.54 : 0.1) ? 1 : 0), go = on(3), L = ez(t, 0.4, 0.44) * (1 - ez(t, 0.9, 0.95)), run = cl((t - 0.38) / 0.14);
  return (<>
    <Svg bg="#07090f" abs>
      <defs><LG i="sk" s={['#05060c', '#141a2c@0.5', '#2a2233']} /><LG i="rd" s={['#1a1d26', '#0a0b10']} /><RG i="bd" s={['#3a3f4c', '#12141b']} /><LG i="bx" s={['#2b2f3a', '#0e1016@0.5', '#23262f']} v={[0, 0, 1, 0]} /></defs>
      <rect width={1920} height={1080} fill="url(#sk)" />{Array.from({length: 9}, (_, i) => <g key={i}><path d={`M${i * 240} 560V${330 - (i % 2) * 20}`} stroke="#222838" strokeWidth={10} />{[0, 1, 2].map((k) => <rect key={k} x={i * 240 - 36 + k * 26} y={308 - (i % 2) * 20} width={20} height={16} fill="#fff6dc" />)}</g>)}
      <path d="M0 560H1920V650H0Z" fill="#171b27" />{Array.from({length: 60}, (_, i) => <rect key={i} x={i * 32 + 4} y={572 + (i % 3) * 18} width={20} height={11} fill={['#2f3950', '#4a3a55', '#27405a'][i % 3]} />)}<path d="M0 648H1920V664H0Z" fill="#c9ccd6" /><path d="M0 664H1920V1080H0Z" fill="url(#rd)" /><path d="M520 664L-500 1080M700 664L560 1080M880 664L1500 1080" stroke="#e9ecf5" strokeWidth={9} opacity={0.5} />
      <rect x={220} y={130} width={980} height={360} rx={22} fill="#0a0c12" stroke="#3a4152" strokeWidth={10} /><path d="M380 490V650M1040 490V650" stroke="#3a4152" strokeWidth={22} />
      {row('G', '2028', 710, 190, 150, 240, 66).map((g) => <path key={g.i} d={g.d} fill="none" stroke="#1c2230" strokeWidth={34} strokeDasharray="1 20" strokeLinecap="round" />)}{row('G', '2028', 710, 190, 150, 240, 66).map((g) => <path key={g.i} d={g.d} fill="none" stroke="#5dff8a" strokeWidth={17} strokeDasharray="0.1 20" strokeLinecap="round" opacity={L * (0.85 + 0.15 * wave(t, 6, g.i * 0.1))} />)}
      <rect x={1452} y={60} width={176} height={900} rx={26} fill="url(#bx)" stroke="#4a5164" strokeWidth={6} /><path d="M1400 960H1680V1000H1400Z" fill="#2b2f3a" />
      {[0, 1, 2, 3].map((i) => <g key={i}>{[-1, 1].map((s) => <g key={s} transform={`translate(${1540 + s * 88} ${190 + i * 190})`}><path d="M-80 -30A80 80 0 0 1 80 -30L66 -6H-66Z" fill="#0a0c12" /><circle r={72} fill="#0a0c12" /><circle r={60} fill={on(i) ? (i === 3 ? '#39ff74' : '#ffb020') : i === 3 ? '#0c3a1c' : '#40290a'} />{on(i) > 0 && <circle r={34} fill="#fffbe0" />}<path d="M-38 -26A46 46 0 0 1 4 -46" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.5} /></g>)}</g>)}
    </Svg>
    <Cv abs draw={(c) => { c.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 9; i++) if (i < 1 || i > 5) glow(c, i * 240 - 2, 316 - (i % 2) * 20, 150, '#cfd8ff', 0.5);
      for (let i = 0; i < 4; i++) if (on(i)) for (const s of [-1, 1]) { glow(c, 1540 + s * 88, 190 + i * 190, 420, i === 3 ? '#39ff74' : '#ffa010', 0.75); glow(c, 1540 + s * 88, 1010, 300, i === 3 ? '#39ff74' : '#ffa010', 0.25); }
      if (L > 0) glow(c, 710, 310, 760, '#39ff74', 0.28 * L);
      if (run > 0 && run < 1) for (const [y, col, d] of [[880, '#ff3a2a', 0], [770, '#ff5a3a', 0.12]] as [number, string, number][]) { const u = cl(run * 1.3 - d), x = -300 + 2900 * u * u; for (let q = 0; q < 16; q++) glow(c, x - q * 60, y, 70 - q * 2, col, 0.7 * (1 - q / 16)); glow(c, x + 120, y, 240, '#fff2d0', 0.8); }
      c.globalCompositeOperation = 'source-over';
      for (let i = 0; i < 34; i++) { const u = fr(i * 0.618 + t * (1 + (i % 2))), x = -200 + 2300 * u, y = 900 + ((i * 47) % 170) - 90 * u + 26 * Math.sin(TAU * (u + i * 0.1)), r = 90 + 190 * u; glow(c, x, y, r, go ? '#a9d8bd' : '#b9b4c6', 0.16 * Math.sin(Math.PI * u)); }
    }} />
  </>);
};
