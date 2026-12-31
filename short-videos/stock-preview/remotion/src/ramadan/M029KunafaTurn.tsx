import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dulang kunafa rupa plastisin: dulang berayun putar, sepotong terangkat dan keju menegang. */
const CX = 1330, CY = 740, R = 470, K = 0.46; // pemampatan elips
const TK = 74; // tebal
const A0 = -0.02, DA = 0.62; // sudut potongan (menghadap depan)
const pt = (r: number, a: number, z = 0): [number, number] => [CX + Math.cos(a) * r, CY + Math.sin(a) * r * K - z];
const STR = (() => { const r = mulberry32(6); return Array.from({length: 620}, () => ({a: r() * TAU, d: Math.sqrt(r()) * 0.95, l: 0.05 + r() * 0.12, b: (r() - 0.5) * 1.8, c: r(), w: 4 + r() * 5})); })();
const PIS = (() => { const r = mulberry32(16); return Array.from({length: 130}, () => ({a: r() * TAU, d: 0.12 + Math.sqrt(r()) * 0.8, s: 5 + r() * 8, k: r()})); })();
const DAB = (() => { const r = mulberry32(26); return Array.from({length: 60}, () => ({x: r() * W, y: r() * H, w: 50 + r() * 130, a: r() * 180, o: 0.03 + r() * 0.05})); })();
const inCut = (a: number) => { const q = ((a - A0) % TAU + TAU) % TAU; return q < DA; };
const COL = ['#f08a24', '#d9660f', '#ffb04a', '#f59a30', '#b9500a'];
const arc = (r: number, a0: number, a1: number, z: number, n = 40) => Array.from({length: n + 1}, (_, i) => pt(r, a0 + (a1 - a0) * (i / n), z).map((v) => v.toFixed(1)).join(' '));

