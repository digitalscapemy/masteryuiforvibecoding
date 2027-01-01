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

/** Garis luar awan: n bonggol atas elips w x h, tapak rata di y=0. */
const cd = (w: N, h: N, n: N, sd = 1) => { const r = mulberry32(sd), p = ra(n + 1, (i) => { const a = Math.PI * (1 - i / n), k = 0.86 + r() * 0.28; return [Math.cos(a) * w / 2, -Math.pow(Math.max(0, Math.sin(a)), 0.8) * h * (i % n ? k : 1)]; }); p[0][1] = p[n][1] = 0;
  return `M${p[0][0]} 0` + p.slice(1).map((q, i) => { const l = Math.hypot(q[0] - p[i][0], q[1] - p[i][1]) * 0.56; return `A${l} ${l} 0 0 1 ${q[0]} ${q[1]}`; }).join('') + 'Z'; };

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

/** lastik melontar tetingkap pelayar ke langit. */
export const U0656SlingshotWindow: React.FC = () => { const t0 = useT(); const t = md(t0 + 0.3); const K = '#15151f'; const pull = t < 0.36 ? es(t / 0.34) : 0, fl = cl((t - 0.37) / 0.3), rec = t > 0.37 ? Math.exp(-(t - 0.37) * 16) * Math.cos((t - 0.37) * 90) : 0; const sx = 620 - pull * 300 + (t > 0.37 ? rec * 130 : 0), sy = 480 + pull * 190 - (t > 0.37 ? rec * 70 : 0); const load = t > 0.86 ? seg(t, 0.86, 0.98) : t < 0.37 ? 1 : 0; const fx = 620 + fl * 1500, fy = 480 - Math.sin(fl * 1.5) * 560; const show = t < 0.37 || t > 0.86;
  return <><Sv bg="#ffd21f">{ra(18, (i) => <path key={i} d={pg([[1500, 150], [1500 + Math.cos(i / 18 * TAU) * 2300, 150 + Math.sin(i / 18 * TAU) * 2300], [1500 + Math.cos((i + 0.5) / 18 * TAU) * 2300, 150 + Math.sin((i + 0.5) / 18 * TAU) * 2300]])} fill="#ffdf57" />)}
    {ra(4, (i) => <g key={i} transform={`translate(${md(i * 0.27 - t0) * 2500 - 300} ${140 + i * 120}) scale(${0.8 + i % 2 * 0.4})`}><path d={cd(260, 80, 5, i + 3)} fill="#fff" stroke={K} strokeWidth={9} /></g>)}
    <path d="M0 900Q600 820 1200 890T1920 860V1080H0Z" fill="#2f6fe4" stroke={K} strokeWidth={10} /><path d="M0 1000Q700 920 1920 990V1080H0Z" fill="#1f4fb8" />
    <path d={show ? `M742 420L${sx + 40} ${sy}` : ''} stroke={K} strokeWidth={30} strokeLinecap="round" /><path d={show ? `M742 420L${sx + 40} ${sy}` : ''} stroke="#e8452f" strokeWidth={15} strokeLinecap="round" />
    <path d="M590 960L606 690C600 600 500 560 500 420" stroke={K} strokeWidth={78} fill="none" strokeLinecap="round" /><path d="M606 960V690C612 600 742 560 742 420" stroke={K} strokeWidth={78} fill="none" strokeLinecap="round" /><path d="M606 960V690C612 600 742 560 742 420M590 960L606 690C600 600 500 560 500 420" stroke="#a35f2c" strokeWidth={56} fill="none" strokeLinecap="round" /><path d="M590 950V710C586 640 486 560 486 440" stroke="#cf8a4c" strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M478 414h46M720 414h46" stroke="#e8452f" strokeWidth={26} />
    {show && <g transform={`translate(${sx - 20} ${sy}) rotate(${-22 - pull * 10}) scale(${load})`}><Wn w={250} h={180} v={2} st={K} sw={10} /></g>}
    <path d={show ? `M500 420L${sx - 60} ${sy + 20}Q${sx - 110} ${sy + 10} ${sx - 70} ${sy - 30}` : `M500 420Q${sx} ${sy} 742 420`} stroke={K} strokeWidth={30} fill="none" strokeLinecap="round" /><path d={show ? `M500 420L${sx - 60} ${sy + 20}` : `M500 420Q${sx} ${sy} 742 420`} stroke="#e8452f" strokeWidth={15} fill="none" strokeLinecap="round" />
    {fl > 0 && fl < 1 && <g transform={`translate(${fx} ${fy}) rotate(${-22 + fl * 330})`}><Wn w={250} h={180} v={2} st={K} sw={10} s={1 - fl * 0.35} /></g>}{fl > 0.02 && fl < 1 && ra(4, (i) => { const q = Math.max(0, fl - 0.05 - i * 0.045); return <circle key={i} cx={620 + q * 1500} cy={480 - Math.sin(q * 1.5) * 560} r={26 - i * 5} fill="#fff" stroke={K} strokeWidth={8} opacity={q > 0 ? 1 : 0} />; })}
    {ra(10, (i) => { const q = cl((t - 0.37) / 0.14); return q > 0 && q < 1 && <path key={i} d={`M${100 + q * 60} 0H${170 + q * 110}`} stroke={K} strokeWidth={14 * (1 - q)} strokeLinecap="round" transform={`translate(622 440) rotate(${i * 36})`} />; })}
  </Sv></>; };
