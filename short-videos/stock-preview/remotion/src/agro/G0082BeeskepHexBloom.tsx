import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Abstrak geometri: sel lilin heksagon tumbuh dari pusat, terisi madu, kemudian surut. */
const S = 74, CX = 1240, CY = 540;
const CL = Array.from({length: 21}, (_, i) => Array.from({length: 21}, (_, j) => { const q = i - 10, r = j - 10, d = Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r)); return {x: CX + S * 1.5 * q, y: CY + S * Math.sqrt(3) * (r + q / 2), d, z: Math.abs(Math.sin(q * 12.9 + r * 78.2) * 43758) % 1}; })).flat().filter((c) => c.d <= 7 && c.x > 560 && c.y > -90 && c.y < 1170);
const hp = (r: number) => 'M' + [0, 1, 2, 3, 4, 5].map((i) => `${(Math.cos(i * TAU / 6) * r).toFixed(1)} ${(Math.sin(i * TAU / 6) * r).toFixed(1)}`).join('L') + 'Z';
export const G0082BeeskepHexBloom: React.FC = () => {
  const t = (useT() + 0.3) % 1;
  return (
    <AbsoluteFill style={{background: '#fbf6ea'}}><Svg>
      <defs>{rg('b', [[0, '#fffdf6'], [1, '#efe0bf']], 0.35, 0.45, 0.85)}{lg('h', [[0, '#ffe08a'], [0.5, '#f5ad25'], [1, '#c9780c']], 0.4, 1)}{rg('sh', [[0, '#a5752f', 0.35], [1, '#a5752f', 0]])}</defs><rect width={W} height={H} fill="url(#b)" /><circle cx={CX} cy={CY} r={640} fill="url(#sh)" />
      {CL.map((c, i) => {
        const o = c.d * 0.035 + c.z * 0.03, g = gate(t, 0.02 + o, 0.12 + o, 0.9 - o * 0.5, 0.98 - o * 0.5), fl = gate(t, 0.14 + o, 0.34 + o, 0.68 - o * 0.3, 0.84 - o * 0.3) * (c.z > 0.16 ? 1 : 0.25), r = S * g, tl = (1 - g) * 90; if (g < 0.01) return null; const lv = S * 0.72 * (1 - fl * 1.72), wv = wave(t, 3, c.z) * 3;
        return <g key={i} transform={`translate(${c.x.toFixed(1)} ${c.y.toFixed(1)}) rotate(${tl.toFixed(1)})`}><path d={hp(r)} fill="#b58a45" opacity={0.25} transform="translate(8 12)" /><path d={hp(r)} fill="#fff3d3" stroke="#e9c98a" strokeWidth={2} /><path d={hp(r * 0.86)} fill="#e2c084" /><path d={hp(r * 0.8)} fill="#f7e6bf" /><path d={`M${-S} ${-S}H0L${S * 0.3} ${S}H${-S}Z`} fill="#fff" opacity={0} />
          {fl > 0.02 && <g><clipPath id={'k' + i}><path d={hp(r * 0.8)} /></clipPath><g clipPath={`url(#k${i})`}><path d={`M${-S} ${lv + wv}Q${-S / 2} ${lv - 8 - wv} 0 ${lv + wv}T${S} ${lv + wv}V${S}H${-S}Z`} fill="url(#h)" /><path d={`M${-S} ${lv + wv}Q${-S / 2} ${lv - 8 - wv} 0 ${lv + wv}T${S} ${lv + wv}`} stroke="#fff3c0" strokeWidth={5} fill="none" /></g></g>}
          <path d={`M${-r * 0.52} ${-r * 0.3}L${-r * 0.28} ${-r * 0.56}H${r * 0.1}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.85} /></g>;
      })}
      {R(5, 26, (r, i) => { const u = (t + r()) % 1, a = r() * TAU, q = 300 + u * 620; return <path key={i} transform={`translate(${CX + Math.cos(a) * q} ${CY + Math.sin(a) * q * 0.8}) rotate(${u * 120 + r() * 60})`} d={hp(6 + r() * 16)} fill="none" stroke="#d9a44a" strokeWidth={4} opacity={Math.sin(u * Math.PI) * 0.8} />; })}
    </Svg></AbsoluteFill>
  );
};
