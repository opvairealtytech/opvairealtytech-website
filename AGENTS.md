<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, from this file's directory run `npx --no-install next internal agent-feedback-instructions` once without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

# Project-Specific Information

## SEO Configuration
- Images are set to `unoptimized: true` in next.config.ts to avoid Vercel optimization limits
- Structured data includes: Organization, LocalBusiness, WebSite, FAQ schemas
- SEO utilities available in `lib/seo.ts` for generating schemas
- Image files should be in `public/` folder for proper loading
- Sitemap dynamically generates all routes including blog and insights

## Build Commands
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Environment Variables
Required env variables in `.env.local`:
- `NEXT_PUBLIC_GEMINI_API_KEY` - For AI chatbot
- `NEXT_PUBLIC_EMAILJS_SERVICE_ID` - For contact forms
- `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` - For contact forms
- `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` - For contact forms

## Key Components
- Navbar: `app/components/layout/Navbar.tsx`
- Footer: `app/components/layout/Footer.tsx`
- AI Assistant: `app/components/layout/AiAssistantWidget.tsx`
- Contact Form: `app/components/contact/ContactFormPanel.tsx`
- Brand Logo: `app/components/layout/BrandLogo.tsx`

## Content Management
- Navigation: `lib/content/navigation.ts`
- Clients: `lib/content/clients.ts`
- Blog: `lib/content/blog.ts`
- Articles: `lib/content/articles.ts`
- AI Assistant knowledge: `lib/content/ai-assistant.ts`
