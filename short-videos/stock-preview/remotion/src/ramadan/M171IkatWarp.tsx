import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Benang loseng ikat mengalir turun; torak melintas dan di bawahnya kain sudah rapat. Setiap jalur sedikit tergelincir, memberi tepi kabur ikat sebenar. */
const P = 720, N = 160, SW = W / N, FELL = 780;
const C = {bg: '#fdf3df', m: '#d81f7a', y: '#ffb81f', b: '#1746a8', g: '#0f8f7c', d: '#2a0d3c'};
const J = (() => { const r = mulberry32(77); let v = 0; return Array.from({length: N}, () => { v = v * 0.4 + (r() - 0.5) * 44; return [v, r()]; }); })();
/** Selang menegak setiap warna untuk jalur x: [y0, y1, warna] dalam satu tempoh. */
const strip = (i: number) => {
  if (i < 52) return [[-40, P + 40, i > 47 && i < 51 ? C.y : i > 43 && i < 46 ? C.bg : i === 40 ? C.y : C.b]] as [number, number, string][];
  const col = 480, u = (((i + 0.5) * SW) % col) - col / 2, a = Math.abs(u) / (col / 2), o: [number, number, string][] = [], cy = 360, add = (h: number, c: string, y = cy) => h > 4 && o.push([y - h, y + h, c]);
  const alt = Math.floor(((i + 0.5) * SW) / col) % 2;
  add(330 * Math.sqrt(Math.max(0, 1 - (a / 0.92) ** 2)), alt ? C.b : C.m); add(262 * (1 - a / 0.72), C.y); add(208 * (1 - a / 0.56), alt ? C.m : C.b); add(150 * Math.sqrt(Math.max(0, 1 - (a / 0.36) ** 2)), C.bg); add(92 * (1 - a / 0.24), alt ? C.b : C.g); add(34 * (1 - a / 0.1), C.y);
  add(86 * (1 - (1 - a) / 0.34), C.g, 0); add(52 * (1 - (1 - a) / 0.2), C.bg, 0); add(26 * (1 - (1 - a) / 0.1), C.m, 0);
  add(86 * (1 - (1 - a) / 0.34), C.g, 720); add(52 * (1 - (1 - a) / 0.2), C.bg, 720); add(26 * (1 - (1 - a) / 0.1), C.m, 720);
  return o;
};
const STR = Array.from({length: N}, (_, i) => strip(i));

export const M171IkatWarp: React.FC = () => {
  const t = useT(), s = t * P, k = t * 4, dir = Math.floor(k) % 2 ? -1 : 1, u = k % 1, e = u * u * (3 - 2 * u), sx = dir > 0 ? -260 + e * (W + 520) : W + 260 - e * (W + 520), beat = Math.exp(-(((u - 0.02) / 0.09) ** 2)) + Math.exp(-(((u - 1.02) / 0.09) ** 2));
  const shed = Math.sin(Math.PI * u) * 1, ry = FELL - 210 + beat * 176;
  return (
    <AbsoluteFill style={{background: C.d}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a0626" stopOpacity="0.7" /><stop offset="0.3" stopColor="#1a0626" stopOpacity="0" /><stop offset="0.8" stopColor="#1a0626" stopOpacity="0" /><stop offset="1" stopColor="#1a0626" stopOpacity="0.45" /></linearGradient>
          <pattern id="wf" width="12" height="7" patternUnits="userSpaceOnUse"><path d="M0 2C3 0 9 0 12 2" stroke="#fff" strokeOpacity="0.4" strokeWidth="1.8" fill="none" /><path d="M0 5.6H12" stroke="#1a0626" strokeOpacity="0.42" strokeWidth="1.9" /></pattern>
          <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3c483" /><stop offset="0.5" stopColor="#b8743a" /><stop offset="1" stopColor="#6b3a19" /></linearGradient>
          <linearGradient id="sl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.24" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        </defs>
        {/* jalur benang */}
        {STR.map((st, i) => { const x = i * SW, j = J[i][0], w = SW - 1.4; return <g key={i} transform={`translate(${x} ${(s + j) % P - P})`}><rect x={0} y={-60} width={w} height={P * 3} fill={C.bg} />{[0, 1, 2].map((q) => st.map(([a, b, c], n) => <g key={`${q}_${n}`}><rect x={0} y={a + q * P} width={w} height={b - a} fill={c} /><rect x={0} y={a + q * P - 16} width={w * 0.45} height={b - a + 32} fill={c} opacity={0.55} /></g>))}<rect x={0} y={-60} width={1.6} height={P * 3} fill="#fff" opacity={0.3} /></g>; })}
        {/* selisih benang (shed) di atas garis tenun */}
        <g opacity={0.5 * shed}>{Array.from({length: N / 2}, (_, i) => <rect key={i} x={i * SW * 2 + (dir > 0 ? 0 : SW)} y={ry + 40} width={SW - 2} height={Math.max(0, FELL - ry - 40)} fill="#1a0626" />)}</g>
        {/* kain siap */}
        <g><rect y={FELL} width={W} height={H - FELL} fill="url(#wf)" /><rect y={FELL - 6} width={W} height={9} fill="#ffe9c4" opacity={0.7} /></g>
        {Array.from({length: 5}, (_, i) => <rect key={i} x={-300 + i * 480 + wave(t, 1, i / 5) * 40} y={FELL} width={260} height={400} fill="url(#sl)" />)}
        {/* sisir tenun */}
        <g transform={`translate(0 ${ry})`}><rect y={26} width={W} height={26} fill="#1a0626" opacity={0.35} />{Array.from({length: 97}, (_, i) => <rect key={i} x={i * 20} y={-14} width={3.4} height={52} fill="#f7dcae" />)}<rect y={-52} width={W} height={42} rx={6} fill="url(#wd)" /><rect y={-47} width={W} height={5} fill="#ffe6bd" opacity={0.7} /><rect y={34} width={W} height={20} rx={5} fill="url(#wd)" />{[160, 640, 1280, 1760].map((x) => <circle key={x} cx={x} cy={-31} r={9} fill="#6b3a19" />)}</g>
        {/* torak */}
        <path d={dir > 0 ? `M-20 ${FELL - 34}H${sx}` : `M${W + 20} ${FELL - 34}H${sx}`} stroke={C.m} strokeWidth={6} /><path d={dir > 0 ? `M-20 ${FELL - 36}H${sx}` : `M${W + 20} ${FELL - 36}H${sx}`} stroke="#ff9ccb" strokeWidth={2} />
        <g transform={`translate(${sx} ${FELL - 44}) scale(${dir} 1)`}><path d="M-170 14C-110 52 110 52 170 14Z" fill="#1a0626" opacity={0.35} transform="translate(0 20)" /><path d="M-184 0C-120 -44 120 -44 184 0C120 44 -120 44 -184 0Z" fill="url(#wd)" stroke="#4a230c" strokeWidth={3} /><path d="M-92 0C-70 -22 70 -22 92 0C70 22 -70 22 -92 0Z" fill="#3a1a0a" /><rect x={-66} y={-11} width={132} height={22} rx={9} fill={C.m} />{Array.from({length: 16}, (_, i) => <path key={i} d={`M${-60 + i * 8} -11l4 22`} stroke="#ff8fc4" strokeWidth={2.4} />)}<path d="M-150 -10C-90 -32 90 -32 150 -10" stroke="#ffe6bd" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} /><path d="M184 0L160 -10V10Z" fill="#c9d0d6" /></g>
        <rect width={W} height={H} fill="url(#top)" /><g opacity={0}><circle r={TAU} /></g>
      </svg>
    </AbsoluteFill>
  );
};
