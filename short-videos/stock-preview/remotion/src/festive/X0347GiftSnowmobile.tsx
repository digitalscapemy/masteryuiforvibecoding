import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Titik bintang: n bucu, jejari luar/dalam, putaran rad. */
const star = (x: number, y: number, r: number, q: number, n = 5, a = 0) => N(n * 2).map((i) => { const w = a - Math.PI / 2 + (i * Math.PI) / n, k = i % 2 ? q : r; return [x + k * Math.cos(w), y + k * Math.sin(w)]; });
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;
/** Salji/zarah: [x, y, saiz, opacity] jatuh berkala n butir. */
const fall = (t: number, s: number, n: number, x0 = 0, x1 = 1920, y0 = -20, y1 = 1100, sway = 30) => rnd(s, n, 5).map(([a, b, c, d, e]) => { const k = fr(b + t * (1 + Math.floor(d * 2))), q = Math.min(1, k * 8, (1 - k) * 8); return [lp(x0, x1, a) + sway * Math.sin(TAU * (t * (1 + Math.floor(e * 2)) + c)), lp(y0, y1, k), 1.5 + c * 4, q]; });
const Snow: React.FC<{p: number[][]; c?: string; k?: number; o?: number}> = ({p, c = '#fff', k = 1, o = 0.9}) => <g fill={c}>{p.map((q, i) => <circle key={i} cx={q[0].toFixed(1)} cy={q[1].toFixed(1)} r={(q[2] * k).toFixed(2)} opacity={(q[3] * o).toFixed(2)} />)}</g>;

