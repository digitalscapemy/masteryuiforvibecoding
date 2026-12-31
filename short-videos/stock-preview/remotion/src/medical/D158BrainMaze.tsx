import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** Labirin timbul berbentuk otak: cahaya jingga mencari jalan dari pintu masuk hingga ke pusat, meninggalkan jejak. */
const C = 21, RW = 15, S = 56, X0 = 1210 - (C * S) / 2, Y0 = 510 - (RW * S) / 2, R = mulberry32(1583);
const inside = (c: number, r: number) => { const x = (c + 0.5 - C / 2) / (C / 2), y = (r + 0.5 - RW / 2) / (RW / 2); if (r >= RW - 3) return (c >= 11 && c <= 16 && r === RW - 3) || (c >= 11 && c <= 13); const e = (x / 0.99) ** 2 + ((y + 0.16) / 0.86) ** 2, b = 0.05 * Math.cos(Math.atan2(y, x) * 9); return e < 1 + b && !(x < -0.2 && y > 0.52); };
const id = (c: number, r: number) => r * C + c, cells: number[] = []; for (let r = 0; r < RW; r++) for (let c = 0; c < C; c++) if (inside(c, r)) cells.push(id(c, r));
const SET = new Set(cells), open = new Set<string>(), par = new Map<number, number>(), START = id(12, RW - 1);
{ const st = [START]; par.set(START, -1); while (st.length) { const k = st[st.length - 1], c = k % C, r = Math.floor(k / C), nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => c + a >= 0 && c + a < C && r + b >= 0 && r + b < RW).map(([a, b]) => id(c + a, r + b)).filter((n) => SET.has(n) && !par.has(n)); if (!nb.length) { st.pop(); continue; } const n = nb[Math.floor(R() * nb.length)]; par.set(n, k); open.add(`${Math.min(k, n)}-${Math.max(k, n)}`); st.push(n); } }
const dist = (k: number) => { let d = 0, p = k; while (par.get(p)! >= 0) { p = par.get(p)!; d++; } return d; };
const GOAL = cells.filter((k) => { const c = k % C, r = Math.floor(k / C); return par.has(k) && Math.abs(c - 9) < 6 && Math.abs(r - 5) < 4; }).sort((a, b) => dist(b) - dist(a))[0];
const PATH: number[][] = []; { let p = GOAL; while (p >= 0) { PATH.unshift([X0 + ((p % C) + 0.5) * S, Y0 + (Math.floor(p / C) + 0.5) * S]); p = par.get(p)!; } PATH.unshift([PATH[0][0], PATH[0][1] + S * 1.6]); }
const WALL: string[] = []; for (const k of cells) { const c = k % C, r = Math.floor(k / C), x = X0 + c * S, y = Y0 + r * S, hv = (n: number, ok: boolean) => !ok || !SET.has(n) || !open.has(`${Math.min(k, n)}-${Math.max(k, n)}`); if (hv(id(c + 1, r), c + 1 < C)) WALL.push(`M${x + S} ${y}V${y + S}`); if (k !== START && hv(id(c, r + 1), r + 1 < RW)) WALL.push(`M${x} ${y + S}H${x + S}`); if (!SET.has(id(c - 1, r)) || c === 0) WALL.push(`M${x} ${y}V${y + S}`); if (r === 0 || !SET.has(id(c, r - 1))) WALL.push(`M${x} ${y}H${x + S}`); }
const WD = WALL.join(''), FD = cells.map((k) => `M${X0 + (k % C) * S} ${Y0 + Math.floor(k / C) * S}h${S}v${S}h-${S}Z`).join(''), N = PATH.length - 1;
export const D158BrainMaze: React.FC = () => {
  const t0 = (useT() + 0.7) % 1, go = Math.min(1, t0 / 0.8), e = go * go * (3 - 2 * go), hd = e * N, tl = t0 < 0.86 ? 0 : ((t0 - 0.86) / 0.14) ** 1.4 * N, i = Math.min(N - 1, Math.floor(hd)), f = hd - i, hx = PATH[i][0] + (PATH[i + 1][0] - PATH[i][0]) * f, hy = PATH[i][1] + (PATH[i + 1][1] - PATH[i][1]) * f, win = Math.exp(-(((t0 - 0.83) / 0.03) ** 2)), ho = t0 > 0.86 ? Math.max(0, 1 - (t0 - 0.86) / 0.1) : Math.min(1, t0 / 0.03);
  const pts: number[][] = []; const j = Math.min(N - 1, Math.floor(tl)), g = tl - j; pts.push([PATH[j][0] + (PATH[j + 1][0] - PATH[j][0]) * g, PATH[j][1] + (PATH[j + 1][1] - PATH[j][1]) * g]); for (let q = j + 1; q <= i; q++) pts.push(PATH[q]); pts.push([hx, hy]);
  const pd = `M${pts.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')}`, [gx, gy] = PATH[N];
  return (
    <AbsoluteFill style={{background: '#eceaf0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbfafc" /><stop offset="0.6" stopColor="#e8e6ee" /><stop offset="1" stopColor="#cbc7d8" /></linearGradient>
          <linearGradient id="fl" gradientUnits="userSpaceOnUse" x1="640" y1="100" x2="1800" y2="980"><stop offset="0" stopColor="#dcd8e6" /><stop offset="1" stopColor="#b9b3cc" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#fff2cc" /><stop offset="0.16" stopColor="#ffc169" stopOpacity="0.85" /><stop offset="0.5" stopColor="#ff9a3d" stopOpacity="0.28" /><stop offset="1" stopColor="#ff9a3d" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <path d={FD} fill="#8b84a6" stroke="#8b84a6" strokeWidth={26} strokeLinejoin="round" opacity={0.28} transform="translate(26 36)" /><path d={FD} fill="#fff" stroke="#ffffff" strokeWidth={30} strokeLinejoin="round" /><path d={FD} fill="url(#fl)" stroke="url(#fl)" strokeWidth={3} />
        {[12, 8, 4].map((o) => <path key={o} d={WD} stroke="#6f6791" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.13} transform={`translate(${o} ${o * 1.35})`} />)}
        <circle cx={gx} cy={gy} r={24 + 5 * win} fill="#fff" /><path d="M0 13C-15 2 -13 -13 -5 -13C-2 -13 0 -9 0 -7C0 -9 2 -13 5 -13C13 -13 15 2 0 13Z" transform={`translate(${gx} ${gy}) scale(${1.15 + 0.5 * win})`} fill="#f0783c" />
        <path d={pd} stroke="#ff9a3d" strokeWidth={40} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.2} /><path d={pd} stroke="#ff8a2e" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" fill="none" /><path d={pd} stroke="#ffe0ac" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d={WD} stroke="#c9c4d8" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" fill="none" transform="translate(1.5 3)" /><path d={WD} stroke="#ffffff" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <g opacity={ho}><circle cx={hx} cy={hy} r={120} fill="url(#gl)" /><circle cx={hx} cy={hy} r={14} fill="#fffaf0" /></g>
        {[0, 1].map((q) => { const u = Math.min(1, Math.max(0, (t0 - 0.8 - q * 0.03) / 0.12)); return u > 0 && u < 1 ? <circle key={q} cx={gx} cy={gy} r={24 + u * 260} fill="none" stroke="#ff9a3d" strokeWidth={8 * (1 - u)} opacity={1 - u} /> : null; })}
      </svg>
    </AbsoluteFill>
  );
};
