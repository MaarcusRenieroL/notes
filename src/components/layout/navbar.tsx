"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FC, useEffect, useMemo, useRef, useState } from "react";
import { cn } from "~/libs/utils";
import { MenuIcon, XIcon } from "lucide-react";
import { NAV_LINKS } from "~/libs/constants";
import { CommandPalette } from "../misc/command-palette";
import { ThemeToggle } from "../misc/theme-toggle";

export const Navbar: FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);

  const activeLink = useMemo(() => {
    const segment = pathname.split("/").filter(Boolean)[0] ?? "home";

    return segment;
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) {
        setMobileOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const renderLink = (link: string, compact = false) => {
    const href = `/${link === "home" ? "" : link}`;
    const isActive =
      pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

    return (
      <Link
        key={link}
        href={href}
        title={`open ${link}`}
        className={cn(
          "group text-muted-foreground hover:text-foreground relative inline-flex h-9 items-center justify-center gap-2 px-3 text-sm transition-colors duration-300",
          compact &&
            "border-border/50 bg-background/45 h-10 justify-between border",
          isActive && "text-primary font-medium",
        )}
      >
        <span>{link}</span>
        <span
          className={cn(
            "bg-primary absolute inset-x-3 bottom-1 h-px origin-left scale-x-0 transition-transform duration-300",
            isActive && "scale-x-100",
            compact && "hidden",
          )}
        />
      </Link>
    );
  };

  return (
    <nav
      ref={navRef}
      className="bg-background/78 border-border/60 sticky top-6 z-30 mt-6 w-full border-y py-3 backdrop-blur-md"
    >
      <div className="flex w-full items-center justify-between gap-3 px-6 md:px-10 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-14">
        <Link
          href="/"
          className="text-foreground flex min-w-0 items-center gap-2 justify-self-start text-sm font-semibold"
          title="open home"
        >
          <span className="border-primary/45 bg-primary/10 text-primary grid size-7 shrink-0 place-items-center border text-xs">
            mr
          </span>
          <span className="hidden truncate sm:inline">notes.maarcus.dev</span>
          <span className="text-muted-foreground truncate text-xs font-medium sm:hidden">
            {activeLink}
          </span>
        </Link>

        <div className="hidden items-center gap-1 justify-self-center lg:flex">
          {NAV_LINKS.map((link) => renderLink(link))}
        </div>

        <div className="flex shrink-0 items-center gap-2 justify-self-end">
          <CommandPalette />
          <span className="hidden lg:inline-flex">
            <ThemeToggle />
          </span>
          <button
            type="button"
            onClick={() => setMobileOpen((current) => !current)}
            className="border-border/60 bg-background/55 text-muted-foreground hover:border-primary/50 hover:bg-primary/5 hover:text-foreground grid size-9 place-items-center border transition-colors lg:hidden"
            aria-label="toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <XIcon className="size-4" />
            ) : (
              <MenuIcon className="size-4" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-border/60 grid gap-1 border-t px-6 pt-2 md:px-10 lg:hidden">
          {NAV_LINKS.map((link) => renderLink(link, true))}
          <div className="border-border/50 bg-background/45 flex items-center justify-end border p-2">
            <ThemeToggle />
          </div>
        </div>
      )}
    </nav>
  );
};
