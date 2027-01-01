import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const mk = (f: (c: C) => void, w = W, h = H, s = 2) => { const k = document.createElement('canvas'); k.width = w * s; k.height = h * s; const c = k.getContext('2d', {willReadFrequently: true})!; c.scale(s, s); f(c); return k; };
const Cv: React.FC<{draw: (c: C, t: number) => void; bg?: (c: C) => void}> = ({draw, bg}) => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), base = useMemo(() => (bg ? mk(bg) : null), [bg]);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true, alpha: false})! as C;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    if (base) c.drawImage(base, 0, 0);
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.save(); draw(c, t); c.restore();
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const grain = (c: C, a: number, seed = 5, n = 26000, dark = '#000000', light = '#ffffff') => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = ca(r() > 0.5 ? light : dark, a * r()); c.fillRect(r() * W, r() * H, 1 + r() * 1.6, 1 + r() * 1.6); } };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Naik di a..b, turun di c..d (0..1..0). */
const ud = (t: number, a: number, b: number, c: number, d: number) => sm(a, b, t) * (1 - sm(c, d, t));

/** Papercut: penyodok emas berikat reben mencedok pasir bergilir di tapak projek, kren di belakang. */
const pap = (c: C, d: string, f: string | CanvasGradient, o = 9) => { c.save(); c.translate(o * 0.6, o); pf(c, d, 'rgba(50,40,60,.2)'); c.restore(); pf(c, d, f); };
const bg = (c: C) => { full(c, '#a9dcf0'); [['#bde6f5', 560], ['#d2f0f9', 400], ['#fff3c4', 170]].forEach(([h, r]) => { el(c, 1508, 272, +r, +r, 'rgba(40,90,130,.1)'); el(c, 1500, 260, +r, +r, h as string); }); grain(c, 0.035, 3, 26000, '#2a5a7a'); };
const draw = (c: C, t: number) => {
  for (let j = -1; j < 2; j++) for (const [x, y, s] of [[300, 170, 1], [1000, 110, 0.8], [1600, 210, 0.9]]) at(c, x + W * (j + fr(t)), y, 0, s, () => pap(c, 'M-150 34C-190 26 -180 -14 -140 -14C-140 -54 -80 -68 -58 -34C-40 -80 42 -80 54 -34C88 -60 140 -34 130 0C166 0 172 34 140 34Z', '#ffffff', 9));
  // bangunan dan kren
  for (const [x, w, h, a] of [[150, 190, 380, '#8fb8d0'], [330, 150, 290, '#a9cbdc'], [1560, 210, 420, '#8fb8d0']] as [number, number, number, string][]) { pap(c, `M${x} ${820 - h}L${x + w} ${820 - h}L${x + w} 840L${x} 840Z`, a, 10); for (let i = 0; i < 3; i++) for (let j = 0; j < Math.floor(h / 72); j++) pap(c, `M${x + 22 + (i * (w - 30)) / 3} ${846 - h + j * 70}l${w / 5} 0l0 38l${-w / 5} 0Z`, j === 0 && i === 2 ? '#d2e8f0' : '#e9f6fa', 4); } const ca2 = 0.05 * wave(t, 1); const cr = (x: number, h: number, s: number, ph: number) => { pap(c, `M${x - 14} ${840 - h}L${x + 14} ${840 - h}L${x + 14} 840L${x - 14} 840Z`, '#f2a53a', 8); for (let i = 0; i < h / 40; i++) ps(c, `M${x - 12} ${836 - i * 40}L${x + 12} ${806 - i * 40}`, '#c9781e', 4); pap(c, `M${x - s * 130} ${820 - h}L${x + s * 440} ${820 - h}L${x + s * 440} ${836 - h}L${x - s * 130} ${840 - h}Z`, '#f2a53a', 8); pap(c, `M${x - 9} ${820 - h}L${x} ${750 - h}L${x + 9} ${820 - h}Z`, '#f2a53a', 6); ps(c, `M${x} ${754 - h}L${x + s * 400} ${820 - h}M${x} ${754 - h}L${x - s * 120} ${820 - h}`, '#c9781e', 4); pap(c, `M${x - s * 130} ${820 - h}l${s * 54} 0l0 54l${-s * 54} 0Z`, '#5f6a80', 7); const hx2 = x + s * (250 + 120 * wave(t, 1, ph)), hy = 920 - h + 60 * wave(t, 1, ph + 0.25); ps(c, `M${hx2} ${836 - h}L${hx2} ${hy}`, '#5f6a80', 4); pap(c, `M${hx2 - 46} ${hy + 20}l92 0l0 26l-92 0Z`, '#d9604a', 7); ps(c, `M${hx2} ${hy}L${hx2 - 40} ${hy + 20}M${hx2} ${hy}L${hx2 + 40} ${hy + 20}`, '#5f6a80', 3.5); }; cr(620, 560, 1, 0); cr(1460, 480, -1, 0.4); void ca2;
  pap(c, 'M0 820C300 776 620 850 960 806S1620 786 1920 826L1920 1080L0 1080Z', '#e0b070', -9); pap(c, 'M0 890C360 850 720 930 1100 880S1700 870 1920 906L1920 1080L0 1080Z', '#d29a54', -9); for (let i = 0; i < 5; i++) pap(c, `M${180 + i * 390 - 150} 1000C${180 + i * 390 - 90} 900 ${180 + i * 390 + 60} 880 ${180 + i * 390 + 170} 1000Z`, '#e6bd80', 7);
  // penyodok
  for (let i = 0; i < 5; i++) { const x = 180 + i * 390, p = fr(t * 2 - i * 0.14), lift = ud(p, 0.12, 0.34, 0.5, 0.76), a = -0.12 + 0.62 * lift, y = 1000 - 70 * lift + 34 * (1 - lift) * ud(p, 0, 0.08, 0.1, 0.2); at(c, x, y, a, 0.96, () => { c.translate(0, 20); pap(c, 'M-11 -470L11 -470L13 -110L-13 -110Z', '#c98a4a', 9); pap(c, 'M-62 -540C-62 -566 62 -566 62 -540L46 -486C40 -470 -40 -470 -46 -486ZM-38 -536L-28 -496C-20 -488 20 -488 28 -496L38 -536C20 -546 -20 -546 -38 -536Z', '#e9bd4a', 7); pap(c, 'M-20 -150L20 -150L24 -96C64 -96 78 -84 78 -60L70 40C50 86 20 104 0 116C-20 104 -50 86 -70 40L-78 -60C-78 -84 -64 -96 -24 -96Z', '#f2c94a', 11); pap(c, 'M-10 -96L10 -96L12 20C6 44 -6 44 -12 20Z', '#d9a42e', 4); ps(c, 'M-58 -56L-52 30', '#fff0b0', 9); if (lift > 0.05 && p < 0.52) pap(c, 'M-66 -40C-50 -86 40 -92 66 -44C60 10 -56 14 -66 -40Z', '#c98f4a', 5); for (const s of [-1, 1]) { pap(c, `M0 -330C${s * 30} -372 ${s * 86} -372 ${s * 80} -330C${s * 76} -296 ${s * 28} -300 0 -330Z`, '#d9404e', 6); pap(c, `M0 -330C${s * 14} -300 ${s * 30} -272 ${s * 52 + 8 * wave(t, 2, i * 0.2)} -236L${s * 24} -240C${s * 14} -270 ${s * 4} -300 0 -330Z`, '#b82c3c', 6); } el(c, 0, -330, 13, 13, '#f2707c'); }); const th = p - 0.42; if (th > 0 && th < 0.42) for (let k = 0; k < 14; k++) { const u = th / 0.42, q = -0.9 - (k / 14) * 1.3, v = 300 + ((k * 53) % 200), X0 = x + 60 + Math.cos(q) * v * u, Y0 = 900 + Math.sin(q) * v * u * 1.5 + 560 * u * u; if (Y0 < 1010) at(c, X0, Y0, k + u * 6, 1 - 0.4 * u, () => pap(c, 'M-15 0L-4 -13L14 -7L12 9L-6 13Z', k % 2 ? '#c98f4a' : '#e6bd80', 4)); } }
  pap(c, 'M0 1010C400 980 800 1040 1200 1004S1760 1000 1920 1022L1920 1080L0 1080Z', '#b97f40', -8);
};
export const C0516GoldShovels: React.FC = () => <Cv draw={draw} bg={bg} />;
