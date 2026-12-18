export type Locale = "tr" | "en";

export type RoomId = "hakkimda" | "projeler" | "deneyim" | "iletisim" | "cv";

export type RoomIconType = "id" | "code" | "case" | "mail" | "doc";

export type PropKind =
  | "id"
  | "rack"
  | "boxes"
  | "monitor"
  | "showcase"
  | "arcade"
  | "frame"
  | "mailbox"
  | "terminal"
  | "board"
  | "doc"
  | "printer";

export interface ExternalLink {
  label: string;
  href: string;
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
  cvPdf: string;
}

export interface GlanceItem {
  label: string;
  value: string;
}

export interface ProfileData {
  name: string;
  initials: string;
  role: string;
  stackBadge: string;
  location: string;
  headlineMeta: string;
  signMeta: string;
  summary: string;
  primaryStack: string[];
  secondaryStack: string[];
  glanceTitle: string;
  glanceItems: GlanceItem[];
}

export interface SkillCategory {
  id: string;
  title: string;
  isMain?: boolean;
  mainBadgeLabel?: string;
  description: string;
  tags: string[];
}

export interface ProjectItem {
  id: string;
  featured?: boolean;
  repo?: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  date?: string;
  description: string;
  tags: string[];
  note?: string;
  githubMeta?: string;
  links: ExternalLink[];
}

export interface ExperienceGroup {
  title: string;
  items: string[];
}

export interface ExperienceData {
  organization: string;
  fullOrganization: string;
  role: string;
  date: string;
  groups: ExperienceGroup[];
}

export interface EducationItem {
  institution: string;
  subtitle: string;
  period: string;
  isMinor?: boolean;
}

export interface CertificateItem {
  title: string;
  issuer: string;
  meta: string;
}

export interface RoomPropItem {
  kind: PropKind;
  title: string;
  subtitle?: string;
  description?: string;
  list?: string[];
  tags?: string[];
  date?: string;
  yearBadge?: string;
  shortLabel?: string;
  featured?: boolean;
  repo?: string;
  note?: string;
  githubMeta?: string;
  links?: ExternalLink[];
  mailTo?: string;
  copyText?: string;
  isCvPrint?: boolean;
}

export interface RoomDefinition {
  id: RoomId;
  name: string;
  path: string;
  icon: RoomIconType;
  intro: string;
  items: RoomPropItem[];
}

export interface UiCopy {
  nav: {
    quickAccessAria: string;
    linksAria: string;
    roomsAria: string;
    switchToClassic: string;
    switchToClassicShort: string;
    switchToClassicTitle: string;
    switchToGame: string;
    emailButton: string;
    emailTitle: string;
    cvButtonLong: string;
    cvButtonShort: string;
    cvTitle: string;
    experience: string;
    projects: string;
    skills: string;
    education: string;
    contact: string;
    corridorHome: string;
  };
  badges: {
    featured: string;
    liveDemo: string;
  };
  actions: {
    openCvPdf: string;
    downloadCv: string;
    sendEmail: string;
    openContactForm: string;
    copyAddress: string;
    copied: string;
    copyFailed: string;
    detailUp: string;
    close: string;
  };
  contactForm: {
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
    sendingButton: string;
    successMessage: string;
    devModeNotice: string;
    rateLimitError: string;
    validationError: string;
    genericError: string;
  };
  sections: {
    experienceTitle: string;
    featuredProjectsTitle: string;
    skillsTitle: string;
    otherProjectsTitle: string;
    educationAndCertsTitle: string;
    contactHeading: string;
    contactSubtext: string;
    footerGamifiedPrefix: string;
  };
  game: {
    canvasAria: string;
    cardAria: string;
    corridorExitLabel: string;
    featuredDividerLeft: string;
    sideProjectsDividerRight: string;
    signHintTouch: string;
    signHintDesktop: string;
    greetingTouch: string;
    greetingDesktop: string;
    enterPromptTouch: string;
    enterPromptDesktop: string;
    returnCorridorTouch: string;
    returnCorridorDesktop: string;
    returnBubbleTouch: string;
    returnBubbleDesktop: string;
    inspectedSuffix: string;
    explorationPrefix: string;
    roomsSuffix: string;
    keysHall: string;
    keysRoomPrefix: string;
    keysRoomSuffix: string;
    touchLeftAria: string;
    touchRightAria: string;
    touchJumpAria: string;
    touchEnterAria: string;
  };
}

export interface PortfolioDataset {
  locale: Locale;
  links: SocialLinks;
  profile: ProfileData;
  skills: SkillCategory[];
  projects: ProjectItem[];
  experience: ExperienceData;
  education: EducationItem[];
  certificates: CertificateItem[];
  rooms: RoomDefinition[];
  ui: UiCopy;
}
