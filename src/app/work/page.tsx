import { getAllWork } from "@/lib/content";
import WorkGrid from "@/components/WorkGrid";

export default function WorkPage() {
  const pieces = getAllWork();

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 flex flex-col gap-6">
      <div>
        <h1 className="m-0 mb-1">Work</h1>
        <p className="m-0 text-[15px]" style={{ opacity: 0.8 }}>
          Every piece I&apos;ve written or produced — articles, videos, visuals, and case studies.
        </p>
      </div>
      <WorkGrid pieces={pieces} />
    </div>
  );
}
