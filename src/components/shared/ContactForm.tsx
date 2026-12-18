"use client";

import { type FormEvent, useState } from "react";
import type { UiCopy } from "@/types/portfolio";

interface ContactFormProps {
  ui: UiCopy;
  compact?: boolean;
}

type SubmitState =
  | { status: "idle" }
  | { status: "sending" }
  | { status: "success"; devMode: boolean }
  | { status: "error"; message: string };

export function ContactForm({ ui, compact = false }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: "idle",
  });

  const copy = ui.contactForm;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitState.status === "sending") return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (
      trimmedName.length < 2 ||
      !trimmedEmail.includes("@") ||
      trimmedMessage.length < 10
    ) {
      setSubmitState({
        status: "error",
        message: copy.validationError,
      });
      return;
    }

    setSubmitState({ status: "sending" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          website,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        code?: string;
        mode?: string;
      };

      if (response.ok && payload.ok) {
        setName("");
        setEmail("");
        setMessage("");
        setWebsite("");
        setSubmitState({
          status: "success",
          devMode: payload.mode === "dev",
        });
        return;
      }

      if (response.status === 429 || payload.code === "RATE_LIMIT") {
        setSubmitState({
          status: "error",
          message: copy.rateLimitError,
        });
        return;
      }

      if (response.status === 400 || payload.code === "VALIDATION") {
        setSubmitState({
          status: "error",
          message: copy.validationError,
        });
        return;
      }

      setSubmitState({
        status: "error",
        message: copy.genericError,
      });
    } catch {
      setSubmitState({
        status: "error",
        message: copy.genericError,
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
      {/* Honeypot field hidden from screen readers and real users */}
      <div aria-hidden="true" className="hidden">
        <label>
          Website
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </label>
      </div>

      <div
        className={`grid gap-3 ${
          compact ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"
        }`}
      >
        <div>
          <label
            htmlFor={compact ? "cf-name-modal" : "cf-name"}
            className="mb-1.5 block font-mono text-xs font-medium text-ink-2"
          >
            {copy.nameLabel}
          </label>
          <input
            id={compact ? "cf-name-modal" : "cf-name"}
            type="text"
            required
            maxLength={80}
            placeholder={copy.namePlaceholder}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-10 w-full rounded-[9px] border border-line-strong bg-[#080d13] px-3 text-sm text-ink placeholder:text-dim/65 focus:border-accent-cyan focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor={compact ? "cf-email-modal" : "cf-email"}
            className="mb-1.5 block font-mono text-xs font-medium text-ink-2"
          >
            {copy.emailLabel}
          </label>
          <input
            id={compact ? "cf-email-modal" : "cf-email"}
            type="email"
            required
            maxLength={120}
            placeholder={copy.emailPlaceholder}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-10 w-full rounded-[9px] border border-line-strong bg-[#080d13] px-3 text-sm text-ink placeholder:text-dim/65 focus:border-accent-cyan focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor={compact ? "cf-msg-modal" : "cf-msg"}
          className="mb-1.5 block font-mono text-xs font-medium text-ink-2"
        >
          {copy.messageLabel}
        </label>
        <textarea
          id={compact ? "cf-msg-modal" : "cf-msg"}
          required
          rows={compact ? 4 : 4}
          maxLength={2000}
          placeholder={copy.messagePlaceholder}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full resize-y rounded-[9px] border border-line-strong bg-[#080d13] p-3 text-sm leading-relaxed text-ink placeholder:text-dim/65 focus:border-accent-cyan focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5">
        <button
          type="submit"
          disabled={submitState.status === "sending"}
          className="inline-flex h-10 cursor-pointer items-center justify-center rounded-[10px] border border-accent-cyan bg-accent-cyan px-4.5 text-sm font-semibold text-[#05121c] transition-colors hover:border-[#a6e1ff] hover:bg-[#a6e1ff] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitState.status === "sending"
            ? copy.sendingButton
            : copy.submitButton}
        </button>

        {submitState.status === "success" && (
          <p
            role="status"
            className="font-mono text-xs leading-relaxed text-accent-green"
          >
            ✓ {copy.successMessage}
            {submitState.devMode && (
              <span className="mt-1 block text-[11px] text-dim">
                {copy.devModeNotice}
              </span>
            )}
          </p>
        )}

        {submitState.status === "error" && (
          <p
            role="alert"
            className="font-mono text-xs leading-relaxed text-[#ff7a6b]"
          >
            {submitState.message}
          </p>
        )}
      </div>
    </form>
  );
}
