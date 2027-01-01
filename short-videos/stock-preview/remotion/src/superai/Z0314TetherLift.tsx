// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';



/** Lif angkasa dari laut ke orbit; kabin naik turun pada kabel emas, art deco. */
export const Z0314TetherLift: React.FC = () => {
  const t = (useT() + 0.13) % 1;
  const CX = 1260, G = 'url(#go)', c1 = (t * 2) % 1, c2 = (t * 2 + 0.5) % 1, yy = (u) => 190 + 620 * (0.5 - 0.5 * Math.cos(TAU * u));
  const Cab = ({y, s = 1, f}) => <g transform={`translate(${CX + s * 27} ${y})`}><path d="M-46 -58L0 -84L46 -58V50L0 78L-46 50Z" fill="#0d2f4a" stroke={G} strokeWidth={6} /><path d="M-30 -42H30V28H-30Z" fill="#ffe9a8" opacity={0.75 + 0.25 * wave(t, 4, f)} /><path d="M-30 -18H30M-30 6H30M0 -42V28" stroke="#0d2f4a" strokeWidth={5} /><path d="M-46 -58L0 -40L46 -58M-46 50L0 34L46 50" stroke={G} strokeWidth={4} fill="none" /><circle cy={-84} r={8} fill={G} /><circle cy={78} r={8} fill={G} /></g>;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><linearGradient id="go" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff2c2" /><stop offset="0.45" stopColor="#c9973c" /><stop offset="0.7" stopColor="#f3d68a" /><stop offset="1" stopColor="#8a6120" /></linearGradient><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#040b1c" /><stop offset="0.45" stopColor="#0b2b4c" /><stop offset="0.82" stopColor="#1f6a86" /><stop offset="1" stopColor="#f0c98a" /></linearGradient></defs><rect width={W} height={H} fill="url(#sk)" />
{Array.from({length: 46}, (_, i) => <path key={i} d="M0 -9L2 -2L9 0L2 2L0 9L-2 2L-9 0L-2 -2Z" transform={`translate(${(i * 397) % 1920} ${(i * 71) % 420}) scale(${(0.4 + (i % 3) * 0.3) * (0.8 + 0.4 * wave(t, 2, i * 0.13))})`} fill="#f3d68a" />)}
{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${CX - 1500} ${900}A1500 ${700 - i * 78} 0 0 1 ${CX + 1500} 900`} fill="none" stroke={G} strokeWidth={i % 2 ? 3 : 7} opacity={0.2 + 0.25 * pulse(t * 2 % 1, 1 - i / 7, 0.16)} />)}
<g transform={`translate(${CX} 128)`}><g transform={`scale(1 0.3) rotate(${t * 60})`}><circle r={330} fill="none" stroke={G} strokeWidth={26} /><circle r={250} fill="none" stroke={G} strokeWidth={9} />{Array.from({length: 12}, (_, i) => <path key={i} d="M120 0H330" stroke={G} strokeWidth={9} transform={`rotate(${i * 30})`} />)}{Array.from({length: 6}, (_, i) => <circle key={i} cx={Math.cos((i / 6) * TAU) * 330} cy={Math.sin((i / 6) * TAU) * 330} r={26} fill="#ffe9a8" />)}</g><path d="M-96 -24L-60 -96L0 -126L60 -96L96 -24L56 30H-56Z" fill="#0d2f4a" stroke={G} strokeWidth={7} /><path d="M-56 30L0 62L56 30M-60 -96V-10M0 -126V20M60 -96V-10" stroke={G} strokeWidth={5} fill="none" />{[-40, -14, 14, 40].map((x, i) => <rect key={x} x={x - 7} y={-60} width={14} height={30} fill="#ffe9a8" opacity={0.6 + 0.4 * wave(t, 3, i * 0.25)} />)}</g>
<path d={`M${CX - 27} 180V880M${CX + 27} 180V880`} stroke={G} strokeWidth={7} /><path d={`M${CX} 180V880`} stroke={G} strokeWidth={3} strokeDasharray="5 21" strokeDashoffset={-t * 26 * 20} />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${CX - 46} ${230 + i * 50}H${CX + 46}`} stroke={G} strokeWidth={4} opacity={0.7} />)}<Cab y={yy(c1)} s={-1} f={0} /><Cab y={yy(c2)} s={1} f={0.5} />
<path d="M0 890H1920V1080H0Z" fill="#0b3550" />{[0, 1, 2, 3].map((j) => <g key={j} transform={`translate(${((j % 2 ? 1 : -1) * t * 96) % 96} 0)`}>{Array.from({length: 23}, (_, i) => <g key={i} transform={`translate(${i * 96 - 96 + (j % 2) * 48} ${940 + j * 48})`}><path d="M-48 0A48 40 0 0 1 48 0" fill="#0f4664" stroke={G} strokeWidth={4} /><path d="M-32 0A32 27 0 0 1 32 0M-16 0A16 13 0 0 1 16 0" fill="none" stroke={G} strokeWidth={3} /></g>)}</g>)}
<path d={`M${CX - 250} 930L${CX - 200} 880H${CX + 200}L${CX + 250} 930Z`} fill="#0d2f4a" stroke={G} strokeWidth={6} /><path d={`M${CX - 130} 880V800H${CX - 60}V740H${CX + 60}V800H${CX + 130}V880Z`} fill="#123f60" stroke={G} strokeWidth={6} />{[-96, 96].map((x) => <path key={x} d={`M${CX + x} 800V720M${CX + x - 16} 720H${CX + x + 16}`} stroke={G} strokeWidth={6} />)}{[-104, -78, 78, 104].map((x) => <rect key={x} x={CX + x - 7} y={824} width={14} height={34} fill="#ffe9a8" />)}
{[0, 1, 2].map((i) => <g key={i} transform={`translate(${260 + i * 230 + 24 * wave(t, 1, i * 0.3)} ${660 + i * 50})`} fill="none" stroke={G} strokeWidth={4} opacity={0.75}><path d="M-120 20H120M-90 0H60M-50 -20H90" strokeLinecap="round" /></g>)}<path d="M50 50H420M50 64H380M50 1040H420M50 1026H380" stroke={G} strokeWidth={4} opacity={0} />
    </svg></AbsoluteFill>
  );
};
