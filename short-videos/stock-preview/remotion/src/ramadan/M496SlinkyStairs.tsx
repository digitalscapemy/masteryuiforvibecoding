import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Spring pelangi menuruni tangga tanpa henti; kamera mengikut, setiap anak tangga bercorak bintang. */
const SX = 330, SY = 176, N = 44, R = 118, FL = 4, BX = 760, BY = 640, HP = 4.1;
const sm = (x: number) => { const q = Math.min(1, Math.max(0, x)); return q * q * (3 - 2 * q); };
const st = (R0: number, q: number, n: number) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = (i / (n * 2)) * TAU - Math.PI / 2, k = i % 2 ? R0 * q : R0; return `${(Math.cos(a) * k).toFixed(1)} ${(Math.sin(a) * k).toFixed(1)}`; }).join('L') + 'Z';

export const M496SlinkyStairs: React.FC = () => {
  const t = (useT() + 0.115) % 1, u = t * FL, k = Math.floor(u), f = u - k, cam = k + sm(f), DZ = 96;
  // f: 0..1 satu lompatan; gelang ke-i berpindah dari timbunan A ke timbunan B
  const rings = Array.from({length: N}, (_, i) => {
    const p = Math.min(1, Math.max(0, f * 1.95 - (i / (N - 1)) * 0.95)), s = p * p * (3 - 2 * p) * 0.35 + p * 0.65, zA = (N - 1 - i) * HP, zB = i * HP, w = 0.5 - 0.5 * Math.cos(Math.PI * s), hue = k % 2 ? N - 1 - i : i;
    return {i, x: SX * w, y: SY * w - (zA * (1 - s) + zB * s) - Math.sin(Math.PI * s) * 232, a: 180 * s, c: `hsl(${(hue / N) * 330 + 335} 88% ${58}%)`, d: `hsl(${(hue / N) * 330 + 335} 70% 34%)`, s};
  });
  const ox = BX - (cam - k) * SX, oy = BY - (cam - k) * SY;
  const land = Math.exp(-(((f - 0.5) / 0.06) ** 2));
  const half = (r: (typeof rings)[0], front: boolean) => { const rx = R, ry = 34; return <g key={(front ? 'f' : 'b') + r.i} transform={`translate(${r.x.toFixed(1)} ${r.y.toFixed(1)}) rotate(${r.a.toFixed(1)})`}><path d={`M${-rx} 0A${rx} ${ry} 0 0 ${front !== (r.a > 90) ? 0 : 1} ${rx} 0`} stroke={front ? r.d : r.d} strokeWidth={8.5} fill="none" /><path d={`M${-rx} 0A${rx} ${ry} 0 0 ${front !== (r.a > 90) ? 0 : 1} ${rx} 0`} stroke={r.c} strokeWidth={front ? 6 : 4.4} fill="none" opacity={front ? 1 : 0.75} />{front && <path d={`M${-rx * 0.72} ${(r.a > 90 ? -1 : 1) * ry * 0.7}A${rx} ${ry} 0 0 ${r.a > 90 ? 1 : 0} ${-rx * 0.1} ${(r.a > 90 ? -1 : 1) * ry * 0.98}`} stroke="#fff" strokeWidth={2.2} fill="none" opacity={0.75} />}</g>; };
  return (
    <AbsoluteFill style={{background: '#3a1d7a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5a2fb0" /><stop offset=".55" stopColor="#3f1f8a" /><stop offset="1" stopColor="#1d0c4e" /></linearGradient>
          <linearGradient id="tp" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff2df" /><stop offset="1" stopColor="#f3cfae" /></linearGradient><linearGradient id="rs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff8a6a" /><stop offset="1" stopColor="#c9405e" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* lengkung op-art di belakang */}
        <g transform="translate(1290 330)" fill="none">{Array.from({length: 9}, (_, i) => { const q = (i + t * 3) % 9, r = 60 + q * 78; return <path key={i} d={`M${-r} ${r * 1.5}V0C${-r} ${-r * 0.6} ${-r * 0.4} ${-r * 0.72} 0 ${-r * 1.15}C${r * 0.4} ${-r * 0.72} ${r} ${-r * 0.6} ${r} 0V${r * 1.5}`} stroke={(i % 3) === 0 ? '#ff8ac0' : i % 3 === 1 ? '#8a6bff' : '#6fd6ff'} strokeWidth={13} opacity={0.3 * Math.sin((q / 9) * Math.PI)} />; })}</g>
        <g transform={`translate(${ox} ${oy})`}>
          {Array.from({length: 11}, (_, j) => {
            const n = j - 5, x = n * SX, y = n * SY, L = x - 165, ev = ((n + k) % 2 + 2) % 2;
            return (
              <g key={j}>
                <path d={`M${L} ${y + 40}H${L + SX}V${y + 1200}H${L}Z`} fill={ev ? '#e9b48c' : '#dfa27a'} />
                <path d={`M${L} ${y + 40}H${L + SX}V${y + 40 + SY}H${L}Z`} fill="url(#rs)" /><path d={`M${L} ${y + 40}H${L + SX}V${y + 58}H${L}Z`} fill="#7a1f48" opacity={0.35} />
                {[0, 1, 2].map((q) => <g key={q} transform={`translate(${L + 55 + q * 110} ${y + 134})`}><path d={st(46, 0.76, 8)} fill="none" stroke="#ffd9a0" strokeWidth={5} /><path d={st(27, 0.76, 8)} fill={(q + ev) % 2 ? '#ffd45a' : '#fff2df'} /></g>)}
                <path d={`M${L} ${y + 40}H${L + SX}L${L + SX + DZ} ${y + 40 - DZ * 0.62}H${L + DZ}Z`} fill="url(#tp)" /><path d={`M${L + SX} ${y + 40}L${L + SX + DZ} ${y + 40 - DZ * 0.62}V${y + 40 - DZ * 0.62 + SY}L${L + SX} ${y + 40 + SY}Z`} fill="#8f2a5e" /><path d={`M${L} ${y + 40}H${L + SX}`} stroke="#fff" strokeWidth={6} /><path d={`M${L + 26} ${y + 24}H${L + SX - 4}L${L + SX + DZ - 46} ${y + 40 - DZ * 0.5}`} stroke="#e09a78" strokeWidth={3} fill="none" opacity={0.6} />
              </g>
            );
          })}
          <g transform="translate(48 8)">
            <ellipse cx={14} cy={8} rx={132} ry={36} fill="#5b1f3f" opacity={0.4 * (1 - sm((f - 0.55) / 0.4))} /><ellipse cx={SX + 14} cy={SY + 8} rx={132} ry={36} fill="#5b1f3f" opacity={0.4 * sm((f - 0.1) / 0.4)} />
            <g transform={`translate(0 ${land * 3})`}>{(() => { const A = rings.filter((r) => r.s <= 0).sort((a, b) => b.y - a.y), M = rings.filter((r) => r.s > 0 && r.s < 1).sort((a, b) => b.s - a.s), B = rings.filter((r) => r.s >= 1).sort((a, b) => b.y - a.y), all = [...A, ...B, ...M]; return <>{all.map((r) => half(r, false))}{A.map((r) => half(r, true))}{B.map((r) => half(r, true))}{M.map((r) => half(r, true))}</>; })()}</g>
          </g>
        </g>
        <g fill="#fff">{Array.from({length: 26}, (_, i) => <path key={i} transform={`translate(${(i * 377) % 1920} ${(i * 131) % 460}) scale(${0.5 + 0.35 * wave(t, 2, i * 0.19)})`} d="M0 -14L3 -3L14 0L3 3L0 14L-3 3L-14 0L-3 -3Z" opacity={0.55} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
