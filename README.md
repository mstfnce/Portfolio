# Mustafa İnce — Portfolio

Personal portfolio of a .NET / ASP.NET Core backend developer. The site has two views:

- **Game view:** an interactive 2D corridor rendered on `<canvas>`. Walk between rooms (About, Projects, Experience, Contact) and inspect items.
- **Classic view:** a regular, server-rendered page with the same content (`#klasik`).

Content is available in Turkish and English.

## Tech stack

- [Next.js 15](https://nextjs.org/) (App Router), React 19, TypeScript
- Tailwind CSS v4
- Self-hosted variable fonts via `next/font/local`
- Deployed on Vercel

## Getting started

Requires Node.js 22+.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script              | Description                    |
| ------------------- | ------------------------------ |
| `npm run dev`       | Start the development server   |
| `npm run build`     | Create a production build      |
| `npm run start`     | Serve the production build     |
| `npm run typecheck` | Run the TypeScript compiler    |

## Environment variables

Copy `.env.example` to `.env.local` and fill in what you need. All of them are optional for local development.

| Variable                                  | Purpose                                                    |
| ----------------------------------------- | ---------------------------------------------------------- |
| `RESEND_API_KEY`                          | Sends contact form messages by email (required in production, otherwise the form returns 503) |
| `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`  | Recipient and sender of contact emails                     |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`  | Optional Telegram notification for new messages            |
| `GITHUB_TOKEN`                            | Optional, raises the GitHub API rate limit                 |
| `NEXT_PUBLIC_SITE_URL`                    | Canonical site URL (falls back to the Vercel URL)          |

In development, contact form submissions are logged to the console instead of being sent.

## Project structure

```
src/
├── app/            # Routes, layout, SEO (metadata, sitemap, robots, OG image)
│   └── api/        # /api/github (cached repo info), /api/contact
├── components/
│   ├── classic/    # Server-rendered classic view sections
│   ├── game/       # Game window, top bar, HUD
│   └── shared/     # Shared UI such as the contact form
├── data/           # Portfolio content (TR/EN)
├── engine/         # Canvas game engine, plain TypeScript, no React
├── lib/            # Helpers
└── types/          # Shared types
```

## License

Code © Mustafa İnce. Fonts (Space Grotesk, JetBrains Mono) are licensed under the SIL Open Font License; see `src/app/fonts/`.
