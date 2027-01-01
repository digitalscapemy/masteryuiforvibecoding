import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};
const YR = [2, 0, 2, 8];
const BK = [['#b83a3a', '#f4d9a0', 520], ['#2f6f73', '#f7e6c4', 580], ['#d89a2b', '#4a2a1c', 500], ['#3c4a7a', '#f4d9a0', 560]] as [string, string, number][];
const X = [360, 680, 1000, 1320];
/** Ulat buku mengesot keluar masuk empat buku dengan tulang bertanda 2028. */
export const N0642Bookworm: React.FC = () => {
  const t = useT();
  const N = 34, wy = (x: number) => 772 + 74 * Math.sin(((x - 100) / 320) * Math.PI), off = t * 2560, seg = Array.from({length: N}, (_, i) => { const x = md(off - i * 30 + 1560, 2560) - 300; return {x, y: wy(x) + wave(t, 8, -i * 0.09) * 6, i}; });
  const front = (x: number) => Math.floor((x - 180) / 320) % 2 === 0;
  const Seg = ({s}: any) => <g transform={`translate(${s.x} ${s.y})`}><circle r={46} cx={5} cy={8} fill="#2b2014" opacity={0.25} /><circle r={46 - Math.max(0, s.i - 26) * 4} fill={s.i % 2 ? '#9ccf4e' : '#7fb83a'} /><circle r={30 - Math.max(0, s.i - 26) * 2.6} cx={-6} cy={-10} fill="#fff" opacity={0.14} /></g>;
  const Worm = ({f}: {f: boolean}) => <>{seg.slice().reverse().filter((s) => { const k = md(s.x + 300, 2560) - 300; const inB = k > 330 && k < 1610, g = Math.floor((k - 340) / 320); return inB ? (g % 2 === 0) === f : f; }).map((s) => s.i === 0 ? <g key="h" transform={`translate(${s.x} ${s.y})`}><path d="M-10 -50q-20 -40 -44 -44M16 -52q6 -40 30 -52" stroke="#4d7a22" strokeWidth={8} fill="none" strokeLinecap="round" /><circle cx={-54} cy={-94} r={11} fill="#ffb13c" /><circle cx={46} cy={-104} r={11} fill="#ffb13c" /><circle r={60} fill="#9ccf4e" /><circle cx={4} cy={-10} r={23} fill="#fff" stroke="#3a2a1c" strokeWidth={6} /><circle cx={50} cy={-10} r={20} fill="#fff" stroke="#3a2a1c" strokeWidth={6} /><circle cx={10} cy={-8} r={9} fill="#2b1c12" /><circle cx={54} cy={-8} r={8} fill="#2b1c12" /><path d="M10 26q16 14 34 0" stroke="#3a2a1c" strokeWidth={6} fill="none" strokeLinecap="round" /></g> : <Seg key={s.i} s={s} />)}</>;
  return (
    <AbsoluteFill style={{background: '#ead9bd'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="p" width="90" height="90" patternUnits="userSpaceOnUse"><rect width="90" height="90" fill="#ead9bd" /><path d="M0 20H90M0 52H90M0 76H60" stroke="#d6c09a" strokeWidth="3" /></pattern><linearGradient id="s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#000" stopOpacity="0.32" /><stop offset="0.2" stopColor="#fff" stopOpacity="0.18" /><stop offset="0.8" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.35" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#p)" /><path d="M0 120L420 60L400 420L0 470Z" fill="#f6ead2" opacity={0.7} /><path d="M1500 40L1920 90V520L1470 470Z" fill="#dcc49a" opacity={0.6} />
<rect y={880} width={W} height={200} fill="#6e4226" /><rect y={880} width={W} height={26} fill="#96603a" />{Array.from({length: 12}, (_, i) => <path key={i} d={`M0 ${922 + i * 13}Q900 ${914 + i * 14 + (i % 3) * 8} 1920 ${924 + i * 13}`} stroke="#4f2c17" strokeWidth={3} fill="none" opacity={0.6} />)}
<Worm f={false} />
{YR.map((d, n) => { const [c, f, h] = BK[n], x = X[n], tl = [0, 0, 0, 0][n]; return <g key={n} transform={`translate(${x} 880) rotate(${tl})`}><path d={`M12 0V${-h + 10}H252V0Z`} fill="#2b2014" opacity={0.3} transform="translate(8 4)" /><path d={`M0 0V${-h}q118 -18 236 0V0Z`} fill={c} /><path d={`M0 0V${-h}q118 -18 236 0V0Z`} fill="url(#s)" />{[40, 62, h - 70, h - 48].map((y) => <rect key={y} y={-y} width={236} height={y % 2 ? 8 : 12} fill={f} opacity={0.9} />)}<rect x={34} y={-h * 0.5 - 170} width={168} height={260} rx={8} fill={f} /><g transform={`translate(62 ${-h * 0.5 - 140}) scale(1.12 1.25)`}><path d={BF[d]} fillRule="evenodd" fill={c === '#d89a2b' ? '#ffe2a0' : c} /></g></g>; })}
<Worm f={true} />
{Array.from({length: 16}, (_, i) => { const u = md(i * 0.19 + t); return <path key={i} transform={`translate(${(i * 263) % 1920 + wave(u, 2, i * 0.3) * 30} ${u * 1180 - 50}) rotate(${u * 360 + i * 40})`} d="M-16 -11L14 -14L18 9L-12 13Z" fill={['#f6ead2', '#fff8ea', '#dcc49a'][i % 3]} />; })}
      </svg>
    </AbsoluteFill>
  );
};
