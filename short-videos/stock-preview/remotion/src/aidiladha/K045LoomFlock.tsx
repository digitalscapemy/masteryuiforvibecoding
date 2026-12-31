import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Permaidani ditenun: baris motif biri-biri bergerak naik, torak berulang-alik, karau mengetuk benang pakan. */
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
const CW = 12, CH = 11, COLS = 98, X0 = 372, FELL = 706, ROWS = 96; // satu corak = 96 baris
const PAL: Record<string, string> = {r: '#a8261f', d: '#7a1a1c', c: '#f3e3c3', n: '#1d2f5a', g: '#d99a34', k: '#2a1712', t: '#2f7a70'};
export const K045LoomFlock: React.FC = () => {
  const t = useT(), G = React.useRef<string[]>([]);
  const init = (c: CanvasRenderingContext2D) => {
    const L = hitter(c, beast('ram', {h: 2})), S = hitter(c, beast('ram', {h: 40})), o: string[] = [];
    for (let j = 0; j < ROWS; j++) { let row = ''; for (let i = 0; i < COLS; i++) {
      const e = Math.min(i, COLS - 1 - i); let k = 'r';
      if (e < 2) k = 'k'; else if (e < 9) { k = Math.abs(((j % 12) - 6)) + Math.abs(e - 5) < 4 ? 'g' : Math.abs(((j % 12) - 6)) + Math.abs(e - 5) < 6 ? 'n' : 'c'; } else if (e < 10) k = 'k';
      else if (j < 14) { const z = Math.abs(((i + 200) % 14) - 7); k = j < 1 || j > 12 ? 'k' : z + Math.abs(j - 6.5) * 0.9 < 3 ? 'g' : z + Math.abs(j - 6.5) * 0.9 < 6 ? 'c' : 'n'; }
      else { const y = j - 14, sec = y < 41 ? 0 : 1, yy = y - sec * 41, u = i - 10, w = 39, n = Math.floor(u / w), x = u - n * w; const flip = sec ? x : w - x; const f = sec ? S : L, h = n < 2 ? f(((sec ? x : flip) - w / 2) * 10 + 22, (yy - 36) * 8.4) : '';
        if (h) k = h === 'eye' ? 'c' : h === 'horn' ? 'g' : h === 'body' || h === 'tail' || h === 'neck' ? ((Math.floor(x / 3) + Math.floor(yy / 3)) % 3 === 0 && h === 'body' ? 'g' : 'c') : 'k';
        else if (yy > 36) k = (x + yy) % 4 < 2 ? 't' : 'n'; else { const dx = Math.abs(x - 3), dy = Math.abs(yy - 8); if (dx + dy < 2) k = 'g'; else if (dx + dy < 4) k = 'd'; else if (sec && Math.abs(x - 33) + Math.abs(yy - 7) < 3) k = 't'; } }
      row += k; } o.push(row); }
    G.current = o;
  };
  const beats = 48, prog = t * ROWS, bt = (t * beats) % 1, comb = Math.max(0, Math.cos(bt * Math.PI * 2)) ** 3; // dua baris setiap ketukan
  const draw = (c: CanvasRenderingContext2D) => {
    if (!G.current.length) init(c);

    // loseng
    for (let i = 0; i < COLS * 1; i++) { const x = X0 + i * CW + CW / 2, a = i % 2 ? 1 : -1, sh = a * Math.cos(Math.floor(t * beats) * Math.PI) * (1 - comb) * 13; c.strokeStyle = i % 2 ? '#e9d9b8' : '#cdb98f'; c.lineWidth = 4.4; c.beginPath(); c.moveTo(x, FELL - 4); c.lineTo(x, 760); c.quadraticCurveTo(x, 850 + sh * 2.6, x, 1090); c.stroke(); c.strokeStyle = 'rgba(60,34,14,.3)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x + 2, FELL); c.lineTo(x + 2, 1090); c.stroke(); }
    // kain: baris paling baru di bawah
    const base = Math.floor(prog), frac = prog - base;
    for (let j = 0; j < 74; j++) { const y = FELL - (j + frac) * CH, row = G.current[(((base - j) % ROWS) + ROWS) % ROWS]; if (y < -20) break;
      for (let i = 0; i < COLS; i++) { const x = X0 + i * CW, k = PAL[row[i]], up = (i + base - j + 1000) % 2; c.fillStyle = k; c.fillRect(x, y, CW + 0.5, CH + 0.5); c.fillStyle = up ? 'rgba(255,240,210,.17)' : 'rgba(20,6,4,.2)'; c.fillRect(x + 1, y + 1.5, CW - 2, CH * 0.42); c.fillStyle = 'rgba(20,6,4,.26)'; c.fillRect(x, y + CH - 2, CW, 2); c.fillRect(x + CW - 1.4, y, 1.4, CH); } }

    const g = c.createLinearGradient(0, 0, 0, FELL); g.addColorStop(0, 'rgba(24,8,4,.62)'); g.addColorStop(0.3, 'rgba(24,8,4,0)'); g.addColorStop(1, 'rgba(255,220,160,.09)'); c.fillStyle = g; c.fillRect(X0, 0, COLS * CW, FELL + CH);
  };
  const sx = X0 + COLS * CW * 0.5 + Math.cos(t * beats * Math.PI) * -(COLS * CW * 0.5 + 90), dir = Math.sign(Math.sin(t * beats * Math.PI)) || 1, cy = 838 - comb * 92;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5a3a26" /><stop offset="1" stopColor="#2a1810" /></linearGradient><linearGradient id="wd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e0ab6c" /><stop offset="1" stopColor="#8a5528" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={250} cy={300} r={760} fill="#ffc878" opacity={0.09 + 0.012 * wave(t, 2)} />
        {[0, 1].map((k) => <g key={k} transform={k ? `translate(${W} 0) scale(-1 1)` : undefined}><rect x={236} width={92} height={H} fill="url(#wd)" /><rect x={236} width={14} height={H} fill="#f6d09a" opacity={0.6} />{[180, 520, 960].map((y) => <circle key={y} cx={282} cy={y} r={15} fill="#5a3418" stroke="#f6d09a" strokeWidth={4} />)}
          {['#a8261f', '#f3e3c3', '#1d2f5a', '#d99a34'].map((c, i) => <g key={c} transform={`translate(112 ${150 + i * 235})`}><path d={`M40 0C100 ${10 + wave(t, 2, i * 0.2 + k * 0.4) * 9} 130 40 170 ${60}`} stroke={c} strokeWidth={5} fill="none" /><path d="M-52 -66H52L66 78H-66Z" fill={c} />{Array.from({length: 9}, (_, j) => <path key={j} d={`M${-53 - j * 1.5} ${-56 + j * 16}Q0 ${-44 + j * 16} ${53 + j * 1.5} ${-58 + j * 16}`} stroke="#000" strokeWidth={4} fill="none" opacity={0.18} />)}<rect x={-60} y={-82} width={120} height={20} rx={7} fill="#c98f52" /><rect x={-74} y={74} width={148} height={20} rx={7} fill="#8a5528" /></g>)}</g>)}
      </svg>
      <Cv draw={draw} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        {/* benang pakan & torak */}
        <path d={`M${dir > 0 ? X0 - 6 : X0 + COLS * CW + 6} ${FELL + 14}L${sx} 772`} stroke="#d99a34" strokeWidth={6} strokeLinecap="round" />
        <g transform={`translate(${sx} 772) scale(${dir} 1)`}><path d="M-104 0C-70 -30 70 -30 112 0C70 30 -70 30 -104 0Z" fill="#3a1f10" opacity={0.4} transform="translate(0 14)" /><path d="M-104 0C-70 -32 70 -32 112 0C70 32 -70 32 -104 0Z" fill="#c98f52" /><path d="M-92 -4C-60 -26 60 -26 98 -4" stroke="#ffe0ac" strokeWidth={5} fill="none" /><rect x={-48} y={-14} width={96} height={28} rx={12} fill="#5a3418" />{Array.from({length: 8}, (_, i) => <path key={i} d={`M${-38 + i * 11} -11V11`} stroke="#d99a34" strokeWidth={8} />)}</g>
        {/* karau */}
        <g transform={`translate(0 ${cy})`}><rect x={X0 - 60} y={16} width={COLS * CW + 120} height={44} fill="#1a0c06" opacity={0.35} />{Array.from({length: COLS + 1}, (_, i) => <rect key={i} x={X0 + i * CW - 2} y={-42} width={3.6} height={60} fill={i % 2 ? '#e0ab6c' : '#b97f45'} />)}<rect x={X0 - 70} y={-62} width={COLS * CW + 140} height={24} rx={9} fill="#e0ab6c" /><rect x={X0 - 70} y={10} width={COLS * CW + 140} height={42} rx={12} fill="#a86a34" /><rect x={X0 - 70} y={10} width={COLS * CW + 140} height={10} rx={5} fill="#f3c88c" /></g>
        <rect x={210} y={984} width={1500} height={62} rx={26} fill="#8a5528" /><rect x={210} y={984} width={1500} height={15} rx={7} fill="#e9b77c" />
        {Array.from({length: 24}, (_, i) => { const u = (t * 2 + i * 0.618) % 1; return <circle key={i} cx={X0 + ((i * 149) % (COLS * CW))} cy={700 - u * 220} r={1.4 + (i % 3)} fill="#ffe3b0" opacity={Math.sin(Math.PI * u) * 0.5} />; })}
      </svg>
    </AbsoluteFill>
  );
};
