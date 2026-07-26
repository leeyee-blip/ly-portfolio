import Link from "next/link";
import { getAllWork } from "@/lib/content";
import WorkCard from "@/components/WorkCard";
import GetInTouchButton from "@/components/GetInTouchButton";
import ChatLaunchButton from "@/components/ChatLaunchButton";

export default function Home() {
  const featured = getAllWork().filter((p) => p.featured).slice(0, 4);
  const items = featured.length ? featured : getAllWork().slice(0, 4);

  return (
    <div className="mx-auto max-w-3xl px-4 flex flex-col gap-8">
      <section className="pt-8 pb-6 flex flex-col gap-3">
        <span className="tag tag-accent-2 self-start">Content Marketing Lead</span>
        <h1 className="max-w-[15ch] m-0">Content that finds the reader — then earns the click.</h1>
        <p className="max-w-[58ch] text-base m-0" style={{ opacity: 0.85 }}>
          I&apos;m Lee Yee. I write video scripts, travel guides, and SEO articles for finance,
          travel, and AI brands — content built to rank, then convert.
        </p>
        <div className="flex gap-3 mt-2">
          <ChatLaunchButton>
            Chat with my work
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
          </ChatLaunchButton>
          <Link href="/work" className="btn btn-secondary">See all work</Link>
        </div>
      </section>

      <section className="flex flex-col gap-4 pb-4">
        <div className="flex items-baseline justify-between">
          <h2 className="m-0">Featured work</h2>
          <Link href="/work" className="text-sm">View all work →</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((piece) => (
            <WorkCard key={piece.slug} piece={piece} />
          ))}
        </div>
      </section>

      <section
        className="rounded-3xl flex items-center justify-between gap-4 flex-wrap mb-12"
        style={{ background: "var(--color-surface)", borderRadius: "var(--radius-lg)", padding: "var(--space-6) var(--space-4)" }}
      >
        <div>
          <h3 className="m-0 mb-1">Have a project in mind?</h3>
          <p className="m-0 text-sm" style={{ opacity: 0.8 }}>Ask my chat about past work, or reach out directly.</p>
        </div>
        <GetInTouchButton />
      </section>
    </div>
  );
}
