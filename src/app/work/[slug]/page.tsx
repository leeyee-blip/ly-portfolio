import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { marked } from "marked";
import { getAllWork, getWorkBySlug } from "@/lib/content";

const TYPE_LABEL: Record<string, string> = {
  article: "Article",
  video: "Video",
  visual: "Visual",
  "case-study": "Case Study",
};

const TYPE_TAG_CLASS: Record<string, string> = {
  article: "tag-accent",
  video: "tag-accent-2",
  visual: "tag-neutral",
  "case-study": "tag-outline",
};

export function generateStaticParams() {
  return getAllWork().map((piece) => ({ slug: piece.slug }));
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const piece = getWorkBySlug(slug);
  if (!piece) notFound();

  const html = marked.parse(piece.body) as string;

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 pb-16 flex flex-col gap-4">
      <Link href="/work" className="inline-flex items-center gap-1.5 text-sm w-fit">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
        All work
      </Link>

      <div className="flex flex-col gap-2">
        <span className={`tag ${TYPE_TAG_CLASS[piece.type]} self-start`}>{TYPE_LABEL[piece.type]}</span>
        <h1 className="m-0">{piece.title}</h1>
        <div className="flex gap-2 items-center text-[13px]" style={{ opacity: 0.7 }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" /><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" /><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" /></svg>
          <span>{piece.date}</span>
          {piece.client && (<><span>·</span><span>{piece.client}</span></>)}
        </div>
      </div>

      <div className="washed relative overflow-hidden" style={{ aspectRatio: "16/9", borderRadius: "var(--radius-lg)" }}>
        <Image
          src={piece.coverImage}
          alt={piece.title}
          width={800}
          height={450}
          className="h-full w-full object-cover"
        />
        {piece.type === "video" && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div
              className="flex items-center justify-center text-white"
              style={{ width: 64, height: 64, borderRadius: "50%", background: "color-mix(in srgb, var(--color-neutral-900) 55%, transparent)" }}
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M8 5v14l11-7z" /></svg>
            </div>
          </div>
        )}
      </div>

      {piece.externalUrl && (
        <a href={piece.externalUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary w-fit">
          View original
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg>
        </a>
      )}

      <article
        className="prose max-w-none"
        style={{ fontFamily: "var(--font-body)" }}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
