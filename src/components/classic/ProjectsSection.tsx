import type { ProjectItem, UiCopy } from "@/types/portfolio";

interface FeaturedProjectsSectionProps {
  title: string;
  projects: ProjectItem[];
  ui: UiCopy;
}

interface OtherProjectsSectionProps {
  title: string;
  projects: ProjectItem[];
}

function TagList({ tags }: { tags: string[] }) {
  if (!tags.length) return null;
  return (
    <div className="mb-3.5 flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded-md border border-line-strong bg-[#a0b4c8]/[0.07] px-2 py-0.5 font-mono text-[11.5px] font-medium text-ink-2"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

export function FeaturedProjectsSection({
  title,
  projects,
  ui,
}: FeaturedProjectsSectionProps) {
  return (
    <section id="p-projeler" className="scroll-mt-14 pt-15 pb-1">
      <h2 className="mb-6 flex items-baseline gap-3 text-[27px] leading-[1.2] font-bold tracking-[-0.015em] text-ink">
        <span className="font-mono text-[13px] font-medium text-dim">02</span>
        {title}
      </h2>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-4">
        {projects.map((project) => (
          <article
            key={project.id}
            className="flex flex-col rounded-2xl border border-line border-t-2 border-t-accent-amber/60 bg-panel bg-[linear-gradient(180deg,rgba(255,181,71,0.05),transparent_45%)] px-6 pt-6 pb-5.5"
          >
            <div className="mb-2.5 flex flex-wrap gap-1.5">
              <span className="rounded-full border border-accent-amber/45 bg-accent-amber/8 px-2.25 py-0.5 font-mono text-[11px] leading-[1.6] font-semibold whitespace-nowrap text-accent-amber">
                {ui.badges.featured}
              </span>
              {project.date && (
                <span className="rounded-full border border-accent-cyan/40 bg-accent-cyan/8 px-2.25 py-0.5 font-mono text-[11px] leading-[1.6] font-semibold whitespace-nowrap text-accent-cyan">
                  {project.date}
                </span>
              )}
            </div>

            <h3 className="mt-3 mb-0.5 text-[22px] leading-[1.25] font-bold text-ink">
              {project.title}
            </h3>
            <p className="mt-1.5 font-mono text-[13px] leading-[1.55] font-medium text-dim">
              {project.subtitle}
            </p>
            <p className="mt-3.5 mb-4.5 text-[15.5px] leading-[1.66] text-ink-2">
              {project.description}
            </p>

            <div className="mt-auto">
              <TagList tags={project.tags} />

              {project.note && (
                <p className="mb-3 font-mono text-xs leading-[1.5] text-dim">
                  {project.note}
                </p>
              )}
              {project.githubMeta && (
                <p className="mb-3 font-mono text-xs leading-[1.5] text-dim">
                  GitHub · {project.githubMeta}
                </p>
              )}

              {project.links.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {project.links.map((link, idx) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-[9px] border px-3.5 text-[13px] font-semibold whitespace-nowrap transition-colors ${
                        idx === 0
                          ? "border-accent-cyan bg-accent-cyan text-[#05121c] hover:border-[#a6e1ff] hover:bg-[#a6e1ff]"
                          : "border-line-strong bg-panel-2 text-ink hover:border-accent-cyan hover:text-accent-cyan"
                      }`}
                    >
                      {link.label} <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function OtherProjectsSection({
  title,
  projects,
}: OtherProjectsSectionProps) {
  return (
    <section className="pt-15 pb-1">
      <h2 className="mb-6 flex items-baseline gap-3 text-[27px] leading-[1.2] font-bold tracking-[-0.015em] text-ink">
        <span className="font-mono text-[13px] font-medium text-dim">04</span>
        {title}
      </h2>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-3">
        {projects.map((project) => (
          <article
            key={project.id}
            className="flex flex-col rounded-xl border border-line bg-panel p-4.5"
          >
            <h3 className="mb-0.5 text-base font-bold text-ink">
              {project.title}
            </h3>
            <p className="mb-2.5 font-mono text-xs leading-[1.55] font-medium text-dim">
              {project.subtitle}
            </p>
            <p className="mb-3 text-sm leading-[1.55] text-ink-2">
              {project.description}
            </p>

            <TagList tags={project.tags} />

            {project.githubMeta && (
              <p className="mb-2.5 font-mono text-[11.5px] leading-[1.45] text-dim">
                GitHub · {project.githubMeta}
              </p>
            )}

            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto text-[13.5px] font-semibold text-accent-cyan transition-colors hover:text-[#a6e1ff]"
              >
                {link.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </article>
        ))}
      </div>
    </section>
  );
}
