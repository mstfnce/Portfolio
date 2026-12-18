import type { ProfileData, UiCopy } from "@/types/portfolio";
import {
  CITY_TOWERS,
  COLORS,
  type CodeSnippetBg,
  FONTS,
  SERVER_RACKS,
  fitFont,
  neu,
  roundRectPath,
  strokeLine,
} from "./constants";
import type { AmbientDust, EngineRoomNode, ViewportMetrics } from "./types";

export function drawCeilingLights(
  ctx: CanvasRenderingContext2D,
  m: ViewportMetrics,
  spacing: number,
  offset: number
): void {
  ctx.strokeStyle = neu(0.14);
  ctx.lineWidth = 2;
  strokeLine(ctx, 0, m.ceilY - 10, m.W, m.ceilY - 10);

  const start = Math.floor((m.cam - offset) / spacing) * spacing + offset;
  for (let lx = start; lx < m.cam + m.W + spacing; lx += spacing) {
    const x = lx - m.cam;
    ctx.fillStyle = "rgba(255,236,205,.028)";
    ctx.beginPath();
    ctx.moveTo(x - 16, m.ceilY);
    ctx.lineTo(x + 16, m.ceilY);
    ctx.lineTo(x + 80 * m.U, m.FY);
    ctx.lineTo(x - 80 * m.U, m.FY);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#111a24";
    roundRectPath(ctx, x - 20, m.ceilY - 8, 40, 8, 3);
    ctx.fill();

    ctx.fillStyle = "rgba(255,240,215,.8)";
    ctx.fillRect(x - 14, m.ceilY - 1, 28, 2);

    ctx.fillStyle = "rgba(255,236,205,.04)";
    ctx.beginPath();
    ctx.ellipse(x, m.FY + 3, 80 * m.U, 7, 0, 0, 7);
    ctx.fill();
  }
}

export function drawAmbientDust(
  ctx: CanvasRenderingContext2D,
  m: ViewportMetrics,
  dust: AmbientDust[]
): void {
  for (const p of dust) {
    const x = p.x - m.cam;
    if (x < -4 || x > m.W + 4) continue;
    ctx.fillStyle = `rgba(205,220,235,${p.alpha})`;
    ctx.fillRect(x, p.y, p.size, p.size);
  }
}

export function drawHallBackground(
  ctx: CanvasRenderingContext2D,
  m: ViewportMetrics,
  snippets: CodeSnippetBg[],
  dust: AmbientDust[]
): void {
  ctx.fillStyle = COLORS.bgDark;
  ctx.fillRect(0, 0, m.W, m.H);

  for (const t of CITY_TOWERS) {
    const x = t.x - m.cam * 0.15;
    if (x > m.W || x + t.w < 0) continue;
    const h = t.h * m.FY;
    const y = m.FY - h;
    ctx.fillStyle = "#0a1119";
    ctx.fillRect(x, y, t.w, h);

    for (let wy = y + 8, k = 0; wy < m.FY - 10; wy += 14, k++) {
      for (let wx = x + 6, j = 0; wx < x + t.w - 6; wx += 12, j++) {
        const v = Math.sin(t.seed + k * 1.7 + j * 2.3 + m.time * 0.3);
        if (v > 0.72) {
          ctx.fillStyle =
            (k + j) % 7 === 0
              ? "rgba(255,181,71,.16)"
              : "rgba(89,195,255,.13)";
          ctx.fillRect(wx, wy, 4, 3);
        }
      }
    }
  }

  const gx = -(m.cam * 0.3) % 48;
  ctx.strokeStyle = neu(0.03);
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = gx; x < m.W; x += 48) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, m.FY);
  }
  for (let y = m.FY; y > 0; y -= 48) {
    ctx.moveTo(0, y);
    ctx.lineTo(m.W, y);
  }
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  for (const s of snippets) {
    const x = s.x - m.cam * 0.35;
    if (x > m.W || x < -380) continue;
    s.lines.forEach((lineText, idx) => {
      ctx.font = `${idx ? 400 : 500} 13px ${FONTS.mono}`;
      ctx.fillStyle = idx ? neu(0.17) : "rgba(89,195,255,.32)";
      ctx.fillText(
        lineText,
        x,
        Math.max(m.hudBottom + 4, m.ceilY * 0.25) +
          m.H * s.yRatio * 0.5 +
          idx * 19
      );
    });
  }

  for (const r of SERVER_RACKS) {
    const x = r.x - m.cam * 0.65;
    if (x > m.W || x < -70) continue;
    const h = r.h * m.U;
    const y = m.FY - h;
    ctx.fillStyle = "#0a1118";
    ctx.fillRect(x, y, 52, h);
    ctx.strokeStyle = neu(0.13);
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 0.5, y + 0.5, 51, h - 1);

    for (let u = y + 10, k = 0; u < m.FY - 6; u += 14, k++) {
      ctx.fillStyle = neu(0.1);
      ctx.fillRect(x + 6, u, 30, 6);
      const on = Math.sin(m.time * (1.3 + k * 0.37) + r.seed + k) > 0.25;
      ctx.fillStyle = on
        ? k % 4 === 0
          ? "rgba(255,181,71,.6)"
          : "rgba(89,195,255,.6)"
        : neu(0.12);
      ctx.fillRect(x + 41, u + 1, 4, 4);
    }
  }

  drawCeilingLights(ctx, m, 360, 180);
  drawAmbientDust(ctx, m, dust);
}

