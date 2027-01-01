import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** menara biskut ul boov Mongolia: gula-gula bersinar, wap teh susu. */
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
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const TO = rnd(111, 30, 5), OR2 = 'M0 0C40 -40 90 -30 96 10C100 44 60 56 46 32C40 14 60 6 66 18M0 0C-40 -40 -90 -30 -96 10C-100 44 -60 56 -46 32C-40 14 -60 6 -66 18M0 0V46M0 0C16 -30 0 -60 0 -70C0 -60 -16 -30 0 0';

export const N0893BiscuitStack: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#1e4f8f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="b" s="#dca760 #b8783a" /><LG id="w" s="#1f5aa0 #123a6e" /><LG id="c" s="#fff6e2 #e6d3ae" /></defs><rect {...R(W, H)} fill="url(#w)" />
{rep(19, (i) => <g key={i}><path d={`M${i * 110 - 60} 0L${i * 110 + 440} 760M${i * 110 - 60} 760L${i * 110 + 440} 0`} stroke="#c9562e" strokeWidth={10} opacity={0.55} /></g>)}<path d="M0 0H1920V70H0Z" fill="#c9302a" />{rep(13, (i) => <g key={i} transform={`translate(${i * 160 + 10} 40) scale(0.36)`}><path d={OR2} stroke="#ffd25a" strokeWidth={15} fill="none" strokeLinecap="round" /></g>)}<path d="M0 70H1920V84H0Z" fill="#ffd25a" />
<path d="M0 760H1920V1080H0Z" fill="#b5402a" /><path d="M0 760H1920V792H0Z" fill="#ffd25a" />{rep(9, (i) => <g key={i} transform={`translate(${i * 236 + 20} 920)`}><path d={OR2} stroke="#ffd25a" strokeWidth={7} fill="none" strokeLinecap="round" transform="rotate(180)" /><path d="M118 -40L146 0L118 40L90 0Z" fill="#1f5aa0" stroke="#ffd25a" strokeWidth={5} /></g>)}
<Sh x={720} y={876} rx={430} ry={42} o={0.55} /><path d="M330 800H1110L1060 866H380Z" fill="#c9ced4" /><path d="M330 800H1110V814H330Z" fill="#f2f5f7" /><path d="M560 866H880L920 900H520Z" fill="#aab2ba" />
{[0, 1, 2, 3, 4].map((r) => { const y = 800 - r * 104, w = 330 - r * 50; return <g key={r}>{rep(r < 4 ? 3 : 2, (i) => { const cnt = r < 4 ? 3 : 2, bw = (w * 2) / cnt, x = 720 - w + bw * (i + 0.5) + (r % 2 ? 9 : -9), g = pulse(t, r * 0.12 + i * 0.05 + 0.1, 0.05); return <g key={i} transform={`translate(${x} ${y - 46}) rotate(${(r % 2 ? 1 : -1) * 1.4})`}><rect x={-bw / 2 - 12} y={-44} width={bw + 24} height={90} rx={44} fill="#7a4a1c" opacity={0.5} transform="translate(0 7)" /><rect x={-bw / 2 - 12} y={-44} width={bw + 24} height={88} rx={44} fill={mix('#d39a52', '#ffe2a8', g * 0.6)} /><rect x={-bw / 2 + 4} y={-30} width={bw - 8} height={58} rx={29} fill="none" stroke="#8f5520" strokeWidth={6} /><path d={OR2} transform={`scale(${Math.min(0.72, bw / 290)}) translate(0 -6)`} stroke="#8f5520" strokeWidth={9} fill="none" strokeLinecap="round" /><path d={`M${-bw / 2 + 24} -36H${bw / 2 - 24}`} stroke="#fff0cc" strokeWidth={5} strokeLinecap="round" opacity={0.7} /></g>; })}</g>; })}
<g transform="translate(720 266)">{TO.slice(0, 22).map((s, i) => { const x = (s[0] - 0.5) * 300, y = 10 - (1 - Math.abs(s[0] - 0.5) * 2) * 90 * s[1]; return <g key={i} transform={`translate(${x} ${y}) rotate(${s[2] * 180})`}>{i % 3 === 0 ? <rect x={-27} y={-19} width={54} height={38} rx={9} fill="#fffaf0" stroke="#d9c9a6" strokeWidth={3} /> : i % 3 === 1 ? <><path d="M-46 -13L-22 0L-46 13ZM46 -13L22 0L46 13Z" fill={lit(['#e8356a', '#2fa3d9', '#4fae5a', '#ffb52e'][i % 4], 0.3)} /><rect x={-25} y={-15} width={50} height={30} rx={13} fill={['#e8356a', '#2fa3d9', '#4fae5a', '#ffb52e'][i % 4]} /></> : <path d="M-34 8C-30 -20 30 -22 36 6C20 24 -20 24 -34 8Z" fill="#f6e6bd" stroke="#cdb482" strokeWidth={3} />}</g>; })}</g>
{[[260, 850, 0.9], [1290, 850, 1.1]].map(([x, y, s], k) => <g key={k} transform={`translate(${x} ${y}) scale(${s})`}><Sh x={0} y={38} rx={130} ry={17} o={0.5} />{rep(3, (i) => { const q = md(t + i / 3 + k * 0.2); return <path key={i} d={`M${-34 + i * 34} ${-90 - q * 170}c26 -34 -26 -64 ${8 * wave(t, 2, i * 0.3)} -106`} stroke="#fff" strokeWidth={17} fill="none" strokeLinecap="round" opacity={0.3 * Math.sin(Math.PI * q)} />; })}<path d="M-104 -72H104C100 -4 60 30 0 30S-100 -4 -104 -72Z" fill="url(#c)" /><path d="M-102 -52Q0 -20 102 -52L96 -26Q0 6 -96 -26Z" fill="#1f5aa0" /><ellipse cy={-72} rx={104} ry={22} fill="#fff8e8" /><ellipse cy={-70} rx={90} ry={16} fill="#e6c49a" /><ellipse cx={20} cy={-72} rx={22} ry={5} fill="#ffe27a" opacity={0.9} /><path d="M-44 28H44L54 42H-54Z" fill="#c9302a" /></g>)}
<g transform="translate(1620 840)"><Sh x={0} y={46} rx={170} ry={20} o={0.5} /><path d="M-90 40C-130 -60 -90 -150 -40 -190V-260H40V-190C90 -150 130 -60 90 40Z" fill="#c9ced4" stroke="#7d868e" strokeWidth={5} /><path d="M-98 -20C-60 0 60 0 98 -20L102 -60C60 -40 -60 -40 -102 -60Z" fill="#c9302a" /><path d="M-52 -264H52L36 -300H-36Z" fill="#ffd25a" stroke="#a8761a" strokeWidth={5} /><circle cy={-314} r={15} fill="#c9302a" /><path d="M92 -120C170 -150 180 -210 176 -250" stroke="#7d868e" strokeWidth={21} fill="none" strokeLinecap="round" /><path d="M-96 -130C-180 -150 -180 -30 -110 -20" stroke="#7d868e" strokeWidth={17} fill="none" /><path d="M-62 -130C-80 -80 -78 -40 -66 0" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.7} /></g>
      </svg>
    </AbsoluteFill>
  );
};
