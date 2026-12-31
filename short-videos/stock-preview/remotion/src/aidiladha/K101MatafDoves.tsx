import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kaabah di dataran marmar kosong waktu fajar, merpati mengelilingi. */
type P = [number, number];
const quad = (tl: P, tr: P, br: P, bl: P) => (u: number, v: number): P => {
  const a = [tl[0] + (tr[0] - tl[0]) * u, tl[1] + (tr[1] - tl[1]) * u], b = [bl[0] + (br[0] - bl[0]) * u, bl[1] + (br[1] - bl[1]) * u];
  return [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v];
};
const L = quad([960, 428], [1300, 396], [1300, 880], [960, 838]);
const R = quad([1300, 396], [1580, 430], [1580, 836], [1300, 880]);
const poly = (q: typeof L, pts: P[]) => 'M' + pts.map(([u, v]) => q(u, v).map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
const rect = (q: typeof L, u: number, v: number, w: number, h: number) => poly(q, [[u, v], [u + w, v], [u + w, v + h], [u, v + h]]);

const Face: React.FC<{q: typeof L; fill: string; n: number; t: number; door?: boolean}> = ({q, fill, n, t, door}) => (
  <g>
    <path d={rect(q, 0, 0, 1, 1)} fill={fill} />
    {Array.from({length: 15}, (_, i) => <path key={i} d={rect(q, i / 15 + 0.012 * wave(t, 1, i * 0.21), 0.36, 0.028, 0.6)} fill="#fff" opacity={0.022 + 0.018 * (i % 3)} />)}
    <path d={rect(q, 0, 0.02, 1, 0.025)} fill="#8a6a2c" />
    <path d={rect(q, 0, 0.2, 1, 0.13)} fill="url(#k1gold)" />
    <path d={rect(q, 0, 0.215, 1, 0.1)} fill="#17130f" />
    {Array.from({length: n}, (_, i) => {
      const u = i / n, w = 1 / n;
      return <g key={i}><path d={poly(q, [[u + w / 2, 0.222], [u + w * 0.93, 0.265], [u + w / 2, 0.308], [u + w * 0.07, 0.265]])} fill="none" stroke="#f0c667" strokeWidth={2.6} />
        <path d={poly(q, [[u + w / 2, 0.24], [u + w * 0.72, 0.265], [u + w / 2, 0.29], [u + w * 0.28, 0.265]])} fill="#e2b04a" /></g>;
    })}
    {Array.from({length: n / 2}, (_, i) => <path key={i} d={poly(q, [[(i + 0.5) * 2 / n, 0.37], [(i + 0.5) * 2 / n + 0.03, 0.4], [(i + 0.5) * 2 / n, 0.43], [(i + 0.5) * 2 / n - 0.03, 0.4]])} fill="#c99a3d" />)}
    {door && <g><path d={rect(q, 0.62, 0.5, 0.2, 0.36)} fill="url(#k1gold)" /><path d={rect(q, 0.64, 0.52, 0.16, 0.33)} fill="#7a5418" />
      {[0, 1].map((c) => [0, 1, 2].map((r) => <path key={`${c}${r}`} d={rect(q, 0.65 + c * 0.077, 0.535 + r * 0.105, 0.064, 0.09)} fill="url(#k1gold)" stroke="#5a3b10" strokeWidth={1.5} />))}</g>}
    <path d={rect(q, 0, 0.965, 1, 0.05)} fill="#e9e2d6" /><path d={rect(q, 0, 0.965, 1, 0.012)} fill="#fff" />
  </g>
);

const Dove: React.FC<{x: number; y: number; s: number; f: number; w: number; tilt: number; o: number}> = ({x, y, s, f, w, tilt, o}) => {
  const up = w * 54, tip = up - 14 * Math.cos(w * 2);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * f} ${s}) rotate(${tilt})`} opacity={o}>
      <path d={`M4 -4C-6 ${-up * 0.7} -26 ${-up} -58 ${-tip}C-46 ${-up * 0.5} -30 0 -14 6Z`} fill="#b9bfd2" />
      <path d="M44 -4C36 -14 24 -12 16 -8C0 -14 -22 -6 -40 6L-70 6L-62 14L-72 20C-40 20 -8 22 14 12C26 8 34 4 36 0Z" fill="#fdfaf5" />
      <path d="M-40 14C-10 20 6 16 20 8C6 24 -20 24 -40 14Z" fill="#cfc9d4" />
      <path d="M44 -4L53 -1L43 1Z" fill="#e59a7a" /><circle cx={37} cy={-6} r={1.9} fill="#33252a" />
      <path d={`M12 -2C6 ${-up * 0.8} -4 ${-up * 1.1} -34 ${-tip * 1.22}C-34 ${-up * 0.5} -26 0 -12 8Z`} fill="#fffdf9" />
      <path d={`M4 0C-4 ${-up * 0.55} -14 ${-up * 0.8} -31 ${-tip * 1.05}`} stroke="#c8c6d6" strokeWidth={2} fill="none" />
    </g>
  );
};
const DOVES = (() => { const r = mulberry32(9); return Array.from({length: 17}, (_, i) => ({p: i / 17 + r() * 0.035, rx: 560 + r() * 230, ry: 90 + r() * 80, y: 330 + r() * 130, s: 0.62 + r() * 0.45, k: 11 + Math.floor(r() * 5), b: r()})); })();

export const K101MatafDoves: React.FC = () => {
  const t = useT();
  const bird = (front: boolean) => DOVES.map((d, i) => {
    const a = TAU * (t + d.p), z = Math.sin(a);
    if (z > 0 !== front) return null;
    return <Dove key={i} x={1270 + Math.cos(a) * d.rx} y={d.y + z * d.ry + 10 * wave(t, 3, d.b)} s={d.s * (1 + z * 0.4)} f={-Math.tanh(z * 5) || 0.01} w={wave(t, d.k, d.b)} tilt={-6 + 6 * wave(t, 2, d.b)} o={Math.min(1, 0.72 + z)} />;
  });
  return (
    <AbsoluteFill style={{background: '#20304f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="k1sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f3763" /><stop offset="0.45" stopColor="#5f7fa8" /><stop offset="0.8" stopColor="#f0c4a4" /><stop offset="1" stopColor="#ffe3b8" /></linearGradient>
          <radialGradient id="k1sun"><stop offset="0" stopColor="#fff3d2" /><stop offset="0.3" stopColor="#ffdca2" stopOpacity="0.65" /><stop offset="1" stopColor="#ffc98a" stopOpacity="0" /></radialGradient>
          <linearGradient id="k1gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f9dc8d" /><stop offset="0.5" stopColor="#c08a2e" /><stop offset="1" stopColor="#f3cf74" /></linearGradient>
          <linearGradient id="k1l" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3a332f" /><stop offset="1" stopColor="#211c1c" /></linearGradient>
          <linearGradient id="k1r" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#100e12" /><stop offset="1" stopColor="#1a1822" /></linearGradient>
          <linearGradient id="k1fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6dfc6" /><stop offset="0.35" stopColor="#dfe0e4" /><stop offset="1" stopColor="#8fa3c0" /></linearGradient>
          <linearGradient id="k1ref" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c1a22" stopOpacity="0.55" /><stop offset="1" stopColor="#1c1a22" stopOpacity="0" /></linearGradient>
          <linearGradient id="k1arc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8c9b1" /><stop offset="1" stopColor="#b79aa0" /></linearGradient>
        </defs>
        <rect width={W} height={720} fill="url(#k1sky)" />
        <circle cx={620} cy={640} r={760 + 24 * wave(t, 1)} fill="url(#k1sun)" />
        {[[180, 210, 1.2, 0.1], [700, 130, 0.9, 0.4], [1700, 190, 1.1, 0.7], [1180, 90, 0.7, 0.9]].map(([x, y, s, p], i) => (
          <path key={i} transform={`translate(${x + 26 * wave(t, 1, p)} ${y}) scale(${s})`} d="M-230 14C-160 -6 -120 2 -80 -14C-30 -34 30 -26 60 -8C110 -18 190 -4 240 12C120 24 -120 26 -230 14Z" fill="#ffe7cf" opacity={0.35} />
        ))}
        {/* serambi dan menara */}
        {[90, 520, 1760].map((x, i) => (
          <g key={x} transform={`translate(${x} 700) scale(${i === 1 ? 0.82 : 1})`}>
            <path d="M-26 0V-300H26V0Z" fill="#cdaea2" /><path d="M-26 0V-300H-6V0Z" fill="#f7dcc0" /><rect x={-38} y={-312} width={76} height={18} fill="#f4dcc4" />
            <path d="M-18 -312V-410H18V-312Z" fill="#c9a99f" /><path d="M-18 -312V-410H-5V-312Z" fill="#f6dabe" /><rect x={-28} y={-420} width={56} height={13} fill="#f4dcc4" />
            <path d="M-11 -420V-466H11V-420Z" fill="#c9a99f" /><path d="M-14 -466C-14 -494 0 -496 0 -520C0 -496 14 -494 14 -466Z" fill="#e6c98d" />
            {[-70, -150, -230].map((y) => <path key={y} d={`M-7 ${y}V${y - 34}Q0 ${y - 46} 7 ${y - 34}V${y}Z`} fill="#6c5a70" />)}
          </g>
        ))}
        <rect y={520} width={W} height={190} fill="url(#k1arc)" /><rect y={514} width={W} height={12} fill="#f8e2ca" /><rect y={612} width={W} height={7} fill="#f3d8c0" />
        {Array.from({length: 49}, (_, i) => <g key={i}><path d={`M${i * 40 + 4} 706V648Q${i * 40 + 20} 620 ${i * 40 + 36} 648V706Z`} fill="#5b4a62" /><path d={`M${i * 40 + 8} 608V560Q${i * 40 + 20} 536 ${i * 40 + 32} 560V608Z`} fill="#75617a" />
          <circle cx={i * 40 + 20} cy={662} r={3.6} fill="#ffe3a6" opacity={0.65 + 0.35 * wave(t, 2, i * 0.13)} /></g>)}
        {/* lantai marmar */}
        <rect y={704} width={W} height={H - 704} fill="url(#k1fl)" />
        {Array.from({length: 7}, (_, i) => <ellipse key={i} cx={1280} cy={850} rx={470 + i * 230} ry={(470 + i * 230) * 0.2} fill="none" stroke={i % 2 ? '#ffffff' : '#8d95ab'} strokeWidth={i % 2 ? 5 : 3} opacity={0.42} />)}
        {Array.from({length: 26}, (_, i) => { const a = (i / 26) * TAU; return <path key={i} d={`M${1280 + Math.cos(a) * 470} ${850 + Math.sin(a) * 94}L${1280 + Math.cos(a) * 2200} ${850 + Math.sin(a) * 440}`} stroke="#7f89a3" strokeWidth={2} opacity={0.3} />; })}
        <ellipse cx={1280 + 520 * wave(t, 1)} cy={930} rx={420} ry={60} fill="#fff" opacity={0.18} />
        <path d="M960 860L1300 902V1080H960Z" fill="url(#k1ref)" /><path d="M1300 902L1580 858V1080H1300Z" fill="url(#k1ref)" />
        <path d="M1300 890L1590 842L1900 900L1660 990Z" fill="#4c5678" opacity={0.35} />
        {bird(false)}
        <path d="M940 842L1300 886L1600 838L1604 862L1300 914L936 866Z" fill="#cfcad0" /><path d="M940 842L1300 886V914L936 866Z" fill="#f7efe4" />
        <Face q={L} fill="url(#k1l)" n={10} t={t} /><Face q={R} fill="url(#k1r)" n={8} t={t} door />
        <path d="M960 428L1300 396L1580 430L1580 424L1300 388L958 422Z" fill="#d8b56a" />
        <path d="M1300 396V880" stroke="#6b5a45" strokeWidth={2} opacity={0.6} />
        {bird(true)}
        {[[420, 960, 1], [520, 985, -1], [300, 1000, 1], [660, 948, -1]].map(([x, y, f], i) => {
          const n = Math.max(0, wave(t, 3, i * 0.27)) * 26;
          return <g key={i} transform={`translate(${x} ${y}) scale(${f * 0.95} 0.95)`}><ellipse cy={26} rx={40} ry={6} fill="#4c5678" opacity={0.35} /><path d="M-4 14V26M6 14V26" stroke="#d98872" strokeWidth={3} />
            <path d="M-52 4L-20 -10C0 -18 24 -10 24 2C20 18 -8 20 -20 14Z" fill="#fbf6ef" /><path d="M-46 4C-20 -8 4 -6 12 2C0 14 -20 12 -46 4Z" fill="#bcbccb" />
            <g transform={`rotate(${n * 2} 16 0)`}><path d="M10 -2C14 -22 20 -30 30 -28C40 -26 38 -12 28 6Z" fill="#fffaf3" /><path d="M37 -23L46 -19L37 -18Z" fill="#e59a7a" /><circle cx={32} cy={-22} r={1.8} fill="#33252a" /></g></g>;
        })}
      </svg>
    </AbsoluteFill>
  );
};
