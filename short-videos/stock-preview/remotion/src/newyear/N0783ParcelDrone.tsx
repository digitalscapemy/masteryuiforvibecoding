import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;

/** Dron empat bilah menurunkan bungkusan ke balkoni, vektor rata. */
export const N0783ParcelDrone: React.FC = () => {
  const t = useT();
  const T = md(t), dn = ss(0.05, 0.28, T) * (1 - ss(0.52, 0.72, T)), got = T > 0.4 && T < 0.9, hk = T > 0.4, dx = 640, dy = 150 + dn * 250 + wave(t, 3) * 10, rx = dx + wave(t, 2) * 8 * (1 - dn * 0.7) + (T > 0.72 ? 0 : 0), fd = 1 - ss(0.86, 0.94, T);
  const BX = ({x, y, o}: any) => <g transform={`translate(${x} ${y})`} opacity={o}><path d="M-85 -60H85V70H-85Z" fill="#e0954a" /><path d="M20 -60H85V70H20Z" fill="#c67a34" /><path d="M-18 -60H14V70H-18Z" fill="#f7d9a8" /><path d="M-3 -60C-60 -120 -70 -66 -3 -60C60 -120 70 -66 -3 -60Z" fill="none" stroke="#e5484d" strokeWidth={13} /></g>;
  const gr = T < 0.4 ? 1 : ss(0.76, 0.86, T) ;
  return (
    <AbsoluteFill style={{background: '#ffd23f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<rect width={W} height={H} fill="#ffd23f" /><circle cx={1480} cy={300} r={170} fill="#fff1b0" />{[0, 1, 2].map((i) => <path key={i} d="M0 80q0 -56 66 -52q32 -66 104 -32q74 -24 84 40q60 0 56 44Z" fill="#fff" transform={`translate(${md(i * 800 + t * 2400, 2400) - 330} ${120 + i * 130}) scale(${1.1 - i * 0.2})`} />)}
{Array.from({length: 11}, (_, i) => { const h = [300, 420, 250, 360, 480, 290, 400, 330, 450, 270, 380][i]; return <g key={i}><rect x={i * 180 - 10} y={1080 - h} width={166} height={h} fill={i % 2 ? '#f7b82c' : '#f2a81c'} />{Array.from({length: Math.floor(h / 70)}, (_, j) => [0, 1, 2].map((k) => <rect key={j + '' + k} x={i * 180 + 16 + k * 46} y={1080 - h + 28 + j * 66} width={26} height={34} fill="#ffe48a" opacity={wave(t, 1, i * 0.3 + j * 0.17 + k * 0.4) > 0.3 ? 1 : 0.45} />))}</g>; })}
<path d="M0 0H330V1080H0Z" fill="#2463c9" /><path d="M0 0H330V60H0Z" fill="#184a9c" /><path d="M330 300V1080H300V0H330Z" fill="#184a9c" /><path d="M70 380H270V820H70Z" fill="#bfe3ff" stroke="#fff" strokeWidth={16} /><path d="M170 380V820" stroke="#fff" strokeWidth={12} /><path d={`M78 388Q${130 + wave(t, 2) * 12} 600 ${84 + wave(t, 2, 0.1) * 12} 812H78Z`} fill="#ff8f6b" /><path d="M50 120H280V250H50Z" fill="#bfe3ff" stroke="#fff" strokeWidth={14} />
<path d="M250 820H940V880H250Z" fill="#f4f7fb" /><path d="M250 866H940V900H250Z" fill="#a9c4ea" /><path d="M330 900L330 1010L560 900Z" fill="#184a9c" /><ellipse cx={640} cy={830} rx={150} ry={15} fill="#e5484d" /><ellipse cx={640} cy={829} rx={100} ry={9} fill="#fff" />
{got && <BX x={640} y={756} o={fd} />}{!hk && <g><path d={`M${rx - 30} ${dy + 60}L${rx - 8} ${dy + 190}M${rx + 30} ${dy + 60}L${rx + 8} ${dy + 190}`} stroke="#1a2c50" strokeWidth={6} /><BX x={rx} y={dy + 356 - 0 - (1 - 0) * 0 - 0} o={1} /></g>}{hk && <path d={`M${rx - 30} ${dy + 60}L${rx} ${dy + 100 + 190 * 0}L${rx + 30} ${dy + 60}`} stroke="#1a2c50" strokeWidth={6} fill="none" />}{hk && gr > 0 && <g opacity={gr}><path d={`M${rx - 30} ${dy + 60}L${rx - 8} ${dy + 190}M${rx + 30} ${dy + 60}L${rx + 8} ${dy + 190}`} stroke="#1a2c50" strokeWidth={6} /><BX x={rx} y={dy + 356} o={1} /></g>}
<g transform={`translate(${rx} ${dy}) rotate(${wave(t, 2, 0.2) * 2.5})`}>{[-1, 1].map((s) => <g key={s}><path d={`M${s * 50} 0L${s * 230} -36`} stroke="#1a2c50" strokeWidth={22} strokeLinecap="round" /><path d={`M${s * 120} -14L${s * 130} -60`} stroke="#33518a" strokeWidth={16} strokeLinecap="round" /><rect x={s * 230 - 17} y={-72} width={34} height={48} rx={9} fill="#e5484d" /><rect x={s * 130 - 13} y={-88} width={26} height={36} rx={8} fill="#a92f3a" /><ellipse cx={s * 230} cy={-78} rx={Math.abs(wave(t, 90, s * 0.1)) * 100 + 34} ry={9} fill="#1a2c50" opacity={0.75} /><ellipse cx={s * 130} cy={-92} rx={Math.abs(wave(t, 90, s * 0.1 + 0.25)) * 76 + 26} ry={7} fill="#1a2c50" opacity={0.5} /><path d={`M${s * 60} 40L${s * 96} 104h${s * 32}`} stroke="#1a2c50" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>)}<path d="M-110 -30Q-100 -64 0 -66T110 -30V26Q90 60 0 62T-110 26Z" fill="#fff" /><path d="M-110 4H110V26Q90 60 0 62T-110 26Z" fill="#cbdaf0" /><circle cy={22} r={25} fill="#1a2c50" /><circle cx={7} cy={15} r={8} fill="#7fd0ff" /><circle cx={-76} cy={-10} r={9} fill="#3ecf6a" opacity={wave(t, 10) > 0 ? 1 : 0.3} /></g>
{[0, 1, 2].map((i) => <g key={i} transform={`translate(${390 + i * 0} 820)`}>{i === 0 && <path d="M-46 0L-36 -66H36L46 0Z" fill="#e5484d" />}<path d={`M0 -60Q${-60 + i * 60 + wave(t, 2, i * 0.2) * 8} -130 ${-70 + i * 70 + wave(t, 2, i * 0.2) * 14} -190Q${10 + i * 20} -140 0 -60Z`} fill={['#2f9e5c', '#48ba72', '#2f9e5c'][i]} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
