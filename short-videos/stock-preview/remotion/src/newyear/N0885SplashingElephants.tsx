import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** gajah menyembur air Songkran: belalai memancut lengkung air. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 pada a..a+u, tahan, 1 -> 0 pada b..b+v (fasa loop). */
const env = (t: number, a: number, u: number, b: number, v: number) => { const q = ((t % 1) + 1) % 1; return ss(a, a + u, q) * (1 - ss(b, b + v, q)); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

export const N0885SplashingElephants: React.FC = () => {
  const t = useT();
const El = ({p, c}: {p: number; c: string[]}) => { const u = md(t * 2 + p), up = env(u, 0.12, 0.16, 0.62, 0.2), a = -up * 62; return <g>{u > 0.24 && u < 0.86 && rep(26, (i) => { const k = md(t * 8 + i / 26), e = ss(0.24, 0.32, u) * (1 - ss(0.7, 0.84, u)), x = 262 + k * (330 + (i % 5) * 50), y = -330 - Math.sin(k * Math.PI * 0.92) * (190 + (i % 4) * 46) + k * k * 560; return <path key={i} d="M0 -15C9 -3 11 5 0 12C-11 5 -9 -3 0 -15Z" fill={i % 3 ? '#5cc7ee' : '#fff'} transform={`translate(${x} ${y}) rotate(${k * 150 + 40}) scale(${0.7 + (i % 4) * 0.28})`} opacity={e} />; })}
<g transform={`rotate(${3 * wave(t, 2, p)} -200 -140)`}><path d="M-206 -150C-250 -130 -256 -70 -240 -30" stroke={c[1]} strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M-246 -36l-12 26l22 -4z" fill={c[1]} /></g>
{[-150, -70, 40, 104].map((x, i) => <g key={i}><path d={`M${x - 36} -90V-6Q${x} 8 ${x + 36} -6V-90Z`} fill={i % 2 ? c[1] : c[0]} />{[-20, 0, 20].map((q) => <path key={q} d={`M${x + q - 7} -6a7 9 0 0 1 14 0z`} fill="#fff3d6" />)}</g>)}
<path d="M-216 -150C-216 -270 -110 -310 0 -306C110 -302 170 -240 160 -130C150 -70 80 -56 -30 -56S-216 -60 -216 -150Z" fill={c[0]} />
<path d="M-150 -300C-90 -326 30 -326 84 -296L100 -110C40 -86 -110 -86 -166 -110Z" fill="#c2185b" /><path d="M-150 -300C-90 -326 30 -326 84 -296L87 -268C30 -296 -90 -296 -153 -270ZM-166 -110L-163 -136C-110 -112 40 -112 98 -136L100 -110C40 -86 -110 -86 -166 -110Z" fill="#ffd54a" />{rep(5, (i) => <path key={i} d="M0 -26L20 0L0 26L-20 0Z" transform={`translate(${-128 + i * 48} ${-202 - (i === 0 || i === 4 ? -6 : 0)})`} fill={i % 2 ? '#ffd54a' : '#2fb8a8'} />)}{rep(9, (i) => <path key={i} d={`M${-156 + i * 30} -96v22`} stroke="#ffd54a" strokeWidth={8} strokeLinecap="round" />)}
<g transform={`rotate(${-6 * up} 130 -230)`}><path d="M96 -300C130 -360 236 -360 262 -290C280 -236 250 -180 196 -174C140 -168 90 -220 96 -300Z" fill={c[0]} /><g transform={`rotate(${a} 236 -236)`}><path d="M214 -290C262 -290 276 -240 276 -180C276 -120 264 -80 290 -60C306 -50 316 -66 310 -84L334 -84C340 -40 306 -18 276 -30C234 -46 232 -110 232 -170C228 -196 214 -200 204 -206Z" fill={c[0]} />{rep(5, (i) => <path key={i} d={`M${238 + (i > 2 ? 2 : 0)} ${-196 + i * 28}h32`} stroke={c[1]} strokeWidth={5} />)}</g><path d="M206 -196C226 -170 256 -168 276 -182C260 -200 236 -206 220 -212Z" fill="#fffdf2" />
<path d="M108 -310C60 -350 20 -300 30 -230C38 -180 90 -176 124 -220C138 -250 130 -290 108 -310Z" fill={c[1]} transform={`rotate(${9 * wave(t, 4, p)} 120 -270)`} /><path d="M104 -292C70 -316 46 -280 52 -234C60 -200 90 -202 112 -232Z" fill="#ffb3c7" transform={`rotate(${9 * wave(t, 4, p)} 120 -270)`} /><circle cx={190} cy={-272} r={11} fill="#3a2436" /><circle cx={194} cy={-276} r={4} fill="#fff" /><circle cx={166} cy={-236} r={15} fill="#ff9ab5" opacity={0.7} /><path d="M120 -338C150 -366 210 -366 240 -336L226 -318C200 -336 160 -336 134 -318Z" fill="#c2185b" /><path d="M180 -352L196 -326L180 -300L164 -326Z" fill="#ffd54a" />{rep(6, (i) => <circle key={i} cx={128 + i * 21} cy={-322 - Math.sin((i / 5) * Math.PI) * 15} r={7} fill="#ffd54a" />)}</g></g>; };
  return (
    <AbsoluteFill style={{background: '#ffcf5a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#ffe38a #ffb84a" /></defs><rect {...R(W, H)} fill="url(#s)" /><circle cx={960} cy={480} r={330} fill="#fff1b8" opacity={0.8} />
{[[360, 1], [1560, 1], [960, 1.35]].map(([x, s], i) => <g key={i} transform={`translate(${x} 800) scale(${s})`} fill={i === 2 ? '#e8952a' : '#f0a63a'}><path d="M-200 0H200V-40H-200ZM-170 -40V-160H170V-40Z" /><path d="M-230 -160C-150 -180 -110 -240 -90 -300H90C110 -240 150 -180 230 -160Z" /><path d="M-130 -290C-80 -310 -50 -360 -36 -410H36C50 -360 80 -310 130 -290Z" /><path d="M-16 -404L0 -560L16 -404Z" />{[-110, 0, 110].map((q) => <path key={q} d={`M${q - 26} -40V-110a26 26 0 0 1 52 0V-40Z`} fill="#ffd98a" />)}<path d="M-230 -160c-16 -2 -26 -16 -20 -32M230 -160c16 -2 26 -16 20 -32M-130 -290c-14 -4 -20 -16 -14 -28M130 -290c14 -4 20 -16 14 -28" stroke={i === 2 ? '#e8952a' : '#f0a63a'} strokeWidth={9} fill="none" /></g>)}
<path d="M0 800H1920V1080H0Z" fill="#2fb8a8" /><path d={'M0 1080V850' + rep(25, (i) => `L${i * 80} ${(850 + 9 * Math.sin(TAU * (i / 6 + t * 2))).toFixed(1)}`).join('') + 'V1080Z'} fill="#1f9a9a" />{rep(20, (i) => <ellipse key={i} cx={(i * 197) % 1920} cy={890 + (i * 53) % 160} rx={(40 + (i % 4) * 22) * (1 + 0.2 * wave(t, 2, i * 0.1))} ry={7} fill="#8fe6dc" opacity={0.6} />)}
<g transform="translate(560 985) scale(1.12)"><El p={0} c={['#8fa8c9', '#6b86ab']} /></g><g transform="translate(1390 985) scale(-1.12 1.12)"><El p={0.5} c={['#c9a8d6', '#a482b8']} /></g>
{rep(11, (i) => <g key={i} transform={`translate(${i * 190 + 10} ${1040 + 6 * wave(t, 2, i * 0.13)})`}>{rep(6, (q) => <ellipse key={q} cy={-20} rx={10} ry={22} transform={`rotate(${q * 60})`} fill={i % 2 ? '#fff' : '#ff8fb8'} />)}<circle r={9} fill="#ffd54a" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
