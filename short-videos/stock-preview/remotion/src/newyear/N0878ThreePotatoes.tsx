import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** tiga kentang Peru di bawah kerusi: kentang bergolek keluar bergilir. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 pada a..a+u, tahan, 1 -> 0 pada b..b+v (fasa loop). */
const env = (t: number, a: number, u: number, b: number, v: number) => { const q = ((t % 1) + 1) % 1; return ss(a, a + u, q) * (1 - ss(b, b + v, q)); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const Sh: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.35, c = '#000'}) => {
  const id = 'sh' + Math.round(x * 7 + y * 13 + rx);
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const C = ['#c2185b', '#00897b', '#f9a825', '#5e35b1', '#e64a19', '#1e88e5', '#fff3e0', '#212121'];

export const N0878ThreePotatoes: React.FC = () => {
  const t = useT();
const pot = (k: number) => <><path d="M-96 10C-110 -46 -60 -92 0 -84C66 -94 116 -44 100 12C90 66 40 84 -4 76C-54 86 -86 58 -96 10Z" fill={k === 2 ? 'url(#n)' : 'url(#s)'} />{k === 1 && <path d="M-96 10C-110 -46 -60 -92 0 -84C18 -60 -12 -40 10 -14C26 10 -10 36 8 78C-54 86 -86 58 -96 10Z" fill="url(#n)" />}{rep(7, (i) => <ellipse key={i} cx={-60 + (i * 53) % 130} cy={-50 + (i * 37) % 100} rx={7} ry={4} fill={k === 2 || (k === 1 && i % 2) ? '#c9a24a' : '#5e3a1e'} opacity={0.75} transform={`rotate(${i * 40} ${-60 + (i * 53) % 130} ${-50 + (i * 37) % 100})`} />)}{k === 1 && <path d="M8 -84C44 -110 70 -70 40 -58C66 -40 40 -20 18 -26" stroke="#8a5a30" strokeWidth={9} fill="none" strokeLinecap="round" />}<path d="M-64 -34C-50 -58 -26 -66 -6 -66" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.35} /></>;
  return (
    <AbsoluteFill style={{background: '#e7b04a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><RG id="s" s="#c98f5a #93592e:0.6 #5e3518" cx={0.36} cy={0.3} r={0.85} /><RG id="n" s="#fff3b8 #f2d36a:0.6 #c99a2f" cx={0.36} cy={0.3} r={0.85} /></defs>
<rect {...R(W, H)} fill="#8c1d4a" />{rep(13, (r) => { const y = r * 62, h = [26, 62, 18, 62, 40, 62, 22, 62, 30, 62, 18, 62, 40][r], c = C[r % 8]; return <g key={r}><rect y={y} width={W} height={h} fill={c} />{h > 50 && rep(26, (i) => <path key={i} d={r % 4 === 1 ? 'M0 -24L30 0L0 24L-30 0ZM0 -11L13 0L0 11L-13 0Z' : 'M-36 20H-24V8H-12V-4H0V-16H12V-4H24V8H36V20Z'} fillRule="evenodd" fill={C[(r + 4) % 8]} transform={`translate(${i * 80 - 40 + (r % 4 === 1 ? 80 : -80) * md(t * 2)} ${y + 31})`} />)}{h < 30 && rep(50, (i) => <rect key={i} x={i * 40} y={y + h / 2 - 3} width={22} height={6} fill={C[(r + 3) % 8]} />)}</g>; })}
<path d="M0 760H1920V1080H0Z" fill="#c96f3a" />{rep(3 * 13, (i) => { const r = Math.floor(i / 13), k = 1 + r * 0.24, x = 960 + ((i % 13) - 6.5) * 170 * k, y = 760 + [0, 84, 192][r], h = [84, 108, 130][r]; return <path key={i} d={`M${x} ${y}h${170 * k}l${((i % 13) - 5.5) * 170 * 0.24} ${h}h${-170 * (k + 0.24)}z`} fill={(i + r) % 2 ? '#d98549' : '#b95f30'} stroke="#8f4322" strokeWidth={3} />; })}
<Sh x={560} y={990} rx={430} ry={42} o={0.5} /><g transform="translate(560 620)" strokeLinejoin="round"><path d="M-250 10L-282 380M250 10L282 380M-196 0L-206 320M196 0L206 320" stroke="#4a2614" strokeWidth={36} strokeLinecap="round" /><path d="M-264 190H264M-206 260H206" stroke="#6b3a1e" strokeWidth={18} /><path d="M-236 -20L-262 -540M236 -20L262 -540" stroke="#4a2614" strokeWidth={34} strokeLinecap="round" />{[-470, -340, -210].map((y, i) => <path key={y} d={`M${-258 + i * 6} ${y}Q0 ${y - 30} ${258 - i * 6} ${y}V${y + 56}Q0 ${y + 26} ${-258 + i * 6} ${y + 56}Z`} fill={['#e64a19', '#00897b', '#f9a825'][i]} stroke="#4a2614" strokeWidth={6} />)}<path d="M-284 -40H284L268 34H-268Z" fill="#c2185b" stroke="#4a2614" strokeWidth={7} />{rep(9, (i) => <path key={i} d="M0 -22L22 0L0 22L-22 0Z" fill={i % 2 ? '#f9a825' : '#fff3e0'} transform={`translate(${-232 + i * 58} -3)`} />)}{rep(28, (i) => <path key={i} d={`M${-264 + i * 19.6} 34l${3 * wave(t, 2, i * 0.07)} 34`} stroke={C[i % 6]} strokeWidth={9} strokeLinecap="round" />)}</g>
{[0, 1, 2].map((k) => { const a = env(t + 0.5, 0.03 + k * 0.12, 0.2, 0.84 + k * 0.03, 0.1), x = 560 + (500 + k * 300) * a + (k - 1) * 90 * (1 - a), y = 962 + (k % 2) * 22 * a, r = a * (700 + k * 160) * 0.9; return <g key={k}><Sh x={x} y={y + 80} rx={120} ry={16} o={0.45} /><g transform={`translate(${x} ${y}) rotate(${r})`}>{pot(k)}</g></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
