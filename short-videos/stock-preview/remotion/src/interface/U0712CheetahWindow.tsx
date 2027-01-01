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

/** citah berlari membawa tetingkap pelayar. */
export const U0712CheetahWindow: React.FC = () => { const t = useT(); const K = '#2a1c12', p = t * 10, s = (o: N) => Math.sin(TAU * (p + o)), ext = s(0), by = 560 - Math.cos(TAU * p) * 22 + 10; const leg = (hx: N, hy: N, o: N, back: boolean) => { const a = s(o) * 1.05 + (back ? 0.2 : -0.12), kn = back ? -0.5 - 0.7 * Math.max(0, Math.cos(TAU * (p + o))) : 0.5 + 0.9 * Math.max(0, Math.cos(TAU * (p + o))); const L = 112, x1 = hx + Math.sin(a) * L, y1 = hy + Math.cos(a) * L, b = a + (back ? -kn : -kn) * (back ? -1 : 1) * (back ? 1 : 1), x2 = x1 + Math.sin(b) * L * (back ? -0.3 : 1) + (back ? Math.sin(a - 0.7) * 50 : 0), y2 = y1 + Math.cos(b) * L * 0.9; return [[hx, hy], [x1, y1], [x2, y2]]; }; const Lg: React.FC<{q: N[][]; c: string}> = ({q, c}) => { const d = `M${q[0].join(' ')}L${q[1].join(' ')}L${q[2].join(' ')}l26 6`; return <g><path d={d} stroke={K} strokeWidth={38} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke={c} strokeWidth={25} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>; };
  const st = ext * 46, hpx = 760 - st, shx = 1100 + st * 0.7, tail = ra(9, (i) => [hpx - 30 - i * 32, by - 26 - i * 9 + Math.sin(TAU * (p - i * 0.07)) * i * 6]); const spots = ra(34, (i) => { const u = (i * 0.7548) % 1, w = ((i * 0.5698) % 1) - 0.5; return [lp(hpx, shx, u), by - 8 + w * 84 - Math.sin(Math.PI * u) * 22 * (1 - ext * 0.5)]; });
  return <><Sv><defs><LG id="s" c={['#f4c56f', '#f9dfa6', '#fbeccb']} /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={1480} cy={300} r={150} fill="#e8743a" />{ra(4, (i) => { const x = 2100 - md(i * 0.25 + t) * 2400; return <g key={i} transform={`translate(${x} 730) scale(${0.7 + i % 2 * 0.3})`}><path d="M-12 0C-4 -90 -20 -140 -60 -190M0 -120C20 -160 50 -170 80 -200M8 0C4 -70 6 -110 12 -150" stroke={K} strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M-190 -190Q-170 -250 -60 -240Q20 -290 110 -240Q190 -240 200 -196Q60 -176 -190 -190Z" fill="#8a7a32" stroke={K} strokeWidth={7} /></g>; })}
    <path d="M0 730H1920V1080H0Z" fill="#e0a548" /><path d="M0 730H1920" stroke={K} strokeWidth={6} />{ra(44, (i) => { const y = 750 + (i * 61 % 320), k = 2 + Math.floor((y - 740) / 90), x = 2000 - md(i * 0.618 + t * k) * 2200; return i % 3 ? <path key={i} d={`M${x} ${y}h${60 + (y - 740) * 0.6}`} stroke={K} strokeWidth={3 + (y - 740) / 70} strokeLinecap="round" opacity={0.35} /> : <path key={i} d={`M${x} ${y}l-10 -34M${x + 8} ${y}l2 -44M${x + 16} ${y}l16 -32`} stroke={K} strokeWidth={4 + (y - 740) / 90} strokeLinecap="round" />; })}
    {ra(14, (i) => { const q = md(i * 0.618 + t * 6), y = 300 + i * 41; return <path key={i} d={`M${700 - q * 800} ${y}h${-120 - i * 29 % 150}`} stroke={i % 2 ? '#fff' : K} strokeWidth={6} strokeLinecap="round" opacity={(1 - q) * Math.min(1, q * 6)} />; })}
    <g transform="translate(0 40)"><ellipse cx={940} cy={800} rx={330 + st} ry={20} fill={K} opacity={0.3} />{ra(9, (i) => { const q = md(i / 9 + t * 7); return <circle key={i} cx={640 - q * 420} cy={790 - q * 90 * (0.5 + (i % 3) * 0.4)} r={14 + q * 46} fill="#f9dfa6" stroke={K} strokeWidth={4} opacity={(1 - q) * Math.min(1, q * 8)} />; })}
      <Lg q={leg(hpx + 20, by + 20, 0.12, true)} c="#b8742c" /><Lg q={leg(shx - 20, by + 24, 0.62, false)} c="#b8742c" /><path d={pg(tail, false)} stroke={K} strokeWidth={32} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={pg(tail, false)} stroke="#e39a3c" strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" />{ra(5, (i) => <circle key={i} cx={tail[4 + i][0]} cy={tail[4 + i][1]} r={12} fill={K} />)}
      <path d={`M${hpx - 46} ${by}C${hpx - 50} ${by - 74} ${hpx + 50} ${by - 86} ${lp(hpx, shx, 0.45)} ${by - 66 + ext * 16}C${shx - 60} ${by - 96} ${shx + 40} ${by - 92} ${shx + 112} ${by - 92}L${shx + 130} ${by - 30}C${shx + 90} ${by + 30} ${shx + 40} ${by + 64} ${shx - 20} ${by + 56}C${lp(hpx, shx, 0.5)} ${by + 20 + ext * 14} ${hpx + 60} ${by + 58} ${hpx + 6} ${by + 62}C${hpx - 30} ${by + 60} ${hpx - 46} ${by + 30} ${hpx - 46} ${by}Z`} fill="#e39a3c" stroke={K} strokeWidth={8} /><path d={`M${shx - 10} ${by + 50}C${lp(hpx, shx, 0.5)} ${by + 14 + ext * 14} ${hpx + 60} ${by + 52} ${hpx + 10} ${by + 56}C${hpx + 60} ${by + 30} ${shx - 60} ${by + 10} ${shx - 10} ${by + 50}Z`} fill="#fbeccb" />
      {spots.map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={9 + i % 3 * 2} ry={6} fill={K} />)}
      <g transform={`translate(${shx + 130} ${by - 76}) rotate(${-4 + ext * 5})`}><circle cx={-16} cy={-44} r={19} fill="#e39a3c" stroke={K} strokeWidth={8} /><path d="M-60 30C-60 -40 -10 -64 40 -52C84 -40 116 -14 122 6C118 26 96 30 70 32C30 50 -30 62 -60 30Z" fill="#e39a3c" stroke={K} strokeWidth={8} /><path d="M64 4C90 -6 112 0 120 8C114 24 90 28 66 30Z" fill="#fbeccb" /><path d="M46 -14Q52 14 70 26" stroke={K} strokeWidth={6} fill="none" /><circle cx={42} cy={-20} r={9} fill={K} /><circle cx={45} cy={-23} r={3} fill="#fff" /><circle cx={120} cy={4} r={9} fill={K} />{ra(6, (i) => <circle key={i} cx={-36 + i * 11} cy={-16 + (i * 17 % 40)} r={4.5} fill={K} />)}</g>
      <Lg q={leg(hpx + 4, by + 24, 0, true)} c="#e39a3c" /><Lg q={leg(shx + 20, by + 26, 0.5, false)} c="#e39a3c" />
      <g transform={`translate(${lp(hpx, shx, 0.42)} ${by - 190 + Math.cos(TAU * p) * 8}) rotate(${-6 + ext * 2})`}><Wn w={300} h={210} v={0} c="#fffaf0" b="#f2cf8a" p={['#e8743a', '#3f8f8a', '#f2b233']} st={K} sw={9} /></g></g>
  </Sv><Gr a={0.12} s={2} /></>; };
