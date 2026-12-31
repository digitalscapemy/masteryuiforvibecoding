import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Lampu lava 70-an berbentuk tanglung: gumpalan lilin naik turun, bercantum dan berpisah (metaball, marching squares). */
const CX = 960, YT = 220, YB = 800;
/** Separuh lebar kaca pada ketinggian y. */
const hw = (y: number) => { const q = (y - YT) / (YB - YT); return 74 + 118 * Math.sin(Math.min(1, Math.max(0, q)) * Math.PI * 0.62) ** 1.15; };
const G = 9, X0 = CX - 230, NX = Math.ceil(460 / G), Y0 = YT - 30, NY = Math.ceil((YB - YT + 60) / G);
type B = {x: number; y: number; r: number};
const contour = (b: B[], th: number) => {
  const v = new Float32Array((NX + 1) * (NY + 1));
  for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) { const x = X0 + i * G, y = Y0 + j * G; let s = 0; for (const p of b) { const dx = x - p.x, dy = (y - p.y) * 0.9; s += (p.r * p.r) / (dx * dx + dy * dy + 40); } s += 900 / ((y - YB - 14) ** 2 + 60) * 1.6 + (y > YB - 26 ? 3 : 0) + 420 / ((y - YT + 26) ** 2 + 60); v[j * (NX + 1) + i] = s; }
  // isian: sel demi sel, bucu + titik silang
  let d = '';
  for (let j = 0; j < NY; j++) { let run = -1; for (let i = 0; i <= NX; i++) {
    const full = i < NX && v[j * (NX + 1) + i] >= th && v[j * (NX + 1) + i + 1] >= th && v[(j + 1) * (NX + 1) + i] >= th && v[(j + 1) * (NX + 1) + i + 1] >= th;
    if (full) { if (run < 0) run = i; continue; }
    if (run >= 0) { d += `M${X0 + run * G - 0.4} ${Y0 + j * G - 0.4}H${X0 + i * G + 0.4}v${G + 0.8}H${X0 + run * G - 0.4}Z`; run = -1; }
    if (i === NX) break;
    const c = [v[j * (NX + 1) + i], v[j * (NX + 1) + i + 1], v[(j + 1) * (NX + 1) + i + 1], v[(j + 1) * (NX + 1) + i]], P = [[0, 0], [1, 0], [1, 1], [0, 1]]; if (c.every((q) => q < th)) continue;
    const o: string[] = []; for (let k = 0; k < 4; k++) { const n = (k + 1) % 4; if (c[k] >= th) o.push(`${(X0 + (i + P[k][0]) * G).toFixed(1)} ${(Y0 + (j + P[k][1]) * G).toFixed(1)}`); if (c[k] >= th !== c[n] >= th) { const f = (th - c[k]) / (c[n] - c[k]); o.push(`${(X0 + (i + P[k][0] + (P[n][0] - P[k][0]) * f) * G).toFixed(1)} ${(Y0 + (j + P[k][1] + (P[n][1] - P[k][1]) * f) * G).toFixed(1)}`); } }
    d += 'M' + o.join('L') + 'Z';
  } }
  return d;
};
const BL = [{k: 1, p: 0.24, r: 74, x: -26}, {k: 1, p: 0.6, r: 60, x: 44}, {k: 1, p: 0.8, r: 66, x: 4}, {k: 1, p: 0.02, r: 52, x: 30}, {k: 2, p: 0.15, r: 36, x: -64}, {k: 2, p: 0.55, r: 32, x: 66}, {k: 1, p: 0.84, r: 34, x: -50}, {k: 2, p: 0.8, r: 20, x: 14}];
const GLASS = (() => { const l: string[] = [], r: string[] = []; for (let i = 0; i <= 30; i++) { const y = YT + ((YB - YT) * i) / 30; l.push(`${CX - hw(y)} ${y}`); r.unshift(`${CX + hw(y)} ${y}`); } return `M${l.join('L')}L${r.join('L')}Z`; })();

