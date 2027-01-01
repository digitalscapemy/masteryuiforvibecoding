import {wave} from '../lib';
import {al, Cv, fr, lp, P, sh, ss} from './U0801LoadSeesaw';
const cut = (p: P, fn: (c: string | null) => void, c: string, d = 10) => { p.at(d * 0.6, d, 0, 1, () => fn(al('#0d1c33', 0.28))); fn(c); };
const truck = (p: P, x: number, y: number, c: string, d: number) => p.at(x, y, 0, [d, 1], () => { p.rect(-58, -62, 78, 54, 6, c); p.rect(-46, -50, 54, 8, 4, al('#fff', 0.6)); p.rect(-46, -34, 34, 8, 4, al('#fff', 0.4)); p.rect(24, -46, 38, 38, [14, 14, 4, 4], sh(c, -0.25)); p.rect(38, -38, 18, 14, 4, '#eaf4ff'); [-38, 2, 46].forEach((q) => { p.circ(q, -6, 11, '#16243c'); p.circ(q, -6, 4, '#fff'); }); });
const bridge = (p: P, t: number, y: number, down: number, c: string, dir: number, ph: number) => {
  const a = (1 - down) * 1.05, L = 300, xl = 660, xr = 1260;
  [[xl, 1], [xr, -1]].forEach(([x, s]) => { cut(p, (q) => p.rect(x - 34 - s * 20, y - 190, 62, 330, 8, q ), sh(c, -0.3)); cut(p, (q) => p.poly([[x - 50 - s * 20, y - 186], [x + 40 - s * 20, y - 186], [x - 5 - s * 20, y - 244]], q), c);
    p.at(x, y, -s * a, [s, 1], () => { cut(p, (q) => p.rect(0, 0, L, 24, 4, q), c); for (let i = 0; i < 5; i++) p.rect(14 + i * 58, 7, 34, 8, 4, al('#fff', 0.5)); });
    const ex = x + s * Math.cos(a) * L * 0.92, ey = y - Math.sin(a) * L * 0.92; p.line([[x - s * 10, y - 170], [ex, ey]], '#fdf6e4', 5); });
  // trak menyeberang hanya masa jambatan turun
  const u = fr(t + ph); for (let k = 0; k < 2; k++) { const v = (u - 0.12 - k * 0.1) / 0.26; if (v > 0 && v < 1) { const x = lp(-120, 2040, v); truck(p, dir > 0 ? x : 1920 - x, y + 2, k ? '#f4c44e' : '#e9683f', dir); } }
};
const draw = (p: P, t: number) => {
  p.bg('#a9d5f0', '#d9eef8'); cut(p, (q) => p.circ(1560, 210, 92, q), '#fff3c9');
  [[300, 190, 1], [1050, 130, 0.8]].forEach(([x, y, s], i) => cut(p, (q) => p.at(x + wave(t, 1, i * 0.4) * 46, y, 0, s, () => { [[-80, 10, 46], [-20, -14, 62], [54, 6, 50]].forEach(([a, b, r]) => p.circ(a, b, r, q)); p.rect(-126, 10, 230, 48, 24, q); }), '#ffffff', 8));
  const hill = (y: number, a: number, c: string, k: number) => cut(p, (q) => { const H0: any = [[-40, 1120]]; for (let i = 0; i <= 12; i++) H0.push([i * 170 - 40, y + Math.sin(i * k + a) * 60]); H0.push([2000, 1120]); p.curve(H0, q); }, c, -8);
  hill(400, 1, '#7fb7d9', 0.9); hill(480, 3, '#5a9ac4', 1.2);
  p.rect(0, 540, 1920, 540, 0, '#2f6f9f');
  const wv = (y: number, c: string, d: number, k: number) => { const q: any = [[-60, 1120]]; for (let i = 0; i <= 48; i++) q.push([i * 42 - 50, y + Math.sin((i * 42 / 1920) * Math.PI * 2 * 4 + t * Math.PI * 2 * d + k) * 12]); q.push([2000, 1120]); p.poly(q.map(([x, yy]: any) => [x, yy - 9]), al('#0d1c33', 0.18)); p.poly(q, c); };
  const dn = (ph: number) => { const u = fr(t + ph); return ss(0, 0.1, u) * (1 - ss(0.5, 0.6, u)); };
  const land = (x: number, y: number, c: string) => cut(p, (q) => p.rect(x, y, 680, 700, 26, q), c, 12);
  wv(600, '#3f86b8', 1, 0); land(-40, 622, '#e9b947'); land(1280, 622, '#e9b947'); p.rect(-40, 622, 680, 22, 10, '#f7d67e'); p.rect(1280, 622, 680, 22, 10, '#f7d67e');
  bridge(p, t, 622, dn(0), '#1f4e79', 1, 0); wv(740, '#2f74a8', -1, 1); land(-60, 872, '#d89b2c'); land(1300, 872, '#d89b2c'); p.rect(-60, 872, 680, 22, 10, '#f0bf57'); p.rect(1300, 872, 680, 22, 10, '#f0bf57');
  bridge(p, t, 872, dn(0.5), '#c4472f', -1, 0.5); wv(985, '#245f8e', 1, 2);
  [[120, 622], [230, 622], [1700, 622], [1810, 872], [90, 872]].forEach(([x, y], i) => { p.rect(x - 7, y - 50, 14, 52, 3, '#7a4a24'); cut(p, (q) => p.poly([[x - 48, y - 40], [x + 48, y - 40], [x, y - 150]], q), i % 2 ? '#3f8f62' : '#2f7a57', 6); });
};
export const U0814FailoverBridges = () => <Cv draw={draw} />;
