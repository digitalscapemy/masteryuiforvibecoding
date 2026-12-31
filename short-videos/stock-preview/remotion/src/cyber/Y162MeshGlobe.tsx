import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Mesh satelit orbit rendah mengelilingi glob titik-dawai; pautan laser muncul dan hilang. */
const R = 330, CX = 700, CY = 540, TILT = 0.42;
const land = (la: number, lo: number) => Math.sin(lo * 2 + Math.sin(la * 3) * 1.4) + Math.sin(lo * 3 - la * 2.2 + 1.7) * 0.8 + Math.cos(la * 4 + lo) * 0.55 > 0.02;
const DOTS = (() => { const o: [number, number][] = []; for (let i = -28; i <= 28; i++) { const la = (i / 29) * 1.5, n = Math.max(1, Math.round(Math.cos(la) * 96)); for (let k = 0; k < n; k++) { const lo = (k / n) * TAU; if (land(la, lo)) o.push([la, lo]); } } return o; })();
const PL = 9, SP = 12;
const r0 = mulberry32(162), ST = Array.from({length: 190}, () => ({x: r0() * W, y: r0() * H, s: 0.5 + r0() * 1.5, p: r0()}));

export const Y162MeshGlobe: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0);
    const b = g.createRadialGradient(CX, CY, 100, CX, CY, 1400); b.addColorStop(0, '#12336e'); b.addColorStop(0.4, '#0a1a40'); b.addColorStop(1, '#040817'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    ST.forEach((s) => { g.fillStyle = `rgba(220,235,255,${0.35 + 0.3 * Math.sin(TAU * (t * 2 + s.p))})`; g.fillRect(s.x, s.y, s.s, s.s); });
    const c = Math.cos(TILT), s = Math.sin(TILT);
    const pj = (x: number, y: number, z: number) => { const y2 = y * c - z * s, z2 = y * s + z * c, p = 1500 / (1500 - z2); return [CX + x * p, CY + y2 * p, z2, p]; };
    const sph = (la: number, lo: number, r: number) => pj(Math.cos(la) * Math.sin(lo) * r, -Math.sin(la) * r, Math.cos(la) * Math.cos(lo) * r);
    const sats = Array.from({length: PL * SP}, (_, i) => { const pl = Math.floor(i / SP), k = i % SP, an = TAU * (k / SP + pl / (PL * SP) + (t * 2) / SP * 2), nd = TAU * (pl / PL), inc = 0.95, rr = R * 1.42; const x0 = Math.cos(an), y0 = Math.sin(an) * Math.sin(inc), z0 = Math.sin(an) * Math.cos(inc); const p = pj((x0 * Math.cos(nd) + z0 * Math.sin(nd)) * rr, -y0 * rr, (-x0 * Math.sin(nd) + z0 * Math.cos(nd)) * rr); return {p, pl, k, an}; });
    const hid = (p: number[]) => p[2] < 0 && Math.hypot(p[0] - CX, p[1] - CY) < R * 1.02;
    const link = (a: number[], q: number[], al: number, col: string, w: number) => { g.strokeStyle = `rgba(${col},${al})`; g.lineWidth = w; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(q[0], q[1]); g.stroke(); };
    const pass = (front: boolean) => {
      sats.forEach((S, i) => { const n = sats[S.pl * SP + ((S.k + 1) % SP)]; if ((S.p[2] + n.p[2] > 0) === front && !hid(S.p) && !hid(n.p)) link(S.p, n.p, front ? 0.5 : 0.16, '130,190,255', front ? 1.7 : 1);
        for (let j = 0; j < SP; j++) { const m = sats[((S.pl + 1) % PL) * SP + j], d = Math.hypot(S.p[0] - m.p[0], S.p[1] - m.p[1], S.p[2] - m.p[2]); if (d < 215 && (S.p[2] + m.p[2] > 0) === front && !hid(S.p) && !hid(m.p)) { const q = 1 - d / 215; link(S.p, m.p, (front ? 1.5 : 0.5) * q, '120,255,225', front ? 2.2 : 1.1); if (front) { const u = (t * 6 + i * 0.13) % 1; g.fillStyle = `rgba(255,255,255,${Math.min(1, q * 3) * Math.sin(Math.PI * u)})`; g.beginPath(); g.arc(S.p[0] + (m.p[0] - S.p[0]) * u, S.p[1] + (m.p[1] - S.p[1]) * u, 2.6, 0, TAU); g.fill(); } } } });
      sats.forEach((S) => { if ((S.p[2] > 0) !== front || hid(S.p)) return; const k = S.p[3] * (front ? 1 : 0.65); g.save(); g.translate(S.p[0], S.p[1]); g.rotate(0.5 + S.pl * 0.2); g.globalAlpha = front ? 1 : 0.45; g.fillStyle = '#5a93ff'; g.fillRect(-15 * k, -3.6 * k, 10 * k, 7.2 * k); g.fillRect(5 * k, -3.6 * k, 10 * k, 7.2 * k); g.fillStyle = '#fff'; g.fillRect(-4 * k, -5 * k, 8 * k, 10 * k); g.restore(); });
    };
    pass(false);
    const at = g.createRadialGradient(CX, CY, R * 0.94, CX, CY, R * 1.22); at.addColorStop(0, 'rgba(110,190,255,.55)'); at.addColorStop(0.3, 'rgba(70,140,255,.2)'); at.addColorStop(1, 'rgba(60,120,255,0)'); g.fillStyle = at; g.beginPath(); g.arc(CX, CY, R * 1.22, 0, TAU); g.fill();
    const e = g.createRadialGradient(CX - 120, CY - 140, 30, CX, CY, R * 1.02); e.addColorStop(0, '#1f59b0'); e.addColorStop(0.6, '#0e2f6e'); e.addColorStop(1, '#071a42'); g.fillStyle = e; g.beginPath(); g.arc(CX, CY, R, 0, TAU); g.fill();
    g.lineWidth = 1; for (let i = -5; i <= 5; i++) { g.strokeStyle = 'rgba(130,180,255,.16)'; g.beginPath(); let on = false; for (let k = 0; k <= 72; k++) { const p = sph((i / 6) * 1.5, (k / 72) * TAU, R); if (p[2] > 0) { on ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); on = true; } else on = false; } g.stroke(); }
    for (let i = 0; i < 12; i++) { g.beginPath(); let on = false; for (let k = 0; k <= 40; k++) { const p = sph(-1.57 + (k / 40) * 3.14, (i / 12) * TAU + t * TAU, R); if (p[2] > 0) { on ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); on = true; } else on = false; } g.stroke(); }
    for (const [la, lo] of DOTS) { const p = sph(la, lo + t * TAU, R); if (p[2] < 0) continue; const q = p[2] / R; g.fillStyle = `rgba(${170 + q * 60},${225},255,${0.2 + q * 0.75})`; g.beginPath(); g.arc(p[0], p[1], 1.5 + q * 1.9, 0, TAU); g.fill(); }
    pass(true);
  }, [t]);
  return <AbsoluteFill style={{background: '#040817'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
