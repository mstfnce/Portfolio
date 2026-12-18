"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ContactForm } from "@/components/shared/ContactForm";
import { CorridorEngine } from "@/engine/CorridorEngine";
import type { EngineHudSnapshot, SceneId } from "@/engine/types";
import type { Locale, PortfolioDataset, RoomId } from "@/types/portfolio";
import { GameHud } from "./GameHud";
import { PropDetailsBody } from "./PropDetailsBody";
import { TopBar } from "./TopBar";

interface GameWindowProps {
  data: PortfolioDataset;
  active: boolean;
  initialRoomId?: RoomId | null;
  onLocaleChange: (locale: Locale) => void;
  onSwitchToClassic: () => void;
}

const INITIAL_SNAPSHOT: EngineHudSnapshot = {
  scene: "hall",
  activeItemIndex: null,
  compact: false,
  coarse: false,
  visitedRoomIds: [],
  seenItemKeys: [],
};

export function GameWindow({
  data,
  active,
  initialRoomId,
  onLocaleChange,
  onSwitchToClassic,
}: GameWindowProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const hudRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const statusRef = useRef<HTMLSpanElement | null>(null);
  const closeSheetBtnRef = useRef<HTMLButtonElement | null>(null);
  const engineRef = useRef<CorridorEngine | null>(null);

  const [snapshot, setSnapshot] = useState<EngineHudSnapshot>(INITIAL_SNAPSHOT);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);

  const openMobileSheet = useCallback(() => {
    setSheetOpen(true);
  }, []);

  const closeMobileSheet = useCallback(() => {
    setSheetOpen(false);
  }, []);

  const handleOpenContactModal = useCallback(() => {
    setSheetOpen(false);
    setContactModalOpen(true);
  }, []);

  const handleCloseContactModal = useCallback(() => {
    setContactModalOpen(false);
  }, []);

  useEffect(() => {
    engineRef.current?.setSheetOpen(sheetOpen || contactModalOpen);
  }, [sheetOpen, contactModalOpen]);

  useEffect(() => {
    if (!contactModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setContactModalOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [contactModalOpen]);

  useEffect(() => {
    if (sheetOpen) {
      closeSheetBtnRef.current?.focus();
    }
  }, [sheetOpen]);

  useEffect(() => {
    if (
      !canvasRef.current ||
      !stageRef.current ||
      !hudRef.current ||
      !cardRef.current
    ) {
      return;
    }

    const engine = new CorridorEngine({
      canvas: canvasRef.current,
      stage: stageRef.current,
      hud: hudRef.current,
      card: cardRef.current,
      statusEl: statusRef.current,
      initialDataset: data,
      onHudChange: (next) => setSnapshot(next),
      onOpenMobileSheet: openMobileSheet,
      onCloseMobileSheet: closeMobileSheet,
    });

    engineRef.current = engine;
    if (initialRoomId) {
      engine.jumpToScene(initialRoomId, true);
    }

    return () => {
      engine.destroy();
      engineRef.current = null;
    };
    // Intentionally initialize engine once; live data updates go through setDataset below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    engineRef.current?.setDataset(data);
  }, [data]);

  useEffect(() => {
    engineRef.current?.setPaused(!active);
  }, [active]);

  useEffect(() => {
    if (active && initialRoomId) {
      engineRef.current?.jumpToScene(initialRoomId, true);
    }
  }, [active, initialRoomId]);

  const currentRoom =
    snapshot.scene === "hall"
      ? undefined
      : data.rooms.find((r) => r.id === snapshot.scene);

  const activeItem =
    currentRoom && snapshot.activeItemIndex !== null
      ? currentRoom.items[snapshot.activeItemIndex]
      : undefined;

  const activeItemPath =
    currentRoom && snapshot.activeItemIndex !== null
      ? `${currentRoom.path}/${String(snapshot.activeItemIndex + 1).padStart(2, "0")}`
      : "";

  const showDesktopCard = Boolean(activeItem && !snapshot.compact);
  const showMobilePill = Boolean(activeItem && snapshot.compact);

  const handleSelectScene = (scene: SceneId) => {
    engineRef.current?.jumpToScene(scene);
  };

  const handleSelectItem = (index: number) => {
    engineRef.current?.walkToItem(index);
  };

  const keysFooterHtml = currentRoom
    ? `${data.ui.game.keysRoomPrefix}<kbd>${Math.min(9, currentRoom.items.length)}</kbd>${data.ui.game.keysRoomSuffix}`
    : data.ui.game.keysHall;

  return (
    <>
      <nav
        aria-label={data.ui.nav.quickAccessAria}
        className="sr-only focus-within:not-sr-only focus-within:fixed focus-within:top-2 focus-within:left-2 focus-within:z-50 focus-within:flex focus-within:flex-wrap focus-within:gap-1.5 focus-within:rounded-lg focus-within:bg-panel focus-within:p-2"
      >
        <button
          type="button"
          onClick={onSwitchToClassic}
          className="rounded-lg border border-line-strong bg-panel-2 px-3 py-1.5 text-xs font-semibold text-ink"
        >
          {data.ui.nav.switchToClassic}
        </button>
        {data.rooms.map((room) => (
          <button
            key={room.id}
            type="button"
            onClick={() => engineRef.current?.jumpToScene(room.id, true)}
            className="rounded-lg border border-line-strong bg-panel-2 px-3 py-1.5 text-xs font-semibold text-ink"
          >
            {room.name}
          </button>
        ))}
      </nav>

      <div className="h-dvh w-full overflow-hidden bg-bg min-[701px]:p-2.5">
        <div className="relative flex h-full min-h-[520px] flex-col overflow-hidden bg-win min-[701px]:rounded-[14px] min-[701px]:border min-[701px]:border-line">
          <TopBar
            profile={data.profile}
            links={data.links}
            locale={data.locale}
            ui={data.ui}
            onLocaleChange={onLocaleChange}
            onSwitchToClassic={onSwitchToClassic}
          />

          <div ref={stageRef} className="relative flex-1 overflow-hidden">
            <canvas
              ref={canvasRef}
              role="img"
              aria-label={data.ui.game.canvasAria}
              className="absolute inset-0 block h-full w-full cursor-pointer touch-none"
            />

            <GameHud
              hudRef={hudRef}
              rooms={data.rooms}
              ui={data.ui}
              snapshot={snapshot}
              onSelectScene={handleSelectScene}
              onSelectItem={handleSelectItem}
            />

            <div
              ref={cardRef}
              data-info-card
              role="region"
              aria-live="polite"
              aria-label={data.ui.game.cardAria}
              className={`absolute top-0 left-0 z-3 w-[min(370px,calc(100%-24px))] overflow-auto overscroll-contain rounded-xl border bg-[#0a1017]/97 px-5 pt-4.5 pb-5 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.75)] transition-opacity duration-200 will-change-transform ${
                activeItem?.featured
                  ? "border-accent-amber/50"
                  : "border-accent-cyan/32"
              } ${
                showDesktopCard
                  ? "visible opacity-100"
                  : "pointer-events-none invisible opacity-0"
              }`}
            >
              {activeItem && (
                <>
                  <p className="mb-1 font-mono text-xs font-medium text-dim">
                    {activeItemPath}
                  </p>
                  <h3 className="mb-2.5 text-[19px] leading-[1.25] font-bold text-ink">
                    {activeItem.title}
                  </h3>
                  <PropDetailsBody
                    item={activeItem}
                    links={data.links}
                    ui={data.ui}
                    onOpenContactForm={handleOpenContactModal}
                  />
                </>
              )}
            </div>

            {showMobilePill && activeItem && (
              <button
                type="button"
                onClick={openMobileSheet}
                className={` bottom-3.5 [@media(pointer:coarse)]:bottom-[86px] absolute left-1/2 z-3 flex h-[46px] max-w-[calc(100%-24px)] -translate-x-1/2 cursor-pointer items-center gap-2.5 rounded-xl border bg-[#0a1017]/96 pr-1.5 pl-3.5 text-sm font-semibold text-ink shadow-[0_10px_30px_-10px_rgba(0,0,0,0.8)] ${
                  activeItem.featured
                    ? "border-accent-amber/55"
                    : "border-accent-cyan/45"
                }`}
              >
                <b className="truncate font-semibold">{activeItem.title}</b>
                <span className="flex-none rounded-lg bg-accent-cyan px-2.5 py-1.75 font-mono text-xs font-semibold text-[#05121c]">
                  {data.ui.actions.detailUp}
                </span>
              </button>
            )}

            <div className="pointer-events-none absolute right-3 bottom-3 left-3 z-2 hidden justify-between [@media(pointer:coarse)]:flex">
              <div className="pointer-events-auto flex gap-2.5">
                <button
                  type="button"
                  aria-label={data.ui.game.touchLeftAria}
                  onPointerDown={(e) => {
                    e.preventDefault();
                    engineRef.current?.setVirtualKey("L", true);
                  }}
                  onPointerUp={() =>
                    engineRef.current?.setVirtualKey("L", false)
                  }
                  onPointerLeave={() =>
                    engineRef.current?.setVirtualKey("L", false)
                  }
                  onPointerCancel={() =>
                    engineRef.current?.setVirtualKey("L", false)
                  }
                  className="h-[58px] w-[58px] touch-none rounded-[14px] border border-line-strong bg-[#0c131b]/92 font-mono text-xl font-bold text-ink select-none active:border-accent-green active:text-accent-green"
                >
                  ◀
                </button>
                <button
                  type="button"
                  aria-label={data.ui.game.touchRightAria}
                  onPointerDown={(e) => {
                    e.preventDefault();
                    engineRef.current?.setVirtualKey("R", true);
                  }}
                  onPointerUp={() =>
                    engineRef.current?.setVirtualKey("R", false)
                  }
                  onPointerLeave={() =>
                    engineRef.current?.setVirtualKey("R", false)
                  }
                  onPointerCancel={() =>
                    engineRef.current?.setVirtualKey("R", false)
                  }
                  className="h-[58px] w-[58px] touch-none rounded-[14px] border border-line-strong bg-[#0c131b]/92 font-mono text-xl font-bold text-ink select-none active:border-accent-green active:text-accent-green"
                >
                  ▶
                </button>
              </div>

              <div className="pointer-events-auto flex gap-2.5">
                <button
                  type="button"
                  aria-label={data.ui.game.touchJumpAria}
                  onPointerDown={(e) => {
                    e.preventDefault();
                    engineRef.current?.triggerJump();
                  }}
                  className="h-[58px] w-[58px] touch-none rounded-[14px] border border-line-strong bg-[#0c131b]/92 font-mono text-xl font-bold text-ink select-none active:border-accent-green active:text-accent-green"
                >
                  ⤒
                </button>
                <button
                  type="button"
                  aria-label={data.ui.game.touchEnterAria}
                  onPointerDown={(e) => {
                    e.preventDefault();
                    engineRef.current?.triggerEnter();
                  }}
                  className="h-[58px] w-[58px] touch-none rounded-[14px] border border-line-strong bg-[#0c131b]/92 font-mono text-xl font-bold text-ink select-none active:border-accent-green active:text-accent-green"
                >
                  ↑
                </button>
              </div>
            </div>
          </div>

          <footer className="hidden flex-wrap justify-between gap-x-4 gap-y-1.5 border-t border-line bg-[#0a1018] px-3.5 py-1.75 font-mono text-xs text-dim min-[701px]:flex">
            <span
              className="flex flex-wrap items-center gap-1.5"
              dangerouslySetInnerHTML={{ __html: keysFooterHtml }}
            />
            <span ref={statusRef} className="flex items-center gap-1.5" />
          </footer>
        </div>
      </div>

      {sheetOpen && activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-sheet-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeMobileSheet();
          }}
          className="fixed inset-0 z-30 flex items-end justify-center bg-[#020508]/62"
        >
          <div className="relative max-h-[84dvh] w-[min(560px,100%)] overflow-auto rounded-t-2xl border border-b-0 border-line-strong bg-[#0b1118] px-5 pt-5.5 pb-7.5">
            <button
              ref={closeSheetBtnRef}
              type="button"
              aria-label={data.ui.actions.close}
              onClick={closeMobileSheet}
              className="absolute top-2.5 right-2.5 h-[42px] w-[42px] cursor-pointer rounded-[10px] border border-line-strong text-base text-ink hover:border-accent-cyan"
            >
              ✕
            </button>
            <p className="mb-1 font-mono text-xs font-medium text-dim">
              {activeItemPath}
            </p>
            <h3
              id="mobile-sheet-title"
              className="mb-2.5 pr-12 text-[19px] leading-[1.25] font-bold text-ink"
            >
              {activeItem.title}
            </h3>
            <PropDetailsBody
              item={activeItem}
              links={data.links}
              ui={data.ui}
              onOpenContactForm={handleOpenContactModal}
            />
          </div>
        </div>
      )}

      {contactModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="game-contact-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleCloseContactModal();
          }}
          className="fixed inset-0 z-40 flex items-center justify-center bg-[#020508]/75 p-4"
        >
          <div className="relative max-h-[90dvh] w-[min(480px,100%)] overflow-auto rounded-2xl border border-accent-cyan/35 bg-[#0b1118] p-6 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.85)]">
            <button
              type="button"
              aria-label={data.ui.actions.close}
              onClick={handleCloseContactModal}
              className="absolute top-3 right-3 h-9 w-9 cursor-pointer rounded-lg border border-line-strong text-sm text-ink hover:border-accent-cyan"
            >
              ✕
            </button>
            <p className="mb-1 font-mono text-xs text-accent-cyan">
              ~/contact/form
            </p>
            <h3
              id="game-contact-modal-title"
              className="mb-1 pr-10 text-xl font-bold text-ink"
            >
              {data.ui.contactForm.title}
            </h3>
            <p className="mb-4 font-mono text-xs text-dim">
              {data.ui.contactForm.subtitle}
            </p>
            <ContactForm ui={data.ui} compact />
          </div>
        </div>
      )}
    </>
  );
}
