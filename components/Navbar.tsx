"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  MonitorPlay,
  ChevronDown,
  Zap,
} from "lucide-react";

interface NavLink {
  href: string;
  label: string;
  children?: NavLink[];
  external?: boolean;
}

const mainLinks: NavLink[] = [
  { href: "/", label: "HOME" },
  {
    href: "/website-laten-maken-rotterdam",
    label: "WEBSITE",
    children: [
      {
        href: "/website-laten-maken-rotterdam",
        label: "Website laten maken",
      },
      {
        href: "/nextjs-vs-wordpress",
        label: "Next.js vs WordPress",
      },
      {
        href: "/wordpress-naar-nextjs",
        label: "WordPress naar Next.js",
      },
    ],
  },
  { href: "/seo-rotterdam", label: "SEO" },
  { href: "/pakketten", label: "PAKKETTEN" },
  { href: "/over-mij", label: "OVER MIJ" },
  { href: "/portfolio", label: "PORTFOLIO" },
  {
    href: "https://webhostingkompas.nl",
    label: "WEBHOSTING",
    external: true,
  },
  { href: "/contact", label: "CONTACT" },
];

const dropdownId = "website-dropdown";
const mobileMenuId = "mobile-navigation";
const mobileSubmenuId = "mobile-website-submenu";

const focusStyles =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background";

