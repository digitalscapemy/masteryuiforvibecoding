import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Telegraf optik: menara semafor di puncak bukit meniru isyarat menara sebelumnya, senja, gaya poster perjalanan vintaj. */
const sm = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * c * (c * (6 * c - 15) + 10); };
/** Pose lengan (regulator, penunjuk kiri, penunjuk kanan); pose akhir = pose awal. */
const PO = [[0, 90, -90], [45, 0, 135], [90, -45, 45], [-45, 90, 0], [0, 90, -90]];
const pose = (t: number) => { const q = (((t % 1) + 1) % 1) * 4, i = Math.floor(q), k = sm((q - i) / 0.55); return PO[i].map((v, j) => v + (PO[i + 1][j] - v) * k); };
const TR = (() => { const r = mulberry32(12); return Array.from({length: 34}, () => ({x: r() * 1920, h: 60 + r() * 80, p: r()})); })();
const hill = (y: number, a: number, p: number, k: number) => { let d = `M0 ${H}`; for (let x = 0; x <= W; x += 40) d += `L${x} ${(y + a * Math.sin(x * k + p) + a * 0.4 * Math.sin(x * k * 2.3 + p * 2)).toFixed(1)}`; return `${d}V${H}Z`; };
const hy = (x: number, y: number, a: number, p: number, k: number) => y + a * Math.sin(x * k + p) + a * 0.4 * Math.sin(x * k * 2.3 + p * 2);
const Tower: React.FC<{t: number; dark: string; mid: string; lit: string; arm: string; det?: boolean}> = ({t, dark, mid, lit, arm, det}) => {
  const [g, l, r] = pose(t), slat = (n: number, w: number, h: number) => det ? Array.from({length: n}, (_, i) => <path key={i} d={`M${-w / 2 + 12 + (i * (w - 24)) / (n - 1)} ${-h / 2 + 5}v${h - 10}`} stroke="#5a2418" strokeWidth={5} />) : null;
  const ind = (x: number, a: number) => <g transform={`translate(${x} 0) rotate(${a})`}><rect x={-13} y={-13} width={150} height={26} rx={5} fill={arm} stroke={dark} strokeWidth={5} />{det && <path d="M20 -8v16M40 -8v16M60 -8v16M80 -8v16M100 -8v16" stroke="#5a2418" strokeWidth={5} />}<rect x={-62} y={-8} width={50} height={16} rx={8} fill={dark} /><circle cx={136} r={36} fill="#ffe08a" opacity={0.3} /><circle cx={136} r={15} fill="#fff0b4" /><circle r={11} fill={lit} /></g>;
  return <g>
    <path d="M-96 0L-76 -330H76L96 0Z" fill={mid} /><path d="M20 0L16 -330H76L96 0Z" fill={dark} opacity={0.55} />
    {det && Array.from({length: 9}, (_, i) => <path key={i} d={`M${-90 + i * 2} ${-22 - i * 35}H${90 - i * 2}${[0, 1, 2, 3].map((j) => `M${-62 + j * 40 + (i % 2) * 18} ${-22 - i * 35}v-34`).join('')}`} stroke={dark} strokeWidth={3} opacity={0.5} />)}
    <path d="M-28 0V-62A28 28 0 0 1 28 -62V0Z" fill={dark} /><rect x={-19} y={-222} width={38} height={62} rx={19} fill="#ffd877" /><path d="M0 -222v62M-19 -191h38" stroke={dark} strokeWidth={5} />
    <rect x={-98} y={-352} width={196} height={26} rx={4} fill={dark} /><path d="M-86 -352L-40 -424H40L86 -352Z" fill={lit} /><path d="M0 -424H40L86 -352H0Z" fill={dark} opacity={0.4} />
    <path d="M-9 -420V-690H9V-420Z" fill={dark} /><path d="M-4 -470L-60 -420M4 -470L60 -420" stroke={dark} strokeWidth={7} />{det && Array.from({length: 7}, (_, i) => <path key={i} d={`M-20 ${-450 - i * 32}h40`} stroke={dark} strokeWidth={6} />)}
    <g transform={`translate(0 -676) rotate(${g})`}><rect x={-190} y={-17} width={380} height={34} rx={6} fill={arm} stroke={dark} strokeWidth={6} />{slat(17, 380, 34)}{ind(-178, l)}{ind(178, r)}<circle r={24} fill={dark} /><circle r={11} fill="#ffd877" /></g>
  </g>;
};
export const Y481SemaphoreTower: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#f0a45c'}}>
      <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f6f86" /><stop offset="0.35" stopColor="#8fb8a4" /><stop offset="0.6" stopColor="#f6d79a" /><stop offset="0.85" stopColor="#f0955a" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#sk)" />
      {Array.from({length: 24}, (_, i) => { const a = (i / 24 + t / 24) * TAU, b = a + TAU / 48; return <path key={i} d={`M620 690L${620 + 1900 * Math.cos(a)} ${690 + 1900 * Math.sin(a)}L${620 + 1900 * Math.cos(b)} ${690 + 1900 * Math.sin(b)}Z`} fill="#fff2c4" opacity={0.13} />; })}
      <circle cx={620} cy={690} r={176 + 5 * wave(t, 1)} fill="#fbe3a4" opacity={0.45} /><circle cx={620} cy={690} r={128} fill="#fff3cf" />
      {[[300, 170, 1], [900, 110, 0.7], [1700, 210, 1.1], [1240, 330, 0.6]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 46 * wave(t, 1, i * 0.27)} ${y}) scale(${s})`}><path d="M-190 26Q-184 -16 -120 -12Q-96 -66 -30 -48Q20 -92 78 -44Q140 -46 150 -4Q196 -2 200 26Z" fill="#fdeec9" opacity={0.85} /><path d="M-190 26Q-60 6 200 26Z" fill="#e8a878" opacity={0.6} /></g>)}
      <path d={hill(740, 42, 0.6, 0.0052)} fill="#c98a6a" /><g transform={`translate(330 ${hy(330, 740, 42, 0.6, 0.0052) + 6}) scale(0.24)`}><Tower t={t + 0.16} dark="#8a5548" mid="#a86a55" lit="#94594a" arm="#8a4a3c" /></g>
      <path d={hill(820, 46, 2.4, 0.0046)} fill="#8f6a5c" /><g transform={`translate(800 ${hy(800, 820, 46, 2.4, 0.0046) + 6}) scale(0.42)`}><Tower t={t + 0.08} dark="#5a3a3a" mid="#7c5548" lit="#6e4238" arm="#a2452f" /></g>
      <path d={hill(905, 38, 4.1, 0.0041)} fill="#4f5a4c" />{TR.map((q, i) => { const y = hy(q.x, 905, 38, 4.1, 0.0041) + 14; return Math.abs(q.x - 1380) > 150 && <path key={i} d={`M${q.x - q.h * 0.26} ${y}L${q.x + 5 * wave(t, 2, q.p)} ${y - q.h}L${q.x + q.h * 0.26} ${y}Z`} fill={i % 2 ? '#34453d' : '#3f5146'} />; })}
      <g transform={`translate(1380 ${hy(1380, 905, 38, 4.1, 0.0041) + 14})`}><Tower t={t} dark="#2e2c34" mid="#c9a77c" lit="#a63d2c" arm="#d9542f" det /></g>
      <path d={hill(1010, 24, 1.2, 0.006)} fill="#24332f" />{Array.from({length: 97}, (_, i) => { const x = i * 20, y = hy(x, 1010, 24, 1.2, 0.006) + 6, h = 22 + ((i * 37) % 30), s = 8 * wave(t, 2, i * 0.045); return <path key={i} d={`M${x - 6} ${y}Q${x} ${y - h * 0.6} ${x + s} ${y - h}Q${x + 5} ${y - h * 0.5} ${x + 7} ${y}Z`} fill="#24332f" />; })}
      {[0, 1, 2, 3].map((i) => { const x = 1030 + i * 74 + 60 * wave(t, 1, 0.1 * i), y = 420 + (i % 2) * 44 + 26 * wave(t, 1, 0.3 + i * 0.12), w = 12 * wave(t, 6, i * 0.23); return <path key={i} d={`M${x - 24} ${y - w}Q${x - 10} ${y - 8} ${x} ${y}Q${x + 10} ${y - 8} ${x + 24} ${y - w}`} stroke="#3a3a44" strokeWidth={5} fill="none" strokeLinecap="round" />; })}
    </svg>
  );
};
