import React from 'react';
import {useT, wave} from '../lib';
import {cl, dig, ez, fr, LG, lerp, mix, RG, Svg} from './N0401Kit';

/** Empat permaidani terurai dari rel atas: 3, 2, 1 (sempit) kemudian permaidani lebar 2028 menutup; gulungan bawah mengecil ikut panjang terurai. Jumbai beralun. */
export const N0486CarpetUnroll: React.FC = () => {
  const t = fr(useT() + 0.68), Y0 = 130, LEN = 800;
  const rug = (x: number, w: number, u: number, c: string[], s: string, k: string, dw: number) => { if (u < 0.004) return null; const L = LEN * u, r = 16 + 40 * (1 - u), n = Math.round(w / 40), id = `c${k}`, sway = 3 * wave(t, 2, x * 0.001) * u; return <g key={k}><clipPath id={id}><rect x={x - 10} y={Y0} width={w + 20} height={L} /></clipPath><rect x={x + 14} y={Y0} width={w} height={L + 26} fill="#2b1408" opacity={0.3} />
    <g clipPath={`url(#${id})`}><rect x={x} y={Y0} width={w} height={LEN} fill={c[0]} /><rect x={x + 16} y={Y0 + 18} width={w - 32} height={LEN - 40} fill={c[1]} /><rect x={x + 44} y={Y0 + 46} width={w - 88} height={LEN - 96} fill={c[0]} />
      {Array.from({length: n}, (_, i) => [Y0 + 32, Y0 + LEN - 36].map((y) => <path key={`${i}${y}`} d={`M${x + (i + 0.5) * (w / n)} ${y - 13}l14 13l-14 13l-14 -13Z`} fill={i % 2 ? c[2] : c[3]} />))}{Array.from({length: 18}, (_, i) => [x + 30, x + w - 30].map((q) => <path key={`${i}${q}`} d={`M${q} ${Y0 + 62 + i * 40}l12 12l-12 12l-12 -12Z`} fill={i % 2 ? c[2] : c[3]} />))}
      {[...s].map((ch, i) => { const q = s.length > 1 ? 36 : 0, cx = x + w / 2 + (i - (s.length - 1) / 2) * (dw + 96); return <g key={i} fill="none" strokeLinejoin="miter"><path d={dig('O', ch, cx - dw / 2, Y0 + 230, dw, 330)} stroke={c[2]} strokeWidth={s.length > 1 ? 86 : 84} /><path d={dig('O', ch, cx - dw / 2, Y0 + 230, dw, 330)} stroke={c[3]} strokeWidth={54} /><path d={`M${cx - 34} ${Y0 + 150}l34 -34l34 34l-34 34ZM${cx - 34} ${Y0 + 660}l34 -34l34 34l-34 34Z`} fill={c[2]} />{0 * q}</g>; })}
      {Array.from({length: 134}, (_, i) => <path key={i} d={`M${x} ${Y0 + i * 6}h${w}`} stroke="#000" strokeWidth={1.6} opacity={0.1} />)}</g>
    {u < 0.995 ? <g><rect x={x - 6} y={Y0 + L - r * 0.4} width={w + 12} height={r * 2} rx={r} fill="url(#ro)" /><rect x={x - 6} y={Y0 + L - r * 0.4} width={w + 12} height={r * 2} rx={r} fill={c[0]} opacity={0.6} /><ellipse cx={x + w + 4} cy={Y0 + L + r * 0.6} rx={r * 0.36} ry={r} fill={c[2]} /><ellipse cx={x + w + 4} cy={Y0 + L + r * 0.6} rx={r * 0.18} ry={r * 0.5} fill={c[0]} /></g> : Array.from({length: Math.round(w / 15)}, (_, i) => <path key={i} d={`M${x + 7 + i * 15} ${Y0 + LEN - 2}q${sway} 18 ${sway * 1.6 + 2 * wave(t, 3, i * 0.06)} 40`} stroke={i % 2 ? '#f6e6c4' : '#dcc497'} strokeWidth={7} strokeLinecap="round" fill="none" />)}</g>; };
  const back = 1 - ez(t, 0.84, 0.99), RD = ['#a8202c', '#e9d3a4', '#1f3f7a', '#f2b53c'], BL = ['#1f3f7a', '#e9d3a4', '#a8202c', '#f6e6c4'], SA = ['#e09a24', '#7a1f1c', '#1f5f5a', '#fff3d2'];
  const big = ez(t, 0.42, 0.62) * back;
  return (
    <Svg bg="#c9a97c">
      <defs><LG i="wl" s={['#d9bd92', '#b8946a']} /><LG i="ro" s={['#ffffff', '#000000@0.9', '#000000']} /><RG i="lt" s={['#fff3d0/0.6', '#fff3d0/0']} /><LG i="rd" s={['#6b3f1c', '#c98a4a@0.4', '#4a2810']} /></defs>
      <rect width={1920} height={1080} fill="url(#wl)" />{Array.from({length: 10}, (_, r) => Array.from({length: 11}, (_, c) => <rect key={`${r}${c}`} x={c * 190 - (r % 2) * 95 + 3} y={r * 108 + 3} width={184} height={102} rx={6} fill={mix('#d6ba8f', '#b08c60', ((r * 7 + c * 3) % 10) / 10)} opacity={0.7} />))}<circle cx={700} cy={260} r={760} fill="url(#lt)" />
      {(['3', '2', '1'] as const).map((s, i) => rug(430 + i * 375, 310, ez(t, 0.02 + i * 0.12, 0.13 + i * 0.12) * (1 - ez(t, 0.64, 0.68)), [RD, BL, SA][i], s, `a${i}`, 130))}
      {rug(310, 1300, big, RD, '2028', 'y', 172)}
      <rect x={220} y={96} width={1480} height={40} rx={18} fill="url(#rd)" />{[220, 1700].map((x) => <circle key={x} cx={x} cy={116} r={34} fill="#c98a4a" stroke="#4a2810" strokeWidth={5} />)}{Array.from({length: 15}, (_, i) => <path key={i} d={`M${300 + i * 94} 92v50`} stroke="#4a2810" strokeWidth={8} />)}
      <rect y={1036} width={1920} height={44} fill="#8a6540" />{0 * lerp(0, 1, cl(0))}
    </Svg>
  );
};