export const M494LavaLamp: React.FC = () => {
  const t = useT();
  const b = BL.map((q) => { const s = 0.5 - 0.5 * Math.cos(TAU * (q.k * t + q.p)), e = s + 0.1 * Math.sin(TAU * s) * 1.4, y = YB - 30 - e * (YB - YT - 70); return {x: CX + (q.x + 22 * wave(t, q.k, q.p + 0.3)) * Math.min(1, hw(y) / 150), y, r: q.r * (0.92 + 0.12 * wave(t, q.k * 2, q.p))}; });
  const d = contour(b, 1.55), hi = contour(b.map((q) => ({x: q.x - q.r * 0.2, y: q.y - q.r * 0.24, r: q.r * 0.7})), 2.1);
  const PW = 240, tile = (x: number, y: number, k: number) => { const p = 1 + 0.045 * wave(t, 2, ((x / PW + y / PW) % 4) / 4); return <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${p})`}><path d="M0 -118C50 -76 104 -56 104 4C104 60 52 84 0 118C-52 84 -104 60 -104 4C-104 -56 -50 -76 0 -118Z" fill={k ? '#c75b1e' : '#8a3a17'} /><path d="M0 -88C38 -56 78 -42 78 4C78 46 40 64 0 90C-40 64 -78 46 -78 4C-78 -42 -38 -56 0 -88Z" fill={k ? '#f0a13a' : '#c75b1e'} /><path d="M0 -58C26 -36 52 -26 52 4C52 30 26 42 0 60C-26 42 -52 30 -52 4C-52 -26 -26 -36 0 -58Z" fill={k ? '#f7dca4' : '#f0a13a'} /><path d="M4 -20A21 21 0 1 0 20 14A17 17 0 1 1 4 -20Z" transform="translate(-2 4)" fill={k ? '#8a3a17' : '#f7dca4'} /></g>; };
  return (
    <AbsoluteFill style={{background: '#5b2412'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="lq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff8a3a" /><stop offset=".6" stopColor="#ffb04a" /><stop offset="1" stopColor="#ffe08a" /></linearGradient>
          <linearGradient id="wx" gradientUnits="userSpaceOnUse" x1="0" y1={YT} x2="0" y2={YB}><stop offset="0" stopColor="#9a1f3a" /><stop offset=".55" stopColor="#d9304a" /><stop offset="1" stopColor="#ff6a4a" /></linearGradient>
          <linearGradient id="me" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6b3a12" /><stop offset=".28" stopColor="#ffe3a0" /><stop offset=".5" stopColor="#d6983c" /><stop offset="1" stopColor="#5a2e0c" /></linearGradient>
          <linearGradient id="gs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5a120c" stopOpacity=".55" /><stop offset=".22" stopColor="#fff" stopOpacity=".12" /><stop offset=".6" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#5a120c" stopOpacity=".55" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#ffc46a" stopOpacity=".85" /><stop offset=".5" stopColor="#ff8a3a" stopOpacity=".3" /><stop offset="1" stopColor="#ff8a3a" stopOpacity="0" /></radialGradient>
          <linearGradient id="sd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3a120a" stopOpacity=".88" /><stop offset=".3" stopColor="#3a120a" stopOpacity=".35" /><stop offset=".5" stopColor="#3a120a" stopOpacity="0" /><stop offset=".7" stopColor="#3a120a" stopOpacity=".35" /><stop offset="1" stopColor="#3a120a" stopOpacity=".88" /></linearGradient><clipPath id="gc"><path d={GLASS} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="#6e2c14" />{Array.from({length: 9 * 5}, (_, i) => tile((i % 9) * PW, Math.floor(i / 9) * PW + ((i % 9) % 2) * 120 - 60, (i % 9) % 2))}
        <rect width={W} height={H} fill="url(#sd)" />
        <circle cx={CX} cy={540} r={640} fill="url(#gl)" opacity={0.8 + 0.06 * wave(t, 2)} />
        <rect y={960} width={W} height={120} fill="#4a1c0c" /><rect y={960} width={W} height={10} fill="#e08a3c" opacity={0.7} /><ellipse cx={CX} cy={996} rx={460} ry={30} fill="#ffb04a" opacity={0.25} /><ellipse cx={CX + 10} cy={984} rx={210} ry={18} fill="#1c0804" opacity={0.6} />
        {/* tapak */}
        <path d={`M${CX - 196} 800H${CX + 196}L${CX + 120} 892L${CX + 176} 984H${CX - 176}L${CX - 120} 892Z`} fill="url(#me)" /><path d={`M${CX - 120} 892H${CX + 120}`} stroke="#6b3a12" strokeWidth={6} /><path d={`M${CX - 204} 790H${CX + 204}V814H${CX - 204}Z`} fill="url(#me)" />{[-108, -54, 0, 54, 108].map((x) => <path key={x} transform={`translate(${CX + x} 848) scale(${1 - Math.abs(x) / 420} 1)`} d="M0 -26L7 -7L26 0L7 7L0 26L-7 7L-26 0L-7 -7Z" fill="#fff0b8" opacity={0.85 + 0.15 * wave(t, 2, x / 200)} />)}
        <path d={GLASS} fill="url(#lq)" /><g clipPath="url(#gc)"><path d={d} fill="url(#wx)" /><path d={hi} fill="#ff9a7a" opacity={0.55} /><path d={GLASS} fill="url(#gs)" /></g>
        <path d={GLASS} fill="none" stroke="#ffe9bd" strokeWidth={5} opacity={0.6} /><path d={`M${CX - 62} 262C${CX - 96} 380 ${CX - 134} 480 ${CX - 142} 640`} stroke="#fff" strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.55} /><path d={`M${CX + 132} 560C${CX + 150} 620 ${CX + 154} 680 ${CX + 150} 730`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.35} />
        {/* penutup */}
        <path d={`M${CX - 92} 226H${CX + 92}V204H${CX - 92}Z`} fill="url(#me)" /><path d={`M${CX - 84} 204C${CX - 96} 130 ${CX - 34} 120 ${CX} 62C${CX + 34} 120 ${CX + 96} 130 ${CX + 84} 204Z`} fill="url(#me)" /><path d={`M${CX} 66V48`} stroke="#d6983c" strokeWidth={8} /><path transform={`translate(${CX} 30)`} d="M6 -22A23 23 0 1 0 22 12A18.500 18.500 0 1 1 6 -22Z" fill="#ffe3a0" />
      </svg>
    </AbsoluteFill>
  );
};
