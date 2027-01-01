import {TAU, wave} from '../lib';
import {al, Cv, fr, gate, P, sh} from './U0801LoadSeesaw';
const good = (p: P, k: number, x: number, y: number) => p.at(x, y, 0, 1, () => { const q = ((k % 6) + 6) % 6; if (q === 0) { p.rect(-26, -76, 52, 76, 8, '#f6f0e0'); p.rect(-26, -56, 52, 30, 0, '#3da56b'); p.poly([[-26, -76], [26, -76], [14, -98], [-14, -98]], '#e7dcc2'); } else if (q === 1) { p.circ(0, -30, 30, '#e0403a'); p.ell(-10, -42, 8, 5, -0.5, al('#fff', 0.6)); p.line([[0, -58], [6, -74]], '#5b3a1f', 6); p.ell(16, -70, 14, 7, -0.3, '#4fa353'); } else if (q === 2) { p.rect(-20, -64, 40, 64, 10, '#f2a33a'); p.rect(-24, -70, 48, 14, 5, '#8a4b1a'); p.rect(-12, -44, 24, 24, 12, '#fff3d4'); } else if (q === 3) { p.rect(-48, -44, 96, 44, 20, '#d99a50'); for (let i = -1; i < 2; i++) p.line([[i * 24 - 6, -38], [i * 24 + 6, -22]], '#a8692a', 5); } else if (q === 4) { p.rect(-14, -96, 28, 30, 6, '#2c6a8f'); p.rect(-20, -72, 40, 72, 12, '#62b6d9'); p.rect(-20, -50, 40, 24, 0, '#fff'); } else { p.poly([[-16, -14], [16, -14], [34, -52], [-34, -52]], '#ef8a3c'); for (let i = -2; i < 3; i++) p.ell(i * 11, -62, 7, 22, i * 0.25, '#4fa353'); p.rect(-20, -14, 40, 14, 4, '#c96a23'); } });
const draw = (p: P, t: number) => {
  p.bg('#d7efe0', '#bfe3cf'); for (let i = 0; i < 7; i++) { p.rect(i * 290 - 30, 0, 230, 24, 6, '#fff'); p.poly([[i * 290 - 10, 24], [i * 290 + 180, 24], [i * 290 + 250, 420], [i * 290 - 80, 420]], al('#ffffff', 0.13)); }
  for (let s = 0; s < 2; s++) { p.rect(60, 300 + s * 90, 1800, 12, 4, '#8cc4a4'); for (let i = 0; i < 44; i++) p.rect(74 + i * 41, 300 + s * 90 - 30 - ((i * 37 + s * 13) % 28), 30, 30 + ((i * 37 + s * 13) % 28), 5, al(['#5fae82', '#e59a8f', '#f2c879', '#7bb8cc'][(i * 7 + s) % 4], 0.45)); }
  p.rect(0, 900, 1920, 180, 0, '#8ebfa2'); for (let i = 0; i < 10; i++) p.poly([[i * 220 - 60, 1080], [i * 220 + 40, 1080], [i * 200 + 130, 900], [i * 200 + 60, 900]], al('#ffffff', 0.1));
  [0, 1, 2].forEach((l) => {
    const x = 90 + l * 600, o = l === 1 ? 1 : gate(t, l ? 0.2 : 0.06, l ? 0.28 : 0.14, l ? 0.74 : 0.86, l ? 0.82 : 0.94), c = ['#d8433f', '#2f8f62', '#e59a2f'][l];
    p.rect(x + 20, 890, 560, 26, 13, al('#1d4633', 0.3));
    p.line([[x + 500, 690], [x + 500, 440]], '#5d7a6b', 12); p.circ(x + 500, 420, 46, o > 0.5 ? '#fff6c9' : '#9db5a8', '#3d5a4b', 7); p.a(o, () => { p.glow(x + 500, 420, 150, '#ffe680', 0.55); p.circ(x + 500, 420, 26, c); });
    p.rect(x, 700, 560, 200, [16, 16, 8, 8], c); p.rect(x, 740, 560, 14, 0, sh(c, -0.2)); for (let k = 0; k < 9; k++) p.rect(x + 24 + k * 59, 776, 40, 104, 8, sh(c, 0.14));
    p.rect(x + 8, 672, 400, 34, 17, '#2e3d36'); const mv = l === 1 ? t * 6 : t * 6; p.clip(() => { p.c.beginPath(); p.c.roundRect(x + 14, 678, 388, 22, 11); }, () => { for (let k = 0; k < 12; k++) p.rect(x - 20 + k * 40 + fr(mv * 3) * 40, 676, 6, 26, 2, '#4c6157'); });
    p.a(o, () => p.clip(() => { p.c.beginPath(); p.c.rect(x - 10, 460, 424, 216); }, () => { for (let k = 0; k < 5; k++) { const g = k + Math.floor(mv), X = x + 360 + 60 - (k + 1 - fr(mv)) * 120 + 60; void g; good(p, k - Math.floor(mv) + 60 + l * 2, x - 90 + k * 120 + fr(mv) * 120, 673); } }));
    p.rect(x + 410, 640, 136, 62, 10, '#f4f8f5', '#3d5a4b', 5); p.rect(x + 424, 590, 84, 60, 8, '#3d5a4b'); p.rect(x + 432, 598, 68, 40, 4, o > 0.5 ? '#a9f0c8' : '#5d7a6b'); for (let k = 0; k < 3; k++) p.rect(x + 440, 606 + k * 10, (20 + 30 * (0.5 + 0.5 * wave(t, 4, k * 0.3))) * (0.3 + 0.7 * o), 5, 2, '#2f8f62');
    const b = Math.max(0, Math.sin(TAU * mv)); p.a(o * b * b, () => p.rect(x + 388, 560, 8, 116, 4, '#ff5b52'));
  });
};
export const U0818CheckoutBelts = () => <Cv draw={draw} />;
