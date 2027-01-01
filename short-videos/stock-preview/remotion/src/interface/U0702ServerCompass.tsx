import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type N = number;
const cl = (x: N, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const es = (x: N) => { const k = cl(x); return k * k * (3 - 2 * k); };
const md = (x: N, m = 1) => ((x % m) + m) % m;
const lp = (a: N, b: N, k: N) => a + (b - a) * k;
const ra = <T,>(n: N, f: (i: N) => T) => Array.from({length: n}, (_, i) => f(i));
/** 0..1 licin antara fasa a dan b; hold = naik a-b, turun c-d. */
const seg = (t: N, a: N, b: N) => es((t - a) / (b - a));
const hold = (t: N, a: N, b: N, c: N, d: N) => seg(t, a, b) - seg(t, c, d);
const mx = (a: string, b: string, k: N) => { const p = (s: string, i: N) => parseInt(s.length < 6 ? s[i + 1] + s[i + 1] : s.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
const pg = (p: N[][], close = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (close ? 'Z' : '');
const Sv: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const LG: React.FC<{id: string; c: string[]; h?: boolean; o?: N[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string; a?: N; m?: string}> = ({id, c, a = 1, m}) => <radialGradient id={id}><stop offset="0" stopColor={m ?? c} stopOpacity={a} /><stop offset=".45" stopColor={c} stopOpacity={a * 0.4} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>;

/** Tekstur bintik pegun, dilukis sekali. */
const Gr: React.FC<{a?: N; n?: N; c?: string[]; s?: N}> = ({a = 0.07, n = 26000, c = ['#000', '#fff'], s = 1.6}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const g = ref.current!.getContext('2d')!, r = mulberry32(9); g.clearRect(0, 0, W, H); for (let i = 0; i < n; i++) { g.fillStyle = c[i % c.length]; g.globalAlpha = a * (0.4 + r()); const k = s * (0.5 + r()); g.fillRect(r() * W, r() * H, k, k); } }, []);
  return <canvas ref={ref} width={W} height={H} style={{position: 'absolute', inset: 0}} />;
};

/** kompas loyang yang jarumnya mencari pelayan. */
export const U0702ServerCompass: React.FC = () => { const t = useT(); const ease = (u: N) => 1 - Math.exp(-u * 6) * Math.cos(u * 26); const T = [0, 120, 240, 360], k = Math.floor(t * 3), u = t * 3 - k, a = T[k] + 120 * ease(u) + (u > 0.9 ? 0 : 0) , end = 120 * ease(1), an = T[k] + 120 * ease(u) / (end / 120); const near = (i: N) => Math.exp(-((((md(an - i * 120 + 180, 360)) - 180) / 16) ** 2));
  return <><Sv><defs><radialGradient id="b" cx=".4" cy=".4"><stop offset="0" stopColor="#2f6f86" /><stop offset="1" stopColor="#0d2c3d" /></radialGradient><linearGradient id="br" x1="0" y1="0" x2="1" y2="1">{['#fff0b8', '#c98f35', '#f5d27a', '#8a5a1c', '#e0b050'].map((c, i) => <stop key={i} offset={i / 4} stopColor={c} />)}</linearGradient><radialGradient id="f" cx=".4" cy=".35"><stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor="#dccba4" /></radialGradient><RG id="g" c="#4fd0e8" a={0.9} /><RG id="sh" c="#04121a" a={0.85} /></defs><rect width={W} height={H} fill="url(#b)" />
    {ra(9, (i) => <path key={i} d={`M-50 ${80 + i * 130}Q${400 + i * 40} ${-20 + i * 140} 960 ${110 + i * 120}T1980 ${60 + i * 130}`} stroke="#5f9fb5" strokeWidth={3} fill="none" opacity={0.3} />)}{ra(13, (i) => <path key={i} d={`M${i * 170 - 60} 0Q${i * 160 - 20} 540 ${i * 170 - 80} 1080`} stroke="#5f9fb5" strokeWidth={3} fill="none" opacity={0.3} />)}<path d="M1380 180Q1560 90 1740 200T1960 380V700Q1800 760 1680 640T1480 520T1380 180Z" fill="#4f8f8a" opacity={0.5} stroke="#9fd0c8" strokeWidth={4} /><path d="M-40 760Q160 700 220 860T120 1120H-40Z" fill="#4f8f8a" opacity={0.5} stroke="#9fd0c8" strokeWidth={4} /><path d="M1240 700Q1480 820 1700 560" stroke="#ffcf6a" strokeWidth={7} fill="none" strokeDasharray="20 16" strokeDashoffset={-36 * 6 * t} /><path d="M1680 540l44 44M1724 540l-44 44" stroke="#ff7a5a" strokeWidth={12} strokeLinecap="round" />
    <ellipse cx={760} cy={600} rx={560} ry={530} fill="url(#sh)" /><g transform="translate(730 540)"><circle cy={-484} r={66} fill="none" stroke="url(#br)" strokeWidth={24} /><rect x={-36} y={-456} width={72} height={60} rx={12} fill="url(#br)" /><circle r={424} fill="url(#br)" /><circle r={424} fill="none" stroke="#5a3a10" strokeWidth={5} /><circle r={378} fill="#5a3a10" /><circle r={368} fill="url(#f)" />
      {ra(72, (i) => <path key={i} d={`M0 -356V${i % 6 ? -338 : -322}`} stroke="#5a4526" strokeWidth={i % 6 ? 3 : 7} transform={`rotate(${i * 5})`} />)}<circle r={176} fill="none" stroke="#b8a070" strokeWidth={4} />{ra(8, (i) => <g key={i} transform={`rotate(${i * 45 + 15})`}><path d={`M0 ${i % 2 ? -150 : -214}L20 -40L0 0Z`} fill={i % 2 ? '#c9b283' : '#a8884e'} /><path d={`M0 ${i % 2 ? -150 : -214}L-20 -40L0 0Z`} fill={i % 2 ? '#e6d5ab' : '#d9bf85'} /></g>)}
      {ra(3, (i) => { const q = (i * 120 - 90) * Math.PI / 180, o = near(i); return <g key={i} transform={`translate(${Math.cos(q) * 266} ${Math.sin(q) * 266})`}><circle r={100} fill="url(#g)" opacity={o} /><g transform={`scale(${1 + o * 0.16})`}>{[-1, 0, 1].map((s) => <g key={s}><rect x={-34} y={s * 23 - 10} width={68} height={19} rx={5} fill={mx('#7a6a4a', '#14566e', o)} /><circle cx={22} cy={s * 23} r={4.5} fill={mx('#dccba4', '#8ffcf0', o)} /></g>)}</g></g>; })}
      <g transform={`rotate(${an})`}><path d="M0 -230L26 0L0 230L-26 0Z" fill="#14202a" opacity={0.28} transform="translate(9 14)" /><path d="M0 -230L26 0H-26Z" fill="#d9402f" /><path d="M0 -230L26 0H0Z" fill="#a8281c" /><path d="M0 230L26 0H-26Z" fill="#eef2f5" /><path d="M0 230L26 0H0Z" fill="#b5bfc9" /></g><circle r={30} fill="url(#br)" stroke="#5a3a10" strokeWidth={5} /><circle r={9} fill="#5a3a10" /><path d="M-300 -150A336 336 0 0 1 -60 -330Q-180 -250 -300 -150Z" fill="#fff" opacity={0.4} /><path d="M240 250A346 346 0 0 0 330 100" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.4} /></g>
  </Sv><Gr a={0.08} /></>; };
