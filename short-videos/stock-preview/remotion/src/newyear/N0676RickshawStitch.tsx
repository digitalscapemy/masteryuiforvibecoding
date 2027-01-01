import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
const S = ({d, c, w = 8, k = '15 5', f = 'none'}: any) => <path d={d} stroke={c} strokeWidth={w} strokeDasharray={k} fill={f} strokeLinejoin="round" />;
const Fl = ({x, y, r, c, c2, n = 8}: any) => <g transform={`translate(${x} ${y})`}>{Array.from({length: n}, (_, i) => <ellipse key={i} cy={-r * 0.62} rx={r * 0.26} ry={r * 0.44} fill={c} stroke={c2} strokeWidth={3} strokeDasharray="7 3" transform={`rotate(${(i * 360) / n})`} />)}<circle r={r * 0.28} fill={c2} /><circle r={r * 0.14} fill="#fff3d0" /></g>;
/** Beca bermotor berhias bersulam bergerak di jalan berbunga malai. */
export const N0676RickshawStitch: React.FC = () => {
  const t = useT();
  const b = wave(t, 10) * 3;
  return (
    <AbsoluteFill style={{background: '#0f6b5c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="l" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#0f6b5c" /><path d="M0 3H12M0 9H12" stroke="#0c5a4e" strokeWidth="3" /><path d="M3 0V12M9 0V12" stroke="#178271" strokeWidth="2" opacity="0.6" /></pattern><pattern id="y" width="22" height="10" patternUnits="userSpaceOnUse"><rect width="22" height="10" fill="#f7b92c" /><path d="M1 3H17M8 8H24M-14 8H2" stroke="#e39a12" strokeWidth="3" /></pattern><pattern id="g" width="22" height="10" patternUnits="userSpaceOnUse"><rect width="22" height="10" fill="#2f9e4f" /><path d="M1 3H17M8 8H24M-14 8H2" stroke="#1f7d3a" strokeWidth="3" /></pattern></defs>
<rect width={W} height={H} fill="url(#l)" />
{Array.from({length: 8}, (_, i) => <g key={i} transform={`translate(${md(i * 300 - t * 2400, 2400) - 240} 0)`}><S d={`M0 90Q150 ${250 + wave(t, 2, i * 0.1) * 10} 300 90`} c="#ff9f2e" w={30} k="20 7" />{[0.16, 0.33, 0.5, 0.67, 0.84].map((q) => <Fl key={q} x={300 * q} y={90 + 320 * q * (1 - q)} r={34} c={q === 0.5 ? '#e8368f' : '#ffd23f'} c2={q === 0.5 ? '#a81f66' : '#ff8a1f'} />)}<S d={`M0 90V${180 + wave(t, 3, i * 0.2) * 6}`} c="#e8368f" w={13} k="10 5" /><Fl x={0} y={80} r={46} c="#e8368f" c2="#ffd23f" /></g>)}
<path d="M0 850H1920V1080H0Z" fill="#7a2048" />{Array.from({length: 11}, (_, i) => <path key={i} d={`M0 ${862 + i * 20}H1920`} stroke={i % 2 ? '#9c2f60' : '#651838'} strokeWidth={9} strokeDasharray="34 8" strokeDashoffset={t * 42 * (40)} />)}{Array.from({length: 13}, (_, i) => <g key={i} transform={`translate(${md(i * 200 - t * 2600, 2600) - 200} 1016)`}><path d="M0 -34L50 0L0 34L-50 0Z" fill={i % 2 ? '#ffd23f' : '#2fbfa6'} stroke="#fff3d0" strokeWidth={5} strokeDasharray="10 4" /></g>)}
<g transform={`translate(1000 ${850 + b})`}><path d="M-420 -60V-380Q-420 -520 -270 -520H100Q200 -520 260 -400L330 -230H400Q450 -220 456 -150V-60Z" fill="url(#g)" stroke="#fff3d0" strokeWidth={7} strokeDasharray="14 6" /><path d="M-440 -390Q-440 -540 -270 -540H110Q220 -540 280 -400L240 -390H-440Z" fill="url(#y)" stroke="#fff3d0" strokeWidth={7} strokeDasharray="14 6" />
  <path d="M-330 -370H-60V-220H-330ZM-20 -370H200L256 -226H-20Z" fill="#0c4a52" stroke="#ffd23f" strokeWidth={9} strokeDasharray="14 5" /><path d="M-300 -350L-240 -240M-180 -350L-120 -240M40 -350L90 -240" stroke="#3fa0a8" strokeWidth={13} strokeDasharray="18 6" /><path d="M-420 -200H440V-150H-420Z" fill="#e8368f" stroke="#fff3d0" strokeWidth={5} strokeDasharray="12 5" />{Array.from({length: 11}, (_, i) => <Fl key={i} x={-380 + i * 78} y={-175} r={24} c="#ffd23f" c2="#ff8a1f" n={6} />)}<Fl x={-190} y={-100} r={54} c="#ff9f2e" c2="#e8368f" n={10} /><Fl x={60} y={-100} r={54} c="#ff9f2e" c2="#e8368f" n={10} /><path d="M396 -224Q450 -230 470 -190L450 -170H400Z" fill="#fff3d0" stroke="#e39a12" strokeWidth={5} />
  {Array.from({length: 13}, (_, i) => <g key={i} transform={`translate(${-430 + i * 54} -386) rotate(${wave(t, 5, i * 0.07) * 14})`}><S d="M0 0V34" c="#fff3d0" w={5} k="8 3" /><path d="M-12 34H12L16 70H-16Z" fill={i % 2 ? '#e8368f' : '#2fbfa6'} stroke="#fff3d0" strokeWidth={3} strokeDasharray="6 3" /></g>)}
  {[-280, 340].map((x) => <g key={x} transform={`translate(${x} ${-46 - b})`}><path d="M-112 0A112 112 0 0 1 112 0Z" fill="#0c4a52" /><circle r={86} fill="#2a1630" stroke="#fff3d0" strokeWidth={8} strokeDasharray="14 6" /><g transform={`rotate(${t * 360 * 4})`}>{Array.from({length: 10}, (_, i) => <S key={i} d="M0 -24V-66" c={i % 2 ? '#ffd23f' : '#e8368f'} w={13} k="12 4" />).map((e, i) => <g key={i} transform={`rotate(${i * 36})`}>{e}</g>)}</g><circle r={22} fill="#ffd23f" /></g>)}</g>
{[0, 1, 2, 3].map((i) => { const u = md(t * 4 + i / 4); return <g key={i} transform={`translate(${560 - u * 260} ${800 - u * 70}) scale(${0.5 + u})`} opacity={1 - u}><S d="M0 0a30 30 0 1 1 34 26a18 18 0 1 1 -20 -18" c="#bfe8dc" w={9} k="12 4" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
