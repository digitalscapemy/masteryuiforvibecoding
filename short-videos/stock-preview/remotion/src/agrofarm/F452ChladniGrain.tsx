import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Canvas generatif: bijirin atas kulit gendang menyusun diri ikut corak getaran (Chladni), 4 corak satu loop. */
const N = 7600, R = 400, CX = 660, CY = 540;
const MODES: [number, number, number][] = [[6, 4.2, 0], [8, 5.1, 0], [10, 3.4, 0], [12, 5.6, 0]];
const f = (k: number, x: number, y: number) => { const [n, m, p] = MODES[k], r = Math.hypot(x, y), a = Math.atan2(y, x); return Math.cos(n * a + p * Math.PI) * Math.sin(Math.PI * Math.min(1, r) * 0.96) * 0.95 + Math.cos(m * Math.PI * r * 1.02) * 0.75; };
const G = (() => {
  const r = mulberry32(452);
  return Array.from({length: N}, () => {
    const a = r() * TAU, q = Math.sqrt(r()) * 0.97, x0 = Math.cos(a) * q, y0 = Math.sin(a) * q;
    const p = MODES.map((_, k) => {
      let x = x0, y = y0;
      for (let i = 0; i < 26; i++) {
        const e = 0.004, v = f(k, x, y), gx = (f(k, x + e, y) - v) / e, gy = (f(k, x, y + e) - v) / e, g = gx * gx + gy * gy + 0.6;
        x -= (v * gx / g) * 0.5; y -= (v * gy / g) * 0.5;
        const h = Math.hypot(x, y); if (h > 0.97) { x *= 0.97 / h; y *= 0.97 / h; }
      }
      const j = 0.02; return [x + (r() - 0.5) * j * 2, y + (r() - 0.5) * j * 2];
    });
    return {p, x0, y0, a: r() * TAU, d: r() * 0.35, k: 1 + Math.floor(r() * 3), c: Math.floor(r() * 5), s: 0.8 + r() * 0.5};
  });
})();
const COL = ['#f4cf73', '#ffe7a6', '#d99a3a', '#b8682a', '#fff4d6'];
const sm = (v: number) => { const x = Math.min(1, Math.max(0, v)); return x * x * x * (x * (x * 6 - 15) + 10); };

