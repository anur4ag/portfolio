import { loadSiteData } from "@/lib/data";

export default function AboutPage() {
  const site = loadSiteData();
  return (
    <main className="max-w-3xl mx-auto px-4 py-8 space-y-4">
      <h1 className="text-xl font-semibold">About</h1>
      <p className="text-sm text-[--muted] whitespace-pre-wrap">{site.bio.long}</p>
    </main>
  );
}
