import { COLORS, FONTS, roundRectPath } from "./constants";
import type { PlayerState, ViewportMetrics } from "./types";

export function drawDeveloperCharacter(
  ctx: CanvasRenderingContext2D,
  m: ViewportMetrics,
  p: PlayerState
): void {
  if (p.alpha <= 0) return;

  const s = m.S;
  const sx = p.x - m.cam;
  const f = p.face;
  const w = p.walkBlend;
  const air = p.y > 1;
  const ph = p.phase;

  const squash =
    p.landTimer > 0 ? Math.sin((p.landTimer / 0.18) * Math.PI) * 4 * s : 0;
  const base = m.FY - p.y;
  const L1 = 17 * s;
  const L2 = 17 * s;
  const A = 12 * s;

  const idleBreath = m.reducedMotion
    ? 0
    : Math.sin(m.time * 2.2) * 0.8 * (1 - w);
  const hipY =
    base -
    L1 -
    L2 -
    3 * s +
    Math.abs(Math.sin(ph)) * 2.5 * w * s +
    squash -
    (air ? 4 * s : 0) +
    idleBreath;

  const lean = f * (3 * w + (air ? 2 : 0)) * s;
  const neckY = hipY - 30 * s + squash * 0.4;
  const nx = sx + lean;

  ctx.globalAlpha = p.alpha * 0.4 * (1 - Math.min(p.y, 120) / 160);
  ctx.fillStyle = "#000";
  ctx.beginPath();
  ctx.ellipse(sx, m.FY + 3, 18 * s, 4.5 * s, 0, 0, 7);
  ctx.fill();

  ctx.globalAlpha = p.alpha;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  const drawLeg = (backLeg: 0 | 1) => {
    const q = ph + (backLeg ? Math.PI : 0);
    let hipAngle: number;
    let kneeAngle: number;

    if (air) {
      hipAngle = backLeg ? 0.55 : -0.25;
      kneeAngle = backLeg ? 0.9 : 0.35;
    } else {
      hipAngle =
        Math.sin(q) * 0.55 * w + (backLeg ? -0.1 : 0.1) * (1 - w);
      kneeAngle = (0.08 + Math.max(0, Math.cos(q)) * 0.9) * w + 0.04;
    }

    const kx = sx + Math.sin(hipAngle) * f * L1;
    const ky = hipY + Math.cos(hipAngle) * L1;
    const fx = kx + Math.sin(hipAngle - kneeAngle) * f * L2;
    const fy = ky + Math.cos(hipAngle - kneeAngle) * L2;

    ctx.strokeStyle = backLeg ? "#1f2b38" : "#2c3d51";
    ctx.lineWidth = 6.5 * s;
    ctx.beginPath();
    ctx.moveTo(sx, hipY);
    ctx.lineTo(kx, ky);
    ctx.lineTo(fx, fy);
    ctx.stroke();

    ctx.strokeStyle = backLeg ? "#aeb9c5" : "#eef3f8";
    ctx.lineWidth = 5 * s;
    ctx.beginPath();
    ctx.moveTo(fx - f * 1.5 * s, fy);
    ctx.lineTo(fx + f * 5 * s, fy);
    ctx.stroke();
  };

  const drawArm = (backArm: 0 | 1) => {
    const q = ph + (backArm ? Math.PI : 0);
    const shoulderY = neckY + 5 * s;
    let armAngle: number;
    let elbowAngle: number;

    if (air) {
      armAngle = backArm ? -2.4 : -2.1;
      elbowAngle = -0.3;
    } else {
      armAngle =
        -Math.sin(q) * 0.5 * w + (backArm ? -0.18 : 0.18) * (1 - w);
      elbowAngle = 0.35 + Math.max(0, -Math.sin(q)) * 0.5 * w;
    }

    const ex = nx + Math.sin(armAngle) * f * A;
    const ey = shoulderY + Math.cos(armAngle) * A;
    const hx = ex + Math.sin(armAngle + elbowAngle) * f * A;
    const hy = ey + Math.cos(armAngle + elbowAngle) * A;

    ctx.strokeStyle = backArm ? "#1b4a69" : "#2a77a8";
    ctx.lineWidth = 5.5 * s;
    ctx.beginPath();
    ctx.moveTo(nx, shoulderY);
    ctx.lineTo(ex, ey);
    ctx.lineTo(hx, hy);
    ctx.stroke();

    ctx.fillStyle = backArm ? "#c49d7e" : "#e9c3a0";
    ctx.beginPath();
    ctx.arc(hx, hy, 2.9 * s, 0, 7);
    ctx.fill();
  };

  drawArm(1);
  drawLeg(1);

  ctx.strokeStyle = "#2a77a8";
  ctx.lineWidth = 14 * s;
  ctx.beginPath();
  ctx.moveTo(sx, hipY - 3 * s);
  ctx.quadraticCurveTo(
    sx + lean * 0.3,
    (hipY + neckY) / 2,
    nx,
    neckY + 4 * s
  );
  ctx.stroke();

  ctx.strokeStyle = "#1d5072";
  ctx.lineWidth = 3 * s;
  ctx.beginPath();
  ctx.moveTo(sx - 6.5 * s, hipY + 2 * s);
  ctx.lineTo(sx + 6.5 * s, hipY + 2 * s);
  ctx.stroke();

  ctx.fillStyle = "#1d5072";
  ctx.beginPath();
  ctx.arc(nx - f * 5 * s, neckY + 3 * s, 5.5 * s, 0, 7);
  ctx.fill();

  ctx.strokeStyle = "rgba(89,195,255,.95)";
  ctx.lineWidth = 1.3 * s;
  ctx.beginPath();
  ctx.moveTo(nx + f * 0.5 * s, neckY + 1 * s);
  ctx.lineTo(nx + f * 4 * s, neckY + 11 * s);
  ctx.stroke();

  ctx.fillStyle = "#eef3f8";
  ctx.fillRect(nx + f * 4 * s - 2.3 * s, neckY + 11 * s, 4.6 * s, 5.8 * s);

  drawLeg(0);

  const hx = nx + f * 1.5 * s;
  const hy = neckY - 9 * s;
  ctx.fillStyle = "#e9c3a0";
  ctx.beginPath();
  ctx.arc(hx, hy, 9 * s, 0, 7);
  ctx.fill();

  ctx.fillStyle = "#1b1d24";
  ctx.beginPath();
  ctx.arc(hx - f * 1 * s, hy - 1.2 * s, 9.4 * s, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(hx - f * 5 * s, hy + 0.5 * s, 4.6 * s, 6.2 * s, 0, 0, 7);
  ctx.fill();

  const blink = m.time % 3.7 < 0.12 ? 0.5 : 2.6;
  ctx.fillRect(
    hx + f * 4.6 * s - 1.1 * s,
    hy + 1.6 * s - (blink * s) / 2,
    2.2 * s,
    blink * s
  );

  drawArm(0);
  ctx.globalAlpha = 1;
}

export function drawSpeechBubble(
  ctx: CanvasRenderingContext2D,
  m: ViewportMetrics,
  p: PlayerState,
  text: string
): void {
  const sx = p.x - m.cam;
  const y = m.FY - p.y - 90 * m.S - 34;
  ctx.font = `500 12px ${FONTS.mono}`;
  const tw = ctx.measureText(text).width + 20;

  let bx = sx + 14;
  if (bx + tw > m.W - 8) bx = sx - 14 - tw;
  bx = Math.max(8, bx);

  roundRectPath(ctx, bx, y, tw, 26, 6);
  ctx.fillStyle = "rgba(10,16,23,.96)";
  ctx.fill();
  ctx.strokeStyle = "rgba(89,195,255,.5)";
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = COLORS.ink;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(text, bx + 10, y + 13);
}