export function drawCorridorSign(
  ctx: CanvasRenderingContext2D,
  m: ViewportMetrics,
  profile: ProfileData,
  ui: UiCopy
): void {
  const x = 40 - m.cam;
  const y = m.signY;
  const w = m.signW;
  if (x > m.W || x + w < 0) return;

  const px = x + 22;
  const mw = w - 40;
  const fs = m.small
    ? 26
    : Math.max(30, Math.min(44, Math.round(m.W * 0.03)));
  const h = 22 + 18 + fs * 1.05 + 14 + 22 + 20 + 16 + 20 + 14;

  ctx.strokeStyle = neu(0.18);
  ctx.lineWidth = 1.5;
  strokeLine(ctx, x + 36, m.ceilY - 6, x + 36, y);
  strokeLine(ctx, x + w - 36, m.ceilY - 6, x + w - 36, y);

  roundRectPath(ctx, x, y, w, h, 12);
  ctx.fillStyle = "rgba(12,19,27,.94)";
  ctx.fill();
  ctx.strokeStyle = neu(0.22);
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = COLORS.cyan;
  ctx.fillRect(x, y + 16, 3, h - 32);

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  let ty = y + 22 + 12;

  ctx.font = `500 12px ${FONTS.mono}`;
  ctx.fillStyle = COLORS.cyan;
  ctx.fillText("$ whoami", px, ty);

  ty += 8 + fs;
  fitFont(ctx, profile.name, mw, fs, 700, FONTS.sans, 18);
  ctx.fillStyle = COLORS.ink;
  ctx.fillText(profile.name, px, ty);

  ty += 14 + 16;
  const rolePrefix = `${profile.role} · `;
  const roleBadge = profile.stackBadge;
  const fz = fitFont(
    ctx,
    rolePrefix + roleBadge,
    mw,
    16,
    600,
    FONTS.sans,
    11
  );
  ctx.fillStyle = COLORS.ink;
  ctx.fillText(rolePrefix, px, ty);
  const prefixWidth = ctx.measureText(rolePrefix).width;
  ctx.font = `500 ${fz - 1}px ${FONTS.mono}`;
  ctx.fillStyle = COLORS.cyan;
  ctx.fillText(roleBadge, px + prefixWidth, ty);

  ty += 22;
  fitFont(ctx, profile.signMeta, mw, 13, 400, FONTS.sans, 10);
  ctx.fillStyle = "#9fb0c2";
  ctx.fillText(profile.signMeta, px, ty);

  ty += 26;
  const hint = m.coarse ? ui.game.signHintTouch : ui.game.signHintDesktop;
  fitFont(ctx, hint, mw, 12, 500, FONTS.mono, 9);
  ctx.fillStyle = neu(0.7);
  ctx.fillText(hint, px, ty);
}

