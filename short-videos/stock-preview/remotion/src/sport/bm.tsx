import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
/** Kit badminton (unit sport-09..12): geometri betul bulu tangkis 16 bulu, raket, gelanggang 13.4 x 6.1 m, net, kamera 3D, kanvas. Gaya ditentukan dalam setiap scene. */
export type V3 = [number, number, number];
export const mod = (x: number, m = 1) => ((x % m) + m) % m;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const ss = (a: number, b: number, x: number) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
/** 0 -> 1 antara a..b, kekal, balik ke 0 antara c..d. */
export const hold = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const hx = (c: string) => { if (c.length < 7) c = '#' + [1, 2, 3].map((i) => c[i] + c[i]).join(''); return [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); };
export const mix = (a: string, b: string, t: number) => { const A = hx(a), B = hx(b); return '#' + A.map((v, i) => Math.round(clamp(lerp(v, B[i], t), 0, 255)).toString(16).padStart(2, '0')).join(''); };
export const rgba = (c: string, a: number) => `rgba(${hx(c).join(',')},${a})`;
export const rnd = (seed: number) => mulberry32(seed);
export const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
export const F = (x: number) => +x.toFixed(1);
export const pts = (p: number[][], close = true) => 'M' + p.map((q) => `${F(q[0])} ${F(q[1])}`).join('L') + (close ? 'Z' : '');

// ---------- bulu tangkis (mm, paksi x: gabus ke +x, bulu ke -x) ----------
export type Feather = {d: string; sh: number[]; z: number; lum: number; i: number; tip: number[]};
export const shuttleGeo = (tilt = 0.3, spin = 0, flare = 1, n = 16) => {
  const c = Math.cos(tilt), s = Math.sin(tilt);
  const P = (a: number, r: number, th: number) => [a * c + r * Math.sin(th) * s, r * Math.cos(th), r * Math.sin(th) * c - a * s];
  const R = (a: number) => 11 + (-a / 66) * (22.5 * flare);
  const dl = (TAU / n) * 0.6;
  const fe: Feather[] = arr(n, (i) => {
    const th = spin + (i / n) * TAU;
    const o: [number, number, number][] = [[-25, -0.15, 1], [-32, -0.8, 1], [-46, -1, 1.02], [-60, -0.95, 1.03], [-66, -0.35, 1.01], [-66.5, 0.35, 0.99], [-61, 0.9, 0.97], [-46, 1, 0.97], [-33, 0.7, 0.98], [-25, 0.15, 1]];
    const q = o.map(([a, k, m]) => P(a, R(a) * m, th + k * dl));
    let d = `M${F((q[0][0] + q[9][0]) / 2)} ${F((q[0][1] + q[9][1]) / 2)}`;
    q.forEach((p, j) => { const nx = q[(j + 1) % 10]; d += `Q${F(p[0])} ${F(p[1])} ${F((p[0] + nx[0]) / 2)} ${F((p[1] + nx[1]) / 2)}`; });
    const a = P(0, 11, th), b = P(-64, R(-64), th);
    return {d: d + 'Z', sh: [a[0], a[1], b[0], b[1]], z: P(-45, R(-45), th)[2], lum: 0.5 - 0.5 * Math.cos(th) * 0.8 + 0.2 * Math.sin(th), i, tip: b};
  }).sort((a, b) => a.z - b.z);
  const ring = (a: number) => { const r = R(a); const x = a * c; return {x, rx: Math.abs(r * s), ry: r, front: `M${F(x)} ${F(-r)}A${F(Math.abs(r * s) + 0.01)} ${F(r)} 0 0 ${s >= 0 ? 1 : 0} ${F(x)} ${F(r)}`}; };
  const r = 13, x0 = 0, x1 = 12 * c, e = Math.abs(r * s);
  const cork = `M${x0} ${-r}L${F(x1)} ${-r}A${r} ${r} 0 0 1 ${F(x1)} ${r}L${x0} ${r}A${F(e + 0.01)} ${r} 0 0 1 ${x0} ${-r}Z`;
  const band = `M${x0} ${-r}L${F(4.5 * c)} ${-r}A${F(e + 0.01)} ${r} 0 0 ${s >= 0 ? 1 : 0} ${F(4.5 * c)} ${r}L${x0} ${r}A${F(e + 0.01)} ${r} 0 0 ${s >= 0 ? 0 : 1} ${x0} ${-r}Z`;
  return {fe, r1: ring(-13), r2: ring(-22), rim: ring(-64), cork, band, x1, e, s, corkTop: s > 0};
};
export type SPal = {v: string; v2: string; ln: string; cork: string; cork2: string; band: string; th: string};
export const WHITE: SPal = {v: '#ffffff', v2: '#aebccb', ln: '#8fa0b3', cork: '#f4efe4', cork2: '#c9bda6', band: '#1f9d63', th: '#e9eef3'};
type SP = {x: number; y: number; s: number; rot?: number; tilt?: number; spin?: number; pal?: Partial<SPal>; flare?: number; line?: number; lw?: number; op?: number};
/** rot dalam darjah: arah gabus (0 = kanan, 90 = bawah). tilt radian: + gabus ke arah kamera. */
export const Shuttle: React.FC<SP> = ({x, y, s, rot = 0, tilt = 0.3, spin = 0, pal, flare = 1, line = 0, lw = 1, op}) => {
  const p = {...WHITE, ...pal}, g = shuttleGeo(tilt, spin, flare);
  const cork = (
    <g>
      <path d={g.cork} fill={p.cork} stroke={line ? p.ln : 'none'} strokeWidth={line} strokeLinejoin="round" />
      <path d={`M${F(g.x1)} 13A13 13 0 0 0 ${F(g.x1 + 12)} 5A16 16 0 0 1 2 9L2 13Z`} fill={p.cork2} opacity={0.75} />
      <ellipse cx={g.x1 + 1} cy={-6} rx={6} ry={2.6} fill="#fff" opacity={0.6} />
      <path d={g.band} fill={p.band} />
    </g>
  );
  return (
    <g transform={`translate(${F(x)} ${F(y)}) rotate(${F(rot)}) scale(${s.toFixed(3)})`} opacity={op}>
      {!g.corkTop && cork}
      {g.fe.map((f) => (
        <g key={f.i}>
          <path d={f.d} fill={mix(p.v, p.v2, f.z < 0 ? 0.55 + f.lum * 0.45 : f.lum * 0.75)} stroke={p.ln} strokeWidth={line || 0.35 * lw} strokeLinejoin="round" />
          <path d={`M${F(f.sh[0])} ${F(f.sh[1])}L${F(f.sh[2])} ${F(f.sh[3])}`} stroke={f.z < 0 ? mix(p.v2, p.ln, 0.4) : mix(p.v, p.ln, 0.35)} strokeWidth={line ? line * 0.7 : 1.1} />
        </g>
      ))}
      <path d={g.r1.front + g.r2.front} fill="none" stroke={p.th} strokeWidth={line ? line : 1.3} />
      {g.corkTop && cork}
    </g>
  );
};
export const shuttleCv = (c: CanvasRenderingContext2D, x: number, y: number, s: number, rotDeg: number, tilt: number, spin: number, pal: Partial<SPal> = {}, a = 1) => {
  const p = {...WHITE, ...pal}, g = shuttleGeo(tilt, spin);
  c.save(); c.globalAlpha *= a; c.translate(x, y); c.rotate((rotDeg * TAU) / 360); c.scale(s, s);
  const cork = () => { c.fillStyle = p.cork; c.fill(new Path2D(g.cork)); c.fillStyle = rgba(p.cork2, 0.75); c.fill(new Path2D(`M${g.x1} 13A13 13 0 0 0 ${g.x1 + 12} 5A16 16 0 0 1 2 9L2 13Z`)); c.fillStyle = p.band; c.fill(new Path2D(g.band)); };
  if (!g.corkTop) cork();
  for (const f of g.fe) {
    const d = new Path2D(f.d);
    c.fillStyle = mix(p.v, p.v2, f.z < 0 ? 0.55 + f.lum * 0.45 : f.lum * 0.75); c.fill(d);
    c.strokeStyle = p.ln; c.lineWidth = 0.35; c.stroke(d); c.lineWidth = 1.1; c.strokeStyle = mix(p.v, p.ln, 0.4);
    c.beginPath(); c.moveTo(f.sh[0], f.sh[1]); c.lineTo(f.sh[2], f.sh[3]); c.stroke();
  }
  c.strokeStyle = p.th; c.lineWidth = 1.3; c.stroke(new Path2D(g.r1.front)); c.stroke(new Path2D(g.r2.front));
  if (g.corkTop) cork();
  c.restore();
};

