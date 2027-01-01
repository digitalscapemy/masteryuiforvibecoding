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

/** menara blok tanah liat bertambah satu tingkat setiap versi. */
export const U0667VersionBlockTower: React.FC = () => { const t = useT(); const n = 6, hh = 118, v = t * n, k = Math.floor(v), f = v - k, C = ['#ff8a73', '#ffcb5c', '#4fc0b5', '#8f9bff', '#ffa8c5', '#9ed36a']; const fall = f < 0.34 ? Math.pow(f / 0.34, 2) : 1, sq = f > 0.34 ? Math.exp(-(f - 0.34) * 9) * Math.cos((f - 0.34) * 30) : 0, sl = es((f - 0.55) / 0.4); const Bl: React.FC<{i: N; y: N; sx?: N; sy?: N; r?: N; x?: N}> = ({i, y, sx = 1, sy = 1, r = 0, x = 0}) => { const c = C[md(i, n)]; return <g transform={`translate(${1230 + x} ${y}) rotate(${r}) scale(${sx} ${sy})`}><rect x={-170} y={-hh + 6} width={340} height={hh} rx={34} fill={mx(c, '#5a2f55', 0.3)} /><rect x={-170} y={-hh} width={340} height={hh} rx={34} fill={c} /><rect x={-150} y={-hh + 12} width={260} height={18} rx={9} fill="#fff" opacity={0.4} /><circle cx={-106} cy={-hh / 2 + 8} r={25} fill="#fff" opacity={0.9} /><path d={['M-12 0L-3 9L13 -9', 'M0 -12V12M-12 0H12', 'M-10 8L0 -9L10 8Z', 'M-11 -7H11M-11 7H11', 'M0 -12L12 0L0 12L-12 0Z', 'M-12 4Q0 -18 12 4'][md(i, n)]} transform={`translate(-106 ${-hh / 2 + 8})`} stroke={mx(c, '#5a2f55', 0.35)} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /><rect x={-58} y={-hh / 2 - 8} width={150} height={13} rx={6} fill="#fff" opacity={0.85} /><rect x={-58} y={-hh / 2 + 14} width={96} height={13} rx={6} fill="#fff" opacity={0.5} /></g>; };
  const base = 960, top = base - 5 * hh;
  return <><Sv><defs><radialGradient id="b" cx=".55" cy=".4"><stop offset="0" stopColor="#fff4ec" /><stop offset="1" stopColor="#f3c9be" /></radialGradient><RG id="s" c="#9a5a5a" a={0.5} /></defs><rect width={W} height={H} fill="url(#b)" />{ra(5, (i) => <circle key={i} cx={[200, 520, 760, 1700, 1800][i]} cy={[260, 860, 180, 320, 800][i] + wave(t, 1, i * 0.2) * 20} r={[60, 90, 40, 70, 46][i]} fill={C[i]} opacity={0.35} />)}
    {ra(6, (i) => { const idx = k + 5 - i; const y = base - (5 - i) * hh + sl * hh + 0; return null; })}
    {ra(7, (j) => { const i = k + j - 5, y = base - j * hh + sl * hh; const c = Math.max(0, sq) * (j === 5 ? 1 : 0.35); return j < 5 && <Bl key={i} i={i} y={y + (sq > 0 ? sq * 10 * (j + 1) / 5 : 0)} sx={1 + c * 0.05} sy={1 - c * 0.06} r={Math.sin(md(i, 6) * 2.4) * 1.5} x={Math.sin(md(i, 6) * 2.4) * 12} />; })}
    <Bl i={k} y={lp(-60, top, fall) + sl * hh + Math.max(0, sq) * 10} sx={1 + Math.max(0, sq) * 0.13} sy={1 - Math.max(0, sq) * 0.2} r={(1 - fall) * -14 + Math.sin(md(k, 6) * 2.4) * 1.5 * fall} x={Math.sin(md(k, 6) * 2.4) * 12 * fall} />
    {f > 0.34 && f < 0.6 && ra(8, (i) => { const q = (f - 0.34) / 0.26, s = i % 2 ? 1 : -1; return <circle key={i} cx={1230 + s * (180 + q * (60 + i * 16))} cy={top + sl * hh - 6 - q * (i * 9)} r={(18 - i) * (1 - q)} fill="#fff" opacity={0.9} />; })}
    <path d={`M780 ${base + 0}H1680V1080H780Z`} fill="#fbe3d8" /><rect y={base} width={W} height={130} fill="#f0bfb2" /><rect y={base} width={W} height={14} fill="#ffe3d8" /><ellipse cx={1230} cy={base + 26} rx={330} ry={26} fill="url(#s)" />
  </Sv><Gr a={0.05} /></>; };
