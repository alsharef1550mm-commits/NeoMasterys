"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { LanguageToggle } from "@/components/LanguageToggle";
import { cn } from "@/lib/utils";
import type { Translations } from "@/types";

const NAV_ITEMS = [
  { key: "home", href: "/" },
  { key: "services", href: "/services" },
  { key: "portfolio", href: "/portfolio" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
] as const satisfies { key: keyof Translations["nav"]; href: string }[];

function isActivePath(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Navbar() {
  const { t, dir } = useLanguage();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const closedOffset = dir === "rtl" ? "-100%" : "100%";

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-10">
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-foreground"
          onClick={() => setIsOpen(false)}
        >
          {t.brand.name}
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <Link
                key={item.key}
                href={item.href}
                className={cn(
                  "border-b-2 pb-1 pt-1 text-sm transition-colors",
                  active
                    ? "border-primary font-medium text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                {t.nav[item.key]}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <LanguageToggle />
          <Link
            href="/contact"
            className="inline-flex items-center bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            {t.layout.getInTouch}
          </Link>
        </div>

        <button
          type="button"
          aria-label={isOpen ? t.layout.closeMenu : t.layout.openMenu}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          className="inline-flex items-center justify-center border border-border p-2 text-foreground md:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isOpen && (
        <div
          id="mobile-menu"
          className="border-t border-border bg-background px-6 pb-6 pt-4 shadow-2xl md:hidden"
        >
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "rounded-xl px-4 py-3 text-base font-semibold transition-colors",
                    active
                      ? "bg-primary/10 text-primary"
                      : "text-foreground hover:bg-card"
                  )}
                >
                  {t.nav[item.key]}
                </Link>
              );
            })}
            <Link
              href="/portal"
              onClick={() => setIsOpen(false)}
              className="rounded-xl px-4 py-3 text-base font-semibold text-primary hover:bg-card"
            >
              {dir === "rtl" ? "بوابة العملاء والعقود" : "Client Portal"}
            </Link>
          </nav>
          <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4">
            <LanguageToggle className="w-full justify-center rounded-full" />
            <Link
              href="/register"
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center justify-center rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              {t.layout.getInTouch}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