// ---------- raket (mm, asal = tengah kepala, pemegang ke +y) ----------
const RX = 92, RY = 120;
export const headPath = (k = 1) => { const a = RX * k, b = RY * k; return `M0 ${-b}C${a * 0.66} ${-b} ${a} ${-b * 0.56} ${a} ${-b * 0.06}C${a} ${b * 0.5} ${a * 0.5} ${b * 0.94} 0 ${b}C${-a * 0.5} ${b * 0.94} ${-a} ${b * 0.5} ${-a} ${-b * 0.06}C${-a} ${-b * 0.56} ${-a * 0.66} ${-b} 0 ${-b}Z`; };
const inH = (x: number, y: number) => { const b = y < -7 ? RY - 8 - 7 : RY - 3; return (x / (RX - 4)) ** 2 + ((y + 7) / b) ** 2; };
export const stringSegs = (n: number) => {
  const o: number[][] = [];
  const scan = (v: boolean, c: number) => { let a = NaN, b = NaN; for (let q = -130; q <= 130; q += 1) if (inH(v ? c : q, v ? q : c) < 1) { if (isNaN(a)) a = q; b = q; } if (!isNaN(a)) o.push(v ? [c, a, c, b] : [a, c, b, c]); };
  for (let i = 0; i < n; i++) { const c = ((i + 0.5) / n - 0.5) * 2 * (RX - 6); scan(true, c); }
  const m = Math.round(n * 1.2); for (let i = 0; i < m; i++) { const c = ((i + 0.5) / m - 0.5) * 2 * (RY - 8) - 4; scan(false, c); }
  return o;
};
const SD: Record<number, string> = {};
export const stringsD = (n = 20) => (SD[n] ??= stringSegs(n).map((s) => `M${F(s[0])} ${F(s[1])}L${F(s[2])} ${F(s[3])}`).join(''));
export type RPal = {fr: string; fr2: string; st: string; sh: string; gr: string; gr2: string};
export const RED: RPal = {fr: '#d8352f', fr2: '#ffffff', st: '#f3f6f8', sh: '#2b3038', gr: '#1f242b', gr2: '#3a424d'};
type RP = {x: number; y: number; s: number; rot?: number; yaw?: number; pal?: Partial<RPal>; n?: number; line?: number; ln?: string; sw?: number; op?: number; fw?: number};
export const Racket: React.FC<RP> = ({x, y, s, rot = 0, yaw = 1, pal, n = 20, line = 0, ln = '#1b1b1f', sw = 0.9, op, fw = 9}) => {
  const p = {...RED, ...pal};
  const o = (d: string, w: number) => (line ? <path d={d} fill="none" stroke={ln} strokeWidth={w + line * 2} strokeLinecap="round" /> : null);
  const head = headPath(), shaft = 'M0 124L0 352', cone = 'M-5 342L5 342L12 372L-12 372Z', hd = 'M-12.5 370L12.5 370L13.5 540Q14 552 0 552Q-14 552 -13.5 540Z';
  return (
    <g transform={`translate(${F(x)} ${F(y)}) rotate(${F(rot)}) scale(${(s * (Math.abs(yaw) < 0.04 ? 0.04 : yaw)).toFixed(4)} ${s.toFixed(4)})`} opacity={op}>
      <path d={stringsD(n)} stroke={p.st} strokeWidth={sw} fill="none" />
      {o(shaft, 8)}{o(head, fw)}{line ? <path d={cone + hd} fill={ln} stroke={ln} strokeWidth={line * 2} strokeLinejoin="round" /> : null}
      <path d={shaft} stroke={p.sh} strokeWidth={8} /><path d="M-2 124L-2 352" stroke="#fff" strokeWidth={1.6} opacity={0.35} />
      <path d={head} fill="none" stroke={p.fr} strokeWidth={fw} />
      <path d={head} fill="none" stroke="#fff" strokeWidth={fw * 0.22} opacity={0.4} transform="translate(-1.6 -1.6)" />
      <path d={`M-70 -74C-50 -104 -26 -116 0 -116C26 -116 50 -104 70 -74`} fill="none" stroke={p.fr2} strokeWidth={fw * 0.5} />
      <path d="M-15 112Q0 122 15 112L7 140L-7 140Z" fill={p.fr} />
      <path d={cone} fill={p.fr2} /><path d={hd} fill={p.gr} />
      <path d={arr(10, (i) => `M-13 ${388 + i * 16}L13 ${379 + i * 16}`).join('')} stroke={p.gr2} strokeWidth={3} />
      <path d="M-8 374L-9 544" stroke="#fff" strokeWidth={2.5} opacity={0.16} />
    </g>
  );
};

