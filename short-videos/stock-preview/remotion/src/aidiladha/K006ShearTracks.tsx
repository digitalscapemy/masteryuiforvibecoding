import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mesin ricih meluncur atas hamparan bulu tebal: laluan licin terbuka di belakangnya, gumpalan bulu bergulung ke tepi. */
type Pt = [number, number];
const f1 = (n: number) => n.toFixed(1);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const curve = (p: Pt[], closed = true) => {
  const n = p.length, g = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`;
  }
  return closed ? d + 'Z' : d;
};
/** Tiub berlainan tebal sepanjang titik (kaki, leher, tanduk, ekor). */
const tube = (p: Pt[], w: number[]) => {
  const l: Pt[] = [], r: Pt[] = [];
  p.forEach(([x, y], i) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], q = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (-(b[1] - a[1]) / q) * w[i] / 2, ny = ((b[0] - a[0]) / q) * w[i] / 2;
    l.push([x + nx, y + ny]); r.unshift([x - nx, y - ny]);
  });
  return curve([...l, ...r]);
};
const LANE = {x: 720, w: 330}, TOOL = 470;
type Curl = {x: number; y: number; r: number; a: number; c: number};
const CURLS: Curl[] = (() => { const r = mulberry32(6), o: Curl[] = []; for (let i = 0; i < 15; i++) for (let j = 0; j < 26; j++) o.push({x: (j + (i % 2) / 2 + (r() - 0.5) * 0.35) * 77, y: (i + (r() - 0.5) * 0.3) * 72, r: 47 + r() * 14, a: r() * TAU, c: Math.floor(r() * 4)}); return o; })();
const COL = ['#fff6e4', '#f9ead0', '#f3e0c0', '#fdf0da'];
const CurlG: React.FC<Curl & {s?: number}> = ({x, y, r, a, c, s = 1}) => {
  const sp = Array.from({length: 11}, (_, i): Pt => { const k = i / 10, q = a + k * 8; return [x + Math.cos(q) * r * 0.8 * (1 - k * 0.85) * s, y + Math.sin(q) * r * 0.8 * (1 - k * 0.85) * s]; });
  return <g><circle cx={x + 5} cy={y + 9} r={r * s} fill="#a77f56" opacity={0.4} /><circle cx={x} cy={y} r={r * s} fill={COL[c]} /><circle cx={x - r * 0.2} cy={y - r * 0.26} r={r * 0.62 * s} fill="#fffdf6" opacity={0.65} /><path d={curve(sp, false)} fill="none" stroke="#d2ab7c" strokeWidth={5 * s} strokeLinecap="round" opacity={0.75} /></g>;
};
export const K006ShearTracks: React.FC = () => {
  const t = useT(), P = 1080, off = t * P, sway = wave(t, 2) * 9;
  const ring = (y: number) => ((y % P) + P) % P;
  const inLane = (x: number) => Math.abs(x - LANE.x) < LANE.w / 2 + 14;
  return (
    <AbsoluteFill style={{background: '#e7cfa9'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="ln" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a9784f" /><stop offset=".12" stopColor="#e2b48b" /><stop offset=".5" stopColor="#f0cba6" /><stop offset=".9" stopColor="#dba97f" /><stop offset="1" stopColor="#9c6c45" /></linearGradient>
          <linearGradient id="bd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ef7a55" /><stop offset=".35" stopColor="#d44f34" /><stop offset="1" stopColor="#8b2a1e" /></linearGradient>
          <linearGradient id="mt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#eef4f5" /><stop offset=".45" stopColor="#a9b7bc" /><stop offset=".6" stopColor="#f7fbfb" /><stop offset="1" stopColor="#7d8c93" /></linearGradient>
          <radialGradient id="vg" cx=".62" cy=".4" r=".8"><stop offset=".5" stopColor="#5a3416" stopOpacity="0" /><stop offset="1" stopColor="#5a3416" stopOpacity=".42" /></radialGradient>
        </defs>
        {/* laluan licin */}
        <rect x={LANE.x - LANE.w / 2 - 30} width={LANE.w + 60} height={H} fill="url(#ln)" />
        {Array.from({length: 23}, (_, i) => <path key={i} d={`M${LANE.x - 154 + i * 14} ${TOOL}V${H}`} stroke={i % 2 ? '#fbe3c6' : '#c08c61'} strokeWidth={3.4} opacity={0.6} />)}
        {Array.from({length: 90}, (_, i) => { const y = ring(i * 211 + off); return y > TOOL ? <path key={i} d={`M${LANE.x - 150 + (i * 67) % 300} ${y}q5 9 1 18`} stroke="#a97548" strokeWidth={3} opacity={0.45} fill="none" /> : null; })}
        {/* bulu tebal */}
        {CURLS.map((c) => ({...c, y: ring(c.y + off + 60) - 0})).sort((a, b) => a.y - b.y).flatMap((c, i) => [c, {...c, y: c.y - P}, {...c, y: c.y + P}].filter((q) => q.y > -70 && q.y < H + 70).map((q, j) => { if (inLane(c.x) && q.y > TOOL - 60) return null; return <CurlG key={i + '-' + j} {...q} />; }))}
        {/* gumpalan terlepas bergulung ke kanan */}
        {Array.from({length: 16}, (_, i) => { const u = (t * 2 + i / 16) % 1, sd = i % 2 ? 1 : -1, x = LANE.x + sway + sd * (90 + u * 150 + Math.sin(u * 3) * 24), y = TOOL - 40 + u * 640; return <g key={i} opacity={Math.min(1, (1 - u) * 5)}><CurlG x={x} y={y} r={56} a={u * 9 * sd + i} c={i % 4} s={Math.min(1, u * 7) * (1 + Math.sin(u * Math.PI) * 0.25)} /></g>; })}
        {/* mesin ricih */}
        <g transform={`translate(${LANE.x + sway} ${TOOL}) rotate(${wave(t, 2, 0.25) * 2.4})`}>
          <path d="M-60 20C-70 200 -60 420 -50 700H76C96 420 100 200 110 40Z" fill="#5b3417" opacity={0.35} />
          <path d={tube([[0, 560], [30 + wave(t, 2) * 14, 700], [wave(t, 2, 0.2) * 40, 880]], [60, 44, 44])} fill="#3a2320" />
          {Array.from({length: 13}, (_, i) => <path key={i} d={`M${-150 + i * 25 - 7} -10L${-150 + i * 25} -70L${-150 + i * 25 + 7} -10Z`} fill="url(#mt)" stroke="#6d7c83" strokeWidth={2} />)}
          <g transform={`translate(${wave(t, 60) * 9} 0)`}>{Array.from({length: 4}, (_, i) => <path key={i} d={`M${-126 + i * 72} 20L${-108 + i * 72} -46L${-90 + i * 72} 20Z`} fill="#dfe8ea" stroke="#6d7c83" strokeWidth={2.5} />)}</g>
          <path d="M-164 -12H164L120 84H-120Z" fill="url(#mt)" stroke="#6d7c83" strokeWidth={3} />
          <circle cx={-70} cy={34} r={11} fill="#6d7c83" /><circle cx={70} cy={34} r={11} fill="#6d7c83" /><path d="M-78 34h16M62 34h16" stroke="#e8eff0" strokeWidth={3} />
          <g transform="scale(.66 1)"><path d="M-112 80C-112 160 -84 190 -84 260C-84 400 -70 500 -54 580H54C70 500 84 400 84 260C84 190 112 160 112 80Z" fill="url(#bd)" />
          <path d="M-84 110C-80 170 -58 200 -58 270C-58 380 -50 470 -38 540" stroke="#ffb596" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.7} />
          {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M-40 ${330 + i * 30}H44`} stroke="#8b2a1e" strokeWidth={8} strokeLinecap="round" />)}
          <circle cy={190} r={34} fill="#3a2320" /><circle cy={190} r={24} fill="#f2c14e" /><circle cx={-7} cy={182} r={7} fill="#fff3c8" /></g>
        </g>
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
