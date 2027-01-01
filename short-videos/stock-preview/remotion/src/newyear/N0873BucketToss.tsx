import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** air dibuang dari tingkap Puerto Rico: baldi jongket, air melengkung. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 pada a..a+u, tahan, 1 -> 0 pada b..b+v (fasa loop). */
const env = (t: number, a: number, u: number, b: number, v: number) => { const q = ((t % 1) + 1) % 1; return ss(a, a + u, q) * (1 - ss(b, b + v, q)); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };

export const N0873BucketToss: React.FC = () => {
  const t = useT();
const u = md(t + 0.12), tip = env(u, 0.1, 0.08, 0.5, 0.12), w0 = ss(0.14, 0.24, u), w1 = ss(0.46, 0.6, u);
const Win = ({x, y, c, lit: on}: {x: number; y: number; c: string; lit: number}) => <g transform={`translate(${x} ${y})`}><rect x={-84} y={-150} width={168} height={300} fill="#fff2dc" /><rect x={-68} y={-134} width={136} height={268} fill={on ? '#ffd27a' : '#22305a'} />{on > 0 && <rect x={-68} y={-134} width={136} height={268} fill="#ffb347" opacity={0.25 + 0.1 * wave(t, 3, x / 900)} />}<path d="M0 -134V134M-68 -20H68" stroke="#fff2dc" strokeWidth={9} />{[-1, 1].map((s) => <g key={s} transform={`translate(${s * 126} 0)`}><rect x={-40} y={-140} width={80} height={280} fill={c} />{rep(11, (i) => <path key={i} d={`M-30 ${-122 + i * 24}H30`} stroke={lit(c, -0.28)} strokeWidth={7} />)}</g>)}<path d="M-100 150H100V168H-100Z" fill="#fff2dc" /></g>;
  return (
    <AbsoluteFill style={{background: '#13224a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#0e1a3e #2b3a78 #6a4a86" /><LG id="a" s="#ff8a72 #e0604f" a={20} /><LG id="w" s="#d9f4ff #7cc8ee@0.85 #4fa3dc@0.7" /></defs><rect {...R(W, H)} fill="url(#s)" />{rnd(3, 80).map((s, i) => <circle key={i} cx={900 + s[0] * 1020} cy={s[1] * 600} r={1 + s[2] * 2} fill="#fff" opacity={0.3 + 0.6 * pulse(t, s[3], 0.1)} />)}<path d="M1660 116A74 74 0 1 1 1600 234A66 66 0 0 0 1660 116Z" fill="#fff6d8" />
<g fill="#16224e"><path d="M1180 1080V760H1330V700H1480V780H1620V720H1770V800H1920V1080Z" /></g>{rep(14, (i) => <rect key={i} x={1210 + (i * 101) % 680} y={820 + (i * 47) % 190} width={24} height={34} fill="#ffcf6a" opacity={0.5 + 0.4 * wave(t, 1, i * 0.2)} />)}
<g transform="translate(1540 1080)"><path d="M-18 0C-30 -160 10 -300 -10 -430L16 -432C40 -290 6 -160 22 0Z" fill="#0d1634" />{[-160, -130, -95, -60, -25, 10, 190].map((r, i) => <path key={i} d="M0 0C70 -60 170 -50 240 30C160 0 80 0 0 20Z" transform={`translate(4 -430) rotate(${r + 4 * wave(t, 1, i * 0.1)})`} fill="#0d1634" />)}</g>
<path d="M0 0H900V1080H0Z" fill="url(#a)" /><path d="M900 0H930V1080H900Z" fill="#b8463c" /><path d="M0 560H930V590H0Z" fill="#fff2dc" /><path d="M0 30H944V64H0Z" fill="#fff2dc" /><path d="M0 0H950V34H0Z" fill="#a83d34" />
<Win x={230} y={280} c="#2fa39b" lit={1} /><Win x={230} y={830} c="#2fa39b" lit={0} /><Win x={650} y={830} c="#2fa39b" lit={1} />
<g transform="translate(650 280)"><rect x={-84} y={-150} width={168} height={300} fill="#fff2dc" /><rect x={-68} y={-134} width={136} height={268} fill="#ffd27a" /><path d="M-68 -134C-40 -60 -60 40 -68 134ZM68 -134C40 -60 60 40 68 134Z" fill="#fff" opacity={0.8} />{[-1, 1].map((s) => <g key={s} transform={`translate(${s * 126} 0)`}><rect x={-40} y={-140} width={80} height={280} fill="#2fa39b" />{rep(11, (i) => <path key={i} d={`M-30 ${-122 + i * 24}H30`} stroke="#1f7a74" strokeWidth={7} />)}</g>)}<path d="M-110 150H110V172H-110Z" fill="#fff2dc" /></g>
{u > 0.12 && u < 0.86 && (() => { const P = (v: number, o: number) => { const x = 760 + o * 0.3 + 620 * v, y = 372 + o * 0.5 - 130 * v + 880 * v * v; return [x, y]; }; const a = w1 * 1.15, b = w0 * 1.15, N = 26, top = rep(N, (i) => P(a + ((b - a) * i) / (N - 1), -24 - 26 * Math.sin(i * 0.9 + t * 60))), bot = rep(N, (i) => P(a + ((b - a) * (N - 1 - i)) / (N - 1), 34 + 30 * Math.sin(i * 1.1 - t * 50))); return b > a && <><path d={'M' + [...top, ...bot].map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z'} fill="url(#w)" stroke="#eafaff" strokeWidth={5} strokeLinejoin="round" />{rep(22, (i) => { const v = a + (b - a) * md(i * 0.37 + t * 3), p = P(v, -70 + (i * 41) % 150); return <ellipse key={i} cx={p[0]} cy={p[1]} rx={5 + (i % 4) * 3} ry={7 + (i % 4) * 4} fill="#d9f4ff" />; })}</>; })()}
{u > 0.25 && u < 0.72 && rep(14, (i) => { const k = md(t * 6 + i / 14), x = 1390 + (i - 7) * 34 * (0.3 + k); return <circle key={i} cx={x} cy={1070 - 150 * Math.sin(Math.PI * k) * (0.5 + (i % 3) * 0.3)} r={6 + (i % 3) * 3} fill="#cfefff" opacity={ss(0.27, 0.34, u) * (1 - ss(0.62, 0.72, u))} />; })}
<g transform={`translate(742 ${404 - 20 * tip}) rotate(${tip * 104})`}><path d="M-62 -96H62L46 20H-46Z" fill="#9fb0bc" stroke="#55636e" strokeWidth={6} /><path d="M-62 -96H-20L-14 20H-46Z" fill="#dbe5ea" /><ellipse cy={-96} rx={62} ry={15} fill={tip > 0.5 ? '#55636e' : '#7cc8ee'} stroke="#55636e" strokeWidth={6} /><path d="M-60 -92C-50 -170 50 -170 60 -92" stroke="#55636e" strokeWidth={7} fill="none" /></g>
      </svg>
    </AbsoluteFill>
  );
};