// ---------- kamera 3D (z ke atas; gelanggang: x panjang -6.7..6.7, y lebar -3.05..3.05) ----------
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const norm = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
export type Cam = {to: (v: V3) => V3; pr: (c: V3) => [number, number]; p: (v: V3) => [number, number, number]; px: (v: V3) => number; eye: V3; near: number; fwd: V3};
export const camera = (eye: V3, look: V3, fov = 45, cx = W / 2, cy = H / 2, roll = 0): Cam => {
  const fw = norm(sub(look, eye)); let r = norm(cross(fw, [0, 0, 1])), u = cross(r, fw);
  if (roll) { const c = Math.cos(roll), s = Math.sin(roll); const r2 = add([r[0] * c, r[1] * c, r[2] * c], u, s); u = add([u[0] * c, u[1] * c, u[2] * c], r, -s); r = r2; }
  const f = W / 2 / Math.tan((fov * Math.PI) / 360);
  const to = (v: V3): V3 => { const d = sub(v, eye); return [dot(d, r), dot(d, u), dot(d, fw)]; };
  const pr = (c: V3): [number, number] => [cx + (f * c[0]) / c[2], cy - (f * c[1]) / c[2]];
  return {to, pr, p: (v) => { const c = to(v); return [...pr(c), c[2]]; }, px: (v) => f / to(v)[2], eye, near: 0.05, fwd: fw};
};
/** Kamera ortografik: s = px seunit. */
export const ortho = (s: number, yaw = 45, pitch = 35.26, cx = W / 2, cy = H / 2): Cam => {
  const a = (yaw * Math.PI) / 180, b = (pitch * Math.PI) / 180;
  const fw: V3 = [-Math.cos(a) * Math.cos(b), -Math.sin(a) * Math.cos(b), -Math.sin(b)], r = norm(cross(fw, [0, 0, 1])), u = cross(r, fw);
  const to = (v: V3): V3 => [dot(v, r), dot(v, u), dot(v, fw) + 1000];
  const pr = (c: V3): [number, number] => [cx + s * c[0], cy - s * c[1]];
  return {to, pr, p: (v) => { const c = to(v); return [...pr(c), c[2]]; }, px: () => s, eye: [-fw[0] * 999, -fw[1] * 999, -fw[2] * 999], near: 0.05, fwd: fw};
};
/** Unjur poligon/garisan dengan potongan satah dekat. */
export const proj = (cam: Cam, p: V3[], close = true): [number, number][] => {
  const q = p.map(cam.to), o: [number, number][] = [], n = q.length;
  for (let i = 0; i < n; i++) {
    const a = q[i], b = q[(i + 1) % n], ia = a[2] > cam.near, ib = b[2] > cam.near;
    if (ia) o.push(cam.pr(a));
    if (ia !== ib && (close || i < n - 1)) { const k = (cam.near - a[2]) / (b[2] - a[2]); o.push(cam.pr([lerp(a[0], b[0], k), lerp(a[1], b[1], k), cam.near])); }
  }
  return o;
};
export const d3 = (cam: Cam, p: V3[], close = true) => { const q = proj(cam, p, close); return q.length > 1 ? pts(q, close) : ''; };
const L = 6.7, B = 3.05, K = 0.04;
/** Garisan gelanggang sebenar sebagai segi empat [x0,y0,x1,y1] meter. */
export const LINES: number[][] = [
  [-L, -B, L, -B + K], [-L, B - K, L, B], [-L, -2.59, L, -2.59 + K], [-L, 2.59 - K, L, 2.59], [-L, -B, -L + K, B], [L - K, -B, L, B],
  [-5.94, -B, -5.94 + K, B], [5.94 - K, -B, 5.94, B], [-1.98 - K, -B, -1.98, B], [1.98, -B, 1.98 + K, B], [-L, -K / 2, -1.98, K / 2], [1.98, -K / 2, L, K / 2]];
