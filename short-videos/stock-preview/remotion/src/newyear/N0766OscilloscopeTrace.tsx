import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Titik sama jarak di sepanjang garis tengah digit (kotak 100×160). */
const dig = (d: number, n: number): number[][] => {
  const P: number[][] = [], N = 160;
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    if (d === 0) P.push([50 + 44 * Math.sin(u * TAU), 80 - 80 * Math.cos(u * TAU)]);
    else if (d === 8) { const a = u * TAU * 2; P.push(u < 0.5 ? [50 + 37 * Math.sin(a), 37 + 37 * Math.cos(a)] : [50 - 44 * Math.sin(a), 117 - 43 * Math.cos(a)]); }
    else if (u < 0.5) { const a = -2.9 + (u / 0.5) * 3.75; P.push([50 + 42 * Math.cos(a), 44 + 44 * Math.sin(a)]); }
    else if (u < 0.78) { const v = (u - 0.5) / 0.28; P.push([77.7 - 71.7 * v, 77 + 83 * v]); }
    else P.push([6 + 90 * ((u - 0.78) / 0.22), 160]);
  }
  const L = [0]; for (let i = 1; i <= N; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const m = d === 2 ? n - 1 : n;
  return Array.from({length: n}, (_, k) => { const q = (L[N] * k) / m; let i = 1; while (i < N && L[i] < q) i++; const v = Math.min(1, (q - L[i - 1]) / (L[i] - L[i - 1] || 1)); return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * v, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * v]; });
};
const YR = [2, 0, 2, 8];
const along = (P: number[][], u: number) => { const q = Math.max(0, Math.min(0.99999, u)) * (P.length - 1), i = Math.floor(q), v = q - i; return [P[i][0] + (P[i + 1][0] - P[i][0]) * v, P[i][1] + (P[i + 1][1] - P[i][1]) * v]; };
const Cv: React.FC<{draw: (c: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), s = Math.max(1, useVideoConfig().width / W) * 2;
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(s, 0, 0, s, 0, 0); c.clearRect(0, 0, W, H); draw(c); });
  return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};
