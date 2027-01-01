import {useLayoutEffect, useRef} from 'react';
import {H, TAU, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const hx = (h0: string) => { const h = h0.length === 4 ? '#' + [...h0.slice(1)].map((c) => c + c).join('') : h0; return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const pol = (x: number, y: number, r: number, a: number): [number, number] => [x + r * Math.cos(TAU * a), y + r * Math.sin(TAU * a)];
const arc = (x: number, y: number, r: number, a: number, b: number) => { const n = Math.max(2, Math.ceil(Math.abs(b - a) * 90)); return 'M' + Array.from({length: n + 1}, (_, i) => pol(x, y, r, lerp(a, b, i / n)).map((v) => v.toFixed(1)).join(' ')).join('L'); };
const smooth = (p: number[][], closed = false) => { const n = p.length, g = (i: number) => closed ? p[mod(i, n)] : p[cl(i, 0, n - 1)]; let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (closed ? 'Z' : ''); };
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Sf = ({x, y, w, h, r = 20, d = 40, dy = 24, o = 0.22, c = '#000000'}: any) => <g fill={c} fillOpacity={o / 11}>{[1, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1, 0].map((k) => <rect key={k} x={x - d * k} y={y - d * k + dy} width={Math.max(0, w + 2 * d * k)} height={Math.max(0, h + 2 * d * k)} rx={r + d * k} />)}</g>;

const draw = (c: any, t: number) => {
const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#061a2e'); g.addColorStop(1, '#150a33'); c.fillStyle = g; c.fillRect(0, 0, W, H); const A = [hx('#21e6a0'), hx('#25b7ff'), hx('#8a4dff'), hx('#e04dff')];
for (let j = 0; j < 4; j++) for (let x = -20; x < W + 20; x += 8) { const u = x / W, y = 320 + j * 130 + 130 * Math.sin(TAU * (u * 1.3 + t + j * 0.27)) + 60 * Math.sin(TAU * (u * 2.7 - t * 2 + j * 0.4)), h = 420 + 160 * Math.sin(TAU * (u * 2 + t + j * 0.31)), a = 0.16 + 0.1 * Math.sin(TAU * (u * 9 + j * 0.3 + t * 2)) + 0.07 * Math.sin(TAU * (u * 23 - t * 3)), q = cl(u + 0.25 * Math.sin(TAU * (t + j / 4))) * 3, i = Math.min(2, Math.floor(q)), col = A[i].map((v, k) => Math.round(lerp(v, A[i + 1][k], q - i))); const v = c.createLinearGradient(0, y - h, 0, y + 80); v.addColorStop(0, `rgba(${col},0)`); v.addColorStop(0.75, `rgba(${col},${Math.max(0, a)})`); v.addColorStop(0.9, `rgba(${col},${Math.max(0, a * 1.5)})`); v.addColorStop(1, `rgba(${col},0)`); c.fillStyle = v; c.fillRect(x, y - h, 8.5, h + 80); }
};
const over = (t: number) => {
const k = (i: number) => 10 * wave(t, 1, i / 3);
return <><g transform={`translate(0 ${k(0)})`}><Sf x={150} y={250} w={700} h={420} r={36} d={50} dy={36} o={0.45} /><B x={150} y={250} w={700} h={420} r={36} f="#ffffff" /><B x={200} y={304} w={190} h={22} r={11} f="#101735" /><B x={200} y={344} w={120} h={14} r={7} f="#c3c9dc" />{[0, 1, 2].map((i) => <path key={i} d={`M200 ${440 + i * 70}H800`} stroke="#eceff7" strokeWidth={4} />)}{[['#8a4dff', 0], ['#21c98d', 0.4]].map(([c, p]: any) => <path key={c} d={smooth(Array.from({length: 10}, (_, i) => [200 + i * 66, 520 - i * 8 + 46 * Math.sin(i * 0.9 + p * 9) + 16 * wave(t, 2, i / 10 + p)]))} stroke={c} strokeWidth={9} fill="none" strokeLinecap="round" />)}<B x={690} y={300} w={110} h={42} r={21} f="#eaf9f3" /><path d="M716 328l12 -12l10 8l18 -18" stroke="#21c98d" strokeWidth={6} fill="none" strokeLinecap="round" /></g>
<g transform={`translate(0 ${k(1)})`}><Sf x={610} y={610} w={400} h={250} r={32} d={44} dy={32} o={0.45} /><B x={610} y={610} w={400} h={250} r={32} f="#101735" /><path d={arc(734, 735, 68, -0.25, 0.75)} stroke="#2a3358" strokeWidth={22} fill="none" /><path d={arc(734, 735, 68, -0.25, 0.3 + 0.2 * wave(t, 1))} stroke="#25b7ff" strokeWidth={22} fill="none" strokeLinecap="round" /><B x={840} y={696} w={120} h={18} r={9} f="#fff" /><B x={840} y={730} w={80} h={12} r={6} f="#6b76a8" /><B x={840} y={762} w={100} h={12} r={6} f="#6b76a8" /></g></>;
};
const Canvas = ({t}: {t: number}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true}) as any; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

export const U0305AuroraDashboard = () => { const t = useT(); return <><Canvas t={t} /><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{over(t)}</svg></>; };
