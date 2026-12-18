import type { Locale, PortfolioDataset } from "@/types/portfolio";
import { ClassicNavbar } from "./ClassicNavbar";
import { ContactSection } from "./ContactSection";
import { EducationSection } from "./EducationSection";
import { ExperienceSection } from "./ExperienceSection";
import { HeroSection } from "./HeroSection";
import {
  FeaturedProjectsSection,
  OtherProjectsSection,
} from "./ProjectsSection";
import { SkillsSection } from "./SkillsSection";

interface ClassicViewProps {
  data: PortfolioDataset;
  onLocaleChange: (locale: Locale) => void;
  onSwitchToGame?: () => void;
}

export function ClassicView({
  data,
  onLocaleChange,
  onSwitchToGame,
}: ClassicViewProps) {
  const featuredProjects = data.projects.filter((p) => p.featured);
  const otherProjects = data.projects.filter((p) => !p.featured);

  return (
    <div id="plain" className="min-h-dvh bg-bg text-ink">
      <ClassicNavbar
        name={data.profile.name}
        locale={data.locale}
        links={data.links}
        ui={data.ui}
        onLocaleChange={onLocaleChange}
        onSwitchToGame={onSwitchToGame}
      />

      <main className="mx-auto max-w-[1080px] px-5 pb-18">
        <HeroSection
          profile={data.profile}
          links={data.links}
          ui={data.ui}
        />

        <ExperienceSection
          title={data.ui.sections.experienceTitle}
          experience={data.experience}
        />

        <FeaturedProjectsSection
          title={data.ui.sections.featuredProjectsTitle}
          projects={featuredProjects}
          ui={data.ui}
        />

        <SkillsSection
          title={data.ui.sections.skillsTitle}
          skills={data.skills}
        />

        <OtherProjectsSection
          title={data.ui.sections.otherProjectsTitle}
          projects={otherProjects}
        />

        <EducationSection
          title={data.ui.sections.educationAndCertsTitle}
          education={data.education}
          certificates={data.certificates}
        />

        <ContactSection
          name={data.profile.name}
          links={data.links}
          ui={data.ui}
          onSwitchToGame={onSwitchToGame}
        />
      </main>
    </div>
  );
}
