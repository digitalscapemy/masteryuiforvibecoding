import React from 'react';
import {TAU, useT, W, H, wave} from '../lib';
import {clamp, ease, fr, G, seq, Sv} from './P0601StartCorral';

const C = ['#7ff0d0', '#8fb8ff', '#ff9fc8', '#ffe08a', '#c5a5ff'];
/** Gelang masa pecahan mengisi dan berputar; infografik neon lembut. */
export const P0759SplitRings: React.FC = () => {
  const t0 = useT(), t = fr(t0 + 0.55), CX = 960, CY = 540;
  const arc = (R: number, a: number, b: number) => { const p = (q: number) => `${CX + Math.cos(TAU * q - TAU / 4) * R} ${CY + Math.sin(TAU * q - TAU / 4) * R}`; return `M${p(a)}A${R} ${R} 0 ${b - a > 0.5 ? 1 : 0} 1 ${p(Math.min(b, a + 0.9999))}`; };
  return (
    <Sv>
      <defs><G id="bg" r a={[0.5, 0.5, 0.75]} s={[[0, '#1d2a5e'], [0.5, '#121a42'], [1, '#0a0f2a']]} />{C.map((c, i) => <G key={i} id={`g${i}`} r s={[[0, c, 0.6], [0.3, c, 0.24], [1, c, 0]]} />)}</defs>
      <rect width={W} height={H} fill="url(#bg)" />{seq(13, (i) => seq(8, (j) => <circle key={`${i}${j}`} cx={i * 160} cy={j * 154} r={2.6} fill="#8fb8ff" opacity={0.16 + 0.12 * wave(t0, 2, (i + j) * 0.08)} />))}
      {/* pecahan: 5 gelang, setiap satu 6 segmen dengan jurang */}
      {C.map((c, k) => { const R = 226 + k * 57, n = 4 + k * 2, rot = (k % 2 ? -1 : 1) * t0 / 1, fill = clamp((t - k * 0.06) / 0.5), em = t > 0.84 ? ease((t - 0.84) / 0.16) : 0, f = ease(fill) * n; return <g key={k}>{seq(n, (i) => { const a = i / n + 0.008 + rot, w = 1 / n - 0.016, q = clamp(f - i), q0 = clamp(em * n - i), o = 1; return <g key={i}><path d={arc(R, a, a + w)} stroke={c} strokeWidth={30} fill="none" opacity={0.13} />{q - q0 > 0.004 && <g opacity={o}><path d={arc(R, a + w * q0, a + w * q)} stroke={c} strokeWidth={46} fill="none" opacity={0.15} /><path d={arc(R, a + w * q0, a + w * q)} stroke={c} strokeWidth={30} fill="none" /><path d={arc(R + 8, a + w * q0, a + w * q)} stroke="#fff" strokeWidth={4} fill="none" opacity={0.5} /></g>}</g>; })}{(() => { const i = Math.min(n - 1, Math.floor(f)), h = i / n + 0.008 + rot + (1 / n - 0.016) * clamp(f - i), x = CX + Math.cos(TAU * h - TAU / 4) * R, y = CY + Math.sin(TAU * h - TAU / 4) * R, o = fill > 0 && fill < 1 ? Math.min(1, fill * 12, (1 - fill) * 12) : 0; return <g opacity={o}><circle cx={x} cy={y} r={64} fill={`url(#g${k})`} /><circle cx={x} cy={y} r={11} fill="#fff" /></g>; })()}</g>; })}
      {/* tanda minit luar */}{seq(120, (i) => { const a = (i / 120) * TAU, on = fr(i / 120 - t0 * 2) > 0.9, R = 506, l = i % 10 ? 9 : 19; return <path key={i} d={`M${CX + Math.cos(a) * R} ${CY + Math.sin(a) * R}L${CX + Math.cos(a) * (R + l)} ${CY + Math.sin(a) * (R + l)}`} stroke={on ? '#fff' : '#8fb8ff'} strokeWidth={3} opacity={on ? 1 : 0.4} strokeLinecap="round" />; })}
      {/* kad ikon kiri kanan */}
      {[0, 1, 2, 3, 4].map((k) => { const L = k < 3, x = L ? 110 : 1550, y = L ? 250 + k * 210 : 350 + (k - 3) * 220, v = ease(clamp((t - k * 0.06) / 0.5)) * (1 - (t > 0.84 ? ease((t - 0.84) / 0.16) : 0)); return <g key={k} transform={`translate(${x} ${y + 5 * wave(t0, 1, k * 0.2)})`}><rect width={260} height={130} rx={24} fill="#fff" opacity={0.07} /><rect width={260} height={130} rx={24} fill="none" stroke={C[k]} strokeWidth={2.5} opacity={0.6} /><circle cx={52} cy={50} r={25} fill={C[k]} opacity={0.22} /><g transform="translate(52 50)" stroke={C[k]} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round">{k % 5 === 0 ? <path d="M-12 11L-3 -12L4 2L13 -11" /> : k === 1 ? <><circle r={13} /><path d="M0 -7V0L6 4" /></> : k === 2 ? <path d="M0 11C-19 -2 -9 -16 0 -6C9 -16 19 -2 0 11Z" /> : k === 3 ? <path d="M4 -14L-8 2H1L-4 14L9 -3H0Z" /> : <path d="M-13 11H13M-9 11V0M0 11V-12M9 11V-5" />}</g><rect x={96} y={34} width={130} height={11} rx={5} fill="#fff" opacity={0.35} /><rect x={96} y={56} width={84} height={9} rx={4} fill="#fff" opacity={0.2} /><rect x={26} y={94} width={208} height={12} rx={6} fill="#fff" opacity={0.12} /><rect x={26} y={94} width={12 + 196 * v} height={12} rx={6} fill={C[k]} /></g>; })}
    </Sv>
  );
};
