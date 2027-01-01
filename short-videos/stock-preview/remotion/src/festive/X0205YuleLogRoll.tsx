import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Lengkung licin Catmull-Rom melalui titik. */
const S = (p: number[][], z = true) => { const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** kek gulung kayu balak | lembaran span bergolek jadi gulungan krim | papan kayu | sisi | claymation-look | coklat tua, krim | atas */
export const X0205YuleLogRoll: React.FC = () => {
  const t = useT();
  const k = win(t, 0.08, 0.5, 0.68, 0.96), th = 46, L = 1160, x0 = 380, gy = 850, roll = L * k;
  // jejari lingkaran Archimedes yang menelan panjang `roll`
  const rr = 34 + Math.sqrt((roll * th) / Math.PI), cx = x0 + roll, turns = rr / th, base = gy;
  const sp = (off: number) => { const m = Math.max(8, Math.ceil(turns * 28)); return N(m + 1).map((i) => { const a = (i / m) * turns * TAU, r = Math.max(0, rr - off - (a / TAU) * th); return [cx + r * Math.sin(a), base - rr + r * Math.cos(a)]; }); };
  const right = x0 + L + 20, flat = right - cx;
  const dust = rnd(9, 70, 4), deco = seg(t, 0.5, 0.58) - seg(t, 0.64, 0.69);
  return <Sv bg="#f3d9bf"><defs><R id="b" x={0.5} y={0.55} r={0.75} s="0 #fff1de, .6 #f2d3b3, 1 #d9a77e" /><G id="bd" v s="0 #c98b55, 1 #9c6234" /><G id="cho" v s="0 #7c4526, 1 #4c2412" /></defs>
    <rect width={W} height={H} fill="url(#b)" /><path d="M0 930H1920V1080H0Z" fill="#b98a66" /><path d="M0 930H1920V942H0Z" fill="#d6aa84" />
    <ellipse cx={960} cy={946} rx={860} ry={26} fill="#5d3416" opacity={0.35} /><rect x={170} y={868} width={1580} height={66} rx={33} fill="url(#bd)" /><rect x={190} y={872} width={1540} height={12} rx={6} fill="#e3ac77" />{N(5).map((i) => <path key={i} d={`M${240 + i * 300} ${905 + (i % 2) * 8}q110 -10 220 0`} stroke="#7d4a24" strokeWidth={4} fill="none" opacity={0.6} />)}
    <rect x={250} y={848} width={1420} height={22} rx={4} fill="#fffaf0" /><path d="M250 848L232 838L250 870ZM1670 848L1690 836L1670 870Z" fill="#efe2cc" />
    {flat > 4 && <g><rect x={cx - 2} y={gy - th + 4} width={flat} height={th - 4} rx={9} fill="url(#cho)" /><path d={S([[cx, gy - th + 6], ...N(13).map((i) => [cx + (flat * (i + 0.5)) / 13, gy - th - 11 - 6 * Math.sin(i * 2.1)]), [right - 4, gy - th + 6]], false) + `V${gy - th + 16}H${cx}Z`} fill="#fff6e6" />{N(24).map((i) => { const x = right - 20 - i * 48; return x > cx + 20 ? <circle key={i} cx={x} cy={gy - 16 - (i % 3) * 8} r={4} fill="#a3663c" opacity={0.7} /> : null; })}</g>}
    <ellipse cx={cx} cy={gy + 4} rx={rr * 0.8} ry={10} fill="#4c2412" opacity={0.35} />
    <circle cx={cx} cy={base - rr} r={rr + 2} fill="#fff1da" /><path d={P(sp(th * 0.32), false)} stroke="#5b2c16" strokeWidth={th * 0.64} fill="none" strokeLinecap="round" /><path d={P(sp(th * 0.16), false)} stroke="#87502f" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
    <circle cx={cx} cy={base - rr} r={rr + 4} stroke="#3d1b0c" strokeWidth={12} fill="none" /><path d={`M${cx - rr * 0.72} ${base - rr * 1.72}A${rr} ${rr} 0 0 1 ${cx - 10} ${base - rr * 2}`} stroke="#b87a50" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.8} />
    <g transform={tr(cx, base - rr * 2 - 2, Math.max(0.001, deco))}>{[-1, 1].map((s) => <path key={s} d="M0 0Q30 -14 44 -46Q58 -30 84 -40Q82 -14 110 -4Q84 10 76 30Q52 14 30 26Q24 8 0 0Z" fill={s < 0 ? '#2f8a53' : '#3aa163'} transform={`scale(${s} 1) rotate(-14)`} />)}{[[-12, -8], [13, -10], [1, -28]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={15} fill="#d22f35" /><circle cx={x - 4} cy={y - 5} r={4} fill="#fff" opacity={0.8} /></g>)}</g>
    {dust.map((d, i) => { const q = fr(d[1] + t * 2), x = 250 + d[0] * 1420; return <circle key={i} cx={x + 16 * wave(t, 1, d[2])} cy={500 + q * 350} r={1.5 + d[3] * 3.5} fill="#fffdf5" opacity={Math.sin(q * Math.PI) * 0.85} />; })}
  </Sv>;
};
