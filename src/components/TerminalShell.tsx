"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createCommandRegistry, type CommandEntry } from "@/components/CommandParser";
import { TerminalOutput } from "@/components/TerminalOutput";
import { cn } from "@/components/ui";
import { MoveRight, Mail, Folder, FileDown, Terminal } from "lucide-react";

type Props = {
  dataset: {
    commandsMap: Record<string, string>;
    routes: string[];
    resumePath: string;
    whoami: string;
    email: string;
    secretMessage: string;
  };
};

export function TerminalShell({ dataset }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [history, setHistory] = useState<CommandEntry[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [lines, setLines] = useState<string[]>([]);
  const [value, setValue] = useState<string>("");

  const registry = useMemo(
    () =>
      createCommandRegistry({
        commandsMap: dataset.commandsMap,
        routes: dataset.routes,
        resumePath: dataset.resumePath,
        whoami: dataset.whoami,
        email: dataset.email,
        secretMessage: dataset.secretMessage,
      }),
    [dataset],
  );

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function onSubmit(cmd: string) {
    const result = registry.handle(cmd);
    if (result.downloadUrl) {
      const a = document.createElement("a");
      a.href = result.downloadUrl;
      a.download = "";
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
    if (result.copy) {
      void navigator.clipboard.writeText(result.copy);
    }
    if (result.navigateTo) {
      window.location.href = result.navigateTo;
    }
    if (cmd === "clear") {
      setLines([]);
    } else {
      const nextLines = [...lines];
      nextLines.push(`$ ${cmd}`);
      if (result.output === "__SHOW_HISTORY__") {
        nextLines.push(
          history.map((h, i) => `${i + 1}  ${h.raw} -> ${h.result.output}`).join("\n"),
        );
      } else if (result.output.length > 0) {
        nextLines.push(result.output);
      }
      setLines(nextLines);
    }
    const entry: CommandEntry = { raw: cmd, result };
    setHistory((h) => [...h, entry]);
    setHistoryIdx(-1);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      onSubmit(value);
      setValue("");
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      const nextIdx = historyIdx < 0 ? history.length - 1 : Math.max(0, historyIdx - 1);
      setHistoryIdx(nextIdx);
      setValue(history[nextIdx]?.raw ?? value);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const nextIdx = historyIdx < 0 ? -1 : Math.min(history.length - 1, historyIdx + 1);
      setHistoryIdx(nextIdx);
      setValue(history[nextIdx]?.raw ?? "");
      return;
    }
  }

  return (
    <div
      className={cn(
        "rounded-lg border border-[--muted]/30 bg-[--bg] text-[--fg] shadow-lg w-full max-w-3xl",
        "mx-auto overflow-hidden",
      )}
      role="region"
      aria-label="Terminal"
    >
      <div className="flex items-center gap-2 px-3 py-2 bg-black/30 border-b border-[--muted]/20">
        <Terminal className="h-4 w-4 text-[--accent]" />
        <span className="text-xs text-[--muted]">anurag@portfolio: ~/</span>
      </div>
      <div className="p-4">
        <TerminalOutput lines={lines} />
        <div className="mt-2 flex items-center gap-2">
          <span className="text-[--accent]">$</span>
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            aria-label="Terminal input"
            className="flex-1 bg-transparent outline-none text-sm placeholder:text-[--muted]"
            placeholder="Type 'help' to get started"
          />
          <MoveRight className="h-4 w-4 text-[--muted]" />
        </div>
        <div className="mt-4 flex flex-wrap gap-2 text-xs text-[--muted]">
          <button
            className="inline-flex items-center gap-1 rounded border border-[--muted]/30 px-2 py-1 hover:bg-white/5"
            onClick={() => onSubmit("help")}
          >
            <Terminal className="h-3 w-3" /> help
          </button>
          <button
            className="inline-flex items-center gap-1 rounded border border-[--muted]/30 px-2 py-1 hover:bg-white/5"
            onClick={() => onSubmit("ls")}
          >
            <Folder className="h-3 w-3" /> ls
          </button>
          <button
            className="inline-flex items-center gap-1 rounded border border-[--muted]/30 px-2 py-1 hover:bg-white/5"
            onClick={() => onSubmit("whoami")}
          >
            <Terminal className="h-3 w-3" /> whoami
          </button>
          <button
            className="inline-flex items-center gap-1 rounded border border-[--muted]/30 px-2 py-1 hover:bg-white/5"
            onClick={() => onSubmit("email")}
          >
            <Mail className="h-3 w-3" /> email
          </button>
          <button
            className="inline-flex items-center gap-1 rounded border border-[--muted]/30 px-2 py-1 hover:bg-white/5"
            onClick={() => onSubmit("cat resume.txt")}
          >
            <FileDown className="h-3 w-3" /> resume
          </button>
        </div>
      </div>
    </div>
  );
}
