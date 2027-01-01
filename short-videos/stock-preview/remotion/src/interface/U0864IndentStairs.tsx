import {al, Cv, fr, P} from './U0801LoadSeesaw';
// Op art: anak tangga baris inden, mengalir menyerong satu langkah
const draw = (p: P, t: number) => {
  p.bg('#ffffff'); const SX = 160, SY = 90, sh = fr(t * 4);
  for (let d = -14; d < 16; d++) { const id = d - Math.floor(t * 4) ; const y0 = -40; void id; for (let s = -2; s < 16; s++) {
    const x = s * SX + d * SX * 0.0 + sh * SX - 2 * SX, y = s * SY + d * SY * 2 + sh * SY - 2 * SY + y0; if (y < -200 || y > 1200) continue; const k = (((d % 4) + 4) % 4), c = k === 0 ? '#ffd400' : '#0b0b0b';
    p.poly([[x, y], [x + SX, y], [x + SX, y + SY], [x, y + SY]], k === 2 ? '#ffffff' : c); p.poly([[x + SX, y], [x + SX, y + SY], [x + SX + 26, y + SY + 22], [x + SX + 26, y + 22]], k === 2 ? '#0b0b0b' : al('#0b0b0b', 1)); p.poly([[x, y + SY], [x + SX, y + SY], [x + SX + 26, y + SY + 22], [x + 26, y + SY + 22]], k === 2 ? '#0b0b0b' : '#0b0b0b'); for (let b = 0; b < 3; b++) { const w = [110, 76, 96][b]; p.rect(x + 20, y + 17 + b * 22, w, 11, 0, k === 0 || k === 2 ? '#0b0b0b' : '#ffffff'); }
  } }
};
export const U0864IndentStairs = () => <Cv draw={draw} />;
