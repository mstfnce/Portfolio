import type { CertificateItem, EducationItem } from "@/types/portfolio";

interface EducationSectionProps {
  title: string;
  education: EducationItem[];
  certificates: CertificateItem[];
}

export function EducationSection({
  title,
  education,
  certificates,
}: EducationSectionProps) {
  return (
    <section id="p-egitim" className="scroll-mt-14 pt-15 pb-1">
      <h2 className="mb-6 flex items-baseline gap-3 text-[27px] leading-[1.2] font-bold tracking-[-0.015em] text-ink">
        <span className="font-mono text-[13px] font-medium text-dim">05</span>
        {title}
      </h2>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-4">
        <div className="rounded-2xl border border-line bg-panel px-7 py-6.5">
          {education.map((item, idx) => (
            <div
              key={item.institution}
              className={`flex justify-between gap-3 py-3 ${
                idx === 0 ? "pt-1" : "border-t border-line"
              }`}
            >
              <div>
                <b
                  className={`block ${
                    item.isMinor
                      ? "text-[14.5px] font-medium text-ink-2"
                      : "text-[15.5px] font-semibold text-ink"
                  }`}
                >
                  {item.institution}
                </b>
                <small className="block font-mono text-[12.5px] leading-[1.5] font-medium text-dim">
                  {item.subtitle}
                </small>
              </div>
              <span className="flex-none text-right font-mono text-[12.5px] font-medium text-dim">
                {item.period}
              </span>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-line bg-panel px-7 py-6.5">
          {certificates.map((cert, idx) => (
            <div
              key={cert.title}
              className={`flex justify-between gap-3 py-3 ${
                idx === 0 ? "pt-1" : "border-t border-line"
              }`}
            >
              <div>
                <b className="block text-[14.5px] font-medium text-ink-2">
                  {cert.title}
                </b>
                <small className="block font-mono text-[12.5px] leading-[1.5] font-medium text-dim">
                  {cert.issuer}
                </small>
              </div>
              <span className="flex-none text-right font-mono text-[12.5px] font-medium text-dim">
                {cert.meta}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
