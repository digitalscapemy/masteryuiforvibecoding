import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

type A = any;
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
/** Kanvas 2D resolusi 4K, dilukis semula setiap frame. */
const Cv = ({draw}: A) => { const r = React.useRef<A>(null); React.useLayoutEffect(() => { const g = r.current.getContext('2d', {willReadFrequently: true}); g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); draw(g); }); return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };

export const P0370OpticalIllusion = () => {
  const t = useT(), CX = 960, CY = 540, R0 = 400, G0 = 46;
  return <><S bg="#f6f6f2">{null}</S><Cv draw={(g: A) => { g.fillStyle = '#0c0c0e'; const nx = 46, ny = 28; for (let j = -2; j < ny; j++) for (let i = -2; i < nx; i++) { const ox = (t * G0 * 4) % (G0 * 2), x0 = (i + (j % 2 ? 0.5 : 0)) * G0 + ox - G0, y0 = j * G0 * 0.866 - 20, dx = x0 - CX, dy = y0 - CY, d = Math.hypot(dx, dy); let x = x0, y = y0, s = 12.5 + 6.5 * Math.sin(TAU * (d / 340 - t * 2)), sq = 1, an = 0; if (d < R0) { const q = d / R0, e = Math.sin((q * Math.PI) / 2), k = d > 0.01 ? (e * R0) / d : 1; x = CX + dx * k; y = CY + dy * k; const zz = Math.sqrt(Math.max(0.0001, 1 - e * e)); s = lerp(23, 15, q) * (0.95 + 0.1 * Math.sin(TAU * (t * 2 - q))); sq = Math.max(0.12, zz); an = Math.atan2(dy, dx); const lt = cl(0.5 - (dx * 0.5 + dy * 0.8) / R0 * 0.7); g.fillStyle = mix('#0c0c0e', '#9ad01c', lt * 0.0 + (lt > 0.62 ? 0 : 0)); } else g.fillStyle = '#0c0c0e'; g.beginPath(); g.ellipse(x, y, Math.max(0.5, s * sq), Math.max(0.5, s), an, 0, TAU); g.fill(); } }} />
    <S bg="transparent"><defs><RG id="sh" s={[[0, '#d6ff3a', 0.55], [0.6, '#b8f01c', 0.35], [0.9, '#3f5a00', 0.35], [1, '#1a2600', 0.6]]} c={[0.36, 0.3, 0.8]} /><RG id="ds" s={['#000000', '#000000']} o={[0.4, 0]} /></defs><ellipse cx={CX + 40} cy={CY + R0 + 26} rx={430} ry={60} fill="url(#ds)" /><circle cx={CX} cy={CY} r={R0} fill="url(#sh)" /><circle cx={CX} cy={CY} r={R0} fill="none" stroke="#0c0c0e" strokeWidth={7} /><path d={`M${CX - 300} ${CY - 190}A356 356 0 0 1 ${CX - 60} ${CY - 350}`} stroke="#fff" strokeWidth={20} strokeLinecap="round" fill="none" opacity={0.85} /></S></>;
};
