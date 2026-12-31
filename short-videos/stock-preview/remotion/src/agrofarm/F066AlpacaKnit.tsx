import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kain kait fair isle: baris alpaka berjalan merentas jahitan V, corak bertentangan arah, jalur krim kosong di tengah. */
const CW = 24, CH = 20, NX = 81, NY = 55;
const A0 = ['..X.X...........', '..XXX...........', '.XXXX...........', '.XoXX...........', 'XXXXX...........', '..XXX...........', '...XX...........', '...XXXXXXXXXX...', '...XXXXRRRXXXXX.', '...XXXXRRRXXX.X.', '...XXXXRRRXXX...', '....XXXXXXXXX...', '....XXX..XXXX...'];
const LEG = [['....X.X..X..X...', '....X.X..X..X...', '....X.X..X..X...'], ['....X..X..XX....', '...X...X..X.X...', '...X...X.X..X...']];
const TREE = ['....X....', '...XXX...', '..XXXXX..', '...XXX...', '..XXXXX..', '.XXXXXXX.', '..XXXXX..', '.XXXXXXX.', 'XXXXXXXXX', '....r....', '....r....'];
const C = {cream: [240, 228, 204], red: [178, 44, 46], navy: [31, 45, 84], gold: [223, 160, 60], white: [252, 246, 232], teal: [44, 116, 116]};
type Col = number[];
const at = (s: string[], x: number, y: number) => s[y]?.[x] ?? '.';
const md = (a: number, n: number) => ((a % n) + n) % n;
/** Warna sel (kolum, baris) dengan anjakan corak s (integer). */
const cell = (x: number, y: number, sh: (k: number) => number): Col => {
  const v = y > 27 ? 54 - y : y;
  if (v === 0 || v === 1) return C.red;
  if (v < 7) { const q = md(x + sh(2), 8), k = v - 2; return Math.abs(q - 4) === k || Math.abs(q - 4) === k - 1 ? C.gold : C.navy; }
  if (v === 7) return C.red;
  if (v === 20) return C.red;
  if (v > 7 && v < 20 && y > 27) { const q = md(x + sh(3), 15), h = at(TREE, q - 3, y - 35); if (h === 'X') return C.teal; if (h === 'r') return C.gold; return md(x * 7 + y * 5, 23) === 0 && q > 12 ? C.white : [54, 66, 104]; }
  if (v === 21) return md(x + sh(1), 2) ? C.navy : C.cream;
  if (v === 22) return md(x, 4) === 0 ? C.gold : C.cream;
  return C.cream;
};
const r = mulberry32(66);
const JIT = Array.from({length: NX * NY}, () => 0.95 + r() * 0.1);
const ALP = (x: number, y: number, s: number, f: number): Col | null => { const q = md(x - s, 20), k = y - 5; const c = k < 13 ? at(A0, 15 - q, k) : at(LEG[f], 15 - q, k - 13); return c === 'X' ? C.white : c === 'R' ? C.gold : c === 'o' ? C.navy : null; };
const FUZ = Array.from({length: 520}, () => ({x: r() * W, y: r() * H, l: 6 + r() * 20, a: r() * 360, o: 0.1 + r() * 0.25}));

export const F066AlpacaKnit: React.FC = () => {
  const t = useT();
  // 20 anjakan sel setiap loop; setiap langkah disilang pudar
  const p = t * 20, st = Math.floor(p), u = Math.min(1, Math.max(0, (p - st - 0.4) / 0.5)), e = u * u * (3 - 2 * u);
  const grab = (x: number, y: number, k: number): Col => {
    const row = y < 27;
    if (row && y > 4 && y < 21) { const b = ALP(x, y + 0, k, k % 2); if (b) return b; if (y > 7 && y < 20) return [164, 38, 42]; }
    // tempoh corak: 8 sel (zigzag) dan 15 sel (pokok): anjakan k*2 → 40 = 5×8, k*3 → 60 = 4×15
    return cell(x, y, (z) => (z === 2 ? (row ? -k * 2 : k * 2) : z === 3 ? k * 3 : k * 2));
  };
  const by = new Map<string, string>();
  const L: React.ReactNode[] = [];
  for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) {
    const a = grab(x, y, st), b = e > 0 ? grab(x, y, (st + 1) % 20) : a, j = JIT[y * NX + x], rip = 1 + 0.085 * Math.sin(TAU * (t - x / 60 - y / 80)) + 0.03 * Math.sin(TAU * (2 * t + x / 26 - y / 34));
    const c = 'rgb(' + a.map((v, i) => Math.round(Math.min(255, ((v + (b[i] - v) * e) * j * rip) / 5) ) * 5).join(',') + ')';
    const X = x * CW - 12, Y = y * CH - 10;
    by.set(c, (by.get(c) ?? '') + `M${X + 12} ${Y + 27}C${X + 6} ${Y + 24} ${X + 1} ${Y + 15} ${X + 1.5} ${Y + 3}C${X + 3} ${Y - 1} ${X + 8} ${Y} ${X + 9.5} ${Y + 5}C${X + 11.5} ${Y + 11} ${X + 12.5} ${Y + 18} ${X + 12} ${Y + 27}ZM${X + 12} ${Y + 27}C${X + 18} ${Y + 24} ${X + 23} ${Y + 15} ${X + 22.5} ${Y + 3}C${X + 21} ${Y - 1} ${X + 16} ${Y} ${X + 14.5} ${Y + 5}C${X + 12.5} ${Y + 11} ${X + 11.5} ${Y + 18} ${X + 12} ${Y + 27}Z`);
  }
  by.forEach((d, c) => L.push(<path key={c} d={d} fill={c} />));
  return (
    <AbsoluteFill style={{background: '#3a2622'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="yn" x="-12" y="-10" width={CW} height={CH} patternUnits="userSpaceOnUse"><path d="M3 5L9 20M5.6 2L11 17M21 5L15 20M18.4 2L13 17" stroke="#fff" strokeOpacity={0.2} strokeWidth={1.4} fill="none" /><path d="M1 4C1 14 6 22 12 27M23 4C23 14 18 22 12 27M12 6V20" stroke="#1a0c0c" strokeOpacity={0.3} strokeWidth={1.6} fill="none" /></pattern>
          <radialGradient id="v" cx="0.42" cy="0.4" r="0.8"><stop offset="0" stopColor="#fff6e0" stopOpacity="0.2" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#1c0b10" stopOpacity="0.5" /></radialGradient>
        </defs>
        {L}
        <rect width={W} height={H} fill="url(#yn)" />
        {FUZ.map((f, i) => <path key={i} transform={`translate(${f.x} ${f.y}) rotate(${f.a + wave(t, 1, i * 0.017) * 9})`} d={`M0 0q${f.l * 0.5} ${-f.l * 0.5} ${f.l} 0`} stroke="#fff8ea" strokeWidth={1.3} fill="none" opacity={f.o} />)}
        <rect width={W} height={H} fill="url(#v)" />
      </svg>
    </AbsoluteFill>
  );
};