export function drawRoomBackground(
  ctx: CanvasRenderingContext2D,
  m: ViewportMetrics,
  room: EngineRoomNode,
  ui: UiCopy,
  dust: AmbientDust[]
): void {
  ctx.fillStyle = COLORS.bgDark;
  ctx.fillRect(0, 0, m.W, m.H);

  ctx.fillStyle = "#0a1017";
  ctx.fillRect(0, m.ceilY, m.W, m.FY - m.ceilY);

  ctx.strokeStyle = neu(0.06);
  ctx.lineWidth = 1;
  const start = Math.floor(m.cam / 160) * 160;
  for (let wx = start; wx < m.cam + m.W + 160; wx += 160) {
    strokeLine(ctx, wx - m.cam, m.ceilY, wx - m.cam, m.FY);
  }
  strokeLine(
    ctx,
    0,
    m.ceilY + (m.FY - m.ceilY) * 0.18,
    m.W,
    m.ceilY + (m.FY - m.ceilY) * 0.18
  );

  ctx.font = `700 ${Math.round(Math.min(140, m.DH * 0.62))}px ${FONTS.mono}`;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "rgba(89,195,255,.035)";
  ctx.fillText(room.path, 40 - m.cam * 0.5, m.FY - 12);

  if (room.id === "deneyim" && room.items.length > 0) {
    const y = m.ceilY + (m.FY - m.ceilY) * 0.42;
    ctx.strokeStyle = "rgba(89,195,255,.3)";
    ctx.lineWidth = 2;
    strokeLine(
      ctx,
      room.items[0].x - m.cam - 120,
      y,
      room.items[room.items.length - 1].x - m.cam + 120,
      y
    );
  }

  if (room.id === "projeler") {
    const featuredItems = room.items.filter((it) => it.featured);
    const lastFeatured = featuredItems[featuredItems.length - 1];
    const nextSide = room.items[featuredItems.length];
    if (lastFeatured && nextSide) {
      const sx = (lastFeatured.x + nextSide.x) / 2 - m.cam;
      ctx.strokeStyle = neu(0.16);
      ctx.setLineDash([3, 6]);
      strokeLine(ctx, sx, m.ceilY + 20, sx, m.FY - 4);
      ctx.setLineDash([]);

      ctx.font = `500 11px ${FONTS.mono}`;
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(255,181,71,.55)";
      ctx.fillText(
        ui.game.featuredDividerLeft,
        sx,
        m.ceilY + (m.FY - m.ceilY) * 0.12
      );
      ctx.fillStyle = neu(0.5);
      ctx.fillText(
        ui.game.sideProjectsDividerRight,
        sx,
        m.ceilY + (m.FY - m.ceilY) * 0.12 + 16
      );
    }
  }

  drawCeilingLights(ctx, m, 300, 150);
  drawAmbientDust(ctx, m, dust);
}

export function drawFloor(
  ctx: CanvasRenderingContext2D,
  m: ViewportMetrics,
  highlight: { x: number; w: number; tag?: string } | null
): void {
  ctx.fillStyle = "#070b10";
  ctx.fillRect(0, m.FY, m.W, m.H - m.FY);
  ctx.fillStyle = "#1a2633";
  ctx.fillRect(0, m.FY - 1, m.W, 5);
  ctx.fillStyle = neu(0.28);
  ctx.fillRect(0, m.FY - 1, m.W, 1);

  ctx.strokeStyle = neu(0.2);
  ctx.lineWidth = 1;
  ctx.beginPath();
  const start = Math.floor(m.cam / 40) * 40;
  for (let wx = start; wx < m.cam + m.W + 40; wx += 40) {
    const x = wx - m.cam;
    ctx.moveTo(x, m.FY + 4);
    ctx.lineTo(x, m.FY + (wx % 400 === 0 ? 14 : 8));
  }
  ctx.stroke();

  if (highlight) {
    const x = highlight.x - m.cam;
    const w = highlight.w;
    ctx.save();
    ctx.shadowColor = COLORS.green;
    ctx.shadowBlur = 18;
    ctx.fillStyle = COLORS.green;
    ctx.fillRect(x - w / 2, m.FY - 1, w, 3);
    ctx.restore();

    ctx.fillStyle = "rgba(62,240,143,.07)";
    ctx.beginPath();
    ctx.ellipse(x, m.FY + 10, w * 0.6, 14, 0, 0, 7);
    ctx.fill();

    if (highlight.tag) {
      const pulse = 0.6 + 0.4 * Math.sin(m.time * 5);
      ctx.font = `500 13px ${FONTS.mono}`;
      const tw = ctx.measureText(highlight.tag).width + 20;
      roundRectPath(ctx, x - tw / 2, m.FY + 18, tw, 28, 7);
      ctx.fillStyle = "#0a1210";
      ctx.fill();
      ctx.strokeStyle = `rgba(62,240,143,${pulse})`;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = COLORS.green;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(highlight.tag, x, m.FY + 32);
    }
  }
}
