import type { Metadata } from "next";
import localFont from "next/font/local";
import { SOCIAL_LINKS } from "@/data/portfolio";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

// Self-hosted variable fonts (OFL): the build no longer depends on Google Fonts.
const spaceGrotesk = localFont({
  src: "./fonts/SpaceGrotesk-Variable.woff2",
  weight: "300 700",
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/JetBrainsMono-Variable.woff2",
  weight: "100 800",
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Mustafa İnce — Backend Developer (.NET / ASP.NET Core)",
  description:
    "Mustafa İnce — İstanbul'da ASP.NET Core, C#, EF Core, SQL Server, PostgreSQL ve Docker ile çalışan backend geliştirici. İSBAK Ar-Ge stajı, öne çıkan projeler ve PDF CV.",
  keywords: [
    "Mustafa İnce",
    "Backend Developer",
    ".NET Developer",
    "ASP.NET Core",
    "C#",
    "Entity Framework Core",
    "PostgreSQL",
    "SQL Server",
    "Docker",
    "Yazılım Mühendisliği",
  ],
  authors: [{ name: "Mustafa İnce", url: SOCIAL_LINKS.github }],
  creator: "Mustafa İnce",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    alternateLocale: ["en_US"],
    url: siteUrl,
    siteName: "Mustafa İnce — Portfolio",
    title: "Mustafa İnce — Backend Developer (.NET / ASP.NET Core)",
    description:
      "ASP.NET Core, C#, EF Core, SQL Server, PostgreSQL ve Docker ile çalışan backend geliştirici. Etkileşimli 2D portfolyo koridoru, projeler ve PDF CV.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mustafa İnce — Backend Developer (.NET / ASP.NET Core)",
    description:
      "ASP.NET Core, C#, EF Core, SQL Server, PostgreSQL ve Docker ile çalışan backend geliştirici.",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mustafa İnce",
  jobTitle: "Backend Developer (.NET / ASP.NET Core)",
  url: siteUrl,
  email: `mailto:${SOCIAL_LINKS.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "İstanbul",
    addressCountry: "TR",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Haliç Üniversitesi",
  },
  knowsAbout: [
    "C#",
    "ASP.NET Core",
    "RESTful Web API",
    "Entity Framework Core",
    "SQL Server",
    "PostgreSQL",
    "Docker",
    "Linux",
    "React",
    "TypeScript",
  ],
  sameAs: [SOCIAL_LINKS.github, SOCIAL_LINKS.linkedin],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-bg font-sans text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
