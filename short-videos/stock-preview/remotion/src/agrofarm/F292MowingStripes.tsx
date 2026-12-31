import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Atas, minimal: pemotong rumput tunggang memusing laluan trek; di belakangnya jalur pendek cerah yang perlahan-lahan tumbuh semula. */
const CX = 960, CY = 540, HX = 420, R = 300, BW = 128; // trek stadium
const PL = 4 * HX + TAU * R;
const at = (s: number): [number, number, number] => { s = ((s % PL) + PL) % PL; if (s < 2 * HX) return [CX - HX + s, CY - R, 0]; s -= 2 * HX; if (s < Math.PI * R) { const a = s / R; return [CX + HX + Math.sin(a) * R, CY - Math.cos(a) * R, (a * 180) / Math.PI]; } s -= Math.PI * R; if (s < 2 * HX) return [CX + HX - s, CY + R, 180]; s -= 2 * HX; const a = s / R; return [CX - HX - Math.sin(a) * R, CY + Math.cos(a) * R, 180 + (a * 180) / Math.PI]; };
const NS = 150, STEP = PL / NS;
const rnd = mulberry32(292);
const BL = Array.from({length: NS * 3}, (_, i) => ({s: (i / (NS * 3)) * PL + rnd() * 8, o: (rnd() - 0.5) * (BW - 16), a: rnd() * 60 - 30, l: 13 + rnd() * 12, c: Math.floor(rnd() * 3)}));
const TUFT = Array.from({length: 330}, () => ({x: rnd() * W, y: rnd() * H, s: 0.7 + rnd() * 0.7, p: rnd()})).filter((q) => { const dx = Math.max(0, Math.abs(q.x - CX) - HX), d = Math.hypot(dx, q.y - CY); return Math.abs(d - R) > BW / 2 + 16 && d > R; });
const CLIP = Array.from({length: 60}, () => ({p: rnd(), v: 0.4 + rnd(), a: rnd() * 1.1 - 0.55, k: 12 + Math.floor(rnd() * 9), r: rnd() * 360}));
const FLW = Array.from({length: 34}, () => ({x: rnd() * W, y: rnd() * H, c: Math.floor(rnd() * 3)})).filter((q) => { const dx = Math.max(0, Math.abs(q.x - CX) - HX), d = Math.hypot(dx, q.y - CY); return d > R + BW / 2 + 30; });

