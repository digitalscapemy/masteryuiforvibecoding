import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** lampu isyarat hijau bersama 2028 pada jam digital jalan: merah kuning hijau, digit menyala. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const Gw: React.FC<{x: number; y: number; r: number; c: string; o?: number}> = ({x, y, r, c, o = 0.6}) => {
  const id = "g" + React.useId().replace(/\W/g, "");
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.4" stopColor={c} stopOpacity={o * 0.35} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const F: Record<string, string[]> = {2: ['11111', '00001', '00001', '11111', '10000', '10000', '11111'], 0: ['11111', '10001', '10001', '10001', '10001', '10001', '11111'], 8: ['11111', '10001', '10001', '11111', '10001', '10001', '11111']};

export const N0850GreenLightYear: React.FC = () => {
  const t = useT();
const k = md(t + 0.5), on = (i: number) => i === 2 ? ss(0.33, 0.37, k) * (1 - ss(0.95, 0.99, k)) : i === 1 ? ss(0.22, 0.25, k) * (1 - ss(0.32, 0.35, k)) : 1 - ss(0.22, 0.25, k) + ss(0.96, 1, k), G = on(2), go = ss(0.36, 0.5, k) * (1 - ss(0.88, 0.97, k));
  return (
    <AbsoluteFill style={{background: '#2a1f4a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#1b1440 #4a2f6b:0.45 #b8607a:0.8 #f2a07a" u={[0, 0, 0, 720]} /><LG id="p" s="#4a4560 #1c1830" a={0} /><LG id="r" s="#2b2440 #120e20" /></defs><rect {...R(W, H)} fill="url(#s)" />{rnd(8, 60).map((s, i) => <circle key={i} cx={s[0] * W} cy={s[1] * 330} r={1.2 + s[2] * 2} fill="#fff" opacity={0.2 + 0.7 * pulse(t, s[3], 0.1)} />)}
<g fill="#35234f">{rep(18, (i) => <rect key={i} x={i * 112 - 20} y={440 + (i * 97) % 190} width={104} height={360} />)}</g>{rep(90, (i) => <rect key={i} x={(i * 112) % 2016 - 6 + (i % 4) * 22} y={650 - (i * 41) % 130 + (i % 3) * 20} width={11} height={15} fill={i % 3 ? '#ffc98a' : '#ff9ab0'} opacity={0.25 + 0.6 * pulse(t, i * 0.137, 0.2)} />)}
<path d="M0 740H1920V1080H0Z" fill="url(#r)" /><path d="M0 740H1920V750H0Z" fill="#6b4a7a" opacity={0.6} /><path d="M1340 744L1380 744L1760 1080H1180Z" fill="#fff" opacity={0.03} />{rep(7, (i) => { const z = (i + md(t * 2)) / 7, y = 746 + z * z * 340; return <path key={i} d={`M${1358 - z * z * 20} ${y}h${5 + z * z * 40}l${z * 6} ${4 + z * z * 46}h${-5 - z * z * 50}z`} fill="#ffd9a6" opacity={0.75} />; })}
{rep(9, (i) => { const q = (i + md(t * 2)) / 9, e = q * q * q; return <g key={i} opacity={ss(0, 0.2, q) * (1 - ss(0.86, 1, q))}><circle cx={1330 - e * 900} cy={752 + e * 240} r={3 + e * 22} fill="#fff0c9" /><circle cx={1290 - e * 900} cy={752 + e * 240} r={3 + e * 22} fill="#fff0c9" /></g>; })}
<ellipse cx={520} cy={980} rx={480} ry={70} fill={mix('#ff4a4a', '#3dff9a', G)} opacity={0.22} />
<path d="M500 1080V150H540V1080Z" fill="url(#p)" /><path d="M470 1040H570V1080H470Z" fill="#1c1830" /><path d="M540 196H1690V224H540Z" fill="url(#p)" />
<g transform="translate(520 470)"><rect x={-150} y={-330} width={300} height={690} rx={60} fill="#0d0a1a" transform="translate(13 16)" opacity={0.6} /><rect x={-150} y={-330} width={300} height={690} rx={60} fill="#1f1a33" stroke="#5a5080" strokeWidth={8} />{['#ff3b3b', '#ffb52e', '#2bff8f'].map((c, i) => { const o = Math.min(1, on(i)), y = -210 + i * 212; return <g key={i}><Gw x={0} y={y} r={300} c={c} o={0.75 * o} /><circle cy={y} r={92} fill="#0d0a1a" /><circle cy={y} r={82} fill={mix(['#3a1418', '#3a2c12', '#0f3524'][i], c, o)} />{rep(19, (q) => { const a = q * 2.4, r = 17 * Math.sqrt(q); return <circle key={q} cx={Math.cos(a) * r} cy={y + Math.sin(a) * r} r={6.5} fill="#fff" opacity={0.1 + 0.4 * o} />; })}<path d={`M-104 ${y + 6}C-112 ${y - 124} 112 ${y - 124} 104 ${y + 6}C90 ${y - 84} -90 ${y - 84} -104 ${y + 6}Z`} fill="#2f2850" /></g>; })}</g>
<g transform="translate(1250 210)"><path d="M-300 14V60M300 14V60" stroke="#4a4560" strokeWidth={15} /><rect x={-400} y={56} width={800} height={330} rx={34} fill="#0d0a1a" stroke="#5a5080" strokeWidth={9} /><Gw x={0} y={220} r={560} c="#2bff8f" o={0.3 * G} />{['2', '0', '2', '8'].map((d, n) => F[d].map((row, y) => [...row].map((v, x) => <circle key={`${n}-${y}-${x}`} cx={-345 + n * 184 + x * 34} cy={118 + y * 34} r={13} fill={v === '1' ? mix('#ff5a4a', '#7dffbd', G) : '#1f1a33'} opacity={v === '1' ? 0.86 + 0.14 * wave(t, 6, (x + y) * 0.05) : 0.8} />)))}</g>
<g transform="translate(1250 690)">{[0, 1, 2].map((i) => <path key={i} d="M-34 -36L8 0L-34 36L-10 36L34 0L-10 -36Z" transform={`translate(${-90 + i * 90} 0)`} fill="#7dffbd" opacity={go * (0.25 + 0.75 * Math.max(0, wave(t, 5, -i * 0.16)))} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
