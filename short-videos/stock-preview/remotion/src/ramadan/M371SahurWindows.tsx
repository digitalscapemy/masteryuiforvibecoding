import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Blok pangsapuri waktu sahur: tingkap menyala dan padam bergilir, setiap satu ada cerita kecil tanpa orang. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const r = mulberry32(371);
const NAV = '#1b2150', DK = '#12163a';
const WARM = [['#ffc768', '#f3a546'], ['#ffd98a', '#eeb25a'], ['#ffb46a', '#e58a48'], ['#a8dcd2', '#6fb5ad'], ['#ffe6b0', '#eec27a']];
const WIN = N(6, (row) => N(7, (c) => ({row, c, k: (row * 5 + c * 3 + Math.floor(r() * 2)) % 9, col: Math.floor(r() * 5), at: ((c * 0.09 + (5 - row) * 0.13 + r() * 0.12) % 1), len: 0.42 + r() * 0.3, cur: r() > 0.45, bal: (c * 2 + row) % 5 === 0}))).flat();
const on = (t: number, at: number, len: number) => { const d = (t - at + 2) % 1; const e = (a: number) => Math.min(1, Math.max(0, a / 0.012)); return Math.min(e(d), e(len - d)) * (d < 0.03 ? 0.65 + 0.35 * Math.cos(d * 420) ** 2 : 1); };
const Scene: React.FC<{k: number; t: number; ph: number}> = ({k, t, ph}) => { // dalam kotak 116 x 100, asal bawah tengah
  const c = '#5a2f3a';
  switch (k) {
    case 0: return <g><path d="M-58 0H58V-8H-58Z" fill={c} /><path d="M-30 -8V-34H16V-8Z" fill={c} /><path d="M16 -30H34" stroke={c} strokeWidth={5} /><path d="M-34 -36H20" stroke={c} strokeWidth={5} />{N(3, (i) => { const u = (t * 3 + i / 3) % 1; return <path key={i} d={`M${-20 + i * 13} ${-42 - u * 34}q-6 -7 0 -14`} stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.75 * Math.sin(u * Math.PI)} />; })}</g>;
    case 1: return <g transform={`translate(0 -100) rotate(${wave(t, 2, ph) * 8})`}><path d="M0 0V24" stroke={c} strokeWidth={3} /><path d="M-11 26H11L21 46L11 70H-11L-21 46Z" fill={c} /><path d="M-6 32H6L12 46L6 62H-6L-12 46Z" fill="#fff4c8" /></g>;
    case 2: return <g><path d="M-22 0L-26 -26H26L22 0Z" fill="#b5533f" />{N(7, (i) => <path key={i} transform={`translate(0 -26) rotate(${-66 + i * 22 + wave(t, 2, ph + i * 0.08) * 5})`} d="M0 0C-10 -20 -8 -44 0 -58C8 -44 10 -20 0 0Z" fill={i % 2 ? '#3f7a58' : '#569a68'} />)}</g>;
    case 3: return <g><path d="M-58 0H58V-8H-58Z" fill={c} /><path d="M-20 -8C-26 -36 -14 -46 0 -46C14 -46 26 -36 20 -8Z" fill={c} /><path d="M14 -40L22 -58L4 -48ZM-14 -40L-22 -58L-4 -48Z" fill={c} /><path d={`M18 -12C44 -10 ${44 + wave(t, 3, ph) * 9} -34 ${38 + wave(t, 3, ph) * 14} -48`} stroke={c} strokeWidth={7} fill="none" strokeLinecap="round" /></g>;
    case 4: return <g><path d="M0 -100V-78" stroke={c} strokeWidth={4} /><g transform="translate(0 -74)"><ellipse rx={54 * Math.abs(Math.cos(TAU * t * 9 + ph)) + 6} ry={5} fill={c} opacity={0.8} /><circle r={7} fill={c} /></g><path d="M-44 0V-34H-14V0M14 0V-22H48V0" stroke={c} strokeWidth={6} fill="none" /></g>;
    case 5: return <g><path d="M-58 0H58V-9H-58Z" fill={c} />{[-40, -26, -12, 4, 18, 34].map((x, i) => <rect key={x} x={x} y={-9 - [34, 42, 30, 40, 36, 28][i]} width={11} height={[34, 42, 30, 40, 36, 28][i]} fill={['#b5533f', '#3f7a78', c, '#d9a24a', '#7a4a7a', '#3f7a78'][i]} />)}</g>;
    case 6: return <g transform="translate(0 -52)"><circle r={33} fill={c} /><circle r={27} fill="#fff4d8" />{N(12, (i) => <circle key={i} cx={Math.sin(i / 12 * TAU) * 21} cy={Math.cos(i / 12 * TAU) * 21} r={1.8} fill={c} />)}<path d="M0 0V-19" transform={`rotate(${t * 360})`} stroke={c} strokeWidth={4} /><path d="M0 0V-13" transform={`rotate(${130})`} stroke={c} strokeWidth={5} /></g>;
    case 7: return <g><path d="M-58 0H58V-8H-58Z" fill={c} /><path d="M-34 -8Q-34 -26 -14 -26Q6 -26 6 -8Z" fill="#b5533f" /><circle cx={-20} cy={-28} r={7} fill="#7a3a26" /><circle cx={-8} cy={-29} r={7} fill="#7a3a26" /><path d="M20 -8L17 -40H39L36 -8Z" fill="#fff" opacity={0.6} /><path d={`M20 -8L18.4 -28Q28 ${-28 + wave(t, 3, ph) * 3} 37.6 -28L36 -8Z`} fill="#c9564a" /></g>;
    default: return <g><path d={`M-58 -88Q0 ${-58 + wave(t, 2, ph) * 5} 58 -88`} stroke={c} strokeWidth={3} fill="none" />{N(6, (i) => { const u = (i + 0.5) / 6, x = -58 + u * 116, y = -88 + Math.sin(u * Math.PI) * 17; return <path key={i} d={`M${x - 8} ${y}H${x + 8}L${x} ${y + 17}Z`} fill={['#c9564a', '#3f7a78', '#d9a24a'][i % 3]} />; })}<path transform="translate(0 -28) scale(0.2) rotate(-20)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill={c} /></g>;
  }
};
export const M371SahurWindows: React.FC = () => {
  const t = useT(), X0 = 726, CW = 166, Y0 = 262, RH = 152;
  return (
    <AbsoluteFill style={{background: NAV}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141a44" /><stop offset="1" stopColor="#4a4a8c" /></linearGradient><linearGradient id="f" x1="0" x2="1"><stop offset="0" stopColor="#2f3672" /><stop offset="1" stopColor="#262c62" /></linearGradient><radialGradient id="h"><stop offset="0" stopColor="#ffd68a" stopOpacity="0.55" /><stop offset="1" stopColor="#ffd68a" stopOpacity="0" /></radialGradient><clipPath id="w"><rect x={-58} y={-100} width={116} height={100} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#s)" />{N(80, (i) => <circle key={i} cx={(i * 397) % W} cy={(i * 131) % 700} r={1.2 + (i % 3) * 0.8} fill="#e9ecff" opacity={0.4 + 0.4 * wave(t, 1 + (i % 3), i * 0.19)} />)}
        <g transform="translate(210 170) rotate(-24) scale(0.66)"><path d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="#fff0c8" /></g>
        {/* bangunan jauh */}
        {N(9, (i) => { const x = -40 + i * 84, h = 210 + ((i * 97) % 190); return <g key={i}><rect x={x} y={1080 - h} width={90} height={h} fill="#333a7c" />{N(Math.floor(h / 44), (q) => N(3, (c) => <rect key={q + '-' + c} x={x + 14 + c * 24} y={1080 - h + 18 + q * 42} width={13} height={20} fill="#ffcf7a" opacity={(q * 3 + c * 7 + i * 5) % 4 ? 0.1 : 0.35 + 0.35 * wave(t, 1, i * 0.2 + q * 0.3)} />))}</g>; })}
        <g transform="translate(300 860)" fill={DK}><path d="M-120 220V0C-140 -70 -40 -90 0 -160C40 -90 140 -70 120 0V220Z" /><path d="M-4 -160V-196H4V-160Z" /><path transform="translate(0 -210) scale(0.15) rotate(-20)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="#ffd98a" /><path d="M170 220V-150H164V-164H174L186 -232L198 -164H208V-150H202V220Z" />{N(4, (i) => <path key={i} d={`M${-84 + i * 46} 130V90a14 16 0 0 1 28 0V130Z`} fill="#ffcf7a" opacity={0.85} />)}<circle cx={186} cy={-140} r={46} fill="url(#h)" /></g>
        {/* bumbung: tangki, antena */}
        <g fill={DK}><rect x={820} y={120} width={96} height={76} rx={10} /><path d="M830 196V226M906 196V226" stroke={DK} strokeWidth={9} /><rect x={812} y={112} width={112} height={14} rx={6} /><path d="M1180 226V90M1140 110H1220M1150 134H1210" stroke={DK} strokeWidth={7} /><path d="M1560 226V178H1700V226Z" /><g transform={`translate(1460 200) rotate(-24)`}><path d="M-44 -12A46 46 0 0 1 44 -12Z" transform="scale(1 -1)" /><path d="M0 -10V-34" stroke={DK} strokeWidth={5} /></g></g><circle cx={1180} cy={86} r={6} fill="#ff6a5a" opacity={0.5 + 0.5 * wave(t, 5)} />
        <rect x={X0 - 32} y={222} width={W} height={H} fill="url(#f)" /><rect x={X0 - 48} y={210} width={W} height={22} fill="#454d94" /><rect x={X0 - 32} y={232} width={26} height={H} fill="#1f2556" />
        {N(6, (i) => <rect key={i} x={X0 - 32} y={Y0 + 124 + i * RH} width={W} height={9} fill="#3a4286" />)}
        {WIN.map((w, i) => {
          const o = on(t, w.at, w.len), x = X0 + 76 + w.c * CW, y = Y0 + 108 + w.row * RH, [a, b] = WARM[w.col];
          return (
            <g key={i} transform={`translate(${x} ${y})`}><rect x={-120} y={-160} width={240} height={220} fill="url(#h)" opacity={0.55 * o} /><rect x={-66} y={-108} width={132} height={116} rx={3} fill="#4b539c" /><rect x={-58} y={-100} width={116} height={100} fill="#161b46" /><path d="M-58 -30L10 -100H40L-58 0Z" fill="#3a4486" opacity={0.6} />
              <g opacity={o} clipPath="url(#w)"><rect x={-58} y={-100} width={116} height={100} fill={a} /><path d="M-58 0L-10 -60L58 0Z" fill={b} opacity={0.55} /><circle cy={-104} r={50} fill="#fff6d8" opacity={0.5} /><Scene k={w.k} t={t} ph={(i * 0.37) % 1} />{w.cur && <g fill={['#c9564a', '#3f8a86', '#7a5a9a'][i % 3]} opacity={0.9}><path d={`M-60 -102H${-26}C-28 -60 ${-38 + wave(t, 1, i * 0.2) * 4} -30 ${-46 + wave(t, 1, i * 0.2) * 5} 2H-60Z`} /><path d={`M60 -102H26C28 -60 ${38 - wave(t, 1, i * 0.2) * 4} -30 ${46 - wave(t, 1, i * 0.2) * 5} 2H60Z`} /></g>}</g>
              <path d="M0 -100V0" stroke="#4b539c" strokeWidth={5} /><rect x={-72} y={2} width={144} height={10} fill="#5a63b0" />
              {w.bal && <g><path d={`M-76 26H76M-76 -22H76` + N(12, (q) => `M${-74 + q * 13.4} -22V26`).join('')} stroke="#0f1336" strokeWidth={5} /><rect x={-82} y={24} width={164} height={9} fill="#5a63b0" />{N(3, (q) => <path key={q} transform={`translate(${-46 + q * 46} -18) rotate(${wave(t, 2, q * 0.2 + i * 0.1) * 5})`} d="M-15 0H15V34L0 28L-15 34Z" fill={['#e9ecff', '#f2a65a', '#8fd0c6'][(q + i) % 3]} opacity={0.9} />)}</g>}
              {!w.bal && i % 4 === 1 && <g><rect x={-34} y={16} width={68} height={26} rx={4} fill="#5a63b0" /><circle cx={-12} cy={29} r={9} fill="#1f2556" /><path d="M-19 29H-5M-12 22V36" transform={`rotate(${t * 1080} -12 29)`} stroke="#7a83cc" strokeWidth={3} /></g>}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
