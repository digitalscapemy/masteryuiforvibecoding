import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Buku timbul papercraft: kulit buku terbuka ke depan dan pekan kertas berlapis berdiri. */
type V = [number, number, number];
const ss = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * c * (c * (c * 6 - 15) + 10); };
const PT = 0.56, CP = Math.cos(PT), SP = Math.sin(PT), HW = 640, DP = 400;
const cam = ([x, y, z]: V): [number, number] => { const Y = y * CP + z * SP, D = z * CP - y * SP, k = 2300 / (2300 + D); return [960 + x * k, 760 - Y * k]; };
const pd = (q: V[], cl = true) => 'M' + q.map((v) => cam(v).map((n) => n.toFixed(1)).join(' ')).join('L') + (cl ? 'Z' : '');
type P2 = [number, number];
const curve = (a: P2, b: P2, c: P2, n = 8): P2[] => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u; return [a[0] * v * v + 2 * b[0] * u * v + c[0] * u * u, a[1] * v * v + 2 * b[1] * u * v + c[1] * u * u]; });
const dome = (x: number, w: number, y0: number, h: number): P2[] => [...curve([x - w, y0], [x - w * 1.25, y0 + h * 0.62], [x, y0 + h]), ...curve([x, y0 + h], [x + w * 1.25, y0 + h * 0.62], [x + w, y0])];
const tower = (x: number, w: number, h: number): P2[] => [[x - w, 0], [x - w, h * 0.7], [x - w * 1.6, h * 0.72], [x - w * 1.6, h * 0.77], [x - w * 0.8, h * 0.78], [x - w * 0.8, h * 0.88], [x, h], [x + w * 0.8, h * 0.88], [x + w * 0.8, h * 0.78], [x + w * 1.6, h * 0.77], [x + w * 1.6, h * 0.72], [x + w, h * 0.7], [x + w, 0]];
const arch = (x: number, w: number, y: number, h: number): P2[] => [[x - w, y], [x - w, y + h * 0.6], ...curve([x - w, y + h * 0.6], [x - w * 0.7, y + h * 0.88], [x, y + h], 4), ...curve([x, y + h], [x + w * 0.7, y + h * 0.88], [x + w, y + h * 0.6], 4), [x + w, y]];
const row = (n: number, x0: number, dx: number, f: (x: number, i: number) => P2[]) => Array.from({length: n}, (_, i) => f(x0 + i * dx, i));
const circ = (x: number, y: number, r: number): P2[] => Array.from({length: 20}, (_, i) => [x + Math.cos((i * TAU) / 20) * r, y + Math.sin((i * TAU) / 20) * r]);
type L = {z: number; c: string; e: string; s: P2[][]; h: P2[][]; hc: string; d: number};
const LAY: L[] = [
  {z: 60, c: '#2f8a86', e: '#5fb5ae', hc: '#ffd98a', d: 0, s: [[[-560, 0], [-560, 90], [-420, 150], [-250, 110], [-90, 170], [90, 170], [260, 120], [420, 160], [560, 96], [560, 0]], tower(-330, 26, 330), tower(330, 26, 330), dome(-180, 60, 120, 110), dome(180, 60, 120, 110)], h: [...row(2, -330, 660, (x) => arch(x, 9, 170, 44)), ...row(2, -180, 360, (x) => arch(x, 14, 80, 60))]},
  {z: 10, c: '#fbeed3', e: '#ffffff', hc: '#ffb95a', d: 0.05, s: [[[-230, 0], [-230, 150], [230, 150], [230, 0]], dome(0, 142, 146, 212), tower(-272, 24, 300), tower(272, 24, 300), [[-4, 350], [-4, 384], [4, 384], [4, 350]]], h: [arch(0, 40, 0, 116), ...row(2, -120, 240, (x) => arch(x, 22, 34, 84)), ...row(2, -190, 380, (x) => arch(x, 16, 44, 66)), ...row(5, -80, 40, (x) => arch(x, 8, 166, 34))]},
  {z: -60, c: '#c9563f', e: '#e58a6d', hc: '#ffe0a0', d: 0.1, s: [[[-600, 0], [-600, 96], [-520, 96], [-520, 142], [-430, 142], [-430, 104], [-330, 104], [-330, 0]], [[330, 0], [330, 118], [410, 118], [410, 88], [500, 88], [500, 150], [596, 150], [596, 0]], dome(-475, 34, 140, 56), dome(548, 36, 148, 58)], h: [...row(3, -565, 90, (x) => arch(x, 15, 22, 46)), ...row(3, 372, 88, (x) => arch(x, 15, 24, 46))]},
  {z: -130, c: '#e3a83c', e: '#ffd98a', hc: '#fff3cf', d: 0.15, s: [[[-470, 0], [-470, 60], [-450, 84], [-392, 84], [-372, 60], [-372, 0]], [[-300, 0], [-300, 50], [-284, 70], [-232, 70], [-216, 50], [-216, 0]], [[220, 0], [220, 56], [238, 78], [290, 78], [306, 56], [306, 0]], [[400, 0], [400, 48], [414, 68], [462, 68], [478, 48], [478, 0]]], h: [arch(-421, 14, 0, 44), arch(-258, 13, 0, 38), arch(263, 13, 0, 42), arch(439, 12, 0, 36)]},
  {z: -205, c: '#3f7f5a', e: '#7fb88a', hc: '#fff', d: 0.2, s: [...[-560, -300, 330, 570].map((x): P2[] => [[x - 6, 0], [x - 6, 60], ...circ(x, 96, 42).slice(15), ...circ(x, 96, 42).slice(0, 15), [x + 6, 60], [x + 6, 0]]), ...[-180, 190, 450, -430].map((x): P2[] => [[x - 30, 0], [x, 104], [x + 30, 0]])], h: []},
];
export const M450PopUpBook: React.FC = () => {
  const t = (useT() + 0.5) % 1, o = ss((t - 0.05) / 0.34) * (1 - ss((t - 0.64) / 0.32)), th = Math.PI * (1 - 0.97 * o); // sudut muka depan: PI tertutup, ~0 terbuka
  const fp = (x: number, r: number, h = 0): V => [x, Math.sin(th) * r + Math.cos(th) * h * 1 + 3, -Math.cos(th) * r + Math.sin(th) * h];
  const over = th > 0.55; // sudut kamera melihat sisi luar kulit
  const front = (
    <g strokeLinejoin="round">
      <path d={pd([fp(-HW - 14, 0), fp(HW + 14, 0), fp(HW + 14, DP + 14), fp(-HW - 14, DP + 14)])} fill="#a83a35" stroke="#7a2424" strokeWidth={5} />
      {over ? <g><path d={pd([fp(-HW + 40, 40), fp(HW - 40, 40), fp(HW - 40, DP - 30), fp(-HW + 40, DP - 30)])} fill="none" stroke="#f0c869" strokeWidth={6} /><path d={pd(Array.from({length: 16}, (_, i) => { const a = (i * TAU) / 16, q = i % 2 ? 92 : 132; return fp(Math.cos(a) * q, DP / 2 + 4 + Math.sin(a) * q); }))} fill="#f0c869" /><path d={pd(Array.from({length: 16}, (_, i) => { const a = (i * TAU) / 16, q = i % 2 ? 56 : 82; return fp(Math.cos(a) * q, DP / 2 + 4 + Math.sin(a) * q); }))} fill="#a83a35" /><path d={pd(Array.from({length: 8}, (_, i) => { const a = (i * TAU) / 8, q = i % 2 ? 22 : 48; return fp(Math.cos(a) * q, DP / 2 + 4 + Math.sin(a) * q); }))} fill="#f0c869" />{[-1, 1].map((s) => [0, 1].map((k) => <path key={`${s}${k}`} d={pd([[0, -60], [44, 0], [0, 60], [-44, 0]].map(([a, b]) => fp(s * (290 + k * 150) + a, DP / 2 + 4 + b)))} fill="none" stroke="#f0c869" strokeWidth={6} />))}</g>
        : <g><path d={pd([fp(-HW, 0), fp(HW, 0), fp(HW, DP), fp(-HW, DP)])} fill="#cfe2b8" /><path d={pd([fp(-86, 0), fp(86, 0), fp(150, DP), fp(-150, DP)])} fill="#f3e2bb" /><path d={pd([fp(-HW + 22, 20), fp(HW - 22, 20), fp(HW - 22, DP - 20), fp(-HW + 22, DP - 20)])} fill="none" stroke="#8fb27a" strokeWidth={4} strokeDasharray="14 10" />{[90, 170, 250, 330].map((r, i) => <path key={r} d={pd([fp(-64 - i * 10, r), fp(64 + i * 10, r)], false)} stroke="#d9bd86" strokeWidth={5} strokeDasharray="26 12" />)}<path d={pd([fp(-HW, 0), fp(HW, 0), fp(HW, DP), fp(-HW, DP)])} fill="#1d2b2a" opacity={0.42 * Math.sin(th)} /></g>}
    </g>
  );
  const back = (
    <g strokeLinejoin="round"><path d={pd([[-HW - 14, -6, 0], [HW + 14, -6, 0], [HW + 14, -6, DP + 14], [-HW - 14, -6, DP + 14]])} fill="#a83a35" stroke="#7a2424" strokeWidth={5} />{[5, 4, 3, 2, 1, 0].map((i) => <path key={i} d={pd([[-HW + i, i * -1 + 2, -1], [HW - i, i * -1 + 2, -1], [HW - i, i * -1 + 2, DP - i], [-HW + i, i * -1 + 2, DP - i]])} fill={i % 2 ? '#e8d6ae' : '#fff6df'} />)}<path d={pd([[-HW, 3, 0], [HW, 3, 0], [HW, 3, DP], [-HW, 3, DP]])} fill="#bfe0df" /><path d={pd([[-HW, 3, 0], [HW, 3, 0], [HW, 3, 150], [-HW, 3, 150]])} fill="#cfe2b8" /></g>
  );
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx="0.5" cy="0.45" r="0.8"><stop offset="0" stopColor="#ffeccb" /><stop offset="0.6" stopColor="#f3cf9f" /><stop offset="1" stopColor="#cf9a6b" /></radialGradient><radialGradient id="sh"><stop offset="0" stopColor="#5a2e18" stopOpacity={0.6} /><stop offset="1" stopColor="#5a2e18" stopOpacity={0} /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <path d={`M0 640C600 620 1300 620 ${W} 640V${H}H0Z`} fill="#d99f6e" opacity={0.55} />
        <ellipse cx={970} cy={800} rx={900} ry={250} fill="url(#sh)" opacity={0.8} />
        {back}
        {/* bulan + bintang bertali muncul */}
        {[[-430, 430, 0], [-250, 520, 1], [250, 540, 2], [430, 440, 1], [0, 600, 0]].map(([x, y, k], i) => { const g = ss((o - 0.55 - i * 0.05) / 0.25); if (g < 0.01) return null; const [a, b] = cam([x, y * (0.6 + 0.4 * g), 60]), [c, d] = cam([x, 10, 100]), sw = 5 * wave(t, 2, i * 0.2); return <g key={i} opacity={g}><path d={`M${c} ${d}L${a + sw} ${b + 26}`} stroke="#8a5a3a" strokeWidth={2.6} opacity={0.45} /><g transform={`translate(${a + sw} ${b}) rotate(${sw * 2}) scale(${g})`}><g opacity={0.2} transform="translate(6 9)"><path d={k === 0 ? 'M16 -40A42 42 0 1 0 16 40A32 32 0 1 1 16 -40Z' : 'M0 -36L10 -11L36 -11L15 5L23 31L0 15L-23 31L-15 5L-36 -11L-10 -11Z'} fill="#3a2a18" /></g><path d={k === 0 ? 'M16 -40A42 42 0 1 0 16 40A32 32 0 1 1 16 -40Z' : 'M0 -36L10 -11L36 -11L15 5L23 31L0 15L-23 31L-15 5L-36 -11L-10 -11Z'} fill={k === 2 ? '#c9563f' : '#f0b93f'} stroke="#fff6df" strokeWidth={4} strokeLinejoin="round" /></g></g>; })}
        {[0, 1].map((ph) => <React.Fragment key={ph}>{ph === 1 && front}{LAY.map((l, li) => {
          if ((l.z >= 0) !== (ph === 0)) return null;
          const an = (Math.PI / 2) * (l.z >= 0 ? ss((o - l.d) / (0.98 - l.d)) : ss((o - 0.85 - l.d * 0.1) / 0.13)), base = l.z >= 0 ? (x: number, y: number, off = 0): V => [x, 4 + Math.sin(an) * y + off * 0.2, l.z + Math.cos(an) * y * 0.8 + off] : (x: number, y: number, off = 0): V => { const b = fp(x, -l.z), k = Math.min(1, y); return [x, b[1] + Math.sin(an) * y * (over ? 0.15 : 1), b[2] + Math.cos(an) * y * 0.7 + off * k]; };
          if (an < 0.03 || (l.z < 0 && over)) return null;
          return (
            <g key={li} strokeLinejoin="round">
              {l.s.map((s, i) => <path key={`s${i}`} d={pd(s.map(([x, y]) => [x + y * 0.24, 5, l.z + 2 + y * 0.42 * Math.sin(an)] as V))} fill="#3a2a18" opacity={l.z >= 0 ? 0.13 : 0} />)}
              {[9, 5].map((q) => l.s.map((s, i) => <path key={`e${q}${i}`} d={pd(s.map(([x, y]) => base(x, y, q)))} fill={l.e} stroke="#fff" strokeOpacity={0.4} strokeWidth={1.5} />))}
              {l.s.map((s, i) => <path key={i} d={pd(s.map(([x, y]) => base(x, y)))} fill={l.c} />)}
              {l.h.map((s, i) => <path key={`h${i}`} d={pd(s.map(([x, y]) => base(x, y, -0.5)))} fill={l.hc} opacity={0.86 + 0.14 * wave(t, 3, i * 0.27)} />)}
              {li === 1 && <g><path d={pd(curve([-104, 176], [-116, 268], [-24, 330]).map(([x, y]) => base(x, y, -1)), false)} stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.9} /><path d={pd([[-230, 138], [230, 138]].map(([x, y]) => base(x, y, -1)), false)} stroke="#c9563f" strokeWidth={9} /><path d={pd(dome(0, 142, 146, 212).map(([x, y]) => base(x, y, -1)), false)} stroke="#e3a83c" strokeWidth={6} fill="none" /></g>}
            </g>
          );
        })}</React.Fragment>)}
      </svg>
    </AbsoluteFill>
  );
};
