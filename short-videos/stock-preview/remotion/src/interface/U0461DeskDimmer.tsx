// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const mx = (a: number, b: number, k: number) => a + (b - a) * k;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
/** Cerah (k > 0) atau gelapkan (k < 0) warna. */
const sh = (c: string, k: number) => col(c, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const pts = (p: number[][], z = true) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (z ? 'Z' : '');
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;
/** Unjuran isometrik: x ke kanan-bawah, y ke kiri-bawah, z ke atas. m = matriks satah (x: muka kiri, y: muka kanan, t: atas). */
const mkIso = (ox: number, oy: number, s = 1) => {
  const a = 0.866 * s, b = 0.5 * s, p = (x: number, y: number, z = 0) => [ox + (x - y) * a, oy + (x + y) * b - z * s];
  const m = (k: string, x: number, y: number, z = 0) => `matrix(${(k === 'y' ? [a, -b, 0, s] : k === 'x' ? [a, b, 0, s] : [a, b, -a, b]).join()},${p(x, y, z).join()})`;
  const Box: any = ({x = 0, y = 0, z = 0, w, d, h, c, t, l, r, st, sw = 1.5, o}: any) => <g opacity={o} stroke={st} strokeWidth={st ? sw : 0} strokeLinejoin="round">
    <path d={pts([p(x, y + d, z), p(x + w, y + d, z), p(x + w, y + d, z + h), p(x, y + d, z + h)])} fill={l ?? sh(c, -0.16)} />
    <path d={pts([p(x + w, y + d, z), p(x + w, y, z), p(x + w, y, z + h), p(x + w, y + d, z + h)])} fill={r ?? sh(c, -0.36)} />
    <path d={pts([p(x, y, z + h), p(x + w, y, z + h), p(x + w, y + d, z + h), p(x, y + d, z + h)])} fill={t ?? sh(c, 0.12)} /></g>;
  return {p, m, Box};
};

/** meja kerja bertukar siang ke malam | tingkap gelap, lampu dan monitor bertukar | bilik kerja | isometrik | isometrik | pic, nila | sudut */
export const U0461DeskDimmer: React.FC = () => {
  const t = useT();
  const k = ss(0.1, 0.36, t) - ss(0.62, 0.88, t), I = mkIso(1130, 380, 1.05), {p, m, Box} = I, q = (a, b) => col(a, b, k), F = [[0, 0], [520, 0], [520, 480], [0, 480]];
  return (
    <AbsoluteFill style={{background: '#ffd9c7'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="lg" c="#ffd88a,#ffd88a66,#ffd88a00" /></defs>
        <rect width={W} height={H} fill={q('#ffe2d2', '#1b1a42')} /><circle cx={1130} cy={560} r={520} fill={q('#fff1e7', '#25235a')} />
        <path d={pts(F.map(([x, y]) => p(x, y)))} fill={q('#f0b48e', '#3c3478')} />{A(6, (i) => <path key={i} d={pts([p(i * 87 + 43, 0), p(i * 87 + 43, 480)], false)} stroke={q('#dd9a72', '#2c2660')} strokeWidth={4} />)}
        <path d={pts([p(0, 0), p(520, 0), p(520, 0, 380), p(0, 0, 380)])} fill={q('#fff3ea', '#332f73')} /><path d={pts([p(0, 0), p(0, 480), p(0, 480, 380), p(0, 0, 380)])} fill={q('#ffdfcd', '#28255f')} /><path d={pts([p(0, 480), p(520, 480), p(520, 480, -20), p(0, 480, -20)])} fill={q('#d98f66', '#221e50')} /><path d={pts([p(520, 0), p(520, 480), p(520, 480, -20), p(520, 0, -20)])} fill={q('#c27a53', '#1a173f')} />
        <g transform={m('y', 0, 400, 320)}><rect width={250} height={180} fill={q('#8fd6ff', '#120f38')} stroke={q('#fff', '#5750a8')} strokeWidth={14} /><circle cx={190} cy={mx(56, 260, k)} r={28} fill="#ffe17a" opacity={1 - k} /><circle cx={70} cy={mx(-60, 60, k)} r={24} fill="#f3f0ff" opacity={k} />{A(9, (i) => <circle key={i} cx={20 + (i * 47) % 215} cy={22 + (i * 31) % 110} r={3} fill="#fff" opacity={k * (0.6 + 0.4 * wave(t, 3, i / 9))} />)}<path d="M7 173V140L70 100L120 140L180 90L243 140V173Z" fill={q('#7cc67f', '#2b2766')} /><path d="M125 0V180" stroke={q('#fff', '#5750a8')} strokeWidth={9} /></g>
        <Box x={120} y={60} w={18} d={18} h={130} c={q('#a5683f', '#4a3a7c').startsWith('rgb') ? '#a5683f' : '#a5683f'} /><Box x={440} y={60} w={18} d={18} h={130} c="#8a5433" /><Box x={440} y={220} w={18} d={18} h={130} c="#8a5433" /><Box x={120} y={220} w={18} d={18} h={130} c="#8a5433" />
        <Box x={100} y={40} w={380} d={220} z={130} h={16} c="#c98457" t={q('#e8a878', '#6a569c')} l={q('#c98457', '#4a3c7c')} r={q('#a86a42', '#382d64')} />
        <ellipse cx={p(180, 160, 146)[0]} cy={p(180, 160, 146)[1]} rx={230} ry={130} fill="url(#lg)" opacity={0.75 * k} />
        <Box x={250} y={80} w={90} d={50} z={146} h={6} c="#b9bfd0" /><Box x={286} y={94} w={16} d={12} z={152} h={34} c="#b9bfd0" /><Box x={190} y={90} w={210} d={14} z={180} h={134} c="#3a4060" />
        <g transform={m('x', 190, 104, 314)}><rect x={7} y={7} width={196} height={120} fill={q('#ffffff', '#16152f')} /><rect x={7} y={7} width={44} height={120} fill={q('#e6e9f5', '#0e0d22')} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={29} cy={26 + i * 22} r={6} fill={i ? q('#b6bddb', '#4a4690') : '#ff7a59'} />)}<rect x={62} y={18} width={90} height={10} rx={5} fill={q('#2f3556', '#e7e5ff')} />{A(7, (i) => <rect key={i} x={64 + i * 18} y={112 - 20 - 26 * (0.5 + 0.5 * wave(t, 2, i * 0.15))} width={11} height={20 + 26 * (0.5 + 0.5 * wave(t, 2, i * 0.15))} fill={i % 3 === 1 ? '#ff7a59' : q('#8fa0ea', '#7a74e0')} />)}</g>
        <Box x={200} y={170} w={170} d={56} z={146} h={6} c="#e9ecf7" t={q('#ffffff', '#7a74b8')} />{A(18, (i) => <path key={i} d={pts([[0, 0], [14, 0], [14, 11], [0, 11]].map(([a, b]) => p(206 + (i % 9) * 18 + a, 178 + Math.floor(i / 9) * 20 + b, 152)))} fill={q('#c3cae6', '#4a4690')} />)}
        <Box x={400} y={170} w={34} d={34} z={146} h={40} c="#ff7a59" />{[0, 1].map((i) => <path key={i} d={'M' + A(9, (j) => `${p(417, 187, 192)[0] - 8 + i * 16 + 6 * Math.sin(j * 0.8 - TAU * t * 3 + i)} ${p(417, 187, 192)[1] - j * 8}`).join('L')} stroke="#fff" strokeWidth={5} fill="none" opacity={0.5} strokeLinecap="round" />)}
        <Box x={126} y={110} w={44} d={44} z={146} h={8} c="#3a4060" /><path d={`M${p(148, 132, 154).join(' ')}L${p(120, 132, 250).join(' ')}L${p(176, 150, 300).join(' ')}`} stroke={q('#3a4060', '#8f8ad6')} strokeWidth={10} fill="none" strokeLinejoin="round" /><g transform={`translate(${p(180, 152, 296).join(' ')})`}><path d="M-10 6L-46 118H60L26 6Z" fill="#ffe7a8" opacity={0.3 * k} /><path d="M-20 -16L26 -6L34 26L-34 14Z" fill="#ff7a59" /><ellipse cx={0} cy={20} rx={30} ry={9} fill={q('#d8b9a6', '#fff3c4')} transform="rotate(10)" /></g>
      </svg>
    </AbsoluteFill>
  );
};
