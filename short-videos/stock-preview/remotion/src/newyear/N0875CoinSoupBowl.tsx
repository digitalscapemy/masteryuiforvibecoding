import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** sup kuih beras Korea: hirisan berputar, wap naik. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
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
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const Q = rnd(52, 44, 6);

export const N0875CoinSoupBowl: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#3a1c14'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><RG id="t" s="#6b3524 #3f1d13 #26100a" r={0.8} /><RG id="c" s="#e6f0e2 #b4cdb8:0.78 #7d9f8a" /><RG id="s" s="#fffdf4 #f6efdc:0.7 #e0d3b4" /><RG id="r" s="#ffffff #f4f1ea:0.75 #d9d2c4" /></defs><rect {...R(W, H)} fill="url(#t)" />{rep(9, (i) => <path key={i} d={`M0 ${50 + i * 124}q480 ${24 - i * 6} 960 0t960 0`} stroke="#8a4a32" strokeWidth={3} fill="none" opacity={0.35} />)}
<Sh x={744} y={592} rx={560} ry={530} o={0.75} /><circle cx={720} cy={540} r={470} fill="#8fae98" /><circle cx={720} cy={534} r={466} fill="url(#c)" />{rep(24, (i) => <g key={i} transform={`translate(720 534) rotate(${i * 15})`}><path d="M0 -452C-14 -436 -14 -420 0 -408C14 -420 14 -436 0 -452Z" fill="#6f947e" opacity={0.6} /><path d="M-36 -430q18 -16 36 0" stroke="#6f947e" strokeWidth={4} fill="none" opacity={0.5} /></g>)}<circle cx={720} cy={534} r={396} fill="#6f947e" /><circle cx={720} cy={538} r={388} fill="url(#s)" />
{rep(6, (i) => <circle key={i} cx={720} cy={538} r={80 + 300 * md(t + i / 6)} fill="none" stroke="#fff" strokeWidth={4} opacity={0.5 * Math.sin(Math.PI * md(t + i / 6))} />)}
<g transform={`translate(720 538) rotate(${t * 360})`}>{Q.map((s, i) => { const d = 60 + Math.sqrt(i / 44) * 276, a = i * 2.4, rr = 40 + s[1] * 12; return <g key={i} transform={`translate(${Math.cos(a) * d} ${Math.sin(a) * d}) rotate(${s[2] * 360 + 20 * wave(t, 1, s[3])})`}><ellipse rx={rr} ry={rr * 0.72} fill="#b3a27e" opacity={0.45} transform="translate(5 8)" /><ellipse rx={rr} ry={rr * 0.72} fill="url(#r)" stroke="#d6cdb9" strokeWidth={2.5} /><ellipse cx={-rr * 0.3} cy={-rr * 0.26} rx={rr * 0.34} ry={rr * 0.15} fill="#fff" opacity={0.9} /></g>; })}
{rep(9, (i) => { const a = i * 0.7 + 0.3, d = 100 + (i * 67) % 190; return <g key={i} transform={`translate(${Math.cos(a) * d} ${Math.sin(a) * d}) rotate(${i * 71})`}><path d="M-46 -5H46V6H-46Z" fill={i % 3 === 0 ? '#f6c94a' : i % 3 === 1 ? '#26402c' : '#fff0c0'} stroke="#00000022" /></g>; })}{rep(16, (i) => { const a = i * 1.9, d = 40 + (i * 83) % 290; return <g key={`g${i}`} transform={`translate(${Math.cos(a) * d} ${Math.sin(a) * d})`}><circle r={12} fill="none" stroke="#5fa04c" strokeWidth={7} /></g>; })}</g>
<path d="M400 340C460 250 560 190 680 180" stroke="#fff" strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.35} />
<g transform="translate(1420 0)"><g transform="rotate(7 100 540)"><path d="M44 120H66L60 860H50Z" fill="#00000055" transform="translate(10 14)" /><path d="M44 120H66L60 860H50ZM104 120H126L120 860H110Z" fill="#c9a24a" /><path d="M44 120H52L53 860H50ZM104 120H112L113 860H110Z" fill="#f4dc98" /></g><g transform="rotate(7 260 540)"><path d="M250 420H270L266 900H254Z" fill="#c9a24a" /><ellipse cx={260} cy={330} rx={66} ry={100} fill="#00000044" transform="translate(10 14)" /><ellipse cx={260} cy={330} rx={66} ry={100} fill="#d9b35a" /><ellipse cx={260} cy={326} rx={52} ry={84} fill="#b98a34" /><path d="M224 290C228 262 244 250 262 248" stroke="#fff2c4" strokeWidth={8} fill="none" strokeLinecap="round" /></g></g>
{[0, 1, 2, 3, 4].map((i) => { const k = md(t + i / 5), x = 520 + i * 100; return <path key={i} d={`M${x} ${560 - k * 420}C${x + 50 * wave(t, 1, i * 0.2)} ${500 - k * 420} ${x - 60} ${450 - k * 420} ${x + 30 * wave(t, 1, i * 0.3)} ${370 - k * 420}`} stroke="#fff" strokeWidth={26} fill="none" strokeLinecap="round" opacity={0.15 * Math.sin(Math.PI * k)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
