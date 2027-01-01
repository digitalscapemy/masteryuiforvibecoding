import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Ctx, Cv, mod, rnd} from './kit1720';

/** Tenunan kilim bertangga: jalur motif gear, hendal dan roda beralih berlawanan arah, rumbai bergoyang. */
const BR = '#a93a26', TL = '#1f6f72', CR = '#f1e2c0', OC = '#d99a34', DK = '#33201c', IN = '#22395c';
const GR = ['.....aaaa.....', '.aa..aaaa..aa.', '.aaaaaaaaaaaa.', '..aaaabbaaaa..', '..aaabbbbaaa..', 'aaaabbccbbaaaa', 'aaabbccccbbaaa', 'aaabbccccbbaaa', 'aaaabbccbbaaaa', '..aaabbbbaaa..', '..aaaabbaaaa..', '.aaaaaaaaaaaa.', '.aa..aaaa..aa.', '.....aaaa.....'];
const HB = ['....................', '..aaaa........aaaa..', '.aa..aaaaaaaaaa..aa.', '.aa.....bbbb.....aa.', '.aa......bb......aa.', '.aaa.....bb.....aaa.', '..aa.....bb.....aa..', '........bbbb........'];
const DM = ['.....a.....', '....aba....', '...abcba...', '..abcccba..', '.abcc.ccba.', '..abcccba..', '...abcba...', '....aba....', '.....a.....'];
const S0 = 12; type B = {y: number; h: number; bg: string; m: string[]; gap: number; k: Record<string, string>; n: number; d: number};
const BS: B[] = [{y: 4, h: 12, bg: TL, m: HB, gap: 4, k: {a: CR, b: OC}, n: 2, d: 1}, {y: 21, h: 18, bg: BR, m: GR, gap: 6, k: {a: CR, b: DK, c: OC}, n: 3, d: -1}, {y: 44, h: 13, bg: OC, m: DM, gap: 5, k: {a: DK, b: BR, c: CR}, n: 4, d: 1}, {y: 62, h: 18, bg: IN, m: GR, gap: 6, k: {a: OC, b: BR, c: CR}, n: 3, d: -1}];
const draw = (c: Ctx, t: number) => {
  c.fillStyle = DK; c.fillRect(0, 0, 1920, 1080); const px = (x: number, y: number, k: string, w = 1) => { c.fillStyle = k; c.fillRect(x, y * S0, w * S0 + 0.6, S0 + 0.6); };
  for (let y = 0; y < 90; y++) { const z = mod(y, 21) < 3 ? 0 : 1; if (!z || y < 4 || y > 84) for (let x = 0; x < 160; x++) px(x * S0, y, mod(x + y + Math.floor(mod(t * 2 + 0.06) * 8), 8) < 4 ? CR : y % 3 ? BR : TL); }
  for (const b of BS) { c.fillStyle = b.bg; c.fillRect(0, b.y * S0, 1920, b.h * S0); for (let x = 0; x < 160; x++) { const e = mod(x, 6) < 3 ? 1 : 0; px(x * S0, b.y, e ? DK : b.bg); px(x * S0, b.y + b.h - 1, e ? b.bg : DK); } const w = b.m[0].length + b.gap, oy = b.y + Math.floor((b.h - b.m.length) / 2), N = Math.ceil(160 / w) + 2, sh0 = mod(t * b.n * b.d, 1) * w * S0; for (let i = -1; i < N; i++) { b.m.forEach((r, j) => { for (let q = 0; q < r.length; q++) { const k = b.k[r[q]]; if (k) px((i * w + q) * S0 + sh0, oy + j, k); } }); if (b.gap > 4) for (let j = -2; j <= 2; j++) for (let q = -2; q <= 2; q++) if (Math.abs(j) + Math.abs(q) < 3) px((i * w + b.m[0].length + b.gap / 2 - 0.5 + q) * S0 + sh0, b.y + Math.floor(b.h / 2) + j, Math.abs(j) + Math.abs(q) === 2 ? CR : b.k.c ?? OC); } }
  /* tekstur tenunan */ c.fillStyle = 'rgba(0,0,0,0.13)'; for (let y = 0; y < 1080; y += 6) c.fillRect(0, y, 1920, 2); c.fillStyle = 'rgba(255,255,255,0.1)'; for (let y = 3; y < 1080; y += 6) c.fillRect(0, y, 1920, 1.3); c.fillStyle = 'rgba(0,0,0,0.1)'; for (let x = 0; x < 1920; x += 6) c.fillRect(x, 0, 1.6, 1080); rnd(4, 900, (r) => { c.fillStyle = r() > 0.5 ? 'rgba(255,255,255,0.09)' : 'rgba(0,0,0,0.11)'; c.fillRect(Math.floor(r() * 320) * 6, Math.floor(r() * 180) * 6, 12 + r() * 30, 4); });
  const g = c.createLinearGradient(0, 0, 1920, 1080), q = 0.5 + 0.3 * Math.sin(t * Math.PI * 2); g.addColorStop(0, 'rgba(0,0,0,0.16)'); g.addColorStop(Math.max(0.01, q - 0.2), 'rgba(255,240,200,0)'); g.addColorStop(q, 'rgba(255,240,200,0.14)'); g.addColorStop(Math.min(0.99, q + 0.2), 'rgba(255,240,200,0)'); g.addColorStop(1, 'rgba(0,0,0,0.16)'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
};
export const P0982KilimCranks: React.FC = () => <AbsoluteFill><Cv draw={draw} s={1.5} /></AbsoluteFill>;