export const M029KunafaTurn: React.FC = () => {
  const t = useT();
  const rot = 0.24 * wave(t, 1) + 2.42; // putaran dulang (rad)
  const o = 0.5 - 0.5 * Math.cos(TAU * (t + 0.2)), up = 72 + 150 * o * o * (3 - 2 * o), out = 105 + 240 * o;
  const c0 = A0 + rot, c1 = A0 + DA + rot, mid = (c0 + c1) / 2, dx = Math.cos(mid) * out, dy = Math.sin(mid) * out * K - up;
  const tick = Math.floor(t * 100); const jit = (i: number) => Math.sin(i * 12.9 + (tick % 10) * 0.6283) * 0.9; // getar halus stop-motion, 10 langkah berulang
  const sIn = (a: number, d: number) => pt(d * R * 0.97, a + rot, TK);
  const piece = (cut: boolean) => <g>
    {STR.filter((s) => inCut(s.a) === cut && inCut(s.a + s.l) === cut).map((s, i) => { const p = sIn(s.a, s.d), q = sIn(s.a + s.l * (0.4 / Math.max(0.25, s.d)), Math.min(0.97, s.d + s.b * 0.05)), m = [(p[0] + q[0]) / 2 + jit(i) * 2, (p[1] + q[1]) / 2 - 7]; return <path key={i} d={`M${p[0].toFixed(1)} ${p[1].toFixed(1)}Q${m[0].toFixed(1)} ${m[1].toFixed(1)} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`} stroke={COL[Math.floor(s.c * 5)]} strokeWidth={s.w} fill="none" strokeLinecap="round" />; })}
    {PIS.filter((s) => inCut(s.a) === cut).map((s, i) => { const p = sIn(s.a, s.d); return <g key={i}><ellipse cx={p[0] + 2} cy={p[1] + 3} rx={s.s} ry={s.s * 0.62} fill="#7a3a06" opacity={0.5} /><ellipse cx={p[0]} cy={p[1] - 2} rx={s.s} ry={s.s * 0.66} fill={s.k > 0.5 ? '#8fbf3f' : '#6a9a2a'} /><ellipse cx={p[0] - s.s * 0.3} cy={p[1] - 4} rx={s.s * 0.34} ry={s.s * 0.2} fill="#d9f09a" /></g>; })}
  </g>;
  // potongan: baji 3D
  const cN = pt(R * 0.06, mid, 0), wedge = (z: number) => `M${pt(8, mid, z)}L${arc(R * 0.97, c0, c1, z, 14).join('L')}Z`;
  const side = (a: number) => { const p = pt(8, a, 0), q = pt(R * 0.97, a, 0); return {p, q}; };
  const face = (a: number, k: number) => { const {p, q} = side(a); return <g key={k}><path d={`M${p}L${q}L${q[0]} ${q[1] - TK}L${p[0]} ${p[1] - TK}Z`} fill="#fff3da" /><path d={`M${p[0]} ${p[1] - TK}L${q[0]} ${q[1] - TK}L${q[0]} ${q[1] - TK + 20}L${p[0]} ${p[1] - TK + 20}Z`} fill="#d9660f" /><path d={`M${p}L${q}L${q[0]} ${q[1] - 16}L${p[0]} ${p[1] - 16}Z`} fill="#e67d1c" /><path d={`M${p[0]} ${p[1] - 30}Q${(p[0] + q[0]) / 2} ${(p[1] + q[1]) / 2 - 40} ${q[0]} ${q[1] - 30}`} stroke="#fff" strokeWidth={7} fill="none" opacity={0.9} /></g>; };
  const frontSide = Math.sin(mid) > 0;
  return (
    <AbsoluteFill style={{background: '#3a2450'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.65" cy="0.4" r="0.85"><stop offset="0" stopColor="#7a4d8f" /><stop offset="0.6" stopColor="#4a2c64" /><stop offset="1" stopColor="#24143a" /></radialGradient>
          <linearGradient id="rim" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8f9ab5" /><stop offset="0.3" stopColor="#eef2fa" /><stop offset="0.65" stopColor="#a3adc6" /><stop offset="1" stopColor="#5a6486" /></linearGradient>
          <radialGradient id="kt" gradientUnits="userSpaceOnUse" cx={CX - 140} cy={CY - 170} r="620"><stop offset="0" stopColor="#fff0c0" stopOpacity="0.5" /><stop offset="0.5" stopColor="#ffb24a" stopOpacity="0" /><stop offset="1" stopColor="#5a1f02" stopOpacity="0.55" /></radialGradient>
          <radialGradient id="sd"><stop offset="0" stopColor="#120820" stopOpacity="0.75" /><stop offset="1" stopColor="#120820" stopOpacity="0" /></radialGradient>
          <linearGradient id="ch" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ecd8a8" /><stop offset="0.35" stopColor="#fffdf2" /><stop offset="1" stopColor="#e2c78c" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d="M0 700C600 680 1300 690 1920 700V1080H0Z" fill="#5d3a78" />
        {DAB.map((d, i) => <ellipse key={i} cx={d.x} cy={d.y} rx={d.w} ry={d.w * 0.4} transform={`rotate(${d.a} ${d.x} ${d.y})`} fill={i % 2 ? '#fff' : '#12061e'} opacity={d.o} />)}
        <ellipse cx={CX + 30} cy={CY + 92} rx={690} ry={290} fill="url(#sd)" />
        {/* dulang */}
        <ellipse cx={CX} cy={CY + 40} rx={R + 66} ry={(R + 66) * K} fill="#4a5474" /><path d={`M${CX - R - 66} ${CY - 6}V${CY + 40}A${R + 66} ${(R + 66) * K} 0 0 0 ${CX + R + 66} ${CY + 40}V${CY - 6}Z`} fill="url(#rim)" /><ellipse cx={CX} cy={CY - 6} rx={R + 66} ry={(R + 66) * K} fill="url(#rim)" /><ellipse cx={CX} cy={CY - 2} rx={R + 44} ry={(R + 44) * K} fill="#6d7898" /><ellipse cx={CX} cy={CY + 8} rx={R + 24} ry={(R + 24) * K} fill="#b8c1d8" />
        {Array.from({length: 40}, (_, i) => { const p = pt(R + 55, (i / 40) * TAU + rot, 6); return <ellipse key={i} cx={p[0]} cy={p[1]} rx={8} ry={5} fill={i % 2 ? '#fff' : '#58628a'} opacity={0.8} />; })}
        {/* ruang potongan */}
        <path d={`M${pt(8, mid, 0)}L${arc(R * 0.98, c0, c1, 0, 14).join('L')}Z`} fill="#8d97b4" />
        <path d={`M${pt(8, mid, TK)}L${pt(R * 0.97, c1, TK)}L${pt(R * 0.97, c1, 0)}L${pt(8, mid, 0)}Z`} fill="#fff0d2" /><path d={`M${pt(8, mid, 20)}L${pt(R * 0.97, c1, 20)}L${pt(R * 0.97, c1, 0)}L${pt(8, mid, 0)}Z`} fill="#e67d1c" /><path d={`M${pt(8, mid, TK)}L${pt(R * 0.97, c1, TK)}L${pt(R * 0.97, c1, TK - 18)}L${pt(8, mid, TK - 18)}Z`} fill="#c9560c" />
        {/* badan kunafa tanpa potongan */}
        <path d={`M${arc(R * 0.97, 0, c0, 0).join('L')}L${arc(R * 0.97, c0, 0, TK).join('L')}Z`} fill="#c9560c" />{c1 < Math.PI && <path d={`M${arc(R * 0.97, c1, Math.PI, 0, 10).join('L')}L${arc(R * 0.97, Math.PI, c1, TK, 10).join('L')}Z`} fill="#c9560c" />}{Array.from({length: 70}, (_, i) => { const a = (i / 70) * TAU + rot, p = pt(R * 0.97, a, 0); return Math.sin(a) > 0.02 && !inCut(a - rot) && <path key={i} d={`M${p[0]} ${p[1] - 6}q${8 + jit(i) * 3} ${-TK * 0.5} ${2} ${-TK + 8}`} stroke={COL[i % 5]} strokeWidth={11} strokeLinecap="round" fill="none" />; })}
        <path d={`M${arc(R * 0.97, c1, c0 + TAU, TK, 80).join('L')}L${pt(8, mid, TK)}Z`} fill="#e67d1c" />
        {piece(false)}
        <path d={`M${arc(R * 0.97, c1, c0 + TAU, TK, 80).join('L')}L${pt(8, mid, TK)}Z`} fill="url(#kt)" />
        {/* benang keju */}
        {Array.from({length: 11}, (_, i) => {
          const e = i % 2 ? c0 + 0.03 : c1 - 0.03, f = 0.16 + (i / 11) * 0.78, p = pt(R * f, e, 34), q = pt(R * f, e + (i % 2 ? 0.1 : -0.1), 30), x2 = q[0] + dx, y2 = q[1] + dy, w = (11 + (i % 3) * 7) * (1 - 0.6 * o), sag = (22 + (i % 4) * 16) * (0.4 + o) + 5 * wave(t, 3, i * 0.2), mx = (p[0] + x2) / 2, my = (p[1] + y2) / 2 + sag;
          return <g key={i}><path d={`M${p[0] - w * 2.1} ${p[1] + 6}Q${mx - w * 0.5} ${my} ${x2 - w * 1.9} ${y2}L${x2 + w * 1.9} ${y2}Q${mx + w * 0.6} ${my + 4} ${p[0] + w * 2.1} ${p[1] + 6}Z`} fill="url(#ch)" stroke="#d9b46c" strokeWidth={1.6} strokeOpacity={0.5} /></g>;
        })}
        {/* potongan terangkat */}
        <g transform={`translate(${dx} ${dy}) rotate(${-5 * o} ${cN[0]} ${cN[1]})`}>
          <path d={wedge(0)} fill="#b9500a" />
          {face(c1, 1)}{face(c0, 0)}
          {frontSide && <path d={`M${arc(R * 0.97, c0, c1, 0, 14).join('L')}L${arc(R * 0.97, c1, c0, TK, 14).join('L')}Z`} fill="#d9660f" />}
          {frontSide && Array.from({length: 12}, (_, i) => { const p = pt(R * 0.97, c0 + ((i + 0.5) / 12) * DA, 0); return <path key={i} d={`M${p[0]} ${p[1] - 5}q6 ${-TK * 0.5} 1 ${-TK + 8}`} stroke={COL[i % 5]} strokeWidth={11} strokeLinecap="round" fill="none" />; })}
          <path d={wedge(TK)} fill="#e67d1c" />{piece(true)}<path d={wedge(TK)} fill="url(#kt)" opacity={0.6} />
          {[0.25, 0.5, 0.78].map((f, i) => { const p = pt(R * 0.97, c0 + f * DA, 14), l = 16 + 26 * (0.5 + 0.5 * wave(t, 2, i * 0.33)); return frontSide && <path key={i} d={`M${p[0] - 12} ${p[1]}Q${p[0] - 8} ${p[1] + l} ${p[0]} ${p[1] + l + 10}Q${p[0] + 8} ${p[1] + l} ${p[0] + 12} ${p[1]}Z`} fill="#fffaea" />; })}
        </g>
        {/* jag sirap plastisin di kiri */}
        <g transform="translate(300 890) scale(0.85)"><ellipse cx={14} cy={104} rx={170} ry={36} fill="url(#sd)" /><path d="M-100 100C-140 20 -96 -40 -70 -90H66C92 -40 138 20 100 100C60 116 -60 116 -100 100Z" fill="#2fa39a" /><path d="M20 -90H66C92 -40 138 20 100 100C80 108 50 112 20 113C70 40 60 -20 20 -90Z" fill="#1d7a78" /><path d="M94 -34C170 -44 170 56 108 54" stroke="#1d7a78" strokeWidth={24} fill="none" strokeLinecap="round" /><path d="M-74 -84C-110 -100 -112 -120 -92 -124C-40 -112 40 -112 70 -124L68 -84Z" fill="#46c4b8" /><ellipse cx={-6} cy={-108} rx={62} ry={10} fill="#e89a24" /><path d="M-86 10C-90 40 -84 62 -74 80" stroke="#a5f0e4" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.7} />{[-52, 0, 48].map((x) => <circle key={x} cx={x} cy={30 + Math.abs(x) * 0.1} r={15} fill="#ffd35a" />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
