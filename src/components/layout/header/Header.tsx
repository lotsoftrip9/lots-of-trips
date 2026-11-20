"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { mainNav } from "@/content/site";
import { cn } from "@/lib/utils/cn";
import { hasHeaderOverlay } from "@/lib/utils/headerOverlay";
import type { HeaderData } from "@/types/site";
import styles from "./Header.module.css";
import { LanguageMenu } from "./language/LanguageMenu";
import { MegaMenu } from "./MegaMenu";
import { MenuToggle } from "./MenuToggle";
import { MobileMenu } from "./MobileMenu";
import { SavedTripsMenu } from "./saved-trips/SavedTripsMenu";
import { SearchMenu } from "./search/SearchMenu";

export function Header({ data }: { data: HeaderData }) {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openedAt, setOpenedAt] = useState(pathname);

  if (open && openedAt !== pathname) {
    setOpen(false);
  }

  useMotionValueEvent(scrollY, "change", (value) => setScrolled(value > 48));

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.documentElement.classList.add("menu-open");
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("menu-open");
    };
  }, [open]);

  const closeMenu = useCallback(() => setOpen(false), []);

  const toggle = () => {
    setOpenedAt(pathname);
    setOpen((value) => !value);
  };

  const overlay = hasHeaderOverlay(pathname, data) || undefined;
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={styles.header}
        data-overlay={overlay}
        data-solid={scrolled || open || undefined}
        data-scrolled={scrolled || undefined}
        data-menu-open={open || undefined}
      >
        <div className="container-x relative flex h-header items-center justify-between gap-3 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-10">
          <nav aria-label="Main" className="hidden items-center gap-1 self-stretch lg:flex">
            <MegaMenu data={data} label="Destinations" />
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={styles.navLink}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Logo inheritColor />

          <div className="flex items-center justify-end gap-1 sm:gap-1.5">
            <SearchMenu data={data.search} onOpen={closeMenu} className={styles.searchButton} />
            <SavedTripsMenu className={styles.savedButton} />
            <LanguageMenu className={styles.languageButton} />
            <ThemeToggle className={styles.iconButton} />
            <Link href="/contact" data-va-cta="header-plan-trip" className={styles.cta}>
              Plan a trip
            </Link>
            <MenuToggle open={open} onToggle={toggle} />
          </div>
        </div>

        {open && <MobileMenu onClose={() => setOpen(false)} />}
      </header>
      <div aria-hidden data-overlay={overlay} className={cn("h-header", styles.spacer)} />
    </>
  );
}
