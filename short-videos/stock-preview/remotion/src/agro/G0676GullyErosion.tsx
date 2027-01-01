import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Blok terrain: medan ketinggian dengan alur dendritik; air keruh mengalir, kipas mendap di kaki. */
const N = 46, r = mulberry32(26), CV: number[][][] = [];
const grow = (x: number, y: number, a: number, w: number, d: number) => { const p = [[x, y, w]]; const n = d ? 9 : 17; for (let i = 0; i < n; i++) { x += Math.cos(a) * 0.052; y += Math.sin(a) * 0.052; a += (r() - 0.5) * 0.42 + ((d ? a : Math.PI * 1.25) - a) * 0.2; w *= 0.93; if (x < 0.02 || y < 0.02 || x > 0.98 || y > 0.98) break; p.push([x, y, w]); if (d < 2 && i % 3 === 1) grow(x, y, a + (i % 2 ? 0.75 : -0.75), w * 0.72, d + 1); } CV.push(p); };
grow(0.86, 0.84, Math.PI * 1.25, 1, 0);
const hz = (x: number, y: number) => { const b = (2 - x - y) / 2, base = 330 * b ** 1.25 + 16 * Math.sin(x * 9) * Math.sin(y * 8); let cut = 0; for (const p of CV) for (const q of p) { const d = Math.hypot(x - q[0], y - q[1]), m = 0.05 * (0.5 + q[2] * 0.7); if (d < m * 2.4) cut = Math.max(cut, 74 * q[2] ** 0.7 * Math.exp(-((d / m) ** 2))); } return Math.max(0, base - cut * (0.35 + 0.75 * b + 0.2)) + 40; };
const P = (x: number, y: number, z: number) => [1180 + (x - y) * 620, 460 + (x + y) * 272 - z];
const HG = R(N + 1, (j) => R(N + 1, (i) => hz(i / N, j / N)));
const QD = R(N * N, (k) => { const i = k % N, j = Math.floor(k / N), a = HG[j][i], b = HG[j][i + 1], c = HG[j + 1][i + 1], d = HG[j + 1][i], sl = (a + d - b - c) * 0.5, sm = (a + b - c - d) * 0.5, l = 50 + sm * 0.7 - sl * 0.5, hh = (a + c) / 2; return {p: pa([P(i / N, j / N, a), P((i + 1) / N, j / N, b), P((i + 1) / N, (j + 1) / N, c), P(i / N, (j + 1) / N, d)]), f: `hsl(${24 + (hh / 370) * 10} ${62 - (hh / 370) * 14}% ${Math.min(74, Math.max(20, l))}%)`}; });
export const G0676GullyErosion: React.FC = () => {
  const t = useT();
  return (
    <Sv bg="#f0e2c6">
      <defs><G id="b" r c={['#fbf3df', '#efdfbe', '#cfb488']} u="0.6 0.4 0.85" /></defs>
      <rect width={W} height={H} fill="url(#b)" /><ellipse cx={1180} cy={1010} rx={640} ry={70} fill="#6b4524" opacity={0.25} />
      {/* sisi blok */}
      {[0, 1, 2].map((k) => <g key={k}><path d={pa([...R(N + 1, (i) => P(i / N, 1, HG[N][i] * (1 - k * 0.3) - k * 30)), P(1, 1, -70), P(0, 1, -70)])} fill={['#b5622f', '#96502a', '#6f3a20'][k]} /><path d={pa([...R(N + 1, (i) => P(1, i / N, HG[i][N] * (1 - k * 0.3) - k * 30)), P(1, 1, -70), P(1, 0, -70)])} fill={['#9a5028', '#7d4022', '#5a2e19'][k]} /></g>)}
      {QD.map((q, i) => <path key={i} d={q.p} fill={q.f} stroke={q.f} strokeWidth={1.2} />)}
      {/* air */}
      {CV.map((p, i) => { const d = pa(p.slice().reverse().map((q) => P(q[0], q[1], hz(q[0], q[1]) + 4)), ''), w = 4 + p[0][2] * 15; return <g key={i} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#7a3f1c" strokeWidth={w + 5} opacity={0.75} /><path d={d} stroke="#c98a4a" strokeWidth={w} /><path d={d} stroke="#ffe3b5" strokeWidth={w * 0.34} strokeDasharray="18 30" strokeDashoffset={-t * 48 * (6 + (i % 3))} /></g>; })}
      {/* kipas mendap */}
      {(() => { const a = P(0.86, 0.84, hz(0.86, 0.84) + 3); return <g><path d={`M${a[0]} ${a[1]}L${P(1, 0.86, 42)}L${P(1, 1, 42)}L${P(0.88, 1, 42)}Z`} fill="#d9a05c" />{R(7, (i) => <path key={i} d={`M${a}L${P(i < 3.5 ? 1 : 1 - (i - 3) * 0.04, i < 3.5 ? 0.88 + i * 0.04 : 1, 44)}`} stroke="#ffe3b5" strokeWidth={4} strokeDasharray="14 26" strokeDashoffset={-t * 40 * (5 + (i % 2))} strokeLinecap="round" />)}{R(6, (i) => { const b = P(1, 0.88 + i * 0.022, 40); return <path key={i} d={`M${b[0]} ${b[1]}v${110}`} stroke={i % 2 ? '#c98a4a' : '#e9bd80'} strokeWidth={8} strokeDasharray="22 14" strokeDashoffset={-t * 36 * (9 + (i % 3))} strokeLinecap="round" />; })}</g>; })()}
      {/* butir tanah bergolek */}
      {R(26, (i) => { const p = CV[CV.length - 1 - (i % 3 === 0 ? 0 : i % CV.length)], u = fr(t * 2 + i * 0.381), k = (1 - u) * (p.length - 1), a = Math.floor(k), f = k - a, q = p[a], s = p[Math.min(p.length - 1, a + 1)], x = mix(q[0], s[0], f), y = mix(q[1], s[1], f), b = P(x, y, hz(x, y) + 9); return <circle key={i} cx={b[0]} cy={b[1]} r={(4 + (i % 3) * 2.5) * Math.min(1, hp(u) * 4)} fill="#6f3a20" />; })}
      {/* tunggul + pokok condong + hujan */}
      {[[0.12, 0.3], [0.3, 0.1], [0.5, 0.16], [0.12, 0.56], [0.68, 0.3], [0.3, 0.72]].map(([x, y], i) => { const a = P(x, y, hz(x, y)); return <g key={i} transform={`translate(${a[0]} ${a[1]})`}><path d="M-13 4L-10 -22H10L14 4Z" fill="#7a5230" /><ellipse cy={-22} rx={10} ry={5} fill="#e3c08c" /><path d="M-13 4l-10 7M14 4l11 6" stroke="#7a5230" strokeWidth={5} strokeLinecap="round" /></g>; })}
      {(() => { const a = P(0.06, 0.1, hz(0.06, 0.1)); return <g transform={`translate(${a[0]} ${a[1]}) rotate(${9 + 1.5 * wave(t, 1)})`}><path d="M-7 4L-4 -84H4L7 4Z" fill="#7a5230" /><path d="M0 -60L-36 -96M0 -72L30 -112M0 -84L-6 -128" stroke="#7a5230" strokeWidth={6} strokeLinecap="round" /></g>; })()}
      {R(54, (i) => { const u = fr(t * (5 + (i % 2)) + i * 0.381), x = 560 + ((i * 173) % 1240); return <path key={i} d={`M${x - 30 * u} ${-40 + (430 + Math.abs(x - 1180) * 0.4) * u}l-4 30`} stroke="#7fa6b5" strokeWidth={4.5} strokeLinecap="round" opacity={0.6 * hp(u)} />; })}
    </Sv>
  );
};
