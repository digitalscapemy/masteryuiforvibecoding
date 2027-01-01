// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, pulse, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
/** Cerah (k > 0) atau gelapkan (k < 0) warna. */
const sh = (c: string, k: number) => col(c, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** keluarga pelayan tanah liat | badan memantul bergilir, kabel melambai | meja studio | depan | claymation | pastel | atas */
export const U0515ClayServers: React.FC = () => {
  const t = useT();
  const SV = [[560, 210, 220, '#8fd3c8', '#4fa99c', 1], [900, 270, 370, '#ffb49a', '#e0775a', 2], [1300, 330, 540, '#b7a6f2', '#7a66cf', 3]];
  const J = (i) => { const q = fr(t * 2 - i * 0.16), a = cl(q / 0.34), h = 4 * a * (1 - a) * (110 - i * 18), ld = pulse(q, 0.36, 0.05) * 0.16 + pulse(q, 0.97, 0.05) * 0.1 - pulse(q, 0.1, 0.06) * 0.08; return [h, 1 - ld]; };
  return (
    <AbsoluteFill style={{background: '#ffe1d6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.5" cy="0.35" r="0.9" c="#fff4ee,#ffe1d6,#f2bba8" /><RG id="st" cx="0.5" cy="0.2" r="0.8" c="#fffaf5,#ffd9c9,#eeae98" />{SV.map(([, , , a, b], i) => <RG key={i} id={`b${i}`} cx="0.32" cy="0.2" r="1" c={`${sh(a, 0.35)},${a},${b}`.replace(/rgb\((\d+),(\d+),(\d+)\)/g, (_, x, y, z) => '#' + [x, y, z].map((v) => (+v).toString(16).padStart(2, '0')).join(''))} />)}<RG id="lg" cx="0.35" cy="0.3" r="0.8" c="#ffffff,#8ff0b4,#2fae70" /><RG id="ly" cx="0.35" cy="0.3" r="0.8" c="#ffffff,#ffe07a,#dd9f1f" /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d="M0 860Q960 790 1920 860V1080H0Z" fill="url(#st)" />
        {[0, 1].map((i) => { const [x1, w1] = SV[i], [x2, w2] = SV[i + 1], a = x1 + w1 / 2 - 20, b = x2 - w2 / 2 + 20; return <g key={i}><path d={`M${a} 880C${a + 60} ${960 + 20 * wave(t, 2, i * 0.3)} ${b - 60} ${960 - 20 * wave(t, 2, i * 0.3)} ${b} 880`} stroke="#c98873" strokeWidth={26} fill="none" opacity={0.35} transform="translate(0 16)" /><path d={`M${a} 880C${a + 60} ${960 + 20 * wave(t, 2, i * 0.3)} ${b - 60} ${960 - 20 * wave(t, 2, i * 0.3)} ${b} 880`} stroke={['#f5c04a', '#5fa8e8'][i]} strokeWidth={26} fill="none" strokeLinecap="round" /><path d={`M${a} 874C${a + 60} ${952 + 20 * wave(t, 2, i * 0.3)} ${b - 60} ${952 - 20 * wave(t, 2, i * 0.3)} ${b} 874`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.45} /></g>; })}
        {SV.map(([x, w, h, , b, n], i) => { const [jy, sy] = J(i), sx = 1 + (1 - sy) * 0.7, rw = h / n; return <g key={i}><ellipse cx={x} cy={908} rx={w * 0.62 * (1 - jy / 420)} ry={26 * (1 - jy / 300)} fill="#a65a44" opacity={0.35} /><g transform={`translate(${x} ${900 - jy}) scale(${sx} ${sy})`}><rect x={-w / 2 + 14} y={-22} width={44} height={28} rx={14} fill={b} /><rect x={w / 2 - 58} y={-22} width={44} height={28} rx={14} fill={b} /><rect x={-w / 2} y={-h - 10} width={w} height={h} rx={54} fill={`url(#b${i})`} /><path d={`M${-w / 2 + 26} ${-h + 50}Q${-w / 2 + 28} ${-h + 16} ${-w / 2 + 70} ${-h + 14}`} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.6} />
          {A(n, (j) => <g key={j} transform={`translate(0 ${-h - 10 + rw * (j + 0.5)})`}><rect x={-w / 2 + 28} y={-rw * 0.3} width={w - 56} height={rw * 0.6} rx={28} fill={b} opacity={0.75} />{[0, 1, 2].map((q) => <rect key={q} x={-w / 2 + 52 + q * 24} y={-rw * 0.15} width={12} height={rw * 0.3} rx={6} fill="#fff" opacity={0.45} />)}<circle cx={w / 2 - 92} r={13} fill="url(#ly)" opacity={0.6 + 0.4 * wave(t, 3, j * 0.3)} /><circle cx={w / 2 - 56} r={13} fill="url(#lg)" opacity={0.6 + 0.4 * wave(t, 4, j * 0.2 + i * 0.3)} /></g>)}</g></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