export const quad = (r: number[], z = 0): V3[] => [[r[0], r[1], z], [r[2], r[1], z], [r[2], r[3], z], [r[0], r[3], z]];
/** fat = gandaan lebar garisan. */
export const linesD = (cam: Cam, fat = 1, off: V3 = [0, 0, 0]) => LINES.map((r) => { const k = (K * (fat - 1)) / 2; const h = r[2] - r[0] < r[3] - r[1]; const q = h ? [r[0] - k, r[1], r[2] + k, r[3]] : [r[0], r[1] - k, r[2], r[3] + k]; return d3(cam, quad(q, 0.002).map((v) => add(v, off))); }).join('');
export const floorD = (cam: Cam, m = 1, off: V3 = [0, 0, 0]) => d3(cam, quad([-L - m, -B - m, L + m, B + m]).map((v) => add(v, off)));
/** Net: u 0..1 sepanjang lebar, v 0 (atas) .. 1 (bawah). rip = sesaran x meter. */
export const netPt = (u: number, v: number, rip: (u: number, v: number) => number = () => 0): V3 => { const sag = 0.026 * Math.sin(Math.PI * u); return [rip(u, v) * Math.sin(Math.PI * u), lerp(-B, B, u), 1.55 - sag - v * 0.76]; };
export const netD = (cam: Cam, rip?: (u: number, v: number) => number, nu = 60, nv = 8) => {
  let mesh = '';
  const st = rip ? 24 : 2;
  for (let i = 1; i < nu; i++) mesh += d3(cam, arr(rip ? 5 : 2, (j) => netPt(i / nu, 0.09 + (0.91 * j) / (rip ? 4 : 1), rip)), false);
  for (let j = 1; j <= nv; j++) mesh += d3(cam, arr(st + 1, (i) => netPt(i / st, 0.09 + (0.91 * j) / nv, rip)), false);
  const top = arr(25, (i) => netPt(i / 24, 0, rip)), bot = arr(25, (i) => netPt(1 - i / 24, 0.1, rip));
  const post = (y: number) => d3(cam, [[0, y, 0], [0, y, 1.55]] as V3[], false);
  return {mesh, tape: d3(cam, [...top, ...bot]), edge: d3(cam, [netPt(0, 0), netPt(0, 1)], false) + d3(cam, [netPt(1, 0), netPt(1, 1)], false), post: post(-B) + post(B), pw: cam.px([0, -B, 0.8]) * 0.04, pw2: cam.px([0, B, 0.8]) * 0.04};
};
/** Kedudukan skrin bulu tangkis pada titik dunia; dir = arah gabus; big = gandaan saiz. */
export const at3 = (cam: Cam, v: V3, dir: V3, big = 1) => { const a = cam.p(v), c0 = cam.to(v), c1 = cam.to(add(v, norm(dir), 0.1)); const d = norm(sub(c1, c0)); return {x: a[0], y: a[1], s: cam.px(v) * 0.001 * big, rot: (Math.atan2(-d[1], d[0]) * 360) / TAU, tilt: Math.asin(clamp(-d[2], -1, 1)), z: a[2]}; };

// ---------- gerakan ----------
/** Rali 2D: n pukulan (genap) setiap loop antara x0 dan x1, tinggi h. rot = arah gabus (darjah). side = penerima. */
export const rally = (t: number, n: number, x0: number, x1: number, y0: number, h: number | ((i: number) => number), ph = 0.13) => {
  const q = mod(t + ph / n) * n, i = Math.floor(q), u = q - i, a = i % 2 ? x1 : x0, b = i % 2 ? x0 : x1, hh = typeof h === 'number' ? h : h(i % n);
  const f = (w: number) => { const e = 1 - (1 - w) ** 1.35; return [lerp(a, b, e), y0 - hh * (1 - (2 * w ** 1.12 - 1) ** 2)]; };
  const p = f(u), r = f(Math.min(1, u + 0.01)), l = f(Math.max(0, u - 0.01));
  return {x: p[0], y: p[1], rot: (Math.atan2(r[1] - l[1], r[0] - l[0]) * 360) / TAU, u, i, side: i % 2};
};
/** Ayunan sekitar saat pukulan: -1 (tarik) .. +1 (ikut) ; who 0 = x0. */
export const swing = (t: number, n: number, who: number, ph = 0.13) => { const q = mod(t + ph / n) * n; let d = mod(q - who, 2); if (d > 1) d -= 2; return d < 0 ? -ss(-0.75, -0.3, d) + 1.0 * ss(-0.14, 0, d) : ss(0, 0.16, d) - ss(0.3, 0.95, d); };
export const swingHit = (t: number, n: number, who: number, ph = 0.13) => { const q = mod(t + ph / n) * n; let d = mod(q - who, 2); if (d > 1) d -= 2; return Math.exp(-((d / 0.12) ** 2)); };

