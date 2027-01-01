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

const mk = (cx: N, cy: N, s: N) => (x: N, y: N, z = 0): N[] => [cx + (x - y) * 0.866 * s, cy + (x + y) * 0.5 * s - z * s];
type Is = ReturnType<typeof mk>;
const Bx: React.FC<{I: Is; x: N; y: N; z?: N; w: N; d: N; h: N; c: string; l?: string; r?: string; st?: string; sw?: N}> = ({I, x, y, z = 0, w, d, h, c, l, r, st, sw = 1.5}) => (
  <g stroke={st} strokeWidth={st ? sw : 0} strokeLinejoin="round">
    <path d={pg([I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)])} fill={l ?? mx(c, '#1a1440', 0.22)} />
    <path d={pg([I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)])} fill={r ?? mx(c, '#1a1440', 0.42)} />
    <path d={pg([I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)])} fill={c} />
  </g>
);
/** Matriks untuk melukis atas muka iso: a=atas, l=kiri (muka y+d), r=kanan (muka x+w). */
const fc = (I: Is, k: 'a' | 'l' | 'r', x: N, y: N, z: N) => { const o = I(x, y, z), u = k === 'r' ? I(x, y + 1, z) : I(x + 1, y, z), v = k === 'a' ? I(x, y + 1, z) : I(x, y, z - 1); return `matrix(${u[0] - o[0]} ${u[1] - o[1]} ${v[0] - o[0]} ${v[1] - o[1]} ${o[0]} ${o[1]})`; };

/** tali sawat kotak melalui tiga mesin bina, uji, hantar. */
export const U0654StageStampLine: React.FC = () => { const t = useT(); const I = mk(560, 250, 52); const C = ['#cfc8e8', '#ffc95c', '#7fdcc0', '#ff8f9f'], n = 9, v = md(t * 4); const mc = [3.2, 8, 12.8], cyc = Math.max(0, Math.sin(Math.PI * cl((md(t * 4) - 0.28) / 0.4)));
  return <><Sv><defs><LG id="s" c={['#e9e2fb', '#cdeee6']} /><RG id="sh" c="#8d80bd" a={0.45} /></defs><rect width={W} height={H} fill="url(#s)" /><ellipse cx={920} cy={790} rx={1000} ry={260} fill="url(#sh)" transform="rotate(14 920 790)" />
    {ra(5, (i) => <Bx key={i} I={I} x={-1 + i * 4.6} y={2.1} z={-1.2} w={0.5} d={1.6} h={1.3} c="#a79ad6" />)}<Bx I={I} x={-3} y={2} z={0} w={22} d={2} h={0.55} c="#5f5794" />{ra(46, (i) => { const x = -3 + md(i / 46 + t * 20 / 46) * 22; return <path key={i} d={pg([I(x, 2.08, 0.56), I(x, 3.92, 0.56)], false)} stroke="#7d74b8" strokeWidth={4} />; })}
    {(() => { const items: {x: N; g: React.ReactNode}[] = []; mc.forEach((m, k) => items.push({x: m + 0.2, g: <g key={'b' + k}><Bx I={I} x={m} y={0.4} z={-1} w={2.2} d={1.2} h={6.2} c={['#ffc95c', '#7fdcc0', '#ff8f9f'][k]} /></g>})); ra(n, (i) => { const x = -3.4 + (i + v) * 2.4, st = mc.filter((m) => x > m + 0.45).length, sq = mc.some((m) => Math.abs(x - m - 0.35) < 0.5) ? cyc : 0; const c = C[st]; items.push({x: x + 1.9, g: <g key={'i' + i} opacity={cl(Math.min((x + 3.4) * 2, (18.1 - x) * 1.2))}><Bx I={I} x={x} y={2.35} z={0.58} w={1.3} d={1.3} h={1.3 - sq * 0.22} c={c} /><g transform={fc(I, 'l', x, 3.65, 1.88 - sq * 0.22)}>{st > 0 && <path d={st === 3 ? 'M.3 .7L.56 .95L1 .35' : st === 2 ? 'M.3 .4H1M.3 .65H1M.3 .9H.7' : 'M.35 .35H.95V.95H.35Z'} stroke="#fff" strokeWidth={0.13} fill="none" strokeLinecap="round" strokeLinejoin="round" />}</g></g>}); });
      mc.forEach((m, k) => items.push({x: m + 2.05, g: <g key={'m' + k}><Bx I={I} x={m + 0.1} y={0.9} z={4.2} w={2} d={2.9} h={1} c={['#ffe09a', '#a8ecd8', '#ffb6c0'][k]} /><Bx I={I} x={m + 0.8} y={2.7} z={3.6 - cyc * 1.15} w={0.6} d={0.6} h={0.7 + cyc * 1.15} c="#8d86bd" /><Bx I={I} x={m + 0.35} y={2.3} z={3.2 - cyc * 1.15} w={1.5} d={1.4} h={0.42} c="#fff" /><g transform={fc(I, 'l', m + 0.1, 3.8, 5.2)}><rect x={0.3} y={0.25} width={1.4} height={0.5} rx={0.14} fill="#4b4380" /><rect x={0.38} y={0.34} width={1.24 * md(t * 4)} height={0.32} rx={0.1} fill={['#ffc95c', '#7fdcc0', '#ff8f9f'][k]} /></g></g>})); return items.sort((a, b) => a.x - b.x).map((q) => q.g); })()}
    {ra(3, (i) => { const x = 16.4 + (i % 2) * 1.5, y = 6.5 + Math.floor(i / 2) * 1.5; return <Bx key={i} I={I} x={x - 2} y={y} z={-1} w={1.3} d={1.3} h={1.3} c="#ff8f9f" />; })}
  </Sv><Gr a={0.05} /></>; };
