# UI Page Guide

Per-page breakdown of the portfolio site. Source: [brainstorm-the-requirements-graceful-snowflake.md](../brainstorm-the-requirements-graceful-snowflake.md).

---

## 1. Home (`/`)

**Purpose**
First-impression page. Establish who owner is, showcase best work, funnel visitors toward chat or contact.

**Key UI elements**
- Nav (logo/name, links to Work, Contact)
- Hero: name, one-liner positioning statement
- Featured work grid (subset of portfolio pieces, editorial cards — image, title, type tag)
- CTA row: "Chat with my work" + "Get in touch"
- Chat widget launcher (bottom-corner, persistent across site)
- Footer (contact links, socials)

**User Experience Flow**
1. Visitor lands on `/`, reads hero one-liner — understands what owner does in <5s.
2. Scrolls featured work grid, scans 3–4 highlighted pieces (mix of article/video/visual/case-study).
3. Clicks a card → goes to `/work/[slug]` detail page. OR clicks "View all work" → `/work`.
4. Alternatively, notices chat launcher bottom-corner, clicks to open RAG chat inline without leaving page.
5. If not ready to explore, clicks "Get in touch" CTA → contact modal/section opens.

**Data/API touchpoints**
- Content loader reads `content/work/*.md` frontmatter, picks featured subset (e.g. flagged or most recent).
- Chat widget mounts globally, talks to `/api/chat` on interaction.

---

## 2. Work Grid (`/work`)

**Purpose**
Full portfolio browse — every piece, filterable by type. Primary destination for visitors wanting to evaluate depth/breadth of work.

**Key UI elements**
- Filter bar/tabs: All / Article / Video / Visual / Case Study
- Grid of cards (title, summary, cover image, type tag, date)
- Empty state (if filter yields zero results — shouldn't happen w/ dummy data but guard anyway)
- Loading state (skeleton cards) if data fetch not instant

**User Experience Flow**
1. Visitor arrives from nav link or Home "View all work" CTA.
2. Sees full grid, default "All" filter active.
3. Clicks a type filter (e.g. "Case Study") → grid re-renders to matching subset only, no page reload.
4. Scans cards, hovers for subtle affordance (cursor/scale), clicks card.
5. Navigates to `/work/[slug]` detail page.

**Data/API touchpoints**
- Content loader reads all `content/work/*.md`, parses frontmatter (`type`, `title`, `summary`, `tags`, `date`, `coverImage`).
- Filtering is client-side (data set small, static-generated at build).

---

## 3. Work Detail (`/work/[slug]`)

**Purpose**
Deep-dive on single piece. Prove craft/results, give context (client, external link if applicable).

**Key UI elements**
- Title, type tag, date, client (if present)
- Cover image
- Rendered markdown body (article text, or embed/link for video/visual pieces)
- External link CTA (if `externalUrl` set in frontmatter — e.g. published article, video platform)
- Back-to-grid link / related work (optional, not in v1 scope per source doc)

**User Experience Flow**
1. Visitor clicks card from `/work` or Home grid.
2. Page loads with full piece content — reads article body or views embedded media.
3. If piece has `externalUrl` (e.g. published on Medium, YouTube), clicks through to original.
4. Finishes reading, either navigates back to `/work` for more, or opens chat widget with a question about this piece, or hits Contact CTA.

**Data/API touchpoints**
- Content loader reads single `content/work/[slug].md`, parses frontmatter + renders markdown body (gray-matter + remark/rehype).
- Same markdown body backs the RAG chat corpus (chunked separately at ingest time) — detail page and chat draw from same source of truth.

---

## 4. Chat Widget (persistent, bottom-corner)

**Purpose**
"Chat with my work" — RAG Q&A grounded strictly in portfolio content. Not persona chat. Secondary goal: surface lead-gen nudge at right moment.

**Key UI elements**
- Launcher button (bottom-corner, always visible/accessible from any page)
- Expanded panel: message list, input box, send button
- Streaming response indicator (typing/loading state)
- Inline lead-nudge card (appears after N turns or detected buying-intent) — "Want to get in touch?" button
- Empty/fallback state: model declines + nudges to contact when question is out of scope

**User Experience Flow**
1. Visitor clicks launcher (any page) → panel expands.
2. Types question about owner's work (e.g. "What case studies involve B2B SaaS?").
3. Submits → sees streaming answer build in real time, grounded in retrieved chunks from portfolio content.
4. Asks follow-up questions; conversation continues in same panel.
5. After N turns, or if intent phrasing detected (e.g. "how much would this cost"), inline nudge card appears: "Want to get in touch?"
6. Clicks nudge → contact form opens, pre-filled with conversation topic context.
7. If question is off-topic (unrelated to portfolio content), model responds "I don't have info on that in my work" + nudges to contact form directly.
8. Visitor can collapse/close panel anytime; state persists across page navigation (widget is global, not per-page).

**Data/API touchpoints**
- `/api/chat`: embeds question (Voyage AI), similarity search in Vercel Postgres + pgvector, stuffs top-k chunks into Claude API (Sonnet) call, streams answer.
- System prompt scopes answers to retrieved context only.
- Lead nudge triggers reuse `/api/contact` with `source: "chat"` + last topic as context.

---

## 5. Contact (modal or `/contact`)

**Purpose**
Capture leads. Two entry paths: direct nav/CTA click, or chat-triggered nudge (pre-filled).

**Key UI elements**
- Form fields: name, email, message, project type (dropdown), budget range (dropdown, optional)
- Client-side validation (required fields, email format)
- Submit button, loading state, success/error confirmation state
- Pre-fill behavior when opened from chat nudge (message field seeded with conversation topic, hidden `source: "chat"` field)

**User Experience Flow**
1. **Direct path**: visitor clicks "Get in touch" (Home CTA or nav) → modal opens / navigates to `/contact`, form is blank.
2. **Chat path**: visitor clicks lead-nudge inside chat widget → same form opens, message field pre-filled with chat topic summary, `source` marked "chat".
3. Fills required fields (name, email, message), optionally selects project type/budget.
4. Client-side validation runs on submit — inline errors if invalid (e.g. bad email format).
5. Submits → loading state → `/api/contact` sends email via Resend to owner's inbox.
6. Success state shown ("Thanks, I'll get back to you") — form closes/resets.
7. If send fails, error state shown, visitor can retry.

**Data/API touchpoints**
- `/api/contact`: validates payload server-side, sends via Resend to site owner's inbox. No DB — notification-only in v1.
- Chat-triggered submissions carry `source: "chat"` + last chat topic in email body for context.
