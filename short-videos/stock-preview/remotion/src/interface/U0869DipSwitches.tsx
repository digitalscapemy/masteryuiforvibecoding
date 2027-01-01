import {TAU} from '../lib';
import {al, Cv, lp, P, rng, ss} from './U0801LoadSeesaw';
const r = rng(869), PAD = Array.from({length: 18}, () => [r() * 1920, r() < 0.5 ? r() * 250 : 870 + r() * 200, r()]);
const N = 8, ONT = Array.from({length: N}, (_, i) => 0.06 + i * 0.055), OFT = Array.from({length: N}, (_, i) => 0.55 + ((i * 3) % N) * 0.05);
const draw = (p: P, t: number) => {
  p.bg('#0e5b4c', '#0a4339'); for (let i = 0; i < 16; i++) { const y = 40 + i * 16, e = i % 2 ? 1 : -1; p.line([[-20, y], [300 + i * 60, y], [360 + i * 60, y + 60 * 1], [360 + i * 60, 320]], al('#1f8a72', 0.6), 7); p.line([[1940, 1040 - i * 16], [1620 - i * 60, 1040 - i * 16], [1560 - i * 60, 980 - i * 16], [1560 - i * 60, 760]], al('#1f8a72', 0.6), 7); void e; } PAD.forEach(([x, y, k]) => { p.circ(x, y, 15 + k * 8, '#d9b667'); p.circ(x, y, 7 + k * 3, '#0a3029'); });
  p.rect(214, 276, 1520, 560, 30, al('#021510', 0.55)); for (let i = 0; i < N; i++) [232, 818].forEach((y) => { const x = 308 + i * 178; p.rect(x - 30, y, 60, 60, 6, p.lin(x - 30, 0, x + 30, 0, '#f4f6f8', '#8f9aa3', '#dfe5ea')); });
  p.rect(190, 250, 1520, 590, 28, p.lin(0, 250, 0, 840, '#3f7fe8', '#2461cf', '#184aa8')); p.rect(200, 258, 1500, 16, 8, al('#ffffff', 0.4)); p.circ(232, 800, 13, '#ffffff'); p.rect(250, 290, 1400, 5, 2, al('#ffffff', 0.25));
  for (let i = 0; i < N; i++) { const on = ss(ONT[i], ONT[i] + 0.03, t) * (1 - ss(OFT[i], OFT[i] + 0.03, t)), x = 308 + i * 178, y0 = 350, h = 330; p.rect(x - 56, y0 - 10, 112, h + 20, 14, '#0c2c68'); p.rect(x - 48, y0, 96, h, 8, p.lin(0, y0, 0, y0 + h, '#071a3f', '#123a80')); const y = lp(y0 + h - 166, y0 + 6, on); p.rect(x - 42, y + 12, 84, 160, 10, al('#020a1c', 0.5)); p.rect(x - 42, y, 84, 156, 10, p.lin(0, y, 0, y + 156, '#ffffff', '#e8ecf2', '#b9c2cf')); for (let k = 0; k < 4; k++) { p.rect(x - 30, y + 40 + k * 22, 60, 7, 3, al('#8f9bab', 0.8)); p.rect(x - 30, y + 46 + k * 22, 60, 3, 1, '#ffffff'); }
    p.rect(x - 5, 738, 10, 34, 3, al('#ffffff', 0.75)); // led
    p.circ(x, 940, 34, '#082a23'); p.circ(x, 940, 27, '#57130f'); p.a(on, () => { p.glow(x, 940, 150, '#ff4a36', 0.85); p.circ(x, 940, 27, p.rad(x - 6, 932, 30, '#fff1e6', '#ff6a4f', '#e02a18')); }); p.ell(x - 8, 930, 9, 5, -0.5, al('#fff', 0.6)); }
  // arus pada bawah LED
  p.line([[200, 1020], [1720, 1020]], '#1f8a72', 9); for (let k = 0; k < 16; k++) { const u = (k / 16 + t * 2) % 1; p.circ(200 + u * 1520, 1020, 6, al('#fff3c8', Math.sin(Math.PI * u))); } p.c.fillStyle = p.lin(0, 0, 1920, 1080, al('#ffffff', 0.14), al('#ffffff', 0), al('#000', 0.25)); p.c.fillRect(0, 0, 1920, 1080); void TAU;
};
export const U0869DipSwitches = () => <Cv draw={draw} />;
