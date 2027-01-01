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

/** Garis luar awan: n bonggol atas elips w x h, tapak rata di y=0. */
const cd = (w: N, h: N, n: N, sd = 1) => { const r = mulberry32(sd), p = ra(n + 1, (i) => { const a = Math.PI * (1 - i / n), k = 0.86 + r() * 0.28; return [Math.cos(a) * w / 2, -Math.pow(Math.max(0, Math.sin(a)), 0.8) * h * (i % n ? k : 1)]; }); p[0][1] = p[n][1] = 0;
  return `M${p[0][0]} 0` + p.slice(1).map((q, i) => { const l = Math.hypot(q[0] - p[i][0], q[1] - p[i][1]) * 0.56; return `A${l} ${l} 0 0 1 ${q[0]} ${q[1]}`; }).join('') + 'Z'; };

/** awan kapas berjahit dengan tampal folder. */
export const U0605QuiltedCloudPatch: React.FC = () => { const t = useT(); const d = cd(820, 400, 7, 9); const St: React.FC<{d: string; c: string; w?: N; v?: N}> = ({d, c, w = 9, v = 1}) => <><path d={d} stroke="#000" strokeOpacity={0.25} strokeWidth={w} fill="none" strokeDasharray="26 12" strokeDashoffset={-38 * v * Math.round(6) * t} transform="translate(3 5)" strokeLinecap="round" /><path d={d} stroke={c} strokeWidth={w} fill="none" strokeDasharray="26 12" strokeDashoffset={-38 * v * 6 * t} strokeLinecap="round" /></>;
  return <><Sv bg="#e6d9c0"><defs><pattern id="l" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#e8dcc5" /><path d="M0 3H12M0 9H12" stroke="#d6c7a8" strokeWidth="2.4" /><path d="M3 0V12M9 0V12" stroke="#f3ead8" strokeWidth="2" opacity=".8" /></pattern><radialGradient id="p" cx=".4" cy=".25" r=".9"><stop offset="0" stopColor="#fff" /><stop offset=".65" stopColor="#e7eef9" /><stop offset="1" stopColor="#b6c6e0" /></radialGradient><pattern id="q" width="120" height="120" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0H120M0 0V120" stroke="#9fb3d4" strokeWidth="5" strokeDasharray="14 9" fill="none" /></pattern><RG id="v" c="#5b4424" a={0.5} /></defs>
    <rect width={W} height={H} fill="url(#l)" /><ellipse cx={690} cy={800} rx={640} ry={90} fill="url(#v)" />
    <g transform={`translate(690 760) scale(${1 + wave(t, 2) * 0.008})`}><path d={d} fill="#7d93bd" transform="translate(8 16)" /><path d={d} fill="url(#p)" /><path d={d} fill="url(#q)" /><path d={d} fill="none" stroke="#3b62b0" strokeWidth={24} strokeLinejoin="round" />{ra(150, (i) => i)[0] === 0 && <path d={d} fill="none" stroke="#6f96e0" strokeWidth={24} strokeDasharray="5 5" strokeLinejoin="round" />}
      <g transform={`translate(-10 -170) rotate(${wave(t, 1) * 2})`}><path d="M-130 90V-80a14 14 0 0 1 14 -14H-40l26 30H116a14 14 0 0 1 14 14V90a14 14 0 0 1 -14 14H-116a14 14 0 0 1 -14 -14Z" fill="#a4332c" transform="translate(5 9)" /><path d="M-130 90V-80a14 14 0 0 1 14 -14H-40l26 30H116a14 14 0 0 1 14 14V90a14 14 0 0 1 -14 14H-116a14 14 0 0 1 -14 -14Z" fill="#d9534a" />{ra(16, (i) => <path key={i} d={`M-122 ${-50 + i * 9.6}H122`} stroke={i % 2 ? '#e8746b' : '#c9443c'} strokeWidth={5} strokeDasharray="30 4" strokeDashoffset={i * 17} />)}<St d="M-112 86V-46H112V86Z" c="#ffe9c9" w={7} v={-1} /></g></g>
    <St d="M1130 700C1300 600 1240 420 1400 380S1700 520 1800 330" c="#d9534a" /><St d="M90 980C400 900 700 1010 1000 940S1600 860 1850 960" c="#3b62b0" v={-1} />
    <g transform={`translate(1800 330) rotate(${-42 + wave(t, 2) * 3})`}><path d="M0 0L150 -7L158 0L150 7Z" fill="#aab4c4" stroke="#6b7688" strokeWidth={2} /><path d="M10 0h22" stroke="#5b6476" strokeWidth={4} /></g>
    {ra(4, (i) => { const x = [200, 1180, 1330, 1700][i], y = [200, 180, 850, 760][i]; return <g key={i} transform={`translate(${x} ${y}) rotate(${i * 20})`}>{ra(4, (j) => <path key={j} d="M-22 0H22" stroke={['#3b62b0', '#d9534a'][i % 2]} strokeWidth={7} strokeLinecap="round" transform={`rotate(${j * 45}) scale(${0.7 + 0.3 * wave(t, 2, i * 0.25)})`} />)}</g>; })}
  </Sv><Gr a={0.07} /></>; };