export const F292MowingStripes: React.FC = () => {
  const t = useT(), sM = t * PL + 520, [mx, my, ma] = at(sM);
  const age = (s: number) => ((((sM - s) % PL) + PL) % PL) / PL; // 0 baru dipotong → 1 tumbuh penuh
  const ring = (r: number) => `M${CX - HX} ${CY - r}H${CX + HX}A${r} ${r} 0 0 1 ${CX + HX} ${CY + r}H${CX - HX}A${r} ${r} 0 0 1 ${CX - HX} ${CY - r}Z`;
  return (
    <AbsoluteFill style={{background: '#3f8f4a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="v292" cx=".4" cy=".35" r=".85"><stop offset="0" stopColor="#fff9c4" stopOpacity=".2" /><stop offset=".6" stopColor="#fff9c4" stopOpacity="0" /><stop offset="1" stopColor="#12381f" stopOpacity=".34" /></radialGradient>
          <linearGradient id="r292" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff7a5c" /><stop offset=".5" stopColor="#e5432f" /><stop offset="1" stopColor="#b52a22" /></linearGradient></defs>
        <rect width={W} height={H} fill="#46984d" />
        {/* tengah: jalur berselang yang kekal dipotong, ruang teks */}
        <clipPath id="c292"><path d={ring(R - BW / 2 - 6)} /></clipPath><g clipPath="url(#c292)"><rect width={W} height={H} fill="#6cba5c" />{Array.from({length: 12}, (_, i) => <rect key={i} x={i * 160 + 40} y={0} width={80} height={H} fill="#7cc868" />)}</g>
        <path d={ring(R + BW / 2 + 4)} fill="none" stroke="#2f7a3f" strokeWidth={10} opacity={0.55} /><path d={ring(R - BW / 2 - 4)} fill="none" stroke="#2f7a3f" strokeWidth={8} opacity={0.4} />
        {/* laluan: warna ikut umur */}
        {Array.from({length: NS}, (_, i) => { const s = i * STEP, [x, y, a] = at(s + STEP / 2), g = Math.min(1, age(s + STEP / 2) * 1.12), c = [[157, 224, 122], [70, 152, 77]], k = g ** 1.6, col = c[0].map((v, j) => Math.round(v + (c[1][j] - v) * k)); return <rect key={i} x={-STEP / 2 - 4} y={-BW / 2} width={STEP + 9} height={BW} fill={`rgb(${col})`} transform={`translate(${x} ${y}) rotate(${a})`} />; })}
        {/* rumput tumbuh semula */}
        {BL.map((b, i) => { const g = age(b.s), h = Math.max(0, (g - 0.12) / 0.75); if (h <= 0.03 || (g < 0.02)) return null; const [x, y, a] = at(b.s), q = ((a + 90) * Math.PI) / 180, X = x + Math.cos(q) * b.o, Y = y + Math.sin(q) * b.o, l = b.l * Math.min(1, h), w = wave(t, 2, -X / 1300) * 4; return <path key={i} d={`M${X - 6} ${Y}q${-3 + w * 0.5} ${-l * 0.7} ${-5 + w} ${-l}M${X} ${Y}q0 ${-l} ${w} ${-l * 1.4}M${X + 6} ${Y}q3 ${-l * 0.7} ${5 + w} ${-l}`} stroke={['#2f7a3f', '#5fae58', '#38884a'][b.c]} strokeWidth={4} fill="none" strokeLinecap="round" />; })}
        {TUFT.map((b, i) => { const w = wave(t, 2, -b.x / 1300) * 4; return <path key={i} transform={`translate(${b.x} ${b.y}) scale(${b.s})`} d={`M-7 0q-3 -14 ${-7 + w} -20M0 0q0 -18 ${w} -29M7 0q3 -14 ${7 + w} -20`} stroke={i % 2 ? '#2f7a3f' : '#5fae58'} strokeWidth={5} fill="none" strokeLinecap="round" />; })}
        {FLW.map((f, i) => <g key={i} transform={`translate(${f.x + wave(t, 2, -f.x / 1300) * 4} ${f.y})`}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cy={-8} r={6.5} fill={['#fff', '#ffd95e', '#ffb3c8'][f.c]} transform={`rotate(${a})`} />)}<circle r={5} fill={f.c === 1 ? '#c98a1a' : '#ffc93c'} /></g>)}
        {/* keratan rumput terpelanting */}
        {CLIP.map((c, i) => { const q = (t * c.k + c.p) % 1, [x, y, a] = at(sM - 60 - q * PL / c.k), n = ((a + 90 + c.a * 40) * Math.PI) / 180, d = 58 + q * 74 * c.v; return <path key={i} transform={`translate(${x + Math.cos(n) * d} ${y + Math.sin(n) * d}) rotate(${c.r + q * 360}) scale(${Math.min(1, (1 - q) * 3)})`} d="M-10 0Q0 -5 10 0Q0 4 -10 0Z" fill={i % 2 ? '#c4f09a' : '#8fd873'} />; })}
        {/* jentera */}
        <g transform={`translate(${mx + 13} ${my + 17}) rotate(${ma})`} opacity={0.3} fill="#10301a"><rect x={-74} y={-70} width={120} height={140} rx={34} /><rect x={-60} y={-38} width={190} height={76} rx={24} /></g>
        <g transform={`translate(${mx + wave(t, 40) * 0.7} ${my + wave(t, 37) * 0.7}) rotate(${ma})`}>
          <rect x={-70} y={-69} width={108} height={138} rx={32} fill="#f2b431" stroke="#a8701a" strokeWidth={4} /><path d="M-56 -50C-40 -62 10 -62 24 -50" stroke="#ffe08a" strokeWidth={7} fill="none" strokeLinecap="round" />{[-34, 34].map((y) => <g key={y} transform={`translate(-16 ${y}) rotate(${t * 360 * 30})`}><circle r={24} fill="#d9962a" /><path d="M-20 0H20" stroke="#8a5a14" strokeWidth={6} strokeLinecap="round" /></g>)}
          {[[-66, -50, 50, 26], [-66, 24, 50, 26], [82, -44, 38, 19], [82, 25, 38, 19]].map(([x, y, w, h], i) => <g key={i}><rect x={x} y={y} width={w} height={h} rx={8} fill="#1f2a2a" />{[0, 1, 2, 3].map((k) => { const q = ((k + 1 - ((t * 60) % 1)) / 4) * w; return <path key={k} d={`M${x + q} ${y + 2}v${h - 4}`} stroke="#4a5a58" strokeWidth={4} />; })}</g>)}
          <path d="M-64 -30H34C80 -30 124 -26 128 -14V14C124 26 80 30 34 30H-64C-72 30 -76 24 -76 14V-14C-76 -24 -72 -30 -64 -30Z" fill="url(#r292)" /><path d="M46 -22C80 -22 110 -18 116 -8" stroke="#ffc0ae" strokeWidth={6} fill="none" strokeLinecap="round" />{[60, 74, 88].map((x) => <path key={x} d={`M${x} -9V9`} stroke="#7a1a18" strokeWidth={6} strokeLinecap="round" />)}<circle cx={122} cy={-10} r={5} fill="#fff4c4" /><circle cx={122} cy={10} r={5} fill="#fff4c4" />
          <rect x={-60} y={-24} width={48} height={48} rx={13} fill="#22303a" /><rect x={-66} y={-26} width={15} height={52} rx={7} fill="#3a4c58" /><circle cx={18} r={17} fill="none" stroke="#22303a" strokeWidth={7} /><path d="M18 -15V15M4 0H32" stroke="#22303a" strokeWidth={4} />
        </g>
        <rect width={W} height={H} fill="url(#v292)" />
      </svg>
    </AbsoluteFill>
  );
};
