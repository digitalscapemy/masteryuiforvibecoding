import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU} from '../lib';
import {clamp, cross, dot, norm, P3, Px, rotX, rotY, smooth} from './M201CompassConstruct';

/** Bola tembaga berukir girih ikosahedral: corak dikira dengan pantulan cermin pada sfera, berputar 144 darjah. */
const G = (1 + Math.sqrt(5)) / 2, CX = 1270, CY = 530, R = 400;
const V5 = norm([0, 1, G]), V5b = norm([0, -1, G]), V5c = norm([G, 0, 1]), V3 = norm([V5[0] + V5b[0] + V5c[0], V5[1] + V5b[1] + V5c[1], V5[2] + V5b[2] + V5c[2]]), V2 = norm([V5[0] + V5b[0], V5[1] + V5b[1], V5[2] + V5b[2]]);
const orient = (n: P3, inside: P3): P3 => (dot(n, inside) < 0 ? [-n[0], -n[1], -n[2]] : n);
const M1 = orient(norm(cross(V5, V2)), V3), M2 = orient(norm(cross(V2, V3)), V5), M3 = orient(norm(cross(V3, V5)), V2);
// garis Hankin melalui titik tengah tepi (V2) pada dua sudut
const tan5 = norm([V5[0] - V2[0] * dot(V5, V2), V5[1] - V2[1] * dot(V5, V2), V5[2] - V2[2] * dot(V5, V2)]), tan3 = norm(cross(V2, tan5)), t3: P3 = dot(tan3, V3) < 0 ? [-tan3[0], -tan3[1], -tan3[2]] : tan3;
const line = (a: number): P3 => norm(cross(V2, [tan5[0] * Math.cos(a) + t3[0] * Math.sin(a), tan5[1] * Math.cos(a) + t3[1] * Math.sin(a), tan5[2] * Math.cos(a) + t3[2] * Math.sin(a)]));
const L1 = line(0.62), L2 = line(1.22), D5 = 0.985, KEY = norm([-0.5, -0.55, 0.8]);
const AX = Math.atan2(1, G);
const hgt = (p: P3): number => { // 1 = jalur timbul, 0 = lekuk
  let [x, y, z] = p;
  for (let i = 0; i < 9; i++) { let c = 0; for (const m of [M1, M2, M3]) { const d = x * m[0] + y * m[1] + z * m[2]; if (d < 0) { x -= 2 * d * m[0]; y -= 2 * d * m[1]; z -= 2 * d * m[2]; c = 1; } } if (!c) break; }
  const a = Math.abs(x * L1[0] + y * L1[1] + z * L1[2]), c5 = x * V5[0] + y * V5[1] + z * V5[2], ring = Math.abs(Math.acos(Math.min(1, c5)) - 0.115), e = x * M2[0] + y * M2[1] + z * M2[2];
  const a2 = Math.abs(x * L2[0] + y * L2[1] + z * L2[2]);
  let h = Math.max(smooth((0.034 - a) / 0.012), smooth((0.02 - a2) / 0.01)); h = Math.max(h, smooth((0.016 - ring) / 0.009)); h = Math.max(h, 0.85 * smooth((0.011 - e) / 0.008)); if (c5 > D5 + 0.0125) h = Math.max(h, 0.9 * smooth((c5 - D5 - 0.0125) / 0.0012));
  return h;
};
let ck = -1, ca = 1, sa = 0;
const back = (x: number, y: number, z: number): P3 => { const q = rotX([x, y, z], -0.34), r: P3 = [q[0] * ca - q[2] * sa, q[1], q[0] * sa + q[2] * ca]; return rotX(r, -(Math.PI / 2 - AX)); };
const f = (px: number, py: number, t: number, o: Float32Array) => {
  if (ck !== t) { ck = t; const a = (t * TAU * 2) / 5; ca = Math.cos(a); sa = Math.sin(a); }
  const gx = (px - CX) / R, gy = (py - CY) / R, d2 = gx * gx + gy * gy;
  // latar studio + lantai
  const w = Math.exp(-(((px - 1500) / 760) ** 2 + ((py - 330) / 520) ** 2)); let r = 34 + 62 * w, g = 38 + 52 * w, b = 44 + 48 * w; if (py > 860) { const k = clamp((py - 860) / 40); r = r * (1 - k * 0.3) + 10 * k; g = g * (1 - k * 0.32) + 8 * k; b = b * (1 - k * 0.34) + 7 * k; const s = Math.exp(-(((px - CX - 90) / 330) ** 2 + ((py - 945) / 34) ** 2)); r *= 1 - 0.85 * s; g *= 1 - 0.85 * s; b *= 1 - 0.85 * s; }
  if (d2 < 1.012) {
    const z = Math.sqrt(Math.max(0, 1 - d2)), e = 0.0032, p = back(gx, gy, z), h = hgt(p), hx = hgt(back(gx + e, gy, Math.sqrt(Math.max(0, 1 - (gx + e) ** 2 - d2 + gx * gx)))), hy = hgt(back(gx, gy + e, Math.sqrt(Math.max(0, 1 - d2 + gy * gy - (gy + e) ** 2))));
    const nn = norm([gx - (hx - h) * 0.9, gy - (hy - h) * 0.9, z + 0.02]), df = clamp(dot(nn, KEY)), sp = clamp(2 * dot(nn, KEY) * nn[2] - KEY[2]) ** 22, rm = clamp(nn[0] * 0.86 + nn[1] * 0.1 - 0.42) ** 1.6 * 1.5, amb = 0.26 + 0.12 * clamp(-nn[1]);
    const k = h, br = 92 + 150 * k, bg = 40 + 74 * k, bb = 26 + 38 * k, lt = amb + 1.1 * df; let R0 = (k * br + (1 - k) * 18) * lt, G0 = (k * bg + (1 - k) * 62) * lt, B0 = (k * bb + (1 - k) * 62) * lt; R0 += sp * (190 * k + 50) + rm * 90 * (0.4 + k); G0 += sp * (150 * k + 70) + rm * 74 * (0.4 + k); B0 += sp * (104 * k + 70) + rm * 66 * (0.4 + k);
    const al = clamp((1 - Math.sqrt(d2)) * R * 0.9 + 0.5); r += (R0 - r) * al; g += (G0 - g) * al; b += (B0 - b) * al;
  }
  o[0] = r; o[1] = g; o[2] = b;
};
void rotY;
export const M224GirihSphere: React.FC = () => <AbsoluteFill style={{background: '#22262b'}}><Px f={f} res={1.5} /></AbsoluteFill>;
