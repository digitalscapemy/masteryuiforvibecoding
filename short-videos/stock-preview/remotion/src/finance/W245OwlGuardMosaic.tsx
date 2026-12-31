import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mozek burung hantu penjaga institusi mencengkam syiling: mata berkelip, jubin sayap gugur dan kembali, kilau menyapu. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const pth = (p: (readonly number[])[], z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const T = 22, CX = 1240, CY = 520;
type C = {x: number; y: number; c: string; k: number; s: number; r: number; q: number};
const pick = (a: string[], v: number) => a[Math.floor(v * a.length) % a.length];
const TS: C[] = (() => { const r = mulberry32(11), o: C[] = []; for (let j = -1; j < 51; j++) for (let i = -1; i < 89; i++) { const x = i * T + T / 2 + (r() - 0.5) * 4, y = j * T + T / 2 + (r() - 0.5) * 4, dx = x - CX, dy = y - CY, ax = Math.abs(dx), v = r(); let c = '', k = 0;
  const ring = Math.hypot(dx, dy), eye = Math.hypot(ax - 92, dy + 210), coin = Math.hypot(dx, dy - 335), head = Math.hypot(dx / 1.12, dy + 190) < 178 || (ax > 70 && ax < 190 && dy > -420 && dy < -250 && dy > -420 + (190 - ax) * 0.9 - 0), body = Math.hypot(dx / 0.86, (dy - 70) / 1.18) < 226, wing = Math.hypot((ax - 205) / 0.5, (dy - 60) / 1.35) < 178 && ax > 128;
  if (coin < 84) { c = coin > 62 ? '#a9741f' : coin > 34 ? pick(['#f5c64a', '#ffd977', '#e8b030'], v) : '#c98f26'; k = 1; }
  else if (ax > 34 && ax < 104 && dy > 268 && dy < 312) { c = pick(['#e8963a', '#d9822a'], v); }
  else if (eye < 78) { c = eye < 30 ? '#14202e' : eye < 56 ? pick(['#ffc93c', '#ffdb70'], v) : pick(['#fffaf0', '#efe4cc'], v); k = eye < 58 ? 2 : 0; }
  else if (ax < 24 && dy > -206 && dy < -124 && ax < (-124 - dy) * 0.42 + 4) c = pick(['#e8963a', '#f2ac52'], v);
  else if (wing) { const b = Math.floor((dy + ax * 0.5) / 44); c = b % 2 ? pick(['#1f5a8a', '#2a6ea6'], v) : pick(['#4a9ac4', '#6fb6d6'], v); k = 3; }
  else if (head) c = dy < -330 || ax > 150 ? pick(['#2a4f7a', '#1f4068'], v) : pick(['#7a96b4', '#8fabc6', '#6a88a8'], v);
  else if (body) c = Math.floor((dy + 400) / 40 + (Math.floor(ax / 44) % 2) * 0.5) % 2 ? pick(['#f3e9d2', '#fffaf0'], v) : pick(['#c9b48a', '#d9c69e'], v);
  else if (ring > 470 && ring < 500) c = pick(['#e8b84a', '#d9a030', '#f5cd72'], v);
  else if (ring < 470) { const a = Math.atan2(dy, dx), g = Math.floor((a / TAU + 0.5) * 24); c = g % 2 ? pick(['#123f5a', '#174b69'], v) : pick(['#1d5a7a', '#23678a'], v); }
  else if (dy > 0 && y > 980) c = Math.floor(x / 66) % 2 ? pick(['#e8b84a', '#f0c866'], v) : pick(['#7a2f3a', '#8f3a46'], v);
  else c = pick(['#e9e0cc', '#f3ecdc', '#ddd2ba', '#efe6d4', '#e3d8c0'], v);
  o.push({x, y, c, k, s: T - 3 - r() * 2, r: (r() - 0.5) * 9, q: r()}); } return o; })();
const sqr = (c: C) => { const h = c.s / 2, a = c.r / 57.3; return pth([[-h, -h], [h, -h], [h, h], [-h, h]].map(([x, y]) => [c.x + x * Math.cos(a) - y * Math.sin(a), c.y + x * Math.sin(a) + y * Math.cos(a)])); };
const GRP: Record<string, string> = {}; TS.forEach((c) => { if (c.k !== 2 && c.k !== 3) GRP[c.c] = (GRP[c.c] ?? '') + sqr(c); });
const WNG = TS.filter((c) => c.k === 3), FALL = WNG.filter((c) => c.q > 0.62), EYE = TS.filter((c) => c.k === 2), SPK = TS.filter((_, i) => i % 8 === 0);
const WG: Record<string, string> = {}; WNG.filter((c) => c.q <= 0.62).forEach((c) => { WG[c.c] = (WG[c.c] ?? '') + sqr(c); });
const STAT = <g>{[...Object.entries(GRP), ...Object.entries(WG)].map(([c, d], i) => <path key={i} d={d} fill={c} />)}</g>;

export const W245OwlGuardMosaic: React.FC = () => {
  const t = useT();
  const bl = Math.max(Math.exp(-(((t - 0.2) / 0.018) ** 2)), Math.exp(-(((t - 0.26) / 0.014) ** 2)), Math.exp(-(((t - 0.78) / 0.018) ** 2)));
  const f = (c: C) => ss(0.3 + (c.q - 0.62) * 0.5, 0.44 + (c.q - 0.62) * 0.5, t) - ss(0.62 + (c.q - 0.62) * 0.45, 0.78 + (c.q - 0.62) * 0.45, t);
  return (
    <AbsoluteFill style={{background: '#b5a88c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {G('gl', '#ffd86a 0 .5', '#ffd86a 1 0')}{G('vg', '#1a1a20 .55 0', '#1a1a20 1 .42')}
        </defs>
        <rect width={W} height={H} fill="#b5a88c" />{STAT}
        {EYE.map((c, i) => { const dy = c.y - (CY - 210), hide = Math.abs(dy) > 58 * (1 - bl); return <path key={i} d={sqr(c)} fill={hide ? '#6a88a8' : c.c} />; })}
        {FALL.map((c, i) => { const u = f(c), y = u * u * (1120 - c.y); return u > 0.99 ? null : <g key={i} transform={`translate(${(c.x > CX ? 1 : -1) * u * 60 * c.q} ${y}) rotate(${u * 220 * (c.q > 0.8 ? 1 : -1)} ${c.x} ${c.y})`}>{u > 0.01 && <path d={sqr(c)} fill="#1a1a20" opacity={0.35} transform="translate(7 10)" />}<path d={sqr(c)} fill={c.c} /></g>; })}
        <circle cx={CX} cy={CY + 335} r={170} fill="url(#gl)" opacity={0.55 + 0.35 * wave(t, 2)} />
        {SPK.map((c, i) => { const v = Math.exp(-(((fr((c.x + c.y * 0.6) / 2500 - t + 0.3) - 0.5) / 0.045) ** 2)); return v > 0.05 && (c.k !== 3 || c.q <= 0.62) ? <path key={i} d={sqr(c)} fill="#fff" opacity={v * 0.55} /> : null; })}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
