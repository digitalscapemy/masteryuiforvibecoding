import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Airbrush sci-fi: set kepala VR terapung; dari kanta terpancar jantung wireframe berputar dengan dua cincin orbit. */
const r = mulberry32(389), HX = 1380, HY = 470;
// permukaan jantung: jejari sfera diubah suai
const NU = 26, NV = 17, PT = Array.from({length: NV + 1}, (_, j) => Array.from({length: NU + 1}, (_, i) => { const v = (j / NV) * Math.PI, u = (i / NU) * TAU, y = -Math.cos(v), s = Math.sin(v), dent = 0.34 * Math.exp(-(((v - Math.PI) / 0.62) ** 2)), k = 1 - dent + 0.1 * Math.cos(u) * s, tp = y < 0 ? 1 - 0.42 * y * y : 1; return [Math.cos(u) * s * 1.02 * k * tp + 0.12 * y, y * 1.12 * (1 - dent), Math.sin(u) * s * 0.84 * k * tp]; }));
const ST = Array.from({length: 130}, () => [r() * W, r() * H, 0.8 + r() * 2.4, r()]);

export const D389VrTrainer: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), bt = (t * 8) % 1, pul = Math.exp(-bt * 5) * Math.min(1, bt * 16), fy = 14 * wave(t, 1);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.lineCap = 'round';
    const a = TAU * t, ca = Math.cos(a), sa = Math.sin(a), S = 205 * (1 + 0.055 * pul), P = (p: number[]) => { const x = p[0] * ca + p[2] * sa, z = -p[0] * sa + p[2] * ca, k = 1 + z * 0.12, y = -p[1] * 0.96 - z * 0.2; return [HX + (x * 0.97 + y * 0.18) * S * k, HY + (y - x * 0.14) * S * k, z]; };
    const Q = PT.map((l) => l.map(P)), L: {z: number; a: number[]; b: number[]; m: boolean}[] = [];
    for (let j = 0; j <= NV; j++) for (let i = 0; i < NU; i++) { L.push({z: (Q[j][i][2] + Q[j][i + 1][2]) / 2, a: Q[j][i], b: Q[j][i + 1], m: false}); if (j < NV) L.push({z: (Q[j][i][2] + Q[j + 1][i][2]) / 2, a: Q[j][i], b: Q[j + 1][i], m: true}); }
    L.sort((p, q) => p.z - q.z).forEach((l) => { const d = 0.5 + 0.5 * l.z, sc = Math.exp(-(((l.a[1] - (HY + 270 * Math.sin(TAU * t * 2))) / 34) ** 2)); g.strokeStyle = sc > 0.2 ? '#ffffff' : l.m ? '#ff6fd0' : '#6fe6ff'; g.globalAlpha = Math.min(1, 0.14 + 0.66 * d + sc * 0.6); g.lineWidth = 1.4 + 2.2 * d + 2 * sc; g.beginPath(); g.moveTo(l.a[0], l.a[1]); g.lineTo(l.b[0], l.b[1]); g.stroke(); });
    Q.forEach((l, j) => l.forEach((p, i) => { if (p[2] > 0 && (i + j) % 2 === 0) { g.globalAlpha = 0.85 * p[2] + 0.1; g.fillStyle = '#e9fbff'; g.beginPath(); g.arc(p[0], p[1], 3.2, 0, TAU); g.fill(); } }));
    // salur besar di atas
    [[-0.12, 0, 0.36, -0.32, '#6fe6ff'], [0.2, 0.06, 0.3, 0.38, '#ff6fd0']].forEach(([x, z, R, dx, c]) => { for (let k = 0; k < 9; k++) { const u = k / 8; g.strokeStyle = c as string; g.globalAlpha = 0.8 - 0.4 * u; g.lineWidth = 3; g.beginPath(); for (let m = 0; m <= 24; m++) { const q = (m / 24) * TAU, p = P([(x as number) + (dx as number) * u * u + Math.cos(q) * (R as number) * 0.42, 0.72 + u * 0.66, (z as number) + Math.sin(q) * (R as number) * 0.42]); if (m) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); } g.stroke(); } });
    g.globalAlpha = 1;
  });
  return (
    <div style={{position: 'relative', width: W, height: H, overflow: 'hidden'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><radialGradient id="a" cx="0.68" cy="0.42" r="0.85"><stop offset="0" stopColor="#6a3fd0" /><stop offset="0.4" stopColor="#2f1a78" /><stop offset="1" stopColor="#0a0722" /></radialGradient><radialGradient id="g"><stop offset="0" stopColor="#7fe9ff" stopOpacity="0.5" /><stop offset="1" stopColor="#7fe9ff" stopOpacity="0" /></radialGradient><linearGradient id="bm"><stop offset="0" stopColor="#8ff0ff" stopOpacity="0.55" /><stop offset="1" stopColor="#c08aff" stopOpacity="0.04" /></linearGradient>
          <linearGradient id="hd" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.45" stopColor="#d5d0f0" /><stop offset="1" stopColor="#6a5fa8" /></linearGradient><linearGradient id="vs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3a2f7a" /><stop offset="0.5" stopColor="#120d33" /><stop offset="1" stopColor="#2f8fb8" /></linearGradient><linearGradient id="sp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8f84cc" /><stop offset="1" stopColor="#2a2260" /></linearGradient><radialGradient id="sh"><stop offset="0" stopColor="#050314" stopOpacity="0.7" /><stop offset="1" stopColor="#050314" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#a)" />{ST.map(([x, y, s, p], i) => <circle key={i} cx={x + 14 * wave(t, 1, p)} cy={y} r={s} fill={i % 3 ? '#fff' : '#ff9ee0'} opacity={0.3 + 0.35 * wave(t, 2, p)} />)}
        <circle cx={HX} cy={HY} r={470} fill="url(#g)" opacity={0.7 + 0.3 * pul} />
        <path d={`M690 ${590 + fy}L${HX - 60} 160V800L690 ${700 + fy}Z`} fill="url(#bm)" opacity={0.75 + 0.12 * wave(t, 3)} />
        {[0, 1].map((k) => <g key={k} transform={`translate(${HX} ${HY + 20}) rotate(${k ? -16 : 12})`}><ellipse rx={350 + k * 66} ry={86 + k * 22} fill="none" stroke={k ? '#ff6fd0' : '#6fe6ff'} strokeWidth={3} opacity={0.5} strokeDasharray={k ? '60 26' : '4 15'} strokeDashoffset={(k ? 1 : -1) * t * (k ? 86 * 3 : 19 * 10)} strokeLinecap="round" />{[0, 0.33, 0.66].map((o) => { const q = TAU * ((k ? -t : t) + o); return <circle key={o} cx={Math.cos(q) * (350 + k * 66)} cy={Math.sin(q) * (86 + k * 22)} r={9} fill="#fff" opacity={0.6 + 0.4 * Math.sin(q)} />; })}</g>)}
        <ellipse cx={430} cy={985} rx={400} ry={44} fill="url(#sh)" />
        {/* set kepala VR: pandangan 3/4 */}
        <g transform={`translate(430 ${640 + fy}) rotate(${-5 + 1.5 * wave(t, 1, 0.25)})`}>
          <path d="M-190 -92C-330 -120 -390 -10 -350 60C-320 110 -240 104 -180 70L-186 34C-236 58 -290 58 -304 26C-320 -14 -280 -64 -186 -52Z" fill="url(#sp)" /><path d="M-60 -148C-90 -250 -230 -240 -300 -110L-262 -92C-214 -188 -120 -196 -100 -132Z" fill="#4a3f8c" />
          <path d="M-196 -96Q-196 -150 -140 -154L170 -170Q250 -170 264 -100L282 40Q286 110 220 126L130 142Q90 146 66 112L46 86Q24 62 -4 92L-30 122Q-52 146 -92 142L-140 136Q-196 126 -196 70Z" fill="url(#hd)" /><path d="M-20 -140L172 -150Q232 -148 242 -92L258 36Q260 88 214 100L134 114Q104 116 86 92L64 62Q30 26 -14 62L-34 82Q-62 104 -70 60V-86Q-70 -136 -20 -140Z" fill="url(#vs)" />
          <path d="M-40 -96Q-34 -116 -8 -118L96 -124" stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.6} />{[[36, -26], [170, -36]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={40} fill="#0a0722" stroke="#6fe6ff" strokeWidth={5} opacity={0.9} /><circle r={25} fill="#7fe9ff" opacity={0.65 + 0.35 * wave(t, 3)} /><circle cx={-8} cy={-9} r={7} fill="#fff" /></g>)}<path d="M-168 -70V60" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.8} /><path d={`M-120 -112v${190}`} stroke="#ff6fd0" strokeWidth={6} strokeLinecap="round" opacity={0.5 + 0.5 * wave(t, 2)} />
        </g>
      </svg>
      <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H, left: 0, top: 0}} />
    </div>
  );
};