/** motosalji menarik treler hadiah | trek berputar, melompat bukit | bukit salji | sisi | speed-line anime | biru elektrik, merah | atas */
export const X0347GiftSnowmobile: React.FC = () => {
  const t = useT();
  const hl = (x: number) => 800 - 120 * Math.max(0, Math.sin(((x / 1920) * 2 + t * 4) * Math.PI)) ** 2 * 0.9, pan = (k: number, x: number, p: number) => fr(x / p - t * k) * p - 320;
  const jy = (p: number) => { const u = fr(t * 2 + p), k = cl((u - 0.3) / 0.55); return [-210 * 4 * k * (1 - k), k > 0 && k < 1 ? (k - 0.45) * 44 : 0, k]; }, [a1, r1, k1] = jy(0), [a2, r2] = jy(-0.07), gy = 800;
  return <Sv bg="#8fd0ff"><defs><G id="b" v s="0 #2f7fe0, .5 #8fd0ff, .75 #e6f7ff, 1 #fff" /><G id="bl" v s="0 #4fc0ff, .5 #1f6ff0, 1 #0f3fb0" /></defs><rect width={W} height={H} fill="url(#b)" />{N(16).map((i) => { const y = 40 + i * 48, k = fr(i * 0.37 + t * (4 + (i % 3))); return <path key={i} d={`M${2100 - k * 2700} ${y}h${300 + (i % 4) * 160}l-60 ${5 + (i % 3) * 3}h${-240 - (i % 4) * 160}z`} fill="#fff" opacity={0.35} />; })}
    {N(5).map((i) => <g key={i} transform={tr(pan(1, i * 520, 2600), 700, 1 + (i % 2) * 0.3)}><path d="M-280 60L-60 -220L10 -140L90 -260L300 60Z" fill="#7fb5ec" /><path d="M-60 -220L10 -140L-20 -90L-50 -130L-90 -110L-130 -130ZM90 -260L160 -154L110 -180L80 -130L44 -192Z" fill="#fff" /></g>)}{N(8).map((i) => <path key={i} d="M0 -210L50 -120H26L76 -30H30L92 40H-92L-30 -30H-76L-26 -120H-50Z" fill="#1f5fb0" transform={tr(pan(3, i * 340, 2720), 770, 0.9 + (i % 3) * 0.2)} />)}
    <path d="M0 760Q480 700 960 760T1920 750V1080H0Z" fill="#fff" />{N(4).map((i) => { const x = pan(4, i * 640 + 200, 2560); return <path key={i} d={`M${x - 220} 880Q${x - 60} 870 ${x} 790Q${x + 30} 770 ${x + 60} 810Q${x + 130} 880 ${x + 300} 884Z`} fill="#e3f1fc" />; })}<path d="M0 870H1920V1080H0Z" fill="#f4faff" />{N(12).map((i) => <path key={i} d={`M${pan(6, i * 220, 2640)} ${900 + (i % 4) * 44}h${120 + (i % 3) * 70}`} stroke="#c3def5" strokeWidth={10} strokeLinecap="round" />)}
    <ellipse cx={1120} cy={892} rx={260 + a1 * 0.4} ry={16} fill="#7fa8d6" opacity={0.6} /><ellipse cx={560} cy={892} rx={210 + a2 * 0.4} ry={14} fill="#7fa8d6" opacity={0.6} />
    {a1 > -4 && N(22).map((i) => { const k = fr(i / 22 + t * 7); return <path key={i} d={P(star(0, 0, 30 * (1 - k) + 10, 14, 5))} fill={i % 3 ? '#fff' : '#a9d6fa'} transform={tr(900 - 420 * k, 870 - Math.sin(k * 2.4) * (80 + (i % 5) * 34), 1, k * 200 + i * 40)} opacity={1 - k} />; })}
    <path d={`M700 ${830 + a2}L880 ${820 + a1}`} stroke="#1a2450" strokeWidth={14} strokeLinecap="round" /><g transform={`translate(560 ${880 + a2}) rotate(${r2})`} stroke="#1a2450" strokeWidth={7} strokeLinejoin="round"><path d="M-170 0H150Q180 0 184 -28" fill="none" strokeWidth={15} strokeLinecap="round" /><path d="M-160 -34H150L136 -84H-150Z" fill="#ff5a5f" />{[[-90, 110, 100, '#ffd23c', '#ff5a5f'], [20, 100, 130, '#fff', '#2f9a8a'], [106, 70, 80, '#b06ff0', '#fff'], [-40, 90, 80, '#3fd0a0', '#fff']].map(([x, w, h, c, q], i) => { const y = i === 3 ? -188 : -84; return <g key={i} transform={`translate(${x} ${y + (i === 3 ? 0 : 0)}) rotate(${-r2 * 0.25})`}><rect x={-(+w) / 2} y={-(+h)} width={+w} height={+h} fill={String(c)} /><rect x={-9} y={-(+h)} width={18} height={+h} fill={String(q)} strokeWidth={0} /></g>; })}<path d="M-150 -84H140" /></g>
    <g transform={`translate(1120 ${880 + a1}) rotate(${r1})`} stroke="#1a2450" strokeWidth={7} strokeLinejoin="round"><path d="M-236 -58H0Q40 -56 44 -26Q40 0 0 0H-220Q-262 -4 -262 -30Q-258 -58 -236 -58Z" fill="#2b3352" />{N(17).map((i) => { const k = fr(i / 17 + t * 24 / 1) * 2, x = k < 1 ? -240 + 260 * k : 20 - 260 * (k - 1), y = k < 1 ? 2 : -60; return <rect key={i} x={x - 6} y={y - 5} width={12} height={10} fill="#8f9cc4" strokeWidth={2} />; })}{[-210, -130, -50, 12].map((x) => <circle key={x} cx={x} cy={-29} r={18} fill="#8f9cc4" />)}<path d="M120 -2H250Q286 -4 290 -34" fill="none" stroke="#1a2450" strokeWidth={17} strokeLinecap="round" /><path d="M150 -14L110 -90M196 -14L160 -80" strokeWidth={13} />
      <path d="M-230 -84Q-210 -130 -150 -130H-20L60 -190Q100 -210 150 -190L270 -110Q290 -90 262 -72L130 -56H-190Q-230 -60 -230 -84Z" fill="url(#bl)" /><path d="M-214 -132Q-120 -176 -30 -136L-20 -116H-210Z" fill="#1a2450" /><path d="M60 -190L110 -280Q150 -270 170 -180Z" fill="#cdf2ff" opacity={0.85} /><path d="M20 -160L70 -236" strokeWidth={11} /><path d="M52 -240L92 -228" strokeWidth={17} strokeLinecap="round" /><path d="M110 -170L240 -96L140 -84Z" fill="#fff" /><path d="M-200 -84H110L160 -72" stroke="#ffe14a" strokeWidth={10} fill="none" /><path d="M250 -106L280 -96L262 -84Z" fill="#fff6b0" /><path d="M268 -98L560 -150V-30Z" fill="#fff6b0" stroke="none" opacity={0.4} /></g>
    {k1 > 0 && k1 < 1 && N(9).map((i) => <circle key={i} cx={880 - i * 46 - 200 * k1} cy={870 + a1 * (0.9 - i * 0.1) + i * 8} r={(24 - i * 2) * (1 - k1)} fill="#fff" />)}<Snow p={fall(t, 5, 60)} k={1.6} />
  </Sv>;
};
