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

/** kayak kosong membawa bungkusan melalui jeram. */
export const U0749RapidsKayak: React.FC = () => { const t = useT(); const pr = (x: N, z: N) => { const k = lp(0.2, 1, Math.pow(z, 1.6)); return [lp(1180, 820, z) + Math.sin(z * 4.6) * 150 * (0.3 + z) + x * k, 400 + Math.pow(z, 1.5) * 720, k]; }; const rv = [...ra(25, (i) => pr(-560, i / 24)), ...ra(25, (i) => pr(560, 1 - i / 24))]; const zk = 0.62 + 0.05 * wave(t, 1), kx = wave(t, 2, 0.2) * 110, p = pr(kx, zk), b = wave(t, 4) * 9;
  return <><Sv><defs><LG id="s" c={['#f6b26a', '#fbdca0', '#fdf0cf']} /><LG id="w" c={['#8fd0d6', '#3f9ab5', '#1f6a94']} /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={620} cy={210} r={100} fill="#fdf6de" /><path d="M0 430L260 190L420 300L640 120L860 330L1060 200L1300 360L1560 150L1920 380V560H0Z" fill="#c98a6a" /><path d="M640 120L700 200L650 230L600 196L560 190ZM1560 150L1640 216L1580 250L1520 220L1490 212ZM260 190L320 244L262 262L216 236Z" fill="#fdf0cf" /><path d="M0 470L320 360L700 440L1080 380L1500 430L1920 360V700H0Z" fill="#8a9a5a" />
    <path d="M0 520Q500 400 1000 440T1920 480V1080H0Z" fill="#4f7f4a" /><path d={pg(rv)} fill="url(#w)" /><path d={pg(rv.slice(0, 25), false)} stroke="#fdf6de" strokeWidth={13} fill="none" opacity={0.8} /><path d={pg(rv.slice(25), false)} stroke="#fdf6de" strokeWidth={13} fill="none" opacity={0.8} />
    {ra(70, (i) => { const z = md(i * 0.618 + t * (2 + i % 2)), x = (md(i * 0.7548) - 0.5) * 980, a = pr(x, z), c = pr(x + 8, Math.min(1, z + 0.05 + (i % 3) * 0.02)); return <path key={i} d={`M${a[0]} ${a[1]}L${c[0]} ${c[1]}`} stroke={i % 3 ? '#dff5f2' : '#8fd0d6'} strokeWidth={2 + a[2] * 11} strokeLinecap="round" opacity={Math.sin(Math.PI * z) * 0.75} />; })}
    {[[-300, 0.3], [260, 0.42], [-380, 0.6], [340, 0.74], [-180, 0.9], [120, 0.24]].map(([x, z], i) => { const a = pr(x, z), k = a[2]; return <g key={i} transform={`translate(${a[0]} ${a[1]}) scale(${k})`}>{ra(3, (q) => <path key={q} d={`M${-130 - q * 16} ${26 + q * 13}Q0 ${74 + q * 22 + wave(t, 4, i * 0.2 + q * 0.2) * 9} ${130 + q * 16} ${26 + q * 13}`} stroke="#fff" strokeWidth={13 - q * 3} fill="none" strokeLinecap="round" opacity={0.9 - q * 0.2} />)}<path d="M-120 20C-120 -50 -60 -92 0 -86C70 -90 124 -40 120 20C80 50 -80 50 -120 20Z" fill="#6b5a5f" /><path d="M-120 20C-120 -50 -60 -92 0 -86C-20 -40 -30 10 -20 40Q-90 40 -120 20Z" fill="#8f7d80" /></g>; })}
    <g transform={`translate(${p[0]} ${p[1] + b}) rotate(${-16 + wave(t, 2, 0.45) * 13 + wave(t, 4, 0.1) * 3}) scale(${p[2] * 1.5})`}><path d="M0 200C-20 200 -92 90 -92 -10S-20 -200 0 -200S92 -100 92 -10S20 200 0 200Z" fill="#1f4f6a" opacity={0.35} transform="translate(12 22)" />{[1, -1].map((s) => ra(3, (q) => <path key={s + '-' + q} d={`M${s * (40 + q * 30)} ${170 - q * 20}Q${s * (110 + q * 30)} ${120 - q * 10} ${s * (120 + q * 34)} ${20 + q * 10}`} stroke="#fff" strokeWidth={11 - q * 2} fill="none" strokeLinecap="round" opacity={0.85 - q * 0.2} />))}<path d="M0 200C-20 200 -82 90 -82 -10S-20 -200 0 -200S82 -100 82 -10S20 200 0 200Z" fill="#e0562f" stroke="#7a2413" strokeWidth={7} /><path d="M0 184V-184" stroke="#fff3d6" strokeWidth={9} opacity={0.0} /><path d="M0 186C-8 150 -14 130 -16 112H16C14 130 8 150 0 186ZM0 -186C-10 -150 -18 -130 -22 -112H22C18 -130 10 -150 0 -186Z" fill="#f6b26a" /><ellipse rx={54} ry={100} cy={-4} fill="#4a1a10" /><rect x={-40} y={-80} width={80} height={72} rx={8} fill="#d9a05a" stroke="#7a4a1a" strokeWidth={5} /><path d="M0 -80V-8" stroke="#f6e0b0" strokeWidth={12} /><rect x={-36} y={6} width={72} height={66} rx={8} fill="#c98a45" stroke="#7a4a1a" strokeWidth={5} /><path d="M0 6V72" stroke="#f6e0b0" strokeWidth={11} /></g>
    {ra(26, (i) => { const s = i % 2 ? 1 : -1, z = (Math.floor(i / 2) + 0.5) / 13, a = pr(s * (720 + (i * 131 % 360)), z), k = a[2] * (1 + i % 3 * 0.15); return {z, el: <g key={i} transform={`translate(${a[0]} ${a[1]}) scale(${k * 1.3}) rotate(${wave(t, 1, i * 0.13) * 1.4})`}><rect x={-9} y={-20} width={18} height={30} fill="#4a2f1f" />{[0, 1, 2, 3].map((q) => <path key={q} d={`M${-74 + q * 15} ${-10 - q * 62}L0 ${-120 - q * 62}L${74 - q * 15} ${-10 - q * 62}Z`} fill={i % 3 ? '#1f5a45' : '#2b6b4a'} />)}{[0, 1, 2, 3].map((q) => <path key={q} d={`M0 ${-120 - q * 62}L${74 - q * 15} ${-10 - q * 62}H10Z`} fill="#123f33" />)}</g>}; }).sort((a, b) => a.z - b.z).map((q) => q.el)}
    <path d="M24 24H1896V1056H24Z" fill="none" stroke="#fdf0cf" strokeWidth={26} />
  </Sv><Gr a={0.13} s={2.1} n={34000} /></>; };
