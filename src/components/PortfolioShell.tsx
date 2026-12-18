"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { GithubRepoSummary } from "@/app/api/github/route";
import { ClassicView } from "@/components/classic/ClassicView";
import { GameWindow } from "@/components/game/GameWindow";
import { getPortfolioData } from "@/data/portfolio";
import type { Locale, PortfolioDataset, RoomId } from "@/types/portfolio";

const LOCALE_STORAGE_KEY = "portfolio-locale";
const CLASSIC_HASHES = new Set(["klasik", "normal-gorunum", "classic"]);
const ROOM_IDS = new Set<RoomId>([
  "hakkimda",
  "projeler",
  "deneyim",
  "iletisim",
  "cv",
]);

function formatRepoDate(iso: string, locale: Locale): string {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString(
      locale === "tr" ? "tr-TR" : "en-US",
      {
        month: "short",
        year: "numeric",
      }
    );
  } catch {
    return iso.slice(0, 10);
  }
}

function enrichDatasetWithGithub(
  base: PortfolioDataset,
  repos: Record<string, GithubRepoSummary> | null
): PortfolioDataset {
  if (!repos || Object.keys(repos).length === 0) return base;

  const updatedPrefix = base.locale === "tr" ? "son güncelleme" : "updated";
  const demoLabel = base.ui.badges.liveDemo;

  const enrichLinksAndMeta = <
    T extends {
      repo?: string;
      githubMeta?: string;
      links?: { label: string; href: string }[];
    },
  >(
    entry: T
  ): T => {
    if (!entry.repo) return entry;
    const match = repos[entry.repo.toLowerCase()];
    if (!match) return entry;

    const starPart = match.stars > 0 ? `★ ${match.stars} · ` : "";
    const datePart = match.pushedAt
      ? `${updatedPrefix} ${formatRepoDate(match.pushedAt, base.locale)}`
      : "";
    const githubMeta = `${starPart}${datePart}`.trim() || undefined;

    const nextLinks = [...(entry.links || [])];
    if (
      match.homepage &&
      !nextLinks.some(
        (l) => l.label === demoLabel || l.href === match.homepage
      )
    ) {
      nextLinks.push({ label: demoLabel, href: match.homepage });
    }

    return {
      ...entry,
      githubMeta,
      links: nextLinks,
    };
  };

  return {
    ...base,
    projects: base.projects.map((p) => enrichLinksAndMeta(p)),
    rooms: base.rooms.map((room) =>
      room.id === "projeler"
        ? {
            ...room,
            items: room.items.map((item) => enrichLinksAndMeta(item)),
          }
        : room
    ),
  };
}

export function PortfolioShell() {
  const [locale, setLocale] = useState<Locale>("tr");
  const [viewMode, setViewMode] = useState<"game" | "classic">("game");
  const [hashRoom, setHashRoom] = useState<RoomId | null>(null);
  const [githubRepos, setGithubRepos] = useState<Record<
    string,
    GithubRepoSummary
  > | null>(null);

  const syncFromHash = useCallback(() => {
    const rawHash = decodeURIComponent(window.location.hash.slice(1));
    if (CLASSIC_HASHES.has(rawHash)) {
      setViewMode("classic");
      return;
    }
    setViewMode("game");
    if (ROOM_IDS.has(rawHash as RoomId)) {
      setHashRoom(rawHash as RoomId);
    } else {
      setHashRoom(null);
    }
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCALE_STORAGE_KEY);
      if (saved === "tr" || saved === "en") {
        setLocale(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // Ignore storage access errors
    }

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [syncFromHash]);

  useEffect(() => {
    let active = true;
    fetch("/api/github")
      .then((res) => (res.ok ? res.json() : null))
      .then((payload: { repos?: Record<string, GithubRepoSummary> } | null) => {
        if (active && payload?.repos) {
          setGithubRepos(payload.repos);
        }
      })
      .catch(() => {
        // Silent fallback to static project metadata
      });

    return () => {
      active = false;
    };
  }, []);

  const handleLocaleChange = (nextLocale: Locale) => {
    setLocale(nextLocale);
    document.documentElement.lang = nextLocale;
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    } catch {
      // Ignore storage write errors
    }
  };

  const handleSwitchToClassic = () => {
    setViewMode("classic");
    if (window.location.hash !== "#klasik") {
      window.location.hash = "klasik";
    }
    window.scrollTo(0, 0);
  };

  const handleSwitchToGame = () => {
    setViewMode("game");
    setHashRoom(null);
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
  };

  const data = useMemo(
    () => enrichDatasetWithGithub(getPortfolioData(locale), githubRepos),
    [locale, githubRepos]
  );

  return (
    <>
      <div className={viewMode === "game" ? "block" : "hidden"}>
        <GameWindow
          data={data}
          active={viewMode === "game"}
          initialRoomId={hashRoom}
          onLocaleChange={handleLocaleChange}
          onSwitchToClassic={handleSwitchToClassic}
        />
      </div>

      <div className={viewMode === "classic" ? "block" : "hidden"}>
        <ClassicView
          data={data}
          onLocaleChange={handleLocaleChange}
          onSwitchToGame={handleSwitchToGame}
        />
      </div>
    </>
  );
}
