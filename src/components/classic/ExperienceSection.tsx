import type { ExperienceData } from "@/types/portfolio";

interface ExperienceSectionProps {
  title: string;
  experience: ExperienceData;
}

export function ExperienceSection({
  title,
  experience,
}: ExperienceSectionProps) {
  return (
    <section id="p-deneyim" className="scroll-mt-14 pt-15 pb-1">
      <h2 className="mb-6 flex items-baseline gap-3 text-[27px] leading-[1.2] font-bold tracking-[-0.015em] text-ink">
        <span className="font-mono text-[13px] font-medium text-dim">01</span>
        {title}
      </h2>

      <article className="rounded-2xl border border-line bg-panel px-7 py-6.5">
        <div className="mb-1.5 flex flex-wrap items-start justify-between gap-x-5 gap-y-2.5">
          <div>
            <h3 className="m-0 text-[21px] leading-[1.3] font-bold text-ink">
              {experience.role} · {experience.organization}
            </h3>
            <p className="mt-1.5 font-mono text-[13px] leading-[1.55] font-medium text-dim">
              {experience.fullOrganization}
            </p>
          </div>
          <span className="rounded-full border border-accent-cyan/40 bg-accent-cyan/8 px-2.25 py-0.5 font-mono text-[11px] leading-[1.6] font-semibold whitespace-nowrap text-accent-cyan">
            {experience.date}
          </span>
        </div>

        {experience.groups.map((group) => (
          <div key={group.title}>
            <h4 className="mt-5.5 mb-2.5 font-mono text-[13px] font-semibold tracking-[0.02em] text-accent-cyan">
              {group.title}
            </h4>
            <ul className="m-0 list-disc space-y-1.75 pl-5 text-[15.5px] leading-[1.66] text-ink-2">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </article>
    </section>
  );
}
