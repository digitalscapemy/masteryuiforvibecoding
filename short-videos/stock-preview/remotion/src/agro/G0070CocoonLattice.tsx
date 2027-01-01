import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Rumah sutera: rangka bulat buluh berkisi berputar 3D, kokun dalam setiap petak menyala. */
const RX = 620, NR = 11, NA = 36;
export const G0070CocoonLattice: React.FC = () => {
  const t = useT();
  const cyl = (cx: number, cy: number, r: number, hw: number, dir: number, sd: number) => { const rn = R(sd, NA * NR, (q) => q()), sl: React.ReactNode[] = [], a0 = dir * t * (TAU / NA) * 4, items: [number, React.ReactNode][] = [];
    for (let i = 0; i < NA; i++) { const a = (i / NA) * TAU + a0, z = Math.cos(a), y = Math.sin(a) * r; if (z < -0.02) continue; const y2 = Math.sin(a + TAU / NA) * r, h = y2 - y, sh = 0.35 + 0.65 * z; for (let j = 0; j < NR; j++) { const x = -hw + (j + 0.5) * ((2 * hw) / NR), q = rn[(i % 4) * NR + j], on = q > 0.24, gl = 0.5 + 0.5 * wave(t, 2, j / NR * 1 + (i % 4) * 0.25); items.push([z, <g key={i + '-' + j}><rect x={x - hw / NR + 3} y={Math.min(y, y2)} width={(2 * hw) / NR - 6} height={Math.abs(h)} fill={mix('#1d120a', '#4a2f18', sh)} />{on && <g transform={`translate(${x} ${(y + y2) / 2}) scale(1 ${Math.max(0.15, Math.abs(h) / 78)})`}><ellipse rx={40} ry={31} fill="#000" opacity={0.3} cx={5} cy={8} /><path d="M-40 0C-40 -26 -16 -28 0 -22C16 -28 40 -26 40 0C40 26 16 28 0 22C-16 28 -40 26 -40 0Z" fill={mix(mix('#8a6a30', '#f9e7a8', sh), '#ffffff', gl * sh * 0.5)} /><path d="M-26 -12Q0 -22 24 -12" stroke="#fff" strokeWidth={6} opacity={0.5 * sh} fill="none" strokeLinecap="round" /></g>}</g>]); } items.push([z + 0.01, <path key={'b' + i} d={`M${-hw} ${y}H${hw}`} stroke={mix('#5a3a1a', '#f0cb84', sh)} strokeWidth={9 * Math.max(0.3, z) + 3} />]); }
    items.sort((a, b) => a[0] - b[0]).forEach((e) => sl.push(e[1])); return <g transform={`translate(${cx} ${cy})`}>{sl}{Array.from({length: NR + 1}, (_, j) => <path key={j} d={`M${-hw + j * ((2 * hw) / NR)} ${-r}V${r}`} stroke="url(#st)" strokeWidth={8} />)}<path d={`M${-hw - 20} ${-r}V${r}M${hw + 20} ${-r}V${r}`} stroke="url(#st2)" strokeWidth={44} strokeLinecap="round" /><path d={`M${-hw - 90} 0H${-hw - 30}M${hw + 30} 0H${hw + 90}`} stroke="#c9954f" strokeWidth={30} strokeLinecap="round" /></g>; };
  return (
    <AbsoluteFill style={{background: '#120b06'}}><Svg>
      <defs>{rg('b', [[0, '#5f3f1f'], [0.6, '#2a190b'], [1, '#0d0704']], 0.5, 0.45, 0.75)}{lg('st', [[0, '#5a3a1a'], [0.5, '#e9be74'], [1, '#4a2f14']])}{lg('st2', [[0, '#4a2f14'], [0.5, '#f6d494'], [1, '#3a2410']])}{rg('gl', [[0, '#ffdc8a', 0.45], [1, '#ffdc8a', 0]])}</defs><rect width={W} height={H} fill="url(#b)" />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${i * 384} 0V1080`} stroke="#3a240f" strokeWidth={34} />)}
      <ellipse cx={960} cy={540} rx={1000} ry={560} fill="url(#gl)" opacity={0.7 + 0.3 * wave(t, 2)} />
      <g opacity={0.5}>{cyl(960, 150, 150, 560, -1, 9)}</g>{cyl(960, 610, 360, RX, 1, 4)}
      {[-1, 1].map((s) => <path key={s} d={`M${960 + s * 730} 1080V590`} stroke="url(#st2)" strokeWidth={46} />)}{[-1, 1].map((s) => <circle key={s} cx={960 + s * 730} cy={610} r={40} fill="#e9be74" stroke="#5a3a1a" strokeWidth={8} />)}
      {R(6, 34, (r, i) => { const u = (t + r()) % 1, q = r(); return <circle key={i} cx={r() * W + wave(t, 1, q) * 40} cy={1060 - u * 1040} r={2 + r() * 4} fill="#ffe7b0" opacity={Math.sin(u * Math.PI) * 0.7} />; })}
    </Svg></AbsoluteFill>
  );
};
