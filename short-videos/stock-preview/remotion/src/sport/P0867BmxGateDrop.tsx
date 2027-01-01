import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {arr, bike3, cam, clipP, Ctx, Cv, draw3, mod, P3, poly, sm} from './kit1720';

/** Pop art: pagar mula BMX jatuh dan lapan basikal meluncur menuruni cerun. */
const PK = '#ff3e8f', CY = '#14c4e0', YE = '#ffdd1f', BK = '#16131c';
const z0 = (x: number) => (x < 0 ? 300 : x < 1100 ? 300 * (1 - x / 1100) ** 1.4 : x < 1500 ? 110 * Math.sin(((x - 1100) / 400) * Math.PI) ** 2 : 0);
const draw = (c: Ctx, t: number) => {
  const q = mod(t * 2 + 0.36), cm = cam([380, 0, 190], 0.5 + 0.04 * wave(t, 1), 0.34, 1420, 1250, 900, 560), g = (p: P3[]) => clipP(cm, p), drop = sm(0.16, 0.24, q) * (1 - sm(0.9, 0.99, q));
  const X = arr(45, (i) => -990 + i * 70); for (let i = 0; i < 44; i++) { const a = X[i], b = X[i + 1]; poly(c, g([[a, -700, z0(a)], [b, -700, z0(b)], [b, 700, z0(b)], [a, 700, z0(a)]]), i % 2 ? '#ffe95c' : YE, i % 2 ? '#ffe95c' : YE, 1); for (const s of [-700, 700]) poly(c, g([[a, s, z0(a)], [b, s, z0(b)]]), undefined, BK, 7, false); }
  for (let i = -3; i <= 3; i++) poly(c, g(X.map((x) => [x, i * 175, z0(x) + 1] as P3)), undefined, '#ffffff', 5, false);
  for (let i = 0; i < 44; i += 1) for (let j = 0; j < 20; j++) { const x = X[i] + (j % 2) * 35, y = -680 + j * 71, p = cm([x, y, z0(x) + 2]); if (x > 1000 && x < 1600) { c.fillStyle = PK; c.beginPath(); c.ellipse(p[0], p[1], 15 * p[2], 8 * p[2], 0, 0, 7); c.fill(); } }
  for (const y of [-700, 620]) { poly(c, g([[-60, y, 300], [-60, y + 80, 300], [-60, y + 80, 760], [-60, y, 760]]), CY, BK, 6); } poly(c, g([[-60, -760, 700], [-60, 760, 700], [-60, 760, 850], [-60, -760, 850]]), PK, BK, 7); for (let i = 0; i < 12; i++) poly(c, g([[-59, -720 + i * 124, 720], [-59, -660 + i * 124, 720], [-59, -630 + i * 124, 830], [-59, -690 + i * 124, 830]]), '#fff');
  [0, 1, 2, 3].forEach((i) => { const on = q > 0.02 + i * 0.045 && q < 0.5; const r = cm([-50, 540, 660 - i * 84]); c.fillStyle = BK; c.beginPath(); c.arc(r[0], r[1], 44 * r[2], 0, 7); c.fill(); c.fillStyle = on ? (i === 3 ? '#3ddc5b' : '#ff3b30') : '#58525f'; c.beginPath(); c.arc(r[0], r[1], 33 * r[2], 0, 7); c.fill(); });
  const bs = arr(8, (i) => { const k = Math.max(0, q - 0.2 - ((i * 5) % 8) * 0.008), x = q > 0.84 ? -950 + 910 * sm(0.84, 0.99, q) : -40 + k * k * 5200 * (1 - 0.05 * ((i * 3) % 5)), y = -612 + i * 175; return {i, x, y}; });
  const vis = (x: number) => x < 2500, gate = (x: number): void => { for (let i = 0; i < 8; i++) { const y = -690 + i * 173, h = 150 * (1 - drop), d = 150 * drop; poly(c, g([[x, y, 300], [x, y + 158, 300], [x + d, y + 158, z0(x + d) + h + 4], [x + d, y, z0(x + d) + h + 4]]), i % 2 ? '#fff' : CY, BK, 6); } };
  const seg = bs.filter((b) => vis(b.x)).sort((a, b) => a.x - b.x).map((b) => { const e = b.x + 90, pt = Math.atan2(z0(e) - z0(b.x - 60), 150); return bike3({x: b.x - 130 * Math.min(1, Math.max(0, 1 - b.x / 300)), y: b.y, z: z0(b.x - 60) + 4, pitch: pt, kind: 'bmx', s: 1.15, a: (b.x + 40) / 72 * 57.3, k: ((b.x + 40) / 72) * 24, n: 10, c: {f: [PK, CY, '#ffffff', '#7c4dff', '#ff8a1f', '#22c55e', PK, CY][b.i], tire: BK, rim: YE, sp: '#fff', seat: BK, bar: '#fff'}}); });
  if (q < 0.3 || q > 0.88) gate(10); seg.forEach((s) => draw3(c, s, cm, {ink: BK, iw: 3, hi: 0.35})); if (q >= 0.3 && q <= 0.88) gate(10);
};
export const P0867BmxGateDrop: React.FC = () => { const t = useT(); return <AbsoluteFill style={{background: CY}}><svg viewBox="0 0 1920 1080" width={W} height={H} style={{position: 'absolute'}}><defs><pattern id="d" width={38} height={38} patternUnits="userSpaceOnUse" patternTransform={`rotate(20)`}><circle cx={19} cy={19} r={9} fill="#7be9f7" /></pattern></defs><rect width={W} height={H} fill="url(#d)" /><g transform={`translate(1500 330) rotate(${t * 60})`}>{arr(12, (i) => <path key={i} d="M0 0L-90 -900H90Z" fill="#fff" opacity={0.35} transform={`rotate(${i * 30})`} />)}</g></svg><Cv draw={draw} /></AbsoluteFill>; };
