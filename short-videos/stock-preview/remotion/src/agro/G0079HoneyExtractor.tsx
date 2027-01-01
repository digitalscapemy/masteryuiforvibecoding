import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Keratan rentas: pengempar madu berputar, titisan terlontar ke dinding dan mengalir ke balang. */
const DP = R(5, 90, (r) => [r(), r(), r(), r()]);
export const G0079HoneyExtractor: React.FC = () => {
  const t = useT(), CX = 760, FL = 4, ang = t * TAU * 6, lv = 0.5 + 0.5 * wave(t, 1, -0.25);
  const fr = (a: number, k: number) => { const z = Math.sin(a), x = Math.cos(a) * 190, w0 = Math.abs(Math.sin(a)) * 150 + 22; return [z, <g key={k} transform={`translate(${CX + x} ${420 + z * 22})`}><path d={`M${-w0 / 2 - 7} -150H${w0 / 2 + 7}V150H${-w0 / 2 - 7}Z`} fill={mix('#8a5a2a', '#e2ae68', 0.5 + z * 0.5)} /><path d={`M${-w0 / 2 + 6} -134H${w0 / 2 - 6}V134H${-w0 / 2 + 6}Z`} fill={mix('#b5720f', '#ffc53a', 0.5 + z * 0.5)} />{w0 > 50 && <path d={Array.from({length: 11}, (_, j) => Array.from({length: 5}, (_, i) => `M${(-0.5 + (i + 0.5 + (j % 2) * 0.5) / 5.5) * (w0 - 20) - 4} ${-120 + j * 24}a${w0 * 0.05 + 2} 9 0 1 0 .1 0`).join('')).join('')} fill="#8f5508" opacity={0.6} />}<path d={`M${-w0 / 2 - 24} -160H${w0 / 2 + 24}`} stroke={mix('#7a848c', '#dfe7ea', 0.5 + z * 0.5)} strokeWidth={9} /></g>] as [number, React.ReactNode]; };
  const F = Array.from({length: FL}, (_, i) => fr(ang + (i / FL) * TAU, i)).sort((a, b) => a[0] - b[0]);
  return (
    <AbsoluteFill style={{background: '#2b3a42'}}><Svg>
      <defs>{rg('b', [[0, '#5f7783'], [1, '#1d282e']], 0.5, 0.4, 0.8)}{lg('sl', [[0, '#8f9ca3'], [0.2, '#f2f6f7'], [0.5, '#b3bfc5'], [0.8, '#e6ecee'], [1, '#76838a']], 1, 0)}{lg('in', [[0, '#56666f'], [0.5, '#8b9ba3'], [1, '#4a5860']], 1, 0)}{lg('hn', [[0, '#ffd257'], [1, '#d98209']])}{lg('jr', [[0, '#fff', 0.4], [0.3, '#fff', 0.06], [1, '#fff', 0.25]], 1, 0)}</defs><rect width={W} height={H} fill="url(#b)" />
      <path d={Array.from({length: 13}, (_, j) => Array.from({length: 9}, (_, i) => `M${j * 160 + (i % 2) * 80 - 80} ${i * 96}h156v92h-156z`).join('')).join('')} fill="#fff" opacity={0.035} /><path d="M0 930H1920V1080H0Z" fill="#8a6038" /><path d="M0 930H1920V950H0Z" fill="#b98a55" />
      {[-300, 300].map((x) => <path key={x} d={`M${CX + x - 22} 800H${CX + x + 22}L${CX + x + (x > 0 ? 40 : -4)} 940H${CX + x - (x > 0 ? -4 : 40)}Z`} fill="url(#sl)" />)}
      <path d={`M${CX - 380} 180V760Q${CX} 860 ${CX + 380} 760V180Z`} fill="url(#in)" /><path d={`M${CX - 380} 180V760Q${CX} 860 ${CX + 380} 760V180`} stroke="url(#sl)" strokeWidth={30} fill="none" /><path d={`M${CX - 366} 730Q${CX} 826 ${CX + 366} 730V${690 - lv * 20}Q${CX} ${720 - lv * 20 + wave(t, 2) * 6} ${CX - 366} ${690 - lv * 20}Z`} fill="url(#hn)" />
      <path d={`M${CX} 100V740`} stroke="url(#sl)" strokeWidth={22} />{F.filter((f) => f[0] < 0).map((f) => f[1])}<path d={`M${CX - 11} 240H${CX + 11}V640H${CX - 11}Z`} fill="url(#sl)" />{F.filter((f) => f[0] >= 0).map((f) => f[1])}
      {DP.map(([a, b, q, z], i) => { const u = (t * 5 + a) % 1, s = b > 0.5 ? 1 : -1, x0 = 190, x = CX + s * (x0 + u * 175), y = 290 + q * 270 + u * u * 50; return <ellipse key={i} cx={x} cy={y} rx={(5 + z * 9) * (1 - u * 0.4)} ry={4 + z * 4} fill="#ffc53a" stroke="#d98209" strokeWidth={1.5} opacity={Math.min(1, u * 6)} />; })}
      {[-1, 1].map((s) => R(9 + s, 9, (r, i) => { const u = (t * 2 + r()) % 1, x = CX + s * (352 - r() * 6), y = 300 + u * 400, l = 30 + r() * 60; return <path key={s + '' + i} d={`M${x} ${y - l}V${y}`} stroke="url(#hn)" strokeWidth={10 + r() * 8} strokeLinecap="round" opacity={Math.min(1, u * 5)} />; }))}
      {[-1, 1].map((s) => <path key={s} d={`M${CX + s * 356} 300Q${CX + s * 340} 480 ${CX + s * 356} 720`} stroke="#ffc53a" strokeWidth={14} opacity={0.75} fill="none" strokeLinecap="round" />)}
      <path d={`M${CX - 410} 176H${CX + 410}`} stroke="url(#sl)" strokeWidth={34} strokeLinecap="round" /><path d={`M${CX - 90} 90H${CX + 90}V166H${CX - 90}Z`} fill="#3a4a52" stroke="#16202a" strokeWidth={5} /><circle cx={CX - 40} cy={128} r={22} fill="#9fb0b6" /><circle cx={CX + 44} cy={128} r={16} fill="#9fb0b6" /><g transform={`translate(${CX + 90} 116) rotate(0)`}><path d={`M0 0H${40}`} stroke="#9fb0b6" strokeWidth={17} /><path d={`M40 0V${Math.cos(ang) * 86}`} stroke="#c9d3d6" strokeWidth={15} strokeLinecap="round" /><path d={`M40 ${Math.cos(ang) * 86}h60`} stroke="#c93f2a" strokeWidth={24} strokeLinecap="round" /></g>
      <path d={`M${CX + 330} 742H${CX + 520}V800H${CX + 470}V786H${CX + 330}Z`} fill="url(#sl)" stroke="#4a5860" strokeWidth={4} /><path d={`M${CX + 440} 742V700M${CX + 410} 700H${CX + 470}`} stroke="#c93f2a" strokeWidth={15} strokeLinecap="round" />
      <path d={`M${CX + 484} 800C${CX + 482 + wave(t, 3) * 3} 840 ${CX + 490 + wave(t, 3, 0.2) * 4} 860 ${CX + 490} ${892 - lv * 10}H${CX + 502}C${CX + 502 + wave(t, 3, 0.2) * 4} 860 ${CX + 510 + wave(t, 3) * 3} 840 ${CX + 510} 800Z`} fill="url(#hn)" />
      <g transform={`translate(${CX + 496} 935)`}><path d="M-120 0V-70Q-120 -96 -90 -96H90Q120 -96 120 -70V0Q120 20 90 20H-90Q-120 20 -120 0Z" fill="url(#jr)" stroke="#dfe9ec" strokeWidth={5} /><path d={`M-112 0V${-34 - lv * 20}Q0 ${-44 - lv * 20 + wave(t, 3) * 4} 112 ${-34 - lv * 20}V0Q112 12 88 12H-88Q-112 12 -112 0Z`} fill="url(#hn)" opacity={0.95} /></g>
      {[1560, 1740].map((x, i) => <g key={x}><path d={`M${x - 76} 930V760Q${x - 76} 736 ${x - 54} 730H${x + 54}Q${x + 76} 736 ${x + 76} 760V930Z`} fill="url(#hn)" stroke="#dfe9ec" strokeWidth={6} /><path d={`M${x - 52} 760V900`} stroke="#fff" strokeWidth={13} opacity={0.5} strokeLinecap="round" /><path d={`M${x - 66} 690H${x + 66}V732H${x - 66}Z`} fill={i ? '#c93f2a' : '#e9edf0'} stroke="#5a2a1a" strokeWidth={4} /></g>)}
    </Svg></AbsoluteFill>
  );
};
