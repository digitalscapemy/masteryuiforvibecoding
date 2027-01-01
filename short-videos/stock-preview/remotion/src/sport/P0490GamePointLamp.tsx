import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {mod, mix, rgba, rnd, shuttleCv, Cv, Grain, glow, vig, vgrad, fillP, strokeP} from './bm';

export const P0490GamePointLamp: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    const b = 0.35 + 0.65 * (0.5 + 0.5 * wave(t, 4)) ** 1.5; c.fillStyle = '#060303'; c.fillRect(0, 0, W, H); glow(c, 1420, 470, 1150, '#c01010', 0.5 * b + 0.08); for (let i = 0; i < 9; i++) { const y = 60 + i * 76; fillP(c, `M0 ${y}H${W}V${y + 30}H0Z`, `rgba(255,60,40,${0.035 + 0.03 * b})`); }
    c.fillStyle = vgrad(c, [[0, mix('#1a0706', '#5a1410', b)], [1, '#080202']], 800, H); c.fillRect(0, 800, W, 280); glow(c, 1420, 860, 760, '#ff2a1a', 0.55 * b, 0.16); strokeP(c, `M0 800H${W}`, `rgba(255,120,90,${0.15 + 0.4 * b})`, 3);
    fillP(c, 'M1270 800L1290 720H1550L1570 800Z', '#140605'); strokeP(c, 'M1292 722H1548', `rgba(255,150,120,${0.3 + 0.5 * b})`, 4); c.save(); c.beginPath(); c.moveTo(1310, 720); c.lineTo(1310, 560); c.bezierCurveTo(1310, 380, 1530, 380, 1530, 560); c.lineTo(1530, 720); c.closePath(); const g = c.createRadialGradient(1420, 580, 10, 1420, 580, 200); g.addColorStop(0, mix('#7a0f0a', '#ffe2c9', b)); g.addColorStop(0.3, mix('#5a0a08', '#ff5a3a', b)); g.addColorStop(1, mix('#1c0403', '#a5100a', b)); c.fillStyle = g; c.fill(); c.clip(); for (let i = 0; i < 12; i++) strokeP(c, `M${1312 + i * 20} 400V720`, 'rgba(40,0,0,.25)', 5); const rt = t * TAU * 4, rx = Math.cos(rt) * 62; fillP(c, `M${1420 + rx - 34} 500h68v190h-68Z`, `rgba(255,255,230,${0.14 + 0.2 * b * (Math.sin(rt) > 0 ? 1 : 0.4)})`); c.restore(); strokeP(c, 'M1336 650V560C1336 480 1370 440 1410 430', 'rgba(255,255,255,.4)', 10); glow(c, 1420, 580, 420, '#ff3a20', 0.55 * b);
    // bola di meja, disinari dari kanan
    fillP(c, 'M560 868L930 850L1010 884L640 916Z', 'rgba(0,0,0,.6)'); shuttleCv(c, 760, 812, 4.1, 166, 0.3, 0.35, {v: mix('#3a1210', '#ffb5a0', b), v2: mix('#120404', '#8a1a12', b), ln: '#2a0605', cork: mix('#4a1a16', '#ffcdb8', b), cork2: '#3a0806', band: mix('#1a0303', '#5a0a08', b), th: mix('#3a1210', '#e08a78', b)});
    const q = rnd(3); for (let i = 0; i < 12; i++) { const u = mod(i / 12 + t), x = 200 + q() * 1500 + 120 * Math.sin(TAU * (u + q())), y = 900 - u * 800; glow(c, x, y, 130 + u * 260, '#ff6a50', 0.085 * Math.sin(Math.PI * u) * (0.4 + b)); } for (let i = 0; i < 50; i++) { const u = mod(q() - t * (1 + (i % 2))); c.fillStyle = `rgba(255,170,140,${0.55 * b * Math.sin(Math.PI * u)})`; c.beginPath(); c.arc(700 + q() * 1200, u * 820, 1 + q() * 2, 0, TAU); c.fill(); } vig(c, 0.65);
  };
  return <AbsoluteFill><Cv draw={draw} /><Grain a={0.12} /></AbsoluteFill>;
};
