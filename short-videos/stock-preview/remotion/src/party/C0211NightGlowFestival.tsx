import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT, wave} from '../lib';

/** barisan belon udara tertambat menyala | api berdenyut bergilir | padang malam | depan lebar | gradient malam | jingga, indigo | langit */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
/** Cahaya lembut tanpa blur. */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'gl' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.25" stopColor={c} stopOpacity={0.55} /><stop offset="0.6" stopColor={c} stopOpacity={0.14} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#gl${c.slice(1)})`} /></g>;
/** Laluan nyalaan: tapak di (0,0), tinggi h. */
const flame = (t: number, ph: number, h: number, k = 1) => { const a = (wave(t, 7, ph) * 0.1 + wave(t, 11, ph * 1.7) * 0.07) * h * k, q = h * (1 + 0.06 * wave(t, 13, ph)); return `M0 0C${-h * 0.34} ${-h * 0.06} ${-h * 0.3 + a * 0.3} ${-q * 0.45} ${a} ${-q}C${h * 0.34 + a * 0.3} ${-q * 0.45} ${h * 0.32} ${-h * 0.06} 0 0Z`; };
const rgba = (c: string, a: number) => `rgba(${parseInt(c.slice(1, 3), 16)},${parseInt(c.slice(3, 5), 16)},${parseInt(c.slice(5, 7), 16)},${a})`;
/** Isi seluruh kanvas dengan gradien menegak. */
const lin = (g: CanvasRenderingContext2D, s: [number, string][], a = [0, 0, 0, H]) => { const q = g.createLinearGradient(a[0], a[1], a[2], a[3]); s.forEach((v) => q.addColorStop(v[0], v[1])); g.fillStyle = q; g.fillRect(0, 0, W, H); };
/** Kanvas 2D deterministik; still = lukis sekali sahaja. */
const Cv: React.FC<{d: (g: CanvasRenderingContext2D, t: number) => void; t?: number; s?: number}> = ({d, t = 0, s = 2}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(s, 0, 0, s, 0, 0); g.clearRect(0, 0, W, H); d(g, t); }, [t]); return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />; };
const B = [[150, 800, 0.78, '#e8452f', '#ffc640'], [470, 842, 1.02, '#2e7fd8', '#ffe9b0'], [880, 812, 0.84, '#f08a1c', '#7c2bb8'], [1290, 850, 1.12, '#d8357e', '#ffd25a'], [1690, 818, 0.9, '#22a08c', '#fff0bf']] as [number, number, number, string, string][];
const stars = (g: CanvasRenderingContext2D) => { lin(g, [[0, '#0b0a2c'], [0.5, '#251b5c'], [0.74, '#6a3478'], [0.8, '#c0605a']]); const r = mulberry32(6); for (let i = 0; i < 420; i++) { g.fillStyle = `rgba(255,245,225,${0.2 + r() * 0.7})`; g.beginPath(); g.arc(r() * W, r() * 700, 0.6 + r() * 1.7, 0, TAU); g.fill(); } };

export const C0211NightGlowFestival: React.FC = () => {
  const t = useT();
return <AbsoluteFill><Cv d={stars} /><Svg>
    <path d="M0 800Q260 730 560 782T1180 760T1920 776V1080H0Z" fill="#2a1646" /><path d="M0 872Q500 838 980 864T1920 850V1080H0Z" fill="#150c2c" />
    {B.map(([x, y, s, c, c2], k) => { const f = Math.max(0, pulse(t, k * 0.2, 0.055) + pulse(t, k * 0.2 + 0.1, 0.04) * 0.8 + pulse(t, k * 0.2 + 0.5, 0.05) * 0.9), L = 0.16 + Math.min(1, f) * 0.84, sw = wave(t, 1, k * 0.23) * 1.6, lit = (q: string) => mix(mix(q, '#0a0624', 0.72), mix(q, '#fff3c4', 0.3), L); return <g key={k}><Gl x={x} y={y - 330 * s} r={430 * s} c="#ffb257" o={L * 0.6} /><Gl x={x} y={y + 46} r={430 * s} ry={70} c="#ffa84a" o={L * 0.75} />
      <g transform={`translate(${x} ${y}) rotate(${sw}) scale(${s})`}>
        {[-3, -2, -1, 0, 1, 2, 3].map((i) => { const a = (i - 0.5) / 3.5, b = (i + 0.5) / 3.5, X = (v: number) => Math.sin(v * 1.5708) * 196; return <path key={i} d={`M${X(a) * 0.1} -590C${X(a) * 1.05} -590 ${X(a) * 1.16} -330 ${X(a) * 0.72} -210L${X(a) * 0.22} -96H${X(b) * 0.22}L${X(b) * 0.72} -210C${X(b) * 1.16} -330 ${X(b) * 1.05} -590 ${X(b) * 0.1} -590Z`} fill={mix(lit(i % 2 ? c2 : c), '#0a0624', Math.abs(i) * 0.07)} />; })}
        <path d="M-150 -290Q0 -250 150 -290L132 -240Q0 -204 -132 -240Z" fill={lit('#ffffff')} opacity={0.6} /><ellipse cy={-170} rx={110} ry={90} fill="#fff2b8" opacity={L * 0.34} />
        <path d="M-42 -98L-25 -34M42 -98L25 -34M-16 -98L-10 -34M16 -98L10 -34" stroke="#0c0620" strokeWidth={3} /><path d={flame(t, k * 0.3, 20 + 100 * Math.min(1, f))} transform="translate(0 -52)" fill="#ffb03a" /><path d={flame(t, k * 0.3, 10 + 62 * Math.min(1, f))} transform="translate(0 -52)" fill="#fffbe0" />
        <rect x={-30} y={-36} width={60} height={42} rx={7} fill={mix('#1d0f22', '#b9702e', L * 0.9)} /><path d="M-30 -24H30M-30 -10H30" stroke="#1d0f22" strokeWidth={3} /><path d="M-30 4L-70 30M30 4L70 30" stroke="#1d0f22" strokeWidth={2.5} /></g></g>; })}
    {Array.from({length: 64}, (_, i) => <path key={i} d={`M${i * 31 - 10} 1080q${6 + wave(t, 2, i * 0.07) * 7} -${40 + ((i * 37) % 50)} ${10 + wave(t, 2, i * 0.07) * 16} -${74 + ((i * 53) % 66)}q4 50 14 ${74 + ((i * 53) % 66)}Z`} fill="#08041a" />)}
  </Svg></AbsoluteFill>;
};
