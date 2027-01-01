import {TAU, wave} from '../lib';
import {al, Cv, fr, P, sh} from './U0801LoadSeesaw';
const bot = (p: P, x: number, y: number, c: string, t: number, k: number, up: number) => p.at(x, y, wave(t, 2, k) * 0.035, 1, () => {
  const bl = fr(t * 3 + k) < 0.04 ? 0.12 : 1; [-1, 1].forEach((s) => { p.line([[s * 40, -36], [s * 46, -4]], sh(c, -0.35), 20); p.rect(s * 46 - 26, -16, 52, 18, 9, '#233044'); if (up) p.curve([[s * 70, -116], [s * 104, -150], [s * 78, -224 - wave(t, 4, s * 0.25) * 12]], null, sh(c, -0.2), 20); else p.curve([[s * 70, -116], [s * 96, -150], [s * 74, -190]], null, sh(c, -0.2), 20); });
  p.rect(-76, -190, 152, 160, 30, p.lin(-76, -190, 76, -30, sh(c, 0.22), c)); p.rect(-58, -174, 116, 76, 22, '#1f2b3d'); [-1, 1].forEach((s) => { p.ell(s * 26, -138, 13, 16 * bl, 0, '#8ff5e6'); }); p.curve([[-14, -116], [0, -108], [14, -116]], null, '#8ff5e6', 5);
  for (let q = 0; q < 3; q++) p.circ(-30 + q * 30, -66, 9, wave(t, 4, q / 3 + k) > 0 ? '#ffffff' : sh(c, -0.3)); p.line([[0, -190], [0, -214]], sh(c, -0.3), 8); if (!up) p.ell(0, -214, 60, 7, 0, sh(c, -0.35)); });
const CO = ['#f2b632', '#3f7fd6', '#ef6f4c', '#2fa58c', '#f2b632', '#3f7fd6', '#ef6f4c', '#2fa58c', '#f2b632', '#3f7fd6'];
const draw = (p: P, t: number) => {
  p.bg('#ffe9b0', '#ffd983'); p.rect(0, 120, 1920, 90, 0, al('#ffffff', 0.35)); for (let i = 0; i < 8; i++) { p.rect(i * 250 + 30, 250, 190, 420, 10, al('#ffffff', 0.25)); p.rect(i * 250 + 120, 250, 8, 420, 0, '#ffd983'); p.rect(i * 250 + 30, 450, 190, 8, 0, '#ffd983'); }
  p.rect(0, 880, 1920, 200, 0, '#e08c3a'); for (let i = 0; i < 12; i++) p.rect(i * 180 - 40, 880, 4, 200, 0, al('#a85f1c', 0.45)); p.line([[0, 930], [1920, 930]], '#fff3d6', 8); p.ell(1120, 1010, 560, 46, 0, null, '#fff3d6', 8);
  p.rect(560, 884, 1120, 40, 18, '#2b4f9e'); p.rect(560, 884, 1120, 12, 6, '#4a72c8');
  let n = 0; const BX = 1120; for (let r = 0; r < 4; r++) for (let i = 0; i < 4 - r; i++) { const sway = wave(t, 1) * r * 6, up = r === 3 ? 1 : 0; bot(p, BX + (i - (3 - r) / 2) * 190 + sway, 888 - r * 186 + Math.abs(wave(t, 2)) * r * -2, CO[n], t, n * 0.17, up); n++; }
  // bola pantai dilambung robot atas
  const u = fr(t * 4), h = 4 * u * (1 - u), bx = BX + wave(t, 1) * 18, by = 118 - 0 - h * 0 + 0; void by; const Y = 888 - 3 * 186 - 236 - 62 + 0 - h * 0; p.at(bx, Math.max(-90, Y + 60 - h * 130), TAU * t * 2, [1, 1], () => { p.circ(0, 0, 58, '#ffffff'); for (let k = 0; k < 3; k++) { const a = (k / 3) * TAU; p.c.beginPath(); p.c.moveTo(0, 0); p.c.arc(0, 0, 58, a, a + 1.05); p.c.closePath(); p.pen(['#ef4f4f', '#3f7fd6', '#2fa58c'][k]); } p.circ(0, 0, 12, '#fff'); p.circ(0, 0, 58, null, al('#233044', 0.2), 4); });
};
export const U0841RobotPyramid = () => <Cv draw={draw} />;
