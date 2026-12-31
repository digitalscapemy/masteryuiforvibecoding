import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/* ---- Fungsi matematik kongsi untuk scene geometri batch 5 (bukan susun atur) ---- */
export type P2 = [number, number];
export type P3 = [number, number, number];
export type Ctx = CanvasRenderingContext2D;
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const smooth = (x: number) => { const c = clamp(x); return c * c * (3 - 2 * c); };
export const seg = (t: number, a: number, b: number) => smooth((t - a) / (b - a));
export const mod1 = (x: number) => ((x % 1) + 1) % 1;
export const rgb = (h: string): P3 => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
export const mixc = (a: P3, b: P3, k: number): P3 => [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)];
export const css = (c: P3, o = 1) => `rgba(${c[0].toFixed(1)},${c[1].toFixed(1)},${c[2].toFixed(1)},${o})`;
export const pol = (r: number, a: number, cx = 0, cy = 0): P2 => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
/** Bintang {n} dengan jejari luar/dalam berselang. */
export const starPts = (n: number, R: number, r: number, rot = 0, cx = 0, cy = 0): P2[] => Array.from({length: 2 * n}, (_, i) => pol(i % 2 ? r : R, rot + (i * Math.PI) / n, cx, cy));
export const trace = (g: Ctx, p: P2[], close = true) => { p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); if (close) g.closePath(); };
export const poly = (g: Ctx, p: P2[], fill?: string | CanvasGradient, stroke?: string, lw = 1) => {
  g.beginPath(); trace(g, p);
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); }
};
export const inset = (p: P2[], k: number): P2[] => {
  const cx = p.reduce((s, q) => s + q[0], 0) / p.length, cy = p.reduce((s, q) => s + q[1], 0) / p.length;
  return p.map(([x, y]) => { const d = Math.hypot(x - cx, y - cy) || 1; return [x - ((x - cx) / d) * k, y - ((y - cy) / d) * k]; });
};
export const rotY = ([x, y, z]: P3, a: number): P3 => [x * Math.cos(a) + z * Math.sin(a), y, -x * Math.sin(a) + z * Math.cos(a)];
export const rotX = ([x, y, z]: P3, a: number): P3 => [x, y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
export const rotZ = ([x, y, z]: P3, a: number): P3 => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a), z];
export const sub = (a: P3, b: P3): P3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const dot = (a: P3, b: P3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a: P3, b: P3): P3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const norm = (a: P3): P3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
/** Kanvas deterministik 4K; koordinat 1920x1080. */
export const Cv: React.FC<{draw: (g: Ctx, t: number) => void; style?: React.CSSProperties; res?: number}> = ({draw, style, res = 2}) => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!;
    g.setTransform(res, 0, 0, res, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.shadowColor = 'transparent';
    g.clearRect(0, 0, W, H); draw(g, t);
  });
  return <canvas ref={ref} width={W * res} height={H * res} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, ...style}} />;
};
/** Shader per piksel (JS), resolusi res x 1920. f mengisi out[0..2] 0..255. */
export const Px: React.FC<{f: (x: number, y: number, t: number, out: Float32Array) => void; res?: number; style?: React.CSSProperties}> = ({f, res = 1, style}) => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!, w = Math.round(W * res), h = Math.round(H * res), im = g.createImageData(w, h), o = new Float32Array(3), d = im.data;
    for (let j = 0, k = 0; j < h; j++) for (let i = 0; i < w; i++, k += 4) { f((i + 0.5) / res, (j + 0.5) / res, t, o); d[k] = o[0]; d[k + 1] = o[1]; d[k + 2] = o[2]; d[k + 3] = 255; }
    g.putImageData(im, 0, 0);
  });
  return <canvas ref={ref} width={Math.round(W * res)} height={Math.round(H * res)} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, ...style}} />;
};
/** Beberapa plat dicampur (multiply) dalam satu kanvas CPU; jauh lebih laju daripada mix-blend-mode CSS. */
export const Plates: React.FC<{bg: string; plates: ((g: Ctx, t: number) => void)[]}> = ({bg, plates}) => {
  const tmp = useMemo(() => { const c = document.createElement('canvas'); c.width = W * 2; c.height = H * 2; return c; }, []);
  return <Cv draw={(g, t) => {
    g.fillStyle = bg; g.fillRect(0, 0, W, H); const o = tmp.getContext('2d', {willReadFrequently: true})!;
    for (const p of plates) { o.setTransform(2, 0, 0, 2, 0, 0); o.globalAlpha = 1; o.globalCompositeOperation = 'source-over'; o.clearRect(0, 0, W, H); o.save(); p(o, t); o.restore(); g.save(); g.globalCompositeOperation = 'multiply'; g.drawImage(tmp, 0, 0, W, H); g.restore(); }
  }} />;
};
/** Butiran halus statik (setara multiply/screen kelabu, tanpa blend mode). */
export const Grain: React.FC<{o?: number; size?: number; seed?: number; blend?: React.CSSProperties['mixBlendMode']}> = ({o = 0.12, size = 1, seed = 1, blend = 'multiply'}) => {
  const url = useMemo(() => {
    const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d')!, im = g.createImageData(512, 512), r = mulberry32(seed);
    for (let i = 0; i < im.data.length; i += 4) { const v = 110 + r() * 145; const w = blend === 'screen'; im.data[i] = im.data[i + 1] = im.data[i + 2] = w ? 255 : 0; im.data[i + 3] = w ? v : 255 - v; }
    g.putImageData(im, 0, 0); return c.toDataURL();
  }, [seed, blend]);
  return <div style={{position: 'absolute', inset: 0, backgroundImage: `url(${url})`, backgroundSize: 512 * size, opacity: o}} />;
};

