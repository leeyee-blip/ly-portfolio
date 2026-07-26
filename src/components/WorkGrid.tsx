"use client";

import { useState } from "react";
import type { WorkPiece, WorkType } from "@/lib/content";
import WorkCard from "@/components/WorkCard";

const FILTERS: { label: string; value: WorkType | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Article", value: "article" },
  { label: "Video", value: "video" },
  { label: "Visual", value: "visual" },
  { label: "Case Study", value: "case-study" },
];

export default function WorkGrid({ pieces }: { pieces: WorkPiece[] }) {
  const [filter, setFilter] = useState<WorkType | "all">("all");
  const filtered = filter === "all" ? pieces : pieces.filter((p) => p.type === filter);

  return (
    <div className="flex flex-col gap-4">
      <div className="seg" role="radiogroup" aria-label="Filter by type">
        {FILTERS.map((f) => (
          <label key={f.value} className="seg-opt">
            <input
              type="radio"
              name="wtype"
              checked={filter === f.value}
              onChange={() => setFilter(f.value)}
            />
            {f.label}
          </label>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-muted mt-8">No work matches this filter yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filtered.map((piece) => (
            <WorkCard key={piece.slug} piece={piece} />
          ))}
        </div>
      )}
    </div>
  );
}
