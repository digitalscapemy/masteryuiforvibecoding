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

/** Tetingkap pelayar generik w x h berpusat, kandungan bar tanpa tulisan. v = variasi susunan. */
const Wn: React.FC<{x?: N; y?: N; w?: N; h?: N; s?: N; a?: N; v?: N; c?: string; b?: string; p?: string[]; st?: string; sw?: N; r?: N}> = ({x = 0, y = 0, w = 300, h = 200, s = 1, a = 0, v = 0, c = '#fff', b = '#dde3f0', p = ['#ff6b5e', '#4c7dff', '#ffc145'], st, sw = 4, r = 14}) => { const q = h - 62, L = -w / 2 + 18, T = -h / 2 + 46, B = w - 36; return (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} fill={c} /><path d={`M${-w / 2} ${-h / 2 + 32}V${-h / 2 + r}a${r} ${r} 0 0 1 ${r} ${-r}H${w / 2 - r}a${r} ${r} 0 0 1 ${r} ${r}V${-h / 2 + 32}Z`} fill={b} />
    {ra(3, (i) => <circle key={i} cx={-w / 2 + 20 + i * 17} cy={-h / 2 + 16} r={5.5} fill={p[i]} />)}<rect x={-w / 2 + 76} y={-h / 2 + 9} width={w - 96} height={14} rx={7} fill={c} />
    {v === 0 && <><rect x={L} y={T} width={B} height={q * 0.46} rx={8} fill={p[1]} /><path d={`M${L + 12} ${T + q * 0.4}l${B * 0.24} ${-q * 0.28}l${B * 0.14} ${q * 0.16}l${B * 0.12} ${-q * 0.1}l${B * 0.2} ${q * 0.22}Z`} fill={p[2]} />{ra(3, (i) => <rect key={i} x={L + i * (B / 3)} y={T + q * 0.56} width={B / 3 - 10} height={q * 0.4} rx={6} fill={b} />)}</>}
    {v === 1 && <><rect x={L} y={T} width={B * 0.26} height={q * 0.96} rx={8} fill={p[0]} />{ra(4, (i) => <rect key={i} x={L + B * 0.32} y={T + i * q * 0.25} width={B * [0.66, 0.5, 0.6, 0.36][i]} height={q * 0.13} rx={5} fill={i ? b : p[2]} />)}</>}
    {v === 2 && ra(6, (i) => <rect key={i} x={L + (i % 3) * (B / 3)} y={T + Math.floor(i / 3) * q * 0.5} width={B / 3 - 10} height={q * 0.44} rx={8} fill={[p[2], b, p[1], b, p[0], b][i]} />)}
    {v === 3 && <>{ra(6, (i) => <rect key={i} x={L + i * (B / 6)} y={T + q * (0.9 - [0.3, 0.5, 0.42, 0.66, 0.58, 0.84][i])} width={B / 6 - 9} height={q * [0.3, 0.5, 0.42, 0.66, 0.58, 0.84][i]} rx={4} fill={p[i % 3]} />)}</>}
    {st && <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} fill="none" stroke={st} strokeWidth={sw} />}
  </g>); };

