import React from 'react';
import {TAU, useT, wave} from '../lib';
import {along, fr, mix, row, Svg} from './N0401Kit';

/** Meja bufet dari atas: grid cawan kertas bulat; cawan berisi merah/biru beralun membentuk 2028, cawan lain putih kosong; gelombang skala; penyedut minuman. */
const D = 84, PA = row('R', '2028', 960, 290, 268, 496, 152).map((g) => along(g.d, 90)), CU = (() => { const o: {x: number; y: number; k: number}[] = []; for (let j = 0; j < 16; j++) for (let i = 0; i < 26; i++) { const x = -70 + i * D + (j % 2) * (D / 2), y = -14 + j * 74; let k = -1; PA.forEach((p, n) => { if (p.some((q) => Math.hypot(q[0] - x, q[1] - y) < 40)) k = n; }); o.push({x, y, k}); } return o; })();
export const N0595CupRimYear: React.FC = () => {
  const t = fr(useT());
  return (
    <Svg bg="#d9ebe6">
      <rect width={1920} height={1080} fill="#cfe6e2" />
      {CU.map(({x, y, k}, i) => { const w = wave(t, 2, -Math.hypot(x - 960, y - 540) / 900), s = 1 + 0.035 * w, q = fr(i * 0.618), f = k >= 0, c = k % 2 ? '#2468d8' : '#d8203c', r = 37, h = TAU * (q + 2 * t), e = 0.5 + 0.5 * w; return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><circle cx={5} cy={8} r={r + 2} fill="#5f8a84" opacity={0.32} /><circle r={r + 1} fill={f ? mix(c, '#ffffff', 0.12) : '#ffffff'} /><circle r={r - 5} fill={f ? mix(c, '#1a0a20', 0.34) : '#e2ece9'} />{f ? <><circle r={r - 8} fill={c} /><path d={`M${-(r - 9)} ${4 * Math.sin(h)}Q${-12} ${-17 + 6 * Math.sin(h)} 0 ${-2 + 3 * Math.cos(h)}T${r - 9} ${-4 * Math.sin(h)}A${r - 9} ${r - 9} 0 0 0 ${-(r - 9)} ${4 * Math.sin(h)}Z`} fill={mix(c, '#ffffff', 0.3)} opacity={0.75} /><circle cx={8 * Math.cos(h * 1)} cy={9 + 5 * Math.sin(h)} r={4.5} fill="#fff" opacity={0.55} /><circle cx={-10 + 4 * Math.sin(h)} cy={12} r={3} fill="#fff" opacity={0.5} /></> : <><circle r={r - 14} fill="#d3e0dc" />{i % 3 === 0 && <circle r={r - 20} fill="none" stroke={i % 2 ? '#e88a98' : '#8ab0ea'} strokeWidth={4} />}</>}<path d={`M${-(r - 3) * 0.86} ${-(r - 3) * 0.5}A${r - 3} ${r - 3} 0 0 1 ${-(r - 3) * 0.17} ${-(r - 3) * 0.98}`} stroke="#fff" strokeWidth={4.5} fill="none" strokeLinecap="round" opacity={0.6 + 0.4 * e} />{f && i % 7 === 0 && <g transform={`rotate(${q * 360 + 7 * wave(t, 1, q)})`}><path d="M4 0L56 -7" stroke="#5f8a84" strokeWidth={10} opacity={0.3} transform="translate(5 8)" /><path d="M4 0L56 -7" stroke="#fff" strokeWidth={9} strokeLinecap="round" /><path d="M4 0L56 -7" stroke={k % 2 ? '#d8203c' : '#2468d8'} strokeWidth={9} strokeDasharray="6 7" /></g>}</g>; })}
    </Svg>
  );
};
