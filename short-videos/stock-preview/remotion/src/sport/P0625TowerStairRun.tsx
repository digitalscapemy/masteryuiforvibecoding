import React from 'react';
import {H, useT, W, wave} from '../lib';
import {clamp, fr, pl, seq, Sv} from './P0601StartCorral';

const X0 = 1020, X1 = 1560, FH = 97, NF = 9, NV = '#16264a';
/** Keratan rentas menara: lampu tingkat menyala naik mengikut larian tangga. */
export const P0625TowerStairRun: React.FC = () => {
  const t = useT(), pos = fr(t + 0.62) * (NF + 1.5), fl = Math.floor(pos);
  return (
    <Sv bg="#f7f5ef">
      {seq(26, (i) => <path key={i} d={`M0 ${i * 44}H${W}`} stroke="#e7e2d4" strokeWidth={2} />)}
      {/* bandar garis */}
      {[[60, 300, 130], [200, 430, 150], [370, 240, 110], [500, 380, 170], [700, 300, 120], [840, 470, 120], [1640, 360, 130], [1790, 500, 150]].map(([x, h, w], i) => <g key={i} stroke="#b9c0cf" strokeWidth={3} fill="#f1eee5"><rect x={x} y={1010 - h} width={w} height={h} />{seq(Math.floor(h / 40), (k) => <path key={k} d={`M${x + 16} ${1010 - h + 24 + k * 38}h${w - 32}`} strokeWidth={8} stroke={fr(i * 0.31 + k * 0.47) > 0.55 ? '#f6d98b' : '#dcdfe6'} />)}</g>)}
      <path d="M0 1012H1920" stroke={NV} strokeWidth={6} /><rect y={1015} width={W} height={70} fill="#e9e3d3" />
      {/* menara */}
      <rect x={X0 - 14} y={1012 - NF * FH - 10} width={X1 - X0 + 28} height={NF * FH + 10} fill={NV} />
      {seq(NF, (i) => { const y = 1012 - (i + 1) * FH, on = clamp((pos - i) * 3) * clamp((NF + 1.2 - pos) * 2), d = i % 2 ? -1 : 1, a = d > 0 ? X0 + 150 : X1 - 150, st = 13, sw = (X1 - X0 - 300) / st, sh = (FH - 8) / st, act = fl === i, stp = Math.floor((pos - i) * st);
        return (
          <g key={i}>
            <rect x={X0} y={y} width={X1 - X0} height={FH - 8} fill="#e6e9f0" /><rect x={X0} y={y} width={X1 - X0} height={FH - 8} fill="#ffdf8a" opacity={on} />
            {[0, 1].map((e) => { const x = e ? X1 - 104 : X0 + 20; return <g key={e}><rect x={x} y={y + 18} width={84} height={54} fill={on > 0.5 ? '#fff6d2' : '#c5cede'} stroke={NV} strokeWidth={4} /><path d={`M${x + 42} ${y + 18}v54`} stroke={NV} strokeWidth={3} /></g>; })}
            <path d={`M${X0 + 270} ${y}v8M${X1 - 270} ${y}v8`} stroke={NV} strokeWidth={4} />{[X0 + 270, X1 - 270].map((x) => <path key={x} d={`M${x - 20} ${y + 8}h40l-8 12h-24Z`} fill={on > 0.5 ? '#fffbe8' : '#9aa6bd'} stroke={NV} strokeWidth={3} />)}
            <path d={'M' + `${a} ${y + FH - 8}` + seq(st, (k) => `V${y + FH - 8 - (k + 1) * sh}H${a + d * (k + 1) * sw}`).join('') + `V${y + FH - 8}Z`} fill={on > 0.5 ? '#e8795a' : '#8d9ab5'} stroke={NV} strokeWidth={3} strokeLinejoin="round" />
            {act && seq(4, (k) => { const s = stp - k; return s >= 0 && s < st ? <rect key={k} x={d > 0 ? a + s * sw : a - (s + 1) * sw} y={y + FH - 8 - (s + 1) * sh - 7} width={sw} height={7} fill="#fff" opacity={1 - k * 0.22} /> : null; })}
            <path d={`M${a} ${y + FH - 46}L${a + d * st * sw} ${y - 30 + 8}`} stroke={NV} strokeWidth={4} />{seq(7, (k) => <path key={k} d={`M${a + d * (k + 0.5) * 2 * sw * 0.93} ${y + FH - 8 - (k + 0.5) * 2 * sh * 0.93}v-38`} stroke={NV} strokeWidth={2.5} />)}
          </g>); })}
      {/* bumbung: gerbang penamat */}
      {(() => { const y = 1012 - NF * FH - 10; return <g><path d={`M${X0 + 150} ${y}V${y - 30}M${X1 - 150} ${y}V${y - 30}`} stroke={NV} strokeWidth={8} /></g>; })()}
      {/* panel kemajuan di kiri menara */}
      <path d={`M${X0 - 70} 990V110`} stroke={NV} strokeWidth={4} />{seq(NF + 1, (i) => <path key={i} d={`M${X0 - 82} ${990 - i * 97}h24`} stroke={NV} strokeWidth={4} />)}
      <g transform={`translate(${X0 - 70} ${990 - clamp(pos / NF) * 873})`} opacity={clamp(pos * 4) * clamp((NF + 1.4 - pos) * 3)}><path d="M-12 0L-54 -20V20Z" fill="#e8795a" stroke={NV} strokeWidth={4} strokeLinejoin="round" /><circle r={9} fill="#ffdf8a" stroke={NV} strokeWidth={4} /></g>
      {seq(3, (i) => <path key={i} d={`M${150 + i * 250 + 30 * wave(t, 1, i / 3)} ${180 + (i % 2) * 90}h120a20 20 0 0 0 0 -40a34 34 0 0 0 -60 -18a28 28 0 0 0 -50 18a20 20 0 0 0 -10 40Z`} fill="#fff" stroke="#b9c0cf" strokeWidth={4} />)}
      <path d={pl([[1700, 1012], [1700, 790]], false)} stroke={NV} strokeWidth={6} /><path d={`M1700 794Q1750 ${778 + 10 * wave(t, 3)} 1800 ${800 + 10 * wave(t, 3, 0.2)}V${860 + 10 * wave(t, 3, 0.2)}Q1750 ${838 + 10 * wave(t, 3)} 1700 854Z`} fill="#e8795a" stroke={NV} strokeWidth={4} />
    </Sv>
  );
};
