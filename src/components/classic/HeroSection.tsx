import type { ProfileData, SocialLinks, UiCopy } from "@/types/portfolio";

interface HeroSectionProps {
  profile: ProfileData;
  links: SocialLinks;
  ui: UiCopy;
}

export function HeroSection({ profile, links, ui }: HeroSectionProps) {
  return (
    <header className="grid grid-cols-1 items-start gap-x-12 gap-y-6 border-b border-line pt-16 pb-13 min-[901px]:grid-cols-[minmax(0,1fr)_300px]">
      <div>
        <p className="mb-3 font-mono text-[13px] font-medium text-accent-cyan">
          $ whoami
        </p>
        <h1 className="m-0 text-[clamp(42px,7.4vw,72px)] leading-none font-bold tracking-[-0.03em] text-ink">
          {profile.name}
        </h1>
        <p className="mt-4 mb-1.5 text-[clamp(19px,2.5vw,25px)] leading-[1.35] font-semibold text-ink">
          {profile.role} ·{" "}
          <span className="font-mono text-[0.78em] font-medium whitespace-nowrap text-accent-cyan">
            {profile.stackBadge}
          </span>
        </p>
        <p className="mb-5.5 text-[15.5px] text-dim">{profile.headlineMeta}</p>
        <p className="mb-7 max-w-[66ch] text-[17.5px] leading-[1.72] text-ink-2">
          {profile.summary}
        </p>

        <div className="flex flex-wrap gap-2.5">
          <a
            href={`mailto:${links.email}`}
            className="inline-flex h-11 items-center gap-1.5 rounded-[10px] border border-accent-cyan bg-accent-cyan px-4.5 text-[14.5px] font-semibold whitespace-nowrap text-[#05121c] transition-colors hover:border-[#a6e1ff] hover:bg-[#a6e1ff]"
          >
            {ui.actions.sendEmail}
          </a>
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-1.5 rounded-[10px] border border-line-strong bg-panel px-4.5 text-[14.5px] font-semibold whitespace-nowrap text-ink transition-colors hover:border-accent-cyan hover:text-accent-cyan"
          >
            GitHub <span aria-hidden="true">↗</span>
          </a>
          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-1.5 rounded-[10px] border border-line-strong bg-panel px-4.5 text-[14.5px] font-semibold whitespace-nowrap text-ink transition-colors hover:border-accent-cyan hover:text-accent-cyan"
          >
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
          <a
            href={links.cvPdf}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-1.5 rounded-[10px] border border-line-strong bg-panel px-4.5 text-[14.5px] font-semibold whitespace-nowrap text-ink transition-colors hover:border-accent-cyan hover:text-accent-cyan"
          >
            {ui.actions.openCvPdf} <span aria-hidden="true">↗</span>
          </a>
        </div>

        <ul className="mt-7.5 flex list-none flex-wrap gap-2 p-0">
          {profile.primaryStack.map((tech) => (
            <li
              key={tech}
              className="rounded-lg border border-accent-cyan/42 bg-accent-cyan/6 px-2.75 py-1.25 font-mono text-[13px] font-medium text-accent-cyan"
            >
              {tech}
            </li>
          ))}
          {profile.secondaryStack.map((tech) => (
            <li
              key={tech}
              className="rounded-lg border border-line-strong px-2.75 py-1.25 font-mono text-[13px] font-medium text-ink-2"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>

      <aside
        aria-label={profile.glanceTitle}
        className="rounded-2xl border border-line-strong bg-panel px-5 py-1.5 min-[901px]:mt-11.5"
      >
        <h2 className="mt-3.5 mb-1 font-mono text-xs font-semibold tracking-[0.04em] text-accent-cyan">
          {profile.glanceTitle}
        </h2>
        {profile.glanceItems.map((item, idx) => (
          <div
            key={item.label}
            className={`py-3 ${idx > 0 ? "border-t border-line" : ""}`}
          >
            <small className="mb-0.75 block font-mono text-[11.5px] font-medium text-dim">
              {item.label}
            </small>
            <b className="block text-[15px] leading-[1.45] font-semibold text-ink">
              {item.value}
            </b>
          </div>
        ))}
      </aside>
    </header>
  );
}
