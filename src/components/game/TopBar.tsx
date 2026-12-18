"use client";

import type {
  Locale,
  ProfileData,
  SocialLinks,
  UiCopy,
} from "@/types/portfolio";

interface TopBarProps {
  profile: ProfileData;
  links: SocialLinks;
  locale: Locale;
  ui: UiCopy;
  onLocaleChange: (locale: Locale) => void;
  onSwitchToClassic: () => void;
}

export function TopBar({
  profile,
  links,
  locale,
  ui,
  onLocaleChange,
  onSwitchToClassic,
}: TopBarProps) {
  return (
    <header className="flex items-center gap-2 border-b border-line bg-[#0a1018] px-2.5 py-2 min-[701px]:gap-4 min-[701px]:px-3.5 min-[701px]:py-2.5">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <span
          aria-hidden="true"
          className="hidden h-10 w-10 flex-none place-items-center rounded-[10px] bg-linear-to-br from-accent-cyan to-[#a6e1ff] text-[15px] font-bold text-[#05121c] min-[701px]:grid"
        >
          {profile.initials}
        </span>
        <div className="min-w-0">
          <h1 className="m-0 text-[15px] leading-[1.15] font-bold tracking-[-0.01em] whitespace-nowrap text-ink min-[701px]:text-lg">
            {profile.name}
          </h1>
          <p className="mt-0.5 truncate text-[11.5px] leading-[1.3] font-medium text-ink-2 min-[701px]:text-[13px]">
            {profile.role} ·{" "}
            <b className="font-mono text-[12.5px] font-medium text-accent-cyan">
              {profile.stackBadge}
            </b>
            <span className="hidden min-[701px]:inline">
              {" "}
              · {profile.location}
            </span>
          </p>
        </div>
      </div>

      <nav
        aria-label={ui.nav.linksAria}
        className="flex flex-none items-center gap-1.25 min-[701px]:gap-2"
      >
        <div
          role="group"
          aria-label="Dil seçimi / Language switch"
          className="inline-flex h-9 items-center rounded-[9px] border border-line-strong bg-panel p-0.5 font-mono text-[11.5px] min-[701px]:h-[38px]"
        >
          {(["tr", "en"] as const).map((lang) => {
            const active = locale === lang;
            return (
              <button
                key={lang}
                type="button"
                onClick={() => onLocaleChange(lang)}
                aria-pressed={active}
                className={`cursor-pointer rounded-md px-2 py-1 font-semibold uppercase transition-colors ${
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
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
          title="GitHub"
          className="inline-flex h-9 items-center gap-1.75 rounded-[9px] border border-line-strong bg-panel px-2.5 text-[13px] font-semibold whitespace-nowrap text-ink transition-colors hover:border-accent-cyan hover:text-accent-cyan min-[701px]:h-[38px] min-[1061px]:px-3"
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className="h-4 w-4 flex-none"
          >
            <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.34-1.28-1.7-1.28-1.7-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
          </svg>
          <span className="hidden min-[1061px]:inline">GitHub</span>
        </a>

        <a
          href={links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          title="LinkedIn"
          className="inline-flex h-9 items-center gap-1.75 rounded-[9px] border border-line-strong bg-panel px-2.5 text-[13px] font-semibold whitespace-nowrap text-ink transition-colors hover:border-accent-cyan hover:text-accent-cyan min-[701px]:h-[38px] min-[1061px]:px-3"
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className="h-4 w-4 flex-none"
          >
            <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
          </svg>
          <span className="hidden min-[1061px]:inline">LinkedIn</span>
        </a>

        <a
          href={`mailto:${links.email}`}
          title={ui.nav.emailTitle}
          className="inline-flex h-9 items-center gap-1.75 rounded-[9px] border border-line-strong bg-panel px-2.5 text-[13px] font-semibold whitespace-nowrap text-ink transition-colors hover:border-accent-cyan hover:text-accent-cyan min-[701px]:h-[38px] min-[1061px]:px-3"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="h-4 w-4 flex-none"
          >
            <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
            <path d="m3 6 9 7 9-7" />
          </svg>
          <span className="hidden min-[1061px]:inline">
            {ui.nav.emailButton}
          </span>
        </a>

        <a
          href={links.cvPdf}
          target="_blank"
          rel="noopener noreferrer"
          title={ui.nav.cvTitle}
          className="inline-flex h-9 items-center gap-1.75 rounded-[9px] border border-accent-cyan bg-accent-cyan px-2.25 text-[13px] font-semibold whitespace-nowrap text-[#05121c] transition-colors hover:border-[#a6e1ff] hover:bg-[#a6e1ff] min-[701px]:h-[38px] min-[701px]:px-3"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="h-4 w-4 flex-none"
          >
            <path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5" />
            <path d="M4 17v2.5A1.5 1.5 0 0 0 5.5 21h13a1.5 1.5 0 0 0 1.5-1.5V17" />
          </svg>
          <span className="hidden min-[701px]:inline">
            {ui.nav.cvButtonLong}
          </span>
          <span className="min-[701px]:hidden">{ui.nav.cvButtonShort}</span>
        </a>

        <button
          type="button"
          onClick={onSwitchToClassic}
          title={ui.nav.switchToClassicTitle}
          className="inline-flex h-9 cursor-pointer items-center gap-1.75 rounded-[9px] border border-line-strong bg-panel px-2.25 text-[13px] font-semibold whitespace-nowrap text-ink transition-colors hover:border-accent-cyan hover:text-accent-cyan min-[701px]:h-[38px] min-[701px]:px-3"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
            className="h-4 w-4 flex-none"
          >
            <path d="M4 6h16M4 12h16M4 18h10" />
          </svg>
          <span className="hidden min-[701px]:inline">
            {ui.nav.switchToClassic}
          </span>
          <span className="min-[701px]:hidden">
            {ui.nav.switchToClassicShort}
          </span>
        </button>
      </nav>
    </header>
  );
}
