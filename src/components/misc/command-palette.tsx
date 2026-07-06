"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpenIcon,
  CopyIcon,
  HomeIcon,
  LayersIcon,
  MailIcon,
  MapIcon,
  RouteIcon,
  SearchIcon,
  WrenchIcon,
} from "lucide-react";

import { NAV_LINKS } from "~/libs/constants";
import { cn } from "~/libs/utils";

type NavLink = (typeof NAV_LINKS)[number];

const iconByLink = {
  home: HomeIcon,
  technologies: WrenchIcon,
  frameworks: LayersIcon,
  problems: BookOpenIcon,
  cheatsheets: CopyIcon,
  roadmaps: MapIcon,
} satisfies Record<NavLink, typeof HomeIcon>;

const pageActions = NAV_LINKS.map((link) => ({
  label: link,
  shortcut: link.slice(0, 1),
  description:
    link === "home" ? "return to the notes index" : `open ${link} notes`,
  href: `/${link === "home" ? "" : link}`,
  icon: iconByLink[link] ?? RouteIcon,
}));

const actions = [
  ...pageActions,
  {
    label: "email",
    shortcut: "e",
    description: "start a conversation",
    href: "mailto:maarcusreniero.l@gmail.com",
    icon: MailIcon,
  },
  {
    label: "copy email",
    shortcut: "copy",
    description: "copy my email address",
    href: "copy:maarcusreniero.l@gmail.com",
    icon: CopyIcon,
  },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const keyboardNav = useRef(false);

  const filteredActions = useMemo(() => {
    const value = query.trim().toLowerCase();

    if (!value) {
      return actions;
    }

    return actions.filter((action) =>
      `${action.label} ${action.description}`.toLowerCase().includes(value),
    );
  }, [query]);

  const runAction = useCallback((href: string) => {
    setOpen(false);
    setQuery("");

    if (href.startsWith("copy:")) {
      void navigator.clipboard?.writeText(href.replace("copy:", ""));
      return;
    }

    if (href.startsWith("mailto:")) {
      window.location.href = href;
      return;
    }

    window.dispatchEvent(
      new CustomEvent("route-loading-start", {
        detail: href,
      }),
    );
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      const isTyping =
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable;

      if (
        (event.metaKey || event.ctrlKey) &&
        (event.key === "k" || event.key === "K")
      ) {
        event.preventDefault();
        setOpen((current) => !current);
        return;
      }

      if (!open) return;

      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (!isTyping && event.key === "/") {
        event.preventDefault();
        return;
      }

      if (event.key === "ArrowDown") {
        event.preventDefault();
        keyboardNav.current = true;
        setSelected((current) =>
          Math.min(current + 1, Math.max(filteredActions.length - 1, 0)),
        );
        return;
      }

      if (event.key === "ArrowUp") {
        event.preventDefault();
        keyboardNav.current = true;
        setSelected((current) => Math.max(current - 1, 0));
        return;
      }

      if (event.key === "Enter" && filteredActions[selected]) {
        event.preventDefault();
        runAction(filteredActions[selected].href);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [filteredActions, open, runAction, selected]);

  useEffect(() => {
    setSelected(0);
  }, [query]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setSelected(0);
      keyboardNav.current = false;
    }
  }, [open]);

  useEffect(() => {
    if (!keyboardNav.current) return;

    keyboardNav.current = false;
    const activeEl = listRef.current?.querySelector('[data-active="true"]');
    activeEl?.scrollIntoView({ block: "nearest" });
  }, [selected]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="border-border/60 bg-background/55 text-muted-foreground hover:border-primary/50 hover:bg-primary/5 hover:text-foreground inline-flex h-9 items-center gap-2 border px-2.5 text-xs transition-colors sm:px-3"
        aria-label="open command palette"
      >
        <SearchIcon className="size-3.5" />
        <span className="hidden text-[11px] sm:inline">search</span>
        <span className="border-border/60 bg-background/70 text-muted-foreground hidden min-w-10 border px-1.5 py-0.5 text-center text-[10px] leading-none sm:inline">
          ⌘K
        </span>
      </button>

      {open && (
        <div className="bg-background/65 fixed inset-0 z-50 flex items-start justify-center p-3 backdrop-blur-md sm:p-4">
          <button
            type="button"
            className="absolute inset-0 cursor-default"
            aria-label="close command palette"
            onClick={() => setOpen(false)}
          />

          <div className="border-border/70 bg-background relative mt-14 flex max-h-[min(680px,calc(100dvh-7rem))] w-full max-w-xl flex-col overflow-hidden border shadow-[0_24px_80px_rgba(0,0,0,0.45)] sm:mt-20">
            <div className="border-border/60 bg-card/45 border-b px-4 py-3 sm:px-5">
              <div className="mb-3 flex items-center justify-between gap-4">
                <span className="text-primary text-xs font-medium">
                  command center
                </span>

                <span className="border-border/60 text-muted-foreground min-w-9 border px-2 py-1 text-center text-[10px]">
                  esc
                </span>
              </div>

              <div className="flex items-center gap-3">
                <SearchIcon className="text-muted-foreground size-4 shrink-0" />

                <input
                  autoFocus
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="search notes..."
                  className="placeholder:text-muted-foreground h-9 min-w-0 flex-1 bg-transparent text-sm outline-none"
                />
              </div>
            </div>

            <div ref={listRef} className="min-h-0 overflow-y-auto p-2">
              {filteredActions.length > 0 ? (
                filteredActions.map((action, index) => {
                  const Icon = action.icon;
                  const active = index === selected;

                  return (
                    <button
                      key={`${action.label}-${action.href}`}
                      type="button"
                      data-active={active}
                      onMouseEnter={() => setSelected(index)}
                      onClick={() => runAction(action.href)}
                      className={cn(
                        "grid w-full grid-cols-[2.25rem_1fr_auto] items-center gap-3 border border-transparent px-3 py-2.5 text-left transition-colors",
                        active && "border-border/60 bg-card/55",
                      )}
                    >
                      <span className="border-border/60 bg-background/55 text-muted-foreground grid size-9 place-items-center border">
                        <Icon className="size-4" />
                      </span>

                      <span className="min-w-0">
                        <span className="text-foreground block truncate text-sm font-medium">
                          {action.label}
                        </span>
                        <span className="text-muted-foreground block truncate text-xs">
                          {action.description}
                        </span>
                      </span>

                      <span className="border-border/60 text-muted-foreground border px-2 py-1 text-[10px]">
                        {action.shortcut}
                      </span>
                    </button>
                  );
                })
              ) : (
                <div className="text-muted-foreground px-3 py-10 text-center text-sm">
                  no results
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
