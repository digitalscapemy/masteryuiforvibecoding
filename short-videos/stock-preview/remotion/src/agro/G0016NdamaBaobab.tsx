import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Kain lumpur: N'Dama dan baobab, motif tanah liat bergerak dalam jalur. */
const B = '#2f1a10', C = '#efe2c6', O = '#b5602a';
const JIT = (p: number[], s: number, a = 5) => { const r = R(s, p.length, (q) => (q() - 0.5) * a * 2); return 'M' + p.map((v, i) => (v + r[i]).toFixed(1) + (i % 2 ? 'L' : ' ')).join('').slice(0, -1); };
const LEAF = R(4, 26, (r) => [r() * 900 + 100, r(), r()]);
export const G0016NdamaBaobab: React.FC = () => {
  const t = useT(), nd = wave(t, 1) * 3, br = [[-170, -560, -420, -700, -520, -860], [-120, -600, -260, -800, -250, -930], [-20, -620, -20, -820, 60, -940], [90, -600, 240, -760, 250, -900], [150, -560, 400, -700, 540, -820]];
  const band = (y: number, h: number, type: number, dir: number, bg: string, fg: string) => { const P = 120, o = ((t * dir * P * 2) % P + P) % P; return <g key={y}><rect y={y} width={W} height={h} fill={bg} /><g transform={`translate(${o - P} 0)`}>{Array.from({length: 18}, (_, i) => <g key={i} transform={`translate(${i * P} ${y + h / 2})`} stroke={fg} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round">{type === 0 ? <path d={JIT([0, h * 0.3, 60, -h * 0.3, 120, h * 0.3], 5 + (0), 2)} /> : type === 1 ? <><path d={JIT([60, -h * 0.32, 92, 0, 60, h * 0.32, 28, 0, 60, -h * 0.32], 3, 2)} /><circle cx={60} r={6} fill={fg} stroke="none" /><circle cx={0} r={9} fill={fg} stroke="none" /></> : type === 2 ? <path d={`M34 ${-h * 0.26}L86 ${h * 0.26}M86 ${-h * 0.26}L34 ${h * 0.26}M0 ${-h * 0.3}V${h * 0.3}`} /> : <path d={`M10 ${h * 0.24}V${-h * 0.24}H70V${h * 0.1}H40`} />}</g>)}</g><path d={`M0 ${y}H1920M0 ${y + h}H1920`} stroke={fg} strokeWidth={7} /></g>; };
  return (
    <AbsoluteFill style={{background: B}}><Svg>
      <defs><pattern id="wv" width={14} height={14} patternUnits="userSpaceOnUse"><path d="M0 3.5H7M7 10.5H14" stroke="#000" strokeWidth={4} opacity={0.14} /><path d="M3.5 7V14M10.5 0V7" stroke="#fff" strokeWidth={4} opacity={0.05} /></pattern></defs>
      <rect width={W} height={H} fill={B} />{band(34, 96, 1, 1, '#47281a', C)}{band(950, 96, 0, -1, '#47281a', C)}{band(872, 62, 2, 1, O, C)}
      <circle cx={930} cy={330} r={104} fill={O} />{Array.from({length: 28}, (_, i) => <path key={i} transform={`translate(930 330) scale(.62) rotate(${i * 360 / 28 + t * 360 / 14})`} d="M0 -196V-238" stroke={C} strokeWidth={12} strokeLinecap="round" opacity={i % 2 ? 1 : 0.5} />)}
      <g transform="translate(560 872)"><path d={sm([-170, 0, -130, -140, -150, -380, -180, -570, -60, -620, 110, -610, 170, -560, 140, -380, 120, -150, 170, 0])} fill={B} stroke={C} strokeWidth={11} />{br.map((p, i) => <path key={i} d={tube(p, [46, 26, 9])} fill={B} stroke={C} strokeWidth={9} />)}<path d={sm([-160, -540, -60, -590, 100, -580, 150, -540, 100, -500, -120, -500])} fill={B} />{[-90, -40, 10, 60].map((x, i) => <path key={i} d={`M${x} -40Q${x + 14} -240 ${x - 10} -470`} stroke={C} strokeWidth={7} fill="none" strokeDasharray="34 20" strokeDashoffset={-t * 54 * 3 * (i % 2 ? 1 : -1)} strokeLinecap="round" />)}
        {br.flatMap((p, i) => [0, 1, 2, 3].map((j) => <g key={i + '-' + j} transform={`translate(${p[4] + Math.cos(j * 1.6 + i) * 56} ${p[5] + Math.sin(j * 1.6 + i) * 40 + 10}) rotate(${wave(t, 2, i * 0.2 + j * 0.1) * 12})`}><path d="M0 0L-22 -26M0 0L0 -34M0 0L22 -26M0 0L-26 4M0 0L26 4" stroke={C} strokeWidth={10} strokeLinecap="round" /></g>))}</g>
      <g transform="translate(1310 872)">
        {[-230, -160, 120, 190].map((x, i) => <path key={i} d={tube([x, -180, x + (i % 2 ? 6 : -6), -90, x, 0], [44, 24, 21])} fill={i % 2 ? '#8f4a22' : O} stroke={C} strokeWidth={8} />)}
        <path d={tube([-290, -330, -336, -240, -326 + wave(t, 2) * 26, -120, -336 + wave(t, 2, -0.1) * 44, -40], [15, 9, 9, 20])} fill={O} stroke={C} strokeWidth={7} />
        <path d={sm([-286, -350, -160, -376, 0, -362, 130, -380, 240, -370, 280, -270, 230, -160, 90, -112, -100, -106, -240, -120, -310, -210])} fill={O} stroke={C} strokeWidth={10} />
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${-210 + i * 74} ${-330 + (i % 2) * 6}l30 50l-30 50l30 50`} stroke={C} strokeWidth={8} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={0.55 + 0.45 * wave(t, 2, -i / 6)} />)}{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={-160 + i * 74} cy={-250} r={11} fill={C} />)}
        <g transform={`rotate(${nd} 230 -340)`}>{[-1, 1].map((s) => <g key={s}><path d={tube([290 + s * 44, -470, 290 + s * 120, -500, 290 + s * 150, -590, 290 + s * 110, -660], [20, 18, 13, 3])} fill={C} /><path d={sm([290 + s * 60, -444, 290 + s * 120, -464, 290 + s * 160, -430, 290 + s * 120, -404, 290 + s * 64, -410])} fill={O} stroke={C} strokeWidth={8} /></g>)}<path d={sym([0, -494, 58, -480, 82, -410, 70, -310, 56, -230, 50, -180, 0, -160], 290)} fill={O} stroke={C} strokeWidth={10} /><path d={`M290 -470V-260M262 -460L290 -430L318 -460M262 -420L290 -390L318 -420`} stroke={C} strokeWidth={8} fill="none" strokeLinecap="round" />{[-1, 1].map((s) => <g key={s}><circle cx={290 + s * 44} cy={-372} r={15} fill={C} /><circle cx={290 + s * 44} cy={-372} r={7} fill={B} /><circle cx={290 + s * 20} cy={-200} r={8} fill={B} /></g>)}</g>
      </g>
      {LEAF.map(([x, p, q], i) => { const u = (t + p) % 1; return <path key={i} transform={`translate(${x + wave(t, 2, q) * 40} ${130 + u * 740}) rotate(${q * 360 + t * 360})`} d="M0 -20Q16 0 0 20Q-16 0 0 -20Z" fill={C} opacity={Math.sin(u * Math.PI) * 0.9} />; })}
      <rect width={W} height={H} fill="url(#wv)" />
    </Svg></AbsoluteFill>
  );
};
