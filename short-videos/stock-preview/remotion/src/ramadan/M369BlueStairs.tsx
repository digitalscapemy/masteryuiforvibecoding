import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Tangga lorong biru bandar bukit Maghribi, cat air: pasu geranium bergoyang, bayang daun menyapu dinding, daun gugur. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const r = mulberry32(369);
type P = [number, number];
/** sapuan cat air: 3 lapis poligon berketar + tepi pekat */
const wash = (pts: P[], j = 7) => { const mk = (q: number) => { const o: P[] = []; pts.forEach((p, i) => { const n = pts[(i + 1) % pts.length], L = Math.hypot(n[0] - p[0], n[1] - p[1]), k = Math.max(1, Math.round(L / 60)); for (let a = 0; a < k; a++) o.push([p[0] + ((n[0] - p[0]) * a) / k + (r() - 0.5) * q, p[1] + ((n[1] - p[1]) * a) / k + (r() - 0.5) * q]); }); let d = ''; o.forEach((p, i) => { const n = o[(i + 1) % o.length], m = [(p[0] + n[0]) / 2, (p[1] + n[1]) / 2]; d += i ? `Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}` : `M${m[0].toFixed(1)} ${m[1].toFixed(1)}`; }); const p = o[0], n = o[1]; return d + `Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${((p[0] + n[0]) / 2).toFixed(1)} ${((p[1] + n[1]) / 2).toFixed(1)}Z`; }; return [mk(j), mk(j * 1.8), mk(j * 2.6)]; };
type Ws = {d: string[]; c: string; o: number};
const w = (pts: P[], c: string, o = 0.6, j = 7): Ws => ({d: wash(pts, j), c, o});
const Wa: React.FC<{q: Ws}> = ({q}) => <g>{q.d.map((d, i) => <path key={i} d={d} fill={q.c} opacity={q.o * [0.75, 0.4, 0.28][i]} />)}<path d={q.d[0]} fill="none" stroke={q.c} strokeWidth={3} opacity={q.o * 0.75} /></g>;
const poly = (cx: number, cy: number, rx: number, ry: number, n = 10): P[] => N(n, (i) => [cx + Math.cos((i / n) * 6.283) * rx, cy + Math.sin((i / n) * 6.283) * ry]);
const SKY = [w([[620, -40], [1500, -40], [1420, 330], [980, 380], [760, 340]], '#f3b6a0', 0.7, 26), w([[700, -40], [1440, -40], [1300, 160], [860, 190]], '#8fb8dc', 0.7, 40)];
const FARW = [w([[860, 400], [900, 250], [1010, 240], [1020, 400]], '#a7c6e6', 0.75), w([[1000, 420], [1010, 300], [1150, 290], [1180, 420]], '#e9d8c4', 0.8), w([[1100, 420], [1110, 200], [1150, 190], [1156, 420]], '#f0e2cc', 0.9), w([[1100, 200], [1130, 130], [1160, 196]], '#3f9a8c', 0.8, 4)];
const LEFT = [w([[-30, -30], [640, -30], [820, 340], [800, 640], [520, 1110], [-30, 1110]], '#5f9be0', 0.62, 12), w([[-30, 560], [560, 560], [780, 560], [520, 1110], [-30, 1110]], '#2f6fc4', 0.5, 20), w([[120, -30], [500, -30], [600, 260], [180, 330]], '#a9cdf2', 0.5, 60), w([[620, -30], [700, -30], [850, 340], [810, 620], [760, 640]], '#2c62b4', 0.5, 12)];
const RIGHT = [w([[1950, -30], [1390, -30], [1210, 330], [1220, 640], [1440, 1110], [1950, 1110]], '#86b6ea', 0.62, 12), w([[1950, 620], [1500, 600], [1240, 600], [1450, 1110], [1950, 1110]], '#3f7fd0', 0.5, 20), w([[1390, -30], [1470, -30], [1300, 330], [1280, 640], [1220, 640], [1210, 330]], '#3b72c2', 0.42, 12)];
const ST = 13, STEP = N(ST, (i) => { const u = i / ST, v = (i + 1) / ST, e = (a: number) => a ** 1.55, y0 = 1110 - 690 * (1 - e(1 - u)), y1 = 1110 - 690 * (1 - e(1 - v)), l = (y: number) => 520 + (1110 - y) * 0.57 - Math.max(0, 640 - y) * 0.3, q = (y: number) => 1440 - (1110 - y) * 0.45 + Math.max(0, 640 - y) * 0.15, m = y0 + (y1 - y0) * 0.56; return {riser: w([[l(y0), y0], [l(m), m], [q(m), m], [q(y0), y0]], ['#3a76cc', '#4b86d6', '#2f69bd'][i % 3], 0.7, 3.5), tread: w([[l(m), m], [l(y1), y1], [q(y1), y1], [q(m), m]], '#d6e8fa', 0.85, 3)}; });
const DOOR = [w([[1560, 760], [1560, 430], [1600, 350], [1680, 310], [1760, 360], [1790, 450], [1790, 800]], '#1f4d96', 0.85, 6), w([[1586, 752], [1586, 440], [1616, 376], [1680, 344], [1740, 384], [1764, 460], [1764, 786]], '#3f86c8', 0.8, 5)];
const WIN = [w([[230, 300], [230, 130], [290, 60], [350, 130], [350, 310]], '#1f4d96', 0.8, 5), w([[246, 292], [246, 140], [290, 86], [334, 140], [334, 300]], '#f6b65c', 0.8, 5)];
const POTS = N(11, (i) => { const L = i < 6, u = L ? i / 6 : (i - 6) / 5, y = 1050 - u * 470 + (L ? 0 : 10), s = 1.12 - u * 0.72, x = L ? 470 + (1110 - y) * 0.56 - 24 * s : 1490 - (1110 - y) * 0.47 + 20 * s; const pc = ['#d9693f', '#e9a13f', '#f2ece0', '#c94f5e', '#3f9a8c'][i % 5]; return {x, y, s, ph: r(), pot: w([[-38, -72], [38, -72], [28, 0], [-28, 0]], pc, 0.95, 3), rim: w([[-44, -84], [44, -84], [44, -68], [-44, -68]], pc, 1, 2.4), lv: N(8, (k) => ({q: w(poly(0, -46, 15, 34, 7), ['#4f8f4a', '#6fae58', '#3a7a48'][k % 3], 0.75, 6), a: -84 + k * 24})), fl: N(9, (k) => ({q: w(poly(0, 0, 14, 13, 7), [['#e2466a', '#f07a8c'], ['#e8503a', '#f58a5c'], ['#f6e9f2', '#f3b6cc']][i % 3][k % 2], 0.95, 6), x: -50 + r() * 100, y: -118 - r() * 66}))}; }).sort((a, b) => a.y - b.y);
const LSH = N(26, () => ({x: r() * 520, y: r() * 420, a: r() * 360, s: 0.7 + r() * 0.8}));
const GRAIN = N(240, () => ({x: r() * W, y: r() * H, s: 1 + r() * 9, o: r() * 0.09}));

