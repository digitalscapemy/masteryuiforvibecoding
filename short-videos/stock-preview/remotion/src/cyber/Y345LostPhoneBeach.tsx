import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air dari atas: telefon separuh tertimbus pasir, cincin pengesan berdenyut, ombak datang dan surut. */
const blob = (s: number, x: number, y: number, rx: number, ry: number, j = 0.12, n = 18) => { const r = mulberry32(s), p = Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, k = 1 + (r() - 0.5) * 2 * j; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }); return p.map((q, i) => { const m = p[(i + 1) % n], c = `${((q[0] + m[0]) / 2).toFixed(1)} ${((q[1] + m[1]) / 2).toFixed(1)}`; return i ? `Q${q[0].toFixed(1)} ${q[1].toFixed(1)} ${c}` : `M${((p[n - 1][0] + q[0]) / 2).toFixed(1)} ${((p[n - 1][1] + q[1]) / 2).toFixed(1)}Q${q[0].toFixed(1)} ${q[1].toFixed(1)} ${c}`; }).join('') + 'Z'; };
const SAND = (() => { const r = mulberry32(3); return Array.from({length: 34}, (_, i) => ({d: blob(i + 10, 500 + r() * 1500, r() * H, 130 + r() * 250, 70 + r() * 150, 0.2), c: ['#f3d3a0', '#ffe9c4', '#eabf86', '#f7dcb0'][i % 4]})); })();
const GR = (() => { const r = mulberry32(9); return Array.from({length: 420}, () => `M${(560 + r() * 1360).toFixed(0)} ${(r() * H).toFixed(0)}h${(2 + r() * 3).toFixed(1)}`).join(''); })();
const SEA = (() => { const r = mulberry32(15); return Array.from({length: 26}, (_, i) => ({d: blob(i + 60, r() * 560 - 100, r() * H, 110 + r() * 200, 50 + r() * 110, 0.22), c: ['#2f9fb0', '#57c2c4', '#1c7f98', '#7fd6cf'][i % 4], p: r()})); })();
const PRINT = Array.from({length: 7}, (_, i) => ({x: 1470 + i * 62 + (i % 2) * 30, y: 150 + i * 44 + (i % 2) * 46, a: 122}));

