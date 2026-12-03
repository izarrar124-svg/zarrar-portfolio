"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  expertiseAreas,
  technologyCategories,
} from "@/content/technologies";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/utils";

type Line = {
  type: "input" | "output" | "hint";
  text: string;
};

const HELP = [
  "Available commands:",
  "  help           show this list",
  "  whoami         identity briefing",
  "  ls stack       list technology categories",
  "  open <name>    inspect a stack category",
  "  expertise      areas of focus",
  "  clear          wipe the terminal",
];

function categoryNames() {
  return technologyCategories.map((category) => category.title);
}

function runCommand(raw: string): Line[] {
  const input = raw.trim();
  const lower = input.toLowerCase();

  if (!input) return [];

  if (lower === "help" || lower === "?") {
    return HELP.map((text) => ({ type: "output", text }));
  }

  if (lower === "whoami") {
    return [
      { type: "output", text: `${siteConfig.name}` },
      { type: "output", text: siteConfig.role },
      { type: "output", text: siteConfig.location },
      { type: "output", text: siteConfig.tagline },
      {
        type: "output",
        text: "Focus: SaaS delivery, cloud ops, spend & workforce systems.",
      },
    ];
  }

  if (lower === "ls" || lower === "ls stack" || lower === "ls ./stack") {
    return [
      { type: "output", text: "stack/" },
      ...categoryNames().map((name) => ({
        type: "output" as const,
        text: `  ${name}`,
      })),
      { type: "hint", text: 'Try `open Frontend Development` or `expertise`' },
    ];
  }

  if (lower === "expertise" || lower === "cat expertise") {
    return expertiseAreas.map((area) => ({
      type: "output",
      text: `· ${area}`,
    }));
  }

  if (lower === "clear" || lower === "cls") {
    return [{ type: "hint", text: "__CLEAR__" }];
  }

  if (lower.startsWith("open ")) {
    const query = input.slice(5).trim().toLowerCase();
    const match = technologyCategories.find(
      (category) =>
        category.title.toLowerCase() === query ||
        category.title.toLowerCase().includes(query),
    );

    if (!match) {
      return [
        {
          type: "output",
          text: `No category matched "${input.slice(5).trim()}".`,
        },
        {
          type: "hint",
          text: `Try: ${categoryNames().map((name) => `open ${name}`).join(" · ")}`,
        },
      ];
    }

    return [
      { type: "output", text: `# ${match.title}` },
      ...match.items.map((item) => ({
        type: "output" as const,
        text: `  ${item.name}`,
      })),
    ];
  }

  if (lower === "infra doctor" || lower === "doctor") {
    return [
      { type: "output", text: "[✓] Next.js / React delivery ready" },
      { type: "output", text: "[✓] AWS + GCP ops tooling available" },
      { type: "output", text: "[✓] PostgreSQL / Django / FastAPI in use" },
      { type: "output", text: "[✓] Production SaaS monitoring in place" },
      { type: "hint", text: "All checks passed. Type `help` for more." },
    ];
  }

  return [
    { type: "output", text: `command not found: ${input}` },
    { type: "hint", text: "Type `help` to see what this machine answers." },
  ];
}

const bootLines: Line[] = [
  { type: "hint", text: "Last login: today on portfolio" },
  { type: "input", text: "infra doctor" },
  ...runCommand("infra doctor").filter((line) => line.text !== "__CLEAR__"),
  { type: "hint", text: "Tip: try `ls stack`, `open Cloud & Infrastructure`, or `whoami`." },
];

export function Technologies() {
  const [lines, setLines] = useState<Line[]>(bootLines);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scrollerRef.current?.scrollTo({
      top: scrollerRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [lines]);

  function submit(command: string) {
    const trimmed = command.trim();
    if (!trimmed) return;

    const result = runCommand(trimmed);
    if (result.some((line) => line.text === "__CLEAR__")) {
      setLines([]);
      setValue("");
      setHistory((prev) => [...prev, trimmed]);
      setHistoryIndex(-1);
      return;
    }

    setLines((prev) => [
      ...prev,
      { type: "input", text: trimmed },
      ...result,
    ]);
    setHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);
    setValue("");
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      event.preventDefault();
      submit(value);
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!history.length) return;
      const nextIndex =
        historyIndex < 0 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIndex);
      setValue(history[nextIndex] ?? "");
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIndex < 0) return;
      const nextIndex = historyIndex + 1;
      if (nextIndex >= history.length) {
        setHistoryIndex(-1);
        setValue("");
      } else {
        setHistoryIndex(nextIndex);
        setValue(history[nextIndex] ?? "");
      }
    }
  }

  const shortcuts = [
    "ls stack",
    "open Frontend Development",
    "open Cloud & Infrastructure",
    "expertise",
    "whoami",
  ];

  return (
    <section
      id="technologies"
      className="section-shell scroll-mt-24 border-b border-border bg-background-elevated"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="02 · Stack"
            title="Ask my machine what I use."
            description="A working terminal for the stack. It already ran `infra doctor` — try `ls stack`, `open Cloud & Infrastructure`, or the one recruiters like."
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-8 flex flex-wrap gap-2">
            {shortcuts.map((command) => (
              <button
                key={command}
                type="button"
                onClick={() => {
                  submit(command);
                  inputRef.current?.focus();
                }}
                className="rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-[0.68rem] text-foreground-muted transition-colors hover:border-accent/40 hover:text-foreground"
              >
                {command}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div
            className="terminal-shell mt-6"
            onClick={() => inputRef.current?.focus()}
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="browser-dot" />
                <span className="browser-dot" />
                <span className="browser-dot" />
              </div>
              <p className="font-mono text-[0.68rem] text-foreground-subtle">
                zarrar@lahore: ~/stack (zsh)
              </p>
            </div>

            <div
              ref={scrollerRef}
              className="h-[22rem] space-y-1 overflow-y-auto px-4 py-4 font-mono text-[0.78rem] leading-relaxed sm:h-[26rem] sm:text-[0.82rem]"
            >
              {lines.map((line, index) => (
                <p
                  key={`${line.type}-${index}-${line.text.slice(0, 24)}`}
                  className={cn(
                    line.type === "input" && "text-accent",
                    line.type === "output" && "text-foreground-muted",
                    line.type === "hint" && "text-foreground-subtle",
                  )}
                >
                  {line.type === "input" ? (
                    <>
                      <span className="text-success">➜</span>{" "}
                      <span className="text-foreground-subtle">~/stack</span>{" "}
                      {line.text}
                    </>
                  ) : (
                    line.text
                  )}
                </p>
              ))}

              <div className="flex items-center gap-2 pt-1 text-foreground">
                <span className="text-success">➜</span>
                <span className="text-foreground-subtle">~/stack</span>
                <input
                  ref={inputRef}
                  value={value}
                  onChange={(event) => setValue(event.target.value)}
                  onKeyDown={onKeyDown}
                  className="min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-foreground-subtle/60"
                  placeholder="type a command…"
                  aria-label="Terminal command"
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                />
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
