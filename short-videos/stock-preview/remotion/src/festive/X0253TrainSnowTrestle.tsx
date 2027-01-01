import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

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
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;
/** Salji/zarah: [x, y, saiz, opacity] jatuh berkala n butir. */
const fall = (t: number, s: number, n: number, x0 = 0, x1 = 1920, y0 = -20, y1 = 1100, sway = 30) => rnd(s, n, 5).map(([a, b, c, d, e]) => { const k = fr(b + t * (1 + Math.floor(d * 2))), q = Math.min(1, k * 8, (1 - k) * 8); return [lp(x0, x1, a) + sway * Math.sin(TAU * (t * (1 + Math.floor(e * 2)) + c)), lp(y0, y1, k), 1.5 + c * 4, q]; });
const Snow: React.FC<{p: number[][]; c?: string; k?: number; o?: number}> = ({p, c = '#fff', k = 1, o = 0.9}) => <g fill={c}>{p.map((q, i) => <circle key={i} cx={q[0].toFixed(1)} cy={q[1].toFixed(1)} r={(q[2] * k).toFixed(2)} opacity={(q[3] * o).toFixed(2)} />)}</g>;

/** kereta mainan atas jambatan kekuda tinggi | melintasi gaung kertas bersalji | gaung | sisi | papercut | navy, emas | atas */
export const X0253TrainSnowTrestle: React.FC = () => {
  const t = useT();
  const wx = -700 + fr(t) * 3400, deck = 560, car = (x: number, c: string, i: number) => <g key={i} transform={`translate(${x} ${deck - 8 + 1.5 * wave(t, 20, i * 0.3)})`}>{i === 0 ? <><path d="M-110 -30H100V-84H10V-146H-110Z" fill="#071029" opacity={0.4} transform="translate(8 8)" /><path d="M-10 -94H84Q108 -94 108 -62V-26H-10Z" fill={c} /><path d="M-112 -150H-6V-26H-112Z" fill="#f2c45a" /><path d="M-122 -162H6V-146H-122Z" fill="#fff0c4" /><rect x={-92} y={-128} width={60} height={46} fill="#fff6d8" /><path d="M54 -94V-142H44L40 -160H92L88 -142H78V-94Z" fill="#fff0c4" /><path d="M108 -40L140 -18H100Z" fill="#fff0c4" /><circle cx={100} cy={-62} r={11} fill="#fffbe6" /><path d={`M108 -62L${420} -110V-10Z`} fill="#fff0b8" opacity={0.25} /></> : <><path d="M-96 -112H96V-26H-96Z" fill={c} /><path d="M-106 -126H106V-108H-106Z" fill="#fff0c4" />{[-64, -14, 36].map((q) => <rect key={q} x={q} y={-94} width={32} height={34} fill="#ffe9a4" />)}<path d="M96 -36H124" stroke="#f2c45a" strokeWidth={8} /></>}{(i === 0 ? [-78, -24, 30, 76] : [-60, 60]).map((q) => <g key={q} transform={`translate(${q} -16) ${rot(360 * fr(t) * 22)}`}><circle r={18} fill="#0d1a3d" stroke="#f2c45a" strokeWidth={5} /><path d="M-15 0H15M0 -15V15" stroke="#f2c45a" strokeWidth={3.5} /></g>)}</g>;
  const ly = (d: string, c: string) => <><path d={d} fill="#050b20" opacity={0.4} transform="translate(0 -12)" /><path d={d} fill={c} /></>, tree = (x: number, y: number, s: number, c: string) => <path key={`${x}`} d="M0 -170L44 -100H24L64 -40H34L80 20H-80L-34 -40H-64L-24 -100H-44Z" fill={c} transform={tr(x, y, s)} />;
  return <Sv bg="#142350"><defs><G id="b" v s="0 #0c1638, .6 #24407e, 1 #4a6bb0" /></defs><rect width={W} height={H} fill="url(#b)" />
    <circle cx={1480} cy={230} r={128} fill="#f9e3a0" opacity={0.16} /><circle cx={1480} cy={230} r={92} fill="#fbe9b4" /><circle cx={1452} cy={204} r={16} fill="#eacf85" /><circle cx={1504} cy={256} r={22} fill="#eacf85" />
    {rnd(5, 50, 4).map((q, i) => <path key={i} d={P(star(q[0] * 1920, q[1] * 430, 5 + q[2] * 8, 2, 4))} fill="#f9e3a0" opacity={0.5 + 0.45 * wave(t, 1 + (i % 3), q[3])} />)}
    {ly('M0 520L220 300L380 440L620 240L860 470L1080 330L1300 480L1560 290L1760 430L1920 330V1080H0Z', '#31508f')}<path d="M220 300L290 362L236 350L200 380L170 350ZM620 240L700 318L640 306L590 340L556 300ZM1560 290L1640 360L1576 350L1530 384L1500 346Z" fill="#dfe8fb" />
    {ly('M0 640Q200 560 380 620Q520 660 600 1080H0ZM1920 620Q1700 560 1540 630Q1400 680 1330 1080H1920Z', '#223c78')}{[60, 190, 320].map((x, i) => tree(x, 620 + i * 10, 0.7 + i * 0.1, '#182c60'))}{[1620, 1740, 1870].map((x, i) => tree(x, 630 - i * 8, 0.8 + (i % 2) * 0.2, '#182c60'))}
    <path d="M560 1080Q720 930 960 980T1400 1080Z" fill="#8fb0e6" />{N(6).map((i) => <path key={i} d={`M${700 + fr(i * 0.37 + t) * 520} ${1010 + i * 11}h${60 + i * 8}`} stroke="#e6effd" strokeWidth={5} strokeLinecap="round" opacity={0.7} />)}
    <g stroke="#071029" opacity={0.35} strokeWidth={14} transform="translate(10 12)"><path d="M360 590H1560" /></g>{N(7).map((i) => { const x = 420 + i * 180, b = 1080 - 190 * Math.abs((i - 3) / 3) ** 2 * 1.0, h = b - deck; return <g key={i} stroke="#c98a3a" strokeWidth={13} fill="none" strokeLinecap="round"><path d={`M${x - 16} ${deck + 24}L${x - 44} ${b}M${x + 16} ${deck + 24}L${x + 44} ${b}`} />{N(4).map((k) => { const y0 = deck + 50 + (k * (h - 60)) / 4, w = 20 + (k / 4) * 26; return <path key={k} d={`M${x - w} ${y0}H${x + w}M${x - w} ${y0}L${x + w + 6} ${y0 + (h - 60) / 4}M${x + w} ${y0}L${x - w - 6} ${y0 + (h - 60) / 4}`} strokeWidth={6} stroke="#e8b25c" />; })}{i < 6 && <path d={`M${x + 20} ${deck + 130}L${x + 160} ${deck + 30}M${x + 20} ${deck + 30}L${x + 160} ${deck + 130}M${x + 24} ${deck + 130}H${x + 156}`} strokeWidth={6} stroke="#e8b25c" />}</g>; })}
    <rect x={-20} y={deck} width={1960} height={26} fill="#a86a28" /><rect x={-20} y={deck} width={1960} height={8} fill="#f6d28a" />{N(50).map((i) => <rect key={i} x={i * 40} y={deck + 26} width={18} height={8} fill="#7a4818" />)}
    {[0, 1, 2, 3].map((i) => car(wx - i * 222, ['#d8433a', '#3aa17e', '#d8433a', '#6c7fe0'][i], i))}{N(9).map((i) => { const k = i / 9 + fr(t * 20) / 9, x = wx + 66 - k * 460; return <circle key={i} cx={x} cy={deck - 190 - k * 120} r={16 + k * 48} fill="#eef4ff" opacity={0.7 * (1 - k) * cl(k * 8)} />; })}
    {ly('M0 760Q160 690 300 800Q400 900 420 1080H0ZM1920 740Q1760 700 1640 810Q1540 900 1520 1080H1920Z', '#eaf1fd')}{[70, 230].map((x, i) => tree(x, 800 + i * 70, 1.1 - i * 0.2, '#f2c45a'))}{[1700, 1850].map((x, i) => tree(x, 860 - i * 60, 0.9 + i * 0.25, '#f2c45a'))}
    <Snow p={fall(t, 8, 90)} k={1.2} />
  </Sv>;
};