/* ---- Scene: jangka loyang melukis bunga enam di atas kertas kulit ---- */
const C: P2 = [690, 618], R = 178;
const CIR: {c: P2; a0: number}[] = [{c: C, a0: 0}, ...Array.from({length: 6}, (_, i) => ({c: pol(R, (i * TAU) / 6 - TAU / 4, ...C), a0: (i * TAU) / 6 - TAU / 4 + TAU / 3}))];
const N = CIR.length, D = 0.108, GAP = 0.022;
const leg = (g: Ctx, a: P2, b: P2, w0: number, w1: number, cols: string[]) => {
  const an = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2, nx = Math.cos(an), ny = Math.sin(an);
  const gr = g.createLinearGradient(a[0] - nx * w0, a[1] - ny * w0, a[0] + nx * w0, a[1] + ny * w0);
  cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c));
  poly(g, [[a[0] - nx * w0, a[1] - ny * w0], [a[0] + nx * w0, a[1] + ny * w0], [b[0] + nx * w1, b[1] + ny * w1], [b[0] - nx * w1, b[1] - ny * w1]], gr);
};
const BR = ['#5e3f12', '#c89a3e', '#fff0b4', '#d9a945', '#7a5318'];
const ST = ['#4b4f55', '#c9ced2', '#ffffff', '#8b9095', '#3c4046'];