// ---------- kanvas ----------
/** Kanvas 4K, koordinat 1920x1080. */
export const Cv: React.FC<{draw: (c: CanvasRenderingContext2D, t: number) => void; k?: number}> = ({draw, k = 2}) => {
  const r = useRef<HTMLCanvasElement>(null), t = useT();
  useLayoutEffect(() => { const c = r.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); });
  return <canvas ref={r} width={W * k} height={H * k} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};
/** Butir kertas/filem statik (dilukis sekali). */
export const Grain: React.FC<{a?: number; seed?: number; dark?: string; light?: string; k?: number; fib?: number}> = ({a = 0.08, seed = 5, dark = '#000000', light = '#ffffff', k = 1, fib = 0}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = r.current!.getContext('2d', {willReadFrequently: true})!, w = W * k, h = H * k, im = c.createImageData(w, h), q = mulberry32(seed), D = hx(dark), Li = hx(light);
    for (let i = 0; i < w * h; i++) { const v = q(), e = v > 0.5 ? Li : D; im.data[i * 4] = e[0]; im.data[i * 4 + 1] = e[1]; im.data[i * 4 + 2] = e[2]; im.data[i * 4 + 3] = Math.abs(v - 0.5) * 2 * a * 255; }
    c.putImageData(im, 0, 0);
    c.lineWidth = 1; for (let i = 0; i < fib; i++) { const x = q() * w, y = q() * h, g = q() * TAU, l = 10 + q() * 26; c.strokeStyle = rgba(q() > 0.5 ? dark : light, a * 1.6); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(g) * l, y + Math.sin(g) * l, x + Math.cos(g + 0.6) * l * 1.6, y + Math.sin(g + 0.6) * l * 1.6); c.stroke(); }
  }, []);
  return <canvas ref={r} width={W * k} height={H * k} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, pointerEvents: 'none'}} />;
};
export const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;
export const LG: React.FC<{id: string; s: [number, string, number?][]; x1?: number; y1?: number; x2?: number; y2?: number}> = ({id, s, x1 = 0, y1 = 0, x2 = 0, y2 = 1}) => <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
export const RG: React.FC<{id: string; s: [number, string, number?][]; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
/** Konfeti jatuh berkala (kanvas). k = pusingan jatuh setiap loop. */
export const confetti = (c: CanvasRenderingContext2D, t: number, n: number, cols: string[], seed = 9, o: {s?: number; x0?: number; x1?: number; y0?: number; y1?: number; a?: number} = {}) => {
  const q = mulberry32(seed), {s = 1, x0 = -40, x1 = W + 40, y0 = -60, y1 = H + 60, a = 1} = o;
  for (let i = 0; i < n; i++) {
    const bx = q(), ph = q(), k = 1 + Math.floor(q() * 2), sz = (8 + q() * 13) * s, kr = 2 + Math.floor(q() * 4), kw = 1 + Math.floor(q() * 2), p2 = q(), col = cols[Math.floor(q() * cols.length)], ty = Math.floor(q() * 3), fa = q() * TAU;
    const u = mod(ph + k * t), y = lerp(y0, y1, u), x = lerp(x0, x1, bx) + Math.sin(TAU * (kw * t + p2)) * 46 * s, f = Math.cos(TAU * (kr * t + p2)), e = Math.min(1, u * 12, (1 - u) * 12);
    c.save(); c.globalAlpha *= a * e; c.translate(x, y); c.rotate(fa + Math.sin(TAU * (kw * t + ph)) * 0.9); c.scale(1, f); c.fillStyle = f > 0 ? col : mix(col, '#000000', 0.28);
    if (ty === 0) c.fillRect(-sz / 2, -sz / 3.2, sz, sz / 1.6); else if (ty === 1) { c.beginPath(); c.arc(0, 0, sz * 0.42, 0, TAU); c.fill(); } else { c.beginPath(); c.moveTo(-sz * 0.7, 0); c.quadraticCurveTo(-sz * 0.2, -sz * 0.5, 0, 0); c.quadraticCurveTo(sz * 0.2, sz * 0.5, sz * 0.7, 0); c.lineWidth = sz * 0.28; c.strokeStyle = c.fillStyle; c.stroke(); }
    c.restore();
  }
};

// ---------- mesh 3D perisian ----------
export type Face = {p: V3[]; c: string; m?: number; em?: number; n?: V3; a?: number; bias?: number};
/** m: 0 matte, 1 logam, 2 plastik berkilat. */
export const render3 = (c: CanvasRenderingContext2D, cam: Cam, faces: Face[], o: {light?: V3; amb?: number; fog?: string; f0?: number; f1?: number; two?: boolean; sky?: string} = {}) => {
  const lt = norm(o.light ?? [0.4, -0.6, 0.9]), amb = o.amb ?? 0.42;
  const Q = faces.map((f) => { const ctr = f.p.reduce((a, b) => add(a, b), [0, 0, 0] as V3).map((v) => v / f.p.length) as V3; let n = f.n ?? norm(cross(sub(f.p[1], f.p[0]), sub(f.p[f.p.length - 1], f.p[0]))); const view = norm(sub(cam.eye, ctr)); const facing = dot(n, view); if (facing < 0) n = [-n[0], -n[1], -n[2]]; return {f, n, view, facing, z: cam.to(ctr)[2] + (f.bias ?? 0)}; });
  Q.sort((a, b) => b.z - a.z);
  for (const {f, n, view, z} of Q) {
    if (z < cam.near) continue;
    const q = proj(cam, f.p); if (q.length < 3) continue;
    const d = Math.max(0, dot(n, lt)), rf = add([n[0] * 2 * dot(n, view), n[1] * 2 * dot(n, view), n[2] * 2 * dot(n, view)], view, -1);
    let col: string;
    if (f.em) col = f.c;
    else if (f.m === 1) { const e = 0.5 + 0.5 * Math.sin(rf[2] * 5.2 + rf[0] * 2.6 + 0.6), sp = Math.max(0, dot(rf, lt)) ** 24; col = mix(mix(mix(f.c, '#000000', 0.62), f.c, 0.25 + 0.55 * e + d * 0.35), '#ffffff', clamp(sp * 0.9 + (e > 0.86 ? (e - 0.86) * 3.2 : 0))); }
    else { const sp = f.m === 2 ? Math.max(0, dot(rf, lt)) ** 30 * 0.7 : 0, k = amb + (1 - amb) * d * 1.15; col = mix(k < 1 ? mix(f.c, o.sky ?? '#0b1024', 1 - k) : f.c, '#ffffff', clamp(sp + Math.max(0, k - 1) * 0.5)); }
    if (o.fog) col = mix(col, o.fog, clamp((z - (o.f0 ?? 10)) / ((o.f1 ?? 40) - (o.f0 ?? 10))));
    c.globalAlpha = f.a ?? 1; c.fillStyle = col; c.strokeStyle = col; c.lineWidth = 0.7; c.lineJoin = 'round';
    c.beginPath(); q.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); c.closePath(); c.fill(); if (!f.a) c.stroke();
  }
  c.globalAlpha = 1;
};
export const box = (x: number, y: number, z: number, w: number, d: number, h: number, c: string, top = c, m = 0): Face[] => {
  const a: V3[] = [[x - w / 2, y - d / 2, z], [x + w / 2, y - d / 2, z], [x + w / 2, y + d / 2, z], [x - w / 2, y + d / 2, z]], b = a.map((v) => [v[0], v[1], z + h] as V3);
  return [{p: b, c: top, m}, ...arr(4, (i) => ({p: [a[i], a[(i + 1) % 4], b[(i + 1) % 4], b[i]], c, m}))];
};
/** Lathe sekitar paksi z: profil [r, z][]. */
export const lathe = (pr: number[][], c: string | ((j: number, i: number) => string), n = 32, m = 0, at: V3 = [0, 0, 0], ph = 0): Face[] => {
  const o: Face[] = [], P = (j: number, i: number): V3 => { const a = ph + (i / n) * TAU; return [at[0] + pr[j][0] * Math.cos(a), at[1] + pr[j][0] * Math.sin(a), at[2] + pr[j][1]]; };
  for (let j = 0; j < pr.length - 1; j++) for (let i = 0; i < n; i++) { const a = ph + ((i + 0.5) / n) * TAU, dr = pr[j + 1][0] - pr[j][0], dz = pr[j + 1][1] - pr[j][1]; o.push({p: [P(j, i), P(j, i + 1), P(j + 1, i + 1), P(j + 1, i)], c: typeof c === 'string' ? c : c(j, i), m, n: norm([dz * Math.cos(a), dz * Math.sin(a), -dr])}); }
  return o;
};
export const sphere = (r: number, c: string, n = 20, m = 0, at: V3 = [0, 0, 0]) => lathe(arr(Math.round(n / 2) + 1, (j) => { const a = -Math.PI / 2 + (j / Math.round(n / 2)) * Math.PI; return [r * Math.cos(a), r * Math.sin(a)]; }), c, n, m, at);
/** Tiub sepanjang laluan titik. */
export const tube = (path: V3[], r: number | ((i: number) => number), c: string | ((i: number) => string), n = 8, m = 0, close = false): Face[] => {
  const k = path.length, o: Face[] = []; let up: V3 = [0.13, 0.21, 0.97];
  const ring = path.map((p, i) => { const a = path[close ? (i + k - 1) % k : Math.max(0, i - 1)], b = path[close ? (i + 1) % k : Math.min(k - 1, i + 1)], tg = norm(sub(b, a)), s = norm(cross(tg, up)), u = cross(s, tg); up = u; const R = typeof r === 'number' ? r : r(i); return arr(n, (j) => { const q = (j / n) * TAU; return add(add(p, s, Math.cos(q) * R), u, Math.sin(q) * R); }); });
  for (let i = 0; i < k - (close ? 0 : 1); i++) for (let j = 0; j < n; j++) { const A = ring[i], D = ring[(i + 1) % k]; o.push({p: [A[j], A[(j + 1) % n], D[(j + 1) % n], D[j]], c: typeof c === 'string' ? c : c(i), m}); }
  return o;
};
/** Bulu tangkis mesh (unit = mm*k), M menukar titik tempatan (x = gabus). gap = jarak letupan bahagian. */
export const shuttleMesh = (M: (v: V3) => V3, spin = 0, col: Partial<SPal> = {}, m = 0): Face[] => {
  const p = {...WHITE, ...col}, o: Face[] = [], R = (a: number) => 11 + (-a / 66) * 22.5, P = (a: number, r: number, th: number): V3 => M([a, r * Math.cos(th), r * Math.sin(th)]);
  for (let i = 0; i < 16; i++) {
    const th = spin + (i / 16) * TAU, dl = (TAU / 16) * 0.6, st = [[-25, 0.15], [-33, 0.8], [-46, 1], [-59, 0.95], [-66, 0.4]];
    for (let j = 0; j < 4; j++) { const [a, w] = st[j], [b, v] = st[j + 1]; for (const g of [-1, 1]) o.push({p: [P(a, R(a) * (1 + 0.02 * g), th + g * w * dl), P(a, R(a), th), P(b, R(b), th), P(b, R(b) * (1 + 0.02 * g), th + g * v * dl)], c: g > 0 ? p.v : mix(p.v, p.v2, 0.18), m}); }
    o.push({p: [P(0, 10.6, th - 0.06), P(0, 10.6, th + 0.06), P(-62, R(-62) + 0.5, th + 0.018), P(-62, R(-62) + 0.5, th - 0.018)], c: p.ln, m, bias: -0.0001});
  }
  for (const a of [-13, -22]) for (let i = 0; i < 32; i++) { const q = (i / 32) * TAU, q2 = ((i + 1) / 32) * TAU, r = R(a) + 0.7; o.push({p: [P(a - 0.8, r, q), P(a - 0.8, r, q2), P(a + 0.8, r, q2), P(a + 0.8, r, q)], c: p.th, m}); }
  const pr = [[0, 11], [0, 13], [4.5, 13], [12, 13], [14.5, 12.8], [17, 12], [19.3, 10.7], [21.5, 9], [23.2, 6.9], [24.4, 4.4], [25, 0.01]];
  for (let j = 0; j < pr.length - 1; j++) for (let i = 0; i < 36; i++) { const q = (i / 36) * TAU, q2 = ((i + 1) / 36) * TAU; o.push({p: [P(pr[j][0], pr[j][1], q), P(pr[j][0], pr[j][1], q2), P(pr[j + 1][0], pr[j + 1][1], q2), P(pr[j + 1][0], pr[j + 1][1], q)], c: j === 1 ? p.band : p.cork, m: m || 2}); }
  return o;
};
/** Matriks putaran ZYX + skala + pindah. */
export const xf = (at: V3, s: number, rz = 0, ry = 0, rx = 0) => { const [a, b, c, d, e, f] = [Math.cos(rz), Math.sin(rz), Math.cos(ry), Math.sin(ry), Math.cos(rx), Math.sin(rx)]; return (v: V3): V3 => { const y1 = v[1] * e - v[2] * f, z1 = v[1] * f + v[2] * e, x2 = v[0] * c + z1 * d, z2 = -v[0] * d + z1 * c; return [at[0] + s * (x2 * a - y1 * b), at[1] + s * (x2 * b + y1 * a), at[2] + s * z2]; }; };
/** Raket mesh: asal tengah kepala, pemegang ke -z tempatan, muka menghadap y. */
export const racketMesh = (M: (v: V3) => V3, col: Partial<RPal> = {}, n = 14, m = 2): Face[] => {
  const p = {...RED, ...col}, hd = arr(48, (i) => { const a = (i / 48) * TAU, z = Math.cos(a); return M([92 * Math.sin(a) * (1 + 0.05 * z), 0, 120 * z]); });
  const o = tube(hd, M([0, 0, 0]) && 5 * sc(M), (i) => (i < 8 || i > 40 ? p.fr2 : p.fr), 7, m, true);
  o.push(...tube([M([0, 0, -118]), M([0, 0, -235]), M([0, 0, -352])], 4 * sc(M), p.sh, 7, m), ...tube([M([0, 0, -342]), M([0, 0, -372])], (i) => (i ? 12 : 5) * sc(M), p.fr2, 9, m), ...tube(arr(9, (i) => M([0, 0, -370 - i * 22])), 13 * sc(M), (i) => (i % 2 ? p.gr : p.gr2), 9, 0));
  for (const s of stringSegs(n)) { const v = s[0] === s[2], w = 0.55; o.push({p: v ? [M([s[0] - w, 0, -s[1]]), M([s[0] + w, 0, -s[1]]), M([s[0] + w, 0, -s[3]]), M([s[0] - w, 0, -s[3]])] : [M([s[0], 0, -s[1] - w]), M([s[2], 0, -s[1] - w]), M([s[2], 0, -s[1] + w]), M([s[0], 0, -s[1] + w])], c: p.st, em: 1}); }
  return o;
};
const sc = (M: (v: V3) => V3) => Math.hypot(...sub(M([1, 0, 0]), M([0, 0, 0])));

