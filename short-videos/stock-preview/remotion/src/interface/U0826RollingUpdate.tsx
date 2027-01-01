import {TAU, wave} from '../lib';
import {al, Cv, fr, mix, P, sh, ss} from './U0801LoadSeesaw';
const draw = (p: P, t: number) => {
  p.bg('#efeafc', '#ddd4f7'); p.circ(1560, 160, 420, al('#ffffff', 0.35)); p.circ(240, 1000, 340, al('#ffffff', 0.3));
  p.rect(160, 300, 1600, 600, 44, al('#5b43a8', 0.12)); p.rect(150, 285, 1620, 600, 44, '#ffffff'); p.rect(150, 285, 1620, 92, [44, 44, 0, 0], '#f6f2ff'); [0, 1, 2].forEach((k) => p.circ(206 + k * 38, 331, 11, ['#c6b5f2', '#d9ccf7', '#e7def9'][k])); p.rect(360, 320, 300, 22, 11, '#dcd0f6');
  const n = 8, COLS = ['#8a6cf0', '#22b583'];
  // dua gelombang: ungu->hijau, hijau->ungu
  for (let r = 0; r < 2; r++) for (let i = 0; i < n; i++) {
    const a = (r * n + i) / (n * 2) * 0.4, s1 = ss(a + 0.03, a + 0.11, t), s2 = ss(a + 0.53, a + 0.61, t), f = s1 + s2, sq = Math.abs(Math.cos(Math.PI * f)), v = Math.round(s1) - Math.round(s2), c = COLS[v ? 1 : 0], x = 262 + i * 188, y = 500 + r * 236, busy = f % 1 > 0.01;
    p.rect(x - 70, y - 90, 140, 180, 40, '#f2edfd'); p.shade(x, y + 84, 62, 12, 0.18, '#3b2780');
    p.at(x, y - (busy ? Math.sin(Math.PI * (f % 1)) * 26 : 0), 0, [1, Math.max(0.03, sq)], () => { p.rect(-58, -76, 116, 152, 40, p.lin(-58, -76, 58, 76, sh(c, 0.28), c)); p.rect(-32, -44, 64, 12, 6, al('#ffffff', 0.85)); p.rect(-32, -22, 42, 12, 6, al('#ffffff', 0.5)); if (v) p.line([[-20, 26], [-4, 42], [24, 10]], '#fff', 11); else p.circ(0, 26, 15, null, '#fff', 9); });
    if (busy) p.arc(x, y, 100, -Math.PI / 2, -Math.PI / 2 + TAU * (f % 1), '#ffb13d', 8);
  }
  const pr = (k: number) => ss(0.03 + k, 0.49 + k, t), k2 = t < 0.5 ? pr(0) : pr(0.5), cc = t < 0.5 ? COLS[1] : COLS[0]; p.rect(760, 322, 700, 18, 9, t < 0.5 ? COLS[0] : COLS[1]); p.clip(() => { p.c.beginPath(); p.c.roundRect(760, 322, 700, 18, 9); }, () => p.rect(760, 322, 700 * k2, 18, 0, cc)); void mix;
  p.circ(1690, 331, 20 + 3 * wave(t, 6), al('#22b583', 0.25)); p.circ(1690, 331, 11, '#22b583'); void fr;
};
export const U0826RollingUpdate = () => <Cv draw={draw} />;
