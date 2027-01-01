import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Titik bintang: n bucu, jejari luar/dalam, putaran rad. */
const star = (x: number, y: number, r: number, q: number, n = 5, a = 0) => N(n * 2).map((i) => { const w = a - Math.PI / 2 + (i * Math.PI) / n, k = i % 2 ? q : r; return [x + k * Math.cos(w), y + k * Math.sin(w)]; });
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** meja putar lokomotif mainan | landasan berputar, loko keluar masuk depoh kipas | depoh | tepat atas | top-down flat | hijau, merah | sisi */
export const X0252TrainTurntable: React.FC = () => {
  const t = useT();
  const cx = 1180, cy = 620, n = 4, c = Math.floor(t * n), u = fr(t * n), A = [-150, -90, -30, -210].map((a) => a), R0 = 230, a0 = A[c % n], a1 = A[(c + 1) % n] + (c % n === 3 ? -0 : 0);
  const diff = ((a1 - a0 + 540) % 360) - 180, out = win(u, 0.02, 0.2, 0.3, 0.48), tn = seg(u, 0.52, 0.94), ang = a0 + diff * tn, ro = out * 410;
  const trk = (x0: number, x1: number, k: string) => <g key={k}>{N(Math.round((x1 - x0) / 30)).map((i) => <rect key={i} x={x0 + i * 30 + 6} y={-44} width={14} height={88} rx={4} fill="#9a6337" />)}<path d={`M${x0} -26H${x1}M${x0} 26H${x1}`} stroke="#5c3a22" strokeWidth={11} /><path d={`M${x0} -28H${x1}M${x0} 24H${x1}`} stroke="#e8c79a" strokeWidth={4} /></g>;
  const Lo = <g><rect x={-150} y={-46} width={300} height={100} rx={18} fill="#123c33" opacity={0.3} transform="translate(8 12)" /><rect x={-152} y={-42} width={306} height={84} rx={12} fill="#22303a" /><rect x={-40} y={-34} width={176} height={68} rx={34} fill="#d8402f" /><rect x={-40} y={-22} width={170} height={14} rx={7} fill="#ff8a6e" /><rect x={-148} y={-50} width={116} height={100} rx={10} fill="#2f8a5c" /><rect x={-138} y={-40} width={96} height={80} rx={6} fill="#46b07a" /><path d="M-128 -28H-52M-128 28H-52" stroke="#8fe0b4" strokeWidth={6} /><circle cx={96} r={24} fill="#22303a" /><circle cx={96} r={14} fill="#0e151a" /><circle cx={36} r={16} fill="#f2b632" /><circle cx={2} r={12} fill="#f2b632" /><rect x={136} y={-30} width={22} height={60} rx={6} fill="#f2b632" /></g>;
  return <Sv bg="#e6d3ae"><defs><R id="b" x={0.62} y={0.55} r={0.8} s="0 #f5e6c8, .6 #e7d4ae, 1 #c9ae7e" /></defs><rect width={W} height={H} fill="url(#b)" />{N(28).map((i) => <path key={i} d={`M0 ${i * 42}H1920`} stroke="#fff" strokeWidth={14} opacity={0.12} />)}
    {[[240, 200, 1], [420, 900, 0.8], [130, 720, 0.9], [620, 150, 0.7]].map(([x, y, s], i) => <g key={i} transform={tr(x, y, s * 0.9, 20 * i)}><circle cx={10} cy={14} r={84} fill="#8a6c3c" opacity={0.3} />{[84, 60, 36].map((r, k) => <path key={r} d={P(star(0, 0, r, r * 0.72, 9, k * 0.3))} fill={['#1f6b4a', '#2f8a5c', '#57b380'][k]} />)}<circle r={9} fill="#f2b632" /></g>)}
    {A.map((a, i) => <g key={i} transform={`translate(${cx} ${cy}) rotate(${a})`}>{trk(R0 + 4, 700, `a${i}`)}</g>)}<g transform={`translate(${cx} ${cy}) rotate(90)`}>{trk(R0 + 4, 700, 'z')}</g>
    <circle cx={cx} cy={cy} r={R0 + 16} fill="#a9865a" /><circle cx={cx} cy={cy} r={R0 + 4} fill="#6f5334" /><circle cx={cx} cy={cy} r={R0 - 10} fill="#8f7048" /><circle cx={cx} cy={cy} r={R0 - 30} fill="none" stroke="#5c4226" strokeWidth={7} strokeDasharray="16 12" />
    <g transform={`translate(${cx} ${cy}) rotate(${ang})`}><rect x={-R0 + 4} y={-62} width={2 * R0 - 8} height={124} rx={10} fill="#c99b62" />{trk(-R0 + 6, R0 - 4, 't')}</g>
    <g transform={`translate(${cx} ${cy}) rotate(${ang}) translate(${ro} 0)`}>{Lo}</g>
    {A.map((a, i) => <g key={i} transform={`translate(${cx} ${cy}) rotate(${a})`}><path d="M400 -104H700V104H400Z" fill="#7b2a1e" opacity={0.3} transform="translate(-10 14)" /><path d="M404 -106H710V106H404Z" fill={i % 2 ? '#c9503a' : '#b8432f'} /><path d="M404 -106H710V0H404Z" fill="#fff" opacity={0.13} /><path d="M404 0H710" stroke="#f0b48a" strokeWidth={9} />{N(7).map((k) => <path key={k} d={`M${440 + k * 40} -106V106`} stroke="#7b2a1e" strokeWidth={4} opacity={0.5} />)}<path d="M404 -106V106" stroke="#f3dfc0" strokeWidth={12} /></g>)}
    {N(6).map((i) => { const k = fr(i / 6 + t * 4), q = (ang * Math.PI) / 180, x = cx + Math.cos(q) * (ro + 96), y = cy + Math.sin(q) * (ro + 96), o = ro < 200 ? 1 : cl(1 - (ro - 200) / 120); return <circle key={i} cx={x + k * 46} cy={y - k * 70} r={12 + 34 * k} fill="#fffdf6" opacity={0.65 * Math.sin(k * Math.PI) * o} />; })}
  </Sv>;
};
