import {wave} from '../lib';
import {al, Cv, lp, P, ss} from './U0801LoadSeesaw';
// Jadual tingkat setiap lif (gelung)
const SCH = [[0, 4, 2, 0], [3, 0, 5, 3], [5, 2, 0, 5], [1, 3, 5, 1]], FY = (f: number) => 880 - f * 150, CC = ['#f2b632', '#e8743b', '#3f8f8a', '#c94f5d'];
const draw = (p: P, t: number) => {
  p.bg('#dfe3e2', '#c3cac9'); p.glow(480, 250, 900, '#ffffff', 0.7);
  p.rect(0, 1010, 1920, 70, 0, '#8e9694');
  for (let i = 0; i < 6; i++) p.rect(40 + i * 130, 1010 - 60 - (i * 73 % 190), 104, 260, 4, al('#a8b2b0', 0.45));
  p.rect(820, 60, 960, 960, 10, '#5b6361'); p.rect(840, 80, 920, 930, 4, '#f3ead2');
  for (let f = 0; f < 6; f++) { const y = FY(f); p.rect(840, y + 112, 920, 20, 0, '#7b8381'); for (let w = 0; w < 5; w++) { const X = 866 + w * 186; if (w < 5) { p.rect(X - 8, y + 6, 46, 62, 4, (w + f) % 3 ? '#cfe2df' : '#f8d98a'); p.rect(X + 13, y + 6, 4, 62, 0, '#8d9492'); } } p.rect(850, y + 92, 20, 20, 3, '#6d8f4e'); p.circ(860, y + 80, 18, '#7fa65a'); }
  for (let l = 0; l < 4; l++) {
    const X = 930 + l * 200; p.rect(X, 80, 134, 930, 0, '#39403f'); p.rect(X + 10, 80, 6, 930, 0, '#59625f'); p.rect(X + 118, 80, 6, 930, 0, '#59625f');
    const u = t * 3, k = Math.floor(u) % 3, e = ss(0.3, 0.95, u % 1), f = lp(SCH[l][k], SCH[l][k + 1], e), y = FY(f), ld = [3, 1, 2], n = ld[(k + l) % 3], n2 = ld[(k + l + 1) % 3], door = 1 - ss(0.16, 0.28, u % 1) + ss(0.95, 1, u % 1);
    p.line([[X + 67, 84], [X + 67, y - 26]], '#b9c0be', 5); p.circ(X + 67, 96, 22, '#8a9391', '#2a302f', 6); p.at(X + 67, 96, -f * 3, 1, () => p.line([[-16, 0], [16, 0]], '#2a302f', 5));
    p.rect(X + 18, FY(5 - f) + 30, 12, 90, 3, '#767f7d');
    p.rect(X + 14, y - 24, 106, 138, 8, CC[l]); p.rect(X + 22, y - 12, 90, 116, 4, '#fff6df');
    for (let b = 0; b < Math.max(n, n2); b++) { const a = b < n ? (b < n2 ? 1 : 1 - ss(0, 0.14, u % 1)) : 0; const a2 = b >= n && b < n2 ? ss(0, 0.14, u % 1) : a; p.a(a2, () => { p.rect(X + 30 + (b % 2) * 38, y + 70 - Math.floor(b / 2) * 36, 34, 34, 5, ['#4a6fa5', '#c94f5d', '#e0a13a'][b], '#39403f', 3); p.rect(X + 38 + (b % 2) * 38, y + 78 - Math.floor(b / 2) * 36, 18, 4, 2, '#fff'); }); }
    [0, 1].forEach((s) => p.rect(s ? X + 112 - 45 * (1 - door * 0.9) : X + 22, y - 12, 45 * (1 - door * 0.9), 116, 2, al('#9aa4a2', 0.9), '#6c7573', 2));
    for (let q = 0; q < 6; q++) p.circ(X + 24 + q * 17, y - 38, 5, Math.round(f) === q ? '#fff0a8' : '#1e2322');
  }
  // kotak beratur di lobi kiri
  for (let k = 0; k < 6; k++) { const x = 760 - k * 84 + ((t * 6) % 1) * 84; p.a(k === 0 ? 1 - ((t * 6) % 1) : k === 5 ? (t * 6) % 1 : 1, () => { p.shade(x, 1012, 44, 9, 0.35); p.rect(x - 32, 946 - Math.abs(wave(t, 12)) * 5, 64, 64, 8, '#4a6fa5', '#39403f', 4); p.rect(x - 16, 964 - Math.abs(wave(t, 12)) * 5, 32, 6, 3, '#fff'); p.rect(x - 16, 978 - Math.abs(wave(t, 12)) * 5, 20, 6, 3, al('#fff', 0.7)); }); }
  void al;
};
export const U0811ElevatorPool = () => <Cv draw={draw} />;