function NavbarContent({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileSubOpen, setMobileSubOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    function handleClickOutside(event: PointerEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }

    document.addEventListener("pointerdown", handleClickOutside);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname.startsWith(href);
  };

  const isSectionActive = (item: NavLink) => {
    if (isActive(item.href)) {
      return true;
    }

    return item.children?.some((child) => isActive(child.href)) ?? false;
  };

  const closeMobileMenu = () => {
    setOpen(false);
    setMobileSubOpen(false);
  };

  const handleEscape = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== "Escape") {
      return;
    }

    if (open) {
      event.preventDefault();
      closeMobileMenu();
      mobileMenuButtonRef.current?.focus();
      return;
    }

    if (dropdownOpen) {
      event.preventDefault();
      setDropdownOpen(false);
      dropdownButtonRef.current?.focus();
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 w-full border-b transition-[background-color,border-color,box-shadow,padding] duration-300 ${
        isScrolled || open
          ? "border-border-subtle bg-background/95 py-3 shadow-soft backdrop-blur-xl"
          : "border-border-subtle/70 bg-background/90 py-4 backdrop-blur-xl"
      }`}
      data-testid="site-navbar"
      onKeyDown={handleEscape}
    >
      <div className="mx-auto w-full max-w-[1600px] px-6 lg:px-10 2xl:px-12">
        <div className="flex items-center justify-between gap-6">
          {/* Logo */}
          <Link
            href="/"
            onClick={() => {
              closeMobileMenu();
              setDropdownOpen(false);
            }}
            className={`group flex shrink-0 items-center gap-3 text-foreground transition-opacity hover:opacity-80 ${focusStyles}`}
            aria-label="WebBoost Partner - Home"
          >
            <span className="grid h-10 w-10 place-items-center rounded-sm bg-brand text-white shadow-soft transition-colors duration-300 group-hover:bg-brand-hover lg:h-11 lg:w-11">
              <Zap
                size={21}
                strokeWidth={2.2}
                className="fill-current"
                aria-hidden="true"
              />
            </span>

            <span className="font-serif text-xl tracking-tight lg:text-2xl">
              WebBoost Partner
            </span>
          </Link>

          {/* Desktop navigatie */}
          <div className="hidden items-center gap-5 xl:flex 2xl:gap-7">
            <nav
              className="flex items-center gap-5 2xl:gap-7"
              aria-label="Hoofdnavigatie"
            >
              {mainLinks.map((item) =>
                item.children ? (
                  <div
                    key={item.href}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                    onBlur={(event) => {
                      if (
                        !event.currentTarget.contains(
                          event.relatedTarget as Node | null
                        )
                      ) {
                        setDropdownOpen(false);
                      }
                    }}
                  >
                    <button
                      ref={dropdownButtonRef}
                      type="button"
                      onClick={() => setDropdownOpen((value) => !value)}
                      aria-expanded={dropdownOpen}
                      aria-controls={dropdownId}
                      className={`group flex items-center gap-1.5 whitespace-nowrap py-2 text-[0.7rem] font-semibold tracking-[0.09em] transition-colors duration-200 ${focusStyles} ${
                        isSectionActive(item)
                          ? "text-brand"
                          : "text-foreground-muted hover:text-brand"
                      }`}
                    >
                      {item.label}

                      <ChevronDown
                        size={14}
                        aria-hidden="true"
                        className={`transition-transform duration-200 ${
                          dropdownOpen
                            ? "rotate-180 text-brand"
                            : "group-hover:text-brand"
                        }`}
                      />
                    </button>

                    {dropdownOpen && (
                      <div
                        id={dropdownId}
                        className="absolute left-0 top-full z-50 w-64 pt-3"
                      >
                        <ul className="overflow-hidden rounded-md border border-border-subtle bg-background py-2 shadow-elevated">
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                aria-current={
                                  isActive(child.href) ? "page" : undefined
                                }
                                onClick={() => setDropdownOpen(false)}
                                className={`block px-5 py-3 text-sm transition-colors duration-200 ${focusStyles} ${
                                  isActive(child.href)
                                    ? "bg-brand-soft/50 font-semibold text-brand"
                                    : "text-foreground-muted hover:bg-background-secondary/60 hover:text-brand"
                                }`}
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ) : item.external ? (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.label} (opent in een nieuw tabblad)`}
                    className={`whitespace-nowrap py-2 text-[0.7rem] font-semibold tracking-[0.09em] text-foreground-muted transition-colors duration-200 hover:text-brand ${focusStyles}`}
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`whitespace-nowrap py-2 text-[0.7rem] font-semibold tracking-[0.09em] transition-colors duration-200 ${focusStyles} ${
                      isActive(item.href)
                        ? "text-brand"
                        : "text-foreground-muted hover:text-brand"
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              )}
            </nav>

            {/* Desktop CTA */}
            <Link
              href="/contact?intent=quickscan"
              className={`ml-1 inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-sm bg-brand px-5 py-3 text-xs font-semibold tracking-wide text-white shadow-soft transition-all duration-200 hover:bg-brand-hover hover:shadow-elevated ${focusStyles}`}
            >
              <MonitorPlay size={16} aria-hidden="true" />
              Gratis Quickscan
            </Link>
          </div>

          {/* Mobiele menuknop */}
          <button
            ref={mobileMenuButtonRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            className={`grid h-11 w-11 shrink-0 place-items-center rounded-sm border border-border-subtle text-foreground transition-colors duration-200 hover:border-brand/30 hover:bg-brand-soft/50 hover:text-brand xl:hidden ${focusStyles}`}
            aria-label={open ? "Sluit menu" : "Open menu"}
            aria-expanded={open}
            aria-controls={mobileMenuId}
            data-testid="mobile-menu-btn"
          >
            {open ? (
              <X size={23} aria-hidden="true" />
            ) : (
              <Menu size={23} aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobiele navigatie */}
        {open && (
          <nav
            id={mobileMenuId}
            className="absolute left-0 top-full max-h-[calc(100dvh-5rem)] w-full overflow-y-auto border-b border-border-subtle bg-background px-6 py-6 shadow-elevated xl:hidden"
            aria-label="Mobiele navigatie"
          >
            <div className="mx-auto max-w-2xl">
              <div className="space-y-1">
                {mainLinks.map((item) =>
                  item.children ? (
                    <div
                      key={item.href}
                      className="border-b border-border-subtle/70"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setMobileSubOpen((value) => !value)
                        }
                        className={`flex w-full items-center justify-between rounded-sm py-4 text-sm font-semibold tracking-wide transition-colors ${focusStyles} ${
                          isSectionActive(item)
                            ? "text-brand"
                            : "text-foreground hover:text-brand"
                        }`}
                        aria-expanded={mobileSubOpen}
                        aria-controls={mobileSubmenuId}
                      >
                        {item.label}

                        <ChevronDown
                          size={17}
                          aria-hidden="true"
                          className={`transition-transform duration-200 ${
                            mobileSubOpen
                              ? "rotate-180 text-brand"
                              : ""
                          }`}
                        />
                      </button>

                      {mobileSubOpen && (
                        <ul
                          id={mobileSubmenuId}
                          className="mb-3 ml-2 space-y-1 border-l border-brand/20 py-2 pl-5"
                        >
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                onClick={closeMobileMenu}
                                aria-current={
                                  isActive(child.href) ? "page" : undefined
                                }
                                className={`block rounded-sm py-2.5 text-sm transition-colors ${focusStyles} ${
                                  isActive(child.href)
                                    ? "font-semibold text-brand"
                                    : "text-foreground-muted hover:text-brand"
                                }`}
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ) : item.external ? (
                    <a
                      key={item.href}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${item.label} (opent in een nieuw tabblad)`}
                      onClick={closeMobileMenu}
                      className={`block rounded-sm border-b border-border-subtle/70 py-4 text-sm font-semibold tracking-wide text-foreground transition-colors hover:text-brand ${focusStyles}`}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMobileMenu}
                      aria-current={
                        isActive(item.href) ? "page" : undefined
                      }
                      className={`block rounded-sm border-b border-border-subtle/70 py-4 text-sm font-semibold tracking-wide transition-colors ${focusStyles} ${
                        isActive(item.href)
                          ? "text-brand"
                          : "text-foreground hover:text-brand"
                      }`}
                    >
                      {item.label}
                    </Link>
                  )
                )}
              </div>

              {/* Mobiele CTA */}
              <Link
                href="/contact?intent=quickscan"
                onClick={closeMobileMenu}
                className={`mt-6 flex w-full items-center justify-center gap-2 rounded-sm bg-brand px-5 py-4 text-sm font-semibold tracking-wide text-white shadow-soft transition-all duration-200 hover:bg-brand-hover hover:shadow-elevated ${focusStyles}`}
              >
                <MonitorPlay size={17} aria-hidden="true" />
                Gratis Quickscan
              </Link>

              <p className="mt-4 text-center text-xs leading-relaxed text-foreground-muted">
                Websites voor ondernemers met ambitie.
              </p>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

export default function Navbar() {
  const pathname = usePathname();

  return <NavbarContent key={pathname} pathname={pathname} />;
}
