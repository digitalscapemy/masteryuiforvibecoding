import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Seni tali: benang pastel direntang paku demi paku membentuk bintang lapan, kemudian dibuka semula dari mula. */
const CX = 1290, CY = 540, R = 432, N = 64;
const nail = (i: number, r = R): [number, number] => { const a = (i / N) * TAU - Math.PI / 2; return [CX + Math.cos(a) * r, CY + Math.sin(a) * r]; };
// lapisan: [loncatan, warna, jejari] setiap satu 64 langkah i -> i+k
const LY: [number, string, number][] = [[24, '#ffd9a0', R], [19, '#9fe0d6', R], [27, '#ffa9b8', R]];
const SEG = (() => { const o: {a: [number, number]; b: [number, number]; c: string; l: number}[] = []; LY.forEach(([k, c, r]) => { for (let i = 0; i < N; i++) { const s = (i * k) % N, off = k % 2 ? 0 : Math.floor((i * k) / N / 1) % 8; void off; const g = (x: number, y: number): number => (y ? g(y, x % y) : x), cyc = g(k, N), per = N / cyc, st = Math.floor(i / per), p = (((i % per) * k + st) % N), q = (p + k) % N; void s; const a = nail(p, r), b = nail(q, r); o.push({a, b, c, l: Math.hypot(a[0] - b[0], a[1] - b[1])}); } }); return o; })();
const T = SEG.length;
// gelang luar pendek antara paku & petak bertindih statik
const GRAIN = (() => { const r = mulberry32(6); return Array.from({length: 120}, () => ({y: r() * H, a: (r() - 0.5) * 46, w: 1 + r() * 4, o: 0.08 + r() * 0.2, k: r()})); })();
const ease = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };

