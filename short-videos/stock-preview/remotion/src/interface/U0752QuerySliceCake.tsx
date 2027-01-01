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

/** silinder data sebagai kek, sepotong ditarik keluar. */
export const U0752QuerySliceCake: React.FC = () => { const t = md(useT() + 0.4); const o = hold(t, 0.1, 0.34, 0.64, 0.88), cx = 760, cy = 560, R = 340, K = 0.42, Hh = 300; const a0 = 0.28, a1 = 1.02; const E = (a: N, r: N, y: N, ox = 0, oy = 0) => [cx + Math.cos(a) * r + ox, cy + Math.sin(a) * r * K + y + oy]; const L = [['#f7e3c0', 84], ['#ff9fb5', 22], ['#f7e3c0', 84], ['#7fc4f0', 22], ['#f7e3c0', 88]] as [string, N][]; const dx = Math.cos((a0 + a1) / 2) * 300 * o, dy = Math.sin((a0 + a1) / 2) * 300 * K * o;
  const arc = (b: N, e: N, r: N, y: N, ox = 0, oy = 0, n = 24) => ra(n + 1, (i) => E(lp(b, e, i / n), r, y, ox, oy)); const strips = (b: N, e: N, ox: N, oy: N, k: string) => { let y = -Hh; return L.map(([c, h], i) => { const y0 = y; y += h; return <path key={k + i} d={pg([...arc(b, e, R, y0, ox, oy), ...arc(e, b, R, y0 + h + 1, ox, oy)])} fill={mx(c, '#7a3f5a', 0.06)} />; }); }; const face = (a: N, ox: N, oy: N, sh: N, k: string) => { let y = -Hh; return L.map(([c, h], i) => { const y0 = y; y += h; const p = E(0, 0, y0, ox, oy), q = E(a, R, y0, ox, oy); return <path key={k + i} d={pg([p, q, [q[0], q[1] + h + 1], [p[0], p[1] + h + 1]])} fill={mx(mx(c, '#ffffff', c === '#f7e3c0' ? 0.2 : 0), '#7a3f5a', sh)} />; }); }; const ic = (b: N, e: N, ox: N, oy: N, k: string, ctr: boolean) => <g key={k}><path d={pg([...arc(b, e, R + 8, -Hh, ox, oy, 40), ...ra(41, (i) => { const a = lp(e, b, i / 40), d = 26 + 22 * Math.pow(Math.abs(Math.sin(a * 7)), 1.5); return E(a, R + 8, -Hh + d, ox, oy); })])} fill="#4f9fe0" /><path d={pg([...(ctr ? [E(0, 0, -Hh - 8, ox, oy)] : []), ...arc(b, e, R + 8, -Hh - 8, ox, oy, 40)])} fill="#7fc4f0" /><path d={pg([...(ctr ? [E(0, 0, -Hh - 8, ox, oy)] : []), ...arc(b, e, R - 26, -Hh - 10, ox, oy, 40)])} fill="#a5d8f7" /></g>;
  const st = (a: N, r: N, ox: N, oy: N, k: string) => { const p = E(a, r, -Hh - 14, ox, oy); return <g key={k} transform={`translate(${p[0]} ${p[1]})`}><ellipse rx={38} ry={18} fill="#fff" /><path d="M0 -62C36 -62 38 -20 0 2C-38 -20 -36 -62 0 -62Z" fill="#ef4f5f" /><path d="M-20 -60Q0 -78 20 -60Q0 -48 -20 -60Z" fill="#5fb86a" />{[[-12, -36], [10, -40], [0, -20]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={3} ry={4.5} fill="#ffe7a8" />)}</g>; };
  return <><Sv><defs><radialGradient id="b" cx=".4" cy=".4"><stop offset="0" stopColor="#fff4e6" /><stop offset="1" stopColor="#f7cdb5" /></radialGradient><RG id="s" c="#a8604a" a={0.55} /></defs><rect width={W} height={H} fill="url(#b)" /><ellipse cx={cx + 20} cy={cy + 150} rx={650} ry={170} fill="url(#s)" /><ellipse cx={cx} cy={cy + 46} rx={470} ry={196} fill="#d9dff0" /><ellipse cx={cx} cy={cy + 26} rx={470} ry={196} fill="#fff" /><ellipse cx={cx} cy={cy + 20} rx={400} ry={164} fill="#eef2fb" />{ra(30, (i) => { const a = TAU * (i / 30 + t / 30 * 5); return <circle key={i} cx={cx + Math.cos(a) * 436} cy={cy + 23 + Math.sin(a) * 181} r={8} fill={i % 2 ? '#7fc4f0' : '#ff9fb5'} />; })}
    {strips(a1, a0 + TAU > Math.PI * 1.02 ? Math.PI : Math.PI, 0, 0, 'l')}{strips(0, a0, 0, 0, 'r')}{o > 0.005 && <>{face(a0, 0, 0, 0.22, 'fa')}</>}{ic(a1, a0 + TAU, 0, 0, 'top', true)}{[1.9, 2.9, 3.9, 4.9, 5.8].map((a, i) => st(a, R - 90, 0, 0, 's' + i))}{(() => { const p = E(0, 0, -Hh - 14); return null; })()}
    <g>{o > 0.005 && face(a1, dx, dy - o * 30, 0.1, 'pb')}{strips(a0, a1, dx, dy - o * 30, 'p')}{ic(a0, a1, dx, dy - o * 30, 'pt', true)}{st(0.65, R - 100, dx, dy - o * 30, 'ps')}</g>
    {o > 0.5 && ra(5, (i) => { const p = E(0.65, R + 150, -Hh * 0.5, dx, dy); return <path key={i} d={`M${p[0] + 30} ${p[1] - 90 + i * 45}l${50} ${(i - 2) * 16}`} stroke="#ef4f5f" strokeWidth={11} strokeLinecap="round" opacity={(o - 0.5) * 2 * (0.6 + 0.4 * wave(t, 6))} />; })}
  </Sv><Gr a={0.05} /></>; };
