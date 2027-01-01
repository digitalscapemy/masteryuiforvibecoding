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

/** tetingkap pelayar atas papan selaju di grid senja. */
export const U0744SkateWindow: React.FC = () => { const t = useT(); const j = Math.max(0, Math.sin(TAU * (t * 2 - 0.1))), jy = Math.pow(j, 0.8) * 170, sp = j > 0 ? cl((md(t * 2 - 0.1) * 2)) : 0, ro = -Math.sin(TAU * (t * 2 - 0.1)) * (j > 0 ? 1 : 0) * 10; const hz = 600;
  return <><Sv><defs><LG id="s" c={['#1a0a4a', '#5a1f8f', '#d9409f', '#ff9a6a']} /><LG id="sn" c={['#fff06a', '#ff8f5a', '#ff3f9a']} /><LG id="f" c={['#7a1fa0', '#1a0a4a']} /><LG id="bd" c={['#35f0ff', '#ff4fc0']} h /><clipPath id="c">{ra(9, (i) => <rect key={i} x={900} y={170 + i * 50 + (i > 3 ? (i - 3) * 3 : 0)} width={800} height={i < 4 ? 51 : 50 - (i - 3) * 6.5} />)}</clipPath><RG id="g" c="#ff6fc8" a={0.6} /></defs><rect width={W} height={H} fill="url(#s)" />{ra(50, (i) => <circle key={i} cx={md(i * 0.7548) * W} cy={md(i * 0.5698) * 380} r={1.4 + i % 3} fill="#fff" opacity={0.4 + 0.5 * wave(t, 1 + i % 3, i * 0.3)} />)}<circle cx={1290} cy={420} r={460} fill="url(#g)" /><circle cx={1290} cy={420} r={240} fill="url(#sn)" clipPath="url(#c)" />
    <path d={`M0 ${hz}L180 440L330 530L520 380L700 560L820 490L960 ${hz}Z`} fill="#2b1266" stroke="#35f0ff" strokeWidth={4} /><path d={`M180 440L230 ${hz}M520 380L470 ${hz}M520 380L600 ${hz}M330 530L300 ${hz}M700 560L720 ${hz}`} stroke="#35f0ff" strokeWidth={2.5} opacity={0.6} />
    <rect y={hz} width={W} height={H - hz} fill="url(#f)" />{ra(41, (i) => <path key={i} d={`M${960 + (i - 20) * 70} ${hz}L${960 + (i - 20) * 420} 1080`} stroke="#ff6fe0" strokeWidth={3} opacity={0.75} />)}{ra(14, (i) => { const z = (i + md(t * 8)) / 14, y = hz + Math.pow(z, 2.4) * (H - hz); return <path key={i} d={`M0 ${y}H1920`} stroke="#ff6fe0" strokeWidth={1.5 + z * 5} opacity={0.3 + z * 0.6} />; })}<path d={`M0 ${hz}H1920`} stroke="#fff" strokeWidth={5} opacity={0.9} />
    {[1, -1].map((s) => ra(3, (i) => { const z = md(i / 3 + t * 8 / 14 * 1.75 * 1), k = Math.pow(z, 2.4), y = hz + k * (H - hz), x = 960 + s * (330 + k * 1700), q = 0.14 + k * 2.6; return <g key={s + '-' + i} transform={`translate(${x} ${y}) scale(${q})`} opacity={cl(z * 6)}><path d="M-10 0Q-26 -150 8 -290L26 -284Q-2 -150 14 0Z" fill="#12062f" />{[-165, -130, -90, -50, -12, 24].map((a) => <path key={a} d="M0 0Q60 -46 140 0Q66 -6 0 14Z" fill="#12062f" transform={`translate(16 -288) rotate(${a})`} />)}</g>; }))}
    <g transform="translate(720 880)"><ellipse cy={46} rx={270 - jy * 0.5} ry={22 - jy * 0.05} fill="#0a0326" opacity={0.6} />{ra(6, (i) => { const q = md(i / 6 + t * 9); return <rect key={i} x={-280 - q * 380} y={-240 + i * 46} width={170 * (1 - q)} height={9} rx={4} fill={i % 2 ? '#35f0ff' : '#ff6fe0'} opacity={1 - q} />; })}
      <g transform={`translate(0 ${-jy}) rotate(${ro - 3})`}>{[-150, 150].map((x) => <g key={x} transform={`translate(${x} 20)`}><path d="M-22 -18H22L10 4H-10Z" fill="#c9b8ff" /><circle r={26} cy={12} fill="#fff06a" stroke="#12062f" strokeWidth={6} /><path d="M-16 0H16" stroke="#12062f" strokeWidth={5} transform={`translate(0 12) rotate(${t * 360 * 16})`} /></g>)}<path d="M-280 -40Q-250 -10 -210 -8H210Q250 -10 290 -44" stroke="#12062f" strokeWidth={34} fill="none" strokeLinecap="round" /><path d="M-280 -40Q-250 -10 -210 -8H210Q250 -10 290 -44" stroke="url(#bd)" strokeWidth={22} fill="none" strokeLinecap="round" />
        <g transform={`translate(0 ${-160 - j * 10}) rotate(${-ro * 0.6}) skewX(-6)`}><rect x={-190} y={-134} width={380} height={270} rx={18} fill="#35f0ff" transform="translate(-13 11)" opacity={0.8} /><Wn w={380} h={270} v={0} c="#fbeaff" b="#ff6fe0" p={['#fff06a', '#7a4fff', '#35f0ff']} st="#12062f" sw={8} r={18} /></g></g></g>
  </Sv><Gr a={0.06} /></>; };
