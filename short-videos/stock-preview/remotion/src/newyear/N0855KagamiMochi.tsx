import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** mochi bertingkat dengan oren daidai: wap sejuk, hiasan kertas berayun. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const md = (a: number, b = 1) => ((a % b) + b) % b;
const Sh: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.35, c = '#000'}) => {
  const id = 'sh' + Math.round(x * 7 + y * 13 + rx);
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

export const N0855KagamiMochi: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#f3e7d6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="w" s="#f8efe2 #e3d0b6" /><RG id="m" s="#ffffff #f6f1e8:0.55 #d6cbb9" cx={0.4} cy={0.25} r={0.85} /><RG id="o" s="#ffd58a #ff9d2e:0.45 #d9690f" cx={0.38} cy={0.3} r={0.8} /><LG id="t" s="#e7c592 #b98a52" /><LG id="b" s="#8a5a30 #5b3718" /></defs>
<rect {...R(W, H)} fill="url(#w)" /><g stroke="#cdb692" strokeWidth={9} opacity={0.8}>{rep(7, (i) => <path key={i} d={`M${1120 + i * 130} 0V760`} />)}{rep(5, (i) => <path key={i} d={`M1120 ${60 + i * 170}H1920`} />)}</g><rect x={1120} y={0} width={800} height={760} fill="#fffaf0" opacity={0.42 + 0.08 * wave(t, 1)} />
<g opacity={0.2} transform={`translate(${14 * wave(t, 1)} 0)`}>{rep(12, (i) => <ellipse key={i} cx={1280 + (i * 97) % 560} cy={150 + (i * 131) % 460} rx={60} ry={9} fill="#5f7a50" transform={`rotate(${-30 + (i * 23) % 60} ${1280 + (i * 97) % 560} ${150 + (i * 131) % 460})`} />)}</g>
<rect y={800} width={W} height={280} fill="url(#b)" /><path d="M0 800H1920V820H0Z" fill="#a8733f" />{rep(5, (i) => <path key={i} d={`M0 ${850 + i * 50}q480 ${12 - i * 4} 960 0t960 0`} stroke="#4a2c12" strokeWidth={3} fill="none" opacity={0.6} />)}
<Sh x={720} y={936} rx={500} ry={46} o={0.55} /><path d="M420 760H1020L980 920H460Z" fill="url(#t)" /><path d="M540 800a30 30 0 0 1 60 0v50h-60zM690 800a30 30 0 0 1 60 0v50h-60zM840 800a30 30 0 0 1 60 0v50h-60z" fill="#6b4220" /><path d="M330 716H1110L1070 766H370Z" fill="url(#t)" /><path d="M330 716H1110V728H330Z" fill="#f6dcb0" />
<path d="M430 718L720 690L1010 718L930 800L870 740L720 830L570 740L510 800Z" fill="#fff" stroke="#d9cdb8" strokeWidth={3} /><path d="M446 719L720 698L994 719L926 780L872 728L720 812L568 728L514 780Z" fill="none" stroke="#d2352b" strokeWidth={7} />
{[-1, 1].map((s) => <g key={s} transform={`translate(720 640) scale(${s} 1) rotate(${3 * wave(t, 1, s * 0.12)})`}><path d="M180 40C300 30 380 -10 420 -80C350 -60 260 -40 190 10Z" fill="#3f8a4f" /><path d="M200 24C290 14 360 -20 410 -72" stroke="#a5d48a" strokeWidth={4} fill="none" /><path d="M180 50C290 70 380 60 440 20C360 20 270 20 190 30Z" fill="#2f7440" /></g>)}
<path d="M420 640C420 560 560 536 720 536S1020 560 1020 640C1020 700 900 722 720 722S420 700 420 640Z" fill="url(#m)" /><path d="M500 500C500 436 600 412 720 412S940 436 940 500C940 552 850 572 720 572S500 552 500 500Z" fill="url(#m)" /><path d="M520 548C600 590 840 590 920 548C860 600 580 600 520 548Z" fill="#b8a98f" opacity={0.5} />
<g transform={`translate(720 ${346 + 3 * wave(t, 2)}) rotate(${4 * wave(t, 1)})`}><circle r={92} fill="url(#o)" />{rep(24, (i) => <circle key={i} cx={Math.cos(i * 2.4) * 15 * Math.sqrt(i)} cy={Math.sin(i * 2.4) * 15 * Math.sqrt(i) + 8} r={2.8} fill="#c8600c" opacity={0.5} />)}<path d="M0 -88C-6 -104 4 -116 10 -124" stroke="#5f4a22" strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M6 -106C40 -160 110 -160 140 -124C100 -96 50 -92 6 -106Z" fill="#3f8a4f" /><path d="M14 -108C56 -130 96 -134 132 -124" stroke="#a5d48a" strokeWidth={4} fill="none" /><ellipse cx={-34} cy={-38} rx={22} ry={13} fill="#fff" opacity={0.6} transform="rotate(-36 -34 -38)" /></g>
{[-1, 1].map((s) => <g key={s} transform={`translate(${720 + s * 330} 716) rotate(${s * 4 * wave(t, 1, 0.2)})`}>{rep(4, (i) => <path key={i} d={`M0 ${i * 52}L30 ${i * 52 + 8}L${6} ${i * 52 + 60}L-24 ${i * 52 + 50}Z`} fill={i % 2 ? '#fff' : '#f3ece0'} stroke="#d9cdb8" strokeWidth={2.5} transform={`translate(${(i % 2 ? 18 : 0) + i * 2.5 * wave(t, 2, i * 0.1)} 0)`} />)}</g>)}
{rep(5, (i) => { const k = md(t + i / 5); return <circle key={i} cx={1200 + i * 130 + 30 * wave(t, 2, i * 0.3)} cy={700 - k * 560} r={3 + (i % 3)} fill="#fff" opacity={0.8 * Math.sin(Math.PI * k)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
