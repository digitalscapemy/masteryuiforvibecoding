import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {Ctx, mod1} from '../ramadan/M201CompassConstruct';
import {at, E, P, Scene} from './K201ParcelFold';

/** Pop hipnotik: gelung merguez raksasa berpusing atas gril biru elektrik; tanda bakar menyusur gelungan. */
const CX = 960, CY = 540, BL = '#1536ff', K = '#0a0d3a', TN = 5, PITCH = 84;
const st = (g: Ctx) => { g.fillStyle = BL; g.fillRect(0, 0, W, H); for (let i = -14; i < 15; i++) { P(g, `M${CX + i * 74} 0V${H}`, null, K, 20); P(g, `M${CX + i * 74 - 5} 0V${H}`, null, '#5f7bff', 5); } };
const pt = (th: number, rot: number): [number, number] => { const r = 44 + (th / TAU) * PITCH, a = th + rot; return [CX + Math.cos(a) * r, CY + Math.sin(a) * r]; };
const path = (g: Ctx, rot: number, a: number, b: number, c: string, w: number, ox = 0, oy = 0, cap: CanvasLineCap = 'round') => { g.beginPath(); const n = Math.max(4, Math.ceil((b - a) / 0.07)); for (let i = 0; i <= n; i++) { const [x, y] = pt(a + ((b - a) * i) / n, rot); i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy); } g.strokeStyle = c; g.lineWidth = w; g.lineCap = cap; g.lineJoin = 'round'; g.stroke(); };
const dr = (g: Ctx, t: number) => {
  for (let i = 0; i < 9; i++) { const u = mod1(t * 2 + i / 9), R0 = 420 + u * 800; E(g, CX, CY, R0, R0, null, `rgba(255,232,60,${0.8 * (1 - u) * Math.min(1, u * 6)})`, 22 * (1 - u) + 4); } const rot = t * TAU, L = TN * TAU; path(g, rot, 0, L, 'rgba(5,8,50,0.5)', 80, 18, 26); path(g, rot, 0, L, K, 84); path(g, rot, 0, L, '#e0251b', 70); path(g, rot, 0, L, '#ff5236', 44, -6, -8); path(g, rot, 0, L, '#ff8d5c', 15, -14, -17);
  // tanda bakar: selang sudut sama, bergerak sepanjang gelung
  const st0 = 0.36, n = Math.floor(L / st0), o = mod1(t * 4) * st0; for (let i = 0; i < n; i++) { const th = i * st0 + o; if (th > L - 0.1) continue; const [x, y] = pt(th, rot), [x2, y2] = pt(th + 0.02, rot), an = Math.atan2(y2 - y, x2 - x), k = Math.min(1, th * 1.6, (L - th) * 2.4); at(g, x, y, () => P(g, 'M-7 -30C4 -12 4 12 -7 30', null, '#5e0a12', 15 * k), an + 0.35); } // bintik herba
  for (let i = 0; i < 130; i++) { const th = (i / 130) * L, [x, y] = pt(th, rot), q = ((i * 47) % 44) - 22, a = th + rot; E(g, x + Math.cos(a) * q, y + Math.sin(a) * q, 4.4, 4.4, i % 3 ? '#ffe23c' : '#8dff5a'); } for (const e of [0, L]) { const [x, y] = pt(e, rot); E(g, x, y, 24, 24, '#ff8d5c', K, 9); P(g, `M${x - 7} ${y - 7}l14 14m0 -14l-14 14`, null, K, 6, false); }
  // lemon dan daun di empat penjuru, berputar bertentangan
  for (const [x, y, s] of [[170, 160, 1], [1750, 160, -1], [170, 920, -1], [1750, 920, 1]] as const) at(g, x, y, () => { E(g, 9, 14, 124, 124, 'rgba(5,8,50,0.5)'); E(g, 0, 0, 120, 120, '#ffe23c', K, 11); E(g, 0, 0, 98, 98, '#fffbd0'); for (let i = 0; i < 9; i++) at(g, 0, 0, () => P(g, 'M0 -14C-30 -46 -24 -84 0 -90C24 -84 30 -46 0 -14Z', '#ffe23c', '#ffb400', 4), (i * TAU) / 9); E(g, 0, 0, 10, 10, '#fff'); }, s * t * TAU / 9 * 3, 1 + 0.06 * wave(t, 4, x / 900)); 
};
export const K284MerguezCoil: React.FC = () => <Scene st={st} dr={dr} grain={0.04} />;