// ---------- pembantu lukisan ----------
export const glow = (c: CanvasRenderingContext2D, x: number, y: number, r: number, col: string, a = 1, sy = 1) => { c.save(); c.translate(x, y); c.scale(1, sy); const g = c.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, rgba(col, a)); g.addColorStop(0.35, rgba(col, a * 0.42)); g.addColorStop(1, rgba(col, 0)); c.fillStyle = g; c.fillRect(-r, -r, r * 2, r * 2); c.restore(); };
export const vig = (c: CanvasRenderingContext2D, a = 0.5, col = '#000000', r0 = 480) => { const v = c.createRadialGradient(W / 2, H / 2, r0, W / 2, H / 2, 1180); v.addColorStop(0, rgba(col, 0)); v.addColorStop(1, rgba(col, a)); c.fillStyle = v; c.fillRect(0, 0, W, H); };
export const vgrad = (c: CanvasRenderingContext2D, s: [number, string][], y0 = 0, y1 = H) => { const g = c.createLinearGradient(0, y0, 0, y1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
export const fillP = (c: CanvasRenderingContext2D, d: string, col: string | CanvasGradient) => { c.fillStyle = col; c.fill(new Path2D(d)); };
export const strokeP = (c: CanvasRenderingContext2D, d: string, col: string | CanvasGradient, w: number) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(new Path2D(d)); };
/** Sapuan cat air: poligon bergerigi lut cahaya berlapis. */
export const wash = (c: CanvasRenderingContext2D, p: number[][], col: string, a = 0.5, seed = 1, j = 14, n = 5) => { const q = rnd(seed); for (let k = 0; k < n; k++) { const o: number[][] = []; p.forEach((u, i) => { const v = p[(i + 1) % p.length], m = Math.max(1, Math.round(Math.hypot(v[0] - u[0], v[1] - u[1]) / 46)); for (let b = 0; b < m; b++) o.push([lerp(u[0], v[0], b / m) + (q() - 0.5) * j * 2, lerp(u[1], v[1], b / m) + (q() - 0.5) * j * 2]); }); c.beginPath(); o.forEach((w, i) => { const x = o[(i + 1) % o.length], mx = (w[0] + x[0]) / 2, my = (w[1] + x[1]) / 2; i ? c.quadraticCurveTo(w[0], w[1], mx, my) : c.moveTo(mx, my); }); c.closePath(); c.fillStyle = rgba(col, a / n * 1.5); c.fill(); if (k === 0) { c.strokeStyle = rgba(mix(col, '#000000', 0.25), a * 0.35); c.lineWidth = 2; c.stroke(); } } };
/** Net pandangan depan: x0..x1, pita di y, tinggi h, amp alun px. */
export const netFront = (x0: number, x1: number, y: number, h: number, t: number, amp = 6, nx = 60, ny = 8, sag = 8) => {
  const f = (u: number, v: number) => [lerp(x0, x1, u) + amp * 0.5 * Math.sin(Math.PI * u) * wave(t, 2, u * 2 + v), y + sag * Math.sin(Math.PI * u) + v * h + amp * Math.sin(Math.PI * u) * v * wave(t, 2, u * 1.5)];
  let mesh = ''; for (let i = 0; i <= nx; i++) mesh += pts(arr(4, (j) => f(i / nx, 0.1 + 0.3 * j)), false); for (let j = 1; j <= ny; j++) mesh += pts(arr(25, (i) => f(i / 24, 0.1 + (0.9 * j) / ny)), false);
  return {mesh, tape: pts([...arr(25, (i) => f(i / 24, 0)), ...arr(25, (i) => f(1 - i / 24, 0.11))])};
};
/** Piala generik 2D, asal = tengah tapak, tinggi ~300. */
export const Cup: React.FC<{x: number; y: number; s: number; c?: string; d?: string; l?: string; base?: string; ln?: string; lw?: number}> = ({x, y, s, c = '#e8b23a', d = '#a8701a', l = '#fff1b8', base = '#2b2d3a', ln = 'none', lw = 0}) => (
  <g transform={`translate(${F(x)} ${F(y)}) scale(${s})`} stroke={ln} strokeWidth={lw} strokeLinejoin="round">
    <path d="M-86 -268C-150 -272 -150 -168 -62 -160M86 -268C150 -272 150 -168 62 -160" fill="none" stroke={ln === 'none' ? d : ln} strokeWidth={ln === 'none' ? 15 : 15 + lw * 2} /><path d="M-86 -268C-150 -272 -150 -168 -62 -160M86 -268C150 -272 150 -168 62 -160" fill="none" stroke={c} strokeWidth={11} />
    <path d="M-92 -296H92C92 -190 62 -132 18 -118L22 -74H-22L-18 -118C-62 -132 -92 -190 -92 -296Z" fill={c} />
    <path d="M30 -296H92C92 -190 62 -132 18 -118L22 -74H4C10 -130 34 -180 30 -296Z" fill={d} stroke="none" opacity={0.65} /><path d="M-74 -286H-48C-46 -220 -36 -176 -22 -146C-54 -170 -74 -226 -74 -286Z" fill={l} stroke="none" opacity={0.8} />
    <ellipse cx={0} cy={-296} rx={92} ry={11} fill={l} /><path d="M-22 -74H22L46 -50H-46Z" fill={c} /><path d="M-62 -50H62V0H-62Z" fill={base} /><path d="M-36 -36H36V-16H-36Z" fill={c} stroke="none" />
  </g>
);
/** Piala lathe 3D (tinggi ~1 unit). */
export const CUP: number[][] = [[0.3, 0], [0.3, 0.07], [0.27, 0.09], [0.13, 0.13], [0.06, 0.2], [0.05, 0.3], [0.08, 0.36], [0.05, 0.4], [0.17, 0.46], [0.27, 0.56], [0.33, 0.7], [0.36, 0.86], [0.38, 1], [0.35, 1], [0.32, 0.86], [0.2, 0.55], [0.01, 0.5]];
