import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** X-ray akar teratai: enam keping terpisah di atas paksi, benang halus meregang antara keping. */
const RX = 128, RY = 236, TH = 74, N = 6;
const ell = (cx: number, cy: number, rx: number, ry: number, rev = false) => rev ? `M${cx - rx} ${cy}A${rx} ${ry} 0 1 0 ${cx + rx} ${cy}A${rx} ${ry} 0 1 0 ${cx - rx} ${cy}Z` : `M${cx - rx} ${cy}A${rx} ${ry} 0 1 1 ${cx + rx} ${cy}A${rx} ${ry} 0 1 1 ${cx - rx} ${cy}Z`;
const HOLES = [[0, 0, 0.13], ...Array.from({length: 8}, (_, i) => { const a = (i / 8) * TAU + 0.2; return [Math.cos(a) * 0.57, Math.sin(a) * 0.57, i % 2 ? 0.17 : 0.2]; }), ...Array.from({length: 8}, (_, i) => { const a = (i / 8) * TAU + 0.59; return [Math.cos(a) * 0.83, Math.sin(a) * 0.83, 0.055]; })];
const face = (k: number) => ell(0, 0, RX * k, RY * k) + HOLES.map(([x, y, r]) => ell(x * RX * k, y * RY * k, r * RX * k, r * RY * k, true)).join('');
const FACE = face(1);
const TH_ = (() => { const r = mulberry32(17); return Array.from({length: 74}, () => { let x = 0, y = 0; for (let i = 0; i < 40; i++) { const a = r() * TAU, d = Math.sqrt(r()) * 0.94; x = Math.cos(a) * d; y = Math.sin(a) * d; if (HOLES.every((h) => Math.hypot(h[0] - x, h[1] - y) > h[2] + 0.02)) break; } return {x, y, s: r(), w: 0.7 + r() * 1.8, p: r(), l: r()}; }); })();
const rays = (() => { const r = mulberry32(5); return Array.from({length: 90}, (_, i) => ({a: (i / 90) * TAU, r0: 0.66 + r() * 0.1, r1: 0.9 + r() * 0.07})); })();
const motes = (() => { const r = mulberry32(23); return Array.from({length: 80}, () => ({x: r(), y: r() * H, r: 0.8 + r() * 2.6, p: r(), n: 1 + Math.floor(r() * 2)})); })();

