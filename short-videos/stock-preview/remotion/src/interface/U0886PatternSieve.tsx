import {TAU} from '../lib';
import {al, Cv, fr, P, rng, sh, ss} from './U0801LoadSeesaw';
const CO = ['#ff9d7a', '#7fc8ef', '#ffd07a', '#b9a3f0'], r = rng(886), BIG = Array.from({length: 13}, (_, i) => [(i % 7 - 3) * 92 + (r() - 0.5) * 30, i < 7 ? 0 : -74, Math.floor(r() * 4), r()]), SM = Array.from({length: 30}, () => [(r() * 2 - 1) * 300, r(), Math.floor(r() * 4)]);
const shp = (p: P, k: number, s: number, c: string) => { const g = p.c2(0, 0, s, c); if (k === 0) p.circ(0, 0, s * 0.82, g); else if (k === 1) p.rect(-s * 0.8, -s * 0.8, s * 1.6, s * 1.6, s * 0.34, g); else if (k === 2) { const q: any = [0, 1, 2].map((i) => { const a = -Math.PI / 2 + (i * TAU) / 3; return [Math.cos(a) * s * 0.72, Math.sin(a) * s * 0.72]; }); p.poly(q, g, g, s * 0.5); } else { p.rect(-s * 0.95, -s * 0.34, s * 1.9, s * 0.68, s * 0.34, g); p.rect(-s * 0.34, -s * 0.95, s * 0.68, s * 1.9, s * 0.34, g); } p.ell(-s * 0.3, -s * 0.42, s * 0.24, s * 0.12, -0.5, al('#ffffff', 0.55)); };
const draw = (p: P, t: number) => {
  p.bg('#ffe0d4', '#ffcfbf'); p.circ(700, 440, 460, '#ffe9df'); p.rect(0, 900, 1920, 180, 0, p.lin(0, 900, 0, 1080, '#a9d9f2', '#86c3e4')); p.rect(0, 900, 1920, 16, 0, '#c9eafa');
  const sx = Math.sin(TAU * t * 8) * 26, tl = Math.sin(TAU * t * 8 + 0.6) * 0.03, X = 700 + sx, Y = 430;
  // jatuh
  SM.forEach(([x, ph, k]) => { const u = fr(ph + t * 3), y = Y + 60 + u * u * 400, s = 20 * ss(0, 0.08, u); if (y > 870) return; p.at(700 + x * 0.86, y, u * 5 + ph * 6, 1, () => shp(p, 0, s, CO[k])); });
  // mangkuk
  p.shade(700, 952, 420, 40, 0.35, '#3a5f78'); const bowl = () => { const c = p.c; c.beginPath(); c.moveTo(330, 770); c.bezierCurveTo(360, 1000, 1040, 1000, 1070, 770); c.closePath(); }; p.ell(700, 770, 370, 54, 0, '#cf7a66'); for (let i = 0; i < 46; i++) { const a = i * 2.4, d = Math.sqrt(i / 46); p.at(700 + Math.cos(a) * d * 320, 768 + Math.sin(a) * d * 34 - (1 - d) * 26, a, 1, () => shp(p, 0, 23, CO[i % 4])); } bowl(); p.pen(p.lin(330, 0, 1070, 0, '#ffab94', '#ff8f76', '#dd6a53')); p.c.beginPath(); p.c.ellipse(700, 770, 370, 54, 0, 0, Math.PI); p.pen(null, '#ffc2b0', 16); p.ell(520, 860, 40, 16, 0.5, al('#fff', 0.4));
  // ayak
  p.at(X, Y, tl, 1, () => { p.rect(330, -44, 300, 46, 23, p.lin(0, -44, 0, 2, '#9adcf9', '#4d9fce')); p.circ(600, -21, 9, '#ffe0d4'); p.ell(0, 30, 370, 62, 0, '#4d9fce'); for (let i = -11; i <= 11; i++) { const x = i * 31, h = 52 * Math.sqrt(Math.max(0, 1 - (x / 350) ** 2)); p.line([[x, 30 - h], [x, 30 + h]], '#eef9ff', 5); } for (let j = -4; j <= 4; j++) { const w = 350 * Math.sqrt(Math.max(0, 1 - (j * 11.5 / 54) ** 2)); p.line([[-w, 30 + j * 11.5], [w, 30 + j * 11.5]], '#eef9ff', 5); } p.ell(0, -60, 370, 62, 0, null, '#7cc6ea', 22);
    BIG.forEach(([x, y, k, q]) => { const b = Math.abs(Math.sin(TAU * (t * 8 + q))) * 16; p.at(x + Math.sin(TAU * (t * 8 + q)) * 6, y - b - 14, Math.sin(TAU * (t * 4 + q)) * 0.3 + q, 1, () => shp(p, [1, 2, 3, 1][k], 50, CO[(k + 1) % 4])); });
    const c = p.c; c.beginPath(); c.moveTo(-370, -60); c.ellipse(0, -60, 370, 62, 0, Math.PI, 0, true); c.lineTo(370, 30); c.ellipse(0, 30, 370, 62, 0, 0, Math.PI); c.closePath(); p.pen(p.lin(-370, 0, 370, 0, al('#a5e2fb', 0.95), al('#6fbde4', 0.95), al('#4490be', 0.95))); c.beginPath(); c.ellipse(0, -60, 370, 62, 0, 0, Math.PI); p.pen(null, '#c6eefc', 15); p.rect(-240, 26, 160, 16, 8, al('#fff', 0.5)); });
  p.grain(0.03); void sh;
};
export const U0886PatternSieve = () => <Cv draw={draw} />;
