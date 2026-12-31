import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Skru penghantar dalam tiub kaca serong: bilah lingkaran 3D berputar mendorong biji jagung ke atas dan menuang di hujung. */
const TURN = 6, PITCH = 210, RAD = 150, L0 = -1150, L1 = 640; // koordinat sepanjang paksi x (lokal)
const rnd = mulberry32(294);
const KN = Array.from({length: 6}, () => Array.from({length: 38}, () => ({d: rnd(), o: rnd(), r: 15 + rnd() * 9, a: rnd() * 360, c: Math.floor(rnd() * 4)})));
const OUT = Array.from({length: 90}, () => ({p: rnd(), v: rnd(), o: rnd() - 0.5, k: 5 + Math.floor(rnd() * 3), r: 15 + rnd() * 9, a: rnd() * 360, c: Math.floor(rnd() * 4)}));
const BOK = Array.from({length: 22}, () => ({x: rnd() * W, y: rnd() * H, r: 30 + rnd() * 90, p: rnd()}));
const COL = ['#ffd24a', '#ffbe2e', '#ffe27a', '#f2a31e'];
const Kernel: React.FC<{x: number; y: number; r: number; a: number; c: number; o?: number}> = ({x, y, r, a, c, o = 1}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 20})`} opacity={o}><path d="M0 20C-10 18 -19 4 -18 -7C-17 -18 -8 -20 0 -19C8 -20 17 -18 18 -7C19 4 10 18 0 20Z" fill={COL[c]} stroke="#b36a0c" strokeWidth={2.5} /><path d="M0 18C-5 15 -7 9 -6 5H6C7 9 5 15 0 18Z" fill="#fff3c9" /><ellipse cx={-7} cy={-9} rx={5} ry={4} fill="#fff" opacity={0.7} /></g>;

export const F294AugerScrew: React.FC = () => {
  const t = useT(), adv = t * TURN; // kitaran
  const NQ = 20, first = Math.floor(L0 / PITCH) - 1, last = Math.ceil(L1 / PITCH) + 1;
  // bilah heliks: strip quad; z = cos(fasa)
  type Q = {z: number; el: React.ReactNode}; const qs: Q[] = [];
  for (let k = first; k <= last; k++) for (let i = 0; i < NQ; i++) {
    const u0 = i / NQ, u1 = (i + 1) / NQ, X = (u: number) => (k + u + (adv % 1)) * PITCH, f = (u: number) => u * TAU, x0 = X(u0), x1 = X(u1); if (x1 < L0 || x0 > L1) continue;
    const y0 = -Math.cos(f(u0)), y1 = -Math.cos(f(u1)), z = Math.sin(f((u0 + u1) / 2)), r = 30, sk = 26; // sk = kesan perspektif silang
    const px = (x: number, rr: number, u: number) => x + Math.sin(f(u)) * sk * (rr / RAD), lum = 0.5 + 0.34 * Math.sin(f((u0 + u1) / 2) + 0.9) + (z > 0 ? 0.12 : -0.16);
    const c = [[70, 82, 98], [246, 250, 253]].map((v) => v), col = `rgb(${c[0].map((v, j) => Math.round(v + (c[1][j] - v) * Math.min(1, Math.max(0, lum))))})`;
    qs.push({z, el: <path key={`${k}_${i}`} d={`M${px(x0, r, u0).toFixed(1)} ${(y0 * r).toFixed(1)}L${px(x0, RAD, u0).toFixed(1)} ${(y0 * RAD).toFixed(1)}L${px(x1, RAD, u1).toFixed(1)} ${(y1 * RAD).toFixed(1)}L${px(x1, r, u1).toFixed(1)} ${(y1 * r).toFixed(1)}Z`} fill={col} stroke={col} strokeWidth={1.5} />});
  }
  const rim = (front: boolean) => { let d = ''; for (let k = first; k <= last; k++) { let pen = false; for (let i = 0; i <= NQ; i++) { const u = i / NQ, z = Math.sin(u * TAU), x = (k + u + (adv % 1)) * PITCH + z * 26; if (x < L0 || x > L1 + 20) { pen = false; continue; } if ((z >= -0.001) === front || Math.abs(z) < 0.01) { d += `${pen ? 'L' : 'M'}${x.toFixed(1)} ${(-Math.cos(u * TAU) * RAD).toFixed(1)}`; pen = true; } else pen = false; } } return d; };
  // biji: duduk di separuh bawah tiub, bergerak bersama skru (satu pitch setiap pusingan)
  const kern = (front: boolean) => Array.from({length: last - first + 1}, (_, n) => { const k = first + n, set = KN[(((k - Math.floor(adv)) % 6) + 6) % 6]; return set.map((q, i) => { if ((i % 2 === 0) !== front) return null; const x = (k + 0.14 + q.o * 0.72 + (adv % 1)) * PITCH; if (x < L0 || x > L1 - 6) return null; const y = RAD - 24 - q.d * (40 + (1 - q.o) * 110) + wave(t, TURN * 2, q.a) * 2; return <Kernel key={`${k}_${i}`} x={x} y={y} r={q.r} a={q.a} c={q.c} />; }); });
  return (
    <AbsoluteFill style={{background: '#0f6f7a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="b294" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1fa3a6" /><stop offset=".5" stopColor="#0f7180" /><stop offset="1" stopColor="#073a4c" /></linearGradient>
          <radialGradient id="k294"><stop offset="0" stopColor="#aef0e4" stopOpacity=".2" /><stop offset="1" stopColor="#aef0e4" stopOpacity="0" /></radialGradient>
          <linearGradient id="g294" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity=".5" /><stop offset=".12" stopColor="#fff" stopOpacity=".08" /><stop offset=".22" stopColor="#fff" stopOpacity=".34" /><stop offset=".3" stopColor="#fff" stopOpacity=".04" /><stop offset=".85" stopColor="#05323f" stopOpacity=".14" /><stop offset="1" stopColor="#dffcff" stopOpacity=".42" /></linearGradient>
          <linearGradient id="s294" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4f8fb" /><stop offset=".45" stopColor="#8c9bab" /><stop offset="1" stopColor="#3d4a5a" /></linearGradient>
          <linearGradient id="o294" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff9a6b" /><stop offset=".4" stopColor="#ee5a35" /><stop offset="1" stopColor="#9c2c1c" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#b294)" />
        {BOK.map((b, i) => <circle key={i} cx={b.x + wave(t, 1, b.p) * 26} cy={b.y + wave(t, 1, b.p + 0.25) * 26} r={b.r} fill="url(#k294)" />)}
        {/* biji tumpah dari hujung */}
        <g transform="translate(860 590) rotate(-24)"><g transform="translate(24 34)" opacity={0.25}><rect x={L0} y={-RAD - 26} width={L1 - L0 + 40} height={RAD * 2 + 52} rx={40} fill="#021c26" /></g>
          <rect x={L0} y={-RAD - 16} width={L1 - L0} height={RAD * 2 + 32} fill="#0a4552" opacity={0.6} />
          {qs.filter((q) => q.z < 0).sort((a, b) => a.z - b.z).map((q) => q.el)}<path d={rim(false)} stroke="#2f3c4a" strokeWidth={5} fill="none" />
          {kern(false)}
          <rect x={L0} y={-31} width={L1 - L0 + 60} height={62} fill="url(#s294)" />
          {qs.filter((q) => q.z >= 0).sort((a, b) => a.z - b.z).map((q) => q.el)}<path d={rim(true)} stroke="#fff" strokeWidth={6} fill="none" opacity={0.9} />
          {kern(true)}
          <rect x={L0} y={-RAD - 16} width={L1 - L0} height={RAD * 2 + 32} fill="url(#g294)" /><path d={`M${L0} ${-RAD - 16}H${L1}M${L0} ${RAD + 16}H${L1}`} stroke="#e4fdff" strokeWidth={6} opacity={0.75} />
          {[-760, -200, 360].map((x) => <g key={x}><rect x={x} y={-RAD - 30} width={58} height={RAD * 2 + 60} rx={12} fill="url(#o294)" /><path d={`M${x + 8} ${-RAD - 20}H${x + 50}`} stroke="#ffd0b8" strokeWidth={7} strokeLinecap="round" />{[-RAD - 6, RAD + 6].map((y) => <circle key={y} cx={x + 29} cy={y} r={9} fill="#5a1a10" />)}</g>)}
          <rect x={L1 - 14} y={-RAD - 32} width={44} height={RAD * 2 + 64} rx={12} fill="url(#o294)" /><g transform={`translate(${L1 + 60} 0)`}><rect x={-10} y={-44} width={34} height={88} rx={10} fill="url(#s294)" />{[0, 1, 2, 3].map((i) => { const a = ((i / 4 + adv) % 1) * TAU, y = -Math.cos(a) * 34; return Math.sin(a) > 0 && <circle key={i} cx={24} cy={y} r={7} fill="#28323e" />; })}</g>
        </g>
        {OUT.map((o, i) => { const q = (t * o.k + o.p) % 1, ax = 860 + Math.cos(-0.4189) * (L1 + 34) - Math.sin(-0.4189) * (60 + o.o * 130), ay = 590 + Math.sin(-0.4189) * (L1 + 34) + Math.cos(-0.4189) * (60 + o.o * 130), x = ax + (30 + o.v * 130) * q, y = ay + 20 * q + 900 * q * q; return y < H + 40 && <Kernel key={i} x={x} y={y} r={o.r * Math.min(1, q * 10 + 0.3)} a={o.a + q * 420} c={o.c} />; })}
      </svg>
    </AbsoluteFill>
  );
};
