import React, {useMemo} from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0361StrelitziaBird: React.FC = () => {
  const t = useT();
  const bg = useMemo(() => { const r = mulberry32(37), nx = 9, ny = 5, P = R((nx + 1) * (ny + 1)).map((i) => { const x = i % (nx + 1), y = Math.floor(i / (nx + 1)); return [x * (1920 / nx) + (x % nx ? (r() - 0.5) * 150 : 0), y * (1080 / ny) + (y % ny ? (r() - 0.5) * 150 : 0)]; }); return R(nx * ny).flatMap((i) => { const x = i % nx, y = Math.floor(i / nx), a = y * (nx + 1) + x, T = [[a, a + 1, a + nx + 2], [a, a + nx + 2, a + nx + 1]]; return T.map((q) => ({d: 'M' + q.map((j) => P[j].join(' ')).join('L') + 'Z', k: r(), x})); }); }, []);
  const B = ({x, y, s, m, ph, a}: {x: number; y: number; s: number; m: number; ph: number; a: number}) => { const k = 0.25 + 0.75 * (0.5 + 0.5 * wave(t, 1, ph)), nd = wave(t, 1, ph + 0.2) * 7; return <g transform={`translate(${x} ${y}) scale(${s * m} ${s}) rotate(${a + nd})`}>
    {[[-64, '#f5a01f', '#d97a0c'], [-36, '#ffbf3c', '#f08c14'], [-8, '#ff9a1f', '#d9660c'], [18, '#ffd25c', '#f2a022']].map(([b, c, d], i) => <g key={i} transform={`translate(-20 -20) rotate(${(+b * k) + 34 * (1 - k)})`}><path d="M0 0L-38 -120L-6 -300L4 -120Z" fill={c as string} /><path d="M0 0L34 -110L-6 -300L4 -120Z" fill={d as string} /></g>)}
    <g transform={`translate(-10 -16) rotate(${44 - k * 20})`}><path d="M0 0L-20 -90L10 -250L18 -100Z" fill="#3a5ae6" /><path d="M0 0L34 -80L10 -250L18 -100Z" fill="#1f2f9c" /><path d="M10 -250L-14 -196L34 -190Z" fill="#6f8cff" /></g>
    <path d="M-60 20L40 -34L330 30L60 40Z" fill="#2fae8a" /><path d="M-60 20L60 40L330 30L40 78Z" fill="#14735f" /><path d="M40 -34L330 30L120 2Z" fill="#e0457a" /><path d="M-60 20L40 78L-20 110Z" fill="#0f5a4c" /></g>; };
  return (
    <Svg bg="#0f5a66">
      {bg.map((q, i) => <path key={i} d={q.d} fill={mix(['#0f5a66', '#17777c', '#1f9490', '#0c4655', '#3aa99a'][Math.floor(q.k * 5)], '#c9f2dc', 0.16 * (0.5 + 0.5 * wave(t, 1, q.k + q.x * 0.1)))} stroke="#0c4655" strokeWidth={2} />)}
      {[[1300, 1120, -36, 1.1], [1480, 1130, -12, 1.24], [1660, 1120, 14, 1.2], [1840, 1120, 34, 1.1], [1130, 1130, -56, 0.9]].map(([x, y, a, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, i * 0.17) * 2.4}) scale(${s})`}><path d="M0 0L-96 -300L-60 -520L0 -660L0 0Z" fill={i % 2 ? '#1f8a62' : '#2fa873'} /><path d="M0 0L0 -660L76 -480L90 -280Z" fill={i % 2 ? '#0f5f4a' : '#187a58'} />{R(5).map((j) => <path key={j} d={`M0 ${-120 - j * 96}L-70 ${-210 - j * 84}M0 ${-120 - j * 96}L66 ${-200 - j * 82}`} stroke="#0c4655" strokeWidth={4} opacity={0.5} />)}</g>)}
      {[[1180, 1100, 1120, 530], [1480, 1100, 1390, 410], [1760, 1100, 1700, 590]].map(([x0, y0, x1, y1], i) => <path key={i} d={`M${x0 - 13} ${y0}L${x1 - 12} ${y1}H${x1 + 12}L${x0 + 15} ${y0}Z`} fill={i % 2 ? '#3fae7c' : '#2f9a6e'} stroke="#0c4655" strokeWidth={3} />)}
      <B x={1130} y={510} s={0.84} m={-1} ph={0.35} a={-8} /><B x={1390} y={390} s={1.16} m={1} ph={0} a={-6} /><B x={1700} y={580} s={0.86} m={-1} ph={0.65} a={4} />
      <path d="M0 1080L0 1010L260 1040L520 1000L900 1050L1300 1014L1620 1050L1920 1006V1080Z" fill="#0a3644" /><path d="M260 1040L520 1000L640 1080H200Z" fill="#124a58" />
    </Svg>
  );
};
