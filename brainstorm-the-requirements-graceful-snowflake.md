# Personal Portfolio Site — Design Plan

## Context

Empty project dir. Building personal site for content marketing work (articles, videos, visuals, case studies). Two functional adds beyond static portfolio: RAG chat over the work, and lead capture. Content sources scattered/hidden today — ship with dummy data, swap to real markdown later.

## Requirements (confirmed)

- Portfolio: content marketing pieces — articles, videos, visual pieces, case studies. Dummy data now.
- Chat: "chat with my work" = RAG Q&A grounded in portfolio content only (not persona chat).
- Lead gen: contact form + chat-triggered capture nudge (combo).
- Stack: Next.js, deployed on Vercel.
- RAG: Claude API for generation, Vercel-friendly vector store for retrieval.
- Leads: email notification only (no DB) for v1.
- Content mgmt: markdown files in repo, git push to update.
- Design: minimal/editorial, typography-led, lots of whitespace.

## Site structure

- `/` — hero (who you are, one-liner), featured work grid, CTA to chat + contact
- `/work` — full portfolio grid, filter by type (article/video/visual/case study)
- `/work/[slug]` — individual piece detail page
- Chat — persistent widget (bottom-corner launcher), not a dedicated page, so it's accessible everywhere
- Contact — modal or dedicated `/contact` section, reachable from nav + from chat capture prompt

## Content model (markdown + frontmatter)

`content/work/*.md`, frontmatter: `title, type (article|video|visual|case-study), summary, tags, date, coverImage, externalUrl?, client?`. Body = markdown, used both for page rendering and as the RAG corpus (chunked at build/ingest time).

Dummy data: 6–8 sample entries covering all 4 types, written now so the whole pipeline (grid, detail page, chat retrieval) is testable end to end before real content lands.

## RAG chat

- **Ingest**: build-time script reads `content/work/*.md`, chunks each doc, embeds via Claude API (or Voyage AI embeddings — Anthropic's recommended embedding partner, since Claude has no native embedding endpoint), stores vectors in **Vercel Postgres + pgvector** (fits "Vercel-friendly vector store," no separate service to manage).
- **Query**: `/api/chat` route embeds the user question, does similarity search in pgvector, stuffs top-k chunks into a Claude API call (Sonnet) as context, streams the answer back. Answer scoped to "only answer from this context" system prompt — if nothing relevant, say so and nudge toward contact form.
- **Lead nudge**: after N chat turns, or if the model detects buying-intent phrasing, the chat UI surfaces an inline "want to get in touch?" prompt that opens the contact form pre-filled with context of the conversation topic.

## Lead gen

- Contact form fields: name, email, message, project type (dropdown), budget range (dropdown, optional). Client-side validation, submit via `/api/contact`.
- `/api/contact` sends email via Resend (simple Vercel-native email API) to the site owner's inbox. No DB, no dashboard — v1 is notification-only.
- Chat-triggered capture reuses the same `/api/contact` endpoint with a `source: "chat"` field and includes last chat topic as context in the email body.

## Tech stack

- Next.js (App Router) + TypeScript, Tailwind CSS for styling (fastest path to editorial minimal look with real typographic control).
- Vercel Postgres (pgvector extension) for embeddings.
- Anthropic Claude API (chat completion) + Voyage AI (embeddings) — both called from Next.js API routes (`/api/chat`, `/api/ingest`).
- Resend for transactional email.
- gray-matter + remark/rehype for markdown parsing/rendering.

## Build order

1. Scaffold Next.js + Tailwind, minimal/editorial base layout (nav, footer, typography scale).
2. Content model: dummy markdown files + loader (gray-matter), `/work` grid + `/work/[slug]` detail page.
3. Contact form + `/api/contact` + Resend wiring.
4. Ingest script: chunk + embed dummy content into pgvector.
5. `/api/chat` retrieval + Claude generation, streaming response.
6. Chat widget UI + lead-nudge capture flow wired to `/api/contact`.
7. Polish pass: responsive, empty/error states, loading states.

## Verification

- `npm run dev`, visually check home/work/detail pages against editorial design intent.
- Submit contact form → confirm email arrives via Resend test mode.
- Run ingest script against dummy content → confirm rows land in pgvector table.
- Ask chat questions covering topics in dummy data (should answer from content) and unrelated topics (should decline + nudge to contact).
- Trigger chat lead-nudge path → confirm it opens contact form with context prefilled and email sends.

## Open items (need your call before/at implementation start)

- Exact copy/branding (name, tagline, bio) — placeholder now, swap later.
- Real content migration — out of scope for this plan, dummy data only.
