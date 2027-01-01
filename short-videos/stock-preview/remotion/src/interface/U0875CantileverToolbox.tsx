import {TAU, wave} from '../lib';
import {al, Cv, gate, lp, P, sh} from './U0801LoadSeesaw';
const RD = '#d8392f';
const draw = (p: P, t: number) => {
  p.bg('#e9ecef', '#cfd4d9'); p.glow(1100, 300, 900, '#ffffff', 0.9); p.rect(0, 840, 1920, 240, 0, p.lin(0, 840, 0, 1080, '#b9bfc6', '#dadee2')); for (let i = 0; i < 22; i++) for (let j = 0; j < 7; j++) p.circ(70 + i * 86, 60 + j * 86, 7, al('#8a939c', 0.35));
  const o = gate(t, 0.06, 0.34, 0.6, 0.9), X = 1060, BY = 880; p.shade(X + 20, BY + 14, 620, 46, 0.45, '#2b3138');
  // badan
  const tray = (x: number, y: number, w: number, d: number, items: () => void) => { p.at(x, y, 0, 1, () => { p.poly([[-w / 2 + 26, -44], [w / 2 + 26, -44], [w / 2, 0], [-w / 2, 0]], '#4b535c', '#2b3138', 4); p.clip(() => { p.c.beginPath(); p.c.rect(-w, -260, w * 2, 260); }, items); p.rect(-w / 2, 0, w, d, 5, p.lin(0, 0, 0, d, sh(RD, 0.16), RD, sh(RD, -0.2)), '#7a1712', 4); p.rect(-w / 2 + 10, 10, w - 20, 7, 3, al('#ffffff', 0.35)); p.poly([[w / 2, 0], [w / 2 + 26, -44], [w / 2 + 26, d - 44], [w / 2, d]], sh(RD, -0.35), '#7a1712', 4); }); };
  const comp = (k: number, x: number) => p.at(x, -8, 0, 1, () => { const b = wave(t, 2, k * 0.17) * 2 * o; p.at(0, b, 0, 1, () => { if (k % 5 === 0) { p.rect(-34, -56, 68, 50, 9, '#3f7fd6', '#1c3a66', 4); p.rect(-20, -42, 40, 9, 4, '#fff'); } else if (k % 5 === 1) { p.circ(0, -32, 27, '#f4b63f', '#8a5d10', 4); p.circ(0, -32, 10, '#fff', '#8a5d10', 4); } else if (k % 5 === 2) { p.poly([[0, -68], [32, -8], [-32, -8]], '#35b596', '#14604c', 4); } else if (k % 5 === 3) { p.rect(-40, -34, 80, 26, 13, '#ffffff', '#6b7580', 4); p.circ(22, -21, 10, '#35b596'); } else { p.rect(-26, -62, 52, 54, 6, '#f6f7f9', '#6b7580', 4); [0, 1, 2].forEach((q) => p.rect(-15, -51 + q * 13, 30 - q * 6, 5, 2, '#6b7580')); } }); });
  const W = 620, H = 74, baseY = BY - 200; // dulang: 4 bertingkat kiri & kanan
  const T = [[-1, 1], [1, 1], [-1, 2], [1, 2]].map(([s, l]) => ({s, l, x: X + s * lp(W / 4 + 4, W / 4 + l * 170, o), y: lp(baseY - (l - 1) * H - 4, baseY - l * 132 + 40, o)}));
  // lengan penyambung
  T.forEach(({s, l, x, y}) => { const pv = T.find((q) => q.s === s && q.l === l - 1), px = pv ? pv.x : X + s * (W / 2 - 60), py = pv ? pv.y + 30 : baseY + 40; [-1, 1].forEach((k) => { p.line([[px + k * 60, py], [x + k * 60, y + 36]], '#2b3138', 17); p.line([[px + k * 60, py], [x + k * 60, y + 36]], '#aab2bb', 9); p.circ(px + k * 60, py, 9, '#e9ecef', '#2b3138', 4); }); });
  tray(X, baseY, W, 200, () => { p.a(o, () => { [-4, -3, -2, -1, 0, 1, 2, 3, 4].forEach((i, k) => comp(k + 2, i * 64 + 6)); }); }); p.rect(X - 120, baseY + 74, 240, 54, 12, '#f4f6f8', '#7a1712', 4); p.rect(X - 96, baseY + 90, 120, 10, 5, '#aab2bb'); p.rect(X - 96, baseY + 108, 80, 8, 4, '#cfd4d9'); [0, 1, 2].forEach((k) => p.circ(X + 48 + k * 24, baseY + 101, 7, wave(t, 3, k / 3) > 0 ? '#35b596' : '#aab2bb')); [-1, 1].forEach((s) => p.rect(X + s * 220 - 24, baseY + 60, 48, 70, 8, '#c9d0d7', '#6b7580', 4));
  T.slice().sort((a, b) => a.l - b.l).forEach(({x, y, s, l}) => tray(x, y, W / 2 - 8, H, () => p.a(Math.min(1, o * 1.6), () => [-1.5, -0.5, 0.5, 1.5].forEach((i, k) => comp(k + l * 2 + (s > 0 ? 3 : 0), i * 68 + 8)))));
  // pemegang
  T.filter((q) => q.l === 2).forEach(({x, y, s}) => { const a = o; p.curve([[x - s * 40, y + 20], [x - s * lp(40, 20, a), y - lp(70, 20, a)], [x - s * lp(150, 90, a), y - lp(96, 30, a)], [x - s * lp(150, 120, a), y - lp(96, -6, a)]], null, '#2b3138', 20); }); p.a(1 - Math.min(1, o * 8), () => p.rect(X - 130, baseY - H - 128, 260, 34, 17, '#2b3138')); void TAU;
};
export const U0875CantileverToolbox = () => <Cv draw={draw} />;
