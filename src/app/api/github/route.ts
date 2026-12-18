import { NextResponse } from "next/server";

export interface GithubRepoSummary {
  name: string;
  stars: number;
  pushedAt: string;
  homepage: string | null;
  language: string | null;
}

interface RawGithubRepo {
  name?: unknown;
  stargazers_count?: unknown;
  pushed_at?: unknown;
  homepage?: unknown;
  language?: unknown;
}

const GITHUB_USERNAME = "mstfnce";

export async function GET() {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "mustafa-ince-portfolio",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`,
      {
        headers,
        next: { revalidate: 3600 },
      }
    );

    if (!response.ok) {
      return NextResponse.json(
        { repos: {} as Record<string, GithubRepoSummary> },
        {
          status: 200,
          headers: {
            "Cache-Control": "public, s-maxage=600, stale-while-revalidate=1800",
          },
        }
      );
    }

    const rawList = (await response.json()) as unknown;
    if (!Array.isArray(rawList)) {
      return NextResponse.json({ repos: {} });
    }

    const repos: Record<string, GithubRepoSummary> = {};

    for (const entry of rawList as RawGithubRepo[]) {
      if (typeof entry.name !== "string" || !entry.name) continue;
      const homepageRaw =
        typeof entry.homepage === "string" ? entry.homepage.trim() : "";
      const validHomepage = /^https?:\/\//i.test(homepageRaw)
        ? homepageRaw
        : null;

      repos[entry.name.toLowerCase()] = {
        name: entry.name,
        stars:
          typeof entry.stargazers_count === "number"
            ? entry.stargazers_count
            : 0,
        pushedAt:
          typeof entry.pushed_at === "string" ? entry.pushed_at : "",
        homepage: validHomepage,
        language:
          typeof entry.language === "string" ? entry.language : null,
      };
    }

    return NextResponse.json(
      { repos },
      {
        status: 200,
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=7200",
        },
      }
    );
  } catch {
    return NextResponse.json({ repos: {} }, { status: 200 });
  }
}
