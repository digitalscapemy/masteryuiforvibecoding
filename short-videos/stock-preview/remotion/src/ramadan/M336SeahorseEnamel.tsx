import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kuda laut enamel cloisonne: sel warna berkilat dalam dawai emas, ekor memaut rumpai, sirip belakang bergetar. */
const G = 'url(#gold)';
type P = [number, number];
// tulang belakang: kepala di atas, ekor bergelung. u 0..1
const spine = (u: number, t: number): [number, number, number] => { const sw = wave(t, 1, -u * 0.25) * 12 * (1 - u); if (u < 0.62) { const q = u / 0.62; const w = q < 0.16 ? 50 + q * 60 : 60 + 58 * Math.sin(Math.PI * Math.min(1, (q - 0.1) / 0.92)) ** 1.2 - q * 18; return [1290 + 92 * Math.sin(q * 3.5 - 0.5) * (0.5 + q * 0.3) + sw, 330 + q * 420, w]; } const q = (u - 0.62) / 0.38, bx = 1290 + 92 * Math.sin(3) * 0.8, a = 0.42 + q * TAU * 1.32, R = 150 * (1 - q * 0.8); return [bx - 150 * Math.cos(0.42) * 1 + R * Math.cos(a) * 1 + 0, 750 - 150 * Math.sin(0.42) + R * Math.sin(a) + q * 26, 40 - 31 * q]; };
export const M336SeahorseEnamel: React.FC = () => {
  const t = useT(), r = mulberry32(7), M = 27, S = Array.from({length: M + 1}, (_, i) => spine(i / M, t)), nrm = S.map((s, i) => { const a = S[Math.max(0, i - 1)], b = S[Math.min(M, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l] as P; });
  const pt = (i: number, v: number): P => [S[i][0] + nrm[i][0] * S[i][2] * v, S[i][1] + nrm[i][1] * S[i][2] * v], j = (p: P[]) => `M${p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L')}Z`;
  const cell = (d: string, f: string, k: string | number, w = 6) => <g key={k}><path d={d} fill={f} /><path d={d} fill="url(#gloss)" opacity={0.6} /><path d={d} fill="none" stroke={G} strokeWidth={w} strokeLinejoin="round" /></g>;
  const hue = (i: number, v: number) => { const e = 0.5 + 0.5 * wave(t, 1, -i / 22 + v * 0.1); const a = [255, 128, 44], b = [255, 196, 70], c = [226, 62, 70], q = v === 0 ? b : v > 0 ? a : c; return `rgb(${q.map((z) => Math.round(Math.min(255, z * (0.86 + 0.2 * e)))).join(',')})`; };
  const kelp = (x: number, h: number, ph: number, c: string, d: string, k: number, s = 1) => { const q = (u: number): P => [x + wave(t, 1, ph - u * 0.3) * 40 * u + 22 * Math.sin(u * 7 + ph * 6), 1090 - h * u]; return <g key={k}><path d={`M${Array.from({length: 25}, (_, i) => q(i / 24).join(' ')).join('L')}`} stroke={G} strokeWidth={16 * s} fill="none" strokeLinecap="round" />{Array.from({length: 13}, (_, i) => { const u = 0.08 + i * 0.072, [X, Y] = q(u), z = i % 2 ? 1 : -1; return <g key={i} transform={`translate(${X} ${Y}) rotate(${z * 52 + wave(t, 1, ph + u) * 9}) scale(${s * (1.1 - u * 0.5)})`}>{cell('M0 0C-34 -28 -36 -92 0 -136C36 -92 34 -28 0 0Z', i % 3 ? c : d, i, 5)}<path d="M0 -6V-108" stroke={G} strokeWidth={4} /></g>; })}</g>; };
  const hx = S[0][0], hy = S[0][1], nod = wave(t, 1, 0.15) * 4;
  return (
    <AbsoluteFill style={{background: '#06403f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="gold" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="420" y2="520" spreadMethod="reflect"><stop offset="0" stopColor="#8a5a1c" /><stop offset="0.45" stopColor="#e8b64c" /><stop offset="0.6" stopColor="#fff0b8" /><stop offset="1" stopColor="#c08a2c" /></linearGradient><linearGradient id="gloss" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.8" /><stop offset="0.38" stopColor="#fff" stopOpacity="0.04" /><stop offset="1" stopColor="#041c2c" stopOpacity="0.5" /></linearGradient><radialGradient id="bg" cx="0.6" cy="0.4" r="0.85"><stop offset="0" stopColor="#1fa08c" /><stop offset="0.55" stopColor="#0b6a68" /><stop offset="1" stopColor="#043436" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* lantai enamel: awan ruyi dawai */}
        {Array.from({length: 60}, (_, i) => { const x = (i % 12) * 172 + (Math.floor(i / 12) % 2) * 86, y = 60 + Math.floor(i / 12) * 196, o = 0.2 + 0.14 * wave(t, 1, x / 1900 + y / 1400); return <g key={i} transform={`translate(${x} ${y})`} fill="none" stroke={G} strokeWidth={3.4} opacity={o}><path d="M-46 14C-60 -10 -30 -26 -16 -8C-14 -34 22 -34 22 -8C38 -24 64 -6 46 14C24 30 -24 30 -46 14ZM-30 6a9 9 0 1 1 10 8M4 -2a9 9 0 1 1 10 8" /></g>; })}
        <g transform="translate(400 300)"><g>{cell('M46 -108A118 118 0 1 0 108 48A95 95 0 1 1 46 -108Z', '#ffd76a', 'm', 9)}</g>{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={-86 + Math.abs(i - 2) * 16 + 0} cy={-52 + i * 28} r={7} fill="#e23e46" stroke={G} strokeWidth={4} />)}</g>
        {kelp(1660, 860, 0.1, '#1f8a5a', '#6cc46a', 1, 1.2)}{kelp(1800, 620, 0.5, '#2f6fc0', '#5fc0d8', 2, 1)}{kelp(980, 420, 0.3, '#2f6fc0', '#5fc0d8', 3, 0.8)}{kelp(860, 280, 0.7, '#1f8a5a', '#6cc46a', 4, 0.8)}
        {/* sirip belakang bergetar */}
        {Array.from({length: 7}, (_, i) => { const a = pt(6 + i, 1), b = pt(7 + i, 1), n = nrm[6 + i], L = 128 * Math.sin(Math.PI * (0.18 + i * 0.105)) , f = wave(t, 16, -i * 0.12) * 13, f2 = wave(t, 16, -(i + 1) * 0.12) * 13, L2 = 128 * Math.sin(Math.PI * (0.18 + (i + 1) * 0.105)), n2 = nrm[7 + i]; return cell(j([a, [a[0] + n[0] * L, a[1] + n[1] * L + f], [b[0] + n2[0] * L2, b[1] + n2[1] * L2 + f2], b]), i % 2 ? '#38b0c8' : '#7fe0d0', `f${i}`, 5); })}
        {/* rumpai pautan di depan ekor bawah */}
        {/* badan: cincin 3 sel */}
        <path d={j([...S.map((_, i) => pt(i, 1.12)), ...S.map((_, i) => pt(M - i, -1.12))])} fill="#043436" opacity={0.4} transform="translate(12 18)" />
        {Array.from({length: M}, (_, q) => M - 1 - q).map((i) => { const vs = i > 20 ? [-1, 1] : [-1, -0.34, 0.34, 1]; return vs.slice(0, -1).map((v, k) => cell(j([pt(i, v), pt(i + 1, v), pt(i + 1, vs[k + 1]), pt(i, vs[k + 1])]), vs.length === 2 ? hue(i, i % 2) : hue(i, k - 1), `b${i}${k}`, 5)); })}
        {Array.from({length: 17}, (_, i) => { const p = pt(i + 2, 1), n = nrm[i + 2]; return i > 4 && i < 12 ? null : <path key={i} d={`M${p[0] - n[1] * 14} ${p[1] + n[0] * 14}L${p[0] + n[0] * 24} ${p[1] + n[1] * 24}L${p[0] + n[1] * 14} ${p[1] - n[0] * 14}Z`} fill="#ffd76a" stroke={G} strokeWidth={4} strokeLinejoin="round" />; })}
        {Array.from({length: 9}, (_, i) => { const p = pt(4 + i, 0), o = 0.5 + 0.5 * wave(t, 2, -i * 0.11); return <g key={i} transform={`translate(${p[0]} ${p[1] + 9})`}><circle r={11} fill="#12808a" stroke={G} strokeWidth={4} /><circle r={5} fill="#d8fff0" opacity={o} /></g>; })}
        {/* kepala menghadap kiri */}
        <g transform={`translate(${hx} ${hy}) rotate(${nod})`}>
          {[-34, -10, 14, 38].map((a, i) => <g key={i} transform={`translate(${16 + i * 9} ${-78 + i * 6}) rotate(${a + wave(t, 2, i * 0.1) * 5})`}>{cell('M-15 8C-22 -26 -10 -56 0 -76C10 -56 22 -26 15 8Z', i % 2 ? '#e23e46' : '#ffc046', i, 5)}<circle cy={-80} r={8} fill="#ffe9a0" stroke={G} strokeWidth={3.4} /></g>)}
          {cell('M-52 -2C-110 6 -170 14 -216 22C-240 22 -244 50 -222 58C-170 60 -110 62 -46 56Z', '#ff9a3a', 's')}<path d="M-120 9V60M-168 16V60" stroke={G} strokeWidth={5} />{cell('M-222 18C-244 16 -254 34 -248 50C-242 64 -226 64 -216 60Z', '#e23e46', 'mo', 5)}
          {cell('M-66 -2C-62 -62 -10 -96 46 -84C96 -70 108 -14 88 34C66 74 10 92 -34 70C-62 54 -70 28 -66 -2Z', '#ffb43e', 'h')}{cell('M36 -20C66 -14 80 14 70 46C50 66 24 66 10 50C26 30 34 6 36 -20Z', '#e23e46', 'ch', 5)}{[0, 1, 2].map((i) => <path key={i} d={`M${34 + i * 12} ${4 + i * 5}Q${38 + i * 10} 26 ${24 + i * 12} 46`} stroke={G} strokeWidth={4} fill="none" />)}
          <circle cx={-14} cy={-16} r={29} fill="#fff6dc" stroke={G} strokeWidth={6} /><circle cx={-14 + wave(t, 1, 0.3) * 6} cy={-15} r={15} fill="#0a3440" /><circle cx={-20 + wave(t, 1, 0.3) * 6} cy={-21} r={5.4} fill="#fff" />
          <g transform={`translate(66 58) rotate(${wave(t, 16) * 16 + 30})`}>{cell('M0 0C30 -30 70 -26 84 0C70 26 30 30 0 0Z', '#7fe0d0', 'pf', 5)}<path d="M8 0H72" stroke={G} strokeWidth={3.4} /></g>
        </g>
        {/* rumpai hadapan yang dipaut */}
        {kelp(1168, 520, 0.2, '#6cc46a', '#1f8a5a', 5, 1)}{kelp(1880, 380, 0.8, '#6cc46a', '#1f8a5a', 6, 1.1)}{kelp(60, 460, 0.6, '#1f8a5a', '#6cc46a', 7, 1.1)}{kelp(210, 300, 0.9, '#2f6fc0', '#5fc0d8', 8, 0.9)}
        {/* gelembung enamel */}
        {Array.from({length: 22}, (_, i) => { const u = (r() + t * (1 + (i % 2))) % 1, x = (i % 3 ? 1010 : 1560) + (r() - 0.5) * 260 + wave(u, 2, r()) * 20, y = 1040 - u * 1080, R = (6 + r() * 18) * Math.min(1, Math.sin(u * Math.PI) * 4); return <g key={i}><circle cx={x} cy={y} r={R} fill="#bff5ea" fillOpacity={0.35} stroke={G} strokeWidth={3.6} /><circle cx={x - R * 0.3} cy={y - R * 0.34} r={R * 0.24} fill="#fff" /></g>; })}
        <rect x={16} y={16} width={W - 32} height={H - 32} fill="none" stroke={G} strokeWidth={14} />
      </svg>
    </AbsoluteFill>
  );
};
