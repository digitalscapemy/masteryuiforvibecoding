import {pulse, TAU, wave} from '../lib';
import {al, Cv, P, sh} from './U0801LoadSeesaw';
const draw = (p: P, t: number) => {
  p.bg('#2a1a15', '#4a2c1e'); p.glow(520, 380, 900, '#ffb163', 0.5);
  p.rect(0, 830, 1920, 250, 0, p.lin(0, 830, 0, 1080, '#7a4727', '#3b1f12'));
  for (let i = 0; i < 7; i++) p.curve([0, 1, 2, 3, 4, 5, 6, 7].map((k) => [k * 280, 850 + i * 36 + Math.sin(k * 1.7 + i) * 7] as any), null, al('#2a1208', 0.3), 3);
  const X = 560, a = wave(t, 5) * 0.42;
  p.shade(X + 70, 905, 430, 56, 0.6, '#120602');
  p.poly([[X - 120, 130], [X + 120, 130], [X + 262, 880], [X - 262, 880]], p.lin(X - 262, 0, X + 262, 0, '#9c5a2d', '#6d3819', '#3d1c0c'));
  p.poly([[X - 92, 200], [X + 92, 200], [X + 190, 742], [X - 190, 742]], p.lin(0, 200, 0, 742, '#1b0e09', '#3a2014'), '#c98a4e', 6);
  p.poly([[X - 120, 130], [X + 120, 130], [X + 108, 92], [X - 108, 92]], '#b06a38');
  // skala tik
  for (let i = 0; i < 14; i++) { const y = 250 + i * 30; p.rect(X - 30 - (i % 2 ? 0 : 12), y, 60 + (i % 2 ? 0 : 24), 5, 2, al('#e9c38d', 0.65)); }
  p.rect(X - 276, 770, 552, 118, 16, p.lin(0, 770, 0, 888, '#a9632f', '#5f2f14')); p.rect(X - 300, 876, 600, 30, 10, '#4a2410');
  for (let i = 0; i < 10; i++) { const on = pulse(t * 1, ((i + 0.5) / 10), 0.035) + (i === 0 ? 0 : 0); p.circ(X - 216 + i * 48, 826, 13, '#2a1208'); p.circ(X - 216 + i * 48, 826, 10, al('#ffc35a', 0.25 + 0.75 * on)); if (on > 0.05) p.glow(X - 216 + i * 48, 826, 60, '#ffc35a', on); }
  p.at(X, 752, a, 1, () => { p.a(0.35, () => p.rect(8, -610, 12, 610, 5, '#000')); p.rect(-6, -620, 12, 620, 5, p.lin(-6, 0, 6, 0, '#fff3cf', '#b9862f')); p.poly([[-46, -430], [46, -430], [32, -360], [-32, -360]], p.lin(-46, 0, 46, 0, '#ffdf9a', '#c48a2c', '#7b4e12')); p.circ(0, -395, 9, '#5a370a'); });
  p.circ(X, 752, 20, p.c2(X, 752, 20, '#d79a3e'));
  // denyut: gelang bunyi
  for (let k = 0; k < 3; k++) { const u = (t * 5 + k / 3) % 1; p.arc(X, 300, 260 + u * 620, -0.55, 0.35, al('#ffd08a', 0.3 * Math.sin(Math.PI * u)), 5); }
  // tanaman & buku ringkas di belakang kanan (kabur lembut)
  p.a(0.5, () => { p.rect(1500, 690, 330, 46, 8, '#7e3b2a'); p.rect(1530, 644, 280, 46, 8, '#35525a'); p.rect(1490, 736, 350, 94, 10, '#8b6a3a'); });
  p.vig(0.55, '#0c0402'); p.grain(0.05); void TAU; void sh;
};
export const U0807UptimeMetronome = () => <Cv draw={draw} />;
