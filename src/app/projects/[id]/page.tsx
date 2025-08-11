import { loadSiteData } from "@/lib/data";
import { notFound } from "next/navigation";

type PageProps = { params: Promise<{ id: string }> };

export default async function ProjectDetailPage({ params }: PageProps) {
  const { id } = await params;
  const site = loadSiteData();
  const project = site.projects.find((p) => p.id === id);
  if (!project) return notFound();
  return (
    <main className="max-w-3xl mx-auto px-4 py-8 space-y-4">
      <h1 className="text-xl font-semibold">{project.title}</h1>
      <p className="text-sm text-[--muted] whitespace-pre-wrap">{project.description}</p>
      {project.stack.length > 0 ? (
        <div className="text-xs text-[--muted]">Stack: {project.stack.join(" · ")}</div>
      ) : null}
      <div className="text-sm space-x-3">
        {project.repo ? (
          <a href={project.repo} target="_blank" rel="noreferrer" className="underline">
            Repo
          </a>
        ) : null}
        {project.live ? (
          <a href={project.live} target="_blank" rel="noreferrer" className="underline">
            Live
          </a>
        ) : null}
      </div>
    </main>
  );
}
