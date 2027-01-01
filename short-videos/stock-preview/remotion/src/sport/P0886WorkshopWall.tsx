import React from 'react';
import {TAU, useT, wave} from '../lib';
import {arr, C, G, gear, lerp, mod, P2, S, win} from './kit1720';

/** Papan berlubang bengkel: alat pulang ke siluet masing-masing satu demi satu. */
const PC: {x: number; y: number; d: string; c: string; r?: number}[] = [
  {x: 250, y: 300, d: 'M-18 150L-14 -70A52 52 0 1 1 14 -70L18 150ZM0 -146A26 26 0 1 0 1 -146Z', c: '#c9d1d6'}, {x: 420, y: 300, d: 'M-15 150V-60A40 40 0 0 1 -40 -130L-12 -104H12L40 -130A40 40 0 0 1 15 -60V150Z', c: '#aeb8bf'},
  {x: 610, y: 290, d: 'M-26 -40V-130Q0 -160 26 -130V-40Q0 -24 -26 -40ZM-8 -36H8V150H-8Z', c: '#f0b429'}, {x: 760, y: 290, d: 'M-26 -40V-130Q0 -160 26 -130V-40Q0 -24 -26 -40ZM-8 -36H8V130L0 150L-8 130Z', c: '#e4572e'},
  {x: 1180, y: 250, d: gear(30, 104, 92) + 'M58 0A58 58 0 1 0 -58 0A58 58 0 1 0 58 0Z', c: '#c9d1d6', r: 1}, {x: 1450, y: 260, d: gear(18, 74, 62) + 'M30 0A30 30 0 1 0 -30 0A30 30 0 1 0 30 0Z', c: '#e0e5e8', r: -1},
  {x: 1690, y: 300, d: C([[-60, 150], [-34, 20], [-12, -10], [-40, -120], [-16, -150], [0, -60], [16, -150], [40, -120], [12, -10], [34, 20], [60, 150], [34, 150], [0, 30], [-34, 150]] as P2[], true), c: '#e4572e'},
  {x: 300, y: 760, d: 'M-150 -24H90V-60Q90 -76 106 -76H140Q156 -76 156 -60V60Q156 76 140 76H106Q90 76 90 60V24H-150Z', c: '#b9793f'}, {x: 700, y: 770, d: 'M-130 20Q-130 -110 0 -110T130 20H92Q92 -74 0 -74T-92 20ZM-136 20H-86V60H-136ZM86 20H136V60H86Z', c: '#3a86b7'},
  {x: 1130, y: 770, d: 'M-30 120V-60L-60 -130H60L30 -60V120ZM-12 -130V-160H12V-130Z', c: '#f7f4ea'}, {x: 1330, y: 770, d: 'M-34 110V-50Q-34 -80 -12 -84V-120H12V-84Q34 -80 34 -50V110Z', c: '#3fa36a'}, {x: 1630, y: 760, d: 'M128 0A128 128 0 1 0 -128 0A128 128 0 1 0 128 0ZM108 0A108 108 0 1 1 -108 0A108 108 0 1 1 108 0Z', c: '#2b3138', r: 1}];
export const P0886WorkshopWall: React.FC = () => {
  const t = useT();
  return <S bg="#2f6b52">
    <defs><G id="b" s={[[0, '#3b8266'], [1, '#245643']]} v={[0, 0, 1, 1]} /><pattern id="h" width={48} height={48} patternUnits="userSpaceOnUse"><circle cx={24} cy={24} r={5.5} fill="#163a2c" /><path d="M19 27A6 6 0 0 0 29 27" stroke="#6fb394" strokeWidth={1.5} fill="none" /></pattern><G id="l" r s={[[0, '#fff6d8', 0.5], [1, '#fff6d8', 0]]} /></defs>
    <rect width={1920} height={1080} fill="url(#b)" /><rect width={1920} height={1080} fill="url(#h)" /><ellipse cx={960} cy={-40} rx={1100} ry={620} fill="url(#l)" opacity={0.6 + 0.08 * wave(t, 1)} />
    {PC.map((p, i) => { const s = i * 0.034, out = win(t, 0.02 + s, 0.1 + s, 0.5 + s * 0.9, 0.58 + s * 0.9), a = i * 2.399 + 0.6, dx = Math.cos(a) * 1500 * out, dy = Math.sin(a) * 1000 * out - 90 * Math.sin(Math.PI * out), rt = (i % 2 ? 200 : -200) * out + (p.r ?? 0) * 360 * t, hit = mod(t - (0.58 + s * 0.9)), pop = hit < 0.06 ? Math.sin((hit / 0.06) * Math.PI) : 0; return <g key={i}><path d={p.d} fillRule="evenodd" fill="#f4f1e4" opacity={0.92} transform={`translate(${p.x} ${p.y})`} /><path d={p.d} fillRule="evenodd" fill="none" stroke="#163a2c" strokeWidth={3} strokeDasharray="8 6" transform={`translate(${p.x} ${p.y})`} />
      {out < 0.995 && <><path d={p.d} fillRule="evenodd" fill="#0c2219" opacity={0.35} transform={`translate(${p.x + dx + 10 + 30 * out} ${p.y + dy + 14 + 40 * out}) rotate(${rt}) scale(${1 + 0.1 * pop})`} /><g transform={`translate(${p.x + dx} ${p.y + dy}) rotate(${rt}) scale(${1 + 0.1 * pop})`}><path d={p.d} fillRule="evenodd" fill={p.c} stroke="#14201a" strokeWidth={5} strokeLinejoin="round" />{p.r !== undefined && i === 11 && arr(12, (k) => <path key={k} d="M0 -12V-108" stroke="#dfe6e2" strokeWidth={3} transform={`rotate(${k * 30})`} />)}{i === 11 && <circle r={14} fill="#c9d1d6" />}</g></>}
      {pop > 0 && arr(6, (k) => <path key={k} d={`M${p.x + Math.cos((k / 6) * TAU) * lerp(130, 170, hit / 0.06)} ${p.y + Math.sin((k / 6) * TAU) * lerp(130, 170, hit / 0.06)}l${24 * Math.cos((k / 6) * TAU)} ${24 * Math.sin((k / 6) * TAU)}`} stroke="#ffe27a" strokeWidth={8 * pop} strokeLinecap="round" />)}</g>; })}
    <path d="M60 540H1860" stroke="#b9793f" strokeWidth={26} /><path d="M60 530H1860" stroke="#e0ab72" strokeWidth={5} />{[200, 960, 1720].map((x) => <circle key={x} cx={x} cy={540} r={7} fill="#5a3518" />)}
  </S>;
};
