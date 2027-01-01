import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** tali tebal dijalin jadi 2028: jalinan bergerak sepanjang tali. */
type Pt = [number, number];
/** Rangka digit dalam kotak w x h (asal kiri atas). n = kepetakan, top = bahagian atas angka 8. */
const dig = (d: string, w: number, h: number, n = 2, top = 0.46): Pt[][] => {
  const se = (cx: number, cy: number, a: number, b: number, k: number, a0: number, a1: number): Pt[] => Array.from({length: k + 1}, (_, i) => {
    const q = a0 + ((a1 - a0) * i) / k, c = Math.cos(q), s = Math.sin(q);
    return [cx + a * Math.sign(c) * Math.abs(c) ** (2 / n), cy + b * Math.sign(s) * Math.abs(s) ** (2 / n)] as Pt;
  });
  const P = Math.PI;
  const sb = (l: Pt[]): Pt[] => [...l, l[1], l[2]];
  if (d === '0') return [sb(se(w / 2, h / 2, w / 2, h / 2, 64, -P / 2, 1.5 * P))];
  if (d === '8') { const a = (h * top) / 2, b = (h - 2 * a) / 2; return [sb(se(w / 2, a, w * 0.43, a, 44, P / 2, 2.5 * P)), sb(se(w / 2, 2 * a + b, w / 2, b, 52, -P / 2, 1.5 * P))]; }
  const b = Math.min(w / 2, h * 0.3), arc = se(w / 2, b, w / 2, b, 34, -P * 0.97, P * (n > 3 ? 0.1 : 0.17)), e = arc[arc.length - 1];
  const di: Pt[] = Array.from({length: 14}, (_, i) => { const q = (i + 1) / 14, m = 1 - q; return [m * m * e[0] + 2 * m * q * (e[0] - w * 0.1) + q * q * 0, m * m * e[1] + 2 * m * q * (e[1] + h * 0.16) + q * q * h] as Pt; });
  return [[...arc, ...di, ...Array.from({length: 8}, (_, i) => [((i + 1) / 8) * w, h] as Pt)]];
};
/** 2028 berpusat di x, atas di y: satu senarai garis setiap digit. */
const yr = (x: number, y: number, w: number, h: number, gap: number, n = 2, top = 0.46): Pt[][][] =>
  ['2', '0', '2', '8'].map((d, i) => dig(d, w, h, n, top).map((l) => l.map((p) => [p[0] + x - (4 * w + 3 * gap) / 2 + i * (w + gap), p[1] + y] as Pt)));
const dp = (ls: Pt[][]) => ls.map((l) => 'M' + l.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')).join('');
/** Titik sama jarak sepanjang garis: [x, y, sudut]. */
const along = (l: Pt[], step: number, off = 0): [number, number, number][] => {
  const o: [number, number, number][] = []; let need = off;
  for (let i = 1; i < l.length; i++) {
    const [ax, ay] = l[i - 1], [bx, by] = l[i], L = Math.hypot(bx - ax, by - ay), a = Math.atan2(by - ay, bx - ax);
    while (need <= L) { o.push([ax + ((bx - ax) * need) / (L || 1), ay + ((by - ay) * need) / (L || 1), a]); need += step; }
    need -= L;
  }
  return o;
};
const len = (l: Pt[]) => l.reduce((s, p, i) => s + (i ? Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]) : 0), 0);
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const L = yr(960, 320, 260, 430, 120, 2.3);

export const N0972BraidRopeYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#f2ece1'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><RG id="b" s="#fbf7ef #e9dfcd" r={0.75} /></defs>
<rect {...R(W, H)} fill="url(#b)" />
{L.flat().map((l, j) => <path key={j} d={dp([l])} fill="none" stroke="#5b4630" strokeOpacity={0.2} strokeWidth={80} strokeLinecap="round" strokeLinejoin="round" transform="translate(12 20)" />)}
{L.flat().map((l, j) => { const n = 2 * Math.round(len(l) / 54), st = len(l) / n, of = md(t * 4, 2), P = along(l, st, st * md(of)).slice(0, n), op = Math.hypot(l[0][0] - l[l.length - 3][0], l[0][1] - l[l.length - 3][1]) > 60; return <g key={j}><path d={dp([l])} fill="none" stroke="#0f2747" strokeWidth={72} strokeLinecap="round" strokeLinejoin="round" />
{P.map((p, q) => { const i = md(q - Math.floor(of), 2), e = op ? Math.min(1, q + md(of), n - 1 - q + 1 - md(of)) : 1; return <g key={q} transform={`translate(${p[0]} ${p[1]}) rotate(${(p[2] * 180) / Math.PI}) scale(${Math.max(0.01, e)})`}><path d="M-24 -36C-4 -36 26 -10 26 34C10 38 -10 20 -12 -2C-14 -16 -18 -28 -24 -36Z" fill={i ? "#f6efe2" : "#1d4480"} /><path d="M-24 -36C-4 -36 26 -10 26 34" fill="none" stroke={i ? "#c9b899" : "#0f2747"} strokeWidth={3} /><path d="M-16 -28C0 -22 14 0 18 26M-20 -33C-6 -26 2 -6 8 20" fill="none" stroke={i ? "#dccfb5" : "#4d7ab8"} strokeWidth={2.2} /></g>; })}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
