import {TAU} from '../lib';
import {al, Cv, mix, P, sh} from './U0801LoadSeesaw';
// 24 sesondol berfasa; rod naik turun menjadi gelombang
const N = 24, X0 = 250, DX = 62, AY = 800, E = 46, RC = 62;
const draw = (p: P, t: number) => {
  p.bg('#efe6d8', '#dccdb6'); p.glow(700, 200, 1000, '#ffffff', 0.7); p.rect(0, 920, 1920, 160, 0, p.lin(0, 920, 0, 1080, '#b9905f', '#8f6a40')); p.rect(0, 920, 1920, 8, 0, '#d9b483'); p.shade(960, 965, 900, 40, 0.45, '#2c1a0c');
  p.rect(150, 560, 1620, 34, 8, p.lin(0, 560, 0, 594, '#d9a66b', '#a8743e')); [[150], [1730]].forEach(([x]) => { p.rect(x, 560, 44, 400, 8, p.lin(x, 0, x + 44, 0, '#c98f55', '#8f5f34')); p.circ(x + 22, AY, 30, '#1c1a1a'); }); p.rect(120, 940, 1680, 26, 8, '#8f5f34');
  p.rect(150, AY - 11, 1620, 22, 6, p.lin(0, AY - 11, 0, AY + 11, '#f2b98a', '#b8683a', '#6f3718'));
  const S = Array.from({length: N}, (_, i) => { const a = TAU * (t * 2 - i / 12), c = [Math.sin(a) * E * 0.5, -Math.cos(a) * E]; return {i, a, x: X0 + i * DX, lift: E * Math.cos(a) }; });
  S.forEach(({a, x}, i) => { const cy = AY - Math.cos(a) * E; p.at(x, cy, 0, [0.3, 1], () => { p.circ(10, 4, RC, al('#000', 0.3)); p.circ(0, 0, RC, p.lin(-RC, 0, RC, 0, '#3a3636', '#151313', '#4a4545')); p.circ(0, 0, RC - 9, null, al('#f2b98a', 0.55), 5); }); p.circ(x, AY, 9, '#e3a06f'); const top = cy - RC; p.rect(x - 15, top - 12, 30, 13, 4, '#1c1a1a'); const hh = 250; p.rect(x - 6, top - hh, 12, hh - 8, 4, p.lin(x - 6, 0, x + 6, 0, '#f6c9a0', '#b8683a')); const k = (Math.cos(a) + 1) / 2, c = mix('#c96f38', '#ffd2a0', k), y = top - hh; p.shade(x + 8, y + 22, 34, 12, 0.3, '#2c1a0c'); p.circ(x, y, 27, p.c2(x, y, 27, c)); p.ell(x - 9, y - 11, 7, 4, -0.5, al('#fff', 0.7)); void i; });
  p.rect(150, 560, 1620, 34, 8, p.lin(0, 560, 0, 594, '#e0b07a', '#a8743e')); S.forEach(({x}) => p.rect(x - 11, 566, 22, 22, 5, '#5a3518')); S.forEach(({x}) => p.rect(x - 6, 560, 12, 34, 2, p.lin(x - 6, 0, x + 6, 0, '#f6c9a0', '#b8683a'))); p.at(1850, AY, TAU * t * 2, 1, () => { p.rect(-10, -74, 20, 84, 8, '#1c1a1a'); p.circ(0, 0, 21, '#3a3636'); p.at(0, -74, 0, 1, () => p.circ(0, 0, 20, p.c2(0, 0, 20, '#c96f38'))); }); p.rect(1770, AY - 8, 80, 16, 4, '#b8683a'); void sh;
};
export const U0968CamshaftRipple = () => <Cv draw={draw} />;