const drawScene = (g: Ctx, t0: number) => {
  const t = mod1(t0 + 0.93);
  // garis binaan samar
  g.save(); g.strokeStyle = 'rgba(120,84,50,0.28)'; g.lineWidth = 1.4;
  for (let i = 0; i < 6; i++) { const a = pol(R * 2.55, (i * TAU) / 12 + TAU / 24 * 0, ...C), b = pol(-R * 2.55, (i * TAU) / 12, ...C); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); }
  g.beginPath(); g.arc(...C, R * 2, 0, TAU); g.setLineDash([3, 9]); g.stroke(); g.restore();
  const fade = 1 - seg(t, 0.94, 0.995);
  // kelopak terisi bila bulatan siap
  const prog = CIR.map((_, i) => clamp((t - i * (D + GAP) - 0.01) / D));
  for (let i = 0; i < 6; i++) {
    const k = smooth((prog[i + 1] - 0.55) / 0.45) * fade; if (k <= 0) continue;
    const m = pol(R / 2, (i * TAU) / 6 - TAU / 4, ...C), an = (i * TAU) / 6 - TAU / 4;
    g.save(); g.translate(...m); g.rotate(an); g.beginPath();
    g.moveTo(-R / 2, 0); g.quadraticCurveTo(0, -R * 0.29 * 0.96, R / 2, 0); g.quadraticCurveTo(0, R * 0.29 * 0.96, -R / 2, 0);
    g.fillStyle = i % 2 ? `rgba(32,92,104,${0.62 * k})` : `rgba(176,72,40,${0.6 * k})`; g.fill(); g.restore();
  }
  g.lineCap = 'round';
  CIR.forEach((c, i) => {
    if (prog[i] <= 0) return;
    const e = smooth(prog[i]); g.beginPath(); g.arc(...c.c, R, c.a0, c.a0 + TAU * e);
    g.strokeStyle = `rgba(58,32,18,${0.9 * fade})`; g.lineWidth = 4.2; g.stroke();
  });
  // kedudukan jangka
  let i = Math.min(N - 1, Math.floor((t - 0.01) / (D + GAP))); if (t < 0.01) i = 0;
  const e = smooth(prog[i]), cur = CIR[i], next = CIR[(i + 1) % N];
  const mv = i < N - 1 ? smooth((t - 0.01 - i * (D + GAP) - D) / GAP) : seg(t, 0.92, 0.985), lift = Math.sin(mv * Math.PI) * 34;
  const pin: P2 = [mix(cur.c[0], next.c[0], mv), mix(cur.c[1], next.c[1], mv)];
  let da = next.a0 - cur.a0; da = ((da + Math.PI) % TAU + TAU) % TAU - Math.PI;
  const tipA = cur.a0 + TAU * e + da * mv, tip = pol(R, tipA, ...pin);
  const up = (p: P2): P2 => [p[0] - lift * 0.35, p[1] - lift];
  const A = up(pin), B = up(tip), M: P2 = [(A[0] + B[0]) / 2 - 74, (A[1] + B[1]) / 2 - 306];
  // bayang
  g.save(); g.filter = 'blur(9px)'; g.strokeStyle = 'rgba(60,32,12,0.4)'; g.lineWidth = 17;
  const S: P2 = [(pin[0] + tip[0]) / 2 + 330, (pin[1] + tip[1]) / 2 + 118], so = lift * 0.8;
  g.beginPath(); g.moveTo(pin[0] + so, pin[1] + so * 0.4); g.lineTo(...S); g.lineTo(tip[0] + so, tip[1] + so * 0.4); g.stroke();
  g.beginPath(); g.moveTo(...S); g.lineTo(S[0] + 70, S[1] + 25); g.lineWidth = 24; g.stroke(); g.restore();
  // kaki
  const part = (F: P2, pen: boolean) => {
    const k = (q: number): P2 => [mix(M[0], F[0], q), mix(M[1], F[1], q)];
    leg(g, k(0.72), k(0.985), 6, pen ? 5 : 1.6, pen ? ['#1d1d22', '#54545e', '#8b8b98', '#2a2a30'] : ST);
    if (pen) leg(g, k(0.955), k(1), 5, 0.8, ['#0e0e10', '#3a3a40', '#0e0e10']); else leg(g, k(0.97), k(1), 2, 0.5, ST);
    leg(g, k(0.02), k(0.76), 17, 9, BR);
    leg(g, k(0.7), k(0.77), 13, 13, BR);
    const s = k(0.735); g.beginPath(); g.arc(s[0], s[1], 7, 0, TAU); g.fillStyle = '#4a3210'; g.fill(); g.beginPath(); g.arc(s[0] - 1.5, s[1] - 1.5, 4.4, 0, TAU); g.fillStyle = '#ffe9a8'; g.fill();
  };
  part(A, false); part(B, true);
  // engsel + pemegang
  leg(g, [M[0] - 1, M[1] - 8], [M[0] - 18, M[1] - 92], 10, 9, BR);
  for (let q = 0; q < 6; q++) { const y = M[1] - 34 - q * 9; g.strokeStyle = 'rgba(70,44,10,0.75)'; g.lineWidth = 2; g.beginPath(); g.moveTo(M[0] - 15 - q * 1.8, y + 2); g.lineTo(M[0] + 5 - q * 1.8, y - 2); g.stroke(); }
  const rg = g.createRadialGradient(M[0] - 10, M[1] - 12, 3, M[0], M[1], 36); rg.addColorStop(0, '#fff6cc'); rg.addColorStop(0.45, '#d8a540'); rg.addColorStop(1, '#5f3f11');
  g.beginPath(); g.arc(...M, 32, 0, TAU); g.fillStyle = rg; g.fill(); g.strokeStyle = '#5a3b10'; g.lineWidth = 2; g.stroke();
  poly(g, starPts(8, 19, 13, 0.2, ...M), '#8d6420', '#ffe7a0', 1.5); g.beginPath(); g.arc(...M, 6, 0, TAU); g.fillStyle = '#ffe9a8'; g.fill();
};
export const M201CompassConstruct: React.FC = () => {
  const edge = useMemo(() => { const r = mulberry32(4), p: string[] = []; const pt = (x: number, y: number) => p.push(`${(x + (r() - 0.5) * 9).toFixed(1)} ${(y + (r() - 0.5) * 9).toFixed(1)}`);
    for (let x = 84; x < 1840; x += 26) pt(x, 62 + (x - 84) * -0.012); for (let y = 45; y < 1034; y += 26) pt(1846, y); for (let x = 1846; x > 84; x -= 26) pt(x, 1036); for (let y = 1036; y > 62; y -= 26) pt(80, y); return 'M' + p.join('L') + 'Z'; }, []);
  return (
    <AbsoluteFill style={{background: '#4a2a17'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs>
          <radialGradient id="pp" gradientUnits="userSpaceOnUse" cx="620" cy="360" r="1450"><stop offset="0" stopColor="#fbeccb" /><stop offset="0.5" stopColor="#efd8a9" /><stop offset="1" stopColor="#c99a62" /></radialGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6d4022" /><stop offset="1" stopColor="#331a0d" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wd)" />
        {Array.from({length: 60}, (_, i) => <path key={i} d={`M0 ${i * 19}C500 ${i * 19 + 14 * Math.sin(i)} 1200 ${i * 19 - 16 * Math.cos(i * 1.7)} 1920 ${i * 19 + 6}`} stroke="#25110722" strokeWidth={3 + (i % 4) * 2} fill="none" />)}
        <path d={edge} transform="translate(14 20)" fill="#1a0b0488" /><path d={edge} transform="translate(5 8)" fill="#1a0b0488" />
        <path d={edge} fill="url(#pp)" stroke="#b98c55" strokeWidth={2} />
        {[[1500, 260, 210], [1240, 900, 160], [260, 220, 130]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#a8713c" opacity={0.07} />)}
        {/* sesiku kayu */}
        <g transform="translate(1508 1010) rotate(-12)"><path d="M12 14H420V-250Z" fill="#3a1d0b55" /><path d="M0 0H410V-262ZM150 -34H376V-178Z" fillRule="evenodd" fill="#b9783c" stroke="#7a4a20" strokeWidth={2} /><path d="M0 0L410 -262" stroke="#ecb878" strokeWidth={3} /><path d="M150 -34H376" stroke="#e9b070" strokeWidth={2} /></g>
      </svg>
      <Grain o={0.2} size={1.4} seed={3} />
      <Cv draw={drawScene} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 36% 40%, rgba(255,240,200,0.16) 0%, rgba(0,0,0,0) 45%, rgba(40,16,4,0.45) 115%)'}} />
    </AbsoluteFill>
  );
};
