import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** 2028 art deco emas dengan kipas: kipas berputar terbuka. */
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
/** Garis jadi bentuk pen kaligrafi: lebar ikut arah (thin..thick, sudut mata pen a). */
const nib = (l: Pt[], thin: number, thick: number, a = 0) => {
  const L: Pt[] = [], R: Pt[] = [];
  l.forEach((p, i) => {
    const q = l[Math.max(0, i - 1)], r = l[Math.min(l.length - 1, i + 1)], t = Math.atan2(r[1] - q[1], r[0] - q[0]), w = (thin + (thick - thin) * Math.abs(Math.sin(t - a)) ** 1.5) / 2;
    L.push([p[0] - Math.sin(t) * w, p[1] + Math.cos(t) * w]); R.push([p[0] + Math.sin(t) * w, p[1] - Math.cos(t) * w]);
  });
  return 'M' + [...L, ...R.reverse()].map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';
};
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const Y = yr(960, 430, 190, 330, 110, 2.2, 0.34);

export const N0902DecoFanYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#0b0b0d'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={700} y2={0} spreadMethod="repeat" gradientTransform={`rotate(25) translate(${t * 700} 0)`}>{['#8e651f', '#fbe9ad', '#c8983c', '#f6dc94', '#8e651f'].map((k, i) => <stop key={i} offset={i / 4} stopColor={k} />)}</linearGradient><RG id="b" s="#24201a #0b0b0d" cx={960} cy={900} r={1000} u /></defs>
<rect {...R(W, H)} fill="url(#b)" />
<g transform="translate(960 900)" stroke="url(#g)" fill="none">{rep(25, (i) => { const k = 0.9 + 0.1 * wave(t, 1), a = ((i - 12) * 7.2 * k * Math.PI) / 180, r = [860, 700, 790, 700][i % 4]; return <g key={i}><path d={`M${Math.sin(a) * 120} ${-Math.cos(a) * 120}L${Math.sin(a) * r} ${-Math.cos(a) * r}`} strokeWidth={i % 2 ? 1.6 : 4} opacity={0.7} /><circle cx={Math.sin(a) * (r + 14)} cy={-Math.cos(a) * (r + 14)} r={i % 2 ? 4 : 8} fill="url(#g)" stroke="none" opacity={0.5 + 0.5 * pulse(t * 2, i / 25, 0.1)} /></g>; })}
{[150, 190, 620].map((r) => <path key={r} d={`M${-r} 0A${r} ${r} 0 0 1 ${r} 0`} strokeWidth={r === 620 ? 2 : 6} opacity={0.75} />)}</g>
<path d="M240 400H1680V800H240Z" fill="#0b0b0d" /><path d="M240 400H1680V800H240ZM256 416H1664V784H256Z" fill="none" stroke="url(#g)" strokeWidth={3.5} />
<g transform="translate(0 5)"><g fill="url(#g)">{Y.map((g, i) => g.map((l, j) => <path key={`${i}${j}`} d={nib(l, 7, 54, 0)} />))}</g><g fill="none" stroke="#0b0b0d" strokeWidth={3}>{Y.map((g, i) => g.map((l, j) => <path key={`${i}${j}`} d={nib(l, 0, 30, 0)} opacity={0.75} />))}</g></g>
<rect y={900} width={W} height={180} fill="#0b0b0d" /><path d="M0 900H1920M0 912H1920" stroke="url(#g)" strokeWidth={3} />{rep(16, (i) => <path key={i} d={`M${i * 120 + 60} 930L${i * 120 + 110} 990L${i * 120 + 60} 1050L${i * 120 + 10} 990Z`} fill="none" stroke="url(#g)" strokeWidth={2.5} />)}
      </svg>
    </AbsoluteFill>
  );
};
