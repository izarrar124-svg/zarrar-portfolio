"use client";

import { Command, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open || paletteOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, paletteOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((value) => !value);
        setOpen(false);
      }
      if (event.key === "Escape") {
        setPaletteOpen(false);
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function goTo(href: string) {
    setPaletteOpen(false);
    setOpen(false);
    window.location.href = href;
  }

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter,box-shadow] duration-300",
          scrolled || open || paletteOpen
            ? "border-border/70 bg-background/80 shadow-[0_10px_40px_-24px_rgba(0,0,0,0.8)] backdrop-blur-xl"
            : "border-transparent bg-transparent",
        )}
      >
        <Container className="flex h-[3.75rem] items-center justify-between gap-3">
          <Link
            href="/#home"
            className="group flex min-w-0 items-center gap-3"
            onClick={() => {
              setOpen(false);
              setPaletteOpen(false);
            }}
          >
            <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-accent/30 ring-2 ring-accent/10">
              <Image
                src={siteConfig.photo.src}
                alt={siteConfig.photo.alt}
                fill
                className="object-cover object-[center_18%]"
                sizes="36px"
                priority
              />
            </span>
            <span className="min-w-0">
              <span className="block truncate font-display text-[0.95rem] font-bold tracking-tight text-foreground transition-opacity group-hover:opacity-90">
                {siteConfig.name}
              </span>
              <span className="hidden truncate text-[0.68rem] text-foreground-subtle sm:block">
                {siteConfig.role}
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <AvailabilityBadge className="hidden lg:inline-flex" />
            <button
              type="button"
              onClick={() => {
                setPaletteOpen(true);
                setOpen(false);
              }}
              className="hidden items-center gap-2 rounded-lg border border-border bg-surface/80 px-3 py-1.5 text-xs text-foreground-muted transition-colors hover:border-accent/40 hover:text-foreground md:inline-flex"
              aria-label="Open command menu"
            >
              <Command className="h-3.5 w-3.5" aria-hidden />
              <span>Jump</span>
              <kbd className="rounded border border-border bg-background-elevated px-1.5 py-0.5 font-mono text-[0.62rem] text-foreground-subtle">
                ⌘K
              </kbd>
            </button>
            <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary">
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-md px-2.5 py-1.5 font-mono text-[0.72rem] tracking-wide text-foreground-muted uppercase transition-colors hover:bg-surface hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors hover:bg-surface-hover xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => {
                setOpen((value) => !value);
                setPaletteOpen(false);
              }}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </Container>

        <div
          id="mobile-nav"
          className={cn(
            "border-t border-border bg-background/95 backdrop-blur-xl xl:hidden",
            open ? "block" : "hidden",
          )}
        >
          <Container className="flex flex-col gap-1 py-4">
            <AvailabilityBadge className="mb-3 inline-flex w-fit" />
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-3 text-base text-foreground-muted transition-colors hover:bg-surface hover:text-foreground"
                onClick={() => setOpen(false)}
              >
                <span className="font-mono text-xs text-accent/80">{item.shortcut}</span>
                <span className="ml-3">{item.label}</span>
              </Link>
            ))}
          </Container>
        </div>
      </header>

      {paletteOpen ? (
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-[#05080f]/72 px-4 pt-[12vh] backdrop-blur-sm"
          onClick={() => setPaletteOpen(false)}
          role="presentation"
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-xl border border-border bg-background-elevated shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)]"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Jump to section"
          >
            <div className="flex items-center gap-3 border-b border-border px-4 py-3">
              <Command className="h-4 w-4 text-foreground-subtle" aria-hidden />
              <p className="font-mono text-sm text-foreground-muted">
                Jump to a section…
              </p>
            </div>
            <ul className="max-h-[50vh] overflow-auto p-2">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <button
                    type="button"
                    onClick={() => goTo(item.href)}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-left transition-colors hover:bg-surface"
                  >
                    <span className="text-sm font-medium text-foreground">
                      {item.label}
                    </span>
                    <span className="font-mono text-xs text-foreground-subtle">
                      {item.shortcut}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </>
  );
}
