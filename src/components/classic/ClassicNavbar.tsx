"use client";

import type { Locale, SocialLinks, UiCopy } from "@/types/portfolio";

interface ClassicNavbarProps {
  name: string;
  locale: Locale;
  links: SocialLinks;
  ui: UiCopy;
  onLocaleChange: (locale: Locale) => void;
  onSwitchToGame?: () => void;
}

const NAV_JUMPS = [
  { id: "p-deneyim", key: "experience" as const },
  { id: "p-projeler", key: "projects" as const },
  { id: "p-beceri", key: "skills" as const },
  { id: "p-egitim", key: "education" as const },
  { id: "p-iletisim", key: "contact" as const },
];

export function ClassicNavbar({
  name,
  locale,
  links,
  ui,
  onLocaleChange,
  onSwitchToGame,
}: ClassicNavbarProps) {
  const handleJump = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (!el) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    el.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <nav
      aria-label="Sayfa menüsü"
      className="sticky top-0 z-20 border-b border-line bg-[#06090d]/88 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-[1080px] items-center gap-1.5 px-5 py-2.5">
        <span className="mr-auto text-[15px] font-bold tracking-tight text-ink">
          {name}
        </span>

        <div className="hidden items-center gap-1 min-[860px]:flex">
          {NAV_JUMPS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleJump(item.id)}
              className="cursor-pointer rounded-lg px-2.5 py-1.5 text-sm font-medium text-ink-2 transition-colors hover:bg-panel hover:text-ink"
            >
              {ui.nav[item.key]}
            </button>
          ))}
        </div>

        <div
          role="group"
          aria-label="Dil seçimi / Language switch"
          className="ml-1 inline-flex h-9 items-center rounded-lg border border-line-strong bg-panel p-0.5 font-mono text-xs"
        >
          {(["tr", "en"] as const).map((lang) => {
            const active = locale === lang;
            return (
              <button
                key={lang}
                type="button"
                onClick={() => onLocaleChange(lang)}
                aria-pressed={active}
                className={`cursor-pointer rounded-md px-2.5 py-1 font-semibold uppercase transition-colors ${
                  active
                    ? "bg-accent-cyan/15 text-accent-cyan"
                    : "text-dim hover:text-ink"
                }`}
              >
                {lang}
              </button>
            );
          })}
        </div>

        <a
          href={links.cvPdf}
          target="_blank"
          rel="noopener noreferrer"
          title={ui.nav.cvTitle}
          className="ml-1 inline-flex h-9 items-center gap-1.5 rounded-lg border border-line-strong bg-panel px-3 text-[13.5px] font-semibold text-ink whitespace-nowrap transition-colors hover:border-accent-cyan hover:text-accent-cyan"
        >
          <span className="hidden sm:inline">{ui.nav.cvButtonLong}</span>
          <span className="sm:hidden">{ui.nav.cvButtonShort}</span>
          <span aria-hidden="true">↗</span>
        </a>

        {onSwitchToGame && (
          <button
            type="button"
            onClick={onSwitchToGame}
            className="ml-1 inline-flex h-9 cursor-pointer items-center rounded-lg border border-accent-cyan bg-accent-cyan px-3 text-[13.5px] font-semibold text-[#05121c] whitespace-nowrap transition-colors hover:border-[#a6e1ff] hover:bg-[#a6e1ff]"
          >
            {ui.nav.switchToGame}
          </button>
        )}
      </div>
    </nav>
  );
}
