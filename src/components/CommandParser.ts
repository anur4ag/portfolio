export type CommandResult = {
  output: string;
  navigateTo?: string;
  downloadUrl?: string;
  copy?: string;
};

export type CommandEntry = {
  raw: string;
  result: CommandResult;
};

export type CommandHandler = (input: string) => CommandResult;

export type Command = {
  name: string;
  description: string;
  run: CommandHandler;
};

export function createCommandRegistry({
  commandsMap,
  routes,
  resumePath,
  whoami,
  email,
  secretMessage,
}: {
  commandsMap: Record<string, string>;
  routes: string[];
  resumePath: string;
  whoami: string;
  email: string;
  secretMessage: string;
}) {
  const listSections = () => routes.join(" ");

  const registry: Record<string, Command> = {
    help: {
      name: "help",
      description: commandsMap["help"] ?? "Show available commands",
      run: () => ({
        output: Object.keys(registry)
          .map((k) => `${k} — ${registry[k].description}`)
          .join("\n"),
      }),
    },
    ls: {
      name: "ls",
      description: commandsMap["ls"] ?? "List sections",
      run: () => ({ output: listSections() }),
    },
    clear: {
      name: "clear",
      description: commandsMap["clear"] ?? "Clear terminal output",
      run: () => ({ output: "" }),
    },
    history: {
      name: "history",
      description: commandsMap["history"] ?? "Show previous commands",
      run: () => ({ output: "__SHOW_HISTORY__" }),
    },
    whoami: {
      name: "whoami",
      description: commandsMap["whoami"] ?? "Show short bio",
      run: () => ({ output: whoami }),
    },
    email: {
      name: "email",
      description: commandsMap["email"] ?? "Show email",
      run: () => ({ output: `${email} (copied)`, copy: email }),
    },
    "cat resume.txt": {
      name: "cat resume.txt",
      description: commandsMap["cat resume.txt"] ?? "Show resume download link",
      run: () => ({ output: resumePath, downloadUrl: resumePath }),
    },
    hack: {
      name: "hack",
      description: "?",
      run: () => ({ output: secretMessage }),
    },
    "~secret": {
      name: "~secret",
      description: "?",
      run: () => ({ output: secretMessage }),
    },
  };

  function handle(inputRaw: string): CommandResult {
    const input = inputRaw.trim();
    if (input.length === 0) return { output: "" };

    // cd <section>
    if (input.startsWith("cd ")) {
      const dest = input.slice(3).trim();
      if (!routes.includes(dest)) {
        return { output: `cd: no such section: ${dest}` };
      }
      return { output: `→ ${dest}`, navigateTo: `/${dest}` };
    }

    // open projects/<id>
    if (input.startsWith("open ")) {
      const target = input.slice(5).trim();
      if (target.startsWith("projects/")) {
        const id = target.split("/")[1];
        if (!id) return { output: "open: provide a project id" };
        return { output: `→ projects/${id}`, navigateTo: `/projects/${id}` };
      }
      return { output: `open: unsupported target: ${target}` };
    }

    const command = registry[input];
    if (command) return command.run(input);
    return { output: `command not found: ${input}` };
  }

  return { handle, registry };
}
