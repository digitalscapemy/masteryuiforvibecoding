import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit bitmap 5×7. */
const BM: Record<number, string[]> = {2: ['01110', '10001', '00001', '00110', '01000', '10000', '11111'], 0: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'], 8: ['01110', '10001', '10001', '01110', '10001', '10001', '01110']};
/** Sel "2028": [lajur 0..22, baris 0..6, digit]. */
const CELLS = [2, 0, 2, 8].flatMap((d, n) => BM[d].flatMap((row, j) => row.split('').flatMap((v, i) => (v === '1' ? [[n * 6 + i, j, n]] : []))));
const YR = [2, 0, 2, 8];
const B = YR.map((d) => BM[d].flatMap((r, j) => r.split('').flatMap((c, i) => (c === '1' ? [[i, j]] : []))));
/** Bola keranjang masuk gelung di sebelah papan mentol 2028, gaya pop art. */
export const N0679HoopBuzzer: React.FC = () => {
  const t = useT();
  const u = md(t * 2 + 0.3), p = u < 0.5 ? [1060 + u * 2 * 340, 760 - Math.sin(u * 2 * 1.9) * 620 / Math.sin(1.571) * 1] : [1400, 760 - Math.sin(1.9) * 620 + (u - 0.5) ** 2 * 4 * 1060], net = pulse(u, 0.72, 0.07), ba = u * 720;
  const on = Math.floor(t * 16) % 8 !== 0;
  return (
    <AbsoluteFill style={{background: '#ff8a1f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="h" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={13} cy={13} r={8} fill="#ffb347" /></pattern><pattern id="k" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={9} cy={9} r={5} fill="#1f5fd0" /></pattern></defs>
<rect width={W} height={H} fill="#ff8a1f" /><rect width={W} height={H} fill="url(#h)" /><g transform={`translate(1400 300) rotate(${t * 30})`}>{Array.from({length: 24}, (_, i) => <path key={i} d="M0 0L-110 -1700H110Z" fill={i % 2 ? '#ffe14a' : 'none'} opacity={0.8} transform={`rotate(${i * 15})`} />)}</g>
<path d="M0 930H1920V1080H0Z" fill="#1f3fa8" stroke="#111" strokeWidth={9} /><path d="M0 930H1920V1080H0Z" fill="url(#k)" />
<g transform="translate(110 190)"><rect x={16} y={20} width={830} height={430} rx={30} fill="#111" /><rect width={830} height={430} rx={30} fill="#1f5fd0" stroke="#111" strokeWidth={11} /><rect x={34} y={34} width={762} height={362} rx={16} fill="#14161c" stroke="#111" strokeWidth={7} />{YR.map((_, n) => Array.from({length: 35}, (_, q) => { const i = q % 5, j = Math.floor(q / 5), o = BM[YR[n]][j][i] === '1'; return <g key={n + '-' + q}><circle cx={70 + n * 190 + i * 35} cy={82 + j * 44} r={15} fill={o ? (on || (i + j) % 2 ? '#ffe14a' : '#ffb01f') : '#2b2f3a'} />{o && <circle cx={66 + n * 190 + i * 35} cy={77 + j * 44} r={5} fill="#fff" />}</g>; }))}<path d="M330 430V745M500 430V745" stroke="#111" strokeWidth={36} /><path d="M330 430V745M500 430V745" stroke="#c9ced8" strokeWidth={17} /></g>
<path d="M1700 940V300" stroke="#111" strokeWidth={62} /><path d="M1700 940V300" stroke="#c9ced8" strokeWidth={40} /><path d="M1700 330L1560 250" stroke="#111" strokeWidth={44} /><path d="M1700 330L1560 250" stroke="#c9ced8" strokeWidth={24} /><path d="M1540 70L1610 30V470L1540 430Z" fill="#fff" stroke="#111" strokeWidth={11} strokeLinejoin="round" /><path d="M1556 220L1590 210V360L1556 350Z" fill="none" stroke="#e8362c" strokeWidth={9} />
<path d="M1280 392A120 30 0 0 1 1520 392" fill="none" stroke="#111" strokeWidth={26} /><path d="M1280 392A120 30 0 0 1 1520 392" fill="none" stroke="#e8362c" strokeWidth={13} />
<g transform={`translate(${p[0]} ${p[1]}) rotate(${ba})`}><circle cx={0} cy={0} r={88} fill="#f0641e" stroke="#111" strokeWidth={10} /><path d="M-88 0H88M0 -88V88M-62 -62Q-10 0 -62 62M62 -62Q10 0 62 62" stroke="#111" strokeWidth={9} fill="none" /></g>{[1, 2, 3].map((i) => <path key={i} d={u < 0.42 ? `M${p[0] - 90 - i * 26} ${p[1] + 60 + i * 30}l-40 44` : `M${p[0] + (i - 2) * 50} ${p[1] - 110}v-60`} stroke="#111" strokeWidth={10} strokeLinecap="round" />)}
<g stroke="#111" fill="none">{[['#111', 15], ['#fff', 8]].map(([c, w]: any) => <g key={c} stroke={c} strokeWidth={w}>{[0, 1, 2, 3, 4, 5, 6].map((i) => { const x0 = 1284 + i * 38.6, m = 1400 + (x0 - 1400) * (0.72 + net * 0.35), e = 1400 + (x0 - 1400) * (0.52 + net * 0.3); return <path key={i} d={`M${x0} 400Q${m} 480 ${e} ${560 + net * 50}`} />; })}{[0, 1].map((j) => <path key={j} d={`M${1400 - 96 + j * 20 - net * 20} ${460 + j * 54 + net * 18}Q1400 ${484 + j * 54 + net * 20} ${1400 + 96 - j * 20 + net * 20} ${460 + j * 54 + net * 18}`} />)}</g>)}</g><path d="M1280 392A120 30 0 0 0 1520 392" fill="none" stroke="#111" strokeWidth={28} /><path d="M1280 392A120 30 0 0 0 1520 392" fill="none" stroke="#e8362c" strokeWidth={14} /><path d="M1520 392H1560" stroke="#111" strokeWidth={26} /><path d="M1520 392H1560" stroke="#e8362c" strokeWidth={13} />
{net > 0.08 && <g transform={`translate(1400 470) scale(${0.6 + net * 0.5})`} opacity={cl(net * 1.5)}>{Array.from({length: 12}, (_, i) => <path key={i} d="M-9 -200L0 -290L9 -200Z" fill="#fff" stroke="#111" strokeWidth={6} transform={`rotate(${i * 30 + 15})`} />)}</g>}
      </svg>
    </AbsoluteFill>
  );
};
