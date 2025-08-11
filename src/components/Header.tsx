"use client";

import { useTheme } from "next-themes";
import { Moon, SunMedium } from "lucide-react";

export function Header() {
  const { theme, setTheme } = useTheme();
  const isDark = theme !== "light";
  return (
    <header className="flex items-center justify-between py-4">
      <div className="text-sm text-[--muted]">~/portfolio</div>
      <button
        aria-label="Toggle theme"
        className="rounded border border-[--muted]/30 px-2 py-1 text-xs text-[--muted] hover:bg-white/5"
        onClick={() => setTheme(isDark ? "light" : "dark")}
      >
        {isDark ? <SunMedium className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </button>
    </header>
  );
}
