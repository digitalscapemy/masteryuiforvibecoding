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

/** glasier dengan blok arkib dalam lapisan ais. */
const TR = (() => { const r = mulberry32(12), g = ra(8, (j) => ra(16, (i) => [420 + i * 106 + (r() - 0.5) * 56, 300 + j * 72 + (r() - 0.5) * 40 - Math.sin(i * 0.52 + 0.4) * 110 * (1 - j / 7)])); const o: {p: N[][]; s: N; j: N}[] = []; for (let j = 0; j < 7; j++) for (let i = 0; i < 15; i++) { o.push({p: [g[j][i], g[j][i + 1], g[j + 1][i]], s: r(), j}, {p: [g[j][i + 1], g[j + 1][i + 1], g[j + 1][i]], s: r(), j}); } return o; })();
export const U0624ColdStorageGlacier: React.FC = () => { const t = useT(); const calve = seg(t, 0.35, 0.55) , back = t > 0.8 ? 0 : 1; const fa = calve * calve;
  return <><Sv><defs><LG id="s" c={['#29427c', '#6c8ec9', '#f5b58c', '#ffe1bd']} o={[0, 0.3, 0.52, 0.6]} /><LG id="w" c={['#4f8fc0', '#123a66', '#0b2346']} /><RG id="g" c="#ff9a4d" a={0.9} m="#fff2d0" /></defs><rect width={W} height={H} fill="url(#s)" />{ra(6, (i) => <path key={i} d={pg([[i * 330 - 200, 800], [i * 330 + 40, 300 + (i * 97 % 170)], [i * 330 + 330, 800]])} fill={i % 2 ? '#5775ab' : '#6a86b8'} />)}{ra(6, (i) => <path key={i} d={pg([[i * 330 + 40, 300 + (i * 97 % 170)], [i * 330 + 330, 800], [i * 330 + 90, 800]])} fill="#41598f" />)}{ra(6, (i) => <path key={i} d={pg([[i * 330 + 40, 300 + (i * 97 % 170)], [i * 330 + 90, 380 + (i * 97 % 170)], [i * 330 + 20, 372 + (i * 97 % 170)], [i * 330 - 12, 388 + (i * 97 % 170)]])} fill="#f3f8ff" />)}
    <rect y={780} width={W} height={300} fill="url(#w)" />
    {TR.map((q, i) => <path key={i} d={pg(q.p)} fill={mx(mx('#f6fdff', '#4fa6d6', cl(q.j / 8 + (q.s - 0.5) * 0.35)), '#1f5f9e', cl((q.j - 4) / 5))} stroke={mx('#dff4ff', '#4fa6d6', q.j / 7)} strokeWidth={1.2} />)}
    {ra(18, (i) => { const x = 620 + (i % 6) * 210 + (Math.floor(i / 6) % 2) * 90, y = 470 + Math.floor(i / 6) * 100, on = 0.35 + 0.65 * Math.max(0, wave(t, 2, i * 0.137)); return <g key={i} transform={`translate(${x} ${y})`}><circle r={74} fill="url(#g)" opacity={on * 0.8} /><path d="M-26 -14L0 -28L26 -14V16L0 30L-26 16Z" fill="#ffb469" opacity={0.55 + on * 0.45} /><path d="M-26 -14L0 -28L26 -14L0 0Z" fill="#ffe7c2" opacity={0.6 + on * 0.4} /><path d="M0 0L26 -14V16L0 30Z" fill="#d8702f" opacity={0.7} /><path d="M-60 -50L10 40M-10 -60L60 30" stroke="#fff" strokeWidth={3} opacity={0.35} /></g>; })}
    <path d="M360 820L470 700L2000 780V860H360Z" fill="#8fcdea" opacity={0.25} />
    <g transform={`translate(${-fa * 60} ${fa * 290}) rotate(${-fa * 26} 420 760)`} opacity={t < 0.35 ? seg(t, 0.06, 0.2) : 1 - seg(t, 0.5, 0.56)}><path d="M360 790L400 560L470 520L500 790Z" fill="#a8dcf2" /><path d="M400 560L470 520L440 660Z" fill="#f0fbff" /><path d="M440 660L500 790L360 790Z" fill="#5fb0da" /></g>
    {ra(14, (i) => { const k = cl((t - 0.5) / 0.14), a = -0.4 - i * 0.17; return k > 0 && k < 1 && <circle key={i} cx={390 + Math.cos(a) * k * 190} cy={800 + Math.sin(a) * k * 230 + k * k * 210} r={9 * (1 - k)} fill="#fff" />; })}{[0, 1, 2].map((i) => { const k = cl((t - 0.52 - i * 0.05) / 0.3); return k > 0 && k < 1 && <ellipse key={i} cx={390} cy={830} rx={60 + k * 420} ry={10 + k * 60} fill="none" stroke="#dff4ff" strokeWidth={5} opacity={1 - k} />; })}
    {ra(30, (i) => <rect key={i} x={(i * 211 % 1920) + wave(t, 1, i * 0.1) * 20} y={830 + (i * 37 % 230)} width={70 + i * 17 % 120} height={4} rx={2} fill="#bfe6f7" opacity={0.3 + 0.2 * wave(t, 2, i * 0.2)} />)}
    {ra(5, (i) => { const x = md(i * 0.23 - t) * 2200 - 140, y = 880 + i * 34; return <g key={i} transform={`translate(${x} ${y + wave(t, 2, i * 0.3) * 5}) scale(${0.6 + i * 0.16})`}><path d="M-80 0L-30 -50L20 -30L50 -64L90 0Z" fill="#e9f8ff" /><path d="M20 -30L50 -64L90 0H10Z" fill="#86c6e6" /><path d="M-80 0H90L50 34H-40Z" fill="#3d86b4" opacity={0.6} /></g>; })}
  </Sv><Gr a={0.05} /></>; };
