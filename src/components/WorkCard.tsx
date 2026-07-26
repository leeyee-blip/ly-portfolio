import Image from "next/image";
import Link from "next/link";
import type { WorkPiece } from "@/lib/content";

const TYPE_LABEL: Record<WorkPiece["type"], string> = {
  article: "Article",
  video: "Video",
  visual: "Visual",
  "case-study": "Case Study",
};

const TYPE_TAG_CLASS: Record<WorkPiece["type"], string> = {
  article: "tag-accent",
  video: "tag-accent-2",
  visual: "tag-neutral",
  "case-study": "tag-outline",
};

export default function WorkCard({ piece }: { piece: WorkPiece }) {
  return (
    <Link
      href={`/work/${piece.slug}`}
      className="card elev-sm block"
      style={{ padding: 0, overflow: "hidden", textDecoration: "none", color: "inherit" }}
    >
      <div className="washed" style={{ aspectRatio: "16/10" }}>
        <Image
          src={piece.coverImage}
          alt={piece.title}
          width={800}
          height={500}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex flex-col gap-2" style={{ padding: "var(--space-3)" }}>
        <span className={`tag ${TYPE_TAG_CLASS[piece.type]} self-start`}>{TYPE_LABEL[piece.type]}</span>
        <div className="card-title">{piece.title}</div>
        <p className="card-body line-clamp-2">{piece.summary}</p>
        <div className="card-meta">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" /><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" /><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" /></svg>
          <span>{piece.date}</span>
        </div>
      </div>
    </Link>
  );
}
