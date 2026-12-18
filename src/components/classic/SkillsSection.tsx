import type { SkillCategory } from "@/types/portfolio";

interface SkillsSectionProps {
  title: string;
  skills: SkillCategory[];
}

export function SkillsSection({ title, skills }: SkillsSectionProps) {
  return (
    <section id="p-beceri" className="scroll-mt-14 pt-15 pb-1">
      <h2 className="mb-6 flex items-baseline gap-3 text-[27px] leading-[1.2] font-bold tracking-[-0.015em] text-ink">
        <span className="font-mono text-[13px] font-medium text-dim">03</span>
        {title}
      </h2>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-4">
        {skills.map((skill) => (
          <div
            key={skill.id}
            className={`rounded-[14px] border p-5.5 ${
              skill.isMain
                ? "border-accent-cyan/38 bg-panel bg-[linear-gradient(180deg,rgba(89,195,255,0.06),transparent_55%)]"
                : "border-line bg-panel"
            }`}
          >
            <h3 className="mb-1 flex flex-wrap items-center gap-2 text-lg font-bold text-ink">
              {skill.title}
              {skill.isMain && skill.mainBadgeLabel && (
                <span className="rounded-full border border-accent-cyan/40 bg-accent-cyan/8 px-2.25 py-0.5 font-mono text-[11px] leading-[1.6] font-semibold whitespace-nowrap text-accent-cyan">
                  {skill.mainBadgeLabel}
                </span>
              )}
            </h3>

            <p className="mt-2 mb-3.5 text-[15px] leading-[1.62] text-ink-2">
              {skill.description}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {skill.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-line-strong bg-[#a0b4c8]/[0.07] px-2 py-0.5 font-mono text-[11.5px] font-medium text-ink-2"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
