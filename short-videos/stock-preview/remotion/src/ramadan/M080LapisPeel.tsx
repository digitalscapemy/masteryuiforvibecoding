import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Kuih lapis: lapisan teratas terkelupas bergulung, timbunan naik satu lapisan. */
const TH = 82, X0 = 330, X1 = 1590, TOP = 600, K = 4; // 4 kelupasan = 2 tempoh warna
const COL = [['#f2557f', '#ff9ab4', '#c92e5c'], ['#fff6ef', '#ffffff', '#ecd2cc'], ['#7fc77a', '#b9e8ae', '#549c55'], ['#fff6ef', '#ffffff', '#ecd2cc']];
const sm = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
const SPEC = (() => { const r = mulberry32(7); return Array.from({length: 60}, () => ({x: X0 + 20 + r() * (X1 - X0 - 40), y: r() * TH, s: 1.5 + r() * 3.4})); })();
const line = (p: number, w: number) => { // garis tengah lapisan; p = titik kelupasan 0..1 dari kanan
  const L = X1 - X0, cut = X1 - p * L; const pts: number[][] = []; const n = 90;
  for (let i = 0; i <= n; i++) { const s = X0 + (i / n) * L; if (s <= cut) { pts.push([s, 0]); continue; } const u = s - cut; const R0 = 210, dec = 0.00055; // pilin: jejari mengecil
    let x = cut, y = 0, a = 0; const st = 14; for (let v = 0; v < u; v += st) { const d = Math.min(st, u - v), R = Math.max(62, R0 * Math.exp(-v * dec * 1.6)); a += d / R * (1 + w); x += Math.cos(a) * d; y -= Math.sin(a) * d; } pts.push([x, y]); }
  return pts; };

const Slab: React.FC<{q: string[]; m: number}> = ({q, m}) => (<><path d={`M${X0} 0H${X1}V${TH + 2}H${X0}Z`} fill={q[0]} /><rect x={X0} y={0} width={X1 - X0} height={13} fill={q[1]} opacity={0.9} /><rect x={X0} y={TH - 10} width={X1 - X0} height={12} fill={q[2]} opacity={0.55} />{SPEC.map((s, k) => <circle key={k} cx={X0 + ((s.x - X0 + m * 311) % (X1 - X0))} cy={s.y} r={s.s} fill="#fff" opacity={0.4} />)}</>);

export const M080LapisPeel: React.FC = () => {
  const t = useT(), u = t * K + 0.42, n = Math.floor(u), f = u - n, peel = sm(f / 0.72), fly = sm((f - 0.62) / 0.38), rise = sm((f - 0.55) / 0.45);
  const c = (i: number) => COL[(((n + i) % 4) + 4) % 4], w = wave(t, 4) * 0.05;
  const pts = line(peel, w), d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('');
  const edge = (k: number) => pts.map((p, i) => { const q = pts[Math.min(i + 1, pts.length - 1)], o = pts[Math.max(i - 1, 0)], a = Math.atan2(q[1] - o[1], q[0] - o[0]); return `${i ? 'L' : 'M'}${(p[0] + Math.sin(a) * k).toFixed(1)} ${(p[1] - Math.cos(a) * k).toFixed(1)}`; }).join('');
  return (
    <AbsoluteFill style={{background: '#ffe3d8'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff1e6" /><stop offset="0.55" stopColor="#ffd9d2" /><stop offset="1" stopColor="#f9b7bf" /></linearGradient>
          <linearGradient id="gl" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="0.12" stopColor="#fff" stopOpacity="0" /><stop offset="0.8" stopColor="#8a1f48" stopOpacity="0" /><stop offset="1" stopColor="#8a1f48" stopOpacity="0.3" /></linearGradient>
          <clipPath id="bx"><rect x={X0} y={0} width={X1 - X0} height={H} rx={0} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-20 ${150 + i * 92}C400 ${80 + i * 92 + wave(t, 1, i * 0.2) * 40} 900 ${240 + i * 92 + wave(t, 1, i * 0.2 + 0.4) * 40} 1940 ${110 + i * 92}`} stroke={i % 2 ? '#fff' : '#f58fa8'} strokeWidth={40} opacity={0.14} fill="none" />)}
        <ellipse cx={980} cy={1075} rx={860} ry={36} fill="#b04a68" opacity={0.35} />
        {/* timbunan */}
        {Array.from({length: 8}, (_, i) => { const y = TOP + (i + 1 - rise) * TH, q = c(i + 1); return <g key={i} transform={`translate(0 ${y})`}><Slab q={q} m={(((n + i + 1) % 4) + 4) % 4} /></g>; })}
        <rect x={X0} y={TOP + (1 - rise) * TH} width={X1 - X0} height={H} fill="url(#gl)" />
        <path d={`M${X0} ${TOP + (1 - rise) * TH + 5}H${X1}`} stroke="#fff" strokeWidth={6} opacity={0.6} />
        {f < 0.1 && <g opacity={1 - sm(f / 0.08)} transform={`translate(0 ${TOP})`}><Slab q={c(0)} m={((n % 4) + 4) % 4} /><rect x={X0} y={0} width={X1 - X0} height={TH} fill="url(#gl)" /><path d={`M${X0} 5H${X1}`} stroke="#fff" strokeWidth={6} opacity={0.6} /></g>}
        {/* bayang gulungan */}
        <ellipse cx={X1 - peel * (X1 - X0) + 60} cy={TOP + TH * (1 - rise) + 16} rx={250 * Math.min(1, peel * 5) * (1 - fly)} ry={15} fill="#8a1f48" opacity={0.28} clipPath="url(#bx)" />
        {/* lapisan terkelupas */}
        <g transform={`translate(${-fly * 260} ${TOP + TH / 2 - fly * fly * 1150}) rotate(${-fly * 34} ${X0} 0)`} opacity={1 - Math.max(0, fly - 0.9) * 10}>
          <path d={d} stroke={c(0)[2]} strokeWidth={TH} fill="none" strokeLinejoin="round" /><path d={edge(2)} stroke={c(0)[0]} strokeWidth={TH - 12} fill="none" strokeLinejoin="round" /><path d={edge(TH / 2 - 8)} stroke={c(0)[1]} strokeWidth={13} fill="none" strokeLinejoin="round" /><path d={edge(TH / 2 - 26)} stroke="#fff" strokeWidth={6} fill="none" opacity={0.5} strokeDasharray="180 60 40 90" strokeLinecap="round" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
