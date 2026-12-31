import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mozek batu bebiri jantan: tesserae mengikut lengkung tanduk pilin, kilau menyapu permukaan, jalur warna mengalir sepanjang tanduk. */
const CX = 1270, CY = 540, r = mulberry32(100);
type C3 = [number, number, number];
const inE = (x: number, y: number, a: number, b: number) => (x / a) ** 2 + (y / b) ** 2 < 1;
const TERR: C3 = [186, 88, 54], OCH: C3 = [222, 164, 78], CRM: C3 = [240, 226, 196], WHT: C3 = [250, 243, 226], BRN: C3 = [96, 58, 40], BLK: C3 = [44, 34, 36], BLU: C3 = [58, 104, 140], TEA: C3 = [92, 150, 152], GRY: C3 = [196, 186, 166];
/** Pulang warna asas, sudut jubin, dan koordinat tanduk (>=0) untuk jalur mengalir. */
const at = (px: number, py: number): {c: C3; a: number; h: number} => {
  const x = px - CX, y = py - CY, ax = Math.abs(x), s = x < 0 ? -1 : 1;
  // muka
  const fw = y < -60 ? 122 - (y + 60) * -0.1 : 122 - (y + 60) * 0.19;
  const face = y > -190 && y < 268 && ax < (y < -130 ? Math.sqrt(Math.max(0, 1 - ((y + 130) / 62) ** 2)) * 116 : y > 206 ? Math.sqrt(Math.max(0, 1 - ((y - 206) / 62) ** 2)) * 72 : fw);
  if (face) {
    if (Math.hypot(ax - 72, y + 34) < 15) return {c: BLK, a: 0, h: -1};
    if (Math.hypot(ax - 72, y + 34) < 34) return {c: Math.hypot(ax - 72, y + 34) < 25 ? [246, 206, 96] : [58, 34, 26], a: Math.atan2(y + 34, ax - 72) * s, h: -1};
    if (ax > 24 && ax < 50 && y > 166 && y < 192) return {c: BLK, a: 0.5 * s, h: -1};
    if (y > 214 && y < 228 && ax < 46) return {c: BRN, a: 0, h: -1};
    if (ax < 9 && y > 190 && y < 226) return {c: BRN, a: 1.57, h: -1};
    if (y > 140) return {c: [232, 190, 164], a: x * 0.004, h: -1};
    if (y < -120) { const k = Math.sin(x / 17) * Math.cos((y + 120) / 15); return {c: k > 0 ? CRM : GRY, a: Math.atan2(y + 100, x), h: -1}; }
    return {c: ax < 26 - y * 0.05 ? WHT : ax > fw - 24 ? [86, 52, 38] : ax > fw - 52 ? [122, 76, 52] : [148, 96, 66], a: 1.57 + x * 0.0016, h: -1};
  }
  // tanduk: pilin logaritma berpusat di sisi kepala
  const hx = ax - 262, hy = y + 34, R = Math.hypot(hx, hy), th = Math.atan2(hy, hx);
  if (inE(ax - 158, y - 14 - (ax - 158) * 0.35, 54, 20)) return {c: inE(ax - 158, y - 14 - (ax - 158) * 0.35, 34, 10) ? [226, 160, 134] : [122, 76, 52], a: 0.35 * s, h: -1};
  if (R < 262 && R > 30) {
    // lengan pilin terbuka: hujung luar melekat di atas kepala, melengkung keluar, turun dan masuk
    const K = 0.3, ph = Math.log(R / 30) / K, turn = (((ph + th - 1.75) / TAU) % 1 + 1) % 1, ed = turn < 0.075 || turn > 0.575;
    if (turn < 0.65 && ph + th - 1.75 < TAU) return {c: ed ? [84, 48, 30] : OCH, a: (th + 1.57 - 0.29) * s, h: ed ? -1 : 1 + (ph - th) / TAU};
  }
  // bulu badan
  if (y > 150 && ax < 330 - (y - 150) * -0.45 && ax > 60) { const k = Math.sin((x + y * 0.6) / 26) + Math.cos((y - x * 0.4) / 24); return {c: k > 0.5 ? WHT : k > -0.5 ? CRM : GRY, a: Math.atan2(Math.sin(y / 40), Math.cos(x / 40)), h: -1}; }
  if (y > 240) { const k = Math.sin((x + y * 0.6) / 26) + Math.cos((y - x * 0.4) / 24); if (ax < 370 + (y - 240) * 0.3) return {c: k > 0.4 ? WHT : k > -0.5 ? CRM : GRY, a: k, h: -1}; }
  // latar bulat
  const D = Math.hypot(x, y);
  if (D < 462) return {c: r() > 0.86 ? TEA : BLU, a: Math.atan2(y, x) + 1.57, h: -1};
  if (D < 492) return {c: CRM, a: Math.atan2(y, x) + 1.57, h: -1};
  if (D < 520) return {c: Math.floor(((Math.atan2(y, x) + Math.PI) / TAU) * 72) % 2 ? TERR : OCH, a: Math.atan2(y, x) + 1.57, h: -1};
  // bingkai tepi + latar krim polos
  const e = Math.min(px, W - px, py, H - py);
  if (e < 26) return {c: BRN, a: 0, h: -1};
  if (e < 78) { const q = (px + py) % 104; return {c: q < 52 ? TERR : BLU, a: 0, h: -1}; }
  if (e < 100) return {c: OCH, a: 0, h: -1};
  return {c: [232, 218, 188], a: Math.sin(px / 300) * 0.12, h: -1};
};
type T = {x: number; y: number; d: string; c: C3; h: number; v: number; n: number};
const SZ = 17;
const TES: T[] = (() => { const o: T[] = []; for (let j = 0; j * SZ < H + SZ; j++) for (let i = 0; i * SZ < W + SZ; i++) { const x = i * SZ + (j % 2) * 6 + (r() - 0.5) * 4, y = j * SZ + (r() - 0.5) * 5, q = at(x, y), h = SZ * 0.445, a = q.a % (Math.PI / 2), c = Math.cos(a), s = Math.sin(a); const p = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => { const z = h * (0.86 + r() * 0.2); return `${(x + (u * c - v * s) * z).toFixed(1)} ${(y + (u * s + v * c) * z).toFixed(1)}`; }); o.push({x, y, d: `M${p.join('L')}Z`, c: q.c, h: q.h, v: 0.88 + r() * 0.24, n: r()}); } return o; })();
const HP: C3[] = [OCH, [246, 212, 138], OCH, [178, 104, 48], [226, 150, 70], OCH];