const PT = (() => { const o: number[][] = []; YR.forEach((d, n) => { const a = (d === 2 ? dig(2, 70) : dig(d, 100).concat([dig(d, 1)[0]])).map(([x, y]) => [455 + n * 170 + x * 1.28, 415 + y * 1.72]); if (n) { const p = o[o.length - 1], e = a[0]; for (let i = 1; i < 7; i++) o.push([p[0] + (e[0] - p[0]) * i / 7, p[1] + (e[1] - p[1]) * i / 7, 0]); } a.forEach((p) => o.push([...p, 1])); }); return o; })();
const M = PT.length;
/** Pancaran osiloskop menulis 2028 pada skrin fosfor bulat. */
export const N0766OscilloscopeTrace: React.FC = () => {
  const t = useT();
  const sp = 3, hd = md(t * sp) * M;
  const draw = (c: CanvasRenderingContext2D) => { c.save(); c.beginPath(); c.arc(790, 552, 430, 0, TAU); c.clip(); const g = c.createRadialGradient(790, 500, 40, 790, 552, 430); g.addColorStop(0, '#0f4a2c'); g.addColorStop(0.7, '#082a1a'); g.addColorStop(1, '#03120b'); c.fillStyle = g; c.fillRect(300, 80, 1000, 960); c.strokeStyle = 'rgba(120,255,170,0.22)'; c.lineWidth = 2.5; for (let i = -5; i <= 5; i++) { c.beginPath(); c.moveTo(790 + i * 86, 110); c.lineTo(790 + i * 86, 990); c.moveTo(350, 552 + i * 86); c.lineTo(1230, 552 + i * 86); c.stroke(); } c.lineWidth = 3; for (let i = -25; i <= 25; i++) { c.beginPath(); c.moveTo(790 + i * 17.2, 545); c.lineTo(790 + i * 17.2, 559); c.moveTo(783, 552 + i * 17.2); c.lineTo(797, 552 + i * 17.2); c.stroke(); } c.lineCap = 'round'; c.lineJoin = 'round';
    for (const [w, a] of [[34, 0.08], [17, 0.2], [8, 1]]) for (let i = 0; i < M - 1; i++) { const p = PT[i], q = PT[i + 1]; const age = md((hd - i) / M), b = 0.3 + 0.7 * Math.exp(-age * 2.6); if (!q[2] || !p[2]) continue; const j = Math.sin(TAU * (t * 6 + i / 30)) * 1.6; c.strokeStyle = w === 8 ? `rgba(${Math.round(120 + 120 * Math.exp(-age * 14))},255,${Math.round(160 + 70 * Math.exp(-age * 14))},${b})` : `rgba(80,255,140,${a * b})`; c.lineWidth = w; c.beginPath(); c.moveTo(p[0], p[1] + j); c.lineTo(q[0], q[1] + j); c.stroke(); } const e = along(PT, hd / M); for (const [R, a] of [[46, 0.16], [24, 0.35], [11, 1]]) { c.fillStyle = `rgba(210,255,225,${a})`; c.beginPath(); c.arc(e[0], e[1], R, 0, TAU); c.fill(); } const gl = c.createLinearGradient(400, 120, 800, 620); gl.addColorStop(0, 'rgba(255,255,255,0.2)'); gl.addColorStop(0.5, 'rgba(255,255,255,0)'); c.fillStyle = gl; c.fillRect(300, 80, 1000, 960); c.restore(); };
  const Kn = ({x, y, R, a}: any) => <g transform={`translate(${x} ${y})`}><circle r={R + 15} fill="#1c2023" />{Array.from({length: 11}, (_, i) => <path key={i} d={`M0 ${-R - 22}V${-R - 34}`} stroke="#f1ead4" strokeWidth={5} transform={`rotate(${-150 + i * 30})`} />)}<circle r={R} fill="#3c434a" /><circle r={R} fill="none" stroke="#6b757e" strokeWidth={6} /><circle r={R * 0.62} fill="#c9b48a" /><g transform={`rotate(${a})`}><path d={`M0 ${-R * 0.9}V${-R * 0.3}`} stroke="#ff7a3c" strokeWidth={9} strokeLinecap="round" /></g></g>;
  return (
    <AbsoluteFill style={{background: '#2b2f33'}}>
<svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fa39c" /><stop offset="1" stopColor="#5f736c" /></linearGradient></defs><rect width={W} height={H} fill="#3a2c20" /><rect y={990} width={W} height={90} fill="#5c4028" /><rect x={170} y={40} width={1600} height={1000} rx={50} fill="#14100c" opacity={0.5} transform="translate(14 20)" /><rect x={170} y={40} width={1600} height={1000} rx={50} fill="url(#g)" /><rect x={194} y={64} width={1552} height={952} rx={36} fill="none" stroke="#b9c9c2" strokeWidth={6} opacity={0.6} /><circle cx={790} cy={552} r={482} fill="#2b3236" /><circle cx={790} cy={552} r={456} fill="#11161a" /><circle cx={790} cy={552} r={482} fill="none" stroke="#c9d6d0" strokeWidth={6} opacity={0.5} />{[[226, 96], [1714, 96], [226, 984], [1714, 984]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={15} fill="#c9d6d0" /><path d="M-10 0H10" stroke="#3c4844" strokeWidth={4} transform={`translate(${x} ${y}) rotate(${i * 50 + 20})`} /></g>)}</svg>
<Cv draw={draw} /><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}><Kn x={1430} y={250} R={62} a={wave(t, 1) * 50} /><Kn x={1620} y={250} R={46} a={-60 + wave(t, 2, 0.2) * 14} /><Kn x={1430} y={480} R={46} a={80} /><Kn x={1620} y={480} R={62} a={wave(t, 1, 0.3) * 30 - 40} /><rect x={1350} y={620} width={350} height={130} rx={18} fill="#1c2023" />{Array.from({length: 11}, (_, i) => <path key={i} d="M0 -74V-88" stroke="#f1ead4" strokeWidth={4} transform={`translate(1525 740) rotate(${-50 + i * 10})`} />)}<path d="M1525 740V668" stroke="#ff7a3c" strokeWidth={6} strokeLinecap="round" transform={`rotate(${wave(t, 3) * 26 + wave(t, 11) * 5} 1525 740)`} />{[0, 1, 2, 3].map((i) => <g key={i}><rect x={1364 + i * 92} y={806} width={48} height={92} rx={12} fill="#1c2023" /><rect x={1371 + i * 92} y={i % 2 ? 852 : 813} width={34} height={38} rx={8} fill={['#ff7a3c', '#f1ead4', '#f1ead4', '#ffc24a'][i]} /><circle cx={1388 + i * 92} cy={940} r={13} fill={i === 0 ? '#7dffa8' : '#4a5a52'} opacity={i === 0 ? 0.7 + 0.3 * wave(t, 6) : 1} /></g>)}</svg>
    </AbsoluteFill>
  );
};
