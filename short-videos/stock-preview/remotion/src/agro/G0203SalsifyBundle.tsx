import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (x: number) => ((x % 1) + 1) % 1;
const leaf = (l: number, w: number) => `M0 0C${w} ${-l * 0.25} ${w * 0.85} ${-l * 0.72} 0 ${-l}C${-w * 0.85} ${-l * 0.72} ${-w} ${-l * 0.25} 0 0Z`;
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0203SalsifyBundle: React.FC = () => {
  const t = useT(), r = mulberry32(3);
  const Root = ({x, l, a, i}: {x: number; l: number; a: number; i: number}) => {
    const sh = R(Math.floor(l / 9)).map((j) => { const y = 20 + j * 9, w = 26 * (1 - (y / l) ** 2.2) + 3; return `M${-w} ${y}Q0 ${y + 9} ${w * (0.05 + 0.5 * Math.abs(Math.sin(j * 1.7 + i)))} ${y + 4}`; }).join('');
    return <g transform={`translate(${x} 0) rotate(${a + wave(t, 1, i * 0.13) * 0.8})`}><path d={`M-28 0C-32 ${l * 0.5} -14 ${l * 0.9} 2 ${l}C16 ${l * 0.9} 32 ${l * 0.5} 28 0Z`} fill="#2e2620" /><path d={sh} stroke="#cdb994" strokeWidth={2.2} fill="none" /><path d={`M18 10C20 ${l * 0.5} 10 ${l * 0.8} 4 ${l * 0.95}`} stroke="#efe2c4" strokeWidth={4} strokeDasharray="30 9 12 7" fill="none" /></g>;
  };
  const Fl = ({x, y, s, ph, a}: {x: number; y: number; s: number; ph: number; a: number}) => { const o = 0.35 + 0.65 * (0.5 + 0.5 * wave(t, 1, ph)); return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      {R(9).map((i) => <path key={i} d={leaf(180, 15)} transform={`rotate(${(i - 4) * 38 * o})`} fill="#e9d9b4" stroke="#3a2c20" strokeWidth={2.5} />)}
      {R(17).map((i) => <g key={i} transform={`rotate(${(i - 8) * 15 * o})`}><path d="M-10 0L-15 -128L-8 -134L-3 -127L4 -134L9 -127L15 -130L10 0Z" fill={i % 2 ? '#8d6f92' : '#a586a8'} stroke="#3a2c20" strokeWidth={2} /><path d="M-4 -20V-110M4 -20V-112" stroke="#3a2c20" strokeWidth={1.3} /></g>)}
      <path d="M-26 6C-30 -34 30 -34 26 6C20 46 -20 46 -26 6Z" fill="#71804f" stroke="#3a2c20" strokeWidth={3} /><path d="M-18 -14V26M-9 -18V32M0 -20V34M9 -18V32M18 -14V26" stroke="#3a2c20" strokeWidth={1.6} />
    </g>); };
  const drop = fr(t * 2);
  return (
    <Svg bg="#e8d9b6">
      <defs><Rg id="v" c={['#f5ead0', '#e8d6ae', '#b99a66']} r={0.75} /></defs><rect width={W} height={H} fill="url(#v)" />
      {R(260).map((i) => <circle key={i} cx={r() * W} cy={r() * H} r={r() * 2.2} fill="#7a5a30" opacity={0.18} />)}
      <rect x={40} y={40} width={1840} height={1000} fill="none" stroke="#4b382a" strokeWidth={5} /><rect x={56} y={56} width={1808} height={968} fill="none" stroke="#4b382a" strokeWidth={1.6} />
      <g transform="translate(620 430)">
        {[-78, -46, -14, 18, 50, 82].map((x, i) => <path key={i} d={`M${x} 10C${x * 1.1} -60 ${x * 1.6} -120 ${x * 2.4 + wave(t, 1, i * 0.1) * 6} -${150 + (i % 2) * 50}`} stroke="#5d6b3e" strokeWidth={12} fill="none" />)}
        {R(16).map((i) => <path key={i} d={leaf(300 + r() * 90, 13)} transform={`translate(${-80 + i * 11} 10) rotate(${(i - 7.5) * 11 + wave(t, 1, i * 0.07) * 2})`} fill={i % 2 ? '#7d8a56' : '#66744a'} stroke="#3a2c20" strokeWidth={2} />)}
        <Root x={-96} l={470} a={9} i={0} /><Root x={92} l={490} a={-9} i={1} /><Root x={-58} l={530} a={4} i={2} /><Root x={56} l={515} a={-5} i={3} /><Root x={0} l={560} a={0} i={4} />
        {R(6).map((i) => <path key={i} d={`M-104 ${96 + i * 13}C-60 ${116 + i * 13} 60 ${116 + i * 13} 104 ${96 + i * 13}`} stroke={i % 2 ? '#c9a56a' : '#a98246'} strokeWidth={11} fill="none" />)}
        <path d="M10 130C80 90 130 120 96 160C70 180 30 160 10 132C-40 180 -96 190 -90 150C-84 120 -30 110 10 130C30 190 60 220 90 250M6 134C0 190 -20 220 -60 260" stroke="#8d6a38" strokeWidth={8} fill="none" />
        <g transform="translate(20 556)"><path d={`M-7 0Q0 ${14 + 26 * drop} 7 0Z`} fill="#fffdf4" stroke="#3a2c20" strokeWidth={2} /></g>
      </g>
      <path d={`M1020 1000C1040 800 1010 640 ${1060 + wave(t, 1) * 8} 440`} stroke="#5d6b3e" strokeWidth={10} fill="none" /><path d={`M1030 860C1100 760 1130 740 ${1230 + wave(t, 1, 0.3) * 6} 690`} stroke="#5d6b3e" strokeWidth={8} fill="none" />
      <path d={leaf(330, 20)} transform="translate(1030 900) rotate(-28)" fill="#7d8a56" stroke="#3a2c20" strokeWidth={2.5} /><path d={leaf(300, 18)} transform="translate(1028 960) rotate(40)" fill="#66744a" stroke="#3a2c20" strokeWidth={2.5} />
      <Fl x={1060 + wave(t, 1) * 8} y={420} s={1.15} ph={0} a={4} /><Fl x={1236 + wave(t, 1, 0.3) * 6} y={680} s={0.72} ph={0.4} a={38} />
    </Svg>
  );
};
