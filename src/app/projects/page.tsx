import Link from "next/link";
import { loadSiteData } from "@/lib/data";

export default function ProjectsPage() {
  const site = loadSiteData();
  return (
    <main className="max-w-3xl mx-auto px-4 py-8 space-y-4">
      <h1 className="text-xl font-semibold">Projects</h1>
      <ul className="space-y-3">
        {site.projects.map((p) => (
          <li key={p.id} className="border border-[--muted]/30 rounded p-3">
            <Link href={`/projects/${p.id}`} className="font-medium hover:underline">
              {p.title}
            </Link>
            <p className="text-sm text-[--muted]">{p.description}</p>
            {p.stack.length > 0 ? (
              <div className="mt-1 text-xs text-[--muted]">{p.stack.join(" · ")}</div>
            ) : null}
          </li>
        ))}
      </ul>
    </main>
  );
}
