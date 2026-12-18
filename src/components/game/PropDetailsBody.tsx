"use client";

import { useEffect, useState } from "react";
import type { RoomPropItem, SocialLinks, UiCopy } from "@/types/portfolio";

interface PropDetailsBodyProps {
  item: RoomPropItem;
  links: SocialLinks;
  ui: UiCopy;
  onOpenContactForm?: () => void;
}

export function PropDetailsBody({
  item,
  links,
  ui,
  onOpenContactForm,
}: PropDetailsBodyProps) {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">(
    "idle"
  );

  useEffect(() => {
    setCopyState("idle");
  }, [item]);

  const handleCopy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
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

  const hasActions =
    Boolean(item.links && item.links.length > 0) ||
    Boolean(item.mailTo) ||
    Boolean(item.copyText) ||
    Boolean(item.isCvPrint);

  return (
    <div className="text-ink-2">
      {(item.featured || item.date) && (
        <div className="mb-2.5 flex flex-wrap gap-1.5">
          {item.featured && (
            <span className="rounded-full border border-accent-amber/45 bg-accent-amber/8 px-2.25 py-0.5 font-mono text-[11px] leading-[1.6] font-semibold whitespace-nowrap text-accent-amber">
              {ui.badges.featured}
            </span>
          )}
          {item.date && (
            <span className="rounded-full border border-accent-cyan/40 bg-accent-cyan/8 px-2.25 py-0.5 font-mono text-[11px] leading-[1.6] font-semibold whitespace-nowrap text-accent-cyan">
              {item.date}
            </span>
          )}
        </div>
      )}

      {item.subtitle && (
        <p className="mb-2.5 font-mono text-[12.5px] leading-[1.5] font-medium text-dim">
          {item.subtitle}
        </p>
      )}

      {item.description && (
        <p className="mb-3 text-[14.5px] leading-[1.62] text-ink-2">
          {item.description}
        </p>
      )}

      {item.list && item.list.length > 0 && (
        <ul className="mb-3 list-disc space-y-1.75 pl-4.5 text-sm leading-[1.55] text-ink-2">
          {item.list.map((entry) => (
            <li key={entry}>{entry}</li>
          ))}
        </ul>
      )}

      {item.tags && item.tags.length > 0 && (
        <div className="mb-3.5 flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-line-strong bg-[#a0b4c8]/[0.07] px-2 py-0.5 font-mono text-[11.5px] font-medium text-ink-2"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {item.note && (
        <p className="mb-3 font-mono text-xs leading-[1.5] text-dim">
          {item.note}
        </p>
      )}

      {item.githubMeta && (
        <p className="mb-3 font-mono text-xs leading-[1.5] text-dim">
          GitHub · {item.githubMeta}
        </p>
      )}

      {hasActions && (
        <div className="flex flex-wrap gap-2">
          {item.isCvPrint && (
            <>
              <a
                href={links.cvPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center rounded-[9px] border border-accent-cyan bg-accent-cyan px-3.5 text-[13px] font-semibold text-[#05121c] transition-colors hover:border-[#a6e1ff] hover:bg-[#a6e1ff]"
              >
                {ui.actions.openCvPdf} ↗
              </a>
              <a
                href={links.cvPdf}
                download
                className="inline-flex min-h-[38px] items-center rounded-[9px] border border-line-strong bg-panel-2 px-3.5 text-[13px] font-semibold text-ink transition-colors hover:border-accent-cyan hover:text-accent-cyan"
              >
                {ui.actions.downloadCv}
              </a>
            </>
          )}

          {item.mailTo && (
            <>
              {onOpenContactForm && (
                <button
                  type="button"
                  onClick={onOpenContactForm}
                  className="inline-flex min-h-[38px] cursor-pointer items-center rounded-[9px] border border-accent-cyan bg-accent-cyan px-3.5 text-[13px] font-semibold text-[#05121c] transition-colors hover:border-[#a6e1ff] hover:bg-[#a6e1ff]"
                >
                  {ui.actions.openContactForm}
                </button>
              )}
              <a
                href={`mailto:${item.mailTo}`}
                className={`inline-flex min-h-[38px] items-center rounded-[9px] border px-3.5 text-[13px] font-semibold transition-colors ${
                  onOpenContactForm
                    ? "border-line-strong bg-panel-2 text-ink hover:border-accent-cyan hover:text-accent-cyan"
                    : "border-accent-cyan bg-accent-cyan text-[#05121c] hover:border-[#a6e1ff] hover:bg-[#a6e1ff]"
                }`}
              >
                {ui.actions.sendEmail}
              </a>
            </>
          )}

          {(item.links || []).map((extLink, idx) => {
            const isPrimary =
              idx === 0 && !item.mailTo && !item.isCvPrint && item.featured;
            return (
              <a
                key={extLink.href}
                href={extLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-[38px] items-center rounded-[9px] border px-3.5 text-[13px] font-semibold transition-colors ${
                  isPrimary
                    ? "border-accent-cyan bg-accent-cyan text-[#05121c] hover:border-[#a6e1ff] hover:bg-[#a6e1ff]"
                    : "border-line-strong bg-panel-2 text-ink hover:border-accent-cyan hover:text-accent-cyan"
                }`}
              >
                {extLink.label} ↗
              </a>
            );
          })}

          {item.copyText && (
            <button
              type="button"
              onClick={() => handleCopy(item.copyText!)}
              className="inline-flex min-h-[38px] cursor-pointer items-center rounded-[9px] border border-line-strong bg-panel-2 px-3.5 text-[13px] font-semibold text-ink transition-colors hover:border-accent-cyan hover:text-accent-cyan"
            >
              {copyLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
