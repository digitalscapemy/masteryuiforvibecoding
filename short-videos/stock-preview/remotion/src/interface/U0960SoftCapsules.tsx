import {TAU, wave} from '../lib';
import {al, Cv, P, rng, sh} from './U0801LoadSeesaw';
const r = rng(960), CP = [['#b79bff', '#ff9ec2'], ['#8fb8ff', '#b79bff'], ['#ffc39e', '#ff9ec2'], ['#9fe0ff', '#8fb8ff'], ['#ffd9b0', '#ffb39e'], ['#d5b6ff', '#8fd0ff'], ['#ffb3d0', '#ffd9b0']], C = Array.from({length: 13}, (_, i) => ({x: 120 + ((i * 617) % 1700), y: 90 + ((i * 383) % 900), w: 480 + r() * 420, h: 150 + r() * 130, a: -0.55 + r() * 0.35, k: i % 2 ? 1 : -1, q: r(), c: CP[i % 7]}));
const draw = (p: P, t: number) => {
  p.bg('#efe9ff', '#ffeef2', '#e6f2ff'); C.forEach((o) => { const x = o.x + Math.cos(TAU * (t * o.k + o.q)) * 110, y = o.y + Math.sin(TAU * (t + o.q)) * 60, a = o.a + wave(t, 1, o.q) * 0.16; p.at(x, y, a, 1, () => { for (let k = 5; k > 0; k--) p.rect(-o.w / 2 - k * 6 + 18, -o.h / 2 - k * 6 + 34, o.w + k * 12, o.h + k * 12, o.h / 2 + k * 6, al('#5a3f9a', 0.022)); const g = p.lin(-o.w / 2, -o.h / 2, o.w / 2, o.h / 2, al(sh(o.c[0], 0.42), 0.94), al(o.c[0], 0.94), al(o.c[1], 0.94)); p.rect(-o.w / 2, -o.h / 2, o.w, o.h, o.h / 2, g); p.rect(-o.w / 2 + o.h * 0.3, -o.h / 2 + o.h * 0.1, o.w - o.h * 0.6, o.h * 0.26, o.h * 0.13, p.lin(0, -o.h / 2, 0, -o.h * 0.1, al('#ffffff', 0.65), al('#ffffff', 0))); p.ell(o.w / 2 - o.h * 0.5, o.h * 0.16, o.h * 0.3, o.h * 0.22, -0.5, al('#ffffff', 0.13)); }); });
};
export const U0960SoftCapsules = () => <Cv draw={draw} />;