export const F195LotusRootThreads: React.FC = () => {
  const t = useT(), c = 0.5 + 0.5 * Math.cos(TAU * t), e = c * c * (3 - 2 * c);
  const gap = (i: number) => TH + 4 + (186 + 18 * wave(t, 2, i * 0.16)) * e, X: number[] = []; let x = 0; for (let i = 0; i < N; i++) { X.push(x); x += gap(i); } const off = 960 - (X[N - 1] + TH) / 2;
  const cy = (i: number) => 450 + 26 * Math.sin((i / (N - 1)) * Math.PI) + wave(t, 1, i * 0.12) * 14 * e, k = (i: number) => 0.8 + 0.2 * Math.sin(((i + 0.8) / (N + 0.6)) * Math.PI);
  return (
    <AbsoluteFill style={{background: '#04121f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.5" cy="0.42" r="0.75"><stop offset="0" stopColor="#0f4a6b" /><stop offset="0.5" stopColor="#08283f" /><stop offset="1" stopColor="#030d18" /></radialGradient>
          <radialGradient id="fc" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="240" gradientTransform="scale(0.55 1)"><stop offset="0" stopColor="#dffcff" stopOpacity="0.88" /><stop offset="0.7" stopColor="#9fe6f5" stopOpacity="0.66" /><stop offset="1" stopColor="#5cc3e0" stopOpacity="0.85" /></radialGradient>
          <linearGradient id="sd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9f7ff" stopOpacity="0.75" /><stop offset="0.5" stopColor="#3aa2c4" stopOpacity="0.25" /><stop offset="1" stopColor="#a9ecfa" stopOpacity="0.7" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#7fe6ff" stopOpacity="0.32" /><stop offset="1" stopColor="#7fe6ff" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g stroke="#7fd6ee" opacity={0.1}>{Array.from({length: 25}, (_, i) => <path key={i} d={`M${i * 80} 0V${H}`} strokeWidth={i % 4 ? 1 : 2.4} />)}{Array.from({length: 14}, (_, i) => <path key={i} d={`M0 ${i * 80 + 20}H${W}`} strokeWidth={i % 4 ? 1 : 2.4} />)}</g>
        <ellipse cx={960} cy={460} rx={980} ry={460} fill="url(#gl)" />
        {motes.map((m, i) => <circle key={i} cx={((m.x + t * m.n) % 1) * (W + 40) - 20} cy={m.y + wave(t, 1, m.p) * 24} r={m.r} fill="#c9f7ff" opacity={0.16 + 0.2 * m.p} />)}
        {Array.from({length: N}, (_, q) => N - 1 - q).map((i) => {
          const px = off + X[i], K = k(i), y = cy(i), nx = i < N - 1 ? off + X[i + 1] : 0, ny = i < N - 1 ? cy(i + 1) : 0, K2 = i < N - 1 ? k(i + 1) : 1, span = nx - px - TH;
          return (
            <g key={i}>
              {/* benang dari muka belakang keping i ke muka depan keping i+1 */}
              {i < N - 1 && span > 3 && TH_.map((h, j) => { const x0 = px + TH + h.x * RX * K, y0 = y + h.y * RY * K, x1 = nx + h.x * RX * K2, y1 = ny + h.y * RY * K2, sag = (10 + 26 * h.s) * e + wave(t, 2, h.p) * 5 * e, br = (((t * 2 + h.p) % 1) + 1) % 1; return <g key={j} fill="none"><path d={`M${x0} ${y0}Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + sag * 2} ${x1} ${y1}`} stroke="#d9fbff" strokeWidth={h.w} opacity={0.32 + 0.4 * h.l} />{h.l > 0.6 && <circle cx={x0 + (x1 - x0) * br} cy={y0 + (y1 - y0) * br + sag * 4 * br * (1 - br)} r={2.8} fill="#fff" opacity={Math.sin(Math.PI * br) * e} />}</g>; })}
              <g transform={`translate(${px} ${y}) scale(${K})`}>
                <path d={FACE} transform={`translate(${TH / K} 0)`} fill="#2f8db0" fillRule="evenodd" opacity={0.45} stroke="#a9ecfa" strokeWidth={2} />
                <path d={`M0 ${-RY}L${TH / K} ${-RY}A${RX} ${RY} 0 0 1 ${TH / K} ${RY}L0 ${RY}A${RX} ${RY} 0 0 0 0 ${-RY}Z`} fill="url(#sd)" stroke="#c9f7ff" strokeWidth={2.4} />
                {HOLES.slice(0, 9).map(([hx, hy, hr], j) => <path key={j} d={`M${hx * RX} ${(hy - hr) * RY}h${TH / K}M${hx * RX} ${(hy + hr) * RY}h${TH / K}`} stroke="#c9f7ff" strokeWidth={1.6} opacity={0.35} />)}
                <path d={FACE} fill="url(#fc)" fillRule="evenodd" stroke="#f2feff" strokeWidth={4} />
                {rays.map((r, j) => <path key={j} d={`M${Math.cos(r.a) * RX * r.r0} ${Math.sin(r.a) * RY * r.r0}L${Math.cos(r.a) * RX * r.r1} ${Math.sin(r.a) * RY * r.r1}`} stroke="#0f5a7c" strokeWidth={1.5} opacity={0.4} />)}
                <path d={ell(0, 0, RX * 0.95, RY * 0.95)} fill="none" stroke="#fff" strokeWidth={2} opacity={0.6} />
              </g>
            </g>
          );
        })}
        {(() => { const s = off - 170 + ((t * 1) % 1) * (X[N - 1] + TH + 340), o = Math.sin(Math.PI * t); return <g opacity={o}><path d={`M${s} 150V790`} stroke="#b9fbff" strokeWidth={4} /><path d={`M${s} 150V790H${s - 130}V150Z`} fill="#7fe6ff" opacity={0.1} /></g>; })()}
        <g stroke="#9fe6f5" strokeWidth={2.4} opacity={0.65}><path d={`M${off - RX} 850H${off + X[N - 1] + TH + RX}M${off - RX} 836v28M${off + X[N - 1] + TH + RX} 836v28`} />{X.map((v, i) => <path key={i} d={`M${off + v} 842v16`} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