/** roket membawa tetingkap app keluar dari silo bawah tanah. */
export const U0651SiloRocketApp: React.FC = () => { const t = useT(); const u = t < 0.72 ? Math.pow(cl((t - 0.14) / 0.56), 2.2) * 1500 : 0, rise = seg(t, 0.78, 0.96), y = t < 0.72 ? 800 - u : 1180 - rise * 380, op = hold(t, 0.02, 0.13, 0.5, 0.62) , fire = t > 0.12 && t < 0.72 ? Math.min(1, (t - 0.12) * 14) : 0, sh = fire * (t < 0.4 ? wave(t, 40) * 3 : 0);
  return <><Sv><defs><LG id="s" c={['#0b1440', '#22307a', '#5a4aa3']} /><LG id="e" c={['#3a2d55', '#1d1634']} /><LG id="b" c={['#dfe6ff', '#ffffff', '#b3bfec']} h /><LG id="f" c={['#fff6c9', '#ffb02e', '#ff5a2400']} /><RG id="g" c="#ffb24d" a={0.9} /></defs><rect width={W} height={H} fill="url(#s)" />{ra(70, (i) => <circle key={i} cx={i * 197 % 1920} cy={i * 83 % 620} r={1.5 + i % 3} fill="#fff" opacity={0.3 + 0.6 * Math.abs(wave(t, 1 + i % 3, i * 0.2))} />)}<circle cx={420} cy={220} r={80} fill="#ffe9bf" /><circle cx={450} cy={205} r={70} fill="#141d57" />
    <path d="M0 640L260 500L520 620L840 470L1200 600L1540 480L1920 620V720H0Z" fill="#33408f" />
    <rect y={680} width={W} height={400} fill="url(#e)" />{ra(44, (i) => <ellipse key={i} cx={i * 151 % 1920} cy={720 + (i * 71 % 350)} rx={12 + i % 9} ry={6 + i % 5} fill="#4b3c6e" />)}<rect y={672} width={W} height={16} fill="#59c98f" />
    <rect x={1090} y={680} width={340} height={400} fill="#131029" /><rect x={1074} y={680} width={26} height={400} fill="#8892c9" /><rect x={1420} y={680} width={26} height={400} fill="#8892c9" />{ra(6, (i) => <g key={i}><rect x={1100} y={720 + i * 60} width={320} height={6} fill="#2a2550" /><circle cx={1118} cy={745 + i * 60} r={7} fill={md(Math.floor(t * 30) - i, 6) === 0 ? '#ffcf5a' : '#4b447c'} /><circle cx={1402} cy={745 + i * 60} r={7} fill={md(Math.floor(t * 30) - i, 6) === 0 ? '#ffcf5a' : '#4b447c'} /></g>)}
    {fire > 0 && <circle cx={1260} cy={Math.min(y + 190, 900)} r={320} fill="url(#g)" opacity={fire * 0.8} />}
    {y > -500 && <g transform={`translate(${1260 + sh} ${y})`}>{fire > 0 && <path d={`M-46 150Q0 ${330 + wave(t, 37) * 30 + fire * 90} 46 150Z`} fill="url(#f)" />}<path d="M-62 60L-116 160V120Q-112 60 -62 10ZM62 60L116 160V120Q112 60 62 10Z" fill="#ff6a4d" /><path d="M0 -260C60 -200 70 -110 70 -20V120Q0 150 -70 120V-20C-70 -110 -60 -200 0 -260Z" fill="url(#b)" /><path d="M0 -260C34 -226 52 -182 61 -136H-61C-52 -182 -34 -226 0 -260Z" fill="#ff6a4d" /><rect x={-44} y={128} width={88} height={26} rx={8} fill="#39438f" /><Wn y={-28} w={300} h={210} s={0.36} v={0} st="#39438f" sw={12} /><path d="M-30 70H30M-30 92H10" stroke="#8b98dd" strokeWidth={9} strokeLinecap="round" /></g>}
    <rect x={1090} y={1010} width={340} height={70} fill="#131029" opacity={0.0} />{[1, -1].map((s) => <g key={s} transform={`translate(${1260 + s * 186} 684) rotate(${s * op * 118})`}><rect x={s > 0 ? -186 : 0} y={-20} width={186} height={24} rx={6} fill="#aeb8ea" /><path d={`M${s > 0 ? -170 : 16} -8h150`} stroke="#ffcf5a" strokeWidth={8} strokeDasharray="18 14" /></g>)}
    {fire > 0 && ra(46, (i) => { const q = cl((t - 0.13 - (i % 12) * 0.02) / 0.42), s = i % 2 ? 1 : -1; return q > 0 && q < 1 && <circle key={i} cx={1260 + s * (40 + q * (130 + i * 53 % 560))} cy={664 - Math.sin(q * 2.4) * (20 + i * 29 % 130)} r={(24 + i % 5 * 13) * Math.sin(Math.PI * Math.min(1, q * 1.05 + 0.05))} fill={['#fff', '#dfe3ff', '#b9bff0'][i % 3]} />; })}
    <g transform="translate(560 672)"><rect x={-130} y={-120} width={260} height={120} rx={8} fill="#7b86cf" /><rect x={-130} y={-120} width={260} height={22} rx={8} fill="#ff6a4d" />{ra(4, (i) => <rect key={i} x={-108 + i * 58} y={-78} width={40} height={30} rx={4} fill={i === Math.floor(t * 12) % 4 ? '#ffe28a' : '#39438f'} />)}<path d="M90 -120V-250M60 -210q30 -44 60 0" stroke="#7b86cf" strokeWidth={9} fill="none" /><circle cx={90} cy={-252} r={9} fill="#ff6a4d" opacity={wave(t, 5) > 0 ? 1 : 0.3} /></g>
  </Sv><Gr a={0.05} /></>; };
