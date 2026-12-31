import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pemandangan udara bercorak batik marbling: sungai surut meninggalkan urat dasar kering dan bot tersadai, kemudian air kembali. */
const r = mulberry32(380);
const cy = (x: number) => 560 + 190 * Math.sin(x / 300 + 0.4) + 60 * Math.sin(x / 130 + 1);
const BAND = Array.from({length: 17}, (_, i) => i - 8);
const PAL = ['#b9552f', '#d98a52', '#efbf86', '#8f3a26', '#e3a266', '#c96a3c', '#f5d6a6'];
const VEIN = Array.from({length: 46}, (_, i) => { const x = 40 + i * 42, s = i % 2 ? 1 : -1; let px = x, py = cy(x) + (r() - 0.5) * 40; const p = [[px, py]]; for (let k = 0; k < 5; k++) { px += 14 + r() * 26; py += s * (12 + r() * 22); p.push([px, py]); } return p; });
const TREE = Array.from({length: 110}, () => { const x = r() * W, d = (r() > 0.5 ? 1 : -1) * (190 + r() * 420); return {x, y: cy(x) + d, s: 8 + r() * 13, c: ['#5f7a45', '#7f9450', '#46633a'][Math.floor(r() * 3)]}; });
const DOT = Array.from({length: 240}, () => ({x: r() * W, y: r() * H, s: 1.5 + r() * 3.5}));
export const W380DryRiver: React.FC = () => {
  const t = useT(), w = 0.5 + 0.5 * Math.cos(TAU * t), hw = 10 + w * 112;
  const line = (d: number, a: number, ph: number) => Array.from({length: 65}, (_, i) => { const x = -20 + i * 31, y = cy(x) + d + a * Math.sin(x / 90 + ph + TAU * t) + a * 0.7 * Math.sin(x / 47 + ph * 2 - TAU * t); return `${x} ${y.toFixed(1)}`; });
  const strip = (h: number, a: number, ph: number) => { const A = line(-h, a, ph), B = line(h, a, ph + 2).reverse(); return `M${A.join('L')}L${B.join('L')}Z`; };
  const boat = (x: number, d: number, s: number, a: number, c: string) => { const fl = Math.min(1, Math.max(0, (hw - Math.abs(d) - 8) / 30)), y = cy(x) + d + fl * 6 * wave(t, 3, x / 700); return <g key={x} transform={`translate(${x} ${y}) rotate(${a + (1 - fl) * 13 + fl * 4 * wave(t, 2, x / 500)}) scale(${s})`}><path d="M-74 0C-56 -36 34 -40 88 0C34 40 -56 36 -74 0Z" fill="#4a1f14" opacity={0.42} transform={`translate(${6 + (1 - fl) * 8} ${9 + (1 - fl) * 9})`} />{fl > 0.05 && <path d="M-84 0C-64 -46 38 -50 100 0C38 50 -64 46 -84 0Z" fill="none" stroke="#dff4f2" strokeWidth={5} opacity={fl * 0.8} />}<path d="M-74 0C-56 -36 34 -40 88 0C34 40 -56 36 -74 0Z" fill="#fff0d2" /><path d="M-62 0C-46 -26 28 -30 70 0C28 30 -46 26 -62 0Z" fill={c} /><path d="M-34 -21V21M2 -26V26M36 -19V19" stroke="#6b3a20" strokeWidth={8} /><path d="M10 -40L64 34" stroke="#c99a5c" strokeWidth={6} strokeLinecap="round" /></g>; };
  return (
    <AbsoluteFill style={{background: '#d98a52'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <rect width={W} height={H} fill="#e3a266" />
      {/* jalur marbling mengikut sungai */}
      {[...BAND].sort((a, b) => Math.abs(b) - Math.abs(a)).map((k) => { const h = 150 + Math.abs(k) * 62; if (k < 0) return null; return <g key={k}><path d={strip(h + 40, 16 + k * 4, k * 1.3)} fill={PAL[(k * 3) % 7]} /><path d={`M${line(-h - 40, 16 + k * 4, k * 1.3).join('L')}`} fill="none" stroke="#fff0d2" strokeWidth={3.5} opacity={0.75} /><path d={`M${line(h + 40, 16 + k * 4, k * 1.3 + 2).join('L')}`} fill="none" stroke="#fff0d2" strokeWidth={3.5} opacity={0.75} />{k % 2 === 1 && <path d={`M${line(-h - 14, 16 + k * 4, k * 1.3).join('L')}`} fill="none" stroke="#5c2417" strokeWidth={9} strokeDasharray="1 24" strokeLinecap="round" opacity={0.75} />}{k % 2 === 0 && <path d={`M${line(h + 14, 16 + k * 4, k * 1.3 + 2).join('L')}`} fill="none" stroke="#5c2417" strokeWidth={9} strokeDasharray="1 24" strokeLinecap="round" opacity={0.75} />}</g>; })}
      {TREE.map((q, i) => <g key={i}><circle cx={q.x + 5} cy={q.y + 7} r={q.s} fill="#5c2417" opacity={0.36} /><circle cx={q.x} cy={q.y} r={q.s} fill={q.c} /><circle cx={q.x - q.s * 0.3} cy={q.y - q.s * 0.3} r={q.s * 0.4} fill="#c3cf86" opacity={0.75} /></g>)}
      {/* dasar kering */}
      <path d={strip(136, 9, 0.5)} fill="#8f5a38" /><path d={strip(118, 9, 0.5)} fill="#c79468" />{Array.from({length: 5}, (_, i) => <path key={i} d={`M${line(-90 + i * 45, 7, i * 1.7).join('L')}`} fill="none" stroke="#9c6640" strokeWidth={4} opacity={0.6} />)}
      {VEIN.map((p, i) => <path key={i} d={`M${p.map((v) => v.map((n) => n.toFixed(0)).join(' ')).join('L')}`} fill="none" stroke="#7a4a2c" strokeWidth={5 - (i % 3)} strokeLinejoin="round" strokeLinecap="round" opacity={0.7} />)}
      {/* air */}
      <path d={strip(hw + 9, 9, 0.5)} fill="#e9d9b6" opacity={0.75} /><path d={strip(hw, 9, 0.5)} fill="#1f7f94" /><path d={strip(hw * 0.68, 8, 1.6)} fill="#2f9fae" /><path d={strip(hw * 0.32, 6, 2.7)} fill="#66c3c4" opacity={0.85} />{[-0.52, 0.05, 0.55].map((q, i) => <path key={q} d={`M${line(hw * q, 7, i * 2).join('L')}`} fill="none" stroke="#e6fbf6" strokeWidth={4.5} strokeDasharray="70 50 24 56" strokeDashoffset={-t * 200 * (3 + i)} strokeLinecap="round" opacity={0.75 * Math.min(1, w * 3 + 0.2)} />)}
      {boat(1180, 52, 1.05, 16, '#c9482f')}{boat(720, -58, 0.86, -24, '#2f6f7a')}{boat(390, 44, 0.66, 30, '#e0a83a')}
      {/* burung melintas */}
      {[0, 1, 2, 3].map((i) => { const q = (t + 0.06 * i) % 1, f = wave(t, 9, i * 0.23) * 13; return <g key={i} transform={`translate(${-100 + q * (W + 200)} ${240 + i * 34 + (i % 2) * 40 - q * 120}) rotate(76) scale(.62)`}><path d={`M0 -34C8 -20 8 10 0 36C-8 10 -8 -20 0 -34ZM-4 -10L-${70 - f} ${16 + f}L-4 8ZM4 -10L${70 - f} ${16 + f}L4 8Z`} fill="#5c2417" opacity={0.26} transform="translate(60 50)" /><path d={`M0 -34C8 -20 8 10 0 36C-8 10 -8 -20 0 -34ZM-4 -10L-${70 - f} ${16 + f}L-4 8ZM4 -10L${70 - f} ${16 + f}L4 8Z`} fill="#fff8e8" /></g>; })}
      {DOT.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.s} fill={i % 2 ? '#fff0d2' : '#5c2417'} opacity={0.25} />)}
    </svg></AbsoluteFill>
  );
};
