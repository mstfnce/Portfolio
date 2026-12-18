"use client";

import type { RefObject } from "react";
import type { EngineHudSnapshot, SceneId } from "@/engine/types";
import type { RoomDefinition, UiCopy } from "@/types/portfolio";

interface GameHudProps {
  hudRef: RefObject<HTMLDivElement | null>;
  rooms: RoomDefinition[];
  ui: UiCopy;
  snapshot: EngineHudSnapshot;
  onSelectScene: (scene: SceneId) => void;
  onSelectItem: (index: number) => void;
}

export function GameHud({
  hudRef,
  rooms,
  ui,
  snapshot,
  onSelectScene,
  onSelectItem,
}: GameHudProps) {
  const visitedSet = new Set(snapshot.visitedRoomIds);
  const seenSet = new Set(snapshot.seenItemKeys);
  const currentRoom =
    snapshot.scene === "hall"
      ? undefined
      : rooms.find((r) => r.id === snapshot.scene);

  const inspectedInRoom = currentRoom
    ? currentRoom.items.filter((_, idx) =>
        seenSet.has(`${currentRoom.id}:${idx}`)
      ).length
    : 0;

  return (
    <div
      ref={hudRef}
      className="pointer-events-none absolute top-3 right-2.5 left-2.5 z-2 flex flex-col items-start gap-1.5 min-[701px]:right-3 min-[701px]:left-3 min-[701px]:flex-row min-[701px]:gap-3"
    >
      <div className="w-full max-w-[980px] flex-1">
        <nav
          aria-label={ui.nav.roomsAria}
          className="pointer-events-auto mb-2 flex w-max max-w-full flex-nowrap gap-0.75 overflow-x-auto rounded-[10px] border border-line bg-[#0c131b]/92 p-0.75 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <button
            type="button"
            onClick={() => onSelectScene("hall")}
            aria-current={snapshot.scene === "hall" ? "page" : undefined}
            className={`inline-flex h-7 flex-none cursor-pointer items-center gap-1.5 rounded-[7px] border px-2.5 font-mono text-xs font-medium whitespace-nowrap transition-colors ${
              snapshot.scene === "hall"
                ? "border-accent-cyan/50 bg-accent-cyan/10 text-ink"
                : "border-transparent text-dim hover:bg-[#a0b4c8]/8 hover:text-ink"
            }`}
          >
            <i
              className={`not-italic ${
                snapshot.scene === "hall"
                  ? "text-accent-cyan"
                  : "text-dim opacity-80"
              }`}
            >
              ⌂
            </i>
            {ui.nav.corridorHome}
          </button>

          {rooms.map((room, idx) => {
            const isCurrent = snapshot.scene === room.id;
            const isVisited = visitedSet.has(room.id);
            return (
              <button
                key={room.id}
                type="button"
                onClick={() => onSelectScene(room.id)}
                aria-current={isCurrent ? "page" : undefined}
                className={`inline-flex h-7 flex-none cursor-pointer items-center gap-1.5 rounded-[7px] border px-2.5 font-mono text-xs font-medium whitespace-nowrap transition-colors ${
                  isCurrent
                    ? "border-accent-cyan/50 bg-accent-cyan/10 text-ink"
                    : "border-transparent text-dim hover:bg-[#a0b4c8]/8 hover:text-ink"
                }`}
              >
                <i
                  className={`not-italic ${
                    isCurrent ? "text-accent-cyan" : "text-dim opacity-80"
                  }`}
                >
                  {idx + 1}
                </i>
                {room.name}
                {isVisited && (
                  <span className="text-[11px] text-accent-green">✓</span>
                )}
              </button>
            );
          })}
        </nav>

        {currentRoom && (
          <>
            <h2 className="my-0.5 text-lg leading-[1.15] font-bold text-ink min-[701px]:text-[22px]">
              {currentRoom.name}
            </h2>
            <p className="mb-2 hidden max-w-[62ch] text-[13.5px] leading-[1.45] text-dim min-[701px]:block">
              {currentRoom.intro}
            </p>
            <div className="pointer-events-auto -mr-2.5 mt-1.5 flex flex-nowrap gap-1.5 overflow-x-auto pr-2.5 [scrollbar-width:none] min-[701px]:mr-0 min-[701px]:flex-wrap min-[701px]:pr-0 [&::-webkit-scrollbar]:hidden">
              {currentRoom.items.map((item, idx) => {
                const isActive = snapshot.activeItemIndex === idx;
                const isSeen = seenSet.has(`${currentRoom.id}:${idx}`);
                return (
                  <button
                    key={`${currentRoom.id}-${idx}`}
                    type="button"
                    onClick={() => onSelectItem(idx)}
                    className={`inline-flex h-[30px] max-w-[170px] flex-none cursor-pointer items-center gap-1.75 rounded-lg border bg-[#0c131b]/92 px-2.5 font-mono text-xs font-medium whitespace-nowrap transition-colors min-[701px]:max-w-[200px] ${
                      isActive
                        ? "border-accent-green text-ink"
                        : "border-line-strong text-ink-2 hover:border-accent-cyan hover:text-ink"
                    }`}
                  >
                    <i
                      className={`not-italic ${
                        item.featured ? "text-accent-amber" : "text-dim"
                      }`}
                    >
                      {item.featured ? "★" : String(idx + 1)}
                    </i>
                    <span className="truncate">{item.title}</span>
                    {isSeen && (
                      <span className="text-accent-green">✓</span>
                    )}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>

      <div
        aria-live="polite"
        className="pointer-events-auto hidden flex-none rounded-lg border border-line bg-[#0c131b]/92 px-3 py-1.5 font-mono text-xs font-medium whitespace-nowrap text-ink-2 min-[701px]:block"
      >
        {currentRoom ? (
          <>
            <b className="font-semibold text-ink">
              {inspectedInRoom}/{currentRoom.items.length}
            </b>{" "}
            {ui.game.inspectedSuffix}
            {inspectedInRoom === currentRoom.items.length && (
              <span className="ml-1 text-accent-green">✓</span>
            )}
          </>
        ) : (
          <>
            {ui.game.explorationPrefix} ·{" "}
            <b className="font-semibold text-ink">
              {visitedSet.size}/{rooms.length}
            </b>{" "}
            {ui.game.roomsSuffix}
            {visitedSet.size >= rooms.length && (
              <span className="ml-1 text-accent-green">✓</span>
            )}
          </>
        )}
      </div>
    </div>
  );
}
