import { loadSiteData } from "@/lib/data";

export default function ContactPage() {
  const site = loadSiteData();
  return (
    <main className="max-w-3xl mx-auto px-4 py-8 space-y-4">
      <h1 className="text-xl font-semibold">Contact</h1>
      <p className="text-sm text-[--muted]">Email</p>
      <a href={`mailto:${site.meta.email}`} className="underline">
        {site.meta.email}
      </a>
    </main>
  );
}
