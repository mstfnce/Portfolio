"use client";

import { useState } from "react";
import { ContactForm } from "@/components/shared/ContactForm";
import type { SocialLinks, UiCopy } from "@/types/portfolio";

interface ContactSectionProps {
  name: string;
  links: SocialLinks;
  ui: UiCopy;
  onSwitchToGame?: () => void;
}

export function ContactSection({
  name,
  links,
  ui,
  onSwitchToGame,
}: ContactSectionProps) {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">(
    "idle"
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    } finally {
      window.setTimeout(() => setCopyState("idle"), 1600);
    }
  };

  const copyLabel =
    copyState === "copied"
      ? ui.actions.copied
      : copyState === "failed"
        ? ui.actions.copyFailed
        : ui.actions.copyAddress;

  return (
    <>
      <section
        id="p-iletisim"
        className="mt-15 scroll-mt-14 rounded-[18px] border border-accent-cyan/30 bg-panel bg-[linear-gradient(135deg,rgba(89,195,255,0.08),transparent_60%)] p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 items-start gap-8 min-[880px]:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <div>
            <h2 className="mb-2 text-[clamp(24px,3.4vw,32px)] leading-[1.2] font-bold text-ink">
              {ui.sections.contactHeading}
            </h2>
            <p className="mb-5.5 text-base text-ink-2">
              {ui.sections.contactSubtext}
            </p>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={`mailto:${links.email}`}
                className="inline-flex h-11 items-center gap-1.5 rounded-[10px] border border-accent-cyan bg-accent-cyan px-4.5 text-[14.5px] font-semibold whitespace-nowrap text-[#05121c] transition-colors hover:border-[#a6e1ff] hover:bg-[#a6e1ff]"
              >
                {links.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-[10px] border border-line-strong bg-panel px-4.5 text-[14.5px] font-semibold whitespace-nowrap text-ink transition-colors hover:border-accent-cyan hover:text-accent-cyan"
              >
                {copyLabel}
              </button>
              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-1.5 rounded-[10px] border border-line-strong bg-panel px-4.5 text-[14.5px] font-semibold whitespace-nowrap text-ink transition-colors hover:border-accent-cyan hover:text-accent-cyan"
              >
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-1.5 rounded-[10px] border border-line-strong bg-panel px-4.5 text-[14.5px] font-semibold whitespace-nowrap text-ink transition-colors hover:border-accent-cyan hover:text-accent-cyan"
              >
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-[#0a1017]/85 p-5 sm:p-6">
            <h3 className="mb-1 text-base font-bold text-ink">
              {ui.contactForm.title}
            </h3>
            <p className="mb-4 font-mono text-xs text-dim">
              {ui.contactForm.subtitle}
            </p>
            <ContactForm ui={ui} />
          </div>
        </div>
      </section>

      <footer className="mt-9 flex flex-wrap justify-between gap-2.5 font-mono text-[13px] text-dim">
        <span>© 2026 {name}</span>
        {onSwitchToGame && (
          <span>
            {ui.sections.footerGamifiedPrefix}{" "}
            <button
              type="button"
              onClick={onSwitchToGame}
              className="cursor-pointer text-accent-cyan underline transition-colors hover:text-[#a6e1ff]"
            >
              {ui.nav.switchToGame.toLowerCase()}
            </button>
          </span>
        )}
      </footer>
    </>
  );
}