export const M044StringStarWeb: React.FC = () => {
  const t = (useT() + 0.52) % 1;
  const drawn = T * ease(t / 0.68), gone = T * ease((t - 0.74) / 0.25);
  const hi = Math.min(T - 1, Math.floor(drawn)), f = Math.min(1, drawn - hi), s = SEG[hi], hx = s.a[0] + (s.b[0] - s.a[0]) * f, hy = s.a[1] + (s.b[1] - s.a[1]) * f;
  const act = t < 0.7;
  // gulungan benang bergerak pulang bila selesai
  const home = [560, 880], bk = ease((t - 0.68) / 0.1) * (1 - ease((t - 0.985) / 0.015) * 0), sx = SEG[0].a[0], sy = SEG[0].a[1], ret = ease((t - 0.9) / 0.1);
  const px = act ? hx : ret > 0 ? home[0] + (sx - home[0]) * ret : hx + (home[0] - hx) * bk, py = act ? hy : ret > 0 ? home[1] + (sy - home[1]) * ret : hy + (home[1] - hy) * bk;
  const col = act ? s.c : ret > 0 ? LY[0][1] : LY[2][1];
  const near = SEG[hi];
  return (
    <AbsoluteFill style={{background: '#4b2c1c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7d4d31" /><stop offset="0.5" stopColor="#5d3622" /><stop offset="1" stopColor="#331b10" /></linearGradient>
          <radialGradient id="lt" gradientUnits="userSpaceOnUse" cx="760" cy="200" r="1100"><stop offset="0" stopColor="#ffdcaa" stopOpacity="0.36" /><stop offset="1" stopColor="#ffdcaa" stopOpacity="0" /></radialGradient>
          <radialGradient id="nl" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fffbe8" /><stop offset="0.45" stopColor="#e0b45c" /><stop offset="1" stopColor="#6e4614" /></radialGradient>
          <radialGradient id="vg" cx="0.55" cy="0.5" r="0.75"><stop offset="0.6" stopColor="#160a04" stopOpacity="0" /><stop offset="1" stopColor="#160a04" stopOpacity="0.6" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wd)" />
        {[0, 1, 2, 3].map((i) => <g key={i}><rect y={i * 270} width={W} height={266} fill={i % 2 ? '#fff' : '#000'} opacity={0.05} /><path d={`M0 ${i * 270}H1920`} stroke="#1d0d05" strokeWidth={6} opacity={0.75} /><path d={`M0 ${i * 270 + 5}H1920`} stroke="#c08a5e" strokeWidth={2} opacity={0.4} /></g>)}
        {GRAIN.map((g, i) => <path key={i} d={`M-20 ${g.y}C500 ${g.y + g.a} 1200 ${g.y - g.a} 1940 ${g.y + g.a * 0.5}`} stroke={g.k > 0.4 ? '#2b150a' : '#b98154'} strokeWidth={g.w} fill="none" opacity={g.o} />)}
        {[[180, 150], [470, 690], [1830, 930]].map(([x, y], i) => <g key={i} fill="none" stroke="#2b150a" opacity={0.42}>{[8, 18, 30, 44].map((r) => <ellipse key={r} cx={x} cy={y} rx={r * 1.8} ry={r} strokeWidth={3} />)}</g>)}
        <rect width={W} height={H} fill="url(#lt)" />
        {/* bayang benang + benang */}
        {[0, 1].map((m) => <g key={m} transform={m ? '' : 'translate(9 13)'} opacity={m ? 1 : 0.32}>{SEG.map((q, i) => {
          if (i >= drawn || i < gone - 1) return null;
          const e = Math.min(1, drawn - i), b = Math.max(0, Math.min(1, gone - i)), x1 = q.a[0] + (q.b[0] - q.a[0]) * b, y1 = q.a[1] + (q.b[1] - q.a[1]) * b, fresh = Math.max(0, 1 - (drawn - i) / 9), vib = fresh * 7 * Math.sin((drawn - i) * 9), nx = -(q.b[1] - q.a[1]) / q.l, ny = (q.b[0] - q.a[0]) / q.l, x2 = q.a[0] + (q.b[0] - q.a[0]) * e, y2 = q.a[1] + (q.b[1] - q.a[1]) * e;
          return <path key={i} d={`M${x1.toFixed(1)} ${y1.toFixed(1)}Q${((x1 + x2) / 2 + nx * vib).toFixed(1)} ${((y1 + y2) / 2 + ny * vib).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`} stroke={m ? q.c : '#0d0502'} strokeWidth={m ? 2.7 : 4} fill="none" opacity={m ? 0.9 : 1} strokeLinecap="round" />;
        })}</g>)}
        {/* paku */}
        {Array.from({length: N}, (_, i) => { const [x, y] = nail(i), big = i % 8 === 0, r = big ? 10 : 7.5, on = act && (Math.hypot(near.b[0] - x, near.b[1] - y) < 3) ? 1 : 0; return <g key={i}><path d={`M${x} ${y}l13 18`} stroke="#0d0502" strokeWidth={r * 1.1} opacity={0.42} strokeLinecap="round" />{on > 0 && <circle cx={x} cy={y} r={24 * Math.sin(Math.PI * f)} fill="#fff1c4" opacity={0.42} />}<circle cx={x} cy={y} r={r} fill="url(#nl)" /></g>; })}
        {[0, 1].map((k) => <g key={k} stroke="#e0b45c" fill="none" opacity={0.55}><circle cx={CX} cy={CY} r={R + 28 + k * 12} strokeWidth={k ? 2 : 4} /></g>)}
        {/* gulungan benang di hujung */}
        <g transform={`translate(${px} ${py})`}><ellipse cx={34} cy={46} rx={56} ry={34} fill="#0d0502" opacity={0.42} /><g transform={`translate(18 22) rotate(${(act ? drawn * 40 : (hi + 1) * 40) % 360 + 0})`}><circle r={39} fill="#c98f5a" /><circle r={34} fill={col} />{[8, 14, 20, 26, 32].map((r) => <circle key={r} r={r} fill="none" stroke="#5b2f1a" strokeWidth={1.8} opacity={0.35} />)}{[0, 120, 240].map((a) => <path key={a} transform={`rotate(${a})`} d="M4 0H11" stroke="#5b2f1a" strokeWidth={4} />)}<circle r={5} fill="#5b2f1a" /></g></g>
        {/* gulungan lain di kiri bawah */}
        {[[170, 930, '#9fe0d6'], [300, 985, '#ffa9b8'], [240, 830, '#ffd9a0']].map(([x, y, c], i) => <g key={i} transform={`translate(${x} ${y})`}><ellipse cx={14} cy={20} rx={62} ry={54} fill="#0d0502" opacity={0.42} /><circle r={56} fill="#c98f5a" /><circle r={49} fill={c as string} />{[14, 21, 28, 35, 42].map((r) => <circle key={r} r={r} fill="none" stroke="#5b2f1a" strokeWidth={2} opacity={0.3} />)}<circle r={12} fill="#c98f5a" /><circle r={7} fill="#2b150a" /><path d="M-36 -24A44 44 0 0 1 -8 -42" stroke="#fff" strokeWidth={5} fill="none" opacity={0.55 + 0.1 * wave(t, 1)} strokeLinecap="round" /></g>)}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
