import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kertas berlapis: corong pembesar suara azan di puncak tiang; gelombang bunyi sebagai lapisan kertas berkembang merentas langit senja. */
const R = mulberry32(5), PX = 640, PY = 420;
const LC = ['#fbd9a0', '#f9bd7c', '#f39a68', '#e2745f', '#bf5468', '#8a3f70', '#5b3270', '#3b2763'];
const wob = (r: number, s: number) => { const n = 72; return Array.from({length: n + 1}, (_, i) => { const a = (i * TAU) / n, q = r * (1 + 0.018 * Math.sin(a * 6 + s) + 0.012 * Math.sin(a * 10 - s)); return `${i ? 'L' : 'M'}${(PX + Math.cos(a) * q).toFixed(1)} ${(PY + Math.sin(a) * q * 0.94).toFixed(1)}`; }).join('') + 'Z'; };
const Sh: React.FC<{d: string; c: string; y?: number; o?: number}> = ({d, c, y = 9, o = 0.36}) => <g><path d={d} fill="#1c0b2a" opacity={o * 0.5} transform={`translate(${y * 0.5} ${y})`} /><path d={d} fill="#1c0b2a" opacity={o * 0.6} transform={`translate(${y * 0.25} ${y * 0.5})`} /><path d={d} fill={c} /><path d={d} fill="none" stroke="#fff" strokeWidth={2} opacity={0.3} /></g>;
const CITY = (seed: number, base: number, amp: number) => { const r = mulberry32(seed); let x = -20, d = `M-20 ${H + 20}V${base}`; while (x < W + 20) { const w = 60 + r() * 90, h = base - r() * amp, k = r(); d += `L${x} ${h}`; d += k > 0.72 ? `C${x - 4} ${h - 44} ${x + w / 2 - 6} ${h - 50} ${x + w / 2} ${h - 74}C${x + w / 2 + 6} ${h - 50} ${x + w + 4} ${h - 44} ${x + w} ${h}` : `H${x + w}`; x += w; } return d + `V${H + 20}Z`; };
const C1 = CITY(4, 880, 90), C2 = CITY(9, 960, 80);
const WIN = Array.from({length: 46}, () => ({x: R() * W, y: 985 + R() * 80, p: R()}));
const Horn: React.FC<{s: number}> = ({s}) => { const v = 1 + 0.045 * s; return <g><Sh c="#4b5a72" y={6} d="M-10 -34H50V34H-10Z" /><Sh c="#7d8fa8" y={7} d={`M46 -24L190 ${-104 * v}V${104 * v}L46 24Z`} /><Sh c="#e9edf2" y={7} d={`M184 ${-116 * v}C214 ${-110 * v} 214 ${110 * v} 184 ${116 * v}C164 ${110 * v} 164 ${-110 * v} 184 ${-116 * v}Z`} /><path d={`M185 ${-94 * v}C204 ${-88 * v} 204 ${88 * v} 185 ${94 * v}C172 ${88 * v} 172 ${-88 * v} 185 ${-94 * v}Z`} fill="#3a4358" /><Sh c="#f2a541" y={4} d={`M170 -30C204 -24 204 24 170 30Z`} /></g>; };
export const M450AdhanSpeaker: React.FC = () => {
  const t = useT(), N = 8, k = t * 8, beat = wave(t, 8);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill={LC[7]} />
        {/* lapisan gelombang: jejari membesar, warna ikut indeks (satu gelung = 8 langkah) */}
        {Array.from({length: 14}, (_, i) => { const idx = 13 - i, r = 40 + (idx + (k % 1)) * 128, ci = ((idx - Math.floor(k)) % N + N) % N, tri = ci < 4 ? ci : 7 - ci; const col = LC[Math.min(7, tri * 2 + (ci < 4 ? 0 : 1))]; return <Sh key={ci + '-' + idx} d={wob(r, TAU * t + ci)} c={col} y={12} />; })}
        {/* awan kertas */}
        {[[1330, 170, 1, 0], [1640, 330, 0.72, 0.4], [170, 180, 0.6, 0.7]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + 24 * wave(t, 1, p)} ${y}) scale(${s})`}><Sh c="#fff1dc" d="M-150 40C-186 0 -130 -44 -92 -26C-76 -84 20 -88 38 -36C80 -66 152 -34 132 8C166 14 166 40 136 40Z" /></g>)}
        <Sh d={C1} c="#4a2a63" y={-8} o={0.25} /><Sh d={C2} c="#2a1846" y={-10} o={0.3} />
        {WIN.map((w, i) => <path key={i} d={`M${w.x - 7} ${w.y + 12}V${w.y - 4}Q${w.x} ${w.y - 16} ${w.x + 7} ${w.y - 4}V${w.y + 12}Z`} fill="#ffcf78" opacity={0.65 + 0.3 * wave(t, 2, w.p)} />)}
        {/* menara: puncak dan balkoni */}
        <Sh c="#f3e2c6" d={`M${PX - 70} 1100L${PX - 58} 700H${PX + 58}L${PX + 70} 1100Z`} /><Sh c="#d9bf98" y={5} d={`M${PX - 20} 1100V850C${PX - 20} 820 ${PX - 6} 812 ${PX} 794C${PX + 6} 812 ${PX + 20} 820 ${PX + 20} 850V1100Z`} />
        <Sh c="#c9843f" d={`M${PX - 116} 700H${PX + 116}L${PX + 84} 748H${PX - 84}Z`} /><Sh c="#f3e2c6" d={`M${PX - 124} 640H${PX + 124}V702H${PX - 124}Z`} /><path d={Array.from({length: 7}, (_, i) => `M${PX - 105 + i * 35} 671l12 -18l12 18l-12 18Z`).join('')} transform="translate(-12 0)" fill="#2e8b84" />
        <path d={`M${PX} 640V170`} stroke="#1c0b2a" strokeWidth={30} opacity={0.3} transform="translate(6 6)" /><path d={`M${PX} 640V170`} stroke="#5d6b80" strokeWidth={26} /><path d={`M${PX - 6} 640V170`} stroke="#a9b6c8" strokeWidth={6} />
        <g transform={`translate(${PX} 116) rotate(${4 * wave(t, 1)})`}><Sh c="#ffd98a" d="M20 -52A54 54 0 1 0 20 52A42 42 0 1 1 20 -52Z" y={7} /></g>
        {/* empat corong */}
        <path d={`M${PX - 60} 330H${PX + 60}M${PX - 60} 520H${PX + 60}`} stroke="#3a4358" strokeWidth={22} strokeLinecap="round" />
        {([[1, 330, -9], [-1, 330, -9], [1, 520, 7], [-1, 520, 7]] as const).map(([s, y, a], i) => <g key={i} transform={`translate(${PX + s * 34} ${y}) scale(${s} 1) rotate(${a + 0.8 * wave(t, 8, i * 0.25)})`}><Horn s={i % 2 ? beat : -beat} /></g>)}
        {/* wayar */}
        <path d={`M${PX - 10} 360C${PX - 60} 420 ${PX + 46} 470 ${PX + 8} 540S${PX - 34} 610 ${PX - 6} 640`} stroke="#1c0b2a" strokeWidth={8} fill="none" />
      </svg>
    </AbsoluteFill>
  );
};
