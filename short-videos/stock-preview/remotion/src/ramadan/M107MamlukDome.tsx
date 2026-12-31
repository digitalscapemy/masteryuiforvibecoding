import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kubah batu Mamluk gaya etsa: jalinan bintang dan jejalur terukir naik mengikut lengkung kubah, kemudian pudar dan diukir semula. */
const CX = 1290, BY = 720, RX = 420, HT = 640;
// profil kubah: v 0 (pangkal) .. 1 (puncak)
const prof = (v: number) => { const a = v * Math.PI / 2; return {r: RX * (Math.cos(a) ** 0.78) * (1 + 0.045 * Math.sin(v * Math.PI)), y: BY - HT * (Math.sin(a) * 0.88 + 0.12 * v)}; };
const P = (u: number, v: number) => { const p = prof(Math.min(1, Math.max(0, v))), a = u * Math.PI; return {x: CX - Math.cos(a) * p.r, y: p.y + Math.sin(a) * 60 * (1 - v)}; }; // u 0..1 kiri ke kanan
const line = (f: (s: number) => [number, number], n = 40) => 'M' + Array.from({length: n + 1}, (_, i) => { const [u, v] = f(i / n), p = P(u, v); return `${p.x.toFixed(1)} ${p.y.toFixed(1)}`; }).join('L');
const LINES: {d: string; w: number; o: number}[] = [];
const K = 16;
for (let i = -K; i <= K; i++) for (const s of [1, -1]) { // jejaring bersilang
  const f = (o: number) => (q: number): [number, number] => { const v = q * 0.97; return [0.5 + ((i + o) / K) * 0.5 + s * 0.42 * (1 - (1 - v) ** 1.35), v]; };
  for (const o of [-0.13, 0.13]) { let run: string[] = []; const out: string[] = []; for (let j = 0; j <= 70; j++) { const [u, v] = f(o)(j / 70); if (u >= 0 && u <= 1) { const p = P(u, v); run.push(`${p.x.toFixed(1)} ${p.y.toFixed(1)}`); } else if (run.length) { out.push('M' + run.join('L')); run = []; } } if (run.length > 1) out.push('M' + run.join('L')); if (out.length) LINES.push({d: out.join(''), w: 3, o: Math.abs(i) / K * 0.1}); }
}
// bintang pada simpulan
const STARS: {d: string; v: number}[] = [];
for (let row = 0; row < 6; row++) for (let i = 0; i < 9; i++) {
  const v = 0.07 + row * 0.145, u = (i + (row % 2 ? 0.5 : 0)) / 8; if (u > 1) continue;
  const du = 0.036, dv = 0.046 * (1 - v * 0.35);
  STARS.push({v, d: 'M' + Array.from({length: 24}, (_, k) => { const a = (k / 24) * TAU, q = k % 2 ? 0.52 : 1, uu = u + Math.cos(a) * du * q, p = P(Math.min(1, Math.max(0, uu)), v + Math.sin(a) * dv * q); return `${p.x.toFixed(1)} ${p.y.toFixed(1)}`; }).join('L') + 'Z'});
}
const r = mulberry32(31);
const DOME = 'M' + Array.from({length: 41}, (_, i) => { const p = prof(i / 40); return `${(CX - p.r).toFixed(1)} ${p.y.toFixed(1)}`; }).join('L') + 'L' + Array.from({length: 41}, (_, i) => { const p = prof(1 - i / 40); return `${(CX + p.r).toFixed(1)} ${p.y.toFixed(1)}`; }).join('L') + `A${RX} 60 0 0 1 ${CX - RX} ${BY}Z`;
const HATCH = Array.from({length: 64}, (_, i) => ({o: Math.min(0.42, 0.03 + (i / 64) * 0.5), d: line((s) => [0.5 + (i / 64) * 0.5, 0.01 + s * (0.8 + 0.12 * Math.sin(i * 2.7))], 24)}));
const HATCH2 = Array.from({length: 46}, (_, i) => line((s) => [0.72 + s * 0.28, i / 48], 10)).join('');
const COURSE = Array.from({length: 13}, (_, i) => line((s) => [s, (i + 0.5) / 14], 30)).join('');
const SKY = Array.from({length: 46}, (_, i) => { const y = 40 + i * 15, a = r() * 500, l = W - r() * 700; return `M${a} ${y}q${l / 4} ${-8 + r() * 16} ${l / 2} 0t${l / 2} 0`; }).join('');
const DRUM = Array.from({length: 11}, (_, i) => { const a = ((i + 0.5) / 11) * Math.PI, x = CX - Math.cos(a) * RX * 0.985, w = Math.sin(a) * 34 + 5; return {x, w, dy: Math.sin(a) * 58}; });

