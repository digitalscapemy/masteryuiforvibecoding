import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Glob langit loyang bertatah bintang perak berputar atas dudukan kayu di bilik kajian hijau botol. */
type P = [number, number];
const CX = 1310, CY = 440, R = 300, TILT = 0.4;
const pr = (lon: number, lat: number, sp: number) => {
  const x = Math.cos(lat) * Math.sin(lon + sp), y0 = -Math.sin(lat), z0 = Math.cos(lat) * Math.cos(lon + sp);
  const y = y0 * Math.cos(0.32) + z0 * Math.sin(0.32), z = -y0 * Math.sin(0.32) + z0 * Math.cos(0.32);
  return {x: R * (x * Math.cos(TILT) - y * Math.sin(TILT)), y: R * (x * Math.sin(TILT) + y * Math.cos(TILT)), z};
};
const line = (pts: P[], sp: number, z0 = 0) => { let d = '', on = false; for (const [a, b] of pts) { const q = pr(a, b, sp); if (q.z > z0) { d += `${on ? 'L' : 'M'}${q.x.toFixed(1)} ${q.y.toFixed(1)}`; on = true; } else on = false; } return d; };
const rnd = mulberry32(31);
const STARS = Array.from({length: 190}, () => ({lon: rnd() * TAU, lat: Math.asin(rnd() * 1.8 - 0.9), s: 1.5 + rnd() * 3.5, p: rnd()}));
const MER = Array.from({length: 12}, (_, i) => Array.from({length: 41}, (_, j): P => [(i * TAU) / 12, (j / 40 - 0.5) * Math.PI]));
const PAR = [-0.9, -0.45, 0, 0.45, 0.9].map((l) => Array.from({length: 121}, (_, j): P => [(j / 120) * TAU, l]));
const ECL = Array.from({length: 121}, (_, j): P => [(j / 120) * TAU, 0.41 * Math.sin((j / 120) * TAU)]);
// buruj rekaan: tanglung, teko, bintang, sabit, layar, palma
const SHAPES: P[][] = [
  [[0, 5], [-2, 3], [2, 3], [3, -2], [1, -4], [-1, -4], [-3, -2], [-2, 3], [0, 5]],
  [[-4, 2], [-2, 1], [-2, 4], [1, 4], [1, 1], [3, 3], [4, 0], [2, -1], [2, -3], [-2, -3], [-2, 1]],
  [[0, 4], [1, 1], [4, 0], [1, -1], [0, -4], [-1, -1], [-4, 0], [-1, 1], [0, 4]],
  [[2, 4], [-1, 3], [-3, 0], [-1, -3], [2, -4], [0, -2], [-1, 0], [0, 2], [2, 4]],
  [[-4, -2], [4, -2], [3, -4], [-3, -4], [-4, -2], [0, -2], [0, 4], [4, -1], [0, -1]],
  [[0, -4], [0, 1], [-4, 0], [0, 1], [-3, 4], [0, 1], [0, 5], [0, 1], [3, 4], [0, 1], [4, 0]],
];
const CON = SHAPES.map((s, i) => ({pts: s.map(([x, y]): P => [(i * TAU) / 6 + x * 0.085, 0.12 + (i % 2 ? -0.32 : 0.3) + y * 0.085])}));
const dense = (p: P[]) => p.flatMap((a, i) => i === p.length - 1 ? [a] : [0, 0.34, 0.67].map((u): P => [a[0] + (p[i + 1][0] - a[0]) * u, a[1] + (p[i + 1][1] - a[1]) * u]));
const BOOKS = (() => { const r = mulberry32(8), o: {x: number; y: number; w: number; h: number; c: string; l: number; tilt: number}[] = []; for (const y of [250, 520, 790]) for (let x = 40; x < 1880;) { const w = 24 + r() * 34, h = 150 + r() * 62; if (r() > 0.12) o.push({x, y, w, h, c: ['#5b2a22', '#7a4a21', '#203f3b', '#7c6a3a', '#33244a', '#8a3b2b', '#1f4a55'][Math.floor(r() * 7)], l: r(), tilt: r() > 0.93 ? 7 : 0}); x += w + (r() > 0.92 ? 60 : 3); } return o; })();

