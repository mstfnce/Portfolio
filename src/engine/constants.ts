import type { PropKind } from "@/types/portfolio";

export const COLORS = {
  green: "#3ef08f",
  cyan: "#59c3ff",
  amber: "#ffb547",
  ink: "#e8eef4",
  panelFill: "#0c131b",
  panelFillActive: "#0e1c19",
  bgDark: "#06090d",
} as const;

const MONO_FALLBACK = "ui-monospace, Consolas, monospace";
const SANS_FALLBACK = "system-ui, -apple-system, sans-serif";

/**
 * Canvas `ctx.font` does not understand CSS `var()`: a font string that
 * contains one is invalid and silently ignored (the canvas stays at its
 * default 10px sans-serif). `resolveCanvasFonts()` replaces these fallbacks
 * with the real font-family names that next/font puts in the CSS variables.
 */
export const FONTS = {
  mono: MONO_FALLBACK,
  sans: SANS_FALLBACK,
};

export function resolveCanvasFonts(root: HTMLElement): Promise<void> {
  const style = getComputedStyle(root);
  const mono = style.getPropertyValue("--font-jetbrains-mono").trim();
  const sans = style.getPropertyValue("--font-space-grotesk").trim();
  if (mono) FONTS.mono = `${mono}, ${MONO_FALLBACK}`;
  if (sans) FONTS.sans = `${sans}, ${SANS_FALLBACK}`;

  // Make sure the font files are loaded before the canvas relies on them.
  const loads = [
    `500 16px ${FONTS.mono}`,
    `700 16px ${FONTS.mono}`,
    `500 16px ${FONTS.sans}`,
    `700 16px ${FONTS.sans}`,
  ].map((font) => document.fonts.load(font).catch(() => []));
  return Promise.all(loads).then(() => undefined);
}

export const neu = (alpha: number): string => `rgba(160,180,200,${alpha})`;

export const PROP_BASE_WIDTHS: Record<PropKind, number> = {
  id: 100,
  rack: 76,
  boxes: 130,
  monitor: 140,
  showcase: 160,
  arcade: 84,
  frame: 150,
  mailbox: 80,
  terminal: 90,
  board: 140,
  doc: 92,
  printer: 150,
};

export interface CodeSnippetBg {
  yRatio: number;
  lines: string[];
  x: number;
}

export function createCodeSnippets(): CodeSnippetBg[] {
  return [
    {
      yRatio: 0.1,
      lines: [
        "namespace Store.Api;",
        "",
        "var app = builder.Build();",
        "app.MapControllers();",
        "app.Run();",
      ],
      x: 0,
    },
    {
      yRatio: 0.05,
      lines: [
        "services:",
        "  api:",
        "    build: ./src/Api",
        "  db:",
        "    image: mssql/server:2022",
      ],
      x: 0,
    },
    {
      yRatio: 0.12,
      lines: [
        "public class OrderService(",
        "    AppDbContext db) : IOrderService",
        "{ ... }",
      ],
      x: 0,
    },
    {
      yRatio: 0.04,
      lines: [
        "$ dotnet ef database update",
        "Applying migration",
        "  20261102_AddOrders. Done.",
      ],
      x: 0,
    },
    {
      yRatio: 0.11,
      lines: ['app.MapGet("/health",', "    () => Results.Ok());"],
      x: 0,
    },
  ];
}

export interface ServerRackBg {
  x: number;
  h: number;
  seed: number;
}

export const SERVER_RACKS: ServerRackBg[] = Array.from(
  { length: 22 },
  (_, i) => ({
    x: 20 + i * 175 + (i % 3) * 30,
    h: 90 + ((i * 37) % 70),
    seed: i * 1.7,
  })
);

export interface CityTowerBg {
  x: number;
  w: number;
  h: number;
  seed: number;
}

export const CITY_TOWERS: CityTowerBg[] = (() => {
  const list: CityTowerBg[] = [];
  let x = -200;
  let s = 7;
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  while (x < 3600) {
    const w = 40 + rnd() * 70;
    const h = 0.25 + rnd() * 0.5;
    list.push({ x, w, h, seed: rnd() * 100 });
    x += w + 6 + rnd() * 30;
  }
  return list;
})();

export function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function strokeLine(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number
): void {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function fitFont(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  initialSize: number,
  weight: number | string,
  family: string,
  minSize = 10
): number {
  let size = initialSize;
  do {
    ctx.font = `${weight} ${size}px ${family}`;
    if (ctx.measureText(text).width <= maxWidth) break;
    size--;
  } while (size > minSize);
  return size;
}
