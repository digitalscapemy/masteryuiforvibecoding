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

const Cv: React.FC<{t: N; d: (c: CanvasRenderingContext2D, t: N) => void}> = ({t, d}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); d(c, t); });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

/** mesin CNC mengukir tetingkap pelayar pada papan kayu. */
const TP: N[][] = [[-330, -210], [330, -210], [330, 210], [-330, 210], [-330, -210], [-330, -130], [330, -130], [330, -80], [-20, -80], [-20, 150], [-270, 150], [-270, -80], [-20, -80], [60, -80], [270, -80], [270, -30], [60, -30], [60, 30], [270, 30], [270, 80], [60, 80], [60, 130], [200, 130]];
export const U0673CncCarveWindow: React.FC = () => { const t = useT(); const LL = TP.slice(1).map((p, i) => Math.hypot(p[0] - TP[i][0], p[1] - TP[i][1])), S = LL.reduce((a, b) => a + b); const q = t < 0.84 ? t / 0.84 : 1; const pts: N[][] = [TP[0]]; let d = q * S, i = 0; while (i < LL.length && d > LL[i]) { d -= LL[i]; pts.push(TP[++i]); } if (i < LL.length) pts.push([lp(TP[i][0], TP[i + 1][0], d / LL[i]), lp(TP[i][1], TP[i + 1][1], d / LL[i])]); let c = pts[pts.length - 1]; const back = seg(t, 0.86, 0.98); if (t > 0.84) c = [lp(c[0], TP[0][0], back), lp(c[1], TP[0][1], back)]; const lift = t > 0.84 ? Math.sin(Math.PI * cl((t - 0.84) / 0.15)) * 60 : 0, fade = 1 - seg(t, 0.87, 0.97); const pj = (x: N, y: N) => [900 + x * 1.1 + y * 0.18, 640 + y * 0.72 - x * 0.04]; const C = pj(c[0], c[1]); const pth = (p: N[][]) => pg(p.map((z) => pj(z[0], z[1])), false);
  return <><Sv><defs><LG id="s" c={['#3a3f45', '#22262b']} /><LG id="w" c={['#8a5a38', '#6f4327', '#87573a']} h /><LG id="m" c={['#9aa3ad', '#f2f5f8', '#7f8993']} h /><RG id="g" c="#c9ff5a" a={0.8} /></defs><rect width={W} height={H} fill="url(#s)" />{ra(13, (k) => <path key={k} d={pg([[k * 180 - 100, 400], [k * 260 - 660, 1080]], false)} stroke="#15181b" strokeWidth={12} opacity={0.6} />)}
    <path d={pg([pj(-470, -310), pj(470, -310), pj(470, 310), pj(-470, 310)])} fill="#0e1012" opacity={0.5} transform="translate(20 46)" /><path d={pg([pj(-470, 310), pj(470, 310), [pj(470, 310)[0], pj(470, 310)[1] + 44], [pj(-470, 310)[0], pj(-470, 310)[1] + 44]])} fill="#4d2c17" /><path d={pg([pj(470, -310), pj(470, 310), [pj(470, 310)[0], pj(470, 310)[1] + 44], [pj(470, -310)[0], pj(470, -310)[1] + 44]])} fill="#3c2110" /><path d={pg([pj(-470, -310), pj(470, -310), pj(470, 310), pj(-470, 310)])} fill="url(#w)" />
    {ra(22, (k) => <path key={k} d={pg(ra(24, (j) => pj(-466 + j * 40.5, -300 + k * 28 + Math.sin(j * 0.35 + k * 0.5) * (5 + k % 4 * 3))), false)} stroke="#4d2c17" strokeWidth={2.5} fill="none" opacity={0.45} />)}
    <g opacity={fade} fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={pth(pts)} stroke="#2f190b" strokeWidth={22} /><path d={pth(pts)} stroke="#e2b88a" strokeWidth={9} transform="translate(2 6)" /></g>
    <g transform={`translate(0 ${pj(0, c[1])[1] - 640})`}><rect x={120} y={200} width={1560} height={96} rx={12} fill="url(#m)" opacity={0.0} /></g><g transform={`translate(0 ${(C[1] - 640) * 1})`}><rect x={80} y={170} width={56} height={440} rx={10} fill="#59626c" /><rect x={1700} y={170} width={56} height={440} rx={10} fill="#3f474f" /><rect x={80} y={170} width={1676} height={96} rx={14} fill="#6d7782" /><rect x={80} y={180} width={1676} height={14} fill="#dfe5ea" opacity={0.6} /><rect x={80} y={236} width={1676} height={10} fill="#39404a" /></g>
    <circle cx={C[0]} cy={C[1]} r={170} fill="url(#g)" opacity={0.5 * fade + 0.2} /><g transform={`translate(${C[0]} ${C[1] - lift})`}><path d="M-9 -4L-11 -110H11L9 -4L0 4Z" fill="url(#m)" />{ra(4, (k) => <path key={k} d={`M-10 ${-20 - k * 22 - md(t * 40) * 22}l20 -10`} stroke="#4a525b" strokeWidth={4} />)}<path d="M-34 -110H34V-150H-34Z" fill="#39404a" /><rect x={-74} y={-420} width={148} height={272} rx={16} fill="#2b3138" /><rect x={-74} y={-420} width={148} height={272} rx={16} fill="none" stroke="#c9ff5a" strokeWidth={5} />{ra(6, (k) => <path key={k} d={`M-52 ${-250 + k * 15}H52`} stroke="#4a525b" strokeWidth={6} />)}<rect x={-44} y={-390} width={88} height={76} rx={9} fill="#101418" /><path d={`M-34 ${-352}` + ra(8, (k) => `L${-34 + (k + 1) * 8.5} ${-352 + wave(t, 12, k * 0.21) * 18}`).join('')} stroke="#c9ff5a" strokeWidth={4} fill="none" /></g></Sv>
    <Cv t={t} d={(g) => { const r = mulberry32(3); if (t > 0.85) return; for (let k = 0; k < 90; k++) { const p = md(r() + t * (8 + Math.floor(r() * 5))), a = -Math.PI * r(), v = 60 + r() * 240; const x = C[0] + Math.cos(a) * v * p, y = C[1] + Math.sin(a) * v * p * 0.7 + p * p * 190; g.globalAlpha = (1 - p) * Math.min(1, t * 20, (0.85 - t) * 30); g.fillStyle = ['#e2b88a', '#c98f5c', '#f4dcb8'][k % 3]; g.save(); g.translate(x, y); g.rotate(p * 14 + k); g.fillRect(-7, -3, 14, 5); g.restore(); } }} /></>; };
