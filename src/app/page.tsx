import { loadSiteData } from "@/lib/data";
import { TerminalShell } from "@/components/TerminalShell";
import { Header } from "@/components/Header";

export default function Home() {
  const site = loadSiteData();
  const routes = ["about", "projects", "blog", "contact", "resume"];
  const dataset = {
    commandsMap: site.commands,
    routes,
    resumePath: site.meta.resumeUrl,
    whoami: site.bio.short,
    email: site.meta.email,
    secretMessage: "access granted: welcome, anurag",
  };

  return (
    <main className="min-h-svh px-4 py-6 md:px-8">
      <Header />
      <div className="mt-4">
        <TerminalShell dataset={dataset} />
      </div>
    </main>
  );
}
