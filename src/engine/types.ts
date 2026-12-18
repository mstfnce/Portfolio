import type {
  RoomDefinition,
  RoomId,
  RoomPropItem,
} from "@/types/portfolio";

export type SceneId = "hall" | RoomId;

export interface EngineItemNode extends RoomPropItem {
  x: number;
  renderedTop: number | null;
}

export interface EngineRoomNode extends Omit<RoomDefinition, "items"> {
  x: number;
  open: number;
  exitX: number;
  worldWidth: number;
  items: EngineItemNode[];
}

export interface PlayerState {
  x: number;
  y: number;
  vy: number;
  phase: number;
  face: 1 | -1;
  alpha: number;
  walkBlend: number;
  moved: boolean;
  landTimer: number;
  stepCount: number;
  holdTimer: number;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

export interface AmbientDust {
  x: number;
  y: number;
  size: number;
  speed: number;
  alpha: number;
  offset: number;
}

export interface DoorAnimation {
  door: EngineRoomNode;
  timer: number;
  closing?: boolean;
  bursted?: boolean;
}

export interface SceneTransition {
  to: SceneId;
  timer: number;
  phase: "out" | "in";
}

export interface WalkTarget {
  x: number;
  onArrive: (() => void) | null;
}

export interface CardConnectorRect {
  left: number;
  top: number;
  width: number;
  height: number;
  itemScreenX: number;
  itemTop: number;
  itemHalfWidth: number;
  mode: "above" | "side";
}

export interface ViewportMetrics {
  W: number;
  H: number;
  FY: number;
  DW: number;
  DH: number;
  U: number;
  S: number;
  small: boolean;
  coarse: boolean;
  compact: boolean;
  ceilY: number;
  hudBottom: number;
  signW: number;
  signY: number;
  hallW: number;
  cam: number;
  time: number;
  reducedMotion: boolean;
}

export interface EngineHudSnapshot {
  scene: SceneId;
  activeItemIndex: number | null;
  compact: boolean;
  coarse: boolean;
  visitedRoomIds: string[];
  seenItemKeys: string[];
}
