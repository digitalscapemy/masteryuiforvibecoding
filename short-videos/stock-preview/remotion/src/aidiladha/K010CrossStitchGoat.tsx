import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Sulaman silang dalam gelung: kambing, bunga dan bulan sabit; kilau benang bergerak baris demi baris, jarum mengelilingi gelung. */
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
/** Bahagian haiwan mana yang menutup titik (x,y): untuk mozek, piksel, jahitan, cakera. */
const hitter = (c: CanvasRenderingContext2D, parts: {n: string; d: string; m?: string}[]) => {
  const P = parts.map((p) => { const q = new Path2D(); q.addPath(new Path2D(p.d), p.m ? new DOMMatrix(p.m) : undefined); return {n: p.n, q}; }).reverse();
  return (x: number, y: number) => { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); let r = ''; for (const p of P) if (c.isPointInPath(p.q, x, y)) { r = p.n; break; } c.restore(); return r; };
};
const O = {x: 690, y: 540, R: 452}, G = 15;
const COL: Record<string, string> = {body: '#c2713d', neck: '#c2713d', leg: '#7a3b2c', far: '#5c2a22', hoof: '#33201f', farhoof: '#33201f', head: '#8f4632', mark: '#5c2a22', jaw: '#7a3b2c', ear: '#b86a4a', horn: '#c89b4e', beard: '#d9ccb2', tail: '#8f4632', eye: '#1d1414'};
export const K010CrossStitchGoat: React.FC = () => {
  const t = useT();
  const cells = React.useRef<{x: number; y: number; c: string; i: number}[]>([]);
  const init = (c: CanvasRenderingContext2D) => {
    const hit = hitter(c, beast('goat')), o: typeof cells.current = [], r = mulberry32(9);
    const n = Math.floor(O.R / G);
    for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) {
      const x = i * G, y = j * G, d = Math.hypot(x, y); if (d > O.R - 20) continue;
      let col = '';
      const h = hit(x / 1.5 - 6, (y - 248) / 1.5); if (h) { col = COL[h]; if (h === 'body' && (x < -20 && x > -110 && y < 30)) col = '#fff8ea'; if (h === 'body' && y > 40) col = '#9c5530'; }
      if (!col && y > 240) col = y > 285 || (i + j) % 3 ? (y > 330 ? '#2f6b4a' : '#4d8f5a') : '#7bb469';
      if (!col) for (const [fx, fy, fc] of [[-330, 190, 0], [-265, 130, 1], [330, 175, 1], [270, 220, 2], [-215, 215, 2], [345, 60, 0]] as const) { const a = Math.abs(i - Math.round(fx / G)), b = Math.abs(j - Math.round(fy / G)); if (a + b === 0) col = '#f2c14e'; else if (a <= 1 && b <= 1) col = ['#d43b46', '#3a4fa0', '#e58ba0'][fc]; else if (a + b === 2) col = ['#d43b46', '#3a4fa0', '#e58ba0'][fc]; else if (i === Math.round(fx / G) && y > fy && y < 250) col = '#4d8f5a'; }
      const m = Math.hypot(x + 225, y + 225), m2 = Math.hypot(x + 200, y + 238); if (!col && m < 74 && m2 > 60) col = '#e0a93b';
      if (!col) for (const [sx, sy] of [[0, -320], [-60, -180], [-360, -70], [-290, 30]]) { const a = Math.abs(i - Math.round(sx / G)), b = Math.abs(j - Math.round(sy / G)); if (a + b < 2 || (a === b && a === 1)) col = '#e0a93b'; }
      if (!col && d > O.R - 58 && d < O.R - 38) col = (Math.round((Math.atan2(y, x) / TAU) * 40) & 1) ? '#d43b46' : '#3a4fa0';
      if (col) o.push({x, y, c: col, i: r()});
    }
    cells.current = o;
  };
  const draw = (c: CanvasRenderingContext2D) => {
    if (!cells.current.length) init(c);
    c.translate(O.x, O.y); c.lineCap = 'round';
    for (const q of cells.current) {
      const band = pulse(t, (q.x * 0.35 + q.y + O.R) / (O.R * 2.6) + 0.02, 0.055), z = 5.2 + band * 1.6;
      c.lineWidth = 4.6; c.strokeStyle = 'rgba(70,45,30,.35)'; c.beginPath(); c.moveTo(q.x - z + 1.5, q.y + z + 2.5); c.lineTo(q.x + z + 1.5, q.y - z + 2.5); c.stroke();
      c.strokeStyle = q.c; c.globalAlpha = 0.86; c.beginPath(); c.moveTo(q.x - z, q.y - z); c.lineTo(q.x + z, q.y + z); c.stroke(); c.globalAlpha = 1; c.beginPath(); c.moveTo(q.x - z, q.y + z); c.lineTo(q.x + z, q.y - z); c.stroke();
      c.lineWidth = 1.4; c.strokeStyle = `rgba(255,255,255,${0.28 + band * 0.7})`; c.beginPath(); c.moveTo(q.x - z + 1, q.y + z - 2.4); c.lineTo(q.x + z - 2.4, q.y - z + 1); c.stroke();
    }
  };
  const a = t * TAU - 0.4, nx = O.x + Math.cos(a) * (O.R - 14), ny = O.y + Math.sin(a) * (O.R - 14), dip = wave(t, 20) * 10;
  const thread = Array.from({length: 26}, (_, i): Pt => { const k = i / 25, b = a - 0.16 - k * 2.0; const r = O.R - 14 + Math.sin(k * 11) * 26 * (1 - k); return [O.x + Math.cos(b) * r, O.y + Math.sin(b) * r]; });
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs>
          <pattern id="ln" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#a9b8b0" /><path d="M0 3H12M0 9H12" stroke="#bccac1" strokeWidth={3.4} /><path d="M3 0V12M9 0V12" stroke="#95a69e" strokeWidth={2} opacity={0.65} /></pattern>
          <pattern id="ad" width={G} height={G} patternUnits="userSpaceOnUse" x={O.x + G / 2} y={O.y + G / 2}><rect width={G} height={G} fill="#fbf4e4" /><rect x={1.5} y={1.5} width={G - 3} height={G - 3} fill="#f3e8d0" /><circle r={2} fill="#c9b691" /><circle cx={G} r={2} fill="#c9b691" /><circle cy={G} r={2} fill="#c9b691" /><circle cx={G} cy={G} r={2} fill="#c9b691" /></pattern>
          <radialGradient id="sh"><stop offset=".82" stopColor="#2f3d38" stopOpacity=".55" /><stop offset="1" stopColor="#2f3d38" stopOpacity="0" /></radialGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3cf98" /><stop offset=".5" stopColor="#c98f52" /><stop offset="1" stopColor="#8a5629" /></linearGradient>
          <linearGradient id="lt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".3" /><stop offset=".6" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#1c2a26" stopOpacity=".35" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#ln)" />
        <circle cx={O.x + 24} cy={O.y + 34} r={560} fill="url(#sh)" />
        <circle cx={O.x} cy={O.y} r={O.R} fill="url(#ad)" />
        {/* gulungan benang */}
        {[['#d43b46', 1500, 860, -14], ['#3a4fa0', 1690, 800, 22], ['#e0a93b', 1660, 960, -4]].map(([c, x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-78} y={-24} width={164} height={66} rx={26} fill="#2f3d38" opacity={0.28} />{Array.from({length: 7}, (_, k) => <path key={k} d={`M${-70 + (k % 2) * 4} ${-24 + k * 7}C-20 ${-34 + k * 9} 20 ${-20 + k * 7} ${72 - (k % 2) * 5} ${-22 + k * 7}`} stroke={c as string} strokeWidth={8.4} fill="none" strokeLinecap="round" />)}{Array.from({length: 7}, (_, k) => <path key={k} d={`M${-66} ${-26 + k * 7}C-20 ${-36 + k * 9} 20 ${-22 + k * 7} 68 ${-24 + k * 7}`} stroke="#fff" strokeWidth={1.6} fill="none" opacity={0.4} />)}<rect x={-52} y={-36} width={24} height={64} rx={5} fill="#22282a" /><rect x={30} y={-36} width={24} height={64} rx={5} fill="#22282a" /></g>)}
      </svg>
      <Cv draw={draw} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <path d={curve(thread, false)} stroke="#5a1a20" strokeWidth={7} fill="none" opacity={0.25} transform="translate(5 9)" />
        <path d={curve(thread, false)} stroke="#d43b46" strokeWidth={6} fill="none" strokeLinecap="round" />
        <circle cx={O.x} cy={O.y} r={O.R + 16} fill="none" stroke="url(#wd)" strokeWidth={38} /><circle cx={O.x} cy={O.y} r={O.R + 4} fill="none" stroke="#7a4a22" strokeWidth={3} /><circle cx={O.x} cy={O.y} r={O.R + 20} fill="none" stroke="#7a4a22" strokeWidth={2.5} opacity={0.6} /><circle cx={O.x} cy={O.y} r={O.R + 30} fill="none" stroke="#ffe7bd" strokeWidth={3} opacity={0.6} />
        <g transform={`translate(${O.x} ${O.y - O.R - 34})`}><rect x={-36} y={-20} width={72} height={34} rx={6} fill="#d9b04a" /><rect x={-60} y={-12} width={120} height={14} rx={7} fill="#b58a2c" /><circle cx={66} cy={-5} r={15} fill="#f0cf72" /><path d="M66 -18V8" stroke="#8a6518" strokeWidth={4} /></g>
        <g transform={`translate(${nx} ${ny}) rotate(${(a * 360) / TAU + 90 + dip * 0.5}) translate(${dip} 0)`}><path d="M-92 9L70 5L-86 17Z" fill="#33403c" opacity={0.35} /><path d="M-96 -5C-60 -8 20 -4 78 0C20 4 -60 8 -96 5C-104 3 -104 -3 -96 -5Z" fill="#e9f0f2" stroke="#8fa0a6" strokeWidth={1.6} /><path d="M-90 0H-66" stroke="#50616a" strokeWidth={4} strokeLinecap="round" /></g>
        <rect width={W} height={H} fill="url(#lt)" />
      </svg>
    </AbsoluteFill>
  );
};
