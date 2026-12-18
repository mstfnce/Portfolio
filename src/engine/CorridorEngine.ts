import type { PortfolioDataset, PropKind } from "@/types/portfolio";
import {
  drawCorridorSign,
  drawFloor,
  drawHallBackground,
  drawRoomBackground,
} from "./background";
import { drawDeveloperCharacter, drawSpeechBubble } from "./character";
import {
  COLORS,
  FONTS,
  PROP_BASE_WIDTHS,
  clamp,
  createCodeSnippets,
  resolveCanvasFonts,
} from "./constants";
import {
  drawCardConnector,
  drawCorridorDoor,
  drawPropItem,
  drawRoomExit,
} from "./props";
import type {
  AmbientDust,
  CardConnectorRect,
  DoorAnimation,
  EngineHudSnapshot,
  EngineRoomNode,
  Particle,
  PlayerState,
  SceneId,
  SceneTransition,
  ViewportMetrics,
  WalkTarget,
} from "./types";

const VISITED_STORAGE_KEY = "koridor2-visited";
const SEEN_STORAGE_KEY = "koridor2-seen";

export interface CorridorEngineOptions {
  canvas: HTMLCanvasElement;
  stage: HTMLElement;
  hud: HTMLElement;
  card: HTMLElement;
  statusEl: HTMLElement | null;
  initialDataset: PortfolioDataset;
  onHudChange: (snapshot: EngineHudSnapshot) => void;
  onOpenMobileSheet: () => void;
  onCloseMobileSheet: () => void;
}

