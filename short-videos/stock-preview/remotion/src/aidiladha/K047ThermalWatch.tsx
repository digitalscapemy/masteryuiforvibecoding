import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pandangan kamera haba: kambing di padang malam, badan panas kuning putih, latar ungu sejuk, kotak pengesanan mengekori. */
type Pt = [number, number];
const f1 = (n: number) => n.toFixed(1);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const curve = (p: Pt[], closed = true) => {
  const n = p.length, g = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`;
  }
  return closed ? d + 'Z' : d;
};
/** Tiub berlainan tebal sepanjang titik (kaki, leher, tanduk, ekor). */
const tube = (p: Pt[], w: number[]) => {
  const l: Pt[] = [], r: Pt[] = [];
  p.forEach(([x, y], i) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], q = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (-(b[1] - a[1]) / q) * w[i] / 2, ny = ((b[0] - a[0]) / q) * w[i] / 2;
    l.push([x + nx, y + ny]); r.unshift([x - nx, y - ny]);
  });
  return curve([...l, ...r]);
};
type Kind = 'ram' | 'goat' | 'cow' | 'buffalo' | 'camel';
type Part = {n: string; d: string; m?: string};
const rotM = (deg: number, x: number, y: number) => { const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return `matrix(${c.toFixed(4)},${s.toFixed(4)},${(-s).toFixed(4)},${c.toFixed(4)},${f1(x)},${f1(y)})`; };
const scallop = (cx: number, cy: number, rx: number, ry: number, n: number, k = 1.12) => {
  const p = Array.from({length: n}, (_, i): Pt => [cx + Math.cos((i / n) * TAU) * rx, cy + Math.sin((i / n) * TAU) * ry]);
  return `M${f1(p[0][0])} ${f1(p[0][1])}` + p.map((a, i) => { const b = p[(i + 1) % n], r = (Math.hypot(b[0] - a[0], b[1] - a[1]) / 2) * k; return `A${f1(r)} ${f1(r)} 0 0 1 ${f1(b[0])} ${f1(b[1])}`; }).join('') + 'Z';
};
const SPEC = {
  ram: {hip: [-78, 76], top: -112, w: [40, 19, 13], A: 26, sp: 20, tail: [[-124, -168], [-146, -150], [-150, -118]], tw: [34, 40, 22]},
  goat: {hip: [-86, 78], top: -138, w: [52, 20, 13], A: 32, sp: 22, tail: [[-112, -184], [-132, -206], [-138, -226]], tw: [20, 18, 6]},
  cow: {hip: [-146, 122], top: -196, w: [84, 34, 22], A: 48, sp: 30, tail: [[-180, -284], [-206, -250], [-208, -180], [-212, -120]], tw: [18, 12, 9, 7]},
  buffalo: {hip: [-150, 124], top: -176, w: [92, 38, 26], A: 44, sp: 32, tail: [[-186, -262], [-210, -230], [-212, -170], [-216, -120]], tw: [18, 12, 9, 7]},
  camel: {hip: [-98, 92], top: -236, w: [72, 28, 19], A: 56, sp: 26, tail: [[-134, -262], [-154, -230], [-156, -180]], tw: [14, 9, 8]},
} as const;
/** Haiwan sisi menghadap kanan, tapak kaki y=0. g = fasa jalan (kitaran) atau null berdiri; h = tunduk kepala darjah; j = kunyah 0..1; w = kibas ekor -1..1; e = telinga. */
const beast = (k: Kind, o: {g?: number | null; h?: number; j?: number; w?: number; e?: number; amp?: number} = {}): Part[] => {
  const {g = null, h = 0, j = 0, w = 0, e = 0, amp = 1} = o, s = SPEC[k], A = s.A * amp;
  const leg = (front: boolean, far: boolean, ph: number): Part[] => {
    let dx = 0, up = 0;
    if (g !== null) { const p = (((g + ph) % 1) + 1) % 1; if (p < 0.6) dx = A * (1 - p / 0.3); else { const q = (p - 0.6) / 0.4; dx = -A * Math.cos(q * Math.PI); up = Math.sin(q * Math.PI); } }
    const x = s.hip[front ? 1 : 0] + (far ? s.sp : -s.sp * 0.3), L = -s.top, fx = x + dx, fy = -up * L * 0.14, b = front ? 1 : -1;
    const kx = x + dx * 0.45 + b * (front ? 2 : 10) * (L / 130) + up * L * (front ? 0.13 : 0.05), ky = -L * (front ? 0.47 : 0.5) - up * L * 0.05;
    const ax = fx - (front ? 1 : 3) * (L / 130) - up * L * 0.05, ay = fy - L * 0.13;
    const n = far ? 'far' : 'leg', hw = s.w[2];
    return [{n, d: tube([[x - b * 4, s.top - L * 0.16], [x + dx * 0.12 - (front ? 0 : 3), s.top + L * 0.16], [kx, ky], [ax, ay], [fx, fy - 6]], [s.w[0], s.w[0] * 0.8, s.w[1], hw, hw * 1.1])},
      {n: far ? 'farhoof' : 'hoof', d: `M${f1(fx - hw * 0.6)} ${f1(fy - hw * 0.9)}L${f1(fx + hw * 0.55)} ${f1(fy - hw * 0.9)}L${f1(fx + hw * 1.0)} ${f1(fy)}L${f1(fx - hw * 0.75)} ${f1(fy)}Z`}];
  };
  const out: Part[] = [...leg(false, true, 0.5), ...leg(true, true, 0.25)];
  const tl = s.tail.map(([x, y], i): Pt => [x + w * i * i * (k === 'goat' ? 4 : 7), y + Math.abs(w) * -i * 3]);
  out.push({n: 'tail', d: tube(tl, [...s.tw])});
  if (k === 'cow' || k === 'buffalo' || k === 'camel') { const [tx, ty] = tl[tl.length - 1]; out.push({n: 'tuft', d: tube([[tx, ty - 6], [tx + w * 8, ty + 22], [tx + w * 16, ty + 48]], [8, 20, 5])}); }
  const near = [...leg(false, false, 0), ...leg(true, false, 0.75)];
  const hd = (x: number, y: number, r = h) => rotM(r, x, y);
  const H1 = (n: string, d: string, x: number, y: number) => out.push({n, d, m: hd(x, y)});
  if (k === 'ram') {
    out.push(...near, {n: 'body', d: scallop(-8, -156, 124, 70, 17)}, {n: 'neck', d: tube([[62, -170], [98, -196], [122, -222]], [96, 78, 52])});
    const c = [120, -224] as const;
    H1('jaw', curve([[6, 18], [40, 26 + j * 5], [62, 30 + j * 7], [66, 22 + j * 4], [30, 12]]), ...c);
    H1('head', curve([[-16, -8], [0, -27], [26, -25], [54, -4], [73, 14], [74, 27], [60, 31], [30, 26], [4, 22], [-12, 12]]), ...c);
    H1('mark', curve([[56, 2], [73, 14], [74, 27], [60, 31], [54, 18]]), ...c);
    H1('ear', tube([[-6, -4], [-24, 4 + e * 4], [-42, 16 + e * 9]], [12, 20, 5]), ...c);
    H1('eye', 'M20 -8a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z', ...c);
    H1('horn', tube(Array.from({length: 13}, (_, i): Pt => { const a = -1.35 - i * 0.43, r = 34 - i * 1.55; return [-8 + Math.cos(a) * r, 0 + Math.sin(a) * r]; }), Array.from({length: 13}, (_, i) => 21 - i * 1.45)), ...c);
  } else if (k === 'goat') {
    out.push(...near, {n: 'body', d: curve([[-118, -178], [-84, -194], [-30, -186], [30, -184], [74, -198], [104, -180], [112, -146], [96, -112], [40, -100], [-36, -100], [-84, -114], [-120, -136]])}, {n: 'neck', d: tube([[70, -158], [104, -204], [132, -254]], [84, 56, 38])});
    const c = [134, -258] as const;
    H1('horn', tube([[6, -20], [2, -50], [-18, -80], [-50, -98]], [15, 13, 9, 3]), ...c);
    H1('beard', curve([[42, 26], [62, 30], [60, 54], [48 + w * 5, 80], [44, 54]]), ...c);
    H1('jaw', curve([[6, 14], [36, 26 + j * 5], [60, 34 + j * 7], [68, 26 + j * 4], [30, 10]]), ...c);
    H1('head', curve([[-16, -4], [-2, -23], [20, -24], [48, -6], [74, 12], [78, 25], [66, 32], [36, 26], [6, 20], [-12, 12]]), ...c);
    H1('mark', curve([[60, 4], [74, 12], [78, 25], [66, 32], [58, 20]]), ...c);
    H1('ear', tube([[-4, -10], [-26, -4 + e * 5], [-48, 8 + e * 10]], [11, 19, 4]), ...c);
    H1('eye', 'M22 -7a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z', ...c);
  } else if (k === 'cow') {
    out.push(...near, {n: 'dewlap', d: curve([[204, -262], [212, -226], [186, -182], [150, -150], [120, -170], [150, -240]])});
    out.push({n: 'body', d: curve([[-186, -266], [-160, -300], [-90, -300], [0, -292], [56, -304], [86, -346], [118, -352], [138, -318], [168, -274], [172, -218], [148, -172], [80, -148], [-40, -144], [-120, -160], [-176, -196]])}, {n: 'neck', d: tube([[118, -240], [178, -284], [222, -312]], [136, 98, 64])});
    const c = [224, -318] as const;
    H1('horn', tube([[2, -28], [2, -56], [18, -82]], [18, 13, 3]), ...c);
    H1('jaw', curve([[6, 26], [46, 46 + j * 7], [78, 62 + j * 10], [88, 52 + j * 6], [40, 26]]), ...c);
    H1('head', curve([[-24, -4], [-10, -30], [20, -31], [56, -4], [90, 30], [98, 48], [86, 62], [48, 50], [10, 38], [-18, 20]]), ...c);
    H1('mark', curve([[72, 16], [90, 30], [98, 48], [86, 62], [68, 52]]), ...c);
    H1('ear', tube([[-12, -14], [-42, -2 + e * 8], [-70, 18 + e * 16]], [14, 28, 5]), ...c);
    H1('eye', 'M20 -6a6 6 0 1 0 12 0a6 6 0 1 0 -12 0Z', ...c);
  } else if (k === 'buffalo') {
    out.push(...near, {n: 'body', d: curve([[-192, -250], [-164, -286], [-90, -280], [0, -270], [80, -284], [140, -284], [178, -244], [178, -186], [140, -142], [60, -122], [-50, -120], [-130, -136], [-184, -180]])}, {n: 'neck', d: tube([[120, -218], [184, -240], [232, -256]], [128, 100, 72])});
    const c = [238, -266] as const;
    H1('horn', tube([[4, -22], [-40, -42], [-92, -40], [-136, -62], [-160, -92]], [26, 27, 21, 13, 3]), ...c);
    H1('jaw', curve([[6, 28], [46, 46 + j * 7], [80, 58 + j * 10], [90, 48 + j * 6], [40, 26]]), ...c);
    H1('head', curve([[-24, -4], [-10, -32], [20, -33], [58, -8], [94, 20], [104, 38], [92, 56], [52, 50], [10, 40], [-18, 22]]), ...c);
    H1('mark', curve([[78, 8], [94, 20], [104, 38], [92, 56], [74, 46]]), ...c);
    H1('ear', tube([[-12, -8], [-42, 2 + e * 8], [-68, 18 + e * 14]], [14, 26, 5]), ...c);
    H1('eye', 'M20 -8a6 6 0 1 0 12 0a6 6 0 1 0 -12 0Z', ...c);
  } else {
    const q = h * 0.5, nx = q * 0.5, ny = q * 1.3;
    out.push(...near, {n: 'neck', d: tube([[70, -262], [134, -238], [186, -252 + ny * 0.2], [214 + nx * 0.5, -310 + ny * 0.6], [226 + nx, -374 + ny], [238 + nx, -404 + ny]], [100, 82, 58, 44, 36, 34])});
    out.push({n: 'body', d: curve([[-138, -250], [-124, -290], [-84, -316], [-46, -382], [-14, -408], [20, -386], [50, -324], [92, -306], [124, -276], [124, -232], [92, -204], [20, -200], [-60, -214], [-120, -222]])});
    const c = [238 + nx, -408 + ny] as const;
    H1('jaw', curve([[4, 12], [36, 20 + j * 5], [62, 28 + j * 9], [70, 20 + j * 5], [30, 8]]), ...c);
    H1('head', curve([[-20, 2], [-10, -20], [14, -25], [42, -13], [72, -2], [84, 10], [80, 22], [60, 25], [28, 20], [2, 18], [-14, 14]]), ...c);
    H1('mark', curve([[66, -3], [84, 10], [80, 22], [62, 25], [60, 12]]), ...c);
    H1('ear', tube([[-8, -16], [-14, -28 - e * 3], [-14, -40 - e * 4]], [9, 13, 3]), ...c);
    H1('eye', 'M20 -10a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z', ...c);
  }
  return out;
};
/** Canvas deterministik: dilukis semula setiap frame, resolusi q kali ganda untuk 4K. */
const Cv: React.FC<{draw: (c: CanvasRenderingContext2D) => void; w?: number; h?: number; q?: number; style?: React.CSSProperties}> = ({draw, w = W, h = H, q = 2, style}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, w, h); draw(c); });
  return <canvas ref={ref} width={w * q} height={h * q} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, ...style}} />;
};
const RW = 384, RH = 216; // medan haba resolusi rendah, dihaluskan oleh skala
const RAMP = [[0, 6, 3, 24], [0.16, 30, 8, 84], [0.34, 110, 14, 130], [0.52, 214, 42, 92], [0.68, 250, 116, 32], [0.84, 255, 206, 52], [1, 255, 252, 226]];
const LUT = Array.from({length: 256}, (_, i) => { const v = i / 255; let k = 1; while (RAMP[k][0] < v) k++; const [a, b] = [RAMP[k - 1], RAMP[k]], u = (v - a[0]) / (b[0] - a[0]); return [1, 2, 3].map((j) => a[j] + (b[j] - a[j]) * u); });
const HEAT: Record<string, number> = {body: 0.9, neck: 0.93, head: 0.98, mark: 0.6, jaw: 0.94, ear: 0.72, eye: 1, horn: 0.34, beard: 0.5, leg: 0.68, far: 0.6, hoof: 0.4, farhoof: 0.36, tail: 0.62};
export const K047ThermalWatch: React.FC = () => {
  const t = useT(), off = React.useRef<HTMLCanvasElement | null>(null);
  const herd = [{x: 600, y: 850, s: 1.35, f: false, g: 0, h: 44, v: 0}, {x: 1160, y: 800, s: 1.1, f: true, g: 0, h: 4, v: 0}, {x: -260 + (((t + 0.95) % 1) * 2440), y: 960, s: 1.5, f: false, g: 1, h: 0, v: 1}, {x: 1560, y: 770, s: 0.72, f: false, g: 0, h: 36, v: 0}, {x: 300, y: 740, s: 0.6, f: true, g: 0, h: 10, v: 0}];
  const step = 32 * 1.5 / 0.3, cyc = Math.round(2440 / (step * 1.0));
  const draw = (c: CanvasRenderingContext2D) => {
    if (!off.current) { off.current = document.createElement('canvas'); off.current.width = RW; off.current.height = RH; }
    const o = off.current.getContext('2d', {willReadFrequently: true})!, S = RW / W;
    o.setTransform(1, 0, 0, 1, 0, 0); const sk = o.createLinearGradient(0, 0, 0, RH); const G = (v: number) => { const q = Math.round(v * 255); return `rgb(${q},${q},${q})`; }; sk.addColorStop(0, G(0.03)); sk.addColorStop(0.5, G(0.14)); sk.addColorStop(0.62, G(0.3)); sk.addColorStop(1, G(0.22)); o.fillStyle = sk; o.fillRect(0, 0, RW, RH);
    o.setTransform(S, 0, 0, S, 0, 0);
    o.fillStyle = G(0.2); o.beginPath(); o.moveTo(0, 1080); for (let x = 0; x <= W; x += 20) o.lineTo(x, 560 - 60 * Math.sin(x / 330 + 1) - 22 * Math.sin(x / 120)); o.lineTo(W, 1080); o.fill();
    const r = mulberry32(4); for (let i = 0; i < 9; i++) { const x = 60 + i * 230 + r() * 60, y = 590 + r() * 40, R = 60 + r() * 60; o.fillStyle = G(0.26 + 0.02 * wave(t, 1, i * 0.2)); o.beginPath(); o.arc(x, y - R, R, 0, TAU); o.arc(x + R * 0.8, y - R * 0.6, R * 0.7, 0, TAU); o.fill(); o.fillRect(x - 9, y - R, 18, R + 40); }
    o.fillStyle = G(0.27); o.beginPath(); o.moveTo(0, 1080); for (let x = 0; x <= W; x += 20) o.lineTo(x, 660 + 16 * Math.sin(x / 260)); o.lineTo(W, 1080); o.fill();
    for (let i = 0; i < 260; i++) { const x = r() * W, y = 680 + r() * 400, h = 14 + r() * 40, s = wave(t, 2, -x / 900) * 8; o.strokeStyle = G(0.19 + r() * 0.18); o.lineWidth = 5; o.beginPath(); o.moveTo(x, y); o.lineTo(x + s, y - h); o.stroke(); }
    // pagar + bara unggun
    for (let x = -20; x < W; x += 150) { o.fillStyle = G(0.36); o.fillRect(x, 640, 13, 90); } o.fillRect(0, 662, W, 9); o.fillRect(0, 696, W, 9);
    const hg = o.createRadialGradient(1770, 860, 4, 1770, 860, 170); hg.addColorStop(0, 'rgba(255,255,255,1)'); hg.addColorStop(0.25, `rgba(220,220,220,${0.8 + 0.1 * wave(t, 7)})`); hg.addColorStop(1, 'rgba(120,120,120,0)'); o.fillStyle = hg; o.beginPath(); o.arc(1770, 860, 170, 0, TAU); o.fill();
    for (let i = 0; i < 16; i++) { const u = (t * 4 + i / 16) % 1; o.fillStyle = `rgba(200,200,200,${(1 - u) * 0.5})`; o.beginPath(); o.arc(1770 + Math.sin(u * 7 + i) * 24, 850 - u * 260, 20 * (1 - u) + 5, 0, TAU); o.fill(); }
    [...herd].sort((a, b) => a.y - b.y).forEach((a, k) => {
      // bayang haba pada tanah
      const sg = o.createRadialGradient(a.x, a.y, 4, a.x, a.y, 190 * a.s); sg.addColorStop(0, 'rgba(150,150,150,.5)'); sg.addColorStop(1, 'rgba(110,110,110,0)'); o.save(); o.translate(0, a.y * 0.82); o.scale(1, 0.18); o.fillStyle = sg; o.beginPath(); o.arc(a.x, a.y, 190 * a.s, 0, TAU); o.fill(); o.restore();
      const P = beast('goat', {g: a.v ? t * cyc : null, h: a.h + wave(t, 2, k * 0.2) * 6, j: 0.5 + 0.5 * wave(t, 8, k * 0.1), w: wave(t, 4, k * 0.2), e: wave(t, 3, k * 0.2)});
      o.save(); o.translate(a.x, a.y); o.scale(a.f ? -a.s : a.s, a.s);
      for (const p of P) { o.save(); if (p.m) { const m = p.m.match(/-?[\d.]+/g)!.map(Number); o.transform(m[0], m[1], m[2], m[3], m[4], m[5]); } const q = new Path2D(p.d), v = HEAT[p.n] + 0.03 * wave(t, 2, k * 0.3); if (p.n === 'body') { const bg = o.createRadialGradient(20, -150, 10, 0, -146, 150); bg.addColorStop(0, G(0.99)); bg.addColorStop(0.6, G(0.86)); bg.addColorStop(1, G(0.66)); o.fillStyle = bg; } else o.fillStyle = G(Math.min(1, v)); o.fill(q); o.restore(); }
      o.restore();
    });
    // tukar kepada warna haba + hingar halus berkala
    o.setTransform(1, 0, 0, 1, 0, 0); const im = o.getImageData(0, 0, RW, RH), d = im.data, n = mulberry32(100 + (Math.floor(t * 150) % 150)); for (let i = 0; i < d.length; i += 4) { const v = Math.max(0, Math.min(255, d[i] + (n() - 0.5) * 12)) | 0, L = LUT[v]; d[i] = L[0]; d[i + 1] = L[1]; d[i + 2] = L[2]; } o.putImageData(im, 0, 0);
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(off.current, 0, 0, W, H);
    c.fillStyle = 'rgba(0,0,0,.09)'; for (let y = 0; y < H; y += 6) c.fillRect(0, y, W, 2);
    const vg = c.createRadialGradient(960, 540, 560, 960, 540, 1150); vg.addColorStop(0, 'rgba(4,2,16,0)'); vg.addColorStop(1, 'rgba(4,2,16,.7)'); c.fillStyle = vg; c.fillRect(0, 0, W, H);
  };
  const Br: React.FC<{x: number; y: number; w: number; h: number; o: number}> = ({x, y, w, h, o}) => <path d={`M${x} ${y + 34}V${y}h34M${x + w - 34} ${y}h34v34M${x + w} ${y + h - 34}v34h-34M${x + 34} ${y + h}h-34v-34`} stroke="#d8fff0" strokeWidth={4.5} fill="none" opacity={o} />;
  return (
    <AbsoluteFill style={{background: '#06031a'}}>
      <Cv draw={draw} q={2} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><linearGradient id="bar" x1="0" y1="1" x2="0" y2="0">{RAMP.map((r) => <stop key={r[0]} offset={r[0]} stopColor={`rgb(${r[1]},${r[2]},${r[3]})`} />)}</linearGradient><linearGradient id="sc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d8fff0" stopOpacity="0" /><stop offset="1" stopColor="#d8fff0" stopOpacity=".26" /></linearGradient></defs>
        {herd.map((a, i) => { const p = 1 + 0.02 * wave(t, 4, i * 0.2), w = 320 * a.s * p, h = 330 * a.s * p; return <Br key={i} x={a.x - w / 2} y={a.y - h + 16} w={w} h={h} o={0.75 + 0.2 * wave(t, 4, i * 0.2)} />; })}
        <rect x={((t * 2) % 1) * (W + 400) - 400} width={300} height={H} fill="url(#sc)" />
        <rect x={1816} y={150} width={30} height={420} rx={6} fill="url(#bar)" stroke="#d8fff0" strokeWidth={3} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M1804 ${160 + i * 50}h-14`} stroke="#d8fff0" strokeWidth={3} />)}<path d={`M1784 ${250 + wave(t, 2) * 26}l-22 -12v24Z`} fill="#d8fff0" />
        <Br x={60} y={50} w={W - 190} h={H - 100} o={0.8} />
        <g transform="translate(960 540)" stroke="#d8fff0" strokeWidth={3} opacity={0.6} fill="none"><circle r={26} /><path d="M-60 0H-16M16 0H60M0 -60V-16M0 16V60" /></g>
        <circle cx={118} cy={106} r={12} fill="#ff4a4a" opacity={wave(t, 5) > -0.2 ? 1 : 0.15} />{[0, 1, 2, 3].map((i) => <rect key={i} x={1640 + i * 24} y={112 - i * 7} width={15} height={14 + i * 7} fill="#d8fff0" opacity={0.85} />)}
      </svg>
    </AbsoluteFill>
  );
};
