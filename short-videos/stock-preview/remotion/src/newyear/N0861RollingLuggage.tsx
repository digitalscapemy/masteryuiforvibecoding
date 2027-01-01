import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** bagasi kosong mengelilingi blok rumah kolonial: bagasi bergolek, batu jalan. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const md = (a: number, b = 1) => ((a % b) + b) % b;
const Sh: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.35, c = '#000'}) => {
  const id = 'sh' + Math.round(x * 7 + y * 13 + rx);
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const HS = [['#f2a33a', '#1f7a8c', '#fff3d6'], ['#2f9c95', '#f6d36a', '#fff3d6'], ['#e2654a', '#2b4f7a', '#ffe7c2'], ['#f6efe0', '#c9432f', '#7fb3c8'], ['#5a8fc0', '#f2b632', '#fff3d6'], ['#d97fa0', '#2f6f5a', '#fff3d6']];

export const N0861RollingLuggage: React.FC = () => {
  const t = useT();
const P = 2160, off = md(t) * P;
const House = ({i}: {i: number}) => { const [a, b, c] = HS[i % 6], h = [520, 460, 560, 480, 540, 450][i % 6]; return <g><rect y={-h} width={356} height={h} fill={a} /><path d={`M-14 ${-h}H370L352 ${-h - 46}H4Z`} fill="#b5532f" />{rep(18, (q) => <path key={q} d={`M${q * 21 + 2} ${-h}a10 10 0 0 1 20 0`} fill="#8f3f22" />)}<path d={`M0 -60H356V0H0Z`} fill={lit(a, -0.25)} /><path d="M40 0V-196A42 42 0 0 1 124 -196V0Z" fill={b} stroke={c} strokeWidth={10} /><path d="M82 -236V0M56 -150H74M90 -150H108" stroke={lit(b, -0.35)} strokeWidth={5} /><rect x={188} y={-220} width={116} height={130} fill="#3a2c2a" stroke={c} strokeWidth={10} />{rep(5, (q) => <path key={q} d={`M${208 + q * 19} -216V-94`} stroke={b} strokeWidth={6} />)}
<path d={`M30 ${-h + 190}H326V${-h + 204}H30Z`} fill={lit(b, -0.2)} />{rep(20, (q) => <path key={q} d={`M${38 + q * 15} ${-h + 204 - 14}V${-h + 128}`} stroke={b} strokeWidth={5} />)}<path d={`M30 ${-h + 128}H326`} stroke={b} strokeWidth={9} />{[70, 212].map((x) => <g key={x}><rect x={x} y={-h + 50} width={74} height={140} fill="#3a2c2a" stroke={c} strokeWidth={8} /><path d={`M${x - 30} ${-h + 50}h26v140h-26zM${x + 78} ${-h + 50}h26v140h-26z`} fill={b} /></g>)}{rep(9, (q) => <g key={q}><circle cx={46 + q * 34} cy={-h + 128 + (q % 2) * 9} r={12} fill={q % 2 ? '#4f9a54' : '#3b7d46'} /><circle cx={50 + q * 34} cy={-h + 122 + (q % 2) * 12} r={7} fill={['#ff5f7a', '#ffd24a', '#fff'][q % 3]} /></g>)}</g>; };
const bag = (c: string, c2: string, w: number, h: number, k: number) => <g transform={`translate(0 ${-Math.abs(6 * wave(t, 12, k))}) rotate(${-5 + 2.4 * wave(t, 12, k)})`}><path d={`M${-w * 0.28} ${-h}V${-h - 92}H${w * 0.28}V${-h}`} stroke="#5b5f66" strokeWidth={9} fill="none" /><rect x={-w * 0.34} y={-h - 104} width={w * 0.68} height={19} rx={9} fill="#2b2b30" /><rect x={-w / 2} y={-h} width={w} height={h - 18} rx={22} fill={c} />{rep(4, (q) => <rect key={q} x={-w / 2 + 18 + q * ((w - 36) / 4) + 5} y={-h + 20} width={(w - 36) / 4 - 10} height={h - 58} rx={9} fill={lit(c, 0.13)} />)}<rect x={-w / 2} y={-h + h * 0.4} width={w} height={17} fill={c2} /><g transform={`translate(${w * 0.3} ${-h + 6}) rotate(${16 * wave(t, 6, k)})`}><path d="M0 0V30" stroke="#fff" strokeWidth={5} /><path d="M-15 30H15L19 76H-19Z" fill={c2} /></g></g>;
  return (
    <AbsoluteFill style={{background: '#ffd98f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#ff9f6b #ffc98a #ffe9b8" /></defs><rect {...R(W, H)} fill="url(#s)" /><circle cx={1500} cy={210} r={100} fill="#fff6d8" opacity={0.9} /><path d="M0 560L260 380L460 480L760 330L1040 500L1330 360L1600 490L1920 390V800H0Z" fill="#a9788f" opacity={0.6} />
{[0, 1, 2].map((i) => <path key={i} d="M0 0c-10 -30 30 -44 50 -24c20 -34 80 -30 88 4c30 -6 46 20 24 32H10Z" fill="#fff" opacity={0.75} transform={`translate(${md(i * 720 - off, 2160) - 160} ${90 + i * 76}) scale(1.4)`} />)}
{rep(12, (i) => <g key={i} transform={`translate(${i * 360 - off} 800)`}><House i={i} /></g>)}
<rect y={800} width={W} height={34} fill="#cdb79a" /><rect y={834} width={W} height={246} fill="#8f7d72" />{rep(5, (r) => rep(28, (i) => <ellipse key={`${r}-${i}`} cx={md(i * 80 + (r % 2) * 40 - off, 2240) - 100} cy={858 + r * 50} rx={35} ry={19} fill={(i + r) % 3 ? '#a3918a' : '#b4a299'} />))}
{[[420, 0, '#e8453c', '#ffd24a', 176, 250], [690, 0.3, '#2b7fc4', '#fff3d6', 150, 200], [920, 0.6, '#f2b632', '#e8453c', 196, 276], [1180, 0.1, '#3f9a6a', '#fff3d6', 140, 180]].map(([x, k, c, c2, w, h], i) => { const X = (x as number) + 24 * wave(t, 1, k as number); return <g key={i} transform={`translate(${X} ${985 - (i % 2) * 24})`}><Sh x={4} y={4} rx={(w as number) * 0.66} ry={17} o={0.5} />{bag(c as string, c2 as string, w as number, h as number, k as number)}{[-1, 1].map((s) => <g key={s} transform={`translate(${s * (w as number) * 0.34} -10) rotate(${md(t) * 360 * 12})`}><circle r={17} fill="#26262b" /><circle r={7} fill="#b9bcc2" /><path d="M0 -15V15" stroke="#6b6f76" strokeWidth={4} /></g>)}{rep(3, (q) => <path key={q} d={`M${-(w as number) * 0.5 - 30 - q * 26} ${-20 - q * 46}h${-30 - q * 12}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.3 + 0.5 * pulse(t * 6, q / 3 + (k as number), 0.2)} />)}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