export class CorridorEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private stage: HTMLElement;
  private hud: HTMLElement;
  private card: HTMLElement;
  private statusEl: HTMLElement | null;

  private dataset: PortfolioDataset;
  private rooms: EngineRoomNode[] = [];
  private snippets = createCodeSnippets();

  private onHudChange: (snapshot: EngineHudSnapshot) => void;
  private onOpenMobileSheet: () => void;
  private onCloseMobileSheet: () => void;

  private metrics: ViewportMetrics = {
    W: 0,
    H: 0,
    FY: 0,
    DW: 120,
    DH: 200,
    U: 1,
    S: 1,
    small: false,
    coarse: false,
    compact: false,
    ceilY: 0,
    hudBottom: 60,
    signW: 400,
    signY: 0,
    hallW: 2000,
    cam: 0,
    time: 0,
    reducedMotion: false,
  };

  private player: PlayerState = {
    x: 300,
    y: 0,
    vy: 0,
    phase: 0,
    face: 1,
    alpha: 1,
    walkBlend: 0,
    moved: false,
    landTimer: 0,
    stepCount: 0,
    holdTimer: 0,
  };

  private keys = { L: false, R: false, run: false };
  private target: WalkTarget | null = null;
  private doorAnim: DoorAnimation | null = null;
  private scene: SceneId = "hall";
  private transition: SceneTransition | null = null;
  private fade = 0;
  private lastTimestamp = 0;
  private lastStatusUpdate = 0;
  private lastDoorIndex = 0;
  private activeItemIndex: number | null = null;

  private cardNaturalHeight = 0;
  private cardSide: 1 | -1 = 1;
  private cardRect: CardConnectorRect | null = null;
  private sheetOpen = false;
  private paused = false;
  private destroyed = false;
  private rafId = 0;

  private vignette: CanvasGradient | null = null;
  private particles: Particle[] = [];
  private ambientDust: AmbientDust[] = [];

  private visited = new Set<string>();
  private seen = new Set<string>();

  private stageObserver: ResizeObserver;
  private hudObserver: ResizeObserver;

  constructor(options: CorridorEngineOptions) {
    this.canvas = options.canvas;
    const context = this.canvas.getContext("2d");
    if (!context) {
      throw new Error("2D canvas context unavailable");
    }
    this.ctx = context;
    this.stage = options.stage;
    this.hud = options.hud;
    this.card = options.card;
    this.statusEl = options.statusEl;
    this.dataset = options.initialDataset;
    this.onHudChange = options.onHudChange;
    this.onOpenMobileSheet = options.onOpenMobileSheet;
    this.onCloseMobileSheet = options.onCloseMobileSheet;

    this.metrics.reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Text widths are measured in resize(), so measure again once fonts load.
    void resolveCanvasFonts(document.documentElement).then(() => {
      if (!this.destroyed) this.resize();
    });

    this.loadProgress();
    this.syncRoomsFromDataset();

    this.stageObserver = new ResizeObserver(() => this.resize());
    this.hudObserver = new ResizeObserver(() => {
      if (this.metrics.W > 0) this.measureHud();
    });

    this.stageObserver.observe(this.stage);
    this.hudObserver.observe(this.hud);

    this.bindEvents();
    this.resize();
    this.player.x = Math.min(
      40 + this.metrics.signW * 0.78,
      this.metrics.W * 0.34 || 300
    );
    this.player.alpha = 1;
    this.metrics.cam = 0;
    this.emitSnapshot();

    this.lastTimestamp = performance.now();
    this.rafId = requestAnimationFrame(this.frame);
  }

  private loadProgress(): void {
    try {
      const savedVisited = JSON.parse(
        localStorage.getItem(VISITED_STORAGE_KEY) || "[]"
      );
      const savedSeen = JSON.parse(
        localStorage.getItem(SEEN_STORAGE_KEY) || "[]"
      );
      if (Array.isArray(savedVisited)) {
        this.visited = new Set(savedVisited);
      }
      if (Array.isArray(savedSeen)) {
        this.seen = new Set(savedSeen);
      }
    } catch {
      // Ignore storage errors
    }
  }

  private saveProgress(): void {
    try {
      localStorage.setItem(
        VISITED_STORAGE_KEY,
        JSON.stringify([...this.visited])
      );
      localStorage.setItem(SEEN_STORAGE_KEY, JSON.stringify([...this.seen]));
    } catch {
      // Ignore storage errors
    }
  }

  private syncRoomsFromDataset(): void {
    const prevById = new Map(this.rooms.map((r) => [r.id, r]));
    this.rooms = this.dataset.rooms.map((room) => {
      const prev = prevById.get(room.id);
      return {
        ...room,
        x: prev?.x ?? 0,
        open: prev?.open ?? 0,
        exitX: prev?.exitX ?? 90,
        worldWidth: prev?.worldWidth ?? 1200,
        items: room.items.map((it, idx) => ({
          ...it,
          x: prev?.items[idx]?.x ?? 0,
          renderedTop: prev?.items[idx]?.renderedTop ?? null,
        })),
      };
    });
  }

  public setDataset(nextDataset: PortfolioDataset): void {
    this.dataset = nextDataset;
    this.syncRoomsFromDataset();
    if (this.metrics.W > 0) {
      this.layout();
    }
    this.emitSnapshot();
    requestAnimationFrame(() => this.refreshCardMeasurement());
  }

  public setPaused(paused: boolean): void {
    this.paused = paused;
    if (paused) {
      this.keys.L = false;
      this.keys.R = false;
      this.keys.run = false;
    } else {
      requestAnimationFrame(() => this.resize());
    }
  }

  public setSheetOpen(open: boolean): void {
    this.sheetOpen = open;
    if (open) {
      this.keys.L = false;
      this.keys.R = false;
      this.target = null;
    }
  }

  public refreshCardMeasurement(): void {
    if (this.activeItemIndex === null || this.scene === "hall") return;
    this.card.style.maxHeight = "none";
    this.cardNaturalHeight = this.card.offsetHeight;
    this.card.style.maxHeight = "";
    this.card.scrollTop = 0;
    if (!this.metrics.compact) {
      this.placeCard();
    }
  }

  private propWidth(kind: PropKind): number {
    return (PROP_BASE_WIDTHS[kind] || 100) * this.metrics.U;
  }

  private currentRoom(): EngineRoomNode | undefined {
    return this.rooms.find((r) => r.id === this.scene);
  }

  private worldWidth(): number {
    if (this.scene === "hall") return this.metrics.hallW;
    return this.currentRoom()?.worldWidth ?? this.metrics.hallW;
  }

  private measureHud(): void {
    const stageRect = this.stage.getBoundingClientRect();
    const hudRect = this.hud.getBoundingClientRect();
    this.metrics.hudBottom = Math.round(hudRect.bottom - stageRect.top);
    this.metrics.ceilY = Math.round(
      Math.min(
        this.metrics.FY - this.metrics.DH - 36,
        Math.max(
          this.metrics.hudBottom + 8,
          this.metrics.FY - this.metrics.DH - 140
        )
      )
    );
    this.metrics.signY = this.metrics.ceilY + 18;
  }

  public resize(): void {
    const rect = this.stage.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = rect.width;
    const H = rect.height;
    if (!W || !H) return;

    this.metrics.W = W;
    this.metrics.H = H;
    this.canvas.width = Math.round(W * dpr);
    this.canvas.height = Math.round(H * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const small = W < 700;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const compact = small || coarse;
    const prevCompact = this.metrics.compact;
    const prevCoarse = this.metrics.coarse;

    this.metrics.small = small;
    this.metrics.coarse = coarse;
    this.metrics.compact = compact;

    const DH = clamp(H * 0.36, 140, 250);
    const U = DH / 200;
    const S = clamp(U * 1.12, 0.82, 1.5);
    const DW = Math.round(DH * 0.6);
    const FY = Math.round(H * (coarse ? 0.64 : 0.82));

    this.metrics.DH = DH;
    this.metrics.U = U;
    this.metrics.S = S;
    this.metrics.DW = DW;
    this.metrics.FY = FY;

    this.measureHud();
    this.layout();
    this.initAmbientDust();

    const vg = this.ctx.createRadialGradient(
      W / 2,
      H * 0.55,
      Math.min(W, H) * 0.35,
      W / 2,
      H * 0.55,
      Math.max(W, H) * 0.78
    );
    vg.addColorStop(0, "rgba(0,0,0,0)");
    vg.addColorStop(1, "rgba(0,0,0,.5)");
    this.vignette = vg;

    this.player.x = clamp(this.player.x, 30, this.worldWidth() - 30);

    if (prevCompact !== compact || prevCoarse !== coarse) {
      this.emitSnapshot();
    }
    if (this.activeItemIndex !== null && this.scene !== "hall") {
      this.refreshCardMeasurement();
    }
  }

  private layout(): void {
    const { W, small, DW } = this.metrics;
    const signW = small ? Math.min(W - 28, 380) : clamp(W * 0.36, 330, 470);
    this.metrics.signW = signW;

    const x0 = 40 + signW + (small ? 60 : 110);
    const gap = small ? 80 : 140;

    this.rooms.forEach((door, i) => {
      door.x = x0 + i * (DW + gap);
      door.open = door.open || 0;
      door.exitX = small ? 70 : 90;
      let x = 0;
      door.items.forEach((item, j) => {
        const wCur = this.propWidth(item.kind);
        if (j === 0) {
          x = door.exitX + (small ? 160 : 220) + wCur / 2;
        } else {
          const wPrev = this.propWidth(door.items[j - 1].kind);
          x = x + (wPrev + wCur) / 2 + (small ? 95 : 135);
        }
        item.x = x;
      });
      door.worldWidth = x + (small ? 150 : 240);
    });

    const lastRoom = this.rooms[this.rooms.length - 1];
    const hallW = lastRoom
      ? lastRoom.x + DW + (small ? 120 : 240)
      : 2000;
    this.metrics.hallW = hallW;

    const span = Math.max(400, (hallW - W) * 0.35 + W - 380);
    const step = Math.max(
      small ? 340 : 420,
      span / Math.max(1, this.snippets.length - 1)
    );
    this.snippets.forEach((s, i) => {
      s.x = 60 + i * step;
    });
  }

  private initAmbientDust(): void {
    const ww = this.worldWidth();
    const count = this.metrics.reducedMotion
      ? 0
      : Math.min(
          90,
          Math.round((ww / Math.max(this.metrics.W, 1)) * 26)
        );
    this.ambientDust = Array.from({ length: count }, () => ({
      x: Math.random() * ww,
      y:
        this.metrics.ceilY +
        Math.random() * (this.metrics.FY - this.metrics.ceilY),
      size: 1 + Math.random() * 1.6,
      speed: 5 + Math.random() * 10,
      alpha: 0.08 + Math.random() * 0.2,
      offset: Math.random() * 6,
    }));
  }

  private emitSnapshot(): void {
    this.onHudChange({
      scene: this.scene,
      activeItemIndex: this.activeItemIndex,
      compact: this.metrics.compact,
      coarse: this.metrics.coarse,
      visitedRoomIds: [...this.visited],
      seenItemKeys: [...this.seen],
    });
  }

  private nearDoor(): EngineRoomNode | null {
    if (this.scene !== "hall" || this.doorAnim || this.transition) return null;
    return (
      this.rooms.find(
        (d) =>
          this.player.x > d.x - 6 &&
          this.player.x < d.x + this.metrics.DW + 6 &&
          this.player.y < 4
      ) ?? null
    );
  }

  private nearItemIndex(): number | null {
    if (this.scene === "hall" || this.transition) return null;
    const room = this.currentRoom();
    if (!room) return null;
    let best: number | null = null;
    let bestDist = 1e9;
    room.items.forEach((it, idx) => {
      const dist = Math.abs(this.player.x - it.x);
      if (
        dist < bestDist &&
        dist < Math.max(64, this.propWidth(it.kind) / 2 + 28)
      ) {
        bestDist = dist;
        best = idx;
      }
    });
    return best;
  }

  private nearExit(): boolean {
    if (this.scene === "hall" || this.transition) return false;
    const room = this.currentRoom();
    if (!room) return false;
    return Math.abs(this.player.x - room.exitX) < 44;
  }

  private burstParticles(x: number, y: number, count: number, speed: number): void {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const v = speed * (0.3 + Math.random());
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * v,
        vy: Math.sin(angle) * v - speed * 0.4,
        life: 0,
        maxLife: 0.5 + Math.random() * 0.5,
        size: 1.5 + Math.random() * 2,
        color: COLORS.green,
      });
    }
  }

  public jumpToScene(to: SceneId, immediate = false): void {
    if (this.scene === to) return;
    if (immediate) {
      this.transition = null;
      this.fade = 0;
      this.applyScene(to, true);
      return;
    }
    if (this.transition) return;
    this.player.moved = true;
    this.target = null;
    this.keys.L = false;
    this.keys.R = false;
    this.onCloseMobileSheet();
    this.transition = { to, timer: 0, phase: "out" };
  }

  private applyScene(to: SceneId, quietHash = false): void {
    const prev = this.scene;
    this.scene = to;
    this.doorAnim = null;
    this.target = null;
    this.activeItemIndex = null;
    this.cardRect = null;
    this.particles.length = 0;
    this.onCloseMobileSheet();

    if (to === "hall") {
      const door =
        this.rooms.find((r) => r.id === prev) ||
        this.rooms[this.lastDoorIndex] ||
        this.rooms[0];
      if (door) {
        this.lastDoorIndex = Math.max(0, this.rooms.indexOf(door));
        this.rooms.forEach((r) => {
          r.open = 0;
        });
        door.open = 1;
        this.player.x = door.x + this.metrics.DW / 2;
        this.player.alpha = 0;
        this.player.face = 1;
        this.doorAnim = { door, timer: 0, closing: true };
      }
      if (!quietHash) {
        try {
          if (window.location.hash) {
            window.history.replaceState(
              null,
              "",
              window.location.pathname + window.location.search
            );
          }
        } catch {
          // Ignore history errors
        }
      }
    } else {
      const room = this.currentRoom();
      if (room) {
        this.lastDoorIndex = Math.max(0, this.rooms.indexOf(room));
        this.player.x = room.exitX + 70;
        this.player.face = 1;
        this.player.alpha = 1;
        this.visited.add(to);
        this.saveProgress();
        if (!quietHash && window.location.hash !== `#${to}`) {
          window.location.hash = to;
        }
      }
    }

    this.emitSnapshot();
    requestAnimationFrame(() => {
      this.measureHud();
      this.initAmbientDust();
    });

    const ww = this.worldWidth();
    const W = this.metrics.W;
    this.metrics.cam = clamp(
      this.player.x - W * 0.42,
      Math.min(0, (ww - W) / 2),
      Math.max(0, ww - W)
    );
  }

  public walkToItem(index: number): void {
    if (this.scene === "hall" || this.transition || this.doorAnim) return;
    const room = this.currentRoom();
    const item = room?.items[index];
    if (!item) return;
    this.player.moved = true;
    this.target = { x: item.x, onArrive: null };
  }

  public triggerJump(): void {
    if (this.player.y === 0 && !this.doorAnim && !this.transition) {
      this.player.moved = true;
      this.player.vy = 560;
    }
  }

  public triggerEnter(): void {
    if (this.transition || this.sheetOpen) return;
    this.player.moved = true;
    if (this.scene === "hall") {
      const door = this.nearDoor();
      if (door && !this.doorAnim) {
        this.target = null;
        this.keys.L = false;
        this.keys.R = false;
        this.doorAnim = { door, timer: 0 };
      }
    } else if (this.nearExit()) {
      this.jumpToScene("hall");
    } else if (this.metrics.compact && this.activeItemIndex !== null) {
      this.onOpenMobileSheet();
    }
  }

  public setVirtualKey(key: "L" | "R", pressed: boolean): void {
    if (pressed) {
      this.player.moved = true;
      this.target = null;
    }
    this.keys[key] = pressed;
  }

  private setActiveItem(nextIndex: number | null): void {
    this.activeItemIndex = nextIndex;
    if (nextIndex === null) {
      this.cardRect = null;
      this.emitSnapshot();
      return;
    }

    const room = this.currentRoom();
    const item = room?.items[nextIndex];
    if (!room || !item) return;

    this.cardSide = this.player.x <= item.x ? 1 : -1;
    const seenKey = `${room.id}:${nextIndex}`;
    if (!this.seen.has(seenKey)) {
      this.seen.add(seenKey);
      this.saveProgress();
      if (!this.metrics.reducedMotion) {
        this.burstParticles(
          item.x,
          this.metrics.FY - this.metrics.DH * 0.6,
          14,
          90
        );
      }
    }

    this.emitSnapshot();
    requestAnimationFrame(() => this.refreshCardMeasurement());
  }

  private placeCard(): void {
    if (
      this.activeItemIndex === null ||
      this.metrics.compact ||
      this.scene === "hall"
    ) {
      this.cardRect = null;
      return;
    }
    const room = this.currentRoom();
    const item = room?.items[this.activeItemIndex];
    if (!item || item.renderedTop == null) {
      this.cardRect = null;
      return;
    }

    const { W, FY, hudBottom, cam } = this.metrics;
    const x = item.x - cam;
    const top = item.renderedTop;
    const hw = this.propWidth(item.kind) / 2;
    const cw = this.card.offsetWidth || 350;
    const minY = hudBottom + 10;
    const gap = 30;

    let left: number;
    let cardTop: number;
    let mode: "above" | "side";
    let maxHeightCss = "";

    if (this.cardNaturalHeight > 0 && this.cardNaturalHeight <= top - gap - minY) {
      mode = "above";
      cardTop = top - gap - this.cardNaturalHeight;
      left = clamp(x - cw / 2, 12, W - cw - 12);
    } else {
      mode = "side";
      const maxAvail = Math.max(160, FY - minY - 12);
      maxHeightCss = `${maxAvail}px`;
      const effectiveH = Math.min(
        this.cardNaturalHeight || this.card.offsetHeight || 220,
        maxAvail
      );
      cardTop = clamp(top - 8, minY, Math.max(minY, FY - effectiveH - 8));
      const rightX = x + hw + 26;
      const leftX = x - hw - 26 - cw;
      left =
        this.cardSide > 0
          ? rightX + cw <= W - 12
            ? rightX
            : leftX
          : leftX >= 12
            ? leftX
            : rightX;
      left = clamp(left, 12, W - cw - 12);
    }

    if (this.card.style.maxHeight !== maxHeightCss) {
      this.card.style.maxHeight = maxHeightCss;
    }
    this.card.style.transform = `translate(${Math.round(left)}px, ${Math.round(cardTop)}px)`;

    this.cardRect = {
      left,
      top: cardTop,
      width: cw,
      height: this.card.offsetHeight,
      itemScreenX: x,
      itemTop: top,
      itemHalfWidth: hw,
      mode,
    };
  }

  private update(dt: number): void {
    this.metrics.time += dt;
    const ww = this.worldWidth();

    for (const p of this.ambientDust) {
      p.y -= p.speed * dt;
      p.x += Math.sin(this.metrics.time * 0.6 + p.offset) * dt * 5;
      if (p.y < this.metrics.ceilY) {
        p.y = this.metrics.FY - 2;
        p.x = Math.random() * ww;
      }
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 60 * dt;
      if (p.life > p.maxLife) {
        this.particles.splice(i, 1);
      }
    }

    if (this.player.landTimer > 0) {
      this.player.landTimer = Math.max(0, this.player.landTimer - dt);
    }

    let moving = false;

    if (this.transition) {
      this.transition.timer += dt;
      if (this.transition.phase === "out") {
        this.fade = Math.min(1, this.transition.timer / 0.3);
        if (this.transition.timer >= 0.3) {
          this.applyScene(this.transition.to);
          this.transition.phase = "in";
          this.transition.timer = 0;
        }
      } else {
        this.fade = Math.max(0, 1 - this.transition.timer / 0.36);
        if (this.transition.timer >= 0.36) {
          this.transition = null;
          this.fade = 0;
        }
      }
    }

    if (this.doorAnim) {
      this.doorAnim.timer += dt;
      const d = this.doorAnim.door;
      const cx = d.x + this.metrics.DW / 2;
      if (!this.doorAnim.closing) {
        d.open = Math.min(1, this.doorAnim.timer / 0.35);
        this.player.x += (cx - this.player.x) * Math.min(1, dt * 10);
        this.player.alpha = 1 - clamp((this.doorAnim.timer - 0.3) / 0.3, 0, 1);
        if (this.doorAnim.timer > 0.1 && !this.doorAnim.bursted) {
          this.doorAnim.bursted = true;
          this.burstParticles(
            cx,
            this.metrics.FY - this.metrics.DH * 0.5,
            this.metrics.reducedMotion ? 0 : 24,
            120
          );
        }
        if (this.doorAnim.timer > 0.55 && !this.transition) {
          this.jumpToScene(d.id);
        }
      } else {
        this.player.x = cx;
        this.player.alpha = Math.min(1, this.doorAnim.timer / 0.3);
        d.open = Math.max(0, 1 - this.doorAnim.timer / 0.4);
        if (this.doorAnim.timer > 0.45) {
          d.open = 0;
          this.doorAnim = null;
        }
      }
    } else if (!this.transition && !this.sheetOpen) {
      let dir = (this.keys.R ? 1 : 0) - (this.keys.L ? 1 : 0);
      let speed = 260;

      if (dir !== 0) {
        this.target = null;
        this.player.holdTimer += dt;
        if (this.keys.run || this.player.holdTimer > 0.6) {
          speed = 520;
        }
      } else {
        this.player.holdTimer = 0;
      }

      if (this.target !== null) {
        const dx = this.target.x - this.player.x;
        if (Math.abs(dx) < 4) {
          this.player.x = this.target.x;
          const cb = this.target.onArrive;
          this.target = null;
          if (cb) cb();
        } else {
          dir = Math.sign(dx);
          if (Math.abs(dx) > 180) speed = 580;
        }
      }

      if (dir !== 0) {
        let step = dir * speed * dt;
        if (
          this.target &&
          Math.abs(this.target.x - this.player.x) < Math.abs(step)
        ) {
          step = this.target.x - this.player.x;
        }
        this.player.x += step;
        this.player.face = dir > 0 ? 1 : -1;
        this.player.phase += dt * 10.5 * Math.pow(speed / 260, 0.55);
        this.player.moved = true;
        moving = true;

        const stepNum = Math.floor(this.player.phase / Math.PI);
        if (stepNum !== this.player.stepCount && this.player.y === 0) {
          this.player.stepCount = stepNum;
          if (!this.metrics.reducedMotion) {
            for (let k = 0; k < 3; k++) {
              this.particles.push({
                x: this.player.x - dir * 6,
                y: this.metrics.FY - 2,
                vx: -dir * (10 + Math.random() * 25),
                vy: -10 - Math.random() * 20,
                life: 0,
                maxLife: 0.35 + Math.random() * 0.25,
                size: 1.5,
                color: "rgba(205,220,235,.7)",
              });
            }
          }
        }
      }

      this.player.x = clamp(this.player.x, 30, ww - 30);
    }

    const targetBlend = moving && this.player.y === 0 ? 1 : 0;
    this.player.walkBlend +=
      (targetBlend - this.player.walkBlend) * Math.min(1, dt * 10);

    if (this.player.y > 0 || this.player.vy !== 0) {
      this.player.vy -= 1500 * dt;
      this.player.y += this.player.vy * dt;
      if (this.player.y <= 0) {
        this.player.y = 0;
        this.player.vy = 0;
        this.player.landTimer = 0.18;
        if (!this.metrics.reducedMotion) {
          for (let k = 0; k < 6; k++) {
            this.particles.push({
              x: this.player.x + (k - 2.5) * 4,
              y: this.metrics.FY - 2,
              vx: (k - 2.5) * 14,
              vy: -15 - Math.random() * 15,
              life: 0,
              maxLife: 0.4,
              size: 1.6,
              color: "rgba(205,220,235,.7)",
            });
          }
        }
      }
    }

    const W = this.metrics.W;
    const targetCam =
      ww < W
        ? (ww - W) / 2
        : clamp(
            this.player.x - W * 0.42 + this.player.face * W * 0.06,
            0,
            ww - W
          );
    this.metrics.cam +=
      (targetCam - this.metrics.cam) *
      Math.min(1, dt * (this.metrics.reducedMotion ? 60 : 4.5));

    const nearest = this.nearItemIndex();
    if (nearest !== this.activeItemIndex) {
      this.setActiveItem(nearest);
    }
  }

  private frame = (now: number): void => {
    if (this.destroyed) return;
    const dt = Math.min(0.05, (now - this.lastTimestamp) / 1000);
    this.lastTimestamp = now;

    if (!this.paused && this.metrics.W > 0) {
      this.update(dt);
      const { ctx, metrics: m } = this;
      const { ui, profile } = this.dataset;

      if (this.scene === "hall") {
        const activeDoor = this.doorAnim ? this.doorAnim.door : this.nearDoor();
        drawHallBackground(ctx, m, this.snippets, this.ambientDust);
        drawCorridorSign(ctx, m, profile, ui);
        this.rooms.forEach((d, idx) =>
          drawCorridorDoor(
            ctx,
            m,
            d,
            idx,
            activeDoor === d,
            this.visited.has(d.id)
          )
        );
        drawFloor(
          ctx,
          m,
          activeDoor
            ? {
                x: activeDoor.x + m.DW / 2,
                w: m.DW + 80,
                tag: m.coarse
                  ? ui.game.enterPromptTouch
                  : ui.game.enterPromptDesktop,
              }
            : null
        );
        drawDeveloperCharacter(ctx, m, this.player);

        if (!this.doorAnim && !this.transition) {
          if (activeDoor) {
            drawSpeechBubble(
              ctx,
              m,
              this.player,
              `${m.coarse ? "↑ → " : "↑ / Enter → "}${activeDoor.name}`
            );
          } else if (!this.player.moved) {
            drawSpeechBubble(
              ctx,
              m,
              this.player,
              m.coarse ? ui.game.greetingTouch : ui.game.greetingDesktop
            );
          }
        }
      } else {
        const room = this.currentRoom();
        if (room) {
          const nearIdx = this.nearItemIndex();
          const atExit = this.nearExit();
          drawRoomBackground(ctx, m, room, ui, this.ambientDust);
          drawRoomExit(ctx, m, room, atExit, ui.game.corridorExitLabel);
          room.items.forEach((it, idx) =>
            drawPropItem(
              ctx,
              m,
              it,
              idx,
              nearIdx === idx,
              this.seen.has(`${room.id}:${idx}`),
              profile.initials
            )
          );
          this.placeCard();
          drawCardConnector(ctx, this.cardRect);
          drawFloor(
            ctx,
            m,
            atExit
              ? {
                  x: room.exitX,
                  w: 110,
                  tag: m.coarse
                    ? ui.game.returnCorridorTouch
                    : ui.game.returnCorridorDesktop,
                }
              : nearIdx !== null
                ? { x: room.items[nearIdx].x, w: 130 }
                : null
          );
          drawDeveloperCharacter(ctx, m, this.player);

          if (atExit && !this.transition) {
            drawSpeechBubble(
              ctx,
              m,
              this.player,
              m.coarse
                ? ui.game.returnBubbleTouch
                : ui.game.returnBubbleDesktop
            );
          }
        }
      }

      for (const p of this.particles) {
        ctx.globalAlpha = Math.max(0, 1 - p.life / p.maxLife) * 0.8;
        ctx.fillStyle = p.color;
        ctx.fillRect(
          p.x - m.cam - p.size / 2,
          p.y - p.size / 2,
          p.size,
          p.size
        );
      }
      ctx.globalAlpha = 1;

      if (this.vignette) {
        ctx.fillStyle = this.vignette;
        ctx.fillRect(0, 0, m.W, m.H);
      }

      if (this.fade > 0) {
        ctx.fillStyle = `rgba(4,6,9,${this.fade})`;
        ctx.fillRect(0, 0, m.W, m.H);
        if (this.transition && this.fade > 0.4) {
          const targetRoom = this.rooms.find(
            (r) => r.id === this.transition?.to
          );
          const homePath =
            this.dataset.locale === "tr" ? "~/koridor" : "~/corridor";
          const txt = `$ cd ${targetRoom ? targetRoom.path : homePath}`;
          const typedCount = Math.floor(
            (this.transition.phase === "out"
              ? this.transition.timer / 0.3
              : 1) * txt.length
          );
          ctx.globalAlpha = this.fade;
          ctx.font = `500 16px ${FONTS.mono}`;
          ctx.fillStyle = COLORS.cyan;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(
            txt.slice(0, Math.max(2, typedCount)) +
              (Math.sin(m.time * 12) > 0 ? "_" : " "),
            m.W / 2,
            m.H / 2
          );
          ctx.globalAlpha = 1;
        }
      }

      if (this.statusEl && now - this.lastStatusUpdate > 300) {
        this.lastStatusUpdate = now;
        const homePath =
          this.dataset.locale === "tr" ? "~/koridor" : "~/corridor";
        const curPath =
          this.scene === "hall"
            ? homePath
            : (this.currentRoom()?.path ?? homePath);
        this.statusEl.textContent = `${curPath} · ${Math.round(this.player.x / 40)}m / ${Math.round(this.worldWidth() / 40)}m`;
      }
    }

    this.rafId = requestAnimationFrame(this.frame);
  };

  private handleKeyDown = (e: KeyboardEvent): void => {
    if (this.paused) return;
    const key = e.key;
    const targetEl = e.target as HTMLElement | null;
    const tag = targetEl?.tagName ?? "";
    const isInteractive =
      tag === "BUTTON" || tag === "A" || tag === "INPUT" || tag === "TEXTAREA";

    if (this.sheetOpen) {
      if (key === "Escape") {
        e.preventDefault();
        this.onCloseMobileSheet();
      }
      return;
    }

    if (key === "Escape") {
      if (this.scene !== "hall") {
        e.preventDefault();
        this.jumpToScene("hall");
      }
      return;
    }

    if (key === "Shift") {
      this.keys.run = true;
      return;
    }

    if (key === "ArrowLeft" || key === "a" || key === "A") {
      this.keys.L = true;
      e.preventDefault();
    } else if (key === "ArrowRight" || key === "d" || key === "D") {
      this.keys.R = true;
      e.preventDefault();
    } else if (
      key === "ArrowUp" ||
      key === "w" ||
      key === "W" ||
      (key === "Enter" && !isInteractive)
    ) {
      e.preventDefault();
      this.triggerEnter();
    } else if (key === " " && !isInteractive) {
      e.preventDefault();
      this.triggerJump();
    } else if (
      /^[1-9]$/.test(key) &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey
    ) {
      const idx = Number(key) - 1;
      if (this.transition || this.doorAnim) return;
      this.player.moved = true;
      if (this.scene === "hall") {
        const door = this.rooms[idx];
        if (door) this.jumpToScene(door.id);
      } else {
        this.walkToItem(idx);
      }
    }
  };

  private handleKeyUp = (e: KeyboardEvent): void => {
    const key = e.key;
    if (key === "ArrowLeft" || key === "a" || key === "A") this.keys.L = false;
    if (key === "ArrowRight" || key === "d" || key === "D") this.keys.R = false;
    if (key === "Shift") this.keys.run = false;
  };

  private handleBlur = (): void => {
    this.keys.L = false;
    this.keys.R = false;
    this.keys.run = false;
  };

  private handleWheel = (e: WheelEvent): void => {
    if (this.paused || this.transition || this.doorAnim || this.sheetOpen) {
      return;
    }
    const targetNode = e.target as HTMLElement | null;
    if (
      targetNode?.closest("[data-info-card]") &&
      this.card.scrollHeight > this.card.clientHeight
    ) {
      return;
    }
    e.preventDefault();
    const rawDelta =
      Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    const mult =
      e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? this.metrics.W : 1;
    const delta = rawDelta * mult;
    const base =
      this.target && !this.target.onArrive ? this.target.x : this.player.x;
    this.player.moved = true;
    this.target = {
      x: clamp(base + delta * 1.4, 30, this.worldWidth() - 30),
      onArrive: null,
    };
  };

  private handlePointerDown = (e: PointerEvent): void => {
    if (this.paused || this.doorAnim || this.transition) return;
    const rect = this.canvas.getBoundingClientRect();
    const wx = e.clientX - rect.left + this.metrics.cam;
    const y = e.clientY - rect.top;
    this.player.moved = true;

    if (this.scene === "hall") {
      const door = this.rooms.find(
        (d) =>
          wx > d.x - 12 &&
          wx < d.x + this.metrics.DW + 12 &&
          y > this.metrics.FY - this.metrics.DH - 44 &&
          y < this.metrics.FY + 50
      );
      if (door) {
        if (this.nearDoor() === door) {
          this.doorAnim = { door, timer: 0 };
        } else {
          this.target = {
            x: door.x + this.metrics.DW / 2,
            onArrive: () => {
              this.doorAnim = { door, timer: 0 };
            },
          };
        }
        return;
      }
    } else {
      const room = this.currentRoom();
      if (room) {
        if (
          Math.abs(wx - room.exitX) < 45 * this.metrics.U + 10 &&
          y > this.metrics.FY - this.metrics.DH &&
          y < this.metrics.FY + 40
        ) {
          this.target = {
            x: room.exitX,
            onArrive: () => this.jumpToScene("hall"),
          };
          return;
        }
        const hitIdx = room.items.findIndex(
          (it) =>
            Math.abs(wx - it.x) < this.propWidth(it.kind) / 2 + 14 &&
            y < this.metrics.FY + 40
        );
        if (hitIdx >= 0) {
          if (this.metrics.compact && this.activeItemIndex === hitIdx) {
            this.onOpenMobileSheet();
          } else {
            this.target = {
              x: room.items[hitIdx].x,
              onArrive: this.metrics.compact
                ? () => {
                    if (this.activeItemIndex === hitIdx) {
                      this.onOpenMobileSheet();
                    }
                  }
                : null,
            };
          }
          return;
        }
      }
    }

    if (y < this.metrics.FY + 40) {
      this.target = {
        x: clamp(wx, 30, this.worldWidth() - 30),
        onArrive: null,
      };
    }
  };

  private bindEvents(): void {
    window.addEventListener("keydown", this.handleKeyDown);
    window.addEventListener("keyup", this.handleKeyUp);
    window.addEventListener("blur", this.handleBlur);
    this.stage.addEventListener("wheel", this.handleWheel, { passive: false });
    this.canvas.addEventListener("pointerdown", this.handlePointerDown);
  }

  public destroy(): void {
    this.destroyed = true;
    cancelAnimationFrame(this.rafId);
    this.stageObserver.disconnect();
    this.hudObserver.disconnect();
    window.removeEventListener("keydown", this.handleKeyDown);
    window.removeEventListener("keyup", this.handleKeyUp);
    window.removeEventListener("blur", this.handleBlur);
    this.stage.removeEventListener("wheel", this.handleWheel);
    this.canvas.removeEventListener("pointerdown", this.handlePointerDown);
  }
}
