import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro bawah tanah: manik hidrogel jernih menyerap air dan mengembang, kemudian mengecut sambil memberi air kepada akar. */
const r0 = mulberry32(392);
const top = (x: number) => 330 + 24 * Math.sin(x / 260) + 9 * Math.sin(x / 70);
const BEAD = (() => { const o: {x: number; y: number; r: number; p: number; d: number}[] = []; let n = 0; while (o.length < 34 && n++ < 6000) { const x = 60 + r0() * (W - 120), y = 470 + r0() * 560, r = 34 + r0() * r0() * 62; if (o.every((q) => Math.hypot(q.x - x, q.y - y) > (q.r + r) * 1.02 + 6)) o.push({x, y, r, p: x / 2600 + y / 2100, d: r0()}); } return o; })();
const CRUMB = Array.from({length: 560}, () => { const x = r0() * W, y = top(x) + r0() ** 0.8 * (H - 320), s = 6 + r0() * 26, n = 7, p = Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, q = s * (0.7 + r0() * 0.5); return `${(x + Math.cos(a) * q).toFixed(1)} ${(y + Math.sin(a) * q * 0.86).toFixed(1)}`; }); return {d: `M${p.join('L')}Z`, y, x, s, c: Math.floor(r0() * 5)}; }).sort((a, b) => a.s - b.s);
const COL = ['#3a2318', '#4d2f20', '#62402b', '#7a5238', '#2b1911'];
type Pt = [number, number];
const ROOT = Array.from({length: 11}, (_, i) => { const x = 960 + (i - 5) * 13, sp = (i - 5) * 165 + (r0() - 0.5) * 60, l = 640 - Math.abs(i - 5) * 52 + r0() * 60; return [[x, top(960) - 10], [x + sp * 0.18, top(960) + l * 0.32], [x + sp * 0.8, top(960) + l * 0.5], [x + sp * 1.12, top(960) + l]] as Pt[]; });
const at = (p: Pt[], u: number): Pt => { const v = 1 - u; return [0, 1].map((k) => v ** 3 * p[0][k] + 3 * v * v * u * p[1][k] + 3 * v * u * u * p[2][k] + u ** 3 * p[3][k]) as Pt; };

