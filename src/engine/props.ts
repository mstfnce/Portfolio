import type { RoomIconType } from "@/types/portfolio";
import {
  COLORS,
  FONTS,
  clamp,
  fitFont,
  neu,
  roundRectPath,
  strokeLine,
} from "./constants";
import type {
  CardConnectorRect,
  EngineItemNode,
  EngineRoomNode,
  ViewportMetrics,
} from "./types";

export function drawRoomIcon(
  ctx: CanvasRenderingContext2D,
  type: RoomIconType,
  cx: number,
  cy: number,
  s: number,
  color: string
): void {
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  if (type === "id") {
    roundRectPath(ctx, cx - s, cy - s * 0.7, 2 * s, 1.4 * s, 4);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx - s * 0.45, cy - s * 0.12, s * 0.24, 0, 7);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - s * 0.8, cy + s * 0.42);
    ctx.quadraticCurveTo(
      cx - s * 0.45,
      cy + s * 0.05,
      cx - s * 0.1,
      cy + s * 0.42
    );
    ctx.moveTo(cx + 0.1 * s, cy - s * 0.25);
    ctx.lineTo(cx + s * 0.7, cy - s * 0.25);
    ctx.moveTo(cx + 0.1 * s, cy + s * 0.05);
    ctx.lineTo(cx + s * 0.7, cy + s * 0.05);
    ctx.moveTo(cx + 0.1 * s, cy + s * 0.35);
    ctx.lineTo(cx + s * 0.45, cy + s * 0.35);
    ctx.stroke();
  } else if (type === "code") {
    ctx.font = `700 ${Math.round(s * 1.15)}px ${FONTS.mono}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("</>", cx, cy + 1);
  } else if (type === "case") {
    roundRectPath(ctx, cx - s, cy - s * 0.5, 2 * s, 1.25 * s, 4);
    ctx.stroke();
    roundRectPath(ctx, cx - s * 0.38, cy - s * 0.82, s * 0.76, s * 0.32, 3);
    ctx.stroke();
    strokeLine(ctx, cx - s, cy + s * 0.05, cx + s, cy + s * 0.05);
    ctx.fillRect(cx - s * 0.12, cy - s * 0.04, s * 0.24, s * 0.2);
  } else if (type === "mail") {
    roundRectPath(ctx, cx - s, cy - s * 0.65, 2 * s, 1.3 * s, 4);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - s, cy - s * 0.6);
    ctx.lineTo(cx, cy + s * 0.12);
    ctx.lineTo(cx + s, cy - s * 0.6);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(cx - s * 0.75, cy - s);
    ctx.lineTo(cx + s * 0.3, cy - s);
    ctx.lineTo(cx + s * 0.75, cy - s * 0.55);
    ctx.lineTo(cx + s * 0.75, cy + s);
    ctx.lineTo(cx - s * 0.75, cy + s);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx, cy - s * 0.4);
    ctx.lineTo(cx, cy + s * 0.45);
    ctx.moveTo(cx - s * 0.32, cy + s * 0.15);
    ctx.lineTo(cx, cy + s * 0.47);
    ctx.lineTo(cx + s * 0.32, cy + s * 0.15);
    ctx.stroke();
  }
}

export function drawCorridorDoor(
  ctx: CanvasRenderingContext2D,
  m: ViewportMetrics,
  door: EngineRoomNode,
  index: number,
  isActive: boolean,
  isVisited: boolean
): void {
  const x = door.x - m.cam;
  if (x > m.W + 60 || x + m.DW < -60) return;
  const top = m.FY - m.DH;
  const w = m.DW;

  if (isActive || door.open > 0) {
    ctx.fillStyle = `rgba(62,240,143,${0.05 + 0.1 * door.open})`;
    ctx.beginPath();
    ctx.moveTo(x, m.FY);
    ctx.lineTo(x + w, m.FY);
    ctx.lineTo(x + w + 40, m.FY + 40);
    ctx.lineTo(x - 40, m.FY + 40);
    ctx.closePath();
    ctx.fill();
  }

  ctx.save();
  if (isActive) {
    ctx.shadowColor = COLORS.green;
    ctx.shadowBlur = 24 + 6 * Math.sin(m.time * 4);
  }
  roundRectPath(ctx, x - 10, top - 12, w + 20, m.DH + 12, 12);
  ctx.fillStyle = COLORS.panelFill;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = isActive ? COLORS.green : neu(0.3);
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.beginPath();
  ctx.rect(x, top, w, m.DH);
  ctx.clip();

  if (door.open > 0) {
    ctx.fillStyle = `rgba(62,240,143,${0.2 * door.open})`;
    ctx.fillRect(x, top, w, m.DH);
    const bw = w * 0.7 * door.open;
    ctx.fillStyle = `rgba(220,255,235,${0.5 * door.open})`;
    ctx.fillRect(x + w / 2 - bw / 2, top, bw, m.DH);
  }

  const half = w / 2;
  const off = half * door.open * 0.96;
  for (const px of [x - off, x + half + off]) {
    roundRectPath(ctx, px + 1, top + 1, half - 2, m.DH - 2, 5);
    ctx.fillStyle = isActive ? "#0f1d1a" : "#0e1620";
    ctx.fill();
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = isActive ? "rgba(62,240,143,.7)" : neu(0.22);
    ctx.stroke();

    ctx.strokeStyle = isActive ? "rgba(62,240,143,.35)" : neu(0.12);
    strokeLine(ctx, px + 10, top + m.DH * 0.62, px + half - 12, top + m.DH * 0.62);
    strokeLine(
      ctx,
      px + 10,
      top + m.DH * 0.62 + 8,
      px + half - 22,
      top + m.DH * 0.62 + 8
    );
  }

  ctx.fillStyle = isActive ? COLORS.green : neu(0.4);
  ctx.fillRect(x + half - 8, top + m.DH * 0.5, 3, 14);
  ctx.fillRect(x + half + 5, top + m.DH * 0.5, 3, 14);
  ctx.restore();

  if (door.open < 0.4) {
    ctx.globalAlpha = 1 - door.open * 2.5;
    const s = w * 0.17;
    roundRectPath(
      ctx,
      x + w / 2 - s * 1.7,
      top + m.DH * 0.3 - s * 1.5,
      s * 3.4,
      s * 3,
      8
    );
    ctx.fillStyle = isActive ? "rgba(62,240,143,.12)" : "rgba(12,19,27,.9)";
    ctx.fill();
    ctx.strokeStyle = isActive ? "rgba(62,240,143,.6)" : neu(0.2);
    ctx.lineWidth = 1;
    ctx.stroke();

    drawRoomIcon(
      ctx,
      door.icon,
      x + w / 2,
      top + m.DH * 0.3,
      s,
      isActive ? COLORS.green : "#c9d4e0"
    );

    ctx.font = `12px ${FONTS.mono}`;
    ctx.fillStyle = isActive ? COLORS.green : neu(0.55);
    ctx.textAlign = "right";
    ctx.textBaseline = "alphabetic";
    ctx.fillText(`[${index + 1}]`, x + w - 8, top + m.DH * 0.56);
    ctx.globalAlpha = 1;
  }

  ctx.font = `700 ${m.small ? 14 : 16}px ${FONTS.sans}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = isActive ? COLORS.green : COLORS.ink;
  ctx.fillText(door.name, x + w / 2, top - 24);

  if (isVisited) {
    const tw = ctx.measureText(door.name).width;
    ctx.fillStyle = COLORS.green;
    ctx.font = `600 13px ${FONTS.sans}`;
    ctx.textAlign = "left";
    ctx.fillText("✓", x + w / 2 + tw / 2 + 6, top - 24);
  }
}