export const M369BlueStairs: React.FC = () => {
  const t = useT(), sx = wave(t, 1) * 26, sr = wave(t, 1, 0.2) * 3;
  return (
    <AbsoluteFill style={{background: '#fbf7ee'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#fbf7ee" />{SKY.map((q, i) => <Wa key={i} q={q} />)}
        <path transform="translate(1000 110) scale(0.42) rotate(-24)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="#fffaf0" />{FARW.map((q, i) => <Wa key={i} q={q} />)}
        <rect x={790} y={390} width={450} height={300} fill="#cfe2f6" />{LEFT.map((q, i) => <Wa key={i} q={q} />)}{RIGHT.map((q, i) => <Wa key={i} q={q} />)}
        {STEP.map((s, i) => <g key={i}><Wa q={s.riser} /><Wa q={s.tread} /></g>).reverse()}
        {DOOR.map((q, i) => <Wa key={i} q={q} />)}<path d="M1675 346V770M1590 500H1760M1590 640H1762" stroke="#1f4d96" strokeWidth={5} opacity={0.55} />{N(12, (i) => <circle key={i} cx={1612 + (i % 4) * 42} cy={540 + Math.floor(i / 4) * 80} r={6} fill="#f3d9a0" />)}
        {WIN.map((q, i) => <Wa key={i} q={q} />)}<path d="M290 80V300M240 170H340M240 236H340" stroke="#1f4d96" strokeWidth={6} opacity={0.8} /><path d="M246 292V140L290 86L334 140V300Z" fill="#fff0b0" opacity={0.25 + 0.15 * wave(t, 1)} />
        {/* bayang daun bergerak atas dinding kiri */}
        <g transform={`translate(${40 + sx} ${420 + sx * 0.4}) rotate(${sr})`} fill="#173f86" opacity={0.2}><path d="M-60 40C120 60 300 160 560 420" stroke="#173f86" strokeWidth={10} fill="none" /><path d="M40 60C200 20 340 40 480 -20" stroke="#173f86" strokeWidth={8} fill="none" />{LSH.map((l, i) => <path key={i} transform={`translate(${l.x} ${l.y * 0.5 + l.x * 0.36}) rotate(${l.a + wave(t, 2, i * 0.07) * 14}) scale(${l.s})`} d="M0 0C14 -26 50 -30 78 -6C50 10 18 14 0 0Z" />)}</g>
        {/* tanglung di dinding */}
        {[[1330, 250, 0.9, 0], [724, 230, 0.75, 0.4]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${wave(t, 2, p) * 6})`}><path d={i ? 'M-44 -30H0V0' : 'M44 -30H0V0'} stroke="#27324a" strokeWidth={7} fill="none" /><circle cy={48} r={120} fill="#ffd488" opacity={0.22 + 0.05 * wave(t, 2, p)} /><circle cy={48} r={64} fill="#ffd488" opacity={0.3} /><path d="M-18 6H18L30 40L18 92H-18L-30 40Z" fill="#ffe7ae" stroke="#27324a" strokeWidth={6} strokeLinejoin="round" /><path d="M-24 6L0 -14L24 6ZM0 92V108M-7 8L-10 90M7 8L10 90" stroke="#27324a" strokeWidth={5} fill="#27324a" /></g>)}
        {POTS.map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y}) scale(${p.s})`}><ellipse cx={12} cy={2} rx={54} ry={12} fill="#173f86" opacity={0.3} />{p.lv.map((l, k) => <g key={k} transform={`translate(0 -78) rotate(${l.a + wave(t, 2, p.ph + k * 0.08) * 7})`}><Wa q={l.q} /></g>)}<g transform={`translate(0 -78) rotate(${wave(t, 2, p.ph + 0.1) * 5}) translate(0 78)`}>{p.fl.map((f, k) => <g key={k}><path d={`M0 -80Q${f.x * 0.3} ${f.y * 0.8} ${f.x} ${f.y}`} stroke="#5f9a50" strokeWidth={3} fill="none" opacity={0.6} /><g transform={`translate(${f.x} ${f.y})`}><Wa q={f.q} /></g></g>)}</g><Wa q={p.pot} /><Wa q={p.rim} /></g>)}
        {/* kelopak gugur */}
        {N(12, (i) => { const u = (t + i / 12) % 1, x = 560 + ((i * 197) % 860) + Math.sin(u * 12 + i) * 46, y = -40 + u * 1180; return <path key={i} transform={`translate(${x} ${y}) rotate(${u * 720 + i * 50}) scale(${0.8 + (i % 3) * 0.25})`} d="M0 0C-12 -10 -8 -26 4 -26C16 -22 14 -6 0 0Z" fill={i % 2 ? '#e2466a' : '#f3a0b0'} opacity={0.8} />; })}
        {GRAIN.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.s} fill={i % 2 ? '#fff' : '#2a4a80'} opacity={g.o} />)}
      </svg>
    </AbsoluteFill>
  );
};
