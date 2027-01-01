import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, useT, W, wave} from '../lib';
import {Dig, Svg, clamp, mod, sm, word} from './kit0104';
/** Empat biskut bercop digit dicelup bergilir dalam cawan teh biru. */
const D = [0, 1, 2, 3].map((i) => word({txt: '2028'[i], font: 'script', cx: 0, y: -98, h: 176})), C = [['#8ec5ff', '#5b9be0'], ['#ffb3c1', '#e8849a'], ['#b8e0c0', '#82bd90'], ['#ffd59a', '#e5a85a']];
const bis = `${Array.from({length: 121}, (_, i) => { const a = (i / 120) * TAU, q = 1 / Math.max(Math.abs(Math.cos(a)) ** 4 + Math.abs(Math.sin(a)) ** 4, 0.01) ** 0.25, r = 1 + 0.028 * Math.cos(a * 30); return `${i ? 'L' : 'M'}${(Math.cos(a) * 142 * q * r).toFixed(1)} ${(Math.sin(a) * 168 * q * r).toFixed(1)}`; }).join('')}Z`;
export const N0042BiscuitDunk: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#dff0fb'}}>
      <Svg>
        <defs><linearGradient id="bs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbdf9f" /><stop offset="1" stopColor="#e2a95a" /></linearGradient>{C.map((c, i) => <linearGradient key={i} id={`cp${i}`} x1="0" x2="1"><stop offset="0" stopColor="#fff" /><stop offset="0.25" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient>)}</defs>
        {Array.from({length: 12}, (_, i) => <rect key={i} x={i * 160} width={80} height={800} fill="#cfe6f6" />)}{Array.from({length: 24}, (_, i) => <path key={i} d={`M${i * 80} 0h80v30a40 40 0 0 1 -80 0Z`} fill="#fff" />)}{Array.from({length: 24}, (_, i) => <circle key={i} cx={i * 80 + 40} cy={38} r={11} fill="#cfe6f6" />)}
        <rect y={800} width={W} height={280} fill="#f6efe4" /><path d={`M0 800${Array.from({length: 33}, (_, i) => `q30 ${46} 60 0`).join('')}V780H0Z`} fill="#fff" /><rect y={960} width={W} height={120} fill="#e9dfcf" />
        {D.map((g, i) => { const x = 282 + i * 452, a = mod(t * 2 - i * 0.12), k = sm(0.1, 0.32, a) * (1 - sm(0.5, 0.74, a)), y = 306 + k * 226, wet = sm(0.24, 0.34, a) * (1 - sm(0.86, 1, a)), rp = clamp((a - 0.26) / 0.4); return (
          <g key={i}>
            <ellipse cx={x + 6} cy={950} rx={210} ry={26} fill="#c9bba4" /><ellipse cx={x} cy={930} rx={206} ry={30} fill={C[i][1]} /><ellipse cx={x} cy={924} rx={206} ry={28} fill="#fff" /><ellipse cx={x} cy={922} rx={120} ry={14} fill="#e3ebf0" />
            <ellipse cx={x} cy={640} rx={168} ry={40} fill={C[i][1]} /><ellipse cx={x} cy={642} rx={156} ry={34} fill="#7a3d14" /><ellipse cx={x} cy={648} rx={150} ry={29} fill="#b5651d" />
            {rp > 0 && rp < 1 && [0, 0.3].map((o) => <ellipse key={o} cx={x} cy={648} rx={60 + 90 * clamp(rp - o)} ry={12 + 17 * clamp(rp - o)} fill="none" stroke="#e8a860" strokeWidth={5} opacity={1 - rp} />)}
            <clipPath id={`k${i}`}><path d={`M${x - 240} -40H${x + 240}V648A150 29 0 0 1 ${x - 150} 648H${x - 240}Z`} /></clipPath>
            <g clipPath={`url(#k${i})`}><g transform={`translate(${x} ${y}) rotate(${wave(t, 2, -i * 0.12) * 3})`}><path d={bis} fill="#a86c28" transform="translate(7 9)" /><path d={bis} fill="url(#bs)" /><g clipPath={`url(#w${i})`}><path d={bis} fill="#b06c2c" opacity={wet * 0.75} /></g><clipPath id={`w${i}`}><rect x={-170} y={112} width={340} height={100} /></clipPath><rect x={-112} y={-136} width={224} height={272} rx={40} fill="none" stroke="#c98a3c" strokeWidth={7} strokeDasharray="1 17" strokeLinecap="round" /><Dig g={g} w={34} c="#fff0c4" dx={3} dy={4} /><Dig g={g} w={31} c="#b97a30" /><Dig g={g} w={17} c="#a3661f" dx={-2} dy={-3} /></g></g>
            <path d={`M${x + 150} 690C${x + 236} 670 ${x + 232} 800 ${x + 118} 808`} fill="none" stroke={C[i][1]} strokeWidth={24} strokeLinecap="round" />
            <path d={`M${x - 168} 640A168 40 0 0 0 ${x + 168} 640C${x + 166} 800 ${x + 120} 912 ${x} 916C${x - 120} 912 ${x - 166} 800 ${x - 168} 640Z`} fill={`url(#cp${i})`} /><path d={`M${x - 168} 640A168 40 0 0 0 ${x + 168} 640`} fill="none" stroke="#fff" strokeWidth={9} />{[-90, -30, 30, 90].map((q) => <circle key={q} cx={x + q} cy={782 - Math.abs(q) * 0.16} r={15} fill="#fff" opacity={0.75} />)}
            {[0.02, 0.1, 0.18].map((o, j) => { const q = clamp((a - 0.66 - o) / 0.14); return q > 0 && q < 1 && <path key={j} d="M0 -16C12 2 12 14 0 14C-12 14 -12 2 0 -16Z" fill="#b5651d" transform={`translate(${x - 50 + j * 46} ${480 + q * q * 160})`} />; })}
          </g>); })}
      </Svg>
    </AbsoluteFill>
  );
};
