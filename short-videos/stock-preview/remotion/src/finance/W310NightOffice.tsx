import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Pejabat terbuka isometrik waktu malam: lampu meja padam barisan demi barisan sehingga satu sahaja menyala, kemudian hidup semula. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const P = (x: number, y: number, z = 0): [number, number] => [1000 + (x - y) * 0.866, 250 + (x + y) * 0.5 - z];
const f = (v: number[][]) => 'M' + v.map(([a, b, c]) => P(a, b, c).map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
const Box: React.FC<{x: number; y: number; z: number; a: number; b: number; h: number; c: string[]}> = ({x, y, z, a, b, h, c}) => <g><path d={f([[x, y, z + h], [x + a, y, z + h], [x + a, y + b, z + h], [x, y + b, z + h]])} fill={c[0]} /><path d={f([[x, y + b, z], [x + a, y + b, z], [x + a, y + b, z + h], [x, y + b, z + h]])} fill={c[1]} /><path d={f([[x + a, y, z], [x + a, y + b, z], [x + a, y + b, z + h], [x + a, y, z + h]])} fill={c[2]} /></g>;
const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;
const Desk: React.FC<{x: number; y: number; l: number; t: number; i: number}> = ({x, y, l, t, i}) => {
  const top = mix([42, 45, 96], [255, 214, 150], l * 0.85), s1 = mix([28, 29, 70], [196, 126, 92], l * 0.8), s2 = mix([20, 20, 54], [130, 70, 80], l * 0.8), scr = mix([18, 20, 48], [150, 232, 255], l);
  return <g>{l > 0.02 && <ellipse cx={P(x + 80, y + 45)[0]} cy={P(x + 80, y + 45)[1]} rx={180} ry={98} fill="url(#g310)" opacity={l} />}
    <Box x={x + 4} y={y + 6} z={0} a={12} b={78} h={62} c={[s1, s1, s2]} /><Box x={x + 144} y={y + 6} z={0} a={12} b={78} h={62} c={[s1, s1, s2]} /><Box x={x} y={y} z={62} a={160} b={90} h={9} c={[top, s1, s2]} />
    <Box x={x + 46} y={y + 14} z={71} a={68} b={8} h={50} c={['#4a4f92', '#22244f', '#191a40']} /><path d={f([[x + 50, y + 23, 76], [x + 110, y + 23, 76], [x + 110, y + 23, 117], [x + 50, y + 23, 117]])} fill={scr} />{l > 0.3 && [0, 1, 2, 3].map((k) => { const h = 8 + ((i * 7 + k * 5) % 5) * 5 + 2 * wave(t, 3, k * 0.2); return <path key={k} d={f([[x + 56 + k * 13, y + 24, 80], [x + 64 + k * 13, y + 24, 80], [x + 64 + k * 13, y + 24, 80 + h], [x + 56 + k * 13, y + 24, 80 + h]])} fill="#1d5f8c" opacity={l} />; })}
    <path d={f([[x + 50, y + 44, 72], [x + 104, y + 44, 72], [x + 104, y + 62, 72], [x + 50, y + 62, 72]])} fill={mix([30, 32, 76], [255, 240, 214], l)} /><Box x={x + 126} y={y + 54} z={71} a={16} b={16} h={18} c={i % 3 ? ['#ff9f6b', '#c65e4e', '#8c3c48'] : ['#6fd6b8', '#36907f', '#23645f']} />
    <Box x={x + 54} y={y + 112} z={34} a={52} b={48} h={9} c={['#6b5fc0', '#40388a', '#2c2668']} /><Box x={x + 54} y={y + 152} z={42} a={52} b={9} h={52} c={['#7d70d6', '#4b42a0', '#332c78']} /><path d={`M${P(x + 80, y + 136, 34)}L${P(x + 80, y + 136, 4)}`} stroke="#171640" strokeWidth={8} /><ellipse cx={P(x + 80, y + 136, 2)[0]} cy={P(x + 80, y + 136, 2)[1]} rx={32} ry={16} fill="none" stroke="#171640" strokeWidth={7} />
  </g>;
};
export const W310NightOffice: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#11123a'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="b310" cx=".6" cy=".6" r=".8"><stop offset="0" stopColor="#2a2c70" /><stop offset="1" stopColor="#0b0b28" /></radialGradient><radialGradient id="g310"><stop offset="0" stopColor="#ffc56e" stopOpacity=".75" /><stop offset="1" stopColor="#ff9a4e" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#b310)" />
      <path d={f([[-40, -60, 0], [960, -60, 0], [960, 1010, 0], [-40, 1010, 0]])} fill="#1f2158" /><path d={f([[-40, 1010, 0], [960, 1010, 0], [960, 1010, -26], [-40, 1010, -26]])} fill="#121338" /><path d={f([[960, -60, 0], [960, 1010, 0], [960, 1010, -26], [960, -60, -26]])} fill="#0c0c2a" />
      {Array.from({length: 11}, (_, i) => <path key={i} d={`M${P(-40 + i * 100, -60)}L${P(-40 + i * 100, 1010)}M${P(-40, -60 + i * 107)}L${P(960, -60 + i * 107)}`} stroke="#34377f" strokeWidth={2} opacity={0.6} />)}
      {/* dinding kaca belakang dengan bandar */}
      <path d={f([[-40, -60, 0], [960, -60, 0], [960, -60, 230], [-40, -60, 230]])} fill="#1a1c50" />{Array.from({length: 6}, (_, i) => <g key={i}><path d={f([[-20 + i * 163, -59, 30], [125 + i * 163, -59, 30], [125 + i * 163, -59, 205], [-20 + i * 163, -59, 205]])} fill="#2f3f8f" />{[0, 1, 2].map((k) => <path key={k} d={f([[-10 + i * 163 + k * 44, -58, 30], [26 + i * 163 + k * 44, -58, 30], [26 + i * 163 + k * 44, -58, 80 + ((i * 5 + k * 3) % 5) * 22], [-10 + i * 163 + k * 44, -58, 80 + ((i * 5 + k * 3) % 5) * 22]])} fill="#1b2260" />)}{[0, 1, 2, 3].map((k) => <circle key={k} cx={P(i * 163 + k * 34, -57, 50 + ((k * 7 + i) % 4) * 16)[0]} cy={P(i * 163 + k * 34, -57, 50 + ((k * 7 + i) % 4) * 16)[1]} r={3.4} fill="#ffd27a" opacity={0.5 + 0.4 * wave(t, 2, k * 0.3 + i * 0.17)} />)}</g>)}
      <path d={f([[-40, -60, 0], [-40, 1010, 0], [-40, 1010, 60], [-40, -60, 60]])} fill="#262966" />
      {Array.from({length: 4}, (_, y) => Array.from({length: 4}, (_, x) => { const i = y * 4 + x, last = i === 10, d = y * 0.09 + ((x * 3) % 4) * 0.02; let l = 1 - ss((t - 0.06 - d) / 0.035) * (1 - ss((t - 0.78 - ((15 - i) % 7) * 0.018) / 0.05)); if (last) l = 1 - 0.12 * Math.abs(wave(t, 4)); return <Desk key={i} x={40 + x * 228} y={20 + y * 245} l={l} t={t} i={i} />; }))}
      {[[905, 20], [905, 900], [-6, 940]].map(([x, y], i) => <g key={i}><Box x={x} y={y} z={0} a={36} b={36} h={38} c={['#d98a5e', '#8c4c55', '#5a2f4a']} />{[-34, -12, 10, 32].map((a, k) => <path key={k} transform={`translate(${P(x + 18, y + 18, 36)[0]} ${P(x + 18, y + 18, 36)[1]}) rotate(${a + 3 * wave(t, 1, k * 0.2)})`} d="M0 0C-18 -34 -12 -76 0 -96C12 -76 18 -34 0 0Z" fill={k % 2 ? '#2c7a78' : '#1f5a66'} />)}</g>)}
    </svg></AbsoluteFill>
  );
};