export const M256CelestialGlobe: React.FC = () => {
  const t = useT(), sp = t * TAU;
  const lamp = 0.9 + 0.06 * wave(t, 3) + 0.04 * wave(t, 7, 0.3);
  return (
    <AbsoluteFill style={{background: '#0d2822'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="gl" cx="0.34" cy="0.28" r="0.85"><stop offset="0" stopColor="#ffeeb8" /><stop offset="0.22" stopColor="#e2ad55" /><stop offset="0.6" stopColor="#9a601f" /><stop offset="1" stopColor="#2f1806" /></radialGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a5230" /><stop offset="1" stopColor="#371a0c" /></linearGradient>
          <linearGradient id="br" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5a350c" /><stop offset="0.35" stopColor="#ffe3a0" /><stop offset="0.6" stopColor="#bf8431" /><stop offset="1" stopColor="#432407" /></linearGradient>
          <linearGradient id="sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#081c18" stopOpacity="0.97" /><stop offset="0.42" stopColor="#0a221d" stopOpacity="0.9" /><stop offset="0.7" stopColor="#0b241f" stopOpacity="0.62" /><stop offset="1" stopColor="#081c18" stopOpacity="0.9" /></linearGradient>
          <radialGradient id="lm" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffd88a" stopOpacity="0.75" /><stop offset="0.35" stopColor="#ffb454" stopOpacity="0.25" /><stop offset="1" stopColor="#ffb454" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="#143a32" />
        {[250, 520, 790].map((y) => <rect key={y} y={y} width={W} height={20} fill="#4a2a17" />)}
        {BOOKS.map((b, i) => <g key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.tilt})`}><rect y={-b.h} width={b.w} height={b.h} rx={3} fill={b.c} /><rect y={-b.h + 18} width={b.w} height={5} fill="#d9a850" opacity={0.6} /><rect y={-34} width={b.w} height={4} fill="#d9a850" opacity={0.6} />{b.l > 0.5 && <path d={`M${b.w / 2} ${-b.h * 0.62}l6 10l-6 10l-6 -10Z`} fill="#d9a850" opacity={0.6} />}<rect width={5} y={-b.h} height={b.h} fill="#fff" opacity={0.12} /></g>)}
        <rect width={W} height={H} fill="url(#sh)" />
        <circle cx={930} cy={330} r={620 * lamp} fill="url(#lm)" opacity={0.55} />
        {/* meja */}
        <path d="M0 900H1920V1080H0Z" fill="url(#wd)" /><rect y={900} width={W} height={7} fill="#d8935a" opacity={0.7} />{[948, 996, 1040].map((y, i) => <path key={y} d={`M0 ${y}C600 ${y + 10 - i * 8} 1200 ${y - 8} 1920 ${y + 4}`} stroke="#2a1207" strokeWidth={3} fill="none" opacity={0.55} />)}
        {/* lampu minyak kecil */}
        <g transform="translate(930 900)"><ellipse cy={6} rx={110} ry={12} fill="#1a0a04" opacity={0.6} /><path d="M-56 0C-50 -14 -20 -18 -12 -34H12C20 -18 50 -14 56 0Z" fill="url(#br)" /><path d="M-78 -62C-60 -30 40 -22 56 -52C72 -54 96 -74 108 -92C82 -92 66 -84 40 -84H-60C-74 -84 -84 -74 -78 -62Z" fill="url(#br)" /><path d="M-74 -72C-110 -84 -112 -38 -66 -48" fill="none" stroke="#c98d38" strokeWidth={9} /><ellipse cx={-10} cy={-86} rx={34} ry={9} fill="#ffe3a0" /><circle cx={-10} cy={-98} r={7} fill="#e2ad55" />
          <circle cx={108} cy={-120} r={150 * lamp} fill="url(#lm)" /><path d={`M102 -92C88 -112 ${106 + wave(t, 3) * 4} -130 ${110 + wave(t, 2) * 7} ${-158 - 6 * wave(t, 5)}C120 -132 128 -112 114 -92Z`} fill="#ffe9a6" /></g>
        {/* dudukan empat kaki */}
        <ellipse cx={CX} cy={914} rx={330} ry={26} fill="#150803" opacity={0.65} />
        <g fill="url(#wd)" stroke="#1f0d05" strokeWidth={2}><path d={`M${CX - 372} 474L${CX - 330} 474L${CX - 236} 900H${CX - 290}Z`} /><path d={`M${CX + 372} 474L${CX + 330} 474L${CX + 236} 900H${CX + 290}Z`} /><path d={`M${CX - 292} 790C${CX - 120} 760 ${CX + 120} 760 ${CX + 292} 790L${CX + 286} 826C${CX + 120} 798 ${CX - 120} 798 ${CX - 286} 826Z`} /></g>
        <path d={`M${CX - 16} 742H${CX + 16}L${CX + 28} 784H${CX - 28}Z`} fill="url(#br)" />
        {/* gelang ufuk belakang */}
        <path d={`M${CX - 386} 456A386 62 0 0 1 ${CX + 386} 456L${CX + 340} 456A340 44 0 0 0 ${CX - 340} 456Z`} fill="#5b3418" stroke="#c98d38" strokeWidth={3} />
        <g transform={`translate(${CX} ${CY})`}>
          <circle r={R} fill="url(#gl)" />
          {MER.map((m, i) => <path key={i} d={line(m, sp)} fill="none" stroke="#4a2706" strokeWidth={2.4} opacity={0.65} />)}{PAR.map((m, i) => <path key={i} d={line(m, sp)} fill="none" stroke="#4a2706" strokeWidth={i === 2 ? 6 : 2.4} opacity={0.6} />)}
          <path d={line(ECL, sp)} fill="none" stroke="#1f6b64" strokeWidth={11} opacity={0.85} /><path d={line(ECL, sp)} fill="none" stroke="#bff3e4" strokeWidth={2} strokeDasharray="3 9" />
          {CON.map((c, i) => <g key={i}><path d={line(dense(c.pts), sp, 0.06)} fill="none" stroke="#3d1f04" strokeWidth={6} opacity={0.5} transform="translate(1 2)" /><path d={line(dense(c.pts), sp, 0.06)} fill="none" stroke="#fff3cf" strokeWidth={3} />{c.pts.map(([a, b], j) => { const q = pr(a, b, sp); return q.z > 0.06 ? <circle key={j} cx={q.x} cy={q.y} r={7 * Math.min(1, q.z * 2)} fill="#fffbe8" stroke="#6b3f0f" strokeWidth={2} /> : null; })}</g>)}
          {STARS.map((s, i) => { const q = pr(s.lon, s.lat, sp); if (q.z < 0.04) return null; const r = s.s * Math.min(1, q.z * 2) * (1 + 0.35 * wave(t, 2, s.p)); return <path key={i} transform={`translate(${q.x} ${q.y})`} d={`M0 ${-r * 2}L${r * 0.5} ${-r * 0.5}L${r * 2} 0L${r * 0.5} ${r * 0.5}L0 ${r * 2}L${-r * 0.5} ${r * 0.5}L${-r * 2} 0L${-r * 0.5} ${-r * 0.5}Z`} fill="#eef6f2" opacity={0.85} />; })}
          <circle r={R} fill="none" stroke="#1c0c02" strokeWidth={26} opacity={0.22} /><ellipse cx={-108} cy={-140} rx={84} ry={48} transform="rotate(-40 -108 -140)" fill="#fff8dc" opacity={0.28} />
          {/* gelang meridian */}
          <g transform="rotate(23)"><circle r={R + 22} fill="none" stroke="#4a2a08" strokeWidth={20} /><circle r={R + 22} fill="none" stroke="#d9a34a" strokeWidth={13} /><circle r={R + 26} fill="none" stroke="#fff0bd" strokeWidth={2.4} />{Array.from({length: 72}, (_, i) => <path key={i} transform={`rotate(${i * 5})`} d={`M0 ${-R - 28}v${i % 6 ? 6 : 12}`} stroke="#4a2706" strokeWidth={2.4} />)}
            <rect x={-7} y={-R - 58} width={14} height={62} fill="url(#br)" /><circle cy={-R - 62} r={13} fill="url(#br)" /><rect x={-7} y={R - 4} width={14} height={50} fill="url(#br)" /></g>
        </g>
        {/* gelang ufuk depan */}
        <path d={`M${CX - 386} 456A386 62 0 0 0 ${CX + 386} 456V484A386 66 0 0 1 ${CX - 386} 484Z`} fill="#3f210e" /><path d={`M${CX - 386} 456A386 62 0 0 0 ${CX + 386} 456L${CX + 340} 456A340 44 0 0 1 ${CX - 340} 456Z`} fill="#8f5a30" stroke="#ffd68c" strokeWidth={3} />
        {Array.from({length: 23}, (_, i) => { const a = Math.PI * ((i + 1) / 24), x = CX + 363 * Math.cos(a), y = 456 + 53 * Math.sin(a); return <path key={i} d={`M${x} ${y - 6}l8 6l-8 6l-8 -6Z`} fill="#ffdf95" />; })}
      </svg>
    </AbsoluteFill>
  );
};