export const F392GelBeads: React.FC = () => {
  const t = useT();
  const size = (b: typeof BEAD[0]) => { const v = 0.5 - 0.5 * Math.cos(TAU * (t * 1 - b.p)); return 0.56 + 0.44 * v * v * (3 - 2 * v); };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d8f0ea" /><stop offset="1" stopColor="#f6f3da" /></linearGradient><linearGradient id="so" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a3a27" /><stop offset="1" stopColor="#1f120c" /></linearGradient>
        <radialGradient id="gb" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#c9fff4" stopOpacity="0.5" /><stop offset="0.6" stopColor="#58d6d6" stopOpacity="0.5" /><stop offset="0.88" stopColor="#1c96a8" stopOpacity="0.78" /><stop offset="1" stopColor="#0d5f78" stopOpacity="0.92" /></radialGradient>
        <radialGradient id="ca" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#f3fff6" stopOpacity="0.95" /><stop offset="1" stopColor="#a5fff0" stopOpacity="0" /></radialGradient>
        <radialGradient id="wt"><stop offset="0" stopColor="#0f3b40" stopOpacity="0.75" /><stop offset="0.7" stopColor="#0f3b40" stopOpacity="0.45" /><stop offset="1" stopColor="#0f3b40" stopOpacity="0" /></radialGradient>
        <radialGradient id="vg" cx="0.5" cy="0.55" r="0.75"><stop offset="0.5" stopColor="#120904" stopOpacity="0" /><stop offset="1" stopColor="#120904" stopOpacity="0.7" /></radialGradient>
        <clipPath id="cs"><path d={'M' + Array.from({length: 49}, (_, i) => `${i * 40} ${top(i * 40)}`).join('L') + `L${W} ${H}L0 ${H}Z`} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#sk)" />
      {Array.from({length: 12}, (_, i) => <circle key={i} cx={(i * 397) % W} cy={60 + ((i * 131) % 230)} r={26 + ((i * 17) % 50)} fill="#fff" opacity={0.3 + 0.12 * wave(t, 1, i * 0.2)} />)}
      <g clipPath="url(#cs)"><rect y={280} width={W} height={800} fill="url(#so)" />{CRUMB.map((c, i) => <g key={i}><path d={c.d} fill="#150b06" opacity={0.6} transform="translate(3 5)" /><path d={c.d} fill={COL[c.c]} /><circle cx={c.x - c.s * 0.25} cy={c.y - c.s * 0.3} r={c.s * 0.2} fill="#b98a62" opacity={0.35} /></g>)}</g>
      {/* akar + air mengalir naik */}
      {ROOT.map((p, i) => <g key={i}><path d={`M${p[0]}C${p[1]} ${p[2]} ${p[3]}`} stroke="#1a0d07" strokeWidth={i === 5 ? 26 : 17} fill="none" opacity={0.5} transform="translate(5 7)" strokeLinecap="round" /><path d={`M${p[0]}C${p[1]} ${p[2]} ${p[3]}`} stroke="#e6cfa0" strokeWidth={i === 5 ? 21 : 13} fill="none" strokeLinecap="round" /><path d={`M${p[0]}C${p[1]} ${p[2]} ${p[3]}`} stroke="#fff6da" strokeWidth={i === 5 ? 8 : 5} fill="none" strokeLinecap="round" transform="translate(-3 -2)" />
        {[0.3, 0.44, 0.58, 0.72, 0.86].map((u, k) => [-1, 1].map((d) => { const [x, y] = at(p, u); return <path key={`${k}${d}`} d={`M${x} ${y}q${d * 26} ${8 + k * 3} ${d * (44 + ((k * 7 + i * 5) % 26))} ${34 + ((i * 11 + k * 3) % 20)}`} stroke="#f1dfb8" strokeWidth={3.4} fill="none" strokeLinecap="round" />; }))}
        {[0, 1, 2, 3].map((k) => { const u = (t * 2 + k / 4 + i * 0.17) % 1, [x, y] = at(p, 1 - u); return <circle key={k} cx={x} cy={y} r={7.5 * Math.sin(Math.PI * u)} fill="#5fe6ea" stroke="#e6ffff" strokeWidth={2} />; })}</g>)}
      {/* manik */}
      {BEAD.map((b, i) => {
        const s = size(b), r = b.r * s, out = 1 - s, rot = b.d * 360;
        return (
          <g key={i} transform={`translate(${b.x} ${b.y})`}>
            <circle r={b.r * 1.32} fill="url(#wt)" /><ellipse cx={6} cy={r * 0.86} rx={r * 0.9} ry={r * 0.24} fill="#0d0603" opacity={0.6} />
            {[0, 1, 2, 3].map((k) => { const u = (t * 3 + k / 4 + b.d) % 1, a = rot + k * 1.7; return <circle key={k} cx={Math.cos(a) * (r + u * 34)} cy={Math.sin(a) * (r + u * 34)} r={6 * Math.sin(Math.PI * u) * Math.min(1, out * 3)} fill="#8ff6f2" opacity={0.85} />; })}
            <circle r={r} fill="url(#gb)" /><ellipse cx={r * 0.2} cy={r * 0.4} rx={r * 0.62} ry={r * 0.42} fill="url(#ca)" opacity={0.8} transform="rotate(-28)" />
            <circle r={r * 0.95} fill="none" stroke="#e2fffb" strokeWidth={Math.max(2, r * 0.045)} opacity={0.55} />
            <path d={`M${-r * 0.66} ${-r * 0.24}A${r * 0.72} ${r * 0.72} 0 0 1 ${-r * 0.1} ${-r * 0.7}`} stroke="#fff" strokeWidth={r * 0.17} fill="none" strokeLinecap="round" opacity={0.95} /><circle cx={r * 0.24} cy={-r * 0.64} r={r * 0.075} fill="#fff" />
          </g>
        );
      })}
      {/* permukaan: tunas */}
      <path d={'M' + Array.from({length: 49}, (_, i) => `${i * 40} ${top(i * 40)}`).join('L')} stroke="#7a5238" strokeWidth={13} fill="none" />
      <g transform={`translate(960 ${top(960) + 4}) rotate(${wave(t, 1) * 1.6})`}><path d="M-9 0C-10 -60 -6 -110 -2 -170H6C8 -110 10 -60 12 0Z" fill="#7cb342" />{[[-62, -70, 1.1], [60, -92, 1.14], [-34, -140, 0.92], [36, -152, 0.9], [2, -166, 0.7]].map(([a, y, s], i) => <g key={i} transform={`translate(2 ${y}) rotate(${a + wave(t, 2, i * 0.2) * 3}) scale(${s})`}><path d="M0 0C-38 -30 -36 -92 0 -124C36 -92 38 -30 0 0Z" fill={i % 2 ? '#558b2f' : '#689f38'} /><path d="M0 0C38 -30 36 -92 0 -124Z" fill="#aed581" opacity={0.75} /><path d="M0 0V-108" stroke="#f1f8e9" strokeWidth={3} /></g>)}</g>
      <rect width={W} height={H} fill="url(#vg)" clipPath="url(#cs)" />
    </svg>
  );
};
