import Link from "next/link";
import { loadSiteData } from "@/lib/data";

export default function ResumePage() {
  const site = loadSiteData();
  return (
    <main className="max-w-3xl mx-auto px-4 py-8 space-y-4">
      <h1 className="text-xl font-semibold">Resume</h1>
      <p className="text-sm text-[--muted]">Download my latest resume:</p>
      <div className="space-x-3">
        <a href={site.meta.resumeUrl} download className="underline">
          Download PDF
        </a>
        <Link href={site.meta.resumeUrl} className="underline">
          Open in browser
        </Link>
      </div>
    </main>
  );
}