export const Y345LostPhoneBeach: React.FC = () => {
  const t = useT(), tide = wave(t, 1), shore = (off: number, amp: number) => Array.from({length: 28}, (_, i) => { const y = -20 + i * 42; return [560 + off + tide * amp + 46 * Math.sin(y / 160 + 0.4) + 20 * Math.sin(y / 74 + TAU * t) + 9 * Math.sin(y / 31 - TAU * 2 * t), y]; });
  const P = (off: number, amp: number) => `M-60 -20L${shore(off, amp).map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')}L-60 1140Z`, line = (off: number, amp: number) => `M${shore(off, amp).map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')}`;
  const X = 1130, Y = 580;
  return (
    <AbsoluteFill style={{background: '#f6dcae'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s" x1="0" y1="0" x2="1" y2="0"><stop offset="0.25" stopColor="#e6bd84" /><stop offset="0.5" stopColor="#f5d8a8" /><stop offset="1" stopColor="#fbe8c8" /></linearGradient><linearGradient id="w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1f86a0" /><stop offset="0.7" stopColor="#4fbcc2" /><stop offset="1" stopColor="#a5e3d8" /></linearGradient><linearGradient id="sc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff9a7a" /><stop offset="1" stopColor="#e05268" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#s)" />{SAND.map((q, i) => <path key={i} d={q.d} fill={q.c} opacity={0.35} />)}<path d={GR} stroke="#b07f48" strokeWidth={3} strokeLinecap="round" opacity={0.35} />
        {/* riak pasir */}
        {Array.from({length: 7}, (_, i) => <path key={i} d={`M${1240 + i * 20} ${880 + i * 28}C${1400 + i * 14} ${850 + i * 30} ${1560} ${920 + i * 24} 1760 ${880 + i * 28}`} stroke="#c9975a" strokeWidth={5} fill="none" opacity={0.28} strokeLinecap="round" />)}
        {PRINT.map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.a}) scale(0.8)`} opacity={0.45}>{[[-16, -20], [0, -27], [16, -20]].map(([a, b]) => <path key={a} d={`M0 12L${a} ${b}`} stroke="#a87440" strokeWidth={8} strokeLinecap="round" />)}</g>)}
        {/* pasir basah + laut */}
        <path d={P(110, 40)} fill="#c98f55" opacity={0.3} /><path d={P(62, 62)} fill="#c08a58" opacity={0.28} /><path d={P(0, 86)} fill="url(#w)" opacity={0.92} />
        <clipPath id="sea"><path d={P(0, 86)} /></clipPath><g clipPath="url(#sea)">{SEA.map((q, i) => <path key={i} d={q.d} fill={q.c} opacity={0.3} transform={`translate(${30 * tide + 12 * wave(t, 1, q.p)} ${12 * wave(t, 1, q.p + 0.25)})`} />)}{[-90, -210, -350].map((o, i) => <path key={o} d={line(o + 22 * wave(t, 1, i * 0.2), 86)} stroke="#e9fffa" strokeWidth={9 - i * 2} fill="none" strokeDasharray={`${90 - i * 18} ${40 + i * 30} 20 34`} strokeLinecap="round" opacity={0.65 - i * 0.14} />)}</g>
        <path d={line(-14, 86)} stroke="#fff" strokeWidth={34} fill="none" opacity={0.5} strokeLinejoin="round" /><path d={line(0, 86)} stroke="#fffdf6" strokeWidth={15} fill="none" strokeLinejoin="round" /><path d={line(26, 80)} stroke="#fff" strokeWidth={6} fill="none" opacity={0.6} strokeDasharray="5 21" strokeLinecap="round" />
        {/* cincin pengesan */}
        {Array.from({length: 5}, (_, i) => { const k = (t * 3 + i / 5) % 1, r = 150 + k * 400; return <g key={i} opacity={Math.sin(Math.PI * k)}><ellipse cx={X} cy={Y} rx={r} ry={r * 0.94} fill="#e8604f" opacity={0.07} /><path d={blob(700 + i, X, Y, r, r * 0.94, 0.012, 40)} fill="none" stroke="#e8604f" strokeWidth={14 - k * 8} opacity={0.62} /></g>; })}
        {/* telefon */}
        <g transform={`translate(${X} ${Y}) rotate(24)`}>
          <path d={blob(301, 14, 20, 158, 250, 0.05)} fill="#8a5a2e" opacity={0.35} />
          {[0, 1, 2].map((k) => <rect key={k} x={-104 + k} y={-206 + k} width={208} height={412} rx={34} fill="#2f4358" opacity={0.7} />)}<rect x={-88} y={-188} width={176} height={376} rx={20} fill="url(#sc)" /><path d="M-88 -168Q-88 -188 -68 -188H40L-88 90Z" fill="#fff" opacity={0.2} /><rect x={-26} y={-180} width={52} height={12} rx={6} fill="#2f4358" />
          <g transform={`rotate(-24) translate(0 ${-34 - 12 * Math.abs(wave(t, 3))})`}><path d="M0 56C-16 22 -46 6 -46 -30A46 46 0 0 1 46 -30C46 6 16 22 0 56Z" fill="#fffaf0" /><circle cy={-28} r={18} fill="#e05268" /></g>
          {/* pasir menimbus */}
          <path d={`M-150 ${128}C-110 ${92 + 4 * tide} -60 130 -10 104S70 70 104 96S150 110 158 150L150 260Q0 320 -160 250Z`} fill="#f3d3a0" /><path d={`M-150 128C-110 ${92 + 4 * tide} -60 130 -10 104S70 70 104 96S150 110 158 150`} stroke="#fff2d6" strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M-130 170C-60 150 0 180 60 150M-120 214C-40 200 30 226 110 196" stroke="#c9975a" strokeWidth={5} fill="none" opacity={0.5} strokeLinecap="round" /><path d={blob(320, 96, -190, 44, 30, 0.2)} fill="#f3d3a0" />
        </g>
        {/* cengkerang, bintang laut, daun */}
        <g transform="translate(860 230) rotate(-20)"><path d="M0 40C-60 30 -70 -30 -44 -56Q0 -90 44 -56C70 -30 60 30 0 40Z" fill="#fbe3d6" stroke="#d98e76" strokeWidth={4} />{[-40, -20, 0, 20, 40].map((a) => <path key={a} d={`M0 38Q${a * 0.8} -10 ${a} ${-66 + Math.abs(a) * 0.4}`} stroke="#d98e76" strokeWidth={4} fill="none" opacity={0.7} />)}</g>
        <g transform={`translate(880 900) rotate(${14 + 2 * wave(t, 1)})`}>{[0, 1].map((k) => <path key={k} d={'M' + Array.from({length: 10}, (_, i) => { const a = (i / 10) * TAU - 1.57, r = i % 2 ? 30 : 84 - k * 3; return `${Math.cos(a) * r} ${Math.sin(a) * r}`; }).join('L') + 'Z'} fill="#ee8a5a" stroke="#ee8a5a" strokeWidth={20} strokeLinejoin="round" opacity={0.6} />)}{[0, 72, 144, 216, 288].map((a) => <g key={a} transform={`rotate(${a})`}>{[20, 38, 56, 72].map((q) => <circle key={q} cy={-q} r={4} fill="#fff0d8" />)}</g>)}</g>
        <g transform="translate(1900 1080)">{[-34, -52, -70, -88].map((a, i) => <g key={a} transform={`rotate(${a + 2.4 * wave(t, 2, i * 0.15)})`}><path d="M0 0C-26 -200 -14 -380 0 -520C14 -380 26 -200 0 0Z" fill="#3f8f6a" opacity={0.7} />{Array.from({length: 13}, (_, k) => <path key={k} d={`M0 ${-90 - k * 32}Q-40 ${-120 - k * 32} -64 ${-86 - k * 30}M0 ${-90 - k * 32}Q40 ${-120 - k * 32} 64 ${-86 - k * 30}`} stroke={k % 2 ? '#2f7a5a' : '#5fae80'} strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.7} />)}</g>)}</g>
      </svg>
    </AbsoluteFill>
  );
};
