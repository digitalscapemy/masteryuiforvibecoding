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

/** fail kad berputar mencari alamat yang betul. */
export const U0704RotaryCardFile: React.FC = () => { const t = useT(); const n = 30, cx = 760, cy = 480, R = 180; const st = (x: N) => { const k = Math.floor(x), f = x - k; return k + es(f * 1.25 - 0.1); }; const ph = st(t * 5) * 6 / n; const cards = ra(n, (i) => { const a = (i / n + ph) * TAU; return {i, a: md(a, TAU)}; });
  const Cd = ({a, i}: {a: N; i: N}) => { const c = Math.cos(a), s = Math.sin(a), y0 = cy - c * R * 0.95, h = c * 190, sh = 0.5 + 0.5 * s; const hl = Math.exp(-((((a > Math.PI ? a - TAU : a)) / 0.16) ** 2)); const w = 330, col = mx(mx('#fffaf0', '#c9b88f', cl(0.5 - s * 0.5)), '#ffe08a', hl * 0.7); const y1 = y0 - h; return <g><path d={pg([[cx - w, y0], [cx + w, y0], [cx + w * (1 + s * 0.05), y1], [cx - w * (1 + s * 0.05), y1]])} fill={col} stroke="#6b5a35" strokeWidth={4} strokeLinejoin="round" /><path d={pg([[cx - w + 40 + (i % 5) * 120, y1], [cx - w + 50 + (i % 5) * 120, y1 - c * 34], [cx - w + 140 + (i % 5) * 120, y1 - c * 34], [cx - w + 150 + (i % 5) * 120, y1]])} fill={['#d9a72e', '#2f6b55', '#c9573a', '#4f8fa8', '#8a6aa0'][i % 5]} stroke="#6b5a35" strokeWidth={4} />{Math.abs(h) > 30 && s >= -0.2 && <><path d={`M${cx - w + 40} ${lp(y0, y1, 0.78)}H${cx - w + 260}`} stroke={['#d9a72e', '#2f6b55', '#c9573a', '#4f8fa8', '#8a6aa0'][i % 5]} strokeWidth={22 * Math.abs(c)} /><path d={`M${cx - w + 40} ${lp(y0, y1, 0.56)}H${cx + w - 60}M${cx - w + 40} ${lp(y0, y1, 0.38)}H${cx + w - 180}M${cx - w + 40} ${lp(y0, y1, 0.2)}H${cx + w - 110}`} stroke="#a89a75" strokeWidth={9 * Math.abs(c)} /></>}</g>; };
  const back = cards.filter((q) => q.a > Math.PI).sort((a, b) => Math.cos(a.a) - Math.cos(b.a)), front = cards.filter((q) => q.a <= Math.PI).sort((a, b) => b.a - a.a).reverse();
  return <><Sv><defs><LG id="s" c={['#2f6b55', '#245445']} /><LG id="k" c={['#3b4250', '#191d26']} /><RG id="sh" c="#0c1f18" a={0.8} /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={1500} cy={300} r={200} fill="#d9a72e" opacity={0.9} /><path d="M1300 300a200 200 0 0 1 400 0Z" fill="#efc65a" opacity={0.6} /><rect y={850} width={W} height={230} fill="#c98a4b" /><rect y={850} width={W} height={14} fill="#e0aa6a" />{ra(6, (i) => <path key={i} d={`M0 ${900 + i * 34}Q900 ${880 + i * 38} 1920 ${904 + i * 32}`} stroke="#a86f38" strokeWidth={4} fill="none" opacity={0.5} />)}<ellipse cx={cx} cy={900} rx={520} ry={50} fill="url(#sh)" />
    <path d={`M${cx - 380} 890L${cx - 350} 520H${cx - 318}L${cx - 300} 890Z`} fill="url(#k)" />{back.map((q) => <Cd key={q.i} a={q.a} i={q.i} />)}<rect x={cx - 360} y={cy - 46} width={720} height={92} rx={46} fill="url(#k)" /><rect x={cx - 340} y={cy - 30} width={680} height={14} rx={7} fill="#6f7a8f" opacity={0.6} />{front.map((q) => <Cd key={q.i} a={q.a} i={q.i} />)}
    <path d={`M${cx - 420} 890L${cx - 384} 500H${cx - 346}L${cx - 330} 890ZM${cx + 420} 890L${cx + 384} 500H${cx + 346}L${cx + 330} 890Z`} fill="url(#k)" /><rect x={cx - 450} y={866} width={900} height={34} rx={14} fill="url(#k)" />{[1, -1].map((s) => <g key={s} transform={`translate(${cx + s * 420} ${cy})`}><rect x={s > 0 ? -40 : -30} y={-70} width={70} height={140} rx={22} fill="#d9a72e" stroke="#6b4f14" strokeWidth={6} />{ra(7, (i) => { const a = (i / 7 + ph * 3) * TAU; return Math.cos(a) > 0 && <path key={i} d={`M${s > 0 ? -36 : -26} ${Math.sin(a) * 62}h62`} stroke="#8a6519" strokeWidth={6} />; })}</g>)}
    <g transform="translate(1560 860)"><path d="M-70 0V-120H70V0Z" fill="#c9573a" /><path d="M-46 -120L-80 -290M-10 -120V-320M26 -120L56 -280" stroke="#fff0c9" strokeWidth={17} strokeLinecap="round" /><path d="M-80 -290l-5 -24M-10 -320v-22M56 -280l5 -22" stroke="#2b2f3a" strokeWidth={9} strokeLinecap="round" /></g>
  </Sv><Gr a={0.08} /></>; };