export const F452ChladniGrain: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  const q = t * 4, k = Math.floor(q) % 4, u = q % 1;
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.translate(CX, CY);
    for (let pass = 0; pass < 2; pass++)
      for (const g of G) {
        const e = sm((u - 0.38 - g.d * 0.5) / 0.44), A = g.p[k], B = g.p[(k + 1) % 4], hop = Math.sin(Math.PI * e), jx = wave(t, 12 * g.k, g.a) * 0.0025, jy = wave(t, 12 * g.k, g.a + 0.3) * 0.0025;
        const x = (A[0] + (B[0] - A[0]) * e + jx + hop * Math.cos(g.a) * 0.05) * R, y = (A[1] + (B[1] - A[1]) * e + jy + hop * Math.sin(g.a) * 0.05) * R, z = hop * 26 * g.s;
        const an = g.a + e * TAU, ca = Math.cos(an), sa = Math.sin(an), s = g.s * (1 + hop * 0.35);
        c.beginPath();
        if (pass === 0) { c.fillStyle = 'rgba(0,0,0,0.42)'; c.ellipse(x + 3 + z * 0.5, y + 4 + z * 0.7, 5.4 * s, 2.7 * s, an, 0, TAU); c.fill(); }
        else { c.fillStyle = COL[g.c]; c.ellipse(x, y - z * 0.25, 5.4 * s, 2.6 * s, an, 0, TAU); c.fill(); c.strokeStyle = 'rgba(110,55,15,0.5)'; c.lineWidth = 0.7; c.beginPath(); c.moveTo(x - ca * 4 * s, y - z * 0.25 - sa * 4 * s); c.lineTo(x + ca * 4 * s, y - z * 0.25 + sa * 4 * s); c.stroke(); }
      }
  });
  return (
    <AbsoluteFill style={{background: '#14100e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs>
          <radialGradient id="tb" cx="0.32" cy="0.38" r="0.9"><stop offset="0" stopColor="#4a332a" /><stop offset="0.5" stopColor="#241814" /><stop offset="1" stopColor="#0c0807" /></radialGradient>
          <radialGradient id="skin" cx="0.4" cy="0.35" r="0.75"><stop offset="0" stopColor="#33272a" /><stop offset="0.7" stopColor="#1e1719" /><stop offset="1" stopColor="#120d0e" /></radialGradient>
          <linearGradient id="rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e9a765" /><stop offset="0.4" stopColor="#9c552c" /><stop offset="1" stopColor="#40200f" /></linearGradient>
          <linearGradient id="brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0b0" /><stop offset="0.5" stopColor="#c8923a" /><stop offset="1" stopColor="#6b430f" /></linearGradient>
          <radialGradient id="sh"><stop offset="0.8" stopColor="#000" stopOpacity="0.75" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#tb)" />
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M0 ${i * 135}H${W}`} stroke="#0b0605" strokeWidth={4} opacity={0.6} />)}
        {Array.from({length: 40}, (_, i) => <path key={i} d={`M0 ${i * 27 + 9}C${500} ${i * 27 + ((i * 37) % 22) - 6} ${1200} ${i * 27 + ((i * 53) % 24)} ${W} ${i * 27 + 9}`} stroke="#6b4636" strokeWidth={1.4} fill="none" opacity={0.22} />)}
        <circle cx={CX + 28} cy={CY + 40} r={545} fill="url(#sh)" />
        <circle cx={CX} cy={CY} r={476} fill="url(#rim)" /><circle cx={CX} cy={CY} r={476} fill="none" stroke="#2a130a" strokeWidth={4} />
        {[466, 452, 440].map((r, i) => <circle key={r} cx={CX} cy={CY} r={r} fill="none" stroke={i % 2 ? '#ffce8c' : '#5a2d16'} strokeWidth={2} opacity={0.5} />)}
        {Array.from({length: 16}, (_, i) => <g key={i} transform={`rotate(${i * 22.5} ${CX} ${CY}) translate(${CX} ${CY - 452})`}><circle r={15} fill="#1a0d07" opacity={0.6} cx={3} cy={4} /><circle r={14} fill="url(#brass)" /><path d="M-8 0H8" stroke="#5d3a10" strokeWidth={3.5} transform={`rotate(${i * 41})`} /></g>)}
        <circle cx={CX} cy={CY} r={424} fill="#0d0808" /><circle cx={CX} cy={CY} r={416} fill="url(#skin)" />
        {/* gelombang getaran pada kulit */}
        {Array.from({length: 7}, (_, i) => { const p = (i / 7 + t * 6) % 1; return <circle key={i} cx={CX} cy={CY} r={p * 410} fill="none" stroke="#c99566" strokeWidth={2.5} opacity={0.2 * Math.sin(Math.PI * p)} />; })}
        <path d={`M${CX - 330} ${CY - 180}A376 376 0 0 1 ${CX - 60} ${CY - 370}`} stroke="#fff" strokeWidth={16} strokeLinecap="round" fill="none" opacity={0.045} />
      </svg>
      <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        {/* tangkai gandum di tepi */}
        {[[1790, 1090, -28, 1], [1870, 1080, -14, 0.9], [1690, 1120, -42, 0.85]].map(([x, y, a, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, i * 0.3) * 1.4}) scale(${s})`}>
            <path d="M0 0C6 -120 0 -240 0 -330" stroke="#b9873b" strokeWidth={6} fill="none" />
            {Array.from({length: 9}, (_, j) => [-1, 1].map((d) => <g key={`${j}${d}`} transform={`translate(${d * 9} ${-300 - j * 24}) rotate(${d * 24})`}><path d={`M0 -14L${d * 10} -74`} stroke="#e8c277" strokeWidth={1.8} /><ellipse rx={9.5} ry={21} fill={j % 2 ? '#e0ac4e' : '#f0c56c'} /><path d="M0 -16V14" stroke="#a06a22" strokeWidth={2} /></g>))}
          </g>))}
      </svg>
    </AbsoluteFill>
  );
};
