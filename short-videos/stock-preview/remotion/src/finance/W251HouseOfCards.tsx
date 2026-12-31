import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Rumah daripada daun terup kosong di meja hijau: angin menggoncang, kad gugur satu demi satu dan terbang kembali. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const pth = (p: (readonly number[])[], z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
type CD = {a: number[]; b: number[]; k: number};
const LW = 152, HT = 138, CC = (() => { const o: CD[] = [], X0 = 1200, Y0 = 900; const tri = (x: number, y: number) => { o.push({a: [x - 72, y], b: [x - 2, y - HT], k: 0}); o.push({a: [x + 72, y], b: [x + 2, y - HT], k: 1}); }, flat = (x: number, y: number) => o.push({a: [x - 84, y], b: [x + 84, y], k: 2});
  [4, 4, 3, 2, 1].forEach((m, l) => { const y = Y0 - l * (HT + 10); for (let i = 0; i < m; i++) tri(X0 + (i - (m - 1) / 2) * LW, y); if (l < 4) for (let i = 0; i < (l === 0 ? 4 : m - 1); i++) flat(X0 + (i - ((l === 0 ? 4 : m - 1) - 1) / 2) * LW, y - HT - 5); }); return o; })();
const RD = many(6, 40, (r) => ({vx: (r() - 0.3) * 560, sp: (r() - 0.5) * 620, y: r() * 60}));
const FE = many(9, 520, (r) => ({x: r() * W, y: 690 + r() * 390, l: 4 + r() * 10, a: r() * 360, o: r() * 0.2}));

export const W251HouseOfCards: React.FC = () => {
  const t = useT();
  const M = CC.length, un = (i: number) => { const k = (M - 1 - i) / M; return ss(0.16 + k * 0.28, 0.29 + k * 0.28, t) - ss(0.6 + (1 - k) * 0.24, 0.73 + (1 - k) * 0.24, t); };
  const wk = 0.35 + (ss(0.02, 0.14, t) - ss(0.86, 1, t)) * 0.9, wob = (wave(t, 5) + wave(t, 8) * 0.5) * wk;
  return (
    <AbsoluteFill style={{background: '#0e4a34'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('bg', 1, '#0a2a20', '#17523e')}{L('tb', 1, '#1f7a55', '#0f4a34')}{G('lt', '#d9ffe0 0 .35', '#d9ffe0 1 0')}{G('vg', '#04140e .5 0', '#04140e 1 .7')}{L('cf', 2, '#fffdf6', '#e6dcc6')}{L('cb', 2, '#e2473a', '#a92a24')}
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />{seq(12).map((i) => <rect key={i} x={i * 168} y={0} width={84} height={690} fill="#fff" opacity={0.02} />)}
        <rect y={684} width={W} height={400} fill="url(#tb)" /><rect y={684} width={W} height={5} fill="#7fd0a6" opacity={0.5} />{FE.map((f, i) => <path key={i} transform={`translate(${f.x} ${f.y}) rotate(${f.a})`} d={`M0 0h${f.l}`} stroke={i % 2 ? '#7fd0a6' : '#06301f'} strokeWidth={2} opacity={f.o} />)}
        <ellipse cx={1180} cy={560} rx={900} ry={560} fill="url(#lt)" /><ellipse cx={1240} cy={906} rx={430 - 90 * un(M >> 1)} ry={40} fill="#04140e" opacity={0.4} />
        {CC.map((c, i) => { const u = un(i), h = (900 - c.a[1]) / 750, sx = wob * h * 14, r = RD[i], ez = u * u, gx = r.vx * u, ty = (912 + r.y - (c.a[1] + c.b[1]) / 2) * ez - Math.sin(u * Math.PI) * 130, mx = (c.a[0] + c.b[0]) / 2, my = (c.a[1] + c.b[1]) / 2, D = [58, -34], fl = Math.sin(u * Math.PI);
          const p = [c.a, c.b, [c.b[0] + D[0], c.b[1] + D[1]], [c.a[0] + D[0], c.a[1] + D[1]]], back = c.k === 1, inset = p.map((q) => [q[0] + (mx + D[0] / 2 - q[0]) * 0.16, q[1] + (my + D[1] / 2 - q[1]) * 0.16]);
          return <g key={i} transform={`translate(${sx + gx} ${ty}) rotate(${r.sp * u * (1 - 0.0 * u) + wob * h * 1.2} ${mx} ${my}) scale(1 ${1 - 0.5 * fl * Math.abs(Math.cos(u * 9))})`} style={{transformOrigin: '0 0'}}>
            <path d={pth(p)} fill={back ? 'url(#cb)' : 'url(#cf)'} stroke={back ? '#7a1c18' : '#b8a988'} strokeWidth={2.5} strokeLinejoin="round" /><path d={pth(inset)} fill="none" stroke={back ? '#ffd0c4' : '#d9473a'} strokeWidth={3} strokeLinejoin="round" opacity={0.85} />{c.k !== 2 && <circle cx={mx + D[0] / 2} cy={my + D[1] / 2} r={8} fill={back ? '#ffd0c4' : '#d9473a'} />}</g>; })}
        {seq(5).map((i) => { const v = fr(t * 2 + i * 0.21), o = (ss(0.06, 0.16, t) - ss(0.5, 0.62, t)) * Math.sin(v * Math.PI); return <path key={i} d={`M${-300 + v * 1700} ${240 + i * 110}q120 -40 240 0t230 -10q40 -40 4 -54t-34 26`} stroke="#d9ffe0" strokeWidth={6} fill="none" strokeLinecap="round" opacity={o * 0.4} />; })}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