function drawLabel(
  ctx: CanvasRenderingContext2D,
  m: ViewportMetrics,
  text: string,
  x: number,
  y: number,
  isActive: boolean,
  customColor?: string | null
): void {
  ctx.font = `500 ${m.small ? 11 : 12}px ${FONTS.mono}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = isActive ? COLORS.green : customColor || neu(0.8);
  ctx.fillText(text, x, y);
}

function drawPanel(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  isActive: boolean,
  radius = 6,
  borderColor?: string
): void {
  roundRectPath(ctx, x, y, w, h, radius);
  ctx.fillStyle = isActive ? COLORS.panelFillActive : COLORS.panelFill;
  ctx.fill();
  ctx.lineWidth = isActive ? 2 : 1.2;
  ctx.strokeStyle = isActive ? COLORS.green : borderColor || neu(0.32);
  ctx.stroke();
}

function drawAnimatedCodeLines(
  ctx: CanvasRenderingContext2D,
  m: ViewportMetrics,
  x: number,
  y: number,
  w: number,
  h: number,
  seed: number,
  isActive: boolean
): void {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  const shift = (m.time * 14) % 10;
  for (let i = 0; i < Math.ceil(h / 10) + 1; i++) {
    const ly = y + 4 + i * 10 - shift;
    const k = Math.floor(i + m.time * 1.4) + seed;
    const rand = (((Math.sin(k * 12.9898) * 43758.5453) % 1) + 1) % 1;
    const lw = (0.25 + rand * 0.65) * (w - 10);
    ctx.fillStyle =
      k % 5 === 0
        ? "rgba(89,195,255,.6)"
        : isActive
          ? "rgba(62,240,143,.7)"
          : neu(0.32);
    ctx.fillRect(
      x + 5 + (k % 3) * 6,
      ly,
      Math.max(4, lw - (k % 3) * 6),
      3
    );
  }
  ctx.restore();
}

export function drawPropItem(
  ctx: CanvasRenderingContext2D,
  m: ViewportMetrics,
  item: EngineItemNode,
  index: number,
  isActive: boolean,
  isSeen: boolean,
  initials: string
): void {
  const x = item.x - m.cam;
  if (x < -220 || x > m.W + 220) {
    item.renderedTop = null;
    return;
  }

  const U = m.U;
  const fgColor = isActive ? COLORS.green : "#c9d4e0";
  ctx.save();
  if (isActive) {
    ctx.shadowColor = COLORS.green;
    ctx.shadowBlur = 22;
  }

  let top = m.FY;

  if (item.kind === "id") {
    const w = 96 * U;
    const h = 122 * U;
    const y = m.FY - h - 34 * U;
    ctx.fillStyle = neu(0.35);
    ctx.fillRect(x - 2, y + h, 4, 34 * U);
    ctx.fillRect(x - 22 * U, m.FY - 3, 44 * U, 3);
    drawPanel(ctx, x - w / 2, y, w, h, isActive, 8);
    ctx.restore();
    ctx.save();

    ctx.fillStyle = isActive ? COLORS.green : COLORS.cyan;
    ctx.beginPath();
    ctx.arc(x, y + h * 0.3, 13 * U, 0, 7);
    ctx.fill();
    ctx.fillStyle = COLORS.panelFill;
    ctx.font = `700 ${Math.round(11 * U)}px ${FONTS.sans}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(initials, x, y + h * 0.3 + 1);

    ctx.fillStyle = neu(0.5);
    ctx.fillRect(x - w * 0.32, y + h * 0.6, w * 0.64, 4);
    ctx.fillRect(x - w * 0.22, y + h * 0.72, w * 0.44, 4);
    ctx.fillStyle = "rgba(89,195,255,.5)";
    ctx.fillRect(x - w * 0.28, y + h * 0.84, w * 0.56, 4);
    top = y;
  } else if (item.kind === "rack") {
    const w = 74 * U;
    const h = 172 * U;
    const y = m.FY - h;
    drawPanel(ctx, x - w / 2, y, w, h, isActive, 4);
    ctx.restore();
    ctx.save();

    for (let u = y + 10 * U, k = 0; u < m.FY - 10 * U; u += 15 * U, k++) {
      ctx.fillStyle = neu(0.13);
      ctx.fillRect(x - w / 2 + 8, u, w * 0.55, 7 * U);
      const lit = Math.sin(m.time * (1.6 + k * 0.4) + k) > 0.2;
      ctx.fillStyle = lit
        ? isActive
          ? COLORS.green
          : COLORS.cyan
        : neu(0.15);
      ctx.fillRect(x + w / 2 - 16, u + 1, 5, 5);
      ctx.fillRect(x + w / 2 - 9, u + 1, 5, 5);
    }
    top = y;
  } else if (item.kind === "boxes") {
    const bw = 62 * U;
    const bh = 46 * U;
    const boxes: [number, number, string][] = [
      [x - bw - 3, m.FY - bh, "api"],
      [x + 3, m.FY - bh, "db"],
      [x - bw / 2, m.FY - 2 * bh - 6, "nginx"],
    ];
    for (const [bx, by] of boxes) {
      drawPanel(ctx, bx, by, bw, bh, isActive, 4);
    }
    ctx.restore();
    ctx.save();

    for (const [bx, by, tag] of boxes) {
      ctx.strokeStyle = neu(0.2);
      ctx.lineWidth = 1;
      for (let k = 1; k < 5; k++) {
        strokeLine(ctx, bx + (k * bw) / 5, by + 6, bx + (k * bw) / 5, by + bh - 6);
      }
      ctx.font = `700 ${Math.round(12 * U)}px ${FONTS.mono}`;
      ctx.fillStyle = fgColor;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(tag, bx + bw / 2, by + bh / 2);
    }
    top = m.FY - 2 * bh - 6;
  } else if (item.kind === "monitor") {
    const dw = 140 * U;
    const dy = m.FY - 72 * U;
    ctx.fillStyle = COLORS.panelFill;
    ctx.fillRect(x - dw / 2, dy, dw, 6 * U);
    ctx.strokeStyle = isActive ? COLORS.green : neu(0.32);
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x - dw / 2, dy, dw, 6 * U);
    strokeLine(ctx, x - dw / 2 + 8, dy + 6 * U, x - dw / 2 + 8, m.FY);
    strokeLine(ctx, x + dw / 2 - 8, dy + 6 * U, x + dw / 2 - 8, m.FY);

    const mw = 100 * U;
    const mh = 64 * U;
    const my = dy - mh - 16 * U;
    drawPanel(ctx, x - mw / 2, my, mw, mh, isActive, 5);
    ctx.restore();
    ctx.save();

    ctx.strokeStyle = neu(0.35);
    strokeLine(ctx, x, my + mh, x, dy);
    drawAnimatedCodeLines(ctx, m, x - mw / 2 + 4, my + 4, mw - 8, mh - 8, 3, isActive);
    top = my;
  } else if (item.kind === "showcase") {
    const w = 160 * U;
    const sh = 120 * U;
    const y = m.FY - 204 * U;

    ctx.fillStyle = COLORS.panelFill;
    ctx.strokeStyle = isActive ? COLORS.green : neu(0.3);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x - 12 * U, y + sh);
    ctx.lineTo(x + 12 * U, y + sh);
    ctx.lineTo(x + 18 * U, m.FY - 14 * U);
    ctx.lineTo(x - 18 * U, m.FY - 14 * U);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    roundRectPath(ctx, x - 48 * U, m.FY - 14 * U, 96 * U, 14 * U, 4);
    ctx.fill();
    ctx.stroke();

    drawPanel(ctx, x - w / 2, y, w, sh, isActive, 9, "rgba(255,181,71,.6)");
    ctx.restore();
    ctx.save();

    ctx.fillStyle = isActive
      ? "rgba(62,240,143,.15)"
      : "rgba(255,181,71,.12)";
    ctx.fillRect(x - w / 2 + 8 * U, y + 7 * U, w - 16 * U, 20 * U);

    ctx.font = `700 ${Math.round(11 * U)}px ${FONTS.mono}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = isActive ? COLORS.green : COLORS.amber;
    ctx.fillText(`★ ${item.shortLabel || ""}`, x, y + 17 * U);

    const sx = x - w / 2 + 8 * U;
    const sy = y + 33 * U;
    const sw = w - 16 * U;
    const shh = sh - 41 * U;
    ctx.fillStyle = "#04070a";
    ctx.fillRect(sx, sy, sw, shh);
    drawAnimatedCodeLines(ctx, m, sx + 2, sy + 2, sw - 4, shh - 4, index * 5 + 2, isActive);
    top = y;
  } else if (item.kind === "arcade") {
    const u = U * 0.9;
    const w = 90 * u;
    const h = 172 * u;
    const y = m.FY - h;

    ctx.beginPath();
    ctx.moveTo(x - w / 2, m.FY);
    ctx.lineTo(x - w / 2, y + 24 * u);
    ctx.lineTo(x - w / 2 + 8 * u, y);
    ctx.lineTo(x + w / 2 - 8 * u, y);
    ctx.lineTo(x + w / 2, y + 24 * u);
    ctx.lineTo(x + w / 2, m.FY);
    ctx.closePath();
    ctx.fillStyle = isActive ? COLORS.panelFillActive : COLORS.panelFill;
    ctx.fill();
    ctx.lineWidth = isActive ? 2 : 1.2;
    ctx.strokeStyle = isActive ? COLORS.green : neu(0.3);
    ctx.stroke();
    ctx.restore();
    ctx.save();

    ctx.fillStyle = isActive ? "rgba(62,240,143,.16)" : neu(0.08);
    ctx.fillRect(x - w / 2 + 10 * u, y + 5 * u, w - 20 * u, 17 * u);
    ctx.font = `700 ${Math.round(11 * u)}px ${FONTS.mono}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = fgColor;
    ctx.fillText(item.shortLabel || "", x, y + 14 * u);

    const sx = x - w / 2 + 10 * u;
    const sy = y + 30 * u;
    const sw = w - 20 * u;
    const shh = 56 * u;
    ctx.fillStyle = "#04070a";
    ctx.fillRect(sx, sy, sw, shh);
    ctx.strokeStyle = neu(0.25);
    ctx.lineWidth = 1;
    ctx.strokeRect(sx, sy, sw, shh);
    drawAnimatedCodeLines(ctx, m, sx + 2, sy + 2, sw - 4, shh - 4, index * 7, isActive);

    ctx.fillStyle = isActive ? "#132a22" : "#111a24";
    ctx.beginPath();
    ctx.moveTo(x - w / 2, y + 100 * u);
    ctx.lineTo(x + w / 2, y + 100 * u);
    ctx.lineTo(x + w / 2 + 6 * u, y + 116 * u);
    ctx.lineTo(x - w / 2 - 6 * u, y + 116 * u);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = fgColor;
    ctx.lineWidth = 2;
    strokeLine(ctx, x - 18 * u, y + 106 * u, x - 18 * u, y + 94 * u);
    ctx.beginPath();
    ctx.arc(x - 18 * u, y + 92 * u, 4 * u, 0, 7);
    ctx.stroke();

    const buttons: [number, string][] = [
      [6, COLORS.cyan],
      [18, COLORS.amber],
      [30, "#ff7a6b"],
    ];
    for (const [offset, col] of buttons) {
      ctx.fillStyle = isActive ? COLORS.green : col;
      ctx.beginPath();
      ctx.arc(x + offset * u - 4 * u, y + 109 * u, 3.3 * u, 0, 7);
      ctx.fill();
    }

    ctx.strokeStyle = neu(0.16);
    for (let k = 0; k < 3; k++) {
      strokeLine(
        ctx,
        x - w / 2 + 12 * u,
        y + 132 * u + k * 11 * u,
        x + w / 2 - 12 * u,
        y + 132 * u + k * 11 * u
      );
    }
    top = y;
  } else if (item.kind === "frame") {
    const w = 150 * U;
    const h = 96 * U;
    const cy = m.ceilY + (m.FY - m.ceilY) * 0.42;
    const y = cy - h / 2;
    drawPanel(ctx, x - w / 2, y, w, h, isActive, 4);
    ctx.restore();
    ctx.save();

    ctx.fillStyle = isActive ? COLORS.green : COLORS.cyan;
    ctx.beginPath();
    ctx.arc(x, y - 8, 5, 0, 7);
    ctx.fill();

    ctx.font = `700 ${Math.round(28 * U)}px ${FONTS.sans}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = isActive ? COLORS.green : COLORS.ink;
    ctx.fillText(item.yearBadge || "", x, y + h * 0.4);

    fitFont(ctx, item.title, w - 14, Math.round(12 * U), 400, FONTS.mono, 9);
    ctx.fillStyle = neu(0.85);
    ctx.fillText(item.title, x, y + h * 0.75);
    top = y - 14;
  } else if (item.kind === "mailbox") {
    const bw = 76 * U;
    const bh = 48 * U;
    const by = m.FY - 112 * U;
    ctx.fillStyle = neu(0.4);
    ctx.fillRect(x - 3, by + bh, 6, m.FY - by - bh);
    drawPanel(ctx, x - bw / 2, by, bw, bh, isActive, bh / 2);
    ctx.restore();
    ctx.save();

    const flagAngle = isActive ? -1.2 : 0;
    ctx.save();
    ctx.translate(x + bw / 2 - 6, by + bh * 0.55);
    ctx.rotate(flagAngle);
    ctx.fillStyle = isActive ? "#ff7a59" : "rgba(255,122,89,.5)";
    ctx.fillRect(-2, -26 * U, 4, 26 * U);
    ctx.fillRect(-2, -26 * U, 16 * U, 10 * U);
    ctx.restore();

    ctx.strokeStyle = fgColor;
    ctx.lineWidth = 1.6;
    roundRectPath(ctx, x - 20 * U, by + bh * 0.3, 30 * U, 20 * U, 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 20 * U, by + bh * 0.3);
    ctx.lineTo(x - 5 * U, by + bh * 0.3 + 11 * U);
    ctx.lineTo(x + 10 * U, by + bh * 0.3);
    ctx.stroke();
    top = by - 30 * U;
  } else if (item.kind === "terminal") {
    const sw = 86 * U;
    const sh = 64 * U;
    const sy = m.FY - 160 * U;
    ctx.fillStyle = COLORS.panelFill;
    ctx.beginPath();
    ctx.moveTo(x - 22 * U, sy + sh);
    ctx.lineTo(x + 22 * U, sy + sh);
    ctx.lineTo(x + 32 * U, m.FY);
    ctx.lineTo(x - 32 * U, m.FY);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = isActive ? COLORS.green : neu(0.32);
    ctx.lineWidth = 1.2;
    ctx.stroke();

    drawPanel(ctx, x - sw / 2, sy, sw, sh, isActive, 6);
    ctx.restore();
    ctx.save();

    ctx.font = `700 ${Math.round(18 * U)}px ${FONTS.mono}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillStyle = isActive ? COLORS.green : COLORS.cyan;
    ctx.fillText(
      `>${Math.sin(m.time * 6) > 0 ? "_" : " "}`,
      x - sw / 2 + 10 * U,
      sy + 22 * U
    );

    ctx.fillStyle = neu(0.4);
    ctx.fillRect(x - sw / 2 + 10 * U, sy + 38 * U, sw * 0.6, 3);
    ctx.fillRect(x - sw / 2 + 10 * U, sy + 46 * U, sw * 0.4, 3);
    top = sy;
  } else if (item.kind === "board") {
    const w = 140 * U;
    const h = 96 * U;
    const cy = m.ceilY + (m.FY - m.ceilY) * 0.45;
    const y = cy - h / 2;
    drawPanel(ctx, x - w / 2, y, w, h, isActive, 4);
    ctx.restore();
    ctx.save();

    const pins: [number, number, string][] = [
      [-0.3, -0.15, COLORS.cyan],
      [0.05, -0.2, "#c9d4e0"],
      [0.28, 0.12, COLORS.amber],
    ];
    for (const [ax, ay, col] of pins) {
      ctx.fillStyle = neu(0.15);
      ctx.fillRect(
        x + ax * w - 14 * U,
        cy + ay * h - 10 * U,
        28 * U,
        22 * U
      );
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(x + ax * w, cy + ay * h - 10 * U, 3, 0, 7);
      ctx.fill();
    }

    ctx.font = `700 ${Math.round(30 * U)}px ${FONTS.sans}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = isActive ? COLORS.green : COLORS.ink;
    ctx.fillText("in", x - w * 0.22, cy + h * 0.18);
    top = y;
  } else if (item.kind === "doc") {
    const ly = m.FY - 96 * U;
    ctx.fillStyle = neu(0.4);
    ctx.fillRect(x - 3, ly + 10 * U, 6, m.FY - ly - 10 * U);
    ctx.fillRect(x - 24 * U, m.FY - 3, 48 * U, 3);

    ctx.beginPath();
    ctx.moveTo(x - 46 * U, ly + 14 * U);
    ctx.lineTo(x + 46 * U, ly + 14 * U);
    ctx.lineTo(x + 38 * U, ly);
    ctx.lineTo(x - 38 * U, ly);
    ctx.closePath();
    ctx.fillStyle = isActive ? COLORS.panelFillActive : COLORS.panelFill;
    ctx.fill();
    ctx.strokeStyle = isActive ? COLORS.green : neu(0.32);
    ctx.lineWidth = 1.4;
    ctx.stroke();

    const pw = 52 * U;
    const ph = 66 * U;
    const py = ly - ph + 6 * U;
    drawPanel(ctx, x - pw / 2, py, pw, ph, isActive, 2);
    ctx.restore();
    ctx.save();

    ctx.fillStyle = neu(0.42);
    for (let k = 0; k < 5; k++) {
      ctx.fillRect(
        x - pw / 2 + 8 * U,
        py + 12 * U + k * 9 * U,
        pw * (k % 2 ? 0.5 : 0.7),
        3
      );
    }
    top = py;
  } else if (item.kind === "printer") {
    const tw = 150 * U;
    const ty = m.FY - 66 * U;
    ctx.fillStyle = COLORS.panelFill;
    ctx.fillRect(x - tw / 2, ty, tw, 7 * U);
    ctx.strokeStyle = isActive ? COLORS.green : neu(0.32);
    ctx.lineWidth = 1.4;
    ctx.strokeRect(x - tw / 2, ty, tw, 7 * U);
    strokeLine(ctx, x - tw / 2 + 10 * U, ty + 7 * U, x - tw / 2 + 10 * U, m.FY);
    strokeLine(ctx, x + tw / 2 - 10 * U, ty + 7 * U, x + tw / 2 - 10 * U, m.FY);

    const pw = 96 * U;
    const ph = 42 * U;
    const py = ty - ph;
    const lift = isActive
      ? (m.reducedMotion ? 10 : 9 + Math.sin(m.time * 3) * 4) * U
      : 0;
    const sw = 58 * U;
    const shh = 52 * U;
    const sy = py - shh + 14 * U - lift;

    ctx.fillStyle = "#dde5ee";
    ctx.fillRect(x - sw / 2, sy, sw, shh);
    ctx.fillStyle = "rgba(20,32,44,.55)";
    ctx.fillRect(x - sw / 2 + 7 * U, sy + 7 * U, sw * 0.5, 3 * U);
    for (let k = 0; k < 4; k++) {
      ctx.fillRect(
        x - sw / 2 + 7 * U,
        sy + 15 * U + k * 7 * U,
        sw * (k % 2 ? 0.45 : 0.7),
        2 * U
      );
    }

    drawPanel(ctx, x - pw / 2, py, pw, ph, isActive, 6);
    ctx.restore();
    ctx.save();

    ctx.fillStyle = "#04070a";
    ctx.fillRect(x - pw / 2 + 12 * U, py + ph - 12 * U, pw - 24 * U, 4 * U);
    ctx.fillStyle = isActive ? COLORS.green : COLORS.cyan;
    ctx.beginPath();
    ctx.arc(x + pw / 2 - 12 * U, py + 13 * U, 3 * U, 0, 7);
    ctx.fill();
    ctx.font = `700 ${Math.round(11 * U)}px ${FONTS.mono}`;
    ctx.fillStyle = fgColor;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("PDF", x - pw / 2 + 12 * U, py + 14 * U);
    top = sy;
  }

  ctx.restore();
  item.renderedTop = top;
  drawLabel(
    ctx,
    m,
    item.title + (isSeen ? " ✓" : ""),
    x,
    top - 12,
    isActive,
    item.featured ? "rgba(255,200,130,.9)" : null
  );
}

export function drawRoomExit(
  ctx: CanvasRenderingContext2D,
  m: ViewportMetrics,
  room: EngineRoomNode,
  isActive: boolean,
  exitLabel: string
): void {
  const x = room.exitX - m.cam;
  if (x < -120) return;
  const w = 70 * m.U;
  const h = m.DH * 0.85;
  const top = m.FY - h;

  ctx.save();
  if (isActive) {
    ctx.shadowColor = COLORS.green;
    ctx.shadowBlur = 22;
  }
  drawPanel(ctx, x - w / 2, top, w, h, isActive, 8);
  ctx.restore();

  ctx.fillStyle = neu(0.06);
  ctx.fillRect(x - w / 2 + 6, top + 6, w - 12, h - 12);

  ctx.strokeStyle = isActive ? COLORS.green : "#c9d4e0";
  ctx.lineWidth = 2.5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x + 10 * m.U, top + h * 0.4);
  ctx.lineTo(x - 10 * m.U, top + h * 0.4);
  ctx.moveTo(x - 2 * m.U, top + h * 0.4 - 8 * m.U);
  ctx.lineTo(x - 10 * m.U, top + h * 0.4);
  ctx.moveTo(x - 2 * m.U, top + h * 0.4 + 8 * m.U);
  ctx.stroke();

  drawLabel(ctx, m, exitLabel, x, top - 12, isActive);
}

export function drawCardConnector(
  ctx: CanvasRenderingContext2D,
  rect: CardConnectorRect | null
): void {
  if (!rect) return;
  const {
    left,
    top,
    width,
    height,
    itemScreenX,
    itemTop,
    itemHalfWidth,
    mode,
  } = rect;
  let ax: number;
  let ay: number;
  let bx: number;
  let by: number;

  if (mode === "above") {
    ax = clamp(itemScreenX, left + 18, left + width - 18);
    ay = top + height;
    bx = itemScreenX;
    by = itemTop - 26;
  } else {
    const right = left > itemScreenX;
    ax = right ? left : left + width;
    ay = clamp(itemTop + 24, top + 18, top + height - 18);
    bx = itemScreenX + (right ? itemHalfWidth : -itemHalfWidth);
    by = itemTop + 24;
  }

  ctx.save();
  ctx.strokeStyle = "rgba(89,195,255,.55)";
  ctx.lineWidth = 1.2;
  ctx.setLineDash([4, 4]);
  strokeLine(ctx, ax, ay, bx, by);
  ctx.setLineDash([]);
  ctx.fillStyle = COLORS.cyan;
  ctx.beginPath();
  ctx.arc(bx, by, 3, 0, 7);
  ctx.fill();
  ctx.restore();
}