export const M107MamlukDome: React.FC = () => {
  const t = (useT() + 0.56) % 1;
  const ss = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };
  const grow = ss((t - 0.02) / 0.5), fade = 1 - ss((t - 0.8) / 0.17), top = BY + 80 - (HT + 120) * grow;
  const sh = -300 + ss((t - 0.5) / 0.3) * 1300;
  return (
    <AbsoluteFill style={{background: '#f0dfbd'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="pp" cx="0.3" cy="0.3" r="1"><stop offset="0" stopColor="#fbf0d6" /><stop offset="0.6" stopColor="#efdcb6" /><stop offset="1" stopColor="#cfae7c" /></radialGradient>
          <linearGradient id="st" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f6e2b8" /><stop offset="0.4" stopColor="#e6c58d" /><stop offset="1" stopColor="#a9774a" /></linearGradient>
          <linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff3cf" stopOpacity="0" /><stop offset="0.5" stopColor="#fff3cf" stopOpacity="0.75" /><stop offset="1" stopColor="#fff3cf" stopOpacity="0" /></linearGradient>
          <clipPath id="dc"><path d={DOME} /></clipPath><clipPath id="rise"><rect x={0} y={top} width={W} height={H} /></clipPath>
          <pattern id="x" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 0H9" stroke="#3e2414" strokeWidth="1.5" /></pattern>
          <pattern id="y" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-42)"><path d="M0 0H8" stroke="#3e2414" strokeWidth="1.3" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#pp)" />
        <path d={SKY} fill="none" stroke="#8d6438" strokeWidth={1.4} opacity={0.2} strokeDasharray="60 14 130 26" transform={`translate(${wave(t, 1) * 14} 0)`} />
        {/* bandar etsa di kejauhan */}
        <g fill="#e4c99a" stroke="#5a3820" strokeWidth={2.2} strokeLinejoin="round" opacity={0.6}>
          <path d="M0 900V812H70V780H150V826H214V760H300V842H380V790H470V850H560V800H640V846H760V900Z" /><path d="M176 760V600H170V588H182V520H176V508H200V470Q206 456 212 470V508H236V520H230V588H242V600H236V760Z" /><path d="M470 790V700H466V690H476V640Q486 616 496 640V690H506V700H502V790Z" /><path d="M322 842V800C300 762 340 742 352 716C364 742 404 762 382 800V842Z" />
        </g>
        <path d="M0 900V826H214V800H300V842H760V900Z" fill="url(#x)" opacity={0.28} />
        {/* badan bangunan */}
        <path d={`M${CX - 500} ${BY + 170}H${CX + 520}V${H}H${CX - 500}Z`} fill="#dcb980" stroke="#3e2414" strokeWidth={4} />
        {Array.from({length: 7}, (_, i) => <rect key={i} x={CX - 498} y={BY + 200 + i * 34} width={1016} height={17} fill="#9c5a38" opacity={0.45} />)}
        <path d={`M${CX - 520} ${BY + 170}` + Array.from({length: 14}, () => 'v-26l12 -18q12 -22 24 0l12 18v26h26').join('') + 'V' + (BY + 182) + `H${CX - 520}Z`} fill="#e9cd97" stroke="#3e2414" strokeWidth={3} strokeLinejoin="round" />
        <path d={`M${CX + 150} ${BY + 172}H${CX + 520}V${H}H${CX + 150}Z`} fill="url(#x)" opacity={0.35} />
        {/* gendang */}
        <path d={`M${CX - RX} ${BY - 6}V${BY + 76}A${RX} 60 0 0 0 ${CX + RX} ${BY + 76}V${BY - 6}Z`} fill="url(#st)" stroke="#3e2414" strokeWidth={4} />
        <path d={`M${CX + 40} ${BY + 50}V${BY + 136}A${RX} 60 0 0 0 ${CX + RX} ${BY + 76}V${BY - 6}Z`} fill="url(#y)" opacity={0.42} />
        {DRUM.map((q, i) => <path key={i} d={`M${q.x - q.w / 2} ${BY + 70 + q.dy}V${BY + 34 + q.dy}Q${q.x} ${BY + 4 + q.dy} ${q.x + q.w / 2} ${BY + 34 + q.dy}V${BY + 70 + q.dy}Z`} fill="#5b3420" stroke="#f3deb0" strokeWidth={3} />)}
        {/* kubah */}
        <path d={DOME} fill="url(#st)" />
        <g clipPath="url(#dc)">
          <path d={COURSE} fill="none" stroke="#6b4224" strokeWidth={1.3} opacity={0.32} />
          {HATCH.map((q, i) => <path key={i} d={q.d} fill="none" stroke="#3e2414" strokeWidth={1.5} opacity={q.o} />)}<path d={HATCH2} fill="none" stroke="#3e2414" strokeWidth={1.4} opacity={0.34} />
          <g clipPath="url(#rise)" opacity={fade}>
            {LINES.map((l, i) => <g key={i}><path d={l.d} fill="none" stroke="#fff3cf" strokeWidth={3} opacity={0.7} transform="translate(2.5 3)" /><path d={l.d} fill="none" stroke="#3a1f10" strokeWidth={l.w} /></g>)}
            {STARS.map((s, i) => <g key={i}><path d={s.d} fill="#fff0c8" transform="translate(3 4)" opacity={0.8} /><path d={s.d} fill={i % 2 ? '#c98a4b' : '#e2b272'} stroke="#3a1f10" strokeWidth={3} strokeLinejoin="round" /></g>)}
          </g>
          {grow > 0.001 && grow < 0.999 && <><path d={line((s) => [s, Math.max(0, Math.min(1, (BY - top) / HT))], 30)} fill="none" stroke="#fff7dc" strokeWidth={9} opacity={0.55} />{Array.from({length: 26}, (_, i) => { const p = (t * 9 + i * 0.137) % 1, u = (i * 0.383) % 1; return <circle key={i} cx={P(u, 0).x * 0.8 + CX * 0.2} cy={top + 20 + p * 90} r={(1 - p) * 4.5} fill="#8a5a30" opacity={Math.sin(p * Math.PI) * 0.8} />; })}</>}
          <rect x={CX - RX + sh - 260} y={60} width={300} height={760} fill="url(#gl)" transform={`rotate(12 ${CX} 400)`} opacity={0.8 * ss((t - 0.5) / 0.08) * (1 - ss((t - 0.72) / 0.08))} />
        </g>
        <path d={DOME} fill="none" stroke="#3e2414" strokeWidth={5} />
        <g transform={`translate(${CX} ${BY - HT})`} fill="#b57d33" stroke="#3e2414" strokeWidth={3}><path d="M-9 4L-4 -26H4L9 4Z" /><circle cy={-30} r={9} /><path d="M20 -78A22 22 0 1 1 -20 -78A20 18 0 0 0 20 -78Z" transform="translate(0 14)" /></g>
        <rect x={36} y={36} width={W - 72} height={H - 72} fill="none" stroke="#5a3820" strokeWidth={3} /><rect x={48} y={48} width={W - 96} height={H - 96} fill="none" stroke="#5a3820" strokeWidth={1.4} />
      </svg>
    </AbsoluteFill>
  );
};