export const F100RamMosaic: React.FC = () => {
  const t = useT(), by = new Map<string, string>();
  TES.forEach((q) => {
    let c = q.c;
    if (q.h >= 0 || q.h < -1.5) { const u = (((q.h * 3 - t * 3) % 1) + 1) % 1 * (HP.length - 1), i = Math.floor(u), f = Math.min(1, Math.max(0, (u - i - 0.35) / 0.3)); c = HP[i].map((v, k) => v + (HP[i + 1][k] - v) * f) as C3; }
    const d = (q.x * 0.8 + q.y * 0.6) / 1900, sw = Math.pow(Math.max(0, wave(t, 1, -d * 1.1)), 7), tw = Math.pow(Math.max(0, wave(t, 1 + Math.floor(q.n * 3), q.n * 7)), 14), l = q.v * (0.92 + sw * 0.2) + tw * 0.16, w = sw * 0.3 * q.n + tw * 0.2;
    const k = 'rgb(' + c.map((v) => Math.round(Math.min(255, (v + (255 - v) * w) * l) / 6) * 6).map((v) => Math.min(255, v)).join(',') + ')';
    by.set(k, (by.get(k) ?? '') + q.d);
  });
  const all = React.useMemo(() => TES.map((q) => q.d).join(''), []);
  return (
    <AbsoluteFill style={{background: '#8a7c66'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="v" cx="0.5" cy="0.45" r="0.8"><stop offset="0.5" stopColor="#2a1a10" stopOpacity="0" /><stop offset="1" stopColor="#2a1a10" stopOpacity="0.42" /></radialGradient>
          <linearGradient id="gr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a89a80" /><stop offset="1" stopColor="#6e614e" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#gr)" />
        <path d={all} fill="#3a2f26" opacity={0.55} transform="translate(2.4 3)" />
        {[...by].map(([c, d]) => <path key={c} d={d} fill={c} />)}
        <path d={all} fill="none" stroke="#fff" strokeWidth={1.2} opacity={0.22} transform="translate(-0.8 -0.8)" />
        <rect width={W} height={H} fill="url(#v)" />
      </svg>
    </AbsoluteFill>
  );
};
