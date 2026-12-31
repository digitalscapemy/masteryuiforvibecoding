import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** HUD: imej radar siklon dengan pusar awan berwarna intensiti, sapuan radar, garis pantai dan laluan ramalan. Ruang teks kanan. */
const CW = 480, CH = 270, X = 690, Y = 540, COAST = (() => { const r = mulberry32(7), p: string[] = []; let x = -40, y = 260; for (let i = 0; i < 46; i++) { x += 12 + r() * 16; y += -16 + r() * 22 + (i > 20 ? -9 : 7); p.push(`${x.toFixed(0)} ${y.toFixed(0)}`); } return p.join('L'); })(), ISL = (() => { const r = mulberry32(17); return [[1130, 860, 84], [980, 960, 46], [240, 900, 110], [1240, 760, 30]].map(([x, y, s]) => 'M' + Array.from({length: 16}, (_, i) => { const a = (i / 16) * TAU, q = s * (0.66 + r() * 0.5); return `${(x + Math.cos(a) * q * 1.3).toFixed(0)} ${(y + Math.sin(a) * q * 0.8).toFixed(0)}`; }).join('L') + 'Z'); })();
export const D483CycloneRadar: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), off = useMemo(() => { const c = document.createElement('canvas'); c.width = CW; c.height = CH; return c; }, []), sw = t * TAU * 2;
  useLayoutEffect(() => {
    const o = off.getContext('2d', {willReadFrequently: true})!, im = o.createImageData(CW, CH), d = im.data, pal = [[10, 120, 120], [24, 190, 140], [150, 226, 60], [250, 214, 50], [255, 130, 40], [236, 50, 60]];
    for (let j = 0, q = 0; j < CH; j++) for (let i = 0; i < CW; i++, q += 4) {
      const x = i * 4 - X, y = (j * 4 - Y) * 1.04, r = Math.hypot(x, y), a = Math.atan2(y, x), lr = Math.log(r + 18); let v = 0;
      const eye = r < 34 ? Math.max(0, (r - 22) / 12) : 1, env = Math.exp(-(((r - 70) / 120) ** 2)) * 1.05 + Math.exp(-(((r - 250) / 230) ** 2)) * 0.6;
      const s1 = 0.5 + 0.5 * Math.sin(2 * a + lr * 5.6 + TAU * t * 2), s2 = 0.5 + 0.5 * Math.sin(3 * a + lr * 7.4 + TAU * t * 3 + 1), n = 0.5 + 0.26 * Math.sin(x * 0.041 * 0 + 9 * a + r * 0.055 + TAU * t * 3) + 0.24 * Math.sin(5 * a - r * 0.083 + TAU * t * 2 + 2);
      v = env * (r < 110 ? 0.72 + 0.28 * s1 : 0.16 + 0.84 * s1 ** 1.6) * (0.62 + 0.38 * s2) * (0.7 + 0.45 * n) * eye; const L = Math.max(0, v * 7.4 - 0.75);
      if (L <= 0) { d[q + 3] = 0; continue; } const k = Math.min(4.999, L), b = Math.floor(k), f = k - b > 0.78 ? (k - b - 0.78) / 0.22 : 0, c = pal[b], e = pal[b + 1]; let da = (((a - sw) % TAU) + TAU) % TAU; da = 1 - da / TAU; const li = 0.66 + 0.5 * (1 - da) ** 0.6 * 0 + 0.42 * Math.exp(-da * 5); d[q] = (c[0] + (e[0] - c[0]) * f) * li; d[q + 1] = (c[1] + (e[1] - c[1]) * f) * li; d[q + 2] = (c[2] + (e[2] - c[2]) * f) * li; d[q + 3] = Math.min(255, 120 + L * 44);
    }
    o.putImageData(im, 0, 0); const g = ref.current!.getContext('2d')!; g.clearRect(0, 0, W, H); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(off, 0, 0, W, H);
  }, [t, off, sw]);
  const st = {fill: 'none', stroke: '#3fe0c0', strokeLinecap: 'round' as const}, P = (a: number, r: number) => `${(X + Math.cos(a) * r).toFixed(1)} ${(Y + Math.sin(a) * r).toFixed(1)}`;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 36% 50%,#0c3440,#06202c 55%,#030f17)'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>{Array.from({length: 17}, (_, i) => <path key={i} d={`M${i * 120} 0V${H}`} stroke="#1d5f66" strokeWidth={1.6} opacity={0.5} />)}{Array.from({length: 10}, (_, i) => <path key={i} d={`M0 ${i * 120}H${W}`} stroke="#1d5f66" strokeWidth={1.6} opacity={0.5} />)}<path d={`M-60 -40L-60 260L${COAST}L760 -60Z`} fill="#14505a" stroke="#6ff0d4" strokeWidth={4} strokeLinejoin="round" />{ISL.map((d, i) => <path key={i} d={d} fill="#14505a" stroke="#6ff0d4" strokeWidth={3.4} strokeLinejoin="round" />)}</svg>
      <canvas ref={ref} width={W} height={H} style={{position: 'absolute', width: W, height: H, opacity: 0.93}} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <path d={`M-60 260L${COAST}`} {...st} stroke="#d9fff5" strokeWidth={3} opacity={0.7} />
        {[120, 240, 360, 480].map((r, i) => <circle key={r} cx={X} cy={Y} r={r} {...st} strokeWidth={i === 3 ? 5 : 2.4} strokeDasharray={i % 2 ? '9 13' : undefined} opacity={0.65} />)}<path d={`M${X - 500} ${Y}H${X + 500}M${X} ${Y - 500}V${Y + 500}`} {...st} strokeWidth={2} opacity={0.45} />{Array.from({length: 72}, (_, i) => <path key={i} d={`M${P((i / 72) * TAU, 484)}L${P((i / 72) * TAU, i % 6 ? 496 : 512)}`} {...st} strokeWidth={i % 6 ? 2.4 : 5} opacity={0.8} />)}
        {Array.from({length: 26}, (_, i) => <path key={i} d={`M${X} ${Y}L${P(sw - i * 0.022, 480)}L${P(sw - (i + 1) * 0.022, 480)}Z`} fill="#6ff0d4" opacity={0.26 * (1 - i / 26) ** 1.5} />)}<path d={`M${X} ${Y}L${P(sw, 480)}`} {...st} stroke="#d9fff5" strokeWidth={5} />
        {/* laluan ramalan */}
        <path d={`M${X} ${Y}C760 460 860 400 1010 330L1150 210L1210 330L1060 420C920 470 800 520 ${X} ${Y}Z`} fill="#fff" opacity={0.1} /><path d={`M300 860C420 760 560 640 ${X} ${Y}`} {...st} stroke="#fff" strokeWidth={5} opacity={0.75} /><path d={`M${X} ${Y}C800 480 940 400 1170 270`} {...st} stroke="#fff" strokeWidth={6} strokeDasharray="18 15" strokeDashoffset={-t * 33 * 8} />{[[300, 860], [430, 755], [566, 640]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={11} fill="#06202c" stroke="#fff" strokeWidth={5} />)}{[[860, 442], [1010, 360], [1170, 270]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${-t * 360 * 2}) scale(${0.8 + i * 0.14})`}><circle r={15} fill="none" stroke="#ff8a3a" strokeWidth={8} /><path d="M0 -15C18 -17 28 -30 27 -42M0 15C-18 17 -28 30 -27 42" stroke="#ff8a3a" strokeWidth={8} fill="none" strokeLinecap="round" /></g>)}
        <circle cx={X} cy={Y} r={20 + 8 * wave(t, 4)} {...st} stroke="#fff" strokeWidth={4} />
        {/* panel ringkas kanan bawah: skala intensiti */}
        <g transform="translate(1390 890)">{['#0a7878', '#18be8c', '#96e23c', '#fad632', '#ff8228', '#ec323c'].map((c, i) => <rect key={c} x={i * 66} y={0} width={58} height={20} rx={4} fill={c} />)}<path d={`M${(0.5 + 0.44 * wave(t, 1)) * 390} -12l12 -20h-24Z`} fill="#fff" />{Array.from({length: 24}, (_, i) => { const h = 12 + 62 * (0.5 + 0.5 * wave(t, 2, i / 11)) * (0.4 + 0.6 * Math.sin((i / 23) * Math.PI)); return <rect key={i} x={i * 16.6} y={112 - h} width={10} height={h} rx={3} fill="#3fe0c0" opacity={0.75} />; })}</g>
        {[[40, 40, 0], [1880, 40, 90], [1880, 1040, 180], [40, 1040, 270]].map(([x, y, r], i) => <path key={i} transform={`translate(${x} ${y}) rotate(${r})`} d="M0 60V0H60" {...st} strokeWidth={6} opacity={0.8} />)}
      </svg>
    </AbsoluteFill>
  );
};
